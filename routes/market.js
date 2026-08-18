const express = require('express');
const router = express.Router();
const axios = require('axios');

// Get stock price (using Alpha Vantage or similar)
router.get('/price/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;
    const apiKey = process.env.ALPHAVANTAGE_API_KEY;

    // Mock response - Replace with real API call
    const mockData = {
      symbol: symbol.toUpperCase(),
      price: Math.random() * 500 + 50,
      change: (Math.random() - 0.5) * 10,
      timestamp: new Date()
    };

    res.json(mockData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get market data
router.get('/data', async (req, res) => {
  try {
    const markets = [
      { symbol: 'AAPL', name: 'Apple', price: 178.5, change: 2.1 },
      { symbol: 'GOOGL', name: 'Google', price: 142.3, change: -1.2 },
      { symbol: 'MSFT', name: 'Microsoft', price: 370.2, change: 3.4 },
      { symbol: 'TSLA', name: 'Tesla', price: 242.8, change: 5.6 }
    ];

    res.json(markets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
