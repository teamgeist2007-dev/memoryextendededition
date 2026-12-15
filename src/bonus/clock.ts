import type { GameState } from '../interfaces';
import { getStatsTemplate } from '../templates/board';

let startedAt = 0;
let interval: ReturnType<typeof setInterval> | undefined;

export function updateStats(state: GameState): void {
  const stats = document.getElementById('game-stats');
  if (stats) stats.innerHTML = getStatsTemplate(state);
}

function tick(state: GameState): void {
  state.elapsedSeconds = Math.floor((Date.now() - startedAt) / 1000);
  updateStats(state);
}

export function startClock(state: GameState): void {
  stopClock();
  startedAt = Date.now();
  interval = setInterval(() => tick(state), 1000);
}

export function stopClock(state?: GameState): void {
  if (interval !== undefined && state) tick(state);
  clearInterval(interval);
  interval = undefined;
}
