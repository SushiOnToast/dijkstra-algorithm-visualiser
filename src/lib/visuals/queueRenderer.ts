
import type { Graph, QueueItem } from "../algorithms/types";

export function renderPriorityQueue(
  container: HTMLDivElement,
  queue: QueueItem[],
  graph: Graph,
): void {
  container.replaceChildren();

  if (queue.length === 0) {
    const empty = document.createElement("p");
    empty.className = "queue-empty";
    empty.textContent = "No nodes waiting!";
    container.appendChild(empty);
    return;
  }

  const nodeLookup = new Map(
    graph.nodes.map((node) => [node.id, node]),
  );

  queue.forEach((item, index) => {
    const node = nodeLookup.get(item.id);
    if (!node) return;

    const entry = document.createElement("div");
    entry.className = "queue-entry";

    if (index === 0) {
      entry.classList.add("queue-next");
    }

    const name = document.createElement("span");
    name.className = "queue-node-name";
    name.textContent = node.label;

    const distance = document.createElement("span");
    distance.className = "queue-distance";
    distance.textContent = `${item.value} min`;

    entry.append(name, distance);

    if (index === 0) {
      const badge = document.createElement("span");
      badge.className = "queue-badge";
      badge.textContent = "NEXT";
      entry.appendChild(badge);
    }

    container.appendChild(entry);
  });
}
