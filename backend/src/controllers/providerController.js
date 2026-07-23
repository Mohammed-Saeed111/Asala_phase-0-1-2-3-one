import Booking from "../models/Booking.js";
import { sendEmail } from "../utils/mailer.js";

/**
 * لوحة الصنايعي (مزود الخدمة) — إدارة حجوزات الخدمات المنزلية
 */

// لوحة التحكم
export const getProviderDashboard = async (req, res, next) => {
  try {
    const providerId = req.user._id;
    const bookings = await Booking.find({ provider: providerId }).sort({ createdAt: -1 });
    const today = new Date(); today.setHours(0, 0, 0, 0);
    let earnings = 0, todayCount = 0, newRequests = 0, completed = 0;
    for (const b of bookings) {
      if (b.status === "completed") { earnings += b.price; completed++; }
      if (b.status === "requested") newRequests++;
      if (new Date(b.createdAt) >= today) todayCount++;
    }
    const rated = bookings.filter((b) => b.rating);
    const satisfaction = rated.length ? rated.reduce((s, b) => s + b.rating, 0) / rated.length : 0;
    res.json({
      stats: { earnings, newRequests, completed, todayCount, totalBookings: bookings.length, satisfaction: Math.round(satisfaction * 10) / 10 },
      recentBookings: bookings.slice(0, 6),
    });
  } catch (err) { next(err); }
};

// كل الحجوزات
export const getBookings = async (req, res, next) => {
  try { const bookings = await Booking.find({ provider: req.user._id }).sort({ createdAt: -1 }); res.json({ count: bookings.length, bookings }); }
  catch (err) { next(err); }
};

// تحديث حالة الحجز / عرض السعر
export const updateBooking = async (req, res, next) => {
  try {
    const { status, price } = req.body;
    const booking = await Booking.findOne({ _id: req.params.id, provider: req.user._id });
    if (!booking) { res.status(404); throw new Error("الحجز غير موجود"); }
    if (status) booking.status = status;
    if (price != null) booking.price = Number(price);
    await booking.save();
    res.json({ message: "تم تحديث الحجز", booking });
  } catch (err) { next(err); }
};

// إنشاء حجز (من طرف العميل)
export const createBooking = async (req, res, next) => {
  try {
    const { providerId, serviceType, description, governorate, address, preferredDate } = req.body;
    const booking = await Booking.create({
      provider: providerId, customer: req.user._id, customerName: req.user.fullName,
      serviceType, description, governorate, address, preferredDate,
    });
    res.status(201).json(booking);
  } catch (err) { next(err); }
};
