import { map } from "./lib/data/map";
import { renderMap } from "./lib/visuals/renderer";
import "./style.css";

const svg = document.querySelector<SVGSVGElement>("#map");

if (!svg) {
  throw new Error("Map SVG element not found");
}

renderMap(svg, map);