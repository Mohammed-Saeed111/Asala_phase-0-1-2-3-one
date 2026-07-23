import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import { useAuth, applyA11y } from "../context/AuthContext.jsx";
export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setError(""); setLoading(true);
    try {
      const data = await login(form);
      if (data.accessibility) applyA11y(data.accessibility);
      if (data.role === "seller" || data.role === "provider") {
        if (data.verificationStatus === "rejected") return navigate("/rejected");
        if (data.verificationStatus === "pending") return navigate(data.role === "seller" ? "/seller-pending" : "/provider-pending");
        return navigate(data.role === "provider" ? "/provider" : "/seller");
      }
      navigate("/shop");
    } catch (err) { setError(err.response?.data?.message || "فشل تسجيل الدخول"); }
    finally { setLoading(false); }
  };
  return (
    <AuthLayout title="مرحبًا بعودتك 👋" subtitle="سجّل دخولك لمتابعة رحلتك في أصالة هب." footer={<span>ليس لديك حساب؟ <Link to="/role" className="text-trustblue font-semibold hover:underline">أنشئ حسابًا</Link></span>}>
      <form onSubmit={submit} className="space-y-4">
        {error && <div className="rounded-xl bg-danger/10 border border-danger/30 text-danger text-sm px-4 py-3">{error}</div>}
        <div><label className="field-label">البريد الإلكتروني</label><input type="email" name="email" value={form.email} onChange={change} className="field-input" placeholder="name@example.com" required /></div>
        <div><div className="flex items-center justify-between"><label className="field-label">كلمة المرور</label><Link to="/forgot-password" className="text-xs text-trustblue hover:underline">نسيت كلمة المرور؟</Link></div><input type="password" name="password" value={form.password} onChange={change} className="field-input" placeholder="••••••••" required /></div>
        <button type="submit" disabled={loading} className="btn-primary w-full">{loading ? "جارٍ الدخول..." : "تسجيل الدخول"}</button>
      </form>
      <div className="my-6 flex items-center gap-3 text-charcoal-light text-sm"><span className="flex-1 h-px bg-sand-dark" /> أو الدخول عبر <span className="flex-1 h-px bg-sand-dark" /></div>
      <div className="grid grid-cols-2 gap-3"><button className="btn-ghost border border-sand-dark bg-white"><span className="text-lg">G</span> جوجل</button><button className="btn-ghost border border-sand-dark bg-white"><span className="text-lg text-trustblue">f</span> فيسبوك</button></div>
    </AuthLayout>
  );
}
