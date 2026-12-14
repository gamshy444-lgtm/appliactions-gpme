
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
