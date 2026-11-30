// s2-gpu: graphics-card cooler (aluminium fin stack, copper heat pipes, axial fan) in raking light; product-photography feel.
import { THREE, rng, fbm, pixelTex, glowTex, cloudTex, fogSprite, dust } from '../lib.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export default function (v) {
  const f = (renderer, w, h) => {
    const R = rng(21); const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x06080b); scene.fog = new THREE.FogExp2(0x080a0e, 0.05);
    const camera = new THREE.PerspectiveCamera(24, w / h, 0.1, 40);
    const cams = {
      land: { p: [-2.0, 0.95, 2.3], t: [0.1, 0.32, 0.0], fov: 27 },
      port: { p: [-1.3, 1.35, 2.1], t: [0.05, 0.34, 0.0], fov: 38 },
      sq: { p: [-1.8, 1.0, 2.2], t: [0.1, 0.3, 0.0], fov: 31 } }[v];
    camera.position.set(...cams.p); camera.lookAt(...cams.t); camera.fov = cams.fov;
    const floorTex = pixelTex(512, 512, (x, y) => { const n = fbm(x / 90, y / 90, 4, 2); const c = 14 + n * 14; return [c, c + 1, c + 3]; }, { repeat: [6, 6] });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshPhysicalMaterial({ map: floorTex, roughness: 0.45, metalness: 0.1 }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -0.04; floor.receiveShadow = true; scene.add(floor);
    const alu = new THREE.MeshStandardMaterial({ color: 0xc9cdd2, metalness: 1, roughness: 0.3, envMapIntensity: 1.1 });
    const N = 36, gap = 0.043, H = 0.24, D = 1.0, T = 0.011, X0 = -0.75;
    const fins = new THREE.InstancedMesh(new RoundedBoxGeometry(T, H, D, 2, 0.0035), alu, N); fins.castShadow = fins.receiveShadow = true;
    const dm = new THREE.Object3D();
    for (let i = 0; i < N; i++) { dm.position.set(X0 + i * gap, H / 2, 0); dm.rotation.set(0, 0, (R() - 0.5) * 0.003); dm.updateMatrix(); fins.setMatrixAt(i, dm.matrix); }
    scene.add(fins);
    const base = new THREE.Mesh(new RoundedBoxGeometry(1.7, 0.03, 1.08, 3, 0.01), new THREE.MeshStandardMaterial({ color: 0x8e9196, metalness: 1, roughness: 0.22 })); base.position.set(0.0, -0.014, 0); base.castShadow = base.receiveShadow = true; scene.add(base);
    const cu = new THREE.MeshStandardMaterial({ color: 0xc27a45, metalness: 1, roughness: 0.24 });
    [[0.05, -0.32], [0.05, 0], [0.05, 0.32], [0.13, -0.16], [0.13, 0.16]].forEach(([y, z]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.7, 40), cu); p.rotation.z = Math.PI / 2; p.position.set(0.1, y + 0.02, z); p.castShadow = p.receiveShadow = true; scene.add(p); const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.01, 40), new THREE.MeshStandardMaterial({ color: 0xe0a070, metalness: 1, roughness: 0.2 })); cap.rotation.z = Math.PI / 2; cap.position.set(-0.75, y + 0.02, z); scene.add(cap); });
    // fan frame + rotor on top of the fins
    const frameM = new THREE.MeshStandardMaterial({ color: 0x15171b, roughness: 0.42, metalness: 0.4 });
    const fr = new THREE.Shape(); fr.moveTo(-0.5, -0.5); fr.lineTo(0.5, -0.5); fr.lineTo(0.5, 0.5); fr.lineTo(-0.5, 0.5); fr.closePath(); const hole = new THREE.Path(); hole.absarc(0, 0, 0.455, 0, Math.PI * 2, true); fr.holes.push(hole);
    const frG = new THREE.ExtrudeGeometry(fr, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 3, curveSegments: 64 }); frG.rotateX(-Math.PI / 2);
    const frame = new THREE.Mesh(frG, frameM); frame.position.set(0.0, H + 0.004, 0); frame.castShadow = frame.receiveShadow = true; scene.add(frame);
    const rotor = new THREE.Group(); rotor.position.set(0, H + 0.04, 0);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.05, 48), new THREE.MeshStandardMaterial({ color: 0x0f1013, roughness: 0.3, metalness: 0.7 })); hub.castShadow = true; rotor.add(hub);
    const cap2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.004, 40), new THREE.MeshStandardMaterial({ color: 0xb98a55, metalness: 1, roughness: 0.3 })); cap2.position.y = 0.027; rotor.add(cap2);
    const bs = new THREE.Shape(); bs.moveTo(0, -0.03); bs.bezierCurveTo(0.12, -0.05, 0.3, -0.07, 0.44, -0.02); bs.bezierCurveTo(0.46, 0.06, 0.38, 0.14, 0.26, 0.17); bs.bezierCurveTo(0.16, 0.14, 0.06, 0.08, 0, 0.03); bs.closePath();
    const bG = new THREE.ExtrudeGeometry(bs, { depth: 0.006, bevelEnabled: true, bevelThickness: 0.003, bevelSize: 0.003, bevelSegments: 2, curveSegments: 20 }); bG.rotateX(-Math.PI / 2);
    const bladeM = new THREE.MeshStandardMaterial({ color: 0x1a1c20, roughness: 0.35, metalness: 0.35 });
    for (let i = 0; i < 11; i++) { const b = new THREE.Mesh(bG, bladeM); b.rotation.order = 'YXZ'; b.rotation.y = (i / 11) * Math.PI * 2; b.rotation.z = 0.0; b.castShadow = true; const pv = new THREE.Group(); pv.rotation.y = (i / 11) * Math.PI * 2; b.rotation.set(0.0, 0, 0); b.rotation.x = 0.0; b.position.set(0.0, 0, 0); b.rotation.x = 0.5; pv.add(b); rotor.add(pv); }
    scene.add(rotor);
    // lights: raking warm key from the right/back, cool strip overhead, thin kicker along fins
    const key = new THREE.SpotLight(0xffd6a8, 40, 20, 0.3, 0.6, 2); key.position.set(3.0, 0.6, -1.8); key.target.position.set(0, 0.15, 0); key.castShadow = true; key.shadow.mapSize.set(4096, 4096); key.shadow.bias = -0.0002; key.shadow.radius = 3; scene.add(key, key.target);
    const rim = new THREE.SpotLight(0x8fb0e0, 60, 14, 0.5, 0.8, 2); rim.position.set(-2.4, 1.6, -2.0); rim.target.position.set(0, 0.1, 0); scene.add(rim, rim.target);
    const strip = new THREE.RectAreaLight(0xcfe0f5, 2.5, 2.2, 0.5); strip.position.set(-0.6, 1.8, 0.8); strip.lookAt(0, 0.1, 0); scene.add(strip);
    const warmFill = new THREE.SpotLight(0xffb978, 40, 14, 0.5, 0.8, 2); warmFill.position.set(-2.4, 0.4, 1.8); warmFill.target.position.set(0, 0.1, 0.2); scene.add(warmFill, warmFill.target);
    scene.add(fogSprite(cloudTex(256, 31, 3), 0x8fa4c0, 0.09, 5, 1.2, [0.5, 0.35, -1.7]));
    dust(scene, 90, [-2.2, 0.05, -1.2, 4.4, 1.2, 3], 0xffe3c4, 2.5, 0.006, 5);
    const dofs = { land: { focus: 2.95, aperture: 0.012, maxblur: 0.03 }, port: { focus: 2.7, aperture: 0.012, maxblur: 0.03 }, sq: { focus: 2.9, aperture: 0.012, maxblur: 0.03 } };
    return { scene, camera, cfg: { env: 0.3, dof: dofs[v], bloom: { strength: 0.3, radius: 0.6, threshold: 1.0 }, grade: { grain: 0.028, vig: 0.45 } } };
  };
  f.exposure = 1.0; return f;
}
