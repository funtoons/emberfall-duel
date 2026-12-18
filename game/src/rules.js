// Turn rules: start of turn, playing a card, keyword triggers, winning.
import { CARD_BY_ID } from './cardCatalog.js';
import { effectiveCost } from './combo.js';
import { drawCards } from './deckBuilder.js';
import { pushLog } from './state.js';

export function startTurn(duel, side, isPlayer) {
  side.maxMana = Math.min(10, side.maxMana + 1);
  side.mana = side.maxMana;
  drawCards(side, duel.turn === 0 && isPlayer ? 4 : 1, (t, k) => pushLog(duel, t, k));
}

export function canPlay(duel, side, inst, lane) {
  return duel.phase === 'play'
    && side.board[lane] === null
    && effectiveCost(side, inst) <= side.mana;
}

export function playCard(duel, side, inst, lane, hooks) {
  const card = CARD_BY_ID[inst.cardId];
  side.mana -= effectiveCost(side, inst);
  side.hand = side.hand.filter((h) => h.uid !== inst.uid);
  inst.playedTurn = duel.turn;
  side.board[lane] = inst;
  if (side === duel.player) duel.stats.played += 1;
  pushLog(duel, `${side.name} plays ${card.name} (${card.power}/${card.health}) in lane ${lane + 1}.`);
  if (card.keyword === 'mend') {
    side.life = Math.min(side.maxLife, side.life + 2);
    pushLog(duel, `${card.name} mends ${side.name} for 2.`, 'good');
  }
  if (card.keyword === 'surge') {
    drawCards(side, 1, (t, k) => pushLog(duel, t, k));
    pushLog(duel, `${card.name} surges — draw a card.`, 'good');
  }
  if (card.keyword === 'rally') {
    for (const slot of side.board) if (slot && slot.uid !== inst.uid) slot.buff += 1;
    pushLog(duel, `${card.name} rallies the board: +1 power.`, 'combo');
  }
  hooks.onPlay?.(side, inst, lane);
  checkEnd(duel);
}

export function checkEnd(duel) {
  if (duel.over) return duel.over;
  if (duel.enemy.life <= 0 && duel.player.life > 0) duel.over = 'win';
  else if (duel.player.life <= 0) duel.over = 'loss';
  if (duel.over) duel.phase = 'over';
  return duel.over;
}

export function starsFor(duel) {
  if (duel.over !== 'win') return 0;
  if (duel.player.life >= 24) return 3;
  if (duel.player.life >= 14) return 2;
  return 1;
}
