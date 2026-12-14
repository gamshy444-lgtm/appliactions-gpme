// MOTIVATION — stickman motion design engine (2D vector, hard cuts, word-by-word captions).
const W = 1080, H = 1920; const cv = document.getElementById('c'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
const BK = '#090909', YE = '#F5FF00', OR = '#9B5CFF', WH = '#FFFFFF', GR = '#303238', LV = '#A99FFF';
let GLOW = 0; // neon mode: >0 draws a glow pass + a hot core
const RED = OR;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), seg = (t, a, b) => clamp((t - a) / (b - a)), lerp = (a, b, k) => a + (b - a) * k;
const eo = x => 1 - Math.pow(1 - clamp(x), 3), back = (x, s = 1.7) => { x = clamp(x); if (x <= 0) return 0; const c = s + 1; return 1 + c * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2); };
const D = Math.PI / 180, F = (w, px) => `${w} ${px}px "M"`, FU = (w, px) => `${w} ${Math.round(px * 1.05)}px "M"`;
let WORDS = [], DUR = 0, S = [], EV = [];

// ---------- primitives ----------
function txt(s, x, y, font, col, al = 'center') { ctx.font = font; ctx.fillStyle = col; ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); }
function rr(x, y, w, h, r, fill, stroke, lw = 10) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); } }
function circ(x, y, r, fill, stroke, lw = 10) { ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); } }
function path(pts) { ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p); }
function core(col) { return col === YE ? '#FDFFD0' : col === OR ? '#E6DAFF' : col === WH ? '#FFFFFF' : col === LV ? '#EEEBFF' : col; }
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
function phone(x, y, s, glow, col = '#0E0E10', scr = '#FFB800') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (glow) { const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 260); g.addColorStop(0, 'rgba(155,92,255,.45)'); g.addColorStop(1, 'rgba(155,92,255,0)'); ctx.fillStyle = g; ctx.fillRect(-260, -260, 520, 520); } rr(-60, -110, 120, 220, 22, col); rr(-48, -94, 96, 180, 10, scr); ctx.restore(); }
function clock(x, y, r, t, sp, col, hand) { circ(x, y, r, null, col, 14); for (let i = 0; i < 12; i++) { const a = i * 30 * D; ln([[x + Math.sin(a) * r * .8, y - Math.cos(a) * r * .8], [x + Math.sin(a) * r * .9, y - Math.cos(a) * r * .9]], col, 8); } const a1 = t * sp, a2 = t * sp / 12; ln([[x, y], [x + Math.sin(a1) * r * .75, y - Math.cos(a1) * r * .75]], hand, 12); ln([[x, y], [x + Math.sin(a2) * r * .5, y - Math.cos(a2) * r * .5]], col, 14); circ(x, y, 14, col); }
function stamp(s, x, y, k, bg, fg, rot = -.08, px = 110) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const sc = lerp(2.2, 1, k); ctx.scale(sc, sc); ctx.globalAlpha = clamp(k * 1.5); ctx.font = FU(900, px); const w = ctx.measureText(s).width + 80; rr(-w / 2, -px * .8, w, px * 1.6, 18, bg, fg, 10); txt(s, 0, 6, FU(900, px), fg); ctx.restore(); }


// ---------- neon text ----------
function ntxt(s, x, y, font, col, g = 1, al = 'center') { ctx.save(); ctx.font = font; ctx.textAlign = al; ctx.textBaseline = 'middle'; const px = parseFloat(font.split(' ')[1]) || 60; if (g > 0) { ctx.shadowColor = col; ctx.shadowBlur = 26 * g; ctx.globalAlpha = .75; ctx.fillStyle = col; ctx.fillText(s, x, y); ctx.globalAlpha = 1; ctx.shadowBlur = 0; } ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(4, px * .09); ctx.strokeStyle = 'rgba(0,0,0,.85)'; ctx.strokeText(s, x, y); ctx.fillStyle = col === OR ? '#C9B3FF' : col; ctx.fillText(s, x, y); ctx.restore(); }
function sign(s, x, y, px, col, on) { // neon sign that flickers on
  const fl = on >= 1 ? 1 : (Math.sin(on * 70) > .2 ? on : .08); ctx.save(); ctx.globalAlpha = .12; txt(s, x, y, FU(900, px), col); ctx.restore(); if (fl > .1) { ctx.save(); ctx.globalAlpha = clamp(fl); ntxt(s, x, y, FU(900, px), col, 1.2); ctx.restore(); } }
function ntag(s, x, y, col, k = 1, px = 40) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.font = F(900, px); const w = ctx.measureText(s).width + 50; GLOW = 1; ln([[-w / 2, -px * .9], [w / 2, -px * .9], [w / 2, px * .9], [-w / 2, px * .9], [-w / 2, -px * .9]], col, 6); ntxt(s, 0, 3, F(900, px), col, .6); ctx.restore(); }
// world: deep black, haze, perspective grid, dust
function world(t, tint = YE, hz = 1) {
  ctx.fillStyle = BK; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(540, 1500, 50, 540, 1500, 1100); g.addColorStop(0, tint === OR ? 'rgba(155,92,255,.16)' : 'rgba(245,255,0,.10)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.globalAlpha = hz; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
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




// ---------- "Ton toi du futur t'appelle" — split call ----------

let BL = null;
function bloom() { if (!BL) { BL = document.createElement('canvas'); BL.width = W / 4; BL.height = H / 4; } const b = BL.getContext('2d'); b.clearRect(0, 0, BL.width, BL.height); b.filter = 'brightness(1.35) blur(7px)'; b.drawImage(cv, 0, 0, BL.width, BL.height); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .22; ctx.imageSmoothingEnabled = true; ctx.drawImage(BL, 0, 0, W, H); ctx.globalAlpha = .18; ctx.filter = 'blur(2px)'; ctx.drawImage(BL, 0, -6, W, 12 * 0 + H); ctx.restore(); ctx.filter = 'none';
  // anamorphic streaks on brightest rows
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (const y of STREAKS) { const g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(170,110,255,0)'); g.addColorStop(.5, 'rgba(215,190,255,.18)'); g.addColorStop(1, 'rgba(170,110,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, y - 2, W, 4); } ctx.restore(); STREAKS = []; }
let STREAKS = [];
function lightSweep(t, t0, col) { const q = seg(t, t0, t0 + .55); if (q <= 0 || q >= 1) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const x = lerp(-600, W + 600, eo(q)); const g = ctx.createLinearGradient(x - 260, 0, x + 260, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, col === OR ? 'rgba(155,92,255,.28)' : col === YE ? 'rgba(245,255,0,.25)' : 'rgba(255,255,255,.18)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.translate(x, H / 2); ctx.rotate(-.35); ctx.translate(-x, -H / 2); ctx.fillStyle = g; ctx.fillRect(x - 260, -400, 520, H + 800); ctx.restore(); }
function rgbSplit(a) { if (a <= 0) return; const o = 14 * a; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = .35 * a; ctx.filter = 'sepia(1) saturate(8) hue-rotate(-50deg)'; ctx.drawImage(cv, -o, 0); ctx.filter = 'sepia(1) saturate(8) hue-rotate(150deg)'; ctx.drawImage(cv, o, 0); ctx.restore(); ctx.filter = 'none'; }
function beams(col, a = 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let k = 0; k < 3; k++) { const x = 300 + k * 240 + Math.sin(performance.now() * 0) * 0; const g = ctx.createLinearGradient(x, 0, x, 820); g.addColorStop(0, (col === OR || col === LV) ? `rgba(155,92,255,${.22 * a})` : col === YE ? `rgba(245,255,0,${.22 * a})` : `rgba(255,255,255,${.10 * a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 30, 0); ctx.lineTo(x + 30, 0); ctx.lineTo(x + 170, 820); ctx.lineTo(x - 170, 820); ctx.closePath(); ctx.fill(); } ctx.restore(); }

let LINES = [];
const TOP = [0, 900], BOT = [1020, 900]; // panel y, h
function panel(y0, h, col, fn, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.roundRect(28, y0 + 14, W - 56, h - 28, 36); ctx.clip(); ctx.fillStyle = '#0D0D0F'; ctx.fillRect(0, y0, W, h); const g = ctx.createRadialGradient(540, y0 + h * .7, 30, 540, y0 + h * .7, 700); g.addColorStop(0, (col === OR || col === LV) ? 'rgba(155,92,255,.16)' : col === YE ? 'rgba(245,255,0,.14)' : 'rgba(255,255,255,.07)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, y0, W, h); ctx.translate(0, y0); beams(col, .9); fn(); ctx.restore(); STREAKS.push(y0 + 40); ctx.save(); ctx.globalAlpha = a; GLOW = .8; ctx.beginPath(); ctx.roundRect(28, y0 + 14, W - 56, h - 28, 36); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.shadowColor = col; ctx.shadowBlur = 24; ctx.stroke(); ctx.restore(); }
function couch(x, y, col) { GLOW = .7; ln([[x - 230, y], [x - 230, y - 120], [x + 230, y - 120], [x + 230, y]], col, 8); ln([[x - 260, y - 60], [x - 260, y - 190], [x + 260, y - 190], [x + 260, y - 60]], col, 8); ln([[x - 210, y], [x + 210, y]], col, 8); }
function floor(y, col) { GLOW = .4; ln([[60, y], [W - 60, y]], col, 4); }
function label(s, x, y, col) { ctx.save(); ctx.font = F(900, 34); const w = ctx.measureText(s).width + 40; rr(x, y - 26, w, 52, 26, 'rgba(0,0,0,.6)', col, 3); txt(s, x + w / 2, y + 2, F(900, 34), col); ctx.restore(); }
function phoneScreen(x, y, s, t, u, accepted) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const vib = accepted ? 0 : Math.sin(t * 80) * 3 * (Math.sin(t * 6) > 0 ? 1 : 0); ctx.translate(vib, 0); GLOW = 1; ln([[-200, -380], [200, -380], [200, 380], [-200, 380], [-200, -380]], WH, 12); txt('APPEL ENTRANT', 0, -260, F(900, 34), WH); ntxt('MOI', 0, -150, FU(900, 90), OR, 1); txt(EP.year || '2031', 0, -60, FU(900, 56), WH); ring(0, 80, 70 + (accepted ? 0 : 10 * Math.sin(t * 10)), OR, 8); icon('handset', 0, 80, 1.5, WH); if (accepted) ntxt('CONNECTÉ', 0, 260, F(900, 40), '#5CFF7A', .6); else { ring(-110, 270, 40, OR, 6); ring(110, 270, 40, '#5CFF7A', 6); } ctx.restore(); }

function glitch(t, amt) { if (amt <= 0) return; for (let i = 0; i < 7; i++) { const r = mulb(Math.floor(t * 24) * 13 + i); if (r[0] > amt) continue; const y = r[1] * H, h = 20 + r[2] * 90; ctx.drawImage(cv, 0, y, W, h, (r[3] - .5) * 90, y, W, h); } ctx.fillStyle = `rgba(155,92,255,${.08 * amt})`; ctx.fillRect(0, 0, W, H); }
