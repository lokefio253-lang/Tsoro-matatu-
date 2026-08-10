import React, { useState } from 'react';
import {
  X,
  Settings,
  Sun,
  Moon,
  CloudRain,
  Wind,
  Volume2,
  VolumeX,
  Music,
  Palette,
  User,
  Eye,
  EyeOff,
  RotateCcw,
  MessageSquareQuote,
  Unlock,
  Lock,
  Smartphone,
  Sparkles,
  Sliders,
  Cpu,
  Trophy,
  Check,
  HelpCircle,
  MapPin,
  CheckCircle,
  BookOpen,
  CloudSnow,
  Flame,
  CloudFog
} from 'lucide-react';
import { AIDifficulty, AvatarId, Player, SoundPackId, ThemeConfig, ThemeId, WeatherType } from '../types';
import { SOUND_PACKS, sound, triggerHaptic } from '../utils/audio';
import { THEMES } from '../utils/storage';
import { LevelManager, GAME_LEVELS } from '../utils/gameLevels';
import { BoardDiagramPreview } from './BoardDiagramPreview';

const SOUND_PACK_ICONS: Record<SoundPackId, string> = {
  mbira: '🎵',
  ngoma: '🥁',
  marimba: '🪵',
  stone: '🪨',
};

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  // Audio
  isMuted: boolean;
  soundPack: SoundPackId;
  onToggleMute: () => void;
  onSelectSoundPack: (pack: SoundPackId) => void;
  // Atmosphere & Weather
  lightingMode: 'sunset' | 'night';
  isRaining: boolean;
  isWindy: boolean;
  weatherType?: WeatherType;
  onToggleLighting: () => void;
  onToggleRain: () => void;
  onToggleWind: () => void;
  onSelectWeather?: (weather: WeatherType) => void;
  onTriggerShonaBanner: () => void;
  // Display & Interface
  showMinimalUI: boolean;
  onToggleMinimalUI: () => void;
  theme: ThemeId;
  onSelectTheme: (theme: ThemeId) => void;
  // Game & Difficulty
  aiDifficulty: AIDifficulty;
  onChangeAIDifficulty: (diff: AIDifficulty) => void;
  isAllLevelsUnlocked: boolean;
  onToggleUnlockAllLevels: () => void;
  // Player Profiles
  p1Name: string;
  p2Name: string;
  p1Avatar: AvatarId;
  p2Avatar: AvatarId;
  onChangeName: (player: Player, name: string) => void;
  onOpenAvatarModal: () => void;
  // App & Installation
  onOpenInstallModal: () => void;
  onResetStats: () => void;
  onOpenWelcome?: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  isMuted,
  soundPack,
  onToggleMute,
  onSelectSoundPack,
  lightingMode,
  isRaining,
  isWindy,
  weatherType = 'auto',
  onToggleLighting,
  onToggleRain,
  onToggleWind,
  onSelectWeather,
  onTriggerShonaBanner,
  showMinimalUI,
  onToggleMinimalUI,
  theme,
  onSelectTheme,
  aiDifficulty,
  onChangeAIDifficulty,
  isAllLevelsUnlocked,
  onToggleUnlockAllLevels,
  p1Name,
  p2Name,
  p1Avatar,
  p2Avatar,
  onChangeName,
  onOpenAvatarModal,
  onOpenInstallModal,
  onResetStats,
  onOpenWelcome,
}) => {
  const [activeTab, setActiveTab] = useState<'game' | 'rules' | 'visuals' | 'audio' | 'profile'>('game');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl p-5 shadow-2xl flex flex-col max-h-[90vh] text-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40">
              <Settings size={20} />
            </div>
            <div>
              <h2 className="text-lg font-black font-sans text-white tracking-wide">Game Settings</h2>
              <p className="text-xs text-amber-300/80 font-mono">Customize Tsoro Yematatu</p>
            </div>
          </div>
          <button
            onClick={() => {
              sound.playSelect();
              onClose();
            }}
            className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
            aria-label="Close Settings"
          >
            <X size={18} />
          </button>
        </div>

        {/* Category Navigation Tabs */}
        <div className="flex items-center space-x-1 mt-3 p-1 bg-slate-950/80 rounded-2xl border border-slate-800 overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('game')}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-center space-x-1 shrink-0 ${
              activeTab === 'game'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Cpu size={13} />
            <span>Gameplay</span>
          </button>
          <button
            onClick={() => setActiveTab('rules')}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-center space-x-1 shrink-0 ${
              activeTab === 'rules'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen size={13} />
            <span>How to Play</span>
          </button>
          <button
            onClick={() => setActiveTab('visuals')}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-center space-x-1 shrink-0 ${
              activeTab === 'visuals'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Palette size={13} />
            <span>Visuals</span>
          </button>
          <button
            onClick={() => setActiveTab('audio')}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-center space-x-1 shrink-0 ${
              activeTab === 'audio'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Volume2 size={13} />
            <span>Audio</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-bold font-mono transition-all flex items-center justify-center space-x-1 shrink-0 ${
              activeTab === 'profile'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <User size={13} />
            <span>Players</span>
          </button>
        </div>

        {/* Tab Body Content */}
        <div className="flex-1 overflow-y-auto py-4 space-y-4 pr-1">

          {/* GAMEPLAY TAB */}
          {activeTab === 'game' && (
            <div className="space-y-4">
              {/* How to Play Shortcut */}
              <button
                onClick={() => {
                  sound.playSelect();
                  setActiveTab('rules');
                }}
                className="w-full p-3 rounded-2xl bg-amber-500/15 border border-amber-500/30 hover:bg-amber-500/25 text-amber-300 text-xs font-bold font-mono flex items-center justify-between transition-all"
              >
                <div className="flex items-center space-x-2">
                  <BookOpen size={16} />
                  <span>How to Play & All 10 Board Diagrams</span>
                </div>
                <span>→</span>
              </button>

              {/* Campaign Level Unlock Mode */}
              <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    {isAllLevelsUnlocked ? <Unlock className="text-amber-400" size={16} /> : <Lock className="text-slate-400" size={16} />}
                    <div>
                      <h3 className="text-xs font-bold text-white font-mono uppercase">Campaign Access</h3>
                      <p className="text-[11px] text-slate-400">Unlock all 10 landmark levels directly</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      triggerHaptic(15);
                      onToggleUnlockAllLevels();
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono transition-all border ${
                      isAllLevelsUnlocked
                        ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                        : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    {isAllLevelsUnlocked ? 'All Unlocked' : 'Progression'}
                  </button>
                </div>
              </div>

              {/* AI Difficulty Selector */}
              <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                <h3 className="text-xs font-bold text-white font-mono uppercase flex items-center justify-between">
                  <span>AI Difficulty Level</span>
                  <span className="text-amber-400 capitalize">{aiDifficulty}</span>
                </h3>
                <div className="grid grid-cols-4 gap-1.5">
                  {(['easy', 'medium', 'hard', 'master'] as AIDifficulty[]).map((diff) => (
                    <button
                      key={diff}
                      onClick={() => {
                        sound.playSelect();
                        triggerHaptic(15);
                        onChangeAIDifficulty(diff);
                      }}
                      className={`py-2 px-1 rounded-xl text-[11px] font-bold font-mono capitalize transition-all border ${
                        aiDifficulty === diff
                          ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                          : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              {/* Minimal Clean Screen View Toggle */}
              <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {showMinimalUI ? <EyeOff className="text-emerald-400" size={16} /> : <Eye className="text-slate-400" size={16} />}
                  <div>
                    <h3 className="text-xs font-bold text-white font-mono uppercase">Clean Screen View</h3>
                    <p className="text-[11px] text-slate-400">Hide extra banners for focused play</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    triggerHaptic(15);
                    onToggleMinimalUI();
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono border transition-all ${
                    showMinimalUI
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  {showMinimalUI ? 'Enabled' : 'Off'}
                </button>
              </div>

              {/* Install App Guide Button */}
              <button
                onClick={() => {
                  sound.playSelect();
                  onOpenInstallModal();
                }}
                className="w-full p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 hover:bg-emerald-500/25 text-emerald-300 text-xs font-bold font-mono flex items-center justify-between transition-all"
              >
                <div className="flex items-center space-x-2">
                  <Smartphone size={16} />
                  <span>Install App & Offline Play Guide</span>
                </div>
                <span>→</span>
              </button>
            </div>
          )}

          {/* RULES & ALL 10 DIAGRAMS TAB */}
          {activeTab === 'rules' && (
            <div className="space-y-4">
              {/* Intro History & Rules */}
              <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 space-y-2 text-xs">
                <div className="flex items-center space-x-2 text-amber-400 font-mono font-bold">
                  <BookOpen size={16} />
                  <span>How to Play Tsoro Yematatu</span>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  Tsoro Yematatu is a traditional Zimbabwean alignment strategy game played by the Shona people. Take turns placing counters during the <strong>Drop Phase</strong>, then slide them along connected lines in the <strong>Slide Phase</strong> to form 3-in-a-row!
                </p>
              </div>

              {/* Rules Cards */}
              <div className="space-y-2 text-xs">
                <div className="bg-slate-950/60 p-3 rounded-2xl border border-slate-800 space-y-1">
                  <div className="flex items-center space-x-2 text-[var(--p1-color)] font-bold">
                    <CheckCircle size={14} />
                    <span>1. Drop Phase</span>
                  </div>
                  <p className="text-slate-400 text-[11px] pl-5">Place stones on open nodes. Align 3 in a row to win instantly.</p>
                </div>

                <div className="bg-slate-950/60 p-3 rounded-2xl border border-slate-800 space-y-1">
                  <div className="flex items-center space-x-2 text-[var(--p2-color)] font-bold">
                    <CheckCircle size={14} />
                    <span>2. Slide Phase</span>
                  </div>
                  <p className="text-slate-400 text-[11px] pl-5">Slide placed stones to connected empty nodes along board lines.</p>
                </div>
              </div>

              {/* Diagrams for All 10 Levels */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center space-x-2">
                  <MapPin size={16} className="text-amber-400" />
                  <h3 className="font-extrabold text-white text-xs font-mono uppercase">
                    All 10 Board Layout Diagrams
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {GAME_LEVELS.map((lvl) => (
                    <BoardDiagramPreview key={lvl.levelNumber} levelNumber={lvl.levelNumber} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* VISUALS TAB */}
          {activeTab === 'visuals' && (
            <div className="space-y-4">
              {/* Theme Palette Customizer */}
              <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                <h3 className="text-xs font-bold text-white font-mono uppercase">Board Color Theme</h3>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.values(THEMES) as ThemeConfig[]).map((t) => {
                    const isSelected = theme === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => {
                          sound.playSelect();
                          triggerHaptic(15);
                          onSelectTheme(t.id);
                        }}
                        className={`p-2.5 rounded-xl border text-left transition-all flex items-center space-x-2 ${
                          isSelected
                            ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.25)]'
                            : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        <div className="flex space-x-1">
                          <div className="w-3.5 h-3.5 rounded-full border border-white/20" style={{ backgroundColor: t.colors.p1Color }} />
                          <div className="w-3.5 h-3.5 rounded-full border border-white/20" style={{ backgroundColor: t.colors.p2Color }} />
                        </div>
                        <span className="text-xs font-bold font-sans truncate">{t.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Lighting Atmosphere Toggle */}
              <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {lightingMode === 'sunset' ? <Sun className="text-amber-400" size={16} /> : <Moon className="text-indigo-400" size={16} />}
                  <div>
                    <h3 className="text-xs font-bold text-white font-mono uppercase">Lighting Atmosphere</h3>
                    <p className="text-[11px] text-slate-400">
                      {lightingMode === 'sunset' ? 'Golden Savanna Sunset' : 'Night Moonlight'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    triggerHaptic(15);
                    onToggleLighting();
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono border transition-all ${
                    lightingMode === 'night'
                      ? 'bg-indigo-950 border-indigo-500 text-indigo-300'
                      : 'bg-amber-500/20 border-amber-400 text-amber-300'
                  }`}
                >
                  {lightingMode === 'sunset' ? 'Sunset' : 'Night'}
                </button>
              </div>

              {/* Weather Rain Effect Toggle */}
              <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center space-x-2">
                  <CloudSnow className="text-sky-400" size={16} />
                  <div>
                    <h3 className="text-xs font-bold text-white font-mono uppercase">Environmental Weather Effect</h3>
                    <p className="text-[11px] text-slate-400">Snow, Petals, Victoria Mist, Embers, Rain, Storm, Wind</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'auto', label: 'Auto Level', icon: '🗺️' },
                    { id: 'snow', label: 'Snowfall', icon: '❄️' },
                    { id: 'petals', label: 'Jacaranda', icon: '🌸' },
                    { id: 'mist', label: 'Rainbow Mist', icon: '🌫️' },
                    { id: 'embers', label: 'Embers & Dust', icon: '🔥' },
                    { id: 'rain', label: 'Highland Rain', icon: '🌧️' },
                    { id: 'storm', label: 'Thunderstorm', icon: '⚡' },
                    { id: 'wind', label: 'Gale Wind', icon: '🍃' },
                    { id: 'clear', label: 'Clear Sky', icon: '☀️' },
                  ].map((w) => {
                    const isSelected = weatherType === w.id;
                    return (
                      <button
                        key={w.id}
                        onClick={() => {
                          sound.playSelect();
                          triggerHaptic(15);
                          if (onSelectWeather) onSelectWeather(w.id as WeatherType);
                        }}
                        className={`py-2 px-1.5 rounded-xl text-[11px] font-bold font-mono transition-all flex items-center justify-center space-x-1 border ${
                          isSelected
                            ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md'
                            : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        <span className="text-xs">{w.icon}</span>
                        <span className="truncate">{w.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Weather Wind Effect Toggle */}

              {/* Weather Wind Effect Toggle */}
              <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Wind className={isWindy ? 'text-emerald-400' : 'text-slate-400'} size={16} />
                  <div>
                    <h3 className="text-xs font-bold text-white font-mono uppercase">Savanna Wind Gusts</h3>
                    <p className="text-[11px] text-slate-400">Wind swirls & flying foliage leaves</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    triggerHaptic(15);
                    onToggleWind();
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono border transition-all ${
                    isWindy
                      ? 'bg-emerald-950 border-emerald-400 text-emerald-300'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  {isWindy ? 'On' : 'Off'}
                </button>
              </div>
            </div>
          )}

          {/* AUDIO TAB */}
          {activeTab === 'audio' && (
            <div className="space-y-4">
              {/* Master Mute Toggle */}
              <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {isMuted ? <VolumeX className="text-red-400" size={16} /> : <Volume2 className="text-emerald-400" size={16} />}
                  <div>
                    <h3 className="text-xs font-bold text-white font-mono uppercase">Master Audio</h3>
                    <p className="text-[11px] text-slate-400">Sound effects & background music</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    triggerHaptic(15);
                    onToggleMute();
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono border transition-all ${
                    isMuted
                      ? 'bg-red-950/80 border-red-500/50 text-red-300'
                      : 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                  }`}
                >
                  {isMuted ? 'Muted' : 'Active'}
                </button>
              </div>

              {/* Sound Pack Customizer */}
              <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                <h3 className="text-xs font-bold text-white font-mono uppercase">Traditional Sound Pack</h3>
                <div className="space-y-2">
                  {Object.values(SOUND_PACKS).map((pack) => {
                    const isSelected = soundPack === pack.id;
                    return (
                      <button
                        key={pack.id}
                        onClick={() => {
                          triggerHaptic(15);
                          onSelectSoundPack(pack.id);
                        }}
                        className={`w-full p-3 rounded-2xl border text-left transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.25)]'
                            : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        <div className="flex items-center space-x-2.5">
                          <span className="text-xl">{SOUND_PACK_ICONS[pack.id] || '🎵'}</span>
                          <div>
                            <h4 className="text-xs font-bold font-sans text-white">{pack.name}</h4>
                            <p className="text-[10px] text-slate-400 font-sans">{pack.description}</p>
                          </div>
                        </div>
                        {isSelected && <Check size={16} className="text-amber-400" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Shona Elders Quote Trigger */}
              <button
                onClick={() => {
                  triggerHaptic(20);
                  onTriggerShonaBanner();
                  onClose();
                }}
                className="w-full p-3 rounded-2xl bg-amber-500/20 border border-amber-400/50 hover:bg-amber-500/30 text-amber-300 text-xs font-bold font-mono flex items-center justify-between transition-all"
              >
                <div className="flex items-center space-x-2">
                  <MessageSquareQuote size={16} />
                  <span>Hear Shona Elders Proverbs & Quotes</span>
                </div>
                <span>🗣️</span>
              </button>
            </div>
          )}

          {/* PROFILES TAB */}
          {activeTab === 'profile' && (
            <div className="space-y-4">
              {/* Player 1 Profile */}
              <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-[var(--p1-color)] font-mono uppercase">Player 1 (Gold)</h3>
                  <button
                    onClick={() => {
                      sound.playSelect();
                      onOpenAvatarModal();
                    }}
                    className="text-[10px] text-amber-400 hover:underline font-mono"
                  >
                    Change Avatar
                  </button>
                </div>
                <input
                  type="text"
                  value={p1Name}
                  onChange={(e) => onChangeName('P1', e.target.value)}
                  placeholder="Player 1 Name"
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Player 2 Profile */}
              <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-[var(--p2-color)] font-mono uppercase">Player 2 / AI (Teal)</h3>
                  <button
                    onClick={() => {
                      sound.playSelect();
                      onOpenAvatarModal();
                    }}
                    className="text-[10px] text-amber-400 hover:underline font-mono"
                  >
                    Change Avatar
                  </button>
                </div>
                <input
                  type="text"
                  value={p2Name}
                  onChange={(e) => onChangeName('P2', e.target.value)}
                  placeholder="Player 2 Name"
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-bold text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Reset Stats Record */}
              <div className="pt-2 border-t border-slate-800">
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to reset all game statistics and records?')) {
                      onResetStats();
                      sound.playSelect();
                    }
                  }}
                  className="w-full py-2.5 px-3 rounded-2xl bg-red-950/50 border border-red-500/30 text-red-300 text-xs font-bold font-mono hover:bg-red-900/60 flex items-center justify-center space-x-1.5 transition-all"
                >
                  <RotateCcw size={14} />
                  <span>Reset Win/Loss Statistics</span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2 text-[11px] text-slate-400 font-mono">
          {onOpenWelcome ? (
            <button
              onClick={() => {
                sound.playSelect();
                onClose();
                onOpenWelcome();
              }}
              className="px-2.5 py-1 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold hover:bg-amber-500/30 transition-all flex items-center gap-1"
            >
              <span>TOPFAMILY STUDIO 🎮</span>
            </button>
          ) : (
            <span>Tsoro Yematatu v2.5</span>
          )}
          <button
            onClick={() => {
              sound.playSelect();
              onClose();
            }}
            className="px-4 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition-all shadow-md"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
