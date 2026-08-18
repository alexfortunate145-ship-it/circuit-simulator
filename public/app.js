const API_BASE = 'http://localhost:5000/api';
let token = localStorage.getItem('token');
let isRegisterMode = false;

// Initialize
if (token) {
  showDashboard();
} else {
  showAuthSection();
}

function toggleAuth() {
  isRegisterMode = !isRegisterMode;
  const nameInput = document.getElementById('name');
  const button = document.querySelector('.form-group button');
  
  if (isRegisterMode) {
    nameInput.style.display = 'block';
    button.textContent = 'Register';
  } else {
    nameInput.style.display = 'none';
    button.textContent = 'Create Account';
  }
}

async function register() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  if (!name || !email || !password) {
    alert('Please fill all fields');
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });

    const data = await response.json();
    if (response.ok) {
      token = data.token;
      localStorage.setItem('token', token);
      showDashboard();
    } else {
      alert(data.message);
    }
  } catch (error) {
    alert('Error registering: ' + error.message);
  }
}

async function login() {
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  if (!email || !password) {
    alert('Please enter email and password');
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    if (response.ok) {
      token = data.token;
      localStorage.setItem('token', token);
      document.getElementById('userEmail').textContent = email;
      showDashboard();
    } else {
      alert(data.message);
    }
  } catch (error) {
    alert('Error logging in: ' + error.message);
  }
}

function logout() {
  localStorage.removeItem('token');
  token = null;
  showAuthSection();
}

function showAuthSection() {
  document.getElementById('authSection').style.display = 'flex';
  document.getElementById('dashboard').style.display = 'none';
}

async function showDashboard() {
  document.getElementById('authSection').style.display = 'none';
  document.getElementById('dashboard').style.display = 'grid';
  
  await loadWalletInfo();
  await loadMarketData();
  await loadTrades();
}

async function loadWalletInfo() {
  try {
    const response = await fetch(`${API_BASE}/wallet/balance`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    const data = await response.json();
    document.getElementById('balance').textContent = `$${data.accountBalance.toFixed(2)}`;
    document.getElementById('invested').textContent = `$${data.totalInvested.toFixed(2)}`;
    document.getElementById('earnings').textContent = `$${data.totalEarnings.toFixed(2)}`;
  } catch (error) {
    console.error('Error loading wallet:', error);
  }
}

async function loadMarketData() {
  try {
    const response = await fetch(`${API_BASE}/market/data`);
    const markets = await response.json();

    const marketDiv = document.getElementById('marketData');
    marketDiv.innerHTML = '';

    markets.forEach(market => {
      const card = document.createElement('div');
      card.className = 'market-card';
      card.innerHTML = `
        <h3>${market.symbol}</h3>
        <p>$${market.price.toFixed(2)}</p>
        <span style="color: ${market.change >= 0 ? '#00ff00' : '#ff6b6b'}">
          ${market.change > 0 ? '+' : ''}${market.change.toFixed(2)}%
        </span>
      `;
      marketDiv.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading market data:', error);
  }
}

async function createTrade() {
  const symbol = document.getElementById('symbol').value.toUpperCase();
  const type = document.getElementById('tradeType').value;
  const quantity = parseFloat(document.getElementById('quantity').value);
  const entryPrice = parseFloat(document.getElementById('entryPrice').value);

  if (!symbol || !quantity || !entryPrice) {
    alert('Please fill all fields');
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/trades/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ symbol, type, quantity, entryPrice })
    });

    const data = await response.json();
    if (response.ok) {
      alert('Trade created successfully!');
      document.getElementById('symbol').value = '';
      document.getElementById('quantity').value = '';
      document.getElementById('entryPrice').value = '';
      await loadTrades();
      await loadWalletInfo();
    } else {
      alert(data.message);
    }
  } catch (error) {
    alert('Error creating trade: ' + error.message);
  }
}

async function loadTrades() {
  try {
    const response = await fetch(`${API_BASE}/trades/my-trades`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });

    const trades = await response.json();
    const tradesList = document.getElementById('tradesList');
    tradesList.innerHTML = '';

    if (trades.length === 0) {
      tradesList.innerHTML = '<p>No trades yet. Start by placing a trade above!</p>';
      return;
    }

    trades.forEach(trade => {
      const card = document.createElement('div');
      const isLosing = trade.profitLoss < 0;
      card.className = `trade-card ${trade.status.toLowerCase()} ${isLosing ? 'losing' : ''}`;
      
      card.innerHTML = `
        <div class="trade-info">
          <h4>${trade.symbol} - ${trade.type}</h4>
          <p>Quantity: ${trade.quantity} | Entry: $${trade.entryPrice}</p>
          <p>Status: ${trade.status}</p>
        </div>
        <div class="trade-actions">
          ${trade.status === 'OPEN' ? `
            <input type="number" placeholder="Exit Price" id="exit-${trade._id}" style="width: 120px; padding: 0.5rem;">
            <button onclick="closeTrade('${trade._id}')">Close</button>
          ` : `
            <span style="color: ${trade.profitLoss >= 0 ? '#00ff00' : '#ff6b6b'}; font-weight: bold;">
              ${trade.profitLoss > 0 ? '+' : ''}$${trade.profitLoss.toFixed(2)}
            </span>
          `}
        </div>
      `;
      
      tradesList.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading trades:', error);
  }
}

async function closeTrade(tradeId) {
  const exitPrice = parseFloat(document.getElementById(`exit-${tradeId}`).value);

  if (!exitPrice) {
    alert('Please enter exit price');
    return;
  }

  try {
    const response = await fetch(`${API_BASE}/trades/close/${tradeId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ exitPrice })
    });

    const data = await response.json();
    if (response.ok) {
      alert('Trade closed successfully!');
      await loadTrades();
      await loadWalletInfo();
    } else {
      alert(data.message);
    }
  } catch (error) {
    alert('Error closing trade: ' + error.message);
  }
}

// Refresh data periodically
setInterval(() => {
  if (token) {
    loadWalletInfo();
    loadMarketData();
    loadTrades();
  }
}, 10000);
