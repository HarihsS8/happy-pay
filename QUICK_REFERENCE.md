# Happy Pay - Quick Reference

## Project URLs

- **Backend API**: `http://localhost:5000`
- **API Docs**: See `API_TESTING.md`
- **Mobile**: Expo `npm start`

## File Structure

```
backend/
├── src/
│   ├── server.js          # Entry point
│   ├── config/
│   │   ├── database.js    # MongoDB connection
│   │   └── stripe.js      # Stripe client
│   ├── models/
│   │   ├── User.js
│   │   ├── Wallet.js
│   │   ├── Transaction.js
│   │   └── QRCode.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── walletController.js
│   │   └── qrController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── walletRoutes.js
│   │   └── qrRoutes.js
│   └── middleware/
│       └── auth.js        # JWT verification
├── package.json
└── .env.example

mobile/
├── src/
│   ├── screens/
│   │   ├── LoginScreen.js
│   │   ├── RegisterScreen.js
│   │   ├── HomeScreen.js
│   │   ├── SendMoneyScreen.js
│   │   ├── ReceiveMoneyScreen.js
│   │   ├── ScanQRScreen.js
│   │   ├── TopUpScreen.js
│   │   ├── WithdrawScreen.js
│   │   ├── TransactionHistoryScreen.js
│   │   └── ProfileScreen.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── services/
│   │   └── api.js
│   └── components/
├── App.js
├── Navigation.js
├── app.json
└── package.json
```

## Essential Commands

### Backend
```bash
cd backend
npm install                # Install dependencies
npm run dev               # Start development
npm start                 # Start production
```

### Mobile
```bash
cd mobile
npm install               # Install dependencies
npm start                 # Start Expo
npm run android           # Android emulator
npm run ios               # iOS simulator
npm run web               # Web browser
```

### Full Stack Setup
```bash
bash setup.sh             # One-command setup
# or
docker-compose up         # With Docker
```

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/happy-pay
JWT_SECRET=your_secret_key
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_PUBLIC_KEY=pk_test_xxx
PORT=5000
```

### Mobile (.env)
```
API_URL=http://localhost:5000/api
# Android: http://10.0.2.2:5000/api
# Device: http://YOUR_IP:5000/api
```

## Key Features

| Feature | Status | File |
|---------|--------|------|
| User Auth | ✅ | authController.js |
| Wallet | ✅ | walletController.js |
| Money Transfer | ✅ | walletController.js |
| QR Codes | ✅ | qrController.js |
| Card Payment | ✅ (Stripe) | walletController.js |
| Bank Withdrawal | ✅ | walletController.js |
| Mobile UI | ✅ | screens/*.js |
| Real Money | ✅ | Stripe integration |

## API Endpoints Summary

### Auth (No Token Required)
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get profile (Token required)
- `PUT /api/auth/profile` - Update profile (Token required)

### Wallet (Token Required)
- `GET /api/wallet` - Get balance
- `POST /api/wallet/topup` - Add money
- `POST /api/wallet/transfer` - Send money
- `GET /api/wallet/transactions` - History
- `POST /api/wallet/withdraw` - Withdraw

### QR (Token Required)
- `POST /api/qr/generate` - Create QR code
- `POST /api/qr/pay` - Pay via QR
- `GET /api/qr/history` - QR history

## Database Models

### User
```javascript
{
  phone: String (unique),
  email: String (unique),
  firstName: String,
  lastName: String,
  password: String (hashed),
  upiId: String,
  kycVerified: Boolean,
  isActive: Boolean
}
```

### Wallet
```javascript
{
  userId: ObjectId,
  balance: Number,
  freezeBalance: Number,
  totalTransactions: Number,
  linkedCards: Array
}
```

### Transaction
```javascript
{
  transactionId: String (unique),
  fromUser: ObjectId,
  toUser: ObjectId,
  amount: Number,
  type: String (TRANSFER|PAYMENT|TOPUP|WITHDRAWAL),
  status: String (PENDING|COMPLETED|FAILED),
  paymentMethod: String
}
```

## Testing

### Create Test Account
```
Phone: 9876543210
Email: test@happypay.com
Password: TestPass123!
```

### Test Stripe Card
```
Number: 4242 4242 4242 4242
Expiry: 12/25
CVC: 123
```

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| `Cannot find module 'express'` | `npm install` |
| `ENOENT: no such file or directory` | `mkdir -p src/{config,models,controllers}` |
| `MongoDB connection failed` | Start MongoDB: `mongod` |
| `Port 5000 in use` | `kill -9 $(lsof -t -i :5000)` |
| Mobile can't reach API | Check API_URL in .env for your setup |
| Expo camera not working | Grant camera permission in settings |
| Token invalid/expired | Re-login to get new token |

## Security Checklist

- ✅ Passwords hashed with bcrypt
- ✅ JWT for authentication
- ✅ Protected API routes
- ✅ CORS enabled
- ✅ Input validation
- ✅ Unique transaction IDs
- ⏳ Rate limiting (future)
- ⏳ API versioning (future)
- ⏳ Audit logging (future)

## Performance Tips

1. **Mobile**: Enable production builds for production
2. **Backend**: Use clustering for multiple cores
3. **Database**: Add indexes on frequently queried fields
4. **Caching**: Add Redis for session storage
5. **API**: Implement pagination for large datasets

## Monitoring

### Backend Logs
```bash
# Development
npm run dev              # Shows logs in real-time

# Production
tail -f logs/app.log
```

### Database Queries
```bash
# Connect to MongoDB
mongosh
use happy-pay
db.transactions.find().sort({createdAt: -1}).limit(10)
```

## Deployment Checklist

- [ ] Change JWT_SECRET to random value
- [ ] Set NODE_ENV=production
- [ ] Use environment-specific URLs
- [ ] Enable HTTPS
- [ ] Set up MongoDB backups
- [ ] Configure rate limiting
- [ ] Enable CORS properly
- [ ] Add error logging service
- [ ] Set up monitoring/alerts
- [ ] Test all payment flows

## Useful Links

- **Express Documentation**: https://expressjs.com/en/api.html
- **MongoDB Documentation**: https://docs.mongodb.com
- **Stripe API Docs**: https://stripe.com/docs/api
- **React Native Docs**: https://reactnative.dev/docs
- **Expo Documentation**: https://docs.expo.dev

## Support

1. Check README.md for overview
2. See SETUP.md for detailed setup
3. Review API_TESTING.md for API examples
4. Check ARCHITECTURE.md for system design
5. Check browser/app console for errors

## Development Workflow

### 1. Feature Development
```bash
# Create feature branch
git checkout -b feature/feature-name

# Make changes
# Test locally
# Commit
git add .
git commit -m "Add feature description"

# Push
git push origin feature/feature-name
```

### 2. Testing
```bash
# Backend
npm test

# Mobile
npm test
```

### 3. Deployment
```bash
# Staging
npm run build
npm run test:staging

# Production
npm run build:prod
npm run deploy
```

## Version History

- **v1.0.0** (Current)
  - User authentication
  - Wallet management
  - Money transfer
  - QR code payments
  - Card top-up
  - Bank withdrawal

---

Last Updated: 2024
For more information, see the respective documentation files.
