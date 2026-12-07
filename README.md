# Acorn Post — a hand-drawn point and click game

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/bjh33396fan-hash/point-and-click-1207/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/bjh33396fan-hash/point-and-click-1207/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

Pip, the courier mouse of a mouse-sized wood, has until the first snow at
midnight to wake the Old Oak's music box — its winter song tells every burrow
to close its door. Pip still has tonight's post to deliver, and the wood pays
in kind: the magpie trades a silver pin for her letter, Mrs Beetle her old
winding crank for hers, Newt the miller warm cider for his, and the last
parcel in the Acorn Post box goes to the Old Oak itself. Three kindnesses —
cider for Bramble, the first snowdrop for Mrs Beetle, Hoot the owl's lost
scarf carried up to the Oak Crown — earn the best ending.
And the wood remembers what Pip does: ask Bramble the toad
about the box and he says where the key is hidden; try the oak door first and
he teases Pip for it later. Puzzles are solved from the story, not by
combining everything with everything.

- **7 hand-drawn scenes** — the Toadstool Market, the Willow Stream, inside Newt's Mill, the Mill Loft, the Old Oak Door, inside the Oak Hollow, up in the Oak Crown — painted in ink, wash and paper grain, all drawn in code
- **61 hotspots** that look usable: talk, look, take and use, each with its own line
- **18 puzzles**, counted from the data: every item use that changes the story, every step gated behind what someone told Pip, and the button hunt
- **3 lost buttons** — Mr Beetle's brass waistcoat buttons, one glinting somewhere in the market, the mill and the Oak Crown; the ending card counts them
- **7 characters who answer** — Bramble the toad, the magpie on the signpost, Mrs Beetle in her burrow, Newt the miller, Grandad Newt asleep in the mill loft, Hoot the owl and Sheldon the lantern snail; Bramble's lines change with what Pip did
- **14 items, 49 combinations** — three letters and the Oak parcel to deliver, hazel oil, a silver pin, a button key, an old crank, a cider cup, a snowdrop, a red scarf, a honey cake, a roast chestnut, nettle tea; every right use is a story answer, every wrong one gets a reply
- **Four kindnesses** — cider for Bramble, a snowdrop for Mrs Beetle, Hoot's lost scarf, and nettle tea from the tea room to wake Grandad Newt, who has slept through ninety first snows
- **Two secrets** — feed Sheldon the snail a honey cake from the bakery and his cousins light the hollow stairs; take a chestnut from the mill stove to warm Bramble's cold paws
- **A music box mended in three steps** — oil the cogs, replace the missing tooth, wind it with the crank
- **4 endings** — the winter song; *A Perfect Round* when all four deliveries and all four kindnesses were done; the secret *The Whole Wood Sings* when both secrets were found too; or, if the snow clock runs out, *The Snow Came First*
- **The wood comes to listen** — when the box plays, everyone Pip delivered to or helped climbs up into the hollow to hear it
- **A snow clock** — every step costs minutes; midnight is coming

## Play it

Open `game/index.html` in desktop Chrome (or serve `game/` with any static
server). Click to look, talk, take and use. Tab shows every hotspot, number
keys pick a satchel item or a reply, Esc closes a dialogue.

## Entry

Built for the [make.fun best point and click game bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000).
`main.ts` (Node 22) copies `game/` and `screenshots/` to `/output` and writes
the judge's dossier with the vendored `vendor/makefun-game.ts`.
