const express = require('express');
const router = express.Router();
const Portfolio = require('../models/Portfolio');
const Trade = require('../models/Trade');
const { authenticate } = require('../middleware/auth');

// Get portfolio
router.get('/my-portfolio', authenticate, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.userId });
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update portfolio (calculate holdings)
router.post('/update', authenticate, async (req, res) => {
  try {
    const trades = await Trade.find({ userId: req.userId, status: 'OPEN' });
    const portfolio = await Portfolio.findOne({ userId: req.userId });

    const holdings = {};
    trades.forEach(trade => {
      if (!holdings[trade.symbol]) {
        holdings[trade.symbol] = {
          symbol: trade.symbol,
          quantity: 0,
          averageCost: 0,
          totalValue: 0
        };
      }

      if (trade.type === 'BUY') {
        holdings[trade.symbol].quantity += trade.quantity;
        holdings[trade.symbol].totalValue += trade.quantity * trade.entryPrice;
      } else {
        holdings[trade.symbol].quantity -= trade.quantity;
      }
    });

    portfolio.holdings = Object.values(holdings);
    await portfolio.save();

    res.json({ message: 'Portfolio updated', portfolio });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
