// Every actor in the game, hand-placed one voxel at a time. All face +x.
import { Vox, build } from './vox.js';

const INK = '#1a1230', SNOW = '#f4f7ff', RED = '#e4312b', GOLD = '#ffc53d', PINE = '#0f7a52';
export const DEER = [
  { name: 'Rudolph', cloth: '#e4312b' }, { name: 'Dasher', cloth: '#ffc53d' }, { name: 'Dancer', cloth: '#ff7fb0' },
  { name: 'Prancer', cloth: '#8a5cf6' }, { name: 'Vixen', cloth: '#19b5a5' }, { name: 'Comet', cloth: '#ff8a2b' },
  { name: 'Cupid', cloth: '#ff4d6d' }, { name: 'Donner', cloth: '#3f7cf4' }, { name: 'Blitzen', cloth: '#9ad43b' },
];
const A = { scale: .2, outline: .075 };

export function deer(cloth = RED, frame = 0, rudolph = false) {
  const v = new Vox(17, 17, 9), fur = '#a8683a', dark = '#7a4526', lite = '#e2b98a';
  v.box(3, 5, 2, 8, 4, 5, fur).box(3, 5, 3, 8, 1, 3, lite);           // body
  v.box(2, 7, 3, 1, 2, 3, SNOW).box(1, 8, 4, 1, 1, 1, SNOW);          // scut
  v.box(5, 6, 1, 4, 3, 1, cloth).box(5, 6, 7, 4, 3, 1, cloth).box(5, 9, 1, 4, 1, 7, cloth).box(5, 5, 1, 4, 1, 1, GOLD).box(5, 5, 7, 4, 1, 1, GOLD);
  v.box(9, 8, 3, 3, 4, 3, fur).box(11, 6, 3, 1, 3, 3, lite);          // neck
  v.box(10, 8, 2, 2, 1, 5, RED).box(12, 7, 4, 1, 1, 1, GOLD);         // collar, bell
  v.box(10, 11, 2, 5, 4, 5, fur).box(14, 11, 3, 2, 2, 3, lite);       // head
  if (rudolph) v.box(15, 12, 3, 2, 2, 3, '!#ff2a1f'); else v.box(16, 12, 4, 1, 1, 1, INK);
  v.box(12, 12, 1, 2, 2, 1, '#fff').box(12, 12, 7, 2, 2, 1, '#fff').set(13, 12, 1, INK).set(13, 12, 7, INK).set(13, 13, 1, INK).set(13, 13, 7, INK);
  v.set(15, 13, 2, '#fff').set(15, 13, 6, '#fff');
  v.box(9, 13, 1, 1, 1, 1, fur).box(9, 13, 7, 1, 1, 1, fur);           // ears
  const an = '#f1dcae';                                              // antlers
  v.sym(11, 15, 2, 1, 1, 1, an).sym(11, 15, 1, 1, 1, 1, an).sym(10, 15, 1, 1, 2, 1, an).sym(11, 16, 0, 2, 1, 1, an).sym(9, 16, 0, 1, 1, 1, an).sym(10, 16, 0, 1, 1, 1, an);
  const L = frame ? [[4, 0], [9, 0]] : [[2, -1], [11, 1]];
  for (const z of [2, 6]) for (const [x, s] of L) { v.box(x, 3, z, 2, 2, 1, dark); v.box(x + s * 2, 1, z, 2, 2, 1, dark); v.box(x + s * 2, 1, z, 2, 1, 1, INK); }
  return build(v, { ...A, origin: [8, 7, 4.5] });
}

export function sleigh(rowing = 0) {
  const v = new Vox(30, 25, 15);
  v.sym(3, 0, 2, 20, 1, 1, GOLD).sym(23, 1, 2, 2, 1, 1, GOLD).sym(25, 2, 2, 1, 3, 1, GOLD).sym(23, 5, 2, 2, 1, 1, GOLD).sym(2, 1, 2, 1, 2, 1, GOLD);
  for (const x of [6, 13, 19]) v.sym(x, 1, 2, 1, 2, 1, GOLD);
  v.box(3, 3, 1, 19, 3, 13, RED).box(2, 5, 1, 20, 2, 13, RED).box(20, 6, 1, 3, 4, 13, RED).box(22, 9, 1, 2, 3, 13, RED);
  v.box(1, 6, 1, 3, 7, 13, RED).box(0, 11, 1, 2, 3, 13, RED);
  v.box(5, 6, 3, 15, 1, 9, '#7a1420').box(5, 7, 1, 15, 1, 1, GOLD).box(5, 7, 13, 15, 1, 1, GOLD).box(23, 11, 1, 1, 1, 13, GOLD).box(0, 14, 1, 2, 1, 13, GOLD);
  for (const z of [0, 14]) v.box(8, 4, z, 2, 2, 1, SNOW).box(12, 4, z, 2, 2, 1, SNOW).box(16, 4, z, 2, 2, 1, SNOW);
  v.ball(6.5, 12, 7.5, 5.2, 6.5, 6, '#4f8f3a').ball(6.5, 12, 7.5, 3, 7, 3, '#5fa647').box(5, 18, 6, 3, 1, 3, GOLD).box(5, 19, 6, 3, 1, 3, '#5fa647');
  v.box(3, 17, 3, 3, 3, 3, '#3f7cf4').box(4, 17, 3, 1, 3, 3, GOLD).box(8, 16, 9, 3, 3, 3, '#ff7fb0').box(9, 16, 9, 1, 3, 3, SNOW).box(3, 16, 10, 3, 3, 3, '#ffc53d').box(4, 16, 10, 1, 3, 3, RED);
  // the big man
  v.ball(15, 11, 7.5, 4, 5, 4.6, '#d42420').box(12, 9, 3, 7, 1, 9, INK).box(18, 9, 6, 1, 1, 3, GOLD).box(18, 11, 7, 1, 4, 1, SNOW);
  v.box(12, 15, 4, 6, 5, 7, '#f6b795').box(17, 14, 4, 2, 3, 7, SNOW).box(13, 14, 4, 5, 2, 7, SNOW).box(18, 17, 4, 1, 1, 7, SNOW).box(18, 16, 7, 1, 1, 1, '#b7343c').box(18, 18, 7, 1, 1, 1, '#ff8d78');
  v.set(18, 19, 5, INK).set(18, 19, 9, INK).set(17, 19, 5, INK).set(17, 19, 9, INK).box(12, 15, 4, 2, 5, 7, SNOW);
  v.box(11, 20, 3, 8, 1, 9, SNOW).box(12, 21, 4, 6, 1, 7, RED).box(11, 22, 5, 6, 1, 5, RED).box(10, 23, 6, 4, 1, 3, RED).box(8, 21, 6, 3, 2, 3, SNOW);
  if (!rowing) v.sym(16, 11, 2, 5, 2, 2, '#d42420').sym(21, 11, 2, 1, 2, 2, SNOW).sym(22, 11, 2, 2, 2, 2, PINE);
  else if (rowing === 1) v.sym(15, 11, 1, 2, 2, 2, '#d42420').sym(15, 10, 0, 2, 2, 1, PINE).sym(12, 9, 0, 1, 1, 1, '#c98d4b');
  else v.sym(15, 14, 1, 2, 2, 2, '#d42420').sym(16, 16, 0, 2, 2, 1, PINE);
  return build(v, { ...A, origin: [13, 6, 7.5], outline: .09 });
}

export function goose(f = 0) {
  const v = new Vox(16, 11, 17), b = '#e2ab6e', bl = '#1c1a22';
  v.ball(6, 4, 8.5, 4.5, 2.6, 2.6, b).box(4, 2, 7, 5, 1, 3, '#fff6e4').box(1, 4, 7, 2, 1, 3, bl);
  v.box(9, 4, 8, 4, 2, 1, bl).box(10, 5, 8, 3, 1, 1, bl).box(12, 5, 7, 3, 3, 3, bl).box(12, 5, 7, 2, 1, 3, SNOW).box(15, 5, 8, 1, 1, 1, '#ff9d2b').set(14, 7, 7, '#ff3b2f').set(14, 7, 9, '#ff3b2f');
  const y = f ? 6 : 2;
  v.sym(4, 5, 4, 4, 1, 3, b).sym(4, y, 0, 4, 1, 4, '#c48b50').sym(3, y, 0, 1, 1, 3, bl);
  return build(v, { ...A, origin: [7, 4, 8.5] });
}

export function balloon() { // practice goose, vinyl
  const v = new Vox(16, 13, 13);
  v.ball(6, 4.5, 6.5, 5.4, 4, 4.6, '#ff7fb0').box(9, 6, 5, 3, 5, 3, '#ff7fb0').box(9, 9, 4, 4, 3, 5, '#ffb0d0').box(13, 9, 5, 2, 1, 3, GOLD).box(12, 10, 4, 1, 1, 1, INK).box(12, 10, 8, 1, 1, 1, INK).box(4, 4, 1, 3, 2, 1, SNOW).box(4, 4, 11, 3, 2, 1, SNOW).box(0, 5, 6, 1, 1, 1, GOLD);
  return build(v, { ...A, origin: [7, 4, 6.5] });
}
export function patriot() {
  const v = new Vox(20, 9, 9);
  v.cylX(4.5, 4.5, 2.5, 2, 13, '#f3f4fa').cylX(4.5, 4.5, 2.5, 5, 2, '#3355d8').cylX(4.5, 4.5, 2.5, 8, 1, RED);
  v.cylX(4.5, 4.5, 2, 15, 2, RED).cylX(4.5, 4.5, 1.1, 17, 2, RED).cylX(4.5, 4.5, 1.5, 0, 2, '#4a4660');
  v.box(1, 4, 0, 4, 1, 2, RED).box(1, 4, 7, 4, 1, 2, RED).box(1, 0, 4, 4, 2, 1, RED).box(1, 7, 4, 4, 2, 1, RED);
  for (const z of [1, 7]) v.box(11, 4, z, 2, 2, 1, '#fff').box(12, 4, z, 1, 2, 1, INK);
  v.box(11, 7, 3, 2, 1, 1, '#fff').box(11, 7, 5, 2, 1, 1, '#fff').set(12, 7, 3, INK).set(12, 7, 5, INK).box(10, 7, 3, 1, 1, 3, RED);
  v.box(12, 3, 1, 3, 1, 1, INK).box(12, 3, 7, 3, 1, 1, INK);
  return build(v, { ...A, origin: [9, 4.5, 4.5] });
}
export function s400() {
  const v = new Vox(30, 11, 11);
  v.cylX(5.5, 5.5, 3.5, 2, 20, '#5d6b52').cylX(5.5, 5.5, 3.5, 7, 2, '#3f4a38').cylX(5.5, 5.5, 3, 22, 3, '#a3432f').cylX(5.5, 5.5, 2, 25, 2, '#a3432f').cylX(5.5, 5.5, 1.1, 27, 2, INK).cylX(5.5, 5.5, 2.5, 0, 2, INK);
  v.box(1, 5, 0, 5, 1, 2, '#3f4a38').box(1, 5, 9, 5, 1, 2, '#3f4a38').box(1, 0, 5, 5, 2, 1, '#3f4a38').box(1, 9, 5, 5, 2, 1, '#3f4a38');
  v.box(16, 6, 1, 3, 2, 1, '#fff').box(16, 6, 9, 3, 2, 1, '#fff').box(18, 6, 1, 1, 1, 1, INK).box(18, 6, 9, 1, 1, 1, INK).box(15, 9, 3, 4, 1, 5, INK); // brow
  return build(v, { ...A, origin: [14, 5.5, 5.5] });
}
export function igla() {
  const v = new Vox(12, 5, 5);
  v.box(1, 1, 1, 8, 3, 3, '#6e8a3c').box(9, 1, 1, 1, 3, 3, GOLD).box(10, 2, 2, 2, 1, 1, RED).box(0, 2, 0, 2, 1, 5, '#465a28').box(0, 0, 2, 2, 5, 1, '#465a28').box(4, 1, 1, 1, 3, 3, RED);
  return build(v, { ...A, origin: [6, 2.5, 2.5], scale: .22 });
}
export function fpv() {
  const v = new Vox(15, 8, 15);
  v.box(5, 2, 6, 6, 3, 3, INK).box(4, 3, 6, 1, 1, 3, INK).box(6, 5, 6, 3, 2, 3, '#ffd34d').box(6, 1, 6, 4, 1, 3, '#8f99b8').box(11, 3, 7, 1, 1, 1, '!#ff4530').set(10, 4, 6, SNOW).set(10, 4, 8, SNOW);
  for (const [x, z] of [[2, 2], [12, 2], [2, 12], [12, 12]]) { v.set(x, 4, z, SNOW); v.box(x - 2, 5, z, 5, 1, 1, '#9fd8ff').box(x, 5, z - 2, 1, 1, 5, '#9fd8ff'); }
  for (let i = 0; i < 4; i++) v.set(2 + i, 3, 2 + i, INK).set(12 - i, 3, 2 + i, INK).set(2 + i, 3, 12 - i, INK).set(12 - i, 3, 12 - i, INK);
  return build(v, { ...A, origin: [7.5, 3, 7.5] });
}
export function courier() { // ZOOMKART ten-minute drone
  const v = new Vox(17, 15, 17), p = '#7b2ff7';
  v.box(4, 1, 4, 9, 8, 9, p).box(4, 6, 4, 9, 1, 9, '#c8ff3d').box(13, 3, 6, 1, 1, 5, SNOW).set(13, 5, 6, SNOW).set(13, 5, 10, SNOW).set(13, 4, 5, SNOW).set(13, 4, 11, SNOW);
  v.box(13, 7, 5, 1, 1, 2, INK).box(13, 7, 10, 1, 1, 2, INK).box(8, 9, 8, 1, 2, 1, INK).box(2, 10, 8, 13, 1, 1, INK).box(8, 10, 2, 1, 1, 13, INK);
  for (const [x, z] of [[2, 8], [14, 8], [8, 2], [8, 14]]) v.box(x - 2, 11, z, 5, 1, 1, '#d8ccff').box(x, 11, z - 2, 1, 1, 5, '#d8ccff');
  return build(v, { ...A, origin: [8.5, 6, 8.5] });
}
export function auto() { // flying auto-rickshaw, meter not working
  const v = new Vox(20, 17, 12), y = '#ffc81f', g = '#128a4a';
  v.box(2, 3, 1, 14, 4, 10, g).box(2, 7, 1, 5, 4, 10, g).box(1, 11, 0, 15, 2, 12, y).box(2, 13, 1, 13, 1, 10, y).box(15, 4, 3, 3, 4, 6, y).box(15, 8, 1, 1, 3, 1, INK).box(15, 8, 10, 1, 3, 1, INK).box(16, 8, 2, 1, 3, 8, '#bfe9ff');
  v.box(18, 6, 5, 1, 1, 2, '!#fff3b0').box(1, 5, 1, 1, 1, 2, '!#ff3b2f').box(1, 5, 9, 1, 1, 2, '!#ff3b2f').box(2, 1, 0, 4, 4, 2, INK).box(2, 1, 10, 4, 4, 2, INK).box(15, 0, 5, 4, 4, 2, INK).box(6, 7, 1, 8, 1, 10, y);
  v.box(11, 7, 5, 2, 4, 3, '#c9a06a').box(4, 8, 3, 3, 2, 6, '#5b2a1c');
  return build(v, { ...A, origin: [9, 7, 6], outline: .085 });
}
export function airliner() {
  const v = new Vox(48, 20, 44), w = '#f7f3ea', o = '#ff6b1a';
  v.cylX(8, 22, 5, 4, 36, w).cylX(8, 22, 4, 40, 3, w).cylX(8, 22, 2.5, 43, 2, w).cylX(8.5, 22, 3.5, 0, 4, w);
  v.box(41, 9, 19, 2, 2, 6, INK).box(43, 6, 21, 2, 1, 3, INK).sym(41, 7, 17, 1, 1, 1, INK);
  for (let x = 9; x < 39; x += 3) v.box(x, 9, 17, 1, 2, 1, '!#ffe9a8').box(x, 9, 26, 1, 2, 1, '!#ffe9a8');
  for (let i = 0; i < 17; i++) v.sym(24 - (i >> 1), 6, i < 17 ? 16 - i : 0, 9 - (i >> 2), 1, 1, i > 13 ? o : '#cfd5e6');
  v.box(0, 12, 21, 7, 8, 2, o).box(0, 12, 21, 2, 2, 2, w).box(3, 15, 20, 2, 2, 4, w).sym(1, 9, 13, 5, 1, 6, o).sym(23, 3, 7, 6, 3, 3, o).sym(28, 3, 7, 1, 3, 3, INK);
  v.box(8, 5, 17, 30, 1, 1, o).box(8, 5, 26, 30, 1, 1, o);
  return build(v, { scale: .27, outline: .1, origin: [22, 8, 22] });
}
export function rocket() {
  const v = new Vox(18, 62, 18), s = '#e9ecf5';
  v.cylY(9, 9, 6, 6, 38, s).cylY(9, 9, 6, 14, 2, GOLD).cylY(9, 9, 6, 28, 1, INK).cylY(9, 9, 6, 40, 2, GOLD).cylY(9, 9, 5, 44, 6, s).cylY(9, 9, 4, 50, 4, s).cylY(9, 9, 2.6, 54, 3, GOLD).cylY(9, 9, 1.2, 57, 3, GOLD).cylY(9, 9, 4.5, 3, 3, INK);
  for (const [x, z, w, d] of [[0, 8, 4, 2], [14, 8, 4, 2], [8, 0, 2, 4], [8, 14, 2, 4]]) v.box(x, 4, z, w, 11, d, GOLD).box(x, 4, z, w, 3, d, INK);
  for (const [x, y, z, w, d] of [[7, 32, 2, 4, 2], [7, 32, 14, 4, 2], [2, 32, 7, 2, 4], [14, 32, 7, 2, 4]]) v.box(x, y, z, w, 5, d, '!#7fe6ff');
  return build(v, { scale: .3, outline: .12, origin: [9, 0, 9] });
}
export function battery(kind = 'us') {
  const v = new Vox(26, 22, 16), c = kind === 'us' ? '#b59d6a' : '#5d6b52', d = kind === 'us' ? '#8c764a' : '#46523d';
  v.box(1, 3, 2, 24, 3, 12, d).box(18, 6, 2, 7, 6, 12, c).box(24, 9, 3, 1, 2, 10, '#9fd8ff').box(25, 6, 3, 1, 1, 2, '!#fff3b0').box(25, 6, 11, 1, 1, 2, '!#fff3b0');
  for (const x of [2, 7, 12, 20]) v.sym(x, 0, 1, 4, 4, 2, INK);
  if (kind === 'us') { for (let i = 0; i < 12; i++) v.box(2 + i, 7 + Math.floor(i * .75), 3, 5, 6, 10, c); for (const [y, z] of [[17, 4], [17, 9]]) v.box(17, y, z, 2, 3, 3, INK); v.box(8, 6, 6, 3, 3, 4, d); v.box(5, 11, 2, 3, 3, 1, SNOW).box(6, 12, 2, 1, 1, 1, RED); }
  else { v.sym(3, 6, 3, 4, 15, 4, c).sym(9, 6, 3, 4, 15, 4, c).sym(3, 20, 3, 4, 1, 4, '#a3432f').sym(9, 20, 3, 4, 1, 4, '#a3432f').box(2, 12, 2, 12, 1, 12, d); }
  return build(v, { scale: .24, outline: .08 });
}
export function soldier() {
  const v = new Vox(9, 14, 9), g = '#8a8f45';
  v.box(2, 0, 2, 2, 3, 2, INK).box(2, 0, 5, 2, 3, 2, INK).box(1, 3, 2, 4, 5, 5, g).box(1, 4, 2, 4, 1, 5, '#6b3f22').box(2, 8, 3, 3, 3, 3, '#eebd94').set(4, 9, 3, INK).set(4, 9, 5, INK).box(1, 11, 2, 5, 1, 5, g).box(2, 12, 2, 3, 1, 5, g).set(5, 11, 4, RED);
  v.box(1, 7, 7, 8, 2, 2, '#4f6130').box(8, 7, 7, 1, 2, 2, GOLD).box(3, 5, 7, 2, 2, 1, g);
  return build(v, { scale: .24, outline: .07, origin: [4, 0, 4] });
}
export function engineer() {
  const v = new Vox(9, 14, 9);
  v.box(2, 0, 2, 2, 3, 2, '#2f3a66').box(2, 0, 5, 2, 3, 2, '#2f3a66').box(1, 3, 2, 4, 5, 5, '#ff8a2b').box(2, 8, 2, 3, 4, 5, '#f1c19c').box(1, 11, 2, 3, 1, 5, '#6b3f22').box(4, 9, 2, 2, 2, 5, INK).box(5, 9, 3, 1, 1, 3, '!#59e0ff').box(5, 5, 3, 2, 2, 3, INK).set(6, 7, 3, SNOW);
  return build(v, { scale: .24, outline: .07, origin: [4, 0, 4] });
}
export function present(c = RED, r = GOLD) {
  const v = new Vox(7, 8, 7); v.box(0, 0, 0, 7, 6, 7, c).box(3, 0, 0, 1, 6, 7, r).box(0, 0, 3, 7, 6, 1, r).box(1, 6, 3, 2, 2, 1, r).box(4, 6, 3, 2, 2, 1, r);
  return build(v, { ...A, scale: .19, origin: [3.5, 3, 3.5] });
}
export function carrot() {
  const v = new Vox(18, 9, 9), o = '#ff8a1f';
  v.cylX(4.5, 4.5, 3, 5, 5, o).cylX(4.5, 4.5, 2.5, 10, 3, o).cylX(4.5, 4.5, 1.5, 13, 3, o).box(16, 4, 4, 1, 1, 1, o).box(3, 4, 4, 2, 1, 1, '#4fc04a').box(0, 5, 2, 4, 1, 1, '#4fc04a').box(0, 6, 4, 4, 1, 1, '#4fc04a').box(0, 5, 6, 4, 1, 1, '#4fc04a').box(7, 7, 3, 1, 1, 3, '#e06c0b').box(11, 6, 3, 1, 1, 3, '#e06c0b');
  return build(v, { ...A, origin: [8, 4.5, 4.5] });
}
export function eggnog() {
  const v = new Vox(12, 12, 9);
  v.cylY(4.5, 4.5, 4, 0, 9, '#dff1ff').cylY(4.5, 4.5, 3, 7, 3, '#fff2c9').box(3, 9, 3, 2, 1, 2, '#c98d4b').box(8, 2, 4, 3, 1, 1, '#dff1ff').box(10, 2, 4, 1, 5, 1, '#dff1ff').box(8, 6, 4, 3, 1, 1, '#dff1ff').box(0, 3, 0, 9, 2, 9, 0).cylY(4.5, 4.5, 4.4, 3, 2, RED).box(6, 9, 5, 1, 3, 1, RED);
  return build(v, { ...A, origin: [5, 5, 4.5] });
}
export function chute() {
  const v = new Vox(17, 12, 17);
  for (let y = 0; y < 6; y++) { const r = 8 - y * y * .22; v.cylY(8.5, 8.5, r, 5 + y, 1, y % 2 ? RED : SNOW); }
  v.cylY(8.5, 8.5, 6.5, 5, 1, 0); for (const [x, z] of [[2, 8], [14, 8], [8, 2], [8, 14]]) for (let i = 0; i < 5; i++) v.set(8 + (x - 8) * i / 5, i, 8 + (z - 8) * i / 5, INK);
  return build(v, { ...A, scale: .17, origin: [8.5, 0, 8.5] });
}
export function form() { // EU form 27-B, folded into a paper aeroplane
  const v = new Vox(16, 6, 13);
  for (let i = 0; i < 13; i++) { const w = Math.floor((13 - i) / 2); v.box(i, 4, 6 - w, 1, 1, w * 2 + 1, '#fffdf2'); v.box(i, 2, 6, 1, 2, 1, '#cfe0ff'); }
  v.box(2, 5, 3, 3, 1, 2, '#2647c9').box(2, 5, 8, 3, 1, 1, '#9aa3bd').box(6, 5, 7, 3, 1, 1, '#9aa3bd').box(1, 5, 10, 2, 1, 1, RED);
  return build(v, { ...A, origin: [6, 3, 6.5], scale: .22 });
}

// ---- portraits -------------------------------------------------------------
let RAW = null; const bust = (v) => RAW ? RAW(v) : build(v, { scale: .1, outline: .05, origin: [12, 0, 12] });
// the raw voxel grid behind a portrait, for puppets that need a separate head
export function rawBust(k) { RAW = v => v; const v = PORTRAIT[k](); RAW = null; return v; }
const face = (v, skin, y = 9) => { v.box(6, y, 6, 12, 12, 12, skin).box(10, y - 3, 9, 6, 3, 6, skin); return v; };
const eyes = (v, y, look = 0, lid) => { for (const z of [8, 13]) { v.box(18, y, z, 1, 3, 3, '#fff'); v.box(18, y, z + 1 + look, 1, 2, 1, INK); if (lid) v.box(18, y + 2, z, 1, 1, 3, lid); } return v; };
// things that have no business being at this altitude
const N = { scale: .24, outline: .08 };
export const NONSENSE = {
  cow() { const v = new Vox(20, 15, 10), w = '#fbf7ff'; v.box(3, 5, 1, 11, 6, 8, w).box(4, 7, 1, 3, 3, 1, INK).box(9, 5, 1, 3, 4, 1, INK).box(5, 6, 8, 4, 3, 1, INK).box(11, 8, 8, 2, 2, 1, INK).box(6, 10, 3, 4, 1, 3, INK).box(6, 4, 3, 3, 1, 4, '#ff9fb8'); v.sym(3, 0, 1, 2, 5, 2, w).sym(12, 0, 1, 2, 5, 2, w).sym(3, 0, 1, 2, 1, 2, INK).sym(12, 0, 1, 2, 1, 2, INK); v.box(13, 8, 2, 4, 5, 6, w).box(17, 8, 2, 2, 3, 6, '#ff9fb8').set(19, 9, 3, INK).set(18, 11, 3, INK).box(16, 11, 1, 1, 2, 1, '#fff').box(16, 11, 8, 1, 2, 1, '#fff').set(16, 11, 1, INK).set(16, 11, 8, INK).box(14, 13, 2, 1, 2, 1, '#e8c98a').box(14, 13, 7, 1, 2, 1, '#e8c98a').box(13, 7, 4, 1, 1, 2, GOLD).box(2, 6, 4, 1, 4, 1, w); return build(v, { ...N, origin: [10, 6, 5] }); },
  duck() { const v = new Vox(18, 18, 15), y = '#ffd21f'; v.ball(8, 5, 7.5, 7.5, 5.2, 6.6, y).ball(11.5, 12, 7.5, 4.6, 4.6, 4.6, y).box(15, 10, 5, 3, 2, 5, '#ff8a1f').box(15, 13, 4, 1, 2, 2, INK).box(15, 13, 9, 1, 2, 2, INK).box(0, 7, 5, 2, 2, 5, y).sym(4, 5, 0, 6, 3, 2, '#f0b400'); return build(v, { ...N, scale: .27, origin: [9, 7, 7.5] }); },
  chair() { const v = new Vox(17, 30, 15); for (const [x, y, z, c] of [[4, 23, 4, RED], [11, 24, 5, '#3f7cf4'], [7, 26, 10, GOLD], [12, 22, 11, '#ff7fb0'], [3, 21, 10, '#19b5a5']]) { v.ball(x + .5, y, z + .5, 3.2, 3.8, 3.2, c); for (let i = 0; i < 9; i++) v.set(x + (8 - x) * i / 9, y - 4 - i * .9, z + (7 - z) * i / 9, INK); } v.box(4, 3, 3, 8, 1, 9, '#2fae6a').box(3, 4, 3, 1, 8, 9, '#2fae6a').box(5, 3, 3, 1, 1, 9, SNOW).box(8, 3, 3, 1, 1, 9, SNOW).box(4, 0, 3, 1, 3, 1, '#cfd5e6').box(11, 0, 3, 1, 3, 1, '#cfd5e6').box(4, 0, 11, 1, 3, 1, '#cfd5e6').box(11, 0, 11, 1, 3, 1, '#cfd5e6'); v.box(4, 4, 5, 3, 5, 5, '#ff8a2b').box(7, 4, 5, 5, 2, 2, '#3f62a8').box(7, 4, 8, 5, 2, 2, '#3f62a8').box(4, 9, 5, 4, 4, 5, '#f1c19c').box(4, 12, 5, 4, 1, 5, '#6b3f22').set(8, 11, 6, INK).set(8, 11, 8, INK).box(8, 9, 6, 1, 1, 3, '#6b3f22').box(9, 6, 11, 2, 3, 2, GOLD); return build(v, { ...N, origin: [8, 9, 7.5] }); },
  nan() { const v = new Vox(16, 17, 20), s = '#8a5cf6'; v.box(1, 2, 0, 4, 9, 20, s).box(5, 2, 0, 8, 4, 20, s).box(5, 2, 0, 8, 6, 3, '#7446dc').box(5, 2, 17, 8, 6, 3, '#7446dc').box(6, 6, 4, 6, 1, 6, '#a98aff').box(6, 6, 10, 6, 1, 6, '#a98aff').sym(2, 0, 1, 2, 2, 2, '#6b3f22').sym(11, 0, 1, 2, 2, 2, '#6b3f22'); v.box(5, 6, 6, 5, 6, 7, '#ff7fb0').box(10, 6, 7, 3, 2, 5, '#19b5a5').box(5, 12, 7, 5, 4, 5, '#f5c4a4').box(4, 13, 6, 4, 4, 7, '#eef0fa').box(10, 13, 7, 1, 2, 2, INK).box(10, 13, 10, 1, 2, 2, INK).box(10, 12, 9, 1, 1, 1, RED).box(10, 8, 6, 1, 2, 7, GOLD).box(11, 9, 6, 1, 1, 1, SNOW).box(11, 9, 12, 1, 1, 1, SNOW); return build(v, { ...N, origin: [8, 7, 10] }); },
  witch() { const v = new Vox(24, 21, 13), g = '#2a1c4a'; v.box(2, 5, 6, 19, 1, 1, '#a5764a').box(0, 4, 5, 4, 3, 3, GOLD).box(0, 3, 4, 2, 5, 5, '#d9a02b'); v.box(9, 6, 4, 5, 6, 5, g).box(12, 4, 4, 2, 3, 1, g).box(12, 4, 8, 2, 3, 1, g).box(13, 3, 4, 2, 1, 1, RED).box(13, 3, 8, 2, 1, 1, RED).box(14, 9, 5, 4, 1, 1, g).box(14, 9, 7, 4, 1, 1, g).box(10, 12, 4, 4, 4, 5, '#7fd06a').box(14, 13, 6, 2, 1, 1, '#7fd06a').set(14, 14, 5, INK).set(14, 14, 7, INK).box(9, 12, 3, 2, 4, 7, '#ff8a2b').box(8, 16, 2, 8, 1, 9, g).box(9, 17, 4, 5, 2, 5, g).box(9, 17, 4, 5, 1, 5, '#ff8a2b').box(9, 19, 5, 3, 1, 3, g).box(8, 20, 6, 2, 1, 1, g); return build(v, { ...N, origin: [11, 9, 6.5] }); },
};
export function beans() { const v = new Vox(12, 14, 12); v.cylY(6, 6, 4.6, 0, 10, '#19b5a5').cylY(6, 6, 4.8, 0, 1, '#cfd5e6').cylY(6, 6, 4.8, 9, 1, '#cfd5e6').cylY(6, 6, 4.7, 3, 4, SNOW).cylY(6, 6, 3.6, 9, 2, '#d9622b'); for (const [x, z] of [[4, 4], [7, 5], [5, 8], [8, 8]]) v.box(x, 11, z, 2, 1, 1, '#f08a4a'); v.box(10, 4, 5, 1, 2, 2, '#d9622b').box(5, 4, 10, 2, 2, 1, '#d9622b').box(1, 10, 3, 1, 4, 6, '#cfd5e6'); return build(v, { ...A, origin: [6, 5, 6] }); }
export const PORTRAIT = {
  dewey() { const v = new Vox(26, 30, 24), s = '#f3c7a6'; v.box(5, 0, 2, 13, 8, 20, '#5b7fc0').box(18, 0, 10, 1, 8, 4, '#dfe8ff').box(18, 4, 4, 1, 1, 5, GOLD); face(v, s, 8); eyes(v, 14); v.box(4, 17, 5, 9, 6, 14, '#c8642a').box(5, 20, 5, 13, 3, 14, '#c8642a').box(16, 22, 8, 3, 2, 8, '#c8642a'); v.box(18, 17, 7, 1, 1, 3, '#9a4a1c').box(18, 18, 14, 1, 1, 3, '#9a4a1c').box(18, 12, 11, 2, 2, 2, s).box(18, 10, 10, 1, 1, 4, '#9c3a3a').set(18, 12, 7, '#e09a70').set(18, 11, 8, '#e09a70').set(18, 12, 16, '#e09a70'); v.box(8, 11, 2, 6, 7, 4, INK).box(8, 11, 18, 6, 7, 4, INK).box(9, 23, 3, 3, 1, 18, INK).box(9, 18, 3, 3, 5, 1, INK).box(9, 18, 20, 3, 5, 1, INK).box(13, 9, 2, 8, 1, 1, INK).box(20, 9, 2, 2, 2, 4, INK); return bust(v); },
  aide() { const v = new Vox(26, 30, 24), s = '#8a5a3c'; v.box(4, 0, 2, 15, 8, 20, '#3d4a3a').box(19, 0, 10, 1, 8, 4, SNOW).box(19, 0, 11, 1, 6, 2, INK); for (let y = 1; y < 6; y += 2) for (let z = 3; z < 9; z += 2) v.box(19, y, z, 1, 1, 1, [GOLD, RED, '#3f7cf4'][(y + z) % 3]); v.box(5, 7, 2, 12, 1, 4, GOLD).box(5, 7, 18, 12, 1, 4, GOLD); face(v, s, 8); eyes(v, 14); v.box(5, 18, 6, 13, 3, 12, '#1c1416').box(18, 17, 7, 1, 1, 4, INK).box(18, 17, 13, 1, 1, 4, INK).box(18, 12, 11, 2, 2, 2, s).box(18, 10, 10, 1, 1, 4, '#5c2622'); return bust(v); },
  potus() { const v = new Vox(28, 34, 24), s = '#f0c4a2'; for (let z = 2; z < 22; z += 2) v.box(4, 0, z, 15, 8, 1, '#dfe8ff').box(4, 0, z + 1, 15, 8, 1, '#5b8fe0'); v.box(19, 0, 10, 1, 8, 4, '#dfe8ff').box(19, 1, 11, 1, 1, 1, GOLD).box(19, 4, 11, 1, 1, 1, GOLD).box(18, 7, 6, 2, 1, 5, '#dfe8ff').box(18, 7, 13, 2, 1, 5, '#dfe8ff'); v.box(6, 8, 5, 12, 12, 14, s).box(7, 7, 5, 13, 5, 14, s).box(20, 8, 11, 1, 2, 2, '#d8a582'); eyes(v, 15, 0, '#c99470'); v.box(18, 18, 6, 2, 1, 5, '#3a3a44').box(18, 18, 13, 2, 1, 5, '#3a3a44').box(18, 13, 11, 3, 3, 2, s).box(19, 10, 8, 1, 1, 8, '#a04a44').box(5, 12, 4, 7, 7, 16, '#55565f'); v.box(4, 20, 4, 16, 2, 16, SNOW).box(5, 22, 5, 14, 3, 14, '#3f7cf4').box(5, 25, 6, 11, 2, 12, '#3f7cf4').box(3, 26, 8, 8, 2, 8, '#3f7cf4').box(1, 23, 9, 4, 4, 5, '#3f7cf4').box(0, 19, 9, 4, 4, 5, SNOW); return bust(v); },
  mrs() { const v = new Vox(26, 30, 24), s = '#f5c4a4', h = '#eef0fa'; v.box(5, 0, 2, 13, 8, 20, RED).box(18, 0, 10, 1, 8, 4, SNOW).box(4, 6, 3, 15, 2, 18, SNOW).box(18, 3, 4, 1, 2, 5, GOLD); face(v, s, 8); v.box(4, 9, 4, 8, 12, 16, h).box(5, 19, 5, 14, 3, 14, h).ball(8, 24, 12, 4.5, 4, 4.5, h); eyes(v, 14, 0, '#d9a184'); for (const z of [7, 13]) v.box(18, 13, z, 1, 1, 4, '#ff9d8d').box(19, 13, z, 1, 1, 4, GOLD); v.box(18, 11, 9, 1, 1, 6, '#c8323c').box(18, 12, 9, 1, 1, 1, '#c8323c').box(18, 12, 14, 1, 1, 1, '#c8323c'); v.box(4, 19, 4, 16, 2, 16, '#6b3f22').box(19, 18, 5, 2, 4, 6, INK).box(19, 18, 13, 2, 4, 6, INK).box(20, 19, 6, 1, 2, 4, '!#9fe8ff').box(20, 19, 14, 1, 2, 4, '!#9fe8ff'); return bust(v); },
  santa() { const v = new Vox(26, 30, 24), s = '#f6b795'; v.box(4, 0, 2, 16, 7, 20, RED).box(19, 0, 10, 1, 7, 4, SNOW); face(v, s, 7); eyes(v, 14); v.box(17, 5, 5, 4, 8, 14, SNOW).box(5, 6, 5, 13, 7, 14, SNOW).box(20, 12, 7, 2, 2, 10, SNOW).box(21, 10, 10, 1, 1, 4, '#b7343c').box(18, 13, 10, 3, 3, 4, '#ff8d78').box(4, 19, 4, 16, 3, 16, SNOW).box(5, 22, 5, 14, 3, 14, RED).box(5, 25, 7, 10, 2, 10, RED).box(3, 27, 9, 6, 1, 6, RED).box(1, 23, 8, 4, 4, 5, SNOW); v.box(18, 17, 7, 1, 1, 4, SNOW).box(18, 17, 13, 1, 1, 4, SNOW); return bust(v); },
  goose() { const v = new Vox(28, 30, 24), b = '#1c1a22'; v.ball(10, 3, 12, 10, 8, 10, '#8a7a68').box(7, 4, 8, 8, 14, 8, b).box(5, 15, 6, 14, 11, 12, b).box(6, 15, 5, 8, 6, 14, SNOW).box(19, 17, 8, 6, 2, 8, '#ff9d2b').box(19, 19, 9, 5, 2, 6, '#ffb347').box(19, 19, 8, 2, 1, 8, '#e3581b'); for (const z of [6, 14]) v.box(19, 21, z, 1, 3, 4, '#ff3b2f').box(19, 21, z + (z < 10 ? 2 : 1), 1, 2, 1, INK).box(19, 24, z, 2, 1, 4, b); v.box(17, 26, 8, 2, 1, 8, b); return bust(v); },
  norad() { const v = new Vox(26, 30, 24), s = '#a86b45'; v.box(5, 0, 2, 13, 8, 20, '#3f62a8').box(18, 0, 10, 1, 8, 4, SNOW).box(18, 1, 11, 1, 6, 2, INK).box(18, 4, 3, 1, 2, 5, GOLD).box(18, 2, 3, 1, 1, 5, RED); face(v, s, 8); v.box(4, 9, 4, 8, 10, 16, '#241a1c'); v.box(18, 14, 6, 1, 4, 5, INK).box(18, 14, 13, 1, 4, 5, INK).box(18, 16, 6, 1, 1, 12, INK).box(18, 16, 8, 1, 1, 1, '#9fd8ff').box(18, 16, 15, 1, 1, 1, '#9fd8ff').box(18, 10, 10, 1, 1, 5, '#8c2435').box(18, 12, 11, 2, 2, 2, s); v.box(4, 20, 4, 16, 2, 16, '#2c4680').box(3, 22, 3, 17, 4, 18, '#3f62a8').box(20, 20, 6, 3, 1, 12, INK).box(20, 22, 10, 1, 3, 4, GOLD).box(8, 12, 2, 6, 6, 3, INK).box(12, 11, 2, 9, 1, 1, INK).box(20, 10, 3, 2, 2, 3, INK); return bust(v); },
  baron() { const v = new Vox(26, 30, 24), s = '#f1c6a8'; v.box(4, 0, 2, 15, 8, 20, '#dfe4f2').box(19, 5, 8, 1, 3, 8, GOLD).box(19, 1, 4, 1, 3, 4, RED).box(19, 1, 15, 1, 2, 4, '!#7fe6ff'); face(v, s, 9); eyes(v, 15, 0, '#b98062'); v.box(18, 13, 11, 3, 3, 2, s).box(18, 12, 6, 2, 1, 12, '#c4541f').box(18, 13, 5, 2, 1, 2, '#c4541f').box(18, 13, 17, 2, 1, 2, '#c4541f').box(18, 14, 13, 1, 5, 5, 0).box(18, 14, 13, 1, 5, 5, GOLD).box(18, 15, 14, 1, 3, 3, '#fff').box(18, 15, 15, 1, 2, 1, INK); v.box(3, 8, 3, 18, 1, 18, GOLD).box(4, 20, 4, 17, 1, 17, INK).box(6, 21, 6, 12, 8, 12, INK).box(6, 22, 6, 12, 2, 12, RED); return bust(v); },
  ingrid() { const v = new Vox(26, 30, 24), s = '#f5cdb2'; v.box(5, 0, 2, 13, 8, 20, '#2647c9').box(18, 0, 9, 1, 8, 6, SNOW).box(18, 5, 10, 1, 2, 4, GOLD); face(v, s, 8); v.box(4, 9, 4, 7, 12, 16, '#d9d3cb').box(5, 19, 5, 14, 3, 14, '#d9d3cb').ball(9, 24, 12, 4, 4, 4, '#d9d3cb'); eyes(v, 14, 0, '#c99a80'); for (const z of [7, 13]) { v.box(19, 13, z, 1, 5, 5, RED); v.box(19, 14, z + 1, 1, 3, 3, 0); v.box(18, 14, z + 1, 1, 3, 3, '#fff'); v.box(18, 14, z + 2, 1, 2, 1, INK); } v.box(19, 15, 12, 1, 1, 1, RED).box(18, 10, 10, 1, 1, 4, '#9c2b3a').box(19, 1, 17, 5, 3, 4, '#7a4526').box(20, 4, 18, 3, 4, 2, '#7a4526').box(19, 0, 17, 5, 1, 4, RED); return bust(v); },
  taras() { const v = new Vox(26, 30, 24), s = '#efbf9b', h = '#ff8a2b'; v.box(4, 0, 2, 15, 8, 20, h).box(19, 0, 7, 1, 6, 1, SNOW).box(19, 0, 16, 1, 6, 1, SNOW); face(v, s, 8); v.box(3, 7, 4, 7, 15, 16, h).box(3, 20, 4, 14, 3, 16, h); eyes(v, 14); v.box(18, 13, 8, 1, 1, 3, '#9a6a80').box(18, 13, 13, 1, 1, 3, '#9a6a80').box(17, 7, 6, 2, 4, 12, '#5b3520').box(19, 9, 10, 1, 1, 4, '#fff').box(17, 18, 5, 3, 4, 14, INK).box(20, 19, 6, 1, 2, 5, '!#59e0ff').box(20, 19, 13, 1, 2, 5, '!#59e0ff').box(20, 1, 1, 4, 6, 5, SNOW).box(21, 6, 2, 2, 1, 3, '#4a2612').box(20, 3, 1, 4, 1, 5, '#3f7cf4'); return bust(v); },
  spokesman() { const v = new Vox(28, 30, 24), s = '#ecc3a6'; v.box(4, 0, 2, 15, 8, 20, '#4b5068').box(19, 0, 9, 1, 8, 6, SNOW).box(19, 0, 11, 1, 7, 2, '#a3432f'); face(v, s, 8); eyes(v, 14, 1, '#b98a70'); v.box(18, 17, 7, 1, 1, 4, '#6b6675').box(18, 18, 13, 1, 1, 4, '#6b6675').box(18, 12, 11, 8, 2, 2, s).box(26, 12, 11, 1, 2, 2, '#ff8d78').box(18, 10, 9, 1, 1, 6, '#8c4a44'); v.box(4, 19, 3, 16, 5, 18, '#6d5a4c').box(4, 13, 2, 7, 7, 3, '#6d5a4c').box(4, 13, 19, 7, 7, 3, '#6d5a4c').box(5, 24, 5, 13, 2, 14, '#58483d').box(24, 0, 6, 1, 4, 1, INK).box(23, 4, 5, 3, 3, 3, INK).box(24, 0, 16, 1, 3, 1, INK).box(23, 3, 15, 3, 3, 3, '#a3432f'); return bust(v); },
  sergeant() { const v = new Vox(26, 30, 26), s = '#efc199', g = '#8a8f45'; v.box(4, 0, 2, 15, 8, 20, g); for (let y = 0; y < 7; y += 2) for (let z = 3; z < 21; z += 2) if (z < 10 || z > 13) v.box(19, y, z, 1, 1, 1, [GOLD, RED, GOLD, '#dfe4f2'][(y + z) % 4 | 0]); face(v, s, 8); eyes(v, 14); v.box(18, 17, 7, 1, 1, 4, INK).box(18, 17, 13, 1, 1, 4, INK).box(18, 10, 9, 1, 2, 6, '#7a2430').box(18, 11, 10, 1, 1, 4, '#fff').box(5, 14, 5, 6, 5, 14, INK); v.box(4, 20, 4, 16, 2, 16, RED).box(1, 22, 0, 22, 3, 24, g).box(20, 19, 6, 3, 1, 12, INK).box(20, 21, 10, 3, 4, 4, GOLD).box(23, 22, 11, 1, 2, 2, RED); return bust(v); },
  venky() { const v = new Vox(26, 30, 24), s = '#b97a4d'; v.box(4, 0, 2, 15, 8, 20, '#7b2ff7').box(19, 3, 6, 1, 2, 7, '#c8ff3d').box(19, 0, 15, 1, 4, 3, SNOW); face(v, s, 8); v.box(4, 16, 5, 9, 6, 14, '#17121c').box(5, 20, 5, 13, 4, 14, '#17121c').box(16, 23, 6, 3, 2, 12, '#17121c'); v.box(17, 7, 6, 2, 4, 12, '#241a1c').box(19, 10, 9, 1, 1, 6, '#fff').box(19, 14, 6, 1, 4, 5, INK).box(19, 14, 13, 1, 4, 5, INK).box(19, 16, 11, 1, 1, 2, INK).box(19, 15, 7, 1, 2, 2, '#ff7fb0').box(19, 15, 14, 1, 2, 2, '#ff7fb0').box(18, 12, 11, 2, 2, 2, s).box(9, 11, 2, 4, 6, 3, INK).box(11, 9, 2, 2, 3, 2, s); return bust(v); },
};
