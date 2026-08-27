'use client';

import React, { useState } from 'react';
import {
  Folder,
  FolderOpen,
  FileCode,
  FileText,
  FileJson,
  FileQuestion,
  ChevronRight,
  ChevronDown,
  FolderTree,
} from 'lucide-react';
import { useWorkspace } from '@/context/WorkspaceContext';
import { ProjectFile } from '@/types/workspace';
import { cn } from '@/lib/utils';

export function FileExplorer() {
  const { state, selectFile } = useWorkspace();
  const [collapsedFolders, setCollapsedFolders] = useState<Record<string, boolean>>({});

  const toggleFolder = (folderName: string) => {
    setCollapsedFolders((prev) => ({
      ...prev,
      [folderName]: !prev[folderName],
    }));
  };

  const getFileIcon = (file: ProjectFile) => {
    const ext = file.name.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'ts':
      case 'tsx':
      case 'js':
      case 'jsx':
        return <FileCode className="h-4 w-4 text-cyan-400 shrink-0" />;
      case 'py':
        return <FileCode className="h-4 w-4 text-amber-400 shrink-0" />;
      case 'json':
        return <FileJson className="h-4 w-4 text-yellow-400 shrink-0" />;
      case 'md':
        return <FileText className="h-4 w-4 text-blue-400 shrink-0" />;
      case 'css':
        return <FileCode className="h-4 w-4 text-rose-400 shrink-0" />;
      default:
        return <FileQuestion className="h-4 w-4 text-slate-400 shrink-0" />;
    }
  };

  // Group files into pseudo-folder hierarchy for display
  const folderGroups: Record<string, ProjectFile[]> = {};
  const rootFiles: ProjectFile[] = [];

  state.files.forEach((file) => {
    const parts = file.path.split('/');
    if (parts.length > 1) {
      const folder = parts[0];
      if (!folderGroups[folder]) {
        folderGroups[folder] = [];
      }
      folderGroups[folder].push(file);
    } else {
      rootFiles.push(file);
    }
  });

  return (
    <div className="flex flex-col h-full bg-[#0a0f1d] border-r border-slate-800/80 select-none text-xs">
      {/* Header */}
      <div className="h-9 px-3 flex items-center justify-between border-b border-slate-800/80 text-slate-400 font-mono-code uppercase tracking-wider text-[11px]">
        <div className="flex items-center gap-1.5 font-semibold text-slate-300">
          <FolderTree className="h-3.5 w-3.5 text-cyan-400" />
          <span>Explorer</span>
        </div>
        <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.2 rounded font-mono">
          {state.files.length} files
        </span>
      </div>

      {/* Tree Content */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {state.files.length === 0 ? (
          <div className="p-4 text-center text-slate-500 italic text-xs">
            No files in this project.
          </div>
        ) : (
          <>
            {/* Folder Groups */}
            {Object.entries(folderGroups).map(([folderName, files]) => {
              const isCollapsed = collapsedFolders[folderName];
              return (
                <div key={folderName} className="space-y-0.5">
                  {/* Folder Item */}
                  <button
                    onClick={() => toggleFolder(folderName)}
                    className="w-full flex items-center gap-1.5 px-2 py-1 rounded hover:bg-slate-800/60 text-slate-300 transition-colors text-left"
                  >
                    {isCollapsed ? (
                      <ChevronRight className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                    )}
                    {isCollapsed ? (
                      <Folder className="h-4 w-4 text-cyan-500/80 shrink-0" />
                    ) : (
                      <FolderOpen className="h-4 w-4 text-cyan-400 shrink-0" />
                    )}
                    <span className="font-mono-code text-slate-200 font-medium truncate">
                      {folderName}
                    </span>
                  </button>

                  {/* Folder Children */}
                  {!isCollapsed && (
                    <div className="pl-4 space-y-0.5 border-l border-slate-800/60 ml-3">
                      {files.map((file) => {
                        const isSelected = file.id === state.activeFileId;
                        return (
                          <button
                            key={file.id}
                            onClick={() => selectFile(file.id)}
                            className={cn(
                              'w-full flex items-center gap-2 px-2 py-1 rounded transition-colors text-left font-mono-code',
                              isSelected
                                ? 'bg-cyan-950/70 text-cyan-300 border border-cyan-500/30 shadow-[0_0_8px_rgba(0,240,255,0.1)]'
                                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                            )}
                          >
                            {getFileIcon(file)}
                            <span className="truncate">{file.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Root Files */}
            {rootFiles.map((file) => {
              const isSelected = file.id === state.activeFileId;
              return (
                <button
                  key={file.id}
                  onClick={() => selectFile(file.id)}
                  className={cn(
                    'w-full flex items-center gap-2 px-2 py-1 rounded transition-colors text-left font-mono-code',
                    isSelected
                      ? 'bg-cyan-950/70 text-cyan-300 border border-cyan-500/30 shadow-[0_0_8px_rgba(0,240,255,0.1)]'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                  )}
                >
                  {getFileIcon(file)}
                  <span className="truncate">{file.name}</span>
                </button>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}
