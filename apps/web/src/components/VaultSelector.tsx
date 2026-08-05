'use client';

import { useState, useEffect } from 'react';
import { Folder, Settings, Play, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';

interface VaultSelectorProps {
  onScanStarted: () => void;
}

export function VaultSelector({ onScanStarted }: VaultSelectorProps) {
  const [vaultPath, setVaultPath] = useState('');
  const [ignorePatterns, setIgnorePatterns] = useState('.obsidian, .trash, .git, node_modules');
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Fetch existing vault configuration
    fetch('http://localhost:3005/api/vault/config')
      .then(r => r.json())
      .then(data => {
        if (data.config?.vaultPath) {
          setVaultPath(data.config.vaultPath);
          if (data.config.ignorePatterns) {
            setIgnorePatterns(data.config.ignorePatterns.join(', '));
          }
        }
      })
      .catch(() => {});
  }, []);

  const handleSaveAndScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vaultPath.trim()) return;

    setIsLoading(true);
    setStatusMessage(null);

    const patterns = ignorePatterns.split(',').map(s => s.trim()).filter(Boolean);

    try {
      // 1. Select / Save Vault Configuration
      const selectRes = await fetch('http://localhost:3005/api/vault/select', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vaultPath, ignorePatterns: patterns }),
      });

      const selectData = await selectRes.json();

      if (!selectRes.ok) {
        throw new Error(selectData.message || 'Failed to select vault directory.');
      }

      // 2. Trigger Recursive Vault Scan
      const scanRes = await fetch('http://localhost:3005/api/vault/scan', {
        method: 'POST',
      });

      const scanData = await scanRes.json();

      if (scanRes.ok) {
        setStatusMessage({ type: 'success', message: scanData.message || 'Vault scan started successfully.' });
        onScanStarted();
      } else {
        throw new Error(scanData.message || 'Scan trigger failed.');
      }
    } catch (err: any) {
      setStatusMessage({ type: 'error', message: err.message || 'Error configuring vault.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
        <div>
          <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Folder className="w-5 h-5 text-brand-400" />
            Obsidian Vault Connection & Settings
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Select your local Obsidian vault path to start continuous Memory OS ingestion.
          </p>
        </div>
      </div>

      <form onSubmit={handleSaveAndScan} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">
            Absolute Obsidian Vault Directory Path
          </label>
          <div className="relative">
            <input
              type="text"
              value={vaultPath}
              onChange={(e) => setVaultPath(e.target.value)}
              placeholder="e.g. C:\Users\Username\Documents\MyVault or /Users/name/Vault"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
            <Settings className="w-3.5 h-3.5 text-slate-400" />
            Ignore Folders & File Patterns (Comma-separated)
          </label>
          <input
            type="text"
            value={ignorePatterns}
            onChange={(e) => setIgnorePatterns(e.target.value)}
            placeholder=".obsidian, .trash, .git, node_modules"
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs font-mono text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        {statusMessage && (
          <div
            className={`p-3.5 rounded-xl border text-xs flex items-center gap-2 ${
              statusMessage.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                : 'bg-red-500/10 border-red-500/30 text-red-300'
            }`}
          >
            {statusMessage.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
            )}
            <span>{statusMessage.message}</span>
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="submit"
            disabled={isLoading || !vaultPath.trim()}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-lg shadow-brand-500/20 transition-all disabled:opacity-50 flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" /> Indexing Vault...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" /> Save & Start Vault Scanning
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
