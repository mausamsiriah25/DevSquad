export type SupportedLanguage =
  | 'typescript'
  | 'javascript'
  | 'python'
  | 'cpp'
  | 'json'
  | 'markdown'
  | 'html'
  | 'css'
  | 'plaintext';

export type TaskMode = 'debug' | 'learn' | 'review' | 'test' | 'general';

export type AgentRole =
  | 'manager'
  | 'debugger'
  | 'tutor'
  | 'reviewer'
  | 'tester'
  | 'verifier';

export type AgentState =
  | 'idle'
  | 'pending'
  | 'thinking'
  | 'working'
  | 'waiting'
  | 'completed'
  | 'verified'
  | 'failed';

export type VerificationStatus =
  | 'VERIFIED'
  | 'WARNING'
  | 'FAILED'
  | 'NOT_VERIFIED';

export interface ProjectFile {
  id: string;
  name: string;
  path: string;
  language: SupportedLanguage;
  content: string;
  isFolder?: boolean;
  isOpen?: boolean;
  children?: ProjectFile[];
  parentId?: string | null;
}

export interface OpenFile {
  id: string;
  fileId: string;
  name: string;
  path: string;
  language: SupportedLanguage;
  isDirty?: boolean;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  defaultLanguage: SupportedLanguage;
  files: ProjectFile[];
  createdAt: string;
  updatedAt: string;
}

export interface TerminalLogEntry {
  id: string;
  type: 'stdout' | 'stderr' | 'system' | 'info';
  text: string;
  timestamp: string;
}

export interface AgentTelemetryEvent {
  id: string;
  role: AgentRole;
  state: AgentState;
  timestamp: string;
  summary: string;
  durationMs?: number;
}

export interface AgentInfo {
  role: AgentRole;
  name: string;
  title: string;
  description: string;
  state: AgentState;
  currentStep?: string;
}

export interface SubmitTaskPayload {
  projectId: string;
  mode: TaskMode;
  prompt: string;
  activeFile?: string;
  code?: string;
  errorMessage?: string;
}

export interface DebuggerResult {
  rootCause: string;
  affectedLines: number[];
  explanation: string;
  fixedCode: string;
  diff: string;
}

export interface TestCaseItem {
  name: string;
  input: string;
  expected: string;
  actual?: string;
  status: 'passed' | 'failed';
  executionTimeMs?: number;
}

export interface TestResult {
  generatedTests: string;
  testFramework: string;
  passCount: number;
  failCount: number;
  testCases: TestCaseItem[];
}

export interface VerificationResult {
  status: VerificationStatus;
  evaluationNotes: string;
  testPassed: boolean;
  retryCount: number;
  identifiedRegressions: string[];
}

export interface DevSquadResponse {
  taskId: string;
  status: 'success' | 'partial' | 'error';
  mode: TaskMode;
  debuggerResult?: DebuggerResult;
  testResult?: TestResult;
  verificationResult: VerificationResult;
  error?: {
    code: string;
    message: string;
  };
}

export interface CurrentTaskState {
  id?: string;
  mode: TaskMode;
  prompt: string;
  status: 'idle' | 'submitting' | 'orchestrating' | 'verifying' | 'completed' | 'error';
  activeAgentId?: AgentRole | null;
  agentStates: Record<AgentRole, AgentState>;
  timeline: AgentTelemetryEvent[];
  verification: VerificationStatus;
  result?: DevSquadResponse | null;
  error?: string | null;
}

export interface WorkspaceState {
  project: Project;
  files: ProjectFile[];
  activeFileId: string | null;
  openTabs: OpenFile[];
  selectedLanguage: SupportedLanguage;
  currentTask: CurrentTaskState;
  terminalLogs: TerminalLogEntry[];
  isExplorerOpen: boolean;
  isSquadPanelOpen: boolean;
  isTerminalOpen: boolean;
  isCommandPaletteOpen: boolean;
  activeResultTab?: 'editor' | 'results';
}

export type WorkspaceAction =
  | { type: 'SELECT_FILE'; payload: { fileId: string } }
  | { type: 'CLOSE_TAB'; payload: { fileId: string } }
  | { type: 'UPDATE_FILE_CONTENT'; payload: { fileId: string; content: string } }
  | { type: 'SET_TASK_MODE'; payload: { mode: TaskMode } }
  | { type: 'SET_TASK_PROMPT'; payload: { prompt: string } }
  | { type: 'SUBMIT_TASK_START'; payload: SubmitTaskPayload }
  | { type: 'SUBMIT_TASK_SUCCESS'; payload: DevSquadResponse }
  | { type: 'SUBMIT_TASK_ERROR'; payload: { message: string } }
  | { type: 'ADD_TERMINAL_LOG'; payload: Omit<TerminalLogEntry, 'id' | 'timestamp'> & { timestamp?: string } }
  | { type: 'CLEAR_TERMINAL' }
  | { type: 'TOGGLE_EXPLORER' }
  | { type: 'TOGGLE_SQUAD_PANEL' }
  | { type: 'TOGGLE_TERMINAL' }
  | { type: 'TOGGLE_COMMAND_PALETTE'; payload?: boolean }
  | { type: 'SET_ACTIVE_RESULT_TAB'; payload: 'editor' | 'results' }
  | { type: 'SET_AGENT_STATE'; payload: { role: AgentRole; state: AgentState } }
  | { type: 'SET_VERIFICATION_STATUS'; payload: { status: VerificationStatus } }
  | { type: 'RESET_WORKSPACE'; payload: { project: Project } };
