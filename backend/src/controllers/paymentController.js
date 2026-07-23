import Payment from "../models/Payment.js";
import Order from "../models/Order.js";
import { initiatePayment, verifyPayment, verifyWebhookSignature } from "../utils/paymentGateway.js";
import { sendEmail } from "../utils/mailer.js";

/**
 * بدء الدفع لطلب معيّن — يعيد بيانات إتمام الدفع من العميل
 * @route POST /api/payments/initiate
 */
export const startPayment = async (req, res, next) => {
  try {
    const { orderId } = req.body;
    const order = await Order.findById(orderId);
    if (!order || order.user.toString() !== req.user._id.toString()) { res.status(404); throw new Error("الطلب غير موجود"); }

    const gw = await initiatePayment({
      method: order.paymentMethod, amount: order.total, orderNumber: order.orderNumber,
      customer: { name: req.user.fullName, phone: req.user.phone, email: req.user.email },
    });

    const payment = await Payment.create({
      order: order._id, user: req.user._id, transactionId: gw.transactionId,
      method: order.paymentMethod, provider: gw.provider, amount: order.total,
      status: "pending", reference: gw,
    });

    res.status(201).json({ payment: { id: payment._id, ...gw } });
  } catch (err) { next(err); }
};

/**
 * تأكيد الدفع (بعد إتمامه من طرف العميل / محاكاة)
 * @route POST /api/payments/confirm
 */
export const confirmPayment = async (req, res, next) => {
  try {
    const { transactionId } = req.body;
    const payment = await Payment.findOne({ transactionId });
    if (!payment) { res.status(404); throw new Error("المعاملة غير موجودة"); }

    const result = await verifyPayment(transactionId);
    payment.status = result.status; payment.paidAt = result.paidAt;
    await payment.save();

    const order = await Order.findById(payment.order);
    if (order) {
      order.paymentStatus = "escrow_held"; // الأموال محجوزة في الضمان
      await order.save();
      sendEmail({ to: req.user.email, subject: `تأكيد دفع الطلب ${order.orderNumber}`, html: `<div dir="rtl"><h2>تم استلام دفعتك ✅</h2><p>الطلب: ${order.orderNumber}</p><p>المبلغ: ${order.total} ج.م — محمي بالضمان المالي.</p></div>` });
    }
    res.json({ message: "تم تأكيد الدفع بنجاح", status: payment.status, order: order?._id });
  } catch (err) { next(err); }
};

/**
 * Webhook من بوابة الدفع (للإنتاج) — يتحقق من التوقيع
 * @route POST /api/payments/webhook
 */
export const paymentWebhook = async (req, res) => {
  const signature = req.headers["x-payment-signature"];
  if (process.env.NODE_ENV === "production" && !verifyWebhookSignature(req.body, signature)) {
    return res.status(401).json({ message: "توقيع غير صالح" });
  }
  const { transactionId, status } = req.body;
  const payment = await Payment.findOne({ transactionId });
  if (payment) { payment.status = status; if (status === "paid") payment.paidAt = new Date(); await payment.save(); }
  res.json({ received: true });
};
