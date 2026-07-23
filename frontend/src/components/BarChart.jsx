/**
 * BarChart — رسم بياني بسيط بالأعمدة (SVG) لتحليلات المبيعات
 */
export default function BarChart({ labels = [], data = [], color = "#c0573e" }) {
  const max = Math.max(...data, 1);
  return (
    <div className="w-full">
      <div className="flex items-end justify-between gap-2 h-40">
        {data.map((v, i) => (
          <div key={i} className="flex-1 flex flex-col items-center justify-end gap-1 h-full">
            <span className="text-[10px] font-semibold text-charcoal-light">{v > 0 ? v : ""}</span>
            <div className="w-full rounded-t-lg transition-all" style={{ height: `${(v / max) * 100}%`, backgroundColor: color, minHeight: v > 0 ? "4px" : "0" }} title={`${v}`} />
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-2 mt-2">{labels.map((l, i) => <span key={i} className="flex-1 text-center text-[11px] text-charcoal-light">{l}</span>)}</div>
    </div>
  );
}
