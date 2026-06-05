const mongoose = require('mongoose');

const walletSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true
    },
    balance: {
      type: Number,
      default: 0,
      min: 0
    },
    currency: {
      type: String,
      default: 'INR'
    },
    accountNumber: {
      type: String,
      unique: true,
      sparse: true
    },
    ifscCode: {
      type: String,
      default: null
    },
    bankName: {
      type: String,
      default: null
    },
    kyc: {
      verified: { type: Boolean, default: false },
      verificationDate: Date
    },
    linkedCards: [
      {
        cardId: String,
        lastFour: String,
        cardType: String, // 'credit' or 'debit'
        expiryMonth: Number,
        expiryYear: Number,
        isDefault: Boolean,
        addedAt: { type: Date, default: Date.now }
      }
    ],
    freezeBalance: {
      type: Number,
      default: 0
    },
    totalTransactions: {
      type: Number,
      default: 0
    },
    lastTransactionAt: Date
  },
  { timestamps: true }
);

module.exports = mongoose.model('Wallet', walletSchema);
