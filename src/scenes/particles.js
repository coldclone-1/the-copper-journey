// The copper particles: one GPU system that morphs between formations.
import * as THREE from '../../assets/vendor/three.module.min.js';
import { glowTexture, rand } from './materials.js';

export function createSwarm(count) {
  const geo = new THREE.BufferGeometry();
  const attr = (n, size) => { const a = new THREE.BufferAttribute(new Float32Array(n * size), size); return a; };
  const from = attr(count, 3), to = attr(count, 3), seed = attr(count, 1);
  for (let i = 0; i < count; i++) {
    seed.array[i] = Math.random();
    from.array.set([rand(9), rand(6), rand(5)], i * 3);
  }
  to.array.set(from.array);
  geo.setAttribute('position', from); geo.setAttribute('aTo', to); geo.setAttribute('aSeed', seed);
  const uniforms = {
    uMix: { value: 1 }, uTime: { value: 0 }, uExpand: { value: 0 }, uScale: { value: 600 }, uOpacity: { value: 1 },
    uPointer: { value: new THREE.Vector3(99, 99, 0) }, uMap: { value: glowTexture() },
  };
  const points = new THREE.Points(geo, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec3 aTo; attribute float aSeed; uniform float uMix,uTime,uExpand,uScale; uniform vec3 uPointer; varying float vS;
      void main(){ vS=aSeed; float m=clamp(uMix*1.35-aSeed*.35,0.,1.); m=m*m*(3.-2.*m);
        vec3 p=mix(position,aTo,m);
        p+=.035*vec3(sin(uTime*.7+aSeed*40.),cos(uTime*.6+aSeed*71.),sin(uTime*.5+aSeed*23.));
        p*=1.+uExpand*(1.4+aSeed*2.2);
        vec3 d=p-uPointer; float push=smoothstep(1.,0.,length(d.xy)); p.xy+=normalize(d.xy+.0001)*push*.35;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_PointSize=min(uScale*(.035+.05*pow(aSeed,4.))/-mv.z,64.);
        gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform sampler2D uMap; uniform float uOpacity; varying float vS;
      void main(){ vec4 t=texture2D(uMap,gl_PointCoord);
        vec3 c=mix(vec3(.77,.48,.27),vec3(.92,.73,.45),step(.72,vS));
        gl_FragColor=vec4(c,t.a*uOpacity*(.45+.4*vS)); }`,
  }));
  points.frustumCulled = false;

  // Freeze the current blended positions, then set new targets.
  function retarget(formation) {
    const m = uniforms.uMix.value;
    for (let i = 0; i < count; i++) {
      let k = Math.min(1, Math.max(0, m * 1.35 - seed.array[i] * 0.35)); k = k * k * (3 - 2 * k);
      for (let j = i * 3; j < i * 3 + 3; j++) from.array[j] += (to.array[j] - from.array[j]) * k;
      const p = formation(i, count, seed.array[i]);
      to.array.set(p, i * 3);
    }
    uniforms.uMix.value = 0;
    from.needsUpdate = to.needsUpdate = true;
  }
  return { points, uniforms, retarget };
}
