export type ExecutionStep = {
  id: string;
  line: number;
  title: string;
  narration: string;
  kind: "array" | "variable" | "loop" | "stack" | "mentor" | "output";
  variables: Record<string, string | number | boolean>;
  array: number[];
  activeIndex?: number;
  stack: string[];
  insight?: string;
};

const sampleArray = [4, 9, 2, 11, 6, 3];

export function buildVisualTrace(code: string): { steps: ExecutionStep[]; diagnostics: string[] } {
  const diagnostics = analyzeLogic(code);
  const checksEven = /%\s*2\s*={2,3}\s*0|%\s*2\s*={2}\s*0/.test(code);
  const steps: ExecutionStep[] = [
    {
      id: "boot",
      line: 1,
      title: "Runtime initialized",
      narration: "Input data is loaded and the visual trace begins.",
      kind: "mentor",
      variables: { i: "-", total: 0 },
      array: sampleArray,
      stack: ["main()"],
      insight: diagnostics[0]
    }
  ];

  sampleArray.forEach((value, index) => {
    const accepted = checksEven ? value % 2 === 0 : value > 5;
    const total = sampleArray
      .slice(0, index + 1)
      .filter((item) => (checksEven ? item % 2 === 0 : item > 5)).length;
    steps.push({
      id: `loop-${index}`,
      line: 4,
      title: accepted ? "Counter updated" : "Cell inspected",
      narration: `The pointer lands on index ${index}. Value ${value} ${accepted ? "matches" : "does not match"} the condition.`,
      kind: "array",
      variables: { i: index, value, total },
      array: sampleArray,
      activeIndex: index,
      stack: ["main()", "countSignals(nums)"],
      insight: accepted ? "State changed here. Watch the total variable pulse." : "No mutation on this branch."
    });
  });

  steps.push({
    id: "return",
    line: 8,
    title: "Return value emitted",
    narration: "The final value leaves the function and appears in the output stream.",
    kind: "output",
    variables: { total: steps.at(-1)?.variables.total ?? 0 },
    array: sampleArray,
    stack: ["main()"],
    insight: "Execution finished without a runtime crash."
  });

  return { steps, diagnostics };
}

export function analyzeLogic(code: string): string[] {
  const diagnostics = new Set<string>();

  if (/while\s*\(\s*true\s*\)|for\s*\(\s*;\s*;\s*\)/.test(code)) {
    diagnostics.add("This loop has no natural exit. Tie the condition to changing state or add a guarded break.");
  }

  if (/<\s*nums\.length\s*-\s*1|<\s*arr\.length\s*-\s*1/.test(code)) {
    diagnostics.add("Your loop skips the last element. Use i < nums.length when every cell must be visited.");
  }

  if (/<=\s*nums\.length|<=\s*arr\.length/.test(code)) {
    diagnostics.add("Array index may go out of bounds. The final valid index is length - 1.");
  }

  if (/for\s*\([^;]+;[^;]+;\s*\)/.test(code)) {
    diagnostics.add("The loop update section appears empty, which can create a possible infinite loop.");
  }

  if (!/return\s+/.test(code)) {
    diagnostics.add("No return value was detected. The output may be undefined even if the loop is correct.");
  }

  if (diagnostics.size === 0) {
    diagnostics.add("Trace looks healthy. Every array cell can be inspected and the counter state is visible.");
  }

  return [...diagnostics];
}
