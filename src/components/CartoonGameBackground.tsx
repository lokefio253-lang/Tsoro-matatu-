import React from 'react';
import { BackgroundStyle } from '../types';

interface CartoonGameBackgroundProps {
  bgImageUrl?: string;
  backgroundStyle: BackgroundStyle;
  lightingMode: 'sunset' | 'night';
  currentLevelNumber?: number;
}

export const CartoonGameBackground: React.FC<CartoonGameBackgroundProps> = ({
  bgImageUrl,
  lightingMode,
  currentLevelNumber = 1,
}) => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none">
      {/* Cartoon Cel-Shaded Background Image Base */}
      {bgImageUrl && (
        <img
          key={bgImageUrl}
          src={bgImageUrl}
          alt="Cartoon Game Background"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover object-center transition-all duration-1000 ${
            lightingMode === 'night'
              ? 'filter saturate-[1.45] contrast-[1.3] brightness-[0.6] hue-rotate-[160deg]'
              : 'filter saturate-[1.5] contrast-[1.2] brightness-[1.05]'
          }`}
        />
      )}

      {/* SVG Cartoon Game Vector Elements (Drifting Clouds, Sun/Moon, Horizon Art) */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Cartoon Sun Glow */}
          <radialGradient id="cartoonSun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#d97706" stopOpacity="0" />
          </radialGradient>

          {/* Cartoon Moon Glow */}
          <radialGradient id="cartoonMoon" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f0f9ff" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Cartoon Sun or Moon depending on lightingMode */}
        {lightingMode === 'night' ? (
          <g transform="translate(120, 90)">
            <circle cx="0" cy="0" r="45" fill="url(#cartoonMoon)" />
            <circle cx="0" cy="0" r="22" fill="#e0f2fe" />
            <circle cx="-6" cy="-4" r="4" fill="#cbd5e1" opacity="0.4" />
            <circle cx="5" cy="6" r="3" fill="#cbd5e1" opacity="0.4" />
          </g>
        ) : (
          <g transform="translate(140, 100)">
            <circle cx="0" cy="0" r="65" fill="url(#cartoonSun)" />
            <circle cx="0" cy="0" r="28" fill="#fef08a" />
          </g>
        )}

        {/* Drifting Cartoon Cloud Shapes */}
        <g opacity={lightingMode === 'night' ? '0.25' : '0.5'}>
          <path
            d="M -100 80 Q -80 60 -50 65 Q -20 45 20 60 Q 50 50 80 70 Q 100 80 100 100 L -100 100 Z"
            fill="#ffffff"
            className="animate-[pulse_8s_infinite_ease-in-out]"
          />
          <path
            d="M 200 120 Q 230 100 270 105 Q 300 85 340 100 Q 380 90 410 110 Q 430 120 430 140 L 200 140 Z"
            fill="#ffffff"
            opacity="0.8"
          />
        </g>
      </svg>

      {/* Vibrant Cartoon Game Gradient Vignette */}
      <div
        className={`absolute inset-0 transition-all duration-1000 ${
          lightingMode === 'night'
            ? 'bg-gradient-to-b from-indigo-950/40 via-transparent to-slate-950/60'
            : 'bg-gradient-to-b from-amber-500/10 via-transparent to-amber-950/35'
        }`}
      />
    </div>
  );
};
