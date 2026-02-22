import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../state/GameContext';
import WordRow from './WordRow';
import { TOTAL_GUESSES } from '../state/gameReducer';

export default function GameBoard() {
  const { game } = useGame();
  const {
    guessedWords,
    correctWord,
    correctLetterObject,
    wordCount,
    currentWord,
    activeModifiers,
    submittedRows,
    shakeRow,
    revealRow,
    gameOver,
  } = game;

  const isBlindMode = activeModifiers.includes('blind');
  const isEchoMode = activeModifiers.includes('echo');

  // Calculate echo ghost letters for empty rows
  const echoData = useMemo(() => {
    if (!isEchoMode) return {};
    const echoes = {};

    for (let row = 0; row < TOTAL_GUESSES; row++) {
      if (submittedRows.includes(row)) continue;
      const ghostLetters = {};
      for (const subRow of submittedRows) {
        const word = guessedWords[subRow];
        for (let col = 0; col < word.length; col++) {
          if (word[col] === correctWord[col]) {
            ghostLetters[col] = word[col];
          }
        }
      }
      if (Object.keys(ghostLetters).length > 0) {
        echoes[row] = ghostLetters;
      }
    }
    return echoes;
  }, [isEchoMode, submittedRows, guessedWords, correctWord]);

  // For Blind Mode, reveal all rows on game over
  const blindRevealAll = isBlindMode && gameOver;

  return (
    <motion.div
      className="flex flex-col items-center gap-1.5 sm:gap-2 py-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Blind mode fog overlay */}
      {isBlindMode && !gameOver && (
        <div
          className="absolute inset-0 pointer-events-none z-10 rounded-xl"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 30%, rgba(139,92,246,0.05) 100%)',
          }}
        />
      )}

      {Array.from({ length: TOTAL_GUESSES }).map((_, index) => {
        const isCurrentRow = index === wordCount;
        const isSubmitted = submittedRows.includes(index);
        const word = isCurrentRow ? currentWord : guessedWords[index];
        const isNewReveal = revealRow === index;

        return (
          <WordRow
            key={index}
            rowIndex={index}
            word={word}
            correctWord={correctWord}
            correctLetterObject={correctLetterObject}
            isSubmitted={isSubmitted}
            isCurrent={isCurrentRow}
            isBlindMode={isBlindMode && !blindRevealAll}
            echoLetters={echoData[index]}
            shouldReveal={isNewReveal || (blindRevealAll && isSubmitted)}
            isShaking={shakeRow === index}
          />
        );
      })}

      {/* Submission particle burst */}
      <AnimatePresence>
        {revealRow >= 0 && (
          <motion.div
            key={`burst-${revealRow}`}
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <div
              className="absolute inset-0 rounded-xl"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(139,92,246,0.15) 0%, transparent 70%)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
