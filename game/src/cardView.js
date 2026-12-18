// Renders one card: cost gem, suit shape, art glyph, power/health badges.
import { CARD_BY_ID } from './cardCatalog.js';
import { SUITS, KEYWORDS } from './suits.js';
import { effectiveCost, effectiveHealth, effectivePower } from './combo.js';

export function cardElement(side, inst, opts = {}) {
  const card = CARD_BY_ID[inst.cardId];
  const el = document.createElement('div');
  el.className = `card suit-${card.suit}${opts.small ? ' small' : ''}${opts.cls ? ' ' + opts.cls : ''}`;
  el.dataset.uid = inst.uid;
  const cost = side ? effectiveCost(side, inst) : card.cost;
  const power = side ? effectivePower(side, inst) : card.power;
  const health = side ? effectiveHealth(side, inst) : card.health;
  el.innerHTML = `
    <div class="cost" title="ember cost">${cost}</div>
    <div class="suit-mark" title="${SUITS[card.suit].name}">${SUITS[card.suit].mark}</div>
    <div class="art">${card.art}</div>
    <div class="name">${card.name}</div>
    <div class="keyword">${card.keyword ? KEYWORDS[card.keyword].name : SUITS[card.suit].name}</div>
    <div class="stats">
      <div class="power${power > card.power ? ' buffed' : ''}" title="power">${power}</div>
      <div class="health${health < card.health ? ' hurt' : ''}" title="health">${health}</div>
    </div>`;
  el.title = `${card.name} — ${SUITS[card.suit].name}, cost ${cost}, ${power}/${health}`
    + (card.keyword ? `. ${KEYWORDS[card.keyword].name}: ${KEYWORDS[card.keyword].text}` : '');
  return el;
}

export function cardBackElement() {
  const el = document.createElement('div');
  el.className = 'card back small';
  el.textContent = '◆';
  return el;
}
