import { Router } from "express";
import { z } from "zod";
import { executeWithJudge0 } from "../services/judge0.js";
import { buildVisualTrace } from "../services/visualTrace.js";
import { getMentorResponse } from "../ai/providerRouter.js";

const runSchema = z.object({
  code: z.string().min(1).max(20000),
  language: z.enum(["javascript", "python", "cpp"]).default("javascript")
});

export const runRouter = Router();

runRouter.post("/", async (request, response, next) => {
  try {
    const payload = runSchema.parse(request.body);
    const visualTrace = buildVisualTrace(payload.code);
    const judge0Result = await executeWithJudge0(payload.code, payload.language);
    const mentor = await getMentorResponse({
      code: payload.code,
      diagnostics: visualTrace.diagnostics,
      mode: "hint",
      problemSlug: "array-pulse"
    });

    response.json({
      stdout: judge0Result?.stdout || "Visual trace generated with local simulator.",
      stderr: judge0Result?.stderr || judge0Result?.compile_output || "",
      status: judge0Result?.status?.description || "simulated",
      steps: visualTrace.steps,
      diagnostics: visualTrace.diagnostics,
      mentor
    });
  } catch (error) {
    next(error);
  }
});
