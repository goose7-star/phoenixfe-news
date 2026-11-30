// Usage: node render.mjs <scratchDir> <scene> <variant:land|port|sq> [scale]
// Serves img/src at / and <scratchDir>/node_modules/three at /three, renders in headless Chromium (SwiftShader WebGL2).
import http from 'http'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url'; import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PW_PATH || 'playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const [scratch, scene, v = 'land', scale = '1'] = process.argv.slice(2);
const sizes = { land: [1600, 1067], port: [800, 1000], sq: [600, 600] }; // final sizes; render at scale*2 supersample
const [bw, bh] = sizes[v]; const k = 2 * +scale; const W = Math.round(bw * k), H = Math.round(bh * k);
const types = { '.js': 'text/javascript', '.html': 'text/html', '.mjs': 'text/javascript' };
const srv = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  const f = u.startsWith('/three/') ? path.join(scratch, 'node_modules/three', u.slice(7)) : path.join(here, u === '/' ? 'render.html' : u);
  fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); res.end(); } else { res.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); res.end(d); } });
}).listen(0);
const port = srv.address().port;
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 400, height: 300 } });
p.on('console', m => { if (/error|warn/i.test(m.type())) console.log('[page]', m.text().slice(0, 300)); });
const t0 = Date.now();
await p.goto(`http://127.0.0.1:${port}/render.html?scene=${scene}&v=${v}&w=${W}&h=${H}`);
await p.waitForFunction(() => window.__done, null, { timeout: 580000 });
const err = await p.evaluate(() => window.__err); if (err) { console.log('ERR', err); process.exit(1); }
const png = await p.evaluate(() => window.__png);
fs.mkdirSync(path.join(scratch, 'out'), { recursive: true });
fs.writeFileSync(path.join(scratch, 'out', `${scene}-${v}.png`), Buffer.from(png.split(',')[1], 'base64'));
console.log(`${scene}-${v} ${W}x${H} ${((Date.now() - t0) / 1000).toFixed(1)}s`);
await b.close(); srv.close();
