@echo off
echo Starting ChatGPT Clone Application...
echo.

start "Backend Server" cmd /k "cd backend && npm start"
timeout /t 3 /nobreak > nul

start "Frontend Dev Server" cmd /k "cd frontend && npm run dev"

echo.
echo ================================
echo Servers Starting...
echo ================================
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to stop all servers...
pause > nul

taskkill /FI "WindowTitle eq Backend Server*" /T /F
taskkill /FI "WindowTitle eq Frontend Dev Server*" /T /F
