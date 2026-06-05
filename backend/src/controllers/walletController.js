const Wallet = require('../models/Wallet');
const Transaction = require('../models/Transaction');
const User = require('../models/User');
const stripe = require('../config/stripe');
const { v4: uuidv4 } = require('uuid');

// Get wallet balance
exports.getWallet = async (req, res) => {
  try {
    const wallet = await Wallet.findOne({ userId: req.userId });

    if (!wallet) {
      return res.status(404).json({ message: 'Wallet not found' });
    }

    res.json({
      balance: wallet.balance,
      currency: wallet.currency,
      accountNumber: wallet.accountNumber,
      freezeBalance: wallet.freezeBalance,
      availableBalance: wallet.balance - wallet.freezeBalance,
      totalTransactions: wallet.totalTransactions
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add money to wallet (Top-up from card)
exports.topUpWallet = async (req, res) => {
  try {
    const { amount, paymentMethodId } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid amount' });
    }

    const user = await User.findById(req.userId);
    const wallet = await Wallet.findOne({ userId: req.userId });

    if (!wallet) {
      return res.status(404).json({ message: 'Wallet not found' });
    }

    // Create Stripe charge
    const charge = await stripe.charges.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'inr',
      source: paymentMethodId,
      description: `Wallet Top-up for ${user.email}`
    });

    // Create transaction record
    const transaction = new Transaction({
      transactionId: `TXN-${Date.now()}-${uuidv4()}`,
      fromUser: req.userId,
      toUser: null,
      amount,
      type: 'TOPUP',
      paymentMethod: 'CARD',
      status: 'COMPLETED',
      stripeTransactionId: charge.id,
      completedAt: new Date()
    });

    await transaction.save();

    // Update wallet balance
    wallet.balance += amount;
    wallet.totalTransactions += 1;
    wallet.lastTransactionAt = new Date();
    await wallet.save();

    res.json({
      message: 'Wallet topped up successfully',
      transaction: transaction,
      newBalance: wallet.balance
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Transfer money to another user
exports.transferMoney = async (req, res) => {
  try {
    const { toPhoneOrUPI, amount, description } = req.body;

    if (!toPhoneOrUPI || !amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid transfer details' });
    }

    if (amount < 1 || amount > 100000) {
      return res.status(400).json({ message: 'Transfer amount must be between ₹1 and ₹100,000' });
    }

    const fromWallet = await Wallet.findOne({ userId: req.userId });
    if (fromWallet.balance < amount) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }

    // Find recipient
    const recipient = await User.findOne({
      $or: [{ phone: toPhoneOrUPI }, { upiId: toPhoneOrUPI }]
    });

    if (!recipient) {
      return res.status(404).json({ message: 'Recipient not found' });
    }

    if (recipient._id.toString() === req.userId.toString()) {
      return res.status(400).json({ message: 'Cannot transfer to yourself' });
    }

    const toWallet = await Wallet.findOne({ userId: recipient._id });

    // Create transaction
    const transaction = new Transaction({
      transactionId: `TXN-${Date.now()}-${uuidv4()}`,
      fromUser: req.userId,
      toUser: recipient._id,
      amount,
      type: 'TRANSFER',
      description,
      paymentMethod: 'WALLET',
      status: 'COMPLETED',
      completedAt: new Date()
    });

    await transaction.save();

    // Update wallets
    fromWallet.balance -= amount;
    fromWallet.totalTransactions += 1;
    fromWallet.lastTransactionAt = new Date();
    await fromWallet.save();

    toWallet.balance += amount;
    toWallet.totalTransactions += 1;
    toWallet.lastTransactionAt = new Date();
    await toWallet.save();

    res.json({
      message: 'Money transferred successfully',
      transaction,
      newBalance: fromWallet.balance
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get transaction history
exports.getTransactionHistory = async (req, res) => {
  try {
    const { limit = 50, skip = 0, type } = req.query;

    const query = {
      $or: [{ fromUser: req.userId }, { toUser: req.userId }],
      status: 'COMPLETED'
    };

    if (type) {
      query.type = type;
    }

    const transactions = await Transaction.find(query)
      .populate('fromUser', 'firstName lastName phone')
      .populate('toUser', 'firstName lastName phone')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(skip));

    const total = await Transaction.countDocuments(query);

    res.json({
      transactions,
      total,
      limit: parseInt(limit),
      skip: parseInt(skip)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Withdraw from wallet to bank
exports.withdrawToBank = async (req, res) => {
  try {
    const { amount, bankAccountId } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid amount' });
    }

    const wallet = await Wallet.findOne({ userId: req.userId });

    if (wallet.balance < amount) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }

    // Create transaction
    const transaction = new Transaction({
      transactionId: `TXN-${Date.now()}-${uuidv4()}`,
      fromUser: req.userId,
      amount,
      type: 'WITHDRAWAL',
      paymentMethod: 'BANK_TRANSFER',
      status: 'PENDING',
      metadata: { bankAccountId }
    });

    await transaction.save();

    // Freeze the amount
    wallet.freezeBalance += amount;
    await wallet.save();

    res.json({
      message: 'Withdrawal initiated. Processing may take 1-2 business days',
      transaction
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
