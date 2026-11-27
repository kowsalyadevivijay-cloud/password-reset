const express = require('express');
const router = express.Router();
const {
  signup,
  login,
  forgotPassword,
  verifyToken,
  resetPassword
} = require('../controllers/authController');

router.post('/signup', signup);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.get('/verify-token/:token', verifyToken);
router.post('/reset-password', resetPassword);

module.exports = router;
