import React, { useState } from 'react';
import { Trophy, X, RotateCcw, Award, Zap } from 'lucide-react';
import { GameStats } from '../types';
import { sound, triggerHaptic } from '../utils/audio';

interface StatsModalProps {
  stats: GameStats;
  isOpen: boolean;
  onClose: () => void;
  onResetStats: () => void;
}

export const StatsModal: React.FC<StatsModalProps> = ({
  stats,
  isOpen,
  onClose,
  onResetStats,
}) => {
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  if (!isOpen) return null;

  const totalWins = stats.p1Wins + stats.p2Wins + stats.aiWins;
  const p1WinRate = stats.gamesPlayed > 0 ? Math.round((stats.p1Wins / stats.gamesPlayed) * 100) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-[var(--bg-secondary)] border border-white/10 rounded-3xl p-6 shadow-2xl space-y-5 text-[var(--text-main)]">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center space-x-2">
            <Trophy className="text-amber-400" size={22} />
            <h2 className="text-lg font-bold tracking-wide">Lifetime Statistics</h2>
          </div>
          <button
            onClick={() => {
              sound.playSelect();
              onClose();
            }}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-all"
          >
            <X size={18} />
          </button>
        </div>

        {/* Core Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-slate-900/80 border border-white/5 p-3.5 rounded-2xl flex flex-col justify-between">
            <div className="text-xs text-slate-400 flex items-center space-x-1 font-mono">
              <Award size={14} className="text-[var(--p1-color)]" />
              <span>Total Played</span>
            </div>
            <div className="text-2xl font-black text-white mt-1 font-mono">{stats.gamesPlayed}</div>
          </div>

          <div className="bg-slate-900/80 border border-white/5 p-3.5 rounded-2xl flex flex-col justify-between">
            <div className="text-xs text-slate-400 flex items-center space-x-1 font-mono">
              <Zap size={14} className="text-amber-400" />
              <span>Win Rate (P1)</span>
            </div>
            <div className="text-2xl font-black text-amber-400 mt-1 font-mono">{p1WinRate}%</div>
          </div>

          <div className="bg-slate-900/80 border border-white/5 p-3.5 rounded-2xl flex flex-col justify-between">
            <div className="text-xs text-slate-400 font-mono">Current Streak</div>
            <div className={`text-2xl font-black mt-1 font-mono ${stats.currentStreak > 0 ? 'text-emerald-400' : 'text-slate-300'}`}>
              {stats.currentStreak > 0 ? `+${stats.currentStreak}` : stats.currentStreak}
            </div>
          </div>

          <div className="bg-slate-900/80 border border-white/5 p-3.5 rounded-2xl flex flex-col justify-between">
            <div className="text-xs text-slate-400 font-mono">Best Win Streak</div>
            <div className="text-2xl font-black text-amber-400 mt-1 font-mono">
              {stats.bestStreak}
            </div>
          </div>
        </div>

        {/* Detailed Records Breakdown */}
        <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-4 space-y-2 text-xs">
          <div className="flex justify-between items-center py-1 border-b border-white/5">
            <span className="text-slate-400">Player 1 Wins:</span>
            <span className="font-bold font-mono text-[var(--p1-color)]">{stats.p1Wins}</span>
          </div>
          <div className="flex justify-between items-center py-1 border-b border-white/5">
            <span className="text-slate-400">Player 2 Wins (Local 2P):</span>
            <span className="font-bold font-mono text-[var(--p2-color)]">{stats.p2Wins}</span>
          </div>
          <div className="flex justify-between items-center py-1 border-b border-white/5">
            <span className="text-slate-400">AI Opponent Wins:</span>
            <span className="font-bold font-mono text-purple-400">{stats.aiWins}</span>
          </div>
          <div className="flex justify-between items-center py-1">
            <span className="text-slate-400">Draws / Stalemates:</span>
            <span className="font-bold font-mono text-slate-300">{stats.draws}</span>
          </div>
        </div>

        {/* Confirmation Modal for Reset */}
        {showConfirmReset ? (
          <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-4 space-y-3">
            <p className="text-xs text-red-300 font-medium text-center">
              Are you sure you want to clear all game history and statistics?
            </p>
            <div className="flex space-x-2">
              <button
                onClick={() => {
                  sound.playSelect();
                  triggerHaptic(30);
                  onResetStats();
                  setShowConfirmReset(false);
                }}
                className="flex-1 py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-xl transition-all"
              >
                Yes, Reset Data
              </button>
              <button
                onClick={() => setShowConfirmReset(false)}
                className="flex-1 py-2 bg-slate-800 text-slate-300 font-bold text-xs rounded-xl transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => {
                sound.playSelect();
                setShowConfirmReset(true);
              }}
              className="flex items-center space-x-1.5 text-xs text-red-400 hover:text-red-300 transition-all font-mono"
            >
              <RotateCcw size={14} />
              <span>Reset All Statistics</span>
            </button>

            <button
              onClick={() => {
                sound.playSelect();
                onClose();
              }}
              className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl transition-all"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
