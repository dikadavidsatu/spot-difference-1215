// draw-kit.js — the shared paintbox. Every scene is drawn with these small
// helpers so the five pictures share one flat-illustration hand: soft shapes,
// a whisper of darker outline, seeded texture that lands identically on both
// panels (a difference must be a difference, never a dice roll).

export const SCENE_W = 600;
export const SCENE_H = 480;

// Deterministic pseudo-random stream: same seed, same speckles, both panels.
export function seeded(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function fillRR(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  rr(ctx, x, y, w, h, r);
  ctx.fill();
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function strokeLine(ctx, x1, y1, x2, y2, color, width, cap = 'round') {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function vGradient(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  for (const [at, color] of stops) g.addColorStop(at, color);
  return g;
}

export function radialGlow(ctx, x, y, r, inner, outer) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, inner);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

// A soft drop shadow blob under objects that sit on the ground.
export function groundShadow(ctx, x, y, rx, alpha = 0.18) {
  ellipse(ctx, x, y, rx, rx * 0.22, `rgba(20,35,45,${alpha})`);
}

// Puffy flat cloud built from overlapping ellipses.
export function cloud(ctx, x, y, s, color = 'rgba(255,252,244,0.95)') {
  ellipse(ctx, x, y, 34 * s, 15 * s, color);
  ellipse(ctx, x - 24 * s, y + 4 * s, 22 * s, 11 * s, color);
  ellipse(ctx, x + 26 * s, y + 4 * s, 24 * s, 12 * s, color);
  ellipse(ctx, x + 2 * s, y - 9 * s, 22 * s, 13 * s, color);
}

// Five-point star, filled.
export function star(ctx, x, y, r, color, rot = -Math.PI / 2) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

// A little songbird silhouette: body, head, beak, tail, wing.
export function bird(ctx, x, y, s, body, belly, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * s, s);
  poly(ctx, [[-12, 2], [-24, -6], [-22, 6], [-12, 8]], body); // tail
  ellipse(ctx, 0, 0, 15, 10.5, body);
  ellipse(ctx, 3, 3.5, 10, 6.5, belly);
  circle(ctx, 12, -7, 7.5, body);
  poly(ctx, [[18, -8], [27, -5.5], [18, -3.5]], '#f0a13c'); // beak
  circle(ctx, 14, -8.5, 1.7, '#1c2b33');
  ellipse(ctx, -2, -1, 9, 5.5, 'rgba(0,0,0,0.16)', -0.35); // wing
  ctx.restore();
}

// A sitting cat, side profile: haunch, chest, head, ear, tail curl.
export function cat(ctx, x, y, s, fur, patch, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * s, s);
  // tail curling around the front paws
  ctx.strokeStyle = fur;
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-13, -2);
  ctx.quadraticCurveTo(-26, 2, -14, 6);
  ctx.quadraticCurveTo(-2, 9, 10, 6);
  ctx.stroke();
  ellipse(ctx, -6, -12, 13, 15, fur); // haunch
  ellipse(ctx, 4, -15, 10.5, 16, fur); // chest
  ellipse(ctx, 6, -8, 6.5, 9, patch); // chest patch
  fillRR(ctx, 6, -12, 5.5, 17, 2.7, fur); // front leg
  ellipse(ctx, 10, 5.5, 6, 3, fur); // paw
  circle(ctx, 7, -34, 10.5, fur); // head
  poly(ctx, [[-1, -41], [1.5, -50], [6, -42.5]], fur); // ear L
  poly(ctx, [[9, -43], [15, -50], [16.5, -41]], fur); // ear R
  poly(ctx, [[1.2, -42.5], [2.6, -47.5], [5, -43.5]], '#f2a7a0');
  poly(ctx, [[11, -43.5], [14.6, -47.8], [15.4, -42.5]], '#f2a7a0');
  ellipse(ctx, 12.5, -30, 4.6, 3.6, patch); // muzzle
  circle(ctx, 15.5, -31.5, 1.5, '#d96a6a'); // nose
  ctx.strokeStyle = '#1c2b33';
  ctx.lineWidth = 1.7;
  ctx.beginPath(); // contented closed eye
  ctx.arc(9.5, -35.5, 2.6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  ctx.restore();
}

// Round leafy tree: trunk, three canopy blobs, optional fruit dots.
export function tree(ctx, x, y, s, greens, fruit = null, fruitSpots = []) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  poly(ctx, [[-6, 0], [-3.5, -52], [3.5, -52], [7, 0]], '#7a5230');
  strokeLine(ctx, -2, -40, -20, -58, '#7a5230', 6);
  strokeLine(ctx, 2, -44, 20, -62, '#7a5230', 6);
  circle(ctx, -24, -66, 27, greens[0]);
  circle(ctx, 24, -70, 29, greens[0]);
  circle(ctx, 0, -88, 34, greens[1]);
  circle(ctx, -14, -80, 20, greens[2]);
  circle(ctx, 16, -84, 19, greens[2]);
  if (fruit) for (const [fx, fy] of fruitSpots) circle(ctx, fx, fy, 4.2, fruit);
  ctx.restore();
}

// Striped awning with a scalloped hem.
export function awning(ctx, x, y, w, h, colors, stripes = 7) {
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.moveTo(x + i * sw, y);
    ctx.lineTo(x + (i + 1) * sw, y);
    ctx.lineTo(x + (i + 1) * sw + 5, y + h);
    ctx.lineTo(x + i * sw - 5, y + h);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x + (i + 0.5) * sw, y + h, sw / 2, 0, Math.PI);
    ctx.fill();
  }
}

// Sagging string of bunting flags or bulbs between two points.
export function bunting(ctx, x1, y1, x2, y2, sag, flagColors, count = 9, flagH = 15) {
  ctx.strokeStyle = 'rgba(40,45,55,0.55)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    const fw = Math.abs(x2 - x1) / count * 0.72;
    poly(ctx, [[px - fw / 2, py], [px + fw / 2, py], [px, py + flagH]], flagColors[i % flagColors.length]);
  }
}

export function stringLights(ctx, x1, y1, x2, y2, sag, bulbColors, count = 11, lit = true) {
  ctx.strokeStyle = 'rgba(20,24,34,0.8)';
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  ctx.stroke();
  const bulbs = [];
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const px = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const py = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    strokeLine(ctx, px, py, px, py + 5, 'rgba(20,24,34,0.8)', 1.6);
    const color = bulbColors[i % bulbColors.length];
    if (lit) radialGlow(ctx, px, py + 10, 15, color + '55', color + '00');
    circle(ctx, px, py + 10, 4.6, lit ? color : '#8b93a0');
    bulbs.push([px, py + 10]);
  }
  return bulbs;
}

// Hanging lantern: cap, glass body, warm core when lit.
export function lantern(ctx, x, y, s, lit, frame = '#33414e') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  if (lit) radialGlow(ctx, 0, 4, 34, 'rgba(255,196,86,0.5)', 'rgba(255,196,86,0)');
  poly(ctx, [[-9, -8], [9, -8], [5, -15], [-5, -15]], frame);
  fillRR(ctx, -8, -8, 16, 20, 4, lit ? '#ffd98a' : '#aebfc6');
  strokeLine(ctx, -8, -1, 8, -1, frame, 1.6);
  strokeLine(ctx, 0, -8, 0, 12, frame, 1.6);
  if (lit) ellipse(ctx, 0, 3, 3.4, 5.5, '#fff3cf');
  fillRR(ctx, -6, 12, 12, 3.4, 1.6, frame);
  ctx.restore();
}

// Window with frame, cross bars, optional warm light and curtains.
export function windowPane(ctx, x, y, w, h, opts = {}) {
  const { lit = false, curtain = null, frame = '#5d4632', glass = '#bfe0ea' } = opts;
  fillRR(ctx, x - 3, y - 3, w + 6, h + 6, 4, frame);
  ctx.fillStyle = lit ? '#ffd98a' : glass;
  ctx.fillRect(x, y, w, h);
  if (!lit) {
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    poly(ctx, [[x + 3, y + h], [x + w * 0.42, y], [x + w * 0.66, y], [x + w * 0.3, y + h]]);
  }
  if (curtain) {
    ctx.fillStyle = curtain;
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x + w * 0.34, y);
    ctx.quadraticCurveTo(x + w * 0.16, y + h * 0.55, x + w * 0.3, y + h);
    ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + w, y); ctx.lineTo(x + w * 0.66, y);
    ctx.quadraticCurveTo(x + w * 0.84, y + h * 0.55, x + w * 0.7, y + h);
    ctx.lineTo(x + w, y + h); ctx.closePath(); ctx.fill();
  }
  strokeLine(ctx, x + w / 2, y, x + w / 2, y + h, frame, 3);
  strokeLine(ctx, x, y + h / 2, x + w, y + h / 2, frame, 3);
}

// Paper grain + gentle vignette, identical on both panels.
export function finishPicture(ctx, seed) {
  const rnd = seeded(seed);
  ctx.fillStyle = 'rgba(255,255,255,0.05)';
  for (let i = 0; i < 260; i++) ctx.fillRect(rnd() * SCENE_W, rnd() * SCENE_H, 1.6, 1.6);
  ctx.fillStyle = 'rgba(20,30,40,0.045)';
  for (let i = 0; i < 200; i++) ctx.fillRect(rnd() * SCENE_W, rnd() * SCENE_H, 1.6, 1.6);
  const g = ctx.createRadialGradient(300, 230, 240, 300, 240, 470);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(12,24,34,0.20)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, SCENE_W, SCENE_H);
}

// Convenience: is this difference active on the twin panel?
export const has = (mods, id) => mods.has(id);
