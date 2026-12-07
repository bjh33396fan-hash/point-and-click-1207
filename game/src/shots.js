// ROLE: the four staged frames — ?shot=cover|beetree|homewarm|win (plus willow, door, hollow, mill, loft, crown, beetle, falls, hillroad, nutstore, postoffice, pond, home, library and snow, only for checking) puts the game in
// the exact state a screenshot needs (real game state, never a mock render).
// The cover shows the whole promise at once: Bramble remembering that Pip put
// the magpie's post first, just like Pip's mum, and telling Pip where the key is, seven things in
// the satchel, the market hotspots marked, the wood's deed list; the second
// frame is the Bee Tree, Queen Clover remembering the lily-pad crossing; the
// third Mum's burrow, her hearth lit again with the wood's kindling and Mum
// giving Pip her acorn seal for the Book of the Wood; the fourth the ending
// card, exactly as the self-play run reaches it (all 25 deeds, 16 minutes to spare).
import { DIALOGUE, dialogueStep } from './dialogue.js';
import { recall } from './memories.js';

function openBramble(state, node) {
  const step = dialogueStep(DIALOGUE.bramble, node, state);
  state.dialogue = { speaker: DIALOGUE.bramble.speaker, tree: 'bramble', node, text: step.text, choices: step.choices };
  state.dialogueHover = 0;
  state.flags.metBramble = true;
}

export function applyShot(state, name) {
  state.forceLabels = true;
  if (name === 'cover') {
    // The market, mid-round: the magpie's letter delivered (she paid in a
    // silver pin), oil from the drawer, Mrs Beetle's letter still to go.
    state.scene = 'market';
    state.minutesLeft = 176;
    state.inventory = ['letterBeetle', 'letterBee', 'letterHazel', 'oil', 'pin', 'cup', 'snowdrop'];
    state.selected = 'oil';
    Object.assign(state.flags, { askedBox: true, hasOil: true, hasPin: true, magpieLetter: true, newtLetter: true, hasCup: true, hasSnowdrop: true });
    state.pip = { x: 648, y: 506, face: -1 };
    state.log.push({ text: 'Delivered to the magpie — got a Silver pin.' });
    state.deeds = ['newtLetter', 'magpieLetter'];
    state.forceHover = 'bramble';
    // Bramble opens with what he remembers: the magpie's post came first.
    const bt = DIALOGUE.bramble;
    const open = dialogueStep(bt, 'open', state);
    state.dialogue = recall({ speaker: bt.speaker, tree: 'bramble', node: 'open', text: open.text, choices: open.choices }, state);
    state.dialogueHover = 0;
    state.flags.metBramble = true;
  } else if (name === 'willow') {
    // The Willow Stream: Newt is telling Pip about the stream freezing and
    // the first snowdrop, his letter still in the satchel.
    state.scene = 'willow';
    state.minutesLeft = 49;
    state.inventory = ['letterBeetle', 'letterNewt', 'oil', 'pin'];
    state.selected = null;
    Object.assign(state.flags, { askedBox: true, hasOil: true, hasPin: true, magpieLetter: true });
    state.pip = { x: 660, y: 499, face: -1 };
    state.log.push({ text: 'Delivered to the magpie — got a Silver pin.' });
    state.dialogue = null;
    state.toast = { text: 'Newt: “The snowdrops always come up the night before — Mrs Beetle loves the first one.”' };
    state.forceHover = 'snowdrops';
  } else if (name === 'beetle') {
    // For checking only: Mrs Beetle talking at her burrow.
    state.scene = 'oakdoor';
    state.dialogue = { speaker: 'Mrs Beetle', tree: 'beetle', node: 'box',
      text: '“Know it? My husband wound it every winter. His old crank is still on my mantel — no use to me now.”',
      choices: [{ label: '“Your letter’s here somewhere…”', next: 'bye' }] };
  } else if (name === 'loft') {
    // For checking only: the mill loft, Grandad Newt asleep.
    state.scene = 'loft';
    state.minutesLeft = 49;
    state.inventory = ['letterBeetle', 'oil', 'tea', 'pin', 'cup', 'snowdrop', 'chestnut'];
    state.pip = { x: 960, y: 560, face: -1 };
    state.forceLabels = true;
    state.forceHover = 'grandad';
  } else if (name === 'mill') {
    // For checking only: inside Newt's mill, the stove highlighted.
    state.scene = 'mill';
    state.minutesLeft = 52;
    state.inventory = ['letterBeetle', 'oil', 'pin', 'cup', 'snowdrop'];
    state.pip = { x: 560, y: 560, face: -1 };
    state.forceHover = 'stove';
  } else if (name === 'crown') {
    // For checking only: Hoot telling Pip about her lost scarf.
    state.scene = 'crown';
    state.minutesLeft = 21;
    state.inventory = ['oil', 'pin', 'key', 'crank', 'scarf'];
    state.dialogue = { speaker: 'Hoot the owl', tree: 'owl', node: 'cold',
      text: '“Freezing. I lent my red scarf to someone in spring and never saw it again. Hoo, hoo.”',
      choices: [{ label: '“I’ll keep an eye out.”', next: 'bye' }] };
  } else if (name === 'snow') {
    // The third ending, for checking only: the clock ran out at the oak door.
    state.scene = 'oakdoor';
    state.minutesLeft = 0;
    state.lost = true;
  } else if (name === 'door') {
    // The Old Oak door: button key in hand and selected, Mrs Beetle's letter
    // still in the satchel for the burrow under the roots.
    state.scene = 'oakdoor';
    state.minutesLeft = 42;
    state.inventory = ['letterBeetle', 'oil', 'pin', 'snowdrop', 'key'];
    state.selected = 'key';
    Object.assign(state.flags, { askedBox: true, hasOil: true, hasPin: true, hasKey: true, magpieLetter: true, newtLetter: true, ciderGiven: true, hasSnowdrop: true });
    state.pip = { x: 470, y: 540, face: 1 };
    state.log.push({ text: 'Found the Button key under the third step.' });
    state.toast = { text: 'Use the Button key on the Round oak door.' };
    state.forceHover = 'door';
  } else if (name === 'hollow') {
    // Inside the hollow: cogs oiled, silver pin selected, one tooth missing.
    state.scene = 'hollow';
    state.minutesLeft = 22;
    state.inventory = ['pin', 'key', 'crank'];
    state.selected = 'pin';
    Object.assign(state.flags, { askedBox: true, hasPin: true, hasKey: true, hasCrank: true, magpieLetter: true, beetleLetter: true, doorOpen: true, boxOiled: true });
    state.pip = { x: 330, y: 560, face: 1 };
    state.log.push({ text: 'Music box oiled.' });
    state.toast = { text: 'The cogs turn freely now. Next: the missing tooth, then the crank.' };
    state.forceHover = 'box';
  } else if (name === 'beetree') {
    // The Bee Tree, across the poled lily pads: Queen Clover shivering on her
    // step, telling Pip where her mittens went; her letter and the bottle
    // letter in the satchel — exactly where the ?play=1 route stands on
    // arriving (168 minutes left; a minute spent saying hello).
    state.scene = 'beetree';
    state.minutesLeft = 167;
    state.inventory = ['letterBeetle', 'letterBee', 'letterHazel', 'tea', 'pin', 'mittens', 'cup', 'bottle', 'glowcap'];
    state.selected = 'mittens';
    Object.assign(state.flags, { askedBox: true, hasPin: true, hasTea: true, magpieLetter: true, newtLetter: true, hasMittens: true, hasReed: true, padBridge: true, hasBottle: true, hasGlowcap: true,
      hasCake: true, snailFed: true, button1: true, metBramble: true });
    state.pip = { x: 500, y: 506, face: 1 };
    state.log.push({ text: 'Lily-pad bridge made.' });
    state.deeds = ['snailFed', 'magpieLetter', 'newtLetter'];
    // Queen Clover remembers how Pip got here: poling over the lily pads.
    const tree = DIALOGUE.bee;
    const step = dialogueStep(tree, 'open', state);
    state.dialogue = recall({ speaker: tree.speaker, tree: 'bee', node: 'open', text: step.text, choices: step.choices }, state);
    state.dialogueHover = 0;
    state.forceHover = 'bee';
  } else if (name === 'falls') {
    // The third frame: the Frozen Falls ringing, Tumble the mole (spectacles
    // back on) remembering both things Pip did for him.
    state.scene = 'falls';
    state.minutesLeft = 64;
    // Late in the round: four letters out (Queen Clover's paid in the candle),
    // Bramble, Mrs Beetle and the bees warmed, road salt from the hill bin,
    // only Hazel's letter left to carry.
    state.inventory = ['letterHazel', 'pin', 'glowcap', 'candle', 'salt'];
    state.selected = 'salt';
    Object.assign(state.flags, { askedBox: true, hasPin: true, magpieLetter: true, newtLetter: true, beetleLetter: true, beeLetter: true,
      ciderGiven: true, snowdropGiven: true, beeWarm: true, padBridge: true, hasGlowcap: true, hasSpecs: true, moleSees: true, fallsSing: true });
    state.pip = { x: 470, y: 508, face: 1 };
    state.deeds = ['newtLetter', 'magpieLetter', 'ciderGiven', 'beetleLetter', 'snowdropGiven', 'beeLetter', 'beeWarm', 'moleSees', 'fallsSing'];
    const mt = DIALOGUE.mole;
    const mo = dialogueStep(mt, 'open', state);
    state.dialogue = recall({ speaker: mt.speaker, tree: 'mole', node: 'open', text: mo.text, choices: mo.choices }, state);
    state.forceHover = 'mole';
  } else if (name === 'library') {
    // The Root Library under the Oak: Inkwell, quill back behind his ear,
    // remembering the falls; Pip's own page open beside Mum's.
    state.scene = 'library';
    state.minutesLeft = 58;
    state.inventory = ['letterHazel', 'pin', 'glowcap', 'candle', 'salt', 'walnut'];
    state.selected = null;
    Object.assign(state.flags, { askedBox: true, hasPin: true, magpieLetter: true, newtLetter: true, beetleLetter: true, beeLetter: true,
      ciderGiven: true, snowdropGiven: true, beeWarm: true, padBridge: true, hasGlowcap: true, moleSees: true, fallsSing: true, inkwellQuill: true, bookOpen: true });
    state.pip = { x: 380, y: 560, face: 1 };
    state.deeds = ['newtLetter', 'magpieLetter', 'ciderGiven', 'beetleLetter', 'snowdropGiven', 'beeLetter', 'beeWarm', 'moleSees', 'fallsSing', 'inkwellQuill', 'bookOpen'];
    const it = DIALOGUE.inkwell;
    const io = dialogueStep(it, 'open', state);
    state.dialogue = recall({ speaker: it.speaker, tree: 'inkwell', node: 'open', text: io.text, choices: io.choices }, state);
    state.forceHover = 'inkwell';
  } else if (name === 'hillroad') {
    // For checking only: the hill road, gate still frozen.
    state.scene = 'hillroad';
    state.minutesLeft = 40;
    state.inventory = ['letterHazel', 'pin', 'glowcap', 'candle', 'oil', 'stamp', 'crank', 'salt'];
    state.selected = 'salt';
    state.pip = { x: 420, y: 560, face: 1 };
    state.forceHover = 'gate';
  } else if (name === 'nutstore') {
    // For checking only: Hazel's store, lamp lit, Hazel talking.
    state.scene = 'nutstore';
    state.minutesLeft = 30;
    state.inventory = ['letterHazel', 'pin', 'candle', 'oil', 'crank'];
    Object.assign(state.flags, { gateOpen: true, storeLit: true });
    state.pip = { x: 520, y: 560, face: 1 };
    const tree = DIALOGUE.hazel;
    const step = dialogueStep(tree, 'open', state);
    state.dialogue = { speaker: tree.speaker, tree: 'hazel', node: 'open', text: step.text, choices: step.choices };
    state.forceHover = 'hazel';
  } else if (name === 'postoffice' || name === 'pond') {
    // For checking only: the two other new places, every hotspot labelled.
    state.scene = name;
    state.minutesLeft = 130;
    state.inventory = ['letterBeetle', 'letterNewt', 'letterBee', 'letterHazel', 'pin', 'tea'];
    state.pip = name === 'pond' ? { x: 1000, y: 570, face: -1 } : { x: 300, y: 570, face: 1 };
  } else if (name === 'home') {
    // For checking only: Mum's burrow, cold hearth and the kindling in hand.
    state.scene = 'home';
    state.minutesLeft = 120;
    state.inventory = ['letterBeetle', 'letterHazel', 'kindling', 'pin', 'oil', 'stamp'];
    state.flags.hasKindling = true;
    state.pip = { x: 560, y: 572, face: 1 };
  } else if (name === 'homewarm') {
    // Where the self-play route stands just after lighting the hearth
    // (measured on the ?play=1 run: 110 minutes left, 11 deeds, 2 buttons).
    state.scene = 'home';
    state.minutesLeft = 110;
    state.inventory = ['letterBeetle', 'letterHazel', 'pin', 'glowcap', 'candle', 'snowdrop', 'oil', 'stamp', 'seal'];
    Object.assign(state.flags, { askedBox: true, hasOil: true, hasPin: true, hasStamp: true, hasSnowdrop: true, hasGlowcap: true, hasMittens: true, hasReed: true, hasBottle: true, hasTea: true, hasChestnut: true, hasCake: true, padBridge: true, button1: true, button2: true,
      snailFed: true, magpieLetter: true, newtLetter: true, beeLetter: true, beeWarm: true, grandadAwake: true, bottleLetter: true, ciderGiven: true, chestnutGiven: true, feastHoney: true, hearthLit: true, metBramble: true });
    state.deeds = ['snailFed', 'magpieLetter', 'newtLetter', 'beeLetter', 'beeWarm', 'grandadAwake', 'bottleLetter', 'ciderGiven', 'chestnutGiven', 'feastHoney', 'hearthLit'];
    state.pip = { x: 610, y: 508, face: 1 };
    const tree = DIALOGUE.mum;
    const step = dialogueStep(tree, 'open', state);
    state.dialogue = { speaker: tree.speaker, tree: 'mum', node: 'open', text: step.text, choices: step.choices };
  } else if (name === 'win') {
    // The ending, exactly as the ?play=1 self-play run reaches it: every
    // deed done (Frozen Falls and Mum's hearth included), all three buttons,
    // the box wound with Mrs Beetle's crank, 16 minutes before the snow.
    state.scene = 'hollow';
    state.minutesLeft = 16;
    state.inventory = [];
    state.selected = null;
    Object.assign(state.flags, { moleSees: true, fallsSing: true, askedBox: true, hasKey: true, magpieLetter: true, beetleLetter: true, newtLetter: true, ciderGiven: true, snowdropGiven: true, scarfGiven: true, grandadAwake: true, snailFed: true, chestnutGiven: true, button1: true, button2: true, button3: true, parcelDelivered: true, doorOpen: true, boxOiled: true, boxTuned: true, boxPlaying: true,
      beeLetter: true, beeWarm: true, hazelLetter: true, bottleLetter: true, candleLit: true, hillPost: true, snowmanDone: true, feastHoney: true, walnutGiven: true, padBridge: true, gateOpen: true, storeLit: true, inkwellQuill: true, bookOpen: true, hearthLit: true, mumSeal: true });
    state.won = true;
    // The order Pip did them on that run.
    state.deeds = ['snailFed', 'magpieLetter', 'newtLetter', 'beeLetter', 'beeWarm', 'grandadAwake', 'bottleLetter', 'ciderGiven', 'chestnutGiven', 'feastHoney',
      'hearthLit', 'beetleLetter', 'snowdropGiven', 'hillPost', 'snowmanDone', 'hazelLetter', 'moleSees', 'fallsSing', 'walnutGiven', 'inkwellQuill', 'bookOpen', 'mumSeal', 'parcelDelivered', 'candleLit', 'scarfGiven'];
    state.forceLabels = false;
    state.pip = { x: 480, y: 560, face: 1 };
    state.log.push({ text: 'The winter song plays!' });
  }
}
