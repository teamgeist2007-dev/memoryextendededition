import type { GameSettings } from '../interfaces';
import type { Difficulty, GameMode, PlayerColor } from '../types';

interface NameDraft {
    mode: GameMode;
    player: PlayerColor;
    humanNames: Record<PlayerColor, string>;
    computerName: string;
}

/** Builds the bonus settings controls. */
export function getBonusSettingsTemplate(): string {
    return `<fieldset class="bonus-settings">
        <legend>Game mode &amp; names</legend>
        <label for="game-mode">Game mode</label>
        <select id="game-mode">
            <option value="human">Player vs. Player</option>
            <option value="computer">Player vs. Computer</option>
        </select>
        <div id="difficulty-group" class="bonus-fields" hidden>
            <label for="difficulty">Difficulty</label>
            <select id="difficulty">
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
            </select>
        </div>
        <label for="blue-name" id="blue-label">Blue player</label>
        <input id="blue-name" maxlength="24"
            placeholder="Enter your name" autocomplete="off" required>
        <label for="orange-name" id="orange-label">Orange player</label>
        <input id="orange-name" maxlength="24"
            placeholder="Enter your name" autocomplete="off" required>
    </fieldset>`;
}

/**
 * Retrieves a name input.
 * @param id - The input element ID.
 * @returns The input element.
 */
function input(id: string): HTMLInputElement {
    return document.getElementById(id) as HTMLInputElement;
}

/**
 * Retrieves a select element.
 * @param id - The select element ID.
 * @returns The select element.
 */
function select(id: string): HTMLSelectElement {
    return document.getElementById(id) as HTMLSelectElement;
}

/** Returns the selected game mode. */
function getMode(): GameMode {
    return select('game-mode').value === 'computer'
        ? 'computer' : 'human';
}

/**
 * Creates an empty name draft.
 * @param settings - The current game settings.
 * @returns The initial name draft.
 */
function createDraft(settings: GameSettings): NameDraft {
    return {
        mode: settings.mode,
        player: settings.player ?? 'blue',
        humanNames: { blue: '', orange: '' },
        computerName: ''
    };
}

/**
 * Saves the entered player names.
 * @param draft - The current name draft.
 */
function saveDraft(draft: NameDraft): void {
    if (draft.mode === 'computer') {
        draft.computerName = input(`${draft.player}-name`).value;
    } else {
        draft.humanNames = {
            blue: input('blue-name').value,
            orange: input('orange-name').value
        };
    }
}

/**
 * Updates a player name field.
 * @param color - The player color.
 * @param draft - The current name draft.
 */
function updateNameField(color: PlayerColor, draft: NameDraft): void {
    const field = input(`${color}-name`);
    const computer = draft.mode === 'computer' && draft.player !== color;

    field.disabled = computer;
    field.required = !computer;
    field.placeholder = 'Enter your name';
    field.value = computer ? 'Computer'
        : draft.mode === 'computer'
            ? draft.computerName : draft.humanNames[color];
}

/**
 * Updates the bonus settings fields.
 * @param draft - The current name draft.
 */
function updateFields(draft: NameDraft): void {
    const group = document.getElementById('difficulty-group');
    if (group) group.hidden = draft.mode !== 'computer';
    updateNameField('blue', draft);
    updateNameField('orange', draft);
}

/**
 * Checks whether all required names have been entered.
 * @returns Whether the required names are valid.
 */
function hasValidNames(): boolean {
    const blue = input('blue-name');
    const orange = input('orange-name');

    return [blue, orange].every(
        field => field.disabled || field.value.trim().length > 0
    );
}

/**
 * Updates the availability of the Start button.
 * @param settings - The current game settings.
 */
function updateStartButton(settings: GameSettings): void {
    const button = document.getElementById('start-btn');
    const ready = Boolean(settings.theme && settings.player && settings.boardSize);

    if (button instanceof HTMLButtonElement) {
        button.disabled = !ready || !hasValidNames();
    }
}

/**
 * Synchronizes names with the selected mode and color.
 * @param settings - The current game settings.
 * @param draft - The current name draft.
 */
function syncDraft(settings: GameSettings, draft: NameDraft): void {
    const mode = getMode();
    const player = settings.player ?? 'blue';
    if (mode === draft.mode && player === draft.player) return;

    saveDraft(draft);
    if (mode === 'computer' && draft.mode === 'human') {
        draft.computerName = draft.humanNames[player];
    }

    draft.mode = mode;
    draft.player = player;
    updateFields(draft);
}

/**
 * Connects the bonus settings events.
 * @param settings - The current game settings.
 */
export function connectBonusSettings(settings: GameSettings): void {
    select('game-mode').value = settings.mode;
    select('difficulty').value = settings.difficulty;

    const draft = createDraft(settings);
    updateFields(draft);
    const form = document.getElementById('settings-form');

    form?.addEventListener('change', () => {
        syncDraft(settings, draft);
        updateStartButton(settings);
    });

    form?.addEventListener('input', () => updateStartButton(settings));
    form?.addEventListener('submit', event => event.preventDefault());
    updateStartButton(settings);
}

/**
 * Validates and saves the bonus settings.
 * @param settings - The current game settings.
 * @returns Whether the game can start.
 */
export function readBonusSettings(settings: GameSettings): boolean {
    if (!hasValidNames()) return false;

    settings.mode = getMode();
    settings.difficulty = select('difficulty').value as Difficulty;
    settings.names = {
        blue: input('blue-name').value.trim(),
        orange: input('orange-name').value.trim()
    };

    return Boolean(settings.theme && settings.player && settings.boardSize);
}