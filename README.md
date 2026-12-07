# Acorn Post — a hand-drawn point and click game

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/bjh33396fan-hash/point-and-click-1207/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/bjh33396fan-hash/point-and-click-1207/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

Pip, the courier mouse of a mouse-sized wood, has until the first snow at
midnight to wake the Old Oak's music box — its winter song tells every burrow
to close its door. Pip still has tonight's post to deliver, and the wood pays
in kind: the magpie trades a silver pin for her letter, Mrs Beetle her old
winding crank for hers, Newt the miller warm cider for his, and the last
parcel in the Acorn Post box goes to the Old Oak itself. Across the Lily Pond
Queen Clover the bee pays in beeswax, up the hill road Hazel the squirrel in
walnuts, and a letter in a bottle fished from the pond is for Grandad Newt.
Kindnesses, secrets and errands along the way decide which of seven endings
Pip gets. And the wood remembers what Pip does: help someone, or a friend of
theirs, and the next time Pip calls they say what they remember — 25
remembered lines across all ten characters, each marked with a gold
"remembers…" tag — while the satchel strip keeps the wood's list of Pip's
deeds. Puzzles are solved from the story, not by
combining everything with everything.

- **The wood remembers** — 25 remembered lines (Bramble remembers that Pip put the magpie's post first, Queen Clover that Pip poled over the lily pads, Tumble that Pip found his spectacles) and a running list of 21 deeds in the satchel strip
- **13 hand-drawn scenes** — the Toadstool Market, the Acorn Post Office, the Willow Stream, the Lily Pond, the Bee Tree, inside Newt's Mill, the Mill Loft, the Old Oak Door, the Hill Road, Hazel's Nut Store, the Frozen Falls, inside the Oak Hollow, up in the Oak Crown — painted in ink, wash and paper grain, all drawn in code; each place has its own key light (lantern, candle, moon) that warms one side of every character, rims their edge in light and sets a soft shadow at their feet
- **101 hotspots** that look usable: talk, look, take and use, each with its own line
- **32 puzzles**, counted from the data: every item use that changes the story, every step gated behind what someone told Pip, and the button hunt — pole the drifting lily pads into a bridge, salt the frozen gate, light Hazel's dark store, frank the hill-road postbox, find Tumble's spectacles and ring the Frozen Falls
- **3 lost buttons** — Mr Beetle's brass waistcoat buttons, one glinting somewhere in the market, the mill and the Oak Crown; the ending card counts them
- **10 characters who answer** — Bramble the toad, the magpie on the signpost, Mrs Beetle in her burrow, Newt the miller, Grandad Newt asleep in the mill loft, Hoot the owl, Sheldon the lantern snail, Queen Clover the bee, Hazel the squirrel and Tumble the mole, the wood's ice-cutter
- **28 items, 78 combinations** — five letters, a letter in a bottle and the Oak parcel to deliver, hazel oil, a silver pin, a button key, an old crank, a cider cup, a snowdrop, a red scarf, a honey cake, a roast chestnut, nettle tea, tiny mittens, a snow stamp, road salt, rowan berries, a hollow reed, a glowcap, a wax candle, a honey pot, a walnut, round spectacles and an ice chime; every right use is a story answer, every wrong one gets a reply
- **Five kindnesses** — cider for Bramble, a snowdrop for Mrs Beetle, Hoot's lost scarf, nettle tea from the tea room to wake Grandad Newt, who has slept through ninety first snows, and Queen Clover's lost mittens from the post office
- **Three secrets** — feed Sheldon the snail a honey cake from the bakery and his cousins light the hollow stairs; take a chestnut from the mill stove to warm Bramble's cold paws; set Queen Clover's candle in the Oak's knot-hole
- **Four errands** — frank the hill-road postbox with the snowflake stamp, give the snow-mouse rowan-berry eyes, carry Queen Clover's honey to the bakery, and bring Mrs Beetle a walnut for winter
- **A music box mended in three steps** — oil the cogs, replace the missing tooth, wind it with the crank
- **7 endings** — the secret *The Whole Wood Sings* (every delivery, kindness and secret), *A Perfect Round*, *The Last Letter Home*, *A Warm Wood*, *The Early Song*, the plain winter song, or, if the snow clock runs out, *The Snow Came First*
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
