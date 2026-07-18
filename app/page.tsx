import React from 'react';
import { Shield, Key, Map as MapIcon, Calendar, Trophy, User, Lock, VenetianMask, Users, Target, Search } from 'lucide-react';

export default function SyndicateDashboardRevamped() {
  // Define playing card suit icons for easy reuse
  const suits = [
    <span key="s" className="text-gray-600 font-sans">♠</span>,
    <span key="h" className="text-[#8B0000] font-sans">♥</span>,
    <span key="d" className="text-[#8B0000] font-sans">♦</span>,
    <span key="c" className="text-gray-600 font-sans">♣</span>
  ];

  return (
    // Base: Deep Abyss Black with a subtle dark damask texture watermark
    <div className="min-h-screen bg-[#0A0A0A] bg-[url('/bg-damask-dark.png')] bg-repeat text-gray-200 font-sans selection:bg-[#D4AF37] selection:text-black p-4 md:p-8 flex flex-col items-center">
      
      {/* Top Navigation - Framed like a luxury club entrance */}
      <header className="w-full max-w-7xl flex justify-between items-center pb-8 border-b-2 border-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent mb-12 relative">
        <div className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-gradient-to-r from-transparent via-[#C5A059] via-[#D4AF37] via-[#C5A059] to-transparent shadow-[0_0_15px_rgba(212,175,55,0.4)]"></div>
        <div className="flex items-center gap-4">
          <div className="p-3 bg-[#171717]/80 rounded-full border border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.2)]">
            <VenetianMask className="text-[#C5A059] w-7 h-7" />
          </div>
          <div>
            <p className="text-xs text-gray-600 font-mono tracking-widest">CURRENT_ALIAS</p>
            <h1 className="text-2xl font-serif text-white tracking-wider flex items-center gap-2">
              Agent <span className="text-[#D4AF37]">47</span> <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </h1>
          </div>
        </div>
        
        {/* Token Balance - Rich Gold Gradient and Crimson Accent */}
        <div className="flex items-center gap-5 bg-gradient-to-b from-[#1A1A1A] to-[#121212] px-8 py-4 rounded-xl border border-[#C5A059]/30 shadow-[0_10px_30px_rgba(0,0,0,0.5)] relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
          <Shield className="text-[#C5A059] w-6 h-6" />
          <div className="text-center">
            <p className="text-xs text-gray-500 font-mono tracking-widest">TOTAL VAULT BALANCE</p>
            <span className="font-mono text-[#D4AF37] text-3xl font-bold tracking-widest [text-shadow:0_0_10px_rgba(212,175,55,0.3)]">
              5,420
            </span>
          </div>
          <p className="text-[#8B0000] font-sans text-xl">♦</p>
        </div>
      </header>

      {/* Main Grid: Increased max width and adjusted spanning */}
      <main className="w-full max-w-7xl grid grid-cols-1 xl:grid-cols-12 gap-10">
        
        {/* Left Column: Social/Status (Span 4) */}
        <div className="xl:col-span-4 space-y-10">
          
          {/* THE SYNDICATE: Leaderboard with Mask and Suit motifs */}
          <div className="bg-[#171717]/60 backdrop-blur-lg border border-[#C5A059]/20 rounded-2xl p-8 shadow-[0_15px_40px_rgba(0,0,0,0.7)] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#8B0000] via-[#C5A059] to-[#8B0000]"></div>
            <div className="absolute -top-10 -right-10 text-[100px] text-[#1a1a1a] opacity-40 font-mono rotate-12">{suits[0]}</div>
            
            <h2 className="text-3xl font-serif text-white mb-8 flex items-center gap-3 relative">
              <Trophy className="text-[#C5A059] w-7 h-7" /> The Syndicate <span className="text-sm font-sans text-gray-500">(Top Operatives)</span>
            </h2>
            
            <div className="space-y-5 font-mono relative">
              {[
                { alias: 'Phantom', score: '12,400', rank: 1, suit: suits[0] },
                { alias: 'Rook', score: '11,250', rank: 2, suit: suits[2] },
                { alias: 'Cipher', score: '10,900', rank: 3, suit: suits[1] },
                { alias: 'Viper', score: '9,450', rank: 4, suit: suits[3] },
                { alias: 'Omen', score: '8,200', rank: 5, suit: suits[0] },
              ].map((player) => (
                <div key={player.alias} className={`flex justify-between items-center p-4 transition-all rounded-lg border ${player.rank === 1 ? 'border-[#C5A059]/50 bg-[#252525]/50 shadow-[0_0_20px_rgba(212,175,55,0.1)]' : 'border-gray-800 hover:border-gray-700 hover:bg-[#1a1a1a]'}`}>
                  <div className="flex items-center gap-4">
                    <span className={`text-xl font-bold w-6 text-center ${player.rank <= 3 ? 'text-[#D4AF37]' : 'text-gray-600'}`}>{player.rank}</span>
                    <span className="text-gray-100 text-base flex items-center gap-2">{player.suit} {player.alias}</span>
                  </div>
                  <span className={`tracking-wider text-base font-bold ${player.rank === 1 ? 'text-[#D4AF37] [text-shadow:0_0_10px_rgba(212,175,55,0.3)]' : 'text-gray-400'}`}>{player.score}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ACTIVE BOUNTIES: The Identity Game interface */}
          <div className="bg-[#171717]/60 backdrop-blur-lg border border-[#8B0000]/40 rounded-2xl p-8 shadow-[0_15px_40px_rgba(0,0,0,0.7)] relative overflow-hidden">
             <div className="absolute -bottom-10 -right-10 text-[100px] text-[#1a1a1a] opacity-40 font-mono rotate-[-12deg]">{suits[1]}</div>
            
            <h2 className="text-3xl font-serif text-white mb-3 flex items-center gap-3">
              <Target className="text-[#8B0000] w-7 h-7" /> Active Bounties
            </h2>
            <p className="text-sm text-gray-400 mb-8 font-serif italic">Unmask operatives to steal their tokens. 50 Tokens per correct guess.</p>
            
            <div className="space-y-6 relative">
              <div className="flex gap-4">
                <select className="flex-1 bg-[#252525] border border-gray-700 text-white rounded-lg px-4 py-3 font-mono text-sm focus:border-[#8B0000] focus:ring-1 focus:ring-[#8B0000] outline-none">
                  <option>Select Target Alias...</option>
                  <option>Phantom</option>
                  <option>Rook</option>
                  <option>Cipher</option>
                </select>
                <input 
                  type="text" 
                  placeholder="Suspected Roll #" 
                  className="w-40 bg-[#252525] border border-gray-700 text-white rounded-lg px-4 py-3 font-mono text-sm placeholder:gray-600 focus:border-[#8B0000] focus:ring-1 focus:ring-[#8B0000] outline-none"
                />
              </div>
              <button className="w-full bg-gradient-to-r from-[#8B0000] to-[#600000] text-white font-bold font-mono px-6 py-4 rounded-xl hover:from-[#A00000] hover:to-[#8B0000] transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(139,0,0,0.3)] active:scale-[0.98]">
                <Search className="w-5 h-5" /> ATTEMPT CLASSIFIED MATCH
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Blueprint and Schedule (Span 8) */}
        <div className="xl:col-span-8 space-y-10">
          
          {/* Blueprint Map - Enhanced Detail and Glow */}
          <div className="bg-[#171717]/60 backdrop-blur-lg border border-[#C5A059]/20 rounded-2xl p-6 h-96 flex flex-col items-center justify-center relative overflow-hidden shadow-[0_15px_40px_rgba(0,0,0,0.7)]">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.06)_1.5px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.06)_1.5px,transparent_1px)] bg-[size:25px_25px]"></div>
            
            {/* Minimalist Vector Blueprint illustration elements */}
            <div className="absolute inset-0 z-0 p-8 opacity-20">
              <svg viewBox="0 0 100 100" className="w-full h-full text-[#C5A059] fill-none stroke-current stroke-[0.2]">
                <rect x="10" y="10" width="30" height="20" rx="1" />
                <rect x="50" y="10" width="40" height="30" rx="1" />
                <circle cx="25" cy="60" r="15" />
                <path d="M40 20 H50 M25 30 V45 M50 25 H60 V40 H50 Z" />
              </svg>
            </div>
            
            {/* Dynamic Map Blips (simulating real-time points) */}
            <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-[#D4AF37] rounded-full animate-pulse shadow-[0_0_15px_rgba(212,175,55,1)]"></div>
            <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-[#8B0000] rounded-full animate-pulse [animation-delay:0.5s] shadow-[0_0_15px_rgba(139,0,0,1)]"></div>
            
            <MapIcon className="text-[#C5A059]/70 w-20 h-20 mb-5 relative z-10" />
            <p className="text-[#C5A059] font-mono tracking-widest text-lg z-10 [text-shadow:0_0_10px_rgba(212,175,55,0.5)]">OPERATIONAL_BLUEPRINT_v3.2</p>
            <p className="text-gray-500 font-serif italic text-sm mt-3 z-10">Campus sectors mapped and encrypted. Active points highlighted.</p>
          </div>

          {/* Schedule - Rich Tabular look */}
          <div className="bg-[#171717]/60 backdrop-blur-lg border border-[#C5A059]/20 rounded-2xl p-8 shadow-[0_15px_40px_rgba(0,0,0,0.7)] relative">
            <h2 className="text-3xl font-serif text-white mb-8 flex items-center gap-3">
              <Calendar className="text-[#C5A059] w-7 h-7" /> Operations Roster (Nov 1st - 3rd)
            </h2>
            
            <div className="font-mono text-base border border-gray-800 rounded-lg overflow-hidden">
              <div className="grid grid-cols-12 bg-[#202020] p-4 text-gray-500 text-sm tracking-widest border-b border-gray-800">
                <div className="col-span-2">TIME</div>
                <div className="col-span-6">OPERATION</div>
                <div className="col-span-2 text-center">TYPE</div>
                <div className="col-span-2 text-right">ACCESS</div>
              </div>
              
              {[
                { time: '18:00', event: 'Mask Synthesis Workshop', type: suits[1], location: 'VOID_SECTOR_A' },
                { time: '20:30', event: 'High-Stakes Poker (Dummy Chips)', type: suits[2], location: 'CASINO_FLOOR_B' },
                { time: '22:00', event: 'The Syndicate Briefing (Secret Game Intro)', type: suits[0], location: 'UNDERGROUND_C' },
              ].map((op, i) => (
                <div key={i} className="grid grid-cols-12 p-4 border-b border-gray-800 last:border-b-0 hover:bg-[#1a1a1a] transition-colors items-center">
                  <div className="col-span-2 text-gray-400">{op.time}</div>
                  <div className="col-span-6 text-gray-100 font-bold">{op.event}</div>
                  <div className="col-span-2 text-center text-xl">{op.type}</div>
                  <div className="col-span-2 text-right">
                    <span className="text-[#C5A059] cursor-pointer hover:text-white hover:underline text-sm flex items-center gap-1 justify-end">
                      <Lock className="w-3.5 h-3.5" /> SECURE_LOC
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Floating Bottom Module: The Vault Input - Redesigned as a heavy lock */}
      <div className="fixed bottom-0 left-0 w-full p-6 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A] to-transparent flex justify-center pb-12 pointer-events-none">
        <div className="pointer-events-auto bg-[#1a1a1a] border-2 border-[#C5A059] shadow-[0_0_50px_rgba(212,175,55,0.3)] rounded-2xl p-3 flex items-center w-full max-w-lg focus-within:border-[#D4AF37] focus-within:shadow-[0_0_50px_rgba(212,175,55,0.5)] transition-all relative">
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 rounded-2xl"></div>
          <div className="pl-4 pr-3 relative z-10">
            <Lock className="text-[#C5A059] w-6 h-6 animate-pulse" />
          </div>
          <input 
            type="text" 
            placeholder="Enter Syndicate Access Code..." 
            className="bg-transparent border-none outline-none text-white font-mono flex-1 placeholder-gray-700 tracking-widest uppercase text-base relative z-10"
          />
          <button className="bg-gradient-to-b from-[#C5A059] to-[#D4AF37] text-black font-bold font-mono px-8 py-4 rounded-xl hover:from-white hover:to-gray-200 transition-colors flex items-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.5)] active:scale-[0.98] relative z-10">
            <Key className="w-5 h-5" /> UNLOCK
          </button>
        </div>
      </div>
      
    </div>
  );
}