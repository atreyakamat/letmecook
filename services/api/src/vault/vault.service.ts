import { Injectable } from '@nestjs/common';
import fs from 'fs/promises';
import path from 'path';
import { MarkdownParser, NoteProcessor } from '@letmecook/knowledge-engine';
import { KnowledgeGraphBuilder } from '@letmecook/graph-engine';
import { NotesService } from '../notes/notes.service';
import { KnowledgeItem } from '@letmecook/shared';

export interface VaultConfig {
  vaultPath: string;
  ignorePatterns: string[];
  lastScannedAt?: string;
}

export interface IngestionProgress {
  isScanning: boolean;
  totalFiles: number;
  scannedFiles: number;
  aiProcessedFiles: number;
  failedFiles: { path: string; error: string }[];
  processingRate: number; // files/sec
  estimatedRemainingSeconds: number;
  topicsDetected: string[];
  totalTags: string[];
  graphNodeCount: number;
  graphEdgeCount: number;
}

@Injectable()
export class VaultService {
  private config: VaultConfig = {
    vaultPath: '',
    ignorePatterns: ['.obsidian', '.trash', '.git', 'node_modules'],
  };

  private markdownParser: MarkdownParser;
  private noteProcessor: NoteProcessor;
  private graphBuilder: KnowledgeGraphBuilder;

  private progress: IngestionProgress = {
    isScanning: false,
    totalFiles: 0,
    scannedFiles: 0,
    aiProcessedFiles: 0,
    failedFiles: [],
    processingRate: 0,
    estimatedRemainingSeconds: 0,
    topicsDetected: [],
    totalTags: [],
    graphNodeCount: 0,
    graphEdgeCount: 0,
  };

  constructor(private readonly notesService: NotesService) {
    this.markdownParser = new MarkdownParser();
    this.noteProcessor = new NoteProcessor();
    this.graphBuilder = new KnowledgeGraphBuilder();
  }

  public async setVaultConfig(vaultPath: string, ignorePatterns?: string[]): Promise<{ success: boolean; config: VaultConfig }> {
    try {
      const stats = await fs.stat(vaultPath);
      if (!stats.isDirectory()) {
        throw new Error(`Path ${vaultPath} is not a valid directory.`);
      }
    } catch (err) {
      throw new Error(`Vault directory does not exist: ${vaultPath}`);
    }

    this.config = {
      vaultPath,
      ignorePatterns: ignorePatterns || ['.obsidian', '.trash', '.git', 'node_modules'],
      lastScannedAt: this.config.lastScannedAt,
    };

    return { success: true, config: this.config };
  }

  public getVaultConfig(): VaultConfig {
    return this.config;
  }

  public getProgress(): IngestionProgress {
    const items = this.notesService.getAllKnowledgeItems();
    const topics = Array.from(new Set(items.map(i => i.topic).filter(Boolean)));
    const tags = Array.from(new Set(items.flatMap(i => i.tags || [])));
    const graphData = this.graphBuilder.buildGraph(items, this.notesService.getRawContentsMap());

    return {
      ...this.progress,
      aiProcessedFiles: items.length,
      topicsDetected: topics,
      totalTags: tags,
      graphNodeCount: graphData.nodes.length,
      graphEdgeCount: graphData.edges.length,
    };
  }

  public async triggerVaultScan(): Promise<{ message: string; scannedCount: number }> {
    if (!this.config.vaultPath) {
      throw new Error('No vault directory configured. Please select a vault first.');
    }

    this.progress.isScanning = true;
    this.progress.scannedFiles = 0;
    this.progress.failedFiles = [];
    const startTime = Date.now();

    try {
      const mdFiles = await this.discoverMarkdownFiles(this.config.vaultPath);
      this.progress.totalFiles = mdFiles.length;

      for (const filePath of mdFiles) {
        try {
          const rawContent = await fs.readFile(filePath, 'utf-8');
          const relativePath = path.relative(this.config.vaultPath, filePath);

          // 1. Fast Markdown Structural Parse
          const parsed = this.markdownParser.parse(rawContent, filePath, this.config.vaultPath);

          // 2. Process Note into Knowledge Item & Store
          await this.notesService.processAndStoreNote(relativePath, parsed.title, rawContent);

          this.progress.scannedFiles += 1;
        } catch (err: any) {
          const relativePath = path.relative(this.config.vaultPath, filePath);
          console.warn(`[VaultService] Ingestion failed for note ${relativePath}:`, err);
          this.progress.failedFiles.push({ path: relativePath, error: err.message || String(err) });
        }

        // Calculate rate & ETA
        const elapsed = (Date.now() - startTime) / 1000;
        this.progress.processingRate = elapsed > 0 ? Number((this.progress.scannedFiles / elapsed).toFixed(1)) : 0;
        const remaining = this.progress.totalFiles - this.progress.scannedFiles;
        this.progress.estimatedRemainingSeconds = this.progress.processingRate > 0 ? Math.round(remaining / this.progress.processingRate) : 0;
      }

      this.config.lastScannedAt = new Date().toISOString();
      return { message: `Vault scan completed successfully. Processed ${this.progress.scannedFiles} notes.`, scannedCount: this.progress.scannedFiles };
    } finally {
      this.progress.isScanning = false;
    }
  }

  public async retryFailed(): Promise<{ retriedCount: number }> {
    const failed = [...this.progress.failedFiles];
    this.progress.failedFiles = [];
    let count = 0;

    for (const f of failed) {
      const fullPath = path.join(this.config.vaultPath, f.path);
      try {
        const rawContent = await fs.readFile(fullPath, 'utf-8');
        const parsed = this.markdownParser.parse(rawContent, fullPath, this.config.vaultPath);
        await this.notesService.processAndStoreNote(f.path, parsed.title, rawContent);
        count++;
      } catch (err: any) {
        this.progress.failedFiles.push({ path: f.path, error: err.message || String(err) });
      }
    }

    return { retriedCount: count };
  }

  private async discoverMarkdownFiles(dirPath: string): Promise<string[]> {
    const results: string[] = [];
    const entries = await fs.readdir(dirPath, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dirPath, entry.name);

      // Check ignore rules
      if (this.config.ignorePatterns.some(pat => entry.name === pat || fullPath.includes(pat))) {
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
