@echo off
title QRTikat
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Get the LTS version from https://nodejs.org
  echo Then double-click this file again.
  pause
  exit /b 1
)

node -e "const [a,b]=process.versions.node.split('.').map(Number);process.exit(a===20&&b>=19||a===22&&b>=12||a>22?0:1)"
if errorlevel 1 (
  echo Your Node.js is too old for this project. Get the LTS version from https://nodejs.org
  pause
  exit /b 1
)

if not exist "node_modules\.package-lock.json" (
  echo First run: installing. This can take a minute.
  call npm install
  if errorlevel 1 (
    echo.
    echo npm install failed. The reason is in the lines above.
    pause
    exit /b 1
  )
)

echo Starting QRTikat. Your browser opens by itself. Close this window to stop it.
call npm run dev
pause
