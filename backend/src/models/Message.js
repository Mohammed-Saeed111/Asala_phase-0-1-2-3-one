import mongoose from "mongoose";

/**
 * Message Model — محادثات البائع مع المشترين (Phase 3)
 */
const chatMessageSchema = new mongoose.Schema(
  {
    sender: { type: String, enum: ["buyer", "seller"], required: true },
    text: { type: String, required: true },
    offerPrice: { type: Number }, // عرض سعر خاص (Custom Offer)
    readBySeller: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const conversationSchema = new mongoose.Schema(
  {
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    buyer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    buyerName: { type: String, required: true },
    productName: { type: String, default: "" },
    productEmoji: { type: String, default: "🏺" },
    messages: [chatMessageSchema],
    lastMessageAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const Conversation = mongoose.model("Conversation", conversationSchema);
export default Conversation;
