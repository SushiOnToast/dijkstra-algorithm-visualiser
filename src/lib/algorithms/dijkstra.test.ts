import { expect, test } from "vitest";
import { runDijkstra, reconstructPath } from "./dijkstra";

import type { Graph, Node, Edge } from "./types";

function createTestGraph(
  nodeIds: string[],
  connections: [string, string, number][],
): { graph: Graph; nodes: Record<string, Node> } {
  const nodes: Record<string, Node> = {};

  for (const id of nodeIds) {
    nodes[id] = {
      id,
      label: id,
      x: 0,
      y: 0,
      value: Infinity,
      predecessor: null,
      visited: false,
    };
  }

  const edges: Edge[] = [];

  connections.forEach(([from, to, weight], i) => {
    edges.push({
      id: `edge-${i}`,
      from: nodes[from],
      to: nodes[to],
      weight,
    });

    edges.push({
      id: `edge-${i}-reverse`,
      from: nodes[to],
      to: nodes[from],
      weight,
    });
  });

  return {
    graph: {
      nodes: Object.values(nodes),
      edges,
    },
    nodes,
  };
}

// actual tests

test("finds the shortest path", () => {
  const { graph, nodes } = createTestGraph(
    ["A", "B", "C"],
    [
      ["A", "B", 4],
      ["B", "C", 3],
      ["A", "C", 8],
    ],
  );

  const result = runDijkstra(graph, nodes.A);

  expect(nodes.C.value).toBe(7);
  expect(nodes.C.predecessor).toBe(nodes.B);
});

test("updates previously discovered routes", () => {
  const { graph, nodes } = createTestGraph(
    ["A", "B", "C", "D"],
    [
      ["A", "B", 10],
      ["A", "C", 2],
      ["C", "B", 3],
      ["B", "D", 2],
      ["C", "D", 10],
    ],
  );

  const result = runDijkstra(graph, nodes.A);

  expect(nodes.B.value).toBe(5);
  expect(nodes.B.predecessor).toBe(nodes.C);

  expect(nodes.D.value).toBe(7);
  expect(nodes.D.predecessor).toBe(nodes.B);
});

test("handles unreachable nodes", () => {
  const { graph, nodes } = createTestGraph(["A", "B", "C"], [["A", "B", 5]]);

  const result = runDijkstra(graph, nodes.A);

  expect(nodes.B.value).toBe(5);
  expect(nodes.C.value).toBe(Infinity);
  expect(nodes.C.predecessor).toBe(null);
  expect(nodes.C.visited).toBe(false);
});

test("reconstructs the path in the correct order", () => {
  const { graph, nodes } = createTestGraph(
    ["A", "B", "C", "D"],
    [
      ["A", "B", 4],
      ["B", "C", 3],
      ["C", "D", 2],
    ],
  );

  runDijkstra(graph, nodes.A);

  const path = reconstructPath(nodes.D);

  expect(path).toEqual([nodes.A, nodes.B, nodes.C, nodes.D]);
});


test("reconstructs a path when the destination is the starting node", () => {
  const { graph, nodes } = createTestGraph(
    ["A", "B"],
    [["A", "B", 5]],
  );

  runDijkstra(graph, nodes.A);

  const path = reconstructPath(nodes.A);

  expect(path).toEqual([nodes.A]);
});

test("returns an empty path for an unreachable destination", () => {
  const { graph, nodes } = createTestGraph(
    ["A", "B", "C"],
    [["A", "B", 5]],
  );

  const path = runDijkstra(graph, nodes.A, nodes.C);

  expect(path).toEqual([]);
});

test("returns the shortest path to the destination", () => {
  const { graph, nodes } = createTestGraph(
    ["A", "B", "C", "D"],
    [
      ["A", "B", 10],
      ["A", "C", 2],
      ["C", "B", 3],
      ["B", "D", 2],
      ["C", "D", 10],
    ],
  );

  const path = runDijkstra(graph, nodes.A, nodes.D);

  expect(path).toEqual([nodes.A, nodes.C, nodes.B, nodes.D]);
  expect(nodes.D.value).toBe(7);
});

