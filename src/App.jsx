import { AnimatePresence } from 'framer-motion';
import { useGame } from './state/GameContext';
import { useGameLogic } from './hooks/useGameLogic';
import { getTheme } from './utils/themes';
import MenuScreen from './components/MenuScreen';
import GameLayout from './components/GameLayout';
import LobbyScreen from './components/LobbyScreen';
import MatchSummary from './components/MatchSummary';
import './App.css';

function AppContent() {
  const { game, gameDispatch, progression } = useGame();
  const { startNewGame } = useGameLogic();

  const theme = getTheme(progression.activeTheme);

  const handlePlayAgain = async () => {
    await startNewGame();
  };

  const handleBackToMenu = () => {
    gameDispatch({ type: 'BACK_TO_MENU' });
  };

  return (
    <div
      className="min-h-screen w-full relative"
      style={{ backgroundColor: theme.bg }}
    >
      {/* Ambient background gradient */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-[0.03]"
          style={{ backgroundColor: theme.accent }}
        />
        <div
          className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full blur-3xl opacity-[0.02]"
          style={{ backgroundColor: theme.correct }}
        />
      </div>

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {game.screen === 'menu' && <MenuScreen key="menu" />}
          {game.screen === 'lobby' && (
            <LobbyScreen key="lobby" onBack={handleBackToMenu} />
          )}
          {game.screen === 'playing' && <GameLayout key="playing" />}
        </AnimatePresence>

        <AnimatePresence>
          {game.screen === 'summary' && (
            <MatchSummary
              key="summary"
              onPlayAgain={handlePlayAgain}
              onBackToMenu={handleBackToMenu}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function App() {
  return <AppContent />;
}
