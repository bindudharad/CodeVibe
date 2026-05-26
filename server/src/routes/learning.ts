import { Router } from "express";

export const learningRouter = Router();

learningRouter.get("/profile", (_request, response) => {
  response.json({
    weakTopics: ["Loop boundaries", "Recursion base cases", "Graph visited sets"],
    mistakeFrequency: "2.1 per quest",
    solvingSpeed: "7m 42s",
    roadmap: ["Array tracing", "Two pointers", "Stack missions", "Recursion universe", "Graph escape routes"],
    heatmap: [
      { label: "Arrays", score: 86 },
      { label: "Loops", score: 74 },
      { label: "Stacks", score: 61 },
      { label: "Trees", score: 44 },
      { label: "Graphs", score: 38 }
    ],
    recommendedProblems: ["Array Pulse", "Stack Reactor", "Maze Energy BFS"]
  });
});
