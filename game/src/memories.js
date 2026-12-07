// ROLE: the wood remembers — 36 remembered lines across all twelve characters and
// the 25 deeds they can remember. When Pip talks to someone after helping
// them (or a friend of theirs), the first matching row below replaces their
// greeting once, with a gold "remembers…" tag beside their name; the satchel
// strip keeps a running "The wood remembers" list of Pip's deeds in the order
// they were done.

// Each row: who (dialogue tree), when (flags that must all be set), tag (shown
// beside the speaker's name) and line. Most specific rows first per person.
export const MEMORIES = [
  { who: 'bramble', when: ['ciderGiven', 'chestnutGiven'], tag: 'remembers the cider and the chestnut',
    line: '“Cider for my throat and a hot chestnut for my belly. I’ll remember that, Pip — and so will the whole wood.”' },
  { who: 'bramble', when: ['magpieLetter', 'askedBox'], tag: 'remembers you put the magpie’s post first',
    line: '“You found the magpie her letter before your own supper — just like your mum. The key’s under the third toadstool step, Pip.”' },
  { who: 'bramble', when: ['ciderGiven'], tag: 'remembers Newt’s cider',
    line: '“You carried Newt’s cider all the way up here for an old toad. I won’t forget it, little one.”' },
  { who: 'magpie', when: ['magpieLetter', 'scarfGiven'], tag: 'saw you return Hoot’s scarf',
    line: '“You gave Hoot back her red scarf. I saw it from the signpost — I see everything, Pip.”' },
  { who: 'magpie', when: ['magpieLetter'], tag: 'remembers her letter came first',
    line: '“My letter came first on your round. I’ve told every bird on the signpost.”' },
  { who: 'newt', when: ['grandadAwake', 'bottleLetter'], tag: 'remembers you woke Grandad',
    line: '“Grandad’s up, humming sea songs over a letter from the sea. Nettle tea and a bottle — you think of everything, Pip.”' },
  { who: 'newt', when: ['ciderGiven'], tag: 'heard you carried his cider',
    line: '“Bramble says my cider warmed him to the toes. You carry kindness as well as letters.”' },
  { who: 'newt', when: ['grandadAwake'], tag: 'remembers you woke Grandad',
    line: '“Grandad’s awake! I’d never have thought of nettle tea.”' },
  { who: 'beetle', when: ['beetleLetter', 'snowdropGiven'], tag: 'remembers the first snowdrop',
    line: '“My letter and the first snowdrop, both in one evening. My husband would have liked you, Pip.”' },
  { who: 'beetle', when: ['walnutGiven'], tag: 'remembers Hazel’s walnut',
    line: '“Hazel’s walnut, for Mr Beetle’s larder! He asks every winter — and you remembered for him.”' },
  { who: 'beetle', when: ['beetleLetter'], tag: 'remembers her letter',
    line: '“You brought my letter before the snow. Take the crank and wind that box for me.”' },
  { who: 'owl', when: ['scarfGiven'], tag: 'remembers her red scarf',
    line: '“My red scarf, home at last! Hoo — I’ll think of you every cold night, little courier.”' },
  { who: 'grandad', when: ['grandadAwake', 'bottleLetter'], tag: 'remembers the letter from the sea',
    line: '“You woke me with tea and handed me a letter from the sea. Sixty winters, Pip, and that’s the best of them.”' },
  { who: 'grandad', when: ['grandadAwake'], tag: 'remembers the nettle tea',
    line: '“Nettle tea! Now that’s how you wake an old sailor.”' },
  { who: 'bee', when: ['beeWarm', 'beeLetter'], tag: 'remembers the mittens and the letter',
    line: '“Warm mittens and my letter both — the hive will hum your name all winter, Pip.”' },
  { who: 'bee', when: ['beeWarm'], tag: 'remembers her lost mittens',
    line: '“All six feet warm. You fetched them from lost property? What an honest little mouse.”' },
  { who: 'bee', when: ['padBridge'], tag: 'saw you pole across the lily pads',
    line: '“Pip! You poled across the lily pads on a reed, just to reach us. Nobody visits the Bee Tree in winter — the hive won’t forget it.”' },
  { who: 'hazel', when: ['hazelLetter', 'storeLit'], tag: 'remembers the lamp and Filbert’s letter',
    line: '“A lamp in my store and Filbert’s letter in my paws. You go first on my winter list, Pip.”' },
  { who: 'hazel', when: ['hazelLetter'], tag: 'remembers Filbert’s letter',
    line: '“A letter from Filbert! You brought my brother home, in a way.”' },
  { who: 'hazel', when: ['storeLit'], tag: 'remembers you lit her store',
    line: '“My store is bright again. I can see every walnut — twelve, exactly!”' },
  { who: 'snail', when: ['snailFed'], tag: 'remembers the seed cake',
    line: '“The cake was lovely. My cousins are lighting the hollow stairs for you, as I promised.”' },
  { who: 'snail', when: ['boxOiled'], tag: 'heard you oiled the music box',
    line: '“I heard the cogs turn from here. Slowly, slowly, courier — but you’re nearly there.”' },
  { who: 'mole', when: ['moleSees', 'fallsSing'], tag: 'remembers his spectacles and the chime',
    line: '“First you gave me my eyes back, then you gave the falls their voice. I’ll cut you an ice slide come morning, Pip.”' },
  { who: 'mole', when: ['moleSees'], tag: 'remembers his spectacles',
    line: '“Ah — the courier who found my spectacles! Now I can see you’re a mouse, not a badger.”' },
  { who: 'hazel', when: ['fallsSing'], tag: 'heard the falls ring',
    line: '“Did you hear? The Frozen Falls are ringing again! I counted every note from my window.”' },
  { who: 'inkwell', when: ['bookOpen', 'fallsSing'], tag: 'wrote down the falls ringing',
    line: '“I heard Tumble’s falls through the roots and wrote it first on your page: ‘The falls rang again, because of Pip.’”' },
  { who: 'inkwell', when: ['grandadAwake'], tag: 'heard you woke Grandad Newt',
    line: '“Grandad Newt, awake after ninety snows? Your mum tried for years. I’ll want that on your page, Pip.”' },
  { who: 'inkwell', when: ['magpieLetter'], tag: 'heard the magpie’s letter came first',
    line: '“The magpie has already told the whole library her letter came first. News flies fast down here.”' },
  { who: 'beetle', when: ['bookOpen'], tag: 'heard about your page in the Book',
    line: '“Inkwell says you’ve begun your own page in the Book of the Wood, right beside your mum’s. Moss would be so proud.”' },
  { who: 'grandad', when: ['bookOpen'], tag: 'heard about your page in the Book',
    line: '“A page of your own in the Book, beside your mother’s! I sailed with her uncle, you know. Good courier stock.”' },
  // v7: Mum, and the wood noticing her fire.
  { who: 'mum', when: ['hearthLit', 'grandadAwake'], tag: 'heard you woke Grandad Newt',
    line: '“Grandad Newt, awake? I sang sea songs up that loft ladder for thirty winters and never stirred a whisker. Oh, Pip.”' },
  { who: 'mum', when: ['hearthLit', 'magpieLetter'], tag: 'heard the magpie’s letter came first',
    line: '“The magpie was at my window, boasting her letter came first. That’s how I always did my round, love. You never saw me do it.”' },
  { who: 'inkwell', when: ['mumSeal'], tag: 'pressed Mum’s seal on your page',
    line: '“Moss’s acorn, under your name. Forty winters I’ve kept this Book, and I’ve never seen two pages hold paws.”' },
  { who: 'bramble', when: ['hearthLit'], tag: 'saw smoke from your mum’s chimney',
    line: '“Smoke from your mum’s chimney again! I’ve watched it cold all week. Warm hearth, warm heart, little one.”' },
  { who: 'beetle', when: ['hearthLit'], tag: 'heard Moss’s fire is lit',
    line: '“Your mum’s fire is lit! I’ve worried about Moss all autumn. You’re a good mouse, Pip — she says so to everyone.”' },
  { who: 'hazel', when: ['mumSeal'], tag: 'heard about Mum’s seal',
    line: '“Inkwell says your mum’s seal is on your page now. Moss brought my first-ever letter, you know. Now you bring them.”' },
];

// Deeds the wood keeps count of, in the words of the satchel strip.
export const DEEDS = [
  { flag: 'magpieLetter', text: 'Magpie’s letter delivered' },
  { flag: 'beetleLetter', text: 'Mrs Beetle’s letter delivered' },
  { flag: 'newtLetter', text: 'Newt’s letter delivered' },
  { flag: 'parcelDelivered', text: 'Parcel opened at the music box' },
  { flag: 'beeLetter', text: 'Queen Clover’s letter delivered' },
  { flag: 'hazelLetter', text: 'Filbert’s letter to Hazel' },
  { flag: 'bottleLetter', text: 'Bottle letter to Grandad Newt' },
  { flag: 'ciderGiven', text: 'Warmed Bramble with cider' },
  { flag: 'snowdropGiven', text: 'First snowdrop for Mrs Beetle' },
  { flag: 'scarfGiven', text: 'Hoot’s red scarf returned' },
  { flag: 'grandadAwake', text: 'Woke Grandad with nettle tea' },
  { flag: 'beeWarm', text: 'Mittens for Queen Clover' },
  { flag: 'snailFed', text: 'Seed cake for Sheldon' },
  { flag: 'chestnutGiven', text: 'Hot chestnut for Bramble' },
  { flag: 'candleLit', text: 'Candle in the high knothole' },
  { flag: 'hillPost', text: 'Hill postbox stamped' },
  { flag: 'snowmanDone', text: 'Snow mouse given eyes' },
  { flag: 'feastHoney', text: 'Honey for the feast cakes' },
  { flag: 'walnutGiven', text: 'Walnut for Mrs Beetle' },
  { flag: 'moleSees', text: 'Spectacles back to Tumble' },
  { flag: 'fallsSing', text: 'The Frozen Falls ring again' },
  { flag: 'inkwellQuill', text: 'Quill back to Inkwell' },
  { flag: 'bookOpen', text: 'Own page in the Book of the Wood' },
  { flag: 'hearthLit', text: 'Mum’s hearth lit again' },
  { flag: 'mumSeal', text: 'Mum’s seal on Pip’s page' },
];

// Record newly done deeds, in the order Pip did them.
export function syncDeeds(state) {
  if (!state.deeds) state.deeds = [];
  for (const d of DEEDS) if (state.flags[d.flag] && !state.deeds.includes(d.flag)) state.deeds.push(d.flag);
}

export function deedText(flag) {
  const d = DEEDS.find((x) => x.flag === flag);
  return d ? d.text : flag;
}

// The first remembered line this person has not said yet, or null.
export function memoryFor(who, state) {
  if (!state.heard) state.heard = [];
  for (let i = 0; i < MEMORIES.length; i++) {
    const m = MEMORIES[i];
    if (m.who !== who || state.heard.includes(i)) continue;
    if (m.when.every((f) => state.flags[f])) return { index: i, ...m };
  }
  return null;
}

// Swap an opening line for a remembered one, once, keeping the replies.
export function recall(dialogue, state) {
  if (!dialogue || dialogue.node !== 'open') return dialogue;
  const m = memoryFor(dialogue.tree, state);
  if (!m) return dialogue;
  state.heard.push(m.index);
  dialogue.text = m.line;
  dialogue.recall = m.tag;
  return dialogue;
}
