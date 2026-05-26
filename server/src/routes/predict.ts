import { Router } from "express";
import { z } from "zod";
import { analyzeLogic } from "../services/visualTrace.js";

const schema = z.object({
  code: z.string().min(1).max(20000)
});

export const predictRouter = Router();

predictRouter.post("/", (request, response, next) => {
  try {
    const { code } = schema.parse(request.body);
    const diagnostics = analyzeLogic(code);
    const predictions = diagnostics.map((diagnostic) => ({
      severity: diagnostic.includes("infinite") || diagnostic.includes("out of bounds") ? "high" : diagnostic.includes("skips") ? "medium" : "low",
      title: diagnostic.includes("healthy") ? "No critical pre-run risk" : "Pre-run logic warning",
      detail: diagnostic
    }));

    response.json({ predictions });
  } catch (error) {
    next(error);
  }
});
