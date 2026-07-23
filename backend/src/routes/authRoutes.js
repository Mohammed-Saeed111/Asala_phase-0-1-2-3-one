import express from "express";
import { register, login, getMe, forgotPassword, verifyResetCode, resetPassword, updateAccessibility, getVerificationStatus, setVerificationStatus, uploadVerificationDoc } from "../controllers/authController.js";
import { protect } from "../middlewares/authMiddleware.js";
import { uploadDocument } from "../middlewares/uploadMiddleware.js";
const router = express.Router();
router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, getMe);
router.post("/forgot-password", forgotPassword);
router.post("/verify-code", verifyResetCode);
router.post("/reset-password", resetPassword);
router.put("/accessibility", protect, updateAccessibility);
router.get("/verification-status", protect, getVerificationStatus);
router.put("/verification-status", protect, setVerificationStatus);
router.post("/verification-doc", protect, uploadDocument, uploadVerificationDoc); // رفع مستند
export default router;
