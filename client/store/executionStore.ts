import { create } from "zustand";
import { createArrayTraversalSteps, starterCode } from "@/lib/executionEngine";
import type { ExecutionStep } from "@/visualization-engine";

type ExecutionState = {
  code: string;
  steps: ExecutionStep[];
  activeStepIndex: number;
  output: string;
  diagnostics: string[];
  xp: number;
  streak: number;
  level: number;
  setCode: (code: string) => void;
  setTrace: (payload: { steps: ExecutionStep[]; output: string; diagnostics: string[] }) => void;
  setActiveStepIndex: (index: number) => void;
  awardXp: (amount: number) => void;
};

export const useExecutionStore = create<ExecutionState>((set) => ({
  code: starterCode,
  steps: createArrayTraversalSteps(starterCode),
  activeStepIndex: 0,
  output: "Ready. Press Run to create a fresh visual trace.",
  diagnostics: ["Every trace starts with a beginner-friendly dry run."],
  xp: 12840,
  streak: 18,
  level: 7,
  setCode: (code) => set({ code }),
  setTrace: ({ steps, output, diagnostics }) =>
    set({
      steps,
      output,
      diagnostics,
      activeStepIndex: 0
    }),
  setActiveStepIndex: (activeStepIndex) => set({ activeStepIndex }),
  awardXp: (amount) =>
    set((state) => ({
      xp: state.xp + amount,
      level: Math.max(state.level, Math.floor((state.xp + amount) / 2000))
    }))
}));
