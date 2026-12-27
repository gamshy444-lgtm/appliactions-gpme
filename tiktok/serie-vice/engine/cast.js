// Casting commun « Dans ma ville » (ép. 10+) : persos baddies + petits décors réutilisables.
import * as K from './epkit.js';
export { K };
// Design des ép. 6-7-8 (demande de Wilfried, 25/12) : reine sequins + boa plumes + gants + chignon ; copines en satin col Bardot ; garçons en veste.
const queen = (nails, metal, face, outfit) => ({ skin: '#c68a5a', nails, nailsMetal: metal, earrings: 'diamond', face: { glitter: 1, ...face }, outfit: { type: 'dress', sequin: 1, necklace: 1, straps: false, ...outfit } });
export const REINE_VERTE = queen('#ffffff', 0.2, { lips: ['#c8406a', '#8a1a40', '#4a0a20'], shadow: 'rgba(40,170,120,0.5)', shine: 'rgba(220,255,240,0.8)' }, // ép. 6
  { color: '#0f8a5f', glow: '#c8ffe6', feathers: '#ffffff', gloves: '#f6f4f0', bag: '#ffffff', shoe: '#0f8a5f', boa: '#ffffff' });
export const REINE_NOIRE = queen('#f4efe8', 0.2, { lips: ['#b0203a', '#701020', '#300408'], shadow: 'rgba(120,120,150,0.55)', shine: 'rgba(240,240,255,0.8)' }, // ép. 7
  { long: 1, color: '#1a1a22', glow: '#c8d0ff', feathers: '#ffffff', gloves: '#f6f4f0', bag: '#d9dce4', shoe: '#d9dce4', boa: '#ffffff' });
export const REINE_BLEUE = queen('#d9dce4', 0.8, { lips: ['#c8406a', '#8a1a40', '#4a0a20'], shadow: 'rgba(60,100,230,0.55)', shine: 'rgba(220,235,255,0.85)' }, // ép. 8
  { color: '#1f4fd8', glow: '#cfe0ff', feathers: '#a8c8ff', gloves: '#d9dce4', bag: '#d9dce4', shoe: '#1f4fd8', boa: '#a8c8ff' });
export const REINE_ROUGE = queen('#f4efe8', 0.2, { lips: ['#c01838', '#7a1024', '#33040c'], shadow: 'rgba(200,60,80,0.45)', shine: 'rgba(255,225,225,0.8)' }, // ép. 14
  { color: '#ee1238', glow: '#ff9aa8', feathers: '#ffffff', gloves: '#f6f4f0', bag: '#ffffff', shoe: '#ee1238', boa: '#ffffff' });
const satin = (color, sheen, o = {}) => ({ type: 'dress', long: 1, color, sheen, bardot: color, necklace: 1, straps: false, shoe: color, ...o });
export const KENZA = { skin: '#cf9a74', nailLen: 0.5, nails: '#f3a6c8', nailsMetal: 0.1, earrings: 'hoop', // robe d'Inaya (ép. 8)
  face: { iris: ['#6a4a2a', '#2a1a0a'], lips: ['#e0a0a0', '#c07a7a', '#7a4040'], freckles: 1, shadow: 'rgba(255,160,200,0.45)', shine: 'rgba(255,235,230,0.6)', blush: 'rgba(255,140,150,0.4)' },
  hair: { style: 'curls', color: '#2a170c', tones: ['#3a2010', '#5a3418', '#7a4a22', '#24140a', '#8a5a2a'], seed: 91 }, outfit: satin('#f3b6cf', '#fff0f6', { bag: '#ffffff' }) };
export const SABRINA = { skin: '#cf9a74', nailLen: 0.8, nails: '#c9a7e8', nailsMetal: 0.2, earrings: 'drop', stone: '#c9a7e8', // ép. 6
  face: { iris: ['#7a5a3a', '#2a1a0a'], lips: ['#d98a9a', '#b0607a', '#6a3044'], shadow: 'rgba(180,140,230,0.55)', shine: 'rgba(255,235,250,0.7)', blush: 'rgba(255,140,160,0.35)' },
  hair: { style: 'bun', color: '#24140a', seed: 38 }, outfit: satin('#c9a7e8', '#f3e8ff', { strassBelt: 1 }) };
export const LINA = { skin: '#d9a47c', nailLen: 0.55, nails: '#f4d8d0', nailsMetal: 0.05, earrings: 'hoop', shades: 1, // robe de Shaïna (ép. 7) + lunettes pour le gag du reflet
  face: { lips: ['#e7a39c', '#c47c76', '#8a4a44'], freckles: 1, shadow: 'rgba(190,140,90,0.6)', shine: 'rgba(255,225,195,0.6)', blush: 'rgba(255,120,120,0.35)' },
  hair: { style: 'curls', color: '#2e1a10', tones: ['#3a2214', '#5a3520', '#7a4a26', '#2a170c', '#9a6232'], seed: 44 }, outfit: satin('#f7f1e8', '#ffffff', { strassBelt: 1, bag: '#f3ece0', shoe: '#f2e6d4' }) };
export const DARONNE = { skin: '#b98058', nailLen: 0.4, nails: '#5a1f4a', nailsMetal: 0.2, earrings: 'hoop', // ép. 8
  face: { lips: ['#a8465a', '#7a2a3a', '#4a1420'], shadow: 'rgba(140,80,140,0.45)', shine: 'rgba(255,225,205,0.6)' },
  hair: { style: 'bun', color: '#1c110b', seed: 47 }, outfit: satin('#5a1f4a', '#b0609a') };
export const ROLANDE = { skin: '#e3b894', nailLen: 0.3, nails: '#0f6a4a', nailsMetal: 0.1, earrings: 'hoop', // robe de la daronne (ép. 7), cheveux gris
  face: { lips: ['#b0506a', '#8a3a4a', '#4a2028'], shadow: 'rgba(60,140,110,0.45)', shine: 'rgba(255,240,240,0.5)' },
  hair: { style: 'bun', color: '#b9b4b0', bun: '#8f8a86', strand: '#8f8a86', tones: ['#c9c4c0', '#b4aeaa', '#d8d4d0', '#a09a96'], seed: 72 }, outfit: satin('#0f6a4a', '#5ac8a0') };
export const RYAN = { skin: '#8a5a3c', seed: 73, tipColor: '#1a1a1a', outfit: { jacket: '#cbbfae', jacketSheen: '#e8dcc8', shirt: '#dcd8d0', pants: '#16161a', pin: true, pearls: false, watch: true, shoes: 'chunky', shoeAccent: '#16161a' } }; // ép. 7
export const ZEKO = { skin: '#7a4a30', seed: 58, tipColor: '#1a1a1a', outfit: { jacket: '#2a2a30', shirt: '#f2f2f2', pants: '#1c1c20', pearls: true, watch: true, shoes: 'chunky', shoeAccent: '#e8c27a' } }; // veste ép. 8
export const LIGHT = { day: { hemi: 0.7, sun: 1.0, sunCol: '#fff0dc', exposure: 1.15, bloom: 0.45 }, palier: { hemi: 0.55, sun: 0.45, sunCol: '#ffe2c0', exposure: 1.12, bloom: 0.55 },
  fenetre: { night: true, bloom: 0.3, hemi: 0.75, sun: 0.8, sunCol: '#ffe0c8', exposure: 1.4 } };
// place un perso dans un décor : put(A, g, 'nom', PERSO, x, z, ry, {boy, phone, scale})
export function put(A, g, n, o, x = 0, z = 0, ry = 0, f = {}) { const c = A.mk(n, f.boy ? A.makeBoy(o) : A.makeGirl(o)); c.position.set(x, 0, z); c.rotation.y = ry; c.userData.ry = ry; if (f.scale) c.scale.setScalar(f.scale); g.add(c); if (f.phone) A.attachPhone(c); return c; }
export function car(A, col) { const { THREE, box } = A; const g = new THREE.Group();
  const paint = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.25, metalness: 0.3, clearcoat: 1 }), glass = new THREE.MeshPhysicalMaterial({ color: '#1a2230', roughness: 0.05, metalness: 0.2, clearcoat: 1 });
  const body = box(4.6, 1.1, 2.1, paint, 0.25); body.position.y = 0.95; g.add(body);
  const cab = box(2.6, 0.95, 1.9, glass, 0.25); cab.position.set(-0.2, 1.95, 0); g.add(cab);
  const roof = box(2.4, 0.12, 1.95, paint, 0.06); roof.position.set(-0.2, 2.45, 0); g.add(roof);
  const tire = new THREE.MeshStandardMaterial({ color: '#141414', roughness: 0.8 }), rim = new THREE.MeshPhysicalMaterial({ color: '#d9dce4', metalness: 0.9, roughness: 0.2 });
  for (const x of [-1.5, 1.5]) for (const z of [-1.02, 1.02]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.34, 22), tire); w.rotation.x = Math.PI / 2; w.position.set(x, 0.48, z); g.add(w);
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.36, 16), rim); h.rotation.x = Math.PI / 2; h.position.copy(w.position); g.add(h); }
  for (const z of [-0.7, 0.7]) { const l = box(0.08, 0.22, 0.4, new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#fff6d8', emissiveIntensity: 1.2 }), 0.04); l.position.set(2.3, 1.1, z); g.add(l); }
  return g; }
export function parking(A, g, col = '#f2f0ec') { const { THREE } = A;
  g.add(A.facade(false, true)); A.citeAround(g);
  const asph = A.canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#3a3a40'; c.fillRect(0, 0, w, h); const r = A.rng(3); for (let i = 0; i < 4000; i++) { const v = 50 + r() * 30; c.fillStyle = `rgb(${v},${v},${v + 4})`; c.fillRect(r() * w, r() * h, 2, 2); }
    c.fillStyle = '#f4f4f0'; for (const x of [0, 170, 340, 510]) c.fillRect(x - 6, 0, 12, h); });
  asph.wrapS = asph.wrapT = THREE.RepeatWrapping; asph.repeat.set(3, 2);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), new THREE.MeshStandardMaterial({ map: asph, roughness: 0.9 })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0.02, 4); g.add(fl);
  const cg = new THREE.Group(); cg.position.set(3.2, 0, 2.6); cg.rotation.y = -0.3; cg.add(car(A, col)); g.add(cg); g.userData.car = cg; }

