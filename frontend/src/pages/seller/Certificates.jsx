import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaQrcode, FaCertificate, FaDownload, FaPrint } from "react-icons/fa6";
import SellerLayout from "../../components/SellerLayout.jsx";
import { sellerService } from "../../services/api.js";

/**
 * الوظيفة 9 — التوثيق الذكي (QR & Certification)
 * يعرض QR حقيقي (PNG data-url) مولّد من الباك إند عبر مكتبة qrcode
 */
export default function Certificates() {
  const [params] = useSearchParams();
  const preselect = params.get("product");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(null);
  const [cert, setCert] = useState(null);
  const [generating, setGenerating] = useState(false);

  const load = () => { setLoading(true); sellerService.products().then((r) => { setProducts(r.data.products); const sel = r.data.products.find((p) => p._id === preselect) || r.data.products[0]; if (sel) setActive(sel); }).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);
  useEffect(() => { setCert(null); if (active?.certificateId) generate(true); }, [active?._id]);

  const generate = async (silent = false) => {
    if (!silent) setGenerating(true);
    try { const { data } = await sellerService.generateCertificate(active._id); setCert(data); setProducts((ps) => ps.map((p) => (p._id === active._id ? { ...p, certificateId: data.certificateId } : p))); }
    finally { if (!silent) setGenerating(false); }
  };

  const downloadQr = () => {
    if (!cert?.qrDataUrl) return;
    const a = document.createElement("a"); a.href = cert.qrDataUrl; a.download = `${cert.certificateId}.png`; a.click();
  };

  if (loading) return <SellerLayout title="شهادات QR"><div className="card h-96 animate-pulse bg-sand/50" /></SellerLayout>;
  if (products.length === 0) return <SellerLayout title="شهادات QR"><div className="card text-center py-16"><div className="text-6xl mb-4">🏷️</div><p className="text-lg font-bold text-charcoal">أضف منتجًا أولاً لتوليد شهادة أصالة</p></div></SellerLayout>;

  return (
    <SellerLayout title="شهادات الأصالة و QR">
      <p className="text-charcoal-light mb-4">ميزة حصرية لأصالة هب 🇪🇬 — ولّد ملصق QR حقيقي قابل للمسح وشهادة أصالة رقمية لكل قطعة.</p>
      <div className="grid lg:grid-cols-[280px_1fr] gap-6">
        <div className="card !p-2 h-fit">
          {products.map((p) => (
            <button key={p._id} onClick={() => setActive(p)} className={`w-full text-right rounded-xl p-3 flex items-center gap-3 transition ${active?._id === p._id ? "bg-terracotta-50" : "hover:bg-sand"}`}>
              <span className="w-10 h-10 rounded-lg bg-sand flex items-center justify-center text-xl">{p.emoji}</span>
              <span className="flex-1 min-w-0 font-semibold text-charcoal text-sm truncate">{p.name}</span>
              {p.certificateId && <FaCertificate className="text-deepgreen shrink-0" />}
            </button>
          ))}
        </div>

        {active && (
          <div>
            {cert ? (
              <div className="card">
                <div className="border-4 border-double border-terracotta rounded-xl2 p-6 text-center bg-sand-light">
                  <p className="text-terracotta font-extrabold text-lg">🏺 شهادة أصالة</p>
                  <p className="text-xs text-charcoal-light">Certificate of Authenticity — أصالة هب</p>
                  <div className="my-4 flex justify-center"><img src={cert.qrDataUrl} alt="QR" className="w-44 h-44 rounded-lg" /></div>
                  <p className="font-bold text-charcoal text-lg">{active.name}</p>
                  <p className="text-sm text-charcoal-light">صناعة يدوية بواسطة: {active.artisan?.name}</p>
                  <p className="text-xs font-mono text-charcoal-light mt-2">رقم الشهادة: {cert.certificateId}</p>
                  <p className="text-[11px] text-charcoal-light mt-1">تحقق عبر: {cert.verifyUrl}</p>
                </div>
                <div className="flex gap-2 mt-4">
                  <button onClick={() => window.print()} className="btn-primary flex-1"><FaPrint /> طباعة الملصق</button>
                  <button onClick={downloadQr} className="btn-ghost border border-sand-dark"><FaDownload /> حفظ QR</button>
                </div>
              </div>
            ) : (
              <div className="card text-center py-12">
                <div className="w-16 h-16 rounded-2xl bg-terracotta/10 text-terracotta flex items-center justify-center text-3xl mx-auto mb-4"><FaQrcode /></div>
                <p className="font-bold text-charcoal">لم يتم توليد شهادة لهذا المنتج بعد</p>
                <p className="text-charcoal-light text-sm mt-1 mb-5">ولّد الآن ملصق QR حقيقي وشهادة أصالة للمنتج «{active.name}».</p>
                <button onClick={() => generate(false)} disabled={generating} className="btn-primary"><FaCertificate /> {generating ? "جارٍ التوليد..." : "توليد شهادة الأصالة"}</button>
              </div>
            )}
          </div>
        )}
      </div>
    </SellerLayout>
  );
}
