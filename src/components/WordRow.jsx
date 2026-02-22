import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';
import LetterTile from './LetterTile';

const WordRow = memo(function WordRow({
  word,
  correctWord,
  correctLetterObject,
  isSubmitted,
  isCurrent,
  isBlindMode,
  echoLetters,
  shouldReveal,
  isShaking,
}) {
  const letters = word.split('');

  const statuses = useMemo(() => {
    if (!isSubmitted || !correctWord) return letters.map(() => 'empty');

    const result = Array(letters.length).fill('absent');
    const remaining = { ...correctLetterObject };

    // First pass: correct positions
    for (let i = 0; i < letters.length; i++) {
      if (letters[i] === correctWord[i]) {
        result[i] = 'correct';
        remaining[letters[i]] = (remaining[letters[i]] || 1) - 1;
      }
    }

    // Second pass: present but wrong position
    for (let i = 0; i < letters.length; i++) {
      if (
        result[i] !== 'correct' &&
        letters[i] !== ' ' &&
        remaining[letters[i]] > 0
      ) {
        result[i] = 'present';
        remaining[letters[i]]--;
      }
    }

    return result;
  }, [letters, isSubmitted, correctWord, correctLetterObject]);

  return (
    <motion.div
      className="flex gap-1.5 sm:gap-2"
      animate={
        isShaking
          ? {
              x: [0, -8, 8, -6, 6, -3, 3, 0],
              transition: { duration: 0.5 },
            }
          : {}
      }
    >
      {letters.map((letter, index) => {
        const echoGhost =
          !isSubmitted && !isCurrent && echoLetters && echoLetters[index];
        const displayLetter = echoGhost || letter;

        return (
          <LetterTile
            key={index}
            letter={displayLetter}
            status={statuses[index]}
            isSubmitted={isSubmitted}
            isBlindMode={isBlindMode}
            isEchoGhost={!!echoGhost && letter === ' '}
            flipDelay={index * 150}
            shouldReveal={shouldReveal || isSubmitted}
            isCurrent={isCurrent}
          />
        );
      })}
    </motion.div>
  );
});

export default WordRow;
