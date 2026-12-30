import { lesson01Comic } from "@/data/lessons/lesson-01";
import LessonComic from "./LessonComic";

export default function LessonOneComic({ panel }: { panel: keyof typeof lesson01Comic }) {
  const comic = lesson01Comic[panel];
  return (
    <LessonComic
      comic={{ ...comic, imageAlt: comic.alt, speech: comic.dialogue }}
      opening={panel === "opening"}
      taskName="暗号任务"
    />
  );
}
