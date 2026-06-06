@echo off
setlocal
title KhelOS Dev Server
cd /d "%~dp0"

echo.
echo  ============================================
echo    KhelOS - Starting Dev Environment
echo  ============================================
echo.

REM --- Sanity check: node + npm must be on PATH ---
where node >nul 2>nul
if errorlevel 1 (
  echo  [ERROR] Node.js is not on PATH. Install it from https://nodejs.org
  echo.
  pause
  exit /b 1
)
where npm >nul 2>nul
if errorlevel 1 (
  echo  [ERROR] npm is not on PATH. Reinstall Node.js to get npm.
  echo.
  pause
  exit /b 1
)

REM --- Step 1: Open VS Code if the 'code' CLI is available ---
where code >nul 2>nul
if not errorlevel 1 (
  echo  [1/3] Opening VS Code...
  start "" "code" "%~dp0."
) else (
  echo  [1/3] VS Code CLI not in PATH (skipping auto-open)
)

REM --- Step 2: Schedule browser open ~6s from now via a helper .vbs ---
echo  [2/3] Preparing browser auto-open on http://localhost:3000
set "VBS=%TEMP%\khelos_open_browser.vbs"
> "%VBS%" echo Set WshShell = CreateObject("WScript.Shell")
>>"%VBS%" echo WScript.Sleep 6000
>>"%VBS%" echo WshShell.Run "http://localhost:3000", 1, False
start "" wscript.exe "%VBS%"

REM --- Step 3: Run Vite ---
echo  [3/3] Starting Vite dev server...
echo  (Close this window or press Ctrl+C to stop the server)
echo.
call npm run dev

REM --- Cleanup helper vbs on exit ---
if exist "%VBS%" del /q "%VBS%" >nul 2>nul
endlocal
