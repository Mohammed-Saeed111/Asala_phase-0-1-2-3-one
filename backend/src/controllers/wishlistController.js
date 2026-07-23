import Wishlist from "../models/Wishlist.js";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

const getOrCreate = async (userId) => {
  let wl = await Wishlist.findOne({ user: userId });
  if (!wl) wl = await Wishlist.create({ user: userId, products: [] });
  return wl;
};

export const getWishlist = async (req, res, next) => {
  try {
    const wl = await Wishlist.findOne({ user: req.user._id }).populate("products");
    res.json({ products: wl ? wl.products : [] });
  } catch (err) { next(err); }
};

export const toggleWishlist = async (req, res, next) => {
  try {
    const wl = await getOrCreate(req.user._id);
    const id = req.params.productId;
    const exists = wl.products.some((p) => p.toString() === id);
    if (exists) wl.products = wl.products.filter((p) => p.toString() !== id);
    else wl.products.push(id);
    await wl.save();
    res.json({ message: exists ? "تمت الإزالة من المفضلة" : "تمت الإضافة للمفضلة", inWishlist: !exists });
  } catch (err) { next(err); }
};

export const moveToCart = async (req, res, next) => {
  try {
    const id = req.params.productId;
    const product = await Product.findById(id);
    if (!product) { res.status(404); throw new Error("المنتج غير موجود"); }
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });
    const existing = cart.items.find((i) => i.product.toString() === id);
    if (existing) existing.qty += 1;
    else cart.items.push({ product: product._id, name: product.name, emoji: product.emoji, price: product.discountPrice || product.price, qty: 1, weightKg: product.weightKg, isLimited: product.isLimited });
    await cart.save();
    const wl = await getOrCreate(req.user._id);
    wl.products = wl.products.filter((p) => p.toString() !== id);
    await wl.save();
    res.json({ message: "تم النقل إلى السلة", summary: cart.summary() });
  } catch (err) { next(err); }
};
