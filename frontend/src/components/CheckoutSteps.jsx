import { FaTruck, FaCreditCard, FaCircleCheck } from "react-icons/fa6";
export default function CheckoutSteps({ current = 1 }) {
  const steps = [{ n: 1, label: "الشحن", icon: FaTruck }, { n: 2, label: "الدفع", icon: FaCreditCard }, { n: 3, label: "التأكيد", icon: FaCircleCheck }];
  return (
    <div className="flex items-center justify-center gap-2 mb-6">
      {steps.map((s, i) => {
        const Icon = s.icon; const active = current >= s.n;
        return (
          <div key={s.n} className="flex items-center gap-2">
            <div className="flex flex-col items-center gap-1">
              <div className={`w-11 h-11 rounded-full flex items-center justify-center text-lg ${active ? "bg-terracotta text-white" : "bg-sand text-charcoal-light"}`}><Icon /></div>
              <span className={`text-xs font-semibold ${active ? "text-terracotta" : "text-charcoal-light"}`}>{s.label}</span>
            </div>
            {i < steps.length - 1 && <div className={`w-10 h-1 rounded ${current > s.n ? "bg-terracotta" : "bg-sand"} mb-5`} />}
          </div>
        );
      })}
    </div>
  );
}
