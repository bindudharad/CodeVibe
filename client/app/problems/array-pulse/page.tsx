"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { AlertTriangle, BadgeCheck, Boxes, Play, Sparkles, Target } from "lucide-react";
import { NavBar } from "@/components/dashboard/NavBar";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { NeonButton } from "@/components/ui/NeonButton";
import { CodeEditor } from "@/components/editor/CodeEditor";
import { ExecutionPanel } from "@/components/visualization/ExecutionPanel";
import { starterCode, type ExecutionStep } from "@/lib/executionEngine";
import { useExecutionStore } from "@/store/executionStore";
import { useRunCode } from "@/hooks/useRunCode";
import { useExecutionStream } from "@/hooks/useExecutionStream";
import { CompanionAvatar } from "@/components/ai/CompanionAvatar";
import { BugPredictionPanel } from "@/components/ai/BugPredictionPanel";
import { VoiceNarrationPanel } from "@/components/ai/VoiceNarrationPanel";
import { ReplayExportPanel } from "@/components/visualization/ReplayExportPanel";

export default function ArrayPulseProblem() {
  const {
    code,
    steps,
    output,
    diagnostics,
    activeStepIndex,
    setCode,
    setTrace,
    setActiveStepIndex,
    awardXp
  } = useExecutionStore();
  const [activeLine, setActiveLine] = useState(1);
  const runMutation = useRunCode();
  const [streaming, setStreaming] = useState(false);

  const handleStreamComplete = useCallback(
    (payload: { stdout: string; diagnostics: string[]; steps: ExecutionStep[] }) => {
      setTrace({
        steps: payload.steps,
        output: payload.stdout,
        diagnostics: payload.diagnostics
      });
      awardXp(40);
      setStreaming(false);
    },
    [awardXp, setTrace]
  );

  const stream = useExecutionStream({
    onStep: (step, index) => {
      setActiveStepIndex(index);
      setActiveLine(step.line);
    },
    onComplete: handleStreamComplete
  });

  async function handleRun() {
    const result = await runMutation.mutateAsync({ code: code || starterCode });
    setTrace({
      steps: result.steps,
      output: result.stdout || result.stderr || "Execution finished.",
      diagnostics: result.mentor?.message ? [result.mentor.message, ...result.diagnostics] : result.diagnostics
    });
    awardXp(80);
  }

  function handleCinemaRun() {
    setStreaming(true);
    stream.startStream({ code, language: "javascript" });
  }

  return (
    <main>
      <NavBar />
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="mb-5 grid gap-4 lg:grid-cols-[1fr_0.78fr]">
          <GlassPanel className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.26em] text-cyanPulse">Quest 01</p>
                <h1 className="text-3xl font-black text-white">Array Pulse: Count Signal Cells</h1>
                <p className="mt-3 max-w-3xl leading-7 text-ink/72">
                  Count the signal cells above five. Run the code and watch the state change without leaving the editor flow.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <NeonButton onClick={handleRun} disabled={runMutation.isPending}>
                  <Play size={18} />
                  {runMutation.isPending ? "Running" : "Run Code"}
                </NeonButton>
                <NeonButton onClick={handleCinemaRun} disabled={streaming} tone="pink">
                  <Sparkles size={18} />
                  {streaming ? "Streaming" : "Cinema"}
                </NeonButton>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-white/10 bg-white/[0.055] p-3">
                <p className="text-xs uppercase tracking-wider text-ink/50">Reward</p>
                <p className="mt-1 font-black text-cyanPulse">+600 XP</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.055] p-3">
                <p className="text-xs uppercase tracking-wider text-ink/50">Concepts</p>
                <p className="mt-1 font-black text-ink">Loops, Arrays</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.055] p-3">
                <p className="text-xs uppercase tracking-wider text-ink/50">Mode</p>
                <p className="mt-1 font-black text-cyanPulse">Visual Trace</p>
              </div>
            </div>
          </GlassPanel>

          <GlassPanel className="p-5">
            <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
              <Sparkles size={18} className="text-cyanPulse" />
              Mentor Diagnostics
            </div>
            <div className="space-y-3">
              {diagnostics.map((diagnostic) => (
                <div key={diagnostic} className="flex gap-3 rounded-lg border border-white/10 bg-black/25 p-3 text-sm leading-6 text-ink/74">
                  {diagnostic.toLowerCase().includes("loop") || diagnostic.toLowerCase().includes("risk") ? (
                    <AlertTriangle className="mt-1 shrink-0 text-solar" size={17} />
                  ) : (
                    <BadgeCheck className="mt-1 shrink-0 text-mint" size={17} />
                  )}
                  {diagnostic}
                </div>
              ))}
            </div>
            <div className="mt-4">
              <BugPredictionPanel code={code || starterCode} />
            </div>
          </GlassPanel>
        </div>

        <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
          <CodeEditor code={code || starterCode} onChange={setCode} activeLine={activeLine} />
          <ExecutionPanel
            steps={steps}
            output={output}
            activeIndex={activeStepIndex}
            onStepChange={(step, index) => {
              setActiveLine(step.line);
              setActiveStepIndex(index);
            }}
          />
        </div>

        <div className="mt-5 grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
          <VoiceNarrationPanel steps={steps} activeIndex={activeStepIndex} />
          <ReplayExportPanel steps={steps} />
        </div>

        <GlassPanel className="mt-5 p-5">
          <div className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
            <Target size={18} className="text-cyanPulse" />
            Examples and Dry Run
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <pre className="rounded-lg border border-white/10 bg-black/30 p-4 text-sm text-ink/72">Input: [4, 9, 2, 11, 6, 3]{"\n"}Output: 3</pre>
            <p className="rounded-lg border border-white/10 bg-white/[0.05] p-4 text-sm leading-6 text-ink/72">
              The loop visits every cell. Values 9, 11, and 6 cross the threshold, so the counter pulses three times.
            </p>
            <p className="rounded-lg border border-white/10 bg-white/[0.05] p-4 text-sm leading-6 text-ink/72">
              Try changing the loop to <code className="text-solar">i &lt; nums.length - 1</code> and run again. The mentor will flag the skipped final cell.
            </p>
          </div>
        </GlassPanel>

        <GlassPanel className="mt-5 p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-bold text-white">
                <Boxes size={18} className="text-cyanPulse" />
                More CodeVibe Systems
              </div>
              <p className="max-w-2xl text-sm leading-6 text-ink/66">
                Multiplayer, story missions, interviews, social replays, CPU/RAM simulations, and DSA playgrounds live in the OS dashboard so this lab stays focused.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/ecosystem">
                <NeonButton tone="pink">Open Ecosystem</NeonButton>
              </Link>
              <Link href="/playground">
                <NeonButton>Open Playground</NeonButton>
              </Link>
            </div>
          </div>
        </GlassPanel>
      </section>
      <CompanionAvatar diagnostics={diagnostics} output={output} latestNarration={steps[activeStepIndex]?.narration} />
    </main>
  );
}
