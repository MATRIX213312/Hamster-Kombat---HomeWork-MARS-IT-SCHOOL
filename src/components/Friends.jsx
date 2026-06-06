import React, { useState, useEffect } from 'react'

const getNumber = key => {
  const v = localStorage.getItem(key)
  return v ? JSON.parse(v) : 0
}

const setNumber = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value))
}

const Friends = () => {
  const [coins, setCoins] = useState(() => getNumber('coins') || 0)
  const [tokens, setTokens] = useState(() => getNumber('tokens') || 0)
  const [referrals, setReferrals] = useState(() => getNumber('referrals') || [])
  const [inviteCount, setInviteCount] = useState(0)

  useEffect(() => setNumber('coins', coins), [coins])
  useEffect(() => setNumber('tokens', tokens), [tokens])
  useEffect(() => setNumber('referrals', referrals), [referrals])

  const code = localStorage.getItem('refCode') || `HK-${Math.random().toString(36).slice(2,8).toUpperCase()}`
  useEffect(() => localStorage.setItem('refCode', code), [])

  const copyInvite = async () => {
    try {
      await navigator.clipboard.writeText(`${location.origin}/?ref=${code}`)
      alert('Invite link copied')
    } catch (e) {
      alert('Copy failed')
    }
  }

  const simulateFriendJoin = () => {
    // simulate friend joining and rewarding both sides
    const reward = 500
    setCoins(c => c + reward)
    setTokens(t => t + 2)
    setReferrals(r => [...r, { id: Date.now(), reward }])
    setInviteCount(i => i + 1)
    alert(`Friend joined! +${reward} coins, +2 tokens`)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#061025] p-6">
      <div className="w-full max-w-2xl bg-[#071229] rounded-2xl p-6 shadow-lg">
        <h2 className="text-white text-2xl font-semibold mb-4">Friends & Invites</h2>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-[#0b1522] rounded-lg">
            <p className="text-sm text-[#9CA3AF]">Your referral code</p>
            <p className="text-lg text-white font-bold mt-2">{code}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={copyInvite} className="px-3 py-2 bg-[#2563EB] rounded text-white">Copy invite</button>
              <button onClick={simulateFriendJoin} className="px-3 py-2 bg-[#10B981] rounded text-black">Simulate join</button>
            </div>
          </div>

          <div className="p-4 bg-[#0b1522] rounded-lg">
            <p className="text-sm text-[#9CA3AF]">Your rewards</p>
            <p className="text-2xl text-white font-bold mt-2">{coins.toLocaleString()} coins</p>
            <p className="text-lg text-white font-semibold mt-1">{tokens} tokens</p>
          </div>
        </div>

        <div className="mb-4">
          <h3 className="text-white font-semibold mb-2">Referral history</h3>
          {referrals.length === 0 ? (
            <p className="text-sm text-[#9CA3AF]">No referrals yet — invite friends to earn</p>
          ) : (
            <ul className="space-y-2 max-h-40 overflow-auto">
              {referrals.map(r => (
                <li key={r.id} className="p-3 bg-[#081428] rounded flex justify-between">
                  <span className="text-sm text-[#E5E7EB]">Friend #{r.id.toString().slice(-4)}</span>
                  <span className="text-sm text-[#9CA3AF]">+{r.reward} coins</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="text-sm text-[#9CA3AF]">Invite friends, get rewarded. Tokens can increase airdrop wins or buy premium items.</div>
      </div>
    </div>
  )
}

export default Friends