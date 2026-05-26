export type AiProvider =
  | "qwen3-coder"
  | "groq"
  | "openrouter"
  | "nvidia"
  | "huggingface"
  | "google-studio"
  | "local-mentor";

export type MentorRequest = {
  code: string;
  diagnostics: string[];
  problemSlug?: string;
  mode?: "hint" | "dry-run" | "narration" | "weak-topic-analysis";
};

export type MentorResponse = {
  provider: AiProvider;
  message: string;
  suggestions: string[];
  confidence: number;
};
