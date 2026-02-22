export const MODIFIERS = {
  blind: {
    id: 'blind',
    name: 'Blind Mode',
    icon: 'EyeOff',
    emoji: '👁️‍🗨️',
    description:
      'Tile colors stay hidden until your final guess. Trust your instincts.',
    unlockLevel: 5,
    xpMultiplier: 1.5,
    color: '#8b5cf6',
    gradient: 'from-purple-600 to-purple-900',
  },
  echo: {
    id: 'echo',
    name: 'Echo Mode',
    icon: 'Waves',
    emoji: '🔮',
    description:
      'Ghost letters from previous guesses echo on the board, hinting at patterns.',
    unlockLevel: 2,
    xpMultiplier: 1.3,
    color: '#06b6d4',
    gradient: 'from-cyan-500 to-cyan-800',
  },
  hardcore: {
    id: 'hardcore',
    name: 'Hardcore Mode',
    icon: 'Skull',
    emoji: '💀',
    description:
      'No backspace allowed. Every letter is permanent. Think before you type.',
    unlockLevel: 15,
    xpMultiplier: 2.0,
    color: '#ef4444',
    gradient: 'from-red-500 to-red-900',
  },
};

export function getUnlockedModifiers(level) {
  return Object.values(MODIFIERS).filter((mod) => level >= mod.unlockLevel);
}

export function getLockedModifiers(level) {
  return Object.values(MODIFIERS).filter((mod) => level < mod.unlockLevel);
}

export function getModifier(id) {
  return MODIFIERS[id] || null;
}
