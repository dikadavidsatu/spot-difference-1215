// scenes/garden.js — Picture 3: "The Cottage Garden".
// Washing on the line, bees on duty, a frog with strong opinions about
// his lily pad, and a wreath that may or may not be on the door.
import {
  SCENE_W, SCENE_H, seeded, fillRR, circle, ellipse, poly, strokeLine,
  vGradient, radialGlow, groundShadow, cloud, tree, windowPane,
  finishPicture, has,
} from '../draw-kit.js';

export const gardenScene = {
  id: 'garden',
  title: 'The Cottage Garden',
  subtitle: 'Bees, washing and one missing apple',
  timeLimit: 220,
  hintCount: 3,
  differences: [
    { id: 'chimney-smoke', x: 254, y: 104, r: 30, label: 'a puff of chimney smoke vanished' },
    { id: 'curtain-colour', x: 118, y: 264, r: 30, label: 'the curtains changed colour' },
    { id: 'door-wreath', x: 182, y: 294, r: 27, label: 'the door wreath is gone' },
    { id: 'tree-apple', x: 432, y: 208, r: 27, label: 'an apple left the tree' },
    { id: 'washing-shirt', x: 358, y: 240, r: 29, label: 'a shirt on the line changed colour' },
    { id: 'birdhouse-roof', x: 38, y: 280, r: 27, label: 'the birdhouse got a new roof' },
    { id: 'sunflower-count', x: 86, y: 418, r: 32, label: 'a sunflower bowed out' },
    { id: 'bee-missing', x: 498, y: 364, r: 26, label: 'a bee clocked off early' },
    { id: 'pond-frog', x: 432, y: 448, r: 28, label: 'the frog abandoned his lily pad' },
  ],
  paint(ctx, mods) {
    paintSkyAndHills(ctx, mods);
    paintCottage(ctx, mods);
    paintTreeAndLine(ctx, mods);
    paintGarden(ctx, mods);
    finishPicture(ctx, 3303);
  },
};

function paintSkyAndHills(ctx, mods) {
  ctx.fillStyle = vGradient(ctx, 0, 280, [[0, '#8fd3e8'], [0.65, '#cdeecf'], [1, '#f2f7d8']]);
  ctx.fillRect(0, 0, SCENE_W, 480);
  radialGlow(ctx, 524, 60, 92, 'rgba(255,232,160,0.85)', 'rgba(255,232,160,0)');
  circle(ctx, 524, 60, 25, '#ffe9a8');
  cloud(ctx, 104, 52, 0.9);
  cloud(ctx, 330, 38, 0.66, 'rgba(255,252,244,0.92)');
  // rolling hills
  ctx.fillStyle = '#9ccb7e';
  ctx.beginPath();
  ctx.moveTo(0, 268);
  ctx.quadraticCurveTo(140, 206, 300, 250);
  ctx.quadraticCurveTo(450, 288, 600, 238);
  ctx.lineTo(600, 480); ctx.lineTo(0, 480);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7fb864';
  ctx.beginPath();
  ctx.moveTo(0, 318);
  ctx.quadraticCurveTo(200, 272, 400, 308);
  ctx.quadraticCurveTo(520, 330, 600, 306);
  ctx.lineTo(600, 480); ctx.lineTo(0, 480);
  ctx.closePath(); ctx.fill();
  // distant trees on the hill
  tree(ctx, 36, 286, 0.52, ['#5da354', '#6db35f', '#7fc46e']);
  tree(ctx, 566, 282, 0.6, ['#5da354', '#6db35f', '#7fc46e']);
  // butterflies going about their business
  butterfly(ctx, 332, 142, '#e87ab0', 1);
  butterfly(ctx, 150, 120, '#7fb8dc', -1);
}

function butterfly(ctx, x, y, color, flip) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip, 1);
  ellipse(ctx, -7, -5, 8, 5.5, color, -0.6);
  ellipse(ctx, 7, -5, 8, 5.5, color, 0.6);
  ellipse(ctx, -6, 4, 6.4, 4.4, color, 0.5);
  ellipse(ctx, 6, 4, 6.4, 4.4, color, -0.5);
  ellipse(ctx, 0, 0, 2.2, 7, '#33505f');
  strokeLine(ctx, 0, -6, -5, -12, '#33505f', 1.6);
  strokeLine(ctx, 0, -6, 5, -12, '#33505f', 1.6);
  ctx.restore();
}

function paintCottage(ctx, mods) {
  // chimney + smoke (one puff is unreliable)
  fillRR(ctx, 238, 116, 30, 54, 3, '#b08568');
  fillRR(ctx, 234, 108, 38, 10, 3, '#96703f');
  const puffs = has(mods, 'chimney-smoke')
    ? [[258, 92, 11], [272, 72, 14]]
    : [[258, 92, 11], [272, 72, 14], [252, 104, 8]];
  for (const [px, py, r] of puffs) {
    circle(ctx, px, py, r, 'rgba(250,250,248,0.92)');
    circle(ctx, px + r * 0.7, py + 2, r * 0.66, 'rgba(250,250,248,0.85)');
  }
  // walls and thatch
  fillRR(ctx, 72, 216, 222, 148, 5, '#fdf1d7');
  fillRR(ctx, 72, 216, 222, 14, 5, '#f2dfba');
  poly(ctx, [[52, 224], [314, 224], [252, 142], [116, 142]], '#c98d45');
  poly(ctx, [[52, 224], [183, 224], [183, 142], [116, 142]], '#b87f38');
  ctx.strokeStyle = 'rgba(130,86,32,0.5)';
  ctx.lineWidth = 2.2;
  for (const t of [0.25, 0.5, 0.75]) {
    const y = 142 + (224 - 142) * t;
    const x0 = 116 + (52 - 116) * t;
    const x1 = 252 + (314 - 252) * t;
    strokeLine(ctx, x0, y, x1, y, 'rgba(130,86,32,0.45)', 2.2);
  }
  // climbing roses up the left wall
  const rose = seeded(64);
  for (let i = 0; i < 26; i++) {
    const x = 66 + rose() * 34;
    const y = 232 + rose() * 122;
    circle(ctx, x, y, 6.5, i % 3 ? '#5da354' : '#4d8a4a');
    if (i % 4 === 0) circle(ctx, x + 3, y - 3, 3.8, '#e87ab0');
  }
  // windows and door
  windowPane(ctx, 102, 242, 36, 46, {
    curtain: has(mods, 'curtain-colour') ? '#7a5aa0' : '#ef6f6c',
    frame: '#7a5230',
  });
  windowPane(ctx, 228, 242, 36, 46, { lit: true, frame: '#7a5230' });
  fillRR(ctx, 96, 292, 48, 10, 3, '#8a6238');
  for (const fx of [104, 118, 132]) {
    circle(ctx, fx, 288, 5, '#4d8a4a');
    circle(ctx, fx + 2, 285, 3.6, '#ef6f6c');
  }
  fillRR(ctx, 162, 262, 42, 102, 18, '#2a7d6e');
  fillRR(ctx, 168, 268, 30, 96, 14, '#35917f');
  circle(ctx, 196, 318, 3, '#f5b942');
  if (!has(mods, 'door-wreath')) {
    ctx.strokeStyle = '#4d8a4a';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(183, 292, 11, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      circle(ctx, 183 + Math.cos(a) * 11, 292 + Math.sin(a) * 11, 3, i % 2 ? '#ef6f6c' : '#f5b942');
    }
  }
  // stepping-stone path from the door
  for (const [px, py, rx] of [[183, 380, 26], [176, 406, 30], [186, 434, 34], [178, 464, 38]]) {
    ellipse(ctx, px, py, rx, rx * 0.34, '#cfc4ae');
    ellipse(ctx, px, py - 2, rx * 0.86, rx * 0.28, '#ded3bc');
  }
}

function paintTreeAndLine(ctx, mods) {
  // the apple tree; one apple is on thin ice
  const apples = [[432, 208], [456, 182], [490, 176], [520, 196], [446, 238],
    [496, 224], [528, 238], [470, 204], [508, 258], [452, 264]];
  const shown = has(mods, 'tree-apple') ? apples.slice(1) : apples;
  tree(ctx, 478, 368, 1.62, ['#4d8a4a', '#5da354', '#74b866'], '#e0524d',
    shown.map(([x, y]) => [(x - 478) / 1.62, (y - 368) / 1.62]));
  // swing from the low branch
  strokeLine(ctx, 424, 252, 418, 322, '#8a6238', 2.6);
  strokeLine(ctx, 452, 258, 458, 322, '#8a6238', 2.6);
  fillRR(ctx, 410, 320, 56, 8, 3, '#a87c4c');
  // washing line from cottage to tree
  ctx.strokeStyle = 'rgba(70,80,90,0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(294, 230);
  ctx.quadraticCurveTo(356, 252, 424, 222);
  ctx.stroke();
  shirt(ctx, 318, 240, '#ef6f6c');
  shirt(ctx, 358, 244, has(mods, 'washing-shirt') ? '#57b06a' : '#5b8fd6');
  shirt(ctx, 396, 234, '#f5c542');
  // a tea towel for good measure
  fillRR(ctx, 292, 232, 16, 26, 2, '#fdf6e3');
  fillRR(ctx, 292, 252, 16, 4, 1, '#ef6f6c');
}

function shirt(ctx, x, y, color) {
  poly(ctx, [[x - 14, y], [x + 14, y], [x + 20, y + 12], [x + 12, y + 16],
    [x + 12, y + 34], [x - 12, y + 34], [x - 12, y + 16], [x - 20, y + 12]], color);
  ellipse(ctx, x, y + 1, 6, 3.4, 'rgba(0,0,0,0.18)');
  fillRR(ctx, x - 13, y - 4, 4, 7, 1.6, '#c9a86a');
  fillRR(ctx, x + 9, y - 4, 4, 7, 1.6, '#c9a86a');
}

function sunflower(ctx, x, y, s) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  strokeLine(ctx, 0, 0, 0, -52, '#4d8a4a', 4);
  ellipse(ctx, -9, -24, 10, 4.6, '#5da354', -0.5);
  ellipse(ctx, 9, -34, 10, 4.6, '#5da354', 0.5);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ellipse(ctx, Math.cos(a) * 13, -58 + Math.sin(a) * 13, 8, 4, '#f5b942', a);
  }
  circle(ctx, 0, -58, 10.5, '#7a5230');
  circle(ctx, -3, -61, 1.6, '#5d3d20');
  circle(ctx, 3.4, -56, 1.6, '#5d3d20');
  ctx.restore();
}

function tulipRow(ctx, x0, y, count, colors, seed) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = x0 + i * 26 + rnd() * 6;
    const h = 30 + rnd() * 14;
    strokeLine(ctx, x, y, x, y - h, '#4d8a4a', 3);
    ellipse(ctx, x - 6, y - 8, 8, 3.4, '#5da354', -0.6);
    const c = colors[i % colors.length];
    poly(ctx, [[x - 7, y - h - 12], [x - 7, y - h], [x + 7, y - h], [x + 7, y - h - 12],
      [x + 3.4, y - h - 7], [x, y - h - 13], [x - 3.4, y - h - 7]], c);
  }
}

function paintGarden(ctx, mods) {
  // picket fence with a gate gap for the path
  ctx.fillStyle = '#f3e9d2';
  for (let x = 8; x < 600; x += 24) {
    if (x > 138 && x < 226) continue;
    poly(ctx, [[x, 366], [x + 7, 356], [x + 14, 366], [x + 14, 404], [x, 404]], '#f3e9d2');
  }
  fillRR(ctx, 0, 374, 146, 6, 2, '#e6d7b8');
  fillRR(ctx, 222, 374, 378, 6, 2, '#e6d7b8');
  fillRR(ctx, 0, 392, 146, 6, 2, '#e6d7b8');
  fillRR(ctx, 222, 392, 378, 6, 2, '#e6d7b8');
  // grass tufts
  const rnd = seeded(2024);
  ctx.strokeStyle = '#5da354';
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 60; i++) {
    const x = rnd() * 596;
    const y = 372 + rnd() * 102;
    strokeLine(ctx, x, y, x - 3, y - 8 - rnd() * 5, '#5da354', 2);
    strokeLine(ctx, x + 3, y, x + 6, y - 7 - rnd() * 5, '#6db35f', 2);
  }
  // birdhouse on its post, left
  fillRR(ctx, 34, 300, 7, 96, 3, '#8a6238');
  fillRR(ctx, 18, 282, 40, 36, 4, '#f2b25c');
  poly(ctx, [[13, 284], [63, 284], [38, 262]],
    has(mods, 'birdhouse-roof') ? '#2a9d8f' : '#c94440');
  circle(ctx, 38, 298, 7.5, '#5d4632');
  strokeLine(ctx, 38, 310, 38, 318, '#8a6238', 3.4);

  // flower beds
  ellipse(ctx, 92, 452, 92, 30, '#8a6238');
  ellipse(ctx, 92, 446, 92, 30, '#9a7040');
  const flowers = has(mods, 'sunflower-count') ? [46, 128] : [46, 86, 128];
  for (const fx of flowers) sunflower(ctx, fx, 452, 0.92);
  tulipRow(ctx, 30, 466, 6, ['#ef6f6c', '#e87ab0', '#f5c542'], 7);
  ellipse(ctx, 308, 456, 84, 27, '#8a6238');
  ellipse(ctx, 308, 450, 84, 27, '#9a7040');
  tulipRow(ctx, 246, 468, 6, ['#b48ad6', '#ef6f6c', '#fdf6e3'], 13);
  // watering can waiting by the bed
  fillRR(ctx, 132, 440, 30, 24, 5, '#2a9d8f');
  poly(ctx, [[162, 446], [182, 434], [186, 440], [164, 454]], '#2a9d8f');
  ellipse(ctx, 187, 437, 6, 4, '#1f7a6e', 0.6);
  ctx.strokeStyle = '#1f7a6e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(140, 440, 11, Math.PI * 0.9, Math.PI * 1.9);
  ctx.stroke();

  // beehive and its staff
  groundShadow(ctx, 544, 442, 42);
  for (let i = 0; i < 3; i++) {
    fillRR(ctx, 518, 404 - i * 17, 52, 16, 4, ['#f2c14e', '#eab543', '#f2c14e'][i]);
  }
  poly(ctx, [[512, 356], [576, 356], [544, 334]], '#8a6238');
  fillRR(ctx, 534, 424, 20, 6, 3, '#5d4632'); // entrance slot
  const bees = [[498, 364], [512, 388], [584, 376], [492, 404]];
  bees.forEach(([bx, by], i) => {
    if (i === 0 && has(mods, 'bee-missing')) return;
    bee(ctx, bx, by);
  });

  // the pond, bottom right of the path
  ellipse(ctx, 434, 456, 58, 21, '#7fc4d8');
  ellipse(ctx, 434, 452, 52, 17, '#9ad4e4');
  ctx.strokeStyle = 'rgba(255,255,255,0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(420, 450, 20, 6, 0, Math.PI * 1.1, Math.PI * 1.7);
  ctx.stroke();
  ellipse(ctx, 432, 450, 17, 7, '#5da354'); // lily pad
  poly(ctx, [[432, 450], [448, 444], [449, 452]], '#9ad4e4');
  circle(ctx, 458, 442, 6, '#e87ab0');
  circle(ctx, 458, 442, 2.6, '#fdf6e3');
  if (!has(mods, 'pond-frog')) {
    ellipse(ctx, 432, 446, 10.5, 7.5, '#57b06a');
    circle(ctx, 426, 438, 4.4, '#57b06a');
    circle(ctx, 438, 438, 4.4, '#57b06a');
    circle(ctx, 426, 437.4, 2.2, '#fdf6e3');
    circle(ctx, 438, 437.4, 2.2, '#fdf6e3');
    circle(ctx, 426, 437.8, 1.15, '#1c2b33');
    circle(ctx, 438, 437.8, 1.15, '#1c2b33');
    ellipse(ctx, 432, 449, 6, 3.6, '#cdeecf');
  }
}

function bee(ctx, x, y) {
  ellipse(ctx, x - 3, y - 6, 6, 3.6, 'rgba(255,255,255,0.75)', -0.5);
  ellipse(ctx, x + 4, y - 6, 6, 3.6, 'rgba(255,255,255,0.75)', 0.5);
  ellipse(ctx, x, y, 8, 6, '#f5c542');
  ctx.fillStyle = '#33505f';
  ctx.fillRect(x - 3.4, y - 5.6, 3, 11.2);
  ctx.fillRect(x + 2.4, y - 5, 2.6, 10);
  circle(ctx, x - 8.6, y - 1, 3.2, '#33505f');
}
