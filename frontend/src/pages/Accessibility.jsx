import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import { applyA11y, useAuth } from "../context/AuthContext.jsx";
import { authService } from "../services/api.js";
export default function Accessibility() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [prefs, setPrefs] = useState({ highContrast: false, largeText: false, screenReader: false, language: "ar" });
  const [saved, setSaved] = useState(false);
  useEffect(() => { const stored = JSON.parse(localStorage.getItem("asala_a11y") || "null"); if (stored) setPrefs(stored); }, []);
  useEffect(() => { applyA11y(prefs); }, [prefs]);
  const toggle = (k) => setPrefs((p) => ({ ...p, [k]: !p[k] }));
  const save = async () => { localStorage.setItem("asala_a11y", JSON.stringify(prefs)); applyA11y(prefs); if (user) { try { await authService.updateAccessibility(prefs); } catch (_) {} } setSaved(true); setTimeout(() => setSaved(false), 2500); };
  const options = [{ key: "highContrast", icon: "🌗", title: "وضع التباين العالي", desc: "ألوان أوضح وتباين أعلى." }, { key: "largeText", icon: "🔠", title: "تكبير النصوص", desc: "حجم خط أكبر لكبار السن." }, { key: "screenReader", icon: "🔊", title: "دعم قارئ الشاشة", desc: "تحسينات للمكفوفين." }];
  return (
    <AuthLayout title="إعدادات الوصول ♿" subtitle="نجعل أصالة هب متاحًا للجميع." footer={<button onClick={() => navigate(-1)} className="text-trustblue font-semibold hover:underline">رجوع</button>}>
      <div className="space-y-3">
        {options.map((o) => (<button key={o.key} onClick={() => toggle(o.key)} className={`w-full text-right rounded-xl2 border-2 p-4 transition-all ${prefs[o.key] ? "border-trustblue bg-trustblue/5" : "border-sand-dark bg-white"}`}><div className="flex items-center gap-3"><span className="text-2xl">{o.icon}</span><div className="flex-1"><h3 className="font-bold text-charcoal">{o.title}</h3><p className="text-sm text-charcoal-light">{o.desc}</p></div><span className={`w-11 h-6 rounded-full transition relative ${prefs[o.key] ? "bg-trustblue" : "bg-sand-dark"}`}><span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-all ${prefs[o.key] ? "left-0.5" : "right-0.5"}`} /></span></div></button>))}
        <div className="rounded-xl2 border-2 border-sand-dark bg-white p-4"><label className="field-label">🌐 لغة الواجهة</label><select className="field-input" value={prefs.language} onChange={(e) => setPrefs({ ...prefs, language: e.target.value })}><option value="ar">العربية (RTL)</option><option value="en">English</option><option value="fr">Français (للسياح)</option></select></div>
      </div>
      <button onClick={save} className="btn-trust w-full mt-5">حفظ الإعدادات</button>
      {saved && <p className="text-center text-success text-sm mt-3">✔ تم حفظ إعداداتك بنجاح</p>}
    </AuthLayout>
  );
}
