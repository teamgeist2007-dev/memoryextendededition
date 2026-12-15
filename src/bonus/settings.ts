import type { GameSettings } from '../interfaces';
import type { Difficulty, GameMode, PlayerColor } from '../types';

/**
 * Builds the bonus settings controls.
 *
 * @returns The generated HTML markup.
 */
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

/**
 * Retrieves a name input by its ID.
 *
 * @param id - The ID of the DOM element to retrieve.
 * @returns The name input element.
 */
function input(id: string): HTMLInputElement {
  return document.getElementById(id) as HTMLInputElement;
}
/**
 * Retrieves a select element by its ID.
 *
 * @param id - The ID of the DOM element to retrieve.
 * @returns The select element.
 */
function select(id: string): HTMLSelectElement {
  return document.getElementById(id) as HTMLSelectElement;
}

interface NameDraft {
  mode: GameMode;
  player: PlayerColor;
  humanNames: Record<PlayerColor, string>;
  computerName: string;
}

/**
 * Reads the currently selected game mode.
 *
 * @returns The selected game mode.
 */
function getMode(): GameMode {
  return select('game-mode').value === 'computer' ? 'computer' : 'human';
}

/**
 * Creates the editable player-name state.
 *
 * @param settings - The saved settings used to initialize the editable name fields.
 * @returns The editable name draft.
 */
function createDraft(settings: GameSettings): NameDraft {
  const player = settings.player ?? 'blue';
  const humanNames = { ...settings.names };
  if (settings.mode === 'computer') {
    humanNames[player === 'blue' ? 'orange' : 'blue'] = '';
  }
  return { mode: settings.mode, player, humanNames, computerName: humanNames[player] };
}

/**
 * Saves the names currently entered into the draft.
 *
 * @param draft - The temporary state of the name fields and game mode.
 */
function saveDraft(draft: NameDraft): void {
  if (draft.mode === 'computer') {
    draft.computerName = input(`${draft.player}-name`).value;
  } else {
    draft.humanNames = { blue: input('blue-name').value, orange: input('orange-name').value };
  }
}

/**
 * Updates the displayed name and disabled state for one color.
 *
 * @param color - The player color whose input field is updated.
 * @param draft - The draft containing the current mode, selected color and names.
 */
function updateNameField(color: PlayerColor, draft: NameDraft): void {
  const field = input(`${color}-name`);
  const computer = draft.mode === 'computer' && draft.player !== color;
  field.disabled = computer;
  field.placeholder = color === 'blue' ? 'Blue Player' : 'Orange Player';
  field.value = computer ? 'Computer' : draft.mode === 'computer' ? draft.computerName : draft.humanNames[color];
}

/**
 * Updates the difficulty and name controls.
 *
 * @param draft - The temporary state of the name fields and game mode.
 */
function updateFields(draft: NameDraft): void {
  const group = document.getElementById('difficulty-group');
  if (group) group.hidden = draft.mode !== 'computer';
  updateNameField('blue', draft);
  updateNameField('orange', draft);
}

/**
 * Synchronizes the editable names with the selected mode and player color.
 *
 * @param settings - The selected game settings.
 * @param draft - The temporary state of the name fields and game mode.
 */
function syncDraft(settings: GameSettings, draft: NameDraft): void {
  const mode = getMode();
  const player = settings.player ?? 'blue';
  if (mode === draft.mode && player === draft.player) return;
  saveDraft(draft);
  if (mode === 'computer' && draft.mode === 'human') draft.computerName = draft.humanNames[player];
  draft.mode = mode;
  draft.player = player;
  updateFields(draft);
}

/**
 * Initializes and connects the bonus settings controls.
 *
 * @param settings - The selected game settings.
 */
export function connectBonusSettings(settings: GameSettings): void {
  select('game-mode').value = settings.mode;
  select('difficulty').value = settings.difficulty;
  const draft = createDraft(settings);
  updateFields(draft);
  const form = document.getElementById('settings-form');
  form?.addEventListener('change', () => syncDraft(settings, draft));
  form?.addEventListener('submit', (event) => event.preventDefault());
}

/**
 * Reads the bonus settings and checks whether the game can start.
 *
 * @param settings - The selected game settings.
 * @returns Whether all required settings have been selected.
 */
export function readBonusSettings(settings: GameSettings): boolean {
  settings.mode = select('game-mode').value === 'computer' ? 'computer' : 'human';
  settings.difficulty = select('difficulty').value as Difficulty;
  const blue = input('blue-name');
  const orange = input('orange-name');
  settings.names = {
    blue: settings.mode === 'computer' && settings.player === 'orange' ? 'Computer' : blue.value.trim() || 'Blue Player',
    orange: settings.mode === 'computer' && settings.player !== 'orange' ? 'Computer' : orange.value.trim() || 'Orange Player'
  };
  return Boolean(settings.theme && settings.player && settings.boardSize);
}
