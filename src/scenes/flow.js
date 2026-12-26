// Animated copper pathways: usual regulation versus disrupted regulation.
import * as THREE from '../../assets/vendor/three.module.min.js';
import { P, px } from './anatomy.js';
import { glowPoints, line, rand } from './materials.js';

const curve = (...names) => new THREE.CatmullRomCurve3(names.map((n) => new THREE.Vector3(...(P[n] || n))));

export function createFlow() {
  const group = new THREE.Group();
  const paths = {
    intake: curve('mouth', px(700, 285), 'throat', px(690, 470), 'stomach'),
    absorb: curve('stomach', px(752, 668), 'gut', px(628, 690), 'liver'),
    supply: curve('liver', 'heart', px(668, 345), px(652, 240), 'brain'),
    bile: curve('liver', 'gall', px(726, 692), 'gut', px(712, 745), 'out'),
  };
  const counts = { intake: 45, absorb: 55, supply: 35, bile: 80 };
  const colors = { intake: 0xd6aa6b, absorb: 0xd6aa6b, supply: 0x8fd0cc, bile: 0xf0a15f };
  const streams = Object.entries(paths).map(([name, path]) => {
    group.add(line(path.getPoints(90), name === 'bile' ? 0xc47a46 : 0x4e9a98, 0.35));
    const n = counts[name];
    const pts = glowPoints(new Array(n * 3).fill(0), colors[name], 0.11, 0.95);
    pts.frustumCulled = false;
    group.add(pts);
    return { name, path, pts, offsets: Array.from({ length: n }, (_, i) => i / n), jitter: Array.from({ length: n * 3 }, () => rand(0.035)) };
  });

  const cloud = (centre, n, rx, ry, rz) => {
    const pos = [];
    for (let i = 0; i < n; i++) {
      const d = new THREE.Vector3().randomDirection().multiplyScalar(Math.cbrt(Math.random()));
      pos.push(centre[0] + d.x * rx, centre[1] + d.y * ry, centre[2] + d.z * rz);
    }
    const c = glowPoints(pos, 0xf29a52, 0.09, 0.85); group.add(c); return c;
  };
  const stores = {
    liver: cloud(px(668, 610, 0.04), 260, 0.5, 0.28, 0.02),
    brain: cloud(px(668, 132, 0.04), 90, 0.4, 0.34, 0.02),
    eyes: cloud(px(730, 172, 0.05), 20, 0.24, 0.06, 0.02),
    kidneys: cloud(px(686, 700, 0.02), 30, 0.45, 0.14, 0.02),
  };

  const tmp = new THREE.Vector3();
  let time = 0;
  const state = { w: 0 }; // 0 = usual regulation, 1 = Wilson's disease
  function update(dt) {
    time += dt;
    for (const s of streams) {
      const a = s.pts.geometry.attributes.position;
      // Less copper leaves through bile when regulation is disrupted.
      const visible = s.name === 'bile' ? Math.round(s.offsets.length * (1 - 0.88 * state.w)) : s.offsets.length;
      const step = Math.max(1, Math.round(s.offsets.length / Math.max(1, visible)));
      s.offsets.forEach((o, i) => {
        s.path.getPointAt((((o + time * 0.085) % 1) + 1) % 1, tmp);
        const hide = i % step !== 0 ? 99 : 0;
        a.setXYZ(i, tmp.x + s.jitter[i * 3] + hide, tmp.y + s.jitter[i * 3 + 1], tmp.z + s.jitter[i * 3 + 2]);
      });
      a.needsUpdate = true;
    }
    // Accumulation is progressive: liver first, other tissues later.
    const ramp = (from, to) => Math.min(1, Math.max(0, (state.w - from) / (to - from)));
    const fill = { liver: ramp(0, 0.65), brain: ramp(0.55, 1), eyes: ramp(0.7, 1), kidneys: ramp(0.7, 1) };
    for (const [k, c] of Object.entries(stores)) c.geometry.setDrawRange(0, Math.floor(c.geometry.attributes.position.count * fill[k]));
  }
  update(0);
  return { group, state, update };
}
