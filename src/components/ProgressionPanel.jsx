import { motion } from 'framer-motion';
import { useGame } from '../state/GameContext';
import {
  getXPProgress,
  getXPForLevel,
  getXPForNextLevel,
} from '../utils/xpCalculator';
import { THEMES } from '../utils/themes';
import {
  Flame,
  Star,
  Trophy,
  Palette,
  Lock,
  Check,
  Sparkles,
} from 'lucide-react';

const ACHIEVEMENTS = [
  {
    id: 'first_win',
    name: 'First Blood',
    desc: 'Win your first game',
    icon: '🎯',
  },
  { id: 'streak_3', name: 'On Fire', desc: '3-day streak', icon: '🔥' },
  { id: 'streak_7', name: 'Unstoppable', desc: '7-day streak', icon: '⚡' },
  { id: 'ten_wins', name: 'Veteran', desc: 'Win 10 games', icon: '🏅' },
  { id: 'perfect', name: 'Perfect Read', desc: 'Win in 1 guess', icon: '💎' },
  {
    id: 'blind_win',
    name: 'Sixth Sense',
    desc: 'Win in Blind Mode',
    icon: '👁️',
  },
];

export default function ProgressionPanel({ show, onClose }) {
  const { progression, progressionDispatch } = useGame();
  const {
    level,
    totalXP,
    dailyStreak,
    gamesWon,
    gamesPlayed,
    unlockedThemes,
    activeTheme,
    achievements,
  } = progression;
  const xpProgress = getXPProgress(totalXP);
  const currentLevelXP = getXPForLevel(level);
  const nextLevelXP = getXPForNextLevel(level);

  if (!show) return null;

  const setTheme = (themeId) => {
    if (unlockedThemes.includes(themeId)) {
      progressionDispatch({ type: 'SET_THEME', themeId });
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="w-full max-w-md max-h-[85vh] bg-slate-900/95 border border-slate-700/50
          rounded-2xl overflow-y-auto shadow-2xl"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-700/30">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-black text-white flex items-center gap-2">
              <Sparkles size={20} className="text-purple-400" />
              Profile & Progression
            </h2>
            <button
              onClick={onClose}
              className="text-slate-500 hover:text-white transition-colors text-xl"
            >
              ✕
            </button>
          </div>

          {/* Big XP display */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <div
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-500
                flex items-center justify-center text-white font-black text-2xl shadow-lg"
              >
                {level}
              </div>
              <div
                className="absolute -top-1 -right-1 bg-yellow-500/90 text-[9px] font-bold
                rounded-md px-1 py-0.5 text-black"
              >
                LVL
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-400">Level {level}</span>
                <span className="text-purple-400 font-bold">{totalXP} XP</span>
              </div>
              <div className="h-3 bg-slate-700/60 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-purple-500 via-cyan-400 to-purple-500 rounded-full
                    shadow-[0_0_10px_rgba(139,92,246,0.5)]"
                  initial={{ width: 0 }}
                  animate={{ width: `${xpProgress * 100}%` }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                />
              </div>
              <div className="text-[10px] text-slate-500 mt-1">
                {totalXP - currentLevelXP} / {nextLevelXP - currentLevelXP} XP
                to next level
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-px bg-slate-700/20 border-b border-slate-700/30">
          <div className="bg-slate-900/80 p-3 text-center">
            <Trophy size={16} className="text-amber-400 mx-auto mb-1" />
            <div className="text-lg font-bold text-white">{gamesWon}</div>
            <div className="text-[10px] text-slate-500">Wins</div>
          </div>
          <div className="bg-slate-900/80 p-3 text-center">
            <Flame size={16} className="text-orange-400 mx-auto mb-1" />
            <div className="text-lg font-bold text-white">{dailyStreak}</div>
            <div className="text-[10px] text-slate-500">Streak</div>
          </div>
          <div className="bg-slate-900/80 p-3 text-center">
            <Star size={16} className="text-purple-400 mx-auto mb-1" />
            <div className="text-lg font-bold text-white">
              {gamesPlayed > 0 ? Math.round((gamesWon / gamesPlayed) * 100) : 0}
              %
            </div>
            <div className="text-[10px] text-slate-500">Win Rate</div>
          </div>
        </div>

        {/* Themes */}
        <div className="p-4 border-b border-slate-700/30">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-2">
            <Palette size={12} /> Themes
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {Object.values(THEMES).map((theme) => {
              const isUnlocked = unlockedThemes.includes(theme.id);
              const isActive = activeTheme === theme.id;
              return (
                <button
                  key={theme.id}
                  onClick={() => setTheme(theme.id)}
                  disabled={!isUnlocked}
                  className={`
                    relative p-3 rounded-xl border-2 text-left transition-all duration-200
                    ${
                      isActive
                        ? 'border-purple-500 bg-purple-500/10'
                        : isUnlocked
                          ? 'border-slate-700/40 hover:border-slate-600/60 bg-slate-800/30'
                          : 'border-slate-800/30 bg-slate-900/30 opacity-50 cursor-not-allowed'
                    }
                  `}
                >
                  {/* Color preview */}
                  <div className="flex gap-1 mb-2">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: theme.correct }}
                    />
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: theme.present }}
                    />
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: theme.accent }}
                    />
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: theme.surface }}
                    />
                  </div>
                  <div className="text-xs font-bold text-slate-300">
                    {theme.name}
                  </div>
                  {!isUnlocked && (
                    <div className="absolute top-2 right-2 flex items-center gap-1 text-[9px] text-slate-500">
                      <Lock size={8} /> LVL {theme.unlockLevel}
                    </div>
                  )}
                  {isActive && (
                    <div className="absolute top-2 right-2">
                      <Check size={14} className="text-purple-400" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Achievements */}
        <div className="p-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">
            Achievements
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {ACHIEVEMENTS.map((a) => {
              const earned = achievements.includes(a.id);
              return (
                <div
                  key={a.id}
                  className={`p-2 rounded-lg text-center transition-all
                    ${
                      earned
                        ? 'bg-slate-800/60 border border-slate-700/40'
                        : 'bg-slate-900/40 border border-slate-800/20 opacity-40'
                    }`}
                  title={a.desc}
                >
                  <div className="text-xl mb-1">{a.icon}</div>
                  <div className="text-[9px] font-bold text-slate-400 leading-tight">
                    {a.name}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
