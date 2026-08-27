'use client';

import React from 'react';
import {
  Layers,
  Search,
  Sparkles,
  FileCode2,
} from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { Badge } from '@/components/ui/Badge';

export function Header() {
  const { state, activeFile, toggleCommandPalette } = useWorkspace();

  const modeBadgeVariant = {
    debug: 'rose',
    learn: 'amber',
    review: 'cyan',
    test: 'emerald',
    general: 'slate',
  } as const;

  return (
    <header className="h-12 shrink-0 bg-[#0a0f1d] border-b border-slate-800/80 px-4 flex items-center justify-between z-20 select-none">
      {/* Left: Project title & active file breadcrumb */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-slate-300">
          <Layers className="h-4 w-4 text-cyan-400" />
          <span className="font-semibold text-sm tracking-wide text-slate-100 font-mono-code">
            {state.project.name}
          </span>
        </div>

        <span className="text-slate-600">/</span>

        {activeFile ? (
          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono-code bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800">
            <FileCode2 className="h-3.5 w-3.5 text-cyan-400" />
            <span className="text-slate-200">{activeFile.path}</span>
          </div>
        ) : (
          <span className="text-xs text-slate-500 italic">No active file</span>
        )}
      </div>

      {/* Center: Command Bar Trigger */}
      <div className="hidden md:flex items-center">
        <button
          onClick={() => toggleCommandPalette(true)}
          className="flex items-center gap-2 bg-slate-900/90 hover:bg-slate-800/80 text-slate-400 hover:text-slate-200 px-3 py-1.5 rounded-md border border-slate-800 hover:border-slate-700 text-xs transition-all w-64 justify-between"
        >
          <div className="flex items-center gap-1.5">
            <Search className="h-3.5 w-3.5 text-slate-500" />
            <span>Quick Open / Commands</span>
          </div>
          <kbd className="px-1.5 py-0.5 text-[10px] font-mono-code bg-slate-800 rounded border border-slate-700 text-slate-400">
            Ctrl+P
          </kbd>
        </button>
      </div>

      {/* Right: Mode indicator, Verification Status & Squad State */}
      <div className="flex items-center gap-2.5">
        {/* Selected Mode Badge */}
        <Badge variant={modeBadgeVariant[state.currentTask.mode]} size="sm">
          <Sparkles className="h-3 w-3" />
          MODE: {state.currentTask.mode.toUpperCase()}
        </Badge>

        {/* System State Badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded bg-slate-900/80 border border-slate-800 text-[11px] font-mono-code text-slate-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#10b981]" />
          <span>SQUAD: READY</span>
        </div>
      </div>
    </header>
  );
}
