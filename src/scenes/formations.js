// Target positions for the particle system, one function per composition.
import { P } from './anatomy.js';
import { rand } from './materials.js';

const TAU = Math.PI * 2;
const dir = () => { const u = rand(1), a = Math.random() * TAU, s = Math.sqrt(1 - u * u); return [s * Math.cos(a), u, s * Math.sin(a)]; };
const around = (c, r, spread = 1) => { const d = dir(), k = r * Math.cbrt(Math.random()); return [c[0] + d[0] * k * spread, c[1] + d[1] * k, c[2] + d[2] * k]; };
const dust = () => [rand(9), rand(6), -2 - Math.random() * 6];

export const element = (i, n) => {
  if (i < n * 0.55) { const d = dir(), r = 1.15 + rand(0.05); return [d[0] * r, d[1] * r, d[2] * r]; }
  if (i < n * 0.82) {
    const a = Math.random() * TAU, ring = i % 3, r = 1.65 + ring * 0.28 + rand(0.02), t = [0.5, -0.7, 1.9][ring];
    return [Math.cos(a) * r, Math.sin(a) * r * Math.cos(t), Math.sin(a) * r * Math.sin(t)];
  }
  return dust();
};
export const ambient = () => dust();

// A share of the particles gathers at chosen places; the rest stays in the background.
export const gather = (spots, share = 0.3, radius = 0.4) => (i, n) =>
  i < n * share ? around(P[spots[i % spots.length]] || spots[i % spots.length], radius) : dust();

export const network = (nodes) => (i, n) => {
  if (i < n * 0.3) return around(nodes[i % nodes.length], 0.22);
  if (i < n * 0.55) { const node = nodes[i % nodes.length], t = Math.random(); return [node[0] * t + rand(0.03), node[1] * t + rand(0.03), rand(0.03)]; }
  if (i < n * 0.65) return around([0, 0, 0], 0.4);
  return dust();
};

export const journey = (curve) => (i, n) => {
  if (i < n * 0.6) { const p = curve.getPoint(Math.random()); return [p.x + rand(0.09), p.y + rand(0.09), p.z + rand(0.09)]; }
  return dust();
};

export const balanced = (i, n) => {
  if (i < n * 0.82) {
    const k = i % 3, a = Math.random() * TAU, r = 1.9 + rand(0.02), t = (k * Math.PI) / 3;
    const x = Math.cos(a) * r, y = Math.sin(a) * r * 0.42;
    return [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t), Math.sin(a) * 0.6 + rand(0.02)];
  }
  if (i < n * 0.88) return around([0, 0, 0], 0.3);
  return dust();
};
