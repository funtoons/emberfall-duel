// One-line coaching that follows the state of the duel.
import { effectiveCost } from './combo.js';

export function hintFor(duel) {
  if (duel.phase !== 'play') return 'The keeper is moving… watch which lanes they fill.';
  if (duel.selected) return 'Now click a glowing lane (or press Q–T). Opposite cards fight; empty lanes leak to the hero.';
  const playable = duel.player.hand.filter((h) => effectiveCost(duel.player, h) <= duel.player.mana);
  if (playable.length === 0) return 'Nothing affordable — press Space / END TURN to refill ember and draw.';
  if (duel.turn === 1) return 'Turn 1: play a cheap card into any lane. Pairs of a suit switch combos on.';
  const openThreat = duel.enemy.board.findIndex((slot, lane) => slot && !duel.player.board[lane]);
  if (openThreat >= 0) return `Lane ${openThreat + 1} is leaking — block it or race faster. Keys 1–6 select, Q–T play.`;
  return 'Pick a card, then a lane. Spend all your ember; unspent ember is a wasted turn.';
}
