import { AgentInfo } from '@/types/workspace';

export const SQUAD_AGENTS: AgentInfo[] = [
  {
    role: 'manager',
    name: 'Tech Lead',
    title: 'Manager Agent',
    description: 'Decomposes intent, delegates sub-tasks, and orchestrates the squad pipeline.',
    state: 'idle',
  },
  {
    role: 'debugger',
    name: 'Debugger',
    title: 'Bug & Root Cause Specialist',
    description: 'Diagnoses runtime exceptions, isolates faulty lines, and drafts minimal code patches.',
    state: 'idle',
  },
  {
    role: 'tutor',
    name: 'Tutor',
    title: 'Socratic Concept Explainer',
    description: 'Explains complex programming patterns, creates analogies, and generates practice questions.',
    state: 'idle',
  },
  {
    role: 'reviewer',
    name: 'Code Reviewer',
    title: 'Quality & Security Auditor',
    description: 'Evaluates architectural patterns, security vulnerabilities, performance, and style.',
    state: 'idle',
  },
  {
    role: 'tester',
    name: 'Test Engineer',
    title: 'Automated Test Generator',
    description: 'Synthesizes boundary unit tests, edge-case assertions, and fuzz test suites.',
    state: 'idle',
  },
  {
    role: 'verifier',
    name: 'Verifier',
    title: 'Adversarial Solution Validator',
    description: 'Critically audits proposed fixes and test runs to guarantee zero regressions.',
    state: 'idle',
  },
];
