// ROLE: the hand-drawn ink kit — seeded wobble lines, watercolour fills, paper grain.
// Every stroke is deterministic: the same seed always draws the same wobble,
// so screenshots reproduce exactly. No Date, no Math.random here.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A wobbly hand-drawn line through points: jitter each segment, keep ends fixed.
export function inkLine(ctx, pts, rnd, amp = 2.2) {
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const mx = (x0 + x1) / 2 + (rnd() - 0.5) * amp * 2;
    const my = (y0 + y1) / 2 + (rnd() - 0.5) * amp * 2;
    ctx.quadraticCurveTo(mx, my, x1, y1);
  }
  ctx.stroke();
}

// A wobbly closed shape: jittered polygon with a soft watercolour fill underneath.
export function inkShape(ctx, pts, rnd, fill, stroke, amp = 2.5, lineWidth = 2.5) {
  if (fill) {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  inkLine(ctx, [...pts, pts[0]], rnd, amp);
}

// Watercolour wash: several translucent jittered blobs inside a rect.
export function wash(ctx, x, y, w, h, color, rnd, blobs = 7, alpha = 0.16) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  for (let i = 0; i < blobs; i++) {
    const bx = x + rnd() * w;
    const by = y + rnd() * h;
    const br = 12 + rnd() * Math.min(w, h) * 0.28;
    ctx.beginPath();
    ctx.ellipse(bx, by, br, br * (0.55 + rnd() * 0.5), rnd() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// Paper grain: faint speckles over the whole frame, seeded so it never moves.
export function paperGrain(ctx, w, h, rnd, n = 900) {
  ctx.save();
  ctx.globalAlpha = 0.05;
  ctx.fillStyle = '#5a4632';
  for (let i = 0; i < n; i++) {
    const x = rnd() * w;
    const y = rnd() * h;
    ctx.fillRect(x, y, 1.6, 1.6);
  }
  ctx.restore();
}

// A soft radial glow (lamp light, sun) without canvas filters.
export function glow(ctx, x, y, r, color, alpha = 0.55) {
  const g = ctx.createRadialGradient(x, y, r * 0.1, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(255,182,61,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Small hand-drawn star / sparkle for "this is interactive" cues.
export function sparkle(ctx, x, y, r, rnd, color = '#ffb63d') {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  const j = () => (rnd() - 0.5) * 3;
  ctx.beginPath();
  ctx.moveTo(x - r + j(), y + j()); ctx.lineTo(x + r + j(), y + j());
  ctx.moveTo(x + j(), y - r + j()); ctx.lineTo(x + j(), y + r + j());
  ctx.stroke();
  ctx.restore();
}
