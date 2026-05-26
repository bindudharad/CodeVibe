"use client";

import { useEffect } from "react";
import type { ExecutionStep } from "@/visualization-engine";
import { getExecutionSocket } from "@/websocket/socket";

type StreamPayload = {
  code: string;
  language: string;
};

export function useExecutionStream({
  onStep,
  onComplete
}: {
  onStep?: (step: ExecutionStep, index: number) => void;
  onComplete?: (payload: { stdout: string; diagnostics: string[]; steps: ExecutionStep[] }) => void;
}) {
  useEffect(() => {
    const socket = getExecutionSocket();
    socket.connect();

    socket.on("execution:step", ({ step, index }: { step: ExecutionStep; index: number }) => {
      onStep?.(step, index);
    });
    socket.on("execution:complete", onComplete || (() => undefined));

    return () => {
      socket.off("execution:step");
      socket.off("execution:complete");
    };
  }, [onComplete, onStep]);

  return {
    startStream(payload: StreamPayload) {
      const socket = getExecutionSocket();
      if (!socket.connected) socket.connect();
      socket.emit("execution:start", payload);
    }
  };
}
