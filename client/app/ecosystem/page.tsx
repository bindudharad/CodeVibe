import { NavBar } from "@/components/dashboard/NavBar";
import { LearningIntelligence } from "@/components/learning/LearningIntelligence";
import { MultiplayerDock } from "@/components/multiplayer/MultiplayerDock";
import { StoryMissionPanel } from "@/components/story/StoryMissionPanel";
import { InterviewModePanel } from "@/components/interview/InterviewModePanel";
import { SocialFeedPanel } from "@/components/social/SocialFeedPanel";
import { CpuRamVisualizer } from "@/components/visualization/CpuRamVisualizer";

export default function EcosystemPage() {
  return (
    <main>
      <NavBar />
      <section className="mx-auto max-w-7xl space-y-5 px-4 py-6 sm:px-6">
        <div className="glass rounded-lg p-6">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyanPulse">CodeVibe OS</p>
          <h1 className="mt-2 text-4xl font-black text-white">AI coding universe dashboard</h1>
          <p className="mt-3 max-w-3xl leading-7 text-ink/70">
            Learning intelligence, multiplayer rooms, story missions, interview training, social replays, and visual computing systems in one premium cockpit.
          </p>
        </div>
        <LearningIntelligence />
        <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
          <MultiplayerDock />
          <StoryMissionPanel />
        </div>
        <div className="grid gap-5 xl:grid-cols-2">
          <InterviewModePanel />
          <SocialFeedPanel />
        </div>
        <CpuRamVisualizer />
      </section>
    </main>
  );
}
