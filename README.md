# NEON TWIN — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/chipuystar/spot-the-difference-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/chipuystar/spot-the-difference-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

An original spot-the-difference game built for the
[make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
"best spot the difference game" bounty. Two near-identical neon pictures sit
side by side — the Original and its Twin — and somewhere between them a handful
of details have quietly changed. Find them all before the clock runs out.

## The four hunts

1. **Neon Harbor Dusk** — 8 differences around a lighthouse, sailboats and a
   lantern pier at sunset.
2. **Midnight Lantern Market** — 9 differences among stalls, signs, jars and
   strings of lanterns.
3. **Orbital Garden** — 10 differences inside a glass-dome greenhouse drifting
   past a ringed planet, with a robot gardener on duty.
4. **Clockwork Rooftops** — 11 differences in the downpour: a clock
   tower, laundry lines, a tram and one very smug roof cat.

Every scene is drawn in code on canvas — no image files — and animated
(water shimmer, lantern flicker, drifting clouds, rain) identically on both
panels, so the only things that differ are the differences.

## How to play

- Click a difference on **either** picture. A gold ring marks it on both.
- Chained finds build a **combo multiplier** (up to ×8) worth 250 points each.
- A wrong click costs **5 seconds** and 100 points, and breaks your combo.
- **Hint** (H) pulses a cyan ring over one hidden difference, −150 points,
  three per level.
- **Zoom** (Z) turns the cursor into a magnifying lens for close inspection.
- P pauses, R restarts, M mutes, 1–4 jump between levels.
- Clear a level for a time bonus and up to three stars; clear all four to
  become Twin Master. Progress and best score are kept in your browser.

## Run it

The game is static files under `game/` with no build step and no network
requests. Serve the folder with any static server, or:

```sh
node serve.ts
# then open http://localhost:8080
```

`main.ts` is the make.fun hand-in program: it copies `game/` and
`screenshots/` to the output directory and writes `dossier.json` with the
kit's vendored library.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `game/index.html` — page and HUD skeleton
- `game/src/main.js` — game state, input, HUD, render loop
- `game/src/scenes.js` — the four hunts in campaign order
- `game/src/scene-harbor.js`, `scene-market.js`, `scene-garden.js`,
  `scene-rooftops.js` — one painted world each, with its difference list
- `game/src/paint.js` — shared canvas painting helpers
- `game/src/effects.js` — found rings, particles, popups, hint pulse
- `game/src/audio.js` — WebAudio synth chimes and fanfares (no audio files)
- `game/src/style.css` — neon HUD styling, Bungee + Chakra Petch
- `screenshots/` — four gameplay screenshots, first is the cover

MIT licensed. Fonts: Bungee and Chakra Petch (SIL Open Font License).
