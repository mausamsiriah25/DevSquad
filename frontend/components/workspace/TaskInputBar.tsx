'use client';

import React, { useState, KeyboardEvent } from 'react';
import { Send, Bug, GraduationCap, FileCheck2, FlaskConical, HelpCircle, Loader2 } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { TaskMode, SubmitTaskPayload } from '@/types/workspace';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export interface TaskInputBarProps {
  onSubmitTask?: (payload: SubmitTaskPayload) => void;
}

export function TaskInputBar({ onSubmitTask }: TaskInputBarProps) {
  const { state, activeFile, setTaskMode, submitTask } = useWorkspace();
  const [prompt, setPrompt] = useState('');

  const isSubmitting = state.currentTask.status === 'submitting' || state.currentTask.status === 'orchestrating';

  const modes: Array<{
    id: TaskMode;
    label: string;
    icon: React.ElementType;
    color: string;
    activeClass: string;
  }> = [
    {
      id: 'debug',
      label: 'Debug',
      icon: Bug,
      color: 'text-rose-400',
      activeClass: 'bg-rose-950/60 text-rose-300 border-rose-500/50 shadow-[0_0_8px_rgba(244,63,94,0.2)]',
    },
    {
      id: 'learn',
      label: 'Learn',
      icon: GraduationCap,
      color: 'text-amber-400',
      activeClass: 'bg-amber-950/60 text-amber-300 border-amber-500/50 shadow-[0_0_8px_rgba(245,158,11,0.2)]',
    },
    {
      id: 'review',
      label: 'Review',
      icon: FileCheck2,
      color: 'text-cyan-400',
      activeClass: 'bg-cyan-950/60 text-cyan-300 border-cyan-500/50 shadow-[0_0_8px_rgba(0,240,255,0.2)]',
    },
    {
      id: 'test',
      label: 'Test Lab',
      icon: FlaskConical,
      color: 'text-emerald-400',
      activeClass: 'bg-emerald-950/60 text-emerald-300 border-emerald-500/50 shadow-[0_0_8px_rgba(16,185,129,0.2)]',
    },
    {
      id: 'general',
      label: 'General',
      icon: HelpCircle,
      color: 'text-slate-400',
      activeClass: 'bg-slate-800 text-slate-200 border-slate-600',
    },
  ];

  const handleSubmit = () => {
    if (!prompt.trim() || isSubmitting) return;

    const payload: SubmitTaskPayload = {
      projectId: state.project.id,
      mode: state.currentTask.mode,
      prompt: prompt.trim(),
      activeFile: activeFile?.path,
      code: activeFile?.content,
    };

    submitTask(payload);

    if (onSubmitTask) {
      onSubmitTask(payload);
    }

    setPrompt('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="bg-[#090d16] border-t border-slate-800/80 p-3 flex flex-col gap-2 z-10 select-none">
      {/* Submitting Banner */}
      {isSubmitting && (
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono-code animate-pulse">
          <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
          <span>Squad dispatched — Debugger → Tester → Sandbox → Verifier running...</span>
        </div>
      )}

      {/* Error Banner */}
      {state.currentTask.status === 'error' && state.currentTask.error && (
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs font-mono-code">
          <span className="shrink-0">⚠</span>
          <span className="truncate">Agent service error: {state.currentTask.error}</span>
        </div>
      )}

      {/* Mode Selector Ribbon */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-mono-code text-slate-500 mr-1 font-semibold uppercase">
            Task Mode:
          </span>
          {modes.map((m) => {
            const Icon = m.icon;
            const isSelected = state.currentTask.mode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setTaskMode(m.id)}
                disabled={isSubmitting}
                className={cn(
                  'flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono-code transition-all border',
                  isSelected
                    ? m.activeClass
                    : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700',
                  isSubmitting && 'opacity-50 cursor-not-allowed'
                )}
              >
                <Icon className={cn('h-3.5 w-3.5', m.color)} />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>

        <div className="hidden sm:flex items-center gap-1 text-[11px] font-mono-code text-slate-500">
          <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-800 rounded border border-slate-700 text-slate-400">
            Ctrl+Enter
          </kbd>
          <span>to dispatch</span>
        </div>
      </div>

      {/* Input Box & Submit Action */}
      <div className={cn(
        "flex items-end gap-2 bg-[#0d131f] border border-slate-800 focus-within:border-cyan-500/60 focus-within:shadow-[0_0_12px_rgba(0,240,255,0.15)] rounded-lg p-2 transition-all",
        isSubmitting && "opacity-60"
      )}>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isSubmitting}
          placeholder={isSubmitting
            ? "Squad is working... please wait"
            : `Instruct the ${state.currentTask.mode.toUpperCase()} squad (e.g. "Fix this division by zero bug" or "Review for security issues")...`
          }
          rows={2}
          className="flex-1 bg-transparent border-0 resize-none text-slate-100 placeholder-slate-500 text-xs font-mono-code focus:outline-none leading-relaxed disabled:cursor-not-allowed"
        />

        <Button
          onClick={handleSubmit}
          disabled={!prompt.trim() || isSubmitting}
          variant="cyber"
          size="sm"
          className="shrink-0 h-8"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-3.5 w-3.5 mr-1 animate-spin" />
              <span>Running...</span>
            </>
          ) : (
            <>
              <Send className="h-3.5 w-3.5 mr-1" />
              <span>Dispatch Squad</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
