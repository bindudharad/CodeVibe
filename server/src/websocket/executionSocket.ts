import type { Server as HttpServer } from "node:http";
import { Server } from "socket.io";
import { buildVisualTrace } from "../services/visualTrace.js";

export function attachExecutionSocket(httpServer: HttpServer, allowedOrigins: string[]) {
  const io = new Server(httpServer, {
    cors: {
      origin: allowedOrigins,
      methods: ["GET", "POST"]
    }
  });

  io.on("connection", (socket) => {
    socket.on("room:join", ({ room, name }: { room: string; name: string }) => {
      socket.join(room);
      const teammate = {
        id: socket.id,
        name,
        color: "#20f7ff",
        cursorLine: 1
      };
      socket.to(room).emit("room:cursor", teammate);
      socket.emit("room:presence", {
        teammates: [
          teammate,
          { id: "nova", name: "Nova", color: "#ff3df2", cursorLine: 4 },
          { id: "kai", name: "Kai", color: "#58f5b4", cursorLine: 7 }
        ]
      });
    });

    socket.on("room:cursor", ({ room, cursorLine, name }: { room: string; cursorLine: number; name: string }) => {
      socket.to(room).emit("room:cursor", {
        id: socket.id,
        name,
        color: "#20f7ff",
        cursorLine
      });
    });

    socket.on("voice:state", ({ room, speaking }: { room: string; speaking: boolean }) => {
      socket.to(room).emit("voice:state", { id: socket.id, speaking });
    });

    socket.on("execution:start", async ({ code }: { code: string; language?: string }) => {
      const trace = buildVisualTrace(code);

      trace.steps.forEach((step, index) => {
        setTimeout(() => {
          socket.emit("execution:step", { step, index });
        }, index * 220);
      });

      setTimeout(() => {
        socket.emit("execution:complete", {
          stdout: "Code Cinema stream complete.",
          diagnostics: trace.diagnostics,
          steps: trace.steps
        });
      }, trace.steps.length * 220 + 80);
    });
  });

  return io;
}
