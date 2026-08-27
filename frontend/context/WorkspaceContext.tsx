'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import {
  WorkspaceState,
  WorkspaceAction,
  ProjectFile,
  OpenFile,
  TaskMode,
  SubmitTaskPayload,
  AgentRole,
  AgentState,
  VerificationStatus,
  TerminalLogEntry,
  DevSquadResponse,
} from '@/types/workspace';
import { SAMPLE_PROJECT } from '@/lib/mock/sampleProject';
import { formatTimestamp } from '@/lib/utils';

const initialAgentStates: Record<AgentRole, AgentState> = {
  manager: 'idle',
  debugger: 'idle',
  tutor: 'idle',
  reviewer: 'idle',
  tester: 'idle',
  verifier: 'idle',
};

const initialFile = SAMPLE_PROJECT.files[0];

const initialOpenTabs: OpenFile[] = initialFile
  ? [
      {
        id: `tab-${initialFile.id}`,
        fileId: initialFile.id,
        name: initialFile.name,
        path: initialFile.path,
        language: initialFile.language,
        isDirty: false,
      },
    ]
  : [];

const initialTerminalLogs: TerminalLogEntry[] = [
  {
    id: 'log-1',
    type: 'system',
    text: '[DevSquad] Engineering Workspace v1.0.0 initialized.',
    timestamp: '10:00:00',
  },
  {
    id: 'log-2',
    type: 'info',
    text: `[Project] Loaded project: "${SAMPLE_PROJECT.name}" with ${SAMPLE_PROJECT.files.length} workspace files.`,
    timestamp: '10:00:00',
  },
  {
    id: 'log-3',
    type: 'stdout',
    text: '[Status] Ready for developer instructions. Select a file or enter a task in the command bar.',
    timestamp: '10:00:00',
  },
];

const initialState: WorkspaceState = {
  project: SAMPLE_PROJECT,
  files: SAMPLE_PROJECT.files,
  activeFileId: initialFile ? initialFile.id : null,
  openTabs: initialOpenTabs,
  selectedLanguage: initialFile ? initialFile.language : 'typescript',
  currentTask: {
    mode: 'debug',
    prompt: '',
    status: 'idle',
    activeAgentId: null,
    agentStates: initialAgentStates,
    timeline: [],
    verification: 'NOT_VERIFIED',
    result: null,
    error: null,
  },
  terminalLogs: initialTerminalLogs,
  isExplorerOpen: true,
  isSquadPanelOpen: true,
  isTerminalOpen: true,
  isCommandPaletteOpen: false,
  activeResultTab: 'editor',
};

function workspaceReducer(state: WorkspaceState, action: WorkspaceAction): WorkspaceState {
  switch (action.type) {
    case 'SELECT_FILE': {
      const { fileId } = action.payload;
      const file = state.files.find((f) => f.id === fileId);
      if (!file) return state;

      const existingTab = state.openTabs.find((t) => t.fileId === fileId);
      const updatedTabs = [...state.openTabs];

      if (!existingTab) {
        updatedTabs.push({
          id: `tab-${file.id}`,
          fileId: file.id,
          name: file.name,
          path: file.path,
          language: file.language,
          isDirty: false,
        });
      }

      return {
        ...state,
        activeFileId: file.id,
        openTabs: updatedTabs,
        selectedLanguage: file.language,
        activeResultTab: 'editor',
      };
    }

    case 'CLOSE_TAB': {
      const { fileId } = action.payload;
      const updatedTabs = state.openTabs.filter((t) => t.fileId !== fileId);

      let newActiveId = state.activeFileId;
      if (state.activeFileId === fileId) {
        if (updatedTabs.length > 0) {
          newActiveId = updatedTabs[updatedTabs.length - 1].fileId;
        } else {
          newActiveId = null;
        }
      }

      const activeFile = state.files.find((f) => f.id === newActiveId);

      return {
        ...state,
        openTabs: updatedTabs,
        activeFileId: newActiveId,
        selectedLanguage: activeFile ? activeFile.language : 'plaintext',
      };
    }

    case 'UPDATE_FILE_CONTENT': {
      const { fileId, content } = action.payload;
      const updatedFiles = state.files.map((f) =>
        f.id === fileId ? { ...f, content } : f
      );

      const updatedTabs = state.openTabs.map((t) =>
        t.fileId === fileId ? { ...t, isDirty: true } : t
      );

      return {
        ...state,
        files: updatedFiles,
        openTabs: updatedTabs,
      };
    }

    case 'SET_TASK_MODE': {
      return {
        ...state,
        currentTask: {
          ...state.currentTask,
          mode: action.payload.mode,
        },
      };
    }

    case 'SET_TASK_PROMPT': {
      return {
        ...state,
        currentTask: {
          ...state.currentTask,
          prompt: action.payload.prompt,
        },
      };
    }

    case 'SUBMIT_TASK_START': {
      const { payload } = action;
      const timestamp = formatTimestamp();

      const newLog: TerminalLogEntry = {
        id: `log-${Date.now()}`,
        type: 'info',
        text: `[Task Submitted] Mode: ${payload.mode.toUpperCase()} | Dispatching to Orchestrator...`,
        timestamp,
      };

      return {
        ...state,
        currentTask: {
          ...state.currentTask,
          prompt: payload.prompt,
          mode: payload.mode,
          status: 'submitting',
          error: null,
        },
        terminalLogs: [...state.terminalLogs, newLog],
      };
    }

    case 'SUBMIT_TASK_SUCCESS': {
      const response = action.payload;
      const timestamp = formatTimestamp();

      const successLogs: TerminalLogEntry[] = [
        {
          id: `log-${Date.now()}-1`,
          type: 'system',
          text: `[Orchestrator] Completed task ${response.taskId}. Verification: ${response.verificationResult.status}`,
          timestamp,
        },
      ];

      if (response.debuggerResult) {
        successLogs.push({
          id: `log-${Date.now()}-2`,
          type: 'info',
          text: `[Debugger] Diagnosis: ${response.debuggerResult.rootCause}`,
          timestamp,
        });
      }

      if (response.testResult) {
        successLogs.push({
          id: `log-${Date.now()}-3`,
          type: 'stdout',
          text: `[Tester] Executed ${response.testResult.passCount} tests. All assertions passed: ${response.verificationResult.testPassed ? 'YES' : 'NO'}`,
          timestamp,
        });
      }

      return {
        ...state,
        currentTask: {
          ...state.currentTask,
          status: 'completed',
          result: response,
          verification: response.verificationResult.status,
          agentStates: {
            manager: 'completed',
            debugger: 'completed',
            tutor: 'idle',
            reviewer: 'idle',
            tester: 'completed',
            verifier: response.verificationResult.status === 'VERIFIED' ? 'verified' : 'completed',
          },
        },
        terminalLogs: [...state.terminalLogs, ...successLogs],
        activeResultTab: 'results',
      };
    }

    case 'SUBMIT_TASK_ERROR': {
      const timestamp = formatTimestamp();
      const errorLog: TerminalLogEntry = {
        id: `log-${Date.now()}`,
        type: 'stderr',
        text: `[Error] Task failed: ${action.payload.message}`,
        timestamp,
      };

      return {
        ...state,
        currentTask: {
          ...state.currentTask,
          status: 'error',
          error: action.payload.message,
        },
        terminalLogs: [...state.terminalLogs, errorLog],
      };
    }

    case 'ADD_TERMINAL_LOG': {
      const newEntry: TerminalLogEntry = {
        id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        type: action.payload.type,
        text: action.payload.text,
        timestamp: action.payload.timestamp || formatTimestamp(),
      };
      return {
        ...state,
        terminalLogs: [...state.terminalLogs, newEntry],
      };
    }

    case 'CLEAR_TERMINAL': {
      return {
        ...state,
        terminalLogs: [],
      };
    }

    case 'TOGGLE_EXPLORER': {
      return {
        ...state,
        isExplorerOpen: !state.isExplorerOpen,
      };
    }

    case 'TOGGLE_SQUAD_PANEL': {
      return {
        ...state,
        isSquadPanelOpen: !state.isSquadPanelOpen,
      };
    }

    case 'TOGGLE_TERMINAL': {
      return {
        ...state,
        isTerminalOpen: !state.isTerminalOpen,
      };
    }

    case 'TOGGLE_COMMAND_PALETTE': {
      return {
        ...state,
        isCommandPaletteOpen:
          action.payload !== undefined ? action.payload : !state.isCommandPaletteOpen,
      };
    }

    case 'SET_ACTIVE_RESULT_TAB': {
      return {
        ...state,
        activeResultTab: action.payload,
      };
    }

    case 'SET_AGENT_STATE': {
      const { role, state: agentState } = action.payload;
      return {
        ...state,
        currentTask: {
          ...state.currentTask,
          agentStates: {
            ...state.currentTask.agentStates,
            [role]: agentState,
          },
        },
      };
    }

    case 'SET_VERIFICATION_STATUS': {
      return {
        ...state,
        currentTask: {
          ...state.currentTask,
          verification: action.payload.status,
        },
      };
    }

    case 'RESET_WORKSPACE': {
      const { project } = action.payload;
      const firstFile = project.files[0];
      return {
        ...initialState,
        project,
        files: project.files,
        activeFileId: firstFile ? firstFile.id : null,
        openTabs: firstFile
          ? [
              {
                id: `tab-${firstFile.id}`,
                fileId: firstFile.id,
                name: firstFile.name,
                path: firstFile.path,
                language: firstFile.language,
                isDirty: false,
              },
            ]
          : [],
        selectedLanguage: firstFile ? firstFile.language : 'typescript',
      };
    }

    default:
      return state;
  }
}

interface WorkspaceContextType {
  state: WorkspaceState;
  dispatch: React.Dispatch<WorkspaceAction>;
  activeFile: ProjectFile | null;
  selectFile: (fileId: string) => void;
  closeTab: (fileId: string) => void;
  updateFileContent: (fileId: string, content: string) => void;
  setTaskMode: (mode: TaskMode) => void;
  setTaskPrompt: (prompt: string) => void;
  submitTask: (payload: SubmitTaskPayload) => Promise<void>;
  addTerminalLog: (entry: Omit<TerminalLogEntry, 'id' | 'timestamp'> & { timestamp?: string }) => void;
  clearTerminal: () => void;
  toggleExplorer: () => void;
  toggleSquadPanel: () => void;
  toggleTerminal: () => void;
  toggleCommandPalette: (open?: boolean) => void;
  setActiveResultTab: (tab: 'editor' | 'results') => void;
  setAgentState: (role: AgentRole, state: AgentState) => void;
  setVerificationStatus: (status: VerificationStatus) => void;
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(workspaceReducer, initialState);

  const activeFile = state.files.find((f) => f.id === state.activeFileId) || null;

  const selectFile = (fileId: string) => {
    dispatch({ type: 'SELECT_FILE', payload: { fileId } });
  };

  const closeTab = (fileId: string) => {
    dispatch({ type: 'CLOSE_TAB', payload: { fileId } });
  };

  const updateFileContent = (fileId: string, content: string) => {
    dispatch({ type: 'UPDATE_FILE_CONTENT', payload: { fileId, content } });
  };

  const setTaskMode = (mode: TaskMode) => {
    dispatch({ type: 'SET_TASK_MODE', payload: { mode } });
  };

  const setTaskPrompt = (prompt: string) => {
    dispatch({ type: 'SET_TASK_PROMPT', payload: { prompt } });
  };

  const submitTask = async (payload: SubmitTaskPayload) => {
    dispatch({ type: 'SUBMIT_TASK_START', payload });

    try {
      const res = await fetch('/api/agent/orchestrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId: payload.projectId,
          mode: payload.mode,
          language: state.selectedLanguage,
          code: payload.code || activeFile?.content || '',
          errorMessage: payload.errorMessage || '',
          userQuestion: payload.prompt,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        const msg = errorData?.error?.message || `Orchestrator failed with HTTP ${res.status}`;
        dispatch({ type: 'SUBMIT_TASK_ERROR', payload: { message: msg } });
        return;
      }

      const data: DevSquadResponse = await res.json();
      dispatch({ type: 'SUBMIT_TASK_SUCCESS', payload: data });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Network failure calling orchestrator.';
      dispatch({ type: 'SUBMIT_TASK_ERROR', payload: { message: msg } });
    }
  };

  const addTerminalLog = (entry: Omit<TerminalLogEntry, 'id' | 'timestamp'> & { timestamp?: string }) => {
    dispatch({ type: 'ADD_TERMINAL_LOG', payload: entry });
  };

  const clearTerminal = () => {
    dispatch({ type: 'CLEAR_TERMINAL' });
  };

  const toggleExplorer = () => {
    dispatch({ type: 'TOGGLE_EXPLORER' });
  };

  const toggleSquadPanel = () => {
    dispatch({ type: 'TOGGLE_SQUAD_PANEL' });
  };

  const toggleTerminal = () => {
    dispatch({ type: 'TOGGLE_TERMINAL' });
  };

  const toggleCommandPalette = (open?: boolean) => {
    dispatch({ type: 'TOGGLE_COMMAND_PALETTE', payload: open });
  };

  const setActiveResultTab = (tab: 'editor' | 'results') => {
    dispatch({ type: 'SET_ACTIVE_RESULT_TAB', payload: tab });
  };

  const setAgentState = (role: AgentRole, state: AgentState) => {
    dispatch({ type: 'SET_AGENT_STATE', payload: { role, state } });
  };

  const setVerificationStatus = (status: VerificationStatus) => {
    dispatch({ type: 'SET_VERIFICATION_STATUS', payload: { status } });
  };

  return (
    <WorkspaceContext.Provider
      value={{
        state,
        dispatch,
        activeFile,
        selectFile,
        closeTab,
        updateFileContent,
        setTaskMode,
        setTaskPrompt,
        submitTask,
        addTerminalLog,
        clearTerminal,
        toggleExplorer,
        toggleSquadPanel,
        toggleTerminal,
        toggleCommandPalette,
        setActiveResultTab,
        setAgentState,
        setVerificationStatus,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace(): WorkspaceContextType {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
}
