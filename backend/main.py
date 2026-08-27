import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

load_dotenv()

from backend.crew.schemas import DevSquadBackendRequest, DevSquadBackendResponse
from backend.crew.crew import run_devsquad_orchestrator

app = FastAPI(
    title="DevSquad Multi-Agent Backend Service",
    version="1.0.0",
    description="CrewAI Multi-Agent Engineering Orchestrator with Verification Loop",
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
    return {"status": "ok", "service": "devsquad-backend", "version": "1.0.0"}

@app.post("/api/orchestrate", response_model=DevSquadBackendResponse)
def orchestrate_task(request: DevSquadBackendRequest):
    if not request.code or not request.code.strip():
        raise HTTPException(status_code=400, detail="Missing code payload in request.")
    
    try:
        response = run_devsquad_orchestrator(request)
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Orchestration Error: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
