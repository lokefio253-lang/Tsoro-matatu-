export type Player = 'P1' | 'P2';
export type GameMode = 'pvp' | 'ai' | 'campaign';
export type AIDifficulty = 'easy' | 'medium' | 'hard' | 'master';
export type GamePhase = 'drop' | 'slide' | 'gameover';
export type ThemeId = 'great-zimbabwe' | 'zambezi-sunset' | 'matobo-granite';
export type AvatarId = 'crown' | 'shield' | 'flame' | 'sun' | 'gem' | 'bird' | 'swords' | 'bot';
export type SoundPackId = 'mbira' | 'ngoma' | 'marimba' | 'stone';
export type BackgroundStyle = 'illustrated' | 'aerial' | 'valley';
export type MatchSeriesMode = 1 | 3 | 5;
export type CounterCount = 3 | 4;
export type WeatherType = 'auto' | 'snow' | 'rain' | 'mist' | 'petals' | 'embers' | 'wind' | 'storm' | 'clear';

export type NodeOwner = Player | null;

export interface GameStats {
  gamesPlayed: number;
  p1Wins: number;
  p2Wins: number;
  aiWins: number;
  draws: number;
  currentStreak: number; // positive = P1 streak, negative = AI/P2 streak
  bestStreak: number;
}

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  description: string;
  colors: {
    bgPrimary: string;
    bgSecondary: string;
    cardBg: string;
    boardLine: string;
    nodeBg: string;
    nodeBorder: string;
    p1Color: string;
    p1Glow: string;
    p2Color: string;
    p2Glow: string;
    textMain: string;
    accent: string;
  };
}

export interface MoveRecord {
  phase: 'drop' | 'slide';
  player: Player;
  from?: number;
  to: number;
  timestamp: number;
}
