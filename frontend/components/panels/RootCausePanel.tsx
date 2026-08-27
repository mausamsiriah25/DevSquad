'use client';

import React from 'react';
import { AlertCircle } from 'lucide-react';
import { DebuggerResult } from '@/types/workspace';
import { Badge } from '@/components/ui/Badge';

export interface RootCausePanelProps {
  result: DebuggerResult;
}

export function RootCausePanel({ result }: RootCausePanelProps) {
  return (
    <div className="p-4 rounded-xl bg-[#0d131f] border border-rose-500/30 space-y-3 shadow-[0_0_15px_rgba(244,63,94,0.1)]">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-rose-400 font-mono-code font-semibold text-xs">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>Root Cause Diagnosis</span>
        </div>
        {result.affectedLines && result.affectedLines.length > 0 && (
          <Badge variant="rose" size="sm">
            Line {result.affectedLines.join(', ')}
          </Badge>
        )}
      </div>

      {/* Root Cause Message */}
      <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 text-xs font-mono-code text-slate-200 leading-relaxed">
        {result.rootCause}
      </div>

      {/* Explanation */}
      <div className="text-xs text-slate-400 leading-relaxed">
        <span className="font-semibold text-slate-300 font-mono-code">Analysis: </span>
        {result.explanation}
      </div>
    </div>
  );
}
