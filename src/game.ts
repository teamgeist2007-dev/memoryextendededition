import type { Card, GameSettings, GameState } from './interfaces';
import { getGameTemplate } from './templates';
import { createGameState, getColumns, isGameOver } from './game/cards';
import { connectButton, connectPopupEvent, openPopup, closePopup, updateHeader, getCardButton } from './game/dom';
import { flipCard, markMatched, resetOpenCards, handleNoPair } from './game/logic';
import { chooseComputerCard, forgetPair, rememberCard, resetMemory } from './bonus/computer';
import { startClock, stopClock, updateStats } from './bonus/clock';

export { getWinner } from './game/cards';
const FLIP_BACK_DELAY = 1000;
const GAME_OVER_DELAY = 800;
const COMPUTER_DELAY = 650;
const CARDS_PER_TURN = 2;
let state: GameState;
let onExit: () => void;
let onFinish: (state: GameState) => void;
let flipBackTimer: ReturnType<typeof setTimeout> | undefined;
let gameOverTimer: ReturnType<typeof setTimeout> | undefined;
let computerTimer: ReturnType<typeof setTimeout> | undefined;

/**
 * Starts a new game with a fresh clock and computer memory.
 *
 * @param app - The application container.
 * @param settings - The selected game settings.
 * @param exitHandler - Callback invoked when the player leaves the game.
 * @param finishHandler - Callback receiving the completed game state.
 */
export function startGame(app: HTMLElement, settings: GameSettings,
  exitHandler: () => void, finishHandler: (state: GameState) => void): void {
  clearGameTimers();
  resetMemory();
  state = createGameState(settings);
  onExit = exitHandler;
  onFinish = finishHandler;
  app.innerHTML = getGameTemplate(state, getColumns(state.cards.length));
  connectGameEvents();
  startClock(state);
}

/** Connects the game controls and board events. */
function connectGameEvents(): void {
  document.getElementById('board')?.addEventListener('click', handleBoardClick);
  connectButton('exit-btn', openPopup);
  connectButton('popup-back-btn', closePopup);
  connectButton('popup-quit-btn', exitGame);
  connectPopupEvent();
  document.getElementById('popup')?.addEventListener('close', scheduleComputer);
}

/**
 * Checks whether the computer is the current player.
 *
 * @returns Whether the current player is the computer.
 */
function isComputerTurn(): boolean {
  return state.currentPlayer === state.computerPlayer;
}

/**
 * Handles a human click on an available card.
 *
 * @param event - The event triggered by the user.
 */
function handleBoardClick(event: Event): void {
  if (!(event.target instanceof Element) || isComputerTurn()) return;
  const button = event.target.closest('.card');
  if (!(button instanceof HTMLButtonElement)) return;
  const card = state.cards[Number(button.dataset.id)];
  if (card) playCard(card, button);
}

/**
 * Human and computer use exactly the same card and scoring logic.
 *
 * @param card - The card being processed.
 * @param button - The button representing the card.
 */
function playCard(card: Card, button: HTMLButtonElement): void {
  if (state.isLocked || card.isFlipped || card.isMatched) return;
  flipCard(state, card, button);
  if (state.computerPlayer) rememberCard(card, state.difficulty);
  if (state.openCards.length === CARDS_PER_TURN) checkOpenCards();
}

/** Counts the attempt and compares the two revealed cards. */
function checkOpenCards(): void {
  const [first, second] = state.openCards;
  if (!first || !second) return;
  state.isLocked = true;
  state.moves++;
  updateStats(state);
  if (first.pairId === second.pairId) handlePair(first, second);
  else flipBackTimer = setTimeout(resolveMismatch, FLIP_BACK_DELAY);
}

/** Turns mismatched cards back and schedules the next computer move. */
function resolveMismatch(): void {
  handleNoPair(state);
  scheduleComputer();
}

/**
 * Marks a matching pair and updates the score.
 *
 * @param first - The first matching card.
 * @param second - The second matching card.
 */
function handlePair(first: Card, second: Card): void {
  [first, second].forEach(markMatched);
  forgetPair(first, second);
  state.scores[state.currentPlayer]++;
  resetOpenCards(state);
  updateHeader(state);
  if (isGameOver(state.cards)) {
    state.isLocked = true;
    stopClock(state);
    gameOverTimer = setTimeout(finishGame, GAME_OVER_DELAY);
  } else scheduleComputer();
}

/** Schedules a computer move when the game is ready. */
function scheduleComputer(): void {
  if (!isComputerTurn() || state.isLocked || computerTimer !== undefined) return;
  if (document.querySelector('#popup[open]')) return;
  computerTimer = setTimeout(playComputerCard, COMPUTER_DELAY);
}

/** Reveals the next card selected by the computer. */
function playComputerCard(): void {
  computerTimer = undefined;
  if (!isComputerTurn() || state.isLocked || document.querySelector('#popup[open]')) return;
  const card = chooseComputerCard(state);
  const button = card ? getCardButton(card) : null;
  if (card && button) playCard(card, button);
  scheduleComputer();
}

/** Cancels all pending game timers. */
function clearGameTimers(): void {
  clearTimeout(flipBackTimer);
  clearTimeout(gameOverTimer);
  clearTimeout(computerTimer);
  flipBackTimer = undefined;
  gameOverTimer = undefined;
  computerTimer = undefined;
  stopClock();
}

/** Cancels the current game and returns to the home screen. */
function exitGame(): void {
  clearGameTimers();
  state.isLocked = true;
  onExit();
}

/** Cancels game timers and passes the final state to the result handler. */
function finishGame(): void {
  clearGameTimers();
  onFinish(state);
}
