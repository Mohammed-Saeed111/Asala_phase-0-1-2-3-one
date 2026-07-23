export function StatusBadge({ status, children }) {
  const map = {
    success: "bg-success/10 text-success border-success/30",
    pending: "bg-pending/10 text-pending border-pending/30",
    danger: "bg-danger/10 text-danger border-danger/30",
    info: "bg-trustblue/10 text-trustblue border-trustblue/30",
  };
  return <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${map[status] || map.info}`}>{children}</span>;
}
export function VerificationBadge({ level = 1 }) {
  const isPro = level === 2;
  return (
    <span title={isPro ? "موثق مهنيًا" : "موثق الهوية"} className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold text-white ${isPro ? "bg-deepgreen" : "bg-trustblue"}`}>
      <svg className="w-3 h-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 1l2.39 1.74 2.95-.02 1.02 2.78 2.4 1.72-.9 2.81.9 2.81-2.4 1.72-1.02 2.78-2.95-.02L10 19l-2.39-1.74-2.95.02-1.02-2.78-2.4-1.72.9-2.81-.9-2.81 2.4-1.72 1.02-2.78 2.95.02L10 1zm-1 12l5-5-1.4-1.4L9 10.2 7.4 8.6 6 10l3 3z" clipRule="evenodd" /></svg>
      {isPro ? "صنايعي موثق" : "موثق"}
    </span>
  );
}
