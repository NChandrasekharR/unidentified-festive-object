// Flight school. Six short lessons, no way to fail, taught by Mrs. Claus.
import * as THREE from '../vendor/three.module.min.js';
import { FLY } from './world.js';

const G4 = new THREE.TorusGeometry(3.9, .34, 6, 30).rotateX(Math.PI / 2);
export class School {
  // ui(step, total, text, have, need) draws the lesson card; done() ends the class
  constructor(g, { touch, ui, say, done }) {
    this.g = g; this.ui = ui; this.say = say; this.done = done; this.touch = touch; this.i = -1; this.hoops = []; this.wait = .2; this.over = false;
    this.mat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc53d').multiplyScalar(1.8), fog: false });
    const T = touch;
    this.L = [
      { text: T ? 'Drag anywhere to steer. Fly Rudolph through the gold hoops.' : 'Point with the mouse, or use WASD. Fly Rudolph through the gold hoops.', say: 'Eyes up, dear. Rudolph goes where you point.', need: 4, on: () => this.hoop(20, 0), tick: () => this.hoopTick(() => this.hoop(21, (this.have % 2 ? -1 : 1) * 1.15)) },
      { text: 'Now deliver. It’s the sleigh that drops the present, so drag it through the green ring.', say: 'Reindeer don’t do chimneys. We’ve been over this.', need: 3, on: () => { this.base = g.done; g.fillTargets(1); }, tick: () => { this.have = g.done - this.base; if (this.have < 3 && !g.targets.length && !g.drops.length) g.fillTargets(1); } },
      { text: T ? 'Hold the beans button to go faster. Yes, that’s how it works.' : 'Hold space, or the mouse button, for bean power. Yes, that’s how it works.', say: 'I feed them beans. We don’t discuss it at dinner.', need: 3, on: () => { this.b = 0; }, tick: dt => { if (g.boosting) this.b += dt; this.have = Math.min(3, Math.floor(this.b / .55)); } },
      { text: 'Grab carrots. Each one hires a reindeer: faster sleigh, wider turns.', say: 'More legs, more speed, more union dues.', need: 3, on: () => { this.n0 = g.n; this.carrot(); }, tick: () => { this.have = g.n - this.n0; if (this.have < 3 && !g.picks.length) this.carrot(); } },
      { text: T ? 'Hold the beans and turn hard. Swing the sleigh into the inflatable geese.' : 'Hold space and turn hard. Swing the sleigh into the inflatable geese.', say: 'It’s all in the hips. The sleigh has hips.', need: 3, on: () => { this.s0 = g.stats.smash; for (let k = 0; k < 4; k++) this.dummy(k); }, tick: () => { this.have = g.stats.smash - this.s0; g.easyWhip = 1; if (this.have < 3) while (g.E.filter(e => e.k === 'dummy').length < 4) this.dummy(Math.random() * 6 | 0); } },
      { text: T ? 'Missile! Tap the coal button. Missiles love coal.' : 'Missile! Press E to drop coal. Missiles love coal.', say: 'Naughty list surplus. Burns lovely.', need: 2, on: () => { g.easyWhip = 0; g.E.filter(e => e.k === 'dummy').forEach(e => g.blast(e, .4)); this.fired = 0; }, tick: () => { g.coal = 3; const m = g.E.filter(e => e.k === 'patriot'); if (this.live && !m.includes(this.live)) { if (this.live.decoy || this.live.back) this.have++; else this.say('Nearly. Again, with coal this time.'); this.live = null; } if (!this.live && this.have < 2 && (this.fired -= 1 / 60) <= 0) { this.fired = 1.2; const h = g.head, a = g.ang + 2.2; g.spawn('patriot', 1, { x: h.x + Math.cos(a) * 44, z: h.z + Math.sin(a) * 44 }); this.want = 1; } if (this.want && m.length) { this.live = m[m.length - 1]; this.want = 0; } } },
    ];
  }
  at(d, a) { const h = this.g.head; return [h.x + Math.cos(this.g.ang + a) * d, h.z + Math.sin(this.g.ang + a) * d]; }
  hoop(d, a) { const [x, z] = this.at(d, a), m = this.g.add(new THREE.Mesh(G4, this.mat)); m.position.set(x, FLY - .4, z); this.hoops.push({ x, z, m }); this.g.marks = this.hoops; }
  hoopTick(next) { const g = this.g; for (const h of [...this.hoops]) { h.m.rotation.y = g.t * 2; h.m.scale.setScalar(1 + Math.sin(g.t * 6) * .07); if (g.train.some((n, i) => i < 3 && Math.hypot(n.x - h.x, n.z - h.z) < 4.6)) { this.drop(h); this.have++; g.a.play('ding', { n: this.have }); g.e.burst(h.x, FLY, h.z, 22, ['#ffd34d', '#fff6d8'], { sp: 13, s: .5, glow: 1, l: .7, grav: 5 }); g.e.ring(h.x, FLY, h.z, 2, 9, '#ffd34d', .4); if (this.have < this.cur.need) next(); } } }
  drop(h) { this.g.kill(h.m); this.hoops.splice(this.hoops.indexOf(h), 1); }
  carrot() { const [x, z] = this.at(24, (Math.random() - .5) * 1.4); this.g.pick('carrot', x, z); }
  dummy(k) { const [x, z] = this.at(17 + Math.random() * 13, k * 1.4 + .6); this.g.spawn('dummy', 1, { x, z }); }
  next() { this.i++; this.have = 0; this.cur = this.L[this.i]; if (!this.cur) { this.over = true; this.g.easyWhip = 0; this.done(); return; } this.cur.on(); this.say(this.cur.say); this.ui(this.i + 1, this.L.length, this.cur.text, 0, this.cur.need); }
  update(dt) {
    if (this.over) return; if (this.wait > 0) { this.wait -= dt; if (this.wait <= 0) this.next(); return; }
    const was = this.have; this.cur.tick(dt); if (this.have !== was) this.ui(this.i + 1, this.L.length, this.cur.text, Math.min(this.have, this.cur.need), this.cur.need);
    if (this.have >= this.cur.need) { this.wait = 1.1; this.g.a.play('power'); this.clear(); }
  }
  clear() { this.hoops.slice().forEach(h => this.drop(h)); this.g.picks.forEach(p => p.t = 99); }
}
