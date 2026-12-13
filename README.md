# Last Light Lake

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/feifei123111/last-light-lake/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/feifei123111/last-light-lake/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)

Three minutes of dusk on a mountain lake. Eight species, three baits,
one golden carp — and the light is going.

![Charging a cast toward the sweet spot](screenshots/1-cast.jpg)
![A northern pike throws itself clear of the water](screenshots/2-fight.jpg)
![Landing a Ghost Koi](screenshots/3-catch.jpg)

## How to play

Open `game/index.html` in desktop Chrome. No network, no build step.

- **Mouse** — aim. **Hold click / Space** — charge the cast, release to throw.
  Farther, deeper water holds bigger and rarer fish; land in the drifting
  golden **sweet-spot ring** and the lake notices you faster.
- **Wait** — fish drift over to inspect the bobber. Nibbles telegraph the bite.
  When the bobber plunges and the **!** flashes, **click / Space** instantly
  to set the hook. A sub-third-of-a-second reaction is a *perfect hook*
  worth +25% points.
- **Fight** — hold to reel, ease off when the fish surges (strong fish may
  leap clear of the water). Keep line tension inside the brackets: pinned
  in the red and the line snaps; dead slack and the hook shakes loose.
- **1 / 2 / 3** — switch bait: Garden Worm (fast, humble), Copper Lure
  (balanced), Glow Grub (slow, but rarities come to look).
- **G** — field guide · **P** — pause · **M** — mute.

Chain catches to raise the combo multiplier (up to ×5); rare fish buy back
a few seconds of dusk. Fill all eight pages of the field guide for a
2,000-point bonus, then take your grade (S–E) when night falls.

## The lake

| Species | Rarity | Where it lives | Points |
|---|---|---|---|
| Bluegill | Common | shallows, near the dock | 40 |
| Yellow Perch | Common | shallow–mid water | 60 |
| Rainbow Trout | Uncommon | mid-water, longer casts | 130 |
| Largemouth Bass | Uncommon | mid-depth, bad temper | 170 |
| Northern Pike | Rare | far water, leaps when hooked | 300 |
| Channel Catfish | Rare | the deep bottom | 340 |
| Ghost Koi | Epic | far casts, a rumour in rose | 650 |
| Golden Carp | Legendary | far and deep, the lake's elder | 1,500 |

Fish are simulated, not scripted: each one cruises its depth band, decides
whether your bobber is worth inspecting based on distance, bait and hunger,
nibbles, then commits. Size within a species scales points, weight and how
hard it fights.

## Tech

One static file — `game/index.html` (~1,100 lines) — Canvas 2D rendering
with a dusk-to-night palette that slides as the session clock runs down:
sinking sun, rising moon, stars, fireflies, sun-glitter on the water,
swaying reeds, a flickering dock lantern. Every sound is synthesised with
WebAudio (cast whoosh, plops, reel clicks, splashes, a pentatonic music-box
over a filtered-noise lake bed). `main.ts` is the Node 22 hand-in that
copies the game and screenshots out and builds `dossier.json` via
`vendor/makefun-game.ts`.

Built for the [make.fun](https://make.fun/bounty/best-fishing-game-20261213-1200)
best fishing game contest. MIT licensed.
