// Seven countries, each a wrapping 160x160 voxel diorama built from 5x5 chunks.
import * as THREE from '../vendor/three.module.min.js';
import { Vox, mesh, col, WORLDMAT, MAT } from './vox.js';
import * as M from './models.js';

export const CH = 32, N = 5, TILE = CH * N, G = 64, VS = .5, FLY = 13.5;
export const wrapD = d => d - TILE * Math.round(d / TILE);
export const rngOf = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const WIN = '!#ffcf73', SNOW = '#eef2ff', INK = '#1a1230', RED = '#e4312b', GOLD = '#ffc53d';
const W2 = ['!#ffcf73', '!#ffcf73', '!#ffb35c', '#2e2a52'];

// ---------- props (all in half-unit cells, y0 = ground surface = 2) ----------
const P = {
  pine(v, x, z, h, snow = true, c = '#17694f') { v.box(x, 2, z, 2, 3, 2, '#5b3a26'); let r = Math.min(5, 2 + (h >> 2)); for (let y = 4; y < 4 + h; y++) { const k = (y - 4) / h, w = Math.max(0, Math.round(r * (1 - k) - ((y % 3) * .7))); v.box(x - w, y, z - w, 2 + 2 * w, 1, 2 + 2 * w, c); if (snow && y % 3 === 2) v.box(x - w, y, z - w, 2 + 2 * w, 1, 2 + 2 * w, SNOW); } if (snow) v.box(x, 4 + h, z, 2, 1, 2, SNOW); },
  xmas(v, x, z, h, rnd) { P.pine(v, x, z, h, false, '#12805a'); const cs = ['!#ff4a3a', '!#ffd34d', '!#4fd8ff', '!#ff7fd0']; for (let i = 0; i < h * 6; i++) { const y = 4 + (rnd() * h | 0), k = (y - 4) / h, w = Math.round(Math.min(5, 2 + (h >> 2)) * (1 - k)); const s = rnd() * 4 | 0, t = -w + (rnd() * (2 * w + 2) | 0); const X = s < 2 ? x + t : s === 2 ? x - w : x + 1 + w, Z = s < 2 ? (s ? z - w : z + 1 + w) : z + t; if (v.get(X, y, Z)) v.set(X, y, Z, cs[rnd() * 4 | 0]); } v.box(x - 1, 5 + h, z, 4, 1, 2, '!#ffe14d').box(x, 4 + h, z, 2, 3, 2, '!#ffe14d'); },
  palm(v, x, z, h) { for (let y = 0; y < h; y++) v.box(x + (y > h * .6 ? 1 : 0), 2 + y, z, 1, 1, 1, y % 2 ? '#a5764a' : '#8d6240'); x += 1; const y = 2 + h; for (let i = 1; i < 6; i++) { const d = i > 3 ? 1 : 0, c = i % 2 ? '#2f9e57' : '#3cb868'; v.box(x + i, y - d, z, 1, 1, 2, c).box(x - i, y - d, z, 1, 1, 2, c).box(x, y - d, z + i, 2, 1, 1, c).box(x, y - d, z - i, 2, 1, 1, c); } v.box(x, y, z, 1, 1, 1, '#2f9e57').set(x + 1, y - 1, z, '#8d5a30').set(x, y - 1, z + 1, '#8d5a30'); },
  puff(v, x, z, h, c, c2) { v.box(x, 2, z, 1, h, 1, '#6b4630'); v.ball(x + .5, h + 4, z + .5, 3.6, 2.8, 3.6, c); v.ball(x + 1, h + 5.4, z + .5, 2.2, 2, 2.2, c2 || c); },
  cactus(v, x, z, h) { const c = '#2f9464'; v.box(x, 2, z, 2, h, 2, c).box(x - 2, 2 + (h >> 1), z, 2, 1, 1, c).box(x - 2, 3 + (h >> 1), z, 1, 3, 1, c).box(x + 2, 4 + (h >> 1), z, 2, 1, 1, c).box(x + 3, 4 + (h >> 1), z, 1, 3, 1, c); },
  lamp(v, x, z, o, c = '!#ffdf8f') { v.box(x, 2, z, 1, 7, 1, INK).box(x - 1, 9, z - 1, 3, 1, 3, INK).box(x, 8, z, 1, 1, 1, c); o.pool(x, z, 7, '#ffb04a', .55); },
  car(v, x, z, ax, c) { if (ax) v.box(x, 3, z, 7, 2, 4, c).box(x + 1, 5, z, 4, 1, 4, '#bfe6ff').box(x + 1, 6, z, 4, 1, 4, c).box(x + 6, 3, z, 1, 1, 1, '!#fff3b0').box(x + 6, 3, z + 3, 1, 1, 1, '!#fff3b0').box(x, 3, z, 1, 1, 4, '!#ff3b2f').box(x + 1, 2, z, 1, 1, 4, INK).box(x + 5, 2, z, 1, 1, 4, INK); else v.box(x, 3, z, 4, 2, 7, c).box(x, 5, z + 1, 4, 1, 4, '#bfe6ff').box(x, 6, z + 1, 4, 1, 4, c).box(x, 3, z + 6, 1, 1, 1, '!#fff3b0').box(x + 3, 3, z + 6, 1, 1, 1, '!#fff3b0').box(x, 3, z, 4, 1, 1, '!#ff3b2f').box(x, 2, z + 1, 4, 1, 1, INK).box(x, 2, z + 5, 4, 1, 1, INK); },
  rick(v, x, z, ax) { const y = '#ffc81f', g = '#128a4a'; if (ax) v.box(x, 3, z, 6, 2, 3, g).box(x, 5, z, 1, 2, 3, g).box(x, 7, z, 5, 1, 3, y).box(x + 5, 3, z, 1, 3, 3, y).set(x + 5, 4, z + 1, '!#fff3b0').box(x + 1, 2, z, 1, 1, 3, INK).set(x + 5, 2, z + 1, INK); else v.box(x, 3, z, 3, 2, 6, g).box(x, 5, z, 3, 2, 1, g).box(x, 7, z, 3, 1, 5, y).box(x, 3, z + 5, 3, 3, 1, y).set(x + 1, 4, z + 5, '!#fff3b0').box(x, 2, z + 1, 3, 1, 1, INK).set(x + 1, 2, z + 5, INK); },
  snowman(v, x, z) { v.ball(x + 2.5, 4, z + 2.5, 2.6, 2.4, 2.6, '#fff').ball(x + 2.5, 8, z + 2.5, 1.9, 2, 1.9, '#fff').box(x + 1, 10, z + 1, 3, 2, 3, INK).box(x + 4, 8, z + 2, 2, 1, 1, '#ff8a1f').box(x + 1, 6, z + 1, 3, 1, 3, RED); },
  cane(v, x, z) { for (let y = 0; y < 7; y++) v.set(x, 2 + y, z, y % 2 ? RED : '#fff'); v.set(x + 1, 8, z, '#fff').set(x + 2, 8, z, RED).set(x + 2, 7, z, '#fff'); },
  windows(v, x, y, z, w, h, d, step, rnd) { for (let j = y; j < y + h - 1; j += step + 1) { for (let i = x + 1; i < x + w - 1; i += step) { const a = W2[rnd() * 4 | 0], b = W2[rnd() * 4 | 0]; v.box(i, j, z, 1, 2, 1, a).box(i, j, z + d - 1, 1, 2, 1, b); } for (let i = z + 1; i < z + d - 1; i += step) { const a = W2[rnd() * 4 | 0], b = W2[rnd() * 4 | 0]; v.box(x, j, i, 1, 2, 1, a).box(x + w - 1, j, i, 1, 2, 1, b); } } },
  chimney(v, x, z, y, o, c = '#9c4a3c', cap = SNOW) { v.box(x, y - 3, z, 4, 6, 4, c).box(x - 1, y + 3, z - 1, 6, 1, 6, cap || c).box(x + 1, y + 3, z + 1, 2, 1, 2, INK); o.house(x + 2, z + 2, y + 4); },
  // gabled house; ridge along x (ax=1) or z
  gable(v, x, z, w, d, h, wall, roof, o, rnd, { snow = false, trim = '#fff', ax = 1, chim = true, lights = true, over = 1 } = {}) {
    v.box(x, 2, z, w, h, d, wall); P.windows(v, x, 4, z, w, h - 1, d, 3, rnd);
    const dx = x + (w >> 1) - 1; v.box(dx, 2, z + d - 1, 3, 4, 1, '#7a2f24').set(dx + 2, 4, z + d - 1, GOLD).box(x + w - 1, 2, z + (d >> 1) - 1, 1, 4, 3, '#7a2f24');
    const half = (ax ? d : w) / 2 + over; let y = 2 + h, i = 0;
    for (; i < half; i++, y++) { if (ax) { const zz = z - over + i, dd = d + 2 * over - 2 * i; if (dd <= 0) break; v.box(x, y, Math.max(z, zz), w, 1, Math.min(d, dd), wall); v.box(x - over, y, zz, w + 2 * over, 1, 1, roof).box(x - over, y, zz + dd - 1, w + 2 * over, 1, 1, roof); if (snow) v.box(x - over, y + 1, zz, w + 2 * over, 1, 1, SNOW).box(x - over, y + 1, zz + dd - 1, w + 2 * over, 1, 1, SNOW); } else { const xx = x - over + i, ww = w + 2 * over - 2 * i; if (ww <= 0) break; v.box(Math.max(x, xx), y, z, Math.min(w, ww), 1, d, wall); v.box(xx, y, z - over, 1, 1, d + 2 * over, roof).box(xx + ww - 1, y, z - over, 1, 1, d + 2 * over, roof); if (snow) v.box(xx, y + 1, z - over, 1, 1, d + 2 * over, SNOW).box(xx + ww - 1, y + 1, z - over, 1, 1, d + 2 * over, SNOW); } }
    if (lights) { const L = ['!#ff5a48', '!#ffd34d', '!#53e08a', '!#5ac8ff']; for (let k = 0; k <= w + 1; k += 2) v.set(x - over + k, 1 + h, ax ? z + d - 1 + over : z + d + over - 1, L[(k >> 1) % 4]); for (let k = 0; k <= d + 1; k += 2) v.set(x + w - 1 + over, 1 + h, z - over + k, L[(k >> 1) % 4]); }
    o.pool(x + w / 2, z + d + 2, 9, '#ffa040', .55); o.pool(x + w + 2, z + d / 2, 9, '#ffa040', .55);
    if (chim) P.chimney(v, ax ? x + 2 : x + (w >> 1) - 5, ax ? z + (d >> 1) - 5 : z + 2, y - 2, o, '#9c4a3c', snow ? SNOW : '#6b3029');
  },
  flat(v, x, z, w, d, h, wall, o, rnd, { trim = '#fff', step = 3, chim = true, roof, cap = null } = {}) { v.box(x, 2, z, w, h, d, wall); P.windows(v, x, 5, z, w, h - 3, d, step, rnd); v.box(x - 1, 2 + h, z - 1, w + 2, 1, d + 2, trim).box(x, 3 + h, z, w, 1, d, roof || trim); v.box(x + (w >> 1) - 1, 2, z + d - 1, 3, 4, 1, INK); o.pool(x + w / 2, z + d + 2, 9, '#ffa040', .45); o.pool(x + w + 2, z + d / 2, 9, '#ffa040', .45); if (chim) P.chimney(v, x + (w >> 1) - 2, z + (d >> 1) - 2, h + 5, o, '#b5655a', cap || '#5a4a6a'); },
};

// four building lots per chunk
const LOTS = [[8, 8], [36, 8], [8, 36], [36, 36]];
const pick = (r, a) => a[r() * a.length | 0];
function roads(v, c, line) { v.box(0, 1, 0, 64, 1, 4, c).box(0, 1, 60, 64, 1, 4, c).box(0, 1, 0, 4, 1, 64, c).box(60, 1, 0, 4, 1, 64, c); if (line) for (let i = 2; i < 64; i += 8) v.box(i, 1, 0, 4, 1, 1, line).box(0, 1, i, 1, 1, 4, line); }
function speckle(v, r, n, cs, s = 5) { for (let i = 0; i < n; i++) v.box(r() * 64 | 0, 1, r() * 64 | 0, 1 + r() * s | 0, 1, 1 + r() * s | 0, pick(r, cs)); }

export const REGIONS = {
  canada: {
    ground: '#dfe6fb', light: { sky: '#9db8ff', gnd: '#5a5f9c', hemi: 2.0, sun: '#dfe8ff', sunI: 1.9, fog: '#26336f' }, snow: 1, tint: [.98, 1, 1.05],
    gen(v, cx, cz, r, o) {
      speckle(v, r, 40, ['#d3dcf8', '#eaf0ff', '#c9d4f4'], 8); roads(v, '#b9c4ea');
      if (cx === 2 && cz === 2) { v.box(10, 1, 14, 44, 1, 36, '#8fd0f0').box(31, 1, 14, 2, 1, 36, RED).box(20, 1, 14, 1, 1, 36, '#3f7cf4').box(43, 1, 14, 1, 1, 36, '#3f7cf4').box(9, 2, 13, 46, 2, 1, '#fff').box(9, 2, 50, 46, 2, 1, '#fff').box(9, 2, 13, 1, 2, 38, '#fff').box(54, 2, 13, 1, 2, 38, '#fff'); v.box(9, 2, 28, 1, 5, 8, RED).box(54, 2, 28, 1, 5, 8, RED); P.lamp(v, 7, 11, o); P.lamp(v, 57, 11, o); P.lamp(v, 7, 53, o); P.lamp(v, 57, 53, o); return; }
      LOTS.forEach(([x, z], i) => { const k = r(); if (k < .55) { P.gable(v, x + 2 + (r() * 3 | 0), z + 3, 14, 12, 7, pick(r, ['#9a5a34', '#a8653a', '#844a2c', '#b04a35']), '#5b3524', o, r, { snow: true, ax: i % 2 }); if (r() < .6) P.snowman(v, x + 17, z + 14); P.pine(v, x + 18, z + 2, 9); } else for (let n = 0; n < 7; n++) P.pine(v, x + 2 + (r() * 16 | 0), z + 2 + (r() * 16 | 0), 7 + (r() * 9 | 0)); });
      if (r() < .5) P.lamp(v, 30, 30, o); for (let n = 0; n < 3; n++) P.pine(v, 6 + (r() * 50 | 0), 28 + (r() * 6 | 0), 8);
    }
  },
  usa: {
    ground: '#d98a55', light: { sky: '#c9a4ff', gnd: '#a3504f', hemi: 2.0, sun: '#ffd9b0', sunI: 2.2, fog: '#5b2a63' }, snow: 0, tint: [1.04, 1, .98],
    gen(v, cx, cz, r, o) {
      speckle(v, r, 34, ['#e29a63', '#cf7d4a', '#dd9160'], 8); roads(v, '#5a4a6e', '#ffd34d');
      if (cx === 4 && cz === 2) { v.cylY(32, 32, 22, 1, 1, '#b9b4c6').cylY(32, 32, 18, 1, 1, '#8f8aa3').box(12, 1, 30, 40, 1, 4, GOLD).box(30, 1, 12, 4, 1, 40, GOLD).cylY(32, 32, 8, 1, 1, '#4a4460'); for (let y = 0; y < 34; y++) { v.box(8, 2 + y, 28, 1, 1, 1, RED).box(8, 2 + y, 35, 1, 1, 1, RED).box(13, 2 + y, 28, 1, 1, 1, RED).box(13, 2 + y, 35, 1, 1, 1, RED); if (y % 5 === 0) v.box(8, 2 + y, 28, 6, 1, 8, RED); } v.box(14, 28, 31, 8, 1, 2, RED).box(10, 36, 31, 2, 3, 2, '!#ff3b2f'); o.site('pad', 32, 32); P.lamp(v, 50, 12, o); P.lamp(v, 50, 52, o); return; }
      if ((cx === 1 && cz === 1) || (cx === 3 && cz === 3) || (cx === 1 && cz === 4) || (cx === 3 && cz === 0)) { v.box(12, 1, 12, 40, 1, 40, '#8b8f6a').box(14, 1, 14, 36, 1, 36, '#a5a97e'); for (let i = 12; i < 52; i += 4) v.box(i, 2, 11, 3, 2, 2, '#c9b07a').box(i, 2, 51, 3, 2, 2, '#c9b07a').box(11, 2, i, 2, 2, 3, '#c9b07a').box(51, 2, i, 2, 2, 3, '#c9b07a'); o.site('battery', 32, 30, 'us'); v.box(16, 2, 40, 10, 5, 8, '#6d7350').box(15, 7, 39, 12, 1, 10, '#565c3e').box(19, 8, 42, 2, 5, 2, INK); for (let i = -4; i < 5; i++) v.box(20 + i, 12 + Math.abs(i) / 2, 41, 1, 5 - Math.abs(i) / 2, 1, '#dfe4f2'); P.lamp(v, 46, 44, o, '!#ff5a48'); return; }
      LOTS.forEach(([x, z], i) => { const k = r(); if (k < .72) { P.gable(v, x + 1, z + 2, 16, 11, 6, pick(r, ['#ffd9a0', '#8fd6c6', '#ff9f8a', '#f6efe0', '#a9c4ff']), pick(r, ['#6d3b57', '#8a3f3a', '#445a86']), o, r, { ax: 1 }); v.box(x + 1, 1, z + 14, 20, 1, 7, '#5fae5a'); if (r() < .5) v.box(x + 3, 1, z + 15, 9, 1, 5, '!#2fc8d8').box(x + 2, 1, z + 14, 11, 1, 1, '#fff'); else { v.box(x + 14, 1, z + 13, 5, 1, 8, '#a59aae'); P.car(v, x + 14, z + 13, 0, pick(r, ['#e4312b', '#3f7cf4', '#19b5a5'])); } if (r() < .5) P.palm(v, x + 20, z + 3, 10); else P.cane(v, x + 13, z + 15); } else for (let n = 0; n < 4; n++) P.cactus(v, x + 2 + (r() * 16 | 0), z + 2 + (r() * 16 | 0), 5 + (r() * 5 | 0)); });
      P.lamp(v, 31, 6, o); P.car(v, 20 + (r() * 20 | 0), 60, 1, pick(r, ['#ffc53d', '#f6efe0', '#e4312b']));
    }
  },
  europe: {
    ground: '#a99bc4', light: { sky: '#b6b0ff', gnd: '#5a4a86', hemi: 1.9, sun: '#ffe3c8', sunI: 1.9, fog: '#372457' }, snow: 1, tint: [1.02, .99, 1.03],
    gen(v, cx, cz, r, o) {
      for (let i = 0; i < 64; i += 2) for (let j = (i >> 1) % 2 * 2; j < 64; j += 4) if (r() < .5) v.box(i, 1, j, 2, 1, 2, '#9c8db9'); roads(v, '#7b6da0');
      if (cz === 1) { v.box(0, 1, 24, 64, 1, 14, 0).box(0, 0, 24, 64, 1, 14, '#2f7fb8'); for (let i = 0; i < 9; i++) v.box(r() * 58 | 0, 0, 25 + r() * 12 | 0, 4, 1, 1, '#58a8d8'); v.box(0, 1, 23, 64, 2, 1, '#d8cfe8').box(0, 1, 38, 64, 2, 1, '#d8cfe8'); v.box(26, 2, 20, 12, 1, 22, '#c98d6b').box(26, 3, 20, 1, 2, 22, '#e9d8c0').box(37, 3, 20, 1, 2, 22, '#e9d8c0'); }
      if (cx === 2 && cz === 2) { v.cylY(32, 32, 24, 1, 1, '#c9bce0'); P.xmas(v, 31, 31, 26, r); o.pool(32, 32, 26, '#ff8a4a', .5); for (const [x, z] of [[10, 12], [46, 12], [10, 44], [46, 44]]) { v.box(x, 2, z, 8, 5, 6, '#8d5a30').box(x - 1, 7, z - 1, 10, 1, 8, RED).box(x + 1, 8, z, 6, 1, 6, '#fff').box(x + 1, 4, z + 5, 6, 2, 1, WIN); } return; }
      if ((cx === 0 && cz === 3) || (cx === 3 && cz === 0) || (cx === 4 && cz === 4)) { const b = '#3a59c8'; v.box(10, 1, 10, 44, 1, 44, '#cfd6f0'); for (const [x, z, w, d, h] of [[12, 12, 14, 38, 17], [12, 12, 38, 14, 21]]) { v.box(x, 2, z, w, h, d, '#7fb4e8'); for (let y = 4; y < h; y += 3) v.box(x, y, z, w, 1, d, '#e8f0ff'); P.windows(v, x, 5, z, w, h - 2, d, 3, r); v.box(x, 2 + h, z, w, 1, d, '#e8f0ff'); } v.cylY(40, 40, 10, 2, 1, b); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; v.box(39.5 + Math.cos(a) * 7, 3, 39.5 + Math.sin(a) * 7, 2, 1, 2, '!#ffd34d'); } o.site('hq', 40, 40); P.lamp(v, 52, 28, o); return; }
      LOTS.forEach(([x, z], i) => { if (cz === 1 && i < 4 && ((i < 2 && z + 16 > 23) || (i > 1 && z < 39))) z += i < 2 ? -3 : 4; const n = 2; for (let k = 0; k < n; k++) P.gable(v, x + k * 10, z + 2, 9, 13, 9 + (r() * 6 | 0), pick(r, ['#ffb59a', '#ffd98a', '#a8d8c0', '#f3a8c0', '#c8b8ff', '#ffe9d0']), pick(r, ['#8a3f3a', '#5a4678', '#a3503a']), o, r, { ax: 0, snow: true, over: 0, chim: k === 0 }); });
      P.lamp(v, 31, 6, o); P.lamp(v, 6, 31, o); if (r() < .7) P.puff(v, 32, 56, 4, '#3f8f6a', '#e8eeff');
    }
  },
  east: {
    ground: '#cbd8c8', light: { sky: '#a8e0e8', gnd: '#6a6a72', hemi: 1.9, sun: '#fff0c0', sunI: 2.1, fog: '#1f4a55' }, snow: 1, tint: [1.01, 1.02, .98],
    gen(v, cx, cz, r, o) {
      speckle(v, r, 40, ['#dbe5dc', '#bccbb6', '#e8efe8'], 9); roads(v, '#7f8a86');
      const f = (x, z, w, d) => { v.box(x, 1, z, w, 1, d, '#8a6a42'); for (let i = 0; i < w; i += 3) for (let j = 0; j < d; j += 2) { const h = 2 + (r() * 2 | 0); v.box(x + i, 2, z + j, 1, h, 1, '#4f9a45').box(x + i, 2 + h, z + j, 2, 1, 1, '#ffc81f'); } };
      if (cx === 1 && cz === 2) { v.box(10, 1, 10, 44, 1, 44, '#9aa3a0'); for (let i = 0; i < 3; i++) { const x = 11 + i * 14; v.box(x, 2, 14, 13, 9, 14, pick(r, ['#e0a94a', '#5aa3b0', '#d96f4a'])).box(x + 2, 2, 27, 9, 7, 1, i === 1 ? WIN : '#cfd6da').box(x - 1, 11, 13, 15, 1, 16, '#6b4b5a').box(x, 12, 14, 13, 1, 14, SNOW); } v.box(13, 2, 36, 14, 3, 4, '#a5764a').box(14, 5, 37, 3, 2, 2, '!#59e0ff').box(20, 5, 37, 3, 2, 2, INK).box(34, 2, 34, 4, 4, 4, '#a5764a').box(39, 2, 35, 4, 3, 4, '#b98a58').box(35, 6, 35, 3, 3, 3, '#a5764a'); o.pool(32, 34, 20, '#ff9a3a', .7); P.chimney(v, 30, 18, 14, o); o.site('garage', 30, 44); P.lamp(v, 8, 50, o); P.lamp(v, 54, 50, o); return; }
      if ((cx === 4 && cz === 0) || (cx === 4 && cz === 3) || (cx === 3 && cz === 1)) { v.box(14, 1, 14, 36, 1, 36, '#6f7a5e'); o.site('battery', 32, 32, 'ru'); for (let n = 0; n < 12; n++) { const x = r() < .5 ? 5 + r() * 6 | 0 : 53 + r() * 6 | 0; P.pine(v, x, 6 + (r() * 52 | 0), 9 + (r() * 8 | 0), true, '#2c5a48'); } v.box(16, 2, 44, 1, 14, 1, INK).box(17, 12, 44, 7, 3, 1, '#a3432f'); return; }
      LOTS.forEach(([x, z], i) => { const k = r(); if (k < .4) P.gable(v, x + 2, z + 3, 14, 12, 6, pick(r, ['#7fc4d8', '#ffe08a', '#f0f0e8', '#8fc48a']), pick(r, ['#a3503a', '#4f6a8a']), o, r, { snow: true, ax: i % 2 }); else if (k < .55) P.flat(v, x + 2, z + 3, 18, 10, 17, '#d8cdb8', o, r, { trim: '#b8a890', cap: SNOW }); else f(x, z, 20, 18); });
      P.lamp(v, 31, 6, o); P.puff(v, 31, 32, 5, '#8a9a5a');
    }
  },
  pyongyang: {
    ground: '#cfc6d6', light: { sky: '#ffc4dc', gnd: '#7a5a8a', hemi: 2.0, sun: '#ffe6c4', sunI: 2.0, fog: '#5a2f5c' }, snow: 0, tint: [1.03, 1, 1],
    gen(v, cx, cz, r, o) {
      for (let i = 0; i < 64; i += 8) for (let j = 0; j < 64; j += 8) if ((i + j) / 8 % 2) v.box(i, 1, j, 8, 1, 8, '#c2b7cc'); roads(v, '#9a90a8', '#f4f0f6');
      const flag = (x, z) => { v.box(x, 2, z, 1, 13, 1, '#e8e4ee').box(x + 1, 10, z, 6, 4, 1, RED).box(x + 1, 11, z, 6, 2, 1, '#c81f2a').box(x + 3, 11, z, 2, 2, 1, GOLD); };
      if ((cx + cz * 2) % 5 === 0 && !(cx === 2 && cz === 2) || (cx === 2 && cz === 4)) { v.box(4, 1, 4, 56, 1, 56, '#e0d6e0'); for (let i = 8; i < 60; i += 6) v.box(i, 1, 8, 1, 1, 48, '#c9bccb'); v.box(20, 2, 8, 24, 3, 6, '#c81f2a').box(20, 5, 8, 24, 1, 6, GOLD).box(28, 6, 9, 8, 6, 3, '#b8a48a').box(30, 12, 9, 4, 3, 3, '#b8a48a'); flag(10, 9); flag(52, 9); flag(10, 54); flag(50, 54); o.site('squad', 32, 34); o.pool(32, 34, 24, '#ff7a5a', .4); return; }
      if (cx === 2 && cz === 2) { for (let y = 0; y < 21; y++) { const w = 23 - y; v.box(32 - w, 2 + y, 30, 2 * w, 1, 4, y % 3 ? '#9fb8d0' : '#dfe8f4').box(30, 2 + y, 32 - w, 4, 1, 2 * w, y % 3 ? '#9fb8d0' : '#dfe8f4').box(32 - w / 2, 2 + y, 32 - w / 2, w, 1, w, '#86a0bc'); } v.box(31, 23, 31, 2, 4, 2, '!#ff4a3a'); return; }
      LOTS.forEach(([x, z], i) => { const h = 11 + (r() * 9 | 0), c = pick(r, ['#ff9fb0', '#8fe0c8', '#ffd08a', '#a8c0ff', '#ffb890', '#c8f0a8']); if (r() < .75) P.flat(v, x + 1, z + 2, 18, 11, h, c, o, r, { trim: '#fff', cap: '#fff' }); else { v.cylY(x + 10, z + 10, 8, 2, h, c); for (let y = 5; y < h; y += 3) v.cylY(x + 10, z + 10, 8, y, 1, '#fff'); P.chimney(v, x + 8, z + 8, h + 5, o, '#b5655a', '#fff'); } P.puff(v, x + 20, z + 18, 3, '#3f9a6a'); });
      P.lamp(v, 31, 6, o); if (r() < .5) flag(30, 32);
    }
  },
  bengaluru: {
    ground: '#c98a5e', light: { sky: '#d0b8ff', gnd: '#8a4a5a', hemi: 2.0, sun: '#ffdcb0', sunI: 2.1, fog: '#4a2560' }, snow: 0, tint: [1.03, 1, 1],
    gen(v, cx, cz, r, o) {
      speckle(v, r, 36, ['#b97a50', '#d69a6a', '#7aa04a', '#8fb255'], 6); roads(v, '#544a63');
      for (let i = 2; i < 58; i += 7) { if (r() < .75) (r() < .55 ? P.rick(v, i, 60, 1) : P.car(v, i, 60, 1, pick(r, ['#f6efe0', '#e4312b', '#3f7cf4']))); if (r() < .65) (r() < .55 ? P.rick(v, 60, i, 0) : P.car(v, 60, i, 0, pick(r, ['#f6efe0', '#19b5a5', '#ffc53d']))); }
      if (cz === 2) { for (let i = 6; i < 64; i += 16) v.box(i, 2, 29, 4, 11, 6, '#cfc8d8'); v.box(0, 13, 27, 64, 2, 10, '#e4deec').box(0, 15, 27, 64, 1, 1, '#8a5cf6').box(0, 15, 36, 64, 1, 1, '#8a5cf6'); if (cx % 2) { v.box(4, 15, 29, 54, 6, 6, '#8a5cf6').box(4, 21, 30, 54, 1, 4, '#f6efe0'); for (let i = 7; i < 56; i += 4) v.box(i, 17, 29, 2, 2, 6, WIN); } o.pool(32, 32, 14, '#b48aff', .4); LOTS.forEach(([x, z], i) => { P.flat(v, x + (i % 2) * 4, i < 2 ? 7 : 41, 16, 15, 8 + (r() * 5 | 0), pick(r, ['#ffb08a', '#ffe08a', '#8fd8d0', '#ff9fb8']), o, r); }); return; }
      if (cx === 3 && cz === 4) { v.box(8, 1, 8, 48, 1, 48, '#d8d0e4'); for (const [x, z, h] of [[12, 12, 19], [34, 14, 15], [14, 36, 13]]) { v.box(x, 2, z, 17, h, 15, '#7fe0e8'); for (let y = 4; y < h + 2; y += 3) v.box(x, y, z, 17, 1, 15, '#e8f8ff'); P.windows(v, x, 5, z, 17, h - 2, 15, 3, r); v.box(x, h + 2, z, 17, 1, 15, '#fff'); P.chimney(v, x + 6, z + 5, h + 5, o, '#b5655a', '#5a4a6a'); } v.box(36, 2, 38, 14, 6, 10, '#7b2ff7').box(36, 5, 48, 14, 2, 1, '!#c8ff3d'); o.site('depot', 43, 43); o.pool(43, 50, 12, '#c8ff3d', .5); return; }
      LOTS.forEach(([x, z], i) => { const k = r(); if (k < .8) { const h = 7 + (r() * 9 | 0), w = 14 + (r() * 5 | 0); P.flat(v, x + 1, z + 1, w, 14, h, pick(r, ['#ffb08a', '#ffe08a', '#8fd8d0', '#ff9fb8', '#b8a8ff', '#f6efe0']), o, r, { chim: r() < .8 }); v.cylY(x + 4.5, z + 4.5, 2, h + 4, 3, INK).cylY(x + 4.5, z + 11.5, 2, h + 4, 3, '#f0ecf6'); for (let y = 6; y < h; y += 4) v.box(x + 1 + w, y, z + 4, 1, 1, 8, '#fff').box(x + 4, y, z + 15, w - 6, 1, 1, '#fff'); } else for (let n = 0; n < 4; n++) P.palm(v, x + 3 + (r() * 14 | 0), z + 3 + (r() * 14 | 0), 9 + (r() * 5 | 0)); const t = r() < .6; P.puff(v, x + 20, z + 17, 5, t ? '#ff8fc4' : '#3fa060', t ? '#ffb8dc' : '#5abb70'); if (t) for (let n = 0; n < 8; n++) v.set(x + 16 + r() * 8, 2, z + 13 + r() * 8, '#ff8fc4'); });
      P.lamp(v, 31, 6, o);
    }
  },
  home: {
    ground: '#e8eeff', light: { sky: '#ffc8e0', gnd: '#6a78c8', hemi: 2.1, sun: '#ffd0a0', sunI: 2.3, fog: '#c25a86' }, snow: 1, tint: [1.04, .99, 1.01],
    gen(v, cx, cz, r, o) {
      v.box(0, 0, 0, 64, 2, 64, 0).box(0, 0, 0, 64, 1, 64, '#3a74c8'); for (let i = 0; i < 14; i++) v.box(r() * 60 | 0, 0, r() * 60 | 0, 5, 1, 1, '#5f9ae0');
      const floe = (x, z, rx, rz) => { v.ball(x, 1.4, z, rx, 1.4, rz, SNOW); for (let zz = z - rz | 0; zz < z + rz; zz++) for (let xx = x - rx | 0; xx < x + rx; xx++) if (((xx - x) / rx) ** 2 + ((zz - z) / rz) ** 2 < 1) v.set(xx, 1, zz, r() < .12 ? '#d6e0ff' : SNOW).set(xx, 0, zz, '#a8d4f4'); };
      if (cx === 2 && cz === 2) { v.box(2, 0, 2, 60, 2, 60, SNOW); P.gable(v, 18, 12, 28, 20, 11, RED, '#0f7a52', o, r, { snow: true, ax: 1 }); P.gable(v, 8, 38, 14, 12, 7, '#ffc53d', '#8a3f3a', o, r, { snow: true, ax: 0 }); P.gable(v, 42, 40, 14, 12, 7, '#8fd6c6', '#6d3b57', o, r, { snow: true, ax: 0 }); for (let y = 0; y < 18; y++) v.cylY(32, 46, 2, 2 + y, 1, (y >> 1) % 2 ? RED : '#fff'); v.ball(32, 22, 46, 3, 3, 3, '!#ffd34d'); for (let i = 6; i < 60; i += 8) P.cane(v, i, 57); P.pine(v, 8, 10, 16); P.pine(v, 52, 12, 18); o.site('pole', 32, 46); return; }
      LOTS.forEach(([x, z], i) => { const rx = 11 + r() * 6, rz = 11 + r() * 6, X = x + 10, Z = z + 10; floe(X, Z, rx, rz); const k = r(); if (k < .5) P.gable(v, X - 6, Z - 6, 13, 11, 6, pick(r, ['#ff9f8a', '#a9c4ff', '#ffd98a', '#8fd6c6']), pick(r, ['#8a3f3a', '#445a86', '#0f7a52']), o, r, { snow: true, ax: i % 2 }); else if (k < .75) { v.ball(X, 2, Z, 6, 6, 6, '#fff').box(X + 4, 2, Z - 2, 3, 3, 3, INK); P.pine(v, X - 9, Z - 3, 10); } else { P.pine(v, X - 3, Z - 3, 12); P.pine(v, X + 4, Z + 2, 9); P.snowman(v, X - 2, Z + 4); } });
    }
  },
};

const poolTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), k = g.createRadialGradient(32, 32, 0, 32, 32, 32); k.addColorStop(0, '#fff'); k.addColorStop(.4, 'rgba(255,255,255,.45)'); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
export const GLOWTEX = poolTex;
const poolMat = new THREE.MeshBasicMaterial({ map: poolTex, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });

export class World {
  constructor(id) {
    const def = REGIONS[id]; this.id = id; this.def = def; this.group = new THREE.Group(); this.chunks = []; this.houses = []; this.sites = [];
    const base = [...id].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7);
    for (let cz = 0; cz < N; cz++) for (let cx = 0; cx < N; cx++) {
      const v = new Vox(G, 44, G); v.noBottom = true; v.box(0, 0, 0, G, 2, G, def.ground);
      const r = rngOf(base + cx * 77 + cz * 1313), g = new THREE.Group(), pools = [];
      const X0 = cx * CH, Z0 = cz * CH;
      const o = {
        pool: (x, z, s, c, a) => pools.push([x * VS, z * VS, s * VS, new THREE.Color(c).multiplyScalar(a)]),
        house: (x, z, y) => this.houses.push({ x: X0 + x * VS, z: Z0 + z * VS, y: y * VS }),
        site: (kind, x, z, arg) => { const s = { kind, x: X0 + x * VS, z: Z0 + z * VS, arg, lx: x * VS, lz: z * VS, g }; this.sites.push(s); },
      };
      def.gen(v, cx, cz, r, o);
      const m = mesh(v, { scale: VS, origin: [0, 0, 0], maxRun: 16 });
      const add = (geo, mat, sh) => { if (!geo) return; geo.computeBoundingSphere(); const me = new THREE.Mesh(geo, mat); me.receiveShadow = sh; me.castShadow = sh; g.add(me); };
      add(m.solid, WORLDMAT, true); add(m.glow, MAT.glow, false);
      if (pools.length) {
        const p = [], uv = [], c = [], ix = []; pools.forEach(([x, z, s, k], i) => { for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { p.push(x + a * s, 1.06 + i * .002, z + b * s); uv.push(a / 2 + .5, b / 2 + .5); c.push(k.r, k.g, k.b); } const q = i * 4; ix.push(q, q + 2, q + 1, q, q + 3, q + 2); });
        const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); geo.setIndex(ix); const me = new THREE.Mesh(geo, poolMat); me.renderOrder = 1; g.add(me);
      }
      g.userData = { x: X0, z: Z0 }; this.chunks.push(g); this.group.add(g);
    }
    for (const s of this.sites) this.dress(s);
  }
  dress(s) {
    const put = (o, x, z, ry = 0) => { o.position.set(s.lx + x, 1, s.lz + z); o.rotation.y = ry; s.g.add(o); return o; };
    if (s.kind === 'battery') { s.a = put(M.battery(s.arg), 0, 0, -.5); }
    if (s.kind === 'squad') { s.men = []; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) s.men.push(put(M.soldier(), (i - 2.5) * 3.2, (j - 1) * 3.2, -.8)); }
    if (s.kind === 'garage') { put(M.engineer(), -6, -2, -.7); put(M.engineer(), 1, -1, -.9); put(M.engineer(), 7, 0, -.4); }
    if (s.kind === 'pad') { s.rocket = put(M.rocket(), 0, 0); }
  }
  // slide every chunk to the copy nearest the camera so the world never ends
  wrap(px, pz) { for (const g of this.chunks) { const u = g.userData; g.position.set(px + wrapD(u.x + CH / 2 - px) - CH / 2, 0, pz + wrapD(u.z + CH / 2 - pz) - CH / 2); } }
  dispose() { this.group.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
}
export const nearX = (x, p) => p + wrapD(x - p);
