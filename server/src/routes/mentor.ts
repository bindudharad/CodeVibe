import { Router } from "express";
import { z } from "zod";
import { getMentorResponse } from "../ai/providerRouter.js";

const mentorSchema = z.object({
  code: z.string().min(1).max(20000),
  diagnostics: z.array(z.string()).default([]),
  problemSlug: z.string().optional(),
  mode: z.enum(["hint", "dry-run", "narration", "weak-topic-analysis"]).default("hint")
});

export const mentorRouter = Router();

mentorRouter.post("/", async (request, response, next) => {
  try {
    const payload = mentorSchema.parse(request.body);
    response.json(await getMentorResponse(payload));
  } catch (error) {
    next(error);
  }
});
