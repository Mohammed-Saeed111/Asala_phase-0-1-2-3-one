const methods = [
  { key: "fawry", label: "فوري", bg: "#FFD100", fg: "#0A2540" },
  { key: "vodafone", label: "فودافون كاش", bg: "#E60000", fg: "#FFFFFF" },
  { key: "instapay", label: "إنستاباي", bg: "#5A2D82", fg: "#FFFFFF" },
  { key: "card", label: "بطاقة بنكية", bg: "#1B6CA8", fg: "#FFFFFF" },
];
export default function PaymentIcons({ compact = false }) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${compact ? "" : "mt-2"}`}>
      {methods.map((m) => (
        <span key={m.key} className="inline-flex items-center rounded-lg px-2.5 py-1 text-[11px] font-bold shadow-sm" style={{ backgroundColor: m.bg, color: m.fg }}>{m.label}</span>
      ))}
    </div>
  );
}
