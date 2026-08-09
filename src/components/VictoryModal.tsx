import React from 'react';
import { Award, RotateCcw, Sparkles } from 'lucide-react';
import { GameMode, Player } from '../types';
import { sound, triggerHaptic } from '../utils/audio';

interface VictoryModalProps {
  winner: Player | 'draw' | null;
  mode: GameMode;
  totalMoves: number;
  p1Name: string;
  p2Name: string;
  isOpen: boolean;
  onPlayAgain: () => void;
  onNextLevel?: () => void;
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  winner,
  mode,
  totalMoves,
  p1Name,
  p2Name,
  isOpen,
  onPlayAgain,
  onNextLevel,
}) => {
  if (!isOpen || !winner) return null;

  const isP1Win = winner === 'P1';
  const isDraw = winner === 'draw';

  const winnerName = isP1Win
    ? p1Name || 'Player 1'
    : p2Name || (mode === 'ai' ? 'Computer' : 'Player 2');

  const winnerTitle = isDraw
    ? 'Stalemate / Draw!'
    : `${winnerName} Victorious!`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-sm bg-[var(--bg-secondary)] border border-white/10 rounded-3xl p-6 shadow-2xl text-center space-y-5 text-[var(--text-main)]">
        {/* Trophy Icon Graphic */}
        <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
          <div
            className="absolute inset-0 rounded-full animate-ping opacity-25"
            style={{
              backgroundColor: isDraw
                ? '#94A3B8'
                : isP1Win
                ? 'var(--p1-color)'
                : 'var(--p2-color)',
            }}
          />
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl transform rotate-3"
            style={{
              backgroundColor: isDraw
                ? '#334155'
                : isP1Win
                ? 'var(--p1-color)'
                : 'var(--p2-color)',
              color: isDraw ? '#E2E8F0' : '#0F172A',
            }}
          >
            <Award size={40} strokeWidth={2.5} />
          </div>
        </div>

        {/* Victory Announcement Text */}
        <div className="space-y-1">
          <div className="flex items-center justify-center space-x-1 text-xs font-mono uppercase tracking-widest text-amber-400">
            <Sparkles size={14} />
            <span>Match Concluded</span>
            <Sparkles size={14} />
          </div>
          <h2 className="text-xl font-black tracking-wide text-white font-mono">
            {winnerTitle}
          </h2>
          <p className="text-xs text-slate-400">
            {isDraw
              ? 'Both players ran out of valid moves or agreed to a draw.'
              : `Achieved 3-in-a-row alignment in ${totalMoves} moves.`}
          </p>
        </div>

        {/* Match Summary Chips */}
        <div className="bg-slate-900/80 border border-white/5 rounded-2xl p-3 flex justify-around text-xs font-mono">
          <div>
            <div className="text-slate-500 text-[10px]">TOTAL MOVES</div>
            <div className="font-bold text-white text-base">{totalMoves}</div>
          </div>
          <div className="border-r border-white/10" />
          <div>
            <div className="text-slate-500 text-[10px]">GAME MODE</div>
            <div className="font-bold text-[var(--p1-color)] text-base uppercase">
              {mode === 'campaign' ? 'Campaign' : mode === 'ai' ? 'Vs Computer' : '2-Player'}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          {onNextLevel && isP1Win && (
            <button
              onClick={() => {
                sound.playSelect();
                triggerHaptic(20);
                onNextLevel();
              }}
              className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-400 hover:brightness-110 text-slate-950 font-black rounded-2xl transition-all shadow-lg flex items-center justify-center space-x-2 text-xs uppercase tracking-wider animate-bounce"
            >
              <Sparkles size={16} />
              <span>Proceed to Next Level</span>
            </button>
          )}

          <button
            onClick={() => {
              sound.playSelect();
              triggerHaptic(20);
              onPlayAgain();
            }}
            className="w-full py-3.5 bg-gradient-to-r from-[var(--p1-color)] to-amber-500 hover:brightness-110 text-slate-950 font-black rounded-2xl transition-all shadow-lg flex items-center justify-center space-x-2 text-xs uppercase tracking-wider"
          >
            <RotateCcw size={16} />
            <span>Play Again</span>
          </button>
        </div>
      </div>
    </div>
  );
};
