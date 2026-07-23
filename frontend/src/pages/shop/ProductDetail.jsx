import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { FaHeart, FaRegHeart, FaCartPlus, FaMinus, FaPlus, FaLeaf, FaClock, FaRotateLeft, FaBoxOpen } from "react-icons/fa6";
import { MdVerified } from "react-icons/md";
import ShopLayout from "../../components/ShopLayout.jsx";
import Speakable from "../../components/Speakable.jsx";
import ReadAloudButton from "../../components/ReadAloudButton.jsx";
import StarRating from "../../components/StarRating.jsx";
import TrustBadges from "../../components/TrustBadges.jsx";
import { productService } from "../../services/api.js";
import { useStore } from "../../context/StoreContext.jsx";
import { useVoice } from "../../context/VoiceContext.jsx";
import { useAuth } from "../../context/AuthContext.jsx";
import { assetUrl } from "../../services/api.js";
export default function ProductDetail() {
  const { id } = useParams(); const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const { simpleMode, speak } = useVoice(); const { user } = useAuth();
  const [product, setProduct] = useState(null); const [qty, setQty] = useState(1); const [loading, setLoading] = useState(true);
  useEffect(() => { setLoading(true); productService.get(id).then((r) => setProduct(r.data)).finally(() => setLoading(false)); }, [id]);
  const price = product ? (product.discountPrice || product.price) : 0;
  useEffect(() => { if (product && simpleMode) speak(`${product.name}. السعر ${price} جنيه. ${product.description}`); }, [product, simpleMode]);
  if (loading) return <ShopLayout><div className="card h-96 animate-pulse bg-sand/50" /></ShopLayout>;
  if (!product) return <ShopLayout><div className="card text-center py-16">المنتج غير موجود</div></ShopLayout>;
  const isFood = product.type === "food"; const isGift = product.type === "gift_set"; const fav = isInWishlist(product._id);
  const fullSpoken = `${product.name}. ${product.description}. ${product.story || ""}. السعر ${price} جنيه.`;
  const guard = (fn) => () => { if (!user) return navigate("/login"); fn(); };
  return (
    <ShopLayout>
      <button onClick={() => navigate(-1)} className="text-charcoal-light mb-4 inline-flex items-center gap-1 hover:text-terracotta">→ رجوع</button>
      <div className="grid md:grid-cols-2 gap-6">
        <div><Speakable say={product.name} className="card !p-0 aspect-square bg-sand flex items-center justify-center text-[10rem] overflow-hidden">{product.images?.length ? <img src={assetUrl(product.images[0])} alt={product.name} className="w-full h-full object-cover" /> : <span aria-hidden>{product.emoji}</span>}</Speakable>{product.images?.length > 1 && <div className="grid grid-cols-4 gap-2 mt-2">{product.images.slice(0, 4).map((u, i) => <div key={i} className="aspect-square rounded-xl bg-white border border-sand-dark overflow-hidden"><img src={assetUrl(u)} alt="" className="w-full h-full object-cover" /></div>)}</div>}</div>
        <div>
          <div className="flex items-start justify-between gap-2"><Speakable say={product.name} as="h1" className="text-2xl font-extrabold text-charcoal">{product.name}</Speakable><button onClick={guard(() => toggleWishlist(product._id))} className="w-11 h-11 rounded-full bg-white border border-sand-dark flex items-center justify-center text-danger shrink-0" aria-label="مفضلة">{fav ? <FaHeart /> : <FaRegHeart />}</button></div>
          <Link to="#" className="flex items-center gap-2 mt-2 text-charcoal-light">{product.artisan?.verified && <MdVerified className="text-trustblue" />}<span className="font-semibold">{product.artisan?.name}</span>{product.governorate && <span className="text-sm">· 📍 {product.governorate}</span>}</Link>
          <div className="flex items-center gap-2 mt-2"><StarRating value={product.rating} showNumber /><span className="text-sm text-charcoal-light">({product.numReviews} تقييم)</span></div>
          <Speakable say={`السعر ${price} جنيه`} className="mt-4 flex items-baseline gap-3"><span className="text-3xl font-extrabold text-terracotta">{price} ج.م</span>{product.discountPrice && <span className="text-lg text-charcoal-light line-through">{product.price}</span>}</Speakable>
          <div className="mt-4"><TrustBadges product={product} /></div>
          <div className="mt-4 flex items-start justify-between gap-2"><Speakable say={product.description} className="text-charcoal-light leading-relaxed flex-1">{product.description}</Speakable><ReadAloudButton text={fullSpoken} label="اسمع الوصف" size="sm" /></div>
          {product.isLimited && <div className="mt-3 inline-flex items-center gap-2 bg-danger/10 text-danger text-sm font-semibold rounded-full px-3 py-1.5">🔥 قطعة فريدة — باقي {product.stock} فقط</div>}
          <div className="mt-6 flex items-center gap-3"><div className="flex items-center gap-3 bg-white border border-sand-dark rounded-full px-2 py-1"><button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-9 h-9 rounded-full bg-sand flex items-center justify-center" aria-label="أنقص"><FaMinus /></button><span className="w-8 text-center font-bold text-lg">{qty}</span><button onClick={() => setQty((q) => q + 1)} className="w-9 h-9 rounded-full bg-sand flex items-center justify-center" aria-label="زد"><FaPlus /></button></div><button onClick={guard(() => { addToCart(product._id, qty); speak("تمت الإضافة للسلة", { force: true }); })} className="btn-primary flex-1"><FaCartPlus /> أضف للسلة</button></div>
          <button onClick={guard(() => { addToCart(product._id, qty).then(() => navigate("/shop/cart")); })} className="btn-trust w-full mt-3">اشترِ الآن</button>
        </div>
      </div>
      {!isFood && product.story && (<section className="card mt-6"><h2 className="text-lg font-extrabold text-charcoal mb-2 flex items-center gap-2">📜 قصة القطعة</h2><div className="flex items-start justify-between gap-3"><Speakable say={product.story} className="text-charcoal-light leading-relaxed flex-1">{product.story}</Speakable><ReadAloudButton text={product.story} label="اسمع القصة" size="sm" /></div>{product.material && <p className="mt-3 text-sm text-charcoal-light">🧵 المادة الخام: <b className="text-charcoal">{product.material}</b></p>}</section>)}
      {isFood && (<section className="grid sm:grid-cols-3 gap-4 mt-6"><div className="card"><h3 className="font-bold text-charcoal mb-2 flex items-center gap-2"><FaLeaf className="text-deepgreen" /> المكونات</h3><ul className="text-sm text-charcoal-light space-y-1 list-disc pr-5">{(product.ingredients || []).map((ing, i) => <li key={i}>{ing}</li>)}</ul></div><div className="card"><h3 className="font-bold text-charcoal mb-2 flex items-center gap-2"><FaClock className="text-pending" /> الصلاحية</h3><p className="text-sm text-charcoal-light">{product.expiryInfo}</p></div><div className="card"><h3 className="font-bold text-charcoal mb-2 flex items-center gap-2"><FaRotateLeft className="text-trustblue" /> الاسترجاع</h3><p className="text-sm text-charcoal-light">{product.returnPolicy}</p></div></section>)}
      {isGift && product.bundleItems?.length > 0 && (<section className="card mt-6 bg-terracotta-50"><h2 className="text-lg font-extrabold text-charcoal mb-3 flex items-center gap-2"><FaBoxOpen /> محتويات المجموعة</h2><div className="grid grid-cols-3 gap-3">{product.bundleItems.map((b, i) => <div key={i} className="bg-white rounded-xl p-3 text-center"><div className="text-3xl">{b.emoji}</div><p className="text-sm font-semibold text-charcoal mt-1">{b.name}</p></div>)}</div>{product.bundleDiscount > 0 && <p className="mt-3 text-success font-bold">وفّر {product.bundleDiscount}% عند شراء المجموعة كاملة!</p>}</section>)}
      <section className="card mt-6"><div className="flex items-center justify-between mb-3"><h2 className="text-lg font-extrabold text-charcoal">تقييمات المشترين ({product.numReviews})</h2></div>{product.reviews?.length === 0 ? <p className="text-charcoal-light">لا توجد تقييمات بعد — كن أول من يقيّم بعد الشراء.</p> : <div className="space-y-4">{product.reviews.slice(0, 5).map((r, i) => <div key={i} className="border-b border-sand pb-3 last:border-0"><div className="flex items-center justify-between"><span className="font-semibold text-charcoal">{r.userName}</span><StarRating value={r.rating} size="sm" /></div>{r.comment && <p className="text-sm text-charcoal-light mt-1">{r.comment}</p>}{r.sellerReply && <p className="text-sm text-trustblue mt-1 bg-trustblue/5 rounded-lg p-2">↩️ رد البائع: {r.sellerReply}</p>}</div>)}</div>}</section>
    </ShopLayout>
  );
}
