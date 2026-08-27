from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sandbox.src.schemas import ExecuteRequest, ExecuteResponse
from sandbox.src.executor import run_isolated_code

app = FastAPI(
    title="DevSquad Sandbox Execution Service",
    version="1.0.0",
    description="Isolated runtime execution service for Python and JavaScript code",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "devsquad-sandbox"}

@app.post("/execute", response_model=ExecuteResponse)
def execute_code(request: ExecuteRequest):
    if not request.code:
        raise HTTPException(status_code=400, detail="Missing source code to execute.")
    
    result = run_isolated_code(request)
    return result

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8001)
