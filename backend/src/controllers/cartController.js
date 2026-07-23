import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

const getOrCreateCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) cart = await Cart.create({ user: userId, items: [] });
  return cart;
};

export const getCart = async (req, res, next) => {
  try { const cart = await getOrCreateCart(req.user._id); res.json({ items: cart.items, summary: cart.summary() }); }
  catch (err) { next(err); }
};

export const addToCart = async (req, res, next) => {
  try {
    const { productId, qty = 1 } = req.body;
    const product = await Product.findById(productId);
    if (!product) { res.status(404); throw new Error("المنتج غير موجود"); }
    const cart = await getOrCreateCart(req.user._id);
    const existing = cart.items.find((i) => i.product.toString() === productId);
    if (existing) existing.qty += Number(qty);
    else cart.items.push({ product: product._id, name: product.name, emoji: product.emoji, price: product.discountPrice || product.price, qty: Number(qty), weightKg: product.weightKg, isLimited: product.isLimited });
    await cart.save();
    res.status(201).json({ message: "تمت الإضافة للسلة", items: cart.items, summary: cart.summary() });
  } catch (err) { next(err); }
};

export const updateCartItem = async (req, res, next) => {
  try {
    const { qty } = req.body;
    const cart = await getOrCreateCart(req.user._id);
    const item = cart.items.find((i) => i.product.toString() === req.params.productId);
    if (!item) { res.status(404); throw new Error("المنتج غير موجود في السلة"); }
    if (Number(qty) <= 0) cart.items = cart.items.filter((i) => i.product.toString() !== req.params.productId);
    else item.qty = Number(qty);
    await cart.save();
    res.json({ items: cart.items, summary: cart.summary() });
  } catch (err) { next(err); }
};

export const removeFromCart = async (req, res, next) => {
  try {
    const cart = await getOrCreateCart(req.user._id);
    cart.items = cart.items.filter((i) => i.product.toString() !== req.params.productId);
    await cart.save();
    res.json({ message: "تم حذف المنتج", items: cart.items, summary: cart.summary() });
  } catch (err) { next(err); }
};

export const clearCart = async (req, res, next) => {
  try { const cart = await getOrCreateCart(req.user._id); cart.items = []; await cart.save(); res.json({ message: "تم تفريغ السلة", items: [], summary: cart.summary() }); }
  catch (err) { next(err); }
};
