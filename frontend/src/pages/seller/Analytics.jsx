import { useEffect, useState } from "react";
import { FaMoneyBillTrendUp, FaPercent, FaSackDollar, FaTrophy } from "react-icons/fa6";
import SellerLayout from "../../components/SellerLayout.jsx";
import BarChart from "../../components/BarChart.jsx";
import { sellerService } from "../../services/api.js";

/**
 * الوظيفة 5 — التقارير المالية والتحليلات
 * رسم بياني للمبيعات + عمولات المنصة + أكثر المنتجات طلبًا
 */
export default function Analytics() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => { sellerService.analytics().then((r) => setData(r.data)).finally(() => setLoading(false)); }, []);

  if (loading) return <SellerLayout title="التقارير والتحليلات"><div className="card h-64 animate-pulse bg-sand/50" /></SellerLayout>;
  const { salesChart, financial, topProducts } = data;
  const fin = [
    { label: "إجمالي المبيعات", value: `${financial.gross} ج.م`, icon: FaMoneyBillTrendUp, color: "bg-terracotta" },
    { label: `عمولة المنصة (${financial.commissionRate}%)`, value: `${financial.commission} ج.م`, icon: FaPercent, color: "bg-pending" },
    { label: "صافي أرباحك", value: `${financial.net} ج.م`, icon: FaSackDollar, color: "bg-deepgreen" },
  ];

  return (
    <SellerLayout title="التقارير والتحليلات">
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        {fin.map((c) => { const Icon = c.icon; return <div key={c.label} className="card flex items-center gap-4"><span className={`w-12 h-12 rounded-xl ${c.color} text-white flex items-center justify-center text-xl shrink-0`}><Icon /></span><div><p className="text-xl font-extrabold text-charcoal">{c.value}</p><p className="text-xs text-charcoal-light">{c.label}</p></div></div>; })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card"><h2 className="font-extrabold text-charcoal mb-4">مبيعات آخر 7 أيام</h2><BarChart labels={salesChart.labels} data={salesChart.data} /></div>
        <div className="card">
          <h2 className="font-extrabold text-charcoal mb-4 flex items-center gap-2"><FaTrophy className="text-pending" /> أكثر المنتجات طلبًا</h2>
          {topProducts.length === 0 ? <p className="text-charcoal-light text-sm">لا توجد مبيعات بعد.</p> : (
            <div className="space-y-3">{topProducts.map((p, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-terracotta/10 text-terracotta font-bold flex items-center justify-center text-sm">{i + 1}</span>
                <span className="text-2xl">{p.emoji}</span>
                <span className="flex-1 font-semibold text-charcoal text-sm">{p.name}</span>
                <div className="text-left"><p className="font-bold text-charcoal text-sm">{p.salesCount} مبيعة</p><p className="text-xs text-deepgreen">{p.revenue} ج.م</p></div>
              </div>
            ))}</div>
          )}
        </div>
      </div>
    </SellerLayout>
  );
}
