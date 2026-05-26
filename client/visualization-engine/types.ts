export type VisualizationKind =
  | "array"
  | "variable"
  | "loop"
  | "stack"
  | "queue"
  | "recursion"
  | "tree"
  | "graph"
  | "sorting"
  | "memory"
  | "mentor"
  | "output";

export type MemoryCell = {
  address: string;
  label: string;
  value: string | number;
  active?: boolean;
};

export type GraphNode = {
  id: string;
  label: string;
  active?: boolean;
  visited?: boolean;
};

export type GraphEdge = {
  from: string;
  to: string;
  active?: boolean;
};

export type ExecutionStep = {
  id: string;
  line: number;
  title: string;
  narration: string;
  kind: VisualizationKind;
  variables: Record<string, string | number | boolean>;
  array: number[];
  activeIndex?: number;
  stack: string[];
  queue?: string[];
  memory?: MemoryCell[];
  graph?: {
    nodes: GraphNode[];
    edges: GraphEdge[];
  };
  timelineLabel?: string;
  insight?: string;
};

export type VisualizationTimeline = {
  id: string;
  title: string;
  steps: ExecutionStep[];
  createdAt: string;
};
