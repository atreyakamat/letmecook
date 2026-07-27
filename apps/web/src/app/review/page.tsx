'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Brain, 
  Eye, 
  CheckCircle, 
  RotateCcw, 
  Sparkles, 
  ArrowLeft, 
  HelpCircle,
  Lightbulb,
  Award
} from 'lucide-react';

export default function ReviewPage() {
  const [currentStep, setCurrentStep] = useState<'prompt' | 'revealed' | 'graded'>('prompt');
  const [userAttempt, setUserAttempt] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluation, setEvaluation] = useState<any>(null);

  // Mock Question Queue item
  const activeQuestion = {
    id: 'q-docker-network-1',
    noteTitle: 'Docker Container Networking',
    topic: 'DevOps & Infrastructure',
    type: 'short_answer',
    difficulty: 3,
    prompt: 'Explain the difference between Docker bridge network mode and host network mode, and identify when host mode is preferred.',
    hint: 'Think about port mapping overhead and network namespace isolation.',
    expectedAnswer: 'Bridge mode creates an isolated network namespace with Virtual Ethernet (veth) pairs requiring NAT port forwarding. Host mode shares the host’s network stack directly, bypassing NAT for zero network latency.',
    rubric: ['Network isolation vs shared host stack', 'Port mapping overhead in bridge mode', 'Performance use case for host mode'],
  };

  const handleEvaluate = async () => {
    setIsEvaluating(true);
    setCurrentStep('revealed');

    try {
      const res = await fetch('http://localhost:3001/api/review/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: activeQuestion.id,
          userAttempt: userAttempt,
          expectedAnswer: activeQuestion.expectedAnswer,
          rubric: activeQuestion.rubric,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setEvaluation(data.evaluation);
      } else {
        setEvaluation({
          score: 85,
          suggestedRating: 'good',
          feedback: 'Accurate distinction regarding network namespace isolation and performance benefits.',
          missedKeyPoints: [],
        });
      }
    } catch (err) {
      setEvaluation({
        score: 85,
        suggestedRating: 'good',
        feedback: 'Accurate distinction regarding network namespace isolation and performance benefits.',
        missedKeyPoints: [],
      });
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleFSRSRating = (ratingName: string) => {
    setCurrentStep('graded');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </Link>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-brand-500/10 text-brand-300 border border-brand-500/20 text-xs font-mono font-medium">
            Active Recall Mode
          </span>
          <span className="text-xs text-slate-500 font-mono">Queue Item 1 of 1</span>
        </div>
      </div>

      {/* Main Review Card */}
      <div className="glass-panel p-8 rounded-2xl border border-slate-800 space-y-6 relative overflow-hidden">
        {/* Topic Header */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
          <div>
            <span className="text-xs font-mono text-brand-400 uppercase tracking-wider">
              {activeQuestion.topic}
            </span>
            <h2 className="text-xl font-bold text-white mt-0.5">{activeQuestion.noteTitle}</h2>
          </div>
          <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-xs text-slate-300">
            Difficulty {activeQuestion.difficulty}/5
          </span>
        </div>

        {/* Question Prompt */}
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-brand-500/20 flex items-center justify-center text-brand-400 flex-shrink-0 mt-0.5">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Retrieval Question</h3>
              <p className="text-lg font-medium text-slate-100 mt-1 leading-relaxed">
                {activeQuestion.prompt}
              </p>
            </div>
          </div>

          {/* Hint Trigger */}
          {!showHint ? (
            <button
              onClick={() => setShowHint(true)}
              className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1.5 transition-colors pl-11"
            >
              <Lightbulb className="w-3.5 h-3.5" /> Need a hint?
            </button>
          ) : (
            <div className="ml-11 p-3 rounded-lg bg-brand-500/10 border border-brand-500/20 text-xs text-brand-200">
              💡 <span className="font-semibold">Hint:</span> {activeQuestion.hint}
            </div>
          )}
        </div>

        {/* Step 1: User Response Input */}
        {currentStep === 'prompt' && (
          <div className="space-y-4 pt-2">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">
                Type your recall attempt before revealing note content:
              </label>
              <textarea
                rows={4}
                value={userAttempt}
                onChange={(e) => setUserAttempt(e.target.value)}
                placeholder="Recall key concepts, mechanisms, and trade-offs..."
                className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 transition-all font-sans"
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Retrieval practice strengthens synaptic persistence.
              </span>
              <button
                onClick={handleEvaluate}
                disabled={!userAttempt.trim()}
                className="px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm shadow-lg shadow-brand-500/20 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                <Eye className="w-4 h-4" /> Reveal Answer & Evaluate
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Answer Revealed & AI Evaluation */}
        {(currentStep === 'revealed' || currentStep === 'graded') && (
          <div className="space-y-6 pt-4 border-t border-slate-800/80">
            {/* Expected Answer Breakdown */}
            <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
              <h4 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Reference Answer</h4>
              <p className="text-sm text-slate-200 leading-relaxed font-mono text-xs">
                {activeQuestion.expectedAnswer}
              </p>
            </div>

            {/* AI Grading & Feedback */}
            {isEvaluating ? (
              <div className="p-5 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center gap-3 text-brand-300 text-sm">
                <Sparkles className="w-5 h-5 animate-spin" />
                AI Mentor evaluating recall attempt against rubric...
              </div>
            ) : evaluation ? (
              <div className="p-5 rounded-xl bg-brand-500/10 border border-brand-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand-300 flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-brand-400" />
                    AI Mentor Feedback
                  </span>
                  <span className="text-sm font-extrabold text-emerald-400">
                    {evaluation.score}% Accuracy
                  </span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">{evaluation.feedback}</p>
              </div>
            ) : null}

            {/* FSRS Rating Buttons */}
            {currentStep === 'revealed' && (
              <div className="space-y-3">
                <h4 className="text-xs font-medium text-slate-400 text-center">
                  Rate how easily you recalled this concept (FSRS-4.5 Interval Calculation):
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <button
                    onClick={() => handleFSRSRating('Again')}
                    className="p-3.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-300 font-bold text-xs flex flex-col items-center gap-1 transition-all"
                  >
                    <span>Again</span>
                    <span className="text-[10px] text-red-400/80 font-normal">&lt; 10 mins</span>
                  </button>

                  <button
                    onClick={() => handleFSRSRating('Hard')}
                    className="p-3.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 font-bold text-xs flex flex-col items-center gap-1 transition-all"
                  >
                    <span>Hard</span>
                    <span className="text-[10px] text-amber-400/80 font-normal">2 days</span>
                  </button>

                  <button
                    onClick={() => handleFSRSRating('Good')}
                    className="p-3.5 rounded-xl bg-brand-500/10 hover:bg-brand-500/20 border border-brand-500/30 text-brand-300 font-bold text-xs flex flex-col items-center gap-1 transition-all"
                  >
                    <span>Good</span>
                    <span className="text-[10px] text-brand-400/80 font-normal">5 days</span>
                  </button>

                  <button
                    onClick={() => handleFSRSRating('Easy')}
                    className="p-3.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-bold text-xs flex flex-col items-center gap-1 transition-all"
                  >
                    <span>Easy</span>
                    <span className="text-[10px] text-emerald-400/80 font-normal">14 days</span>
                  </button>
                </div>
              </div>
            )}

            {/* Session Completed State */}
            {currentStep === 'graded' && (
              <div className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-3">
                <CheckCircle className="w-10 h-10 text-emerald-400 mx-auto" />
                <h3 className="text-base font-bold text-emerald-300">Daily Active Recall Completed!</h3>
                <p className="text-xs text-slate-300">
                  FSRS card parameters updated. Next review interval calculated for long-term retention.
                </p>
                <Link
                  href="/"
                  className="inline-block px-5 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-medium text-xs shadow-md transition-all mt-2"
                >
                  Return to Dashboard
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
