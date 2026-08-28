import { Clock3, LayoutDashboard, ListChecks, Map } from "lucide-react";

const navigation = [
  { id: "overview", label: "Tổng quan", icon: LayoutDashboard },
  { id: "roadmap", label: "Lộ trình", icon: Map },
  { id: "habits", label: "Thói quen", icon: ListChecks },
  { id: "focus", label: "Tập trung", icon: Clock3 },
];

export default function BottomNavigation({ activeTab, onChange }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200/80 bg-white/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_30px_rgba(15,23,42,0.06)] backdrop-blur-md">
      <div className="mx-auto grid max-w-lg grid-cols-4 gap-1">
        {navigation.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" onClick={() => onChange(id)} aria-current={activeTab === id ? "page" : undefined} className={`flex flex-col items-center gap-1 rounded-xl px-2 py-2 text-[11px] font-bold transition ${activeTab === id ? "bg-emerald-50 text-emerald-700" : "text-slate-400 hover:bg-slate-50 hover:text-slate-600"}`}>
            <Icon size={20} strokeWidth={activeTab === id ? 2.5 : 2} />
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}
