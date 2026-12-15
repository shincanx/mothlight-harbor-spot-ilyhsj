# Mothlight Harbor — Spot the Seven Shifts

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/shincanx/mothlight-harbor-spot-ilyhsj/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/shincanx/mothlight-harbor-spot-ilyhsj/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A spot-the-difference game built for the [make.fun bounty "Make the best spot the difference game"](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).

Three hand-painted canvas scenes from one harbour town — the **Harbor Night Market** at dusk, the **Clockmaker's Loft** above it, and the **Glasshouse Observatory** under its dome. Each scene hides **seven shifts** between the two panels: a moon that filled in, a sail number that changed, a cat that wandered off, a telescope swung around.

## How to play

- Click either picture where something changed. Found shifts bloom with a golden ring on **both** panels, and the counter always shows how many are left (`3 / 7 found · 4 left`).
- Wrong taps cost 5 seconds and your streak. Consecutive finds build a ×2–×5 streak multiplier.
- Hints (3 per scene, 2 in the glasshouse) send a moth circling one remaining shift, for −100 points.
- Beat the clock for a time bonus; run out and the remaining shifts are revealed so you can study the scene.
- Keyboard: arrows/WASD move the moth cursor, Enter/Space marks, Tab switches panel, H hint, R restart, 1–3 choose a scene, M mute.
- Chimes are synthesized with WebAudio — no audio files.

## Running it

The game is plain static files with no build step and no network requests. Serve `game/` with any static server, or:

```sh
node serve.ts   # then open http://localhost:8080
```

`main.ts` (Node 22) hands the entry in: it copies `game/` and `screenshots/` to the output directory and writes `dossier.json` via the vendored make.fun library in `vendor/makefun-game.ts`.

## Source layout

- `game/index.html`, `game/style.css` — HUD, counter, panels, controls
- `game/src/main.js` — game state, marking, timer, hints, markers, input
- `game/src/scenes.js` — the three scenes and their seven differences as data
- `game/src/paint-harbor.js`, `paint-clockloft.js`, `paint-glasshouse.js` — one painter per scene; the right panel is the same drawing with difference flags set, so the panels can never drift
- `game/src/paint-helpers.js` — shared lanterns, bulb strings, people, cats, seeded scatter
- `game/src/audio.js` — synthesized WebAudio chimes

MIT licensed. All art is drawn in code; no external assets.
