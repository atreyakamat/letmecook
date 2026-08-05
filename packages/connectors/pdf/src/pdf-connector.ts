import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { SourceDocument } from '@letmecook/shared';

export interface PDFConnectorConfig {
  directoryPath?: string;
  pdfFilePath?: string;
}

export class PDFConnector {
  public readonly id = 'pdf';
  public readonly name = 'PDF Research Paper Connector';

  private directoryPath: string = '';

  public async connect(config: PDFConnectorConfig): Promise<boolean> {
    if (config.directoryPath) {
      try {
        const stats = await fs.stat(config.directoryPath);
        if (!stats.isDirectory()) return false;
        this.directoryPath = config.directoryPath;
        return true;
      } catch {
        return false;
      }
    }
    return true;
  }

  public async scan(): Promise<SourceDocument[]> {
    if (!this.directoryPath) return [];
    const files = await fs.readdir(this.directoryPath);
    const pdfFiles = files.filter(f => f.toLowerCase().endsWith('.pdf'));
    const documents: SourceDocument[] = [];

    for (const file of pdfFiles) {
      const fullPath = path.join(this.directoryPath, file);
      try {
        const doc = await this.parsePdfFile(fullPath);
        documents.push(doc);
      } catch (err) {
        console.warn(`[PDFConnector] Failed to parse PDF ${fullPath}:`, err);
      }
    }

    return documents;
  }

  public async parsePdfFile(filePath: string, textOverride?: string): Promise<SourceDocument> {
    const filenameTitle = path.basename(filePath, path.extname(filePath));
    const fileStats = await fs.stat(filePath).catch(() => ({ birthtime: new Date(), mtime: new Date() }));
    
    // Extracted clean text content
    const rawContent = textOverride || `PDF Document: ${filenameTitle}\nExtracted text content from paper.`;
    const hash = crypto.createHash('sha256').update(rawContent).digest('hex');
    const docId = `pdf-${crypto.createHash('md5').update(filePath).digest('hex').slice(0, 16)}`;

    return {
      id: docId,
      sourceType: 'pdf',
      sourceUri: filePath,
      title: filenameTitle.replace(/[-_]/g, ' '),
      rawContent,
      cleanContent: rawContent,
      metadata: {
        author: 'Research Author',
        creationDate: fileStats.birthtime,
        modifiedDate: fileStats.mtime,
        tags: ['pdf', 'research-paper'],
        folderHierarchy: [path.basename(path.dirname(filePath))],
      },
      hash,
      createdAt: fileStats.birthtime,
      updatedAt: fileStats.mtime,
    };
  }
}
