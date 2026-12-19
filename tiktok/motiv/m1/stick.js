// MOTIVATION — stickman motion design engine (2D vector, hard cuts, word-by-word captions).
const W = 1080, H = 1920; const cv = document.getElementById('c'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
const BG = { k: '#0E0E10', l: '#FF5A1F', c: '#F4EFE6' }, FG = { k: '#FFFFFF', l: '#0E0E10', c: '#0E0E10' }, AC = { k: '#FF5A1F', l: '#FFFFFF', c: '#FF5A1F' };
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
function phone(x, y, s, glow, col = '#0E0E10', scr = '#FFB800') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (glow) { const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 260); g.addColorStop(0, 'rgba(255,90,31,.45)'); g.addColorStop(1, 'rgba(255,90,31,0)'); ctx.fillStyle = g; ctx.fillRect(-260, -260, 520, 520); } rr(-60, -110, 120, 220, 22, col); rr(-48, -94, 96, 180, 10, scr); ctx.restore(); }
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
function build() {
  const A = (w, a) => Math.max(0, at(w, a) - .06);
  S = [
    { a: 0, th: 'k', kw: ['pas', 'temps'], d(u, t, f) { ground(1580, '#333'); const p = stick(540, 1580, 1.25, 'shrug', '#FFFFFF', { bob: 1, t, face: 'sad', fc: '#0E0E10' }); const k = pop(u, .15); txt('?', 300, 1050 - Math.sin(t * 5) * 10, FU(900, 150 * k + 1), AC.k); txt('!', 790, 1020 + Math.sin(t * 5) * 10, FU(900, 160 * k + 1), AC.k); } },
    { a: A('Et', .8), th: 'l', kw: ['telephone'], d(u, t) { ground(1580, '#0E0E10'); rr(260, 1360, 560, 120, 40, '#0E0E10'); rr(240, 1260, 80, 220, 30, '#0E0E10'); rr(760, 1260, 80, 220, 30, '#0E0E10'); const p = stick(520, 1390, 1.1, 'sit', '#0E0E10', { t }); phone(p.ar[0] + 20, p.ar[1] - 40, .55 + .05 * Math.sin(t * 8), 1, '#0E0E10', '#FFFFFF'); } },
    { a: A('Trois', 2.5), th: 'c', kw: ['trois', 'heures', 'jour'], d(u, t) { const k = pop(u); ctx.save(); ctx.translate(540, 1200); ctx.scale(k, k); clock(0, 0, 260, t, 14, '#0E0E10', '#FF5A1F'); ctx.restore(); tag(540, 1570, '3 H / JOUR', '#0E0E10', '#F4EFE6', pop(u, .25)); } },
    { a: A('Ça', 3.5), th: 'k', kw: ['mille', 'heures', 'an'], ev: [[.1, 'count']], d(u, t) { const n = Math.round(1095 * eo(seg(u, .05, 1.2))); const k = pop(u); ctx.save(); ctx.translate(540, 1130); ctx.scale(k, k); txt(n.toLocaleString('fr-FR').replace(/ | /g, ' '), 0, 0, FU(900, 230), AC.k); txt('HEURES / AN', 0, 170, F(900, 64), '#FFFFFF'); ctx.restore(); const g = 18; for (let i = 0; i < 52; i++) { const kk = seg(u, .05 + i * .02, .2 + i * .02); if (kk > 0) rr(150 + (i % 13) * 60, 1440 + Math.floor(i / 13) * 50, 44 * kk, 36, 6, i < 52 * eo(seg(u, .05, 1.2)) ? AC.k : '#333'); } } },
    { a: A('Avec', 5.6), th: 'c', kw: ['langue'], d(u, t) { ground(1600, '#0E0E10'); stick(540, 1600, 1.15, 'wave', '#0E0E10', { t, face: 'happy', fc: '#F4EFE6' }); bubble(300, 1020, 'HOLA !', pop(u, .1), '#fff', '#0E0E10', 58, 1); bubble(800, 940, 'HELLO !', pop(u, .35), '#FF5A1F', '#fff', 58, -1); bubble(760, 1200, 'CIAO !', pop(u, .6), '#FFB800', '#0E0E10', 52, -1); } },
    { a: A('Tu', 7.1), th: 'l', kw: ['transformes', 'salle'], ev: [[.25, 'impact']], d(u, t) { ground(1600, '#0E0E10'); const g = lerp(.95, 1.35, eo(seg(u, .1, 1.1))), lift = Math.abs(Math.sin(t * 5)) * 30; const p = stick(540, 1600, g, { ...POSE.lift, la1: -140 + lift * .3, ra1: 140 - lift * .3 }, '#0E0E10', { t, face: 'cool', fc: '#FFB800' }); ln([[p.al[0] - 90, p.al[1]], [p.ar[0] + 90, p.ar[1]]], '#0E0E10', 18); for (const x of [p.al[0] - 90, p.ar[0] + 90]) rr(x - 28, p.al[1] - 70, 56, 140, 14, '#FFFFFF', '#0E0E10', 8); } },
    { a: A('Tu', 8.6), th: 'k', kw: ['projet'], ev: [[.15, 'riser']], d(u, t) { ground(1640, '#333'); stick(300, 1640, 1, 'point', '#FFFFFF', { t, face: 'happy', fc: '#0E0E10' }); const ry = 1520 - Math.pow(seg(u, .2, 1.3), 2) * 900; ctx.save(); ctx.translate(720, ry); rr(-55, -200, 110, 260, 55, '#FFFFFF'); circ(0, -110, 30, AC.k); ctx.beginPath(); ctx.moveTo(-55, 30); ctx.lineTo(-110, 90); ctx.lineTo(-55, 60); ctx.moveTo(55, 30); ctx.lineTo(110, 90); ctx.lineTo(55, 60); ctx.fillStyle = '#FFFFFF'; ctx.fill(); if (u > .2) { ctx.beginPath(); ctx.moveTo(-36, 62); ctx.lineTo(0, 150 + Math.abs(Math.sin(t * 40)) * 60); ctx.lineTo(36, 62); ctx.fillStyle = '#FF8A00'; ctx.fill(); } ctx.restore(); } },
    { a: A('Mais', 9.7), th: 'c', kw: ['motivation', 'toi'], d(u, t) { ground(1600, '#0E0E10'); rr(300, 1430, 300, 40, 12, '#0E0E10'); ln([[330, 1470], [330, 1600]], '#0E0E10', 14); ln([[570, 1470], [570, 1600]], '#0E0E10', 14); stick(450, 1440, 1, 'sitwait', '#0E0E10', { t, face: 'sad', fc: '#F4EFE6' }); clock(820, 1180, 130, t, 3, '#0E0E10', '#FF5A1F'); txt('Z', 560, 1020 - (t * 60 % 80), FU(900, 70), '#FF5A1F'); txt('z', 610, 960 - (t * 60 % 80), FU(900, 50), '#FF5A1F'); } },
    { a: A('Spoiler', 12), th: 'l', kw: ['spoiler', 'viendra', 'pas'], ev: [[.05, 'boom']], d(u, t) { ground(1640, '#0E0E10'); stick(540, 1640, 1.15, 'shock', '#0E0E10', { t, face: 'shock', fc: '#FFB800' }); stamp('SPOILER', 540, 900, pop(u, .02, .22), '#0E0E10', '#FFB800', -.1, 100); } },
    { a: A('La', 13.5), th: 'k', kw: ['motivation', 'invite'], d(u, t) { ground(1620, '#333'); const op = eo(seg(u, .1, .5)); rr(560, 1120, 260, 500, 8, null, '#FFFFFF', 10); ctx.save(); ctx.translate(560, 0); ctx.scale(1 - .8 * op, 1); rr(0, 1120, 260, 500, 8, '#FFFFFF'); ctx.restore(); const x = lerp(700, 640, eo(seg(u, .4, .9))); if (op > .5) { stick(x, 1620, .95, 'wave', AC.k, { t, face: 'happy', fc: '#0E0E10' }); tag(x, 1030, 'MOTIVATION', AC.k, '#0E0E10', pop(u, .6)); } stick(290, 1620, .95, 'up', '#FFFFFF', { t, bob: 1, face: 'happy', fc: '#0E0E10' }); } },
    { a: A('elle', 14.8), th: 'c', kw: ['veut', 'repart', 'dessert'], d(u, t) { ground(1620, '#0E0E10'); rr(120, 1440, 360, 30, 10, '#0E0E10'); ln([[150, 1470], [150, 1620]], '#0E0E10', 12); ln([[450, 1470], [450, 1620]], '#0E0E10', 12); const ck = pop(u, 1.4); ctx.save(); ctx.translate(300, 1440); ctx.scale(ck, ck); rr(-90, -110, 180, 110, 16, '#FF5A1F'); rr(-90, -110, 180, 30, 14, '#F4EFE6'); ln([[0, -110], [0, -160]], '#0E0E10', 8); circ(0, -168, 10, '#FF8A00'); ctx.restore(); const run = seg(u, .9, 3); const x = lerp(560, 1150, eo(run)); stick(x, 1620, .95, run > 0 ? runPose(t) : 'wave', '#FF5A1F', { t }); tag(Math.min(x, 980), 1030, 'MOTIVATION', '#FF5A1F', '#fff', 1); if (u > 1.4) bubble(300, 1150, 'ET LE DESSERT ?!', pop(u, 1.6), '#fff', '#0E0E10', 44, 1); } },
    { a: A('La', 18), th: 'l', kw: ['discipline', 'habite', 'chez', 'toi'], d(u, t) { ground(1640, '#0E0E10'); const k = pop(u); ctx.save(); ctx.translate(540, 1640); ctx.scale(k, k); rr(-280, -460, 560, 460, 10, null, '#0E0E10', 14); ctx.beginPath(); ctx.moveTo(-330, -450); ctx.lineTo(0, -720); ctx.lineTo(330, -450); ctx.closePath(); ctx.fillStyle = '#0E0E10'; ctx.fill(); rr(130, -330, 100, 100, 6, '#F4EFE6', '#0E0E10', 8); ctx.restore(); stick(470, 1640, .9, 'five', '#0E0E10', { t, face: 'cool', fc: '#FFB800' }); tag(470, 1150, 'DISCIPLINE', '#0E0E10', '#FFB800', pop(u, .3)); } },
    { a: A('Alors', 20.6), th: 'k', kw: ['commence', 'petit', 'dix', 'minutes', 'aujourd'], ev: [[.0, 'beatup']], d(u, t) { ground(1640, '#333'); const left = Math.max(0, 600 - Math.floor(u * 60)); const k = pop(u); ctx.save(); ctx.translate(540, 1060); ctx.scale(k, k); rr(-300, -130, 600, 260, 40, null, AC.k, 12); txt(`${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`, 0, 8, FU(900, 160), '#FFFFFF'); ctx.restore(); stick(540 + Math.sin(t * 2) * 160, 1640, 1, runPose(t, 11), '#FFFFFF', { t, face: 'happy', fc: '#0E0E10', flip: Math.cos(t * 2) < 0 }); } },
    { a: A('Pas', 23), th: 'c', kw: ['lundi', 'aujourd'], ev: [[.45, 'stamp']], d(u, t) { const k = pop(u); ctx.save(); ctx.translate(540, 1150); ctx.scale(k, k); rr(-250, -260, 500, 520, 30, '#fff', '#0E0E10', 12); rr(-250, -260, 500, 120, 30, '#0E0E10'); txt('LUNDI', 0, -200, FU(900, 70), '#F4EFE6'); txt('1', 0, 40, FU(900, 220), '#0E0E10'); const x = seg(u, .2, .4); if (x > 0) { ln([[-200, -120], [lerp(-200, 200, x), lerp(-120, 220, x)]], RED, 26); ln([[200, -120], [lerp(200, -200, x), lerp(-120, 220, x)]], RED, 26); } ctx.restore(); stamp('AUJOURD’HUI', 540, 1560, pop(u, .6, .22), '#FF5A1F', '#fff', -.06, 84); } },
    { a: A('Dans', 24.4), th: 'l', kw: ['an', 'remercieras'], d(u, t) { ground(1640, '#0E0E10'); const g = Math.sin(t * 3) * .5 + .5; const gr = ctx.createRadialGradient(720, 1350, 20, 720, 1350, 380); gr.addColorStop(0, `rgba(255,255,255,${.5 + .2 * g})`); gr.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = gr; ctx.fillRect(300, 900, 840, 900); stick(360, 1640, .85, 'five', '#0E0E10', { t, face: 'happy', fc: '#FFB800' }); stick(720, 1640, 1.15, { ...POSE.five, ra1: -150, ra2: -160 }, '#FFFFFF', { t, face: 'cool', fc: '#FFB800', flip: 1 }); tag(360, 1170, 'TOI', '#0E0E10', '#FFB800', pop(u, .1)); tag(720, 1000, 'TOI DANS 1 AN', '#FFFFFF', '#0E0E10', pop(u, .3)); if (u > .5) txt('✦', 545, 1080, F(900, 90 * pop(u, .5) + 1), '#0E0E10'); } },
    { a: A('Et', 26), th: 'k', kw: ['abonnes', 'maintenant', 'scroller', 'trois', 'heures'], ev: [[.85, 'click']], d(u, t) { const k = pop(u); ctx.save(); ctx.translate(540, 1000); const pr = u > .85 && u < 1.05 ? .92 : 1; ctx.scale(k * pr, k * pr); rr(-300, -80, 600, 160, 80, u > .85 ? '#333' : RED); txt(u > .85 ? 'ABONNÉ ✓' : 'S’ABONNER', 0, 4, F(900, 64), '#fff'); ctx.restore(); const cx = lerp(900, 600, eo(seg(u, .3, .85))), cy = lerp(1300, 1030, eo(seg(u, .3, .85))); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, cy + 90); ctx.lineTo(cx + 24, cy + 68); ctx.lineTo(cx + 44, cy + 110); ctx.lineTo(cx + 60, cy + 102); ctx.lineTo(cx + 40, cy + 62); ctx.lineTo(cx + 70, cy + 60); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = '#0E0E10'; ctx.lineWidth = 5; ctx.stroke(); ground(1660, '#333'); const p = stick(300, 1660, .8, 'phone', '#FFFFFF', { t }); phone(p.ar[0] + 10, p.ar[1] - 30, .4, 1, '#333', AC.k); } },
    { a: A('Partage', 29), th: 'c', kw: ['partage', 'pote', 'lundi'], ev: [[.3, 'swoosh'], [.7, 'swoosh']], d(u, t) { ground(1640, '#0E0E10'); phone(260, 1350, .9, 0, '#0E0E10', '#FF5A1F'); for (let i = 0; i < 3; i++) { const q = seg(u, .25 + i * .3, 1 + i * .3); if (q > 0 && q < 1) { const x = lerp(300, 700, q), y = lerp(1250, 1200, q) - Math.sin(q * Math.PI) * 220; ctx.save(); ctx.translate(x, y); ctx.rotate(-.3 + q * .5); ctx.beginPath(); ctx.moveTo(-50, -20); ctx.lineTo(60, 0); ctx.lineTo(-50, 20); ctx.lineTo(-30, 0); ctx.closePath(); ctx.fillStyle = '#FF5A1F'; ctx.fill(); ctx.restore(); } } stick(800, 1640, 1, 'shrug', '#0E0E10', { t, face: 'happy', fc: '#F4EFE6', flip: 1 }); bubble(640, 1000, 'JE COMMENCE LUNDI…', pop(u, 1.4), '#fff', '#0E0E10', 44, -1); } },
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
