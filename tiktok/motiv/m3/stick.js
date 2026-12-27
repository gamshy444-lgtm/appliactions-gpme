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

// ---------- captions ----------
const norm = w => w.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9']/g, '');
let CH = [];
function chunks() { CH = []; let c = []; const L = WORDS; for (let i = 0; i < L.length; i++) { const w = L[i]; if (!/\w/.test(w.w)) continue; c.push(w); const nx = L[i + 1], end = /[.?!…]$/.test(w.w) || (nx && !/\w/.test(nx.w)); if ((end && (c.length >= 2 || w.w.length > 8)) || c.length >= 7 || (/,$/.test(w.w) && c.length >= 3)) { CH.push(c); c = []; } } if (c.length) CH.push(c); }
function caption(t, sc) {
  const c = [...CH].reverse().find(c => c[0].t - .05 <= t); if (!c || t > c[c.length - 1].t + 1.2 && CH.indexOf(c) === CH.length - 1) {} if (!c) return;
  const px = 96, font = F(900, px); ctx.font = font; const lines = [[]]; let lw = 0; const sp = px * .3, maxW = W - 170;
  for (const w of c) { const s = w.w.toUpperCase(), ww = ctx.measureText(s).width; if (lw + ww > maxW && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push({ s, ww, t: w.t, kw: (sc.kw || []).some(k => norm(w.w).startsWith(k)) }); lw += ww + sp; }
  const y0 = 400 - (lines.length - 1) * px * .6;
  lines.forEach((L, i) => { const tot = L.reduce((a, b) => a + b.ww, 0) + sp * (L.length - 1); let x = W / 2 - tot / 2; const y = y0 + i * px * 1.18;
    for (const w of L) { const k = eo(seg(t, w.t - .05, w.t + .12)); if (k > 0) { ctx.save(); ctx.translate(x + w.ww / 2, y + (1 - k) * 24); ctx.globalAlpha = k; if (w.kw) ntxt(w.s, 0, 0, font, sc.acc || YE, .7); else { ctx.shadowColor = 'rgba(0,0,0,.9)'; ctx.shadowBlur = 20; txt(w.s, 0, 0, font, WH); } ctx.restore(); } x += w.ww + sp; } });
}

// ---------- props ----------
function stairs(n, x0, y0, sw, sh, col, upto = 1) { GLOW = 1; for (let i = 0; i < n * upto; i++) ln([[x0 + i * sw, y0 - i * sh], [x0 + (i + 1) * sw, y0 - i * sh], [x0 + (i + 1) * sw, y0 - (i + 1) * sh]], col, 8); }
function chart(t, p, zoom, x0 = 150, y0 = 1560, w = 780, h = 760) { GLOW = 1; ln([[x0, y0 - h - 40], [x0, y0], [x0 + w, y0]], GR, 6); const up = [], dn = []; const D = Math.max(1, 365 * zoom), vm = Math.pow(1.01, D) * 1.08; for (let i = 0; i <= 120 * p; i++) { const d = i / 120 * D; up.push([x0 + i / 120 * w, y0 - h * Math.pow(1.01, d) / vm]); dn.push([x0 + i / 120 * w, y0 - h * Math.pow(.99, d) / vm]); } if (up.length > 1) { ln(dn, OR, 12); ln(up, YE, 12); ring(...up[up.length - 1], 10, YE, 8); ring(...dn[dn.length - 1], 10, OR, 8); } txt(Math.round(D) + (Math.round(D) > 1 ? ' JOURS' : ' JOUR'), x0 + w, y0 + 50, F(800, 34), '#A9ACB5', 'right'); }
function book(x, y, k) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ln([[-120, -70], [0, -40], [120, -70], [120, 80], [0, 110], [-120, 80], [-120, -70]], WH, 10); ln([[0, -40], [0, 110]], WH, 8); for (let i = 0; i < 3; i++) { ln([[-95, -30 + i * 35], [-25, -15 + i * 35]], YE, 6); } ctx.restore(); }
function nophone(x, y, k) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ln([[-60, -110], [60, -110], [60, 110], [-60, 110], [-60, -110]], WH, 10); ln([[-110, -130], [110, 130]], OR, 16); ctx.restore(); }

// ---------- scenes ----------
const at = (w, after = 0) => { const n = norm(w); const f = WORDS.find(x => x.t >= after - .01 && norm(x.w) === n); return f ? f.t : after; };
function build() {
  const A = (w, a) => Math.max(0, at(w, a) - .05); const OFF = at('Un', 3); const A2 = (w, a) => A(w, OFF + a / 1.1 - .15); window.OFF = OFF;
  S = [
    { a: 0, kw: ['zero', 'trois'], acc: OR, ev: [[.0, 'glitch'], [.02, 'hit'], [.95, 'glitch']], d(u, t) { world(t, OR, 1.4); const fl = Math.sin(t * 37) * Math.sin(t * 11) > .3 ? .35 : 1; const k = pop(u, 0, .18); ctx.save(); ctx.globalAlpha = fl; ctx.translate(540 + (Math.sin(t * 60) > .8 ? 18 : 0), 1000); ctx.scale(k * lerp(1, 1.12, seg(u, 0, 1.7)), k * lerp(1, 1.12, seg(u, 0, 1.7))); ntxt('0,03', 0, 0, FU(900, 300), OR, 1.3); ctx.restore(); ntag('−1 % / JOUR', 540, 1260, OR, pop(u, .5), 46); GLOW = .6; stick(540, 1700, .65, 'sitwait', OR, { t, face: 'sad', fc: BK }); } },
    { a: A('Tu', 1.4), kw: ['trente', 'fois', 'meilleur'], ev: [[.0, 'boom']], d(u, t) { world(t, YE, 1.8); const n = 1 + 36.8 * eo(seg(u, .05, .9)); const k = pop(u, 0, .2); ctx.save(); ctx.translate(540, 1000); ctx.scale(k * lerp(1, 1.1, seg(u, 0, 1.9)), k * lerp(1, 1.1, seg(u, 0, 1.9))); ntxt('×' + n.toFixed(1).replace('.', ','), 0, 0, FU(900, 260), YE, 1.6); ctx.restore(); ntag('+1 % / JOUR', 540, 1260, YE, pop(u, .4), 46); GLOW = 1; stick(540, 1700, .7, 'up', YE, { t, bob: 1 }); for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * Math.PI, r = 180 + 300 * eo(seg(u, 0, .8)); ctx.globalAlpha = 1 - seg(u, .3, 1.2); ln([[540 + Math.cos(a) * r * .7, 1000 + Math.sin(a) * r * .7], [540 + Math.cos(a) * r, 1000 + Math.sin(a) * r]], YE, 9); ctx.globalAlpha = 1; } } },
    { a: A('Un', 3), kw: ['cent', 'pourtant'], ev: [[.05, 'neon'], [2.2, 'neon']], d(u, t) { world(t, YE, seg(u, 0, 1)); const on = seg(u, 0, .45); const z = lerp(.9, 1.08, seg(u, 0, 3.1)); ctx.save(); ctx.translate(540, 1050); ctx.scale(z, z); sign('1%', 0, 0, 330, u > 2.2 ? YE : WH, u > 2.2 ? seg(u, 2.2, 2.5) : on); ctx.restore(); GLOW = .8; stick(540, 1640, .7, 'stand', GR, { t }); } },
    { a: A2('Si', 2.9), kw: ['ameliores', 'an'], ev: [[.1, 'riser2']], d(u, t) { world(t); const p = seg(u, 0, 5.2); const cx = lerp(0, -300, eo(p)); ctx.save(); ctx.translate(cx, lerp(0, 380, eo(p))); stairs(14, 120, 1640, 90, 62, YE, 1); const st = Math.floor(p * 9.99), sx = 120 + st * 90 + 45, sy = 1640 - st * 62; GLOW = 1; stick(sx, sy, .55, runPose(t, 8, .6), YE, { t }); ctx.restore(); const d = Math.max(1, Math.round(365 * eo(p))); ntag('JOUR ' + d, 540, 1780, WH, pop(u, .1), 44); ntag('+1 %', 830, 1120, YE, pop(u, .5), 52); } },
    { a: A2('Tu', 8.2), kw: ['trente', 'fois'], acc: YE, ev: [[.45, 'boom']], d(u, t) { world(t, YE, 1.6); const n = 1 + 36.8 * eo(seg(u, .2, 1)); const k = pop(u, .35, .25); ctx.save(); ctx.translate(540, 1050); ctx.scale(k, k); ntxt('×' + n.toFixed(1).replace('.', ','), 0, 0, FU(900, 230), YE, 1.5); ctx.restore(); txt('1,01 ^ 365 ≈ 37,8', 540, 1195, F(800, 46), '#A9ACB5'); GLOW = 1; stick(540, 1700, .72, 'up', YE, { t, bob: 1 }); for (let i = 0; i < 14; i++) { const a = i / 14 * 2 * Math.PI, r = 200 + 500 * eo(seg(u, .4, 1.2)); ctx.globalAlpha = 1 - seg(u, .6, 1.4); ln([[540 + Math.cos(a) * r * .7, 1050 + Math.sin(a) * r * .7], [540 + Math.cos(a) * r, 1050 + Math.sin(a) * r]], YE, 8); ctx.globalAlpha = 1; } } },
    { a: A2('Et', 10), kw: ['recules'], acc: OR, ev: [[.2, 'down']], d(u, t) { world(t, OR); const p = seg(u, 0, 3.2); ctx.save(); ctx.translate(lerp(0, 300, eo(p)), lerp(0, -380, eo(p))); ctx.save(); ctx.translate(W, 0); ctx.scale(-1, 1); stairs(14, 120, 1640, 90, 62, OR); ctx.restore(); const st = 9 - Math.floor(p * 9.99), sx = W - (120 + st * 90 + 45), sy = 1640 - st * 62; const fade = 1 - .7 * p; ctx.globalAlpha = Math.sin(t * 40) > .7 && p > .5 ? .25 : fade; GLOW = fade; stick(sx, sy, .55 * (1 - .4 * p), runPose(t, 5, .4), OR, { t, flip: 1 }); ctx.restore(); ctx.globalAlpha = 1; ntag('−1 %', 250, 1120, OR, pop(u, .4), 52); } },
    { a: A2('Zéro', 13.2), kw: ['trois'], acc: OR, ev: [[.3, 'glitch']], d(u, t) { world(t, OR, .5); const fl = Math.sin(t * 31) * Math.sin(t * 13) > .35 ? .3 : 1; ctx.save(); ctx.globalAlpha = fl; const k = pop(u, .2); ctx.translate(540, 1050); ctx.scale(k, k); ntxt('0,03', 0, 0, FU(900, 240), OR, 1.1); ctx.restore(); txt('0,99 ^ 365 ≈ 0,03', 540, 1240, F(800, 46), '#A9ACB5'); } },
    { a: A2('La', 15), kw: ['invisible'], d(u, t) { world(t, YE, .6); const z = u < 2.75 ? 1 / 365 : 30 / 365; chart(t, seg(u, .1, 1.2), z); ntag(u < 2.75 ? 'JOUR 1' : 'MOIS 1', 540, 1680, WH, pop(u, u < 2.75 ? .1 : 2.75), 44); ntxt('≈', 860, 1000, FU(900, 160), WH, .5); } },
    { a: A2('Puis', 19.2), kw: ['enorme'], ev: [[.0, 'riser'], [1.78, 'boom']], d(u, t) { world(t, YE, lerp(.6, 1.6, seg(u, 0, 1.8))); chart(t, 1, lerp(30 / 365, 1, Math.pow(seg(u, .2, 1.8), 2))); if (u > 1.78) { ntag('×37,8', 760, 560 + 220, YE, pop(u, 1.78), 56); ntag('×0,03', 760, 1480, OR, pop(u, 1.95), 44); } } },
    { a: A2('Une', 21.4), kw: ['page', 'pompes', 'ecran'], ev: [[.2, 'pop'], [1.05, 'pop'], [1.85, 'pop']], d(u, t) { world(t); GLOW = 1; const s = [[.2, 0], [1.05, 1], [1.85, 2]]; const i = u > 1.85 ? 2 : u > 1.05 ? 1 : 0; const k = pop(u, s[i][0]); if (i === 0) book(540, 1150, 1.5 * k); if (i === 1) { const pu = Math.abs(Math.sin(t * 6)); ctx.save(); ctx.translate(540, 1300); ctx.scale(k, k); ln([[-250, 0 - pu * 40], [140, -60 - pu * 70]], WH, 16); ln([[140, -60 - pu * 70], [160, 40]], WH, 16); ln([[-250, 0 - pu * 40], [-300, 40]], WH, 16); ring(210, -100 - pu * 80, 44, WH, 14); ctx.restore(); ntag('×10', 540, 1520, YE, k, 50); } if (i === 2) nophone(540, 1150, 1.5 * k); for (let j = 0; j < 3; j++) { ctx.globalAlpha = j <= i ? 1 : .25; ring(420 + j * 120, 1760, 16, j <= i ? YE : GR, 8); } ctx.globalAlpha = 1; } },
    { a: A2('Ça', 24.1), kw: ['tout'], ev: [[1.9, 'build']], d(u, t) { world(t, YE, .9); GLOW = 1; ln([[540, 700], [540, 1820]], GR, 4); txt('AUJOURD’HUI', 280, 760, F(900, 44), '#A9ACB5'); txt('DANS 1 AN', 800, 760, F(900, 44), YE); ln([[230, 1640], [330, 1640], [330, 1600], [230, 1600], [230, 1640]], YE, 8); const n = Math.floor(40 * eo(seg(u, 1.8, 2.9))); for (let i = 0; i < n; i++) { const c = i % 4, r = Math.floor(i / 4); ln([[640 + c * 80, 1640 - r * 50], [710 + c * 80, 1640 - r * 50], [710 + c * 80, 1600 - r * 50], [640 + c * 80, 1600 - r * 50], [640 + c * 80, 1640 - r * 50]], YE, 7); } } },
    { a: A2('Tu', 26.95), kw: ['cent'], ev: [[1.25, 'strike'], [2.1, 'neon']], d(u, t) { world(t, OR, .8); ntxt('RÉVOLUTION', 540, 980, FU(900, 96), u > 1.25 ? GR : WH, u > 1.25 ? .1 : .5); const x = seg(u, 1.25, 1.45); GLOW = 1; if (x > 0) ln([[110, 980], [lerp(110, 970, x), 980]], OR, 18); sign('1%', 540, 1360, 260, YE, seg(u, 2.1, 2.5)); } },
    { a: A2('Aujourd’hui.', 30.2) > 30.2 ? A2('Aujourd’hui.', 30.2) : A2("Aujourd'hui.", 30.2), kw: ['aujourd'], ev: [[.05, 'stamp']], d(u, t) { world(t, YE, 1.3); const k = pop(u, 0, .22); ctx.save(); ctx.translate(540, 1150); ctx.rotate(-.05); ctx.scale(lerp(1.6, 1, k), lerp(1.6, 1, k)); ctx.globalAlpha = k; ntxt('AUJOURD’HUI', 0, 0, FU(900, 120), YE, 1.3); ctx.restore(); } },
    { a: A2('Abonne-toi…', 30.9), kw: ['premier', 'maintenant'], ev: [[.7, 'click'], [2.3, 'neon']], d(u, t) { world(t, YE, 1); const k = pop(u); ctx.save(); ctx.translate(540, 820); ctx.scale(k, k); GLOW = 1; const on = u > .7; ln([[-280, -70], [280, -70], [280, 70], [-280, 70], [-280, -70]], on ? GR : YE, 8); ntxt(on ? 'ABONNÉ ✓' : 'S’ABONNER', 0, 4, F(900, 60), on ? WH : YE, .6); ctx.restore(); stairs(6, 330, 1660, 90, 62, YE, seg(u, 1, 2.2)); GLOW = 1; stick(lerp(250, 375, eo(seg(u, 1.6, 2.3))), lerp(1660, 1598, eo(seg(u, 1.9, 2.3))), .55, 'stand', YE, { t, bob: 1 }); sign('1%', 540, 1180, 170, YE, seg(u, 2.3, 2.7)); } },
  ];
  S.forEach((s, i) => { s.b = i + 1 < S.length ? S[i + 1].a : DUR; if (i >= 2) s.sp = 1.1; });
}
function render(t) {
  let i = S.length - 1; while (i > 0 && t < S[i].a) i--; const sc = S[i], u = (t - sc.a) * (sc.sp || 1);
  ctx.setTransform(1, 0, 0, 1, 0, 0); GLOW = 0;
  const z = lerp(1.06, 1, eo(seg(u, 0, .3))); let sh = 0; for (const e of sc.ev || []) if (['boom', 'stamp', 'glitch', 'hit'].includes(e[1])) { const q = seg(u, e[0], e[0] + .3); if (q > 0 && q < 1) sh += (1 - q) * 14; }
  ctx.translate(W / 2 + Math.sin(t * 90) * sh, H / 2 + Math.cos(t * 70) * sh); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
  ctx.fillStyle = BK; ctx.fillRect(-50, -50, W + 100, H + 100); sc.d(u, t); GLOW = 0; ctx.setTransform(1, 0, 0, 1, 0, 0); caption(t, sc);
  const fl = seg(u, 0, .12); if (i > 0 && fl < 1) { ctx.fillStyle = `rgba(245,255,0,${.10 * (1 - fl)})`; ctx.fillRect(0, 0, W, H); }
  grain(t); ctx.fillStyle = YE; ctx.shadowColor = YE; ctx.shadowBlur = 16; ctx.fillRect(0, 0, W * clamp(t / DUR), 6); ctx.shadowBlur = 0;
}
(async () => {
  WORDS = await (await fetch('words.json')).json(); DUR = (await (await fetch('meta.json')).json()).dur; await document.fonts.load(F(900, 40)); await document.fonts.load(FU(900, 40)); await document.fonts.ready;
  build(); chunks(); EV = [{ t: window.OFF, type: 'm_start' }]; S.forEach((s, i) => { if (i) EV.push({ t: s.a, type: 'cut' }); for (const e of s.ev || []) EV.push({ t: s.a + e[0] / (s.sp || 1), type: e[1] }); });
  window.EV = EV; window.DUR = DUR; window.render = render; render(0); window.READY = true;
})();
