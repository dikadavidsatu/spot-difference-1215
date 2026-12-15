// scenes/market.js — Picture 2: "Market Square at Noon".
// Three stalls, a clock tower that cannot agree with itself, and pigeons
// conducting quality control on the cobblestones.
import {
  SCENE_W, SCENE_H, seeded, fillRR, circle, ellipse, poly, strokeLine,
  vGradient, radialGlow, groundShadow, cloud, cat, awning, bunting,
  windowPane, star, finishPicture, has,
} from '../draw-kit.js';

export const marketScene = {
  id: 'market',
  title: 'Market Square at Noon',
  subtitle: 'Fruit, flowers and a clock with opinions',
  timeLimit: 200,
  hintCount: 3,
  differences: [
    { id: 'clock-hands', x: 300, y: 112, r: 36, label: 'the tower clock tells a different time' },
    { id: 'awning-stripes', x: 116, y: 284, r: 38, label: 'the fruit stall awning changed stripes' },
    { id: 'flower-pots', x: 486, y: 366, r: 30, label: 'a flower pot walked off' },
    { id: 'bunting-flag', x: 300, y: 198, r: 26, label: 'one bunting flag changed colour' },
    { id: 'window-lit', x: 518, y: 196, r: 28, label: 'a window upstairs lit up' },
    { id: 'bakery-sign', x: 300, y: 308, r: 27, label: 'the bakery sign changed its mark' },
    { id: 'pigeon-missing', x: 452, y: 440, r: 26, label: 'a pigeon left the meeting' },
    { id: 'cat-bell', x: 224, y: 424, r: 24, label: 'the market cat lost its bell' },
  ],
  paint(ctx, mods) {
    paintSkyAndTown(ctx, mods);
    paintStalls(ctx, mods);
    paintSquare(ctx, mods);
    finishPicture(ctx, 2202);
  },
};

function paintSkyAndTown(ctx, mods) {
  ctx.fillStyle = vGradient(ctx, 0, 300, [[0, '#8fd0e8'], [0.7, '#cdeef2'], [1, '#fdf0d0']]);
  ctx.fillRect(0, 0, SCENE_W, 480);
  radialGlow(ctx, 66, 52, 86, 'rgba(255,226,150,0.8)', 'rgba(255,226,150,0)');
  circle(ctx, 66, 52, 24, '#ffe9a8');
  cloud(ctx, 168, 46, 0.8);
  cloud(ctx, 452, 38, 0.66, 'rgba(255,252,244,0.9)');
  cloud(ctx, 552, 84, 0.58);

  // left house
  fillRR(ctx, 14, 150, 148, 196, 4, '#f7e3bc');
  poly(ctx, [[6, 152], [170, 152], [88, 104]], '#c96f4a');
  poly(ctx, [[6, 152], [88, 104], [88, 152]], '#b85f3c');
  fillRR(ctx, 128, 116, 16, 30, 2, '#a87c6a'); // chimney
  windowPane(ctx, 34, 178, 34, 44, { curtain: '#ef6f6c' });
  windowPane(ctx, 104, 178, 34, 44, { lit: true });
  windowPane(ctx, 34, 248, 34, 44, {});
  fillRR(ctx, 104, 252, 36, 94, 16, '#7a5230'); // arched door
  circle(ctx, 132, 300, 2.6, '#f5b942');
  flowerBox(ctx, 30, 226, 42);
  flowerBox(ctx, 100, 226, 42);

  // right house
  fillRR(ctx, 438, 142, 150, 204, 4, '#f2d7c4');
  poly(ctx, [[430, 144], [596, 144], [513, 96]], '#a85a44');
  poly(ctx, [[513, 96], [596, 144], [513, 144]], '#96503c');
  fillRR(ctx, 462, 108, 16, 28, 2, '#a87c6a');
  windowPane(ctx, 458, 172, 34, 44, { curtain: '#2a9d8f' });
  windowPane(ctx, 502, 172, 34, 44, { lit: has(mods, 'window-lit') });
  windowPane(ctx, 458, 244, 34, 44, { lit: true });
  windowPane(ctx, 502, 244, 34, 44, { curtain: '#f5b942' });
  flowerBox(ctx, 454, 220, 42);
  flowerBox(ctx, 498, 292, 42);

  // clock tower in the middle
  fillRR(ctx, 254, 120, 92, 226, 4, '#efe0bd');
  fillRR(ctx, 254, 120, 14, 226, 4, '#e2cf9f');
  poly(ctx, [[244, 122], [356, 122], [300, 52]], '#5d7d8c');
  poly(ctx, [[300, 52], [356, 122], [300, 122]], '#4d6a78');
  strokeLine(ctx, 300, 52, 300, 34, '#33505f', 3);
  poly(ctx, [[300, 34], [300, 46], [320, 40]], '#ef6f6c');
  // clock face
  circle(ctx, 300, 112, 34, '#5d4632');
  circle(ctx, 300, 112, 29, '#fdf6e3');
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    strokeLine(ctx, 300 + Math.cos(a) * 23, 112 + Math.sin(a) * 23,
      300 + Math.cos(a) * 27, 112 + Math.sin(a) * 27, '#5d4632', i % 3 === 0 ? 3 : 1.8);
  }
  const twin = has(mods, 'clock-hands');
  const hourA = twin ? (2.6 / 12) * Math.PI * 2 - Math.PI / 2 : (10.17 / 12) * Math.PI * 2 - Math.PI / 2;
  const minA = twin ? (35 / 60) * Math.PI * 2 - Math.PI / 2 : (10 / 60) * Math.PI * 2 - Math.PI / 2;
  strokeLine(ctx, 300, 112, 300 + Math.cos(hourA) * 15, 112 + Math.sin(hourA) * 15, '#33505f', 4.4);
  strokeLine(ctx, 300, 112, 300 + Math.cos(minA) * 22, 112 + Math.sin(minA) * 22, '#33505f', 3.2);
  circle(ctx, 300, 112, 3.6, '#c94440');
  windowPane(ctx, 283, 176, 34, 46, { lit: true, frame: '#5d4632' });
  fillRR(ctx, 278, 262, 44, 84, 20, '#5d4632');
  fillRR(ctx, 286, 270, 28, 76, 14, '#7a5230');
  circle(ctx, 308, 310, 2.8, '#f5b942');

  // bunting strung across the square; the middle flag is the shy one
  const flags = ['#ef6f6c', '#f5b942', '#2a9d8f', '#7fb8dc', '#ef6f6c',
    has(mods, 'bunting-flag') ? '#7a5aa0' : '#f5b942',
    '#2a9d8f', '#7fb8dc', '#ef6f6c', '#f5b942', '#2a9d8f'];
  bunting(ctx, 150, 168, 450, 168, 34, flags, 11, 17);
  bunting(ctx, 20, 196, 254, 190, 22, ['#2a9d8f', '#fdf6e3', '#ef6f6c', '#f5b942'], 8, 14);
  bunting(ctx, 346, 190, 584, 196, 22, ['#f5b942', '#ef6f6c', '#fdf6e3', '#2a9d8f'], 8, 14);
}

function flowerBox(ctx, x, y, w) {
  fillRR(ctx, x, y, w, 9, 3, '#8a6238');
  const rnd = seeded(x * 3 + y);
  const colors = ['#ef6f6c', '#f5b942', '#e87ab0', '#fdf6e3'];
  for (let i = 0; i < 7; i++) {
    const fx = x + 4 + (i / 6) * (w - 8);
    circle(ctx, fx, y - 2 - rnd() * 4, 4.4, '#4d8a4a');
    circle(ctx, fx, y - 5 - rnd() * 4, 3.4, colors[i % colors.length]);
  }
}

function stallFrame(ctx, x, w, counterTone) {
  // posts + counter
  fillRR(ctx, x + 4, 292, 7, 104, 3, '#6b4a2e');
  fillRR(ctx, x + w - 11, 292, 7, 104, 3, '#6b4a2e');
  fillRR(ctx, x, 352, w, 46, 4, counterTone);
  fillRR(ctx, x - 4, 346, w + 8, 10, 4, '#8a6238');
  ctx.strokeStyle = 'rgba(70,48,26,0.4)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 4; i++) strokeLine(ctx, x + (w / 4) * i, 358, x + (w / 4) * i, 392, 'rgba(70,48,26,0.35)', 2);
}

function fruitPile(ctx, x, y, color, leaf = '#4d8a4a') {
  const spots = [[-16, 0], [0, 2], [16, 0], [-8, -11], [8, -11], [0, -21]];
  for (const [dx, dy] of spots) {
    circle(ctx, x + dx, y + dy, 9.5, color);
    ellipse(ctx, x + dx - 3, y + dy - 3.5, 3.4, 2.2, 'rgba(255,255,255,0.4)', -0.6);
  }
  ellipse(ctx, x + 3, y - 31, 6, 3, leaf, 0.5);
}

function paintStalls(ctx, mods) {
  // --- fruit stall (left) ---
  stallFrame(ctx, 36, 164, '#a87c4c');
  const awningColors = has(mods, 'awning-stripes') ? ['#7a5aa0', '#fdf6e3'] : ['#e0524d', '#fdf6e3'];
  awning(ctx, 28, 262, 180, 30, awningColors, 8);
  fruitPile(ctx, 66, 340, '#e0524d');
  fruitPile(ctx, 118, 340, '#f08c2e');
  fruitPile(ctx, 168, 340, '#a8c256');
  // grape bunches hanging from the awning edge
  for (const gx of [52, 184]) {
    strokeLine(ctx, gx, 296, gx, 306, '#4d8a4a', 2.4);
    for (const [dx, dy] of [[0, 0], [-6, 7], [6, 7], [-3, 14], [3, 14], [0, 21]]) {
      circle(ctx, gx + dx, 310 + dy, 5.2, '#7a5aa0');
    }
  }
  fillRR(ctx, 44, 398, 46, 30, 3, '#b98a52'); // crate of lemons in front
  for (const [dx, dy] of [[12, 8], [26, 6], [19, 16], [33, 15]]) ellipse(ctx, 44 + dx, 398 + dy, 7, 5.4, '#f2d13c', 0.4);

  // --- bakery stall (centre) ---
  stallFrame(ctx, 222, 156, '#96703f');
  awning(ctx, 214, 262, 172, 30, ['#2a9d8f', '#fdf6e3'], 8);
  // loaves on the counter
  for (const [lx, tone] of [[248, '#d9a05b'], [288, '#c98d45'], [328, '#e2b06a'], [360, '#d9a05b']]) {
    ellipse(ctx, lx, 338, 19, 11, tone);
    ctx.strokeStyle = 'rgba(120,78,34,0.7)';
    ctx.lineWidth = 2;
    for (const off of [-8, 0, 8]) {
      ctx.beginPath();
      ctx.arc(lx + off, 334, 4.6, Math.PI * 1.15, Math.PI * 1.75);
      ctx.stroke();
    }
  }
  // baguettes in a tall basket
  poly(ctx, [[232, 352], [256, 352], [250, 398], [238, 398]], '#8a6238');
  for (const [bx, tilt] of [[238, -0.24], [246, -0.05], [253, 0.16]]) {
    ctx.save();
    ctx.translate(bx, 330);
    ctx.rotate(tilt);
    fillRR(ctx, -4.5, -34, 9, 44, 4.5, '#e2b06a');
    ctx.restore();
  }
  // hanging sign: a loaf, unless the twin repainted it
  strokeLine(ctx, 288, 294, 288, 300, '#5d4632', 2.2);
  strokeLine(ctx, 312, 294, 312, 300, '#5d4632', 2.2);
  fillRR(ctx, 276, 300, 48, 34, 6, '#fdf1d7');
  ctx.strokeStyle = '#8a6238';
  ctx.lineWidth = 2.4;
  ctx.strokeRect(276, 300, 48, 34);
  if (has(mods, 'bakery-sign')) {
    star(ctx, 300, 317, 12, '#f5b942');
  } else {
    ellipse(ctx, 300, 318, 15, 8.5, '#d9a05b');
    ctx.strokeStyle = 'rgba(120,78,34,0.8)';
    ctx.lineWidth = 2;
    for (const off of [-6, 1, 8]) {
      ctx.beginPath();
      ctx.arc(300 + off, 315, 3.8, Math.PI * 1.15, Math.PI * 1.75);
      ctx.stroke();
    }
  }

  // --- flower stall (right) ---
  stallFrame(ctx, 404, 164, '#a87c4c');
  awning(ctx, 396, 262, 180, 30, ['#f0a13c', '#fdf6e3'], 8);
  const buckets = [
    { x: 434, colors: ['#ef6f6c', '#e87ab0', '#fdf6e3'] },
    { x: 486, colors: ['#f5b942', '#f08c2e', '#ef6f6c'] },
    { x: 536, colors: ['#b48ad6', '#7fb8dc', '#e87ab0'] },
  ];
  for (const b of buckets) {
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + (i - 2.5) * 0.34;
      const fx = b.x + Math.cos(a) * 30;
      const fy = 344 + Math.sin(a) * 30;
      strokeLine(ctx, b.x, 348, fx, fy, '#4d8a4a', 2.4);
      for (let p = 0; p < 5; p++) {
        const pa = (p / 5) * Math.PI * 2;
        circle(ctx, fx + Math.cos(pa) * 4.6, fy + Math.sin(pa) * 4.6, 4.2, b.colors[i % 3]);
      }
      circle(ctx, fx, fy, 3, '#fdf6e3');
    }
    poly(ctx, [[b.x - 15, 346], [b.x + 15, 346], [b.x + 11, 380], [b.x - 11, 380]], '#7d8a94');
    fillRR(ctx, b.x - 16, 342, 32, 7, 3, '#5d6a74');
  }
  // potted plants along the front; one may be missing
  const pots = has(mods, 'flower-pots') ? [428, 544] : [428, 486, 544];
  for (const px of pots) {
    poly(ctx, [[px - 13, 398], [px + 13, 398], [px + 9, 424], [px - 9, 424]], '#c96f4a');
    fillRR(ctx, px - 14, 392, 28, 8, 3, '#b85f3c');
    circle(ctx, px - 7, 386, 8, '#4d8a4a');
    circle(ctx, px + 7, 384, 9, '#5da354');
    circle(ctx, px, 376, 8.5, '#4d8a4a');
    circle(ctx, px - 4, 380, 3.4, '#ef6f6c');
    circle(ctx, px + 6, 374, 3.4, '#f5b942');
  }
}

function pigeon(ctx, x, y, s, flip, tone) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * s, s);
  groundShadow(ctx, 0, 9, 15, 0.16);
  poly(ctx, [[-11, -2], [-23, -8], [-21, 3], [-11, 4]], tone);
  ellipse(ctx, 0, -4, 14, 9.5, tone);
  ellipse(ctx, 4, -1, 9, 6, 'rgba(255,255,255,0.35)');
  circle(ctx, 12, -12, 6.4, tone);
  ellipse(ctx, 10, -8, 5, 4.4, '#3d9d8f'); // iridescent neck
  poly(ctx, [[17.5, -13], [24, -10.5], [17.5, -8.5]], '#e08a3c');
  circle(ctx, 13.5, -13.5, 1.5, '#1c2b33');
  ellipse(ctx, -2, -6, 8.5, 5, 'rgba(0,0,0,0.14)', -0.3);
  strokeLine(ctx, -2, 5, -2, 10, '#e08a3c', 2);
  strokeLine(ctx, 4, 5, 4, 10, '#e08a3c', 2);
  ctx.restore();
}

function paintSquare(ctx, mods) {
  // cobblestones
  ctx.fillStyle = vGradient(ctx, 396, 480, [[0, '#d9c9a8'], [1, '#bfa87e']]);
  ctx.fillRect(0, 396, SCENE_W, 84);
  const rnd = seeded(4242);
  ctx.strokeStyle = 'rgba(120,98,64,0.45)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row++) {
    const y = 404 + row * 20;
    for (let i = 0; i < 15; i++) {
      const x = i * 42 + (row % 2) * 21 + rnd() * 4;
      ctx.beginPath();
      ctx.ellipse(x, y, 19, 8.5, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  // a hand cart of pumpkins, left foreground
  groundShadow(ctx, 118, 462, 58);
  poly(ctx, [[66, 428], [168, 428], [156, 452], [78, 452]], '#8a6238');
  for (const [px, py, r] of [[92, 420, 15], [122, 414, 17], [148, 422, 14]]) {
    circle(ctx, px, py, r, '#e07b2e');
    ctx.strokeStyle = 'rgba(150,80,20,0.55)';
    ctx.lineWidth = 2;
    for (const off of [-0.5, 0, 0.5]) {
      ctx.beginPath();
      ctx.ellipse(px + off * r, py, r * 0.42, r * 0.94, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    fillRR(ctx, px - 2.5, py - r - 5, 5, 7, 2, '#4d8a4a');
  }
  circle(ctx, 92, 458, 13, '#5d4632');
  circle(ctx, 92, 458, 5, '#b98a52');
  strokeLine(ctx, 160, 440, 196, 458, '#6b4a2e', 5);

  // the market cat, bell and all (usually)
  cat(ctx, 216, 452, 0.95, '#5d6a74', '#fdf1d7', 1);
  if (!has(mods, 'cat-bell')) {
    ctx.strokeStyle = '#c94440';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.arc(222, 419, 8.5, 0.25 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
    circle(ctx, 224, 428, 4.4, '#f5b942');
    circle(ctx, 222.6, 426.6, 1.4, '#ffe9b0');
  }
  // scattered crumbs and the pigeon parliament
  const crumb = seeded(15);
  ctx.fillStyle = '#e8d9ae';
  for (let i = 0; i < 22; i++) ctx.fillRect(268 + crumb() * 240, 428 + crumb() * 40, 3.4, 2.4);
  pigeon(ctx, 312, 446, 0.95, 1, '#8b98a5');
  pigeon(ctx, 368, 458, 1.05, -1, '#7d8a99');
  if (!has(mods, 'pigeon-missing')) pigeon(ctx, 452, 440, 0.92, 1, '#97a5b2');
  pigeon(ctx, 520, 460, 1.0, -1, '#8494a2');
}
