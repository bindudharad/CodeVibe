"use client";

import { Download, Film, Rewind, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ExecutionStep } from "@/visualization-engine";

export function ReplayExportPanel({ steps }: { steps: ExecutionStep[] }) {
  function exportReplay() {
    const payload = JSON.stringify({ title: "CodeVibe Replay", steps, exportedAt: new Date().toISOString() }, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "codevibe-replay.json";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section className="glass rounded-lg p-4">
      <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
        <Film size={18} className="text-cyanPulse" />
        Code Replay Studio
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Button variant="ghost" size="sm"><Rewind size={16} /> Rewind</Button>
        <Button variant="ghost" size="sm"><Film size={16} /> Frame</Button>
        <Button variant="ghost" size="sm" onClick={exportReplay}><Download size={16} /> Export</Button>
        <Button variant="ghost" size="sm"><Share2 size={16} /> Share</Button>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink/62">
        Saves execution history as replay data today; video clip rendering can plug into this same timeline later.
      </p>
    </section>
  );
}
