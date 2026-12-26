// Anatomy: a rendered translucent figure (assets/images/anatomy.jpg) placed in the 3D scene,
// plus a modelled eye close-up for the Kayser-Fleischer ring.
// The figure faces the viewer, so the person's right side is on the viewer's left.
import * as THREE from '../../assets/vendor/three.module.min.js';

export const IMAGE = { url: 'assets/images/anatomy.jpg', width: 1344, height: 756 };
const SCALE = 200; // image pixels per world unit
// Convert a pixel position in the image to world space.
export const px = (x, y, z = 0.03) => [(x - 680) / SCALE, (615 - y) / SCALE + 1.1, z];

// Anatomical anchors, measured on the image. Update these if the image changes.
export const P = {
  mouth: px(738, 245), throat: px(668, 345), stomach: px(738, 612), gut: px(694, 718),
  liver: px(650, 615), gall: px(704, 660), heart: px(694, 505), brain: px(676, 125),
  eyeL: px(698, 170), eyeR: px(761, 173), kidneyL: px(612, 692), kidneyR: px(760, 692),
  out: px(704, 775), handL: px(445, 715), handR: px(900, 700),
};
export const v = (name) => new THREE.Vector3(...P[name]);

export function createFigure(onError) {
  const map = new THREE.TextureLoader().load(IMAGE.url, undefined, undefined, onError);
  // Each region is (u, v, radius u, radius v) in texture space.
  const region = (x, y, rx, ry) => new THREE.Vector4(x / IMAGE.width, 1 - y / IMAGE.height, rx / IMAGE.width, ry / IMAGE.height);
  const uniforms = {
    uMap: { value: map }, uOpacity: { value: 0 },
    uLiverAt: { value: region(672, 610, 145, 105) }, uBrainAt: { value: region(665, 135, 125, 125) }, uEyesAt: { value: region(730, 172, 68, 34) },
    uLiver: { value: 1 }, uBrain: { value: 1 }, uEyes: { value: 1 },
    uSpot: { value: region(672, 610, 145, 105) }, uDim: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, depthTest: false,
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform sampler2D uMap; uniform float uOpacity,uLiver,uBrain,uEyes,uDim; uniform vec4 uLiverAt,uBrainAt,uEyesAt,uSpot; varying vec2 vUv;
      float inside(vec4 r){ return 1.-smoothstep(.8,1.35,length((vUv-r.xy)/r.zw)); }
      void main(){
        vec3 c=texture2D(uMap,vUv).rgb;
        float l=dot(c,vec3(.3,.6,.1));
        vec3 cool=vec3(l)*vec3(.58,.8,1.);            // organ without highlighted copper
        float eyes=inside(uEyesAt), brain=inside(uBrainAt)*(1.-eyes), liver=inside(uLiverAt);
        float keep=mix(.45,uEyes,eyes); keep=mix(keep,uBrain,brain); keep=mix(keep,uLiver,liver);
        c=mix(cool,c,keep);
        c*=1.-uDim*(1.-inside(uSpot))*.72;            // spotlight on the chosen organ
        float a=smoothstep(0.,.22,vUv.x)*smoothstep(0.,.22,1.-vUv.x)*smoothstep(0.,.14,vUv.y)*smoothstep(0.,.04,1.-vUv.y);
        gl_FragColor=vec4(c,a*uOpacity);
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(IMAGE.width / SCALE, IMAGE.height / SCALE), material);
  mesh.position.set(...px(IMAGE.width / 2, IMAGE.height / 2, 0));
  mesh.renderOrder = -1;
  return { mesh, uniforms, region };
}

// Close-up eyes with a copper ring at the edge of the cornea.
export const EYE_FOCUS = px(730, 172);
// Painted on a canvas so the iris has depth and the copper ring sits softly at the corneal edge.
function eyeTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d'), m = 256, TAU = Math.PI * 2;
  const disc = (r, stops, x = m, y = m) => {
    const fill = g.createRadialGradient(x, y, 0, x, y, r);
    stops.forEach(([at, colour]) => fill.addColorStop(at, colour));
    g.fillStyle = fill; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
  };
  disc(250, [[0, '#9fb6c6'], [0.6, '#6f8ca2'], [0.9, '#3a5870'], [0.97, 'rgba(120,170,200,.55)'], [1, 'rgba(120,170,200,0)']]);
  disc(142, [[0, '#24504f'], [0.6, '#3f7f7c'], [0.9, '#2a5a5a'], [1, '#14303a']]);
  for (let i = 0; i < 420; i++) { // iris fibres
    const a = Math.random() * TAU, r0 = 55 + Math.random() * 20, r1 = 100 + Math.random() * 38;
    g.strokeStyle = `rgba(${Math.random() < 0.5 ? '190,225,215' : '8,30,36'},${0.1 + Math.random() * 0.25})`;
    g.lineWidth = 0.8 + Math.random() * 1.6;
    g.beginPath(); g.moveTo(m + Math.cos(a) * r0, m + Math.sin(a) * r0); g.lineTo(m + Math.cos(a + 0.05) * r1, m + Math.sin(a + 0.05) * r1); g.stroke();
  }
  // Kayser-Fleischer ring: golden-brown deposit at the outer edge of the cornea.
  g.shadowColor = '#e9a552'; g.shadowBlur = 22;
  for (const [r, w, alpha] of [[140, 20, 0.55], [145, 10, 0.85], [135, 26, 0.25]]) {
    g.strokeStyle = `rgba(205,142,62,${alpha})`; g.lineWidth = w; g.beginPath(); g.arc(m, m, r, 0, TAU); g.stroke();
  }
  g.shadowBlur = 0;
  disc(56, [[0, '#02060b'], [0.86, '#02060b'], [1, 'rgba(2,6,11,0)']]);
  disc(34, [[0, 'rgba(255,255,255,.85)'], [0.35, 'rgba(255,255,255,.4)'], [1, 'rgba(255,255,255,0)']], 205, 200);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function createEyes() {
  const group = new THREE.Group(), map = eyeTexture();
  for (const x of [-0.17, 0.17]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.28), new THREE.MeshBasicMaterial({ map, transparent: true, depthTest: false }));
    m.position.set(x, 0, 0.06); m.renderOrder = 2; group.add(m);
  }
  group.position.set(...EYE_FOCUS);
  return group;
}
