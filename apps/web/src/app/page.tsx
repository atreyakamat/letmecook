'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { OnboardingModal } from '../components/OnboardingModal';
import { Brain, Flame, Target, Sparkles, Zap, ArrowRight, CheckCircle2, Search, BookOpen, Clock, AlertTriangle, Activity, ThumbsUp, ThumbsDown } from 'lucide-react';

export default function HomePage() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [dueCount, setDueCount] = useState(3);
  const [briefing, setBriefing] = useState<any>(null);
  const [feedbackGiven, setFeedbackGiven] = useState<'helpful' | 'not_helpful' | null>(null);

  useEffect(() => {
    // Check vault status
    fetch('http://localhost:3005/api/vault/status')
      .then(r => r.json())
      .then(data => {
        if (!data.config?.connected) {
          setShowOnboarding(true);
        }
      })
      .catch(() => setShowOnboarding(true));

    // Fetch daily briefing
    fetch('http://localhost:3005/api/coach/briefing')
      .then(r => r.json())
      .then(data => {
        if (data.briefing) setBriefing(data.briefing);
      })
      .catch(() => {});
  }, []);

  const handleFeedback = (type: 'helpful' | 'not_helpful') => {
    setFeedbackGiven(type);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Onboarding Modal */}
      <OnboardingModal isOpen={showOnboarding} onComplete={() => setShowOnboarding(false)} />

      {/* Top Banner: Streak & Quick Stats */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-6 rounded-3xl border border-slate-800 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
            <Flame className="w-8 h-8 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-white tracking-tight">5-Day Learning Streak</h2>
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold">HOT 🔥</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Daily active recall keeps memory decay near zero. Time to first question: <span className="text-emerald-400 font-mono font-bold">3.2s</span> ⚡
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6 text-xs font-mono border-t md:border-t-0 md:border-l border-slate-800 pt-3 md:pt-0 md:pl-6">
          <div>
            <span className="text-slate-500 block uppercase text-[10px]">Cards Mastered</span>
            <span className="text-lg font-bold text-emerald-400">24</span>
          </div>
          <div>
            <span className="text-slate-500 block uppercase text-[10px]">Retention Score</span>
            <span className="text-lg font-bold text-brand-400">92%</span>
          </div>
          <div>
            <span className="text-slate-500 block uppercase text-[10px]">Due Today</span>
            <span className="text-lg font-bold text-amber-400">{dueCount}</span>
          </div>
        </div>
      </div>

      {/* Hero Card: What Should You Learn Today? */}
      <div className="relative overflow-hidden glass-panel p-8 rounded-3xl border border-brand-500/30 bg-gradient-to-br from-brand-950/40 via-slate-900/80 to-slate-950 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5" /> AI Mentor Daily Recommendation
              </div>

              {/* Recommendation Feedback Loop */}
              <div className="flex items-center gap-1.5 text-xs">
                <span className="text-slate-400 text-[11px]">Recommendation Quality:</span>
                <button
                  onClick={() => handleFeedback('helpful')}
                  className={`p-1.5 rounded-lg border transition-all ${
                    feedbackGiven === 'helpful'
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                  title="Helpful recommendation"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleFeedback('not_helpful')}
                  className={`p-1.5 rounded-lg border transition-all ${
                    feedbackGiven === 'not_helpful'
                      ? 'bg-amber-500/20 border-amber-500 text-amber-300'
                      : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                  title="Not helpful recommendation"
                >
                  <ThumbsDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              What Should You Learn Today?
            </h1>
            <p className="text-xs text-slate-300 leading-relaxed">
              Your AI Mentor analyzed your FSRS retrievability curves. You have 3 high-priority reviews due in <span className="text-slate-100 font-semibold">Distributed Systems</span> and <span className="text-slate-100 font-semibold">Docker Networking</span>.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              href="/review"
              className="px-6 py-4 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-xl shadow-brand-500/25 transition-all flex items-center justify-center gap-2 group"
            >
              <Zap className="w-4 h-4 text-amber-300" />
              <span>Start 1-Click Guided Session</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Grid: Daily Session Breakdown & Brain Health */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-400" />
                Curated Today's Session (~14 mins)
              </h3>
              <span className="text-xs font-mono text-emerald-400 font-semibold">3 Cards Queued</span>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="font-semibold text-slate-100">1. Distributed consensus (Raft)</span>
                  <p className="text-[11px] text-slate-400">High Priority • FSRS retrievability R(t) = 0.74</p>
                </div>
                <span className="px-2.5 py-1 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20 font-mono text-[10px]">
                  Distributed Systems
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="font-semibold text-slate-100">2. Docker Overlay Networking</span>
                  <p className="text-[11px] text-slate-400">Recommended Refresh • Whiteboard Recall</p>
                </div>
                <span className="px-2.5 py-1 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-mono text-[10px]">
                  Containers
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="font-semibold text-slate-100">3. Redis Streams & Consumer Groups</span>
                  <p className="text-[11px] text-slate-400">Feynman Teach-Back • Explain in your own words</p>
                </div>
                <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-mono text-[10px]">
                  Backend Databases
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              Brain Health Overview
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">Time to First Question</span>
                <span className="text-emerald-400 font-bold font-mono">3.2s Target (&lt; 10s)</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">Target Retrievability</span>
                <span className="text-brand-400 font-bold font-mono">90% Target</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">Active Vault Notes</span>
                <span className="text-slate-200 font-bold font-mono">1,340 Indexed</span>
              </div>
            </div>

            <Link
              href="/socratic"
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-400" /> Open Socratic AI Tutor
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
