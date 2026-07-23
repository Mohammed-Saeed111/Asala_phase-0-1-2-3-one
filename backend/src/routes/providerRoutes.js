import express from "express";
import { protect, authorize } from "../middlewares/authMiddleware.js";
import { getProviderDashboard, getBookings, updateBooking, createBooking } from "../controllers/providerController.js";

const router = express.Router();
router.use(protect);
// إنشاء حجز متاح لأي مستخدم مسجّل
router.post("/bookings", createBooking);
// إدارة الحجوزات — للصنايعي فقط
router.get("/dashboard", authorize("provider"), getProviderDashboard);
router.get("/bookings", authorize("provider"), getBookings);
router.put("/bookings/:id", authorize("provider"), updateBooking);
export default router;
