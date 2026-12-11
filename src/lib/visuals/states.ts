// visual states that the nodes and edges could be in during the algorithm
// makes it easier for map animation later by telling exactly what the nodes and edges should look like

export type NodeState =
  | "unvisited"
  | "current"
  | "discovered"
  | "visited"
  | "path";

export type EdgeState =
  | "default"
  | "checking"
  | "path";

export type VisualState = {
  nodes: Record<string, NodeState>;
  edges: Record<string, EdgeState>;
};