// Épisode 15 — « J'ai volé son mariage », partie 2 : Shaïna fonce sur Cookie, Ryan déclare sa flamme au micro, Shaïna est enceinte… et le TÉMOIN devient tout blanc.
import { K, REINE_NOIRE as REINE, RYAN as RYAN0, put } from '../engine/cast.js';
import { SHAINA } from '../ep01/ep.js';
export { REINE };
const RYAN = { ...RYAN0, outfit: { ...RYAN0.outfit, jacket: '#f4efe6', jacketSheen: '#ffffff', shirt: '#f4f4f2' } };   // smoking ivoire de l'ép. 7
const TEMOIN = { skin: '#9a6440', seed: 19, hair: 'cornrows', outfit: { jacket: '#1b2a4a', jacketSheen: '#4a6aa0', shirt: '#f4f4f2', pants: '#141416', pearls: false, watch: true } };
const BLANC = { ...TEMOIN, skin: '#ece6e0' };
const DARONNE = { skin: '#c08a60', nailLen: 0.4, nails: '#0f6a4a', nailsMetal: 0.2, earrings: 'hoop', face: { lips: ['#a8465a', '#7a2a3a', '#4a1420'], shadow: 'rgba(60,140,110,0.45)', shine: 'rgba(255,225,205,0.6)' },
  hair: { style: 'bun', color: '#1c110b', seed: 47 }, outfit: { type: 'dress', long: 1, color: '#0f6a4a', sheen: '#5ac8a0', bardot: '#0f6a4a', necklace: 1, straps: false, shoe: '#0f6a4a' } };
export const hiColor = (w) => /CONNASSE|BÂTARD|MERDE|ENCEINTE|BIP/.test(w) ? '#ff2d55' : /CLOCK|PERIOD|SUIVANT|RÈGLES/.test(w) ? '#ffd23f' : /RYAN|SHAÏNA|TÉMOIN|BÉBÉ/.test(w) ? '#7ad7ff' : null;
const X = { Q: { mariage: 'reineM', chambre: 'reineCh' } };
export function build(A) {
  const { buildSet } = A;
  buildSet('mariage', (g) => { A.salleFete(g, { neon: 'Mariage', neonCol: '#ffd98a', initials: 'S ♥ R', curtain: '#f6efe6', curtain2: '#e2d3bf', balloons: ['#ffffff', '#f6ecd9', '#e8c27a', '#fbe3e8'] });
    put(A, g, 'reineM', REINE, 1.3, 1.4, -0.35); put(A, g, 'shaina', SHAINA, -1.3, 1.2, 0.4); put(A, g, 'ryan', RYAN, 0.1, -1.4, 0, { boy: 1 });
    put(A, g, 'temoin', TEMOIN, 3.0, -0.8, -0.4, { boy: 1 }); put(A, g, 'temoinB', BLANC, 3.0, -0.8, -0.4, { boy: 1 });
    const d = put(A, g, 'daronne', DARONNE, -3.0, 2.6, 0.2); d.rotation.z = -1.42;
    K.guests(A, g, 5, [[-3.8, -1.8, 0.45], [-4.8, 0.2, 0.6], [4.6, -2.0, -0.6], [5.2, 0.6, -0.7], [-2.2, -3.4, 0.3]]); }, { ...K.STD_SETS.fete, bloom: 0.5 });
  buildSet('chambre', (g) => { A.chambreReine(g, {}); put(A, g, 'reineCh', REINE); }, K.STD_SETS.chambre);
}
export function frame(A, s, t, lt) { K.frame(A, s, t, lt, X); const d = A.C.daronne; d.visible = !!s.sol; d.rotation.z = -1.42; d.position.y = 0.35;
  const pale = s.pale !== undefined && t >= A.wt(s, s.pale) - 0.05; A.C.temoin.visible = !pale; A.C.temoinB.visible = pale; if (s.solo) for (const n of ['reineM', 'shaina', 'ryan']) A.C[n].visible = s.solo.includes(n); else for (const n of ['reineM', 'shaina', 'ryan']) A.C[n].visible = true; }
export const cam = K.cam;
export const CAST = { reine: { kind: 'girl', o: REINE }, shaina: { kind: 'girl', o: SHAINA }, ryan: { kind: 'boy', o: RYAN }, temoin: { kind: 'boy', o: TEMOIN }, blanc: { kind: 'boy', o: BLANC } };
