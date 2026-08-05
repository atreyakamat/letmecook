import { Injectable } from '@nestjs/common';
import { ObsidianConnector } from '@letmecook/connector-obsidian';
import { PDFConnector } from '@letmecook/connector-pdf';
import { GitHubConnector } from '@letmecook/connector-github';
import { SourceDocument } from '@letmecook/shared';

export interface ConnectorStatus {
  id: string;
  name: string;
  enabled: boolean;
  status: 'active' | 'configured' | 'available';
  description: string;
}

@Injectable()
export class ConnectorsService {
  private obsidianConnector: ObsidianConnector;
  private pdfConnector: PDFConnector;
  private githubConnector: GitHubConnector;

  private activeConnectors = new Map<string, boolean>([
    ['obsidian', true],
    ['pdf', true],
    ['github', true],
    ['youtube', false],
    ['readwise', false],
    ['notion', false],
  ]);

  constructor() {
    this.obsidianConnector = new ObsidianConnector();
    this.pdfConnector = new PDFConnector();
    this.githubConnector = new GitHubConnector();
  }

  public getConnectors(): ConnectorStatus[] {
    return [
      {
        id: 'obsidian',
        name: 'Obsidian Vault Connector',
        enabled: this.activeConnectors.get('obsidian') || false,
        status: 'active',
        description: 'Sync local Markdown files, frontmatter, wikilinks, and tags.',
      },
      {
        id: 'pdf',
        name: 'PDF Research Paper Connector',
        enabled: this.activeConnectors.get('pdf') || false,
        status: 'configured',
        description: 'Ingest research paper PDFs, title, authors, and text sections.',
      },
      {
        id: 'github',
        name: 'GitHub Repository Connector',
        enabled: this.activeConnectors.get('github') || false,
        status: 'configured',
        description: 'Import repository READMEs, documentation, code files, and commit logs.',
      },
      {
        id: 'youtube',
        name: 'YouTube Transcript Connector',
        enabled: this.activeConnectors.get('youtube') || false,
        status: 'available',
        description: 'Sync video transcripts and timestamped learning objects.',
      },
      {
        id: 'readwise',
        name: 'Readwise Highlights Connector',
        enabled: this.activeConnectors.get('readwise') || false,
        status: 'available',
        description: 'Ingest Kindle & article highlights into memory OS.',
      },
      {
        id: 'notion',
        name: 'Notion Database Connector',
        enabled: this.activeConnectors.get('notion') || false,
        status: 'available',
        description: 'Convert Notion block trees and property databases.',
      },
    ];
  }

  public toggleConnector(id: string, enabled: boolean): boolean {
    this.activeConnectors.set(id, enabled);
    return true;
  }

  public async ingestPdf(filePath: string, textOverride?: string): Promise<SourceDocument> {
    return this.pdfConnector.parsePdfFile(filePath, textOverride);
  }

  public async ingestGitHubRepo(repoUrl: string, branch?: string): Promise<SourceDocument[]> {
    await this.githubConnector.connect({ repoUrl, branch });
    return this.githubConnector.scan();
  }
}
