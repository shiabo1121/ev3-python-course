import { useEffect, useRef, useState } from "react";
import { Square, Volume2 } from "lucide-react";
import { finishReading, isReading, startReading, stopReading } from "./reading";

export default function ReadAloud({ text, label }: { text: string; label: string }) {
  const [voice, setVoice] = useState<SpeechSynthesisVoice>();
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const utterance = useRef<SpeechSynthesisUtterance | undefined>(undefined);

  useEffect(() => {
    const engine = window.speechSynthesis;
    if (!engine || !window.SpeechSynthesisUtterance) return;
    const refresh = () => setVoice(engine.getVoices().find(
      (v) => v.localService && /^zh[-_](CN|Hans)/i.test(v.lang),
    ));
    const reset = () => setPlaying(false);
    refresh();
    engine.addEventListener("voiceschanged", refresh);
    window.addEventListener("course-reading-stopped", reset);
    return () => {
      engine.removeEventListener("voiceschanged", refresh);
      window.removeEventListener("course-reading-stopped", reset);
      if (isReading(utterance.current)) stopReading();
    };
  }, []);

  if (!voice) return null;

  function toggle() {
    stopReading();
    if (playing || !voice) return;
    const reading = new SpeechSynthesisUtterance(text);
    reading.voice = voice;
    reading.lang = voice.lang;
    reading.rate = 0.95;
    reading.onend = reading.onerror = (event: Event) => {
      if (!isReading(reading)) return;
      finishReading();
      setPlaying(false);
      setFailed(event.type === "error");
    };
    utterance.current = reading;
    setFailed(false);
    setPlaying(true);
    startReading(reading);
  }

  return (
    <div>
      <button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#172444] px-4 text-sm font-bold text-white" onClick={toggle}>
        {playing ? <Square size={16} aria-hidden /> : <Volume2 size={16} aria-hidden />}
        {playing ? "停止朗读" : label}
      </button>
      {failed && <p role="status">朗读暂时不可用，请和搭档一起读文字。</p>}
    </div>
  );
}
