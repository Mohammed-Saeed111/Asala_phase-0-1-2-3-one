import Logo from "./Logo.jsx";
import { useNavigate } from "react-router-dom";
export default function StatusScreen({ tone = "pending", icon, title, subtitle, steps, children, primaryAction }) {
  const navigate = useNavigate();
  const toneMap = {
    pending: { ring: "ring-pending/30", bg: "bg-pending/10", text: "text-pending", bar: "bg-pending" },
    trust: { ring: "ring-trustblue/30", bg: "bg-trustblue/10", text: "text-trustblue", bar: "bg-trustblue" },
    danger: { ring: "ring-danger/30", bg: "bg-danger/10", text: "text-danger", bar: "bg-danger" },
    success: { ring: "ring-success/30", bg: "bg-success/10", text: "text-success", bar: "bg-success" },
  };
  const t = toneMap[tone] || toneMap.pending;
  return (
    <div className="min-h-screen bg-sand-light flex flex-col">
      <header className="px-6 py-4"><Logo /></header>
      <main className="flex-1 flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-lg">
          <div className="card text-center">
            <div className={`mx-auto w-20 h-20 rounded-full ${t.bg} ring-8 ${t.ring} flex items-center justify-center text-4xl mb-5`}>{icon}</div>
            <h1 className="text-2xl font-extrabold text-charcoal">{title}</h1>
            <p className="text-charcoal-light mt-2">{subtitle}</p>
            {steps && (
              <div className="text-right mt-6 space-y-3">
                {steps.map((s, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-xs font-bold text-white ${s.done ? "bg-success" : s.active ? t.bar : "bg-sand-dark"}`}>{s.done ? "✓" : i + 1}</span>
                    <span className={`text-sm ${s.active ? "font-semibold text-charcoal" : "text-charcoal-light"}`}>{s.label}</span>
                  </div>
                ))}
              </div>
            )}
            {children}
            <div className="mt-7 space-y-2">
              {primaryAction}
              <button onClick={() => navigate("/")} className="btn-ghost w-full">العودة للرئيسية</button>
            </div>
          </div>
          <p className="text-center text-xs text-charcoal-light mt-4">بياناتك محمية ومشفّرة 🔒 — أصالة هب تلتزم بخصوصيتك.</p>
        </div>
      </main>
    </div>
  );
}
