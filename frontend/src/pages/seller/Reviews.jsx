import { useEffect, useState } from "react";
import { FaReply, FaChartSimple } from "react-icons/fa6";
import SellerLayout from "../../components/SellerLayout.jsx";
import StarRating from "../../components/StarRating.jsx";
import { sellerService } from "../../services/api.js";

/**
 * الوظيفة 7 — إدارة التقييمات والسمعة
 * الرد على التقييمات + تحليل نقاط القوة/الضعف
 */
export default function Reviews() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [replyFor, setReplyFor] = useState(null);
  const [replyText, setReplyText] = useState("");

  const load = () => { setLoading(true); sellerService.reviews().then((r) => setData(r.data)).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);

  const submitReply = async (rev) => {
    await sellerService.replyReview({ productId: rev.productId, reviewId: rev.reviewId, reply: replyText });
    setReplyFor(null); setReplyText(""); load();
  };

  if (loading) return <SellerLayout title="التقييمات"><div className="card h-64 animate-pulse bg-sand/50" /></SellerLayout>;
  const { reviews, avg, count, distribution } = data;

  return (
    <SellerLayout title="التقييمات والسمعة">
      {/* ملخص السمعة */}
      <div className="grid sm:grid-cols-[220px_1fr] gap-4 mb-6">
        <div className="card text-center">
          <p className="text-5xl font-extrabold text-terracotta">{avg || 0}</p>
          <div className="flex justify-center my-2"><StarRating value={avg} /></div>
          <p className="text-sm text-charcoal-light">{count} تقييم</p>
        </div>
        <div className="card">
          <h3 className="font-bold text-charcoal mb-3 flex items-center gap-2"><FaChartSimple /> توزيع التقييمات</h3>
          {[5, 4, 3, 2, 1].map((n) => { const c = distribution[n] || 0; const pct = count ? (c / count) * 100 : 0; return (
            <div key={n} className="flex items-center gap-2 mb-1.5"><span className="text-sm text-charcoal-light w-8">{n} ⭐</span><div className="flex-1 h-2.5 rounded-full bg-sand overflow-hidden"><div className="h-full bg-pending rounded-full" style={{ width: `${pct}%` }} /></div><span className="text-xs text-charcoal-light w-6">{c}</span></div>
          ); })}
        </div>
      </div>

      {/* قائمة التقييمات */}
      {reviews.length === 0 ? (
        <div className="card text-center py-16"><div className="text-6xl mb-4">⭐</div><p className="text-lg font-bold text-charcoal">لا توجد تقييمات بعد</p></div>
      ) : (
        <div className="space-y-3">
          {reviews.map((r) => (
            <div key={r.reviewId} className="card">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2"><span className="text-2xl">{r.emoji}</span><div><p className="font-bold text-charcoal text-sm">{r.userName} <span className="text-charcoal-light font-normal">· {r.productName}</span></p><StarRating value={r.rating} size="sm" /></div></div>
                <span className="text-xs text-charcoal-light">{new Date(r.createdAt).toLocaleDateString("ar-EG", { day: "numeric", month: "short" })}</span>
              </div>
              {r.comment && <p className="text-charcoal-light text-sm mt-2">{r.comment}</p>}
              {r.sellerReply ? (
                <div className="mt-2 rounded-xl bg-terracotta-50 p-3 text-sm text-charcoal"><span className="font-semibold text-terracotta">↩️ ردّك:</span> {r.sellerReply}</div>
              ) : replyFor === r.reviewId ? (
                <div className="mt-2 flex gap-2"><input value={replyText} onChange={(e) => setReplyText(e.target.value)} placeholder="اكتب ردك..." className="field-input !py-2 flex-1" /><button onClick={() => submitReply(r)} className="btn-primary !py-2">إرسال</button></div>
              ) : (
                <button onClick={() => { setReplyFor(r.reviewId); setReplyText(""); }} className="mt-2 text-sm text-trustblue font-semibold inline-flex items-center gap-1"><FaReply /> الرد على التقييم</button>
              )}
            </div>
          ))}
        </div>
      )}
    </SellerLayout>
  );
}
