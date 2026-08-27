#!/usr/bin/env pwsh
# DevSquad Hackathon Demo Launcher
# Run this script to start all services

$ErrorActionPreference = "Stop"
$ROOT = Split-Path -Parent $MyInvocation.MyCommand.Path
$VENV = Join-Path $ROOT "backend\.venv\Scripts\python.exe"

Write-Host ""
Write-Host "  ██████╗ ███████╗██╗   ██╗███████╗ ██████╗ ██╗   ██╗ █████╗ ██████╗ " -ForegroundColor Cyan
Write-Host "  ██╔══██╗██╔════╝██║   ██║██╔════╝██╔═══██╗██║   ██║██╔══██╗██╔══██╗" -ForegroundColor Cyan
Write-Host "  ██║  ██║█████╗  ██║   ██║███████╗██║   ██║██║   ██║███████║██║  ██║" -ForegroundColor Cyan
Write-Host "  ██║  ██║██╔══╝  ╚██╗ ██╔╝╚════██║██║▄▄ ██║██║   ██║██╔══██║██║  ██║" -ForegroundColor Cyan
Write-Host "  ██████╔╝███████╗ ╚████╔╝ ███████║╚██████╔╝╚██████╔╝██║  ██║██████╔╝" -ForegroundColor Cyan
Write-Host "  ╚═════╝ ╚══════╝  ╚═══╝  ╚══════╝ ╚══▀▀═╝  ╚═════╝ ╚═╝  ╚═╝╚═════╝ " -ForegroundColor Cyan
Write-Host ""
Write-Host "  AI Software Engineering Workspace — Hackathon Demo" -ForegroundColor White
Write-Host ""

# Start Sandbox on port 8001
Write-Host "[1/3] Starting Sandbox Execution Service on :8001..." -ForegroundColor Yellow
$sandboxJob = Start-Process -FilePath $VENV -ArgumentList "-m", "uvicorn", "sandbox.src.main:app", "--host", "127.0.0.1", "--port", "8001" -WorkingDirectory $ROOT -PassThru -WindowStyle Hidden

Start-Sleep -Milliseconds 1500
Write-Host "      ✓ Sandbox running" -ForegroundColor Green

# Start Backend on port 8000
Write-Host "[2/3] Starting Multi-Agent Backend on :8000..." -ForegroundColor Yellow
$backendJob = Start-Process -FilePath $VENV -ArgumentList "-m", "uvicorn", "backend.main:app", "--host", "127.0.0.1", "--port", "8000" -WorkingDirectory $ROOT -PassThru -WindowStyle Hidden

Start-Sleep -Milliseconds 1500
Write-Host "      ✓ Backend (Manager/Debugger/Tester/Verifier) running" -ForegroundColor Green

# Start Frontend on port 3000
Write-Host "[3/3] Starting Next.js Frontend on :3000..." -ForegroundColor Yellow
$frontendJob = Start-Process -FilePath "npm" -ArgumentList "run", "dev" -WorkingDirectory (Join-Path $ROOT "frontend") -PassThru -WindowStyle Normal

Start-Sleep -Seconds 3
Write-Host "      ✓ Frontend running" -ForegroundColor Green

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host "  DevSquad is ready!" -ForegroundColor Green
Write-Host ""
Write-Host "  Open:  http://localhost:3000/workspace/sample-project" -ForegroundColor White
Write-Host ""
Write-Host "  Demo steps:" -ForegroundColor Yellow
Write-Host "  1. buggy_divide.py is already open in the editor" -ForegroundColor White
Write-Host "  2. Select DEBUG mode in the task bar" -ForegroundColor White
Write-Host "  3. Type: Fix this division by zero bug" -ForegroundColor White
Write-Host "  4. Press Ctrl+Enter to dispatch the squad" -ForegroundColor White
Write-Host "  5. See VERIFIED result in the Squad Results tab" -ForegroundColor White
Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Press Ctrl+C to stop all services." -ForegroundColor Gray
Write-Host ""

# Open browser
Start-Sleep -Seconds 2
Start-Process "http://localhost:3000/workspace/sample-project"

# Keep running until Ctrl+C
try {
    while ($true) { Start-Sleep -Seconds 5 }
} finally {
    Write-Host "Shutting down..." -ForegroundColor Yellow
    Stop-Process -Id $sandboxJob.Id -ErrorAction SilentlyContinue
    Stop-Process -Id $backendJob.Id -ErrorAction SilentlyContinue
    Stop-Process -Id $frontendJob.Id -ErrorAction SilentlyContinue
}
