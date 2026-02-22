import { createContext, useContext, useReducer } from 'react';
import { gameReducer, initialGameState } from './gameReducer';
import {
  progressionReducer,
  initialProgressionState,
} from './progressionReducer';

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [gameState, gameDispatch] = useReducer(gameReducer, initialGameState);
  const [progressionState, progressionDispatch] = useReducer(
    progressionReducer,
    initialProgressionState,
  );

  return (
    <GameContext.Provider
      value={{
        game: gameState,
        gameDispatch,
        progression: progressionState,
        progressionDispatch,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
