# CONNECTORS.md — Source Connectors Specification

> **Source-Agnostic Ingestion Layer for letmecook**

To ensure **letmecook** remains a universal Memory Operating System, all content providers (Obsidian, PDF, GitHub, YouTube, Readwise, Notion) must implement a uniform `SourceConnector` interface.

---

# Connector Interface Definition

```typescript
export interface ConnectorConfig {
  id: string;
  name: string;
  enabled: boolean;
  options: Record<string, unknown>;
}

export interface SourceDocument {
  id: string;
  sourceType: string;
  sourceUri: string;
  title: string;
  rawContent: string;
  cleanContent: string;
  metadata: {
    author?: string;
    creationDate?: Date;
    modifiedDate?: Date;
    tags?: string[];
    aliases?: string[];
    folderHierarchy?: string[];
    [key: string]: unknown;
  };
  hash: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface SourceConnector {
  readonly id: string;
  readonly name: string;

  /**
   * Connect to and validate source credentials or directory path
   */
  connect(config: ConnectorConfig): Promise<boolean>;

  /**
   * Perform initial scan and return all available documents
   */
  scan(): Promise<SourceDocument[]>;

  /**
   * Start real-time incremental watching for changes
   */
  startWatching(onDocumentChange: (doc: SourceDocument, eventType: 'create' | 'update' | 'delete') => Promise<void>): Promise<void>;

  /**
   * Stop watching source
   */
  stopWatching(): Promise<void>;
}
```

---

# Supported & Planned Connectors

| Connector ID | Source System | Status | Key Features |
| :--- | :--- | :--- | :--- |
| `obsidian` | Obsidian Vault Directory | **Production Ready** | YAML Frontmatter, `[[wikilinks]]`, `#tags`, tasks, media embeds, chokidar watcher |
| `pdf` | Research Papers / PDFs | *Planned Phase 9* | OCR text extraction, paper title/authors parsing, section splitting |
| `github` | Repositories / Code | *Planned Phase 9* | Code file parsing, README extraction, commit diff summary |
| `youtube` | Video Transcripts | *Planned Phase 10* | Auto-caption retrieval, video timestamp indexing, summary generation |
| `readwise` | Highlights / Kindle | *Planned Phase 10* | Book highlights sync, article notes ingestion |
| `notion` | Notion Databases | *Planned Phase 10* | Block tree to markdown conversion, property mapping |
