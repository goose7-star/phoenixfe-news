// s5-silicon: macro of a chip die surface on a package substrate, raking light, extreme shallow DOF.
import { THREE, rng, fbm, pixelTex, canvasTex, glowTex, cloudTex, fogSprite, dust } from '../lib.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export default function (v) {
  const f = (renderer, w, h) => {
    const R = rng(55); const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05070a); scene.fog = new THREE.FogExp2(0x06080c, 0.05);
    const camera = new THREE.PerspectiveCamera(22, w / h, 0.05, 30);
    const cams = {
      land: { p: [-0.55, 0.52, 1.6], t: [0.28, 0.0, -0.1], fov: 24 },
      port: { p: [-0.3, 0.7, 1.3], t: [0.1, 0.0, -0.1], fov: 34 },
      sq: { p: [-0.5, 0.55, 1.5], t: [0.2, 0.0, -0.1], fov: 28 } }[v];
    camera.position.set(...cams.p); camera.lookAt(...cams.t); camera.fov = cams.fov;
    // die floorplan texture (procedural, abstract: no real design, no text)
    const S = 2048;
    const rects = [];
    (function split(x, y, w2, h2, d) { if (d === 0 || (w2 < 150 && h2 < 150) || (d < 3 && R() < 0.12)) { rects.push([x, y, w2, h2]); return; } const horiz = w2 > h2 ? R() < 0.25 : R() < 0.75; const t = 0.3 + R() * 0.4; if (horiz) { split(x, y, w2, h2 * t, d - 1); split(x, y + h2 * t, w2, h2 * (1 - t), d - 1); } else { split(x, y, w2 * t, h2, d - 1); split(x + w2 * t, y, w2 * (1 - t), h2, d - 1); } })(60, 60, S - 120, S - 120, 6);
    const draw = (c, mode) => {
      // mode 0: colour, 1: height (bump), 2: roughness
      const bg = mode === 0 ? '#0b0f16' : mode === 1 ? '#303030' : '#707070'; c.fillStyle = bg; c.fillRect(0, 0, S, S);
      rects.forEach(([x, y, ww, hh], i) => {
        const g = 8; x += g; y += g; ww -= g * 2; hh -= g * 2; const kind = i % 4;
        if (mode === 0) { const base = [['#1b2330', '#2b3a4f'], ['#231d1b', '#4a3626'], ['#161c24', '#34485f'], ['#1f2128', '#3b3f4d']][kind]; c.fillStyle = base[0]; c.fillRect(x, y, ww, hh); c.strokeStyle = base[1]; c.lineWidth = 2; c.strokeRect(x, y, ww, hh); }
        else if (mode === 1) { c.fillStyle = ['#5a5a5a', '#686868', '#505050', '#606060'][kind]; c.fillRect(x, y, ww, hh); }
        else { c.fillStyle = ['#585858', '#3a3a3a', '#686868', '#484848'][kind]; c.fillRect(x, y, ww, hh); }
        const col = mode === 0 ? ['#5b7898', '#b98657', '#6a8aa8', '#7c8394'][kind] : '#ffffff';
        c.strokeStyle = col; c.globalAlpha = mode === 0 ? 0.55 : 0.45;
        if (kind === 0) { c.lineWidth = 2; for (let yy = y + 6; yy < y + hh; yy += 7) { c.beginPath(); c.moveTo(x + 4, yy); c.lineTo(x + ww - 4, yy); c.stroke(); } }
        else if (kind === 1) { c.lineWidth = 3; for (let xx = x + 8; xx < x + ww; xx += 10) { c.beginPath(); c.moveTo(xx, y + 4); c.lineTo(xx, y + hh - 4); c.stroke(); } c.lineWidth = 2; for (let yy = y + 20; yy < y + hh; yy += 40) { c.beginPath(); c.moveTo(x + 4, yy); c.lineTo(x + ww - 4, yy); c.stroke(); } }
        else if (kind === 2) { c.fillStyle = col; for (let yy = y + 8; yy < y + hh - 6; yy += 12) for (let xx = x + 8; xx < x + ww - 6; xx += 12) c.fillRect(xx, yy, 6, 6); }
        else { c.lineWidth = 2; for (let k = 0; k < 14; k++) { const yy = y + R() * hh; c.beginPath(); c.moveTo(x, yy); let xx = x; while (xx < x + ww) { xx += 20 + R() * 60; c.lineTo(xx, yy); if (R() < 0.4) c.lineTo(xx, yy + (R() - 0.5) * 60); } c.stroke(); } }
        c.globalAlpha = 1;
      });
      // pads along edge
      c.fillStyle = mode === 0 ? '#c2a15f' : '#ffffff'; c.globalAlpha = mode === 0 ? 0.85 : 0.7;
      for (let i = 0; i < 96; i++) { const t = 60 + i * ((S - 120) / 96) + 4; for (const [px, py] of [[t, 22], [t, S - 40], [22, t], [S - 40, t]]) c.fillRect(px, py, 16, 16); }
      c.globalAlpha = 1;
    };
    const map = canvasTex(S, S, (c) => draw(c, 0)); const bump = canvasTex(S, S, (c) => draw(c, 1), { srgb: false }); const rough = canvasTex(S, S, (c) => draw(c, 2), { srgb: false });
    [map, bump, rough].forEach(t => t.anisotropy = 16);
    const dieM = new THREE.MeshPhysicalMaterial({ map, bumpMap: bump, bumpScale: 3.5, roughnessMap: rough, roughness: 1, metalness: 0.85, iridescence: 0.55, iridescenceIOR: 1.5, iridescenceThicknessRange: [100, 260], clearcoat: 0.3, clearcoatRoughness: 0.3, envMapIntensity: 1.3 });
    const die = new THREE.Mesh(new RoundedBoxGeometry(1.0, 0.03, 1.0, 2, 0.006), [0, 1, 2, 3, 4, 5].map(() => dieM)); die.position.y = 0.065; die.castShadow = die.receiveShadow = true;
    // top face only gets texture mapping; give sides a plain metal
    die.material = [new THREE.MeshStandardMaterial({ color: 0x6b7077, metalness: 1, roughness: 0.3 }), new THREE.MeshStandardMaterial({ color: 0x6b7077, metalness: 1, roughness: 0.3 }), dieM, new THREE.MeshStandardMaterial({ color: 0x2a2d33, metalness: 1, roughness: 0.4 }), new THREE.MeshStandardMaterial({ color: 0x6b7077, metalness: 1, roughness: 0.3 }), new THREE.MeshStandardMaterial({ color: 0x6b7077, metalness: 1, roughness: 0.3 })];
    // RoundedBoxGeometry has a single group; use a plain box for the textured top instead
    scene.add(die); die.geometry.dispose(); die.geometry = new THREE.BoxGeometry(1.0, 0.03, 1.0); 
    // substrate
    const subTex = pixelTex(512, 512, (x, y) => { const n = fbm(x / 25, y / 25, 3, 4), m = fbm(x / 3, y / 3, 2, 1); const c = 30 + n * 20 + m * 10; return [c * 0.7, c * 0.85, c]; }, { repeat: [3, 3] });
    const sub = new THREE.Mesh(new RoundedBoxGeometry(2.4, 0.05, 2.4, 3, 0.012), new THREE.MeshStandardMaterial({ map: subTex, color: 0xffffff, roughness: 0.55, metalness: 0.2 })); sub.position.y = 0.0; sub.receiveShadow = sub.castShadow = true; scene.add(sub);
    // gold trace field (instanced) around die
    const gold = new THREE.MeshStandardMaterial({ color: 0xc8a25a, metalness: 1, roughness: 0.3 });
    const pads = new THREE.InstancedMesh(new THREE.BoxGeometry(0.02, 0.004, 0.02), gold, 700); const d = new THREE.Object3D(); let pi = 0;
    for (let i = 0; i < 700; i++) { let x, z; do { x = (R() - 0.5) * 2.2; z = (R() - 0.5) * 2.2; } while (Math.abs(x) < 0.62 && Math.abs(z) < 0.62); x = Math.round(x / 0.05) * 0.05; z = Math.round(z / 0.05) * 0.05; d.position.set(x, 0.027, z); d.updateMatrix(); pads.setMatrixAt(pi++, d.matrix); }
    scene.add(pads);
    // capacitors
    const capCols = [0xb9a27a, 0x2b2b2b, 0xa79270];
    for (let i = 0; i < 38; i++) { let x, z; do { x = (R() - 0.5) * 2.1; z = (R() - 0.5) * 2.1; } while (Math.abs(x) < 0.7 && Math.abs(z) < 0.7); const hz = R() < 0.5; const cp = new THREE.Mesh(new RoundedBoxGeometry(hz ? 0.1 : 0.05, 0.05, hz ? 0.05 : 0.1, 2, 0.008), new THREE.MeshStandardMaterial({ color: capCols[R() * 3 | 0], metalness: R() < 0.5 ? 0.9 : 0.1, roughness: 0.4 })); cp.position.set(x, 0.05, z); cp.castShadow = cp.receiveShadow = true; scene.add(cp); }
    // heat spreader corner in foreground (blurred metal)
    const ihs = new THREE.Mesh(new RoundedBoxGeometry(1.6, 0.12, 0.5, 4, 0.03), new THREE.MeshStandardMaterial({ color: 0xb5b9bf, metalness: 1, roughness: 0.25 })); ihs.position.set(-1.0, 0.06, 1.05); ihs.rotation.y = 0.35; ihs.castShadow = true; scene.add(ihs);
    // lights: amber raking from left/low, cool fill from right-high, thin kicker
    const key = new THREE.SpotLight(0xffc88e, 110, 12, 0.5, 0.8, 2); key.position.set(-3.4, 0.45, -0.4); key.target.position.set(0, 0.05, 0); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0003; scene.add(key, key.target);
    const fill = new THREE.SpotLight(0x8fb2e6, 28, 12, 0.6, 0.9, 2); fill.position.set(2.6, 2.0, 1.2); fill.target.position.set(0, 0, 0); scene.add(fill, fill.target);
    const rimL = new THREE.RectAreaLight(0xd6e4ff, 3, 2.2, 0.5); rimL.position.set(1.2, 0.8, -2.2); rimL.lookAt(0, 0.05, 0); scene.add(rimL);
    scene.add(fogSprite(cloudTex(256, 51, 3), 0x7f94b3, 0.14, 4, 1.0, [0.5, 0.25, -1.2]));
    dust(scene, 80, [-1.2, 0.05, -1.2, 2.4, 0.7, 2.4], 0xffe0bd, 2.0, 0.004, 9);
    const dofs = { land: { focus: 1.75, aperture: 0.03, maxblur: 0.035 }, port: { focus: 1.45, aperture: 0.03, maxblur: 0.035 }, sq: { focus: 1.65, aperture: 0.03, maxblur: 0.035 } };
    return { scene, camera, cfg: { env: 0.35, dof: dofs[v], bloom: { strength: 0.22, radius: 0.5, threshold: 1.0 }, grade: { grain: 0.028, vig: 0.45 } } };
  };
  f.exposure = 1.0; return f;
}
