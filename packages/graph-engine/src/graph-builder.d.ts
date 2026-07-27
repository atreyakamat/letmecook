import { KnowledgeItem, KnowledgeGraphData } from '@letmecook/shared';
export declare class KnowledgeGraphBuilder {
    /**
     * Parse explicit Obsidian [[wikilinks]] from raw text
     */
    parseWikiLinks(content: string): string[];
    /**
     * Builds nodes and graph edges from a list of KnowledgeItems
     */
    buildGraph(items: KnowledgeItem[], rawContentsMap?: Map<string, string>): KnowledgeGraphData;
}
//# sourceMappingURL=graph-builder.d.ts.map