// ROLE: what happens when you use an item on a hotspot — the puzzle answers.
// Puzzles are solved from the story, not by combining everything with everything:
// each combo names its own result, and a wrong pair answers with a story line
// instead of a generic "that doesn't work".
export const COMBOS = [
  {
    item: 'oil', target: 'box',
    ok: 'You oil every cog. The big wheel creaks once, then turns freely.',
    set: { boxOiled: true, hasOil: false },
    takeItem: true,
    log: 'Music box oiled.',
  },
  {
    item: 'pin', target: 'box',
    needs: 'boxOiled',
    ok: 'The pin slides into the gap in the comb. All thirteen teeth again — now it only needs winding.',
    set: { boxTuned: true, hasPin: false },
    takeItem: true,
    log: 'Comb mended.',
  },
  {
    item: 'crank', target: 'box',
    needs: 'boxTuned',
    ok: 'You wind Mrs Beetle’s crank three times — and the Old Oak’s music box begins to play.',
    set: { boxPlaying: true },
    takeItem: true,
    log: 'The winter song plays!',
    win: true,
  },
  {
    item: 'crank', target: 'box',
    needsNot: 'boxTuned',
    ok: 'The crank fits, but the box would only grind. Fix it first: oil, then the missing tooth.',
    set: {},
    takeItem: false,
  },
  {
    item: 'letterMagpie', target: 'magpie',
    ok: '“Chak! A letter, for me?” She drops something to say thank you: the silver pin she fished from the puddle.',
    set: { magpieLetter: true, hasPin: true },
    takeItem: true,
    give: 'pin',
    log: 'Delivered to the magpie — got a Silver pin.',
  },
  {
    item: 'letterBeetle', target: 'burrow',
    ok: 'Mrs Beetle reads it by her window. “From my sister! Here, dear — my old winding crank. The box will need it.”',
    set: { beetleLetter: true, hasCrank: true },
    takeItem: true,
    give: 'crank',
    log: 'Delivered to Mrs Beetle — got an Old crank.',
  },
  {
    item: 'letterNewt', target: 'newt',
    ok: 'Newt reads it with floury fingers and laughs. “My grandson’s coming home for winter! Here — warm cider for Bramble. Tell him it’s on me.”',
    set: { newtLetter: true, hasCup: true },
    takeItem: true,
    give: 'cup',
    log: 'Delivered to Newt — got a Cider cup.',
  },
  {
    item: 'cup', target: 'bramble',
    ok: 'Bramble sips and closes his eyes. “Newt’s cider. Forty winters, and he never forgets.” He tips his spectacles at you.',
    set: { ciderGiven: true, hasCup: false },
    takeItem: true,
    log: 'Gave Bramble the cider.',
  },
  {
    item: 'snowdrop', target: 'burrow',
    ok: 'Mrs Beetle puts the snowdrop in a thimble on her sill. “The first one! Now it really is winter.”',
    set: { snowdropGiven: true, hasSnowdrop: false },
    takeItem: true,
    log: 'Gave Mrs Beetle a snowdrop.',
  },
  {
    item: 'letterNewt', target: 'bramble',
    ok: '“For Newt? Down at the Willow Stream, past my stall to the left. Mind the frost.”',
    set: {},
    takeItem: false,
  },
  {
    item: 'letterNewt', target: 'magpie',
    ok: '“Chak! Smells of flour. Newt. Stream.” She points her beak downhill.',
    set: {},
    takeItem: false,
  },
  {
    item: 'parcel', target: 'box',
    ok: 'Pip opens the parcel by the music box: a tiny brass star, and a note — “For the top of the box. Every winter needs a star.” It clicks into place.',
    set: { parcelDelivered: true, hasParcel: false },
    takeItem: true,
    log: 'Delivered the parcel to the Old Oak.',
  },
  {
    item: 'tea', target: 'grandad',
    ok: 'Grandad Newt sniffs, sneezes, and sits bolt upright. “Nettle! First snow? Ninety years I’ve slept through it — not this one. Wait for me at the music box, young courier!”',
    set: { grandadAwake: true, hasTea: false },
    takeItem: true,
    log: 'Woke Grandad Newt with nettle tea.',
  },
  {
    item: 'tea', target: 'newt',
    ok: '“Nettle tea? Not for me — for Grandad, up in the loft. Nothing else wakes him.”',
    set: {}, takeItem: false,
  },
  {
    item: 'tea', target: 'bramble',
    ok: '“Too strong for an old toad, Pip. That would wake the dead — or at least a sleepy newt.”',
    set: {}, takeItem: false,
  },
  {
    item: 'tea', target: 'owl',
    ok: '“Hoo, I’m awake all night already. Someone else needs that more.”',
    set: {}, takeItem: false,
  },
  {
    item: 'chestnut', target: 'grandad',
    ok: 'Grandad Newt snores and rolls over. Even a chestnut won’t wake him — he needs something stronger.',
    set: {}, takeItem: false,
  },
  {
    item: 'chestnut', target: 'bramble',
    ok: 'Bramble cups the hot chestnut in both paws and sighs. “Warm as July. I’ll sing louder than anyone tonight, Pip.”',
    set: { chestnutGiven: true, hasChestnut: false },
    takeItem: true,
    log: 'Warmed Bramble’s paws with a chestnut.',
  },
  {
    item: 'chestnut', target: 'magpie',
    ok: '“Chak! Brown. Not shiny. Not interested.”',
    set: {}, takeItem: false,
  },
  {
    item: 'chestnut', target: 'newt',
    ok: '“That’s from my own stove, Pip! Give it to Bramble — his paws are always cold.”',
    set: {}, takeItem: false,
  },
  {
    item: 'chestnut', target: 'owl',
    ok: '“Hoo, too hot for my beak. Somebody down below needs warming more than me.”',
    set: {}, takeItem: false,
  },
  {
    item: 'chestnut', target: 'snail',
    ok: '“Far too hot for a snail, courier. I’d be soup.”',
    set: {}, takeItem: false,
  },
  {
    item: 'chestnut', target: 'burrow',
    ok: 'Mrs Beetle peers at it. “Lovely, dear, but I’ve had my supper. Try somebody with cold paws.”',
    set: {}, takeItem: false,
  },
  {
    item: 'cake', target: 'snail',
    ok: 'Sheldon eats the honey cake very, very slowly. “Mmm. For that, courier, I’ll light the hollow stairs for you.” He glows twice as bright.',
    set: { snailFed: true, hasCake: false },
    takeItem: true,
    log: 'Fed Sheldon the snail a honey cake.',
  },
  {
    item: 'cake', target: 'bramble',
    ok: '“Tempting, Pip, but that cake has the snail’s name on it. Look how he’s staring.”',
    set: {}, takeItem: false,
  },
  {
    item: 'cake', target: 'magpie',
    ok: '“Chak. Crumbs.” She is only interested in shiny things.',
    set: {}, takeItem: false,
  },
  {
    item: 'cake', target: 'newt',
    ok: '“I’ve flour enough for a hundred cakes. Give that one to someone hungry.”',
    set: {}, takeItem: false,
  },
  {
    item: 'cake', target: 'owl',
    ok: '“Hoo, I only eat after the song. Save it for a hungrier mouth.”',
    set: {}, takeItem: false,
  },
  {
    item: 'scarf', target: 'owl',
    ok: 'Hoot wraps the scarf round twice. “My scarf! Hoo — Mrs Beetle had it all along.” She fluffs up, warm at last, and swears to hoot when the clouds arrive.',
    set: { scarfGiven: true, hasScarf: false },
    takeItem: true,
    log: 'Gave Hoot back her scarf.',
  },
  {
    item: 'scarf', target: 'bramble',
    ok: '“Red’s not my colour, Pip. That’s Hoot’s scarf — the owl up in the crown.”',
    set: {}, takeItem: false,
  },
  {
    item: 'scarf', target: 'magpie',
    ok: '“Chak! Not shiny.” She turns her beak away. “Owl’s. Up, up, up.”',
    set: {}, takeItem: false,
  },
  {
    item: 'scarf', target: 'newt',
    ok: '“Warm, but not mine. That’s Hoot’s — she’s the one sitting out in the cold all night.”',
    set: {}, takeItem: false,
  },
  {
    item: 'scarf', target: 'burrow',
    ok: '“No, no, dear, I’ve had it long enough. Up to the crown with it — Hoot will be blue with cold.”',
    set: {}, takeItem: false,
  },
  {
    item: 'parcel', target: 'owl',
    ok: '“For the Old Oak? Then it goes in the hollow, Pip, by the music box. Hoo — hurry.”',
    set: {}, takeItem: false,
  },
  {
    item: 'parcel', target: 'bramble',
    ok: '“For the Old Oak, it says. Not for an old toad.” Bramble taps the label. “Up the hill and inside, Pip.”',
    set: {},
    takeItem: false,
  },
  {
    item: 'parcel', target: 'magpie',
    ok: '“Chak! Shiny inside!” She pecks at the string. Better keep it moving before she keeps it.',
    set: {},
    takeItem: false,
  },
  {
    item: 'parcel', target: 'newt',
    ok: '“That’s for the Old Oak, not the mill. Open at first snow — so hurry.”',
    set: {},
    takeItem: false,
  },
  {
    item: 'parcel', target: 'burrow',
    ok: '“Not mine, dear,” says Mrs Beetle. “That’s for the Oak. It ticks, did you notice?”',
    set: {},
    takeItem: false,
  },
  {
    item: 'letterMagpie', target: 'newt',
    ok: '“Not mine, Pip. That’s for the bird on the market signpost — she’ll pay you in something shiny.”',
    set: {},
    takeItem: false,
  },
  {
    item: 'cup', target: 'newt',
    ok: '“No, no — that one’s for Bramble. Take it up before it cools.”',
    set: {},
    takeItem: false,
  },
  {
    item: 'snowdrop', target: 'magpie',
    ok: 'The magpie sniffs it. “Not shiny.” She looks away, offended.',
    set: {},
    takeItem: false,
  },
  {
    item: 'oil', target: 'wheel',
    ok: 'You could oil the mill wheel — but this oil is for the music box. Newt’s wheel will rest under the ice.',
    set: {},
    takeItem: false,
  },
  {
    item: 'letterBeetle', target: 'magpie',
    ok: 'The magpie reads the address and pecks it back to you. “Chak. Beetle. Old Oak.”',
    set: {},
    takeItem: false,
  },
  {
    item: 'letterMagpie', target: 'bramble',
    ok: '“That one’s not for me, Pip. It’s for the bird on the signpost.”',
    set: {},
    takeItem: false,
  },
  {
    item: 'letterBeetle', target: 'bramble',
    ok: '“Mrs Beetle lives by the Old Oak, under the roots. Up the path.”',
    set: {},
    takeItem: false,
  },
  {
    item: 'pin', target: 'box',
    needsNot: 'boxOiled',
    ok: 'The pin fits the comb, but the dry cogs will not turn. Oil first.',
    set: {},
    takeItem: false,
  },
  {
    item: 'key', target: 'door',
    ok: 'The button key turns with a soft click. The round door swings open.',
    set: { doorOpen: true },
    takeItem: false,
    log: 'Oak door open.',
  },
  {
    item: 'oil', target: 'door',
    ok: 'You oil the hinges. They stop squeaking — but the door is still locked.',
    set: {},
    takeItem: false,
  },
  {
    item: 'pin', target: 'door',
    ok: 'You poke the pin into the button-shaped keyhole. It is far too thin.',
    set: {},
    takeItem: false,
  },
];

// Find the combo for (item, hotspot id). `needsNot` entries only apply when the
// flag is unset; plain `needs` entries only when it is set. First match wins.
export function findCombo(item, targetId, flags) {
  return COMBOS.find((c) => {
    if (c.item !== item || c.target !== targetId) return false;
    if (c.needs && !flags[c.needs]) return false;
    if (c.needsNot && flags[c.needsNot]) return false;
    return true;
  });
}

export const WRONG_COMBO_LINES = [
  'That does nothing here — but the magpie watches you try.',
  'No. The wood is not impressed.',
  'Wrong thing, wrong place. Pip tucks it back in the satchel.',
];
