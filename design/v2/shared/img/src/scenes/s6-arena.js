// s6-arena: esports stage seen from the crowd: haze, light beams, truss, glowing player desks.
import { THREE, rng, fbm, pixelTex, canvasTex, glowTex, cloudTex, fogSprite, dust, beam } from '../lib.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export default function (v) {
  const f = (renderer, w, h) => {
    const R = rng(66); const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x05070b); scene.fog = new THREE.FogExp2(0x070a10, 0.014);
    const camera = new THREE.PerspectiveCamera(32, w / h, 0.1, 120);
    const cams = {
      land: { p: [0, 1.9, 15.5], t: [0.4, 4.3, -1], fov: 36 },
      port: { p: [0.4, 1.7, 13], t: [0.2, 5.6, -1], fov: 50 },
      sq: { p: [0, 1.8, 14.5], t: [0.3, 4.6, -1], fov: 42 } }[v];
    camera.position.set(...cams.p); camera.lookAt(...cams.t); camera.fov = cams.fov;
    // floor
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshPhysicalMaterial({ color: 0x0a0d12, roughness: 0.3, metalness: 0.3 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    // stage
    const stageM = new THREE.MeshStandardMaterial({ color: 0x14181f, roughness: 0.28, metalness: 0.5 });
    const stage = new THREE.Mesh(new RoundedBoxGeometry(18, 1.0, 7, 3, 0.05), stageM); stage.position.set(0, 0.5, -2); stage.receiveShadow = stage.castShadow = true; scene.add(stage);
    const edge = new THREE.Mesh(new THREE.BoxGeometry(18.02, 0.05, 0.05), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffc690).multiplyScalar(1.4) })); edge.position.set(0, 1.0, 1.52); scene.add(edge);
    // LED wall: dark with soft vertical gradient bands (abstract, no text)
    const ledTex = pixelTex(512, 256, (x, y) => { const u = x / 512, vv = y / 256; const st = 0.82 + 0.18 * Math.sin(u * 200); const g = Math.pow(1 - vv, 2.2); const c = (0.15 + g * 0.85) * st; return [40 + c * 150, 60 + c * 150, 90 + c * 150]; });
    const led = new THREE.Mesh(new THREE.PlaneGeometry(16, 6.5), new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: ledTex, emissiveIntensity: 0.4 })); led.position.set(0, 4.6, -5.4); scene.add(led);
    // truss
    const trussM = new THREE.MeshStandardMaterial({ color: 0x1b1f26, metalness: 0.9, roughness: 0.4 });
    const truss = (y, z, len) => { const g = new THREE.Group(); for (const [dx, dy] of [[-0.35, -0.35], [0.35, -0.35], [-0.35, 0.35], [0.35, 0.35]]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, len, 8), trussM); t.rotation.z = Math.PI / 2; t.position.set(0, dy, dx); g.add(t); } for (let i = -len / 2; i < len / 2; i += 1.6) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.9), trussM); d.position.set(i, 0, 0); d.rotation.x = 0.8 * (Math.round(i / 0.7) % 2 ? 1 : -1); g.add(d); } g.position.set(0, y, z); g.userData.noDepth = true; scene.add(g); };
    truss(8.2, -1.5, 22); truss(8.2, -4.6, 22);
    // player desks + monitors
    const mkDesk = (x) => { const g = new THREE.Group(); g.position.set(x, 1.0, -1.6); const t = new THREE.Mesh(new RoundedBoxGeometry(3.2, 0.1, 1.2, 2, 0.02), new THREE.MeshStandardMaterial({ color: 0x1d2128, roughness: 0.4, metalness: 0.5 })); t.position.y = 0.75; t.castShadow = true; g.add(t); const legs = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.75, 1.0), new THREE.MeshStandardMaterial({ color: 0x0e1115, roughness: 0.6 })); legs.position.y = 0.37; g.add(legs); for (const dx of [-0.8, 0.8]) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.6, 0.04), new THREE.MeshStandardMaterial({ color: 0x07090c, emissive: 0xffffff, emissiveMap: ledTex, emissiveIntensity: 1.2 })); m.position.set(dx, 1.25, -0.1); g.add(m); } const edgeL = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.02, 0.02), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffc690).multiplyScalar(2.5) })); edgeL.position.set(0, 0.8, 0.6); g.add(edgeL); scene.add(g); };
    mkDesk(-3.1); mkDesk(3.1);
    // players: simple silhouettes sitting (abstract)
    for (const x of [-3.1, 3.1]) { const p = new THREE.Group(); p.position.set(x, 1.0, -0.6); const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.45, 6, 16), new THREE.MeshStandardMaterial({ color: 0x0d0f13, roughness: 0.8 })); torso.position.y = 1.1; const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), torso.material); head.position.y = 1.78; p.add(torso, head); p.traverse(o => o.castShadow = true); scene.add(p); }
    // beams: from rig points, fanning out toward the audience (restrained palette: warm white + steel blue)
    const rig = [[-8, 'ffcf9d'], [-5.5, 'b3cbef'], [-3, 'ffdcb6'], [-0.8, 'c8daf6'], [1.4, 'ffcf9d'], [3.6, 'b3cbef'], [6, 'ffdcb6'], [8.4, 'c8daf6']];
    rig.forEach(([x, c], i) => { const tx = x * 0.55 + (i % 2 ? 3.5 : -3.5), ty = 0.9, tz = 1 + (i % 3) * 2.2; scene.add(beam([x, 8.2, -1.5], [tx, ty, tz], 0.45 + (i % 3) * 0.15, parseInt(c, 16), 1.0, 0.9)); });
    [[-6.5, 'ffd2a2', -3, -2], [-2, 'c8daf6', 2, -1], [3, 'ffd2a2', -4, -2], [7, 'b3cbef', 5, -1]].forEach(([x, c, tx, tz], i) => scene.add(beam([x, 8.2, -4.6], [tx, 0.9, tz], 0.4, parseInt(c, 16), 0.6, 0.9)));
    const kicker = new THREE.SpotLight(0xffd6ae, 420, 60, 0.35, 0.7, 2); kicker.position.set(0, 8, 4); kicker.target.position.set(0, 1, -1.6); kicker.castShadow = true; kicker.shadow.mapSize.set(2048, 2048); scene.add(kicker, kicker.target);
    const cool = new THREE.SpotLight(0x8aaee0, 500, 60, 0.5, 0.8, 2); cool.position.set(-10, 8, 2); cool.target.position.set(0, 1, -2); scene.add(cool, cool.target);
    // haze layers
    const hz = [[-6, 5.5, -1, 12, 5, 0.09], [6, 6, -0.5, 12, 5, 0.08], [0, 2.4, 3, 20, 3, 0.07], [-3, 7.5, 2, 12, 4, 0.07], [4, 4.5, 7, 12, 4, 0.06]];
    hz.forEach(([x, y, z, W, H, o], i) => scene.add(fogSprite(cloudTex(256, 70 + i, 3), i % 2 ? 0xc6d4ec : 0xe0c9b0, o, W, H, [x, y, z], 0, false)));
    scene.add(fogSprite(glowTex(256, 1.7), 0xffc796, 0.1, 12, 6, [0, 3.4, -2.6], 0, true));
    // crowd silhouettes (foreground, low, dark)
    const cm = new THREE.MeshStandardMaterial({ color: 0x050607, roughness: 0.9 });
    for (let r = 0; r < 4; r++) for (let i = 0; i < 26; i++) { const x = (i - 13) * 1.05 + (R() - 0.5) * 0.8 + (r % 2) * 0.5, z = 11.0 - r * 1.3 + R() * 0.3; const s = 1.0 + R() * 0.25; const g = new THREE.Group(); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.2 * s, 14, 10), cm); hd.position.y = 1.55 * s; const sh = new THREE.Mesh(new THREE.CapsuleGeometry(0.28 * s, 0.35 * s, 4, 10), cm); sh.rotation.z = Math.PI / 2; sh.position.y = 1.15 * s; g.add(hd, sh); g.position.set(x, 0, z + (r) * -0.0); if (R() < 0.12) { const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.6, 4, 8), cm); arm.position.set(0.28, 1.8 * s, 0); arm.rotation.z = -0.25; g.add(arm); if (false) { const ph = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.17, 0.02), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xdde8ff).multiplyScalar(2.2) })); ph.position.set(0.36, 2.25 * s, 0); g.add(ph); } } scene.add(g); }
    dust(scene, 300, [-12, 1, -4, 24, 9, 16], 0xffe6c8, 1.8, 0.02, 4);
    const dofs = { land: { focus: 17.3, aperture: 0.0032, maxblur: 0.03 }, port: { focus: 14.8, aperture: 0.0032, maxblur: 0.03 }, sq: { focus: 16.4, aperture: 0.0032, maxblur: 0.03 } };
    return { scene, camera, cfg: { env: 0.06, dof: dofs[v], bloom: { strength: 0.45, radius: 0.8, threshold: 0.7 }, grade: { grain: 0.03, vig: 0.4 } } };
  };
  f.exposure = 1.0; return f;
}
