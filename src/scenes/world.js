// Decides what each chapter (and each selection) looks like.
import * as THREE from '../../assets/vendor/three.module.min.js';
import { createStage } from './stage.js';
import { createSwarm } from './particles.js';
import { createFigure, createEyes, px, v, EYE_FOCUS } from './anatomy.js';
import { createFlow } from './flow.js';
import * as form from './formations.js';
import { light, line, glowPoints, rand } from './materials.js';
import { tween } from '../animations/transitions.js';
import { motion } from '../utils/motion.js';

export function createWorld(canvas, { hotspots, onLost, onCore }) {
  const stage = createStage(canvas, { onLost });
  const { scene } = stage;
  const swarm = createSwarm(innerWidth < 820 ? 1600 : 3200);
  const figure = createFigure(onLost); // if the image cannot load, use the flat fallback
  const eyes = createEyes();
  const flow = createFlow();
  scene.add(figure.mesh, swarm.points, flow.group, eyes);

  // Hero structure: the opening (and closing) copper particle.
  const core = new THREE.Group();
  const wire = (r, detail, color, opacity) => {
    const m = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(r, detail)),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
    m.userData.base = opacity; return m;
  };
  const heart = light(0xffc48a, 1.5, 0.95, [0, 0, 0]);
  core.add(wire(0.62, 1, 0xd6aa6b, 0.55), wire(1.0, 0, 0xc47a46, 0.4), heart, light(0xc47a46, 3.4, 0.35, [0, 0, 0]));
  core.add(glowPoints(new THREE.IcosahedronGeometry(1.0, 0).attributes.position.array, 0xf1c28a, 0.16, 0.9));
  scene.add(core);

  // Diagnostic network.
  const nodes = Array.from({ length: 7 }, (_, i) => { const a = Math.PI / 2 - (i / 7) * Math.PI * 2; return [Math.cos(a) * 2.05, Math.sin(a) * 1.85, 0]; });
  const network = new THREE.Group();
  const spokes = nodes.map((n) => { const l = line([new THREE.Vector3(...n), new THREE.Vector3()], 0x4e9a98, 0.3); network.add(l); return l; });
  const orbs = nodes.map((n) => { const w = wire(0.24, 0, 0xd6aa6b, 0.7); w.position.set(...n); network.add(w); return w; });
  const hub = wire(0.46, 1, 0x4e9a98, 0.6);
  network.add(hub, light(0x4e9a98, 1.5, 0.5, [0, 0, 0]));
  scene.add(network);

  // Treatment path.
  const path = new THREE.CatmullRomCurve3([[-2.6, -1.5, 0], [-1.7, -0.9, 0.3], [-0.6, -1.0, 0], [0, 0, -0.2], [0.7, 0.8, 0], [1.6, 0.8, 0.3], [2.5, 1.6, 0]].map((p) => new THREE.Vector3(...p)));
  const stops = [0.17, 0.5, 0.83].map((t) => path.getPointAt(t));
  const road = new THREE.Group();
  road.add(line(path.getPoints(160), 0xd6aa6b, 0.55));
  const markers = stops.map((s) => { const w = wire(0.26, 1, 0x4e9a98, 0.6); w.position.copy(s); road.add(w); return w; });
  scene.add(road);

  // Cross-fade whole groups, remembering each material's own opacity.
  const fades = new Map();
  function fade(group, level) {
    if (!fades.has(group)) {
      const state = { k: 0 };
      fades.set(group, state);
      group.traverse((o) => { if (o.material?.opacity !== undefined && !o.material.isShaderMaterial) o.userData.base ??= o.material.opacity; });
    }
    tween(fades.get(group), { k: level, duration: 1.2 });
  }
  function applyFades() {
    for (const [group, { k }] of fades) {
      group.visible = k > 0.002;
      group.traverse((o) => { if (o.userData.base !== undefined && o.material) o.material.opacity = o.userData.base * k; });
    }
  }
  // How strongly each organ glows (0 = cool, 1 = copper), and which one is spotlit.
  const F = figure.uniforms;
  const glow = (liver, brain, eye) => {
    tween(F.uLiver, { value: liver, duration: 1.1 });
    tween(F.uBrain, { value: brain, duration: 1.1 });
    tween(F.uEyes, { value: eye, duration: 1.1 });
  };
  const SPOTS = { liver: [672, 610, 145, 105], brain: [665, 135, 125, 125], other: [695, 600, 190, 200] };
  function spotlight(id) {
    if (SPOTS[id]) F.uSpot.value.copy(figure.region(...SPOTS[id]));
    tween(F.uDim, { value: SPOTS[id] ? 1 : 0, duration: 1.1 });
  }

  const FULL = { x: 0, y: 2.3, w: 1.55, h: 1.9 };
  let chapter = null;

  function show(id, selected) {
    const changed = id !== chapter;
    chapter = id;
    const bodyOn = ['balance', 'change', 'organs', 'signs'].includes(id);
    const eyeView = id === 'organs' && selected === 'eyes';
    tween(F.uOpacity, { value: bodyOn ? (eyeView ? 0.1 : 1) : 0, duration: 1.2 });
    fade(eyes, eyeView ? 1 : 0);
    spotlight(id === 'organs' ? selected : null);
    fade(core, id === 'element' ? 1 : id === 'closing' ? 0.75 : 0);
    fade(flow.group, id === 'balance' || id === 'change' ? 1 : 0);
    fade(network, id === 'diagnosis' ? 1 : 0);
    fade(road, id === 'treatment' ? 1 : 0);
    tween(swarm.uniforms.uExpand, { value: 0, duration: 1.6 });
    hotspots.select(selected);

    let target = form.ambient, view = FULL;
    if (id === 'element') { target = form.element; view = { x: 0, y: 0, w: 2.3, h: 2.3 }; }
    if (id === 'balance' || id === 'change') {
      // Organ glow follows the pathway state; see the frame loop below.
      const w = id === 'change' && selected === 'wilson' ? 1 : 0;
      tween(flow.state, { w, duration: w ? 6 : 2, ease: 'none' });
    }
    if (id === 'organs') {
      const views = {
        liver: { x: -0.09, y: 1.15, w: 0.8, h: 0.6 }, brain: { x: -0.02, y: 3.5, w: 0.7, h: 0.62 },
        eyes: { x: EYE_FOCUS[0], y: EYE_FOCUS[1], z: 0.09, w: 0.4, h: 0.28 }, other: { x: 0, y: 1.4, w: 1.1, h: 1.05 },
      };
      view = views[selected] || FULL;
      glow(!selected || selected === 'liver' ? 1 : 0.2, !selected || selected === 'brain' ? 1 : 0.2, !selected || selected === 'eyes' ? 1 : 0.2);
      const spots = { liver: ['liver'], brain: ['brain'], other: ['kidneyL', 'kidneyR', 'heart'] }[selected];
      target = spots ? form.gather(spots, 0.07, 0.4) : form.ambient;
    }
    if (id === 'signs') {
      glow(selected === 'hepatic' || !selected ? 1 : 0.2, selected !== 'hepatic' ? 1 : 0.2, selected === 'neuro' ? 1 : 0.2);
      const spots = { hepatic: ['liver'], neuro: ['brain', 'throat', 'handL', 'handR'], psych: ['brain'] }[selected];
      target = spots ? form.gather(spots, 0.1, 0.3) : form.ambient;
    }
    if (id === 'diagnosis') {
      target = form.network(nodes); view = { x: 0, y: 0, w: 2.55, h: 2.4 };
      const k = hotspots.ids.indexOf(selected);
      spokes.forEach((s, i) => { s.userData.base = i === k ? 1 : 0.3; });
      orbs.forEach((o, i) => tween(o.scale, { x: i === k ? 1.6 : 1, y: i === k ? 1.6 : 1, z: i === k ? 1.6 : 1, duration: 0.6 }));
    }
    if (id === 'treatment') {
      target = form.journey(path); view = { x: 0, y: 0, w: 3.0, h: 2.1 };
      const k = hotspots.ids.indexOf(selected);
      markers.forEach((m, i) => { const s = i === k ? 1.7 : 1; tween(m.scale, { x: s, y: s, z: s, duration: 0.6 }); });
    }
    if (id === 'closing') { target = form.balanced; view = { x: 0, y: 0, w: 2.3, h: 1.9 }; }

    // Within flow chapters a selection only changes the flow, not the background.
    if (changed || ['organs', 'signs'].includes(id)) {
      swarm.retarget(target);
      swarm.uniforms.uMix.value = motion.reduced ? 1 : 0;
      tween(swarm.uniforms.uMix, { value: 1, duration: 2.2, ease: 'power1.inOut' });
    }
    tween(swarm.uniforms.uOpacity, { value: bodyOn ? (id === 'balance' || id === 'change' ? 0.25 : 0.55) : 1 });
    stage.frame(view);
  }

  // Where the hotspot buttons sit in each chapter.
  function anchors(id, items) {
    const at = {
      balance: { food: [v('mouth')], absorb: [v('gut')], liver: [new THREE.Vector3(...px(600, 600)), true], bile: [v('gall')] },
      organs: { liver: [new THREE.Vector3(...px(605, 610)), true], brain: [new THREE.Vector3(...px(625, 85)), true], eyes: [v('eyeR')], other: [new THREE.Vector3(...px(745, 540))] },
      diagnosis: Object.fromEntries((items || []).map((it, i) => [it.id, [new THREE.Vector3(...nodes[i]), nodes[i][0] < -0.1]])),
      treatment: Object.fromEntries((items || []).map((it, i) => [it.id, [stops[i], i === 2]])),
    }[id];
    hotspots.ids = (items || []).map((i) => i.id);
    return at ? items.filter((i) => at[i.id]).map((i) => ({ id: i.id, label: i.label, position: at[i.id][0], flip: at[i.id][1] })) : [];
  }

  // Pointer interaction with the opening particle.
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), hit = new THREE.Vector3(), plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const aim = (e) => { ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1); ray.setFromCamera(ndc, stage.camera); };
  let tilt = { x: 0, y: 0 };
  canvas.addEventListener('pointermove', (e) => {
    aim(e); tilt = { x: ndc.y * -0.4, y: ndc.x * 0.6 };
    const over = chapter === 'element' && ray.ray.distanceSqToPoint(core.position) < 1.7;
    canvas.style.cursor = over ? 'pointer' : '';
    if (!motion.reduced && ray.ray.intersectPlane(plane, hit) && (chapter === 'element' || chapter === 'closing')) swarm.uniforms.uPointer.value.copy(hit);
  });
  canvas.addEventListener('pointerleave', () => swarm.uniforms.uPointer.value.set(99, 99, 0));
  canvas.addEventListener('click', (e) => { aim(e); if (chapter === 'element' && ray.ray.distanceSqToPoint(core.position) < 1.7) onCore(); });

  function expand(done) {
    tween(swarm.uniforms.uExpand, { value: 1, duration: 1.3, ease: 'power2.in' });
    tween(core.scale, { x: 4, y: 4, z: 4, duration: 1.3, ease: 'power2.in' });
    fade(core, 0);
    const t = tween({ k: 0 }, { k: 1, duration: 1.2, onComplete: () => { core.scale.setScalar(1); done(); } });
    return t;
  }

  let time = 0;
  stage.onTick((dt) => {
    time += dt;
    swarm.uniforms.uTime.value = time;
    swarm.uniforms.uScale.value = stage.renderer.domElement.height * 0.9;
    core.rotation.x += (tilt.x + Math.sin(time * 0.2) * 0.15 - core.rotation.x) * 0.03;
    core.rotation.y += dt * 0.18 + (motion.reduced ? 0 : tilt.y * 0.004);
    heart.scale.setScalar(1.5 + Math.sin(time * 1.6) * 0.08);
    swarm.points.rotation.y = chapter === 'element' ? time * 0.07 : 0;
    swarm.points.rotation.z = chapter === 'closing' ? time * 0.05 : 0;
    orbs.forEach((o) => { o.rotation.y += dt * 0.4; });
    markers.forEach((m) => { m.rotation.y += dt * 0.4; });
    hub.rotation.y -= dt * 0.2;
    flow.update(dt);
    if (chapter === 'balance' || chapter === 'change') {
      // Liver first, then brain and eyes, matching the accumulation particles.
      const ramp = (a, b) => Math.min(1, Math.max(0, (flow.state.w - a) / (b - a)));
      F.uLiver.value += (0.3 + 0.7 * ramp(0, 0.65) - F.uLiver.value) * 0.1;
      F.uBrain.value += (ramp(0.55, 1) - F.uBrain.value) * 0.1;
      F.uEyes.value += (ramp(0.7, 1) - F.uEyes.value) * 0.1;
    }
    applyFades();
    hotspots.update(stage.project);
  });

  return { show, anchors, expand, measure: stage.measure };
}
