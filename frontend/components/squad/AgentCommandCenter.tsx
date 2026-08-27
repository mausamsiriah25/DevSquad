'use client';

import React, { useState } from 'react';
import { Users } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { SQUAD_AGENTS } from '@/lib/constants/agents';
import { AgentCard } from './AgentCard';
import { AgentTimeline } from './AgentTimeline';
import { VerificationBadge } from './VerificationBadge';
import { cn } from '@/lib/utils';

export function AgentCommandCenter() {
  const { state } = useWorkspace();
  const [activeTab, setActiveTab] = useState<'squad' | 'timeline'>('squad');

  const activeCount = Object.values(state.currentTask.agentStates).filter(
    (s) => s === 'thinking' || s === 'working' || s === 'verified'
  ).length;

  return (
    <div className="flex flex-col h-full bg-[#0a0f1d] border-l border-slate-800/80 select-none">
      {/* Panel Header */}
      <div className="h-9 px-3 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-1.5 font-mono-code text-[11px] font-semibold text-slate-200">
          <Users className="h-3.5 w-3.5 text-cyan-400" />
          <span>Agent Squad</span>
          <span className="text-[10px] text-slate-500 bg-slate-800 px-1.5 py-0.2 rounded font-mono">
            {activeCount > 0 ? `${activeCount} ACTIVE` : 'IDLE'}
          </span>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center bg-slate-900 rounded p-0.5 border border-slate-800">
          <button
            onClick={() => setActiveTab('squad')}
            className={cn(
              'px-2 py-0.5 text-[10px] font-mono-code rounded transition-all',
              activeTab === 'squad'
                ? 'bg-cyan-500/20 text-cyan-300 font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            )}
          >
            Squad
          </button>
          <button
            onClick={() => setActiveTab('timeline')}
            className={cn(
              'px-2 py-0.5 text-[10px] font-mono-code rounded transition-all',
              activeTab === 'timeline'
                ? 'bg-cyan-500/20 text-cyan-300 font-semibold shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            )}
          >
            Timeline
          </button>
        </div>
      </div>

      {/* Verification Status Header Bar */}
      <div className="p-2.5 bg-[#080c14] border-b border-slate-800/80 flex items-center justify-between">
        <div className="text-[10px] font-mono-code text-slate-400">
          VERIFICATION SEAL:
        </div>
        <VerificationBadge status={state.currentTask.verification} />
      </div>

      {/* Main Body */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
        {activeTab === 'squad' ? (
          <div className="space-y-2">
            {SQUAD_AGENTS.map((agent) => {
              const currentState = state.currentTask.agentStates[agent.role] || 'idle';
              const isActive = state.currentTask.activeAgentId === agent.role;
              return (
                <AgentCard
                  key={agent.role}
                  agent={agent}
                  currentState={currentState}
                  isActive={isActive}
                />
              );
            })}
          </div>
        ) : (
          <AgentTimeline events={state.currentTask.timeline} />
        )}
      </div>
    </div>
  );
}
