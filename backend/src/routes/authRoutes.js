const express = require('express');
const {
  signup,
  login,
  forgotPassword,
  verifyToken,
  resetPassword,
} = require('../controllers/authController');

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.get('/verify-token/:token', verifyToken);
router.post('/reset-password', resetPassword);

module.exports = router;