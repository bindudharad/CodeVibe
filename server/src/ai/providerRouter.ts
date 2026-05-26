import type { AiProvider, MentorRequest, MentorResponse } from "./types.js";

type ProviderConfig = {
  provider: AiProvider;
  key?: string;
  endpoint?: string;
};

const providers: ProviderConfig[] = [
  { provider: "qwen3-coder", key: process.env.QWEN_API_KEY, endpoint: process.env.QWEN_API_URL },
  { provider: "groq", key: process.env.GROQ_API_KEY, endpoint: "https://api.groq.com/openai/v1/chat/completions" },
  { provider: "openrouter", key: process.env.OPENROUTER_API_KEY, endpoint: "https://openrouter.ai/api/v1/chat/completions" },
  { provider: "nvidia", key: process.env.NVIDIA_API_KEY, endpoint: process.env.NVIDIA_API_URL },
  { provider: "huggingface", key: process.env.HF_API_KEY, endpoint: process.env.HF_API_URL },
  { provider: "google-studio", key: process.env.GOOGLE_STUDIO_API_KEY, endpoint: process.env.GOOGLE_STUDIO_API_URL }
];
const responseCache = new Map<string, { expiresAt: number; response: MentorResponse }>();

export function chooseProvider(mode: MentorRequest["mode"]): ProviderConfig {
  if (mode === "hint") {
    return providers.find((provider) => provider.provider === "groq" && provider.key) || { provider: "local-mentor" };
  }

  if (mode === "weak-topic-analysis") {
    return providers.find((provider) => provider.provider === "nvidia" && provider.key) ||
      providers.find((provider) => provider.provider === "huggingface" && provider.key) ||
      { provider: "local-mentor" };
  }

  return providers.find((provider) => provider.provider === "qwen3-coder" && provider.key) ||
    providers.find((provider) => provider.provider === "openrouter" && provider.key) ||
    { provider: "local-mentor" };
}

export async function getMentorResponse(request: MentorRequest): Promise<MentorResponse> {
  const cacheKey = `${request.mode || "hint"}:${request.code.slice(0, 1600)}:${request.diagnostics.join("|")}`;
  const cached = responseCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.response;
  }

  const provider = chooseProvider(request.mode);
  let response: MentorResponse;

  if (!provider.key || !provider.endpoint || provider.provider === "local-mentor") {
    response = localMentor(request);
    responseCache.set(cacheKey, { response, expiresAt: Date.now() + 60_000 });
    return response;
  }

  try {
    if (provider.provider === "groq" || provider.provider === "openrouter" || provider.provider === "qwen3-coder") {
      response = await chatCompletionMentor(provider, request);
      responseCache.set(cacheKey, { response, expiresAt: Date.now() + 5 * 60_000 });
      return response;
    }
  } catch {
    response = localMentor(request);
    responseCache.set(cacheKey, { response, expiresAt: Date.now() + 60_000 });
    return response;
  }

  response = localMentor(request);
  responseCache.set(cacheKey, { response, expiresAt: Date.now() + 60_000 });
  return response;
}

async function chatCompletionMentor(provider: ProviderConfig, request: MentorRequest): Promise<MentorResponse> {
  const modelByProvider: Record<string, string> = {
    groq: process.env.GROQ_MODEL || "llama-3.3-70b-versatile",
    openrouter: process.env.OPENROUTER_MODEL || "qwen/qwen3-coder",
    "qwen3-coder": process.env.QWEN_MODEL || "qwen3-coder-480b"
  };

  const response = await fetch(provider.endpoint!, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${provider.key}`
    },
    body: JSON.stringify({
      model: modelByProvider[provider.provider],
      messages: [
        {
          role: "system",
          content:
            "You are CodeVibe's AI mentor. Never spoil full answers. Give short, friendly hints that explain logic and guide the learner."
        },
        {
          role: "user",
          content: `Mode: ${request.mode || "hint"}\nDiagnostics: ${request.diagnostics.join(" | ")}\nCode:\n${request.code}`
        }
      ],
      temperature: 0.35,
      max_tokens: 240
    })
  });

  if (!response.ok) {
    throw new Error("AI provider failed");
  }

  const data = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> };
  const message = data.choices?.[0]?.message?.content || "Trace the variables one step at a time and compare the condition with the expected range.";

  return {
    provider: provider.provider,
    message,
    suggestions: request.diagnostics.slice(0, 3),
    confidence: 0.84
  };
}

function localMentor(request: MentorRequest): MentorResponse {
  const first = request.diagnostics[0] || "Your trace is healthy. Keep checking how each variable changes.";
  return {
    provider: "local-mentor",
    message: first.includes("skips")
      ? "Look closely at your loop boundary. The last index should still receive focus during the trace."
      : first.includes("infinite")
        ? "Find the value that should change on each loop. If it never changes, the condition cannot become false."
        : first,
    suggestions: [
      "Run the trace slowly and watch the active index.",
      "Compare the final variable value against the sample output.",
      "Change one condition at a time, then replay."
    ],
    confidence: 0.72
  };
}
