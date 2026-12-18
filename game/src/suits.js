// The four suits: shape, colour name and the combo each one grants.
export const SUITS = {
  ember: { id: 'ember', name: 'Ember', mark: '▲', color: '#ff7a3c',
    comboName: 'Kindling', comboText: '2+ Ember on board: Ember cards +1 power' },
  tide: { id: 'tide', name: 'Tide', mark: '●', color: '#4fc3e8',
    comboName: 'Undertow', comboText: '2+ Tide on board: Tide cards +2 health' },
  thorn: { id: 'thorn', name: 'Thorn', mark: '✚', color: '#8fd14f',
    comboName: 'Briarwall', comboText: '2+ Thorn on board: Thorn cards reflect 1' },
  star: { id: 'star', name: 'Star', mark: '★', color: '#c792ff',
    comboName: 'Starfall', comboText: '2+ Star on board: Star cards cost 1 less' },
};
export const SUIT_IDS = Object.keys(SUITS);

export const KEYWORDS = {
  guard: { name: 'Guard', text: 'Enemies in this lane must fight it first — it already does; Guard also blocks Swift.' },
  swift: { name: 'Swift', text: 'Strikes the enemy hero past an empty lane, and hits first in combat.' },
  mend: { name: 'Mend', text: 'Heals your hero for 2 when played.' },
  surge: { name: 'Surge', text: 'Draw a card when played.' },
  thorns: { name: 'Thorns', text: 'Reflects 1 damage to whatever hits it.' },
  rally: { name: 'Rally', text: 'Your other cards in play gain +1 power when played.' },
};
