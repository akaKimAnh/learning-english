import { useEffect, useState } from "react";
import ReactPlayer from "react-player";
import {
  ArrowLeft,
  BarChart3,
  Check,
  CheckCircle2,
  Clock3,
  ChevronDown,
  ExternalLink,
  LayoutDashboard,
  ListChecks,
  Map,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Save,
  Square,
  Video,
  Volume2,
} from "lucide-react";
import HabitTracker from "./components/HabitTracker";
import Header from "./components/Header";
import MonthTabs from "./components/MonthTabs";
import WeekCard from "./components/WeekCard";
import { MONTHS } from "./data/courseData";
import { createDailyLessons } from "./domain/lessonPlans";
import { scoreSpeaking } from "./domain/speakingScoring";
import { useRoadmap } from "./hooks/useRoadmap";

function Pomodoro() {
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState("Tập trung");

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(
      () =>
        setSeconds((current) => {
          if (current <= 1) {
            setRunning(false);
            const audioContext = new window.AudioContext();
            const oscillator = audioContext.createOscillator();
            oscillator.connect(audioContext.destination);
            oscillator.frequency.value = 660;
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.25);
            return mode === "Tập trung" ? 5 * 60 : 25 * 60;
          }
          return current - 1;
        }),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [running, mode]);

  const reset = () => {
    setRunning(false);
    setSeconds(mode === "Tập trung" ? 25 * 60 : 5 * 60);
  };
  const switchMode = (nextMode) => {
    setMode(nextMode);
    setRunning(false);
    setSeconds(nextMode === "Tập trung" ? 25 * 60 : 5 * 60);
  };
  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const remainingSeconds = String(seconds % 60).padStart(2, "0");

  return (
    <section className="rounded-[1.75rem] bg-emerald-600 p-5 text-white shadow-lg shadow-emerald-600/15">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-100">
            Tập trung sâu
          </p>
          <h2 className="mt-1 text-lg font-bold">Pomodoro</h2>
        </div>
        <Clock3 size={22} className="text-emerald-200" />
      </div>
      <div className="my-6 text-center text-5xl font-bold tracking-wider">
        {minutes}:{remainingSeconds}
      </div>
      <div className="mb-4 grid grid-cols-2 gap-2 rounded-xl bg-emerald-700/50 p-1">
        <button
          type="button"
          onClick={() => switchMode("Tập trung")}
          className={`rounded-lg py-2 text-xs font-bold ${mode === "Tập trung" ? "bg-white text-emerald-700" : "text-emerald-100"}`}
        >
          Tập trung
        </button>
        <button
          type="button"
          onClick={() => switchMode("Nghỉ ngắn")}
          className={`rounded-lg py-2 text-xs font-bold ${mode === "Nghỉ ngắn" ? "bg-white text-emerald-700" : "text-emerald-100"}`}
        >
          Nghỉ ngắn
        </button>
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setRunning((current) => !current)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-emerald-700"
        >
          {running ? <Pause size={17} /> : <Play size={17} />}
          {running ? "Tạm dừng" : "Bắt đầu"}
        </button>
        <button
          type="button"
          title="Đặt lại bộ đếm"
          onClick={reset}
          className="rounded-xl bg-emerald-700 px-4 text-emerald-100"
        >
          <RotateCcw size={17} />
        </button>
      </div>
    </section>
  );
}

const navigation = [
  { id: "overview", label: "Tổng quan", icon: LayoutDashboard },
  { id: "roadmap", label: "Lộ trình", icon: Map },
  { id: "habits", label: "Thói quen", icon: ListChecks },
  { id: "focus", label: "Tập trung", icon: Clock3 },
];

const learningPhases = [
  {
    level: "Phủ cấp 1",
    months: "Tháng 1 & 2",
    title: "Chuẩn hóa phát âm & phản xạ cơ bản",
    detail:
      "Làm chắc IPA, từ vựng văn phòng, mẫu câu lịch sự và email công việc.",
    color: "bg-emerald-50 text-emerald-800",
  },
  {
    level: "Phủ cấp 2",
    months: "Tháng 3 & 4",
    title: "Tiếng Anh công sở & chuyên ngành IT",
    detail:
      "Tự tin small talk, họp hành, báo cáo và đọc tài liệu chuyên ngành.",
    color: "bg-sky-50 text-sky-800",
  },
  {
    level: "Phủ cấp 3",
    months: "Tháng 5 & 6",
    title: "Trôi chảy, tranh luận & tư duy bằng tiếng Anh",
    detail:
      "Luyện phỏng vấn, thuyết trình và xử lý các tình huống doanh nghiệp.",
    color: "bg-amber-50 text-amber-800",
  },
];

const dailyRoutine = [
  {
    time: "Buổi sáng / trưa",
    duration: "15 phút",
    title: "Passive Input · Nghe thụ động",
    tasks: [
      "Nghe một video bài học khi chuẩn bị hoặc di chuyển.",
      "Ghi lại 3 từ hoặc mẫu câu nghe được.",
    ],
  },
  {
    time: "Buổi tối",
    duration: "20-30 phút",
    title: "Active Practice · Luyện nói chủ động",
    tasks: [
      "Đọc to mẫu câu và bắt chước ngữ điệu.",
      "Hoàn thành nhiệm vụ tuần, ghi âm hoặc viết bài thực hành.",
    ],
  },
];

function BottomNavigation({ activeTab, onChange }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200/80 bg-white/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_30px_rgba(15,23,42,0.06)] backdrop-blur-md">
      <div className="mx-auto grid max-w-lg grid-cols-4 gap-1">
        {navigation.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-current={activeTab === id ? "page" : undefined}
            className={`flex flex-col items-center gap-1 rounded-xl px-2 py-2 text-[11px] font-bold transition ${activeTab === id ? "bg-emerald-50 text-emerald-700" : "text-slate-400 hover:bg-slate-50 hover:text-slate-600"}`}
          >
            <Icon size={20} strokeWidth={activeTab === id ? 2.5 : 2} />
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}

function Overview({ state, progress, monthWeeks, completedSet, onNavigate }) {
  const completedToday = state.habits.filter((habit) => habit.completed).length;
  return (
    <div className="space-y-5">
      <section className="rounded-[1.75rem] bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-bold text-emerald-600">
              Tóm tắt hôm nay
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Bạn đang đi đúng hướng.
            </h2>
          </div>
          <BarChart3 className="text-emerald-600" />
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Summary value={`${progress}%`} label="Lộ trình" />
          <Summary
            value={`${completedToday}/${state.habits.length}`}
            label="Thói quen"
          />
          <Summary
            value={state.todos.filter((todo) => !todo.completed).length}
            label="Việc còn lại"
          />
          <Summary value={state.xp} label="XP tích lũy" />
        </div>
      </section>
      <section className="rounded-[1.75rem] bg-emerald-50 p-5">
        <div className="flex items-center gap-2 text-sm font-bold text-emerald-800">
          <CheckCircle2 size={18} /> Bài học tiếp theo
        </div>
        <h3 className="mt-3 text-xl font-bold text-emerald-950">
          {monthWeeks.find((week) => !completedSet.has(week.id))?.title ||
            "Bạn đã hoàn thành tháng này"}
        </h3>
        <p className="mt-2 text-sm leading-6 text-emerald-900/70">
          Tiếp tục với một nhiệm vụ thực hành nhỏ để duy trì nhịp học hôm nay.
        </p>
        <button
          type="button"
          onClick={() => onNavigate("roadmap")}
          className="mt-4 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white"
        >
          Mở lộ trình
        </button>
      </section>
      <button
        type="button"
        onClick={() => onNavigate("habits")}
        className="w-full rounded-[1.75rem] bg-amber-100 p-5 text-left transition hover:bg-amber-200"
      >
        <p className="text-sm font-bold text-amber-800">Gợi ý nhẹ nhàng</p>
        <p className="mt-2 text-sm font-semibold leading-6 text-amber-950">
          Hoàn thành một thói quen trước khi bắt đầu nhiệm vụ mới.
        </p>
      </button>
    </div>
  );
}

function Summary({ value, label }) {
  return (
    <div className="rounded-2xl bg-slate-50 p-3">
      <p className="text-xl font-bold text-slate-900">{value}</p>
      <p className="mt-1 text-xs font-semibold text-slate-400">{label}</p>
    </div>
  );
}

function NativeSample({ lesson }) {
  const sample = `${lesson.phrases.join(" ")} I will use this skill confidently at work.`;
  const readSample = () => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(sample);
    utterance.lang = "en-US";
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };
  return <div className="mt-4 rounded-xl border border-sky-100 bg-sky-50 p-4"><p className="text-xs font-bold uppercase tracking-wider text-sky-700">Đoạn mẫu chuẩn Native</p><p className="mt-2 text-sm font-semibold leading-6 text-sky-950">{sample}</p><button type="button" onClick={readSample} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-sky-600 px-3 py-2 text-xs font-bold text-white hover:bg-sky-700"><Volume2 size={15} /> Nghe AI đọc mẫu</button></div>;
}

function SpeakingPractice({ lesson, day, savedScore, onSaveScore }) {
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [status, setStatus] = useState("");
  const startRecording = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { setStatus("Trình duyệt này chưa hỗ trợ nhận diện giọng nói. Bạn có thể nhập transcript thủ công."); return; }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onstart = () => { setRecording(true); setStatus("Đang nghe... Hãy nói tiếng Anh rõ ràng."); };
    recognition.onresult = (event) => setTranscript(Array.from(event.results).map((result) => result[0].transcript).join(" "));
    recognition.onerror = () => { setRecording(false); setStatus("Không đọc được giọng nói. Hãy kiểm tra quyền microphone hoặc nhập transcript thủ công."); };
    recognition.onend = () => setRecording(false);
    if (recording) recognition.stop(); else recognition.start();
    window.currentSpeechRecognition = recognition;
  };
  const submit = () => { if (!transcript.trim()) return setStatus("Hãy ghi âm hoặc nhập câu trả lời trước."); const result = scoreSpeaking(transcript, lesson); onSaveScore(day, { ...result, transcript, savedAt: new Date().toISOString() }); setStatus("Đã chấm điểm và lưu bài học vào LocalStorage."); };
  return <div className="mt-5 rounded-2xl border border-emerald-100 bg-emerald-50 p-4"><div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700"><Mic size={15} /> Luyện speaking với AI</div><p className="mt-2 text-sm leading-6 text-emerald-950">Bấm microphone, nói theo chủ đề rồi gửi transcript để nhận điểm tự động.</p><button type="button" onClick={startRecording} className={`mt-3 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold ${recording ? "bg-rose-600 text-white" : "bg-emerald-600 text-white"}`}>{recording ? <Square size={15} /> : <Mic size={15} />}{recording ? "Dừng ghi âm" : "Bắt đầu nói"}</button><textarea value={transcript} onChange={(event) => setTranscript(event.target.value)} placeholder="Transcript sẽ xuất hiện ở đây, hoặc bạn có thể tự nhập..." className="mt-3 min-h-24 w-full rounded-xl border border-emerald-200 bg-white p-3 text-sm leading-6 outline-none focus:border-emerald-500" /><button type="button" onClick={submit} className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-4 py-2.5 text-sm font-bold text-white"><Save size={15} /> Chấm điểm & lưu bài học</button>{status && <p className="mt-2 text-xs font-semibold text-emerald-800">{status}</p>}{savedScore && <ResultCard lesson={lesson} score={savedScore} />}</div>;
}

function ScorePart({ label, value }) {
  return <div className="rounded-lg bg-slate-50 p-2"><p className="text-base font-bold text-emerald-700">{value}</p><p className="mt-1 text-[10px] font-bold text-slate-400">{label}</p></div>;
}

function ResultCard({ lesson, score }) {
  return <div className="mt-4 rounded-2xl border border-emerald-200 bg-white p-4"><div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Khối kết quả</p><p className="mt-1 text-sm font-bold text-slate-700">Bài nói đã được phân tích</p></div><strong className="text-3xl font-bold text-emerald-700">{score.score}<span className="text-base text-slate-400">/100</span></strong></div><div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"><ScorePart label="Ngữ pháp" value={score.grammarScore} /><ScorePart label="Từ vựng" value={score.vocabularyScore} /><ScorePart label="Mẫu câu" value={score.structureScore} /><ScorePart label="Độ trôi chảy" value={score.fluencyScore} /></div><div className="mt-4"><p className="text-xs font-bold uppercase tracking-wider text-rose-700">Phân tích lỗi & đề xuất sửa</p><div className="mt-2 overflow-hidden rounded-xl border border-slate-200 text-xs"><div className="grid grid-cols-[1fr_1fr_1.2fr] bg-slate-100 font-bold text-slate-500"><span className="p-2">Original</span><span className="p-2">Correction</span><span className="p-2">Gợi ý</span></div>{score.grammarErrors.map((error) => <div key={`${error.original}-${error.correction}`} className="grid grid-cols-[1fr_1fr_1.2fr] border-t border-slate-200"><span className="p-2 text-rose-700">{error.original}</span><span className="p-2 font-bold text-emerald-700">{error.correction}</span><span className="p-2 text-slate-500">{error.reason}</span></div>)}</div></div><NativeSample lesson={lesson} /><p className="mt-3 text-xs leading-5 text-slate-500">{score.feedback} {score.wordCount} từ · {score.matchedKeywords} từ khóa được nhận diện.</p></div>;
}

function DailyLesson({ lesson, day, response, savedScore, onSave, onSaveScore }) {
  const [open, setOpen] = useState(day === 1);
  const [draft, setDraft] = useState(response || "");
  const videoUrl = lesson.videoUrl;
  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center gap-4 p-4 text-left sm:p-5"
      >
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${open ? "bg-emerald-600 text-white" : "bg-emerald-50 text-emerald-700"}`}
        >
          D{day}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-base font-bold text-slate-900">
            {lesson.title}
          </span>
          <span className="mt-1 block text-sm text-slate-500">
            {lesson.goal}
          </span>
        </span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="grid gap-5 border-t border-slate-100 p-4 sm:p-5 lg:grid-cols-[1fr_1fr]">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700">
              <Video size={15} /> Video đề xuất
            </div>
            <p className="mt-2 text-sm font-semibold leading-6 text-slate-700">
              Từ khóa YouTube chính xác:
            </p>
            <code className="mt-2 block rounded-xl bg-slate-900 p-3 text-xs leading-5 text-emerald-200">
              {lesson.keywords}
            </code>
            <div className="mt-4 aspect-video overflow-hidden rounded-xl bg-slate-950">
              <ReactPlayer src={videoUrl} controls width="100%" height="100%" />
            </div>
            <a
              href={`https://www.youtube.com/results?search_query=${encodeURIComponent(lesson.keywords)}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-emerald-700"
            >
              <ExternalLink size={14} /> Mở YouTube với từ khóa này
            </a>
          </div>
          <div className="flex flex-col">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                3 cấu trúc bắt buộc ghi lại
              </p>
              <ol className="mt-3 space-y-2">
                {lesson.phrases.map((phrase) => (
                  <li
                    key={phrase}
                    className="flex gap-2 text-sm leading-6 text-slate-700"
                  >
                    <Check size={16} className="mt-1 shrink-0 text-amber-600" />
                    {phrase}
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-5 rounded-2xl bg-amber-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Bài tập nộp cho cô giáo AI
              </p>
              <p className="mt-2 text-sm font-semibold leading-6 text-amber-950">
                {lesson.homework}
              </p>
              <textarea
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Viết câu trả lời hoặc dán nội dung bạn đã ghi âm..."
                className="mt-3 min-h-28 w-full resize-y rounded-xl border border-amber-200 bg-white p-3 text-sm leading-6 outline-none focus:border-amber-400 focus:ring-4 focus:ring-amber-400/10"
              />
              <button
                type="button"
                onClick={() => onSave(draft)}
                className="mt-3 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-amber-950 hover:bg-amber-400"
              >
                Lưu bài nộp Day {day}
              </button>
              <SpeakingPractice
                lesson={lesson}
                day={day}
                savedScore={savedScore}
                onSaveScore={onSaveScore}
              />
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

function LessonDetailView({
  week,
  checked,
  notes,
  responses,
  dailyScores,
  onBack,
  onToggle,
  onSaveNote,
  onSaveResponse,
  onSaveScore,
}) {
  const lessons = createDailyLessons(week);
  const [note, setNote] = useState(notes[week.id] || "");
  const [selectedDay, setSelectedDay] = useState(1);
  const scoredDays = lessons.filter((_, index) => dailyScores[`${week.id}-${index + 1}`]).length;
  const selectedLesson = lessons[selectedDay - 1];
  return (
    <div className="space-y-5">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-900"
      >
        <ArrowLeft size={17} /> Quay lại lộ trình
      </button>
      <header className="rounded-[1.75rem] bg-emerald-950 p-6 text-white shadow-lg sm:p-8">
        <p className="text-sm font-bold text-emerald-300">
          Phòng học riêng · Tuần {week.id}
        </p>
        <h1 className="mt-2 text-3xl font-bold">{week.title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-emerald-100/80">
          {week.objective} Mỗi ngày mở một thẻ để xem mục tiêu, video, mẫu câu
          bắt buộc và bài tập bạn cần gửi.
        </p>
      </header>
      <div className="rounded-2xl bg-slate-100 p-4 text-sm font-semibold text-slate-600">
        Bài học gồm 7 ngày. Bạn có thể mở từng ngày, xem video ngay trong trang
        và lưu câu trả lời để xem lại.
      </div>
      <div className="sticky top-2 z-20 rounded-2xl bg-white p-3 shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
        <div className="mb-2 flex items-center justify-between text-sm font-bold text-slate-700"><span>Tiến độ luyện tập tuần</span><span className="text-emerald-700">{scoredDays}/7 ngày đã chấm</span></div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${(scoredDays / 7) * 100}%` }} /></div>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">{lessons.map((_, index) => { const day = index + 1; const done = Boolean(dailyScores[`${week.id}-${day}`]); return <button key={day} type="button" onClick={() => setSelectedDay(day)} className={`relative flex h-10 min-w-10 items-center justify-center rounded-xl text-xs font-bold ${selectedDay === day ? "bg-emerald-600 text-white" : done ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>D{day}{done && <Check className="absolute -right-1 -top-1 rounded-full bg-white text-emerald-600" size={14} />}</button>; })}</div>
        <p className="mt-2 text-xs text-slate-400">Chọn Day để học. Mỗi bài nói được chấm theo 4 tiêu chí.</p>
      </div>
      <div className="space-y-3"><DailyLesson lesson={selectedLesson} day={selectedDay} response={responses[`${week.id}-${selectedDay}`]} savedScore={dailyScores[`${week.id}-${selectedDay}`]} onSave={(response) => onSaveResponse(week.id, selectedDay, response)} onSaveScore={(day, result) => onSaveScore(week.id, day, result)} /></div>
      <section className="rounded-[1.75rem] bg-yellow-50 p-5">
        <div className="flex items-center gap-2 text-sm font-bold text-yellow-800">
          <NotebookIcon /> Note tổng kết tuần
        </div>
        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          placeholder="Ghi lại điều quan trọng nhất của tuần này..."
          className="mt-3 min-h-32 w-full resize-y rounded-xl border border-yellow-200 bg-white p-3 text-sm leading-6 outline-none focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/10"
        />
        <button
          type="button"
          onClick={() => onSaveNote(week.id, note)}
          className="mt-3 rounded-xl bg-yellow-500 px-4 py-2.5 text-sm font-bold text-yellow-950 hover:bg-yellow-400"
        >
          Lưu note tổng kết
        </button>
      </section>
      <button
        type="button"
        onClick={() => onToggle(week.id)}
        className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold ${checked ? "bg-emerald-100 text-emerald-700" : "bg-emerald-600 text-white"}`}
      >
        <CheckCircle2 size={17} />
        {checked ? "Đã hoàn thành tuần này" : "Đánh dấu hoàn thành tuần này"}
      </button>
    </div>
  );
}

function NotebookIcon() {
  return <span aria-hidden="true">📝</span>;
}

function LearningPlan() {
  return (
    <div className="mb-6 space-y-4">
      <section>
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="text-sm font-bold text-emerald-600">Bản đồ 6 tháng</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Từ nền tảng đến tự tin
            </h2>
          </div>
          <span className="text-2xl">🧭</span>
        </div>
        <div className="grid gap-3 lg:grid-cols-3">
          {learningPhases.map((phase) => (
            <article
              key={phase.level}
              className={`rounded-2xl p-4 ${phase.color}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider opacity-70">
                  {phase.level}
                </span>
                <span className="text-xs font-bold opacity-70">
                  {phase.months}
                </span>
              </div>
              <h3 className="mt-3 text-base font-bold">{phase.title}</h3>
              <p className="mt-2 text-sm leading-6 opacity-80">
                {phase.detail}
              </p>
            </article>
          ))}
        </div>
      </section>
      <section className="rounded-[1.75rem] bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-emerald-600">
              To-do hàng ngày
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">
              Routine 30-45 phút
            </h2>
          </div>
          <span className="text-xl">📋</span>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {dailyRoutine.map((routine) => (
            <div key={routine.time} className="rounded-2xl bg-slate-50 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-800">
                  {routine.time}
                </span>
                <span className="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-emerald-700">
                  {routine.duration}
                </span>
              </div>
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                {routine.title}
              </p>
              <ul className="mt-3 space-y-2">
                {routine.tasks.map((task) => (
                  <li
                    key={task}
                    className="flex gap-2 text-sm leading-5 text-slate-600"
                  >
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function RoadmapView({
  activeMonth,
  setActiveMonth,
  completedSet,
  notes,
  monthWeeks,
  monthProgress,
  onToggle,
  onOpenWeek,
}) {
  const [showAll, setShowAll] = useState(false);
  const visibleWeeks = showAll ? monthWeeks : monthWeeks.slice(0, 2);
  const selectedMonth = MONTHS.find((month) => month.id === activeMonth);
  return (
    <div>
      <LearningPlan />
      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-emerald-600">Mini-App học tập</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">
            Chi tiết {selectedMonth.label}
          </h2>
        </div>
        <p className="text-sm font-bold text-slate-400">
          {monthProgress}% tháng này
        </p>
      </div>
      <MonthTabs
        activeMonth={activeMonth}
        onChange={setActiveMonth}
        completedSet={completedSet}
      />
      <div className="mt-5 space-y-4">
        {visibleWeeks.map((week) => (
          <WeekCard
            key={week.id}
            week={week}
            checked={completedSet.has(week.id)}
            onToggle={onToggle}
            onOpenWeek={onOpenWeek}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={() => setShowAll((current) => !current)}
        className="mt-4 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-emerald-700 hover:bg-emerald-50"
      >
        {showAll
          ? "Thu gọn bài học"
          : `Xem đủ 4 tuần của ${selectedMonth.label}`}
      </button>
    </div>
  );
}

function App() {
  const {
    state,
    activeMonth,
    setActiveMonth,
    completedSet,
    progress,
    monthProgress,
    monthWeeks,
    toggleWeekTask,
    toggleHabit,
    addTodo,
    toggleTodo,
    removeTodo,
    updateNote,
    updateDailyResponse,
    saveDailyScore,
  } = useRoadmap({ user: null });
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedWeek, setSelectedWeek] = useState(null);

  useEffect(() => {
    document.title = "Kim Anh | Quản lý bản thân";
  }, []);

  const content = selectedWeek ? (
    <LessonDetailView
      week={selectedWeek}
      checked={completedSet.has(selectedWeek.id)}
      notes={state.notes || {}}
      responses={state.dailyResponses || {}}
      dailyScores={state.dailyScores || {}}
      onBack={() => setSelectedWeek(null)}
      onToggle={toggleWeekTask}
      onSaveNote={updateNote}
      onSaveResponse={updateDailyResponse}
      onSaveScore={saveDailyScore}
    />
  ) : activeTab === "overview" ? (
    <Overview
      state={state}
      progress={progress}
      monthWeeks={monthWeeks}
      completedSet={completedSet}
      onNavigate={setActiveTab}
    />
  ) : activeTab === "roadmap" ? (
    <RoadmapView
      activeMonth={activeMonth}
      setActiveMonth={setActiveMonth}
      completedSet={completedSet}
      notes={state.notes || {}}
      monthWeeks={monthWeeks}
      monthProgress={monthProgress}
      onToggle={toggleWeekTask}
      onOpenWeek={(week) => setSelectedWeek(week)}
    />
  ) : activeTab === "habits" ? (
    <HabitTracker
      habits={state.habits}
      onToggle={toggleHabit}
      todos={state.todos}
      onAddTodo={addTodo}
      onToggleTodo={toggleTodo}
      onRemoveTodo={removeTodo}
    />
  ) : (
    <Pomodoro />
  );

  return (
    <main className="min-h-screen bg-[#f4f7f5] font-[Quicksand,sans-serif] text-slate-900">
      <div className="mx-auto w-full max-w-7xl px-4 pb-28 pt-5 sm:px-6 sm:pt-8 lg:px-8">
        <Header
          progress={progress}
          streak={state.streak}
          xp={state.xp}
          completedCount={state.completedTasks.length}
        />
        <section className="mx-auto mt-8 max-w-5xl">{content}</section>
        <footer className="py-8 text-center text-xs font-semibold text-slate-400">
          Dữ liệu được lưu trên thiết bị của Kim Anh
        </footer>
      </div>
      <BottomNavigation
        activeTab={activeTab}
        onChange={(tab) => {
          setSelectedWeek(null);
          setActiveTab(tab);
        }}
      />
    </main>
  );
}

export default App;
