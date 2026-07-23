import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaPenToSquare, FaTrashCan, FaBoxOpen, FaQrcode } from "react-icons/fa6";
import SellerLayout from "../../components/SellerLayout.jsx";
import StarRating from "../../components/StarRating.jsx";
import { sellerService } from "../../services/api.js";

/**
 * الوظيفة 2 — إدارة المنتجات (قائمة + حذف + روابط تعديل/شهادة)
 */
export default function Products() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirm, setConfirm] = useState(null);

  const load = () => { setLoading(true); sellerService.products().then((r) => setProducts(r.data.products)).finally(() => setLoading(false)); };
  useEffect(() => { load(); }, []);

  const doDelete = async () => { await sellerService.deleteProduct(confirm._id); setConfirm(null); load(); };

  return (
    <SellerLayout title="المنتجات" actions={<button onClick={() => navigate("/seller/products/new")} className="btn-primary !py-2"><FaPlus /> منتج جديد</button>}>
      {loading ? (
        <div className="space-y-3">{Array.from({length:3}).map((_,i)=><div key={i} className="card h-24 animate-pulse bg-sand/50" />)}</div>
      ) : products.length === 0 ? (
        <div className="card text-center py-16"><div className="text-6xl mb-4">📦</div><p className="text-lg font-bold text-charcoal">لا توجد منتجات بعد</p><p className="text-charcoal-light mb-4">أضف أول منتج تراثي لمتجرك.</p><button onClick={() => navigate("/seller/products/new")} className="btn-primary"><FaPlus /> إضافة منتج</button></div>
      ) : (
        <div className="space-y-3">
          {products.map((p) => (
            <div key={p._id} className="card !p-3 flex items-center gap-3 flex-wrap">
              <span className="w-16 h-16 rounded-xl bg-sand flex items-center justify-center text-3xl shrink-0">{p.emoji}</span>
              <div className="flex-1 min-w-[150px]">
                <div className="flex items-center gap-2 flex-wrap"><h3 className="font-bold text-charcoal">{p.name}</h3>{p.certificateId && <span className="text-[11px] bg-deepgreen/10 text-deepgreen rounded-full px-2 py-0.5">موثّق QR</span>}</div>
                <p className="text-xs text-charcoal-light">{p.category} · SKU: {p.sku || "—"}</p>
                <div className="flex items-center gap-3 mt-1"><StarRating value={p.rating} size="sm" showNumber /><span className="text-xs text-charcoal-light">بيع {p.salesCount}×</span></div>
              </div>
              <div className="text-center px-3"><p className="font-extrabold text-terracotta">{p.discountPrice || p.price} ج.م</p><p className={`text-xs font-semibold ${p.stock <= p.lowStockThreshold ? "text-danger" : "text-charcoal-light"}`}>مخزون: {p.stock}</p></div>
              <div className="flex gap-2">
                <button onClick={() => navigate(`/seller/products/${p._id}/edit`)} className="w-10 h-10 rounded-xl bg-trustblue/10 text-trustblue flex items-center justify-center" title="تعديل"><FaPenToSquare /></button>
                <button onClick={() => navigate(`/seller/certificates?product=${p._id}`)} className="w-10 h-10 rounded-xl bg-deepgreen/10 text-deepgreen flex items-center justify-center" title="شهادة QR"><FaQrcode /></button>
                <button onClick={() => setConfirm(p)} className="w-10 h-10 rounded-xl bg-danger/10 text-danger flex items-center justify-center" title="حذف"><FaTrashCan /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {confirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"><div className="absolute inset-0 bg-black/40" onClick={() => setConfirm(null)} /><div className="relative card max-w-sm w-full text-center"><div className="text-5xl mb-3">🗑️</div><p className="font-bold text-charcoal">حذف "{confirm.name}"؟</p><p className="text-sm text-charcoal-light mt-1">لا يمكن التراجع عن هذا الإجراء.</p><div className="flex gap-2 mt-5"><button onClick={() => setConfirm(null)} className="btn-ghost border border-sand-dark flex-1">إلغاء</button><button onClick={doDelete} className="btn flex-1 bg-danger text-white">حذف</button></div></div></div>
      )}
    </SellerLayout>
  );
}
