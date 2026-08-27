'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, FileCode, Sparkles, FolderTree, Terminal, Users } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';

export function CommandPalette() {
  const {
    state,
    selectFile,
    setTaskMode,
    toggleExplorer,
    toggleSquadPanel,
    toggleTerminal,
    toggleCommandPalette,
  } = useWorkspace();

  const [search, setSearch] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'p' || e.key === 'k')) {
        e.preventDefault();
        toggleCommandPalette(!state.isCommandPaletteOpen);
      } else if (e.key === 'Escape' && state.isCommandPaletteOpen) {
        e.preventDefault();
        toggleCommandPalette(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.isCommandPaletteOpen, toggleCommandPalette]);

  useEffect(() => {
    if (state.isCommandPaletteOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [state.isCommandPaletteOpen]);

  const handleClose = () => {
    setSearch('');
    toggleCommandPalette(false);
  };

  if (!state.isCommandPaletteOpen) return null;

  const filteredFiles = state.files.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.path.toLowerCase().includes(search.toLowerCase())
  );

  const commandActions = [
    {
      id: 'cmd-debug',
      label: 'Switch to Debug Mode',
      category: 'Mode',
      icon: Sparkles,
      action: () => setTaskMode('debug'),
    },
    {
      id: 'cmd-learn',
      label: 'Switch to Learn Mode',
      category: 'Mode',
      icon: Sparkles,
      action: () => setTaskMode('learn'),
    },
    {
      id: 'cmd-review',
      label: 'Switch to Code Review Mode',
      category: 'Mode',
      icon: Sparkles,
      action: () => setTaskMode('review'),
    },
    {
      id: 'cmd-test',
      label: 'Switch to Test Lab Mode',
      category: 'Mode',
      icon: Sparkles,
      action: () => setTaskMode('test'),
    },
    {
      id: 'cmd-explorer',
      label: 'Toggle File Explorer',
      category: 'View',
      icon: FolderTree,
      action: () => toggleExplorer(),
    },
    {
      id: 'cmd-terminal',
      label: 'Toggle Terminal Panel',
      category: 'View',
      icon: Terminal,
      action: () => toggleTerminal(),
    },
    {
      id: 'cmd-squad',
      label: 'Toggle Agent Command Center',
      category: 'View',
      icon: Users,
      action: () => toggleSquadPanel(),
    },
  ].filter((cmd) => cmd.label.toLowerCase().includes(search.toLowerCase()));

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-start justify-center pt-24 p-4 select-none animate-in fade-in duration-150"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-xl bg-[#0d131f] border border-cyan-500/40 rounded-xl shadow-[0_0_25px_rgba(0,240,255,0.2)] overflow-hidden flex flex-col max-h-[70vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-800 bg-[#0a0f1d]">
          <Search className="h-4 w-4 text-cyan-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search files, modes, and commands..."
            className="flex-1 bg-transparent border-0 text-slate-100 placeholder-slate-500 text-sm font-mono-code focus:outline-none"
          />
          <kbd className="text-[10px] font-mono-code bg-slate-800 border border-slate-700 text-slate-400 px-1.5 py-0.5 rounded">
            ESC
          </kbd>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-3 font-mono-code text-xs">
          {/* Files */}
          {filteredFiles.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                Workspace Files
              </div>
              <div className="space-y-0.5 mt-1">
                {filteredFiles.map((file) => (
                  <button
                    key={file.id}
                    onClick={() => {
                      selectFile(file.id);
                      handleClose();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-slate-300 hover:text-cyan-300 hover:bg-cyan-950/40 border border-transparent hover:border-cyan-500/30 transition-all text-left"
                  >
                    <div className="flex items-center gap-2">
                      <FileCode className="h-4 w-4 text-cyan-400" />
                      <span className="font-medium text-slate-200">{file.name}</span>
                    </div>
                    <span className="text-[11px] text-slate-500">{file.path}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Commands */}
          {commandActions.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
                Actions & Views
              </div>
              <div className="space-y-0.5 mt-1">
                {commandActions.map((cmd) => {
                  const Icon = cmd.icon;
                  return (
                    <button
                      key={cmd.id}
                      onClick={() => {
                        cmd.action();
                        handleClose();
                      }}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-slate-300 hover:text-cyan-300 hover:bg-cyan-950/40 border border-transparent hover:border-cyan-500/30 transition-all text-left"
                    >
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-slate-400" />
                        <span>{cmd.label}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 uppercase bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                        {cmd.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {filteredFiles.length === 0 && commandActions.length === 0 && (
            <div className="py-8 text-center text-slate-500 italic">
              No matching files or commands found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
