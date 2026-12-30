import { useRef, useState } from "react";
import { ChevronDown, Film, Play } from "lucide-react";
import type { LessonNarration as Narration } from "@/data/lesson-schema";

export default function LessonNarration({ narration, title, watchNote }: { narration: Narration; title: string; watchNote: string }) {
  const { video, captions, poster, chapters } = narration;
  const player = useRef<HTMLVideoElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  function playChapter(index: number) {
    const element = player.current;
    if (!element) return;
    element.currentTime = chapters[index].start;
    setActiveChapter(index);
    void element.play().catch(() => {
      // The native video controls also let the student retry playback.
    });
  }

  function updateChapter(currentTime: number) {
    const next = chapters.findIndex((chapter) => chapter.start > currentTime);
    setActiveChapter(next === -1 ? chapters.length - 1 : next - 1);
  }

  return (
    <details
      className="print-hide group mb-4 overflow-hidden rounded-2xl border border-amber-200 bg-white"
      onToggle={(event) => {
        if (!event.currentTarget.open) player.current?.pause();
      }}
    >
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-4 py-3 text-[#172444] hover:bg-amber-50 [&::-webkit-details-marker]:hidden">
        <Film className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span className="font-bold">看米吴旁白动画</span>
        <span className="ml-auto text-xs text-slate-600">四幕 · 约 1 分钟</span>
        <ChevronDown className="h-4 w-4 shrink-0 group-open:rotate-180" aria-hidden="true" />
      </summary>

      <div className="grid items-start gap-4 border-t border-amber-100 p-4 lg:grid-cols-[minmax(0,1fr)_14rem]">
        <video
          ref={player}
          className="w-full rounded-xl bg-[#172444]"
          aria-label={`${title}旁白动画`}
          onPlay={() => document.querySelectorAll("audio").forEach((clip) => clip.pause())}
          controls
          playsInline
          preload="none"
          src={video}
          poster={poster}
          onTimeUpdate={(event) => updateChapter(event.currentTarget.currentTime)}
        >
          <track kind="captions" label="中文字幕" srcLang="zh-CN" src={captions} default />
        </video>

        <div>
          <h3 className="mb-2 font-bold text-[#172444]">选一幕播放</h3>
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
