// Tiny WebAudio synth: chimes, buzzes and fanfares, no audio files.

let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, length, type = 'sine', volume = 0.16, slideTo = null) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  const at = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, at + length);
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(volume, at + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(gain).connect(ac.destination);
  osc.start(at);
  osc.stop(at + length + 0.05);
}

export function playFind(combo = 1) {
  const base = 660 * Math.pow(1.059, Math.min(combo - 1, 8));
  tone(base, 0, 0.22, 'triangle', 0.2);
  tone(base * 1.5, 0.07, 0.26, 'triangle', 0.18);
  tone(base * 2, 0.14, 0.34, 'sine', 0.14);
}

export function playWrong() {
  tone(180, 0, 0.28, 'sawtooth', 0.1, 110);
  tone(120, 0.05, 0.3, 'square', 0.06, 80);
}

export function playHint() {
  tone(880, 0, 0.4, 'sine', 0.12, 1560);
  tone(1320, 0.12, 0.4, 'sine', 0.09, 1980);
}

export function playClick() {
  tone(520, 0, 0.08, 'triangle', 0.1);
}

export function playWin() {
  const notes = [523, 659, 784, 1047, 784, 1047, 1319];
  notes.forEach((freq, i) => tone(freq, i * 0.13, 0.42, 'triangle', 0.18));
  tone(262, 0, 1.1, 'sine', 0.1);
  tone(392, 0.26, 0.9, 'sine', 0.08);
}

export function playLose() {
  const notes = [392, 370, 349, 311];
  notes.forEach((freq, i) => tone(freq, i * 0.2, 0.45, 'triangle', 0.15));
}

export function playTick() {
  tone(1180, 0, 0.06, 'square', 0.05);
}
