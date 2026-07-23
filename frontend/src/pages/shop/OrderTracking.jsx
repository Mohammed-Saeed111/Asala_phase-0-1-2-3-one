import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaCheck } from "react-icons/fa6";
import ShopLayout from "../../components/ShopLayout.jsx";
import Speakable from "../../components/Speakable.jsx";
import ReadAloudButton from "../../components/ReadAloudButton.jsx";
import { orderService } from "../../services/api.js";
import { useVoice } from "../../context/VoiceContext.jsx";
export default function OrderTracking() {
  const { id } = useParams(); const navigate = useNavigate(); const { simpleMode, speak } = useVoice(); const [data, setData] = useState(null);
  useEffect(() => { orderService.get(id).then((r) => setData(r.data)); }, [id]);
  const currentIdx = data ? data.stages.findIndex((s) => s.key === data.order.currentStage) : 0;
  useEffect(() => { if (data && simpleMode) speak(`حالة طلبك الآن: ${data.stages[currentIdx].label}`); }, [data, simpleMode]);
  const advance = async () => { const { data: res } = await orderService.advance(id); setData(res); const idx = res.stages.findIndex((s) => s.key === res.order.currentStage); simpleMode && speak(`تم تحديث الحالة إلى: ${res.stages[idx].label}`); };
  if (!data) return <ShopLayout hideSearch><div className="card h-96 animate-pulse bg-sand/50" /></ShopLayout>;
  const { order, stages } = data;
  const spoken = `تتبّع الطلب رقم ${order.orderNumber}. الحالة الحالية: ${stages[currentIdx].label}.`;
  return (
    <ShopLayout hideSearch>
      <button onClick={() => navigate(-1)} className="text-charcoal-light mb-4 inline-flex items-center gap-1 hover:text-terracotta">→ رجوع</button>
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-4"><Speakable say={spoken} as="h1" className="text-xl font-extrabold text-charcoal">تتبّع الطلب</Speakable><ReadAloudButton text={spoken} label="اسمع الحالة" size="sm" /></div>
        <div className="card">
          <div className="flex items-center justify-between mb-6"><span className="text-charcoal-light">رقم الطلب</span><span className="font-extrabold text-charcoal font-mono">{order.orderNumber}</span></div>
          <div className="space-y-0">{stages.map((s, i) => { const done = i < currentIdx; const active = i === currentIdx; const stamp = order.stageHistory?.find((h) => h.stage === s.key); return <Speakable key={s.key} say={`${s.label}${done ? "، تم" : active ? "، الحالة الحالية" : ""}`} className="flex gap-4"><div className="flex flex-col items-center"><div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl transition ${done ? "bg-success text-white" : active ? "bg-terracotta text-white ring-4 ring-terracotta/20" : "bg-sand text-charcoal-light"}`}>{done ? <FaCheck /> : <span aria-hidden>{s.icon}</span>}</div>{i < stages.length - 1 && <div className={`w-1 h-12 ${done ? "bg-success" : "bg-sand"}`} />}</div><div className="pt-2 pb-4"><p className={`font-bold ${active ? "text-terracotta" : done ? "text-charcoal" : "text-charcoal-light"}`}>{s.label}</p>{stamp && <p className="text-xs text-charcoal-light">{new Date(stamp.at).toLocaleString("ar-EG", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</p>}{active && <p className="text-sm text-charcoal-light mt-0.5">طلبك في هذه المرحلة الآن</p>}</div></Speakable>; })}</div>
          <div className="mt-2 rounded-xl bg-deepgreen/10 p-3 text-sm text-deepgreen">🛡️ حالة الضمان: {order.paymentStatus === "released" ? "تم تحويل المبلغ للبائع بعد الاستلام" : "المبلغ محجوز بأمان حتى تأكيد استلامك"}</div>
          <div className="mt-5 space-y-2">{currentIdx < stages.length - 1 ? <button onClick={advance} className="btn-outline w-full">تحديث الحالة (محاكاة)</button> : <button onClick={() => navigate(`/shop/review/${order._id}`)} className="btn-primary w-full">⭐ قيّم المنتج والحرفي</button>}</div>
        </div>
      </div>
    </ShopLayout>
  );
}
