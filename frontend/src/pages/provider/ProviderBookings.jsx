import { useEffect, useState } from "react";
import { FaCalendarCheck, FaLocationDot, FaCheck, FaXmark, FaMoneyBill } from "react-icons/fa6";
import ProviderLayout from "../../components/ProviderLayout.jsx";
import { providerService } from "../../services/api.js";
import StarRating from "../../components/StarRating.jsx";

const FLOW = [
  { key: "requested", label: "طلب جديد", color: "text-trustblue" },
  { key: "accepted", label: "مقبول", color: "text-pending" },
  { key: "in_progress", label: "جارٍ التنفيذ", color: "text-pending" },
  { key: "completed", label: "مكتمل", color: "text-success" },
  { key: "cancelled", label: "ملغي", color: "text-danger" },
];

export default function ProviderBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [offerFor, setOfferFor] = useState(null);
  const [offerPrice, setOfferPrice] = useState("");

  const load = () => { setLoading(true); providerService.bookings().then((r) => setBookings(r.data.bookings)).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);

  const setStatus = async (b, status, price) => { await providerService.updateBooking(b._id, { status, price }); setOfferFor(null); setOfferPrice(""); load(); };

  const filtered = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  return (
    <ProviderLayout title="الحجوزات">
      <div className="flex gap-2 flex-wrap mb-5">
        <button onClick={() => setFilter("all")} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${filter === "all" ? "bg-trustblue text-white" : "bg-white border border-sand-dark text-charcoal"}`}>الكل ({bookings.length})</button>
        {FLOW.map((f) => { const n = bookings.filter((b) => b.status === f.key).length; return <button key={f.key} onClick={() => setFilter(f.key)} className={`rounded-full px-4 py-1.5 text-sm font-semibold ${filter === f.key ? "bg-trustblue text-white" : "bg-white border border-sand-dark text-charcoal"}`}>{f.label} ({n})</button>; })}
      </div>
      {loading ? <div className="space-y-3">{Array.from({length:3}).map((_,i)=><div key={i} className="card h-32 animate-pulse bg-sand/50" />)}</div> : filtered.length === 0 ? (
        <div className="card text-center py-16"><div className="text-6xl mb-4">📭</div><p className="text-lg font-bold text-charcoal">لا توجد حجوزات في هذه الحالة</p></div>
      ) : (
        <div className="space-y-3">
          {filtered.map((b) => { const st = FLOW.find((f) => f.key === b.status) || FLOW[0]; return (
            <div key={b._id} className="card">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div><p className="font-bold text-charcoal flex items-center gap-2"><FaCalendarCheck className="text-trustblue" /> {b.serviceType} — {b.customerName}</p><p className="text-xs text-charcoal-light font-mono">{b.bookingNumber}</p></div>
                <span className={`font-bold text-sm ${st.color}`}>{st.label}</span>
              </div>
              <p className="text-charcoal-light text-sm mt-2">{b.description}</p>
              <p className="text-xs text-charcoal-light mt-1 flex items-center gap-1"><FaLocationDot /> {b.governorate} — {b.address}</p>
              {b.price > 0 && <p className="text-terracotta font-bold mt-2">عرض السعر: {b.price} ج.م</p>}
              {b.status === "completed" && b.rating && <div className="mt-2 flex items-center gap-2"><StarRating value={b.rating} size="sm" /><span className="text-xs text-charcoal-light">{b.review}</span></div>}
              <div className="border-t border-sand my-3" />
              <div className="flex gap-2 flex-wrap">
                {b.status === "requested" && (offerFor === b._id ? (
                  <div className="flex gap-2 items-center w-full"><input type="number" value={offerPrice} onChange={(e) => setOfferPrice(e.target.value)} placeholder="عرض السعر ج.م" className="field-input !py-2 flex-1" /><button onClick={() => setStatus(b, "accepted", Number(offerPrice))} className="btn-primary !py-2"><FaCheck /> إرسال العرض</button></div>
                ) : (
                  <><button onClick={() => { setOfferFor(b._id); setOfferPrice(""); }} className="btn-primary !py-2 !px-3 text-sm"><FaMoneyBill /> قبول + عرض سعر</button><button onClick={() => setStatus(b, "cancelled")} className="btn-ghost border border-sand-dark !py-2 !px-3 text-sm text-danger"><FaXmark /> رفض</button></>
                ))}
                {b.status === "accepted" && <button onClick={() => setStatus(b, "in_progress")} className="btn-primary !py-2 !px-3 text-sm">بدء التنفيذ</button>}
                {b.status === "in_progress" && <button onClick={() => setStatus(b, "completed")} className="btn-primary !py-2 !px-3 text-sm"><FaCheck /> إنهاء الخدمة</button>}
              </div>
            </div>
          ); })}
        </div>
      )}
    </ProviderLayout>
  );
}
