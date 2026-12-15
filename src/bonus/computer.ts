import type { Card, GameState } from '../interfaces';
import type { Difficulty } from '../types';

const MEMORY_CHANCE: Record<Difficulty, number> = { easy: 0.25, medium: 0.65, hard: 1 };
const memory = new Map<number, number>();

/** Clears the computer card memory. */
export function resetMemory(): void {
  memory.clear();
}

/**
 * Only cards actually revealed can enter the computer's memory.
 *
 * @param card - The card that has just been revealed.
 * @param difficulty - The chosen computer difficulty.
 */
export function rememberCard(card: Card, difficulty: Difficulty): void {
  if (Math.random() < MEMORY_CHANCE[difficulty]) memory.set(card.id, card.pairId);
}

/**
 * Removes matched cards from the computer memory.
 *
 * @param first - The first matched card to remove from memory.
 * @param second - The second matched card to remove from memory.
 */
export function forgetPair(first: Card, second: Card): void {
  memory.delete(first.id);
  memory.delete(second.id);
}

/**
 * Chooses a random card from the available cards.
 *
 * @param cards - The cards to examine.
 * @returns A random available card, or undefined if the array is empty.
 */
function randomCard(cards: Card[]): Card | undefined {
  return cards[Math.floor(Math.random() * cards.length)];
}

/**
 * Finds a card that belongs to a remembered pair.
 *
 * @param cards - The cards to examine.
 * @returns A card from a remembered pair, or undefined if none is known.
 */
function knownPair(cards: Card[]): Card | undefined {
  return cards.find((card) => memory.has(card.id) && cards.some((other) =>
    other.id !== card.id && memory.get(other.id) === memory.get(card.id)));
}

/**
 * Chooses from available cards without inspecting hidden motifs.
 *
 * @param state - The game state containing available cards and the currently revealed card.
 * @returns The selected card, or undefined if none is available.
 */
export function chooseComputerCard(state: GameState): Card | undefined {
  const available = state.cards.filter((card) => !card.isMatched && !card.isFlipped);
  const first = state.openCards[0];
  if (first) {
    const partner = available.find((card) => memory.get(card.id) === first.pairId);
    return partner ?? randomCard(available);
  }
  return knownPair(available) ?? randomCard(available);
}
