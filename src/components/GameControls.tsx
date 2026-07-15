'use client';

import React from 'react';
import { Difficulty } from '@/hooks/useMemoryGame';
import { themes } from '@/utils/themes';

interface GameControlsProps {
  difficulty: Difficulty;
  themeName: string;
  onDifficultyChange: (diff: Difficulty) => void;
  onThemeChange: (theme: string) => void;
  onReset: () => void;
}

export const GameControls: React.FC<GameControlsProps> = ({
  difficulty,
  themeName,
  onDifficultyChange,
  onThemeChange,
  onReset,
}) => {
  return (
    <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-4 w-full max-w-[650px] mx-auto p-4 rounded-3xl bg-slate-900/40 backdrop-blur-xl border border-slate-800/30 shadow-xl">
      {/* Selection controls */}
      <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
        {/* Theme Picker */}
        <div className="relative flex-1 min-w-[140px] md:flex-none">
          <label className="absolute -top-2 left-3 px-1 text-[9px] font-bold text-cyan-400 uppercase bg-slate-950 leading-none">
            Theme
          </label>
          <select
            value={themeName}
            onChange={(e) => onThemeChange(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-200 text-sm font-medium focus:border-cyan-400/80 focus:outline-none transition-colors cursor-pointer appearance-none"
          >
            {Object.entries(themes).map(([key, theme]) => (
              <option key={key} value={key} className="bg-slate-950 text-slate-200">
                {theme.icon} {theme.name}
              </option>
            ))}
          </select>
          {/* Custom arrow decoration */}
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 text-[10px]">
            ▼
          </div>
        </div>

        {/* Difficulty Selector */}
        <div className="relative flex-1 min-w-[140px] md:flex-none">
          <label className="absolute -top-2 left-3 px-1 text-[9px] font-bold text-purple-400 uppercase bg-slate-950 leading-none">
            Difficulty
          </label>
          <select
            value={difficulty}
            onChange={(e) => onDifficultyChange(e.target.value as Difficulty)}
            className="w-full px-3 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-200 text-sm font-medium focus:border-purple-400/80 focus:outline-none transition-colors cursor-pointer appearance-none"
          >
            <option value="easy" className="bg-slate-950 text-slate-200">
              ⚡ 4x4 Grid (8 pairs)
            </option>
            <option value="medium" className="bg-slate-950 text-slate-200">
              🔥 6x6 Grid (18 pairs)
            </option>
          </select>
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 text-[10px]">
            ▼
          </div>
        </div>
      </div>

      {/* Action button */}
      <button
        onClick={onReset}
        className="group flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-slate-50 text-sm font-semibold shadow-lg shadow-purple-500/10 hover:shadow-cyan-500/20 active:scale-95 transition-all duration-200 w-full md:w-auto"
      >
        <svg
          className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89M9 11l3-3 3 3"
          />
        </svg>
        Reset Game
      </button>
    </div>
  );
};
