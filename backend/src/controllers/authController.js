import crypto from "crypto";
import User, { VERIFICATION_STATUS } from "../models/User.js";
import generateToken from "../utils/generateToken.js";
import { sendEmail, sendSMS } from "../utils/mailer.js";
import { fileUrl } from "../middlewares/uploadMiddleware.js";

const resetCodes = new Map();

export const register = async (req, res, next) => {
  try {
    const { fullName, email, phone, password, role, craftType, shopName, serviceType, licenseNumber } = req.body;
    if (!fullName || !email || !phone || !password || !role) { res.status(400); throw new Error("جميع الحقول الأساسية مطلوبة"); }
    const exists = await User.findOne({ email });
    if (exists) { res.status(400); throw new Error("هذا البريد الإلكتروني مسجل بالفعل"); }
    const status = User.initialStatusForRole(role);
    const user = await User.create({ fullName, email, phone, password, role, craftType, shopName, serviceType, licenseNumber, ...status });
    // رسالة ترحيب
    sendEmail({ to: email, subject: "مرحبًا بك في أصالة هب 🇪🇬", html: `<div dir="rtl"><h2>أهلاً ${fullName}!</h2><p>تم إنشاء حسابك بنجاح كـ ${role === "buyer" ? "مشتري" : role === "seller" ? "بائع/حرفي" : "صنايعي/مزود خدمة"}.</p></div>` });
    res.status(201).json({
      _id: user._id, fullName: user.fullName, email: user.email, role: user.role,
      verificationStatus: user.verificationStatus, verificationLevel: user.verificationLevel,
      token: generateToken(user._id),
    });
  } catch (err) { next(err); }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.matchPassword(password))) { res.status(401); throw new Error("البريد الإلكتروني أو كلمة المرور غير صحيحة"); }
    res.json({
      _id: user._id, fullName: user.fullName, email: user.email, role: user.role,
      verificationStatus: user.verificationStatus, verificationLevel: user.verificationLevel,
      rejectionReason: user.rejectionReason, accessibility: user.accessibility, token: generateToken(user._id),
    });
  } catch (err) { next(err); }
};

export const getMe = async (req, res) => res.json(req.user);

export const forgotPassword = async (req, res, next) => {
  try {
    const { email, phone, channel } = req.body;
    const query = channel === "phone" ? { phone } : { email };
    const user = await User.findOne(query);
    if (user) {
      const code = crypto.randomInt(100000, 999999).toString();
      resetCodes.set(user.email, { code, expires: Date.now() + 10 * 60 * 1000 });
      // إرسال فعلي عبر البريد أو SMS
      if (channel === "phone") {
        await sendSMS({ to: user.phone, message: `رمز استعادة كلمة المرور في أصالة هب: ${code}` });
      } else {
        await sendEmail({ to: user.email, subject: "رمز استعادة كلمة المرور — أصالة هب", html: `<div dir="rtl"><h2>رمز التحقق</h2><p style="font-size:28px;font-weight:bold;letter-spacing:4px">${code}</p><p>صالح لمدة 10 دقائق.</p></div>` });
      }
      console.log(`🔐 رمز استعادة لـ ${user.email}: ${code}`);
    }
    res.json({
      message: "إذا كان الحساب موجودًا، فسيصلك رمز التحقق عبر " + (channel === "phone" ? "الرسائل النصية" : "البريد الإلكتروني"),
      devCode: process.env.NODE_ENV === "production" ? undefined : (user ? resetCodes.get(user.email).code : undefined),
    });
  } catch (err) { next(err); }
};

export const verifyResetCode = async (req, res, next) => {
  try {
    const { email, code } = req.body;
    const entry = resetCodes.get(email);
    if (!entry || entry.code !== code || entry.expires < Date.now()) { res.status(400); throw new Error("الرمز غير صحيح أو منتهي الصلاحية"); }
    res.json({ message: "تم التحقق من الرمز بنجاح", verified: true });
  } catch (err) { next(err); }
};

export const resetPassword = async (req, res, next) => {
  try {
    const { email, code, newPassword } = req.body;
    const entry = resetCodes.get(email);
    if (!entry || entry.code !== code || entry.expires < Date.now()) { res.status(400); throw new Error("الرمز غير صحيح أو منتهي الصلاحية"); }
    const user = await User.findOne({ email });
    if (!user) { res.status(404); throw new Error("المستخدم غير موجود"); }
    user.password = newPassword;
    await user.save();
    resetCodes.delete(email);
    await sendEmail({ to: user.email, subject: "تم تغيير كلمة المرور — أصالة هب", html: `<div dir="rtl"><p>تم تحديث كلمة مرور حسابك بنجاح. إذا لم تكن أنت، تواصل معنا فورًا.</p></div>` });
    res.json({ message: "تم تحديث كلمة المرور بنجاح" });
  } catch (err) { next(err); }
};

export const updateAccessibility = async (req, res, next) => {
  try {
    const { highContrast, largeText, screenReader, language } = req.body;
    req.user.accessibility = { highContrast: !!highContrast, largeText: !!largeText, screenReader: !!screenReader, language: language || "ar" };
    await req.user.save();
    res.json({ message: "تم حفظ إعدادات الوصول", accessibility: req.user.accessibility });
  } catch (err) { next(err); }
};

export const getVerificationStatus = async (req, res) => {
  res.json({ role: req.user.role, verificationStatus: req.user.verificationStatus, verificationLevel: req.user.verificationLevel, rejectionReason: req.user.rejectionReason, verificationDocs: req.user.verificationDocs });
};

export const setVerificationStatus = async (req, res, next) => {
  try {
    const { status, reason } = req.body;
    if (!Object.values(VERIFICATION_STATUS).includes(status)) { res.status(400); throw new Error("حالة توثيق غير صحيحة"); }
    req.user.verificationStatus = status;
    req.user.rejectionReason = status === VERIFICATION_STATUS.REJECTED ? reason || "لم يتم استيفاء متطلبات التوثيق" : "";
    await req.user.save();
    res.json({ message: "تم تحديث حالة التوثيق", verificationStatus: req.user.verificationStatus });
  } catch (err) { next(err); }
};

/**
 * رفع مستند التوثيق (بطاقة هوية / رخصة مزاولة) — يحفظ الرابط ويحوّل الحالة لـ pending
 */
export const uploadVerificationDoc = async (req, res, next) => {
  try {
    if (!req.file) { res.status(400); throw new Error("لم يتم رفع أي ملف"); }
    const url = fileUrl(req, req.file.path);
    const docType = req.body.docType || (req.user.role === "provider" ? "license" : "id");
    req.user.verificationDocs = req.user.verificationDocs || [];
    req.user.verificationDocs.push({ type: docType, url, uploadedAt: new Date() });
    req.user.verificationStatus = "pending";
    req.user.rejectionReason = "";
    await req.user.save();
    res.status(201).json({ message: "تم رفع المستند بنجاح، جارٍ المراجعة", url, verificationStatus: "pending" });
  } catch (err) { next(err); }
};
