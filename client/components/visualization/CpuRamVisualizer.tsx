"use client";

import { motion } from "framer-motion";
import { Cpu } from "lucide-react";

export function CpuRamVisualizer() {
  return (
    <section className="glass rounded-lg p-4 [perspective:900px]">
      <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
        <Cpu size={18} className="text-mint" />
        CPU + RAM Simulation
      </div>
      <div className="grid gap-4 md:grid-cols-[0.8fr_1fr]">
        <motion.div
          animate={{ rotateX: [0, 5, 0], rotateY: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
          className="relative flex aspect-square items-center justify-center rounded-lg border border-mint/30 bg-mint/10 shadow-glow [transform-style:preserve-3d]"
        >
          <div className="absolute inset-5 rounded-lg border border-cyanPulse/25" />
          <strong className="text-3xl text-mint">CPU</strong>
        </motion.div>
        <div className="grid grid-cols-4 gap-2">
          {Array.from({ length: 16 }).map((_, index) => (
            <motion.div
              key={index}
              animate={{ opacity: index % 3 === 0 ? [0.35, 0.78, 0.35] : 0.48 }}
              transition={{ repeat: Infinity, duration: 3.8, delay: index * 0.05 }}
              className="aspect-square rounded-md border border-white/10 bg-white/[0.055]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
