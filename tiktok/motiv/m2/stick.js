// MOTIVATION — stickman motion design engine (2D vector, hard cuts, word-by-word captions).
const W = 1080, H = 1920; const cv = document.getElementById('c'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
const BG = { k: '#090909', g: '#303238', o: '#FF6A00' }, FG = { k: '#FFFFFF', g: '#FFFFFF', o: '#FFFFFF' }, AC = { k: '#F5FF00', g: '#F5FF00', o: '#090909' };
const YE = '#F5FF00', OR = '#FF6A00', GR = '#303238', BK = '#090909', WH = '#FFFFFF';
const RED = '#FF3B3B';
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), seg = (t, a, b) => clamp((t - a) / (b - a)), lerp = (a, b, k) => a + (b - a) * k;
const eo = x => 1 - Math.pow(1 - clamp(x), 3), back = (x, s = 1.7) => { x = clamp(x); if (x <= 0) return 0; const c = s + 1; return 1 + c * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
const D = Math.PI / 180, F = (w, px) => `${w} ${px}px "M"`, FU = (w, px) => `${w} ${px}px "U"`;
let WORDS = [], DUR = 0, S = [], EV = [];

// ---------- primitives ----------
function txt(s, x, y, font, col, al = 'center') { ctx.font = font; ctx.fillStyle = col; ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
function rr(x, y, w, h, r, fill, stroke, lw = 10) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); } }
function circ(x, y, r, fill, stroke, lw = 10) { ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); } }
function ln(pts, col, lw = 12) { ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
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
  const hd = [neck[0] + Math.sin(lean) * 58, neck[1] - Math.cos(lean) * 58]; circ(hd[0], hd[1], 50, col);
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

// ---------- captions (word by word, keywords in accent colour) ----------
const norm = w => w.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9']/g, '');
function caption(t, sc, th) {
  const ws = WORDS.filter(w => w.t >= sc.a - .05 && w.t < sc.b - .05 && /\w/.test(w.w)); if (!ws.length) return;
  const px = sc.px || 94, font = F(900, px); ctx.font = font; const lines = [[]]; let lw = 0; const sp = px * .32, maxW = W - 150;
  for (const w of ws) { const s = w.w.toUpperCase(), ww = ctx.measureText(s).width; if (lw + ww > maxW && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push({ s, ww, t: w.t, kw: (sc.kw || []).some(k => norm(w.w).startsWith(k)) }); lw += ww + sp; }
  const y0 = (sc.ty || 400) - (lines.length - 1) * px * .6;
  lines.forEach((L, i) => { const tot = L.reduce((a, b) => a + b.ww, 0) + sp * (L.length - 1); let x = W / 2 - tot / 2; const y = y0 + i * px * 1.2;
    for (const w of L) { const k = back(seg(t, w.t - .06, w.t + .14), 2.2); if (k > 0) { ctx.save(); ctx.translate(x + w.ww / 2, y); const s = w.kw ? lerp(1.5, 1, k) : lerp(.6, 1, k); ctx.scale(s, s); ctx.globalAlpha = clamp(k * 2); txt(w.s, 0, 0, font, w.kw ? AC[th] : FG[th]); ctx.restore(); } x += w.ww + sp; } });
}

// ---------- scenes ----------
const at = (w, after = 0) => { const n = norm(w); const f = WORDS.find(x => x.t >= after - .01 && norm(x.w) === n); return f ? f.t : after; };
const money = n => Math.round(n).toLocaleString('fr-FR').replace(/[  ]/g, ' ') + ' €';
function bill(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(-90, -48, 180, 96, 10, '#7FD67F', BK, 6); circ(0, 0, 28, null, BK, 6); txt('€', 0, 2, F(900, 40), BK); ctx.restore(); }
function boxx(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(-70, -60, 140, 120, 6, '#C89B6A', BK, 6); ln([[-70, -20], [70, -20]], BK, 5); ln([[0, -60], [0, -20]], BK, 5); ctx.restore(); }
function jar(x, y, s, fill) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const h = 300 * clamp(fill); if (h > 0) rr(-110, 150 - h, 220, h, 14, YE); rr(-120, -150, 240, 310, 30, null, WH, 12); rr(-80, -185, 160, 40, 10, WH); ctx.restore(); }
function shoe(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-90, 30); ctx.lineTo(-90, -40); ctx.lineTo(-30, -40); ctx.lineTo(10, -5); ctx.lineTo(90, 5); ctx.quadraticCurveTo(100, 30, 90, 30); ctx.closePath(); ctx.fillStyle = WH; ctx.fill(); rr(-95, 25, 195, 18, 8, OR); ctx.restore(); }
function burger(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 80, Math.PI, 0); ctx.fillStyle = '#E8A04A'; ctx.fill(); rr(-85, 2, 170, 16, 6, '#6BCB4B'); rr(-82, 18, 164, 22, 8, '#7A3E1D'); rr(-80, 40, 160, 26, 12, '#E8A04A'); ctx.restore(); }
function build() {
  const A = (w, a) => Math.max(0, at(w, a) - .06);
  S = [
    { a: 0, th: 'k', kw: ['toi', 'pote'], d(u, t) { ground(1600, GR); stick(330, 1600, 1.05, 'stand', WH, { t, bob: 1, face: 'happy', fc: BK }); stick(750, 1600, 1.05, 'wave', OR, { t, bob: 1, face: 'happy', fc: BK, flip: 1 }); tag(330, 1080, 'TOI', WH, BK, pop(u, .05)); tag(750, 1080, 'TON POTE', OR, WH, pop(u, .4)); } },
    { a: A('Même', .8), th: 'g', kw: ['salaire', 'mille', 'cinq', 'cents', 'euros'], ev: [[.8, 'count']], d(u, t) { for (const [x, d] of [[310, 0], [770, .2]]) { const k = pop(u, d); ctx.save(); ctx.translate(x, 1200); ctx.scale(k, k); rr(-190, -260, 380, 520, 20, WH); rr(-190, -260, 380, 90, 20, x < 500 ? WH : OR); ln([[-190, -170], [190, -170]], BK, 6); txt('FICHE DE PAIE', 0, -215, F(900, 34), BK); for (let i = 0; i < 3; i++) rr(-140, -120 + i * 50, 280 - i * 60, 20, 8, '#C9CBD1'); txt(money(1500 * eo(seg(u, .8, 1.6))), 0, 140, F(900, 68), BK); ctx.restore(); } txt('=', 540, 1200, F(900, 130 * pop(u, .5) + 1), YE); } },
    { a: A('Toi', 2.5), th: 'k', kw: ['paie', 'sneakers', 'resto', 'livraison'], ev: [[2.15, 'kaching'], [2.7, 'kaching'], [3.0, 'kaching']], d(u, t) { ground(1640, GR); stick(270, 1640, 1, 'shrug', WH, { t, bob: 1, face: 'happy', fc: BK }); const bal = 1500 - 500 * (seg(u, 2.1, 2.3) + seg(u, 2.65, 2.85) + seg(u, 2.95, 3.15)); txt(money(bal), 540, 860, FU(900, 110), bal < 600 ? '#FF3B3B' : WH); shoe(760, 1150, pop(u, 2.1)); burger(760, 1360, pop(u, 2.65)); boxx(760, 1560, pop(u, 2.95)); for (let i = 0; i < 6; i++) { const q = (u * .9 + i / 6) % 1; if (u > 1) bill(420 + q * 320, 1100 + Math.sin(i * 2 + q * 6) * 160 + q * 200, .5, q * 3); } } },
    { a: A('Lui', 6), th: 'g', kw: ['deux', 'cents', 'cote', 'chaque', 'mois', 'exception'], ev: [[.6, 'coin'], [1.6, 'coin'], [2.4, 'coin'], [3.0, 'coin']], d(u, t) { ground(1640, BK); stick(330, 1640, 1, 'point', OR, { t, face: 'cool', fc: BK }); const f = clamp(u / 4) * .35; jar(760, 1430, .9, f); const q = (u - .4) % 1; if (u > .4) { ctx.save(); ctx.globalAlpha = 1 - clamp((q - .8) * 5); circ(760, lerp(1000, 1320, eo(q)), 36, YE, BK, 6); txt('€', 760, lerp(1000, 1320, eo(q)) + 2, F(900, 36), BK); ctx.restore(); } tag(760, 1150, '+200 €', YE, BK, pop(u, .5)); const M = ['JAN', 'FÉV', 'MAR', 'AVR', 'MAI', 'JUIN', 'JUIL', 'AOÛT', 'SEPT', 'OCT', 'NOV', 'DÉC']; txt(M[Math.min(11, Math.floor(u * 3))], 330, 1000, F(900, 70), WH); } },
    { a: A('Au', 9.8), th: 'k', kw: ['personne', 'difference'], d(u, t) { ground(1620, GR); stick(330, 1620, 1, 'stand', WH, { t, face: 'happy', fc: BK }); stick(750, 1620, 1, 'stand', OR, { t, face: 'happy', fc: BK, flip: 1 }); const k = pop(u, .3); ctx.save(); ctx.translate(540, 1000); ctx.scale(k, k); rr(-80, -20, 160, 18, 9, YE); rr(-80, 20, 160, 18, 9, YE); ctx.restore(); for (const x of [330, 750]) txt('?', x, 1040 + Math.sin(t * 4 + x) * 10, FU(900, 80 * pop(u, .9) + 1), GR); } },
    { a: A('Toi', 11.8), th: 'g', kw: ['moques'], ev: [[.3, 'boing']], d(u, t) { ground(1640, BK); const sh = Math.sin(t * 18) * 6; stick(300, 1640 + sh, 1, { ...POSE.shrug, lean: -8 }, WH, { t, face: 'happy', fc: GR }); stick(780, 1640, 1, 'stand', OR, { t, face: 'cool', fc: BK, flip: 1 }); bubble(330, 1000, 'MDR T’ES SÉRIEUX ?', pop(u, .25), WH, BK, 46, 1); bubble(780, 1180, '…', pop(u, .9), OR, WH, 60, -1); } },
    { a: A('Un', 13.2), th: 'k', kw: ['an', 'deux', 'mille', 'quatre', 'cents'], ev: [[1.4, 'count']], d(u, t) { tag(540, 760, '1 AN PLUS TARD', GR, WH, pop(u)); jar(540, 1400, 1.15, .35 + .6 * eo(seg(u, 1.4, 2.6))); const n = 2400 * eo(seg(u, 1.4, 2.6)); const k = pop(u, 1.3); ctx.save(); ctx.translate(540, 1000); ctx.scale(k, k); txt(money(n), 0, 0, FU(900, 130), YE); ctx.restore(); } },
    { a: A('Toi', 16.4), th: 'g', kw: ['boites', 'livraison'], ev: [[.45, 'impact']], d(u, t) { ground(1660, BK); const drop = eo(seg(u, .2, .5)); const P = [[380, 0], [540, 0], [700, 0], [460, 1], [620, 1], [540, 2]]; P.forEach(([x, r], i) => boxx(x, lerp(400, 1600 - r * 120, eo(seg(u, .15 + i * .05, .45 + i * .05))), 1.1)); if (drop > .9) stick(540, 1360, .8, 'sitwait', WH, { t, face: 'sad', fc: GR }); } },
    { a: A('Dix', 17.9), th: 'k', kw: ['dix', 'ans', 'places', 'sept', 'cent', 'moyenne', 'garantie'], ev: [[.2, 'riser'], [.0, 'beatup']], d(u, t) { const x0 = 160, y0 = 1560, w = 760, h = 640; ln([[x0, y0 - h - 40], [x0, y0], [x0 + w + 20, y0]], GR, 10); const p = eo(seg(u, .3, 4.5)), pts = []; for (let i = 0; i <= 60 * p; i++) { const yr = i / 6; pts.push([x0 + i / 60 * w, y0 - h * ((Math.pow(1 + .07 / 12, yr * 12) - 1) / (.07 / 12) * 200 / 34616)]); } if (pts.length > 1) { ln(pts, YE, 16); circ(...pts[pts.length - 1], 18, YE); } const lin = []; for (let i = 0; i <= 60 * p; i++) lin.push([x0 + i / 60 * w, y0 - h * (i / 6 * 2400 / 34616)]); if (lin.length > 1) ln(lin, GR, 8); for (let y = 0; y <= 10; y += 2) txt(String(y), x0 + y / 10 * w, y0 + 50, F(800, 34), '#8A8D96'); txt('ANS', x0 + w + 10, y0 + 100, F(800, 30), '#8A8D96', 'right'); tag(400, y0 - h + 60, '7 % / AN', YE, BK, pop(u, 1.8)); if (u > 3.3) { const k = pop(u, 3.3); ctx.save(); ctx.translate(540, 1720); ctx.scale(k, k); txt('MOYENNE ≠ GARANTIE', 0, 0, F(900, 44), OR); ctx.restore(); } } },
    { a: A('il', 22.6), th: 'o', kw: ['trente', 'mille', 'euros'], ev: [[.55, 'boom']], d(u, t) { ground(1640, BK); stick(540, 1640, 1.1, 'up', WH, { t, bob: 1, face: 'happy', fc: OR }); for (let i = 0; i < 10; i++) { const q = (u * .6 + i / 10) % 1; bill(120 + i * 95, -100 + q * 1900, .55, q * 4 + i); } const k = pop(u, .5, .25); ctx.save(); ctx.translate(540, 1020); ctx.scale(k, k); rr(-410, -110, 820, 220, 30, BK); txt('≈ ' + money(34000 * eo(seg(u, .5, 1.2))), 0, 6, FU(900, 112), YE); ctx.restore(); } },
    { a: A('Même', 24.5), th: 'k', kw: ['meme', 'pas', 'vie'], ev: [[.9, 'stamp']], d(u, t) { rr(0, 0, 540, H, 0, GR); ln([[540, 0], [540, H]], YE, 8); ground(1640, BK); boxx(170, 1580, .8); boxx(290, 1580, .8); boxx(230, 1480, .8); stick(330, 1640, .85, 'sitwait', WH, { t, face: 'sad', fc: GR }); stick(780, 1640, .95, 'five', OR, { t, face: 'cool', fc: BK, flip: 1 }); const k = pop(u, .2); ctx.save(); ctx.translate(800, 1240); ctx.scale(k * .8, k * .8); rr(-150, -100, 300, 200, 6, null, WH, 10); ctx.beginPath(); ctx.moveTo(-185, -95); ctx.lineTo(0, -230); ctx.lineTo(185, -95); ctx.closePath(); ctx.fillStyle = YE; ctx.fill(); rr(-35, 10, 70, 90, 6, WH); ctx.restore(); tag(270, 1000, '1 500 €/MOIS', WH, BK, pop(u, .1)); tag(810, 1000, '1 500 €/MOIS', OR, WH, pop(u, .3)); } },
    { a: A('La', 26.2), th: 'g', kw: ['richesse', 'gardes'], ev: [[1.4, 'swoosh'], [2.62, 'stamp']], d(u, t) { const k1 = pop(u, .6); ctx.save(); ctx.translate(540, 1180); ctx.scale(k1, k1); txt('GAGNER', 0, 0, FU(900, 120), WH); const x = seg(u, 1.4, 1.65); if (x > 0) ln([[-330, 0], [lerp(-330, 330, x), 0]], '#FF3B3B', 22); ctx.restore(); stamp('GARDER', 540, 1480, pop(u, 2.6, .22), YE, BK, -.06, 110); } },
    { a: A('Abonne-toi…', 29.1), th: 'k', kw: ['abonne', 'tague', 'pote'], ev: [[.55, 'click']], d(u, t) { const k = pop(u); ctx.save(); ctx.translate(540, 1000); const pr = u > .55 && u < .75 ? .92 : 1; ctx.scale(k * pr, k * pr); rr(-300, -80, 600, 160, 80, u > .55 ? GR : '#FF3B3B'); txt(u > .55 ? 'ABONNÉ ✓' : 'S’ABONNER', 0, 4, F(900, 64), WH); ctx.restore(); const cx = lerp(900, 600, eo(seg(u, .1, .55))), cy = lerp(1300, 1030, eo(seg(u, .1, .55))); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy + 90); ctx.lineTo(cx + 24, cy + 68); ctx.lineTo(cx + 44, cy + 110); ctx.lineTo(cx + 60, cy + 102); ctx.lineTo(cx + 40, cy + 62); ctx.lineTo(cx + 70, cy + 60); ctx.closePath(); ctx.fillStyle = WH; ctx.fill(); ctx.strokeStyle = BK; ctx.lineWidth = 5; ctx.stroke(); ground(1660, GR); stick(300, 1660, .85, 'stand', WH, { t, face: 'happy', fc: BK }); stick(760, 1660, .85, 'wave', OR, { t, face: 'happy', fc: BK, flip: 1 }); tag(760, 1250, '@TON_POTE', YE, BK, pop(u, 1.1)); } },
  ];
  S.forEach((s, i) => { s.b = i + 1 < S.length ? S[i + 1].a : DUR; });
}
function render(t) {
  let i = S.length - 1; while (i > 0 && t < S[i].a) i--; const sc = S[i], u = t - sc.a;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = BG[sc.th]; ctx.fillRect(0, 0, W, H);
  const z = lerp(1.08, 1, eo(seg(u, 0, .18))); let sh = 0; for (const e of sc.ev || []) if (['boom', 'impact', 'stamp'].includes(e[1])) { const q = seg(u, e[0], e[0] + .25); if (q > 0 && q < 1) sh += (1 - q) * 18; }
  ctx.translate(W / 2 + Math.sin(t * 90) * sh, H / 2 + Math.cos(t * 70) * sh); ctx.scale(z, z); ctx.translate(-W / 2, -H / 2);
  ctx.translate(540, 1660); ctx.scale(1.24, 1.24); ctx.translate(-540, -1640);
  sc.d(u, t); ctx.setTransform(1, 0, 0, 1, 0, 0); caption(t, sc, sc.th);
  const fl = seg(u, 0, .06); if (i > 0 && fl < 1) { ctx.fillStyle = `rgba(255,255,255,${.18 * (1 - fl)})`; ctx.fillRect(0, 0, W, H); }
    rr(0, 0, W * clamp(t / DUR), 10, 0, AC[sc.th]);
}
(async () => {
  WORDS = await (await fetch('words.json')).json(); DUR = (await (await fetch('meta.json')).json()).dur; await document.fonts.load(F(900, 40)); await document.fonts.load(FU(900, 40)); await document.fonts.ready;
  build(); EV = []; S.forEach((s, i) => { if (i) EV.push({ t: s.a, type: 'cut' }); for (const e of s.ev || []) EV.push({ t: s.a + e[0], type: e[1] }); });
  WORDS.filter(w => /\w/.test(w.w)).forEach(w => { if (S.some(s => (s.kw || []).some(k => norm(w.w).startsWith(k)) && w.t >= s.a && w.t < s.b)) EV.push({ t: w.t, type: 'kw' }); });
  window.EV = EV; window.DUR = DUR; window.render = render; render(0); window.READY = true;
})();
