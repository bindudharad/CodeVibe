"use client";

import Link from "next/link";
import { Github, Mail, ShieldCheck } from "lucide-react";
import { NavBar } from "@/components/dashboard/NavBar";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { NeonButton } from "@/components/ui/NeonButton";

export default function LoginPage() {
  return (
    <main>
      <NavBar />
      <section className="mx-auto grid min-h-[calc(100vh-74px)] max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1fr]">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-cyanPulse">Pilot profile</p>
          <h1 className="text-4xl font-black leading-tight text-white sm:text-6xl">Save streaks, quests, and visual traces.</h1>
          <p className="mt-5 text-lg leading-8 text-ink/70">
            Supabase auth hooks are ready for production keys. The MVP keeps the flow smooth so users can jump straight into the simulator.
          </p>
        </div>
        <GlassPanel className="p-6">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-lg bg-cyanPulse/12 text-cyanPulse shadow-glow">
            <ShieldCheck size={28} />
          </div>
          <h2 className="text-2xl font-black text-white">Enter CodeVibe</h2>
          <div className="mt-6 space-y-4">
            <label className="block text-sm font-bold text-ink/78">
              Email
              <span className="mt-2 flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.055] px-4 py-3">
                <Mail size={18} className="text-cyanPulse" />
                <input className="w-full bg-transparent text-white outline-none" placeholder="pilot@codevibe.dev" type="email" />
              </span>
            </label>
            <label className="block text-sm font-bold text-ink/78">
              Password
              <span className="mt-2 flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.055] px-4 py-3">
                <input className="w-full bg-transparent text-white outline-none" placeholder="••••••••" type="password" />
              </span>
            </label>
            <Link href="/problems/array-pulse" className="block">
              <NeonButton className="w-full">Continue</NeonButton>
            </Link>
            <button className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/[0.055] px-4 py-3 text-sm font-bold text-white hover:border-pinkPulse/50">
              <Github size={18} />
              Continue with GitHub
            </button>
          </div>
        </GlassPanel>
      </section>
    </main>
  );
}
