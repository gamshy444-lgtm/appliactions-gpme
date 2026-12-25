// Épisode 4 — « La meuf de mon frère au couscous du vendredi » : casting, tenues, décors. Mise en scène et caméras : episode.json (kit commun).
// Hook testé : la PREUVE en plongée (capture imprimée posée dans l'assiette) + titre « J'AI POSÉ ÇA DANS SON ASSIETTE… », puis la ville (DA).
// Reine (Cookie) : mini-robe sequins champagne doré, ourlet plumes noires, gants opéra noirs, collier diamants, mini-sac noir, talons dorés.
// Kelly (« trop parfaite ») : robe longue satin bleu ciel, col Bardot, collier, mini-sac blanc. Bilal : veste satin olive, tee blanc, cargo crème, chunky, perles.
// La daronne : robe longue satin bordeaux, col Bardot, ceinture strass, collier. Boîte de nuit : 4 mecs autour de Kelly (néon VIP).
import * as K from '../engine/epkit.js';
export const REINE = { skin: '#c68a5a', nails: '#0c0c0e', nailsMetal: 0.4, earrings: 'diamond',
  face: { lips: ['#b8455a', '#7a1f30', '#3a0a14'], shadow: 'rgba(200,160,90,0.6)', shine: 'rgba(255,236,200,0.8)', glitter: 1 },
  outfit: { type: 'dress', sequin: 1, color: '#d9b26a', glow: '#fff0c8', feathers: '#141414', gloves: '#0c0c0e', necklace: 1, bag: '#0c0c0e', straps: false, shoe: '#d9b26a' , boa: '#141414'} };
export const KELLY = { skin: '#e0b08a', nailLen: 0.6, nails: '#f6d6e0', nailsMetal: 0.1, earrings: 'drop', stone: '#9ad0ff',
  face: { iris: ['#6a8ab0', '#2a3a58'], lips: ['#e0909a', '#b8606a', '#6a3038'], shadow: 'rgba(140,180,230,0.5)', shine: 'rgba(255,240,230,0.7)', blush: 'rgba(255,140,150,0.35)' },
  hair: { style: 'curls', color: '#8a5a2a', tones: ['#a8743c', '#c8955a', '#e0b070', '#6a4020', '#d9a860'], seed: 23 },
  outfit: { type: 'dress', long: 1, color: '#bcd6f2', sheen: '#f2f8ff', bardot: '#bcd6f2', necklace: 1, bag: '#ffffff', straps: false, shoe: '#bcd6f2' } };
export const DARONNE = { skin: '#b98058', nailLen: 0.4, nails: '#7a1f3d', nailsMetal: 0.2, earrings: 'hoop',
  face: { lips: ['#a8465a', '#7a2a3a', '#4a1420'], shadow: 'rgba(160,90,110,0.45)', shine: 'rgba(255,225,205,0.6)' },
  hair: { style: 'bun', color: '#1c110b', seed: 47 },
  outfit: { type: 'dress', long: 1, color: '#7a1f3d', sheen: '#d0607a', bardot: '#7a1f3d', strassBelt: 1, necklace: 1, straps: false, shoe: '#7a1f3d' } };
const BILAL = { skin: '#9a6440', seed: 61, tipColor: '#1a1a1a', outfit: { jacket: '#3a4630', jacketSheen: '#8a9a6a', shirt: '#f4f4f2', pants: '#e9e2d6', cargo: 1, wide: 1, shoes: 'chunky', shoeAccent: '#3a4630', pearls: true, watch: true } };
const MECS = [
  ['b', { skin: '#6e4430', seed: 7, tipColor: '#1a1a1a', outfit: { jacket: '#151515', jacketLeather: 1, shirt: '#ffffff', pants: '#222', pearls: false, watch: true } }],
  ['b', { skin: '#9a6440', seed: 19, hair: 'cornrows', outfit: { jacket: '#1b2a4a', jacketSheen: '#4a6aa0', shirt: '#f4f4f2', pants: '#141416', pearls: true, watch: true } }],
  ['b', { skin: '#c08a60', seed: 27, tipColor: '#d8b36a', outfit: { jacket: '#e9e2d6', shirt: '#111', pants: '#e9e2d6', pearls: true, watch: false } }],
  ['b', { skin: '#5e3a28', seed: 44, hair: 'cornrows', outfit: { jacket: '#5a0f1e', jacketSheen: '#c0405a', shirt: '#111', pants: '#141416', wide: 1, shoes: 'chunky', pearls: false } }]];
const MSPOTS = [[-2.2, 0.4, 0.5], [2.2, 0.4, -0.5], [-1.4, -1.6, 0.3], [1.4, -1.7, -0.3]];
export const hiColor = K.stdHi(['KELLY', 'BILAL']);
const X = { Q: { cite: 'reineCite', chambre: 'reineCh', salle: 'reineS' } };
export function build(A) {
  const { buildSet, mk, makeGirl, makeBoy } = A;
  buildSet('cite', (g) => { const r = mk('reineCite', makeGirl(REINE)); r.scale.setScalar(1.15); A.citeSet(g, r); });
  buildSet('salle', (g) => { A.salleManger(g, { paper: 2, plateZ: -0.75 });
    const P = [['daronne', makeGirl(DARONNE), -2.25, 0.15], ['bilal', makeBoy(BILAL), -0.75, 0.05], ['kelly', makeGirl(KELLY), 0.75, -0.05], ['reineS', makeGirl(REINE), 2.25, -0.15]];
    for (const [n, c, x, ry] of P) { mk(n, c); c.position.set(x, 0, -2.7); c.rotation.y = ry; c.userData.ry = ry; g.add(c); }
    g.userData.hideable = ['daronne', 'bilal', 'kelly', 'reineS']; }, { hemi: 0.62, sun: 0.6, sunCol: '#ffe2c0', exposure: 1.15, bloom: 0.55, warm: 0.03 });
  buildSet('chambre', (g) => { A.chambreReine(g, {}); g.add(mk('reineCh', makeGirl(REINE))); A.attachPhone(A.C.reineCh); }, K.STD_SETS.chambre);
  buildSet('boite', (g) => { A.salleFete(g, { neon: 'VIP', neonCol: '#b06aff', initials: '♛ VIP ♛', curtain: '#2a1640', curtain2: '#1a0e2a', balloons: ['#b06aff', '#1a1a1a', '#e8c27a', '#ff5fb7'] });
    const k = mk('kellyB', makeGirl(KELLY)); k.position.set(0, 0, 0.4); g.add(k); K.guests(A, g, 4, MSPOTS, MECS); }, { night: true, hemi: 0.45, sun: 0.4, sunCol: '#d8b0ff', exposure: 1.15, bloom: 0.85 });
}
export function frame(A, s, t, lt) { K.frame(A, s, t, lt, X); }
export const cam = K.cam;
export const CAST = { reine: { kind: 'girl', o: REINE }, kelly: { kind: 'girl', o: KELLY }, daronne: { kind: 'girl', o: DARONNE }, bilal: { kind: 'boy', o: BILAL } };
