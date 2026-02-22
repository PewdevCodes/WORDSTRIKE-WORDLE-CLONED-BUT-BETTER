export const WORD_LENGTH = 5;
export const TOTAL_GUESSES = 6;

export const initialGameState = {
  screen: 'menu',
  guessedWords: Array(TOTAL_GUESSES).fill('     '),
  correctWord: '',
  correctLetterObject: {},
  wordCount: 0,
  letterCount: 0,
  currentWord: '     ',
  gameOver: false,
  gameWon: false,
  activeModifiers: [],
  submittedRows: [],
  shakeRow: -1,
  revealRow: -1,
  matchStats: null,
};

export function gameReducer(state, action) {
  switch (action.type) {
    case 'SET_WORD':
      return {
        ...state,
        correctWord: action.word,
        correctLetterObject: action.letterObject,
      };

    case 'TYPE_LETTER': {
      if (state.letterCount >= WORD_LENGTH || state.gameOver) return state;
      const newWordArr = state.currentWord.split('');
      newWordArr[state.letterCount] = action.letter.toLowerCase();
      return {
        ...state,
        currentWord: newWordArr.join(''),
        letterCount: state.letterCount + 1,
      };
    }

    case 'DELETE_LETTER': {
      if (state.letterCount === 0 || state.gameOver) return state;
      if (state.activeModifiers.includes('hardcore')) return state;
      const delWordArr = state.currentWord.split('');
      delWordArr[state.letterCount - 1] = ' ';
      return {
        ...state,
        currentWord: delWordArr.join(''),
        letterCount: state.letterCount - 1,
      };
    }

    case 'SUBMIT_GUESS': {
      if (state.gameOver) return state;
      if (state.letterCount !== WORD_LENGTH) {
        return { ...state, shakeRow: state.wordCount };
      }

      const won = state.currentWord === state.correctWord;
      const isLastGuess = state.wordCount === TOTAL_GUESSES - 1;
      const newGuessedWords = [...state.guessedWords];
      newGuessedWords[state.wordCount] = state.currentWord;

      const matchStats =
        won || isLastGuess
          ? {
              won,
              guessesUsed: state.wordCount + 1,
              correctWord: state.correctWord,
              modifiers: [...state.activeModifiers],
            }
          : null;

      return {
        ...state,
        guessedWords: newGuessedWords,
        submittedRows: [...state.submittedRows, state.wordCount],
        revealRow: state.wordCount,
        wordCount: state.wordCount + 1,
        letterCount: 0,
        currentWord: '     ',
        gameOver: won || isLastGuess,
        gameWon: won,
        matchStats,
      };
    }

    case 'CLEAR_SHAKE':
      return { ...state, shakeRow: -1 };

    case 'SET_MODIFIERS':
      return { ...state, activeModifiers: action.modifiers };

    case 'TOGGLE_MODIFIER': {
      const mods = state.activeModifiers.includes(action.modifier)
        ? state.activeModifiers.filter((m) => m !== action.modifier)
        : [...state.activeModifiers, action.modifier];
      return { ...state, activeModifiers: mods };
    }

    case 'SET_SCREEN':
      return { ...state, screen: action.screen };

    case 'SHOW_SUMMARY':
      return { ...state, screen: 'summary' };

    case 'RESET_GAME':
      return {
        ...initialGameState,
        screen: 'playing',
        activeModifiers: state.activeModifiers,
      };

    case 'BACK_TO_MENU':
      return {
        ...initialGameState,
        screen: 'menu',
        activeModifiers: state.activeModifiers,
      };

    default:
      return state;
  }
}
