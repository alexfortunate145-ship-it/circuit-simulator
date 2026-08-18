# 💰 Money Trading App

A full-stack JavaScript trading application where you can convert market data into money through intelligent trading strategies.

## Features

✨ **User Authentication**
- Register and login with email/password
- Secure JWT token-based auth
- Encrypted passwords

💼 **Trading**
- Buy and sell stocks/cryptocurrencies
- Real-time market data
- Track open and closed trades
- Automatic P&L calculation
- Stop loss and take profit levels

📊 **Portfolio Management**
- View all holdings
- Track total value
- Monitor daily changes
- Calculate gains/losses

💰 **Wallet**
- Deposit and withdraw funds
- Real-time balance updates
- Track total investments
- Monitor total earnings

🔄 **Real-time Updates**
- WebSocket support with Socket.IO
- Live price streaming
- Instant trade notifications

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** for data persistence
- **JWT** for authentication
- **Socket.IO** for real-time updates
- **Bcrypt** for password security

### Frontend
- **Vanilla JavaScript**
- **HTML5 & CSS3**
- **Responsive Design**
- **Socket.IO Client**

## Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd money-trading-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configurations
   ```

4. **Start MongoDB**
   ```bash
   mongod
   ```

5. **Run the server**
   ```bash
   npm start
   # or for development with auto-reload
   npm run dev
   ```

6. **Open in browser**
   ```
   http://localhost:5000
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Trades
- `POST /api/trades/create` - Create a new trade
- `GET /api/trades/my-trades` - Get all user trades
- `POST /api/trades/close/:tradeId` - Close a trade

### Portfolio
- `GET /api/portfolio/my-portfolio` - Get portfolio details
- `POST /api/portfolio/update` - Update portfolio holdings

### Market
- `GET /api/market/data` - Get market data
- `GET /api/market/price/:symbol` - Get specific stock price

### Wallet
- `GET /api/wallet/balance` - Get wallet balance
- `POST /api/wallet/deposit` - Deposit funds
- `POST /api/wallet/withdraw` - Withdraw funds

## How It Works

1. **Register/Login**: Create an account and get $10,000 starting balance
2. **Monitor Market**: View real-time market data and prices
3. **Place Trades**: Buy stocks/crypto with your balance
4. **Track Position**: Monitor your open trades and P&L
5. **Close Trades**: Exit positions at your desired price
6. **Earn Money**: Profits are credited to your wallet
7. **Withdraw**: Cash out your earnings

## Usage Example

```javascript
// Login
await fetch('/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'user@email.com', password: 'password' })
});

// Create a trade
await fetch('/api/trades/create', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify({
    symbol: 'AAPL',
    type: 'BUY',
    quantity: 10,
    entryPrice: 150
  })
});
```

## Future Enhancements

- 📈 Advanced charting with TradingView
- 🤖 AI-powered trading signals
- 📱 Mobile app (React Native)
- 💳 Real payment integration (Stripe)
- 📊 Advanced analytics dashboard
- 🔔 Push notifications
- 🌐 Multi-currency support
- 📈 Automated trading strategies

## Security Notes

- Always use HTTPS in production
- Keep your JWT_SECRET secure
- Use environment variables for sensitive data
- Validate all user inputs
- Implement rate limiting
- Add two-factor authentication

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this in your projects!

## Support

For issues or questions, please open a GitHub issue.

---

**Happy Trading! 🚀**
