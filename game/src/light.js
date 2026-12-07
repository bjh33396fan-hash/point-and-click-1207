// ROLE: the light of the wood — each place's key light (lantern, candle, moon),
// a soft contact shadow under every figure, side-shading and a rim of light on
// each character, and a gentle vignette with low mist, so the folk stand inside
// the painting instead of on top of it. Pure canvas gradients, nothing random.
import { W, SCENE_H } from './config.js';

// Where each place's main light comes from, its colour, and how strong.
// Figures are lit on the side facing this point and shaded on the far side.
const KEY = {
  market:     { x: 770, y: 340, c: '255,198,110', a: 0.22, r: 520 },
  postoffice: { x: 640, y: 260, c: '255,190,110', a: 0.2, r: 520 },
  pond:       { x: 980, y: 96,  c: '210,220,255', a: 0.14, r: 600 },
  beetree:    { x: 990, y: 230, c: '255,196,100', a: 0.24, r: 520 },
  willow:     { x: 640, y: 80,  c: '230,220,255', a: 0.12, r: 620 },
  mill:       { x: 1090, y: 220, c: '255,190,110', a: 0.2, r: 560 },
  loft:       { x: 940, y: 190, c: '255,196,120', a: 0.2, r: 520 },
  oakdoor:    { x: 640, y: 300, c: '255,198,110', a: 0.18, r: 560 },
  hollow:     { x: 640, y: 340, c: '255,200,110', a: 0.26, r: 560 },
  crown:      { x: 960, y: 110, c: '220,225,255', a: 0.14, r: 620 },
  hillroad:   { x: 640, y: 90,  c: '220,225,255', a: 0.12, r: 620 },
  nutstore:   { x: 640, y: 260, c: '255,190,110', a: 0.2, r: 520 },
  falls:      { x: 1060, y: 96, c: '214,232,255', a: 0.16, r: 640 },
  library:    { x: 610, y: 210, c: '255,196,110', a: 0.26, r: 560 },
  home:       { x: 410, y: 400, c: '255,176,96', a: 0.3, r: 640 },
};
export function keyLight(sceneId) { return KEY[sceneId] || { x: 640, y: 120, c: '255,220,170', a: 0.14, r: 560 }; }

// A soft oval shadow where a figure touches the ground.
export function contactShadow(ctx, x, y, rx) {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 0, x, y, rx);
  g.addColorStop(0, 'rgba(24,14,30,0.42)');
  g.addColorStop(0.6, 'rgba(24,14,30,0.22)');
  g.addColorStop(1, 'rgba(24,14,30,0)');
  ctx.fillStyle = g;
  ctx.translate(x, y); ctx.scale(1, 0.26); ctx.translate(-x, -y);
  ctx.beginPath(); ctx.arc(x, y, rx, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

let off = null;
function layer() {
  if (!off) { off = document.createElement('canvas'); off.width = W; off.height = SCENE_H + 84; }
  const o = off.getContext('2d');
  o.setTransform(1, 0, 0, 1, 0, 0);
  o.globalCompositeOperation = 'source-over';
  o.clearRect(0, 0, off.width, off.height);
  return o;
}

// Draw one figure lit by the place's key light: paint it on its own layer,
// then, only where the figure is, wash the near side warm, shade the far side,
// darken the feet a little, and lay the layer back into the scene.
// (x, y) are the feet; hgt is roughly how tall the figure stands in pixels.
export function litFigure(ctx, sceneId, x, y, hgt, paint) {
  const k = keyLight(sceneId);
  contactShadow(ctx, x, y + 2, Math.max(34, hgt * 0.42));
  const o = layer();
  paint(o);
  o.globalCompositeOperation = 'source-atop';
  const dir = k.x >= x ? 1 : -1; // which side faces the light
  const half = Math.max(50, hgt * 0.55);
  const side = o.createLinearGradient(x + dir * half, 0, x - dir * half, 0);
  side.addColorStop(0, `rgba(${k.c},0.34)`);
  side.addColorStop(0.42, `rgba(${k.c},0.05)`);
  side.addColorStop(0.58, 'rgba(28,16,40,0.06)');
  side.addColorStop(1, 'rgba(28,16,40,0.44)');
  o.fillStyle = side;
  o.fillRect(x - half * 1.6, y - hgt * 1.3, half * 3.2, hgt * 1.4);
  const foot = o.createLinearGradient(0, y - hgt * 0.35, 0, y + 4);
  foot.addColorStop(0, 'rgba(28,16,40,0)');
  foot.addColorStop(1, 'rgba(28,16,40,0.26)');
  o.fillStyle = foot;
  o.fillRect(x - half * 1.6, y - hgt * 0.35, half * 3.2, hgt * 0.4);
  ctx.drawImage(off, 0, 0);
  // Rim light: a thin bright edge on the side facing the light — the figure's
  // own silhouette, minus itself nudged away from the light.
  if (!rim) { rim = document.createElement('canvas'); rim.width = off.width; rim.height = off.height; }
  const r = rim.getContext('2d');
  r.globalCompositeOperation = 'source-over';
  r.clearRect(0, 0, rim.width, rim.height);
  r.drawImage(off, 0, 0);
  r.globalCompositeOperation = 'source-in';
  r.fillStyle = `rgba(${k.c},0.85)`;
  r.fillRect(0, 0, rim.width, rim.height);
  r.globalCompositeOperation = 'destination-out';
  const d = Math.max(2, hgt / 60);
  r.drawImage(off, -dir * d, d);
  ctx.drawImage(rim, 0, 0);
}
let rim = null;

// After the figures and before the labels: the key light's glow over the
// whole place, a little low mist on the ground, and a vignette at the edges.
export function lightPass(ctx, sceneId) {
  const k = keyLight(sceneId);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const g = ctx.createRadialGradient(k.x, k.y, 10, k.x, k.y, k.r);
  g.addColorStop(0, `rgba(${k.c},${k.a})`);
  g.addColorStop(1, `rgba(${k.c},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, SCENE_H);
  // Low mist hugging the ground, thickest far away (just above the floor line).
  const m = ctx.createLinearGradient(0, SCENE_H - 230, 0, SCENE_H - 60);
  m.addColorStop(0, 'rgba(200,190,230,0)');
  m.addColorStop(0.55, 'rgba(200,190,230,0.07)');
  m.addColorStop(1, 'rgba(200,190,230,0)');
  ctx.fillStyle = m;
  ctx.fillRect(0, SCENE_H - 230, W, 170);
  ctx.globalCompositeOperation = 'multiply';
  const v = ctx.createRadialGradient(W / 2, SCENE_H * 0.5, SCENE_H * 0.5, W / 2, SCENE_H * 0.5, W * 0.72);
  v.addColorStop(0, 'rgba(255,255,255,1)');
  v.addColorStop(1, 'rgba(176,150,176,1)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, W, SCENE_H);
  ctx.restore();
}
