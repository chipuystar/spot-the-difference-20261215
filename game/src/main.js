// NEON TWIN — game state, input, HUD and the render loop.

import { LEVELS, totalDifferences } from './scenes.js';
import { W, H } from './paint.js';
import { burst, popup, markWrong, showHint, clearEffects, stepEffects, drawFoundRing, drawEffects } from './effects.js';
import { playFind, playWrong, playHint, playClick, playWin, playLose, playTick, setMuted, isMuted } from './audio.js';

const $ = (id) => document.getElementById(id);
const panels = [
  { side: 'left', wrap: document.querySelector('#panel-left .canvas-wrap'), scene: document.querySelector('#panel-left .scene'), fx: document.querySelector('#panel-left .fx') },
  { side: 'right', wrap: document.querySelector('#panel-right .canvas-wrap'), scene: document.querySelector('#panel-right .scene'), fx: document.querySelector('#panel-right .fx') },
];
for (const p of panels) {
  p.sceneCtx = p.scene.getContext('2d');
  p.fxCtx = p.fx.getContext('2d');
}

const state = {
  levelIndex: 0,
  found: new Set(),
  freshId: null,
  freshAt: 0,
  score: 0,
  levelScore: 0,
  combo: 1,
  lastFindAt: -99,
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  timeLeft: 180,
  playing: false,
  paused: false,
  over: false,
  zoom: false,
  mouse: null,
  cleared: new Set(JSON.parse(localStorage.getItem('neon-twin-cleared') || '[]')),
  best: Number(localStorage.getItem('neon-twin-best') || 0),
};

let toastTimer = 0;
let lastTickSecond = -1;

function level() {
  return LEVELS[state.levelIndex];
}

function altSet() {
  return new Set(level().diffs.map((d) => d.id));
}

function startLevel(index, keepScore = true) {
  state.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  const lv = level();
  state.found = new Set();
  state.freshId = null;
  state.levelScore = 0;
  if (!keepScore) state.score = 0;
  state.combo = 1;
  state.lastFindAt = -99;
  state.mistakes = 0;
  state.hintsLeft = lv.hints;
  state.hintsUsed = 0;
  state.timeLeft = lv.time;
  state.playing = true;
  state.paused = false;
  state.over = false;
  lastTickSecond = -1;
  clearEffects();
  $('overlay').classList.add('hidden');
  $('pause-btn').textContent = '⏸';
  buildPips();
  buildChips();
  setMessage(`Find <b>${lv.diffs.length} differences</b> between the twins. Click either picture!`);
  refreshHud();
}

function buildPips() {
  const pips = $('pips');
  pips.innerHTML = '';
  for (const d of level().diffs) {
    const pip = document.createElement('div');
    pip.className = 'pip' + (state.found.has(d.id) ? ' found' : '');
    pip.title = state.found.has(d.id) ? d.label : 'Still hiding…';
    pips.appendChild(pip);
  }
}

function buildChips() {
  const chips = $('level-chips');
  chips.innerHTML = '';
  LEVELS.forEach((lv, i) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip' + (i === state.levelIndex ? ' active' : '') + (state.cleared.has(lv.id) ? ' cleared' : '');
    chip.innerHTML = `<span class="n">${state.cleared.has(lv.id) ? '★' : ''} ${i + 1}</span><span class="d">${lv.diffs.length} DIFFS</span>`;
    chip.title = lv.name;
    chip.addEventListener('click', () => { playClick(); startLevel(i, false); });
    chips.appendChild(chip);
  });
}

function setMessage(html) {
  $('message').innerHTML = html;
}

function showToast(text, ms = 1600) {
  const toast = $('toast');
  toast.textContent = text;
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), ms);
}

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function refreshHud() {
  const lv = level();
  $('level-name').textContent = lv.name;
  $('level-sub').textContent = `Level ${state.levelIndex + 1} of ${LEVELS.length} · ${lv.tagline}`;
  $('found-count').textContent = state.found.size;
  $('found-total').textContent = lv.diffs.length;
  $('left-count').textContent = lv.diffs.length - state.found.size;
  $('score-value').textContent = state.score.toLocaleString('en-US');
  const combo = $('combo-line');
  combo.textContent = state.combo > 1 ? `COMBO ×${state.combo} 🔥` : 'COMBO ×1';
  combo.classList.toggle('hot', state.combo > 1);
  $('time-value').textContent = formatTime(state.timeLeft);
  $('time-value').classList.toggle('danger', state.timeLeft <= 20 && state.playing);
  const fill = $('time-fill');
  fill.style.width = `${Math.max(0, (state.timeLeft / lv.time) * 100)}%`;
  fill.classList.toggle('low', state.timeLeft <= 20);
  $('hint-count').textContent = `×${state.hintsLeft}`;
  $('hint-btn').disabled = state.hintsLeft <= 0 || !state.playing || state.paused;
  $('mistakes').textContent = `✕ ${state.mistakes}`;
  buildPips();
}

function findDifference(diff, x, y, now) {
  state.found.add(diff.id);
  state.freshId = diff.id;
  state.freshAt = now;
  const chained = now - state.lastFindAt <= 7;
  state.combo = chained ? Math.min(8, state.combo + 1) : 1;
  state.lastFindAt = now;
  const points = 250 * state.combo;
  state.score += points;
  state.levelScore += points;
  playFind(state.combo);
  burst(diff.x, diff.y, '#ffd166', 30);
  popup(diff.x, Math.max(34, diff.y - diff.r - 8), `+${points}`, '#ffd166');
  if (state.combo >= 3) showToast(`COMBO ×${state.combo}! ${diff.label} found!`);
  setMessage(`<b>${diff.label}</b> found! ${level().diffs.length - state.found.size} still hiding…`);
  refreshHud();
  if (state.found.size === level().diffs.length) winLevel();
}

function wrongClick(x, y, side) {
  state.mistakes += 1;
  state.combo = 1;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.score = Math.max(0, state.score - 100);
  playWrong();
  markWrong(x, y, side);
  popup(x, Math.max(30, y - 24), '−5s', '#fb7185');
  const panel = panels.find((p) => p.side === side);
  panel.wrap.classList.remove('shake');
  void panel.wrap.offsetWidth;
  panel.wrap.classList.add('shake');
  setMessage(`Not a difference — <b>−5 seconds</b>. Look again, twin hunter!`);
  refreshHud();
  if (state.timeLeft <= 0) loseLevel();
}

function handleClick(event, panel) {
  if (!state.playing || state.paused || state.over) return;
  const rect = panel.scene.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * W;
  const y = ((event.clientY - rect.top) / rect.height) * H;
  const now = performance.now() / 1000;
  let best = null;
  let bestDist = Infinity;
  for (const diff of level().diffs) {
    if (state.found.has(diff.id)) continue;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r + 10 && dist < bestDist) {
      best = diff;
      bestDist = dist;
    }
  }
  if (best) findDifference(best, x, y, now);
  else wrongClick(x, y, panel.side);
}

function useHint() {
  if (!state.playing || state.paused || state.over || state.hintsLeft <= 0) return;
  const remaining = level().diffs.filter((d) => !state.found.has(d.id));
  if (!remaining.length) return;
  const diff = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 150);
  playHint();
  showHint(diff.x, diff.y);
  showToast('💡 Something glitters over there…');
  setMessage(`Hint used (<b>−150</b>). Follow the cyan pulse!`);
  refreshHud();
}

function starsForWin() {
  let stars = 1;
  if (state.mistakes <= 3 && state.hintsUsed <= 1) stars = 2;
  if (state.mistakes === 0 && state.hintsUsed === 0 && state.timeLeft > level().time * 0.25) stars = 3;
  return stars;
}

function showOverlay({ kicker, title, stars, text, stats, mainLabel, onMain }) {
  $('overlay-kicker').textContent = kicker;
  $('overlay-title').textContent = title;
  $('overlay-stars').innerHTML = stars === null
    ? ''
    : '★'.repeat(stars) + `<span class="dim">${'★'.repeat(3 - stars)}</span>`;
  $('overlay-text').textContent = text;
  $('overlay-stats').innerHTML = stats
    .map(([v, k]) => `<div class="overlay-stat"><div class="v">${v}</div><div class="k">${k}</div></div>`)
    .join('');
  const main = $('overlay-main');
  main.textContent = mainLabel;
  main.onclick = () => { playClick(); onMain(); };
  $('overlay-replay').onclick = () => { playClick(); startLevel(state.levelIndex, false); };
  $('overlay').classList.remove('hidden');
}

function winLevel() {
  state.playing = false;
  state.over = true;
  const timeBonus = Math.ceil(state.timeLeft) * 10;
  state.score += timeBonus;
  state.levelScore += timeBonus;
  state.cleared.add(level().id);
  localStorage.setItem('neon-twin-cleared', JSON.stringify([...state.cleared]));
  if (state.score > state.best) {
    state.best = state.score;
    localStorage.setItem('neon-twin-best', String(state.best));
  }
  playWin();
  for (const diff of level().diffs) burst(diff.x, diff.y, '#ffd166', 16);
  buildChips();
  refreshHud();
  const isLast = state.levelIndex === LEVELS.length - 1;
  const allCleared = state.cleared.size === LEVELS.length;
  setTimeout(() => {
    showOverlay({
      kicker: isLast ? 'CAMPAIGN COMPLETE' : 'LEVEL CLEAR',
      title: isLast ? 'Twin Master!' : 'Sharp eyes!',
      stars: starsForWin(),
      text: isLast
        ? `All ${totalDifferences()} differences across four worlds — found. Best score ${state.best.toLocaleString('en-US')}.`
        : `${level().name} solved with ${formatTime(state.timeLeft)} to spare. ${allCleared ? '' : 'The next twin is trickier…'}`,
      stats: [
        [state.levelScore.toLocaleString('en-US'), 'LEVEL SCORE'],
        [`+${timeBonus}`, 'TIME BONUS'],
        [state.mistakes, 'WRONG CLICKS'],
        [state.score.toLocaleString('en-US'), 'TOTAL'],
      ],
      mainLabel: isLast ? 'PLAY AGAIN ↺' : 'NEXT LEVEL →',
      onMain: () => startLevel(isLast ? 0 : state.levelIndex + 1, !isLast),
    });
  }, 650);
}

function loseLevel() {
  if (state.over) return;
  state.playing = false;
  state.over = true;
  state.timeLeft = 0;
  playLose();
  refreshHud();
  const left = level().diffs.length - state.found.size;
  showOverlay({
    kicker: 'TIME UP',
    title: 'The twin escapes…',
    stars: null,
    text: `${left} difference${left === 1 ? '' : 's'} stayed hidden in ${level().name}. Hints and combos are your friends — try again!`,
    stats: [
      [`${state.found.size}/${level().diffs.length}`, 'FOUND'],
      [state.mistakes, 'WRONG CLICKS'],
      [state.score.toLocaleString('en-US'), 'SCORE'],
    ],
    mainLabel: 'TRY AGAIN ↺',
    onMain: () => startLevel(state.levelIndex, false),
  });
}

function togglePause() {
  if (!state.playing || state.over) return;
  state.paused = !state.paused;
  $('pause-btn').textContent = state.paused ? '▶' : '⏸';
  if (state.paused) {
    showOverlay({
      kicker: 'PAUSED',
      title: 'Take a breath',
      stars: null,
      text: `${level().diffs.length - state.found.size} differences still hide in ${level().name}, with ${formatTime(state.timeLeft)} on the clock.`,
      stats: [[`${state.found.size}/${level().diffs.length}`, 'FOUND'], [state.score.toLocaleString('en-US'), 'SCORE']],
      mainLabel: 'RESUME ▶',
      onMain: togglePause,
    });
  } else {
    $('overlay').classList.add('hidden');
  }
  refreshHud();
}

function toggleZoom() {
  state.zoom = !state.zoom;
  $('zoom-btn').classList.toggle('on', state.zoom);
  setMessage(state.zoom ? 'Magnifier <b>on</b> — hover a picture to inspect it up close.' : 'Magnifier off.');
}

for (const panel of panels) {
  panel.wrap.addEventListener('click', (event) => handleClick(event, panel));
  panel.wrap.addEventListener('mousemove', (event) => {
    const rect = panel.scene.getBoundingClientRect();
    state.mouse = {
      side: panel.side,
      x: ((event.clientX - rect.left) / rect.width) * W,
      y: ((event.clientY - rect.top) / rect.height) * H,
    };
  });
  panel.wrap.addEventListener('mouseleave', () => { state.mouse = null; });
}

$('hint-btn').addEventListener('click', useHint);
$('zoom-btn').addEventListener('click', () => { playClick(); toggleZoom(); });
$('pause-btn').addEventListener('click', () => { playClick(); togglePause(); });
$('sound-btn').addEventListener('click', () => {
  setMuted(!isMuted());
  $('sound-btn').textContent = isMuted() ? '🔇' : '🔊';
  if (!isMuted()) playClick();
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') useHint();
  else if (key === 'z') toggleZoom();
  else if (key === 'p' || key === ' ') { event.preventDefault(); togglePause(); }
  else if (key === 'r') startLevel(state.levelIndex, false);
  else if (key === 'm') $('sound-btn').click();
  else if (['1', '2', '3', '4'].includes(key)) startLevel(Number(key) - 1, false);
});

function drawMagnifier(panel) {
  if (!state.zoom || !state.mouse || state.mouse.side !== panel.side || state.paused) return;
  const ctx = panel.fxCtx;
  const { x, y } = state.mouse;
  const radius = 86;
  const zoom = 2.1;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(
    panel.scene,
    x - radius / zoom, y - radius / zoom, (radius * 2) / zoom, (radius * 2) / zoom,
    x - radius, y - radius, radius * 2, radius * 2,
  );
  ctx.restore();
  ctx.save();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 4;
  ctx.shadowColor = '#ffd166';
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.8)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x - 12, y); ctx.lineTo(x + 12, y);
  ctx.moveTo(x, y - 12); ctx.lineTo(x, y + 12);
  ctx.stroke();
  ctx.restore();
}

let lastFrame = performance.now();
function frame(nowMs) {
  const now = nowMs / 1000;
  const dt = Math.min(0.05, (nowMs - lastFrame) / 1000);
  lastFrame = nowMs;

  if (state.playing && !state.paused && !state.over) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole !== lastTickSecond) {
      lastTickSecond = whole;
      if (whole <= 10 && whole > 0) playTick();
      refreshHud();
    }
    if (state.timeLeft <= 0) loseLevel();
  }

  stepEffects(dt);
  const lv = level();
  const alt = altSet();
  for (const panel of panels) {
    lv.draw(panel.sceneCtx, now, panel.side === 'right' ? alt : new Set());
    const fx = panel.fxCtx;
    fx.clearRect(0, 0, W, H);
    if (state.paused) {
      fx.fillStyle = 'rgba(8,4,28,0.72)';
      fx.fillRect(0, 0, W, H);
    } else {
      for (const diff of lv.diffs) {
        if (state.found.has(diff.id)) {
          drawFoundRing(fx, diff.x, diff.y, Math.max(24, diff.r - 4), now, diff.id === state.freshId && now - state.freshAt < 1.2);
        }
      }
      drawEffects(fx, panel.side, now);
      drawMagnifier(panel);
    }
  }
  requestAnimationFrame(frame);
}

startLevel(0, false);
requestAnimationFrame(frame);
