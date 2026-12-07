// ACORN POST — a hand-drawn point and click game (Node 22, stdlib only).
// Pip, the courier mouse of a mouse-sized wood, has until the first snow at
// midnight to wake the Old Oak's music box, whose winter song tells every
// burrow to close its door. Pip still has tonight's post to deliver, and the
// wood pays in kind: the magpie trades a silver pin for her letter, Mrs Beetle
// her old winding crank for hers, Newt the miller warm cider for his, and
// the last parcel in the Acorn Post box goes to the Old Oak itself. Three
// kindnesses — cider for Bramble, the first snowdrop for Mrs Beetle, and
// Hoot the owl's lost scarf carried up to the Oak Crown — earn
// the best of 4 endings, and two secrets (a honey cake for the lantern snail,
// a chestnut from the mill stove for Bramble's cold paws) unlock the hidden
// one; let the snow clock run out and the snow comes
// first. And the wood remembers: Bramble the toad
// recalls what Pip asked and which door Pip tried first.
// The game is this directory's game/ folder: plain static files a desktop
// browser loads offline (game/index.html and its ES modules, no library, no
// network request). This program hands it in: it copies game/ and
// screenshots/ from beside this file to /output and writes
// /output/dossier.json, the summary the judge reads, with the vendored
// make.fun library. Counts (from the data tables in game/src/): 7 scenes,
// 61 hotspot rows, 18 puzzles, 14 items (3 letters, the Oak parcel, hazel oil, silver
// pin, button key, old crank, cider cup, snowdrop, red scarf, honey cake,
// roast chestnut, nettle tea), 7 characters who answer (Bramble, the magpie, Mrs Beetle,
// Newt, Grandad Newt, Hoot, Sheldon the lantern snail), 49 item combinations, 4 endings,
// and Mr Beetle's 3 lost buttons hidden in three places —
// puzzles solved from the story, not by combining everything with everything.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The gate's own caps: 3–4 screenshots at most 256 KiB, game/ at most 993
// files and 48 MiB, index.html at most 1 MiB, dossier text at most 160 KiB.
try {
  writeFileSync(
    join(out, 'dossier.json'),
    buildDossier(out, {
      text_max_bytes: 163840,
      screenshots: { max: 4, max_bytes: 262144 },
      game_max_files: 993,
      game_max_bytes: 50331648,
      game_path_max_bytes: 1000,
    }),
  );
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
