// Rendu : node render.js stills 1.2 5.5 ...   |   node render.js video [debut fin]
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const ROOT = require('path').join(__dirname, '..');
const EP = process.env.EP || 'ep01', EPD = require('path').join(ROOT, EP);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.ttf': 'font/ttf', '.mjs': 'text/javascript' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(ROOT) || !fs.existsSync(p)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' }); fs.createReadStream(p).pipe(res);
});
(async () => {
  await new Promise(r => server.listen(+(process.env.PORT || 8765), r));
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('console', m => { if (m.type() === 'error') console.error('PAGE', m.text()); });
  page.on('pageerror', e => console.error('PAGEERR', e.message));
  await page.goto(`http://localhost:${process.env.PORT || 8765}/engine/scene.html?ep=${EP}`);
  await page.waitForFunction('window.READY === true', null, { timeout: 120000 });
  const mode = process.argv[2];
  if (mode === 'studio') { // node render.js studio pdp|banner sortie.png
    await page.evaluate(`studio('${process.argv[3]}')`);
    const clip = process.argv[3] === 'pdp' ? { x: 0, y: 420, width: 1080, height: 1080 } : undefined;
    await page.screenshot({ path: path.join(ROOT, process.argv[4]), type: 'png', clip }); console.log('studio', process.argv[3]);
  } else if (mode === 'portrait') {
 // Inès en pied, sans texte, pour valider la silhouette
    await page.addStyleTag({ content: 'canvas:nth-of-type(2){display:none!important}' });
    await page.evaluate(`setTime(${process.argv[3] || 12.5})`);
    await page.screenshot({ path: path.join(ROOT, 'stills', 'portrait.jpg'), type: 'jpeg', quality: 90 }); console.log('portrait');
  } else if (mode === 'lineup') { // EP=ep01 node render.js lineup full|face nom.jpg
    fs.mkdirSync(path.join(EPD, 'qa'), { recursive: true }); await page.evaluate(`lineup('${process.argv[3]}', ${process.argv[5] || 0})`);
    await page.screenshot({ path: path.join(EPD, 'qa', process.argv[4]), type: 'jpeg', quality: 88 }); console.log('lineup');
  } else if (mode === 'stills') {
    fs.mkdirSync(path.join(EPD, 'stills'), { recursive: true });
    for (const t of process.argv.slice(3)) { await page.evaluate(`setTime(${t})`); await page.screenshot({ path: path.join(EPD, 'stills', `t${t}.jpg`), type: 'jpeg', quality: 80 }); console.log('still', t); }
  } else {
    const fps = 30, total = await page.evaluate('TOTAL');
    const a = parseFloat(process.argv[3] || 0), b = parseFloat(process.argv[4] || total);
    const out = path.join(EPD, process.argv[5] || 'video_noaudio.mp4');
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const n0 = Math.round(a * fps), n1 = Math.round(b * fps), t0 = Date.now();
    for (let n = n0; n < n1; n++) {
      await page.evaluate(`setTime(${(n / fps).toFixed(4)})`);
      const buf = await page.screenshot({ type: 'jpeg', quality: 97 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (n % 150 === 0) console.log(`frame ${n}/${n1}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
    console.log('ok', out);
  }
  await browser.close(); server.close();
})();
