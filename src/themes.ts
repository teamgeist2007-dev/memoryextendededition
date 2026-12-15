import type { BoardSize, PlayerColor, ThemeName } from './types';
import type { ThemeConfig } from './interfaces';

// ========================================
// Bildpfade der Karten
// ========================================

const MOTIFS_PER_THEME = 18;
const FILE_NUMBER_LENGTH = 2;

/**
 * Erzeugt die 18 Bildpfade eines Themes, z. B. img/cards/foods/01.svg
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
// Die vier Themes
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
// Spieler und Spielfeldgrößen
// ========================================

export const PLAYERS: { value: PlayerColor, label: string }[] = [
  { value: 'blue', label: 'Blue' },
  { value: 'orange', label: 'Orange' }
];

export const BOARD_SIZES: BoardSize[] = [16, 24, 36];

/**
 * Sucht ein Theme über seinen Namen. Ohne Treffer kommt das erste Theme.
 */
export function getTheme(name: ThemeName): ThemeConfig {
  return THEMES.find((theme) => theme.name === name) ?? THEMES[0];
}