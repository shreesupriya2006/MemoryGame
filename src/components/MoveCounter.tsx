'use client';

import React from 'react';

interface MoveCounterProps {
  moves: number;
}

export const MoveCounter: React.FC<MoveCounterProps> = ({ moves }) => {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-slate-900/60 border border-cyan-500/20 backdrop-blur-md shadow-lg">
      <svg 
        className="w-5 h-5 text-cyan-400" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" 
        />
      </svg>
      <div className="flex flex-col">
        <span className="text-[10px] font-semibold text-cyan-300 uppercase tracking-widest leading-none mb-1">Moves</span>
        <span className="font-mono text-xl font-bold text-slate-100 tracking-wider tabular-nums leading-none">
          {moves}
        </span>
      </div>
    </div>
  );
};
