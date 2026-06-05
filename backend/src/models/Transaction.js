const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    transactionId: {
      type: String,
      unique: true,
      required: true
    },
    fromUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    toUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    currency: {
      type: String,
      default: 'INR'
    },
    type: {
      type: String,
      enum: ['TRANSFER', 'PAYMENT', 'TOPUP', 'WITHDRAWAL', 'REFUND'],
      required: true
    },
    description: {
      type: String,
      default: ''
    },
    status: {
      type: String,
      enum: ['PENDING', 'COMPLETED', 'FAILED', 'CANCELLED'],
      default: 'PENDING'
    },
    paymentMethod: {
      type: String,
      enum: ['WALLET', 'CARD', 'BANK_TRANSFER', 'UPI', 'PAYPAL'],
      default: 'WALLET'
    },
    stripeTransactionId: {
      type: String,
      default: null
    },
    qrCodeId: {
      type: String,
      default: null
    },
    fee: {
      type: Number,
      default: 0
    },
    notes: String,
    failureReason: String,
    metadata: mongoose.Schema.Types.Mixed,
    completedAt: Date,
    cancellationReason: String
  },
  { timestamps: true }
);

transactionSchema.index({ fromUser: 1, createdAt: -1 });
transactionSchema.index({ toUser: 1, createdAt: -1 });
transactionSchema.index({ transactionId: 1 });
transactionSchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model('Transaction', transactionSchema);
