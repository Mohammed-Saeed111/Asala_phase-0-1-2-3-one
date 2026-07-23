import { useEffect, useState } from "react";
import { FaFloppyDisk, FaStore, FaCloudArrowUp } from "react-icons/fa6";
import SellerLayout from "../../components/SellerLayout.jsx";
import { sellerService, assetUrl } from "../../services/api.js";

const EMOJIS = ["🏺","🫖","🧶","🪔","🧀","🍯","🎁","🛍️"];
const COLORS = ["#c0573e", "#2F6E4F", "#1B6CA8", "#454746", "#E08A2B"];

export default function StoreSettings() {
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => { sellerService.store().then((r) => setStore(r.data)).finally(() => setLoading(false)); }, []);
  const change = (e) => setStore({ ...store, [e.target.name]: e.target.value });

  const save = async () => { setSaving(true); setMsg(""); try { await sellerService.updateStore(store); setMsg("تم حفظ إعدادات المتجر ✅"); } finally { setSaving(false); setTimeout(() => setMsg(""), 3000); } };

  // رفع شعار/بنر فعلي
  const uploadMedia = async (kind, file) => {
    if (!file) return;
    setUploading(kind);
    try {
      const fd = new FormData(); fd.append(kind, file);
      const { data } = await sellerService.uploadStoreMedia(fd);
      setStore((s) => ({ ...s, logoUrl: data.logoUrl ?? s.logoUrl, bannerUrl: data.bannerUrl ?? s.bannerUrl }));
    } finally { setUploading(""); }
  };

  if (loading) return <SellerLayout title="إعدادات المتجر"><div className="card h-96 animate-pulse bg-sand/50" /></SellerLayout>;

  return (
    <SellerLayout title="إعدادات المتجر">
      {msg && <div className="mb-4 rounded-xl bg-success/10 border border-success/30 text-success text-sm px-4 py-3">{msg}</div>}
      <div className="max-w-2xl space-y-5">
        {/* معاينة البنر */}
        <div className="card !p-0 overflow-hidden">
          <div className="h-28 flex items-center px-6 gap-4 relative" style={store.bannerUrl ? { backgroundImage: `url(${assetUrl(store.bannerUrl)})`, backgroundSize: "cover", backgroundPosition: "center" } : { background: `linear-gradient(135deg, ${store.bannerColor}, #454746)` }}>
            <span className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-4xl overflow-hidden">{store.logoUrl ? <img src={assetUrl(store.logoUrl)} alt="" className="w-full h-full object-cover" /> : store.logoEmoji}</span>
            <div className="text-white drop-shadow"><p className="text-xl font-extrabold">{store.name}</p><p className="text-white/90 text-sm">{store.tagline}</p></div>
          </div>
        </div>

        {/* رفع الشعار والبنر */}
        <div className="card grid sm:grid-cols-2 gap-4">
          <label className="border-2 border-dashed border-sand-dark rounded-xl2 p-4 text-center cursor-pointer hover:border-terracotta transition">
            <FaCloudArrowUp className="text-2xl mx-auto mb-1 text-terracotta" />
            <p className="text-sm font-semibold text-charcoal">{uploading === "logo" ? "جارٍ الرفع..." : "شعار المتجر"}</p>
            <input type="file" accept="image/*" className="hidden" onChange={(e) => uploadMedia("logo", e.target.files?.[0])} />
          </label>
          <label className="border-2 border-dashed border-sand-dark rounded-xl2 p-4 text-center cursor-pointer hover:border-terracotta transition">
            <FaCloudArrowUp className="text-2xl mx-auto mb-1 text-terracotta" />
            <p className="text-sm font-semibold text-charcoal">{uploading === "banner" ? "جارٍ الرفع..." : "بنر المتجر"}</p>
            <input type="file" accept="image/*" className="hidden" onChange={(e) => uploadMedia("banner", e.target.files?.[0])} />
          </label>
        </div>

        <div className="card space-y-4">
          <h3 className="font-bold text-charcoal flex items-center gap-2"><FaStore /> هوية المتجر</h3>
          <div><label className="field-label">اسم المتجر</label><input name="name" value={store.name} onChange={change} className="field-input" /></div>
          <div><label className="field-label">الشعار المختصر (Tagline)</label><input name="tagline" value={store.tagline} onChange={change} className="field-input" placeholder="تراث مصري أصيل" /></div>
          <div><label className="field-label">نبذة عن المتجر</label><textarea name="bio" value={store.bio} onChange={change} rows={3} className="field-input" /></div>
          <div><label className="field-label">المحافظة</label><input name="governorate" value={store.governorate} onChange={change} className="field-input" /></div>
          <div><label className="field-label">رمز بديل للشعار</label><div className="flex flex-wrap gap-2">{EMOJIS.map((e) => <button type="button" key={e} onClick={() => setStore({ ...store, logoEmoji: e })} className={`w-11 h-11 rounded-xl text-2xl flex items-center justify-center ${store.logoEmoji === e ? "bg-terracotta-50 ring-2 ring-terracotta" : "bg-sand"}`}>{e}</button>)}</div></div>
          <div><label className="field-label">لون البنر (بديل)</label><div className="flex gap-2">{COLORS.map((c) => <button type="button" key={c} onClick={() => setStore({ ...store, bannerColor: c })} className={`w-11 h-11 rounded-xl ${store.bannerColor === c ? "ring-2 ring-offset-2 ring-charcoal" : ""}`} style={{ backgroundColor: c }} />)}</div></div>
        </div>

        <button onClick={save} disabled={saving} className="btn-primary"><FaFloppyDisk /> {saving ? "جارٍ الحفظ..." : "حفظ الإعدادات"}</button>
      </div>
    </SellerLayout>
  );
}
