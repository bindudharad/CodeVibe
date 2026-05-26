"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { GitBranch, Layers, ListTree, Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";

const modes = [
  { id: "arrays", label: "Arrays", icon: Shuffle },
  { id: "stacks", label: "Stacks", icon: Layers },
  { id: "trees", label: "Trees", icon: ListTree },
  { id: "graphs", label: "Graphs", icon: GitBranch }
];

export function DsaPlayground() {
  const [mode, setMode] = useState("arrays");
  const [nodes, setNodes] = useState([4, 9, 2, 11, 6, 3]);
  const [active, setActive] = useState(0);

  const activeCopy = useMemo(() => {
    if (mode === "stacks") return "Push and pop values while the stack breathes vertically.";
    if (mode === "trees") return "Expand recursion levels and watch parent-child state flow.";
    if (mode === "graphs") return "Drag nodes, mark visited cells, and simulate traversal energy.";
    return "Modify cells and replay pointer movement across the array.";
  }, [mode]);

  return (
    <section className="glass rounded-lg p-5">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyanPulse">Interactive DSA Playground</p>
          <h1 className="text-3xl font-black text-white">Build data structures with your hands</h1>
        </div>
        <Button variant="magenta" onClick={() => setNodes((current) => [...current.slice(1), current[0]])}>
          <Shuffle size={17} />
          Simulate
        </Button>
      </div>
      <div className="mb-5 flex flex-wrap gap-2">
        {modes.map(({ id, label, icon: Icon }) => (
          <Button key={id} variant={mode === id ? "neon" : "ghost"} size="sm" onClick={() => setMode(id)}>
            <Icon size={16} />
            {label}
          </Button>
        ))}
      </div>
      <p className="mb-5 text-sm leading-6 text-ink/68">{activeCopy}</p>
      <div className="panel-grid min-h-80 rounded-lg border border-white/10 bg-black/25 p-5">
        <div className={mode === "stacks" ? "flex flex-col-reverse items-center gap-3" : "grid grid-cols-3 gap-4 sm:grid-cols-6"}>
          {nodes.map((value, index) => (
            <motion.button
              key={`${value}-${index}`}
              drag
              dragSnapToOrigin
              onClick={() => setActive(index)}
              animate={{
                y: active === index ? -8 : 0,
                scale: active === index ? 1.04 : 1,
                borderColor: active === index ? "rgba(32,247,255,0.9)" : "rgba(255,255,255,0.12)"
              }}
              className="flex aspect-square min-h-20 items-center justify-center rounded-lg border bg-white/[0.06] text-2xl font-black text-white shadow-glow"
            >
              {mode === "trees" ? `N${value}` : value}
            </motion.button>
          ))}
        </div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {["Custom test cases", "Drag/drop nodes", "Run simulation"].map((item) => (
          <div key={item} className="rounded-lg border border-white/10 bg-white/[0.045] p-3 text-sm font-bold text-ink/72">{item}</div>
        ))}
      </div>
    </section>
  );
}
