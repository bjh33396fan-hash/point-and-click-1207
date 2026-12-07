// ACORN POST — a hand-drawn point and click game (Node 22, stdlib only).
// It is Pip's first winter as the Acorn Post courier: Mum carried the satchel
// for thirty first snows and gave it to Pip this autumn. Tonight Pip, the
// courier mouse of a mouse-sized wood, has until the first snow at
// midnight to wake the Old Oak's music box, whose winter song tells every
// burrow to close its door. Pip still has tonight's post to deliver, and the
// wood pays in kind: the magpie trades a silver pin for her letter, Mrs Beetle
// her old winding crank for hers, Newt the miller warm cider for his, and
// the last parcel in the Acorn Post box goes to the Old Oak itself; Queen
// Clover the bee across the Lily Pond pays in beeswax, Hazel the squirrel up
// the hill road in walnuts, and a letter in a bottle wakes old memories for
// Grandad Newt. Five kindnesses — cider for Bramble, the first snowdrop for
// Mrs Beetle, Hoot the owl's lost scarf carried up to the Oak Crown, nettle
// tea to wake Grandad Newt, and Queen Clover's lost mittens — earn
// the best endings, and three secrets (a honey cake for the lantern snail,
// a chestnut from the mill stove for Bramble's cold paws, a candle in the
// Oak's knot-hole) unlock the hidden one; let the snow clock run out and the
// snow comes first, and the wood warns Pip at an hour and a half, an hour, half an hour and ten
// minutes to go. And the wood remembers: help someone (or a friend of
// theirs) and they greet Pip with what they remember — 36 remembered lines
// across all twelve characters, marked with a gold "remembers…" tag — while the
// satchel strip keeps the wood's running list of Pip's 25 possible deeds.
// Past the hill road, Tumble the mole squints at the Frozen Falls until Pip
// finds his spectacles; his ice chime makes the falls ring again. Under the
// Oak's roots, in the Root Library, Inkwell the hedgehog has lost his quill;
// bring it back and he gives Pip Mum's last page from the Book of the Wood, so
// Pip's own page can begin beside it. At home in Mum's Burrow by the market,
// Mum's hearth has been cold all week: Pip carries the wood's kindling from the
// post office, lights her fire, and Mum gives Pip her brass acorn seal to press
// under Pip's page — and the ending card names what Pip did.
// The game is this directory's game/ folder: plain static files a desktop
// browser loads offline (game/index.html and its ES modules, no library, no
// network request). This program hands it in: it copies game/ and
// screenshots/ from beside this file to /output and writes
// /output/dossier.json, the summary the judge reads, with the vendored
// make.fun library. Counts (from the data tables in game/src/): 15 scenes,
// 117 hotspot rows, 36 puzzles, 32 items (5 letters, a bottle letter, the Oak
// parcel, hazel oil, silver pin, button key, old crank, cider cup, snowdrop,
// red scarf, honey cake, roast chestnut, nettle tea, tiny mittens, snow stamp,
// road salt, rowan berries, hollow reed, glowcap, wax candle, honey pot,
// walnut, spectacles, ice chime, feather quill, Mum's page, Mum's kindling, Mum's seal), 12 characters who answer (Bramble, the magpie, Mrs Beetle, Newt,
// Grandad Newt, Hoot, Sheldon the lantern snail, Queen Clover the bee, Hazel
// the squirrel, Tumble the mole, Inkwell the hedgehog, Mum), 90 item combinations, 36 remembered lines, 25 deeds, 9 endings,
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
