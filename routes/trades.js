const express = require('express');
const router = express.Router();
const Trade = require('../models/Trade');
const User = require('../models/User');
const Portfolio = require('../models/Portfolio');
const { authenticate } = require('../middleware/auth');

// Create a trade
router.post('/create', authenticate, async (req, res) => {
  try {
    const { symbol, type, quantity, entryPrice, stopLoss, takeProfit } = req.body;
    const userId = req.userId;

    // Validate
    if (!symbol || !type || !quantity || !entryPrice) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const tradeAmount = quantity * entryPrice;
    const user = await User.findById(userId);

    if (type === 'BUY' && user.accountBalance < tradeAmount) {
      return res.status(400).json({ message: 'Insufficient balance' });
    }

    // Create trade
    const trade = new Trade({
      userId,
      symbol,
      type,
      quantity,
      entryPrice,
      stopLoss,
      takeProfit
    });

    await trade.save();

    // Update user balance
    if (type === 'BUY') {
      user.accountBalance -= tradeAmount;
      user.totalInvested += tradeAmount;
    }
    await user.save();

    res.status(201).json({
      message: 'Trade created successfully',
      trade
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user trades
router.get('/my-trades', authenticate, async (req, res) => {
  try {
    const trades = await Trade.find({ userId: req.userId });
    res.json(trades);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Close a trade
router.post('/close/:tradeId', authenticate, async (req, res) => {
  try {
    const { exitPrice } = req.body;
    const trade = await Trade.findById(req.params.tradeId);

    if (!trade) {
      return res.status(404).json({ message: 'Trade not found' });
    }

    if (trade.status === 'CLOSED') {
      return res.status(400).json({ message: 'Trade already closed' });
    }

    trade.exitPrice = exitPrice;
    trade.status = 'CLOSED';
    trade.closedAt = new Date();

    // Calculate P&L
    if (trade.type === 'BUY') {
      trade.profitLoss = (exitPrice - trade.entryPrice) * trade.quantity - (trade.commission || 0);
      trade.profitLossPercent = ((exitPrice - trade.entryPrice) / trade.entryPrice) * 100;
    } else {
      trade.profitLoss = (trade.entryPrice - exitPrice) * trade.quantity - (trade.commission || 0);
      trade.profitLossPercent = ((trade.entryPrice - exitPrice) / trade.entryPrice) * 100;
    }

    await trade.save();

    // Update user balance
    const user = await User.findById(req.userId);
    user.accountBalance += (trade.type === 'BUY' ? exitPrice * trade.quantity : trade.entryPrice * trade.quantity);
    user.totalEarnings += Math.max(0, trade.profitLoss);
    await user.save();

    res.json({
      message: 'Trade closed successfully',
      trade
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
