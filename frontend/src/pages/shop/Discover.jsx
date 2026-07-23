import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaFire, FaArrowLeftLong } from "react-icons/fa6";
import ShopLayout from "../../components/ShopLayout.jsx";
import ProductCard from "../../components/ProductCard.jsx";
import Speakable from "../../components/Speakable.jsx";
import ReadAloudButton from "../../components/ReadAloudButton.jsx";
import SimpleModeToggle from "../../components/SimpleModeToggle.jsx";
import { productService } from "../../services/api.js";
import { useVoice } from "../../context/VoiceContext.jsx";
import { EscrowBadge } from "../../components/TrustBadges.jsx";
export default function Discover() {
  const [products, setProducts] = useState([]); const [bestSellers, setBestSellers] = useState([]); const [loading, setLoading] = useState(true);
  const { simpleMode, speak } = useVoice();
  useEffect(() => { (async () => { try { const [all, best] = await Promise.all([productService.list({ sort: "rating" }), productService.list({ bestSeller: "true" })]); setProducts(all.data.products); setBestSellers(best.data.products); } finally { setLoading(false); } })(); }, []);
  useEffect(() => { if (simpleMode && !loading) speak("أهلاً بك في أصالة هب. المس أي منتج لأقرأ لك اسمه وسعره."); }, [simpleMode, loading]);
  const sectors = [{ icon: "🏺", label: "فخار", cat: "فخار" }, { icon: "🧶", label: "سجاد", cat: "سجاد وكليم" }, { icon: "🫖", label: "نحاس", cat: "نحاسيات" }, { icon: "🧀", label: "أجبان", cat: "أجبان ريفية" }, { icon: "🍯", label: "عسل", cat: "عسل ومربات" }, { icon: "🎁", label: "هدايا", cat: "مجموعات هدايا" }];
  const Skeleton = () => (<div className="grid grid-cols-2 md:grid-cols-4 gap-4">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="card !p-0 overflow-hidden animate-pulse"><div className="h-40 bg-sand" /><div className="p-3 space-y-2"><div className="h-4 bg-sand rounded w-3/4" /><div className="h-4 bg-sand rounded w-1/2" /></div></div>)}</div>);
  return (
    <ShopLayout>
      <Speakable say="من قلب التراث المصري إلى بيتك بثقة. كل عملية شراء محمية بضمان مالي." className="rounded-xl2 bg-gradient-to-l from-terracotta via-terracotta-dark to-charcoal text-white p-6 mb-6 relative overflow-hidden">
        <div className="relative z-10"><h1 className="text-2xl font-extrabold mb-2">اكتشف كنوز التراث المصري 🇪🇬</h1><p className="text-white/80 mb-3">حرف يدوية، أكل بيتي، وهدايا أصيلة — بحماية كاملة لأموالك.</p><div className="flex flex-wrap items-center gap-2"><EscrowBadge /><ReadAloudButton text="من قلب التراث المصري إلى بيتك بثقة. كل عملية شراء محمية بضمان مالي." label="اسمع الترحيب" size="sm" /></div></div>
      </Speakable>
      <div className="mb-6 md:hidden"><SimpleModeToggle variant="big" /></div>
      <section className="mb-8"><h2 className="text-lg font-extrabold text-charcoal mb-3">تصفّح حسب النوع</h2><div className="grid grid-cols-3 sm:grid-cols-6 gap-3">{sectors.map((s) => <Link key={s.cat} to={`/shop/search?category=${encodeURIComponent(s.cat)}`} onClick={() => simpleMode && speak(s.label)} className="card !p-3 flex flex-col items-center gap-2 hover:-translate-y-1 transition-transform text-center"><span className="text-4xl" aria-hidden>{s.icon}</span><span className="text-sm font-semibold text-charcoal">{s.label}</span></Link>)}</div></section>
      <section className="mb-8"><div className="flex items-center justify-between mb-3"><h2 className="text-lg font-extrabold text-charcoal flex items-center gap-2"><FaFire className="text-danger" /> الأكثر مبيعًا</h2><Link to="/shop/search" className="text-terracotta text-sm font-semibold inline-flex items-center gap-1">الكل <FaArrowLeftLong /></Link></div>{loading ? <Skeleton /> : <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{bestSellers.slice(0, 4).map((p) => <ProductCard key={p._id} product={p} />)}</div>}</section>
      <section><h2 className="text-lg font-extrabold text-charcoal mb-3">مختارات أصالة هب</h2>{loading ? <Skeleton /> : <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{products.map((p) => <ProductCard key={p._id} product={p} />)}</div>}</section>
    </ShopLayout>
  );
}
