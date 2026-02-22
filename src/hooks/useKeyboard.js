import { useMemo } from 'react';
import { useGame } from '../state/GameContext';

export function useKeyboard() {
  const { game } = useGame();

  // Compute keyboard letter states from submitted guesses
  const letterStates = useMemo(() => {
    const states = {};

    for (const rowIdx of game.submittedRows) {
      const word = game.guessedWords[rowIdx];
      if (!word || word.trim() === '') continue;

      for (let i = 0; i < word.length; i++) {
        const letter = word[i];
        if (letter === ' ') continue;

        const isCorrect = letter === game.correctWord[i];
        const isPresent = game.correctWord.includes(letter);

        const currentState = states[letter];
        if (isCorrect) {
          states[letter] = 'correct';
        } else if (isPresent && currentState !== 'correct') {
          states[letter] = 'present';
        } else if (!currentState) {
          states[letter] = 'absent';
        }
      }
    }

    return states;
  }, [game.submittedRows, game.guessedWords, game.correctWord]);

  return { letterStates };
}
