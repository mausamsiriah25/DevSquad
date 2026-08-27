import { Project } from '@/types/workspace';

export const SAMPLE_PROJECT: Project = {
  id: 'sample-project',
  name: 'DevSquad Core Engine',
  description: 'Multi-Agent Autonomous Engineering Workspace Engine Demo',
  defaultLanguage: 'python',
  createdAt: '2026-08-27T10:00:00Z',
  updatedAt: '2026-08-27T10:00:00Z',
  files: [
    {
      id: 'file-demo',
      name: 'buggy_divide.py',
      path: 'python/buggy_divide.py',
      language: 'python',
      content: `"""
DevSquad Demo: Division by Zero Bug
=====================================
This file contains a classic division-by-zero bug.

DEMO INSTRUCTIONS:
1. Make sure "Debug" mode is selected below
2. Type: "Fix this division by zero bug and verify the fix works"
3. Press Ctrl+Enter or click "Dispatch Squad"
4. Watch the agents work in real time
5. See the verified fix in the Squad Results tab
"""

def divide(a, b):
    return a / b


# BUG: This will raise ZeroDivisionError at runtime
print(divide(10, 2))   # Works fine: 5.0
print(divide(10, 0))   # CRASH: ZeroDivisionError
`,
    },
    {
      id: 'file-1',
      name: 'index.ts',
      path: 'src/index.ts',
      language: 'typescript',
      content: `/**
 * DevSquad Core Runtime Entrypoint
 * Orchestrates multi-agent engineering squad workflows.
 */

import { calculateMetricScore, validateBatch } from './utils/calculator';

export interface SquadConfig {
  workspaceId: string;
  enableVerification: boolean;
  maxRetryLimit: number;
}

export function initWorkspace(config: SquadConfig): void {
  console.log(\`[DevSquad] Initializing workspace \${config.workspaceId}...\`);
  
  const sampleItems = [10, 20, 30, 40, 50];
  const score = calculateMetricScore(sampleItems);
  const isValid = validateBatch(sampleItems);

  console.log(\`[DevSquad] Ready. System health score: \${score}. Status: \${isValid ? 'HEALTHY' : 'DEGRADED'}\`);
}

// Execute sample runner
initWorkspace({
  workspaceId: 'devsquad-alpha-01',
  enableVerification: true,
  maxRetryLimit: 2,
});
`,
    },
    {
      id: 'file-2',
      name: 'calculator.ts',
      path: 'src/utils/calculator.ts',
      language: 'typescript',
      content: `/**
 * Metric Calculator Utility
 * Contains business logic and algorithmic routines.
 */

export function calculateMetricScore(items: number[]): number {
  if (!items || items.length === 0) {
    return 0;
  }
  
  const total = items.reduce((acc, curr) => acc + curr, 0);
  return total / items.length;
}

/**
 * BUG SAMPLE FOR DEBUGGER:
 * Notice: Accesses index out of bounds or throws when item is undefined.
 */
export function validateBatch(items: number[]): boolean {
  if (items.length === 0) {
    return false;
  }

  // Potential edge-case bug: items[items.length] is undefined
  for (let i = 0; i <= items.length; i++) {
    const val = items[i];
    if (val === undefined || val < 0) {
      // Triggered on the final out-of-bounds index
      return false;
    }
  }

  return true;
}
`,
    },
    {
      id: 'file-3',
      name: 'data_processor.py',
      path: 'python/data_processor.py',
      language: 'python',
      content: `"""
DevSquad Python Data Processor Sample
Demonstrates data pipeline execution and error handling.
"""

from typing import List, Dict, Any

def process_telemetry_batch(records: List[Dict[str, Any]]) -> Dict[str, float]:
    if not records:
        return {"average_latency": 0.0, "error_rate": 0.0}
    
    total_latency = sum(r.get("latency_ms", 0.0) for r in records)
    error_count = sum(1 for r in records if r.get("status") == "error")
    
    # Bug scenario: Division by zero if records list is unexpectedly empty or filtered down
    avg_latency = total_latency / len(records)
    error_rate = error_count / len(records)
    
    return {
        "average_latency": round(avg_latency, 2),
        "error_rate": round(error_rate, 4)
    }

if __name__ == "__main__":
    sample_records = [
        {"id": "rec-1", "latency_ms": 42.5, "status": "ok"},
        {"id": "rec-2", "latency_ms": 110.2, "status": "error"},
        {"id": "rec-3", "latency_ms": 38.9, "status": "ok"},
    ]
    result = process_telemetry_batch(sample_records)
    print(f"Batch Processing Result: {result}")
`,
    },
    {
      id: 'file-4',
      name: 'README.md',
      path: 'README.md',
      language: 'markdown',
      content: `# DevSquad Core Engine

DevSquad is an AI Software Engineering Workspace that coordinates a squad of specialized AI agents:
- **Manager (Tech Lead)**
- **Debugger**
- **Test Engineer**
- **Verification Agent**

### Quick Demo:
1. Select **buggy_divide.py** in the File Explorer (already open).
2. Choose **Debug** mode in the Task Input Bar.
3. Type: *"Fix this division by zero bug and verify the fix works"*
4. Press \`Ctrl+Enter\` to dispatch the squad.
5. Watch agents work → see verified results in the **Squad Results** tab.
`,
    },
    {
      id: 'file-6',
      name: 'theme.css',
      path: 'styles/theme.css',
      language: 'css',
      content: `/* DevSquad Futuristic Dark Command Center Tokens */
:root {
  --devsquad-cyan: #00f0ff;
  --devsquad-emerald: #10b981;
  --devsquad-amber: #f59e0b;
  --devsquad-rose: #f43f5e;
  --devsquad-bg-dark: #090d16;
}
`,
    },
  ],
};
