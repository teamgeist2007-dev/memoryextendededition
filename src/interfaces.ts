import type { BoardSize, Difficulty, GameMode, PlayerColor, ThemeName } from './types';

// ========================================
// Settings selected on the settings screen
// ========================================

export interface GameSettings {
  theme: ThemeName | null,
  player: PlayerColor | null,
  boardSize: BoardSize | null,
  mode: GameMode,
  difficulty: Difficulty,
  names: Record<PlayerColor, string>
}

// ========================================
// A theme with its name, motifs and button labels
// ========================================

export interface ThemeConfig {
  readonly name: ThemeName,
  readonly label: string,
  readonly motifs: string[],
  readonly previewIndex: number,
  readonly homeButtonLabel: string,
  readonly backButtonLabel: string,
  readonly quitButtonLabel: string
}

// ========================================
// A single memory card
// ========================================

export interface Card {
  readonly id: number,
  readonly pairId: number,
  readonly motif: string,
  isFlipped: boolean,
  isMatched: boolean
}

// ========================================
// Current game state
// ========================================

export interface GameState {
  readonly theme: ThemeConfig,
  readonly cards: Card[],
  readonly scores: Record<PlayerColor, number>,
  currentPlayer: PlayerColor,
  openCards: Card[],
  isLocked: boolean,
  readonly boardSize: BoardSize,
  readonly mode: GameMode,
  readonly difficulty: Difficulty,
  readonly computerPlayer: PlayerColor | null,
  readonly names: Record<PlayerColor, string>,
  moves: number,
  elapsedSeconds: number
}
