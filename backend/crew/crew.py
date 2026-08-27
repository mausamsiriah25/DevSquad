import uuid
import requests
from typing import Dict, Any
from backend.crew.schemas import (
    DevSquadBackendRequest,
    DevSquadBackendResponse,
    DebuggerResult,
    TestResult,
    VerificationResult,
)
from backend.crew.agents import (
    run_debugger_agent,
    run_tester_agent,
    run_verifier_agent,
)

SANDBOX_API_URL = "http://127.0.0.1:8001/execute"

def execute_in_sandbox(language: str, code: str, tests: str) -> Dict[str, Any]:
    """Calls the isolated Sandbox Execution Microservice."""
    try:
        resp = requests.post(
            SANDBOX_API_URL,
            json={
                "language": language,
                "code": code,
                "tests": tests,
                "timeoutSeconds": 5.0,
            },
            timeout=8.0,
        )
        if resp.status_code == 200:
            return resp.json()
        return {
            "success": False,
            "exitCode": resp.status_code,
            "stdout": "",
            "stderr": f"Sandbox HTTP Error {resp.status_code}: {resp.text}",
            "executionTimeMs": 0,
            "timedOut": False,
        }
    except Exception as e:
        # If sandbox service not yet running on port 8001, run local fallback executor directly
        from sandbox.src.executor import run_isolated_code
        from sandbox.src.schemas import ExecuteRequest
        req = ExecuteRequest(language=language, code=code, tests=tests, timeoutSeconds=5.0)
        res = run_isolated_code(req)
        return res.model_dump()

def run_devsquad_orchestrator(request: DevSquadBackendRequest) -> DevSquadBackendResponse:
    task_id = request.taskId or str(uuid.uuid4())
    retry_count = 0
    max_retries = 2
    retry_feedback = None

    current_fix: DebuggerResult = None
    current_tests: TestResult = None
    current_verification: VerificationResult = None
    sandbox_res: Dict[str, Any] = {}

    while retry_count <= max_retries:
        # 1. Debugger generates (or revises) fix
        current_fix = run_debugger_agent(
            code=request.code,
            language=request.language,
            error_message=request.errorMessage,
            user_question=request.userQuestion,
            retry_feedback=retry_feedback,
        )

        # 2. Tester synthesizes test cases
        current_tests = run_tester_agent(
            original_code=request.code,
            fixed_code=current_fix.fixedCode,
            language=request.language,
        )

        # 3. Sandbox executes code + tests
        sandbox_res = execute_in_sandbox(
            language=request.language,
            code=current_fix.fixedCode,
            tests=current_tests.generatedTests,
        )

        # 4. Verifier objectively evaluates execution evidence
        current_verification = run_verifier_agent(
            original_code=request.code,
            fixed_code=current_fix.fixedCode,
            tests=current_tests.generatedTests,
            sandbox_output=sandbox_res,
            retry_count=retry_count,
        )

        # 5. Check if PASS / VERIFIED
        if current_verification.status == "VERIFIED":
            break

        # If failed and under retry limit, prepare feedback for next cycle
        retry_count += 1
        if retry_count <= max_retries:
            retry_feedback = f"Attempt {retry_count} failed with exitCode={sandbox_res.get('exitCode')}. Stderr: {sandbox_res.get('stderr')}. Notes: {current_verification.evaluationNotes}"

    return DevSquadBackendResponse(
        taskId=task_id,
        status="success",
        mode=request.mode,
        debuggerResult=current_fix,
        testResult=current_tests,
        verificationResult=current_verification,
    )
