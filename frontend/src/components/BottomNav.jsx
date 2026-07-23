import { NavLink } from "react-router-dom";
import { FaHouse, FaMagnifyingGlass, FaCartShopping, FaHeart, FaBoxOpen } from "react-icons/fa6";
import { useStore } from "../context/StoreContext.jsx";
import { useVoice } from "../context/VoiceContext.jsx";
const items = [
  { to: "/shop", icon: FaHouse, label: "الرئيسية", end: true },
  { to: "/shop/categories", icon: FaMagnifyingGlass, label: "تصفح" },
  { to: "/shop/cart", icon: FaCartShopping, label: "السلة", badge: true },
  { to: "/shop/wishlist", icon: FaHeart, label: "المفضلة" },
  { to: "/shop/orders", icon: FaBoxOpen, label: "طلباتي" },
];
export default function BottomNav() {
  const { cart } = useStore();
  const { simpleMode, speak } = useVoice();
  const count = cart?.summary?.itemsCount || 0;
  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-sand-dark shadow-[0_-2px_12px_rgba(69,71,70,0.08)] bottom-nav-safe md:hidden">
      <div className="flex items-stretch justify-around">
        {items.map((it) => {
          const Icon = it.icon;
          return (
            <NavLink key={it.to} to={it.to} end={it.end} onClick={() => simpleMode && speak(it.label)} className={({ isActive }) => `relative flex flex-col items-center gap-1 py-2.5 px-2 flex-1 transition ${isActive ? "text-terracotta" : "text-charcoal-light"}`}>
              <span className="relative text-2xl">
                <Icon />
                {it.badge && count > 0 && <span className="absolute -top-1.5 -right-2 bg-danger text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">{count}</span>}
              </span>
              <span className="text-[11px] font-semibold">{it.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
