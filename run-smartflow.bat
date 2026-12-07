@echo off
title SmartFlow Hospital Management System Launcher
echo ===================================================
echo   SmartFlow - Hospital Patient Flow Management
echo   Hindusthan College of Engineering and Technology
echo ===================================================
echo.

:: Always switch to script's directory
cd /d "%~dp0"

:: Ensure D:\nodejs is in PATH
set "PATH=D:\nodejs;%PATH%"

:: Check if Node.js is available
where node >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js was not found in D:\nodejs or system PATH.
    echo Please make sure Node.js is installed.
    pause
    exit /b 1
)

echo [1/3] Checking Backend API Server (port 5000)...
netstat -ano | findstr ":5000" | findstr "LISTENING" >nul 2>&1
if errorlevel 1 (
    echo Starting Express Backend API Server...
    start "SmartFlow Backend Server" /d "%~dp0" cmd /k "set PATH=D:\nodejs;%%PATH%% && node server/server.js"
    timeout /t 2 /nobreak >nul
) else (
    echo [OK] Backend API is already running on port 5000.
)

echo [2/3] Checking Frontend Dev Server (port 5173)...
netstat -ano | findstr ":5173" | findstr "LISTENING" >nul 2>&1
if errorlevel 1 (
    echo Starting Vite Frontend Dev Server...
    start "SmartFlow Frontend Server" /d "%~dp0" cmd /k "set PATH=D:\nodejs;%%PATH%% && npm run dev"
    timeout /t 3 /nobreak >nul
) else (
    echo [OK] Frontend is already running on port 5173.
)

echo [3/3] Opening SmartFlow in default browser...
start http://localhost:5173

echo.
echo ===================================================
echo  SUCCESS: SmartFlow is running!
echo  Web App: http://localhost:5173
echo  Backend: http://localhost:5000
echo ===================================================
echo.
pause
