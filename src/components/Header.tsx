import React from 'react';
import { Volume2, VolumeX, Trophy, HelpCircle, RotateCcw, Settings, Eye, EyeOff } from 'lucide-react';
import { sound, triggerHaptic } from '../utils/audio';

interface HeaderProps {
  isMuted: boolean;
  showMinimalUI?: boolean;
  onToggleMinimalUI?: () => void;
  onToggleMute: () => void;
  onOpenSettings: () => void;
  onOpenStats: () => void;
  onOpenHelp: () => void;
  onResetGame: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isMuted,
  showMinimalUI = false,
  onToggleMinimalUI,
  onToggleMute,
  onOpenSettings,
  onOpenStats,
  onOpenHelp,
  onResetGame,
}) => {
  return (
    <header className="w-full max-w-lg mx-auto px-4 py-2.5 flex items-center justify-between bg-slate-950/70 backdrop-blur-md rounded-2xl shadow-xl border border-white/10 mb-2">
      {/* Brand Title */}
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--p1-color)] to-[var(--p2-color)] p-0.5 flex items-center justify-center shadow-md">
          <div className="w-full h-full bg-[var(--bg-primary)] rounded-[6px] flex items-center justify-center font-bold text-xs text-[var(--p1-color)]">
            3
          </div>
        </div>
        <div>
          <h1 className="text-base font-black tracking-wider text-[var(--text-main)] uppercase font-mono leading-tight">
            TSORO <span className="text-[var(--p1-color)]">YEMATATU</span>
          </h1>
          <p className="text-[10px] text-slate-400 tracking-tight font-sans">
            Zimbabwean Alignment Game
          </p>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex items-center space-x-1.5">
        {/* Minimal Clean UI Toggle */}
        {onToggleMinimalUI && (
          <button
            onClick={() => {
              triggerHaptic(15);
              onToggleMinimalUI();
            }}
            title={showMinimalUI ? 'Show Full Interface' : 'Clean Screen View'}
            className={`p-2 rounded-xl border transition-all ${
              showMinimalUI
                ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300 shadow-[0_0_10px_rgba(16,185,129,0.3)]'
                : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-white'
            }`}
            aria-label="Toggle Minimal UI"
          >
            {showMinimalUI ? <Eye size={18} /> : <EyeOff size={18} />}
          </button>
        )}

        {/* Sound Mute Toggle */}
        <button
          onClick={() => {
            triggerHaptic(15);
            onToggleMute();
          }}
          title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
          className={`p-2 rounded-xl border transition-all ${
            isMuted
              ? 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-white'
              : 'bg-[var(--p1-color)]/10 border-[var(--p1-color)]/30 text-[var(--p1-color)] hover:bg-[var(--p1-color)]/20'
          }`}
          aria-label="Toggle Sound"
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>

        {/* Settings Modal Button */}
        <button
          onClick={() => {
            sound.playSelect();
            triggerHaptic(15);
            onOpenSettings();
          }}
          title="Open Settings (Themes, Audio, Weather, Difficulty)"
          className="p-2 sm:px-2.5 rounded-xl bg-amber-500/20 border border-amber-500/50 text-amber-300 hover:bg-amber-500/30 hover:scale-105 transition-all shadow-[0_0_10px_rgba(245,158,11,0.25)] flex items-center space-x-1"
          aria-label="Game Settings"
        >
          <Settings size={18} />
          <span className="text-xs font-bold font-mono">Settings</span>
        </button>

        {/* Leaderboard / Stats */}
        <button
          onClick={() => {
            sound.playSelect();
            triggerHaptic(15);
            onOpenStats();
          }}
          title="Statistics & Leaderboard"
          className="p-2 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700/80 transition-all"
          aria-label="Game Statistics"
        >
          <Trophy size={18} />
        </button>

        {/* How to Play */}
        <button
          onClick={() => {
            sound.playSelect();
            triggerHaptic(15);
            onOpenHelp();
          }}
          title="How to Play"
          className="p-2 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700/80 transition-all"
          aria-label="Help Rules"
        >
          <HelpCircle size={18} />
        </button>

        {/* Restart Game */}
        <button
          onClick={() => {
            sound.playSelect();
            triggerHaptic(20);
            onResetGame();
          }}
          title="Restart Game"
          className="p-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-all"
          aria-label="Restart Board"
        >
          <RotateCcw size={18} />
        </button>
      </div>
    </header>
  );
};

