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

// ---------- Série « Ton toi du futur t'appelle » — generic data-driven episode ----------
// ep.json: { hook:[small,big], year, tag, end:[a,b,question], lines:[{top:[scene,...], bot:[scene,...], punch}] }
const HOOK = 2.2; let EP = { year: '2031' };
const CK = { YE, OR, WH, GR };
function icon(kind, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); GLOW = 1;
  const L = (p, w = 8) => ln(p, col, w);
  if (kind === 'car') { L([[-90, 20], [-90, -10], [-55, -15], [-30, -50], [40, -50], [65, -15], [95, -10], [95, 20], [-90, 20]], 9); ring(-50, 25, 20, col, 8); ring(55, 25, 20, col, 8); }
  if (kind === 'cash') { for (let k = 0; k < 3; k++) L([[-85 + k * 8, -40 + k * 22], [85 + k * 8, -40 + k * 22], [85 + k * 8, 10 + k * 22], [-85 + k * 8, 10 + k * 22], [-85 + k * 8, -40 + k * 22]], 7); ntxt('€', 16, 24, FU(900, 50), col, .6); }
  if (kind === 'trophy') { L([[-50, -60], [50, -60], [40, 0], [0, 25], [-40, 0], [-50, -60]], 9); L([[-50, -50], [-80, -50], [-70, -15], [-42, -8]], 7); L([[50, -50], [80, -50], [70, -15], [42, -8]], 7); L([[0, 25], [0, 55]], 9); L([[-40, 60], [40, 60]], 10); }
  if (kind === 'handset') { L([[-38, -30], [-20, -42], [-6, -18], [-18, -8], [8, 22], [20, 10], [42, 26], [30, 42], [0, 40], [-36, 4], [-38, -30]]); }
  if (kind === 'down') { L([[0, -40], [0, 40]], 10); L([[-28, 14], [0, 42], [28, 14]], 10); }
  if (kind === 'phone') { L([[-45, -80], [45, -80], [45, 80], [-45, 80], [-45, -80]], 9); L([[-15, 62], [15, 62]], 7); }
  if (kind === 'heart') { const p = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * 2 * Math.PI; p.push([16 * Math.pow(Math.sin(a), 3) * 4.2, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 4.2]); } L(p, 9); }
  if (kind === 'clock') { ring(0, 0, 70, col, 9); L([[0, 0], [0, -45]], 9); L([[0, 0], [32, 18]], 9); }
  if (kind === 'alarm') { ring(0, 10, 62, col, 9); L([[0, 10], [0, -25]], 8); L([[0, 10], [25, 25]], 8); L([[-62, -48], [-30, -70]], 10); L([[62, -48], [30, -70]], 10); L([[-40, 66], [-55, 88]], 8); L([[40, 66], [55, 88]], 8); }
  if (kind === 'dumbbell') { L([[-70, 0], [70, 0]], 10); for (const s of [-1, 1]) { L([[s * 70, -40], [s * 70, 40]], 14); L([[s * 95, -28], [s * 95, 28]], 14); } }
  if (kind === 'cig') { L([[-90, 0], [70, 0], [70, 22], [-90, 22], [-90, 0]], 7); L([[40, 0], [40, 22]], 6); for (let k = 0; k < 3; k++) L([[80 + k * 14, -12], [90 + k * 14, -40], [80 + k * 14, -68]], 5); }
  if (kind === 'book') { L([[-90, -55], [0, -30], [90, -55], [90, 60], [0, 85], [-90, 60], [-90, -55]], 8); L([[0, -30], [0, 85]], 7); }
  if (kind === 'laptop') { L([[-70, -60], [70, -60], [70, 25], [-70, 25], [-70, -60]], 8); L([[-95, 25], [95, 25], [80, 45], [-80, 45], [-95, 25]], 8); L([[-25, -25], [-45, -15], [-25, -5]], 6); L([[25, -25], [45, -15], [25, -5]], 6); }
  if (kind === 'people') { for (const [x, s] of [[-50, .9], [50, .9], [0, 1.1]]) { ring(x, -40 * s, 24 * s, col, 7); L([[x - 40 * s, 50 * s], [x - 36 * s, 0], [x + 36 * s, 0], [x + 40 * s, 50 * s]], 7); } }
  if (kind === 'bulb') { ring(0, -20, 52, col, 8); L([[-22, 30], [-22, 62], [22, 62], [22, 30]], 8); L([[-16, 78], [16, 78]], 7); for (let k = 0; k < 5; k++) { const a = (-150 + k * 30) * D; L([[Math.cos(a) * 75, -20 + Math.sin(a) * 75], [Math.cos(a) * 95, -20 + Math.sin(a) * 95]], 6); } }
  if (kind === 'house') { L([[-80, -5], [0, -80], [80, -5]], 9); L([[-60, -20], [-60, 70], [60, 70], [60, -20]], 9); L([[-18, 70], [-18, 25], [18, 25], [18, 70]], 7); }
  if (kind === 'cart') { L([[-95, -55], [-70, -55], [-50, 30], [65, 30], [85, -30], [-62, -30]], 8); ring(-35, 55, 14, col, 7); ring(50, 55, 14, col, 7); }
  if (kind === 'chat') { L([[-85, -55], [85, -55], [85, 35], [-20, 35], [-55, 70], [-50, 35], [-85, 35], [-85, -55]], 8); for (let k = -1; k <= 1; k++) ring(k * 35, -10, 6, col, 6); }
  if (kind === 'star') { const p = []; for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 34 : 80; p.push([Math.cos(a) * r, Math.sin(a) * r]); } L(p, 8); }
  if (kind === 'ball') { ring(0, 0, 70, col, 8); const p = []; for (let i = 0; i <= 5; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; p.push([Math.cos(a) * 26, Math.sin(a) * 26]); } L(p, 6); }
  if (kind === 'rocket') { L([[0, -90], [30, -40], [30, 40], [-30, 40], [-30, -40], [0, -90]], 8); L([[-30, 10], [-55, 50], [-30, 40]], 7); L([[30, 10], [55, 50], [30, 40]], 7); ring(0, -25, 12, col, 6); L([[-12, 52], [0, 85], [12, 52]], 6); }
  if (kind === 'lift') { L([[-70, -90], [70, -90], [70, 90], [-70, 90], [-70, -90]], 8); L([[0, -90], [0, 90]], 6); L([[-35, -55], [-20, -70], [-5, -55]], 6); L([[5, -70], [20, -55], [35, -70]], 6); }
  if (kind === 'lungs') { L([[0, -80], [0, -10]], 8); L([[0, -20], [-25, 0], [-60, 60], [-70, 20], [-55, -40], [-25, -40], [-10, -15]], 8); L([[0, -20], [25, 0], [60, 60], [70, 20], [55, -40], [25, -40], [10, -15]], 8); }
  if (kind === 'x') { L([[-60, -60], [60, 60]], 14); L([[60, -60], [-60, 60]], 14); }
  if (kind === 'check') { L([[-60, 0], [-15, 45], [65, -50]], 14); }
  if (kind === 'msg') { L([[-90, -60], [90, -60], [90, 60], [-90, 60], [-90, -60]], 8); L([[-90, -60], [0, 10], [90, -60]], 8); }
  ctx.restore(); }
function glow(x, y, r, a) { const g = ctx.createRadialGradient(x, y, 10, x, y, r); g.addColorStop(0, `rgba(245,255,0,${a})`); g.addColorStop(1, 'rgba(245,255,0,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
function fit(s, max = 110, w = 860, fam = FU) { ctx.font = fam(900, 100); const m = ctx.measureText(s).width; return Math.min(max, w / m * 100); }
function bigword(s, col, u, d = 0, y = 330) { const k = pop(u, d); if (k <= 0) return; ctx.save(); ctx.translate(540, y); ctx.scale(k, k); ntxt(s, 0, 0, FU(900, fit(s, 120, 820)), col, col === YE ? .9 : col === WH ? .45 : 1); ctx.restore(); }
function couchStick(col, mood, top, t) { couch(540, 800, col); const p = stick(540, 760, .7, mood === 'shrug' ? 'shrug' : 'sitwait', col, { t, face: mood && mood !== 'shrug' ? mood : undefined, fc: BK }); GLOW = 1; if (top) ln([[p.al[0] - 30, p.al[1] - 60], [p.al[0] - 30, p.al[1] + 10]], col, 10); else ln([[p.ar[0] + 10, p.ar[1] - 50], [p.ar[0] + 10, p.ar[1] + 10]], col, 10); }
// one scene = ['type', ...args]
function scene(sc, col, u, t, top, dur) {
  const [ty, a, b, c] = sc; floor(800, GR);
  if (ty === 'couch') return couchStick(col, a, top, t);
  if (ty === 'stand') return stick(540, 800, .78, a || 'stand', col, { t, bob: a === 'up' ? 1 : 0, face: b || (a === 'shock' ? 'shock' : a === 'up' ? 'happy' : undefined), fc: BK });
  if (ty === 'icons') { stick(540, 800, .72, b || 'up', col, { t, bob: (b || 'up') === 'up' ? 1 : 0, face: c || ((b || 'up') === 'up' ? 'happy' : 'shock'), fc: BK }); const n = a.length, xs = n === 1 ? [540] : n === 2 ? [340, 740] : [250, 540, 830]; a.forEach((e, j) => { const k = pop(u, .1 + j * .4); if (k > 0) { const ic = Array.isArray(e) ? e : [e, 'YE']; const cc = CK[ic[1]] || YE; if (cc === YE) glow(xs[j], 320, 190, .22 * Math.min(k, 1)); icon(ic[0], xs[j], 320, (n === 1 ? 1.8 : 1.28) * k, cc); } }); return; }
  if (ty === 'cross') { stick(540, 800, .72, b || 'point', col, { t, face: 'shock', fc: BK }); const k = pop(u, .1); if (k > 0) { icon(a, 540, 320, 1.6 * k, WH); const k2 = pop(u, .55); if (k2 > 0) { ctx.save(); ctx.translate(540, 320); ctx.scale(k2, k2); icon('x', 0, 0, 1.6, OR); ctx.restore(); } } return; }
  if (ty === 'word') { bigword(a, CK[b] || (top ? OR : WH), u, .1); return c === 'couch' ? couchStick(col, 'shock', top, t) : stick(540, 800, .72, c || 'stand', col, { t, face: 'shock', fc: BK }); }
  if (ty === 'count') { const k = eo(seg(u, .15, 1.35)); const v = Math.round(a * k); const s = v.toLocaleString('fr-FR').replace(/ | /g, ' ') + (b || ''); ctx.save(); ctx.translate(540, 330); const z = 1 + .15 * (k >= 1 ? 1 - eo(seg(u, 1.35, 1.6)) : 0); ctx.scale(z, z); ntxt(s, 0, 0, FU(900, fit(String(a.toLocaleString('fr-FR')) + (b || ''), 130, 800)), CK[c] || YE, 1); ctx.restore(); return stick(540, 800, .72, 'shock', col, { t, face: 'shock', fc: BK }); }
  if (ty === 'years') { const n = Math.min(5, Math.floor(u * 1.6)); ntag(a || 'PLUS TARD', 300, 330, OR, 1, 40); ntxt(String(2026 + n), 770, 330, FU(900, 80), WH, .4); for (let k = 0; k < n; k++) ln([[230 + k * 30, 290], [270 + k * 30, 370]], OR, 8); return couchStick(col, 'sad', top, t); }
  if (ty === 'gray') { if (a && u > .4) ntxt(a, 540, 340, F(900, fit(a, 56, 860, F)), '#8A8D96', .2); return couchStick(GR, 'sad', top, t); }
  if (ty === 'action') { bigword(a, YE, u, .1); const pu = Math.abs(Math.sin(t * 8)); return stick(540, 800, .72, u > .5 ? 'up' : 'stand', YE, { t, bob: 1, face: 'happy', fc: BK }); }
  if (ty === 'checks') { const days = Math.min(28, 1 + Math.floor(u * 9)); for (let d = 0; d < 28; d++) { const x = 200 + (d % 7) * 113, y = 200 + Math.floor(d / 7) * 78; GLOW = .6; ln([[x - 32, y - 32], [x + 32, y - 32], [x + 32, y + 32], [x - 32, y + 32], [x - 32, y - 32]], d < days ? YE : GR, 5); if (d < days) ln([[x - 18, y], [x - 4, y + 16], [x + 22, y - 18]], YE, 8); } return stick(540, 800, .6, 'five', YE, { t, face: 'happy', fc: BK }); }
  if (ty === 'win') { if (u < .9) return couchStick(GR, 'sad', top, t); GLOW = 1; ln([[330, 800], [330, 560], [750, 560], [750, 800]], YE, 8); stick(540, 560, .72, 'up', YE, { t, bob: 1, face: 'happy', fc: BK }); for (let k = 0; k < 10; k++) { const an = k / 10 * Math.PI * 2, r = 220 + 60 * Math.sin(t * 3 + k); ctx.globalAlpha = .4; ln([[540 + Math.cos(an) * r * .8, 380 + Math.sin(an) * r * .5], [540 + Math.cos(an) * r, 380 + Math.sin(an) * r * .62]], YE, 5); ctx.globalAlpha = 1; } return; }
  if (ty === 'pushup') { const pu = Math.abs(Math.sin(t * 8)); ctx.save(); ctx.translate(560, 790); ln([[-150, -10 - pu * 30], [90, -50 - pu * 50]], col, 14); ln([[90, -50 - pu * 50], [105, 0]], col, 14); ln([[-150, -10 - pu * 30], [-175, 0]], col, 14); ring(130, -80 - pu * 56, 30, col, 12); ctx.restore(); if (a) bigword(a, col === YE ? YE : WH, u, .1); return; }
  if (ty === 'run') { if (a) bigword(a, col === YE ? YE : WH, u, .1); return stick(540, 800, .72, runPose(t, 11, .9), col, { t, face: 'happy', fc: BK }); }
  return couchStick(col, undefined, top, t);
}
function lineSc(i, top) { const L = (EP.lines || [])[i] || {}; return (top ? L.top : L.bot) || ['couch']; }
function state(i, u) { // panel colours: future violet → gray (regret) → yellow (win); present white → yellow after action
  let tc = OR, bc = WH; for (let k = 0; k <= i; k++) { const ts = lineSc(k, true)[0], bs = lineSc(k, false)[0]; if (ts === 'gray') tc = GR; if (ts === 'win') tc = (k < i || u > .9) ? YE : GR; if (bs === 'action' || bs === 'checks') bc = (k < i || u > .35) ? YE : bc; }
  return [tc, bc]; }
function caption(t) { const L = [...LINES].reverse().find(l => t >= l.a - .05); if (!L || t > L.b + .35) return; const ws = L.words.filter(w => /[\p{L}\p{N}]/u.test(w.w));
  const px = 62, font = F(900, px); ctx.font = font; const lines = [[]]; let lw = 0; const sp = px * .4, maxW = W - 180;
  for (const w of ws) { const s = w.w.toUpperCase(), ww = ctx.measureText(s).width; if (lw + ww > maxW && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push({ s, ww, t: w.t }); lw += ww + sp; }
  let cr = 0; lines.forEach((Ln, r) => { if (Ln.length && t >= Ln[0].t - .05) cr = r; }); const pg = Math.floor(cr / 2) * 2; const show = lines.slice(pg, pg + 2), last = LINES.indexOf(L) === LINES.length - 1, col = L.who === 'F' ? (last ? YE : OR) : WH; const cy = 960; rr(60, cy - (show.length * px * .62) - 40, W - 120, show.length * px * 1.2 + 70, 30, 'rgba(9,9,9,.88)', col, 3);
  label(L.who === 'F' ? 'MOI · ' + EP.year : 'MOI · 2026', 90, cy - show.length * px * .62 - 40, col);
  show.forEach((Ln, i) => { const tot = Ln.reduce((a, b) => a + b.ww, 0) + sp * (Ln.length - 1); let x = W / 2 - tot / 2; const y = cy - (show.length - 1) * px * .6 + i * px * 1.2 + 14; for (const w of Ln) { const k = eo(seg(t, w.t - .05, w.t + .1)); const bz = 1 + .05 * (1 - eo(seg(t, w.t - .02, w.t + .16))) * (t >= w.t - .02 ? 1 : 0); ctx.save(); ctx.globalAlpha = .72 + .28 * k; ctx.translate(x + w.ww / 2, y); ctx.scale(bz, bz); ctx.translate(-(x + w.ww / 2), -y); ntxt(w.s, x + w.ww / 2, y, font, L.who === 'F' ? (col === YE ? YE : '#C9B3FF') : WH, 0); ctx.restore(); x += w.ww + sp; } }); }
let CAP = false;
function render(t) { CAP = false;
  ctx.setTransform(1, 0, 0, 1, 0, 0); GLOW = 0; ctx.fillStyle = BK; ctx.fillRect(0, 0, W, H);
  let i = -1; for (let k = 0; k < LINES.length; k++) if (t >= LINES[k].a - .08) i = k; const u = i < 0 ? t : Math.max(0, t - LINES[i].a);
  const END = LINES[LINES.length - 1].b + .2;
  if (t < HOOK) {
    world(t, OR, 1.3); const strobe = Math.sin(t * 14) > 0 ? 1 : 0; ctx.fillStyle = `rgba(155,92,255,${.04 * strobe})`; ctx.fillRect(0, 0, W, H);
    const z = lerp(1.2, 1.0, eo(seg(t, 0, .45))) * lerp(1, 1.1, seg(t, .45, HOOK)); phoneScreen(540, 1330, z * .95, t, t, t > 1.05); const dk = ctx.createLinearGradient(0, 0, 0, 760); dk.addColorStop(0, 'rgba(0,0,0,.7)'); dk.addColorStop(.75, 'rgba(0,0,0,.45)'); dk.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = dk; ctx.fillRect(0, 0, W, 760);
    const k = 1 + .1 * (1 - eo(seg(t, 0, .2))); ctx.save(); ctx.translate(540, 360); ctx.scale(k, k); ntxt(EP.hook[0], 0, 0, FU(900, fit(EP.hook[0], 74, 860)), WH, .35); ntxt(EP.hook[1], 0, 130, FU(900, fit(EP.hook[1], 150, 860)), YE, 1.1); ctx.restore();
    if (t > .9) { const k2 = pop(t, .9); ctx.save(); ctx.translate(540, 600); ctx.scale(k2, k2); ntxt(EP.tag || '— TOI, EN 2031', 0, 0, F(900, 50), OR, .8); ctx.restore(); }
    glitch(t, t > HOOK - .2 ? seg(t, HOOK - .2, HOOK) : 0);
  } else if (t < END) {
    const fi = Math.max(i, 0), Lc = LINES[fi], dur = Lc.b - Lc.a, sp = seg(t, HOOK, HOOK + .3); const z = lerp(1.06, 1, eo(seg(u, 0, .3)));
    const mv = [1, -1][fi % 2] * 6 * Math.sin(u * 1.0), focusTop = Lc.who === 'F', spec = (EP.lines || [])[fi] || {};
    const tk = 0;
    ctx.save(); ctx.translate(540 + mv, 960); ctx.scale(z, z); ctx.translate(-540, -960);
    if (tk > 0) { const cy = focusTop ? 450 : 1470; ctx.translate(540, cy); ctx.scale(1 + .35 * tk, 1 + .35 * tk); ctx.translate(-540, -cy + (focusTop ? 120 : -160) * tk); }
    const [topCol, botCol] = state(fi, u);
    panel(TOP[0], TOP[1], topCol, () => { ctx.translate(0, (1 - eo(sp)) * -900); const zz = 1.15 + (focusTop ? .08 * seg(u, 0, 3) : 0); ctx.translate(540, 620); ctx.scale(zz, zz); ctx.translate(-540, -640); scene(fi < 1 ? ['couch'] : lineSc(fi, true), topCol, u, t, true, dur); }, focusTop ? 1 : .55);
    panel(BOT[0], BOT[1], botCol, () => { ctx.translate(0, (1 - eo(sp)) * 900); const zz = 1.12 + (!focusTop ? .06 * seg(u, 0, 3) : 0); ctx.translate(540, 760); ctx.scale(zz, zz); ctx.translate(-540, -760); scene(lineSc(fi, false), botCol, u, t, false, dur); }, focusTop ? .6 : 1);
    label(EP.year, 60, 70, topCol); label('2026', 60, 1090, botCol); const ct = Math.max(0, t - 1.05); label('● ' + String(Math.floor(ct / 60)).padStart(2, '0') + ':' + String(Math.floor(ct % 60)).padStart(2, '0'), 830, 70, '#FF3B3B');
    ctx.restore();
    if (lineSc(fi, true)[0] === 'win' && u > .7 && u < 1.1) glitch(t, 1);
    if (i >= 1 && u < .07) rgbSplit(.45 * (1 - u / .07));
    lightSweep(t, Lc.a, focusTop ? OR : WH);
    if (lineSc(fi, false)[0] === 'action' && u > .3 && u < .8) { ctx.fillStyle = `rgba(245,255,0,${.22 * (1 - seg(u, .35, .8))})`; ctx.fillRect(0, 0, W, H); }
    CAP = true;
  } else {
    const v = t - END, e = EP.end || ['ELLE TE RAPPELLE', 'DANS 5 ANS.', 'QU’EST-CE QU’ELLE VA TE DIRE ?']; world(t, YE, .8); ntxt('APPEL TERMINÉ', 540, 520, FU(900, 60), WH, .3); const k = pop(v, .3); ctx.save(); ctx.translate(540, 900); ctx.scale(k, k); ntxt(e[0], 0, 0, FU(900, fit(e[0], 96, 960)), WH, .4); ntxt(e[1], 0, 130, FU(900, fit(e[1], 110, 960)), YE, 1.2); ctx.restore(); const k2 = pop(v, 1.4); ctx.save(); ctx.translate(540, 1300); ctx.scale(k2, k2); ntxt(e[2], 0, 0, FU(900, fit(e[2], 56, 900)), WH, .3); ctx.restore(); if (v > 1.6) icon('down', 540, 1420 + 14 * Math.sin(t * 6), 1, YE); if (v > 2.4) phoneScreen(540, 1650, .35, t, 0, false);
  }
  GLOW = 0; ctx.setTransform(1, 0, 0, 1, 0, 0); bloom(); grain(t); if (CAP) caption(t); ctx.fillStyle = YE; ctx.shadowColor = YE; ctx.shadowBlur = 16; ctx.fillRect(0, 0, W * clamp(t / DUR), 6); ctx.shadowBlur = 0;
}
(async () => {
  LINES = await (await fetch('lines.json')).json(); DUR = (await (await fetch('meta.json')).json()).dur; EP = await (await fetch('ep.json')).json(); EP.year = EP.year || '2031';
  await document.fonts.load(F(900, 40)); await document.fonts.load(FU(900, 40)); await document.fonts.ready;
  EV = [{ t: 0, type: 'glitch' }, { t: 0, type: 'ring' }, { t: 0, type: 'heart' }, { t: 0, type: 'strobe' }, { t: 1.05, type: 'pickup' }, { t: HOOK - .2, type: 'glitch' }, { t: HOOK, type: 'split' }];
  LINES.forEach((L, i) => {
    if (i >= 1) EV.push({ t: L.a - .08, type: L.who === 'F' ? 'cutF' : 'cutP' }); if (L.who === 'F' && i >= 1) EV.push({ t: L.a - .05, type: 'crackle' });
    for (const top of [true, false]) { const sc = lineSc(i, top), ty = sc[0];
      if (ty === 'icons') sc[1].forEach((_, j) => EV.push({ t: L.a + .1 + j * .4, type: 'pop' }));
      if (ty === 'word' || ty === 'cross') EV.push({ t: L.a + .1, type: 'boom' });
      if (ty === 'count') { for (let k = 0; k < 12; k++) EV.push({ t: L.a + .15 + k * .1, type: 'count' }); EV.push({ t: L.a + 1.35, type: 'boom' }); }
      if (ty === 'years') for (let k = 1; k <= 5; k++) EV.push({ t: L.a + k / 1.6, type: 'flip' });
      if (ty === 'action') EV.push({ t: L.a + .3, type: 'drop' });
      if (ty === 'checks') for (let k = 1; k < 28 && k / 9 < L.b - L.a; k++) EV.push({ t: L.a + k / 9, type: 'check' });
      if (ty === 'win') EV.push({ t: L.a + .7, type: 'glitch' }, { t: L.a + .95, type: 'shine' });
      if (ty === 'gray' && i > 0) EV.push({ t: L.a + .3, type: 'heart' });
    }
    if ((EP.lines[i] || {}).punch) EV.push({ t: L.a + .2, type: 'swoosh' });
  });
  const Lz = LINES[LINES.length - 1]; EV.push({ t: Lz.b + .2, type: 'hangup' }, { t: Lz.b + 2.4, type: 'ring' });
  window.EV = EV; window.DUR = DUR; window.render = render; render(0); window.READY = true;
})();
