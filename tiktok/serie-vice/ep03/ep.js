// Épisode 3 — « Ma meilleure amie jalouse et la boîte de photos » : casting, tenues, décors. Mise en scène et caméras : episode.json (kit commun).
// Hook testé : l'objet mystère (la boîte rose devant la porte) + titre « ELLE A LAISSÉ ÇA DEVANT MA PORTE… », puis la ville (DA).
// Reine (Cookie) — ses 20 ans : mini-robe sequins fuchsia, ourlet plumes rose poudré, gants opéra rose pâle, ceinture strass, collier diamants, mini-sac blanc, talons fuchsia.
// Eva (métisse, la jalouse) : mini-robe satin lilas, col Bardot satin, ceinture strass, collier, mini-sac blanc (la doudoune faisait « pneus empilés » : abandonnée).
import * as K from '../engine/epkit.js';
export const REINE = { skin: '#c68a5a', nails: '#ff3d9a', nailsMetal: 0.3, earrings: 'diamond',
  face: { lips: ['#ff4f9a', '#c0266a', '#6a0a30'], shadow: 'rgba(230,90,160,0.55)', shine: 'rgba(255,220,240,0.75)', glitter: 1 },
  outfit: { type: 'dress', sequin: 1, color: '#ff3d9a', glow: '#ffd0e8', feathers: '#ffc2dd', gloves: '#ffe3f0', necklace: 1, bag: '#ffffff', straps: false, shoe: '#ff3d9a' , boa: '#ffc2dd'} };
export const EVA = { skin: '#d6a07a', nailLen: 0.7, nails: '#c9a7e8', nailsMetal: 0.2, earrings: 'hoop',
  face: { iris: ['#7a9a4a', '#3a4a18'], lips: ['#d9907e', '#b0665a', '#6a3a30'], freckles: 1, shadow: 'rgba(160,120,200,0.55)', shine: 'rgba(255,230,205,0.6)', blush: 'rgba(255,130,130,0.3)' },
  hair: { style: 'curls', color: '#5a3418', tones: ['#6a3e1e', '#8a5428', '#a86e34', '#4a2a12', '#c08a48'], seed: 88 },
  outfit: { type: 'dress', color: '#b89ae0', sheen: '#efe4ff', bardot: '#b89ae0', strassBelt: 1, necklace: 1, bag: '#ffffff', straps: false, shoe: '#b89ae0' } };
export const hiColor = K.stdHi(['EVA']);
const X = { Q: { cite: 'reineCite', chambre: 'reineCh', fete: 'reineF' } };
export function build(A) {
  const { buildSet, mk, makeGirl } = A;
  buildSet('cite', (g) => { const r = mk('reineCite', makeGirl(REINE)); r.scale.setScalar(1.15); A.citeSet(g, r); });
  buildSet('palier', (g) => { A.palier(g, { box: 1, num: '20' }); const e = mk('evaP', makeGirl(EVA)); e.position.set(-1.2, 0, -0.6); g.add(e); g.userData.hideable = ['evaP']; }, { hemi: 0.55, sun: 0.45, sunCol: '#ffe2c0', exposure: 1.12, bloom: 0.55 });
  buildSet('chambre', (g) => { A.chambreReine(g, {}); g.add(mk('reineCh', makeGirl(REINE))); A.attachPhone(A.C.reineCh); }, K.STD_SETS.chambre);
  buildSet('fenetre', (g) => { g.add(A.windowScene(true)); g.add(A.sky('#1a0f2e')); const e = mk('evaW', makeGirl({ ...EVA, angryTex: 1 })); e.position.set(0, 1.03, -1.2); g.add(e); A.attachPhone(e); }, { night: true, bloom: 0.3, hemi: 0.75, sun: 0.8, sunCol: '#ffe0c8', exposure: 1.4 });
  buildSet('fete', (g) => { A.salleFete(g, { neon: '20 ans', neonCol: '#ff5fb7', initials: '♛ 20 ♛', curtain: '#f7e4ee', curtain2: '#e8c8d8', balloons: ['#ff7ab8', '#ffffff', '#e8c27a', '#ffc2dd'] });
    g.add(mk('reineF', makeGirl(REINE))); A.C.reineF.position.set(0, 0, 0.6); K.guests(A, g); }, K.STD_SETS.fete);
}
export function frame(A, s, t, lt) { K.frame(A, s, t, lt, X); if (s.set === 'fenetre') { const P = A.C.evaW.userData; P.tex = P.texAngry || P.tex; } }
export const cam = K.cam;
export const CAST = { reine: { kind: 'girl', o: REINE }, eva: { kind: 'girl', o: EVA } };
