// Level 2 — Midnight Lantern Market: stalls, signs and strings of light.

import { W, H, sky, disc, box, poly, strokeLine, lantern, sparkle, glowCircle, catSilhouette, signBoard, seededRandom, windowGrid } from './paint.js';

export const market = {
  id: 'market',
  name: 'MIDNIGHT LANTERN MARKET',
  tagline: 'Every stall hides a secret',
  time: 170,
  hints: 3,
  accent: '#ffd166',
  diffs: [
    { id: 'moon', x: 486, y: 54, r: 30, label: 'Moon bite' },
    { id: 'sign', x: 96, y: 128, r: 32, label: 'Neon sign' },
    { id: 'string-lantern', x: 280, y: 114, r: 28, label: 'String lantern' },
    { id: 'window', x: 402, y: 148, r: 26, label: 'Lit window' },
    { id: 'awning', x: 140, y: 238, r: 36, label: 'Awning stripe' },
    { id: 'balloon', x: 516, y: 196, r: 30, label: 'Balloon colour' },
    { id: 'cat-bell', x: 424, y: 334, r: 28, label: 'Cat bell' },
    { id: 'jar', x: 362, y: 316, r: 30, label: 'Pickle jar' },
    { id: 'flower', x: 66, y: 318, r: 28, label: 'Pot flower' },
  ],
  draw(ctx, t, alt) {
    sky(ctx, [[0, '#0d0a2e'], [0.55, '#241046'], [1, '#3d1454']]);
    const rnd = seededRandom(123);
    for (let i = 0; i < 60; i++) {
      ctx.globalAlpha = 0.3 + rnd() * 0.7;
      disc(ctx, rnd() * W, rnd() * 170, rnd() * 1.6 + 0.5, '#e0f2fe');
    }
    ctx.globalAlpha = 1;
    sparkle(ctx, 70, 52, 10, '#a5f3fc');
    sparkle(ctx, 300, 38, 8, '#ffd6e8');

    // Moon; the twin takes a bite out of it.
    glowCircle(ctx, 486, 54, 70, '#fef9c3', 0.45);
    disc(ctx, 486, 54, 30, '#fef3c7');
    disc(ctx, 476, 46, 6, '#fde68a');
    disc(ctx, 496, 66, 4.5, '#fde68a');
    if (alt.has('moon')) disc(ctx, 503, 42, 24, '#17103d');

    // Rooftop skyline behind the stalls.
    box(ctx, 0, 120, 120, 190, '#1b0f3d');
    box(ctx, 118, 88, 104, 222, '#22124a');
    box(ctx, 222, 132, 96, 178, '#190d38');
    box(ctx, 318, 96, 118, 214, '#201046');
    box(ctx, 436, 126, 124, 184, '#180c36');
    windowGrid(ctx, 16, 140, 4, 5, '#ffd166', 21);
    windowGrid(ctx, 134, 112, 3, 6, '#fda4af', 33);
    windowGrid(ctx, 238, 152, 3, 4, '#67e8f9', 55);
    windowGrid(ctx, 334, 120, 4, 5, '#fde68a', 77);
    windowGrid(ctx, 452, 148, 4, 4, '#a5b4fc', 91);
    if (alt.has('window')) box(ctx, 396, 140, 12, 16, '#241046', 2);
    else box(ctx, 396, 140, 12, 16, '#ff5d8f', 2);
    poly(ctx, [[118, 88], [170, 58], [222, 88]], '#2c1850');
    poly(ctx, [[318, 96], [377, 66], [436, 96]], '#2c1850');
    strokeLine(ctx, 377, 66, 377, 40, '#67e8f9', 3);
    disc(ctx, 377, 37, 4, '#ff5d8f');

    // Two sagging strings of lanterns.
    lanternString(ctx, t, -10, 74, 570, 58, 9, alt, false);
    lanternString(ctx, t + 1.5, -10, 150, 570, 132, 8, alt, true);

    signBoard(ctx, 58, 104, 76, 48, '#1b0f3d', alt.has('sign') ? '♥' : '★', alt.has('sign') ? '#ff5d8f' : '#ffd166');
    signBoard(ctx, 452, 212, 72, 42, '#1b0f3d', '麺', '#67e8f9');

    drawStall(ctx, 36, 238, '#ff5d8f', '#fff1f6', alt.has('awning'));
    drawStall(ctx, 300, 238, '#22d3ee', '#ecfeff', false);

    // Goods: fruit piles, jars, bottles on the counters.
    fruitPile(ctx, 92, 330, '#fb923c');
    fruitPile(ctx, 168, 330, '#f43f5e');
    fruitPile(ctx, 236, 330, '#a3e635');
    for (let i = 0; i < 4; i++) {
      const jx = 316 + i * 34;
      const isTarget = i === 1;
      const fill = isTarget && alt.has('jar') ? '#c084fc' : ['#fbbf24', '#4ade80', '#f472b6', '#38bdf8'][i];
      box(ctx, jx, 296, 24, 40, 'rgba(220,240,255,0.28)', 6);
      box(ctx, jx + 3, 308, 18, 25, fill, 4);
      box(ctx, jx + 2, 290, 20, 8, '#ffd166', 3);
      disc(ctx, jx + 12, 320, 4, 'rgba(255,255,255,0.75)');
    }
    for (let i = 0; i < 5; i++) {
      const bx = 452 + i * 20;
      box(ctx, bx, 302 - (i % 2) * 8, 12, 34 + (i % 2) * 8, ['#ff5d8f', '#22d3ee', '#ffd166', '#a3e635', '#c084fc'][i], 5);
      box(ctx, bx + 3, 292 - (i % 2) * 8, 6, 12, '#e0f2fe', 2);
    }

    // Balloons tied to the right stall.
    strokeLine(ctx, 516, 268, 516, 224, 'rgba(255,255,255,0.65)', 2);
    strokeLine(ctx, 516, 268, 492, 232, 'rgba(255,255,255,0.65)', 2);
    balloon(ctx, 492, 212, '#ffd166');
    balloon(ctx, 516, 196, alt.has('balloon') ? '#22d3ee' : '#ff5d8f');

    // Cat supervising from a crate; only its bell changes.
    box(ctx, 382, 342, 78, 50, '#7c3aed', 4);
    strokeLine(ctx, 382, 342, 460, 392, 'rgba(16,6,36,0.55)', 4);
    strokeLine(ctx, 460, 342, 382, 392, 'rgba(16,6,36,0.55)', 4);
    catSilhouette(ctx, 412, 324, 1.1, '#12082a', true);
    disc(ctx, 435, 313, 2.6, '#ffd166');
    disc(ctx, 424, 334, 6.5, alt.has('cat-bell') ? '#22d3ee' : '#ffd166');
    ringBell(ctx, 424, 334);

    // Potted flower at the left edge.
    poly(ctx, [[44, 356], [88, 356], [80, 392], [52, 392]], '#b45309');
    box(ctx, 42, 348, 48, 10, '#92400e', 3);
    strokeLine(ctx, 66, 350, 66, 324, '#22c55e', 4);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      disc(ctx, 66 + Math.cos(a) * 11, 318 + Math.sin(a) * 11, 8, alt.has('flower') ? '#67e8f9' : '#ff5d8f');
    }
    disc(ctx, 66, 318, 7, '#ffd166');

    // Ground and crowd silhouettes.
    box(ctx, 0, 392, W, 28, '#140a2e');
    for (let i = 0; i < 12; i++) {
      ctx.globalAlpha = 0.25;
      box(ctx, i * 48 + ((t * 14 + i * 30) % 18), 402, 26, 3, '#ff8fab', 2);
    }
    ctx.globalAlpha = 1;
    crowdHead(ctx, 128, 420, 30, '#0b0620');
    crowdHead(ctx, 208, 420, 24, '#0e0830');
    crowdHead(ctx, 392, 420, 28, '#0b0620');
    crowdHead(ctx, 478, 420, 22, '#0e0830');
  },
};

function lanternString(ctx, t, x1, y1, x2, y2, count, alt, isSecond) {
  ctx.strokeStyle = 'rgba(255,214,232,0.5)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 44, x2, y2);
  ctx.stroke();
  const colors = ['#ff5d8f', '#ffd166', '#22d3ee', '#a3e635', '#c084fc'];
  for (let i = 0; i < count; i++) {
    const u = (i + 0.5) / count;
    const x = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
    const y = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + 44) + u * u * y2;
    let color = colors[i % colors.length];
    if (!isSecond && i === 4) color = alt.has('string-lantern') ? '#22d3ee' : '#ffd166';
    strokeLine(ctx, x, y, x, y + 8, 'rgba(255,255,255,0.6)', 2);
    lantern(ctx, x, y + 22, 12, color, t + i);
  }
}

function drawStall(ctx, x, y, stripe, pale, altAwning) {
  box(ctx, x + 6, y + 42, 10, 118, '#3a1c5c');
  box(ctx, x + 224, y + 42, 10, 118, '#3a1c5c');
  box(ctx, x, y + 96, 240, 14, '#6d3b8a', 4);
  box(ctx, x + 4, y + 110, 232, 52, '#2c1850');
  // Scalloped awning; the twin swaps one stripe's colour.
  for (let i = 0; i < 8; i++) {
    let color = i % 2 === 0 ? stripe : pale;
    if (altAwning && i === 3) color = '#22d3ee';
    poly(ctx, [[x - 8 + i * 32, y + 26], [x + 24 + i * 32, y + 26], [x + 16 + i * 32, y - 18], [x + i * 32, y - 18]], color);
    disc(ctx, x + 8 + i * 32, y + 28, 15, color);
  }
  box(ctx, x - 8, y + 20, 256, 7, '#170b2e');
  glowCircle(ctx, x + 120, y + 70, 110, stripe, 0.18);
}

function fruitPile(ctx, x, y, color) {
  const spots = [[-24, 0], [0, 0], [24, 0], [-12, -16], [12, -16], [0, -30]];
  for (const [dx, dy] of spots) {
    disc(ctx, x + dx, y + dy, 14, color);
    disc(ctx, x + dx - 4, y + dy - 5, 4, 'rgba(255,255,255,0.55)');
  }
  poly(ctx, [[x - 44, y + 12], [x + 44, y + 12], [x + 34, y + 30], [x - 34, y + 30]], '#8a4b2a');
}

function balloon(ctx, x, y, color) {
  glowCircle(ctx, x, y, 42, color, 0.3);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, 20, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x - 7, y - 9, 6, 10, -0.5, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fill();
  poly(ctx, [[x - 5, y + 26], [x + 5, y + 26], [x, y + 34]], color);
}

function ringBell(ctx, x, y) {
  ctx.strokeStyle = 'rgba(20,10,40,0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, 6, 0, Math.PI * 2);
  ctx.stroke();
}

function crowdHead(ctx, x, y, r, color) {
  disc(ctx, x, y - r * 0.7, r * 0.62, color);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y + r * 0.4, r, r * 0.75, 0, Math.PI, Math.PI * 2);
  ctx.fill();
}
