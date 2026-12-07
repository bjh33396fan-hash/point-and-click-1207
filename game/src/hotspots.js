// ROLE: the things you can point at — one row per hotspot (117 rows across 15 scenes): scene, shape, verb, line.
// Verbs: LOOK (a line of description) · USE (do it, maybe with a selected item)
// TALK (an NPC answers, and remembers) · TAKE (pick it up).
// `when` is a flag test: 'flag' shows the hotspot only while set, '!flag' only
// while unset. `lockedWhen` gates the action behind what someone told Pip.
export const HOTSPOTS = [
  // ---- The Acorn Post Office ----
  {
    id: 'kindlingparcel', scene: 'postoffice', kind: 'use', verb: 'TAKE', label: 'Parcel for Moss',
    shape: { type: 'rect', x: 906, y: 486, w: 120, h: 140 },
    markDy: -40,
    when: '!hearthLit',
    look: 'On top of the parcel stack, a bundle of dry pine tied with red string. The tag says FOR MOSS — WITH THANKS FOR 30 WINTERS.',
    take: 'kindling',
    takeLine: 'Pine kindling for Mum, left by the whole wood. Her hearth has been cold all week — this one is Pip’s to deliver.',
    emptyLine: 'Just parcels for the morning round now.',
  },
  {
    id: 'lostbox', scene: 'postoffice', kind: 'use', verb: 'TAKE', label: 'Lost property',
    shape: { type: 'rect', x: 960, y: 390, w: 160, h: 110 },
    markDy: -50,
    look: 'The lost-property crate: a moss cap, a thimble, odd buttons.',
    take: 'mittens',
    takeLine: 'Tiny knitted mittens, labelled “Q. CLOVER, THE BEE TREE”. Somebody’s paws will be cold tonight.',
    emptyLine: 'Only a moss cap and a thimble left. Nobody has claimed them since spring.',
  },
  {
    id: 'stampdesk', scene: 'postoffice', kind: 'use', verb: 'TAKE', label: 'Stamp desk',
    shape: { type: 'rect', x: 570, y: 334, w: 130, h: 60 },
    markDy: -20,
    look: 'The ink pad and the snowflake stamp.',
    take: 'stamp',
    takeLine: 'The snowflake stamp. Post that is franked with it may travel on the first-snow night.',
    emptyLine: 'Just the ink pad now, purple and a little dry.',
  },
  {
    id: 'postmap', scene: 'postoffice', kind: 'use', verb: 'LOOK', label: 'Map of the wood',
    shape: { type: 'rect', x: 820, y: 90, w: 300, h: 210 },
    look: 'Every stop on Pip’s round: market, Mum’s burrow, post office, willow, pond, Bee Tree, mill, loft, Oak door, Root Library, hill road, nut store, Frozen Falls, hollow and crown. Fifteen places, one night.',
  },
  {
    id: 'pigeonholes', scene: 'postoffice', kind: 'use', verb: 'LOOK', label: 'Pigeonholes',
    shape: { type: 'rect', x: 380, y: 110, w: 380, h: 220 },
    look: 'Twenty-four pigeonholes, all empty but for old cards. Tonight’s post is already in Pip’s satchel — five letters, and the Oak parcel waits in the box by the door.',
  },
  {
    id: 'postcalendar', scene: 'postoffice', kind: 'use', verb: 'LOOK', label: 'Calendar',
    shape: { type: 'rect', x: 150, y: 120, w: 130, h: 160 },
    markDy: -64, // marker on the red header, its tag above the calendar
    look: 'Tonight is circled twice in red: FIRST SNOW — WAKE THE BOX.',
  },
  {
    id: 'postscale', scene: 'postoffice', kind: 'use', verb: 'LOOK', label: 'Letter scale', minor: true,
    shape: { type: 'rect', x: 400, y: 330, w: 100, h: 56 },
    look: 'A brass scale for weighing post. A parcel heavier than a hazelnut costs two stamps.',
  },
  {
    id: 'postkettle', scene: 'postoffice', kind: 'use', verb: 'LOOK', label: 'Kettle', minor: true,
    shape: { type: 'rect', x: 1160, y: 330, w: 100, h: 160 },
    look: 'The office kettle, always on. Pip has no time for tea tonight.',
  },
  // ---- The Lily Pond ----
  {
    id: 'lilypads', scene: 'pond', kind: 'use', verb: 'USE', label: 'Drifting lily pads',
    shape: { type: 'ellipse', x: 640, y: 400, rx: 220, ry: 48 },
    look: 'Big enough for a mouse to stand on — but they have drifted apart. Something long could pole them into a line.',
  },
  {
    id: 'reedbed', scene: 'pond', kind: 'use', verb: 'TAKE', label: 'Reed bed',
    shape: { type: 'rect', x: 60, y: 300, w: 170, h: 200 },
    look: 'Tall reeds, brown-tipped and stiff with frost.',
    take: 'reed',
    takeLine: 'Pip snaps off a hollow reed, twice as long as a mouse. A good pole.',
    emptyLine: 'Plenty more reeds, but one pole is enough.',
  },
  {
    id: 'pondbottle', scene: 'pond', kind: 'use', verb: 'TAKE', label: 'Bobbing bottle',
    shape: { type: 'ellipse', x: 900, y: 478, rx: 46, ry: 26 },
    when: '!hasBottle',
    look: 'A bottle bobbing at the edge, a rolled letter inside.',
    take: 'bottle',
    takeLine: 'A letter in a bottle, washed down from the Big Pond: “For Captain Newt, the Mill Loft”. Post is post!',
  },
  {
    id: 'pondglow', scene: 'pond', kind: 'use', verb: 'TAKE', label: 'Glowcaps',
    shape: { type: 'rect', x: 280, y: 450, w: 110, h: 60 },
    look: 'Glowcaps on the bank, shining blue-green.',
    take: 'glowcap',
    takeLine: 'Pip picks one glowcap. It will glow all night in any lamp.',
    emptyLine: 'The rest are too small to light anything.',
  },
  {
    id: 'jetty', scene: 'pond', kind: 'use', verb: 'LOOK', label: 'Little jetty',
    shape: { type: 'rect', x: 960, y: 400, w: 240, h: 50 },
    look: 'The frog ferry’s jetty. The ferry stopped for winter last week; the sign says “BACK AT SPRING SONG”.',
  },
  {
    id: 'iceedge', scene: 'pond', kind: 'use', verb: 'LOOK', label: 'Thin ice', minor: true,
    shape: { type: 'ellipse', x: 330, y: 350, rx: 90, ry: 22 },
    look: 'Ice creeping in from the edges. By morning the whole pond will be a skating rink.',
  },
  {
    id: 'dragonfly', scene: 'pond', kind: 'use', verb: 'LOOK', label: 'Dragonfly', minor: true,
    shape: { type: 'rect', x: 740, y: 250, w: 60, h: 44 },
    look: 'A dragonfly with a glow-bead, the pond’s night watchman.',
  },
  // ---- The Bee Tree ----
  {
    id: 'bee', scene: 'beetree', kind: 'talk', verb: 'TALK', label: 'Queen Clover',
    shape: { type: 'rect', x: 720, y: 300, w: 140, h: 150 },
    markDy: -96,
    look: 'Queen Clover, queen of the Bee Tree, shivering on her doorstep.',
  },
  {
    id: 'hivedoor', scene: 'beetree', kind: 'use', verb: 'LOOK', label: 'Hive door',
    shape: { type: 'ellipse', x: 610, y: 245, rx: 62, ry: 58 },
    look: 'A round door of old wax, frosted at the edges. The bees inside are humming to keep warm.',
  },
  {
    id: 'honeycomb', scene: 'beetree', kind: 'use', verb: 'LOOK', label: 'Honeycomb window',
    shape: { type: 'rect', x: 900, y: 140, w: 180, h: 160 },
    look: 'Every cell full and capped. The Bee Tree is ready for winter — all but its queen.',
  },
  {
    id: 'beeboard', scene: 'beetree', kind: 'use', verb: 'LOOK', label: 'Notice board',
    shape: { type: 'rect', x: 360, y: 260, w: 122, h: 80 },
    markDy: -46, // marker on the board's top edge, so its writing stays readable
    look: '“THE BEE TREE · Q. CLOVER · honey by appointment.” Underneath, in small writing: “and kindness”.',
  },
  {
    id: 'clover', scene: 'beetree', kind: 'use', verb: 'LOOK', label: 'Frosted clover', minor: true,
    shape: { type: 'rect', x: 240, y: 480, w: 200, h: 60 },
    look: 'The last clover of the year, white with frost.',
  },
  // ---- The Hill Road ----
  {
    id: 'gate', scene: 'hillroad', kind: 'use', verb: 'USE', label: 'Frozen gate',
    shape: { type: 'rect', x: 1040, y: 290, w: 160, h: 160 },
    when: '!gateOpen',
    look: 'Hazel’s gate. The latch has frozen into one lump of ice.',
  },
  {
    id: 'gateopen', scene: 'hillroad', kind: 'use', verb: 'LOOK', label: 'Open gate',
    shape: { type: 'rect', x: 1040, y: 290, w: 160, h: 160 },
    when: 'gateOpen',
    look: 'The gate hangs open. The path climbs up to Hazel’s lit window.',
  },
  {
    id: 'saltbin', scene: 'hillroad', kind: 'use', verb: 'TAKE', label: 'Road-salt bin',
    shape: { type: 'rect', x: 300, y: 384, w: 120, h: 96 },
    markDy: -50,
    look: 'The hill road’s salt bin.',
    take: 'salt',
    takeLine: 'A pinch of road salt in a twist of paper. Salt eats ice.',
    emptyLine: 'Salt for the whole hill road. Pip takes only what one latch needs.',
  },
  {
    id: 'hillpostbox', scene: 'hillroad', kind: 'use', verb: 'USE', label: 'Hill-road postbox',
    shape: { type: 'rect', x: 516, y: 330, w: 96, h: 160 },
    markDy: -56,
    look: 'The hill-road postbox. Its flag is down: no franked post, so tomorrow’s collection will pass it by.',
  },
  {
    id: 'rowan', scene: 'hillroad', kind: 'use', verb: 'TAKE', label: 'Rowan bush',
    shape: { type: 'rect', x: 690, y: 250, w: 180, h: 200 },
    look: 'A rowan bush, red with berries.',
    take: 'berries',
    takeLine: 'A sprig of rowan berries, bright as buttons.',
    emptyLine: 'The rest are for the birds.',
  },
  {
    id: 'snowmouse', scene: 'hillroad', kind: 'use', verb: 'USE', label: 'Snow-mouse',
    shape: { type: 'rect', x: 886, y: 330, w: 100, h: 166 },
    markDy: 50, // marker on the body, so the face (or the missing face) shows
    look: 'Somebody started a snow-mouse and ran home before giving it a face.',
  },
  {
    id: 'milestone', scene: 'hillroad', kind: 'use', verb: 'LOOK', label: 'Milestone', minor: true,
    shape: { type: 'rect', x: 160, y: 404, w: 80, h: 90 },
    look: 'OAK ½ · NUTS ¼. In mouse miles, which are very short.',
  },
  {
    id: 'sledge', scene: 'hillroad', kind: 'use', verb: 'LOOK', label: 'Sledge', minor: true,
    shape: { type: 'rect', x: 620, y: 516, w: 166, h: 46 },
    look: 'A red sledge. Tomorrow, when the snow is deep, the whole wood will slide down this road.',
  },
  // ---- The Frozen Falls ----
  {
    id: 'falls', scene: 'falls', kind: 'use', verb: 'USE', label: 'Frozen falls',
    shape: { type: 'rect', x: 572, y: 80, w: 236, h: 380 },
    look: 'The whole waterfall froze in one night. It hangs silent, like a held breath.',
  },
  {
    id: 'mole', scene: 'falls', kind: 'talk', verb: 'TALK', label: 'Tumble the mole',
    shape: { type: 'rect', x: 850, y: 360, w: 104, h: 156 },
    markDy: -90,
    look: 'Tumble the mole, the wood’s ice-cutter, squinting at nothing.',
  },
  {
    id: 'snowbank', scene: 'falls', kind: 'use', verb: 'TAKE', label: 'Glint in the snowbank',
    shape: { type: 'rect', x: 110, y: 450, w: 170, h: 50 },
    when: '!moleSees',
    look: 'Something round and brass glints in the snow.',
    take: 'specs',
    takeLine: 'A pair of round brass spectacles, half buried. Somebody here must be squinting.',
    emptyLine: 'Just snow now, and a little spectacle-shaped hollow.',
  },
  {
    id: 'molehill', scene: 'falls', kind: 'use', verb: 'LOOK', label: 'Tumble’s molehill',
    shape: { type: 'rect', x: 1130, y: 392, w: 140, h: 108 },
    look: 'T. MOLE · ICE. A round door in a snowy molehill, its lamp lit for visitors.',
  },
  {
    id: 'icesledge', scene: 'falls', kind: 'use', verb: 'LOOK', label: 'Ice sledge', minor: true,
    shape: { type: 'rect', x: 960, y: 460, w: 120, h: 96 },
    look: 'Blocks of clear ice, cut for the wood’s cold-stores. Tumble cuts them by feel.',
  },
  {
    id: 'icepool', scene: 'falls', kind: 'use', verb: 'LOOK', label: 'Iced pool', minor: true,
    shape: { type: 'rect', x: 420, y: 500, w: 400, h: 64 },
    look: 'The pool under the falls, frozen glass-smooth. Skate marks loop across it.',
  },
  {
    id: 'icicles', scene: 'falls', kind: 'use', verb: 'LOOK', label: 'Icicles', minor: true,
    shape: { type: 'rect', x: 336, y: 120, w: 230, h: 70 },
    look: 'A fringe of icicles along the cliff, each one longer than Pip.',
  },
  // ---- Mum's Burrow ----
  {
    id: 'mum', scene: 'home', kind: 'talk', verb: 'TALK', label: 'Mum',
    shape: { type: 'rect', x: 772, y: 320, w: 150, h: 200 },
    markDy: -104,
    look: 'Moss, Pip’s mum: thirty first snows on the Acorn Post round, and paws too stiff this winter to carry the satchel.',
  },
  {
    id: 'hearth', scene: 'home', kind: 'use', verb: 'USE', label: 'The hearth',
    shape: { type: 'rect', x: 300, y: 250, w: 220, h: 240 },
    markDy: -30,
    look: 'The hearth Pip grew up beside, gone to grey ash. Mum couldn’t carry the kindling home this year.',
    after: { flag: 'hearthLit', line: 'The fire crackles in the old stones again. The whole burrow smells of birch bark and Mum’s mint tea.' },
  },
  {
    id: 'notches', scene: 'home', kind: 'use', verb: 'LOOK', label: 'Notches by the door',
    shape: { type: 'rect', x: 222, y: 230, w: 54, h: 250 },
    look: 'Thirty little notches cut in the door post, one for every first snow Mum carried the post. Low down, a fresh pencil line: PIP, this autumn.',
  },
  {
    id: 'pipbed', scene: 'home', kind: 'use', verb: 'LOOK', label: 'Pip’s little bed',
    shape: { type: 'rect', x: 1074, y: 404, w: 190, h: 110 },
    look: 'Pip’s bed under the round window. The quilt is stitched from thirty winters of Mum’s old envelopes, every stamp still on.',
  },
  {
    id: 'mantel', scene: 'home', kind: 'use', verb: 'LOOK', label: 'Mum’s mantel', minor: true,
    shape: { type: 'rect', x: 290, y: 176, w: 240, h: 64 },
    look: 'A painted acorn of young Moss with her first satchel, a cracked cup of pencils and an empty brass seal box.',
  },
  {
    id: 'homewindow', scene: 'home', kind: 'use', verb: 'LOOK', label: 'Round window', minor: true,
    shape: { type: 'rect', x: 580, y: 60, w: 140, h: 120 },
    look: 'Snow-light over the market. From here Mum used to watch for the Oak to light up on first-snow night.',
  },
  {
    id: 'coathooks', scene: 'home', kind: 'use', verb: 'LOOK', label: 'Coat hooks', minor: true,
    shape: { type: 'rect', x: 40, y: 150, w: 150, h: 100 },
    look: 'Mum’s old blue courier coat, patched at both elbows, and an empty hook where her satchel hung for thirty winters.',
  },
  {
    id: 'knitting', scene: 'home', kind: 'use', verb: 'LOOK', label: 'Knitting basket', minor: true,
    shape: { type: 'rect', x: 940, y: 470, w: 110, h: 70 },
    look: 'Half a red scarf on the needles — the same red as Pip’s. Mum knits one every winter, for whoever is out in the cold.',
  },
  // ---- The Root Library ----
  {
    id: 'inkwell', scene: 'library', kind: 'talk', verb: 'TALK', label: 'Inkwell the hedgehog',
    shape: { type: 'rect', x: 790, y: 340, w: 150, h: 170 },
    markDy: -96,
    look: 'Inkwell the hedgehog, keeper of the Book of the Wood, patting his pockets for something.',
  },
  {
    id: 'book', scene: 'library', kind: 'use', verb: 'USE', label: 'The Book of the Wood',
    shape: { type: 'rect', x: 470, y: 290, w: 200, h: 160 },
    markDy: -40,
    look: 'The Book of the Wood, open on its root lectern: every first snow, every courier, every kindness, in a hundred hands.',
  },
  {
    id: 'quillroots', scene: 'library', kind: 'use', verb: 'TAKE', label: 'Feather in the roots',
    shape: { type: 'rect', x: 1060, y: 250, w: 150, h: 80 },
    when: '!inkwellQuill',
    look: 'A long pale feather, caught in the roots of the ceiling, its tip dark with ink.',
    take: 'quill',
    takeLine: 'An owl feather cut to a quill, its nib still wet. Somebody here writes with this.',
    emptyLine: 'Just roots now, and a blue-black drip of ink.',
  },
  {
    id: 'courierledgers', scene: 'library', kind: 'use', verb: 'LOOK', label: 'Couriers’ shelf',
    shape: { type: 'rect', x: 60, y: 120, w: 250, h: 150 },
    look: 'Thin ledgers stamped with acorns: every Acorn Post courier there has ever been. The newest says MOSS · 30 WINTERS. Mum.',
  },
  {
    id: 'rootwindow', scene: 'library', kind: 'use', verb: 'LOOK', label: 'Root window', minor: true,
    shape: { type: 'rect', x: 860, y: 60, w: 170, h: 120 },
    look: 'A round window up at moss level. Boots of passing beetles, and the first flakes drifting past the moon.',
  },
  {
    id: 'readingcandles', scene: 'library', kind: 'use', verb: 'LOOK', label: 'Reading candles', minor: true,
    shape: { type: 'rect', x: 690, y: 200, w: 90, h: 120 },
    look: 'Bee Tree beeswax, a gift from Queen Clover every autumn. The library smells of honey and old paper.',
  },
  {
    id: 'librarymap', scene: 'library', kind: 'use', verb: 'LOOK', label: 'Inkwell’s map', minor: true,
    shape: { type: 'rect', x: 340, y: 120, w: 110, h: 120 },
    look: 'The wood in brown ink, fifteen places, with a dotted line for the courier’s round. Someone has drawn a tiny mouse at the start — beside a burrow marked MUM.',
  },
  // ---- Hazel's Nut Store ----
  {
    id: 'hazel', scene: 'nutstore', kind: 'talk', verb: 'TALK', label: 'Hazel the squirrel',
    shape: { type: 'rect', x: 760, y: 310, w: 170, h: 190 },
    markDy: -100,
    look: 'Hazel the squirrel, counting walnuts in the dark.',
  },
  {
    id: 'acornlamp', scene: 'nutstore', kind: 'use', verb: 'USE', label: 'Acorn lamp',
    shape: { type: 'rect', x: 560, y: 120, w: 80, h: 90 },
    look: 'Hazel’s acorn lamp, cold and dark. Its glowcap burned out yesterday.',
  },
  {
    id: 'shelves', scene: 'nutstore', kind: 'use', verb: 'LOOK', label: 'Nut shelves',
    shape: { type: 'rect', x: 120, y: 100, w: 380, h: 250 },
    look: 'Jars and sacks, every one labelled in Hazel’s tidy paw: enough for the longest winter.',
  },
  {
    id: 'winterlist', scene: 'nutstore', kind: 'use', verb: 'LOOK', label: 'Winter list',
    shape: { type: 'rect', x: 1000, y: 150, w: 120, h: 150 },
    markDy: -70,
    look: 'Everything ticked but two: “walnuts 12” and “a letter from brother Filbert”.',
  },
  {
    id: 'nutlift', scene: 'nutstore', kind: 'use', verb: 'LOOK', label: 'Basket lift',
    shape: { type: 'rect', x: 1166, y: 230, w: 90, h: 134 },
    look: 'A basket on a rope, for hauling nuts up to the high store. Hazel rides it down when she is late.',
  },
  {
    id: 'nutcracker', scene: 'nutstore', kind: 'use', verb: 'LOOK', label: 'Nutcracker', minor: true,
    shape: { type: 'rect', x: 426, y: 404, w: 90, h: 96 },
    look: 'A nutcracker made from two bent nails. Hazel never uses it — she has teeth.',
  },
  // ---- The Mill Loft ----
  {
    id: 'grandad', scene: 'loft', kind: 'talk', verb: 'TALK', label: 'Grandad Newt',
    shape: { type: 'rect', x: 560, y: 360, w: 170, h: 150 },
    markDy: -110,
    look: 'Grandad Newt, asleep in a flour sack.',
  },
  {
    id: 'loftwindow', scene: 'loft', kind: 'use', verb: 'LOOK', label: 'Round window',
    shape: { type: 'ellipse', x: 940, y: 210, rx: 90, ry: 90 },
    look: 'From up here the whole stream glitters. The first flakes are drifting past the glass.',
  },
  {
    id: 'trunk', scene: 'loft', kind: 'use', verb: 'LOOK', label: 'Old sea trunk',
    shape: { type: 'rect', x: 140, y: 400, w: 170, h: 100 },
    look: 'Grandad’s trunk, stickered with ports: TADPOLE BAY, REED HARBOUR, THE BIG POND. He was a sailor once.',
  },
  {
    id: 'herbs', scene: 'loft', kind: 'use', verb: 'LOOK', label: 'Drying herbs',
    shape: { type: 'rect', x: 330, y: 70, w: 230, h: 90 },
    markDy: 46,
    look: 'Bunches of mint, thyme and nettle drying on the beam. The whole loft smells of summer.',
  },
  {
    id: 'boatmodel', scene: 'loft', kind: 'use', verb: 'LOOK', label: 'Model boat',
    shape: { type: 'rect', x: 380, y: 300, w: 130, h: 90 },
    look: 'A walnut-shell boat in a bottle, rigged with spider silk. Its name is painted on the side: PIP. Grandad named it after the last courier who visited.',
  },
  {
    id: 'lofttoys', scene: 'loft', kind: 'use', verb: 'LOOK', label: 'Toy box', minor: true,
    shape: { type: 'rect', x: 800, y: 440, w: 110, h: 70 },
    look: 'Newt’s old toys: a pinecone top, a spool cart, a wooden frog that hops if you press its back.',
  },
  {
    id: 'loftsacks', scene: 'loft', kind: 'use', verb: 'LOOK', label: 'Grain sacks', minor: true,
    shape: { type: 'rect', x: 60, y: 210, w: 120, h: 120 },
    look: 'Seed for spring planting, tied with red string. Grandad counts them every morning — in his sleep.',
  },
  // ---- Mr Beetle's three lost waistcoat buttons, hidden one each in three
  // places (minor: no label in screenshots; collect sets a flag, no item) ----
  {
    id: 'button1', scene: 'market', kind: 'use', verb: 'TAKE', label: 'Something brass', minor: true,
    shape: { type: 'ellipse', x: 300, y: 560, rx: 18, ry: 14 },
    collect: 'button1', when: '!button1',
    look: 'A brass button with a tiny beetle stamped on it — one of Mr Beetle’s lost waistcoat buttons!',
  },
  {
    id: 'button2', scene: 'mill', kind: 'use', verb: 'TAKE', label: 'Something brass', minor: true,
    shape: { type: 'ellipse', x: 1120, y: 548, rx: 18, ry: 14 },
    collect: 'button2', when: '!button2',
    look: 'Another beetle button, half buried in flour dust under the bins.',
  },
  {
    id: 'button3', scene: 'crown', kind: 'use', verb: 'TAKE', label: 'Something brass', minor: true,
    shape: { type: 'ellipse', x: 1000, y: 566, rx: 18, ry: 14 },
    collect: 'button3', when: '!button3',
    look: 'A beetle button wedged in the bark. The wind must have carried it all the way up here.',
  },
  // ---- Inside the Mill ----
  {
    id: 'stove', scene: 'mill', kind: 'use', verb: 'TAKE', label: 'Acorn stove',
    shape: { type: 'rect', x: 340, y: 300, w: 140, h: 200 },
    markDy: -40,
    look: 'Newt’s acorn stove, roaring. A pan of chestnuts pops on top.',
    take: 'chestnut',
    takeLine: 'Newt calls in from the bank: “Take a chestnut, Pip — Bramble’s paws are always cold on the first-snow night.”',
    emptyLine: 'One chestnut left in the pan, for Newt’s own supper.',
  },
  {
    id: 'millstones', scene: 'mill', kind: 'use', verb: 'LOOK', label: 'Millstones',
    shape: { type: 'ellipse', x: 640, y: 430, rx: 150, ry: 56 },
    markDy: -60,
    look: 'The millstones grind slower and slower. When the wheel freezes at midnight, they will sleep till spring.',
  },
  {
    id: 'gears', scene: 'mill', kind: 'use', verb: 'LOOK', label: 'Wooden gears',
    shape: { type: 'ellipse', x: 660, y: 140, rx: 150, ry: 70 },
    look: 'Gears carved by Newt’s great-grandmother. Every tooth has a burrow’s name scratched on it.',
  },
  {
    id: 'ledger', scene: 'mill', kind: 'use', verb: 'LOOK', label: 'Order ledger',
    shape: { type: 'rect', x: 220, y: 380, w: 110, h: 50 },
    markDy: -24,
    look: 'Tonight’s page: “Flour for the feast after the song — enough for everyone, and one honey cake for whoever is late.” The wood remembers who comes.',
  },
  {
    id: 'bins', scene: 'mill', kind: 'use', verb: 'LOOK', label: 'Flour bins',
    shape: { type: 'rect', x: 836, y: 404, w: 220, h: 106 },
    look: 'Three bins: OAK, WILLOW, BURROW. A scoop sits in WILLOW, still warm from Newt’s paw.',
  },
  {
    id: 'millview', scene: 'mill', kind: 'use', verb: 'LOOK', label: 'Wheel window',
    shape: { type: 'rect', x: 1000, y: 140, w: 180, h: 160 },
    look: 'Through the glass the wheel turns, glittering. Ice is creeping up the paddles one by one.',
  },
  {
    id: 'ladder', scene: 'mill', kind: 'use', verb: 'LOOK', label: 'Loft ladder',
    shape: { type: 'rect', x: 1192, y: 300, w: 72, h: 190 },
    markDy: 20,
    look: 'The ladder up to the loft, where Newt’s grandad sleeps in a flour sack. He has slept through every first snow for ninety years.',
  },
  {
    id: 'sieves', scene: 'mill', kind: 'use', verb: 'LOOK', label: 'Sieves', minor: true,
    shape: { type: 'rect', x: 150, y: 100, w: 175, h: 95 },
    look: 'Three sieves, coarse to fine. The finest is for the flour that makes the honey cakes.',
  },
  {
    id: 'milllamp', scene: 'mill', kind: 'use', verb: 'LOOK', label: 'Glowcap lamp', minor: true,
    shape: { type: 'rect', x: 446, y: 80, w: 48, h: 46 },
    look: 'Flour dust drifts through the glowcap light like slow snow.',
  },
  // ---- Small looks around the scenes (minor: labelled on hover and Tab) ----
  {
    id: 'bakery', scene: 'market', kind: 'use', verb: 'TAKE', label: 'Mrs Crumb’s bakery', minor: true,
    shape: { type: 'rect', x: 530, y: 330, w: 70, h: 88 },
    look: 'Mrs Crumb’s bakery, warm as an oven. A honey cake cools on the sill.',
    take: 'cake',
    takeLine: '“For the courier!” Mrs Crumb pushes a honey cake through the window. “Somebody up the cap looks hungry.”',
    emptyLine: 'The window smells of honey. Mrs Crumb is kneading tomorrow’s loaves.',
  },
  {
    id: 'tearoom', scene: 'market', kind: 'use', verb: 'TAKE', label: 'Tea room', minor: true,
    shape: { type: 'rect', x: 720, y: 300, w: 80, h: 80 },
    look: 'The tea room’s last pot of the year steams on the step. Nobody wants to go home before the song.',
    take: 'tea',
    takeLine: 'Miss Thimble pours a cup of strong nettle tea. “Strong enough to wake a newt who sleeps through snow, dear. Take it.”',
    emptyLine: 'The tea room’s last pot of the year steams on the step. Nobody wants to go home before the song.',
  },
  {
    id: 'snail', scene: 'market', kind: 'talk', verb: 'TALK', label: 'Sheldon the lantern snail', minor: true,
    shape: { type: 'rect', x: 672, y: 206, w: 64, h: 40 },
    look: 'A snail whose shell glows like a lantern.',
  },
  {
    id: 'willowdoor', scene: 'willow', kind: 'use', verb: 'LOOK', label: 'Round willow door', minor: true,
    shape: { type: 'rect', x: 92, y: 405, w: 66, h: 70 },
    look: 'The willow’s own front door. A note on it: “Gone to the music box. Back after the song.”',
  },
  {
    id: 'swing', scene: 'willow', kind: 'use', verb: 'USE', label: 'Acorn-cap swing', minor: true,
    shape: { type: 'ellipse', x: 293, y: 376, rx: 40, ry: 16 },
    look: 'A swing with an acorn cap for a seat.',
    useLine: 'Pip swings once, high over the water — wheee — and hops off. No time, no time.',
  },
  {
    id: 'willowlamp', scene: 'willow', kind: 'use', verb: 'LOOK', label: 'Glowcap lamp', minor: true,
    shape: { type: 'rect', x: 212, y: 262, w: 40, h: 40 },
    look: 'A glowcap hung on a strand. Newt lights one every winter night so nobody misses the stones.',
  },
  {
    id: 'cattails', scene: 'willow', kind: 'use', verb: 'LOOK', label: 'Cattails', minor: true,
    shape: { type: 'rect', x: 466, y: 430, w: 34, h: 78 },
    look: 'Cattails, fluffed and frosty. A dragonfly sleeps on one, folded up for winter.',
  },
  {
    id: 'barrow', scene: 'oakdoor', kind: 'use', verb: 'LOOK', label: 'Post barrow', minor: true,
    shape: { type: 'rect', x: 770, y: 505, w: 130, h: 70 },
    look: 'Pip’s barrow, full of sacks for tomorrow. Tonight there is only the satchel.',
  },
  {
    id: 'log', scene: 'oakdoor', kind: 'use', verb: 'LOOK', label: 'Frosted log', minor: true,
    shape: { type: 'rect', x: 1040, y: 594, w: 220, h: 40 },
    look: 'A fallen branch furred with frost. Something small is snoring inside it.',
  },
  {
    id: 'jars', scene: 'hollow', kind: 'use', verb: 'LOOK', label: 'Jar shelf', minor: true,
    shape: { type: 'rect', x: 60, y: 150, w: 240, h: 80 },
    look: 'Jars of honey, elderberry, moss-ink and dew. The Old Oak’s pantry, kept by everyone.',
  },
  {
    id: 'ceilinglamp', scene: 'hollow', kind: 'use', verb: 'LOOK', label: 'Glowcap ceiling lamp', minor: true,
    shape: { type: 'rect', x: 350, y: 80, w: 60, h: 50 },
    look: 'A glowcap hung from a root in the ceiling. It brightens when the music plays.',
  },
  {
    id: 'crownlantern', scene: 'crown', kind: 'use', verb: 'LOOK', label: 'Branch lantern', minor: true,
    shape: { type: 'rect', x: 212, y: 416, w: 40, h: 12 + 40 },
    look: 'Hoot’s lantern. She trims it once a year, on the night of the first snow.',
  },
  {
    id: 'woodbelow', scene: 'crown', kind: 'use', verb: 'LOOK', label: 'The wood below', minor: true,
    shape: { type: 'rect', x: 280, y: 380, w: 140, h: 60 },
    look: 'Every burrow window lit, waiting. From up here the whole wood looks like a box of fireflies.',
  },
  // ---- The Toadstool Market ----
  {
    id: 'bramble', scene: 'market', kind: 'talk', verb: 'TALK', label: 'Bramble the toad',
    shape: { type: 'rect', x: 170, y: 330, w: 160, h: 165 },
    markDy: -80, // marker on the stall stem above his head: the tag never hides his face
    look: 'Bramble has sold hazel oil from the same toadstool for forty winters. He remembers every mouse who ever bought a drop.',
  },
  {
    id: 'cart', scene: 'market', kind: 'use', verb: 'LOOK', label: 'Nut cart', minor: true,
    shape: { type: 'rect', x: 340, y: 390, w: 120, h: 100 },
    markDy: -40, // marker on the nut sacks, tag clear of the drawer's tag
    look: 'Bramble’s cart: sacks of hazelnuts, a tiny brass scale, and a drawer with a toad-sized latch.',
  },
  {
    id: 'drawer', scene: 'market', kind: 'use', verb: 'USE', label: 'Cart drawer',
    shape: { type: 'rect', x: 466, y: 424, w: 72, h: 60 },
    look: 'A little drawer under the cart. It smells of hazel and honey.',
    take: 'oil',
    takeLine: 'Inside, just where Bramble said: a thimble of hazel oil, still warm.',
    lockedLine: 'Latched. That is Bramble’s drawer — ask him about the music box first.',
    lockedWhen: '!askedBox',
    emptyLine: 'Empty now — the hazel oil is in your satchel.',
  },
  {
    id: 'puddle', scene: 'market', kind: 'use', verb: 'LOOK', label: 'Rain puddle', minor: true,
    shape: { type: 'ellipse', x: 880, y: 470, rx: 104, ry: 30 },
    look: 'A rain puddle as wide as a pond to a mouse. Wet magpie footprints lead from it to the signpost.',
  },
  {
    id: 'magpie', scene: 'market', kind: 'talk', verb: 'TALK', label: 'Magpie on the signpost',
    shape: { type: 'rect', x: 965, y: 190, w: 110, h: 120 },
    look: 'A magpie who collects everything that shines. She has dropped more than she has kept.',
  },
  {
    id: 'glowcaps', scene: 'market', kind: 'use', verb: 'LOOK', label: 'Glowcap cluster',
    shape: { type: 'ellipse', x: 700, y: 430, rx: 70, ry: 50 },
    markDx: 40, // tag shifted right, clear of Pip's ears
    look: 'Glowcaps: mushrooms that shine softly at dusk. They dim a little more with every minute before the snow.',
  },
  // ---- The Willow Stream ----
  {
    id: 'newt', scene: 'willow', kind: 'talk', verb: 'TALK', label: 'Newt the miller',
    shape: { type: 'rect', x: 500, y: 360, w: 120, h: 130 },
    markDy: -78, // marker above his floury cap
    look: 'Newt has milled acorn flour on this stream since he was a tadpole. Flour on his nose, flour on his tail.',
  },
  {
    id: 'wheel', scene: 'willow', kind: 'use', verb: 'LOOK', label: 'Mill wheel',
    shape: { type: 'ellipse', x: 800, y: 400, rx: 80, ry: 80 },
    look: 'The mill wheel turns and turns. Ice is already lacing its paddles — by midnight it will stop.',
  },
  {
    id: 'millwindow', scene: 'willow', kind: 'use', verb: 'LOOK', label: 'Mill window',
    shape: { type: 'rect', x: 945, y: 290, w: 80, h: 70 },
    look: 'Inside: sacks of flour stacked to the rafters, and a kettle of cider on the stove.',
  },
  {
    id: 'sacks', scene: 'willow', kind: 'use', verb: 'LOOK', label: 'Flour sacks',
    shape: { type: 'rect', x: 1010, y: 410, w: 80, h: 64 },
    markDy: -10,
    look: 'Acorn flour, sacked for winter. Each sack has a burrow name on it — the whole wood eats from this mill.',
  },
  {
    id: 'snowdrops', scene: 'willow', kind: 'use', verb: 'TAKE', label: 'Snowdrops',
    shape: { type: 'rect', x: 395, y: 425, w: 80, h: 60 },
    look: 'The first snowdrops of the year, nodding on the bank.',
    take: 'snowdrop',
    takeLine: 'You pick one snowdrop and tuck it in the satchel. Newt says they come up the night before the snow.',
    emptyLine: 'One is plenty. Leave the rest for the bees in spring.',
  },
  {
    id: 'boat', scene: 'willow', kind: 'use', verb: 'LOOK', label: 'Walnut boat',
    shape: { type: 'ellipse', x: 360, y: 548, rx: 56, ry: 22 },
    look: 'A walnut-shell boat tied to a reed. Newt rows flour across in it every morning.',
  },
  {
    id: 'stones', scene: 'willow', kind: 'use', verb: 'LOOK', label: 'Stepping stones',
    shape: { type: 'ellipse', x: 170, y: 552, rx: 90, ry: 24 },
    markDx: -20,
    look: 'Stepping stones across the stream. The far bank is already white with frost.',
  },
  // ---- The Old Oak Door ----
  {
    id: 'door', scene: 'oakdoor', kind: 'use', verb: 'USE', label: 'Round oak door',
    shape: { type: 'rect', x: 580, y: 250, w: 130, h: 230 },
    when: '!doorOpen',
    look: 'A round door in the oak, painted green long ago. The keyhole is shaped like a button.',
    lockedLine: 'Locked tight. Bramble would know where the key is — if you asked him.',
    lockedWhen: '!askedBox',
  },
  {
    id: 'doorOpen', scene: 'oakdoor', kind: 'use', verb: 'USE', label: 'Open oak door',
    shape: { type: 'rect', x: 580, y: 250, w: 130, h: 230 },
    when: 'doorOpen',
    look: 'Warm air and the smell of old wood. Stairs curl up into the hollow.',
  },
  {
    id: 'bell', scene: 'oakdoor', kind: 'use', verb: 'USE', label: 'Acorn bell',
    shape: { type: 'rect', x: 860, y: 170, w: 70, h: 180 },
    look: 'An acorn-cap bell on a twist of grass. The whole wood hears it.',
    useLine: 'You ring it. Ding — and every burrow in the wood blinks a light on.',
  },
  {
    id: 'steps', scene: 'oakdoor', kind: 'use', verb: 'TAKE', label: 'Third toadstool step',
    shape: { type: 'rect', x: 540, y: 472, w: 220, h: 36 },
    when: '!hasKey',
    look: 'Three little toadstools grown into steps. The third one wobbles.',
    take: 'key',
    takeLine: 'Under the third toadstool, just as Bramble said: a brass button key.',
    lockedLine: 'Just toadstools. Someone would have to tell you where to look.',
    lockedWhen: '!askedBox',
  },
  {
    id: 'washing', scene: 'oakdoor', kind: 'use', verb: 'TAKE', label: 'Washing line',
    shape: { type: 'rect', x: 1105, y: 378, w: 120, h: 48 },
    markDy: -34,
    look: 'Three tiny socks and a red scarf, stiff with frost.',
    take: 'scarf',
    takeLine: '“Take the scarf, dear,” Mrs Beetle calls. “It’s Hoot’s — I borrowed it in spring. She’ll be freezing up in the crown.”',
    emptyLine: 'Just the three socks now, swinging in the cold.',
  },
  {
    id: 'burrow', scene: 'oakdoor', kind: 'use', verb: 'TALK', label: 'Mrs Beetle’s burrow',
    shape: { type: 'rect', x: 960, y: 420, w: 200, h: 80 },
    markDx: -60, // marker on the doorway, clear of Mrs Beetle peeking out
    look: 'Mrs Beetle’s burrow, already stuffed with moss for winter.',
    useLine: 'You knock. “Is that the post?” says a sleepy voice. “I’m waiting on a letter from my sister.”',
  },
  {
    id: 'postbox', scene: 'oakdoor', kind: 'use', verb: 'TAKE', label: 'Acorn Post box',
    shape: { type: 'rect', x: 205, y: 380, w: 110, h: 144 },
    markDy: -20,
    look: 'The Acorn Post box, Pip’s own. One parcel left on top: “For the Old Oak — open at first snow.”',
    take: 'parcel',
    takeLine: 'The last parcel of the night: “For the Old Oak — open at first snow.” It ticks faintly. Pip tucks it in the satchel.',
    emptyLine: 'The Acorn Post box is empty now. Every parcel is on its way.',
  },
  // ---- Inside the Oak Hollow ----
  {
    id: 'box', scene: 'hollow', kind: 'use', verb: 'USE', label: 'The Old Oak music box',
    shape: { type: 'ellipse', x: 640, y: 340, rx: 160, ry: 130 },
    when: '!boxPlaying',
    look: 'The Old Oak’s music box, big as a cottage to a mouse. Its cogs are dry, one tooth of its comb is missing, and its winding crank is gone.',
  },
  {
    id: 'boxPlaying', scene: 'hollow', kind: 'use', verb: 'LOOK', label: 'The playing music box',
    shape: { type: 'ellipse', x: 640, y: 340, rx: 160, ry: 130 },
    when: 'boxPlaying',
    look: 'The music box plays the winter song. Every burrow in the wood hears it and closes its door, warm.',
  },
  {
    id: 'comb', scene: 'hollow', kind: 'use', verb: 'LOOK', label: 'Brass comb',
    shape: { type: 'rect', x: 520, y: 210, w: 240, h: 60 },
    look: 'Twelve brass teeth, and a gap where the thirteenth should be. A silver pin would fit.',
  },
  {
    id: 'knothole', scene: 'hollow', kind: 'use', verb: 'LOOK', label: 'Knot-hole window',
    shape: { type: 'ellipse', x: 1090, y: 220, rx: 100, ry: 90 },
    look: 'Through the knot-hole: the whole market far below, Bramble small as a seed.',
  },
  // ---- Up in the Oak Crown ----
  {
    id: 'owl', scene: 'crown', kind: 'talk', verb: 'TALK', label: 'Hoot the owl',
    shape: { type: 'rect', x: 760, y: 330, w: 140, h: 150 },
    markDy: -92,
    look: 'Hoot, the snow-watcher, hunched on her branch.',
  },
  {
    id: 'spyglass', scene: 'crown', kind: 'use', verb: 'LOOK', label: 'Hoot’s spyglass',
    shape: { type: 'rect', x: 430, y: 400, w: 110, h: 100 },
    look: 'A thimble-and-dewdrop spyglass. Through it: the snow clouds, already over the far hills.',
  },
  {
    id: 'clouds', scene: 'crown', kind: 'use', verb: 'LOOK', label: 'Snow clouds',
    shape: { type: 'ellipse', x: 210, y: 170, rx: 180, ry: 60 },
    look: 'Heavy and white-bellied. When they touch the crown, the first snow falls.',
  },
  {
    id: 'vane', scene: 'crown', kind: 'use', verb: 'LOOK', label: 'Feather weathervane',
    shape: { type: 'rect', x: 600, y: 250, w: 80, h: 160 },
    look: 'A jay feather on an acorn pivot. It points north: the cold is coming straight for the wood.',
  },
  {
    id: 'nest', scene: 'crown', kind: 'use', verb: 'LOOK', label: 'Empty nest',
    shape: { type: 'ellipse', x: 1080, y: 420, rx: 80, ry: 34 },
    look: 'Last summer’s nest, lined with thistledown. Someone left a feather and a button behind.',
  },
];

export function hotspotsFor(scene) {
  return HOTSPOTS.filter((h) => h.scene === scene);
}

export function findHotspot(id) {
  return HOTSPOTS.find((h) => h.id === id);
}

// Is this hotspot visible right now? `when` reads flags: 'flag' / '!flag'.
export function hotspotVisible(h, flags) {
  if (!h.when) return true;
  if (h.when.startsWith('!')) return !flags[h.when.slice(1)];
  return !!flags[h.when];
}
