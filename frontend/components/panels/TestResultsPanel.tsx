'use client';

import React from 'react';
import { FlaskConical, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { TestResult } from '@/types/workspace';
import { Badge } from '@/components/ui/Badge';

export interface TestResultsPanelProps {
  testResult: TestResult;
}

export function TestResultsPanel({ testResult }: TestResultsPanelProps) {
  return (
    <div className="p-4 rounded-xl bg-[#0d131f] border border-emerald-500/30 space-y-3 shadow-[0_0_15px_rgba(16,185,129,0.08)]">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-emerald-400 font-mono-code font-semibold text-xs">
          <FlaskConical className="h-4 w-4 shrink-0" />
          <span>Automated Unit Test Results</span>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="emerald" size="sm">
            {testResult.passCount} PASSED
          </Badge>
          {testResult.failCount > 0 && (
            <Badge variant="rose" size="sm">
              {testResult.failCount} FAILED
            </Badge>
          )}
        </div>
      </div>

      {/* Test Cases List */}
      <div className="space-y-1.5 font-mono-code text-xs">
        {testResult.testCases.map((tc, idx) => (
          <div
            key={idx}
            className="p-2.5 rounded-lg bg-slate-900/90 border border-slate-800 flex items-start justify-between gap-2"
          >
            <div className="flex items-start gap-2">
              {tc.status === 'passed' ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
              )}
              <div>
                <div className="font-semibold text-slate-200">{tc.name}</div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Input: <span className="text-slate-300">{tc.input}</span> | Expected: <span className="text-emerald-400">{tc.expected}</span>
                </div>
              </div>
            </div>

            {tc.executionTimeMs !== undefined && tc.executionTimeMs > 0 && (
              <span className="text-[10px] text-slate-500 flex items-center gap-1 shrink-0">
                <Clock className="h-3 w-3" />
                {tc.executionTimeMs}ms
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
