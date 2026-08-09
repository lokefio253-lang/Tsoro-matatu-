import React from 'react';
import { Volume2, VolumeX, Trophy, Palette, HelpCircle, RotateCcw, Music, Sun, Moon, CloudRain, Wind, MessageSquareQuote, Smartphone } from 'lucide-react';
import { sound, triggerHaptic } from '../utils/audio';

interface HeaderProps {
  isMuted: boolean;
  lightingMode: 'sunset' | 'night';
  isRaining: boolean;
  isWindy: boolean;
  onToggleMute: () => void;
  onToggleLighting: () => void;
  onToggleRain: () => void;
  onToggleWind: () => void;
  onTriggerShonaBanner: () => void;
  onOpenSoundPack: () => void;
  onOpenStats: () => void;
  onOpenTheme: () => void;
  onOpenHelp: () => void;
  onOpenInstallModal: () => void;
  onResetGame: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isMuted,
  lightingMode,
  isRaining,
  isWindy,
  onToggleMute,
  onToggleLighting,
  onToggleRain,
  onToggleWind,
  onTriggerShonaBanner,
  onOpenSoundPack,
  onOpenStats,
  onOpenTheme,
  onOpenHelp,
  onOpenInstallModal,
  onResetGame,
}) => {
  return (
    <header className="w-full max-w-lg mx-auto px-4 py-2.5 flex items-center justify-between bg-slate-950/60 backdrop-blur-md rounded-2xl shadow-xl border border-white/10 mb-2">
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

        {/* Atmosphere Lighting Toggle (Sunset vs Night Moonlight) */}
        <button
          onClick={() => {
            triggerHaptic(15);
            onToggleLighting();
          }}
          title={lightingMode === 'sunset' ? 'Switch to Night Moonlight Atmosphere' : 'Switch to Warm Golden Sunset Atmosphere'}
          className={`p-2 rounded-xl border transition-all ${
            lightingMode === 'night'
              ? 'bg-indigo-950/80 border-indigo-500/50 text-indigo-300 hover:bg-indigo-900/80 shadow-[0_0_12px_rgba(99,102,241,0.3)]'
              : 'bg-amber-500/15 border-amber-500/40 text-amber-400 hover:bg-amber-500/25 shadow-[0_0_12px_rgba(245,158,11,0.25)]'
          }`}
          aria-label="Toggle Atmosphere Lighting"
        >
          {lightingMode === 'sunset' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Weather Rain Effect Toggle */}
        <button
          onClick={() => {
            triggerHaptic(15);
            onToggleRain();
          }}
          title={isRaining ? 'Turn Off Savanna Rain' : 'Turn On Savanna Rain Effect & Audio'}
          className={`p-2 rounded-xl border transition-all ${
            isRaining
              ? 'bg-cyan-950/90 border-cyan-400/60 text-cyan-300 hover:bg-cyan-900/80 shadow-[0_0_14px_rgba(34,211,238,0.4)] animate-pulse'
              : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-cyan-300 hover:bg-slate-700/80'
          }`}
          aria-label="Toggle Rain Weather"
        >
          <CloudRain size={18} />
        </button>

        {/* Savanna Wind Gusts Toggle */}
        <button
          onClick={() => {
            triggerHaptic(15);
            onToggleWind();
          }}
          title={isWindy ? 'Turn Off Savanna Wind Gusts' : 'Turn On Savanna Wind Gusts & Flying Foliage'}
          className={`p-2 rounded-xl border transition-all ${
            isWindy
              ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-300 hover:bg-emerald-900/80 shadow-[0_0_14px_rgba(52,211,153,0.4)]'
              : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-emerald-300 hover:bg-slate-700/80'
          }`}
          aria-label="Toggle Wind Weather"
        >
          <Wind size={18} />
        </button>

        {/* Shona Elders Callout Quote Banner Button */}
        <button
          onClick={() => {
            triggerHaptic(20);
            onTriggerShonaBanner();
          }}
          title="Shona Elders Quotes (Sekuru, Gogo, Amai & Baba)"
          className="p-2 rounded-xl bg-amber-500/20 border border-amber-400/50 text-amber-300 hover:bg-amber-500/30 hover:scale-105 active:scale-95 transition-all shadow-[0_0_12px_rgba(245,158,11,0.3)]"
          aria-label="Shona Elders Callout Quote"
        >
          <MessageSquareQuote size={18} />
        </button>

        {/* Traditional Sound Pack Customizer */}
        <button
          onClick={() => {
            sound.playSelect();
            triggerHaptic(15);
            onOpenSoundPack();
          }}
          title="Choose Traditional African Sounds (Mbira, Ngoma, Marimba)"
          className="p-2 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-[var(--p1-color)] hover:bg-slate-700/80 transition-all"
          aria-label="Traditional Sounds"
        >
          <Music size={18} />
        </button>

        {/* Theme Picker */}
        <button
          onClick={() => {
            sound.playSelect();
            triggerHaptic(15);
            onOpenTheme();
          }}
          title="Customize Theme"
          className="p-2 rounded-xl bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700/80 transition-all"
          aria-label="Theme Customizer"
        >
          <Palette size={18} />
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

        {/* Install Offline App / APK Guide */}
        <button
          onClick={() => {
            sound.playSelect();
            triggerHaptic(15);
            onOpenInstallModal();
          }}
          title="Install App & Offline Play Guide"
          className="p-2 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30 transition-all shadow-[0_0_10px_rgba(16,185,129,0.2)]"
          aria-label="Install Offline App"
        >
          <Smartphone size={18} />
        </button>

        {/* Restart Game */}
        <button
          onClick={() => {
            sound.playSelect();
            triggerHaptic(20);
            onResetGame();
          }}
          title="Restart Game"
          className="p-2 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 transition-all ml-1"
          aria-label="Restart Board"
        >
          <RotateCcw size={18} />
        </button>
      </div>
    </header>
  );
};
