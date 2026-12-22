export type GameThemeId = 'classic' | 'thanksgiving' | 'december';

/**
 * Accent slots named after the classic palette; each theme fills them with its own colors.
 * `lime`, `yellow` and `gold` carry dark text; `cobalt` and `magenta` carry light text.
 */
export interface AccentPalette {
  lime: string;
  magenta: string;
  yellow: string;
  cobalt: string;
  gold: string;
}

export interface GameTheme {
  id: GameThemeId;
  label: string;
  decorations: string[];
  /** Category preselected when the theme is picked. */
  defaultCategory: string;
  accents: AccentPalette;
  /** Confetti colors used in addition to the accents. */
  extraConfetti: string[];
}

export const GAME_THEMES: Record<GameThemeId, GameTheme> = {
  classic: {
    id: 'classic',
    label: 'Classic',
    decorations: [],
    defaultCategory: 'Movies',
    accents: {
      lime: '#C6FF3D',
      magenta: '#FF2E63',
      yellow: '#FFE600',
      cobalt: '#1F3DFF',
      gold: '#FFB800',
    },
    extraConfetti: ['#FF7A1A', '#00C2A8'],
  },
  thanksgiving: {
    id: 'thanksgiving',
    label: 'Thanksgiving',
    decorations: ['🦃', '🍂', '🥧'],
    defaultCategory: 'All',
    accents: {
      lime: '#F28C28',
      magenta: '#C0392B',
      yellow: '#FFD27A',
      cobalt: '#6B2D1A',
      gold: '#E8A917',
    },
    extraConfetti: ['#7A8B3A'],
  },
  december: {
    id: 'december',
    label: 'December Holidays',
    decorations: ['🎄', '🕎', '🕯️', '❄️', '🎆'],
    defaultCategory: 'All',
    accents: {
      lime: '#9BD7FF',
      magenta: '#D0213A',
      yellow: '#FFE08A',
      cobalt: '#0B5D3B',
      gold: '#F2B632',
    },
    extraConfetti: ['#FAFAF5', '#2F6FDE'],
  },
};

export const DEFAULT_GAME_THEME: GameThemeId = 'classic';

export const isGameThemeId = (value: unknown): value is GameThemeId =>
  typeof value === 'string' && Object.keys(GAME_THEMES).includes(value);
