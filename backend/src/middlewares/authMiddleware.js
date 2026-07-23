import jwt from "jsonwebtoken";
import User from "../models/User.js";

/**
 * حماية المسارات — التحقق من وجود توكن صالح
 */
export const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "dev_secret");
      req.user = await User.findById(decoded.id);
      if (!req.user) return res.status(401).json({ message: "المستخدم غير موجود" });
      return next();
    } catch (error) {
      return res.status(401).json({ message: "التوكن غير صالح أو منتهي الصلاحية" });
    }
  }
  return res.status(401).json({ message: "غير مصرح — لا يوجد توكن" });
};

/**
 * تقييد الوصول حسب الدور
 */
export const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: "غير مسموح لك بالوصول لهذا المورد" });
  }
  next();
};
