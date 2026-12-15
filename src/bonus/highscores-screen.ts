import type { GameState } from '../interfaces';
import { category, loadHighscores, rank } from './highscores';
import { escapeHtml, formatTime } from './format';

/**
 * Builds the highscore rows for the selected category.
 *
 * @param key - The board-size and mode category to display.
 * @returns The HTML table rows for the selected category.
 */
function getRows(key: string): string {
  const rows = rank(loadHighscores().filter((row) => category(row) === key));
  if (!rows.length) return '<tr><td colspan="4">No completed games yet.</td></tr>';
  return rows.map((row, i) => `<tr><td>${i + 1}</td><td>${escapeHtml(row.name)}</td>
    <td>${row.moves}</td><td>${formatTime(row.seconds)}</td></tr>`).join('');
}

/**
 * Builds the highscore screen.
 *
 * @param state - The completed game state used for the theme, if available.
 * @returns The HTML of the highscore screen.
 */
function getScreen(state?: GameState): string {
  return `<section class="bonus-highscores screen theme-${state?.theme.name ?? 'code-vibes'}">
    <h1>Highscores</h1><p>Top 5 · Fewest moves, then fastest time</p>
    <div class="bonus-filters"><label>Board size <select id="score-size">
      <option>16</option><option>24</option><option>36</option></select></label>
      <label>Game mode <select id="score-mode"><option value="human-all">Player vs. Player</option>
      <option value="computer-easy">Computer · Easy</option><option value="computer-medium">Computer · Medium</option>
      <option value="computer-hard">Computer · Hard</option></select></label></div>
    <div class="bonus-table"><table><thead><tr><th>Rank</th><th>Players</th><th>Moves</th><th>Time</th></tr></thead>
      <tbody id="score-rows"></tbody></table></div>
    <button class="btn btn--exit" id="score-home" type="button">Home</button></section>`;
}

/**
 * Renders the highscore screen and connects its controls.
 *
 * @param app - The application container.
 * @param home - Callback that returns to the home screen.
 * @param state - The completed game state used for initial filter selection, if available.
 */
export function renderHighscores(app: HTMLElement, home: () => void, state?: GameState): void {
  app.innerHTML = getScreen(state);
  const size = document.getElementById('score-size') as HTMLSelectElement;
  const mode = document.getElementById('score-mode') as HTMLSelectElement;
  const rows = document.getElementById('score-rows');
  size.value = String(state?.boardSize ?? 16);
  mode.value = state?.mode === 'computer' ? `computer-${state.difficulty}` : 'human-all';
  const update = (): void => { if (rows) rows.innerHTML = getRows(`${size.value}-${mode.value}`); };
  size.addEventListener('change', update);
  mode.addEventListener('change', update);
  document.getElementById('score-home')?.addEventListener('click', home);
  update();
}
