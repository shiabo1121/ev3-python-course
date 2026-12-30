import { useRef, useState, useEffect } from "react";
import { Play, Pause, Volume2 } from "lucide-react";

interface AudioPlayerProps {
  src: string;
  title?: string;
  compact?: boolean;
}

export default function AudioPlayer({ src, title = "课程讲解音频", compact = false }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [failed, setFailed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const onPlay = () => {
      document.querySelectorAll<HTMLMediaElement>("audio, video").forEach((item) => {
        if (item !== audio && !item.paused) item.pause();
      });
      setIsPlaying(true);
    };
    const onPause = () => setIsPlaying(false);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const togglePlay = async () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      try {
        setFailed(false);
        await audioRef.current.play();
      } catch {
        setFailed(true);
        setIsPlaying(false);
      }
    }
  };

  const formatTime = (t: number) => {
    if (isNaN(t)) return "0:00";
    const mins = Math.floor(t / 60);
    const secs = Math.floor(t % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  if (compact) {
    return (
      <div>
        <audio ref={audioRef} src={src} preload="none" />
        <button
          type="button"
          onClick={togglePlay}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 text-sm font-semibold text-blue-800 hover:bg-blue-100"
        >
          {isPlaying ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Volume2 className="h-4 w-4" aria-hidden="true" />}
          {isPlaying ? "暂停播放" : title}
        </button>
        {failed && <p role="status" className="mt-2 text-sm">声音暂时播不出，请再试一次或读图下的对白。</p>}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-xl px-4 py-3">
      <audio ref={audioRef} src={src} preload="metadata" />

      <button
        type="button"
        onClick={togglePlay}
        className="flex-shrink-0 w-10 h-10 bg-blue-500 hover:bg-blue-600 text-white rounded-full flex items-center justify-center transition-colors shadow-sm"
        aria-label={isPlaying ? "暂停课程音频" : "播放课程音频"}
      >
        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <Volume2 className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-sm font-medium text-blue-700 truncate">{title}</span>
          {failed && <span role="status" className="text-sm text-red-700">播放失败，请重试。</span>}
        </div>

        {/* Progress bar */}
        <div className="w-full bg-blue-200 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-blue-500 h-full rounded-full transition-all duration-100"
            style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
          />
        </div>

        <div className="flex justify-between mt-0.5">
          <span className="text-[10px] text-blue-400">{formatTime(currentTime)}</span>
          <span className="text-[10px] text-blue-400">{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
}
