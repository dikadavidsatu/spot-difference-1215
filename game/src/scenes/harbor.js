// scenes/harbor.js — Picture 1: "Harbor at Dawn".
// The twin panel is painted by the same hand with a set of difference ids
// switched on; each id below flips exactly one small thing in the picture.
import {
  SCENE_W, SCENE_H, seeded, rr, fillRR, circle, ellipse, poly, strokeLine,
  vGradient, radialGlow, groundShadow, cloud, cat, lantern, bunting,
  finishPicture, has,
} from '../draw-kit.js';

export const harborScene = {
  id: 'harbor',
  title: 'Harbor at Dawn',
  subtitle: 'Boats, buoys and one very smug cat',
  timeLimit: 180,
  hintCount: 3,
  differences: [
    { id: 'lighthouse-band', x: 80, y: 198, r: 34, label: 'a lighthouse band changed colour' },
    { id: 'buoy-colour', x: 352, y: 364, r: 27, label: 'the buoy was repainted' },
    { id: 'lantern-unlit', x: 428, y: 326, r: 29, label: 'a dock lantern went out' },
    { id: 'boat-flag', x: 252, y: 192, r: 26, label: 'the big boat lost its pennant' },
    { id: 'gull-missing', x: 528, y: 66, r: 26, label: 'a gull flew away' },
    { id: 'cloud-missing', x: 392, y: 76, r: 34, label: 'a little cloud drifted off' },
    { id: 'fish-count', x: 172, y: 418, r: 31, label: 'one fish left the crate' },
  ],
  paint(ctx, mods) {
    paintSky(ctx, mods);
    paintSea(ctx, mods);
    paintLighthouse(ctx, mods);
    paintBoats(ctx, mods);
    paintDock(ctx, mods);
    finishPicture(ctx, 1101);
  },
};

function paintSky(ctx, mods) {
  ctx.fillStyle = vGradient(ctx, 0, 260, [[0, '#7fb8dc'], [0.55, '#c9e4ec'], [1, '#fde9c2']]);
  ctx.fillRect(0, 0, SCENE_W, 262);
  // low sun with a warm halo
  radialGlow(ctx, 468, 122, 120, 'rgba(255,214,130,0.75)', 'rgba(255,214,130,0)');
  circle(ctx, 468, 122, 33, '#ffd98a');
  circle(ctx, 468, 122, 27, '#ffe9b0');
  cloud(ctx, 128, 58, 1.05);
  cloud(ctx, 286, 40, 0.72, 'rgba(255,250,238,0.9)');
  if (!has(mods, 'cloud-missing')) cloud(ctx, 392, 76, 0.62);
  cloud(ctx, 548, 132, 0.8, 'rgba(255,244,224,0.88)');
  // distant headlands
  poly(ctx, [[0, 252], [70, 206], [150, 238], [228, 252]], '#7d9db0');
  poly(ctx, [[330, 252], [430, 214], [520, 240], [600, 228], [600, 252]], '#8fadc0');
  poly(ctx, [[0, 252], [70, 206], [104, 224], [60, 252]], '#6d8fa5');
  // gulls: little double-arcs riding the morning
  const gulls = [[176, 96, 1], [232, 72, 0.8], [322, 108, 0.9], [528, 66, 1.05], [566, 96, 0.75]];
  for (const [x, y, s] of gulls) {
    if (x === 528 && has(mods, 'gull-missing')) continue;
    gull(ctx, x, y, s);
  }
}

function gull(ctx, x, y, s) {
  ctx.strokeStyle = '#33505f';
  ctx.lineWidth = 2.6 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 9 * s, y, 9 * s, Math.PI * 1.08, Math.PI * 1.92);
  ctx.arc(x + 9 * s, y, 9 * s, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  ellipse(ctx, x, y + 1.5 * s, 4.6 * s, 2.6 * s, '#f4f8f9');
}

function paintSea(ctx, mods) {
  ctx.fillStyle = vGradient(ctx, 252, 396, [[0, '#5fb3b8'], [0.5, '#3d93a5'], [1, '#2c7d94']]);
  ctx.fillRect(0, 252, SCENE_W, 146);
  // sun glitter path
  const rnd = seeded(77);
  ctx.fillStyle = 'rgba(255,224,150,0.55)';
  for (let i = 0; i < 46; i++) {
    const y = 258 + rnd() * 128;
    const spread = 14 + (y - 252) * 0.42;
    const x = 468 + (rnd() - 0.5) * 2 * spread;
    ctx.fillRect(x, y, 7 + rnd() * 15, 2.4);
  }
  // wavelets everywhere else
  ctx.strokeStyle = 'rgba(235,250,250,0.5)';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  const wr = seeded(31);
  for (let i = 0; i < 42; i++) {
    const x = 14 + wr() * 572;
    const y = 264 + wr() * 122;
    const w = 10 + wr() * 16;
    ctx.beginPath();
    ctx.arc(x, y, w / 2, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
  }
  // the channel buoy, bobbing
  const buoy = has(mods, 'buoy-colour') ? '#f2c230' : '#e0524d';
  ellipse(ctx, 352, 380, 21, 5.5, 'rgba(20,60,75,0.3)');
  poly(ctx, [[338, 378], [366, 378], [359, 356], [345, 356]], buoy);
  fillRR(ctx, 342, 364, 20, 6, 3, '#fdf6e3');
  strokeLine(ctx, 352, 356, 352, 344, '#5d4632', 3.4);
  circle(ctx, 352, 341, 5, buoy);
  circle(ctx, 352, 341, 2.2, '#ffe9b0');
}

function paintLighthouse(ctx, mods) {
  // rocks
  poly(ctx, [[18, 306], [52, 272], [96, 266], [132, 288], [142, 306]], '#5d707c');
  poly(ctx, [[40, 306], [72, 280], [108, 306]], '#4d606c');
  ellipse(ctx, 84, 308, 66, 7, 'rgba(240,252,252,0.55)');
  // tower, banded
  const bands = ['#fdf6e3', '#e0524d', '#fdf6e3', '#e0524d', '#fdf6e3'];
  const topY = 128, botY = 278, bandH = (botY - topY) / bands.length;
  for (let i = 0; i < bands.length; i++) {
    const y = topY + i * bandH;
    const wTop = 25 + (i / bands.length) * 13;
    const wBot = 25 + ((i + 1) / bands.length) * 13;
    let color = bands[i];
    if (i === 2 && has(mods, 'lighthouse-band')) color = '#2a9d8f';
    poly(ctx, [[80 - wTop / 2, y], [80 + wTop / 2, y], [80 + wBot / 2, y + bandH], [80 - wBot / 2, y + bandH]], color);
  }
  // door + two windows up the tower
  fillRR(ctx, 72, 246, 16, 30, 7, '#5d4632');
  circle(ctx, 84.5, 262, 1.8, '#f5b942');
  fillRR(ctx, 74, 206, 12, 16, 5, '#33505f');
  fillRR(ctx, 74, 150, 12, 16, 5, '#ffd98a');
  // gallery + lamp room + roof
  fillRR(ctx, 58, 118, 44, 8, 3, '#33505f');
  for (let i = 0; i < 6; i++) strokeLine(ctx, 62 + i * 7.4, 118, 62 + i * 7.4, 108, '#33505f', 2.2);
  fillRR(ctx, 66, 92, 28, 20, 3, '#ffe9b0');
  strokeLine(ctx, 80, 92, 80, 112, '#33505f', 2.4);
  radialGlow(ctx, 80, 102, 30, 'rgba(255,220,140,0.65)', 'rgba(255,220,140,0)');
  poly(ctx, [[62, 94], [98, 94], [80, 74]], '#c94440');
  circle(ctx, 80, 72, 3.6, '#33505f');
  // keeper's cottage tucked beside the tower
  fillRR(ctx, 104, 244, 52, 36, 3, '#fdf1d7');
  poly(ctx, [[100, 246], [160, 246], [130, 224]], '#c96f4a');
  fillRR(ctx, 122, 256, 15, 24, 2, '#7a5230');
  fillRR(ctx, 108, 254, 11, 12, 2, '#ffd98a');
  fillRR(ctx, 142, 254, 11, 12, 2, '#bfe0ea');
}

function sailboat(ctx, x, y, s, hull, sail, trim) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ellipse(ctx, 0, 26, 52, 6, 'rgba(20,60,75,0.28)');
  strokeLine(ctx, 0, 8, 0, -104, '#6b4a2e', 4.4); // mast
  strokeLine(ctx, 0, -100, 40, 6, 'rgba(60,50,40,0.55)', 1.6); // rigging
  strokeLine(ctx, 0, -100, -44, 6, 'rgba(60,50,40,0.55)', 1.6);
  poly(ctx, [[3, -98], [3, 2], [42, 2]], sail); // mainsail
  poly(ctx, [[-3, -88], [-3, 2], [-36, 2]], '#fdf6e3'); // jib
  poly(ctx, [[3, -98], [3, -66], [20, -66]], trim); // sail patch stripe
  poly(ctx, [[-48, 6], [48, 6], [36, 26], [-34, 26]], hull); // hull
  fillRR(ctx, -48, 2, 96, 7, 3, trim);
  for (const px of [-26, -8, 10, 27]) circle(ctx, px, 16, 3.6, '#fdf6e3');
  ctx.restore();
}

function paintBoats(ctx, mods) {
  sailboat(ctx, 540, 276, 0.52, '#7a5aa0', '#f3e5c3', '#5d4480');
  sailboat(ctx, 436, 318, 0.78, '#2a9d8f', '#fdf6e3', '#1f7a6e');
  sailboat(ctx, 238, 304, 1.06, '#c94440', '#fff8e8', '#8f322f');
  // the big boat's pennant, flying from the masthead
  if (!has(mods, 'boat-flag')) {
    poly(ctx, [[238, 192], [238, 206], [266, 199]], '#f5b942');
  }
  // a rowing boat tied near the dock
  ellipse(ctx, 320, 392, 40, 5, 'rgba(20,60,75,0.3)');
  poly(ctx, [[284, 380], [358, 380], [344, 396], [296, 396]], '#8a6238');
  fillRR(ctx, 284, 376, 74, 6, 3, '#a87c4c');
  strokeLine(ctx, 306, 378, 288, 362, '#6b4a2e', 3.4); // oar
  ellipse(ctx, 286, 360, 8, 3.6, '#a87c4c', -0.7);
}

function crate(ctx, x, y, w, h, tone = '#b98a52') {
  fillRR(ctx, x, y, w, h, 3, tone);
  ctx.strokeStyle = 'rgba(90,62,32,0.65)';
  ctx.lineWidth = 2;
  rr(ctx, x + 2, y + 2, w - 4, h - 4, 2);
  ctx.stroke();
  strokeLine(ctx, x + 3, y + h / 2, x + w - 3, y + h / 2, 'rgba(90,62,32,0.5)', 2);
}

function barrel(ctx, x, y, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = '#9a6b3d';
  ctx.beginPath();
  ctx.moveTo(-15, -34);
  ctx.quadraticCurveTo(-20, -17, -15, 0);
  ctx.lineTo(15, 0);
  ctx.quadraticCurveTo(20, -17, 15, -34);
  ctx.closePath();
  ctx.fill();
  ellipse(ctx, 0, -34, 15, 4.6, '#b98a52');
  ctx.strokeStyle = '#5d4632';
  ctx.lineWidth = 3;
  for (const yy of [-27, -8]) {
    ctx.beginPath();
    ctx.moveTo(-17.5, yy);
    ctx.quadraticCurveTo(0, yy + 4, 17.5, yy);
    ctx.stroke();
  }
  ctx.restore();
}

function fish(ctx, x, y, s, color, flip = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * s, s);
  ellipse(ctx, 0, 0, 17, 7, color);
  poly(ctx, [[-15, 0], [-26, -8], [-26, 8]], color);
  circle(ctx, 10, -2, 2, '#1c2b33');
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(3, 0, 6, -1.1, 1.1);
  ctx.stroke();
  ctx.restore();
}

function paintDock(ctx, mods) {
  // boardwalk
  ctx.fillStyle = vGradient(ctx, 394, 480, [[0, '#a87c4c'], [1, '#7d5a34']]);
  ctx.fillRect(0, 394, SCENE_W, 86);
  ctx.strokeStyle = 'rgba(80,55,28,0.55)';
  ctx.lineWidth = 2;
  for (const y of [412, 432, 454]) strokeLine(ctx, 0, y, SCENE_W, y, 'rgba(80,55,28,0.5)', 2);
  const rnd = seeded(9);
  for (let i = 0; i < 26; i++) {
    const x = rnd() * 590;
    const y = 398 + rnd() * 76;
    strokeLine(ctx, x, y, x + 16 + rnd() * 26, y, 'rgba(90,62,32,0.35)', 1.6);
  }
  fillRR(ctx, 0, 390, SCENE_W, 8, 2, '#8a6238'); // dock edge
  for (const px of [30, 210, 390, 566]) fillRR(ctx, px, 394, 13, 34, 3, '#6b4a2e'); // piles

  // lantern posts with bunting strung between them
  for (const px of [176, 428]) {
    fillRR(ctx, px - 3.5, 330, 7, 66, 3, '#4a3a28');
    circle(ctx, px, 328, 4.6, '#4a3a28');
  }
  bunting(ctx, 176, 336, 428, 336, 26, ['#ef6f6c', '#f5b942', '#2a9d8f', '#fdf6e3', '#7fb8dc'], 11, 16);
  lantern(ctx, 176, 318, 1.05, true);
  lantern(ctx, 428, 318, 1.05, !has(mods, 'lantern-unlit'));

  // crates, the cat, and the morning catch
  groundShadow(ctx, 96, 446, 62);
  crate(ctx, 44, 404, 62, 40);
  crate(ctx, 58, 368, 52, 38, '#c79a5e');
  crate(ctx, 106, 412, 56, 34, '#a87c4c');
  cat(ctx, 84, 368, 0.92, '#e08a3c', '#fdf1d7', 1);
  // fish crate
  crate(ctx, 140, 420, 66, 30, '#8fa8a0');
  const fishCount = has(mods, 'fish-count') ? 2 : 3;
  const fishSpots = [[160, 416, '#7fb8dc', 1], [186, 410, '#a8c8d8', -1], [172, 424, '#5f9db8', 1]];
  for (let i = 0; i < fishCount; i++) {
    const [fx, fy, fc, ff] = fishSpots[i];
    fish(ctx, fx, fy, 0.82, fc, ff);
  }
  // rope coil + bucket
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 4.4;
  for (const r of [15, 10, 5.5]) {
    ctx.beginPath();
    ctx.ellipse(258, 444, r, r * 0.42, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  poly(ctx, [[300, 424], [330, 424], [325, 450], [305, 450]], '#7d8a94');
  fillRR(ctx, 298, 420, 34, 6, 3, '#5d6a74');
  ellipse(ctx, 315, 421, 14, 3.4, '#a8c8d8');

  // barrels and a hanging sign on the right
  groundShadow(ctx, 512, 452, 66);
  barrel(ctx, 478, 450, 1.06);
  barrel(ctx, 516, 452, 1.18);
  barrel(ctx, 497, 414, 0.94);
  fillRR(ctx, 552, 352, 7, 98, 3, '#4a3a28');
  strokeLine(ctx, 555, 358, 516, 358, '#4a3a28', 5);
  fillRR(ctx, 492, 362, 52, 34, 5, '#fdf1d7');
  ctx.strokeStyle = '#8a6238';
  ctx.lineWidth = 2.4;
  rr(ctx, 492, 362, 52, 34, 5);
  ctx.stroke();
  fish(ctx, 518, 379, 0.78, '#2a7d94', 1);
  // a perched gull supervising everything
  ellipse(ctx, 555, 344, 11, 7.5, '#f4f8f9');
  circle(ctx, 564, 337, 5.6, '#f4f8f9');
  poly(ctx, [[569, 337], [578, 339.5], [569, 341]], '#f0a13c');
  circle(ctx, 565.5, 336, 1.3, '#1c2b33');
  poly(ctx, [[546, 342], [536, 336], [544, 348]], '#c8d6dc');
  strokeLine(ctx, 552, 351, 552, 356, '#f0a13c', 2);
  strokeLine(ctx, 558, 351, 558, 356, '#f0a13c', 2);
}
