import React, { Suspense, lazy } from 'react'
import { NavLink, Routes, Route } from 'react-router-dom'

const Header = lazy(() => import('./components/Header'))
const Mine = lazy(() => import('./components/Mine'))
const Friends = lazy(() => import('./components/Friends'))
const Earn = lazy(() => import('./components/Earn'))
const Airdrop = lazy(() => import('./components/Airdrop'))

const Spinner = () => (
  <div className="flex items-center justify-center py-20">
    <div className="w-12 h-12 border-4 border-dashed rounded-full animate-spin border-white/30 border-t-white" />
  </div>
)

const App = () => {
  return (
    <div className="min-h-screen text-white" style={{background: 'linear-gradient(135deg, #071226 0%, #0b1224 50%, #0f1724 100%)'}}>
      <header className="max-w-4xl mx-auto py-6 px-4 md:px-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-black font-bold" style={{background: 'linear-gradient(135deg, #F59E0B, #F97316)'}}>HK</div>
            <div>
              <h1 className="text-xl font-semibold">Hamster Kombat — Dashboard</h1>
              <p className="text-sm text-white/60">Play, mine, invite friends and collect airdrops</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-2">
            {[
              { to: '/', label: 'Home' },
              { to: '/mine', label: 'Mine' },
              { to: '/friends', label: 'Friends' },
              { to: '/earn', label: 'Earn' },
              { to: '/airdrop', label: 'Airdrop' }
            ].map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({isActive}) => `px-3 py-2 rounded-md text-sm ${isActive ? 'bg-white/10' : 'hover:bg-white/5'}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 md:p-0">
        <div className="rounded-2xl shadow-2xl backdrop-blur-md overflow-hidden" style={{background: 'linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02) )'}}>
          <Suspense fallback={<Spinner />}>
            <Routes>
              <Route path="/" element={<Header />} />
              <Route path="/mine" element={<Mine />} />
              <Route path="/friends" element={<Friends />} />
              <Route path="/earn" element={<Earn />} />
              <Route path="/airdrop" element={<Airdrop />} />
            </Routes>
          </Suspense>
        </div>
      </main>

      <footer className="max-w-4xl mx-auto py-6 px-4 md:px-0 text-center text-white/60 text-sm">
        Built with — Muhammad
      </footer>
    </div>
  )
}

export default App