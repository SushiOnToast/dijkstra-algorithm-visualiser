import type { Graph, Node, Edge, GraphState } from "../algorithms/types";
import type { VisualState } from "./states";
import ghostImage from "../../assets/ghost.png";

// --------------------------------------------------
// SVG HELPERS
// --------------------------------------------------

const SVG_NS = "http://www.w3.org/2000/svg";

function createSvgElement<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attributes: Record<string, string>,
): SVGElementTagNameMap[K] {
  const element = document.createElementNS(SVG_NS, tag);

  for (const [key, value] of Object.entries(attributes)) {
    element.setAttribute(key, value);
  }

  return element;
}

// --------------------------------------------------
// SVG DEFINITIONS
// --------------------------------------------------

function drawArrowhead(): SVGDefsElement {
  const defs = createSvgElement("defs", {});

  const marker = createSvgElement("marker", {
    id: "arrowhead",
    viewBox: "0 0 10 10",
    refX: "8",
    refY: "5",
    markerWidth: "6",
    markerHeight: "6",
    orient: "auto-start-reverse",
  });

  const arrow = createSvgElement("path", {
    d: "M 0 0 L 10 5 L 0 10 z",
    class: "arrowhead",
  });

  marker.appendChild(arrow);
  defs.appendChild(marker);

  return defs;
}

// --------------------------------------------------
// DRAWING FUNCTIONS
// --------------------------------------------------

function drawRoad(edge: Edge): SVGGElement {
  const group = createSvgElement("g", {
    "data-edge-id": edge.id,
  });

  const road = createSvgElement("line", {
    x1: String(edge.from.x),
    y1: String(edge.from.y),
    x2: String(edge.to.x),
    y2: String(edge.to.y),
    class: "road",
  });

  const weight = createSvgElement("text", {
    x: String((edge.from.x + edge.to.x) / 2),
    y: String((edge.from.y + edge.to.y) / 2 - 8),
    class: "road-weight",
    "text-anchor": "middle",
  });

  weight.textContent = `${edge.weight} min`;

  group.append(road, weight);

  return group;
}

function drawNode(node: Node): SVGGElement {
  const group = createSvgElement("g", {
    class: `map-node node-${node.id}`,
    "data-node-id": node.id,
    transform: `translate(${node.x}, ${node.y})`,
  });

  if (node.icon) {
    const image = createSvgElement("image", {
      href: node.icon,
      x: "-20",
      y: "-20",
      width: "40",
      height: "40",
      class: "location-icon",
    });

    group.appendChild(image);
  } else {
    const placeholder = createSvgElement("circle", {
      cx: "0",
      cy: "0",
      r: "15",
      class: "node-placeholder",
    });

    group.appendChild(placeholder);
  }

  const distance = createSvgElement("text", {
    x: "0",
    y: "-27",
    class: "node-distance",
    "text-anchor": "middle",
  });

  distance.textContent = "∞";
  group.appendChild(distance);

  const label = createSvgElement("text", {
    x: "0",
    y: "32",
    class: "node-label",
    "text-anchor": "middle",
  });

  label.textContent = node.label;
  group.appendChild(label);

  return group;
}

function drawPredecessorArrow(node: Node): SVGGElement {
  const group = createSvgElement("g", {
    class: "predecessor-arrow",
    "data-predecessor-for": node.id,
    opacity: "0",
  });

  const line = createSvgElement("line", {
    class: "predecessor-line",
    "marker-end": "url(#arrowhead)",
  });

  group.appendChild(line);

  return group;
}

function drawGhost(): SVGGElement {
    const ghost = createSvgElement("g", {
        id: "ghost",
        class: "ghost"
    });

    const image = createSvgElement("image", {
        href: ghostImage,
        x: "-20",
        y: "-50",
        width: "40",
        height: "40",
        "image-rendering": "pixelated"
    });

    ghost.appendChild(image);
    return ghost;
}

// --------------------------------------------------
// UPDATE FUNCTIONS
// --------------------------------------------------

function updatePredecessorArrow(
  svg: SVGSVGElement,
  node: Node,
  predecessor: Node | null,
): void {
  const arrow = svg.querySelector<SVGGElement>(
    `[data-predecessor-for="${node.id}"]`,
  );

  if (!arrow) return;

  if (!predecessor) {
    arrow.setAttribute("opacity", "0");
    return;
  }

  const dx = predecessor.x - node.x;
  const dy = predecessor.y - node.y;
  const length = Math.hypot(dx, dy);

  if (length === 0) return;

  // Calculate the direction from this node to its predecessor.
  const ux = dx / length;
  const uy = dy / length;

  // Keep the arrow clear of both nodes.
  const offset = 24;

  const line = arrow.querySelector("line");

  if (!line) return;

  line.setAttribute("x1", String(node.x + ux * offset));
  line.setAttribute("y1", String(node.y + uy * offset));
  line.setAttribute("x2", String(predecessor.x - ux * offset));
  line.setAttribute("y2", String(predecessor.y - uy * offset));

  arrow.setAttribute("opacity", "1");
}

// --------------------------------------------------
// EXPORTED FUNCTIONS
// --------------------------------------------------

export function renderMap(svg: SVGSVGElement, graph: Graph): void {
  svg.replaceChildren();

  // SVG definitions
  svg.appendChild(drawArrowhead());

  // Roads
  for (const edge of graph.edges) {
    if (edge.id.endsWith("-reverse")) continue;

    svg.appendChild(drawRoad(edge));
  }

  // Predecessor arrows (behind the nodes)
  for (const node of graph.nodes) {
    svg.appendChild(drawPredecessorArrow(node));
  }

  // Nodes
  for (const node of graph.nodes) {
    svg.appendChild(drawNode(node));
  }

  // Ghost (in front of everything)
  svg.appendChild(drawGhost());
}

export function applyVisualState(
  svg: SVGSVGElement,
  state: VisualState,
  graphState: GraphState,
  graph: Graph,
): void {
  // Lookups avoid repeatedly searching arrays.
  const nodeLookup = new Map(graph.nodes.map((node) => [node.id, node]));
  const stateLookup = new Map(
    graphState.nodes.map((node) => [node.id, node]),
  );

  // Update node appearances and distances.
  for (const [nodeId, nodeState] of Object.entries(state.nodes)) {
    const element = svg.querySelector(`[data-node-id="${nodeId}"]`);

    if (!element) continue;

    element.setAttribute("data-state", nodeState);

    const distance = element.querySelector(".node-distance");
    const value = stateLookup.get(nodeId)?.value;

    if (distance) {
      distance.textContent =
        value === undefined || value === Infinity ? "∞" : `${value} min`;
    }
  }

  // Update edge appearances.
  for (const [edgeId, edgeState] of Object.entries(state.edges)) {
    const element = svg.querySelector(`[data-edge-id="${edgeId}"]`);

    if (element) {
      element.setAttribute("data-state", edgeState);
    }
  }

  // Update predecessor arrows.
  for (const nodeState of graphState.nodes) {
    const node = nodeLookup.get(nodeState.id);
    const predecessor = nodeState.predecessor
      ? nodeLookup.get(nodeState.predecessor) ?? null
      : null;

    if (!node) continue;

    updatePredecessorArrow(svg, node, predecessor);
  }
}

export function moveGhost(
  svg: SVGSVGElement,
  graph: Graph,
  nodeId: string,
): void {
  const ghost = svg.querySelector<SVGGElement>("#ghost");
  const node = graph.nodes.find((node) => node.id === nodeId);

  if (!ghost || !node) return;

  ghost.style.transform = `translate(${node.x}px, ${node.y}px)`;
}
