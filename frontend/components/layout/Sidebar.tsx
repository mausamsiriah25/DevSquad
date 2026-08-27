'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Code2,
  Bug,
  GraduationCap,
  FileCheck2,
  FlaskConical,
  Terminal,
  Users,
  FolderTree,
  Command,
} from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { cn } from '@/lib/utils';

export function Sidebar() {
  const pathname = usePathname();
  const {
    state,
    toggleExplorer,
    toggleSquadPanel,
    toggleTerminal,
    toggleCommandPalette,
  } = useWorkspace();

  const navItems = [
    {
      name: 'Workspace',
      href: `/workspace/${state.project.id}`,
      icon: Code2,
      active: pathname.startsWith('/workspace'),
    },
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      active: pathname === '/dashboard',
    },
    {
      name: 'Debugger',
      href: '/debugger',
      icon: Bug,
      active: pathname === '/debugger',
    },
    {
      name: 'Learn Mode',
      href: '/learn',
      icon: GraduationCap,
      active: pathname === '/learn',
    },
    {
      name: 'Code Review',
      href: '/review',
      icon: FileCheck2,
      active: pathname === '/review',
    },
    {
      name: 'Test Lab',
      href: '/testlab',
      icon: FlaskConical,
      active: pathname === '/testlab',
    },
  ];

  return (
    <aside className="w-14 shrink-0 bg-[#090d16] border-r border-slate-800/80 flex flex-col justify-between items-center py-3 z-30 select-none">
      {/* Top Logo & Main Navigation */}
      <div className="flex flex-col items-center gap-4 w-full">
        {/* Brand Hexagon Icon */}
        <Link
          href={`/workspace/${state.project.id}`}
          className="h-9 w-9 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-500/50 flex items-center justify-center text-cyan-400 font-mono-code font-bold text-base shadow-[0_0_12px_rgba(0,240,255,0.2)] hover:scale-105 transition-transform"
          title="DevSquad Workspace"
        >
          DS
        </Link>

        <div className="w-8 h-[1px] bg-slate-800 my-1" />

        {/* Core Navigation Items */}
        <nav className="flex flex-col items-center gap-1.5 w-full px-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'relative group h-9 w-9 flex items-center justify-center rounded-lg transition-all',
                  item.active
                    ? 'bg-cyan-950/60 text-cyan-400 border border-cyan-500/40 shadow-[0_0_10px_rgba(0,240,255,0.15)]'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                )}
                title={item.name}
              >
                <Icon className="h-4 w-4" />
                {item.active && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 bg-cyan-400 rounded-r shadow-[0_0_6px_#00f0ff]" />
                )}
                
                {/* Hover Tooltip */}
                <span className="absolute left-12 ml-1 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-xs font-medium text-slate-200 opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap shadow-lg">
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Panel Toggles & Command Palette */}
      <div className="flex flex-col items-center gap-1.5 w-full px-1.5">
        <div className="w-8 h-[1px] bg-slate-800 my-1" />

        {/* Command Palette Trigger */}
        <button
          onClick={() => toggleCommandPalette(true)}
          className="relative group h-9 w-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-800/60 transition-all"
          title="Command Palette (Ctrl+P / Cmd+K)"
        >
          <Command className="h-4 w-4" />
          <span className="absolute left-12 ml-1 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-xs font-medium text-slate-200 opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap shadow-lg">
            Command Palette (Ctrl+P)
          </span>
        </button>

        {/* Toggle Explorer */}
        <button
          onClick={toggleExplorer}
          className={cn(
            'relative group h-9 w-9 flex items-center justify-center rounded-lg transition-all',
            state.isExplorerOpen
              ? 'text-cyan-400 bg-slate-800/50'
              : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/40'
          )}
          title="Toggle File Explorer"
        >
          <FolderTree className="h-4 w-4" />
          <span className="absolute left-12 ml-1 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-xs font-medium text-slate-200 opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap shadow-lg">
            File Explorer
          </span>
        </button>

        {/* Toggle Terminal */}
        <button
          onClick={toggleTerminal}
          className={cn(
            'relative group h-9 w-9 flex items-center justify-center rounded-lg transition-all',
            state.isTerminalOpen
              ? 'text-emerald-400 bg-slate-800/50'
              : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/40'
          )}
          title="Toggle Terminal"
        >
          <Terminal className="h-4 w-4" />
          <span className="absolute left-12 ml-1 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-xs font-medium text-slate-200 opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap shadow-lg">
            Terminal Panel
          </span>
        </button>

        {/* Toggle Squad Panel */}
        <button
          onClick={toggleSquadPanel}
          className={cn(
            'relative group h-9 w-9 flex items-center justify-center rounded-lg transition-all',
            state.isSquadPanelOpen
              ? 'text-cyan-400 bg-slate-800/50'
              : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/40'
          )}
          title="Toggle Agent Squad Panel"
        >
          <Users className="h-4 w-4" />
          <span className="absolute left-12 ml-1 px-2 py-1 rounded bg-slate-900 border border-slate-700 text-xs font-medium text-slate-200 opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50 whitespace-nowrap shadow-lg">
            Agent Command Center
          </span>
        </button>

        {/* Status Indicator Dot */}
        <div className="mt-2 flex flex-col items-center" title="DevSquad System Ready">
          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_6px_#10b981]" />
        </div>
      </div>
    </aside>
  );
}
