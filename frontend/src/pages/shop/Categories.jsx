import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ShopLayout from "../../components/ShopLayout.jsx";
import Speakable from "../../components/Speakable.jsx";
import { productService } from "../../services/api.js";
import { useVoice } from "../../context/VoiceContext.jsx";
export default function Categories() {
  const [cats, setCats] = useState([]); const [govs, setGovs] = useState([]);
  const navigate = useNavigate(); const { simpleMode, speak } = useVoice();
  useEffect(() => { productService.categories().then((r) => { setCats(r.data.categories); setGovs(r.data.governorates); }); }, []);
  useEffect(() => { if (simpleMode) speak("اختر نوع الحرفة أو المحافظة."); }, [simpleMode]);
  const go = (category) => { if (simpleMode) speak(category); navigate(`/shop/search?category=${encodeURIComponent(category)}`); };
  return (
    <ShopLayout>
      <Speakable say="تصفح الفئات" as="h1" className="text-xl font-extrabold text-charcoal mb-4">تصفّح الفئات 🗂️</Speakable>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">{cats.map((c) => <Speakable key={c._id} say={`${c._id}، ${c.count} منتج`} onClick={() => go(c._id)} className="card flex items-center gap-4 hover:-translate-y-1 transition-transform"><span className="w-16 h-16 rounded-2xl bg-sand flex items-center justify-center text-4xl shrink-0" aria-hidden>{c.emoji}</span><div><h3 className="font-bold text-charcoal text-lg">{c._id}</h3><p className="text-sm text-charcoal-light">{c.count} منتج</p></div></Speakable>)}</div>
      <Speakable say="تسوّق حسب المحافظة" as="h2" className="text-lg font-extrabold text-charcoal mb-3">تسوّق حسب المحافظة 📍</Speakable>
      <div className="flex flex-wrap gap-2">{govs.map((g) => <button key={g} onClick={() => { simpleMode && speak(g); navigate(`/shop/search?governorate=${encodeURIComponent(g)}`); }} className="rounded-full bg-white border border-sand-dark px-4 py-2 font-semibold text-charcoal hover:bg-trustblue hover:text-white hover:border-trustblue transition">📍 {g}</button>)}</div>
    </ShopLayout>
  );
}
