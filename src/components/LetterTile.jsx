import { useState, useEffect, memo } from 'react';
import { motion } from 'framer-motion';

const LetterTile = memo(function LetterTile({
  letter,
  status,
  isSubmitted,
  isBlindMode,
  isEchoGhost,
  flipDelay = 0,
  shouldReveal,
  isCurrent,
}) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (shouldReveal && !revealed) {
      const timer = setTimeout(() => setRevealed(true), flipDelay);
      return () => clearTimeout(timer);
    }
  }, [shouldReveal, flipDelay, revealed]);

  const displayLetter = letter && letter !== ' ' ? letter.toUpperCase() : '';

  // Determine visual state
  let bgColor = 'bg-transparent';
  let borderColor = 'border-slate-700/40';
  let shadowClass = '';
  let textColor = 'text-white';

  if (revealed && isSubmitted) {
    if (isBlindMode) {
      bgColor = 'bg-purple-900/40';
      borderColor = 'border-purple-500/60';
      shadowClass = 'shadow-[0_0_12px_rgba(139,92,246,0.3)]';
    } else if (status === 'correct') {
      bgColor = 'bg-emerald-500';
      borderColor = 'border-emerald-400';
      shadowClass = 'shadow-[0_0_15px_rgba(34,197,94,0.5)]';
    } else if (status === 'present') {
      bgColor = 'bg-amber-500';
      borderColor = 'border-amber-400';
      shadowClass = 'shadow-[0_0_15px_rgba(234,179,8,0.5)]';
    } else {
      bgColor = 'bg-slate-700/80';
      borderColor = 'border-slate-600/60';
    }
  } else if (displayLetter) {
    borderColor = 'border-purple-500/50';
  }

  if (isEchoGhost) {
    textColor = 'text-cyan-400/30';
    borderColor = 'border-cyan-500/20';
  }

  return (
    <motion.div
      className={`
        relative w-[52px] h-[52px] sm:w-[58px] sm:h-[58px] md:w-[62px] md:h-[62px]
        flex items-center justify-center
        border-2 rounded-lg
        text-2xl sm:text-3xl font-bold uppercase select-none
        transition-colors duration-300
        ${bgColor} ${borderColor} ${shadowClass} ${textColor}
      `}
      initial={false}
      animate={
        revealed && isSubmitted
          ? {
              rotateX: [0, 90, 0],
              transition: {
                duration: 0.5,
                delay: flipDelay / 1000,
                times: [0, 0.5, 1],
              },
            }
          : displayLetter && isCurrent
            ? { scale: [1, 1.08, 1], transition: { duration: 0.1 } }
            : {}
      }
    >
      {displayLetter}
      {/* Subtle inner glow for revealed correct/present */}
      {revealed &&
        isSubmitted &&
        !isBlindMode &&
        (status === 'correct' || status === 'present') && (
          <div className="absolute inset-0 rounded-lg opacity-10 bg-white blur-sm pointer-events-none" />
        )}
    </motion.div>
  );
});

export default LetterTile;
