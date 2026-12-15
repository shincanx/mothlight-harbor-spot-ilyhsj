// Mothlight Harbor — spot the seven shifts.
// Two painted panels per scene; click either one where something changed.
// Markers bloom on both panels, wrong taps cost time, hints spend score.
import { LEVELS } from './scenes.js';
import { SCENE_W, SCENE_H } from './paint-helpers.js';
import { paintHarbor } from './paint-harbor.js';
import { paintClockloft } from './paint-clockloft.js';
import { paintGlasshouse } from './paint-glasshouse.js';
import { soundFound, soundWrong, soundHint, soundWin, soundLose, toggleMute } from './audio.js';

const PAINTERS = { harbor: paintHarbor, loft: paintClockloft, glasshouse: paintGlasshouse };
const $ = (id) => document.getElementById(id);
const canvases = [$('panel-left'), $('panel-right')];
const contexts = canvases.map((cv) => cv.getContext('2d'));

const state = {
  level: 0,
  found: new Set(),
  score: 0,
  streak: 1,
  mistakes: 0,
  hintsLeft: 3,
  timeLeft: 0,
  timeTotal: 1,
  playing: false,
  finished: false,
  cursor: { x: SCENE_W / 2, y: SCENE_H / 2, panel: 1, visible: false },
  marks: [],        // {x, y, born} bloom animations for found differences
  wrongs: [],       // {x, y, panel, born} red crosses
  hintAt: null,     // {x, y, born} pulsing hint ring
  message: '',
};
let sceneCache = [null, null];
let lastTick = performance.now();

function level() { return LEVELS[state.level]; }

function paintSceneCache() {
  const paint = PAINTERS[level().id];
  sceneCache = [new Set(), new Set(level().diffs.map((d) => d.id))].map((variant) => {
    const off = document.createElement('canvas');
    off.width = SCENE_W;
    off.height = SCENE_H;
    paint(off.getContext('2d'), variant);
    return off;
  });
}

function startLevel(index, keepScore = true) {
  state.level = index;
  state.found = new Set();
  state.streak = 1;
  state.mistakes = 0;
  state.hintsLeft = level().hints;
  state.timeLeft = level().time;
  state.timeTotal = level().time;
  state.playing = true;
  state.finished = false;
  state.marks = [];
  state.wrongs = [];
  state.hintAt = null;
  if (!keepScore) state.score = 0;
  paintSceneCache();
  $('overlay').hidden = true;
  document.querySelectorAll('.tab').forEach((tab, i) => tab.classList.toggle('active', i === index));
  setMessage(level().intro, '');
  syncHud();
}

function setMessage(text, kind) {
  state.message = text;
  const el = $('message');
  el.textContent = text;
  el.className = kind || '';
}

function fmtTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function syncHud() {
  const total = level().diffs.length;
  const left = total - state.found.size;
  $('level-name').textContent = level().name;
  $('level-place').textContent = level().place;
  $('found-count').textContent = `${state.found.size} / ${total} found`;
  $('left-count').textContent = left === 1 ? '1 left' : `${left} left`;
  $('timer').textContent = fmtTime(state.timeLeft);
  $('timer').classList.toggle('low', state.playing && state.timeLeft <= 30);
  $('score').textContent = state.score.toLocaleString('en-US');
  $('streak').textContent = `×${state.streak}`;
  $('hints-left').textContent = `(${state.hintsLeft})`;
  $('hint').disabled = !state.playing || state.hintsLeft <= 0 || left === 0;
  $('timefill').style.width = `${Math.max(0, (state.timeLeft / state.timeTotal) * 100)}%`;
}

// ---- marking a guess -------------------------------------------------------

function markAt(x, y, panel) {
  if (!state.playing || state.finished) return;
  const hit = level().diffs.find(
    (d) => !state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
  );
  if (hit) {
    state.found.add(hit.id);
    state.marks.push({ x: hit.x, y: hit.y, born: performance.now() });
    const gained = 150 * state.streak;
    state.score += gained;
    soundFound(state.streak);
    const left = level().diffs.length - state.found.size;
    setMessage(
      left === 0 ? `${hit.label} — that was the last one!`
        : `${hit.label}. +${gained} · ${left} still hiding.`,
      'good',
    );
    state.streak = Math.min(5, state.streak + 1);
    if (left === 0) finishLevel(true);
  } else {
    // Tapping an already-found shift is a gentle no-op, not a mistake.
    const already = level().diffs.find(
      (d) => state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
    );
    if (already) {
      setMessage('Already circled — that shift is accounted for.', '');
      syncHud();
      return;
    }
    state.mistakes += 1;
    state.streak = 1;
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    state.score = Math.max(0, state.score - 40);
    state.wrongs.push({ x, y, panel, born: performance.now() });
    soundWrong();
    const cv = canvases[panel];
    cv.classList.remove('shake');
    void cv.offsetWidth;
    cv.classList.add('shake');
    setMessage('Nothing shifted there. −5 seconds, streak lost.', 'bad');
    if (state.timeLeft <= 0) finishLevel(false);
  }
  syncHud();
}

function useHint() {
  if (!state.playing || state.finished || state.hintsLeft <= 0) return;
  const remaining = level().diffs.filter((d) => !state.found.has(d.id));
  if (!remaining.length) return;
  const pick = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - 100);
  state.hintAt = { x: pick.x, y: pick.y, born: performance.now() };
  soundHint();
  setMessage('A moth circles something that changed… (−100)', '');
  syncHud();
}

function finishLevel(won) {
  state.playing = false;
  state.finished = true;
  const total = level().diffs.length;
  if (won) {
    const bonus = Math.round(state.timeLeft) * 5;
    state.score += bonus;
    soundWin();
    $('overlay-title').textContent = state.level === LEVELS.length - 1
      ? 'The harbour is itself again' : 'Scene restored';
    $('overlay-text').textContent =
      `All ${total} shifts found with ${fmtTime(state.timeLeft)} to spare ` +
      `(+${bonus} time bonus, ${state.mistakes} wrong tap${state.mistakes === 1 ? '' : 's'}). ` +
      `Score ${state.score.toLocaleString('en-US')}.`;
    $('overlay-next').textContent = state.level === LEVELS.length - 1 ? 'Play from the pier' : 'Next scene';
  } else {
    soundLose();
    const left = total - state.found.size;
    $('overlay-title').textContent = 'The lamps burn down';
    $('overlay-text').textContent =
      `Time ran out with ${left} shift${left === 1 ? '' : 's'} still hiding. ` +
      'The circles below name every change — study them, then try again.';
    $('overlay-next').textContent = 'Try this scene again';
    // Reveal the rest so a loss still teaches the scene.
    for (const d of level().diffs) {
      if (!state.found.has(d.id)) state.marks.push({ x: d.x, y: d.y, born: performance.now(), ghost: true });
    }
  }
  $('overlay-list').innerHTML = level().diffs.map((d) => `<li>${d.label}</li>`).join('');
  $('overlay').hidden = false;
  syncHud();
}

// ---- rendering -------------------------------------------------------------

function drawMarker(c, x, y, age, ghost) {
  const pop = Math.min(1, age / 260);
  const ease = 1 - Math.pow(1 - pop, 3);
  const r = 30 * (0.55 + 0.45 * ease) + Math.sin(Math.min(age, 900) / 140) * (age < 900 ? 2.2 : 0);
  c.save();
  c.globalAlpha = ghost ? 0.75 : 1;
  c.strokeStyle = ghost ? '#c9d4ff' : '#ffe2a0';
  c.lineWidth = 4;
  c.shadowColor = ghost ? 'rgba(160,180,255,.9)' : 'rgba(255,184,77,.95)';
  c.shadowBlur = 14;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = ghost ? 'rgba(201,212,255,.8)' : '#ff8a6a';
  c.lineWidth = 2;
  c.beginPath(); c.arc(x, y, r + 5, 0, Math.PI * 2); c.stroke();
  // Sparkles at the rim while the bloom is fresh
  if (age < 700) {
    c.fillStyle = '#fff3cf';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + age / 300;
      const d = r + 8 + (age / 700) * 16;
      c.globalAlpha = (1 - age / 700) * 0.95;
      c.beginPath();
      c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 2.4, 0, Math.PI * 2);
      c.fill();
    }
  }
  c.restore();
}

function drawPanel(panel, now) {
  const c = contexts[panel];
  c.clearRect(0, 0, SCENE_W, SCENE_H);
  if (sceneCache[panel]) c.drawImage(sceneCache[panel], 0, 0);

  for (const mark of state.marks) drawMarker(c, mark.x, mark.y, now - mark.born, mark.ghost);

  if (state.hintAt) {
    const age = now - state.hintAt.born;
    if (age < 2600) {
      const pulse = 34 + Math.sin(age / 160) * 9;
      c.save();
      c.globalAlpha = Math.min(1, (2600 - age) / 600);
      c.strokeStyle = '#7ae0d4';
      c.lineWidth = 3.4;
      c.setLineDash([9, 7]);
      c.lineDashOffset = -age / 28;
      c.shadowColor = 'rgba(126,224,212,.9)';
      c.shadowBlur = 12;
      c.beginPath(); c.arc(state.hintAt.x, state.hintAt.y, pulse, 0, Math.PI * 2); c.stroke();
      c.restore();
    } else state.hintAt = null;
  }

  for (const wrong of state.wrongs) {
    if (wrong.panel !== panel) continue;
    const age = now - wrong.born;
    if (age > 750) continue;
    c.save();
    c.globalAlpha = 1 - age / 750;
    c.strokeStyle = '#ff6a5a';
    c.lineWidth = 4.4;
    c.lineCap = 'round';
    const r = 13;
    c.beginPath();
    c.moveTo(wrong.x - r, wrong.y - r); c.lineTo(wrong.x + r, wrong.y + r);
    c.moveTo(wrong.x + r, wrong.y - r); c.lineTo(wrong.x - r, wrong.y + r);
    c.stroke();
    c.restore();
  }
  state.wrongs = state.wrongs.filter((w) => now - w.born <= 750);

  // Keyboard moth cursor: a glowing ring with fluttering wings.
  if (state.cursor.visible && state.cursor.panel === panel && state.playing) {
    const { x, y } = state.cursor;
    const flap = Math.sin(now / 70) * 0.5;
    c.save();
    c.strokeStyle = '#ffe2a0';
    c.lineWidth = 2.6;
    c.shadowColor = 'rgba(255,184,77,.9)';
    c.shadowBlur = 10;
    c.beginPath(); c.arc(x, y, 24, 0, Math.PI * 2); c.stroke();
    c.beginPath();
    c.moveTo(x - 32, y); c.lineTo(x - 14, y);
    c.moveTo(x + 14, y); c.lineTo(x + 32, y);
    c.moveTo(x, y - 32); c.lineTo(x, y - 14);
    c.moveTo(x, y + 14); c.lineTo(x, y + 32);
    c.stroke();
    c.fillStyle = 'rgba(247,234,208,.95)';
    c.beginPath(); c.ellipse(x - 6, y - 26, 7, 3.6, -0.6 - flap, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(x + 6, y - 26, 7, 3.6, 0.6 + flap, 0, Math.PI * 2); c.fill();
    c.restore();
  }
}

function frame(now) {
  const dt = Math.min(0.1, (now - lastTick) / 1000);
  lastTick = now;
  if (state.playing && !state.finished) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      finishLevel(false);
    }
    syncHud();
  }
  drawPanel(0, now);
  drawPanel(1, now);
  requestAnimationFrame(frame);
}

// ---- input -----------------------------------------------------------------

function canvasPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * SCENE_W,
    y: ((event.clientY - rect.top) / rect.height) * SCENE_H,
  };
}

canvases.forEach((canvas, panel) => {
  canvas.addEventListener('pointerdown', (event) => {
    const p = canvasPoint(event, canvas);
    state.cursor = { ...p, panel, visible: false };
    markAt(p.x, p.y, panel);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (!state.cursor.visible) return;
    const p = canvasPoint(event, canvas);
    state.cursor = { ...p, panel, visible: true };
  });
});

const KEYS = {
  ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1],
  a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1],
};

window.addEventListener('keydown', (event) => {
  const key = event.key;
  if (KEYS[key] || KEYS[key.toLowerCase()]) {
    const [dx, dy] = KEYS[key] || KEYS[key.toLowerCase()];
    const step = event.shiftKey ? 34 : 14;
    state.cursor.visible = true;
    state.cursor.x = Math.min(SCENE_W - 8, Math.max(8, state.cursor.x + dx * step));
    state.cursor.y = Math.min(SCENE_H - 8, Math.max(8, state.cursor.y + dy * step));
    event.preventDefault();
  } else if (key === 'Enter' || key === ' ') {
    if (state.finished) {
      $('overlay-next').click();
    } else {
      state.cursor.visible = true;
      markAt(state.cursor.x, state.cursor.y, state.cursor.panel);
    }
    event.preventDefault();
  } else if (key === 'Tab') {
    state.cursor.panel = state.cursor.panel === 0 ? 1 : 0;
    state.cursor.visible = true;
    event.preventDefault();
  } else if (key.toLowerCase() === 'h') useHint();
  else if (key.toLowerCase() === 'r') startLevel(state.level);
  else if (key.toLowerCase() === 'm') $('mute').click();
  else if (['1', '2', '3'].includes(key)) startLevel(Number(key) - 1);
});

document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => startLevel(Number(tab.dataset.level)));
});
$('hint').addEventListener('click', useHint);
$('restart').addEventListener('click', () => startLevel(state.level));
$('mute').addEventListener('click', () => {
  $('mute').textContent = toggleMute() ? 'Sound off' : 'Sound on';
});
$('overlay-next').addEventListener('click', () => {
  if (state.finished && state.found.size === level().diffs.length) {
    startLevel((state.level + 1) % LEVELS.length, state.level !== LEVELS.length - 1);
  } else startLevel(state.level);
});
$('overlay-replay').addEventListener('click', () => startLevel(state.level, false));

// Screenshot staging: ?level=2&found=3&hint=1 freezes a mid-hunt moment with
// real markers on real differences (the same state a player reaches).
const params = new URLSearchParams(location.search);
const startAt = Math.min(LEVELS.length - 1, Math.max(0, Number(params.get('level') || 1) - 1));
startLevel(startAt, false);
const preFound = Math.min(level().diffs.length - 1, Math.max(0, Number(params.get('found') || 0)));
for (let i = 0; i < preFound; i++) {
  const d = level().diffs[i];
  state.found.add(d.id);
  state.marks.push({ x: d.x, y: d.y, born: performance.now() - 1400 });
  state.score += 150 * (i + 1);
  state.streak = Math.min(5, i + 2);
}
if (preFound > 0) {
  state.timeLeft = Math.round(level().time * 0.62);
  setMessage(`${level().diffs[preFound - 1].label}. ${level().diffs.length - preFound} still hiding.`, 'good');
}
if (params.get('hint') === '1') {
  const next = level().diffs[preFound];
  if (next) {
    state.hintAt = { x: next.x, y: next.y, born: performance.now() - 500 };
    state.hintsLeft = Math.max(0, state.hintsLeft - 1);
  }
}
if (params.get('win') === '1') {
  for (const d of level().diffs) {
    if (!state.found.has(d.id)) {
      state.found.add(d.id);
      state.marks.push({ x: d.x, y: d.y, born: performance.now() - 1400 });
    }
  }
  state.score += 1050;
  setMessage('That was the last one — scene restored!', 'good');
  finishLevel(true);
}
syncHud();
requestAnimationFrame(frame);

// Exposed for local playtesting; harmless in the shipped game.
window.MOTHLIGHT = { state, LEVELS, markAt, startLevel, useHint };
