import React from 'react';
import { Trophy, Lock, Play, RotateCcw, X, Clock, Unlock } from 'lucide-react';
import { GAME_LEVELS, LevelConfig, LevelManager } from '../utils/gameLevels';
import { sound, triggerHaptic } from '../utils/audio';

interface LevelModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentLevelNumber: number;
  isAllLevelsUnlocked?: boolean;
  onToggleUnlockAllLevels?: () => void;
  onSelectLevel: (level: LevelConfig) => void;
}

export const LevelModal: React.FC<LevelModalProps> = ({
  isOpen,
  onClose,
  currentLevelNumber,
  isAllLevelsUnlocked = false,
  onToggleUnlockAllLevels,
  onSelectLevel,
}) => {
  if (!isOpen) return null;

  const maxUnlocked = isAllLevelsUnlocked ? GAME_LEVELS.length : LevelManager.getCompletedLevel();

  const handleLevelClick = (level: LevelConfig, isUnlocked: boolean) => {
    if (!isUnlocked) {
      sound.playError();
      triggerHaptic(15);
      return;
    }
    sound.playSelect();
    triggerHaptic(20);
    onSelectLevel(level);
    onClose();
  };

  const handleResetProgress = () => {
    sound.playSelect();
    triggerHaptic(25);
    LevelManager.resetProgress();
    onSelectLevel(GAME_LEVELS[0]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden p-5 text-slate-100 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Trophy size={22} />
            </div>
            <div>
              <h2 className="text-lg font-black text-white font-mono tracking-wide uppercase">
                Campaign & Levels
              </h2>
              <p className="text-xs text-amber-400 font-sans font-medium">
                Unlock Zimbabwean Tsoro Mastery (Levels 1 - {GAME_LEVELS.length})
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playSelect();
              triggerHaptic(15);
              onClose();
            }}
            className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
            aria-label="Close Modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Level List */}
        <div className="flex-1 overflow-y-auto my-4 space-y-3 pr-1">
          {GAME_LEVELS.map((level) => {
            const isUnlocked = level.levelNumber <= maxUnlocked;
            const isCurrent = level.levelNumber === currentLevelNumber;

            return (
              <div
                key={level.levelNumber}
                onClick={() => handleLevelClick(level, isUnlocked)}
                className={`relative rounded-2xl p-4 transition-all border cursor-pointer ${
                  isCurrent
                    ? 'bg-amber-950/40 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.25)]'
                    : isUnlocked
                    ? 'bg-slate-800/80 border-slate-700 hover:border-amber-500/50 hover:bg-slate-800'
                    : 'bg-slate-900/60 border-slate-800/80 opacity-60'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-black font-mono px-2 py-0.5 rounded-md bg-slate-950 text-amber-400 border border-amber-500/30">
                        LVL {level.levelNumber}
                      </span>
                      <h3 className="text-sm font-bold text-white font-sans">
                        {level.title}
                      </h3>
                      {isCurrent && (
                        <span className="text-[10px] uppercase font-bold font-mono text-emerald-400 bg-emerald-950/80 border border-emerald-500/40 px-1.5 py-0.5 rounded">
                          Active
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-amber-300 font-medium mt-1 flex items-center gap-1">
                      <span>📍</span>
                      <span>{level.landmark}</span>
                    </p>
                    <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                      {level.storySnippet || level.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 mt-2 text-[10px] font-mono text-slate-400">
                      <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 uppercase">
                        AI: {level.aiDifficulty}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800">
                        {level.piecesPerPlayer} Pieces
                      </span>
                      {level.turnTimeLimitSeconds && (
                        <span className="px-2 py-0.5 rounded bg-red-950/80 border border-red-500/40 text-red-300 flex items-center gap-1">
                          <Clock size={10} /> {level.turnTimeLimitSeconds}s Limit
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-end justify-between h-full space-y-2">
                    {isUnlocked ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLevelClick(level, isUnlocked);
                        }}
                        className={`px-3 py-2 rounded-xl text-xs font-bold font-mono flex items-center space-x-1 transition-all ${
                          isCurrent
                            ? 'bg-amber-500 text-slate-950 shadow-md'
                            : 'bg-slate-700 hover:bg-amber-500 hover:text-slate-950 text-slate-200'
                        }`}
                      >
                        <Play size={14} />
                        <span>{isCurrent ? 'Playing' : 'Start'}</span>
                      </button>
                    ) : (
                      <div className="p-2 rounded-xl bg-slate-950/80 text-slate-500 border border-slate-800 flex items-center gap-1 text-xs font-mono">
                        <Lock size={14} />
                        <span>Locked</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer info & Reset */}
        <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center space-x-2">
            <span className="text-slate-400 font-mono">
              Unlocked: {maxUnlocked} / {GAME_LEVELS.length}
            </span>
            {onToggleUnlockAllLevels && (
              <button
                onClick={() => {
                  sound.playSelect();
                  triggerHaptic(20);
                  onToggleUnlockAllLevels();
                }}
                className={`px-2 py-1 rounded-lg font-mono font-bold text-[11px] flex items-center space-x-1 border transition-all ${
                  isAllLevelsUnlocked
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:border-amber-500/50 hover:text-amber-300'
                }`}
              >
                {isAllLevelsUnlocked ? <Unlock size={12} /> : <Lock size={12} />}
                <span>{isAllLevelsUnlocked ? 'All Unlocked' : 'Unlock All 10'}</span>
              </button>
            )}
          </div>
          <button
            onClick={handleResetProgress}
            className="text-slate-400 hover:text-red-400 flex items-center space-x-1 font-mono transition-colors"
          >
            <RotateCcw size={12} />
            <span>Reset Progress</span>
          </button>
        </div>
      </div>
    </div>
  );
};
