import Logo from "../components/Logo.jsx";
import { StatusBadge, VerificationBadge } from "../components/Badge.jsx";
import PaymentIcons from "../components/PaymentIcons.jsx";
import { Link } from "react-router-dom";
export default function DesignSystem() {
  const heritage = [{ name: "Terracotta / الفخار", cls: "bg-terracotta", hex: "#c0573e" }, { name: "Sand / الرمال", cls: "bg-sand", hex: "#E7D6BE", dark: true }, { name: "Charcoal / الفحم", cls: "bg-charcoal", hex: "#454746" }];
  const trust = [{ name: "Trust Blue", cls: "bg-trustblue", hex: "#1B6CA8" }, { name: "Deep Green", cls: "bg-deepgreen", hex: "#2F6E4F" }];
  const semantic = [{ name: "Success / نجاح", cls: "bg-success", hex: "#2E9E5B" }, { name: "Pending / معلق", cls: "bg-pending", hex: "#E08A2B" }, { name: "Danger / نزاع", cls: "bg-danger", hex: "#D14343" }];
  const Swatch = ({ c }) => (<div className="rounded-xl overflow-hidden shadow-card bg-white"><div className={`${c.cls} h-20`} /><div className="p-3"><p className="text-sm font-semibold">{c.name}</p><p className="text-xs text-charcoal-light font-mono">{c.hex}</p></div></div>);
  const Section = ({ title, desc, children }) => (<section className="mb-12"><h2 className="text-xl font-extrabold text-charcoal mb-1">{title}</h2>{desc && <p className="text-charcoal-light mb-5">{desc}</p>}{children}</section>);
  return (
    <div className="min-h-screen bg-sand-light">
      <header className="bg-white shadow-sm sticky top-0 z-20"><div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between"><Logo /><span className="text-sm font-semibold text-charcoal-light">Phase 0 · نظام التصميم</span><Link to="/" className="btn-outline text-sm !py-2 !px-4">الرئيسية</Link></div></header>
      <main className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-10"><StatusBadge status="info">Design System & Component Library</StatusBadge><h1 className="text-3xl font-extrabold text-charcoal mt-3">لغة التصميم والمكونات</h1><p className="text-charcoal-light mt-2 max-w-2xl">العقل المدبر للنظام — يضمن اتساق أكثر من 105 شاشة عبر فلسفة لونية مزدوجة.</p></div>
        <Section title="🎨 لوحة التراث (Heritage Palette)" desc="للحرف والمأكولات."><div className="grid grid-cols-2 md:grid-cols-3 gap-4">{heritage.map((c) => <Swatch key={c.hex} c={c} />)}</div></Section>
        <Section title="🛡️ لوحة الثقة (Trust Palette)" desc="للصنايعية والضمان والتوثيق."><div className="grid grid-cols-2 md:grid-cols-3 gap-4">{trust.map((c) => <Swatch key={c.hex} c={c} />)}</div></Section>
        <Section title="🚦 الألوان الدلالية"><div className="grid grid-cols-2 md:grid-cols-3 gap-4">{semantic.map((c) => <Swatch key={c.hex} c={c} />)}</div></Section>
        <Section title="🔘 الأزرار"><div className="card flex flex-wrap gap-3"><button className="btn-primary">زر أساسي</button><button className="btn-trust">زر الثقة</button><button className="btn-outline">زر محدد</button><button className="btn-ghost">زر شبح</button></div></Section>
        <Section title="⌨️ حقول الإدخال"><div className="card grid sm:grid-cols-2 gap-4"><div><label className="field-label">الاسم</label><input className="field-input" placeholder="أدخل اسمك" /></div><div><label className="field-label">البريد</label><input className="field-input" placeholder="name@example.com" /></div></div></Section>
        <Section title="🏷️ الشارات"><div className="card flex flex-wrap items-center gap-3"><StatusBadge status="success">✔ تم التوثيق</StatusBadge><StatusBadge status="pending">⏳ قيد المراجعة</StatusBadge><StatusBadge status="danger">✕ مرفوض</StatusBadge><VerificationBadge level={1} /><VerificationBadge level={2} /></div></Section>
        <Section title="💳 توطين الدفع"><div className="card"><PaymentIcons /></div></Section>
      </main>
    </div>
  );
}
