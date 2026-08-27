'use client';

import React from 'react';
import { ShieldCheck, RefreshCw } from 'lucide-react';
import { VerificationResult } from '@/types/workspace';
import { VerificationBadge } from '@/components/squad/VerificationBadge';

export interface VerificationEvidencePanelProps {
  verification: VerificationResult;
}

export function VerificationEvidencePanel({ verification }: VerificationEvidencePanelProps) {
  return (
    <div className="p-4 rounded-xl bg-[#0d131f] border border-slate-800 space-y-3">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-slate-300 font-mono-code font-semibold text-xs">
          <ShieldCheck className="h-4 w-4 text-cyan-400 shrink-0" />
          <span>Objective Verification Evidence</span>
        </div>
        <VerificationBadge status={verification.status} />
      </div>

      {/* Evaluation Notes */}
      <div className="p-3 rounded-lg bg-[#070b12] border border-slate-800 text-xs font-mono-code text-slate-300 leading-relaxed">
        {verification.evaluationNotes}
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-mono-code">
        <div className="p-2 rounded bg-slate-900 border border-slate-800">
          <div className="text-[10px] text-slate-500">SANDBOX STATUS</div>
          <div className="font-semibold text-emerald-400 mt-0.5">
            {verification.testPassed ? 'CLEAN EXIT (0)' : 'FAILED'}
          </div>
        </div>

        <div className="p-2 rounded bg-slate-900 border border-slate-800">
          <div className="text-[10px] text-slate-500">RETRY CYCLES</div>
          <div className="font-semibold text-slate-200 mt-0.5 flex items-center gap-1">
            <RefreshCw className="h-3 w-3 text-cyan-400" />
            {verification.retryCount} / 2 retries
          </div>
        </div>

        <div className="p-2 rounded bg-slate-900 border border-slate-800 col-span-2 sm:col-span-1">
          <div className="text-[10px] text-slate-500">REGRESSIONS</div>
          <div className="font-semibold text-slate-200 mt-0.5">
            {verification.identifiedRegressions.length === 0 ? (
              <span className="text-emerald-400">NONE DETECTED</span>
            ) : (
              <span className="text-rose-400">{verification.identifiedRegressions.join(', ')}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
