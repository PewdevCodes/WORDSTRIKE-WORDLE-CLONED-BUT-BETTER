import { motion } from 'framer-motion';
import { useGame } from '../state/GameContext';
import { TOTAL_GUESSES } from '../state/gameReducer';
import { Trophy, X, Zap, RotateCcw, Home, Flame } from 'lucide-react';

export default function MatchSummary({ onPlayAgain, onBackToMenu }) {
  const { game, progression } = useGame();
  const { matchStats } = game;
  const { xpGainAnimation, level, dailyStreak } = progression;

  if (!matchStats) return null;

  const { won, guessesUsed, correctWord, modifiers } = matchStats;
  const xpGained = xpGainAnimation?.amount || 0;
  const leveledUp = xpGainAnimation?.leveledUp || false;

  // Generate guess distribution bar
  const guessPercent = Math.round((guessesUsed / TOTAL_GUESSES) * 100);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="w-full max-w-sm mx-4 bg-slate-900/95 border border-slate-700/50
          rounded-2xl overflow-hidden shadow-2xl"
        initial={{ scale: 0.85, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25, delay: 0.1 }}
      >
        {/* Result header */}
        <div
          className={`p-6 text-center relative overflow-hidden
          ${won ? 'bg-gradient-to-b from-emerald-500/20 to-transparent' : 'bg-gradient-to-b from-red-500/15 to-transparent'}
        `}
        >
          {/* Animated background particles */}
          {won && (
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-emerald-400/40 rounded-full"
                  initial={{
                    x: '50%',
                    y: '50%',
                    scale: 0,
                  }}
                  animate={{
                    x: `${20 + Math.random() * 60}%`,
                    y: `${10 + Math.random() * 80}%`,
                    scale: [0, 1, 0],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 2,
                    delay: 0.2 + i * 0.15,
                    repeat: Infinity,
                    repeatDelay: 1,
                  }}
                />
              ))}
            </div>
          )}

          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
          >
            {won ? (
              <Trophy size={48} className="text-amber-400 mx-auto mb-3" />
            ) : (
              <X size={48} className="text-red-400 mx-auto mb-3" />
            )}
          </motion.div>

          <motion.h2
            className={`text-2xl font-black ${won ? 'text-emerald-300' : 'text-red-300'}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            {won ? 'VICTORY!' : 'DEFEAT'}
          </motion.h2>

          <motion.p
            className="text-sm text-slate-400 mt-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {won
              ? `Solved in ${guessesUsed} guess${guessesUsed > 1 ? 'es' : ''}!`
              : `The word was "${correctWord.toUpperCase()}"`}
          </motion.p>
        </div>

        {/* Stats */}
        <div className="px-6 pb-4">
          {/* XP Gain */}
          <motion.div
            className="bg-slate-800/50 rounded-xl p-4 mb-4 border border-slate-700/30"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-400 uppercase tracking-wide font-bold">
                XP Earned
              </span>
              <motion.span
                className="text-lg font-black text-purple-400 flex items-center gap-1"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, delay: 0.8 }}
              >
                <Zap size={16} />+{xpGained}
              </motion.span>
            </div>

            {/* XP breakdown */}
            <div className="space-y-1 text-[11px]">
              <div className="flex justify-between text-slate-500">
                <span>{won ? 'Win bonus' : 'Participation'}</span>
                <span>{won ? '+100' : '+25'}</span>
              </div>
              {won && (
                <div className="flex justify-between text-slate-500">
                  <span>
                    Speed bonus ({TOTAL_GUESSES - guessesUsed} remaining)
                  </span>
                  <span>+{(TOTAL_GUESSES - guessesUsed) * 20}</span>
                </div>
              )}
              {modifiers.map((m) => (
                <div
                  key={m}
                  className="flex justify-between text-purple-400/70"
                >
                  <span className="capitalize">{m} mode multiplier</span>
                  <span>applied</span>
                </div>
              ))}
            </div>

            {leveledUp && (
              <motion.div
                className="mt-3 p-2 rounded-lg bg-gradient-to-r from-purple-500/20 to-cyan-500/20
                  border border-purple-500/30 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 }}
              >
                <span className="text-sm font-black text-purple-300">
                  🎉 LEVEL UP! → Level {level}
                </span>
              </motion.div>
            )}
          </motion.div>

          {/* Daily streak */}
          {dailyStreak > 0 && (
            <motion.div
              className="flex items-center justify-center gap-2 mb-4 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <Flame size={16} className="text-orange-400" />
              <span className="text-orange-300 font-bold">
                {dailyStreak} day streak!
              </span>
            </motion.div>
          )}

          {/* Performance bar */}
          <motion.div
            className="mb-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <div className="flex justify-between text-[10px] text-slate-500 mb-1">
              <span>Performance</span>
              <span>
                {guessesUsed}/{TOTAL_GUESSES} guesses
              </span>
            </div>
            <div className="h-2 bg-slate-700/40 rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${
                  won
                    ? guessesUsed <= 2
                      ? 'bg-gradient-to-r from-emerald-400 to-cyan-400'
                      : guessesUsed <= 4
                        ? 'bg-gradient-to-r from-emerald-500 to-emerald-400'
                        : 'bg-gradient-to-r from-amber-500 to-amber-400'
                    : 'bg-gradient-to-r from-red-500 to-red-400'
                }`}
                initial={{ width: 0 }}
                animate={{ width: `${won ? 100 - guessPercent + 20 : 15}%` }}
                transition={{ duration: 1, delay: 0.8 }}
              />
            </div>
          </motion.div>

          {/* Actions */}
          <div className="flex gap-3">
            <motion.button
              onClick={onBackToMenu}
              className="flex-1 py-3 rounded-xl border-2 border-slate-700/40 text-slate-400
                font-bold text-sm hover:bg-slate-800/50 transition-all flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Home size={16} /> Menu
            </motion.button>
            <motion.button
              onClick={onPlayAgain}
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600
                text-white font-bold text-sm hover:shadow-lg hover:shadow-purple-500/20
                transition-all flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <RotateCcw size={16} /> Play Again
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
