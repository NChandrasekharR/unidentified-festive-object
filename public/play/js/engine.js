// Renderer, bloom, voxel smoke, flashes and snow.
import * as THREE from '../vendor/three.module.min.js';
import { World, REGIONS, GLOWTEX, FLY } from './world.js';

const FS = `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qcam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), qs = new THREE.Scene(); quad.frustumCulled = false; qs.add(quad);
const sm = (f, u) => new THREE.ShaderMaterial({ vertexShader: FS, fragmentShader: 'varying vec2 v;\n' + f, uniforms: u, depthTest: false, depthWrite: false });

export class Engine {
  constructor(canvas, { film = false } = {}) {
    this.film = film;
    const r = this.r = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: film });
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.autoClear = true;
    this.scene = new THREE.Scene(); this.scene.fog = new THREE.Fog('#26336f', 120, 260);
    this.cam = new THREE.PerspectiveCamera(27, 1.78, 2, 900);
    this.hemi = new THREE.HemisphereLight(); this.sun = new THREE.DirectionalLight(); this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); this.sun.shadow.normalBias = .35; this.sun.shadow.bias = -.0004;
    Object.assign(this.sun.shadow.camera, { near: 1, far: 190 }); this.scene.add(this.hemi, this.sun, this.sun.target);
    this.view = { x: 0, y: 6, z: 0, dist: 78, pitch: .92, yaw: Math.PI / 4, roll: 0, fov: 27 }; this.shake = 0; this.flashAmt = 0; this.sat = 1.08; this.vig = .34; this.t = 0; this.sunY = 72;
    this.actors = new THREE.Group(); this.scene.add(this.actors);
    this.initParts(); this.initPost(); this.quality = 1; this.resize();
  }
  setRegion(id) {
    if (this.world) { this.scene.remove(this.world.group); this.world.dispose(); }
    this.world = new World(id); this.scene.add(this.world.group); const L = REGIONS[id].light, k = .84;
    this.hemi.color.set(L.sky); this.hemi.groundColor.set(L.gnd); this.hemi.intensity = L.hemi * k; this.sun.color.set(L.sun); this.sun.intensity = L.sunI * k; this.scene.fog.color.set(L.fog); this.scene.background = new THREE.Color(L.fog); this.snow.visible = !!REGIONS[id].snow; this.region = id; this.tint = this.tintBase = REGIONS[id].tint;
  }
  // cinematic sky for the low-angle shots: gradient, stars, moon, aurora
  makeSky() { const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { t: { value: 0 }, top: { value: new THREE.Color('#0d0a33') }, hor: { value: new THREE.Color('#4a2f8f') }, au: { value: 1 }, ms: { value: .75 }, moon: { value: new THREE.Vector3(-.02, .12, -1).normalize() } }, vertexShader: 'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}', fragmentShader: `varying vec3 d;uniform float t,au;uniform float ms;uniform vec3 top,hor,moon;float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.34,y),.8));
      vec3 g=floor(n*130.);float s=step(.9965,h(g));c+=s*(.55+.45*sin(t*3.+h(g+3.)*40.))*smoothstep(.0,.06,y)*vec3(1.1,1.1,1.3);
      float a=atan(n.x,n.z);float w=.07+.03*sin(a*3.+t*.25)+.03*sin(a*9.-t*.5);float b=smoothstep(w,w+.015,y)*exp(-(y-w)*11.);float r=.55+.45*sin(a*46.+sin(a*11.+t*.6)*3.);c+=au*b*r*mix(vec3(.1,1.,.55),vec3(.6,.25,1.),smoothstep(w,w+.22,y))*.75;
      vec3 q=n-moon;vec3 u=normalize(cross(vec3(0.,1.,0.),moon)),v=cross(moon,u);vec2 p=vec2(dot(q,u),dot(q,v))/ms;vec2 k=floor(p*90.)/90.;float md=length(k+.0055);float on=step(md,.105)*step(0.,dot(n,moon));vec3 mc=vec3(.93,.86,.68)*(1.-.16*step(length(k-vec2(.03,.02)),.026)-.16*step(length(k+vec2(.04,.03)),.034)-.12*step(length(k+vec2(-.035,.05)),.018));c=mix(c,mc,on);c+=vec3(.7,.6,.9)*exp(-max(0.,length(p)-.1)*9.)*.3*step(0.,dot(n,moon))*(1.-on);gl_FragColor=vec4(c,1.);}` }); this.sky = new THREE.Mesh(new THREE.SphereGeometry(5, 32, 16), m); this.sky.frustumCulled = false; this.sky.renderOrder = -5; this.sky.visible = false; this.scene.add(this.sky); }
  night(on, { hor = '#4a2f8f', top = '#0d0a33', near = 130, far = 215, k = .8 } = {}) { if (!this.sky) this.makeSky(); this.sky.visible = on; const L = REGIONS[this.region].light, f = this.scene.fog; if (on) { this.sky.material.uniforms.hor.value.set(hor); this.sky.material.uniforms.top.value.set(top); f.color.set(hor); f.near = near; f.far = far; this.hemi.color.set('#9a9cff'); this.hemi.groundColor.set('#4a3a86'); this.hemi.intensity = 1.9 * k; this.sun.color.set('#dfe4ff'); this.sun.intensity = 1.9 * k; } else { f.color.set(L.fog); f.near = 120; f.far = 260; this.hemi.color.set(L.sky); this.hemi.groundColor.set(L.gnd); this.hemi.intensity = L.hemi * .84; this.sun.color.set(L.sun); this.sun.intensity = L.sunI * .84; } this.scene.background.copy(f.color); }
  // ---- voxel particles ----
  initParts() {
    const mk = (n, mat) => { const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), mat, n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); m.instanceColor.setUsage(THREE.DynamicDrawUsage); m.frustumCulled = false; m.count = 0; this.scene.add(m); return { m, a: [], n }; };
    this.pS = mk(3600, new THREE.MeshLambertMaterial()); this.pG = mk(1800, new THREE.MeshBasicMaterial()); this.pG.m.material.color.setScalar(2); this.cc = new Map();
    // flashes: additive billboards; rings: ground/plane shockwaves
    this.fl = []; const fg = new THREE.PlaneGeometry(1, 1), rg = new THREE.RingGeometry(.86, 1, 48); rg.rotateX(-Math.PI / 2);
    for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(fg, new THREE.MeshBasicMaterial({ map: GLOWTEX, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); m.visible = false; m.renderOrder = 5; this.scene.add(m); this.fl.push({ m, t: 1, d: 1 }); }
    this.rings = []; for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false })); m.visible = false; m.renderOrder = 4; this.scene.add(m); this.rings.push({ m, t: 1, d: 1 }); }
    const n = 1500, p = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) p[i] = Math.abs(Math.sin(i * 78.233 + 1.3) * 43758.5453) % 1; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    this.snowU = { t: { value: 0 }, c: { value: new THREE.Vector3() }, s: { value: 1 } };
    this.snow = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: this.snowU, transparent: true, depthWrite: false, vertexShader: 'uniform float t,s;uniform vec3 c;varying float a;void main(){vec3 b=vec3(110.,44.,110.);vec3 p=position*b;p.y-=t*(5.+position.x*4.);p.x+=sin(t+position.z*30.)*1.6+t*3.;p=mod(p-c+b*.5,b)+c-b*.5;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=s*(1.5+position.z*2.6)*90./-m.z;a=.75;}', fragmentShader: 'varying float a;void main(){gl_FragColor=vec4(1.,1.,1.,a);}' })); this.snow.frustumCulled = false; this.scene.add(this.snow);
  }
  color(h) { let c = this.cc.get(h); if (!c) { c = new THREE.Color(h); this.cc.set(h, c); } return c; }
  puff(x, y, z, o = {}) { const P = o.glow ? this.pG : this.pS; if (P.a.length >= P.n) P.a.shift(); P.a.push({ x, y, z, vx: o.vx || 0, vy: o.vy || 0, vz: o.vz || 0, s: o.s ?? .6, g: o.grow ?? 1, t: 0, l: o.l ?? 1, c: this.color(o.c || '#fff'), gr: o.grav || 0, dr: o.drag ?? 1.5 }); }
  burst(x, y, z, n, cols, { sp = 12, s = .5, l = .8, grav = 14, glow = 0, up = 3, grow = -.6 } = {}) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, e = Math.acos(2 * Math.random() - 1) - 1.57, k = sp * (.35 + Math.random() * .75); this.puff(x, y, z, { vx: Math.cos(a) * Math.cos(e) * k, vy: Math.sin(e) * k + up, vz: Math.sin(a) * Math.cos(e) * k, s: s * (.6 + Math.random() * .9), l: l * (.6 + Math.random() * .7), c: cols[Math.random() * cols.length | 0], grav, glow, drag: 1.2, grow }); } }
  flash(x, y, z, size, color, d = .28) { const f = this.fl.reduce((a, b) => b.t / b.d > a.t / a.d ? b : a); f.t = 0; f.d = d; f.s = size; f.m.position.set(x, y, z); f.m.material.color.set(color).multiplyScalar(1.7); f.c = f.m.material.color.clone(); f.m.visible = true; }
  ring(x, y, z, r0, r1, color, d = .5) { const f = this.rings.reduce((a, b) => b.t / b.d > a.t / a.d ? b : a); f.t = 0; f.d = d; f.r0 = r0; f.r1 = r1; f.m.position.set(x, y, z); f.m.material.color.set(color).multiplyScalar(1.3); f.m.visible = true; }
  explode(x, y, z, k = 1, cols = ['#ffd34d', '#ff8a2b', '#ff4a3a', '#fff6d8'], smoke = 1) { this.flash(x, y, z, 17 * k, '#ffb45a', .3); this.ring(x, y, z, 1, 7.5 * k, '#fff3c8', .38); this.burst(x, y, z, 16 * k | 0, cols, { sp: 17 * k, s: .75, glow: 1, l: .55, grav: 6 }); if (smoke) this.burst(x, y, z, 12 * k | 0, ['#4a3f5e', '#6a5c80', '#2c2440', '#8d7fa5'], { sp: 7 * k, s: 1.25, l: 1.2, grav: -2, grow: .8 }); this.shake = Math.max(this.shake, .55 * k); }
  step(dt) {
    this.t += dt;
    for (const P of [this.pS, this.pG]) { const a = P.a; let k = 0; for (let i = 0; i < a.length; i++) { const p = a[i]; p.t += dt; if (p.t >= p.l) continue; const d = Math.exp(-p.dr * dt); p.vx *= d; p.vz *= d; p.vy = p.vy * d - p.gr * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < 1.1 && p.gr > 0) { p.y = 1.1; p.vy = 0; } a[k++] = p; } a.length = k; }
    for (const f of this.fl) if (f.m.visible) { f.t += dt; const q = f.t / f.d; if (q >= 1) { f.m.visible = false; continue; } f.m.scale.setScalar(f.s * (.6 + q * .5)); f.m.material.color.copy(f.c).multiplyScalar((1 - q) ** 1.6); }
    for (const f of this.rings) if (f.m.visible) { f.t += dt; const q = f.t / f.d; if (q >= 1) { f.m.visible = false; continue; } f.m.scale.setScalar(f.r0 + (f.r1 - f.r0) * (1 - (1 - q) ** 3)); f.m.material.opacity = (1 - q); }
    this.shake = Math.max(0, this.shake - dt * 2.1); this.flashAmt = Math.max(0, this.flashAmt - dt * 4);
  }
  upload() {
    for (const P of [this.pS, this.pG]) { const M = P.m.instanceMatrix.array, C = P.m.instanceColor.array; P.a.forEach((p, i) => { const q = p.t / p.l, s = p.s * Math.max(.01, (1 + p.g * q)) * (q > .6 ? (1 - q) / .4 : 1) * (q < .06 ? .5 + q * 8 : 1), o = i * 16; M[o] = M[o + 5] = M[o + 10] = s; M[o + 1] = M[o + 2] = M[o + 3] = M[o + 4] = M[o + 6] = M[o + 7] = M[o + 8] = M[o + 9] = M[o + 11] = 0; M[o + 12] = p.x; M[o + 13] = p.y; M[o + 14] = p.z; M[o + 15] = 1; C[i * 3] = p.c.r; C[i * 3 + 1] = p.c.g; C[i * 3 + 2] = p.c.b; }); P.m.count = P.a.length; P.m.instanceMatrix.needsUpdate = P.m.instanceColor.needsUpdate = true; }
  }
  initPost() {
    const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    this.rt = new THREE.WebGLRenderTarget(8, 8, { ...o, samples: 4 }); this.b = [0, 1, 2, 3].map(() => new THREE.WebGLRenderTarget(8, 8, { ...o, depthBuffer: false }));
    const T = () => ({ value: null }), V = () => ({ value: new THREE.Vector2() });
    this.mBright = sm('uniform sampler2D t;uniform vec2 p;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i%2)*2.-1.,float(i/2)*2.-1.);c+=min(texture2D(t,v+o*p).rgb,vec3(6.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.92,1.5,l),1.);}', { t: T(), p: V() });
    this.mBlur = sm('uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+d*1.385).rgb+texture2D(t,v-d*1.385).rgb)*.316;c+=(texture2D(t,v+d*3.231).rgb+texture2D(t,v-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}', { t: T(), d: V() });
    this.mComp = sm(`uniform sampler2D t,b0,b1;uniform vec3 tint;uniform float sat,vig,fl,time,grain;
      void main(){vec3 c=texture2D(t,v).rgb+texture2D(b0,v).rgb*.55+texture2D(b1,v).rgb*.75;c*=tint;
      float l=dot(c,vec3(.25,.65,.1));c=mix(vec3(l),c,sat);c=max(c,0.);c=c*(1.+c*.06)/(1.+c*.26);c*=1.2;
      vec2 q=v-.5;c*=1.-vig*smoothstep(.18,.62,dot(q,q)*1.7);c=mix(c,vec3(1.),fl);
      c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));
      c+=(fract(sin(dot(gl_FragCoord.xy+time,vec2(12.9,78.2)))*43758.5)-.5)*grain;gl_FragColor=vec4(c,1.);}`, { t: T(), b0: T(), b1: T(), tint: { value: new THREE.Vector3(1, 1, 1) }, sat: { value: 1 }, vig: { value: .3 }, fl: { value: 0 }, time: { value: 0 }, grain: { value: this.film ? 0 : .014 } });
  }
  resize(w = innerWidth, h = innerHeight, pr) { pr = pr || Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (w * h))) * this.quality; this.w = w; this.h = h; this.r.setPixelRatio(pr); this.r.setSize(w, h, false); const W = Math.max(2, w * pr | 0), H = Math.max(2, h * pr | 0); this.rt.setSize(W, H); this.b[0].setSize(W >> 2, H >> 2); this.b[1].setSize(W >> 2, H >> 2); this.b[2].setSize(W >> 4, H >> 4); this.b[3].setSize(W >> 4, H >> 4); this.cam.aspect = w / h; this.snowU.s.value = H / 720; }
  pass(m, target) { quad.material = m; this.r.setRenderTarget(target); this.r.render(qs, qcam); }
  render() {
    const v = this.view, c = this.cam, s = this.shake * this.shake * 2.4, n = (a, b) => Math.sin(this.t * a + b) * s;
    c.fov = v.fov; c.updateProjectionMatrix(); const cp = Math.cos(v.pitch), sp = Math.sin(v.pitch); const tx = v.x + n(61, 0), ty = v.y + n(73, 2), tz = v.z + n(57, 4);
    c.position.set(tx + Math.sin(v.yaw) * cp * v.dist, ty + sp * v.dist, tz + Math.cos(v.yaw) * cp * v.dist); c.up.set(0, 1, 0); c.lookAt(tx, ty, tz); if (v.roll) c.rotateZ(v.roll + n(47, 1) * .01);
    const R = this.shadowR || 58, S = this.sun, k = 2 * R / 2048, sx = Math.round(v.x / k) * k, sz = Math.round(v.z / k) * k; Object.assign(S.shadow.camera, { left: -R, right: R, top: R, bottom: -R }); S.shadow.camera.updateProjectionMatrix(); S.target.position.set(sx, 0, sz); { const o = this.sunOff || [22, this.sunY, -9]; S.position.set(sx + o[0], o[1], sz + o[2]); }
    this.world?.wrap(v.x, v.z); for (const f of this.fl) if (f.m.visible) f.m.quaternion.copy(c.quaternion);
    if (this.sky?.visible) this.sky.material.uniforms.t.value = this.t; this.snowU.t.value = this.t; this.snowU.c.value.set(v.x, v.y + 8, v.z); this.upload();
    const r = this.r; if (!this.film) { r.shadowMap.autoUpdate = false; this.sf = (this.sf || 0) + 1; if (this.quality > .95 || this.sf % 2) r.shadowMap.needsUpdate = true; } r.setRenderTarget(this.rt); r.clear(); r.render(this.scene, c);
    const B = this.b, U = this.mBright.uniforms, L = this.mBlur.uniforms; U.t.value = this.rt.texture; U.p.value.set(1 / this.rt.width, 1 / this.rt.height); this.pass(this.mBright, B[0]);
    const bl = (a, b, k) => { L.t.value = a.texture; L.d.value.set(k / a.width, 0); this.pass(this.mBlur, b); L.t.value = b.texture; L.d.value.set(0, k / a.height); this.pass(this.mBlur, a); };
    bl(B[0], B[1], 1); L.t.value = B[0].texture; L.d.value.set(1 / B[0].width, 1 / B[0].height); this.pass(this.mBlur, B[2]); bl(B[2], B[3], 1); bl(B[2], B[3], 1.6);
    const C = this.mComp.uniforms; C.t.value = this.rt.texture; C.b0.value = B[0].texture; C.b1.value = B[2].texture; C.sat.value = this.sat; C.vig.value = this.vig; C.fl.value = Math.min(.85, this.flashAmt); C.time.value = this.t % 10; C.tint.value.fromArray(this.tint || [1, 1, 1]); this.pass(this.mComp, null);
  }
  // world -> screen in CSS px
  project(x, y, z) { const p = this._p || (this._p = new THREE.Vector3()); p.set(x, y, z).project(this.cam); return { x: (p.x * .5 + .5) * this.w, y: (-p.y * .5 + .5) * this.h, z: p.z }; }
  // screen -> point on the flight plane
  unproject(sx, sy) { const r = this._r || (this._r = new THREE.Raycaster()); r.setFromCamera({ x: sx / this.w * 2 - 1, y: -(sy / this.h) * 2 + 1 }, this.cam); const o = r.ray.origin, d = r.ray.direction, t = (FLY - o.y) / d.y; return { x: o.x + d.x * t, z: o.z + d.z * t }; }
}
