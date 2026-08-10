import React, { useState, useEffect } from 'react';
import { Gamepad2, Sparkles, Play, Trophy, ShieldCheck, Smartphone, X, Volume2, Heart, Award } from 'lucide-react';
import { sound, triggerHaptic } from '../utils/audio';
import topfamilyStudioIcon from '../assets/images/topfamily_studio_game_icon_1786362313988.jpg';

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartCampaign: () => void;
  onStartVsAi: () => void;
  onStartPvp: () => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({
  isOpen,
  onClose,
  onStartCampaign,
  onStartVsAi,
  onStartPvp,
}) => {
  const [dontShowAgain, setDontShowAgain] = useState<boolean>(() => {
    return localStorage.getItem('tsoro_dont_show_welcome') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('tsoro_dont_show_welcome', dontShowAgain ? 'true' : 'false');
  }, [dontShowAgain]);

  if (!isOpen) return null;

  const handleClose = () => {
    sound.playSelect();
    triggerHaptic(15);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-lg sm:max-w-xl bg-slate-900 border border-amber-500/40 rounded-3xl shadow-[0_0_50px_rgba(245,158,11,0.25)] overflow-hidden p-5 sm:p-6 text-slate-100 max-h-[92vh] flex flex-col my-auto">
        
        {/* Background Decorative Glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800/80 border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-700 transition-all z-10"
          aria-label="Close Welcome Screen"
        >
          <X size={20} />
        </button>

        {/* Studio Branding & Icon Section */}
        <div className="flex flex-col items-center text-center mt-2 mb-4">
          
          {/* Studio Badge Banner */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gradient-to-r from-amber-500/20 via-amber-400/30 to-amber-500/20 border border-amber-400/50 shadow-md mb-3">
            <Gamepad2 size={16} className="text-amber-400 animate-bounce" />
            <span className="text-xs font-mono font-black tracking-wider text-amber-300 uppercase">
              TOPFAMILY STUDIO GAME 🎮
            </span>
            <Sparkles size={14} className="text-amber-400" />
          </div>

          {/* Large Game Icon Box */}
          <div className="relative group cursor-pointer mb-3" onClick={handleClose}>
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-amber-500 via-emerald-500 to-amber-500 opacity-75 blur transition duration-300 group-hover:opacity-100 animate-pulse" />
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-amber-400/80 shadow-2xl bg-slate-950">
              <img
                src={topfamilyStudioIcon}
                alt="TOPFAMILY STUDIO GAME - Tsoro Yematatu Icon"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Game Title & Subtitle */}
          <h1 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-100 to-emerald-300 tracking-wider font-mono uppercase">
            TSORO YEMATATU
          </h1>
          <p className="text-xs sm:text-sm text-amber-200/90 font-medium tracking-tight mt-1">
            Traditional Zimbabwean Alignment Game
          </p>

          {/* Developer Record Credit */}
          <div className="mt-2 inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-slate-950/60 border border-white/10 text-[11px] text-slate-300">
            <Award size={13} className="text-amber-400 shrink-0" />
            <span>Crafted by <strong className="text-amber-300">Tatenda Pepukayi</strong> & TOPFAMILY STUDIO</span>
          </div>
        </div>

        {/* Scrollable Game Overview Body */}
        <div className="flex-1 overflow-y-auto space-y-3.5 pr-1 text-xs text-slate-300 leading-relaxed scrollbar-thin">
          
          {/* Welcome Intro Box */}
          <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-amber-500/25">
            <h3 className="font-bold text-amber-300 mb-1 text-sm font-mono flex items-center gap-1.5">
              <span>🪨</span> Ancient African Strategy Reimagined
            </h3>
            <p>
              Step into the ancient kingdom of Zimbabwe! Tsoro Yematatu is a strategic 2-player alignment game where players drop and slide pieces along historic geometric grids to form a winning line of 3.
            </p>
          </div>

          {/* Quick Play Modes Selection */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase text-slate-400 mb-2 tracking-wider flex items-center gap-1">
              <Play size={14} className="text-emerald-400" /> Select Mode To Start
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                onClick={() => {
                  sound.playSelect();
                  triggerHaptic(20);
                  onStartCampaign();
                  onClose();
                }}
                className="p-3 rounded-2xl bg-gradient-to-br from-amber-950/80 to-slate-900 border border-amber-500/50 hover:border-amber-400 hover:scale-[1.02] active:scale-[0.98] transition-all text-left flex flex-col justify-between group shadow-lg"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-lg">🏆</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/40">10 Levels</span>
                </div>
                <div className="font-bold text-amber-200 text-xs font-mono group-hover:text-amber-100">
                  Campaign Mode
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  Zimbabwe Landmarks
                </div>
              </button>

              <button
                onClick={() => {
                  sound.playSelect();
                  triggerHaptic(20);
                  onStartVsAi();
                  onClose();
                }}
                className="p-3 rounded-2xl bg-slate-800/90 border border-slate-700 hover:border-emerald-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all text-left flex flex-col justify-between group shadow-lg"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-lg">🤖</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">Smart AI</span>
                </div>
                <div className="font-bold text-slate-200 text-xs font-mono group-hover:text-emerald-300">
                  Vs Computer
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  Easy / Medium / Hard
                </div>
              </button>

              <button
                onClick={() => {
                  sound.playSelect();
                  triggerHaptic(20);
                  onStartPvp();
                  onClose();
                }}
                className="p-3 rounded-2xl bg-slate-800/90 border border-slate-700 hover:border-indigo-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all text-left flex flex-col justify-between group shadow-lg"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-lg">👥</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">Pass & Play</span>
                </div>
                <div className="font-bold text-slate-200 text-xs font-mono group-hover:text-indigo-300">
                  2 Player PvP
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  Same Device Play
                </div>
              </button>
            </div>
          </div>

          {/* Highlights Row */}
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="p-2.5 rounded-xl bg-slate-950/50 border border-white/10 flex items-center space-x-2">
              <Smartphone size={16} className="text-amber-400 shrink-0" />
              <span>Fits Phone, Tablet, Laptop & TV screen sizes</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950/50 border border-white/10 flex items-center space-x-2">
              <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
              <span>100% Offline Capable & PWA Installation</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-4 pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          
          {/* Don't show again toggle */}
          <label className="flex items-center space-x-2 text-xs text-slate-400 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={dontShowAgain}
              onChange={(e) => setDontShowAgain(e.target.checked)}
              className="w-4 h-4 rounded border-slate-700 bg-slate-800 text-amber-500 focus:ring-amber-500"
            />
            <span>Don't show on startup again</span>
          </label>

          {/* Primary Play Button */}
          <button
            onClick={handleClose}
            className="w-full sm:w-auto py-3 px-6 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-sm uppercase tracking-wider shadow-xl shadow-amber-500/25 flex items-center justify-center space-x-2 transition-all hover:scale-105 active:scale-95"
          >
            <Play size={18} className="fill-slate-950" />
            <span>LET'S PLAY NOW 🎮</span>
          </button>
        </div>

      </div>
    </div>
  );
};
