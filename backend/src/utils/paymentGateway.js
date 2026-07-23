import crypto from "crypto";

/**
 * خدمة بوابات الدفع المصرية (طبقة تجريد موحّدة)
 * تدعم: فودافون كاش، فوري، ميزة، بطاقة، محفظة أصالة.
 * - في الإنتاج: اربط Paymob/Fawry عبر مفاتيح .env داخل كل دالة.
 * - في التطوير: يحاكي إنشاء معاملة ناجحة مع مرجع دفع.
 */
const PROVIDERS = {
  vodafone: { label: "فودافون كاش", type: "wallet" },
  fawry: { label: "فوري", type: "reference" },
  meeza: { label: "بطاقة ميزة", type: "card" },
  card: { label: "بطاقة ائتمانية", type: "card" },
  wallet: { label: "محفظة أصالة", type: "internal" },
};

/**
 * بدء عملية دفع — يعيد بيانات لإتمامها من طرف العميل.
 */
export const initiatePayment = async ({ method, amount, orderNumber, customer }) => {
  const provider = PROVIDERS[method];
  if (!provider) throw new Error("وسيلة دفع غير مدعومة");

  const transactionId = "TXN-" + crypto.randomBytes(6).toString("hex").toUpperCase();

  if (process.env.PAYMOB_API_KEY) {
    // مكان تكامل Paymob/Fawry الفعلي (إنشاء payment intent وإرجاع iframe/رابط)
    // ...
  }

  // محاكاة حسب نوع البوابة
  const base = { transactionId, provider: provider.label, amount, orderNumber, status: "initiated" };
  if (provider.type === "reference") {
    return { ...base, paymentType: "reference", fawryCode: Math.random().toString().slice(2, 12), expiresInHours: 48, instructions: "ادفع من أقرب منفذ فوري خلال 48 ساعة." };
  }
  if (provider.type === "wallet") {
    return { ...base, paymentType: "wallet", walletPrompt: `تم إرسال طلب دفع ${amount} ج.م إلى محفظتك (${customer?.phone || ""}). أكّد من تطبيق فودافون كاش.` };
  }
  if (provider.type === "card") {
    return { ...base, paymentType: "card", iframeUrl: `/mock-card-iframe?txn=${transactionId}`, instructions: "أدخل بيانات البطاقة في نافذة الدفع الآمنة." };
  }
  return { ...base, paymentType: "internal", instructions: "تم الخصم من رصيد محفظة أصالة." };
};

/**
 * التحقق من حالة الدفع (Webhook/Polling) — محاكاة نجاح.
 */
export const verifyPayment = async (transactionId) => {
  return { transactionId, status: "paid", paidAt: new Date() };
};

/**
 * التحقق من صحة توقيع Webhook (HMAC) — للاستخدام في الإنتاج.
 */
export const verifyWebhookSignature = (payload, signature) => {
  const secret = process.env.PAYMENT_WEBHOOK_SECRET || "dev_secret";
  const hmac = crypto.createHmac("sha256", secret).update(JSON.stringify(payload)).digest("hex");
  return hmac === signature;
};
