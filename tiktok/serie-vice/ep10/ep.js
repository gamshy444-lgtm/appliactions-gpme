// Épisode 10 — « Dubaï… Leclerc » : Lina poste « Dubaï », Cookie zoome sur ses lunettes → reflet du logo Leclerc.
import { K, REINE_VERTE as REINE, KENZA, LINA, ROLANDE, put, LIGHT } from '../engine/cast.js';
export { REINE };
export const hiColor = K.stdHi(['LINA', 'KENZA', 'DUBAÏ', 'LECLERC', 'ROLANDE']);
const X = { Q: { cite: 'reineCite', chambre: 'reineCh' } };
export function build(A) {
  const { buildSet, mk, makeGirl } = A;
  buildSet('cite', (g) => { const r = mk('reineCite', makeGirl(REINE)); r.scale.setScalar(1.15); A.citeSet(g, r); });
  buildSet('chambre', (g) => { A.chambreReine(g, {}); g.add(mk('reineCh', makeGirl(REINE))); A.attachPhone(A.C.reineCh); }, K.STD_SETS.chambre);
  buildSet('fenetre', (g) => { g.add(A.windowScene(true)); g.add(A.sky('#ff9a5a')); const e = put(A, g, 'linaW', LINA, 0, -1.2, 0, { phone: 1 }); e.position.y = 1.03; }, { ...LIGHT.fenetre, night: false, exposure: 1.3 });
  buildSet('fete', (g) => { A.salleFete(g, { neon: 'Kenza', neonCol: '#ff8ac0', curtain: '#fbe6f0', curtain2: '#f0cfe0', balloons: ['#ff8ac0', '#ffffff', '#e8c27a'] }); put(A, g, 'kenzaF', KENZA, 0, 0.4, 0); }, K.STD_SETS.fete);
  buildSet('palier', (g) => { A.palier(g, { num: 'B', wall: '#e2e8f0' }); put(A, g, 'rolandeP', ROLANDE, 0, 0.2, 0); }, LIGHT.palier);
}
export function frame(A, s, t, lt) { K.frame(A, s, t, lt, X); }
export const cam = K.cam;
export const CAST = { reine: { kind: 'girl', o: REINE }, lina: { kind: 'girl', o: LINA }, kenza: { kind: 'girl', o: KENZA }, rolande: { kind: 'girl', o: ROLANDE } };
