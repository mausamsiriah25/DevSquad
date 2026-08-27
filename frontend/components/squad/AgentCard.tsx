'use client';

import React from 'react';
import {
  Compass,
  Bug,
  GraduationCap,
  FileCheck2,
  FlaskConical,
  ShieldCheck,
  CircleDot,
  Loader2,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { AgentInfo, AgentRole, AgentState } from '@/types/workspace';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/utils';

export interface AgentCardProps {
  agent: AgentInfo;
  currentState: AgentState;
  isActive?: boolean;
}

export function AgentCard({ agent, currentState, isActive }: AgentCardProps) {
  const getAgentIcon = (role: AgentRole) => {
    switch (role) {
      case 'manager':
        return <Compass className="h-4 w-4 text-cyan-400" />;
      case 'debugger':
        return <Bug className="h-4 w-4 text-rose-400" />;
      case 'tutor':
        return <GraduationCap className="h-4 w-4 text-amber-400" />;
      case 'reviewer':
        return <FileCheck2 className="h-4 w-4 text-cyan-400" />;
      case 'tester':
        return <FlaskConical className="h-4 w-4 text-emerald-400" />;
      case 'verifier':
        return <ShieldCheck className="h-4 w-4 text-emerald-400" />;
    }
  };

  const getStateConfig = (state: AgentState) => {
    switch (state) {
      case 'thinking':
        return {
          label: 'Thinking',
          badgeVariant: 'cyan' as const,
          icon: <Loader2 className="h-3 w-3 animate-spin text-cyan-400" />,
        };
      case 'working':
        return {
          label: 'Working',
          badgeVariant: 'amber' as const,
          icon: <Loader2 className="h-3 w-3 animate-spin text-amber-400" />,
        };
      case 'waiting':
        return {
          label: 'Waiting',
          badgeVariant: 'slate' as const,
          icon: <CircleDot className="h-3 w-3 text-slate-400" />,
        };
      case 'completed':
        return {
          label: 'Completed',
          badgeVariant: 'emerald' as const,
          icon: <CheckCircle2 className="h-3 w-3 text-emerald-400" />,
        };
      case 'verified':
        return {
          label: 'Verified',
          badgeVariant: 'emerald' as const,
          icon: <ShieldCheck className="h-3 w-3 text-emerald-400" />,
        };
      case 'failed':
        return {
          label: 'Failed',
          badgeVariant: 'rose' as const,
          icon: <XCircle className="h-3 w-3 text-rose-400" />,
        };
      case 'pending':
        return {
          label: 'Queued',
          badgeVariant: 'slate' as const,
          icon: <CircleDot className="h-3 w-3 text-slate-500" />,
        };
      case 'idle':
      default:
        return {
          label: 'Idle',
          badgeVariant: 'slate' as const,
          icon: <span className="h-2 w-2 rounded-full bg-slate-600" />,
        };
    }
  };

  const stateConfig = getStateConfig(currentState);

  return (
    <div
      className={cn(
        'p-2.5 rounded-lg border transition-all select-none',
        isActive
          ? 'bg-[#0d1527] border-cyan-500/50 shadow-[0_0_12px_rgba(0,240,255,0.12)]'
          : 'bg-[#0a0f1d] border-slate-800/80 hover:border-slate-700/80'
      )}
    >
      <div className="flex items-center justify-between gap-2">
        {/* Agent Identity */}
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-slate-900 border border-slate-800 shrink-0">
            {getAgentIcon(agent.role)}
          </div>
          <div>
            <h4 className="text-xs font-semibold text-slate-200 font-mono-code leading-tight">
              {agent.name}
            </h4>
            <p className="text-[10px] text-slate-500 font-mono leading-tight">{agent.title}</p>
          </div>
        </div>

        {/* State Badge */}
        <Badge variant={stateConfig.badgeVariant} size="sm">
          {stateConfig.icon}
          <span>{stateConfig.label}</span>
        </Badge>
      </div>

      {/* Description */}
      <p className="mt-2 text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
        {agent.description}
      </p>
    </div>
  );
}
