import React from 'react';
import { X, Check, Palette, Image as ImageIcon, CloudSnow, Sparkles, CloudRain, Wind, Flame, Sun } from 'lucide-react';
import { ThemeId, BackgroundStyle, WeatherType } from '../types';
import { sound, triggerHaptic } from '../utils/audio';
import { THEMES } from '../utils/storage';
import illustratedBg from '../assets/images/zimbabwe_illustrated_savanna_1786213026154.jpg';
import aerialBg from '../assets/images/great_zimbabwe_aerial_bg_1786210994145.jpg';
import valleyBg from '../assets/images/zimbabwe_savanna_bg_1786209374960.jpg';

interface ThemeModalProps {
  currentTheme: ThemeId;
  backgroundStyle: BackgroundStyle;
  weatherType?: WeatherType;
  isOpen: boolean;
  onClose: () => void;
  onSelectTheme: (themeId: ThemeId) => void;
  onSelectBackground: (bg: BackgroundStyle) => void;
  onSelectWeather?: (weather: WeatherType) => void;
}

export const ThemeModal: React.FC<ThemeModalProps> = ({
  currentTheme,
  backgroundStyle,
  weatherType = 'auto',
  isOpen,
  onClose,
  onSelectTheme,
  onSelectBackground,
  onSelectWeather,
}) => {
  if (!isOpen) return null;

  const BACKGROUNDS: { id: BackgroundStyle; title: string; desc: string; image: string }[] = [
    {
      id: 'illustrated',
      title: 'Illustrated Village',
      desc: 'Great Zimbabwe enclosure, cattle & baobab trees',
      image: illustratedBg,
    },
    {
      id: 'aerial',
      title: 'Aerial Savanna',
      desc: 'Topographic perspective of Great Zimbabwe ruins',
      image: aerialBg,
    },
    {
      id: 'valley',
      title: 'Savanna Valley',
      desc: 'Panoramic wilderness with baobabs and horizon',
      image: valleyBg,
    },
  ];

  const WEATHER_OPTIONS: { id: WeatherType; name: string; desc: string; icon: string }[] = [
    { id: 'auto', name: 'Auto Landmark Match', desc: 'Nyanga Snow, Harare Petals, Victoria Mist', icon: '🗺️' },
    { id: 'snow', name: 'Highland Snow & Frost', desc: 'Snowflakes & Nyanga mountain peak frost', icon: '❄️' },
    { id: 'petals', name: 'Jacaranda Petal Rain', desc: 'Harare Sunshine City blooming purple petals', icon: '🌸' },
    { id: 'mist', name: 'Victoria Rainbow Mist', desc: 'Mosi-oa-Tunya water spray & rainbow haze', icon: '🌫️' },
    { id: 'embers', name: 'Savanna Warm Embers', desc: 'Golden dust particles & campfire sparks', icon: '🔥' },
    { id: 'rain', name: 'Highland Rain', desc: 'Continuous downpour & ground splashes', icon: '🌧️' },
    { id: 'storm', name: 'Batoka Thunderstorm', desc: 'Gale winds, heavy rain & lightning flashes', icon: '⚡' },
    { id: 'wind', name: 'Highland Gale Wind', desc: 'Swirling leaves, grass & dust sweeps', icon: '🍃' },
    { id: 'clear', name: 'Clear Sky', desc: 'Calm ambient sunlight & moonlight', icon: '☀️' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="w-full max-w-md bg-[var(--bg-secondary)] border border-white/10 rounded-3xl p-6 shadow-2xl space-y-6 text-[var(--text-main)] my-8">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center space-x-2">
            <Palette className="text-[var(--p1-color)]" size={22} />
            <h2 className="text-lg font-bold tracking-wide">Visuals & Weather</h2>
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

        {/* 1. Weather Effects Visuals */}
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            <CloudSnow size={14} className="text-sky-400" />
            <span>Environmental Weather Effects</span>
          </div>

          <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto pr-1">
            {WEATHER_OPTIONS.map(w => {
              const isSelected = weatherType === w.id;
              return (
                <button
                  key={w.id}
                  onClick={() => {
                    sound.playSelect();
                    triggerHaptic(20);
                    if (onSelectWeather) onSelectWeather(w.id);
                  }}
                  className={`w-full text-left p-2.5 rounded-2xl border transition-all flex items-center justify-between ${
                    isSelected
                      ? 'border-amber-400 bg-amber-500/15 shadow-md text-amber-300'
                      : 'border-white/5 bg-slate-900/60 hover:bg-slate-800/80 hover:border-white/10 text-slate-200'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{w.icon}</span>
                    <div>
                      <div className="font-bold text-xs flex items-center gap-1.5">
                        <span>{w.name}</span>
                        {isSelected && <span className="text-[10px] bg-amber-500 text-slate-950 px-1.5 py-0.2 rounded font-mono font-black">ACTIVE</span>}
                      </div>
                      <div className="text-[11px] text-slate-400">{w.desc}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Background Landscape Selection */}
        <div className="space-y-3 border-t border-white/10 pt-4">
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            <ImageIcon size={14} className="text-amber-400" />
            <span>Savanna Background Landscape</span>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {BACKGROUNDS.map(bg => {
              const isSelected = backgroundStyle === bg.id;
              return (
                <button
                  key={bg.id}
                  onClick={() => {
                    sound.playSelect();
                    triggerHaptic(20);
                    onSelectBackground(bg.id);
                  }}
                  className={`w-full text-left p-2.5 rounded-2xl border transition-all flex items-center space-x-3 ${
                    isSelected
                      ? 'border-[var(--p1-color)] bg-slate-900 shadow-md ring-2 ring-[var(--p1-color)]/30'
                      : 'border-white/5 bg-slate-900/60 hover:bg-slate-800/80 hover:border-white/10'
                  }`}
                >
                  <div className="relative w-20 h-14 rounded-xl overflow-hidden shrink-0 border border-white/15">
                    <img
                      src={bg.image}
                      alt={bg.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                    {isSelected && (
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <div className="w-5 h-5 rounded-full bg-[var(--p1-color)] text-slate-950 flex items-center justify-center">
                          <Check size={12} strokeWidth={3} />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="space-y-0.5">
                    <div className="font-bold text-sm text-slate-100">{bg.title}</div>
                    <div className="text-xs text-slate-400 leading-tight">{bg.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Color Swatch Themes */}
        <div className="space-y-3 border-t border-white/10 pt-4">
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            <Palette size={14} className="text-[var(--p1-color)]" />
            <span>Stone Aesthetic Color Palette</span>
          </div>

          <div className="space-y-2.5">
            {(Object.keys(THEMES) as ThemeId[]).map(key => {
              const theme = THEMES[key];
              const isSelected = currentTheme === key;

              return (
                <button
                  key={key}
                  onClick={() => {
                    sound.playSelect();
                    triggerHaptic(20);
                    onSelectTheme(key);
                  }}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                    isSelected
                      ? 'border-[var(--p1-color)] bg-[var(--bg-primary)] shadow-lg'
                      : 'border-white/5 bg-slate-900/60 hover:bg-slate-800/80 hover:border-white/10'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center space-x-2 font-bold text-sm">
                      <span>{theme.name}</span>
                      {isSelected && (
                        <span className="flex items-center justify-center w-4 h-4 rounded-full bg-[var(--p1-color)] text-slate-950">
                          <Check size={10} strokeWidth={3} />
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400">{theme.description}</p>
                  </div>

                  {/* Color Swatch Preview */}
                  <div className="flex items-center space-x-1.5 bg-slate-950 p-1.5 rounded-xl border border-white/10 shrink-0">
                    <div
                      className="w-4 h-4 rounded-full border border-white/20 shadow-sm"
                      style={{ backgroundColor: theme.colors.p1Color }}
                      title="Player 1 Counter"
                    />
                    <div
                      className="w-4 h-4 rounded-full border border-white/20 shadow-sm"
                      style={{ backgroundColor: theme.colors.p2Color }}
                      title="Player 2 Counter"
                    />
                    <div
                      className="w-4 h-4 rounded-full border border-white/20 shadow-sm"
                      style={{ backgroundColor: theme.colors.bgPrimary }}
                      title="Board Canvas"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Close button */}
        <button
          onClick={() => {
            sound.playSelect();
            onClose();
          }}
          className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-2xl transition-all"
        >
          Done
        </button>
      </div>
    </div>
  );
};


