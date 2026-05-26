import { Router } from "express";
import { z } from "zod";

const replaySchema = z.object({
  title: z.string().min(1),
  steps: z.array(z.unknown()),
  visibility: z.enum(["private", "public"]).default("private")
});

export const replaysRouter = Router();

replaysRouter.post("/", (request, response, next) => {
  try {
    const replay = replaySchema.parse(request.body);
    response.status(201).json({
      id: crypto.randomUUID(),
      clipUrl: null,
      shareUrl: `/replays/${crypto.randomUUID()}`,
      ...replay
    });
  } catch (error) {
    next(error);
  }
});
