// ROLE: the interface — title tag, snow clock, satchel strip, dialogue strip,
// hotspot markers, cursor tooltip and result toast. Kept slim so the painted
// scene fills the frame: the cover shows a hotspot marker on three things, one
// line of dialogue, and two items in the satchel.
import { PAL, W, H, HUD_H, SCENE_H } from './config.js';
import { ITEMS, slotRect, drawItemIcon, SATCHEL_SLOTS, ITEM_ORDER } from './items.js';
import { SCENE_COUNT } from './scenes.js';
// People who answer Pip, each with a dialogue tree: Bramble, the magpie, Newt,
// Mrs Beetle, Hoot the owl, Sheldon the lantern snail, Grandad Newt, Queen
// Clover the bee, Hazel the squirrel, Tumble the mole, Inkwell the hedgehog and Mum. Endings: the table ENDINGS below
// (eight ways the song can play) plus the snow coming first.
const CHARACTER_COUNT = 12;
// Puzzles, counted from the data: every item use that changes the story
// (COMBOS rows that set flags), every action gated behind what someone told
// Pip (lockedWhen), and the button hunt.
const PUZZLE_COUNT = COMBOS.filter((c) => c.set && Object.keys(c.set).length).length
  + HOTSPOTS.filter((h) => h.lockedWhen).length + 1;
// The whole game's size, counted from the tables above: places, puzzles,
// items, people and endings (the top bar shows places and endings).
export const SCOPE = () => ({ places: SCENE_COUNT, puzzles: PUZZLE_COUNT, items: ITEM_ORDER.length, characters: CHARACTER_COUNT, endings: ENDINGS.length + 1 });
import { COMBOS } from './combos.js';
import { HOTSPOTS } from './hotspots.js';
import { drawSnail } from './painters.js';
import { DEEDS, deedText } from './memories.js';
import { sparkle, mulberry32 } from './ink.js';
import { drawToad, drawMagpie, drawNewt, drawBeetle, drawOwl, drawGrandad, drawSquirrel, drawBee, drawMole, drawHedgehog, drawMum } from './characters.js';

// The round's tallies, shared by the goal chip and the win card.
export function tally(f) {
  return {
    post: [f.magpieLetter, f.beetleLetter, f.newtLetter, f.parcelDelivered, f.beeLetter, f.hazelLetter, f.bottleLetter].filter(Boolean).length,
    kind: [f.ciderGiven, f.snowdropGiven, f.scarfGiven, f.grandadAwake, f.beeWarm].filter(Boolean).length,
    secrets: [f.snailFed, f.chestnutGiven, f.candleLit].filter(Boolean).length,
    buttons: [f.button1, f.button2, f.button3].filter(Boolean).length,
    chores: [f.hillPost, f.snowmanDone, f.feastHoney, f.walnutGiven].filter(Boolean).length,
  };
}
export const POST_TOTAL = 7, KIND_TOTAL = 5, SECRET_TOTAL = 3;

// The ways the winter song can end, best first: the first row whose test
// passes is the ending shown. The snow coming first is the ninth ending.
export const ENDINGS = [
  { title: 'SECRET ENDING · THE WHOLE WOOD SINGS', line: 'Every stair lit, every paw warm, every friend here — and Mum beside Pip, hearing her satchel come home.',
    test: (t, state) => t.post === POST_TOTAL && t.kind === KIND_TOTAL && t.secrets === SECRET_TOTAL && state.flags.hearthLit && state.flags.mumSeal },
  { title: 'A PERFECT ROUND', line: 'Every letter read, every friend warm. The box plays under its new star, and nobody in the wood was forgotten.',
    test: (t) => t.post === POST_TOTAL && t.kind === KIND_TOTAL },
  { title: 'TWO PAGES, SIDE BY SIDE', line: 'Every letter delivered, and Mum’s acorn seal under Pip’s first page: thirty winters, then one more.',
    test: (t, state) => t.post === POST_TOTAL && state.flags.mumSeal },
  { title: 'THE LAST LETTER HOME', line: 'All seven deliveries made before the snow — though a few friends in the wood are still cold tonight.',
    test: (t) => t.post === POST_TOTAL },
  { title: 'A WARM WOOD', line: 'Everyone Pip met is warm tonight. Some of the post will have to wait for the spring song.',
    test: (t) => t.kind === KIND_TOTAL },
  { title: 'HOME BY THE FIRE', line: 'Not every letter got there — but Mum’s hearth is lit, and she hears the song from her chair, mug in paw.',
    test: (t, state) => state.flags.hearthLit },
  { title: 'THE EARLY SONG', line: 'Pip ran straight for the Oak and the song played long before the snow. The rest of the round can wait for morning.',
    test: (t, state) => state.minutesLeft >= 70 },
  { title: 'THE WINTER SONG PLAYS', line: 'The box plays and every burrow closes its door — but someone in the wood is still waiting on Pip…',
    test: () => true },
];
const ENDING_COUNT = ENDINGS.length + 1;

// Who is talking, as a round portrait at the left of the dialogue strip.
const PORTRAITS = {
  bramble: (ctx, cx, cy) => drawToad(ctx, cx, cy + 50, 0.6),
  magpie: (ctx, cx, cy) => drawMagpie(ctx, cx + 4, cy + 34, 1.5),
  newt: (ctx, cx, cy) => drawNewt(ctx, cx - 4, cy + 72, 0.62),
  beetle: (ctx, cx, cy) => drawBeetle(ctx, cx + 14, cy + 36, 0.9),
  owl: (ctx, cx, cy) => drawOwl(ctx, cx, cy + 76, 0.6, false),
  snail: (ctx, cx, cy) => { ctx.save(); ctx.translate(cx, cy); ctx.scale(1.9, 1.9); drawSnail(ctx, -4, 10); ctx.restore(); },
  grandad: (ctx, cx, cy) => drawGrandad(ctx, cx - 4, cy + 80, 0.55, false),
  hazel: (ctx, cx, cy) => drawSquirrel(ctx, cx - 6, cy + 74, 0.62),
  bee: (ctx, cx, cy) => drawBee(ctx, cx, cy + 70, 0.58, false),
  mole: (ctx, cx, cy) => drawMole(ctx, cx - 4, cy + 84, 0.58, true),
  inkwell: (ctx, cx, cy) => drawHedgehog(ctx, cx + 4, cy + 72, 0.56, false),
  mum: (ctx, cx, cy) => drawMum(ctx, cx + 34, cy + 104, 0.9, true),
};

// Every panel the same way: a soft drop shadow, the paper fill with a faint
// top-lit gradient, an ink edge, and a thin gold line just inside it.
function panel(ctx, x, y, w, h, r = 10, fill = PAL.uiPanel) {
  ctx.save();
  ctx.shadowColor = 'rgba(20,10,24,0.45)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
  ctx.fillStyle = fill;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
  ctx.restore();
  ctx.save();
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, 'rgba(255,255,255,0.18)');
  g.addColorStop(1, 'rgba(120,80,40,0.10)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = PAL.uiEdge; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.stroke();
  if (h > 20 && w > 20) {
    ctx.strokeStyle = 'rgba(196,150,60,0.7)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect(x + 4, y + 4, w - 8, h - 8, Math.max(2, r - 4)); ctx.stroke();
  }
}

// Top corners only: the game's name + place on the left, the snow clock right.
export function drawTopBar(ctx, state, scene) {
  ctx.save();
  ctx.font = 'bold 20px Georgia, serif';
  const title = `ACORN POST · ${scene.tag}`;
  const tw = ctx.measureText(title).width;
  panel(ctx, 14, 12, tw + 32, 40, 20, 'rgba(248,239,218,0.94)');
  ctx.fillStyle = PAL.ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(title, 30, 33);
  const clock = state.minutesLeft > 0 ? `FIRST SNOW IN ${state.minutesLeft} MIN` : 'THE SNOW IS HERE';
  const cw = ctx.measureText(clock).width;
  panel(ctx, W - cw - 46, 12, cw + 32, 40, 20, state.minutesLeft <= 15 ? '#ffe0c8' : 'rgba(248,239,218,0.94)');
  ctx.fillStyle = state.minutesLeft <= 15 ? PAL.accent : PAL.ink;
  ctx.fillText(clock, W - cw - 30, 33);
  // Centre: the story's hook, with the two numbers that matter most.
  ctx.font = 'italic bold 14px Georgia, serif';
  const scope = `The wood remembers what you do  ·  ${SCENE_COUNT} places  ·  ${ENDING_COUNT} endings`;
  const sw = ctx.measureText(scope).width;
  const left = 14 + tw + 32, right = W - cw - 46;
  const sx = (left + right) / 2 - sw / 2 - 14;
  if (sw + 28 < right - left - 16) {
    ctx.fillStyle = 'rgba(43,33,34,0.78)';
    ctx.beginPath(); ctx.roundRect(sx, 19, sw + 28, 26, 13); ctx.fill();
    ctx.fillStyle = '#ffe9a8'; ctx.textAlign = 'left';
    ctx.fillText(scope, sx + 14, 33);
  }
  // Under the title: tonight's goal and how the round is going.
  const t = tally(state.flags);
  const goal = `GOAL: wake the Old Oak’s music box   ·   Post ${t.post}/${POST_TOTAL}   ·   Kindnesses ${t.kind}/${KIND_TOTAL}`;
  ctx.font = 'bold 14px Georgia, serif';
  const gw = ctx.measureText(goal).width;
  panel(ctx, 14, 58, gw + 28, 28, 14, 'rgba(248,239,218,0.9)');
  ctx.fillStyle = PAL.accent; ctx.textAlign = 'left';
  ctx.fillText(goal, 28, 73);
  ctx.restore();
}

// The satchel strip: every carried item in a slot, the selected one raised.
// The right side carries the latest discovery and the selected item's blurb.
export function drawInventory(ctx, state) {
  // A dark leather strip, lit from above, with a gold stitched seam on top.
  const strip = ctx.createLinearGradient(0, SCENE_H, 0, SCENE_H + HUD_H);
  strip.addColorStop(0, '#4a352c');
  strip.addColorStop(1, '#2c1f1a');
  ctx.fillStyle = strip;
  ctx.fillRect(0, SCENE_H, W, HUD_H);
  ctx.fillStyle = '#c4963c'; ctx.fillRect(0, SCENE_H, W, 2);
  ctx.save();
  ctx.strokeStyle = 'rgba(232,200,120,0.45)'; ctx.lineWidth = 1; ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.moveTo(0, SCENE_H + 6); ctx.lineTo(W, SCENE_H + 6); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = '#e8d6b0'; ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  const inv = state.inventory;
  for (let i = 0; i < Math.max(inv.length, SATCHEL_SLOTS); i++) {
    const r = slotRect(i);
    const held = inv[i];
    const selected = held && state.selected === held;
    ctx.save();
    if (selected) ctx.translate(0, -4);
    if (held) { ctx.shadowColor = selected ? 'rgba(255,198,90,0.75)' : 'rgba(0,0,0,0.45)'; ctx.shadowBlur = selected ? 14 : 5; ctx.shadowOffsetY = selected ? 0 : 2; }
    ctx.fillStyle = selected ? '#ffe9a8' : held ? '#f1e3c4' : 'rgba(18,10,8,0.35)';
    ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 8); ctx.fill();
    ctx.shadowColor = 'transparent';
    if (held) {
      // Raised tile: light on the top edge, a darker lip at the bottom.
      const t = ctx.createLinearGradient(0, r.y, 0, r.y + r.h);
      t.addColorStop(0, 'rgba(255,255,255,0.35)');
      t.addColorStop(0.5, 'rgba(255,255,255,0)');
      t.addColorStop(1, 'rgba(110,70,30,0.22)');
      ctx.fillStyle = t;
      ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 8); ctx.fill();
    }
    ctx.strokeStyle = selected ? PAL.accent : held ? '#c4963c' : 'rgba(232,214,176,0.35)';
    ctx.lineWidth = selected ? 3.5 : held ? 2 : 1.5;
    ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 8); ctx.stroke();
    if (held) {
      drawItemIcon(ctx, held, r.x + r.w / 2, r.y + 23, 0.92);
      ctx.fillStyle = PAL.ink; ctx.font = 'bold 11px Georgia, serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(ITEMS[held].name, r.x + r.w / 2, r.y + r.h - 11, r.w - 6);
    }
    ctx.restore();
  }
  // Right of the satchel: what the wood remembers — the deed count and the
  // two most recent deeds, newest first; the selected item's blurb below.
  const deeds = state.deeds || [];
  const rx = W - 26, rw = W - 806;
  ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#f6d77a'; ctx.font = 'bold 14px Georgia, serif';
  ctx.fillText(`THE WOOD REMEMBERS  ·  ${deeds.length} OF ${DEEDS.length} DEEDS`, rx, SCENE_H + 17, rw);
  ctx.fillStyle = '#ffe9a8'; ctx.font = 'italic 15px Georgia, serif';
  const recent = deeds.slice(-2).reverse();
  recent.forEach((f, i) => ctx.fillText(`✓ ${deedText(f)}`, rx, SCENE_H + 40 + i * 20, rw));
  if (!recent.length) {
    ctx.fillStyle = '#e8d6b0'; ctx.font = '14px Georgia, serif';
    ctx.fillText(state.selected ? `${ITEMS[state.selected].name}: ${ITEMS[state.selected].blurb}` : 'Pick an item, then click where to use it', rx, SCENE_H + 46, rw);
  }
}

// Hotspot markers: a small gold sparkle on the thing plus a name tag, the
// hovered one bright. No boxes: the scene stays a picture.
export function drawHotspotLabels(ctx, hotspots, hoverId) {
  const rnd = mulberry32(17);
  for (const h of hotspots) {
    const c = hotspotCenter(h);
    const hovered = h.id === hoverId;
    const label = `${h.verb} · ${h.label}`;
    ctx.save();
    ctx.font = `bold ${hovered ? 16 : 14}px Georgia, serif`;
    const tw = ctx.measureText(label).width;
    const mx = c.x + (h.markDx ?? 0), my = c.y + (h.markDy ?? 0);
    // Marker: a soft ring and a sparkle.
    ctx.fillStyle = hovered ? 'rgba(255,233,168,0.55)' : 'rgba(255,233,168,0.3)';
    ctx.beginPath(); ctx.arc(mx, my, hovered ? 16 : 12, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = hovered ? PAL.accent : '#fff3c4'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(mx, my, hovered ? 16 : 12, 0, Math.PI * 2); ctx.stroke();
    sparkle(ctx, mx, my, 7, rnd, hovered ? PAL.accent : '#fff3c4');
    // Name tag just above the marker.
    const bx = Math.max(8, Math.min(W - tw - 26, mx - tw / 2 - 9));
    const by = my - 44;
    ctx.fillStyle = hovered ? '#ffe9a8' : 'rgba(43,33,34,0.82)';
    ctx.beginPath(); ctx.roundRect(bx, by, tw + 18, 24, 12); ctx.fill();
    if (hovered) { ctx.strokeStyle = PAL.accent; ctx.lineWidth = 2.5; ctx.stroke(); }
    ctx.fillStyle = hovered ? PAL.ink : '#fff3d6';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(label, bx + 9, by + 13);
    ctx.restore();
  }
}

export function hotspotCenter(h) {
  if (h.shape.type === 'ellipse') return { x: h.shape.x, y: h.shape.y };
  return { x: h.shape.x + h.shape.w / 2, y: h.shape.y + h.shape.h / 2 };
}

// Dialogue strip geometry, shared with input.js so clicks match the drawing.
// TEXT_X leaves room for the speaker's portrait on the left.
export const DLG = { x: 16, w: W - 32, h: 112, chipW: 290, chipH: 30, chipGap: 12, textX: 112 };
export function dialogueBox() {
  return { x: DLG.x, y: SCENE_H - DLG.h - 8, w: DLG.w, h: DLG.h };
}
export function choiceRect(i) {
  const b = dialogueBox();
  return { x: b.x + DLG.textX + i * (DLG.chipW + DLG.chipGap), y: b.y + b.h - DLG.chipH - 10, w: DLG.chipW, h: DLG.chipH };
}

// The dialogue strip: portrait, speaker, the line, and one row of reply
// chips. Slim and bottom-anchored so the scene stays in view above it.
export function drawDialogue(ctx, state) {
  const d = state.dialogue;
  if (!d) return;
  const b = dialogueBox();
  panel(ctx, b.x, b.y, b.w, b.h, 14, 'rgba(248,239,218,0.96)');
  const pcx = b.x + 56, pcy = b.y + b.h / 2, pr = 42;
  ctx.save();
  ctx.fillStyle = '#e9d3a6';
  ctx.beginPath(); ctx.arc(pcx, pcy, pr, 0, Math.PI * 2); ctx.fill();
  ctx.clip();
  if (PORTRAITS[d.tree]) PORTRAITS[d.tree](ctx, pcx, pcy);
  ctx.restore();
  ctx.strokeStyle = PAL.accent; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(pcx, pcy, pr, 0, Math.PI * 2); ctx.stroke();
  const tx = b.x + DLG.textX;
  ctx.fillStyle = PAL.accent; ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(d.speaker.toUpperCase(), tx, b.y + 18);
  if (d.recall) {
    // The wood remembers: a gold tag saying what this friend remembers.
    const nameW = ctx.measureText(d.speaker.toUpperCase()).width;
    ctx.font = 'italic bold 14px Georgia, serif';
    const tag = `✦ ${d.recall}`;
    const tw = ctx.measureText(tag).width + 24;
    const rx = tx + nameW + 14;
    ctx.fillStyle = '#f6d77a';
    ctx.beginPath(); ctx.roundRect(rx, b.y + 6, tw, 24, 12); ctx.fill();
    ctx.strokeStyle = '#b07d1e'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(rx, b.y + 6, tw, 24, 12); ctx.stroke();
    ctx.fillStyle = '#5a3a0e';
    ctx.fillText(tag, rx + 12, b.y + 19);
  }
  ctx.fillStyle = PAL.ink; ctx.font = '18px Georgia, serif';
  wrapText(ctx, d.text, tx, b.y + 42, b.w - DLG.textX - 22, 22, 2);
  d.choices.forEach((c, i) => {
    const r = choiceRect(i);
    const hovered = state.dialogueHover === i;
    ctx.fillStyle = hovered ? '#ffe9a8' : '#efe1c2';
    ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 15); ctx.fill();
    ctx.strokeStyle = hovered ? PAL.accent : PAL.uiEdge; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 15); ctx.stroke();
    ctx.fillStyle = PAL.ink; ctx.font = '15px Georgia, serif';
    ctx.fillText(`${i + 1}. ${c.label}`, r.x + 14, r.y + r.h / 2 + 1);
  });
  if (d.choices.length === 0) {
    ctx.fillStyle = 'rgba(43,33,34,0.6)'; ctx.font = 'italic 14px Georgia, serif';
    ctx.fillText('(click to continue)', b.x + DLG.textX, b.y + b.h - 22);
  }
}

function wrapText(ctx, text, x, y, maxW, lh, maxLines) {
  const words = text.split(' ');
  let line = '';
  let yy = y;
  let n = 0;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, yy);
      n++;
      if (n >= maxLines) return;
      line = w;
      yy += lh;
    } else line = test;
  }
  ctx.fillText(line, x, yy);
}

// One-line result toast under the title.
export function drawToast(ctx, state) {
  if (!state.toast) return;
  ctx.save();
  ctx.font = 'bold 18px Georgia, serif';
  const tw = Math.min(ctx.measureText(state.toast.text).width, W - 120);
  ctx.fillStyle = 'rgba(43,33,34,0.9)';
  ctx.beginPath(); ctx.roundRect((W - tw) / 2 - 18, 96, tw + 36, 34, 17); ctx.fill();
  ctx.fillStyle = '#ffe9a8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(state.toast.text, W / 2, 114, W - 120);
  ctx.restore();
}

// Win card: the ending, drawn low-right so the playing box and its notes show.
// The first ENDINGS row whose test passes names the ending; the stats line
// shows how the round went. (The ninth ending, the snow coming first, is
// drawSnowCard below.)
export function drawWinCard(ctx, state) {
  const t = tally(state.flags);
  const ending = ENDINGS.find((e) => e.test(t, state));
  const deeds = (state.deeds || []).length;
  panel(ctx, 520, 456, 740, 174, 16);
  ctx.fillStyle = PAL.accent; ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(ending.title, 890, 484, 710);
  ctx.fillStyle = PAL.ink; ctx.font = '17px Georgia, serif';
  ctx.fillText(ending.line, 890, 515, 710);
  // What Pip did, named: in the Book of the Wood beside Mum's page, or simply remembered.
  ctx.fillStyle = '#8a5a12'; ctx.font = 'italic bold 17px Georgia, serif';
  ctx.fillText(state.flags.mumSeal
    ? `Pip’s first page in the Book of the Wood, beside Mum’s, under her acorn seal: ${deeds} of ${DEEDS.length} deeds.`
    : state.flags.bookOpen
      ? `Inkwell writes Pip’s first page in the Book of the Wood, beside Mum’s: ${deeds} of ${DEEDS.length} deeds.`
      : `The wood remembers ${deeds} of ${DEEDS.length} deeds — though nobody wrote them in the Book.`, 890, 544, 710);
  ctx.fillStyle = PAL.ink; ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText(`Post ${t.post}/${POST_TOTAL}  ·  Kindnesses ${t.kind}/${KIND_TOTAL}  ·  Secrets ${t.secrets}/${SECRET_TOTAL}  ·  Chores ${t.chores}/4  ·  Buttons ${t.buttons}/3  ·  ${state.minutesLeft} min to spare`, 890, 574, 710);
  ctx.font = 'italic 15px Georgia, serif'; ctx.fillStyle = 'rgba(43,33,34,0.75)';
  ctx.fillText(`Ending ${ENDINGS.indexOf(ending) + 1} of ${ENDING_COUNT}  ·  Click anywhere to play again.`, 890, 606);
}

// The ninth ending: the first snow fell before the music box played.
export function drawSnowCard(ctx, state) {
  ctx.fillStyle = 'rgba(235,240,250,0.35)';
  ctx.fillRect(0, 0, W, SCENE_H);
  panel(ctx, 270, 230, 740, 180, 16);
  ctx.fillStyle = PAL.accent; ctx.font = 'bold 28px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('THE SNOW CAME FIRST', 640, 270);
  ctx.fillStyle = PAL.ink; ctx.font = '17px Georgia, serif';
  ctx.fillText('Midnight, and the Old Oak is silent. The burrows close their doors in the cold,', 640, 308, 700);
  ctx.fillText('and Pip curls up in Mum’s old satchel with the last of the post. Next winter, sooner.', 640, 332, 700);
  ctx.font = 'italic 15px Georgia, serif'; ctx.fillStyle = 'rgba(43,33,34,0.75)';
  ctx.fillText('Click anywhere to try again.', 640, 380);
  void state;
}

// Cursor tooltip: what the pointer says will answer back.
export function drawCursorTip(ctx, mouse, hover) {
  if (!hover) return;
  const label = hover.selected ? `Use ${hover.selectedName} on ${hover.label}` : `${hover.verb} · ${hover.label}`;
  ctx.save();
  ctx.font = 'bold 15px Georgia, serif';
  const tw = ctx.measureText(label).width;
  const x = Math.min(W - tw - 24, mouse.x + 18);
  const y = Math.min(H - 40, mouse.y + 18);
  ctx.fillStyle = 'rgba(43,33,34,0.92)';
  ctx.beginPath(); ctx.roundRect(x, y, tw + 20, 28, 8); ctx.fill();
  ctx.fillStyle = '#ffe9a8'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 10, y + 15);
  ctx.restore();
}
