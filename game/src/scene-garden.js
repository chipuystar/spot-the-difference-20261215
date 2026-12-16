// Level 3 — Orbital Garden: a glass dome greenhouse among the stars.

import { W, H, sky, disc, ring, box, poly, strokeLine, cloud, lantern, sparkle, glowCircle, star, seededRandom } from './paint.js';

export const garden = {
  id: 'garden',
  name: 'ORBITAL GARDEN',
  tagline: 'A greenhouse drifting past Saturn',
  time: 160,
  hints: 3,
  accent: '#4ade80',
  diffs: [
    { id: 'planet-ring', x: 468, y: 72, r: 38, label: 'Planet ring' },
    { id: 'rocket-window', x: 82, y: 122, r: 28, label: 'Rocket window' },
    { id: 'hanging-lamp', x: 214, y: 104, r: 28, label: 'Hanging lamp' },
    { id: 'butterfly', x: 398, y: 176, r: 28, label: 'Butterfly' },
    { id: 'tree-fruit', x: 158, y: 196, r: 30, label: 'Tree fruit' },
    { id: 'robot-eye', x: 292, y: 278, r: 30, label: 'Robot eye' },
    { id: 'sunflower', x: 78, y: 318, r: 32, label: 'Sunflower' },
    { id: 'mushroom', x: 188, y: 360, r: 30, label: 'Mushroom spots' },
    { id: 'snail', x: 352, y: 374, r: 30, label: 'Snail shell' },
    { id: 'watering-can', x: 478, y: 338, r: 34, label: 'Watering can' },
  ],
  draw(ctx, t, alt) {
    sky(ctx, [[0, '#070b2e'], [0.55, '#172554'], [1, '#134e4a']]);
    const rnd = seededRandom(202);
    for (let i = 0; i < 90; i++) {
      ctx.globalAlpha = 0.25 + rnd() * 0.75;
      disc(ctx, rnd() * W, rnd() * 250, rnd() * 1.7 + 0.5, '#e0f2fe');
    }
    ctx.globalAlpha = 1;
    sparkle(ctx, 44, 44, 10, '#a5f3fc');
    sparkle(ctx, 330, 40, 8, '#ffd6e8');
    cloud(ctx, 250, 64, 0.7, 'rgba(147,197,253,0.35)');
    cloud(ctx, 520, 150, 0.6, 'rgba(196,181,253,0.35)');

    // Ringed planet; the twin's ring tilts the other way.
    glowCircle(ctx, 468, 72, 86, '#c084fc', 0.4);
    disc(ctx, 468, 72, 36, '#c084fc');
    disc(ctx, 456, 60, 10, '#e9d5ff');
    disc(ctx, 482, 86, 7, '#a855f7');
    ctx.save();
    ctx.translate(468, 72);
    ctx.rotate(alt.has('planet-ring') ? 0.32 : -0.32);
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.ellipse(0, 0, 62, 17, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#ff8fab';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(0, 0, 72, 21, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    disc(ctx, 468, 72, 20, '#d8b4fe');

    drawRocket(ctx, t, alt);

    // Glass dome.
    ctx.save();
    ctx.beginPath();
    ctx.arc(280, 404, 268, Math.PI, Math.PI * 2);
    ctx.closePath();
    const glass = ctx.createLinearGradient(0, 120, 0, 420);
    glass.addColorStop(0, 'rgba(103,232,249,0.20)');
    glass.addColorStop(1, 'rgba(74,222,128,0.10)');
    ctx.fillStyle = glass;
    ctx.fill();
    ctx.clip();
    ctx.strokeStyle = 'rgba(165,243,252,0.4)';
    ctx.lineWidth = 2.5;
    for (const r of [268, 205, 140]) {
      ctx.beginPath();
      ctx.arc(280, 404, r, Math.PI, Math.PI * 2);
      ctx.stroke();
    }
    for (let i = 0; i <= 6; i++) {
      const a = Math.PI + (i / 6) * Math.PI;
      strokeLine(ctx, 280, 404, 280 + Math.cos(a) * 268, 404 + Math.sin(a) * 268, 'rgba(165,243,252,0.3)', 2.5);
    }
    ctx.restore();
    disc(ctx, 280, 136, 10, '#ffd166');
    ring(ctx, 280, 136, 16, '#67e8f9', 3);

    // Hanging lamps from the dome ribs.
    for (const [lx, ly, color] of [[140, 176, '#ff8fab'], [214, 104, null], [352, 112, '#67e8f9'], [428, 182, '#ffd166']]) {
      strokeLine(ctx, lx, ly - 46, lx, ly - 14, 'rgba(224,242,254,0.6)', 2);
      const c = color ?? (alt.has('hanging-lamp') ? '#ff5d8f' : '#a3e635');
      lantern(ctx, lx, ly, 13, c, t + lx);
    }

    // Ground hill and stone path.
    ctx.fillStyle = '#14532d';
    ctx.beginPath();
    ctx.ellipse(280, 452, 340, 108, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#166534';
    ctx.beginPath();
    ctx.ellipse(180, 446, 240, 88, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 ? '#94a3b8' : '#cbd5e1';
      ctx.beginPath();
      ctx.ellipse(268 + (i % 2 ? 22 : -14), 398 - i * 13, 30 - i * 2.4, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    const grass = seededRandom(64);
    for (let i = 0; i < 80; i++) {
      const x = grass() * W;
      const y = 348 + grass() * 66;
      strokeLine(ctx, x, y, x + 3, y - 9 - grass() * 7, grass() > 0.5 ? '#4ade80' : '#22c55e', 2.4);
    }
    for (let i = 0; i < 26; i++) {
      const x = 24 + grass() * 512;
      const y = 356 + grass() * 54;
      disc(ctx, x, y, 3.4, ['#ff8fab', '#ffd166', '#a5f3fc', '#c084fc'][i % 4]);
    }

    drawTree(ctx, t, alt);
    drawRobot(ctx, t, alt);
    sunflower(ctx, 78, 318, alt.has('sunflower') ? '#c084fc' : '#ffd166');
    sunflower(ctx, 516, 300, '#fb923c');
    plantCluster(ctx, 430, 356, '#22c55e', '#ff5d8f');
    plantCluster(ctx, 120, 384, '#16a34a', '#67e8f9');

    // Mushrooms with spotted caps.
    mushroom(ctx, 188, 368, 1, alt.has('mushroom'));
    mushroom(ctx, 226, 382, 0.65, false);
    mushroom(ctx, 492, 384, 0.8, false);

    if (!alt.has('butterfly')) butterfly(ctx, 398, 176 + Math.sin(t * 2.4) * 6, '#ff8fab', t);
    butterfly(ctx, 118, 150 + Math.cos(t * 2) * 5, '#67e8f9', t + 2);

    // Snail on the path.
    ctx.fillStyle = '#a3e635';
    ctx.beginPath();
    ctx.ellipse(366, 384, 30, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    disc(ctx, 394, 374, 9, '#a3e635');
    strokeLine(ctx, 396, 368, 404, 354, '#a3e635', 3.4);
    strokeLine(ctx, 390, 368, 386, 354, '#a3e635', 3.4);
    disc(ctx, 405, 352, 4, '#ffd166');
    disc(ctx, 385, 352, 4, '#ffd166');
    disc(ctx, 352, 368, 21, alt.has('snail') ? '#22d3ee' : '#fb923c');
    ring(ctx, 352, 368, 14, '#7c2d12', 3);
    ring(ctx, 352, 368, 7, '#7c2d12', 2.6);
    disc(ctx, 352, 368, 3, '#7c2d12');

    // Watering can.
    const can = alt.has('watering-can') ? '#ff5d8f' : '#22d3ee';
    glowCircle(ctx, 478, 340, 52, can, 0.25);
    box(ctx, 452, 322, 52, 40, can, 9);
    poly(ctx, [[452, 330], [424, 306], [434, 298], [458, 318]], can);
    disc(ctx, 428, 302, 9, '#e0f2fe');
    ctx.strokeStyle = can;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(512, 340, 17, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    box(ctx, 468, 310, 22, 14, '#e0f2fe', 5);
    for (let i = 0; i < 5; i++) {
      disc(ctx, 416 - i * 5, 318 + i * 9 + Math.sin(t * 6 + i) * 2, 2.6, '#a5f3fc');
    }
  },
};

function drawRocket(ctx, t, alt) {
  const bob = Math.sin(t * 1.1) * 4;
  ctx.save();
  ctx.translate(76, 134 + bob);
  ctx.rotate(0.5);
  poly(ctx, [[-16, 34], [-40, 66], [-12, 62]], '#ff5d8f');
  poly(ctx, [[16, 34], [40, 66], [12, 62]], '#ff5d8f');
  ctx.fillStyle = '#f1f5f9';
  ctx.beginPath();
  ctx.ellipse(0, 0, 24, 58, 0, 0, Math.PI * 2);
  ctx.fill();
  poly(ctx, [[-24, -34], [24, -34], [0, -72]], '#ff5d8f');
  box(ctx, -24, 38, 48, 12, '#22d3ee');
  const win = alt.has('rocket-window') ? '#ffd166' : '#38bdf8';
  disc(ctx, 0, -12, 13, win);
  ring(ctx, 0, -12, 13, '#334155', 4);
  disc(ctx, -4, -16, 4, 'rgba(255,255,255,0.85)');
  disc(ctx, 0, 18, 7, '#ffd166');
  ring(ctx, 0, 18, 7, '#334155', 3);
  const flame = 22 + Math.sin(t * 14) * 7;
  poly(ctx, [[-11, 62], [11, 62], [0, 62 + flame]], '#fb923c');
  poly(ctx, [[-6, 62], [6, 62], [0, 62 + flame * 0.62]], '#fde68a');
  ctx.restore();
}

function drawTree(ctx, t, alt) {
  strokeLine(ctx, 158, 356, 150, 252, '#5b3a29', 17);
  strokeLine(ctx, 152, 286, 104, 238, '#5b3a29', 10);
  strokeLine(ctx, 152, 272, 208, 226, '#5b3a29', 10);
  const blobs = [[158, 196, 58], [104, 228, 40], [212, 224, 42], [158, 152, 42], [116, 176, 36], [202, 172, 36]];
  for (const [x, y, r] of blobs) disc(ctx, x, y, r, '#15803d');
  for (const [x, y, r] of blobs) disc(ctx, x - r * 0.25, y - r * 0.3, r * 0.55, '#22c55e');
  const fruits = [[128, 178], [186, 164], [158, 196], [104, 224], [214, 216], [142, 232], [196, 240]];
  fruits.forEach(([x, y], i) => {
    const isTarget = i === 2;
    disc(ctx, x, y, 9, isTarget && alt.has('tree-fruit') ? '#22d3ee' : '#ff5d8f');
    disc(ctx, x - 3, y - 3, 3, 'rgba(255,255,255,0.7)');
  });
  star(ctx, 158, 118, 13, '#ffd166');
  glowCircle(ctx, 158, 118, 34, '#ffd166', 0.4);
}

function drawRobot(ctx, t, alt) {
  const bob = Math.sin(t * 2) * 2.5;
  glowCircle(ctx, 292, 306, 74, '#67e8f9', 0.22);
  box(ctx, 262, 300 + bob, 60, 54, '#e2e8f0', 14);
  box(ctx, 274, 316 + bob, 36, 24, '#0f172a', 7);
  star(ctx, 292, 328 + bob, 9, '#4ade80');
  box(ctx, 256, 252 + bob, 72, 54, '#f1f5f9', 16);
  box(ctx, 266, 262 + bob, 52, 34, '#0f172a', 11);
  const eye = alt.has('robot-eye') ? '#ff5d8f' : '#67e8f9';
  disc(ctx, 282, 278 + bob, 7, eye);
  disc(ctx, 304, 278 + bob, 7, '#67e8f9');
  ctx.strokeStyle = '#a5f3fc';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(293, 284 + bob, 9, 0.25, Math.PI - 0.25);
  ctx.stroke();
  disc(ctx, 272, 290 + bob, 5, 'rgba(255,143,171,0.8)');
  disc(ctx, 314, 290 + bob, 5, 'rgba(255,143,171,0.8)');
  strokeLine(ctx, 292, 252 + bob, 292, 232 + bob, '#94a3b8', 4);
  disc(ctx, 292, 228 + bob, 7, '#ffd166');
  box(ctx, 246, 258 + bob, 10, 24, '#ffd166', 5);
  box(ctx, 328, 258 + bob, 10, 24, '#ffd166', 5);
  strokeLine(ctx, 264, 318 + bob, 232, 344 + bob, '#cbd5e1', 11);
  strokeLine(ctx, 320, 318 + bob, 350, 292 + bob, '#cbd5e1', 11);
  disc(ctx, 230, 346 + bob, 9, '#ffd166');
  disc(ctx, 352, 290 + bob, 9, '#ffd166');
  box(ctx, 272, 354, 15, 22, '#94a3b8', 6);
  box(ctx, 298, 354, 15, 22, '#94a3b8', 6);
  box(ctx, 264, 374, 28, 10, '#ff5d8f', 5);
  box(ctx, 294, 374, 28, 10, '#ff5d8f', 5);
}

function sunflower(ctx, x, y, petal) {
  strokeLine(ctx, x, y + 64, x, y + 16, '#16a34a', 6);
  ctx.fillStyle = '#22c55e';
  ctx.beginPath();
  ctx.ellipse(x - 16, y + 42, 17, 8, -0.6, 0, Math.PI * 2);
  ctx.ellipse(x + 16, y + 52, 17, 8, 0.6, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.fillStyle = petal;
    ctx.beginPath();
    ctx.ellipse(x + Math.cos(a) * 20, y + Math.sin(a) * 20, 13, 7, a, 0, Math.PI * 2);
    ctx.fill();
  }
  disc(ctx, x, y, 16, '#92400e');
  const rnd = seededRandom(x);
  for (let i = 0; i < 14; i++) disc(ctx, x - 10 + rnd() * 20, y - 10 + rnd() * 20, 2, '#451a03');
}

function plantCluster(ctx, x, y, leaf, flower) {
  for (let i = -2; i <= 2; i++) {
    ctx.fillStyle = leaf;
    ctx.beginPath();
    ctx.ellipse(x + i * 15, y - Math.abs(i) * -4 - 14, 10, 24, i * 0.35, 0, Math.PI * 2);
    ctx.fill();
  }
  disc(ctx, x - 18, y - 34, 7, flower);
  disc(ctx, x + 14, y - 42, 7, '#ffd166');
  disc(ctx, x + 30, y - 26, 6, flower);
}

function mushroom(ctx, x, y, s, altSpots) {
  box(ctx, x - 9 * s, y, 18 * s, 30 * s, '#fef3c7', 7 * s);
  ctx.fillStyle = '#e11d48';
  ctx.beginPath();
  ctx.ellipse(x, y + 2 * s, 30 * s, 20 * s, 0, Math.PI, Math.PI * 2);
  ctx.fill();
  const spots = altSpots ? [[-14, -8], [12, -12]] : [[-16, -6], [0, -14], [16, -6], [-6, -2], [9, -1]];
  for (const [dx, dy] of spots) disc(ctx, x + dx * s, y + dy * s, 4.6 * s, '#fff1f2');
}

function butterfly(ctx, x, y, color, t) {
  const flap = 0.55 + Math.abs(Math.sin(t * 9)) * 0.45;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flap, 1);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(-13, -7, 15, 9, -0.6, 0, Math.PI * 2);
  ctx.ellipse(13, -7, 15, 9, 0.6, 0, Math.PI * 2);
  ctx.ellipse(-11, 8, 11, 7, 0.6, 0, Math.PI * 2);
  ctx.ellipse(11, 8, 11, 7, -0.6, 0, Math.PI * 2);
  ctx.fill();
  disc(ctx, -13, -7, 4, '#fff7ed');
  disc(ctx, 13, -7, 4, '#fff7ed');
  ctx.restore();
  ctx.fillStyle = '#1e1b4b';
  ctx.beginPath();
  ctx.ellipse(x, y, 4, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  strokeLine(ctx, x, y - 12, x - 8, y - 22, '#1e1b4b', 2.4);
  strokeLine(ctx, x, y - 12, x + 8, y - 22, '#1e1b4b', 2.4);
}
