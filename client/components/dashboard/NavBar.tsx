import Link from "next/link";
import { BrainCircuit, Sparkles } from "lucide-react";
import { NeonButton } from "@/components/ui/NeonButton";

export function NavBar() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-void/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyanPulse/40 bg-cyanPulse/10 text-cyanPulse shadow-glow">
            <BrainCircuit size={22} />
          </span>
          <span className="text-lg font-black tracking-wide">CodeVibe</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-ink/70 md:flex">
          <Link href="/problems/array-pulse" className="hover:text-cyanPulse">Visual Lab</Link>
          <Link href="/ecosystem" className="hover:text-cyanPulse">Ecosystem</Link>
          <Link href="/playground" className="hover:text-cyanPulse">Playground</Link>
          <a href="#quests" className="hover:text-cyanPulse">Quests</a>
          <a href="#mentor" className="hover:text-cyanPulse">AI Mentor</a>
        </nav>
        <Link href="/login">
          <NeonButton className="min-h-10 px-4 py-2" tone="pink">
            <Sparkles size={17} />
            Launch
          </NeonButton>
        </Link>
      </div>
    </header>
  );
}
