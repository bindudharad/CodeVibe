"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Headphones, Radio, Swords, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getExecutionSocket } from "@/websocket/socket";

type Teammate = {
  id: string;
  name: string;
  color: string;
  cursorLine: number;
};

const seedTeam: Teammate[] = [
  { id: "a", name: "Nova", color: "#20f7ff", cursorLine: 4 },
  { id: "b", name: "Kai", color: "#ff3df2", cursorLine: 7 }
];

export function MultiplayerDock() {
  const [room, setRoom] = useState("array-pulse-alpha");
  const [joined, setJoined] = useState(false);
  const [teammates, setTeammates] = useState(seedTeam);
  const [battleMode, setBattleMode] = useState(false);

  useEffect(() => {
    const socket = getExecutionSocket();
    socket.connect();
    socket.on("room:presence", (payload: { teammates: Teammate[] }) => {
      setTeammates(payload.teammates);
    });
    socket.on("room:cursor", (payload: Teammate) => {
      setTeammates((current) => current.map((mate) => (mate.id === payload.id ? payload : mate)));
    });
    return () => {
      socket.off("room:presence");
      socket.off("room:cursor");
    };
  }, []);

  const roomEnergy = useMemo(() => (battleMode ? "Challenge Arena" : joined ? "Pair Programming" : "Solo Preview"), [battleMode, joined]);

  function joinRoom() {
    const socket = getExecutionSocket();
    socket.connect();
    socket.emit("room:join", { room, name: "You" });
    setJoined(true);
  }

  return (
    <section className="glass rounded-lg p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-pinkPulse">Multiplayer Mode</p>
          <h3 className="text-lg font-black text-white">{roomEnergy}</h3>
        </div>
        <Button variant={battleMode ? "magenta" : "ghost"} size="sm" onClick={() => setBattleMode(!battleMode)}>
          <Swords size={16} />
          Battle
        </Button>
      </div>
      <div className="flex gap-2">
        <input
          value={room}
          onChange={(event) => setRoom(event.target.value)}
          className="min-w-0 flex-1 rounded-lg border border-white/10 bg-black/25 px-3 py-2 text-sm text-white outline-none focus:border-cyanPulse/60"
        />
        <Button size="sm" onClick={joinRoom}>
          <Radio size={16} />
          Join
        </Button>
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {teammates.map((mate) => (
          <motion.div
            key={mate.id}
            animate={{ opacity: [0.72, 1, 0.72] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-md border border-white/10 bg-white/[0.045] p-3"
          >
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ background: mate.color }} />
              <strong className="text-sm text-white">{mate.name}</strong>
              <span className="ml-auto text-xs text-ink/50">L{mate.cursorLine}</span>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold uppercase tracking-wider text-ink/55">
        <span className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1"><Users size={13} /> Live cursors</span>
        <span className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1"><Headphones size={13} /> Voice ready</span>
      </div>
    </section>
  );
}
