'use client';

import React, { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { CommandPalette } from '@/components/workspace/CommandPalette';

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#080c14] text-slate-100 antialiased">
      {/* Global Command Palette */}
      <CommandPalette />

      {/* Primary Fixed Left Activity Bar */}
      <Sidebar />

      {/* Main Container */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header />
        <main className="flex-1 min-h-0 min-w-0 overflow-hidden relative">
          {children}
        </main>
      </div>
    </div>
  );
}
