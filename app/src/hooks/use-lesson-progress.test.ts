import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useLessonProgress } from "./use-lesson-progress";

const storageKey = "ev3-python-course-progress";

describe("useLessonProgress", () => {
  it("标记、取消并持久化完成状态", () => {
    const { result } = renderHook(() => useLessonProgress());

    act(() => result.current.toggleLesson(2));
    expect(result.current.isLessonComplete(2)).toBe(true);
    expect(result.current.completedCount).toBe(1);
    expect(window.localStorage.getItem(storageKey)).toBe("[2]");

    act(() => result.current.toggleLesson(2));
    expect(result.current.isLessonComplete(2)).toBe(false);
    expect(window.localStorage.getItem(storageKey)).toBe("[]");
  });

  it("损坏的本地数据会安全降级为空进度", () => {
    window.localStorage.setItem(storageKey, "not-json");
    const { result } = renderHook(() => useLessonProgress());
    expect(result.current.completedCount).toBe(0);
  });

  it("忽略非整数课程 ID", () => {
    window.localStorage.setItem(storageKey, '[1, 2.5, "3", 4]');
    const { result } = renderHook(() => useLessonProgress());
    expect([...result.current.completedLessons]).toEqual([1, 4]);
  });
});
