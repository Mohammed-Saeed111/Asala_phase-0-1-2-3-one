import mongoose from "mongoose";

/**
 * Booking Model — حجز خدمة منزلية من صنايعي (مزود خدمة)
 */
export const BOOKING_STATUS = ["requested", "accepted", "in_progress", "completed", "cancelled"];

const bookingSchema = new mongoose.Schema(
  {
    bookingNumber: { type: String, unique: true },
    provider: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    customerName: String,
    serviceType: { type: String, required: true }, // سباكة / كهرباء...
    description: String,
    governorate: String,
    address: String,
    preferredDate: Date,
    price: { type: Number, default: 0 }, // عرض السعر
    status: { type: String, enum: BOOKING_STATUS, default: "requested" },
    rating: { type: Number, min: 1, max: 5 },
    review: String,
  },
  { timestamps: true }
);

bookingSchema.pre("validate", function (next) {
  if (!this.bookingNumber) this.bookingNumber = "BK-" + Date.now().toString().slice(-8);
  next();
});

const Booking = mongoose.model("Booking", bookingSchema);
export default Booking;
