import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaCartPlus, FaTrashCan, FaHeart } from "react-icons/fa6";
import ShopLayout from "../../components/ShopLayout.jsx";
import Speakable from "../../components/Speakable.jsx";
import StarRating from "../../components/StarRating.jsx";
import { wishlistService } from "../../services/api.js";
import { useStore } from "../../context/StoreContext.jsx";
import { useVoice } from "../../context/VoiceContext.jsx";
export default function Wishlist() {
  const [products, setProducts] = useState([]); const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); const { toggleWishlist, refresh } = useStore(); const { simpleMode, speak } = useVoice();
  const load = () => { setLoading(true); wishlistService.get().then((r) => setProducts(r.data.products)).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);
  useEffect(() => { if (simpleMode && !loading) speak(`لديك ${products.length} منتج في المفضلة`); }, [simpleMode, loading]);
  const move = async (id) => { await wishlistService.moveToCart(id); await refresh(); setProducts((p) => p.filter((x) => x._id !== id)); simpleMode && speak("تم النقل إلى السلة"); };
  const remove = async (id) => { await toggleWishlist(id); setProducts((p) => p.filter((x) => x._id !== id)); simpleMode && speak("تمت الإزالة"); };
  if (!loading && products.length === 0) return (<ShopLayout><div className="card text-center py-16 max-w-md mx-auto"><div className="text-7xl mb-4">💝</div><Speakable say="قائمة المفضلة فارغة" as="h1" className="text-xl font-extrabold text-charcoal">قائمة المفضلة فارغة</Speakable><p className="text-charcoal-light mt-2">احفظ القطع اللي عجبتك هنا.</p><button onClick={() => navigate("/shop")} className="btn-primary mt-6">اكتشف المنتجات</button></div></ShopLayout>);
  return (
    <ShopLayout>
      <Speakable say="المفضلة" as="h1" className="text-xl font-extrabold text-charcoal mb-4 flex items-center gap-2"><FaHeart className="text-danger" /> المفضلة ({products.length})</Speakable>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{products.map((p) => { const price = p.discountPrice || p.price; return <div key={p._id} className="card !p-3 flex gap-3"><Speakable say={`${p.name}، ${price} جنيه`} onClick={() => navigate(`/shop/product/${p._id}`)} className="w-24 h-24 rounded-xl bg-sand flex items-center justify-center text-4xl shrink-0"><span aria-hidden>{p.emoji}</span></Speakable><div className="flex-1 min-w-0"><h3 className="font-bold text-charcoal line-clamp-2">{p.name}</h3><StarRating value={p.rating} size="sm" /><p className="text-terracotta font-extrabold mt-1">{price} ج.م</p><div className="flex gap-2 mt-2"><button onClick={() => move(p._id)} className="btn-primary !py-2 !px-3 text-sm flex-1"><FaCartPlus /> للسلة</button><button onClick={() => remove(p._id)} className="w-9 h-9 rounded-full bg-danger/10 text-danger flex items-center justify-center shrink-0" aria-label="حذف"><FaTrashCan /></button></div></div></div>; })}</div>
    </ShopLayout>
  );
}
