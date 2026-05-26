"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export function QuestCard({
  icon: Icon,
  title,
  copy,
  reward
}: {
  icon: LucideIcon;
  title: string;
  copy: string;
  reward: string;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-lg p-5"
    >
      <div className="mb-5 flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-cyanPulse">
          <Icon size={22} />
        </span>
        <span className="rounded-md border border-solar/30 bg-solar/10 px-3 py-1 text-xs font-bold text-solar">{reward}</span>
      </div>
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-ink/68">{copy}</p>
    </motion.article>
  );
}
