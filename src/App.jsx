import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BarChart3,
  Check,
  CheckCircle2,
} from "lucide-react";
import HabitTracker from "./components/HabitTracker";
import BottomNavigation from "./components/BottomNavigation";
import DailyLesson from "./components/DailyLesson";
import Header from "./components/Header";
import MonthTabs from "./components/MonthTabs";
import Pomodoro from "./components/Pomodoro";
import WeekCard from "./components/WeekCard";
import { MONTHS } from "./data/courseData";
import { createDailyLessons } from "./domain/lessonPlans";
import { useRoadmap } from "./hooks/useRoadmap";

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
      <header className="rounded-[1.75rem] bg-[#17233f] p-4 text-white shadow-lg sm:p-8">
  <p className="text-xs font-bold text-[#ffb19e] sm:text-sm">
    Phòng học riêng · Tuần {week.id}
  </p>
  <h1 className="mt-2 text-2xl font-bold sm:text-3xl">{week.title}</h1>
  <p className="mt-2 max-w-2xl text-xs leading-5 text-[#d8e0f1] sm:mt-3 sm:text-sm sm:leading-6">
    {week.objective} Mỗi ngày mở một thẻ để luyện câu, học từ vựng, sửa
    phát âm và hoàn thành bài tập bạn cần gửi.
  </p>
</header>
      {/* Header hidden */}
      <div className="rounded-2xl bg-slate-100 p-3 text-xs font-semibold leading-5 text-slate-600 sm:p-4 sm:text-sm">
        Bài học gồm 7 ngày. Mỗi ngày có câu giao tiếp, IPA, mẹo nuốt âm và bài
        luyện nói để bạn thực hành rồi lưu kết quả.
      </div>
      <div className="sticky top-2 z-20 rounded-2xl bg-white p-2.5 shadow-lg shadow-slate-900/5 ring-1 ring-slate-200 sm:p-3">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs font-bold text-slate-700 sm:text-sm"><span>Tiến độ tuần</span><span className="text-emerald-700">{scoredDays}/7 ngày</span></div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${(scoredDays / 7) * 100}%` }} /></div>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">{lessons.map((_, index) => { const day = index + 1; const done = Boolean(dailyScores[`${week.id}-${day}`]); return <button key={day} type="button" onClick={() => setSelectedDay(day)} className={`relative flex h-10 min-w-10 items-center justify-center rounded-xl text-xs font-bold ${selectedDay === day ? "bg-emerald-600 text-white" : done ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>D{day}{done && <Check className="absolute -right-1 -top-1 rounded-full bg-white text-emerald-600" size={14} />}</button>; })}</div>
        <p className="mt-2 text-[11px] text-slate-400 sm:text-xs">Chọn Day để học và luyện nói.</p>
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
        {!selectedWeek && (
          <Header
            progress={progress}
            streak={state.streak}
            xp={state.xp}
            completedCount={state.completedTasks.length}
          />
        )}
        <section className={`mx-auto max-w-5xl ${selectedWeek ? "mt-2 sm:mt-4" : "mt-8"}`}>{content}</section>
        <footer className="py-8 text-center text-xs font-semibold text-slate-400">
          Học đều mỗi ngày, tiến bộ mỗi tuần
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
