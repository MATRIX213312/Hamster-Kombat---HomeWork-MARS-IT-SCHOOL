import React, { useEffect, useState, useRef } from 'react'

const getNumber = key => {
  const v = localStorage.getItem(key)
  return v ? JSON.parse(v) : 0
}

const setNumber = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value))
}

const Mine = () => {
  const [coins, setCoins] = useState(() => getNumber('coins') || 0)
  const [minePower, setMinePower] = useState(() => getNumber('minePower') || 1)
  const [isMining, setIsMining] = useState(false)
  const [tokens, setTokens] = useState(() => getNumber('tokens') || 0)
  const intervalRef = useRef(null)

  useEffect(() => setNumber('coins', coins), [coins])
  useEffect(() => setNumber('minePower', minePower), [minePower])
  useEffect(() => setNumber('tokens', tokens), [tokens])

  useEffect(() => {
    if (isMining) {
      intervalRef.current = setInterval(() => {
        setCoins(c => c + minePower)
      }, 2000)
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    return () => intervalRef.current && clearInterval(intervalRef.current)
  }, [isMining, minePower])

  const buyUpgrade = () => {
    const cost = Math.floor(500 * Math.pow(1.8, minePower - 1))
    if (coins < cost) return alert('Not enough coins')
    setCoins(c => c - cost)
    setMinePower(p => p + 1)
  }

  const exchangeCoins = amount => {
    amount = Math.floor(amount)
    if (!amount || amount <= 0) return
    if (amount > coins) return alert('Not enough coins')
    // rate: 100 coins -> 1 token
    const gained = Math.floor(amount / 100)
    if (gained <= 0) return alert('Minimum 100 coins to exchange for 1 token')
    setCoins(c => c - gained * 100)
    setTokens(t => t + gained)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0F1724] p-6">
      <div className="w-full max-w-2xl bg-[#111318] rounded-2xl p-6 shadow-lg">
        <h2 className="text-white text-2xl font-semibold mb-4">Mine</h2>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-[#151823] rounded-lg">
            <p className="text-sm text-[#9CA3AF]">Coins</p>
            <p className="text-3xl text-white font-bold">{coins.toLocaleString()}</p>
            <p className="text-xs text-[#6B7280] mt-1">Passive mining income: <span className="text-white">{minePower}</span> coins / 2s</p>
          </div>
          <div className="p-4 bg-[#151823] rounded-lg">
            <p className="text-sm text-[#9CA3AF]">Tokens</p>
            <p className="text-3xl text-white font-bold">{tokens}</p>
            <p className="text-xs text-[#6B7280] mt-1">Exchange coins → tokens (100 coins = 1 token)</p>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-6">
          <button
            className={`px-5 py-3 rounded-lg font-semibold ${isMining ? 'bg-[#F59E0B] text-black' : 'bg-[#1F2937] text-white'}`}
            onClick={() => setIsMining(s => !s)}
          >
            {isMining ? 'Stop Mining' : 'Start Mining'}
          </button>
          <button className="px-4 py-3 rounded-lg bg-[#10B981] text-black font-semibold" onClick={buyUpgrade}>
            Upgrade Mine (cost dynamic)
          </button>
        </div>

        <div className="mb-6 bg-[#0b1220] p-4 rounded-lg">
          <p className="text-sm text-[#9CA3AF] mb-2">Quick exchange</p>
          <div className="flex gap-2">
            <button onClick={() => exchangeCoins(100)} className="px-3 py-2 bg-[#2563EB] rounded text-white">100 → 1 token</button>
            <button onClick={() => exchangeCoins(500)} className="px-3 py-2 bg-[#2563EB] rounded text-white">500 → 5 tokens</button>
            <button onClick={() => exchangeCoins(1000)} className="px-3 py-2 bg-[#2563EB] rounded text-white">1000 → 10 tokens</button>
          </div>
        </div>

        <div className="text-sm text-[#9CA3AF]">Tip: Use tokens in other sections like Airdrop and Friends for bonuses.</div>
      </div>
    </div>
  )
}

export default Mine