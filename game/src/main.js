// Emberfall Duel — wires state, rules, AI and views into one game loop.
import { makeRng } from './rng.js';
import { newDuel, newRun, pushLog } from './state.js';
import { canPlay, playCard, startTurn, checkEnd, starsFor } from './rules.js';
import { resolveCombat } from './combat.js';
import { takeAiTurn } from './ai.js';
import { activeCombos } from './combo.js';
import { draftChoices } from './rewards.js';
import { loadRun, saveRun, clearRun } from './saveGame.js';
import { sfx, setSound, soundOn } from './sound.js';
import { burst, centreOf, floatText } from './particles.js';
import { boardRow, fighterRow } from './boardView.js';
import { renderHand, renderMana } from './handView.js';
import {
  renderCampaignStrip, renderComboPanel, renderDeckPanel, renderFoePanel,
  renderKeywordPanel, renderLog, renderScorePanel,
} from './hudView.js';
import { draftScreen, hideOverlay, lossScreen, titleScreen, winScreen, helpScreen } from './screens.js';
import { bindKeys } from './input.js';
import { hintFor } from './tutorial.js';
import { demoEnd, demoPosition } from './shots.js';
import { FOES } from './campaign.js';
import { CARD_BY_ID } from './cardCatalog.js';

const $ = (id) => document.getElementById(id);
const rng = makeRng((Date.now() % 2147483647) || 7);
let run = loadRun() || newRun(1234567);
let duel = newDuel(run, rng);
let seenCombos = new Set();

function banner(text) {
  const el = document.createElement('div');
  el.className = 'turn-banner';
  el.textContent = text;
  $('table').appendChild(el);
  setTimeout(() => el.remove(), 1150);
}

function render() {
  renderCampaignStrip($('campaign-strip'), run);
  renderFoePanel($('foe-panel'), duel, run);
  renderComboPanel($('combo-panel'), duel);
  renderDeckPanel($('deck-panel'), duel, run);
  renderScorePanel($('score-panel'), duel, run);
  renderKeywordPanel($('keyword-panel'));
  renderLog($('log'), duel);
  fighterRow($('enemy-row'), duel.enemy, true, duel);
  fighterRow($('player-row'), duel.player, false, duel);
  boardRow($('enemy-board'), duel.enemy, duel, null);
  boardRow($('player-board'), duel.player, duel, playSelectedToLane);
  renderHand($('hand'), duel, pickCard);
  renderMana($('mana-orbs'), duel.player);
  $('hint').textContent = hintFor(duel);
  $('btn-end').disabled = duel.phase !== 'play';
}

const hooks = {
  onPlay(side, inst) {
    inst.justPlayed = true;
    if (side === duel.player) {
      const now = activeCombos(side);
      for (const suit of now) {
        if (!seenCombos.has(suit)) {
          seenCombos.add(suit);
          duel.stats.combos += 1;
          pushLog(duel, `${suit.toUpperCase()} COMBO ON!`, 'combo');
          sfx.combo();
        }
      }
    }
    sfx.play();
  },
  onStrike(side, inst, lane) {
    sfx.hit();
    const board = side === duel.player ? $('enemy-board') : $('player-board');
    const slot = board.children[lane];
    if (slot) {
      const { x, y } = centreOf(slot);
      burst(x, y, side === duel.player ? '#ffb27a' : '#ff8a7a', 10);
    }
  },
};

function pickCard(inst) {
  if (duel.phase !== 'play') return;
  duel.selected = duel.selected?.uid === inst.uid ? null : inst;
  render();
}

function playSelectedToLane(lane) {
  if (!duel.selected || duel.phase !== 'play') return;
  if (!canPlay(duel, duel.player, duel.selected, lane)) {
    banner('NOT ENOUGH EMBER');
    return;
  }
  const inst = duel.selected;
  duel.selected = null;
  playCard(duel, duel.player, inst, lane, hooks);
  render();
  if (checkEnd(duel)) finishDuel();
}

function beginDuel() {
  duel = newDuel(run, rng);
  seenCombos = new Set();
  duel.phase = 'play';
  duel.turn = 1;
  startTurn(duel, duel.player, true);
  // Opening-hand guarantee: at least two cards costing 2 or less,
  // swapped in from the deck so turn one always has a real decision.
  let cheap = duel.player.hand.filter((h) => CARD_BY_ID[h.cardId].cost <= 2).length;
  for (let i = 0; cheap < 2 && i < duel.player.hand.length; i++) {
    if (CARD_BY_ID[duel.player.hand[i].cardId].cost <= 2) continue;
    const deckIdx = duel.player.deck.findIndex((d) => CARD_BY_ID[d.cardId].cost <= 2);
    if (deckIdx < 0) break;
    [duel.player.hand[i], duel.player.deck[deckIdx]] =
      [duel.player.deck[deckIdx], duel.player.hand[i]];
    cheap += 1;
  }
  duel.enemy.maxMana = 0; duel.enemy.mana = 0;
  for (let i = 0; i < 4; i++) duel.enemy.hand.push(duel.enemy.deck.pop());
  pushLog(duel, `${duel.foe.name} — ${duel.foe.habit}`);
  pushLog(duel, 'Your move. Play pairs of a suit to light combos.');
  hideOverlay();
  banner(`FOE ${run.foeIndex + 1} — ${duel.foe.name.toUpperCase()}`);
  render();
}

function endTurn() {
  if (duel.phase !== 'play') return;
  duel.selected = null;
  duel.phase = 'combat';
  render();
  resolveCombat(duel, duel.player, duel.enemy, hooks);
  render();
  if (checkEnd(duel)) return finishDuel();
  setTimeout(() => {
    banner(`${duel.foe.name.toUpperCase()} MOVES`);
    duel.phase = 'play';
    startTurn(duel, duel.enemy, false);
    takeAiTurn(duel, rng, hooks);
    render();
    setTimeout(() => {
      resolveCombat(duel, duel.enemy, duel.player, hooks);
      render();
      if (checkEnd(duel)) return finishDuel();
      duel.turn += 1;
      duel.phase = 'play';
      startTurn(duel, duel.player, true);
      banner(`TURN ${duel.turn}`);
      render();
    }, 650);
  }, 650);
}

function finishDuel() {
  render();
  run.duelsPlayed += 1;
  if (duel.over === 'win') {
    sfx.win();
    const { x, y } = centreOf($('enemy-row'));
    burst(x, y, '#f2c14e', 34);
    winScreen(duel, run, {
      onNext() {
        run.stars += starsFor(duel);
        run.wins += 1;
        run.totalDamage += duel.stats.dealt;
        if (run.foeIndex >= FOES.length - 1) {
          run = newRun(run.seed + 1);
          saveRun(run);
          duel = newDuel(run, rng);
          titleScreen(run, titleHandlers);
          render();
          return;
        }
        draftScreen(draftChoices(run, rng), (card) => {
          run.deckIds.push(card.id);
          run.drafted.push(card.id);
          run.foeIndex += 1;
          saveRun(run);
          beginDuel();
        });
      },
    });
  } else {
    sfx.loss();
    lossScreen(duel, run, {
      onRetry: beginDuel,
      onTitle() { titleScreen(run, titleHandlers); render(); },
    });
  }
  saveRun(run);
}

const titleHandlers = {
  onStart: beginDuel,
  onFresh() {
    clearRun();
    run = newRun(7654321);
    duel = newDuel(run, rng);
    titleScreen(run, titleHandlers);
    render();
  },
};

$('btn-end').addEventListener('click', endTurn);
$('btn-help').addEventListener('click', () => helpScreen(() => { hideOverlay(); render(); }));
$('btn-sound').addEventListener('click', (event) => {
  setSound(!soundOn());
  event.target.textContent = `Sound: ${soundOn() ? 'on' : 'off'}`;
});
$('btn-restart').addEventListener('click', titleHandlers.onFresh);
bindKeys({
  pickIndex(i) { const inst = duel.player.hand[i]; if (inst) pickCard(inst); },
  playLane: playSelectedToLane,
  endTurn,
  deselect() { duel.selected = null; render(); },
});

// Screenshot / demo states, and the normal title boot.
const shot = new URLSearchParams(location.search).get('shot');
if (shot === 'cover') {
  run = newRun(42);
  duel = demoPosition(newDuel({ ...run, foeIndex: 3 }, rng), run);
  duel.foe = FOES[3]; duel.enemy.name = FOES[3].name; duel.enemy.face = FOES[3].face;
  hideOverlay(); render();
} else if (shot === 'win' || shot === 'loss') {
  run = newRun(42);
  duel = demoEnd(newDuel({ ...run, foeIndex: 3 }, rng), run, shot);
  duel.foe = FOES[3]; duel.enemy.name = FOES[3].name; duel.enemy.face = FOES[3].face;
  render();
  if (shot === 'win') winScreen(duel, run, { onNext() {} });
  else lossScreen(duel, run, { onRetry() {}, onTitle() {} });
} else {
  render();
  titleScreen(run, titleHandlers);
}
