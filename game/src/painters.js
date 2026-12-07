// ROLE: painting the places — one painter per scene, all hand-drawn from the
// scene's data row (sky, ground line) with the shared ink kit. Everything is
// seeded, so the same state always paints the same picture.
import { inkLine, inkShape, mulberry32, wash, glow, paperGrain } from './ink.js';
import { PAL, W, SCENE_H } from './config.js';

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
  // Shade on the cap's lower half.
  ctx.save(); ctx.clip();
  ctx.fillStyle = opts.capDark || PAL.capDark; ctx.globalAlpha = 0.5;
  ctx.fillRect(x - capW / 2, capY - capW * 0.08, capW, capW * 0.2);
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
  bunting(ctx, 380, 200, 680, 250, rnd);
  bunting(ctx, 680, 250, 1080, 190, rnd);
  // Shop signs on the two back toadstools, so the market reads as a market.
  hangSign(ctx, 618, 322, 'BAKERY', '#f3e6c6', rnd);
  hangSign(ctx, 826, 304, 'TEA ROOM', '#f3e6c6', rnd);
  // A loaf in the bakery window, steam over the tea room door.
  ctx.fillStyle = '#c98a3e'; ctx.strokeStyle = PAL.ink; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(560, 404, 14, 7, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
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
