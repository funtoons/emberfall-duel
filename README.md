# Emberfall Duel

[![make.fun](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/c/best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/funtoons/emberfall-duel/rank.svg)](https://make.fun/c/best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/funtoons/emberfall-duel/reward.svg)](https://make.fun/c/best-card-game-20261218-0000)

A complete, original lane card battler that plays offline in a desktop browser.
Five lanes, four suits, eight keepers between you and the fall.

## How it plays

- Play cards into five lanes. At the end of your turn each card fights the card
  opposite it; an empty opposite lane leaks straight to the hero's life total.
- Cards carry a readable ember **cost** (gold gem), **power** (red) and
  **health** (green), plus a suit told apart by colour and shape:
  ▲ Ember, ● Tide, ✚ Thorn, ★ Star.
- Two cards of a suit on your board switch its combo on: Ember +1 power,
  Tide +2 health, Thorn reflects 1, Star costs 1 less.
- Keywords: Guard, Swift, Mend, Surge, Thorns, Rally.
- Beat a keeper and draft 1 of 3 new cards into your deck for the rest of the
  run. Eight foes, each with a readable habit to counter, stars for clean
  wins, a saved run in the browser, and a failure report when you fall.
- Mouse or keyboard: 1–6 pick a card, Q–T play to a lane, Space ends the turn.

## Run it

Serve `game/` with any static server and open `index.html`, or just open the
file in desktop Chrome. No network, no build step, no dependencies.

Hand-in: `main.ts` (Node 22) copies `game/` and `screenshots/` to the output
directory and writes `dossier.json` via `vendor/makefun-game.ts`.

## Layout

28 cards in `game/src/cardCatalog.js`, the campaign in `campaign.js`, rules in
`rules.js` / `combat.js` / `combo.js`, the opponent brain in `ai.js`, and one
view file per surface (`boardView`, `handView`, `hudView`, `screens`, …).
MIT licensed — see `LICENSE`.
