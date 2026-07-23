import express from "express";
import { startPayment, confirmPayment, paymentWebhook } from "../controllers/paymentController.js";
import { protect } from "../middlewares/authMiddleware.js";
const router = express.Router();
router.post("/initiate", protect, startPayment);
router.post("/confirm", protect, confirmPayment);
router.post("/webhook", paymentWebhook); // عام (بدون حماية توكن، يُتحقق بالتوقيع)
export default router;
