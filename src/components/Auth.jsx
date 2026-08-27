import { useState } from "react";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { ArrowRight, Chrome, LockKeyhole, Mail, Sparkles } from "lucide-react";
import { auth, firebaseConfigured, googleProvider } from "../firebase";

export default function Auth() {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (!auth) return setError("Bạn cần thêm biến môi trường Firebase để bật đăng nhập.");
    setLoading(true);
    setError("");
    try {
      if (mode === "login") await signInWithEmailAndPassword(auth, email, password);
      else await createUserWithEmailAndPassword(auth, email, password);
    } catch (authError) {
      setError(authError.code === "auth/invalid-credential" ? "Email hoặc mật khẩu chưa chính xác." : "Không thể xác thực. Vui lòng kiểm tra lại thông tin.");
    } finally {
      setLoading(false);
    }
  };

  const signInGoogle = async () => {
    if (!auth) return setError("Bạn cần thêm biến môi trường Firebase để bật đăng nhập.");
    setLoading(true);
    setError("");
    try { await signInWithPopup(auth, googleProvider); } catch { setError("Đăng nhập Google chưa hoàn tất."); } finally { setLoading(false); }
  };

  return <main className="flex min-h-screen items-center justify-center bg-[#f4f7f5] px-4 py-8 font-[Quicksand,sans-serif]"><div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-emerald-950/10 lg:grid-cols-[0.9fr_1.1fr]"><section className="relative overflow-hidden bg-emerald-950 p-8 text-white sm:p-12"><div className="absolute -bottom-16 -right-12 h-48 w-48 rounded-full border-[28px] border-emerald-800/70" /><div className="relative z-10 flex h-full flex-col justify-between"><div><div className="flex items-center gap-2 text-emerald-300"><Sparkles size={18} /><span className="text-sm font-bold uppercase tracking-[0.18em]">PersonHub</span></div><h1 className="mt-14 max-w-sm text-4xl font-bold leading-tight sm:text-5xl">Mỗi ngày một bước tiến.</h1><p className="mt-5 max-w-sm leading-7 text-emerald-100/75">Không gian tập trung để bạn xây thói quen tốt và chinh phục tiếng Anh công sở trong 6 tháng.</p></div><p className="mt-16 text-sm font-semibold text-emerald-200/60">Dữ liệu của bạn được đồng bộ riêng tư.</p></div></section><section className="p-6 sm:p-12"><div className="mx-auto max-w-md"><div className="mb-8"><p className="text-sm font-bold text-emerald-600">Bắt đầu hành trình</p><h2 className="mt-2 text-3xl font-bold text-slate-900">{mode === "login" ? "Chào mừng trở lại" : "Tạo tài khoản mới"}</h2><p className="mt-2 text-sm text-slate-500">{firebaseConfigured ? "Lưu tiến độ của bạn trên mọi thiết bị." : "Chế độ demo cần cấu hình Firebase để đăng nhập."}</p></div><div className="mb-6 grid grid-cols-2 rounded-2xl bg-slate-100 p-1"><button type="button" onClick={() => setMode("login")} className={`rounded-xl px-4 py-2.5 text-sm font-bold ${mode === "login" ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500"}`}>Đăng nhập</button><button type="button" onClick={() => setMode("signup")} className={`rounded-xl px-4 py-2.5 text-sm font-bold ${mode === "signup" ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500"}`}>Đăng ký</button></div><button type="button" onClick={signInGoogle} disabled={loading} className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 disabled:opacity-50"><Chrome size={18} /> Tiếp tục với Google</button><div className="my-6 flex items-center gap-3 text-xs font-bold text-slate-400"><span className="h-px flex-1 bg-slate-200" /> HOẶC <span className="h-px flex-1 bg-slate-200" /></div><form onSubmit={submit} className="space-y-4"><label className="block"><span className="mb-2 block text-sm font-bold text-slate-700">Email</span><span className="relative block"><Mail className="absolute left-3 top-3.5 text-slate-400" size={17} /><input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="ban@example.com" className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" /></span></label><label className="block"><span className="mb-2 block text-sm font-bold text-slate-700">Mật khẩu</span><span className="relative block"><LockKeyhole className="absolute left-3 top-3.5 text-slate-400" size={17} /><input required minLength={6} type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Tối thiểu 6 ký tự" className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" /></span></label>{error && <p className="rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">{error}</p>}<button disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 disabled:opacity-50">{loading ? "Đang xử lý..." : mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}<ArrowRight size={17} /></button></form></div></section></div></main>;
}
