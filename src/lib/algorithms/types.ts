export type Node = {
    id: string,
    label: string,
    x: number,
    y: number,
    value: number,
    predecessor: Node | null,
    visited: boolean,
    icon?: string;
}

export type Edge = {
    id: string,
    from: Node,
    to: Node,
    weight: number,
}

export type Graph = {
    nodes: Node[],
    edges: Edge[]
}

export type NodeState = {
    id: string,
    value: number;
    predecessor: string | null; // storing string so it doesn't store pointer to actual node
    visited: boolean;
}

export type GraphState = {
  nodes: NodeState[];
  currentNode: string | null;
  currentEdge: string | null;
  queue: QueueItem[];
};

export type QueueItem = {
  id: string;
  value: number;
};