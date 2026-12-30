import { stopReading } from "./reading";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, Lightbulb, Maximize, Minimize, Monitor, Radio, Volume2 } from "lucide-react";
import LessonOneComic from "@/components/LessonOneComic";
import LessonSignalDemo, { SignalCards, type SignalAction } from "@/components/LessonSignalDemo";
import LessonSignalExperiment from "@/components/LessonSignalExperiment";
import { lesson01, lesson01ActionCode, lesson01Comic, lesson01SignalDemo } from "@/data/lessons/lesson-01";

const { actions, sequences } = lesson01SignalDemo;
const { timeline } = lesson01;
const actionIcons = { light: Lightbulb, beep: Volume2, screen: Monitor };
const secondaryButton = "min-h-11 rounded-xl border border-slate-300 bg-white px-3 py-1.5 font-bold text-[#172444] hover:border-blue-600 hover:bg-blue-50";
const primaryButton = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#172444] px-3 py-1.5 font-bold text-white hover:bg-[#283a63] disabled:opacity-55";

type SignalVersion = keyof typeof sequences;

function SendSignal() {
  const [sent, setSent] = useState<{ signal: SignalVersion; count: number }>();

  return (
    <div className="grid items-center gap-4 md:grid-cols-[0.85fr_1.15fr] md:gap-6">
      <LessonOneComic panel="ending" />
      <div className="min-w-0 space-y-3">
        <p className="text-base leading-relaxed text-slate-700 sm:text-lg">{lesson01Comic.ending.task}</p>
        <p className="rounded-xl bg-amber-100/70 px-3 py-2 text-sm font-semibold text-amber-950 sm:text-base">例如，「灯先亮」表示收到了。「嘀声先响」表示请再发一次。</p>
        <p className="text-sm leading-relaxed text-slate-700 sm:text-base">用 EV3 或纸卡时，让搭档只看或听信号。用网页模拟时，请搭档只看下方的动作格。</p>
        <div className="flex flex-wrap gap-2">
          {(["A", "B"] as const).map((signal) => (
            <button key={signal} type="button" className={primaryButton} onClick={() => setSent((last) => ({ signal, count: (last?.count ?? 0) + 1 }))}>
              <Radio className="h-4 w-4" aria-hidden="true" /> 模拟发送 {signal}
            </button>
          ))}
        </div>
        <div className="rounded-xl border border-amber-100 bg-white p-2.5">
          <p className="mb-2 text-xs text-slate-600">网页模拟 · 蜂鸣用图标表示</p>
          {sent ? (
            <LessonSignalDemo key={sent.count} sequence={sequences[sent.signal]} label="接收员看到的信号" />
          ) : (
            <SignalCards sequence={sequences.A} revealed={0} label="接收员看到的信号" />
          )}
        </div>
        <p className="text-sm font-bold text-[#172444] sm:text-base">请搭档说「我先看到或听到___，按我们的约定，这表示___。」</p>
      </div>
    </div>
  );
}

function MatchCode() {
  const [selected, setSelected] = useState<SignalAction>();

  return (
    <div className="space-y-4">
      <p className="text-base leading-relaxed text-slate-700 sm:text-lg">点一张动作卡，看看哪几行 Python 和它一起执行。</p>
      <ol className="grid gap-3 md:grid-cols-3" aria-label="动作卡和对应的 Python 指令">
        {sequences.A.map((action) => {
          const Icon = actionIcons[action];
          return (
            <li key={action} className={`min-w-0 overflow-hidden rounded-xl border ${selected === action ? "border-blue-700 ring-2 ring-blue-700" : "border-slate-200"}`}>
              <button type="button" onClick={() => setSelected(action)} aria-pressed={selected === action} className="flex min-h-11 w-full items-center gap-2 bg-white px-3 py-2 text-left font-bold text-[#172444] hover:bg-blue-50 aria-pressed:bg-blue-100">
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" /> {actions[action]}
              </button>
              <pre className="overflow-x-auto bg-[#172444] px-3 py-3 text-sm leading-relaxed text-white md:min-h-28"><code>{lesson01ActionCode[action]}</code></pre>
            </li>
          );
        })}
      </ol>
      <p className="rounded-xl bg-amber-100/70 px-3 py-2 font-semibold text-amber-950">换顺序时要搬一整组。亮灯、等一等、熄灯、再等一等，都在同一组。</p>
    </div>
  );
}

function ExitQuestion() {
  const [choice, setChoice] = useState<"短嘀" | "长嘀">();

  return (
    <div className="max-w-2xl space-y-4">
      <p className="text-lg leading-relaxed text-slate-700 sm:text-xl">回声站只有「短嘀」和「长嘀」两张动作卡。想让队长先听到长嘀，哪张卡放第一？</p>
      <div className="grid max-w-md grid-cols-2 gap-3" role="group" aria-label="选第一张卡">
        {(["短嘀", "长嘀"] as const).map((sound) => (
          <button key={sound} type="button" onClick={() => setChoice(sound)} aria-pressed={choice === sound} className={`${secondaryButton} flex items-center justify-center gap-2 aria-pressed:border-blue-700 aria-pressed:bg-blue-100`}>
            <Volume2 className="h-5 w-5" aria-hidden="true" /> {sound}
          </button>
        ))}
      </div>
      <p className="font-bold text-[#172444]">说一说「我把___放第一，所以队长先听到___。」</p>
      {choice && (
        <div role="status" className="space-y-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 leading-relaxed text-blue-950">
          {choice === "长嘀" ? (
            <>
              <p className="font-bold">长嘀排第一，队长就会先听到长嘀。</p>
              <p>{lesson01Comic.ending.next}</p>
            </>
          ) : (
            <p>如果短嘀排第一，队长就会先听到短嘀。试着换一张卡。</p>
          )}
        </div>
      )}
    </div>
  );
}

export default function LessonOneSlides() {
  const deck = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const previousSlide = useRef(0);
  const [slide, setSlide] = useState(0);
  const [observedA, setObservedA] = useState(false);
  const [observedB, setObservedB] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState(false);
  const mayAdvance = slide < timeline.length - 1 && (slide !== 1 || observedA) && (slide !== 2 || observedB);
  const supportsFullscreen = typeof document !== "undefined" && document.fullscreenEnabled;

  useEffect(() => {
    if (previousSlide.current === slide) return;
    previousSlide.current = slide;
    body.current?.scrollTo?.(0, 0);
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView?.({ block: "nearest" });
  }, [slide]);

  useEffect(() => {
    function syncFullscreen() {
      setFullscreen(document.fullscreenElement === deck.current);
    }
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  function turnPage(direction: -1 | 1) {
    if (direction === -1 ? slide === 0 : !mayAdvance) return;
    stopReading();
    deck.current?.querySelector("audio")?.pause();
    setSlide(slide + direction);
  }

  function handleKeys(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    turnPage(event.key === "ArrowLeft" ? -1 : 1);
  }

  async function toggleFullscreen() {
    setFullscreenError(false);
    try {
      if (fullscreen) await document.exitFullscreen();
      else await deck.current?.requestFullscreen();
    } catch {
      setFullscreenError(true);
    }
  }

  return (
    <section ref={deck} onKeyDown={handleKeys} aria-label="亲子实验任务" className="group/deck print-hide mb-4 flex flex-col overflow-hidden rounded-3xl border border-amber-200 bg-[#fffcf4] shadow-sm [&:fullscreen]:rounded-none [&:fullscreen]:border-0">
      <div role="progressbar" aria-label="课件幕数" aria-valuemin={1} aria-valuemax={timeline.length} aria-valuenow={slide + 1} className="h-1.5 shrink-0 bg-amber-100">
        <div className="h-full bg-[#e7a52c]" style={{ width: `${(slide + 1) / timeline.length * 100}%` }} />
      </div>
      <div ref={body} className="min-h-0 flex-1 px-4 pb-4 pt-3 sm:px-6 sm:pt-4 group-[:fullscreen]/deck:overflow-y-auto">
        <div className="mx-auto max-w-6xl">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 sm:mb-4">
            <h2 ref={heading} tabIndex={-1} className="scroll-mt-20 text-2xl font-black leading-tight text-[#172444] focus:outline-none sm:text-3xl">{timeline[slide].stage}</h2>
            {supportsFullscreen && (
              <button type="button" onClick={toggleFullscreen} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-amber-200 bg-white px-3 text-sm font-bold text-[#172444] hover:bg-amber-50">
                {fullscreen ? <Minimize className="h-4 w-4" aria-hidden="true" /> : <Maximize className="h-4 w-4" aria-hidden="true" />}
                {fullscreen ? "退出全屏" : "全屏演示"}
              </button>
            )}
          </div>
          {fullscreenError && <p role="status" className="mb-3 text-sm text-rose-800">全屏暂不可用，可以继续在页面里演示。</p>}
          {slide === 0 && (
            <div className="grid items-center gap-4 md:grid-cols-[1.2fr_1fr] md:gap-8">
              <LessonOneComic panel="opening" />
              <div className="min-w-0 space-y-3 md:px-2">
                <p className="text-base leading-relaxed text-slate-700 sm:text-xl">{lesson01Comic.opening.intro}</p>
                <p className="text-xl font-black leading-snug text-[#172444] sm:text-3xl">两条消息的结尾都是 OK。你会从哪里找线索？</p>
              </div>
            </div>
          )}
          {slide === 1 && <LessonSignalExperiment onObserved={() => setObservedA(true)} />}
          {slide === 2 && <LessonSignalExperiment swapCards onObserved={() => setObservedB(true)} />}
          {slide === 3 && <SendSignal />}
          {slide === 4 && <MatchCode />}
          {slide === 5 && <ExitQuestion />}
        </div>
      </div>
      <nav aria-label="互动课件翻页" className="shrink-0 border-t border-amber-200 bg-white px-3 py-2.5 sm:px-6">
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-2">
          <button type="button" onClick={() => turnPage(-1)} disabled={slide === 0} className={`${secondaryButton} inline-flex w-fit items-center gap-1.5 disabled:opacity-50`}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> 上一幕
          </button>
          <span className="text-sm font-bold tabular-nums text-slate-700" aria-label={`第 ${slide + 1} 幕，共 ${timeline.length} 幕`}>{slide + 1} / {timeline.length}</span>
          {slide < timeline.length - 1 && (
            <button type="button" onClick={() => turnPage(1)} disabled={!mayAdvance} className={`${primaryButton} justify-self-end`}>
              {slide === 0 ? "开始实验" : "下一幕"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </nav>
    </section>
  );
}
