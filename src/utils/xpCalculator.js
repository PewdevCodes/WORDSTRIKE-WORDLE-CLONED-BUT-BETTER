const LEVEL_THRESHOLDS = [
  0, 200, 500, 1000, 1800, 2800, 4000, 5500, 7500, 10000, 13000, 16500, 20500,
  25000, 30000, 36000, 43000, 51000, 60000, 70000,
];

export function calculateXP(won, guessesUsed, totalGuesses, modifiers = []) {
  let xp = won ? 100 : 25;
  if (won) {
    xp += (totalGuesses - guessesUsed) * 20;
  }
  if (modifiers.includes('blind')) xp = Math.floor(xp * 1.5);
  if (modifiers.includes('echo')) xp = Math.floor(xp * 1.3);
  if (modifiers.includes('hardcore')) xp = Math.floor(xp * 2.0);
  return xp;
}

export function getLevel(totalXP) {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (totalXP >= LEVEL_THRESHOLDS[i]) return i + 1;
  }
  return 1;
}

export function getXPForLevel(level) {
  return (
    LEVEL_THRESHOLDS[Math.min(level - 1, LEVEL_THRESHOLDS.length - 1)] || 0
  );
}

export function getXPForNextLevel(level) {
  if (level >= LEVEL_THRESHOLDS.length) {
    return (
      LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1] +
      (level - LEVEL_THRESHOLDS.length + 1) * 15000
    );
  }
  return (
    LEVEL_THRESHOLDS[level] || LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1]
  );
}

export function getXPProgress(totalXP) {
  const level = getLevel(totalXP);
  const currentLevelXP = getXPForLevel(level);
  const nextLevelXP = getXPForNextLevel(level);
  if (nextLevelXP === currentLevelXP) return 1;
  const progress = (totalXP - currentLevelXP) / (nextLevelXP - currentLevelXP);
  return Math.min(Math.max(progress, 0), 1);
}
