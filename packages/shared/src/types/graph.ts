export type EdgeType = 'wikilink' | 'semantic' | 'prerequisite' | 'tag' | 'category';

export interface GraphNode {
  id: string; // noteId / knowledgeItemId
  title: string;
  topic: string;
  category: string;
  learningType: string;
  masteryScore: number;
  retentionEstimate: number;
  val: number; // size metric for visualization
}

export interface GraphEdge {
  id: string;
  source: string; // node id
  target: string; // node id
  type: EdgeType;
  weight: number; // 0.0 - 1.0 similarity / strength
  description?: string;
}

export interface KnowledgeGraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
}
