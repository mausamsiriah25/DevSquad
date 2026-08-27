'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useWorkspace } from '@/context/WorkspaceContext';
import { EditorTabs } from './EditorTabs';
import { Code, Loader2 } from 'lucide-react';

// Dynamic import with SSR disabled to prevent Monaco window/document issues
const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="flex flex-col items-center justify-center h-full bg-[#0d131f] text-slate-400 gap-2 font-mono-code text-xs">
      <Loader2 className="h-6 w-6 animate-spin text-cyan-400" />
      <span>Loading DevSquad Editor Engine...</span>
    </div>
  ),
});

export function CodeEditor() {
  const { activeFile, updateFileContent } = useWorkspace();

  const handleEditorChange = (value: string | undefined) => {
    if (activeFile && value !== undefined) {
      updateFileContent(activeFile.id, value);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0d131f] overflow-hidden">
      {/* Editor Tab Bar */}
      <EditorTabs />

      {/* Main Editor Surface */}
      <div className="flex-1 relative overflow-hidden">
        {activeFile ? (
          <MonacoEditor
            height="100%"
            language={activeFile.language}
            value={activeFile.content}
            theme="vs-dark"
            onChange={handleEditorChange}
            options={{
              fontSize: 13,
              fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
              fontLigatures: true,
              minimap: { enabled: true, scale: 0.8 },
              scrollBeyondLastLine: false,
              automaticLayout: true,
              tabSize: 2,
              wordWrap: 'on',
              lineNumbers: 'on',
              renderLineHighlight: 'all',
              cursorBlinking: 'smooth',
              cursorSmoothCaretAnimation: 'on',
              smoothScrolling: true,
              padding: { top: 12, bottom: 12 },
            }}
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 gap-3 p-6 text-center select-none">
            <div className="h-12 w-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-600">
              <Code className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-300">Select a file to begin editing</p>
              <p className="text-xs text-slate-500 mt-1">
                Choose a file from the explorer on the left or press{' '}
                <kbd className="px-1.5 py-0.5 text-[10px] font-mono-code bg-slate-800 rounded border border-slate-700 text-slate-400">
                  Ctrl+P
                </kbd>{' '}
                to search.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
