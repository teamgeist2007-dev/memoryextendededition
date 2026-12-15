import type { ThemeName } from '../types';
import type { GameSettings } from '../interfaces';
import { BOARD_SIZES, PLAYERS, THEMES, getTheme } from '../themes';
import { PALETTE_ICON, PAWN_ICON, CARDS_ICON, CODE_ICON, EXIT_ICON, PLAY_ICON } from './icons';
import { getPlayerIcon } from './board';
import { getBonusSettingsTemplate } from '../bonus/settings';

/**
 * Builds a radio option for a group.
 *
 * @param group - The name shared by the radio inputs.
 * @param value - The value submitted by the radio option.
 * @param label - The visible text of the option.
 * @param checked - Whether this radio option is selected.
 * @returns The generated HTML markup.
 */
function getOptionTemplate(group: string, value: string, label: string, checked: boolean): string {
  return `
    <label class="option">
      <input class="option__input" type="radio" name="${group}" value="${value}" ${checked ? 'checked' : ''} />
      <span class="option__label">${label}</span>
      <span class="option__arrow" aria-hidden="true"></span>
    </label>`;
}

/**
 * Builds a group with heading and options.
 *
 * @param icon - The SVG markup for the group icon.
 * @param modifier - The CSS modifier for the group icon.
 * @param title - The visible heading for the group.
 * @param options - The HTML markup for the group options.
 * @returns The generated HTML markup.
 */
function getGroupTemplate(icon: string, modifier: string, title: string, options: string): string {
  return `
    <fieldset class="settings-group">
      <legend class="settings-group__title">
        <span class="settings-group__icon settings-group__icon--${modifier}">${icon}</span>${title}
      </legend>
      <div class="settings-group__options">${options}</div>
    </fieldset>`;
}

/**
 * Builds the theme, player and board groups.
 *
 * @param settings - The selected game settings.
 * @returns The generated HTML markup.
 */
function getGroupsTemplate(settings: GameSettings): string {
  const themes = THEMES.map((t) => getOptionTemplate('theme', t.name, t.label, settings.theme === t.name)).join('');
  const players = PLAYERS.map((p) => getOptionTemplate('player', p.value, p.label, settings.player === p.value)).join('');
  const sizes = BOARD_SIZES.map((s) => getOptionTemplate('boardSize', String(s), `${s} cards`, settings.boardSize === s)).join('');
  return getGroupTemplate(PALETTE_ICON, 'theme', 'Game themes', themes)
    + getGroupTemplate(PAWN_ICON, 'player', 'Choose player', players)
    + getGroupTemplate(CARDS_ICON, 'board', 'Board size', sizes);
}

/**
 * Builds the preview header to match the game.
 *
 * @param theme - The theme used to render the screen or card.
 * @returns The generated HTML markup.
 */
function getPreviewHeaderTemplate(theme: ThemeName): string {
  const isCodeVibes = theme === 'code-vibes';
  const icon = getPlayerIcon(theme);
  return `
    <div class="preview__header" aria-hidden="true">
      <span class="preview__score ${isCodeVibes ? 'preview__score--reverse' : ''}">
        <span class="preview__score-orange">${icon}${isCodeVibes ? 'Orange 6' : '6'}</span>
        <span class="preview__score-blue">${icon}${isCodeVibes ? 'Blue 0' : '2'}</span>
      </span>
      <span>Current player: <span class="preview__current-icon">${icon}</span></span>
      <span class="preview__exit">${EXIT_ICON}Exit game</span>
    </div>`;
}

/**
 * Builds the theme preview with a mini header and two cards.
 *
 * @param settings - The selected game settings.
 * @returns The generated HTML markup.
 */
export function getPreviewTemplate(settings: GameSettings): string {
  const theme = getTheme(settings.theme ?? 'code-vibes');
  return `
    <div class="preview theme-${theme.name}">
      ${getPreviewHeaderTemplate(theme.name)}
      <div class="preview__card preview__card--back">${CODE_ICON}</div>
      <div class="preview__card preview__card--front"><img src="${theme.motifs[theme.previewIndex]}" alt="Card motif of the ${theme.label}" /></div>
    </div>`;
}

/**
 * Builds the selection summary and Start button.
 *
 * @param settings - The selected game settings.
 * @returns The generated HTML markup.
 */
export function getSummaryTemplate(settings: GameSettings): string {
  const theme = settings.theme ? getTheme(settings.theme).label.replace(' theme', '') : 'Game theme';
  const player = settings.player ? `${PLAYERS.find((p) => p.value === settings.player)?.label} Player` : 'Player';
  const board = settings.boardSize ? `Board-${settings.boardSize} Cards` : 'Board size';
  const isReady = settings.theme && settings.player && settings.boardSize;
  return `
    <span class="summary__item ${settings.theme ? 'summary__item--set' : ''}">${theme}</span>
    <span class="summary__item ${settings.player ? 'summary__item--set' : ''}">${player}</span>
    <span class="summary__item ${settings.boardSize ? 'summary__item--set' : ''}">${board}</span>
    <button class="btn btn--start" id="start-btn" type="button" ${isReady ? '' : 'disabled'}>
      ${PLAY_ICON} Start
    </button>`;
}

/**
 * Builds the settings screen HTML.
 *
 * @param settings - The selected game settings.
 * @returns The generated HTML markup.
 */
export function getSettingsTemplate(settings: GameSettings): string {
  return `
    <section class="settings">
      <h1 class="settings__headline">Settings</h1>
      <div class="settings__content">
        <form class="settings__form" id="settings-form">${getGroupsTemplate(settings)}${getBonusSettingsTemplate()}</form>
        <div class="settings__side">
          <div class="settings__preview" id="preview-wrapper">${getPreviewTemplate(settings)}</div>
          <div class="summary" id="summary">${getSummaryTemplate(settings)}</div>
        </div>
      </div>
    </section>`;
}
