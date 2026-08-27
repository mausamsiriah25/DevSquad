'use client';

import React, { useState } from 'react';
import { GitCompare, Check, Copy, ArrowRight } from 'lucide-react';
import { DebuggerResult } from '@/types/workspace';
import { Button } from '@/components/ui/Button';
import { useWorkspace } from '@/context/WorkspaceContext';

export interface FixDiffPanelProps {
  result: DebuggerResult;
}

export function FixDiffPanel({ result }: FixDiffPanelProps) {
  const { activeFile, updateFileContent, addTerminalLog } = useWorkspace();
  const [copied, setCopied] = useState(false);
  const [applied, setApplied] = useState(false);
  const [viewMode, setViewMode] = useState<'fixed' | 'diff'>('fixed');

  const handleCopy = () => {
    navigator.clipboard.writeText(result.fixedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApplyFix = () => {
    if (activeFile) {
      updateFileContent(activeFile.id, result.fixedCode);
      setApplied(true);
      addTerminalLog({
        type: 'system',
        text: `[Workspace] Applied verified fix to active file: ${activeFile.path}`,
      });
      setTimeout(() => setApplied(false), 3000);
    }
  };

  return (
    <div className="p-4 rounded-xl bg-[#0d131f] border border-cyan-500/30 space-y-3 shadow-[0_0_15px_rgba(0,240,255,0.08)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-cyan-400 font-mono-code font-semibold text-xs">
          <GitCompare className="h-4 w-4 shrink-0" />
          <span>Proposed Solution</span>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Switcher */}
          <div className="flex items-center bg-slate-900 rounded p-0.5 border border-slate-800">
            <button
              onClick={() => setViewMode('fixed')}
              className={`px-2 py-0.5 text-[10px] font-mono-code rounded transition-all ${
                viewMode === 'fixed'
                  ? 'bg-cyan-500/20 text-cyan-300 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Fixed Code
            </button>
            <button
              onClick={() => setViewMode('diff')}
              className={`px-2 py-0.5 text-[10px] font-mono-code rounded transition-all ${
                viewMode === 'diff'
                  ? 'bg-cyan-500/20 text-cyan-300 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Diff
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs transition-colors"
            title="Copy Code"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Code Display */}
      <div className="relative rounded-lg bg-[#070b12] border border-slate-800 p-3 font-mono-code text-xs overflow-x-auto max-h-56">
        {viewMode === 'fixed' ? (
          <pre className="text-slate-200 leading-relaxed whitespace-pre-wrap">
            {result.fixedCode}
          </pre>
        ) : (
          <pre className="text-cyan-300 leading-relaxed whitespace-pre-wrap">
            {result.diff}
          </pre>
        )}
      </div>

      {/* Apply to Editor Action */}
      <div className="flex items-center justify-end pt-1">
        <Button
          onClick={handleApplyFix}
          variant="cyber"
          size="sm"
          disabled={applied}
        >
          {applied ? (
            <>
              <Check className="h-3.5 w-3.5 mr-1 text-emerald-400" />
              <span>Applied to Editor</span>
            </>
          ) : (
            <>
              <span>Apply Fix to File</span>
              <ArrowRight className="h-3.5 w-3.5 ml-1" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
