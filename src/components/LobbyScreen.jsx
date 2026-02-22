import { motion } from 'framer-motion';
import { Users, Wifi, WifiOff, Crown, Shield } from 'lucide-react';

const MOCK_PLAYERS = [
  {
    id: 1,
    name: 'Player 1 (You)',
    avatar: '🎮',
    level: 1,
    ready: true,
    modifiers: [],
    isLocal: true,
  },
  {
    id: 2,
    name: 'Waiting...',
    avatar: '⏳',
    level: 0,
    ready: false,
    modifiers: [],
    isLocal: false,
  },
];

function PlayerCard({ player }) {
  return (
    <motion.div
      className={`
        flex items-center gap-3 p-4 rounded-xl border-2 transition-all
        ${
          player.ready
            ? 'border-emerald-500/40 bg-emerald-500/5'
            : 'border-slate-700/30 bg-slate-800/20'
        }
        ${player.isLocal ? 'ring-1 ring-purple-500/30' : ''}
      `}
      initial={{ opacity: 0, x: player.isLocal ? -20 : 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Avatar */}
      <div className="relative">
        <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-2xl">
          {player.avatar}
        </div>
        {player.level > 0 && (
          <div
            className="absolute -bottom-1 -right-1 bg-purple-600 text-[9px] font-bold
            rounded-full w-5 h-5 flex items-center justify-center text-white border-2 border-slate-900"
          >
            {player.level}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="font-bold text-sm text-white">{player.name}</span>
          {player.isLocal && <Crown size={12} className="text-amber-400" />}
        </div>
        {player.modifiers.length > 0 && (
          <div className="flex gap-1 mt-1">
            {player.modifiers.map((m) => (
              <span
                key={m}
                className="text-[9px] px-1.5 py-0.5 rounded-full bg-slate-700/50 text-slate-400 uppercase"
              >
                {m}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Ready status */}
      <div
        className={`w-3 h-3 rounded-full ${player.ready ? 'bg-emerald-400 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-slate-600'}`}
      />
    </motion.div>
  );
}

export default function LobbyScreen({ onBack }) {
  return (
    <motion.div
      className="flex flex-col items-center gap-6 w-full max-w-md mx-auto px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Users size={24} className="text-purple-400" />
          <h2 className="text-2xl font-black text-white tracking-wide">
            MULTIPLAYER LOBBY
          </h2>
        </div>
        <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
          <Wifi size={12} className="text-emerald-400" />
          <span>Waiting for players...</span>
        </div>
      </div>

      {/* Room code */}
      <div className="bg-slate-800/50 border border-slate-700/30 rounded-xl px-6 py-3 text-center">
        <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">
          Room Code
        </div>
        <div className="text-2xl font-black tracking-[0.3em] text-purple-400">
          ABCX
        </div>
      </div>

      {/* Players */}
      <div className="w-full flex flex-col gap-3">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">
          Players (1/2)
        </h3>
        {MOCK_PLAYERS.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </div>

      {/* Mode selection */}
      <div className="w-full">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">
          Game Mode
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <button
            className="px-4 py-3 rounded-xl border-2 border-purple-500/40 bg-purple-500/10
            text-sm font-bold text-purple-300 flex items-center justify-center gap-2"
          >
            <Shield size={14} /> Classic
          </button>
          <button
            className="px-4 py-3 rounded-xl border-2 border-slate-700/30 bg-slate-800/30
            text-sm font-bold text-slate-500 flex items-center justify-center gap-2 cursor-not-allowed opacity-50"
          >
            <WifiOff size={14} /> Ranked
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="w-full flex gap-3">
        <button
          onClick={onBack}
          className="flex-1 py-3 rounded-xl border-2 border-slate-700/40 text-slate-400
            font-bold text-sm hover:bg-slate-800/50 transition-colors"
        >
          Leave
        </button>
        <button
          className="flex-1 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600
            text-white font-bold text-sm opacity-50 cursor-not-allowed"
          disabled
        >
          Start Match
        </button>
      </div>

      <p className="text-[10px] text-slate-600 text-center">
        Multiplayer is coming soon. This is a preview of the lobby interface.
      </p>
    </motion.div>
  );
}
