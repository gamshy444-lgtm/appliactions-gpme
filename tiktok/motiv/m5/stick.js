// MOTIVATION — stickman motion design engine (2D vector, hard cuts, word-by-word captions).
const W = 1080, H = 1920; const cv = document.getElementById('c'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
const BK = '#090909', YE = '#F5FF00', OR = '#FF6A00', WH = '#FFFFFF', GR = '#303238';
let GLOW = 0; // neon mode: >0 draws a glow pass + a hot core
const RED = '#FF3B3B';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), seg = (t, a, b) => clamp((t - a) / (b - a)), lerp = (a, b, k) => a + (b - a) * k;
const eo = x => 1 - Math.pow(1 - clamp(x), 3), back = (x, s = 1.7) => { x = clamp(x); if (x <= 0) return 0; const c = s + 1; return 1 + c * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
const D = Math.PI / 180, F = (w, px) => `${w} ${px}px "M"`, FU = (w, px) => `${w} ${px}px "U"`;
let WORDS = [], DUR = 0, S = [], EV = [];

// ---------- primitives ----------
function txt(s, x, y, font, col, al = 'center') { ctx.font = font; ctx.fillStyle = col; ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
function rr(x, y, w, h, r, fill, stroke, lw = 10) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); } }
function circ(x, y, r, fill, stroke, lw = 10) { ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); } }
function path(pts) { ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p); }
function core(col) { return col === YE ? '#FDFFD0' : col === OR ? '#FFD2B0' : col === WH ? '#FFFFFF' : col; }
function ln(pts, col, lw = 12) { ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (GLOW) { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 40 * GLOW; path(pts); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); ctx.shadowBlur = 14 * GLOW; ctx.stroke(); ctx.restore(); path(pts); ctx.strokeStyle = core(col); ctx.lineWidth = lw * .38; ctx.stroke(); } else { path(pts); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke(); } }
function ring(x, y, r, col, lw = 14) { const p = []; for (let i = 0; i <= 40; i++) p.push([x + Math.cos(i / 40 * 2 * Math.PI) * r, y + Math.sin(i / 40 * 2 * Math.PI) * r]); ln(p, col, lw); }
function pop(u, d = 0, dur = .28) { return back(seg(u, d, d + dur), 2); }

// ---------- stickman ----------
const POSE = {
  stand: { la1: -14, la2: -8, ra1: 14, ra2: 8, ll1: -9, ll2: -4, rl1: 9, rl2: 4 },
  shrug: { la1: -65, la2: -130, ra1: 65, ra2: 130, ll1: -9, ll2: -4, rl1: 9, rl2: 4 },
  up: { la1: -155, la2: -170, ra1: 155, ra2: 170, ll1: -12, ll2: -6, rl1: 12, rl2: 6 },
  shock: { la1: -120, la2: -150, ra1: 120, ra2: 150, ll1: -14, ll2: -8, rl1: 14, rl2: 8 },
  point: { la1: -14, la2: -8, ra1: 95, ra2: 95, ll1: -9, ll2: -4, rl1: 9, rl2: 4 },
  phone: { la1: 25, la2: 150, ra1: 35, ra2: 155, ll1: -9, ll2: -4, rl1: 9, rl2: 4 },
  sit: { la1: 20, la2: 140, ra1: 30, ra2: 150, ll1: 82, ll2: 5, rl1: 95, rl2: 0 },
  sitwait: { la1: 10, la2: 60, ra1: 20, ra2: 70, ll1: 82, ll2: 5, rl1: 95, rl2: 0 },
  lift: { la1: -140, la2: -178, ra1: 140, ra2: 178, ll1: -16, ll2: -10, rl1: 16, rl2: 10 },
  five: { la1: -14, la2: -8, ra1: 150, ra2: 160, ll1: -9, ll2: -4, rl1: 9, rl2: 4 },
  wave: { la1: -14, la2: -8, ra1: 120, ra2: 170, ll1: -9, ll2: -4, rl1: 9, rl2: 4 },
};
function runPose(t, sp = 9, amp = 1) { const p = Math.sin(t * sp); return { la1: -p * 50 * amp, la2: -p * 50 * amp + 70, ra1: p * 50 * amp, ra2: p * 50 * amp + 70, ll1: p * 40 * amp, ll2: p * 40 * amp - (p > 0 ? 50 : 10) * amp, rl1: -p * 40 * amp, rl2: -p * 40 * amp - (p < 0 ? 50 : 10) * amp, lean: 12 * amp }; }
function stick(x, y, s, pose, col, o = {}) {
  const P = typeof pose === 'string' ? POSE[pose] : pose, r = a => (a || 0) * D, lean = r(P.lean || o.lean || 0);
  ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s); const bob = o.bob ? Math.sin(o.t * 6) * 4 : 0; ctx.translate(0, bob);
  const leg = 100, arm = 78, hip = [0, -2 * leg], neck = [Math.sin(lean) * 150, hip[1] - Math.cos(lean) * 150];
  const limb = (o_, a1, a2, L) => { const e = [o_[0] + Math.sin(r(a1)) * L, o_[1] + Math.cos(r(a1)) * L], h = [e[0] + Math.sin(r(a2)) * L, e[1] + Math.cos(r(a2)) * L]; ln([o_, e, h], col, 16); return h; };
  const hl = limb(hip, P.ll1, P.ll2, leg), hr = limb(hip, P.rl1, P.rl2, leg); ln([hip, neck], col, 16);
  const al = limb(neck, P.la1, P.la2, arm), ar = limb(neck, P.ra1, P.ra2, arm);
  const hd = [neck[0] + Math.sin(lean) * 58, neck[1] - Math.cos(lean) * 58]; if (GLOW) ring(hd[0], hd[1], 46, col, 16); else circ(hd[0], hd[1], 50, col);
  if (o.face) { const fc = o.fc || '#fff'; if (o.face === 'happy') { ctx.beginPath(); ctx.arc(hd[0] + 8, hd[1] + 6, 20, .15 * Math.PI, .85 * Math.PI); ctx.strokeStyle = fc; ctx.lineWidth = 7; ctx.stroke(); circ(hd[0] - 6, hd[1] - 12, 6, fc); circ(hd[0] + 22, hd[1] - 12, 6, fc); }
    if (o.face === 'shock') { circ(hd[0] + 8, hd[1] + 14, 11, fc); circ(hd[0] - 6, hd[1] - 12, 7, fc); circ(hd[0] + 22, hd[1] - 12, 7, fc); }
    if (o.face === 'sad') { ctx.beginPath(); ctx.arc(hd[0] + 8, hd[1] + 26, 16, 1.15 * Math.PI, 1.85 * Math.PI); ctx.strokeStyle = fc; ctx.lineWidth = 7; ctx.stroke(); circ(hd[0] - 6, hd[1] - 10, 6, fc); circ(hd[0] + 22, hd[1] - 10, 6, fc); }
    if (o.face === 'cool') { rr(hd[0] - 30, hd[1] - 22, 70, 22, 8, fc); } }
  ctx.restore(); const T = (p) => [x + (o.flip ? -p[0] : p[0]) * s, y + (p[1] + bob) * s]; return { hl: T(hl), hr: T(hr), al: T(al), ar: T(ar), head: T(hd) };
}
function tag(x, y, s, bg, fg, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.font = F(900, 38); const w = ctx.measureText(s).width + 40; rr(-w / 2, -32, w, 64, 32, bg); txt(s, 0, 2, F(900, 38), fg); ctx.restore(); }
function bubble(x, y, s, k, bg = '#fff', fg = '#0E0E10', px = 54, tail = -1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.font = F(900, px); const w = ctx.measureText(s).width + 70, h = px + 54; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 34); ctx.moveTo(tail * w * .15 - 22, h / 2 - 4); ctx.lineTo(tail * w * .28, h / 2 + 46); ctx.lineTo(tail * w * .15 + 22, h / 2 - 4); ctx.fillStyle = bg; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#0E0E10'; ctx.stroke(); txt(s, 0, 3, F(900, px), fg); ctx.restore(); }
function ground(y, col) { ln([[90, y], [W - 90, y]], col, 8); for (let x = 140; x < W - 90; x += 120) ln([[x, y], [x, y + 22]], col, 6); }
function phone(x, y, s, glow, col = '#0E0E10', scr = '#FFB800') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (glow) { const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 260); g.addColorStop(0, 'rgba(255,106,0,.45)'); g.addColorStop(1, 'rgba(255,106,0,0)'); ctx.fillStyle = g; ctx.fillRect(-260, -260, 520, 520); } rr(-60, -110, 120, 220, 22, col); rr(-48, -94, 96, 180, 10, scr); ctx.restore(); }
function clock(x, y, r, t, sp, col, hand) { circ(x, y, r, null, col, 14); for (let i = 0; i < 12; i++) { const a = i * 30 * D; ln([[x + Math.sin(a) * r * .8, y - Math.cos(a) * r * .8], [x + Math.sin(a) * r * .9, y - Math.cos(a) * r * .9]], col, 8); } const a1 = t * sp, a2 = t * sp / 12; ln([[x, y], [x + Math.sin(a1) * r * .75, y - Math.cos(a1) * r * .75]], hand, 12); ln([[x, y], [x + Math.sin(a2) * r * .5, y - Math.cos(a2) * r * .5]], col, 14); circ(x, y, 14, col); }
function stamp(s, x, y, k, bg, fg, rot = -.08, px = 110) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const sc = lerp(2.2, 1, k); ctx.scale(sc, sc); ctx.globalAlpha = clamp(k * 1.5); ctx.font = FU(900, px); const w = ctx.measureText(s).width + 80; rr(-w / 2, -px * .8, w, px * 1.6, 18, bg, fg, 10); txt(s, 0, 6, FU(900, px), fg); ctx.restore(); }


// ---------- neon text ----------
function ntxt(s, x, y, font, col, g = 1, al = 'center') { ctx.save(); ctx.font = font; ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.shadowColor = col; ctx.shadowBlur = 50 * g; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.shadowBlur = 18 * g; ctx.fillText(s, x, y); ctx.shadowBlur = 0; ctx.fillStyle = core(col); ctx.globalAlpha = .55; ctx.fillText(s, x, y); ctx.restore(); }
function sign(s, x, y, px, col, on) { // neon sign that flickers on
  const fl = on >= 1 ? 1 : (Math.sin(on * 70) > .2 ? on : .08); ctx.save(); ctx.globalAlpha = .12; txt(s, x, y, FU(900, px), col); ctx.restore(); if (fl > .1) { ctx.save(); ctx.globalAlpha = clamp(fl); ntxt(s, x, y, FU(900, px), col, 1.2); ctx.restore(); } }
function ntag(s, x, y, col, k = 1, px = 40) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.font = F(900, px); const w = ctx.measureText(s).width + 50; GLOW = 1; ln([[-w / 2, -px * .9], [w / 2, -px * .9], [w / 2, px * .9], [-w / 2, px * .9], [-w / 2, -px * .9]], col, 6); ntxt(s, 0, 3, F(900, px), col, .6); ctx.restore(); }
// world: deep black, haze, perspective grid, dust
function world(t, tint = YE, hz = 1) {
  ctx.fillStyle = BK; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(540, 1500, 50, 540, 1500, 1100); g.addColorStop(0, tint === OR ? 'rgba(255,106,0,.16)' : 'rgba(245,255,0,.10)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = hz; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
  ctx.save(); ctx.strokeStyle = GR; ctx.lineWidth = 3; const hy = 1420; for (let i = -12; i <= 12; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 18, hy); ctx.lineTo(540 + i * 260, H); ctx.stroke(); } for (let k = 0; k < 9; k++) { const z = ((k + (t * .6) % 1) / 9); const y = hy + Math.pow(z, 2.2) * (H - hy); ctx.globalAlpha = z; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); } ctx.restore();
  for (let i = 0; i < 40; i++) { const r = mulb(i), x = (r[0] * W + t * 12 * (r[2] - .5)) % W, y = (r[1] * H - t * 18 * r[2] + H) % H; ctx.globalAlpha = .15 + .25 * r[3]; circ(x, y, 1.5 + 2.5 * r[3], WH); } ctx.globalAlpha = 1;
}
function mulb(i) { let a = (i + 1) * 2654435761 >>> 0; const o = []; for (let k = 0; k < 4; k++) { a = (a ^ (a >>> 13)) * 1274126177 >>> 0; o.push((a % 10000) / 10000); } return o; }
let GRAIN = null; function grain(t) { if (!GRAIN) { GRAIN = document.createElement('canvas'); GRAIN.width = 512; GRAIN.height = 512; const g = GRAIN.getContext('2d'), d = g.createImageData(512, 512); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 22; } g.putImageData(d, 0, 0); } const o = Math.floor(t * 30) * 137 % 512; ctx.save(); ctx.globalCompositeOperation = 'overlay'; for (let x = -o; x < W; x += 512) for (let y = -((o * 3) % 512); y < H; y += 512) ctx.drawImage(GRAIN, x, y); ctx.restore(); const v = ctx.createRadialGradient(540, 960, 500, 540, 960, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.65)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H); }

// ---------- props ----------
function stairs(n, x0, y0, sw, sh, col, upto = 1) { GLOW = 1; for (let i = 0; i < n * upto; i++) ln([[x0 + i * sw, y0 - i * sh], [x0 + (i + 1) * sw, y0 - i * sh], [x0 + (i + 1) * sw, y0 - (i + 1) * sh]], col, 8); }
function chart(t, p, zoom, x0 = 150, y0 = 1560, w = 780, h = 760) { GLOW = 1; ln([[x0, y0 - h - 40], [x0, y0], [x0 + w, y0]], GR, 6); const up = [], dn = []; const D = Math.max(1, 365 * zoom), vm = Math.pow(1.01, D) * 1.08; for (let i = 0; i <= 120 * p; i++) { const d = i / 120 * D; up.push([x0 + i / 120 * w, y0 - h * Math.pow(1.01, d) / vm]); dn.push([x0 + i / 120 * w, y0 - h * Math.pow(.99, d) / vm]); } if (up.length > 1) { ln(dn, OR, 12); ln(up, YE, 12); ring(...up[up.length - 1], 10, YE, 8); ring(...dn[dn.length - 1], 10, OR, 8); } txt(Math.round(D) + (Math.round(D) > 1 ? ' JOURS' : ' JOUR'), x0 + w, y0 + 50, F(800, 34), '#A9ACB5', 'right'); }
function book(x, y, k) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ln([[-120, -70], [0, -40], [120, -70], [120, 80], [0, 110], [-120, 80], [-120, -70]], WH, 10); ln([[0, -40], [0, 110]], WH, 8); for (let i = 0; i < 3; i++) { ln([[-95, -30 + i * 35], [-25, -15 + i * 35]], YE, 6); } ctx.restore(); }
function nophone(x, y, k) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ln([[-60, -110], [60, -110], [60, 110], [-60, 110], [-60, -110]], WH, 10); ln([[-110, -130], [110, 130]], OR, 16); ctx.restore(); }



// ---------- best-of: split-screen story ----------
DUR = 16.8; const XL = 270, XR = 810;
const CARDS = [[1.4, 1], [2.6, 7], [3.8, 30], [5.0, 90], [6.2, 180], [7.4, 365]];
const CUTS = [1.4, 2.6, 3.8, 5.0, 6.2, 7.4, 9.4, 10.8, 12.6, 14.4];
const PLAN = [ // until, left, right, leftTag, rightTag, sub
  [1.4, 'phone', 'book', '', '', ''],
  [2.6, 'phone', 'book', 'SCROLL 3 H', '1 PAGE', '≈ AUCUNE DIFFÉRENCE'],
  [3.8, 'phone', 'pushup', '« DEMAIN… »', '10 POMPES', ''],
  [5.0, 'sleep', 'run', 'SCROLL 3 H', '1 KM', 'PERSONNE NE VOIT RIEN'],
  [6.2, 'phone', 'focus', '« LUNDI… »', '1 H SANS ÉCRAN', ''],
  [7.4, 'sleep', 'coin', 'SCROLL 3 H', '1 € DE CÔTÉ', ''],
  [99, 'down', 'up', '', '', ''] ];
function dayAt(t) { if (t < 1.4) return 0; let k = 0; for (let i = 0; i < CARDS.length; i++) if (t >= CARDS[i][0]) k = i; const from = k ? CARDS[k - 1][1] : 0; return Math.round(lerp(from, CARDS[k][1], eo(seg(t, CARDS[k][0], CARDS[k][0] + .45)))); }
const fmt = x => x >= 1 ? x.toFixed(1).replace('.', ',') : x.toFixed(2).replace('.', ',');
function platform(x, y, col, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; GLOW = 1; ln([[x - 170, y], [x + 170, y]], col, 10); ln([[x - 150, y + 6], [x - 150, 1920]], col, 4); ln([[x + 150, y + 6], [x + 150, 1920]], col, 4); ctx.restore(); }
function act(kind, x, y, col, t, side) {
  GLOW = 1; const s = .62;
  if (kind === 'phone') { const p = stick(x, y, s, 'sitwait', col, { t, face: 'sad', fc: BK }); ln([[p.ar[0] - 8, p.ar[1] - 40], [p.ar[0] + 22, p.ar[1] - 40], [p.ar[0] + 22, p.ar[1] + 10], [p.ar[0] - 8, p.ar[1] + 10], [p.ar[0] - 8, p.ar[1] - 40]], col, 6); }
  if (kind === 'book') { const p = stick(x, y, s, 'phone', col, { t, face: 'happy', fc: BK }); ln([[p.ar[0] - 40, p.ar[1] - 30], [p.ar[0], p.ar[1] - 15], [p.ar[0] + 40, p.ar[1] - 30], [p.ar[0] + 40, p.ar[1] + 20], [p.ar[0], p.ar[1] + 35], [p.ar[0] - 40, p.ar[1] + 20], [p.ar[0] - 40, p.ar[1] - 30]], col, 6); }
  if (kind === 'pushup') { const pu = Math.abs(Math.sin(t * 9)); ctx.save(); ctx.translate(x, y); ln([[-130, -10 - pu * 30], [80, -50 - pu * 50]], col, 12); ln([[80, -50 - pu * 50], [95, 0]], col, 12); ln([[-130, -10 - pu * 30], [-150, 0]], col, 12); ring(118, -78 - pu * 56, 28, col, 10); ctx.restore(); }
  if (kind === 'run') stick(x + Math.sin(t * 3) * 40, y, s, runPose(t, 13, .9), col, { t, flip: Math.cos(t * 3) < 0 });
  if (kind === 'sleep') { ctx.save(); ctx.translate(x, y); ln([[-130, -20], [90, -20]], col, 12); ring(120, -30, 28, col, 10); ctx.restore(); ntxt('Z', x + 90, y - 120 - (t * 70 % 60), FU(900, 50), col, .5); }
  if (kind === 'focus') { stick(x - 40, y, s, 'sit', col, { t, face: 'happy', fc: BK }); ctx.save(); ctx.translate(x + 110, y - 230); ctx.scale(.45, .45); ln([[-60, -110], [60, -110], [60, 110], [-60, 110], [-60, -110]], WH, 12); ln([[-110, -130], [110, 130]], OR, 18); ctx.restore(); }
  if (kind === 'coin') { const p = stick(x - 30, y, s, 'five', col, { t, face: 'happy', fc: BK }); const q = (t * 1.4) % 1; ring(p.ar[0], lerp(p.ar[1] - 20, p.ar[1] - 120, eo(q)), 26, col, 8); ntxt('€', p.ar[0], lerp(p.ar[1] - 20, p.ar[1] - 120, eo(q)) + 2, F(900, 30), col, .4); }
  if (kind === 'up') stick(x, y, s * 1.1, 'up', col, { t, bob: 1, face: 'happy', fc: BK });
  if (kind === 'down') stick(x, y, s * .8, 'sitwait', col, { t, face: 'sad', fc: BK });
}
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); GLOW = 0;
  let ci = -1; for (let i = 0; i < CUTS.length; i++) if (t >= CUTS[i]) ci = i; const u = ci < 0 ? t : t - CUTS[ci];
  let z = lerp(1.09, 1, eo(seg(u, 0, .22))); if (t < 1.4) z = lerp(1.1, 1, eo(seg(t, 0, .3))) + .04 * back(seg(t, .35, .6));
  let sh = 0; for (const b of [0, .35, 7.4, 12.6, 14.4]) { const q = seg(t, b, b + .35); if (q > 0 && q < 1) sh += (1 - q) * (b === 7.4 ? 26 : 14); }
  ctx.translate(W / 2 + Math.sin(t * 90) * sh, H / 2 + Math.cos(t * 70) * sh); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
  if (t < 9.4) splitScene(t, u); else if (t < 10.8) bigCard(t, u); else if (t < 14.4) quoteCard(t, u); else endScene(t, u);
  GLOW = 0; ctx.setTransform(1, 0, 0, 1, 0, 0);
  const fl = seg(u, 0, .1); if (ci >= 0 && fl < 1) { ctx.fillStyle = `rgba(255,255,255,${.14 * (1 - fl)})`; ctx.fillRect(0, 0, W, H); }
  grain(t); ctx.fillStyle = YE; ctx.shadowColor = YE; ctx.shadowBlur = 16; ctx.fillRect(0, 0, W * clamp(t / DUR), 6); ctx.shadowBlur = 0;
}
function splitScene(t, u) {
  const k = t < 1.4 ? eo(seg(t, .3, .7)) : 1; // the split
  world(t, YE, t > 7.4 ? 1.5 : .8);
  ctx.fillStyle = `rgba(255,106,0,${.06 * k})`; ctx.fillRect(0, 0, 540, H);
  GLOW = 1; if (k > 0) ln([[540, 1920 - 1360 * k], [540, 1920]], GR, 5);
  const d = dayAt(t), vR = Math.pow(1.01, d), vL = Math.pow(.99, d);
  const yR = 1600 - 340 * clamp(Math.log(vR) / Math.log(37.8)), yL = 1600 + 150 * clamp(d / 365);
  const pl = PLAN.find(p => t < p[0]);
  if (k < .02) { platform(540, 1600, WH); GLOW = 1; stick(540, 1600, .62, 'stand', WH, { t, bob: 1, face: 'happy', fc: BK }); }
  else { const xl = lerp(540, XL, k), xr = lerp(540, XR, k); platform(xl, yL, OR, k); platform(xr, yR, YE, k); if (t < 1.4) { GLOW = 1; stick(xl, yL, .62, 'stand', OR, { t, face: 'happy', fc: BK }); stick(xr, yR, .62, 'stand', YE, { t, face: 'happy', fc: BK }); } else { act(pl[1], XL, yL, OR, t, -1); act(pl[2], XR, yR, YE, t, 1); } }
  if (t < 1.4) { ntxt('TOI DANS', 540, 280, FU(900, 130), WH, .5); ntxt('1 AN 👀', 540, 450, FU(900, 170), YE, 1.3); }
  else ntxt('JOUR ' + d, 540, 360, FU(900, t >= 7.4 ? 150 : 120), t >= 7.4 ? YE : WH, t >= 7.4 ? 1.3 : .5);
  const kt = t < 1.4 ? pop(t, .6) : 1; ntag('−1 % / JOUR', XL, 650, OR, kt, 38); ntag('+1 % / JOUR', XR, 650, YE, kt, 38);
  if (t >= 1.4) { const big = t >= 7.4; const kk = big ? pop(u, .05, .25) : 1; ctx.save(); ctx.translate(XL, 770); ctx.scale(kk, kk); ntxt('×' + fmt(vL), 0, 0, FU(900, big ? 96 : 72), OR, big ? 1 : .5); ctx.restore(); ctx.save(); ctx.translate(XR, 770); ctx.scale(kk * (big ? 1.25 : 1), kk * (big ? 1.25 : 1)); ntxt('×' + fmt(vR), 0, 0, FU(900, big ? 96 : 72), YE, big ? 1.4 : .6); ctx.restore(); }
  if (t >= 1.4 && t < 7.4) { const kt2 = pop(u, .15); if (pl[3]) { if (pl[3][0] === '«') bubble(XL, 960, pl[3], kt2, WH, BK, 42, 1); else ntag(pl[3], XL, 960, '#A9ACB5', kt2, 40); } if (pl[4]) ntag(pl[4], XR, 960, YE, pop(u, .3), 40); if (pl[5]) txt(pl[5], 540, 520, F(900, 40), '#A9ACB5'); }
}
function bigCard(t, u) { world(t, YE, 1.3); ntxt('LA DIFFÉRENCE ?', 540, 560, FU(900, 96), WH, .5); sign('1%', 540, 1100, 360, YE, seg(u, .25, .55)); }
function quoteCard(t, u) { const second = t >= 12.6; world(t, YE, second ? 1.6 : .7);
  const L = second ? [['TOUT LE MONDE', WH], ['LE VERRA', WH], ['DANS 1 AN.', YE]] : [['PERSONNE', WH], ['NE VERRA TON 1 %', WH], ['AUJOURD’HUI.', '#A9ACB5']];
  L.forEach(([s, c], i) => { const k = eo(seg(u, .08 + i * .22, .3 + i * .22)); ctx.save(); ctx.globalAlpha = k; ctx.translate(540, 820 + i * 150 + (1 - k) * 30); ntxt(s, 0, 0, FU(900, i === 2 ? 108 : 86), c, c === YE ? 1.3 : .35); ctx.restore(); });
  if (second) { for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * Math.PI, r = 260 + 420 * eo(seg(u, 0, .8)); ctx.globalAlpha = .7 * (1 - seg(u, .3, 1.3)); GLOW = 1; ln([[540 + Math.cos(a) * r * .75, 1120 + Math.sin(a) * r * .75], [540 + Math.cos(a) * r, 1120 + Math.sin(a) * r]], YE, 8); ctx.globalAlpha = 1; } }
  else { GLOW = .6; stick(540, 1640, .55, 'phone', GR, { t }); } }
function endScene(t, u) { world(t, YE, 1.2); ntxt('TU CHOISIS', 540, 420, FU(900, 90), WH, .5); ntxt('QUEL CAMP ?', 540, 560, FU(900, 90), YE, .9); GLOW = 1; ln([[540, 700], [540, 1700]], GR, 5); const k = pop(u, .1); ctx.save(); ctx.translate(XL, 950); ctx.scale(k, k); ntxt('−1 %', 0, 0, FU(900, 130), OR, 1); ctx.restore(); ctx.save(); ctx.translate(XR, 950); ctx.scale(k, k); ntxt('+1 %', 0, 0, FU(900, 130), YE, 1.3); ctx.restore(); const m = eo(seg(u, .3, 2.2)), yL = 1600 + 110 * m, yR = 1600 - 260 * m; platform(XL, yL, OR); platform(XR, yR, YE); act(u > 1.3 ? 'down' : 'phone', XL, yL, OR, t, -1); act(u > 1.3 ? 'up' : 'pushup', XR, yR, YE, t, 1); const pz = 1 + .5 * Math.sin(t * 6) ** 2; ctx.globalAlpha = .25 * pz; ring(XR, yR - 200, 70 + 20 * pz, YE, 5); ctx.globalAlpha = 1; }
(async () => {
  await document.fonts.load(F(900, 40)); await document.fonts.load(FU(900, 40)); await document.fonts.ready;
  EV = [{ t: 0, type: 'hit' }, { t: .35, type: 'split' }, { t: .6, type: 'pop' }];
  CARDS.forEach(([a], i) => { if (i < CARDS.length - 1) EV.push({ t: a, type: 'cut' }, { t: a, type: 'roll' }); });
  EV.push({ t: 6.7, type: 'riser' }, { t: 7.4, type: 'boom' }, { t: 7.4, type: 'roll' }, { t: 9.4, type: 'cut' }, { t: 9.65, type: 'neon' }, { t: 10.8, type: 'cut' }, { t: 12.4, type: 'riser2' }, { t: 12.6, type: 'boom' }, { t: 14.4, type: 'hit' });
  window.EV = EV; window.DUR = DUR; window.render = render; render(0); window.READY = true;
})();
