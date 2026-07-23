import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaMoneyBillWave, FaBell, FaCircleCheck, FaFaceSmile, FaArrowLeftLong } from "react-icons/fa6";
import ProviderLayout from "../../components/ProviderLayout.jsx";
import { providerService } from "../../services/api.js";

const STATUS = { requested: { l: "طلب جديد", c: "text-trustblue" }, accepted: { l: "مقبول", c: "text-pending" }, in_progress: { l: "جارٍ التنفيذ", c: "text-pending" }, completed: { l: "مكتمل", c: "text-success" }, cancelled: { l: "ملغي", c: "text-danger" } };

export default function ProviderDashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { providerService.dashboard().then((r) => setData(r.data)).finally(() => setLoading(false)); }, []);

  if (loading) return <ProviderLayout title="لوحة التحكم"><div className="grid sm:grid-cols-4 gap-4">{Array.from({length:4}).map((_,i)=><div key={i} className="card h-28 animate-pulse bg-sand/50" />)}</div></ProviderLayout>;
  const { stats, recentBookings } = data;
  const cards = [
    { label: "إجمالي الأرباح", value: `${stats.earnings} ج.م`, icon: FaMoneyBillWave, color: "bg-deepgreen" },
    { label: "طلبات جديدة", value: stats.newRequests, icon: FaBell, color: "bg-trustblue" },
    { label: "خدمات مكتملة", value: stats.completed, icon: FaCircleCheck, color: "bg-terracotta" },
    { label: "رضا العملاء", value: stats.satisfaction ? `${stats.satisfaction}/5` : "—", icon: FaFaceSmile, color: "bg-pending" },
  ];
  return (
    <ProviderLayout title="لوحة التحكم">
      <p className="text-charcoal-light mb-5">نظرة عامة على خدماتك وحجوزاتك 🔧</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {cards.map((c) => { const Icon = c.icon; return <div key={c.label} className="card flex items-center gap-4"><span className={`w-12 h-12 rounded-xl ${c.color} text-white flex items-center justify-center text-xl shrink-0`}><Icon /></span><div><p className="text-2xl font-extrabold text-charcoal">{c.value}</p><p className="text-sm text-charcoal-light">{c.label}</p></div></div>; })}
      </div>
      <div className="card">
        <div className="flex items-center justify-between mb-3"><h2 className="font-extrabold text-charcoal">أحدث الحجوزات</h2><button onClick={() => navigate("/provider/bookings")} className="text-trustblue text-sm font-semibold inline-flex items-center gap-1">الكل <FaArrowLeftLong /></button></div>
        {recentBookings.length === 0 ? <p className="text-charcoal-light text-sm">لا توجد حجوزات بعد.</p> : (
          <div className="space-y-2">{recentBookings.map((b) => { const st = STATUS[b.status] || STATUS.requested; return (
            <div key={b._id} onClick={() => navigate("/provider/bookings")} className="flex items-center gap-3 rounded-xl hover:bg-sand p-2 cursor-pointer">
              <span className="w-9 h-9 rounded-full bg-sand flex items-center justify-center">🔧</span>
              <div className="flex-1 min-w-0"><p className="font-semibold text-charcoal text-sm">{b.serviceType} — {b.customerName}</p><p className="text-xs text-charcoal-light truncate">{b.description}</p></div>
              <span className={`text-xs font-bold ${st.c}`}>{st.l}</span>
            </div>
          ); })}</div>
        )}
      </div>
    </ProviderLayout>
  );
}
