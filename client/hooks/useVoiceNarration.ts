"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useVoiceNarration() {
  const [muted, setMuted] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [speaking, setSpeaking] = useState(false);
  const lastTextRef = useRef("");

  const speak = useCallback(
    (text: string) => {
      if (muted || typeof window === "undefined" || !("speechSynthesis" in window) || !text || lastTextRef.current === text) {
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = speed;
      utterance.pitch = 1.08;
      utterance.volume = 0.86;
      utterance.onstart = () => setSpeaking(true);
      utterance.onend = () => setSpeaking(false);
      utterance.onerror = () => setSpeaking(false);
      lastTextRef.current = text;
      window.speechSynthesis.speak(utterance);
    },
    [muted, speed]
  );

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return {
    muted,
    setMuted,
    speed,
    setSpeed,
    speaking,
    speak
  };
}
