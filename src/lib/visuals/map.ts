
import type { Node, Edge, Graph } from "../algorithms/types";

const nodes: Node[] = [
  {
    id: "A",
    label: "Park",
    x: 100,
    y: 250,
    value: Infinity,
    predecessor: null,
    visited: false,
  },
  {
    id: "B",
    label: "Winter Street",
    x: 270,
    y: 120,
    value: Infinity,
    predecessor: null,
    visited: false,
  },
  {
    id: "C",
    label: "Library",
    x: 270,
    y: 380,
    value: Infinity,
    predecessor: null,
    visited: false,
  },
  {
    id: "D",
    label: "Main Square",
    x: 450,
    y: 100,
    value: Infinity,
    predecessor: null,
    visited: false,
  },
  {
    id: "E",
    label: "Crossroads",
    x: 450,
    y: 250,
    value: Infinity,
    predecessor: null,
    visited: false,
  },
  {
    id: "F",
    label: "Florist",
    x: 450,
    y: 410,
    value: Infinity,
    predecessor: null,
    visited: false,
  },
  {
    id: "G",
    label: "Market",
    x: 650,
    y: 100,
    value: Infinity,
    predecessor: null,
    visited: false,
  },
  {
    id: "H",
    label: "Museum",
    x: 650,
    y: 350,
    value: Infinity,
    predecessor: null,
    visited: false,
  },
  {
    id: "I",
    label: "Coffee Shop",
    x: 780,
    y: 250,
    value: Infinity,
    predecessor: null,
    visited: false,
  },
];


const connections: [string, string, number][] = [
  ["A", "B", 4],
  ["A", "C", 3],
  ["B", "D", 5],
  ["B", "E", 2],
  ["C", "E", 4],
  ["C", "F", 6],
  ["D", "E", 2],
  ["D", "G", 3],
  ["E", "F", 3],
  ["E", "H", 5],
  ["F", "H", 2],
  ["G", "I", 6],
  ["H", "I", 3],
];

const nodeLookup = Object.fromEntries(
  nodes.map((node) => [node.id, node])
) as Record<string, Node>;

const edges: Edge[] = [];

connections.forEach(([from, to, weight], i) => {
  edges.push({
    id: `edge-${i}`,
    from: nodeLookup[from],
    to: nodeLookup[to],
    weight,
  });

  edges.push({
    id: `edge-${i}-reverse`,
    from: nodeLookup[to],
    to: nodeLookup[from],
    weight,
  });
});

export const map: Graph = {
  nodes,
  edges,
};

export { nodes, edges };
