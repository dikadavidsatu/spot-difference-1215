// main.js — Twinlight Harbor's harbourmaster: screens, HUD, the clock loop,
// and every button. The painting lives in render.js and the scenes, the
// rules in state.js, the sounds in audio.js; this file wires them together.
import { LEVELS, TOTAL_DIFFERENCES, rankTitle } from './levels.js';
import {
  newRun, remaining, applyClick, spendHint, tickClock,
  loadProgress, recordClear, COMBO_WINDOW_MS,
} from './state.js';
import { createRenderer, paintSceneTo } from './render.js';
import { attachPointer, createKeyboardCursor, moveKeyboardCursor } from './input.js';
import {
  playFind, playWrong, playHint, playClick, playTick, playWin, playLose,
  setMuted, isMuted, startAmbience,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const els = {
  levelName: $('level-name'),
  pips: $('pips'),
  foundCount: $('found-count'),
  remainCount: $('remain-count'),
  clockBox: $('clock-box'),
  clockText: $('clock-text'),
  clockFill: $('clock-fill'),
  scoreText: $('score-text'),
  comboText: $('combo-text'),
  hearts: $('hearts'),
  hintCount: $('hint-count'),
  btnHint: $('btn-hint'),
  btnLens: $('btn-lens'),
  btnMute: $('btn-mute'),
  message: $('message'),
  cards: [$('card-left'), $('card-right')],
  screens: {
    title: $('screen-title'),
    pause: $('screen-pause'),
    complete: $('screen-complete'),
    over: $('screen-over'),
  },
};

const renderer = createRenderer($('panel-left'), $('panel-right'));
const keyboardCursor = createKeyboardCursor();
let progress = loadProgress();
let run = null;
let foundAt = new Map();
let hover = null;
let lensOn = false;
let hint = null;
let paused = false;
let reveal = false;
let frozen = false; // screenshot staging: clock held still
let lastTickSecond = -1;
let sheetTimer = null;

// ---------- level flow ----------

function startLevel(levelIndex, staging = null) {
  clearTimeout(sheetTimer);
  run = newRun(levelIndex);
  foundAt = new Map();
  hint = null;
  reveal = false;
  paused = false;
  lastTickSecond = -1;
  renderer.setLevel(run.level);
  if (staging) applyStaging(staging);
  buildPips();
  els.levelName.textContent = `Picture ${levelIndex + 1}/${LEVELS.length} · ${run.level.title}`;
  showScreen(null);
  setMessage(
    `${run.level.differences.length} differences hide in the twin. Click either picture to mark one.`,
  );
  updateHud(true);
}

function applyStaging({ found = 0, time = null, score = null, hearts = null, hints = null, combo = 0 }) {
  const now = performance.now();
  run.level.differences.slice(0, found).forEach((diff, i) => {
    run.found.add(diff.id);
    foundAt.set(diff.id, now - 4000 + i * 700);
  });
  if (time !== null) run.timeLeft = time;
  if (score !== null) run.score = score;
  if (hearts !== null) { run.hearts = hearts; run.mistakes = 5 - hearts; }
  if (hints !== null) { run.hintsLeft = hints; run.hintsUsed = run.level.hintCount - hints; }
  run.combo = combo;
  run.lastFindAt = now;
}

function guess(panel, x, y) {
  if (!run || run.status !== 'playing' || paused) return;
  startAmbience();
  const result = applyClick(run, x, y);
  if (result.kind === 'hit') {
    foundAt.set(result.diff.id, performance.now());
    renderer.spawnFindBurst(result.diff.x, result.diff.y);
    renderer.spawnFloater(result.diff.x, result.diff.y, `+${result.gained}`, panel);
    playFind(result.combo);
    const left = remaining(run);
    if (result.cleared) {
      setMessage(`Every difference found — ${run.level.title} is cleared!`, 'good');
      progress = recordClear(progress, run);
      buildLevelCards();
      sheetTimer = setTimeout(showComplete, 1050);
      playWin();
    } else {
      setMessage(
        `Found — ${result.diff.label}. ${left} still hiding${result.combo > 1 ? ` · combo ×${result.combo}` : ''}.`,
        'good',
      );
    }
  } else if (result.kind === 'already') {
    setMessage('That one is already marked. Keep hunting.');
    playClick();
  } else if (result.kind === 'miss') {
    renderer.spawnWrong(x, y, panel);
    els.cards[panel].classList.remove('shake');
    void els.cards[panel].offsetWidth;
    els.cards[panel].classList.add('shake');
    playWrong();
    if (run.status === 'failed') {
      endFailed();
    } else {
      setMessage(
        `Nothing changed there — a heart and five seconds gone. ${remaining(run)} still hiding.`,
        'bad',
      );
    }
  }
  updateHud(true);
}

function useHint() {
  if (!run || run.status !== 'playing' || paused) return;
  const diff = spendHint(run);
  if (!diff) {
    setMessage(run.hintsLeft <= 0 ? 'No hints left in this picture.' : 'Nothing left to hint at.', 'bad');
    return;
  }
  hint = { diff, startedAt: performance.now() };
  playHint();
  setMessage('The lantern light circles something… watch both pictures.');
  updateHud(true);
}

function endFailed() {
  reveal = true;
  playLose();
  setMessage(
    run.failReason === 'time'
      ? 'Out of time — the dashed rings show what was still hiding.'
      : 'Out of hearts — the dashed rings show what was still hiding.',
    'bad',
  );
  sheetTimer = setTimeout(showOver, 1400);
}

// ---------- screens ----------

function showScreen(name) {
  for (const [key, el] of Object.entries(els.screens)) {
    el.classList.toggle('hidden', key !== name);
  }
}

function showComplete() {
  const last = run.levelIndex === LEVELS.length - 1;
  $('complete-kicker').textContent = last ? 'ALL FIVE PICTURES CLEARED' : 'PICTURE CLEARED';
  $('complete-title').textContent = run.level.title;
  $('complete-stars').innerHTML = [1, 2, 3]
    .map((i) => `<span class="${i <= run.stars ? '' : 'dim'}">★</span>`)
    .join('');
  const totalStars = LEVELS.reduce((sum, l) => sum + (progress.stars[l.id] ?? 0), 0);
  const rows = [
    ['Differences found', `${run.level.differences.length} of ${run.level.differences.length}`],
    ['Time to spare', formatClock(run.timeLeft)],
    ['Mistakes', String(run.mistakes)],
    ['Hints used', String(run.hintsUsed)],
    ['Time bonus', `+${run.timeBonus}`],
  ];
  if (last) {
    rows.push(['Harbour stars', `${totalStars} of ${LEVELS.length * 3}`]);
    rows.push(['Your rank', rankTitle(totalStars, LEVELS.length * 3)]);
  }
  rows.push(['Score', run.score.toLocaleString('en-US')]);
  $('complete-rows').innerHTML = rows
    .map(([k, v], i) => `<tr class="${i === rows.length - 1 ? 'total' : ''}"><td>${k}</td><td>${v}</td></tr>`)
    .join('');
  $('btn-next').textContent = last ? 'Back to the map' : 'Next picture →';
  showScreen('complete');
}

function showOver() {
  $('over-kicker').textContent = run.failReason === 'time' ? 'OUT OF TIME' : 'OUT OF HEARTS';
  $('over-title').textContent = 'The twin keeps its secrets';
  $('over-text').textContent =
    `You found ${run.found.size} of ${run.level.differences.length} differences in ` +
    `${run.level.title}. The dashed rings behind this card show the rest — ` +
    `study them, then hunt again.`;
  showScreen('over');
}

function buildLevelCards() {
  const wrap = $('level-cards');
  wrap.innerHTML = '';
  LEVELS.forEach((level, index) => {
    const locked = index >= progress.unlocked;
    const card = document.createElement('button');
    card.className = `level-card${locked ? ' locked' : ''}`;
    const thumb = document.createElement('canvas');
    thumb.width = 300;
    thumb.height = 240;
    paintSceneTo(thumb, level, new Set());
    card.appendChild(thumb);
    const stars = progress.stars[level.id] ?? 0;
    const meta = document.createElement('div');
    meta.innerHTML =
      `<div class="lc-no">PICTURE ${index + 1}</div>` +
      `<div class="lc-name">${level.title}</div>` +
      `<div class="lc-meta">${level.differences.length} differences · ${formatClock(level.timeLimit)} on the clock</div>` +
      `<div class="lc-stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>`;
    card.appendChild(meta);
    if (locked) {
      const lock = document.createElement('div');
      lock.className = 'lc-lock';
      lock.textContent = '🔒';
      card.appendChild(lock);
    } else {
      card.addEventListener('click', () => { playClick(); startAmbience(); startLevel(index); });
    }
    wrap.appendChild(card);
  });
  const totalStars = LEVELS.reduce((sum, l) => sum + (progress.stars[l.id] ?? 0), 0);
  const bestTotal = LEVELS.reduce((sum, l) => sum + (progress.best[l.id] ?? 0), 0);
  $('title-best').textContent = totalStars > 0
    ? `★ ${totalStars} of ${LEVELS.length * 3} · best scores ${bestTotal.toLocaleString('en-US')} · ${TOTAL_DIFFERENCES} differences in all`
    : `${TOTAL_DIFFERENCES} differences across five pictures`;
}

function goToTitle() {
  clearTimeout(sheetTimer);
  paused = false;
  buildLevelCards();
  showScreen('title');
}

// ---------- HUD ----------

function buildPips() {
  els.pips.innerHTML = '';
  for (let i = 0; i < run.level.differences.length; i++) {
    const pip = document.createElement('span');
    pip.className = 'pip';
    els.pips.appendChild(pip);
  }
}

function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

let lastHudSecond = -1;
function updateHud(force = false) {
  if (!run) return;
  const found = run.found.size;
  els.foundCount.textContent = found;
  els.remainCount.textContent = remaining(run);
  [...els.pips.children].forEach((pip, i) => pip.classList.toggle('found', i < found));
  els.scoreText.textContent = run.score.toLocaleString('en-US');
  const comboLive = run.combo >= 2 && performance.now() - run.lastFindAt <= COMBO_WINDOW_MS;
  els.comboText.textContent = comboLive ? `COMBO ×${run.combo}` : '';
  els.hearts.innerHTML = Array.from({ length: 5 }, (_, i) =>
    `<span class="heart${i < run.hearts ? '' : ' lost'}">♥</span>`).join('');
  els.hintCount.textContent = run.hintsLeft;
  els.btnHint.disabled = run.hintsLeft <= 0 || run.status !== 'playing';
  const second = Math.ceil(run.timeLeft);
  if (force || second !== lastHudSecond) {
    lastHudSecond = second;
    els.clockText.textContent = formatClock(run.timeLeft);
    els.clockBox.classList.toggle('low', run.timeLeft <= 30 && run.status === 'playing');
  }
  els.clockFill.style.width = `${Math.max(0, (run.timeLeft / run.level.timeLimit) * 100)}%`;
}

function setMessage(text, tone = '') {
  els.message.textContent = text;
  els.message.className = tone;
}

// ---------- wiring ----------

attachPointer($('panel-left'), 0, pointerHandlers());
attachPointer($('panel-right'), 1, pointerHandlers());
function pointerHandlers() {
  return {
    onHover: (panel, x, y) => { hover = { panel, x, y }; keyboardCursor.visible = false; },
    onGuess: (panel, x, y) => guess(panel, x, y),
    onLeave: (panel) => { if (hover && hover.panel === panel) hover = null; },
  };
}

$('btn-hint').addEventListener('click', useHint);
$('btn-lens').addEventListener('click', toggleLens);
$('btn-pause').addEventListener('click', togglePause);
$('btn-mute').addEventListener('click', toggleMute);
$('btn-restart').addEventListener('click', () => { playClick(); startLevel(run.levelIndex); });
$('btn-menu').addEventListener('click', () => { playClick(); goToTitle(); });
$('btn-play').addEventListener('click', () => {
  playClick();
  startAmbience();
  const next = LEVELS.findIndex((l, i) => i < progress.unlocked && !(progress.stars[l.id] > 0));
  startLevel(next === -1 ? 0 : next);
});
$('btn-resume').addEventListener('click', togglePause);
$('btn-pause-menu').addEventListener('click', goToTitle);
$('btn-next').addEventListener('click', () => {
  playClick();
  if (run.levelIndex >= LEVELS.length - 1) goToTitle();
  else startLevel(run.levelIndex + 1);
});
$('btn-replay').addEventListener('click', () => startLevel(run.levelIndex));
$('btn-complete-menu').addEventListener('click', goToTitle);
$('btn-retry').addEventListener('click', () => startLevel(run.levelIndex));
$('btn-over-menu').addEventListener('click', goToTitle);

function toggleLens() {
  lensOn = !lensOn;
  els.btnLens.classList.toggle('on', lensOn);
  playClick();
  setMessage(lensOn
    ? 'Magnifier on — it follows your mouse; click through it to mark a find.'
    : 'Magnifier off.');
}

function togglePause() {
  if (!run || run.status !== 'playing') return;
  paused = !paused;
  showScreen(paused ? 'pause' : null);
  playClick();
}

function toggleMute() {
  const nowMuted = setMuted(!isMuted());
  els.btnMute.textContent = nowMuted ? '🔇' : '🔊';
  if (!nowMuted) playClick();
}

document.addEventListener('keydown', (event) => {
  const key = event.key;
  if (key === 'Tab') {
    event.preventDefault();
    keyboardCursor.panel = keyboardCursor.panel === 0 ? 1 : 0;
    keyboardCursor.visible = true;
    return;
  }
  if (moveKeyboardCursor(keyboardCursor, key, event.shiftKey ? 3 : 14)) {
    event.preventDefault();
    hover = null;
    return;
  }
  switch (key.toLowerCase()) {
    case ' ':
    case 'enter':
      if (!els.screens.title.classList.contains('hidden')) {
        $('btn-play').click();
      } else if (keyboardCursor.visible) {
        event.preventDefault();
        guess(keyboardCursor.panel, keyboardCursor.x, keyboardCursor.y);
      }
      break;
    case 'h': useHint(); break;
    case 'z': toggleLens(); break;
    case 'p': togglePause(); break;
    case 'm': toggleMute(); break;
    case 'r': if (run) startLevel(run.levelIndex); break;
    case 'escape':
      if (paused) togglePause();
      else goToTitle();
      break;
    default:
      if (/^[1-5]$/.test(key) && !els.screens.title.classList.contains('hidden')) {
        const index = Number(key) - 1;
        if (index < progress.unlocked) startLevel(index);
      }
  }
});

// ---------- main loop ----------

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (run && run.status === 'playing' && !paused && !frozen) {
    const event = tickClock(run, dt);
    const second = Math.ceil(run.timeLeft);
    if (second <= 10 && second >= 1 && second !== lastTickSecond) {
      lastTickSecond = second;
      playTick();
    }
    if (event === 'timeout') {
      endFailed();
      updateHud(true);
    }
  }
  if (hint && now - hint.startedAt > 1950) hint = null;
  if (run) {
    renderer.draw({
      run, foundAt, hover, lensOn, hint, reveal, keyboardCursor, now,
    });
    updateHud();
  }
  requestAnimationFrame(frame);
}

// ---------- boot (with screenshot staging via ?shot=) ----------

function boot() {
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');
  buildLevelCards();
  if (shot === 'title') {
    startLevel(0);
    goToTitle();
  } else if (shot && LEVELS.some((l) => l.id === shot)) {
    frozen = true;
    const index = LEVELS.findIndex((l) => l.id === shot);
    const num = (name) => (params.has(name) ? Number(params.get(name)) : null);
    startLevel(index, {
      found: num('found') ?? 0,
      time: num('time'),
      score: num('score'),
      hearts: num('hearts'),
      hints: num('hints'),
      combo: num('combo') ?? 0,
    });
    if (params.has('lens')) {
      lensOn = true;
      els.btnLens.classList.add('on');
      hover = { panel: 1, x: 300, y: 240 };
    }
    if (params.has('message')) setMessage(params.get('message'), 'good');
  } else if (params.has('level')) {
    const index = Math.max(0, Math.min(LEVELS.length - 1, Number(params.get('level')) - 1 || 0));
    startLevel(index);
  } else {
    startLevel(0);
    goToTitle();
  }
  requestAnimationFrame(frame);
}

boot();

// A small handle for automated play-testing: read the run, never write it.
window.__twinlight = {
  version: 1,
  run: () => run && {
    levelIndex: run.levelIndex,
    levelId: run.level.id,
    status: run.status,
    found: [...run.found],
    remaining: remaining(run),
    score: run.score,
    hearts: run.hearts,
    hintsLeft: run.hintsLeft,
    timeLeft: Math.round(run.timeLeft),
  },
  differences: () => run.level.differences.map((d) => ({ ...d })),
};
