import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaGift, FaCartPlus, FaTag } from "react-icons/fa6";
import ShopLayout from "../../components/ShopLayout.jsx";
import Speakable from "../../components/Speakable.jsx";
import ReadAloudButton from "../../components/ReadAloudButton.jsx";
import { AuthenticityBadge, EscrowBadge } from "../../components/TrustBadges.jsx";
import { productService } from "../../services/api.js";
import { useStore } from "../../context/StoreContext.jsx";
import { useVoice } from "../../context/VoiceContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
export default function GiftSets() {
  const [sets, setSets] = useState([]); const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); const { addToCart } = useStore(); const { simpleMode, speak } = useVoice(); const { user } = useAuth();
  useEffect(() => { productService.list({ type: "gift_set" }).then((r) => setSets(r.data.products)).finally(() => setLoading(false)); }, []);
  useEffect(() => { if (simpleMode && !loading) speak("مجموعات الهدايا التراثية"); }, [simpleMode, loading]);
  const add = (id) => { if (!user) return navigate("/login"); addToCart(id); simpleMode && speak("تمت إضافة المجموعة للسلة"); };
  return (
    <ShopLayout>
      <Speakable say="مجموعات الهدايا التراثية" as="h1" className="text-xl font-extrabold text-charcoal mb-1 flex items-center gap-2"><FaGift className="text-terracotta" /> مجموعات الهدايا</Speakable>
      <p className="text-charcoal-light mb-5">مجموعات مختارة تجمع أجمل قطع التراث في هدية واحدة.</p>
      {loading ? <div className="grid md:grid-cols-2 gap-6">{Array.from({ length: 2 }).map((_, i) => <div key={i} className="card h-80 animate-pulse bg-sand/50" />)}</div> : <div className="grid md:grid-cols-2 gap-6">{sets.map((s) => { const price = s.discountPrice || s.price; const spoken = `${s.name}. تحتوي على ${s.bundleItems?.length} قطع. السعر ${price} جنيه.`; return <div key={s._id} className="card"><div className="flex items-center gap-3"><Speakable say={s.name} onClick={() => navigate(`/shop/product/${s._id}`)} className="w-20 h-20 rounded-2xl bg-terracotta-50 flex items-center justify-center text-5xl shrink-0"><span aria-hidden>{s.emoji}</span></Speakable><div className="flex-1"><Speakable say={s.name} onClick={() => navigate(`/shop/product/${s._id}`)} as="h3" className="font-extrabold text-charcoal text-lg">{s.name}</Speakable><p className="text-sm text-charcoal-light line-clamp-2">{s.description}</p></div></div><div className="grid grid-cols-3 gap-2 mt-4">{(s.bundleItems || []).map((b, i) => <Speakable key={i} say={b.name} className="bg-sand rounded-xl p-2 text-center"><div className="text-2xl">{b.emoji}</div><p className="text-[11px] font-semibold text-charcoal mt-1 line-clamp-1">{b.name}</p></Speakable>)}</div>{s.bundleDiscount > 0 && <div className="mt-3 inline-flex items-center gap-1.5 bg-success/10 text-success font-bold text-sm rounded-full px-3 py-1"><FaTag /> وفّر {s.bundleDiscount}% مع المجموعة</div>}<div className="flex flex-wrap items-center gap-2 mt-3"><AuthenticityBadge compact /><EscrowBadge compact /></div><div className="border-t border-sand my-3" /><div className="flex items-center justify-between"><Speakable say={`السعر ${price} جنيه`} className="flex items-baseline gap-2"><span className="text-2xl font-extrabold text-terracotta">{price} ج.م</span>{s.discountPrice && <span className="text-sm text-charcoal-light line-through">{s.price}</span>}</Speakable><div className="flex gap-2"><ReadAloudButton text={spoken} label="اسمع" size="sm" /><button onClick={() => add(s._id)} className="btn-primary !py-2.5"><FaCartPlus /> أضف</button></div></div></div>; })}</div>}
    </ShopLayout>
  );
}
