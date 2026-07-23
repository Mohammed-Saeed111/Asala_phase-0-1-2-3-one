import { useState } from "react";
import { useNavigate, Link, NavLink } from "react-router-dom";
import { FaMagnifyingGlass, FaCartShopping, FaHeart, FaBoxOpen, FaHouse } from "react-icons/fa6";
import Logo from "./Logo.jsx";
import BottomNav from "./BottomNav.jsx";
import VoiceSearchButton from "./VoiceSearchButton.jsx";
import SimpleModeToggle from "./SimpleModeToggle.jsx";
import { useStore } from "../context/StoreContext.jsx";
import { useLang } from "../context/LanguageContext.jsx";
import { useVoice } from "../context/VoiceContext.jsx";

export default function ShopLayout({ children, hideSearch = false }) {
  const navigate = useNavigate();
  const { cart } = useStore();
  const { t, lang, toggleLang } = useLang();
  const { simpleMode, speak } = useVoice();
  const [q, setQ] = useState("");
  const count = cart?.summary?.itemsCount || 0;
  const doSearch = (term) => { const query = (term ?? q).trim(); if (query) navigate(`/shop/search?q=${encodeURIComponent(query)}`); };
  const topLinks = [
    { to: "/shop", icon: FaHouse, label: t("discover"), end: true },
    { to: "/shop/categories", icon: FaMagnifyingGlass, label: t("categories") },
    { to: "/shop/wishlist", icon: FaHeart, label: t("wishlist") },
    { to: "/shop/orders", icon: FaBoxOpen, label: t("orders") },
  ];
  return (
    <div className="min-h-screen bg-sand-light pb-20 md:pb-0">
      <header className="bg-white/95 backdrop-blur sticky top-0 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <Logo withText={false} />
          {!hideSearch && (
            <div className="flex-1 flex items-center gap-2">
              <div className="flex-1 relative">
                <FaMagnifyingGlass className="absolute top-1/2 -translate-y-1/2 start-3 text-charcoal-light" />
                <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && doSearch()} placeholder={`${t("search")}...`} className="field-input !py-2.5 ps-9" />
              </div>
              <VoiceSearchButton onResult={(text) => { setQ(text); doSearch(text); }} />
            </div>
          )}
          <div className="hidden sm:block"><SimpleModeToggle /></div>
          <button onClick={toggleLang} className="rounded-full border border-sand-dark px-3 py-2 text-sm font-bold text-charcoal hover:bg-sand transition" title="اللغة">{lang === "ar" ? "EN" : "ع"}</button>
          <Link to="/shop/cart" onClick={() => simpleMode && speak(t("cart"))} className="relative w-11 h-11 rounded-full bg-terracotta text-white flex items-center justify-center hover:bg-terracotta-dark transition" aria-label={t("cart")}>
            <FaCartShopping />
            {count > 0 && <span className="absolute -top-1 -right-1 bg-charcoal text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">{count}</span>}
          </Link>
        </div>
        <nav className="hidden md:block border-t border-sand">
          <div className="max-w-6xl mx-auto px-4 flex items-center gap-1">
            {topLinks.map((l) => {
              const Icon = l.icon;
              return <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold border-b-2 transition ${isActive ? "border-terracotta text-terracotta" : "border-transparent text-charcoal-light hover:text-terracotta"}`}><Icon /> {l.label}</NavLink>;
            })}
            <div className="ms-auto py-2"><SimpleModeToggle /></div>
          </div>
        </nav>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-5">{children}</main>
      <BottomNav />
    </div>
  );
}
