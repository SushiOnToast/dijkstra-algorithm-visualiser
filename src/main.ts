import { map } from "./lib/data/map";
import { renderMap, applyVisualState } from "./lib/visuals/renderer";
import "./style.css";

const svg = document.querySelector<SVGSVGElement>("#map");

if (!svg) throw new Error("Map SVG element not found");

renderMap(svg, map);

applyVisualState(svg, {
  nodes: {
    A: "current",
    B: "discovered",
    C: "discovered",
    D: "unvisited",
    E: "unvisited",
    F: "unvisited",
    G: "unvisited",
    H: "unvisited",
    I: "unvisited",
  },
  edges: {
    "edge-0": "checking",
  },
});
