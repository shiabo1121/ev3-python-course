import ReadAloud from "./ReadAloud";
import AudioPlayer from "@/components/AudioPlayer";
import type { LessonComicPanel } from "@/data/lesson-schema";

export default function LessonComic({ comic, opening = false, taskName = "任务" }: {
  comic: LessonComicPanel;
  opening?: boolean;
  taskName?: string;
}) {
  return (
    <figure aria-label={opening ? "开场图解" : `${taskName}图解`} className="min-w-0 overflow-hidden rounded-2xl border border-amber-200 bg-white">
      <img src={comic.image} alt={comic.imageAlt}
        fetchPriority={opening ? "high" : undefined}
        className="aspect-[3/2] max-h-[19rem] w-full bg-amber-50 object-contain" />
      <figcaption className="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
        <p className="font-bold text-[#172444]">{comic.speech}</p>
        {comic.audio
          ? <AudioPlayer src={comic.audio} title={opening ? "听讲解" : `听${taskName}`} compact />
          : <ReadAloud text={comic.speech} label={opening ? "听讲解" : `听${taskName}`} />}
      </figcaption>
    </figure>
  );
}
