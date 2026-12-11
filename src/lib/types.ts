export type Node = {
    id: string,
    label: string,
    value: number,
    predecessor: Node | null,
    visited: boolean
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
    currentNode: string;
}