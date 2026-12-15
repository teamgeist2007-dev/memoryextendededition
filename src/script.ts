import '../scss/main.scss';
import { THEMES, PLAYERS, BOARD_SIZES } from './themes';
import type { GameSettings, GameState } from './interfaces';
import { getDrawTemplate, getGameOverTemplate, getHomeTemplate, getPreviewTemplate, getSettingsTemplate, getSummaryTemplate, getWinnerTemplate } from './templates';
import { getWinner, startGame } from './game';
import { connectBonusSettings, readBonusSettings } from './bonus/settings';
import { renderHighscores } from './bonus/highscores-screen';
import { saveHighscore } from './bonus/highscores';

// ========================================
// Grundwerte
// ========================================

const GAME_OVER_DURATION = 1500;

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
// Startseite
// ========================================

/**
 * Zeigt die Startseite und verbindet den Play-Button.
 */
function renderHome(): void {
  if (!APP) return;
  APP.innerHTML = getHomeTemplate();
  const playButton = document.getElementById('play-btn');
  if (playButton instanceof HTMLButtonElement) playButton.addEventListener('click', renderSettings);
  connectHighscoresButton();
}

// ========================================
// Settings-Seite
// ========================================

/**
 * Zeigt die Settings-Seite und verbindet das Formular.
 */
function renderSettings(): void {
  if (!APP) return;
  APP.innerHTML = getSettingsTemplate(SETTINGS);
  const form = document.getElementById('settings-form');
  if (form instanceof HTMLFormElement) form.addEventListener('change', handleSettingsChange);
  connectStartButton();
  connectBonusSettings(SETTINGS);
}

/**
 * Speichert die geänderte Option und aktualisiert Vorschau und Leiste.
 */
function handleSettingsChange(event: Event): void {
  const input = event.target;
  if (!(input instanceof HTMLInputElement) || !['theme', 'player', 'boardSize'].includes(input.name)) return;
  saveSetting(input.name, input.value);
  if (input.name === 'theme') updatePreview();
  updateSummary();
}

/**
 * Schreibt einen Wert in das Settings-Objekt.
 */
function saveSetting(name: string, value: string): void {
  const theme = THEMES.find((theme) => theme.name === value);
  const player = PLAYERS.find((player) => player.value === value);
  const size = BOARD_SIZES.find((size) => size === Number(value));
  if (name === 'theme' && theme) SETTINGS.theme = theme.name;
  if (name === 'player' && player) SETTINGS.player = player.value;
  if (name === 'boardSize' && size !== undefined) SETTINGS.boardSize = size;
}

/**
 * Zeichnet die Theme-Vorschau neu.
 */
function updatePreview(): void {
  const wrapper = document.getElementById('preview-wrapper');
  if (wrapper) wrapper.innerHTML = getPreviewTemplate(SETTINGS);
}

/**
 * Zeichnet die Leiste neu und verbindet den Start-Button wieder.
 */
function updateSummary(): void {
  const summary = document.getElementById('summary');
  if (!summary) return;
  summary.innerHTML = getSummaryTemplate(SETTINGS);
  connectStartButton();
}

/**
 * Verbindet den Start-Button mit dem Spielstart.
 */
function connectStartButton(): void {
  const startButton = document.getElementById('start-btn');
  if (startButton instanceof HTMLButtonElement) startButton.addEventListener('click', renderGame);
}

// ========================================
// Spiel und Ergebnis
// ========================================

/**
 * Startet ein neues Spiel mit den gewählten Einstellungen.
 */
function renderGame(): void {
  if (!APP) return;
  if (!readBonusSettings(SETTINGS)) return;
  startGame(APP, SETTINGS, renderHome, renderGameOver);
}

/**
 * Zeigt den Endstand und danach das Ergebnis.
 */
function renderGameOver(state: GameState): void {
  if (!APP) return;
  saveHighscore(state);
  APP.innerHTML = getGameOverTemplate(state);
  setTimeout(() => renderResult(state), GAME_OVER_DURATION);
}

/**
 * Zeigt die Gewinner- oder Unentschieden-Seite.
 */
function renderResult(state: GameState): void {
  if (!APP) return;
  const winner = getWinner(state.scores);
  APP.innerHTML = winner ? getWinnerTemplate(state.theme, winner, state.names[winner]) : getDrawTemplate(state.theme);
  const homeButton = document.getElementById('home-btn');
  if (homeButton instanceof HTMLButtonElement) homeButton.addEventListener('click', renderHome);
  connectHighscoresButton(state);
}

/** Opens the separate highscore screen. */
function connectHighscoresButton(state?: GameState): void {
  document.getElementById('highscores-btn')?.addEventListener('click', () => {
    if (APP) renderHighscores(APP, renderHome, state);
  });
}

renderHome();
