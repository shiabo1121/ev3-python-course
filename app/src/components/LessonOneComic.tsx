import AudioPlayer from "@/components/AudioPlayer";
import { lesson01Comic } from "@/data/lessons/lesson-01";

export default function LessonOneComic({ panel }: { panel: keyof typeof lesson01Comic }) {
  const comic = lesson01Comic[panel];
  const isOpening = panel === "opening";

  return (
    <figure aria-label={isOpening ? "开场漫画" : "暗号任务漫画"} className="min-w-0 overflow-hidden rounded-2xl border border-amber-200 bg-white">
      <img src={comic.image} alt={comic.alt} width={1084} height={724} className="max-h-[19rem] w-full bg-amber-50 object-contain" />
      <figcaption className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 sm:px-4">
        <p className="font-bold leading-relaxed text-[#172444]">{comic.dialogue}</p>
        <AudioPlayer src={comic.audio} title={isOpening ? "听米吴说" : "听暗号任务"} compact />
      </figcaption>
    </figure>
  );
}
