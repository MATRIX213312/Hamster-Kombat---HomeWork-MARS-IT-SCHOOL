import React, { useEffect, useState } from 'react'

const getNumber = key => {
  const v = localStorage.getItem(key)
  return v ? JSON.parse(v) : 0
}

const setNumber = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value))
}

const Earn = () => {
  const [coins, setCoins] = useState(() => getNumber('coins') || 0)
  const [tokens, setTokens] = useState(() => getNumber('tokens') || 0)
  const [clickPower, setClickPower] = useState(() => getNumber('tapPower') || 1)
  const [message, setMessage] = useState('')

  useEffect(() => setNumber('coins', coins), [coins])
  useEffect(() => setNumber('tokens', tokens), [tokens])
  useEffect(() => setNumber('tapPower', clickPower), [clickPower])

  const tap = () => {
    setCoins(c => c + clickPower)
  }

  const playGuess = guess => {
    const target = Math.floor(Math.random() * 5) + 1
    if (guess === target) {
      const reward = 200 + Math.floor(Math.random() * 300)
      setCoins(c => c + reward)
      setMessage(`Correct! +${reward} coins`)
    } else {
      setMessage(`Wrong (was ${target}). Try again.`)
    }
    setTimeout(() => setMessage(''), 2500)
  }

  const spinWheel = () => {
    const rand = Math.random()
    if (rand < 0.6) {
      setCoins(c => c + 50)
      setMessage('+50 coins')
    } else if (rand < 0.9) {
      setCoins(c => c + 300)
      setMessage('+300 coins')
    } else {
      setTokens(t => t + 3)
      setMessage('+3 tokens')
    }
    setTimeout(() => setMessage(''), 2000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#021022] p-6">
      <div className="w-full max-w-3xl bg-[#041526] rounded-2xl p-6 shadow-lg">
        <h2 className="text-white text-2xl font-semibold mb-4">Earn</h2>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-[#072234] rounded-lg text-center">
            <p className="text-sm text-[#9CA3AF]">Coins</p>
            <p className="text-3xl text-white font-bold">{coins.toLocaleString()}</p>
          </div>
          <div className="p-4 bg-[#072234] rounded-lg text-center">
            <p className="text-sm text-[#9CA3AF]">Tokens</p>
            <p className="text-3xl text-white font-bold">{tokens}</p>
          </div>
          <div className="p-4 bg-[#072234] rounded-lg text-center">
            <p className="text-sm text-[#9CA3AF]">Tap Power</p>
            <p className="text-3xl text-white font-bold">{clickPower}</p>
          </div>
        </div>

        <div className="mb-6 flex gap-4">
          <button onClick={tap} className="flex-1 px-6 py-4 bg-[#F59E0B] rounded-lg font-bold">Tap (+{clickPower})</button>
          <button onClick={() => setClickPower(p => p + 1)} className="px-4 py-4 bg-[#10B981] rounded-lg">Increase Power (cheap)</button>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="p-4 bg-[#072234] rounded-lg text-center">
            <p className="text-white font-semibold mb-2">Guess Number</p>
            <div className="flex justify-center gap-2">
              {[1,2,3,4,5].map(n => (
                <button key={n} onClick={() => playGuess(n)} className="px-3 py-2 bg-[#2563EB] rounded text-white">{n}</button>
              ))}
            </div>
          </div>

          <div className="p-4 bg-[#072234] rounded-lg text-center">
            <p className="text-white font-semibold mb-2">Spin Wheel</p>
            <button onClick={spinWheel} className="px-4 py-3 bg-[#7C3AED] rounded text-white">Spin</button>
          </div>

          <div className="p-4 bg-[#072234] rounded-lg text-center">
            <p className="text-white font-semibold mb-2">Daily Chest</p>
            <button onClick={() => { const r = 100 + Math.floor(Math.random()*400); setCoins(c=>c+r); setMessage(`Daily +${r}`) }} className="px-4 py-3 bg-[#EF4444] rounded text-white">Open</button>
          </div>
        </div>

        {message && <div className="mb-4 p-3 bg-[#0b1724] rounded text-white">{message}</div>}

        <div className="text-sm text-[#9CA3AF]">Mini-games: try your luck, play the tapper, and win coins or tokens.</div>
      </div>
    </div>
  )
}

export default Earn