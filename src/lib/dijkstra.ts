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

export function runDijkstra(graph: Graph, startingNode: Node): Node[] {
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
  }

  return graph.nodes;
}
