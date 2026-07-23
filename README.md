# أصالة هب (Asala Hub) — التطبيق الموحّد (Phase 0 → 3) + كل التكاملات

منصة سوق مصري موثوق: **حرف يدوية**، **مأكولات بيتي**، و**خدمات منزلية** — بضمان مالي **Escrow**، **حلول أميّين** (صوت/أيقونات)، وتكاملات حقيقية.

## 🧱 التقنيات
- **Frontend:** React 18 + Vite + Tailwind (RTL/LTR) + react-icons + socket.io-client
- **Backend:** Node.js + Express (MVC) + MongoDB + JWT + Socket.io + Multer + Nodemailer + qrcode + xlsx

## 🚀 التشغيل
```bash
# Backend
cd backend && npm install && cp .env.example .env && npm run seed && npm run dev
# Frontend
cd frontend && npm install && npm run dev
```
### حسابات تجريبية
- 👤 بائع: `seller@asalahub.eg` / `123456` → `/seller`
- 🔧 صنايعي: `provider@asalahub.eg` / `123456` → `/provider`
- 🛍️ مشتري: `buyer@asalahub.eg` / `123456` → `/shop`

---

## ✅ النواقص التي تم تنفيذها بالكامل

| # | الميزة | التنفيذ |
|---|--------|---------|
| 1 | **رفع الصور الحقيقي** | `multer` + تخزين `/uploads` + معرض صور في المنتجات والمتجر |
| 2 | **بوابات الدفع** | طبقة تجريد `paymentGateway` + موديل `Payment` + تدفّق initiate/confirm + Webhook (فوري/فودافون/بطاقة/محفظة) |
| 3 | **الشات اللحظي** | `Socket.io` (خادم + عميل) — رسائل حيّة + حالة الاتصال |
| 4 | **استيراد/تصدير Excel** | `xlsx` فعلي (.xlsx) للمخزون — قراءة الملف المرفوع وتحديث/إنشاء |
| 5 | **QR حقيقي** | مكتبة `qrcode` تولّد PNG قابل للمسح + تنزيل/طباعة |
| 6 | **Email/SMS فعلي** | `nodemailer` (Ethereal تلقائي بالتطوير) + واجهة SMS — استعادة كلمة المرور والترحيب |
| 7 | **رفع مستندات التوثيق** | رفع بطاقة/رخصة فعلي (`multer`) في شاشات الانتظار وصفحة التوثيق |
| 8 | **لوحة الصنايعي المستقلة** | لوحة تحكم + إدارة حجوزات الخدمات (قبول/عرض سعر/تنفيذ/إنهاء) + توثيق + إعدادات |
| 9 | **الترجمة الإنجليزية (LTR)** | قاموس موسّع + تبديل لغة يقلب الاتجاه بالكامل |

---

## 📦 المراحل
- **Phase 0 & 1:** نظام التصميم + الدخول والتوثيق (10 شاشات)
- **Phase 2:** رحلة المشتري (16 وظيفة) · `/shop` — مع حلول الأميّين (صوت/بحث صوتي/تنقّل بالأيقونات)
- **Phase 3:** لوحة البائع (9 وظائف) · `/seller`
- **Provider:** لوحة الصنايعي · `/provider`

## 🔌 API الرئيسية
`/api/auth` · `/api/products` · `/api/cart` · `/api/orders` · `/api/wishlist` · `/api/seller` · `/api/payments` · `/api/provider`
الملفات المرفوعة تُقدَّم عبر `/uploads`.

## ⚙️ إعدادات .env الاختيارية (للإنتاج)
```
SMTP_HOST, SMTP_USER, SMTP_PASS       # بريد فعلي
SMS_API_KEY                            # مزود SMS
PAYMOB_API_KEY, PAYMENT_WEBHOOK_SECRET # بوابة دفع فعلية
```

© 2026 أصالة هب — Asala Hub.
