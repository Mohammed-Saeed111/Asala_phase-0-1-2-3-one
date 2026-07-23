import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCreditCard, FaWallet, FaMobileScreen, FaShieldHalved, FaCircleCheck, FaCopy } from "react-icons/fa6";
import ShopLayout from "../../components/ShopLayout.jsx";
import CheckoutSteps from "../../components/CheckoutSteps.jsx";
import Speakable from "../../components/Speakable.jsx";
import ReadAloudButton from "../../components/ReadAloudButton.jsx";
import { useStore } from "../../context/StoreContext.jsx";
import { useVoice } from "../../context/VoiceContext.jsx";
import { orderService, paymentService } from "../../services/api.js";

const METHODS = [
  { key: "vodafone", label: "فودافون كاش", icon: FaMobileScreen, color: "#E60000", desc: "ادفع من محفظتك على الموبايل" },
  { key: "fawry", label: "فوري", icon: FaWallet, color: "#FFB300", desc: "ادفع من أقرب منفذ فوري" },
  { key: "meeza", label: "بطاقة ميزة", icon: FaCreditCard, color: "#1B6CA8", desc: "بطاقة ميزة الوطنية" },
  { key: "card", label: "بطاقة ائتمانية", icon: FaCreditCard, color: "#2F6E4F", desc: "فيزا / ماستركارد" },
  { key: "wallet", label: "محفظة أصالة", icon: FaWallet, color: "#c0573e", desc: "رصيدك داخل التطبيق" },
];

export default function CheckoutPayment() {
  const navigate = useNavigate();
  const { cart, refresh } = useStore();
  const { simpleMode, speak } = useVoice();
  const [method, setMethod] = useState("vodafone");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [gateway, setGateway] = useState(null); // بيانات البوابة بعد initiate
  const [orderId, setOrderId] = useState(null);

  const shipping = JSON.parse(sessionStorage.getItem("asala_shipping") || "null");
  if (!shipping || !cart.items?.length) { navigate("/shop/cart"); return null; }
  const { summary } = cart;

  // الخطوة 1: إنشاء الطلب + بدء الدفع عبر البوابة
  const startPayment = async () => {
    setError(""); setLoading(true);
    try {
      const { data: order } = await orderService.create({ ...shipping, paymentMethod: method });
      setOrderId(order._id);
      const { data } = await paymentService.initiate(order._id);
      setGateway(data.payment);
      simpleMode && speak("تم تجهيز الدفع، أكمل الخطوة الأخيرة");
    } catch (err) { setError(err.response?.data?.message || "تعذّر بدء الدفع"); }
    finally { setLoading(false); }
  };

  // الخطوة 2: تأكيد الدفع (بعد إتمامه)
  const confirmPayment = async () => {
    setLoading(true);
    try {
      await paymentService.confirm(gateway.transactionId);
      sessionStorage.removeItem("asala_shipping");
      await refresh();
      simpleMode && speak("تم الدفع بنجاح. شكرًا لك");
      navigate(`/shop/order-success/${orderId}`);
    } catch (err) { setError(err.response?.data?.message || "تعذّر تأكيد الدفع"); }
    finally { setLoading(false); }
  };

  const spokenTotal = `المبلغ المطلوب ${summary.total} جنيه`;

  return (
    <ShopLayout hideSearch>
      <CheckoutSteps current={2} />
      <div className="max-w-2xl mx-auto">
        <Speakable say="اختر طريقة الدفع" as="h1" className="text-xl font-extrabold text-charcoal mb-4">اختر طريقة الدفع 💳</Speakable>
        {error && <div className="mb-4 rounded-xl bg-danger/10 border border-danger/30 text-danger text-sm px-4 py-3">{error}</div>}

        {!gateway ? (
          <>
            <div className="space-y-3">{METHODS.map((m) => { const Icon = m.icon; const active = method === m.key; return (
              <Speakable key={m.key} say={m.label} onClick={() => setMethod(m.key)} className={`flex items-center gap-4 rounded-xl2 border-2 p-4 transition ${active ? "border-terracotta bg-terracotta-50" : "border-sand-dark bg-white"}`}>
                <span className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl shrink-0" style={{ backgroundColor: m.color }}><Icon /></span>
                <div className="flex-1"><p className="font-bold text-charcoal">{m.label}</p><p className="text-sm text-charcoal-light">{m.desc}</p></div>
                <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${active ? "border-terracotta" : "border-sand-dark"}`}>{active && <span className="w-3 h-3 rounded-full bg-terracotta" />}</span>
              </Speakable>
            ); })}</div>
            <div className="card mt-6">
              <div className="flex justify-between text-charcoal-light"><span>المنتجات</span><span className="font-semibold text-charcoal">{summary.subtotal} ج.م</span></div>
              <div className="flex justify-between text-charcoal-light mt-1"><span>الشحن</span><span className="font-semibold text-charcoal">{summary.shipping === 0 ? "مجاني" : `${summary.shipping} ج.م`}</span></div>
              <div className="border-t border-sand my-3" />
              <Speakable say={spokenTotal} className="flex justify-between items-baseline"><span className="font-bold text-charcoal">الإجمالي</span><span className="text-2xl font-extrabold text-terracotta">{summary.total} ج.م</span></Speakable>
              <div className="mt-4 rounded-xl bg-deepgreen/10 p-3 flex items-start gap-2"><FaShieldHalved className="text-deepgreen mt-0.5 shrink-0" /><p className="text-sm text-deepgreen">أموالك محجوزة في <b>الضمان المالي</b> ولن تُحوَّل للبائع إلا بعد تأكيد استلامك.</p></div>
              <button onClick={startPayment} disabled={loading} className="btn-primary w-full mt-4">{loading ? "جارٍ التجهيز..." : `متابعة الدفع (${summary.total} ج.م)`}</button>
              <ReadAloudButton text={`${spokenTotal}. أموالك محمية بالضمان المالي.`} label="اسمع التفاصيل" size="sm" className="w-full justify-center mt-2" />
            </div>
          </>
        ) : (
          /* واجهة إتمام الدفع حسب نوع البوابة */
          <div className="card text-center">
            <div className="w-16 h-16 rounded-2xl bg-terracotta/10 text-terracotta flex items-center justify-center text-3xl mx-auto mb-4"><FaShieldHalved /></div>
            <h2 className="text-lg font-extrabold text-charcoal">{gateway.provider}</h2>
            <p className="text-charcoal-light text-sm mt-1 mb-4">مرجع المعاملة: <span className="font-mono">{gateway.transactionId}</span></p>

            {gateway.paymentType === "reference" && (
              <div className="rounded-xl2 bg-sand p-4">
                <p className="text-sm text-charcoal-light">كود الدفع في فوري</p>
                <div className="flex items-center justify-center gap-2 mt-1"><p className="text-3xl font-extrabold text-charcoal font-mono tracking-widest">{gateway.fawryCode}</p><button onClick={() => navigator.clipboard?.writeText(gateway.fawryCode)} className="text-terracotta"><FaCopy /></button></div>
                <p className="text-xs text-charcoal-light mt-2">{gateway.instructions}</p>
              </div>
            )}
            {gateway.paymentType === "wallet" && (<div className="rounded-xl2 bg-sand p-4 text-sm text-charcoal">{gateway.walletPrompt}</div>)}
            {gateway.paymentType === "card" && (<div className="rounded-xl2 border-2 border-dashed border-sand-dark p-6 text-charcoal-light text-sm">🔒 نافذة دفع آمنة (iframe البنك)<br/><span className="text-xs">{gateway.instructions}</span></div>)}
            {gateway.paymentType === "internal" && (<div className="rounded-xl2 bg-sand p-4 text-sm text-charcoal">{gateway.instructions}</div>)}

            <div className="mt-5 rounded-xl bg-deepgreen/10 p-3 text-sm text-deepgreen flex items-center gap-2"><FaShieldHalved /> المبلغ {summary.total} ج.م سيُحجز بالضمان المالي.</div>
            <button onClick={confirmPayment} disabled={loading} className="btn-primary w-full mt-4"><FaCircleCheck /> {loading ? "جارٍ التأكيد..." : "لقد أتممت الدفع — تأكيد"}</button>
            <button onClick={() => setGateway(null)} className="btn-ghost w-full mt-2">تغيير وسيلة الدفع</button>
          </div>
        )}
      </div>
    </ShopLayout>
  );
}
