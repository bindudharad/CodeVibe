export type { ExecutionStep, VisualizationKind } from "@/visualization-engine";
export { createArrayTraversalSteps } from "@/visualization-engine";

export const starterCode = `function countSignals(nums) {
  let total = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] > 5) {
      total++;
    }
  }

  return total;
}

console.log(countSignals([4, 9, 2, 11, 6, 3]));`;
