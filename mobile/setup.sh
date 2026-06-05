#!/bin/bash

# Happy Pay Mobile App Installation Script

echo "🚀 Happy Pay - Mobile App Setup"
echo "=================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    echo "   Visit: https://nodejs.org"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"

# Check if Expo CLI is installed
if ! command -v expo &> /dev/null; then
    echo ""
    echo "📦 Installing Expo CLI globally..."
    npm install -g expo-cli
fi

echo "✅ Expo CLI version: $(expo --version)"

# Install dependencies
echo ""
echo "📦 Installing project dependencies..."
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
    cp .env .env 2>/dev/null || echo "API_URL=http://localhost:5000/api" > .env
    echo "✅ Created .env file"
    echo "   📝 Update API_URL based on your setup:"
    echo "      - Local: http://localhost:5000/api"
    echo "      - Android Emulator: http://10.0.2.2:5000/api"
    echo "      - Physical Device: http://YOUR_IP:5000/api"
else
    echo "⚠️  .env file already exists"
fi

echo ""
echo "✅ Mobile app setup complete!"
echo ""
echo "📝 Next steps:"
echo "   1. Edit .env with correct API_URL"
echo "   2. Ensure backend is running"
echo "   3. Run: npm start"
echo ""
