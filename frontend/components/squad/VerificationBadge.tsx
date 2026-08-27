'use client';

import React from 'react';
import { ShieldCheck, ShieldAlert, ShieldX, Shield } from 'lucide-react';
import { VerificationStatus } from '@/types/workspace';
import { cn } from '@/lib/utils';

export interface VerificationBadgeProps {
  status: VerificationStatus;
  className?: string;
}

export function VerificationBadge({ status, className }: VerificationBadgeProps) {
  const configs = {
    VERIFIED: {
      label: 'SOLUTION VERIFIED',
      icon: ShieldCheck,
      classes:
        'bg-emerald-950/80 text-emerald-300 border-emerald-500/50 shadow-[0_0_12px_rgba(16,185,129,0.25)]',
    },
    WARNING: {
      label: 'PARTIAL VERIFICATION',
      icon: ShieldAlert,
      classes:
        'bg-amber-950/80 text-amber-300 border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.25)]',
    },
    FAILED: {
      label: 'VERIFICATION FAILED',
      icon: ShieldX,
      classes:
        'bg-rose-950/80 text-rose-300 border-rose-500/50 shadow-[0_0_12px_rgba(244,63,94,0.25)]',
    },
    NOT_VERIFIED: {
      label: 'AWAITING VERIFICATION',
      icon: Shield,
      classes: 'bg-slate-900/80 text-slate-400 border-slate-800',
    },
  };

  const config = configs[status] || configs.NOT_VERIFIED;
  const Icon = config.icon;

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-mono-code text-xs font-semibold select-none',
        config.classes,
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span>{config.label}</span>
    </div>
  );
}
