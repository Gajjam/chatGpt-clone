@echo off
echo ================================
echo ChatGPT Clone - Quick Start
echo ================================
echo.

echo [1/4] Installing Backend Dependencies...
cd backend
call npm install
if errorlevel 1 (
    echo Backend installation failed!
    pause
    exit /b 1
)

echo.
echo [2/4] Installing Frontend Dependencies...
cd ..\frontend
call npm install
if errorlevel 1 (
    echo Frontend installation failed!
    pause
    exit /b 1
)

echo.
echo ================================
echo Installation Complete!
echo ================================
echo.
echo To start the application:
echo.
echo 1. Backend:  cd backend  ^&^& npm start
echo 2. Frontend: cd frontend ^&^& npm run dev
echo.
echo Backend will run on:  http://localhost:5000
echo Frontend will run on: http://localhost:3000
echo.
pause
