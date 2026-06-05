#!/bin/bash

# Happy Pay Backend Installation Script

echo "🚀 Happy Pay - Backend Setup"
echo "=============================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "   Visit: https://nodejs.org"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Create .env file
echo ""
echo "⚙️  Setting up environment variables..."

if [ ! -f .env ]; then
    cp .env.example .env
    echo "✅ Created .env file"
    echo "   📝 Please edit .env with your configuration:"
    echo "      - MONGODB_URI"
    echo "      - JWT_SECRET"
    echo "      - STRIPE_SECRET_KEY"
    echo "      - STRIPE_PUBLIC_KEY"
else
    echo "⚠️  .env file already exists"
fi

echo ""
echo "✅ Backend setup complete!"
echo ""
echo "📝 Next steps:"
echo "   1. Edit .env file with your settings"
echo "   2. Ensure MongoDB is running"
echo "   3. Run: npm run dev"
echo ""
