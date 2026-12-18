// Fighter rows and the two five-lane boards.
import { cardElement } from './cardView.js';

export function fighterRow(el, side, isEnemy, duel) {
  const pct = Math.max(0, Math.min(100, (side.life / side.maxLife) * 100));
  el.innerHTML = `
    <div class="avatar">${side.face}</div>
    <div>
      <div class="fighter-name">${side.name}</div>
      <div class="fighter-title">${isEnemy ? duel.foe.title : 'ember duellist of the fall'}</div>
    </div>
    <div class="life-bar">
      <div class="life-fill ${isEnemy ? 'enemy' : 'player'}" style="width:${pct}%"></div>
      <div class="life-text">♥ ${side.life} / ${side.maxLife}</div>
    </div>
    ${isEnemy ? `<div class="mini-hand">${side.hand.map(() => '<div class="mini-back">◆</div>').join('')}</div>` : ''}`;
}

export function boardRow(el, side, duel, onLane) {
  el.innerHTML = '';
  side.board.forEach((inst, lane) => {
    const slot = document.createElement('div');
    slot.className = 'lane-slot';
    slot.innerHTML = `<span class="lane-num">${lane + 1}</span>`;
    if (inst) {
      slot.appendChild(cardElement(side, inst, { small: true, cls: inst.justPlayed ? 'played' : '' }));
      inst.justPlayed = false;
    } else if (onLane && duel.selected) {
      slot.classList.add('open');
      slot.addEventListener('click', () => onLane(lane));
    }
    el.appendChild(slot);
  });
}
