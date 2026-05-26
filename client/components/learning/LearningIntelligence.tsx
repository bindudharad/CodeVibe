"use client";

import { useQuery } from "@tanstack/react-query";
import { BrainCircuit, Flame, Gauge, Map } from "lucide-react";
import { fetchLearningProfile } from "@/services/ecosystem";

const fallback = {
  weakTopics: ["Loop boundaries", "Recursion base cases", "Graph visited sets"],
  roadmap: ["Array tracing", "Two pointers", "Recursion trees", "BFS missions"],
  heatmap: [
    { label: "Arrays", score: 86 },
    { label: "Loops", score: 72 },
    { label: "Trees", score: 41 },
    { label: "Graphs", score: 38 }
  ],
  solvingSpeed: "7m 42s",
  mistakeFrequency: "2.1 per quest"
};

export function LearningIntelligence() {
  const profile = useQuery({
    queryKey: ["learning-profile"],
    queryFn: fetchLearningProfile,
    staleTime: 60_000
  });
  const data = profile.data || fallback;

  return (
    <section className="glass rounded-lg p-5">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyanPulse">Smart Learning System</p>
          <h2 className="text-2xl font-black text-white">Personal AI roadmap</h2>
        </div>
        <span className="rounded-md bg-mint/10 px-3 py-1 text-xs font-bold text-mint">Adaptive</span>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-lg border border-white/10 bg-black/20 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><BrainCircuit size={17} className="text-pinkPulse" /> Weak Topics</div>
          <div className="space-y-2">
            {data.weakTopics.map((topic: string) => <p key={topic} className="rounded-md bg-white/[0.055] px-3 py-2 text-sm text-ink/72">{topic}</p>)}
          </div>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/20 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><Map size={17} className="text-cyanPulse" /> Study Plan</div>
          <ol className="space-y-2">
            {data.roadmap.map((item: string, index: number) => <li key={item} className="text-sm text-ink/72">{index + 1}. {item}</li>)}
          </ol>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/20 p-4">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><Gauge size={17} className="text-mint" /> Skill Heatmap</div>
          <div className="space-y-3">
            {data.heatmap.map((skill: { label: string; score: number }) => (
              <div key={skill.label}>
                <div className="mb-1 flex justify-between text-xs font-bold text-ink/60"><span>{skill.label}</span><span>{skill.score}%</span></div>
                <div className="h-2 rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-cyanPulse to-mint" style={{ width: `${skill.score}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <p className="rounded-lg border border-white/10 bg-white/[0.045] p-3 text-sm text-ink/70"><Flame className="mr-2 inline text-solar" size={16} />Solving speed: {data.solvingSpeed}</p>
        <p className="rounded-lg border border-white/10 bg-white/[0.045] p-3 text-sm text-ink/70">Mistake frequency: {data.mistakeFrequency}</p>
      </div>
    </section>
  );
}
