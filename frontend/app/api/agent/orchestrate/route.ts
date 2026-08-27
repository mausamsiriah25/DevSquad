import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // 1. Strict Validation
    if (!body || typeof body !== 'object') {
      return NextResponse.json(
        {
          status: 'error',
          error: {
            code: 'INVALID_PAYLOAD',
            message: 'Request body must be a valid JSON object.',
          },
        },
        { status: 400 }
      );
    }

    const { mode, language, code, errorMessage, userQuestion, projectId } = body;

    if (!code || typeof code !== 'string' || !code.trim()) {
      return NextResponse.json(
        {
          status: 'error',
          error: {
            code: 'MISSING_CODE',
            message: 'Source code is required for squad execution.',
          },
        },
        { status: 400 }
      );
    }

    if (code.length > 500_000) {
      return NextResponse.json(
        {
          status: 'error',
          error: {
            code: 'PAYLOAD_TOO_LARGE',
            message: 'Code payload exceeds maximum size limit (500KB).',
          },
        },
        { status: 413 }
      );
    }

    const taskId = body.taskId || `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    // 2. Determine target endpoint (n8n or direct CrewAI backend service)
    const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;
    const crewaiBackendUrl = process.env.CREWAI_BACKEND_URL || 'http://127.0.0.1:8000/api/orchestrate';

    const targetUrl = n8nWebhookUrl || crewaiBackendUrl;

    const outgoingPayload = {
      taskId,
      projectId: projectId || 'sample-project',
      mode: mode || 'debug',
      language: language || 'python',
      code: code.trim(),
      errorMessage: errorMessage || '',
      userQuestion: userQuestion || '',
    };

    // 3. Dispatch to Orchestration Layer with 25s timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25000);

    try {
      const backendResponse = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(process.env.N8N_WEBHOOK_SECRET
            ? { 'X-DevSquad-Secret': process.env.N8N_WEBHOOK_SECRET }
            : {}),
        },
        body: JSON.stringify(outgoingPayload),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!backendResponse.ok) {
        const errText = await backendResponse.text();
        return NextResponse.json(
          {
            taskId,
            status: 'error',
            error: {
              code: `BACKEND_HTTP_${backendResponse.status}`,
              message: `Orchestrator returned status ${backendResponse.status}: ${errText.slice(0, 200)}`,
            },
          },
          { status: backendResponse.status }
        );
      }

      const responseData = await backendResponse.json();
      return NextResponse.json(responseData);
    } catch (fetchErr: unknown) {
      clearTimeout(timeoutId);
      const isTimeout = fetchErr instanceof Error && fetchErr.name === 'AbortError';

      if (isTimeout) {
        return NextResponse.json(
          {
            taskId,
            status: 'error',
            error: {
              code: 'N8N_TIMEOUT',
              message: 'Agent orchestration workflow timed out after 25 seconds.',
            },
          },
          { status: 504 }
        );
      }

      // If backend service is not running locally, return clean structured error
      return NextResponse.json(
        {
          taskId,
          status: 'error',
          error: {
            code: 'ORCHESTRATOR_UNREACHABLE',
            message: 'Could not connect to the agent orchestrator. Please ensure backend service is running on port 8000.',
          },
        },
        { status: 503 }
      );
    }
  } catch (err: unknown) {
    return NextResponse.json(
      {
        status: 'error',
        error: {
          code: 'GATEWAY_ERROR',
          message: err instanceof Error ? err.message : 'Internal Gateway Error',
        },
      },
      { status: 500 }
    );
  }
}
