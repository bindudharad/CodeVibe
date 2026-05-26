"use client";

import { motion } from "framer-motion";

export function VariableTracker({ variables }: { variables: Record<string, string | number | boolean> }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {Object.entries(variables).map(([name, value]) => (
        <motion.div
          key={`${name}-${value}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg border border-white/10 bg-white/[0.055] p-3"
        >
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink/50">{name}</p>
          <p className="mt-2 truncate text-lg font-black text-mint">{String(value)}</p>
        </motion.div>
      ))}
    </div>
  );
}
