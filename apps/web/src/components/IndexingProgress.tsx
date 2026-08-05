'use client';

import { useState, useEffect } from 'react';
import { RefreshCw, CheckCircle2, AlertTriangle, Cpu, Layers, Network, Clock, RotateCcw } from 'lucide-react';

export function IndexingProgress() {
  const [progress, setProgress] = useState<any>(null);
  const [isRetrying, setIsRetrying] = useState(false);

  const fetchProgress = async () => {
    try {
      const res = await fetch('http://localhost:3005/api/vault/progress');
      if (res.ok) {
        const data = await res.json();
        setProgress(data.progress);
      }
    } catch (err) {
      console.warn('Failed to fetch vault ingestion progress:', err);
    }
  };

  useEffect(() => {
    fetchProgress();
    const interval = setInterval(fetchProgress, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleRetryFailed = async () => {
    setIsRetrying(true);
    try {
      await fetch('http://localhost:3005/api/vault/retry-failed', { method: 'POST' });
      await fetchProgress();
    } catch (err) {
      console.error('Retry failed:', err);
    } finally {
      setIsRetrying(false);
    }
  };

  if (!progress) return null;

  const percentage = progress.totalFiles > 0
    ? Math.round((progress.scannedFiles / progress.totalFiles) * 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Real-time Status Card */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-100">
            <Cpu className="w-4 h-4 text-brand-400" />
            Indexing & AI Enrichment Status
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            {progress.estimatedRemainingSeconds > 0
              ? `~${progress.estimatedRemainingSeconds}s remaining`
              : progress.isScanning
              ? 'Processing...'
              : 'Idle / Ready'}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-mono">
            <span className="text-slate-400">
              {progress.scannedFiles} of {progress.totalFiles} notes indexed
            </span>
            <span className="text-brand-300 font-bold">{percentage}%</span>
          </div>
          <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-slate-800">
            <div
              className="bg-gradient-to-r from-brand-600 via-indigo-500 to-emerald-400 h-full rounded-full transition-all duration-300"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        {/* Real-time Rate Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
            <span className="text-slate-400 block text-[10px] uppercase font-mono">Processing Rate</span>
            <span className="text-sm font-bold text-slate-100">{progress.processingRate || 0} files/sec</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
            <span className="text-slate-400 block text-[10px] uppercase font-mono">Topics Extracted</span>
            <span className="text-sm font-bold text-brand-300">{progress.topicsDetected?.length || 0} Domains</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
            <span className="text-slate-400 block text-[10px] uppercase font-mono">Graph Nodes</span>
            <span className="text-sm font-bold text-emerald-400">{progress.graphNodeCount || 0} Nodes</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-xs">
            <span className="text-slate-400 block text-[10px] uppercase font-mono">Graph Edges</span>
            <span className="text-sm font-bold text-amber-400">{progress.graphEdgeCount || 0} Relationships</span>
          </div>
        </div>
      </div>

      {/* Failed Files Log & Recovery */}
      {progress.failedFiles && progress.failedFiles.length > 0 && (
        <div className="p-5 rounded-2xl bg-red-500/10 border border-red-500/30 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-red-300 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-red-400" />
              {progress.failedFiles.length} Ingestion Failures Detected
            </span>
            <button
              onClick={handleRetryFailed}
              disabled={isRetrying}
              className="px-3 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white font-medium text-xs shadow transition-all disabled:opacity-50 flex items-center gap-1.5"
            >
              <RotateCcw className={`w-3.5 h-3.5 ${isRetrying ? 'animate-spin' : ''}`} />
              Retry Failed Notes
            </button>
          </div>

          <div className="max-h-40 overflow-y-auto space-y-1.5 pr-2 font-mono text-[11px]">
            {progress.failedFiles.map((f: any, idx: number) => (
              <div key={idx} className="p-2 rounded bg-slate-900/80 border border-red-500/20 text-slate-300 flex items-center justify-between">
                <span className="truncate">{f.path}</span>
                <span className="text-red-400 text-[10px] ml-2 flex-shrink-0">{f.error}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
