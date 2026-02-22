import { useCallback, useEffect } from 'react';
import { useGame } from '../state/GameContext';
import { fetchRandomWord, getLetterCounts } from '../utils/wordService';
import { calculateXP } from '../utils/xpCalculator';
import { TOTAL_GUESSES } from '../state/gameReducer';

export function useGameLogic() {
  const { game, gameDispatch, progressionDispatch } = useGame();

  const startNewGame = useCallback(async () => {
    gameDispatch({ type: 'RESET_GAME' });
    const word = await fetchRandomWord();
    const letterObject = getLetterCounts(word);
    gameDispatch({ type: 'SET_WORD', word, letterObject });
  }, [gameDispatch]);

  const submitGuess = useCallback(() => {
    gameDispatch({ type: 'SUBMIT_GUESS' });
  }, [gameDispatch]);

  const typeLetter = useCallback(
    (letter) => {
      gameDispatch({ type: 'TYPE_LETTER', letter });
    },
    [gameDispatch],
  );

  const deleteLetter = useCallback(() => {
    gameDispatch({ type: 'DELETE_LETTER' });
  }, [gameDispatch]);

  // Handle game over -> show summary and grant XP
  useEffect(() => {
    if (game.gameOver && game.matchStats) {
      const timer = setTimeout(() => {
        const xp = calculateXP(
          game.matchStats.won,
          game.matchStats.guessesUsed,
          TOTAL_GUESSES,
          game.matchStats.modifiers,
        );
        progressionDispatch({
          type: 'ADD_XP',
          amount: xp,
          won: game.matchStats.won,
        });
        progressionDispatch({ type: 'UPDATE_STREAK' });
        gameDispatch({ type: 'SHOW_SUMMARY' });
      }, 2200);
      return () => clearTimeout(timer);
    }
  }, [game.gameOver, game.matchStats, gameDispatch, progressionDispatch]);

  // Clear shake animation
  useEffect(() => {
    if (game.shakeRow >= 0) {
      const timer = setTimeout(() => {
        gameDispatch({ type: 'CLEAR_SHAKE' });
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [game.shakeRow, gameDispatch]);

  return { startNewGame, submitGuess, typeLetter, deleteLetter };
}
