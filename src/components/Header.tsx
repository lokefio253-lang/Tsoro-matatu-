import React from 'react';
import { Volume2, VolumeX, Trophy, HelpCircle, RotateCcw, Settings, Eye, EyeOff } from 'lucide-react';
import { sound, triggerHaptic } from '../utils/audio';
import topfamilyStudioIcon from '../assets/images/topfamily_studio_game_icon_1786362313988.jpg';

interface HeaderProps {
  isMuted: boolean;
  showMinimalUI?: boolean;
  onToggleMinimalUI?: () => void;
  onToggleMute: () => void;
  onOpenSettings: () => void;
  onOpenStats: () => void;
  onOpenHelp: () => void;
  onResetGame: () => void;
  onOpenWelcome?: () => void;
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
  onOpenWelcome,
}) => {
  return (
    <header className="w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto px-4 py-2.5 flex items-center justify-between bg-slate-950/40 backdrop-blur-md rounded-2xl shadow-xl border border-white/15 mb-2 transition-all duration-300">
      {/* Brand Title & Studio Icon */}
      <div
        onClick={() => {
          if (onOpenWelcome) {
            sound.playSelect();
            triggerHaptic(15);
            onOpenWelcome();
          }
        }}
        className="flex items-center space-x-2.5 cursor-pointer group hover:opacity-95 transition-all"
        title="TOPFAMILY STUDIO GAME 🎮 - Click for Welcome Info"
      >
        <div className="relative w-9 h-9 rounded-xl overflow-hidden border border-amber-400/60 shadow-md group-hover:scale-105 transition-transform bg-slate-950 shrink-0">
          <img
            src={topfamilyStudioIcon}
            alt="TOPFAMILY STUDIO"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <h1 className="text-base font-black tracking-wider text-[var(--text-main)] uppercase font-mono leading-tight flex items-center gap-1 group-hover:text-amber-300 transition-colors">
            TSORO <span className="text-[var(--p1-color)]">YEMATATU</span>
          </h1>
          <p className="text-[10px] text-amber-300/90 font-mono tracking-tight font-bold flex items-center gap-1">
            <span>TOPFAMILY STUDIO GAME 🎮</span>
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

