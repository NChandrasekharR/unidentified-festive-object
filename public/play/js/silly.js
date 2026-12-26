// The Department of Nonsense: beans, livestock, breaking news and aerial advertising.
import * as THREE from '../vendor/three.module.min.js';
import * as M from './models.js';
import { FLY } from './world.js';
import { NONSENSE, EVENTS, BANNERS } from './script.js';

const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0], TAU = Math.PI * 2;
const cache = {}; const model = k => (cache[k] || (cache[k] = M.NONSENSE[k]())).clone();
const banners = {};
function bannerMesh(text) {
  if (!banners[text]) { const c = document.createElement('canvas'); c.width = 1024; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#fffdf2'; g.fillRect(0, 0, 1024, 128); g.fillStyle = '#e4312b'; g.fillRect(0, 0, 1024, 12); g.fillRect(0, 116, 1024, 12); g.fillStyle = '#1a1230'; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = 74; do { g.font = `400 ${s}px Bowlby, sans-serif`; s -= 2; } while (g.measureText(text).width > 970); g.fillText(text, 512, 68); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; banners[text] = new THREE.MeshBasicMaterial({ map: t, side: THREE.DoubleSide, fog: false }); banners[text].color.setScalar(.82); }
  const geo = new THREE.PlaneGeometry(22, 2.75, 22, 1); geo.rotateX(-Math.PI / 2); return new THREE.Mesh(geo, banners[text]);
}

export class Silly {
  constructor(g) { this.g = g; this.things = []; this.gas = []; this.flags = []; this.ev = null; this.reset(); }
  reset() { const g = this.g; for (const L of [this.things, this.flags]) { L.forEach(o => g.kill(o.m)); L.length = 0; } this.gas.length = 0; this.thingT = 5; this.evT = 17; this.end(); this.last = ''; this.tootT = 0; this.scale = 1; this.roll = 0; }
  get dancing() { return this.ev?.k === 'disco'; }
  get size() { return this.ev?.k === 'tiny' ? .5 : this.ev?.k === 'big' ? 1.7 : 1; }

  // ---- beans ----
  toot(dt) {
    const g = this.g; if (!g.boosting) { this.tootT = 0; return; }
    if ((this.tootT -= dt) <= 0) { this.tootT = rnd(.22, .5); g.a.play('toot', { p: rnd(.7, 1.5), d: rnd(.12, .34) }); g.stats.toots = (g.stats.toots || 0) + 1; if (Math.random() < .07) g.bark(g.L.id === 'europe' ? 'ingrid' : pick(['norad', 'santa', 'taras']), 'gas'); }
    this.gt = (this.gt || 0) + dt; while (this.gt > .035) { this.gt -= .035; const n = pick(g.train), b = n.kind === 'deer' ? 1.3 : 2.6, x = n.x - Math.cos(n.ang) * b, z = n.z - Math.sin(n.ang) * b; g.e.puff(x, n.y - .2, z, { s: rnd(.7, 1.15), l: rnd(.8, 1.4), c: pick(['#c4e84a', '#9fd43f', '#e0f07a', '#7fc23a']), grow: 1.5, vx: -Math.cos(n.ang) * 5 + rnd(-2, 2), vz: -Math.sin(n.ang) * 5 + rnd(-2, 2), vy: rnd(0, 2) }); if (Math.random() < .45) this.gas.push({ x, z, t: 0 }); }
  }
  // geese and drones that fly into the cloud reconsider their choices
  fumes(dt) {
    const g = this.g; for (const c of this.gas) c.t += dt; this.gas = this.gas.filter(c => c.t < 1.3); if (!this.gas.length || g.mode !== 'play') return;
    for (const e of g.E) if (!e.gone && !e.dead && (e.k === 'goose' || e.k === 'fpv' || e.k === 'courier') && this.gas.some(c => (c.x - e.x) ** 2 + (c.z - e.z) ** 2 < 5.5)) { e.dead = e.gone = 1; g.kill(e.m); g.kill(e.m2); if (e.tgt) e.tgt.thief = null; const m = g.model(e.k); g.add(m); g.debris.push({ m, x: e.x, y: e.y, z: e.z, vx: rnd(-3, 3), vy: 9, vz: rnd(-3, 3), t: 0, k: 'junk', w: rnd(3, 6) }); g.e.burst(e.x, e.y, e.z, 12, ['#c4e84a', '#9fd43f', '#fff'], { sp: 7, s: .7, l: .9, grav: 1, grow: .6 }); const p = 90 * Math.max(1, g.n); g.score += p; g.stats.smash++; g.a.play(e.k === 'goose' ? 'honk' : 'slideDown', { p: .55, d: .5 }); g.on('pop', { x: e.x, y: e.y + 2, z: e.z, text: pick(['Gassed', 'Fainted', 'Overcome', 'Pardon you']), sub: '+' + p, c: 'g' }); g.on('hud'); }
  }

  // ---- things that have no business being up here ----
  spawnThing(k, o = {}) { const g = this.g, h = g.head, a = o.a ?? g.ang + rnd(-.9, .9), d = o.d ?? 40; const N = NONSENSE[k], t = { k, N, x: o.x ?? h.x + Math.cos(a) * d, z: o.z ?? h.z + Math.sin(a) * d, y: FLY, t: 0, vx: rnd(-3, 3), vy: 0, vz: rnd(-3, 3), spin: rnd(-.22, .22), r: rnd(-1.3, -.1), m: g.add(model(k)) }; this.things.push(t); return t; }
  thingsTick(dt) {
    const g = this.g; if (g.mode === 'play' && !g.school && !g.film && (this.thingT -= dt) < 0) { this.thingT = rnd(8, 13); if (this.things.length < 3) { const ks = Object.keys(NONSENSE).filter(k => k !== this.lastK); this.spawnThing(this.lastK = pick(ks)); } }
    for (const o of this.things) {
      o.t += dt; o.x += o.vx * dt; o.z += o.vz * dt; o.r += o.spin * dt; const seen = Math.hypot(o.x - g.head.x, o.z - g.head.z);
      if (o.hit) { o.vy -= 20 * dt; o.y += o.vy * dt; if (o.y < 2 && o.vy < 0) { o.vy *= -.6; o.y = 2; g.a.play('boing'); } o.m.rotation.set(o.t * 5, o.r, o.t * 4); } else { o.y = FLY + Math.sin(o.t * 2.2) * .6; o.m.rotation.set(Math.sin(o.t * 1.7) * .12, o.r, Math.sin(o.t * 2.1) * .12); }
      o.m.position.set(o.x, o.y, o.z); o.m.scale.setScalar(1.35 * Math.min(1, o.t * 3) * (this.dancing ? 1 + Math.abs(Math.sin(g.t * 9)) * .25 : 1));
      if (!o.said && seen < 24) { o.said = 1; const line = pick(o.N.say); g.a.say(o.N.voice, line); g.on('pop', { x: o.x, y: o.y + 6, z: o.z, text: line, c: 'bub', d: 2.4, on: o }); }
      if (!o.hit && g.mode === 'play' && g.train.some(n => Math.hypot(n.x - o.x, n.z - o.z) < 3.5)) { o.hit = 1; o.t = 1; const a = Math.atan2(o.z - g.head.z, o.x - g.head.x); o.vx = Math.cos(g.ang) * 20 + Math.cos(a) * 9; o.vz = Math.sin(g.ang) * 20 + Math.sin(a) * 9; o.vy = 15; o.spin = 9; const p = 150 * Math.max(1, g.n); g.score += p; g.stats.nonsense = (g.stats.nonsense || 0) + 1; g.a.play('boing'); const hl = pick(o.N.hit); if (!g.a.say(o.N.voice, hl)) g.a.play(o.N.sfx || 'squeak', o.N.o); g.e.burst(o.x, o.y, o.z, 14, ['#fff', '#ffd34d', '#ff7fb0'], { sp: 13, s: .5, glow: 1, l: .5 }); g.on('pop', { x: o.x, y: o.y + 2.5, z: o.z, text: hl, sub: '+' + p, c: 'y', d: 1.6 }); g.on('hud'); g.meter = Math.min(1, g.meter + .25); }
      if (seen > 75 || o.hit && o.t > 5) { o.dead = 1; g.kill(o.m); }
    }
    this.things = this.things.filter(o => !o.dead);
  }

  // ---- aeroplane banners ----
  banner(e, text) { const m = this.g.add(bannerMesh(text || pick(BANNERS))); m.rotation.order = 'YXZ'; this.flags.push({ m, e, t: 0 }); }
  flagsTick(dt) { const g = this.g; for (const f of this.flags) { const e = f.e; f.t += dt; if (e.gone) { f.dead = 1; g.kill(f.m); f.m.geometry.dispose(); continue; } const c = Math.cos(e.ang), s = Math.sin(e.ang); f.m.position.set(e.x - c * 18.5, FLY - .6, e.z - s * 18.5); const right = c * .707 - s * .707 >= 0; f.m.rotation.y = -e.ang + (right ? 0 : Math.PI); const P = f.m.geometry.attributes.position; for (let i = 0; i < P.count; i++) P.setY(i, Math.sin(P.getX(i) * .55 + g.t * 9) * .35); P.needsUpdate = true; } this.flags = this.flags.filter(f => !f.dead); }

  // ---- breaking news ----
  start(k) {
    const g = this.g, E = EVENTS[k]; this.end(); this.last = k; g.a.play('news'); g.on('news', E.text); if (k === 'geese') { for (const e of [...g.E]) if (!e.gone && !['rocket', 'airliner', 'goose', 'courier'].includes(e.k)) { e.gone = 1; g.kill(e.m); g.e.burst(e.x, e.y, e.z, 9, ['#fff', '#e2ab6e'], { sp: 8, s: .5, l: .6 }); g.goose(e.x, e.z, e.ang ?? 0); } g.a.play('honk'); g.a.play('honk', { p: .7 }); if (g.E.filter(e => e.k === 'goose' && !e.gone).length < 3) g.spawn('goose', 5); return; }
    this.ev = { k, t: 0, d: E.d }; if (k === 'disco') g.a.party?.(true);
  }
  end() { if (!this.ev) return; if (this.ev.k === 'disco') this.g.a.party?.(false); this.ev = null; const e = this.g.e; if (e.tintBase) e.tint = e.tintBase; }
  eventTick(dt) {
    const g = this.g, ready = g.mode === 'play' && !g.school && !g.film && !(g.leg === 0 && g.done < 5);
    if (this.ev) { this.ev.t += dt; if (this.ev.t > this.ev.d || g.mode === 'dead') { this.end(); if (g.mode === 'play') g.a.play('pop'); } } else if (ready && (this.evT -= dt) < 0) { this.evT = rnd(19, 27); this.start(pick(Object.keys(EVENTS).filter(k => k !== this.last))); }
    const e = g.e; this.scale += (this.size - this.scale) * (1 - Math.exp(-dt * 7)); this.roll += ((this.ev?.k === 'australia' ? Math.PI : 0) - this.roll) * (1 - Math.exp(-dt * 5));
    if (this.dancing) { const b = Math.floor(g.t * 4.4), C = [[1.5, .65, 1.1], [.65, 1.35, .8], [.7, .9, 1.6], [1.5, 1.2, .55]][b % 4], B = e.tintBase || [1, 1, 1]; e.tint = C.map((c, i) => c * B[i]); }
  }
  update(dt) { this.toot(dt); this.fumes(dt); this.thingsTick(dt); this.flagsTick(dt); this.eventTick(dt); }
}
