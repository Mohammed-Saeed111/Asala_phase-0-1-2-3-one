import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import { useAuth } from "../context/AuthContext.jsx";
const roleMeta = { buyer: { label: "مشتري", color: "terracotta" }, seller: { label: "حرفي / بائع", color: "pending" }, provider: { label: "صنايعي / مزود خدمة", color: "trustblue" } };
export default function Register() {
  const [params] = useSearchParams();
  const role = params.get("role") || "buyer";
  const meta = roleMeta[role] || roleMeta.buyer;
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", password: "", confirm: "", craftType: "", shopName: "", serviceType: "", licenseNumber: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setError("");
    if (form.password !== form.confirm) return setError("كلمتا المرور غير متطابقتين");
    if (form.password.length < 6) return setError("كلمة المرور يجب ألا تقل عن 6 أحرف");
    setLoading(true);
    try {
      const payload = { ...form, role }; delete payload.confirm;
      const data = await register(payload);
      if (data.role === "seller") navigate("/seller-pending");
      else if (data.role === "provider") navigate("/provider-pending");
      else navigate("/shop");
    } catch (err) { setError(err.response?.data?.message || "حدث خطأ أثناء التسجيل"); }
    finally { setLoading(false); }
  };
  return (
    <AuthLayout title="إنشاء حساب جديد" subtitle={<span>نوع الحساب: <span className={`font-bold text-${meta.color}`}>{meta.label}</span> <Link to="/role" className="text-trustblue text-sm hover:underline">(تغيير)</Link></span>} footer={<span>لديك حساب؟ <Link to="/login" className="text-trustblue font-semibold hover:underline">تسجيل الدخول</Link></span>}>
      <form onSubmit={submit} className="space-y-4">
        {error && <div className="rounded-xl bg-danger/10 border border-danger/30 text-danger text-sm px-4 py-3">{error}</div>}
        <div><label className="field-label">الاسم الكامل</label><input name="fullName" value={form.fullName} onChange={change} className="field-input" placeholder="مثال: كريم سعيد" required /></div>
        <div className="grid sm:grid-cols-2 gap-4"><div><label className="field-label">البريد الإلكتروني</label><input type="email" name="email" value={form.email} onChange={change} className="field-input" placeholder="name@example.com" required /></div><div><label className="field-label">رقم الهاتف</label><input name="phone" value={form.phone} onChange={change} className="field-input" placeholder="01xxxxxxxxx" required /></div></div>
        {role === "seller" && (<div className="grid sm:grid-cols-2 gap-4 rounded-xl bg-pending/5 border border-pending/20 p-4"><div className="sm:col-span-2 text-sm font-semibold text-pending">🏺 بيانات النشاط الحرفي</div><div><label className="field-label">اسم المتجر</label><input name="shopName" value={form.shopName} onChange={change} className="field-input" placeholder="معرض الأصالة" required /></div><div><label className="field-label">نوع الحرفة</label><input name="craftType" value={form.craftType} onChange={change} className="field-input" placeholder="خزف / أكل بيتي..." required /></div></div>)}
        {role === "provider" && (<div className="grid sm:grid-cols-2 gap-4 rounded-xl bg-trustblue/5 border border-trustblue/20 p-4"><div className="sm:col-span-2 text-sm font-semibold text-trustblue">🔧 بيانات مزاولة المهنة</div><div><label className="field-label">نوع الخدمة</label><input name="serviceType" value={form.serviceType} onChange={change} className="field-input" placeholder="سباكة / كهرباء..." required /></div><div><label className="field-label">رقم رخصة المزاولة</label><input name="licenseNumber" value={form.licenseNumber} onChange={change} className="field-input" placeholder="رقم الرخصة" required /></div></div>)}
        <div className="grid sm:grid-cols-2 gap-4"><div><label className="field-label">كلمة المرور</label><input type="password" name="password" value={form.password} onChange={change} className="field-input" placeholder="••••••••" required /></div><div><label className="field-label">تأكيد كلمة المرور</label><input type="password" name="confirm" value={form.confirm} onChange={change} className="field-input" placeholder="••••••••" required /></div></div>
        <button type="submit" disabled={loading} className={`btn-${role === "provider" ? "trust" : "primary"} w-full`}>{loading ? "جارٍ الإنشاء..." : "إنشاء الحساب"}</button>
      </form>
    </AuthLayout>
  );
}
