import { stopReading } from "./reading";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, ChevronRight, CircleStop,
  ClipboardList, Lightbulb, Maximize, Minimize, RotateCw, Volume2,
} from "lucide-react";
import LessonComic from "@/components/LessonComic";
import LessonSoundActivity from "@/components/LessonSoundActivity";
import type { LessonActivity, LessonCodeStage, LessonEvidence, LessonExperience, LessonTrial } from "@/data/lesson-schema";

const button = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-left font-bold text-[#172444] hover:border-blue-500 hover:bg-blue-50 disabled:opacity-50 aria-pressed:border-blue-600 aria-pressed:bg-blue-100";
const primary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#172444] px-4 py-2 font-bold text-white hover:bg-[#283a63] disabled:opacity-50";
const icons = {
  forward: ArrowUp, back: ArrowDown, turn: RotateCw, stop: CircleStop, arm: RotateCw,
  light: Lightbulb, sound: Volume2, note: ClipboardList, check: Check,
};

function EvidenceCard({ card, step }: { card: LessonEvidence; step: number }) {
  const Icon = icons[card.icon ?? "note"];

  return (
    <li className="min-w-32 flex-1 rounded-xl border border-blue-100 bg-white p-3">
      <div className="mb-2 flex items-center gap-2 text-blue-800">
        <Icon className="h-5 w-5" aria-hidden="true" />
        <span className="text-xs font-semibold">第 {step} 格</span>
      </div>
      <p className="font-bold text-[#172444]">{card.label}</p>
      {card.angle !== undefined && (
        <div className="relative my-2 h-12 w-24" aria-hidden="true">
          <span className="absolute bottom-1 left-3 w-16 border-b-2 border-dashed border-slate-400" />
          <span className="absolute bottom-1 left-3 h-1.5 w-14 origin-left rounded-full bg-amber-500 transition-transform motion-reduce:transition-none" style={{ transform: `rotate(${-card.angle}deg)` }} />
          <span className="absolute bottom-0 left-2 h-3 w-3 rounded-full bg-[#172444]" />
        </div>
      )}
      <p className="mt-1 text-sm text-slate-700">{card.detail}</p>
    </li>
  );
}

function MotionSketch({ motion }: { motion: NonNullable<LessonTrial["motion"]> }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const drawing = canvas.current?.getContext("2d");
    if (!drawing) return;
    drawing.clearRect(0, 0, 220, 128);
    drawing.save();
    drawing.translate(96, 69);
    const angle = motion === "spin-left" ? -Math.PI / 2 : Math.PI / 2;
    const radius = motion === "arc" ? 44 : motion === "pivot" ? 22 : 0;
    const straight = motion === "forward" || motion === "backward";
    const endX = straight ? 0 : radius;
    const endY = straight ? (motion === "forward" ? -40 : 40) : -radius;

    drawing.strokeStyle = "#537cc3";
    drawing.lineWidth = 2;
    drawing.setLineDash([4, 3]);
    drawing.beginPath();
    if (straight) {
      drawing.moveTo(0, 0);
      drawing.lineTo(endX, endY);
    } else if (radius) {
      drawing.arc(radius, 0, radius, Math.PI, Math.PI * 1.5);
    } else {
      drawing.arc(0, 0, 29, -Math.PI / 2, -Math.PI / 2 + angle, angle < 0);
    }
    drawing.stroke();
    drawing.setLineDash([]);

    function car(x: number, y: number, rotation: number, initial: boolean) {
      if (!drawing) return;
      drawing.save();
      drawing.translate(x, y);
      drawing.rotate(rotation);
      drawing.fillStyle = initial ? "#dce8fb" : "#234d91";
      drawing.fillRect(-18, -13, 36, 26);
      drawing.fillRect(-22, -7, 4, 14);
      drawing.fillRect(18, -7, 4, 14);
      drawing.fillStyle = initial ? "#234d91" : "#fff";
      drawing.beginPath();
      drawing.moveTo(0, -9);
      drawing.lineTo(6, 2);
      drawing.lineTo(-6, 2);
      drawing.fill();
      drawing.restore();
    }

    car(0, 0, 0, true);
    car(endX, endY, straight ? 0 : angle, false);
    if (radius === 22) {
      drawing.fillStyle = "#a95e00";
      drawing.beginPath();
      drawing.arc(radius, 0, 4, 0, Math.PI * 2);
      drawing.fill();
    }
    drawing.restore();
  }, [motion]);

  return (
    <figure className="mb-2 flex flex-wrap items-center justify-center gap-2 rounded-lg border border-blue-100 bg-white px-2" aria-hidden="true">
      <canvas ref={canvas} width={220} height={128} className="max-w-full" />
      <figcaption className="py-2 text-xs text-slate-600">浅色是起点，深色是下一处位置。</figcaption>
    </figure>
  );
}

function TrialResult({ trial, limit, heading }: { trial: LessonTrial; limit: number; heading: string }) {
  const turn = trial.route?.turn;
  let x = 0;
  let y = 0;
  const route = turn === undefined ? [] : trial.evidence.slice(0, limit).map((_, step) => {
    const point = { x, y, heading: step * turn };
    const radians = point.heading * Math.PI / 180;
    x += Math.cos(radians) * 36;
    y += Math.sin(radians) * 36;
    return point;
  });

  return (
    <div className="min-w-0 rounded-2xl border border-blue-200 bg-blue-50 p-3">
      <h4 className="mb-2 font-bold text-[#172444]">{heading}</h4>
      {trial.motion && limit >= trial.evidence.length && <MotionSketch motion={trial.motion} />}
      {route.length > 0 && (
        <div className="relative mb-2 h-24 rounded-lg border border-blue-100 bg-white" aria-hidden="true">
          {route.map((point, step) => (
            <span key={step} className="absolute h-1 w-9 origin-left rounded bg-blue-600" style={{left: `calc(50% - 24px + ${point.x}px)`, top: 24 + point.y, transform: `rotate(${point.heading}deg)`}} />
          ))}
          <span className="absolute left-[calc(50%-28px)] top-[21px] h-2.5 w-2.5 rounded-full bg-[#172444]" />
          <span className="absolute h-2.5 w-2.5 rounded-full border-2 border-amber-800 bg-amber-300" style={{left: `calc(50% - 28px + ${x}px)`, top: 21 + y}} />
        </div>
      )}
      <ol aria-label={heading} className="flex flex-wrap gap-2">
        {trial.evidence.slice(0, limit).map((card, index) => <EvidenceCard key={index} card={card} step={index + 1} />)}
      </ol>
      {limit >= trial.evidence.length && trial.explanation && <p className="mt-2 text-sm leading-relaxed text-slate-700">{trial.explanation}</p>}
    </div>
  );
}

function Activity({ stage, onObserved }: { stage: LessonActivity; onObserved: () => void }) {
  const resultStatus = useRef<HTMLParagraphElement>(null);
  const [selected, setSelected] = useState<number | undefined>(stage.trials.length === 1 ? 0 : undefined);
  const [guess, setGuess] = useState<string>();
  const [revealed, setRevealed] = useState(0);
  const trial = selected === undefined ? undefined : stage.trials[selected];
  const finished = !!trial && revealed === trial.evidence.length;
  const paper = "我已举卡或口头猜过";

  useLayoutEffect(() => {
    if (revealed > 0) resultStatus.current?.focus({ preventScroll: true });
  }, [revealed]);

  function reveal(count: number) {
    if (!trial) return;
    setRevealed(count);
    if (count === trial.evidence.length) onObserved();
  }

  function retry() {
    setSelected(stage.trials.length === 1 ? 0 : undefined);
    setGuess(undefined);
    setRevealed(0);
  }

  return (
    <div className="space-y-4">
      <div className={stage.comic ? "grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start" : ""}>
        {stage.comic && <LessonComic comic={stage.comic} />}
        <div className="space-y-3">
          <p className="text-lg leading-relaxed text-slate-800">{stage.task}</p>
          <p className="rounded-xl bg-amber-100/70 px-3 py-2 text-sm font-semibold text-amber-950">{stage.fixed}</p>
          {stage.draft && <pre aria-label="纸面草稿" className="overflow-x-auto rounded-xl bg-[#172444] p-3 text-sm leading-relaxed text-white"><code>{stage.draft}</code></pre>}
          {revealed === 0 && (
            <fieldset className="space-y-2">
              <legend className="font-bold text-[#172444]">{stage.prediction}</legend>
              <div className="flex flex-wrap gap-2">
                {[...stage.guesses, paper].map((option) => (
                  <button type="button" key={option} className={button} aria-pressed={guess === option} onClick={() => setGuess(option)}>{option}</button>
                ))}
              </div>
            </fieldset>
          )}
          {stage.trials.length > 1 && revealed === 0 && (
            <fieldset disabled={!guess} className="space-y-2">
              <legend className="font-bold text-[#172444]">{stage.controls}</legend>
              <div className="flex flex-wrap gap-2">
                {stage.trials.map((option, index) => (
                  <button key={option.label} type="button" className={button} aria-pressed={selected === index} onClick={() => setSelected(index)}>
                    {option.label}
                  </button>
                ))}
                {stage.draw && (
                  <button type="button" className={button} onClick={() => setSelected(Math.floor(Math.random() * stage.trials.length))}>随机抽一张</button>
                )}
              </div>
            </fieldset>
          )}
        </div>
      </div>
      {trial && revealed > 0 && (
        <>
          <p ref={resultStatus} tabIndex={-1} role="status" className="text-sm font-bold text-blue-950">{guess === paper ? "已记录口头或纸卡预测" : `我的预测 · ${guess}`} · 已揭晓 {revealed}/{trial.evidence.length} 格</p>
          <div className={stage.reference ? "grid gap-3 lg:grid-cols-2" : ""}>
            {stage.reference && <TrialResult trial={stage.reference} limit={stage.reference.evidence.length} heading={stage.reference.label} />}
            <TrialResult trial={trial} limit={revealed} heading={`本次 · ${trial.label}`} />
          </div>
          {finished && <p className="font-semibold text-[#172444]">{stage.discuss}</p>}
        </>
      )}
      <div className="flex flex-wrap gap-2">
        {revealed === 0 && (
          <button type="button" className={primary} disabled={!trial || !guess} onClick={() => reveal(1)}>
            查看结果 <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
        {trial && revealed > 0 && !finished && (
          <>
            <button type="button" className={primary} onClick={() => reveal(revealed + 1)}>看下一格 <ChevronRight className="h-4 w-4" aria-hidden="true" /></button>
            <button type="button" className={button} onClick={() => reveal(trial.evidence.length)}>看完整结果</button>
          </>
        )}
        {finished && <button type="button" className={button} onClick={retry}>再试一次</button>}
      </div>
    </div>
  );
}

function CodeStage({ stage }: { stage: LessonCodeStage }) {
  const [selected, setSelected] = useState<number>();

  return (
    <div className="space-y-3">
      <p className="text-lg text-slate-800">{stage.task}</p>
      <ul className="grid gap-3 md:grid-cols-2">
        {stage.cards.map((card, index) => (
          <li key={card.label} className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white">
            <button type="button" className={`${button} w-full justify-start rounded-none border-0`} aria-expanded={selected === index} onClick={() => setSelected(selected === index ? undefined : index)}>
              <ClipboardList className="h-5 w-5 shrink-0" aria-hidden="true" /> {card.label}
            </button>
            {selected === index && (
              <>
                <pre className="overflow-x-auto bg-[#172444] p-3 text-sm leading-relaxed text-white"><code>{card.code}</code></pre>
                <p className="p-3 text-sm leading-relaxed text-slate-700">{card.note}</p>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function LessonSlides({ experience }: { experience: LessonExperience }) {
  const deck = useRef<HTMLElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [slide, setSlide] = useState(0);
  const [observed, setObserved] = useState<number[]>([]);
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState(false);
  const { opening, stages } = experience;
  const currentStage = stages[slide - 1];
  const total = stages.length + 1;
  const mayAdvance = slide < total - 1 && (!currentStage || currentStage.kind === "code" || observed.includes(slide));

  useEffect(() => {
    function syncFullscreen() {
      setFullscreen(document.fullscreenElement === deck.current);
    }
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  useEffect(() => {
    if (!slide) return;
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "nearest" });
  }, [slide]);

  function turnPage(direction: -1 | 1) {
    if (direction === -1 ? slide === 0 : !mayAdvance) return;
    stopReading();
    deck.current?.querySelectorAll("audio").forEach((audio) => audio.pause());
    body.current?.scrollTo?.(0, 0);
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

  function pageContent(index: number, content: ReactNode) {
    return <div key={index} hidden={slide !== index}>{content}</div>;
  }

  return (
    <section ref={deck} onKeyDown={handleKeys} aria-label="亲子实验任务" className="group/deck print-hide mb-4 flex flex-col overflow-hidden rounded-3xl border border-amber-200 bg-[#fffcf4] shadow-sm [&:fullscreen]:rounded-none [&:fullscreen]:border-0">
      <progress className="sr-only" aria-label="课件幕数" value={slide + 1} max={total} />
      <div ref={body} className="min-h-0 flex-1 group-[:fullscreen]/deck:overflow-y-auto">
        <div className="mx-auto max-w-6xl space-y-3 px-3 py-3 sm:px-6">
          <header className="flex flex-wrap items-center justify-between gap-2">
            <h2 ref={heading} tabIndex={-1} className="scroll-mt-20 text-xl font-black text-[#172444] sm:text-2xl">{currentStage?.title ?? opening.title}</h2>
            {typeof document !== "undefined" && document.fullscreenEnabled && (
              <button type="button" className={`${button} ml-auto text-sm`} onClick={() => void toggleFullscreen()}>
                {fullscreen ? <Minimize className="h-4 w-4" aria-hidden="true" /> : <Maximize className="h-4 w-4" aria-hidden="true" />}
                {fullscreen ? "退出全屏" : "全屏演示"}
              </button>
            )}
          </header>
          {fullscreenError && <p role="status" className="text-sm text-rose-800">全屏暂不可用，可以继续在页面里演示。</p>}
          {pageContent(0, (
            <div className="grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center">
              <LessonComic comic={opening} opening />
              <p className="text-lg font-semibold leading-relaxed text-[#172444] sm:text-2xl">{opening.intro}</p>
            </div>
          ))}
          {stages.map((stage, index) => {
            const onObserved = () => setObserved((previous) => previous.includes(index + 1) ? previous : [...previous, index + 1]);
            if (stage.kind === "sound") {
              return pageContent(index + 1, <LessonSoundActivity stage={stage} active={slide === index + 1} onObserved={onObserved} />);
            }
            if (stage.kind === "code") return pageContent(index + 1, <CodeStage stage={stage} />);
            return pageContent(index + 1, (
              <>
                <p className="mb-2 text-xs font-semibold text-slate-600">网页示意 · 可用纸卡或口述</p>
                <Activity stage={stage} onObserved={onObserved} />
              </>
            ));
          })}
        </div>
      </div>
      <nav aria-label="互动课件翻页" className="shrink-0 border-t border-amber-200 bg-white px-3 py-2.5 sm:px-6">
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-2">
          <button type="button" onClick={() => turnPage(-1)} disabled={slide === 0} className={`${button} w-fit`}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> 上一幕
          </button>
          <span className="text-sm font-bold tabular-nums text-slate-700">{slide + 1} / {total}</span>
          {slide < total - 1 && (
            <button type="button" onClick={() => turnPage(1)} disabled={!mayAdvance} className={`${primary} justify-self-end`}>
              {slide === 0 ? "开始实验" : "下一幕"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </nav>
    </section>
  );
}
