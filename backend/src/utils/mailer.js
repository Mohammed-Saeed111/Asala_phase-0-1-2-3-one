import nodemailer from "nodemailer";

/**
 * إرسال البريد الإلكتروني (nodemailer)
 * - في التطوير: يستخدم حساب Ethereal تلقائيًا ويطبع رابط المعاينة.
 * - في الإنتاج: يستخدم بيانات SMTP من .env
 */
let transporter = null;

const getTransporter = async () => {
  if (transporter) return transporter;
  if (process.env.SMTP_HOST) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  } else {
    // حساب اختبار تلقائي للتطوير
    const test = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email", port: 587, secure: false,
      auth: { user: test.user, pass: test.pass },
    });
  }
  return transporter;
};

export const sendEmail = async ({ to, subject, html }) => {
  try {
    const tx = await getTransporter();
    const info = await tx.sendMail({ from: process.env.MAIL_FROM || '"أصالة هب" <no-reply@asalahub.eg>', to, subject, html });
    const preview = nodemailer.getTestMessageUrl(info);
    if (preview) console.log("📧 معاينة البريد:", preview);
    return { ok: true, preview };
  } catch (e) {
    console.error("❌ فشل إرسال البريد:", e.message);
    return { ok: false, error: e.message };
  }
};

/**
 * إرسال SMS — واجهة موحّدة.
 * في الإنتاج: اربط مزود مصري (مثل SMSMisr/Twilio) عبر .env.
 * في التطوير: يطبع الرسالة في الـ console.
 */
export const sendSMS = async ({ to, message }) => {
  if (process.env.SMS_API_KEY) {
    // مكان تكامل مزود SMS الفعلي
    console.log(`📱 (SMS provider) → ${to}: ${message}`);
    return { ok: true };
  }
  console.log(`📱 SMS تجريبي → ${to}: ${message}`);
  return { ok: true, dev: true };
};
