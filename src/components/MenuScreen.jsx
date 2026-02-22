import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '../state/GameContext';
import { useGameLogic } from '../hooks/useGameLogic';
import {
  getXPProgress,
  getXPForLevel,
  getXPForNextLevel,
} from '../utils/xpCalculator';
import ModifierPanel from './ModifierPanel';
import ProgressionPanel from './ProgressionPanel';
import {
  Play,
  Users,
  Zap,
  ChevronRight,
  Flame,
  Trophy,
  Star,
  Swords,
  Settings,
  Sparkles,
  User,
  Info,
} from 'lucide-react';

export default function MenuScreen() {
  const { game, gameDispatch, progression } = useGame();
  const { startNewGame } = useGameLogic();
  const { level, totalXP, dailyStreak, gamesWon, gamesPlayed } = progression;
  const xpProgress = getXPProgress(totalXP);

  const [showProfile, setShowProfile] = useState(false);
  const [showModifiers, setShowModifiers] = useState(false);

  const handleSoloPlay = async () => {
    await startNewGame();
  };

  const handleLobby = () => {
    gameDispatch({ type: 'SET_SCREEN', screen: 'lobby' });
  };

  return (
    <motion.div
      className="flex flex-col items-center min-h-screen w-full px-4 py-8 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      {/* Logo */}
      <motion.div
        className="mt-8 mb-6 text-center relative z-10"
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="flex items-center justify-center gap-3 mb-2">
          <Zap size={28} className="text-purple-400" />
          <h1
            className="text-4xl sm:text-5xl font-black tracking-wider
            bg-gradient-to-r from-purple-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent"
          >
            WORDSTRIKE
          </h1>
          <Zap size={28} className="text-cyan-400" />
        </div>
        <p className="text-xs text-slate-500 tracking-[0.2em] uppercase">
          Strategic Word Combat
        </p>
      </motion.div>

      {/* Player card */}
      <motion.button
        onClick={() => setShowProfile(true)}
        className="w-full max-w-sm bg-slate-800/40 border border-slate-700/30 rounded-2xl p-4
          flex items-center gap-4 mb-6 hover:bg-slate-800/60 transition-all relative z-10"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.15 }}
        whileHover={{ scale: 1.01 }}
      >
        <div className="relative">
          <div
            className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500
            flex items-center justify-center text-white font-black text-xl shadow-lg"
          >
            <User size={24} />
          </div>
          <div
            className="absolute -bottom-1 -right-1 bg-purple-600 text-[10px] font-bold
            rounded-full w-6 h-6 flex items-center justify-center text-white border-2 border-slate-900"
          >
            {level}
          </div>
        </div>
        <div className="flex-1 text-left">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-bold text-white">Player</span>
            {dailyStreak > 0 && (
              <span className="flex items-center gap-0.5 text-[10px] text-orange-400 font-bold">
                <Flame size={10} /> {dailyStreak}
              </span>
            )}
          </div>
          <div className="h-1.5 bg-slate-700/60 rounded-full overflow-hidden w-full">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${xpProgress * 100}%` }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
          <div className="flex items-center justify-between mt-1">
            <span className="text-[10px] text-slate-500">Level {level}</span>
            <span className="text-[10px] text-purple-400">{totalXP} XP</span>
          </div>
        </div>
        <ChevronRight size={16} className="text-slate-600" />
      </motion.button>

      {/* Quick stats */}
      <motion.div
        className="flex gap-6 mb-8 text-center relative z-10"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.25 }}
      >
        <div>
          <Trophy size={16} className="text-amber-400 mx-auto mb-1" />
          <div className="text-lg font-bold text-white">{gamesWon}</div>
          <div className="text-[10px] text-slate-500">Wins</div>
        </div>
        <div>
          <Star size={16} className="text-purple-400 mx-auto mb-1" />
          <div className="text-lg font-bold text-white">
            {gamesPlayed > 0 ? Math.round((gamesWon / gamesPlayed) * 100) : 0}%
          </div>
          <div className="text-[10px] text-slate-500">Rate</div>
        </div>
        <div>
          <Flame
            size={16}
            className={
              dailyStreak > 0
                ? 'text-orange-400 mx-auto mb-1'
                : 'text-slate-600 mx-auto mb-1'
            }
          />
          <div className="text-lg font-bold text-white">{dailyStreak}</div>
          <div className="text-[10px] text-slate-500">Streak</div>
        </div>
      </motion.div>

      {/* Modifier toggle */}
      <motion.div
        className="w-full max-w-sm mb-4 relative z-10"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <button
          onClick={() => setShowModifiers(!showModifiers)}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl
            border border-slate-700/30 bg-slate-800/30 hover:bg-slate-800/50 transition-all"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-slate-300">
            <Settings size={14} className="text-slate-500" />
            Modifiers
            {game.activeModifiers.length > 0 && (
              <span
                className="px-1.5 py-0.5 bg-purple-500/20 text-purple-400 text-[10px]
                rounded-full font-bold"
              >
                {game.activeModifiers.length} active
              </span>
            )}
          </div>
          <ChevronRight
            size={14}
            className={`text-slate-500 transition-transform duration-200
              ${showModifiers ? 'rotate-90' : ''}`}
          />
        </button>
        <AnimatePresence>
          {showModifiers && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden mt-2"
            >
              <ModifierPanel />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Play buttons */}
      <motion.div
        className="w-full max-w-sm flex flex-col gap-3 relative z-10"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <motion.button
          onClick={handleSoloPlay}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-purple-500 to-cyan-600
            text-white font-black text-lg tracking-wider
            hover:shadow-xl hover:shadow-purple-500/25 transition-all
            flex items-center justify-center gap-3 relative overflow-hidden group"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent
            translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"
          />
          <Play size={22} fill="white" />
          PLAY
        </motion.button>

        <motion.button
          onClick={handleLobby}
          className="w-full py-3.5 rounded-2xl border-2 border-slate-700/40 bg-slate-800/30
            text-slate-300 font-bold text-sm tracking-wider
            hover:bg-slate-800/60 hover:border-slate-600/50 transition-all
            flex items-center justify-center gap-3"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
        >
          <Users size={18} />
          MULTIPLAYER LOBBY
          <span className="text-[9px] px-1.5 py-0.5 bg-cyan-500/20 text-cyan-400 rounded-full font-bold">
            SOON
          </span>
        </motion.button>
      </motion.div>

      {/* Footer */}
      <motion.div
        className="mt-auto pt-8 text-center text-[10px] text-slate-700 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        WORDSTRIKE v1.0 — A strategic word game
      </motion.div>

      {/* Profile panel */}
      <AnimatePresence>
        {showProfile && (
          <ProgressionPanel
            show={showProfile}
            onClose={() => setShowProfile(false)}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
