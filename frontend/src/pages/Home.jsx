import { Link } from "react-router-dom";
import Logo from "../components/Logo.jsx";
import { VerificationBadge } from "../components/Badge.jsx";
import PaymentIcons from "../components/PaymentIcons.jsx";
export default function Home() {
  const sectors = [
    { icon: "🏺", title: "الحرف اليدوية", desc: "خزف، نحاس، سجاد، ومشغولات تراثية أصيلة.", color: "from-terracotta to-terracotta-dark" },
    { icon: "🍲", title: "المأكولات البيتي", desc: "أكلات بلدي، مخبوزات، ومخللات من بيوت مصرية.", color: "from-pending to-terracotta" },
    { icon: "🔧", title: "الخدمات المنزلية", desc: "سباكة، كهرباء، نجارة — صنايعية موثقين.", color: "from-trustblue to-trustblue-dark" },
  ];
  return (
    <div className="min-h-screen bg-sand-light">
      <header className="bg-white/90 backdrop-blur sticky top-0 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
          <Logo />
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-charcoal-light">
            <Link to="/shop" className="hover:text-terracotta">المتجر</Link>
            <a href="#escrow" className="hover:text-terracotta">الضمان</a>
            <Link to="/shop/categories" className="hover:text-terracotta">اكتشف الحرف</Link>
          </nav>
          <div className="flex items-center gap-2"><Link to="/login" className="btn-ghost text-sm !py-2 !px-4">دخول</Link><Link to="/role" className="btn-primary text-sm !py-2 !px-4">ابدأ الآن</Link></div>
        </div>
      </header>
      <div id="escrow" className="bg-deepgreen text-white text-center text-sm py-2 px-4">🛡️ محمي بنظام الضمان <span className="font-bold">Escrow</span> — أموالك محجوزة بأمان حتى تستلم طلبك.</div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "repeating-linear-gradient(45deg, #c0573e 0 14px, transparent 14px 28px)" }} />
        <div className="relative max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block bg-terracotta-50 text-terracotta font-semibold text-sm rounded-full px-4 py-1 mb-4">🇪🇬 سوق مصري موثوق</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-charcoal leading-tight">من قلب التراث المصري… <br /><span className="text-terracotta">إلى بيتك بثقة</span></h1>
            <p className="text-lg text-charcoal-light mt-4 max-w-lg">اكتشف أجمل الحرف اليدوية، الأكل البيتي، والخدمات المنزلية من حرفيين وصنايعية موثقين.</p>
            <div className="flex flex-wrap gap-3 mt-7"><Link to="/role" className="btn-primary">انضم كمشتري أو بائع</Link><Link to="/shop/categories" className="btn-outline">اكتشف الحرف</Link></div>
            <div className="mt-6"><p className="text-xs text-charcoal-light mb-1">وسائل دفع مصرية مدعومة:</p><PaymentIcons compact /></div>
          </div>
          <div className="relative">
            <div className="card border border-sand-dark">
              <div className="flex items-center gap-3 mb-4"><div className="w-12 h-12 rounded-full bg-gradient-to-br from-terracotta to-terracotta-dark flex items-center justify-center text-white font-bold">م</div><div><div className="flex items-center gap-2"><span className="font-bold text-charcoal">معرض الأصالة</span><VerificationBadge level={1} /></div><span className="text-xs text-charcoal-light">حرف يدوية · القاهرة</span></div></div>
              <div className="grid grid-cols-3 gap-2">{["🏺", "🧺", "🪔"].map((e, i) => <div key={i} className="aspect-square rounded-xl bg-sand flex items-center justify-center text-3xl">{e}</div>)}</div>
              <div className="mt-4 flex items-center justify-between text-sm"><span className="text-charcoal-light">يبدأ من <b className="text-charcoal">٢٥٠ ج.م</b></span><span className="inline-flex items-center gap-1 text-deepgreen font-semibold">🛡️ دفع محمي</span></div>
            </div>
          </div>
        </div>
      </section>
      <section id="sectors" className="max-w-6xl mx-auto px-6 py-14">
        <h2 className="text-2xl font-extrabold text-charcoal text-center mb-2">ثلاثة قطاعات… منصة واحدة موثوقة</h2>
        <p className="text-charcoal-light text-center mb-10">اختر ما يناسبك وابدأ رحلتك مع أصالة هب.</p>
        <div className="grid md:grid-cols-3 gap-6">{sectors.map((s) => <div key={s.title} className="card group hover:-translate-y-1 transition-transform"><div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-2xl mb-4`}>{s.icon}</div><h3 className="text-lg font-bold text-charcoal">{s.title}</h3><p className="text-charcoal-light text-sm mt-1">{s.desc}</p></div>)}</div>
      </section>
      <section id="discover" className="bg-charcoal text-white py-14">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-extrabold mb-3">اكتشف الحرف المصرية</h2>
          <p className="text-white/70 max-w-xl mx-auto mb-8">تراث حي ينتقل من أيدي الحرفيين إلى بيتك.</p>
          <div className="flex flex-wrap justify-center gap-3">{["الخزف", "النحاسيات", "السجاد اليدوي", "الخيامية", "الفخار", "الجلود"].map((c) => <span key={c} className="bg-white/10 hover:bg-terracotta rounded-full px-4 py-2 text-sm cursor-pointer transition">{c}</span>)}</div>
          <Link to="/shop" className="btn-primary mt-8">ادخل المتجر وتسوّق الآن</Link>
        </div>
      </section>
      <footer className="bg-white border-t border-sand-dark py-8"><div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4"><Logo /><p className="text-sm text-charcoal-light">© {new Date().getFullYear()} أصالة هب</p><div className="flex gap-4 text-sm text-charcoal-light"><Link to="/design-system" className="hover:text-terracotta">نظام التصميم</Link><Link to="/login" className="hover:text-terracotta">تسجيل الدخول</Link></div></div></footer>
    </div>
  );
}
