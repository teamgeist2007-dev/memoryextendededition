import type { GameSettings } from '../interfaces';
import type { Difficulty } from '../types';

export function getBonusSettingsTemplate(): string {
  return `<fieldset class="bonus-settings">
    <legend>Game mode &amp; names</legend>
    <label for="game-mode">Game mode</label>
    <select id="game-mode"><option value="human">Player vs. Player</option>
      <option value="computer">Player vs. Computer</option></select>
    <div id="difficulty-group" class="bonus-fields" hidden>
      <label for="difficulty">Difficulty</label>
      <select id="difficulty"><option value="easy">Easy</option>
        <option value="medium">Medium</option><option value="hard">Hard</option></select>
    </div>
    <label for="blue-name" id="blue-label">Blue player</label>
    <input id="blue-name" maxlength="24" placeholder="Blue Player" autocomplete="off">
    <label for="orange-name" id="orange-label">Orange player</label>
    <input id="orange-name" maxlength="24" placeholder="Orange Player" autocomplete="off">
  </fieldset>`;
}

function input(id: string): HTMLInputElement {
  return document.getElementById(id) as HTMLInputElement;
}
function select(id: string): HTMLSelectElement {
  return document.getElementById(id) as HTMLSelectElement;
}

function updateFields(settings: GameSettings): void {
  const computer = select('game-mode').value === 'computer';
  const player = settings.player ?? 'blue';
  const group = document.getElementById('difficulty-group');
  if (group) group.hidden = !computer;
  input('blue-name').disabled = computer && player === 'orange';
  input('orange-name').disabled = computer && player === 'blue';
  input('blue-name').placeholder = input('blue-name').disabled ? 'Computer' : 'Blue Player';
  input('orange-name').placeholder = input('orange-name').disabled ? 'Computer' : 'Orange Player';
}

export function connectBonusSettings(settings: GameSettings): void {
  select('game-mode').value = settings.mode;
  select('difficulty').value = settings.difficulty;
  input('blue-name').value = settings.names.blue === 'Computer' ? '' : settings.names.blue;
  input('orange-name').value = settings.names.orange === 'Computer' ? '' : settings.names.orange;
  document.getElementById('settings-form')?.addEventListener('change', () => updateFields(settings));
  document.getElementById('settings-form')?.addEventListener('submit', (event) => event.preventDefault());
  updateFields(settings);
}

export function readBonusSettings(settings: GameSettings): boolean {
  settings.mode = select('game-mode').value === 'computer' ? 'computer' : 'human';
  settings.difficulty = select('difficulty').value as Difficulty;
  const blue = input('blue-name');
  const orange = input('orange-name');
  settings.names = {
    blue: blue.disabled ? 'Computer' : blue.value.trim() || 'Blue Player',
    orange: orange.disabled ? 'Computer' : orange.value.trim() || 'Orange Player'
  };
  return Boolean(settings.theme && settings.player && settings.boardSize);
}
