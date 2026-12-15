// Shared canvas painters: seeded scatter, glows, lanterns, silhouettes.
// Every scene is drawn by one function; the right panel passes a set of
// difference ids, so the two pictures can never drift apart by accident.

export const SCENE_W = 560;
export const SCENE_H = 420;

// Deterministic pseudo-random stream so both panels scatter identically.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}

export function disc(c, x, y, r, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

export function ring(c, x, y, r, stroke, width = 2) {
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.stroke();
}

export function line(c, x1, y1, x2, y2, stroke, width = 2) {
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
}

export function poly(c, pts, fill) {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  c.fill();
}

export function vGrad(c, y0, y1, stops) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  for (const [at, col] of stops) g.addColorStop(at, col);
  return g;
}

export function glow(c, x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = g;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

export function stars(c, seed, count, w, h, alpha = 0.9) {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * w, y = rnd() * h, r = 0.6 + rnd() * 1.5;
    c.fillStyle = `rgba(255,244,214,${(0.35 + rnd() * 0.65) * alpha})`;
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
    if (rnd() > 0.93) { // four-point sparkle
      line(c, x - 5, y, x + 5, y, 'rgba(255,244,214,.55)', 1);
      line(c, x, y - 5, x, y + 5, 'rgba(255,244,214,.55)', 1);
    }
  }
}

// Paper lantern with ribs, cap and tassel; colour is the caller's choice.
export function lantern(c, x, y, r, body, rib = 'rgba(90,30,10,.35)') {
  glow(c, x, y, r * 3.1, 'rgba(255,176,84,.30)');
  const g = c.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.15, x, y, r * 1.15);
  g.addColorStop(0, '#fff3cf');
  g.addColorStop(0.45, body);
  g.addColorStop(1, body);
  c.fillStyle = g;
  c.beginPath();
  c.ellipse(x, y, r * 0.86, r, 0, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = rib;
  c.lineWidth = 1.1;
  for (const k of [-0.55, -0.28, 0, 0.28, 0.55]) {
    c.beginPath();
    c.ellipse(x, y, Math.max(1.5, r * 0.86 * Math.cos(k * 1.35)), r, 0, 0, Math.PI * 2);
    c.stroke();
  }
  rr(c, x - r * 0.34, y - r - 4, r * 0.68, 6, 2); c.fillStyle = '#5a3418'; c.fill();
  rr(c, x - r * 0.34, y + r - 2, r * 0.68, 6, 2); c.fill();
  line(c, x, y + r + 4, x, y + r + 13, '#c94f38', 2.4);
  disc(c, x, y + r + 15, 2.6, '#e8b64c');
}

// String of small bulbs sagging between two points.
export function bulbString(c, x1, y1, x2, y2, sag, count, palette) {
  c.strokeStyle = 'rgba(20,16,30,.75)';
  c.lineWidth = 1.6;
  c.beginPath();
  c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  c.stroke();
  for (let i = 1; i < count; i++) {
    const t = i / count;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag * 2) + t * t * y2;
    const col = palette[i % palette.length];
    glow(c, x, y + 6, 15, 'rgba(255,190,90,.28)');
    line(c, x, y, x, y + 4, '#241c2e', 1.6);
    disc(c, x, y + 7, 3.6, col);
    disc(c, x - 1.1, y + 5.8, 1.2, 'rgba(255,255,255,.85)');
  }
}

// Simple storybook person: coat, head, hat or bun. Kept silhouette-soft.
export function person(c, x, y, s, coat, skin = '#e8b48c', hat = null) {
  poly(c, [[x - 9 * s, y], [x - 6 * s, y - 30 * s], [x + 6 * s, y - 30 * s], [x + 9 * s, y]], coat);
  disc(c, x, y - 37 * s, 7 * s, skin);
  if (hat === 'cap') {
    c.fillStyle = '#31435f';
    c.beginPath(); c.arc(x, y - 39 * s, 7.4 * s, Math.PI, 0); c.fill();
    rr(c, x, y - 40 * s, 11 * s, 2.6 * s, 1.3 * s); c.fill();
  } else if (hat === 'bun') {
    disc(c, x, y - 45 * s, 3.6 * s, '#3a2418');
    c.fillStyle = '#3a2418';
    c.beginPath(); c.arc(x, y - 38.5 * s, 7.2 * s, Math.PI * 0.95, Math.PI * 2.05); c.fill();
  } else if (hat === 'hood') {
    c.strokeStyle = coat; c.lineWidth = 4.4 * s;
    c.beginPath(); c.arc(x, y - 37 * s, 8 * s, Math.PI * 0.8, Math.PI * 2.2); c.stroke();
  }
  line(c, x - 6 * s, y - 26 * s, x - 11 * s, y - 12 * s, coat, 4.4 * s);
  line(c, x + 6 * s, y - 26 * s, x + 11 * s, y - 14 * s, coat, 4.4 * s);
}

// Sitting cat silhouette with tail curl and ear triangles.
export function cat(c, x, y, s, fur = '#23202e') {
  c.fillStyle = fur;
  c.beginPath(); c.ellipse(x, y - 10 * s, 11 * s, 12 * s, 0, 0, Math.PI * 2); c.fill();
  disc(c, x + 1 * s, y - 26 * s, 8 * s, fur);
  poly(c, [[x - 6 * s, y - 31 * s], [x - 7 * s, y - 40 * s], [x - 1 * s, y - 33 * s]], fur);
  poly(c, [[x + 4 * s, y - 33 * s], [x + 8 * s, y - 40 * s], [x + 9 * s, y - 30 * s]], fur);
  c.strokeStyle = fur; c.lineWidth = 4 * s; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 10 * s, y - 3 * s);
  c.quadraticCurveTo(x - 22 * s, y - 2 * s, x - 19 * s, y - 16 * s);
  c.stroke();
  disc(c, x - 2 * s, y - 27 * s, 1.15 * s, '#ffd97a');
  disc(c, x + 4.4 * s, y - 27 * s, 1.15 * s, '#ffd97a');
}

export function crate(c, x, y, w, h, tone = '#8a5a33') {
  rr(c, x, y, w, h, 2); c.fillStyle = tone; c.fill();
  c.strokeStyle = 'rgba(52,30,12,.65)'; c.lineWidth = 2;
  c.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
  line(c, x + 2, y + 2, x + w - 2, y + h - 2, 'rgba(52,30,12,.45)', 2);
  line(c, x + w - 2, y + 2, x + 2, y + h - 2, 'rgba(52,30,12,.45)', 2);
}

export function barrel(c, x, y, w, h, tone = '#6f4525') {
  c.fillStyle = tone;
  c.beginPath();
  c.moveTo(x + 3, y);
  c.quadraticCurveTo(x - 3, y + h / 2, x + 3, y + h);
  c.lineTo(x + w - 3, y + h);
  c.quadraticCurveTo(x + w + 3, y + h / 2, x + w - 3, y);
  c.closePath(); c.fill();
  c.strokeStyle = 'rgba(30,18,8,.7)'; c.lineWidth = 2.4;
  for (const t of [0.18, 0.5, 0.82]) {
    c.beginPath();
    c.moveTo(x - 1, y + h * t);
    c.quadraticCurveTo(x + w / 2, y + h * t + 3, x + w + 1, y + h * t);
    c.stroke();
  }
  c.fillStyle = '#96683c';
  c.beginPath(); c.ellipse(x + w / 2, y + 1, w / 2 - 3, 4.4, 0, 0, Math.PI * 2); c.fill();
}

export function signText(c, text, x, y, size, color, align = 'center', weight = 800) {
  c.fillStyle = color;
  c.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(text, x, y);
}
