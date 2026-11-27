const crypto = require('crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail');


exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please fill all the fields' });
    }

    const oldUser = await User.findOne({ email });
    if (oldUser) {
      return res.status(409).json({ message: 'User already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ name, email, password: hashedPassword });

    res.status(201).json({ message: 'Signup successful, please login' });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Something went wrong' });
  }
};


exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ message: 'Login successful', token });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Something went wrong' });
  }
};


exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found with this email' });
    }
    const randomString = crypto.randomBytes(32).toString('hex');
    user.resetToken = randomString;
    user.resetTokenExpiry = Date.now() + 10 * 60 * 1000;
    await user.save();


    const resetLink = `${process.env.CLIENT_URL}/reset-password/${randomString}`;
    const message = `
      <h3>Password Reset</h3>
      <p>Click the link below to reset your password. It is valid for 10 minutes.</p>
      <a href="${resetLink}">${resetLink}</a>
    `;
    await sendEmail(user.email, 'Password Reset Link', message);

    res.json({ message: 'Reset link sent to your email' });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Could not send email, try again' });
  }
};

exports.verifyToken = async (req, res) => {
  try {
    const user = await User.findOne({ resetToken: req.params.token });
    if (!user) {
      return res.status(400).json({ message: 'Invalid or already used link' });
    }
    if (user.resetTokenExpiry < Date.now()) {
      return res.status(410).json({ message: 'Link expired, please request a new one' });
    }
    res.json({ message: 'Link is valid' });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Something went wrong' });
  }
};


exports.resetPassword = async (req, res) => {
  try {
    const { token, password } = req.body;
    const user = await User.findOne({ resetToken: token });
    if (!user) {
      return res.status(400).json({ message: 'Invalid or already used link' });
    }
    if (user.resetTokenExpiry < Date.now()) {
      return res.status(410).json({ message: 'Link expired, please request a new one' });
    }

    user.password = await bcrypt.hash(password, 10);
    user.resetToken = null;
    user.resetTokenExpiry = null;
    await user.save();
    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Could not change password' });
  }
};
