// Épisode 11 — « Mes règles (Partie 2) » : Sabrina poste une story avec Ryan au grec ; Cookie débarque avec toute la cité… Ryan : « on est jamais sortis ensemble ».
import { K, REINE_BLEUE as REINE, KENZA, SABRINA, RYAN, ROLANDE, put, LIGHT } from '../engine/cast.js';
export { REINE };
export const hiColor = K.stdHi(['SABRINA', 'RYAN', 'KENZA', 'GREC', 'RÈGLE', 'ROLANDE']);
const X = { Q: { cite: 'reineCite', chambre: 'reineCh', grec: 'reineG' } };
export function build(A) {
  const { buildSet, mk, makeGirl } = A;
  buildSet('cite', (g) => { const r = mk('reineCite', makeGirl(REINE)); r.scale.setScalar(1.15); A.citeSet(g, r); });
  buildSet('chambre', (g) => { A.chambreReine(g, {}); g.add(mk('reineCh', makeGirl(REINE))); A.attachPhone(A.C.reineCh); }, K.STD_SETS.chambre);
  buildSet('fenetre', (g) => { g.add(A.windowScene(true)); g.add(A.sky('#1a0f2e')); const e = put(A, g, 'sabW', SABRINA, 0, -1.2, 0, { phone: 1 }); e.position.y = 1.03; }, LIGHT.fenetre);
  buildSet('grec', (g) => { A.salleFete(g, { neon: 'Le Grec 🥙', neonCol: '#ffb02e', curtain: '#f3e2c7', curtain2: '#e0c8a0', balloons: ['#ffb02e', '#ffffff', '#e8c27a'] });
    put(A, g, 'sabG', SABRINA, 1.7, -0.6, -0.3); put(A, g, 'ryanG', RYAN, 0.4, -0.9, 0.1, { boy: 1 });
    put(A, g, 'reineG', REINE, -1.6, 0.9, 0.5); put(A, g, 'rolandeG', ROLANDE, -3.4, -0.4, 0.5); put(A, g, 'kenzaG', KENZA, 3.0, 1.0, -0.35); K.guests(A, g); }, { ...K.STD_SETS.fete, bloom: 0.4, exposure: 1.08 });
}
export function frame(A, s, t, lt) { K.frame(A, s, t, lt, X); }
export const cam = K.cam;
export const CAST = { reine: { kind: 'girl', o: REINE }, sabrina: { kind: 'girl', o: SABRINA }, ryan: { kind: 'boy', o: RYAN }, kenza: { kind: 'girl', o: KENZA }, rolande: { kind: 'girl', o: ROLANDE } };
