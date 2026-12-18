// Overlay screens: title with campaign map, draft, win, loss, help.
import { FOES } from './campaign.js';
import { CARD_BY_ID } from './cardCatalog.js';
import { instantiate } from './deckBuilder.js';
import { cardElement } from './cardView.js';
import { failureReport } from './rewards.js';
import { starsFor } from './rules.js';

function show(html) {
  const overlay = document.getElementById('overlay');
  overlay.innerHTML = `<div class="screen">${html}</div>`;
  overlay.hidden = false;
  return overlay;
}
export function hideOverlay() {
  document.getElementById('overlay').hidden = true;
}

export function titleScreen(run, handlers) {
  const showcase = ['ash-phoenix', 'abyss-whale', 'starfall-drake']
    .map((id) => cardElement(null, instantiate(id))).map((el) => el.outerHTML).join('');
  const map = FOES.map((foe, i) => `<div class="map-stop${i < run.foeIndex ? ' done' : i === run.foeIndex ? ' now' : ''}">
      <div class="face">${foe.face}</div><b>${foe.name}</b><br>♥ ${foe.life}${i < run.foeIndex ? '<br>★ beaten' : ''}</div>`).join('');
  const overlay = show(`
    <h1>EMBERFALL DUEL</h1>
    <div class="tagline">Five lanes. Four suits. Eight keepers between you and the fall.</div>
    <div class="title-cards">${showcase}</div>
    <p>Play cards into lanes — each fights the card opposite, and an empty lane leaks
       straight to the hero. Pair a suit to switch its combo on, draft a new card after
       every win, and read each keeper's habit before it reads you.</p>
    <div class="campaign-map">${map}</div>
    <button class="big-btn" id="btn-start">${run.foeIndex > 0 ? `CONTINUE — FOE ${run.foeIndex + 1} OF 8` : 'START THE DUEL ▶'}</button>
    <button class="ghost-btn" id="btn-how">How to play</button>
    ${run.foeIndex > 0 ? '<button class="ghost-btn" id="btn-fresh">New run</button>' : ''}`);
  overlay.querySelector('#btn-start').addEventListener('click', handlers.onStart);
  overlay.querySelector('#btn-how').addEventListener('click', () => helpScreen(() => titleScreen(run, handlers)));
  overlay.querySelector('#btn-fresh')?.addEventListener('click', handlers.onFresh);
}

export function helpScreen(onBack) {
  const overlay = show(`
    <h2>HOW TO PLAY</h2>
    <div class="help-grid">
      <div><b>Goal.</b> Drop the keeper's life ♥ to zero before yours falls. Win all 8 duels.</div>
      <div><b>Ember.</b> The gold gem is a card's cost. Ember grows by 1 each turn, to 10.</div>
      <div><b>Lanes.</b> Click a card, then a glowing lane. At end of turn each card fights
        the card opposite; an empty opposite lane means it hits the hero.</div>
      <div><b>Combos.</b> Two of a suit on your board: ▲ Ember +1 power, ● Tide +2 health,
        ✚ Thorn reflects 1, ★ Star costs 1 less.</div>
      <div><b>Keywords.</b> Guard blocks Swift, Swift strikes first, Mend heals 2,
        Surge draws, Thorns reflects, Rally buffs your board.</div>
      <div><b>Keys.</b> 1–6 pick a card, Q W E R T play to lanes 1–5, Space ends the turn.</div>
      <div><b>Draft.</b> After each win, add 1 of 3 cards to your deck for the rest of the run.</div>
      <div><b>Stars.</b> Win with 24+ life for ★★★, 14+ for ★★. Your run saves in this browser.</div>
    </div>
    <button class="big-btn" id="btn-back">BACK</button>`);
  overlay.querySelector('#btn-back').addEventListener('click', onBack);
}

export function draftScreen(choices, onPick) {
  const overlay = show(`
    <h2>★ VICTORY — DRAFT A CARD ★</h2>
    <div class="tagline">One of these joins your deck for every duel still to come.</div>
    <div class="draft-row"></div>
    <p>Pair suits for combos: a second ▲ Ember or ★ Star is worth more than raw size.</p>`);
  const row = overlay.querySelector('.draft-row');
  for (const card of choices) {
    const el = cardElement(null, instantiate(card.id));
    el.addEventListener('click', () => onPick(card));
    row.appendChild(el);
  }
}

export function winScreen(duel, run, handlers) {
  const stars = starsFor(duel);
  const last = run.foeIndex >= FOES.length - 1;
  const overlay = show(`
    <h2>${last ? '🏆 THE FALL IS YOURS 🏆' : '★ DUEL WON ★'}</h2>
    <div class="tagline">${duel.foe.name} yields the lane. You stand at ♥ ${duel.player.life}.</div>
    <div class="stars" style="font-size:44px">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
    <div class="report"><h3>DUEL REPORT</h3>
      <div class="deck-line"><span>Turns</span><b>${duel.turn}</b></div>
      <div class="deck-line"><span>Damage dealt / taken</span><b>${duel.stats.dealt} / ${duel.stats.taken}</b></div>
      <div class="deck-line"><span>Combos fired</span><b>${duel.stats.combos}</b></div>
      <div class="deck-line"><span>Biggest single hit</span><b>${duel.stats.biggestHit}</b></div>
      <div class="deck-line"><span>Campaign</span><b>${run.wins + 1} of 8 keepers beaten</b></div>
    </div>
    <button class="big-btn" id="btn-next">${last ? 'NEW RUN ▶' : 'DRAFT & CONTINUE ▶'}</button>`);
  overlay.querySelector('#btn-next').addEventListener('click', handlers.onNext);
}

export function lossScreen(duel, run, handlers) {
  const report = failureReport(duel);
  const overlay = show(`
    <h2>☠ THE LANES GO DARK ☠</h2>
    <div class="tagline">${duel.foe.name} holds the fall — this time. Your life reached ♥ ${Math.max(0, duel.player.life)}.</div>
    <div class="report"><h3>FAILURE REPORT — WHY IT BROKE</h3>
      <div class="deck-line"><span>Survived</span><b>${report.turns} turns</b></div>
      <div class="deck-line"><span>Damage dealt / taken</span><b>${report.dealt} / ${report.taken}</b></div>
      <div class="deck-line"><span>Cards played</span><b>${report.played}</b></div>
      <div class="deck-line"><span>Combos fired</span><b>${report.combos}</b></div>
      <div class="deck-line"><span>Keeper life left</span><b>♥ ${Math.max(0, duel.enemy.life)}</b></div>
      <div class="fix-tip">Fix → ${report.tip}</div>
    </div>
    <button class="big-btn" id="btn-retry">REMATCH ${duel.foe.name.toUpperCase()} ▶</button>
    <button class="ghost-btn" id="btn-title">Title</button>`);
  overlay.querySelector('#btn-retry').addEventListener('click', handlers.onRetry);
  overlay.querySelector('#btn-title').addEventListener('click', handlers.onTitle);
}
