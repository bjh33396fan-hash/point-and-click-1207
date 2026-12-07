// ROLE: the folk of the wood — Pip the courier mouse, Bramble the toad, the
// magpie, Newt the miller and Grandad Newt in his nightcap, Mrs Beetle, Hoot the owl,
// Hazel the squirrel, Queen Clover the bee and Tumble the mole, each hand-drawn in ink with
// shaded fur, folds and faces.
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
  const FUR = '#bcae9f', FUR_D = '#8f8174', FUR_L = '#ddd2c4', PINK = '#eba9a4';
  const COAT = '#3f5f8a', COAT_D = '#2b4466', COAT_L = '#5d7fae';
  // Tail: a tapering pink curl with ink edge.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-20, -22); ctx.bezierCurveTo(-52, -10, -70, -30, -58, -54); ctx.stroke();
  ctx.strokeStyle = '#d8968f'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(-20, -22); ctx.bezierCurveTo(-52, -10, -70, -30, -58, -54); ctx.stroke();
  // Feet: pink with toe lines.
  for (const fx of [-10, 13]) {
    blob(ctx, fx, -4, 12, 5.5, PINK, 2);
    ctx.strokeStyle = '#b06f6a'; ctx.lineWidth = 1;
    for (const t of [-4, 0, 4]) { ctx.beginPath(); ctx.moveTo(fx + 6 + t * 0.6, -6); ctx.lineTo(fx + 9 + t * 0.6, -2); ctx.stroke(); }
  }
  // Coat body: shaded vertically, with a hem and a fold.
  const cg = ctx.createLinearGradient(-26, 0, 26, 0);
  cg.addColorStop(0, COAT_D); cg.addColorStop(0.55, COAT); cg.addColorStop(1, COAT_L);
  ctx.beginPath();
  ctx.moveTo(-18, -72); ctx.quadraticCurveTo(-30, -40, -28, -10);
  ctx.quadraticCurveTo(0, -4, 28, -10); ctx.quadraticCurveTo(30, -40, 18, -72);
  ctx.closePath(); ctx.fillStyle = cg; ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  // Coat folds + front placket + brass buttons.
  ctx.strokeStyle = COAT_D; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-14, -48); ctx.quadraticCurveTo(-18, -30, -14, -12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-4, -36); ctx.quadraticCurveTo(-6, -24, -2, -10); ctx.stroke();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(6, -68); ctx.lineTo(8, -10); ctx.stroke();
  for (const by of [-58, -44, -30]) {
    ctx.beginPath(); ctx.arc(12, by, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#e2b34a'; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = '#fff4c8'; ctx.beginPath(); ctx.arc(11, by - 1, 1, 0, Math.PI * 2); ctx.fill();
  }
  // Hem trim.
  ctx.strokeStyle = '#e2b34a'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-26, -13); ctx.quadraticCurveTo(0, -7, 26, -13); ctx.stroke();
  // Satchel strap with stitching, bag with flap and buckle.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(-16, -70); ctx.lineTo(20, -30); ctx.stroke();
  ctx.strokeStyle = '#8a5a2f'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-16, -70); ctx.lineTo(20, -30); ctx.stroke();
  ctx.strokeStyle = '#e8c88f'; ctx.lineWidth = 0.8; ctx.setLineDash([2, 3]);
  ctx.beginPath(); ctx.moveTo(-15, -70); ctx.lineTo(21, -31); ctx.stroke(); ctx.setLineDash([]);
  const bg = ctx.createLinearGradient(0, -36, 0, -8);
  bg.addColorStop(0, '#c08a4c'); bg.addColorStop(1, '#8a5a2f');
  ctx.beginPath(); ctx.moveTo(10, -36); ctx.lineTo(36, -36); ctx.quadraticCurveTo(38, -10, 34, -9); ctx.lineTo(12, -9); ctx.quadraticCurveTo(8, -10, 10, -36);
  ctx.fillStyle = bg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(9, -36); ctx.lineTo(37, -36); ctx.lineTo(35, -24); ctx.quadraticCurveTo(23, -20, 11, -24); ctx.closePath();
  ctx.fillStyle = '#a46d3a'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#e2b34a'; ctx.fillRect(20, -25, 6, 6); ctx.strokeRect(20, -25, 6, 6);
  // A letter peeking out of the bag, red wax seal.
  ctx.fillStyle = '#f6efdc'; ctx.beginPath(); ctx.moveTo(14, -36); ctx.lineTo(16, -43); ctx.lineTo(30, -42); ctx.lineTo(29, -36); ctx.closePath(); ctx.fill();
  ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#b8322a'; ctx.beginPath(); ctx.arc(23, -40, 2, 0, Math.PI * 2); ctx.fill();
  // Red knitted scarf: wrap + fluttering ends with fringe and rib lines.
  inkShape(ctx, [[-19, -76], [19, -76], [17, -63], [-17, -63]], rnd, PAL.accent, PAL.ink, 1, 2);
  ctx.strokeStyle = '#8f2a22'; ctx.lineWidth = 1;
  for (let i = -14; i <= 14; i += 5) { ctx.beginPath(); ctx.moveTo(i, -75); ctx.lineTo(i - 1, -64); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-14, -68); ctx.quadraticCurveTo(-30, -62, -40, -46); ctx.lineTo(-32, -42); ctx.quadraticCurveTo(-24, -56, -8, -64); ctx.closePath();
  ctx.fillStyle = PAL.accent; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-18, -66); ctx.quadraticCurveTo(-36, -70, -50, -60); ctx.lineTo(-46, -54); ctx.quadraticCurveTo(-34, -62, -16, -61); ctx.closePath();
  ctx.fillStyle = '#c2453a'; ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#f0d2a0'; ctx.lineWidth = 1.2;
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-40 + i * 2.6, -46 + i * 1.2); ctx.lineTo(-42 + i * 2.6, -40 + i * 1.2); ctx.stroke(); }
  // Paw: raised holding the thimble when carrying oil, else resting on the strap.
  if (carrying === 'oil') {
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(16, -64); ctx.quadraticCurveTo(28, -70, 28, -80); ctx.stroke();
    ctx.strokeStyle = COAT; ctx.lineWidth = 4.5; ctx.stroke();
    blob(ctx, 28, -82, 7, 6, PINK, 2);
    inkShape(ctx, [[22, -88], [34, -88], [32, -100], [24, -100]], rnd, '#c9a24a', PAL.ink, 0.8, 2);
    ctx.fillStyle = '#fff1b0'; ctx.fillRect(25, -98, 2, 8);
  } else {
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(18, -64); ctx.quadraticCurveTo(28, -56, 24, -46); ctx.stroke();
    ctx.strokeStyle = COAT; ctx.lineWidth = 4.5; ctx.stroke();
    blob(ctx, 24, -46, 7, 6, PINK, 2);
  }
  // Ears first so the head overlaps them: soft fur rim, pink shaded inner.
  for (const [ex, ey, r] of [[-15, -118, 16], [13, -121, 15]]) {
    blob(ctx, ex, ey, r, r, FUR);
    const eg = ctx.createRadialGradient(ex + 2, ey + 2, 1, ex, ey, r * 0.68);
    eg.addColorStop(0, '#f6c3bf'); eg.addColorStop(1, '#d98a86');
    ctx.beginPath(); ctx.arc(ex + 1, ey + 1, r * 0.62, 0, Math.PI * 2); ctx.fillStyle = eg; ctx.fill();
    ctx.strokeStyle = '#a86762'; ctx.lineWidth = 1; ctx.stroke();
  }
  // Head: rounded skull + tapering snout in one silhouette, shaded.
  const hg = ctx.createRadialGradient(14, -102, 4, 4, -94, 34);
  hg.addColorStop(0, FUR_L); hg.addColorStop(0.6, FUR); hg.addColorStop(1, FUR_D);
  ctx.beginPath();
  ctx.moveTo(-18, -96);
  ctx.bezierCurveTo(-20, -116, 10, -120, 22, -106);
  ctx.quadraticCurveTo(34, -100, 42, -93);
  ctx.quadraticCurveTo(36, -84, 22, -80);
  ctx.bezierCurveTo(8, -72, -16, -76, -18, -96);
  ctx.closePath(); ctx.fillStyle = hg; ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  // Fur strokes on the cheek and crown.
  ctx.strokeStyle = FUR_D; ctx.lineWidth = 1;
  for (const [fx, fy] of [[-12, -90], [-8, -84], [-14, -98], [0, -80], [-4, -108]]) {
    ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx - 4, fy + 2); ctx.stroke();
  }
  // Pale muzzle + rosy cheek.
  ctx.fillStyle = 'rgba(240,230,216,0.85)';
  ctx.beginPath(); ctx.ellipse(28, -88, 11, 6, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(232,120,120,0.45)';
  ctx.beginPath(); ctx.ellipse(8, -86, 6, 4, 0, 0, Math.PI * 2); ctx.fill();
  // Nose with a shine.
  blob(ctx, 41, -93, 4.5, 4, '#5a3a3a', 1.5);
  ctx.fillStyle = '#e8c8c0'; ctx.beginPath(); ctx.arc(40, -94.5, 1.2, 0, Math.PI * 2); ctx.fill();
  // Eye: large dark eye with two highlights, lid line and brow.
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.ellipse(18, -98, 5.5, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.ellipse(19, -98, 4.2, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(20.5, -100.5, 1.7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(17.5, -96, 0.8, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(18, -98, 6.5, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke();
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(12, -109); ctx.quadraticCurveTo(18, -112, 25, -108); ctx.stroke();
  // Smile.
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(30, -84); ctx.quadraticCurveTo(34, -80, 38, -85); ctx.stroke();
  // Whiskers (three a side, fine).
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 0.9;
  inkLine(ctx, [[34, -91], [56, -98]], rnd, 0.4);
  inkLine(ctx, [[35, -89], [58, -89]], rnd, 0.4);
  inkLine(ctx, [[34, -87], [54, -80]], rnd, 0.4);
  // Courier cap with brim, band and a brass post-horn badge.
  const capg = ctx.createLinearGradient(0, -126, 0, -110);
  capg.addColorStop(0, COAT_L); capg.addColorStop(1, COAT_D);
  ctx.beginPath(); ctx.moveTo(-6, -111); ctx.quadraticCurveTo(-6, -126, 8, -127); ctx.quadraticCurveTo(22, -126, 22, -111); ctx.closePath();
  ctx.fillStyle = capg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#1f3350'; ctx.fillRect(-6, -115, 28, 4); ctx.strokeRect(-6, -115, 28, 4);
  ctx.beginPath(); ctx.moveTo(18, -111); ctx.quadraticCurveTo(28, -112, 33, -108); ctx.lineTo(20, -108); ctx.closePath();
  ctx.fillStyle = '#1f3350'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(8, -119, 3, 0, Math.PI * 2); ctx.fillStyle = '#e2b34a'; ctx.fill(); ctx.lineWidth = 1; ctx.stroke();
  ctx.restore();
}

// Bramble the toad at (x, y) = feet, s ≈ 1 is 150px wide. Always faces right.
export function drawToad(ctx, x, y, s) {
  const rnd = mulberry32(Math.round(x * 5 + y));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const G = '#7f9c4c', G_D = '#55702f', G_L = '#a8c070';
  // Back legs folded, shaded thighs.
  for (const sx of [-1, 1]) {
    const lg = ctx.createRadialGradient(sx * 44, -26, 4, sx * 50, -18, 32);
    lg.addColorStop(0, G_L); lg.addColorStop(1, G_D);
    ctx.beginPath(); ctx.ellipse(sx * 50, -18, 30, 18, 0, 0, Math.PI * 2);
    ctx.fillStyle = lg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  }
  // Big round body with a lit crown and dark flanks.
  const bodyg = ctx.createRadialGradient(-14, -92, 8, 0, -60, 72);
  bodyg.addColorStop(0, G_L); bodyg.addColorStop(0.55, G); bodyg.addColorStop(1, G_D);
  ctx.beginPath(); ctx.ellipse(0, -60, 66, 56, 0, 0, Math.PI * 2);
  ctx.fillStyle = bodyg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  // Warts: raised bumps with a dark base and a highlight each.
  for (let i = 0; i < 14; i++) {
    const wx = -54 + rnd() * 108, wy = -100 + rnd() * 62, wr = 2.5 + rnd() * 3.5;
    if (Math.abs(wx) < 36 && wy > -66) continue;
    ctx.fillStyle = G_D; ctx.beginPath(); ctx.arc(wx, wy, wr, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(220,236,170,0.7)'; ctx.beginPath(); ctx.arc(wx - wr * 0.35, wy - wr * 0.35, wr * 0.35, 0, Math.PI * 2); ctx.fill();
  }
  // Pale belly with skin creases.
  const belg = ctx.createLinearGradient(0, -76, 0, -8);
  belg.addColorStop(0, '#f2e8c0'); belg.addColorStop(1, '#cfc092');
  ctx.beginPath(); ctx.ellipse(0, -42, 44, 34, 0, 0, Math.PI * 2);
  ctx.fillStyle = belg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
  // Striped apron with a bib, pocket, ties and fabric folds.
  ctx.beginPath(); ctx.moveTo(-30, -64); ctx.lineTo(30, -64); ctx.quadraticCurveTo(36, -36, 40, -13);
  ctx.quadraticCurveTo(0, -6, -40, -13); ctx.quadraticCurveTo(-36, -36, -30, -64); ctx.closePath();
  ctx.fillStyle = '#e4d6ae'; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = '#a3553c'; ctx.lineWidth = 4;
  for (let sx = -40; sx <= 40; sx += 11) { ctx.beginPath(); ctx.moveTo(sx, -66); ctx.quadraticCurveTo(sx * 1.08 + 2, -36, sx * 1.16 + 3, -6); ctx.stroke(); }
  // Fold shadows.
  ctx.fillStyle = 'rgba(60,40,20,0.16)';
  ctx.beginPath(); ctx.moveTo(-12, -40); ctx.quadraticCurveTo(-8, -24, -14, -8); ctx.lineTo(-6, -8); ctx.quadraticCurveTo(-2, -26, -12, -40); ctx.fill();
  ctx.beginPath(); ctx.moveTo(16, -46); ctx.quadraticCurveTo(22, -26, 18, -8); ctx.lineTo(26, -8); ctx.quadraticCurveTo(28, -28, 16, -46); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(-14, -36); ctx.lineTo(14, -36); ctx.lineTo(12, -20); ctx.lineTo(-12, -20); ctx.closePath();
  ctx.fillStyle = '#c9b78a'; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.setLineDash([2, 2]); ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 0.9;
  ctx.beginPath(); ctx.moveTo(-12, -33); ctx.lineTo(12, -33); ctx.stroke(); ctx.setLineDash([]);
  // A pencil stub in the pocket.
  ctx.fillStyle = '#e2b34a'; ctx.fillRect(4, -44, 4, 10); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1; ctx.strokeRect(4, -44, 4, 10);
  // Front feet with webbed toes.
  for (const sx of [-1, 1]) {
    blob(ctx, sx * 30, -6, 17, 7, G, 2);
    ctx.strokeStyle = G_D; ctx.lineWidth = 1.2;
    for (const t of [-8, 0, 8]) { ctx.beginPath(); ctx.moveTo(sx * 30 + t, -9); ctx.lineTo(sx * 30 + t * 1.3, -1); ctx.stroke(); }
  }
  // Head bulges + golden eyes with slit pupils and lids.
  for (const sx of [-1, 1]) {
    const hgr = ctx.createRadialGradient(sx * 30 - 4, -124, 2, sx * 30, -116, 20);
    hgr.addColorStop(0, G_L); hgr.addColorStop(1, G);
    ctx.beginPath(); ctx.ellipse(sx * 30, -116, 18, 16, 0, 0, Math.PI * 2);
    ctx.fillStyle = hgr; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
    const eyg = ctx.createRadialGradient(sx * 30 - 2, -121, 1, sx * 30, -118, 10);
    eyg.addColorStop(0, '#fff2a8'); eyg.addColorStop(1, '#d9a42a');
    ctx.beginPath(); ctx.arc(sx * 30, -118, 9.5, 0, Math.PI * 2); ctx.fillStyle = eyg; ctx.fill();
    ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.ellipse(sx * 30, -118, 5, 2.4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(sx * 30 - 3, -121.5, 1.8, 0, Math.PI * 2); ctx.fill();
    // Heavy, kindly upper lid.
    ctx.beginPath(); ctx.arc(sx * 30, -118, 10, 1.05 * Math.PI, 1.95 * Math.PI); ctx.closePath();
    ctx.fillStyle = G; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
  }
  // Nostrils.
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.ellipse(-6, -104, 2, 1.2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(6, -104, 2, 1.2, 0, 0, Math.PI * 2); ctx.fill();
  // Wide warm smile with cheek creases and a hint of pink mouth.
  ctx.fillStyle = 'rgba(200,90,80,0.55)';
  ctx.beginPath(); ctx.arc(0, -96, 34, 0.25 * Math.PI, 0.75 * Math.PI); ctx.quadraticCurveTo(0, -70, 24, -72); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.8;
  ctx.beginPath(); ctx.arc(0, -96, 34, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(-29, -76, 5, 1.2 * Math.PI, 1.8 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(29, -76, 5, 1.2 * Math.PI, 1.8 * Math.PI); ctx.stroke();
  ctx.fillStyle = 'rgba(235,130,120,0.35)';
  ctx.beginPath(); ctx.ellipse(-42, -88, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(42, -88, 9, 5, 0, 0, Math.PI * 2); ctx.fill();
  // Brass spectacles with glass glint: Bramble reads the market ledger.
  ctx.strokeStyle = '#8a6a2a'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(-30, -118, 13, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(30, -118, 13, 0, Math.PI * 2); ctx.stroke();
  inkLine(ctx, [[-17, -118], [17, -118]], rnd, 0.5);
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(-30, -118, 9, 1.15 * Math.PI, 1.45 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(30, -118, 9, 1.15 * Math.PI, 1.45 * Math.PI); ctx.stroke();
  ctx.restore();
}

// The magpie perched at (x, y) = feet on a perch, facing left.
export function drawMagpie(ctx, x, y, s) {
  const rnd = mulberry32(Math.round(x + y * 3));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(-s, s);
  ctx.lineJoin = 'round';
  const INK2 = '#1b2130', SHEEN = 'rgba(70,120,170,0.55)', SHEEN2 = 'rgba(80,160,120,0.45)';
  // Long graduated tail: three layered feathers with iridescent sheen.
  for (const [dy, len, c] of [[4, 66, '#1e2c3c'], [0, 62, '#253446'], [-4, 56, '#2c3e54']]) {
    ctx.beginPath(); ctx.moveTo(-12, -24 + dy * 0.3); ctx.quadraticCurveTo(-40, -14 + dy, -len, -6 + dy);
    ctx.lineTo(-len + 3, 1 + dy); ctx.quadraticCurveTo(-36, -6 + dy, -8, -15 + dy * 0.3); ctx.closePath();
    ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6; ctx.stroke();
  }
  ctx.strokeStyle = SHEEN2; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-18, -20); ctx.quadraticCurveTo(-38, -12, -56, -6); ctx.stroke();
  // Body: glossy black with a blue sheen across the back.
  const bg = ctx.createRadialGradient(4, -42, 2, 0, -32, 28);
  bg.addColorStop(0, '#39465c'); bg.addColorStop(1, INK2);
  ctx.beginPath(); ctx.ellipse(0, -32, 26, 20, -0.15, 0, Math.PI * 2);
  ctx.fillStyle = bg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  // White belly with soft feather scallops.
  ctx.beginPath(); ctx.ellipse(7, -25, 14, 11, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#f6f3ec'; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = '#c9c4b8'; ctx.lineWidth = 1;
  for (const [sx, sy] of [[2, -26], [8, -22], [12, -28], [5, -18]]) { ctx.beginPath(); ctx.arc(sx, sy, 3, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke(); }
  // Folded wing: white scapular flash, then layered primaries with sheen.
  ctx.beginPath(); ctx.moveTo(-20, -40); ctx.quadraticCurveTo(-4, -46, 6, -40); ctx.lineTo(2, -32); ctx.quadraticCurveTo(-8, -30, -18, -32); ctx.closePath();
  ctx.fillStyle = '#f6f3ec'; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8; ctx.stroke();
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(-14 + i * 4, -32); ctx.quadraticCurveTo(-24 + i * 3, -24, -32 + i * 2, -18 + i);
    ctx.lineTo(-28 + i * 2, -16 + i); ctx.quadraticCurveTo(-18 + i * 3, -24, -10 + i * 4, -30); ctx.closePath();
    ctx.fillStyle = i % 2 ? '#243247' : '#1d2738'; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1; ctx.stroke();
  }
  ctx.strokeStyle = SHEEN; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-14, -48); ctx.quadraticCurveTo(0, -52, 14, -46); ctx.stroke();
  // Head: glossy, with a sheen arc, sharp beak and a bright clever eye.
  const hg = ctx.createRadialGradient(24, -60, 1, 22, -54, 14);
  hg.addColorStop(0, '#3a4a62'); hg.addColorStop(1, INK2);
  ctx.beginPath(); ctx.ellipse(22, -54, 13.5, 12.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = hg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = SHEEN; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(22, -54, 9, 1.1 * Math.PI, 1.6 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(33, -59); ctx.quadraticCurveTo(44, -57, 50, -53); ctx.lineTo(33, -50); ctx.closePath();
  ctx.fillStyle = '#3a3a3a'; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = '#8a8a8a'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(35, -57); ctx.lineTo(45, -55); ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(26, -57, 3.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5a3a1a';
  ctx.beginPath(); ctx.arc(27, -57, 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.arc(27.3, -57, 1.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(28, -58.2, 0.8, 0, Math.PI * 2); ctx.fill();
  // Feet gripping the perch, with toes.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  inkLine(ctx, [[-4, -14], [-6, 0]], rnd, 0.5);
  inkLine(ctx, [[6, -14], [6, 0]], rnd, 0.5);
  ctx.lineWidth = 1.5;
  for (const fx of [-6, 6]) { ctx.beginPath(); ctx.moveTo(fx - 5, 1); ctx.lineTo(fx + 5, 1); ctx.stroke(); }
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
// PIP_SCALE keeps the hero big enough to read at a glance in every scene.
const PIP_SCALE = 1.25;
export function drawPip(ctx, state) {
  drawMouse(ctx, state.pip.x, state.pip.y, PIP_SCALE, state.pip.face, state.flags.hasOil ? 'oil' : null);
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
  // Wings behind, glassy with veins and a sheen.
  for (const [dx, rot] of [[-30, -0.5], [30, 0.5]]) {
    const wg = ctx.createLinearGradient(dx - 30, -110, dx + 30, -80);
    wg.addColorStop(0, 'rgba(240,250,255,0.85)'); wg.addColorStop(1, 'rgba(180,215,240,0.55)');
    ctx.beginPath(); ctx.ellipse(dx, -96, 30, 18, rot, 0, Math.PI * 2);
    ctx.fillStyle = wg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
    ctx.save(); ctx.translate(dx, -96); ctx.rotate(rot);
    ctx.strokeStyle = 'rgba(70,90,120,0.55)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-26, 0); ctx.quadraticCurveTo(0, -4, 26, 0); ctx.stroke();
    for (const vx of [-12, 2, 14]) { ctx.beginPath(); ctx.moveTo(vx, -2); ctx.quadraticCurveTo(vx + 4, -10, vx + 6, -16); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(-6, -6, 14, 5, 0, 1.1 * Math.PI, 1.8 * Math.PI); ctx.stroke();
    ctx.restore();
  }
  // Legs.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  for (const dx of [-16, 0, 16]) inkLine(ctx, [[dx, -12], [dx * 1.4, 4]], rnd, 0.2);
  // The striped body: fuzzy, rounded, lit from the upper left.
  const bodyg = ctx.createRadialGradient(-14, -70, 4, 0, -48, 48);
  bodyg.addColorStop(0, '#ffe68a'); bodyg.addColorStop(0.6, '#f2c84b'); bodyg.addColorStop(1, '#c8952a');
  ctx.beginPath(); ctx.ellipse(0, -48, 40, 44, 0, 0, Math.PI * 2);
  ctx.fillStyle = bodyg; ctx.fill();
  ctx.save();
  ctx.beginPath(); ctx.ellipse(0, -48, 39, 43, 0, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = '#2b2122';
  for (const sy of [-66, -42, -18]) {
    ctx.beginPath(); ctx.moveTo(-44, sy); ctx.quadraticCurveTo(0, sy + 6, 44, sy); ctx.lineTo(44, sy + 11); ctx.quadraticCurveTo(0, sy + 17, -44, sy + 11); ctx.closePath(); ctx.fill();
  }
  // Fuzz: short strokes around the rim, a soft round shine.
  ctx.fillStyle = 'rgba(255,250,220,0.35)';
  ctx.beginPath(); ctx.ellipse(-14, -70, 12, 8, -0.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(40,20,0,0.22)';
  ctx.beginPath(); ctx.ellipse(18, -36, 24, 34, 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(0, -48, 40, 44, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(120,80,10,0.8)'; ctx.lineWidth = 1.2;
  for (let k = 0; k < 22; k++) {
    const a = k * 0.2856, fx = Math.cos(a) * 40, fy = -48 + Math.sin(a) * 44;
    ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx * 1.1, fy + (fy + 48) * 0.1); ctx.stroke();
  }
  // A royal sash of honey-gold ribbon across the body.
  ctx.beginPath(); ctx.moveTo(-36, -70); ctx.quadraticCurveTo(0, -46, 30, -18); ctx.lineTo(24, -12); ctx.quadraticCurveTo(-4, -40, -38, -62); ctx.closePath();
  ctx.fillStyle = '#b8322a'; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.strokeStyle = '#e3b341'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-36, -67); ctx.quadraticCurveTo(0, -43, 28, -15); ctx.stroke();
  // Head: velvet black with a soft shine, big kind eyes, rosy cheeks.
  const hg = ctx.createRadialGradient(-8, -114, 2, 0, -106, 28);
  hg.addColorStop(0, '#4a3c3e'); hg.addColorStop(1, '#221a1b');
  ctx.beginPath(); ctx.ellipse(0, -106, 26, 22, 0, 0, Math.PI * 2);
  ctx.fillStyle = hg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  blob(ctx, -10, -108, 8.5, 9.5, '#f4ead4', 1.6);
  blob(ctx, 10, -108, 8.5, 9.5, '#f4ead4', 1.6);
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath(); ctx.arc(-9, -107, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(11, -107, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.arc(-9, -107, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(11, -107, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff3d6';
  ctx.beginPath(); ctx.arc(-7.5, -109.5, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(12.5, -109.5, 1.8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(240,140,160,0.55)';
  ctx.beginPath(); ctx.ellipse(-18, -97, 5, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(18, -97, 5, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#f2b6c8'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -96, 5, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  inkLine(ctx, [[-8, -126], [-16, -146], [-24, -148]], rnd, 0.3);
  inkLine(ctx, [[8, -126], [16, -146], [24, -148]], rnd, 0.3);
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.arc(-24, -148, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(24, -148, 3, 0, Math.PI * 2); ctx.fill();
  // A tiny gold crown with jewels and a shine.
  inkShape(ctx, [[-14, -124], [14, -124], [16, -140], [8, -132], [0, -144], [-8, -132], [-16, -140]], rnd, '#e3b341', PAL.ink, 0.2, 1.8);
  ctx.fillStyle = '#b8322a'; ctx.beginPath(); ctx.arc(0, -129, 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3f8ac0';
  ctx.beginPath(); ctx.arc(-8, -128, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(8, -128, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,250,210,0.9)'; ctx.fillRect(-12, -127, 6, 1.4);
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

// Tumble the mole, ice-cutter of the Frozen Falls, at (x, y) = feet, s ≈ 1 is
// 140px tall: a round velvet-grey body, big pink digging paws, a knitted
// bobble hat, an ice pick over one shoulder, and squinting eyes until Pip
// brings back his round spectacles.
export function drawMole(ctx, x, y, s, seeing) {
  const rnd = mulberry32(Math.round(x * 5 + y * 11));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // The ice pick, held over his shoulder.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3;
  inkShape(ctx, [[30, -40], [36, -44], [70, -132], [64, -134]], rnd, '#8c6748', PAL.ink, 0.3, 2);
  inkShape(ctx, [[48, -138], [86, -126], [88, -120], [52, -128]], rnd, '#b9c4d6', PAL.ink, 0.3, 2);
  // Body: velvet grey fur, lit from the upper left.
  const MG = '#5e5a66', MG_D = '#3c3944', MG_L = '#86818e', PAW = '#e9a3a8';
  const bg = ctx.createRadialGradient(-14, -74, 6, 0, -50, 54);
  bg.addColorStop(0, MG_L); bg.addColorStop(0.6, MG); bg.addColorStop(1, MG_D);
  ctx.beginPath(); ctx.ellipse(0, -50, 40, 46, 0, 0, Math.PI * 2);
  ctx.fillStyle = bg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = MG_D; ctx.lineWidth = 1;
  for (let k = 0; k < 12; k++) {
    const a = 0.6 + k * 0.45, fx = Math.cos(a) * 34, fy = -50 + Math.sin(a) * 40;
    ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx * 1.08, fy + 4); ctx.stroke();
  }
  // Mustard canvas apron with a bib, straps, pocket, rivets and folds.
  ctx.beginPath(); ctx.moveTo(-22, -76); ctx.lineTo(22, -76); ctx.quadraticCurveTo(28, -44, 31, -13);
  ctx.quadraticCurveTo(0, -8, -31, -13); ctx.quadraticCurveTo(-28, -44, -22, -76); ctx.closePath();
  const ag = ctx.createLinearGradient(-30, 0, 30, 0);
  ag.addColorStop(0, '#a87e2c'); ag.addColorStop(0.45, '#d4a644'); ag.addColorStop(1, '#a87e2c');
  ctx.fillStyle = ag; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(80,56,16,0.55)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-10, -50); ctx.quadraticCurveTo(-12, -32, -8, -12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(12, -56); ctx.quadraticCurveTo(15, -34, 14, -12); ctx.stroke();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-20, -76); ctx.lineTo(-26, -90); ctx.moveTo(20, -76); ctx.lineTo(26, -90); ctx.stroke();
  ctx.fillStyle = '#e8d6a8';
  for (const rx of [-18, 18]) { ctx.beginPath(); ctx.arc(rx, -73, 2.2, 0, Math.PI * 2); ctx.fill(); ctx.lineWidth = 1; ctx.stroke(); }
  ctx.beginPath(); ctx.roundRect(-12, -48, 24, 16, 3); ctx.fillStyle = '#b8892f'; ctx.fill(); ctx.lineWidth = 1.6; ctx.stroke();
  ctx.setLineDash([2, 2]); ctx.strokeStyle = '#5a3e10'; ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.roundRect(-10, -46, 20, 12, 2); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = PAL.ink; ctx.font = 'bold 9px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('ICE', 0, -37);
  // Feet and the big pink digging paws with claws and pads.
  for (const fx of [-18, 18]) {
    blob(ctx, fx, -4, 16, 7, PAW, 2);
    ctx.strokeStyle = '#b36a70'; ctx.lineWidth = 1;
    for (const t of [-6, 0, 6]) { ctx.beginPath(); ctx.moveTo(fx + t, -8); ctx.lineTo(fx + t, -2); ctx.stroke(); }
  }
  for (const [px, py, rot] of [[-36, -54, -0.4], [34, -46, 0.4]]) {
    const pg = ctx.createRadialGradient(px - 4, py - 4, 1, px, py, 16);
    pg.addColorStop(0, '#f6c4c6'); pg.addColorStop(1, '#d58890');
    ctx.beginPath(); ctx.ellipse(px, py, 15, 12, rot, 0, Math.PI * 2);
    ctx.fillStyle = pg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.strokeStyle = '#f4efe6'; ctx.lineWidth = 2.4;
  for (const dx of [-46, -40, -34]) { ctx.beginPath(); ctx.moveTo(dx, -62); ctx.lineTo(dx - 4, -70); ctx.stroke(); }
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 0.8;
  for (const dx of [-46, -40, -34]) { ctx.beginPath(); ctx.moveTo(dx, -62); ctx.lineTo(dx - 4, -70); ctx.stroke(); }
  // Head: fur-shaded, long pink snout with a shiny nose.
  const hg = ctx.createRadialGradient(-10, -116, 4, 0, -104, 34);
  hg.addColorStop(0, MG_L); hg.addColorStop(0.6, MG); hg.addColorStop(1, MG_D);
  ctx.beginPath(); ctx.ellipse(0, -104, 30, 26, 0, 0, Math.PI * 2);
  ctx.fillStyle = hg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = MG_D; ctx.lineWidth = 1;
  for (const [fx, fy] of [[-22, -98], [-24, -106], [22, -98], [24, -106], [-16, -88], [16, -88]]) {
    ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + (fx < 0 ? -4 : 4), fy + 3); ctx.stroke();
  }
  const sg = ctx.createRadialGradient(-3, -95, 1, 0, -92, 13);
  sg.addColorStop(0, '#f8c8ca'); sg.addColorStop(1, '#d88a92');
  ctx.beginPath(); ctx.ellipse(0, -92, 12, 9, 0, 0, Math.PI * 2);
  ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.fillStyle = '#b8505e'; ctx.beginPath(); ctx.ellipse(0, -95, 5, 3.6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffe6e8'; ctx.beginPath(); ctx.arc(-1.5, -96.5, 1.2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-5, -86); ctx.quadraticCurveTo(0, -82, 5, -86); ctx.stroke();
  ctx.fillStyle = 'rgba(232,120,130,0.4)';
  for (const cx of [-18, 18]) { ctx.beginPath(); ctx.ellipse(cx, -96, 6, 3.5, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1;
  for (const d of [-1, 1]) for (const k of [0, 6]) inkLine(ctx, [[d * 10, -92 + k], [d * 30, -96 + k * 1.5]], rnd, 0.3);
  if (seeing) {
    // Round brass spectacles back on, glinting; bright eyes wide behind them.
    for (const ex of [-12, 12]) {
      ctx.fillStyle = 'rgba(220,240,255,0.35)'; ctx.beginPath(); ctx.arc(ex, -110, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(ex, -110, 3.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(ex + 1.2, -111.4, 1.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 2.6;
    for (const ex of [-12, 12]) { ctx.beginPath(); ctx.arc(ex, -110, 9, 0, Math.PI * 2); ctx.stroke(); }
    inkLine(ctx, [[-3, -110], [3, -110]], rnd, 0.1);
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.4;
    for (const ex of [-12, 12]) { ctx.beginPath(); ctx.arc(ex, -110, 6, 1.1 * Math.PI, 1.4 * Math.PI); ctx.stroke(); }
    // Happy brows.
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
    for (const ex of [-12, 12]) { ctx.beginPath(); ctx.arc(ex, -118, 6, 1.2 * Math.PI, 1.8 * Math.PI); ctx.stroke(); }
  } else {
    // Squinting without them.
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.2;
    for (const ex of [-12, 12]) inkLine(ctx, [[ex - 5, -110], [ex + 5, -109]], rnd, 0.3);
  }
  // A knitted bobble hat, red and cream, with rib lines and a fluffy bobble.
  inkShape(ctx, [[-28, -118], [28, -118], [20, -142], [0, -150], [-20, -142]], rnd, '#c23a2e', PAL.ink, 0.6, 2);
  ctx.strokeStyle = '#8f2a22'; ctx.lineWidth = 1.2;
  for (let k = -20; k <= 20; k += 6) { ctx.beginPath(); ctx.moveTo(k, -127); ctx.lineTo(k * 0.6, -144); ctx.stroke(); }
  ctx.fillStyle = '#f1e3c4'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.roundRect(-29, -127, 58, 9, 4); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#c9b48a'; ctx.lineWidth = 1;
  for (let k = -24; k <= 24; k += 5) { ctx.beginPath(); ctx.moveTo(k, -126); ctx.lineTo(k, -119); ctx.stroke(); }
  blob(ctx, 0, -154, 8, 8, '#f1e3c4', 1.8);
  ctx.strokeStyle = '#c9b48a'; ctx.lineWidth = 1;
  for (let k = 0; k < 6; k++) { const a = k * 1.05; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 3, -154 + Math.sin(a) * 3); ctx.lineTo(Math.cos(a) * 7, -154 + Math.sin(a) * 7); ctx.stroke(); }
  ctx.restore();
}
