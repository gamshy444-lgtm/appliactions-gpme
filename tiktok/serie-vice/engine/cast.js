// Casting commun « Dans ma ville » (ép. 10+) : persos baddies + petits décors réutilisables.
import * as K from './epkit.js';
export { K };
export const REINE = { skin: '#b98258', nailLen: 1.0, nails: '#ff5fb7', nailsMetal: 0.85, earrings: 'hoop',
  face: { iris: ['#6a4220', '#2a1608'], lips: ['#c0707a', '#8a3a4a', '#3a1018'], freckles: 1, shadow: 'rgba(230,90,170,0.5)', shine: 'rgba(255,225,240,0.9)', blush: 'rgba(255,120,150,0.35)', glitter: 1 },
  hair: { style: 'curls', color: '#1c0f08', tones: ['#2a170c', '#4a2a14', '#6a3e1c', '#1c0f08', '#8a5426'], seed: 77 },
  outfit: { type: 'corset', color: '#e0408a', sheen: '#ffc0e0', bone: '#7a1040', boneGold: 1, ruchedLines: 1, coat: '#f6efe6', coatDense: 22000, necklace: 1, bag: '#ffffff', shoe: '#e0408a' } };
export const KENZA = { skin: '#b9825c', nailLen: 0.7, nails: '#ff9ec8', nailsMetal: 0.2, earrings: 'hoop',
  face: { iris: ['#6a4a2a', '#2a1a0a'], lips: ['#e08aa8', '#b85a7a', '#6a2a40'], shadow: 'rgba(255,140,200,0.5)', shine: 'rgba(255,235,245,0.7)', blush: 'rgba(255,140,170,0.35)' },
  hair: { style: 'straight', color: '#24140a', tones: ['#24140a', '#2e1a0f', '#3a2213', '#1c110b'], seed: 33, part: 1 }, noseRing: 1,
  outfit: { type: 'corset', color: '#ff9ec8', sheen: '#ffe6f2', bone: '#c0507a', boneGold: 1, pearlTrim: 1, ruchedLines: 1, necklace: 1, bag: '#ffffff', shoe: '#ff9ec8' } };
export const SABRINA = { skin: '#cf9a74', nailLen: 0.8, nails: '#c9a7e8', nailsMetal: 0.2, earrings: 'drop', stone: '#c9a7e8',
  face: { iris: ['#7a5a3a', '#2a1a0a'], lips: ['#d98a9a', '#b0607a', '#6a3044'], shadow: 'rgba(180,140,230,0.55)', shine: 'rgba(255,235,250,0.7)', blush: 'rgba(255,140,160,0.35)' },
  hair: { style: 'bun', color: '#24140a', seed: 38 },
  outfit: { type: 'corset', color: '#b89ae8', sheen: '#efe4ff', bone: '#5a3a8a', boneGold: 1, pearlTrim: 1, skirt: 'long', skirtColor: '#b89ae8', necklace: 1, shoe: '#b89ae8' } };
export const LINA = { skin: '#c98e64', nailLen: 0.9, nails: '#ffd23f', nailsMetal: 0.9, earrings: 'hoop', shades: 1,
  face: { lips: ['#d98a7a', '#a85a4a', '#5a2a20'], shadow: 'rgba(255,200,120,0.5)', shine: 'rgba(255,240,220,0.8)', blush: 'rgba(255,150,120,0.3)', glitter: 1 },
  hair: { style: 'straight', color: '#2a170c', tones: ['#3a200c', '#4a2a14', '#6a3e1c', '#2a170c'], seed: 51, part: -1 }, noseRing: 1,
  outfit: { type: 'corset', color: '#f4e9d8', sheen: '#fffaf0', bone: '#c8a040', boneGold: 1, pearlTrim: 1, ruchedLines: 1, necklace: 1, bag: '#c8a040', shoe: '#c8a040' } };
export const DARONNE = { skin: '#8a5a3a', nailLen: 0.3, nails: '#c0504a', nailsMetal: 0.1, earrings: 'hoop', stone: '#e8c27a',
  face: { lips: ['#a8504a', '#7a3a34', '#3a1a18'], shadow: 'rgba(200,150,90,0.35)', shine: 'rgba(255,240,220,0.5)' },
  hair: { style: 'bun', color: '#140a06', seed: 61 },
  outfit: { type: 'dress', color: '#1f7a6a', bardot: '#1f7a6a', straps: false, sheen: '#7ad7c0', necklace: 1, shoe: '#e8c27a' } };
export const ROLANDE = { skin: '#e3b894', nailLen: 0.3, nails: '#b04a8a', nailsMetal: 0.1, earrings: 'hoop', stone: '#b04a8a',
  face: { lips: ['#b0506a', '#8a3a4a', '#4a2028'], shadow: 'rgba(170,110,190,0.4)', shine: 'rgba(255,240,240,0.5)' },
  hair: { style: 'bun', color: '#d8d4d0', seed: 72 },
  outfit: { type: 'puffer', color: '#7a3a8a', sheen: '#c08ad0', top: '#f2e6d8', fur: '#f5efe6', pants: '#3a3a44', pantsSheen: '#6a6a7a', shoe: '#f5efe6' } };
export const RYAN = { skin: '#9a6440', seed: 19, hair: 'cornrows', outfit: { varsity: 1, vBody: '#121214', vSleeve: '#e9dcc0', vStripe: '#1f4fd8', vPatch: '#1f4fd8', letter: 'R', shirt: '#f4f4f2', pants: '#18181a', pantsSheen: '#3a3a3a', wide: 1, cargo: 1, shoes: 'chunky', shoeAccent: '#1f4fd8', pearls: false, watch: true } };
export const ZEKO = { skin: '#7a4a30', seed: 23, hair: 'cornrows', outfit: { varsity: 1, vBody: '#7a0f1a', vSleeve: '#111114', vStripe: '#e8c27a', vPatch: '#e8c27a', letter: 'Z', shirt: '#111114', pants: '#111114', pantsSheen: '#3a3a3a', wide: 1, cargo: 1, shoes: 'chunky', shoeAccent: '#e8c27a', pearls: true, watch: true } };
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

