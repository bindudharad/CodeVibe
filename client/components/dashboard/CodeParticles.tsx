"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const particles = ["for", "i++", "if", "return", "O(n)", "map"];

export function CodeParticles() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const items = ref.current.querySelectorAll("[data-particle]");
    const context = gsap.context(() => {
      items.forEach((item, index) => {
        gsap.to(item, {
          y: index % 2 === 0 ? -10 : 12,
          x: index % 3 === 0 ? 8 : -6,
          opacity: 0.32,
          duration: 7 + index * 0.35,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      });
    }, ref);

    return () => context.revert();
  }, []);

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden opacity-70">
      {particles.map((particle, index) => (
        <span
          data-particle
          key={particle}
          className="absolute rounded-md border border-cyanPulse/10 bg-cyanPulse/[0.045] px-2 py-1 text-xs font-bold text-cyanPulse/40"
          style={{
            left: `${8 + ((index * 17) % 82)}%`,
            top: `${10 + ((index * 23) % 70)}%`
          }}
        >
          {particle}
        </span>
      ))}
    </div>
  );
}
