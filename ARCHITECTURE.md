# Happy Pay - Architecture & Design Guide

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Layer                          │
├──────────────────────┬──────────────────────────────────────┤
│  React Native App    │  Browser Web App (Future)           │
│  (Android/iOS)       │  (React)                            │
└──────────────────────┴──────────────────────────────────────┘
           │                              │
           └──────────────┬───────────────┘
                          │
                  HTTP/REST API
                   (axios/fetch)
                          │
           ┌──────────────┴───────────────┐
           │                              │
┌──────────────────────────────────────────────────────────────┐
│                    API Server Layer                           │
│                   (Express.js)                               │
├──────────────────────────────────────────────────────────────┤
│  Routes    │  Controllers  │  Middleware  │  Services        │
│  /auth     │  authCtrl     │  auth        │  api services    │
│  /wallet   │  walletCtrl   │  validation  │  stripe service  │
│  /qr       │  qrCtrl       │  cors        │  qr service      │
└──────────────────────────────────────────────────────────────┘
           │                              │
           └──────────────┬───────────────┘
                          │
                ┌─────────┼─────────┐
                │         │         │
      ┌─────────┴──┐  ┌──┴────────┐  ┌───────────┐
      │  MongoDB   │  │  Stripe   │  │ Node Mail │
      │  Database  │  │  Payments │  │   (Email) │
      └────────────┘  └───────────┘  └───────────┘
```

## Data Flow

### User Registration
```
Mobile App
    │
    ├─ POST /auth/register
    │
Server (authController)
    ├─ Validate input
    ├─ Check existing user
    ├─ Hash password (bcrypt)
    ├─ Create User in MongoDB
    ├─ Create Wallet in MongoDB
    ├─ Generate JWT token
    │
    └─> Response with token
    
Mobile App
    └─ Save token to AsyncStorage
```

### Money Transfer
```
Mobile App (Sender)
    │
    ├─ POST /wallet/transfer
    │
Server (walletController)
    ├─ Authenticate (middleware)
    ├─ Get sender's wallet
    ├─ Check balance >= amount
    ├─ Get recipient user
    ├─ Get recipient wallet
    ├─ Create Transaction record
    ├─ Deduct from sender wallet
    ├─ Add to recipient wallet
    ├─ Update transaction stats
    │
    └─> Response with transaction
    
Mobile App (Receiver)
    └─ Refresh wallet (manual or auto)
```

### QR Code Payment
```
Receiver
    │
    ├─ POST /qr/generate
    │
Server
    ├─ Create QR code record
    ├─ Generate QR image (qrcode lib)
    └─> Return QR image + QR ID

Sender
    │
    ├─ GET /camera (mobile)
    ├─ Scan QR code
    ├─ Parse QR data
    │
    ├─ POST /qr/pay
    │
Server
    ├─ Verify QR code exists & not expired
    ├─ Check sender balance
    ├─ Create transaction
    ├─ Update wallets
    ├─ Mark QR as used
    │
    └─> Payment confirmation

Receiver
    └─ Auto-refresh wallet (polling or websocket - future)
```

### Card Top-up (Stripe)
```
Mobile App
    │
    ├─ User enters amount
    ├─ Tap "Proceed to Payment"
    │
    └─> Stripe Payment Modal

User
    │
    ├─ Enter card details
    ├─ Authenticate
    │
    └─> Stripe Process

Server Webhook (Future)
    │
    ├─ Receive payment confirmation
    ├─ Credit user wallet
    ├─ Create TOPUP transaction
    │
    └─> Send confirmation

Mobile App
    └─ Update wallet balance
```

## Authentication Flow

```
Client                          Server

1. Register/Login
   │
   └─> POST /auth/register
        or /auth/login
                              Check credentials/
                              Create user
                                  │
                              Generate JWT
                                  │
                          <───────┤
                          Return {token, user}

2. Store Token
   AsyncStorage.setItem('userToken', token)

3. API Requests
   Header: {Authorization: 'Bearer token'}
   
   │
   └─> GET /api/wallet
                              Verify JWT
                              (middleware)
                                  │
                          Check expiry
                          Check signature
                                  │
                          <───────┤ ✓ Valid
                          
                          Process request
                              │
                          Return data

4. Token Expiry
   JWT expires after 7 days
   User must re-login
```

## Database Schema Relationships

```
User (1) ──── (1) Wallet
  │
  ├─── (1:Many) ─── Transactions (as sender)
  │
  └─── (1:Many) ─── Transactions (as receiver)

QRCode
  ├─── (Many:1) ─── User
  └─── (Many:1) ─── Transaction (optional)
```

## Security Architecture

```
┌─────────────────────────────────────────┐
│         Request Layer                    │
├─────────────────────────────────────────┤
│ 1. CORS Validation                       │
│ 2. Rate Limiting (future)                │
│ 3. Input Validation                      │
└─────────────────────────────────────────┘
           │
           ├─> Invalid
           │
           ▼
┌─────────────────────────────────────────┐
│      Authentication Layer                │
├─────────────────────────────────────────┤
│ 1. JWT Token Verification                │
│ 2. Token Signature Check                 │
│ 3. Token Expiry Check                    │
└─────────────────────────────────────────┘
           │
           ├─> Invalid/Expired
           │
           ▼
┌─────────────────────────────────────────┐
│    Authorization Layer                   │
├─────────────────────────────────────────┤
│ 1. User ID Match                         │
│ 2. Resource Ownership                    │
│ 3. Permission Check                      │
└─────────────────────────────────────────┘
           │
           ├─> Unauthorized
           │
           ▼
┌─────────────────────────────────────────┐
│    Business Logic Layer                  │
├─────────────────────────────────────────┤
│ 1. Balance Verification                  │
│ 2. Transaction Validation                │
│ 3. Data Integrity Check                  │
└─────────────────────────────────────────┘
           │
           ├─> Invalid
           │
           ▼
┌─────────────────────────────────────────┐
│     Data Access Layer                    │
├─────────────────────────────────────────┤
│ 1. Database Query                        │
│ 2. Transaction Management                │
│ 3. Rollback on Error                     │
└─────────────────────────────────────────┘
```

## Error Handling

```
Request
   │
   ├─ Input Validation Error
   │  └─> 400 Bad Request
   │
   ├─ Authentication Error
   │  ├─> 401 Unauthorized (No token)
   │  └─> 401 Invalid Token
   │
   ├─ Authorization Error
   │  └─> 403 Forbidden
   │
   ├─ Resource Not Found
   │  └─> 404 Not Found
   │
   ├─ Business Logic Error
   │  ├─> 400 Insufficient Balance
   │  ├─> 400 Invalid Amount
   │  ├─> 404 User Not Found
   │  └─> 409 User Already Exists
   │
   └─ Server Error
      ├─> 500 Internal Server Error
      └─> 503 Service Unavailable
```

## Transaction States

```
PENDING ──> COMPLETED
    │           │
    │           └─> User wallet updated
    │               Transaction recorded
    │
    └──> FAILED
         ├─ Insufficient balance
         ├─ Network error
         ├─ API error
         │
         └─> Transaction logged
             User notified

    └──> CANCELLED
         User initiated cancellation
         (within time window)
```

## Scalability Considerations

### Current Limitations
- Single MongoDB instance
- No database replication
- No caching layer
- No message queue

### Scaling Plan
1. **Database**: MongoDB replica set / Sharding
2. **Cache**: Redis for frequent queries
3. **Queue**: RabbitMQ/Bull for async tasks
4. **Load Balancer**: NGINX for API distribution
5. **API Gateway**: Kong/AWS API Gateway
6. **Microservices**: Separate services for auth, wallet, payments

### Performance Optimization
```
┌──────────────────────────────────────┐
│         Client Request               │
└──────────────────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│   CDN (Static Assets)                │
└──────────────────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│  Load Balancer (NGINX/HAProxy)       │
└──────────────────────────────────────┘
           │
    ┌──────┼──────┐
    │      │      │
    ▼      ▼      ▼
┌─────┐ ┌─────┐ ┌─────┐
│API-1│ │API-2│ │API-3│ (Horizontal scaling)
└─────┘ └─────┘ └─────┘
    │      │      │
    └──────┼──────┘
           │
           ▼
┌──────────────────────────────────────┐
│   Redis Cache Layer                  │
└──────────────────────────────────────┘
           │
           ▼
┌──────────────────────────────────────┐
│   MongoDB Replica Set                │
│   (Primary + Secondaries)            │
└──────────────────────────────────────┘
```

## Deployment Architecture

```
Local Development
  ├─ Frontend: npm start
  ├─ Backend: npm run dev
  └─ Database: MongoDB local

Docker Compose (Testing)
  ├─ Container: Backend
  ├─ Container: MongoDB
  └─ Network: happy-pay-network

Production (Cloud)
  ├─ CDN: CloudFront/Cloudflare
  ├─ Frontend: AWS S3 / Vercel
  ├─ Backend: AWS EC2 / Heroku / DigitalOcean
  │  └─ Load Balancer: ELB / NGINX
  ├─ Database: AWS RDS / MongoDB Atlas
  ├─ Cache: AWS ElastiCache / Redis Cloud
  └─ Logging: CloudWatch / Datadog
```

## Future Enhancements

### Phase 2
- [ ] WebSocket for real-time updates
- [ ] Scheduled transfers
- [ ] Bill payment integration
- [ ] Multiple payment gateways

### Phase 3
- [ ] Investment features
- [ ] Crypto integration
- [ ] Machine learning for fraud detection
- [ ] Advanced analytics dashboard

### Phase 4
- [ ] Multi-currency support
- [ ] Global expansion
- [ ] OpenAPI for third-parties
- [ ] Microservices architecture

---

For implementation details, see respective component files in the codebase.
