// Last Light Lake — hand-in entrypoint for make.fun.
//
// The game itself is a single static page (game/index.html). This file
// only packages it: copy game/ and screenshots/ into the output
// directory, then build dossier.json — the bundle the judges read,
// holding the game source as text plus the screenshots as images.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-game.ts';

const root = import.meta.dirname;
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Refuse early if the hand-in is incomplete; a dossier missing its
// game or its screenshots would be rejected anyway, so fail loudly.
const gamePage = join(root, 'game', 'index.html');
const shotsDir = join(root, 'screenshots');
if (!existsSync(gamePage)) throw new Error(`missing game page: ${gamePage}`);
if (!existsSync(shotsDir)) throw new Error(`missing screenshots dir: ${shotsDir}`);

const shots = readdirSync(shotsDir).filter((name) => /\.jpe?g$/i.test(name));
if (shots.length === 0) throw new Error('screenshots/ holds no .jpg files');

mkdirSync(out, { recursive: true });
cpSync(join(root, 'game'), join(out, 'game'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

// Caps mirror the competition kit: generous text room for one rich
// source file, up to four screenshots at 256 KiB apiece.
const dossier = buildDossier(root, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, 'dossier.json'), dossier);

console.log(
  `Last Light Lake packaged into ${out}: game/ + ${shots.length} screenshot(s), ` +
    `dossier.json is ${dossier.byteLength} bytes`,
);
