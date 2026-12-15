// scenes/nightfair.js — Picture 4: "The Night Fair".
// A ferris wheel turning over the pines, string lights, popcorn, and a
// ticket price that quietly inflates when nobody is looking.
import {
  SCENE_W, SCENE_H, seeded, fillRR, circle, ellipse, poly, strokeLine,
  vGradient, radialGlow, groundShadow, lantern, stringLights, star,
  finishPicture, has,
} from '../draw-kit.js';

export const nightfairScene = {
  id: 'nightfair',
  title: 'The Night Fair',
  subtitle: 'Ferris lights and inflating ticket prices',
  timeLimit: 240,
  hintCount: 3,
  differences: [
    { id: 'cabin-colour', x: 296, y: 196, r: 29, label: 'a ferris cabin was repainted' },
    { id: 'tent-flag', x: 488, y: 124, r: 25, label: 'the big-top flag changed colour' },
    { id: 'ticket-price', x: 112, y: 309, r: 27, label: 'the ticket price went up' },
    { id: 'balloon-missing', x: 538, y: 264, r: 29, label: 'a balloon escaped the bunch' },
    { id: 'carousel-horse', x: 430, y: 318, r: 30, label: 'a carousel horse changed colour' },
    { id: 'star-missing', x: 452, y: 52, r: 25, label: 'a bright star went out' },
    { id: 'string-bulb', x: 430, y: 182, r: 25, label: 'one string bulb changed colour' },
    { id: 'owl-eyes', x: 38, y: 196, r: 25, label: 'the owl in the pine blinked away' },
    { id: 'lamppost-unlit', x: 352, y: 240, r: 28, label: 'a fairground lamp went out' },
    { id: 'popcorn-star', x: 300, y: 358, r: 26, label: 'the popcorn cart lost its star' },
  ],
  paint(ctx, mods) {
    paintNightSky(ctx, mods);
    paintFerrisWheel(ctx, mods);
    paintBigTop(ctx, mods);
    paintFairground(ctx, mods);
    finishPicture(ctx, 4404);
  },
};

function paintNightSky(ctx, mods) {
  ctx.fillStyle = vGradient(ctx, 0, 420, [[0, '#141c3d'], [0.55, '#27335e'], [1, '#4a3a63']]);
  ctx.fillRect(0, 0, SCENE_W, 480);
  const rnd = seeded(1234);
  for (let i = 0; i < 130; i++) {
    const x = rnd() * 600;
    const y = rnd() * 300;
    const r = 0.8 + rnd() * 1.7;
    circle(ctx, x, y, r, `rgba(255,250,225,${0.35 + rnd() * 0.6})`);
  }
  // a shooting star, same in both skies
  strokeLine(ctx, 120, 44, 176, 74, 'rgba(255,250,225,0.85)', 2.6);
  strokeLine(ctx, 120, 44, 158, 64, 'rgba(255,250,225,0.35)', 5);
  star(ctx, 118, 42, 6, '#fff6d8');
  // crescent moon
  radialGlow(ctx, 522, 64, 74, 'rgba(255,240,190,0.4)', 'rgba(255,240,190,0)');
  circle(ctx, 522, 64, 27, '#f7ead0');
  circle(ctx, 510, 56, 23, '#1b2450');
  circle(ctx, 534, 76, 4, 'rgba(190,170,140,0.5)');
  // the bright star that may or may not be there
  if (!has(mods, 'star-missing')) {
    radialGlow(ctx, 452, 52, 26, 'rgba(255,246,216,0.65)', 'rgba(255,246,216,0)');
    star(ctx, 452, 52, 11, '#fff6d8');
    star(ctx, 452, 52, 5.5, '#ffffff');
  }
  star(ctx, 356, 70, 6, 'rgba(255,246,216,0.9)');
  star(ctx, 64, 120, 5.5, 'rgba(255,246,216,0.8)');
  // pine silhouettes on the horizon
  pine(ctx, 26, 330, 1.5, '#16283a');
  pine(ctx, 578, 336, 1.35, '#16283a');
  pine(ctx, 548, 352, 1.0, '#1b3044');
  // the owl, unless it blinked away
  if (!has(mods, 'owl-eyes')) {
    ellipse(ctx, 38, 198, 10, 13, '#3d4a63');
    circle(ctx, 38, 188, 8.6, '#46536e');
    circle(ctx, 34.6, 187, 3.4, '#f7ead0');
    circle(ctx, 41.4, 187, 3.4, '#f7ead0');
    circle(ctx, 34.6, 187.4, 1.7, '#141c3d');
    circle(ctx, 41.4, 187.4, 1.7, '#141c3d');
    poly(ctx, [[36, 191], [40, 191], [38, 195]], '#f0a13c');
    ellipse(ctx, 38, 202, 5.6, 7, '#5a6884');
  }
}

function pine(ctx, x, y, s, tone) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  fillRR(ctx, -3.4, -26, 6.8, 28, 2, '#2c2118');
  poly(ctx, [[-30, -18], [30, -18], [0, -78]], tone);
  poly(ctx, [[-24, -52], [24, -52], [0, -104]], tone);
  poly(ctx, [[-17, -84], [17, -84], [0, -128]], tone);
  ctx.restore();
}

function paintFerrisWheel(ctx, mods) {
  const cx = 178, cy = 196, R = 118;
  // support legs
  strokeLine(ctx, cx, cy, cx - 74, 404, '#3d4a63', 9);
  strokeLine(ctx, cx, cy, cx + 74, 404, '#3d4a63', 9);
  strokeLine(ctx, cx - 46, 322, cx + 46, 322, '#3d4a63', 5);
  // rim + inner rim + spokes
  ctx.strokeStyle = '#8fa3c4';
  ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(cx, cy, R * 0.72, 0, Math.PI * 2); ctx.stroke();
  const cabinColors = ['#ef6f6c', '#f5b942', '#2a9d8f', '#b48ad6', '#7fb8dc', '#e87ab0', '#f08c2e', '#57b06a'];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const px = cx + Math.cos(a) * R;
    const py = cy + Math.sin(a) * R;
    strokeLine(ctx, cx, cy, px, py, 'rgba(143,163,196,0.75)', 2.6);
    // rim bulbs between cabins
    const ba = a + Math.PI / 8;
    circle(ctx, cx + Math.cos(ba) * R, cy + Math.sin(ba) * R, 3.6, '#ffe9a8');
    // cabin hanging from the rim point
    let color = cabinColors[i];
    if (i === 0 && has(mods, 'cabin-colour')) color = '#2a9d8f';
    strokeLine(ctx, px, py, px, py + 9, '#8fa3c4', 3);
    fillRR(ctx, px - 16, py + 8, 32, 24, 7, color);
    fillRR(ctx, px - 16, py + 8, 32, 9, 4, 'rgba(255,255,255,0.35)');
    fillRR(ctx, px - 10, py + 19, 20, 9, 3, '#ffe9b0');
  }
  // hub
  radialGlow(ctx, cx, cy, 40, 'rgba(255,214,130,0.55)', 'rgba(255,214,130,0)');
  circle(ctx, cx, cy, 15, '#f5b942');
  star(ctx, cx, cy, 10, '#fff3cf');
}

function paintBigTop(ctx, mods) {
  const apexX = 472, apexY = 152, baseY = 262, left = 376, right = 568;
  // flag on the spire
  strokeLine(ctx, apexX, apexY, apexX, apexY - 34, '#8fa3c4', 3.2);
  poly(ctx, [[apexX, apexY - 34], [apexX, apexY - 18], [apexX + 30, apexY - 26]],
    has(mods, 'tent-flag') ? '#2a9d8f' : '#ef6f6c');
  // striped cone roof
  const stripes = 9;
  for (let i = 0; i < stripes; i++) {
    const x0 = left + (i / stripes) * (right - left);
    const x1 = left + ((i + 1) / stripes) * (right - left);
    poly(ctx, [[apexX, apexY], [x0, baseY], [x1, baseY]], i % 2 ? '#fdf1d7' : '#c94440');
  }
  // scalloped valance with bulbs
  for (let i = 0; i < 12; i++) {
    const x = left + 8 + i * ((right - left - 16) / 11);
    ctx.fillStyle = i % 2 ? '#c94440' : '#fdf1d7';
    ctx.beginPath();
    ctx.arc(x, baseY, 9.5, 0, Math.PI);
    ctx.fill();
    circle(ctx, x, baseY + 11, 3.2, '#ffe9a8');
  }
  // tent walls with a glowing archway
  fillRR(ctx, left + 8, baseY + 6, right - left - 16, 158, 4, '#e8d9bd');
  for (let i = 0; i < 7; i++) {
    fillRR(ctx, left + 8 + i * 26, baseY + 6, 13, 158, 2, 'rgba(201,68,64,0.35)');
  }
  ctx.fillStyle = '#3a2a4a';
  ctx.beginPath();
  ctx.moveTo(418, 426);
  ctx.lineTo(418, 322);
  ctx.quadraticCurveTo(472, 278, 526, 322);
  ctx.lineTo(526, 426);
  ctx.closePath();
  ctx.fill();
  radialGlow(ctx, 472, 356, 86, 'rgba(255,205,110,0.5)', 'rgba(255,205,110,0)');
  // carousel horses inside, on their poles
  carouselHorse(ctx, 436, 352, has(mods, 'carousel-horse') ? '#fdf6e3' : '#e87ab0');
  carouselHorse(ctx, 508, 352, '#7fb8dc');
  // string lights sweeping in from the wheel
  const bulbs = ['#ffd98a', '#ef6f6c', '#7fb8dc', '#a8e0c8', '#ffd98a',
    has(mods, 'string-bulb') ? '#b48ad6' : '#ef6f6c',
    '#7fb8dc', '#ffd98a', '#a8e0c8', '#ef6f6c', '#ffd98a'];
  stringLights(ctx, 296, 116, 564, 150, 30, bulbs, 11, true);
  stringLights(ctx, 30, 210, 292, 128, 20,
    ['#7fb8dc', '#ffd98a', '#ef6f6c', '#a8e0c8'], 9, true);
}

function carouselHorse(ctx, x, y, color) {
  strokeLine(ctx, x, y - 62, x, y + 66, '#c9a86a', 3.6);
  ctx.save();
  ctx.translate(x, y);
  // legs first, tucked in a rocking-horse gallop
  strokeLine(ctx, 15, 7, 27, 17, color, 6.5);
  strokeLine(ctx, 27, 17, 24, 27, color, 5.5);
  strokeLine(ctx, 7, 10, 13, 24, color, 6.5);
  strokeLine(ctx, -15, 7, -27, 16, color, 6.5);
  strokeLine(ctx, -27, 16, -23, 27, color, 5.5);
  strokeLine(ctx, -7, 10, -12, 24, color, 6.5);
  // tail flowing behind
  ctx.strokeStyle = '#8a5aa0';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-24, -8);
  ctx.quadraticCurveTo(-37, 0, -33, 17);
  ctx.stroke();
  // body, chest and arched neck
  ellipse(ctx, 0, 0, 26, 14.5, color);
  ellipse(ctx, 17, -5, 13, 11.5, color);
  poly(ctx, [[14, -14], [27, -33], [37, -29], [27, -6]], color);
  ellipse(ctx, 34, -29, 10.5, 6.4, color, 0.5); // head
  poly(ctx, [[27, -35], [31, -43], [35, -34]], color); // ear
  circle(ctx, 35, -31, 1.9, '#2c2118');
  circle(ctx, 41, -24.5, 1.5, 'rgba(44,33,24,0.7)'); // nostril
  // mane along the neck
  ctx.strokeStyle = '#8a5aa0';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(26, -36);
  ctx.quadraticCurveTo(14, -22, 15, -6);
  ctx.stroke();
  // saddle blanket, saddle and bridle jewel
  fillRR(ctx, -13, -13, 25, 14, 5, '#c94440');
  fillRR(ctx, -13, -13, 25, 5, 2.5, '#f5b942');
  ellipse(ctx, 0, -14, 10, 5.5, '#8a6238');
  circle(ctx, 27, -18, 3.2, '#f5b942');
  ctx.restore();
}

function paintFairground(ctx, mods) {
  // ground and the lamplit path
  ctx.fillStyle = vGradient(ctx, 398, 480, [[0, '#2c3550'], [1, '#1c2438']]);
  ctx.fillRect(0, 398, SCENE_W, 82);
  poly(ctx, [[240, 480], [330, 398], [430, 398], [540, 480]], 'rgba(247,234,208,0.13)');
  const rnd = seeded(88);
  for (let i = 0; i < 40; i++) {
    ellipse(ctx, rnd() * 600, 406 + rnd() * 68, 8 + rnd() * 14, 2.4, 'rgba(160,180,220,0.16)');
  }

  // ticket booth, left
  groundShadow(ctx, 80, 444, 58, 0.3);
  fillRR(ctx, 28, 330, 104, 108, 5, '#7a4a63');
  fillRR(ctx, 28, 330, 104, 12, 5, '#8f5876');
  poly(ctx, [[20, 332], [140, 332], [80, 300]], '#c94440');
  poly(ctx, [[80, 300], [140, 332], [80, 332]], '#b03a37');
  fillRR(ctx, 44, 356, 72, 44, 5, '#2c2438'); // serving hatch
  fillRR(ctx, 44, 356, 72, 44, 5, 'rgba(255,217,138,0.16)');
  strokeLine(ctx, 80, 356, 80, 400, '#7a4a63', 4);
  fillRR(ctx, 38, 400, 84, 8, 3, '#5d3a4e');
  // sign board with the price
  fillRR(ctx, 34, 296, 92, 26, 6, '#fdf1d7');
  ctx.fillStyle = '#7a4a63';
  ctx.font = '900 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('TICKETS', 42, 310);
  circle(ctx, 112, 309, 11.5, '#c94440');
  ctx.fillStyle = '#fdf6e3';
  ctx.font = '900 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(has(mods, 'ticket-price') ? '8' : '5', 112, 310);
  // roll of tickets on the counter
  fillRR(ctx, 52, 390, 26, 10, 3, '#f5b942');
  fillRR(ctx, 88, 390, 26, 10, 3, '#ef6f6c');

  // lamppost between wheel and tent
  fillRR(ctx, 349, 252, 6, 156, 3, '#2c3550');
  poly(ctx, [[338, 252], [366, 252], [352, 232]], '#2c3550');
  lantern(ctx, 352, 244, 1.25, !has(mods, 'lamppost-unlit'), '#2c3550');

  // popcorn cart, centre
  groundShadow(ctx, 300, 452, 56, 0.3);
  fillRR(ctx, 258, 362, 84, 62, 6, '#fdf1d7');
  fillRR(ctx, 258, 362, 84, 14, 6, '#c94440');
  // glass case of popcorn
  fillRR(ctx, 266, 382, 68, 30, 4, 'rgba(180,220,235,0.55)');
  const pop = seeded(5);
  for (let i = 0; i < 26; i++) {
    circle(ctx, 272 + pop() * 56, 388 + pop() * 20, 4.6, i % 3 ? '#fdf6e3' : '#f5d98a');
  }
  // striped canopy
  for (let i = 0; i < 6; i++) {
    poly(ctx, [[254 + i * 15.4, 362], [254 + (i + 1) * 15.4, 362],
      [262 + (i + 1) * 13, 330], [262 + i * 13, 330]], i % 2 ? '#fdf1d7' : '#c94440');
  }
  fillRR(ctx, 266, 330, 68, 6, 3, '#8a6238');
  circle(ctx, 274, 436, 13, '#5d4632');
  circle(ctx, 274, 436, 5, '#c9a86a');
  circle(ctx, 328, 436, 13, '#5d4632');
  circle(ctx, 328, 436, 5, '#c9a86a');
  strokeLine(ctx, 342, 398, 366, 420, '#8a6238', 5);
  if (!has(mods, 'popcorn-star')) {
    // the cart's star badge, pinned to the canopy hem
    circle(ctx, 300, 358, 14, '#fdf1d7');
    ctx.strokeStyle = '#c94440';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(300, 358, 14, 0, Math.PI * 2);
    ctx.stroke();
    star(ctx, 300, 358, 9.5, '#f0a13c');
  }

  // balloon bunch, right foreground
  const balloons = [
    { x: 538, y: 264, c: '#ef6f6c', id: 'balloon-missing' },
    { x: 566, y: 282, c: '#7fb8dc' },
    { x: 540, y: 300, c: '#f5b942' },
    { x: 570, y: 322, c: '#a8e0c8' },
    { x: 548, y: 336, c: '#b48ad6' },
  ];
  for (const b of balloons) {
    if (b.id && has(mods, b.id)) continue;
    ctx.strokeStyle = 'rgba(230,235,245,0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(556, 420);
    ctx.quadraticCurveTo(b.x + 6, (b.y + 420) / 2, b.x, b.y + 24);
    ctx.stroke();
    ellipse(ctx, b.x, b.y, 17, 21, b.c);
    ellipse(ctx, b.x - 6, b.y - 8, 5.5, 8, 'rgba(255,255,255,0.45)', -0.4);
    poly(ctx, [[b.x - 3.4, b.y + 20], [b.x + 3.4, b.y + 20], [b.x, b.y + 26]], b.c);
  }
  fillRR(ctx, 544, 418, 24, 16, 4, '#5d4632'); // the weight holding them down

  // fairgoers in silhouette along the bottom
  fairgoer(ctx, 176, 472, 1.0, '#141c30');
  fairgoer(ctx, 214, 478, 0.82, '#101828');
  fairgoer(ctx, 404, 474, 0.94, '#141c30');
  fairgoer(ctx, 448, 480, 0.78, '#101828');
}

function fairgoer(ctx, x, y, s, tone) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  circle(ctx, 0, -34, 10, tone);
  ctx.fillStyle = tone;
  ctx.beginPath();
  ctx.moveTo(-15, 8);
  ctx.quadraticCurveTo(-14, -22, 0, -24);
  ctx.quadraticCurveTo(14, -22, 15, 8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
