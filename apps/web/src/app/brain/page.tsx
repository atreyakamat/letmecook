'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Brain, Sparkles, CheckCircle2, TrendingUp, AlertTriangle, ArrowLeft, BookOpen, Layers, Award, Calendar } from 'lucide-react';

export default function MyBrainPage() {
  const [selectedDomain, setSelectedDomain] = useState<'all' | 'mastered' | 'improving' | 'weak'>('all');

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link href="/" className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors mb-1">
            <ArrowLeft className="w-4 h-4" /> Back to Daily Driver
          </Link>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <Brain className="w-7 h-7 text-brand-400" />
            My Brain — Living Knowledge Map
          </h1>
          <p className="text-xs text-slate-400">
            Personal knowledge profile tracking mastery, weak concepts, and retention trends.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedDomain('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              selectedDomain === 'all' ? 'bg-brand-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            All Domains
          </button>
          <button
            onClick={() => setSelectedDomain('mastered')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              selectedDomain === 'mastered' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            Mastered (4)
          </button>
          <button
            onClick={() => setSelectedDomain('weak')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              selectedDomain === 'weak' ? 'bg-amber-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'
            }`}
          >
            Needs Work (2)
          </button>
        </div>
      </div>

      {/* Grid: 3 Mastery Tier Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Mastered Tier */}
        {(selectedDomain === 'all' || selectedDomain === 'mastered') && (
          <div className="glass-panel p-6 rounded-2xl border border-emerald-500/30 bg-emerald-950/10 space-y-4">
            <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
              <h3 className="text-sm font-bold text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Mastered Domains
              </h3>
              <span className="text-xs font-mono text-emerald-400 font-bold">4 Topics</span>
            </div>

            <div className="space-y-2.5 text-xs font-mono">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <span className="font-semibold text-slate-200">React & Next.js Architecture</span>
                <span className="text-emerald-400 font-bold">96%</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <span className="font-semibold text-slate-200">Docker Containerization</span>
                <span className="text-emerald-400 font-bold">91%</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <span className="font-semibold text-slate-200">Node.js Event Loop</span>
                <span className="text-emerald-400 font-bold">88%</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <span className="font-semibold text-slate-200">Redis Data Structures</span>
                <span className="text-emerald-400 font-bold">85%</span>
              </div>
            </div>
          </div>
        )}

        {/* Improving Tier */}
        {(selectedDomain === 'all' || selectedDomain === 'improving') && (
          <div className="glass-panel p-6 rounded-2xl border border-indigo-500/30 bg-indigo-950/10 space-y-4">
            <div className="flex items-center justify-between border-b border-indigo-500/20 pb-3">
              <h3 className="text-sm font-bold text-indigo-300 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-indigo-400" />
                Improving Domains
              </h3>
              <span className="text-xs font-mono text-indigo-400 font-bold">2 Topics</span>
            </div>

            <div className="space-y-2.5 text-xs font-mono">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <span className="font-semibold text-slate-200">Kubernetes Pods & Ingress</span>
                <span className="text-indigo-400 font-bold">72%</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <span className="font-semibold text-slate-200">TCP/IP & Overlay Networking</span>
                <span className="text-indigo-400 font-bold">68%</span>
              </div>
            </div>
          </div>
        )}

        {/* Weak Tiers */}
        {(selectedDomain === 'all' || selectedDomain === 'weak') && (
          <div className="glass-panel p-6 rounded-2xl border border-amber-500/30 bg-amber-950/10 space-y-4">
            <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
              <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                Needs Focus
              </h3>
              <span className="text-xs font-mono text-amber-400 font-bold">2 Topics</span>
            </div>

            <div className="space-y-2.5 text-xs font-mono">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <span className="font-semibold text-slate-200">Distributed Consensus (Raft)</span>
                <span className="text-amber-400 font-bold">48%</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <span className="font-semibold text-slate-200">Linux Virtual Memory & Swap</span>
                <span className="text-amber-400 font-bold">42%</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* August Monthly Report Card */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-brand-400" />
            August Monthly Learning Summary
          </h3>
          <span className="text-xs font-mono text-slate-400">Personal Growth</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-mono">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-500 block uppercase text-[10px]">Notes Indexed</span>
            <span className="text-xl font-bold text-white">184 Notes</span>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-500 block uppercase text-[10px]">Concepts Mastered</span>
            <span className="text-xl font-bold text-emerald-400">63 Concepts</span>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-500 block uppercase text-[10px]">Total Review Time</span>
            <span className="text-xl font-bold text-brand-400">5h 42m</span>
          </div>
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-slate-500 block uppercase text-[10px]">Overall Retention</span>
            <span className="text-xl font-bold text-amber-400">92%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
