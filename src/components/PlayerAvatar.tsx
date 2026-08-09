import React from 'react';
import { Crown, Shield, Flame, Sun, Gem, Feather, Swords, Bot } from 'lucide-react';
import { AvatarId, Player } from '../types';

interface PlayerAvatarProps {
  avatarId: AvatarId;
  player: Player | 'AI';
  size?: number;
  className?: string;
  onClick?: () => void;
}

export const AVATAR_OPTIONS: { id: AvatarId; name: string; Icon: React.ElementType }[] = [
  { id: 'crown', name: 'Royal Crown', Icon: Crown },
  { id: 'shield', name: 'Warrior Shield', Icon: Shield },
  { id: 'flame', name: 'Spirit Flame', Icon: Flame },
  { id: 'sun', name: 'Zambezi Sun', Icon: Sun },
  { id: 'gem', name: 'Great Gem', Icon: Gem },
  { id: 'bird', name: 'Zimbabwe Bird', Icon: Feather },
  { id: 'swords', name: 'Twin Swords', Icon: Swords },
  { id: 'bot', name: 'Automaton AI', Icon: Bot },
];

export const PlayerAvatar: React.FC<PlayerAvatarProps> = ({
  avatarId,
  player,
  size = 32,
  className = '',
  onClick,
}) => {
  const avatarConfig = AVATAR_OPTIONS.find(a => a.id === avatarId) || AVATAR_OPTIONS[0];
  const IconComponent = avatarConfig.Icon;

  const isP1 = player === 'P1';
  const Component = onClick ? 'button' : 'div';

  return (
    <Component
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      style={{ width: `${size}px`, height: `${size}px` }}
      className={`relative group rounded-full flex items-center justify-center transition-all select-none ${
        onClick ? 'cursor-pointer hover:scale-105 active:scale-95' : 'cursor-default'
      } ${className}`}
      title={onClick ? `Click to customize ${player} avatar` : avatarConfig.name}
    >
      {/* Outer SVG Badge Frame */}
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 w-full h-full drop-shadow-md overflow-visible"
      >
        <defs>
          <linearGradient id={`avatarGrad-${player}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop
              offset="0%"
              stopColor={isP1 ? 'var(--p1-color)' : 'var(--p2-color)'}
              stopOpacity="0.3"
            />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Outer Ring */}
        <circle
          cx="50"
          cy="50"
          r="46"
          fill={`url(#avatarGrad-${player})`}
          stroke={isP1 ? 'var(--p1-color)' : 'var(--p2-color)'}
          strokeWidth="4"
        />

        {/* Inner Accent Ring */}
        <circle
          cx="50"
          cy="50"
          r="38"
          fill="none"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="2"
          strokeDasharray="4 2"
        />
      </svg>

      {/* Center Lucide Icon */}
      <div
        className="relative z-10 flex items-center justify-center transition-transform group-hover:scale-110"
        style={{ color: isP1 ? 'var(--p1-color)' : 'var(--p2-color)' }}
      >
        <IconComponent size={size * 0.52} strokeWidth={2.2} />
      </div>
    </Component>
  );
};
