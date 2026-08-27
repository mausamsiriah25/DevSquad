'use client';

import React from 'react';
import Link from 'next/link';
import {
  Layers,
  Code2,
  Activity,
  ArrowRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { SQUAD_AGENTS } from '@/lib/constants/agents';

export default function DashboardPage() {
  const { state } = useWorkspace();

  return (
    <div className="h-full overflow-y-auto bg-[#080c14] p-6 lg:p-10 select-none">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header Hero */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/80 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="cyan" size="sm">
                COMMAND CENTER
              </Badge>
              <span className="text-xs text-slate-500 font-mono-code">v1.0.0-PROD</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-100 tracking-tight font-mono-code">
              DevSquad Engineering Dashboard
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Autonomous multi-agent engineering squad workspace and telemetry.
            </p>
          </div>

          <Link href={`/workspace/${state.project.id}`}>
            <Button variant="cyber" size="md">
              <Code2 className="h-4 w-4 mr-2" />
              <span>Launch Workspace</span>
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-[#0d131f] border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 text-xs font-mono-code">
              <span>ACTIVE PROJECT</span>
              <Layers className="h-4 w-4 text-cyan-400" />
            </div>
            <div className="mt-2 text-lg font-bold text-slate-100 font-mono-code truncate">
              {state.project.name}
            </div>
            <div className="mt-1 text-xs text-slate-500">{state.files.length} workspace files</div>
          </div>

          <div className="p-4 rounded-xl bg-[#0d131f] border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 text-xs font-mono-code">
              <span>SQUAD READINESS</span>
              <Zap className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="mt-2 text-lg font-bold text-emerald-400 font-mono-code">
              6 AGENTS READY
            </div>
            <div className="mt-1 text-xs text-slate-500">Pipeline idle & calibrated</div>
          </div>

          <div className="p-4 rounded-xl bg-[#0d131f] border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 text-xs font-mono-code">
              <span>VERIFICATION STATUS</span>
              <ShieldCheck className="h-4 w-4 text-cyan-400" />
            </div>
            <div className="mt-2 text-lg font-bold text-slate-200 font-mono-code">
              {state.currentTask.verification}
            </div>
            <div className="mt-1 text-xs text-slate-500">Adversarial gate armed</div>
          </div>

          <div className="p-4 rounded-xl bg-[#0d131f] border border-slate-800">
            <div className="flex items-center justify-between text-slate-400 text-xs font-mono-code">
              <span>TASK LOGS</span>
              <Activity className="h-4 w-4 text-amber-400" />
            </div>
            <div className="mt-2 text-lg font-bold text-slate-200 font-mono-code">
              {state.terminalLogs.length} ENTRIES
            </div>
            <div className="mt-1 text-xs text-slate-500">Terminal buffer active</div>
          </div>
        </div>

        {/* Squad Status Overview */}
        <div className="p-6 rounded-xl bg-[#0d131f] border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-200 font-mono-code flex items-center gap-2">
              <Zap className="h-4 w-4 text-cyan-400" />
              Specialized Agent Squad
            </h2>
            <Badge variant="slate" size="sm">
              PHASE 2 FRONTEND
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {SQUAD_AGENTS.map((agent) => (
              <div
                key={agent.role}
                className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-slate-200 font-mono-code">
                      {agent.name}
                    </span>
                    <Badge variant="slate" size="sm">
                      IDLE
                    </Badge>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                    {agent.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
