import { useEffect, useState } from "react";
import { FaPrint, FaTruck, FaBoxOpen, FaClipboardCheck } from "react-icons/fa6";
import SellerLayout from "../../components/SellerLayout.jsx";
import { sellerService } from "../../services/api.js";

/**
 * الوظيفة 4 — مراقب الطلبات والمبيعات
 * تغيير حالة الطلب + طباعة بوليصة الشحن/الفاتورة
 */
const FLOW = [
  { key: "new", label: "جديد", icon: "🆕", color: "text-trustblue" },
  { key: "preparing", label: "قيد التحضير", icon: "🔨", color: "text-pending" },
  { key: "handed_to_shipping", label: "تم التسليم للشحن", icon: "🚚", color: "text-terracotta" },
  { key: "completed", label: "مكتمل", icon: "✅", color: "text-success" },
];

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const load = () => { setLoading(true); sellerService.orders().then((r) => setOrders(r.data.orders)).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);

  const advance = async (o) => {
    const idx = FLOW.findIndex((f) => f.key === o.sellerStatus);
    if (idx < FLOW.length - 1) { await sellerService.updateOrderStatus(o._id, FLOW[idx + 1].key); load(); }
  };
  const printDoc = (o, kind) => {
    const w = window.open("", "_blank");
    w.document.write(`<div dir="rtl" style="font-family:sans-serif;padding:24px"><h2>أصالة هب — ${kind}</h2><p>رقم الطلب: <b>${o.orderNumber}</b></p><p>المستلم: ${o.shippingAddress?.fullName} — ${o.shippingAddress?.phone}</p><p>العنوان: ${o.shippingAddress?.governorate}، ${o.shippingAddress?.city}، ${o.shippingAddress?.street}</p><p>شركة الشحن: ${o.shippingCompany}</p><hr/>${o.items.map((i) => `<div>${i.emoji} ${i.name} × ${i.qty} — ${i.price} ج.م</div>`).join("")}<hr/><h3>الإجمالي: ${o.amount} ج.م</h3></div>`);
    w.print();
  };

  const filtered = filter === "all" ? orders : orders.filter((o) => o.sellerStatus === filter);

  return (
    <SellerLayout title="الطلبات">
      {/* فلاتر الحالة */}
      <div className="flex gap-2 flex-wrap mb-5">
        <button onClick={() => setFilter("all")} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${filter === "all" ? "bg-terracotta text-white" : "bg-white border border-sand-dark text-charcoal"}`}>الكل ({orders.length})</button>
        {FLOW.map((f) => { const n = orders.filter((o) => o.sellerStatus === f.key).length; return <button key={f.key} onClick={() => setFilter(f.key)} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${filter === f.key ? "bg-terracotta text-white" : "bg-white border border-sand-dark text-charcoal"}`}>{f.icon} {f.label} ({n})</button>; })}
      </div>

      {loading ? <div className="space-y-3">{Array.from({length:3}).map((_,i)=><div key={i} className="card h-32 animate-pulse bg-sand/50" />)}</div> : filtered.length === 0 ? (
        <div className="card text-center py-16"><div className="text-6xl mb-4">📭</div><p className="text-lg font-bold text-charcoal">لا توجد طلبات في هذه الحالة</p></div>
      ) : (
        <div className="space-y-3">
          {filtered.map((o) => { const st = FLOW.find((f) => f.key === o.sellerStatus) || FLOW[0]; const idx = FLOW.findIndex((f) => f.key === o.sellerStatus); return (
            <div key={o._id} className="card">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div><p className="font-mono font-bold text-charcoal">{o.orderNumber}</p><p className="text-xs text-charcoal-light">{new Date(o.createdAt).toLocaleDateString("ar-EG", { day: "numeric", month: "long" })} · {o.shippingAddress?.governorate}</p></div>
                <span className={`inline-flex items-center gap-1.5 font-bold ${st.color}`}>{st.icon} {st.label}</span>
              </div>
              <div className="flex items-center gap-2 mt-3 flex-wrap">{o.items.map((it, i) => <div key={i} className="flex items-center gap-1 bg-sand rounded-full ps-1 pe-3 py-1"><span className="w-7 h-7 rounded-full bg-white flex items-center justify-center">{it.emoji}</span><span className="text-xs text-charcoal">{it.name} ×{it.qty}</span></div>)}</div>
              <div className="border-t border-sand my-3" />
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="font-extrabold text-terracotta text-lg">{o.amount} ج.م</span>
                <div className="flex gap-2 flex-wrap">
                  <button onClick={() => printDoc(o, "بوليصة شحن")} className="btn-ghost border border-sand-dark !py-2 !px-3 text-sm"><FaTruck /> بوليصة</button>
                  <button onClick={() => printDoc(o, "فاتورة")} className="btn-ghost border border-sand-dark !py-2 !px-3 text-sm"><FaPrint /> فاتورة</button>
                  {idx < FLOW.length - 1 && <button onClick={() => advance(o)} className="btn-primary !py-2 !px-3 text-sm">{idx === 0 ? <><FaBoxOpen /> بدء التحضير</> : idx === 1 ? <><FaTruck /> تسليم للشحن</> : <><FaClipboardCheck /> إكمال</>}</button>}
                </div>
              </div>
            </div>
          ); })}
        </div>
      )}
    </SellerLayout>
  );
}
