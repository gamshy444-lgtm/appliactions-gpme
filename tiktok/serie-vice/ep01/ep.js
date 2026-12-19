// Épisode 1 — « J'ai pris le mec de ma meilleure amie » : casting, tenues, décors, mise en scène.
// Tenues de CET épisode : la reine (Cookie) en robe satin rouge + étole fourrure blanche ; Shaïna en robe longue champagne ;
// Rayan en costume crème oversize, chemise satin noire ouverte, perles + chaîne cubaine.
// Tenues de CET épisode (v2, niveau « vidéo postée » : couches, coutures, matières)
// Reine (Cookie) v3 : mini-robe en sequins argent glacé (scintille), licou en strass, gants opéra satin noir, ras-de-cou diamants, mini-sac matelassé noir, talons argent.
// Shaïna (v4, « la fiancée ») : robe longue satin champagne ajustée (sirène), col Bardot drapé, ceinture strass, bague de fiançailles, pochette matelassée ivoire.
// Rayan : varsity cuir noir manches crème + patch « R », tee blanc, cargo noir, baskets chunky, tresses collées.
export const REINE = { skin: '#c68a5a', nails: '#111111', nailsMetal: 0.1, earrings: 'diamond',
  face: { lips: ['#b8243a', '#7a1424', '#4a0a14'], shadow: 'rgba(120,120,150,0.55)', shine: 'rgba(255,235,220,0.7)', glitter: 1 },
  outfit: { type: 'dress', sequin: 1, color: '#cfd3dc', glow: '#e8f0ff', halter: 0, straps: false, gloves: '#0c0c0e', feathers: '#f4f1f6', boa: '#f4f1f6', belt: 0, necklace: 1, bag: '#0c0c0e', shoe: '#d9dce4' } };
export const SHAINA = { skin: '#d9a47c', nailLen: 0.55, nails: '#f4d8d0', nailsMetal: 0.05, earrings: 'hoop',
  face: { iris: ['#a2a650', '#4a4a18'], lips: ['#e7a39c', '#c47c76', '#8a4a44'], freckles: 1, piercing: false, shadow: 'rgba(190,140,90,0.6)', shine: 'rgba(255,225,195,0.6)', blush: 'rgba(255,120,120,0.35)', mole: 1 },
  hair: { style: 'curls', color: '#2e1a10', tones: ['#3a2214', '#5a3520', '#7a4a26', '#2a170c', '#9a6232'], seed: 44 },
  outfit: { type: 'dress', long: 1, color: '#f7f1e8', sheen: '#ffffff', bardot: '#f7f1e8', strassBelt: 1, necklace: 1, ring: 1, bag: '#f3ece0', straps: false, shoe: '#f2e6d4' } };
export const RAYAN = { skin: '#6e4430', face: { browSlit: 1, grill: 1 }, hair: 'cornrows', seed: 21,
  outfit: { varsity: 1, vBody: '#121214', vSleeve: '#e9dcc0', vStripe: '#b3122a', vPatch: '#b3122a', letter: 'R', shirt: '#f4f4f2', pants: '#18181a', pantsSheen: '#3a3a3a', wide: 1, cargo: 1, shoes: 'chunky', shoeAccent: '#b3122a', pearls: false } };

export function hiColor(w) { if (/VICE/.test(w)) return '#ff2d55'; if (/REINE|MAGO|BELLE/.test(w)) return '#ffd23f'; if (/SHA|RAYAN/.test(w)) return '#7ad7ff'; return null; }

export function build(A) {
  const { buildSet, mk, makeGirl, makeBoy, makeChar, V3 } = A;
  buildSet('cite', (g) => { const r = mk('reineCite', makeGirl(REINE)); r.scale.setScalar(1.15); A.citeSet(g, r); });
  buildSet('fete', (g) => { A.salleFete(g, { neon: 'Fiançailles', initials: 'S ♥ R', curtain: '#eadbc9', curtain2: '#cbb49c' });
    const s = mk('shaina', makeGirl(SHAINA)); s.position.set(-1.0, 0, -2.4); g.add(s);
    const r = mk('rayan', makeBoy(RAYAN)); r.position.set(1.0, 0, -2.4); g.add(r);
    const q = mk('reineFete', makeGirl(REINE)); g.add(q);
    const guests = [];
    for (const [k, x, z, ry] of [['jessica', -5.6, 0.6, 0.5], ['samir', -6.6, 1.4, 0.7], ['kenza', 5.4, 0.8, -0.5], ['meuf2', 6.4, 1.6, -0.7], ['samir', -3.6, -3.6, 0.3], ['jessica', 3.4, -3.8, -0.3], ['meuf2', -8.5, -1.0, 0.9], ['kenza', 8.6, -0.6, -0.9]]) {
      const c = makeChar(k); c.position.set(x, 0, z); c.rotation.y = ry; c.userData.ry = ry; c.userData.seed = x; g.add(c); guests.push(c); }
    const gb = makeBoy({ skin: '#7a4a30', seed: 5, tipColor: '#1a1a1a', outfit: { jacket: '#151515', jacketLeather: 1, shirt: '#ffffff', pants: '#222', pearls: false, watch: false } }); gb.position.set(-4.2, 0, 2.2); gb.rotation.y = 0.6; gb.scale.setScalar(0.95); g.add(gb); guests.push(gb); gb.userData.ry = 0.6;
    const gg = makeGirl({ skin: '#a8714c', nails: '#ff7ac2', earrings: 'hoop', hair: { style: 'curls', color: '#1c110b', seed: 9 }, face: { lips: ['#c46a7a', '#9a4a5a', '#5a2a30'] }, outfit: { type: 'dress', color: '#f7a8c8', sheen: '#ffd6e8', shoe: '#f7a8c8' } }); gg.position.set(4.4, 0, 2.0); gg.rotation.y = -0.6; gg.scale.setScalar(0.95); g.add(gg); guests.push(gg); gg.userData.ry = -0.6;
    g.userData.guests = guests;
  }, { night: true, hemi: 0.55, sun: 0.5, sunCol: '#ffd9b0', exposure: 1.2, bloom: 0.75, warm: 0.02 });
  buildSet('chambre', (g) => { A.chambreReine(g, {}); const q = mk('reineCh', makeGirl(REINE)); g.add(q); C_phone = A.attachPhone(q); },
    { hemi: 0.6, sun: 0.7, sunCol: '#ffd8c8', exposure: 1.15, bloom: 0.6 });
  buildSet('fenetre', (g) => { g.add(A.windowScene(true)); g.add(A.sky('#1a0f2e')); const s = mk('shainaW', makeGirl({ ...SHAINA, angryTex: 1 })); s.position.set(0, 1.03, -1.2); g.add(s); A.attachPhone(s); },
    { night: true, bloom: 0.4 });
}
let C_phone = null;

export function frame(A, s, t, lt) {
  for (const n of ['reineCite', 'reineFete', 'reineCh']) { const sq = A.C[n] && A.C[n].userData.seq; if (sq) { const k = Math.floor(t * 9); sq.userData.twinkle.offset.set((k * 0.37) % 1, (k * 0.61) % 1); } }
  const { C, pose, speaking, wt, clamp, ease } = A;
  const talk = speaking(s, t);
  if (s.set === 'cite') { const q = C.reineCite; const k = s.id === 'H2' ? clamp((t - wt(s, 'Clock') + 0.1) / 0.2) : s.id === 'H3' ? clamp((t - wt(s, 'Mago')) / 0.2) : 0;
    pose(q, t, { talk, hips: k < 0.5, raise: k * (1 - clamp((t - wt(s, s.id === 'H3' ? 'Que' : 'Clock') - 1.0) / 0.3)) }); }
  if (s.set === 'fete') { const sh = C.shaina, ry = C.rayan, q = C.reineFete, G = A.SETS.fete.userData.guests;
    q.visible = s.id === 'F3';
    sh.rotation.y = 0.35; ry.rotation.y = -0.35;
    pose(sh, t, { seed: 1, tilt: 0.06, both: false, handout: s.id === 'F2' && t > wt(s, 'demande'), look: s.id === 'F2' ? 0 : 0.3 });
    const lookQ = s.id === 'F3' || s.id === 'F4';
    pose(ry, t, { seed: 2, look: lookQ ? -0.75 : -0.3, phone: 0 });
    if (s.id === 'F4') { ry.rotation.y = -0.1; ry.userData.head.rotation.y = -0.32 + Math.sin(t * 0.8) * 0.04; }
    if (s.id === 'F3') { const k = ease(clamp(lt / 2.0)); q.position.set(-7.5 + 5.4 * k, Math.abs(Math.sin(t * 7)) * 0.05 * (1 - k), 1.2); q.rotation.y = 0.9 - 0.75 * k;
      pose(q, t, { talk, hips: t > wt(s, 'Period') - 0.2, tilt: 0.08 }); q.userData.body.rotation.z = Math.sin(t * 7) * 0.05 * (1 - k);
      G.forEach((c) => { pose(c, t, { seed: c.userData.seed, look: 0 }); c.rotation.y = c.userData.ry + (Math.atan2(q.position.x - c.position.x, q.position.z - c.position.z) - c.userData.ry) * ease(clamp((lt - 0.3) / 0.6)); }); }
    else G.forEach((c) => { c.rotation.y = c.userData.ry; pose(c, t, { seed: c.userData.seed, talk: Math.sin(t * 2 + c.userData.seed) > 0.3 }); }); }
  if (s.set === 'chambre') { const q = C.reineCh; q.position.set(0, 0, 0); q.rotation.y = 0;
    const ph = s.id === 'Q2' ? 1 : 0; C_phone.visible = !!ph;
    if (s.id === 'Q1') pose(q, t, { talk, both: t > wt(s, 'vice') - 0.1 && t < wt(s, 'vice') + 0.9, tilt: t < wt(s, 'moi') + 0.4 ? -0.12 : 0 });
    else if (s.id === 'Q2') pose(q, t, { talk, phone: 0.95, look: -0.1, tilt: 0.1 });
    else if (s.id === 'Q3') pose(q, t, { talk, hips: true, tilt: -0.08, raise: clamp((t - wt(s, 'choisir')) / 0.2) });
    else pose(q, t, { talk, hips: true, tilt: 0.1 }); }
  if (s.set === 'fenetre') { const sh = C.shainaW; const P = sh.userData; P.tex = P.texAngry || P.tex; pose(sh, t, { phone: 1, look: 0.15 + Math.sin(t * 0.7) * 0.1, nod: 0.08 }); }
}

export function cam(A, s, t, lt) {
  const { V3, ease, C } = A; const k = ease(lt / Math.max(0.5, s.vend - s.start));
  const H = (n) => { const p = V3(0, 0, 0); C[n].userData.head.getWorldPosition(p); return p; };
  // plan sur la tête de n : décalage caméra de a à b (travelling), regard dy sous la tête
  const on = (n, a, b, dy = 0.3, fov = 38) => { const h = H(n); return { pos: h.clone().add(a.clone().lerp(b, k * 0.9)), tgt: h.clone().add(V3(0, -dy, 0)), fov }; };
  switch (s.id) {
    case 'H1': case 'H2': case 'H3': return on('reineCite', V3(0.35, -0.3, 4.4), V3(0.2, -0.3, 3.6), 0.42);
    case 'F1': return { pos: V3(0.3, 4.4, 13.5).lerp(V3(0.1, 4.2, 11.0), k * 0.9), tgt: V3(0, 3.2, -2.4), fov: 40 };
    case 'F2': return on('shaina', V3(0.35, -0.2, 4.2), V3(0.2, -0.2, 3.4), 0.6);
    case 'F3': { const q = C.reineFete.position; return { pos: V3(q.x + 1.6, 4.3, q.z + 8.2), tgt: V3(q.x + 0.3, 3.2, q.z), fov: 40 }; }
    case 'F4': return on('rayan', V3(0.5, -0.2, 4.4), V3(0.35, -0.2, 3.6), 0.6);
    case 'Q1': return on('reineCh', V3(0.3, -0.2, 4.2), V3(0.18, -0.2, 3.4), 0.6);
    case 'Q2': return on('reineCh', V3(0.6, -0.4, 5.6), V3(0.4, -0.4, 4.7), 0.95);
    case 'Q3': return on('reineCh', V3(-0.4, -0.3, 4.6), V3(-0.2, -0.3, 3.9), 0.42);
    case 'P1': return on('reineCh', V3(0.6, -0.7, 7.4), V3(0.4, -0.7, 6.4), 1.3);
    case 'W1': return on('shainaW', V3(0.3, -0.15, 4.0), V3(0.15, -0.15, 3.3), 0.45);
  }
  return on('reineCh', V3(0, 0, 4), V3(0, 0, 3.5));
}
export const CAST = { reine: { kind: 'girl', o: REINE }, shaina: { kind: 'girl', o: SHAINA }, rayan: { kind: 'boy', o: RAYAN } };
