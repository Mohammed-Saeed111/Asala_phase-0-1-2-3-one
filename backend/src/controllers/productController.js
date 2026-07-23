import Product from "../models/Product.js";

export const getProducts = async (req, res, next) => {
  try {
    const { q, type, category, governorate, minRating, sort, bestSeller } = req.query;
    const filter = {};
    if (q) filter.$or = [
      { name: { $regex: q, $options: "i" } }, { nameEn: { $regex: q, $options: "i" } },
      { category: { $regex: q, $options: "i" } }, { "artisan.name": { $regex: q, $options: "i" } },
    ];
    if (type) filter.type = type;
    if (category) filter.category = category;
    if (governorate) filter.governorate = governorate;
    if (minRating) filter.rating = { $gte: Number(minRating) };
    if (bestSeller === "true") filter.bestSeller = true;
    let query = Product.find(filter);
    if (sort === "price_asc") query = query.sort({ price: 1 });
    else if (sort === "price_desc") query = query.sort({ price: -1 });
    else if (sort === "rating") query = query.sort({ rating: -1 });
    else query = query.sort({ createdAt: -1 });
    const products = await query.exec();
    res.json({ count: products.length, products });
  } catch (err) { next(err); }
};

export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate("bundleItems.product", "name emoji price");
    if (!product) { res.status(404); throw new Error("المنتج غير موجود"); }
    res.json(product);
  } catch (err) { next(err); }
};

export const getCategories = async (req, res, next) => {
  try {
    const categories = await Product.aggregate([
      { $group: { _id: "$category", count: { $sum: 1 }, emoji: { $first: "$emoji" }, type: { $first: "$type" } } },
      { $sort: { count: -1 } },
    ]);
    const governorates = await Product.distinct("governorate");
    res.json({ categories, governorates: governorates.filter(Boolean) });
  } catch (err) { next(err); }
};

export const addReview = async (req, res, next) => {
  try {
    const { rating, comment, images, deliverySpeed } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) { res.status(404); throw new Error("المنتج غير موجود"); }
    product.reviews.push({ user: req.user._id, userName: req.user.fullName, rating: Number(rating), comment, images: images || [], deliverySpeed: deliverySpeed ? Number(deliverySpeed) : undefined });
    product.recalcRating();
    await product.save();
    res.status(201).json({ message: "تم إضافة تقييمك بنجاح", rating: product.rating, numReviews: product.numReviews });
  } catch (err) { next(err); }
};
