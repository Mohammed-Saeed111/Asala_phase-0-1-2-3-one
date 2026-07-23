import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaFilter, FaXmark, FaStar } from "react-icons/fa6";
import ShopLayout from "../../components/ShopLayout.jsx";
import ProductCard from "../../components/ProductCard.jsx";
import Speakable from "../../components/Speakable.jsx";
import { productService } from "../../services/api.js";
import { useVoice } from "../../context/VoiceContext.jsx";
export default function SearchResults() {
  const [params, setParams] = useSearchParams();
  const { simpleMode, speak } = useVoice();
  const [products, setProducts] = useState([]); const [meta, setMeta] = useState({ categories: [], governorates: [] });
  const [loading, setLoading] = useState(true); const [showFilters, setShowFilters] = useState(false);
  const q = params.get("q") || ""; const category = params.get("category") || ""; const governorate = params.get("governorate") || ""; const minRating = params.get("minRating") || ""; const sort = params.get("sort") || "";
  useEffect(() => { productService.categories().then((r) => setMeta(r.data)); }, []);
  useEffect(() => { setLoading(true); productService.list({ q, category, governorate, minRating, sort }).then((r) => { setProducts(r.data.products); if (simpleMode) speak(`وجدت ${r.data.count} منتج`); }).finally(() => setLoading(false)); }, [q, category, governorate, minRating, sort]);
  const setFilter = (key, value) => { const p = new URLSearchParams(params); if (value) p.set(key, value); else p.delete(key); setParams(p); };
  const clearAll = () => { const p = new URLSearchParams(); if (q) p.set("q", q); setParams(p); };
  const activeCount = [category, governorate, minRating].filter(Boolean).length;
  const FilterPanel = () => (
    <div className="space-y-5">
      <div><h4 className="font-bold text-charcoal mb-2">نوع الحرفة</h4><div className="flex flex-wrap gap-2">{meta.categories.map((c) => <button key={c._id} onClick={() => { setFilter("category", category === c._id ? "" : c._id); simpleMode && speak(c._id); }} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition ${category === c._id ? "bg-terracotta text-white" : "bg-white border border-sand-dark text-charcoal"}`}><span>{c.emoji}</span> {c._id}</button>)}</div></div>
      <div><h4 className="font-bold text-charcoal mb-2">المحافظة</h4><div className="flex flex-wrap gap-2">{meta.governorates.map((g) => <button key={g} onClick={() => { setFilter("governorate", governorate === g ? "" : g); simpleMode && speak(g); }} className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${governorate === g ? "bg-trustblue text-white" : "bg-white border border-sand-dark text-charcoal"}`}>📍 {g}</button>)}</div></div>
      <div><h4 className="font-bold text-charcoal mb-2">تقييم الحرفي</h4><div className="flex flex-wrap gap-2">{[4, 4.5].map((r) => <button key={r} onClick={() => setFilter("minRating", minRating == r ? "" : r)} className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-semibold transition ${minRating == r ? "bg-pending text-white" : "bg-white border border-sand-dark text-charcoal"}`}><FaStar className="text-pending" /> {r}+ فأعلى</button>)}</div></div>
      {activeCount > 0 && <button onClick={clearAll} className="btn-ghost w-full text-danger"><FaXmark /> مسح كل الفلاتر</button>}
    </div>
  );
  return (
    <ShopLayout>
      <div className="flex items-center justify-between mb-4">
        <Speakable say={q ? `نتائج البحث عن ${q}` : "كل المنتجات"} as="h1" className="text-xl font-extrabold text-charcoal">{q ? `نتائج: "${q}"` : "كل المنتجات"}</Speakable>
        <div className="flex items-center gap-2"><select value={sort} onChange={(e) => setFilter("sort", e.target.value)} className="field-input !py-2 !w-auto text-sm"><option value="">الأحدث</option><option value="price_asc">الأرخص أولاً</option><option value="price_desc">الأغلى أولاً</option><option value="rating">الأعلى تقييمًا</option></select><button onClick={() => setShowFilters(true)} className="lg:hidden btn-outline !py-2 relative"><FaFilter /> فلترة {activeCount > 0 && <span className="absolute -top-2 -right-2 bg-terracotta text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{activeCount}</span>}</button></div>
      </div>
      <div className="grid lg:grid-cols-[260px_1fr] gap-6">
        <aside className="hidden lg:block card h-fit sticky top-24"><h3 className="font-extrabold text-charcoal mb-4 flex items-center gap-2"><FaFilter /> الفلاتر</h3><FilterPanel /></aside>
        <div>{loading ? <div className="grid grid-cols-2 md:grid-cols-3 gap-4">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="card h-64 animate-pulse bg-sand/50" />)}</div> : products.length === 0 ? <div className="card text-center py-16"><div className="text-6xl mb-4">🔍</div><p className="text-lg font-bold text-charcoal">لا توجد نتائج</p><p className="text-charcoal-light">جرّب كلمات أخرى أو امسح الفلاتر.</p></div> : <div className="grid grid-cols-2 md:grid-cols-3 gap-4">{products.map((p) => <ProductCard key={p._id} product={p} />)}</div>}</div>
      </div>
      {showFilters && (<div className="fixed inset-0 z-50 lg:hidden"><div className="absolute inset-0 bg-black/40" onClick={() => setShowFilters(false)} /><div className="absolute bottom-0 inset-x-0 bg-white rounded-t-xl2 p-5 max-h-[80vh] overflow-auto"><div className="flex items-center justify-between mb-4"><h3 className="font-extrabold text-charcoal">الفلاتر</h3><button onClick={() => setShowFilters(false)} className="w-9 h-9 rounded-full bg-sand flex items-center justify-center"><FaXmark /></button></div><FilterPanel /><button onClick={() => setShowFilters(false)} className="btn-primary w-full mt-5">عرض النتائج</button></div></div>)}
    </ShopLayout>
  );
}
