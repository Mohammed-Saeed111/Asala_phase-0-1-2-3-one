import { useState } from "react";
import { FaCloudArrowUp, FaCircleCheck } from "react-icons/fa6";
import { authService, assetUrl } from "../services/api.js";

/**
 * DocUpload — رفع مستند التوثيق (بطاقة/رخصة) فعليًا للباك إند
 */
export default function DocUpload({ docType = "id", label = "ارفع المستند", onDone }) {
  const [uploading, setUploading] = useState(false);
  const [done, setDone] = useState(null);
  const [error, setError] = useState("");

  const upload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true); setError("");
    try {
      const fd = new FormData(); fd.append("document", file); fd.append("docType", docType);
      const { data } = await authService.uploadVerificationDoc(fd);
      setDone(data.url); onDone && onDone(data);
    } catch (err) { setError(err.response?.data?.message || "تعذّر رفع الملف"); }
    finally { setUploading(false); }
  };

  return (
    <div>
      {done ? (
        <div className="rounded-xl2 border-2 border-success/40 bg-success/5 p-4 flex items-center gap-3">
          <FaCircleCheck className="text-success text-2xl shrink-0" />
          <div className="flex-1"><p className="font-semibold text-charcoal">تم رفع المستند بنجاح ✅</p><p className="text-xs text-charcoal-light">جارٍ المراجعة من فريق أصالة هب.</p></div>
          {/\.(jpg|jpeg|png|webp)$/i.test(done) && <img src={assetUrl(done)} alt="" className="w-14 h-14 rounded-lg object-cover border border-sand-dark" />}
        </div>
      ) : (
        <label className="border-2 border-dashed border-sand-dark rounded-xl2 p-6 text-center text-charcoal-light block cursor-pointer hover:border-terracotta transition">
          <FaCloudArrowUp className="text-3xl mx-auto mb-2 text-terracotta" />
          <p className="text-sm font-semibold">{uploading ? "جارٍ الرفع..." : label}</p>
          <p className="text-xs mt-1">صور (JPG/PNG) أو PDF — حتى 8 ميجا</p>
          <input type="file" accept="image/*,application/pdf" className="hidden" onChange={upload} disabled={uploading} />
        </label>
      )}
      {error && <p className="text-danger text-sm mt-2">{error}</p>}
    </div>
  );
}
