const mongoose = require('mongoose');

const qrCodeSchema = new mongoose.Schema(
  {
    qrId: {
      type: String,
      unique: true,
      required: true
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    type: {
      type: String,
      enum: ['RECEIVE_MONEY', 'PAYMENT_REQUEST'],
      required: true
    },
    amount: {
      type: Number,
      default: null
    },
    description: String,
    qrData: String,
    transactionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Transaction',
      default: null
    },
    isUsed: {
      type: Boolean,
      default: false
    },
    expiresAt: Date,
    metadata: mongoose.Schema.Types.Mixed
  },
  { timestamps: true }
);

module.exports = mongoose.model('QRCode', qrCodeSchema);
