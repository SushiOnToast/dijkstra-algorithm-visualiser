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