// Suit combos: two or more of a suit on your board switches its bonus on.
import { CARD_BY_ID } from './cardCatalog.js';
import { SUIT_IDS } from './suits.js';

export function suitCounts(side) {
  const counts = Object.fromEntries(SUIT_IDS.map((s) => [s, 0]));
  for (const slot of side.board) {
    if (slot) counts[CARD_BY_ID[slot.cardId].suit] += 1;
  }
  return counts;
}

export function activeCombos(side) {
  const counts = suitCounts(side);
  return SUIT_IDS.filter((s) => counts[s] >= 2);
}

export function effectivePower(side, inst) {
  const card = CARD_BY_ID[inst.cardId];
  let power = card.power + inst.buff;
  if (card.suit === 'ember' && suitCounts(side).ember >= 2) power += 1;
  return power;
}

export function effectiveHealth(side, inst) {
  const card = CARD_BY_ID[inst.cardId];
  let health = card.health;
  if (card.suit === 'tide' && suitCounts(side).tide >= 2) health += 2;
  return health - inst.damage;
}

export function effectiveCost(side, inst) {
  const card = CARD_BY_ID[inst.cardId];
  let cost = card.cost;
  if (card.suit === 'star' && suitCounts(side).star >= 2) cost -= 1;
  return Math.max(0, cost);
}

export function reflects(side, inst) {
  const card = CARD_BY_ID[inst.cardId];
  if (card.keyword === 'thorns') return 1;
  if (card.suit === 'thorn' && suitCounts(side).thorn >= 2) return 1;
  return 0;
}
