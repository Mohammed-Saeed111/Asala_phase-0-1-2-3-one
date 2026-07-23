import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
export default function RoleSelection() {
  const navigate = useNavigate();
  const roles = [
    { key: "buyer", icon: "🛍️", title: "مشتري", desc: "أبحث عن حرف يدوية، أكل بيتي، أو خدمات موثوقة.", accent: "border-terracotta hover:bg-terracotta-50", note: "دخول فوري بدون توثيق" },
    { key: "seller", icon: "🏺", title: "حرفي / بائع", desc: "أبيع منتجات حرفية أو مأكولات بيتي.", accent: "border-pending hover:bg-pending/5", note: "يتطلب توثيق الهوية (مستوى 1)" },
    { key: "provider", icon: "🔧", title: "صنايعي / مزود خدمة", desc: "أقدم خدمات منزلية باحترافية.", accent: "border-trustblue hover:bg-trustblue/5", note: "يتطلب رخصة مزاولة (مستوى 2)" },
  ];
  const choose = (role) => navigate(`/register?role=${role}`);
  return (
    <AuthLayout title="اختر نوع حسابك" subtitle="نخصّص تجربتك بالكامل حسب دورك في المنصة." footer={<span>لديك حساب بالفعل؟ <a href="/login" className="text-trustblue font-semibold hover:underline">سجّل الدخول</a></span>}>
      <div className="space-y-4">
        {roles.map((r) => (
          <button key={r.key} onClick={() => choose(r.key)} className={`w-full text-right rounded-xl2 border-2 bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 ${r.accent}`}>
            <div className="flex items-start gap-4">
              <div className="text-3xl">{r.icon}</div>
              <div className="flex-1"><h3 className="font-bold text-charcoal text-lg">{r.title}</h3><p className="text-charcoal-light text-sm mt-0.5">{r.desc}</p><span className="inline-block mt-2 text-[11px] font-semibold text-charcoal-light bg-sand rounded-full px-2.5 py-0.5">{r.note}</span></div>
            </div>
          </button>
        ))}
      </div>
    </AuthLayout>
  );
}
