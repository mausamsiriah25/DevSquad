'use client';

import React from 'react';
import { X, FileCode, FileText, FileJson, FileQuestion } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { cn } from '@/lib/utils';

export function EditorTabs() {
  const { state, selectFile, closeTab } = useWorkspace();

  const getTabIcon = (language: string) => {
    switch (language) {
      case 'typescript':
      case 'javascript':
        return <FileCode className="h-3.5 w-3.5 text-cyan-400 shrink-0" />;
      case 'python':
        return <FileCode className="h-3.5 w-3.5 text-amber-400 shrink-0" />;
      case 'json':
        return <FileJson className="h-3.5 w-3.5 text-yellow-400 shrink-0" />;
      case 'markdown':
        return <FileText className="h-3.5 w-3.5 text-blue-400 shrink-0" />;
      case 'css':
        return <FileCode className="h-3.5 w-3.5 text-rose-400 shrink-0" />;
      default:
        return <FileQuestion className="h-3.5 w-3.5 text-slate-400 shrink-0" />;
    }
  };

  if (state.openTabs.length === 0) {
    return (
      <div className="h-9 bg-[#080c14] border-b border-slate-800/80 flex items-center px-4 text-xs text-slate-500 italic">
        No open files
      </div>
    );
  }

  return (
    <div className="h-9 bg-[#080c14] border-b border-slate-800/80 flex items-center overflow-x-auto select-none no-scrollbar">
      {state.openTabs.map((tab) => {
        const isActive = tab.fileId === state.activeFileId;
        return (
          <div
            key={tab.id}
            onClick={() => selectFile(tab.fileId)}
            className={cn(
              'group h-full flex items-center gap-2 px-3 border-r border-slate-800/80 cursor-pointer font-mono-code text-xs transition-colors shrink-0',
              isActive
                ? 'bg-[#0d131f] text-cyan-300 border-t-2 border-t-cyan-400 shadow-[inset_0_1px_0_rgba(0,240,255,0.4)]'
                : 'bg-[#090d16] text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            )}
          >
            {getTabIcon(tab.language)}
            <span className="truncate max-w-[140px]">{tab.name}</span>

            {/* Dirty unsaved indicator */}
            {tab.isDirty && (
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_4px_#00f0ff]" />
            )}

            {/* Close tab button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                closeTab(tab.fileId);
              }}
              className="p-0.5 rounded text-slate-500 hover:text-slate-200 hover:bg-slate-800/80 opacity-60 group-hover:opacity-100 transition-all"
              title="Close Tab"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
