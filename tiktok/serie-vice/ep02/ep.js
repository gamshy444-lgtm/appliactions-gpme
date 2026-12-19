// Épisode 2 — « Je suis venue en blanc au mariage de ma cousine » : casting, tenues, décors, mise en scène.
// Hook testé : cold open sur la révélation (la reine entre en blanc sous les flashs) + titre en haut, puis la ville (DA).
// Tenues (pièces sans bug de modélisation uniquement) :
// Reine (Cookie) : robe sirène longue en sequins blanc nacré, col Bardot satin blanc, ourlet plumes au sol, gants opéra blancs, ceinture strass, collier diamants, mini-sac blanc.
// Cyrine (la mariée, métisse) : robe longue satin ivoire, col Bardot, collier, bouquet blanc et rose poudré.
// Photographe : cuir noir, tee blanc, cargo noir, chunky, cubaine. DJ : veste satin bordeaux, perles, tresses. Son daron : veste anthracite, chemise blanche, montre.
export const REINE = { skin: '#c68a5a', nails: '#f4efe8', nailsMetal: 0.1, earrings: 'diamond',
  face: { lips: ['#c8344c', '#8a1a2c', '#4a0a14'], shadow: 'rgba(200,170,150,0.55)', shine: 'rgba(255,240,225,0.75)', glitter: 1 },
  outfit: { type: 'dress', sequin: 1, long: 1, color: '#f1f2f6', glow: '#ffffff', bardot: '#ffffff', sheen: '#ffffff', gloves: '#f3f1ee', feathers: '#ffffff', necklace: 1, bag: '#f6f3ee', straps: false, shoe: '#ecebef' } };
export const CYRINE = { skin: '#c99272', nailLen: 0.6, nails: '#fbe3e8', nailsMetal: 0.05, earrings: 'hoop',
  face: { iris: ['#8a6a3a', '#3a2610'], lips: ['#d99a92', '#b2706a', '#7a4440'], freckles: 0, piercing: false, shadow: 'rgba(200,150,120,0.55)', shine: 'rgba(255,228,200,0.6)', blush: 'rgba(255,140,140,0.35)' },
  hair: { style: 'curls', color: '#3a2416', tones: ['#4a2c1a', '#6a4024', '#8a5a30', '#2e1a0e', '#a8743c'], seed: 71 },
  outfit: { type: 'dress', long: 1, color: '#fbf6ee', sheen: '#ffffff', bardot: '#fbf6ee', necklace: 1, straps: false, shoe: '#fbf6ee' } };
const PHOTO = { skin: '#8a5a3c', seed: 31, tipColor: '#e8d39a', outfit: { jacket: '#121214', jacketLeather: 1, shirt: '#f4f4f2', pants: '#18181a', cargo: 1, wide: 1, shoes: 'chunky', shoeAccent: '#222', pearls: false, watch: false } };
const DJ = { skin: '#5e3a28', seed: 44, hair: 'cornrows', face: { grill: 1 }, outfit: { jacket: '#5a0f1e', jacketSheen: '#c0405a', shirt: '#111', pants: '#141416', wide: 1, shoes: 'chunky', shoeAccent: '#5a0f1e', pearls: true } };
const DARON = { skin: '#b07a52', seed: 58, tipColor: '#1a1a1a', outfit: { jacket: '#2a2a30', shirt: '#f2f2f2', pants: '#1c1c20', pearls: false, watch: true } };

export function hiColor(w) { if (/VICE/.test(w)) return '#ff2d55'; if (/REINE|MAGO|BELLE|BLANCHE/.test(w)) return '#ffd23f'; if (/CYRINE|MARIÉE/.test(w)) return '#7ad7ff'; return null; }

function guests(A, g) { const { makeGirl, makeBoy } = A; const out = [];
  const L = [['g', -5.4, 0.6, 0.55, { skin: '#a8714c', earrings: 'hoop', hair: { style: 'curls', color: '#1c110b', seed: 9 }, face: { lips: ['#c46a7a', '#9a4a5a', '#5a2a30'] }, outfit: { type: 'dress', color: '#c9a7e8', sheen: '#efe0ff', shoe: '#c9a7e8', strassBelt: 1 } }],
    ['b', -6.6, 1.6, 0.7, { skin: '#6e4430', seed: 7, tipColor: '#1a1a1a', outfit: { jacket: '#e9e2d6', shirt: '#111', pants: '#e9e2d6', pearls: true, watch: true } }],
    ['g', 5.4, 0.8, -0.55, { skin: '#d9a47c', earrings: 'drop', stone: '#7ad7ff', hair: { style: 'bun', color: '#2a170c', seed: 12 }, face: { lips: ['#d47a8a', '#a4505e', '#5a2a30'] }, outfit: { type: 'dress', color: '#9fd2c8', sheen: '#e6fff8', shoe: '#9fd2c8' } }],
    ['b', 6.6, 1.7, -0.7, { skin: '#9a6440', seed: 19, hair: 'cornrows', outfit: { jacket: '#1b2a4a', jacketSheen: '#4a6aa0', shirt: '#f4f4f2', pants: '#141416', pearls: false, watch: true } }],
    ['g', -3.8, -3.4, 0.3, { skin: '#b9825c', earrings: 'hoop', hair: { style: 'curls', color: '#24140a', seed: 33 }, outfit: { type: 'dress', color: '#f2b8c6', sheen: '#ffe6ee', shoe: '#f2b8c6' } }],
    ['b', 3.0, -3.8, -0.3, { skin: '#7a4a30', seed: 5, tipColor: '#d8b36a', outfit: { jacket: '#151515', jacketLeather: 1, shirt: '#ffffff', pants: '#222', pearls: false, watch: false } }]];
  for (const [k, x, z, ry, o] of L) { const c = k === 'g' ? makeGirl(o) : makeBoy(o); c.position.set(x, 0, z); c.rotation.y = ry; c.userData.ry = ry; c.userData.seed = x; c.scale.setScalar(0.96); g.add(c); out.push(c); }
  return out; }

export function build(A) {
  const { buildSet, mk, makeGirl, makeBoy } = A;
  buildSet('cite', (g) => { const r = mk('reineCite', makeGirl(REINE)); r.scale.setScalar(1.15); A.citeSet(g, r); });
  buildSet('mariage', (g) => { A.salleFete(g, { neon: 'Mariage', neonCol: '#ffd98a', initials: 'C ♥ Y', curtain: '#f6efe6', curtain2: '#e2d3bf', balloons: ['#ffffff', '#f6ecd9', '#e8c27a', '#fbe3e8'] });
    const c = mk('cyrine', makeGirl(CYRINE)); c.position.set(-1.2, 0, -2.4); g.add(c); A.bouquet(c.userData.arms[1].hand);
    A.djBooth(g, 4.4, -3.4); const dj = mk('dj', makeBoy(DJ)); dj.position.set(4.4, 0, -4.4); g.add(dj);
    const ph = mk('photo', makeBoy(PHOTO)); ph.position.set(2.3, 0, -0.4); ph.rotation.y = -0.8; g.add(ph); A.cameraProp(ph.userData.arms[1].hand);
    const dr = mk('daron', makeBoy(DARON)); dr.position.set(-3.0, 0, -1.6); dr.rotation.y = 0.4; g.add(dr);
    const q = mk('reineM', makeGirl(REINE)); g.add(q);
    g.userData.guests = guests(A, g);
  }, { night: true, hemi: 0.6, sun: 0.55, sunCol: '#ffe2bd', exposure: 1.2, bloom: 0.7, warm: 0.02 });
  buildSet('chambre', (g) => { A.chambreReine(g, {}); mk('reineCh', makeGirl(REINE)); g.add(A.C.reineCh); A.attachPhone(A.C.reineCh); },
    { hemi: 0.6, sun: 0.7, sunCol: '#ffd8c8', exposure: 1.15, bloom: 0.6 });
  buildSet('toilettes', (g) => { A.toilettes(g); const c = mk('cyrineT', makeGirl({ ...CYRINE, cry: 1 })); c.position.set(0, 0, 0.2); g.add(c); },
    { hemi: 0.55, sun: 0.45, sunCol: '#ffe6cc', exposure: 1.1, bloom: 0.55 });
}

export function frame(A, s, t, lt) {
  for (const n of ['reineCite', 'reineM', 'reineCh']) { const sq = A.C[n] && A.C[n].userData.seq; if (sq) { const k = Math.floor(t * 9); sq.userData.twinkle.offset.set((k * 0.37) % 1, (k * 0.61) % 1); } }
  const { C, pose, speaking, wt, clamp, ease } = A;
  const talk = speaking(s, t);
  if (s.set === 'cite') { const q = C.reineCite; const k = s.id === 'H2' ? clamp((t - wt(s, 'Clock') + 0.1) / 0.2) : s.id === 'H3' ? clamp((t - wt(s, 'Mago')) / 0.2) : 0;
    pose(q, t, { talk, hips: k < 0.5, raise: k * (1 - clamp((t - wt(s, s.id === 'H3' ? 'Que' : 'Clock') - 1.0) / 0.3)) }); }
  if (s.set === 'mariage') { const q = C.reineM, cy = C.cyrine, G = A.SETS.mariage.userData.guests, ph = C.photo, dj = C.dj, dr = C.daron;
    q.visible = ['H1', 'M1', 'M2', 'M3'].includes(s.id);
    cy.rotation.y = 0.25; pose(cy, t, { seed: 1, tilt: 0.05, look: 0.2 });
    pose(dj, t, { seed: 3, nod: 0.12, look: -0.2 }); pose(dr, t, { seed: 4, look: s.id === 'W1' ? 0 : 0.2 }); if (s.id === 'W1') dr.rotation.y = 0.15;
    let look = null;
    if (s.id === 'H1') { const k = ease(clamp(lt / 2.7)); q.position.set(0, 0, -1.2 + 3.4 * k); q.rotation.y = 0; pose(q, t, { hips: true, tilt: 0.06 }); look = q; }
    else if (s.id === 'M1') { const k = ease(clamp(lt / 2.4)); q.position.set(-7.5 + 6.3 * k, 0, 1.2); q.rotation.y = 0.9 - 0.75 * k; pose(q, t, { talk, hips: t > wt(s, 'voile') - 0.3, tilt: 0.08 }); look = q; }
    else if (s.id === 'M2') { q.position.set(-0.9, 0, 1.2); q.rotation.y = 0.35; pose(q, t, { hips: true, tilt: 0.1 }); }
    else if (s.id === 'M3') { q.position.set(-0.4, 0, 1.4); q.rotation.y = 0.1; pose(q, t, { hips: true, tilt: 0.08, raise: clamp((t - wt(s, 'tourné')) / 0.3) * 0.8 }); if (t > wt(s, 'tout') - 0.1) look = q; }
    ph.rotation.y = Math.atan2(q.position.x - ph.position.x, q.position.z - ph.position.z); pose(ph, t, { seed: 2, raise: s.id === 'M2' && lt > 1.5 ? 1 : 0, look: 0 });
    G.forEach((c) => { pose(c, t, { seed: c.userData.seed, talk: !look && Math.sin(t * 2 + c.userData.seed) > 0.3 });
      c.rotation.y = look ? c.userData.ry + (Math.atan2(look.position.x - c.position.x, look.position.z - c.position.z) - c.userData.ry) * ease(clamp((lt - 0.2) / 0.6)) : c.userData.ry; }); }
  if (s.set === 'chambre') { const q = C.reineCh;
    if (s.id === 'Q1') pose(q, t, { talk, both: t > wt(s, 'vice') - 0.1 && t < wt(s, 'vice') + 0.9, tilt: -0.1 });
    else if (s.id === 'Q2') pose(q, t, { talk, hips: true, tilt: 0.12, raise: clamp((t - wt(s, 'Period')) / 0.2) });
    else if (s.id === 'Q3') pose(q, t, { talk, hips: true, tilt: -0.08 });
    else pose(q, t, { talk, phone: 0.9, look: -0.1, tilt: 0.1 }); }
  if (s.set === 'toilettes') { const c = C.cyrineT; pose(c, t, { seed: 6, nod: 0.18, look: Math.sin(t * 0.9) * 0.15, tilt: -0.08 }); }
}

export function cam(A, s, t, lt) {
  const { V3, ease, C, wt } = A; const k = ease(lt / Math.max(0.5, s.vend - s.start));
  const H = (n) => { const p = V3(0, 0, 0); C[n].userData.head.getWorldPosition(p); return p; };
  const on = (n, a, b, dy = 0.3, fov = 38) => { const h = H(n); return { pos: h.clone().add(a.clone().lerp(b, k * 0.9)), tgt: h.clone().add(V3(0, -dy, 0)), fov }; };
  switch (s.id) {
    case 'H1': { const q = C.reineM.position; return { pos: V3(0.6, 3.0, q.z + 10.5 - 1.8 * k), tgt: V3(0, 3.4, q.z), fov: 40 }; }
    case 'H2': case 'H3': return on('reineCite', V3(0.35, -0.3, 4.4), V3(0.2, -0.3, 3.6), 0.42);
    case 'C1': return on('cyrine', V3(0.35, -0.2, 4.4), V3(0.2, -0.2, 3.5), 0.6);
    case 'C2': return on('cyrine', V3(-0.45, -0.25, 3.9), V3(-0.3, -0.25, 3.2), 0.5);
    case 'M1': { const q = C.reineM.position; return { pos: V3(q.x + 1.6, 4.3, q.z + 8.2), tgt: V3(q.x + 0.3, 3.2, q.z), fov: 40 }; }
    case 'M2': return lt < 1.5 ? on('photo', V3(-0.6, -0.2, 4.2), V3(-0.45, -0.2, 3.6), 0.5) : on('reineM', V3(0.4, -0.3, 4.6), V3(0.25, -0.3, 3.8), 0.6);
    case 'M3': return t < wt(s, 'tout') - 0.05 ? on('dj', V3(-0.5, -0.1, 4.6), V3(-0.35, -0.1, 3.9), 0.5) : on('reineM', V3(0.6, 0.35, 7.0), V3(0.4, 0.35, 6.2), 0.25);
    case 'T1': return on('cyrineT', V3(0.4, -0.2, 4.0), V3(0.25, -0.2, 3.3), 0.5);
    case 'Q1': return on('reineCh', V3(0.3, -0.2, 4.2), V3(0.18, -0.2, 3.4), 0.6);
    case 'Q2': return on('reineCh', V3(-0.35, -0.25, 4.4), V3(-0.2, -0.25, 3.6), 0.6);
    case 'Q3': return on('reineCh', V3(-0.4, -0.3, 4.6), V3(-0.2, -0.3, 3.9), 0.42);
    case 'P1': return on('reineCh', V3(0.6, -0.7, 7.4), V3(0.4, -0.7, 6.4), 1.3);
    case 'W1': return on('daron', V3(0.4, -0.2, 4.2), V3(0.25, -0.2, 3.4), 0.55);
  }
  return on('reineCh', V3(0, 0, 4), V3(0, 0, 3.5));
}
export const CAST = { reine: { kind: 'girl', o: REINE }, cyrine: { kind: 'girl', o: CYRINE }, photo: { kind: 'boy', o: PHOTO }, dj: { kind: 'boy', o: DJ } };
