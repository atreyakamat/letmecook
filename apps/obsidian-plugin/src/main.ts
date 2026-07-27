import { Plugin, TFile, Notice } from 'obsidian';

interface LetMeCookPluginSettings {
  apiUrl: string;
  autoIngest: boolean;
}

const DEFAULT_SETTINGS: LetMeCookPluginSettings = {
  apiUrl: 'http://localhost:3001',
  autoIngest: true,
};

export default class LetMeCookPlugin extends Plugin {
  settings: LetMeCookPluginSettings = DEFAULT_SETTINGS;

  async onload() {
    console.log('[letmecook] Obsidian Plugin initialized');

    // Register Vault Event Listeners
    this.registerEvent(
      this.app.vault.on('modify', async (file) => {
        if (file instanceof TFile && file.extension === 'md' && this.settings.autoIngest) {
          await this.syncNoteWithMemoryOS(file);
        }
      })
    );

    this.registerEvent(
      this.app.vault.on('create', async (file) => {
        if (file instanceof TFile && file.extension === 'md' && this.settings.autoIngest) {
          await this.syncNoteWithMemoryOS(file);
        }
      })
    );

    // Command to manually sync current note
    this.addCommand({
      id: 'letmecook-sync-current-note',
      name: 'Sync Current Note to Memory OS',
      checkCallback: (checking: boolean) => {
        const activeFile = this.app.workspace.getActiveFile();
        if (activeFile && activeFile.extension === 'md') {
          if (!checking) {
            this.syncNoteWithMemoryOS(activeFile);
          }
          return true;
        }
        return false;
      },
    });
  }

  async syncNoteWithMemoryOS(file: TFile) {
    try {
      const content = await this.app.vault.read(file);
      const title = file.basename;
      const vaultPath = file.path;

      const response = await fetch(`${this.settings.apiUrl}/api/notes/ingest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vaultPath, title, content }),
      });

      if (response.ok) {
        new Notice(`[letmecook] Synced note "${title}" with Memory OS!`);
      } else {
        console.warn('[letmecook] Failed to sync note with Memory OS backend API');
      }
    } catch (err) {
      console.error('[letmecook] Error syncing note:', err);
    }
  }

  onunload() {
    console.log('[letmecook] Obsidian Plugin unloaded');
  }
}
