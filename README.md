# 🐝 HoneyGuard – The Meme Coin Survivor

**Don't get stung by meme coins.**

HoneyGuard is a Solana meme coin risk analysis tool designed to help traders identify potential warning signs before entering a trade.

Built for the **CoinGecko × Superteam Solana Hackathon**.

## 🚀 Features

- **Token Analysis** – Retrieve Solana token information using the CoinGecko API.
- **Price Tracking** – Display current token price and 24-hour price changes.
- **Trading Volume** – Show 24-hour trading volume.
- **Risk Detection** – Highlight potential warning signs based on available market data.
- **Pig Risk Indicator** – Visual feedback with different expressions for LOW, MEDIUM, and HIGH price movement signals.
- **Liquidity Verification** – Display liquidity as Under Review when the data cannot be reliably verified.

## 🛠️ Tech Stack

- React
- Vite
- Node.js
- Express
- CoinGecko API

## 📡 API Integration

HoneyGuard uses the CoinGecko API to retrieve Solana token market data.

The API provides token information such as:
- Token name and symbol
- Current price
- 24-hour trading volume
- 24-hour price changes
- Available pool and transaction information

## ⚙️ Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
COINGECKO_API_KEY=YOUR_API_KEY
```

Keep your API key private. Do not upload your `.env` file to GitHub.

### 3. Start the backend

```bash
node src/server/server.js
```

### 4. Start the frontend

Open another terminal and run:

```bash
npm run dev
```

Open the local URL provided by Vite.

## ⚠️ Disclaimer

HoneyGuard provides preliminary risk indicators based on available market data. It does not guarantee token safety or identify every scam.

Always conduct your own research before trading.

## 🔮 Future Improvements

- More comprehensive liquidity analysis
- Additional token risk indicators
- Improved trading activity analysis
- Expanded Solana token coverage

---

**Built with curiosity and a mission to make meme coin trading more informed. 🐷**
## Solana Integration

HoneyGuard is designed for the Solana ecosystem.

Users can enter a Solana token contract address to retrieve token market information through CoinGecko's Solana onchain data API.
## Data Attribution

Market data provided by CoinGecko API.

https://www.coingecko.com/
## Screenshots

### HoneyGuard Home
![HoneyGuard Home](screenshots/honeyguard-home.png)

### Token Analysis
![Token Analysis](screenshots/token-analysis.png)
