// Side panels: foe habit, combo meter, deck counts, score, keywords.
import { FOES } from './campaign.js';
import { SUITS, SUIT_IDS, KEYWORDS } from './suits.js';
import { activeCombos, suitCounts } from './combo.js';

export function renderCampaignStrip(el, run) {
  el.innerHTML = FOES.map((foe, i) =>
    `<div class="camp-dot${i < run.foeIndex ? ' done' : i === run.foeIndex ? ' now' : ''}"
      title="${foe.name}">${i < run.foeIndex ? '★' : foe.face}</div>`).join('');
}

export function renderFoePanel(el, duel, run) {
  el.innerHTML = `<h3>FOE ${run.foeIndex + 1} OF 8</h3>
    <div class="foe-face">${duel.foe.face}</div>
    <div class="foe-name">${duel.foe.name}</div>
    <p style="text-align:center;font-style:italic">${duel.foe.title}</p>
    <div class="foe-rule"><b>Read the habit:</b> ${duel.foe.habit}</div>`;
}

export function renderComboPanel(el, duel) {
  const counts = suitCounts(duel.player);
  const active = new Set(activeCombos(duel.player));
  el.innerHTML = '<h3>SUIT COMBOS — PLAY PAIRS</h3>' + SUIT_IDS.map((id) => {
    const suit = SUITS[id];
    return `<div class="combo-row${active.has(id) ? ' active' : ''}" style="color:${suit.color}">
      <span class="pip" style="background:${suit.color}"></span>
      <span>${suit.mark} ${suit.comboName} ×${counts[id]}</span>
      <span class="bonus">${active.has(id) ? 'ON' : 'need 2'}</span></div>
      <div style="font-size:11.5px;color:var(--dim);margin:-2px 0 3px 22px">${suit.comboText}</div>`;
  }).join('');
}

export function renderDeckPanel(el, duel, run) {
  el.innerHTML = `<h3>YOUR RUN</h3>
    <div class="deck-line"><span>Deck</span><b>${duel.player.deck.length} cards</b></div>
    <div class="deck-line"><span>Drafted</span><b>${run.drafted.length} cards</b></div>
    <div class="deck-line"><span>Stars</span><span class="stars">★ ${run.stars} / 24</span></div>
    <div class="deck-line"><span>Saved</span><b>auto, this browser</b></div>`;
}

export function renderScorePanel(el, duel, run) {
  const s = duel.stats;
  el.innerHTML = `<h3>DUEL ${run.foeIndex + 1} · TURN ${duel.turn}</h3>
    <div class="score-grid">
      <span>Life — you / foe</span><b>${duel.player.life} / ${duel.enemy.life}</b>
      <span>Damage dealt</span><b>${s.dealt}</b>
      <span>Damage taken</span><b>${s.taken}</b>
      <span>Cards played</span><b>${s.played}</b>
      <span>Combos fired</span><b>${s.combos}</b>
      <span>Biggest hit</span><b>${s.biggestHit}</b>
      <span>Campaign wins</span><b>${run.wins} / 8</b>
    </div>`;
}

export function renderKeywordPanel(el) {
  el.innerHTML = '<h3>KEYWORDS</h3>' + Object.values(KEYWORDS)
    .map((k) => `<div class="kw-row"><b>${k.name}</b> — ${k.text.split('.')[0]}.</div>`).join('');
}

export function renderLog(el, duel) {
  el.innerHTML = duel.log.slice(-14).map((entry) =>
    `<li class="${entry.kind}">${entry.text}</li>`).join('');
  el.scrollTop = el.scrollHeight;
}
