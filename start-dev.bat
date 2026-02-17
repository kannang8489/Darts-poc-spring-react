@echo off
setlocal
cd /d "%~dp0"

REM Move to repo root
cd ..

echo Starting Frontend...
start "Frontend" cmd /k "cd /d %CD%\frontend && npm run dev"

echo Starting Backend...
start "Backend" cmd /k "cd /d %CD%\backend-spring && .\gradlew.bat bootRun"

REM Wait for servers to initialize
echo Waiting for servers to initialize (10 seconds)...
timeout /t 10 /nobreak

echo Deployment completed successfully.
exit /b 0
