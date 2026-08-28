import { Flame, Sparkles, Target, Trophy } from "lucide-react";

export default function Header({ progress, streak, xp, completedCount }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Chào buổi sáng" : hour < 18 ? "Chào buổi chiều" : "Chào buổi tối";
  return <header className="relative overflow-hidden rounded-[2rem] bg-emerald-950 px-6 py-6 text-white shadow-xl shadow-emerald-950/10 sm:px-9 sm:py-8"><div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border-[28px] border-emerald-800/60" /><div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"><div><div className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-emerald-300"><Sparkles size={16} /> Kim Anh</div><h1 className="max-w-xl text-3xl font-bold tracking-tight sm:text-5xl">{greeting}, Kim Anh.</h1><p className="mt-4 max-w-xl text-sm leading-6 text-emerald-100/80 sm:text-base">Một tuần nhỏ được hoàn thành hôm nay sẽ tạo nên phiên bản tự tin hơn của bạn sau 6 tháng.</p></div><div className="flex flex-wrap items-center gap-2"><Stat icon={<Flame size={18} />} value={streak} label="Ngày liên tục" /><Stat icon={<Trophy size={18} />} value={xp} label="Điểm XP" /><Stat icon={<Target size={18} />} value={`${progress}%`} label={`${completedCount}/24 tuần`} /></div></div><div className="relative z-10 mt-8"><div className="mb-2 flex items-center justify-between text-xs font-bold text-emerald-100/70"><span>Tiến độ hành trình</span><span>{progress}%</span></div><div className="h-2 overflow-hidden rounded-full bg-emerald-900"><div className="h-full rounded-full bg-amber-300 transition-all duration-700" style={{ width: `${progress}%` }} /></div></div></header>;
}

function Stat({ icon, value, label }) {
  return <div className="min-w-[86px] rounded-2xl bg-white/10 px-3 py-2.5 text-center backdrop-blur-sm"><div className="text-lg text-amber-300">{icon}</div><div className="text-lg font-bold sm:text-xl">{value}</div><div className="truncate text-[10px] font-medium text-emerald-100/70 sm:text-xs">{label}</div></div>;
}
