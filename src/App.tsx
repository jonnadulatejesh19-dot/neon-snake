/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Sparkles } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-fuchsia-500/30 overflow-x-hidden">
      {/* Background decorations */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950"></div>
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-fuchsia-600/10 rounded-full blur-[100px]"></div>
        <div className="absolute top-40 -right-40 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px]"></div>
        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] bg-emerald-600/5 rounded-full blur-[120px]"></div>
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNzUiIGhlaWdodD0iNzUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjEiIHN0cm9rZS1vcGFjaXR5PSIwLjAyNSIgZmlsbD0ibm9uZSI+PHBhdGggZD0iTTAgNzVINzVWMHoiLz48L2c+PC9zdmc+')] opacity-20 block mix-blend-overlay"></div>
      </div>
      
      <div className="relative z-10 flex flex-col min-h-screen p-4 md:p-8">
        
        {/* Header */}
        <header className="mb-4 md:mb-8 flex items-center justify-center gap-3">
          <Sparkles className="w-8 h-8 text-fuchsia-500 drop-shadow-[0_0_10px_rgba(217,70,239,0.8)]" />
          <h1 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-500 to-cyan-500 drop-shadow-[0_0_10px_rgba(217,70,239,0.2)] tracking-tighter">
            SYNTH <span className="text-emerald-400 drop-shadow-[0_0_10px_rgba(52,211,153,0.5)]">SNAKE</span>
          </h1>
        </header>
        
        {/* Main Content Area */}
        <main className="flex-1 w-full flex flex-col items-center justify-start gap-8 md:gap-12">
          
          {/* Game Container */}
          <div className="w-full flex justify-center mt-2 mb-4">
            <SnakeGame />
          </div>
          
          {/* Player Container - Sticky to bottom on small devices, or just flex-end */}
          <div className="w-full mt-auto sticky bottom-4 z-50">
            <MusicPlayer />
          </div>
        
        </main>
      </div>
    </div>
  );
}
