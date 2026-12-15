import type { BoardSize, PlayerColor, ThemeName } from './types';
import type { ThemeConfig } from './interfaces';

// ========================================
// Card image paths
// ========================================

const MOTIFS_PER_THEME = 18;
const FILE_NUMBER_LENGTH = 2;

/**
 * Creates the 18 image paths for a theme, e.g. img/cards/foods/01.svg.
 *
 * @param theme - The theme whose card image paths are needed.
 * @returns The image paths for the theme.
 */
function getCardImages(theme: ThemeName): string[] {
  const images: string[] = [];
  for (let i = 1; i <= MOTIFS_PER_THEME; i++) {
    const number = String(i).padStart(FILE_NUMBER_LENGTH, '0');
    images.push(`img/cards/${theme}/${number}.svg`);
  }
  return images;
}

// ========================================
// The four themes
// ========================================

export const THEMES: ThemeConfig[] = [
  {
    name: 'code-vibes',
    label: 'Code vibes theme',
    motifs: getCardImages('code-vibes'),
    previewIndex: 15,
    homeButtonLabel: 'Back to start',
    backButtonLabel: 'Back to game',
    quitButtonLabel: 'Exit game'
  },
  {
    name: 'gaming',
    label: 'Gaming theme',
    motifs: getCardImages('gaming'),
    previewIndex: 0,
    homeButtonLabel: 'Home',
    backButtonLabel: 'No, back to game',
    quitButtonLabel: 'Yes, quit game'
  },
  {
    name: 'da-projects',
    label: 'DA Projects theme',
    motifs: getCardImages('da-projects'),
    previewIndex: 16,
    homeButtonLabel: 'Home',
    backButtonLabel: 'Back to game',
    quitButtonLabel: 'Exit game'
  },
  {
    name: 'foods',
    label: 'Foods theme',
    motifs: getCardImages('foods'),
    previewIndex: 15,
    homeButtonLabel: 'Home',
    backButtonLabel: 'No, back to game',
    quitButtonLabel: 'Exit game'
  }
];

// ========================================
// Players and board sizes
// ========================================

export const PLAYERS: { value: PlayerColor, label: string }[] = [
  { value: 'blue', label: 'Blue' },
  { value: 'orange', label: 'Orange' }
];

export const BOARD_SIZES: BoardSize[] = [16, 24, 36];

/**
 * Finds a theme by name, defaulting to the first theme.
 *
 * @param name - The theme name to look up.
 * @returns The matching theme configuration, or the default theme.
 */
export function getTheme(name: ThemeName): ThemeConfig {
  return THEMES.find((theme) => theme.name === name) ?? THEMES[0];
}