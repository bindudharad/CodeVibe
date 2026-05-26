import { NavBar } from "@/components/dashboard/NavBar";
import { DsaPlayground } from "@/components/playground/DsaPlayground";
import { CpuRamVisualizer } from "@/components/visualization/CpuRamVisualizer";

export default function PlaygroundPage() {
  return (
    <main>
      <NavBar />
      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-6 sm:px-6 xl:grid-cols-[1fr_0.72fr]">
        <DsaPlayground />
        <CpuRamVisualizer />
      </section>
    </main>
  );
}
