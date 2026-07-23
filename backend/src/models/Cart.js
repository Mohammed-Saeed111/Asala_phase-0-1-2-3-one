import mongoose from "mongoose";

const cartItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    name: String, emoji: String, price: Number,
    qty: { type: Number, default: 1, min: 1 },
    weightKg: { type: Number, default: 0.5 }, isLimited: Boolean,
  },
  { _id: false }
);

const cartSchema = new mongoose.Schema(
  { user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true }, items: [cartItemSchema] },
  { timestamps: true }
);

cartSchema.methods.summary = function () {
  const subtotal = this.items.reduce((s, i) => s + i.price * i.qty, 0);
  const totalWeight = this.items.reduce((s, i) => s + (i.weightKg || 0.5) * i.qty, 0);
  const shipping = subtotal >= 1000 ? 0 : Math.round(30 + Math.max(0, totalWeight - 1) * 10);
  return {
    itemsCount: this.items.reduce((s, i) => s + i.qty, 0),
    subtotal, shipping, total: subtotal + shipping,
    totalWeight: Math.round(totalWeight * 10) / 10,
  };
};

const Cart = mongoose.model("Cart", cartSchema);
export default Cart;
