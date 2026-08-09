import React from 'react';
import { X, Check, UserCheck, Edit3 } from 'lucide-react';
import { AvatarId, GameMode, Player } from '../types';
import { sound, triggerHaptic } from '../utils/audio';
import { AVATAR_OPTIONS, PlayerAvatar } from './PlayerAvatar';

interface AvatarModalProps {
  isOpen: boolean;
  mode: GameMode;
  p1Avatar: AvatarId;
  p2Avatar: AvatarId;
  p1Name: string;
  p2Name: string;
  onClose: () => void;
  onSelectAvatar: (player: Player, avatarId: AvatarId) => void;
  onChangeName: (player: Player, name: string) => void;
}

export const AvatarModal: React.FC<AvatarModalProps> = ({
  isOpen,
  mode,
  p1Avatar,
  p2Avatar,
  p1Name,
  p2Name,
  onClose,
  onSelectAvatar,
  onChangeName,
}) => {
  const [activeTab, setActiveTab] = React.useState<Player>('P1');

  if (!isOpen) return null;

  const currentAvatar = activeTab === 'P1' ? p1Avatar : p2Avatar;
  const currentName = activeTab === 'P1' ? p1Name : p2Name;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-[var(--bg-secondary)] border border-white/10 rounded-3xl p-6 shadow-2xl space-y-4 text-[var(--text-main)]">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center space-x-2">
            <UserCheck className="text-[var(--p1-color)]" size={22} />
            <h2 className="text-lg font-bold tracking-wide">Player Profile & Avatars</h2>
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

        {/* Player Switcher Tabs */}
        <div className="flex bg-slate-900/80 rounded-2xl p-1 border border-white/5 font-mono text-xs">
          <button
            onClick={() => {
              sound.playSelect();
              triggerHaptic(15);
              setActiveTab('P1');
            }}
            className={`flex-1 py-2.5 rounded-xl flex items-center justify-center space-x-2 font-bold transition-all ${
              activeTab === 'P1'
                ? 'bg-[var(--p1-color)] text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <PlayerAvatar avatarId={p1Avatar} player="P1" size={20} />
            <span className="truncate max-w-[100px]">{p1Name || 'Player 1'}</span>
          </button>

          <button
            onClick={() => {
              sound.playSelect();
              triggerHaptic(15);
              setActiveTab('P2');
            }}
            className={`flex-1 py-2.5 rounded-xl flex items-center justify-center space-x-2 font-bold transition-all ${
              activeTab === 'P2'
                ? 'bg-[var(--p2-color)] text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <PlayerAvatar avatarId={p2Avatar} player="P2" size={20} />
            <span className="truncate max-w-[100px]">{p2Name || (mode === 'ai' ? 'Computer' : 'Player 2')}</span>
          </button>
        </div>

        {/* Player Custom Name Field */}
        <div className="space-y-1.5">
          <label className="text-xs text-slate-400 font-mono flex items-center space-x-1.5">
            <Edit3 size={13} className="text-[var(--p1-color)]" />
            <span>{activeTab === 'P1' ? 'Player 1 Real Name' : mode === 'ai' ? 'Computer Name' : 'Player 2 Real Name'}</span>
          </label>
          <input
            type="text"
            maxLength={18}
            value={currentName}
            onChange={e => onChangeName(activeTab, e.target.value)}
            placeholder={activeTab === 'P1' ? 'Enter Player 1 Name' : mode === 'ai' ? 'Computer' : 'Enter Player 2 Name'}
            className="w-full px-4 py-2.5 bg-slate-900 border border-white/10 rounded-2xl text-sm font-bold text-white focus:outline-none focus:border-[var(--p1-color)] transition-all placeholder:text-slate-600"
          />
        </div>

        {/* Avatar Grid Options */}
        <div className="space-y-1.5">
          <div className="text-xs text-slate-400 font-mono">Choose Avatar Icon</div>
          <div className="grid grid-cols-4 gap-2.5 py-1">
            {AVATAR_OPTIONS.map(opt => {
              const isSelected = currentAvatar === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => {
                    sound.playSelect();
                    triggerHaptic(20);
                    onSelectAvatar(activeTab, opt.id);
                  }}
                  className={`flex flex-col items-center justify-center p-2.5 rounded-2xl border transition-all space-y-1 ${
                    isSelected
                      ? activeTab === 'P1'
                        ? 'border-[var(--p1-color)] bg-[var(--p1-color)]/15 shadow-lg'
                        : 'border-[var(--p2-color)] bg-[var(--p2-color)]/15 shadow-lg'
                      : 'border-white/5 bg-slate-900/60 hover:bg-slate-800 hover:border-white/10'
                  }`}
                >
                  <div className="relative">
                    <PlayerAvatar avatarId={opt.id} player={activeTab} size={34} />
                    {isSelected && (
                      <div
                        className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-slate-950 text-[10px] font-bold shadow-md"
                        style={{
                          backgroundColor:
                            activeTab === 'P1' ? 'var(--p1-color)' : 'var(--p2-color)',
                        }}
                      >
                        <Check size={10} strokeWidth={3} />
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] font-mono font-medium text-slate-300 text-center leading-tight truncate w-full">
                    {opt.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => {
            sound.playSelect();
            onClose();
          }}
          className="w-full py-3 bg-[var(--p1-color)] hover:opacity-90 text-slate-950 font-bold rounded-2xl transition-all shadow-md"
        >
          Save & Close
        </button>
      </div>
    </div>
  );
};
