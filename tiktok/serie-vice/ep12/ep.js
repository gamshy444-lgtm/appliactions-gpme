// Épisode 12 — « Snap Map » : Cookie ment (« je dors chez Kenza »), soirée de l'année… la porte s'ouvre : sa mère, avec les samoussas.
import { K, REINE_NOIRE as REINE, KENZA, DARONNE, put } from '../engine/cast.js';
export { REINE };
export const hiColor = K.stdHi(['KENZA', 'MAMAN', 'SNAP', 'SAMOUSSA', 'ZINZIN']);
const X = { Q: { cite: 'reineCite', fete: 'reineF' } };
export function build(A) {
  const { buildSet, mk, makeGirl } = A;
  buildSet('cite', (g) => { const r = mk('reineCite', makeGirl(REINE)); r.scale.setScalar(1.15); A.citeSet(g, r); });
  buildSet('fete', (g) => { A.salleFete(g, { neon: 'Soirée 🪩', neonCol: '#b04aff', curtain: '#2a1a3a', curtain2: '#1a1028', balloons: ['#b04aff', '#ff5fb7', '#7ad7ff', '#ffffff'] });
    put(A, g, 'reineF', REINE, -0.2, 0.6, 0.1); put(A, g, 'kenzaF', KENZA, 1.6, 0.2, -0.4, { phone: 1 }); put(A, g, 'mamanF', DARONNE, 5.6, 4.2, -1.0); g.userData.hideable = ['mamanF']; K.guests(A, g, 6, K.SPOTS, K.GUESTS.map(([k, o], i) => i === 4 ? [k, { ...o, outfit: { ...o.outfit, color: '#f0d27a', bardot: '#f0d27a', sheen: '#fff4cc', shoe: '#f0d27a' } }] : [k, o])); }, { ...K.STD_SETS.fete, bloom: 0.85 });
}
export function frame(A, s, t, lt) { K.frame(A, s, t, lt, X); }
export const cam = K.cam;
export const CAST = { reine: { kind: 'girl', o: REINE }, kenza: { kind: 'girl', o: KENZA }, maman: { kind: 'girl', o: DARONNE } };
