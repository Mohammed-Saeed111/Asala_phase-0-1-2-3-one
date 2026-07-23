import { FaStar, FaStarHalfStroke, FaRegStar } from "react-icons/fa6";
export default function StarRating({ value = 0, onChange, size = "md", showNumber = false }) {
  const dim = size === "lg" ? "text-2xl" : size === "sm" ? "text-sm" : "text-lg";
  const interactive = typeof onChange === "function";
  return (
    <span className="inline-flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => {
        const filled = value >= i; const half = !filled && value >= i - 0.5;
        const Icon = filled ? FaStar : half ? FaStarHalfStroke : FaRegStar;
        return interactive ? (
          <button key={i} type="button" onClick={() => onChange(i)} aria-label={`${i} نجوم`} className={`${dim} text-pending hover:scale-110 transition`}><Icon /></button>
        ) : <Icon key={i} className={`${dim} text-pending`} />;
      })}
      {showNumber && value > 0 && <span className="text-sm text-charcoal-light font-semibold mr-1">{Number(value).toFixed(1)}</span>}
    </span>
  );
}
