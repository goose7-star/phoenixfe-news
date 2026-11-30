// s1-forge: late-night workshop, monitor glow, desk, cables. Lead story: big headline space on the left / top.
import { THREE, rng, fbm, pixelTex, canvasTex, glowTex, cloudTex, fogSprite, dust } from '../lib.js';
export default function (v) {
  const f = (renderer, w, h) => {
    const R = rng(11); const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07090c);
    scene.fog = new THREE.FogExp2(0x0a0d13, 0.07);
    const camera = new THREE.PerspectiveCamera(30, w / h, 0.1, 40);
    const cams = {
      land: { p: [-0.55, 0.62, 3.1], t: [0.55, 0.42, 0], fov: 30 },
      port: { p: [0.15, 0.72, 2.7], t: [0.38, 0.38, 0], fov: 40 },
      sq: { p: [-0.1, 0.62, 2.8], t: [0.5, 0.42, 0], fov: 36 } }[v];
    camera.position.set(...cams.p); camera.lookAt(...cams.t); camera.fov = cams.fov;

    // back wall: dark painted concrete with pegboard
    const wallTex = pixelTex(512, 512, (x, y) => { const n = fbm(x / 60, y / 60, 4, 3), m = fbm(x / 6, y / 6, 2, 9); const c = 26 + n * 22 + m * 8; return [c, c + 2, c + 5]; }, { repeat: [3, 2] });
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.95, metalness: 0 }));
    wall.position.set(0, 2.2, -1.6); wall.receiveShadow = true; scene.add(wall);
    const peg = pixelTex(512, 256, (x, y) => { const gx = (x % 16) - 8, gy = (y % 16) - 8; const hole = Math.hypot(gx, gy) < 2.6; const n = fbm(x / 30, y / 30, 3, 4); const c = hole ? 6 : 52 + n * 20; return [c * 0.95, c, c * 1.1]; }, { repeat: [1, 1] });
    const pegb = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.2), new THREE.MeshStandardMaterial({ map: peg, roughness: 0.8 }));
    pegb.position.set(-1.7, 1.45, -1.55); pegb.receiveShadow = true; scene.add(pegb);
    // pegboard tools (simple, craft silhouettes)
    const toolM = new THREE.MeshStandardMaterial({ color: 0x2b2f35, roughness: 0.45, metalness: 0.85 });
    const woodM = new THREE.MeshStandardMaterial({ color: 0x4a3322, roughness: 0.7 });
    function hammer(x, y, rz) { const g = new THREE.Group(); const hd = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.07, 0.07), toolM); hd.position.y = 0.3; const hl = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.7, 12), woodM); g.add(hd, hl); g.position.set(x, y, -1.5); g.rotation.z = rz; g.traverse(o => o.castShadow = true); scene.add(g); }
    hammer(-2.5, 1.45, 0.05); hammer(-1.95, 1.4, -0.04);
    for (let i = 0; i < 5; i++) { const pl = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42 - i * 0.04, 0.03), toolM); pl.position.set(-1.45 + i * 0.12, 1.45 + (i % 2) * 0.03, -1.5); pl.rotation.z = (i - 2) * 0.07; pl.castShadow = true; scene.add(pl); }
    // headphones hanging (round shapes read well out of focus)
    const hp = new THREE.Group(); const band = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.016, 12, 48, Math.PI), new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.5 })); band.position.y = 0.02;
    for (const s of [-1, 1]) { const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.07, 32), new THREE.MeshStandardMaterial({ color: 0x1b1e22, roughness: 0.35, metalness: 0.4 })); cup.rotation.z = Math.PI / 2; cup.position.set(s * 0.19, -0.03, 0); hp.add(cup); }
    hp.add(band); hp.position.set(-0.7, 1.3, -1.45); hp.rotation.z = 0.05; hp.traverse(o => o.castShadow = true); scene.add(hp);

    // desk
    const woodTex = pixelTex(1024, 512, (x, y) => { const n = fbm(x / 400, y / 7, 4, 5), n2 = fbm(x / 60, y / 3, 3, 8); const c = 0.55 + n * 0.5 + n2 * 0.25; return [58 * c, 38 * c, 26 * c]; }, { repeat: [2, 1] });
    const deskM = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.55, metalness: 0 });
    const desk = new THREE.Mesh(new THREE.BoxGeometry(6, 0.08, 1.9), deskM); desk.position.set(0.3, -0.04, 0.35); desk.receiveShadow = true; desk.castShadow = true; scene.add(desk);

    // monitor
    const mon = new THREE.Group(); mon.position.set(1.05, 0.0, -0.35); mon.rotation.y = -0.34;
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.8, 0.045), new THREE.MeshStandardMaterial({ color: 0x0f1114, roughness: 0.4, metalness: 0.6 })); bezel.position.y = 0.66; bezel.castShadow = true;
    const scr = canvasTex(1280, 768, (c, W, H) => {
      c.fillStyle = '#150d07'; c.fillRect(0, 0, W, H);
      const pal = ['#f4b36c', '#ecdcbc', '#d86f3c', '#7aa7a5', '#9a9ea6', '#f0c98e'];
      c.fillStyle = '#1f130a'; c.fillRect(0, 0, 230, H); c.fillStyle = '#2a1a0e'; c.fillRect(0, 0, W, 34);
      for (let i = 0; i < 26; i++) { c.fillStyle = pal[i % 6]; c.globalAlpha = 0.5; c.fillRect(22, 70 + i * 24, 70 + R() * 110, 8); } c.globalAlpha = 1;
      let y = 70; for (let i = 0; i < 26; i++) { let x = 270 + (R() < 0.35 ? 0 : 30) * (1 + (R() * 2 | 0)); while (x < 640 + R() * 120) { const wd = 30 + R() * 130; c.fillStyle = pal[R() * pal.length | 0]; c.globalAlpha = 0.85; c.fillRect(x, y, wd, 9); x += wd + 14; } y += 24; } c.globalAlpha = 1;
      // viewport with warm gradient and low-poly ridge
      const vx = 810, vy = 70, vw = 430, vh = 400; const gr = c.createLinearGradient(0, vy, 0, vy + vh); gr.addColorStop(0, '#6b3a1c'); gr.addColorStop(0.55, '#f08a3a'); gr.addColorStop(1, '#2a140a'); c.fillStyle = gr; c.fillRect(vx, vy, vw, vh);
      c.fillStyle = '#1a0e07'; c.beginPath(); c.moveTo(vx, vy + vh); let px = vx; while (px < vx + vw) { c.lineTo(px, vy + 270 + fbm(px / 70, 2, 3, 2) * 150 - 40); px += 38; } c.lineTo(vx + vw, vy + vh); c.fill();
      c.strokeStyle = '#ffc98a'; c.globalAlpha = 0.5; c.lineWidth = 1.5; for (let i = 0; i < 12; i++) { c.beginPath(); c.moveTo(vx, vy + 300 + i * 16); c.lineTo(vx + vw, vy + 280 + i * 16 + R() * 20); c.stroke(); } c.globalAlpha = 1;
      for (let i = 0; i < 6; i++) { c.fillStyle = pal[i]; c.globalAlpha = 0.8; c.fillRect(810, 500 + i * 36, 120 + R() * 280, 14); } c.globalAlpha = 1;
    });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 0.72), new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: scr, emissiveIntensity: 2.3, roughness: 0.2 }));
    screen.position.set(0, 0.66, 0.025); mon.add(bezel, screen);
    const neck = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.34, 0.04), bezel.material); neck.position.set(0, 0.17, -0.06); neck.castShadow = true;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.02, 48), bezel.material); base.position.set(0, 0.01, 0.0); base.castShadow = true; mon.add(neck, base);
    scene.add(mon);
    // monitor light: area light + spot for shadows
    const area = new THREE.RectAreaLight(0xffa25a, 3.2, 1.26, 0.72); area.position.set(0, 0.66, 0.06); area.lookAt(0, 0.4, 2); mon.add(area);
    const spot = new THREE.SpotLight(0xff9a50, 11, 7, 1.0, 1.0, 2); spot.position.set(0, 0.7, 0.2); spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -0.0004; spot.shadow.radius = 6;
    mon.add(spot); const tgt = new THREE.Object3D(); tgt.position.set(-0.3, 0, 2.2); mon.add(tgt); spot.target = tgt;
    const rim = new THREE.DirectionalLight(0x7da0d8, 1.6); rim.position.set(-3, 2.5, 1.5); scene.add(rim);
    const cool = new THREE.SpotLight(0x86a6d8, 14, 9, 0.5, 0.9, 2); cool.position.set(-2.2, 2.6, 2.4); cool.target.position.set(-1.7, 1.3, -1.5); scene.add(cool, cool.target);
    // halo behind monitor
    const halo = fogSprite(glowTex(256, 2.0), 0xff9348, 0.3, 3.4, 2.4, [1.3, 0.9, -0.8], 0, true); scene.add(halo);

    // keyboard
    const kb = new THREE.Group(); kb.position.set(0.55, 0.01, 0.62); kb.rotation.y = -0.2;
    const kbase = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.02, 0.17), new THREE.MeshStandardMaterial({ color: 0x1b1d21, roughness: 0.4, metalness: 0.7 })); kbase.castShadow = kbase.receiveShadow = true; kb.add(kbase);
    const keyG = new THREE.BoxGeometry(0.03, 0.012, 0.03); const keyM = new THREE.MeshStandardMaterial({ color: 0x2c2f35, roughness: 0.55, metalness: 0.1 });
    const keys = new THREE.InstancedMesh(keyG, keyM, 15 * 5); const dm = new THREE.Object3D(); let ki = 0;
    for (let r = 0; r < 5; r++) for (let c = 0; c < 15; c++) { dm.position.set(-0.22 + c * 0.0315, 0.016, -0.06 + r * 0.031); dm.scale.set(r === 4 && c > 3 && c < 9 ? 1 : 1, 1, 1); dm.updateMatrix(); keys.setMatrixAt(ki++, dm.matrix); }
    keys.castShadow = true; kb.add(keys); scene.add(kb);
    // mug
    const lathe = new THREE.LatheGeometry([[0, 0], [0.058, 0], [0.062, 0.01], [0.062, 0.115], [0.056, 0.12], [0.052, 0.11], [0.052, 0.02], [0, 0.02]].map(p => new THREE.Vector2(...p)), 48);
    const mug = new THREE.Mesh(lathe, new THREE.MeshPhysicalMaterial({ color: 0xd9d2c4, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.15 })); mug.position.set(1.2, 0, 0.75); mug.castShadow = mug.receiveShadow = true; scene.add(mug);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.009, 12, 24, Math.PI), mug.material); handle.position.set(1.2 + 0.07, 0.06, 0.75); handle.rotation.z = -Math.PI / 2; handle.castShadow = true; scene.add(handle);
    const steam = fogSprite(cloudTex(256, 5), 0xffd6a8, 0.2, 0.28, 0.5, [1.2, 0.3, 0.75]); scene.add(steam);
    // notebook + pen
    const nb = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.025, 0.24), new THREE.MeshStandardMaterial({ color: 0x3b4a45, roughness: 0.8 })); nb.position.set(-0.25, 0.0125, 0.62); nb.rotation.y = 0.35; nb.castShadow = nb.receiveShadow = true; scene.add(nb);
    const pages = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.016, 0.225), new THREE.MeshStandardMaterial({ color: 0xcfc6b0, roughness: 0.9 })); pages.position.set(-0.25, 0.017, 0.62); pages.rotation.y = 0.35; scene.add(pages);
    const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.15, 12), new THREE.MeshStandardMaterial({ color: 0xb06a3a, roughness: 0.3, metalness: 0.6 })); pen.rotation.set(0, 0.9, Math.PI / 2); pen.position.set(-0.05, 0.035, 0.7); pen.castShadow = true; scene.add(pen);
    // dev board with soldering iron (tiny orange tip)
    const pcb = new THREE.Group(); pcb.position.set(-1.0, 0.012, 0.55); pcb.rotation.y = 0.4;
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.012, 0.2), new THREE.MeshStandardMaterial({ color: 0x1a3a34, roughness: 0.45, metalness: 0.1 })); board.castShadow = board.receiveShadow = true; pcb.add(board);
    for (let i = 0; i < 26; i++) { const sz = 0.014 + R() * 0.025; const ic = new THREE.Mesh(new THREE.BoxGeometry(sz, 0.01 + R() * 0.012, sz * (0.6 + R() * 0.8)), new THREE.MeshStandardMaterial({ color: R() < 0.2 ? 0xc9a24a : 0x151515, roughness: 0.5, metalness: R() < 0.2 ? 0.9 : 0.2 })); ic.position.set((R() - 0.5) * 0.27, 0.011, (R() - 0.5) * 0.17); ic.castShadow = true; pcb.add(ic); }
    scene.add(pcb);
    const iron = new THREE.Group(); const ib = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.26, 16), new THREE.MeshStandardMaterial({ color: 0x23262b, roughness: 0.5, metalness: 0.5 })); ib.rotation.z = Math.PI / 2; ib.position.x = 0.13;
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.004, 0.05, 10), new THREE.MeshStandardMaterial({ color: 0x777777, emissive: 0xff7a22, emissiveIntensity: 3.2, metalness: 1, roughness: 0.3 })); tip.rotation.z = Math.PI / 2; tip.position.x = -0.03;
    iron.add(ib, tip); iron.position.set(-0.78, 0.04, 0.7); iron.rotation.set(0, -0.5, 0.12); iron.traverse(o => o.castShadow = true); scene.add(iron);
    const tipGlow = fogSprite(glowTex(128, 2.4), 0xff7a22, 0.7, 0.1, 0.1, [-0.84, 0.05, 0.78], 0, true); scene.add(tipGlow);
    // cables
    const cabM = new THREE.MeshStandardMaterial({ color: 0x0c0d0f, roughness: 0.6 });
    const cab = (pts, r) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 80, r, 8), cabM); m.castShadow = m.receiveShadow = true; scene.add(m); };
    cab([[1.0, 0.2, -0.45], [0.95, 0.04, -0.3], [0.7, 0.012, 0.05], [0.9, 0.012, 0.35], [1.3, 0.012, 0.3], [1.6, 0.012, 0.0], [1.9, 0.012, -0.2], [2.4, 0.012, -0.5]], 0.009);
    cab([[1.1, 0.2, -0.45], [1.2, 0.03, -0.4], [1.5, 0.012, -0.2], [1.7, 0.012, 0.2], [1.5, 0.012, 0.5], [1.1, 0.012, 0.45]], 0.007);
    cab([[0.5, 0.015, 0.45], [0.25, 0.012, 0.3], [-0.1, 0.012, 0.15], [-0.4, 0.012, 0.3], [-0.6, 0.012, 0.15], [-0.75, 0.012, 0.35], [-0.76, 0.03, 0.5]], 0.0055);
    // far bokeh lights + dust
    const bk = (x, y, z, c, s) => { const m = new THREE.Mesh(new THREE.SphereGeometry(s, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(5), fog: false })); m.position.set(x, y, z); scene.add(m); };
    bk(-2.9, 2.1, -1.3, 0xffb066, 0.035); bk(-2.55, 1.9, -1.3, 0xffd09a, 0.025); bk(-3.2, 1.5, -1.3, 0xffa04d, 0.03);
    dust(scene, 140, [-0.5, 0.1, -0.6, 3.2, 1.6, 2.6], 0xffc48a, 4, 0.01, 11);
    const glowFloor = fogSprite(cloudTex(256, 8, 2), 0xff9a58, 0.07, 3.2, 1.0, [1.1, 0.5, 0.2], 0); scene.add(glowFloor);

    const dofs = { land: { focus: 3.6, aperture: 0.0065, maxblur: 0.026 }, port: { focus: 2.8, aperture: 0.008, maxblur: 0.028 }, sq: { focus: 3.2, aperture: 0.0075, maxblur: 0.028 } };
    return { scene, camera, cfg: { env: 0.05, dof: dofs[v], bloom: { strength: 0.55, radius: 0.7, threshold: 0.85 }, grade: { grain: 0.03, vig: 0.4 } } };
  };
  f.exposure = 0.9; return f;
}
