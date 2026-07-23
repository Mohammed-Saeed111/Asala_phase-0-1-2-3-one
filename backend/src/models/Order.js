import mongoose from "mongoose";

export const ORDER_STAGES = [
  { key: "placed", label: "تم الطلب", labelEn: "Placed", icon: "🛒" },
  { key: "crafting", label: "تحت التصنيع", labelEn: "Crafting", icon: "🔨" },
  { key: "verified", label: "تم التوثيق", labelEn: "Verified", icon: "🛡️" },
  { key: "shipping", label: "قيد الشحن", labelEn: "Shipping", icon: "🚚" },
  { key: "delivered", label: "تم الاستلام", labelEn: "Delivered", icon: "📦" },
];

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    name: String, emoji: String, price: Number, qty: Number,
    reviewed: { type: Boolean, default: false },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [orderItemSchema],
    shippingAddress: { fullName: String, phone: String, governorate: String, city: String, street: String, details: String },
    shippingCompany: { type: String, default: "أصالة إكسبريس" },
    paymentMethod: { type: String, enum: ["card", "fawry", "vodafone", "meeza", "wallet"], required: true },
    paymentStatus: { type: String, enum: ["pending", "paid", "escrow_held", "released"], default: "escrow_held" },
    subtotal: Number, shipping: Number, total: Number,
    currentStage: { type: String, default: "placed" },
    sellerStatus: { type: String, enum: ["new", "preparing", "handed_to_shipping", "completed"], default: "new" },
    stageHistory: [{ stage: String, at: { type: Date, default: Date.now } }],
    estimatedDelivery: Date,
  },
  { timestamps: true }
);

orderSchema.pre("validate", function (next) {
  if (!this.orderNumber) this.orderNumber = "AH-" + Date.now().toString().slice(-8);
  next();
});

const Order = mongoose.model("Order", orderSchema);
export default Order;
