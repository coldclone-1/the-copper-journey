import * as THREE from '../../assets/vendor/three.module.min.js';

export const rand = (s = 1) => (Math.random() - 0.5) * 2 * s;

let sprite;
export function glowTexture() {
  if (sprite) return sprite;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,.75)');
  r.addColorStop(0.55, 'rgba(255,255,255,.16)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  sprite = new THREE.CanvasTexture(c);
  return sprite;
}

export function pointsMaterial(color, size, opacity) {
  return new THREE.PointsMaterial({ color, size, opacity, map: glowTexture(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
}

export function glowPoints(positions, color, size, opacity) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const pts = new THREE.Points(geo, pointsMaterial(color, size, opacity));
  pts.userData.base = opacity;
  return pts;
}

export function light(color, size, opacity, position) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color, opacity, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  s.scale.setScalar(size); s.position.set(...position);
  return s;
}

export function line(points, color, opacity) {
  const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
  l.userData.base = opacity;
  return l;
}
