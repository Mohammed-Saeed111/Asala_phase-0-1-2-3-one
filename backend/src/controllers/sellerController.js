import crypto from "crypto";
import * as XLSX from "xlsx";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import Store from "../models/Store.js";
import Conversation from "../models/Message.js";
import { fileUrl } from "../middlewares/uploadMiddleware.js";
import { generateQrDataUrl } from "../utils/qr.js";

const getOrCreateStore = async (user) => {
  let store = await Store.findOne({ owner: user._id });
  if (!store) store = await Store.create({ owner: user._id, name: user.shopName || `متجر ${user.fullName}`, governorate: user.governorate || "" });
  return store;
};

// ========== 1) لوحة التحكم ==========
export const getDashboard = async (req, res, next) => {
  try {
    const sellerId = req.user._id;
    const products = await Product.find({ "artisan.user": sellerId });
    const orders = await Order.find({ "items.seller": sellerId }).sort({ createdAt: -1 });
    const today = new Date(); today.setHours(0, 0, 0, 0);
    let todaySales = 0, totalSales = 0, newOrders = 0;
    for (const o of orders) {
      const sellerItems = o.items.filter((i) => i.seller && i.seller.toString() === sellerId.toString());
      const amount = sellerItems.reduce((s, i) => s + i.price * i.qty, 0);
      totalSales += amount;
      if (new Date(o.createdAt) >= today) todaySales += amount;
      if (o.sellerStatus === "new") newOrders++;
    }
    const allReviews = products.flatMap((p) => p.reviews);
    const satisfaction = allReviews.length ? (allReviews.reduce((s, r) => s + r.rating, 0) / allReviews.length) : 0;
    const lowStock = products.filter((p) => p.stock <= p.lowStockThreshold).map((p) => ({ _id: p._id, name: p.name, emoji: p.emoji, stock: p.stock }));
    res.json({
      stats: { todaySales: Math.round(todaySales), totalSales: Math.round(totalSales), newOrders, totalOrders: orders.length, productsCount: products.length, satisfaction: Math.round(satisfaction * 10) / 10, reviewsCount: allReviews.length },
      lowStock,
      recentOrders: orders.slice(0, 5).map((o) => ({ _id: o._id, orderNumber: o.orderNumber, total: o.total, sellerStatus: o.sellerStatus, createdAt: o.createdAt, itemsCount: o.items.length })),
    });
  } catch (err) { next(err); }
};

// ========== 2) إدارة المنتجات ==========
export const getMyProducts = async (req, res, next) => {
  try { const products = await Product.find({ "artisan.user": req.user._id }).sort({ createdAt: -1 }); res.json({ count: products.length, products }); }
  catch (err) { next(err); }
};

export const createProduct = async (req, res, next) => {
  try {
    const b = req.body;
    const product = await Product.create({
      ...b,
      images: Array.isArray(b.images) ? b.images : b.images ? [b.images] : [],
      artisan: { user: req.user._id, name: req.user.shopName || req.user.fullName, verified: req.user.verificationStatus === "verified", verificationLevel: req.user.verificationLevel || 1 },
      sku: b.sku || "AH-" + crypto.randomInt(10000, 99999),
    });
    res.status(201).json(product);
  } catch (err) { next(err); }
};

export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product || product.artisan.user?.toString() !== req.user._id.toString()) { res.status(404); throw new Error("المنتج غير موجود"); }
    Object.assign(product, req.body);
    await product.save();
    res.json(product);
  } catch (err) { next(err); }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product || product.artisan.user?.toString() !== req.user._id.toString()) { res.status(404); throw new Error("المنتج غير موجود"); }
    await product.deleteOne();
    res.json({ message: "تم حذف المنتج" });
  } catch (err) { next(err); }
};

// رفع صور منتج (multer) — يعيد روابط الصور
export const uploadProductPhotos = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) { res.status(400); throw new Error("لم يتم رفع أي صورة"); }
    const urls = req.files.map((f) => fileUrl(req, f.path));
    // لو تم تمرير productId، اربط الصور بالمنتج مباشرة
    if (req.body.productId) {
      const product = await Product.findOne({ _id: req.body.productId, "artisan.user": req.user._id });
      if (product) { product.images = [...(product.images || []), ...urls]; await product.save(); }
    }
    res.status(201).json({ message: "تم رفع الصور", urls });
  } catch (err) { next(err); }
};

// ========== 3) المخزون التفصيلي ==========
export const bulkUpdateStock = async (req, res, next) => {
  try {
    const { updates } = req.body;
    let updated = 0;
    for (const u of updates || []) {
      const p = await Product.findOne({ _id: u.id, "artisan.user": req.user._id });
      if (!p) continue;
      if (u.stock != null) p.stock = Number(u.stock);
      if (u.price != null) p.price = Number(u.price);
      if (u.sku) p.sku = u.sku;
      await p.save(); updated++;
    }
    res.json({ message: `تم تحديث ${updated} منتج`, updated });
  } catch (err) { next(err); }
};

// تصدير المخزون كـ Excel فعلي (.xlsx)
export const exportStock = async (req, res, next) => {
  try {
    const products = await Product.find({ "artisan.user": req.user._id });
    const rows = products.map((p) => ({ SKU: p.sku, "الاسم": p.name, "الفئة": p.category, "السعر": p.price, "المخزون": p.stock, "الحالة": p.status }));
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Inventory");
    const buf = XLSX.write(wb, { type: "buffer", bookType: "xlsx" });
    res.setHeader("Content-Disposition", "attachment; filename=asala-inventory.xlsx");
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.send(buf);
  } catch (err) { next(err); }
};

// استيراد المخزون من Excel/CSV (multer memory) — يحدّث بالجملة
export const importStock = async (req, res, next) => {
  try {
    if (!req.file) { res.status(400); throw new Error("لم يتم رفع ملف"); }
    const wb = XLSX.read(req.file.buffer, { type: "buffer" });
    const sheet = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet);
    let updated = 0, created = 0;
    for (const r of rows) {
      const sku = r.SKU || r.sku;
      const name = r["الاسم"] || r.name;
      const price = Number(r["السعر"] || r.price || 0);
      const stock = Number(r["المخزون"] || r.stock || 0);
      const category = r["الفئة"] || r.category || "غير مصنّف";
      let product = sku ? await Product.findOne({ sku, "artisan.user": req.user._id }) : null;
      if (product) { product.price = price || product.price; product.stock = stock; await product.save(); updated++; }
      else if (name) {
        await Product.create({ type: "craft", name, description: name, price, stock, category, sku: sku || "AH-" + crypto.randomInt(10000, 99999), artisan: { user: req.user._id, name: req.user.shopName || req.user.fullName, verified: req.user.verificationStatus === "verified", verificationLevel: req.user.verificationLevel || 1 } });
        created++;
      }
    }
    res.json({ message: `تم الاستيراد: ${updated} محدّث، ${created} جديد`, updated, created });
  } catch (err) { next(err); }
};

// ========== 4) الطلبات ==========
export const getSellerOrders = async (req, res, next) => {
  try {
    const sellerId = req.user._id;
    const orders = await Order.find({ "items.seller": sellerId }).sort({ createdAt: -1 });
    const mapped = orders.map((o) => {
      const items = o.items.filter((i) => i.seller && i.seller.toString() === sellerId.toString());
      const amount = items.reduce((s, i) => s + i.price * i.qty, 0);
      return { _id: o._id, orderNumber: o.orderNumber, items, amount, sellerStatus: o.sellerStatus, currentStage: o.currentStage, shippingAddress: o.shippingAddress, shippingCompany: o.shippingCompany, createdAt: o.createdAt };
    });
    res.json({ count: mapped.length, orders: mapped });
  } catch (err) { next(err); }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const { sellerStatus } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) { res.status(404); throw new Error("الطلب غير موجود"); }
    order.sellerStatus = sellerStatus;
    if (sellerStatus === "preparing") order.currentStage = "crafting";
    if (sellerStatus === "handed_to_shipping") order.currentStage = "shipping";
    await order.save();
    res.json({ message: "تم تحديث حالة الطلب", sellerStatus: order.sellerStatus });
  } catch (err) { next(err); }
};

// ========== 5) التحليلات ==========
export const getAnalytics = async (req, res, next) => {
  try {
    const sellerId = req.user._id;
    const orders = await Order.find({ "items.seller": sellerId });
    const products = await Product.find({ "artisan.user": sellerId });
    const store = await getOrCreateStore(req.user);
    const daily = {}; const labels = [];
    for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); d.setHours(0, 0, 0, 0); const key = d.toISOString().slice(0, 10); daily[key] = 0; labels.push(d.toLocaleDateString("ar-EG", { weekday: "short" })); }
    let gross = 0;
    for (const o of orders) {
      const amount = o.items.filter((i) => i.seller && i.seller.toString() === sellerId.toString()).reduce((s, i) => s + i.price * i.qty, 0);
      gross += amount;
      const key = new Date(o.createdAt).toISOString().slice(0, 10);
      if (daily[key] != null) daily[key] += amount;
    }
    const commission = Math.round(gross * (store.commissionRate / 100));
    const net = gross - commission;
    const topProducts = [...products].sort((a, b) => b.salesCount - a.salesCount).slice(0, 5).map((p) => ({ name: p.name, emoji: p.emoji, salesCount: p.salesCount, revenue: p.salesCount * (p.discountPrice || p.price) }));
    res.json({ salesChart: { labels, data: Object.values(daily) }, financial: { gross: Math.round(gross), commission, net, commissionRate: store.commissionRate }, topProducts });
  } catch (err) { next(err); }
};

// ========== 6) الرسائل ==========
export const getConversations = async (req, res, next) => {
  try { const convos = await Conversation.find({ seller: req.user._id }).sort({ lastMessageAt: -1 }); res.json({ conversations: convos }); }
  catch (err) { next(err); }
};

export const replyMessage = async (req, res, next) => {
  try {
    const { text, offerPrice } = req.body;
    const convo = await Conversation.findOne({ _id: req.params.id, seller: req.user._id });
    if (!convo) { res.status(404); throw new Error("المحادثة غير موجودة"); }
    convo.messages.push({ sender: "seller", text, offerPrice: offerPrice ? Number(offerPrice) : undefined, readBySeller: true });
    convo.lastMessageAt = new Date();
    await convo.save();
    // بث فوري عبر Socket.io إن وُجد
    const io = req.app.get("io");
    if (io) io.to(`convo:${convo._id}`).emit("message", { conversationId: convo._id.toString(), message: convo.messages[convo.messages.length - 1] });
    res.json(convo);
  } catch (err) { next(err); }
};

// ========== 7) التقييمات ==========
export const getReviews = async (req, res, next) => {
  try {
    const products = await Product.find({ "artisan.user": req.user._id });
    const reviews = [];
    for (const p of products) for (const r of p.reviews) reviews.push({ productId: p._id, productName: p.name, emoji: p.emoji, reviewId: r._id, userName: r.userName, rating: r.rating, comment: r.comment, sellerReply: r.sellerReply, createdAt: r.createdAt });
    reviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
    const dist = [1, 2, 3, 4, 5].reduce((o, n) => { o[n] = reviews.filter((r) => Math.round(r.rating) === n).length; return o; }, {});
    res.json({ reviews, avg: Math.round(avg * 10) / 10, count: reviews.length, distribution: dist });
  } catch (err) { next(err); }
};

export const replyReview = async (req, res, next) => {
  try {
    const { productId, reviewId, reply } = req.body;
    const product = await Product.findOne({ _id: productId, "artisan.user": req.user._id });
    if (!product) { res.status(404); throw new Error("المنتج غير موجود"); }
    const review = product.reviews.id(reviewId);
    if (!review) { res.status(404); throw new Error("التقييم غير موجود"); }
    review.sellerReply = reply;
    await product.save();
    res.json({ message: "تم إضافة ردك" });
  } catch (err) { next(err); }
};

// ========== 8) المتجر والتحصيل ==========
export const getStore = async (req, res, next) => {
  try { const store = await getOrCreateStore(req.user); res.json(store); } catch (err) { next(err); }
};

export const updateStore = async (req, res, next) => {
  try {
    const store = await getOrCreateStore(req.user);
    const { name, tagline, bio, logoEmoji, bannerColor, governorate } = req.body;
    Object.assign(store, { name: name ?? store.name, tagline: tagline ?? store.tagline, bio: bio ?? store.bio, logoEmoji: logoEmoji ?? store.logoEmoji, bannerColor: bannerColor ?? store.bannerColor, governorate: governorate ?? store.governorate });
    await store.save();
    res.json({ message: "تم حفظ إعدادات المتجر", store });
  } catch (err) { next(err); }
};

// رفع شعار/بنر المتجر
export const uploadStoreMedia = async (req, res, next) => {
  try {
    const store = await getOrCreateStore(req.user);
    if (req.files?.logo?.[0]) store.logoUrl = fileUrl(req, req.files.logo[0].path);
    if (req.files?.banner?.[0]) store.bannerUrl = fileUrl(req, req.files.banner[0].path);
    await store.save();
    res.json({ message: "تم رفع صور المتجر", logoUrl: store.logoUrl, bannerUrl: store.bannerUrl });
  } catch (err) { next(err); }
};

export const updatePayout = async (req, res, next) => {
  try {
    const store = await getOrCreateStore(req.user);
    store.payout = { ...store.payout.toObject(), ...req.body };
    await store.save();
    res.json({ message: "تم حفظ بيانات التحصيل", payout: store.payout });
  } catch (err) { next(err); }
};

// ========== 9) شهادة الأصالة + QR حقيقي ==========
export const generateCertificate = async (req, res, next) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, "artisan.user": req.user._id });
    if (!product) { res.status(404); throw new Error("المنتج غير موجود"); }
    const certId = product.certificateId || "AH-CERT-" + crypto.randomInt(100000, 999999);
    product.certificateId = certId;
    product.authenticityCertified = true;
    await product.save();
    const verifyUrl = `${process.env.CLIENT_URL || "https://asalahub.eg"}/verify/${certId}`;
    const qrDataUrl = await generateQrDataUrl(verifyUrl); // QR حقيقي قابل للمسح
    res.json({ message: "تم توليد شهادة الأصالة", certificateId: certId, verifyUrl, qrDataUrl, product: { name: product.name, artisan: product.artisan.name } });
  } catch (err) { next(err); }
};
