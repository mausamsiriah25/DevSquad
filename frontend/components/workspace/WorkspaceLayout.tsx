'use client';

import React from 'react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { FileExplorer } from './FileExplorer';
import { CodeEditor } from './CodeEditor';
import { Terminal } from './Terminal';
import { TaskInputBar } from './TaskInputBar';
import { AgentCommandCenter } from '@/components/squad/AgentCommandCenter';
import { RootCausePanel } from '@/components/panels/RootCausePanel';
import { FixDiffPanel } from '@/components/panels/FixDiffPanel';
import { TestResultsPanel } from '@/components/panels/TestResultsPanel';
import { VerificationEvidencePanel } from '@/components/panels/VerificationEvidencePanel';
import { Code2, Sparkles, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function WorkspaceLayout() {
  const { state, setActiveResultTab } = useWorkspace();
  const hasResult = !!state.currentTask.result;
  const isSubmitting = state.currentTask.status === 'submitting' || state.currentTask.status === 'orchestrating';

  return (
    <div className="flex h-full w-full overflow-hidden bg-[#080c14]">
      {/* 1. Left Panel: File Explorer (Collapsible) */}
      {state.isExplorerOpen && (
        <aside className="w-60 shrink-0 h-full hidden md:block animate-in slide-in-from-left-2 duration-150">
          <FileExplorer />
        </aside>
      )}

      {/* 2. Center Panel: Editor / Results + Terminal + Task Input */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        {/* Top Switcher Bar — always shown once result exists */}
        <div className="h-8 bg-[#090d16] border-b border-slate-800/80 px-3 flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveResultTab('editor')}
              className={cn(
                'flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-mono-code rounded transition-all',
                !hasResult || state.activeResultTab === 'editor'
                  ? 'bg-slate-800 text-cyan-300 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              )}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Code Editor</span>
            </button>

            {hasResult && (
              <button
                onClick={() => setActiveResultTab('results')}
                className={cn(
                  'flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-mono-code rounded transition-all',
                  state.activeResultTab === 'results'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold shadow-[0_0_8px_rgba(0,240,255,0.15)]'
                    : 'text-slate-400 hover:text-slate-200'
                )}
              >
                <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                <span>Squad Results</span>
                {/* Pulse dot to draw attention */}
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse ml-1" />
              </button>
            )}

            {isSubmitting && (
              <div className="flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-mono-code text-cyan-400">
                <Loader2 className="h-3 w-3 animate-spin" />
                <span>Processing...</span>
              </div>
            )}
          </div>
        </div>

        {/* Center Main Surface */}
        <div
          className={cn(
            'flex-1 min-h-0 relative overflow-hidden transition-all',
            state.isTerminalOpen ? 'h-[58%]' : 'h-full'
          )}
        >
          {state.activeResultTab === 'results' && state.currentTask.result ? (
            <div className="h-full overflow-y-auto p-4 space-y-4 bg-[#080c14]">
              {/* Verification Evidence — always first */}
              <VerificationEvidencePanel
                verification={state.currentTask.result.verificationResult}
              />

              {/* Root Cause Diagnosis */}
              {state.currentTask.result.debuggerResult && (
                <RootCausePanel result={state.currentTask.result.debuggerResult} />
              )}

              {/* Proposed Solution & Diff */}
              {state.currentTask.result.debuggerResult && (
                <FixDiffPanel result={state.currentTask.result.debuggerResult} />
              )}

              {/* Test Results */}
              {state.currentTask.result.testResult && (
                <TestResultsPanel testResult={state.currentTask.result.testResult} />
              )}
            </div>
          ) : (
            <div className="relative h-full">
              <CodeEditor />

              {/* Squad Working Overlay */}
              {isSubmitting && (
                <div className="absolute inset-0 bg-[#080c14]/80 backdrop-blur-[1px] flex flex-col items-center justify-center z-10 pointer-events-none">
                  <div className="flex flex-col items-center gap-4 p-8 rounded-2xl border border-cyan-500/20 bg-[#090d16]/90 shadow-[0_0_40px_rgba(0,240,255,0.1)]">
                    <div className="relative">
                      <div className="h-14 w-14 rounded-full border-2 border-cyan-500/30 flex items-center justify-center">
                        <Loader2 className="h-7 w-7 text-cyan-400 animate-spin" />
                      </div>
                      <div className="absolute inset-0 rounded-full border border-cyan-500/20 animate-ping" />
                    </div>
                    <div className="text-center space-y-1.5">
                      <div className="text-sm font-mono-code font-semibold text-cyan-300">Squad Dispatched</div>
                      <div className="text-xs font-mono-code text-slate-400">
                        Manager → Debugger → Tester → Sandbox → Verifier
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Terminal Panel (Collapsible) */}
        {state.isTerminalOpen && (
          <div className="h-44 shrink-0 overflow-hidden animate-in slide-in-from-bottom-2 duration-150">
            <Terminal />
          </div>
        )}

        {/* Task Input Bar */}
        <TaskInputBar />
      </div>

      {/* 3. Right Panel: Agent Command Center (Collapsible) */}
      {state.isSquadPanelOpen && (
        <aside className="w-80 shrink-0 h-full hidden lg:block animate-in slide-in-from-right-2 duration-150">
          <AgentCommandCenter />
        </aside>
      )}
    </div>
  );
}
