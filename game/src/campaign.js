// The eight-foe campaign ladder. Each foe has a readable habit the
// player can counter, a hero life total and a deck flavour.
export const FOES = [
  { name: 'Pip the Tinker', face: '🧑‍🔧', title: 'first duel, friendly stakes', life: 24,
    habit: 'Plays cheap cards fast. Outlast the first wave, then swing back.',
    suits: ['ember', 'star'], skill: 0.35 },
  { name: 'Sister Brine', face: '🧜', title: 'keeper of the low tide', life: 27,
    habit: 'Hides behind Guard walls and mends. Race her before the walls stack.',
    suits: ['tide', 'thorn'], skill: 0.45 },
  { name: 'Old Man Hedgerow', face: '🧙', title: 'the briar gate', life: 29,
    habit: 'Thorns everywhere. Trade with big cards, not small ones.',
    suits: ['thorn', 'tide'], skill: 0.52 },
  { name: 'Vex Marlowe', face: '🦊', title: 'comet smuggler', life: 30,
    habit: 'Swift strikes past empty lanes. Never leave a lane open.',
    suits: ['star', 'ember'], skill: 0.6 },
  { name: 'Captain Cinder', face: '🏴‍☠️', title: 'burns first, asks later', life: 32,
    habit: 'All Ember, all aggression. Guard lanes and heal through the fire.',
    suits: ['ember', 'ember'], skill: 0.66 },
  { name: 'The Pearl Court', face: '👑', title: 'three voices, one tide', life: 34,
    habit: 'Draws extra cards every turn. End it before the hand overflows.',
    suits: ['tide', 'star'], skill: 0.72 },
  { name: 'Groveheart', face: '🌳', title: 'the forest that walks', life: 38,
    habit: 'Huge health totals. Combo power bonuses are how you break through.',
    suits: ['thorn', 'ember'], skill: 0.78 },
  { name: 'The Emberfall Warden', face: '🔥', title: 'final keeper of the fall', life: 42,
    habit: 'Every suit, every trick. Bring your best drafted deck.',
    suits: ['ember', 'tide', 'thorn', 'star'], skill: 0.86 },
];
export const PLAYER_LIFE = 30;
export const LANES = 5;
