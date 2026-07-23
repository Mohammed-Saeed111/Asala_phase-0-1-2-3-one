import express from "express";
import { protect, authorize } from "../middlewares/authMiddleware.js";
import { uploadProductImages, uploadSheet, uploadStoreLogo } from "../middlewares/uploadMiddleware.js";
import {
  getDashboard, getMyProducts, createProduct, updateProduct, deleteProduct, uploadProductPhotos,
  bulkUpdateStock, exportStock, importStock, getSellerOrders, updateOrderStatus, getAnalytics,
  getConversations, replyMessage, getReviews, replyReview,
  getStore, updateStore, uploadStoreMedia, updatePayout, generateCertificate,
} from "../controllers/sellerController.js";

const router = express.Router();
router.use(protect, authorize("seller", "provider"));

// لوحة التحكم
router.get("/dashboard", getDashboard);
// المنتجات
router.get("/products", getMyProducts);
router.post("/products", createProduct);
router.put("/products/:id", updateProduct);
router.delete("/products/:id", deleteProduct);
router.post("/products/upload", uploadProductImages, uploadProductPhotos); // رفع صور
// المخزون
router.put("/stock/bulk", bulkUpdateStock);
router.get("/stock/export", exportStock);
router.post("/stock/import", uploadSheet, importStock); // استيراد Excel/CSV
// الطلبات
router.get("/orders", getSellerOrders);
router.put("/orders/:id/status", updateOrderStatus);
// التحليلات
router.get("/analytics", getAnalytics);
// الرسائل
router.get("/conversations", getConversations);
router.post("/conversations/:id/reply", replyMessage);
// التقييمات
router.get("/reviews", getReviews);
router.post("/reviews/reply", replyReview);
// المتجر والتحصيل
router.get("/store", getStore);
router.put("/store", updateStore);
router.post("/store/media", uploadStoreLogo, uploadStoreMedia); // رفع شعار/بنر
router.put("/store/payout", updatePayout);
// شهادة QR
router.post("/products/:id/certificate", generateCertificate);

export default router;
