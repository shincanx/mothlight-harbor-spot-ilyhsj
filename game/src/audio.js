// Tiny WebAudio chimes, synthesized live — no audio files, no network.
// The context is created on the first user gesture, as browsers require.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const t = ac.currentTime + at;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function soundFound(combo = 1) {
  const base = 660 * Math.pow(1.059, Math.min(combo - 1, 7));
  tone(base, 0, 0.34, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.4, 'sine', 0.14);
  tone(base * 2, 0.14, 0.46, 'triangle', 0.1);
}

export function soundWrong() {
  tone(196, 0, 0.22, 'triangle', 0.14);
  tone(147, 0.09, 0.3, 'triangle', 0.12);
}

export function soundHint() {
  tone(880, 0, 0.3, 'sine', 0.1);
  tone(1174, 0.12, 0.42, 'sine', 0.1);
}

export function soundWin() {
  [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.55, 'triangle', 0.15));
}

export function soundLose() {
  [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.5, 'triangle', 0.13));
}

export function toggleMute() {
  muted = !muted;
  return muted;
}
