# 🎯 Wallet Tracker - Web Interface

Beautiful web interface for tracking Solana wallet clusters with automatic funding/exit wallet detection.

![Wallet Tracker Interface](https://img.shields.io/badge/Built%20with-React-61DAFB?style=for-the-badge&logo=react)
![Solana](https://img.shields.io/badge/Solana-Tracking-9945FF?style=for-the-badge&logo=solana)

---

## 🚀 Quick Start (2 Minutes)

### Option 1: Open Directly in Browser (Easiest)

1. Download all files
2. Open `index.html` in your browser
3. Click "⚙️ Configure APIs"
4. Enter your API keys
5. Start tracking!

### Option 2: Run with Local Server

```bash
# Python (if you have Python installed)
python -m http.server 8000

# Then open: http://localhost:8000
```

Or:

```bash
# Node.js (if you have Node installed)
npx serve .

# Then open the URL shown
```

---

## 🔑 Get Your API Keys (5 Minutes)

### Required:
1. **Helius API Key** (Free - 100k calls/day)
   - Go to https://www.helius.dev/
   - Sign up
   - Create project
   - Copy API key

2. **Telegram Bot** (Free - Unlimited)
   - Open Telegram
   - Search `@BotFather`
   - Send `/newbot`
   - Copy bot token
   - Start chat with your bot

3. **Telegram Chat ID**
   - After starting chat with bot, send any message
   - Visit: `https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates`
   - Find `"chat":{"id":123456}`
   - Copy the number

### Optional:
- **Airtable** (if you want database storage)
  - Not needed for the web interface to work

---

## ✨ Features

### 🔍 Analyze Wallet
- Paste any Solana wallet address
- Automatically finds:
  - ✅ Top 5 funding sources (where money comes from)
  - ✅ Top 5 exit wallets (where profits go)
  - ✅ Total SOL flows
  - ✅ Net position
- Sends instant Telegram alert with full report

### 📊 Tracked Clusters
- View all analyzed wallets
- See complete cluster history
- Track net flows and patterns
- Export data for analysis

### 👀 Monitoring
- Add wallets to watch list
- Quick access to Solscan
- Organize by tags
- Remove when done

---

## 💡 How To Use

### 1. Analyze a New Wallet

**Example: That wallet you showed me earlier**
```
Wallet: 49foKJpRnZUaPKsDgnQhUFRMk7NX4zD5KgtVpxgvctLa
Cluster Name: Trader1

Click "Analyze Wallet"
```

**You'll instantly get:**
- Telegram alert with full breakdown
- Visual dashboard showing funding sources
- Exit wallets listed
- One-click monitoring for each wallet

### 2. Build Your Tracking Database

1. Analyze wallet → Get funding/exit wallets
2. Click "Monitor" on interesting wallets
3. Repeat for multiple traders
4. Build your insider database

### 3. Monitor Patterns

Watch your "Monitoring" tab for:
- When multiple funding wallets activate
- Large exits to exchanges
- New wallet patterns emerging

---

## 🎨 Interface Preview

### Analyze Tab
```
┌────────────────────────────────────┐
│  🔍 Analyze New Wallet             │
│                                    │
│  Wallet Address:                   │
│  [Enter address...]                │
│                                    │
│  Cluster Name:                     │
│  [Optional name...]                │
│                                    │
│  [Analyze Wallet]                  │
└────────────────────────────────────┘

Results show:
✅ Main wallet details
✅ Total funded/exits/net flow
✅ Top funding sources with amounts
✅ Top exit wallets with amounts
✅ One-click monitoring
```

### Tracked Clusters Tab
```
Shows all analyzed wallets with:
- Cluster name
- Wallet address
- Number of funding sources
- Number of exit wallets
- Net SOL flow
- Timestamp
```

### Monitoring Tab
```
Your watch list:
- Trader1-Funding1: 7GxB...
- Trader1-Exit1: 3Kl9...
- DevTeam-Main: 9Hj2...

[View on Solscan] [Remove]
```

---

## 💰 Cost: $0/Month

Using free tiers:
- ✅ Helius: 100k API calls/day (plenty for 30+ wallets)
- ✅ Telegram: Unlimited
- ✅ Your browser: Free storage

---

## 🔒 Security

- All API keys stored locally in your browser only
- Nothing sent to external servers except:
  - Helius (for blockchain data)
  - Telegram (for your alerts)
- Open source - you can verify the code

---

## 🎯 Real-World Workflow

### Morning Routine:
1. Open gmgn.ai or find successful trader
2. Copy their wallet address
3. Paste into interface
4. Click analyze
5. Get instant Telegram report
6. Add interesting wallets to monitoring

### When You Spot Activity:
1. Check your monitored wallets list
2. Click "View on Solscan"
3. See their recent transactions
4. Analyze new wallets they're connected to

---

## 🚀 Pro Tips

**Finding Good Wallets:**
- GMGN.ai → Recent successful tokens → Top traders
- SolScan trending → Click on wallets
- Twitter/Discord whale alerts

**Pattern Recognition:**
- Funding wallet sends to 3+ burners = launch coming
- Exit wallets moving to Binance = distribution
- Multiple tracked wallets buying same token = signal

**Organizing:**
- Use clear cluster names: "DevTeam_X", "KOL_Mike", etc.
- Tag systematically: Name-Funding1, Name-Exit1
- Review tracked clusters weekly

---

## 📱 Mobile Friendly

Works perfectly on:
- ✅ Desktop
- ✅ Tablet
- ✅ Mobile browser

---

## 🔄 Updates

**Current Version: 1.0.0**

Future features planned:
- Real-time monitoring (webhooks)
- Pattern detection alerts
- Exchange deposit tracking
- Historical analysis
- Export to CSV

---

## 🐛 Troubleshooting

**"Failed to fetch wallet data"**
- Check Helius API key is correct
- Make sure wallet address is valid Solana address

**"No Telegram alert received"**
- Verify you started a chat with your bot first
- Check bot token is correct
- Check chat ID is a number

**"Interface not loading"**
- Clear browser cache
- Try different browser
- Check browser console for errors

---

## 🤝 Combined with Python Backend

**This interface + Python script = Perfect system:**

**Web Interface (this):**
- Quick wallet analysis
- Visual cluster mapping
- Easy monitoring setup

**Python Script (included):**
- 24/7 monitoring
- Real-time alerts
- Automated pattern detection
- Deploy to Railway/Render

Use both together for maximum effectiveness!

---

## 📚 Files Included

```
📁 Wallet Tracker
├── 🌐 Web Interface
│   ├── index.html (main page)
│   ├── WalletTrackerApp.jsx (React app)
│   └── package.json
│
└── 🐍 Python Backend
    ├── wallet_tracker.py (main engine)
    ├── run.py (easy runner)
    ├── requirements.txt
    └── SETUP_GUIDE.md
```

---

## 🎉 You're Ready!

1. Open `index.html`
2. Configure your APIs
3. Start tracking wallets

**Need help?** All error messages are clear and helpful.

**Want to contribute?** The code is clean and well-commented.

Let's track some whales! 🐋
