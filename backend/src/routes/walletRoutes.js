const express = require('express');
const walletController = require('../controllers/walletController');
const authenticate = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.get('/', walletController.getWallet);
router.post('/topup', walletController.topUpWallet);
router.post('/transfer', walletController.transferMoney);
router.get('/transactions', walletController.getTransactionHistory);
router.post('/withdraw', walletController.withdrawToBank);

module.exports = router;
