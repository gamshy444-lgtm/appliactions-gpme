// Épisode 8 — « Ma petite sœur dort "chez une copine" » : casting, tenues, décors. Mise en scène et caméras : episode.json (kit commun).
// Hook testé : l'ÉCRAN DE VERROUILLAGE (notifs « mon cœur ❤️ » qui montent à 30) + titre « J'AI PRIS SON TÉLÉPHONE… 30 MESSAGES. », puis la ville (DA).
// Reine (Cookie) : mini-robe sequins bleu roi, ourlet plumes bleu glacier, gants opéra argent, collier diamants, mini-sac argent, talons bleu roi.
// Inaya (16 ans) : robe longue satin rose poudré, col Bardot, collier fin, mini-sac blanc (la doudoune faisait « pneus empilés »). Daronne : robe longue satin prune, col Bardot. Daron : veste anthracite, chemise blanche.
// Décors : cité, chambre reine, fenêtre de nuit (Inaya), palier (porte de Noor), salle à manger (repas du dimanche, téléphone posé sur la table).
import * as K from '../engine/epkit.js';
export const REINE = { skin: '#c68a5a', nails: '#d9dce4', nailsMetal: 0.8, earrings: 'diamond',
  face: { lips: ['#c8406a', '#8a1a40', '#4a0a20'], shadow: 'rgba(60,100,230,0.55)', shine: 'rgba(220,235,255,0.85)', glitter: 1 },
  outfit: { type: 'dress', sequin: 1, color: '#1f4fd8', glow: '#cfe0ff', feathers: '#a8c8ff', gloves: '#d9dce4', necklace: 1, bag: '#d9dce4', straps: false, shoe: '#1f4fd8' , boa: '#a8c8ff'} };
export const INAYA = { skin: '#cf9a74', nailLen: 0.5, nails: '#f3a6c8', nailsMetal: 0.1, earrings: 'hoop',
  face: { iris: ['#6a4a2a', '#2a1a0a'], lips: ['#e0a0a0', '#c07a7a', '#7a4040'], freckles: 1, shadow: 'rgba(255,160,200,0.45)', shine: 'rgba(255,235,230,0.6)', blush: 'rgba(255,140,150,0.4)' },
  hair: { style: 'curls', color: '#2a170c', tones: ['#3a2010', '#5a3418', '#7a4a22', '#24140a', '#8a5a2a'], seed: 91 },
  outfit: { type: 'dress', long: 1, color: '#f3b6cf', sheen: '#fff0f6', bardot: '#f3b6cf', necklace: 1, bag: '#ffffff', straps: false, shoe: '#f3b6cf' } };
const DARONNE = { skin: '#b98058', nailLen: 0.4, nails: '#5a1f4a', nailsMetal: 0.2, earrings: 'hoop',
  face: { lips: ['#a8465a', '#7a2a3a', '#4a1420'], shadow: 'rgba(140,80,140,0.45)', shine: 'rgba(255,225,205,0.6)' },
  hair: { style: 'bun', color: '#1c110b', seed: 47 },
  outfit: { type: 'dress', long: 1, color: '#5a1f4a', sheen: '#b0609a', bardot: '#5a1f4a', necklace: 1, straps: false, shoe: '#5a1f4a' } };
const DARON = { skin: '#b07a52', seed: 58, tipColor: '#1a1a1a', outfit: { jacket: '#2a2a30', shirt: '#f2f2f2', pants: '#1c1c20', pearls: false, watch: true } };
export const hiColor = K.stdHi(['INAYA', 'NOOR']);
const X = { Q: { cite: 'reineCite', chambre: 'reineCh', salle: 'reineS' } };
export function build(A) {
  const { buildSet, mk, makeGirl, makeBoy, THREE } = A;
  buildSet('cite', (g) => { const r = mk('reineCite', makeGirl(REINE)); r.scale.setScalar(1.15); A.citeSet(g, r); });
  buildSet('chambre', (g) => { A.chambreReine(g, {}); g.add(mk('reineCh', makeGirl(REINE))); A.attachPhone(A.C.reineCh); }, K.STD_SETS.chambre);
  buildSet('fenetre', (g) => { g.add(A.windowScene(true)); g.add(A.sky('#1a0f2e')); const e = mk('inayaW', makeGirl(INAYA)); e.position.set(0, 1.03, -1.2); g.add(e); A.attachPhone(e);
    const e2 = mk('inayaA', makeGirl({ ...INAYA, angryTex: 1 })); e2.position.set(0, 1.03, -1.2); g.add(e2); A.attachPhone(e2); g.userData.hideable = ['inayaW', 'inayaA']; }, { night: true, bloom: 0.3, hemi: 0.75, sun: 0.8, sunCol: '#ffe0c8', exposure: 1.4 });
  buildSet('palier', (g) => { A.palier(g, { num: 'NOOR', wall: '#e8e2f0' }); }, { hemi: 0.55, sun: 0.45, sunCol: '#ffe2c0', exposure: 1.12, bloom: 0.55 });
  buildSet('salle', (g) => { const tb = A.salleManger(g, { plateZ: -0.75 });
    const ph = new THREE.Group(); ph.position.set(-1.35, 0.1, 0.6); ph.rotation.y = 0.3; ph.scale.setScalar(1.7); tb.add(ph);
    ph.add(A.box(0.36, 0.03, 0.72, new THREE.MeshPhysicalMaterial({ color: '#111', roughness: 0.2, clearcoat: 1 }), 0.03));
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.66), new THREE.MeshBasicMaterial({ color: '#ffffff', map: A.chatTex('mon cœur ❤️', [[0, "t'es où bb ?"], [0, 'ta sœur dort ?'], [1, 'chez Noor 😇'], [0, '😏']]) })); scr.rotation.x = -Math.PI / 2; scr.position.y = 0.02; ph.add(scr);
    const P = [['daronne', makeGirl(DARONNE), -2.25, 0.15], ['inayaS', makeGirl(INAYA), -0.75, 0.05], ['daron', makeBoy(DARON), 0.75, -0.05], ['reineS', makeGirl(REINE), 2.25, -0.15]];
    for (const [n, c, x, ry] of P) { mk(n, c); c.position.set(x, 0, -2.7); c.rotation.y = ry; c.userData.ry = ry; g.add(c); }
    g.userData.hideable = ['daronne', 'inayaS', 'daron', 'reineS']; }, { hemi: 0.62, sun: 0.6, sunCol: '#ffe2c0', exposure: 1.15, bloom: 0.55, warm: 0.03 });
}
export function frame(A, s, t, lt) { K.frame(A, s, t, lt, X); }
export const cam = K.cam;
export const CAST = { reine: { kind: 'girl', o: REINE }, inaya: { kind: 'girl', o: INAYA }, daronne: { kind: 'girl', o: DARONNE }, daron: { kind: 'boy', o: DARON } };
