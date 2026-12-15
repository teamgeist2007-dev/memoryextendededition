import type { Card, GameState } from '../interfaces';
import { getOtherPlayer } from './cards';
import { getCardButton, updateHeader } from './dom';

/**
 * Flips a card face up.
 *
 * @param state - The current game state.
 * @param card - The card being processed.
 * @param button - The button representing the card.
 */
export function flipCard(state: GameState, card: Card, button: HTMLButtonElement): void {
  card.isFlipped = true;
  button.classList.add('card--flipped');
  state.openCards.push(card);
}

/**
 * Marks a card as matched.
 *
 * @param card - The card being processed.
 */
export function markMatched(card: Card): void {
  card.isMatched = true;

  const button = getCardButton(card);

  if (button) {
    button.classList.add('card--matched');
  }
}

/**
 * Flips a single card face down.
 *
 * @param card - The card being processed.
 */
export function flipCardBack(card: Card): void {
  card.isFlipped = false;

  const button = getCardButton(card);

  if (button) {
    button.classList.remove('card--flipped');
  }
}

/**
 * Clears the open cards and unlocks the board.
 *
 * @param state - The current game state.
 */
export function resetOpenCards(state: GameState): void {
  state.openCards = [];
  state.isLocked = false;
}

/**
 * Turns mismatched cards face down and switches players.
 *
 * @param state - The current game state.
 */
export function handleNoPair(state: GameState): void {
  state.openCards.forEach(flipCardBack);
  resetOpenCards(state);
  state.currentPlayer = getOtherPlayer(state.currentPlayer);
  updateHeader(state);
}
