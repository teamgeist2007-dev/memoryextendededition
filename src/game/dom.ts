import type { Card, GameState } from '../interfaces';
import { getCurrentPlayerTemplate, getScoreTemplate } from '../templates';

/**
 * Verbindet einen vorhandenen Button mit einer Funktion.
 */
export function connectButton(id: string, handler: () => void): void {
  const button = document.getElementById(id);

  if (button instanceof HTMLButtonElement) {
    button.addEventListener('click', handler);
  }
}

/**
 * Holt den Button einer Karte.
 */
export function getCardButton(card: Card): HTMLButtonElement | null {
  const button = document.querySelector(
    `.card[data-id="${card.id}"]`
  );

  return button instanceof HTMLButtonElement ? button : null;
}

/**
 * Öffnet das Popup.
 */
export function openPopup(): void {
  const popup = document.getElementById('popup');
  const backButton = document.getElementById('popup-back-btn');

  if (popup instanceof HTMLDialogElement) {
    popup.showModal();
    backButton?.focus();
  }
}

/**
 * Schließt das Popup.
 */
export function closePopup(): void {
  const popup = document.getElementById('popup');

  if (popup instanceof HTMLDialogElement) {
    popup.close();
  }
}

/**
 * Schließt das Popup bei Klick auf den Hintergrund.
 */
function handleOverlayClick(event: Event): void {
  if (event.target === event.currentTarget) {
    closePopup();
  }
}

/**
 * Verbindet das Popup mit dem Klick-Event.
 */
export function connectPopupEvent(): void {
  const popup = document.getElementById('popup');

  if (popup instanceof HTMLDialogElement) {
    popup.addEventListener('click', handleOverlayClick);
  }
}

/**
 * Aktualisiert den Punktestand und den aktuellen Spieler.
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
