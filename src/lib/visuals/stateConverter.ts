import type { Graph, GraphState, Node } from "../algorithms/types";
import type { VisualState, NodeState, EdgeState } from "./states";

export function convertGraphState(
  graph: Graph,
  graphState: GraphState,
  path: Node[] = [],
): VisualState {
  const nodeStates: Record<string, NodeState> = {};
  const edgeStates: Record<string, EdgeState> = {};

  // Convert node states
  for (const node of graphState.nodes) {
    if (path.some((pathNode) => pathNode.id === node.id)) {
      nodeStates[node.id] = "path";
    } else if (node.id === graphState.currentNode && !node.visited) {
      nodeStates[node.id] = "current";
    } else if (node.visited) {
      nodeStates[node.id] = "visited";
    } else if (node.value !== Infinity) {
      nodeStates[node.id] = "discovered";
    } else {
      nodeStates[node.id] = "unvisited";
    }
  }

  // Initialise edges
  for (const edge of graph.edges) {
    edgeStates[edge.id] = "default";
  }

  // Highlight the edge currently being examined
  if (graphState.currentEdge !== null) {
    const edgeId = getDisplayedEdgeId(graphState.currentEdge);
    edgeStates[edgeId] = "checking";
  }

  // Highlight edges belonging to the shortest path
  for (let i = 0; i < path.length - 1; i++) {
    const from = path[i];
    const to = path[i + 1];

    const edge = graph.edges.find(
      (edge) =>
        (edge.from.id === from.id && edge.to.id === to.id) ||
        (edge.from.id === to.id && edge.to.id === from.id),
    );

    if (edge) {
      edgeStates[getDisplayedEdgeId(edge.id)] = "path";
    }
  }

  return {
    nodes: nodeStates,
    edges: edgeStates,
  };
}

// Reverse edges aren't rendered, so always use the displayed edge ID.
function getDisplayedEdgeId(edgeId: string): string {
  return edgeId.endsWith("-reverse")
    ? edgeId.slice(0, -8)
    : edgeId;
}