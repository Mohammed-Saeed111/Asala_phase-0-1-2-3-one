import { MdVerified, MdOutlineShield } from "react-icons/md";
import { GiEgyptianProfile } from "react-icons/gi";
export function EscrowBadge({ compact = false }) {
  return <span className={`inline-flex items-center gap-1.5 rounded-full bg-deepgreen/10 text-deepgreen font-semibold ${compact ? "text-xs px-2.5 py-1" : "text-sm px-3 py-1.5"}`}><MdOutlineShield /> ضمان مالي</span>;
}
export function AuthenticityBadge({ compact = false }) {
  return <span className={`inline-flex items-center gap-1.5 rounded-full bg-terracotta/10 text-terracotta font-semibold ${compact ? "text-xs px-2.5 py-1" : "text-sm px-3 py-1.5"}`}><GiEgyptianProfile /> شهادة أصالة</span>;
}
export function VerifiedArtisanBadge({ level = 1, compact = false }) {
  const pro = level === 2;
  return <span className={`inline-flex items-center gap-1.5 rounded-full font-semibold text-white ${pro ? "bg-deepgreen" : "bg-trustblue"} ${compact ? "text-xs px-2.5 py-1" : "text-sm px-3 py-1.5"}`}><MdVerified /> {pro ? "صنايعي موثق" : "حرفي موثق"}</span>;
}
export default function TrustBadges({ product, compact = false }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {product?.escrowProtected && <EscrowBadge compact={compact} />}
      {product?.authenticityCertified && <AuthenticityBadge compact={compact} />}
      {product?.artisan?.verified && <VerifiedArtisanBadge level={product.artisan.verificationLevel} compact={compact} />}
    </div>
  );
}
