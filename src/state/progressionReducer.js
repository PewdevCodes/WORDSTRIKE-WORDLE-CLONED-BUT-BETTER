import { getLevel } from '../utils/xpCalculator';

const STORAGE_KEY = 'wordstrike_progression';

function loadFromStorage() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) return JSON.parse(data);
  } catch (_) {
    /* ignore */
  }
  return null;
}

function saveToStorage(state) {
  try {
    const saved = { ...state };
    delete saved.xpGainAnimation;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  } catch (_) {
    /* ignore */
  }
}

const stored = loadFromStorage();

export const initialProgressionState = stored
  ? { ...stored, xpGainAnimation: null }
  : {
      totalXP: 0,
      level: 1,
      unlockedThemes: ['default'],
      activeTheme: 'default',
      dailyStreak: 0,
      lastPlayDate: null,
      gamesPlayed: 0,
      gamesWon: 0,
      achievements: [],
      xpGainAnimation: null,
    };

export function progressionReducer(state, action) {
  let newState;

  switch (action.type) {
    case 'ADD_XP': {
      const newXP = state.totalXP + action.amount;
      const newLevel = getLevel(newXP);
      const leveledUp = newLevel > state.level;
      newState = {
        ...state,
        totalXP: newXP,
        level: newLevel,
        gamesPlayed: state.gamesPlayed + 1,
        gamesWon: action.won ? state.gamesWon + 1 : state.gamesWon,
        xpGainAnimation: {
          amount: action.amount,
          leveledUp,
          newLevel,
          timestamp: Date.now(),
        },
      };
      break;
    }

    case 'UPDATE_STREAK': {
      const today = new Date().toDateString();
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      let newStreak = state.dailyStreak;

      if (state.lastPlayDate === today) {
        newState = state;
        break;
      } else if (state.lastPlayDate === yesterday) {
        newStreak = state.dailyStreak + 1;
      } else {
        newStreak = 1;
      }

      newState = {
        ...state,
        dailyStreak: newStreak,
        lastPlayDate: today,
      };
      break;
    }

    case 'UNLOCK_THEME': {
      if (state.unlockedThemes.includes(action.themeId)) {
        newState = state;
        break;
      }
      newState = {
        ...state,
        unlockedThemes: [...state.unlockedThemes, action.themeId],
      };
      break;
    }

    case 'SET_THEME':
      newState = { ...state, activeTheme: action.themeId };
      break;

    case 'ADD_ACHIEVEMENT': {
      if (state.achievements.includes(action.achievementId)) {
        newState = state;
        break;
      }
      newState = {
        ...state,
        achievements: [...state.achievements, action.achievementId],
      };
      break;
    }

    case 'CLEAR_XP_ANIMATION':
      return { ...state, xpGainAnimation: null };

    default:
      return state;
  }

  saveToStorage(newState);
  return newState;
}
