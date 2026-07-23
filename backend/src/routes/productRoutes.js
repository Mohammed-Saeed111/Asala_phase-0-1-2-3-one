import express from "express";
import { getProducts, getProductById, getCategories, addReview } from "../controllers/productController.js";
import { protect } from "../middlewares/authMiddleware.js";
const router = express.Router();
router.get("/", getProducts);
router.get("/meta/categories", getCategories);
router.get("/:id", getProductById);
router.post("/:id/reviews", protect, addReview);
export default router;
