import { useEffect, useState } from "react";
import type { Lesson, LessonExperience } from "@/data/lesson-schema";

export function useLessonExperience(lesson: Lesson | undefined) {
  const url = lesson?.experienceUrl;
  const [load, setLoad] = useState<{ url: string; experience?: LessonExperience }>();
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();

    async function loadExperience(asset: string) {
      try {
        const response = await fetch(asset, { signal: controller.signal });
        if (!response.ok) throw new Error("课件加载失败");
        const experience = await response.json() as LessonExperience;
        if (!controller.signal.aborted) setLoad({ url: asset, experience });
      } catch {
        if (!controller.signal.aborted) setLoad({ url: asset });
      }
    }

    void loadExperience(url);
    return () => controller.abort();
  }, [url, attempt]);

  const current = load?.url === url ? load : undefined;
  return {
    experience: lesson?.experience ?? current?.experience,
    loading: !!url && !current,
    failed: !!current && !current.experience,
    retry: () => {
      setLoad(undefined);
      setAttempt((count) => count + 1);
    },
  };
}
