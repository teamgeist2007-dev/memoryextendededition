import type { Card, GameState } from '../interfaces';
import type { Difficulty } from '../types';

const MEMORY_CHANCE: Record<Difficulty, number> = { easy: 0.25, medium: 0.65, hard: 1 };
const memory = new Map<number, number>();

export function resetMemory(): void {
  memory.clear();
}

/** Only cards actually revealed can enter the computer's memory. */
export function rememberCard(card: Card, difficulty: Difficulty): void {
  if (Math.random() < MEMORY_CHANCE[difficulty]) memory.set(card.id, card.pairId);
}

export function forgetPair(first: Card, second: Card): void {
  memory.delete(first.id);
  memory.delete(second.id);
}

function randomCard(cards: Card[]): Card | undefined {
  return cards[Math.floor(Math.random() * cards.length)];
}

function knownPair(cards: Card[]): Card | undefined {
  return cards.find((card) => memory.has(card.id) && cards.some((other) =>
    other.id !== card.id && memory.get(other.id) === memory.get(card.id)));
}

/** Chooses from available cards without inspecting hidden motifs. */
export function chooseComputerCard(state: GameState): Card | undefined {
  const available = state.cards.filter((card) => !card.isMatched && !card.isFlipped);
  const first = state.openCards[0];
  if (first) {
    const partner = available.find((card) => memory.get(card.id) === first.pairId);
    return partner ?? randomCard(available);
  }
  return knownPair(available) ?? randomCard(available);
}
