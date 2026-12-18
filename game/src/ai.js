// Opponent brain: scores every legal play so its choices can be read
// and countered — it blocks lethal lanes, races when ahead, and
// prefers completing a suit combo over a slightly bigger body.
import { CARD_BY_ID } from './cardCatalog.js';
import { effectiveCost, effectivePower, suitCounts } from './combo.js';
import { canPlay, playCard } from './rules.js';

function scorePlay(duel, inst, lane, skill) {
  const me = duel.enemy, foe = duel.player;
  const card = CARD_BY_ID[inst.cardId];
  let score = card.power * 2 + card.health + (card.keyword ? 2 : 0);
  const opposite = foe.board[lane];
  if (opposite) {
    const threat = effectivePower(foe, opposite);
    if (card.health > threat) score += 5;            // survives the trade
    if (card.power >= threat) score += 4;            // kills the attacker
    if (threat >= 5) score += 6;                     // block the big one
  } else {
    score += card.power * 1.6;                       // open lane = face damage
    if (card.keyword === 'swift') score += 3;
  }
  if (suitCounts(me)[card.suit] === 1) score += 5;   // completes a combo
  if (card.keyword === 'guard' && foe.board.some(Boolean)) score += 3;
  if (me.life <= 10 && card.keyword === 'mend') score += 6;
  score -= effectiveCost(me, inst) * 0.4;
  return score * (0.55 + skill * 0.45);
}

export function takeAiTurn(duel, rng, hooks) {
  const me = duel.enemy;
  let guard = 0;
  while (guard++ < 8 && !duel.over) {
    let best = null;
    for (const inst of me.hand) {
      for (let lane = 0; lane < me.board.length; lane++) {
        if (!canPlay(duel, me, inst, lane)) continue;
        const s = scorePlay(duel, inst, lane, duel.foe.skill) + rng() * (1 - duel.foe.skill) * 9;
        if (!best || s > best.s) best = { inst, lane, s };
      }
    }
    if (!best) break;
    playCard(duel, me, best.inst, best.lane, hooks);
  }
}
