// Tiny voxel engine: fill a grid with colours, get back greedy-meshed geometry
// with baked ambient occlusion, a separate glow mesh and an ink-outline hull.
import * as THREE from '../vendor/three.module.min.js';

const PAL = [null], PALIDX = new Map();
export function col(hex, glow = 0) {
  const k = hex + '|' + glow;
  if (PALIDX.has(k)) return PALIDX.get(k);
  const c = new THREE.Color(hex);
  PAL.push({ r: c.r, g: c.g, b: c.b, glow });
  PALIDX.set(k, PAL.length - 1);
  return PAL.length - 1;
}
const C = c => typeof c === 'string' ? (c[0] === '!' ? col(c.slice(1), 1) : col(c)) : c;

export class Vox {
  constructor(w, h, d) { this.w = w; this.h = h; this.d = d; this.a = new Uint16Array(w * h * d); }
  i(x, y, z) { return x + this.w * (z + this.d * y); }
  get(x, y, z) { return x < 0 || y < 0 || z < 0 || x >= this.w || y >= this.h || z >= this.d ? 0 : this.a[this.i(x, y, z)]; }
  set(x, y, z, c) { x |= 0; y |= 0; z |= 0; if (x < 0 || y < 0 || z < 0 || x >= this.w || y >= this.h || z >= this.d) return this; this.a[this.i(x, y, z)] = c ? C(c) : 0; return this; }
  box(x, y, z, w, h, d, c) { const k = c ? C(c) : 0; for (let j = 0; j < h; j++) for (let l = 0; l < d; l++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j, Z = z + l; if (X >= 0 && Y >= 0 && Z >= 0 && X < this.w && Y < this.h && Z < this.d) this.a[this.i(X, Y, Z)] = k; } return this; }
  // same box mirrored across the depth axis
  sym(x, y, z, w, h, d, c) { this.box(x, y, z, w, h, d, c); return this.box(x, y, this.d - z - d, w, h, d, c); }
  ball(cx, cy, cz, rx, ry, rz, c) { const k = C(c); for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let z = Math.floor(cz - rz); z <= cz + rz; z++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const a = (x + .5 - cx) / rx, b = (y + .5 - cy) / ry, e = (z + .5 - cz) / rz; if (a * a + b * b + e * e <= 1 && x >= 0 && y >= 0 && z >= 0 && x < this.w && y < this.h && z < this.d) this.a[this.i(x, y, z)] = k; } return this; }
  cylY(cx, cz, r, y, h, c) { const k = C(c); for (let z = Math.floor(cz - r); z <= cz + r; z++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { if ((x + .5 - cx) ** 2 + (z + .5 - cz) ** 2 <= r * r) for (let j = 0; j < h; j++) if (x >= 0 && z >= 0 && x < this.w && z < this.d && y + j >= 0 && y + j < this.h) this.a[this.i(x, y + j, z)] = k; } return this; }
  cylX(cy, cz, r, x, w, c) { const k = C(c); for (let z = Math.floor(cz - r); z <= cz + r; z++) for (let y = Math.floor(cy - r); y <= cy + r; y++) { if ((y + .5 - cy) ** 2 + (z + .5 - cz) ** 2 <= r * r) for (let j = 0; j < w; j++) if (y >= 0 && z >= 0 && y < this.h && z < this.d && x + j >= 0 && x + j < this.w) this.a[this.i(x + j, y, z)] = k; } return this; }
}

const AOF = [0.5, 0.7, 0.86, 1];

// opts: scale, origin [x,y,z] in voxels, outline (world units), aoFloor
export function mesh(v, { scale = .25, origin = [v.w / 2, 0, v.d / 2], outline = 0, maxRun = 64 } = {}) {
  const dims = [v.w, v.h, v.d], S = [mk(), mk()];
  function mk() { return { p: [], n: [], c: [], ix: [] }; }
  const x = [0, 0, 0], q = [0, 0, 0];
  const at = (a, b, c) => v.get(a, b, c);
  for (let d = 0; d < 3; d++) {
    const u = (d + 1) % 3, w = (d + 2) % 3, U = dims[u], W = dims[w];
    const mask = new Int32Array(U * W);
    for (let dir = 1; dir >= -1; dir -= 2) {
      if (d === 1 && dir === -1 && v.noBottom) continue;
      for (let s = 0; s < dims[d]; s++) {
        let any = false;
        for (let b = 0; b < W; b++) for (let a = 0; a < U; a++) {
          x[d] = s; x[u] = a; x[w] = b;
          const c = v.a[v.i(x[0], x[1], x[2])]; let m = 0;
          if (c) {
            q[0] = x[0]; q[1] = x[1]; q[2] = x[2]; q[d] += dir;
            if (!at(q[0], q[1], q[2])) {
              const o = (du, dw) => { q[0] = x[0]; q[1] = x[1]; q[2] = x[2]; q[d] += dir; q[u] += du; q[w] += dw; return at(q[0], q[1], q[2]) ? 1 : 0; };
              const l = o(-1, 0), r = o(1, 0), dn = o(0, -1), up = o(0, 1);
              const ao = (s1, s2, cc) => s1 && s2 ? 0 : 3 - (s1 + s2 + cc);
              const a0 = ao(l, dn, o(-1, -1)), a1 = ao(r, dn, o(1, -1)), a2 = ao(r, up, o(1, 1)), a3 = ao(l, up, o(-1, 1));
              m = (c << 8) | a0 | a1 << 2 | a2 << 4 | a3 << 6; any = true;
            }
          }
          mask[a + U * b] = m;
        }
        if (!any) continue;
        for (let b = 0; b < W; b++) for (let a = 0; a < U;) {
          const m = mask[a + U * b]; if (!m) { a++; continue; }
          const ao = m & 255, flat = ao === 255 || ao === 170 || ao === 85 || ao === 0;
          let ww = 1, hh = 1;
          if (flat) {
            while (a + ww < U && ww < maxRun && mask[a + ww + U * b] === m) ww++;
            outer: while (b + hh < W && hh < maxRun) { for (let k = 0; k < ww; k++) if (mask[a + k + U * (b + hh)] !== m) break outer; hh++; }
          }
          for (let j = 0; j < hh; j++) for (let k = 0; k < ww; k++) mask[a + k + U * (b + j)] = 0;
          const P = PAL[m >> 8], g = S[P.glow ? 1 : 0], base = g.p.length / 3;
          const pt = (da, db) => { x[d] = s + (dir > 0 ? 1 : 0); x[u] = a + da; x[w] = b + db; g.p.push((x[0] - origin[0]) * scale, (x[1] - origin[1]) * scale, (x[2] - origin[2]) * scale); q[0] = q[1] = q[2] = 0; q[d] = dir; g.n.push(q[0], q[1], q[2]); };
          const A = [ao & 3, ao >> 2 & 3, ao >> 4 & 3, ao >> 6 & 3];
          pt(0, 0); pt(ww, 0); pt(ww, hh); pt(0, hh);
          for (const e of A) { const f = P.glow ? 1 : AOF[e]; g.c.push(P.r * f, P.g * f, P.b * f); }
          const f = A[0] + A[2] >= A[1] + A[3] ? [0, 1, 2, 0, 2, 3] : [1, 2, 3, 1, 3, 0];
          if (dir < 0) f.reverse();
          for (const e of f) g.ix.push(base + e);
          a += ww;
        }
      }
    }
  }
  const out = { solid: geo(S[0]), glow: geo(S[1]), hull: null };
  if (outline) out.hull = hull(v, scale, origin, outline);
  return out;
}
function geo(s) {
  if (!s.p.length) return null;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(s.p, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(s.n, 3));
  if (s.c.length) g.setAttribute('color', new THREE.Float32BufferAttribute(s.c, 3));
  g.setIndex(s.ix); return g;
}
function hull(v, scale, o, t) {
  const map = new Map(), P = [], N = [], ix = [], D = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  const vert = (x, y, z, n) => { const k = x + ',' + y + ',' + z; let i = map.get(k); if (i === undefined) { i = P.length / 3; map.set(k, i); P.push(x, y, z); N.push(0, 0, 0); } N[i * 3] += n[0]; N[i * 3 + 1] += n[1]; N[i * 3 + 2] += n[2]; return i; };
  for (let y = 0; y < v.h; y++) for (let z = 0; z < v.d; z++) for (let x = 0; x < v.w; x++) {
    if (!v.get(x, y, z)) continue;
    D.forEach((n, f) => {
      if (v.get(x + n[0], y + n[1], z + n[2])) return;
      const a = f >> 1, u = (a + 1) % 3, w = (a + 2) % 3, b = [x, y, z]; if (n[a] > 0) b[a]++;
      const c = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([i, j]) => { const p = b.slice(); p[u] += i; p[w] += j; return vert(p[0], p[1], p[2], n); });
      if (n[a] > 0) ix.push(c[0], c[2], c[1], c[0], c[3], c[2]); else ix.push(c[0], c[1], c[2], c[0], c[2], c[3]);
    });
  }
  const p = new Float32Array(P.length);
  for (let i = 0; i < P.length; i += 3) { const l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1; for (let k = 0; k < 3; k++) p[i + k] = (P[i + k] - o[k]) * scale + N[i + k] / l * t * 1.5; }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setIndex(ix); return g;
}

// shared materials -----------------------------------------------------------
export const MAT = {
  solid: new THREE.MeshLambertMaterial({ vertexColors: true }),
  glow: new THREE.MeshBasicMaterial({ vertexColors: true }),
  ink: new THREE.MeshBasicMaterial({ color: 0x140c22 }),
};
MAT.glow.color.setScalar(2.1);
// faint per-voxel tint so big flat areas still read as blocks
export function grain(mat, size, amt) {
  mat.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vVx;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvVx = position - normal*.01;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vVx;\nfloat h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}')
      .replace('#include <color_fragment>', `#include <color_fragment>\ndiffuseColor.rgb *= 1.0 + (h31(floor(vVx/${size.toFixed(4)})+7.0)-.5)*${amt.toFixed(3)};`);
  };
  return mat;
}
grain(MAT.solid, .25, .1);
export const WORLDMAT = grain(new THREE.MeshLambertMaterial({ vertexColors: true }), .5, .15);

// a drawable group from a voxel grid
export function build(v, opts = {}) {
  const m = mesh(v, opts), g = new THREE.Group(), mat = opts.mat || MAT.solid;
  const add = (geo, ma, cast) => { if (!geo) return; const o = new THREE.Mesh(geo, ma); o.castShadow = cast; o.receiveShadow = cast; g.add(o); return o; };
  add(m.solid, mat, true); add(m.glow, MAT.glow, false); add(m.hull, MAT.ink, false);
  return g;
}
