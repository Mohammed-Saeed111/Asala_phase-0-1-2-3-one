import { useNavigate } from "react-router-dom";
import StatusScreen from "../components/StatusScreen.jsx";
import DocUpload from "../components/DocUpload.jsx";

export default function SellerPending() {
  const navigate = useNavigate();
  return (
    <StatusScreen tone="pending" icon="⏳" title="حسابك قيد المراجعة" subtitle="شكرًا لانضمامك كبائع! ارفع صورة بطاقتك لإتمام التوثيق (مستوى 1)."
      steps={[{ label: "إنشاء الحساب", done: true }, { label: "رفع صورة البطاقة الشخصية", active: true }, { label: "مراجعة الفريق (24–48 ساعة)", active: true }, { label: "تفعيل المتجر والبدء في البيع", done: false }]}
      primaryAction={<button onClick={() => navigate("/seller")} className="btn-primary w-full">الذهاب للوحة المتجر</button>}>
      <div className="mt-6 text-right"><DocUpload docType="id" label="ارفع صورة البطاقة الشخصية" /></div>
      <div className="mt-4 rounded-xl bg-pending/5 border border-pending/20 p-4 text-right"><p className="text-sm font-semibold text-pending mb-1">ماذا يحدث الآن؟</p><ul className="text-sm text-charcoal-light space-y-1 list-disc pr-5"><li>سنراجع بياناتك للتأكد من الأصالة.</li><li>ستصلك رسالة فور التفعيل.</li><li>يمكنك تجهيز منتجاتك من الآن.</li></ul></div>
    </StatusScreen>
  );
}
