
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    message: 'HoneyGuard API Server is running!',
    status: 'OK'
  })
})

// CoinGecko API 연결 테스트
app.get('/api/test-coingecko', async (req, res) => {
  try {
    const apiKey = process.env.COINGECKO_API_KEY

    if (!apiKey) {
      return res.status(500).json({
        error: 'CoinGecko API key is missing'
      })
    }

    const response = await fetch(
      'https://pro-api.coingecko.com/api/v3/ping',
      {
        headers: {
          'x-cg-pro-api-key': apiKey
        }
      }
    )

    const data = await response.json()
    res.status(response.status).json(data)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Solana 토큰 데이터 조회
app.get('/api/token/:address', async (req, res) => {
  try {
    const apiKey = process.env.COINGECKO_API_KEY
    const address = req.params.address

    if (!apiKey) {
      return res.status(500).json({
        error: 'CoinGecko API key is missing'
      })
    }

    if (!address || address.length < 32 || address.length > 50) {
      return res.status(400).json({
        error: 'Invalid Solana token address'
      })
    }

    const url =
      `https://pro-api.coingecko.com/api/v3/onchain/networks/solana/tokens/${encodeURIComponent(address)}?include=top_pools`

    const response = await fetch(url, {
      headers: {
        'x-cg-pro-api-key': apiKey
      }
    })

    const data = await response.json()

    if (!response.ok) {
      return res.status(response.status).json({
        error: 'CoinGecko API request failed',
        details: data
      })
    }

    res.json(data)

  } catch (error) {
    res.status(500).json({
      error: error.message
    })
  }
})

app.listen(PORT, () => {
  console.log(`HoneyGuard server running at http://localhost:${PORT}`)
})
