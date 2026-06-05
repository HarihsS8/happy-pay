# Happy Pay - API Testing Guide

This collection contains API test requests for Happy Pay payment application.

## Variables

Set these in your HTTP client (Postman, VSCode REST Client, Insomnia):

```
@baseUrl = http://localhost:5000/api
@token = your_jwt_token_here
@userId = user_id_from_response
@phoneOrUPI = 9876543210
```

## Authentication Endpoints

### Register User

```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "phone": "9876543210",
  "email": "john@happypay.com",
  "firstName": "John",
  "lastName": "Doe",
  "password": "JohnDoe123!",
  "confirmPassword": "JohnDoe123!"
}
```

### Login User

```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@happypay.com",
  "password": "JohnDoe123!"
}
```

Response includes JWT token - copy and use in Authorization header

### Get Profile

```http
GET http://localhost:5000/api/auth/profile
Authorization: Bearer YOUR_JWT_TOKEN
```

### Update Profile

```http
PUT http://localhost:5000/api/auth/profile
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "profilePicture": "https://example.com/pic.jpg"
}
```

## Wallet Endpoints

### Get Wallet Details

```http
GET http://localhost:5000/api/wallet
Authorization: Bearer YOUR_JWT_TOKEN
```

### Top-up Wallet (Add Money)

```http
POST http://localhost:5000/api/wallet/topup
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "amount": 500,
  "paymentMethodId": "pm_1234567890"
}
```

Note: paymentMethodId comes from Stripe

### Transfer Money

```http
POST http://localhost:5000/api/wallet/transfer
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "toPhoneOrUPI": "9876543210",
  "amount": 250,
  "description": "Payment for lunch"
}
```

### Get Transaction History

```http
GET http://localhost:5000/api/wallet/transactions?limit=50&skip=0
Authorization: Bearer YOUR_JWT_TOKEN

# With filter by type
GET http://localhost:5000/api/wallet/transactions?limit=50&skip=0&type=TRANSFER
Authorization: Bearer YOUR_JWT_TOKEN
```

Query Parameters:
- `limit`: Number of transactions (default: 50)
- `skip`: Offset for pagination (default: 0)
- `type`: TRANSFER, PAYMENT, TOPUP, WITHDRAWAL, REFUND (optional)

### Withdraw to Bank

```http
POST http://localhost:5000/api/wallet/withdraw
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "amount": 1000,
  "bankAccountId": "ACCOUNT_123456"
}
```

## QR Code Endpoints

### Generate Receive QR Code

```http
POST http://localhost:5000/api/qr/generate
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "amount": 500,
  "description": "Payment for project"
}
```

### Pay via QR Code

```http
POST http://localhost:5000/api/qr/pay
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "qrId": "QR-1234567890-abcd",
  "amount": 500
}
```

### Get QR Code History

```http
GET http://localhost:5000/api/qr/history
Authorization: Bearer YOUR_JWT_TOKEN
```

## Testing Workflow

### 1. Create Two Test Accounts

**Account 1:**
```json
{
  "phone": "9876543210",
  "email": "user1@happypay.com",
  "firstName": "User",
  "lastName": "One",
  "password": "Test@123456"
}
```

**Account 2:**
```json
{
  "phone": "9876543211",
  "email": "user2@happypay.com",
  "firstName": "User",
  "lastName": "Two",
  "password": "Test@123456"
}
```

### 2. Test Money Transfer

1. Login as User 1 (get token)
2. Transfer ₹100 to User 1's phone number
3. Check User 1's wallet balance
4. Verify transaction in history

### 3. Test QR Code Payment

1. Login as User 2 (get token)
2. Generate QR code for ₹200
3. Login as User 1
4. Pay via QR code with ₹200
5. Verify both wallets updated

### 4. Test Top-up

1. Use Stripe test card: 4242 4242 4242 4242
2. Top-up wallet with ₹1000
3. Verify wallet balance increased

## Error Responses

### Unauthorized (401)
```json
{
  "message": "No token provided"
}
```

### Bad Request (400)
```json
{
  "message": "Invalid transfer details"
}
```

### Server Error (500)
```json
{
  "message": "error message"
}
```

## Test Data

### Test Cards (Stripe)
- **Visa**: 4242 4242 4242 4242
- **Visa (Debit)**: 4000 0566 5566 5556
- **Mastercard**: 5555 5555 5555 4444
- **Amex**: 3782 822463 10005

All test cards:
- Expiry: Any future date (e.g., 12/25)
- CVC: Any 3-digit number (e.g., 123)

### Test UPI IDs
- User 1: 9876543210@happypay
- User 2: 9876543211@happypay

## Performance Testing

### Load Test - Create 100 Transactions

```bash
for i in {1..100}; do
  curl -X POST http://localhost:5000/api/wallet/transfer \
    -H "Authorization: Bearer $TOKEN" \
    -H "Content-Type: application/json" \
    -d "{\"toPhoneOrUPI\": \"9876543211\", \"amount\": $((RANDOM % 1000))}"
done
```

## Monitoring

### Check API Health

```http
GET http://localhost:5000/health
```

### View MongoDB

```bash
# Connect to local MongoDB
mongosh

# View databases
show dbs

# Use happy-pay database
use happy-pay

# View collections
show collections

# Count users
db.users.countDocuments()

# View transactions
db.transactions.find().limit(10)
```

## Postman Collection

Import the endpoints above into Postman:
1. Create new Collection: "Happy Pay"
2. Create folders: Auth, Wallet, QR
3. Add requests to respective folders
4. Set Authorization header with Bearer token
5. Use environment variables for baseUrl and token

## REST Client Extension (VSCode)

Create file: `api-test.http`

```http
@baseUrl = http://localhost:5000/api
@token = 

### Register
POST {{baseUrl}}/auth/register
Content-Type: application/json

{
  "phone": "9876543210",
  "email": "john@happypay.com",
  "firstName": "John",
  "lastName": "Doe",
  "password": "JohnDoe123!",
  "confirmPassword": "JohnDoe123!"
}

### Login
@token = 
POST {{baseUrl}}/auth/login
Content-Type: application/json

{
  "email": "john@happypay.com",
  "password": "JohnDoe123!"
}

### Get Wallet
GET {{baseUrl}}/wallet
Authorization: Bearer {{token}}

### Transfer Money
POST {{baseUrl}}/wallet/transfer
Authorization: Bearer {{token}}
Content-Type: application/json

{
  "toPhoneOrUPI": "9876543211",
  "amount": 250,
  "description": "Test transfer"
}
```

---

For more help, see SETUP.md or README.md
