// Deterministic demo states for screenshots: ?shot=cover|title|win|loss
// builds a real mid-duel position through the same rules the game uses.
import { instantiate } from './deckBuilder.js';
import { pushLog } from './state.js';

function place(side, lane, cardId, damage = 0, buff = 0) {
  const inst = instantiate(cardId);
  inst.damage = damage; inst.buff = buff;
  side.board[lane] = inst;
  return inst;
}

export function demoPosition(duel, run) {
  run.foeIndex = 3; run.wins = 3; run.stars = 7;
  run.drafted = ['pyre-dancer', 'pearl-oracle', 'astral-choir'];
  duel.turn = 6; duel.phase = 'play';
  duel.player.life = 21; duel.enemy.life = 17;
  duel.player.maxMana = 6; duel.player.mana = 3;
  duel.enemy.maxMana = 6; duel.enemy.mana = 1;
  place(duel.enemy, 0, 'comet-rider', 1);
  place(duel.enemy, 1, 'eclipse-warden');
  place(duel.enemy, 3, 'cinder-imp');
  place(duel.enemy, 4, 'void-scribe', 2);
  place(duel.player, 0, 'hedge-knight', 2);
  place(duel.player, 1, 'forge-brute', 0, 1);
  place(duel.player, 2, 'pyre-dancer');
  place(duel.player, 4, 'reef-lancer', 1);
  duel.player.hand = ['coal-hound', 'mist-herald', 'spark-adept', 'thornback', 'nova-priest']
    .map(instantiate);
  duel.enemy.hand = ['spark-adept', 'cinder-imp', 'comet-rider'].map(instantiate);
  duel.stats = { dealt: 13, taken: 9, played: 7, combos: 2, biggestHit: 6 };
  pushLog(duel, 'Pyre Dancer rallies the board: +1 power.', 'combo');
  pushLog(duel, 'Kindling ON — Ember cards +1 power.', 'combo');
  pushLog(duel, 'Forge Brute hits Vex Marlowe for 6!', 'good');
  pushLog(duel, 'Cinder Imp hits You for 2!', 'bad');
  pushLog(duel, 'Your move — 3 ember left, lane 4 is leaking.');
  return duel;
}

export function demoEnd(duel, run, result) {
  demoPosition(duel, run);
  duel.phase = 'over'; duel.over = result;
  if (result === 'win') { duel.enemy.life = 0; duel.player.life = 21; }
  else { duel.player.life = 0; duel.enemy.life = 9; }
  return duel;
}
