// Level 1 — Neon Harbor Dusk: lighthouse, sailboats and a lantern pier.

import { W, H, sky, disc, ring, box, poly, strokeLine, cloud, bird, lantern, sparkle, glowCircle, catSilhouette, seededRandom } from './paint.js';

export const harbor = {
  id: 'harbor',
  name: 'NEON HARBOR DUSK',
  tagline: 'Sunset over the lantern pier',
  time: 180,
  hints: 3,
  accent: '#ff5d8f',
  diffs: [
    { id: 'sun-band', x: 408, y: 128, r: 36, label: 'Sun band' },
    { id: 'bird', x: 128, y: 72, r: 26, label: 'Missing bird' },
    { id: 'lamp-room', x: 92, y: 150, r: 28, label: 'Lamp room glow' },
    { id: 'sail-stripe', x: 286, y: 252, r: 34, label: 'Sail stripe' },
    { id: 'boat-flag', x: 392, y: 238, r: 26, label: 'Boat flag' },
    { id: 'star', x: 516, y: 48, r: 24, label: 'Vanished star' },
    { id: 'crate', x: 150, y: 356, r: 32, label: 'Crate stripe' },
    { id: 'pier-lantern', x: 492, y: 318, r: 30, label: 'Pier lantern' },
  ],
  draw(ctx, t, alt) {
    sky(ctx, [[0, '#171233'], [0.38, '#4b1e63'], [0.62, '#c73e7c'], [0.8, '#ff8a5c'], [1, '#2a1a52']]);

    const rnd = seededRandom(41);
    for (let i = 0; i < 46; i++) {
      const x = rnd() * W;
      const y = rnd() * 150;
      ctx.globalAlpha = 0.35 + rnd() * 0.6;
      disc(ctx, x, y, rnd() * 1.7 + 0.6, '#ffe9f4');
    }
    ctx.globalAlpha = 1;
    if (!alt.has('star')) sparkle(ctx, 516, 48, 13, '#fff3b0');
    sparkle(ctx, 52, 44, 9, '#a5f3fc');
    sparkle(ctx, 238, 36, 8, '#ffd6e8');

    // Sun with retro bands; the twin gains one extra band.
    glowCircle(ctx, 408, 128, 105, '#ffb347', 0.5);
    disc(ctx, 408, 128, 58, '#ffd166');
    disc(ctx, 408, 112, 58, 'rgba(255,138,92,0.35)');
    ctx.save();
    ctx.beginPath();
    ctx.arc(408, 128, 58, 0, Math.PI * 2);
    ctx.clip();
    box(ctx, 348, 140, 120, 7, '#c73e7c');
    box(ctx, 348, 156, 120, 10, '#a12c66');
    if (alt.has('sun-band')) box(ctx, 348, 122, 120, 8, '#e75480');
    ctx.restore();

    const drift = Math.sin(t * 0.12) * 6;
    cloud(ctx, 150 + drift, 104, 1.05, 'rgba(255,183,197,0.85)');
    cloud(ctx, 300 - drift, 66, 0.8, 'rgba(255,214,232,0.75)');
    cloud(ctx, 492 + drift * 0.6, 168, 0.72, 'rgba(255,160,150,0.8)');
    cloud(ctx, 74, 176, 0.62, 'rgba(190,140,220,0.7)');

    bird(ctx, 196, 88, 1, '#ffd6e8', t * 4);
    bird(ctx, 238, 108, 0.8, '#ffd6e8', t * 4 + 1);
    if (!alt.has('bird')) bird(ctx, 128, 72, 1.15, '#ffe4ef', t * 4 + 2);
    bird(ctx, 330, 52, 0.7, '#fbcfe8', t * 4 + 3);

    // Distant headlands.
    poly(ctx, [[0, 252], [90, 196], [176, 252]], '#3b1d5e');
    poly(ctx, [[392, 252], [478, 204], [560, 252]], '#33184f');
    poly(ctx, [[120, 252], [220, 216], [320, 252]], 'rgba(70,32,96,0.75)');

    // Sea.
    const sea = ctx.createLinearGradient(0, 248, 0, H);
    sea.addColorStop(0, '#7c2d6e');
    sea.addColorStop(0.35, '#3d256e');
    sea.addColorStop(1, '#141038');
    ctx.fillStyle = sea;
    ctx.fillRect(0, 248, W, H - 248);
    const shimmer = seededRandom(97);
    for (let i = 0; i < 70; i++) {
      const y = 258 + shimmer() * 150;
      const x = shimmer() * W;
      const len = 10 + shimmer() * 34;
      const warm = Math.abs(x - 408) < 90;
      ctx.globalAlpha = 0.18 + shimmer() * 0.4;
      box(ctx, x + Math.sin(t * 1.6 + i) * 4, y, len, 2.4, warm ? '#ffb347' : '#67e8f9', 2);
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < 9; i++) {
      ctx.globalAlpha = 0.35 - i * 0.03;
      box(ctx, 376 + Math.sin(t * 2 + i * 1.7) * 8, 258 + i * 15, 64 - i * 4, 4, '#ffd166', 3);
    }
    ctx.globalAlpha = 1;

    drawLighthouse(ctx, t, alt);
    drawSailboat(ctx, 286, 300, 1, '#ff5d8f', alt.has('sail-stripe'), t);
    drawSailboat(ctx, 392, 286, 0.72, '#22d3ee', false, t + 2);
    if (!alt.has('boat-flag')) {
      poly(ctx, [[392, 222], [392, 240], [414, 231]], '#ffd166');
    } else {
      poly(ctx, [[392, 222], [392, 240], [414, 231]], '#22d3ee');
    }
    strokeLine(ctx, 392, 218, 392, 286, '#1d1038', 3);

    // Pier across the foreground.
    poly(ctx, [[0, 420], [0, 382], [560, 356], [560, 420]], '#241238');
    for (let i = 0; i < 9; i++) {
      strokeLine(ctx, i * 68, 386 - i * 3.4, i * 68 + 30, 420, 'rgba(255,93,143,0.22)', 3);
    }
    box(ctx, 0, 378, W, 5, '#ff5d8f');
    for (const px of [52, 238, 492]) {
      strokeLine(ctx, px, 382, px, 322, '#170b2e', 6);
      strokeLine(ctx, px, 326, px + 20, 318, '#170b2e', 5);
    }
    lantern(ctx, 72, 332, 13, '#ffd166', t);
    lantern(ctx, 258, 326, 13, '#ff8fab', t + 1);
    lantern(ctx, 492, 318, 15, alt.has('pier-lantern') ? '#22d3ee' : '#ffd166', t + 2);

    // Crates and barrels on the pier.
    box(ctx, 118, 330, 58, 48, '#6d3b8a', 4);
    box(ctx, 118, alt.has('crate') ? 360 : 348, 58, 9, alt.has('crate') ? '#22d3ee' : '#ffd166');
    strokeLine(ctx, 118, 330, 176, 378, 'rgba(20,8,40,0.5)', 4);
    strokeLine(ctx, 176, 330, 118, 378, 'rgba(20,8,40,0.5)', 4);
    box(ctx, 182, 344, 44, 36, '#8a4b6e', 4);
    box(ctx, 182, 356, 44, 6, '#ffb347');
    disc(ctx, 322, 362, 17, '#4b2a72');
    ring(ctx, 322, 362, 17, '#ff8fab', 3);
    ring(ctx, 322, 362, 9, '#ffd166', 2.5);

    catSilhouette(ctx, 428, 368, 0.95, '#12082a', true);
    disc(ctx, 446, 356, 2.2, '#ffd166');
  },
};

function drawLighthouse(ctx, t, alt) {
  poly(ctx, [[34, 330], [150, 330], [126, 282], [58, 282]], '#1d1038');
  poly(ctx, [[48, 330], [104, 292], [140, 330]], '#2c1850');
  // Tower with candy stripes.
  poly(ctx, [[72, 292], [112, 292], [106, 168], [78, 168]], '#f8e8ff');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(72, 292); ctx.lineTo(112, 292); ctx.lineTo(106, 168); ctx.lineTo(78, 168);
  ctx.closePath(); ctx.clip();
  box(ctx, 66, 196, 54, 22, '#ff5d8f');
  box(ctx, 66, 240, 54, 22, '#ff5d8f');
  box(ctx, 66, 168, 54, 12, '#22d3ee');
  ctx.restore();
  box(ctx, 70, 158, 44, 10, '#241238', 3);
  const lamp = alt.has('lamp-room') ? '#ff5d8f' : '#a5f3fc';
  glowCircle(ctx, 92, 140, 52, lamp, 0.55);
  box(ctx, 78, 126, 28, 30, lamp, 4);
  strokeLine(ctx, 92, 126, 92, 156, '#241238', 3);
  poly(ctx, [[72, 126], [112, 126], [92, 104]], '#241238');
  disc(ctx, 92, 102, 5, '#ffd166');
  // Rotating beam, identical on both panels.
  const sway = Math.sin(t * 0.7) * 26;
  ctx.save();
  ctx.globalAlpha = 0.16;
  poly(ctx, [[104, 140], [300, 108 + sway], [300, 168 + sway]], '#fef08a');
  ctx.restore();
  box(ctx, 86, 262, 13, 20, '#241238', 5);
  disc(ctx, 92, 228, 6, '#ffd166');
  ring(ctx, 92, 228, 6, '#241238', 2);
}

function drawSailboat(ctx, x, y, s, sailColor, striped, t) {
  const bob = Math.sin(t * 1.4 + x) * 3;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(s, s);
  strokeLine(ctx, 0, -78, 0, 6, '#1d1038', 4);
  poly(ctx, [[4, -74], [4, -4], [46, -4]], '#fff1f6');
  if (!striped) {
    poly(ctx, [[4, -46], [4, -30], [30, -30]], sailColor);
  }
  poly(ctx, [[-4, -64], [-4, -4], [-38, -4]], sailColor);
  poly(ctx, [[-52, 8], [56, 8], [38, 30], [-34, 30]], '#2c1850');
  box(ctx, -52, 4, 108, 7, '#ffd166', 3);
  disc(ctx, -18, 19, 5, '#a5f3fc');
  disc(ctx, 4, 19, 5, '#a5f3fc');
  disc(ctx, 26, 19, 5, '#a5f3fc');
  ctx.restore();
}
