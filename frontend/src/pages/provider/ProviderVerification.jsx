import ProviderLayout from "../../components/ProviderLayout.jsx";
import DocUpload from "../../components/DocUpload.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

export default function ProviderVerification() {
  const { user } = useAuth();
  const status = user?.verificationStatus || "pending";
  const map = { verified: { l: "موثّق ✅", c: "text-success bg-success/10" }, pending: { l: "قيد المراجعة ⏳", c: "text-pending bg-pending/10" }, rejected: { l: "مرفوض ⚠️", c: "text-danger bg-danger/10" }, none: { l: "غير موثّق", c: "text-charcoal-light bg-sand" } };
  const s = map[status] || map.pending;
  return (
    <ProviderLayout title="التوثيق المهني">
      <div className="max-w-2xl space-y-5">
        <div className={`rounded-xl2 p-4 font-semibold ${s.c}`}>حالة التوثيق الحالية: {s.l}</div>
        <div className="card">
          <h3 className="font-bold text-charcoal mb-1">رخصة مزاولة المهنة (مستوى 2)</h3>
          <p className="text-sm text-charcoal-light mb-4">ارفع رخصة المزاولة أو السجل التجاري للحصول على شارة «صنايعي موثق» التي تزيد ثقة العملاء.</p>
          <DocUpload docType="license" label="ارفع رخصة المزاولة / السجل التجاري" />
        </div>
        <div className="card">
          <h3 className="font-bold text-charcoal mb-1">بطاقة الرقم القومي</h3>
          <p className="text-sm text-charcoal-light mb-4">لتأكيد هويتك الشخصية.</p>
          <DocUpload docType="id" label="ارفع صورة البطاقة" />
        </div>
        <div className="rounded-xl bg-trustblue/5 border border-trustblue/20 p-4 text-sm text-charcoal-light">🔒 كل مستنداتك مشفّرة ولا تُعرض لأي طرف خارجي.</div>
      </div>
    </ProviderLayout>
  );
}
