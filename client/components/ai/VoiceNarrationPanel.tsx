"use client";

import { Mic2, Volume2 } from "lucide-react";
import type { ExecutionStep } from "@/visualization-engine";

export function VoiceNarrationPanel({ steps, activeIndex }: { steps: ExecutionStep[]; activeIndex: number }) {
  return (
    <div className="rounded-lg border border-cyanPulse/20 bg-cyanPulse/10 p-4">
      <div className="mb-3 flex items-center gap-2 text-sm font-bold text-cyanPulse">
        <Mic2 size={17} />
        Narration Timeline
      </div>
      <div className="space-y-2">
        {steps.slice(0, 5).map((step, index) => (
          <div
            key={step.id}
            className={`rounded-md border px-3 py-2 text-sm ${
              activeIndex === index ? "border-cyanPulse bg-cyanPulse/15 text-white" : "border-white/10 bg-black/20 text-ink/60"
            }`}
          >
            <span className="mr-2 inline-flex text-cyanPulse"><Volume2 size={14} /></span>
            {step.narration}
          </div>
        ))}
      </div>
    </div>
  );
}
