@echo off
setlocal
cd /d "%~dp0"

echo ==================================================
echo   NagarPulse (CityFix Buildathon) - Quick Launcher
echo ==================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
    echo [ERROR] Node.js is not installed on this computer!
    echo Please install Node.js LTS from https://nodejs.org/ and run this file again.
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo [1/3] Installing dependencies ^(first time only^)...
    call npm install
    if errorlevel 1 (
        echo [ERROR] npm install failed. Check your internet connection.
        pause
        exit /b 1
    )
) else (
    echo [1/3] Dependencies already installed.
)

echo.
echo [2/3] Running automated civic engine tests...
call npm test
if errorlevel 1 (
    echo [ERROR] Tests failed!
    pause
    exit /b 1
)

echo.
echo [3/3] Starting NagarPulse local server at http://localhost:5173 ...
echo Close this window whenever you want to stop the server.
echo.
start "" http://localhost:5173
call npm run dev
pause
