// Markers, particles, popups and the hint pulse drawn over both panels.

const particles = [];
const popups = [];
let wrongMark = null;
let hintMark = null;

export function burst(x, y, color = '#ffd166', count = 26) {
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
    const speed = 55 + Math.random() * 130;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 40,
      life: 0,
      ttl: 0.55 + Math.random() * 0.45,
      size: 2.4 + Math.random() * 3.6,
      color: [color, '#ffffff', '#ff8fab', '#67e8f9'][i % 4],
    });
  }
}

export function popup(x, y, text, color = '#ffd166') {
  popups.push({ x, y, text, color, life: 0 });
}

export function markWrong(x, y, side) {
  wrongMark = { x, y, side, life: 0 };
}

export function showHint(x, y) {
  hintMark = { x, y, life: 0 };
}

export function clearEffects() {
  particles.length = 0;
  popups.length = 0;
  wrongMark = null;
  hintMark = null;
}

export function stepEffects(dt) {
  for (const p of particles) {
    p.life += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 260 * dt;
    p.vx *= 0.985;
  }
  for (let i = particles.length - 1; i >= 0; i--) {
    if (particles[i].life > particles[i].ttl) particles.splice(i, 1);
  }
  for (const p of popups) p.life += dt;
  for (let i = popups.length - 1; i >= 0; i--) {
    if (popups[i].life > 1.15) popups.splice(i, 1);
  }
  if (wrongMark) {
    wrongMark.life += dt;
    if (wrongMark.life > 0.7) wrongMark = null;
  }
  if (hintMark) {
    hintMark.life += dt;
    if (hintMark.life > 2.4) hintMark = null;
  }
}

export function drawFoundRing(ctx, x, y, r, t, fresh = false) {
  const pulse = fresh ? 1 + Math.sin(t * 10) * 0.08 : 1 + Math.sin(t * 2.6 + x) * 0.03;
  ctx.save();
  ctx.shadowColor = '#ffd166';
  ctx.shadowBlur = 14;
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, r * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = 'rgba(255,255,255,0.92)';
  ctx.lineWidth = 1.8;
  ctx.setLineDash([7, 6]);
  ctx.lineDashOffset = -t * 22;
  ctx.beginPath();
  ctx.arc(x, y, (r + 6) * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.arc(x + r * 0.72, y - r * 0.72, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3b1d05';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + r * 0.72 - 4.5, y - r * 0.72);
  ctx.lineTo(x + r * 0.72 - 1, y - r * 0.72 + 4);
  ctx.lineTo(x + r * 0.72 + 5, y - r * 0.72 - 4.5);
  ctx.stroke();
  ctx.restore();
}

export function drawEffects(ctx, side, t) {
  for (const p of particles) {
    const alpha = 1 - p.life / p.ttl;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.shadowColor = p.color;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * alpha + 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  if (hintMark) {
    const wave = (hintMark.life % 0.8) / 0.8;
    ctx.save();
    ctx.strokeStyle = '#67e8f9';
    ctx.shadowColor = '#67e8f9';
    ctx.shadowBlur = 16;
    ctx.lineWidth = 4;
    ctx.globalAlpha = 1 - wave * 0.7;
    ctx.beginPath();
    ctx.arc(hintMark.x, hintMark.y, 18 + wave * 44, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.arc(hintMark.x, hintMark.y, 24 + Math.sin(t * 8) * 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
  if (wrongMark && wrongMark.side === side) {
    const s = 15 + wrongMark.life * 18;
    ctx.save();
    ctx.globalAlpha = 1 - wrongMark.life / 0.7;
    ctx.strokeStyle = '#fb7185';
    ctx.shadowColor = '#fb7185';
    ctx.shadowBlur = 12;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(wrongMark.x - s, wrongMark.y - s);
    ctx.lineTo(wrongMark.x + s, wrongMark.y + s);
    ctx.moveTo(wrongMark.x + s, wrongMark.y - s);
    ctx.lineTo(wrongMark.x - s, wrongMark.y + s);
    ctx.stroke();
    ctx.restore();
  }
  ctx.save();
  ctx.font = '700 21px "Chakra Petch", sans-serif';
  ctx.textAlign = 'center';
  for (const p of popups) {
    const rise = p.life * 46;
    ctx.globalAlpha = Math.max(0, 1 - p.life / 1.15);
    ctx.fillStyle = p.color;
    ctx.shadowColor = 'rgba(0,0,0,0.85)';
    ctx.shadowBlur = 6;
    ctx.fillText(p.text, p.x, p.y - rise);
  }
  ctx.restore();
}
