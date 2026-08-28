import { useEffect, useState } from "react";
import { Clock3, Pause, Play, RotateCcw } from "lucide-react";

const FOCUS_MINUTES = 25;
const BREAK_MINUTES = 5;

export default function Pomodoro() {
  const [mode, setMode] = useState("Tập trung");
  const [seconds, setSeconds] = useState(FOCUS_MINUTES * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;

    const timer = window.setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          setRunning(false);
          return mode === "Tập trung" ? BREAK_MINUTES * 60 : FOCUS_MINUTES * 60;
        }
        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [mode, running]);

  const reset = () => {
    setRunning(false);
    setSeconds(mode === "Tập trung" ? FOCUS_MINUTES * 60 : BREAK_MINUTES * 60);
  };

  const changeMode = (nextMode) => {
    setMode(nextMode);
    setRunning(false);
    setSeconds(nextMode === "Tập trung" ? FOCUS_MINUTES * 60 : BREAK_MINUTES * 60);
  };

  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const remainingSeconds = String(seconds % 60).padStart(2, "0");

  return (
    <section className="rounded-[1.75rem] bg-emerald-600 p-5 text-white shadow-lg shadow-emerald-600/15">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-100">Tập trung sâu</p>
          <h2 className="mt-1 text-lg font-bold">Pomodoro</h2>
        </div>
        <Clock3 size={22} className="text-emerald-200" />
      </div>
      <div className="my-6 text-center text-5xl font-bold tracking-wider">{minutes}:{remainingSeconds}</div>
      <div className="mb-4 grid grid-cols-2 gap-2 rounded-xl bg-emerald-700/50 p-1">
        {["Tập trung", "Nghỉ ngắn"].map((option) => (
          <button key={option} type="button" onClick={() => changeMode(option)} className={`rounded-lg py-2 text-xs font-bold ${mode === option ? "bg-white text-emerald-700" : "text-emerald-100"}`}>
            {option}
          </button>
        ))}
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={() => setRunning((current) => !current)} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-emerald-700">
          {running ? <Pause size={17} /> : <Play size={17} />}
          {running ? "Tạm dừng" : "Bắt đầu"}
        </button>
        <button type="button" title="Đặt lại bộ đếm" onClick={reset} className="rounded-xl bg-emerald-700 px-4 text-emerald-100">
          <RotateCcw size={17} />
        </button>
      </div>
    </section>
  );
}
