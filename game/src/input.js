// input.js — pointing at pictures. Mouse hover feeds the mirror cursor and
// the magnifier lens; a click (or Space under the keyboard cursor) is a
// guess. Coordinates always travel in scene units, 600x480, whatever size
// the canvas happens to be on screen.
import { SCENE_W, SCENE_H } from './draw-kit.js';

export function sceneCoords(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * SCENE_W,
    y: ((clientY - rect.top) / rect.height) * SCENE_H,
  };
}

export function attachPointer(canvas, panel, { onHover, onGuess, onLeave }) {
  canvas.addEventListener('pointermove', (event) => {
    const { x, y } = sceneCoords(canvas, event.clientX, event.clientY);
    onHover(panel, clamp(x, 0, SCENE_W), clamp(y, 0, SCENE_H));
  });
  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    const { x, y } = sceneCoords(canvas, event.clientX, event.clientY);
    onGuess(panel, clamp(x, 0, SCENE_W), clamp(y, 0, SCENE_H));
  });
  canvas.addEventListener('pointerleave', () => onLeave(panel));
}

// The keyboard hunter: arrow keys or WASD glide a bracket cursor over the
// active picture, Tab swaps pictures, Space or Enter marks the spot.
export function createKeyboardCursor() {
  return { panel: 1, x: SCENE_W / 2, y: SCENE_H / 2, visible: false };
}

export function moveKeyboardCursor(cursor, key, step = 14) {
  const moves = {
    ArrowLeft: [-step, 0], a: [-step, 0],
    ArrowRight: [step, 0], d: [step, 0],
    ArrowUp: [0, -step], w: [0, -step],
    ArrowDown: [0, step], s: [0, step],
  };
  const move = moves[key] ?? moves[key.toLowerCase()];
  if (!move) return false;
  cursor.x = clamp(cursor.x + move[0], 6, SCENE_W - 6);
  cursor.y = clamp(cursor.y + move[1], 6, SCENE_H - 6);
  cursor.visible = true;
  return true;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
