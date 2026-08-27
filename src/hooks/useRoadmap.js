import { useEffect, useMemo, useState } from "react";
import { doc, getDoc, onSnapshot, setDoc } from "firebase/firestore";
import { COURSE_WEEKS, TOTAL_WEEKS } from "../data/courseData";
import { db, firebaseConfigured } from "../firebase";

const LOCAL_KEY = "personhub-productivity-v2";
const defaultHabits = [
  { id: "english", label: "Học tiếng Anh 25 phút", icon: "📖", completed: false },
  { id: "water", label: "Uống đủ nước", icon: "💧", completed: false },
  { id: "move", label: "Vận động 15 phút", icon: "🏃", completed: false },
];
const defaultState = { completedTasks: [], habits: defaultHabits, habitDate: getDateKey(), todos: [], notes: {}, dailyResponses: {}, dailyScores: {}, streak: 0, xp: 0, lastActiveDate: null };

function getDateKey(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function loadLocalState() {
  try {
    const saved = JSON.parse(localStorage.getItem(LOCAL_KEY));
    if (!saved) return defaultState;
    const habits = saved.habitDate === getDateKey() && Array.isArray(saved.habits) ? saved.habits : defaultHabits;
    return { ...defaultState, ...saved, habits };
  } catch {
    return defaultState;
  }
}

function getYesterdayKey() {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return getDateKey(yesterday);
}

export function useRoadmap({ user }) {
  const [state, setState] = useState(loadLocalState);
  const [activeMonth, setActiveMonth] = useState(1);
  const [isSyncing, setIsSyncing] = useState(Boolean(user && firebaseConfigured));
  const [syncError, setSyncError] = useState("");

  useEffect(() => {
    if (!user || !firebaseConfigured || !db) {
      setState(loadLocalState());
      setIsSyncing(false);
      return undefined;
    }

    const userRef = doc(db, "users", user.uid, "productivity", "profile");
    let active = true;
    setIsSyncing(true);
    getDoc(userRef).then((snapshot) => {
      if (active && snapshot.exists()) setState((current) => ({ ...current, ...snapshot.data() }));
    }).catch(() => {
      if (active) setSyncError("Không thể tải dữ liệu từ Firebase. Ứng dụng vẫn chạy ở chế độ cục bộ.");
    });

    const unsubscribe = onSnapshot(userRef, (snapshot) => {
      if (active && snapshot.exists()) setState((current) => ({ ...current, ...snapshot.data() }));
      if (active) setIsSyncing(false);
    }, () => {
      if (active) {
        setSyncError("Không thể đồng bộ Firestore. Kiểm tra cấu hình Firebase và quyền truy cập.");
        setIsSyncing(false);
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [user]);

  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(state));
    if (!user || !firebaseConfigured || !db) return;
    const userRef = doc(db, "users", user.uid, "productivity", "profile");
    setDoc(userRef, state, { merge: true }).catch(() => setSyncError("Lưu dữ liệu thất bại, vui lòng kiểm tra kết nối."));
  }, [state, user]);

  const completedSet = useMemo(() => new Set(state.completedTasks), [state.completedTasks]);
  const progress = Math.round((state.completedTasks.length / TOTAL_WEEKS) * 100);
  const monthWeeks = COURSE_WEEKS.filter((week) => week.month === activeMonth);
  const monthProgress = Math.round((monthWeeks.filter((week) => completedSet.has(week.id)).length / 4) * 100);

  const toggleWeekTask = (weekId) => {
    setState((current) => {
      const completed = current.completedTasks.includes(weekId);
      if (completed) return { ...current, completedTasks: current.completedTasks.filter((id) => id !== weekId), xp: Math.max(0, current.xp - 50) };
      const today = getDateKey();
      const nextStreak = current.lastActiveDate === today ? current.streak : current.lastActiveDate === getYesterdayKey() ? current.streak + 1 : 1;
      return { ...current, completedTasks: [...current.completedTasks, weekId], xp: current.xp + 50, streak: nextStreak, lastActiveDate: today };
    });
  };

  const toggleHabit = (habitId) => {
    setState((current) => ({ ...current, habits: current.habits.map((habit) => habit.id === habitId ? { ...habit, completed: !habit.completed } : habit) }));
  };

  const addTodo = (title, priority) => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;
    setState((current) => ({ ...current, todos: [{ id: crypto.randomUUID(), title: trimmedTitle, priority, completed: false }, ...current.todos] }));
  };

  const toggleTodo = (todoId) => setState((current) => ({ ...current, todos: current.todos.map((todo) => todo.id === todoId ? { ...todo, completed: !todo.completed } : todo) }));
  const removeTodo = (todoId) => setState((current) => ({ ...current, todos: current.todos.filter((todo) => todo.id !== todoId) }));
  const updateNote = (weekId, note) => setState((current) => ({ ...current, notes: { ...current.notes, [weekId]: note } }));
  const updateDailyResponse = (weekId, day, response) => setState((current) => ({ ...current, dailyResponses: { ...current.dailyResponses, [`${weekId}-${day}`]: response } }));
  const saveDailyScore = (weekId, day, result) => setState((current) => ({ ...current, dailyScores: { ...current.dailyScores, [`${weekId}-${day}`]: result } }));
  const changeMonth = (month) => setActiveMonth(month);

  return { state, activeMonth, setActiveMonth: changeMonth, completedSet, progress, monthProgress, monthWeeks, isSyncing, syncError, toggleWeekTask, toggleHabit, addTodo, toggleTodo, removeTodo, updateNote, updateDailyResponse, saveDailyScore };
}
