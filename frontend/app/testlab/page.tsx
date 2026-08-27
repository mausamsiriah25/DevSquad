'use client';

import React from 'react';
import Link from 'next/link';
import { FlaskConical, ArrowRight, CheckCircle } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { Button } from '@/components/ui/Button';

export default function TestLabPage() {
  const { state } = useWorkspace();

  return (
    <div className="h-full overflow-y-auto bg-[#080c14] p-6 lg:p-10 select-none">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-400">
              <FlaskConical className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-100 font-mono-code">
                Test Lab & Edge-Case Generator
              </h1>
              <p className="text-xs text-slate-400">
                Automated unit test synthesis, boundary condition fuzzing, and regression suites.
              </p>
            </div>
          </div>

          <Link href={`/workspace/${state.project.id}`}>
            <Button variant="cyber" size="sm">
              <span>Open in IDE</span>
              <ArrowRight className="h-3.5 w-3.5 ml-1" />
            </Button>
          </Link>
        </div>

        <div className="p-8 rounded-xl bg-[#0d131f] border border-slate-800 text-center space-y-4">
          <div className="inline-flex p-3 rounded-full bg-slate-900 border border-slate-800 text-emerald-400">
            <CheckCircle className="h-6 w-6" />
          </div>
          <h3 className="text-base font-semibold text-slate-200 font-mono-code">
            Test Engineer Specialist Standing By
          </h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
            Dispatch a Test task in the workspace to automatically generate Jest / PyTest test suites
            and boundary assertions.
          </p>
        </div>
      </div>
    </div>
  );
}
