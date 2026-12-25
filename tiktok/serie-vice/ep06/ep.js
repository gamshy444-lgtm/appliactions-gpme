// Épisode 6 — « La cagnotte des 20 ans de Sabrina » : casting, tenues, décors. Mise en scène et caméras : episode.json (kit commun).
// Hook testé : le COMPTEUR D'ARGENT (carte cagnotte qui monte à 800 €) + titre « 800 € DE CAGNOTTE… ELLE AURA UN TICKET DE BUS », puis la ville (DA).
// Reine (Cookie) : mini-robe sequins vert émeraude, ourlet plumes blanches, gants opéra blancs, collier diamants, mini-sac blanc, talons émeraude.
// Sabrina (20 ans) : robe longue satin lilas, col Bardot, ceinture strass, collier. Invités de la fête (kit). Décors : cité, chambre, fenêtre de nuit, salle « 20 ans ».
import * as K from '../engine/epkit.js';
export const REINE = { skin: '#c68a5a', nails: '#ffffff', nailsMetal: 0.2, earrings: 'diamond',
  face: { lips: ['#c8406a', '#8a1a40', '#4a0a20'], shadow: 'rgba(40,170,120,0.5)', shine: 'rgba(220,255,240,0.8)', glitter: 1 },
  outfit: { type: 'dress', sequin: 1, color: '#0f8a5f', glow: '#c8ffe6', feathers: '#ffffff', gloves: '#f6f4f0', necklace: 1, bag: '#ffffff', straps: false, shoe: '#0f8a5f' , boa: '#ffffff'} };
export const SABRINA = { skin: '#cf9a74', nailLen: 0.8, nails: '#c9a7e8', nailsMetal: 0.2, earrings: 'drop', stone: '#c9a7e8',
  face: { iris: ['#7a5a3a', '#2a1a0a'], lips: ['#d98a9a', '#b0607a', '#6a3044'], shadow: 'rgba(180,140,230,0.55)', shine: 'rgba(255,235,250,0.7)', blush: 'rgba(255,140,160,0.35)' },
  hair: { style: 'bun', color: '#24140a', seed: 38 },
  outfit: { type: 'dress', long: 1, color: '#c9a7e8', sheen: '#f3e8ff', bardot: '#c9a7e8', strassBelt: 1, necklace: 1, straps: false, shoe: '#c9a7e8' } };
export const hiColor = K.stdHi(['SABRINA']);
const X = { Q: { cite: 'reineCite', chambre: 'reineCh', fete: 'reineF' } };
export function build(A) {
  const { buildSet, mk, makeGirl } = A;
  buildSet('cite', (g) => { const r = mk('reineCite', makeGirl(REINE)); r.scale.setScalar(1.15); A.citeSet(g, r); });
  buildSet('chambre', (g) => { A.chambreReine(g, {}); g.add(mk('reineCh', makeGirl(REINE))); A.attachPhone(A.C.reineCh); }, K.STD_SETS.chambre);
  buildSet('fenetre', (g) => { g.add(A.windowScene(true)); g.add(A.sky('#1a0f2e')); const e = mk('sabW', makeGirl(SABRINA)); e.position.set(0, 1.03, -1.2); g.add(e); A.attachPhone(e); }, { night: true, bloom: 0.3, hemi: 0.75, sun: 0.8, sunCol: '#ffe0c8', exposure: 1.4 });
  buildSet('fete', (g) => { A.salleFete(g, { neon: 'Sabrina 20', neonCol: '#c9a7e8', initials: '♛ 20 ♛', curtain: '#f3eaf7', curtain2: '#dccbe8', balloons: ['#c9a7e8', '#ffffff', '#e8c27a', '#9fd2c8'] });
    const q = mk('reineF', makeGirl(REINE)); q.position.set(-1.1, 0, 0.6); q.rotation.y = 0.35; q.userData.ry = 0.35; g.add(q);
    const sb = mk('sabF', makeGirl(SABRINA)); sb.position.set(1.1, 0, 0.4); sb.rotation.y = -0.35; sb.userData.ry = -0.35; g.add(sb); K.guests(A, g); }, K.STD_SETS.fete);
}
export function frame(A, s, t, lt) { K.frame(A, s, t, lt, X); }
export const cam = K.cam;
export const CAST = { reine: { kind: 'girl', o: REINE }, sabrina: { kind: 'girl', o: SABRINA } };
