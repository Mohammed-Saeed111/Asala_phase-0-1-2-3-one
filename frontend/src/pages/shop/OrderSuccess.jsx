import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaCircleCheck, FaTruck, FaLocationArrow } from "react-icons/fa6";
import ShopLayout from "../../components/ShopLayout.jsx";
import Speakable from "../../components/Speakable.jsx";
import ReadAloudButton from "../../components/ReadAloudButton.jsx";
import { orderService } from "../../services/api.js";
import { useVoice } from "../../context/VoiceContext.jsx";
export default function OrderSuccess() {
  const { id } = useParams(); const navigate = useNavigate(); const { speak } = useVoice(); const [order, setOrder] = useState(null);
  useEffect(() => { orderService.get(id).then((r) => setOrder(r.data.order)); }, [id]);
  useEffect(() => { if (order) speak(`تم طلبك بنجاح. رقم طلبك ${order.orderNumber}. شكرًا لدعمك الحرف اليدوية المصرية.`, { force: true }); }, [order]);
  if (!order) return <ShopLayout hideSearch><div className="card h-64 animate-pulse bg-sand/50" /></ShopLayout>;
  const eta = new Date(order.estimatedDelivery).toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long" });
  const spoken = `تم طلبك بنجاح. رقم الطلب ${order.orderNumber}. الوصول المتوقع ${eta}. الإجمالي ${order.total} جنيه.`;
  return (
    <ShopLayout hideSearch>
      <div className="max-w-lg mx-auto text-center"><div className="card"><div className="mx-auto w-24 h-24 rounded-full bg-success/10 flex items-center justify-center text-6xl text-success mb-4"><FaCircleCheck /></div><Speakable say={spoken} as="h1" className="text-2xl font-extrabold text-charcoal">تم طلبك بنجاح! 🎉</Speakable><p className="text-charcoal-light mt-2">شكرًا لدعمك التراث المصري — طلبك في أيدٍ أمينة.</p><div className="bg-sand rounded-xl2 p-4 mt-5 text-right"><div className="flex justify-between items-center"><span className="text-charcoal-light">رقم الطلب</span><span className="font-extrabold text-charcoal font-mono">{order.orderNumber}</span></div><div className="border-t border-sand-dark my-3" /><div className="flex justify-between items-center"><span className="text-charcoal-light inline-flex items-center gap-1"><FaTruck /> الوصول المتوقع</span><span className="font-bold text-charcoal">{eta}</span></div><div className="flex justify-between items-center mt-2"><span className="text-charcoal-light">الإجمالي المدفوع</span><span className="font-extrabold text-terracotta">{order.total} ج.م</span></div></div><div className="mt-4"><ReadAloudButton text={spoken} label="اسمع تفاصيل الطلب" /></div><div className="mt-6 space-y-2"><button onClick={() => navigate(`/shop/track/${order._id}`)} className="btn-primary w-full"><FaLocationArrow /> تتبّع طلبك</button><button onClick={() => navigate("/shop")} className="btn-ghost w-full">مواصلة التسوق</button></div></div></div>
    </ShopLayout>
  );
}
