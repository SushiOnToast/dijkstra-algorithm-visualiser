import type { Node, Edge, Graph, GraphState } from "./types.ts";

class PriorityQueue {
  private items: Node[] = [];

  enqueue(node: Node): void {
    this.items.push(node);
    this.items.sort((a, b) => a.value - b.value);
  }

  dequeue(): Node | undefined {
    return this.items.shift();
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }
}

export function reconstructPath(destinationNode: Node): Node[] {
  let currentNode: Node | null = destinationNode;
  const nodePath: Node[] = [];
  while (currentNode.predecessor !== null) {
    nodePath.unshift(currentNode.predecessor);
    currentNode = currentNode.predecessor;
  }

  return nodePath;
}

// store the current state of the graph for animation snapshots
export function captureState(graph: Graph, currentNode: Node): GraphState {
  return {
    currentNode: currentNode.id,
    nodes: graph.nodes.map((node) => ({
      id: node.id,
      value: node.value,
      predecessor: node.predecessor?.id ?? null,
      visited: node.visited,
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
  const states: GraphState[] = [];

  startingNode.value = 0;
  queue.enqueue(startingNode);
  states.push(captureState(graph, startingNode));

  while (!queue.isEmpty()) {
    const currentNode = queue.dequeue()!;

    if (currentNode.visited) continue;

    currentNode.visited = true;

    calcNextValues(currentNode, graph, queue);
    states.push(captureState(graph, currentNode));

    if (currentNode === destinationNode) break;
  }

  if (destinationNode !== null) {
    if (destinationNode.value === Infinity) return [];
    return reconstructPath(destinationNode);
  }

  return graph.nodes;
}
