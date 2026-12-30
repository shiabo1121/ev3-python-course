import { useRef, useState } from "react";
import { ChevronDown, BookOpen, Play } from "lucide-react";
import ReadAloud from "./ReadAloud";
import { stopReading } from "./reading";
import type { Lesson, LessonNarration as Narration } from "@/data/lesson-schema";

export default function LessonNarration({ narration, lesson, watchNote }: { narration: Narration; lesson: Lesson; watchNote: string }) {
  const { media, chapters } = narration;
  const scripts = [lesson.introScript, lesson.demoScript, lesson.practiceScript, lesson.summaryScript];
  const player = useRef<HTMLVideoElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  function playChapter(index: number) {
    const element = player.current;
    stopReading();
    setActiveChapter(index);
    if (!element || !media) return;
    element.currentTime = media.starts[index];
    void element.play().catch(() => {
      // The native video controls also let the student retry playback.
    });
  }

  function updateChapter(currentTime: number) {
    if (!media) return;
    const next = media.starts.findIndex((start) => start > currentTime);
    setActiveChapter(next === -1 ? chapters.length - 1 : next - 1);
  }

  return (
    <details
      className="print-hide group mb-4 overflow-hidden rounded-2xl border border-amber-200 bg-white"
      onToggle={(event) => {
        if (!event.currentTarget.open) {
          player.current?.pause();
          stopReading();
        }
      }}
    >
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-3 text-[#172444] hover:bg-amber-50 [&::-webkit-details-marker]:hidden">
        <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="font-bold">看分段讲解</span>
        <span className="ml-auto text-xs text-slate-600">导入 · 演示 · 练习 · 总结</span>
        <ChevronDown className="h-4 w-4 shrink-0 group-open:rotate-180" aria-hidden="true" />
      </summary>

      <div className="grid items-start gap-4 border-t border-amber-100 p-4 lg:grid-cols-[minmax(0,1fr)_14rem]">
        {media ? <video
          ref={player}
          className="w-full rounded-xl bg-[#172444]"
          aria-label={`${lesson.title}旁白动画`}
          controls
          playsInline
          preload="none"
          src={media.video}
          poster={media.poster}
          onTimeUpdate={(event) => updateChapter(event.currentTarget.currentTime)}
        >
          <track kind="captions" label="中文字幕" srcLang="zh-CN" src={media.captions} default />
        </video> : (
          <article className="rounded-xl bg-amber-50 p-5 text-[#172444]" aria-label="本段讲解">
            <h3 className="text-xl font-bold">{chapters[activeChapter].title}</h3>
            <p className="my-4 whitespace-pre-line text-lg leading-loose">{scripts[activeChapter]}</p>
            <ReadAloud key={activeChapter} text={scripts[activeChapter]} label="朗读这一段" />
          </article>
        )}

        <div>
          <h3 className="mb-2 font-bold text-[#172444]">选一段看看</h3>
          <p className="mb-3 text-sm text-slate-600">{watchNote}</p>
          <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {chapters.map((chapter, index) => (
              <li key={chapter.stage}>
                <button
                  type="button"
                  aria-current={activeChapter === index ? "step" : undefined}
                  onClick={() => playChapter(index)}
                  className={`flex min-h-14 w-full items-center gap-3 rounded-xl border px-3 py-2 text-left text-[#172444] ${activeChapter === index ? "border-amber-300 bg-amber-100" : "border-amber-100 bg-amber-50/50 hover:bg-amber-50"}`}
                >
                  <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    <span className="block text-xs text-slate-600">{chapter.stage}</span>
                    <span className="font-semibold">{chapter.title}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </details>
  );
}
