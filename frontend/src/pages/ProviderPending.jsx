import { useNavigate } from "react-router-dom";
import StatusScreen from "../components/StatusScreen.jsx";
import DocUpload from "../components/DocUpload.jsx";

export default function ProviderPending() {
  const navigate = useNavigate();
  return (
    <StatusScreen tone="trust" icon="🛡️" title="جارٍ توثيق ملفك المهني" subtitle="ارفع رخصة المزاولة (مستوى 2) للحصول على شارة «صنايعي موثق»."
      steps={[{ label: "إنشاء الحساب", done: true }, { label: "رفع رخصة مزاولة المهنة", active: true }, { label: "التحقق الأمني من المستندات", active: true }, { label: "منح شارة «صنايعي موثق»", done: false }]}
      primaryAction={<button onClick={() => navigate("/provider")} className="btn-trust w-full">الذهاب للوحة الصنايعي</button>}>
      <div className="mt-6 text-right"><DocUpload docType="license" label="ارفع رخصة المزاولة / السجل التجاري" /></div>
      <div className="mt-4 rounded-xl bg-trustblue/5 border border-trustblue/20 p-4 text-right"><p className="text-sm font-semibold text-trustblue mb-1">🔒 لماذا التوثيق المهني؟</p><ul className="text-sm text-charcoal-light space-y-1 list-disc pr-5"><li>يمنحك شارة «صنايعي موثق».</li><li>يحمي المنصة من الحسابات غير المؤهلة.</li><li>مستنداتك مشفّرة بالكامل.</li></ul></div>
    </StatusScreen>
  );
}
