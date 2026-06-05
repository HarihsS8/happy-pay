#!/bin/bash

# Quick setup script for Happy Pay full stack

echo "======================================"
echo "🚀 Happy Pay - Full Stack Setup"
echo "======================================"
echo ""

# Check prerequisites
echo "📋 Checking prerequisites..."

if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Install from: https://nodejs.org"
    exit 1
fi

if ! command -v npm &> /dev/null; then
    echo "❌ npm not found"
    exit 1
fi

echo "✅ Node.js $(node --version) and npm $(npm --version) found"

# Backend setup
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📦 Backend Setup"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

cd backend

if [ ! -d "node_modules" ]; then
    echo "Installing backend dependencies..."
    npm install
fi

if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "✅ Created backend .env file"
    echo "   ⚠️  Edit backend/.env with your settings"
fi

echo "✅ Backend ready"

# Mobile setup
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "📦 Mobile App Setup"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

cd ../mobile

if [ ! -d "node_modules" ]; then
    echo "Installing mobile dependencies..."
    npm install
fi

if [ ! -f ".env" ]; then
    echo "API_URL=http://localhost:5000/api" > .env
    echo "✅ Created mobile .env file"
fi

echo "✅ Mobile app ready"

# Summary
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ Setup Complete!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📝 Configuration Needed:"
echo "   1. Edit backend/.env with:"
echo "      - MONGODB_URI"
echo "      - JWT_SECRET"
echo "      - STRIPE_SECRET_KEY & STRIPE_PUBLIC_KEY"
echo ""
echo "🚀 To Start:"
echo "   Terminal 1 - Backend:"
echo "      cd backend && npm run dev"
echo ""
echo "   Terminal 2 - Mobile:"
echo "      cd mobile && npm start"
echo ""
echo "📖 See SETUP.md for detailed instructions"
echo ""
