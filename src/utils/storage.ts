import { AvatarId, GameStats, ThemeConfig, ThemeId } from '../types';

const STATS_KEY = 'tsoro_yematatu_stats';
const THEME_KEY = 'tsoro_yematatu_theme';
const PLAYER_PROFILE_KEY = 'tsoro_yematatu_player_profiles';

export interface PlayerProfiles {
  p1Avatar: AvatarId;
  p2Avatar: AvatarId;
  p1Name: string;
  p2Name: string;
}

export function loadPlayerProfiles(): PlayerProfiles {
  const defaults: PlayerProfiles = {
    p1Avatar: 'crown',
    p2Avatar: 'shield',
    p1Name: 'Player 1',
    p2Name: 'Player 2',
  };
  if (typeof window === 'undefined') return defaults;
  try {
    const saved = localStorage.getItem(PLAYER_PROFILE_KEY);
    if (!saved) return defaults;
    const parsed = JSON.parse(saved);
    return {
      p1Avatar: parsed.p1Avatar || parsed.p1 || defaults.p1Avatar,
      p2Avatar: parsed.p2Avatar || parsed.p2 || defaults.p2Avatar,
      p1Name: parsed.p1Name?.trim() || defaults.p1Name,
      p2Name: parsed.p2Name?.trim() || defaults.p2Name,
    };
  } catch {
    return defaults;
  }
}

export function savePlayerProfiles(profiles: PlayerProfiles) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(PLAYER_PROFILE_KEY, JSON.stringify(profiles));
  } catch {
    // LocalStorage fallback
  }
}

export function loadSavedAvatars(): { p1: AvatarId; p2: AvatarId } {
  const prof = loadPlayerProfiles();
  return { p1: prof.p1Avatar, p2: prof.p2Avatar };
}

export function saveSavedAvatars(avatars: { p1: AvatarId; p2: AvatarId }) {
  const prof = loadPlayerProfiles();
  savePlayerProfiles({ ...prof, p1Avatar: avatars.p1, p2Avatar: avatars.p2 });
}

export const THEMES: Record<ThemeId, ThemeConfig> = {
  'great-zimbabwe': {
    id: 'great-zimbabwe',
    name: 'Great Zimbabwe',
    description: 'Classic dark charcoal slate with warm gold sandstone & deep teal accents.',
    colors: {
      bgPrimary: '#1E2228',
      bgSecondary: '#282D35',
      cardBg: '#252930',
      boardLine: '#64748B',
      nodeBg: '#334155',
      nodeBorder: '#475569',
      p1Color: '#D4AF37', // Gold
      p1Glow: 'rgba(212, 175, 55, 0.45)',
      p2Color: '#008080', // Teal
      p2Glow: 'rgba(0, 128, 128, 0.45)',
      textMain: '#E2E8F0',
      accent: '#F59E0B',
    },
  },
  'zambezi-sunset': {
    id: 'zambezi-sunset',
    name: 'Zambezi Sunset',
    description: 'Deep terracotta earth red with warm copper amber & river sand tones.',
    colors: {
      bgPrimary: '#2B1718',
      bgSecondary: '#3D2324',
      cardBg: '#341E1F',
      boardLine: '#8C5A4F',
      nodeBg: '#4E312F',
      nodeBorder: '#6B423F',
      p1Color: '#E07A5F', // Copper / Amber
      p1Glow: 'rgba(224, 122, 95, 0.45)',
      p2Color: '#F2CC8F', // Warm Sand
      p2Glow: 'rgba(242, 204, 143, 0.45)',
      textMain: '#F8EDEB',
      accent: '#E07A5F',
    },
  },
  'matobo-granite': {
    id: 'matobo-granite',
    name: 'Matobo Granite',
    description: 'Cool granite stone grey paired with silver slate & deep emerald.',
    colors: {
      bgPrimary: '#212529',
      bgSecondary: '#2D3238',
      cardBg: '#282C32',
      boardLine: '#6C757D',
      nodeBg: '#343A40',
      nodeBorder: '#495057',
      p1Color: '#A8DADC', // Silver Slate
      p1Glow: 'rgba(168, 218, 220, 0.45)',
      p2Color: '#2A9D8F', // Emerald
      p2Glow: 'rgba(42, 157, 143, 0.45)',
      textMain: '#F8F9FA',
      accent: '#A8DADC',
    },
  },
};

const DEFAULT_STATS: GameStats = {
  gamesPlayed: 0,
  p1Wins: 0,
  p2Wins: 0,
  aiWins: 0,
  draws: 0,
  currentStreak: 0,
  bestStreak: 0,
};

export function loadStats(): GameStats {
  if (typeof window === 'undefined') return DEFAULT_STATS;
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return DEFAULT_STATS;
    return JSON.parse(raw);
  } catch {
    return DEFAULT_STATS;
  }
}

export function saveStats(stats: GameStats) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch {
    // LocalStorage fallback
  }
}

export function recordGameResult(winner: 'P1' | 'P2' | 'draw', mode: 'pvp' | 'ai'): GameStats {
  const current = loadStats();
  const next: GameStats = { ...current };

  next.gamesPlayed += 1;

  if (winner === 'draw') {
    next.draws += 1;
    next.currentStreak = 0;
  } else if (winner === 'P1') {
    next.p1Wins += 1;
    next.currentStreak = next.currentStreak > 0 ? next.currentStreak + 1 : 1;
    if (next.currentStreak > next.bestStreak) {
      next.bestStreak = next.currentStreak;
    }
  } else {
    // Winner is P2 or AI
    if (mode === 'ai') {
      next.aiWins += 1;
    } else {
      next.p2Wins += 1;
    }
    next.currentStreak = next.currentStreak < 0 ? next.currentStreak - 1 : -1;
  }

  saveStats(next);
  return next;
}

export function resetStats(): GameStats {
  saveStats(DEFAULT_STATS);
  return DEFAULT_STATS;
}

export function loadSavedTheme(): ThemeId {
  if (typeof window === 'undefined') return 'great-zimbabwe';
  try {
    const saved = localStorage.getItem(THEME_KEY) as ThemeId;
    if (saved && THEMES[saved]) return saved;
  } catch {
    // Fallback
  }
  return 'great-zimbabwe';
}

export function applyTheme(themeId: ThemeId) {
  const theme = THEMES[themeId] || THEMES['great-zimbabwe'];
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(THEME_KEY, themeId);
    } catch {
      // LocalStorage fallback
    }

    const root = document.documentElement;
    root.style.setProperty('--bg-primary', theme.colors.bgPrimary);
    root.style.setProperty('--bg-secondary', theme.colors.bgSecondary);
    root.style.setProperty('--card-bg', theme.colors.cardBg);
    root.style.setProperty('--board-line', theme.colors.boardLine);
    root.style.setProperty('--node-bg', theme.colors.nodeBg);
    root.style.setProperty('--node-border', theme.colors.nodeBorder);
    root.style.setProperty('--p1-color', theme.colors.p1Color);
    root.style.setProperty('--p1-glow', theme.colors.p1Glow);
    root.style.setProperty('--p2-color', theme.colors.p2Color);
    root.style.setProperty('--p2-glow', theme.colors.p2Glow);
    root.style.setProperty('--text-main', theme.colors.textMain);
    root.style.setProperty('--accent', theme.colors.accent);
  }
}
