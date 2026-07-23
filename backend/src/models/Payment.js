import mongoose from "mongoose";

/**
 * Payment Model — سجل معاملات الدفع (Phase — تكامل بوابات الدفع)
 */
const paymentSchema = new mongoose.Schema(
  {
    order: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    transactionId: { type: String, unique: true, required: true },
    method: { type: String, enum: ["card", "fawry", "vodafone", "meeza", "wallet"], required: true },
    provider: String,
    amount: { type: Number, required: true },
    status: { type: String, enum: ["initiated", "pending", "paid", "failed", "refunded"], default: "initiated" },
    reference: { type: mongoose.Schema.Types.Mixed }, // بيانات إضافية (كود فوري، رابط iframe...)
    paidAt: Date,
  },
  { timestamps: true }
);

const Payment = mongoose.model("Payment", paymentSchema);
export default Payment;
