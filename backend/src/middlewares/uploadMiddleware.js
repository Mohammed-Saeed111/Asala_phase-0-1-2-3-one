import multer from "multer";
import path from "path";
import fs from "fs";
import crypto from "crypto";

/**
 * رفع الملفات (multer) — صور المنتجات، مستندات التوثيق، شعار المتجر
 * التخزين محلي داخل /uploads ويُقدَّم عبر /uploads static
 */
const ensureDir = (dir) => { if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true }); };

const makeStorage = (folder) =>
  multer.diskStorage({
    destination: (req, file, cb) => {
      const dir = path.join(process.cwd(), "uploads", folder);
      ensureDir(dir);
      cb(null, dir);
    },
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname) || ".jpg";
      const name = crypto.randomBytes(10).toString("hex") + "-" + Date.now() + ext;
      cb(null, name);
    },
  });

// فلترة الصور فقط
const imageFilter = (req, file, cb) => {
  const ok = /jpeg|jpg|png|webp|gif/.test(file.mimetype);
  cb(ok ? null : new Error("يُسمح بالصور فقط (jpg, png, webp)"), ok);
};

// فلترة صور + PDF (للمستندات)
const docFilter = (req, file, cb) => {
  const ok = /jpeg|jpg|png|webp|pdf/.test(file.mimetype);
  cb(ok ? null : new Error("يُسمح بالصور أو ملفات PDF فقط"), ok);
};

// فلترة ملفات Excel/CSV (لاستيراد المخزون)
const sheetFilter = (req, file, cb) => {
  const ok = /sheet|excel|csv|octet-stream/.test(file.mimetype) || /\.(xlsx|xls|csv)$/i.test(file.originalname);
  cb(ok ? null : new Error("يُسمح بملفات Excel أو CSV فقط"), ok);
};

export const uploadProductImages = multer({ storage: makeStorage("products"), fileFilter: imageFilter, limits: { fileSize: 5 * 1024 * 1024 } }).array("images", 6);
export const uploadDocument = multer({ storage: makeStorage("documents"), fileFilter: docFilter, limits: { fileSize: 8 * 1024 * 1024 } }).single("document");
export const uploadStoreLogo = multer({ storage: makeStorage("stores"), fileFilter: imageFilter, limits: { fileSize: 3 * 1024 * 1024 } }).fields([{ name: "logo", maxCount: 1 }, { name: "banner", maxCount: 1 }]);
export const uploadSheet = multer({ storage: multer.memoryStorage(), fileFilter: sheetFilter, limits: { fileSize: 5 * 1024 * 1024 } }).single("file");

// تحويل المسار إلى رابط عام
export const fileUrl = (req, filePath) => {
  const rel = filePath.split("uploads")[1].replace(/\\/g, "/");
  return `/uploads${rel}`;
};
