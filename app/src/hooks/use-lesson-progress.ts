import { useMemo, useSyncExternalStore } from "react";

const STORAGE_KEY = "ev3-python-course-progress";
const listeners = new Set<() => void>();

function getSnapshot() {
  return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
}

function getServerSnapshot() {
  return "[]";
}

function subscribe(listener: () => void) {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };

  listeners.add(listener);
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function saveProgress(ids: number[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids.sort((a, b) => a - b)));
  listeners.forEach((listener) => listener());
}

export function useLessonProgress() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const completedLessons = useMemo(() => {
    try {
      const parsed = JSON.parse(snapshot);
      return new Set<number>(Array.isArray(parsed) ? parsed.filter(Number.isInteger) : []);
    } catch {
      return new Set<number>();
    }
  }, [snapshot]);

  const toggleLesson = (lessonId: number) => {
    const next = new Set(completedLessons);
    if (next.has(lessonId)) next.delete(lessonId);
    else next.add(lessonId);
    saveProgress([...next]);
  };

  return {
    completedCount: completedLessons.size,
    completedLessons,
    isLessonComplete: (lessonId: number) => completedLessons.has(lessonId),
    toggleLesson,
  };
}
