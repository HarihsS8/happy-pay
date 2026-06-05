const QRCode = require('../models/QRCode');
const Transaction = require('../models/Transaction');
const Wallet = require('../models/Wallet');
const User = require('../models/User');
const QRCodeLib = require('qrcode');
const { v4: uuidv4 } = require('uuid');

// Generate QR code for receiving money
exports.generateReceiveQR = async (req, res) => {
  try {
    const { amount, description } = req.body;

    const user = await User.findById(req.userId);
    const qrId = `QR-${Date.now()}-${uuidv4()}`;

    const qrData = {
      type: 'RECEIVE_MONEY',
      qrId,
      userId: req.userId,
      userUPI: user.upiId,
      amount: amount || null,
      timestamp: new Date().toISOString()
    };

    const qrCodeString = JSON.stringify(qrData);
    const qrImage = await QRCodeLib.toDataURL(qrCodeString, { errorCorrectionLevel: 'H' });

    const qrCode = new QRCode({
      qrId,
      userId: req.userId,
      type: 'RECEIVE_MONEY',
      amount: amount || null,
      description,
      qrData: qrImage,
      expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
    });

    await qrCode.save();

    res.json({
      qrId,
      qrImage,
      upi: user.upiId,
      amount: amount || 'Any',
      description
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Process payment via QR code
exports.payViaQR = async (req, res) => {
  try {
    const { qrId, amount } = req.body;

    const qrCode = await QRCode.findOne({ qrId });

    if (!qrCode) {
      return res.status(404).json({ message: 'QR code not found or expired' });
    }

    if (qrCode.expiresAt < new Date()) {
      return res.status(400).json({ message: 'QR code has expired' });
    }

    // Check sender wallet
    const senderWallet = await Wallet.findOne({ userId: req.userId });
    if (senderWallet.balance < amount) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }

    // Create transaction
    const transaction = new Transaction({
      transactionId: `TXN-${Date.now()}-${uuidv4()}`,
      fromUser: req.userId,
      toUser: qrCode.userId,
      amount,
      type: 'PAYMENT',
      paymentMethod: 'UPI',
      qrCodeId: qrId,
      status: 'COMPLETED',
      completedAt: new Date()
    });

    await transaction.save();

    // Update wallets
    senderWallet.balance -= amount;
    senderWallet.totalTransactions += 1;
    senderWallet.lastTransactionAt = new Date();
    await senderWallet.save();

    const recipientWallet = await Wallet.findOne({ userId: qrCode.userId });
    recipientWallet.balance += amount;
    recipientWallet.totalTransactions += 1;
    recipientWallet.lastTransactionAt = new Date();
    await recipientWallet.save();

    // Mark QR as used
    qrCode.isUsed = true;
    qrCode.transactionId = transaction._id;
    await qrCode.save();

    res.json({
      message: 'Payment successful via QR code',
      transaction,
      newBalance: senderWallet.balance
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get QR code history
exports.getQRHistory = async (req, res) => {
  try {
    const qrCodes = await QRCode.find({ userId: req.userId })
      .sort({ createdAt: -1 })
      .limit(50);

    res.json(qrCodes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
