import type { Node, Edge, Graph } from "./types.ts";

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

    if (currentNode === destinationNode) break;

    calcNextValues(currentNode, graph, queue);
  }

  if (destinationNode !== null) {
    if (destinationNode.value === Infinity) return [];
    return reconstructPath(destinationNode);
  }

  return graph.nodes;
}
