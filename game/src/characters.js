// ROLE: the folk of the wood — Pip the courier mouse, Bramble the toad, the
// magpie, Newt the miller and Grandad Newt in his nightcap, Mrs Beetle, Hoot the owl,
// Hazel the squirrel, Queen Clover the bee, Tumble the mole, Inkwell the
// hedgehog librarian and Moss, Pip's mum (12 characters), each hand-drawn in ink with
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
// Grandad Newt: Newt's grandfather, an old sailor in a striped nightshirt, a
// long knitted nightcap and a white beard, leaning on a driftwood stick;
// eyes shut while he sleeps, little brass spectacles once he is awake.
// Feet at (x, y).
export function drawGrandad(ctx, x, y, s, awake) {
  drawNewt(ctx, x, y, s);
  const rnd = mulberry32(Math.round(x * 3 + y));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // Age: a dusky wash over the orange skin of the head.
  ctx.fillStyle = 'rgba(120,90,110,0.22)';
  ctx.beginPath(); ctx.ellipse(2, -92, 30, 20, 0, 0, Math.PI * 2); ctx.fill();
  // Striped flannel nightshirt over the body, with a collar, folds and a patch.
  ctx.beginPath(); ctx.moveTo(-22, -70); ctx.quadraticCurveTo(0, -78, 22, -70); ctx.quadraticCurveTo(30, -40, 30, -10);
  ctx.quadraticCurveTo(0, -4, -30, -10); ctx.quadraticCurveTo(-30, -40, -22, -70); ctx.closePath();
  const ng = ctx.createLinearGradient(-30, 0, 30, 0);
  ng.addColorStop(0, '#cfd6e2'); ng.addColorStop(0.45, '#f4f2ec'); ng.addColorStop(1, '#bcc4d2');
  ctx.fillStyle = ng; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = 'rgba(63,111,168,0.75)'; ctx.lineWidth = 2.6;
  for (let sx = -30; sx <= 30; sx += 8) { ctx.beginPath(); ctx.moveTo(sx, -78); ctx.quadraticCurveTo(sx * 1.05, -40, sx * 1.12, -4); ctx.stroke(); }
  ctx.fillStyle = 'rgba(40,40,70,0.18)';
  ctx.beginPath(); ctx.moveTo(-10, -48); ctx.quadraticCurveTo(-6, -28, -12, -6); ctx.lineTo(-4, -6); ctx.quadraticCurveTo(0, -30, -10, -48); ctx.fill();
  ctx.beginPath(); ctx.moveTo(12, -52); ctx.quadraticCurveTo(18, -30, 14, -6); ctx.lineTo(22, -6); ctx.quadraticCurveTo(24, -32, 12, -52); ctx.fill();
  ctx.restore();
  ctx.beginPath(); ctx.roundRect(-20, -34, 13, 12, 2); ctx.fillStyle = '#c9603a'; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.setLineDash([2, 2]); ctx.strokeStyle = '#f4efe2'; ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.roundRect(-18.5, -32.5, 10, 9, 1.5); ctx.stroke(); ctx.setLineDash([]);
  for (const sx of [-1, 1]) inkShape(ctx, [[0, -74], [sx * 16, -72], [sx * 10, -62]], rnd, '#f8f6f0', PAL.ink, 0.2, 1.6);
  ctx.fillStyle = '#e3b341';
  for (const by of [-58, -46]) { ctx.beginPath(); ctx.arc(0, by, 2.2, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 0.8; ctx.stroke(); }
  // A driftwood walking stick in his lowered paw, knotted and grey.
  inkShape(ctx, [[-38, -2], [-34, -2], [-28, -44], [-32, -45]], rnd, '#a89c88', PAL.ink, 0.3, 1.8);
  ctx.fillStyle = '#7a6e5c'; ctx.beginPath(); ctx.arc(-33, -24, 2, 0, Math.PI * 2); ctx.fill();
  if (!awake) {
    // Sleepy lids over the big eyes, with lashes, and a dozing smile.
    for (const ex of [-12, 16]) {
      const lg = ctx.createLinearGradient(0, -118, 0, -100);
      lg.addColorStop(0, '#e48a4a'); lg.addColorStop(1, '#b8582a');
      ctx.fillStyle = lg; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(ex, -108, 10.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(ex, -107, 6, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
      ctx.lineWidth = 1;
      for (const a of [0.3, 0.5, 0.7]) { ctx.beginPath(); ctx.moveTo(ex + Math.cos(a * Math.PI) * 6, -107 + Math.sin(a * Math.PI) * 6); ctx.lineTo(ex + Math.cos(a * Math.PI) * 8.5, -107 + Math.sin(a * Math.PI) * 8.5); ctx.stroke(); }
    }
  } else {
    // Little round brass spectacles with glass glint, and lifted white brows.
    ctx.fillStyle = 'rgba(220,240,255,0.25)';
    for (const ex of [-12, 16]) { ctx.beginPath(); ctx.arc(ex, -108, 8.5, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = '#d9a23a'; ctx.lineWidth = 2.2;
    for (const ex of [-12, 16]) { ctx.beginPath(); ctx.arc(ex, -108, 8.5, 0, Math.PI * 2); ctx.stroke(); }
    inkLine(ctx, [[-3.5, -108], [7.5, -108]], rnd, 0.2);
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.3;
    for (const ex of [-12, 16]) { ctx.beginPath(); ctx.arc(ex, -108, 5.5, 1.1 * Math.PI, 1.4 * Math.PI); ctx.stroke(); }
    ctx.strokeStyle = '#f7f3ea'; ctx.lineWidth = 3;
    for (const ex of [-12, 16]) { ctx.beginPath(); ctx.arc(ex, -114, 8, 1.2 * Math.PI, 1.8 * Math.PI); ctx.stroke(); }
  }
  // A full white beard over the smile, shaded underneath, with combed strands.
  const bdg = ctx.createLinearGradient(0, -88, 0, -48);
  bdg.addColorStop(0, '#fbf8f0'); bdg.addColorStop(1, '#d4cfc4');
  inkShape(ctx, [[-18, -88], [26, -88], [20, -66], [8, -48], [4, -54], [-2, -48], [-12, -62]], rnd, bdg, PAL.ink, 1, 2);
  ctx.strokeStyle = 'rgba(140,130,120,0.75)'; ctx.lineWidth = 1;
  for (const dx of [-10, -4, 2, 8, 14]) inkLine(ctx, [[dx, -86], [dx * 0.7 + 3, -58]], rnd, 0.5);
  // Moustache curls.
  ctx.fillStyle = '#fbf8f0'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
  for (const sx of [-1, 1]) {
    ctx.beginPath(); ctx.ellipse(4 + sx * 9, -90, 10, 4.5, sx * 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  // Long knitted nightcap flopping to one side: ribbed, striped, with a bobble.
  const capg = ctx.createLinearGradient(-44, -160, 28, -112);
  capg.addColorStop(0, '#2f5888'); capg.addColorStop(0.6, '#4a7cb8'); capg.addColorStop(1, '#335f96');
  inkShape(ctx, [[-24, -112], [28, -112], [10, -150], [-30, -160], [-44, -150]], rnd, capg, PAL.ink, 1, 2.5);
  ctx.strokeStyle = '#f7f3ea'; ctx.lineWidth = 4;
  inkLine(ctx, [[-14, -124], [16, -126]], rnd, 0.5);
  inkLine(ctx, [[-26, -142], [2, -142]], rnd, 0.5);
  ctx.strokeStyle = 'rgba(20,30,60,0.35)'; ctx.lineWidth = 1;
  for (let k = 0; k < 7; k++) { ctx.beginPath(); ctx.moveTo(-18 + k * 7, -114); ctx.lineTo(-30 + k * 5, -148); ctx.stroke(); }
  ctx.fillStyle = '#f7f3ea'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(-26, -118, 56, 9, 4); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(-46, -150, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#c9c2b2'; ctx.lineWidth = 1;
  for (let a = 0; a < 6; a++) { ctx.beginPath(); ctx.moveTo(-46, -150); ctx.lineTo(-46 + Math.cos(a) * 6, -150 + Math.sin(a) * 6); ctx.stroke(); }
  ctx.restore();
}

// Newt the miller at (x, y) = feet, s ≈ 1 is 140px tall: glossy orange skin
// with a lit crown and dark flanks, a cream belly, a floury linen apron with
// folds and a patched pocket, rolled sleeves, big wet eyes with lids and
// highlights, freckle spots, and a floppy miller's cap dusted white.
export function drawNewt(ctx, x, y, s) {
  const rnd = mulberry32(Math.round(x * 7 + y));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const O = '#e07a32', O_D = '#a54d1c', O_L = '#f6a865', BELLY = '#f6d28a';
  // Tail curling out behind on the bank: shaded, with a pale underside and spots.
  const tg = ctx.createLinearGradient(-80, -36, -14, -14);
  tg.addColorStop(0, O_D); tg.addColorStop(0.6, O); tg.addColorStop(1, O_L);
  inkShape(ctx, [[-14, -20], [-58, -10], [-78, -26], [-70, -36], [-58, -22], [-16, -34]], rnd, tg, PAL.ink, 1, 2.5);
  ctx.strokeStyle = 'rgba(255,220,160,0.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-18, -22); ctx.quadraticCurveTo(-48, -14, -66, -22); ctx.stroke();
  ctx.fillStyle = '#6a2c14';
  for (const [dx, dy] of [[-40, -24], [-56, -20], [-68, -30], [-28, -28]]) { ctx.beginPath(); ctx.arc(dx, dy, 2.4, 0, Math.PI * 2); ctx.fill(); }
  // Feet with four splayed toes and round toe-pads.
  for (const fx of [-14, 14]) {
    blob(ctx, fx, -4, 13, 6, O, 2);
    for (const t of [-9, -3, 3, 9]) {
      ctx.fillStyle = O_L; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(fx + t * 1.2, 1, 2.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  }
  // Body: glossy, lit from the upper left, with a cream belly showing.
  const bg = ctx.createRadialGradient(-10, -70, 4, 0, -44, 48);
  bg.addColorStop(0, O_L); bg.addColorStop(0.55, O); bg.addColorStop(1, O_D);
  ctx.beginPath(); ctx.ellipse(0, -44, 28, 40, 0, 0, Math.PI * 2);
  ctx.fillStyle = bg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -36, 18, 30, 0, 0, Math.PI * 2); ctx.fillStyle = BELLY; ctx.fill();
  // Floury linen apron: bib, waist tie, folds, a patched pocket with a wooden scoop.
  ctx.beginPath(); ctx.moveTo(-17, -68); ctx.lineTo(17, -68); ctx.quadraticCurveTo(20, -42, 26, -12);
  ctx.quadraticCurveTo(0, -6, -26, -12); ctx.quadraticCurveTo(-20, -42, -17, -68); ctx.closePath();
  const apg = ctx.createLinearGradient(-26, 0, 26, 0);
  apg.addColorStop(0, '#d9d0bc'); apg.addColorStop(0.4, '#f8f3e6'); apg.addColorStop(1, '#cfc5ae');
  ctx.fillStyle = apg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = 'rgba(110,96,70,0.5)'; ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.moveTo(-8, -40); ctx.quadraticCurveTo(-11, -26, -10, -11); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(9, -44); ctx.quadraticCurveTo(12, -28, 13, -10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-2, -30); ctx.quadraticCurveTo(0, -20, 1, -9); ctx.stroke();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.moveTo(-24, -46); ctx.quadraticCurveTo(0, -42, 24, -46); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-24, -46); ctx.quadraticCurveTo(-32, -40, -30, -32); ctx.stroke();
  ctx.beginPath(); ctx.roundRect(4, -36, 15, 13, 2); ctx.fillStyle = '#d8c69c'; ctx.fill(); ctx.lineWidth = 1.4; ctx.stroke();
  ctx.setLineDash([2, 2]); ctx.strokeStyle = '#7a5a3a'; ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.roundRect(5.5, -34.5, 12, 10, 1.5); ctx.stroke(); ctx.setLineDash([]);
  inkShape(ctx, [[8, -36], [12, -36], [13, -50], [7, -50]], rnd, '#a8743f', PAL.ink, 0.1, 1.2);
  ctx.beginPath(); ctx.ellipse(10, -52, 5, 3, 0, 0, Math.PI * 2); ctx.fillStyle = '#c4935a'; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = PAL.ink; ctx.stroke();
  // Flour dust over the apron.
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  for (const [dx, dy, r] of [[-10, -54, 3.4], [-4, -24, 2.2], [14, -18, 2.6], [-15, -20, 1.8], [2, -60, 1.6]]) {
    ctx.beginPath(); ctx.arc(dx, dy, r, 0, Math.PI * 2); ctx.fill();
  }
  // Arms with rolled sleeves: one on the hip, one waving hello.
  inkShape(ctx, [[22, -62], [44, -84], [50, -80], [28, -54]], rnd, O, PAL.ink, 0.6, 2);
  ctx.fillStyle = '#f1e9d6'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.ellipse(31, -66, 7, 4.5, -0.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  blob(ctx, 48, -86, 6, 6, O, 2);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.4;
  for (const a of [-2.2, -1.6, -1.0]) { ctx.beginPath(); ctx.moveTo(48 + Math.cos(a) * 5, -86 + Math.sin(a) * 5); ctx.lineTo(48 + Math.cos(a) * 10, -86 + Math.sin(a) * 10); ctx.stroke(); }
  inkShape(ctx, [[-22, -60], [-34, -40], [-28, -36], [-18, -50]], rnd, O, PAL.ink, 0.6, 2);
  ctx.fillStyle = '#f1e9d6'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.ellipse(-24, -54, 6.5, 4, 0.9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // Wide flat head, glossy, with a pale chin.
  const hg = ctx.createRadialGradient(-6, -102, 3, 2, -92, 34);
  hg.addColorStop(0, O_L); hg.addColorStop(0.6, O); hg.addColorStop(1, O_D);
  ctx.beginPath(); ctx.ellipse(2, -92, 30, 20, 0, 0, Math.PI * 2);
  ctx.fillStyle = hg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(4, -80, 18, 6, 0, 0, Math.PI); ctx.fillStyle = BELLY; ctx.fill();
  ctx.strokeStyle = 'rgba(255,240,210,0.8)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(-6, -96, 14, 1.1 * Math.PI, 1.45 * Math.PI); ctx.stroke();
  // Big round eyes on top: lit domes, wet irises, two highlights, a lid line.
  for (const [ex, px] of [[-12, -11], [16, 17]]) {
    const eg = ctx.createRadialGradient(ex - 3, -112, 1, ex, -108, 11);
    eg.addColorStop(0, O_L); eg.addColorStop(1, O);
    ctx.beginPath(); ctx.arc(ex, -108, 10, 0, Math.PI * 2); ctx.fillStyle = eg; ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#3a1a10'; ctx.beginPath(); ctx.arc(px, -108, 5.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(px, -108, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(px + 2, -110.4, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(px - 2, -106, 0.9, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(ex, -108, 10, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke();
  }
  // Nostrils, a wide warm smile with cheek dimples, blush.
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.ellipse(-2, -98, 1.6, 1, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(8, -98, 1.6, 1, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(190,70,60,0.55)';
  ctx.beginPath(); ctx.arc(4, -92, 16, 0.2 * Math.PI, 0.8 * Math.PI); ctx.quadraticCurveTo(4, -80, 17, -82); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(4, -92, 16, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.lineWidth = 1.3;
  ctx.beginPath(); ctx.arc(-11, -84, 3, 1.1 * Math.PI, 1.8 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(19, -84, 3, 1.2 * Math.PI, 1.9 * Math.PI); ctx.stroke();
  ctx.fillStyle = 'rgba(240,120,110,0.4)';
  ctx.beginPath(); ctx.ellipse(-18, -88, 6, 3.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(24, -88, 6, 3.5, 0, 0, Math.PI * 2); ctx.fill();
  // Freckle spots, each with a soft ring, and flour on the nose.
  for (const [dx, dy] of [[-22, -94], [26, -98], [-20, -30], [22, -40], [-40, -24], [20, -58], [-22, -62]]) {
    ctx.fillStyle = 'rgba(90,40,20,0.35)'; ctx.beginPath(); ctx.arc(dx, dy, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5a2a1a'; ctx.beginPath(); ctx.arc(dx, dy, 2.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#fbfaf4';
  ctx.beginPath(); ctx.arc(26, -90, 4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(30, -93, 2, 0, Math.PI * 2); ctx.fill();
  // Miller's floppy cap: linen with a shadowed fold, a band and flour dust.
  const cg = ctx.createLinearGradient(-16, -136, 30, -116);
  cg.addColorStop(0, '#fffdf6'); cg.addColorStop(1, '#d6ccb4');
  inkShape(ctx, [[-14, -116], [24, -118], [30, -128], [4, -136], [-16, -126]], rnd, cg, PAL.ink, 1, 2);
  ctx.fillStyle = 'rgba(120,100,70,0.3)';
  ctx.beginPath(); ctx.moveTo(14, -120); ctx.quadraticCurveTo(26, -124, 30, -128); ctx.quadraticCurveTo(22, -130, 10, -126); ctx.fill();
  ctx.strokeStyle = '#a8743f'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(-14, -119); ctx.quadraticCurveTo(5, -122, 24, -121); ctx.stroke();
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
  // Six jointed little legs with dark feet.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  for (const dx of [-22, 0, 22]) {
    inkLine(ctx, [[dx, -10], [dx * 1.2 - 3, -4], [dx * 1.3, 0]], rnd, 0.3);
    ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.ellipse(dx * 1.3 + 2, 0, 3.5, 1.6, 0, 0, Math.PI * 2); ctx.fill();
  }
  // The shell: a deep teal dome with a lit crown, split down the middle,
  // dotted with pits and an iridescent sheen.
  const sg = ctx.createRadialGradient(-10, -42, 3, 0, -28, 40);
  sg.addColorStop(0, '#5fa2a8'); sg.addColorStop(0.5, '#2f5a6c'); sg.addColorStop(1, '#16303c');
  ctx.beginPath(); ctx.ellipse(0, -28, 34, 24, 0, 0, Math.PI * 2);
  ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  inkLine(ctx, [[0, -52], [0, -6]], rnd, 0.3);
  ctx.fillStyle = 'rgba(10,30,36,0.55)';
  for (const [px, py] of [[-20, -30], [-14, -18], [-24, -20], [14, -36], [22, -26], [16, -16], [-8, -40], [8, -44]]) { ctx.beginPath(); ctx.arc(px, py, 1.5, 0, Math.PI * 2); ctx.fill(); }
  ctx.strokeStyle = 'rgba(170,230,200,0.55)'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(-6, -30, 20, 1.15 * Math.PI, 1.5 * Math.PI); ctx.stroke();
  ctx.strokeStyle = 'rgba(200,170,240,0.4)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(12, -30, 16, 1.5 * Math.PI, 1.8 * Math.PI); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.ellipse(-14, -42, 5, 2.5, -0.4, 0, Math.PI * 2); ctx.fill();
  // A knitted shawl over her shoulders, cream with a red border and fringe.
  ctx.beginPath(); ctx.moveTo(-34, -46); ctx.quadraticCurveTo(-16, -56, 4, -48); ctx.lineTo(-6, -24); ctx.quadraticCurveTo(-22, -30, -36, -32); ctx.closePath();
  ctx.fillStyle = '#efe2c8'; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.strokeStyle = '#b8402f'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(4, -48); ctx.lineTo(-6, -24); ctx.stroke();
  ctx.strokeStyle = '#c9b48a'; ctx.lineWidth = 0.9;
  for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(-30 + k * 6, -46 + k); ctx.lineTo(-28 + k * 6, -32 + k); ctx.stroke(); }
  ctx.strokeStyle = '#b8402f'; ctx.lineWidth = 1;
  for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(-5 + k * 2, -25 - k * 4.5); ctx.lineTo(-1 + k * 2, -22 - k * 4.5); ctx.stroke(); }
  // Head: glossy dark, a kind face, half-moon spectacles with glints.
  const hg = ctx.createRadialGradient(-34, -46, 2, -30, -40, 17);
  hg.addColorStop(0, '#46606e'); hg.addColorStop(1, '#141f28');
  ctx.beginPath(); ctx.ellipse(-30, -40, 16, 14, 0, 0, Math.PI * 2);
  ctx.fillStyle = hg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  for (const ex of [-36, -24]) {
    ctx.fillStyle = '#fff3d6'; ctx.beginPath(); ctx.arc(ex, -42, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(ex - 0.5, -41.5, 1.9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(ex + 0.6, -43, 0.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = '#e3b341'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(-36, -42, 6, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(-24, -42, 6, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-30, -43); ctx.lineTo(-30, -43); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(-36, -42, 4, 1.1 * Math.PI, 1.4 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(-24, -42, 4, 1.1 * Math.PI, 1.4 * Math.PI); ctx.stroke();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(-30, -35, 5, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  ctx.fillStyle = 'rgba(235,130,120,0.45)';
  ctx.beginPath(); ctx.ellipse(-40, -35, 3.5, 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-20, -35, 3.5, 2, 0, 0, Math.PI * 2); ctx.fill();
  // Lace nightcap with a scalloped frill and a pink ribbon bow.
  inkShape(ctx, [[-44, -50], [-16, -50], [-22, -62], [-38, -62]], rnd, '#f8f3e6', PAL.ink, 0.5, 1.8);
  ctx.fillStyle = '#f8f3e6'; ctx.strokeStyle = 'rgba(43,33,34,0.6)'; ctx.lineWidth = 0.8;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-44 + i * 7, -50, 3, 0, Math.PI); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = 'rgba(150,130,110,0.6)';
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-38 + i * 6, -56, 0.9, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#e88a9a'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.ellipse(-20, -58, 4, 2.4, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-14, -56, 4, 2.4, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // Antennae curling up, with little knobbed tips.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  inkLine(ctx, [[-36, -60], [-44, -76], [-50, -78]], rnd, 0.3);
  inkLine(ctx, [[-26, -60], [-24, -78], [-18, -82]], rnd, 0.3);
  ctx.fillStyle = '#2f5a6c';
  for (const [ax, ay] of [[-50, -78], [-18, -82]]) { ctx.beginPath(); ctx.arc(ax, ay, 2.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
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
  const BR = '#7a5a3e', BR_D = '#4e3826', BR_L = '#a07a54', CREAM = '#efdfbc';
  // Wings: layered primaries with pale bars, folded at her sides.
  for (const sx of [-1, 1]) {
    const wg = ctx.createLinearGradient(sx * 30, -80, sx * 50, -10);
    wg.addColorStop(0, BR_L); wg.addColorStop(1, BR_D);
    ctx.beginPath(); ctx.ellipse(sx * 40, -48, 15, 38, sx * -0.2, 0, Math.PI * 2);
    ctx.fillStyle = wg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
    for (let k = 0; k < 4; k++) {
      ctx.strokeStyle = 'rgba(240,220,180,0.55)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(sx * 30, -66 + k * 14); ctx.quadraticCurveTo(sx * 42, -60 + k * 14, sx * 52, -64 + k * 14); ctx.stroke();
    }
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.4;
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(sx * (36 + k * 5), -18); ctx.lineTo(sx * (38 + k * 5), -8); ctx.stroke(); }
  }
  // Body: round, warm brown, lit from above.
  const bg = ctx.createRadialGradient(-12, -78, 6, 0, -52, 58);
  bg.addColorStop(0, BR_L); bg.addColorStop(0.6, BR); bg.addColorStop(1, BR_D);
  ctx.beginPath(); ctx.ellipse(0, -52, 44, 54, 0, 0, Math.PI * 2);
  ctx.fillStyle = bg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  // Pale chest with rows of scalloped feathers and arrow marks.
  const cg = ctx.createLinearGradient(0, -74, 0, -8);
  cg.addColorStop(0, '#f8ecd0'); cg.addColorStop(1, '#d8c296');
  ctx.beginPath(); ctx.ellipse(0, -40, 28, 34, 0, 0, Math.PI * 2);
  ctx.fillStyle = cg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
  for (let r = 0; r < 5; r++) for (let c = -2; c <= 2; c++) {
    const fx = c * 10 + (r % 2) * 5 - 2, fy = -64 + r * 11;
    if (Math.hypot(fx / 26, (fy + 40) / 32) > 0.92) continue;
    ctx.strokeStyle = '#a8875e'; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(fx, fy, 4.5, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    ctx.fillStyle = '#6a4a30'; ctx.beginPath(); ctx.moveTo(fx - 1.5, fy + 1); ctx.lineTo(fx + 1.5, fy + 1); ctx.lineTo(fx, fy + 4); ctx.fill();
  }
  // Head with feathery ear tufts.
  const hg = ctx.createRadialGradient(-10, -122, 4, 0, -106, 42);
  hg.addColorStop(0, BR_L); hg.addColorStop(0.6, BR); hg.addColorStop(1, BR_D);
  for (const sx of [-1, 1]) {
    inkShape(ctx, [[sx * 30, -122], [sx * 38, -150], [sx * 28, -140], [sx * 16, -130]], rnd, BR_D, PAL.ink, 0.3, 2);
    ctx.strokeStyle = 'rgba(240,220,180,0.5)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(sx * 26, -128); ctx.lineTo(sx * 35, -146); ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(0, -106, 38, 30, 0, 0, Math.PI * 2);
  ctx.fillStyle = hg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = BR_D; ctx.lineWidth = 1;
  for (const [fx, fy] of [[-30, -100], [-32, -110], [30, -100], [32, -110], [-6, -128], [6, -128], [0, -132]]) {
    ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + (fx < 0 ? -3 : 3), fy + 4); ctx.stroke();
  }
  // Facial disc: two pale saucers with a dark rim and feather lines.
  for (const sx of [-1, 1]) {
    const dg = ctx.createRadialGradient(sx * 15, -106, 2, sx * 15, -106, 18);
    dg.addColorStop(0, '#fbf2dc'); dg.addColorStop(1, '#d8c296');
    ctx.beginPath(); ctx.arc(sx * 15, -106, 17, 0, Math.PI * 2); ctx.fillStyle = dg; ctx.fill();
    ctx.strokeStyle = BR_D; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.strokeStyle = 'rgba(140,110,70,0.5)'; ctx.lineWidth = 0.9;
    for (let a = 0; a < 10; a++) { const t = a * 0.628; ctx.beginPath(); ctx.moveTo(sx * 15 + Math.cos(t) * 11, -106 + Math.sin(t) * 11); ctx.lineTo(sx * 15 + Math.cos(t) * 16, -106 + Math.sin(t) * 16); ctx.stroke(); }
  }
  // Huge amber eyes: gradient irises, deep pupils, two highlights, soft lids.
  for (const [ex, px] of [[-15, -14], [15, 16]]) {
    const ig = ctx.createRadialGradient(ex - 2, -109, 1, ex, -106, 11);
    ig.addColorStop(0, '#ffd56a'); ig.addColorStop(1, '#d9821e');
    ctx.beginPath(); ctx.arc(ex, -106, 10.5, 0, Math.PI * 2); ctx.fillStyle = ig; ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(px, -106, 5.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(px + 2.2, -108.6, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(px - 2, -103.5, 0.9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = BR; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(ex, -106, 10.5, 1.12 * Math.PI, 1.88 * Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  // Hooked beak, shaded, with a highlight; a soft smile line either side.
  const bkg = ctx.createLinearGradient(-5, -98, 5, -84);
  bkg.addColorStop(0, '#f4c85a'); bkg.addColorStop(1, '#b8862a');
  ctx.beginPath(); ctx.moveTo(-6, -97); ctx.quadraticCurveTo(0, -101, 6, -97); ctx.quadraticCurveTo(4, -88, 0, -84); ctx.quadraticCurveTo(-4, -88, -6, -97); ctx.closePath();
  ctx.fillStyle = bkg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.ellipse(-2, -95, 1.5, 2.5, 0, 0, Math.PI * 2); ctx.fill();
  // Talons gripping the branch.
  for (const dx of [-14, -6, 6, 14]) {
    ctx.strokeStyle = '#e3b341'; ctx.lineWidth = 3.4; inkLine(ctx, [[dx, -6], [dx, 1]], rnd, 0.2);
    ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(dx, 3, 1.6, 0, Math.PI * 2); ctx.fill();
  }
  if (scarf) {
    // Her red knitted scarf: ribbed band, a hanging tail with a fringe.
    inkShape(ctx, [[-34, -84], [34, -84], [30, -71], [-30, -71]], rnd, '#c23a2e', PAL.ink, 0.4, 2);
    ctx.strokeStyle = '#8f2a22'; ctx.lineWidth = 1.1;
    for (let k = -28; k <= 28; k += 6) { ctx.beginPath(); ctx.moveTo(k, -83); ctx.lineTo(k, -72); ctx.stroke(); }
    inkShape(ctx, [[14, -76], [26, -76], [22, -44], [12, -46]], rnd, '#c23a2e', PAL.ink, 0.4, 2);
    ctx.strokeStyle = '#f1e3c4'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(15, -62); ctx.lineTo(24, -62); ctx.moveTo(14, -55); ctx.lineTo(23, -55); ctx.stroke();
    ctx.strokeStyle = '#c23a2e'; ctx.lineWidth = 1.4;
    for (const fx of [13, 16, 19, 22]) { ctx.beginPath(); ctx.moveTo(fx, -45); ctx.lineTo(fx - 1, -38); ctx.stroke(); }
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
  const R = '#b5602e', R_D = '#7e3c1a', R_L = '#dc8a4e', BELLY = '#f4dfb8';
  // The tail: a big S-curve plume behind her, shaded, with fur strands and a pale edge.
  const tlg = ctx.createLinearGradient(20, -20, 70, -150);
  tlg.addColorStop(0, R_D); tlg.addColorStop(0.5, R); tlg.addColorStop(1, R_L);
  inkShape(ctx, [[20, -20], [70, -40], [84, -100], [60, -150], [24, -160], [10, -130], [40, -120], [52, -90], [36, -50], [10, -40]], rnd, tlg, PAL.ink, 1.5, 2.5);
  ctx.strokeStyle = 'rgba(250,210,160,0.7)'; ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) inkLine(ctx, [[40 + rnd() * 30, -60 - i * 16], [56 + rnd() * 20, -70 - i * 16]], rnd, 0.6);
  ctx.strokeStyle = 'rgba(80,36,14,0.6)'; ctx.lineWidth = 1.2;
  for (let i = 0; i < 9; i++) {
    const t = i / 8, tx = 30 + Math.sin(t * 3) * 30, ty = -40 - t * 110;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx + 8, ty - 6, tx + 14, ty - 4); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,236,200,0.8)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(72, -46); ctx.quadraticCurveTo(88, -100, 62, -146); ctx.stroke();
  // Body: russet, lit from the upper left, with a pale belly.
  const bg = ctx.createRadialGradient(-10, -72, 4, 0, -48, 46);
  bg.addColorStop(0, R_L); bg.addColorStop(0.6, R); bg.addColorStop(1, R_D);
  ctx.beginPath(); ctx.ellipse(0, -48, 30, 42, 0, 0, Math.PI * 2);
  ctx.fillStyle = bg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  blob(ctx, 0, -40, 18, 28, BELLY, 2);
  ctx.strokeStyle = 'rgba(160,120,80,0.5)'; ctx.lineWidth = 1;
  for (const [fx, fy] of [[-8, -30], [6, -24], [-4, -18], [8, -40]]) { ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + 2, fy + 4); ctx.stroke(); }
  // Green knitted waistcoat: cable-knit panels, brass buttons, a pocket watch chain.
  for (const sx of [-1, 1]) {
    const vg = ctx.createLinearGradient(sx * 28, 0, sx * 6, 0);
    vg.addColorStop(0, '#2f5a26'); vg.addColorStop(1, '#5a8a46');
    inkShape(ctx, [[sx * 28, -70], [sx * 6, -74], [sx * 10, -20], [sx * 26, -26]], rnd, vg, PAL.ink, 0.4, 2);
    ctx.strokeStyle = 'rgba(30,60,24,0.7)'; ctx.lineWidth = 1.2;
    for (let k = 0; k < 5; k++) {
      const vy = -66 + k * 9;
      ctx.beginPath(); ctx.moveTo(sx * 12, vy); ctx.lineTo(sx * 17, vy + 4); ctx.lineTo(sx * 22, vy); ctx.stroke();
    }
  }
  ctx.fillStyle = '#e3b341'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 0.9;
  for (const by of [-60, -46, -32]) { ctx.beginPath(); ctx.arc(-8, by, 2.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
  ctx.strokeStyle = '#e3b341'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-8, -46); ctx.quadraticCurveTo(4, -38, 16, -44); ctx.stroke();
  // Feet and paws holding a walnut: shaded shell with crinkles.
  blob(ctx, -14, -4, 12, 6, R_D, 2);
  blob(ctx, 14, -4, 12, 6, R_D, 2);
  const ng = ctx.createRadialGradient(-3, -59, 1, 0, -56, 12);
  ng.addColorStop(0, '#d9a46a'); ng.addColorStop(1, '#8a5a2c');
  ctx.beginPath(); ctx.ellipse(0, -56, 11, 9, 0, 0, Math.PI * 2); ctx.fillStyle = ng; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.strokeStyle = '#5a3a1a'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, -65); ctx.lineTo(0, -47); ctx.moveTo(-6, -60); ctx.quadraticCurveTo(-3, -56, -6, -51); ctx.moveTo(6, -60); ctx.quadraticCurveTo(3, -56, 6, -51); ctx.stroke();
  blob(ctx, -12, -58, 7, 6, R, 1.8);
  blob(ctx, 12, -58, 7, 6, R, 1.8);
  // Head: shaded fur, cheek ruffs, tufted ears with pink insides.
  for (const sx of [-1, 1]) {
    inkShape(ctx, [[sx * 18, -118], [sx * 24, -146], [sx * 6, -124]], rnd, R, PAL.ink, 0.3, 2);
    ctx.fillStyle = '#e9a39a'; ctx.beginPath(); ctx.moveTo(sx * 16, -122); ctx.lineTo(sx * 22, -140); ctx.lineTo(sx * 9, -125); ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
    inkLine(ctx, [[sx * 24, -146], [sx * 27, -154]], rnd, 0.2);
    inkLine(ctx, [[sx * 23, -146], [sx * 21, -153]], rnd, 0.2);
  }
  const hg = ctx.createRadialGradient(-8, -114, 3, 0, -104, 30);
  hg.addColorStop(0, R_L); hg.addColorStop(0.6, R); hg.addColorStop(1, R_D);
  ctx.beginPath(); ctx.ellipse(0, -104, 26, 24, 0, 0, Math.PI * 2);
  ctx.fillStyle = hg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = BELLY;
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 10, -98); ctx.quadraticCurveTo(sx * 28, -96, sx * 24, -86); ctx.quadraticCurveTo(sx * 14, -84, sx * 6, -90); ctx.fill(); }
  blob(ctx, 0, -96, 13, 10, BELLY, 1.6);
  // Bright eyes with two highlights, lids and arched brows.
  for (const ex of [-10, 10]) {
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(ex, -108, 5.2, 5.8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = '#3a1e10'; ctx.beginPath(); ctx.arc(ex + 0.6, -107.4, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(ex + 0.6, -107.4, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(ex + 2, -109.4, 1.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(ex - 1, -105.6, 0.7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(ex, -116, 5, 1.2 * Math.PI, 1.8 * Math.PI); ctx.stroke();
  }
  // Nose with a highlight, buck teeth, a smile, blush and whiskers.
  ctx.fillStyle = '#5a2e22'; ctx.beginPath(); ctx.ellipse(0, -98, 4, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.arc(-1.2, -99, 1, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(0, -95); ctx.lineTo(0, -92); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -94, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.fillStyle = '#fbf6ea'; ctx.lineWidth = 0.9;
  ctx.beginPath(); ctx.rect(-2.4, -91, 4.8, 3.6); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(235,120,110,0.4)';
  ctx.beginPath(); ctx.ellipse(-17, -98, 5, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(17, -98, 5, 3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 0.9;
  for (const d of [-1, 1]) for (const k of [0, 4]) inkLine(ctx, [[d * 6, -97 + k], [d * 26, -100 + k * 1.4]], rnd, 0.3);
  // A pencil tucked behind her ear, and a little list in her waistcoat pocket.
  inkShape(ctx, [[16, -130], [34, -142], [36, -138], [18, -126]], rnd, '#e3b341', PAL.ink, 0.1, 1.4);
  ctx.fillStyle = '#f2c4a0'; ctx.beginPath(); ctx.moveTo(34, -142); ctx.lineTo(40, -145); ctx.lineTo(36, -138); ctx.fill();
  inkShape(ctx, [[12, -40], [22, -42], [23, -30], [13, -28]], rnd, '#f6f0e0', PAL.ink, 0.2, 1);
  ctx.strokeStyle = 'rgba(60,60,90,0.6)'; ctx.lineWidth = 0.7;
  for (const ly of [-38, -35, -32]) { ctx.beginPath(); ctx.moveTo(14, ly); ctx.lineTo(21, ly - 0.5); ctx.stroke(); }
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
// Inkwell the hedgehog, keeper of the Book of the Wood, at (x, y) = feet,
// s ≈ 1 is 140px tall, facing left: a coat of shaded spines, a soft brown
// face with a long snout, a green reading visor, a moss-green cardigan with an
// elbow patch, ink-stained paws, and his owl-feather quill once Pip finds it.
export function drawHedgehog(ctx, x, y, s, quill) {
  const rnd = mulberry32(Math.round(x * 13 + y * 5));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(-s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const SP = '#6b5440', SP_D = '#3e2f24', SP_L = '#b39a78', FACE = '#d9b48a', FACE_D = '#a8845e';
  // The spiny coat: rows of tapering spines, dark roots and pale tips,
  // fanned over his back from crown to tail.
  const cg = ctx.createRadialGradient(-20, -96, 8, -10, -64, 72);
  cg.addColorStop(0, '#8a7058'); cg.addColorStop(1, SP_D);
  ctx.beginPath(); ctx.ellipse(-12, -64, 50, 58, -0.2, 0, Math.PI * 2);
  ctx.fillStyle = cg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  for (let row = 0; row < 4; row++) {
    const rr = 52 - row * 11;
    for (let k = 0; k < 15; k++) {
      const a = Math.PI * (0.55 + (k / 14) * 1.15) + row * 0.06;
      const bx = -12 + Math.cos(a) * rr * 0.9, by = -64 + Math.sin(a) * rr;
      const tx = -12 + Math.cos(a) * (rr + 16), ty = -64 + Math.sin(a) * (rr + 18);
      const nx = -Math.sin(a) * 3.2, ny = Math.cos(a) * 3.2;
      const sg = ctx.createLinearGradient(bx, by, tx, ty);
      sg.addColorStop(0, SP_D); sg.addColorStop(0.6, SP); sg.addColorStop(1, SP_L);
      ctx.beginPath(); ctx.moveTo(bx + nx, by + ny); ctx.lineTo(tx, ty); ctx.lineTo(bx - nx, by - ny); ctx.closePath();
      ctx.fillStyle = sg; ctx.fill(); ctx.strokeStyle = 'rgba(30,20,14,0.8)'; ctx.lineWidth = 0.9; ctx.stroke();
    }
  }
  // Feet.
  for (const fx of [-14, 12]) blob(ctx, fx, -4, 12, 6, FACE_D, 2);
  // Moss-green cardigan over a cream shirt, with buttons, folds and an elbow patch.
  ctx.beginPath(); ctx.moveTo(-6, -84); ctx.quadraticCurveTo(26, -86, 30, -60); ctx.quadraticCurveTo(32, -30, 26, -10);
  ctx.quadraticCurveTo(4, -6, -18, -10); ctx.quadraticCurveTo(-16, -50, -6, -84); ctx.closePath();
  const kg = ctx.createLinearGradient(-18, 0, 32, 0);
  kg.addColorStop(0, '#3e5a34'); kg.addColorStop(0.55, '#6a8a52'); kg.addColorStop(1, '#4a6a3e');
  ctx.fillStyle = kg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, -84); ctx.lineTo(20, -84); ctx.lineTo(16, -16); ctx.lineTo(10, -16); ctx.closePath();
  ctx.fillStyle = '#f2e8d2'; ctx.fill(); ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#c9a24a';
  for (const by of [-66, -50, -34]) { ctx.beginPath(); ctx.arc(20, by, 2.3, 0, Math.PI * 2); ctx.fill(); ctx.lineWidth = 0.8; ctx.stroke(); }
  ctx.strokeStyle = 'rgba(30,50,24,0.6)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-4, -50); ctx.quadraticCurveTo(-8, -30, -4, -12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(26, -48); ctx.quadraticCurveTo(28, -30, 24, -12); ctx.stroke();
  ctx.strokeStyle = 'rgba(30,50,24,0.45)'; ctx.lineWidth = 0.8;
  for (let k = 0; k < 6; k++) { ctx.beginPath(); ctx.moveTo(-14 + k * 7, -14); ctx.lineTo(-14 + k * 7, -9); ctx.stroke(); }
  // Arms holding the open Book (his own copy) against his chest.
  inkShape(ctx, [[22, -70], [44, -52], [40, -46], [18, -60]], rnd, '#5a7a46', PAL.ink, 0.4, 2);
  ctx.beginPath(); ctx.ellipse(32, -58, 6, 4, 0.6, 0, Math.PI * 2); ctx.fillStyle = '#8a6a4a'; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.save(); ctx.translate(40, -46); ctx.rotate(-0.25);
  inkShape(ctx, [[-16, -14], [0, -10], [0, 14], [-16, 10]], rnd, '#f6efdc', PAL.ink, 0.2, 1.6);
  inkShape(ctx, [[0, -10], [16, -14], [16, 10], [0, 14]], rnd, '#efe6d0', PAL.ink, 0.2, 1.6);
  ctx.strokeStyle = 'rgba(60,60,90,0.6)'; ctx.lineWidth = 0.8;
  for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-13, -6 + k * 5); ctx.lineTo(-3, -4 + k * 5); ctx.moveTo(3, -4 + k * 5); ctx.lineTo(13, -6 + k * 5); ctx.stroke(); }
  ctx.strokeStyle = '#7a2e22'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(-3, 22); ctx.stroke();
  ctx.restore();
  for (const [px, py] of [[44, -40], [30, -38]]) {
    ctx.fillStyle = FACE; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(px, py, 6, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(40,50,110,0.7)'; ctx.beginPath(); ctx.arc(px + 2, py - 1, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  // Face: a soft brown wedge with a long snout and a shiny black nose.
  const fg = ctx.createRadialGradient(24, -106, 3, 26, -98, 30);
  fg.addColorStop(0, '#f0d2a8'); fg.addColorStop(0.6, FACE); fg.addColorStop(1, FACE_D);
  ctx.beginPath(); ctx.moveTo(-2, -122); ctx.quadraticCurveTo(26, -128, 40, -108); ctx.quadraticCurveTo(54, -100, 60, -96);
  ctx.quadraticCurveTo(50, -84, 30, -84); ctx.quadraticCurveTo(6, -82, -4, -94); ctx.closePath();
  ctx.fillStyle = fg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.strokeStyle = FACE_D; ctx.lineWidth = 1;
  for (const [fx, fy] of [[8, -90], [14, -88], [4, -100], [20, -86]]) { ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + 2, fy + 3); ctx.stroke(); }
  ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.ellipse(60, -96, 4.5, 3.6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.arc(59, -97.5, 1.2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(52, -90); ctx.quadraticCurveTo(44, -86, 38, -89); ctx.stroke();
  ctx.fillStyle = 'rgba(235,120,110,0.4)'; ctx.beginPath(); ctx.ellipse(28, -92, 6, 3.5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.lineWidth = 0.9;
  for (const k of [0, 4]) inkLine(ctx, [[54, -93 + k], [70, -97 + k * 1.6]], rnd, 0.3);
  // A round ear, and a bright kind eye with two highlights under a bushy brow.
  ctx.beginPath(); ctx.arc(8, -116, 6, 0, Math.PI * 2); ctx.fillStyle = FACE_D; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.fillStyle = '#e9a39a'; ctx.beginPath(); ctx.arc(8, -116, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(32, -106, 5.5, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.arc(33.5, -105.5, 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(33.5, -105.5, 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(35, -107.5, 1.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(32, -103.6, 0.7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#f2ead8'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(32, -113, 6, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke();
  // Green celluloid reading visor on a band round his head.
  ctx.beginPath(); ctx.moveTo(10, -124); ctx.quadraticCurveTo(30, -130, 48, -118); ctx.lineTo(56, -112); ctx.quadraticCurveTo(36, -118, 16, -116); ctx.closePath();
  ctx.fillStyle = 'rgba(70,150,110,0.75)'; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.strokeStyle = 'rgba(220,255,230,0.7)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(18, -121); ctx.quadraticCurveTo(32, -125, 46, -117); ctx.stroke();
  // His quill, back behind his ear once Pip has found it.
  if (quill) {
    ctx.save(); ctx.translate(0, -126); ctx.rotate(-0.9);
    const qg = ctx.createLinearGradient(0, 0, 40, 0);
    qg.addColorStop(0, '#f4ecdc'); qg.addColorStop(1, '#b8a68a');
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(18, -8, 42, -2); ctx.quadraticCurveTo(20, 6, 0, 0); ctx.closePath();
    ctx.fillStyle = qg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.strokeStyle = 'rgba(90,70,50,0.6)'; ctx.lineWidth = 0.8;
    for (let k = 1; k < 6; k++) { ctx.beginPath(); ctx.moveTo(k * 7, -1); ctx.lineTo(k * 7 + 4, -5); ctx.moveTo(k * 7, 0); ctx.lineTo(k * 7 + 4, 3); ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore();
}

// Moss, Pip's mum, at (x, y) = feet; s ≈ 1 is 150px tall. She faces left,
// towards the hearth and Pip. A retired courier: silver fur, a white tuft,
// wire spectacles low on her snout, a moss-green shawl pinned with her old
// brass Acorn Post badge, a plum dress and lace-hemmed apron, and a cane for
// stiff paws. warm: false = shawl clutched tight, shivering by a cold hearth;
// true = a steaming mug in her paw and a smile up to her eyes.
export function drawMum(ctx, x, y, s, warm) {
  const rnd = mulberry32(Math.round(x * 11 + y * 3));
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(-s, s);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const FUR = '#c9c0b6', FUR_D = '#9a9086', FUR_L = '#ece6de', PINK = '#e8a9a4';
  const DRESS = '#7a4a6e', DRESS_D = '#4e2c48', DRESS_L = '#a06a92';
  const SHAWL = '#6f8a4a', SHAWL_D = '#4a6230', SHAWL_L = '#93ad66';
  // The cane, behind her on the far side: turned wood with a curved handle.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 6.5;
  ctx.beginPath(); ctx.moveTo(-40, -2); ctx.lineTo(-32, -76); ctx.quadraticCurveTo(-30, -90, -18, -88); ctx.stroke();
  ctx.strokeStyle = '#8a5a32'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-40, -2); ctx.lineTo(-32, -76); ctx.quadraticCurveTo(-30, -90, -18, -88); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,220,170,0.55)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-38.5, -8); ctx.lineTo(-31, -74); ctx.stroke();
  blob(ctx, -40, -2, 4, 2.5, '#3a2a1e', 1.2);
  // Tail: a long pink curl round her feet.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-24, -12); ctx.bezierCurveTo(-56, -2, -70, -16, -62, -36); ctx.stroke();
  ctx.strokeStyle = '#d8968f'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(-24, -12); ctx.bezierCurveTo(-56, -2, -70, -16, -62, -36); ctx.stroke();
  // Feet peeking out under the hem.
  for (const fx of [-6, 18]) {
    blob(ctx, fx, -3, 11, 5, PINK, 2);
    ctx.strokeStyle = '#b06f6a'; ctx.lineWidth = 1;
    for (const t of [-3, 1, 5]) { ctx.beginPath(); ctx.moveTo(fx + 5 + t * 0.6, -5); ctx.lineTo(fx + 8 + t * 0.6, -1); ctx.stroke(); }
  }
  // The plum dress: a long bell, shaded across, with soft folds.
  const dg = ctx.createLinearGradient(-36, 0, 38, 0);
  dg.addColorStop(0, DRESS_D); dg.addColorStop(0.55, DRESS); dg.addColorStop(1, DRESS_L);
  ctx.beginPath();
  ctx.moveTo(-20, -90); ctx.quadraticCurveTo(-34, -50, -38, -6);
  ctx.quadraticCurveTo(0, 2, 38, -6); ctx.quadraticCurveTo(32, -50, 22, -90);
  ctx.closePath(); ctx.fillStyle = dg; ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = DRESS_D; ctx.lineWidth = 1.8;
  for (const [x0, x1] of [[-18, -26], [-8, -12], [-26, -32]]) {
    ctx.beginPath(); ctx.moveTo(x0, -54); ctx.quadraticCurveTo(x0 - 4, -30, x1, -6); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,220,240,0.35)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(30, -60); ctx.quadraticCurveTo(34, -34, 34, -10); ctx.stroke();
  // Little lace scallops round the hem.
  ctx.fillStyle = '#f2e8d6'; ctx.strokeStyle = 'rgba(43,33,34,0.7)'; ctx.lineWidth = 0.9;
  for (let k = -34; k <= 32; k += 7) {
    ctx.beginPath(); ctx.arc(k + 3, -5 + Math.abs(k) * 0.03, 3.4, 0, Math.PI); ctx.fill(); ctx.stroke();
  }
  // The apron: cream, shaped to her front, with a stitched pocket and a lace hem.
  const ag = ctx.createLinearGradient(0, -74, 0, -14);
  ag.addColorStop(0, '#f6efe0'); ag.addColorStop(1, '#ddd0b6');
  ctx.beginPath(); ctx.moveTo(0, -72); ctx.lineTo(26, -72); ctx.quadraticCurveTo(34, -40, 32, -16);
  ctx.quadraticCurveTo(14, -12, -2, -16); ctx.quadraticCurveTo(-4, -44, 0, -72); ctx.closePath();
  ctx.fillStyle = ag; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.strokeStyle = 'rgba(150,130,100,0.7)'; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.moveTo(10, -60); ctx.quadraticCurveTo(12, -40, 9, -20); ctx.stroke();
  ctx.setLineDash([2, 2.5]); ctx.strokeStyle = '#a07a5a';
  ctx.strokeRect(13, -44, 13, 11); ctx.setLineDash([]);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.2; ctx.strokeRect(12, -45, 15, 13);
  ctx.fillStyle = '#c23a2e'; ctx.fillRect(17, -50, 2, 6); // a pencil in the pocket
  ctx.fillStyle = '#f2e8d6'; ctx.strokeStyle = 'rgba(43,33,34,0.6)'; ctx.lineWidth = 0.8;
  for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(1 + k * 7, -15.5, 3, 0, Math.PI); ctx.fill(); ctx.stroke(); }
  // Apron ties at the waist.
  ctx.strokeStyle = '#ddd0b6'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-2, -66); ctx.quadraticCurveTo(-16, -62, -24, -50); ctx.stroke();
  // Ears first, so the head overlaps them: big and round, the far one with an
  // old courier's nick in its rim.
  for (const [ex, ey, r, nick] of [[-14, -128, 17, true], [14, -131, 16, false]]) {
    blob(ctx, ex, ey, r, r, FUR);
    const eg = ctx.createRadialGradient(ex + 2, ey + 2, 1, ex, ey, r * 0.7);
    eg.addColorStop(0, '#f3c4bf'); eg.addColorStop(1, '#d48c87');
    ctx.beginPath(); ctx.arc(ex + 1, ey + 1, r * 0.62, 0, Math.PI * 2); ctx.fillStyle = eg; ctx.fill();
    ctx.strokeStyle = '#a86762'; ctx.lineWidth = 1; ctx.stroke();
    if (nick) {
      ctx.fillStyle = '#3a2418';
      ctx.beginPath(); ctx.moveTo(ex - r + 1, ey - 6); ctx.lineTo(ex - r + 7, ey - 3); ctx.lineTo(ex - r + 1, ey); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.4; ctx.stroke();
    }
  }
  // Head: silvered skull and snout in one shaded silhouette.
  const hg = ctx.createRadialGradient(14, -112, 4, 4, -104, 36);
  hg.addColorStop(0, FUR_L); hg.addColorStop(0.6, FUR); hg.addColorStop(1, FUR_D);
  ctx.beginPath();
  ctx.moveTo(-18, -106);
  ctx.bezierCurveTo(-20, -126, 10, -130, 22, -116);
  ctx.quadraticCurveTo(34, -110, 41, -103);
  ctx.quadraticCurveTo(35, -94, 22, -90);
  ctx.bezierCurveTo(8, -82, -16, -86, -18, -106);
  ctx.closePath(); ctx.fillStyle = hg; ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  // Fur strokes and a soft white tuft on her crown.
  ctx.strokeStyle = FUR_D; ctx.lineWidth = 1;
  for (const [fx, fy] of [[-12, -100], [-8, -94], [-14, -108], [0, -90], [-6, -116]]) {
    ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx - 4, fy + 2); ctx.stroke();
  }
  ctx.fillStyle = '#fbf8f2'; ctx.strokeStyle = 'rgba(120,110,100,0.8)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(-2, -124); ctx.quadraticCurveTo(2, -138, 8, -128); ctx.quadraticCurveTo(12, -138, 14, -124);
  ctx.quadraticCurveTo(6, -120, -2, -124); ctx.closePath(); ctx.fill(); ctx.stroke();
  // Pale muzzle and a warm cheek (rosier once the fire is lit).
  ctx.fillStyle = 'rgba(244,238,228,0.9)';
  ctx.beginPath(); ctx.ellipse(28, -98, 11, 6, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = warm ? 'rgba(232,110,110,0.55)' : 'rgba(200,150,170,0.35)';
  ctx.beginPath(); ctx.ellipse(8, -96, 6.5, 4.2, 0, 0, Math.PI * 2); ctx.fill();
  // Nose with a shine.
  blob(ctx, 40, -103, 4.5, 4, '#6a4646', 1.5);
  ctx.fillStyle = '#ecd0c8'; ctx.beginPath(); ctx.arc(39, -104.5, 1.2, 0, Math.PI * 2); ctx.fill();
  // Eye: kind and a little sleepy, two highlights, a lid, crinkles at the corner.
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.ellipse(18, -108, 5, 5.2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2e2224';
  ctx.beginPath(); ctx.ellipse(19, -107.5, 3.8, 4.3, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(20.4, -109.6, 1.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(17.6, -106, 0.7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = FUR; // a heavy lid over the top of the eye
  ctx.beginPath(); ctx.ellipse(18, -111.5, 6, 3, 0, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.moveTo(12, -111); ctx.quadraticCurveTo(18, -114, 24.5, -110.5); ctx.stroke();
  ctx.lineWidth = 0.9; ctx.strokeStyle = 'rgba(70,50,50,0.8)';
  for (const [a, b] of [[[12, -106], [8, -104]], [[12.5, -108.5], [8, -109.5]], [[18, -102.5], [16, -100.5]]]) {
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
  }
  // A white brow, raised kindly.
  ctx.strokeStyle = '#fbf8f2'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(12, -117); ctx.quadraticCurveTo(18, -121, 25, -117); ctx.stroke();
  // Round wire spectacles low on the snout, catching the light.
  ctx.strokeStyle = '#b08a3a'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(26, -104, 6, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = 'rgba(220,235,255,0.22)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(20, -105); ctx.lineTo(4, -112); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,250,230,0.9)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.arc(26, -104, 4, 1.1 * Math.PI, 1.45 * Math.PI); ctx.stroke();
  // A soft smile: wider once she is warm.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
  ctx.beginPath();
  if (warm) { ctx.moveTo(28, -94); ctx.quadraticCurveTo(33, -88, 39, -94); }
  else { ctx.moveTo(30, -93); ctx.quadraticCurveTo(34, -91, 38, -94); }
  ctx.stroke();
  // Whiskers, silver.
  ctx.strokeStyle = 'rgba(80,70,70,0.9)'; ctx.lineWidth = 0.9;
  inkLine(ctx, [[34, -101], [55, -107]], rnd, 0.4);
  inkLine(ctx, [[35, -99], [57, -99]], rnd, 0.4);
  inkLine(ctx, [[34, -97], [53, -90]], rnd, 0.4);
  // The moss-green shawl: knitted ribs, draped over both shoulders, crossing
  // her front, with a fringe along the lower edge.
  const sg = ctx.createLinearGradient(-30, -96, 30, -60);
  sg.addColorStop(0, SHAWL_D); sg.addColorStop(0.5, SHAWL); sg.addColorStop(1, SHAWL_L);
  ctx.beginPath();
  ctx.moveTo(-26, -94); ctx.quadraticCurveTo(0, -84, 26, -94);
  ctx.quadraticCurveTo(34, -78, 30, -64);
  ctx.quadraticCurveTo(10, -58, -4, -46);
  ctx.quadraticCurveTo(-20, -56, -32, -62);
  ctx.quadraticCurveTo(-34, -80, -26, -94);
  ctx.closePath(); ctx.fillStyle = sg; ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.2; ctx.stroke();
  ctx.strokeStyle = SHAWL_D; ctx.lineWidth = 1;
  for (let k = -24; k <= 24; k += 5) {
    ctx.beginPath(); ctx.moveTo(k, -90 + Math.abs(k) * 0.12); ctx.quadraticCurveTo(k * 0.7, -72, k * 0.3 - 4, -52 + Math.abs(k) * 0.3); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(220,240,180,0.4)'; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(-22, -90); ctx.quadraticCurveTo(0, -82, 22, -90); ctx.stroke();
  ctx.strokeStyle = '#d9c99a'; ctx.lineWidth = 1.3;
  for (let k = 0; k < 9; k++) {
    const t = k / 8;
    const fx = -30 + t * 26, fy = -61 + t * 14;
    ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx - 1, fy + 7); ctx.stroke();
    const gx = -2 + t * 30, gy = -47 - t * 16;
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 1, gy + 7); ctx.stroke();
  }
  // Her old Acorn Post badge pinning the shawl: brass, with a shine.
  ctx.beginPath(); ctx.ellipse(6, -76, 5.5, 6.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#d9a23a'; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#8a5a1a'; ctx.beginPath(); ctx.ellipse(6, -80, 6, 2.5, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#fff4c8'; ctx.beginPath(); ctx.arc(4.5, -76, 1.3, 0, Math.PI * 2); ctx.fill();
  // Arms.
  const sleeve = (pts) => {
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]); ctx.stroke();
    ctx.strokeStyle = DRESS; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.quadraticCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1]); ctx.stroke();
  };
  // Far paw on the cane handle.
  sleeve([[-22, -82], [-28, -84], [-20, -88]]);
  blob(ctx, -19, -88, 5.5, 5, PINK, 1.8);
  if (warm) {
    // A steaming mug of nettle tea, held out in front of her.
    sleeve([[20, -82], [30, -66], [40, -74]]);
    const mg = ctx.createLinearGradient(40, 0, 56, 0);
    mg.addColorStop(0, '#2f5a6c'); mg.addColorStop(1, '#5a8aa0');
    ctx.beginPath(); ctx.moveTo(40, -88); ctx.lineTo(56, -88); ctx.lineTo(55, -70); ctx.lineTo(41, -70); ctx.closePath();
    ctx.fillStyle = mg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = '#e9dcc0'; ctx.fillRect(42, -82, 12, 2.4);
    ctx.beginPath(); ctx.arc(57, -79, 4.5, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    blob(ctx, 42, -75, 5.5, 5, PINK, 1.8);
    ctx.strokeStyle = 'rgba(255,250,240,0.75)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(46, -92); ctx.quadraticCurveTo(42, -100, 47, -106); ctx.quadraticCurveTo(52, -112, 48, -118); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(52, -92); ctx.quadraticCurveTo(56, -100, 52, -108); ctx.stroke();
  } else {
    // Clutching the shawl closed at her chest, with little shivers.
    sleeve([[20, -82], [26, -70], [14, -70]]);
    blob(ctx, 13, -71, 5.5, 5, PINK, 1.8);
    ctx.strokeStyle = 'rgba(200,220,255,0.85)'; ctx.lineWidth = 1.6;
    for (const [sx, sy] of [[44, -120], [48, -112], [-30, -118], [-34, -110]]) {
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 3, sy - 2); ctx.lineTo(sx + 6, sy + 1); ctx.stroke();
    }
  }
  ctx.restore();
}
