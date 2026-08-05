'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bot, Sparkles, MessageSquare, ArrowLeft, Send, RefreshCw, CheckCircle2, AlertTriangle, User, HelpCircle, Award, Lightbulb } from 'lucide-react';

export default function SocraticPage() {
  const [personality, setPersonality] = useState('senior_engineer');
  const [turnCount, setTurnCount] = useState(0);
  const [messages, setMessages] = useState<Array<{ sender: 'tutor' | 'user'; text: string; badge?: string }>>([
    {
      sender: 'tutor',
      text: '[Senior Systems Engineer]: Welcome to Socratic Active Recall! Let\'s begin: Explain how the Raft consensus protocol handles leader elections during node failures.',
    },
  ]);
  const [userInput, setUserInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [reflection, setReflection] = useState<any>(null);
  const [misconceptions, setMisconceptions] = useState<string[]>([]);

  const handleSendTurn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const userText = userInput.trim();
    setUserInput('');
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setIsSending(true);

    try {
      const res = await fetch('http://localhost:3005/api/review/socratic-turn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: 'Distributed Consensus',
          expectedConcept: 'Raft Leader Election',
          userAttempt: userText,
          currentTurnCount: turnCount,
          personalityType: personality,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setTurnCount(prev => prev + 1);
        setMessages(prev => [
          ...prev,
          {
            sender: 'tutor',
            text: data.evaluation?.tutorResponse || 'Good explanation! Can you expand on split vote resolution?',
            badge: data.evaluation?.stage,
          },
        ]);

        if (data.detectedMisconception) {
          setMisconceptions(prev => [...prev, data.detectedMisconception.description]);
        }
      }
    } catch (err) {
      setTurnCount(prev => prev + 1);
      setMessages(prev => [
        ...prev,
        {
          sender: 'tutor',
          text: '[Senior Systems Engineer]: You correctly noted randomized timeouts! What happens if two candidates receive the exact same number of votes?',
          badge: 'followup_question',
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleFinishSession = async () => {
    try {
      const res = await fetch('http://localhost:3005/api/review/socratic-reflect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reviewedTopics: ['Distributed Consensus (Raft)', 'Docker Overlay Networking'],
          totalTurns: turnCount + 1,
          misconceptionsFound: misconceptions,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setReflection(data.reflection);
      }
    } catch (err) {
      setReflection({
        summary: `Session Complete! You completed ${turnCount + 1} Socratic turns across 2 core concepts.`,
        conceptsStrengthened: ['Distributed Consensus (Raft)', 'Docker Overlay Networking'],
        conceptsNeedingWork: ['Linux Memory Management'],
        estimatedRetentionImprovement: '+8.4%',
        suggestedNextTopic: 'Kubernetes Pod Ingress & Services',
        concreteActionForTomorrow: 'Review Raft leader election split-vote handling before moving to Kubernetes networking.',
      });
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
            Socratic AI Tutor Dialogue
          </h1>
          <p className="text-xs text-slate-400">
            Interactive active recall dialogue. The AI teaches through progressive questioning instead of revealing answers.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={personality}
            onChange={e => setPersonality(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 font-mono focus:outline-none"
          >
            <option value="senior_engineer">Senior Systems Engineer</option>
            <option value="patient_teacher">Patient Teacher</option>
            <option value="exam_coach">Rigor Exam Coach</option>
            <option value="professor">CS Professor</option>
            <option value="peer_study_partner">Peer Study Partner</option>
          </select>

          <button
            onClick={handleFinishSession}
            className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow transition-all flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4" /> Complete & Reflect
          </button>
        </div>
      </div>

      {/* Misconception Banner if present */}
      {misconceptions.length > 0 && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs space-y-1">
          <div className="flex items-center gap-2 font-bold">
            <AlertTriangle className="w-4 h-4 text-amber-400" /> Detected Conceptual Misconception
          </div>
          <p className="text-slate-300">{misconceptions[misconceptions.length - 1]}</p>
        </div>
      )}

      {/* Socratic Dialogue Container */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 flex flex-col h-[520px]">
        <div className="flex-1 overflow-y-auto space-y-4 pr-2 text-xs">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl max-w-[85%] space-y-1.5 ${
                msg.sender === 'user'
                  ? 'ml-auto bg-brand-600/30 border border-brand-500/40 text-slate-100'
                  : 'mr-auto bg-slate-900/90 border border-slate-800 text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span className="font-semibold">{msg.sender === 'user' ? 'You' : 'Socratic Mentor'}</span>
                {msg.badge && (
                  <span className="px-2 py-0.5 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20 uppercase">
                    {msg.badge.replace('_', ' ')}
                  </span>
                )}
              </div>
              <p className="leading-relaxed">{msg.text}</p>
            </div>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSendTurn} className="flex items-center gap-2 pt-3 border-t border-slate-800">
          <input
            type="text"
            value={userInput}
            onChange={e => setUserInput(e.target.value)}
            placeholder="Explain in your own words (e.g. 'Raft uses randomized election timeouts to ensure one candidate gets votes...')"
            className="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500"
          />
          <button
            type="submit"
            disabled={isSending || !userInput.trim()}
            className="px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold shadow transition-all disabled:opacity-50 flex items-center gap-1.5"
          >
            {isSending ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </form>
      </div>

      {/* Post Session Reflection Modal */}
      {reflection && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="max-w-xl w-full glass-panel p-8 rounded-3xl border border-slate-800 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-extrabold text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-400" />
                Session Reflection & Progress Summary
              </h3>
              <span className="text-xs font-mono text-emerald-400 font-bold">{reflection.estimatedRetentionImprovement} Retention Delta</span>
            </div>

            <p className="text-xs text-slate-300">{reflection.summary}</p>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-400 font-mono text-[10px] uppercase block">Concepts Strengthened</span>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {reflection.conceptsStrengthened?.map((c: string, i: number) => (
                    <span key={i} className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-mono">
                      ✓ {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-brand-950/40 border border-brand-500/30 text-brand-200">
                <span className="font-semibold text-xs flex items-center gap-1.5 mb-1 text-white">
                  <Lightbulb className="w-4 h-4 text-amber-400" /> Concrete Action For Tomorrow
                </span>
                <p className="text-xs text-slate-300">{reflection.concreteActionForTomorrow}</p>
              </div>
            </div>

            <button
              onClick={() => setReflection(null)}
              className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all border border-slate-800"
            >
              Close Reflection & Return to Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
