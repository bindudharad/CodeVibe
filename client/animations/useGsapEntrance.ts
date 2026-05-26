"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function useGsapEntrance<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y: 28, filter: "blur(10px)" },
        { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.85, ease: "power3.out" }
      );
    }, ref);

    return () => context.revert();
  }, []);

  return ref;
}
