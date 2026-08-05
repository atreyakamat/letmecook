'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Bot, Sparkles, Brain, ArrowLeft, Target, MessageSquare, Send, Zap, RefreshCw, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function CoachPage() {
  const [briefing, setBriefing] = useState<any>(null);
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    { role: 'assistant', content: 'Hello! I am your AI Memory Coach. Ask me anything about your indexed notes, missing concepts, or study recommendations.' },
  ]);
  const [userInput, setUserInput] = useState('');
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    fetch('http://localhost:3005/api/coach/briefing')
      .then(r => r.json())
      .then(data => {
        if (data.briefing) setBriefing(data.briefing);
      })
      .catch(err => console.warn('Failed to fetch briefing:', err));
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const messageText = userInput.trim();
    setUserInput('');
    setChatMessages(prev => [...prev, { role: 'user', content: messageText }]);
    setIsSending(true);

    try {
      const res = await fetch('http://localhost:3005/api/coach/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: messageText }),
      });

      if (res.ok) {
        const data = await res.json();
        setChatMessages(prev => [...prev, { role: 'assistant', content: data.answer || 'Analysis complete.' }]);
      }
    } catch (err) {
      setChatMessages(prev => [...prev, { role: 'assistant', content: 'Fallback response: Checked your indexed knowledge items.' }]);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link href="/" className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors mb-1">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <Bot className="w-7 h-7 text-brand-400" />
            AI Learning Coach & Personal Mentor
          </h1>
          <p className="text-xs text-slate-400">
            Explainable guidance, daily session curation, forgetting predictions, and knowledge base conversations.
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-mono font-medium flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> Phase 8 Intelligence Active
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Curated Session & Conversational Tutor */}
        <div className="lg:col-span-2 space-y-6">
          {/* Daily Curated Study Briefing */}
          {briefing && (
            <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  Today's Curated Study Briefing
                </h3>
                <span className="text-xs font-mono text-slate-400">~{briefing.recommendedDurationMinutes} mins estimated</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300">
                {briefing.greeting}
              </div>

              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-300 block">Recommended Session Sequence:</span>
                <div className="space-y-2">
                  {briefing.recommendedOrder?.map((card: any, idx: number) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-semibold text-slate-100">{idx + 1}. {card.title}</span>
                        <p className="text-[11px] text-slate-400 mt-0.5">{card.reason}</p>
                      </div>
                      <span className="px-2.5 py-1 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20 text-[10px] font-mono">
                        {card.topic}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Conversational Knowledge Tutor */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4 flex flex-col h-[480px]">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800/80 pb-3">
              <MessageSquare className="w-4 h-4 text-brand-400" />
              Chat With Your Knowledge Base
            </h3>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto space-y-3 pr-2 text-xs">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-xl max-w-[85%] ${
                    msg.role === 'user'
                      ? 'ml-auto bg-brand-600/30 border border-brand-500/40 text-slate-100'
                      : 'mr-auto bg-slate-900/80 border border-slate-800 text-slate-300'
                  }`}
                >
                  {msg.content}
                </div>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
              <input
                type="text"
                value={userInput}
                onChange={e => setUserInput(e.target.value)}
                placeholder="Ask e.g. 'What do I know about Raft consensus?' or 'Summarize Docker networking'..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500"
              />
              <button
                type="submit"
                disabled={isSending || !userInput.trim()}
                className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow transition-all disabled:opacity-50 flex items-center gap-1.5"
              >
                {isSending ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </button>
            </form>
          </div>
        </div>

        {/* Right Col: Goal Roadmap & Forgetting Predictions */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Target className="w-4 h-4 text-emerald-400" />
              Active Learning Goal & Roadmap
            </h3>

            <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-200">Goal: Backend Engineer Roadmap</span>
                <span className="text-emerald-400 font-bold font-mono">63%</span>
              </div>
              <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                <div className="bg-emerald-400 h-full rounded-full" style={{ width: '63%' }} />
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <span className="text-slate-400 block font-mono text-[10px] uppercase">Prerequisite Roadmap Sequence</span>
              <div className="space-y-1.5 font-mono text-[11px]">
                <div className="p-2 rounded bg-slate-900/60 border border-slate-800 text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> 1. Distributed Consensus (Mastered)
                </div>
                <div className="p-2 rounded bg-slate-900/60 border border-slate-800 text-slate-200 flex items-center gap-2">
                  <Brain className="w-3.5 h-3.5 text-brand-400" /> 2. Docker Networking (Ready to Learn)
                </div>
                <div className="p-2 rounded bg-slate-900/60 border border-slate-800 text-slate-500 flex items-center gap-2">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-500" /> 3. Kubernetes Services (Locked - Missing Prereqs)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
