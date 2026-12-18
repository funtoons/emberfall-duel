// Every card in Emberfall Duel: 28 originals across four suits.
// cost = ember mana, power = damage dealt, health = damage it survives.
export const CATALOG = [
  // Ember — aggression
  { id: 'cinder-imp',    name: 'Cinder Imp',    suit: 'ember', cost: 1, power: 2, health: 1, art: '♨', keyword: 'swift' },
  { id: 'coal-hound',    name: 'Coal Hound',    suit: 'ember', cost: 2, power: 3, health: 2, art: '♞' },
  { id: 'forge-brute',   name: 'Forge Brute',   suit: 'ember', cost: 3, power: 4, health: 3, art: '⚒' },
  { id: 'pyre-dancer',   name: 'Pyre Dancer',   suit: 'ember', cost: 3, power: 3, health: 4, art: '♜', keyword: 'rally' },
  { id: 'magma-titan',   name: 'Magma Titan',   suit: 'ember', cost: 5, power: 6, health: 6, art: '♟' },
  { id: 'ash-phoenix',   name: 'Ash Phoenix',   suit: 'ember', cost: 6, power: 7, health: 5, art: '✦', keyword: 'swift' },
  { id: 'kiln-golem',    name: 'Kiln Golem',    suit: 'ember', cost: 4, power: 3, health: 7, art: '⬣', keyword: 'guard' },
  // Tide — endurance and cards
  { id: 'foam-sprite',   name: 'Foam Sprite',   suit: 'tide', cost: 1, power: 1, health: 2, art: '❧', keyword: 'surge' },
  { id: 'reef-lancer',   name: 'Reef Lancer',   suit: 'tide', cost: 2, power: 2, health: 3, art: '♝' },
  { id: 'mist-herald',   name: 'Mist Herald',   suit: 'tide', cost: 3, power: 2, health: 4, art: '☁', keyword: 'mend' },
  { id: 'brine-warden',  name: 'Brine Warden',  suit: 'tide', cost: 4, power: 3, health: 6, art: '⚓', keyword: 'guard' },
  { id: 'tide-serpent',  name: 'Tide Serpent',  suit: 'tide', cost: 5, power: 5, health: 6, art: '∿' },
  { id: 'pearl-oracle',  name: 'Pearl Oracle',  suit: 'tide', cost: 4, power: 3, health: 5, art: '◉', keyword: 'surge' },
  { id: 'abyss-whale',   name: 'Abyss Whale',   suit: 'tide', cost: 7, power: 7, health: 9, art: '☾' },
  // Thorn — walls and reflection
  { id: 'briar-pup',     name: 'Briar Pup',     suit: 'thorn', cost: 1, power: 1, health: 3, art: '❀', keyword: 'thorns' },
  { id: 'hedge-knight',  name: 'Hedge Knight',  suit: 'thorn', cost: 2, power: 2, health: 4, art: '♘', keyword: 'guard' },
  { id: 'sap-druid',     name: 'Sap Druid',     suit: 'thorn', cost: 3, power: 2, health: 5, art: '♣', keyword: 'mend' },
  { id: 'thornback',     name: 'Thornback',     suit: 'thorn', cost: 4, power: 4, health: 5, art: '✿', keyword: 'thorns' },
  { id: 'elder-oak',     name: 'Elder Oak',     suit: 'thorn', cost: 5, power: 3, health: 9, art: '♧', keyword: 'guard' },
  { id: 'venom-ivy',     name: 'Venom Ivy',     suit: 'thorn', cost: 3, power: 4, health: 2, art: '☘', keyword: 'swift' },
  { id: 'grove-titan',   name: 'Grove Titan',   suit: 'thorn', cost: 6, power: 6, health: 8, art: '♔' },
  // Star — discounts and tempo
  { id: 'spark-adept',   name: 'Spark Adept',   suit: 'star', cost: 1, power: 2, health: 2, art: '✧' },
  { id: 'comet-rider',   name: 'Comet Rider',   suit: 'star', cost: 3, power: 4, health: 3, art: '☄', keyword: 'swift' },
  { id: 'void-scribe',   name: 'Void Scribe',   suit: 'star', cost: 3, power: 3, health: 3, art: '✎', keyword: 'surge' },
  { id: 'nova-priest',   name: 'Nova Priest',   suit: 'star', cost: 4, power: 4, health: 5, art: '✚', keyword: 'mend' },
  { id: 'eclipse-warden',name: 'Eclipse Warden',suit: 'star', cost: 5, power: 5, health: 7, art: '◐', keyword: 'guard' },
  { id: 'starfall-drake',name: 'Starfall Drake',suit: 'star', cost: 6, power: 8, health: 6, art: '★' },
  { id: 'astral-choir',  name: 'Astral Choir',  suit: 'star', cost: 4, power: 3, health: 4, art: '♫', keyword: 'rally' },
];
export const CARD_BY_ID = Object.fromEntries(CATALOG.map((c) => [c.id, c]));
