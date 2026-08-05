import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import chokidar from 'chokidar';
import { SourceDocument } from '@letmecook/shared';
import { MarkdownParser } from '@letmecook/knowledge-engine';

export interface ObsidianConnectorConfig {
  vaultPath: string;
  ignorePatterns?: string[];
}

export class ObsidianConnector {
  public readonly id = 'obsidian';
  public readonly name = 'Obsidian Vault Connector';

  private vaultPath: string = '';
  private ignorePatterns: string[] = ['.obsidian', '.trash', '.git', 'node_modules'];
  private parser: MarkdownParser;
  private watcher: chokidar.FSWatcher | null = null;

  constructor() {
    this.parser = new MarkdownParser();
  }

  public async connect(config: ObsidianConnectorConfig): Promise<boolean> {
    try {
      const stats = await fs.stat(config.vaultPath);
      if (!stats.isDirectory()) return false;
      this.vaultPath = config.vaultPath;
      if (config.ignorePatterns) {
        this.ignorePatterns = config.ignorePatterns;
      }
      return true;
    } catch {
      return false;
    }
  }

  public async scan(): Promise<SourceDocument[]> {
    if (!this.vaultPath) throw new Error('Obsidian connector not connected.');
    const files = await this.discoverMarkdownFiles(this.vaultPath);
    const documents: SourceDocument[] = [];

    for (const filePath of files) {
      try {
        const doc = await this.parseFileToSourceDocument(filePath);
        documents.push(doc);
      } catch (err) {
        console.warn(`[ObsidianConnector] Error reading file ${filePath}:`, err);
      }
    }

    return documents;
  }

  public async startWatching(
    onDocumentChange: (doc: SourceDocument, eventType: 'create' | 'update' | 'delete') => Promise<void>
  ): Promise<void> {
    if (!this.vaultPath) throw new Error('Obsidian connector not connected.');

    this.watcher = chokidar.watch(this.vaultPath, {
      ignored: this.ignorePatterns.map(p => `**/${p}/**`),
      persistent: true,
      ignoreInitial: true,
    });

    this.watcher
      .on('add', async (filePath) => {
        if (!filePath.endsWith('.md')) return;
        try {
          const doc = await this.parseFileToSourceDocument(filePath);
          await onDocumentChange(doc, 'create');
        } catch (err) {
          console.warn('[ObsidianConnector] Failed on add:', err);
        }
      })
      .on('change', async (filePath) => {
        if (!filePath.endsWith('.md')) return;
        try {
          const doc = await this.parseFileToSourceDocument(filePath);
          await onDocumentChange(doc, 'update');
        } catch (err) {
          console.warn('[ObsidianConnector] Failed on change:', err);
        }
      })
      .on('unlink', async (filePath) => {
        if (!filePath.endsWith('.md')) return;
        const relativePath = path.relative(this.vaultPath, filePath);
        const dummyDoc: SourceDocument = {
          id: `obsidian-${Buffer.from(relativePath).toString('hex').slice(0, 16)}`,
          sourceType: 'obsidian',
          sourceUri: relativePath,
          title: path.basename(filePath, '.md'),
          rawContent: '',
          cleanContent: '',
          metadata: {},
          hash: '',
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        await onDocumentChange(dummyDoc, 'delete');
      });
  }

  public async stopWatching(): Promise<void> {
    if (this.watcher) {
      await this.watcher.close();
      this.watcher = null;
    }
  }

  private async parseFileToSourceDocument(filePath: string): Promise<SourceDocument> {
    const rawContent = await fs.readFile(filePath, 'utf-8');
    const relativePath = path.relative(this.vaultPath, filePath);
    const parsed = this.parser.parse(rawContent, filePath, this.vaultPath);
    const fileStats = await fs.stat(filePath);
    const hash = crypto.createHash('sha256').update(rawContent).digest('hex');

    return {
      id: `obsidian-${Buffer.from(relativePath).toString('hex').slice(0, 16)}`,
      sourceType: 'obsidian',
      sourceUri: relativePath,
      title: parsed.title,
      rawContent,
      cleanContent: parsed.cleanContent,
      metadata: {
        author: parsed.frontmatter.author as string,
        creationDate: fileStats.birthtime,
        modifiedDate: fileStats.mtime,
        tags: parsed.tags,
        aliases: parsed.aliases,
        folderHierarchy: parsed.folderHierarchy,
        wikilinks: parsed.wikilinks,
        tasks: parsed.tasks,
        headings: parsed.headings,
      },
      hash,
      createdAt: fileStats.birthtime,
      updatedAt: fileStats.mtime,
    };
  }

  private async discoverMarkdownFiles(dirPath: string): Promise<string[]> {
    const results: string[] = [];
    const entries = await fs.readdir(dirPath, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dirPath, entry.name);
      if (this.ignorePatterns.some(pat => entry.name === pat || fullPath.includes(pat))) {
        continue;
      }
      if (entry.isDirectory()) {
        const subFiles = await this.discoverMarkdownFiles(fullPath);
        results.push(...subFiles);
      } else if (entry.isFile() && entry.name.endsWith('.md')) {
        results.push(fullPath);
      }
    }
    return results;
  }
}
