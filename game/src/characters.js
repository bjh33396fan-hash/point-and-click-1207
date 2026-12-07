// ROLE: the folk of the wood — Pip the courier mouse, Bramble the toad, the
// magpie, Newt the miller and Grandad Newt in his nightcap, Mrs Beetle, Hoot the owl,
// Hazel the squirrel and Queen Clover the bee, each hand-drawn from ellipses and ink lines.
// Silhouettes read at a glance: Pip small with round ears, red scarf and a
// satchel; Bramble wide and green in a striped apron; the magpie black and
// white on her signpost; Newt orange and floury by his mill.
import { inkLine, inkShape, mulberry32 } from './ink.js';
import { PAL } from './config.js';

function blob(ctx, x, y, rx, ry, fill, lw = 2.5, rot = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = lw; ctx.stroke();
}

// Pip at (x, y) = feet. s = scale (1 ≈ 120px tall). face: 1 right, -1 left.
// carrying: 'oil' shows the thimble held up in Pip's paw.
export function drawMouse(ctx, x, y, s, face, carrying) {
  const rnd = mulberry32(Math.round(x * 3 + y * 7));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(face * s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // Tail: a long ink curl behind.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3;
  inkLine(ctx, [[-22, -20], [-48, -14], [-62, -34], [-54, -52]], rnd, 1.2);
  // Feet.
  blob(ctx, -10, -4, 11, 5, '#e9b8a8', 2);
  blob(ctx, 12, -4, 11, 5, '#e9b8a8', 2);
  // Body in a blue courier coat.
  blob(ctx, 0, -40, 26, 36, '#3f5f8a');
  // Satchel strap + bag.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3;
  inkLine(ctx, [[-16, -70], [18, -24]], rnd, 0.8);
  inkShape(ctx, [[10, -34], [34, -34], [34, -12], [10, -12]], rnd, '#a8743f', PAL.ink, 1, 2.5);
  inkLine(ctx, [[10, -28], [34, -28]], rnd, 0.6);
  // Red scarf.
  inkShape(ctx, [[-18, -74], [18, -74], [16, -64], [-16, -64]], rnd, PAL.accent, PAL.ink, 1, 2);
  inkShape(ctx, [[-16, -68], [-28, -56], [-20, -52], [-10, -64]], rnd, PAL.accent, PAL.ink, 1, 2);
  // Paw: raised holding the thimble when carrying oil, else resting.
  if (carrying === 'oil') {
    blob(ctx, 28, -82, 7, 6, '#e9b8a8', 2);
    inkShape(ctx, [[22, -88], [34, -88], [32, -100], [24, -100]], rnd, '#c9a24a', PAL.ink, 0.8, 2);
  } else {
    blob(ctx, 24, -46, 7, 6, '#e9b8a8', 2);
  }
  // Head: round with a pointed snout.
  blob(ctx, 4, -94, 24, 20, '#b9aca0');
  inkShape(ctx, [[18, -102], [40, -92], [18, -84]], rnd, '#b9aca0', PAL.ink, 0.8, 2.5);
  blob(ctx, 41, -92, 4, 4, '#5a3a3a', 1.5);
  // Ears: big round ears with pink insides.
  blob(ctx, -14, -118, 15, 15, '#b9aca0');
  blob(ctx, -14, -118, 9, 9, '#e9a8a8', 1.5);
  blob(ctx, 12, -120, 14, 14, '#b9aca0');
  blob(ctx, 12, -120, 8, 8, '#e9a8a8', 1.5);
  // Eye + whiskers.
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.arc(18, -98, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(19, -99, 1, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.2;
  inkLine(ctx, [[34, -90], [52, -96]], rnd, 0.5);
  inkLine(ctx, [[34, -88], [54, -86]], rnd, 0.5);
  // Courier cap.
  inkShape(ctx, [[-6, -112], [22, -112], [20, -122], [-2, -124]], rnd, '#3f5f8a', PAL.ink, 0.8, 2);
  inkLine(ctx, [[20, -112], [30, -110]], rnd, 0.4);
  ctx.restore();
}

// Bramble the toad at (x, y) = feet, s ≈ 1 is 150px wide. Always faces right.
export function drawToad(ctx, x, y, s) {
  const rnd = mulberry32(Math.round(x * 5 + y));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // Back legs folded.
  blob(ctx, -50, -18, 30, 18, '#6f8a44');
  blob(ctx, 50, -18, 30, 18, '#6f8a44');
  // Big round body.
  blob(ctx, 0, -60, 66, 56, '#7f9c4c');
  // Warts.
  ctx.fillStyle = '#5f7a38';
  for (let i = 0; i < 9; i++) {
    ctx.beginPath(); ctx.arc(-50 + rnd() * 100, -90 + rnd() * 50, 3 + rnd() * 3, 0, Math.PI * 2); ctx.fill();
  }
  // Pale belly + striped apron.
  blob(ctx, 0, -42, 44, 34, '#e8dcae', 2);
  inkShape(ctx, [[-32, -62], [32, -62], [38, -14], [-38, -14]], rnd, '#d8c9a0', PAL.ink, 1, 2.5);
  ctx.strokeStyle = '#a3553c'; ctx.lineWidth = 3;
  for (const sx of [-22, -8, 6, 20]) inkLine(ctx, [[sx, -60], [sx + 2, -16]], rnd, 0.6);
  // Front feet.
  blob(ctx, -30, -6, 16, 7, '#6f8a44', 2);
  blob(ctx, 30, -6, 16, 7, '#6f8a44', 2);
  // Head bulges + eyes on top.
  blob(ctx, -30, -116, 18, 16, '#7f9c4c');
  blob(ctx, 30, -116, 18, 16, '#7f9c4c');
  blob(ctx, -30, -118, 9, 9, '#f2d36b', 2);
  blob(ctx, 30, -118, 9, 9, '#f2d36b', 2);
  ctx.fillStyle = PAL.ink;
  ctx.fillRect(-34, -120, 8, 3);
  ctx.fillRect(26, -120, 8, 3);
  // Wide smile.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(0, -96, 34, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  // Spectacles on a string: Bramble reads the market ledger.
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(-30, -118, 13, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(30, -118, 13, 0, Math.PI * 2); ctx.stroke();
  inkLine(ctx, [[-17, -118], [17, -118]], rnd, 0.5);
  ctx.restore();
}

// The magpie perched at (x, y) = feet on a perch, facing left.
export function drawMagpie(ctx, x, y, s) {
  const rnd = mulberry32(Math.round(x + y * 3));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(-s, s);
  ctx.lineJoin = 'round';
  // Long tail.
  inkShape(ctx, [[-14, -26], [-62, -6], [-60, 2], [-10, -16]], rnd, '#253446', PAL.ink, 1, 2);
  // Body black, white belly patch, white wing flash.
  blob(ctx, 0, -32, 26, 20, '#1f2430');
  blob(ctx, 6, -26, 14, 11, '#f4f1ea', 2);
  inkShape(ctx, [[-18, -40], [6, -42], [2, -30], [-16, -30]], rnd, '#f4f1ea', PAL.ink, 1, 2);
  // Head + beak + bright eye.
  blob(ctx, 22, -54, 13, 12, '#1f2430');
  inkShape(ctx, [[33, -58], [48, -54], [33, -50]], rnd, '#3a3a3a', PAL.ink, 0.5, 2);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(26, -57, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.arc(27, -57, 1.6, 0, Math.PI * 2); ctx.fill();
  // Feet gripping the perch.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  inkLine(ctx, [[-4, -14], [-6, 0]], rnd, 0.5);
  inkLine(ctx, [[6, -14], [6, 0]], rnd, 0.5);
  ctx.restore();
}

// Newt the miller at (x, y) = feet, standing upright, s ≈ 1 is 120px tall.
// Orange with dark spots, a long curling tail, a floury apron and cap.
// Grandad Newt: Newt's grandfather, in a long nightcap and a white beard,
// eyes shut while he sleeps. Feet at (x, y).
export function drawGrandad(ctx, x, y, s, awake) {
  drawNewt(ctx, x, y, s);
  const rnd = mulberry32(Math.round(x * 3 + y));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (!awake) {
    // Sleepy lids over the big eyes.
    for (const ex of [-11, 17]) {
      ctx.fillStyle = '#c8652a'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(ex, -108, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(ex, -106, 5, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    }
  } else {
    // Little round spectacles.
    ctx.strokeStyle = '#d9a23a'; ctx.lineWidth = 2;
    for (const ex of [-11, 17]) { ctx.beginPath(); ctx.arc(ex, -108, 8, 0, Math.PI * 2); ctx.stroke(); }
    inkLine(ctx, [[-3, -108], [9, -108]], rnd, 0.2);
  }
  // White beard over the smile.
  inkShape(ctx, [[-16, -86], [24, -86], [16, -60], [4, -50], [-8, -60]], rnd, '#f7f3ea', PAL.ink, 1, 2);
  ctx.strokeStyle = 'rgba(150,140,130,0.7)'; ctx.lineWidth = 1;
  for (const dx of [-6, 2, 10]) inkLine(ctx, [[dx, -82], [dx + 1, -62]], rnd, 0.5);
  // Long striped nightcap flopping to one side, with a bobble.
  inkShape(ctx, [[-24, -112], [28, -112], [10, -150], [-30, -160], [-44, -150]], rnd, '#3f6fa8', PAL.ink, 1, 2.5);
  ctx.strokeStyle = '#f7f3ea'; ctx.lineWidth = 4;
  inkLine(ctx, [[-14, -124], [16, -126]], rnd, 0.5);
  inkLine(ctx, [[-26, -142], [2, -142]], rnd, 0.5);
  ctx.fillStyle = '#f7f3ea'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(-46, -150, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();
}

export function drawNewt(ctx, x, y, s) {
  const rnd = mulberry32(Math.round(x * 7 + y));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // Tail curling out behind on the bank.
  inkShape(ctx, [[-14, -20], [-58, -10], [-78, -26], [-70, -36], [-58, -22], [-16, -34]], rnd, '#d9692b', PAL.ink, 1, 2.5);
  // Feet.
  blob(ctx, -14, -4, 13, 6, '#d9692b', 2);
  blob(ctx, 14, -4, 13, 6, '#d9692b', 2);
  // Body and floury apron.
  blob(ctx, 0, -44, 28, 40, '#e07a32');
  inkShape(ctx, [[-20, -66], [20, -66], [24, -12], [-24, -12]], rnd, '#f4efe2', PAL.ink, 1, 2);
  ctx.fillStyle = 'rgba(200,190,170,0.6)';
  for (const [dx, dy] of [[-8, -40], [6, -28], [10, -52]]) {
    ctx.beginPath(); ctx.arc(dx, dy, 3, 0, Math.PI * 2); ctx.fill();
  }
  // Arms: one on the hip, one waving.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  inkShape(ctx, [[22, -62], [44, -84], [50, -80], [28, -54]], rnd, '#e07a32', PAL.ink, 0.6, 2);
  blob(ctx, 48, -86, 6, 6, '#e07a32', 2);
  inkShape(ctx, [[-22, -60], [-34, -40], [-28, -36], [-18, -50]], rnd, '#e07a32', PAL.ink, 0.6, 2);
  // Wide flat head with big round eyes on top.
  blob(ctx, 2, -92, 30, 20, '#e07a32');
  blob(ctx, -12, -108, 10, 10, '#e07a32', 2);
  blob(ctx, 16, -108, 10, 10, '#e07a32', 2);
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.arc(-11, -108, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(17, -108, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(-9, -110, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(19, -110, 1.6, 0, Math.PI * 2); ctx.fill();
  // Smile, spots, flour on the nose.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(4, -92, 16, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.fillStyle = '#5a2a1a';
  for (const [dx, dy] of [[-22, -88], [24, -94], [-20, -30], [22, -40], [-40, -24]]) {
    ctx.beginPath(); ctx.arc(dx, dy, 3, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#fbfaf4';
  ctx.beginPath(); ctx.arc(26, -90, 4, 0, Math.PI * 2); ctx.fill();
  // Miller's floppy cap.
  inkShape(ctx, [[-14, -116], [24, -118], [30, -128], [4, -136], [-16, -126]], rnd, '#f4efe2', PAL.ink, 1, 2);
  ctx.restore();
}

// Mrs Beetle at (x, y) = feet, s ≈ 1 is 70px tall: a round teal shell with
// a sheen, a lace nightcap, spectacles and two curling antennae.
export function drawBeetle(ctx, x, y, s) {
  const rnd = mulberry32(Math.round(x * 5 + y));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // Six little legs.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  for (const dx of [-22, 0, 22]) inkLine(ctx, [[dx, -10], [dx * 1.3, 0]], rnd, 0.3);
  // The shell, split down the middle, with a sheen.
  blob(ctx, 0, -28, 34, 24, '#2f5a6c');
  inkLine(ctx, [[0, -52], [0, -6]], rnd, 0.3);
  ctx.strokeStyle = 'rgba(200,235,240,0.7)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(-6, -30, 20, 1.15 * Math.PI, 1.5 * Math.PI); ctx.stroke();
  // Head with spectacles.
  blob(ctx, -30, -40, 16, 14, '#1f2f3a');
  ctx.strokeStyle = '#e3b341'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(-36, -42, 6, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(-24, -42, 6, 0, Math.PI * 2); ctx.stroke();
  inkLine(ctx, [[-30, -42], [-30, -42]], rnd, 0);
  ctx.fillStyle = '#fff3d6';
  ctx.beginPath(); ctx.arc(-36, -42, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-24, -42, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(-30, -34, 5, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  // Lace nightcap.
  inkShape(ctx, [[-44, -50], [-16, -50], [-22, -62], [-38, -62]], rnd, '#f4efe2', PAL.ink, 0.5, 1.8);
  ctx.fillStyle = '#f4efe2';
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-44 + i * 7, -50, 3, 0, Math.PI * 2); ctx.fill(); }
  // Antennae curling up.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  inkLine(ctx, [[-36, -60], [-44, -76], [-50, -78]], rnd, 0.3);
  inkLine(ctx, [[-26, -60], [-24, -78], [-18, -82]], rnd, 0.3);
  ctx.restore();
}

// Hoot the owl at (x, y) = feet on the branch, s ≈ 1 is 120px tall: a round
// brown body with a pale chest, ear tufts, huge amber eyes, and her red scarf
// once Pip brings it back.
export function drawOwl(ctx, x, y, s, scarf) {
  const rnd = mulberry32(Math.round(x * 3 + y * 7));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // Body and wings.
  blob(ctx, 0, -52, 44, 54, '#7a5a3e');
  blob(ctx, -40, -48, 14, 36, '#5e4430', 2.5, 0.2);
  blob(ctx, 40, -48, 14, 36, '#5e4430', 2.5, -0.2);
  blob(ctx, 0, -40, 28, 34, '#e8d6b0', 2);
  ctx.strokeStyle = '#a8875e'; ctx.lineWidth = 1.5;
  for (let r = 0; r < 3; r++) for (let c = -1; c <= 1; c++) {
    ctx.beginPath(); ctx.arc(c * 12, -52 + r * 12, 4, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
  }
  // Head with ear tufts.
  blob(ctx, 0, -106, 38, 30, '#7a5a3e');
  inkShape(ctx, [[-30, -122], [-36, -148], [-16, -130]], rnd, '#5e4430', PAL.ink, 0.3, 2);
  inkShape(ctx, [[30, -122], [36, -148], [16, -130]], rnd, '#5e4430', PAL.ink, 0.3, 2);
  // Facial disc and eyes.
  blob(ctx, -15, -106, 16, 16, '#e8d6b0', 2);
  blob(ctx, 15, -106, 16, 16, '#e8d6b0', 2);
  blob(ctx, -15, -106, 10, 10, '#f2a531', 1.8);
  blob(ctx, 15, -106, 10, 10, '#f2a531', 1.8);
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.arc(-14, -106, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(16, -106, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff3d6';
  ctx.beginPath(); ctx.arc(-12, -108, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(18, -108, 1.8, 0, Math.PI * 2); ctx.fill();
  inkShape(ctx, [[-5, -96], [5, -96], [0, -86]], rnd, '#e3b341', PAL.ink, 0.2, 1.5);
  // Talons on the branch.
  ctx.strokeStyle = '#e3b341'; ctx.lineWidth = 3;
  for (const dx of [-14, -8, 8, 14]) inkLine(ctx, [[dx, -4], [dx, 2]], rnd, 0.2);
  if (scarf) {
    inkShape(ctx, [[-34, -84], [34, -84], [30, -72], [-30, -72]], rnd, '#c23a2e', PAL.ink, 0.4, 2);
    inkShape(ctx, [[14, -76], [26, -76], [22, -44], [12, -46]], rnd, '#c23a2e', PAL.ink, 0.4, 2);
  }
  ctx.restore();
}

// Draw Pip at the state position, thimble held up once Pip carries the oil.
export function drawPip(ctx, state) {
  drawMouse(ctx, state.pip.x, state.pip.y, 1.0, state.pip.face, state.flags.hasOil ? 'oil' : null);
}

// Hazel the squirrel at (x, y) = feet, s ≈ 1 is 150px tall: russet body, a
// great curled tail behind, tufted ears, a green knitted waistcoat and a
// pencil behind one ear for her winter list.
export function drawSquirrel(ctx, x, y, s) {
  const rnd = mulberry32(Math.round(x * 7 + y * 3));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // The tail: a big S-curve plume behind her.
  inkShape(ctx, [[20, -20], [70, -40], [84, -100], [60, -150], [24, -160], [10, -130], [40, -120], [52, -90], [36, -50], [10, -40]], rnd, '#b5602e', PAL.ink, 1.5, 2.5);
  ctx.strokeStyle = '#d98a4a'; ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) inkLine(ctx, [[40 + rnd() * 30, -60 - i * 16], [56 + rnd() * 20, -70 - i * 16]], rnd, 0.6);
  // Body, waistcoat, and a pale belly.
  blob(ctx, 0, -48, 30, 42, '#b5602e');
  blob(ctx, 0, -40, 18, 28, '#f1d9b0', 2);
  inkShape(ctx, [[-28, -70], [-6, -74], [-10, -20], [-26, -26]], rnd, '#4a7a3a', PAL.ink, 0.4, 2);
  inkShape(ctx, [[28, -70], [6, -74], [10, -20], [26, -26]], rnd, '#4a7a3a', PAL.ink, 0.4, 2);
  ctx.fillStyle = '#e3b341';
  for (const by of [-60, -46, -32]) { ctx.beginPath(); ctx.arc(-8, by, 2.5, 0, Math.PI * 2); ctx.fill(); }
  // Feet and paws holding a walnut.
  blob(ctx, -14, -4, 12, 6, '#8c4a2a', 2);
  blob(ctx, 14, -4, 12, 6, '#8c4a2a', 2);
  blob(ctx, 0, -56, 11, 9, '#a8743f', 1.8);
  blob(ctx, -12, -58, 7, 6, '#b5602e', 1.8);
  blob(ctx, 12, -58, 7, 6, '#b5602e', 1.8);
  // Head with tufted ears.
  blob(ctx, 0, -104, 26, 24, '#b5602e');
  inkShape(ctx, [[-18, -118], [-24, -146], [-6, -124]], rnd, '#b5602e', PAL.ink, 0.3, 2);
  inkShape(ctx, [[18, -118], [24, -146], [6, -124]], rnd, '#b5602e', PAL.ink, 0.3, 2);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  inkLine(ctx, [[-24, -146], [-26, -152]], rnd, 0.2); inkLine(ctx, [[24, -146], [26, -152]], rnd, 0.2);
  blob(ctx, 0, -96, 13, 10, '#f1d9b0', 1.6);
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.arc(-10, -108, 3.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(10, -108, 3.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff3d6';
  ctx.beginPath(); ctx.arc(-9, -109.5, 1.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(11, -109.5, 1.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5a2e22'; ctx.beginPath(); ctx.ellipse(0, -98, 4, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(0, -94, 5, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  // A pencil tucked behind her ear.
  inkShape(ctx, [[16, -130], [34, -142], [36, -138], [18, -126]], rnd, '#e3b341', PAL.ink, 0.1, 1.4);
  ctx.restore();
}

// Queen Clover the bee at (x, y) = the bottom of her body, s ≈ 1 is 130px
// tall: a round striped body, a tiny gold crown, glassy wings, and the lost
// knitted mittens on her front feet once Pip brings them.
export function drawBee(ctx, x, y, s, mittens) {
  const rnd = mulberry32(Math.round(x * 11 + y));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // Wings behind, pale and glassy.
  ctx.fillStyle = 'rgba(220,240,250,0.7)'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  for (const [dx, rot] of [[-30, -0.5], [30, 0.5]]) {
    ctx.beginPath(); ctx.ellipse(dx, -96, 30, 18, rot, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  // Legs.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  for (const dx of [-16, 0, 16]) inkLine(ctx, [[dx, -12], [dx * 1.4, 4]], rnd, 0.2);
  // The striped body.
  blob(ctx, 0, -48, 40, 44, '#f2c84b');
  ctx.save();
  ctx.beginPath(); ctx.ellipse(0, -48, 39, 43, 0, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = '#2b2122';
  for (const sy of [-66, -42, -18]) ctx.fillRect(-44, sy, 88, 11);
  ctx.restore();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(0, -48, 40, 44, 0, 0, Math.PI * 2); ctx.stroke();
  // Head with big shiny eyes and curling feelers.
  blob(ctx, 0, -106, 26, 22, '#2b2122');
  blob(ctx, -10, -108, 8, 9, '#f4ead4', 1.6);
  blob(ctx, 10, -108, 8, 9, '#f4ead4', 1.6);
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.arc(-9, -107, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(11, -107, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff3d6';
  ctx.beginPath(); ctx.arc(-8, -109, 1.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(12, -109, 1.4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#f2b6c8'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -96, 5, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  inkLine(ctx, [[-8, -126], [-16, -146], [-24, -148]], rnd, 0.3);
  inkLine(ctx, [[8, -126], [16, -146], [24, -148]], rnd, 0.3);
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.arc(-24, -148, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(24, -148, 3, 0, Math.PI * 2); ctx.fill();
  // A tiny gold crown.
  inkShape(ctx, [[-14, -124], [14, -124], [16, -140], [8, -132], [0, -144], [-8, -132], [-16, -140]], rnd, '#e3b341', PAL.ink, 0.2, 1.8);
  // Front feet: bare and shivering, or snug in the orange mittens.
  if (mittens) {
    blob(ctx, -30, -50, 9, 11, '#d9822b', 1.8);
    blob(ctx, 30, -50, 9, 11, '#d9822b', 1.8);
  } else {
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
    inkLine(ctx, [[-34, -56], [-44, -46]], rnd, 0.6); inkLine(ctx, [[34, -56], [44, -46]], rnd, 0.6);
    ctx.strokeStyle = 'rgba(200,225,245,0.9)'; ctx.lineWidth = 1.5;
    for (const dx of [-52, 52]) { inkLine(ctx, [[dx, -70], [dx + 4, -62]], rnd, 0.3); inkLine(ctx, [[dx - 4, -60], [dx, -52]], rnd, 0.3); }
  }
  ctx.restore();
}
