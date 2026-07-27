import { VaultWatcherService } from './vault-watcher.js';

console.log('=== [letmecook] Memory Operating System Background Worker Initialized ===');

const vaultDir = process.env.OBSIDIAN_VAULT_PATH || './mock-vault';

const watcher = new VaultWatcherService({
  vaultPath: vaultDir,
  onNoteChange: async (vaultPath, title, content) => {
    console.log(`[Worker Sync] Ingesting "${title}" -> Memory Operating System Pipeline`);
    // Connects to local NestJS backend / event system
  },
  onNoteRemove: async (vaultPath) => {
    console.log(`[Worker Sync] Purging removed note: ${vaultPath}`);
  },
});

watcher.start();
