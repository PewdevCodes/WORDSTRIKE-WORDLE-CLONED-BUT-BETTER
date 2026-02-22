import { motion } from 'framer-motion';
import { useGame } from '../state/GameContext';
import {
  getXPProgress,
  getXPForLevel,
  getXPForNextLevel,
} from '../utils/xpCalculator';
import { Flame, Trophy, Star, Zap, User } from 'lucide-react';

export default function TopBar() {
  const { progression } = useGame();
  const { level, totalXP, dailyStreak, gamesWon, gamesPlayed } = progression;
  const xpProgress = getXPProgress(totalXP);
  const currentLevelXP = getXPForLevel(level);
  const nextLevelXP = getXPForNextLevel(level);

  return (
    <motion.div
      className="w-full flex items-center justify-between px-3 sm:px-6 py-3
        bg-slate-900/50 backdrop-blur-md border-b border-slate-700/30"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Left: Profile */}
      <div className="flex items-center gap-3">
        <div className="relative">
          <div
            className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500
            flex items-center justify-center text-white font-bold text-sm"
          >
            <User size={18} />
          </div>
          <div
            className="absolute -bottom-1 -right-1 bg-purple-600 text-[10px] font-bold
            rounded-full w-5 h-5 flex items-center justify-center text-white border border-slate-900"
          >
            {level}
          </div>
        </div>

        {/* XP Bar */}
        <div className="hidden sm:flex flex-col gap-0.5 min-w-[120px]">
          <div className="flex items-center justify-between text-[10px] text-slate-400">
            <span>LVL {level}</span>
            <span>
              {totalXP - currentLevelXP}/{nextLevelXP - currentLevelXP} XP
            </span>
          </div>
          <div className="h-1.5 bg-slate-700/60 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${xpProgress * 100}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </div>
        </div>
      </div>

      {/* Center: Title */}
      <div className="flex items-center gap-2">
        <Zap size={20} className="text-purple-400" />
        <h1
          className="text-lg sm:text-xl font-black tracking-wider
          bg-gradient-to-r from-purple-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent"
        >
          WORDSTRIKE
        </h1>
        <Zap size={20} className="text-cyan-400" />
      </div>

      {/* Right: Stats */}
      <div className="flex items-center gap-3 sm:gap-4 text-xs text-slate-400">
        <div className="flex items-center gap-1" title="Daily streak">
          <Flame
            size={14}
            className={dailyStreak > 0 ? 'text-orange-400' : 'text-slate-600'}
          />
          <span className={dailyStreak > 0 ? 'text-orange-300 font-bold' : ''}>
            {dailyStreak}
          </span>
        </div>
        <div className="flex items-center gap-1" title="Games won">
          <Trophy size={14} className="text-amber-400" />
          <span>{gamesWon}</span>
        </div>
        <div className="hidden sm:flex items-center gap-1" title="Win rate">
          <Star size={14} className="text-purple-400" />
          <span>
            {gamesPlayed > 0 ? Math.round((gamesWon / gamesPlayed) * 100) : 0}%
          </span>
        </div>
      </div>
    </motion.div>
  );
}
