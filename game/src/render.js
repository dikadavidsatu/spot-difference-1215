// render.js — painting the two pictures and everything that moves on top of
// them. Each scene is pre-rendered once per level (original and twin) into
// offscreen canvases; every frame blits those and draws the living layer:
// found markers, hint rings, particles, the mirror cursor and the lens.
import { SCENE_W, SCENE_H, seeded } from './draw-kit.js';

const SCALE = 2; // canvas backing store is 1200x960 for a 600x480 scene

export function paintSceneTo(canvas, level, mods) {
  const ctx = canvas.getContext('2d');
  ctx.setTransform(canvas.width / SCENE_W, 0, 0, canvas.height / SCENE_H, 0, 0);
  level.paint(ctx, mods);
}

export function createRenderer(leftCanvas, rightCanvas) {
  const panels = [
    { canvas: leftCanvas, ctx: leftCanvas.getContext('2d'), off: document.createElement('canvas') },
    { canvas: rightCanvas, ctx: rightCanvas.getContext('2d'), off: document.createElement('canvas') },
  ];
  for (const p of panels) {
    p.off.width = SCENE_W * SCALE;
    p.off.height = SCENE_H * SCALE;
  }

  let level = null;
  const particles = [];
  const floaters = [];
  const wrongMarks = [];
  const motes = makeMotes();

  function setLevel(nextLevel) {
    level = nextLevel;
    paintSceneTo(panels[0].off, level, new Set());
    paintSceneTo(panels[1].off, level, new Set(level.differences.map((d) => d.id)));
    particles.length = 0;
    floaters.length = 0;
    wrongMarks.length = 0;
  }

  function spawnFindBurst(x, y) {
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2 + Math.random() * 0.3;
      const speed = 46 + Math.random() * 95;
      particles.push({
        x, y,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed - 26,
        born: performance.now(),
        life: 620 + Math.random() * 320,
        r: 2 + Math.random() * 3.2,
        color: ['#f5b942', '#ffcf6e', '#8fe3c0', '#fdf6e3'][i % 4],
      });
    }
  }

  function spawnFloater(x, y, text, panel, color = '#ffcf6e') {
    floaters.push({ x, y, text, panel, color, born: performance.now() });
  }

  function spawnWrong(x, y, panel) {
    wrongMarks.push({ x, y, panel, born: performance.now() });
  }

  function draw(view) {
    const now = view.now;
    panels.forEach((panel, index) => {
      const ctx = panel.ctx;
      ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
      ctx.clearRect(0, 0, SCENE_W, SCENE_H);
      ctx.drawImage(panel.off, 0, 0, SCENE_W, SCENE_H);
      drawMotes(ctx, now);
      if (view.lensOn && view.hover && view.hover.panel === index) {
        drawLens(ctx, panel, view);
      }
      drawMarkers(ctx, view, now);
      if (view.hint) drawHintRing(ctx, view.hint, now);
      drawParticles(ctx, now);
      drawWrongMarks(ctx, index, now);
      drawFloaters(ctx, index, now);
      drawCursors(ctx, view, index, now);
    });
    pruneEffects(now);
  }

  function drawMarkers(ctx, view, now) {
    const { run, foundAt, reveal } = view;
    for (const diff of run.level.differences) {
      const found = run.found.has(diff.id);
      if (!found && !reveal) continue;
      const born = foundAt.get(diff.id) ?? 0;
      const age = Math.max(0, now - born);
      const pop = found && age < 380 ? Math.max(0.01, easeOutBack(age / 380)) : 1;
      const pulse = 1 + Math.sin(now / 420 + diff.x) * 0.035;
      const r = (diff.r + 9) * pop * pulse;
      ctx.save();
      ctx.translate(diff.x, diff.y);
      if (found) {
        ring(ctx, r, 'rgba(16,34,46,0.55)', 8);
        ring(ctx, r, '#f5b942', 4.6);
        ring(ctx, r - 4.6, 'rgba(255,243,207,0.9)', 1.8);
        // check badge on the ring's shoulder
        const bx = r * 0.72;
        const by = -r * 0.72;
        ctx.fillStyle = '#2a9d8f';
        ctx.beginPath();
        ctx.arc(bx, by, 10.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fdf6e3';
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(bx - 4.6, by + 0.4);
        ctx.lineTo(bx - 1.2, by + 3.8);
        ctx.lineTo(bx + 5, by - 3.8);
        ctx.stroke();
      } else {
        // revealed after a failed run: dashed coral ring, no badge
        ctx.strokeStyle = 'rgba(239,111,108,0.95)';
        ctx.lineWidth = 3.6;
        ctx.setLineDash([7, 6]);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    }
  }

  function drawHintRing(ctx, hint, now) {
    const age = now - hint.startedAt;
    const total = 1900;
    if (age > total) return;
    const t = Math.min(1, age / 1150);
    const eased = 1 - Math.pow(1 - t, 3);
    const r = 138 + (hint.diff.r + 17 - 138) * eased;
    const alpha = age > 1500 ? 1 - (age - 1500) / 400 : 1;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = '#7fe0d4';
    ctx.lineWidth = 3.4;
    ctx.setLineDash([10, 8]);
    ctx.lineDashOffset = -now / 28;
    ctx.beginPath();
    ctx.arc(hint.diff.x, hint.diff.y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(127,224,212,0.9)';
    ctx.beginPath();
    ctx.arc(hint.diff.x, hint.diff.y, 3.6 + Math.sin(now / 130) * 1.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawLens(ctx, panel, view) {
    const { x, y } = view.hover;
    const R = 92;
    const zoom = 2.05;
    const srcR = R / zoom;
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, R, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(
      panel.off,
      (x - srcR) * SCALE, (y - srcR) * SCALE, srcR * 2 * SCALE, srcR * 2 * SCALE,
      x - R, y - R, R * 2, R * 2,
    );
    // markers inside the lens, magnified with the picture
    ctx.translate(x, y);
    ctx.scale(zoom, zoom);
    ctx.translate(-x, -y);
    drawMarkers(ctx, view, view.now);
    ctx.restore();
    // brass rim + handle
    ctx.strokeStyle = '#8a6238';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(x, y, R + 2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#f5b942';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(x, y, R + 5.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#8a6238';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + R * 0.72, y + R * 0.72);
    ctx.lineTo(x + R * 0.72 + 34, y + R * 0.72 + 34);
    ctx.stroke();
    // centre reticle
    ctx.strokeStyle = 'rgba(239,111,108,0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(239,111,108,0.95)';
    ctx.beginPath();
    ctx.arc(x, y, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawParticles(ctx, now) {
    for (const p of particles) {
      const age = (now - p.born) / 1000;
      const t = (now - p.born) / p.life;
      if (t >= 1) continue;
      const x = p.x + p.vx * age;
      const y = p.y + p.vy * age + 130 * age * age;
      ctx.save();
      ctx.globalAlpha = 1 - t;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(x, y, p.r * (1 - t * 0.5), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawWrongMarks(ctx, panelIndex, now) {
    for (const mark of wrongMarks) {
      if (mark.panel !== panelIndex) continue;
      const age = now - mark.born;
      if (age > 560) continue;
      const t = age / 560;
      ctx.save();
      ctx.globalAlpha = 1 - t;
      ctx.strokeStyle = '#ef6f6c';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      const s = 13 + t * 5;
      ctx.beginPath();
      ctx.moveTo(mark.x - s, mark.y - s);
      ctx.lineTo(mark.x + s, mark.y + s);
      ctx.moveTo(mark.x + s, mark.y - s);
      ctx.lineTo(mark.x - s, mark.y + s);
      ctx.stroke();
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(mark.x, mark.y, 16 + t * 30, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawFloaters(ctx, panelIndex, now) {
    for (const f of floaters) {
      if (f.panel !== panelIndex) continue;
      const age = now - f.born;
      if (age > 1150) continue;
      const t = age / 1150;
      ctx.save();
      ctx.globalAlpha = t < 0.72 ? 1 : 1 - (t - 0.72) / 0.28;
      ctx.font = '900 25px "Avenir Next", "Segoe UI", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(16,34,46,0.75)';
      const y = f.y - 26 - t * 44;
      ctx.strokeText(f.text, f.x, y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, y);
      ctx.restore();
    }
  }

  function drawCursors(ctx, view, panelIndex, now) {
    // mirror ring: where you are looking in one picture, echoed in the twin
    if (view.hover && view.hover.panel !== panelIndex && view.run.status === 'playing') {
      const { x, y } = view.hover;
      ctx.save();
      ctx.strokeStyle = 'rgba(253,246,227,0.85)';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(x, y, 17, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(253,246,227,0.9)';
      ctx.beginPath();
      ctx.arc(x, y, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    if (view.hover && view.hover.panel === panelIndex && !view.lensOn && view.run.status === 'playing') {
      const { x, y } = view.hover;
      ctx.save();
      ctx.strokeStyle = 'rgba(16,34,46,0.5)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, 15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(253,246,227,0.9)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(x, y, 15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    // keyboard cursor: amber corner brackets
    const kb = view.keyboardCursor;
    if (kb && kb.visible && kb.panel === panelIndex && view.run.status === 'playing') {
      const s = 24 + Math.sin(now / 240) * 2;
      const arm = 11;
      ctx.save();
      ctx.strokeStyle = '#f5b942';
      ctx.lineWidth = 3.6;
      ctx.lineCap = 'round';
      for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        ctx.beginPath();
        ctx.moveTo(kb.x + sx * s, kb.y + sy * (s - arm));
        ctx.lineTo(kb.x + sx * s, kb.y + sy * s);
        ctx.lineTo(kb.x + sx * (s - arm), kb.y + sy * s);
        ctx.stroke();
      }
      ctx.fillStyle = '#f5b942';
      ctx.beginPath();
      ctx.arc(kb.x, kb.y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function drawMotes(ctx, now) {
    ctx.save();
    ctx.fillStyle = 'rgba(255,246,216,0.10)';
    for (const m of motes) {
      const x = m.x + Math.sin(now / 2600 + m.phase) * 9;
      const y = m.y + Math.cos(now / 3200 + m.phase * 1.7) * 7;
      ctx.beginPath();
      ctx.arc(x, y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function pruneEffects(now) {
    for (let i = particles.length - 1; i >= 0; i--) {
      if (now - particles[i].born > particles[i].life) particles.splice(i, 1);
    }
    for (let i = floaters.length - 1; i >= 0; i--) {
      if (now - floaters[i].born > 1150) floaters.splice(i, 1);
    }
    for (let i = wrongMarks.length - 1; i >= 0; i--) {
      if (now - wrongMarks[i].born > 560) wrongMarks.splice(i, 1);
    }
  }

  return { setLevel, draw, spawnFindBurst, spawnFloater, spawnWrong };
}

function ring(ctx, r, color, width) {
  if (r <= 0.5) return;
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();
}

function easeOutBack(t) {
  const c = 1.70158;
  const u = t - 1;
  return 1 + (c + 1) * u * u * u + c * u * u;
}

function makeMotes() {
  const rnd = seeded(777);
  return Array.from({ length: 26 }, () => ({
    x: rnd() * SCENE_W,
    y: rnd() * SCENE_H,
    r: 1.4 + rnd() * 2.6,
    phase: rnd() * Math.PI * 2,
  }));
}
