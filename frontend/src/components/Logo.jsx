import { Link } from "react-router-dom";
export default function Logo({ size = "md", withText = true }) {
  const dim = size === "lg" ? "w-12 h-12" : size === "sm" ? "w-8 h-8" : "w-10 h-10";
  return (
    <Link to="/" className="inline-flex items-center gap-2 select-none">
      <div className={`${dim} rounded-xl bg-gradient-to-br from-terracotta to-terracotta-dark flex items-center justify-center text-white font-extrabold shadow-soft`}>أ</div>
      {withText && (
        <div className="leading-tight">
          <span className="block font-extrabold text-charcoal text-lg">أصالة هب</span>
          <span className="block text-[10px] tracking-wider text-charcoal-light">ASALA HUB</span>
        </div>
      )}
    </Link>
  );
}
