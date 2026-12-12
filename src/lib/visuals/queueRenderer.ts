
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";

import type { Graph, QueueItem } from "../algorithms/types";

gsap.registerPlugin(Flip);

const queueElements = new Map<string, HTMLDivElement>();

export function renderPriorityQueue(
  container: HTMLDivElement,
  queue: QueueItem[],
  graph: Graph,
): void {
  const nodeLookup = new Map(
    graph.nodes.map((node) => [node.id, node]),
  );

  // Capture current positions before changing the layout.
  const previousState = Flip.getState(
    Array.from(queueElements.values()),
  );

  const activeIds = new Set(queue.map((item) => item.id));

  // Remove entries that are no longer in the queue.
  for (const [id, element] of queueElements) {
    if (!activeIds.has(id)) {
      element.remove();
      queueElements.delete(id);
    }
  }

  // Add or update entries.
  queue.forEach((item, index) => {
    const node = nodeLookup.get(item.id);
    if (!node) return;

    let entry = queueElements.get(item.id);

    if (!entry) {
      entry = document.createElement("div");
      entry.className = "queue-entry";
      entry.dataset.nodeId = item.id;

      const name = document.createElement("span");
      name.className = "queue-node-name";

      const distance = document.createElement("span");
      distance.className = "queue-distance";

      entry.append(name, distance);

      queueElements.set(item.id, entry);
    }

    const name = entry.querySelector(".queue-node-name");
    const distance = entry.querySelector(".queue-distance");

    if (name) name.textContent = node.label;
    if (distance) distance.textContent = `${item.value} min`;

    entry.classList.toggle("queue-next", index === 0);


    // Appending an existing element moves it to the new position.
    container.appendChild(entry);
  });

  // Animate elements from their previous positions to their new ones.
  Flip.from(previousState, {
    duration: 0.4,
    ease: "power2.inOut",
    absolute: false,
    stagger: 0.04,
  });
}
