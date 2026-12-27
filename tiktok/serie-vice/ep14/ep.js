// Épisode 14 — « La copieuse » : une meuf copie TOUT (même robe, même décor, même pose, 5 min après)… Cookie cache un message dans sa vidéo, elle le recopie aussi.
import { K, REINE_ROUGE as REINE, put, parking, LIGHT } from '../engine/cast.js';
export { REINE };
export const COPIE = { ...REINE, skin: '#dcab84', face: { ...REINE.face, iris: ['#5a7a4a', '#1a2a10'], freckles: 1 }, hair: { style: 'bun', color: '#7a4424', bun: '#7a4424', strand: '#7a4424', tones: ['#8a5230', '#6a3a1e', '#9a6238', '#5a3018'], seed: 66 } };
export const hiColor = K.stdHi(['COPIE', 'FILTRE', 'SIGNATURE', 'COOKIE', 'ZINZIN', '3000']);
const X = { Q: { parking: 'reineP', chambre: 'reineCh', chambreC: 'copieCh' } };
const CL = ['copie1', 'copie2', 'copie3', 'copie4'];
export function build(A) {
  const { buildSet, mk, makeGirl } = A;
  buildSet('parking', (g) => { parking(A, g, '#f3b6cf'); put(A, g, 'reineP', REINE, -1.15, 1.2, 0.1); put(A, g, 'copieP', COPIE, 1.15, 1.2, -0.1); g.userData.car.visible = false; g.userData.hideable = ['copieP']; }, { ...LIGHT.day, hemi: 0.55, sun: 0.7, sunCol: '#ffc890', exposure: 1.1 });
  buildSet('clones', (g) => { parking(A, g, '#f3b6cf'); g.userData.car.visible = false; CL.forEach((n, i) => put(A, g, n, COPIE, [-0.75, 0.75, -2.1, 2.1][i], [1.6, 1.6, -0.4, -0.4][i], 0)); }, { ...LIGHT.day, hemi: 0.55, sun: 0.7, sunCol: '#ffc890', exposure: 1.1 });
  buildSet('chambre', (g) => { A.chambreReine(g, {}); put(A, g, 'reineCh', REINE, 0, 0, 0, { phone: 1 }); }, K.STD_SETS.chambre);
  buildSet('chambreC', (g) => { A.chambreReine(g, {}); put(A, g, 'copieCh', COPIE, 0, 0, 0, { phone: 1 }); }, K.STD_SETS.chambre);
}
export function frame(A, s, t, lt) { K.frame(A, s, t, lt, X);
  if (s.set === 'clones') { const t0 = A.wt(s, 'photocopieuse'); CL.forEach((n, i) => { const c = A.C[n], e = t - (t0 + (i - 1) * 0.2); c.visible = i === 0 || e > 0; c.scale.setScalar(i === 0 ? 1 : Math.max(0.01, A.back(e / 0.2))); }); } }
export const cam = K.cam;
// ---- cartes propres à l'épisode ----
const FILTRES = [['PARIS ✨', 'rgba(255,120,170,0.24)'], ['OSLO ❄️', 'rgba(70,150,255,0.26)'], ['VINTAGE 📼', 'rgba(210,140,40,0.30)']];
function post(A, it, t0, t) { const { ui, W } = A, e = t - t0, a = A.ease(e / 0.25); ui.save(); ui.globalAlpha = a; ui.translate(W / 2, 270 + (1 - a) * -80);
  A.glass(-460, -100, 920, 200, 48); A.avatar(-360, 0, 60, it.col, 'C'); A.txt(it.name, -270, -30, 46, '#fff', 800); A.txt(it.sub, -270, 32, 32, 'rgba(255,255,255,0.75)', 600);
  A.goldText(it.time, 320, 4, 92, it.col); A.sheen(-460, -100, 920, 200, 48, (e - 0.2) / 0.6); ui.restore(); }
function count(A, it, t0, t) { const { ui, W } = A, e = t - t0, a = A.ease(e / 0.2), n = Math.round(3000 * A.ease(A.clamp(e / 0.9)) / 10) * 10; ui.save(); ui.globalAlpha = a; ui.translate(W / 2, 300 + (1 - a) * -60);
  A.glass(-430, -140, 860, 280, 56, { border: [[0, '#fff2a8'], [0.5, 'rgba(255,255,255,0.1)'], [1, '#ff5fb7']], lw: 4 }); A.spaced('NOUVEAUX ABONNÉS', 0, -82, 36, 'rgba(255,255,255,0.8)', 8, 800); A.goldText('+' + n.toLocaleString('fr-FR').replace(/\s/g, ' '), 0, 40, 160, '#ffd23f'); ui.restore(); }
function mini(A, it, t0, t, s) { const { ui, W } = A, x = W / 2, y = it.y || 1065; const e = t - t0;   // minuscule texte, puis loupe
  ui.save(); ui.globalAlpha = A.ease(e / 0.2); A.rr(x - 235, y - 28, 470, 56, 28, 'rgba(0,0,0,0.5)'); A.txt('abonnez-vous à cookie', x, y, 32, '#fff', 700, 'center'); ui.restore();
  const z = t - A.wt(s, it.zoom) + 0.05; if (z <= 0) return; const k = A.back(z / 0.25); ui.save(); ui.translate(x, y); ui.scale(k, k);
  ui.save(); ui.strokeStyle = '#2a1a10'; ui.lineWidth = 46; ui.lineCap = 'round'; ui.beginPath(); ui.moveTo(275, 165); ui.lineTo(400, 270); ui.stroke(); ui.restore();
  ui.beginPath(); ui.ellipse(0, 0, 400, 190, 0, 0, 7); ui.fillStyle = 'rgba(12,8,16,0.86)'; ui.fill(); ui.strokeStyle = '#ffd23f'; ui.lineWidth = 16; ui.stroke();
  A.txt('Abonnez-vous à', 0, -48, 62, '#fff', 800, 'center'); A.goldText('COOKIE 👑', 0, 50, 104, '#ffd23f'); ui.restore(); }
export function ui(A, s, t) { for (const it of s.ui || []) { const t0 = A.wt(s, it.at) + (it.d || 0); if (t < t0 - 0.02 || (it.until && t > A.wt(s, it.until))) continue;
  if (it.type === 'post') post(A, it, t0, t); else if (it.type === 'count') count(A, it, t0, t); else if (it.type === 'mini') mini(A, it, t0, t, s);
  else if (it.type === 'filtre') { const i = Math.min(2, Math.floor((t - t0) / 0.42)), f = FILTRES[i]; A.ui.fillStyle = f[1]; A.ui.fillRect(0, 0, A.W, A.H);
    A.glass(A.W / 2 - 300, 200, 600, 130, 65); A.txt('Filtre : ' + f[0], A.W / 2, 267, 50, '#fff', 800, 'center'); }
  else if (it.type === 'teinte') { A.ui.fillStyle = it.col; A.ui.fillRect(0, 0, A.W, A.H); } } }
export const CAST = { reine: { kind: 'girl', o: REINE }, copie: { kind: 'girl', o: COPIE } };
