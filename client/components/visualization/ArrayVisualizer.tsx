"use client";

import { motion } from "framer-motion";

export function ArrayVisualizer({ values, activeIndex }: { values: number[]; activeIndex?: number }) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
      {values.map((value, index) => {
        const active = index === activeIndex;
        return (
          <motion.div
            key={`${value}-${index}`}
            layout
            animate={{
              y: active ? -8 : 0,
              scale: active ? 1.04 : 1,
              borderColor: active ? "rgba(32,247,255,0.9)" : "rgba(255,255,255,0.13)"
            }}
            className="relative flex aspect-square flex-col items-center justify-center rounded-lg border bg-white/[0.06]"
          >
            <motion.span
              animate={{ opacity: active ? 1 : 0.32 }}
              className="absolute left-2 top-2 text-[10px] font-bold uppercase tracking-widest text-ink"
            >
              {index}
            </motion.span>
            <motion.strong
              animate={{ color: active ? "#20f7ff" : "#ffffff" }}
              className="text-2xl font-black"
            >
              {value}
            </motion.strong>
            {active ? <span className="absolute -bottom-2 h-1 w-8 rounded-full bg-cyanPulse shadow-[0_0_18px_rgba(32,247,255,0.35)]" /> : null}
          </motion.div>
        );
      })}
    </div>
  );
}
