'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Brain, 
  Sparkles, 
  Target, 
  TrendingUp, 
  Clock, 
  Plus, 
  BookOpen, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  Flame
} from 'lucide-react';

export default function DashboardPage() {
  const [ingestTitle, setIngestTitle] = useState('');
  const [ingestPath, setIngestPath] = useState('notes/distributed-systems/raft-consensus.md');
  const [ingestContent, setIngestContent] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Initial Mock Knowledge Items for immediate beautiful demo state
  const [knowledgeItems, setKnowledgeItems] = useState([
    {
      id: 'note-1',
      title: 'Raft Consensus Algorithm',
      topic: 'Distributed Systems',
      learningType: 'system_design',
      difficulty: 4,
      importance: 5,
      masteryScore: 82,
      retentionEstimate: 0.94,
      questionsCount: 4,
      tags: ['consensus', 'distributed-systems', 'fault-tolerance'],
    },
    {
      id: 'note-2',
      title: 'Docker Container Networking',
      topic: 'DevOps & Infrastructure',
      learningType: 'programming',
      difficulty: 3,
      importance: 4,
      masteryScore: 35,
      retentionEstimate: 0.62,
      questionsCount: 3,
      tags: ['docker', 'networking', 'containers'],
    },
    {
      id: 'note-3',
      title: 'FSRS-4.5 Spaced Repetition Math',
      topic: 'Cognitive Science',
      learningType: 'concept',
      difficulty: 4,
      importance: 5,
      masteryScore: 91,
      retentionEstimate: 0.98,
      questionsCount: 5,
      tags: ['memory', 'fsrs', 'spaced-repetition'],
    },
  ]);

  const handleIngestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ingestTitle || !ingestContent) return;

    setIsProcessing(true);

    try {
      const res = await fetch('http://localhost:3001/api/notes/ingest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          vaultPath: ingestPath || `notes/${ingestTitle.toLowerCase().replace(/\s+/g, '-')}.md`,
          title: ingestTitle,
          content: ingestContent,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.item) {
          setKnowledgeItems((prev) => [data.item, ...prev]);
        }
      } else {
        // Local state update fallback if API service is starting
        const newItem = {
          id: `note-${Date.now()}`,
          title: ingestTitle,
          topic: 'Computer Science',
          learningType: 'concept',
          difficulty: 3,
          importance: 4,
          masteryScore: 40,
          retentionEstimate: 1.0,
          questionsCount: 3,
          tags: ['vault-note', 'analyzed'],
        };
        setKnowledgeItems((prev) => [newItem, ...prev]);
      }
    } catch (err) {
      console.warn('Backend server connecting, updating local state:', err);
      const newItem = {
        id: `note-${Date.now()}`,
        title: ingestTitle,
        topic: 'Computer Science',
        learningType: 'concept',
        difficulty: 3,
        importance: 4,
        masteryScore: 40,
        retentionEstimate: 1.0,
        questionsCount: 3,
        tags: ['vault-note', 'analyzed'],
      };
      setKnowledgeItems((prev) => [newItem, ...prev]);
    } finally {
      setIsProcessing(false);
      setIngestTitle('');
      setIngestContent('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Top Welcome & Mission Banner */}
      <div className="relative overflow-hidden rounded-2xl glass-panel p-8 border border-brand-500/20 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl -z-10" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-300 border border-brand-500/20 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Memory Operating System Active
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              Capture once. Understand forever. Remember effortlessly.
            </h1>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your Obsidian notes are automatically analyzed by local Ollama AI into evolving knowledge objects scheduled via FSRS-4.5 spaced repetition algorithms.
            </p>
          </div>
          <Link
            href="/review"
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-brand-500/25 transition-all flex items-center gap-2.5 group"
          >
            <Brain className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Start Daily Review Session
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        <div className="glass-card p-5 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Total Knowledge Items</span>
            <BookOpen className="w-4 h-4 text-brand-400" />
          </div>
          <div className="text-2xl font-bold text-white">{knowledgeItems.length}</div>
          <p className="text-[11px] text-slate-400">Notes mapped in memory model</p>
        </div>

        <div className="glass-card p-5 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Average Retention Rate</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-bold text-emerald-400">89.4%</div>
          <p className="text-[11px] text-emerald-400/80">FSRS retrievability score</p>
        </div>

        <div className="glass-card p-5 rounded-xl space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Mastery Velocity</span>
            <Flame className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-amber-400">76 / 100</div>
          <p className="text-[11px] text-slate-400">Cognitive durability index</p>
        </div>

        <div className="glass-card p-5 rounded-xl space-y-2 border-brand-500/30">
          <div className="flex items-center justify-between text-slate-400 text-xs font-medium">
            <span>Due for Recall Today</span>
            <Clock className="w-4 h-4 text-brand-400" />
          </div>
          <div className="text-2xl font-bold text-brand-300">1 Queue Item</div>
          <p className="text-[11px] text-brand-400/80">Requires active retrieval</p>
        </div>
      </div>

      {/* Main Grid: Vault Note Ingest Simulator & AI Coach */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Knowledge Objects & Ingestion */}
        <div className="lg:col-span-2 space-y-6">
          {/* Note Ingestion Form */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <Plus className="w-4 h-4 text-brand-400" />
                Obsidian Vault Ingest Simulator
              </h3>
              <span className="text-xs text-slate-400">Auto-triggers on note saved</span>
            </div>

            <form onSubmit={handleIngestSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Note Title</label>
                  <input
                    type="text"
                    value={ingestTitle}
                    onChange={(e) => setIngestTitle(e.target.value)}
                    placeholder="e.g. Distributed Lock Manager (Redlock)"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Vault Path</label>
                  <input
                    type="text"
                    value={ingestPath}
                    onChange={(e) => setIngestPath(e.target.value)}
                    placeholder="notes/architecture/redlock.md"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900/90 border border-slate-800 text-sm text-slate-100 font-mono text-xs placeholder-slate-500 focus:outline-none focus:border-brand-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Note Markdown Content</label>
                <textarea
                  rows={3}
                  value={ingestContent}
                  onChange={(e) => setIngestContent(e.target.value)}
                  placeholder="Paste raw markdown note content here..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 font-mono text-xs"
                />
              </div>

              <button
                type="submit"
                disabled={isProcessing || !ingestTitle || !ingestContent}
                className="px-5 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-medium text-xs shadow-md transition-all disabled:opacity-50 flex items-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <Sparkles className="w-4 h-4 animate-spin" /> Analyzing via Ollama AI...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" /> Ingest & Extract Active Recall Material
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Active Knowledge Items List */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-base font-bold text-slate-100">Knowledge Items in Memory Operating System</h3>

            <div className="space-y-3">
              {knowledgeItems.map((item) => (
                <div key={item.id} className="glass-card p-4 rounded-xl space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
                        {item.title}
                        <span className="px-2 py-0.5 rounded text-[10px] uppercase font-mono bg-brand-500/10 text-brand-300 border border-brand-500/20">
                          {item.learningType}
                        </span>
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">{item.topic}</p>
                    </div>

                    <div className="text-right">
                      <div className="text-xs font-bold text-emerald-400">
                        {Math.round(item.retentionEstimate * 100)}% Retrievability
                      </div>
                      <div className="text-[11px] text-slate-400">Mastery: {item.masteryScore}/100</div>
                    </div>
                  </div>

                  <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-brand-500 to-emerald-400 h-full rounded-full transition-all duration-500"
                      style={{ width: `${item.masteryScore}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                    <div className="flex items-center gap-1.5">
                      {item.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px]">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <span>{item.questionsCount} active recall questions</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: AI Coach & Learning Recommendations */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center gap-2 text-brand-400 text-sm font-bold">
              <Brain className="w-5 h-5" />
              AI Learning Coach Guidance
            </div>

            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2">
              <div className="flex items-center gap-2 text-amber-300 font-semibold text-xs">
                <AlertTriangle className="w-4 h-4" />
                Attention Needed: DevOps & Infrastructure
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Your retrievability for <span className="font-semibold text-white">Docker Container Networking</span> has dropped to 62%. Schedule a 5-minute review session to prevent memory decay.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
              <div className="flex items-center gap-2 text-emerald-300 font-semibold text-xs">
                <CheckCircle2 className="w-4 h-4" />
                Mastery Achieved
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                You have reached 91% mastery on <span className="font-semibold text-white">FSRS-4.5 Spaced Repetition Math</span>. Next review scheduled in 18 days.
              </p>
            </div>

            <div className="pt-2 border-t border-slate-800">
              <h4 className="text-xs font-semibold text-slate-300 mb-2">Prerequisite Learning Chain</h4>
              <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800 text-xs space-y-1">
                <p className="text-brand-300 font-medium">Distributed Consensus Path:</p>
                <p className="text-slate-400 text-[11px]">
                  Raft Consensus → Two-Phase Commit → Paxos
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
