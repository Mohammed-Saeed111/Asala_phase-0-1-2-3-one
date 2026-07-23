import { useState } from "react";
import { FaFloppyDisk } from "react-icons/fa6";
import ProviderLayout from "../../components/ProviderLayout.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

const SERVICES = ["سباكة", "كهرباء", "نجارة", "دهانات", "تكييف وتبريد", "نقاشة", "محارة", "سيراميك"];

export default function ProviderSettings() {
  const { user } = useAuth();
  const [form, setForm] = useState({ serviceType: user?.serviceType || "سباكة", governorate: "", bio: "", pricePerVisit: "" });
  const [msg, setMsg] = useState("");
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const save = () => { setMsg("تم حفظ الإعدادات ✅"); setTimeout(() => setMsg(""), 3000); };
  return (
    <ProviderLayout title="الإعدادات">
      {msg && <div className="mb-4 rounded-xl bg-success/10 border border-success/30 text-success text-sm px-4 py-3">{msg}</div>}
      <div className="max-w-2xl card space-y-4">
        <h3 className="font-bold text-charcoal">بيانات الخدمة</h3>
        <div><label className="field-label">نوع الخدمة الأساسية</label><select name="serviceType" value={form.serviceType} onChange={change} className="field-input">{SERVICES.map((s) => <option key={s}>{s}</option>)}</select></div>
        <div><label className="field-label">نطاق العمل (المحافظة)</label><input name="governorate" value={form.governorate} onChange={change} className="field-input" placeholder="الجيزة" /></div>
        <div><label className="field-label">نبذة عنك ومهاراتك</label><textarea name="bio" value={form.bio} onChange={change} rows={3} className="field-input" placeholder="خبرة 10 سنوات في أعمال السباكة..." /></div>
        <div><label className="field-label">سعر المعاينة (ج.م)</label><input type="number" name="pricePerVisit" value={form.pricePerVisit} onChange={change} className="field-input" placeholder="100" /></div>
        <button onClick={save} className="btn-trust"><FaFloppyDisk /> حفظ الإعدادات</button>
      </div>
    </ProviderLayout>
  );
}
