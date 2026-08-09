import React, { useRef, useState, useEffect } from 'react';
import { X, Volume2, Music, Check, Disc, Upload, Play, Pause, Trash2 } from 'lucide-react';
import { SoundPackId } from '../types';
import { sound, SOUND_PACKS, triggerHaptic } from '../utils/audio';
import { bgMusic } from '../utils/backgroundMusic';

interface SoundModalProps {
  isOpen: boolean;
  activePack: SoundPackId;
  onClose: () => void;
  onSelectPack: (pack: SoundPackId) => void;
}

export const SoundModal: React.FC<SoundModalProps> = ({
  isOpen,
  activePack,
  onClose,
  onSelectPack,
}) => {
  const [isPlayingBg, setIsPlayingBg] = useState<boolean>(bgMusic.getIsPlaying());
  const [customFileName, setCustomFileName] = useState<string>(bgMusic.getCustomFileName());
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const unsub = bgMusic.subscribe(() => {
      setIsPlayingBg(bgMusic.getIsPlaying());
      setCustomFileName(bgMusic.getCustomFileName());
    });
    return unsub;
  }, []);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      sound.playSelect();
      triggerHaptic(20);
      bgMusic.setCustomAudioFile(file);
      bgMusic.play();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-[var(--bg-secondary)] border border-white/10 rounded-3xl p-6 shadow-2xl space-y-4 text-[var(--text-main)] max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center space-x-2">
            <Music className="text-[var(--p1-color)]" size={22} />
            <h2 className="text-lg font-bold tracking-wide">Audio & Background Music</h2>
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

        {/* Custom Music Upload Section */}
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-[var(--p1-color)]/30 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Upload className="text-[var(--p1-color)]" size={18} />
              <span className="font-bold text-sm text-slate-100">Upload Your Own Song</span>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              accept="audio/*,.mp3,.wav,.m4a,.ogg"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="px-3 py-1.5 rounded-xl bg-[var(--p1-color)] text-slate-950 font-bold text-xs hover:opacity-90 transition-all flex items-center space-x-1"
            >
              <Upload size={13} />
              <span>Choose File</span>
            </button>
          </div>

          <p className="text-xs text-slate-300 leading-snug">
            Upload your traditional audio track (.mp3, .wav) from your device to set it as the exclusive fixed background music for the app.
          </p>

          {customFileName && (
            <div className="p-2.5 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-between text-xs">
              <div className="truncate font-mono text-[var(--p1-color)] max-w-[200px]">
                🎵 {customFileName}
              </div>
              <div className="flex items-center space-x-1.5">
                <button
                  onClick={() => bgMusic.togglePlay()}
                  className="p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white"
                >
                  {isPlayingBg ? <Pause size={14} /> : <Play size={14} />}
                </button>
                <button
                  onClick={() => bgMusic.removeCustomAudio()}
                  className="p-1.5 rounded-lg bg-red-950/50 hover:bg-red-900 text-red-400"
                  title="Remove Custom Song"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="text-xs text-slate-400 font-mono pt-1">
          Traditional Piece Sound Instruments
        </div>

        {/* Sound Pack List */}
        <div className="space-y-2.5">
          {SOUND_PACKS.map(pack => {
            const isSelected = activePack === pack.id;
            return (
              <div
                key={pack.id}
                onClick={() => {
                  triggerHaptic(20);
                  onSelectPack(pack.id);
                  sound.playDrop(pack.id);
                }}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
                  isSelected
                    ? 'border-[var(--p1-color)] bg-[var(--p1-color)]/15 shadow-lg'
                    : 'border-white/5 bg-slate-900/60 hover:bg-slate-800 hover:border-white/10'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                      isSelected
                        ? 'bg-[var(--p1-color)] text-slate-950 font-bold'
                        : 'bg-slate-800 text-slate-400 group-hover:text-slate-200'
                    }`}
                  >
                    <Disc size={18} className={isSelected ? 'animate-spin-slow' : ''} />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-sm text-slate-100">{pack.name}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-white/5">
                        {pack.subtitle}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5 leading-snug">{pack.description}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2 pl-2">
                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      triggerHaptic(15);
                      sound.playDrop(pack.id);
                    }}
                    title="Test Sound"
                    className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-all border border-white/5"
                  >
                    <Volume2 size={16} />
                  </button>

                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-[var(--p1-color)] flex items-center justify-center text-slate-950">
                      <Check size={12} strokeWidth={3} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Button */}
        <button
          onClick={() => {
            sound.playSelect();
            onClose();
          }}
          className="w-full py-3 bg-[var(--p1-color)] hover:opacity-90 text-slate-950 font-bold rounded-2xl transition-all shadow-md"
        >
          Done
        </button>
      </div>
    </div>
  );
};
