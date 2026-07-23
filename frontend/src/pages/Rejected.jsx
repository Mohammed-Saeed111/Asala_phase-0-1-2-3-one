import { useNavigate } from "react-router-dom";
import StatusScreen from "../components/StatusScreen.jsx";
import { useAuth } from "../context/AuthContext.jsx";
export default function Rejected() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const reason = user?.rejectionReason || "لم تكن المستندات واضحة بالقدر الكافي، أو أن البيانات لا تتطابق مع رخصة المزاولة.";
  return (
    <StatusScreen tone="danger" icon="⚠️" title="تعذّر توثيق حسابك" subtitle="راجعنا طلبك ولم نتمكن من اعتماده هذه المرة — لكن يمكنك التعديل وإعادة التقديم."
      primaryAction={<button onClick={() => navigate(user?.role === "provider" ? "/provider-pending" : "/seller-pending")} className="btn-primary w-full">🔄 تعديل البيانات وإعادة التقديم</button>}>
      <div className="mt-2 rounded-xl bg-danger/10 border border-danger/30 p-4 text-right"><p className="text-sm font-semibold text-danger mb-1">سبب الرفض:</p><p className="text-sm text-charcoal">{reason}</p></div>
      <div className="mt-4 rounded-xl bg-sand p-4 text-right"><p className="text-sm font-semibold text-charcoal mb-1">نصائح لقبول سريع:</p><ul className="text-sm text-charcoal-light space-y-1 list-disc pr-5"><li>ارفع صورة واضحة وكاملة الأركان.</li><li>تأكد من تطابق الاسم مع بيانات الحساب.</li><li>تأكد من أن المستند ساري المفعول.</li></ul></div>
    </StatusScreen>
  );
}
