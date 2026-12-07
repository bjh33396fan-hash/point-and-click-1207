// ROLE: the game itself — loop, clicks, and the rules that answer them.
// Click a hotspot and Pip scurries to it while the answer shows at once;
// every action costs a few minutes before the first snow, so the hour matters.
// No real-time drain: the game never leaves you waiting for a clock.
import { W, H, SCENE_H, PAL } from './config.js';
import { freshState, hasItem, addItem, removeItem, remember, log, spendMinutes, stateSummary } from './state.js';
import { SCENES } from './scenes.js';
import { hotspotsFor, hotspotVisible } from './hotspots.js';
import { ITEMS } from './items.js';
import { findCombo, WRONG_COMBO_LINES } from './combos.js';
import { DIALOGUE, dialogueStep } from './dialogue.js';
import { paintScene } from './painters.js';
import { drawPip, drawToad, drawMagpie, drawNewt, drawBeetle, drawOwl, drawGrandad } from './characters.js';
import { drawTopBar, drawInventory, drawHotspotLabels, drawDialogue, drawToast, drawWinCard, drawSnowCard, drawCursorTip, hotspotCenter } from './ui.js';
import { makeMouse, hotspotAt, exitAt, slotAt, dialogueChoiceAt, handleKey } from './input.js';
import { applyShot } from './shots.js';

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
const TAKE_FLAG = { oil: 'hasOil', pin: 'hasPin', key: 'hasKey', snowdrop: 'hasSnowdrop', parcel: 'hasParcel', scarf: 'hasScarf', cake: 'hasCake', chestnut: 'hasChestnut', tea: 'hasTea' };

function toast(text) {
  state.toast = { text };
  setTimeout(() => { if (state.toast && state.toast.text === text) state.toast = null; }, 4200);
}

function walkTo(x, y) {
  // At the Willow Stream Pip keeps to the bank and never walks into the water.
  if (state.scene === 'willow') y = Math.min(y, 499);
  state.walkTarget = { x, y };
  state.pip.face = x >= state.pip.x ? 1 : -1;
}

function openDialogue(treeName) {
  const tree = DIALOGUE[treeName];
  if (!tree) return;
  const step = dialogueStep(tree, 'open', state);
  state.dialogue = { speaker: tree.speaker, tree: treeName, node: 'open', text: step.text, choices: step.choices };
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
      toast('The way up is shut — the oak door is still locked.');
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
  if (state.scene === 'market') {
    drawToad(ctx, 250, 492, 1.05);
    drawMagpie(ctx, 1012, 318, 1.15);
  }
  if (state.scene === 'willow') drawNewt(ctx, 560, 490, 1.0);
  if (state.scene === 'loft' && !state.flags.grandadAwake) drawGrandad(ctx, 645, 500, 0.95, false);
  if (state.scene === 'loft' && state.flags.grandadAwake) drawGrandad(ctx, 645, 500, 0.95, true);
  if (state.scene === 'crown') drawOwl(ctx, 830, 472, 0.95, state.flags.scarfGiven);
  // Mrs Beetle waits on her doorstep for the post (and goes to bed once she
  // has her snowdrop).
  if (state.scene === 'oakdoor' && !state.flags.snowdropGiven) drawBeetle(ctx, 1110, 516, 0.95);
  // The wood remembers: once the song plays, everyone Pip brought post or a
  // kindness to comes up the stairs to listen.
  if (state.scene === 'hollow' && state.flags.boxPlaying) {
    const f = state.flags;
    if (f.ciderGiven) drawToad(ctx, 140, 612, 0.8);
    if (f.newtLetter) drawNewt(ctx, 300, 606, 0.72);
    if (f.beetleLetter) drawBeetle(ctx, 400, 612, 0.8);
    if (f.magpieLetter) drawMagpie(ctx, 1090, 128, 1.0);
    if (f.scarfGiven) drawOwl(ctx, 930, 214, 0.55, true);
    if (f.grandadAwake) drawGrandad(ctx, 230, 470, 0.6, true);
  }
  drawPip(ctx, state);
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
  // Satchel slot i is centred at x = 70 + 104 * i, y = 679.
  const steps = [
    ['talk to Bramble', 250, 410],
    ['ask how to wake the box', 220, 598],
    ['ask about the key', 220, 598],
    ['say thank you', 220, 598],
    ['open the cart drawer', 502, 454], // satchel: magpie, beetle, newt letters, oil
    ['take a honey cake from the bakery', 565, 374], // + cake
    ['select the honey cake', 486, 679],
    ['feed Sheldon the snail', 704, 226], // satchel: magpie, beetle, newt letters, oil
    ['take nettle tea from the tea room', 760, 340], // + tea
    ['select the magpie letter', 70, 679],
    ['deliver it to the magpie', 1020, 250], // satchel: beetle, newt, oil, tea, pin
    ['go down to the Willow Stream', 80, 485],
    ['select the newt letter', 174, 679],
    ['deliver it to Newt', 560, 425], // satchel: beetle, oil, tea, pin, cup
    ['pick a snowdrop', 435, 455], // + snowdrop
    ['go into the mill', 965, 226],
    ['take a chestnut from the stove', 410, 400], // satchel: beetle, oil, tea, pin, cup, snowdrop, chestnut
    ['climb up to the loft', 1210, 120],
    ['select the nettle tea', 278, 679],
    ['wake Grandad Newt', 645, 430], // satchel: beetle, oil, pin, cup, snowdrop, chestnut
    ['back down to the mill', 1170, 490],
    ['back out to the stream', 110, 490],
    ['back to the market', 1185, 476],
    ['select the cider cup', 382, 679],
    ['give Bramble the cider', 250, 410], // satchel: beetle, oil, pin, snowdrop, chestnut
    ['select the chestnut', 486, 679],
    ['warm Bramble’s paws', 250, 410], // satchel: beetle, oil, pin, snowdrop
    ['go up to the oak door', 1185, 476],
    ['take the key from the third step', 650, 490], // + key
    ['take the parcel from the Acorn Post box', 257, 450], // + parcel
    ['select the beetle letter', 70, 679],
    ['deliver it to Mrs Beetle', 1035, 450], // satchel: oil, pin, snowdrop, key, parcel, crank
    ['select the snowdrop', 278, 679],
    ['give Mrs Beetle the snowdrop', 1035, 450], // satchel: oil, pin, key, parcel, crank
    ['take Hoot’s scarf from the washing line', 1165, 402], // + scarf
    ['select the key', 278, 679],
    ['unlock the door', 645, 380],
    ['go into the hollow', 645, 176],
    ['select the parcel', 382, 679],
    ['deliver the parcel to the music box', 640, 360], // satchel: oil, pin, key, crank, scarf
    ['climb up to the Oak Crown', 1170, 490],
    ['select the scarf', 486, 679],
    ['give Hoot her scarf', 830, 420], // satchel: oil, pin, key, crank
    ['back down to the hollow', 110, 490],
    ['select the oil', 70, 679],
    ['oil the music box', 640, 360], // satchel: pin, key, crank
    ['select the pin', 70, 679],
    ['mend the comb', 640, 360], // satchel: key, crank
    ['select the crank', 174, 679],
    ['wind the music box', 640, 360],
  ];
  let i = 0;
  const tick = () => {
    if (i >= steps.length) {
      document.title = state.won ? `play ok | ${stateSummary(state)}` : `play FAIL: box never played | ${stateSummary(state)}`;
      return;
    }
    try {
      clickAt(steps[i][1], steps[i][2]);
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
