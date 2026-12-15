// Level 3 — The Glasshouse Observatory: plants, a pond and a brass telescope
// under a ribbed glass dome, with the harbour moon looking in.
import { seeded, rr, disc, ring, line, poly, vGrad, glow, stars, lantern, bulbString, cat, signText } from './paint-helpers.js';

function leaf(c, x, y, len, angle, tone) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.fillStyle = tone;
  c.beginPath();
  c.moveTo(0, 0);
  c.quadraticCurveTo(len * 0.4, -len * 0.24, len, 0);
  c.quadraticCurveTo(len * 0.4, len * 0.24, 0, 0);
  c.fill();
  line(c, 2, 0, len - 3, 0, 'rgba(16,52,30,.5)', 1.4);
  c.restore();
}

function pottedPlant(c, x, y, s, pot = '#b8432f', tones = ['#2e7a4a', '#3e9a5a', '#256e3e']) {
  for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.34;
    leaf(c, x, y - 18 * s, (34 + (i % 3) * 9) * s, a, tones[i % 3]);
  }
  poly(c, [[x - 17 * s, y], [x - 13 * s, y - 22 * s], [x + 13 * s, y - 22 * s], [x + 17 * s, y]], pot);
  rr(c, x - 15 * s, y - 26 * s, 30 * s, 7 * s, 2.4 * s); c.fillStyle = pot; c.fill();
  c.fillStyle = 'rgba(255,255,255,.18)'; c.fillRect(x - 15 * s, y - 26 * s, 30 * s, 2.4 * s);
}

function hangingFern(c, x, y, s) {
  line(c, x, y - 62 * s, x, y - 14 * s, 'rgba(30,40,34,.8)', 2);
  poly(c, [[x - 15 * s, y], [x - 11 * s, y - 16 * s], [x + 11 * s, y - 16 * s], [x + 15 * s, y]], '#7a4a8c');
  rr(c, x - 13 * s, y - 19 * s, 26 * s, 6 * s, 2 * s); c.fillStyle = '#8c5aa0'; c.fill();
  const rnd = seeded(x * 3 + y);
  for (let i = 0; i < 13; i++) {
    const a = (i / 13) * Math.PI * 2;
    const droop = 26 + rnd() * 26;
    c.strokeStyle = i % 2 ? '#2e7a4a' : '#3e9a5a';
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(x, y - 16 * s);
    c.quadraticCurveTo(x + Math.cos(a) * 26 * s, y - 26 * s, x + Math.cos(a) * 30 * s, y - 16 * s + droop * s);
    c.stroke();
    leaf(c, x + Math.cos(a) * 30 * s, y - 16 * s + droop * s, 11 * s, Math.PI / 2 + Math.cos(a) * 0.5, '#3e9a5a');
  }
}

export function paintGlasshouse(c, v) {
  // Night sky through glass
  c.fillStyle = vGrad(c, 0, 330, [[0, '#141a3d'], [0.55, '#2a2f5c'], [1, '#4a4470']]);
  c.fillRect(0, 0, 560, 420);
  stars(c, 131, 130, 560, 260);
  // Constellation with connecting threads
  const cons = [[196, 66], [232, 48], [268, 70], [300, 44], [330, 74]];
  c.strokeStyle = 'rgba(190,205,255,.4)'; c.lineWidth = 1.2;
  c.beginPath();
  cons.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.stroke();
  for (const [x, y] of cons) { glow(c, x, y, 12, 'rgba(200,215,255,.5)'); disc(c, x, y, 2.6, '#eef2ff'); }
  // Moon + ringed planet (diff: ring -> gone)
  glow(c, 96, 70, 66, 'rgba(255,238,190,.32)');
  disc(c, 96, 70, 24, '#f7e8bd');
  disc(c, 109, 61, 20, '#1d2347');
  glow(c, 452, 74, 52, 'rgba(255,190,150,.30)');
  disc(c, 452, 74, 17, '#e8a87a');
  c.fillStyle = 'rgba(160,90,60,.55)';
  c.beginPath(); c.ellipse(452, 68, 16, 4.4, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(452, 80, 15, 3.8, 0, 0, Math.PI * 2); c.fill();
  if (!v.has('planet')) {
    c.strokeStyle = '#f2d8a0'; c.lineWidth = 4.4;
    c.beginPath(); c.ellipse(452, 74, 34, 10, -0.32, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = 'rgba(242,216,160,.45)'; c.lineWidth = 2;
    c.beginPath(); c.ellipse(452, 74, 41, 12.5, -0.32, 0, Math.PI * 2); c.stroke();
  }
  disc(c, 512, 128, 4, '#c9d4ff'); disc(c, 398, 120, 3, '#ffd9a0');

  // Dome ribs + glass sheen
  c.strokeStyle = 'rgba(150,190,200,.5)';
  for (const [cx, r] of [[280, 330], [280, 262], [280, 196]]) {
    c.lineWidth = r === 330 ? 5 : 2.6;
    c.beginPath(); c.arc(cx, 336, r, Math.PI, Math.PI * 2); c.stroke();
  }
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    line(c, 280 + Math.cos(a) * 196, 336 + Math.sin(a) * 196,
      280 + Math.cos(a) * 330, 336 + Math.sin(a) * 330, 'rgba(150,190,200,.42)', 2.6);
  }
  poly(c, [[120, 60], [210, 30], [150, 250], [92, 250]], 'rgba(200,230,240,.06)');
  poly(c, [[420, 44], [470, 70], [430, 240], [398, 240]], 'rgba(200,230,240,.05)');
  disc(c, 280, 8, 7, '#8ab4bc');
  line(c, 280, 0, 280, 8, '#8ab4bc', 4);

  // Stone floor + path
  c.fillStyle = vGrad(c, 330, 420, [[0, '#3d4a44'], [1, '#27332e']]);
  c.fillRect(0, 330, 560, 90);
  const rnd = seeded(53);
  for (let i = 0; i < 26; i++) {
    const x = rnd() * 560, y = 336 + rnd() * 78;
    c.strokeStyle = 'rgba(190,215,200,.14)'; c.lineWidth = 1.6;
    c.beginPath(); c.ellipse(x, y, 20 + rnd() * 26, 6 + rnd() * 5, 0, 0, Math.PI * 2); c.stroke();
  }
  for (let i = 0; i < 5; i++) {
    c.fillStyle = i % 2 ? '#55665c' : '#4a5a50';
    c.beginPath(); c.ellipse(280 + (i % 2 ? 8 : -8), 348 + i * 16, 34 - i * 2, 8, 0, 0, Math.PI * 2); c.fill();
  }
  line(c, 0, 330, 560, 330, '#1d2822', 4);

  // Pond with lilies (diff: pink lily -> white)
  c.fillStyle = vGrad(c, 322, 396, [[0, '#2a4a5e'], [1, '#1d3448']]);
  c.beginPath(); c.ellipse(128, 362, 104, 36, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#6e8a7a'; c.lineWidth = 4; c.stroke();
  for (let i = 0; i < 12; i++) {
    const x = 48 + rnd() * 160, y = 340 + rnd() * 42;
    line(c, x, y, x + 12 + rnd() * 18, y, 'rgba(168,220,230,.4)', 1.8);
  }
  const lilyPad = (x, y, r) => {
    c.fillStyle = '#2e7a4a';
    c.beginPath(); c.arc(x, y, r, 0.5, Math.PI * 2 - 0.2); c.lineTo(x, y); c.closePath(); c.fill();
    line(c, x, y, x + r * 0.8, y - r * 0.4, 'rgba(16,52,30,.6)', 1.4);
  };
  lilyPad(84, 352, 17); lilyPad(176, 374, 14); lilyPad(118, 380, 12); lilyPad(196, 348, 10);
  const flower = (x, y, petal) => {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      c.fillStyle = petal;
      c.beginPath();
      c.ellipse(x + Math.cos(a) * 7, y + Math.sin(a) * 4.4, 7.4, 4.2, a, 0, Math.PI * 2);
      c.fill();
    }
    disc(c, x, y, 3.6, '#ffd24d');
  };
  flower(140, 348, v.has('lily') ? '#f4f6f2' : '#ff8ab0');
  flower(96, 370, '#ffb0c8');
  // Reeds + dragonfly
  for (const x of [36, 44, 222, 230]) {
    c.strokeStyle = '#3e7a4a'; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(x, 366); c.quadraticCurveTo(x + 4, 330, x + (x < 100 ? -6 : 8), 312); c.stroke();
    rr(c, x - 2.4, 306, 5, 15, 2.4); c.fillStyle = '#6b4630'; c.fill();
  }
  line(c, 168, 322, 184, 314, '#7ae0d4', 2.6);
  c.fillStyle = 'rgba(200,240,255,.55)';
  c.beginPath(); c.ellipse(174, 314, 9, 3, -0.7, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(180, 320, 9, 3, 0.5, 0, Math.PI * 2); c.fill();

  // Hanging ferns (diff: left fern -> gone, chain and hook remain)
  if (!v.has('fern')) hangingFern(c, 96, 128, 1);
  else { line(c, 96, 66, 96, 112, 'rgba(30,40,34,.8)', 2); ring(c, 96, 118, 6, '#8ab4bc', 2.4); }
  hangingFern(c, 466, 142, 0.9);
  hangingFern(c, 280, 104, 0.72);

  // Great moth by the lanterns (diff: amber wings -> violet)
  glow(c, 210, 168, 44, 'rgba(255,196,96,.30)');
  const wing = v.has('moth') ? '#9a6ae0' : '#ffb84d';
  const wing2 = v.has('moth') ? '#c9a8ff' : '#ffe2a0';
  for (const s of [-1, 1]) {
    c.fillStyle = wing;
    c.beginPath(); c.ellipse(210 + s * 19, 156, 21, 9.5, s * -0.62, 0, Math.PI * 2); c.fill();
    c.fillStyle = wing2;
    c.beginPath(); c.ellipse(210 + s * 15, 179, 15, 8, s * 0.66, 0, Math.PI * 2); c.fill();
    c.strokeStyle = 'rgba(58,44,74,.45)'; c.lineWidth = 1.4;
    line(c, 210 + s * 4, 162, 210 + s * 30, 146, 'rgba(58,44,74,.45)', 1.4);
    line(c, 210 + s * 4, 174, 210 + s * 24, 186, 'rgba(58,44,74,.4)', 1.4);
    disc(c, 210 + s * 24, 150, 3.2, '#3a2c4a');
    disc(c, 210 + s * 24, 150, 1.4, '#f7ead0');
    c.strokeStyle = '#3a2c4a'; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(210, 156); c.quadraticCurveTo(210 + s * 12, 140, 210 + s * 20, 138); c.stroke();
    disc(c, 210 + s * 21, 138, 2.4, '#3a2c4a');
  }
  c.fillStyle = '#5e4632';
  c.beginPath(); c.ellipse(210, 168, 5.4, 15, 0, 0, Math.PI * 2); c.fill();
  disc(c, 210, 154, 5, '#5e4632');
  // Small moths drifting
  for (const [x, y] of [[150, 210], [392, 196], [330, 140]]) {
    c.fillStyle = 'rgba(247,234,208,.92)';
    c.beginPath(); c.ellipse(x - 5, y, 6, 3.4, -0.6, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(x + 5, y, 6, 3.4, 0.6, 0, Math.PI * 2); c.fill();
    disc(c, x, y + 1, 2, '#5e4632');
  }

  // Brass telescope on tripod (diff: aimed up-left -> up-right)
  const dir = v.has('telescope') ? 1 : -1;
  const tx = 330, ty = 252;
  for (const [fx, fy] of [[tx - 34, 340], [tx + 36, 340], [tx + 2, 346]]) line(c, tx, ty + 18, fx, fy, '#4a3220', 5);
  disc(c, tx, ty + 16, 8, '#8a5a33');
  c.save();
  c.translate(tx, ty);
  c.rotate(dir * -0.62);
  const tube = c.createLinearGradient(0, -13, 0, 13);
  tube.addColorStop(0, '#e8c476'); tube.addColorStop(0.5, '#b8893a'); tube.addColorStop(1, '#8a6428');
  rr(c, -16, -13, 104, 26, 9); c.fillStyle = tube; c.fill();
  rr(c, 76, -15, 14, 30, 5); c.fillStyle = '#6b4a1e'; c.fill();
  disc(c, 90, 0, 9, '#9ad4e8'); disc(c, 90, 0, 5.4, '#2a4a6e');
  rr(c, -30, -6, 16, 12, 4); c.fillStyle = '#4a3220'; c.fill();
  for (const bx of [6, 38, 66]) { c.fillStyle = '#6b4a1e'; c.fillRect(bx, -13, 5, 26); }
  rr(c, 18, -22, 44, 8, 4); c.fillStyle = '#a87c34'; c.fill(); // finder scope
  c.restore();
  // Star charts pinned to a board
  rr(c, 402, 238, 62, 76, 3); c.fillStyle = '#e8ddc8'; c.fill();
  c.strokeStyle = '#8a5a33'; c.lineWidth = 3; c.stroke();
  ring(c, 433, 268, 19, '#7a6a9a', 1.8); ring(c, 433, 268, 11, '#7a6a9a', 1.4);
  for (let i = 0; i < 9; i++) disc(c, 412 + rnd() * 42, 246 + rnd() * 56, 1.8, '#4a4470');
  signText(c, 'CHART 7', 433, 304, 10, '#6b5a8c');

  // Bench with star atlas (diff: open -> closed) + lantern + sleeping cat
  rr(c, 196, 344, 132, 10, 3); c.fillStyle = '#6b4630'; c.fill();
  line(c, 208, 354, 204, 392, '#4a3220', 5); line(c, 316, 354, 320, 392, '#4a3220', 5);
  rr(c, 196, 322, 132, 8, 3); c.fillStyle = '#5e4030'; c.fill();
  line(c, 204, 344, 204, 330, '#4a3220', 4); line(c, 320, 344, 320, 330, '#4a3220', 4);
  if (!v.has('book')) {
    poly(c, [[262, 344], [230, 336], [230, 322], [262, 330]], '#f7ead0');
    poly(c, [[262, 344], [294, 336], [294, 322], [262, 330]], '#efe0c4');
    line(c, 262, 330, 262, 344, '#b8a888', 2);
    for (let i = 0; i < 3; i++) {
      line(c, 237, 328 + i * 4.4, 256, 332 + i * 4.4, '#9a8a70', 1.4);
      line(c, 269, 332 + i * 4.4, 288, 328 + i * 4.4, '#9a8a70', 1.4);
    }
    disc(c, 246, 326, 2, '#7a6a9a'); disc(c, 280, 324, 2, '#7a6a9a');
  } else {
    rr(c, 234, 326, 56, 16, 3); c.fillStyle = '#31435f'; c.fill();
    c.fillStyle = '#d9a84c'; c.fillRect(234, 326, 56, 3.4);
    signText(c, 'ATLAS', 262, 336, 10, '#f7ead0');
  }
  lantern(c, 216, 318, 11, '#ffb84d');
  cat(c, 306, 344, 0.8, '#2c2c38');

  // Watering can (diff: green -> coral) among the pots
  const canCol = v.has('can') ? '#e86a5a' : '#2e8a6e';
  poly(c, [[442, 366], [446, 336], [478, 336], [482, 366]], canCol);
  c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(446, 336, 32, 5);
  poly(c, [[446, 344], [420, 326], [414, 334], [444, 356]], canCol);
  disc(c, 416, 330, 7, canCol);
  c.strokeStyle = canCol; c.lineWidth = 5;
  c.beginPath(); c.arc(484, 350, 12, -1.2, 1.2); c.stroke();
  c.beginPath(); c.moveTo(450, 336); c.quadraticCurveTo(462, 318, 476, 336); c.stroke();
  for (let i = 0; i < 5; i++) disc(c, 408 - i * 3, 340 + i * 6, 1.9, 'rgba(154,212,232,.85)');

  // Plants everywhere: monstera, ferns, flowering pots
  pottedPlant(c, 52, 404, 1.15, '#2e6e5e');
  pottedPlant(c, 520, 402, 1.05, '#8c3a5e', ['#3e9a5a', '#2e7a4a', '#57b06a']);
  pottedPlant(c, 392, 398, 0.8, '#c96a3a');
  pottedPlant(c, 156, 306, 0.72, '#7a4a8c');
  for (const [x, y, col] of [[508, 344, '#ff8ab0'], [530, 358, '#ffd24d'], [40, 348, '#ff8a6a'], [64, 360, '#c9a8ff']]) {
    line(c, x, y + 22, x, y, '#2e7a4a', 2.6);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      disc(c, x + Math.cos(a) * 5.4, y + Math.sin(a) * 5.4, 4.4, col);
    }
    disc(c, x, y, 3, '#fff3cf');
  }
  // Armillary sphere on a plinth, left of the telescope
  rr(c, 238, 296, 26, 40, 3); c.fillStyle = '#55665c'; c.fill();
  ring(c, 251, 272, 21, '#d9a84c', 2.6);
  c.strokeStyle = '#d9a84c'; c.lineWidth = 2;
  c.beginPath(); c.ellipse(251, 272, 21, 8, 0.5, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.ellipse(251, 272, 8, 21, 0.5, 0, Math.PI * 2); c.stroke();
  disc(c, 251, 272, 5, '#e8a87a');
  line(c, 251, 293, 251, 298, '#8a5a33', 4);

  // Festoon lights along the dome base
  bulbString(c, 24, 296, 196, 282, 20, 8, ['#ffca6a', '#7ae0d4', '#ffb84d']);
  bulbString(c, 364, 282, 538, 296, 20, 8, ['#ffb84d', '#ffca6a', '#ff8ab0']);
}
