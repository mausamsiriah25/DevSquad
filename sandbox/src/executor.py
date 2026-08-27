import os
import sys
import time
import shutil
import tempfile
import subprocess
from typing import Tuple
from sandbox.src.schemas import ExecuteRequest, ExecuteResponse

MAX_OUTPUT_BYTES = 16384  # 16KB limit

def sanitize_environment() -> dict:
    """Returns a sanitized, restricted environment dictionary without host secrets."""
    safe_env = {
        "PATH": os.environ.get("PATH", ""),
        "SYSTEMROOT": os.environ.get("SYSTEMROOT", "C:\\Windows"),
        "WINDIR": os.environ.get("WINDIR", "C:\\Windows"),
        "PYTHONUNBUFFERED": "1",
        "NODE_ENV": "sandbox",
    }
    return safe_env

def run_isolated_code(request: ExecuteRequest) -> ExecuteResponse:
    start_time = time.time()
    language = request.language.lower()
    timeout = min(request.timeoutSeconds or 5.0, 10.0)

    # Validate language
    if language not in ("python", "py", "javascript", "js", "typescript", "ts"):
        return ExecuteResponse(
            success=False,
            exitCode=1,
            stdout="",
            stderr=f"Unsupported language '{request.language}'. Supported: python, javascript",
            executionTimeMs=0,
            timedOut=False,
            language=request.language,
        )

    # Create temporary isolated directory
    with tempfile.TemporaryDirectory(prefix="devsquad_sandbox_") as tmp_dir:
        env = sanitize_environment()

        if language in ("python", "py"):
            file_path = os.path.join(tmp_dir, "solution.py")
            combined_code = request.code
            if request.tests:
                combined_code += "\n\n# --- Unit Tests ---\n" + request.tests

            with open(file_path, "w", encoding="utf-8") as f:
                f.write(combined_code)

            cmd = [sys.executable, "-u", "solution.py"]

        else:
            file_path = os.path.join(tmp_dir, "solution.js")
            combined_code = request.code
            if request.tests:
                combined_code += "\n\n// --- Unit Tests ---\n" + request.tests

            with open(file_path, "w", encoding="utf-8") as f:
                f.write(combined_code)

            cmd = ["node", "solution.js"]

        try:
            process = subprocess.Popen(
                cmd,
                cwd=tmp_dir,
                env=env,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True,
                shell=False,
            )

            stdout, stderr = process.communicate(timeout=timeout)
            duration_ms = int((time.time() - start_time) * 1000)

            # Enforce output length limit
            if len(stdout) > MAX_OUTPUT_BYTES:
                stdout = stdout[:MAX_OUTPUT_BYTES] + "\n... [Output truncated at 16KB limit]"
            if len(stderr) > MAX_OUTPUT_BYTES:
                stderr = stderr[:MAX_OUTPUT_BYTES] + "\n... [Output truncated at 16KB limit]"

            exit_code = process.returncode
            success = (exit_code == 0)

            return ExecuteResponse(
                success=success,
                exitCode=exit_code,
                stdout=stdout,
                stderr=stderr,
                executionTimeMs=duration_ms,
                timedOut=False,
                language=language,
            )

        except subprocess.TimeoutExpired:
            process.kill()
            process.communicate()
            duration_ms = int((time.time() - start_time) * 1000)
            return ExecuteResponse(
                success=False,
                exitCode=-1,
                stdout="",
                stderr=f"Execution timed out after {timeout} seconds.",
                executionTimeMs=duration_ms,
                timedOut=True,
                language=language,
            )
        except Exception as e:
            duration_ms = int((time.time() - start_time) * 1000)
            return ExecuteResponse(
                success=False,
                exitCode=1,
                stdout="",
                stderr=f"Sandbox Execution Error: {str(e)}",
                executionTimeMs=duration_ms,
                timedOut=False,
                language=language,
            )
