import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBoxOpen, FaRotateRight, FaLocationArrow, FaFileInvoice } from "react-icons/fa6";
import ShopLayout from "../../components/ShopLayout.jsx";
import Speakable from "../../components/Speakable.jsx";
import { orderService } from "../../services/api.js";
import { useStore } from "../../context/StoreContext.jsx";
import { useVoice } from "../../context/VoiceContext.jsx";
const STAGE_LABELS = { placed: { label: "تم الطلب", color: "text-trustblue", icon: "🛒" }, crafting: { label: "تحت التصنيع", color: "text-pending", icon: "🔨" }, verified: { label: "تم التوثيق", color: "text-trustblue", icon: "🛡️" }, shipping: { label: "قيد الشحن", color: "text-pending", icon: "🚚" }, delivered: { label: "تم الاستلام", color: "text-success", icon: "📦" } };
export default function OrderHistory() {
  const [orders, setOrders] = useState([]); const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); const { refresh } = useStore(); const { simpleMode, speak } = useVoice();
  useEffect(() => { orderService.list().then((r) => setOrders(r.data.orders)).finally(() => setLoading(false)); }, []);
  useEffect(() => { if (simpleMode && !loading) speak(`لديك ${orders.length} طلب`); }, [simpleMode, loading]);
  const reorder = async (id) => { await orderService.reorder(id); await refresh(); simpleMode && speak("تمت إعادة المنتجات للسلة"); navigate("/shop/cart"); };
  if (!loading && orders.length === 0) return (<ShopLayout><div className="card text-center py-16 max-w-md mx-auto"><div className="text-7xl mb-4">📦</div><Speakable say="لا توجد طلبات بعد" as="h1" className="text-xl font-extrabold text-charcoal">لا توجد طلبات بعد</Speakable><p className="text-charcoal-light mt-2">ابدأ أول طلب لك.</p><button onClick={() => navigate("/shop")} className="btn-primary mt-6">ابدأ التسوق</button></div></ShopLayout>);
  return (
    <ShopLayout>
      <Speakable say="سجل طلباتي" as="h1" className="text-xl font-extrabold text-charcoal mb-4 flex items-center gap-2"><FaBoxOpen /> طلباتي ({orders.length})</Speakable>
      <div className="space-y-4">{orders.map((o) => { const st = STAGE_LABELS[o.currentStage] || STAGE_LABELS.placed; return <div key={o._id} className="card"><div className="flex items-center justify-between flex-wrap gap-2"><div><p className="font-mono font-bold text-charcoal">{o.orderNumber}</p><p className="text-xs text-charcoal-light">{new Date(o.createdAt).toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" })}</p></div><Speakable say={`الحالة: ${st.label}`} className={`inline-flex items-center gap-1.5 font-bold ${st.color}`}><span>{st.icon}</span> {st.label}</Speakable></div><div className="flex items-center gap-2 mt-3 flex-wrap">{o.items.map((it, i) => <div key={i} className="flex items-center gap-1 bg-sand rounded-full ps-1 pe-3 py-1"><span className="w-7 h-7 rounded-full bg-white flex items-center justify-center">{it.emoji}</span><span className="text-xs text-charcoal">{it.name} ×{it.qty}</span></div>)}</div><div className="border-t border-sand my-3" /><div className="flex items-center justify-between flex-wrap gap-2"><span className="font-extrabold text-terracotta text-lg">{o.total} ج.م</span><div className="flex gap-2"><button onClick={() => navigate(`/shop/track/${o._id}`)} className="btn-outline !py-2 !px-3 text-sm"><FaLocationArrow /> تتبّع</button><button onClick={() => reorder(o._id)} className="btn-ghost border border-sand-dark !py-2 !px-3 text-sm"><FaRotateRight /> إعادة الطلب</button><button onClick={() => simpleMode && speak("جارٍ تحميل الفاتورة")} className="btn-ghost border border-sand-dark !py-2 !px-3 text-sm"><FaFileInvoice /> الفاتورة</button></div></div></div>; })}</div>
    </ShopLayout>
  );
}
