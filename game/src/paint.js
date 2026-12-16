// Shared canvas painting helpers for every NEON TWIN scene.
// All scenes draw in a fixed 560 x 420 coordinate space.

export const W = 560;
export const H = 420;

export function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function sky(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

export function glowCircle(ctx, x, y, r, color, alpha = 0.35) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function disc(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ring(ctx, x, y, r, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
}

export function box(ctx, x, y, w, h, color, radius = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, radius);
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function strokeLine(ctx, x1, y1, x2, y2, color, width = 3, cap = 'round') {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function star(ctx, x, y, r, color, points = 5, inner = 0.45) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 === 0 ? r : r * inner;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function sparkle(ctx, x, y, r, color) {
  star(ctx, x, y, r, color, 4, 0.22);
}

export function cloud(ctx, x, y, scale, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, 46 * scale, 15 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x - 28 * scale, y + 5 * scale, 30 * scale, 11 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 30 * scale, y + 5 * scale, 32 * scale, 12 * scale, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 2 * scale, y - 9 * scale, 30 * scale, 14 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function bird(ctx, x, y, scale, color, flap = 0) {
  const lift = Math.sin(flap) * 4 * scale;
  ctx.strokeStyle = color;
  ctx.lineWidth = 3 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 13 * scale, y + lift);
  ctx.quadraticCurveTo(x - 5 * scale, y - 6 * scale, x, y);
  ctx.quadraticCurveTo(x + 5 * scale, y - 6 * scale, x + 13 * scale, y + lift);
  ctx.stroke();
}

export function lantern(ctx, x, y, r, color, t = 0) {
  glowCircle(ctx, x, y, r * 3.2, color, 0.30 + Math.sin(t * 3 + x) * 0.05);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, r * 0.78, r, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(20,10,40,0.55)';
  ctx.lineWidth = 1.6;
  for (const k of [-0.45, 0, 0.45]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, r * Math.abs(k) * 1.4), r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  box(ctx, x - r * 0.42, y - r - 4, r * 0.84, 5, '#241238', 2);
  box(ctx, x - r * 0.42, y + r - 1, r * 0.84, 5, '#241238', 2);
  strokeLine(ctx, x, y + r + 4, x, y + r + 13, '#ffd166', 2);
}

export function windowGrid(ctx, x, y, cols, rows, lit, seed = 7) {
  const rnd = seededRandom(seed);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const on = rnd() < 0.62;
      box(ctx, x + c * 22, y + r * 26, 12, 16, on ? lit : 'rgba(30,24,64,0.9)', 2);
    }
  }
}

export function pineTree(ctx, x, y, h, color, trunk = '#3a2340') {
  box(ctx, x - 3, y - h * 0.16, 6, h * 0.16, trunk, 2);
  for (let i = 0; i < 3; i++) {
    const wdt = h * (0.52 - i * 0.11);
    const base = y - h * 0.12 - i * h * 0.26;
    poly(ctx, [[x - wdt / 2, base], [x + wdt / 2, base], [x, base - h * 0.42]], color);
  }
}

export function catSilhouette(ctx, x, y, scale, color, tailUp = true) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, 17 * scale, 11 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  disc(ctx, x + 15 * scale, y - 10 * scale, 9 * scale, color);
  poly(ctx, [[x + 8 * scale, y - 16 * scale], [x + 11 * scale, y - 25 * scale], [x + 15 * scale, y - 17 * scale]], color);
  poly(ctx, [[x + 16 * scale, y - 17 * scale], [x + 21 * scale, y - 25 * scale], [x + 23 * scale, y - 15 * scale]], color);
  ctx.strokeStyle = color;
  ctx.lineWidth = 5 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 15 * scale, y - 2 * scale);
  if (tailUp) ctx.quadraticCurveTo(x - 28 * scale, y - 14 * scale, x - 24 * scale, y - 30 * scale);
  else ctx.quadraticCurveTo(x - 30 * scale, y + 4 * scale, x - 38 * scale, y + 2 * scale);
  ctx.stroke();
  box(ctx, x - 12 * scale, y + 7 * scale, 6 * scale, 9 * scale, color, 3 * scale);
  box(ctx, x + 7 * scale, y + 7 * scale, 6 * scale, 9 * scale, color, 3 * scale);
}

export function signBoard(ctx, x, y, w, h, bg, glyph, glyphColor) {
  glowCircle(ctx, x + w / 2, y + h / 2, w * 0.75, glyphColor, 0.22);
  box(ctx, x, y, w, h, bg, 7);
  ctx.strokeStyle = glyphColor;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(x + 3, y + 3, w - 6, h - 6, 5);
  ctx.stroke();
  ctx.fillStyle = glyphColor;
  ctx.font = `700 ${Math.round(h * 0.52)}px "Chakra Petch", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(glyph, x + w / 2, y + h / 2 + 1);
}
