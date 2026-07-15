'use client';

import React, { useEffect, useRef } from 'react';

interface WinModalProps {
  isOpen: boolean;
  moves: number;
  time: number;
  difficulty: 'easy' | 'medium';
  onPlayAgain: () => void;
}

// Internal custom Canvas-based confetti system to avoid external dependencies
const ConfettiCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const colors = ['#f43f5e', '#3b82f6', '#10b981', '#eab308', '#a855f7', '#06b6d4'];
    const particleCount = 120;
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * -height - 20,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedX: Math.random() * 4 - 2,
      speedY: Math.random() * 3 + 2,
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 4 - 2,
    }));

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;

        if (p.y > height) {
          p.y = -20;
          p.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[60] w-full h-full" />;
};

export const WinModal: React.FC<WinModalProps> = ({
  isOpen,
  moves,
  time,
  difficulty,
  onPlayAgain,
}) => {
  if (!isOpen) return null;

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Calculate matching accuracy (e.g. perfect score is 8 moves for easy difficulty, 18 for medium)
  const perfectMoves = difficulty === 'easy' ? 8 : 18;
  const accuracy = Math.min(100, Math.round((perfectMoves / Math.max(1, moves)) * 100));

  return (
    <>
      <ConfettiCanvas />
      <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in">
        {/* Modal Container */}
        <div className="relative max-w-md w-full rounded-3xl bg-slate-900 border border-slate-800/80 p-8 text-center shadow-2xl flex flex-col items-center overflow-hidden">
          {/* Glassmorphic decorative circles */}
          <div className="absolute -top-10 -left-10 w-24 h-24 rounded-full bg-purple-500/10 blur-xl" />
          <div className="absolute -bottom-10 -right-10 w-24 h-24 rounded-full bg-cyan-500/10 blur-xl" />

          {/* Trophy Header */}
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center shadow-lg shadow-yellow-500/20 mb-6 scale-up-animation">
            <svg 
              className="w-10 h-10 text-slate-950" 
              fill="currentColor" 
              viewBox="0 0 20 20" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
          </div>

          {/* Congratulations message in playful tone */}
          <h2 className="text-3xl font-extrabold text-slate-50 mb-2">
            Incredible! You Won! 🎉
          </h2>
          <p className="text-slate-400 text-sm mb-6">
            You have successfully matched all the card pairs! Your brain is operating at maximum capacity.
          </p>

          {/* Statistics Grid */}
          <div className="grid grid-cols-3 gap-3 w-full mb-8">
            <div className="p-3.5 rounded-2xl bg-slate-950/50 border border-purple-500/15">
              <span className="block text-[10px] font-bold text-purple-400 uppercase tracking-widest mb-1">Time</span>
              <span className="font-mono text-lg font-bold text-slate-100">{formatTime(time)}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-950/50 border border-cyan-500/15">
              <span className="block text-[10px] font-bold text-cyan-400 uppercase tracking-widest mb-1">Moves</span>
              <span className="font-mono text-lg font-bold text-slate-100">{moves}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-950/50 border border-emerald-500/15">
              <span className="block text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-1">Accuracy</span>
              <span className="font-mono text-lg font-bold text-slate-100">{accuracy}%</span>
            </div>
          </div>

          {/* Action button */}
          <button
            onClick={onPlayAgain}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:via-indigo-500 hover:to-cyan-500 text-white font-bold text-base shadow-xl shadow-indigo-500/20 active:scale-95 transition-all duration-200"
          >
            Play Again
          </button>
        </div>
      </div>
    </>
  );
};
