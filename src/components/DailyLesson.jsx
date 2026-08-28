import { useState } from "react";
import { Check, ChevronDown, Volume2 } from "lucide-react";
import ShadowingPractice from "./ShadowingPractice";

export default function DailyLesson({ lesson, day, response, savedScore, onSave, onSaveScore }) {
  const [open, setOpen] = useState(day === 1);
  const [draft, setDraft] = useState(response || "");

  const readWord = (word) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-US";
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
      <button type="button" onClick={() => setOpen((current) => !current)} className="flex w-full items-center gap-3 p-3 text-left sm:gap-4 sm:p-5">
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold sm:h-10 sm:w-10 sm:text-sm ${open ? "bg-emerald-600 text-white" : "bg-emerald-50 text-emerald-700"}`}>D{day}</span>
        <span className="min-w-0 flex-1">
          <span className="block text-base font-bold text-slate-900">{lesson.title}</span>
          <span className="mt-1 block line-clamp-2 text-xs leading-5 text-slate-500 sm:text-sm">{lesson.goal}</span>
        </span>
        <ChevronDown size={18} className={`shrink-0 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="grid gap-4 border-t border-slate-100 p-3 sm:gap-5 sm:p-5 lg:grid-cols-[1fr_1fr]">
          <ShadowingPractice lesson={lesson} day={day} savedScore={savedScore} onSaveScore={onSaveScore} />
          <div className="flex flex-col">
            <div className="rounded-2xl bg-sky-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-sky-700">Từ vựng hôm nay</p>
              <div className="mt-3 space-y-2">
                {lesson.vocabulary?.map(([word, ipa, meaning]) => (
                  <div key={word} className="flex items-center gap-3 rounded-xl bg-white p-3">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-black text-slate-800">{word}</p>
                      <p className="font-mono text-xs text-sky-700">{ipa} · {meaning}</p>
                    </div>
                    <button type="button" title={`Nghe từ ${word}`} onClick={() => readWord(word)} className="rounded-lg bg-sky-100 p-2 text-sky-700 hover:bg-sky-200"><Volume2 size={15} /></button>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700">3 cấu trúc bắt buộc ghi lại</p>
              <ol className="mt-3 space-y-2">
                {lesson.phrases.map((phrase) => (
                  <li key={phrase} className="flex gap-2 text-sm leading-6 text-slate-700">
                    <Check size={16} className="mt-1 shrink-0 text-amber-600" />
                    {phrase}
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-5 rounded-2xl bg-amber-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700">Bài tập nộp cho cô giáo AI</p>
              <p className="mt-2 text-sm font-semibold leading-6 text-amber-950">{lesson.homework}</p>
              <textarea value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Viết câu trả lời hoặc dán nội dung bạn đã ghi âm..." className="mt-3 min-h-28 w-full resize-y rounded-xl border border-amber-200 bg-white p-3 text-sm leading-6 outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-400/10" />
              <button type="button" onClick={() => onSave(draft)} className="mt-3 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-amber-950 hover:bg-amber-400">Lưu bài nộp Day {day}</button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
