// Level 2 — The Clockmaker's Loft, warm lamplight over a wall of clocks.
import { seeded, rr, disc, ring, line, poly, vGrad, glow, stars, lantern, bulbString, cat, crate, signText } from './paint-helpers.js';

function clockFace(c, x, y, r, hour, minute, rim = '#8a5a33', face = '#f7ead0') {
  disc(c, x, y, r + 3, rim);
  disc(c, x, y, r, face);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const big = i % 3 === 0;
    line(c, x + Math.sin(a) * (r - (big ? 7 : 4)), y - Math.cos(a) * (r - (big ? 7 : 4)),
      x + Math.sin(a) * (r - 2), y - Math.cos(a) * (r - 2), '#4a3220', big ? 2.2 : 1.2);
  }
  const ha = ((hour % 12) + minute / 60) / 12 * Math.PI * 2;
  const ma = minute / 60 * Math.PI * 2;
  line(c, x, y, x + Math.sin(ha) * r * 0.52, y - Math.cos(ha) * r * 0.52, '#33241a', Math.max(2.4, r * 0.11));
  line(c, x, y, x + Math.sin(ma) * r * 0.78, y - Math.cos(ma) * r * 0.78, '#33241a', Math.max(1.8, r * 0.07));
  disc(c, x, y, Math.max(2, r * 0.1), '#b8432f');
}

function gear(c, x, y, r, teeth, tone, hole = '#3d2c22') {
  c.fillStyle = tone;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    c.save();
    c.translate(x + Math.cos(a) * r, y + Math.sin(a) * r);
    c.rotate(a);
    c.fillRect(-2.4, -r * 0.22, r * 0.34, r * 0.44);
    c.restore();
  }
  disc(c, x, y, r, tone);
  disc(c, x, y, r * 0.62, hole);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.4;
    line(c, x, y, x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.95, tone, r * 0.24);
  }
  disc(c, x, y, r * 0.2, tone);
  disc(c, x, y, r * 0.09, '#241a12');
}

export function paintClockloft(c, v) {
  // Plaster wall + wainscot + floorboards
  c.fillStyle = vGrad(c, 0, 420, [[0, '#5e4038'], [0.62, '#6e4a3a'], [0.63, '#4a3226'], [1, '#33241a']]);
  c.fillRect(0, 0, 560, 420);
  const rnd = seeded(23);
  c.fillStyle = 'rgba(255,220,170,.05)';
  for (let i = 0; i < 60; i++) c.fillRect(rnd() * 560, rnd() * 260, 26 + rnd() * 60, 3);
  line(c, 0, 264, 560, 264, '#2e2018', 5);
  for (let x = 0; x < 560; x += 46) line(c, x, 420, x + 30, 332, 'rgba(20,12,6,.55)', 2.4);
  line(c, 0, 332, 560, 332, '#241a12', 4);

  // Arched window onto the harbour night (diff: left curtain drawn)
  rr(c, 34, 52, 128, 196, 58); c.fillStyle = '#1b2148'; c.fill();
  c.save();
  rr(c, 34, 52, 128, 196, 58); c.clip();
  c.fillStyle = vGrad(c, 52, 248, [[0, '#232a55'], [0.7, '#4a3560'], [1, '#a85a63']]);
  c.fillRect(34, 52, 128, 196);
  stars(c, 61, 34, 162, 170);
  disc(c, 128, 92, 15, '#f7e8bd'); disc(c, 137, 86, 12.5, '#2a2f5c');
  poly(c, [[34, 248], [34, 214], [84, 196], [130, 216], [162, 248]], '#211c3a');
  for (let i = 0; i < 8; i++) line(c, 44 + i * 14, 232 + (i % 3) * 5, 54 + i * 14, 232 + (i % 3) * 5, 'rgba(255,178,102,.6)', 1.8);
  // Curtains
  const curtain = (x, wdt, flip) => {
    c.fillStyle = '#8c3a5e';
    c.beginPath();
    c.moveTo(x, 48);
    c.quadraticCurveTo(x + wdt * flip, 140, x + wdt * 0.55 * flip, 252);
    c.lineTo(x, 252);
    c.closePath(); c.fill();
    c.strokeStyle = 'rgba(60,18,36,.55)'; c.lineWidth = 2;
    for (let i = 1; i < 4; i++) {
      c.beginPath();
      c.moveTo(x + (wdt * flip * i) / 4, 52);
      c.quadraticCurveTo(x + (wdt * flip * i) / 3.4, 150, x + (wdt * flip * i) / 6, 250);
      c.stroke();
    }
  };
  curtain(162, v.has('curtain') ? 26 : 34, -1);
  curtain(34, v.has('curtain') ? 62 : 26, 1);
  c.restore();
  rr(c, 34, 52, 128, 196, 58); c.strokeStyle = '#8a5a33'; c.lineWidth = 7; c.stroke();
  line(c, 98, 56, 98, 248, '#8a5a33', 5);
  line(c, 36, 152, 160, 152, '#8a5a33', 5);
  rr(c, 26, 246, 144, 10, 3); c.fillStyle = '#6b4630'; c.fill();
  // Plant on the sill
  poly(c, [[118, 246], [124, 228], [142, 228], [148, 246]], '#b8432f');
  for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) {
    c.strokeStyle = '#3e7a4a'; c.lineWidth = 3;
    c.beginPath(); c.moveTo(133, 230);
    c.quadraticCurveTo(133 + Math.sin(a) * 16, 212, 133 + Math.sin(a) * 24, 204 + Math.abs(a) * 10);
    c.stroke();
  }

  // Shelf of clocks (diff: one clock missing at 140,96)
  rr(c, 186, 122, 210, 9, 3); c.fillStyle = '#6b4630'; c.fill();
  line(c, 200, 131, 200, 142, '#4a3220', 4); line(c, 382, 131, 382, 142, '#4a3220', 4);
  clockFace(c, 212, 97, 23, 10, 8, '#7a4a2e');
  clockFace(c, 262, 101, 18, 10, 9, '#31435f', '#eef0e2');
  // The vanishing clock: third on the shelf, leaving a pale ring on the wall
  if (!v.has('shelfclock')) clockFace(c, 322, 96, 24, 10, 10, '#2e6e5e');
  else { ring(c, 322, 96, 24, 'rgba(255,230,190,.20)', 6); disc(c, 322, 76, 3, '#2e2018'); }
  // Parts jars at the shelf's right end
  for (const [x, col] of [[356, '#c9a44a'], [376, '#7ae0d4']]) {
    rr(c, x, 96, 15, 26, 4); c.fillStyle = col; c.globalAlpha = 0.85; c.fill(); c.globalAlpha = 1;
    rr(c, x + 2, 91, 11, 6, 2); c.fillStyle = '#4a3220'; c.fill();
    disc(c, x + 7, 110, 3.4, 'rgba(60,40,20,.7)');
  }

  // Wall gears (diff: great gear brass -> copper)
  gear(c, 308, 118 + 64, 30, 12, v.has('gear') ? '#c96a3a' : '#d9a84c', '#5e4038');
  gear(c, 248, 196, 19, 10, '#a8845c', '#5e4038');
  gear(c, 362, 200, 15, 9, '#8a6242', '#5e4038');
  gear(c, 308, 238, 12, 8, '#c9a44a', '#5e4038');

  // Grandfather clock (diff: 10:10 -> 4:35)
  rr(c, 448, 92, 76, 268, 8); c.fillStyle = '#4a2e1c'; c.fill();
  rr(c, 456, 100, 60, 252, 6); c.fillStyle = '#5e3a22'; c.fill();
  poly(c, [[444, 96], [486, 66], [528, 96]], '#3c2616');
  disc(c, 486, 66, 6, '#d9a84c');
  clockFace(c, 486, 140, 30, v.has('grandfather') ? 4 : 10, v.has('grandfather') ? 35 : 10, '#d9a84c');
  rr(c, 466, 188, 40, 118, 16); c.fillStyle = '#2e2018'; c.fill();
  c.strokeStyle = '#d9a84c'; c.lineWidth = 2.4; c.stroke();
  line(c, 486, 192, 486, 272, '#d9a84c', 2.6);
  disc(c, 486, 284, 13, '#d9a84c'); disc(c, 486, 284, 8, '#b8893a');
  line(c, 472, 196, 472, 252, '#8a6242', 3); line(c, 500, 196, 500, 252, '#8a6242', 3);
  disc(c, 472, 258, 6, '#8a6242'); disc(c, 500, 258, 6, '#8a6242');
  rr(c, 456, 330, 60, 16, 3); c.fillStyle = '#3c2616'; c.fill();

  // Calendar page (diff: 15 -> 16)
  rr(c, 404, 232, 48, 60, 3); c.fillStyle = '#f7ead0'; c.fill();
  c.fillStyle = '#b8432f'; c.fillRect(404, 232, 48, 15);
  signText(c, 'DEC', 428, 240, 11, '#fff3cf');
  signText(c, v.has('calendar') ? '16' : '15', 428, 266, 27, '#33241a');
  disc(c, 428, 228, 3.4, '#2e2018');

  // Workbench: top, legs, tools, lamp, teapot and cups (diff: one cup gone)
  rr(c, 176, 316, 248, 13, 3); c.fillStyle = '#7a5230'; c.fill();
  rr(c, 186, 329, 13, 62, 2); c.fillStyle = '#4a3220'; c.fill();
  rr(c, 398, 329, 13, 62, 2); c.fillStyle = '#4a3220'; c.fill();
  rr(c, 196, 352, 204, 8, 2); c.fillStyle = '#5e4030'; c.fill();
  // Desk lamp with warm pool of light
  glow(c, 232, 268, 92, 'rgba(255,196,96,.34)');
  line(c, 206, 316, 224, 272, '#2c3748', 5);
  line(c, 224, 272, 246, 262, '#2c3748', 5);
  poly(c, [[238, 248], [264, 256], [254, 278], [232, 268]], '#2e6e5e');
  disc(c, 248, 268, 5, '#ffe2a0');
  disc(c, 204, 317, 10, '#2c3748');
  // Open clock movement + scattered gears and screwdrivers
  ring(c, 292, 300, 17, '#d9a84c', 4);
  gear(c, 292, 300, 10, 8, '#c9a44a', '#6e4a3a');
  gear(c, 330, 308, 8, 8, '#a8845c', '#6e4a3a');
  gear(c, 262, 310, 7, 7, '#c96a3a', '#6e4a3a');
  for (const [x, a, col] of [[316, 0.5, '#b8432f'], [352, -0.4, '#31435f']]) {
    c.save(); c.translate(x, 312); c.rotate(a);
    rr(c, -16, -2.4, 20, 4.8, 2.4); c.fillStyle = col; c.fill();
    rr(c, 4, -1.2, 15, 2.4, 1.2); c.fillStyle = '#c9ccd4'; c.fill();
    c.restore();
  }
  // Teapot + two cups; the right cup is the vanishing one
  disc(c, 392, 300, 15, '#7a4a8c');
  poly(c, [[380, 296], [366, 286], [378, 306]], '#7a4a8c');
  c.strokeStyle = '#7a4a8c'; c.lineWidth = 4;
  c.beginPath(); c.arc(406, 298, 8, -1.1, 1.1); c.stroke();
  disc(c, 392, 284, 4, '#e8b64c');
  const cup = (x) => {
    rr(c, x - 9, 300, 18, 13, 3); c.fillStyle = '#f2e6cf'; c.fill();
    c.strokeStyle = '#b8432f'; c.lineWidth = 1.8; c.strokeRect(x - 9, 300, 18, 13);
    c.beginPath(); c.arc(x + 12, 306, 5, -1.2, 1.2); c.stroke();
    c.strokeStyle = 'rgba(255,244,214,.65)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x - 3, 296); c.quadraticCurveTo(x - 6, 288, x - 2, 282); c.stroke();
  };
  cup(322);
  if (!v.has('cup')) cup(356);
  else { c.strokeStyle = 'rgba(255,244,214,.35)'; c.lineWidth = 2; c.beginPath(); c.ellipse(356, 315, 13, 3.4, 0, 0, Math.PI * 2); c.stroke(); }

  // Bookshelf under the window (diff: one spine red -> blue)
  rr(c, 36, 282, 124, 9, 3); c.fillStyle = '#6b4630'; c.fill();
  const spines = ['#8c3a2c', '#2e6e5e', '#d9a84c', '#7a4a8c', '#31435f', '#b8432f', '#3e7a4a', '#c96a3a'];
  let bx = 44;
  spines.forEach((col, i) => {
    const wdt = 11 + (i % 3) * 2.4, hgt = 38 + (i % 4) * 4;
    const fill = i === 5 ? (v.has('book') ? '#2e5ec9' : '#d43a2e') : col;
    rr(c, bx, 282 - hgt, wdt, hgt, 2); c.fillStyle = fill; c.fill();
    c.fillStyle = 'rgba(255,243,207,.8)'; c.fillRect(bx + 2, 282 - hgt + 6, wdt - 4, 2.4);
    c.fillRect(bx + 2, 282 - 12, wdt - 4, 2.4);
    bx += wdt + 2.6;
  });
  // Leaning book + spectacles
  c.save(); c.translate(150, 282); c.rotate(0.32);
  rr(c, -6, -40, 12, 40, 2); c.fillStyle = '#5e4038'; c.fill(); c.restore();

  // Rug, sleeping cat, stool, crate of clock parts
  c.fillStyle = '#7a3049';
  c.beginPath(); c.ellipse(268, 398, 168, 19, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = '#d9a84c'; c.lineWidth = 2.4;
  c.beginPath(); c.ellipse(268, 398, 146, 14.5, 0, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i < 7; i++) {
    const x = 156 + i * 37;
    poly(c, [[x, 390], [x + 9, 398], [x, 406], [x - 9, 398]], i % 2 ? '#d9a84c' : '#2e7a78');
  }
  cat(c, 96, 402, 1.12, '#3a2c34');
  // A stack of clock crates beside the bench, gears spilling out
  crate(c, 330, 368, 44, 36, '#7a5230');
  crate(c, 338, 338, 34, 30, '#96683c');
  rr(c, 428, 356, 44, 9, 3); c.fillStyle = '#6b4630'; c.fill();
  line(c, 436, 365, 432, 396, '#4a3220', 4.4); line(c, 464, 365, 468, 396, '#4a3220', 4.4);
  crate(c, 176, 362, 42, 34, '#7a5230');
  gear(c, 197, 360, 11, 9, '#d9a84c', '#4a3226');

  // Hanging bulbs + paper lantern for the harbour thread
  bulbString(c, 170, 30, 430, 22, 24, 9, ['#ffca6a', '#ffb84d', '#ff8a6a']);
  line(c, 516, 0, 516, 34, '#2e2018', 2.4);
  lantern(c, 516, 52, 15, '#ff9e4d');
  // Framed harbour print on the wall
  rr(c, 404, 128, 34, 44, 2); c.fillStyle = '#2a2447'; c.fill();
  c.strokeStyle = '#d9a84c'; c.lineWidth = 3; c.stroke();
  disc(c, 428, 142, 5, '#f7e8bd');
  poly(c, [[408, 168], [420, 150], [430, 168]], '#e8915a');
  line(c, 408, 162, 434, 162, '#7ae0d4', 2);
}
