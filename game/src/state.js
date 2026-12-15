// state.js — the hunt's rules, kept apart from painting and pointing so the
// scoring can be reasoned about (and tested) on its own. A run is one
// picture: find every difference before the clock or the hearts run out.
import { LEVELS, clickGrace, starsFor } from './levels.js';

export const MAX_HEARTS = 5;
export const COMBO_WINDOW_MS = 6000;
export const HINT_COST = 50;
export const WRONG_TIME_PENALTY = 5;

export function newRun(levelIndex) {
  const level = LEVELS[levelIndex];
  return {
    levelIndex,
    level,
    found: new Set(), // difference ids already marked
    score: 0,
    mistakes: 0,
    hearts: MAX_HEARTS,
    hintsLeft: level.hintCount,
    hintsUsed: 0,
    timeLeft: level.timeLimit,
    combo: 0,
    lastFindAt: -Infinity,
    status: 'playing', // playing | cleared | failed
    failReason: null, // 'time' | 'hearts'
    startedAt: performance.now(),
  };
}

export function remaining(run) {
  return run.level.differences.length - run.found.size;
}

// Which difference (if any) a click at scene coordinates lands on. Already
// found differences answer 'found' so the game can pulse their marker
// instead of punishing the player for clicking a ring they earned.
export function differenceAt(run, x, y) {
  const grace = clickGrace(run.levelIndex);
  let best = null;
  let bestDist = Infinity;
  for (const diff of run.level.differences) {
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r + grace && dist < bestDist) {
      best = diff;
      bestDist = dist;
    }
  }
  if (!best) return { kind: 'miss' };
  if (run.found.has(best.id)) return { kind: 'already', diff: best };
  return { kind: 'hit', diff: best };
}

// Apply a click. Returns an event describing what happened so the caller can
// play the right sound, burst the right particles and say the right words.
export function applyClick(run, x, y, now = performance.now()) {
  if (run.status !== 'playing') return { kind: 'ignored' };
  const result = differenceAt(run, x, y);
  if (result.kind === 'already') return result;
  if (result.kind === 'miss') {
    run.mistakes += 1;
    run.hearts -= 1;
    run.combo = 0;
    run.timeLeft = Math.max(0, run.timeLeft - WRONG_TIME_PENALTY);
    run.score = Math.max(0, run.score - 25);
    if (run.hearts <= 0) fail(run, 'hearts');
    else if (run.timeLeft <= 0) fail(run, 'time');
    return { kind: 'miss', hearts: run.hearts };
  }
  const diff = result.diff;
  run.found.add(diff.id);
  run.combo = now - run.lastFindAt <= COMBO_WINDOW_MS ? run.combo + 1 : 1;
  run.lastFindAt = now;
  const gained = 100 + (run.combo - 1) * 40;
  run.score += gained;
  const cleared = remaining(run) === 0;
  if (cleared) {
    run.status = 'cleared';
    run.timeBonus = Math.round(run.timeLeft) * 5;
    run.score += run.timeBonus;
    run.stars = starsFor({
      timeLeft: run.timeLeft,
      timeLimit: run.level.timeLimit,
      mistakes: run.mistakes,
      hintsUsed: run.hintsUsed,
    });
  }
  return { kind: 'hit', diff, gained, combo: run.combo, cleared };
}

// Spend a hint on a random unfound difference. The caller animates a ring
// homing in on it; the difference is not marked found.
export function spendHint(run, random = Math.random) {
  if (run.status !== 'playing' || run.hintsLeft <= 0) return null;
  const unfound = run.level.differences.filter((d) => !run.found.has(d.id));
  if (unfound.length === 0) return null;
  run.hintsLeft -= 1;
  run.hintsUsed += 1;
  run.score = Math.max(0, run.score - HINT_COST);
  run.combo = 0;
  return unfound[Math.floor(random() * unfound.length)];
}

// Advance the clock by dt seconds. Returns 'timeout' on the tick it ends.
export function tickClock(run, dt) {
  if (run.status !== 'playing') return null;
  run.timeLeft -= dt;
  if (run.timeLeft <= 0) {
    run.timeLeft = 0;
    fail(run, 'time');
    return 'timeout';
  }
  return null;
}

function fail(run, reason) {
  run.status = 'failed';
  run.failReason = reason;
}

// ---- progress that survives a reload (best stars/score per picture) ----
const STORAGE_KEY = 'twinlight-harbor-progress-v1';

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { stars: {}, best: {}, unlocked: 1 };
    const parsed = JSON.parse(raw);
    return {
      stars: parsed.stars ?? {},
      best: parsed.best ?? {},
      unlocked: Math.max(1, Math.min(LEVELS.length, parsed.unlocked ?? 1)),
    };
  } catch {
    return { stars: {}, best: {}, unlocked: 1 };
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Private mode or a full store: the hunt goes on without a memory.
  }
}

export function recordClear(progress, run) {
  const id = run.level.id;
  progress.stars[id] = Math.max(progress.stars[id] ?? 0, run.stars ?? 0);
  progress.best[id] = Math.max(progress.best[id] ?? 0, run.score);
  progress.unlocked = Math.max(progress.unlocked, Math.min(LEVELS.length, run.levelIndex + 2));
  saveProgress(progress);
  return progress;
}
