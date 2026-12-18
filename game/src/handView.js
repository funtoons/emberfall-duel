// The player's hand and ember mana orbs.
import { cardElement } from './cardView.js';
import { effectiveCost } from './combo.js';

export function renderHand(el, duel, onPick) {
  el.innerHTML = '';
  duel.player.hand.forEach((inst, i) => {
    const affordable = effectiveCost(duel.player, inst) <= duel.player.mana;
    const card = cardElement(duel.player, inst, {
      cls: `dealt${duel.selected?.uid === inst.uid ? ' selected' : ''}${affordable ? '' : ' unaffordable'}`,
    });
    card.style.animationDelay = `${i * 70}ms`;
    card.addEventListener('click', () => onPick(inst));
    el.appendChild(card);
  });
  if (duel.player.hand.length === 0) {
    el.innerHTML = '<div style="color:#ffe9b8;font-style:italic;padding-bottom:60px">Hand empty — end the turn to draw.</div>';
  }
}

export function renderMana(el, side) {
  el.innerHTML = '';
  for (let i = 0; i < side.maxMana; i++) {
    const orb = document.createElement('div');
    orb.className = `orb${i < side.mana ? '' : ' spent'}`;
    el.appendChild(orb);
  }
  const label = document.createElement('span');
  label.style.cssText = 'align-self:center;font-weight:bold;color:#ffe9b8';
  label.textContent = `${side.mana}/${side.maxMana} ember`;
  el.appendChild(label);
}
