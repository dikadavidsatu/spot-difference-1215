// scenes/teahouse.js — Picture 5: "The Tea House Parlour".
// The final picture, and the sneakiest: twelve small changes hiding among
// teapots, books, cake and one cat who saw everything and says nothing.
import {
  SCENE_W, SCENE_H, seeded, fillRR, circle, ellipse, poly, strokeLine,
  vGradient, radialGlow, groundShadow, cat, star, finishPicture, has,
} from '../draw-kit.js';

export const teahouseScene = {
  id: 'teahouse',
  title: 'The Tea House Parlour',
  subtitle: 'Twelve changes, one silent cat',
  timeLimit: 270,
  hintCount: 3,
  differences: [
    { id: 'window-bird', x: 152, y: 112, r: 25, label: 'the bird outside the window flew off' },
    { id: 'lampshade-spots', x: 332, y: 86, r: 27, label: 'the lampshade lost its spots' },
    { id: 'wall-clock', x: 502, y: 108, r: 30, label: 'the parlour clock tells another time' },
    { id: 'picture-content', x: 284, y: 176, r: 29, label: 'a painting changed its subject' },
    { id: 'shelf-cup', x: 468, y: 198, r: 25, label: 'a cup left the shelf' },
    { id: 'jar-label', x: 538, y: 196, r: 25, label: 'a jar got a new label' },
    { id: 'book-spine', x: 432, y: 248, r: 25, label: 'a book changed its spine' },
    { id: 'teapot-knob', x: 326, y: 316, r: 24, label: 'the teapot knob changed colour' },
    { id: 'cake-cherry', x: 412, y: 320, r: 25, label: 'the cake lost its cherry' },
    { id: 'plant-leaf', x: 556, y: 298, r: 26, label: 'the plant dropped a leaf' },
    { id: 'cat-patch', x: 150, y: 428, r: 27, label: "the cat's chest patch changed colour" },
    { id: 'rug-stripe', x: 316, y: 458, r: 30, label: 'a stripe in the rug changed colour' },
  ],
  paint(ctx, mods) {
    paintRoom(ctx, mods);
    paintWindowAndWalls(ctx, mods);
    paintShelves(ctx, mods);
    paintTable(ctx, mods);
    paintFloor(ctx, mods);
    finishPicture(ctx, 5505);
  },
};

function paintRoom(ctx, mods) {
  // wallpaper: warm cream, faint stripes and dots
  ctx.fillStyle = vGradient(ctx, 0, 348, [[0, '#f6e7cb'], [1, '#eed9b4']]);
  ctx.fillRect(0, 0, SCENE_W, 348);
  ctx.fillStyle = 'rgba(201,150,90,0.13)';
  for (let x = 12; x < 600; x += 44) ctx.fillRect(x, 0, 13, 348);
  ctx.fillStyle = 'rgba(180,120,70,0.16)';
  const rnd = seeded(31);
  for (let i = 0; i < 90; i++) circle(ctx, rnd() * 600, rnd() * 340, 2.2, 'rgba(180,120,70,0.16)');
  // wainscot
  fillRR(ctx, 0, 336, SCENE_W, 58, 0, '#2a7d6e');
  fillRR(ctx, 0, 336, SCENE_W, 8, 0, '#35917f');
  ctx.strokeStyle = 'rgba(20,70,60,0.55)';
  ctx.lineWidth = 2.4;
  for (let x = 26; x < 600; x += 76) ctx.strokeRect(x, 352, 54, 32);
  // floorboards
  ctx.fillStyle = vGradient(ctx, 394, 480, [[0, '#b98a52'], [1, '#8a6238']]);
  ctx.fillRect(0, 394, SCENE_W, 86);
  ctx.strokeStyle = 'rgba(90,62,32,0.5)';
  ctx.lineWidth = 2;
  for (const y of [414, 438, 464]) strokeLine(ctx, 0, y, SCENE_W, y, 'rgba(90,62,32,0.45)', 2);
  for (let i = 0; i < 9; i++) {
    const x = i * 78 + 20;
    strokeLine(ctx, x, 394, x - 26, 480, 'rgba(90,62,32,0.35)', 2);
  }
  // pendant lamp over the table
  strokeLine(ctx, 332, 0, 332, 58, '#5d4632', 3.4);
  radialGlow(ctx, 332, 104, 96, 'rgba(255,220,150,0.5)', 'rgba(255,220,150,0)');
  poly(ctx, [[304, 96], [360, 96], [346, 58], [318, 58]], '#2a7d6e');
  poly(ctx, [[332, 58], [346, 58], [360, 96], [332, 96]], '#35917f');
  if (!has(mods, 'lampshade-spots')) {
    for (const [dx, dy] of [[-16, 84], [0, 76], [16, 84], [-8, 92], [9, 92]]) {
      circle(ctx, 332 + dx, dy, 3.6, '#fdf1d7');
    }
  }
  ellipse(ctx, 332, 98, 27, 5, '#ffd98a');
  circle(ctx, 332, 104, 7, '#fff3cf');
}

function paintWindowAndWalls(ctx, mods) {
  // arched window, left, with a view of the hills
  const wx = 64, wy = 58, ww = 168, wh = 212;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(wx, wy + wh);
  ctx.lineTo(wx, wy + 60);
  ctx.quadraticCurveTo(wx, wy, wx + ww / 2, wy);
  ctx.quadraticCurveTo(wx + ww, wy, wx + ww, wy + 60);
  ctx.lineTo(wx + ww, wy + wh);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = vGradient(ctx, wy, wy + wh, [[0, '#a8dcf0'], [0.7, '#d8f0e2'], [1, '#b5d99a']]);
  ctx.fillRect(wx, wy, ww, wh);
  circle(ctx, wx + 128, wy + 44, 17, '#ffe9a8');
  ctx.fillStyle = '#8fbf74';
  ctx.beginPath();
  ctx.moveTo(wx, wy + wh);
  ctx.quadraticCurveTo(wx + 60, wy + 128, wx + 118, wy + 164);
  ctx.quadraticCurveTo(wx + 150, wy + 182, wx + ww, wy + 168);
  ctx.lineTo(wx + ww, wy + wh);
  ctx.closePath();
  ctx.fill();
  // a tiny cottage on the hill
  fillRR(ctx, wx + 96, wy + 150, 30, 22, 2, '#fdf1d7');
  poly(ctx, [[wx + 92, wy + 152], [wx + 130, wy + 152], [wx + 111, wy + 136]], '#c94440');
  fillRR(ctx, wx + 106, wy + 158, 9, 14, 2, '#7a5230');
  // tree + the bird who may leave
  fillRR(ctx, wx + 34, wy + 150, 6, 30, 2, '#7a5230');
  circle(ctx, wx + 37, wy + 138, 24, '#5da354');
  circle(ctx, wx + 22, wy + 150, 16, '#4d8a4a');
  circle(ctx, wx + 52, wy + 150, 16, '#6db35f');
  if (!has(mods, 'window-bird')) {
    // songbird on the sill branch
    strokeLine(ctx, wx + 62, wy + 78, wx + 118, wy + 66, '#7a5230', 3.4);
    ellipse(ctx, 152, 112, 13, 9, '#e0524d');
    ellipse(ctx, 155, 115, 8, 5.4, '#fdf1d7');
    circle(ctx, 163, 104, 6.6, '#e0524d');
    poly(ctx, [[169, 103], [177, 105.5], [169, 108]], '#f0a13c');
    circle(ctx, 165, 102.6, 1.5, '#1c2b33');
    poly(ctx, [[141, 110], [128, 102], [130, 116]], '#b03a37');
    ellipse(ctx, 150, 109, 7.5, 4.6, 'rgba(0,0,0,0.16)', -0.35);
  }
  ctx.restore();
  // frame + muntins + sill
  ctx.strokeStyle = '#7a5230';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(wx, wy + wh);
  ctx.lineTo(wx, wy + 60);
  ctx.quadraticCurveTo(wx, wy, wx + ww / 2, wy);
  ctx.quadraticCurveTo(wx + ww, wy, wx + ww, wy + 60);
  ctx.lineTo(wx + ww, wy + wh);
  ctx.stroke();
  strokeLine(ctx, wx + ww / 2, wy + 4, wx + ww / 2, wy + wh, '#7a5230', 4.4);
  strokeLine(ctx, wx + 2, wy + 118, wx + ww - 2, wy + 118, '#7a5230', 4.4);
  fillRR(ctx, wx - 10, wy + wh, ww + 20, 12, 4, '#8a6238');
  // curtains with tie-backs
  for (const side of [0, 1]) {
    const cx0 = side === 0 ? wx - 6 : wx + ww + 6;
    const dir = side === 0 ? 1 : -1;
    ctx.fillStyle = '#c96f6a';
    ctx.beginPath();
    ctx.moveTo(cx0, wy + 6);
    ctx.lineTo(cx0 + dir * 34, wy + 14);
    ctx.quadraticCurveTo(cx0 + dir * 12, wy + 120, cx0 + dir * 26, wy + 196);
    ctx.lineTo(cx0, wy + 210);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.beginPath();
    ctx.moveTo(cx0 + dir * 8, wy + 10);
    ctx.quadraticCurveTo(cx0 + dir * 4, wy + 110, cx0 + dir * 14, wy + 200);
    ctx.lineTo(cx0 + dir * 20, wy + 200);
    ctx.quadraticCurveTo(cx0 + dir * 10, wy + 110, cx0 + dir * 16, wy + 12);
    ctx.closePath();
    ctx.fill();
    circle(ctx, cx0 + dir * 16, wy + 132, 5, '#f5b942'); // tie-back button
  }
  strokeLine(ctx, wx - 16, wy + 2, wx + ww + 16, wy + 2, '#8a6238', 5);
  circle(ctx, wx - 18, wy + 2, 5.5, '#8a6238');
  circle(ctx, wx + ww + 18, wy + 2, 5.5, '#8a6238');
  // plant on the sill
  poly(ctx, [[196, 262], [222, 262], [217, 282], [201, 282]], '#c96f4a');
  for (const [lx, ly] of [[202, 250], [210, 242], [218, 250]]) {
    ellipse(ctx, lx, ly, 5.5, 9, '#5da354', (lx - 210) * 0.03);
  }

  // two framed pictures beside the window
  picture(ctx, 284, 104, 'mountain');
  picture(ctx, 284, 176, has(mods, 'picture-content') ? 'house' : 'boat');
  // wall clock, right
  circle(ctx, 502, 108, 33, '#7a5230');
  circle(ctx, 502, 108, 28, '#fdf6e3');
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    strokeLine(ctx, 502 + Math.cos(a) * 22, 108 + Math.sin(a) * 22,
      502 + Math.cos(a) * 26, 108 + Math.sin(a) * 26, '#7a5230', i % 3 === 0 ? 3 : 1.7);
  }
  const twin = has(mods, 'wall-clock');
  const hourA = (twin ? 7.42 : 4.0) / 12 * Math.PI * 2 - Math.PI / 2;
  const minA = (twin ? 25 : 0) / 60 * Math.PI * 2 - Math.PI / 2;
  strokeLine(ctx, 502, 108, 502 + Math.cos(hourA) * 14, 108 + Math.sin(hourA) * 14, '#33505f', 4.2);
  strokeLine(ctx, 502, 108, 502 + Math.cos(minA) * 21, 108 + Math.sin(minA) * 21, '#33505f', 3);
  circle(ctx, 502, 108, 3.4, '#c94440');
  // a third little picture under the clock
  picture(ctx, 502, 172, 'flower', 0.78);
}

function picture(ctx, cx, cy, subject, s = 1) {
  const w = 76 * s, h = 58 * s;
  fillRR(ctx, cx - w / 2 - 5, cy - h / 2 - 5, w + 10, h + 10, 4, '#8a6238');
  fillRR(ctx, cx - w / 2, cy - h / 2, w, h, 2, '#fdf6e3');
  ctx.save();
  ctx.beginPath();
  ctx.rect(cx - w / 2, cy - h / 2, w, h);
  ctx.clip();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  if (subject === 'mountain') {
    ctx.fillStyle = '#bfe0ea';
    ctx.fillRect(-38, -29, 76, 58);
    circle(ctx, 22, -16, 8, '#f5c542');
    poly(ctx, [[-38, 29], [-8, -16], [14, 29]], '#7d9db0');
    poly(ctx, [[-2, 29], [20, -8], [38, 29]], '#5d7d8c');
    poly(ctx, [[-14, -6], [-8, -16], [-2, -6], [-6, -9], [-10, -5]], '#fdf6e3');
  } else if (subject === 'boat') {
    ctx.fillStyle = '#cdeef2';
    ctx.fillRect(-38, -29, 76, 58);
    ctx.fillStyle = '#5fb3b8';
    ctx.fillRect(-38, 12, 76, 17);
    poly(ctx, [[-18, 12], [18, 12], [12, 22], [-12, 22]], '#c94440');
    strokeLine(ctx, 0, 12, 0, -20, '#6b4a2e', 3);
    poly(ctx, [[2, -19], [2, 9], [17, 9]], '#fdf6e3');
    poly(ctx, [[-2, -14], [-2, 9], [-13, 9]], '#f2d7c4');
  } else if (subject === 'house') {
    ctx.fillStyle = '#d8f0e2';
    ctx.fillRect(-38, -29, 76, 58);
    ctx.fillStyle = '#8fbf74';
    ctx.fillRect(-38, 16, 76, 13);
    fillRR(ctx, -16, -2, 32, 22, 2, '#fdf1d7');
    poly(ctx, [[-20, -2], [20, -2], [0, -20]], '#c96f4a');
    fillRR(ctx, -5, 6, 10, 14, 2, '#7a5230');
    circle(ctx, 26, -18, 7, '#f5c542');
  } else {
    ctx.fillStyle = '#f7e3bc';
    ctx.fillRect(-38, -29, 76, 58);
    poly(ctx, [[-9, 8], [9, 8], [6, 26], [-6, 26]], '#2a7d94');
    for (const [fx, fy, c] of [[-12, -6, '#ef6f6c'], [0, -14, '#e87ab0'], [12, -6, '#f5b942']]) {
      strokeLine(ctx, 0, 10, fx, fy, '#4d8a4a', 2.4);
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        circle(ctx, fx + Math.cos(a) * 5, fy + Math.sin(a) * 5, 4.4, c);
      }
      circle(ctx, fx, fy, 2.8, '#fdf6e3');
    }
  }
  ctx.restore();
}

function paintShelves(ctx, mods) {
  // two wall shelves, right side: china above, books below
  for (const sy of [216, 272]) {
    fillRR(ctx, 392, sy, 184, 9, 3, '#8a6238');
    poly(ctx, [[404, sy + 9], [416, sy + 9], [404, sy + 24]], '#6b4a2e');
    poly(ctx, [[552, sy + 9], [564, sy + 9], [564, sy + 24]], '#6b4a2e');
  }
  // top shelf: teapot, cups, jars
  teapot(ctx, 424, 196, 0.72, '#2a7d94', '#f5b942');
  const cups = has(mods, 'shelf-cup') ? [492, 512] : [468, 492, 512];
  for (const cx of cups) cup(ctx, cx, 204, 0.8, '#fdf1d7', '#c96f6a');
  jar(ctx, 538, 196, has(mods, 'jar-label') ? '#2a9d8f' : '#e0524d');
  jar(ctx, 564, 200, '#f5b942', 0.82);
  // bottom shelf: a row of books, one leaning
  const bookColors = ['#c94440', '#2a7d6e', '#e0524d', '#5b8fd6', '#7a5aa0', '#f0a13c', '#57b06a', '#c96f6a'];
  let bx = 404;
  bookColors.forEach((color, i) => {
    const bw = 15 + (i % 3) * 3;
    const bh = 40 + ((i * 7) % 9);
    const shown = i === 2 && has(mods, 'book-spine') ? '#57b06a' : color;
    fillRR(ctx, bx, 272 - bh, bw, bh, 2, shown);
    fillRR(ctx, bx + 2.5, 272 - bh + 6, bw - 5, 3.4, 1.6, 'rgba(253,246,227,0.75)');
    fillRR(ctx, bx + 2.5, 272 - 12, bw - 5, 3.4, 1.6, 'rgba(253,246,227,0.55)');
    bx += bw + 3.4;
  });
  ctx.save();
  ctx.translate(bx + 8, 272);
  ctx.rotate(0.24);
  fillRR(ctx, -8, -42, 16, 42, 2, '#33505f');
  fillRR(ctx, -5.5, -36, 11, 3.4, 1.6, 'rgba(253,246,227,0.75)');
  ctx.restore();
  // little plant at the end of the book shelf
  poly(ctx, [[548, 252], [572, 252], [567, 272], [553, 272]], '#c96f4a');
  for (const [lx, ly] of [[553, 240], [560, 232], [567, 240]]) {
    ellipse(ctx, lx, ly, 5, 8.5, '#5da354', (lx - 560) * 0.04);
  }
}

function teapot(ctx, x, y, s, body, knob) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ellipse(ctx, 0, 8, 27, 21, body);
  ellipse(ctx, -8, 0, 12, 8, 'rgba(255,255,255,0.28)', -0.5);
  poly(ctx, [[-24, 2], [-40, -12], [-34, -16], [-18, -6]], body); // spout
  ctx.strokeStyle = body;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.arc(27, 4, 13, -1.15, 1.15);
  ctx.stroke();
  ellipse(ctx, 0, -12, 15, 6, body); // lid
  circle(ctx, 0, -19, 5.4, knob);
  fillRR(ctx, -16, 26, 32, 4.4, 2, 'rgba(0,0,0,0.18)');
  ctx.restore();
}

function cup(ctx, x, y, s, body, band) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  poly(ctx, [[-11, -8], [11, -8], [8, 9], [-8, 9]], body);
  fillRR(ctx, -10.4, -4, 20.8, 4.6, 2, band);
  ctx.strokeStyle = body;
  ctx.lineWidth = 3.6;
  ctx.beginPath();
  ctx.arc(13, 0, 6, -1.2, 1.2);
  ctx.stroke();
  ellipse(ctx, 0, 12, 14, 3.4, '#e8d9bd');
  ctx.restore();
}

function jar(ctx, x, y, label, s = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  fillRR(ctx, -13, -16, 26, 36, 7, '#f7ecd2');
  fillRR(ctx, -13, -16, 26, 10, 5, '#e8d9bd');
  fillRR(ctx, -10, -22, 20, 8, 3, '#8a6238'); // cork lid
  fillRR(ctx, -9, -2, 18, 15, 3, label);
  star(ctx, 0, 5.5, 5, '#fdf6e3');
  ctx.restore();
}

function paintTable(ctx, mods) {
  // chairs either side
  chair(ctx, 196, 392, 1);
  chair(ctx, 472, 392, -1);
  // table with a checked cloth
  groundShadow(ctx, 334, 452, 130, 0.2);
  fillRR(ctx, 252, 396, 12, 52, 4, '#7a5230');
  fillRR(ctx, 404, 396, 12, 52, 4, '#7a5230');
  ctx.fillStyle = '#fdf6e3';
  ctx.beginPath();
  ctx.moveTo(228, 352);
  ctx.lineTo(440, 352);
  ctx.lineTo(452, 404);
  ctx.quadraticCurveTo(334, 420, 216, 404);
  ctx.closePath();
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = 'rgba(224,82,77,0.32)';
  for (let x = 228; x < 452; x += 30) ctx.fillRect(x, 348, 13, 76);
  for (let y = 356; y < 424; y += 22) ctx.fillRect(212, y, 244, 9);
  ctx.restore();
  ellipse(ctx, 334, 352, 108, 13, '#fffaf0');
  // the tea things
  teapot(ctx, 326, 330, 0.94, '#c96f6a', has(mods, 'teapot-knob') ? '#2a9d8f' : '#f5b942');
  // steam curls
  ctx.strokeStyle = 'rgba(160,180,190,0.75)';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  for (const sx of [300, 352]) {
    ctx.beginPath();
    ctx.moveTo(sx, 306);
    ctx.quadraticCurveTo(sx - 6, 292, sx + 2, 280);
    ctx.quadraticCurveTo(sx + 8, 270, sx + 2, 260);
    ctx.stroke();
  }
  cup(ctx, 262, 348, 0.92, '#fdf1d7', '#2a7d94');
  cup(ctx, 386, 352, 0.92, '#fdf1d7', '#c96f6a');
  // cake stand with a cherry on top (usually)
  fillRR(ctx, 404, 344, 7, 16, 3, '#b8c8d0');
  ellipse(ctx, 408, 362, 17, 4.6, '#b8c8d0');
  ellipse(ctx, 408, 344, 30, 6, '#e8eef2');
  fillRR(ctx, 386, 322, 44, 20, 5, '#f7d9c4');
  fillRR(ctx, 386, 322, 44, 8, 4, '#fdf6e3');
  for (const dx of [-14, 0, 14]) {
    ctx.fillStyle = '#fdf6e3';
    ctx.beginPath();
    ctx.arc(408 + dx, 331, 5.5, 0, Math.PI);
    ctx.fill();
  }
  if (!has(mods, 'cake-cherry')) {
    circle(ctx, 412, 316, 6.4, '#c92a3a');
    ellipse(ctx, 409.6, 313.4, 2.2, 1.6, 'rgba(255,255,255,0.65)', -0.5);
    ctx.strokeStyle = '#4d8a4a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(412, 310);
    ctx.quadraticCurveTo(418, 302, 424, 303);
    ctx.stroke();
  }
  // vase of flowers at the table's left end
  poly(ctx, [[238, 330], [256, 330], [252, 354], [242, 354]], '#2a7d94');
  for (const [fx, fy, c] of [[236, 312, '#ef6f6c'], [248, 302, '#e87ab0'], [260, 312, '#f5b942']]) {
    strokeLine(ctx, 247, 332, fx, fy, '#4d8a4a', 2.4);
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      circle(ctx, fx + Math.cos(a) * 4.6, fy + Math.sin(a) * 4.6, 4.2, c);
    }
    circle(ctx, fx, fy, 2.8, '#fdf6e3');
  }
}

function chair(ctx, x, y, flip) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip, 1);
  fillRR(ctx, -6, -74, 9, 84, 4, '#8a6238'); // back post
  fillRR(ctx, -34, -74, 9, 84, 4, '#8a6238');
  fillRR(ctx, -36, -76, 42, 12, 5, '#a87c4c');
  fillRR(ctx, -34, -52, 36, 9, 4, '#a87c4c');
  fillRR(ctx, -38, -8, 52, 11, 4, '#96703f'); // seat
  fillRR(ctx, -34, 2, 8, 46, 3, '#7a5230');
  fillRR(ctx, 4, 2, 8, 46, 3, '#7a5230');
  fillRR(ctx, -34, -16, 40, 10, 5, '#c96f6a'); // cushion
  ctx.restore();
}

function paintFloor(ctx, mods) {
  // rug under the table; one stripe is fickle
  fillRR(ctx, 176, 424, 300, 50, 22, '#a85a63');
  fillRR(ctx, 188, 431, 276, 36, 17, '#c96f6a');
  fillRR(ctx, 202, 437, 248, 24, 12, has(mods, 'rug-stripe') ? '#2a7d94' : '#f2d7a0');
  fillRR(ctx, 216, 442, 220, 15, 8, '#a85a63');
  for (const dx of [250, 300, 350, 400]) {
    poly(ctx, [[dx, 443], [dx + 9, 449.5], [dx, 456], [dx - 9, 449.5]], '#f2d7a0');
  }
  // the parlour cat on the rug's edge
  cat(ctx, 146, 456, 1.02, '#8b98a5', has(mods, 'cat-patch') ? '#e87ab0' : '#fdf1d7', 1);
  // tall plant in the corner; one leaf is negotiable
  poly(ctx, [[534, 386], [578, 386], [570, 434], [542, 434]], '#b85f3c');
  fillRR(ctx, 530, 378, 52, 11, 4, '#a85a44');
  const leaves = [
    [556, 298, 0], [534, 318, -0.55], [578, 318, 0.55],
    [542, 344, -0.35], [570, 344, 0.35], [556, 330, 0.08],
  ];
  leaves.forEach(([lx, ly, tilt], i) => {
    if (i === 0 && has(mods, 'plant-leaf')) return;
    strokeLine(ctx, 556, 384, lx, ly + 16, '#4d8a4a', 3.4);
    ellipse(ctx, lx, ly, 11, 21, i % 2 ? '#5da354' : '#4d8a4a', tilt);
    ellipse(ctx, lx - 3, ly - 5, 4.4, 11, 'rgba(255,255,255,0.22)', tilt);
  });
  // a stack of books and reading glasses by the plant
  fillRR(ctx, 486, 440, 44, 11, 3, '#33505f');
  fillRR(ctx, 492, 429, 38, 11, 3, '#c94440');
  fillRR(ctx, 498, 418, 32, 11, 3, '#2a7d6e');
}
