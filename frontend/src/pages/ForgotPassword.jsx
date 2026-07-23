import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import { authService } from "../services/api.js";
export default function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [channel, setChannel] = useState("email");
  const [data, setData] = useState({ email: "", phone: "", code: "", newPassword: "", confirm: "" });
  const [msg, setMsg] = useState(""); const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
  const set = (k, v) => setData({ ...data, [k]: v });
  const requestCode = async (e) => { e.preventDefault(); setError(""); setMsg(""); setLoading(true); try { const res = await authService.forgotPassword({ email: data.email, phone: data.phone, channel }); setMsg(res.data.message + (res.data.devCode ? ` (رمز تجريبي: ${res.data.devCode})` : "")); setStep(2); } catch (err) { setError(err.response?.data?.message || "تعذّر إرسال الرمز"); } finally { setLoading(false); } };
  const verifyCode = async (e) => { e.preventDefault(); setError(""); setLoading(true); try { await authService.verifyCode({ email: data.email, code: data.code }); setStep(3); } catch (err) { setError(err.response?.data?.message || "الرمز غير صحيح"); } finally { setLoading(false); } };
  const reset = async (e) => { e.preventDefault(); setError(""); if (data.newPassword !== data.confirm) return setError("كلمتا المرور غير متطابقتين"); setLoading(true); try { await authService.resetPassword({ email: data.email, code: data.code, newPassword: data.newPassword }); navigate("/login"); } catch (err) { setError(err.response?.data?.message || "تعذّر تحديث كلمة المرور"); } finally { setLoading(false); } };
  const Stepper = () => (<div className="flex items-center justify-center gap-2 mb-6">{[1, 2, 3].map((s) => (<div key={s} className="flex items-center gap-2"><div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= s ? "bg-terracotta text-white" : "bg-sand text-charcoal-light"}`}>{s}</div>{s < 3 && <div className={`w-8 h-1 rounded ${step > s ? "bg-terracotta" : "bg-sand"}`} />}</div>))}</div>);
  return (
    <AuthLayout title="استعادة كلمة المرور" subtitle={["", "أدخل بياناتك لإرسال رمز التحقق.", "أدخل الرمز الذي وصلك.", "اختر كلمة مرور جديدة."][step]} footer={<Link to="/login" className="text-trustblue font-semibold hover:underline">العودة لتسجيل الدخول</Link>}>
      <Stepper />
      {error && <div className="mb-4 rounded-xl bg-danger/10 border border-danger/30 text-danger text-sm px-4 py-3">{error}</div>}
      {msg && <div className="mb-4 rounded-xl bg-success/10 border border-success/30 text-success text-sm px-4 py-3">{msg}</div>}
      {step === 1 && (<form onSubmit={requestCode} className="space-y-4"><div className="flex gap-2 rounded-xl bg-sand p-1">{[["email", "📧 البريد"], ["phone", "📱 الهاتف"]].map(([k, l]) => <button type="button" key={k} onClick={() => setChannel(k)} className={`flex-1 rounded-lg py-2 text-sm font-semibold transition ${channel === k ? "bg-white shadow-sm text-charcoal" : "text-charcoal-light"}`}>{l}</button>)}</div>{channel === "email" ? <div><label className="field-label">البريد الإلكتروني</label><input type="email" className="field-input" placeholder="name@example.com" value={data.email} onChange={(e) => set("email", e.target.value)} required /></div> : <div><label className="field-label">رقم الهاتف</label><input className="field-input" placeholder="01xxxxxxxxx" value={data.phone} onChange={(e) => set("phone", e.target.value)} required /></div>}<button disabled={loading} className="btn-primary w-full">{loading ? "جارٍ الإرسال..." : "إرسال رمز التحقق"}</button></form>)}
      {step === 2 && (<form onSubmit={verifyCode} className="space-y-4"><div><label className="field-label">رمز التحقق (6 أرقام)</label><input className="field-input text-center tracking-[0.5em] text-xl" maxLength={6} placeholder="______" value={data.code} onChange={(e) => set("code", e.target.value)} required /></div><button disabled={loading} className="btn-primary w-full">{loading ? "جارٍ التحقق..." : "تحقق من الرمز"}</button><button type="button" onClick={() => setStep(1)} className="btn-ghost w-full">إعادة الإرسال</button></form>)}
      {step === 3 && (<form onSubmit={reset} className="space-y-4"><div><label className="field-label">كلمة المرور الجديدة</label><input type="password" className="field-input" placeholder="••••••••" value={data.newPassword} onChange={(e) => set("newPassword", e.target.value)} required /></div><div><label className="field-label">تأكيد كلمة المرور</label><input type="password" className="field-input" placeholder="••••••••" value={data.confirm} onChange={(e) => set("confirm", e.target.value)} required /></div><button disabled={loading} className="btn-primary w-full">{loading ? "جارٍ الحفظ..." : "تحديث كلمة المرور"}</button></form>)}
    </AuthLayout>
  );
}
