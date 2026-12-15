
import { useState } from 'react'
import './App.css'

function App() {
  const [tokenAddress, setTokenAddress] = useState('')
  const [token, setToken] = useState(null)
  const [pool, setPool] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const scanToken = async () => {
    if (!tokenAddress.trim()) {
      setError('Please enter a Solana token address.')
      return
    }

    setLoading(true)
    setError('')
    setToken(null)
    setPool(null)

    try {
      const response = await fetch(
        `http://localhost:3001/api/token/${encodeURIComponent(tokenAddress.trim())}`
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(
          result.details?.error || result.error || 'Token scan failed.'
        )
      }

      if (!result.data?.attributes) {
        throw new Error('Token data is unavailable.')
      }

      setToken(result.data)
      const firstPool = result.included?.find(
        (item) => item.type === 'pool'
      )
      setPool(firstPool || null)
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  const formatNumber = (value) => {
    const number = Number(value)
    if (!Number.isFinite(number)) return 'N/A'

    return number.toLocaleString('en-US', {
      maximumFractionDigits: 2
    })
  }

  const attributes = token?.attributes
  const poolAttributes = pool?.attributes

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <span className="pig">🐷</span>
          <span>Honey<span className="pink">Guard</span></span>
        </div>
        <span className="tag">MEME COIN RISK SCANNER</span>
      </header>

      <main className="main">
        <div className="hero">
          <div className="mascot">🐷</div>
          <div className="eyebrow">YOUR MEME COIN BODYGUARD</div>
          <h1>
            Don't get stung.<br />
            <span>Stay protected.</span>
          </h1>
          <p>
            Check the risks before you buy.<br />
            Make smarter decisions with HoneyGuard.
          </p>
        </div>

        <section className="scanner">
          <label>Solana Token Address</label>
          <div className="search-box">
            <input
              value={tokenAddress}
              onChange={(e) => setTokenAddress(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') scanToken()
              }}
              placeholder="Paste token contract address..."
            />
            <button onClick={scanToken} disabled={loading}>
              {loading ? 'Scanning...' : 'Scan Token 🔍'}
            </button>
          </div>
          <div className="hint">
            🔒 Your research starts here. No wallet connection required.
          </div>
        </section>

        {error && (
          <div className="results">
            <p>{error}</p>
          </div>
        )}

        {attributes && (
          <section className="results">
            <h2>Token Analysis</h2>

            <div className="token-heading">
              {attributes.image_url && (
                <img
                  src={attributes.image_url}
                  alt={attributes.name}
                  width="56"
                  height="56"
                />
              )}
              <div>
                <h3>{attributes.name}</h3>
                <p>{attributes.symbol}</p>
              </div>
            </div>

            <div className="result-grid">
              <div className="result-card">
                <h3>Price (USD)</h3>
                <p>${formatNumber(attributes.price_usd)}</p>
              </div>

              <div className="result-card">
  <h3>Liquidity (USD)</h3>
  <p>Under Review</p>
  <small>Liquidity data needs verification</small>
</div>

              <div className="result-card">
                <h3>24H Volume (USD)</h3>
                <p>
                  ${formatNumber(poolAttributes?.volume_usd?.h24)}
                </p>
              </div>

              <div className="result-card">
                <h3>24H Price Change</h3>
                <p>
                  {formatNumber(
                    poolAttributes?.price_change_percentage?.h24
                  )}%
                </p>
              </div>
            </div>

<div className="risk-panel">
  <h3>🛡️ Risk Detection</h3>
<img
  src={`/pig/${
    poolAttributes?.price_change_percentage?.h24 != null
      ? Math.abs(Number(poolAttributes.price_change_percentage.h24)) >= 20
        ? 'high'
        : Math.abs(Number(poolAttributes.price_change_percentage.h24)) >= 10
          ? 'medium'
          : 'low'
      : 'medium'
  }.png`}
  alt="HoneyGuard pig expression"
  className="risk-pig"
/>

  {poolAttributes?.price_change_percentage?.h24 != null ? (
    <p>
      {Math.abs(Number(poolAttributes.price_change_percentage.h24)) >= 20
        ? '⚠️ High 24H price movement detected'
        : Math.abs(Number(poolAttributes.price_change_percentage.h24)) >= 10
        ? '⚠️ Moderate 24H price movement'
        : '✓ No significant 24H price movement detected'}
    </p>
  ) : (
    <p>Data unavailable: 24H price change</p>
  )}

  {poolAttributes?.transactions?.h24 ? (
    <p>
      {Number(poolAttributes.transactions.h24.sells) >
      Number(poolAttributes.transactions.h24.buys) * 1.5
        ? '⚠️ Sell activity is significantly higher'
        : Number(poolAttributes.transactions.h24.buys) >
          Number(poolAttributes.transactions.h24.sells) * 1.5
        ? '✓ Buy activity is higher'
        : '✓ Buy and sell activity is relatively balanced'}
    </p>
  ) : (
    <p>Data unavailable: 24H transactions</p>
  )}

  <p>Liquidity: Under Review — not verified</p>
</div>

            <p className="hint">
              Data provided by CoinGecko. Metrics are informational
              and do not guarantee token safety.
            </p>
          </section>
        )}

        <section className="features">
          <div className="feature">
            <span>💧</span>
            <h3>Liquidity Check</h3>
            <p>Understand available pool liquidity.</p>
          </div>
          <div className="feature">
            <span>📊</span>
            <h3>Volume Analysis</h3>
            <p>Explore trading activity and volume.</p>
          </div>
          <div className="feature">
            <span>🛡️</span>
            <h3>Risk Detection</h3>
            <p>Spot potential warning signs.</p>
          </div>
        </section>

        <footer>
          <strong>HoneyGuard</strong> · Built to help meme coin traders stay alert.
          <p>Data-driven research, not financial advice.</p>
        </footer>
      </main>
    </div>
  )
}

export default App
