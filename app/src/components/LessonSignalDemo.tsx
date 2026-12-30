import { useEffect, useState } from "react";
import { Lightbulb, LockKeyhole, Monitor, Volume2 } from "lucide-react";
import { lesson01SignalDemo } from "@/data/lessons/lesson-01";

export type SignalAction = keyof typeof lesson01SignalDemo.actions;

const styles = {
  light: { icon: Lightbulb, color: "border-emerald-200 bg-emerald-50 text-emerald-950" },
  beep: { icon: Volume2, color: "border-amber-200 bg-amber-50 text-amber-950" },
  screen: { icon: Monitor, color: "border-sky-200 bg-sky-50 text-sky-950" },
};

export function SignalCards({ sequence, revealed = sequence.length, label, fixedScreen = false }: {
  sequence: readonly SignalAction[];
  revealed?: number;
  label: string;
  fixedScreen?: boolean;
}) {
  return (
    <ol aria-label={label} className="grid grid-cols-3 gap-2 sm:gap-3">
      {sequence.map((action, index) => {
        const visible = index < revealed;
        const { icon: Icon, color } = styles[action];
        return (
          <li key={index} className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl border px-1 py-1.5 text-center text-sm font-bold sm:text-base ${visible ? color : "border-dashed border-slate-300 bg-slate-50 text-slate-600"}`}>
            {visible && <Icon className="h-4 w-4" aria-hidden="true" />}
            <span>{visible ? lesson01SignalDemo.actions[action] : `第 ${index + 1} 步`}</span>
            {visible && fixedScreen && action === "screen" && (
              <span className="flex items-center gap-1 text-xs font-medium"><LockKeyhole className="h-3 w-3" aria-hidden="true" />固定</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export default function LessonSignalDemo({ sequence, label, onComplete }: {
  sequence: readonly SignalAction[];
  label: string;
  onComplete?: () => void;
}) {
  const [revealed, setRevealed] = useState(1);

  useEffect(() => {
    if (revealed >= sequence.length) return;
    const timer = window.setTimeout(() => {
      const next = revealed + 1;
      setRevealed(next);
      if (next === sequence.length) onComplete?.();
    }, 650);
    return () => window.clearTimeout(timer);
  }, [onComplete, revealed, sequence.length]);

  return (
    <>
      <SignalCards sequence={sequence} revealed={revealed} label={label} />
      <p role="status" className="sr-only">第 {revealed} 步，{lesson01SignalDemo.actions[sequence[revealed - 1]]}</p>
    </>
  );
}
