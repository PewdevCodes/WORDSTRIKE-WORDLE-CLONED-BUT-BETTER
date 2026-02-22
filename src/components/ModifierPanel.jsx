import { motion } from 'framer-motion';
import { useGame } from '../state/GameContext';
import {
  MODIFIERS,
  getUnlockedModifiers,
  getLockedModifiers,
} from '../modifiers/modifierRegistry';
import { EyeOff, Waves, Skull, Lock } from 'lucide-react';

const ICON_MAP = {
  EyeOff: EyeOff,
  Waves: Waves,
  Skull: Skull,
};

export default function ModifierPanel({ compact = false }) {
  const { game, gameDispatch, progression } = useGame();
  const { activeModifiers } = game;
  const { level } = progression;

  const unlockedMods = getUnlockedModifiers(level);
  const lockedMods = getLockedModifiers(level);

  const toggleModifier = (modId) => {
    gameDispatch({ type: 'TOGGLE_MODIFIER', modifier: modId });
  };

  if (compact) {
    // Compact inline display of active modifiers
    if (activeModifiers.length === 0) return null;
    return (
      <div className="flex items-center gap-2 px-3 py-1.5">
        {activeModifiers.map((modId) => {
          const mod = MODIFIERS[modId];
          if (!mod) return null;
          const Icon = ICON_MAP[mod.icon];
          return (
            <div
              key={modId}
              className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold
                border border-opacity-40 uppercase tracking-wide"
              style={{
                borderColor: mod.color,
                color: mod.color,
                backgroundColor: `${mod.color}15`,
              }}
            >
              {Icon && <Icon size={10} />}
              {mod.name.replace(' Mode', '')}
              <span className="text-slate-500 ml-0.5">×{mod.xpMultiplier}</span>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <motion.div
      className="w-full max-w-md mx-auto"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3 text-center">
        Modifiers
      </h3>

      <div className="flex flex-col gap-2">
        {unlockedMods.map((mod) => {
          const Icon = ICON_MAP[mod.icon];
          const isActive = activeModifiers.includes(mod.id);

          return (
            <motion.button
              key={mod.id}
              onClick={() => toggleModifier(mod.id)}
              className={`
                relative flex items-center gap-3 px-4 py-3 rounded-xl
                border-2 transition-all duration-300 text-left w-full
                ${
                  isActive
                    ? 'border-opacity-60 bg-opacity-10'
                    : 'border-slate-700/40 bg-slate-800/30 hover:bg-slate-800/50 hover:border-slate-600/50'
                }
              `}
              style={
                isActive
                  ? {
                      borderColor: mod.color,
                      backgroundColor: `${mod.color}12`,
                      boxShadow: `0 0 20px ${mod.color}20`,
                    }
                  : {}
              }
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Icon */}
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0
                  ${isActive ? '' : 'bg-slate-700/50'}`}
                style={isActive ? { backgroundColor: `${mod.color}25` } : {}}
              >
                {Icon && (
                  <Icon
                    size={20}
                    style={{ color: isActive ? mod.color : '#94a3b8' }}
                  />
                )}
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="font-bold text-sm"
                    style={{ color: isActive ? mod.color : '#e2e8f0' }}
                  >
                    {mod.name}
                  </span>
                  <span
                    className="text-[10px] px-1.5 py-0.5 rounded-full font-bold"
                    style={{
                      color: mod.color,
                      backgroundColor: `${mod.color}20`,
                    }}
                  >
                    {mod.xpMultiplier}× XP
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-tight truncate">
                  {mod.description}
                </p>
              </div>

              {/* Toggle indicator */}
              <div
                className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center
                transition-all duration-200
                ${isActive ? 'border-transparent' : 'border-slate-600'}`}
                style={isActive ? { backgroundColor: mod.color } : {}}
              >
                {isActive && (
                  <motion.div
                    className="w-2 h-2 rounded-full bg-white"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500 }}
                  />
                )}
              </div>
            </motion.button>
          );
        })}

        {/* Locked modifiers */}
        {lockedMods.map((mod) => {
          const Icon = ICON_MAP[mod.icon];
          return (
            <div
              key={mod.id}
              className="flex items-center gap-3 px-4 py-3 rounded-xl
                border-2 border-slate-800/40 bg-slate-900/30 opacity-50 cursor-not-allowed"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-800/50 flex items-center justify-center flex-shrink-0 relative">
                {Icon && <Icon size={20} className="text-slate-600" />}
                <Lock
                  size={10}
                  className="absolute bottom-0 right-0 text-slate-500"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-slate-600">
                    {mod.name}
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full font-bold text-slate-600 bg-slate-800/50">
                    LVL {mod.unlockLevel}
                  </span>
                </div>
                <p className="text-[11px] text-slate-700 mt-0.5 leading-tight truncate">
                  Unlocks at level {mod.unlockLevel}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
