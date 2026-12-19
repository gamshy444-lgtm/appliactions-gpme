// Épisode 7 — « Ma meilleure amie a volé mon mec, j'ai volé son mariage » : casting, tenues, décors. Mise en scène et caméras : episode.json (kit commun).
// Hook testé : le GRAND ÉCRAN du mariage (leurs messages affichés devant la salle) + titre « J'AI MIS ÇA SUR LE GRAND ÉCRAN… », puis la ville (DA).
// Reine (Cookie, témoin) : robe longue sequins noir de jais, ourlet plumes blanches au sol, gants opéra blancs, ceinture strass, collier diamants, mini-sac argent.
// Shaïna (la mariée, même perso que l'ép. 1) : robe longue satin blanc perle, col Bardot, bouquet. Ryan : smoking ivoire, chemise blanche, broche diamant, montre.
// Sa daronne : robe longue satin émeraude, col Bardot (elle s'évanouit). Invités (kit). Décors : cité, chambre, salle « Mariage » + grand écran.
import * as K from '../engine/epkit.js';
import { SHAINA } from '../ep01/ep.js';
export const REINE = { skin: '#c68a5a', nails: '#f4efe8', nailsMetal: 0.2, earrings: 'diamond',
  face: { lips: ['#b0203a', '#701020', '#300408'], shadow: 'rgba(120,120,150,0.55)', shine: 'rgba(240,240,255,0.8)', glitter: 1 },
  outfit: { type: 'dress', sequin: 1, long: 1, color: '#1a1a22', glow: '#c8d0ff', feathers: '#ffffff', gloves: '#f6f4f0', necklace: 1, bag: '#d9dce4', straps: false, shoe: '#d9dce4' , boa: '#ffffff'} };
const RYAN = { skin: '#8a5a3c', seed: 73, tipColor: '#1a1a1a', outfit: { jacket: '#f4efe6', jacketSheen: '#ffffff', shirt: '#f4f4f2', pants: '#16161a', pin: true, pearls: false, watch: true, shoes: 'chunky', shoeAccent: '#16161a' } };
const DARONNE = { skin: '#c08a60', nailLen: 0.4, nails: '#0f6a4a', nailsMetal: 0.2, earrings: 'hoop',
  face: { lips: ['#a8465a', '#7a2a3a', '#4a1420'], shadow: 'rgba(60,140,110,0.45)', shine: 'rgba(255,225,205,0.6)' },
  hair: { style: 'bun', color: '#1c110b', seed: 47 },
  outfit: { type: 'dress', long: 1, color: '#0f6a4a', sheen: '#5ac8a0', bardot: '#0f6a4a', necklace: 1, straps: false, shoe: '#0f6a4a' } };
const MSGS = [[0, 'il est parti ? 🤫'], [1, 'oui viens bb'], [0, 'elle se doute de rien 😂'], [1, 'ton canapé > le sien'], [0, '❤️❤️❤️']];
export const hiColor = K.stdHi(['SHA', 'RYAN']);
const X = { Q: { cite: 'reineCite', chambre: 'reineCh', mariage: 'reineM' } };
export function build(A) {
  const { buildSet, mk, makeGirl, makeBoy } = A;
  buildSet('cite', (g) => { const r = mk('reineCite', makeGirl(REINE)); r.scale.setScalar(1.15); A.citeSet(g, r); });
  buildSet('chambre', (g) => { A.chambreReine(g, {}); g.add(mk('reineCh', makeGirl(REINE))); A.attachPhone(A.C.reineCh); }, K.STD_SETS.chambre);
  buildSet('mariage', (g) => { A.salleFete(g, { neon: 'Mariage', neonCol: '#ffd98a', initials: 'S ♥ R', curtain: '#f6efe6', curtain2: '#e2d3bf', balloons: ['#ffffff', '#f6ecd9', '#e8c27a', '#fbe3e8'], archW: 1.9, archY: 3.6 });
    const sc = A.grandEcran(g, MSGS); sc.position.y = 5.0; g.children[g.children.length - 1].position.y = 5.0;
    const s = mk('shaina', makeGirl(SHAINA)); s.position.set(-1.0, 0, -2.0); s.rotation.y = 0.2; s.userData.ry = 0.2; g.add(s); A.bouquet(s.userData.arms[1].hand);
    const r = mk('ryan', makeBoy(RYAN)); r.position.set(1.0, 0, -2.1); r.rotation.y = -0.2; r.userData.ry = -0.2; g.add(r);
    const d = mk('daronne', makeGirl(DARONNE)); d.position.set(-1.3, 0, 1.3); d.rotation.y = 0.35; d.userData.ry = 0.35; g.add(d);
    const q = mk('reineM', makeGirl(REINE)); q.position.set(2.6, 0, 1.0); q.rotation.y = -0.45; q.userData.ry = -0.45; g.add(q);
    K.guests(A, g, 6, [[-3.8, -1.8, 0.45], [-4.8, 0.2, 0.6], [2.9, -0.9, -0.45], [4.3, 0.6, -0.6], [-2.4, -3.6, 0.3], [1.7, -3.3, -0.3]]); g.userData.hideable = ['reineM']; }, { night: true, hemi: 0.6, sun: 0.55, sunCol: '#ffe2bd', exposure: 1.2, bloom: 0.5, warm: 0.02 });
}
export function frame(A, s, t, lt) { K.frame(A, s, t, lt, X);
  const d = A.C.daronne; if (!d) return; d.rotation.x = 0; d.rotation.z = 0; d.position.y = 0;
  if (s.faint !== undefined && t >= s.faint) { const k = A.ease(Math.min(1, (t - s.faint) / 0.55)); d.rotation.z = -1.42 * k; d.rotation.x = -0.12 * k; d.position.z = 1.3; d.position.x = -1.3 + 0.2 * k; } else { d.position.z = 1.3; d.position.x = -1.3; } }
export const cam = K.cam;
export const CAST = { reine: { kind: 'girl', o: REINE }, shaina: { kind: 'girl', o: SHAINA }, ryan: { kind: 'boy', o: RYAN }, daronne: { kind: 'girl', o: DARONNE } };
