import mongoose from "mongoose";

/**
 * Store Model — إعدادات المتجر وبيانات التحصيل (Phase 3)
 * متجر واحد لكل بائع/حرفي
 */
const storeSchema = new mongoose.Schema(
  {
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    name: { type: String, required: true, trim: true },
    tagline: { type: String, default: "" },
    bio: { type: String, default: "" },
    logoEmoji: { type: String, default: "🏺" },
    logoUrl: { type: String, default: "" },
    bannerUrl: { type: String, default: "" },
    bannerColor: { type: String, default: "#c0573e" },
    governorate: { type: String, default: "" },

    // بيانات تحصيل الأموال (Payouts)
    payout: {
      method: { type: String, enum: ["vodafone", "instapay", "bank", ""], default: "" },
      walletNumber: { type: String, default: "" }, // فودافون كاش / إنستاباي
      bankName: { type: String, default: "" },
      bankAccount: { type: String, default: "" },
      accountHolder: { type: String, default: "" },
    },

    // الرصيد المالي
    balance: {
      available: { type: Number, default: 0 }, // متاح للسحب
      pending: { type: Number, default: 0 }, // محجوز في الضمان
      totalEarned: { type: Number, default: 0 },
    },

    commissionRate: { type: Number, default: 10 }, // عمولة المنصة %
  },
  { timestamps: true }
);

const Store = mongoose.model("Store", storeSchema);
export default Store;
