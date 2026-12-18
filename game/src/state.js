// Duel state: two sides, five lanes, one campaign run.
import { FOES, LANES, PLAYER_LIFE } from './campaign.js';
import { foeDeckIds, instantiate, starterDeckIds } from './deckBuilder.js';
import { shuffle } from './rng.js';

export function freshSide(name, face, life, deckIds, rng) {
  return {
    name, face, life, maxLife: life,
    deck: shuffle(deckIds.map(instantiate), rng),
    hand: [], board: Array(LANES).fill(null),
    mana: 0, maxMana: 0, fatigue: 0,
  };
}

export function newRun(seed) {
  return {
    seed, foeIndex: 0, stars: 0, wins: 0,
    deckIds: starterDeckIds(), drafted: [],
    totalDamage: 0, bestCombo: 0, duelsPlayed: 0,
  };
}

export function newDuel(run, rng) {
  const foe = FOES[run.foeIndex];
  const player = freshSide('You', '🛡️', PLAYER_LIFE, run.deckIds, rng);
  const enemy = freshSide(foe.name, foe.face, foe.life, foeDeckIds(foe, rng), rng);
  return {
    foe, player, enemy, turn: 0, phase: 'title',
    selected: null, log: [], stats: { dealt: 0, taken: 0, played: 0, combos: 0, biggestHit: 0 },
    over: null,
  };
}

export function pushLog(duel, text, kind = '') {
  duel.log.push({ text, kind });
  if (duel.log.length > 60) duel.log.shift();
}
