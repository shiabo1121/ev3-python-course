import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import LessonComic from "@/components/LessonComic";
import type { LessonSoundStage, LessonTone } from "@/data/lesson-schema";

const outline = "inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 bg-white px-3 py-2 text-left font-bold text-[#172444] hover:border-blue-500 hover:bg-blue-50 disabled:opacity-50 aria-pressed:border-blue-600 aria-pressed:bg-blue-100";
const primary = "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#172444] px-4 py-2 font-bold text-white disabled:opacity-50";
const paperGuess = "我已举卡或口头猜过";

function ToneComparison({ title, baseline, changed, mode }: {
  title: string;
  baseline: LessonTone;
  changed: LessonTone;
  mode?: "heard" | "paper";
}) {
  const pitch = changed[0] === baseline[0] ? "一样高" : changed[0] > baseline[0] ? "第二声更高" : "第二声更低";
  const duration = changed[1] === baseline[1] ? "响得一样久" : changed[1] > baseline[1] ? "第二声更长" : "第二声更短";

  return (
    <section aria-label={title} className="rounded-2xl border border-blue-200 bg-blue-50 p-3">
      <h3 className="mb-2 font-bold text-[#172444]">{title}</h3>
      <dl className="grid grid-cols-2 gap-2 text-sm">
        {([baseline, changed] as const).map(([frequency, time], index) => (
          <div key={index} className="min-w-0 rounded-xl border border-blue-100 bg-white p-2.5">
            <dt className="font-semibold text-slate-700">{index === 0 ? "第一声 · 原来" : "第二声 · 换卡后"}</dt>
            <dd className="mt-1 font-bold tabular-nums text-blue-950">{frequency} 赫兹 · {time} 毫秒</dd>
            <dd className="mt-2 h-2 rounded-full bg-amber-100" aria-hidden="true">
              <div className="h-full rounded-full bg-amber-500" style={{ width: `${time / 10}%` }} />
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 font-bold text-blue-950">{pitch}，{duration}。</p>
      <p className="mt-1 text-xs text-slate-600">{mode === "paper" ? "纸卡示意 · " : mode === "heard" ? "网页蜂鸣 · " : ""}橙条表示声音响了多久</p>
    </section>
  );
}

export default function LessonSoundActivity({ stage, active, onObserved }: {
  stage: LessonSoundStage;
  active: boolean;
  onObserved: () => void;
}) {
  const area = useRef<HTMLDivElement>(null);
  const resultStatus = useRef<HTMLParagraphElement>(null);
  const context = useRef<AudioContext>(null);
  const playback = useRef<{ cancel: () => void }>(null);
  const [guess, setGuess] = useState<string>();
  const [replacement, setReplacement] = useState<{ slot: number; value: number }>();
  const [result, setResult] = useState<"heard" | "paper">();
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const { baseline, choices, reference, goal } = stage;
  const changed: LessonTone = [
    replacement?.slot === 0 ? replacement.value : baseline[0],
    replacement?.slot === 1 ? replacement.value : baseline[1],
  ];
  const goalReached = goal && baseline[0] === changed[0] && changed[1] === goal.duration;

  useEffect(() => {
    if (!active) playback.current?.cancel();
  }, [active]);

  useEffect(() => () => {
    playback.current?.cancel();
    if (context.current) void context.current.close();
  }, []);

  useLayoutEffect(() => {
    if (result) resultStatus.current?.focus({ preventScroll: true });
  }, [result]);

  function observe(mode: "heard" | "paper") {
    setResult(mode);
    onObserved();
  }

  async function playPair() {
    if (!guess || !replacement || playback.current) return;
    const cancelNotes: (() => void)[] = [];
    const current = {
      cancel() {
        cancelNotes.forEach((cancelNote) => cancelNote());
        if (playback.current === current) {
          playback.current = null;
          setPlaying(false);
        }
      },
    };
    playback.current = current;
    area.current?.querySelector("audio")?.pause();
    setPlaying(true);
    setAudioError(false);

    try {
      const player = context.current ??= new AudioContext();
      await player.resume();
      if (playback.current !== current) return;

      let start = player.currentTime + 0.035;
      for (const [index, [frequency, duration]] of [baseline, changed].entries()) {
        const tone = player.createOscillator();
        const volume = player.createGain();
        const end = start + duration / 1000;
        tone.frequency.value = frequency;
        tone.connect(volume).connect(player.destination);
        volume.gain.setValueAtTime(0, start);
        volume.gain.linearRampToValueAtTime(0.09, start + 0.01);
        volume.gain.setValueAtTime(0.09, end - 0.015);
        volume.gain.linearRampToValueAtTime(0, end);
        const disconnect = () => {
          tone.disconnect();
          volume.disconnect();
        };
        tone.onended = () => {
          disconnect();
          if (index === 1 && playback.current === current) {
            playback.current = null;
            setPlaying(false);
            observe("heard");
          }
        };
        tone.start(start);
        tone.stop(end);
        cancelNotes.push(() => {
          tone.onended = null;
          tone.stop();
          disconnect();
        });
        start = end + 0.45;
      }
    } catch {
      if (playback.current !== current) return;
      current.cancel();
      setAudioError(true);
    }
  }

  function retry() {
    setGuess(undefined);
    setReplacement(undefined);
    setResult(undefined);
    setAudioError(false);
  }

  return (
    <div ref={area} className="space-y-3">
      <p className="text-xs font-semibold text-slate-600">浏览器蜂鸣 · 可用纸卡或口述参与</p>
      <div className={stage.comic ? "grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start" : ""}>
        {stage.comic && <LessonComic comic={stage.comic} taskName="暗号任务" />}
        <div className="space-y-3">
          <p className="text-base leading-relaxed text-slate-800 sm:text-lg">{stage.task}</p>

          {!result && (
            <>
              <fieldset className="space-y-2" disabled={playing}>
                <legend className="font-bold text-[#172444]">先猜两声哪里会不同？</legend>
                <div className="flex flex-wrap gap-2">
                  {["高低变了", "长短变了", "高低和长短都变了", "一样", paperGuess].map((answer) => (
                    <button key={answer} type="button" className={outline} aria-pressed={guess === answer} onClick={() => setGuess(answer)}>{answer}</button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="space-y-2" disabled={!guess || playing}>
                <legend className="font-bold text-[#172444]">换一张数字卡</legend>
                <dl className="grid max-w-xl grid-cols-2 gap-2">
                  {baseline.map((value, slot) => (
                    <div key={slot} className="min-w-0 rounded-xl border border-amber-200 bg-amber-50 p-2.5">
                      <dt className="text-sm font-semibold text-amber-950">第 {slot + 1} 张{choices[slot].length === 0 && " · 保持原样"}</dt>
                      <dd className="text-xl font-black tabular-nums text-[#172444]">{changed[slot]}</dd>
                      <dd className="mt-2 flex flex-wrap gap-2">
                        {choices[slot].map((choice) => (
                          <button key={choice} type="button" className={outline}
                            aria-label={`把第 ${slot + 1} 张换成 ${choice}`}
                            aria-pressed={replacement?.slot === slot && replacement.value === choice}
                            onClick={() => setReplacement({ slot, value: choice })}>{choice}</button>
                        ))}
                      </dd>
                      {replacement?.slot === slot && <dd className="mt-1 text-xs text-slate-700">原来是 {value}</dd>}
                    </div>
                  ))}
                </dl>
              </fieldset>
            </>
          )}

          <div className="flex flex-wrap gap-2">
            <button type="button" className={primary} disabled={!guess || !replacement || playing} onClick={() => void playPair()}>
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              {playing ? "正在播放两声" : result ? "重听两声" : "播放两声"}
            </button>
            {!result && <button type="button" className={outline} disabled={!guess || !replacement || playing} onClick={() => observe("paper")}>用纸卡看示意</button>}
            {result && <button type="button" className={outline} disabled={playing} onClick={retry}>再试一次</button>}
          </div>
          {audioError && <p role="status" className="text-sm text-rose-800">声音暂时播不出。可以重试，或请老师用纸卡、EV3 对照。</p>}
        </div>
      </div>

      {result && replacement && (
        <div className="space-y-2">
          <p ref={resultStatus} tabIndex={-1} role="status" className="text-sm font-bold text-blue-950">
            {guess === paperGuess ? "已记录口头或纸卡预测" : `我的预测 · ${guess}`} · 第 {replacement.slot + 1} 张卡改成了 {replacement.value}
          </p>
          <div className={reference ? "grid gap-2 md:grid-cols-2" : ""}>
            {reference && <ToneComparison title={reference.title} baseline={baseline} changed={reference.changed} />}
            <ToneComparison title="这次 · 原声和新声" baseline={baseline} changed={changed} mode={result} />
          </div>
          {goal && <p className="font-semibold text-[#172444]">{goalReached ? goal.success : goal.hint}</p>}
          <p className="text-sm text-slate-700">{stage.discuss}</p>
        </div>
      )}
    </div>
  );
}
