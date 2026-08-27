'use client';

import React, { useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Trash2, ShieldAlert, CheckCircle2, Info, TerminalSquare } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { TerminalLogEntry } from '@/types/workspace';
import { IconButton } from '@/components/ui/IconButton';
import { cn } from '@/lib/utils';

export function Terminal() {
  const { state, clearTerminal } = useWorkspace();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.terminalLogs]);

  const getLogStyle = (type: TerminalLogEntry['type']) => {
    switch (type) {
      case 'stderr':
        return 'text-rose-400 font-mono-code';
      case 'stdout':
        return 'text-emerald-400 font-mono-code';
      case 'system':
        return 'text-cyan-400 font-mono-code';
      case 'info':
      default:
        return 'text-slate-300 font-mono-code';
    }
  };

  const getLogIcon = (type: TerminalLogEntry['type']) => {
    switch (type) {
      case 'stderr':
        return <ShieldAlert className="h-3.5 w-3.5 text-rose-400 shrink-0 mt-0.5" />;
      case 'stdout':
        return <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />;
      case 'system':
        return <TerminalSquare className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />;
      case 'info':
      default:
        return <Info className="h-3.5 w-3.5 text-slate-500 shrink-0 mt-0.5" />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#070b12] border-t border-slate-800/80 select-text">
      {/* Terminal Title Bar */}
      <div className="h-8 px-3 bg-[#0a0f1d] border-b border-slate-800/80 flex items-center justify-between select-none">
        <div className="flex items-center gap-2 text-xs font-mono-code text-slate-300">
          <TerminalIcon className="h-3.5 w-3.5 text-emerald-400" />
          <span className="font-semibold text-slate-200">Terminal & Execution Log</span>
          <span className="text-[10px] text-slate-500 bg-slate-800/80 px-1.5 py-0.5 rounded border border-slate-700">
            LOCAL
          </span>
        </div>

        <div className="flex items-center gap-1">
          <IconButton
            onClick={clearTerminal}
            size="sm"
            tooltip="Clear Terminal"
            className="text-slate-400 hover:text-rose-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </IconButton>
        </div>
      </div>

      {/* Log Output Surface */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1.5 font-mono-code text-xs">
        {state.terminalLogs.length === 0 ? (
          <div className="h-full flex items-center justify-center text-slate-600 italic text-xs select-none">
            No execution output yet.
          </div>
        ) : (
          state.terminalLogs.map((log) => (
            <div key={log.id} className="flex items-start gap-2 leading-relaxed">
              <span className="text-slate-600 text-[10px] select-none shrink-0 pt-0.5">
                [{log.timestamp}]
              </span>
              {getLogIcon(log.type)}
              <span className={cn('break-all whitespace-pre-wrap', getLogStyle(log.type))}>
                {log.text}
              </span>
            </div>
          ))
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
