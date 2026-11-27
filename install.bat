@echo off
REM OL Ready Installation Script for Windows

echo ====================================
echo OL Ready - Installation Script
echo ====================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed
    echo Please install Node.js v18+ from https://nodejs.org
    pause
    exit /b 1
)

echo ✅ Node.js detected: %NODE_VERSION%
echo.

REM Backend Setup
echo ====================================
echo Setting up Backend...
echo ====================================
cd backend

echo Installing backend dependencies...
call npm install

if errorlevel 1 (
    echo ❌ Failed to install backend dependencies
    pause
    exit /b 1
)

echo ✅ Backend dependencies installed

echo.
REM Frontend Setup
echo ====================================
echo Setting up Frontend...
echo ====================================
cd ..\frontend

echo Installing frontend dependencies...
call npm install

if errorlevel 1 (
    echo ❌ Failed to install frontend dependencies
    pause
    exit /b 1
)

echo ✅ Frontend dependencies installed

echo.
echo ====================================
echo ✅ Installation Complete!
echo ====================================
echo.
echo Next steps:
echo.
echo 1. Make sure MongoDB is running:
echo    - Start MongoDB service
echo    - Or use MongoDB Atlas cloud
echo.
echo 2. Seed the database (optional):
echo    cd backend
echo    node seed.js
echo.
echo 3. Start the backend:
echo    cd backend
echo    npm run dev
echo.
echo 4. Start the frontend (in another terminal):
echo    cd frontend
echo    npm run dev
echo.
echo 5. Open browser: http://localhost:3000
echo.
pause
