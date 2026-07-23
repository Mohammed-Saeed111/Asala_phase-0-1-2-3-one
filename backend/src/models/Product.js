import mongoose from "mongoose";

export const PRODUCT_TYPES = { CRAFT: "craft", FOOD: "food", GIFT_SET: "gift_set" };

const reviewRefSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    userName: String,
    rating: { type: Number, min: 1, max: 5 },
    comment: String,
    images: [String],
    deliverySpeed: { type: Number, min: 1, max: 5 },
    sellerReply: { type: String, default: "" },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    type: { type: String, enum: Object.values(PRODUCT_TYPES), required: true },
    name: { type: String, required: true, trim: true },
    nameEn: { type: String, trim: true },
    description: { type: String, required: true },
    story: { type: String },
    price: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, min: 0 },
    currency: { type: String, default: "EGP" },
    images: [{ type: String }],
    emoji: { type: String, default: "🏺" },
    category: { type: String, required: true },
    governorate: { type: String },
    material: { type: String },
    sku: { type: String, trim: true },
    artisan: {
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      name: { type: String, required: true },
      verified: { type: Boolean, default: false },
      verificationLevel: { type: Number, default: 1 },
      rating: { type: Number, default: 0 },
    },
    stock: { type: Number, default: 0 },
    lowStockThreshold: { type: Number, default: 3 },
    isLimited: { type: Boolean, default: false },
    weightKg: { type: Number, default: 0.5 },
    ingredients: [String],
    expiryInfo: { type: String },
    returnPolicy: { type: String },
    bundleItems: [{ product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" }, name: String, emoji: String }],
    bundleDiscount: { type: Number, default: 0 },
    authenticityCertified: { type: Boolean, default: true },
    escrowProtected: { type: Boolean, default: true },
    certificateId: { type: String, default: "" },
    reviews: [reviewRefSchema],
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    bestSeller: { type: Boolean, default: false },
    salesCount: { type: Number, default: 0 },
    status: { type: String, enum: ["active", "draft", "out_of_stock"], default: "active" },
  },
  { timestamps: true }
);

productSchema.methods.recalcRating = function () {
  if (this.reviews.length === 0) { this.rating = 0; this.numReviews = 0; return; }
  this.numReviews = this.reviews.length;
  this.rating = this.reviews.reduce((s, r) => s + r.rating, 0) / this.reviews.length;
};

const Product = mongoose.model("Product", productSchema);
export default Product;
