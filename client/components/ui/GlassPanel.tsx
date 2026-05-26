import type { ReactNode } from "react";

export function GlassPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`glass rounded-lg ${className}`}>{children}</section>;
}
