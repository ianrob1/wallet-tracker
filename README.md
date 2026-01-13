# 🎯 Wallet Tracker

Beautiful web interface for tracking Solana wallet clusters with automatic funding/exit wallet detection.

![Built with React](https://img.shields.io/badge/Built%20with-React-61DAFB?style=for-the-badge&logo=react)
![Solana](https://img.shields.io/badge/Solana-Tracking-9945FF?style=for-the-badge&logo=solana)

## 🚀 Quick Start

### Option 1: Open Directly in Browser (Easiest)

1. Clone this repository
   ```bash
   git clone https://github.com/ianrob1/wallet-tracker.git
   cd wallet-tracker
   ```

2. Open `index.html` in your browser

3. Click "⚙️ Configure APIs"

4. Enter your API keys (see setup below)

5. Start tracking wallets!

### Option 2: Run with Local Server

**Using Python:**
```bash
npm start
# or
python3 -m http.server 8000
# Then open: http://localhost:8000
```

**Using Node.js:**
```bash
npm run start:node
# or
npx serve .
# Then open the URL shown
```

## 🔑 API Keys Setup (5 Minutes)

### Required:

#### 1. Helius API Key (Free - 100k calls/day)
- Go to https://www.helius.dev/
- Sign up for a free account
- Create a new project
- Copy your API key

#### 2. Telegram Bot Token (Free - Unlimited)
- Open Telegram
- Search for `@BotFather`
- Send `/newbot` and follow the prompts
- Copy the bot token you receive

#### 3. Telegram Chat ID
- Start a chat with your bot (search for it by name)
- Send any message to your bot
- Visit: `https://api.telegram.org/bot<YOUR_TOKEN>/getUpdates`
- Find `"chat":{"id":123456}` in the response
- Copy that number as your chat ID

### Optional:
- **Airtable** (if you want database storage)
  - Not required for the web interface to work

## ✨ Features

### 🔍 Analyze Wallet
- Paste any Solana wallet address
- Automatically discovers:
  - ✅ Top 5 funding sources (where money comes from)
  - ✅ Top 5 exit wallets (where profits go)
  - ✅ Total SOL flows in/out
  - ✅ Net position
- Sends instant Telegram alert with full report

### 📊 Tracked Clusters
- View all analyzed wallets
- See complete cluster history
- Track net flows and patterns
- Export data for analysis

### 👀 Monitoring
- Add wallets to your watch list
- Quick access to Solscan for each wallet
- Organize wallets by tags
- Remove when no longer needed

## 💡 How To Use

### 1. Analyze a New Wallet

**Example:**
```
Wallet Address: 49foKJpRnZUaPKsDgnQhUFRMk7NX4zD5KgtVpxgvctLa
Cluster Name: Trader1

Click "Analyze Wallet"
```

**You'll instantly get:**
- Telegram alert with full breakdown
- Visual dashboard showing funding sources
- Exit wallets listed with amounts
- One-click monitoring for each wallet

### 2. Build Your Tracking Database

1. Analyze a wallet to find funding/exit wallets
2. Click "Monitor" on interesting wallets
3. Repeat for multiple traders
4. Build your insider wallet database

### 3. Monitor Patterns

Watch your "Monitoring" tab for:
- When multiple funding wallets activate
- Large exits to exchanges
- New wallet patterns emerging

## 💰 Cost

**$0/Month** using free tiers:
- ✅ Helius: 100k API calls/day (plenty for 30+ wallets)
- ✅ Telegram: Unlimited messages
- ✅ Browser storage: Free local storage

## 🔒 Security

- All API keys stored locally in your browser only
- Nothing sent to external servers except:
  - Helius API (for blockchain data)
  - Telegram API (for your alerts)
- Open source - you can verify all the code
- No backend server required
- No data collection

## 🎯 Real-World Workflow

### Morning Routine:
1. Find a successful trader on gmgn.ai or similar platforms
2. Copy their wallet address
3. Paste into the Wallet Tracker
4. Click "Analyze"
5. Get instant Telegram report
6. Add interesting wallets to monitoring list

### When You Spot Activity:
1. Check your monitored wallets list
2. Click "View on Solscan"
3. See their recent transactions
4. Analyze new connected wallets

## 🚀 Pro Tips

**Finding Good Wallets:**
- GMGN.ai → Recent successful tokens → Top traders
- SolScan trending → Click on wallet addresses
- Twitter/Discord whale alerts

**Pattern Recognition:**
- Funding wallet sends to 3+ burners = possible launch coming
- Exit wallets moving to Binance = distribution phase
- Multiple tracked wallets buying same token = potential signal

**Organizing:**
- Use clear cluster names: "DevTeam_X", "KOL_Mike", etc.
- Tag systematically: Name-Funding1, Name-Exit1
- Review tracked clusters weekly

## 📱 Mobile Friendly

Works perfectly on:
- ✅ Desktop browsers
- ✅ Tablets
- ✅ Mobile browsers

## 🐛 Troubleshooting

**"Failed to fetch wallet data"**
- Verify Helius API key is correct
- Make sure wallet address is a valid Solana address

**"No Telegram alert received"**
- Verify you started a chat with your bot first
- Check bot token is correct
- Check chat ID is a number (not username)

**"Interface not loading"**
- Clear browser cache
- Try a different browser
- Check browser console (F12) for errors

## 📂 Project Structure

```
wallet-tracker/
├── index.html              # Main HTML page
├── WalletTrackerApp.jsx    # React application
├── package.json            # Project metadata
├── README.md               # This file
└── WEB_INTERFACE_README.md # Additional documentation
```

## 🔄 Future Features

- Real-time monitoring with webhooks
- Pattern detection alerts
- Exchange deposit tracking
- Historical analysis charts
- Export to CSV
- Multi-wallet batch analysis

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - feel free to use this project for any purpose.

## 🎉 You're Ready!

1. Open `index.html` in your browser
2. Configure your API keys
3. Start tracking whale wallets

Let's track some whales! 🐋

---

**Note:** This web interface stores data locally in your browser. For 24/7 monitoring with real-time alerts, consider deploying a backend monitoring service.
