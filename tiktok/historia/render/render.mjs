// Historia renderer (replaces the lost lemo-opuscar tools).
// usage: node render.mjs <episodeDir> [events|still t1 t2..|video] [--fps 30] [--workers 4]
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('/opt/node-tools/node_modules/playwright/index.js');
import http from 'http'; import fs from 'fs'; import path from 'path'; import { spawn } from 'child_process';
const [dir, mode = 'video', ...rest] = process.argv.slice(2); const P = path.resolve(dir);
const opt = (k, d) => { const i = rest.indexOf(k); return i >= 0 ? rest[i + 1] : d; };
const FPS = +opt('--fps', 30), WK = +opt('--workers', 4);
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.ttf': 'font/ttf', '.wav': 'audio/wav' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); const f = u.startsWith('/core/') ? path.join(path.dirname(new URL(import.meta.url).pathname), u) : path.join(P, u); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise(ok => srv.listen(0, ok)); const PAGE = `http://127.0.0.1:${srv.address().port}/index.html`;
const br = await chromium.launch();
async function open() { const pg = await br.newPage({ viewport: { width: 1080, height: 1920 } }); pg.on('pageerror', e => console.error('PAGEERR', e.message)); pg.on('console', m => console.log('CONSOLE', m.text())); pg.on('response', r => { if (r.status() >= 400) console.log('HTTP', r.status(), r.url()); }); await pg.goto(PAGE); await pg.waitForFunction('window.READY === true', null, { timeout: 60000 }); await pg.evaluate('document.fonts.ready'); return pg; }
const grab = (pg, t) => pg.evaluate(t => { window.render(t); return document.getElementById('c').toDataURL('image/jpeg', .93).split(',')[1]; }, t);
if (mode === 'events') { const pg = await open(); const r = await pg.evaluate(() => ({ dur: window.DUR, ev: window.EV })); fs.writeFileSync(path.join(P, 'events.json'), JSON.stringify(r)); console.log('events', r.ev.length, 'dur', r.dur); }
else if (mode === 'still') { const pg = await open(); fs.mkdirSync(path.join(P, 'out'), { recursive: true }); for (const t of rest.filter(x => !x.startsWith('--') && isFinite(+x))) { fs.writeFileSync(path.join(P, 'out', `q_${t}.jpg`), Buffer.from(await grab(pg, +t), 'base64')); } console.log('stills ok'); }
else {
  const pg0 = await open(); const DUR = await pg0.evaluate('window.DUR'); await pg0.close(); const N = Math.ceil(DUR * FPS); fs.mkdirSync(path.join(P, 'out'), { recursive: true });
  const per = Math.ceil(N / WK);
  await Promise.all([...Array(WK).keys()].map(async w => { const a = w * per, b = Math.min(N, a + per); if (a >= b) return; const pg = await open();
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', path.join(P, 'out', `part${w}.mp4`)]);
    const done = new Promise(ok => ff.on('close', ok));
    for (let f = a; f < b; f++) { const buf = Buffer.from(await grab(pg, f / FPS), 'base64'); if (!ff.stdin.write(buf)) await new Promise(ok => ff.stdin.once('drain', ok)); if ((f - a) % 150 === 0) console.log('w', w, f, '/', b); }
    ff.stdin.end(); await done; }));
  const list = path.join(P, 'out', 'parts.txt'); fs.writeFileSync(list, [...Array(WK).keys()].filter(w => fs.existsSync(path.join(P, 'out', `part${w}.mp4`))).map(w => `file 'part${w}.mp4'`).join('\n'));
  await new Promise(ok => spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', path.join(P, 'out', 'video.mp4')], { stdio: 'inherit' }).on('close', ok)); console.log('video ok', N, 'frames');
}
await br.close(); srv.close();
