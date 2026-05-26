import { Rocket, Target } from "lucide-react";

export function StoryMissionPanel() {
  return (
    <section className="glass rounded-lg p-5">
      <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
        <Rocket size={18} className="text-pinkPulse" />
        Coding Story Mode
      </div>
      <h3 className="text-2xl font-black text-white">Mission: Escape the Signal Maze</h3>
      <p className="mt-3 leading-7 text-ink/70">
        A tiny explorer bot has six energy cells. Count the cells powerful enough to open the gate, then replay the loop as a mission route.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {["Find signal cells", "Avoid skipped indexes", "Unlock boss loop"].map((item) => (
          <div key={item} className="rounded-lg border border-white/10 bg-white/[0.05] p-3 text-sm font-bold text-ink/75">
            <Target className="mb-2 text-cyanPulse" size={17} />
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
