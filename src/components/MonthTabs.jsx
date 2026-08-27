import { MONTHS } from "../data/courseData";

export default function MonthTabs({ activeMonth, onChange, completedSet }) {
  return <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Chọn tháng học">{MONTHS.map((month) => { const completed = Array.from(completedSet).filter((id) => Math.ceil(id / 4) === month.id).length; return <button key={month.id} type="button" role="tab" aria-selected={activeMonth === month.id} onClick={() => onChange(month.id)} className={`min-w-max rounded-2xl px-4 py-3 text-left transition-all ${activeMonth === month.id ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/20" : "bg-white text-slate-500 shadow-sm ring-1 ring-slate-200 hover:ring-emerald-300"}`}><span className="block text-xs font-bold opacity-70">{month.label}</span><span className="mt-1 block text-sm font-bold">{month.title}</span><span className="mt-1 block text-[11px] font-semibold opacity-70">{completed}/4 tuần</span></button>; })}</div>;
}
