import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import Product from "../models/Product.js";
import Store from "../models/Store.js";
import Conversation from "../models/Message.js";
import Booking from "../models/Booking.js";

dotenv.config();

const run = async () => {
  await connectDB();
  await Promise.all([User.deleteMany({}), Product.deleteMany({}), Store.deleteMany({}), Conversation.deleteMany({}), Booking.deleteMany({})]);

  const seller = await User.create({ fullName: "معلم رجب الأخميمي", email: "seller@asalahub.eg", phone: "01000000001", password: "123456", role: "seller", shopName: "معرض الأصالة", craftType: "فخار", verificationStatus: "verified", verificationLevel: 1 });
  const buyer = await User.create({ fullName: "كريم المشتري", email: "buyer@asalahub.eg", phone: "01000000002", password: "123456", role: "buyer" });
  const provider = await User.create({ fullName: "أسطى محمود السباك", email: "provider@asalahub.eg", phone: "01000000003", password: "123456", role: "provider", serviceType: "سباكة", licenseNumber: "LIC-2024-777", verificationStatus: "verified", verificationLevel: 2 });

  const base = { user: seller._id, name: seller.shopName, verified: true, verificationLevel: 1, rating: 4.8 };
  const products = [
    { type: "craft", name: "طبق فخار أخميمي مزخرف", nameEn: "Akhmim Pottery Plate", description: "طبق فخار مصنوع يدويًا بزخارف صعيدية.", story: "صُنع في ورشة عائلية بأخميم توارثت الحرفة لأربعة أجيال.", price: 450, discountPrice: 380, emoji: "🏺", category: "فخار", governorate: "أخميم", material: "طين أسواني", stock: 8, isLimited: true, weightKg: 1.2, bestSeller: true, salesCount: 34, sku: "AH-10001", rating: 4.7, numReviews: 2, artisan: base, reviews: [{ userName: "منى", rating: 5, comment: "قطعة رائعة وأصلية!" }, { userName: "أحمد", rating: 4, comment: "جميل لكن التوصيل تأخر يوم." }] },
    { type: "craft", name: "طقم نحاس مطروق", nameEn: "Copper Set", description: "طقم نحاس مطروق يدويًا بنقوش إسلامية.", story: "من قلب خان الخليلي، صنعة النحّاسين العريقة.", price: 1350, discountPrice: 1150, emoji: "🫖", category: "نحاسيات", governorate: "القاهرة", material: "نحاس أصفر", stock: 2, weightKg: 2.0, salesCount: 18, sku: "AH-10002", rating: 4.5, numReviews: 1, artisan: base, reviews: [{ userName: "سارة", rating: 5, comment: "تحفة فنية حقيقية." }] },
    { type: "food", name: "عسل نحل جبلي طبيعي", nameEn: "Mountain Honey", description: "عسل نحل جبلي خام 100%.", price: 320, discountPrice: 280, emoji: "🍯", category: "عسل ومربات", governorate: "جنوب سيناء", stock: 40, weightKg: 1.0, bestSeller: true, salesCount: 67, sku: "AH-10003", ingredients: ["عسل نحل جبلي خام"], expiryInfo: "صلاحية سنتان.", returnPolicy: "يُسترجع فقط إذا كانت العبوة مغلقة.", rating: 4.9, numReviews: 0, artisan: base, reviews: [] },
    { type: "craft", name: "فانوس نحاسي مشغول", nameEn: "Brass Lantern", description: "فانوس نحاسي مشغول يدويًا.", story: "صناعة الفوانيس التي تضيء ليالي رمضان.", price: 650, emoji: "🪔", category: "نحاسيات", governorate: "القاهرة", material: "نحاس", stock: 20, weightKg: 1.5, salesCount: 28, sku: "AH-10004", rating: 4.7, numReviews: 0, artisan: base, reviews: [] },
  ];
  for (const p of products) { const doc = new Product(p); doc.recalcRating(); await doc.save(); }

  await Store.create({ owner: seller._id, name: "معرض الأصالة", tagline: "تراث مصري أصيل من قلب الصعيد", bio: "نصنع الفخار والنحاسيات يدويًا منذ أربعة أجيال.", logoEmoji: "🏺", governorate: "أخميم", payout: { method: "vodafone", walletNumber: "01000000001", accountHolder: "رجب الأخميمي" }, balance: { available: 4200, pending: 1150, totalEarned: 15400 }, commissionRate: 10 });

  await Conversation.create({ seller: seller._id, buyer: buyer._id, buyerName: "كريم المشتري", productName: "طبق فخار أخميمي", productEmoji: "🏺", messages: [{ sender: "buyer", text: "السلام عليكم، هل يمكن تخصيص لون الطبق؟", readBySeller: false }], lastMessageAt: new Date() });

  await Booking.create({ provider: provider._id, customer: buyer._id, customerName: "كريم المشتري", serviceType: "سباكة", description: "تسريب في مواسير المطبخ", governorate: "الجيزة", address: "المهندسين، شارع جامعة الدول", status: "requested" });
  await Booking.create({ provider: provider._id, customer: buyer._id, customerName: "كريم المشتري", serviceType: "سباكة", description: "تركيب سخان مياه", governorate: "الجيزة", address: "الدقي", price: 350, status: "completed", rating: 5, review: "شغل ممتاز وسريع" });

  console.log("✅ تم إدخال البيانات التجريبية");
  console.log("👤 بائع: seller@asalahub.eg / 123456");
  console.log("🔧 صنايعي: provider@asalahub.eg / 123456");
  console.log("🛍️ مشتري: buyer@asalahub.eg / 123456");
  await mongoose.disconnect();
  process.exit(0);
};

run().catch((e) => { console.error("❌", e); process.exit(1); });
