import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Coins from '../assets/coins.png'
import BtnHamster from '../assets/BtnHamster.png'
import Vector from '../assets/Vector.png'
import './Header.css'

const footerItems = [
  { id: 'mine', label: 'Mine', icon: '⛏️' },
  { id: 'friends', label: 'Friends', icon: '👥' },
  { id: 'earn', label: 'Earn', icon: '💰' },
  { id: 'airdrop', label: 'Airdrop', icon: '🪂' }
]

const Header = () => {
  const [coins, setCoins] = useState(() => {
    const saved = localStorage.getItem('coins');
    return saved ? JSON.parse(saved) : 507981;
  });
  const [energy, setEnergy] = useState(() => {
    const saved = localStorage.getItem('energy');
    return saved ? JSON.parse(saved) : 6500;
  });
  const [tapPower, setTapPower] = useState(() => {
    const saved = localStorage.getItem('tapPower');
    return saved ? JSON.parse(saved) : 10;
  });
  const [minePower, setMinePower] = useState(() => {
    const saved = localStorage.getItem('minePower');
    return saved ? JSON.parse(saved) : 1;
  });
  const [profitPerHour, setProfitPerHour] = useState(() => {
    const saved = localStorage.getItem('profitPerHour');
    return saved ? JSON.parse(saved) : 636;
  });
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    localStorage.setItem('coins', JSON.stringify(coins));
  }, [coins]);

  useEffect(() => {
    localStorage.setItem('energy', JSON.stringify(energy));
  }, [energy]);

  useEffect(() => {
    localStorage.setItem('tapPower', JSON.stringify(tapPower));
  }, [tapPower]);

  useEffect(() => {
    localStorage.setItem('minePower', JSON.stringify(minePower));
  }, [minePower]);

  useEffect(() => {
    localStorage.setItem('profitPerHour', JSON.stringify(profitPerHour));
  }, [profitPerHour]);

  const handleTap = () => {
    setCoins(prev => prev + tapPower);
    setEnergy(prev => Math.max(prev - 1, 0));
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 200);
  }

  return (
    <div className="bg-[#181A1F] min-h-screen w-full flex items-center justify-center py-6">
      <div style={{ width: 450 }} className="bg-[#2C2F35] shadow-[0_20px_80px_rgba(0,0,0,0.4)] overflow-hidden rounded-3xl">
        <div className="px-5 pt-6 pb-4">
          <header>
            <h1 className="text-[16px] font-semibold text-[#FFFFFF] text-center">Hamster Kombat</h1>
            <div className="flex items-center justify-center gap-4 mt-8">
              <Link
                to="/earn"
                className="flex flex-col items-center justify-center bg-[#32363C] w-28 h-18 rounded-xl transition hover:bg-[#3b3f47]"
              >
                <p className="text-[#F79841] font-medium text-[14px]">Earn per tap</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <img src={Coins} alt="coins" className="w-4 h-4" />
                  <p className="text-[16px] font-semibold text-[#FFFFFF]">+{tapPower}</p>
                </div>
              </Link>
              <Link
                to="/mine"
                className="flex flex-col items-center justify-center bg-[#32363C] w-36 h-18 rounded-xl transition hover:bg-[#3b3f47]"
              >
                <p className="text-[#6F72E2] font-medium text-[14px]">Coins to level up</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <img src={Coins} alt="coins" className="w-4 h-4" />
                  <p className="text-[16px] font-semibold text-[#FFFFFF]">M {minePower}</p>
                </div>
              </Link>
              <Link
                to="/friends"
                className="flex flex-col items-center justify-center bg-[#32363C] w-28 h-18 rounded-xl transition hover:bg-[#3b3f47]"
              >
                <p className="text-[#84CB69] font-medium text-[14px]">Profit per hour</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <img src={Coins} alt="coins" className="w-4 h-4" />
                  <p className="text-[16px] font-semibold text-[#FFFFFF]">+{profitPerHour}</p>
                </div>
              </Link>
              <Link
                to="/airdrop"
                className="flex flex-col items-center justify-center bg-[#32363C] w-28 h-18 rounded-xl transition hover:bg-[#3b3f47]"
              >
                <p className="text-[#84CB69] font-medium text-[14px]">Airdrop</p>
                <div className="flex items-center gap-1.5 mt-2">
                  <img src={Coins} alt="coins" className="w-4 h-4" />
                  <p className="text-[16px] font-semibold text-[#FFFFFF]">Drop</p>
                </div>
              </Link>
            </div>
          </header>

          <main className="flex flex-col items-center gap-8 mt-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#32363C] shadow-[0_0_20px_rgba(0,0,0,0.2)]">
                <img src={Coins} alt="coins" className="w-5 h-5" />
              </div>
              <p className="text-[40px] font-semibold text-[#FFFFFF]">{coins.toLocaleString()}</p>
            </div>

            <button type="button" onClick={handleTap} className="group relative">
              <img
                src={BtnHamster}
                alt="btn hamster"
                className={`w-80 h-80 rounded-full transition duration-200 ${isAnimating ? 'tap-animation' : 'hover:scale-[1.02]'}`}
              />
              <span className="absolute inset-0 rounded-full" />
            </button>

            <div className="flex items-center justify-between w-full px-4">
              <div className="flex items-center gap-2">
                <img src={Vector} alt="vector" className="w-5 h-5" />
                <p className="text-[#FFFFFF] text-[16px] font-medium">{energy} / 6500</p>
              </div>
              <p className="text-[#FFFFFF] text-[16px] font-medium">Boost</p>
            </div>
          </main>
        </div>

        <footer className="bg-[#1B1E23] border-t border-[#32363C] mx-4 mb-4 rounded-[35px] px-3 py-3">
          <div className="flex items-center justify-between gap-2">
            {footerItems.map(item => (
                <Link
                key={item.id}
                to={`/${item.id}`}
                className="flex-1 rounded-3xl bg-[#2C2F35] px-3 py-2 transition hover:bg-[#3b3f47]"
              >
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-[11px] font-semibold text-[#FFFFFF]">{item.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </footer>
      </div>
    </div>
  )
}

export default Header