// s3-handheld: generic handheld console silhouette half-hidden in fog (rumour: reveals little).
import { THREE, rng, fbm, pixelTex, glowTex, cloudTex, fogSprite, dust, beam } from '../lib.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export default function (v) {
  const f = (renderer, w, h) => {
    const R = rng(33); const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x070a0f); scene.fog = new THREE.FogExp2(0x0b1017, 0.05);
    const camera = new THREE.PerspectiveCamera(28, w / h, 0.1, 60);
    const cams = {
      land: { p: [0.6, 0.55, 4.2], t: [0.7, 0.05, 0], fov: 28, ox: 0.75 },
      port: { p: [0.2, 0.9, 3.6], t: [0.0, -0.1, 0], fov: 36, ox: 0.0 },
      sq: { p: [0.3, 0.6, 3.9], t: [0.35, 0.0, 0], fov: 32, ox: 0.35 } }[v];
    camera.position.set(...cams.p); camera.lookAt(...cams.t); camera.fov = cams.fov;
    // ground: dark wet slab
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshPhysicalMaterial({ color: 0x0d1117, roughness: 0.22, metalness: 0.2 }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -0.45; floor.receiveShadow = true; floor.visible = false;
    // the device: deliberately generic slab with two grips; no logos, no readable controls
    const dev = new THREE.Group();
    const body = new THREE.MeshPhysicalMaterial({ color: 0x1a1d22, roughness: 0.42, metalness: 0.25, clearcoat: 0.4, clearcoatRoughness: 0.35 });
    const sh = new THREE.Shape();
    sh.moveTo(-0.55, 0.27); sh.lineTo(0.55, 0.27);
    sh.bezierCurveTo(0.80, 0.27, 0.93, 0.15, 0.95, -0.05); sh.bezierCurveTo(0.97, -0.30, 0.90, -0.47, 0.72, -0.47);
    sh.bezierCurveTo(0.55, -0.47, 0.52, -0.30, 0.42, -0.24); sh.lineTo(-0.42, -0.24);
    sh.bezierCurveTo(-0.52, -0.30, -0.55, -0.47, -0.72, -0.47); sh.bezierCurveTo(-0.90, -0.47, -0.97, -0.30, -0.95, -0.05);
    sh.bezierCurveTo(-0.93, 0.15, -0.80, 0.27, -0.55, 0.27);
    const bg = new THREE.ExtrudeGeometry(sh, { depth: 0.09, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 8, curveSegments: 40 });
    bg.translate(0, 0, -0.045);
    const bodyMesh = new THREE.Mesh(bg, body);
    const screenM = new THREE.MeshPhysicalMaterial({ color: 0x020305, roughness: 0.04, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.6 });
    const scr = new THREE.Mesh(new RoundedBoxGeometry(0.84, 0.4, 0.012, 3, 0.02), screenM); scr.position.set(0, 0.02, 0.078);
    const gl2 = pixelTex(256, 128, (x, y) => { const t = x / 256; const a = Math.max(0, 1 - Math.abs(t - 0.28) * 4) * 40; return [255, 190, 130, a]; });
    const refl = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.4), new THREE.MeshBasicMaterial({ map: gl2, transparent: true, depthWrite: false, opacity: 0.55 })); refl.position.set(0, 0.02, 0.085);
    const btnM = new THREE.MeshStandardMaterial({ color: 0x23272d, roughness: 0.35, metalness: 0.3 });
    const dpad = new THREE.Group(); const c1 = new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.03, 0.02, 2, 0.008), btnM); const c2 = c1.clone(); c2.rotation.z = Math.PI / 2; dpad.add(c1, c2); dpad.position.set(-0.72, 0.1, 0.082);
    const btns = new THREE.Group(); [[0, 0.06], [0, -0.06], [0.06, 0], [-0.06, 0]].forEach(([x, y]) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.018, 24), btnM); b.rotation.x = Math.PI / 2; b.position.set(x, y, 0); btns.add(b); }); btns.position.set(0.72, 0.1, 0.082);
    const stk1 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.03, 32), btnM); stk1.rotation.x = Math.PI / 2; stk1.position.set(-0.68, -0.14, 0.082);
    const stk2 = stk1.clone(); stk2.position.x = 0.68;
    dev.add(bodyMesh, scr, refl, dpad, btns, stk1, stk2);
    dev.traverse(o => { if (o.isMesh) o.castShadow = true; });
    dev.position.set(cams.ox, 0.0, 0); dev.rotation.set(-0.2, -0.5, 0.1); dev.scale.setScalar(1.0); scene.add(dev);
    // pedestal glow under device (no visible support)
    // lights: cool rim from behind-left, thin warm kicker from right, soft top
    const rim1 = new THREE.SpotLight(0x9fc0f0, 160, 18, 0.35, 0.9, 2); rim1.position.set(-3, 2.2, -3.4); rim1.target.position.set(cams.ox, 0, 0); rim1.castShadow = true; rim1.shadow.mapSize.set(2048, 2048); scene.add(rim1, rim1.target);
    const rim2 = new THREE.SpotLight(0xffb27a, 120, 18, 0.35, 0.9, 2); rim2.position.set(3.4, 1.2, -2.6); rim2.target.position.set(cams.ox, 0, 0); scene.add(rim2, rim2.target);
    const top = new THREE.SpotLight(0xdce6f5, 30, 14, 0.5, 1, 2); top.position.set(0.5, 4, 1.5); top.target.position.set(cams.ox, 0, 0); scene.add(top, top.target);
    // backlight glow + shaft
    scene.add(fogSprite(glowTex(256, 1.8), 0x7f9ccc, 0.35, 7, 4.6, [cams.ox - 0.4, 0.5, -3.2], 0, true));
    const shaft = beam([-2.6, 4.2, -3.6], [cams.ox, -0.4, -0.4], 1.6, 0x9db6dc, 0.08, 1.4); scene.add(shaft);
    // fog layers: the lower-left half and the foreground are buried
    const layers = [
      [-1.6, -0.55, 1.6, 8, 2.8, 0.7, 0x3b4a5e], [-0.4, -0.35, 2.4, 9, 2.6, 0.55, 0x44566c], [1.0, -0.65, 1.0, 8, 2.2, 0.5, 0x2f3d50],
      [-2.0, 0.1, 0.6, 6, 2.4, 0.55, 0x3d4d62], [0.2, -0.5, 0.3, 7, 1.8, 0.5, 0x3a495e], [-1.1, -0.2, -0.8, 7, 3, 0.5, 0x30404f],
      [2.2, 0.55, -1.4, 6, 2.4, 0.38, 0x3b4b60], [0.5, 0.9, -2.2, 8, 3, 0.3, 0x3a4c66], [-1.9, 0.5, 2.8, 5, 3.2, 0.5, 0x49586c], [0.2, -0.85, 3.0, 9, 1.6, 0.7, 0x2c3947] ];
    layers.push([-0.2 + cams.ox * 0.2, -0.15, 2.0, 5.5, 2.2, 0.8, 0x34445a], [-1.2 + cams.ox * 0.2, 0.15, 2.6, 5, 2.4, 0.75, 0x3a4a60], [0.6 + cams.ox * 0.2, -0.55, 2.2, 5, 1.6, 0.8, 0x2e3c50], [-0.8 + cams.ox * 0.2, -0.4, 1.5, 4, 1.8, 0.7, 0x384a62]);
    layers.forEach(([x, y, z, W, H, o, c], i) => scene.add(fogSprite(cloudTex(256, 40 + i, 2), c, o, W, H, [x, y, z], (R() - 0.5) * 0.3)));
    dust(scene, 160, [-3, -0.4, -2, 6, 3, 5], 0xb8cdf0, 2.2, 0.008, 7);
    const dofs = { land: { focus: 4.0, aperture: 0.009, maxblur: 0.03 }, port: { focus: 3.6, aperture: 0.009, maxblur: 0.03 }, sq: { focus: 3.9, aperture: 0.009, maxblur: 0.03 } };
    return { scene, camera, cfg: { env: 0.16, dof: dofs[v], bloom: { strength: 0.35, radius: 0.8, threshold: 0.8 }, grade: { grain: 0.03, vig: 0.45 } } };
  };
  f.exposure = 1.0; return f;
}
