"use client";

import { useEffect, useRef } from "react";
import { Bot, GitBranch, TerminalSquare } from "lucide-react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import type { ExecutionStep } from "@/lib/executionEngine";
import { useExecutionPlayer } from "@/hooks/useExecutionPlayer";
import { ArrayVisualizer } from "@/components/visualization/ArrayVisualizer";
import { VariableTracker } from "@/components/visualization/VariableTracker";
import { RecursionStack } from "@/components/visualization/RecursionStack";
import { ExecutionControls } from "@/components/visualization/ExecutionControls";
import { ExecutionTimeline } from "@/components/visualization/ExecutionTimeline";
import { MemorySimulator } from "@/components/visualization/MemorySimulator";

export function ExecutionPanel({
  steps,
  output,
  activeIndex,
  onStepChange
}: {
  steps: ExecutionStep[];
  output: string;
  activeIndex?: number;
  onStepChange?: (step: ExecutionStep, index: number) => void;
}) {
  const player = useExecutionPlayer(steps);
  const step = player.currentStep;
  const timelineIndex = activeIndex ?? player.index;
  const onStepChangeRef = useRef(onStepChange);

  useEffect(() => {
    onStepChangeRef.current = onStepChange;
  }, [onStepChange]);

  useEffect(() => {
    if (step) onStepChangeRef.current?.(step, player.index);
  }, [player.index, step]);

  return (
    <GlassPanel className="scanline panel-grid min-h-[620px] p-4 shadow-[0_0_40px_rgba(32,247,255,0.08)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-pinkPulse">Live Runtime</p>
          <h2 className="text-xl font-black text-white">Execution Cinema</h2>
        </div>
        <span className="rounded-md border border-cyanPulse/30 bg-cyanPulse/10 px-3 py-1 text-xs font-bold text-cyanPulse">
          Line {step?.line ?? "-"}
        </span>
      </div>

      {step ? (
        <div className="space-y-4">
          <div className="rounded-lg border border-white/10 bg-black/30 p-4">
            <div className="mb-2 flex items-center gap-2 text-sm font-bold text-white">
              <GitBranch size={17} className="text-cyanPulse" />
              {step.title}
            </div>
            <p className="text-sm leading-6 text-ink/72">{step.narration}</p>
          </div>

          <ArrayVisualizer values={step.array} activeIndex={step.activeIndex} />
          <VariableTracker variables={step.variables} />
          <ExecutionTimeline steps={steps} activeIndex={timelineIndex} />

          <div className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
            <RecursionStack stack={step.stack} />
            <div className="rounded-lg border border-mint/20 bg-mint/10 p-4">
              <div className="mb-2 flex items-center gap-2 text-sm font-bold text-mint">
                <Bot size={18} />
                AI Mentor Signal
              </div>
              <p className="text-sm leading-6 text-ink/76">{step.insight || "No issue detected in this step. Keep tracing the state changes."}</p>
            </div>
          </div>

          <MemorySimulator memory={step.memory} queue={step.queue} />

          <ExecutionControls
            playing={player.playing}
            progress={player.progress}
            speed={player.speed}
            onPlay={() => player.setPlaying(!player.playing)}
            onNext={player.next}
            onPrevious={player.previous}
            onReset={player.reset}
            onSpeed={player.setSpeed}
          />

          <div className="rounded-lg border border-white/10 bg-black/35 p-4">
            <div className="mb-2 flex items-center gap-2 text-sm font-bold text-white">
              <TerminalSquare size={17} className="text-solar" />
              Output Stream
            </div>
            <pre className="whitespace-pre-wrap text-sm text-ink/75">{output || "Run the code to open the output channel."}</pre>
          </div>
        </div>
      ) : (
        <div className="flex min-h-[500px] items-center justify-center text-center text-ink/60">
          Run code to generate a visual trace.
        </div>
      )}
    </GlassPanel>
  );
}
