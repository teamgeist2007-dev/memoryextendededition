import '../scss/main.scss';
import { THEMES, PLAYERS, BOARD_SIZES } from './themes';
import type { GameSettings, GameState } from './interfaces';
import { getDrawTemplate, getGameOverTemplate, getHomeTemplate, getPreviewTemplate, getSettingsTemplate, getSummaryTemplate, getWinnerTemplate } from './templates';
import { getWinner, startGame } from './game';
import { connectBonusSettings, readBonusSettings } from './bonus/settings';
import { renderHighscores } from './bonus/highscores-screen';
import { saveHighscore } from './bonus/highscores';

// ========================================
// Base values
// ========================================

const GAME_OVER_DURATION = 1500;

declare global {
  interface Window {
    init: () => void;
  }
}

const APP = document.getElementById('app');

const SETTINGS: GameSettings = {
  theme: null,
  player: null,
  boardSize: null,
  mode: 'human',
  difficulty: 'medium',
  names: { blue: '', orange: '' }
};

// ========================================
// Home screen
// ========================================

/** Displays the home screen and connects the Play button. */
function renderHome(): void {
  if (!APP) return;
  APP.innerHTML = getHomeTemplate();
  const playButton = document.getElementById('play-btn');
  if (playButton instanceof HTMLButtonElement) playButton.addEventListener('click', renderSettings);
  connectHighscoresButton();
}

// ========================================
// Settings screen
// ========================================

/** Displays the settings screen and connects the form. */
function renderSettings(): void {
  if (!APP) return;
  APP.innerHTML = getSettingsTemplate(SETTINGS);
  const form = document.getElementById('settings-form');
  if (form instanceof HTMLFormElement) form.addEventListener('change', handleSettingsChange);
  connectStartButton();
  connectBonusSettings(SETTINGS);
}

/**
 * Saves the changed option and updates the preview and summary.
 *
 * @param event - The event triggered by the user.
 */
function handleSettingsChange(event: Event): void {
  const input = event.target;
  if (!(input instanceof HTMLInputElement) || !['theme', 'player', 'boardSize'].includes(input.name)) return;
  saveSetting(input.name, input.value);
  if (input.name === 'theme') updatePreview();
  updateSummary();
}

/**
 * Writes a value to the settings object.
 *
 * @param name - The radio group name to update.
 * @param value - The selected radio option value.
 */
function saveSetting(name: string, value: string): void {
  const theme = THEMES.find((theme) => theme.name === value);
  const player = PLAYERS.find((player) => player.value === value);
  const size = BOARD_SIZES.find((size) => size === Number(value));
  if (name === 'theme' && theme) SETTINGS.theme = theme.name;
  if (name === 'player' && player) SETTINGS.player = player.value;
  if (name === 'boardSize' && size !== undefined) SETTINGS.boardSize = size;
}

/** Renders the theme preview again. */
function updatePreview(): void {
  const wrapper = document.getElementById('preview-wrapper');
  if (wrapper) wrapper.innerHTML = getPreviewTemplate(SETTINGS);
}

/** Renders the summary again and reconnects the Start button. */
function updateSummary(): void {
  const summary = document.getElementById('summary');
  if (!summary) return;
  summary.innerHTML = getSummaryTemplate(SETTINGS);
  connectStartButton();
}

/** Connects the Start button to the game start. */
function connectStartButton(): void {
  const startButton = document.getElementById('start-btn');
  if (startButton instanceof HTMLButtonElement) startButton.addEventListener('click', renderGame);
}

// ========================================
// Game and results
// ========================================

/** Starts a new game with the selected settings. */
function renderGame(): void {
  if (!APP) return;
  if (!readBonusSettings(SETTINGS)) return;
  startGame(APP, SETTINGS, renderHome, renderGameOver);
}

/**
 * Displays the final score and then the result.
 *
 * @param state - The current game state.
 */
function renderGameOver(state: GameState): void {
  if (!APP) return;
  saveHighscore(state);
  APP.innerHTML = getGameOverTemplate(state);
  setTimeout(() => renderResult(state), GAME_OVER_DURATION);
}

/**
 * Displays the winner or draw screen.
 *
 * @param state - The current game state.
 */
function renderResult(state: GameState): void {
  if (!APP) return;
  const winner = getWinner(state.scores);
  APP.innerHTML = winner ? getWinnerTemplate(state.theme, winner, state.names[winner]) : getDrawTemplate(state.theme);
  const homeButton = document.getElementById('home-btn');
  if (homeButton instanceof HTMLButtonElement) homeButton.addEventListener('click', renderHome);
  connectHighscoresButton(state);
}

/**
 * Opens the separate highscore screen.
 *
 * @param state - The completed game state to pass to the highscore screen, if available.
 */
function connectHighscoresButton(state?: GameState): void {
  document.getElementById('highscores-btn')?.addEventListener('click', () => {
    if (APP) renderHighscores(APP, renderHome, state);
  });
}

/** Initializes the application after the page has loaded. */
function init(): void {
  renderHome();
}

window.init = init;
