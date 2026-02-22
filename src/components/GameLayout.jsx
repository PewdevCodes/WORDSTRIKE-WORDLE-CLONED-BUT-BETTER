import { useGame } from '../state/GameContext';
import { useGameLogic } from '../hooks/useGameLogic';
import TopBar from './TopBar';
import ModifierPanel from './ModifierPanel';
import GameBoard from './GameBoard';
import Keyboard from './Keyboard';

export default function GameLayout() {
  const { game } = useGame();
  const { startNewGame } = useGameLogic();

  return (
    <div className="flex flex-col h-screen w-full relative overflow-hidden">
      {/* Top Bar */}
      <TopBar />

      {/* Active modifiers strip */}
      <ModifierPanel compact={true} />

      {/* Game Board - centered and takes available space */}
      <div className="flex-1 flex flex-col items-center justify-center relative px-2 min-h-0">
        <GameBoard />
      </div>

      {/* Keyboard - fixed at bottom */}
      <div className="relative px-1 pb-2 sm:pb-4">
        <Keyboard />
      </div>
    </div>
  );
}
