// Kit commun des épisodes : mise en scène et caméras pilotées par episode.json (champ "do" et "cam" de chaque plan).
// plan.do = { nom: { talk, hips, tilt, look, nod, sad, lean, turn, seed, phone, both, raiseAt, bothAt, at:[x,z], ry, walk:{from:[x,z],to:[x,z],dur,ry:[a,b]}, face:'autre' } }
// plan.show = ['nom', ...] : ne montrer que ces persos parmi plan.hideable (sinon tous visibles)
// plan.crowd = { look:'nom', at:'mot' } : les invités du décor se tournent vers 'nom'
// plan.cam = { on:'nom', a:[x,y,z], b:[x,y,z], dy, fov } | { pos:[..], pos2:[..], tgt:[..], fov } | { follow:'nom', off:[..], off2:[..], tgt:[..] } ; plan.cam2 = { at:'mot', ...cam }
export function frame(A, s, t, lt, X) {
  const { C, pose, speaking, wt, clamp, ease } = A;
  for (const n in C) { const sq = C[n] && C[n].userData && C[n].userData.seq; if (sq && C[n].visible !== false) { const k = Math.floor(t * 9); sq.userData.twinkle.offset.set((k * 0.37) % 1, (k * 0.61) % 1); } }
  const talk = speaking(s, t), g = A.SETS[s.set];
  if (g && g.userData.hideable) for (const n of g.userData.hideable) C[n].visible = !s.show || s.show.includes(n);
  const D = s.do || {};
  if (!Object.keys(D).length && X.Q[s.set]) D[X.Q[s.set]] = { talk: true, hips: true, tilt: 0.08 };
  for (const n in C) { const c = C[n]; if (!c || !c.userData || c.userData.ry === undefined) continue; if (!c.userData.home) c.userData.home = [c.position.x, c.position.z]; c.position.x = c.userData.home[0]; c.position.z = c.userData.home[1]; c.rotation.y = c.userData.ry; }   // reset (rendu non séquentiel)
  for (const n in D) { const c = C[n], o = D[n]; if (!c) continue;
    if (o.at) { c.position.x = o.at[0]; c.position.z = o.at[1]; }
    if (o.ry !== undefined) c.rotation.y = o.ry;
    if (o.walk) { const w = o.walk, k = ease(clamp(lt / (w.dur || 2.4))); c.position.x = w.from[0] + (w.to[0] - w.from[0]) * k; c.position.z = w.from[1] + (w.to[1] - w.from[1]) * k; if (w.ry) c.rotation.y = w.ry[0] + (w.ry[1] - w.ry[0]) * k; c.position.y = Math.abs(Math.sin(t * 7)) * 0.04 * (1 - k); }
    if (o.face && C[o.face]) c.rotation.y = Math.atan2(C[o.face].position.x - c.position.x, C[o.face].position.z - c.position.z);
    const p = { ...o, talk: o.talk ? talk : false };
    if (o.raiseAt) { const w0 = wt(s, o.raiseAt); p.raise = clamp((t - w0 + 0.1) / 0.2) * (1 - clamp((t - w0 - (o.raiseFor || 1.2)) / 0.3)); }
    if (o.bothAt) { const w0 = wt(s, o.bothAt); p.both = t > w0 - 0.1 && t < w0 + 0.9; }
    if (o.raise !== undefined && !o.raiseAt) p.raise = o.raise;
    pose(c, t, p); }
  if (g && g.userData.guests) { const cr = s.crowd, tgt = cr && C[cr.look]; const t0 = cr && cr.at !== undefined ? wt(s, cr.at) : s.start;
    g.userData.guests.forEach((c) => { const on = tgt && t >= t0 - 0.1; pose(c, t, { seed: c.userData.seed, talk: !on && Math.sin(t * 2 + c.userData.seed) > 0.3 });
      c.rotation.y = on ? c.userData.ry + (Math.atan2(tgt.position.x - c.position.x, tgt.position.z - c.position.z) - c.userData.ry) * ease(clamp((t - t0) / 0.6)) : c.userData.ry; }); }
  if (X.frame) X.frame(A, s, t, lt);
}
export function cam(A, s, t, lt) {
  const { V3, ease, C, wt } = A; const k = ease(lt / Math.max(0.5, s.vend - s.start));
  let c = s.cam || {}; if (s.cam2 && t >= wt(s, s.cam2.at) - 0.05) c = s.cam2;
  const v = (a) => V3(a[0], a[1], a[2]);
  if (c.on) { const h = V3(0, 0, 0); C[c.on].userData.head.getWorldPosition(h); const a = v(c.a || [0.35, -0.2, 4.4]), b = v(c.b || [0.2, -0.2, 3.6]);
    return { pos: h.clone().add(a.lerp(b, k * 0.9)), tgt: h.clone().add(V3(0, -(c.dy ?? 0.5), 0)), fov: c.fov || 38 }; }
  if (c.follow) { const p = C[c.follow].position; const o = v(c.off || [1.6, 4.3, 8.2]), o2 = c.off2 ? v(c.off2) : o.clone(); const tg = v(c.tgt || [0.3, 3.2, 0]);
    return { pos: p.clone().add(o.lerp(o2, k)), tgt: p.clone().add(tg), fov: c.fov || 40 }; }
  if (c.pos) return { pos: v(c.pos).lerp(c.pos2 ? v(c.pos2) : v(c.pos), k * 0.9), tgt: v(c.tgt || [0, 3.2, 0]), fov: c.fov || 40 };
  return { pos: V3(0, 4, 10), tgt: V3(0, 3, 0), fov: 40 };
}
// invités : vrais persos (plus de bonhommes en blocs), tenues simples et propres
export const GUESTS = [
  ['g', { skin: '#a8714c', earrings: 'hoop', hair: { style: 'curls', color: '#1c110b', seed: 9 }, face: { lips: ['#c46a7a', '#9a4a5a', '#5a2a30'] }, outfit: { type: 'dress', color: '#c9a7e8', bardot: '#c9a7e8', necklace: 1, straps: false, sheen: '#efe0ff', shoe: '#c9a7e8', strassBelt: 1 } }],
  ['b', { skin: '#6e4430', seed: 7, tipColor: '#1a1a1a', outfit: { jacket: '#e9e2d6', shirt: '#111', pants: '#e9e2d6', pearls: true, watch: true } }],
  ['g', { skin: '#d9a47c', earrings: 'drop', stone: '#7ad7ff', hair: { style: 'bun', color: '#2a170c', seed: 12 }, face: { lips: ['#d47a8a', '#a4505e', '#5a2a30'] }, outfit: { type: 'dress', color: '#9fd2c8', bardot: '#9fd2c8', necklace: 1, straps: false, sheen: '#e6fff8', shoe: '#9fd2c8' } }],
  ['b', { skin: '#9a6440', seed: 19, hair: 'cornrows', outfit: { jacket: '#1b2a4a', jacketSheen: '#4a6aa0', shirt: '#f4f4f2', pants: '#141416', pearls: false, watch: true } }],
  ['g', { skin: '#b9825c', earrings: 'hoop', hair: { style: 'curls', color: '#24140a', seed: 33 }, outfit: { type: 'dress', color: '#f2b8c6', bardot: '#f2b8c6', necklace: 1, straps: false, sheen: '#ffe6ee', shoe: '#f2b8c6' } }],
  ['b', { skin: '#7a4a30', seed: 5, tipColor: '#d8b36a', outfit: { jacket: '#151515', jacketLeather: 1, shirt: '#ffffff', pants: '#222', pearls: false, watch: false } }]];
export const SPOTS = [[-2.9, -1.0, 0.45], [-4.3, 0.5, 0.6], [2.9, -0.9, -0.45], [4.3, 0.6, -0.6], [-1.7, -3.2, 0.3], [1.7, -3.3, -0.3]];
export function guests(A, g, n = 6, spots = SPOTS, list = GUESTS) { const out = [];
  for (let i = 0; i < n; i++) { const [k, o] = list[i % list.length], [x, z, ry] = spots[i]; const c = k === 'g' ? A.makeGirl(o) : A.makeBoy(o);
    c.position.set(x, 0, z); c.rotation.y = ry; c.userData.ry = ry; c.userData.seed = x; c.scale.setScalar(0.96); g.add(c); out.push(c); }
  g.userData.guests = out; return out; }
export const STD_SETS = { chambre: { hemi: 0.6, sun: 0.7, sunCol: '#ffd8c8', exposure: 1.15, bloom: 0.6 }, fete: { night: true, hemi: 0.6, sun: 0.55, sunCol: '#ffe2bd', exposure: 1.2, bloom: 0.7, warm: 0.02 } };
export function stdHi(names) { const re = new RegExp(names.join('|')); return (w) => { if (/VICE/.test(w)) return '#ff2d55'; if (/REINE|QUEEN|MAGO|BELLE/.test(w)) return '#ffd23f'; if (re.test(w)) return '#7ad7ff'; return null; }; }
