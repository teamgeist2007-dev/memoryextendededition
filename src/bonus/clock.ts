import type { GameState } from '../interfaces';
import { getStatsTemplate } from '../templates/board';

let startedAt = 0;
let interval: ReturnType<typeof setInterval> | undefined;

/**
 * Updates the visible time and move count.
 *
 * @param state - The current game state.
 */
export function updateStats(state: GameState): void {
  const stats = document.getElementById('game-stats');
  if (stats) stats.innerHTML = getStatsTemplate(state);
}

/**
 * Recalculates the elapsed time and updates the display.
 *
 * @param state - The current game state.
 */
function tick(state: GameState): void {
  state.elapsedSeconds = Math.floor((Date.now() - startedAt) / 1000);
  updateStats(state);
}

/**
 * Starts a fresh clock for the current game.
 *
 * @param state - The current game state.
 */
export function startClock(state: GameState): void {
  stopClock();
  startedAt = Date.now();
  interval = setInterval(() => tick(state), 1000);
}

/**
 * Stops the clock and optionally records the final elapsed time.
 *
 * @param state - The game state to update one last time, if provided.
 */
export function stopClock(state?: GameState): void {
  if (interval !== undefined && state) tick(state);
  clearInterval(interval);
  interval = undefined;
}
