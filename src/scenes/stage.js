// Renderer, camera framing, lighting and the frame loop.
import * as THREE from '../../assets/vendor/three.module.min.js';
import { light } from './materials.js';
import { tween } from '../animations/transitions.js';
import { motion } from '../utils/motion.js';

export function createStage(canvas, { onLost }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x081321);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  scene.add(light(0xc47a46, 9, 0.11, [-2.5, 1.5, -4]), light(0x4e9a98, 11, 0.09, [3, -2, -5]), light(0xd6aa6b, 4, 0.08, [0, 3, -3]));

  // View = what to look at, and the half-width / half-height that must fit on screen.
  const view = { x: 0, y: 0, z: 0, w: 2.4, h: 2.4 };
  const free = { x: 0, y: 0, w: 1, h: 1 };
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  let ratio = Math.min(devicePixelRatio || 1, innerWidth < 820 ? 1.5 : 1.75);

  function measure() {
    const W = innerWidth, H = innerHeight;
    renderer.setPixelRatio(ratio);
    renderer.setSize(W, H, false);
    const side = W > 820 || (H <= 520 && W >= 560);
    const panel = document.getElementById('panel').getBoundingClientRect();
    free.x = 0; free.y = 56;
    free.w = side ? panel.left : W;
    free.h = (side ? H - 90 : panel.top + 30) - free.y;
    camera.aspect = W / H;
    camera.setViewOffset(W, H, W / 2 - (free.x + free.w / 2), H / 2 - (free.y + free.h / 2), W, H);
  }

  function place() {
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const fitH = view.h / (tan * (free.h / innerHeight));
    const fitW = view.w / (tan * camera.aspect * (free.w / innerWidth));
    const d = Math.max(fitH, fitW);
    camera.position.set(view.x + pointer.sx * d * 0.05, view.y - pointer.sy * d * 0.035, view.z + d);
    camera.lookAt(view.x, view.y, view.z);
  }

  function frame(v, duration = 1.8) { tween(view, { x: 0, y: 0, z: 0, ...v, duration }); }

  const tickers = [];
  let last = performance.now(), slow = 0, frames = 0;
  renderer.setAnimationLoop((now) => {
    const raw = (now - last) / 1000; last = now;
    const dt = Math.min(Math.max(raw, 0), 0.05); // first frame can be negative
    // Drop resolution once if the device struggles.
    if (!document.hidden && frames++ > 30 && ratio > 1) { slow = raw > 0.034 ? slow + 1 : Math.max(0, slow - 1); if (slow > 60) { ratio = 1; measure(); } }
    const still = motion.reduced;
    pointer.sx += ((still ? 0 : pointer.x) - pointer.sx) * 0.04;
    pointer.sy += ((still ? 0 : pointer.y) - pointer.sy) * 0.04;
    place();
    camera.updateMatrixWorld();
    tickers.forEach((t) => t(still ? 0 : dt));
    renderer.render(scene, camera);
  });

  addEventListener('resize', measure);
  addEventListener('pointermove', (e) => { pointer.x = (e.clientX / innerWidth) * 2 - 1; pointer.y = (e.clientY / innerHeight) * 2 - 1; });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); renderer.setAnimationLoop(null); onLost(); });
  measure();

  const v3 = new THREE.Vector3();
  return {
    scene, camera, renderer, frame, measure,
    onTick: (f) => tickers.push(f),
    project(position) {
      v3.copy(position).project(camera);
      return { x: ((v3.x + 1) / 2) * innerWidth, y: ((1 - v3.y) / 2) * innerHeight, visible: v3.z < 1 };
    },
  };
}
