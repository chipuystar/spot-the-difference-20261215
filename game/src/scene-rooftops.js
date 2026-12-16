// Level 4 — Rainy Clockwork Rooftops: the hardest hunt, in the rain.

import { W, H, sky, disc, ring, box, poly, strokeLine, cloud, sparkle, glowCircle, catSilhouette, signBoard, seededRandom, windowGrid } from './paint.js';

export const rooftops = {
  id: 'rooftops',
  name: 'CLOCKWORK ROOFTOPS',
  tagline: 'Eleven secrets in the downpour',
  time: 150,
  hints: 3,
  accent: '#38bdf8',
  diffs: [
    { id: 'clock', x: 280, y: 108, r: 34, label: 'Clock hands' },
    { id: 'antenna-light', x: 466, y: 72, r: 26, label: 'Antenna light' },
    { id: 'smoke', x: 98, y: 138, r: 30, label: 'Chimney smoke' },
    { id: 'pigeon', x: 362, y: 156, r: 28, label: 'Missing pigeon' },
    { id: 'laundry', x: 196, y: 196, r: 30, label: 'Laundry shirt' },
    { id: 'curtain', x: 148, y: 252, r: 28, label: 'Window curtain' },
    { id: 'roof-cat', x: 492, y: 232, r: 30, label: 'Roof cat collar' },
    { id: 'sign-arrow', x: 70, y: 300, r: 30, label: 'Sign arrow' },
    { id: 'tram-window', x: 196, y: 352, r: 30, label: 'Tram window' },
    { id: 'umbrella', x: 402, y: 330, r: 34, label: 'Umbrella colour' },
    { id: 'puddle-star', x: 322, y: 398, r: 28, label: 'Puddle star' },
  ],
  draw(ctx, t, alt) {
    sky(ctx, [[0, '#101736'], [0.5, '#2b2a5e'], [0.82, '#6d3b7a'], [1, '#1c1440']]);
    glowCircle(ctx, 84, 62, 66, '#e0f2fe', 0.35);
    disc(ctx, 84, 62, 26, '#e2e8f0');
    disc(ctx, 96, 54, 22, '#232052');
    cloud(ctx, 210, 52, 1.1, 'rgba(71,60,120,0.9)');
    cloud(ctx, 430, 44, 1.25, 'rgba(59,48,105,0.92)');
    cloud(ctx, 330, 88, 0.8, 'rgba(88,70,140,0.8)');

    // Far skyline.
    const far = seededRandom(31);
    for (let i = 0; i < 9; i++) {
      const bw = 52 + far() * 40;
      const bh = 90 + far() * 90;
      box(ctx, i * 64 - 8, 286 - bh, bw, bh, '#1e1b4b');
    }
    windowGrid(ctx, 18, 196, 3, 3, '#fde68a', 17);
    windowGrid(ctx, 452, 188, 3, 3, '#fda4af', 23);

    drawClockTower(ctx, t, alt);

    // Antenna with a blinking beacon; the twin blinks cyan.
    strokeLine(ctx, 466, 196, 466, 78, '#0f0c2e', 5);
    strokeLine(ctx, 438, 104, 494, 104, '#0f0c2e', 4);
    strokeLine(ctx, 446, 132, 486, 132, '#0f0c2e', 4);
    strokeLine(ctx, 466, 196, 438, 228, '#0f0c2e', 3.4);
    strokeLine(ctx, 466, 196, 494, 228, '#0f0c2e', 3.4);
    const beacon = alt.has('antenna-light') ? '#22d3ee' : '#ff5d8f';
    glowCircle(ctx, 466, 72, 34, beacon, 0.65);
    disc(ctx, 466, 72, 7, beacon);

    // Left roof block with chimney.
    poly(ctx, [[0, 238], [92, 196], [196, 238], [196, 420], [0, 420]], '#241547');
    poly(ctx, [[-6, 242], [92, 194], [202, 242], [188, 256], [92, 212], [8, 256]], '#3b1d63');
    box(ctx, 82, 150, 30, 56, '#4c1d5e');
    box(ctx, 76, 142, 42, 12, '#2c1850', 3);
    if (!alt.has('smoke')) {
      for (let i = 0; i < 4; i++) {
        const sy = 128 - i * 17 - ((t * 12) % 17);
        ctx.globalAlpha = 0.5 - i * 0.1;
        disc(ctx, 98 + Math.sin(t + i) * 6 + i * 7, sy, 10 + i * 4, '#cbd5e1');
      }
      ctx.globalAlpha = 1;
    }
    windowGrid(ctx, 24, 272, 3, 3, '#ffd166', 41);
    // Curtained window: the twin closes it.
    box(ctx, 132, 236, 34, 42, '#0f0c2e', 3);
    box(ctx, 136, 240, 26, 34, '#fde68a', 2);
    if (alt.has('curtain')) {
      box(ctx, 136, 240, 26, 34, '#ff5d8f', 2);
      for (let i = 0; i < 4; i++) strokeLine(ctx, 141 + i * 6, 240, 141 + i * 6, 274, 'rgba(120,20,60,0.55)', 2.4);
    } else {
      poly(ctx, [[136, 240], [149, 240], [140, 274], [136, 274]], '#ff5d8f');
      poly(ctx, [[162, 240], [149, 240], [158, 274], [162, 274]], '#ff5d8f');
    }
    strokeLine(ctx, 149, 240, 149, 274, '#0f0c2e', 3);

    // Right roof block.
    poly(ctx, [[368, 252], [464, 210], [560, 252], [560, 420], [368, 420]], '#20123f');
    poly(ctx, [[362, 256], [464, 204], [566, 256], [552, 270], [464, 222], [376, 270]], '#46206e');
    windowGrid(ctx, 396, 288, 3, 3, '#67e8f9', 53);
    windowGrid(ctx, 486, 288, 2, 3, '#ffd166', 59);
    catSilhouette(ctx, 484, 222, 1, '#4c3485', true);
    disc(ctx, 502, 210, 2.4, '#ffd166');
    disc(ctx, 492, 232, 6, alt.has('roof-cat') ? '#22d3ee' : '#ff5d8f');

    // Laundry line between the roofs.
    ctx.strokeStyle = 'rgba(226,232,240,0.75)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(150, 188);
    ctx.quadraticCurveTo(280, 222, 410, 196);
    ctx.stroke();
    laundryItem(ctx, 196, 200, alt.has('laundry') ? '#a3e635' : '#ff8fab', true);
    laundryItem(ctx, 252, 210, '#67e8f9', false);
    laundryItem(ctx, 306, 208, '#ffd166', true);
    laundryItem(ctx, 356, 200, '#c084fc', false);

    // Pigeons on the wire; one flies away in the twin.
    pigeon(ctx, 322, 196, '#94a3b8');
    if (!alt.has('pigeon')) pigeon(ctx, 362, 158, '#cbd5e1');
    pigeon(ctx, 238, 182, '#a5b4fc');

    signBoard(ctx, 34, 282, 72, 40, '#140a2e', alt.has('sign-arrow') ? '←' : '→', '#ffd166');

    // Street, tram and puddles.
    box(ctx, 0, 376, W, 44, '#120a2c');
    box(ctx, 0, 376, W, 4, '#38bdf8');
    drawTram(ctx, t, alt);
    for (const [px, pw, color] of [[92, 74, '#ff8fab'], [322, 92, '#ffd166'], [472, 80, '#67e8f9']]) {
      ctx.fillStyle = 'rgba(56,80,160,0.75)';
      ctx.beginPath();
      ctx.ellipse(px, 402, pw / 2, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.55;
      box(ctx, px - pw / 3, 400, pw / 1.6, 3, color, 2);
      ctx.globalAlpha = 1;
    }
    if (!alt.has('puddle-star')) sparkle(ctx, 322, 398, 10, '#fef08a');

    umbrellaPerson(ctx, 402, 352, alt.has('umbrella') ? '#ffd166' : '#ff5d8f');
    umbrellaPerson(ctx, 508, 362, '#22d3ee');

    // Rain, identical on both panels.
    const rain = seededRandom(88);
    ctx.strokeStyle = 'rgba(165,243,252,0.4)';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i < 90; i++) {
      const rx = rain() * (W + 60) - 30;
      const ry = (rain() * H + t * 260) % H;
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 5, ry + 15);
    }
    ctx.stroke();
  },
};

function drawClockTower(ctx, t, alt) {
  box(ctx, 240, 150, 80, 232, '#2c1850');
  box(ctx, 232, 138, 96, 16, '#46206e', 4);
  poly(ctx, [[232, 138], [328, 138], [280, 78]], '#1b0f3d');
  strokeLine(ctx, 280, 78, 280, 58, '#ffd166', 4);
  disc(ctx, 280, 54, 6, '#ffd166');
  glowCircle(ctx, 280, 108, 62, '#fde68a', 0.35);
  disc(ctx, 280, 108, 36, '#fef3c7');
  ring(ctx, 280, 108, 36, '#0f0c2e', 5);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    disc(ctx, 280 + Math.cos(a) * 29, 108 + Math.sin(a) * 29, i % 3 === 0 ? 3.4 : 2, '#7c2d12');
  }
  const hourAngle = alt.has('clock') ? -0.5 : -2.2;
  strokeLine(ctx, 280, 108, 280 + Math.cos(hourAngle) * 19, 108 + Math.sin(hourAngle) * 19, '#1e1b4b', 6);
  strokeLine(ctx, 280, 108, 280 + Math.cos(-1.1) * 27, 108 + Math.sin(-1.1) * 27, '#e11d48', 4);
  disc(ctx, 280, 108, 5, '#1e1b4b');
  box(ctx, 264, 196, 32, 48, '#140a2e', 14);
  box(ctx, 269, 202, 22, 36, '#ffd166', 10);
  windowGrid(ctx, 254, 262, 2, 3, '#fda4af', 67);
  box(ctx, 258, 342, 44, 40, '#140a2e', 18);
}

function laundryItem(ctx, x, y, color, isShirt) {
  if (isShirt) {
    poly(ctx, [[x - 14, y], [x + 14, y], [x + 22, y + 16], [x + 12, y + 20], [x + 12, y + 38], [x - 12, y + 38], [x - 12, y + 20], [x - 22, y + 16]], color);
  } else {
    box(ctx, x - 16, y, 32, 34, color, 3);
    box(ctx, x - 16, y + 12, 32, 6, 'rgba(255,255,255,0.65)');
  }
  disc(ctx, x - 10, y - 2, 3.4, '#ffd166');
  disc(ctx, x + 10, y - 2, 3.4, '#ffd166');
}

function pigeon(ctx, x, y, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, 14, 9, -0.25, 0, Math.PI * 2);
  ctx.fill();
  disc(ctx, x + 13, y - 8, 6.5, color);
  poly(ctx, [[x + 19, y - 8], [x + 27, y - 6], [x + 19, y - 4]], '#fb923c');
  poly(ctx, [[x - 12, y - 2], [x - 26, y - 10], [x - 22, y + 4]], '#64748b');
  disc(ctx, x + 15, y - 9, 1.8, '#0f172a');
  strokeLine(ctx, x - 2, y + 8, x - 2, y + 14, '#fb923c', 2.4);
  strokeLine(ctx, x + 5, y + 8, x + 5, y + 14, '#fb923c', 2.4);
}

function drawTram(ctx, t, alt) {
  const x = 108 + Math.sin(t * 0.35) * 8;
  glowCircle(ctx, x + 92, 352, 96, '#ff8fab', 0.2);
  box(ctx, x, 318, 184, 58, '#7c2d6e', 14);
  box(ctx, x, 318, 184, 18, '#ff5d8f', 9);
  for (let i = 0; i < 5; i++) {
    const wx = x + 14 + i * 35;
    const isTarget = i === 2;
    const lit = isTarget && alt.has('tram-window') ? '#1e1b4b' : '#fde68a';
    box(ctx, wx, 342, 26, 22, lit, 5);
    if (!(isTarget && alt.has('tram-window'))) disc(ctx, wx + 13, 356, 6, 'rgba(124,45,18,0.75)');
  }
  disc(ctx, x + 34, 382, 13, '#0f0c2e');
  disc(ctx, x + 150, 382, 13, '#0f0c2e');
  ring(ctx, x + 34, 382, 6, '#94a3b8', 3);
  ring(ctx, x + 150, 382, 6, '#94a3b8', 3);
  strokeLine(ctx, x + 70, 318, x + 92, 296, '#0f0c2e', 4);
  strokeLine(ctx, x + 114, 318, x + 92, 296, '#0f0c2e', 4);
  strokeLine(ctx, 0, 294, W, 294, 'rgba(226,232,240,0.35)', 2);
  disc(ctx, x + 8, 352, 6, '#fef08a');
  glowCircle(ctx, x + 2, 352, 30, '#fef08a', 0.5);
}

function umbrellaPerson(ctx, x, y, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y - 22, 42, 24, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  for (let i = -2; i <= 2; i++) disc(ctx, x + i * 19, y - 22, 10, color);
  ctx.strokeStyle = 'rgba(15,10,40,0.5)';
  ctx.lineWidth = 2.4;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(x, y - 46);
    ctx.lineTo(x + i * 20, y - 22);
    ctx.stroke();
  }
  strokeLine(ctx, x, y - 46, x, y + 16, '#e2e8f0', 3.4);
  disc(ctx, x, y + 2, 10, '#fbbf24');
  poly(ctx, [[x - 13, y + 12], [x + 13, y + 12], [x + 17, y + 48], [x - 17, y + 48]], '#1e3a5f');
  strokeLine(ctx, x - 7, y + 48, x - 10, y + 66, '#0f0c2e', 6);
  strokeLine(ctx, x + 7, y + 48, x + 12, y + 66, '#0f0c2e', 6);
}
