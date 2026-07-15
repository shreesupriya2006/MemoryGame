'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { themes } from '@/utils/themes';

export interface CardState {
  id: number;
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export type Difficulty = 'easy' | 'medium';

// Fisher-Yates Shuffle Algorithm
const shuffleArray = <T>(array: T[]): T[] => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

export const useMemoryGame = (initialDifficulty: Difficulty = 'easy', initialTheme: string = 'emojis') => {
  const [difficulty, setDifficultyState] = useState<Difficulty>(initialDifficulty);
  const [themeName, setThemeNameState] = useState<string>(initialTheme);
  const [cards, setCards] = useState<CardState[]>([]);
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [moves, setMoves] = useState<number>(0);
  const [elapsedTime, setElapsedTime] = useState<number>(0);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize and shuffle board
  const initializeBoard = useCallback((diff: Difficulty, theme: string) => {
    const selectedTheme = themes[theme] || themes['emojis'];
    const pairCount = diff === 'easy' ? 8 : 18; // 4x4 grid (8 pairs) or 6x6 grid (18 pairs)
    
    // Slice items needed for the current grid size
    const items = selectedTheme.items.slice(0, pairCount);
    
    // Duplicate items to form pairs
    const duplicatedItems = [...items, ...items];
    
    // Shuffle items
    const shuffledItems = shuffleArray(duplicatedItems);
    
    // Create card objects
    const initialCards: CardState[] = shuffledItems.map((val, index) => ({
      id: index,
      value: val,
      isFlipped: false,
      isMatched: false,
    }));
    
    setCards(initialCards);
    setFlippedIds([]);
    setMoves(0);
    setElapsedTime(0);
    setHasStarted(false);
    setIsFinished(false);
    
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Initialize board on first load or when difficulty/theme shifts
  useEffect(() => {
    initializeBoard(difficulty, themeName);
    
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [difficulty, themeName, initializeBoard]);

  // Timer runner effect
  useEffect(() => {
    if (hasStarted && !isFinished) {
      timerRef.current = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [hasStarted, isFinished]);

  // Click card action
  const selectCard = useCallback((cardId: number) => {
    // 1. Prevent clicking if game is finished
    if (isFinished) return;

    // 2. Prevent clicking if 2 cards are already flipped (matching in progress)
    if (flippedIds.length >= 2) return;

    const clickedCard = cards.find((c) => c.id === cardId);
    if (!clickedCard) return;

    // 3. Ignore clicks on already flipped or matched cards
    if (clickedCard.isFlipped || clickedCard.isMatched) return;

    // Start timer on the very first card flip
    if (!hasStarted) {
      setHasStarted(true);
    }

    // Flip the clicked card visually
    setCards((prevCards) =>
      prevCards.map((c) => (c.id === cardId ? { ...c, isFlipped: true } : c))
    );

    const nextFlippedIds = [...flippedIds, cardId];
    setFlippedIds(nextFlippedIds);

    // Evaluate pair if two cards are flipped
    if (nextFlippedIds.length === 2) {
      setMoves((prev) => prev + 1);
      const [firstId, secondId] = nextFlippedIds;
      const firstCard = cards.find((c) => c.id === firstId);
      const secondCard = clickedCard; // is secondCard

      if (firstCard && secondCard) {
        if (firstCard.value === secondCard.value) {
          // It's a match! Mark them as matched
          setCards((prevCards) =>
            prevCards.map((c) =>
              c.id === firstId || c.id === secondId ? { ...c, isMatched: true } : c
            )
          );
          setFlippedIds([]);
          
          // Check if game is completed
          setCards((prevCards) => {
            const updatedCards = prevCards.map((c) =>
              c.id === firstId || c.id === secondId ? { ...c, isMatched: true } : c
            );
            const allMatched = updatedCards.every((c) => c.isMatched);
            if (allMatched) {
              setIsFinished(true);
            }
            return updatedCards;
          });
        } else {
          // Mismatch: Flip back after 1000ms delay
          setTimeout(() => {
            setCards((prevCards) =>
              prevCards.map((c) =>
                c.id === firstId || c.id === secondId ? { ...c, isFlipped: false } : c
              )
            );
            setFlippedIds([]);
          }, 1000);
        }
      }
    }
  }, [cards, flippedIds, hasStarted, isFinished]);

  const resetGame = useCallback(() => {
    initializeBoard(difficulty, themeName);
  }, [difficulty, themeName, initializeBoard]);

  const changeDifficulty = useCallback((newDifficulty: Difficulty) => {
    setDifficultyState(newDifficulty);
    initializeBoard(newDifficulty, themeName);
  }, [themeName, initializeBoard]);

  const changeTheme = useCallback((newTheme: string) => {
    setThemeNameState(newTheme);
    initializeBoard(difficulty, newTheme);
  }, [difficulty, initializeBoard]);

  return {
    cards,
    moves,
    elapsedTime,
    isFinished,
    hasStarted,
    difficulty,
    themeName,
    selectCard,
    resetGame,
    changeDifficulty,
    changeTheme,
  };
};
