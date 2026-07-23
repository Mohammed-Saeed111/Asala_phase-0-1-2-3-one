import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaTruck, FaLocationDot } from "react-icons/fa6";
import ShopLayout from "../../components/ShopLayout.jsx";
import CheckoutSteps from "../../components/CheckoutSteps.jsx";
import Speakable from "../../components/Speakable.jsx";
import { useStore } from "../../context/StoreContext.jsx";
import { useVoice } from "../../context/VoiceContext.jsx";
const GOVERNORATES = ["القاهرة","الجيزة","الإسكندرية","الدقهلية","الشرقية","المنوفية","القليوبية","الغربية","البحيرة","كفر الشيخ","دمياط","بورسعيد","الإسماعيلية","السويس","أسيوط","سوهاج","قنا","الأقصر","أسوان","المنيا","بني سويف","الفيوم","مطروح","شمال سيناء","جنوب سيناء","البحر الأحمر","الوادي الجديد"];
const COMPANIES = [{ key: "أصالة إكسبريس", label: "أصالة إكسبريس", eta: "3-5 أيام", icon: "🚚" }, { key: "بوسطة", label: "بوسطة", eta: "2-4 أيام", icon: "📦" }, { key: "أرامكس", label: "أرامكس", eta: "1-3 أيام", icon: "✈️" }];
export default function CheckoutShipping() {
  const navigate = useNavigate(); const { cart } = useStore(); const { simpleMode, speak } = useVoice();
  const [addr, setAddr] = useState({ fullName: "", phone: "", governorate: "القاهرة", city: "", street: "", details: "" });
  const [company, setCompany] = useState("أصالة إكسبريس"); const [error, setError] = useState("");
  if (!cart.items || cart.items.length === 0) { navigate("/shop/cart"); return null; }
  const change = (e) => setAddr({ ...addr, [e.target.name]: e.target.value });
  const next = (e) => { e.preventDefault(); if (!addr.fullName || !addr.phone || !addr.city || !addr.street) { setError("من فضلك أكمل كل الحقول المطلوبة"); simpleMode && speak("من فضلك أكمل بيانات العنوان"); return; } sessionStorage.setItem("asala_shipping", JSON.stringify({ shippingAddress: addr, shippingCompany: company })); navigate("/shop/checkout/payment"); };
  return (
    <ShopLayout hideSearch>
      <CheckoutSteps current={1} />
      <div className="max-w-2xl mx-auto">
        <Speakable say="مرحلة الشحن. أدخل عنوانك" as="h1" className="text-xl font-extrabold text-charcoal mb-4 flex items-center gap-2"><FaLocationDot className="text-terracotta" /> عنوان التوصيل</Speakable>
        {error && <div className="mb-4 rounded-xl bg-danger/10 border border-danger/30 text-danger text-sm px-4 py-3">{error}</div>}
        <form onSubmit={next} className="space-y-4">
          <div className="card space-y-4">
            <div className="grid sm:grid-cols-2 gap-4"><div><label className="field-label">الاسم بالكامل</label><input name="fullName" value={addr.fullName} onChange={change} className="field-input" placeholder="اسم المستلم" required /></div><div><label className="field-label">رقم الهاتف</label><input name="phone" value={addr.phone} onChange={change} className="field-input" placeholder="01xxxxxxxxx" required /></div></div>
            <div className="grid sm:grid-cols-2 gap-4"><div><label className="field-label">المحافظة</label><select name="governorate" value={addr.governorate} onChange={change} className="field-input">{GOVERNORATES.map((g) => <option key={g} value={g}>{g}</option>)}</select></div><div><label className="field-label">المدينة / المركز</label><input name="city" value={addr.city} onChange={change} className="field-input" placeholder="مثال: المعادي" required /></div></div>
            <div><label className="field-label">الشارع والعنوان</label><input name="street" value={addr.street} onChange={change} className="field-input" placeholder="اسم الشارع ورقم العقار" required /></div>
            <div><label className="field-label">علامة مميزة (اختياري)</label><input name="details" value={addr.details} onChange={change} className="field-input" placeholder="بجوار..." /></div>
          </div>
          <div><h3 className="font-bold text-charcoal mb-2 flex items-center gap-2"><FaTruck /> اختر شركة الشحن</h3><div className="grid sm:grid-cols-3 gap-3">{COMPANIES.map((c) => <Speakable key={c.key} say={`${c.label}، التوصيل خلال ${c.eta}`} onClick={() => setCompany(c.key)} className={`rounded-xl2 border-2 p-4 text-center transition ${company === c.key ? "border-terracotta bg-terracotta-50" : "border-sand-dark bg-white"}`}><div className="text-3xl">{c.icon}</div><p className="font-bold text-charcoal mt-1">{c.label}</p><p className="text-xs text-charcoal-light">{c.eta}</p></Speakable>)}</div></div>
          <button type="submit" className="btn-primary w-full">متابعة للدفع →</button>
        </form>
      </div>
    </ShopLayout>
  );
}
