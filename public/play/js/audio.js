// A very small, very drunk Christmas band. Everything is synthesised; the tunes
// are public-domain carols and light classics plus one original chase riff.
const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const midi = n => { const m = /^([A-G])([#b]?)(\d)$/.exec(n); return 12 * (+m[3] + 1) + SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); };
const hz = m => 440 * 2 ** ((m - 69) / 12);
const CH = { C: [0, 4, 7], G: [7, 11, 14], G7: [7, 11, 17], F: [5, 9, 12], D7: [2, 6, 12], Am: [9, 12, 16], E7: [4, 8, 14], Dm: [2, 5, 9], Eb: [3, 7, 10], Fm: [5, 8, 12], A7: [9, 13, 19], Bb: [10, 14, 17] };
// "note:beats" tokens, bars split by |
const T = (beats, tr, chords, notes) => ({ beats, tr, bars: notes.split('|').map((b, i) => { let t = 0; const n = []; for (const k of b.trim().split(/\s+/)) { const [p, d] = k.split(':'); const dur = +(d || 1); if (p !== '-') n.push([t, midi(p), dur]); t += dur; } return { n, ch: chords.split(' ')[i % chords.split(' ').length] }; }) });
export const TUNES = {
  jingle: T(4, 0, 'C C C C F C D7 G C C C C F C G7 C', 'E5 E5 E5:2|E5 E5 E5:2|E5 G5 C5:1.5 D5:.5|E5:3 G4:.5 B4:.5|F5 F5 F5:1.5 F5:.5|F5 E5 E5 E5:.5 E5:.5|E5 D5 D5 E5|D5:2 G5:2|E5 E5 E5:2|E5 E5 E5:2|E5 G5 C5:1.5 D5:.5|E5:3 E5:.5 F5:.5|F5 F5 F5:1.5 F5:.5|F5 E5 E5 E5:.5 E5:.5|G5 G5 F5 D5|C5:2 C6:1 -:1'),
  chase: T(4, 0, 'C F G7 C C F G7 C Am E7 Am D7 C A7 G7 C', 'E5:.5 D#5:.5 E5:.5 G5:.5 E5:.5 C5:.5 G4:.5 C5:.5|F5:.5 E5:.5 F5:.5 A5:.5 F5:.5 D5:.5 A4:.5 D5:.5|G5:.5 F#5:.5 G5:.5 B5:.5 G5:.5 F5:.5 D5:.5 B4:.5|C5:.5 E5:.5 G5:.5 E5:.5 C5 C6|E5:.5 D#5:.5 E5:.5 G5:.5 E5:.5 C5:.5 G4:.5 C5:.5|F5:.5 E5:.5 F5:.5 A5:.5 F5:.5 D5:.5 A4:.5 D5:.5|B4:.5 C5:.5 C#5:.5 D5:.5 D#5:.5 E5:.5 F5:.5 F#5:.5|G5 E5 C5:2|A5 A5:.5 G#5:.5 A5 E5|G#5 G#5:.5 F#5:.5 G#5 E5|A5:.5 B5:.5 C6:.5 B5:.5 A5:.5 E5:.5 C5:.5 A4:.5|D5 F#5 A5 C6|G5:.5 E5:.5 G5 G5:.5 E5:.5 G5|A5:.5 G5:.5 E5:.5 C#5:.5 A4 A5|G5:.5 F5:.5 D5:.5 B4:.5 G4 B4|C5 G4 C5:2'),
  cancan: T(4, 0, 'G7 C G7 C G7 C G7 C', 'D5 F5:.5 E5:.5 D5 G5|G5 G5:.5 A5:.5 E5 F5|D5 D5 D5:.5 F5:.5 E5:.5 D5:.5|C5:.5 C6:.5 B5:.5 A5:.5 G5:.5 F5:.5 E5:.5 D5:.5|D5 F5:.5 E5:.5 D5 G5|G5 G5:.5 A5:.5 E5 F5|D5 D5 D5:.5 F5:.5 E5:.5 D5:.5|C5 G5 C5:2'),
  yankee: T(4, 0, 'C G7 C G7 C F G7 C F F C C F F G7 C', 'C5 C5 D5 E5|C5 E5 D5 G4|C5 C5 D5 E5|C5:2 B4:2|C5 C5 D5 E5|F5 E5 D5 C5|B4 G4 A4 B4|C5:2 C5:2|A4:1.5 B4:.5 A4 G4|A4 B4 C5:2|G4:1.5 A4:.5 G4 F4|E4:2 G4:2|A4:1.5 B4:.5 A4 G4|A4 B4 C5 A4|G4 C5 B4 D5|C5:2 C5:2'),
  ode: T(4, 0, 'C G C G C G C C G C G C C G G7 C', 'E5 E5 F5 G5|G5 F5 E5 D5|C5 C5 D5 E5|E5:1.5 D5:.5 D5:2|E5 E5 F5 G5|G5 F5 E5 D5|C5 C5 D5 E5|D5:1.5 C5:.5 C5:2|D5 D5 E5 C5|D5 E5:.5 F5:.5 E5 C5|D5 E5:.5 F5:.5 E5 D5|C5 D5 G4:2|E5 E5 F5 G5|G5 F5 E5 D5|C5 C5 D5 E5|D5:1.5 C5:.5 C5:2'),
  shchedryk: T(3, -2, 'Am Am Am Am Am Am Am Am Dm Dm Am Am E7 E7 Am Am', 'C6 B5:.5 C6:.5 A5|C6 B5:.5 C6:.5 A5|C6 B5:.5 C6:.5 A5|C6 B5:.5 C6:.5 A5|E5:.5 E5:.5 E5:.5 E5:.5 A5|C6 B5:.5 C6:.5 A5|G5:.5 G5:.5 G5:.5 G5:.5 A5|C6 B5:.5 C6:.5 A5|F5 F5 F5|A5:.5 G5:.5 F5 F5|E5 E5 E5|A5:.5 G5:.5 E5 E5|E5:.5 F#5:.5 G#5:.5 A5:.5 B5|C6 B5:.5 A5:.5 B5|C6 B5:.5 C6:.5 A5|A5:3'),
  king: T(4, 0, 'Am Am Eb Dm Am Am C C', 'A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 C5:.5 E5|D#5:.5 B4:.5 D#5 D5:.5 A#4:.5 D5|A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 C5:.5 E5:.5 A5:.5|G5:.5 E5:.5 C5:.5 E5:.5 G5:2|A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 C5:.5 E5|D#5:.5 B4:.5 D#5 D5:.5 A#4:.5 D5|A4:.5 B4:.5 C5:.5 D5:.5 E5:.5 C5:.5 E5:.5 A5:.5|G5:.5 E5:.5 C5:.5 E5:.5 G5:2'),
  deck: T(4, 0, 'C C G7 C C C G7 C G C D7 G C C F C', 'G5:1.5 F5:.5 E5 D5|C5 D5 E5 C5|D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5|C5 B4 C5:2|G5:1.5 F5:.5 E5 D5|C5 D5 E5 C5|D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5|C5 B4 C5:2|D5:1.5 E5:.5 F5 D5|E5:1.5 F5:.5 G5 D5|E5:.5 F#5:.5 G5 A5:.5 B5:.5 C6|B5 A5 G5:2|G5:1.5 F5:.5 E5 D5|C5 D5 E5 C5|A5:.5 A5:.5 A5:.5 A5:.5 G5:1.5 F5:.5|E5 D5 C5:2'),
  silent: T(3, 0, 'C C C C G7 G7 C C', 'G4:1.5 A4:.5 G4|E4:3|G4:1.5 A4:.5 G4|E4:3|D5:2 D5|B4:3|C5:2 C5|G4:3'),
};

let noiseBuf = null, noiseRate = 0;
function noise(ctx) { if (!noiseBuf || noiseRate !== ctx.sampleRate) { noiseRate = ctx.sampleRate; noiseBuf = new AudioBuffer({ length: noiseRate * 2, sampleRate: noiseRate }); const d = noiseBuf.getChannelData(0); let s = 1; for (let i = 0; i < d.length; i++) { s = s * 16807 % 2147483647; d[i] = s / 1073741823 - 1; } } const n = ctx.createBufferSource(); n.buffer = noiseBuf; n.loop = true; return n; }
const env = (g, t, a, v, d, s = .0001) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(s, t + a + d); };
function osc(ctx, out, type, f, t, a, v, d, f2) { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + a + d); env(g, t, a, v, d); o.connect(g).connect(out); o.start(t); o.stop(t + a + d + .02); return o; }
function hiss(ctx, out, t, a, v, d, type, f, q = .7, f2) { const n = noise(ctx), b = ctx.createBiquadFilter(), g = ctx.createGain(); b.type = type; if (!f2) b.frequency.value = f; else b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + a + d); b.Q.value = q; env(g, t, a, v, d); n.connect(b).connect(g).connect(out); n.start(t, (t * 7.3) % 1.5); n.stop(t + a + d + .02); }
const curve = (() => { const c = new Float32Array(257); for (let i = 0; i < 257; i++) { const x = i / 128 - 1; c[i] = Math.tanh(x * 2.6); } return c; })();

export class Band {
  constructor(ctx, out) {
    this.ctx = ctx; this.bus = ctx.createGain(); this.bus.connect(out);
    // shared sax tone: drive into two honky formants
    this.sax = ctx.createGain(); const ws = ctx.createWaveShaper(); ws.curve = curve; const p1 = ctx.createBiquadFilter(), p2 = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter(), hp = ctx.createBiquadFilter(), g = ctx.createGain();
    p1.type = 'peaking'; p1.frequency.value = 720; p1.Q.value = 1.4; p1.gain.value = 9; p2.type = 'peaking'; p2.frequency.value = 1650; p2.Q.value = 2; p2.gain.value = 8; lp.type = 'lowpass'; lp.frequency.value = 4200; hp.type = 'highpass'; hp.frequency.value = 230; g.gain.value = .17;
    this.sax.connect(ws).connect(p1).connect(p2).connect(lp).connect(hp).connect(g).connect(this.bus);
    this.bass = ctx.createBiquadFilter(); this.bass.type = 'lowpass'; this.bass.frequency.value = 620; this.bass.connect(this.bus);
  }
  saxNote(m, t, d, v = 1, growl = 0) {
    const c = this.ctx, f = hz(m), g = c.createGain(); d = Math.max(.07, d * .86);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.5 * v, t + .018); g.gain.linearRampToValueAtTime(.36 * v, t + .08); g.gain.setValueAtTime(.36 * v, t + d - .02); g.gain.linearRampToValueAtTime(.0001, t + d + .02); g.connect(this.sax);
    for (const [ty, k, a] of [['sawtooth', 1, .6], ['sawtooth', 1.006, .45], ['square', .5, .22]]) { const o = c.createOscillator(), og = c.createGain(); o.type = ty; og.gain.value = a; o.frequency.setValueAtTime(f * k * .9, t); o.frequency.exponentialRampToValueAtTime(f * k, t + .035); if (d > .28) { for (let x = .16; x < d; x += .045) o.frequency.linearRampToValueAtTime(f * k * (1 + .011 * Math.sin(x * 38)), t + x); } o.connect(og).connect(g); o.start(t); o.stop(t + d + .04); }
    if (growl) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 31; lg.gain.value = .16; l.connect(lg).connect(g.gain); l.start(t); l.stop(t + d); }
  }
  tuba(m, t, d) { const g = this.ctx.createGain(); g.gain.value = .8; g.connect(this.bass); osc(this.ctx, g, 'triangle', hz(m), t, .012, .42, d); osc(this.ctx, g, 'sawtooth', hz(m), t, .015, .16, d * .8); }
  stab(ms, t, v = 1) { for (const m of ms) { osc(this.ctx, this.bus, 'triangle', hz(m), t, .004, .075 * v, .13); osc(this.ctx, this.bus, 'square', hz(m + 12), t, .003, .012 * v, .06); } }
  xylo(m, t, v = 1) { osc(this.ctx, this.bus, 'sine', hz(m), t, .002, .13 * v, .16); osc(this.ctx, this.bus, 'sine', hz(m) * 3.98, t, .001, .045 * v, .05); }
  bells(t, v = 1) { hiss(this.ctx, this.bus, t, .003, .05 * v, .07, 'highpass', 8200); for (const f of [5230, 6410, 7870]) osc(this.ctx, this.bus, 'sine', f, t, .002, .008 * v, .09); }
  kick(t) { osc(this.ctx, this.bus, 'sine', 130, t, .003, .42, .13, 48); }
  snare(t, v = 1) { hiss(this.ctx, this.bus, t, .002, .16 * v, .09, 'bandpass', 2600, .6); osc(this.ctx, this.bus, 'triangle', 210, t, .002, .09 * v, .06, 140); }
  crash(t) { hiss(this.ctx, this.bus, t, .003, .13, .9, 'highpass', 5200); }
  box(t, hi) { osc(this.ctx, this.bus, 'sine', hi ? 1180 : 860, t, .001, .1, .045); }
  // a kazoo played by someone who found it in the last five minutes
  kazoo(m, t, d) { const c = this.ctx, f = hz(m) * (1 + .018 * Math.sin(t * 37)), g = c.createGain(), b = c.createBiquadFilter(), h = c.createBiquadFilter(); d = Math.max(.08, d * .92); b.type = 'peaking'; b.frequency.value = 1900; b.Q.value = 1.1; b.gain.value = 13; h.type = 'highpass'; h.frequency.value = 480; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.085, t + .02); g.gain.setValueAtTime(.075, t + d - .03); g.gain.linearRampToValueAtTime(.0001, t + d); for (const [ty, k, v] of [['sawtooth', 1, .6], ['square', 1.004, .5], ['sawtooth', 2.01, .25]]) { const o = c.createOscillator(), q = c.createGain(); q.gain.value = v; o.type = ty; o.frequency.setValueAtTime(f * k * .84, t); o.frequency.exponentialRampToValueAtTime(f * k * 1.02, t + .05); for (let x = .1; x < d; x += .04) o.frequency.linearRampToValueAtTime(f * k * (1 + .022 * Math.sin(x * 44)), t + x); o.connect(q).connect(b); o.start(t); o.stop(t + d + .02); } b.connect(h).connect(g).connect(this.bus); }
  honk(t) { SFX.honk(this.ctx, this.hk || (this.hk = (() => { const g = this.ctx.createGain(); g.gain.value = .55; g.connect(this.bus); return g; })()), t, { p: 1.1 }); }
  toot(t, p) { SFX.toot(this.ctx, this.bus, t, { p, d: .2 }); }
  musicBox(m, t, d) { osc(this.ctx, this.bus, 'sine', hz(m + 12), t, .003, .12, 1.3); osc(this.ctx, this.bus, 'sine', hz(m + 24) * 1.003, t, .002, .04, .7); osc(this.ctx, this.bus, 'sine', hz(m + 31), t, .001, .015, .25); }
  // one bar; returns its length in seconds. lead: 'sax' | 'xylo' | 'box'
  bar(tune, i, t, bpm, { lead = 'sax', key = 0, heat = 0, drums = true, silly = 0, party = 0 } = {}) {
    const T = TUNES[tune], b = T.bars[i % T.bars.length], q = 60 / bpm, tr = T.tr + key, sw = x => { const f = x % 1; return Math.floor(x) + (Math.abs(f - .5) < .01 ? .56 : f); };
    if (lead === 'box') { for (const [s, m, d] of b.n) this.musicBox(m + tr, t + s * q, d * q); const c = CH[b.ch]; for (let k = 0; k < T.beats; k++) this.musicBox(48 + tr + c[k % 3], t + k * q, q); return T.beats * q; }
    for (const [s, m, d] of b.n) { const tt = t + sw(s) * q; if (silly && (i % 16 >= 8 || party) && lead === 'sax') { const wrong = i % 8 === 6 && s === b.n[b.n.length - 1][0] ? 1 : 0; this.kazoo(m + tr + wrong - (m + tr > 84 ? 12 : 0), tt, d * q); if (party) this.xylo(m + tr + 12, tt, .8); } else if (lead === 'sax') { this.saxNote(m + tr - (m + tr > 82 ? 12 : 0), tt, d * q, 1, d >= 2); if (heat > .5 || i % 16 >= 8) this.xylo(m + tr + 12, tt, .55); } else this.xylo(m + tr + 12, tt, 1.3); }
    const c = CH[b.ch], root = 36 + tr + (c[0] > 6 ? c[0] - 12 : c[0]);
    for (let k = 0; k < T.beats; k++) { const tt = t + k * q; if (k % 2 === 0) { this.tuba(root + (k % 4 === 2 ? 7 - (c[0] > 6 ? 0 : 12) + (c[0] > 6 ? -12 : 0) : 0) + 12, tt, q * .85); if (drums) this.kick(tt); } else if (drums) { this.snare(tt); } if (k % 2 || T.beats === 3 && k) this.stab(c.map(x => 60 + tr + x), tt); this.stab(c.map(x => 60 + tr + x), tt + q * .53, .45); if (drums) { this.bells(tt, k % 2 ? .7 : 1.1); this.bells(tt + q * .5, .5); if (heat > .3) { this.box(tt, 1); this.box(tt + q * .5, 0); } if (heat > .75) this.snare(tt + q * .5, .35); } }
    if (silly && drums) { if (i % 4 === 3) this.honk(t + (T.beats - 2) * q); if (i % 8 === 7) { this.toot(t + (T.beats - 1) * q, 1.2); this.toot(t + (T.beats - .5) * q, .8); } } if (party && drums) for (let k = 0; k < T.beats; k++) this.kick(t + (k + .5) * q);
    if (drums && i % 8 === 0) this.crash(t); if (drums && i % 8 === 7) for (let k = 0; k < 4; k++) this.snare(t + (T.beats - 1 + k * .25) * q, .5 + k * .15);
    return T.beats * q;
  }
}

// ---------- effects: name -> (ctx, out, time, opts) -------------------------
export const SFX = {
  boom(c, o, t, { v = 1 } = {}) { osc(c, o, 'sine', 170, t, .004, .8 * v, .42, 34); hiss(c, o, t, .003, .55 * v, .5, 'lowpass', 2600, .7, 160); osc(c, o, 'square', 90, t, .002, .12 * v, .12, 40); },
  pop(c, o, t, { p = 1 } = {}) { osc(c, o, 'sine', 420 * p, t, .002, .3, .09, 1300 * p); },
  ding(c, o, t, { n = 0 } = {}) { const s = [0, 2, 4, 7, 9, 12, 14, 16, 19][Math.max(0, Math.min(8, n))]; for (const [k, a] of [[1, .2], [2.01, .08], [3.9, .04]]) osc(c, o, 'sine', 1046 * 2 ** (s / 12) * k, t, .002, a, .45); osc(c, o, 'sine', 1568 * 2 ** (s / 12), t + .07, .002, .16, .5); },
  drop(c, o, t) { osc(c, o, 'sine', 1500, t, .01, .09, .32, 480); },
  launch(c, o, t, { v = 1 } = {}) { hiss(c, o, t, .05, .3 * v, .8, 'bandpass', 500, .8, 3200); osc(c, o, 'sawtooth', 70, t, .02, .1 * v, .4, 150); },
  heavy(c, o, t) { hiss(c, o, t, .25, .5, 2.4, 'lowpass', 300, .8, 1400); osc(c, o, 'sawtooth', 42, t, .2, .22, 2.2, 66); },
  lock(c, o, t, { p = 1 } = {}) { osc(c, o, 'square', 1240 * p, t, .002, .045, .06); osc(c, o, 'square', 1240 * p, t + .1, .002, .045, .06); },
  whip(c, o, t) { hiss(c, o, t, .09, .16, .06, 'bandpass', 900, 1.2, 5200); hiss(c, o, t + .13, .001, .6, .05, 'highpass', 2600); osc(c, o, 'square', 1900, t + .13, .001, .16, .03, 300); },
  smack(c, o, t) { hiss(c, o, t, .001, .5, .07, 'bandpass', 1500, .7); osc(c, o, 'triangle', 300, t, .001, .4, .12, 70); osc(c, o, 'sine', 620, t + .02, .01, .22, .35, 1700); },
  boing(c, o, t) { const s = c.createOscillator(), g = c.createGain(); s.type = 'triangle'; env(g, t, .005, .3, .6); for (let i = 0; i < 24; i++) s.frequency.linearRampToValueAtTime(230 + 160 * Math.cos(i * 1.6) * (1 - i / 26) + i * 6, t + i * .025); s.connect(g).connect(o); s.start(t); s.stop(t + .65); },
  slideUp(c, o, t, { d = .5 } = {}) { osc(c, o, 'sine', 380, t, .03, .2, d, 1700); }, slideDown(c, o, t, { d = .7 } = {}) { osc(c, o, 'sine', 1700, t, .03, .22, d, 260); },
  honk(c, o, t, { p = 1 } = {}) { const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900 * p; f.Q.value = 1.6; f.connect(o); for (const k of [1, 1.02]) { osc(c, f, 'sawtooth', 330 * p * k, t, .012, .5, .13, 400 * p); osc(c, f, 'sawtooth', 300 * p * k, t + .15, .012, .5, .17, 250 * p); } },
  horn(c, o, t, { p = 1 } = {}) { for (const f of [410, 520]) osc(c, o, 'square', f * p, t, .008, .06, .13); for (const f of [410, 520]) osc(c, o, 'square', f * p, t + .19, .008, .06, .2); },
  jingle(c, o, t) { for (let i = 0; i < 4; i++) { hiss(c, o, t + i * .07, .003, .09, .07, 'highpass', 7800); for (const f of [4200, 5600, 6900]) osc(c, o, 'sine', f, t + i * .07, .002, .014, .1); } },
  stamp(c, o, t) { osc(c, o, 'sine', 120, t, .002, .9, .16, 45); hiss(c, o, t, .001, .5, .08, 'lowpass', 1500); },
  buzz(c, o, t) { osc(c, o, 'sawtooth', 210, t, .02, .06, .5, 330); osc(c, o, 'square', 420, t, .02, .02, .5, 640); },
  tick(c, o, t) { osc(c, o, 'square', 880, t, .001, .06, .05); }, scratch(c, o, t) { hiss(c, o, t, .02, .5, .12, 'bandpass', 700, 2, 3000); hiss(c, o, t + .13, .02, .55, .28, 'bandpass', 3000, 2, 260); },
  ui(c, o, t) { osc(c, o, 'triangle', 620, t, .002, .14, .06, 900); },
  power(c, o, t) { [0, 4, 7, 12, 16].forEach((s, i) => osc(c, o, 'square', 523 * 2 ** (s / 12), t + i * .055, .003, .05, .14)); },
  siren(c, o, t) { const s = c.createOscillator(), g = c.createGain(); s.type = 'sawtooth'; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1500; env(g, t, .3, .1, 1.5); s.frequency.setValueAtTime(280, t); s.frequency.linearRampToValueAtTime(720, t + .9); s.frequency.linearRampToValueAtTime(380, t + 1.8); s.connect(f).connect(g).connect(o); s.start(t); s.stop(t + 1.9); },
  toot(c, o, t, { p = 1, d = .25 } = {}) { const s = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter(), am = c.createGain(), l = c.createOscillator(), lg = c.createGain(); s.type = 'sawtooth'; const b = 92 * p; s.frequency.setValueAtTime(b * 1.25, t); let k = 0; for (let x = .02; x < d; x += .024) s.frequency.linearRampToValueAtTime(b * (1 + .3 * Math.sin(k++ * 2.3 + p * 9)) * (1 - x / d * .35), t + x); f.type = 'bandpass'; f.frequency.value = 420 * Math.sqrt(p); f.Q.value = 1.1; l.type = 'square'; l.frequency.setValueAtTime(34 * p, t); l.frequency.linearRampToValueAtTime(19 * p, t + d); lg.gain.value = .45; am.gain.value = .55; l.connect(lg).connect(am.gain); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.75, t + .015); g.gain.setValueAtTime(.65, t + d * .7); g.gain.linearRampToValueAtTime(.0001, t + d); s.connect(f).connect(am).connect(g).connect(o); s.start(t); s.stop(t + d + .02); l.start(t); l.stop(t + d + .02); },
  aaa(c, o, t, { p = 1 } = {}) { const s = c.createOscillator(), g = c.createGain(); s.type = 'sawtooth'; s.frequency.setValueAtTime(330 * p, t); s.frequency.linearRampToValueAtTime(620 * p, t + .35); for (let i = 0; i < 12; i++) s.frequency.linearRampToValueAtTime((610 + (i % 2 ? 40 : -40)) * p, t + .4 + i * .05); env(g, t, .06, .3, .95); for (const [q, v] of [[850, 1], [1300, .7], [2700, .3]]) { const b = c.createBiquadFilter(), k = c.createGain(); b.type = 'bandpass'; b.frequency.value = q; b.Q.value = 6; k.gain.value = v; s.connect(b).connect(k).connect(g); } g.connect(o); s.start(t); s.stop(t + 1.05); },
  squeak(c, o, t) { osc(c, o, 'sine', 900, t, .01, .3, .09, 1900); osc(c, o, 'sine', 1900, t + .11, .01, .26, .12, 800); },
  moo(c, o, t) { const s = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter(); s.type = 'sawtooth'; s.frequency.setValueAtTime(105, t); s.frequency.linearRampToValueAtTime(165, t + .25); s.frequency.linearRampToValueAtTime(112, t + .95); f.type = 'lowpass'; f.frequency.setValueAtTime(260, t); f.frequency.linearRampToValueAtTime(900, t + .4); f.frequency.linearRampToValueAtTime(300, t + 1); f.Q.value = 4; env(g, t, .09, .6, .95); s.connect(f).connect(g).connect(o); s.start(t); s.stop(t + 1.1); },
  news(c, o, t) { [0, 0, 0, 5].forEach((s, i) => { for (const k of [1, 1.26, 1.5]) osc(c, o, 'sawtooth', 392 * 2 ** (s / 12) * k, t + [0, .11, .22, .34][i], .006, .05, i === 3 ? .4 : .08); }); },
  hoho(c, o, t, { n = 3 } = {}) { for (let i = 0; i < n; i++) vowel(c, o, t + i * .27, 118 - i * 7, .2, [430, 820, 2300], .5); },
  sting(c, o, t) { [[60, 0], [59, .22], [58, .44], [57, .66]].forEach(([m, d], i) => { for (const k of [1, 1.5]) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1500 + (i === 3 ? 500 * Math.sin(i) : 0); f.connect(o); osc(c, f, 'sawtooth', hz(m) * k, t + d, .02, .15, i === 3 ? .9 : .19); } }); },
};
function vowel(c, o, t, f, d, fm, v) { const s = c.createOscillator(), g = c.createGain(); s.type = 'sawtooth'; s.frequency.setValueAtTime(f * 1.15, t); s.frequency.exponentialRampToValueAtTime(f * .85, t + d); env(g, t, .02, v, d); for (const k of fm) { const b = c.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = k; b.Q.value = 7; s.connect(b).connect(g); } g.connect(o); s.start(t); s.stop(t + d + .05); hiss(c, o, t, .01, .04 * v, .05, 'bandpass', 1400); }
// gibberish speech: one formant blip per syllable, each faction with its own mouth
export const VOICE = { santa: [115, 1], mrs: [235, 1.15], goose: [0, 0], norad: [195, 1.1], baron: [150, .95], ingrid: [255, 1.2], taras: [135, .9], spokesman: [92, .82], sergeant: [175, 1.15], venky: [165, 1.05] };
SFX.talk = (c, o, t, { who = 'santa', n = 9 } = {}) => { if (who === 'goose') { SFX.honk(c, o, t, { p: 1 }); SFX.honk(c, o, t + .42, { p: .85 }); return; } const [f, k] = VOICE[who]; const V = [[700, 1150, 2500], [430, 820, 2300], [330, 2100, 2800], [500, 1700, 2500], [340, 900, 2200]]; let x = t; for (let i = 0; i < n; i++) { const r = Math.abs(Math.sin(i * 12.9 + f)) * 10 % 1; vowel(c, o, x, f * (1 + .28 * (r - .4)), .075, V[Math.floor(r * 5)].map(z => z * k), .34); x += .085 + (r > .8 ? .07 : 0); } };

export class Audio {
  constructor() { this.ctx = null; this.muted = false; this.log = null; this.now = 0; this.set = null; this.musicOn = false; }
  start() { if (this.ctx) { this.ctx.resume?.(); return; } const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const c = this.ctx = new AC(); this.master = c.createGain(); this.master.gain.value = this.muted ? 0 : .8; const comp = c.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; this.master.connect(comp).connect(c.destination); this.sfxBus = c.createGain(); this.sfxBus.gain.value = .8; this.sfxBus.connect(this.master); this.musBus = c.createGain(); this.musBus.gain.value = .62; this.musBus.connect(this.master); this.band = new Band(c, this.musBus); this.timer = setInterval(() => this.pump(), 60); }
  // ---- recorded lines: one mp3 per speaker, index.json says where each line sits ----
  async voices() { if (this.vx) return this.vx; return this.vx = fetch('voices/index.json').then(r => r.json()).then(j => (this.vi = j)).catch(() => (this.vi = {})); }
  async cast(list) { if (!this.ctx) return; const ix = await this.voices(); this.vb = this.vb || {}; for (const w of list) if (ix[w] && !this.vb[w]) { this.vb[w] = 1; fetch(`voices/${w}.mp3`).then(r => r.arrayBuffer()).then(b => this.ctx.decodeAudioData(b)).then(b => { this.vb[w] = b; }).catch(() => { this.vb[w] = 0; }); } }
  // speaks the line if it is recorded and loaded; returns its length in seconds, or 0
  say(who, text) {
    if (this.log || !this.ctx || this.muted) return 0; const at = this.vi?.[who]?.[text], buf = this.vb?.[who]; if (!at) return 0; if (!buf || buf === 1) { this.cast([who]); return 0; }
    try { this.vs?.stop(); } catch { } const c = this.ctx, s = this.vs = c.createBufferSource(), g = c.createGain(); s.buffer = buf; g.gain.value = 1.15; s.connect(g).connect(this.master); s.start(c.currentTime + .01, Math.max(0, at[0] - .03), at[1] + .14); this.duck(.45, at[1]); return at[1];
  }
  mute(m) { this.muted = m; if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : .8, this.ctx.currentTime, .02); }
  // set = {tunes:[...], bpm, heat, lead, drums}
  music(set) { this.set = set; this.q = 0; this.bi = 0; this.next = 0; }
  party(on) { if (this.set) this.set.party = on; }
  heat(h) { if (this.set) this.set.heat = h; }
  duck(v = .15, d = 1) { if (this.ctx) { const g = this.musBus.gain, t = this.ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(.62 * v, t, .03); g.setTargetAtTime(.62, t + d, .2); } }
  pump() { const c = this.ctx, s = this.set; if (!c || !s || c.state !== 'running') return; if (this.next < c.currentTime) this.next = c.currentTime + .08; while (this.next < c.currentTime + .25) { const tune = s.tunes[this.q % s.tunes.length], T = TUNES[tune]; const h = s.heat || 0; this.next += this.band.bar(tune, this.bi, this.next, s.bpm * (1 + h * .22) * (T.beats === 3 ? .92 : 1), { lead: s.lead || 'sax', heat: h, drums: s.drums !== false, key: s.key || 0, silly: s.silly ?? 1, party: s.party }); if (++this.bi >= T.bars.length) { this.bi = 0; this.q++; } } }
  play(name, opts) { if (this.log) { this.log.push([this.now, name, opts]); return; } if (!this.ctx || this.muted) return; const t = this.ctx.currentTime; if (name === this.ln && t - this.lt < .035) return; this.ln = name; this.lt = t; try { SFX[name](this.ctx, this.sfxBus, t + .005, opts); } catch (e) { console.warn('sfx', name, e.message); } }
}
