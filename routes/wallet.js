const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { authenticate } = require('../middleware/auth');

// Get wallet info
router.get('/balance', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    res.json({
      accountBalance: user.accountBalance,
      totalInvested: user.totalInvested,
      totalEarnings: user.totalEarnings
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Deposit funds
router.post('/deposit', authenticate, async (req, res) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ message: 'Invalid amount' });
    }

    const user = await User.findById(req.userId);
    user.accountBalance += amount;
    await user.save();

    res.json({
      message: 'Deposit successful',
      newBalance: user.accountBalance
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Withdraw funds
router.post('/withdraw', authenticate, async (req, res) => {
  try {
    const { amount } = req.body;

    const user = await User.findById(req.userId);

    if (amount > user.accountBalance) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }

    user.accountBalance -= amount;
    await user.save();

    res.json({
      message: 'Withdrawal successful',
      newBalance: user.accountBalance
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
