"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Activity, Bot, Flame, Gem, GitGraph, Trophy } from "lucide-react";
import { NavBar } from "@/components/dashboard/NavBar";
import { QuestCard } from "@/components/dashboard/QuestCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { CodeParticles } from "@/components/dashboard/CodeParticles";
import { useGsapEntrance } from "@/animations/useGsapEntrance";

export default function HomePage() {
  const heroRef = useGsapEntrance<HTMLElement>();

  return (
    <main>
      <NavBar />
      <section ref={heroRef} className="relative mx-auto grid min-h-[calc(100vh-74px)] max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_0.92fr]">
        <CodeParticles />
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="mb-5 inline-flex rounded-md border border-cyanPulse/20 bg-cyanPulse/[0.07] px-3 py-2 text-xs font-bold uppercase tracking-[0.26em] text-cyanPulse">
            CodeVibe visual coding OS
          </p>
          <h1 className="max-w-4xl text-5xl font-black leading-[1.02] text-white sm:text-7xl">
            A calmer, smarter way to understand code.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink/72">
            CodeVibe turns execution into a live visual trace: code, state, mentor feedback, and cinematic playback in one focused workspace.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/problems/array-pulse">
              <NeonButton>
                <Activity size={18} />
                Enter Visual Lab
              </NeonButton>
            </Link>
            <Link href="/ecosystem">
              <NeonButton tone="pink">
                <Gem size={18} />
                Explore OS
              </NeonButton>
            </Link>
          </div>
          <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
            {[
              ["12,840", "XP earned"],
              ["18", "day streak"],
              ["43", "quests"]
            ].map(([value, label]) => (
              <div key={label} className="rounded-lg border border-white/10 bg-white/[0.055] p-4">
                <p className="text-2xl font-black text-white">{value}</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-ink/50">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="glass panel-grid rounded-lg p-5 shadow-[0_0_40px_rgba(32,247,255,0.12)]"
        >
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-cyanPulse">Live Trace</p>
              <h2 className="text-xl font-black text-white">Array Pulse Mission</h2>
            </div>
            <span className="rounded-md bg-cyanPulse/10 px-3 py-1 text-xs font-bold text-cyanPulse">Level 7</span>
          </div>
          <div className="grid grid-cols-6 gap-2">
            {[4, 9, 2, 11, 6, 3].map((value, index) => (
              <motion.div
                key={value}
                animate={{ y: index === 3 ? [-1, -8, -1] : 0 }}
                transition={{ repeat: Infinity, duration: 3.6, delay: index * 0.06, ease: "easeInOut" }}
                className={`flex aspect-square items-center justify-center rounded-lg border text-lg font-black ${
                  index === 3
                    ? "border-cyanPulse bg-cyanPulse/15 text-cyanPulse shadow-glow"
                    : "border-white/10 bg-white/[0.06] text-white"
                }`}
              >
                {value}
              </motion.div>
            ))}
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-black/25 p-4">
              <p className="text-xs uppercase tracking-widest text-ink/50">Variable</p>
              <p className="mt-2 text-2xl font-black text-cyanPulse">total = 2</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-black/25 p-4">
              <p className="text-xs uppercase tracking-widest text-ink/50">Mentor</p>
              <p className="mt-2 text-sm text-ink/74">Condition passes. Counter pulses forward.</p>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="quests" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-cyanPulse">Core System</p>
            <h2 className="mt-2 text-3xl font-black text-white">Everything supports the coding flow</h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <QuestCard icon={Bot} title="AI Logic Mentor" copy="Friendly diagnostics catch loop boundaries, infinite loops, missed edge cases, and risky conditions." reward="+400 XP" />
          <QuestCard icon={GitGraph} title="Execution Cinema" copy="Line highlights, array focus, variables, stack frames, and output move together as one trace." reward="+620 XP" />
          <QuestCard icon={Trophy} title="Quest Progression" copy="Levels, streaks, achievements, and missions make practice feel like a visual challenge." reward="+1 badge" />
        </div>
      </section>

      <section id="mentor" className="border-t border-white/10 bg-black/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold text-solar"><Flame size={17} /> Streak engine online</p>
            <h2 className="mt-2 text-2xl font-black text-white">Start with the Array Pulse quest.</h2>
          </div>
          <Link href="/problems/array-pulse">
            <NeonButton tone="mint">Open Problem Lab</NeonButton>
          </Link>
        </div>
      </section>
    </main>
  );
}
