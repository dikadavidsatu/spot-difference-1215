# Twinlight Harbor

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/dikadavidsatu/spot-difference-1215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/dikadavidsatu/spot-difference-1215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Twinlight Harbor is a complete, original spot-the-difference game that plays
offline in a desktop browser from static files. Every picture in the harbour
has a twin — and the twin is never quite the same. Study both, click what
changed in either one, and clear each scene before the clock runs out.

Five hand-painted scenes (all art drawn on canvas, all sounds synthesised —
no assets, no network): **Harbor at Dawn**, **Market Square at Noon**,
**The Cottage Garden**, **The Night Fair**, and **The Tea House Parlour**.
46 differences in all, rising from 7 in the harbour to 12 in the parlour,
where a cat who saw everything says nothing.

## How it plays

- Two near-identical pictures side by side; a counter and pips track how
  many differences remain, and found ones are ringed on **both** panels.
- Click either picture to mark a find. Quick successive finds build a combo
  multiplier; wrong clicks cost a heart and five seconds.
- A countdown clock with a shrinking bar (red and ticking under 30 seconds),
  three lantern hints per picture that circle a hiding difference, and a
  magnifier lens for the really sneaky ones. A mirror cursor echoes where
  you are looking in the twin.
- Keyboard hunting too: arrow keys / WASD move a bracket cursor, Tab swaps
  pictures, Space marks the spot. **H** hint · **Z** lens · **P** pause ·
  **M** mute · **R** restart.
- Clear a picture for stars, a time bonus and the next scene; progress and
  best scores are remembered between visits. Fail, and the missed
  differences are revealed as dashed rings so you can study them.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 in a desktop browser. No build step, no
network requests, nothing to download.

## Layout

- `game/index.html` + `game/style.css` — the harbour wall the pictures hang on
- `game/src/scenes/` — one module per picture; each paints both panels and
  lists its differences
- `game/src/state.js` — the rules: scoring, combo, hearts, hints, the clock
- `game/src/render.js` — markers, particles, hint rings, mirror cursor, lens
- `game/src/audio.js` — every sound, synthesised with WebAudio
- `main.ts` — the hand-in program: copies `game/` + `screenshots/` to
  `/output` and writes `dossier.json` via `vendor/makefun-game.ts`

---

<sub>Entered on [make.fun](https://make.fun/?ref=vyqgkf3p&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
