// s7-lowland: quiet RPG lowland at dusk in fog; layered ridges, mist, a lone lit window, reflective pond.
import { THREE, rng, fbm, pixelTex, canvasTex, glowTex, cloudTex, fogSprite, dust } from '../lib.js';
export default function (v) {
  const f = (renderer, w, h) => {
    const R = rng(77); const scene = new THREE.Scene();
    const fogC = new THREE.Color(0x8c8590);
    scene.fog = new THREE.FogExp2(fogC, 0.0105);
    // sky as equirect canvas -> background + environment
    const SW = 4096, SH = 2048;
    const sky = pixelTex(SW, SH / 2, (x, y) => {
      const u = x / SW, vv = y / (SH / 2); // vv 0 top -> 1 horizon
      const e = 1 - vv; // elevation 0..1
      const top = [34, 44, 70], mid = [118, 112, 138], hor = [236, 176, 138];
      let t = Math.pow(vv, 2.2); let c = [0, 1, 2].map(i => top[i] * (1 - t) + (vv < 0.7 ? mid[i] * t : 0));
      const t2 = Math.pow(vv, 3.0); c = [0, 1, 2].map(i => top[i] * (1 - Math.pow(vv, 1.3)) + mid[i] * Math.pow(vv, 1.3) * (1 - t2) + hor[i] * t2);
      const dx = Math.min(Math.abs(u - 0.29), 1 - Math.abs(u - 0.29)) * 6.0; const sun = Math.exp(-(dx * dx) * 1.4) * Math.pow(vv, 4);
      c = c.map((k, i) => k + sun * [120, 70, 30][i]);
      // stratus bands
      const n = fbm(u * 14, vv * 40, 5, 3); const band = Math.max(0, n - 0.46) * 2.2 * Math.pow(vv, 1.1) * (1 - vv * 0.1);
      c = c.map((k, i) => k + band * [80, 55, 52][i] * (0.6 + sun * 3));
      return c;
    });
    const sc = document.createElement('canvas'); sc.width = SW; sc.height = SH; const sctx = sc.getContext('2d');
    sctx.drawImage(sky.image, 0, 0); const g = sctx.createLinearGradient(0, SH / 2, 0, SH); g.addColorStop(0, '#e0b08c'); g.addColorStop(0.15, '#8c8590'); g.addColorStop(1, '#3a3a46'); sctx.fillStyle = g; sctx.fillRect(0, SH / 2, SW, SH / 2);
    const eq = new THREE.CanvasTexture(sc); eq.colorSpace = THREE.SRGBColorSpace; eq.mapping = THREE.EquirectangularReflectionMapping;
    scene.background = eq;
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromEquirectangular(eq).texture;

    const camera = new THREE.PerspectiveCamera(30, w / h, 0.1, 600);
    const cams = {
      land: { p: [-1.2, 1.55, 8], t: [3, 10.5, -60], fov: 30 },
      port: { p: [-0.6, 1.5, 7], t: [3, 14.5, -60], fov: 40 },
      sq: { p: [-1.0, 1.55, 7.5], t: [3, 11.5, -60], fov: 34 } }[v];
    camera.fov = cams.fov;

    // terrain
    const ht = (x, z) => {
      const far = Math.max(0, Math.min(1, (-z - 15) / 140));
      let y = (fbm(x * 0.025 + 3, z * 0.025, 5, 1) - 0.45) * 7;
      y += Math.pow(far, 1.5) * (fbm(x * 0.012 + 9, z * 0.02, 5, 2) * 46 + 10);
      y += Math.exp(-(((x + 10) ** 2) / 700 + ((z + 24) ** 2) / 900)) * -4.2;
      const ridge = Math.exp(-(((z + 92 + Math.sin(x * 0.03) * 12) ** 2) / 260)) * 7 * (0.5 + fbm(x * 0.03, 4, 3, 5));
      y += ridge;
      return y - 1.0;
    };
    const gy = ht(cams.p[0], cams.p[2]); camera.position.set(cams.p[0], gy + cams.p[1], cams.p[2]); camera.lookAt(cams.t[0], gy + cams.t[1], cams.t[2]); 
    const pathCurve = new THREE.CatmullRomCurve3([[-2, 6], [-0.5, -2], [3, -12], [1.5, -22], [5.5, -31]].map(([x, z]) => new THREE.Vector3(x, 0, z)));
    const pathPts2 = pathCurve.getPoints(160);
    const geo = new THREE.PlaneGeometry(500, 330, 500, 440); geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position; const col = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i) - 100; pos.setZ(i, z); const y = ht(x, z); pos.setY(i, y);
      const n = fbm(x * 0.09, z * 0.09, 4, 8), m = fbm(x * 0.5, z * 0.5, 2, 11);
      const low = new THREE.Color(0x2a3a30), hi = new THREE.Color(0x56623f), oc = new THREE.Color(0x6e5c3a);
      const c = low.clone().lerp(hi, Math.min(1, Math.max(0, n * 1.4 + y * 0.02))).lerp(oc, Math.max(0, (m - 0.52) * 1.6) * 0.5);
      let dmin = 1e9; for (const q of pathPts2) { const dd = Math.hypot(q.x - x, q.z - z); if (dd < dmin) dmin = dd; }
      const pw = Math.max(0, 1 - Math.max(0, dmin - 0.6) / 0.9); if (z > -40) c.lerp(new THREE.Color(0x7d6d55), pw * (0.55 + m * 0.4));
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
    const terrain = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0, envMapIntensity: 0.6 })); terrain.receiveShadow = true; terrain.castShadow = true; scene.add(terrain);
    // pond (reflective strip at basin)
    const water = new THREE.Mesh(new THREE.PlaneGeometry(30, 22), new THREE.MeshStandardMaterial({ color: 0x2a3140, roughness: 0.03, metalness: 0.0, envMapIntensity: 1.3 })); water.rotation.x = -Math.PI / 2; water.position.set(-10, -4.55 + 1.0 - 0.0, -24); water.position.y = ht(-10, -24) + 0.2; scene.add(water);
    // sun light low behind ridge
    const sunDir = new THREE.Vector3(0.25, 0.1, -0.96).normalize();
    const sun = new THREE.DirectionalLight(0xffb27d, 3.2); sun.position.copy(sunDir.clone().multiplyScalar(120)).add(new THREE.Vector3(0, 10, 0)); sun.target.position.set(0, 0, -20);
    sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); const sc2 = sun.shadow.camera; sc2.left = -60; sc2.right = 60; sc2.top = 40; sc2.bottom = -40; sc2.near = 1; sc2.far = 300; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.05; scene.add(sun, sun.target);
    const hemi = new THREE.HemisphereLight(0x8f9cc4, 0x3b3640, 0.7); scene.add(hemi);
    // trees: dark conifer stacks and rounded trees
    const treeM = new THREE.MeshStandardMaterial({ color: 0x1b2820, roughness: 0.9 });
    const tg = new THREE.ConeGeometry(1, 1, 7); const trunkM = new THREE.MeshStandardMaterial({ color: 0x2b2118, roughness: 1 });
    const addTree = (x, z, s) => { const y = ht(x, z); const g = new THREE.Group(); for (let k = 0; k < 4; k++) { const c = new THREE.Mesh(tg, treeM); c.scale.set(1.1 * s * (1 - k * 0.2), 1.9 * s * (1 - k * 0.1), 1.1 * s * (1 - k * 0.2)); c.position.y = (0.9 + k * 1.05) * s; c.castShadow = true; g.add(c); } g.position.set(x, y, z); scene.add(g); };
    for (let i = 0; i < 160; i++) { const z = -10 - R() * 110, x = (R() - 0.5) * 170; if (Math.hypot(x + 10, z + 24) < 12) continue; if (Math.abs(x - 6) < 5 && z > -30) continue; addTree(x, z, 0.8 + R() * 1.2); }
    for (let i = 0; i < 14; i++) addTree(14 + R() * 18, -4 - R() * 10, 1.0 + R() * 0.8);
    // farmhouse with one warm window
    const house = new THREE.Group(); const hy = ht(7, -34); house.position.set(7, hy, -34); house.rotation.y = -0.4;
    const wall = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.9, 2.2), new THREE.MeshStandardMaterial({ color: 0x6b6258, roughness: 0.9 })); wall.position.y = 0.95; wall.castShadow = true;
    const roofG = new THREE.CylinderGeometry(0, 1.9, 1.4, 4, 1); const roof = new THREE.Mesh(roofG, new THREE.MeshStandardMaterial({ color: 0x3a2a28, roughness: 0.85 })); roof.rotation.y = Math.PI / 4; roof.scale.set(1.0, 1, 0.75); roof.position.y = 2.55; roof.castShadow = true;
    const win = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.55), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffb766).multiplyScalar(3.0) })); win.position.set(0.5, 1.0, 1.11);
    house.add(wall, roof, win); scene.add(house);
    const winLight = new THREE.PointLight(0xffa850, 18, 12, 2); winLight.position.set(7.4, hy + 1.1, -32.3); scene.add(winLight);
    const winGlow = fogSprite(glowTex(128, 2.2), 0xffa850, 0.55, 3, 3, [7.4, hy + 1.1, -32.8], 0, true); scene.add(winGlow);
    // foreground grass (instanced blades) for depth-of-field texture
    const blade = new THREE.ConeGeometry(0.03, 0.9, 3); blade.translate(0, 0.45, 0);
    const bm = new THREE.MeshStandardMaterial({ color: 0x4a5430, roughness: 0.8 });
    const nB = 14000; const grass = new THREE.InstancedMesh(blade, bm, nB); const d = new THREE.Object3D(); let gi = 0;
    for (let i = 0; i < nB; i++) { const x = cams.p[0] + (R() - 0.5) * 18, z = cams.p[2] - 2.5 - R() * 10;  if (Math.abs(x - (-1)) < 0.9 && z < 4) continue; d.position.set(x, ht(x, z), z); d.rotation.set((R() - 0.5) * 0.5, R() * 6, (R() - 0.5) * 0.5); d.scale.set(1, 0.18 + R() * 0.5, 1); d.updateMatrix(); grass.setMatrixAt(gi++, d.matrix); }
    grass.count = gi; grass.castShadow = false; scene.add(grass);
    // low mist banks
    const mist = [[-30, 1.5, -40, 70, 7, 0.45], [10, 1.2, -55, 80, 8, 0.5], [-5, 0.9, -28, 50, 4, 0.34], [25, 2.5, -75, 90, 12, 0.5], [-35, 3, -90, 100, 14, 0.45], [0, 0.6, -14, 40, 3, 0.22]];
    mist.forEach(([x, y, z, W, H, o], i) => { const m = fogSprite(cloudTex(256, 90 + i, 5), i % 2 ? 0xe8c9b8 : 0xc9c4d0, o, W, H, [x, y, z], 0); scene.add(m); });
    scene.add(fogSprite(glowTex(256, 1.6), 0xffb98a, 0.5, 90, 40, [38, 13, -170], 0, true));
    dust(scene, 120, [-8, 0.5, -6, 20, 5, 12], 0xffe3c4, 1.6, 0.012, 3);
    const dofs = { land: { focus: 30, aperture: 0.00004, maxblur: 0.01 }, port: { focus: 28, aperture: 0.00004, maxblur: 0.01 }, sq: { focus: 30, aperture: 0.00004, maxblur: 0.01 } };
    return { scene, camera, cfg: { env: 0.6, dof: dofs[v], bloom: { strength: 0.3, radius: 0.9, threshold: 0.85 }, grade: { grain: 0.03, vig: 0.3, sat: 0.95 } } };
  };
  f.exposure = 0.95; return f;
}
