import "dotenv/config";
import { createServer } from "node:http";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { runRouter } from "./routes/run.js";
import { mentorRouter } from "./routes/mentor.js";
import { predictRouter } from "./routes/predict.js";
import { learningRouter } from "./routes/learning.js";
import { replaysRouter } from "./routes/replays.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { attachExecutionSocket } from "./websocket/executionSocket.js";

const app = express();
const port = Number(process.env.PORT || 4000);
const allowedOrigins = [
  process.env.CLIENT_ORIGIN || "http://localhost:3000",
  "http://localhost:3000",
  "http://127.0.0.1:3000"
];
const allowedOriginSet = new Set(allowedOrigins);

app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOriginSet.has(origin)) {
      callback(null, true);
      return;
    }
    callback(new Error(`Origin ${origin} is not allowed by CORS`));
  }
}));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok", service: "codevibe-api" });
});

app.use("/api/run", runRouter);
app.use("/api/mentor", mentorRouter);
app.use("/api/predict", predictRouter);
app.use("/api/learning", learningRouter);
app.use("/api/replays", replaysRouter);
app.use(errorHandler);

const httpServer = createServer(app);
attachExecutionSocket(httpServer, allowedOrigins);

httpServer.listen(port, () => {
  console.log(`CodeVibe API listening on http://localhost:${port}`);
});
