import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaMoneyBillWave, FaClipboardList, FaFaceSmile, FaBoxOpen, FaTriangleExclamation, FaArrowLeftLong } from "react-icons/fa6";
import SellerLayout from "../../components/SellerLayout.jsx";
import { sellerService } from "../../services/api.js";

/**
 * الوظيفة 1 — لوحة التحكم الرئيسية للبائع
 */
export default function Dashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => { sellerService.dashboard().then((r) => setData(r.data)).catch(() => setError("تعذّر تحميل البيانات")).finally(() => setLoading(false)); }, []);

  if (loading) return <SellerLayout title="لوحة التحكم"><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{Array.from({length:4}).map((_,i)=><div key={i} className="card h-28 animate-pulse bg-sand/50" />)}</div></SellerLayout>;
  if (error) return <SellerLayout title="لوحة التحكم"><div className="card text-center py-12 text-danger">{error}</div></SellerLayout>;

  const { stats, lowStock, recentOrders } = data;
  const cards = [
    { label: "مبيعات اليوم", value: `${stats.todaySales} ج.م`, icon: FaMoneyBillWave, color: "bg-terracotta" },
    { label: "طلبات جديدة", value: stats.newOrders, icon: FaClipboardList, color: "bg-trustblue" },
    { label: "رضا العملاء", value: stats.satisfaction ? `${stats.satisfaction}/5` : "—", icon: FaFaceSmile, color: "bg-pending" },
    { label: "عدد المنتجات", value: stats.productsCount, icon: FaBoxOpen, color: "bg-deepgreen" },
  ];
  const STATUS = { new: "جديد", preparing: "قيد التحضير", handed_to_shipping: "تم التسليم للشحن", completed: "مكتمل" };

  return (
    <SellerLayout title="لوحة التحكم">
      <p className="text-charcoal-light mb-5">نظرة عامة سريعة على أداء متجرك اليوم 👋</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {cards.map((c) => { const Icon = c.icon; return (
          <div key={c.label} className="card flex items-center gap-4">
            <span className={`w-12 h-12 rounded-xl ${c.color} text-white flex items-center justify-center text-xl shrink-0`}><Icon /></span>
            <div><p className="text-2xl font-extrabold text-charcoal">{c.value}</p><p className="text-sm text-charcoal-light">{c.label}</p></div>
          </div>
        ); })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* تنبيهات المخزون */}
        <div className="card">
          <h2 className="font-extrabold text-charcoal mb-3 flex items-center gap-2"><FaTriangleExclamation className="text-pending" /> منتجات قاربت على النفاد</h2>
          {lowStock.length === 0 ? <p className="text-charcoal-light text-sm">كل المنتجات بمخزون جيد ✅</p> : (
            <div className="space-y-2">{lowStock.map((p) => (
              <div key={p._id} className="flex items-center gap-3 rounded-xl bg-pending/5 border border-pending/20 p-3">
                <span className="text-2xl">{p.emoji}</span>
                <span className="flex-1 font-semibold text-charcoal text-sm">{p.name}</span>
                <span className="text-sm font-bold text-danger">باقي {p.stock}</span>
              </div>
            ))}<button onClick={() => navigate("/seller/inventory")} className="btn-outline w-full !py-2 mt-2 text-sm">إدارة المخزون</button></div>
          )}
        </div>

        {/* أحدث الطلبات */}
        <div className="card">
          <div className="flex items-center justify-between mb-3"><h2 className="font-extrabold text-charcoal">أحدث الطلبات</h2><button onClick={() => navigate("/seller/orders")} className="text-terracotta text-sm font-semibold inline-flex items-center gap-1">الكل <FaArrowLeftLong /></button></div>
          {recentOrders.length === 0 ? <p className="text-charcoal-light text-sm">لا توجد طلبات بعد.</p> : (
            <div className="space-y-2">{recentOrders.map((o) => (
              <div key={o._id} onClick={() => navigate("/seller/orders")} className="flex items-center gap-3 rounded-xl hover:bg-sand p-2 cursor-pointer">
                <span className="w-9 h-9 rounded-full bg-sand flex items-center justify-center">🧾</span>
                <div className="flex-1 min-w-0"><p className="font-mono text-sm font-bold text-charcoal">{o.orderNumber}</p><p className="text-xs text-charcoal-light">{o.itemsCount} منتج</p></div>
                <div className="text-left"><p className="font-bold text-terracotta text-sm">{o.total} ج.م</p><span className="text-[11px] text-charcoal-light">{STATUS[o.sellerStatus]}</span></div>
              </div>
            ))}</div>
          )}
        </div>
      </div>
    </SellerLayout>
  );
}
