export type EdgeType = 'wikilink' | 'semantic' | 'prerequisite' | 'tag' | 'category';
export interface GraphNode {
    id: string;
    title: string;
    topic: string;
    category: string;
    learningType: string;
    masteryScore: number;
    retentionEstimate: number;
    val: number;
}
export interface GraphEdge {
    id: string;
    source: string;
    target: string;
    type: EdgeType;
    weight: number;
    description?: string;
}
export interface KnowledgeGraphData {
    nodes: GraphNode[];
    edges: GraphEdge[];
}
//# sourceMappingURL=graph.d.ts.map