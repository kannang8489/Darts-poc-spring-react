@echo off
setlocal
cd /d "%~dp0"

REM Frontend build
cd "frontend"
if not exist "node_modules" (
    echo running npm install...
    call npm install
)
call npm run build

echo "Building Spring project"

REM Backend deps (no build step, just ensure venv + requirements)
cd "..\backend"
.\gradlew clean build -x test


echo Done.
endlocal