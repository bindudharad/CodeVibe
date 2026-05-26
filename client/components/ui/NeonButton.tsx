"use client";

import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type NeonButtonProps = HTMLMotionProps<"button"> & {
  children: ReactNode;
  tone?: "cyan" | "pink" | "mint";
};

const tones = {
  cyan: "from-cyanPulse to-blue-400 shadow-[0_0_26px_rgba(32,247,255,0.20)]",
  pink: "from-violet-400 to-cyanPulse shadow-[0_0_24px_rgba(124,91,255,0.18)]",
  mint: "from-cyanPulse to-mint shadow-[0_0_24px_rgba(88,245,180,0.18)]"
};

export function NeonButton({ children, tone = "cyan", className = "", ...props }: NeonButtonProps) {
  return (
    <motion.button
      whileHover={{ y: -1, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-r px-5 py-3 text-sm font-bold text-void transition disabled:cursor-not-allowed disabled:opacity-50 ${tones[tone]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
