import mongoose from "mongoose";
import bcrypt from "bcryptjs";

export const ROLES = { BUYER: "buyer", SELLER: "seller", PROVIDER: "provider" };
export const VERIFICATION_STATUS = { NONE: "none", PENDING: "pending", VERIFIED: "verified", REJECTED: "rejected" };

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: [true, "الاسم الكامل مطلوب"], trim: true, minlength: 3 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, match: [/^\S+@\S+\.\S+$/, "صيغة البريد غير صحيحة"] },
    phone: { type: String, required: true, trim: true },
    password: { type: String, required: true, minlength: 6, select: false },
    role: { type: String, enum: Object.values(ROLES), required: true, default: ROLES.BUYER },
    craftType: { type: String, trim: true },
    shopName: { type: String, trim: true },
    serviceType: { type: String, trim: true },
    licenseNumber: { type: String, trim: true },
    verificationStatus: { type: String, enum: Object.values(VERIFICATION_STATUS), default: VERIFICATION_STATUS.NONE },
    rejectionReason: { type: String, trim: true },
    verificationLevel: { type: Number, enum: [0, 1, 2], default: 0 },
    verificationDocs: [{ type: { type: String }, url: String, uploadedAt: Date }],
    accessibility: {
      highContrast: { type: Boolean, default: false },
      largeText: { type: Boolean, default: false },
      screenReader: { type: Boolean, default: false },
      language: { type: String, default: "ar" },
    },
    avatarUrl: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function (entered) {
  return await bcrypt.compare(entered, this.password);
};

userSchema.statics.initialStatusForRole = function (role) {
  if (role === ROLES.SELLER) return { verificationStatus: VERIFICATION_STATUS.PENDING, verificationLevel: 1 };
  if (role === ROLES.PROVIDER) return { verificationStatus: VERIFICATION_STATUS.PENDING, verificationLevel: 2 };
  return { verificationStatus: VERIFICATION_STATUS.NONE, verificationLevel: 0 };
};

const User = mongoose.model("User", userSchema);
export default User;
