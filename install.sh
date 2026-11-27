#!/bin/bash

# OL Ready Installation Script for macOS/Linux

echo "===================================="
echo "OL Ready - Installation Script"
echo "===================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    echo "Please install Node.js v18+ from https://nodejs.org"
    exit 1
fi

echo "✅ Node.js detected: $(node --version)"
echo ""

# Backend Setup
echo "===================================="
echo "Setting up Backend..."
echo "===================================="
cd backend

echo "Installing backend dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install backend dependencies"
    exit 1
fi

echo "✅ Backend dependencies installed"

echo ""
# Frontend Setup
echo "===================================="
echo "Setting up Frontend..."
echo "===================================="
cd ../frontend

echo "Installing frontend dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi

echo "✅ Frontend dependencies installed"

echo ""
echo "===================================="
echo "✅ Installation Complete!"
echo "===================================="
echo ""
echo "Next steps:"
echo ""
echo "1. Make sure MongoDB is running:"
echo "   - Start MongoDB service"
echo "   - Or use MongoDB Atlas cloud"
echo ""
echo "2. Seed the database (optional):"
echo "   cd backend"
echo "   node seed.js"
echo ""
echo "3. Start the backend:"
echo "   cd backend"
echo "   npm run dev"
echo ""
echo "4. Start the frontend (in another terminal):"
echo "   cd frontend"
echo "   npm run dev"
echo ""
echo "5. Open browser: http://localhost:3000"
echo ""
