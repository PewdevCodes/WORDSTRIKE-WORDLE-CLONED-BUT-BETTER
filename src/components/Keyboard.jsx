import { memo, useCallback, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '../state/GameContext';
import { useGameLogic } from '../hooks/useGameLogic';
import { useKeyboard } from '../hooks/useKeyboard';
import { Delete, CornerDownLeft } from 'lucide-react';

const KEYBOARD_ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['enter', 'z', 'x', 'c', 'v', 'b', 'n', 'm', 'backspace'],
];

const KeyButton = memo(function KeyButton({
  keyVal,
  state,
  isBlindMode,
  onClick,
}) {
  const [pressing, setPressing] = useState(false);
  const isSpecial = keyVal === 'enter' || keyVal === 'backspace';
  const isWide = isSpecial;

  let bgColor = 'bg-slate-600/80 hover:bg-slate-500/80';
  let textColor = 'text-white';

  if (state === 'correct' && !isBlindMode) {
    bgColor =
      'bg-emerald-500 hover:bg-emerald-400 shadow-[0_0_10px_rgba(34,197,94,0.3)]';
  } else if (state === 'present' && !isBlindMode) {
    bgColor =
      'bg-amber-500 hover:bg-amber-400 shadow-[0_0_10px_rgba(234,179,8,0.3)]';
  } else if (state === 'absent') {
    bgColor = 'bg-slate-800/80 hover:bg-slate-700/80';
    textColor = 'text-slate-500';
  } else if (isBlindMode && (state === 'correct' || state === 'present')) {
    bgColor =
      'bg-purple-700/60 hover:bg-purple-600/60 shadow-[0_0_10px_rgba(139,92,246,0.3)]';
  }

  const handleClick = useCallback(() => {
    setPressing(true);
    setTimeout(() => setPressing(false), 100);
    onClick(keyVal);
  }, [keyVal, onClick]);

  return (
    <motion.button
      className={`
        ${isWide ? 'px-3 sm:px-4 min-w-[56px] sm:min-w-[65px]' : 'w-8 sm:w-10 md:w-11'}
        h-12 sm:h-14
        rounded-lg font-bold text-xs sm:text-sm uppercase
        flex items-center justify-center
        transition-colors duration-200
        active:scale-95
        ${bgColor} ${textColor}
      `}
      onClick={handleClick}
      animate={pressing ? { scale: 0.92 } : { scale: 1 }}
      transition={{ duration: 0.08 }}
      whileTap={{ scale: 0.92 }}
    >
      {keyVal === 'enter' ? (
        <CornerDownLeft size={18} />
      ) : keyVal === 'backspace' ? (
        <Delete size={18} />
      ) : (
        keyVal.toUpperCase()
      )}
    </motion.button>
  );
});

export default function Keyboard() {
  const { game } = useGame();
  const { submitGuess, typeLetter, deleteLetter } = useGameLogic();
  const { letterStates } = useKeyboard();
  const isBlindMode = game.activeModifiers.includes('blind');

  const handleKey = useCallback(
    (key) => {
      if (game.gameOver) return;
      if (key === 'enter') submitGuess();
      else if (key === 'backspace') deleteLetter();
      else typeLetter(key);
    },
    [game.gameOver, submitGuess, deleteLetter, typeLetter],
  );

  // Physical keyboard handler — single registration point
  useEffect(() => {
    if (game.screen !== 'playing' || game.gameOver) return;

    function handleKeyDown(e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Enter') {
        e.preventDefault();
        submitGuess();
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        deleteLetter();
      } else if (/^[a-zA-Z]$/.test(e.key)) {
        typeLetter(e.key.toLowerCase());
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [game.screen, game.gameOver, submitGuess, typeLetter, deleteLetter]);

  return (
    <motion.div
      className="flex flex-col items-center gap-1.5 pt-2 pb-1 w-full max-w-lg mx-auto"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      {/* Blind mode fog effect over keyboard */}
      {isBlindMode && (
        <div
          className="absolute inset-0 pointer-events-none rounded-xl opacity-20"
          style={{ backdropFilter: 'blur(1px)' }}
        />
      )}

      {KEYBOARD_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-1 sm:gap-1.5">
          {row.map((key) => (
            <KeyButton
              key={key}
              keyVal={key}
              state={letterStates[key]}
              isBlindMode={isBlindMode}
              onClick={handleKey}
            />
          ))}
        </div>
      ))}
    </motion.div>
  );
}
