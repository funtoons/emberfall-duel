// Builds the starter deck and foe decks from the catalog.
import { CATALOG } from './cardCatalog.js';
import { shuffle } from './rng.js';

let uid = 1;
export function instantiate(cardId) {
  return { uid: uid++, cardId, damage: 0, buff: 0, playedTurn: 0 };
}

export function starterDeckIds() {
  return [
    'cinder-imp', 'cinder-imp', 'coal-hound', 'coal-hound', 'forge-brute',
    'foam-sprite', 'foam-sprite', 'reef-lancer', 'mist-herald', 'brine-warden',
    'briar-pup', 'hedge-knight', 'hedge-knight', 'sap-druid', 'thornback',
    'spark-adept', 'spark-adept', 'comet-rider', 'void-scribe', 'nova-priest',
    'kiln-golem', 'tide-serpent', 'elder-oak', 'starfall-drake',
  ];
}

export function foeDeckIds(foe, rng) {
  const pool = CATALOG.filter((c) => foe.suits.includes(c.suit));
  const ids = [];
  while (ids.length < 24) {
    const card = pool[Math.floor(rng() * pool.length)];
    if (ids.filter((x) => x === card.id).length < 3) ids.push(card.id);
  }
  return shuffle(ids, rng);
}

export function drawCards(side, count, log) {
  for (let i = 0; i < count; i++) {
    if (side.deck.length === 0) {
      side.fatigue += 1;
      side.life -= side.fatigue;
      log(`${side.name} is out of cards — fatigue ${side.fatigue}!`, 'bad');
    } else if (side.hand.length < 7) {
      side.hand.push(side.deck.pop());
    }
  }
}
