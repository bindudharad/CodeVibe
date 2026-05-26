"use client";

import { motion } from "framer-motion";
import { Layers } from "lucide-react";

export function RecursionStack({ stack }: { stack: string[] }) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/20 p-4">
      <div className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
        <Layers size={17} className="text-pinkPulse" />
        Call Stack
      </div>
      <div className="space-y-2">
        {stack.map((frame, index) => (
          <motion.div
            key={`${frame}-${index}`}
            initial={{ x: -16, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="rounded-md border border-pinkPulse/20 bg-pinkPulse/10 px-3 py-2 text-sm text-ink"
          >
            {frame}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
