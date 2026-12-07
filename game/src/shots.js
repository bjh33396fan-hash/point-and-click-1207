// ROLE: the four staged frames — ?shot=cover|willow|door|win (plus hollow, mill, loft, crown, beetle and snow, only for checking) puts the game in
// the exact state a screenshot needs (real game state, never a mock render).
// The cover shows the whole promise at once: Bramble telling Pip where the key
// is, three things in the satchel, every market hotspot marked, Pip mid-round.
import { DIALOGUE, dialogueStep } from './dialogue.js';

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
    state.minutesLeft = 44;
    state.inventory = ['letterBeetle', 'oil', 'pin', 'cup', 'snowdrop'];
    state.selected = 'oil';
    Object.assign(state.flags, { askedBox: true, hasOil: true, hasPin: true, magpieLetter: true, newtLetter: true, hasCup: true, hasSnowdrop: true });
    state.pip = { x: 628, y: 506, face: -1 };
    state.log.push({ text: 'Delivered to the magpie — got a Silver pin.' });
    state.forceHover = 'bramble';
    openBramble(state, 'door');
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
    state.minutesLeft = 35;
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
  } else if (name === 'win') {
    // The ending: wound with Mrs Beetle's crank, the box plays, snow falls.
    state.scene = 'hollow';
    state.minutesLeft = 13;
    state.inventory = ['key'];
    state.selected = null;
    Object.assign(state.flags, { askedBox: true, hasKey: true, magpieLetter: true, beetleLetter: true, newtLetter: true, ciderGiven: true, snowdropGiven: true, scarfGiven: true, grandadAwake: true, snailFed: true, chestnutGiven: true, button1: true, button2: true, button3: true, parcelDelivered: true, doorOpen: true, boxOiled: true, boxTuned: true, boxPlaying: true });
    state.won = true;
    state.forceLabels = false;
    state.pip = { x: 480, y: 560, face: 1 };
    state.log.push({ text: 'The winter song plays!' });
  }
}
