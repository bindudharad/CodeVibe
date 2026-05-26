"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Mic, Sparkles, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useVoiceNarration } from "@/hooks/useVoiceNarration";

type Emotion = "focused" | "celebrating" | "warning" | "curious";

export function CompanionAvatar({
  diagnostics,
  output,
  latestNarration
}: {
  diagnostics: string[];
  output: string;
  latestNarration?: string;
}) {
  const [open, setOpen] = useState(false);
  const [typingText, setTypingText] = useState("");
  const voice = useVoiceNarration();

  const emotion: Emotion = useMemo(() => {
    const text = diagnostics.join(" ").toLowerCase();
    if (text.includes("risk") || text.includes("infinite") || text.includes("skips")) return "warning";
    if (output.toLowerCase().includes("complete") || output.toLowerCase().includes("generated")) return "celebrating";
    return text.includes("try") ? "curious" : "focused";
  }, [diagnostics, output]);

  const message = useMemo(() => {
    if (emotion === "warning") return "I spotted a logic ripple. Let’s slow the trace and inspect the boundary.";
    if (emotion === "celebrating") return "Clean pulse. Your trace is alive, and the state changes are readable.";
    if (emotion === "curious") return "Try changing one condition and replay. Tiny edits reveal huge ideas.";
    return latestNarration || "I’m watching the runtime with you. Run Code Cinema when you want the movie version.";
  }, [emotion, latestNarration]);

  useEffect(() => {
    setTypingText("");
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTypingText(message.slice(0, index));
      if (index >= message.length) window.clearInterval(timer);
    }, 18);
    return () => window.clearInterval(timer);
  }, [message]);

  useEffect(() => {
    if (latestNarration) voice.speak(latestNarration);
  }, [latestNarration, voice]);

  const glow = {
    focused: "from-cyanPulse to-blue-500",
    celebrating: "from-mint to-solar",
    warning: "from-solar to-cyanPulse",
    curious: "from-violet-400 to-cyanPulse"
  }[emotion];

  return (
    <div className="fixed bottom-4 right-4 z-40 w-[min(370px,calc(100vw-2rem))]">
      <AnimatePresence>
        {open ? (
          <motion.section
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            className="glass rounded-lg p-4 shadow-[0_0_32px_rgba(32,247,255,0.12)]"
          >
            <div className="flex items-start gap-3">
              <motion.div
                animate={{ rotate: [0, -4, 4, 0], scale: emotion === "celebrating" ? [1, 1.08, 1] : 1 }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${glow} text-void shadow-[0_0_24px_rgba(32,247,255,0.18)]`}
              >
                <Bot size={30} />
                <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border border-white/50 bg-mint" />
              </motion.div>
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <p className="text-sm font-black text-white">Vibe AI Companion</p>
                  <span className="rounded-md bg-white/10 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-cyanPulse">{emotion}</span>
                </div>
                <p className="min-h-12 text-sm leading-6 text-ink/76">{typingText}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => voice.setMuted(!voice.muted)}>
                {voice.muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                {voice.muted ? "Muted" : "Voice"}
              </Button>
              <Button variant="ghost" size="sm">
                <Mic size={16} />
                Listen
              </Button>
              <Button variant="ghost" size="sm" onClick={() => voice.speak(message)}>
                <Sparkles size={16} />
                Narrate
              </Button>
              <label className="ml-auto flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink/55">
                Voice
                <input
                  type="range"
                  min="0.7"
                  max="1.35"
                  step="0.05"
                  value={voice.speed}
                  onChange={(event) => voice.setSpeed(Number(event.target.value))}
                  className="w-20 accent-cyanPulse"
                />
              </label>
            </div>
          </motion.section>
        ) : null}
      </AnimatePresence>
      <button
        aria-label="Toggle AI companion"
        onClick={() => setOpen(!open)}
        className="ml-auto mt-3 flex h-12 w-12 items-center justify-center rounded-lg border border-cyanPulse/25 bg-cyanPulse/[0.08] text-cyanPulse shadow-[0_0_22px_rgba(32,247,255,0.14)]"
      >
        <Bot size={22} />
      </button>
    </div>
  );
}
