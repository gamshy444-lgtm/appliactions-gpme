// Épisode 9 — « Mes règles » (Partie 1) : casting, tenues, décors. Mise en scène et caméras : episode.json (kit commun).
// Hook : la reine claque des doigts, toute la cité se tait. « Dans ma ville, c'est moi la queen… va pleurer chez ta daronne. »
// Règle 1 : Kenza en ROSE à la fête → jus de raisin sur la robe. Règle 2 : Ryan n'a pas liké → photo de CM2 sur le groupe du bâtiment.
// Règle 4 (la 3 est sautée exprès) : la voisine refuse la place de parking → voiture couverte de ballons licorne. Fin : Sabrina a cassé la règle n°3.
// Kenza : ensemble corset rose bébé + mini assortie, perles. Sabrina : corset lilas + jupe longue satin. Voisine : doudoune noire col fourrure, cargo beige. Ryan : varsity noir/crème, cargo, chunky.
// Reine (Cookie) baddie métisse : peau caramel, longues boucles volumineuses, taches de rousseur ; ensemble corset satin fuchsia baleines dorées + mini-jupe froncée assortie, long manteau fausse fourrure crème, créoles or, ongles chromés XXL.
import * as K from '../engine/epkit.js';
export const REINE = { skin: '#b98258', nailLen: 1.0, nails: '#ff5fb7', nailsMetal: 0.85, earrings: 'hoop',
  face: { iris: ['#6a4220', '#2a1608'], lips: ['#c0707a', '#8a3a4a', '#3a1018'], freckles: 1, shadow: 'rgba(230,90,170,0.5)', shine: 'rgba(255,225,240,0.9)', blush: 'rgba(255,120,150,0.35)', glitter: 1 },
  hair: { style: 'curls', color: '#1c0f08', tones: ['#2a170c', '#4a2a14', '#6a3e1c', '#1c0f08', '#8a5426'], seed: 77 },
  outfit: { type: 'corset', color: '#e0408a', sheen: '#ffc0e0', bone: '#7a1040', boneGold: 1, ruchedLines: 1, coat: '#f6efe6', coatDense: 22000, necklace: 1, bag: '#ffffff', shoe: '#e0408a' } };
const KENZA = { skin: '#b9825c', nailLen: 0.7, nails: '#ff9ec8', nailsMetal: 0.2, earrings: 'hoop',
  face: { iris: ['#6a4a2a', '#2a1a0a'], lips: ['#e08aa8', '#b85a7a', '#6a2a40'], shadow: 'rgba(255,140,200,0.5)', shine: 'rgba(255,235,245,0.7)', blush: 'rgba(255,140,170,0.35)' },
  hair: { style: 'curls', color: '#24140a', seed: 33 },
  outfit: { type: 'corset', color: '#ff9ec8', sheen: '#ffe6f2', bone: '#c0507a', boneGold: 1, pearlTrim: 1, ruchedLines: 1, necklace: 1, bag: '#ffffff', shoe: '#ff9ec8' } };
const SABRINA = { skin: '#cf9a74', nailLen: 0.8, nails: '#c9a7e8', nailsMetal: 0.2, earrings: 'drop', stone: '#c9a7e8',
  face: { iris: ['#7a5a3a', '#2a1a0a'], lips: ['#d98a9a', '#b0607a', '#6a3044'], shadow: 'rgba(180,140,230,0.55)', shine: 'rgba(255,235,250,0.7)', blush: 'rgba(255,140,160,0.35)' },
  hair: { style: 'bun', color: '#24140a', seed: 38 },
  outfit: { type: 'corset', color: '#b89ae8', sheen: '#efe4ff', bone: '#5a3a8a', boneGold: 1, pearlTrim: 1, skirt: 'long', skirtColor: '#b89ae8', necklace: 1, shoe: '#b89ae8' } };
const VOISINE = { skin: '#d9a47c', nailLen: 0.4, nails: '#9fd2c8', nailsMetal: 0.1, earrings: 'hoop',
  face: { lips: ['#c46a7a', '#9a4a5a', '#5a2a30'], shadow: 'rgba(120,200,190,0.45)', shine: 'rgba(255,240,230,0.6)' },
  hair: { style: 'bun', color: '#2a170c', seed: 12 },
  outfit: { type: 'puffer', color: '#16161a', sheen: '#6a6a7a', top: '#9fd2c8', fur: '#f5efe6', pants: '#2a3550', pantsSheen: '#5a6a90', shoe: '#ffffff' } };
const RYAN = { skin: '#9a6440', seed: 19, hair: 'cornrows', outfit: { varsity: 1, vBody: '#121214', vSleeve: '#e9dcc0', vStripe: '#1f4fd8', vPatch: '#1f4fd8', letter: 'R', shirt: '#f4f4f2', pants: '#18181a', pantsSheen: '#3a3a3a', wide: 1, cargo: 1, shoes: 'chunky', shoeAccent: '#1f4fd8', pearls: false, watch: true } };
export const hiColor = K.stdHi(['KENZA', 'RYAN', 'SABRINA', 'RÈGLE', 'ROSE']);
const X = { Q: { cite: 'reineCite', chambre: 'reineCh', fete: 'reineF', parking: 'reineP' }, frame: fx };

// tache de jus de raisin (apparaît sur la robe de Kenza)
function stain(A) { const { THREE } = A; const g = new THREE.Group(); const m = new THREE.MeshPhysicalMaterial({ color: '#5a0f4a', roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0.92, side: THREE.DoubleSide });
  const r = A.rng(7); for (let i = 0; i < 9; i++) { const d = new THREE.Mesh(new THREE.CircleGeometry(0.09 + r() * 0.16, 14), m); d.position.set((r() - 0.5) * 0.5, (r() - 0.5) * 0.55 - (i > 6 ? 0.35 : 0), 0); d.scale.y = i > 6 ? 2.2 : 1; g.add(d); } return g; }

// voiture façon Roblox (blocs arrondis) + nuée de ballons licorne
function car(A, col) { const { THREE, box } = A; const g = new THREE.Group();
  const paint = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.25, metalness: 0.3, clearcoat: 1 }), glass = new THREE.MeshPhysicalMaterial({ color: '#1a2230', roughness: 0.05, metalness: 0.2, clearcoat: 1 });
  const body = box(4.6, 1.1, 2.1, paint, 0.25); body.position.y = 0.95; g.add(body);
  const cab = box(2.6, 0.95, 1.9, glass, 0.25); cab.position.set(-0.2, 1.95, 0); g.add(cab);
  const roof = box(2.4, 0.12, 1.95, paint, 0.06); roof.position.set(-0.2, 2.45, 0); g.add(roof);
  const tire = new THREE.MeshStandardMaterial({ color: '#141414', roughness: 0.8 }), rim = new THREE.MeshPhysicalMaterial({ color: '#d9dce4', metalness: 0.9, roughness: 0.2 });
  for (const x of [-1.5, 1.5]) for (const z of [-1.02, 1.02]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.34, 22), tire); w.rotation.x = Math.PI / 2; w.position.set(x, 0.48, z); g.add(w);
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.36, 16), rim); h.rotation.x = Math.PI / 2; h.position.copy(w.position); g.add(h); }
  for (const z of [-0.7, 0.7]) { const l = box(0.08, 0.22, 0.4, new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#fff6d8', emissiveIntensity: 1.2 }), 0.04); l.position.set(2.3, 1.1, z); g.add(l); }
  return g; }
function unicornBalloons(A, n, seed) { const { THREE } = A; const g = new THREE.Group(), r = A.rng(seed); const cols = ['#ff9ec8', '#ffffff', '#c9a7e8', '#9fe3ff', '#fff2a8', '#ffb3e6'];
  const str = new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.6 }); const horn = new THREE.MeshPhysicalMaterial({ color: '#ffe08a', metalness: 0.9, roughness: 0.2 });
  for (let i = 0; i < n; i++) { const b = A.balloon(cols[i % cols.length], 0.32 + r() * 0.12, i % 7 === 0); const x = (r() - 0.5) * 4.6, z = (r() - 0.5) * 2.2, y = 3.3 + r() * 2.6;
    b.position.set(x, y, z); g.add(b); if (i % 5 === 0) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.34, 10), horn); c.position.set(x, y + 0.42, z); c.rotation.z = 0.25; g.add(c); }
    const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, y - 0.35, z), new THREE.Vector3(x * 0.6, 1.4, z * 0.6)]); g.add(new THREE.Line(geo, str)); }
  return g; }
function parking(A, g) { const { THREE } = A;
  g.add(A.facade(false, true)); A.citeAround(g);
  const asph = A.canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#3a3a40'; c.fillRect(0, 0, w, h); const r = A.rng(3); for (let i = 0; i < 4000; i++) { const v = 50 + r() * 30; c.fillStyle = `rgb(${v},${v},${v + 4})`; c.fillRect(r() * w, r() * h, 2, 2); }
    c.fillStyle = '#f4f4f0'; for (const x of [0, 170, 340, 510]) c.fillRect(x - 6, 0, 12, h); });
  asph.wrapS = asph.wrapT = THREE.RepeatWrapping; asph.repeat.set(3, 2);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), new THREE.MeshStandardMaterial({ map: asph, roughness: 0.9 })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0.02, 4); g.add(fl);
  const cg = new THREE.Group(); cg.position.set(3.2, 0, 2.6); cg.rotation.y = -0.3; cg.add(car(A, '#f2f0ec')); cg.add(unicornBalloons(A, 30, 21)); g.add(cg); g.userData.car = cg; }

function fx(A, s, t, lt) { const C = A.C;
  // la tache n'apparaît qu'à partir du mot « raisin » (plan K2)
  const kz = C.kenzaF; if (kz && kz.userData.stain && !kz.userData.stainSet) { kz.updateMatrixWorld(true); const h = new A.THREE.Vector3(); kz.userData.head.getWorldPosition(h); kz.worldToLocal(h); kz.userData.stain.position.set(h.x, h.y - 1.45, h.z + 0.62); kz.userData.stainSet = 1; }
  if (C.kenzaF && C.kenzaF.userData.stain) C.kenzaF.userData.stain.visible = s.stain ? t >= A.wt(s, s.stain) : !!s.stained;
  const g = A.SETS.parking; if (g && g.userData.car) g.userData.car.children.forEach((c, i) => { if (c.geometry && c.geometry.type === 'SphereGeometry') c.position.y += Math.sin(t * 1.6 + i) * 0.0015; }); }

export function build(A) {
  const { buildSet, mk, makeGirl, makeBoy } = A;
  buildSet('cite', (g) => { const r = mk('reineCite', makeGirl(REINE)); r.scale.setScalar(1.15); A.citeSet(g, r); });
  buildSet('chambre', (g) => { A.chambreReine(g, {}); g.add(mk('reineCh', makeGirl(REINE))); A.attachPhone(A.C.reineCh); }, K.STD_SETS.chambre);
  buildSet('fete', (g) => { A.salleFete(g, { neon: 'Kenza 19', neonCol: '#ff8ac0', initials: '♛ K ♛', curtain: '#fbe6f0', curtain2: '#f0cfe0', balloons: ['#ff8ac0', '#ffffff', '#e8c27a', '#c9a7e8'] });
    const q = mk('reineF', makeGirl(REINE)); q.position.set(-1.1, 0, 0.6); q.rotation.y = 0.35; q.userData.ry = 0.35; g.add(q);
    const kz = mk('kenzaF', makeGirl(KENZA)); kz.position.set(1.1, 0, 0.4); kz.rotation.y = -0.35; kz.userData.ry = -0.35; g.add(kz);
    const st = stain(A); st.visible = false; kz.add(st); kz.userData.stain = st; K.guests(A, g); }, K.STD_SETS.fete);
  buildSet('palier', (g) => { A.palier(g, { num: 'RYAN', wall: '#e2e8f0' }); const ry = mk('ryanP', makeBoy(RYAN)); ry.position.set(0, 0, 0.2); g.add(ry); A.attachPhone(ry); }, { hemi: 0.55, sun: 0.45, sunCol: '#ffe2c0', exposure: 1.12, bloom: 0.55 });
  buildSet('parking', (g) => { parking(A, g); const q = mk('reineP', makeGirl(REINE)); q.position.set(-2.5, 0, 1.0); q.rotation.y = 0.45; q.userData.ry = 0.45; g.add(q);
    const v = mk('voisineP', makeGirl({ ...VOISINE, angryTex: 1 })); v.position.set(-0.5, 0, 1.3); v.rotation.y = -0.5; v.userData.ry = -0.5; g.add(v); }, { hemi: 0.7, sun: 1.0, sunCol: '#fff0dc', exposure: 1.15, bloom: 0.45 });
  buildSet('fenetre', (g) => { g.add(A.windowScene(true)); g.add(A.sky('#1a0f2e')); const e = mk('sabW', makeGirl(SABRINA)); e.position.set(0, 1.03, -1.2); g.add(e); A.attachPhone(e); }, { night: true, bloom: 0.3, hemi: 0.75, sun: 0.8, sunCol: '#ffe0c8', exposure: 1.4 });
}
export function frame(A, s, t, lt) { K.frame(A, s, t, lt, X); }
export const cam = K.cam;
export const CAST = { reine: { kind: 'girl', o: REINE }, kenza: { kind: 'girl', o: KENZA }, sabrina: { kind: 'girl', o: SABRINA }, voisine: { kind: 'girl', o: VOISINE }, ryan: { kind: 'boy', o: RYAN } };
