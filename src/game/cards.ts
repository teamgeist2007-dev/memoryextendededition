import type { BoardSize, PlayerColor } from '../types';
import type { Card, GameSettings, GameState } from '../interfaces';
import { getTheme } from '../themes';

const CARDS_PER_PAIR = 2;
const DEFAULT_BOARD_SIZE: BoardSize = 16;
const SMALL_BOARD_SIZE = 16;
const SMALL_BOARD_COLUMNS = 4;
const LARGE_BOARD_COLUMNS = 6;

/**
 * Shuffles an array and returns a new array.
 *
 * @typeParam T - The array element type.
 * @param items - The array whose elements are shuffled in a copy.
 * @returns A shuffled copy of the input array.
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
 * Creates a shuffled deck with two cards per motif.
 *
 * @param motifs - The image paths available for card pairs.
 * @param size - The requested number of cards.
 * @returns The shuffled deck of card pairs.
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
 * Creates the initial game state from the settings.
 *
 * @param settings - The selected game settings.
 * @returns The initial game state.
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
 * Returns the other player.
 *
 * @param player - The selected player color.
 * @returns The opposite player color.
 */
export function getOtherPlayer(player: PlayerColor): PlayerColor {
  return player === 'blue' ? 'orange' : 'blue';
}

/**
 * Checks whether all cards are matched.
 *
 * @param cards - The cards to examine.
 * @returns Whether every card has been matched.
 */
export function isGameOver(cards: Card[]): boolean {
  return cards.every((card) => card.isMatched);
}

/**
 * Returns the winner, or null for a draw.
 *
 * @param scores - The points scored by each player.
 * @returns The winning player color, or null when the scores are equal.
 */
export function getWinner(
  scores: Record<PlayerColor, number>
): PlayerColor | null {
  if (scores.blue === scores.orange) return null;

  return scores.blue > scores.orange ? 'blue' : 'orange';
}

/**
 * Returns the number of columns.
 *
 * @param size - The total number of cards in the board.
 * @returns The number of board columns.
 */
export function getColumns(size: number): number {
  return size === SMALL_BOARD_SIZE
    ? SMALL_BOARD_COLUMNS
    : LARGE_BOARD_COLUMNS;
}
