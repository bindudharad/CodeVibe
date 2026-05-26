"use client";

import { MessageSquare, Mic, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function InterviewModePanel() {
  return (
    <section className="glass rounded-lg p-5">
      <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
        <MessageSquare size={18} className="text-mint" />
        AI Interview Mode
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-white/10 bg-black/20 p-4">
          <Mic className="mb-3 text-cyanPulse" size={20} />
          <p className="font-bold text-white">Voice interview</p>
          <p className="mt-2 text-sm leading-6 text-ink/62">Practice explaining the loop before touching code.</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/20 p-4">
          <Timer className="mb-3 text-solar" size={20} />
          <p className="font-bold text-white">Timed rounds</p>
          <p className="mt-2 text-sm leading-6 text-ink/62">Simulate coding pressure with calm mentor feedback.</p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/20 p-4">
          <MessageSquare className="mb-3 text-pinkPulse" size={20} />
          <p className="font-bold text-white">Communication score</p>
          <p className="mt-2 text-sm leading-6 text-ink/62">Measure clarity, tradeoffs, and edge-case thinking.</p>
        </div>
      </div>
      <Button className="mt-4" variant="mint">Start Mock Interview</Button>
    </section>
  );
}
