# DevSquad n8n Workflow Integration

## How to Import & Run

1. Open your n8n instance (e.g. `http://localhost:5678`).
2. Go to **Workflows** -> **Import from File**.
3. Select `n8n/workflows/devsquad-main-workflow.json`.
4. Ensure the **Webhook Ingress** path is set to `devsquad-orchestrator`.
5. Activate the workflow.

## End-to-End Pipeline
```
Next.js API (/api/agent/orchestrate)
       │ (HTTPS POST)
       ▼
n8n Webhook Ingress
       │
       ▼
Payload Validation
       │
       ▼
CrewAI Multi-Agent Service (http://127.0.0.1:8000/api/orchestrate)
       │
       ▼
Sandbox Code Execution (http://127.0.0.1:8001/execute)
       │
       ▼
Verification Loop (Pass/Retry)
       │
       ▼
n8n Structured Response Formatter
       │
       ▼
Next.js Frontend Workspace
```
