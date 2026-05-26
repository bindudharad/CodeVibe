"use client";

import { motion } from "framer-motion";
import type { ExecutionStep } from "@/visualization-engine";

export function ExecutionTimeline({ steps, activeIndex }: { steps: ExecutionStep[]; activeIndex: number }) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/25 p-3">
      <div className="mb-3 flex items-center justify-between text-xs font-bold uppercase tracking-[0.2em] text-ink/50">
        <span>Execution Timeline</span>
        <span>{activeIndex + 1}/{Math.max(steps.length, 1)}</span>
      </div>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
        {steps.map((step, index) => {
          const active = index === activeIndex;
          return (
            <motion.div
              key={step.id}
              animate={{ scale: active ? 1.06 : 1 }}
              className={`h-12 rounded-md border p-2 text-[10px] font-bold ${
                active
                  ? "border-cyanPulse bg-cyanPulse/15 text-cyanPulse shadow-glow"
                  : "border-white/10 bg-white/[0.045] text-ink/50"
              }`}
            >
              <span className="block truncate">{step.timelineLabel || step.kind}</span>
              <span className="block text-[9px] opacity-70">L{step.line}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
