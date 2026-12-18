// After a win: draft one of three cards into the run deck.
import { CATALOG } from './cardCatalog.js';
import { shuffle } from './rng.js';

export function draftChoices(run, rng) {
  const owned = new Set(run.deckIds);
  const fresh = CATALOG.filter((c) => !owned.has(c.id) && c.cost >= 2);
  const pool = fresh.length >= 3 ? fresh : CATALOG.filter((c) => c.cost >= 2);
  return shuffle(pool, rng).slice(0, 3);
}

export function failureReport(duel) {
  const s = duel.stats;
  let tip = 'Trade earlier: a card that dies killing theirs is never wasted.';
  if (s.taken > s.dealt * 1.6) tip = 'You leaked face damage — fill lanes opposite their biggest power first.';
  else if (s.combos === 0) tip = 'No suit combo fired. Draft toward one suit and play pairs together.';
  else if (duel.turn <= 5) tip = 'The duel ended fast — Guard and Mend cards buy the turns you need.';
  else if (duel.player.hand.length >= 5) tip = 'Cards rotted in hand. Spend ember every turn, even on a small body.';
  return {
    turns: duel.turn, dealt: s.dealt, taken: s.taken,
    played: s.played, combos: s.combos, biggestHit: s.biggestHit, tip,
  };
}
