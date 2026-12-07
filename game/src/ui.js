// ROLE: the interface — title tag, snow clock, satchel strip, dialogue strip,
// hotspot markers, cursor tooltip and result toast. Kept slim so the painted
// scene fills the frame: the cover shows a hotspot marker on three things, one
// line of dialogue, and two items in the satchel.
import { PAL, W, H, HUD_H, SCENE_H } from './config.js';
import { ITEMS, slotRect, drawItemIcon, SATCHEL_SLOTS, ITEM_ORDER } from './items.js';
import { SCENE_COUNT } from './scenes.js';
// People who answer Pip, each with a dialogue tree: Bramble, the magpie, Newt,
// Mrs Beetle, Hoot the owl and Sheldon the lantern snail. Endings: the winter
// song, A Perfect Round, the secret Whole Wood Sings, and the snow coming first.
const CHARACTER_COUNT = 7;
const ENDING_COUNT = 4;
// Puzzles, counted from the data: every item use that changes the story
// (COMBOS rows that set flags), every action gated behind what someone told
// Pip (lockedWhen), and the button hunt.
const PUZZLE_COUNT = COMBOS.filter((c) => c.set && Object.keys(c.set).length).length
  + HOTSPOTS.filter((h) => h.lockedWhen).length + 1;
import { COMBOS } from './combos.js';
import { HOTSPOTS } from './hotspots.js';
import { drawSnail } from './painters.js';
import { sparkle, mulberry32 } from './ink.js';
import { drawToad, drawMagpie, drawNewt, drawBeetle, drawOwl, drawGrandad } from './characters.js';

// Who is talking, as a round portrait at the left of the dialogue strip.
const PORTRAITS = {
  bramble: (ctx, cx, cy) => drawToad(ctx, cx, cy + 50, 0.6),
  magpie: (ctx, cx, cy) => drawMagpie(ctx, cx + 4, cy + 34, 1.5),
  newt: (ctx, cx, cy) => drawNewt(ctx, cx - 4, cy + 72, 0.62),
  beetle: (ctx, cx, cy) => drawBeetle(ctx, cx + 14, cy + 36, 0.9),
  owl: (ctx, cx, cy) => drawOwl(ctx, cx, cy + 76, 0.6, false),
  snail: (ctx, cx, cy) => { ctx.save(); ctx.translate(cx, cy); ctx.scale(1.9, 1.9); drawSnail(ctx, -4, 10); ctx.restore(); },
  grandad: (ctx, cx, cy) => drawGrandad(ctx, cx - 4, cy + 80, 0.55, false),
};

function panel(ctx, x, y, w, h, r = 10, fill = PAL.uiPanel) {
  ctx.fillStyle = fill;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill();
  ctx.strokeStyle = PAL.uiEdge; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.stroke();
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
  // Centre: the size of the whole game, counted from the data tables.
  ctx.font = 'bold 13px Georgia, serif';
  const scope = `${SCENE_COUNT} PLACES  ·  ${PUZZLE_COUNT} PUZZLES  ·  ${ITEM_ORDER.length} ITEMS  ·  ${CHARACTER_COUNT} CHARACTERS  ·  ${ENDING_COUNT} ENDINGS`;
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
  const f = state.flags;
  const post = [f.magpieLetter, f.beetleLetter, f.newtLetter, f.parcelDelivered].filter(Boolean).length;
  const kind = [f.ciderGiven, f.snowdropGiven, f.scarfGiven, f.grandadAwake].filter(Boolean).length;
  const goal = `GOAL: wake the Old Oak’s music box   ·   Post ${post}/4   ·   Kind deeds ${kind}/4`;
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
  ctx.fillStyle = '#3a2a24';
  ctx.fillRect(0, SCENE_H, W, HUD_H);
  ctx.fillStyle = '#e8d6b0'; ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  const inv = state.inventory;
  for (let i = 0; i < Math.max(inv.length, SATCHEL_SLOTS); i++) {
    const r = slotRect(i);
    const held = inv[i];
    const selected = held && state.selected === held;
    ctx.save();
    if (selected) ctx.translate(0, -4);
    ctx.fillStyle = selected ? '#ffe9a8' : held ? '#f1e3c4' : 'rgba(241,227,196,0.25)';
    ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 8); ctx.fill();
    ctx.strokeStyle = selected ? PAL.accent : '#e8d6b0';
    ctx.lineWidth = selected ? 3.5 : 2;
    ctx.beginPath(); ctx.roundRect(r.x, r.y, r.w, r.h, 8); ctx.stroke();
    if (held) {
      drawItemIcon(ctx, held, r.x + r.w / 2, r.y + 23, 1.0);
      ctx.fillStyle = PAL.ink; ctx.font = 'bold 12px Georgia, serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(ITEMS[held].name, r.x + r.w / 2, r.y + r.h - 11, r.w - 8);
    }
    ctx.restore();
  }
  const last = state.log[state.log.length - 1];
  ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  if (last) {
    ctx.fillStyle = '#ffe9a8'; ctx.font = 'italic 16px Georgia, serif';
    ctx.fillText(`✓ ${last.text}`, W - 26, SCENE_H + 30, W - 790);
  }
  ctx.fillStyle = '#e8d6b0'; ctx.font = '14px Georgia, serif';
  const hint = state.selected
    ? `${ITEMS[state.selected].name}: ${ITEMS[state.selected].blurb}`
    : 'Pick an item, then click where to use it';
  ctx.fillText(hint, W - 26, SCENE_H + 58, W - 760);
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
// Endings: the plain winter song, "A Perfect Round" when all four
// deliveries went out and all four kindnesses were done, and the hidden
// "The Whole Wood Sings" when both secrets were found as well. (The fourth
// ending, the snow coming first, is drawSnowCard below.)
export function drawWinCard(ctx, state) {
  const f = state.flags;
  const letters = [f.magpieLetter, f.beetleLetter, f.newtLetter, f.parcelDelivered].filter(Boolean).length;
  const kind = [f.ciderGiven, f.snowdropGiven, f.scarfGiven, f.grandadAwake].filter(Boolean).length;
  const secrets = [f.snailFed, f.chestnutGiven].filter(Boolean).length;
  const buttons = [f.button1, f.button2, f.button3].filter(Boolean).length;
  const perfect = letters === 4 && kind === 4;
  const whole = perfect && secrets === 2;
  panel(ctx, 520, 478, 740, 150, 16);
  ctx.fillStyle = PAL.accent; ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(whole ? 'SECRET ENDING · THE WHOLE WOOD SINGS' : perfect ? 'A PERFECT ROUND' : 'THE WINTER SONG PLAYS', 890, 506);
  ctx.fillStyle = PAL.ink; ctx.font = '17px Georgia, serif';
  ctx.fillText(whole ? 'Every stair lit, every paw warm, every friend here. The wood will remember this snow.'
    : perfect ? 'The box plays under its new star, and nobody in the wood was forgotten.' : 'The box plays and every burrow closes its door — but someone in the wood is still waiting on Pip…', 890, 538, 710);
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillText(`Post ${letters}/4  ·  Kindnesses ${kind}/4  ·  Secrets ${secrets}/2  ·  Buttons ${buttons}/3  ·  ${state.minutesLeft} min to spare`, 890, 568, 710);
  ctx.font = 'italic 15px Georgia, serif'; ctx.fillStyle = 'rgba(43,33,34,0.75)';
  ctx.fillText('Click anywhere to play again.', 890, 602);
}

// The third ending: the first snow fell before the music box played.
export function drawSnowCard(ctx, state) {
  ctx.fillStyle = 'rgba(235,240,250,0.35)';
  ctx.fillRect(0, 0, W, SCENE_H);
  panel(ctx, 270, 230, 740, 180, 16);
  ctx.fillStyle = PAL.accent; ctx.font = 'bold 28px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('THE SNOW CAME FIRST', 640, 270);
  ctx.fillStyle = PAL.ink; ctx.font = '17px Georgia, serif';
  ctx.fillText('Midnight, and the Old Oak is silent. The burrows close their doors in the cold,', 640, 308, 700);
  ctx.fillText('and Pip curls up in the post box with the last of the post. Next winter, sooner.', 640, 332, 700);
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
