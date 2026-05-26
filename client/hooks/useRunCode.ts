"use client";

import { useMutation } from "@tanstack/react-query";
import { runCode } from "@/services/api";

export function useRunCode() {
  return useMutation({
    mutationFn: ({ code, language = "javascript" }: { code: string; language?: string }) => runCode(code, language)
  });
}
