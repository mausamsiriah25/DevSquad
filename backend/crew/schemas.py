from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field

class DevSquadBackendRequest(BaseModel):
    taskId: Optional[str] = Field(None, description="Unique task run UUID")
    projectId: Optional[str] = Field("sample-project", description="Project identifier")
    mode: str = Field("debug", description="Task mode: debug, learn, review, test, general")
    language: str = Field("python", description="Programming language: python, javascript, typescript, etc.")
    code: str = Field(..., description="Source code to analyze/debug")
    errorMessage: Optional[str] = Field(None, description="Runtime error log or stack trace")
    userQuestion: Optional[str] = Field(None, description="Developer instruction or prompt")

class DebuggerResult(BaseModel):
    rootCause: str = Field(..., description="Concise diagnosis of the root problem")
    affectedLines: List[int] = Field(default_factory=list, description="Line numbers containing the bug")
    explanation: str = Field(..., description="Clear explanation of why the bug occurs")
    fixedCode: str = Field(..., description="Complete corrected code")
    diff: str = Field(..., description="Concise diff of changes")

class TestCaseItem(BaseModel):
    name: str = Field(..., description="Test scenario title")
    input: str = Field("", description="Input parameters/conditions")
    expected: str = Field(..., description="Expected behavior/output")
    actual: Optional[str] = Field(None, description="Actual output observed from execution")
    status: str = Field("passed", description="Status: passed or failed")
    executionTimeMs: Optional[int] = Field(0, description="Duration of test execution")

class TestResult(BaseModel):
    generatedTests: str = Field(..., description="Executable unit test code script")
    testFramework: str = Field("native", description="Testing framework used")
    passCount: int = Field(0, description="Number of passed tests")
    failCount: int = Field(0, description="Number of failed tests")
    testCases: List[TestCaseItem] = Field(default_factory=list, description="Detailed test case items")

class VerificationResult(BaseModel):
    status: str = Field("NOT_VERIFIED", description="VERIFIED, WARNING, FAILED, or NOT_VERIFIED")
    evaluationNotes: str = Field(..., description="Summary of objective verification evidence")
    testPassed: bool = Field(False, description="Whether tests passed cleanly with exit code 0")
    retryCount: int = Field(0, description="Number of feedback loop retries performed")
    identifiedRegressions: List[str] = Field(default_factory=list, description="Any detected regressions")

class DevSquadBackendResponse(BaseModel):
    taskId: str
    status: str = "success"
    mode: str = "debug"
    debuggerResult: Optional[DebuggerResult] = None
    testResult: Optional[TestResult] = None
    verificationResult: VerificationResult
    error: Optional[Dict[str, Any]] = None
