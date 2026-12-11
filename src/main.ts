import { map, nodes } from "./lib/data/map";

import { runDijkstraWithSteps } from "./lib/algorithms/dijkstra";
import { renderMap, applyVisualState, moveGhost } from "./lib/visuals/renderer";
import { renderPriorityQueue } from "./lib/visuals/queueRenderer";

import { convertGraphState } from "./lib/visuals/stateConverter";

import type { GraphState } from "./lib/algorithms/types";

import "./style.css";

const svgElement = document.querySelector("#map");
const nextButton = document.querySelector("#next-step");
const stepLabelElement = document.querySelector("#step-label");
const previousButton = document.querySelector("#previous-step");
const resetButton = document.querySelector("#reset");
const queueContainer =
  document.querySelector<HTMLDivElement>("#priority-queue");

if (
  !(svgElement instanceof SVGSVGElement) ||
  !(nextButton instanceof HTMLButtonElement) ||
  !(stepLabelElement instanceof HTMLParagraphElement) ||
  !(previousButton instanceof HTMLButtonElement) ||
  !(resetButton instanceof HTMLButtonElement)||
  !(queueContainer instanceof HTMLDivElement)
) {
  throw new Error("Required elements not found");
}

const svg = svgElement;
const stepLabel = stepLabelElement;

// Render map
renderMap(svg, map);

// Generate snapshots
const states: GraphState[] = [];

const path = runDijkstraWithSteps(map, nodes[0], nodes[8], states);

// Convert snapshots
const visualStates = states.map((state, index) =>
  convertGraphState(map, state, index === states.length - 1 ? path : []),
);

// Track current step
let currentStep = 0;

function displayStep(index: number): void {
  const graphState = states[index];
  const visualState = visualStates[index];

  applyVisualState(svg, visualState, graphState, map);

  const ghostNodeId = graphState.currentNode ?? nodes[0].id;
  moveGhost(svg, map, ghostNodeId);

  stepLabel.textContent = `Step ${index + 1} of ${states.length}`;

  previousButton.disabled = index === 0;
  nextButton.disabled = index === states.length - 1;

  renderPriorityQueue(queueContainer, graphState.queue, map);
}

nextButton.addEventListener("click", () => {
  if (currentStep < states.length - 1) {
    currentStep++;
    displayStep(currentStep);
  }
});

previousButton.addEventListener("click", () => {
  if (currentStep > 0) {
    currentStep--;
    displayStep(currentStep);
  }
});

resetButton.addEventListener("click", () => {
  currentStep = 0;
  displayStep(currentStep);
});

displayStep(currentStep);
