// renders the graph onto the SVG element

import type { Graph, Node, Edge } from "../algorithms/types";

// namespace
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

function drawRoad(edge: Edge): SVGGElement {
  const group = createSvgElement("g", {});

  const road = createSvgElement("line", {
    x1: String(edge.from.x),
    y1: String(edge.from.y),
    x2: String(edge.to.x),
    y2: String(edge.to.y),
    class: "road",
  });

  const midpointX = (edge.from.x + edge.to.x) / 2;
  const midpointY = (edge.from.y + edge.to.y) / 2;

  const weight = createSvgElement("text", {
    x: String(midpointX),
    y: String(midpointY - 8),
    class: "road-weight",
    "text-anchor": "middle",
  });

  weight.textContent = `${edge.weight}m`;

  group.append(road, weight);

  return group;
}

function drawNode(node: Node): SVGGElement {
  const group = createSvgElement("g", {
    class: `map-node node-${node.id}`,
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

export function renderMap(svg: SVGSVGElement, graph: Graph): void {
  svg.replaceChildren(); // empty canvas

  for (const edge of graph.edges) {
    if (edge.id.endsWith("-reverse")) continue; // don't draw bidirectional roads

    svg.appendChild(drawRoad(edge));
  }

  for (const node of graph.nodes) {
    svg.appendChild(drawNode(node));
  }
}
