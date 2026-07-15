'use client';

import React from 'react';
import { Card } from './Card';
import { CardState } from '@/hooks/useMemoryGame';

interface BoardProps {
  cards: CardState[];
  difficulty: 'easy' | 'medium';
  onCardClick: (id: number) => void;
}

export const Board: React.FC<BoardProps> = ({ cards, difficulty, onCardClick }) => {
  return (
    <div 
      className={`grid gap-2 md:gap-3.5 w-full max-w-[650px] mx-auto p-4 rounded-3xl bg-slate-950/40 backdrop-blur-xl border border-slate-800/40 shadow-2xl ${
        difficulty === 'easy' 
          ? 'grid-cols-4' 
          : 'grid-cols-6'
      }`}
    >
      {cards.map((card) => (
        <Card 
          key={card.id} 
          card={card} 
          onClick={() => onCardClick(card.id)} 
        />
      ))}
    </div>
  );
};
