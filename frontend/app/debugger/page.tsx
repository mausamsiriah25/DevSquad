'use client';

import React from 'react';
import Link from 'next/link';
import { Bug, ArrowRight, Sparkles } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { Button } from '@/components/ui/Button';

export default function DebuggerPage() {
  const { state } = useWorkspace();

  return (
    <div className="h-full overflow-y-auto bg-[#080c14] p-6 lg:p-10 select-none">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-400">
              <Bug className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-100 font-mono-code">
                Dedicated Debugger Suite
              </h1>
              <p className="text-xs text-slate-400">
                Surgical root-cause diagnosis, stack-trace isolation, and minimal diff generator.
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
          <div className="inline-flex p-3 rounded-full bg-slate-900 border border-slate-800 text-rose-400">
            <Sparkles className="h-6 w-6" />
          </div>
          <h3 className="text-base font-semibold text-slate-200 font-mono-code">
            Debugger Pipeline Ready
          </h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
            The Debugger specialist is wired into the engineering workspace. You can switch to
            Debug Mode directly in the workspace task bar to diagnose errors in your code.
          </p>
          <div className="pt-2">
            <Link href={`/workspace/${state.project.id}`}>
              <Button variant="secondary" size="sm">
                Switch to Workspace
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
