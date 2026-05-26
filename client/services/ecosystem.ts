const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export type BugPrediction = {
  severity: "low" | "medium" | "high";
  title: string;
  detail: string;
};

export async function predictBugs(code: string): Promise<BugPrediction[]> {
  const response = await fetch(`${API_URL}/api/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ code })
  });

  if (!response.ok) {
    return [{ severity: "medium", title: "Prediction offline", detail: "Local mentor will still inspect the trace after execution." }];
  }

  return (await response.json()).predictions as BugPrediction[];
}

export async function fetchLearningProfile() {
  const response = await fetch(`${API_URL}/api/learning/profile`);
  if (!response.ok) throw new Error("Learning profile unavailable");
  return response.json();
}
