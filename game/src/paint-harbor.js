// Level 1 — Harbor Night Market at dusk. `v` holds the difference ids that
// are active in this panel (empty for the left, all seven for the right).
import { seeded, rr, disc, ring, line, poly, vGrad, glow, stars, lantern, bulbString, person, cat, crate, barrel, signText } from './paint-helpers.js';

export function paintHarbor(c, v) {
  // Dusk sky, stars, moon (diff: crescent -> full)
  c.fillStyle = vGrad(c, 0, 300, [[0, '#1b2148'], [0.45, '#3d3468'], [0.78, '#a85a63'], [1, '#e8915a']]);
  c.fillRect(0, 0, 560, 300);
  stars(c, 41, 90, 560, 190);
  glow(c, 478, 58, 74, 'rgba(255,238,190,.35)');
  disc(c, 478, 58, 27, '#f7e8bd');
  if (!v.has('moon')) disc(c, 493, 49, 23, '#252a55');
  else { disc(c, 468, 50, 5, '#e3d09e'); disc(c, 486, 68, 4, '#e3d09e'); disc(c, 474, 72, 3, '#e3d09e'); }

  // Far headland + lighthouse (diff: lamp amber -> green)
  poly(c, [[0, 268], [0, 196], [52, 168], [118, 178], [168, 224], [190, 268]], '#2a2447');
  poly(c, [[0, 268], [0, 226], [70, 204], [140, 228], [190, 268]], '#211c3a');
  const lamp = v.has('beacon') ? '#57e6a3' : '#ffb84d';
  if (!v.has('beacon')) poly(c, [[74, 104], [196, 76], [196, 128]], 'rgba(255,196,96,.20)');
  else poly(c, [[74, 104], [196, 82], [196, 124]], 'rgba(87,230,163,.16)');
  poly(c, [[62, 176], [67, 112], [81, 112], [86, 176]], '#e8ddc8');
  poly(c, [[64.5, 146], [83.5, 146], [85, 164], [63, 164]], '#c94f38');
  poly(c, [[65.5, 122], [82.5, 122], [83.2, 134], [64.8, 134]], '#c94f38');
  rr(c, 63, 96, 22, 17, 2); c.fillStyle = '#2c2748'; c.fill();
  glow(c, 74, 104, 34, v.has('beacon') ? 'rgba(87,230,163,.5)' : 'rgba(255,184,77,.55)');
  disc(c, 74, 104, 6.5, lamp);
  poly(c, [[60, 96], [74, 82], [88, 96]], '#8c3a2c');
  disc(c, 74, 158, 3.4, '#ffd97a');

  // Distant rooftops on the right shore
  for (const [x, w, h, roof] of [[404, 44, 40, '#4a3560'], [452, 52, 52, '#3d2c55'], [508, 46, 36, '#46325c']]) {
    c.fillStyle = '#2e2650'; c.fillRect(x, 268 - h, w, h);
    poly(c, [[x - 3, 268 - h], [x + w / 2, 268 - h - 17], [x + w + 3, 268 - h]], roof);
    for (let i = 0; i < 4; i++) {
      const wx = x + 7 + (i % 2) * (w - 18), wy = 268 - h + 9 + Math.floor(i / 2) * 17;
      rr(c, wx, wy, 7, 10, 2); c.fillStyle = i % 3 ? '#ffca6a' : '#7a6a9a'; c.fill();
    }
  }

  // Sea with lamp reflections
  c.fillStyle = vGrad(c, 268, 420, [[0, '#51355e'], [0.35, '#2e2c55'], [1, '#1d2347']]);
  c.fillRect(0, 268, 560, 152);
  const rnd = seeded(97);
  for (let i = 0; i < 130; i++) {
    const x = rnd() * 560, y = 272 + rnd() * 140, w = 6 + rnd() * 26;
    c.strokeStyle = rnd() > 0.72 ? 'rgba(255,178,102,.5)' : 'rgba(168,178,230,.34)';
    c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + w, y); c.stroke();
  }
  for (let i = 0; i < 16; i++) { // moon path
    const y = 276 + i * 8.6, w = 12 + rnd() * 30;
    line(c, 478 - w / 2 + (rnd() - 0.5) * 14, y, 478 + w / 2, y, 'rgba(247,232,189,.55)', 2.2);
  }

  // Sailboat with numbered sail (diff: 7 -> 3), tall enough to clear the stalls
  line(c, 392, 268, 392, 128, '#3a2c22', 3.4);
  poly(c, [[396, 136], [396, 258], [452, 258]], '#f2e6cf');
  poly(c, [[388, 148], [388, 258], [346, 258]], '#e3cfa8');
  poly(c, [[396, 136], [452, 258], [396, 258]], 'rgba(201,79,56,.16)');
  signText(c, v.has('sail') ? '3' : '7', 416, 196, 34, '#b8432f');
  poly(c, [[392, 128], [418, 134], [392, 143]], '#c94f38');
  poly(c, [[338, 262], [458, 262], [440, 284], [356, 284]], '#6b3f2a');
  c.fillStyle = '#8a5a33'; c.fillRect(338, 262, 120, 6);
  disc(c, 392, 273, 4.4, '#ffca6a'); disc(c, 420, 273, 4.4, '#ffca6a');
  lantern(c, 352, 244, 8, '#e8915a');

  // Small fishing boat, left
  poly(c, [[196, 282], [282, 282], [264, 300], [212, 300]], '#4a5a6e');
  c.fillStyle = '#31435f'; c.fillRect(196, 282, 86, 5);
  line(c, 238, 282, 238, 238, '#3a2c22', 2.6);
  lantern(c, 238, 232, 7, '#ffb84d');
  person(c, 222, 283, 0.72, '#7a4a5e', '#e8b48c', 'cap');
  crate(c, 248, 266, 20, 17, '#7a5230');

  // Red buoy bobbing in the open water left of the stalls (diff: present -> gone)
  if (!v.has('buoy')) {
    glow(c, 128, 290, 28, 'rgba(255,110,80,.32)');
    poly(c, [[113, 306], [143, 306], [135, 284], [121, 284]], '#c94f38');
    c.fillStyle = '#f2e6cf'; c.fillRect(118, 293, 20, 6);
    disc(c, 128, 277, 5.4, '#ffb84d');
    line(c, 128, 284, 128, 277, '#2c2748', 2.4);
    c.strokeStyle = 'rgba(247,232,189,.55)'; c.lineWidth = 1.8;
    c.beginPath(); c.ellipse(128, 310, 26, 5.4, 0, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.ellipse(128, 310, 16, 3.4, 0, 0, Math.PI * 2); c.stroke();
  }

  // Pier deck across the foreground, with puddles catching the lamplight
  c.fillStyle = vGrad(c, 322, 420, [[0, '#654632'], [1, '#3c2a20']]);
  c.fillRect(0, 322, 560, 98);
  for (let x = 6; x < 560; x += 34) line(c, x, 324, x - 8, 420, 'rgba(24,14,8,.5)', 2.4);
  for (let y = 348; y < 420; y += 24) line(c, 0, y, 560, y - 4, 'rgba(24,14,8,.35)', 2);
  line(c, 0, 322, 560, 322, '#8a6242', 4);
  for (const [x, y, w] of [[210, 392, 54], [392, 404, 64], [96, 410, 44]]) {
    c.fillStyle = 'rgba(255,184,77,.16)';
    c.beginPath(); c.ellipse(x, y, w, 7, 0, 0, Math.PI * 2); c.fill();
    line(c, x - w * 0.5, y, x + w * 0.5, y, 'rgba(255,226,160,.4)', 1.8);
  }
  for (const x of [26, 150, 300, 448, 536]) { c.fillStyle = '#2e2018'; c.fillRect(x, 322, 9, 30); }

  // Market stalls: awnings, counters, wares
  stall(c, 158, 322, 104, '#c94f38', '#f2e6cf', 'fruit');
  stall(c, 404, 322, 118, '#2e7a78', '#f2e6cf', 'pots');
  // Centre tea stall (diff: TEA -> PIE on its counter sign)
  stall(c, 262, 322, 104, '#7a4a8c', '#f2e6cf', 'tea');
  rr(c, 262, 288, 60, 30, 4); c.fillStyle = '#f7ead0'; c.fill();
  c.strokeStyle = '#8a5a33'; c.lineWidth = 2.4; c.stroke();
  signText(c, v.has('sign') ? 'PIE' : 'TEA', 292, 304, 19, '#8c3a2c');

  // Great lantern on its post (diff: amber -> teal)
  line(c, 196, 322, 196, 176, '#33241a', 5);
  line(c, 196, 180, 196, 168, '#33241a', 3);
  lantern(c, 196, 138, 27, v.has('lantern') ? '#2ec4b6' : '#ff9e4d');
  disc(c, 196, 322, 7, '#241a12');

  // Lantern poles + bulb strings over the pier
  for (const x of [36, 524]) { line(c, x, 322, x, 196, '#33241a', 4.4); lantern(c, x, 184, 13, '#ffb84d'); }
  bulbString(c, 36, 200, 196, 172, 26, 9, ['#ffca6a', '#ff8a6a', '#7ae0d4', '#ffb84d']);
  bulbString(c, 196, 172, 404, 196, 30, 11, ['#ffb84d', '#ffca6a', '#ff8a6a', '#7ae0d4']);
  bulbString(c, 404, 196, 524, 200, 22, 7, ['#7ae0d4', '#ffca6a', '#ffb84d']);

  // Crates, barrels, sacks and the pier cat (diff: cat -> gone)
  crate(c, 58, 356, 58, 48); crate(c, 68, 318, 42, 38, '#96683c');
  barrel(c, 124, 352, 36, 52); barrel(c, 154, 364, 30, 42, '#7a5230');
  crate(c, 472, 362, 52, 44, '#7a5230');
  c.fillStyle = '#a8845c';
  c.beginPath(); c.ellipse(448, 390, 19, 15, 0, 0, Math.PI * 2); c.fill();
  line(c, 434, 379, 462, 379, '#7a5c38', 2.4);
  // Fish baskets + coiled rope in the foreground
  for (const x of [300, 336]) {
    poly(c, [[x - 17, 404], [x - 13, 386], [x + 13, 386], [x + 17, 404]], '#8a6242');
    for (let i = 0; i < 3; i++) {
      c.fillStyle = '#9ab8c8';
      c.beginPath(); c.ellipse(x - 8 + i * 8, 385, 7, 3.2, i * 0.4 - 0.4, 0, Math.PI * 2); c.fill();
    }
  }
  c.strokeStyle = '#a8845c'; c.lineWidth = 3.4;
  for (const r of [15, 10, 5.5]) { c.beginPath(); c.ellipse(214, 402, r, r * 0.42, 0, 0, Math.PI * 2); c.stroke(); }
  if (!v.has('cat')) cat(c, 104, 318, 1.1);

  // Shoppers browsing the stalls, foreground scale
  person(c, 238, 414, 1.32, '#31435f', '#c98a5e', 'cap');
  person(c, 386, 412, 1.24, '#8c3a5e', '#e8b48c', 'bun');
  person(c, 428, 406, 1.08, '#2e6e5e', '#8a5a3c', 'hood');
  person(c, 34, 414, 1.18, '#6e4a2e', '#e8b48c', null);
  // Moths around the great lantern — the harbour's namesake
  const mr = seeded(7);
  for (let i = 0; i < 6; i++) {
    const a = mr() * Math.PI * 2, d = 38 + mr() * 30;
    const x = 196 + Math.cos(a) * d, y = 138 + Math.sin(a) * d * 0.7;
    c.fillStyle = 'rgba(247,234,208,.9)';
    c.beginPath(); c.ellipse(x - 3.4, y, 4.2, 2.4, -0.6, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(x + 3.4, y, 4.2, 2.4, 0.6, 0, Math.PI * 2); c.fill();
  }
  // Gulls settling for the night
  for (const [x, y, s] of [[150, 84, 1], [186, 66, 0.8], [330, 92, 0.9]]) {
    c.strokeStyle = 'rgba(240,230,214,.75)'; c.lineWidth = 2;
    c.beginPath(); c.arc(x - 6 * s, y, 6 * s, Math.PI * 1.15, Math.PI * 1.95); c.stroke();
    c.beginPath(); c.arc(x + 6 * s, y, 6 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
  }
}

function stall(c, x, deckY, w, stripe, cloth, wares) {
  const top = deckY - 116;
  line(c, x + 6, deckY, x + 6, top + 14, '#4a3220', 4.4);
  line(c, x + w - 6, deckY, x + w - 6, top + 14, '#4a3220', 4.4);
  // Striped scalloped awning
  for (let i = 0; i < 8; i++) {
    c.fillStyle = i % 2 ? cloth : stripe;
    const sx = x - 4 + (i * (w + 8)) / 8;
    c.beginPath();
    c.moveTo(sx, top + 16);
    c.lineTo(sx + (w + 8) / 8, top + 16);
    c.lineTo(sx + (w + 8) / 16, top - 8);
    c.closePath(); c.fill();
    c.beginPath(); c.arc(sx + (w + 8) / 16, top + 16, (w + 8) / 16, 0, Math.PI); c.fill();
  }
  // Counter + cloth front
  rr(c, x, deckY - 34, w, 34, 3); c.fillStyle = '#6b4630'; c.fill();
  c.fillStyle = stripe; c.fillRect(x, deckY - 34, w, 9);
  for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(255,255,255,.22)'; c.fillRect(x + 4 + i * (w / 6), deckY - 34, 3, 9); }
  // Wares
  if (wares === 'fruit') {
    const cols = ['#ff9e4d', '#e84a4a', '#ffd24d', '#9ed45a'];
    for (let r2 = 0; r2 < 2; r2++) for (let i = 0; i < 7; i++)
      disc(c, x + 14 + i * 13 + (r2 ? 6 : 0), deckY - 42 - r2 * 10, 6, cols[(i + r2) % 4]);
    crate(c, x + w - 34, deckY - 52, 28, 18, '#7a5230');
  } else if (wares === 'pots') {
    for (let i = 0; i < 4; i++) {
      const px = x + 16 + i * 26;
      poly(c, [[px - 8, deckY - 34], [px - 5, deckY - 52], [px + 5, deckY - 52], [px + 8, deckY - 34]], ['#2e7a78', '#c94f38', '#e8b64c', '#7a4a8c'][i]);
      rr(c, px - 6, deckY - 57, 12, 6, 2); c.fillStyle = '#4a3220'; c.fill();
    }
  } else {
    for (let i = 0; i < 3; i++) { // stacked cups + kettle
      const px = x + 16 + i * 24;
      rr(c, px - 7, deckY - 46, 14, 12, 2); c.fillStyle = '#f2e6cf'; c.fill();
      c.strokeStyle = '#b8432f'; c.lineWidth = 1.8; c.strokeRect(px - 7, deckY - 46, 14, 12);
    }
    disc(c, x + w - 18, deckY - 44, 10, '#31435f');
    poly(c, [[x + w - 26, deckY - 48], [x + w - 34, deckY - 56], [x + w - 22, deckY - 40]], '#31435f');
  }
  lantern(c, x + w / 2, top + 30, 9, '#ffb84d');
  // Vendor behind the counter + hanging dried goods under the awning
  person(c, x + w - 22, deckY - 30, 0.86, stripe, '#e8b48c', 'bun');
  for (let i = 0; i < 4; i++) {
    const hx = x + 14 + i * 17;
    line(c, hx, top + 18, hx, top + 34, 'rgba(30,20,14,.7)', 1.4);
    disc(c, hx, top + 39, 4.6, ['#e84a4a', '#ff9e4d', '#ffd24d', '#9ed45a'][i]);
    disc(c, hx, top + 48, 4, ['#ff9e4d', '#ffd24d', '#9ed45a', '#e84a4a'][i]);
  }
}
