// ROLE: the game itself — loop, clicks, and the rules that answer them.
// Click a hotspot and Pip scurries to it while the answer shows at once;
// every action costs a few minutes before the first snow, so the hour matters.
// No real-time drain: the game never leaves you waiting for a clock.
import { W, H, SCENE_H, PAL } from './config.js';
import { freshState, hasItem, addItem, removeItem, remember, log, spendMinutes, stateSummary } from './state.js';
import { SCENES } from './scenes.js';
import { hotspotsFor, hotspotVisible } from './hotspots.js';
import { ITEMS, slotRect, SATCHEL_SLOTS } from './items.js';
import { findCombo, WRONG_COMBO_LINES } from './combos.js';
import { DIALOGUE, dialogueStep } from './dialogue.js';
import { paintScene } from './painters.js';
import { litFigure, lightPass } from './light.js';
import { drawPip, drawToad, drawMagpie, drawNewt, drawBeetle, drawOwl, drawGrandad, drawBee, drawSquirrel, drawMole } from './characters.js';
import { drawTopBar, drawInventory, drawHotspotLabels, drawDialogue, drawToast, drawWinCard, drawSnowCard, drawCursorTip, hotspotCenter } from './ui.js';
import { makeMouse, hotspotAt, exitAt, slotAt, dialogueChoiceAt, handleKey } from './input.js';
import { applyShot } from './shots.js';
import { recall, syncDeeds } from './memories.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = freshState();
const mouse = makeMouse();
const showHotspots = { value: false };
let hoverId = null;
let wrongCount = 0;
let firstFrame = true;

const params = new URLSearchParams(location.search);
if (params.get('shot')) applyShot(state, params.get('shot'));

// Which flag an item sets when Pip picks it up.
const TAKE_FLAG = { oil: 'hasOil', pin: 'hasPin', key: 'hasKey', snowdrop: 'hasSnowdrop', parcel: 'hasParcel', scarf: 'hasScarf', cake: 'hasCake', chestnut: 'hasChestnut', tea: 'hasTea',
  mittens: 'hasMittens', stamp: 'hasStamp', salt: 'hasSalt', berries: 'hasBerries', reed: 'hasReed', bottle: 'hasBottle', glowcap: 'hasGlowcap', specs: 'hasSpecs' };

function toast(text) {
  state.toast = { text };
  setTimeout(() => { if (state.toast && state.toast.text === text) state.toast = null; }, 4200);
}

function walkTo(x, y) {
  // Some scenes keep Pip on the bank (Willow Stream: never into the water;
  // Lily Pond: never past the near bank).
  const sc = SCENES[state.scene];
  if (sc.pipMaxY) y = Math.min(y, sc.pipMaxY);
  if (sc.pipMinY) y = Math.max(y, sc.pipMinY);
  state.walkTarget = { x, y };
  state.pip.face = x >= state.pip.x ? 1 : -1;
}

function openDialogue(treeName) {
  const tree = DIALOGUE[treeName];
  if (!tree) return;
  const step = dialogueStep(tree, 'open', state);
  state.dialogue = { speaker: tree.speaker, tree: treeName, node: 'open', text: step.text, choices: step.choices };
  recall(state.dialogue, state); // the wood remembers: a helped friend says so, once
  state.dialogueHover = -1;
  if (treeName === 'bramble') state.flags.metBramble = true;
}

function advanceDialogue(choiceIdx) {
  const d = state.dialogue;
  const tree = DIALOGUE[d.tree];
  if (choiceIdx < 0 || choiceIdx >= d.choices.length) return;
  const next = d.choices[choiceIdx].next;
  const step = dialogueStep(tree, next, state);
  if (step.choices.length === 0 && next === 'bye') {
    state.dialogue = null;
    return;
  }
  state.dialogue = { speaker: d.speaker, tree: d.tree, node: next, text: step.text, choices: step.choices };
  state.dialogueHover = -1;
}

function useItemOn(itemId, h) {
  const combo = findCombo(itemId, h.id, state.flags);
  spendMinutes(state, 2);
  if (!combo) {
    toast(WRONG_COMBO_LINES[wrongCount % WRONG_COMBO_LINES.length]);
    wrongCount++;
    return;
  }
  Object.assign(state.flags, combo.set || {});
  if (combo.takeItem) removeItem(state, itemId);
  if (combo.give) addItem(state, combo.give);
  state.selected = null;
  if (combo.log) log(state, combo.log);
  toast(combo.ok);
  if (combo.win) state.won = true;
}

function actOnHotspot(h) {
  const c = hotspotCenter(h);
  walkTo(c.x, Math.min(c.y + 40, SCENE_H - 60));
  // Locked action: the story gates it behind what Bramble told Pip.
  if (h.lockedWhen && h.lockedWhen.startsWith('!') && !state.flags[h.lockedWhen.slice(1)] && !state.selected) {
    if (h.id === 'door') {
      state.flags.triedDoor = true;
      remember(state, 'bramble', 'tried the door first');
    }
    toast(h.lockedLine);
    spendMinutes(state, 1);
    return;
  }
  if (state.selected) {
    useItemOn(state.selected, h);
    return;
  }
  // A lost button: no item, just a flag and a count (Mr Beetle's waistcoat).
  if (h.collect) {
    state.flags[h.collect] = true;
    const n = ['button1', 'button2', 'button3'].filter((b) => state.flags[b]).length;
    spendMinutes(state, 1);
    log(state, `Found a lost button (${n}/3).`);
    toast(`${h.look} (${n}/3)`);
    return;
  }
  if (h.take) {
    if (hasItem(state, h.take) || state.flags[TAKE_FLAG[h.take]]) {
      toast(h.emptyLine || h.look);
      spendMinutes(state, 1);
      return;
    }
    state.flags[TAKE_FLAG[h.take]] = true;
    addItem(state, h.take);
    spendMinutes(state, 2);
    log(state, `Found the ${ITEMS[h.take].name}.`);
    toast(h.takeLine);
    return;
  }
  if (h.kind === 'talk') {
    openDialogue(h.id);
    spendMinutes(state, 1);
    return;
  }
  if (h.id === 'door' && !state.flags.doorOpen) {
    if (hasItem(state, 'key')) { useItemOn('key', h); return; }
    toast('Locked. The key is under the third toadstool step — Bramble told you.');
    spendMinutes(state, 1);
    return;
  }
  if (h.id === 'box' && !state.flags.boxPlaying) {
    if (!state.flags.boxOiled) toast('The cogs are dry as old bark. The box needs oil before it can turn.');
    else if (!state.flags.boxTuned) toast('Oiled and waiting. One tooth is missing from the comb — the silver pin would fit.');
    else toast('Mended. Now it only needs winding — Mrs Beetle’s crank fits the hole in the side.');
    spendMinutes(state, 1);
    return;
  }
  if (h.id === 'burrow') {
    openDialogue('beetle');
    spendMinutes(state, 1);
    return;
  }
  toast(h.useLine || h.look);
  spendMinutes(state, 1);
}

function clickAt(x, y) {
  if (state.won || state.lost) {
    Object.assign(state, freshState());
    return;
  }
  playClick(x, y);
  // The third ending: the snow clock ran out before the winter song played.
  if (!state.won && state.minutesLeft <= 0) {
    state.lost = true;
    state.dialogue = null;
    state.toast = null;
  }
}

function playClick(x, y) {
  if (state.dialogue) {
    const ci = dialogueChoiceAt(state, x, y);
    if (ci >= 0) { advanceDialogue(ci); return; }
    if (state.dialogue.choices.length === 0) state.dialogue = null;
    return;
  }
  const si = slotAt(state, x, y);
  if (si >= 0) {
    const id = state.inventory[si];
    if (id) state.selected = state.selected === id ? null : id;
    return;
  }
  const h = hotspotAt(state, x, y);
  if (h) { actOnHotspot(h); return; }
  const e = exitAt(state, x, y);
  if (e) {
    if (e.needs && !state.flags[e.needs]) {
      toast(e.lockedLine || 'The way up is shut — the oak door is still locked.');
      return;
    }
    state.scene = e.to;
    state.pip.x = SCENES[e.to].pipStart.x;
    state.pip.y = SCENES[e.to].pipStart.y;
    state.walkTarget = null;
    spendMinutes(state, 3);
    return;
  }
  // Clicked empty ground: Pip scurries there.
  if (y < SCENE_H && y > SCENES[state.scene].groundY) walkTo(x, y);
}

canvas.addEventListener('mousemove', (ev) => {
  const r = canvas.getBoundingClientRect();
  mouse.x = (ev.clientX - r.left) * (W / r.width);
  mouse.y = (ev.clientY - r.top) * (H / r.height);
  mouse.inside = true;
  const h = state.dialogue ? null : hotspotAt(state, mouse.x, mouse.y);
  hoverId = h ? h.id : null;
  if (state.dialogue) state.dialogueHover = dialogueChoiceAt(state, mouse.x, mouse.y);
});
canvas.addEventListener('mouseleave', () => { mouse.inside = false; hoverId = null; });
canvas.addEventListener('click', (ev) => {
  const r = canvas.getBoundingClientRect();
  clickAt((ev.clientX - r.left) * (W / r.width), (ev.clientY - r.top) * (H / r.height));
});
window.addEventListener('keydown', (ev) => {
  if (ev.key === 'Tab') ev.preventDefault();
  if (state.dialogue && /^[1-9]$/.test(ev.key)) { advanceDialogue(Number(ev.key) - 1); return; }
  handleKey(state, ev.key, showHotspots);
});

function step() {
  syncDeeds(state);
  if (!state.walkTarget) return;
  const dx = state.walkTarget.x - state.pip.x;
  const dy = state.walkTarget.y - state.pip.y;
  const d = Math.hypot(dx, dy);
  if (d < 4) state.walkTarget = null;
  else {
    state.pip.x += (dx / d) * 5;
    state.pip.y += (dy / d) * 5;
  }
}

function drawExits(scene) {
  for (const e of scene.exits) {
    const locked = e.needs && !state.flags[e.needs];
    if (locked) continue; // a shut way has no sign: the locked door says it all
    ctx.save();
    ctx.globalAlpha = 0.95;
    ctx.font = 'bold 15px Georgia, serif';
    const tw = ctx.measureText(e.label).width;
    const bx = e.x + (e.w - tw - 24) / 2;
    ctx.fillStyle = 'rgba(43,33,34,0.85)';
    ctx.beginPath(); ctx.roundRect(bx, e.y + 40, tw + 24, 32, 16); ctx.fill();
    ctx.fillStyle = '#fff3d6';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(e.label, bx + 12, e.y + 57);
    ctx.restore();
  }
}

function draw() {
  const scene = SCENES[state.scene];
  paintScene(ctx, scene, state);
  // Every figure is lit by the place's own key light (light.js): a contact
  // shadow at the feet, the near side warmed, the far side shaded.
  // fig(x, y = feet, height in px, painter on the figure's own layer).
  const fig = (x, y, h, paint) => litFigure(ctx, state.scene, x, y, h, paint);
  if (state.scene === 'market') {
    fig(250, 494, 150, (c) => drawToad(c, 250, 494, 1.15));
    fig(1012, 318, 90, (c) => drawMagpie(c, 1012, 318, 1.25));
  }
  if (state.scene === 'willow') fig(560, 490, 160, (c) => drawNewt(c, 560, 490, 1.1));
  if (state.scene === 'loft') fig(645, 500, 150, (c) => drawGrandad(c, 645, 500, 1.05, !!state.flags.grandadAwake));
  if (state.scene === 'crown') fig(830, 472, 150, (c) => drawOwl(c, 830, 472, 1.05, state.flags.scarfGiven));
  // Mrs Beetle waits on her doorstep for the post (and goes to bed once she
  // has her snowdrop).
  if (state.scene === 'oakdoor' && !state.flags.snowdropGiven) fig(1110, 516, 140, (c) => drawBeetle(c, 1110, 516, 1.05));
  // Queen Clover on the Bee Tree step; Hazel among her sacks.
  if (state.scene === 'beetree') fig(790, 452, 150, (c) => drawBee(c, 790, 452, 1.12, state.flags.beeWarm));
  if (state.scene === 'nutstore') fig(840, 500, 165, (c) => drawSquirrel(c, 840, 500, 1.1));
  if (state.scene === 'falls') fig(900, 516, 185, (c) => drawMole(c, 900, 516, 1.15, state.flags.moleSees));
  // The wood remembers: once the song plays, everyone Pip brought post or a
  // kindness to comes up the stairs to listen.
  if (state.scene === 'hollow' && state.flags.boxPlaying) {
    const f = state.flags;
    if (f.hazelLetter) fig(1200, 474, 80, (c) => drawSquirrel(c, 1200, 474, 0.55));
    if (f.moleSees) fig(1010, 472, 80, (c) => drawMole(c, 1010, 472, 0.5, true));
    if (f.beeWarm) fig(520, 250, 60, (c) => drawBee(c, 520, 250, 0.45, true));
    if (f.ciderGiven) fig(140, 612, 105, (c) => drawToad(c, 140, 612, 0.8));
    if (f.newtLetter) fig(300, 606, 105, (c) => drawNewt(c, 300, 606, 0.72));
    if (f.beetleLetter) fig(400, 612, 105, (c) => drawBeetle(c, 400, 612, 0.8));
    if (f.magpieLetter) fig(1090, 128, 70, (c) => drawMagpie(c, 1090, 128, 1.0));
    if (f.scarfGiven) fig(930, 214, 80, (c) => drawOwl(c, 930, 214, 0.55, true));
    if (f.grandadAwake) fig(230, 470, 85, (c) => drawGrandad(c, 230, 470, 0.6, true));
  }
  fig(state.pip.x, state.pip.y, 150, (c) => drawPip(c, state));
  lightPass(ctx, state.scene);
  if (!state.won) drawExits(scene);
  const visible = hotspotsFor(state.scene).filter((h) => hotspotVisible(h, state.flags));
  // Screenshots label the main hotspots only; small "minor" ones (extra
  // looks around the scene) still show on hover and with Tab.
  const labelled = state.forceLabels && !showHotspots.value ? visible.filter((h) => !h.minor || h.id === state.forceHover) : visible;
  if (showHotspots.value || hoverId || state.forceLabels) drawHotspotLabels(ctx, labelled, hoverId || state.forceHover || null);
  drawTopBar(ctx, state, scene);
  drawInventory(ctx, state);
  drawDialogue(ctx, state);
  drawToast(ctx, state);
  if (state.won) drawWinCard(ctx, state);
  if (state.lost) drawSnowCard(ctx, state);
  if (mouse.inside && !state.dialogue && !state.won && !state.lost) {
    const h = hotspotAt(state, mouse.x, mouse.y);
    const e = h ? null : exitAt(state, mouse.x, mouse.y);
    drawCursorTip(ctx, mouse, h ? { label: h.label, verb: h.verb, selected: state.selected, selectedName: state.selected ? ITEMS[state.selected].name : null } : e ? { label: e.label, verb: 'GO', selected: null } : null);
  }
  if (firstFrame) {
    firstFrame = false;
    document.title = 'shot ready';
  }
  void PAL;
}

// ---- self-play check: ?play=1 clicks the whole winning path through the same
// clickAt() the canvas uses, then writes the result into the page title. ----
if (params.get('play')) {
  // Item selects are by id: ['select …', 'sel', itemId] clicks that item's
  // satchel slot wherever it sits. The run fails if the satchel ever holds
  // more than SATCHEL_SLOTS items.
  const steps = [
    ['talk to Bramble', 250, 410],
    ['ask how to wake the box', 220, 598],
    ['ask about the key', 220, 598],
    ['say thank you', 220, 598],
    ['take a honey cake from the bakery', 565, 374],
    ['select the honey cake', 'sel', 'cake'],
    ['feed Sheldon the snail', 704, 226],
    ['take nettle tea from the tea room', 760, 340],
    ['select the magpie letter', 'sel', 'letterMagpie'],
    ['deliver it to the magpie', 1020, 250], // + pin
    ['go into the Acorn Post Office', 1185, 350],
    ['take the mittens from lost property', 1040, 445],
    ['back to the market', 110, 490],
    ['go down to the Willow Stream', 80, 485],
    ['select the newt letter', 'sel', 'letterNewt'],
    ['deliver it to Newt', 560, 425], // + cup
    ['go down to the Lily Pond', 85, 275],
    ['cut a reed', 145, 400],
    ['select the reed', 'sel', 'reed'],
    ['pole the pads into a bridge', 640, 400],
    ['fish out the bottle letter', 900, 478],
    ['pick a glowcap', 335, 480],
    ['cross the pads to the Bee Tree', 640, 195],
    ['select Queen Clover’s letter', 'sel', 'letterBee'],
    ['deliver it to Queen Clover', 790, 375], // + candle
    ['select the mittens', 'sel', 'mittens'],
    ['give Queen Clover her mittens', 790, 375], // + honey pot
    ['back over the pads', 110, 490],
    ['back up the stream', 1185, 555],
    ['go into the mill', 965, 226],
    ['climb up to the loft', 1210, 120],
    ['select the nettle tea', 'sel', 'tea'],
    ['wake Grandad Newt', 645, 430],
    ['select the bottle letter', 'sel', 'bottle'],
    ['deliver it to Grandad Newt', 645, 430],
    ['back down to the mill', 1170, 490],
    ['take a chestnut from the stove', 410, 400],
    ['back out to the stream', 110, 490],
    ['pick a snowdrop', 435, 455],
    ['back to the market', 1185, 476],
    ['select the cider cup', 'sel', 'cup'],
    ['give Bramble the cider', 250, 410],
    ['select the chestnut', 'sel', 'chestnut'],
    ['warm Bramble’s paws', 250, 410],
    ['select the honey pot', 'sel', 'honeypot'],
    ['give the honey to the bakery', 565, 374],
    ['open the cart drawer', 502, 454], // + oil
    ['go into the Acorn Post Office', 1185, 350],
    ['take the snowflake stamp', 635, 364],
    ['back to the market', 110, 490],
    ['go up to the oak door', 1185, 476],
    ['select the beetle letter', 'sel', 'letterBeetle'],
    ['deliver it to Mrs Beetle', 1035, 450], // + crank
    ['select the snowdrop', 'sel', 'snowdrop'],
    ['give Mrs Beetle the snowdrop', 1035, 450],
    ['go along the hill road', 1225, 525],
    ['take a pinch of salt', 360, 432],
    ['select the salt', 'sel', 'salt'],
    ['melt the frozen gate', 1120, 370],
    ['select the stamp', 'sel', 'stamp'],
    ['frank the hill-road postbox', 564, 410],
    ['pick rowan berries', 780, 350],
    ['select the berries', 'sel', 'berries'],
    ['give the snow-mouse a face', 936, 413],
    ['go up to Hazel’s Nut Store', 1140, 185],
    ['select the glowcap', 'sel', 'glowcap'],
    ['light Hazel’s lamp', 600, 165],
    ['select Hazel’s letter', 'sel', 'letterHazel'],
    ['deliver it to Hazel', 845, 405], // + walnut
    ['back down to the hill road', 110, 490],
    ['back to the Oak Door', 110, 555],
    ['select the walnut', 'sel', 'walnut'],
    ['give Mrs Beetle the walnut', 1035, 450],
    ['take the key from the third step', 650, 490],
    ['take the parcel from the Acorn Post box', 257, 450],
    ['take Hoot’s scarf from the washing line', 1165, 402],
    ['select the key', 'sel', 'key'],
    ['unlock the door', 645, 380],
    ['go into the hollow', 645, 176],
    ['select the parcel', 'sel', 'parcel'],
    ['deliver the parcel to the music box', 640, 360],
    ['select the candle', 'sel', 'candle'],
    ['set the candle in the knot-hole', 1090, 220],
    ['climb up to the Oak Crown', 1170, 490],
    ['select the scarf', 'sel', 'scarf'],
    ['give Hoot her scarf', 830, 420],
    ['back down to the hollow', 110, 490],
    ['select the oil', 'sel', 'oil'],
    ['oil the music box', 640, 360],
    ['select the pin', 'sel', 'pin'],
    ['mend the comb', 640, 360],
    ['select the crank', 'sel', 'crank'],
    ['wind the music box', 640, 360],
  ];
  let i = 0;
  let peak = 0;
  const tick = () => {
    if (i >= steps.length) {
      document.title = state.won ? `play ok | peak satchel ${peak}/${SATCHEL_SLOTS} | ${stateSummary(state)}` : `play FAIL: box never played | ${stateSummary(state)}`;
      return;
    }
    try {
      let [, x, y] = steps[i];
      if (x === 'sel') {
        const idx = state.inventory.indexOf(y);
        if (idx < 0) throw new Error(`${y} not in satchel`);
        const r = slotRect(idx);
        x = r.x + r.w / 2; y = r.y + r.h / 2;
      }
      clickAt(x, y);
      peak = Math.max(peak, state.inventory.length);
      if (state.inventory.length > SATCHEL_SLOTS) throw new Error(`satchel over ${SATCHEL_SLOTS}`);
    } catch (err) {
      document.title = `play FAIL step ${i} (${steps[i][0]}): ${err} | ${stateSummary(state)}`;
      return;
    }
    i++;
    setTimeout(tick, 250);
  };
  setTimeout(tick, 500);
}

function frame() {
  step();
  draw();
  requestAnimationFrame(frame);
}
frame();
