import { createArrayTraversalSteps, type ExecutionStep } from "@/lib/executionEngine";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export type RunCodeResponse = {
  stdout: string;
  stderr?: string;
  status: string;
  steps: ExecutionStep[];
  diagnostics: string[];
  mentor?: {
    provider: string;
    message: string;
    suggestions: string[];
    confidence: number;
  };
};

export async function runCode(code: string, language = "javascript"): Promise<RunCodeResponse> {
  try {
    const response = await fetch(`${API_URL}/api/run`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code, language })
    });

    if (!response.ok) {
      throw new Error("Execution service returned an error");
    }

    return (await response.json()) as RunCodeResponse;
  } catch {
    const steps = createArrayTraversalSteps(code);
    return {
      stdout: "Local visual simulation complete.",
      status: "simulated",
      steps,
      diagnostics: ["Backend is unreachable, so CodeVibe used the built-in visual simulator."]
    };
  }
}
