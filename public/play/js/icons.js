// Renders every voxel portrait and HUD icon to a PNG once at boot.
import * as THREE from '../vendor/three.module.min.js';
import { Vox, build } from './vox.js';
import * as M from './models.js';
export function renderIcons() {
  const r = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }), out = {}; r.setClearColor(0, 0);
  const shot = (g, size, w, { yaw = -.5, el = .42, y = 0, x = 0 } = {}) => { r.setSize(size, size, false); const s = new THREE.Scene(); s.add(new THREE.HemisphereLight('#dfe6ff', '#8a78b0', 2.3)); const d = new THREE.DirectionalLight('#fff3dd', 2.5); d.position.set(5, 7, 5); s.add(d); s.add(g); const box = new THREE.Box3().setFromObject(g), c = box.getCenter(new THREE.Vector3()); const cam = new THREE.OrthographicCamera(-w / 2, w / 2, w / 2, -w / 2, -50, 100); c.y += y; c.x += x; cam.position.set(c.x + Math.cos(yaw) * 10, c.y + el * 10, c.z - Math.sin(yaw) * 10); cam.lookAt(c); r.render(s, cam); return r.domElement.toDataURL('image/png'); };
  for (const k in M.PORTRAIT) out[k] = shot(M.PORTRAIT[k](), 420, 4.1, { yaw: k === 'goose' ? -.85 : -.6, el: .22 });
  out.present = shot(M.present(), 160, 2.3); out.boost = shot(M.beans(), 160, 3.5); { const v = new Vox(9, 8, 9); v.ball(4.5, 4, 4.5, 4.2, 3.6, 4.2, '#3a3152').box(2, 5, 2, 2, 2, 2, '#5b4e7c').set(6, 5, 6, '!#ff8a2b').set(6, 3, 8, '!#ff8a2b').set(8, 4, 4, '!#ffd34d').set(7, 6, 3, '!#ff8a2b'); out.coal = shot(build(v, { scale: .2, outline: .08 }), 160, 2.5); }
  for (const d of M.DEER) out['d_' + d.name] = shot(M.deer(d.cloth, 0, d.name === 'Rudolph'), 128, 2.5, { yaw: -.55, x: .75, y: .5 }); for (const d of M.DEER) out['t_' + d.cloth] = out['d_' + d.name];
  r.dispose(); r.forceContextLoss(); return out;
}
