'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Network, ArrowLeft, Filter, Layers, Zap } from 'lucide-react';

export default function GraphPage() {
  const [selectedNode, setSelectedNode] = useState<any>(null);

  const mockGraphData = {
    nodes: [
      { id: '1', title: 'Raft Consensus Algorithm', topic: 'Distributed Systems', type: 'system_design', val: 90 },
      { id: '2', title: 'Docker Container Networking', topic: 'DevOps & Infrastructure', type: 'programming', val: 35 },
      { id: '3', title: 'FSRS-4.5 Spaced Repetition Math', topic: 'Cognitive Science', type: 'concept', val: 95 },
      { id: '4', title: 'Linux Network Namespaces', topic: 'DevOps & Infrastructure', type: 'concept', val: 60 },
      { id: '5', title: 'Fault-Tolerant State Machines', topic: 'Distributed Systems', type: 'system_design', val: 80 },
    ],
    edges: [
      { source: '4', target: '2', label: 'Prerequisite', type: 'prerequisite' },
      { source: '5', target: '1', label: 'Prerequisite', type: 'prerequisite' },
      { source: '1', target: '3', label: 'Semantic Similarity', type: 'semantic' },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link href="/" className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors mb-1">
            <ArrowLeft className="w-4 h-4" /> Back to Dashboard
          </Link>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Network className="w-6 h-6 text-brand-400" />
            Knowledge Graph Explorer
          </h1>
          <p className="text-xs text-slate-400">Semantic & prerequisite link map generated from Obsidian vault notes.</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-brand-400" /> 5 Concept Nodes
          </span>
          <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-amber-400" /> 3 Prerequisite Edges
          </span>
        </div>
      </div>

      {/* Main Graph Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Graph Canvas */}
        <div className="lg:col-span-3 glass-panel p-6 rounded-2xl border border-slate-800 min-h-[500px] flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-slate-900/90 text-xs font-mono text-slate-300 border border-slate-800">
              Visual Explorer Mode
            </span>
          </div>

          {/* Interactive Graph Node Representation */}
          <div className="flex-1 flex items-center justify-center py-12">
            <div className="relative w-full max-w-lg h-96 border border-dashed border-slate-800 rounded-2xl flex items-center justify-center p-8 bg-slate-950/40">
              {mockGraphData.nodes.map((node, index) => {
                const positions = [
                  'top-8 left-12',
                  'top-12 right-12',
                  'bottom-12 left-16',
                  'bottom-8 right-16',
                  'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
                ];

                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNode(node)}
                    className={`absolute ${positions[index % positions.length]} p-4 rounded-xl glass-card border transition-all hover:scale-105 ${
                      selectedNode?.id === node.id ? 'border-brand-400 shadow-lg shadow-brand-500/20 bg-brand-600/20' : 'border-slate-800'
                    }`}
                  >
                    <div className="text-xs font-bold text-slate-100 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-brand-400" />
                      {node.title}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-1">{node.topic}</div>
                    <div className="mt-2 w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                      <div className="bg-emerald-400 h-full" style={{ width: `${node.val}%` }} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Node Detail Sidebar */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-100">Node Inspector</h3>

          {selectedNode ? (
            <div className="space-y-3 text-xs">
              <div>
                <span className="text-slate-400 uppercase font-mono text-[10px]">Title</span>
                <h4 className="text-sm font-bold text-white mt-0.5">{selectedNode.title}</h4>
              </div>
              <div>
                <span className="text-slate-400 uppercase font-mono text-[10px]">Topic Domain</span>
                <p className="text-slate-200 mt-0.5">{selectedNode.topic}</p>
              </div>
              <div>
                <span className="text-slate-400 uppercase font-mono text-[10px]">Mastery Score</span>
                <div className="text-emerald-400 font-bold text-sm mt-0.5">{selectedNode.val}/100</div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-500">Click any concept node on the graph canvas to inspect relationships and prerequisites.</p>
          )}
        </div>
      </div>
    </div>
  );
}
