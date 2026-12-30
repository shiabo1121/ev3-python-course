import { useState } from "react";
import { ArrowLeftRight, Play } from "lucide-react";
import LessonSignalDemo, { SignalCards } from "@/components/LessonSignalDemo";
import { lesson01SignalDemo } from "@/data/lessons/lesson-01";

const { actions, sequences } = lesson01SignalDemo;
const firstActions = ["light", "beep"] as const;
type Prediction = typeof firstActions[number] | "spoken";

export default function LessonSignalExperiment({ swapCards = false, onObserved }: {
  swapCards?: boolean;
  onObserved: () => void;
}) {
  const [version, setVersion] = useState<keyof typeof sequences>("A");
  const [prediction, setPrediction] = useState<Prediction>();
  const [playCount, setPlayCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [firstStepsOnly, setFirstStepsOnly] = useState(false);
  const sequence = sequences[version];
  const needsSwap = swapCards && version === "A";
  const experimentLabel = `${version} 信号的动作顺序`;

  function resetPlayback() {
    setPlayCount(0);
    setFinished(false);
    setFirstStepsOnly(false);
  }

  function swap() {
    setVersion(version === "A" ? "B" : "A");
    setPrediction(undefined);
    resetPlayback();
  }

  function predict(value: Prediction) {
    if (value === prediction) return;
    setPrediction(value);
    resetPlayback();
  }

  function play() {
    setFinished(false);
    setFirstStepsOnly(false);
    setPlayCount((count) => count + 1);
  }

  function finish() {
    setFinished(true);
    onObserved();
  }

  return (
    <div className={`grid items-start gap-4 md:grid-cols-2 ${swapCards ? "md:gap-5" : "md:gap-8"}`}>
      <div className="space-y-3">
        {swapCards && (
          <>
            <p className="text-base leading-relaxed text-slate-700 sm:text-lg">只交换前两张卡，最后一张留在原位。</p>
            <SignalCards sequence={sequence} label="可以交换的动作卡" fixedScreen />
            <button type="button" onClick={swap} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-100 px-3 font-bold text-amber-950 hover:bg-amber-200">
              <ArrowLeftRight className="h-5 w-5" aria-hidden="true" /> 交换前两张卡
            </button>
          </>
        )}
        <fieldset disabled={needsSwap} className="min-w-0 space-y-2 disabled:opacity-55">
          <legend className="mb-2 text-lg font-black text-[#172444]">{swapCards ? "换好后，哪个动作先发生？" : "A 信号会从哪个动作开始？"}</legend>
          <div className="grid grid-cols-2 gap-2">
            {firstActions.map((action) => (
              <button key={action} type="button" onClick={() => predict(action)} aria-pressed={prediction === action} className="min-h-12 rounded-xl border border-slate-300 bg-white px-2 font-bold text-[#172444] hover:border-blue-500 aria-pressed:border-blue-700 aria-pressed:bg-blue-50 aria-pressed:ring-1 aria-pressed:ring-blue-700">
                {action === "light" ? "灯先亮" : "嘀声先响"}
              </button>
            ))}
          </div>
          <button type="button" aria-pressed={prediction === "spoken"} onClick={() => predict("spoken")} className="min-h-11 rounded-lg px-2 text-sm font-semibold text-blue-800 underline underline-offset-4 aria-pressed:bg-blue-100">
            我已举卡或口头猜过
          </button>
        </fieldset>
      </div>

      <div className="min-w-0 rounded-2xl border border-amber-100 bg-white p-3 sm:p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <p className="font-black text-[#172444]">{version} 信号</p>
          <p className="text-xs text-slate-600">网页模拟 · 蜂鸣用图标表示</p>
        </div>
        {playCount > 0 ? (
          <LessonSignalDemo key={playCount} sequence={sequence} label={experimentLabel} onComplete={finish} />
        ) : (
          <SignalCards sequence={sequence} revealed={0} label={experimentLabel} />
        )}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button type="button" onClick={play} disabled={!prediction || needsSwap} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#172444] px-3 font-bold text-white hover:bg-[#283a63] disabled:opacity-50">
            <Play className="h-4 w-4" aria-hidden="true" /> {playCount ? "重播" : "播放"} {version} 信号
          </button>
          {swapCards && finished && (
            <button type="button" aria-pressed={firstStepsOnly} onClick={() => setFirstStepsOnly(!firstStepsOnly)} className="min-h-11 rounded-xl border border-blue-200 px-3 text-sm font-bold text-blue-900 hover:bg-blue-50">
              {firstStepsOnly ? "看完整顺序" : "只看第一步"}
            </button>
          )}
        </div>
        {finished && (
          <p role="status" className="mt-2 rounded-lg bg-slate-100 px-3 py-2 font-semibold text-slate-800">
            {prediction && prediction !== "spoken" && <span>我猜先「{actions[prediction]}」。</span>}
            第一张卡是「{actions[sequence[0]]}」。
          </p>
        )}
      </div>

      {swapCards && finished && (
        <div className="grid grid-cols-2 gap-3 md:col-span-2">
          {(["A", "B"] as const).map((signal) => (
            <div key={signal} className="min-w-0 rounded-xl border border-amber-200 bg-amber-50 p-2 sm:p-3">
              <p className="mb-1 text-sm font-black text-[#172444]">{signal} 信号</p>
              <SignalCards sequence={firstStepsOnly ? sequences[signal].slice(0, 1) : sequences[signal]} label={`${signal} 信号对照`} />
            </div>
          ))}
          <p className="col-span-2 text-sm font-semibold text-slate-700 sm:text-base">两条都显示 OK。指一指，哪两张卡换了位置？</p>
        </div>
      )}
    </div>
  );
}
