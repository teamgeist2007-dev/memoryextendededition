import type { Card, GameState } from '../interfaces';
import { getOtherPlayer } from './cards';
import { getCardButton, updateHeader } from './dom';

/**
 * Dreht eine Karte mit dem Bild nach oben.
 */
export function flipCard(state: GameState, card: Card, button: HTMLButtonElement): void {
  card.isFlipped = true;
  button.classList.add('card--flipped');
  state.openCards.push(card);
}

/**
 * Markiert eine Karte als gefunden.
 */
export function markMatched(card: Card): void {
  card.isMatched = true;

  const button = getCardButton(card);

  if (button) {
    button.classList.add('card--matched');
  }
}

/**
 * Dreht eine einzelne Karte zurück.
 */
export function flipCardBack(card: Card): void {
  card.isFlipped = false;

  const button = getCardButton(card);

  if (button) {
    button.classList.remove('card--flipped');
  }
}

/**
 * Leert die offenen Karten und entsperrt das Spielfeld.
 */
export function resetOpenCards(state: GameState): void {
  state.openCards = [];
  state.isLocked = false;
}

/**
 * Dreht falsche Karten zurück und wechselt den Spieler.
 */
export function handleNoPair(state: GameState): void {
  state.openCards.forEach(flipCardBack);
  resetOpenCards(state);
  state.currentPlayer = getOtherPlayer(state.currentPlayer);
  updateHeader(state);
}
