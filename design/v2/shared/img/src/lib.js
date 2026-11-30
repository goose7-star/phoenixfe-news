// PHOENIXFE.RO v2 demo visuals: shared three.js helpers, post pipeline and grade.
// Requires three@0.170.0 (served from scratch node_modules; never committed).
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
export { THREE };

export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash = (x, y, s) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export function vnoise(x, y, s = 0) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi; const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf); const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; }
export function fbm(x, y, o = 5, s = 0) { let v = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { v += a * vnoise(x * f, y * f, s + i); f *= 2; a *= .5; } return v; }

export function canvasTex(w, h, draw, { srgb = true, repeat } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}
// pixel-level canvas painter: fn(x,y)->[r,g,b,a] 0..255
export function pixelTex(w, h, fn, opts) {
  return canvasTex(w, h, (ctx) => {
    const id = ctx.createImageData(w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = fn(x, y); const i = (y * w + x) * 4; id.data[i] = p[0]; id.data[i + 1] = p[1]; id.data[i + 2] = p[2]; id.data[i + 3] = p[3] ?? 255; }
    ctx.putImageData(id, 0, 0);
  }, opts);
}
// soft cloud sprite texture (white, alpha = density)
export function cloudTex(size = 256, seed = 1, sx = 1, wisp = 1) {
  return pixelTex(size, size, (x, y) => {
    const u = x / size, v = y / size; const d = Math.hypot(u - .5, (v - .5) * 1.5) * 2;
    const wx = fbm(u * 2 + 5, v * 2, 3, seed + 9) * 1.2;
    const n = fbm(u * 3.2 * sx + wx, v * 3.2 + wx * .5, 6, seed);
    const dens = wisp > 0 ? Math.min(1, Math.max(0, (n - 0.28) / 0.45)) : n * 1.4;
    const a = Math.max(0, 1 - d) ** 1.3 * dens;
    return [255, 255, 255, Math.min(255, a * 255)];
  });
}
export function glowTex(size = 256, pow = 2.2) {
  return pixelTex(size, size, (x, y) => { const d = Math.hypot(x / size - .5, y / size - .5) * 2; const a = Math.max(0, 1 - d) ** pow; return [255, 255, 255, a * 255]; });
}
export function fogSprite(tex, color, opacity, w, h, pos, rot = 0, additive = false) {
  const m = new THREE.MeshBasicMaterial({ map: tex, color, transparent: true, opacity, depthWrite: false, fog: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: true });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
  mesh.position.set(...pos); mesh.rotation.z = rot; mesh.userData.noDepth = true; mesh.userData.billboard = true;
  return mesh;
}
export function beamMat(color, intensity = 1, power = 2) {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { color: { value: new THREE.Color(color) }, intensity: { value: intensity }, power: { value: power } },
    vertexShader: `varying vec3 vN; varying vec3 vV; varying float vH; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vN=normalize(normalMatrix*normal); vV=-mv.xyz; vH=uv.y; gl_Position=projectionMatrix*mv; }`,
    fragmentShader: `uniform vec3 color; uniform float intensity; uniform float power; varying vec3 vN; varying vec3 vV; varying float vH;
      void main(){ float f=abs(dot(normalize(vN),normalize(vV))); float a=pow(f,power)*intensity*pow(vH,1.3); gl_FragColor=vec4(color*a,a); }`
  });
}
export function beam(from, to, radius, color, intensity, power) {
  const from3 = new THREE.Vector3(...from), to3 = new THREE.Vector3(...to);
  const L = from3.distanceTo(to3);
  const g = new THREE.ConeGeometry(radius, L, 64, 1, true); g.translate(0, -L / 2, 0);
  const m = new THREE.Mesh(g, beamMat(color, intensity, power));
  m.position.copy(from3); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), to3.clone().sub(from3).normalize());
  m.userData.noDepth = true; return m;
}
export function dust(scene, n, box, size, color, intensity, seed = 3) {
  const r = rng(seed); const g = new THREE.SphereGeometry(size, 8, 6);
  const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), toneMapped: true, fog: false });
  const im = new THREE.InstancedMesh(g, m, n); const d = new THREE.Object3D();
  for (let i = 0; i < n; i++) { d.position.set(box[0] + r() * box[3], box[1] + r() * box[4], box[2] + r() * box[5]); const s = 0.4 + r() * 1.4; d.scale.setScalar(s); d.updateMatrix(); im.setMatrixAt(i, d.matrix); }
  scene.add(im); return im;
}

const GRADE = {
  uniforms: { tDiffuse: { value: null }, res: { value: new THREE.Vector2(1, 1) }, grain: { value: 0.03 }, vig: { value: 0.35 }, sat: { value: 0.92 }, contrast: { value: 1.06 },
    shadowTint: { value: new THREE.Vector3(0.012, 0.028, 0.045) }, hiTint: { value: new THREE.Vector3(1.0, 0.93, 0.82) }, seed: { value: 1 }, lift: { value: 0.012 } },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 res; uniform float grain,vig,sat,contrast,seed,lift; uniform vec3 shadowTint,hiTint; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233))+seed)*43758.5453); }
    void main(){ vec3 c=texture2D(tDiffuse,vUv).rgb; float l=dot(c,vec3(.2126,.7152,.0722));
      c=mix(vec3(l),c,sat);
      c=(c-.5)*contrast+.5;
      c+=shadowTint*pow(1.-clamp(l,0.,1.),3.);
      c=mix(c,c*hiTint,smoothstep(.35,1.,l)*.6);
      c=c*(1.-lift)+lift*vec3(.55,.62,.72)*.35;
      vec2 d=vUv-.5; d.x*=res.x/res.y; float v=smoothstep(.30,.95,length(d)*1.1); c*=1.-vig*v;
      vec2 gp=floor(vUv*res/2.); float g=(h(gp)+h(gp+7.3)+h(gp+13.1)-1.5); c+=g*grain*(1.-abs(l-.5)*.9);
      gl_FragColor=vec4(clamp(c,0.,1.),1.); }`
};

export async function renderScene(canvas, built, w, h) {
  RectAreaLightUniformsLib.init();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1); renderer.setSize(w, h, false);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = built.exposure ?? 1;
  const { scene, camera, cfg } = built(renderer, w, h);
  // environment
  const pm = new THREE.PMREMGenerator(renderer);
  if (!scene.environment) scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = cfg.env ?? 0.1;
  camera.aspect = w / h; camera.updateProjectionMatrix();
  scene.traverse(o => { if (o.userData.billboard) o.lookAt(camera.position); });
  const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 });
  const comp = new EffectComposer(renderer, rt);
  comp.addPass(new RenderPass(scene, camera));
  if (cfg.dof) {
    const b = new BokehPass(scene, camera, { focus: cfg.dof.focus, aperture: cfg.dof.aperture, maxblur: cfg.dof.maxblur });
    const orig = b.render.bind(b);
    b.render = (...a) => { const hid = []; scene.traverse(o => { if (o.userData.noDepth && o.visible) { o.visible = false; hid.push(o); } }); orig(...a); hid.forEach(o => o.visible = true); };
    comp.addPass(b);
  }
  if (cfg.bloom) comp.addPass(new UnrealBloomPass(new THREE.Vector2(w, h), cfg.bloom.strength, cfg.bloom.radius, cfg.bloom.threshold));
  comp.addPass(new OutputPass());
  const gp = new ShaderPass(GRADE); const u = gp.uniforms;
  u.res.value.set(w, h);
  const g = cfg.grade || {};
  for (const k of Object.keys(g)) { if (u[k].value.set && Array.isArray(g[k])) u[k].value.set(...g[k]); else u[k].value = g[k]; }
  comp.addPass(gp);
  comp.render();
  return canvas.toDataURL('image/png');
}
