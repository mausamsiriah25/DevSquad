'use client';

import React from 'react';
import Link from 'next/link';
import { GraduationCap, ArrowRight, BookOpen } from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { Button } from '@/components/ui/Button';

export default function LearnPage() {
  const { state } = useWorkspace();

  return (
    <div className="h-full overflow-y-auto bg-[#080c14] p-6 lg:p-10 select-none">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-amber-950/60 border border-amber-500/40 text-amber-400">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-100 font-mono-code">
                Learn Mode & Concept Studio
              </h1>
              <p className="text-xs text-slate-400">
                Socratic concept deconstruction, analogies, progressive hints, and quizzes.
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
          <div className="inline-flex p-3 rounded-full bg-slate-900 border border-slate-800 text-amber-400">
            <BookOpen className="h-6 w-6" />
          </div>
          <h3 className="text-base font-semibold text-slate-200 font-mono-code">
            Tutor Specialist Standing By
          </h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
            Select code in the workspace and ask the Tutor agent to break down algorithms or
            system architecture patterns.
          </p>
        </div>
      </div>
    </div>
  );
}
