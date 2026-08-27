'use client';

import React, { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'ghost' | 'secondary' | 'cyan' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
  tooltip?: string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      className,
      variant = 'ghost',
      size = 'md',
      active = false,
      tooltip,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'inline-flex items-center justify-center rounded-md transition-all duration-150 focus:outline-none focus:ring-1 focus:ring-slate-600 disabled:opacity-40 disabled:cursor-not-allowed';

    const variants = {
      ghost:
        'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 active:bg-slate-800',
      secondary:
        'bg-slate-850 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-750',
      cyan:
        'text-cyan-400 hover:text-cyan-300 hover:bg-cyan-950/40 border border-cyan-500/30',
      danger:
        'text-rose-400 hover:text-rose-300 hover:bg-rose-950/40',
    };

    const activeStyles = {
      ghost: 'bg-slate-800 text-cyan-400 font-semibold',
      secondary: 'bg-cyan-950/60 border-cyan-500/50 text-cyan-300',
      cyan: 'bg-cyan-500/20 text-cyan-300 border-cyan-400',
      danger: 'bg-rose-500/20 text-rose-300 border-rose-500',
    };

    const sizes = {
      sm: 'h-7 w-7 p-1 text-xs',
      md: 'h-8 w-8 p-1.5 text-sm',
      lg: 'h-9 w-9 p-2 text-base',
    };

    return (
      <button
        ref={ref}
        title={tooltip}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          active && activeStyles[variant],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';
