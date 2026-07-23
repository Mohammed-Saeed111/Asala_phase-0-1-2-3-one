import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaCloudArrowUp, FaFloppyDisk, FaXmark } from "react-icons/fa6";
import SellerLayout from "../../components/SellerLayout.jsx";
import { sellerService, assetUrl } from "../../services/api.js";

const EMOJIS = ["🏺","🫖","🧶","🪔","🧀","🍯","🪡","🎁","🥘","🧺","🖼️","💍"];
const CATEGORIES = ["فخار","نحاسيات","سجاد وكليم","خيامية","أجبان ريفية","عسل ومربات","مأكولات بيتي","مجموعات هدايا"];

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editing = !!id;
  const [form, setForm] = useState({ type: "craft", name: "", nameEn: "", description: "", story: "", price: "", discountPrice: "", emoji: "🏺", category: "فخار", governorate: "", material: "", stock: "", weightKg: "0.5", isLimited: false, ingredients: "", expiryInfo: "", returnPolicy: "", images: [] });
  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editing) sellerService.products().then((r) => {
      const p = r.data.products.find((x) => x._id === id);
      if (p) setForm({ ...p, price: p.price, discountPrice: p.discountPrice || "", stock: p.stock, weightKg: p.weightKg, ingredients: (p.ingredients || []).join("، "), images: p.images || [] });
    }).finally(() => setLoading(false));
  }, [id]);

  const change = (e) => { const { name, value, type, checked } = e.target; setForm({ ...form, [name]: type === "checkbox" ? checked : value }); };
  const isFood = form.type === "food";

  // رفع الصور الحقيقي (multipart)
  const handleFiles = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploading(true); setError("");
    try {
      const fd = new FormData();
      files.forEach((f) => fd.append("images", f));
      const { data } = await sellerService.uploadPhotos(fd);
      setForm((f) => ({ ...f, images: [...(f.images || []), ...data.urls] }));
    } catch (err) { setError(err.response?.data?.message || "تعذّر رفع الصور"); }
    finally { setUploading(false); }
  };
  const removeImage = (url) => setForm((f) => ({ ...f, images: f.images.filter((u) => u !== url) }));

  const submit = async (e) => {
    e.preventDefault(); setError(""); setSaving(true);
    try {
      const payload = { ...form, price: Number(form.price), discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined, stock: Number(form.stock), weightKg: Number(form.weightKg), ingredients: isFood ? form.ingredients.split(/[،,]/).map((s) => s.trim()).filter(Boolean) : [] };
      if (editing) await sellerService.updateProduct(id, payload);
      else await sellerService.createProduct(payload);
      navigate("/seller/products");
    } catch (err) { setError(err.response?.data?.message || "تعذّر الحفظ"); }
    finally { setSaving(false); }
  };

  if (loading) return <SellerLayout title="تعديل منتج"><div className="card h-96 animate-pulse bg-sand/50" /></SellerLayout>;

  return (
    <SellerLayout title={editing ? "تعديل منتج" : "إضافة منتج جديد"}>
      <form onSubmit={submit} className="max-w-3xl space-y-5">
        {error && <div className="rounded-xl bg-danger/10 border border-danger/30 text-danger text-sm px-4 py-3">{error}</div>}

        <div className="card">
          <h3 className="font-bold text-charcoal mb-3">نوع المنتج</h3>
          <div className="grid grid-cols-3 gap-3">
            {[["craft","حرفة يدوية","🏺"],["food","مأكولات","🍯"],["gift_set","مجموعة هدايا","🎁"]].map(([v,l,e]) => (
              <button type="button" key={v} onClick={() => setForm({ ...form, type: v })} className={`rounded-xl2 border-2 p-3 text-center transition ${form.type === v ? "border-terracotta bg-terracotta-50" : "border-sand-dark bg-white"}`}><div className="text-2xl">{e}</div><p className="text-sm font-semibold text-charcoal mt-1">{l}</p></button>
            ))}
          </div>
        </div>

        {/* رفع الصور الحقيقي */}
        <div className="card">
          <h3 className="font-bold text-charcoal mb-3">صور المنتج (عالية الجودة)</h3>
          <label className="border-2 border-dashed border-sand-dark rounded-xl2 p-6 text-center text-charcoal-light block cursor-pointer hover:border-terracotta transition">
            <FaCloudArrowUp className="text-3xl mx-auto mb-2 text-terracotta" />
            <p className="text-sm">{uploading ? "جارٍ الرفع..." : "اضغط لاختيار صور (JPG/PNG/WebP) — حتى 6 صور"}</p>
            <input type="file" accept="image/*" multiple className="hidden" onChange={handleFiles} disabled={uploading} />
          </label>
          {form.images?.length > 0 && (
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-3">
              {form.images.map((u) => (
                <div key={u} className="relative aspect-square rounded-xl overflow-hidden border border-sand-dark group">
                  <img src={assetUrl(u)} alt="" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => removeImage(u)} className="absolute top-1 left-1 w-6 h-6 rounded-full bg-danger text-white flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition"><FaXmark /></button>
                </div>
              ))}
            </div>
          )}
          <p className="text-sm font-semibold text-charcoal mt-3 mb-2">رمز بديل (يظهر لو لا توجد صورة):</p>
          <div className="flex flex-wrap gap-2">{EMOJIS.map((e) => <button type="button" key={e} onClick={() => setForm({ ...form, emoji: e })} className={`w-11 h-11 rounded-xl text-2xl flex items-center justify-center transition ${form.emoji === e ? "bg-terracotta-50 ring-2 ring-terracotta" : "bg-sand"}`}>{e}</button>)}</div>
        </div>

        <div className="card space-y-4">
          <h3 className="font-bold text-charcoal">البيانات الأساسية</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="field-label">اسم المنتج (عربي)</label><input name="name" value={form.name} onChange={change} className="field-input" required /></div>
            <div><label className="field-label">الاسم (إنجليزي — للسياح)</label><input name="nameEn" value={form.nameEn} onChange={change} className="field-input" /></div>
          </div>
          <div><label className="field-label">الوصف</label><textarea name="description" value={form.description} onChange={change} rows={2} className="field-input" required /></div>
          {!isFood && <div><label className="field-label">📜 قصة المنتج</label><textarea name="story" value={form.story} onChange={change} rows={2} className="field-input" placeholder="احكِ قصة صناعة هذه القطعة..." /></div>}
          <div className="grid sm:grid-cols-3 gap-4">
            <div><label className="field-label">الفئة</label><select name="category" value={form.category} onChange={change} className="field-input">{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></div>
            <div><label className="field-label">المحافظة</label><input name="governorate" value={form.governorate} onChange={change} className="field-input" placeholder="أخميم" /></div>
            <div><label className="field-label">{isFood ? "المصدر" : "المادة الخام"}</label><input name="material" value={form.material} onChange={change} className="field-input" /></div>
          </div>
        </div>

        <div className="card space-y-4">
          <h3 className="font-bold text-charcoal">التسعير والمخزون</h3>
          <div className="grid sm:grid-cols-4 gap-4">
            <div><label className="field-label">السعر (ج.م)</label><input type="number" name="price" value={form.price} onChange={change} className="field-input" required /></div>
            <div><label className="field-label">سعر الخصم</label><input type="number" name="discountPrice" value={form.discountPrice} onChange={change} className="field-input" /></div>
            <div><label className="field-label">الكمية</label><input type="number" name="stock" value={form.stock} onChange={change} className="field-input" required /></div>
            <div><label className="field-label">الوزن (كجم)</label><input type="number" step="0.1" name="weightKg" value={form.weightKg} onChange={change} className="field-input" /></div>
          </div>
          <label className="flex items-center gap-2 text-sm font-semibold text-charcoal"><input type="checkbox" name="isLimited" checked={form.isLimited} onChange={change} className="w-4 h-4" /> قطعة فريدة / محدودة</label>
        </div>

        {isFood && (
          <div className="card space-y-4">
            <h3 className="font-bold text-charcoal">بيانات المأكولات</h3>
            <div><label className="field-label">المكونات (افصل بينها بفاصلة)</label><input name="ingredients" value={form.ingredients} onChange={change} className="field-input" placeholder="عسل، ملح طبيعي" /></div>
            <div className="grid sm:grid-cols-2 gap-4"><div><label className="field-label">معلومات الصلاحية</label><input name="expiryInfo" value={form.expiryInfo} onChange={change} className="field-input" /></div><div><label className="field-label">شروط الاسترجاع</label><input name="returnPolicy" value={form.returnPolicy} onChange={change} className="field-input" /></div></div>
          </div>
        )}

        <div className="flex gap-3"><button type="submit" disabled={saving} className="btn-primary flex-1"><FaFloppyDisk /> {saving ? "جارٍ الحفظ..." : editing ? "حفظ التعديلات" : "إضافة المنتج"}</button><button type="button" onClick={() => navigate("/seller/products")} className="btn-ghost border border-sand-dark">إلغاء</button></div>
      </form>
    </SellerLayout>
  );
}
