import type { GameState } from '../interfaces';
import type { BoardSize, Difficulty, GameMode, ThemeName } from '../types';

const STORAGE_KEY = 'memory-bonus-highscores-v1';
const MAX_RESULTS = 5;
export interface Highscore {
  name: string;
  boardSize: BoardSize;
  theme: ThemeName;
  mode: GameMode;
  difficulty: Difficulty;
  moves: number;
  seconds: number;
}

/**
 * Validates a parsed highscore entry.
 *
 * @param value - The parsed storage value to validate.
 * @returns Whether the value is a valid highscore entry.
 */
function isHighscore(value: unknown): value is Highscore {
  if (!value || typeof value !== 'object') return false;
  const row = value as Highscore;
  return typeof row.name === 'string' && [16, 24, 36].includes(row.boardSize)
    && ['code-vibes', 'gaming', 'da-projects', 'foods'].includes(row.theme)
    && ['human', 'computer'].includes(row.mode) && ['easy', 'medium', 'hard'].includes(row.difficulty)
    && Number.isInteger(row.moves) && row.moves > 0 && Number.isInteger(row.seconds) && row.seconds >= 0;
}

/**
 * Reads and validates saved highscore entries.
 *
 * @returns The validated entries, or an empty array if storage cannot be read.
 */
export function loadHighscores(): Highscore[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(data) ? data.filter(isHighscore) : [];
  } catch { return []; }
}

/**
 * Builds the ranking category for an entry.
 *
 * @param row - The highscore entry to categorize.
 * @returns The category key including board size, mode and difficulty where applicable.
 */
export function category(row: Highscore): string {
  return `${row.boardSize}-${row.mode}-${row.mode === 'computer' ? row.difficulty : 'all'}`;
}

/**
 * Returns the five best entries by moves and then time.
 *
 * @param rows - The highscore entries to sort.
 * @returns Up to five entries in ranking order.
 */
export function rank(rows: Highscore[]): Highscore[] {
  return [...rows].sort((a, b) => a.moves - b.moves || a.seconds - b.seconds).slice(0, MAX_RESULTS);
}

/**
 * Saves the completed game in its highscore category.
 *
 * @param state - The current game state.
 */
export function saveHighscore(state: GameState): void {
  const entry: Highscore = {
    name: `${state.names.blue} & ${state.names.orange}`, boardSize: state.boardSize,
    theme: state.theme.name, mode: state.mode, difficulty: state.difficulty,
    moves: state.moves, seconds: state.elapsedSeconds
  };
  const rows = loadHighscores();
  const key = category(entry);
  const best = rank([...rows.filter((row) => category(row) === key), entry]);
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...rows.filter((row) => category(row) !== key), ...best])); }
  catch { /* The game remains playable if browser storage is unavailable. */ }
}
