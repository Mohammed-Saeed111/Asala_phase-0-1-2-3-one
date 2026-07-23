import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaCamera, FaTruck } from "react-icons/fa6";
import ShopLayout from "../../components/ShopLayout.jsx";
import Speakable from "../../components/Speakable.jsx";
import StarRating from "../../components/StarRating.jsx";
import { orderService, productService } from "../../services/api.js";
import { useVoice } from "../../context/VoiceContext.jsx";
export default function Review() {
  const { orderId } = useParams(); const navigate = useNavigate(); const { simpleMode, speak, listen, sttSupported } = useVoice();
  const [order, setOrder] = useState(null); const [idx, setIdx] = useState(0); const [rating, setRating] = useState(5); const [deliverySpeed, setDeliverySpeed] = useState(5); const [comment, setComment] = useState(""); const [images, setImages] = useState([]); const [done, setDone] = useState(false); const [saving, setSaving] = useState(false);
  useEffect(() => { orderService.get(orderId).then((r) => setOrder(r.data.order)); }, [orderId]);
  useEffect(() => { if (order && simpleMode) speak(`قيّم المنتج: ${order.items[idx]?.name}. المس النجوم للتقييم.`); }, [order, idx, simpleMode]);
  if (!order) return <ShopLayout hideSearch><div className="card h-72 animate-pulse bg-sand/50" /></ShopLayout>;
  const item = order.items[idx];
  const dictateComment = async () => { try { speak("اتكلم دلوقتي", { force: true }); const text = await listen(); setComment((c) => (c ? c + " " : "") + text); } catch (_) {} };
  const submit = async () => { setSaving(true); try { await productService.addReview(item.product, { rating, comment, images, deliverySpeed }); simpleMode && speak("شكرًا، تم حفظ تقييمك"); if (idx < order.items.length - 1) { setIdx(idx + 1); setRating(5); setDeliverySpeed(5); setComment(""); setImages([]); } else setDone(true); } finally { setSaving(false); } };
  if (done) return (<ShopLayout hideSearch><div className="max-w-md mx-auto text-center card"><div className="text-6xl mb-3">🌟</div><Speakable say="شكرًا لتقييمك" as="h1" className="text-xl font-extrabold text-charcoal">شكرًا لتقييمك!</Speakable><p className="text-charcoal-light mt-2">رأيك يساعد الحرفيين ويبني ثقة المشترين.</p><button onClick={() => navigate("/shop")} className="btn-primary mt-6">مواصلة التسوق</button></div></ShopLayout>);
  return (
    <ShopLayout hideSearch>
      <div className="max-w-md mx-auto">
        <Speakable say={`تقييم المنتج ${item.name}`} as="h1" className="text-xl font-extrabold text-charcoal mb-1">قيّم مشترياتك ⭐</Speakable>
        <p className="text-sm text-charcoal-light mb-4">المنتج {idx + 1} من {order.items.length}</p>
        <div className="card">
          <div className="flex items-center gap-3 mb-5"><div className="w-16 h-16 rounded-xl bg-sand flex items-center justify-center text-4xl">{item.emoji}</div><h3 className="font-bold text-charcoal">{item.name}</h3></div>
          <Speakable say="قيّم المنتج بالنجوم" className="text-center"><p className="font-semibold text-charcoal mb-2">تقييمك للمنتج</p><div className="flex justify-center"><StarRating value={rating} onChange={(v) => { setRating(v); simpleMode && speak(`${v} نجوم`); }} size="lg" /></div></Speakable>
          <div className="text-center mt-5"><p className="font-semibold text-charcoal mb-2 flex items-center justify-center gap-2"><FaTruck /> سرعة التوصيل</p><div className="flex justify-center"><StarRating value={deliverySpeed} onChange={setDeliverySpeed} size="lg" /></div></div>
          <div className="mt-5"><div className="flex items-center justify-between mb-1"><label className="field-label !mb-0">اكتب رأيك (اختياري)</label>{sttSupported && <button onClick={dictateComment} className="text-sm text-trustblue font-semibold inline-flex items-center gap-1">🎤 قل رأيك</button>}</div><textarea value={comment} onChange={(e) => setComment(e.target.value)} rows={3} className="field-input" placeholder="شاركنا تجربتك..." /></div>
          <button onClick={() => setImages((im) => [...im, "📷"])} className="btn-ghost border border-dashed border-sand-dark w-full mt-3"><FaCamera /> أضف صورة {images.length > 0 && `(${images.length})`}</button>
          <button onClick={submit} disabled={saving} className="btn-primary w-full mt-5">{saving ? "جارٍ الحفظ..." : idx < order.items.length - 1 ? "التالي" : "إرسال التقييم"}</button>
        </div>
      </div>
    </ShopLayout>
  );
}
