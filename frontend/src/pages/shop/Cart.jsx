import { useNavigate } from "react-router-dom";
import { FaMinus, FaPlus, FaTrashCan, FaCartShopping, FaTruck } from "react-icons/fa6";
import ShopLayout from "../../components/ShopLayout.jsx";
import Speakable from "../../components/Speakable.jsx";
import ReadAloudButton from "../../components/ReadAloudButton.jsx";
import { EscrowBadge } from "../../components/TrustBadges.jsx";
import { useStore } from "../../context/StoreContext.jsx";
import { useVoice } from "../../context/VoiceContext.jsx";
export default function Cart() {
  const navigate = useNavigate();
  const { cart, updateQty, removeItem } = useStore();
  const { simpleMode, speak } = useVoice();
  const { items, summary } = cart;
  if (!items || items.length === 0) {
    return (<ShopLayout><div className="card text-center py-16 max-w-md mx-auto"><div className="text-7xl mb-4">🛒</div><Speakable say="سلتك فارغة. ابدأ التسوق الآن" as="h1" className="text-xl font-extrabold text-charcoal">سلتك فارغة</Speakable><p className="text-charcoal-light mt-2">لسه ماضفتش أي منتج — اكتشف أجمل قطع التراث المصري!</p><button onClick={() => navigate("/shop")} className="btn-primary mt-6"><FaCartShopping /> ابدأ التسوق</button><div className="mt-4"><ReadAloudButton text="سلتك فارغة. اضغط ابدأ التسوق لاكتشاف المنتجات." label="اسمع" size="sm" /></div></div></ShopLayout>);
  }
  const spokenTotal = `الإجمالي ${summary.total} جنيه، شامل الشحن ${summary.shipping} جنيه`;
  return (
    <ShopLayout>
      <Speakable say={`سلة التسوق، ${summary.itemsCount} منتج`} as="h1" className="text-xl font-extrabold text-charcoal mb-4">🛒 سلة التسوق ({summary.itemsCount})</Speakable>
      <div className="grid lg:grid-cols-[1fr_340px] gap-6">
        <div className="space-y-3">{items.map((it) => <div key={it.product} className="card !p-3 flex items-center gap-3"><Speakable say={`${it.name}، السعر ${it.price} جنيه`} className="w-20 h-20 rounded-xl bg-sand flex items-center justify-center text-4xl shrink-0"><span aria-hidden>{it.emoji}</span></Speakable><div className="flex-1 min-w-0"><h3 className="font-bold text-charcoal line-clamp-1">{it.name}</h3><p className="text-terracotta font-extrabold">{it.price} ج.م</p>{it.isLimited && <span className="text-xs text-danger font-semibold">🔥 قطعة فريدة</span>}<div className="flex items-center gap-2 mt-2"><button onClick={() => updateQty(it.product, it.qty - 1)} className="w-8 h-8 rounded-full bg-sand flex items-center justify-center" aria-label="أنقص"><FaMinus className="text-xs" /></button><span className="w-8 text-center font-bold">{it.qty}</span><button onClick={() => updateQty(it.product, it.qty + 1)} className="w-8 h-8 rounded-full bg-sand flex items-center justify-center" aria-label="زد"><FaPlus className="text-xs" /></button><button onClick={() => { removeItem(it.product); simpleMode && speak("تم حذف المنتج"); }} className="ms-auto w-9 h-9 rounded-full bg-danger/10 text-danger flex items-center justify-center" aria-label="حذف"><FaTrashCan /></button></div></div></div>)}</div>
        <aside className="card h-fit lg:sticky lg:top-24"><h3 className="font-extrabold text-charcoal mb-4">ملخص الطلب</h3><div className="space-y-2 text-charcoal-light"><Speakable say={`مجموع المنتجات ${summary.subtotal} جنيه`} className="flex justify-between"><span>المنتجات</span><span className="font-semibold text-charcoal">{summary.subtotal} ج.م</span></Speakable><Speakable say={`الشحن ${summary.shipping} جنيه`} className="flex justify-between"><span className="inline-flex items-center gap-1"><FaTruck /> الشحن {summary.totalWeight ? `(${summary.totalWeight} كجم)` : ""}</span><span className="font-semibold text-charcoal">{summary.shipping === 0 ? "مجاني" : `${summary.shipping} ج.م`}</span></Speakable>{summary.subtotal < 1000 && <p className="text-xs text-deepgreen">🎁 اطلب بـ 1000 ج.م لشحن مجاني!</p>}</div><div className="border-t border-sand my-3" /><Speakable say={spokenTotal} className="flex justify-between items-baseline"><span className="font-bold text-charcoal">الإجمالي</span><span className="text-2xl font-extrabold text-terracotta">{summary.total} ج.م</span></Speakable><div className="my-3"><EscrowBadge /></div><button onClick={() => navigate("/shop/checkout/shipping")} className="btn-primary w-full">إتمام الشراء</button><ReadAloudButton text={spokenTotal} label="اسمع الإجمالي" size="sm" className="w-full justify-center mt-2" /></aside>
      </div>
    </ShopLayout>
  );
}
