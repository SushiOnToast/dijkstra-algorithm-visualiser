import type { Node, Edge, Graph, GraphState } from "./types.ts";

class PriorityQueue {
  private items: Node[] = [];

  enqueue(node: Node): void {
    this.items.push(node);
    this.items.sort((a, b) => a.value - b.value);
  }

  dequeue(): Node | undefined {
    this.items.sort((a, b) => a.value - b.value);
    return this.items.shift();
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  toArray(): Node[] {
    const uniqueNodes = new Map<string, Node>();

    for (const node of this.items) {
      if (!node.visited) {
        uniqueNodes.set(node.id, node);
      }
    }

    return [...uniqueNodes.values()].sort((a, b) => a.value - b.value);
  }
}

export function reconstructPath(destinationNode: Node): Node[] {
  let currentNode: Node | null = destinationNode;
  const nodePath: Node[] = [];

  while (currentNode !== null) {
    nodePath.unshift(currentNode);
    currentNode = currentNode.predecessor;
  }

  return nodePath;
}

// store the current state of the graph for animation snapshots
export function captureState(
  graph: Graph,
  currentNode: Node | null,
  queue: PriorityQueue,
  currentEdge: string | null = null,
  message = "",
): GraphState {
  return {
    currentNode: currentNode?.id ?? null,
    currentEdge,
    nodes: graph.nodes.map((node) => ({
      id: node.id,
      value: node.value,
      predecessor: node.predecessor?.id ?? null,
      visited: node.visited,
    })),

    queue: queue.toArray().map((node) => ({
      id: node.id,
      value: node.value,
    })),
  };
}

// when no destination node is passed, function calculates shortest distance from starting node
// to every other node, otherwise returns shortest path to destination node
export function runDijkstra(
  graph: Graph,
  startingNode: Node,
  destinationNode: Node | null = null,
): Node[] {
  function calcNextValues(node: Node, graph: Graph, queue: PriorityQueue) {
    const nextNodeEdges: Edge[] = graph.edges.filter(
      (edge) => edge.from === node && !edge.to.visited,
    );

    for (const edge of nextNodeEdges) {
      const calcValue = node.value + edge.weight;
      const nextNode = edge.to;
      if (calcValue < nextNode.value) {
        nextNode.value = calcValue;
        nextNode.predecessor = node;

        queue.enqueue(nextNode);
      }
    }
  }

  for (const node of graph.nodes) {
    node.value = Infinity;
    node.predecessor = null;
    node.visited = false;
  }

  const queue = new PriorityQueue();

  startingNode.value = 0;
  queue.enqueue(startingNode);

  while (!queue.isEmpty()) {
    const currentNode = queue.dequeue()!;

    if (currentNode.visited) continue;

    currentNode.visited = true;

    calcNextValues(currentNode, graph, queue);

    if (currentNode === destinationNode) break;
  }

  if (destinationNode !== null) {
    if (destinationNode.value === Infinity) return [];
    return reconstructPath(destinationNode);
  }

  return graph.nodes;
}

export function runDijkstraWithSteps(
  graph: Graph,
  startingNode: Node,
  destinationNode: Node | null = null,
  states: GraphState[] = [],
): Node[] {
  // Reset graph
  for (const node of graph.nodes) {
    node.value = Infinity;
    node.predecessor = null;
    node.visited = false;
  }

  states.length = 0;

  const queue = new PriorityQueue();

  startingNode.value = 0;
  queue.enqueue(startingNode);

  states.push(captureState(graph, null, queue, null));

  while (!queue.isEmpty()) {
    const currentNode = queue.dequeue()!;

    if (currentNode.visited) continue;

    // Select the next node
    states.push(captureState(graph, currentNode, queue, null));

    // We have reached our destination
    if (currentNode === destinationNode) {
      currentNode.visited = true;

      states.push(captureState(graph, currentNode, queue, null));

      break;
    }

    // Examine outgoing edges
    const nextNodeEdges = graph.edges.filter(
      (edge) => edge.from === currentNode && !edge.to.visited,
    );

    for (const edge of nextNodeEdges) {
      const nextNode = edge.to;
      const newDistance = currentNode.value + edge.weight;

      // Show which road is being checked
      states.push(captureState(graph, currentNode, queue, edge.id));

      if (newDistance < nextNode.value) {
        nextNode.value = newDistance;
        nextNode.predecessor = currentNode;

        queue.enqueue(nextNode);

        states.push(captureState(graph, currentNode, queue, edge.id));
      } else {
        states.push(captureState(graph, currentNode, queue, edge.id));
      }
    }

    // Finalise current node
    currentNode.visited = true;

    states.push(captureState(graph, currentNode, queue, null));
  }

  if (destinationNode !== null) {
    if (destinationNode.value === Infinity) return [];

    return reconstructPath(destinationNode);
  }

  return graph.nodes;
}
