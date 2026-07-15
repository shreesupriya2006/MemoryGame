'use client';

import React from 'react';
import { useMemoryGame } from '@/hooks/useMemoryGame';
import { Board } from '@/components/Board';
import { GameControls } from '@/components/GameControls';
import { Timer } from '@/components/Timer';
import { MoveCounter } from '@/components/MoveCounter';
import { WinModal } from '@/components/WinModal';

export default function Home() {
  const {
    cards,
    moves,
    elapsedTime,
    isFinished,
    difficulty,
    themeName,
    selectCard,
    resetGame,
    changeDifficulty,
    changeTheme,
  } = useMemoryGame();

  return (
    <main className="flex flex-col min-h-screen w-full items-center justify-between p-4 md:p-8 bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950/40 relative">
      {/* Background glowing ambient blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] rounded-full bg-purple-600/10 blur-[100px] md:blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] rounded-full bg-cyan-600/10 blur-[100px] md:blur-[120px] pointer-events-none" />

      {/* Main Container */}
      <div className="flex flex-col flex-1 w-full max-w-4xl mx-auto items-center gap-6 md:gap-8 z-10 py-6">
        
        {/* Header */}
        <header className="text-center flex flex-col items-center gap-2">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400 bg-clip-text text-transparent drop-shadow-md">
            AETHER MATCH
          </h1>
          <p className="text-slate-400 text-xs md:text-sm font-semibold tracking-widest uppercase opacity-85">
            Quantum Memory Card Matcher
          </p>
        </header>

        {/* Dashboard Section (Stats & Control panel) */}
        <div className="w-full flex flex-col gap-4">
          {/* Metrics Displays */}
          <div className="flex items-center justify-center gap-4">
            <Timer time={elapsedTime} />
            <MoveCounter moves={moves} />
          </div>

          {/* Core Controls */}
          <GameControls
            difficulty={difficulty}
            themeName={themeName}
            onDifficultyChange={changeDifficulty}
            onThemeChange={changeTheme}
            onReset={resetGame}
          />
        </div>

        {/* Game Grid Board */}
        <section className="w-full flex-1 flex items-center justify-center">
          <Board
            cards={cards}
            difficulty={difficulty}
            onCardClick={selectCard}
          />
        </section>

        {/* Footer */}
        <footer className="text-center text-[10px] text-slate-500 font-semibold tracking-wider uppercase mt-4">
          Designed with Next.js App Router & Tailwind CSS • Made for Vercel
        </footer>
      </div>

      {/* Victory modal trigger */}
      <WinModal
        isOpen={isFinished}
        moves={moves}
        time={elapsedTime}
        difficulty={difficulty}
        onPlayAgain={resetGame}
      />
    </main>
  );
}
