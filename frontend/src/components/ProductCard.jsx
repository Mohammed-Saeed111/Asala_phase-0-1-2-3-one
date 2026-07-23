import { useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart, FaCartPlus } from "react-icons/fa6";
import { MdVerified } from "react-icons/md";
import StarRating from "./StarRating.jsx";
import Speakable from "./Speakable.jsx";
import { useStore } from "../context/StoreContext.jsx";
import { useVoice } from "../context/VoiceContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { assetUrl } from "../services/api.js";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const { simpleMode, speak } = useVoice();
  const { user } = useAuth();
  const price = product.discountPrice || product.price;
  const hasDiscount = product.discountPrice && product.discountPrice < product.price;
  const fav = isInWishlist(product._id);
  const spoken = `${product.name}. السعر ${price} جنيه. ${product.artisan?.verified ? "من حرفي موثق." : ""}`;
  const openProduct = () => { if (simpleMode) speak(spoken); navigate(`/shop/product/${product._id}`); };
  const guard = (fn) => (e) => { e.stopPropagation(); if (!user) return navigate("/login"); fn(); };
  return (
    <div className="card !p-0 overflow-hidden group hover:-translate-y-1 transition-transform flex flex-col">
      <Speakable say={spoken} onClick={openProduct} className="relative bg-sand h-40 flex items-center justify-center text-6xl overflow-hidden">
        {product.images?.length ? <img src={assetUrl(product.images[0])} alt={product.name} className="w-full h-full object-cover" /> : <span aria-hidden>{product.emoji}</span>}
        {hasDiscount && <span className="absolute top-2 right-2 bg-danger text-white text-xs font-bold rounded-full px-2 py-1">خصم</span>}
        {product.isLimited && <span className="absolute top-2 left-2 bg-charcoal text-white text-xs font-bold rounded-full px-2 py-1">قطعة فريدة</span>}
        <button onClick={guard(() => toggleWishlist(product._id))} aria-label={fav ? "إزالة من المفضلة" : "أضف للمفضلة"} className="absolute bottom-2 left-2 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-danger shadow-sm hover:scale-110 transition">
          {fav ? <FaHeart /> : <FaRegHeart />}
        </button>
      </Speakable>
      <div className="p-3 flex flex-col flex-1">
        <Speakable say={product.name} onClick={openProduct} as="h3" className="font-bold text-charcoal line-clamp-2 min-h-[2.8em]">{product.name}</Speakable>
        <div className="flex items-center gap-1 mt-1 text-xs text-charcoal-light">
          {product.artisan?.verified && <MdVerified className="text-trustblue" />}
          <span className="line-clamp-1">{product.artisan?.name}</span>
        </div>
        <div className="mt-1"><StarRating value={product.rating} size="sm" showNumber /></div>
        <Speakable say={`السعر ${price} جنيه`} className="mt-2 flex items-baseline gap-2">
          <span className="text-lg font-extrabold text-terracotta">{price} ج.م</span>
          {hasDiscount && <span className="text-sm text-charcoal-light line-through">{product.price}</span>}
        </Speakable>
        <button onClick={guard(() => { addToCart(product._id); simpleMode && speak("تمت الإضافة للسلة"); })} className="btn-primary w-full mt-3 !py-2.5"><FaCartPlus /> أضف للسلة</button>
      </div>
    </div>
  );
}
