// Épisode 13 — « Le clip au parking » (underground) : Zeko tourne son clip, Cookie « 2 secondes » derrière… son talon casse, la chaussure vole dans la caméra → 500 000 vues.
import { K, REINE as R0, KENZA, ZEKO, put, parking, LIGHT } from '../engine/cast.js';
export const REINE = { ...R0, outfit: { ...R0.outfit, heels: '#e0408a' } };
export const hiColor = K.stdHi(['ZEKO', 'KENZA', 'CLIP', 'UNDERGROUND', 'ZINZIN']);
const X = { Q: { cite: 'reineCite', parking: 'reineP', chambre: 'reineCh' } };
export function build(A) {
  const { buildSet, mk, makeGirl } = A;
  buildSet('cite', (g) => { const r = mk('reineCite', makeGirl(REINE)); r.scale.setScalar(1.15); A.citeSet(g, r); });
  buildSet('chambre', (g) => { A.chambreReine(g, {}); g.add(mk('reineCh', makeGirl(REINE))); A.attachPhone(A.C.reineCh); }, K.STD_SETS.chambre);
  buildSet('parking', (g) => { parking(A, g, '#111114');
    put(A, g, 'zekoP', ZEKO, 0.6, 1.4, -0.15, { boy: 1 }); put(A, g, 'reineP', REINE, -2.4, 0.4, 0.25); put(A, g, 'kenzaP', KENZA, -4.6, 2.0, 0.6);
    const tri = new A.THREE.Group(); tri.position.set(0.2, 3.2, 6.2); tri.rotation.y = Math.PI; A.cameraProp(tri); g.add(tri); }, { ...LIGHT.day, hemi: 0.55, sun: 0.7, sunCol: '#ffc890', exposure: 1.1 });
}
export function frame(A, s, t, lt) { K.frame(A, s, t, lt, X); }
export const cam = K.cam;
export const CAST = { reine: { kind: 'girl', o: REINE }, zeko: { kind: 'boy', o: ZEKO }, kenza: { kind: 'girl', o: KENZA } };
