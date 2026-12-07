// ROLE: painting the places — one painter per scene (13: market, post office,
// willow, lily pond, Bee Tree, mill, loft, oak door, hill road, nut store,
// frozen falls, hollow, crown), all hand-drawn from the
// scene's data row (sky, ground line) with the shared ink kit. Everything is
// seeded, so the same state always paints the same picture.
import { inkLine, inkShape, mulberry32, wash, glow, paperGrain } from './ink.js';
import { PAL, W, SCENE_H } from './config.js';

// A fixed 0..1 hash for texture details, so texture never draws from the
// scene's seeded rnd() stream and the layout stays put.
function hash(n) { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }

// Market floor: worn flagstones of a path through the moss, wood grain on
// the stall counter, fallen leaves and tiny flowers.
function marketTexture(ctx, scene) {
  const y = scene.groundY;
  ctx.save();
  // Flagstone path in perspective, from the oak door side to Willow Stream.
  for (let row = 0; row < 3; row++) {
    const ry = y + 8 + row * 14, sh = 5 + row * 2;
    for (let c = 0; c < 14; c++) {
      const cx = 380 + c * (52 + row * 6) + (row % 2) * 24 + hash(row * 50 + c) * 8;
      if (cx > 1110) break;
      const sw = 20 + row * 4 + hash(c + row * 9) * 6;
      ctx.beginPath(); ctx.ellipse(cx, ry, sw, sh, 0, 0, Math.PI * 2);
      ctx.fillStyle = row === 0 ? '#8d8a7c' : '#7d7a6c'; ctx.fill();
      ctx.strokeStyle = 'rgba(30,26,20,0.7)'; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = 'rgba(255,250,230,0.22)';
      ctx.beginPath(); ctx.ellipse(cx - sw * 0.25, ry - sh * 0.35, sw * 0.5, sh * 0.35, 0, 0, Math.PI * 2); ctx.fill();
      if (hash(c * 3 + row) > 0.6) {
        ctx.strokeStyle = 'rgba(30,26,20,0.5)'; ctx.lineWidth = 0.9;
        ctx.beginPath(); ctx.moveTo(cx - sw * 0.3, ry - 1); ctx.lineTo(cx + sw * 0.1, ry + sh * 0.5); ctx.stroke();
      }
    }
  }
  // Wood grain and plank seams on Bramble's counter.
  ctx.strokeStyle = 'rgba(60,36,18,0.6)'; ctx.lineWidth = 1;
  for (let g = 0; g < 4; g++) {
    const gy2 = 446 + g * 6;
    ctx.beginPath(); ctx.moveTo(124, gy2);
    for (let gx = 124; gx <= 376; gx += 21) ctx.lineTo(gx, gy2 + Math.sin(gx * 0.08 + g) * 1.6);
    ctx.stroke();
  }
  ctx.lineWidth = 1.6;
  for (const sx of [186, 250, 314]) { ctx.beginPath(); ctx.moveTo(sx, 441); ctx.lineTo(sx, 469); ctx.stroke(); }
  ctx.fillStyle = 'rgba(60,36,18,0.7)';
  for (const [kx, ky] of [[156, 455], [282, 450], [348, 461]]) { ctx.beginPath(); ctx.ellipse(kx, ky, 4, 2, 0, 0, Math.PI * 2); ctx.fill(); }
  // Fallen autumn leaves and tiny white star-flowers along the moss.
  for (let i = 0; i < 22; i++) {
    const lx = 20 + hash(i * 7.3) * (W - 40), ly = y + 6 + hash(i * 3.1) * 36;
    if (lx > 1100 && ly < y + 20) continue;
    const a = hash(i * 9.9) * Math.PI;
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(a);
    ctx.beginPath(); ctx.moveTo(-6, 0); ctx.quadraticCurveTo(0, -5, 6, 0); ctx.quadraticCurveTo(0, 5, -6, 0);
    ctx.fillStyle = ['#c9622a', '#d99a2b', '#a8432a'][i % 3]; ctx.fill();
    ctx.strokeStyle = 'rgba(40,20,10,0.7)'; ctx.lineWidth = 0.8; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5, 0); ctx.stroke();
    ctx.restore();
  }
  for (let i = 0; i < 16; i++) {
    const fx = 30 + hash(i * 5.7 + 2) * (W - 60), fy = y + 10 + hash(i * 2.3 + 1) * 34;
    ctx.fillStyle = '#f6f1e0';
    for (let p = 0; p < 5; p++) {
      const pa = p * 1.2566;
      ctx.beginPath(); ctx.arc(fx + Math.cos(pa) * 2.6, fy + Math.sin(pa) * 2.6, 1.8, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#e8b83a'; ctx.beginPath(); ctx.arc(fx, fy, 1.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
function sky(ctx, scene, rnd) {
  const s = scene.sky;
  const g = ctx.createLinearGradient(0, 0, 0, scene.groundY);
  g.addColorStop(0, s.top);
  g.addColorStop(0.6, s.mid);
  g.addColorStop(1, s.low);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, scene.groundY + 10);
  // Stars, then a big storybook moon.
  ctx.fillStyle = '#fff6dc';
  for (let i = 0; i < 46; i++) {
    const x = rnd() * W, y = rnd() * scene.groundY * 0.45;
    ctx.globalAlpha = 0.4 + rnd() * 0.6;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
  glow(ctx, s.moonX, s.moonY, 120, '#fff1c8', 0.45);
  ctx.fillStyle = '#fbf0cf';
  ctx.beginPath(); ctx.arc(s.moonX, s.moonY, 44, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(s.moonX, s.moonY, 44, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#eadcb0';
  ctx.beginPath(); ctx.arc(s.moonX - 12, s.moonY - 8, 8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(s.moonX + 14, s.moonY + 12, 6, 0, Math.PI * 2); ctx.fill();
}

// Far-off tree trunks: tall dark columns that make Pip feel mouse-sized.
function farTrunks(ctx, scene, rnd) {
  for (let i = 0; i < 6; i++) {
    const x = 40 + i * 230 + rnd() * 60;
    const w = 70 + rnd() * 60;
    ctx.globalAlpha = 0.55;
    inkShape(ctx, [[x, 0], [x + w, 0], [x + w + 18, scene.groundY], [x - 18, scene.groundY]], rnd, '#3a2c3e', '#2b2132', 2, 1.5);
    // Bark: long furrows down each trunk and a moonlit edge on one side.
    ctx.strokeStyle = 'rgba(20,14,28,0.55)'; ctx.lineWidth = 1.5;
    for (let b = 1; b < 5; b++) {
      const bx = x + (w * b) / 5;
      ctx.beginPath(); ctx.moveTo(bx, 0);
      ctx.bezierCurveTo(bx + 6, scene.groundY * 0.3, bx - 6, scene.groundY * 0.65, bx + (b - 2.5) * 6, scene.groundY);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(190,170,220,0.35)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x + 3, 0); ctx.lineTo(x - 14, scene.groundY); ctx.stroke();
    // Bark plates, knots and moss patches (hash-placed, no rnd(), so nothing shifts).
    const gy = scene.groundY;
    ctx.strokeStyle = 'rgba(20,14,28,0.5)'; ctx.lineWidth = 1.2;
    for (let k = 0; k < 14; k++) {
      const ty = (hash(i * 31 + k) * 0.92) * gy;
      const tw = x + (w + 18 * (ty / gy) * 2) * (0.15 + hash(i * 17 + k) * 0.7) - 18 * (ty / gy);
      ctx.beginPath(); ctx.moveTo(tw - 8, ty); ctx.quadraticCurveTo(tw, ty - 3, tw + 9, ty + 1); ctx.stroke();
    }
    for (let k = 0; k < 2; k++) {
      const ky = gy * (0.3 + hash(i * 7 + k) * 0.45), kx = x + w * (0.3 + hash(i * 13 + k) * 0.4);
      ctx.fillStyle = 'rgba(22,14,30,0.55)';
      ctx.beginPath(); ctx.ellipse(kx, ky, 7, 11, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(190,170,220,0.3)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(kx, ky, 10, 15, 0, 0.9 * Math.PI, 1.6 * Math.PI); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(90,130,70,0.45)';
    for (let k = 0; k < 5; k++) {
      const my = gy - 20 - hash(i * 41 + k) * 90, mx = x - 10 + hash(i * 43 + k) * (w * 0.5);
      ctx.beginPath(); ctx.ellipse(mx, my, 10 + hash(k + i) * 10, 5, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  // Fern fronds along the back of the floor.
  ctx.strokeStyle = '#3c5530'; ctx.lineWidth = 3;
  for (let i = 0; i < 16; i++) {
    const x = rnd() * W, y = scene.groundY + 6;
    const h = 60 + rnd() * 70, lean = (rnd() - 0.5) * 60;
    inkLine(ctx, [[x, y], [x + lean * 0.5, y - h * 0.6], [x + lean, y - h]], rnd, 1.5);
    for (let k = 1; k < 6; k++) {
      const t = k / 6;
      const px = x + lean * t, py = y - h * t;
      inkLine(ctx, [[px, py], [px - 16 * (1 - t) - 6, py - 8]], rnd, 0.6);
      inkLine(ctx, [[px, py], [px + 16 * (1 - t) + 6, py - 8]], rnd, 0.6);
    }
  }
}

function moss(ctx, scene, rnd) {
  const y = scene.groundY;
  ctx.fillStyle = PAL.moss;
  ctx.beginPath();
  ctx.moveTo(0, y);
  for (let x = 0; x <= W; x += 64) ctx.lineTo(x, y + (rnd() - 0.5) * 12);
  ctx.lineTo(W, SCENE_H); ctx.lineTo(0, SCENE_H); ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  wash(ctx, 0, y, W, SCENE_H - y, PAL.mossDark, rnd, 14, 0.35);
  wash(ctx, 0, y, W, 60, PAL.mossLight, rnd, 10, 0.3);
  // Clover leaves and pebbles scattered over the moss.
  for (let i = 0; i < 26; i++) {
    const cx = rnd() * W, cy = y + 20 + rnd() * (SCENE_H - y - 24);
    if (rnd() < 0.5) {
      ctx.fillStyle = PAL.mossLight;
      for (let k = 0; k < 3; k++) {
        const a = k * 2.1;
        ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 6, cy + Math.sin(a) * 4, 5, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      ctx.fillStyle = '#9a8f80';
      ctx.beginPath(); ctx.ellipse(cx, cy, 7 + rnd() * 6, 4 + rnd() * 3, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5; ctx.stroke();
    }
  }
  // Depth on the moss: lighter where it meets the far row, darker towards us,
  // and grass tufts along the edge (fixed spacing, no rnd(), so nothing shifts).
  const dg = ctx.createLinearGradient(0, y, 0, SCENE_H);
  dg.addColorStop(0, 'rgba(230,240,190,0.16)');
  dg.addColorStop(0.5, 'rgba(0,0,0,0)');
  dg.addColorStop(1, 'rgba(20,24,16,0.30)');
  ctx.fillStyle = dg;
  ctx.fillRect(0, y - 6, W, SCENE_H - y + 6);
  ctx.save();
  ctx.strokeStyle = '#4f6e3a'; ctx.lineWidth = 2; ctx.lineCap = 'round';
  for (let gx = 12; gx < W; gx += 37) {
    const gy = y + 4 + Math.sin(gx * 0.07) * 4;
    const hh = 10 + (Math.sin(gx * 1.3) + 1) * 6;
    for (const d of [-5, 0, 5]) {
      ctx.beginPath(); ctx.moveTo(gx + d, gy); ctx.quadraticCurveTo(gx + d * 1.6, gy - hh * 0.6, gx + d * 2.4, gy - hh); ctx.stroke();
    }
  }
  ctx.restore();
}

// A toadstool: stem + spotted cap. `house` adds a round glowing window + door.
// A small shop sign hanging from two strings, its top edge at (x, y).
function hangSign(ctx, x, y, text, fill, rnd) {
  ctx.save();
  ctx.font = 'bold 12px Georgia, serif';
  const w = ctx.measureText(text).width + 16;
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
  inkLine(ctx, [[x + 6, y - 14], [x + 6, y]], rnd, 0.1);
  inkLine(ctx, [[x + w - 6, y - 14], [x + w - 6, y]], rnd, 0.1);
  inkShape(ctx, [[x, y], [x + w, y], [x + w, y + 20], [x, y + 20]], rnd, fill, PAL.ink, 0.4, 1.8);
  ctx.fillStyle = PAL.ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + 11);
  ctx.restore();
}

// A snail whose shell is a little lantern, head to the right, foot at (x, y).
export function drawSnail(ctx, x, y) { snail(ctx, x, y, mulberry32(Math.round(x + y))); }
function snail(ctx, x, y, rnd) {
  ctx.save();
  glow(ctx, x, y - 12, 26, PAL.glowWarm, 0.6);
  inkShape(ctx, [[x - 18, y], [x + 22, y], [x + 26, y - 6], [x - 14, y - 4]], rnd, '#b8a48a', PAL.ink, 0.4, 1.6);
  ctx.fillStyle = '#f2c84b'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(x, y - 13, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y - 13, 6, 0, Math.PI * 1.5); ctx.stroke();
  inkLine(ctx, [[x + 22, y - 5], [x + 26, y - 18]], rnd, 0.2);
  inkLine(ctx, [[x + 24, y - 5], [x + 32, y - 16]], rnd, 0.2);
  ctx.fillStyle = PAL.ink;
  ctx.beginPath(); ctx.arc(x + 26, y - 18, 2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 32, y - 16, 2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function toadstool(ctx, x, baseY, h, capW, rnd, opts = {}) {
  const capY = baseY - h;
  inkShape(ctx, [[x - capW * 0.16, baseY], [x + capW * 0.16, baseY], [x + capW * 0.12, capY + 10], [x - capW * 0.12, capY + 10]], rnd, PAL.stem, PAL.ink, 1.5, 2.5);
  // The stem is round: light on the left, shadow on the right, darker under the cap.
  {
    const sg = ctx.createLinearGradient(x - capW * 0.16, 0, x + capW * 0.16, 0);
    sg.addColorStop(0, 'rgba(255,248,230,0.25)');
    sg.addColorStop(0.45, 'rgba(255,248,230,0)');
    sg.addColorStop(1, 'rgba(60,36,40,0.32)');
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x - capW * 0.16, baseY); ctx.lineTo(x + capW * 0.16, baseY); ctx.lineTo(x + capW * 0.12, capY + 10); ctx.lineTo(x - capW * 0.12, capY + 10); ctx.closePath();
    ctx.clip();
    ctx.fillStyle = sg; ctx.fillRect(x - capW * 0.17, capY, capW * 0.34, h + 4);
    const ug = ctx.createLinearGradient(0, capY + 10, 0, capY + 10 + h * 0.3);
    ug.addColorStop(0, 'rgba(50,28,36,0.4)');
    ug.addColorStop(1, 'rgba(50,28,36,0)');
    ctx.fillStyle = ug; ctx.fillRect(x - capW * 0.17, capY + 10, capW * 0.34, h * 0.3);
    ctx.restore();
  }
  if (opts.house) {
    const ww = capW * 0.09;
    glow(ctx, x, capY + h * 0.4, ww * 3, PAL.glowWarm, 0.5);
    ctx.fillStyle = PAL.glowWarm;
    ctx.beginPath(); ctx.arc(x, capY + h * 0.4, ww, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
    inkLine(ctx, [[x - ww, capY + h * 0.4], [x + ww, capY + h * 0.4]], rnd, 0.3);
    inkShape(ctx, [[x - ww, baseY], [x + ww, baseY], [x + ww, baseY - ww * 2.4], [x - ww, baseY - ww * 2.4]], rnd, '#7a4f33', PAL.ink, 0.8, 2);
  }
  // Cap: a wide dome with a scalloped underside.
  ctx.beginPath();
  ctx.moveTo(x - capW / 2, capY + 12);
  ctx.quadraticCurveTo(x - capW * 0.45, capY - capW * 0.42, x, capY - capW * 0.44);
  ctx.quadraticCurveTo(x + capW * 0.45, capY - capW * 0.42, x + capW / 2, capY + 12);
  ctx.quadraticCurveTo(x, capY + 2, x - capW / 2, capY + 12);
  ctx.closePath();
  ctx.fillStyle = opts.cap || PAL.capRed; ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.stroke();
  // Shade on the cap's lower half, a soft dome highlight up top-left, and a
  // dark rim where the cap curls under (no rnd() here, so layouts stay put).
  ctx.save(); ctx.clip();
  ctx.fillStyle = opts.capDark || PAL.capDark; ctx.globalAlpha = 0.5;
  ctx.fillRect(x - capW / 2, capY - capW * 0.08, capW, capW * 0.2);
  ctx.globalAlpha = 1;
  const hi = ctx.createRadialGradient(x - capW * 0.16, capY - capW * 0.3, 2, x - capW * 0.16, capY - capW * 0.3, capW * 0.42);
  hi.addColorStop(0, 'rgba(255,240,215,0.42)');
  hi.addColorStop(1, 'rgba(255,240,215,0)');
  ctx.fillStyle = hi;
  ctx.fillRect(x - capW / 2, capY - capW * 0.5, capW, capW * 0.6);
  const rim = ctx.createLinearGradient(x - capW / 2, 0, x + capW / 2, 0);
  rim.addColorStop(0, 'rgba(30,14,30,0)');
  rim.addColorStop(0.7, 'rgba(30,14,30,0.08)');
  rim.addColorStop(1, 'rgba(30,14,30,0.34)');
  ctx.fillStyle = rim;
  ctx.fillRect(x - capW / 2, capY - capW * 0.5, capW, capW * 0.6);
  ctx.restore();
  // Gills: fine ink lines fanning under the cap's edge.
  ctx.save();
  ctx.strokeStyle = 'rgba(43,33,34,0.35)'; ctx.lineWidth = 1.2;
  for (let g = -6; g <= 6; g++) {
    const gx = x + g * capW * 0.07;
    ctx.beginPath(); ctx.moveTo(gx, capY + 6 + Math.abs(g) * 0.6); ctx.lineTo(x + g * capW * 0.045, capY + 13); ctx.stroke();
  }
  ctx.restore();
  // White spots.
  ctx.fillStyle = '#fbf3e0';
  for (let i = 0; i < 6; i++) {
    const sx = x + (rnd() - 0.5) * capW * 0.7;
    const sy = capY - capW * (0.08 + rnd() * 0.26);
    ctx.beginPath(); ctx.ellipse(sx, sy, capW * 0.04 + rnd() * 4, capW * 0.03 + rnd() * 3, 0, 0, Math.PI * 2); ctx.fill();
  }
}

// Leaf bunting strung between two points: a sagging string of autumn leaves.
function bunting(ctx, x0, y0, x1, y1, rnd) {
  const sag = 40;
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); ctx.stroke();
  const cols = ['#d9822b', '#c8463a', '#e3b341', '#8aa24e'];
  for (let i = 1; i < 12; i++) {
    const t = i / 12;
    const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ((x0 + x1) / 2) + t * t * x1;
    const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * ((y0 + y1) / 2 + sag * 2) + t * t * y1;
    inkShape(ctx, [[x - 6, y], [x + 6, y], [x, y + 18]], rnd, cols[i % 4], PAL.ink, 0.6, 1.5);
  }
}

// Fireflies: small warm dots with a halo, seeded positions.
function fireflies(ctx, rnd, n, area) {
  for (let i = 0; i < n; i++) {
    const x = area.x + rnd() * area.w, y = area.y + rnd() * area.h;
    glow(ctx, x, y, 14, PAL.glowWarm, 0.6);
    ctx.fillStyle = PAL.glowHot;
    ctx.beginPath(); ctx.arc(x, y, 2.5, 0, Math.PI * 2); ctx.fill();
  }
}

// The first flakes of snow: a hint of the midnight deadline.
function earlyFlakes(ctx, rnd, n) {
  ctx.fillStyle = PAL.snow;
  for (let i = 0; i < n; i++) {
    ctx.globalAlpha = 0.55 + rnd() * 0.4;
    ctx.beginPath(); ctx.arc(rnd() * W, rnd() * SCENE_H * 0.8, 2 + rnd() * 2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function glowcaps(ctx, x, y, rnd) {
  for (let i = 0; i < 6; i++) {
    const gx = x - 50 + i * 20 + (rnd() - 0.5) * 8;
    const h = 22 + rnd() * 30;
    glow(ctx, gx, y - h, 26, '#9be7d8', 0.5);
    inkLine(ctx, [[gx, y], [gx + 2, y - h]], rnd, 0.4);
    ctx.fillStyle = '#b8f3e6';
    ctx.beginPath(); ctx.ellipse(gx + 2, y - h, 9, 6, 0, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.8; ctx.stroke();
  }
}

function nutCart(ctx, rnd) {
  // Cart body, sacks of hazelnuts, a brass scale and the drawer.
  inkShape(ctx, [[340, 410], [540, 410], [532, 480], [348, 480]], rnd, '#8c6748', PAL.ink, 1.5, 3);
  ctx.strokeStyle = PAL.barkDark; ctx.lineWidth = 2;
  for (const y of [430, 452]) inkLine(ctx, [[350, y], [460, y]], rnd, 0.8);
  inkShape(ctx, [[466, 424], [538, 424], [538, 484], [466, 484]], rnd, '#6a4b35', PAL.ink, 1, 2.5);
  ctx.fillStyle = '#c9a24a';
  ctx.beginPath(); ctx.arc(502, 454, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  for (const [sx, c] of [[370, '#c7a77a'], [420, '#b8976b']]) {
    inkShape(ctx, [[sx - 26, 410], [sx + 26, 410], [sx + 20, 370], [sx - 20, 370]], rnd, c, PAL.ink, 1.5, 2.5);
    ctx.fillStyle = '#7a4f2a';
    for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(sx - 12 + k * 8, 368, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
  }
  inkLine(ctx, [[500, 410], [500, 372]], rnd, 0.6);
  inkLine(ctx, [[478, 372], [522, 372]], rnd, 0.6);
  ctx.fillStyle = '#c9a24a';
  ctx.beginPath(); ctx.arc(480, 384, 9, 0, Math.PI); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(520, 384, 9, 0, Math.PI); ctx.fill(); ctx.stroke();
  // Button wheels.
  for (const wx of [380, 500]) {
    ctx.fillStyle = '#5a6f8a';
    ctx.beginPath(); ctx.arc(wx, 486, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = PAL.ink;
    for (const [dx, dy] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) { ctx.beginPath(); ctx.arc(wx + dx, 486 + dy, 2, 0, Math.PI * 2); ctx.fill(); }
  }
}

function puddle(ctx, rnd, hasPin) {
  ctx.fillStyle = PAL.puddle;
  ctx.beginPath(); ctx.ellipse(880, 474, 104, 28, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  // Moon reflection.
  ctx.fillStyle = '#e9e3c4'; ctx.globalAlpha = 0.7;
  ctx.beginPath(); ctx.ellipse(830, 470, 18, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = '#c4d8e4'; ctx.lineWidth = 1.5;
  inkLine(ctx, [[860, 466], [900, 466]], rnd, 0.5);
  inkLine(ctx, [[900, 482], [950, 482]], rnd, 0.5);
  // Wet magpie footprints from the puddle up to the signpost.
  ctx.strokeStyle = 'rgba(43,33,34,0.55)'; ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const fx = 958 + i * 12, fy = 486 - i * 5;
    for (const a of [-0.5, 0, 0.5]) {
      ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + Math.sin(a) * 7, fy - Math.cos(a) * 7); ctx.stroke();
    }
  }
  void hasPin;
}

function signpost(ctx, rnd) {
  inkShape(ctx, [[1004, 470], [1018, 470], [1016, 300], [1006, 300]], rnd, PAL.barkLight, PAL.ink, 1, 2.5);
  inkShape(ctx, [[960, 318], [1080, 318], [1092, 334], [1080, 350], [960, 350]], rnd, '#d8c29a', PAL.ink, 1, 2.5);
  ctx.fillStyle = PAL.ink; ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('OLD OAK →', 1022, 335);
}

function paintMarket(ctx, scene, state, rnd) {
  sky(ctx, scene, rnd);
  farTrunks(ctx, scene, rnd);
  // Back row of toadstool houses with lit windows.
  toadstool(ctx, 560, scene.groundY + 4, 150, 170, rnd, { house: true, cap: '#b45a8a', capDark: '#7e3a62' });
  toadstool(ctx, 760, scene.groundY + 4, 190, 210, rnd, { house: true, cap: '#d9822b', capDark: '#a35a1a' });
  toadstool(ctx, 1170, scene.groundY + 4, 160, 180, rnd, { house: true });
  moss(ctx, scene, rnd);
  // Bramble's stall: a huge toadstool roof over the counter.
  toadstool(ctx, 250, scene.groundY + 30, 250, 330, rnd);
  inkShape(ctx, [[120, 470], [380, 470], [380, 440], [120, 440]], rnd, '#8c6748', PAL.ink, 1, 2.5);
  ctx.fillStyle = PAL.paper;
  inkShape(ctx, [[150, 250], [350, 250], [350, 282], [150, 282]], rnd, '#f1e2bd', PAL.ink, 1, 2.5);
  ctx.fillStyle = PAL.ink; ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('BRAMBLE · HAZEL OIL', 250, 267);
  marketTexture(ctx, scene);
  bunting(ctx, 380, 200, 680, 250, rnd);
  bunting(ctx, 680, 250, 1080, 190, rnd);
  // Shop signs on the two back toadstools, so the market reads as a market.
  hangSign(ctx, 618, 322, 'BAKERY', '#f3e6c6', rnd);
  hangSign(ctx, 826, 304, 'TEA ROOM', '#f3e6c6', rnd);
  // A loaf in the bakery window, steam over the tea room door.
  ctx.fillStyle = '#c98a3e'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(560, 404, 14, 7, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
  // Queen Clover's honey pot in the bakery window once Mrs Crumb has it for the feast.
  if (state.flags.feastHoney) {
    inkShape(ctx, [[578, 406], [598, 406], [600, 386], [576, 386]], rnd, '#e3a52a', PAL.ink, 0.3, 1.6);
    inkShape(ctx, [[574, 386], [602, 386], [600, 380], [576, 380]], rnd, '#f3e6c6', PAL.ink, 0.2, 1.4);
  }
  ctx.strokeStyle = 'rgba(255,248,230,0.7)'; ctx.lineWidth = 2.5;
  for (const sx of [742, 760, 778]) inkLine(ctx, [[sx, 300], [sx - 5, 288], [sx + 3, 276], [sx - 2, 264]], rnd, 0.6);
  // A snail with a glowing lantern shell, sliding along the tea room cap.
  snail(ctx, 700, 238, rnd);
  nutCart(ctx, rnd);
  glowcaps(ctx, 700, 470, rnd);
  puddle(ctx, rnd, state.flags.hasPin);
  signpost(ctx, rnd);
  fireflies(ctx, rnd, 16, { x: 80, y: 120, w: 1120, h: 300 });
  earlyFlakes(ctx, rnd, 30);
}

// The Willow Stream: a weeping willow, Newt's mill and its wheel, the stream
// running across the frame with stepping stones and a walnut-shell boat.
function paintWillow(ctx, scene, state, rnd) {
  sky(ctx, scene, rnd);
  farTrunks(ctx, scene, rnd);
  moss(ctx, scene, rnd);
  // The stream: a band of dusk-blue water across the lower frame.
  const sy0 = 505, sy1 = 590;
  const g = ctx.createLinearGradient(0, sy0, 0, sy1);
  g.addColorStop(0, '#4f6f92'); g.addColorStop(1, '#2f4a6a');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(0, sy0);
  for (let x = 0; x <= W; x += 80) ctx.lineTo(x, sy0 + (rnd() - 0.5) * 10);
  ctx.lineTo(W, sy1);
  for (let x = W; x >= 0; x -= 80) ctx.lineTo(x, sy1 + (rnd() - 0.5) * 10);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  // Ripples, the moon's reflection, and frost lacing the far edge.
  ctx.strokeStyle = 'rgba(220,235,250,0.55)'; ctx.lineWidth = 2;
  for (let i = 0; i < 16; i++) {
    const rx = rnd() * W, ry = sy0 + 14 + rnd() * (sy1 - sy0 - 24);
    inkLine(ctx, [[rx, ry], [rx + 24 + rnd() * 30, ry]], rnd, 0.8);
  }
  ctx.fillStyle = 'rgba(251,240,207,0.35)';
  ctx.beginPath(); ctx.ellipse(640, 548, 60, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(247,246,240,0.8)';
  for (let x = 0; x < W; x += 18) {
    ctx.beginPath(); ctx.arc(x + rnd() * 8, sy1 - 2, 3 + rnd() * 3, 0, Math.PI * 2); ctx.fill();
  }
  // Stepping stones and the walnut-shell boat on its reed.
  for (const [x, y, rx] of [[100, 556, 30], [170, 548, 26], [240, 558, 28]]) {
    ctx.fillStyle = '#8a8478';
    ctx.beginPath(); ctx.ellipse(x, y, rx, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = 'rgba(247,246,240,0.85)';
    ctx.beginPath(); ctx.ellipse(x - 6, y - 5, rx * 0.5, 3, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  inkLine(ctx, [[420, 470], [424, 520], [408, 540]], rnd, 0.4);
  ctx.fillStyle = '#7a4e2c';
  ctx.beginPath(); ctx.ellipse(360, 546, 56, 18, 0, 0, Math.PI); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = '#4a3324'; ctx.lineWidth = 1.5;
  for (const dx of [-30, -10, 10, 30]) inkLine(ctx, [[360 + dx, 548], [360 + dx * 0.8, 562]], rnd, 0.3);
  inkLine(ctx, [[330, 538], [390, 538]], rnd, 0.4);
  // The weeping willow: a trunk at the left and strands curtaining the top.
  inkShape(ctx, [[60, 0], [190, 0], [210, 470], [40, 470]], rnd, PAL.bark, PAL.ink, 3, 3);
  ctx.strokeStyle = PAL.barkDark; ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) inkLine(ctx, [[80 + i * 24, 20 + i * 30], [90 + i * 22, 440]], rnd, 3);
  for (let i = 0; i < 26; i++) {
    const x0 = 120 + i * 18, len = 160 + rnd() * 180;
    ctx.strokeStyle = i % 2 ? '#7f9c4c' : '#9cb85a'; ctx.lineWidth = 2;
    inkLine(ctx, [[x0, 0], [x0 + 20, len * 0.5], [x0 + 10 + rnd() * 20, len]], rnd, 3);
    ctx.fillStyle = i % 2 ? '#7f9c4c' : '#a9c466';
    for (let k = 1; k < 6; k++) {
      ctx.beginPath(); ctx.ellipse(x0 + 14 + rnd() * 10, (len / 6) * k, 3, 8, 0.3, 0, Math.PI * 2); ctx.fill();
    }
  }
  // The snowdrops on the bank (thinner once Pip has picked one).
  willowExtras(ctx, rnd);
  const n = state.flags.hasSnowdrop || state.flags.snowdropGiven ? 4 : 5;
  for (let i = 0; i < n; i++) {
    const fx = 405 + i * 15, fy = 482;
    ctx.strokeStyle = '#4a7a3a'; ctx.lineWidth = 2.5;
    inkLine(ctx, [[fx, fy], [fx + 1, fy - 34], [fx + 8, fy - 40]], rnd, 0.4);
    ctx.fillStyle = '#fbfaf4'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(fx + 9, fy - 32, 5, 10, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  glow(ctx, 440, 456, 40, '#ffffff', 0.25);
  // Newt's mill: a stump house with a lit window and a turning wheel.
  ctx.save(); ctx.translate(40, 0);
  inkShape(ctx, [[840, 470], [1070, 470], [1060, 250], [850, 250]], rnd, PAL.barkLight, PAL.ink, 2, 3);
  inkShape(ctx, [[820, 260], [955, 170], [1090, 260]], rnd, '#a8463a', PAL.ink, 2, 3);
  ctx.strokeStyle = PAL.barkDark; ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) inkLine(ctx, [[860 + i * 36, 270], [858 + i * 36, 460]], rnd, 2);
  glow(ctx, 945, 325, 70, PAL.glowWarm, 0.6);
  inkShape(ctx, [[910, 295], [980, 295], [980, 355], [910, 355]], rnd, '#ffd77a', PAL.ink, 1, 2.5);
  inkLine(ctx, [[945, 295], [945, 355]], rnd, 0.3);
  inkLine(ctx, [[910, 325], [980, 325]], rnd, 0.3);
  inkShape(ctx, [[1010, 470], [1050, 470], [1050, 400], [1010, 400]], rnd, '#5a3a28', PAL.ink, 1, 2.5);
  // Chimney with smoke.
  inkShape(ctx, [[1010, 210], [1036, 210], [1036, 170], [1010, 170]], rnd, '#8a8478', PAL.ink, 1, 2);
  ctx.fillStyle = 'rgba(240,235,225,0.4)';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.arc(1024 + i * 10, 150 - i * 24, 12 + i * 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  // The wheel: rim, spokes and paddles, dipping into the stream.
  const wx = 800, wy = 400, wr = 76;
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(wx, wy, wr, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#8c6748'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.arc(wx, wy, wr, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + 0.2;
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
    inkLine(ctx, [[wx, wy], [wx + Math.cos(a) * wr, wy + Math.sin(a) * wr]], rnd, 0.3);
    const px = wx + Math.cos(a) * (wr + 10), py = wy + Math.sin(a) * (wr + 10);
    ctx.save(); ctx.translate(px, py); ctx.rotate(a);
    inkShape(ctx, [[-12, -9], [12, -9], [12, 9], [-12, 9]], rnd, '#a8743f', PAL.ink, 0.5, 2);
    ctx.fillStyle = 'rgba(247,246,240,0.85)'; ctx.fillRect(-12, -9, 24, 4);
    ctx.restore();
  }
  ctx.fillStyle = '#4a3324';
  ctx.beginPath(); ctx.arc(wx, wy, 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  // Flour sacks by the mill door, each stencilled with a burrow name.
  for (const [x, y, c] of [[1030, 470, '#efe2c4'], [1068, 470, '#e6d6b0'], [1050, 436, '#f4ead4']]) {
    inkShape(ctx, [[x - 20, y], [x + 20, y], [x + 16, y - 34], [x - 16, y - 34]], rnd, c, PAL.ink, 1, 2);
    inkLine(ctx, [[x - 6, y - 34], [x, y - 42], [x + 6, y - 34]], rnd, 0.3);
  }
  fireflies(ctx, rnd, 12, { x: 240, y: 90, w: 900, h: 280 });
  earlyFlakes(ctx, rnd, 34);
}

// The Old Oak: a trunk that fills the frame, roots, a round green door.
function paintOakDoor(ctx, scene, state, rnd) {
  sky(ctx, scene, rnd);
  farTrunks(ctx, scene, rnd);
  moss(ctx, scene, rnd);
  // The trunk, widening into roots at the bottom.
  inkShape(ctx, [[400, 0], [890, 0], [900, 380], [1010, 520], [280, 520], [390, 380]], rnd, PAL.bark, PAL.ink, 3, 3);
  ctx.strokeStyle = PAL.barkDark; ctx.lineWidth = 3;
  for (let i = 0; i < 12; i++) {
    const x = 420 + rnd() * 450;
    inkLine(ctx, [[x, rnd() * 80], [x + (rnd() - 0.5) * 30, 140 + rnd() * 200]], rnd, 3);
  }
  wash(ctx, 400, 0, 490, 500, PAL.barkLight, rnd, 10, 0.25);
  // Roots curling into the moss.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3;
  for (const [x0, x1] of [[300, 200], [990, 1110], [420, 360], [860, 930]]) {
    inkShape(ctx, [[x0, 500], [x1, 540], [x1 + 20, 548], [x0 + 40, 506]], rnd, PAL.barkDark, PAL.ink, 2, 2.5);
  }
  // Ivy climbing the trunk.
  ctx.fillStyle = PAL.mossLight;
  for (let i = 0; i < 14; i++) {
    const y = 40 + i * 30, x = 430 + Math.sin(i) * 24;
    ctx.beginPath(); ctx.ellipse(x, y, 10, 6, i, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5; ctx.stroke();
  }
  // Round green door (or open dark doorway with warm light).
  if (state.flags.doorOpen) {
    glow(ctx, 645, 380, 140, PAL.glowWarm, 0.6);
    inkShape(ctx, [[580, 480], [710, 480], [710, 320], [645, 250], [580, 320]], rnd, '#ffd98a', PAL.ink, 1.5, 3);
    inkShape(ctx, [[520, 480], [580, 480], [580, 320], [540, 300]], rnd, '#4f7a4a', PAL.ink, 1, 2.5);
  } else {
    inkShape(ctx, [[580, 480], [710, 480], [710, 320], [645, 250], [580, 320]], rnd, '#4f7a4a', PAL.ink, 1.5, 3);
    ctx.strokeStyle = '#3b5c37'; ctx.lineWidth = 2;
    for (const x of [612, 645, 678]) inkLine(ctx, [[x, 300], [x, 476]], rnd, 0.6);
    ctx.fillStyle = '#c9a24a';
    ctx.beginPath(); ctx.arc(690, 400, 8, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.stroke();
  }
  // Round window above the door.
  glow(ctx, 645, 190, 60, PAL.glowWarm, 0.4);
  ctx.fillStyle = state.flags.boxPlaying ? PAL.glowWarm : '#6a5a7a';
  ctx.beginPath(); ctx.arc(645, 190, 30, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.stroke();
  inkLine(ctx, [[615, 190], [675, 190]], rnd, 0.4);
  inkLine(ctx, [[645, 160], [645, 220]], rnd, 0.4);
  // Three toadstool steps.
  for (let i = 0; i < 3; i++) toadstool(ctx, 570 + i * 75, 508, 26 + i * 6, 70, rnd, { cap: i === 2 ? '#d9822b' : PAL.capRed });
  // A branch with the acorn bell.
  inkShape(ctx, [[880, 150], [1280, 110], [1280, 130], [890, 172]], rnd, PAL.bark, PAL.ink, 2, 2.5);
  ctx.strokeStyle = '#8aa24e'; ctx.lineWidth = 2.5;
  inkLine(ctx, [[895, 160], [895, 270]], rnd, 1);
  inkShape(ctx, [[872, 270], [918, 270], [924, 320], [866, 320]], rnd, '#a8743f', PAL.ink, 1, 2.5);
  inkShape(ctx, [[866, 270], [924, 270], [916, 254], [874, 254]], rnd, '#6a4b35', PAL.ink, 1, 2.5);
  ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(895, 328, 6, 0, Math.PI * 2); ctx.fill();
  // Mrs Beetle's burrow: a grassy mound with a round door, a lit window, a
  // pebble chimney and a washing line of tiny socks.
  ctx.fillStyle = PAL.mossDark;
  ctx.beginPath(); ctx.ellipse(1070, 500, 130, 110, 0, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.stroke();
  wash(ctx, 950, 400, 240, 90, PAL.moss, rnd, 6, 0.45);
  ctx.fillStyle = 'rgba(247,246,240,0.85)';
  ctx.beginPath(); ctx.ellipse(1066, 394, 80, 9, 0, 0, Math.PI * 2); ctx.fill();
  inkShape(ctx, [[1120, 410], [1142, 410], [1140, 376], [1122, 376]], rnd, '#8a8478', PAL.ink, 1, 2);
  ctx.fillStyle = 'rgba(240,235,225,0.4)';
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(1134 + i * 8, 360 - i * 20, 9 + i * 3, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#2e2224';
  ctx.beginPath(); ctx.ellipse(1035, 492, 40, 42, 0, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.stroke();
  inkShape(ctx, [[1000, 492], [1070, 492], [1066, 462], [1004, 462]], rnd, '#7a4f33', PAL.ink, 1, 2.5);
  glow(ctx, 1035, 474, 26, PAL.glowWarm, 0.6);
  glow(ctx, 1158, 462, 30, PAL.glowWarm, 0.5);
  ctx.fillStyle = '#ffd77a';
  ctx.beginPath(); ctx.arc(1158, 462, 13, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  inkLine(ctx, [[1145, 462], [1171, 462]], rnd, 0.2);
  // Washing line from the mound to a twig, three tiny socks pegged on it.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  inkLine(ctx, [[1214, 506], [1218, 396]], rnd, 0.4);
  inkLine(ctx, [[1100, 404], [1160, 412], [1218, 398]], rnd, 0.3);
  for (const [sx, c] of [[1124, '#c94b3a'], [1154, '#e3b341'], [1184, '#5a7fa8']]) {
    inkShape(ctx, [[sx - 5, 408], [sx + 5, 408], [sx + 5, 424], [sx + 11, 428], [sx + 9, 434], [sx - 5, 430]], rnd, c, PAL.ink, 0.5, 1.5);
  }
  // A doormat and her name on a pebble.
  inkShape(ctx, [[1004, 496], [1066, 496], [1070, 506], [1000, 506]], rnd, '#b0763a', PAL.ink, 0.5, 2);
  ctx.fillStyle = '#d8d0bf';
  ctx.beginPath(); ctx.ellipse(960, 498, 30, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = PAL.ink; ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('BEETLE', 960, 499);
  // The Acorn Post box: a hollow stump with a slot, a sign and a lantern.
  inkShape(ctx, [[215, 524], [300, 524], [294, 410], [221, 410]], rnd, PAL.barkLight, PAL.ink, 2, 3);
  ctx.fillStyle = '#8a5a3a';
  ctx.beginPath(); ctx.ellipse(257, 410, 37, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  inkShape(ctx, [[208, 418], [306, 418], [312, 404], [202, 404]], rnd, '#a8463a', PAL.ink, 1, 2.5);
  ctx.fillStyle = '#2e2224'; ctx.fillRect(235, 440, 44, 7);
  inkShape(ctx, [[222, 462], [292, 462], [292, 488], [222, 488]], rnd, '#f4ead4', PAL.ink, 0.5, 2);
  ctx.fillStyle = PAL.accent; ctx.font = 'bold 11px Georgia, serif';
  ctx.fillText('ACORN', 257, 470); ctx.fillText('POST', 257, 482);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  inkLine(ctx, [[306, 404], [326, 380], [326, 372]], rnd, 0.3);
  glow(ctx, 326, 392, 34, PAL.glowWarm, 0.7);
  inkShape(ctx, [[316, 378], [336, 378], [338, 404], [314, 404]], rnd, '#ffd77a', PAL.ink, 0.5, 2);
  // A last parcel waiting on top, string-tied (until Pip takes it).
  if (!state.flags.hasParcel && !state.flags.parcelDelivered) {
  inkShape(ctx, [[236, 404], [276, 404], [276, 386], [236, 386]], rnd, '#c99a5a', PAL.ink, 0.5, 2);
  ctx.strokeStyle = '#7a2e22'; ctx.lineWidth = 2;
  inkLine(ctx, [[256, 386], [256, 404]], rnd, 0.1);
  inkLine(ctx, [[236, 395], [276, 395]], rnd, 0.1);
  }
  // (Mrs Beetle herself is drawn by main.js at her doorstep.)
  doorForeground(ctx, rnd);
  glowcaps(ctx, 140, 610, rnd);
  fireflies(ctx, rnd, 12, { x: 60, y: 100, w: 1160, h: 340 });
  earlyFlakes(ctx, rnd, 40);
}

// Inside the hollow: ring-grained wood walls, shelves, the Old Oak music box.
function paintHollow(ctx, scene, state, rnd) {
  ctx.fillStyle = '#8c6748';
  ctx.fillRect(0, 0, W, SCENE_H);
  // Growth rings on the back wall.
  ctx.strokeStyle = '#6a4b35'; ctx.lineWidth = 3;
  for (let r = 60; r < 900; r += 46) {
    ctx.beginPath(); ctx.ellipse(640, 300, r * 1.3, r, 0, 0, Math.PI * 2); ctx.stroke();
  }
  wash(ctx, 0, 0, W, SCENE_H, '#5a3e2a', rnd, 14, 0.3);
  // Floor of planks.
  ctx.fillStyle = '#6a4b35';
  ctx.fillRect(0, scene.groundY, W, SCENE_H - scene.groundY);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  inkLine(ctx, [[0, scene.groundY], [W, scene.groundY]], rnd, 1);
  for (let x = 40; x < W; x += 110) inkLine(ctx, [[x, scene.groundY], [x - 30, SCENE_H]], rnd, 1);
  // Shelf of jars on the left wall.
  inkShape(ctx, [[60, 220], [300, 220], [300, 232], [60, 232]], rnd, '#4a3324', PAL.ink, 1, 2.5);
  // A glowcap lantern hanging from the ceiling, and a woven rug on the floor.
  inkLine(ctx, [[380, 0], [380, 90]], rnd, 0.5);
  glow(ctx, 380, 110, 110, '#9be7d8', 0.4);
  ctx.fillStyle = '#b8f3e6';
  ctx.beginPath(); ctx.ellipse(380, 104, 26, 18, 0, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  inkShape(ctx, [[372, 104], [388, 104], [386, 122], [374, 122]], rnd, PAL.stem, PAL.ink, 0.4, 2);
  ctx.fillStyle = '#a8463a';
  ctx.beginPath(); ctx.ellipse(640, scene.groundY + 70, 330, 46, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = '#e3b341'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(640, scene.groundY + 70, 290, 34, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#2f4a5c'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(640, scene.groundY + 70, 240, 22, 0, 0, Math.PI * 2); ctx.stroke();
  // A few stairs curling down at the left, where the way back to the door is.
  for (let i = 0; i < 4; i++) {
    const sx = 30 + i * 22, sy = scene.groundY - 8 - i * 30;
    inkShape(ctx, [[sx, sy], [sx + 120, sy], [sx + 120, sy + 14], [sx, sy + 14]], rnd, PAL.barkLight, PAL.ink, 1, 2);
    // Sheldon's cousins, little lantern snails, light each step once he is fed.
    if (state.flags.snailFed) snail(ctx, sx + 96, sy, rnd);
  }
  const jars = ['#e3b341', '#8aa24e', '#c8463a', '#b8f3e6', '#d9822b'];
  jars.forEach((c, i) => {
    const jx = 84 + i * 46;
    inkShape(ctx, [[jx - 16, 220], [jx + 16, 220], [jx + 14, 170], [jx - 14, 170]], rnd, c, PAL.ink, 1, 2);
    inkShape(ctx, [[jx - 12, 170], [jx + 12, 170], [jx + 12, 160], [jx - 12, 160]], rnd, '#a8743f', PAL.ink, 0.5, 2);
  });
  // Knot-hole window with the snowy night outside.
  ctx.fillStyle = '#2e2b52';
  ctx.beginPath(); ctx.ellipse(1090, 220, 96, 86, 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = PAL.snow;
  for (let i = 0; i < (state.flags.boxPlaying ? 40 : 10); i++) {
    const a = rnd() * Math.PI * 2, r = rnd() * 76;
    ctx.beginPath(); ctx.arc(1090 + Math.cos(a) * r, 220 + Math.sin(a) * r * 0.85, 2.5, 0, Math.PI * 2); ctx.fill();
  }
  // Queen Clover's beeswax candle in the knot-hole (the third secret): the
  // whole wood can see the Old Oak is awake.
  if (state.flags.candleLit) {
    glow(ctx, 1090, 268, 90, PAL.glowWarm, 0.7);
    inkShape(ctx, [[1080, 300], [1100, 300], [1098, 262], [1082, 262]], rnd, '#f3dc8a', PAL.ink, 0.3, 2);
    ctx.fillStyle = '#ffb63d';
    ctx.beginPath(); ctx.moveTo(1090, 236); ctx.quadraticCurveTo(1100, 252, 1090, 260); ctx.quadraticCurveTo(1080, 252, 1090, 236); ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5; ctx.stroke();
  }
  // The music box itself.
  const bx = 640, by = 340;
  inkShape(ctx, [[bx - 190, by + 130], [bx + 190, by + 130], [bx + 170, by - 20], [bx - 170, by - 20]], rnd, '#7a3f2a', PAL.ink, 2, 3);
  inkShape(ctx, [[bx - 170, by - 20], [bx + 170, by - 20], [bx + 140, by - 70], [bx - 140, by - 70]], rnd, '#9a5a3a', PAL.ink, 2, 3);
  ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 3;
  inkLine(ctx, [[bx - 180, by + 100], [bx + 180, by + 100]], rnd, 0.8);
  // Brass cylinder with pins.
  inkShape(ctx, [[bx - 130, by - 10], [bx + 130, by - 10], [bx + 130, by + 50], [bx - 130, by + 50]], rnd, '#d8b24a', PAL.ink, 1, 3);
  ctx.fillStyle = PAL.ink;
  for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.arc(bx - 120 + rnd() * 240, by + rnd() * 40, 2, 0, Math.PI * 2); ctx.fill(); }
  // The comb above the cylinder: 12 teeth and a gap (filled once playing).
  for (let i = 0; i < 13; i++) {
    const tx = bx - 110 + i * 18;
    if (i === 8 && !state.flags.boxPlaying) continue;
    inkShape(ctx, [[tx, 222], [tx + 10, 222], [tx + 10, by - 12], [tx, by - 12]], rnd, i === 8 ? '#dfe6ee' : '#c9a24a', PAL.ink, 0.4, 1.8);
  }
  // A big cog on the side: dry and grey, gold once oiled.
  ctx.fillStyle = state.flags.boxOiled ? '#e3b341' : '#8a8578';
  ctx.beginPath(); ctx.arc(bx + 210, by + 40, 46, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.stroke();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    inkShape(ctx, [[bx + 210 + Math.cos(a) * 44, by + 40 + Math.sin(a) * 44], [bx + 210 + Math.cos(a + 0.2) * 56, by + 40 + Math.sin(a + 0.2) * 56], [bx + 210 + Math.cos(a + 0.4) * 44, by + 40 + Math.sin(a + 0.4) * 44]], rnd, ctx.fillStyle, PAL.ink, 0.4, 2);
  }
  ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.arc(bx + 210, by + 40, 10, 0, Math.PI * 2); ctx.fill();
  // The brass star from the Acorn Post parcel, on top of the comb.
  if (state.flags.parcelDelivered) {
    glow(ctx, bx, 196, 46, PAL.glowWarm, state.flags.boxPlaying ? 0.8 : 0.5);
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 9 : 22;
      pts.push([bx + Math.cos(a) * r, 196 + Math.sin(a) * r]);
    }
    inkShape(ctx, pts, rnd, '#f2c84b', PAL.ink, 0.3, 2.2);
  }
  // Mrs Beetle's crank in the winding hole once the box plays.
  if (state.flags.boxPlaying) {
    inkShape(ctx, [[bx + 206, by + 36], [bx + 270, by + 6], [bx + 274, by + 14], [bx + 210, by + 44]], rnd, '#c9a24a', PAL.ink, 0.5, 2.5);
    ctx.fillStyle = '#8c4a2f';
    ctx.beginPath(); ctx.ellipse(bx + 276, by - 4, 9, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.stroke();
  }
  // Music notes rising once the box plays.
  if (state.flags.boxPlaying) {
    glow(ctx, bx, by, 260, PAL.glowWarm, 0.45);
    ctx.fillStyle = PAL.ink; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3;
    for (const [nx, ny] of [[480, 160], [560, 110], [700, 130], [790, 170], [860, 90]]) {
      ctx.beginPath(); ctx.ellipse(nx, ny, 10, 7, -0.4, 0, Math.PI * 2); ctx.fill();
      inkLine(ctx, [[nx + 9, ny], [nx + 9, ny - 34], [nx + 22, ny - 26]], rnd, 0.3);
    }
  }
  fireflies(ctx, rnd, 8, { x: 120, y: 60, w: 1040, h: 200 });
}

// The willow's own small life: a round door and lit window in the trunk,
// a rope swing with an acorn-cap seat, a glowcap lantern, and cattails.
function willowExtras(ctx, rnd) {
  // Round door at the trunk's foot, with a step and a lit porthole above.
  glow(ctx, 125, 420, 60, PAL.glowWarm, 0.45);
  ctx.fillStyle = '#5a3a28'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(125, 440, 30, Math.PI, 0); ctx.lineTo(155, 470); ctx.lineTo(95, 470); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#e3b341';
  ctx.beginPath(); ctx.arc(144, 452, 3.5, 0, Math.PI * 2); ctx.fill();
  inkShape(ctx, [[90, 470], [160, 470], [164, 478], [86, 478]], rnd, '#8a8478', PAL.ink, 0.3, 2);
  glow(ctx, 120, 330, 34, PAL.glowWarm, 0.6);
  ctx.fillStyle = '#ffd77a';
  ctx.beginPath(); ctx.arc(120, 330, 15, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  inkLine(ctx, [[105, 330], [135, 330]], rnd, 0.2);
  inkLine(ctx, [[120, 315], [120, 345]], rnd, 0.2);
  // Rope swing hanging between the strands, an acorn cap for a seat.
  ctx.strokeStyle = '#c9a77a'; ctx.lineWidth = 2;
  inkLine(ctx, [[268, 0], [272, 372]], rnd, 0.6);
  inkLine(ctx, [[318, 0], [314, 372]], rnd, 0.6);
  ctx.fillStyle = '#8c5a34';
  ctx.beginPath(); ctx.ellipse(293, 376, 32, 10, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
  ctx.strokeStyle = '#5a3a20'; ctx.lineWidth = 1.2;
  for (let i = -24; i <= 24; i += 8) inkLine(ctx, [[293 + i, 370], [293 + i + 3, 382]], rnd, 0.2);
  // A glowcap lantern hung from a strand.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
  inkLine(ctx, [[232, 0], [232, 268]], rnd, 0.3);
  glow(ctx, 232, 284, 36, '#bff0e8', 0.6);
  ctx.fillStyle = '#bff0e8';
  ctx.beginPath(); ctx.arc(232, 282, 12, Math.PI, 0); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f3e6c6';
  ctx.fillRect(229, 282, 6, 12); ctx.strokeRect(229, 282, 6, 12);
  // Cattails along the near edge of the stream.
  for (const [x, h] of [[488, 70], [502, 86], [516, 62], [1190, 80], [1206, 64], [1222, 92], [1240, 70]]) {
    ctx.strokeStyle = '#5a7a3a'; ctx.lineWidth = 2.5;
    inkLine(ctx, [[x, 508], [x + 2, 508 - h]], rnd, 0.6);
    ctx.fillStyle = '#7a4e2c';
    ctx.beginPath(); ctx.ellipse(x + 2, 508 - h + 14, 4, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.2; ctx.stroke();
  }
}

// The near ground at the oak door: a pebble path up to the door, fallen oak
// leaves, acorns, a little wheelbarrow of post sacks, and a frosted log.
function doorForeground(ctx, rnd) {
  // Pebble path from the post box to the door step.
  ctx.fillStyle = '#b8b0a0'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
  for (let i = 0; i < 9; i++) {
    const t = i / 8, x = 300 + t * 340, y = 600 - Math.sin(t * Math.PI) * 30 - t * 70;
    ctx.beginPath(); ctx.ellipse(x, y, 20 - t * 6, 8 - t * 2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  // Fallen oak leaves.
  for (const [x, y, a, c] of [[520, 600, 0.4, '#c9682e'], [760, 612, -0.6, '#d9a23a'], [880, 590, 1.2, '#a8463a'], [1000, 620, 0.2, '#c9682e'], [600, 560, -1.1, '#d9a23a'], [1240, 600, 0.8, '#a8463a']]) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    inkShape(ctx, [[-16, 0], [-10, -7], [-4, -3], [0, -9], [5, -3], [11, -7], [16, 0], [11, 7], [5, 3], [0, 9], [-4, 3], [-10, 7]], rnd, c, PAL.ink, 0.5, 1.5);
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1;
    inkLine(ctx, [[-16, 0], [16, 0]], rnd, 0.2);
    ctx.restore();
  }
  // Acorns.
  for (const [x, y] of [[690, 590], [705, 598], [940, 612], [1150, 590]]) {
    ctx.fillStyle = '#b07a3a'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(x, y, 7, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#6a4a2a';
    ctx.beginPath(); ctx.ellipse(x, y - 7, 8, 4, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
  }
  // A small wheelbarrow of post sacks, parked by the path.
  ctx.save(); ctx.translate(820, 560);
  inkShape(ctx, [[-50, -30], [40, -30], [30, 0], [-40, 0]], rnd, '#8c5a34', PAL.ink, 0.6, 2.2);
  for (const [sx, sc] of [[-24, '#d8c49a'], [4, '#c9b083'], [-10, '#e3d3ad']]) {
    ctx.fillStyle = sc; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(sx, -40, 16, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = '#b5542e';
  ctx.beginPath(); ctx.arc(-10, -42, 3.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  inkLine(ctx, [[40, -30], [74, -48]], rnd, 0.3);
  ctx.fillStyle = '#5a3a28';
  ctx.beginPath(); ctx.arc(-28, 6, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();
  // A frosted log at the bottom right.
  inkShape(ctx, [[1040, 632], [1250, 632], [1258, 596], [1046, 598]], rnd, PAL.barkLight, PAL.ink, 1, 2.5);
  ctx.fillStyle = '#c9a77a'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(1254, 614, 10, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(247,246,240,0.85)';
  for (let x = 1050; x < 1250; x += 14) { ctx.beginPath(); ctx.arc(x, 597, 4 + rnd() * 3, 0, Math.PI * 2); ctx.fill(); }
}

// The top of the Old Oak: night sky, the snow clouds rolling in over the far
// hills, the whole lit wood far below, Hoot's spyglass, a feather weathervane,
// an old nest, and the great branch Pip walks along.
function paintCrown(ctx, scene, state, rnd) {
  sky(ctx, scene, rnd);
  // Far hills and the snow clouds coming over them.
  ctx.fillStyle = '#3a3360';
  ctx.beginPath(); ctx.moveTo(0, 300);
  for (let x = 0; x <= W; x += 64) ctx.lineTo(x, 280 + Math.sin(x / 140) * 26 + rnd() * 8);
  ctx.lineTo(W, 520); ctx.lineTo(0, 520); ctx.closePath(); ctx.fill();
  for (const [cx, cy, r] of [[60, 180, 70], [150, 150, 80], [260, 165, 74], [350, 190, 60], [110, 210, 60], [230, 210, 66]]) {
    ctx.fillStyle = '#e9e6f2'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, r * 0.62, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = 'rgba(150,140,180,0.55)';
  ctx.beginPath(); ctx.ellipse(210, 228, 190, 22, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fbfaf4';
  for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc(30 + rnd() * 360, 240 + rnd() * 90, 1.6 + rnd() * 1.6, 0, Math.PI * 2); ctx.fill(); }
  // The wood far below: a dark canopy pricked with warm burrow windows.
  ctx.fillStyle = '#2b2442';
  ctx.beginPath(); ctx.moveTo(0, 520);
  for (let x = 0; x <= W; x += 40) ctx.lineTo(x, 372 + rnd() * 40);
  ctx.lineTo(W, 520); ctx.closePath(); ctx.fill();
  for (let i = 0; i < 40; i++) {
    const x = rnd() * W, y = 410 + rnd() * 80;
    glow(ctx, x, y, 8, PAL.glowWarm, 0.5);
    ctx.fillStyle = PAL.glowWarm; ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
  }
  // The great branch: Pip's floor, with moss and frost along its top.
  inkShape(ctx, [[0, 498], [W, 488], [W, SCENE_H], [0, SCENE_H]], rnd, PAL.bark, PAL.ink, 3, 3);
  ctx.strokeStyle = PAL.barkDark; ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) { const y = 520 + i * 13; inkLine(ctx, [[0, y + rnd() * 6], [W, y - 6 + rnd() * 6]], rnd, 4); }
  ctx.fillStyle = PAL.moss;
  for (let x = 0; x < W; x += 26) { ctx.beginPath(); ctx.ellipse(x + rnd() * 10, 496 - x * 0.008, 18, 7, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = 'rgba(247,246,240,0.85)';
  for (let x = 0; x < W; x += 16) { ctx.beginPath(); ctx.arc(x + rnd() * 6, 492 - x * 0.008, 3 + rnd() * 2, 0, Math.PI * 2); ctx.fill(); }
  // Hoot's perch: a stub branch rising from the floor.
  inkShape(ctx, [[790, 500], [870, 496], [858, 470], [800, 472]], rnd, PAL.barkLight, PAL.ink, 1, 2.5);
  // A side bough at the right with last summer's nest.
  inkShape(ctx, [[960, 494], [1280, 380], [1280, 420], [1010, 500]], rnd, PAL.bark, PAL.ink, 2, 3);
  ctx.fillStyle = '#9a7a4e';
  ctx.beginPath(); ctx.ellipse(1080, 424, 74, 28, -0.2, 0, Math.PI); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = '#5a3a20'; ctx.lineWidth = 1.5;
  for (let i = 0; i < 14; i++) { const a = rnd() * Math.PI; inkLine(ctx, [[1080 + Math.cos(a) * 70, 424 + Math.sin(a) * 24], [1080 + Math.cos(a + 0.6) * 60, 424 + Math.sin(a + 0.6) * 20]], rnd, 1); }
  ctx.fillStyle = '#f4efe2';
  ctx.beginPath(); ctx.ellipse(1060, 416, 30, 7, -0.2, 0, Math.PI * 2); ctx.fill();
  // The spyglass: a thimble tube on three twig legs, aimed at the clouds.
  ctx.strokeStyle = '#5a3a28'; ctx.lineWidth = 3;
  inkLine(ctx, [[485, 440], [450, 500]], rnd, 0.3);
  inkLine(ctx, [[485, 440], [520, 500]], rnd, 0.3);
  inkLine(ctx, [[485, 440], [488, 502]], rnd, 0.3);
  ctx.save(); ctx.translate(485, 436); ctx.rotate(-0.5);
  inkShape(ctx, [[-44, -10], [30, -12], [30, 12], [-44, 10]], rnd, '#c9a24a', PAL.ink, 0.4, 2.2);
  ctx.fillStyle = '#bfe2f0'; ctx.beginPath(); ctx.ellipse(-44, 0, 5, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();
  // The weathervane: a jay feather on an acorn pivot, pointing north.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3;
  inkLine(ctx, [[640, 496], [640, 300]], rnd, 0.3);
  ctx.fillStyle = '#b07a3a';
  ctx.beginPath(); ctx.ellipse(640, 300, 10, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  inkShape(ctx, [[600, 290], [640, 282], [690, 286], [640, 296]], rnd, '#3f6fb0', PAL.ink, 0.4, 2);
  ctx.strokeStyle = '#f3e6c6'; ctx.lineWidth = 1.5;
  for (const fx of [612, 626, 656, 672]) inkLine(ctx, [[fx, 286], [fx + 4, 293]], rnd, 0.1);
  ctx.fillStyle = PAL.ink; ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('N', 640, 270);
  // A lantern hung at the branch end, and a few oak leaves still holding on.
  glow(ctx, 230, 446, 40, PAL.glowWarm, 0.6);
  inkShape(ctx, [[220, 436], [240, 436], [244, 462], [216, 462]], rnd, '#ffd77a', PAL.ink, 0.3, 2);
  inkLine(ctx, [[230, 436], [230, 400], [210, 380]], rnd, 0.3);
  for (const [x, y, a] of [[340, 470, 0.5], [960, 470, -0.4], [1200, 400, 0.9]]) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    inkShape(ctx, [[-14, 0], [-8, -6], [0, -8], [8, -6], [14, 0], [8, 6], [0, 8], [-8, 6]], rnd, '#c9682e', PAL.ink, 0.5, 1.5);
    ctx.restore();
  }
  fireflies(ctx, rnd, 10, { x: 400, y: 80, w: 800, h: 260 });
  earlyFlakes(ctx, rnd, 50);
}

// Inside Newt's mill: plank walls, the great millstones and their wooden
// gears, a warm stove with chestnuts, flour bins, a ladder to the loft, and
// a window onto the icing wheel outside.
function paintMill(ctx, scene, state, rnd) {
  ctx.fillStyle = '#7a5a40';
  ctx.fillRect(0, 0, W, SCENE_H);
  // Back wall planks with knots.
  ctx.strokeStyle = '#5a3e2a'; ctx.lineWidth = 3;
  for (let x = 0; x < W; x += 58) inkLine(ctx, [[x, 0], [x + 3, scene.groundY]], rnd, 1.5);
  ctx.fillStyle = '#5a3e2a';
  for (const [kx, ky] of [[90, 120], [410, 260], [880, 90], [1150, 380], [700, 330]]) {
    ctx.beginPath(); ctx.ellipse(kx, ky, 9, 5, 0.3, 0, Math.PI * 2); ctx.fill();
  }
  wash(ctx, 0, 0, W, scene.groundY, '#4a3324', rnd, 12, 0.25);
  // Roof beam across the top.
  inkShape(ctx, [[0, 34], [W, 34], [W, 62], [0, 62]], rnd, '#4a3324', PAL.ink, 1, 3);
  // Floorboards, dusted with flour.
  ctx.fillStyle = '#8c6748';
  ctx.fillRect(0, scene.groundY, W, SCENE_H - scene.groundY);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  inkLine(ctx, [[0, scene.groundY], [W, scene.groundY]], rnd, 1);
  for (let y = scene.groundY + 34; y < SCENE_H; y += 36) inkLine(ctx, [[0, y], [W, y + 2]], rnd, 1);
  ctx.fillStyle = 'rgba(250,244,230,0.5)';
  for (let i = 0; i < 70; i++) {
    ctx.beginPath(); ctx.ellipse(380 + rnd() * 560, scene.groundY + 10 + rnd() * 110, 6 + rnd() * 14, 2 + rnd() * 3, 0, 0, Math.PI * 2); ctx.fill();
  }
  // Window onto the stream: the wheel outside, lacing with ice.
  inkShape(ctx, [[1000, 140], [1180, 140], [1180, 300], [1000, 300]], rnd, '#3b3766', PAL.ink, 1, 4);
  ctx.save(); ctx.beginPath(); ctx.rect(1004, 144, 172, 152); ctx.clip();
  ctx.strokeStyle = '#a8743f'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(1120, 290, 70, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    inkLine(ctx, [[1120, 290], [1120 + Math.cos(a) * 70, 290 + Math.sin(a) * 70]], rnd, 0.5);
  }
  ctx.fillStyle = 'rgba(220,240,250,0.8)';
  for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(1060 + rnd() * 110, 230 + rnd() * 60, 3 + rnd() * 3, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#fff';
  for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.arc(1010 + rnd() * 165, 150 + rnd() * 140, 1.6, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3;
  inkLine(ctx, [[1090, 140], [1090, 300]], rnd, 0.5);
  inkLine(ctx, [[1000, 220], [1180, 220]], rnd, 0.5);
  inkShape(ctx, [[990, 300], [1190, 300], [1190, 314], [990, 314]], rnd, PAL.barkLight, PAL.ink, 0.5, 2);
  // Hanging sieves on the wall.
  for (const [sx, sy, r] of [[230, 160, 30], [290, 140, 22], [170, 130, 20]]) {
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; inkLine(ctx, [[sx, sy - r - 18], [sx, sy - r]], rnd, 0.3);
    ctx.fillStyle = '#c9a26a'; ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(60,40,30,0.6)'; ctx.lineWidth = 1;
    for (let k = -r + 6; k < r; k += 6) { ctx.beginPath(); ctx.moveTo(sx + k, sy - r * 0.8); ctx.lineTo(sx + k, sy + r * 0.8); ctx.stroke(); }
  }
  // The wooden gears overhead and the shaft down to the stones.
  const gear = (gx, gy, r, teeth, c) => {
    ctx.save(); ctx.translate(gx, gy);
    ctx.fillStyle = c; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
    for (let i = 0; i < teeth; i++) {
      ctx.save(); ctx.rotate((i / teeth) * Math.PI * 2);
      ctx.fillRect(-6, -r - 10, 12, 14); ctx.strokeRect(-6, -r - 10, 12, 14);
      ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2); ctx.fillStyle = '#4a3324'; ctx.fill(); ctx.stroke();
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; inkLine(ctx, [[Math.cos(a) * r * 0.25, Math.sin(a) * r * 0.25], [Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9]], rnd, 0.3); }
    ctx.restore();
  };
  inkShape(ctx, [[630, 150], [650, 150], [650, 390], [630, 390]], rnd, '#5a3e2a', PAL.ink, 0.5, 2.5);
  gear(640, 160, 58, 14, '#b88a5a');
  gear(762, 118, 34, 9, '#a8743f');
  gear(540, 110, 26, 8, '#c9a26a');
  // The millstones: a bedstone and the runner on top, dusted white.
  inkShape(ctx, [[490, 440], [790, 440], [800, 490], [480, 490]], rnd, '#6f6a62', PAL.ink, 1, 3);
  ctx.fillStyle = '#9a948a'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(640, 440, 150, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#b5afa4';
  ctx.beginPath(); ctx.ellipse(640, 410, 128, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillRect(512, 384, 256, 26);
  ctx.beginPath(); ctx.ellipse(640, 384, 128, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#4a3324'; ctx.beginPath(); ctx.ellipse(640, 384, 18, 5, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(60,50,40,0.6)'; ctx.lineWidth = 1.5;
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(640 + Math.cos(a) * 24, 384 + Math.sin(a) * 6); ctx.lineTo(640 + Math.cos(a) * 118, 384 + Math.sin(a) * 23); ctx.stroke(); }
  ctx.fillStyle = 'rgba(250,246,236,0.9)';
  ctx.beginPath(); ctx.ellipse(640, 486, 170, 14, 0, 0, Math.PI * 2); ctx.fill();
  // The stove: a pot-bellied acorn stove with a pan of chestnuts and the kettle.
  glow(ctx, 410, 430, 120, PAL.glowWarm, 0.55);
  inkShape(ctx, [[392, 340], [428, 340], [428, 60], [392, 60]], rnd, '#3a3330', PAL.ink, 0.5, 2.5);
  ctx.fillStyle = '#3a3330'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(410, 420, 70, 82, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  inkShape(ctx, [[350, 492], [470, 492], [460, 506], [360, 506]], rnd, '#2a2422', PAL.ink, 0.5, 2);
  ctx.fillStyle = '#ffb347'; ctx.beginPath(); ctx.arc(410, 440, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffe08a'; ctx.beginPath(); ctx.arc(410, 446, 16, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(410, 440, 30, 0, Math.PI * 2); ctx.stroke();
  for (let i = -2; i <= 2; i++) inkLine(ctx, [[410 + i * 11, 412], [410 + i * 11, 468]], rnd, 0.3);
  inkShape(ctx, [[350, 342], [470, 342], [470, 352], [350, 352]], rnd, '#2a2422', PAL.ink, 0.5, 2);
  if (!state.flags.hasChestnut && !state.flags.chestnutGiven) {
    for (const [cx, cy] of [[370, 334], [386, 330], [402, 335], [378, 322]]) {
      ctx.fillStyle = '#7a3e1e'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(cx, cy, 8, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#7a3e1e'; ctx.beginPath(); ctx.ellipse(380, 332, 8, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = '#c2622e'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(448, 324, 22, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  inkLine(ctx, [[468, 318], [484, 306]], rnd, 0.3);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 3;
  for (let i = 0; i < 3; i++) inkLine(ctx, [[370 + i * 14, 312], [364 + i * 14, 290], [372 + i * 14, 270]], rnd, 1.5);
  // Newt's desk and the order ledger, open at tonight's page.
  inkShape(ctx, [[220, 410], [330, 410], [330, 424], [220, 424]], rnd, PAL.barkLight, PAL.ink, 0.5, 2.5);
  inkLine(ctx, [[232, 424], [232, 500]], rnd, 0.5); inkLine(ctx, [[318, 424], [318, 500]], rnd, 0.5);
  inkShape(ctx, [[234, 410], [274, 400], [314, 410], [274, 404]], rnd, '#f4ead4', PAL.ink, 0.5, 1.8);
  ctx.strokeStyle = 'rgba(60,40,30,0.7)'; ctx.lineWidth = 1;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(242, 404 + i * 2); ctx.lineTo(268, 402 + i * 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(280, 402 + i * 2); ctx.lineTo(306, 404 + i * 2); ctx.stroke(); }
  ctx.fillStyle = '#ffe08a'; ctx.beginPath(); ctx.arc(320, 398, 5, 0, Math.PI * 2); ctx.fill();
  glow(ctx, 320, 396, 30, PAL.glowWarm, 0.5);
  // Flour bins, each stencilled with a burrow name.
  for (const [bx, label, c] of [[870, 'OAK', '#d9c49a'], [945, 'WILLOW', '#e6d6b0'], [1020, 'BURROW', '#efe2c4']]) {
    inkShape(ctx, [[bx - 34, 510], [bx + 34, 510], [bx + 30, 420], [bx - 30, 420]], rnd, c, PAL.ink, 1, 2.5);
    ctx.fillStyle = '#fbf6ea'; ctx.beginPath(); ctx.ellipse(bx, 420, 30, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = PAL.ink; ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(label, bx, 470);
  }
  inkShape(ctx, [[946, 420], [958, 404], [976, 404], [964, 420]], rnd, '#a8743f', PAL.ink, 0.5, 2);
  // Ladder up to the loft, a sleepy flour sack at the top.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3;
  inkShape(ctx, [[1196, 500], [1206, 500], [1206, 80], [1196, 80]], rnd, PAL.barkLight, PAL.ink, 0.5, 2.5);
  inkShape(ctx, [[1248, 500], [1258, 500], [1258, 80], [1248, 80]], rnd, PAL.barkLight, PAL.ink, 0.5, 2.5);
  for (let y = 110; y < 500; y += 44) inkShape(ctx, [[1200, y], [1254, y], [1254, y + 8], [1200, y + 8]], rnd, PAL.barkLight, PAL.ink, 0.3, 2);
  inkShape(ctx, [[1140, 66], [W, 66], [W, 84], [1140, 84]], rnd, '#5a3e2a', PAL.ink, 0.5, 2.5);
  inkShape(ctx, [[1150, 66], [1190, 66], [1186, 30], [1154, 30]], rnd, '#efe2c4', PAL.ink, 0.5, 2);
  ctx.fillStyle = PAL.ink; ctx.font = 'italic 14px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText('z z', 1196, 26);
  // Hanging glowcap lamp over the stones.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; inkLine(ctx, [[470, 62], [470, 96]], rnd, 0.3);
  glow(ctx, 470, 112, 70, PAL.glowWarm, 0.5);
  ctx.fillStyle = '#b8f3e6'; ctx.beginPath(); ctx.ellipse(470, 106, 22, 12, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
  inkLine(ctx, [[470, 106], [470, 120]], rnd, 0.3);
  // Flour motes drifting in the lamp light.
  ctx.fillStyle = 'rgba(255,250,235,0.7)';
  for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.arc(420 + rnd() * 400, 120 + rnd() * 260, 1 + rnd() * 1.6, 0, Math.PI * 2); ctx.fill(); }
}

// Paint a whole scene background. `state` carries flags (door open, box playing).
// The Mill Loft: under the roof beams of Newt's mill. Herbs drying on the
// beam, a round window onto the snowy stream, Grandad's sea trunk, a model
// boat, grain sacks, a toy box, and Grandad Newt asleep in a flour sack.
function paintLoft(ctx, scene, state, rnd) {
  ctx.fillStyle = '#6e4f37';
  ctx.fillRect(0, 0, W, SCENE_H);
  // Sloping roof boards meeting at the ridge.
  for (let i = 0; i < 16; i++) {
    const x = i * 86 - 20;
    ctx.fillStyle = i % 2 ? '#7a5a40' : '#71523a';
    ctx.beginPath(); ctx.moveTo(x, 500); ctx.lineTo(x + 86, 500); ctx.lineTo(640 + (x + 86 - 640) * 0.35, 0); ctx.lineTo(640 + (x - 640) * 0.35, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(43,33,34,0.35)'; ctx.lineWidth = 2;
    inkLine(ctx, [[x, 500], [640 + (x - 640) * 0.35, 0]], rnd, 0.6);
  }
  // Rafters.
  for (const [x0, x1] of [[0, 520], [1280, 760]]) {
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.fillStyle = '#4f3424';
    inkShape(ctx, [[x0, 40], [x1, 40], [x1, 62], [x0, 62]], rnd, '#4f3424', PAL.ink, 0.6, 3);
  }
  inkShape(ctx, [[300, 60], [1000, 60], [1000, 84], [300, 84]], rnd, '#5a3c28', PAL.ink, 0.6, 3);
  // Drying herbs hung from the beam.
  for (let i = 0; i < 7; i++) {
    const x = 345 + i * 32, col = ['#6f8a3a', '#8aa84a', '#5e7a32'][i % 3];
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
    inkLine(ctx, [[x, 84], [x, 100]], rnd, 0.3);
    inkShape(ctx, [[x - 10, 100], [x + 10, 100], [x + 6, 150], [x, 158], [x - 6, 150]], rnd, col, PAL.ink, 0.8, 1.6);
    ctx.fillStyle = '#c9543a'; ctx.fillRect(x - 6, 98, 12, 5);
  }
  // Round window: stream, wheel and snow beyond.
  ctx.save();
  ctx.beginPath(); ctx.arc(940, 210, 84, 0, Math.PI * 2); ctx.clip();
  const g = ctx.createLinearGradient(0, 126, 0, 294);
  g.addColorStop(0, '#2b2550'); g.addColorStop(1, '#6a6aa8');
  ctx.fillStyle = g; ctx.fillRect(850, 120, 180, 180);
  ctx.fillStyle = '#3c5a7a'; ctx.fillRect(850, 250, 180, 50);
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.arc(860 + rnd() * 160, 130 + rnd() * 160, 1 + rnd() * 2, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(940, 210, 88, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#9a7048'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(940, 210, 88, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 5; inkLine(ctx, [[940, 122], [940, 298]], rnd, 0.3); inkLine(ctx, [[852, 210], [1028, 210]], rnd, 0.3);
  glow(ctx, 940, 210, 140, '#a8b8ff', 0.18);
  // Floorboards dusted with flour.
  ctx.fillStyle = '#8c6748'; ctx.fillRect(0, 500, W, SCENE_H - 500);
  ctx.strokeStyle = 'rgba(43,33,34,0.4)'; ctx.lineWidth = 2;
  for (let y = 520; y < SCENE_H; y += 34) inkLine(ctx, [[0, y], [W, y]], rnd, 0.8);
  ctx.fillStyle = 'rgba(245,240,228,0.55)';
  for (let i = 0; i < 50; i++) { ctx.beginPath(); ctx.ellipse(rnd() * W, 510 + rnd() * 120, 6 + rnd() * 10, 2 + rnd() * 3, 0, 0, Math.PI * 2); ctx.fill(); }
  // Ladder hole (down to the mill) on the right.
  inkShape(ctx, [[1080, 520], [1250, 520], [1265, 600], [1065, 600]], rnd, '#2b2122', PAL.ink, 0.6, 3);
  ctx.strokeStyle = '#b88a5a'; ctx.lineWidth = 6;
  inkLine(ctx, [[1120, 520], [1110, 600]], rnd, 0.3); inkLine(ctx, [[1210, 520], [1220, 600]], rnd, 0.3);
  for (let y = 540; y < 600; y += 22) inkLine(ctx, [[1115, y], [1215, y]], rnd, 0.3);
  // Grain sacks stacked on the left.
  for (const [x, y, w, h] of [[70, 240, 100, 90], [60, 320, 120, 110], [180, 340, 100, 90]]) {
    inkShape(ctx, [[x, y + h], [x + w, y + h], [x + w - 8, y + 10], [x + w / 2, y], [x + 8, y + 10]], rnd, '#d8c49a', PAL.ink, 1, 2.5);
    ctx.fillStyle = '#c9543a'; ctx.fillRect(x + w / 2 - 10, y + 6, 20, 5);
  }
  // Grandad's sea trunk with port stickers.
  inkShape(ctx, [[140, 420], [310, 420], [310, 500], [140, 500]], rnd, '#6a3e24', PAL.ink, 0.6, 3);
  inkShape(ctx, [[136, 404], [314, 404], [310, 424], [140, 424]], rnd, '#7e4a2c', PAL.ink, 0.6, 3);
  ctx.fillStyle = '#d9a23a'; ctx.fillRect(218, 424, 14, 18);
  for (const [x, y, c] of [[160, 444, '#e9d58a'], [252, 452, '#9ac2d8'], [190, 470, '#e8a0a0']]) {
    ctx.fillStyle = c; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(x, y, 34, 20, 4); ctx.fill(); ctx.stroke();
  }
  // Shelf with the walnut-shell boat in a bottle.
  inkShape(ctx, [[370, 380], [520, 380], [520, 392], [370, 392]], rnd, '#5a3c28', PAL.ink, 0.6, 2);
  ctx.fillStyle = 'rgba(200,230,240,0.35)'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(445, 350, 62, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillRect(504, 340, 18, 20); ctx.strokeRect(504, 340, 18, 20);
  inkShape(ctx, [[412, 360], [478, 360], [468, 372], [422, 372]], rnd, '#8a5a32', PAL.ink, 0.5, 1.6);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5; inkLine(ctx, [[445, 360], [445, 326]], rnd, 0.2);
  inkShape(ctx, [[447, 328], [470, 352], [447, 352]], rnd, '#f4efe2', PAL.ink, 0.4, 1.2);
  // Toy box.
  inkShape(ctx, [[800, 450], [910, 450], [906, 510], [804, 510]], rnd, '#b84a3a', PAL.ink, 0.6, 2.5);
  ctx.fillStyle = '#e8c070'; ctx.beginPath(); ctx.arc(830, 446, 10, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#6f8a3a'; ctx.beginPath(); ctx.ellipse(872, 444, 14, 8, 0, Math.PI, 0); ctx.fill();
  // Grandad's flour-sack bed, a patched quilt over the edge.
  inkShape(ctx, [[540, 500], [760, 500], [750, 430], [690, 410], [580, 420], [548, 450]], rnd, '#e9dcc0', PAL.ink, 1, 3);
  inkShape(ctx, [[560, 500], [740, 500], [730, 462], [570, 466]], rnd, '#a8506a', PAL.ink, 0.8, 2);
  ctx.fillStyle = '#e8c070';
  for (const [x, y] of [[590, 480], [640, 476], [690, 482]]) ctx.fillRect(x, y, 22, 14);
  // Candle stub on a cotton reel, giving the loft its warm light.
  inkShape(ctx, [[790, 360], [820, 360], [818, 400], [792, 400]], rnd, '#d8b88a', PAL.ink, 0.5, 2);
  ctx.fillStyle = '#f7f0e0'; ctx.fillRect(799, 336, 12, 24);
  glow(ctx, 805, 330, 120, '#ffd27a', 0.45);
  ctx.fillStyle = '#ffb347'; ctx.beginPath(); ctx.ellipse(805, 328, 5, 9, 0, 0, Math.PI * 2); ctx.fill();
  // Snores drifting up while he sleeps.
  if (!state.flags.grandadAwake) {
    ctx.fillStyle = 'rgba(248,239,218,0.9)'; ctx.font = 'bold 26px Georgia, serif'; ctx.textAlign = 'left';
    ctx.fillText('z', 700, 330); ctx.font = 'bold 20px Georgia, serif'; ctx.fillText('z', 724, 304); ctx.font = 'bold 15px Georgia, serif'; ctx.fillText('z', 742, 284);
  }
  // Flour motes in the candle light.
  ctx.fillStyle = 'rgba(255,240,210,0.6)';
  for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.arc(300 + rnd() * 700, 120 + rnd() * 330, 1 + rnd() * 1.5, 0, Math.PI * 2); ctx.fill(); }
}

export function paintScene(ctx, scene, state) {
  const rnd = mulberry32(scene.id.length * 1000 + scene.name.length * 77 + 5);
  if (scene.id === 'market') paintMarket(ctx, scene, state, rnd);
  if (scene.id === 'willow') paintWillow(ctx, scene, state, rnd);
  if (scene.id === 'oakdoor') paintOakDoor(ctx, scene, state, rnd);
  if (scene.id === 'hollow') paintHollow(ctx, scene, state, rnd);
  if (scene.id === 'crown') paintCrown(ctx, scene, state, rnd);
  if (scene.id === 'mill') paintMill(ctx, scene, state, rnd);
  if (scene.id === 'loft') paintLoft(ctx, scene, state, rnd);
  if (scene.id === 'postoffice') paintPostOffice(ctx, scene, state, rnd);
  if (scene.id === 'pond') paintPond(ctx, scene, state, rnd);
  if (scene.id === 'beetree') paintBeeTree(ctx, scene, state, rnd);
  if (scene.id === 'hillroad') paintHillRoad(ctx, scene, state, rnd);
  if (scene.id === 'nutstore') paintNutStore(ctx, scene, state, rnd);
  if (scene.id === 'falls') paintFalls(ctx, scene, state, rnd);
  lostButtons(ctx, scene, state);
  paperGrain(ctx, W, SCENE_H, mulberry32(99));
}

// Mr Beetle's lost waistcoat buttons: a small brass glint where each one lies
// (positions match the button hotspots), gone once Pip picks it up.
function lostButtons(ctx, scene, state) {
  const spots = { market: ['button1', 300, 560], mill: ['button2', 1120, 548], crown: ['button3', 1000, 566] };
  const s = spots[scene.id];
  if (!s || state.flags[s[0]]) return;
  const [, x, y] = s;
  glow(ctx, x, y, 22, '#ffe9a8', 0.5);
  ctx.fillStyle = '#d9a23a'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(x, y, 9, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = PAL.ink;
  for (const [dx, dy] of [[-2.5, -1.5], [2.5, -1.5], [-2.5, 2], [2.5, 2]]) { ctx.beginPath(); ctx.arc(x + dx, y + dy, 1.1, 0, Math.PI * 2); ctx.fill(); }
}

// Wooden planks for an interior: a back wall of boards and a floor.
function planksRoom(ctx, scene, rnd, wall, floor) {
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, SCENE_H);
  ctx.strokeStyle = 'rgba(43,33,34,0.35)'; ctx.lineWidth = 2.5;
  for (let x = 0; x < W; x += 74) inkLine(ctx, [[x + rnd() * 6, 0], [x + rnd() * 6, scene.groundY]], rnd, 1.2);
  ctx.fillStyle = 'rgba(43,33,34,0.4)';
  for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.ellipse(rnd() * W, rnd() * scene.groundY, 6, 3, 0, 0, Math.PI * 2); ctx.fill(); }
  wash(ctx, 0, 0, W, scene.groundY, '#3a2418', rnd, 12, 0.25);
  ctx.fillStyle = floor;
  ctx.fillRect(0, scene.groundY, W, SCENE_H - scene.groundY);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  inkLine(ctx, [[0, scene.groundY], [W, scene.groundY]], rnd, 1);
  ctx.lineWidth = 1.6;
  for (let y = scene.groundY + 30; y < SCENE_H; y += 34) inkLine(ctx, [[0, y], [W, y + rnd() * 4]], rnd, 1);
}

// The Acorn Post Office: Pip's own office inside a hollow stump — the
// pigeonholes, the big map of the wood, the stamp desk, lost property, and a
// kettle on the stove.
function paintPostOffice(ctx, scene, state, rnd) {
  planksRoom(ctx, scene, rnd, '#9a6a44', '#6a4b35');
  // Round door back out to the market, left.
  ctx.fillStyle = '#5a3e2a';
  ctx.beginPath(); ctx.ellipse(110, 420, 70, 90, 0, Math.PI, 0); ctx.lineTo(180, 500); ctx.lineTo(40, 500); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.stroke();
  ctx.fillStyle = '#2e2b52';
  ctx.beginPath(); ctx.arc(110, 380, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = PAL.snow;
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(98 + rnd() * 24, 368 + rnd() * 24, 1.8, 0, Math.PI * 2); ctx.fill(); }
  // The calendar: tonight circled in red.
  inkShape(ctx, [[150, 120], [280, 120], [280, 280], [150, 280]], rnd, '#f4ead4', PAL.ink, 0.8, 2.5);
  ctx.fillStyle = PAL.accent; ctx.fillRect(150, 120, 130, 30);
  ctx.fillStyle = '#fff3d6'; ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('DECEMBER', 215, 136);
  ctx.fillStyle = PAL.ink; ctx.font = '11px Georgia, serif';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) ctx.fillText(String(r * 5 + c + 1), 166 + c * 24, 170 + r * 26);
  ctx.strokeStyle = PAL.accent; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(238, 222, 14, 11, 0, 0, Math.PI * 2); ctx.stroke();
  // Pigeonholes: six by four, a few still holding a stray card.
  inkShape(ctx, [[380, 110], [760, 110], [760, 330], [380, 330]], rnd, '#6a4b35', PAL.ink, 1, 3);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
    const x = 388 + c * 62, y = 118 + r * 52;
    inkShape(ctx, [[x, y], [x + 54, y], [x + 54, y + 44], [x, y + 44]], rnd, '#3a2a22', PAL.ink, 0.4, 1.6);
    if (rnd() < 0.3) inkShape(ctx, [[x + 8, y + 22], [x + 44, y + 18], [x + 46, y + 40], [x + 10, y + 42]], rnd, '#f3e6c6', PAL.ink, 0.4, 1.2);
  }
  ctx.fillStyle = '#e3b341'; ctx.font = 'bold 12px Georgia, serif';
  ['MARKET', 'WILLOW', 'MILL', 'OAK', 'HILL', 'POND'].forEach((t, i) => ctx.fillText(t, 415 + i * 62, 104));
  // The big map of the wood: every place Pip's round goes, linked by paths.
  inkShape(ctx, [[820, 90], [1120, 86], [1124, 300], [818, 304]], rnd, '#efe0b8', PAL.ink, 1, 3);
  wash(ctx, 826, 96, 290, 200, '#c9a86a', rnd, 8, 0.25);
  const places = [
    ['POST', 860, 250], ['MARKET', 900, 210], ['WILLOW', 860, 160], ['MILL', 900, 120], ['LOFT', 960, 110],
    ['POND', 830, 120], ['BEES', 840, 200], ['OAK', 1000, 220], ['HOLLOW', 1040, 180], ['CROWN', 1060, 120],
    ['HILL', 1060, 260], ['NUTS', 1095, 220],
  ];
  ctx.strokeStyle = 'rgba(122,46,34,0.8)'; ctx.lineWidth = 2; ctx.setLineDash([5, 5]);
  for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 4], [2, 5], [5, 6], [1, 7], [7, 8], [8, 9], [7, 10], [10, 11]]) {
    ctx.beginPath(); ctx.moveTo(places[a][1], places[a][2]); ctx.lineTo(places[b][1], places[b][2]); ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.font = 'bold 10px Georgia, serif';
  for (const [t, x, y] of places) {
    ctx.fillStyle = PAL.accent; ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PAL.ink; ctx.fillText(t, x, y - 11);
  }
  // A tiny oak drawn where the Old Oak stands.
  ctx.fillStyle = PAL.mossDark; ctx.beginPath(); ctx.arc(1000, 236, 9, 0, Math.PI * 2); ctx.fill();
  // The counter: the stamp desk with a scale, an ink pad and the snowflake stamp.
  inkShape(ctx, [[340, 400], [920, 400], [920, 500], [340, 500]], rnd, '#7a4a2e', PAL.ink, 1.2, 3);
  inkShape(ctx, [[330, 388], [930, 388], [930, 402], [330, 402]], rnd, '#a8743f', PAL.ink, 0.6, 2.5);
  ctx.strokeStyle = 'rgba(43,33,34,0.4)'; ctx.lineWidth = 2;
  for (const x of [480, 640, 800]) inkLine(ctx, [[x, 410], [x, 492]], rnd, 0.6);
  // Scale.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  inkLine(ctx, [[450, 388], [450, 340]], rnd, 0.2);
  inkLine(ctx, [[414, 340], [486, 340]], rnd, 0.2);
  for (const sx of [414, 486]) {
    ctx.fillStyle = '#c9a24a';
    ctx.beginPath(); ctx.ellipse(sx, 356, 18, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    inkLine(ctx, [[sx, 340], [sx - 12, 354]], rnd, 0.1);
    inkLine(ctx, [[sx, 340], [sx + 12, 354]], rnd, 0.1);
  }
  inkShape(ctx, [[474, 352], [498, 352], [498, 340], [474, 340]], rnd, '#c99a5a', PAL.ink, 0.3, 1.5);
  // Ink pad and stamp (the stamp goes once Pip takes it).
  inkShape(ctx, [[580, 386], [640, 386], [640, 374], [580, 374]], rnd, '#3a3a5a', PAL.ink, 0.3, 2);
  if (!state.flags.hasStamp) {
    inkShape(ctx, [[656, 386], [688, 386], [684, 370], [660, 370]], rnd, '#8c4a2f', PAL.ink, 0.3, 2);
    ctx.fillStyle = '#c8463a'; ctx.beginPath(); ctx.arc(672, 358, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#fff3d6'; ctx.lineWidth = 1.5;
    for (let k = 0; k < 3; k++) { const a = k * Math.PI / 3; inkLine(ctx, [[672 - Math.cos(a) * 6, 358 - Math.sin(a) * 6], [672 + Math.cos(a) * 6, 358 + Math.sin(a) * 6]], rnd, 0); }
  }
  // Letters in a tray on the counter, and a post bell.
  inkShape(ctx, [[740, 388], [840, 388], [836, 372], [744, 372]], rnd, '#5a3e2a', PAL.ink, 0.3, 2);
  for (let i = 0; i < 4; i++) inkShape(ctx, [[750 + i * 20, 374], [776 + i * 20, 370], [778 + i * 20, 358], [752 + i * 20, 362]], rnd, '#f3e6c6', PAL.ink, 0.3, 1.2);
  // Lost property: an open crate with a pair of mittens peeking out.
  inkShape(ctx, [[960, 410], [1120, 410], [1112, 500], [968, 500]], rnd, '#a8743f', PAL.ink, 1, 3);
  ctx.strokeStyle = 'rgba(43,33,34,0.5)'; ctx.lineWidth = 2;
  inkLine(ctx, [[964, 440], [1116, 440]], rnd, 0.4); inkLine(ctx, [[966, 470], [1114, 470]], rnd, 0.4);
  ctx.fillStyle = PAL.ink; ctx.font = 'bold 12px Georgia, serif';
  ctx.fillText('LOST PROPERTY', 1040, 456);
  inkShape(ctx, [[1000, 412], [1010, 380], [1030, 384], [1026, 412]], rnd, '#6f8a3a', PAL.ink, 0.3, 1.5); // a cap
  if (!state.flags.hasMittens) {
    for (const mx of [1060, 1086]) {
      inkShape(ctx, [[mx - 10, 412], [mx - 12, 388], [mx, 380], [mx + 10, 388], [mx + 10, 412]], rnd, '#d9822b', PAL.ink, 0.3, 1.8);
      ctx.strokeStyle = '#fff3d6'; ctx.lineWidth = 1.5; inkLine(ctx, [[mx - 8, 404], [mx + 8, 404]], rnd, 0);
    }
  }
  // The stove and kettle at the right, steam curling.
  inkShape(ctx, [[1160, 380], [1250, 380], [1250, 500], [1160, 500]], rnd, '#4a3a3a', PAL.ink, 1, 3);
  glow(ctx, 1205, 460, 40, '#ff9a3c', 0.6);
  ctx.fillStyle = '#ffb04a'; ctx.beginPath(); ctx.arc(1205, 460, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7d8a96'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(1205, 360, 34, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  inkLine(ctx, [[1238, 356], [1262, 340]], rnd, 0.3);
  ctx.strokeStyle = 'rgba(255,248,230,0.75)'; ctx.lineWidth = 2.5;
  for (const sx of [1258, 1266]) inkLine(ctx, [[sx, 334], [sx - 6, 318], [sx + 3, 302], [sx - 3, 286]], rnd, 0.6);
  // Hanging glowcap lamp and its light.
  inkLine(ctx, [[640, 0], [640, 44]], rnd, 0.4);
  glow(ctx, 640, 60, 130, '#9be7d8', 0.35);
  ctx.fillStyle = '#b8f3e6'; ctx.beginPath(); ctx.ellipse(640, 58, 26, 17, 0, Math.PI, 0); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  // A rag rug and post sacks on the floor.
  ctx.fillStyle = '#2f5a6c'; ctx.beginPath(); ctx.ellipse(640, 570, 260, 34, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = '#e3b341'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(640, 570, 220, 24, 0, 0, Math.PI * 2); ctx.stroke();
  for (const [sx, sy] of [[260, 520], [1150, 530]]) {
    inkShape(ctx, [[sx - 40, sy + 40], [sx + 40, sy + 40], [sx + 30, sy - 20], [sx - 30, sy - 20]], rnd, '#c9a86a', PAL.ink, 1, 2.5);
    ctx.fillStyle = PAL.accent; ctx.font = 'bold 11px Georgia, serif'; ctx.fillText('A·P', sx, sy + 12);
  }
  postOfficeDetail(ctx, scene, state, rnd);
}

// The Post Office's lived-in clutter: a cuckoo clock over the counter, a
// stack of string-tied parcels and a stool on the floor, stray letters, a
// broom, a pinned row of picture postcards and a little window on the snow.
function postOfficeDetail(ctx, scene, state, rnd) {
  // A cuckoo clock between the calendar and the pigeonholes.
  inkShape(ctx, [[300, 170], [360, 170], [360, 250], [300, 250]], rnd, '#7a4a2e', PAL.ink, 0.6, 2.5);
  inkShape(ctx, [[292, 172], [330, 140], [368, 172]], rnd, '#5a3e2a', PAL.ink, 0.4, 2.5);
  ctx.fillStyle = '#f4ead4'; ctx.beginPath(); ctx.arc(330, 204, 20, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
  // Hands nearly at midnight.
  inkLine(ctx, [[330, 204], [328, 188]], rnd, 0.1); inkLine(ctx, [[330, 204], [322, 190]], rnd, 0.1);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
  for (const px of [318, 342]) { inkLine(ctx, [[px, 250], [px, 296]], rnd, 0.2); ctx.fillStyle = '#c9a24a'; ctx.beginPath(); ctx.ellipse(px, 302, 5, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
  // A row of postcards pinned along the beam under the map.
  for (let i = 0; i < 5; i++) {
    const x = 830 + i * 58, y = 318 + (i % 2) * 6, tilt = (rnd() - 0.5) * 0.2;
    ctx.save(); ctx.translate(x + 22, y + 15); ctx.rotate(tilt);
    inkShape(ctx, [[-22, -15], [22, -15], [22, 15], [-22, 15]], rnd, ['#f3e6c6', '#cfe1ea', '#f2d0c0', '#e1ecc8', '#f3e6c6'][i], PAL.ink, 0.3, 1.4);
    ctx.fillStyle = ['#7a9a4e', '#2f5a6c', '#c8463a', '#e3a52a', '#6a4f7c'][i];
    ctx.beginPath(); ctx.arc(-8, 2, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PAL.accent; ctx.beginPath(); ctx.arc(0, -15, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // A stack of parcels tied with string, on the floor right of the rug.
  for (const [x, y, w, h, c] of [[920, 588, 90, 40, '#c9a86a'], [930, 552, 70, 36, '#b8925a'], [946, 524, 44, 28, '#d9b47a']]) {
    inkShape(ctx, [[x, y + h], [x + w, y + h], [x + w, y], [x, y]], rnd, c, PAL.ink, 0.5, 2.2);
    ctx.strokeStyle = PAL.accent; ctx.lineWidth = 2;
    inkLine(ctx, [[x + w / 2, y], [x + w / 2, y + h]], rnd, 0.1); inkLine(ctx, [[x, y + h / 2], [x + w, y + h / 2]], rnd, 0.1);
  }
  // A three-legged stool with a mug on it.
  inkShape(ctx, [[1030, 560], [1110, 560], [1104, 548], [1036, 548]], rnd, '#a8743f', PAL.ink, 0.4, 2.2);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3;
  for (const [a, b] of [[1042, 1032], [1070, 1070], [1098, 1108]]) inkLine(ctx, [[a, 560], [b, 610]], rnd, 0.3);
  inkShape(ctx, [[1058, 548], [1080, 548], [1078, 526], [1060, 526]], rnd, '#2f5a6c', PAL.ink, 0.2, 1.8);
  ctx.strokeStyle = 'rgba(255,248,230,0.7)'; ctx.lineWidth = 2;
  inkLine(ctx, [[1068, 522], [1064, 508], [1070, 496]], rnd, 0.4);
  // Stray letters dropped on the floor, and a broom by the door.
  for (const [x, y, a] of [[420, 612], [560, 620], [820, 608], [700, 624], [190, 612]].map(([x, y]) => [x, y, (rnd() - 0.5) * 0.8])) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a);
    inkShape(ctx, [[-16, -10], [16, -10], [16, 10], [-16, 10]], rnd, '#f3e6c6', PAL.ink, 0.3, 1.4);
    ctx.strokeStyle = 'rgba(43,33,34,0.6)'; ctx.lineWidth = 1;
    inkLine(ctx, [[-16, -10], [0, 2], [16, -10]], rnd, 0.1);
    ctx.fillStyle = PAL.accent; ctx.fillRect(8, -8, 6, 6);
    ctx.restore();
  }
  ctx.strokeStyle = PAL.bark; ctx.lineWidth = 5;
  inkLine(ctx, [[196, 330], [222, 486]], rnd, 0.3);
  inkShape(ctx, [[206, 486], [240, 486], [252, 516], [196, 516]], rnd, '#d9b46a', PAL.ink, 0.4, 2);
  // A little round window onto the snowy market, above the stove.
  glow(ctx, 1205, 230, 50, '#c9d6f0', 0.35);
  ctx.fillStyle = '#2e2b52'; ctx.beginPath(); ctx.arc(1205, 230, 34, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = PAL.snow;
  for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.arc(1180 + rnd() * 50, 204 + rnd() * 52, 1.8, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#f2c84b'; ctx.beginPath(); ctx.arc(1190, 244, 4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5a3e2a'; ctx.lineWidth = 3;
  inkLine(ctx, [[1171, 230], [1239, 230]], rnd, 0.1); inkLine(ctx, [[1205, 196], [1205, 264]], rnd, 0.1);
}

// The Lily Pond: below the willow, a round pond with drifting lily pads, a
// reed bed, a little jetty and glowcaps on the near bank; the Bee Tree stands
// across the water.
function paintPond(ctx, scene, state, rnd) {
  sky(ctx, scene, rnd);
  farTrunks(ctx, scene, rnd);
  // The Bee Tree on the far bank: a huge trunk with a golden hive window.
  inkShape(ctx, [[560, 0], [720, 0], [740, 250], [540, 250]], rnd, '#5a4030', PAL.ink, 2, 2.5);
  glow(ctx, 640, 150, 50, PAL.glowWarm, 0.6);
  ctx.fillStyle = '#f2c84b'; ctx.beginPath(); ctx.ellipse(640, 150, 22, 28, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
  // Far bank.
  ctx.fillStyle = PAL.mossDark;
  ctx.beginPath(); ctx.moveTo(0, 250);
  for (let x = 0; x <= W; x += 64) ctx.lineTo(x, 244 + rnd() * 14);
  ctx.lineTo(W, 300); ctx.lineTo(0, 300); ctx.closePath(); ctx.fill();
  // The pond water, with reflections and ice creeping in from the edges.
  const g = ctx.createLinearGradient(0, 280, 0, 520);
  g.addColorStop(0, '#4a5f86'); g.addColorStop(1, '#2f4a66');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.moveTo(0, 290); ctx.quadraticCurveTo(640, 260, W, 290); ctx.lineTo(W, 520); ctx.quadraticCurveTo(640, 540, 0, 520); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.strokeStyle = 'rgba(220,235,250,0.35)'; ctx.lineWidth = 2;
  for (let i = 0; i < 14; i++) { const y = 310 + rnd() * 190, x = rnd() * W; inkLine(ctx, [[x, y], [x + 60 + rnd() * 60, y]], rnd, 0.6); }
  ctx.fillStyle = 'rgba(247,246,240,0.7)';
  ctx.beginPath(); ctx.ellipse(330, 350, 100, 22, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(1180, 320, 110, 18, 0, 0, Math.PI * 2); ctx.fill();
  // The moon's reflection.
  ctx.fillStyle = 'rgba(251,240,207,0.45)';
  ctx.beginPath(); ctx.ellipse(scene.sky.moonX, 420, 30, 8, 0, 0, Math.PI * 2); ctx.fill();
  // Lily pads: scattered until Pip poles them into a line with the reed.
  const pads = state.flags.padBridge
    ? [[420, 470], [500, 430], [570, 395], [640, 360], [700, 325], [650, 295]]
    : [[430, 450], [540, 370], [620, 430], [760, 390], [860, 420], [700, 330]];
  for (const [px, py] of pads) {
    ctx.fillStyle = '#5f8a3c';
    ctx.beginPath(); ctx.ellipse(px, py, 44, 16, 0, 0.2, Math.PI * 2 - 0.2); ctx.lineTo(px, py); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = '#3f5a2a'; ctx.lineWidth = 1.2; inkLine(ctx, [[px, py], [px - 30, py + 4]], rnd, 0.3);
  }
  // One lily flower, pink, on the biggest pad.
  for (let k = 0; k < 6; k++) {
    const a = k * Math.PI / 3;
    inkShape(ctx, [[pads[1][0], pads[1][1] - 6], [pads[1][0] + Math.cos(a) * 14, pads[1][1] - 6 + Math.sin(a) * 6 - 8], [pads[1][0] + Math.cos(a + 0.4) * 10, pads[1][1] - 4]], rnd, '#f2b6c8', PAL.ink, 0.2, 1.2);
  }
  // The reed bed at the left, tall and brown-tipped.
  ctx.strokeStyle = '#6f8a3a'; ctx.lineWidth = 4;
  for (let i = 0; i < 22; i++) {
    const x = 70 + rnd() * 150, top = 300 + rnd() * 60;
    inkLine(ctx, [[x, 500], [x + (rnd() - 0.5) * 20, top]], rnd, 1);
    if (rnd() < 0.5) {
      ctx.fillStyle = '#7a4a2e'; ctx.beginPath(); ctx.ellipse(x, top + 14, 5, 14, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  // The jetty at the right: three plank legs and a lantern post.
  inkShape(ctx, [[960, 420], [1200, 410], [1200, 440], [960, 448]], rnd, PAL.barkLight, PAL.ink, 1, 2.5);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3;
  for (const lx of [990, 1080, 1170]) inkLine(ctx, [[lx, 440], [lx, 500]], rnd, 0.4);
  ctx.strokeStyle = 'rgba(43,33,34,0.4)'; ctx.lineWidth = 1.5;
  for (const lx of [1020, 1060, 1110, 1150]) inkLine(ctx, [[lx, 414], [lx - 2, 444]], rnd, 0.2);
  // A dragonfly carrying a glow-bead, hovering over the water.
  glow(ctx, 770, 270, 28, '#9be7d8', 0.6);
  ctx.fillStyle = 'rgba(200,235,250,0.7)'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.2;
  for (const [dx, dy] of [[-14, -6], [14, -6], [-12, 4], [12, 4]]) { ctx.beginPath(); ctx.ellipse(770 + dx, 268 + dy, 13, 4, dx > 0 ? 0.3 : -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
  ctx.strokeStyle = '#2f5a6c'; ctx.lineWidth = 3; inkLine(ctx, [[770, 262], [770, 290]], rnd, 0.1);
  // The near bank: frosty moss where Pip walks.
  ctx.fillStyle = PAL.moss;
  ctx.beginPath(); ctx.moveTo(0, 505);
  for (let x = 0; x <= W; x += 64) ctx.lineTo(x, 505 + (rnd() - 0.5) * 14);
  ctx.lineTo(W, SCENE_H); ctx.lineTo(0, SCENE_H); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  wash(ctx, 0, 505, W, SCENE_H - 505, PAL.mossDark, rnd, 10, 0.35);
  ctx.fillStyle = 'rgba(247,246,240,0.6)';
  for (let i = 0; i < 40; i++) { ctx.beginPath(); ctx.arc(rnd() * W, 512 + rnd() * 110, 2 + rnd() * 2, 0, Math.PI * 2); ctx.fill(); }
  // Glowcaps on the bank (one taken once Pip has it).
  glowcaps(ctx, 335, 505, rnd);
  // A bottle bobbing at the edge, a letter rolled inside.
  if (!state.flags.hasBottle) {
    ctx.save(); ctx.translate(900, 478); ctx.rotate(-0.4);
    inkShape(ctx, [[-30, -10], [18, -12], [30, -5], [30, 5], [18, 12], [-30, 10]], rnd, 'rgba(150,200,170,0.8)', PAL.ink, 0.3, 2);
    inkShape(ctx, [[30, -4], [40, -4], [40, 4], [30, 4]], rnd, '#a8743f', PAL.ink, 0.2, 1.5);
    inkShape(ctx, [[-20, -6], [10, -6], [10, 6], [-20, 6]], rnd, '#f3e6c6', PAL.ink, 0.2, 1);
    ctx.restore();
  }
  pondDetail(ctx, scene, state, rnd);
  fireflies(ctx, rnd, 10, { x: 100, y: 120, w: 1080, h: 200 });
  earlyFlakes(ctx, rnd, 34);
}

// The Lily Pond's near and far detail: pink water lilies on the pads, a
// leaf boat tied at the jetty, rushes on the far bank, bank stones, ferns
// and frosted clover in the foreground, and a heron's feather in the reeds.
function pondDetail(ctx, scene, state, rnd) {
  // Water lilies, pink, on a few of the pads.
  for (const [x, y] of [[690, 318], [610, 425], [770, 382], [430, 440]]) {
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3;
      ctx.fillStyle = k % 2 ? '#f2b6c8' : '#e58fae';
      ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * 6, y - 4 + Math.sin(a) * 3, 7, 3.5, a, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = PAL.ink; ctx.lineWidth = 0.8; ctx.stroke();
    }
    ctx.fillStyle = '#f2c84b'; ctx.beginPath(); ctx.arc(x, y - 5, 3, 0, Math.PI * 2); ctx.fill();
  }
  // Rushes along the far bank.
  ctx.strokeStyle = '#3f5a2a'; ctx.lineWidth = 2;
  for (let i = 0; i < 40; i++) {
    const x = 20 + i * 31 + rnd() * 10;
    if (x > 520 && x < 760) continue; // the Bee Tree's trunk stands there
    inkLine(ctx, [[x, 292], [x + (rnd() - 0.5) * 8, 262 - rnd() * 18]], rnd, 0.5);
  }
  // A leaf boat tied to the jetty post.
  ctx.save(); ctx.translate(1200, 470);
  inkShape(ctx, [[-44, 0], [44, 0], [30, 14], [-30, 14]], rnd, '#7a9a4e', PAL.ink, 0.5, 2);
  ctx.strokeStyle = '#3f5a2a'; ctx.lineWidth = 1.5; inkLine(ctx, [[-36, 6], [36, 6]], rnd, 0.2);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; inkLine(ctx, [[0, 0], [0, -40]], rnd, 0.2);
  inkShape(ctx, [[2, -38], [26, -14], [2, -10]], rnd, '#f3e6c6', PAL.ink, 0.3, 1.5);
  ctx.restore();
  ctx.strokeStyle = '#a8743f'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(1170, 470); ctx.quadraticCurveTo(1176, 486, 1172, 498); ctx.stroke();
  // Bank stones along the water's edge.
  for (const [x, w] of [[60, 40], [210, 30], [470, 46], [560, 26], [720, 38], [1060, 34]]) {
    inkShape(ctx, [[x - w / 2, 512], [x - w / 3, 498], [x + w / 3, 497], [x + w / 2, 510]], rnd, '#9a96a8', PAL.ink, 0.6, 2);
    ctx.fillStyle = PAL.snow; ctx.beginPath(); ctx.ellipse(x, 499, w / 3, 3, 0, 0, Math.PI * 2); ctx.fill();
  }
  // A heron's grey feather caught in the reeds.
  ctx.save(); ctx.translate(250, 330); ctx.rotate(0.6);
  inkShape(ctx, [[0, -26], [7, -10], [5, 20], [-5, 20], [-7, -10]], rnd, '#c9c6d6', PAL.ink, 0.4, 1.4);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1; inkLine(ctx, [[0, -24], [0, 28]], rnd, 0.1);
  ctx.restore();
  // Ferns at both near corners, and frosted clover across the bank.
  for (const [fx, d] of [[30, 1], [1250, -1], [620, 1]]) {
    ctx.strokeStyle = '#3f5a2a'; ctx.lineWidth = 2.5;
    for (let k = 0; k < 4; k++) {
      const tip = [fx + d * (30 + k * 18), 560 - k * 14];
      inkLine(ctx, [[fx, 636], [fx + d * (10 + k * 8), 600 - k * 8], tip], rnd, 0.8);
      for (let j = 1; j < 6; j++) {
        const t = j / 6, px = fx + (tip[0] - fx) * t, py = 636 + (tip[1] - 636) * t;
        ctx.fillStyle = '#5d7a3a'; ctx.beginPath(); ctx.ellipse(px + 6, py - 4, 8, 3, -0.6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(px - 6, py - 4, 8, 3, 0.6, 0, Math.PI * 2); ctx.fill();
      }
    }
  }
  for (let i = 0; i < 30; i++) {
    const cx = 80 + rnd() * 1100, cy = 560 + rnd() * 66;
    ctx.fillStyle = i % 2 ? '#7a9a4e' : '#5d7a3a';
    for (let k = 0; k < 3; k++) { const a = k * 2.1; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 6, cy + Math.sin(a) * 4, 5, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = 'rgba(247,246,240,0.7)'; ctx.beginPath(); ctx.arc(cx, cy - 3, 2.5, 0, Math.PI * 2); ctx.fill();
  }
}

// The Bee Tree: a great hollow trunk with a round hive door and a honeycomb
// window, frosted clover at its roots, and Queen Clover's notice board.
function paintBeeTree(ctx, scene, state, rnd) {
  sky(ctx, scene, rnd);
  farTrunks(ctx, scene, rnd);
  // The trunk fills the middle of the frame.
  inkShape(ctx, [[420, 0], [1160, 0], [1200, scene.groundY + 20], [380, scene.groundY + 20]], rnd, '#6a4b35', PAL.ink, 3, 3);
  ctx.strokeStyle = PAL.barkDark; ctx.lineWidth = 3;
  for (let i = 0; i < 12; i++) { const x = 440 + i * 62 + rnd() * 20; inkLine(ctx, [[x, 0], [x + (rnd() - 0.5) * 30, scene.groundY]], rnd, 3); }
  wash(ctx, 400, 0, 780, scene.groundY, PAL.barkDark, rnd, 10, 0.3);
  // Roots spreading into the moss.
  for (const [x, d] of [[400, -1], [470, -1], [1110, 1], [1180, 1]]) inkShape(ctx, [[x, scene.groundY - 10], [x + d * 90, scene.groundY + 30], [x + d * 30, scene.groundY + 30]], rnd, PAL.bark, PAL.ink, 1, 2.5);
  // Honey drips down the bark from the comb window.
  ctx.fillStyle = '#e3a52a';
  for (const [x, l] of [[930, 80], [990, 120], [1050, 60]]) { ctx.beginPath(); ctx.roundRect(x, 290, 10, l, 5); ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5; ctx.stroke(); }
  // The honeycomb window: hexagon cells glowing gold.
  glow(ctx, 990, 220, 120, PAL.glowWarm, 0.5);
  inkShape(ctx, [[900, 140], [1080, 140], [1080, 300], [900, 300]], rnd, '#5a3e2a', PAL.ink, 1, 3);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) {
    const hx = 918 + c * 30 + (r % 2) * 15, hy = 156 + r * 26;
    if (hx > 1070) continue;
    const pts = [];
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + Math.PI / 6; pts.push([hx + Math.cos(a) * 14, hy + Math.sin(a) * 14]); }
    inkShape(ctx, pts, rnd, rnd() < 0.7 ? '#f2c84b' : '#e3a52a', PAL.ink, 0.2, 1.4);
  }
  // The hive door: a round wax-sealed door, frosted shut until Queen Clover is warm.
  ctx.fillStyle = state.flags.beeWarm ? '#f2c84b' : '#c9b48a';
  ctx.beginPath(); ctx.ellipse(610, 245, 62, 58, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.stroke();
  ctx.strokeStyle = '#8c6a2a'; ctx.lineWidth = 2;
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; inkLine(ctx, [[610, 245], [610 + Math.cos(a) * 58, 245 + Math.sin(a) * 54]], rnd, 0.3); }
  if (!state.flags.beeWarm) {
    ctx.fillStyle = 'rgba(247,246,240,0.8)';
    for (let i = 0; i < 18; i++) { const a = rnd() * Math.PI * 2; ctx.beginPath(); ctx.arc(610 + Math.cos(a) * 56, 245 + Math.sin(a) * 52, 3 + rnd() * 3, 0, Math.PI * 2); ctx.fill(); }
  } else {
    glow(ctx, 610, 245, 80, PAL.glowWarm, 0.5);
  }
  // The landing ledge under the door.
  inkShape(ctx, [[540, 312], [690, 312], [680, 326], [550, 326]], rnd, PAL.barkLight, PAL.ink, 0.6, 2.5);
  // Queen Clover's notice board.
  inkShape(ctx, [[360, 262], [480, 260], [482, 338], [362, 340]], rnd, '#f3e6c6', PAL.ink, 0.8, 2.5);
  ctx.fillStyle = PAL.ink; ctx.font = 'bold 12px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('THE BEE TREE', 421, 280);
  ctx.font = '11px Georgia, serif';
  ctx.fillText('Q. CLOVER', 421, 298);
  ctx.fillText('honey by', 421, 314);
  ctx.fillText('appointment', 421, 328);
  // Moss floor with frosted clover.
  moss(ctx, scene, rnd);
  for (let i = 0; i < 14; i++) {
    const cx = 160 + rnd() * 200, cy = 490 + rnd() * 40;
    ctx.fillStyle = '#7a9a4e';
    for (let k = 0; k < 3; k++) { const a = k * 2.1; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 7, cy + Math.sin(a) * 5, 6, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = 'rgba(247,246,240,0.75)'; ctx.beginPath(); ctx.arc(cx, cy - 3, 3, 0, Math.PI * 2); ctx.fill();
  }
  // A few sleepy bees on the ledge, wrapped in petals.
  for (const bx of [560, 670]) {
    ctx.fillStyle = '#f2c84b'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(bx, 304, 10, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = PAL.ink; ctx.fillRect(bx - 2, 297, 3, 14);
    ctx.fillStyle = '#f2b6c8'; ctx.beginPath(); ctx.ellipse(bx + 6, 300, 8, 5, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  beeTreeDetail(ctx, scene, state, rnd);
  fireflies(ctx, rnd, 8, { x: 60, y: 100, w: 340, h: 300 });
  earlyFlakes(ctx, rnd, 40);
}

// One small worker bee in flight, wings up (also used for the bees around
// the comb window and the straw skep).
function littleBee(ctx, x, y, s, tilt) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(235,240,255,0.85)'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.ellipse(-3, -8, 6, 4, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(4, -8, 6, 4, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#f2c84b'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(0, 0, 9, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = PAL.ink; ctx.fillRect(-3, -5, 2.5, 10); ctx.fillRect(2, -5, 2.5, 10);
  ctx.beginPath(); ctx.arc(9, -1, 3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// The Bee Tree's lived-in detail: ivy up the bark, two little lit hex
// windows, bee bunting, a wax lantern by the door, a honey bucket catching
// the drips, jars for sale, a straw skep on a stump among foxgloves, bees in
// flight, and a frosted flower bank in the foreground.
function beeTreeDetail(ctx, scene, state, rnd) {
  const g = scene.groundY;
  // Ivy climbing the right edge of the trunk (clear of the notice board).
  ctx.strokeStyle = '#3f5a2a'; ctx.lineWidth = 3;
  const ivy = [];
  for (let y = g - 10; y > 20; y -= 30) ivy.push([1168 + Math.sin(y / 40) * 10 - (g - y) * 0.03, y]);
  inkLine(ctx, ivy, rnd, 1.5);
  for (const [x, y] of ivy) for (const d of [-1, 1]) {
    ctx.fillStyle = rnd() < 0.5 ? '#5d7a3a' : '#7a9a4e';
    ctx.beginPath(); ctx.ellipse(x + d * 11, y - 6, 9, 5, d * 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1; ctx.stroke();
  }
  // Bark knots and moss patches.
  for (const [x, y, r] of [[530, 400, 22], [880, 60, 18], [1130, 400, 20], [700, 120, 14]]) {
    inkShape(ctx, [[x - r, y], [x, y - r * 0.7], [x + r, y], [x, y + r * 0.7]], rnd, PAL.barkDark, PAL.ink, 2, 2);
    ctx.fillStyle = '#3a2618'; ctx.beginPath(); ctx.ellipse(x, y, r * 0.45, r * 0.3, 0, 0, Math.PI * 2); ctx.fill();
  }
  for (const [x, y] of [[470, 460], [1150, 450], [860, 470]]) wash(ctx, x - 40, y - 14, 80, 26, '#5d7a3a', rnd, 6, 0.55);
  // Two little hexagon windows high on the trunk, lit from inside.
  for (const [hx, hy] of [[540, 96], [780, 70]]) {
    glow(ctx, hx, hy, 50, PAL.glowWarm, 0.55);
    const pts = [];
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; pts.push([hx + Math.cos(a) * 22, hy + Math.sin(a) * 22]); }
    inkShape(ctx, pts, rnd, '#ffd77a', PAL.ink, 0.4, 2.5);
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
    inkLine(ctx, [[hx - 20, hy], [hx + 20, hy]], rnd, 0.2); inkLine(ctx, [[hx, hy - 19], [hx, hy + 19]], rnd, 0.2);
    ctx.fillStyle = PAL.snow; ctx.beginPath(); ctx.ellipse(hx, hy - 22, 20, 5, 0, 0, Math.PI * 2); ctx.fill();
  }
  // Bee-striped bunting strung across the trunk, left of the comb window.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(500, 128); ctx.quadraticCurveTo(690, 168, 880, 124); ctx.stroke();
  for (let i = 0; i < 10; i++) {
    const t = (i + 0.5) / 10, x = 500 + t * 380, y = 128 + Math.sin(t * Math.PI) * 20 - t * 4;
    inkShape(ctx, [[x - 10, y], [x + 10, y], [x, y + 20]], rnd, i % 2 ? '#f2c84b' : '#2b2122', PAL.ink, 0.3, 1.3);
  }
  // A wax lantern on a peg beside the hive door.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  inkLine(ctx, [[690, 180], [714, 180], [714, 196]], rnd, 0.2);
  glow(ctx, 714, 220, 46, PAL.glowWarm, 0.7);
  inkShape(ctx, [[702, 196], [726, 196], [730, 236], [698, 236]], rnd, '#ffe7a0', PAL.ink, 0.4, 2);
  ctx.fillStyle = '#e3a52a'; ctx.beginPath(); ctx.ellipse(714, 222, 4, 8, 0, 0, Math.PI * 2); ctx.fill();
  // A honey bucket catching the longest drip, and jars for sale beside it.
  inkShape(ctx, [[966, 432], [1014, 432], [1008, 476], [972, 476]], rnd, '#b07a3a', PAL.ink, 0.5, 2.5);
  ctx.fillStyle = '#f2c84b'; ctx.beginPath(); ctx.ellipse(990, 434, 24, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(990, 432, 26, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  for (const [jx, s] of [[1048, 1], [1086, 0.85], [1120, 1.1]]) {
    inkShape(ctx, [[jx - 14 * s, 478], [jx + 14 * s, 478], [jx + 15 * s, 446], [jx - 15 * s, 446]], rnd, '#e3a52a', PAL.ink, 0.4, 2);
    inkShape(ctx, [[jx - 13 * s, 446], [jx + 13 * s, 446], [jx + 11 * s, 436], [jx - 11 * s, 436]], rnd, '#c8302a', PAL.ink, 0.2, 1.5);
    ctx.fillStyle = '#fff3d6'; ctx.fillRect(jx - 8 * s, 455, 16 * s, 10);
  }
  // A straw skep on an old stump, among frosted foxgloves.
  inkShape(ctx, [[196, 492], [300, 492], [292, 452], [204, 452]], rnd, PAL.bark, PAL.ink, 0.6, 2.5);
  ctx.fillStyle = PAL.barkLight; ctx.beginPath(); ctx.ellipse(248, 452, 48, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.stroke();
  for (let r = 0; r < 5; r++) {
    const w = 44 - r * 7, y = 444 - r * 14;
    inkShape(ctx, [[248 - w, y], [248 + w, y], [248 + w - 4, y - 14], [248 - w + 4, y - 14]], rnd, r % 2 ? '#d9b46a' : '#c99a4a', PAL.ink, 0.5, 1.6);
  }
  ctx.fillStyle = '#2b2122'; ctx.beginPath(); ctx.ellipse(248, 436, 9, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PAL.snow; ctx.beginPath(); ctx.ellipse(248, 376, 16, 5, 0, 0, Math.PI * 2); ctx.fill();
  for (const fx of [96, 132, 330]) {
    ctx.strokeStyle = '#3f5a2a'; ctx.lineWidth = 3; inkLine(ctx, [[fx, g + 8], [fx + 4, g - 110]], rnd, 1);
    for (let k = 0; k < 6; k++) {
      ctx.fillStyle = k % 2 ? '#d987b0' : '#c46a9a';
      ctx.beginPath(); ctx.ellipse(fx + 8, g - 100 + k * 16, 7, 9, 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1; ctx.stroke();
    }
  }
  // Bees in flight, with dotted paths: around the comb and home to the skep.
  ctx.setLineDash([3, 6]); ctx.strokeStyle = 'rgba(255,243,214,0.7)'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(870, 330); ctx.bezierCurveTo(830, 260, 860, 200, 890, 180); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(300, 360); ctx.bezierCurveTo(360, 330, 330, 250, 380, 220); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1100, 330); ctx.bezierCurveTo(1160, 300, 1130, 220, 1170, 190); ctx.stroke();
  ctx.setLineDash([]);
  for (const [x, y, s, t] of [[890, 176, 1, 0.2], [382, 216, 1, -0.3], [1172, 186, 0.9, 0.3], [300, 362, 0.8, 0.5], [512, 330, 0.85, -0.2], [690, 300, 0.75, 0.4]]) littleBee(ctx, x, y, s, t);
  // A frosted bank of clover and daisies along the near edge.
  for (let i = 0; i < 46; i++) {
    const fx = rnd() * W, fy = 560 + rnd() * 70;
    if (i % 3 === 0) {
      ctx.fillStyle = '#fff3d6';
      for (let k = 0; k < 5; k++) { const a = k * 1.26; ctx.beginPath(); ctx.ellipse(fx + Math.cos(a) * 5, fy + Math.sin(a) * 5, 4, 2.5, a, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = '#f2c84b'; ctx.beginPath(); ctx.arc(fx, fy, 2.5, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = i % 3 === 1 ? '#7a9a4e' : '#5d7a3a';
      for (let k = 0; k < 3; k++) { const a = k * 2.1; ctx.beginPath(); ctx.arc(fx + Math.cos(a) * 6, fy + Math.sin(a) * 4, 5, 0, Math.PI * 2); ctx.fill(); }
    }
  }
}

// The Hill Road: the snowy lane up from the Oak to Hazel's nut store — a
// milestone, the hill-road postbox, a road-salt bin, a rowan bush, a
// half-built snow-mouse, a sledge, and Hazel's frozen gate.
function paintHillRoad(ctx, scene, state, rnd) {
  sky(ctx, scene, rnd);
  // Rolling white hills behind.
  ctx.fillStyle = '#d8d6e6';
  ctx.beginPath(); ctx.moveTo(0, 320);
  for (let x = 0; x <= W; x += 64) ctx.lineTo(x, 300 - Math.sin(x / 180) * 40 + rnd() * 6);
  ctx.lineTo(W, scene.groundY); ctx.lineTo(0, scene.groundY); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
  // Hazel's tree at the top right, with a lit round window high up.
  inkShape(ctx, [[1100, 0], [1240, 0], [1250, 300], [1090, 300]], rnd, '#5a4030', PAL.ink, 2, 2.5);
  glow(ctx, 1170, 90, 46, PAL.glowWarm, 0.6);
  ctx.fillStyle = state.flags.storeLit ? '#ffd77a' : '#6a5a4a';
  ctx.beginPath(); ctx.arc(1170, 90, 20, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
  // The snowy ground and the lane winding up to the right.
  ctx.fillStyle = PAL.snow;
  ctx.beginPath(); ctx.moveTo(0, scene.groundY);
  for (let x = 0; x <= W; x += 64) ctx.lineTo(x, scene.groundY - x * 0.05 + (rnd() - 0.5) * 8);
  ctx.lineTo(W, SCENE_H); ctx.lineTo(0, SCENE_H); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  wash(ctx, 0, scene.groundY, W, SCENE_H - scene.groundY, '#b9c4e0', rnd, 12, 0.35);
  ctx.fillStyle = 'rgba(150,140,170,0.35)';
  ctx.beginPath(); ctx.moveTo(0, 600); ctx.quadraticCurveTo(600, 520, 1100, 440); ctx.lineTo(1140, 452); ctx.quadraticCurveTo(640, 560, 120, 636); ctx.closePath(); ctx.fill();
  // Tiny pawprints up the lane.
  ctx.fillStyle = 'rgba(90,80,110,0.6)';
  for (let i = 0; i < 14; i++) { const t = i / 14; ctx.beginPath(); ctx.ellipse(120 + t * 900, 600 - t * 140 + (i % 2) * 8, 4, 3, 0, 0, Math.PI * 2); ctx.fill(); }
  // Milestone.
  inkShape(ctx, [[166, 490], [234, 490], [230, 420], [200, 408], [170, 420]], rnd, '#a8a090', PAL.ink, 0.8, 2.5);
  ctx.fillStyle = PAL.ink; ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('OAK ½', 200, 440); ctx.fillText('NUTS ¼', 200, 458);
  ctx.fillStyle = PAL.snow; ctx.beginPath(); ctx.ellipse(200, 410, 24, 6, 0, 0, Math.PI * 2); ctx.fill();
  // Road-salt bin.
  inkShape(ctx, [[300, 480], [420, 480], [412, 400], [308, 400]], rnd, '#c99a3a', PAL.ink, 0.8, 2.5);
  inkShape(ctx, [[300, 400], [420, 400], [414, 384], [306, 384]], rnd, '#a87a2a', PAL.ink, 0.6, 2.5);
  ctx.fillStyle = PAL.ink; ctx.font = 'bold 13px Georgia, serif'; ctx.fillText('ROAD SALT', 360, 442);
  ctx.fillStyle = PAL.snow; ctx.beginPath(); ctx.ellipse(360, 384, 58, 8, 0, 0, Math.PI * 2); ctx.fill();
  // The hill-road postbox on its post, flag up once franked.
  inkShape(ctx, [[556, 490], [570, 490], [570, 400], [556, 400]], rnd, PAL.bark, PAL.ink, 0.5, 2.5);
  inkShape(ctx, [[520, 400], [606, 400], [606, 340], [520, 340]], rnd, PAL.accent, PAL.ink, 0.6, 2.5);
  ctx.fillStyle = PAL.ink; ctx.fillRect(538, 360, 50, 6);
  ctx.fillStyle = '#fff3d6'; ctx.font = 'bold 10px Georgia, serif'; ctx.fillText('HILL ROAD', 563, 386);
  ctx.fillStyle = PAL.snow; ctx.beginPath(); ctx.ellipse(563, 338, 48, 9, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  if (state.flags.hillPost) {
    inkLine(ctx, [[606, 380], [622, 340]], rnd, 0.1);
    inkShape(ctx, [[622, 340], [644, 346], [626, 356]], rnd, '#f2c84b', PAL.ink, 0.1, 1.5);
  } else inkLine(ctx, [[606, 380], [630, 386]], rnd, 0.1);
  // The rowan bush, heavy with red berries (fewer once Pip picks some).
  for (const [bx, by, r] of [[740, 400, 60], [800, 360, 70], [850, 410, 54], [780, 300, 50]]) {
    ctx.fillStyle = '#3f5a2a'; ctx.beginPath(); ctx.arc(bx, by, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.fillStyle = PAL.snow;
  for (const [bx, by] of [[740, 350], [800, 296], [850, 362], [780, 256]]) { ctx.beginPath(); ctx.ellipse(bx, by, 34, 9, 0, 0, Math.PI * 2); ctx.fill(); }
  const berries = state.flags.hasBerries ? 10 : 24;
  for (let i = 0; i < berries; i++) {
    const bx = 710 + rnd() * 160, by = 300 + rnd() * 130;
    ctx.fillStyle = '#c8302a'; ctx.beginPath(); ctx.arc(bx, by, 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1; ctx.stroke();
  }
  // The snow-mouse: two snowballs and two snow ears; berry eyes once Pip gives them.
  ctx.fillStyle = PAL.snow; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(935, 450, 44, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(935, 382, 30, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  for (const ex of [912, 958]) { ctx.beginPath(); ctx.arc(ex, 354, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#f2b6c8'; ctx.beginPath(); ctx.arc(935, 390, 4, 0, Math.PI * 2); ctx.fill();
  if (state.flags.snowmanDone) {
    ctx.fillStyle = '#c8302a';
    for (const ex of [925, 945]) { ctx.beginPath(); ctx.arc(ex, 376, 4.5, 0, Math.PI * 2); ctx.fill(); }
    for (const by of [430, 452, 474]) { ctx.beginPath(); ctx.arc(935, by, 4.5, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(935, 394, 8, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  }
  // Hazel's gate and fence: iced over until Pip salts the latch.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3;
  for (const fx of [1010, 1210, 1260]) inkShape(ctx, [[fx, 460], [fx + 14, 460], [fx + 14, 280], [fx, 272]], rnd, PAL.barkLight, PAL.ink, 0.5, 2.5);
  if (state.flags.gateOpen) {
    inkShape(ctx, [[1040, 450], [1070, 470], [1070, 300], [1040, 290]], rnd, '#a8743f', PAL.ink, 0.5, 2.5);
  } else {
    inkShape(ctx, [[1040, 450], [1200, 450], [1200, 290], [1040, 290]], rnd, 'rgba(168,116,63,0.9)', PAL.ink, 0.5, 2.5);
    ctx.strokeStyle = 'rgba(43,33,34,0.6)'; ctx.lineWidth = 2;
    for (const gx of [1080, 1120, 1160]) inkLine(ctx, [[gx, 296], [gx, 446]], rnd, 0.4);
    inkLine(ctx, [[1044, 370], [1196, 370]], rnd, 0.4);
    ctx.fillStyle = 'rgba(200,225,245,0.85)';
    for (let i = 0; i < 10; i++) { const ix = 1050 + i * 15; ctx.beginPath(); ctx.moveTo(ix, 290); ctx.lineTo(ix + 6, 290); ctx.lineTo(ix + 3, 310 + rnd() * 18); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = '#c9a24a'; ctx.beginPath(); ctx.arc(1190, 372, 7, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.stroke();
  }
  // A little sledge by the lane.
  inkShape(ctx, [[630, 540], [760, 540], [752, 522], [638, 522]], rnd, PAL.accent, PAL.ink, 0.4, 2.5);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3;
  inkLine(ctx, [[620, 556], [770, 556], [784, 544]], rnd, 0.3);
  for (const sx of [650, 740]) inkLine(ctx, [[sx, 540], [sx, 556]], rnd, 0.1);
  hillDetail(ctx, scene, state, rnd);
  earlyFlakes(ctx, rnd, 70);
}

// The Hill Road's depth: snowy firs on the far hills, a lit lantern post
// half-way up the lane, a wren's snow-capped fence, and frosted grass tufts.
function hillDetail(ctx, scene, state, rnd) {
  for (const [x, y, s] of [[70, 300, 1], [150, 318, 0.7], [470, 268, 0.8], [660, 262, 1.1], [760, 280, 0.6], [960, 250, 0.9]]) {
    for (let k = 0; k < 3; k++) {
      const w = (34 - k * 9) * s, top = y - (40 + k * 26) * s, base = y - k * 26 * s;
      inkShape(ctx, [[x - w, base], [x + w, base], [x, top]], rnd, '#3f5a4a', PAL.ink, 0.6, 2);
      ctx.fillStyle = PAL.snow; ctx.beginPath(); ctx.ellipse(x, base - 4 * s, w * 0.7, 4 * s, 0, 0, Math.PI * 2); ctx.fill();
    }
    inkShape(ctx, [[x - 4 * s, y + 14 * s], [x + 4 * s, y + 14 * s], [x + 4 * s, y], [x - 4 * s, y]], rnd, PAL.bark, PAL.ink, 0.2, 1.5);
  }
  // Lantern post by the lane.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3;
  inkShape(ctx, [[476, 520], [486, 520], [486, 350], [476, 350]], rnd, '#5a4030', PAL.ink, 0.3, 2);
  inkLine(ctx, [[481, 352], [500, 344], [500, 358]], rnd, 0.1);
  glow(ctx, 500, 374, 44, PAL.glowWarm, 0.7);
  inkShape(ctx, [[488, 358], [512, 358], [516, 392], [484, 392]], rnd, '#ffe7a0', PAL.ink, 0.3, 2);
  ctx.fillStyle = PAL.snow; ctx.beginPath(); ctx.ellipse(500, 356, 16, 4, 0, 0, Math.PI * 2); ctx.fill();
  // Frosted grass tufts poking through the snow.
  ctx.strokeStyle = '#6a7a5a'; ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const x = rnd() * W, y = 520 + rnd() * 110;
    if (x > 600 && x < 800 && y < 570) continue; // the sledge
    for (const d of [-6, 0, 6]) inkLine(ctx, [[x, y], [x + d, y - 12 - rnd() * 8]], rnd, 0.3);
  }
}

// Hazel's Nut Store: inside her tree — shelves of nuts in jars and sacks, her
// winter list, a basket lift up the trunk, and a hanging acorn lamp that is
// dark until Pip brings a glowcap.
function paintNutStore(ctx, scene, state, rnd) {
  planksRoom(ctx, scene, rnd, '#8c6040', '#5a3e2a');
  // Growth rings on the back wall.
  ctx.strokeStyle = 'rgba(90,62,42,0.6)'; ctx.lineWidth = 3;
  for (let r = 80; r < 700; r += 60) { ctx.beginPath(); ctx.ellipse(700, 260, r * 1.3, r, 0, 0, Math.PI * 2); ctx.stroke(); }
  // The nut shelves: three long shelves of jars, acorns and hazelnuts.
  for (let s = 0; s < 3; s++) {
    const y = 160 + s * 90;
    inkShape(ctx, [[120, y], [500, y], [500, y + 12], [120, y + 12]], rnd, '#4a3324', PAL.ink, 0.6, 2.5);
    for (let j = 0; j < 7; j++) {
      const jx = 146 + j * 52;
      if ((s + j) % 3 === 0) {
        inkShape(ctx, [[jx - 18, y], [jx + 18, y], [jx + 16, y - 50], [jx - 16, y - 50]], rnd, 'rgba(220,235,240,0.55)', PAL.ink, 0.4, 1.8);
        ctx.fillStyle = '#a8743f';
        for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(jx - 8 + (k % 3) * 8, y - 10 - Math.floor(k / 3) * 12, 5, 0, Math.PI * 2); ctx.fill(); }
      } else if ((s + j) % 3 === 1) {
        ctx.fillStyle = '#8c5a2a'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.ellipse(jx, y - 16, 14, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        inkShape(ctx, [[jx - 15, y - 26], [jx + 15, y - 26], [jx + 10, y - 38], [jx - 10, y - 38]], rnd, '#6a4b35', PAL.ink, 0.3, 1.6);
      } else {
        inkShape(ctx, [[jx - 20, y], [jx + 20, y], [jx + 14, y - 40], [jx - 14, y - 40]], rnd, '#c9a86a', PAL.ink, 0.6, 1.8);
      }
    }
  }
  // The hanging acorn lamp, dark until a glowcap goes in it.
  inkLine(ctx, [[600, 0], [600, 130]], rnd, 0.4);
  if (state.flags.storeLit) glow(ctx, 600, 170, 260, '#ffd77a', 0.45);
  inkShape(ctx, [[574, 150], [626, 150], [620, 196], [580, 196]], rnd, state.flags.storeLit ? '#ffe39a' : '#5a4a3a', PAL.ink, 0.4, 2.5);
  inkShape(ctx, [[566, 152], [634, 152], [622, 128], [578, 128]], rnd, '#6a4b35', PAL.ink, 0.4, 2.5);
  // Hazel's winter list, pinned to the wall.
  inkShape(ctx, [[1000, 150], [1120, 154], [1118, 300], [998, 296]], rnd, '#f4ead4', PAL.ink, 0.8, 2.5);
  ctx.fillStyle = PAL.ink; ctx.font = 'bold 12px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('WINTER LIST', 1060, 170);
  ctx.font = '11px Georgia, serif'; ctx.textAlign = 'left';
  ['acorns 400 ✓', 'hazelnuts 220 ✓', 'beech mast ✓', 'walnuts 12', 'a letter from', '  brother Filbert'].forEach((t, i) => ctx.fillText(t, 1010, 194 + i * 18));
  // The basket lift: a rope up the trunk to the high store.
  ctx.strokeStyle = '#c9a86a'; ctx.lineWidth = 3;
  inkLine(ctx, [[1190, 0], [1190, 300]], rnd, 0.4);
  inkLine(ctx, [[1230, 0], [1230, 300]], rnd, 0.4);
  inkShape(ctx, [[1170, 300], [1250, 300], [1242, 360], [1178, 360]], rnd, '#a8743f', PAL.ink, 0.8, 2.5);
  ctx.strokeStyle = 'rgba(43,33,34,0.5)'; ctx.lineWidth = 1.5;
  for (const y of [318, 336]) inkLine(ctx, [[1176, y], [1244, y]], rnd, 0.3);
  ctx.fillStyle = '#8c5a2a';
  for (const ax of [1194, 1212, 1228]) { ctx.beginPath(); ctx.ellipse(ax, 296, 8, 9, 0, 0, Math.PI * 2); ctx.fill(); }
  // Sacks of beech mast and a nutcracker on a stump.
  for (const [sx, sy] of [[760, 520], [1060, 520], [1150, 530]]) {
    inkShape(ctx, [[sx - 40, sy + 40], [sx + 40, sy + 40], [sx + 30, sy - 24], [sx - 30, sy - 24]], rnd, '#c9a86a', PAL.ink, 1, 2.5);
  }
  inkShape(ctx, [[430, 460], [510, 460], [506, 500], [434, 500]], rnd, PAL.bark, PAL.ink, 0.6, 2.5);
  ctx.strokeStyle = '#7d8a96'; ctx.lineWidth = 5;
  inkLine(ctx, [[450, 456], [470, 410], [490, 456]], rnd, 0.2);
  // A round door back to the hill road, left.
  ctx.fillStyle = '#3a2a22';
  ctx.beginPath(); ctx.ellipse(110, 430, 70, 80, 0, Math.PI, 0); ctx.lineTo(180, 500); ctx.lineTo(40, 500); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; ctx.stroke();
  nutStoreDetail(ctx, scene, state, rnd);
  // Until the lamp is lit, the store is dim.
  if (!state.flags.storeLit) {
    ctx.fillStyle = 'rgba(20,14,24,0.42)';
    ctx.fillRect(0, 0, W, SCENE_H);
  }
}

// Hazel's home comforts: a framed portrait of brother Filbert (whose letter
// she is waiting for), a garland of acorns, a barrel of hazelnuts, a rocking
// chair with a knitted blanket, and nut shells on the floor.
function nutStoreDetail(ctx, scene, state, rnd) {
  // Filbert's portrait in an oval frame.
  ctx.fillStyle = '#c99a3a'; ctx.beginPath(); ctx.ellipse(720, 300, 46, 56, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.fillStyle = '#e8d6b0'; ctx.beginPath(); ctx.ellipse(720, 300, 36, 46, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#b8642a';
  ctx.beginPath(); ctx.ellipse(720, 300, 15, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  for (const ex of [708, 732]) { ctx.beginPath(); ctx.moveTo(ex - 6, 292); ctx.lineTo(ex, 276); ctx.lineTo(ex + 6, 292); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = PAL.ink; for (const ex of [714, 726]) { ctx.beginPath(); ctx.arc(ex, 298, 2, 0, Math.PI * 2); ctx.fill(); }
  ctx.fillStyle = '#2f5a6c'; ctx.beginPath(); ctx.ellipse(720, 330, 22, 12, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#fff3d6'; ctx.font = 'bold 9px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = PAL.ink; ctx.fillText('FILBERT', 720, 366);
  // A garland of acorns from the lamp cord to the shelves.
  ctx.strokeStyle = '#c9a86a'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(500, 110); ctx.quadraticCurveTo(550, 140, 598, 112); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(602, 112); ctx.quadraticCurveTo(800, 170, 990, 110); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const t = (i + 0.5) / 12, x = 602 + t * 388, y = 112 + Math.sin(t * Math.PI) * 28 - t * 2;
    ctx.fillStyle = '#8c5a2a'; ctx.beginPath(); ctx.ellipse(x, y + 8, 6, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1; ctx.stroke();
    ctx.fillStyle = '#5a3e2a'; ctx.fillRect(x - 6, y, 12, 4);
  }
  // A barrel of hazelnuts beside Hazel.
  inkShape(ctx, [[930, 500], [1000, 500], [1008, 440], [922, 440]], rnd, '#8c5a32', PAL.ink, 0.5, 2.5);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2;
  for (const y of [456, 484]) inkLine(ctx, [[924, y], [1006, y]], rnd, 0.2);
  ctx.fillStyle = '#b07a3a';
  for (let k = 0; k < 9; k++) { ctx.beginPath(); ctx.arc(934 + (k % 5) * 15 + (k > 4 ? 7 : 0), 440 - (k > 4 ? 9 : 2), 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
  // A rocking chair with a knitted blanket, under the winter list.
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 4;
  inkLine(ctx, [[1040, 330], [1046, 470]], rnd, 0.2); inkLine(ctx, [[1100, 330], [1094, 470]], rnd, 0.2);
  inkShape(ctx, [[1036, 420], [1104, 420], [1104, 436], [1036, 436]], rnd, '#a8743f', PAL.ink, 0.3, 2);
  ctx.beginPath(); ctx.moveTo(1020, 470); ctx.quadraticCurveTo(1070, 498, 1120, 470); ctx.stroke();
  inkShape(ctx, [[1044, 340], [1098, 340], [1100, 420], [1042, 420]], rnd, '#c8463a', PAL.ink, 0.5, 2);
  ctx.strokeStyle = '#fff3d6'; ctx.lineWidth = 2;
  for (const y of [360, 384, 408]) inkLine(ctx, [[1046, y], [1098, y]], rnd, 0.2);
  // Nut shells scattered on the floor.
  ctx.fillStyle = '#a8743f'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1;
  for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.ellipse(220 + rnd() * 980, 590 + rnd() * 40, 6, 4, rnd() * 3, 0, Math.PI); ctx.fill(); ctx.stroke(); }
}

// The Frozen Falls, past the end of the Hill Road: a waterfall frozen solid
// between two blue cliffs, its pool iced over, Tumble the mole's molehill
// door and ice sledge on the right, and a snowbank on the left where his
// spectacles glint. Once Pip hangs the ice chime, the falls glow and ring.
// Frozen Falls textures: layered rock strata clipped to each cliff, with
// lit ledges, snow on the ledges and a shaded far side.
function fallsRock(ctx, scene, poly, side) {
  ctx.save();
  ctx.beginPath(); ctx.moveTo(poly[0][0], poly[0][1]);
  for (const [px, py] of poly.slice(1)) ctx.lineTo(px, py);
  ctx.closePath(); ctx.clip();
  const xs = poly.map(p => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs);
  // Side shading: the face towards the falls catches the moon on its edge.
  const sg = ctx.createLinearGradient(x0, 0, x1, 0);
  if (side === 0) { sg.addColorStop(0, 'rgba(14,18,40,0.45)'); sg.addColorStop(0.7, 'rgba(0,0,0,0)'); sg.addColorStop(1, 'rgba(200,220,255,0.18)'); }
  else { sg.addColorStop(0, 'rgba(200,220,255,0.18)'); sg.addColorStop(0.3, 'rgba(0,0,0,0)'); sg.addColorStop(1, 'rgba(14,18,40,0.45)'); }
  ctx.fillStyle = sg; ctx.fillRect(x0, 0, x1 - x0, scene.groundY);
  // Strata: tilted bands of alternating tone, each with a dark seam and a lit lip.
  for (let b = 0; b < 12; b++) {
    const by = 80 + b * 34 + hash(b + side * 20) * 10, tilt = side ? -0.06 : 0.07;
    ctx.fillStyle = b % 2 ? 'rgba(90,104,140,0.22)' : 'rgba(30,36,64,0.18)';
    ctx.beginPath();
    ctx.moveTo(x0, by); ctx.lineTo(x1, by + (x1 - x0) * tilt);
    ctx.lineTo(x1, by + 16 + (x1 - x0) * tilt); ctx.lineTo(x0, by + 16); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(20,24,44,0.55)'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(x0, by); ctx.lineTo(x1, by + (x1 - x0) * tilt); ctx.stroke();
    ctx.strokeStyle = 'rgba(210,225,255,0.28)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x0, by + 2); ctx.lineTo(x1, by + 2 + (x1 - x0) * tilt); ctx.stroke();
  }
  // Vertical joints and cracks.
  ctx.strokeStyle = 'rgba(20,24,44,0.5)'; ctx.lineWidth = 1.2;
  for (let k = 0; k < 16; k++) {
    const jx = x0 + hash(k * 3 + side * 50) * (x1 - x0), jy = 90 + hash(k * 7 + side) * (scene.groundY - 130);
    ctx.beginPath(); ctx.moveTo(jx, jy); ctx.lineTo(jx + 3, jy + 14); ctx.lineTo(jx - 2, jy + 28); ctx.stroke();
  }
  // Snow resting on a few ledges.
  ctx.fillStyle = 'rgba(244,248,255,0.9)';
  for (let k = 0; k < 5; k++) {
    const lx = x0 + 20 + hash(k * 11 + side * 30) * (x1 - x0 - 40), ly = 150 + k * 62 + hash(k + side * 9) * 20;
    ctx.beginPath(); ctx.ellipse(lx, ly, 18 + hash(k * 5) * 14, 3.5, side ? -0.06 : 0.07, Math.PI, 0); ctx.fill();
  }
  ctx.restore();
}

// Snow sparkle and drift shadows on the ground; the iced pool with depth,
// cracks and frost rings.
function fallsSnowAndIce(ctx, scene) {
  const y = scene.groundY;
  ctx.save();
  // Blue drift shadows rolling across the snow.
  ctx.strokeStyle = 'rgba(120,140,200,0.35)'; ctx.lineWidth = 2;
  for (let k = 0; k < 9; k++) {
    const dx = hash(k * 4.1) * W, dy = y + 10 + hash(k * 2.7) * 36;
    ctx.beginPath(); ctx.moveTo(dx - 50, dy); ctx.quadraticCurveTo(dx, dy - 8, dx + 50, dy); ctx.stroke();
  }
  // Sparkles.
  for (let k = 0; k < 60; k++) {
    const sx = hash(k * 1.7 + 3) * W, sy = y + 4 + hash(k * 2.9 + 1) * (SCENE_H - y);
    ctx.fillStyle = k % 4 ? 'rgba(255,255,255,0.9)' : 'rgba(190,230,255,0.95)';
    ctx.fillRect(sx, sy, 1.6, 1.6);
    if (k % 9 === 0) { ctx.fillRect(sx - 3, sy + 0.3, 7.6, 1); ctx.fillRect(sx + 0.3, sy - 3, 1, 7.6); }
  }
  // Pip's footprints in from the hill road.
  ctx.fillStyle = 'rgba(110,130,190,0.45)';
  for (let k = 0; k < 6; k++) {
    const fx = 110 + k * 44, fy = y + 20 + (k % 2) * 8;
    ctx.beginPath(); ctx.ellipse(fx, fy, 5, 2.6, 0, 0, Math.PI * 2); ctx.fill();
  }
  // The iced pool: deep blue towards the middle, with cracks and frost rings.
  const pg = ctx.createRadialGradient(650, 528, 20, 650, 528, 260);
  pg.addColorStop(0, '#6f9fc8'); pg.addColorStop(0.7, '#a9cde4'); pg.addColorStop(1, '#d4e8f4');
  ctx.beginPath(); ctx.ellipse(650, 528, 260, 40, 0, 0, Math.PI * 2);
  ctx.fillStyle = pg; ctx.fill(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  ctx.save(); ctx.clip();
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 1.1;
  for (let k = 0; k < 7; k++) {
    const cx = 450 + hash(k * 6.1) * 400, cy = 500 + hash(k * 3.3) * 50;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + 24, cy + 6); ctx.lineTo(cx + 40, cy + 2); ctx.moveTo(cx + 24, cy + 6); ctx.lineTo(cx + 30, cy + 16); ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}

function paintFalls(ctx, scene, state, rnd) {
  sky(ctx, scene, rnd);
  const f = state.flags;
  // Far snowy pines.
  for (const [x, y, s] of [[60, 330, 1], [170, 350, 0.7], [1180, 300, 0.9], [1250, 330, 0.6]]) {
    for (let k = 0; k < 3; k++) {
      const w = (34 - k * 9) * s, top = y - (40 + k * 26) * s, base = y - k * 26 * s;
      inkShape(ctx, [[x - w, base], [x + w, base], [x, top]], rnd, '#34505a', PAL.ink, 0.6, 2);
      ctx.fillStyle = PAL.snow; ctx.beginPath(); ctx.ellipse(x, base - 4 * s, w * 0.7, 4 * s, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  // The two cliffs framing the falls.
  inkShape(ctx, [[250, scene.groundY], [300, 220], [380, 120], [470, 60], [560, 70], [580, scene.groundY]], rnd, '#4a5878', PAL.ink, 3, 3);
  inkShape(ctx, [[800, scene.groundY], [810, 60], [900, 50], [980, 140], [1050, 260], [1090, scene.groundY]], rnd, '#465474', PAL.ink, 3, 3);
  ctx.strokeStyle = 'rgba(30,36,60,0.5)'; ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    const x = 320 + rnd() * 220, y = 120 + rnd() * 320;
    inkLine(ctx, [[x, y], [x + 20 + rnd() * 20, y + 10]], rnd, 0.6);
    const x2 = 830 + rnd() * 200, y2 = 120 + rnd() * 320;
    inkLine(ctx, [[x2, y2], [x2 + 20 + rnd() * 20, y2 + 12]], rnd, 0.6);
  }
  // Rock strata, ledges and light on both cliffs (hash-placed, no rnd()).
  fallsRock(ctx, scene, [[250, scene.groundY], [300, 220], [380, 120], [470, 60], [560, 70], [580, scene.groundY]], 0);
  fallsRock(ctx, scene, [[800, scene.groundY], [810, 60], [900, 50], [980, 140], [1050, 260], [1090, scene.groundY]], 1);
  // Snow caps on the cliff tops.
  ctx.fillStyle = PAL.snow;
  ctx.beginPath(); ctx.ellipse(470, 66, 60, 12, -0.1, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(900, 56, 70, 12, 0.05, 0, Math.PI * 2); ctx.fill();
  // The frozen waterfall: pale blue columns, white highlights, a glow once it rings.
  if (f.fallsSing) glow(ctx, 690, 270, 260, '#bfe6ff', 0.7);
  for (let i = 0; i < 9; i++) {
    const x0 = 572 + i * 26, top = 70 + rnd() * 16;
    inkShape(ctx, [[x0, top], [x0 + 26, top + 4], [x0 + 24 + rnd() * 4, 470], [x0 - 2, 470]], rnd,
      i % 2 ? '#bcdcf0' : '#d6ecf8', 'rgba(43,33,34,0.55)', 1.2, 1.6);
    ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 3;
    inkLine(ctx, [[x0 + 8, top + 30 + rnd() * 40], [x0 + 10, top + 180 + rnd() * 120]], rnd, 0.8);
  }
  // Ice depth: blue shadow down each column's right edge, frozen bubbles, a frost rim.
  for (let i = 0; i < 9; i++) {
    const x0 = 572 + i * 26;
    const ig = ctx.createLinearGradient(x0, 0, x0 + 26, 0);
    ig.addColorStop(0, 'rgba(255,255,255,0.12)'); ig.addColorStop(0.7, 'rgba(0,0,0,0)'); ig.addColorStop(1, 'rgba(60,100,160,0.32)');
    ctx.fillStyle = ig; ctx.fillRect(x0 + 1, 96, 24, 372);
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 1;
    for (let k = 0; k < 4; k++) {
      const bx = x0 + 6 + hash(i * 9 + k) * 14, by = 130 + hash(i * 5 + k * 2) * 300;
      ctx.beginPath(); ctx.arc(bx, by, 1.6 + hash(k + i) * 2, 0, Math.PI * 2); ctx.stroke();
    }
  }
  ctx.fillStyle = 'rgba(244,250,255,0.85)';
  ctx.beginPath(); ctx.ellipse(690, 456, 130, 14, 0, 0, Math.PI * 2); ctx.fill();
  // Icicles fringing the lip of the falls and the left cliff.
  ctx.fillStyle = 'rgba(214,236,248,0.95)'; ctx.strokeStyle = 'rgba(43,33,34,0.5)'; ctx.lineWidth = 1.2;
  for (let i = 0; i < 16; i++) {
    const ix = 340 + i * 14, iy = 130 + Math.sin(i) * 14;
    ctx.beginPath(); ctx.moveTo(ix, iy); ctx.lineTo(ix + 8, iy); ctx.lineTo(ix + 4, iy + 24 + rnd() * 30); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  // The iced pool and its snowy rim.
  ctx.fillStyle = PAL.snow;
  ctx.beginPath(); ctx.moveTo(0, scene.groundY);
  for (let x = 0; x <= W; x += 64) ctx.lineTo(x, scene.groundY + (rnd() - 0.5) * 10);
  ctx.lineTo(W, SCENE_H); ctx.lineTo(0, SCENE_H); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5; ctx.stroke();
  wash(ctx, 0, scene.groundY, W, SCENE_H - scene.groundY, '#b9c4e0', rnd, 12, 0.35);
  fallsSnowAndIce(ctx, scene);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 2;
  for (const [x, y, r] of [[560, 524, 60], [700, 534, 80], [640, 518, 40]]) { ctx.beginPath(); ctx.arc(x, y, r, 0.1 * Math.PI, 0.45 * Math.PI); ctx.stroke(); }
  // The snowbank on the left, with the spectacles glinting until Pip takes them.
  ctx.fillStyle = PAL.snow; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(190, 492, 100, 36, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
  if (!f.hasSpecs && !f.moleSees) {
    ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 2.4;
    for (const ex of [184, 204]) { ctx.beginPath(); ctx.arc(ex, 474, 7, 0, Math.PI * 2); ctx.stroke(); }
    inkLine(ctx, [[191, 474], [197, 474]], rnd, 0.1);
    glow(ctx, 194, 472, 26, '#fff0b8', 0.6);
  }
  // Tumble's molehill door, a lamp beside it.
  inkShape(ctx, [[1090, 500], [1120, 420], [1180, 392], [1240, 420], [1270, 500]], rnd, '#6b4a32', PAL.ink, 2, 2.5);
  ctx.fillStyle = PAL.snow; ctx.beginPath(); ctx.ellipse(1180, 400, 56, 12, 0, 0, Math.PI * 2); ctx.fill();
  inkShape(ctx, [[1152, 500], [1152, 452], [1180, 436], [1208, 452], [1208, 500]], rnd, '#a8743f', PAL.ink, 0.5, 2.5);
  ctx.fillStyle = '#e3b341'; ctx.beginPath(); ctx.arc(1196, 474, 4, 0, Math.PI * 2); ctx.fill();
  glow(ctx, 1110, 436, 40, PAL.glowWarm, 0.7);
  inkShape(ctx, [[1100, 426], [1120, 426], [1124, 452], [1096, 452]], rnd, '#ffe7a0', PAL.ink, 0.3, 2);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3; inkLine(ctx, [[1110, 452], [1110, 500]], rnd, 0.1);
  hangSign(ctx, 1180, 360, 'T. MOLE · ICE', '#e7d6b0', rnd);
  // The ice sledge, stacked with cut blocks.
  inkShape(ctx, [[960, 540], [1080, 540], [1072, 522], [968, 522]], rnd, PAL.accent, PAL.ink, 0.4, 2.5);
  ctx.strokeStyle = PAL.ink; ctx.lineWidth = 3;
  inkLine(ctx, [[950, 556], [1090, 556], [1102, 544]], rnd, 0.3);
  for (const [bx, by] of [[972, 492], [1012, 492], [1052, 492], [992, 462], [1032, 462]]) {
    inkShape(ctx, [[bx, by], [bx + 36, by], [bx + 36, by + 30], [bx, by + 30]], rnd, '#cfe8f6', 'rgba(43,33,34,0.7)', 0.4, 1.8);
  }
  // The ice chime, hung on the falls, and the notes it rings.
  if (f.fallsSing) {
    ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
    inkLine(ctx, [[660, 150], [720, 150]], rnd, 0.1);
    for (let i = 0; i < 5; i++) {
      const cx = 664 + i * 13;
      inkLine(ctx, [[cx, 150], [cx, 162]], rnd, 0.1);
      inkShape(ctx, [[cx - 3, 162], [cx + 3, 162], [cx + 2, 200 + i * 6], [cx - 2, 200 + i * 6]], rnd, '#e8f6ff', PAL.ink, 0.1, 1.2);
    }
    ctx.fillStyle = '#fff3d6'; ctx.font = 'bold 26px Georgia, serif'; ctx.textAlign = 'center';
    for (const [nx, ny] of [[600, 140], [780, 120], [620, 260], [770, 230]]) ctx.fillText('♪', nx, ny);
  }
  earlyFlakes(ctx, rnd, 80);
}
