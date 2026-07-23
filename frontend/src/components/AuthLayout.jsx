import Logo from "./Logo.jsx";
import { Link } from "react-router-dom";
export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="relative hidden lg:flex flex-col justify-between p-10 bg-gradient-to-br from-terracotta via-terracotta-dark to-charcoal text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "repeating-linear-gradient(45deg, #fff2 0 12px, transparent 12px 24px)" }} />
        <div className="relative z-10"><Logo size="lg" /></div>
        <div className="relative z-10 space-y-4">
          <h2 className="text-3xl font-extrabold leading-snug">من قلب التراث المصري… <br /> إلى بيتك بثقة وأمان</h2>
          <p className="text-white/80 max-w-md">سوق موثوق يجمع الحرف اليدوية، المأكولات البيتي، والخدمات المنزلية — محمي بنظام الضمان المالي <span className="font-bold">Escrow</span>.</p>
          <div className="flex items-center gap-2 text-sm bg-white/10 rounded-xl px-4 py-2 w-fit"><span className="w-2 h-2 rounded-full bg-success" /> كل معاملة محمية حتى استلامك</div>
        </div>
        <div className="relative z-10 text-white/60 text-sm">© {new Date().getFullYear()} أصالة هب</div>
      </div>
      <div className="flex flex-col justify-center px-6 sm:px-12 py-10 bg-sand-light">
        <div className="lg:hidden mb-8"><Logo /></div>
        <div className="w-full max-w-md mx-auto">
          {title && <h1 className="text-2xl font-extrabold text-charcoal mb-1">{title}</h1>}
          {subtitle && <p className="text-charcoal-light mb-6">{subtitle}</p>}
          {children}
          {footer && <div className="mt-6 text-center text-sm text-charcoal-light">{footer}</div>}
        </div>
        <div className="mt-8 text-center"><Link to="/accessibility" className="text-xs text-trustblue hover:underline">⚙️ إعدادات الوصول لذوي الاحتياجات</Link></div>
      </div>
    </div>
  );
}
