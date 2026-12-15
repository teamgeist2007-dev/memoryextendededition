import type { Card, GameState } from '../interfaces';
import { getCurrentPlayerTemplate, getScoreTemplate } from '../templates';

/**
 * Connects an existing button to a callback.
 *
 * @param id - The ID of the button to connect.
 * @param handler - The callback for the button click.
 */
export function connectButton(id: string, handler: () => void): void {
  const button = document.getElementById(id);

  if (button instanceof HTMLButtonElement) {
    button.addEventListener('click', handler);
  }
}

/**
 * Retrieves the card button.
 *
 * @param card - The card being processed.
 * @returns The matching card button, or null if not found.
 */
export function getCardButton(card: Card): HTMLButtonElement | null {
  const button = document.querySelector(
    `.card[data-id="${card.id}"]`
  );

  return button instanceof HTMLButtonElement ? button : null;
}

/** Opens the popup. */
export function openPopup(): void {
  const popup = document.getElementById('popup');
  const backButton = document.getElementById('popup-back-btn');

  if (popup instanceof HTMLDialogElement) {
    popup.showModal();
    backButton?.focus();
  }
}

/** Closes the popup. */
export function closePopup(): void {
  const popup = document.getElementById('popup');

  if (popup instanceof HTMLDialogElement) {
    popup.close();
  }
}

/**
 * Closes the popup when its backdrop is clicked.
 *
 * @param event - The event triggered by the user.
 */
function handleOverlayClick(event: Event): void {
  if (event.target === event.currentTarget) {
    closePopup();
  }
}

/** Connects the popup click event. */
export function connectPopupEvent(): void {
  const popup = document.getElementById('popup');

  if (popup instanceof HTMLDialogElement) {
    popup.addEventListener('click', handleOverlayClick);
  }
}

/**
 * Updates the score and current player.
 *
 * @param state - The current game state.
 */
export function updateHeader(state: GameState): void {
  const scoreWrapper = document.getElementById('score-wrapper');
  const currentWrapper = document.getElementById('current-wrapper');

  if (scoreWrapper) {
    scoreWrapper.innerHTML = getScoreTemplate(state);
  }

  if (currentWrapper) {
    currentWrapper.innerHTML = getCurrentPlayerTemplate(state);
  }
}
