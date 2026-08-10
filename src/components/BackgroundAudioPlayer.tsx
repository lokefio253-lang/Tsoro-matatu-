import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Upload, Music, Disc, Trash2, EyeOff, Eye, ChevronUp } from 'lucide-react';
import { bgMusic } from '../utils/backgroundMusic';
import { sound, triggerHaptic } from '../utils/audio';

interface BackgroundAudioPlayerProps {
  isHiddenExternal?: boolean;
  onToggleHideExternal?: () => void;
}

export const BackgroundAudioPlayer: React.FC<BackgroundAudioPlayerProps> = ({
  isHiddenExternal,
  onToggleHideExternal,
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(bgMusic.getIsPlaying());
  const [volume, setVolume] = useState<number>(bgMusic.getVolume());
  const [customFileName, setCustomFileName] = useState<string>(bgMusic.getCustomFileName());
  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('tsoro_hide_audio_player') === 'true';
    }
    return false;
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const unsubscribe = bgMusic.subscribe(() => {
      setIsPlaying(bgMusic.getIsPlaying());
      setVolume(bgMusic.getVolume());
      setCustomFileName(bgMusic.getCustomFileName());
    });
    return unsubscribe;
  }, []);

  const toggleCollapse = () => {
    sound.playSelect();
    triggerHaptic(15);
    const nextState = !isCollapsed;
    setIsCollapsed(nextState);
    if (typeof window !== 'undefined') {
      localStorage.setItem('tsoro_hide_audio_player', nextState ? 'true' : 'false');
    }
    if (onToggleHideExternal) {
      onToggleHideExternal();
    }
  };

  const handleTogglePlay = () => {
    sound.playSelect();
    triggerHaptic(15);
    bgMusic.togglePlay();
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    bgMusic.setVolume(newVol);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      sound.playSelect();
      triggerHaptic(20);
      bgMusic.setCustomAudioFile(file);
      bgMusic.play();
    }
  };

  const handleRemoveCustomAudio = () => {
    sound.playSelect();
    triggerHaptic(15);
    bgMusic.removeCustomAudio();
  };

  const isHiddenEffective = isHiddenExternal !== undefined ? isHiddenExternal : isCollapsed;

  // Render Mini Compact Pill when Hidden / Collapsed
  if (isHiddenEffective) {
    return (
      <div className="w-full flex justify-center my-1 z-20">
        <button
          onClick={toggleCollapse}
          title="Show Music Player"
          className="px-3.5 py-1.5 bg-slate-950/70 hover:bg-slate-900 border border-amber-500/40 hover:border-amber-400 rounded-full text-xs font-mono text-slate-200 flex items-center space-x-2 shadow-xl backdrop-blur-md transition-all hover:scale-105 group"
        >
          <div
            className={`w-5 h-5 rounded-full flex items-center justify-center ${
              isPlaying ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'
            }`}
          >
            {isPlaying ? (
              <Music size={12} className="animate-pulse" />
            ) : (
              <Disc size={12} />
            )}
          </div>
          <span className="font-bold text-[11px]">
            {isPlaying ? 'Music On' : 'Music Off'}
          </span>
          <span className="text-[10px] text-amber-400 font-semibold group-hover:underline flex items-center space-x-1">
            <span>• Show Player</span>
            <ChevronUp size={12} />
          </span>
        </button>
      </div>
    );
  }

  // Expanded Full Player Controls
  return (
    <div className="w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl mx-auto bg-slate-950/60 backdrop-blur-md border border-white/10 rounded-2xl p-2.5 shadow-xl text-[var(--text-main)] transition-all my-1.5">
      <div className="flex flex-col space-y-2">
        {/* Upper Row: Status, Title, Upload, Play & Hide Controls */}
        <div className="flex items-center justify-between space-x-3">
          {/* Audio Track Info & Equalizer */}
          <div className="flex items-center space-x-2.5 min-w-0 flex-1">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                isPlaying
                  ? 'bg-[var(--p1-color)] text-slate-950 font-bold shadow-md shadow-[var(--p1-color)]/20'
                  : 'bg-slate-800 text-slate-400'
              }`}
            >
              {customFileName ? (
                <Music size={18} className={isPlaying ? 'animate-pulse' : ''} />
              ) : (
                <Disc size={18} className={isPlaying ? 'animate-spin-slow' : ''} />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center space-x-1.5">
                <span className="text-[10px] font-mono uppercase font-bold tracking-wider text-[var(--p1-color)]">
                  {customFileName ? 'Custom Music' : 'Background Audio'}
                </span>
                {isPlaying && (
                  <span className="flex space-x-0.5 items-end h-2.5">
                    <span className="w-0.5 h-full bg-[var(--p1-color)] animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-0.5 h-full bg-[var(--p1-color)] animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-0.5 h-full bg-[var(--p1-color)] animate-bounce" style={{ animationDelay: '300ms' }} />
                  </span>
                )}
              </div>
              <div className="text-xs font-bold text-slate-100 truncate">
                {customFileName || 'Zimbabwean Mbira Traditional Ambient'}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-1.5 shrink-0">
            {/* Hidden File Input */}
            <input
              type="file"
              ref={fileInputRef}
              accept="audio/*,.mp3,.wav,.m4a,.ogg,.flac"
              onChange={handleFileUpload}
              className="hidden"
            />

            {/* Upload Custom Music File Button */}
            <button
              onClick={() => fileInputRef.current?.click()}
              title="Upload custom audio file"
              className="px-2 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-300 hover:text-white text-xs font-bold transition-all flex items-center space-x-1"
            >
              <Upload size={14} className="text-[var(--p1-color)]" />
              <span className="hidden sm:inline">Upload</span>
            </button>

            {/* Remove Custom Song Button */}
            {customFileName && (
              <button
                onClick={handleRemoveCustomAudio}
                title="Remove custom song & restore default"
                className="p-1.5 rounded-xl bg-red-950/40 hover:bg-red-900/60 border border-red-500/30 text-red-400 transition-all"
              >
                <Trash2 size={14} />
              </button>
            )}

            {/* Main Play / Pause Button */}
            <button
              onClick={handleTogglePlay}
              title={isPlaying ? 'Pause Background Music' : 'Play Background Music'}
              className={`p-2 rounded-xl font-bold transition-all flex items-center justify-center ${
                isPlaying
                  ? 'bg-[var(--p1-color)] text-slate-950 hover:opacity-90 shadow-md'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10'
              }`}
            >
              {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ml-0.5" />}
            </button>

            {/* Hide Player Button to expand game size */}
            <button
              onClick={toggleCollapse}
              title="Hide player on screen to maximize game size"
              className="px-2 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-amber-400 border border-white/10 transition-all flex items-center space-x-1 text-xs font-mono font-bold"
            >
              <EyeOff size={14} />
              <span className="hidden sm:inline">Hide</span>
            </button>
          </div>
        </div>

        {/* Lower Row: Volume Slider */}
        <div className="flex items-center space-x-2 px-1 pt-1 border-t border-white/5">
          <button
            onClick={() => {
              if (volume > 0) bgMusic.setVolume(0);
              else bgMusic.setVolume(0.35);
            }}
            className="text-slate-400 hover:text-white transition-colors"
          >
            {volume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[var(--p1-color)]"
          />
          <span className="text-[10px] font-mono text-slate-400 w-7 text-right">
            {Math.round(volume * 100)}%
          </span>
        </div>
      </div>
    </div>
  );
};
