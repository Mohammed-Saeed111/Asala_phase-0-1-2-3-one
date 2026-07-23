import { NavLink, useNavigate } from "react-router-dom";
import { FaGaugeHigh, FaBoxOpen, FaWarehouse, FaClipboardList, FaChartLine, FaComments, FaStar, FaGear, FaWallet, FaQrcode, FaRightFromBracket } from "react-icons/fa6";
import Logo from "./Logo.jsx";
import { useAuth } from "../context/AuthContext.jsx";

/**
 * SellerLayout — تخطيط لوحة البائع (Phase 3)
 * شريط جانبي ثابت على اليمين (سطح المكتب) + شريط سفلي (الموبايل)
 */
const NAV = [
  { to: "/seller", icon: FaGaugeHigh, label: "لوحة التحكم", end: true },
  { to: "/seller/products", icon: FaBoxOpen, label: "المنتجات" },
  { to: "/seller/inventory", icon: FaWarehouse, label: "المخزون" },
  { to: "/seller/orders", icon: FaClipboardList, label: "الطلبات" },
  { to: "/seller/analytics", icon: FaChartLine, label: "التقارير" },
  { to: "/seller/messages", icon: FaComments, label: "الرسائل" },
  { to: "/seller/reviews", icon: FaStar, label: "التقييمات" },
  { to: "/seller/certificates", icon: FaQrcode, label: "شهادات QR" },
  { to: "/seller/payouts", icon: FaWallet, label: "التحصيل" },
  { to: "/seller/settings", icon: FaGear, label: "الإعدادات" },
];

export default function SellerLayout({ title, children, actions }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const doLogout = () => { logout(); navigate("/login"); };

  return (
    <div className="min-h-screen bg-sand-light flex">
      {/* الشريط الجانبي (سطح المكتب) */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-l border-sand-dark shrink-0 sticky top-0 h-screen">
        <div className="p-5 border-b border-sand"><Logo /></div>
        <div className="px-4 py-3 flex items-center gap-3 border-b border-sand">
          <div className="w-10 h-10 rounded-full bg-terracotta text-white flex items-center justify-center font-bold">{(user?.fullName || "؟")[0]}</div>
          <div className="min-w-0"><p className="font-bold text-charcoal text-sm truncate">{user?.shopName || user?.fullName}</p><p className="text-xs text-deepgreen">✔ حساب بائع</p></div>
        </div>
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV.map((n) => { const Icon = n.icon; return (
            <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${isActive ? "bg-terracotta text-white" : "text-charcoal-light hover:bg-sand"}`}>
              <Icon className="text-lg shrink-0" /> {n.label}
            </NavLink>
          ); })}
        </nav>
        <div className="p-3 border-t border-sand"><button onClick={doLogout} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-danger hover:bg-danger/10 w-full"><FaRightFromBracket /> تسجيل الخروج</button></div>
      </aside>

      {/* المحتوى */}
      <div className="flex-1 min-w-0 flex flex-col pb-20 lg:pb-0">
        <header className="bg-white border-b border-sand-dark sticky top-0 z-20">
          <div className="px-4 lg:px-8 py-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3"><div className="lg:hidden"><Logo withText={false} /></div><h1 className="text-lg lg:text-xl font-extrabold text-charcoal">{title}</h1></div>
            <div className="flex items-center gap-2">{actions}</div>
          </div>
        </header>
        <main className="flex-1 px-4 lg:px-8 py-5">{children}</main>
      </div>

      {/* شريط سفلي (الموبايل) */}
      <nav className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-sand-dark bottom-nav-safe lg:hidden overflow-x-auto">
        <div className="flex items-stretch min-w-max">
          {NAV.slice(0, 6).map((n) => { const Icon = n.icon; return (
            <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `flex flex-col items-center gap-1 py-2.5 px-4 flex-1 transition ${isActive ? "text-terracotta" : "text-charcoal-light"}`}>
              <Icon className="text-xl" /><span className="text-[10px] font-semibold whitespace-nowrap">{n.label}</span>
            </NavLink>
          ); })}
        </div>
      </nav>
    </div>
  );
}
