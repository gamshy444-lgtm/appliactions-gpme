// Épisode 5 — « Lina, Momo et la règle entre copines » : casting, tenues, décors. Mise en scène et caméras : episode.json (kit commun).
// Hook testé : l'APPEL ENTRANT (carte d'appel « Momo » qui sonne) + titre « IL M'A APPELÉE… J'AI TOUT DIT. », puis la ville (DA).
// Reine (Cookie) : total look rouge à lèvres — mini-robe sequins rouge, ourlet plumes + boa rouge vif, gants opéra noirs (les gants rouges faisaient « bras en plastique »), collier diamants, mini-sac blanc, talons rouges.
// Lina : robe satin rose bonbon, col Bardot, ceinture strass, collier, ongles XXL (payés par Momo). Momo : teddy varsity marine/blanc, tee blanc, pantalon crème, chunky.
// L'autre mec : cuir noir, chemise blanche. Décors : cité, chambre reine, salon beauté (marbre + miroir doré), resto/club « VIP », fenêtre de nuit (Momo au téléphone).
import * as K from '../engine/epkit.js';
export const REINE = { skin: '#c68a5a', nails: '#0c0c0e', nailsMetal: 0.4, earrings: 'diamond',
  face: { lips: ['#e0213a', '#a80e22', '#4a0610'], shadow: 'rgba(200,60,70,0.55)', shine: 'rgba(255,220,220,0.8)', glitter: 1 },
  outfit: { type: 'dress', sequin: 1, color: '#d4142a', glow: '#ffd0d0', feathers: '#e8233c', gloves: '#0c0c0e', necklace: 1, bag: '#ffffff', straps: false, shoe: '#d4142a' , boa: '#e8233c'} };
export const LINA = { skin: '#d9a47c', nailLen: 1.2, nails: '#ff8ac0', nailsMetal: 0.3, earrings: 'hoop',
  face: { iris: ['#8a6a3a', '#3a2610'], lips: ['#e8909e', '#c0607a', '#7a3044'], shadow: 'rgba(255,120,180,0.55)', shine: 'rgba(255,230,240,0.75)', blush: 'rgba(255,130,150,0.35)' },
  hair: { style: 'curls', color: '#2a170c', tones: ['#3a2010', '#5a3418', '#7a4a22', '#24140a', '#8a5a2a'], seed: 54 },
  outfit: { type: 'dress', color: '#ff8ac0', sheen: '#ffe0ef', bardot: '#ff8ac0', strassBelt: 1, necklace: 1, bag: '#ffffff', straps: false, shoe: '#ff8ac0' } };
const MOMO = { skin: '#7a4a30', seed: 66, tipColor: '#1a1a1a', outfit: { varsity: 1, vBody: '#0f2a5a', vRib: '#0f2a5a', vStripe: '#ffffff', letter: 'M', shirt: '#f4f4f2', pants: '#e9e2d6', wide: 1, shoes: 'chunky', shoeAccent: '#0f2a5a', pearls: false, watch: true } };
const AUTRE = { skin: '#c08a60', seed: 27, tipColor: '#d8b36a', outfit: { jacket: '#151515', jacketLeather: 1, shirt: '#ffffff', pants: '#222', pearls: true, watch: true } };
export const hiColor = K.stdHi(['LINA', 'MOMO']);
const X = { Q: { cite: 'reineCite', chambre: 'reineCh' } };
export function build(A) {
  const { buildSet, mk, makeGirl, makeBoy } = A;
  buildSet('cite', (g) => { const r = mk('reineCite', makeGirl(REINE)); r.scale.setScalar(1.15); A.citeSet(g, r); });
  buildSet('chambre', (g) => { A.chambreReine(g, {}); g.add(mk('reineCh', makeGirl(REINE))); A.attachPhone(A.C.reineCh); }, K.STD_SETS.chambre);
  buildSet('salon', (g) => { A.toilettes(g); const l = mk('linaS', makeGirl(LINA)); l.position.set(0, 0, 0.4); g.add(l); }, { hemi: 0.7, sun: 0.65, sunCol: '#ffe6d0', exposure: 1.25, bloom: 0.3 });
  buildSet('club', (g) => { A.salleFete(g, { neon: 'VIP', neonCol: '#ff2d55', initials: '♛ VIP ♛', curtain: '#3a0a14', curtain2: '#22060c', balloons: ['#ff2d55', '#1a1a1a', '#e8c27a', '#ffffff'], archW: 1.7 });
    const l = mk('linaC', makeGirl(LINA)); l.position.set(-0.9, 0, 0.4); l.rotation.y = 0.35; l.userData.ry = 0.35; g.add(l);
    const a = mk('autre', makeBoy(AUTRE)); a.position.set(0.9, 0, 0.3); a.rotation.y = -0.35; a.userData.ry = -0.35; g.add(a); }, { night: true, hemi: 0.45, sun: 0.4, sunCol: '#ffb0b8', exposure: 1.15, bloom: 0.85 });
  buildSet('fenetre', (g) => { g.add(A.windowScene(true)); g.add(A.sky('#0f1a2e')); const m = mk('momoW', makeBoy(MOMO)); m.position.set(0, 1.03, -1.2); g.add(m); A.attachPhone(m); }, { night: true, bloom: 0.3, hemi: 0.75, sun: 0.8, sunCol: '#ffe0c8', exposure: 1.4 });
}
export function frame(A, s, t, lt) { K.frame(A, s, t, lt, X); }
export const cam = K.cam;
export const CAST = { reine: { kind: 'girl', o: REINE }, lina: { kind: 'girl', o: LINA }, momo: { kind: 'boy', o: MOMO } };
