'use client';

import React from 'react';

interface TimerProps {
  time: number;
}

export const Timer: React.FC<TimerProps> = ({ time }) => {
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-slate-900/60 border border-purple-500/20 backdrop-blur-md shadow-lg">
      <svg 
        className="w-5 h-5 text-purple-400 animate-pulse" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" 
        />
      </svg>
      <div className="flex flex-col">
        <span className="text-[10px] font-semibold text-purple-300 uppercase tracking-widest leading-none mb-1">Time</span>
        <span className="font-mono text-xl font-bold text-slate-100 tracking-wider tabular-nums leading-none">
          {formatTime(time)}
        </span>
      </div>
    </div>
  );
};
