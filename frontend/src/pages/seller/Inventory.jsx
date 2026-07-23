import { useEffect, useState, useRef } from "react";
import { FaFileImport, FaFileExport, FaFloppyDisk, FaBarcode } from "react-icons/fa6";
import SellerLayout from "../../components/SellerLayout.jsx";
import { sellerService } from "../../services/api.js";

/**
 * الوظيفة 3 — إدارة المخزون التفصيلية
 * SKU + تحديث بالجملة + استيراد/تصدير Excel فعلي (.xlsx)
 */
export default function Inventory() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [msg, setMsg] = useState("");
  const fileRef = useRef(null);

  const load = () => { setLoading(true); sellerService.products().then((r) => setRows(r.data.products.map((p) => ({ id: p._id, name: p.name, emoji: p.emoji, sku: p.sku || "", price: p.price, stock: p.stock, status: p.status, low: p.lowStockThreshold })))).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);

  const edit = (id, field, value) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, [field]: value } : r)));

  const saveAll = async () => {
    setSaving(true); setMsg("");
    try { const res = await sellerService.bulkStock(rows.map((r) => ({ id: r.id, stock: Number(r.stock), price: Number(r.price), sku: r.sku }))); setMsg(res.data.message); }
    finally { setSaving(false); setTimeout(() => setMsg(""), 3000); }
  };

  // تصدير Excel فعلي (.xlsx) من الباك إند
  const exportXlsx = async () => {
    const res = await sellerService.exportStock();
    const url = URL.createObjectURL(res.data);
    const a = document.createElement("a"); a.href = url; a.download = "asala-inventory.xlsx"; a.click(); URL.revokeObjectURL(url);
  };

  // استيراد Excel/CSV فعلي
  const importFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImporting(true); setMsg("");
    try {
      const fd = new FormData(); fd.append("file", file);
      const res = await sellerService.importStock(fd);
      setMsg(res.data.message); load();
    } catch (err) { setMsg(err.response?.data?.message || "تعذّر استيراد الملف"); }
    finally { setImporting(false); if (fileRef.current) fileRef.current.value = ""; setTimeout(() => setMsg(""), 4000); }
  };

  return (
    <SellerLayout title="إدارة المخزون" actions={
      <div className="flex gap-2">
        <button onClick={exportXlsx} className="btn-ghost border border-sand-dark !py-2 text-sm"><FaFileExport /> تصدير Excel</button>
        <label className="btn-ghost border border-sand-dark !py-2 text-sm cursor-pointer"><FaFileImport /> {importing ? "جارٍ..." : "استيراد"}<input ref={fileRef} type="file" accept=".csv,.xlsx,.xls" className="hidden" onChange={importFile} disabled={importing} /></label>
      </div>
    }>
      <p className="text-charcoal-light mb-4">تتبّع الوحدات (SKU) وحدّث الأسعار والكميات بالجملة، أو استورد/صدّر عبر Excel.</p>
      {msg && <div className="mb-4 rounded-xl bg-success/10 border border-success/30 text-success text-sm px-4 py-3">{msg}</div>}

      {loading ? <div className="card h-64 animate-pulse bg-sand/50" /> : (
        <div className="card !p-0 overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead><tr className="bg-sand text-charcoal text-right"><th className="p-3 font-bold">المنتج</th><th className="p-3 font-bold"><FaBarcode className="inline" /> SKU</th><th className="p-3 font-bold">السعر</th><th className="p-3 font-bold">الكمية</th><th className="p-3 font-bold">الحالة</th></tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b border-sand last:border-0">
                  <td className="p-3"><div className="flex items-center gap-2"><span className="text-2xl">{r.emoji}</span><span className="font-semibold text-charcoal">{r.name}</span></div></td>
                  <td className="p-3"><input value={r.sku} onChange={(e) => edit(r.id, "sku", e.target.value)} className="field-input !py-1.5 !px-2 w-28 font-mono text-xs" /></td>
                  <td className="p-3"><input type="number" value={r.price} onChange={(e) => edit(r.id, "price", e.target.value)} className="field-input !py-1.5 !px-2 w-24" /></td>
                  <td className="p-3"><input type="number" value={r.stock} onChange={(e) => edit(r.id, "stock", e.target.value)} className={`field-input !py-1.5 !px-2 w-20 ${Number(r.stock) <= r.low ? "!border-danger text-danger font-bold" : ""}`} /></td>
                  <td className="p-3">{Number(r.stock) === 0 ? <span className="text-danger font-semibold">نفد</span> : Number(r.stock) <= r.low ? <span className="text-pending font-semibold">منخفض</span> : <span className="text-success font-semibold">متوفر</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <button onClick={saveAll} disabled={saving || loading} className="btn-primary mt-4"><FaFloppyDisk /> {saving ? "جارٍ الحفظ..." : "حفظ كل التغييرات"}</button>
    </SellerLayout>
  );
}
