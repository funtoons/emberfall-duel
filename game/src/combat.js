// Lane combat at end of turn: opposite cards trade, empty lanes leak.
// Swift hits first and strikes the hero past an empty lane; Guard stops that.
import { CARD_BY_ID } from './cardCatalog.js';
import { effectiveHealth, effectivePower, reflects } from './combo.js';
import { pushLog } from './state.js';
import { checkEnd } from './rules.js';

function hurtCard(duel, ownerSide, inst, amount, sourceName) {
  inst.damage += amount;
  if (effectiveHealth(ownerSide, inst) <= 0) {
    const lane = ownerSide.board.indexOf(inst);
    if (lane >= 0) ownerSide.board[lane] = null;
    pushLog(duel, `${CARD_BY_ID[inst.cardId].name} falls to ${sourceName}.`, 'bad');
    return true;
  }
  return false;
}

function strikeHero(duel, attackerSide, defenderSide, inst) {
  const power = effectivePower(attackerSide, inst);
  defenderSide.life -= power;
  if (attackerSide === duel.player) {
    duel.stats.dealt += power;
    duel.stats.biggestHit = Math.max(duel.stats.biggestHit, power);
  } else {
    duel.stats.taken += power;
  }
  pushLog(duel, `${CARD_BY_ID[inst.cardId].name} hits ${defenderSide.name} for ${power}!`,
    attackerSide === duel.player ? 'good' : 'bad');
}

export function resolveCombat(duel, attacker, defender, hooks) {
  for (let lane = 0; lane < attacker.board.length; lane++) {
    if (checkEnd(duel)) return;
    const atk = attacker.board[lane];
    if (!atk) continue;
    const atkCard = CARD_BY_ID[atk.cardId];
    const def = defender.board[lane];
    hooks.onStrike?.(attacker, atk, lane);
    if (!def) {
      strikeHero(duel, attacker, defender, atk);
      continue;
    }
    const defCard = CARD_BY_ID[def.cardId];
    const atkPower = effectivePower(attacker, atk);
    const defPower = effectivePower(defender, def);
    if (atkCard.keyword === 'swift' && defCard.keyword !== 'guard') {
      const died = hurtCard(duel, defender, def, atkPower, atkCard.name);
      if (!died) hurtCard(duel, attacker, atk, defPower, defCard.name);
    } else {
      hurtCard(duel, defender, def, atkPower, atkCard.name);
      if (attacker.board[lane] === atk) hurtCard(duel, attacker, atk, defPower, defCard.name);
    }
    const refl = reflects(defender, def);
    if (refl && attacker.board[lane] === atk) hurtCard(duel, attacker, atk, refl, 'thorns');
  }
  checkEnd(duel);
}
