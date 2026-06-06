import React, { useEffect, useState } from 'react'

const now = () => Date.now()
const getNumber = key => {
  const v = localStorage.getItem(key)
  return v ? JSON.parse(v) : null
}

const setNumber = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value))
}

const Airdrop = () => {
  const [coins, setCoins] = useState(() => getNumber('coins') || 0)
  const [tokens, setTokens] = useState(() => getNumber('tokens') || 0)
  const [lastClaim, setLastClaim] = useState(() => getNumber('lastAirdrop') || 0)
  const [timeLeft, setTimeLeft] = useState(0)

  useEffect(() => setNumber('coins', coins), [coins])
  useEffect(() => setNumber('tokens', tokens), [tokens])
  useEffect(() => setNumber('lastAirdrop', lastClaim), [lastClaim])

  const interval = 1000
  useEffect(() => {
    const id = setInterval(() => {
      const cooldown = 60 * 60 * 2 * 1000 // 2 hours
      const next = lastClaim + cooldown
      setTimeLeft(Math.max(0, next - now()))
    }, interval)
    return () => clearInterval(id)
  }, [lastClaim])

  const claim = () => {
    const cooldown = 60 * 60 * 2 * 1000 // 2 hours
    if (now() - lastClaim < cooldown) return alert('Airdrop not ready')
    // base reward
    let reward = 500 + Math.floor(Math.random() * 1500)
    // if user spends a token to boost, give bonus
    const useToken = confirm('Spend 1 token to boost airdrop?')
    if (useToken && tokens > 0) {
      setTokens(t => t - 1)
      reward = Math.floor(reward * 1.8) + 200
    }
    setCoins(c => c + reward)
    setLastClaim(now())
    alert(`Airdrop claimed: +${reward} coins`)
  }

  const forceAirdrop = () => {
    // developer/testing helper: instant small airdrop at cost of 2 tokens
    if (tokens < 2) return alert('Need 2 tokens to open instant airdrop')
    setTokens(t => t - 2)
    const r = 200 + Math.floor(Math.random() * 800)
    setCoins(c => c + r)
    alert(`Instant airdrop: +${r} coins`)
  }

  const formatTime = ms => {
    if (ms <= 0) return '00:00:00'
    const s = Math.floor(ms / 1000)
    const h = Math.floor(s / 3600)
    const m = Math.floor((s % 3600) / 60)
    const sec = s % 60
    return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050816] p-6">
      <div className="w-full max-w-2xl bg-[#061029] rounded-2xl p-6 shadow-lg">
        <h2 className="text-white text-2xl font-semibold mb-4">Airdrop</h2>

        <div className="p-4 bg-[#07172a] rounded mb-4">
          <p className="text-sm text-[#9CA3AF]">Next airdrop in</p>
          <p className="text-2xl text-white font-bold">{formatTime(timeLeft)}</p>
        </div>

        <div className="flex gap-3 mb-4">
          <button onClick={claim} className="px-4 py-3 bg-[#2563EB] rounded text-white">Claim Airdrop</button>
          <button onClick={forceAirdrop} className="px-4 py-3 bg-[#F97316] rounded text-white">Open Instant (2 tokens)</button>
        </div>

        <div className="p-4 bg-[#07172a] rounded">
          <p className="text-sm text-[#9CA3AF]">Your balances</p>
          <div className="flex gap-4 mt-2">
            <div className="bg-[#08182a] p-3 rounded w-1/2">
              <p className="text-xs text-[#9CA3AF]">Coins</p>
              <p className="text-xl text-white font-bold">{coins.toLocaleString()}</p>
            </div>
            <div className="bg-[#08182a] p-3 rounded w-1/2">
              <p className="text-xs text-[#9CA3AF]">Tokens</p>
              <p className="text-xl text-white font-bold">{tokens}</p>
            </div>
          </div>
        </div>

        <div className="text-sm text-[#9CA3AF] mt-4">Airdrops arrive every few hours. Spend tokens to boost rewards or invite friends to earn more tokens.</div>
      </div>
    </div>
  )
}

export default Airdrop