'use client';

import { useState } from 'react';
import Link from 'next/link';
import { VaultSelector } from '@/components/VaultSelector';
import { IndexingProgress } from '@/components/IndexingProgress';
import { ArrowLeft, FolderCheck, Database, Layers, Tag, BookOpen, Sparkles } from 'lucide-react';

export default function VaultPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleScanStarted = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Navigation Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link
            href="/"
            className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors mb-1"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <FolderCheck className="w-7 h-7 text-brand-400" />
            Obsidian Vault Ingestion & Ingestion Engine
          </h1>
          <p className="text-xs text-slate-400">
            Configure vault directory settings, monitor background AI analysis, and manage continuous indexing.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-medium flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Phase 7 Ingestion System Active
          </span>
        </div>
      </div>

      {/* Main Vault Selector & Progress Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Connection Settings & Progress */}
        <div className="lg:col-span-2 space-y-6">
          <VaultSelector onScanStarted={handleScanStarted} />
          <IndexingProgress key={refreshKey} />
        </div>

        {/* Right Col: Vault Summary & Information */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Database className="w-4 h-4 text-brand-400" />
              Vault Source of Truth Principles
            </h3>

            <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                <span className="font-semibold text-brand-300">1. Immutable Vault Files:</span>
                <p className="text-slate-400 text-[11px]">
                  Your Obsidian markdown files are never modified by ingestion. The database maintains an optimized representation.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                <span className="font-semibold text-emerald-300">2. Incremental Sync:</span>
                <p className="text-slate-400 text-[11px]">
                  Chokidar background watcher continuously updates memory models when notes are created, modified, or moved.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                <span className="font-semibold text-amber-300">3. Non-Blocking AI Queue:</span>
                <p className="text-slate-400 text-[11px]">
                  Structural links and graph nodes are parsed instantly. Ollama AI metadata and question extraction process in the background.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
