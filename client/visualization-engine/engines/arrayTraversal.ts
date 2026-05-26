import type { ExecutionStep, VisualizationTimeline } from "@/visualization-engine/types";

const sampleArray = [4, 9, 2, 11, 6, 3];

export function createArrayTraversalSteps(code: string): ExecutionStep[] {
  const loopMatch = code.match(/for\s*\(([^;]*);([^;]*);([^)]+)\)/);
  const condition = loopMatch?.[2]?.trim() || "i < nums.length";
  const skipsLast = /<\s*nums\.length\s*-\s*1|<\s*arr\.length\s*-\s*1/.test(condition);
  const possibleInfinite = /while\s*\(\s*true\s*\)|for\s*\(\s*;\s*;\s*\)/.test(code);
  const checksEven = /%\s*2\s*={2,3}\s*0|%\s*2\s*={2}\s*0/.test(code);
  const target = checksEven ? "even values" : "values above five";
  const stackBase = ["main()", "visualizeTraversal()"];

  const boot: ExecutionStep = {
    id: "boot",
    line: 1,
    title: "Program wakes up",
    narration: "The runtime prepares the array and opens a live trace channel.",
    kind: "mentor",
    variables: { i: "-", total: 0, target },
    array: sampleArray,
    stack: ["main()"],
    memory: [
      { address: "0x01", label: "nums", value: "[4,9,2,11,6,3]", active: true },
      { address: "0x02", label: "total", value: 0 }
    ],
    timelineLabel: "Boot",
    insight: possibleInfinite
      ? "This loop has no natural exit. Add a condition or a break tied to changing state."
      : "Ready to trace each update instead of staring at a final answer."
  };

  const steps = sampleArray.map((value, index) => {
    const accepted = checksEven ? value % 2 === 0 : value > 5;
    const total = sampleArray
      .slice(0, index + 1)
      .filter((item) => (checksEven ? item % 2 === 0 : item > 5)).length;

    return {
      id: `scan-${index}`,
      line: accepted ? 5 : 4,
      title: accepted ? "Condition lights up" : "Condition fades",
      narration: `Index ${index} carries ${value}. The condition ${
        accepted ? "passes and the counter pulses forward" : "fails, so the algorithm keeps scanning"
      }.`,
      kind: index % 3 === 0 ? "loop" : "array",
      variables: { i: index, value, total },
      array: sampleArray,
      activeIndex: index,
      stack: stackBase,
      queue: sampleArray.slice(index + 1).map((item) => String(item)),
      memory: [
        { address: `0x0${index + 3}`, label: `nums[${index}]`, value, active: true },
        { address: "0x02", label: "total", value: total, active: accepted }
      ],
      timelineLabel: `i=${index}`,
      insight: skipsLast && index === sampleArray.length - 2 ? "Your loop stops before the last element. Use i < nums.length." : undefined
    } satisfies ExecutionStep;
  });

  return [
    boot,
    ...steps,
    {
      id: "done",
      line: 8,
      title: "Trace complete",
      narration: "The visualizer closes the loop and returns the final tracked value.",
      kind: "output",
      variables: { total: steps.at(-1)?.variables.total ?? 0, status: "complete" },
      array: sampleArray,
      stack: ["main()"],
      queue: [],
      memory: [{ address: "0xff", label: "return", value: steps.at(-1)?.variables.total ?? 0, active: true }],
      timelineLabel: "Return",
      insight: skipsLast ? "Logic hint: the final array cell never received focus." : "Nice. Every cell was visited exactly once."
    }
  ];
}

export function createArrayTraversalTimeline(code: string): VisualizationTimeline {
  return {
    id: crypto.randomUUID(),
    title: "Array Pulse Trace",
    steps: createArrayTraversalSteps(code),
    createdAt: new Date().toISOString()
  };
}
