import chokidar from 'chokidar';
import fs from 'fs/promises';
import path from 'path';

export interface VaultWatcherOptions {
  vaultPath: string;
  onNoteChange: (vaultPath: string, title: string, content: string) => Promise<void>;
  onNoteRemove: (vaultPath: string) => Promise<void>;
}

export class VaultWatcherService {
  private watcher: chokidar.FSWatcher | null = null;

  constructor(private options: VaultWatcherOptions) {}

  public start(): void {
    console.log(`[VaultWatcher] Starting watcher for Obsidian vault at: ${this.options.vaultPath}`);

    this.watcher = chokidar.watch(this.options.vaultPath, {
      ignored: /(^|[\/\\])\../, // ignore dotfiles
      persistent: true,
      ignoreInitial: false,
    });

    this.watcher
      .on('add', (filePath) => this.handleFileEvent(filePath, 'add'))
      .on('change', (filePath) => this.handleFileEvent(filePath, 'change'))
      .on('unlink', (filePath) => this.handleFileRemove(filePath))
      .on('error', (error) => console.error('[VaultWatcher] Error:', error));
  }

  private async handleFileEvent(filePath: string, eventType: 'add' | 'change'): Promise<void> {
    if (!filePath.endsWith('.md')) return;

    try {
      const content = await fs.readFile(filePath, 'utf-8');
      const title = path.basename(filePath, '.md');
      const relativePath = path.relative(this.options.vaultPath, filePath);

      console.log(`[VaultWatcher] Detected ${eventType} on note "${title}" (${relativePath})`);
      await this.options.onNoteChange(relativePath, title, content);
    } catch (err) {
      console.error(`[VaultWatcher] Failed to process note ${filePath}:`, err);
    }
  }

  private async handleFileRemove(filePath: string): Promise<void> {
    if (!filePath.endsWith('.md')) return;
    const relativePath = path.relative(this.options.vaultPath, filePath);
    console.log(`[VaultWatcher] Note removed: ${relativePath}`);
    await this.options.onNoteRemove(relativePath);
  }

  public async stop(): Promise<void> {
    if (this.watcher) {
      await this.watcher.close();
      console.log('[VaultWatcher] Stopped watching vault.');
    }
  }
}
