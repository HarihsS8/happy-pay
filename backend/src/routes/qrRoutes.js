const express = require('express');
const qrController = require('../controllers/qrController');
const authenticate = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);

router.post('/generate', qrController.generateReceiveQR);
router.post('/pay', qrController.payViaQR);
router.get('/history', qrController.getQRHistory);

module.exports = router;
