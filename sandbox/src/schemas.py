from typing import Optional
from pydantic import BaseModel, Field

class ExecuteRequest(BaseModel):
    language: str = Field(..., description="Programming language: 'python' or 'javascript'")
    code: str = Field(..., description="Source code to execute")
    tests: Optional[str] = Field(None, description="Optional unit test code to append/execute")
    timeoutSeconds: Optional[float] = Field(5.0, description="Max execution timeout in seconds")

class ExecuteResponse(BaseModel):
    success: bool
    exitCode: Optional[int] = None
    stdout: str = ""
    stderr: str = ""
    executionTimeMs: int = 0
    timedOut: bool = False
    language: str = "python"
