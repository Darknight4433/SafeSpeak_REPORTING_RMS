j@echo off
title SafeSpeak Dual-Agent Master Launcher
color 0A
cd /d "%~dp0"

echo =====================================================================
echo  SafeSpeak Dual-Agent Ecosystem Launcher
echo  Shared Ollama Model: llama3.2:1b (Ryzen 7 5825U optimized, 8 threads)
echo =====================================================================
echo   - Window 1: Agent 1 - Phone Booth Reporting   (ws://:8765 + UDP :8767)
echo   - Window 2: Agent 2 - Companion App AI        (ws://:8766)
echo   - Window 3: Web App (Booth + App + Portals)   (http://:8080)
echo =====================================================================
echo.

:: 1. Configure Windows Firewall rules (idempotent)
netsh advfirewall firewall add rule name="SafeSpeak-AI-Voice-WS-8765" dir=in action=allow protocol=TCP localport=8765 >nul 2>nul
netsh advfirewall firewall add rule name="SafeSpeak-Companion-WS-8766" dir=in action=allow protocol=TCP localport=8766 >nul 2>nul
netsh advfirewall firewall add rule name="SafeSpeak-Web-Server-8080" dir=in action=allow protocol=TCP localport=8080 >nul 2>nul
netsh advfirewall firewall add rule name="SafeSpeak-AutoDiscovery-UDP-8767" dir=in action=allow protocol=UDP localport=8767 >nul 2>nul

:: 2. Shared environment settings for both agents
set "SAFESPEAK_MODEL=llama3.2:1b"
set "SAFESPEAK_NUM_THREADS=8"
set "SAFESPEAK_NUM_CTX=2048"
set "OLLAMA_HOST_URL=http://127.0.0.1:11434"

:: 3. Ensure Ollama is running on 11434 (single shared instance for BOTH agents)
echo [1/4] Checking shared Ollama server on port 11434...
curl -s http://127.0.0.1:11434/api/tags >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo       Starting Ollama server...
    start "SafeSpeak Shared Ollama (:11434)" cmd /k "set OLLAMA_HOST=0.0.0.0:11434&& set OLLAMA_ORIGINS=*&& ollama serve"
    ping -n 4 127.0.0.1 >nul
) else (
    echo       [OK] Ollama is already running!
)

:: 4. Launch Agent 1 window (Phone Booth Reporting on :8765 + UDP :8767)
echo [2/4] Launching Agent 1 window (Phone Booth Reporting :8765)...
start "SafeSpeak Agent 1 - Phone Booth (:8765)" cmd /k "set SAFESPEAK_MODEL=llama3.2:1b&& set SAFESPEAK_DISABLE_COMPANION=1&& python -u scripts\start_phone_booth_server.py"

:: 5. Launch Agent 2 window (Companion App AI on :8766)
echo [3/4] Launching Agent 2 window (Companion App :8766)...
start "SafeSpeak Agent 2 - Companion App (:8766)" cmd /k "set SAFESPEAK_MODEL=llama3.2:1b&& python -u scripts\start_companion_agent.py"

:: 6. Launch Web App window (Vite on :8080)
echo [4/4] Launching Web App window (http://localhost:8080)...
start "SafeSpeak Web App (:8080)" cmd /k "npm run dev -- --host"

:: 7. Wait for Vite to come up and automatically open Phone Booth + Child App in browser
echo.
echo Opening Phone Booth and Child App websites in your browser...
ping -n 4 127.0.0.1 >nul
start "" "http://localhost:8080/#/report"
start "" "http://localhost:8080/#/app"

echo.
echo =====================================================================
echo  ALL WINDOWS LAUNCHED!
echo    Phone Booth (Web):   http://localhost:8080/#/report
echo    Child App (Web):     http://localhost:8080/#/app
echo    Counselor Portal:    http://localhost:8080/#/counselor
echo    Case Authority:      http://localhost:8080/#/case-portal
echo    Android APK target:  ws://desktop-4l1f9jg.local:8766 (auto)
echo =====================================================================
echo  To stop everything, simply close the opened terminal windows.
echo.
pause
