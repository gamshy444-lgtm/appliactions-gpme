// ================= MOTEUR : scène, caméra, sous-titres, UI génériques (DA de la vidéo postée) =================
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(38, W / H, 0.1, 300);
const hemi = new THREE.HemisphereLight('#ffffff', '#6b5a70', 1.0); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffffff', 2.0); sun.position.set(5, 12, 9); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); sun.shadow.camera.left = -10; sun.shadow.camera.right = 10; sun.shadow.camera.top = 12; sun.shadow.camera.bottom = -4; sun.shadow.bias = -0.0008; sun.shadow.radius = 4; scene.add(sun);
const rim = new THREE.DirectionalLight('#ffd1f0', 1.2); rim.position.set(-3, 6, -8); scene.add(rim);
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W, H, { samples: 4, type: THREE.HalfFloatType })); composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), 0.55, 0.5, 0.82); composer.addPass(bloom);
{ const m = bloom.materialHighPassFilter, a = 'texture2D( tDiffuse, vUv )'; if (!m.fragmentShader.includes(a)) throw new Error('bloom: shader inattendu'); m.fragmentShader = m.fragmentShader.replace(a, `clamp( ${a}, 0.0, 6.0 )`); m.needsUpdate = true; }   // un reflet métal trop fort (boucle, montre) ne fait plus de tache blanche
composer.addPass(new OutputPass());
const GRADE = new ShaderPass({ uniforms: { tDiffuse: { value: null }, vig: { value: 0.32 }, warm: { value: 0.0 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float vig; uniform float warm; varying vec2 vUv;
  void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; float l = dot(c, vec3(0.299, 0.587, 0.114));
    c = mix(vec3(l), c, 1.12); c = mix(c, c * c * (3.0 - 2.0 * c), 0.22); c *= vec3(1.015 + warm, 1.0, 1.02 - warm);
    vec2 d = vUv - 0.5; d.x *= 0.62; c *= 1.0 - vig * smoothstep(0.25, 0.75, length(d) * 1.35); gl_FragColor = vec4(c, 1.0); }` });
composer.addPass(GRADE);
const fill = new THREE.DirectionalLight('#c7b8ff', 0.6); fill.position.set(-6, 4, 6); scene.add(fill);

const SETS = {}, SETCFG = {}, C = {};
function buildSet(name, fn, cfg = {}) { const g = new THREE.Group(); fn(g); g.visible = false; scene.add(g); SETS[name] = g; SETCFG[name] = cfg; return g; }
function mk(name, obj) { C[name] = obj; return obj; }

// ---- la cité (hook « Dans ma ville ») : façade HLM, tours, passants, voisins aux fenêtres ----
function citeSet(g, hero) { g.add(facade(false, true)); citeAround(g);
  const corn = box(27, 0.6, 1.6, mat('#efe6d8')); corn.position.set(0, 22.1, -5.4); g.add(corn);
  for (let fy = 1; fy < 5; fy++) { const band = box(26.2, 0.25, 0.5, mat('#e9dfd0')); band.position.set(0, fy * 3.9 + 0.55, -5.3); g.add(band); }
  for (const x of [-12.8, 12.8]) { const pipe = box(0.22, 22, 0.22, mat('#9a9590', { metalness: 0.4 })); pipe.position.set(x, 11, -5.2); g.add(pipe); }
  const shop = (x, label, bgc, fg, awn) => { const sg = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.1), new THREE.MeshBasicMaterial({ map: signTex(label, bgc, fg, 512, 120, 90) })); sg.position.set(x, 4.05, -5.15); g.add(sg);
    for (let k = 0; k < 6; k++) { const st = box(0.78, 0.08, 1.4, mat(k % 2 ? '#ffffff' : awn), 0.02); st.position.set(x - 1.95 + k * 0.78, 3.3, -4.55); st.rotation.x = 0.35; g.add(st); } };
  shop(-8.5, 'NAILS', '#1a0612', '#ff5fb7', '#ff5fae'); shop(8.5, 'GREC', '#ffffff', '#e8323c', '#e8323c');
  const peds = []; const pr = rng(77);
  for (const [kind, x, z, sp, sc] of [['jessica', -9, -2.6, 1.1, 0.95], ['samir', 6, -1.8, -0.9, 1], ['meuf2', 11, -2.2, -1.2, 0.9], ['kenza', -14, -1.4, 0.8, 0.95], ['samir', 15, 2.6, -1.0, 1.05], ['meuf2', -4, -2.6, 0, 0.9], ['jessica', -5.2, -2.6, 0, 0.9],
    ['kenza', -11.5, -1.8, 0, 0.9], ['samir', -10.6, -2.4, 0, 0.95], ['meuf2', 9.8, -2.2, 0, 0.9], ['samir', 10.9, -1.6, 0, 0.95], ['jessica', 4.5, -3.4, 0.7, 0.9], ['kenza', -2, -3.8, -0.8, 0.9], ['meuf2', 17, 1.0, -1.3, 0.95], ['samir', -18, 2.2, 1.2, 1.0]]) {
    const c = makeChar(kind); c.scale.setScalar(sc * 1.05); c.position.set(x, 0, z); c.rotation.y = sp > 0 ? Math.PI / 2 : sp < 0 ? -Math.PI / 2 : (x < 0 ? 0.9 : -0.9); c.userData.sp = sp; c.userData.x0 = x; c.userData.seed = pr() * 5; g.add(c); peds.push(c); }
  for (const [x, y] of [[-8.5, 6.2], [5.1, 10.1], [-1.7, 14.0], [8.5, 14.0]]) { const cord = box(2.6, 0.03, 0.03, mat('#ddd')); cord.position.set(x, y, -4.7); g.add(cord);
    ['#ff8fc8', '#ffffff', '#5aa0e6', '#ffd34d', '#ffffff'].forEach((c, k) => { const cl = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.5 + (k % 2) * 0.15), mat(c, { side: THREE.DoubleSide, roughness: 1 })); cl.position.set(x - 1.0 + k * 0.5, y - 0.3, -4.68); cl.userData.cloth = k; g.add(cl); (g.userData.cloth = g.userData.cloth || []).push(cl); }); }
  const heads = []; const hr = rng(55), kinds = ['rolande', 'kenza', 'samir', 'jessica', 'meuf2'];
  for (let fy = 0; fy < 5; fy++) for (let fx = -3; fx <= 3; fx++) { if (fy === 0 && Math.abs(fx) <= 1) continue; if (hr() < 0.45) continue;
    const ch = makeChar(kinds[Math.floor(hr() * 5)]); const hd = ch.userData.head; hd.parent.remove(hd);
    const hg = new THREE.Group(); hg.add(hd); hd.position.set(0, 0, 0); hg.scale.setScalar(1.35); hg.position.set(fx * 3.4 + (hr() - 0.5) * 0.4, 1.95 + fy * 3.9, -5.1); hg.userData.ph = hr() * 6; g.add(hg); heads.push(hg);
    const top = ['#e6a2b6', '#5b6b3a', '#1c1c1e', '#ff4fa3', '#e85d2a'][Math.floor(hr() * 5)];
    const sh = box(1.25, 0.6, 0.55, mat(top, { roughness: 0.7 }), 0.22); sh.position.set(hg.position.x, hg.position.y - 0.55, -5.05); g.add(sh); }
  const s2 = new THREE.DirectionalLight('#fff1dc', 1.2); s2.position.set(4, 10, 8); g.add(s2);
  g.userData.peds = peds; g.userData.heads = heads; g.add(hero); g.userData.hero = hero; }
function animCite(g, t) {
  (g.userData.peds || []).forEach((c) => { const u = c.userData; c.position.x = u.x0 + u.sp * t; c.position.y = u.sp ? Math.abs(Math.sin(t * 8 + u.seed)) * 0.08 : 0; pose(c, t, { seed: u.seed, talk: !u.sp && Math.sin(t * 2 + u.seed) > 0 });
    if (u.sp && u.legPiv) { const sw = Math.sin(t * 8 + u.seed) * 0.5; u.legPiv[0].rotation.x = sw; u.legPiv[1].rotation.x = -sw; u.arms[0].sh.rotation.x = -sw * 0.8; u.arms[1].sh.rotation.x = sw * 0.8; } });
  (g.userData.heads || []).forEach((h) => { const u = h.userData; h.rotation.y = Math.sin(t * 1.2 + u.ph) * 0.5 - h.position.x * 0.04; h.rotation.z = Math.sin(t * 0.8 + u.ph) * 0.08; });
  (g.userData.cloth || []).forEach((cl) => { cl.rotation.x = Math.sin(t * 3 + cl.userData.cloth) * 0.25; });
}

// ---------- sous-titres (identiques à la vidéo postée) ----------
const words = []; for (const s of TL.shots) for (const w of s.words) words.push({ ...w, sid: s.id });
function bold(txt_, x, y, size, maxW = 980, kind = 'white') {
  ui.font = `${size}px A`; const w = ui.measureText(txt_).width; if (w > maxW) { size *= maxW / w; ui.font = `${size}px A`; }
  ui.textAlign = 'center'; ui.textBaseline = 'middle'; ui.lineJoin = 'round'; ui.miterLimit = 2;
  ui.save(); ui.shadowColor = 'rgba(0,0,0,0.85)'; ui.shadowBlur = size * 0.12; ui.shadowOffsetY = size * 0.06;
  ui.lineWidth = size * 0.2; ui.strokeStyle = '#000'; ui.strokeText(txt_, x, y); ui.restore();
  ui.lineWidth = size * 0.2; ui.strokeStyle = '#000'; ui.strokeText(txt_, x, y);
  if (kind === 'pink') { const gr = ui.createLinearGradient(0, y - size * 0.45, 0, y + size * 0.45); gr.addColorStop(0, '#ffb8e0'); gr.addColorStop(1, '#ff2f92'); ui.fillStyle = gr; }
  else if (kind && kind[0] === '#') ui.fillStyle = kind; else ui.fillStyle = '#fff';
  ui.fillText(txt_, x, y);
}
let GROUPS = null;
function subGroups() { const g = []; let cur = [];
  for (const w of words) { const prev = cur[cur.length - 1];
    if (cur.length && (cur.length >= 2 || w.sid !== prev.sid || w.s - prev.e > 0.28 || /[.,!?…]$/.test(prev.w))) { g.push(cur); cur = []; }
    cur.push(w); }
  if (cur.length) g.push(cur);
  return g.map((ws, i) => ({ ws, i, s: ws[0].s, e: ws[ws.length - 1].e })); }
function drawSubs(t, s) {
  if (s.nosubs) return;
  if (!GROUPS) GROUPS = subGroups();
  let gi = -1; for (const g of GROUPS) { if (t >= g.s - 0.05) gi = g.i; else break; }
  if (gi < 0) return; const g = GROUPS[gi], nx = GROUPS[gi + 1];
  if (t > g.e + 0.4 && !(nx && t >= nx.s - 0.05)) return;
  { const N = (x) => x.toUpperCase().normalize('NFD').replace(/[^A-Z0-9]/g, ''); const gw = N(g.ws.map((w) => w.w).join(''));   // pas de doublon sous-titre / stamp
    if (gw.length > 2) for (const it of (s.ui || [])) if (it.type === 'stamp' && t >= wt(s, it.at) - 0.05 && !(it.until && t > wt(s, it.until)) && N(it.text).includes(gw)) return; }
  const size = 138, gap = 46, maxW = 800, lh = size * 1.1;
  ui.font = `${size}px A`;
  const items = g.ws.map(w => ({ w, txt: w.w.toUpperCase(), wd: ui.measureText(w.w.toUpperCase()).width }));
  const tot = items.reduce((a, b) => a + b.wd, 0) + gap * (items.length - 1);
  const stack = tot > maxW && items.length > 1;
  const rows = stack ? items.map((it) => [it]) : [items];
  const widest = Math.max(...rows.map((r) => r.reduce((a, b) => a + b.wd, 0) + gap * (r.length - 1)));
  const sc = Math.min(1, maxW / widest);
  const kin = back((t - g.s + 0.05) / 0.14), tilt = (g.i % 2 ? -1 : 1) * 0.02 * (1 - 0.5 * kin);
  const baseY = (s.subY || 1400) - (rows.length - 1) * lh * sc;
  ui.save(); ui.translate(W / 2 - 20, baseY + (1 - kin) * 30); ui.rotate(tilt); ui.scale(sc * (0.6 + 0.4 * kin), sc * (0.6 + 0.4 * kin));
  let act = items[0]; for (const it of items) if (t >= it.w.s - 0.04) act = it;
  rows.forEach((row, ri) => {
    const rw = row.reduce((a, b) => a + b.wd, 0) + gap * (row.length - 1); let x = -rw / 2;
    for (const it of row) { const on = it === act, said = t >= it.w.s - 0.04;
      const kp = on ? back((t - it.w.s + 0.04) / 0.1) : 0, z = on ? 1 + 0.1 * kp : 1;
      ui.save(); ui.translate(x + it.wd / 2, ri * lh + (on ? -6 * kp : 0)); ui.scale(z, z); ui.globalAlpha = said ? 1 : 0.85;
      const hc = EP.hiColor ? EP.hiColor(it.txt) : null;
      bold(it.txt, 0, 0, size, 2000, on ? (hc || 'pink') : 'white'); ui.restore(); x += it.wd + gap; } });
  ui.restore();
}
// ---------- éléments d'UI génériques (pilotés par episode.json) ----------
function rr(x, y, w, h, r, fill, stroke, lw = 6) { ui.beginPath(); ui.roundRect(x, y, w, h, r); if (fill) { ui.fillStyle = fill; ui.fill(); } if (stroke) { ui.strokeStyle = stroke; ui.lineWidth = lw; ui.stroke(); } }
function txt(s, x, y, size, color, weight = 800, align = 'left') { ui.font = `${weight} ${size}px M`; ui.fillStyle = color; ui.textAlign = align; ui.textBaseline = 'middle'; ui.fillText(s, x, y); }
function wt(shot, prefix) { if (typeof prefix === 'number') return shot.start + prefix; const w = shot.words.find(w => w.w.toLowerCase().replace(/[^\p{L}\d']/gu, '').startsWith(prefix.toLowerCase())); return w ? w.s : shot.start; }
function headScreen(name, dy = 1.2) { const o = C[name]; if (!o) return null; const hp = new THREE.Vector3(); o.userData.head.getWorldPosition(hp); hp.y += dy * o.scale.y; hp.project(camera); return [(hp.x * 0.5 + 0.5) * W, (-hp.y * 0.5 + 0.5) * H]; }
function crownIcon(x, y, k, sc = 1) { ui.save(); ui.translate(x, y); ui.scale(sc * k, sc * k); ui.shadowColor = 'rgba(255,190,60,0.9)'; ui.shadowBlur = 30;
  const gr = ui.createLinearGradient(0, -70, 0, 40); gr.addColorStop(0, '#fff2a8'); gr.addColorStop(1, '#e0a41c'); ui.fillStyle = gr; ui.strokeStyle = '#6a4400'; ui.lineWidth = 7;
  ui.beginPath(); ui.moveTo(-90, 40); ui.lineTo(-100, -40); ui.lineTo(-50, 0); ui.lineTo(0, -70); ui.lineTo(50, 0); ui.lineTo(100, -40); ui.lineTo(90, 40); ui.closePath(); ui.fill(); ui.stroke(); ui.shadowBlur = 0;
  for (const [cx, cy, c] of [[-100, -40, '#ff3d6a'], [0, -70, '#7ad7ff'], [100, -40, '#ff3d6a'], [0, 18, '#7ad7ff']]) { ui.fillStyle = c; ui.beginPath(); ui.arc(cx, cy, 13, 0, 7); ui.fill(); ui.strokeStyle = '#fff'; ui.lineWidth = 3; ui.stroke(); }
  ui.restore(); }
// ---- kit UI premium : verre fumé, bords dégradés, reflets qui passent, typo espacée ----
function glass(x, y, w, h, r, o = {}) { ui.save(); ui.shadowColor = 'rgba(0,0,0,0.45)'; ui.shadowBlur = 50; ui.shadowOffsetY = 18;
  rr(x, y, w, h, r, o.fill || 'rgba(16,14,22,0.72)'); ui.restore();
  const hl = ui.createLinearGradient(0, y, 0, y + h); hl.addColorStop(0, 'rgba(255,255,255,0.16)'); hl.addColorStop(0.35, 'rgba(255,255,255,0.03)'); hl.addColorStop(1, 'rgba(255,255,255,0)'); rr(x, y, w, h, r, hl);
  const bd = ui.createLinearGradient(x, y, x + w, y + h); for (const [o_, c] of (o.border || [[0, 'rgba(255,255,255,0.55)'], [0.5, 'rgba(255,255,255,0.08)'], [1, 'rgba(255,255,255,0.35)']])) bd.addColorStop(o_, c);
  ui.beginPath(); ui.roundRect(x + 1, y + 1, w - 2, h - 2, r); ui.strokeStyle = bd; ui.lineWidth = o.lw || 2.5; ui.stroke(); }
function sheen(x, y, w, h, r, ph) { if (ph < 0 || ph > 1) return; ui.save(); ui.beginPath(); ui.roundRect(x, y, w, h, r); ui.clip();
  const cx = x - w * 0.3 + ph * w * 1.6, g = ui.createLinearGradient(cx - 120, y, cx + 120, y + h); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ui.fillStyle = g; ui.fillRect(x, y, w, h); ui.restore(); }
function lighten(hex, f) { const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * f)); return `rgb(${c})`; }
function spaced(s, x, y, size, color, sp = 6, weight = 800, align = 'center') { ui.save(); ui.letterSpacing = sp + 'px'; txt(s, x, y, size, color, weight, align); ui.restore(); }
function goldText(s, x, y, size, col, font = 'A') { ui.font = `${size}px ${font}`; ui.textAlign = 'center'; ui.textBaseline = 'middle';
  const g = ui.createLinearGradient(0, y - size * 0.5, 0, y + size * 0.5); g.addColorStop(0, '#ffffff'); g.addColorStop(0.45, lighten(col, 0.45)); g.addColorStop(1, col);
  ui.save(); ui.shadowColor = col; ui.shadowBlur = size * 0.35; ui.fillStyle = g; ui.fillText(s, x, y); ui.restore(); ui.fillStyle = g; ui.fillText(s, x, y); }
function stamp(it, k, t) { ui.font = '100px A'; ui.letterSpacing = '4px'; const sz = Math.min(it.size || 110, 100 * (W - 170) / ui.measureText(it.text).width);  /* jamais plus large que l'écran */ const col = it.color || '#ff2d55', e = t - (it._t0 || 0);
  const z = 1 + 0.35 * (1 - ease(clamp(e / 0.28))), al = clamp(e / 0.12);
  ui.save(); ui.globalAlpha = al; ui.translate(it.x || W / 2, it._y || it.y || 420); ui.rotate((it.rot ?? -0.06) * 0.6); ui.scale(z, z);
  ui.font = `${sz}px A`; ui.letterSpacing = '4px'; const w = ui.measureText(it.text).width + 110, h = sz * 1.32;
  glass(-w / 2, -h / 2, w, h, h / 2, { border: [[0, lighten(col, 0.6)], [0.5, col], [1, lighten(col, 0.3)]], lw: 4, fill: 'rgba(12,8,14,0.62)' });
  goldText(it.text, 0, 4, sz, col); ui.letterSpacing = '0px'; sheen(-w / 2, -h / 2, w, h, h / 2, (e - 0.2) / 0.55); ui.restore(); }
function avatar(x, y, r, col, letter) { const g = ui.createLinearGradient(x - r, y + r, x + r, y - r); g.addColorStop(0, '#feda75'); g.addColorStop(0.35, '#fa7e1e'); g.addColorStop(0.65, '#d62976'); g.addColorStop(1, '#962fbf');
  ui.beginPath(); ui.arc(x, y, r + 7, 0, 7); ui.fillStyle = g; ui.fill(); ui.beginPath(); ui.arc(x, y, r + 2, 0, 7); ui.fillStyle = '#111'; ui.fill();
  const g2 = ui.createLinearGradient(0, y - r, 0, y + r); g2.addColorStop(0, lighten(col, 0.35)); g2.addColorStop(1, col); ui.beginPath(); ui.arc(x, y, r - 2, 0, 7); ui.fillStyle = g2; ui.fill(); txt(letter, x, y + 2, r * 0.95, '#fff', 900, 'center'); }
function smsPanel(s, t, items) {
  const shown = items.filter((it) => t >= wt(s, it.at) - 0.05); if (!shown.length) return;
  const k0 = ease((t - wt(s, items[0].at) + 0.05) / 0.35);
  ui.save(); ui.globalAlpha = k0; ui.translate(0, (1 - k0) * -160);
  glass(60, 160, 960, 150, 44); avatar(150, 235, 46, items[0].avatar || '#2a2a2a', (items[0].fromName || '?')[0]);
  txt(items[0].fromName || '', 222, 214, 46, '#fff', 800); ui.beginPath(); ui.arc(232, 262, 9, 0, 7); ui.fillStyle = '#30d158'; ui.fill(); txt(items[0].status || 'en ligne', 252, 263, 28, 'rgba(255,255,255,0.7)', 600);
  ui.save(); ui.strokeStyle = '#fff'; ui.fillStyle = '#fff'; ui.lineWidth = 5; ui.lineCap = 'round'; ui.lineJoin = 'round';
  ui.beginPath(); ui.roundRect(830, 214, 56, 42, 10); ui.stroke(); ui.beginPath(); ui.moveTo(890, 235); ui.lineTo(912, 220); ui.lineTo(912, 250); ui.closePath(); ui.fill();
  ui.translate(960, 235); ui.beginPath(); ui.moveTo(-16, -22); ui.quadraticCurveTo(-26, -6, -10, 12); ui.quadraticCurveTo(6, 26, 22, 18); ui.lineWidth = 9; ui.stroke(); ui.restore();
  let y = 350;
  shown.forEach((it) => { const e = t - wt(s, it.at) + 0.05, typing = !it.me && e < 0.32, k = ease((e - (it.me ? 0 : 0.32)) / 0.25);
    ui.font = '700 48px M'; let fs = 48; const tw0 = ui.measureText(it.text).width; if (tw0 > 860) fs = 48 * 860 / tw0; const tw = Math.min(860, tw0); const bw = typing ? 170 : tw + 76, bh = 100, x = it.me ? 1020 - bw : 60;
    ui.save(); ui.translate(x + (it.me ? bw : 0), y + bh); const sc = typing ? ease(e / 0.15) : 0.85 + 0.15 * k; ui.scale(sc, sc); ui.translate(-(it.me ? bw : 0), -bh); ui.globalAlpha = typing ? 1 : clamp(k * 1.5);
    let fill = 'rgba(44,44,48,0.94)'; if (it.me) { fill = ui.createLinearGradient(0, 0, bw, bh); fill.addColorStop(0, '#3a8dff'); fill.addColorStop(1, '#6a4dff'); }
    ui.save(); ui.shadowColor = 'rgba(0,0,0,0.35)'; ui.shadowBlur = 24; ui.shadowOffsetY = 8; rr(0, 0, bw, bh, 50, fill); ui.restore();
    ui.beginPath(); if (it.me) { ui.moveTo(bw - 30, bh - 2); ui.quadraticCurveTo(bw + 4, bh + 6, bw + 14, bh - 2); ui.quadraticCurveTo(bw - 2, bh - 12, bw - 4, bh - 36); } else { ui.moveTo(30, bh - 2); ui.quadraticCurveTo(-4, bh + 6, -14, bh - 2); ui.quadraticCurveTo(2, bh - 12, 4, bh - 36); } ui.fillStyle = it.me ? '#6a4dff' : 'rgba(44,44,48,0.94)'; ui.fill();
    if (typing) for (let d = 0; d < 3; d++) { const b = 0.5 + 0.5 * Math.sin(t * 14 - d * 0.9); ui.beginPath(); ui.arc(50 + d * 36, bh / 2 - b * 6, 11, 0, 7); ui.fillStyle = `rgba(255,255,255,${0.35 + 0.5 * b})`; ui.fill(); }
    else txt(it.text, 38, bh / 2 + 2, fs, '#fff', 700);
    ui.restore(); if (it.me && k > 0.9) txt('Lu ' + (it.time || '00:01'), 1020, y + bh + 26, 26, 'rgba(255,255,255,0.75)', 600, 'right');
    y += bh + 46; });
  ui.restore(); }
function poll(it, k, t, s) { const e = t - wt(s, it.at), a0 = ease(e / 0.3); ui.save(); ui.globalAlpha = a0; ui.translate(W / 2, (it.y || 470) + (1 - a0) * 40); ui.scale(0.94 + 0.06 * a0, 0.94 + 0.06 * a0);
  glass(-480, -250, 960, 500, 48);
  spaced('SONDAGE', 0, -195, 30, '#ff5fb7', 10, 800); goldText(it.q || 'TU VOTES QUOI ?', 0, -128, 66, '#ffffff');
  const p = ease((e - 0.35) / 1.3), pa = Math.round((it.pa || 50) * p), pb = Math.round((100 - (it.pa || 50)) * p), win = (it.pa || 50) >= 50 ? 0 : 1;
  [[it.a, pa, ['#ff7ab8', '#ff2d55'], -20], [it.b, pb, ['#7ad7ff', '#4f5bff'], 105]].forEach(([lab, pc, cs, y], i) => {
    rr(-430, y - 48, 860, 96, 48, 'rgba(255,255,255,0.09)'); const fw = Math.max(96, 860 * pc / 100), g = ui.createLinearGradient(-430, 0, -430 + fw, 0); g.addColorStop(0, cs[0]); g.addColorStop(1, cs[1]);
    ui.save(); ui.shadowColor = cs[1]; ui.shadowBlur = 26; rr(-430, y - 48, fw, 96, 48, g); ui.restore(); sheen(-430, y - 48, fw, 96, 48, ((t * 0.6) % 1.6));
    txt(lab, -395, y + 2, 40, '#fff', 800); txt(pc + '%', 400, y + 2, 46, '#fff', 900, 'right');
    if (i === win && p > 0.98) { ui.beginPath(); ui.arc(455, y - 40, 24, 0, 7); ui.fillStyle = '#30d158'; ui.fill(); ui.strokeStyle = '#fff'; ui.lineWidth = 6; ui.beginPath(); ui.moveTo(443, y - 40); ui.lineTo(452, y - 31); ui.lineTo(467, y - 50); ui.stroke(); } });
  txt(Math.round(12.4 * p * 10) / 10 + ' k votes  ·  vote en commentaire', 0, 205, 28, 'rgba(255,255,255,0.65)', 600, 'center');
  ui.restore(); }
function clockCard(it, t0, t) { const e = t - t0, a = ease(e / 0.3); ui.save(); ui.globalAlpha = a; ui.translate(W / 2, it.y || 360); ui.scale(0.9 + 0.1 * a, 0.9 + 0.1 * a);
  glass(-260, -120, 520, 240, 44); spaced(it.label || 'MINUIT', 0, -70, 28, 'rgba(255,255,255,0.7)', 10, 700);
  ui.letterSpacing = '6px'; goldText(it.text, 0, 25, 130, '#7ad7ff'); ui.letterSpacing = '0px'; if (Math.sin(t * 6) > 0) { ui.fillStyle = 'rgba(16,14,22,1)'; } ui.restore(); }
function subscribe(k, t, t0, y = 1020) { const e = t - t0, a = ease(e / 0.3), pulse = 1 + 0.03 * Math.sin(t * 8); ui.save(); ui.globalAlpha = a; ui.translate(W / 2, y); ui.scale(pulse * (0.9 + 0.1 * a), pulse * (0.9 + 0.1 * a));
  const g = ui.createLinearGradient(-330, 0, 330, 0); g.addColorStop(0, '#ff5fb7'); g.addColorStop(1, '#ff2d55');
  ui.save(); ui.shadowColor = '#ff2d55'; ui.shadowBlur = 50; rr(-330, -85, 660, 170, 85, g); ui.restore(); ui.beginPath(); ui.roundRect(-329, -84, 658, 168, 85); ui.strokeStyle = 'rgba(255,255,255,0.6)'; ui.lineWidth = 3; ui.stroke();
  ui.beginPath(); ui.arc(-230, 0, 52, 0, 7); ui.fillStyle = '#fff'; ui.fill(); ui.strokeStyle = '#ff2d55'; ui.lineWidth = 12; ui.beginPath(); ui.moveTo(-256, 0); ui.lineTo(-204, 0); ui.moveTo(-230, -26); ui.lineTo(-230, 26); ui.stroke();
  ui.letterSpacing = '3px'; ui.font = '78px A'; ui.textAlign = 'center'; ui.textBaseline = 'middle'; ui.fillStyle = '#fff'; ui.fillText('ABONNE-TOI', 40, 4); ui.letterSpacing = '0px';
  sheen(-330, -85, 660, 170, 85, (e % 1.4) / 1.0); ui.restore();
  const tap = (e * 1.2) % 1; ui.save(); ui.globalAlpha = (1 - tap) * a; ui.strokeStyle = '#fff'; ui.lineWidth = 6; ui.beginPath(); ui.arc(W / 2 + 230, y + 40, 30 + 70 * ease(tap), 0, 7); ui.stroke(); ui.restore(); }
function hookCard(it, t0, t) { const e = t - t0, a = ease(e / 0.25); const lines = it.lines || [it.text]; ui.font = '100px A'; ui.letterSpacing = '2px'; const sz = Math.min(it.size || 92, 100 * 900 / Math.max(...lines.map((l) => ui.measureText(l.replace(/\*/g, '')).width))), lh = sz * 1.08;
  ui.save(); ui.globalAlpha = a; ui.translate(W / 2, (it.y || 300) + (1 - a) * -60); const z = 1 + 0.25 * (1 - ease(clamp(e / 0.3))); ui.scale(z, z);
  ui.font = `${sz}px A`; ui.letterSpacing = '2px'; const w = Math.min(1000, Math.max(...lines.map((l) => ui.measureText(l.replace(/\*/g, '')).width)) + 90), h = lines.length * lh + 70;
  glass(-w / 2, -h / 2, w, h, 40, { fill: 'rgba(10,6,14,0.66)', border: [[0, '#ffd6ec'], [0.5, '#ff2f92'], [1, '#ffd23f']], lw: 4 });
  lines.forEach((l, i) => { const y = -h / 2 + 35 + lh * (i + 0.5); const parts = l.split('*'); let tw = 0; for (const p_ of parts) tw += ui.measureText(p_).width; let x = -tw / 2;
    parts.forEach((p_, j) => { const pw = ui.measureText(p_).width; if (j % 2) goldText(p_, x + pw / 2, y + 4, sz, it.hi || '#ff2f92'); else { ui.textAlign = 'center'; ui.textBaseline = 'middle'; ui.fillStyle = '#fff'; ui.fillText(p_, x + pw / 2, y + 4); } x += pw; }); });
  ui.letterSpacing = '0px'; sheen(-w / 2, -h / 2, w, h, 40, (e - 0.3) / 0.6); ui.restore(); }
function handset(x, y, sz, rot) { ui.save(); ui.translate(x, y); ui.rotate(rot); ui.strokeStyle = '#fff'; ui.lineWidth = sz * 0.22; ui.lineCap = 'round';
  ui.beginPath(); ui.arc(0, sz * 0.55, sz * 0.75, Math.PI * 1.18, Math.PI * 1.82); ui.stroke(); ui.fillStyle = '#fff';
  for (const s_ of [-1, 1]) { ui.beginPath(); ui.ellipse(s_ * sz * 0.62, sz * 0.02, sz * 0.2, sz * 0.13, s_ * 0.5, 0, 7); ui.fill(); } ui.restore(); }
function callCard(it, t0, t) { const e = t - t0, a = ease(e / 0.3); const w = 940, h = 300, y0 = it.y || 640; const ring = Math.sin(t * 22) * (it.ended ? 0 : 1) * (e % 1.2 < 0.6 ? 1 : 0);
  ui.save(); ui.globalAlpha = a; ui.translate(W / 2 + ring * 5, y0 + (1 - a) * -80);
  glass(-w / 2, -h / 2, w, h, 56, { fill: 'rgba(14,12,20,0.78)', border: [[0, '#b9ffcf'], [0.5, 'rgba(255,255,255,0.1)'], [1, '#ff6a8a']], lw: 3 });
  const ax = -w / 2 + 120; for (let k = 0; k < 2; k++) { const ph = ((e * 0.9 + k * 0.5) % 1); ui.beginPath(); ui.arc(ax, -18, 64 + ph * 46, 0, 7); ui.strokeStyle = `rgba(80,230,140,${0.55 * (1 - ph)})`; ui.lineWidth = 4; ui.stroke(); }
  avatar(ax, -18, 58, it.avatar || '#3a6ad8', (it.name || '?').charAt(0).toUpperCase());
  txt(it.name || '', -w / 2 + 230, -52, 64, '#fff', 900, 'left'); txt(it.status || 'appel entrant…', -w / 2 + 232, 8, 34, 'rgba(255,255,255,0.7)', 600, 'left');
  const by = 96; for (const [bx, col, rot] of [[-w / 2 + 300, '#ff3b4f', Math.PI * 0.75], [w / 2 - 170, '#2fd06a', 0]]) { const pul = col === '#2fd06a' ? 1 + 0.06 * Math.sin(t * 9) : 1;
    ui.save(); ui.translate(bx, by - 8); ui.scale(pul, pul); ui.shadowColor = col; ui.shadowBlur = 28; ui.beginPath(); ui.arc(0, 0, 44, 0, 7); ui.fillStyle = col; ui.fill(); ui.shadowBlur = 0; handset(0, 0, 30, rot); ui.restore(); }
  txt('Refuser', -w / 2 + 300, by + 58, 24, 'rgba(255,255,255,0.65)', 600, 'center'); txt('Accepter', w / 2 - 170, by + 58, 24, 'rgba(255,255,255,0.65)', 600, 'center');
  sheen(-w / 2, -h / 2, w, h, 56, (e - 0.3) / 0.6); ui.restore(); }
function potCard(it, t0, t) { const e = t - t0, a = ease(e / 0.3); const w = 900, h = 330, y0 = it.y || 1030; const amt = it.amount || 800, k = it.done ? 1 : ease(clamp((e - 0.2) / (it.count || 1.3)));
  ui.save(); ui.globalAlpha = a; ui.translate(W / 2, y0 + (1 - a) * 60);
  glass(-w / 2, -h / 2, w, h, 48, { fill: 'rgba(14,12,20,0.8)', border: [[0, '#fff2a8'], [0.5, 'rgba(255,255,255,0.1)'], [1, '#2fd06a']], lw: 3 });
  ui.beginPath(); ui.arc(-w / 2 + 80, -h / 2 + 72, 34, 0, 7); const gg = ui.createLinearGradient(0, -h / 2 + 38, 0, -h / 2 + 106); gg.addColorStop(0, '#fff2a8'); gg.addColorStop(1, '#e0a41c'); ui.fillStyle = gg; ui.fill(); txt('€', -w / 2 + 80, -h / 2 + 74, 40, '#5a3a00', 900, 'center');
  txt(it.title || 'Cagnotte', -w / 2 + 136, -h / 2 + 60, 36, '#fff', 800, 'left'); txt(it.sub || '', -w / 2 + 136, -h / 2 + 98, 26, 'rgba(255,255,255,0.6)', 600, 'left');
  const v = Math.round(amt * k); goldText(v.toLocaleString('fr-FR') + ',00 €', 0, 10, 104, '#ffd23f');
  const bx = -w / 2 + 50, bw = w - 100, by = 92; rr(bx, by, bw, 18, 9, 'rgba(255,255,255,0.12)'); const gr = ui.createLinearGradient(bx, 0, bx + bw, 0); gr.addColorStop(0, '#2fd06a'); gr.addColorStop(1, '#b9ffcf');
  ui.save(); ui.shadowColor = '#2fd06a'; ui.shadowBlur = 18; rr(bx, by, Math.max(18, bw * k), 18, 9, gr); ui.restore();
  txt(it.status || `${Math.round(32 * k)} participants`, bx, by + 50, 26, it.done ? '#7dffa8' : 'rgba(255,255,255,0.65)', 700, 'left');
  sheen(-w / 2, -h / 2, w, h, 48, (e - 0.3) / 0.6); ui.restore(); }
function lockCard(it, t0, t) { const e = t - t0, a = ease(e / 0.3); const y0 = it.y || 1000, w = 900;
  ui.save(); ui.globalAlpha = a; ui.translate(W / 2, y0 + (1 - a) * 50);
  ui.save(); ui.shadowColor = 'rgba(0,0,0,0.6)'; ui.shadowBlur = 30; txt(it.time || '23:47', 0, -250, 150, '#fff', 300, 'center'); txt(it.date || 'samedi 14 juin', 0, -160, 36, 'rgba(255,255,255,0.85)', 600, 'center'); ui.restore();
  const n = it.count || 30, shown = Math.min(n, Math.max(1, Math.round(n * ease(clamp((e - 0.15) / 1.0)))));
  for (let k = 2; k >= 0; k--) { const kk = ease(clamp((e - 0.1 - k * 0.12) / 0.3)); if (kk <= 0) continue; const ww = w - k * 50, yy = 20 + k * 26;
    ui.save(); ui.globalAlpha = a * kk * (1 - k * 0.28); glass(-ww / 2, yy - 75, ww, 150, 36, { fill: 'rgba(28,26,34,0.82)' });
    if (k === 0) { const ix = -ww / 2 + 70; const gg = ui.createLinearGradient(0, yy - 34, 0, yy + 34); gg.addColorStop(0, '#5ff07f'); gg.addColorStop(1, '#1fb84a'); rr(ix - 34, yy - 34, 68, 68, 18, gg);
      ui.beginPath(); ui.ellipse(ix, yy - 2, 22, 18, 0, 0, 7); ui.fillStyle = '#fff'; ui.fill(); ui.beginPath(); ui.moveTo(ix - 14, yy + 10); ui.lineTo(ix - 20, yy + 22); ui.lineTo(ix - 4, yy + 14); ui.fill();
      txt(it.name || 'mon cœur ❤️', ix + 60, yy - 26, 38, '#fff', 800, 'left'); txt(`${shown} nouveaux messages`, ix + 60, yy + 22, 32, 'rgba(255,255,255,0.75)', 600, 'left'); txt('maintenant', ww / 2 - 36, yy - 26, 26, 'rgba(255,255,255,0.5)', 600, 'right');
      ui.beginPath(); ui.arc(ww / 2 - 70, yy + 22, 26, 0, 7); ui.fillStyle = '#ff3b4f'; ui.fill(); txt(String(shown), ww / 2 - 70, yy + 24, 28, '#fff', 900, 'center'); }
    ui.restore(); }
  ui.restore(); }
function subW(sub) { ui.save(); ui.font = '600 26px M'; ui.letterSpacing = '0px'; const w = ui.measureText(sub).width + 90; ui.restore(); return Math.max(300, w); }
function nameTag(name, text, t0, t, sub) { const p = headScreen(name, 1.25); if (!p) return; const e = t - t0, a = ease(e / 0.3), bob = Math.sin(t * 3) * 6;
  ui.font = '800 44px M'; ui.letterSpacing = '4px'; const hw = (Math.max(ui.measureText(text).width + 110, sub ? subW(sub) : 0) * 1.25) / 2 + 30; ui.letterSpacing = '0px';
  ui.save(); ui.globalAlpha = a; ui.translate(Math.min(W - hw, Math.max(hw, p[0])), Math.max(190, p[1] - 60) + bob + (1 - a) * 30); ui.scale(1.25, 1.25);
  ui.font = '800 44px M'; ui.letterSpacing = '4px'; const w = Math.max(ui.measureText(text).width + 110, sub ? subW(sub) : 0), h = sub ? 118 : 96; ui.letterSpacing = '0px';
  glass(-w / 2, -h / 2, w, h, h / 2); ui.beginPath(); ui.arc(-w / 2 + 44, sub ? -12 : 0, 10, 0, 7); ui.fillStyle = '#ff5fb7'; ui.shadowColor = '#ff5fb7'; ui.shadowBlur = 16; ui.fill(); ui.shadowBlur = 0;
  spaced(text, 18, sub ? -12 : 2, 44, '#fff', 4, 800); if (sub) txt(sub, 18, 30, 26, '#ffb8e0', 600, 'center');
  ui.beginPath(); ui.moveTo(-15, h / 2 - 1); ui.lineTo(0, h / 2 + 18); ui.lineTo(15, h / 2 - 1); ui.fillStyle = 'rgba(16,14,22,0.72)'; ui.fill(); ui.restore(); }
function drawUI(t, s) {
  ui.clearRect(0, 0, W, H);
  if (t < 0.2 && !s.nofade) { ui.fillStyle = `rgba(0,0,0,${1 - t / 0.2})`; ui.fillRect(0, 0, W, H); }
  const items = s.ui || [];
  const sms = items.filter((i) => i.type === 'sms'); if (sms.length) smsPanel(s, t, sms);
  for (const it of items) { const t0 = wt(s, it.at) + (it.d || 0); if (t < t0 || (it.until && t > wt(s, it.until))) continue; const k = back((t - t0) / (it.dur || 0.22));
    if (it.type === 'stamp') { it._t0 = t0; const cc = s.cam2 && t >= wt(s, s.cam2.at) - 0.05 ? s.cam2 : s.cam;   // gros plan visage : le stamp passe sous les sous-titres
      it._y = (cc && cc.on && cc.a && cc.a[2] <= 4.8 && !it.keepY) ? 1600 : null; stamp(it, k, t); }
    else if (it.type === 'tag') { if (!sms.some((m) => t >= wt(s, m.at) - 0.05)) nameTag(it.who, it.text, t0, t, it.sub); }   // le nom est déjà dans la carte message
    else if (it.type === 'crown') { const p = it.who ? headScreen(it.who, 1.55) : [W / 2, it.y || 330]; if (p) crownIcon(p[0], Math.max(150, p[1] - 40) + Math.sin(t * 4) * 6, k, it.sc || 1); }
    else if (it.type === 'clock') clockCard(it, t0, t);
    else if (it.type === 'poll') poll(it, k, t, s);
    else if (it.type === 'hook') hookCard(it, t0, t);
    else if (it.type === 'call') callCard(it, t0, t);
    else if (it.type === 'pot') potCard(it, t0, t);
    else if (it.type === 'lock') lockCard(it, t0, t);
    else if (it.type === 'sub') { const cc = s.cam2 && t >= wt(s, s.cam2.at) - 0.05 ? s.cam2 : s.cam; subscribe(k, t, t0, cc && cc.on ? 1620 : 1020); }
    else if (it.type === 'emoji') { ui.save(); ui.translate(it.x || W / 2, it.y || 500); ui.scale(k, k); ui.font = `${it.size || 160}px sans-serif`; ui.textAlign = 'center'; ui.fillText(it.text, 0, 0); ui.restore(); }
    else if (it.type === 'flash') { const e = t - t0; if (e < 0.15) { ui.fillStyle = `rgba(255,255,255,${0.6 * (1 - e / 0.15)})`; ui.fillRect(0, 0, W, H); } }
    else if (it.type === 'rec') { ui.strokeStyle = '#fff'; ui.lineWidth = 10; const m = 120; for (const [x, y, dx, dy] of [[m, 250, 1, 1], [W - m, 250, -1, 1], [m, 1650, 1, -1], [W - m, 1650, -1, -1]]) { ui.beginPath(); ui.moveTo(x, y + dy * 90); ui.lineTo(x, y); ui.lineTo(x + dx * 90, y); ui.stroke(); } }
  }
  if (EP.ui) EP.ui(API, s, t);
  const vg = ui.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.35)'); ui.fillStyle = vg; ui.fillRect(0, 0, W, H);
  drawSubs(t, s);
  for (const it of items) if (it.type === 'hit') { const e = t - (wt(s, it.at) + 0.2); if (e > 0 && e < 0.12) { ui.fillStyle = `rgba(255,255,255,${0.5 * (1 - e / 0.12)})`; ui.fillRect(0, 0, W, H); } }
}
// ---------- caméra générique + modificateurs de la DA (zoom d'arrivée, micro-coupes, punch-in, secousses, plongeon ville) ----------
function applyCam(s, t, lt, base) {
  let { pos, tgt, fov = 38 } = base;
  if (s.city) { const k2 = ease(clamp((lt - 0.85) / 0.45)), kd = ease(clamp(lt / 0.9));
    const cp = new THREE.Vector3(7 - 5.5 * kd, 30 - 20 * kd, 46 - 26 * kd), ct = new THREE.Vector3(0, 12 - 4.5 * kd, -14 + 8 * kd);
    pos = cp.lerp(pos, k2); tgt = ct.lerp(tgt, k2); fov = 50 + (fov - 50) * k2; }
  const hits = (s.ui || []).filter((i) => i.type === 'hit').map((i) => wt(s, i.at));
  for (const b of hits) { const d = t - b; if (d > -0.05 && d < 1.0) { const z = back(d / 0.2) * (1 - ease((d - 0.6) / 0.4)); fov -= 5 * z; tgt = tgt.clone(); tgt.y += 0.3 * z; } }
  let shake = 0;
  for (const b of hits) { const d = t - (b + 0.25); if (d > 0 && d < 0.35) shake = Math.max(shake, (1 - d / 0.35) * 0.09); }
  if (s.city && lt > 1.3 && lt < 1.8) shake = Math.max(shake, (1 - (lt - 1.3) / 0.5) * 0.14);
  if (s.shake && lt < 0.5) shake = Math.max(shake, (1 - lt / 0.5) * 0.1);
  if (!s.city && lt < 0.18) fov += 9 * (1 - ease(lt / 0.18));
  // DYNAMIQUE v2 : punch sur chaque stamp, recadrage toutes les 1,25 s (4 cadrages), entrée en glissé (whip), caméra épaule
  const stamps = (s.ui || []).filter((i) => i.type === 'stamp').map((i) => wt(s, i.at));
  for (const b of stamps) { if (hits.some((h) => Math.abs(h - b) < 0.15)) continue; const d = t - b; if (d > -0.03 && d < 0.6) fov -= 3.5 * back(d / 0.14) * (1 - ease((d - 0.3) / 0.3)); }
  let roll = 0; const sd = s.id.charCodeAt(s.id.length - 1) % 2 ? 1 : -1;
  if (!s.city && !s.nocut) { const L = s.cutLen || 1.25, sg = Math.floor(lt / L) % 4; pos = pos.clone();
    if (sg === 1) { fov *= 0.8; tgt = tgt.clone(); tgt.y += 0.3; }
    else if (sg === 2) { pos.x += sd * 0.55; pos.y += 0.12; fov *= 0.9; roll = sd * 0.045; tgt = tgt.clone(); tgt.y += 0.3; }
    else if (sg === 3) { pos.x -= sd * 0.3; pos.y -= 0.3; fov *= 0.86; roll = -sd * 0.03; tgt = tgt.clone(); tgt.y += 0.22; } }
  if (!s.city && lt < 0.22) { const w = 1 - ease(lt / 0.22); pos = pos.clone(); pos.x += sd * 0.6 * w; roll += sd * 0.05 * w; }
  pos = pos.clone(); pos.x += Math.sin(t * 1.3) * 0.025 + Math.sin(t * 2.9) * 0.012; pos.y += Math.cos(t * 1.7) * 0.018;
  if (shake) { pos.x += Math.sin(t * 91) * shake; pos.y += Math.cos(t * 73) * shake; }
  camera.position.copy(pos); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(tgt); if (roll) camera.rotateZ(roll);
}
function shotAt(t) { for (const s of TL.shots) if (t < s.vend) return s; return TL.shots[TL.shots.length - 1]; }
function speaking(s, t) { return s.words.some(w => t >= w.s - 0.02 && t <= w.e + 0.02) && Math.sin(t * 26) > -0.35; }
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const API = { THREE, scene, camera, C, SETS, SETCFG, buildSet, mk, makeGirl, makeBoy, makeChar, pose, attachPhone, citeSet, animCite, salleFete, chambreReine, windowScene, bouquet, cameraProp, djBooth, toilettes, palier, memoryBox, salleManger, grandEcran, chatTex, facade, citeAround, sky, room, box, mat, satin, GOLD, DIAM, balloon, neonTex, canvasTex, rng, clamp, ease, back, wt, speaking, V3, ui, rr, txt, bold, crownIcon, headScreen, glass, goldText, spaced, avatar, sheen, W, H, TL, sun, hemi, rim, fill, bloom, GRADE };
await EP.build(API);
scene.traverse((o) => { if (o.isMesh && !o.material.transparent) { o.castShadow = true; o.receiveShadow = true; } });

window.setTime = (t) => {
  const s = shotAt(t), lt = t - s.start; s._set = s.set;
  if (EP.setFor) s._set = EP.setFor(API, s, t) || s.set;
  for (const k in SETS) SETS[k].visible = (k === s._set);
  const cfg = SETCFG[s._set] || {};
  const night = !!cfg.night;
  hemi.intensity = cfg.hemi ?? (night ? 0.35 : 1.0); sun.intensity = cfg.sun ?? (night ? 0.35 : 2.0); sun.color.set(cfg.sunCol || (night ? '#c49aff' : '#ffffff'));
  renderer.toneMappingExposure = cfg.exposure ?? (night ? 1.25 : 1.05);
  scene.fog = cfg.fog ? new THREE.Fog(cfg.fog[0], cfg.fog[1], cfg.fog[2]) : null;
  GRADE.uniforms.warm.value = cfg.warm || 0;
  if (s._set === 'cite') animCite(SETS.cite, t);
  EP.frame(API, s, t, lt);
  applyCam(s, t, lt, EP.cam(API, s, t, lt));
  bloom.strength = cfg.bloom ?? (night ? 0.85 : 0.45);
  composer.render();
  drawUI(t, s);
  return true;
};
window.lineup = (view, who) => {
  for (const k in SETS) SETS[k].visible = false;
  if (!SETS._lineup) buildSet('_lineup', (g) => { const names = Object.keys(EP.CAST || {});
    names.forEach((n, i) => { const c = EP.CAST[n]; const o = (c.kind === 'boy' ? makeBoy : makeGirl)(c.o); o.position.x = (i - (names.length - 1) / 2) * 2.4; o.rotation.y = c.ry || 0; g.add(o); C['_' + n] = o; });
    const fl = new THREE.Mesh(new THREE.CircleGeometry(14, 48), new THREE.MeshPhysicalMaterial({ color: '#d8d0cc', roughness: 0.3, clearcoat: 0.6 })); fl.rotation.x = -Math.PI / 2; g.add(fl);
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), mat('#3a2a34', { roughness: 1 })); bg.position.set(0, 8, -5); g.add(bg);
    const key = new THREE.SpotLight('#fff4ea', 300, 40, 0.6, 0.5); key.position.set(4, 9, 10); g.add(key);
    const rp = new THREE.PointLight('#ff6fb8', 40, 16); rp.position.set(-5, 5, -2); g.add(rp);
    g.traverse((m) => { if (m.isMesh && !m.material.transparent) { m.castShadow = true; m.receiveShadow = true; } }); });
  SETS._lineup.visible = true; scene.fog = null; hemi.intensity = 0.7; sun.intensity = 1.4; sun.color.set('#ffffff'); renderer.toneMappingExposure = 1.1; GRADE.uniforms.warm.value = 0;
  const names = Object.keys(EP.CAST || {}); names.forEach((n, i) => pose(C['_' + n], 1.3, { seed: i }));
  const wdt = names.length * 2.4;
  if (view === 'face') { const o = C['_' + names[who || 0]]; const hp = new THREE.Vector3(); o.userData.head.getWorldPosition(hp); camera.position.set(hp.x + 0.25, hp.y + 0.05, hp.z + 2.3); camera.fov = 38; camera.lookAt(hp.x, hp.y - 0.25, hp.z); }
  else if (view === 'back') { camera.position.set(0, 3.0, -wdt * 3.0); camera.fov = 38; camera.lookAt(0, 2.5, 0); }
  else { camera.position.set(0, 2.6, wdt * 3.0); camera.fov = 38; camera.lookAt(0, 2.45, 0); }
  camera.updateProjectionMatrix(); bloom.strength = 0.25; composer.render(); ui.clearRect(0, 0, W, H); return true; };
window.TOTAL = TL.total; window.READY = true;
