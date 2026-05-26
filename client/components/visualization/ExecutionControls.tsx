"use client";

import { Pause, Play, RotateCcw, SkipBack, SkipForward, Zap } from "lucide-react";
import { NeonButton } from "@/components/ui/NeonButton";

export function ExecutionControls({
  playing,
  progress,
  speed,
  onPlay,
  onNext,
  onPrevious,
  onReset,
  onSpeed
}: {
  playing: boolean;
  progress: number;
  speed: number;
  onPlay: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onReset: () => void;
  onSpeed: (speed: number) => void;
}) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/25 p-3">
      <div className="mb-3 h-2 overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-gradient-to-r from-cyanPulse via-mint to-pinkPulse transition-all" style={{ width: `${progress}%` }} />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button aria-label="Previous step" onClick={onPrevious} className="rounded-lg bg-white/10 p-3 text-ink hover:text-cyanPulse">
          <SkipBack size={18} />
        </button>
        <NeonButton onClick={onPlay} className="min-h-10 px-4 py-2">
          {playing ? <Pause size={18} /> : <Play size={18} />}
          {playing ? "Pause" : "Play"}
        </NeonButton>
        <button aria-label="Next step" onClick={onNext} className="rounded-lg bg-white/10 p-3 text-ink hover:text-cyanPulse">
          <SkipForward size={18} />
        </button>
        <button aria-label="Reset trace" onClick={onReset} className="rounded-lg bg-white/10 p-3 text-ink hover:text-cyanPulse">
          <RotateCcw size={18} />
        </button>
        <label className="ml-auto flex min-w-48 items-center gap-3 text-xs font-bold uppercase tracking-wider text-ink/60">
          <Zap size={16} className="text-solar" />
          Speed
          <input
            type="range"
            min="250"
            max="1500"
            step="50"
            value={speed}
            onChange={(event) => onSpeed(Number(event.target.value))}
            className="w-full accent-cyanPulse"
          />
        </label>
      </div>
    </div>
  );
}
