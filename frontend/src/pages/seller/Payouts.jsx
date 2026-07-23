import { useEffect, useState } from "react";
import { FaWallet, FaMobileScreen, FaBuildingColumns, FaMoneyBillTransfer, FaFloppyDisk } from "react-icons/fa6";
import SellerLayout from "../../components/SellerLayout.jsx";
import { sellerService } from "../../services/api.js";

/**
 * الوظيفة 8 (تابع) — إعدادات تحصيل الأموال (Payouts)
 * ربط محفظة إلكترونية (فودافون كاش) أو حساب بنكي + عرض الرصيد
 */
export default function Payouts() {
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [payout, setPayout] = useState({ method: "", walletNumber: "", bankName: "", bankAccount: "", accountHolder: "" });
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => { sellerService.store().then((r) => { setStore(r.data); setPayout({ ...payout, ...r.data.payout }); }).finally(() => setLoading(false)); }, []);
  const change = (e) => setPayout({ ...payout, [e.target.name]: e.target.value });
  const save = async () => { setSaving(true); setMsg(""); try { await sellerService.updatePayout(payout); setMsg("تم حفظ بيانات التحصيل ✅"); } finally { setSaving(false); setTimeout(() => setMsg(""), 3000); } };

  if (loading) return <SellerLayout title="تحصيل الأموال"><div className="card h-64 animate-pulse bg-sand/50" /></SellerLayout>;
  const b = store.balance;

  return (
    <SellerLayout title="تحصيل الأموال">
      {msg && <div className="mb-4 rounded-xl bg-success/10 border border-success/30 text-success text-sm px-4 py-3">{msg}</div>}

      {/* الرصيد */}
      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <div className="card"><p className="text-sm text-charcoal-light flex items-center gap-1"><FaWallet className="text-deepgreen" /> متاح للسحب</p><p className="text-2xl font-extrabold text-deepgreen mt-1">{b.available} ج.م</p></div>
        <div className="card"><p className="text-sm text-charcoal-light">🛡️ محجوز بالضمان</p><p className="text-2xl font-extrabold text-pending mt-1">{b.pending} ج.م</p></div>
        <div className="card"><p className="text-sm text-charcoal-light">💰 إجمالي الأرباح</p><p className="text-2xl font-extrabold text-charcoal mt-1">{b.totalEarned} ج.م</p></div>
      </div>

      <div className="max-w-2xl space-y-5">
        {/* اختيار وسيلة التحصيل */}
        <div className="card">
          <h3 className="font-bold text-charcoal mb-3">وسيلة استلام الأرباح</h3>
          <div className="grid sm:grid-cols-3 gap-3">
            {[["vodafone","فودافون كاش",FaMobileScreen],["instapay","إنستاباي",FaMoneyBillTransfer],["bank","حساب بنكي",FaBuildingColumns]].map(([v,l,Icon]) => (
              <button key={v} type="button" onClick={() => setPayout({ ...payout, method: v })} className={`rounded-xl2 border-2 p-4 text-center transition ${payout.method === v ? "border-terracotta bg-terracotta-50" : "border-sand-dark bg-white"}`}>
                <Icon className="text-2xl mx-auto text-terracotta" /><p className="text-sm font-semibold text-charcoal mt-2">{l}</p>
              </button>
            ))}
          </div>
        </div>

        {/* الحقول حسب الوسيلة */}
        {(payout.method === "vodafone" || payout.method === "instapay") && (
          <div className="card space-y-4">
            <div><label className="field-label">رقم المحفظة</label><input name="walletNumber" value={payout.walletNumber} onChange={change} className="field-input" placeholder="01xxxxxxxxx" /></div>
            <div><label className="field-label">اسم صاحب المحفظة</label><input name="accountHolder" value={payout.accountHolder} onChange={change} className="field-input" /></div>
          </div>
        )}
        {payout.method === "bank" && (
          <div className="card space-y-4">
            <div className="grid sm:grid-cols-2 gap-4"><div><label className="field-label">اسم البنك</label><input name="bankName" value={payout.bankName} onChange={change} className="field-input" /></div><div><label className="field-label">رقم الحساب / IBAN</label><input name="bankAccount" value={payout.bankAccount} onChange={change} className="field-input" /></div></div>
            <div><label className="field-label">اسم صاحب الحساب</label><input name="accountHolder" value={payout.accountHolder} onChange={change} className="field-input" /></div>
          </div>
        )}

        <button onClick={save} disabled={saving || !payout.method} className="btn-primary"><FaFloppyDisk /> {saving ? "جارٍ الحفظ..." : "حفظ بيانات التحصيل"}</button>
        <p className="text-xs text-charcoal-light">🔒 بياناتك المالية مشفّرة وآمنة. تُحوّل الأرباح المتاحة تلقائيًا كل أسبوع بعد خصم عمولة المنصة ({store.commissionRate}%).</p>
      </div>
    </SellerLayout>
  );
}
