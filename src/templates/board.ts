import type { PlayerColor, ThemeName } from '../types';
import type { Card, GameState, ThemeConfig } from '../interfaces';
import { escapeHtml, formatTime } from '../bonus/format';
import { TAG_ICON, PAWN_ICON, EXIT_ICON, CODE_ICON } from './icons';

/**
 * Returns the player icon for the theme.
 *
 * @param theme - The theme used to render the screen or card.
 * @returns The SVG markup for the player icon.
 */
export function getPlayerIcon(theme: ThemeName): string {
  return theme === 'code-vibes' ? TAG_ICON : PAWN_ICON;
}

/**
 * Builds a score entry.
 *
 * @param theme - The theme used to render the screen or card.
 * @param player - The selected player color.
 * @param points - The number of points to display.
 * @returns The generated HTML markup.
 */
function getScoreEntryTemplate(theme: ThemeName, player: PlayerColor, points: number): string {
  const name = theme === 'code-vibes' ? `${player === 'blue' ? 'Blue' : 'Orange'} ` : '';
  return `
    <span class="score__entry score__entry--${player}">
      <span class="score__icon">${getPlayerIcon(theme)}</span>${name}${points}
    </span>`;
}

/**
 * Builds the score for both players.
 *
 * @param state - The current game state.
 * @returns The generated HTML markup.
 */
export function getScoreTemplate(state: GameState): string {
  const theme = state.theme.name;
  const order: PlayerColor[] = theme === 'code-vibes' ? ['blue', 'orange'] : ['orange', 'blue'];
  const entries = order.map((player) => getScoreEntryTemplate(theme, player, state.scores[player])).join('');
  return `<div class="score" aria-label="Score">${entries}</div>`;
}

/**
 * Builds the current player display.
 *
 * @param state - The current game state.
 * @returns The generated HTML markup.
 */
export function getCurrentPlayerTemplate(state: GameState): string {
  return `
    <p class="current-player">
      Current player:
      <span class="current-player__icon current-player__icon--${state.currentPlayer}" aria-label="${state.currentPlayer}">
        ${getPlayerIcon(state.theme.name)}
      </span>
      <span class="bonus-player">${escapeHtml(state.names[state.currentPlayer])}</span>
    </p>`;
}

/**
 * Builds the header above the board.
 *
 * @param state - The current game state.
 * @returns The generated HTML markup.
 */
function getHeaderTemplate(state: GameState): string {
  return `
    <header class="game-header">
      <div id="score-wrapper">${getScoreTemplate(state)}</div>
      <div id="current-wrapper">${getCurrentPlayerTemplate(state)}</div>
      <button class="btn btn--exit" id="exit-btn" type="button">${EXIT_ICON} Exit game</button>
    </header>`;
}

/**
 * Builds a card with its back and front faces.
 *
 * @param card - The card to render, including its motif and unique ID.
 * @returns The generated HTML markup.
 */
function getCardTemplate(card: Card): string {
  return `
    <button class="card" type="button" data-id="${card.id}" aria-label="Memory card">
      <span class="card__inner">
        <span class="card__face card__back">${CODE_ICON}</span>
        <span class="card__face card__front"><img src="${card.motif}" alt="Memory card motif" /></span>
      </span>
    </button>`;
}

/**
 * Builds the exit game popup.
 *
 * @param theme - The theme configuration containing popup button labels.
 * @returns The generated HTML markup.
 */
function getPopupTemplate(theme: ThemeConfig): string {
  return `
    <dialog class="popup" id="popup" aria-labelledby="popup-title">
      <div class="popup__box">
        <h2 class="popup__title" id="popup-title">Are you sure you want to quit the game?</h2>
        <div class="popup__buttons">
          <button class="popup__btn popup__btn--back" id="popup-back-btn" type="button">${theme.backButtonLabel}</button>
          <button class="popup__btn popup__btn--quit" id="popup-quit-btn" type="button">${theme.quitButtonLabel}</button>
        </div>
      </div>
    </dialog>`;
}

/**
 * Builds the complete game screen.
 *
 * @param state - The current game state.
 * @param columns - The number of columns in the board grid.
 * @returns The generated HTML markup.
 */
export function getGameTemplate(state: GameState, columns: number): string {
  const rows = state.cards.length / columns;
  return `
    <section class="game game--${state.cards.length} screen theme-${state.theme.name}">
      <div class="game__content">
        ${getHeaderTemplate(state)}
        <div class="bonus-stats" id="game-stats">${getStatsTemplate(state)}</div>
        <div class="board board--${state.cards.length}" id="board" style="--cols: ${columns}; --rows: ${rows}">
          ${state.cards.map(getCardTemplate).join('')}
        </div>
      </div>
      ${getPopupTemplate(state.theme)}
    </section>`;
}

/**
 * Shows elapsed time and completed attempts.
 *
 * @param state - The current game state.
 * @returns The generated HTML markup.
 */
export function getStatsTemplate(state: GameState): string {
  return `<span>Moves: ${state.moves}</span><span>Time: ${formatTime(state.elapsedSeconds)}</span>`;
}
