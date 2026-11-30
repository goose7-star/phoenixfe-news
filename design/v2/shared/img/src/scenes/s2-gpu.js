// s2-gpu: heatsink fin stack in raking side light, product-photography feel.
import { THREE, rng, fbm, pixelTex, glowTex, cloudTex, fogSprite, dust } from '../lib.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export default function (v) {
  const f = (renderer, w, h) => {
    const R = rng(21); const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x06080b); scene.fog = new THREE.FogExp2(0x080a0e, 0.06);
    const camera = new THREE.PerspectiveCamera(24, w / h, 0.1, 40);
    const cams = {
      land: { p: [-2.3, 0.34, 1.35], t: [0.35, 0.2, -0.12], fov: 30 },
      port: { p: [-1.9, 0.5, 1.5], t: [0.2, 0.16, -0.05], fov: 40 },
      sq: { p: [-2.2, 0.38, 1.4], t: [0.3, 0.2, -0.1], fov: 34 } }[v];
    camera.position.set(...cams.p); camera.lookAt(...cams.t); camera.fov = cams.fov;
    // floor: dark glossy acrylic
    const floorTex = pixelTex(512, 512, (x, y) => { const n = fbm(x / 90, y / 90, 4, 2); const c = 14 + n * 14; return [c, c + 1, c + 3]; }, { repeat: [6, 6] });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshPhysicalMaterial({ map: floorTex, roughness: 0.28, metalness: 0.1, clearcoat: 0.6, clearcoatRoughness: 0.2 }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -0.03; floor.receiveShadow = true; scene.add(floor);
    // aluminium fins: extruded profile with chamfered top corners and slots
    const alu = new THREE.MeshStandardMaterial({ color: 0xc9cdd2, metalness: 1, roughness: 0.3, envMapIntensity: 1.1 });
    const N = 30, gap = 0.072, H = 0.5, D = 1.3, T = 0.013;
    const sh = new THREE.Shape(); const hw = D / 2, ch = 0.09;
    sh.moveTo(-hw, 0); sh.lineTo(hw, 0); sh.lineTo(hw, H - ch); sh.lineTo(hw - ch, H); sh.lineTo(-hw + ch, H); sh.lineTo(-hw, H - ch); sh.closePath();
    for (let k = 0; k < 4; k++) { const cx = -0.45 + k * 0.3, p = new THREE.Path(); const sw = 0.2, sy0 = 0.2, sy1 = 0.4; p.moveTo(cx - sw / 2, sy0); p.lineTo(cx + sw / 2, sy0); p.lineTo(cx + sw / 2, sy1); p.lineTo(cx - sw / 2, sy1); p.closePath(); sh.holes.push(p); }
    const finG = new THREE.ExtrudeGeometry(sh, { depth: T, bevelEnabled: true, bevelThickness: 0.0025, bevelSize: 0.0025, bevelSegments: 2, curveSegments: 4 });
    finG.translate(0, 0, -T / 2); finG.rotateY(Math.PI / 2);
    const fins = new THREE.InstancedMesh(finG, alu, N); fins.castShadow = fins.receiveShadow = true;
    const dm = new THREE.Object3D();
    for (let i = 0; i < N; i++) { dm.position.set(-1.05 + i * gap, 0, 0); dm.rotation.set(0, 0, (R() - 0.5) * 0.002); dm.updateMatrix(); fins.setMatrixAt(i, dm.matrix); }
    scene.add(fins);
    // base plate + heat pipes (copper)
    const base = new THREE.Mesh(new RoundedBoxGeometry(2.45, 0.035, 1.34, 3, 0.01), new THREE.MeshStandardMaterial({ color: 0x9a9da2, metalness: 1, roughness: 0.22 })); base.position.set(0.04, -0.012, 0); base.castShadow = base.receiveShadow = true; scene.add(base);
    const cu = new THREE.MeshStandardMaterial({ color: 0xc27a45, metalness: 1, roughness: 0.24 });
    [[0.05, -0.52], [0.05, -0.26], [0.05, 0.0], [0.05, 0.26], [0.05, 0.52]].forEach(([y, z], i) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 2.5, 40), cu); p.rotation.z = Math.PI / 2; p.position.set(0.17, y + 0.02, z); p.castShadow = p.receiveShadow = true; scene.add(p); const cap = new THREE.Mesh(new THREE.SphereGeometry(0.019, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), cu); cap.rotation.z = -Math.PI / 2; cap.position.set(-1.08, y + 0.02, z); scene.add(cap); });
    // end plate (front, near camera on the -x side) and a dark fan frame at the far end
    const fanFrame = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.5, 1.34, 3, 0.02), new THREE.MeshStandardMaterial({ color: 0x15171b, roughness: 0.55, metalness: 0.3 })); fanFrame.position.set(1.28, 0.24, 0); fanFrame.castShadow = true; scene.add(fanFrame);
    // lights: raking warm key from behind-right low; cool soft fill; thin strip for fin faces
    const key = new THREE.SpotLight(0xffe2c0, 75, 20, 0.34, 0.7, 2); key.position.set(-0.6, 0.5, 3.4); key.target.position.set(0.1, 0.22, 0); key.castShadow = true; key.shadow.mapSize.set(4096, 4096); key.shadow.bias = -0.0002; key.shadow.radius = 2; scene.add(key, key.target);
    const rimt = new THREE.SpotLight(0x8fb0e0, 40, 14, 0.5, 0.8, 2); rimt.position.set(1.5, 2.6, -2.2); rimt.target.position.set(0, 0.25, 0); scene.add(rimt, rimt.target);
    const kick = new THREE.SpotLight(0xffbf84, 150, 16, 0.4, 0.8, 2); kick.position.set(4.2, 0.35, -1.6); kick.target.position.set(0, 0.25, 0); scene.add(kick, kick.target);
    const strip = new THREE.RectAreaLight(0xcfe0f5, 2.2, 3.4, 0.45); strip.position.set(1.2, 1.6, 2.4); strip.lookAt(0, 0.15, 0); scene.add(strip);
    scene.add(fogSprite(cloudTex(256, 31, 3), 0x8fa4c0, 0.1, 5, 1.2, [0.5, 0.35, -1.7]));
    dust(scene, 90, [-2.5, 0.05, -1.2, 5, 1.2, 3], 0xffe3c4, 2.5, 0.006, 5);
    const dofs = { land: { focus: 2.9, aperture: 0.008, maxblur: 0.024 }, port: { focus: 2.5, aperture: 0.008, maxblur: 0.024 }, sq: { focus: 2.8, aperture: 0.008, maxblur: 0.024 } };
    return { scene, camera, cfg: { env: 0.28, dof: dofs[v], bloom: { strength: 0.3, radius: 0.6, threshold: 1.0 }, grade: { grain: 0.028, vig: 0.45 } } };
  };
  f.exposure = 1.0; return f;
}
