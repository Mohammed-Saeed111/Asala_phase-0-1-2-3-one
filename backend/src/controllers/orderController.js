import Order, { ORDER_STAGES } from "../models/Order.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

export const createOrder = async (req, res, next) => {
  try {
    const { shippingAddress, shippingCompany, paymentMethod } = req.body;
    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart || cart.items.length === 0) { res.status(400); throw new Error("السلة فارغة"); }
    const { subtotal, shipping, total } = cart.summary();
    const eta = new Date(); eta.setDate(eta.getDate() + 5);
    const items = [];
    for (const i of cart.items) {
      const p = await Product.findById(i.product);
      items.push({ product: i.product, seller: p?.artisan?.user, name: i.name, emoji: i.emoji, price: i.price, qty: i.qty });
      if (p) { p.salesCount += i.qty; p.stock = Math.max(0, p.stock - i.qty); await p.save(); }
    }
    const order = await Order.create({
      user: req.user._id, items, shippingAddress, shippingCompany: shippingCompany || "أصالة إكسبريس",
      paymentMethod, paymentStatus: "escrow_held", subtotal, shipping, total,
      currentStage: "placed", sellerStatus: "new", stageHistory: [{ stage: "placed" }], estimatedDelivery: eta,
    });
    cart.items = []; await cart.save();
    res.status(201).json(order);
  } catch (err) { next(err); }
};

export const getMyOrders = async (req, res, next) => {
  try { const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 }); res.json({ count: orders.length, orders }); }
  catch (err) { next(err); }
};

export const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order || order.user.toString() !== req.user._id.toString()) { res.status(404); throw new Error("الطلب غير موجود"); }
    res.json({ order, stages: ORDER_STAGES });
  } catch (err) { next(err); }
};

export const advanceOrder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order || order.user.toString() !== req.user._id.toString()) { res.status(404); throw new Error("الطلب غير موجود"); }
    const idx = ORDER_STAGES.findIndex((s) => s.key === order.currentStage);
    if (idx < ORDER_STAGES.length - 1) {
      order.currentStage = ORDER_STAGES[idx + 1].key;
      order.stageHistory.push({ stage: order.currentStage });
      if (order.currentStage === "delivered") order.paymentStatus = "released";
    }
    await order.save();
    res.json({ order, stages: ORDER_STAGES });
  } catch (err) { next(err); }
};

export const reorder = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order || order.user.toString() !== req.user._id.toString()) { res.status(404); throw new Error("الطلب غير موجود"); }
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });
    for (const it of order.items) {
      const product = await Product.findById(it.product);
      if (!product) continue;
      const existing = cart.items.find((i) => i.product.toString() === it.product.toString());
      if (existing) existing.qty += it.qty;
      else cart.items.push({ product: product._id, name: product.name, emoji: product.emoji, price: product.discountPrice || product.price, qty: it.qty, weightKg: product.weightKg, isLimited: product.isLimited });
    }
    await cart.save();
    res.json({ message: "تمت إعادة المنتجات للسلة", items: cart.items, summary: cart.summary() });
  } catch (err) { next(err); }
};
