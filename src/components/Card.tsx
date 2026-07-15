'use client';

import React from 'react';
import { CardState } from '@/hooks/useMemoryGame';

interface CardProps {
  card: CardState;
  onClick: () => void;
}

export const Card: React.FC<CardProps> = ({ card, onClick }) => {
  const { isFlipped, isMatched, value } = card;

  return (
    <div 
      className="w-full aspect-square perspective-1000 cursor-pointer"
      onClick={onClick}
    >
      <div 
        className={`w-full h-full relative preserve-3d transition-transform duration-500 ease-out ${
          isFlipped || isMatched ? 'rotate-y-180' : ''
        }`}
      >
        {/* Card Back (Face Down) */}
        <div className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-br from-slate-950/80 via-slate-900/90 to-purple-950/70 border border-purple-500/20 shadow-lg flex items-center justify-center backface-hidden transition-all duration-300 hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:-translate-y-0.5 group">
          {/* Decorative grid pattern in back */}
          <div className="absolute inset-1.5 rounded-xl border border-purple-500/10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/10 via-transparent to-transparent flex items-center justify-center overflow-hidden">
            <div className="w-10 h-10 rounded-full border border-purple-500/20 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
              <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">?</span>
            </div>
          </div>
        </div>

        {/* Card Front (Face Up) */}
        <div 
          className={`absolute inset-0 w-full h-full rounded-2xl border flex items-center justify-center rotate-y-180 backface-hidden shadow-2xl transition-all duration-300 ${
            isMatched 
              ? 'bg-gradient-to-br from-emerald-950/40 via-slate-900/90 to-emerald-900/30 border-emerald-400/60 shadow-[0_0_25px_rgba(52,211,153,0.25)]'
              : 'bg-gradient-to-br from-cyan-950/30 via-slate-900/90 to-purple-950/30 border-cyan-400/50 shadow-[0_0_20px_rgba(34,211,238,0.15)]'
          }`}
        >
          <span 
            className={`text-4xl md:text-5xl select-none transform transition-transform duration-500 ${
              isFlipped || isMatched ? 'scale-100' : 'scale-75'
            }`}
          >
            {value}
          </span>
          
          {/* High-tech corner glow dot */}
          <div className={`absolute top-2 right-2 w-1.5 h-1.5 rounded-full ${isMatched ? 'bg-emerald-400 animate-ping' : 'bg-cyan-400'}`} />
          <div className={`absolute top-2 right-2 w-1.5 h-1.5 rounded-full ${isMatched ? 'bg-emerald-400' : 'bg-cyan-400'}`} />
        </div>
      </div>
    </div>
  );
};
