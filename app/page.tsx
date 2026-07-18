import React from 'react';
import { Shield, Key, Map as MapIcon, Calendar, Trophy, User, Lock } from 'lucide-react';

export default function SyndicateDashboard() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-gray-200 font-sans selection:bg-[#D4AF37] selection:text-black p-4 md:p-8 flex flex-col items-center">
      
      {/* Top Navigation */}
      <header className="w-full max-w-6xl flex justify-between items-center pb-6 border-b border-[#D4AF37]/30 mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#171717] rounded-full border border-[#D4AF37]/50 shadow-[0_0_15px_rgba(212,175,55,0.1)]">
            <User className="text-[#D4AF37] w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-serif text-white tracking-wider">Agent 47</h1>
            <p className="text-xs text-gray-500 font-mono">ID: 24-B-7892</p>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-[#171717] px-6 py-3 rounded-lg border border-[#D4AF37]/30 shadow-[0_0_20px_rgba(212,175,55,0.15)]">
          <Shield className="text-[#D4AF37] w-5 h-5" />
          <span className="font-mono text-[#D4AF37] text-lg font-bold tracking-widest">
            5,420
          </span>
        </div>
      </header>

      {/* Main Grid */}
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Module: Leaderboard */}
        <div className="lg:col-span-1 bg-[#171717]/80 backdrop-blur-md border border-gray-800 rounded-xl p-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-50"></div>
          <h2 className="text-2xl font-serif text-white mb-6 flex items-center gap-2">
            <Trophy className="text-[#D4AF37] w-6 h-6" /> The Syndicate
          </h2>
          <div className="space-y-4 font-mono">
            {[
              { alias: 'Phantom', score: '12,400', color: 'text-[#D4AF37]' },
              { alias: 'Rook', score: '11,250', color: 'text-gray-300' },
              { alias: 'Cipher', score: '10,900', color: 'text-orange-700' },
              { alias: 'Viper', score: '9,450', color: 'text-gray-500' },
              { alias: 'Omen', score: '8,200', color: 'text-gray-500' },
            ].map((player, i) => (
              <div key={player.alias} className="flex justify-between items-center p-3 hover:bg-[#2A2A2A] transition-colors rounded border border-transparent hover:border-gray-700">
                <div className="flex items-center gap-3">
                  <span className={`text-sm ${player.color}`}>0{i + 1}</span>
                  <span className="text-gray-100">{player.alias}</span>
                </div>
                <span className={`tracking-wider ${player.color}`}>{player.score}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Center Module: Map & Schedule */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Blueprint Map Placeholder */}
          <div className="bg-[#171717]/80 backdrop-blur-md border border-gray-800 rounded-xl p-6 h-72 flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.05)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
            <MapIcon className="text-[#D4AF37]/50 w-16 h-16 mb-4 group-hover:scale-110 transition-transform" />
            <p className="text-[#D4AF37] font-mono tracking-widest text-sm z-10">CAMPUS_BLUEPRINT_ENCRYPTED</p>
            <p className="text-gray-600 font-mono text-xs mt-2 z-10">Map vector graphic to be inserted here.</p>
          </div>

          {/* Schedule */}
          <div className="bg-[#171717]/80 backdrop-blur-md border border-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-serif text-white mb-6 flex items-center gap-2">
              <Calendar className="text-[#D4AF37] w-5 h-5" /> Operations Roster
            </h2>
            <div className="space-y-3 font-mono text-sm">
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-400">18:00</span>
                <span className="text-gray-200">Mask Synthesis Workshop</span>
                <span className="text-[#D4AF37] cursor-pointer hover:underline">REGISTER</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-400">20:30</span>
                <span className="text-gray-200">High-Stakes Poker (Dummy Chips)</span>
                <span className="text-[#D4AF37] cursor-pointer hover:underline">LOCATION</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Bottom Module: The Vault Input */}
      <div className="fixed bottom-0 left-0 w-full p-6 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A] to-transparent flex justify-center pb-12 pointer-events-none">
        <div className="pointer-events-auto bg-[#171717] border border-[#D4AF37]/40 shadow-[0_0_30px_rgba(139,0,0,0.15)] rounded-full p-2 flex items-center w-full max-w-md focus-within:border-[#D4AF37] focus-within:shadow-[0_0_30px_rgba(212,175,55,0.2)] transition-all">
          <div className="pl-4 pr-2">
            <Lock className="text-[#D4AF37] w-5 h-5" />
          </div>
          <input 
            type="text" 
            placeholder="Enter Access Code..." 
            className="bg-transparent border-none outline-none text-white font-mono flex-1 placeholder-gray-600 tracking-widest uppercase"
          />
          <button className="bg-[#D4AF37] text-black font-bold font-mono px-6 py-3 rounded-full hover:bg-white transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(212,175,55,0.4)]">
            <Key className="w-4 h-4" /> SUBMIT
          </button>
        </div>
      </div>
      
    </div>
  );
}