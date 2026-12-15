import type { BoardSize, PlayerColor } from '../types';
import type { Card, GameSettings, GameState } from '../interfaces';
import { getTheme } from '../themes';

const CARDS_PER_PAIR = 2;
const DEFAULT_BOARD_SIZE: BoardSize = 16;
const SMALL_BOARD_SIZE = 16;
const SMALL_BOARD_COLUMNS = 4;
const LARGE_BOARD_COLUMNS = 6;

/**
 * Mischt ein Array und gibt ein neues Array zurück.
 */
function shuffle<T>(items: T[]): T[] {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

/**
 * Erstellt ein gemischtes Deck mit zwei Karten pro Motiv.
 */
function createCards(motifs: string[], size: BoardSize): Card[] {
  const chosenMotifs = shuffle(motifs).slice(0, size / CARDS_PER_PAIR);
  const pairs = chosenMotifs.flatMap((motif, pairId) => [
    { motif, pairId },
    { motif, pairId }
  ]);

  return shuffle(pairs).map((pair, id) => ({
    ...pair,
    id,
    isFlipped: false,
    isMatched: false
  }));
}

/**
 * Erstellt den Startzustand aus den Einstellungen.
 */
export function createGameState(settings: GameSettings): GameState {
  const theme = getTheme(settings.theme ?? 'code-vibes');

  return {
    theme,
    cards: createCards(theme.motifs, settings.boardSize ?? DEFAULT_BOARD_SIZE),
    scores: { blue: 0, orange: 0 },
    currentPlayer: settings.player ?? 'blue',
    openCards: [],
    isLocked: false,
    boardSize: settings.boardSize ?? DEFAULT_BOARD_SIZE,
    mode: settings.mode,
    difficulty: settings.difficulty,
    computerPlayer: settings.mode === 'computer' ? getOtherPlayer(settings.player ?? 'blue') : null,
    names: { ...settings.names },
    moves: 0,
    elapsedSeconds: 0
  };
}

/**
 * Gibt den anderen Spieler zurück.
 */
export function getOtherPlayer(player: PlayerColor): PlayerColor {
  return player === 'blue' ? 'orange' : 'blue';
}

/**
 * Prüft, ob alle Karten gefunden sind.
 */
export function isGameOver(cards: Card[]): boolean {
  return cards.every((card) => card.isMatched);
}

/**
 * Gibt den Gewinner oder bei Gleichstand null zurück.
 */
export function getWinner(
  scores: Record<PlayerColor, number>
): PlayerColor | null {
  if (scores.blue === scores.orange) return null;

  return scores.blue > scores.orange ? 'blue' : 'orange';
}

/**
 * Gibt die Anzahl der Spalten zurück.
 */
export function getColumns(size: number): number {
  return size === SMALL_BOARD_SIZE
    ? SMALL_BOARD_COLUMNS
    : LARGE_BOARD_COLUMNS;
}
