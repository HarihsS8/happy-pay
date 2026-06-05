# Happy Pay - Setup Guide

## Quick Start (5 minutes)

### Step 1: Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your values
# At minimum, set:
# - MONGODB_URI=mongodb://localhost:27017/happy-pay
# - JWT_SECRET=your_secret_key
# - STRIPE_SECRET_KEY=sk_test_xxx

# Start development server
npm run dev

# Server will run on http://localhost:5000
```

### Step 2: Mobile App Setup

```bash
# Navigate to mobile
cd mobile

# Install dependencies
npm install

# Update API URL in .env if needed (default: http://localhost:5000/api)

# Start Expo
npm start

# Choose platform:
# - Press 'a' for Android
# - Press 'i' for iOS
# - Press 'w' for Web
```

## Detailed Setup

### System Requirements

**For Backend:**
- Node.js 16+ (https://nodejs.org)
- MongoDB 4.4+ (https://www.mongodb.com/try/download/community)
- npm or yarn

**For Mobile:**
- Node.js 16+
- Android Studio (for Android) or Xcode (for iOS)
- Expo CLI: `npm install -g expo-cli`

### MongoDB Setup

#### Option 1: Local MongoDB

1. **Download and Install**
   - Visit: https://www.mongodb.com/try/download/community
   - Install for your OS

2. **Start MongoDB**
   ```bash
   # macOS with Homebrew
   brew services start mongodb-community

   # Windows (in MongoDB installation directory)
   mongod

   # Linux
   sudo systemctl start mongod
   ```

3. **Verify Connection**
   ```bash
   mongosh
   # Should connect to mongodb://localhost:27017
   ```

#### Option 2: MongoDB Atlas (Cloud)

1. **Create Account**
   - Go to: https://www.mongodb.com/cloud/atlas
   - Sign up for free account

2. **Create Cluster**
   - Create M0 (free) cluster
   - Add database user with password
   - Whitelist your IP

3. **Get Connection String**
   - Copy connection string from Atlas dashboard
   - Example: `mongodb+srv://user:password@cluster.mongodb.net/happy-pay?retryWrites=true&w=majority`

4. **Update .env**
   ```
   MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/happy-pay
   ```

### Stripe Setup

1. **Create Stripe Account**
   - Go to: https://stripe.com
   - Sign up for free account

2. **Get API Keys**
   - Go to Dashboard → API Keys
   - Copy Secret Key (sk_test_...) and Publishable Key (pk_test_...)

3. **Update .env**
   ```
   STRIPE_SECRET_KEY=sk_test_your_key_here
   STRIPE_PUBLIC_KEY=pk_test_your_key_here
   ```

4. **Test Payment**
   - Use test card: 4242 4242 4242 4242
   - Any future expiry date
   - Any 3-digit CVC

### Backend Configuration

#### .env File Template

```env
# Database
MONGODB_URI=mongodb://localhost:27017/happy-pay

# JWT
JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRY=7d

# Stripe
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_PUBLIC_KEY=pk_test_your_key

# Email (Optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# App
PORT=5000
NODE_ENV=development
APP_URL=http://localhost:5000

# Payment
MIN_TRANSFER_AMOUNT=1
MAX_TRANSFER_AMOUNT=100000
```

#### Start Backend

```bash
cd backend

# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

**Expected Output:**
```
🚀 Server running on port 5000
MongoDB Connected: localhost
```

### Mobile App Configuration

#### .env File

```env
API_URL=http://localhost:5000/api
```

#### For Android Emulator

The API URL should be:
```env
API_URL=http://10.0.2.2:5000/api
```

#### For iOS Simulator

The API URL should be:
```env
API_URL=http://localhost:5000/api
```

#### For Physical Device

Find your computer's IP:
```bash
# macOS/Linux
ifconfig | grep "inet " | grep -v 127.0.0.1

# Windows
ipconfig
```

Then use:
```env
API_URL=http://YOUR_IP:5000/api
```

#### Start Mobile App

```bash
cd mobile

# Start development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on Web
npm run web
```

### Testing the App

#### Create Test Account

1. Open mobile app
2. Tap "Create Account"
3. Fill in details:
   - Phone: 9876543210
   - Email: test@happypay.com
   - First Name: Test
   - Last Name: User
   - Password: TestPass123!

4. Tap "Create Account"

#### Test Money Transfer

1. Create another test account (different phone/email)
2. On first account:
   - Tap "Send Money"
   - Enter recipient phone
   - Enter amount (₹100)
   - Tap "Send Money"
3. Check both accounts' balances

#### Test QR Code

1. On receiving user's account:
   - Tap "Receive Money"
   - QR code is generated
2. On sending user's account:
   - Tap "Scan QR"
   - Scan the QR code
   - Enter amount
   - Confirm payment

#### Test Top-up

1. Tap "Add Money"
2. Select amount or enter custom
3. Tap "Proceed to Payment"
4. Use test card: 4242 4242 4242 4242
5. Wallet balance updates

## Troubleshooting

### Backend Won't Start

**Error: "Cannot find module"**
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

**Error: "ENOENT: no such file or directory"**
```bash
# Create missing directories
mkdir -p backend/src/{config,models,controllers,routes,middleware}
```

**Error: "MongoDB connection failed"**
```bash
# Check MongoDB is running
# macOS
brew services list

# Windows
sc query MongoDB

# Linux
sudo systemctl status mongod
```

### Mobile App Issues

**Blank screen after login**
- Check backend API is running
- Verify API_URL in .env is correct
- Check phone console for errors: Press 'j' in Expo terminal

**QR scanner not working**
- Grant camera permission when prompted
- On iOS: Check Settings → Privacy → Camera

**"Network request failed"**
```bash
# For Android emulator, use 10.0.2.2 instead of localhost
API_URL=http://10.0.2.2:5000/api

# Clear Expo cache
expo start -c
```

**Port already in use**
```bash
# Find process using port 5000
lsof -i :5000

# Kill process
kill -9 <PID>

# Or use different port
PORT=5001 npm run dev
```

## Environment Setup by OS

### macOS

```bash
# Install Node.js
brew install node

# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community

# Install Expo CLI
npm install -g expo-cli

# Verify installations
node --version
npm --version
expo --version
mongod --version
```

### Windows

1. **Node.js**
   - Download from https://nodejs.org
   - Run installer

2. **MongoDB**
   - Download from https://www.mongodb.com/try/download/community
   - Run installer
   - Start MongoDB Service (Win + R: services.msc)

3. **Expo CLI**
   ```bash
   npm install -g expo-cli
   ```

### Linux (Ubuntu)

```bash
# Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/5.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-5.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod

# Expo CLI
npm install -g expo-cli
```

## Next Steps

1. ✅ Backend and Mobile running
2. Create test accounts
3. Test core features:
   - Send money
   - Receive money
   - QR code transfer
   - Top-up wallet
4. Check transaction history
5. Explore profile settings

## Production Deployment

### Backend Deployment

**Option 1: Heroku**
```bash
# Install Heroku CLI
npm install -g heroku

# Login to Heroku
heroku login

# Create app
heroku create your-app-name

# Add MongoDB Atlas URL
heroku config:set MONGODB_URI=mongodb+srv://...

# Deploy
git push heroku main
```

**Option 2: DigitalOcean, AWS, Azure**
- Follow platform-specific deployment guides
- Use PM2 for process management
- Set up nginx as reverse proxy
- Use Let's Encrypt for HTTPS

### Mobile Deployment

**iOS App Store**
```bash
# Build for iOS
expo build:ios
```

**Google Play Store**
```bash
# Build for Android
expo build:android
```

See Expo documentation for complete deployment guide.

## Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Use MongoDB Atlas instead of local DB
- [ ] Enable HTTPS in production
- [ ] Set up environment variables on deployment platform
- [ ] Use API rate limiting
- [ ] Enable database backups
- [ ] Implement CORS properly
- [ ] Use strong passwords
- [ ] Enable 2FA for admin accounts
- [ ] Monitor API logs

## Support & Resources

- **Expo Documentation**: https://docs.expo.dev
- **React Native**: https://reactnative.dev
- **Express.js**: https://expressjs.com
- **MongoDB**: https://docs.mongodb.com
- **Stripe**: https://stripe.com/docs

---

Happy setting up! 🎉
