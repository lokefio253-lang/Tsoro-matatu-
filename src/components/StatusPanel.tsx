import React from 'react';
import { User, Bot, Sparkles, Settings, Trophy } from 'lucide-react';
import { AIDifficulty, AvatarId, GameMode, GamePhase, Player } from '../types';
import { sound, triggerHaptic } from '../utils/audio';
import { PlayerAvatar } from './PlayerAvatar';

interface StatusPanelProps {
  mode: GameMode;
  aiDifficulty: AIDifficulty;
  phase: GamePhase;
  turn: Player;
  p1DropsRemaining: number;
  p2DropsRemaining: number;
  p1Avatar: AvatarId;
  p2Avatar: AvatarId;
  p1Name: string;
  p2Name: string;
  isAiThinking: boolean;
  currentLevelNumber?: number;
  currentLevelTitle?: string;
  onSelectMode: (mode: GameMode) => void;
  onSelectDifficulty: (diff: AIDifficulty) => void;
  onOpenAvatarModal: () => void;
  onOpenLevelModal?: () => void;
  onOpenSettings?: () => void;
}

export const StatusPanel: React.FC<StatusPanelProps> = ({
  mode,
  aiDifficulty,
  phase,
  turn,
  p1DropsRemaining,
  p2DropsRemaining,
  p1Avatar,
  p2Avatar,
  p1Name,
  p2Name,
  isAiThinking,
  currentLevelNumber = 1,
  currentLevelTitle,
  onSelectMode,
  onSelectDifficulty,
  onOpenAvatarModal,
  onOpenLevelModal,
  onOpenSettings,
}) => {
  const isP1Turn = turn === 'P1';

  const name1 = p1Name || 'Player 1';
  const name2 = p2Name || (mode === 'pvp' ? 'Player 2' : 'Computer');

  return (
    <div className="w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto bg-slate-950/25 backdrop-blur-md rounded-2xl p-2.5 sm:p-3 shadow-xl border border-white/15 space-y-2.5 mb-2 transition-all duration-300">
      {/* Top Bar: Mode Switcher & AI Difficulty & Avatar Customizer & Campaign */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-2.5">
        {/* Mode Toggle */}
        <div className="flex items-center bg-slate-900/80 rounded-xl p-1 border border-white/5 text-xs font-medium">
          <button
            onClick={() => {
              if (mode !== 'pvp') {
                sound.playSelect();
                triggerHaptic(15);
                onSelectMode('pvp');
              }
            }}
            className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg transition-all ${
              mode === 'pvp'
                ? 'bg-slate-700 text-white shadow-sm font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <User size={14} />
            <span>2P</span>
          </button>
          <button
            onClick={() => {
              if (mode !== 'ai') {
                sound.playSelect();
                triggerHaptic(15);
                onSelectMode('ai');
              }
            }}
            className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg transition-all ${
              mode === 'ai'
                ? 'bg-[var(--p1-color)] text-slate-950 shadow-sm font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Bot size={14} />
            <span>Vs CPU</span>
          </button>
          <button
            onClick={() => {
              sound.playSelect();
              triggerHaptic(15);
              onSelectMode('campaign');
              if (onOpenLevelModal) onOpenLevelModal();
            }}
            className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg transition-all ${
              mode === 'campaign'
                ? 'bg-amber-500 text-slate-950 shadow-sm font-bold'
                : 'text-amber-400/80 hover:text-amber-300'
            }`}
          >
            <Trophy size={14} />
            <span>Campaign (Lvl {currentLevelNumber})</span>
          </button>
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center space-x-1.5">
          {mode === 'ai' && (
            <div className="flex items-center bg-slate-900/80 rounded-xl p-1 border border-white/5 text-[11px]">
              {(['easy', 'medium', 'master'] as AIDifficulty[]).map(diff => (
                <button
                  key={diff}
                  onClick={() => {
                    sound.playSelect();
                    triggerHaptic(15);
                    onSelectDifficulty(diff);
                  }}
                  className={`px-1.5 py-1 rounded-md capitalize font-mono transition-all ${
                    aiDifficulty === diff
                      ? 'bg-slate-700 text-[var(--p1-color)] font-bold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {diff}
                </button>
              ))}
            </div>
          )}

          {onOpenLevelModal && (
            <button
              onClick={() => {
                sound.playSelect();
                triggerHaptic(15);
                onOpenLevelModal();
              }}
              title="Select Campaign Level"
              className="px-2 py-1.5 rounded-xl bg-slate-900/80 border border-white/10 text-amber-400 hover:bg-slate-800 transition-all flex items-center space-x-1 text-xs font-mono"
            >
              <Trophy size={14} />
              <span className="font-bold">Levels</span>
            </button>
          )}

          <button
            onClick={() => {
              sound.playSelect();
              triggerHaptic(15);
              onOpenAvatarModal();
            }}
            title="Customize Avatars"
            className="p-1.5 rounded-xl bg-slate-900/80 border border-white/5 text-slate-400 hover:text-[var(--p1-color)] hover:border-white/20 transition-all flex items-center space-x-1 text-xs font-mono"
          >
            <User size={14} />
            <span className="hidden sm:inline">Avatars</span>
          </button>
        </div>
      </div>

      {/* Main Status Banner: Turn & Phase */}
      <div className="flex items-center justify-between bg-slate-900/60 rounded-xl p-2.5 border border-white/5">
        {/* Player 1 Counter Status */}
        <button
          onClick={() => {
            sound.playSelect();
            triggerHaptic(15);
            onOpenAvatarModal();
          }}
          className={`flex items-center space-x-2 px-2.5 py-1.5 rounded-xl transition-all border text-left cursor-pointer hover:scale-[1.02] ${
            isP1Turn && phase !== 'gameover'
              ? 'bg-[var(--p1-color)]/15 border-[var(--p1-color)] shadow-[0_0_12px_var(--p1-glow)]'
              : 'border-transparent opacity-85'
          }`}
          title="Click to customize Player 1 avatar"
        >
          <PlayerAvatar avatarId={p1Avatar} player="P1" size={28} />
          <div className="text-xs">
            <div className="font-bold text-[var(--p1-color)] leading-none truncate max-w-[85px] sm:max-w-[110px]">{name1}</div>
            {phase === 'drop' && (
              <div className="flex items-center space-x-1 mt-1">
                {[...Array(3)].map((_, i) => (
                  <span
                    key={i}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i < p1DropsRemaining ? 'bg-[var(--p1-color)]' : 'bg-slate-700'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </button>

        {/* Center Banner Text */}
        <div className="text-center px-1">
          <div className="text-[10px] tracking-widest text-slate-400 uppercase font-mono font-semibold">
            {phase === 'drop'
              ? 'Phase 1: Placing'
              : phase === 'slide'
              ? 'Phase 2: Sliding'
              : 'Game Complete'}
          </div>
          <div className="text-xs font-bold text-slate-200 mt-0.5 flex items-center justify-center space-x-1">
            {isAiThinking ? (
              <span className="flex items-center space-x-1 text-amber-400 animate-pulse">
                <Sparkles size={13} className="animate-spin" />
                <span>{name2} Thinking...</span>
              </span>
            ) : phase === 'gameover' ? (
              <span className="text-emerald-400 font-extrabold">Victory!</span>
            ) : (
              <span>
                {isP1Turn
                  ? `${name1}'s Turn`
                  : `${name2}'s Turn`}
              </span>
            )}
          </div>
        </div>

        {/* Player 2 / Computer Counter Status */}
        <button
          onClick={() => {
            sound.playSelect();
            triggerHaptic(15);
            onOpenAvatarModal();
          }}
          className={`flex items-center space-x-2 px-2.5 py-1.5 rounded-xl transition-all border text-right cursor-pointer hover:scale-[1.02] ${
            !isP1Turn && phase !== 'gameover'
              ? 'bg-[var(--p2-color)]/15 border-[var(--p2-color)] shadow-[0_0_12px_var(--p2-glow)]'
              : 'border-transparent opacity-85'
          }`}
          title={`Click to customize ${name2} profile`}
        >
          <div className="text-xs text-right">
            <div className="font-bold text-[var(--p2-color)] leading-none truncate max-w-[85px] sm:max-w-[110px]">
              {name2}
            </div>
            {phase === 'drop' && (
              <div className="flex items-center justify-end space-x-1 mt-1">
                {[...Array(3)].map((_, i) => (
                  <span
                    key={i}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i < p2DropsRemaining ? 'bg-[var(--p2-color)]' : 'bg-slate-700'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
          <PlayerAvatar avatarId={mode === 'ai' ? 'bot' : p2Avatar} player="P2" size={28} />
        </button>
      </div>
    </div>
  );
};
