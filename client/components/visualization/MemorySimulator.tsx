"use client";

import { motion } from "framer-motion";
import type { MemoryCell } from "@/visualization-engine";

export function MemorySimulator({ memory = [], queue = [] }: { memory?: MemoryCell[]; queue?: string[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <div className="rounded-lg border border-white/10 bg-black/25 p-4">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-ink/50">Memory</p>
        <div className="space-y-2">
          {memory.map((cell) => (
            <motion.div
              key={`${cell.address}-${cell.label}`}
              animate={{ borderColor: cell.active ? "rgba(88,245,180,0.8)" : "rgba(255,255,255,0.1)" }}
              className="flex items-center justify-between rounded-md border bg-white/[0.045] px-3 py-2 text-sm"
            >
              <span className="font-mono text-cyanPulse/80">{cell.address}</span>
              <span className="text-ink/65">{cell.label}</span>
              <strong className="text-white">{cell.value}</strong>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="rounded-lg border border-white/10 bg-black/25 p-4">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-ink/50">Queue Preview</p>
        <div className="flex min-h-14 flex-wrap gap-2">
          {queue.length ? queue.map((item, index) => (
            <motion.span
              key={`${item}-${index}`}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              className="rounded-md border border-pinkPulse/25 bg-pinkPulse/10 px-3 py-2 text-sm font-bold text-pinkPulse"
            >
              {item}
            </motion.span>
          )) : <span className="text-sm text-ink/50">Queue drained.</span>}
        </div>
      </div>
    </div>
  );
}
