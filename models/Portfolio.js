const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  holdings: [
    {
      symbol: String,
      quantity: Number,
      averageCost: Number,
      currentPrice: Number,
      totalValue: Number,
      gainLoss: Number,
      gainLossPercent: Number
    }
  ],
  totalValue: {
    type: Number,
    default: 0
  },
  dayChangePercent: {
    type: Number,
    default: 0
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Portfolio', portfolioSchema);
