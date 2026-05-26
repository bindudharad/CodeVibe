"use client";

import { useEffect, useMemo, useState } from "react";
import type { ExecutionStep } from "@/lib/executionEngine";

export function useExecutionPlayer(steps: ExecutionStep[]) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(900);

  useEffect(() => {
    setIndex(0);
    setPlaying(false);
  }, [steps]);

  useEffect(() => {
    if (!playing || steps.length === 0) return;
    const timer = window.setTimeout(() => {
      setIndex((current) => {
        if (current >= steps.length - 1) {
          setPlaying(false);
          return current;
        }
        return current + 1;
      });
    }, speed);
    return () => window.clearTimeout(timer);
  }, [index, playing, speed, steps.length]);

  const currentStep = useMemo(() => steps[index], [index, steps]);

  return {
    currentStep,
    index,
    playing,
    progress: steps.length ? ((index + 1) / steps.length) * 100 : 0,
    speed,
    next: () => setIndex((current) => Math.min(current + 1, Math.max(steps.length - 1, 0))),
    previous: () => setIndex((current) => Math.max(current - 1, 0)),
    setPlaying,
    setSpeed,
    reset: () => setIndex(0)
  };
}
