"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KnowledgeGraphBuilder = void 0;
class KnowledgeGraphBuilder {
    /**
     * Parse explicit Obsidian [[wikilinks]] from raw text
     */
    parseWikiLinks(content) {
        const wikiRegex = /\[\[(.*?)\]\]/g;
        const links = [];
        let match;
        while ((match = wikiRegex.exec(content)) !== null) {
            if (match[1]) {
                // Strip alias if formatted as [[Note Name|Alias]]
                const targetName = match[1].split('|')[0].trim();
                links.push(targetName);
            }
        }
        return links;
    }
    /**
     * Builds nodes and graph edges from a list of KnowledgeItems
     */
    buildGraph(items, rawContentsMap) {
        const nodes = [];
        const edges = [];
        const edgeSet = new Set();
        const itemMap = new Map();
        const titleToIdMap = new Map();
        // 1. Build Node Map
        for (const item of items) {
            itemMap.set(item.id, item);
            titleToIdMap.set(item.title.toLowerCase(), item.id);
            nodes.push({
                id: item.id,
                title: item.title,
                topic: item.topic,
                category: item.category,
                learningType: item.learningType,
                masteryScore: item.masteryScore,
                retentionEstimate: item.retentionEstimate,
                val: Math.max(5, item.importance * 3 + item.questions.length),
            });
        }
        // 2. Compute Edges (Wikilinks, Prerequisites, Shared Tags)
        for (const item of items) {
            // 2a. Prerequisite Edges
            for (const prereq of item.prerequisites) {
                const targetId = titleToIdMap.get(prereq.toLowerCase());
                if (targetId && targetId !== item.id) {
                    const edgeId = `prereq-${targetId}->${item.id}`;
                    if (!edgeSet.has(edgeId)) {
                        edgeSet.add(edgeId);
                        edges.push({
                            id: edgeId,
                            source: targetId, // prerequisite points to current concept
                            target: item.id,
                            type: 'prerequisite',
                            weight: 0.9,
                            description: `${item.title} requires ${prereq}`,
                        });
                    }
                }
            }
            // 2b. Explicit Wikilink Edges
            const rawText = rawContentsMap?.get(item.id) || '';
            const wikiLinks = this.parseWikiLinks(rawText);
            for (const linkTitle of wikiLinks) {
                const targetId = titleToIdMap.get(linkTitle.toLowerCase());
                if (targetId && targetId !== item.id) {
                    const edgeId = `wiki-${item.id}->${targetId}`;
                    if (!edgeSet.has(edgeId)) {
                        edgeSet.add(edgeId);
                        edges.push({
                            id: edgeId,
                            source: item.id,
                            target: targetId,
                            type: 'wikilink',
                            weight: 0.8,
                        });
                    }
                }
            }
            // 2c. Tag / Topic Similarity Edges
            for (const otherItem of items) {
                if (otherItem.id === item.id)
                    continue;
                if (otherItem.topic === item.topic && item.topic) {
                    const edgeId = `topic-${[item.id, otherItem.id].sort().join('-')}`;
                    if (!edgeSet.has(edgeId)) {
                        edgeSet.add(edgeId);
                        edges.push({
                            id: edgeId,
                            source: item.id,
                            target: otherItem.id,
                            type: 'semantic',
                            weight: 0.6,
                            description: `Shared Topic: ${item.topic}`,
                        });
                    }
                }
            }
        }
        return { nodes, edges };
    }
}
exports.KnowledgeGraphBuilder = KnowledgeGraphBuilder;
//# sourceMappingURL=graph-builder.js.map