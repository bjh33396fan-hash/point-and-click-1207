// ROLE: the game's memory — flags, inventory, snow clock, and what each NPC remembers.
// The hook lives here: the wood remembers what Pip did, and lines change for it.
export function freshState() {
  return {
    scene: 'market', // one of the 15 scenes in scenes.js SCENE_ORDER
    minutesLeft: 205, // the first snow falls when this hits 0 (config SNOW_MINUTES)
    inventory: ['letterMagpie', 'letterBeetle', 'letterNewt', 'letterBee', 'letterHazel'], // item ids, in pick-up order; Pip starts with tonight's five letters
    selected: null, // selected inventory item id, or null
    flags: {
      askedBox: false, // asked Bramble the toad about the music box
      triedDoor: false, // tried the oak door while it was locked
      hasOil: false,
      hasPin: false,
      hasKey: false,
      hasCrank: false,
      magpieLetter: false, // delivered the magpie's letter
      beetleLetter: false, // delivered Mrs Beetle's letter
      newtLetter: false, // delivered Newt the miller's letter
      hasCup: false,
      hasSnowdrop: false,
      ciderGiven: false, // took Newt's cider up to Bramble (a kindness, not required)
      snowdropGiven: false, // gave Mrs Beetle the first snowdrop (a kindness, not required)
      hasParcel: false,
      hasScarf: false,
      hasCake: false,
      snailFed: false, // gave Sheldon the snail a honey cake (a secret: lights the hollow stairs)
      hasChestnut: false,
      chestnutGiven: false, // warmed Bramble's paws with a chestnut from the mill (the second secret)
      hasTea: false,
      grandadAwake: false, // woke Grandad Newt in the mill loft with nettle tea (the fourth kindness)
      scarfGiven: false, // took Hoot the owl her scarf back (a kindness, not required)
      parcelDelivered: false, // brought the Acorn Post parcel to the Old Oak (the fourth delivery)
      button1: false, button2: false, button3: false, // Mr Beetle's lost waistcoat buttons (market, mill, crown)
      // v4: the Lily Pond, the Bee Tree, the hill road and Hazel's store.
      hasMittens: false, hasStamp: false, hasSalt: false, hasBerries: false,
      hasReed: false, hasBottle: false, hasGlowcap: false,
      padBridge: false, // the lily pads poled into a bridge to the Bee Tree
      beeLetter: false, // delivered Queen Clover's letter (got the wax candle)
      beeWarm: false, // gave Queen Clover her lost mittens (the fifth kindness)
      hillPost: false, // franked the hill-road postbox
      gateOpen: false, // salted the ice off Hazel's gate
      snowmanDone: false, // gave the snow-mouse a berry face
      storeLit: false, // lit Hazel's acorn lamp with a glowcap
      hazelLetter: false, // delivered Hazel's letter (got the walnut)
      bottleLetter: false, // delivered the bottle letter to Grandad Newt
      candleLit: false, // set Queen Clover's candle in the Oak's knot-hole (the third secret)
      feastHoney: false, // brought the honey pot to Mrs Crumb's bakery
      walnutGiven: false, // gave Hazel's walnut to Mrs Beetle for Mr Beetle's larder
      // v5–v6: the Frozen Falls and the Root Library.
      hasSpecs: false, moleSees: false, fallsSing: false, // Tumble's spectacles, then his ice chime on the falls
      hasQuill: false,
      inkwellQuill: false, // gave Inkwell the hedgehog back his quill (got Mum's page)
      bookOpen: false, // Pip's own page begun in the Book of the Wood, beside Mum's
      // v7: Mum's Burrow.
      hasKindling: false, // the wood's pine kindling for Mum, from the post office
      hearthLit: false, // lit Mum's cold hearth (got Mum's brass seal)
      mumSeal: false, // pressed Mum's seal under Pip's page in the Book of the Wood
      doorOpen: false,
      boxOiled: false,
      boxTuned: false, // the comb has all its teeth again
      boxPlaying: false,
      metBramble: false,
    },
    // What each NPC remembers, in plain words the dialogue can quote.
    memory: {
      bramble: [], // e.g. 'asked about the music box', 'tried the door first'
    },
    deeds: [], // the wood remembers: deed flags in the order Pip did them (memories.js)
    heard: [], // MEMORIES rows already said, so each is said once
    log: [], // discovery log, newest last: {text}
    dialogue: null, // {speaker, text, choices} or null
    toast: null, // one-line result banner {text}
    won: false,
    lost: false, // the first snow fell before the box played: the third ending
    walkTarget: null, // {x, y} Pip is walking to, or null
    pip: { x: 640, y: 520, face: 1 }, // face: 1 right, -1 left
  };
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function addItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((i) => i !== id);
}

export function remember(state, npc, what) {
  if (!state.memory[npc].includes(what)) state.memory[npc].push(what);
}

export function log(state, text) {
  state.log.push({ text });
  if (state.log.length > 6) state.log.shift();
}

export function spendMinutes(state, n) {
  state.minutesLeft = Math.max(0, state.minutesLeft - n);
}

// Serialised for the ?play= self-test; deterministic.
export function stateSummary(state) {
  return [
    state.scene,
    `snow ${state.minutesLeft}m`,
    `inv:${state.inventory.join('+') || 'none'}`,
    `flags:${Object.entries(state.flags).filter(([, v]) => v).map(([k]) => k).join(',') || 'none'}`,
  ].join(' | ');
}
