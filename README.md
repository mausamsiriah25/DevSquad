# DevSquad — AI Software Engineering Squad

> *From AI-generated code to AI-verified engineering.*
<div align="center">

  <img src="screenshots/Screenshot (452).png" width="100%" alt="DevSquad Main Workspace" />

  <p><b>One squad. Multiple AI agents. Verified solutions.</b></p>

</div>

## 📸 Application Screenshots

<div align="center">

  <img src="screenshots/Screenshot (447).png" width="49%" alt="Agent Command Center" />
  <img src="screenshots/Screenshot (448).png" width="49%" alt="Fix and Code Diff" />

  <img src="screenshots/Screenshot (449).png" width="49%" alt="Execution Terminal" />
  <img src="screenshots/Screenshot (452).png" width="49%" alt="Verification Results" />

</div>


DevSquad is an AI-powered software engineering workspace where a coordinated squad of specialized AI agents collaborates to diagnose bugs, generate tests, execute code in an isolated sandbox, and objectively verify whether a proposed fix actually works.

Unlike a traditional AI chatbot that hands you an answer and leaves verification to you, DevSquad closes the loop: the squad does not declare success unless the code runs cleanly and the tests pass.

---

## The Problem

Modern AI coding assistants can generate plausible-looking fixes. What they cannot guarantee is that those fixes are correct.

- An AI can confidently suggest a solution that still crashes at runtime.
- Developers must manually run tests, check output, and assess whether the fix holds.
- "The AI said it looks good" is not the same as a verified software result.

DevSquad solves this by automating the verification step — not with an AI confidence score, but with actual code execution evidence.

---

## Our Solution

DevSquad routes every task through a pipeline of specialized agents, each with a specific engineering role:

```
User
  ↓
Manager / Tech Lead   — understands intent, routes to correct specialist
  ↓
Debugger              — identifies root cause, proposes a fix
  ↓
Tester                — generates unit tests covering the fix and edge cases
  ↓
Sandbox               — executes the fixed code + tests in an isolated subprocess
  ↓
Verifier              — inspects execution results (exit code, stdout, stderr)
  ↓
VERIFIED  ──────────────────────────────────────────── → Final result to UI
FAILED    → Debugger retry (max 2 retries) → WARNING if unresolved
```

No agent acts as a monolithic chatbot. Each has a defined responsibility, structured input/output, and is held accountable by the next stage.

---

## Key Features

### ✅ Implemented

| Feature | Detail |
|---|---|
| **Monaco Code Editor** | Full-featured editor with syntax highlighting for Python, TypeScript, JavaScript, JSON, Markdown, CSS |
| **File Explorer** | Multi-file project tree with tab-based navigation |
| **Multi-tab editing** | Open multiple files simultaneously; tabs track dirty state |
| **Integrated terminal** | Live log output — shows task dispatch, agent steps, and execution results |
| **Task Input Bar** | Mode selector (Debug / Learn / Review / Test / General) + prompt input |
| **Multi-agent pipeline** | Manager → Debugger → Tester → Sandbox → Verifier executed in sequence |
| **Root cause analysis** | Debugger identifies affected lines and explains the error |
| **Fix proposal + diff** | Structured fix with unified diff view; "Apply Fix to Editor" button |
| **Test generation** | Tester synthesizes assertion-based unit tests for the proposed fix |
| **Isolated code execution** | Sandbox FastAPI service runs Python and JavaScript in a restricted subprocess with 5s timeout and 16KB output limit |
| **Objective verification** | Verifier evaluates exit code + stdout — `VERIFIED` requires exit code 0 and passing assertions |
| **Retry loop** | On failure, Debugger receives sandbox feedback and retries (max 2 attempts) |
| **Verification badge** | `VERIFIED` / `WARNING` / `FAILED` / `AWAITING` status displayed in Agent Command Center |
| **Agent status panel** | Right sidebar shows all agent states (IDLE / WORKING / COMPLETED / VERIFIED) |
| **Agent timeline tab** | Chronological log of agent events during task execution |
| **Loading overlay** | Code editor dims and shows live "Squad Dispatched" animation during processing |
| **Squad Results tab** | Structured panel showing verification evidence, root cause, fix diff, and test matrix |
| **LLM integration** | Uses OpenAI API (GPT-4o-mini) when `OPENAI_API_KEY` is configured |
| **Deterministic fallback** | Full pipeline runs without an LLM key — uses rule-based analyzers for the demo scenario |
| **n8n workflow definition** | Workflow JSON ready for n8n webhook-based orchestration |

### 🔲 Planned / Not Yet Implemented

| Feature | Status |
|---|---|
| Tutor agent (concept explanation) | Planned |
| Code Reviewer agent | Planned |
| Supabase real-time telemetry | Planned |
| User authentication | Planned |
| Persistent project storage | Planned |
| Docker-based sandbox isolation | Planned (current sandbox uses subprocess isolation) |

---

## AI Agent Squad

| Agent | Role |
|---|---|
| **Manager / Tech Lead** | Receives the developer's task, identifies intent (debug, test, review), and routes to the appropriate specialist |
| **Debugger** | Analyzes source code and error context, identifies the root cause and affected lines, and proposes a minimal corrective fix |
| **Tester** | Generates executable unit tests that validate the fix covers the error condition and does not introduce regressions |
| **Verifier** | Inspects sandbox execution output (exit code, stdout, stderr) to objectively determine whether the fix is `VERIFIED`, `FAILED`, or `WARNING` |

#### Future Agents
- **Tutor** — explains concepts and error patterns to the developer
- **Code Reviewer** — reviews code for correctness, style, and security

---

## Verification Loop

The most important architectural decision in DevSquad is that **`VERIFIED` is never based on AI confidence alone** — it requires real execution evidence.

```
Debugger generates fix
       ↓
Tester generates tests
       ↓
Sandbox executes: fixed code + tests
       ↓  exit_code == 0 and ALL_TESTS_PASSED in stdout?
      YES ──────────────────────────────→ VERIFIED ✓
       ↓
      NO → retry_count < 2?
              ↓ YES
        Debugger receives failure feedback (exit code + stderr)
        Generates revised fix
        Loop repeats
              ↓ NO (retry_count == 2)
           WARNING — Maximum retries exceeded
```

**Sandbox safety properties:**
- Subprocess execution — no `eval`, no `exec` in the host process
- Sanitized environment — host `env` vars (secrets, tokens) are stripped before execution
- 5-second hard timeout — killed if exceeded
- 16KB output limit — stdout/stderr truncated if exceeded
- Temporary isolated directory — cleaned up after execution

---

## Architecture

```mermaid
flowchart TD
    User(["👤 Developer"])
    FE["Next.js Frontend\n(Monaco Editor + Agent UI)"]
    GW["Next.js API Gateway\n/api/agent/orchestrate"]
    BE["FastAPI Orchestrator\n:8000/api/orchestrate"]
    MGR["Manager Agent\n(intent routing)"]
    DBG["Debugger Agent\n(root cause + fix)"]
    TST["Tester Agent\n(unit test generation)"]
    SBX["Sandbox Service\n:8001/execute\n(subprocess isolation)"]
    VRF["Verifier Agent\n(execution evidence)"]
    RES["Squad Results\n(VERIFIED / FAILED / WARNING)"]

    User --> FE
    FE --> GW
    GW --> BE
    BE --> MGR
    MGR --> DBG
    DBG --> TST
    TST --> SBX
    SBX --> VRF
    VRF -->|"FAILED + feedback"| DBG
    VRF -->|"VERIFIED"| RES
    RES --> FE
```

> **n8n**: A webhook-based n8n workflow definition is included (`n8n/workflows/devsquad-main-workflow.json`) as the intended production orchestration layer. The frontend API gateway checks for `N8N_WEBHOOK_URL` first and falls back directly to the FastAPI backend if not configured.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| Code Editor | Monaco Editor (`@monaco-editor/react`) |
| Animations | Framer Motion, Tailwind CSS animations |
| Backend Orchestrator | FastAPI (Python), Pydantic v2 |
| Agent LLM | OpenAI API (GPT-4o-mini) — optional, deterministic fallback built-in |
| Sandbox Execution | FastAPI microservice + Python `subprocess` |
| Workflow Orchestration | n8n (optional, webhook-based) |
| Monorepo | `frontend/` · `backend/` · `sandbox/` · `n8n/` |

---

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.10+ with a virtual environment at `backend/.venv`
- (Optional) OpenAI API key for LLM-powered agents

### Quick Start

```powershell
# Start everything with one command
cd C:\path\to\DevSquad
.\start-demo.ps1
```

This starts all three services and opens the browser automatically.

### Manual Start

```powershell
# Terminal 1 — Sandbox execution service
backend\.venv\Scripts\python -m uvicorn sandbox.src.main:app --host 127.0.0.1 --port 8001

# Terminal 2 — Multi-agent backend
backend\.venv\Scripts\python -m uvicorn backend.main:app --host 127.0.0.1 --port 8000

# Terminal 3 — Next.js frontend
cd frontend && npm run dev
```

**Open:** `http://localhost:3000/workspace/sample-project`

### (Optional) Configure LLM

```bash
# backend/.env
OPENAI_API_KEY=sk-...
LLM_MODEL=gpt-4o-mini
```

Without an API key, the full pipeline still runs using the built-in deterministic analyzer — the demo scenario works out of the box.

---

## Demo Scenario

The workspace opens with `buggy_divide.py` pre-loaded:

```python
def divide(a, b):
    return a / b

print(divide(10, 0))  # ZeroDivisionError
```

**Steps:**
1. Select **Debug** mode in the task bar
2. Type: `Fix this division by zero bug and verify the fix works`
3. Press `Ctrl+Enter` to dispatch the squad
4. Watch the loading overlay — agents are working
5. Click **Squad Results** tab when it appears
6. See: Root cause → Proposed fix → 3 test assertions → `✓ SOLUTION VERIFIED`

---

## Project Structure

```
DevSquad/
├── frontend/               # Next.js application
│   ├── app/
│   │   ├── workspace/[projectId]/   # Main IDE route
│   │   └── api/agent/orchestrate/  # API gateway
│   ├── components/
│   │   ├── workspace/      # Editor, Terminal, FileExplorer, TaskInputBar
│   │   ├── squad/          # AgentCard, AgentCommandCenter, VerificationBadge
│   │   └── panels/         # RootCausePanel, FixDiffPanel, TestResultsPanel, VerificationEvidencePanel
│   └── context/
│       └── WorkspaceContext.tsx     # Global workspace state
│
├── backend/                # FastAPI multi-agent service (:8000)
│   ├── crew/
│   │   ├── agents.py       # Manager, Debugger, Tester, Verifier implementations
│   │   ├── crew.py         # Orchestration + retry loop
│   │   ├── schemas.py      # Pydantic request/response models
│   │   └── prompts/        # Agent system prompts
│   └── main.py
│
├── sandbox/                # Isolated execution microservice (:8001)
│   └── src/
│       ├── executor.py     # Subprocess runner with timeout + output limits
│       ├── schemas.py      # ExecuteRequest / ExecuteResponse
│       └── main.py
│
├── n8n/
│   └── workflows/          # n8n webhook workflow definition
│
└── start-demo.ps1          # One-click demo launcher
```
