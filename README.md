# Happy Pay - Mobile Payment App 💳

A full-featured payment application similar to Google Pay for real money transactions with send/receive money, QR code payments, and wallet management.

## 📋 Project Structure

```
happy-pay/
├── backend/                 # Node.js/Express API
│   ├── src/
│   │   ├── config/         # Database & Stripe configuration
│   │   ├── models/         # MongoDB schemas
│   │   ├── controllers/    # Business logic
│   │   ├── routes/         # API endpoints
│   │   ├── middleware/     # Auth & validation
│   │   └── server.js       # Main server file
│   ├── package.json
│   └── .env.example
│
└── mobile/                  # React Native App (Expo)
    ├── src/
    │   ├── screens/        # App screens
    │   ├── context/        # Auth context
    │   ├── services/       # API services
    │   └── components/     # Reusable components
    ├── App.js             # App entry point
    ├── Navigation.js      # App navigation
    ├── package.json
    └── app.json
```

## ✨ Key Features

### User Management
- ✅ User registration & login (JWT)
- ✅ Profile management
- ✅ KYC verification support
- ✅ Device token management

### Wallet Management
- ✅ Check wallet balance
- ✅ View available & frozen balance
- ✅ Complete transaction history
- ✅ Bank account details

### Money Transfer
- ✅ Send money to other users (via phone/UPI)
- ✅ Instant transfer processing
- ✅ Transaction descriptions/notes
- ✅ Automatic wallet updates

### Payment Processing
- ✅ **Card top-up via Stripe** 💳
- ✅ **Bank withdrawal** 🏦
- ✅ **Real money transactions** 💰
- ✅ Payment status tracking

### QR Code Features
- ✅ Generate receive money QR codes
- ✅ Scan QR codes to send money
- ✅ QR code expiration management
- ✅ QR code history tracking
- ✅ Share QR via social media

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **Authentication**: JWT
- **Payment**: Stripe API
- **Security**: Bcrypt, CORS

### Mobile
- **Framework**: React Native (Expo)
- **Navigation**: React Navigation
- **State**: Context API
- **QR**: react-native-qrcode-svg & expo-camera
- **Storage**: AsyncStorage

## 🚀 Quick Start

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your config
npm run dev
# Server runs on http://localhost:5000
```

### Mobile
```bash
cd mobile
npm install
npm start
# Press 'a' for Android or 'i' for iOS
```

See [SETUP.md](SETUP.md) for detailed instructions.

## 📱 Main Features

### Dashboard
- Real-time wallet balance
- Quick action buttons
- Transaction statistics
- Last transaction info

### Send Money
- Send via phone number or UPI
- Add transaction description
- Instant balance update
- Confirmation with transaction ID

### Receive Money
- Generate unique QR codes
- Share UPI ID
- Copy to clipboard
- QR code expiration (30 days)

### Scan & Pay
- Real-time QR scanner
- Camera permission handling
- Amount input before payment
- Instant payment confirmation

### Top-up Wallet
- Quick amount selection (₹100, 500, 1000, 5000)
- Custom amount input
- Card payment via Stripe
- Instant wallet credit

### Withdraw
- Bank account details entry
- IFSC code validation
- Processing status (1-2 business days)
- Frozen balance during processing

### Transaction History
- Complete transaction list
- Filter by type
- View sender/receiver details
- Download transaction reports (future)

## 🔐 Security

- ✅ JWT-based authentication
- ✅ Password hashing (bcrypt)
- ✅ Protected API routes
- ✅ Unique transaction IDs
- ✅ Frozen balance for pending transfers
- ✅ Rate limiting ready

## 📊 Database Models

**User**: Phone, Email, Name, Password (hashed), UPI ID, KYC status
**Wallet**: Balance, Frozen balance, Bank details, Linked cards
**Transaction**: Sender, Receiver, Amount, Type, Status, Payment method
**QRCode**: User, Type, Amount, QR data, Expiration, Usage status

## 💳 Real Money Integration

### Stripe Setup
1. Create account at https://stripe.com
2. Get API keys
3. Add to .env:
   ```
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_PUBLIC_KEY=pk_test_...
   ```

### Test Payments
- Card: 4242 4242 4242 4242
- Expiry: 12/25
- CVC: 123

## 🧪 Testing

```bash
# Create test account
Phone: 9876543210
Email: test@happypay.com
Password: TestPass123!

# Test transfer between accounts
# Test QR code payment flow
# Test card top-up
# Test wallet withdrawal
```

## 📈 Future Enhancements

- [ ] Razorpay integration
- [ ] Scheduled transfers
- [ ] Bill payments
- [ ] Investment features
- [ ] Transaction alerts
- [ ] Advanced analytics
- [ ] Multiple currencies

## 🐛 Troubleshooting

**Backend won't start**: Check MongoDB connection
```bash
mongod  # Start MongoDB first
```

**Mobile API errors**: Verify API_URL in .env matches backend
```bash
# Android emulator: API_URL=http://10.0.2.2:5000/api
# iOS simulator: API_URL=http://localhost:5000/api
```

**Clear Expo cache**
```bash
expo start -c
```

## 📝 API Documentation

See [SETUP.md](SETUP.md) for complete API documentation with examples.

### Quick API Examples

**Register**
```bash
POST /api/auth/register
{
  "phone": "9876543210",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe",
  "password": "securepass123",
  "confirmPassword": "securepass123"
}
```

**Send Money**
```bash
POST /api/wallet/transfer
Authorization: Bearer token
{
  "toPhoneOrUPI": "9876543210",
  "amount": 500,
  "description": "Lunch payment"
}
```

## 📞 Support

- Check [SETUP.md](SETUP.md) for detailed setup
- Review troubleshooting section
- Check console logs for errors

## 📄 License

MIT License - Open source for learning and development

## 🙏 Acknowledgments

- Stripe for payments
- MongoDB for database
- Expo for React Native
- Open source community

---

**Happy Pay** - Secure, Fast, Easy Payments 🎉
