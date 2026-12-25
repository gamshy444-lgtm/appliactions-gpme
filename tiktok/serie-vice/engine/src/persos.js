// ================= PERSONNAGES PREMIUM (moteur série « vice ») =================
// makeGirl(o) : meufs style Cookie (tête ronde avatar, maquillage baddie) — peau, yeux, cheveux, tenue paramétrables
// makeBoy(o)  : mecs style basketteur « fashion » (grand, twists décolorés, tatouages, chaînes, tenues de défilé)
const softG = (g) => (x, y, rx, ry, col) => { const gr = g.createRadialGradient(x, y, 0, x, y, rx); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.translate(x, y); g.scale(1, ry / rx); g.translate(-x, -y); g.fillStyle = gr; g.beginPath(); g.arc(x, y, rx, 0, 7); g.fill(); g.restore(); };

function girlFace(p, mode, cry) {   // mode : 0 fermée, 1 ouverte, 2 clignement
  return canvasTex(1024, 1024, (g) => {
    g.scale(2, 2); const soft = softG(g);
    for (const s of [-1, 1]) { soft(256 + s * 175, 350, 60, 34, 'rgba(120,60,30,0.12)'); soft(256 + s * 145, 305, 58, 32, p.blush || 'rgba(255,110,140,0.42)'); soft(256 + s * 140, 280, 40, 16, 'rgba(255,240,220,0.55)'); }
    soft(256, 285, 14, 50, 'rgba(255,240,225,0.45)');
    if (p.freckles) { const r = rng(9); g.fillStyle = 'rgba(110,55,30,0.45)'; for (let i = 0; i < 60; i++) { const s = r() > 0.5 ? 1 : -1, x = 256 + s * (60 + r() * 110), y = 270 + r() * 70; g.beginPath(); g.arc(x, y, 1.6 + r() * 1.8, 0, 7); g.fill(); } }
    if (p.babyHairs !== false) { g.strokeStyle = p.hairCol || '#1a0f09'; g.lineWidth = 3.2; g.lineCap = 'round';
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const x0 = 256 + s * (150 + i * 22); g.beginPath(); g.moveTo(x0, 8); g.bezierCurveTo(x0 + s * 30, 28 + i * 3, x0 - s * 18, 44 + i * 4, x0 + s * 14, 58 + i * 3); g.bezierCurveTo(x0 + s * 30, 62, x0 + s * 26, 48, x0 + s * 12, 46); g.stroke(); } }
    const eyeY = 228, iris = p.iris || ['#7a4524', '#2a140a'];
    for (const s of [-1, 1]) {
      g.save(); g.translate(256 + s * 100, eyeY + 6); g.scale(s * 1.3, 1.3);
      soft(10, -26, 78, 42, p.shadow || 'rgba(150,80,45,0.75)'); soft(-30, -20, 34, 22, p.shine || 'rgba(255,170,190,0.55)');
      const lid = () => { g.beginPath(); g.moveTo(-58, 8); g.bezierCurveTo(-30, -34, 28, -42, 64, -8); g.bezierCurveTo(36, 22, -24, 28, -58, 8); g.closePath(); };
      if (mode === 2) { g.strokeStyle = '#0b0705'; g.lineWidth = 9; g.beginPath(); g.moveTo(-58, 8); g.bezierCurveTo(-24, 22, 30, 18, 64, -8); g.stroke(); }
      else {
        lid(); g.fillStyle = '#fbf5ef'; g.fill(); g.save(); lid(); g.clip();
        const ir = g.createRadialGradient(6, -2, 4, 6, -2, 30); ir.addColorStop(0, iris[0]); ir.addColorStop(1, iris[1]); g.fillStyle = ir; g.beginPath(); g.arc(6, -2, 29, 0, 7); g.fill();
        g.strokeStyle = 'rgba(0,0,0,0.35)'; g.lineWidth = 2; g.beginPath(); g.arc(6, -2, 28, 0, 7); g.stroke();
        for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; g.strokeStyle = 'rgba(255,230,180,0.18)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(6 + Math.cos(a) * 13, -2 + Math.sin(a) * 13); g.lineTo(6 + Math.cos(a) * 26, -2 + Math.sin(a) * 26); g.stroke(); }
        g.fillStyle = '#090504'; g.beginPath(); g.arc(6, -2, 12, 0, 7); g.fill();
        g.fillStyle = 'rgba(0,0,0,0.28)'; g.fillRect(-70, -50, 150, 24);
        g.fillStyle = '#fff'; g.beginPath(); g.arc(-4, -12, 7, 0, 7); g.fill(); g.beginPath(); g.arc(16, 6, 3, 0, 7); g.fill();
        g.restore();
        g.strokeStyle = '#0b0705'; g.lineWidth = 8; g.beginPath(); g.moveTo(-58, 6); g.bezierCurveTo(-30, -34, 28, -42, 64, -8); g.stroke();
        g.fillStyle = '#0b0705'; g.beginPath(); g.moveTo(58, -14); g.lineTo(96, -34); g.lineTo(62, -2); g.closePath(); g.fill();
        g.lineWidth = 2; g.strokeStyle = 'rgba(40,20,10,0.6)'; g.beginPath(); g.moveTo(-50, 12); g.bezierCurveTo(-20, 26, 30, 22, 60, -4); g.stroke();
        if (p.glitter) { g.fillStyle = 'rgba(255,240,200,0.9)'; const r = rng(3); for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(-40 + r() * 90, -40 + r() * 16, 1 + r() * 1.6, 0, 7); g.fill(); } }
      }
      g.strokeStyle = '#0b0705'; g.lineWidth = 3.4;
      for (let i = 0; i < 11; i++) { const u = i / 10; const x = -50 + u * 108, y = mode === 2 ? 14 - u * 18 : -22 - Math.sin(u * Math.PI) * 14 + u * 6; const L = 14 + u * 22;
        g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 4 + u * 8, y - L * 0.8, x + 10 + u * 14, y - L); g.stroke(); }
      const by = p.angry ? 10 : 0;
      g.fillStyle = p.brow || '#1a0f09'; g.beginPath(); g.moveTo(-60, -60 + by); g.quadraticCurveTo(-10, -92, 34, -94); g.quadraticCurveTo(62, -92, 86, -64);
      g.quadraticCurveTo(58, -82, 32, -82); g.quadraticCurveTo(-8, -80, -58, -44 + by); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(60,35,20,0.7)'; g.lineWidth = 1.5; for (let i = 0; i < 10; i++) { const x = -52 + i * 13; g.beginPath(); g.moveTo(x, -58 - i * 2.5); g.lineTo(x + 9, -70 - i * 2); g.stroke(); }
      if (cry) { g.strokeStyle = 'rgba(15,10,25,0.8)'; g.lineWidth = 6; g.beginPath(); g.moveTo(-4, 26); g.bezierCurveTo(-14, 90, 8, 120, -6, 190); g.stroke(); g.beginPath(); g.moveTo(26, 20); g.bezierCurveTo(30, 70, 18, 100, 28, 150); g.stroke(); }
      g.restore();
    }
    g.strokeStyle = 'rgba(90,45,25,0.55)'; g.lineWidth = 4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(234, 322); g.quadraticCurveTo(244, 334, 256, 330); g.quadraticCurveTo(268, 334, 278, 322); g.stroke();
    g.fillStyle = 'rgba(90,45,25,0.4)'; g.beginPath(); g.ellipse(242, 326, 6, 4, 0.3, 0, 7); g.ellipse(270, 326, 6, 4, -0.3, 0, 7); g.fill();
    if (p.piercing !== false) { g.fillStyle = '#e8e8f0'; g.beginPath(); g.arc(282, 318, 6, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(280, 316, 2.5, 0, 7); g.fill(); }
    if (p.mole) { g.fillStyle = '#2a140a'; g.beginPath(); g.arc(318, 372, 4.5, 0, 7); g.fill(); }
    g.save(); g.translate(256, 402); g.scale(1.12, 1.12);
    const upper = () => { g.beginPath(); g.moveTo(-68, 0); g.bezierCurveTo(-46, -22, -16, -32, 0, -18); g.bezierCurveTo(16, -32, 46, -22, 68, 0); g.bezierCurveTo(30, 8, -30, 8, -68, 0); g.closePath(); };
    const open = mode === 1, dy = open ? 16 : 0, smirk = p.smirk ? 6 : 0;
    const lower = () => { g.beginPath(); g.moveTo(-68, dy - smirk); g.bezierCurveTo(-40, dy + 10, 40, dy + 10, 68, dy); g.bezierCurveTo(52, dy + 44, -52, dy + 44, -68, dy - smirk); g.closePath(); };
    if (open) { g.fillStyle = '#3d0f16'; g.beginPath(); g.ellipse(0, 8, 58, 22, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(-34, -4, 68, 9); }
    const L = p.lips || ['#d98c8e', '#b8646c', '#7e3f3a'];
    const lg = g.createLinearGradient(0, -30, 0, 44); lg.addColorStop(0, L[0]); lg.addColorStop(1, L[1]);
    for (const f of [upper, lower]) { f(); g.fillStyle = lg; g.fill(); g.strokeStyle = L[2]; g.lineWidth = 3; g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,0.65)'; g.beginPath(); g.ellipse(-8, dy + 20, 20, 6, -0.1, 0, 7); g.fill(); g.beginPath(); g.ellipse(-22, -12, 9, 3.5, -0.3, 0, 7); g.fill();
    g.restore();
  });
}

// ---- fourrure : anneau + fibres individuelles (instanciées) ----
function furRing(R, r, sz, arc, n, color, seed) {
  const grp = new THREE.Group();
  const furM = new THREE.MeshStandardMaterial({ color, roughness: 1 });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(R, r * 0.82, 14, 56, arc), furM); grp.add(ring);
  const fiberG = new THREE.ConeGeometry(0.0075, 0.11, 3); fiberG.translate(0, 0.055, 0);
  const I = new THREE.InstancedMesh(fiberG, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95 }), n);
  const rf = rng(seed || 77), m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), col = new THREE.Color(color), hsl = {}; col.getHSL(hsl);
  for (let i = 0; i < n; i++) { const u = rf() * arc, v = rf() * Math.PI * 2;
    const pos = new THREE.Vector3((R + r * 0.75 * Math.cos(v)) * Math.cos(u), (R + r * 0.75 * Math.cos(v)) * Math.sin(u), r * 0.75 * Math.sin(v));
    const nrm = new THREE.Vector3(Math.cos(v) * Math.cos(u), Math.cos(v) * Math.sin(u), Math.sin(v)).add(new THREE.Vector3(rf() - 0.5, rf() - 0.5, rf() - 0.5).multiplyScalar(0.7)).normalize();
    q4.setFromUnitVectors(up, nrm); m4.compose(pos, q4, new THREE.Vector3(1, 0.6 + rf() * 0.8, 1)); I.setMatrixAt(i, m4);
    const c2 = new THREE.Color().setHSL(hsl.h, hsl.s * (0.8 + rf() * 0.3), Math.min(1, hsl.l * (0.9 + rf() * 0.15))); I.setColorAt(i, c2); }
  grp.add(I); return grp;
}
const satin = (c, sheen) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.32, metalness: 0.0, clearcoat: 0.5, clearcoatRoughness: 0.35, sheen: 1, sheenColor: new THREE.Color(sheen || c), sheenRoughness: 0.35 });
const GOLD = () => mat('#f2c14e', { metalness: 0.92, roughness: 0.2 });
const DIAM = () => new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#bfe4ff', emissiveIntensity: 0.9, metalness: 0.2, roughness: 0.02 });

function girlHand(skin, nm, s, nl = 1) {
  const hand = new THREE.Group();
  const palm = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 10), skin); palm.scale.set(1, 1.15, 0.55); hand.add(palm);
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set(-0.075 + i * 0.05, -0.1, 0.01); f.rotation.x = 0.15; hand.add(f);
    const fg = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.1 + (i === 1 || i === 2 ? 0.02 : 0), 4, 8), skin); fg.position.y = -0.06; f.add(fg);
    const nail = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.28 * nl, 6), nm); nail.rotation.x = Math.PI; nail.position.set(0, -0.11 - 0.14 * nl, 0.008); f.add(nail); }
  const th = new THREE.Group(); th.position.set(-s * 0.1, -0.03, 0.04); th.rotation.z = s * 0.75; hand.add(th);
  const tg = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.08, 4, 8), skin); tg.position.y = -0.05; th.add(tg);
  const tn = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.2, 6), nm); tn.rotation.x = Math.PI; tn.position.y = -0.17; th.add(tn);
  return hand;
}

function makeGirl(o = {}) {
  const root = new THREE.Group(), P = {};
  const PR = o.toon ? { L: 1.62, by: 1.863, ty: 1.12, hy: 2.12, hs: 1 } : { L: 1.95, by: 2.24, ty: 1.22, hy: 2.02, hs: 0.62 };   // proportions réelles (~6,5 têtes)
  const skin = mat(o.skin || '#c68a5a', { roughness: 0.42 });
  const out = o.outfit || { type: 'puffer' };
  const nm = new THREE.MeshPhysicalMaterial({ color: o.nails || '#f2c14e', metalness: o.nailsMetal ?? 0.85, roughness: 0.2, clearcoat: 1 });
  const zipM = mat('#e8e8ee', { metalness: 0.9, roughness: 0.25 });
  // ---------------- bas du corps ----------------
  const legs = new THREE.Group(); legs.scale.y = PR.L; root.add(legs); P.legs = legs;
  if (out.type === 'puffer') {
    const pant = new THREE.MeshPhysicalMaterial({ color: out.pants || '#0d1120', roughness: 0.55, sheen: 0.45, sheenColor: new THREE.Color(out.pantsSheen || '#33406a'), sheenRoughness: 0.5, bumpMap: twill, bumpScale: 0.15 });
    const pSeam = mat('#05070f', { roughness: 0.5 });
    const hips = new THREE.Mesh(new THREE.LatheGeometry(lathePts([[0, 1.08], [0.4, 1.1], [0.5, 1.2], [0.47, 1.36], [0.45, 1.46], [0, 1.48]]), 48), pant); hips.scale.z = 0.76; legs.add(hips);
    const wb = new THREE.Mesh(new THREE.TorusGeometry(0.455, 0.022, 8, 48), pSeam); wb.rotation.x = Math.PI / 2; wb.scale.y = 0.76; wb.position.y = 1.43; legs.add(wb);
    const legProf = [[0.285, 1.4], [0.282, 1.2], [0.268, 1.02], [0.255, 0.92], [0.205, 0.64], [0.21, 0.57], [0.185, 0.44], [0.16, 0.26], [0.165, 0.17]];
    for (const s of [-1, 1]) { const lg = new THREE.Group(); lg.position.x = s * 0.25; legs.add(lg);
      lg.add(new THREE.Mesh(thighZ(new THREE.LatheGeometry(lathePts([[0, 1.42], ...legProf, [0, 0.16]]), 36)), pant));
      lg.add(tube([new THREE.Vector3(s * 0.27, 1.1, 0), new THREE.Vector3(s * 0.235, 0.8, 0), new THREE.Vector3(s * 0.2, 0.55, 0), new THREE.Vector3(s * 0.166, 0.22, 0)], 0.006, pSeam, 24));
      const sn = new THREE.Group(); sn.position.set(0, 0, 0.08); sn.scale.y = 1 / PR.L; lg.add(sn); sneaker(sn, out.shoe || '#f3a6b8'); }
  } else if (out.type === 'corset') {
    const legProf = [[0.2, 1.05], [0.2, 0.85], [0.16, 0.62], [0.158, 0.52], [0.125, 0.33], [0.085, 0.2], [0.08, 0.15]];
    for (const s of [-1, 1]) { const lg = new THREE.Group(); lg.position.x = s * 0.22; legs.add(lg); lg.add(new THREE.Mesh(new THREE.LatheGeometry(lathePts([[0, 1.06], ...legProf, [0, 0.14]]), 28), skin));
      const hl = new THREE.Group(); hl.scale.y = 1 / PR.L; hl.position.set(0, 0, 0.05); lg.add(hl); heel(hl, out.shoe || out.color); }
  } else if (out.type === 'tee') {   // ère 2017 : jean skinny déchiré, ourlet roulé, baskets montantes
    const den = new THREE.MeshStandardMaterial({ color: out.jeans || '#3d5f93', roughness: 0.82, map: denimTex, bumpMap: twill, bumpScale: 0.2 });
    const denL = mat(out.jeansLight || '#7d9cc8', { roughness: 0.85 }), seamJ = mat('#c9933a', { roughness: 0.6 });
    const hips = new THREE.Mesh(new THREE.LatheGeometry(lathePts([[0, 1.21], [0.28, 1.22], [0.37, 1.28], [0.405, 1.36], [0.41, 1.46], [0, 1.48]]), 48), den); hips.scale.z = 0.66; legs.add(hips);
    const wb = new THREE.Mesh(new THREE.TorusGeometry(0.418, 0.022, 8, 48), den); wb.rotation.x = Math.PI / 2; wb.scale.y = 0.66; wb.position.y = 1.43; legs.add(wb);
    for (const a of [-1.1, -0.45, 0.45, 1.1, Math.PI]) { const lp = box(0.04, 0.05, 0.03, den, 0.01); lp.position.set(Math.sin(a) * 0.425, 1.42, Math.cos(a) * 0.282); lp.scale.y = 1 / PR.L; legs.add(lp); }
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.012, 14), GOLD()); btn.rotation.x = Math.PI / 2; btn.position.set(0, 1.41, 0.285); btn.scale.y = 1 / PR.L; legs.add(btn);
    const fly = tube([new THREE.Vector3(0.03, 1.39, 0.282), new THREE.Vector3(0.035, 1.28, 0.284), new THREE.Vector3(0, 1.17, 0.27)], 0.004, seamJ, 10); legs.add(fly);
    const fz = (x, r) => 0.66 * Math.sqrt(Math.max(0, r * r - x * x)) + 0.006;
    for (const s of [-1, 1]) {   // poches avant en J + poche à monnaie + couture d'empiècement
      const pk = [[0.13, 1.44], [0.16, 1.35], [0.24, 1.29], [0.34, 1.3], [0.4, 1.36]].map(([x, y]) => new THREE.Vector3(s * x, y, fz(x, 0.414)));
      legs.add(tube(pk, 0.0045, seamJ, 24));
      const cp = [[0.2, 1.42], [0.21, 1.37], [0.29, 1.355], [0.3, 1.41]].map(([x, y]) => new THREE.Vector3(s * x, y, fz(x, 0.414)));
      legs.add(tube(cp, 0.0035, seamJ, 16));
      const yk = [[0.02, 1.25], [0.15, 1.262], [0.28, 1.282], [0.385, 1.3]].map(([x, y]) => new THREE.Vector3(s * x, y, fz(x, 0.39)));
      legs.add(tube(yk, 0.004, seamJ, 16)); }
    const legProf = [[0.25, 1.42], [0.252, 1.3], [0.245, 1.2], [0.215, 1.0], [0.192, 0.8], [0.176, 0.64], [0.168, 0.56], [0.142, 0.44], [0.13, 0.3], [0.13, 0.2]];
    for (const s of [-1, 1]) { const lg = new THREE.Group(); lg.position.x = s * 0.21; lg.rotation.z = s * 0.034; legs.add(lg);
      lg.add(new THREE.Mesh(thighZ(new THREE.LatheGeometry(lathePts([[0, 1.44], ...legProf, [0, 0.19]]), 36)), den));
      lg.add(tube([new THREE.Vector3(s * 0.218, 1.1, 0), new THREE.Vector3(s * 0.2, 0.8, 0), new THREE.Vector3(s * 0.168, 0.55, 0), new THREE.Vector3(s * 0.13, 0.24, 0)], 0.005, seamJ, 24));
      // déchirures : peau visible + fils blancs (genou, cuisse)
      for (const [y, r, w, dx] of (s < 0 ? [[0.56, 0.172, 0.068, 0.01], [0.9, 0.215, 0.045, -0.03]] : [[0.585, 0.17, 0.058, -0.012], [0.8, 0.2, 0.035, 0.05], [1.05, 0.228, 0.03, 0.02]])) { const ox = dx;
        const hole = new THREE.Mesh(new THREE.CircleGeometry(w * 1.25, 24), skin); hole.position.set(ox, y, Math.sqrt(Math.max(0, r * r - ox * ox)) * thighF(y) + 0.004); hole.rotation.y = Math.asin(ox / r); hole.scale.set(1.45, 0.5 / PR.L, 1); lg.add(hole);
        const wht = mat('#f4f1ea', { roughness: 0.95 }), hh = w * 1.25 * 0.5 / PR.L;
        for (let k = 0; k < 3; k++) { const th = box(w * (2.7 - (k % 2) * 0.5), 0.004, 0.004, wht, 0.002); th.position.set(ox + (k % 2 ? 0.006 : -0.004), y - hh * 0.45 + k * hh * 0.45, hole.position.z + 0.003); th.rotation.set(0, hole.rotation.y, (k - 1.5) * 0.05); lg.add(th); }
        for (const e of [1]) { const fr = box(w * 2.9, 0.006, 0.006, wht, 0.003); fr.position.set(ox, y + e * hh * 1.0, hole.position.z + 0.001); fr.rotation.set(0, hole.rotation.y, e * 0.04); lg.add(fr); } }
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.133, 0.017, 10, 32), new THREE.MeshStandardMaterial({ color: new THREE.Color(out.jeans || '#3d5f93').lerp(new THREE.Color('#ffffff'), 0.18), roughness: 0.85, map: denimTex })); cuff.rotation.x = Math.PI / 2; cuff.position.y = 0.235; cuff.scale.z = 1 / PR.L * 1.6; lg.add(cuff);
      const sn = new THREE.Group(); sn.position.set(0, 0, 0.08); sn.scale.set(0.98, 1.08 / PR.L, 1.12); lg.add(sn); if (out.heels) { sn.position.z = 0.05; heel(sn, out.heels); } else highTop(sn, out.shoe || '#ffffff', out.shoeAccent || '#1b2440'); }
  } else {   // robe : jupe satinée (ou sequins) + jambes nues + talons
    const dm = out.sequin ? (P.seq = sequinMat(out.color, out.glow)) : satin(out.color, out.sheen);
    const hem = out.long ? 0.2 : 0.62;
    const prof = [[0, 1.2], [0.455, 1.19], [0.49, 1.08], [0.47, 0.9], [0.44, 0.78], [0.42, 0.7]]; if (out.long) prof.push([0.44, 0.45], [0.5, 0.22]);
    prof.push([interp(prof, hem) + 0.012, hem]);
    const skirt = new THREE.Mesh(new THREE.LatheGeometry(lathePts(prof.filter(([r, y]) => y >= hem).reverse()), 56), dm); skirt.scale.z = 0.76; legs.add(skirt);
    if (out.folds) for (let k = 0; k < 9; k++) { const a = -0.9 + k * 0.22; const fold = tube([new THREE.Vector3(Math.sin(a) * 0.5, 1.3, Math.cos(a) * 0.39), new THREE.Vector3(Math.sin(a) * 0.49, 1.0, Math.cos(a) * 0.38), new THREE.Vector3(Math.sin(a) * 0.43, hem + 0.06, Math.cos(a) * 0.335)], 0.012, dm, 12); legs.add(fold); }
    if (out.sequin || out.strassBelt) { const D = DIAM(), n = 70; for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2; const d = new THREE.Mesh(new THREE.OctahedronGeometry(0.02), D); d.position.set(Math.sin(a) * 0.468, 1.19 + (k % 2) * 0.012, Math.cos(a) * 0.468 * 0.76); d.scale.y = 0.6; legs.add(d); }
      const bt = new THREE.Mesh(new THREE.TorusGeometry(0.462, 0.018, 8, 72), mat('#d9dce4', { metalness: 0.9, roughness: 0.15 })); bt.rotation.x = Math.PI / 2; bt.scale.y = 0.76; bt.position.y = 1.19; legs.add(bt); }
    if (out.feathers) { const fp = [[interp(prof, hem) + 0.012, hem], [interp(prof, hem + 0.12) + 0.012, hem + 0.12]]; legs.add(furShell(fp, hem + 0.01, hem + 0.11, 0, Math.PI * 2, 11000, out.feathers, 31, 0.76, 0.13)); }
    if (out.slit) { const sl = new THREE.Mesh(new THREE.PlaneGeometry(0.09, (1.0 - hem)), skin); sl.position.set(0.2, (1.0 + hem) / 2, 0.36); sl.rotation.y = 0.4; legs.add(sl); }
    const legProf = [[0.2, 1.05], [0.2, 0.85], [0.16, 0.62], [0.158, 0.52], [0.125, 0.33], [0.085, 0.2], [0.08, 0.15]];
    for (const s of [-1, 1]) { const lg = new THREE.Group(); lg.position.x = s * 0.22; legs.add(lg);
      lg.add(new THREE.Mesh(new THREE.LatheGeometry(lathePts([[0, 1.06], ...legProf, [0, 0.14]]), 28), skin));
      const hl = new THREE.Group(); hl.scale.y = 1 / PR.L; hl.position.set(0, 0, 0.05); lg.add(hl); heel(hl, out.shoe || out.color); }
    if (out.belt) { const b = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.014, 6, 64), GOLD()); b.rotation.x = Math.PI / 2; b.scale.y = 0.76; b.position.y = 1.4; legs.add(b);
      for (let k = 0; k < 7; k++) { const a = -0.6 + k * 0.2; const d = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), GOLD()); d.position.set(Math.sin(a) * 0.48, 1.36 - Math.cos(k * 1.3) * 0.02, Math.cos(a) * 0.365); legs.add(d); } }
  }
  // ---------------- buste ----------------
  const body = new THREE.Group(); body.position.y = PR.by; root.add(body); P.body = body; P.baseY = PR.by;
  const trunk = new THREE.Group(); trunk.scale.set(1, PR.ty, 1); body.add(trunk); P.trunk = trunk;
  const torsoProf = (out.type === 'tee' ? [[0, 0.5], [0.39, 0.51]] : [[0, 0.05], [0.44, 0.08], [0.36, 0.35]]).concat([[0.42, 0.62], [0.48, 0.86], [0.45, 0.99], [0.34, 1.1], [0.2, 1.17], [0, 1.18]]);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.19 * (o.toon ? 1 : 0.72), 0.22 * (o.toon ? 1 : 0.78), o.toon ? 0.34 : 0.44, 18), skin); neck.position.y = o.toon ? 1.25 : 1.3; trunk.add(neck);
  P.arms = [];
  if (out.type === 'puffer') {
    const puff = new THREE.MeshPhysicalMaterial({ color: out.color || '#141a30', roughness: 0.34, clearcoat: 0.35, clearcoatRoughness: 0.4, sheen: 0.7, sheenColor: new THREE.Color(out.sheen || '#5c6a9a'), sheenRoughness: 0.5, side: THREE.DoubleSide });
    const seam = mat('#090c18', { roughness: 0.6 });
    const top = new THREE.MeshStandardMaterial({ color: out.top || '#f2c2cd', roughness: 0.8, map: rib });
    const torso = new THREE.Mesh(new THREE.LatheGeometry(lathePts(torsoProf), 40), top); torso.scale.z = 0.72; trunk.add(torso);
    const jProf = [[0.5, 0.3], [0.5, 0.42], [0.55, 0.66], [0.6, 0.86], [0.58, 1.0], [0.46, 1.12], [0.32, 1.18]];
    const jacket = quilt(jProf, 0.3, 1.18, 5, 0.06, 0, Math.PI * 2, puff, 64); jacket.scale.z = 0.8; trunk.add(jacket);
    for (let k = 1; k < 5; k++) { const y = 0.3 + (0.88 * k) / 5, r = interp(jProf, y) + 0.004; const st = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006, 4, 64), seam); st.rotation.x = Math.PI / 2; st.scale.y = 0.8; st.position.y = y; trunk.add(st); }
    const tape = box(0.045, 0.86, 0.03, seam, 0.01); tape.position.set(0, 0.72, 0.46); tape.rotation.x = -0.12; trunk.add(tape);
    const teeth = box(0.016, 0.84, 0.035, zipM, 0.005); teeth.position.set(0, 0.72, 0.475); teeth.rotation.x = -0.12; trunk.add(teeth);
    if (out.fur) { const fr = furRing(0.4, 0.14, 0.86, Math.PI * 2, 6000, out.fur, 77); fr.rotation.x = Math.PI / 2; fr.scale.y = 0.86; fr.position.y = 1.12; trunk.add(fr); }
    else { const cl = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.11, 18, 56), puff); cl.rotation.x = Math.PI / 2; cl.scale.set(1, 0.82, 0.62); cl.position.y = 1.13; trunk.add(cl);
      const cs = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.004, 4, 56), seam); cs.rotation.x = Math.PI / 2; cs.scale.y = 0.82; cs.position.y = 1.2; trunk.add(cs); }
    for (const s of [-1, 1]) {
      const sh = new THREE.Group(); sh.position.set(s * 0.6, 0.97, 0); trunk.add(sh);
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.28, 22, 16), puff); sphere.scale.set(1, 0.95, 0.92); sh.add(sphere);
      sh.add(quilt([[0.27, -0.02], [0.27, -0.25], [0.23, -0.5]], -0.5, -0.02, 3, 0.045, 0, Math.PI * 2, puff, 32));
      const elbow = new THREE.Group(); elbow.position.y = -0.5; elbow.rotation.x = -0.18; sh.add(elbow);
      elbow.add(new THREE.Mesh(new THREE.SphereGeometry(0.235, 18, 12), puff));
      elbow.add(quilt([[0.235, -0.02], [0.22, -0.2], [0.19, -0.38]], -0.38, -0.02, 3, 0.04, 0, Math.PI * 2, puff, 32));
      { const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.115, 0.16, 20), top); cuff.position.y = -0.45; elbow.add(cuff); }
      const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.08, 12), skin); wrist.position.y = -0.5; elbow.add(wrist);
      const hand = girlHand(skin, nm, s, o.nailLen || 1); hand.position.y = -0.6; elbow.add(hand);
      P.arms.push({ sh, hand, s, elbow });
    }
  } else {
    const dm = P.seq || satin(out.color, out.sheen);
    if (out.type === 'corset') girlCorset(legs, trunk, skin, out, P);
    const torso = new THREE.Mesh(new THREE.LatheGeometry(lathePts(torsoProf), 40), skin); torso.scale.z = 0.72; trunk.add(torso);
    if (out.type !== 'corset' && out.type !== 'tee') { const bod = new THREE.Mesh(new THREE.LatheGeometry(lathePts([[0, 0.04], [0.452, 0.08], [0.372, 0.35], [0.432, 0.62], [0.49, 0.82], [0.47, 0.9]]), 48), dm); bod.scale.z = 0.74; trunk.add(bod); }
    if (out.type !== 'corset' && out.type !== 'tee') for (const s of [-1, 1]) { const cup = new THREE.Mesh(new THREE.SphereGeometry(0.19, 28, 18), dm); cup.position.set(s * 0.16, 0.76, 0.17); cup.scale.set(1.05, 0.82, 0.62); trunk.add(cup);
      if (out.straps !== false) trunk.add(tube([new THREE.Vector3(s * 0.2, 0.92, 0.27), new THREE.Vector3(s * 0.3, 1.1, 0.1), new THREE.Vector3(s * 0.28, 1.08, -0.2), new THREE.Vector3(s * 0.2, 0.86, -0.3)], 0.012, out.chainStraps ? GOLD() : dm, 16)); }
    for (const s of [-1, 1]) {
      const sh = new THREE.Group(); sh.position.set(s * 0.45, 0.97, 0); trunk.add(sh);
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.135, 20, 16), skin); ball.scale.set(0.98, 1.55, 0.9); ball.position.set(-s * 0.005, -0.07, 0); sh.add(ball);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 20), skin); cap.scale.set(1.15, 0.5, 0.72); cap.position.set(-s * 0.12, 0.0, 0); sh.add(cap);
      sh.add(new THREE.Mesh(new THREE.LatheGeometry(lathePts([[0, -0.52], [0.082, -0.5], [0.09, -0.38], [0.104, -0.18], [0.122, -0.04], [0.11, 0.04], [0, 0.06]]), 24), skin));
      const elbow = new THREE.Group(); elbow.position.y = -0.5; elbow.rotation.x = -0.18; sh.add(elbow);
      elbow.add(new THREE.Mesh(new THREE.SphereGeometry(0.084, 16, 12), skin));
      elbow.add(new THREE.Mesh(new THREE.LatheGeometry(lathePts([[0, -0.46], [0.058, -0.44], [0.064, -0.36], [0.078, -0.18], [0.084, -0.04], [0, 0.0]]), 24), skin));
      const brace = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.016, 8, 24), GOLD()); brace.rotation.x = Math.PI / 2; brace.position.y = -0.4; elbow.add(brace);
      const hand = girlHand(skin, nm, s, o.nailLen || 1); hand.position.y = -0.52; elbow.add(hand);
      P.arms.push({ sh, hand, s, elbow });
    }
    if (out.type === 'tee') girlTee(trunk, P.arms, out);
    if (out.coat) girlFurCoat(trunk, P.arms, out);
    if (out.gloves) operaGloves(P.arms, out.gloves, skin, nm);
    if (out.halter) halterStrass(trunk);
    if (out.bardot) { const bm = satin(out.bardot, out.sheen); const b = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.09, 20, 64), bm); b.rotation.x = Math.PI / 2; b.scale.set(1, 0.74, 0.75); b.position.y = 0.95; trunk.add(b); }
    if (out.boa) { const b = furRing(0.47, 0.15, 0.86, Math.PI * 2, 14000, out.boa, 41); b.rotation.x = Math.PI / 2; b.scale.y = 0.78; b.position.y = 0.97; trunk.add(b); P.boa = b; }
    if (out.bag) { const bg = luxBag(out.bag, out.bagChain); P.arms[0].hand.add(bg); P.bag = bg; }
    if (out.stole) { const st = furRing(0.62, 0.12, 1, Math.PI, 4500, out.stole, 91); st.rotation.x = -Math.PI / 2; st.position.y = 0.62; st.scale.set(1, 0.75, 1); trunk.add(st); P.stole = st; }
    if (out.necklace) { const nk = new THREE.Group(); const nn = 26; for (let k = 0; k < nn; k++) { const a = -1.25 + k * (2.5 / (nn - 1)); const d = new THREE.Mesh(new THREE.OctahedronGeometry(0.022), DIAM()); d.position.set(Math.sin(a) * 0.24, 1.14 - Math.cos(a) * 0.1 + 0.08, Math.cos(a) * 0.2); nk.add(d); }
      const pend = new THREE.Mesh(new THREE.OctahedronGeometry(0.045), DIAM()); pend.position.set(0, 1.08, 0.255); pend.scale.y = 1.4; nk.add(pend); trunk.add(nk); }
  }
  // ---------------- tête ----------------
  const head = new THREE.Group(); head.position.y = PR.hy; head.scale.setScalar(PR.hs); body.add(head); P.head = head;
  head.add(box(1.15, 1.2, 1.0, skin, 0.34));
  const fp = { ...(o.face || {}), hairCol: (o.hair || {}).color };
  const tex = [girlFace(fp, 0, o.cry), girlFace(fp, 1, o.cry), girlFace(fp, 2, o.cry)];
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 1.12), new THREE.MeshStandardMaterial({ map: tex[0], emissiveMap: tex[0], emissive: '#ffffff', emissiveIntensity: 0.1, transparent: true, roughness: 0.45 })); face.position.z = 0.505; head.add(face);
  if (o.noseRing) { const nr = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.008, 8, 20), GOLD()); nr.position.set(0.065, -0.17, 0.525); head.add(nr); }
  if (o.shades) { const gm = new THREE.MeshPhysicalMaterial({ color: '#120a08', roughness: 0.04, metalness: 0.5, clearcoat: 1, transparent: true, opacity: 0.93 });
    for (const s of [-1, 1]) { const l = box(0.42, 0.25, 0.05, gm, 0.08); l.position.set(s * 0.245, 0.07, 0.54); l.rotation.z = s * -0.08; head.add(l); }
    const br = box(0.1, 0.035, 0.035, GOLD()); br.position.set(0, 0.13, 0.55); head.add(br); P.shades = true; }
  P.face = face; P.tex = tex;
  if (o.angryTex) P.texAngry = [girlFace({ ...fp, angry: 1 }, 0), girlFace({ ...fp, angry: 1 }, 1), girlFace({ ...fp, angry: 1 }, 2)];
  // boucles d'oreilles
  const ear = o.earrings || 'drop';
  for (const s of [-1, 1]) { const e = new THREE.Group(); e.position.set(s * 0.585, -0.22, 0.08); head.add(e);
    if (ear === 'hoop') { const h = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.022, 10, 32), GOLD()); h.position.y = -0.17; h.rotation.y = Math.PI / 2; e.add(h); }
    else if (ear === 'diamond') { for (let k = 0; k < 3; k++) { const d = new THREE.Mesh(new THREE.OctahedronGeometry(0.035 + k * 0.01), DIAM()); d.position.set(s * 0.02, -0.06 - k * 0.09, 0); e.add(d); } }
    else { e.add(box(0.04, 0.14, 0.14, GOLD(), 0.01));
      const stone = box(0.03, 0.1, 0.1, new THREE.MeshStandardMaterial({ color: o.stone || '#b48cff', emissive: o.stone || '#6a3fd0', emissiveIntensity: 0.7, metalness: 0.3, roughness: 0.05 }), 0.01); stone.position.x = s * 0.02; e.add(stone); } }
  // ---------------- cheveux ----------------
  const hr = o.hair || {}, hcol = hr.color || '#1c110b';
  const hairM = mat(hcol, { roughness: 0.26, metalness: 0.18 });
  const cap = box(1.2, 0.42, 1.06, hairM, 0.2); cap.position.set(0, 0.46, -0.03); head.add(cap);
  const capB = box(1.2, 0.95, 0.32, hairM, 0.16); capB.position.set(0, 0.1, -0.41); head.add(capB);
  const hc = (hr.tones || ['#24150d', '#2e1a0f', '#3a2213', '#1c110b', '#4a2c18', '#2a170c']).map(c => mat(c, { roughness: 0.38, metalness: 0.08 }));
  const rb = rng(hr.seed || 321);
  if ((hr.style || 'bun') === 'bun') {
    const strandM = mat(hr.strand || '#3a2415', { roughness: 0.3, metalness: 0.12 });
    for (let i = 0; i < 18; i++) { const x = -0.5 + i * (1.0 / 17); head.add(tube([new THREE.Vector3(x, 0.52, 0.5), new THREE.Vector3(x * 0.85, 0.66, 0.3), new THREE.Vector3(x * 0.55, 0.69, 0.0), new THREE.Vector3(x * 0.3, 0.75, -0.12)], 0.011, strandM, 16)); }
    const tie = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.06, 10, 28), hairM); tie.rotation.x = Math.PI / 2; tie.position.set(0, 0.7, -0.1); head.add(tie);
    const bun = new THREE.Group(); bun.position.set(0, 1.08, -0.1); head.add(bun);
    bun.add(new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 18), mat('#1f120b', { roughness: 0.55 })));
    for (let i = 0; i < 150; i++) { const az = rb() * Math.PI * 2, pol = Math.acos(1 - rb() * 1.75);
      const n = new THREE.Vector3(Math.sin(pol) * Math.sin(az), Math.cos(pol), Math.sin(pol) * Math.cos(az));
      bun.add(curlTube(n.clone().multiplyScalar(0.36), n.clone().add(new THREE.Vector3(0, -0.15, 0)).normalize(), 0.12 + rb() * 0.1, 0.045 + rb() * 0.02, 1.8 + rb(), rb() * 6, hc[i % hc.length])); }
    bun.scale.set(1.15, 1.0, 1.1);
    for (const s of [-1, 1]) head.add(curlTube(new THREE.Vector3(s * 0.56, 0.32, 0.3), new THREE.Vector3(s * 0.1, -1, 0.05), 0.42, 0.04, 3.2, s * 3, hc[1]));
  } else if (hr.style === 'straight') {   // longs cheveux lisses (2017), raie sur le côté, baby hairs
    const sM = (i) => hc[i % hc.length], side = hr.part || 1;
    const back = box(1.05, 2.6, 0.1, mat(hcol, { roughness: 0.4, metalness: 0.1 }), 0.05); back.position.set(0, -1.05, -0.78); back.rotation.x = -0.05; head.add(back);
    for (let i = 0; i < 110; i++) { const a = -1.75 + (i / 109) * 3.5 + (rb() - 0.5) * 0.04, len = 2.45 + rb() * 0.35;
      const b = new THREE.Vector3(Math.sin(a) * 0.62, 0.42, -Math.cos(a) * 0.52 + 0.02), m1 = new THREE.Vector3(Math.sin(a) * 0.7, -0.35, -Math.cos(a) * 0.62 - 0.12),
        m2 = new THREE.Vector3(Math.sin(a) * 0.66, -1.2, -0.62 - Math.cos(a) * 0.14), e = new THREE.Vector3(Math.sin(a) * 0.6, 0.42 - len, -0.7 - Math.cos(a) * 0.1);
      head.add(tube([b, m1, m2, e], 0.034 + rb() * 0.01, sM(i), 20)); }
    for (const s of [-1, 1]) for (let k = 0; k < 9; k++) { const x0 = s * (0.5 + k * 0.02), dz = k * 0.035, len = (s === side ? 2.5 : 2.2) - k * 0.05;
      head.add(tube([new THREE.Vector3(x0 * 0.9, 0.55, 0.36 - dz), new THREE.Vector3(x0 * 1.14, 0.05, 0.4 - dz), new THREE.Vector3(x0 * 1.2, -0.7, 0.46 - dz * 0.5), new THREE.Vector3(x0 * 1.16, -1.45, 0.55), new THREE.Vector3(x0 * 1.02, 0.55 - len, 0.6)], 0.036, sM(k + (s > 0 ? 2 : 0)), 28)); }
    const px = side * 0.2; const part = box(0.02, 0.03, 0.55, mat('#6a4a38'), 0.01); part.position.set(px, 0.675, 0.1); head.add(part);
    for (let k = 0; k < 16; k++) { const t = k / 15, x = px + (t - 0.5) * 0.04; const toSide = k < 10 ? -side : side;
      head.add(tube([new THREE.Vector3(x, 0.68, 0.5 - t * 0.6), new THREE.Vector3(x + toSide * 0.35, 0.66, 0.46 - t * 0.55), new THREE.Vector3(toSide * 0.6, 0.45, 0.4 - t * 0.5)], 0.03, sM(k), 14)); }
    const bh = mat(hcol, { roughness: 0.5 }); for (const s of [-1, 1]) for (let k = 0; k < 5; k++) head.add(tube([new THREE.Vector3(s * (0.3 + k * 0.05), 0.55, 0.505), new THREE.Vector3(s * (0.34 + k * 0.05), 0.49, 0.51), new THREE.Vector3(s * (0.3 + k * 0.05), 0.45, 0.512)], 0.006, bh, 8));
  } else if (hr.style === 'curls') {   // longues boucles volumineuses (métisse), raie au milieu
    const mass = new THREE.Mesh(new THREE.SphereGeometry(0.72, 28, 20), mat(hcol, { roughness: 0.6 })); mass.scale.set(1.12, 1.35, 0.78); mass.position.set(0, -0.2, -0.42); head.add(mass);
    for (const s of [-1, 1]) { const side = new THREE.Mesh(new THREE.SphereGeometry(0.4, 20, 14), mat(hcol, { roughness: 0.6 })); side.scale.set(0.55, 1.6, 0.8); side.position.set(s * 0.66, -0.25, -0.05); head.add(side); }
    const part = box(0.02, 0.05, 0.5, mat('#5a3a28'), 0.01); part.position.set(0, 0.67, 0.12); head.add(part);
    for (let i = 0; i < 230; i++) { const az = (rb() - 0.5) * Math.PI * 1.5 + Math.PI, y = 0.55 - rb() * 1.55;
      const rad = 0.62 + 0.18 * (1 - Math.abs(y + 0.2));
      const base = new THREE.Vector3(Math.sin(az) * rad * 1.05, y, Math.cos(az) * rad * 0.75 - 0.3);
      if (base.z > 0.1 && Math.abs(base.x) < 0.62) continue;
      const dir = new THREE.Vector3(Math.sin(az) * 0.3, -1, Math.cos(az) * 0.2).normalize();
      head.add(curlTube(base, dir, 0.22 + rb() * 0.2, 0.05 + rb() * 0.025, 2 + rb() * 1.5, rb() * 6, hc[i % hc.length])); }
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) head.add(curlTube(new THREE.Vector3(s * (0.54 + k * 0.05), 0.35 - k * 0.05, 0.32 - k * 0.12), new THREE.Vector3(s * 0.08, -1, 0.06), 0.95 - k * 0.12, 0.055, 4.5, s * 2 + k, hc[(k + 2) % hc.length]));
  }
  if (o.crownHair) { const cr = new THREE.Group(); for (let k = 0; k < 7; k++) { const a = -0.9 + k * 0.3; const sp = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.22 + (k % 2) * 0.1, 4), GOLD()); sp.position.set(Math.sin(a) * 0.46, 0.8, Math.cos(a) * 0.38); cr.add(sp); const d = new THREE.Mesh(new THREE.OctahedronGeometry(0.03), DIAM()); d.position.set(Math.sin(a) * 0.48, 0.72, Math.cos(a) * 0.4); cr.add(d); } head.add(cr); }
  if (out.veil) P.veil = bridalVeil(head, out.veil);
  if (out.overskirt) overskirt(legs, out.overskirt);
  if (out.ring) engagementRing(P.arms[1].hand);
  root.userData = P; root.userData.kind = 'girl';
  return root;
}
function sneaker(sn, accent) {
  const sole = box(0.34, 0.1, 0.72, mat('#fafafa', { roughness: 0.6 }), 0.05); sole.position.y = 0.05; sn.add(sole);
  const mid = box(0.35, 0.03, 0.73, mat(accent, { roughness: 0.5 }), 0.015); mid.position.y = 0.105; sn.add(mid);
  const upper = box(0.31, 0.2, 0.64, mat('#f5f5f5', { roughness: 0.45 }), 0.1); upper.position.set(0, 0.2, -0.01); sn.add(upper);
  const toe = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat('#ececec', { roughness: 0.5 })); toe.scale.set(1, 0.7, 1.15); toe.position.set(0, 0.12, 0.17); sn.add(toe);
  const panel = box(0.325, 0.09, 0.3, mat(accent, { roughness: 0.4 }), 0.04); panel.position.set(0, 0.18, -0.12); sn.add(panel);
  for (let i = 0; i < 4; i++) { const lace = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 6), mat('#ffffff')); lace.rotation.z = Math.PI / 2; lace.position.set(0, 0.29 - i * 0.012, 0.12 - i * 0.06); sn.add(lace); }
}
function heel(g, c) {
  const m = new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 });
  const sole = box(0.2, 0.03, 0.5, mat('#1a0a0a'), 0.012); sole.position.set(0, 0.11, 0.04); sole.rotation.x = 0.32; g.add(sole);
  const vamp = box(0.2, 0.1, 0.22, m, 0.06); vamp.position.set(0, 0.08, 0.2); vamp.rotation.x = 0.2; g.add(vamp);
  const cup = box(0.18, 0.1, 0.12, m, 0.04); cup.position.set(0, 0.24, -0.16); g.add(cup);
  const st = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.01, 0.2, 8), m); st.position.set(0, 0.1, -0.18); g.add(st);
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.012, 6, 20), m); strap.rotation.x = Math.PI / 2; strap.position.set(0, 0.3, -0.06); g.add(strap);
}

// ---------------- MECS ----------------
function tatTex(skinC, seed, w = 512, h = 256) {
  return canvasTex(w, h, (c) => { c.fillStyle = skinC; c.fillRect(0, 0, w, h); const r = rng(seed);
    c.strokeStyle = 'rgba(18,12,22,0.78)'; c.fillStyle = 'rgba(18,12,22,0.78)'; c.lineWidth = 3; c.lineCap = 'round';
    // rose + script + étoiles (traits fins façon tatouage)
    const rose = (x, y, s) => { for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(x + Math.cos(k * 1.3) * s * 0.2, y + Math.sin(k * 1.3) * s * 0.2, s * (0.25 + k * 0.12), k, k + 3.6); c.stroke(); }
      c.beginPath(); c.moveTo(x - s * 0.6, y + s * 0.4); c.quadraticCurveTo(x - s * 1.1, y + s * 0.2, x - s * 0.9, y - s * 0.2); c.stroke(); c.beginPath(); c.moveTo(x + s * 0.6, y + s * 0.4); c.quadraticCurveTo(x + s * 1.1, y + s * 0.3, x + s, y - s * 0.1); c.stroke(); };
    rose(w * 0.25, h * 0.5, 40); rose(w * 0.78, h * 0.42, 30);
    c.font = 'italic 700 34px M'; c.fillText('blessed', w * 0.42, h * 0.78);
    for (let k = 0; k < 6; k++) { const x = r() * w, y = r() * h * 0.4; c.beginPath(); for (let i = 0; i < 5; i++) { const a = i * 2.513; c.lineTo(x + Math.cos(a) * 9, y + Math.sin(a) * 9); } c.closePath(); c.stroke(); }
  });
}
function boyFace(p, mode) {
  return canvasTex(1024, 1024, (g) => {
    g.scale(2, 2); const soft = softG(g);
    for (const s of [-1, 1]) { soft(256 + s * 185, 340, 60, 70, 'rgba(30,15,8,0.22)'); soft(256 + s * 138, 272, 52, 18, 'rgba(255,215,180,0.16)'); }
    soft(256, 282, 12, 52, 'rgba(255,215,185,0.22)');
    const eyeY = 232, iris = p.iris || ['#4a2a14', '#140904'];
    for (const s of [-1, 1]) {
      g.save(); g.translate(256 + s * 98, eyeY); g.scale(s * 1.22, 1.22);
      soft(4, -10, 66, 30, 'rgba(25,12,6,0.35)');
      const lid = () => { g.beginPath(); g.moveTo(-54, 6); g.bezierCurveTo(-28, -24, 26, -30, 58, -4); g.bezierCurveTo(30, 18, -24, 22, -54, 6); g.closePath(); };
      if (mode === 2) { g.strokeStyle = '#0b0705'; g.lineWidth = 7; g.beginPath(); g.moveTo(-54, 6); g.bezierCurveTo(-22, 16, 28, 14, 58, -4); g.stroke(); }
      else { lid(); g.fillStyle = '#f2ebe2'; g.fill(); g.save(); lid(); g.clip();
        const ir = g.createRadialGradient(4, 0, 3, 4, 0, 24); ir.addColorStop(0, iris[0]); ir.addColorStop(1, iris[1]); g.fillStyle = ir; g.beginPath(); g.arc(4, 0, 23, 0, 7); g.fill();
        g.fillStyle = '#060302'; g.beginPath(); g.arc(4, 0, 10, 0, 7); g.fill();
        g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(-70, -42, 150, 22);
        g.fillStyle = '#fff'; g.beginPath(); g.arc(-5, -9, 6, 0, 7); g.fill(); g.beginPath(); g.arc(13, 6, 2.5, 0, 7); g.fill(); g.restore();
        g.strokeStyle = '#0b0705'; g.lineWidth = 6; g.beginPath(); g.moveTo(-54, 5); g.bezierCurveTo(-28, -24, 26, -30, 58, -4); g.stroke();
        g.lineWidth = 1.8; g.strokeStyle = 'rgba(20,10,5,0.6)'; g.beginPath(); g.moveTo(-48, 10); g.bezierCurveTo(-18, 22, 28, 18, 54, 0); g.stroke();
        g.strokeStyle = 'rgba(20,10,5,0.35)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-46, -20); g.bezierCurveTo(-20, -40, 26, -42, 56, -18); g.stroke(); }
      g.fillStyle = p.brow || '#0b0705'; const by = p.angry ? 8 : 0;
      g.beginPath(); g.moveTo(-64, -46 + by); g.quadraticCurveTo(-10, -70, 72, -60); g.lineTo(70, -46); g.quadraticCurveTo(-8, -54, -62, -32 + by); g.closePath(); g.fill();
      if (p.browSlit && s === 1) { g.save(); g.globalCompositeOperation = 'destination-out'; g.fillRect(36, -72, 7, 32); g.restore(); }
      g.restore();
    }
    // nez
    g.strokeStyle = 'rgba(40,20,10,0.6)'; g.lineWidth = 4.5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(222, 324); g.quadraticCurveTo(236, 342, 256, 336); g.quadraticCurveTo(276, 342, 290, 324); g.stroke();
    g.fillStyle = 'rgba(30,14,6,0.55)'; g.beginPath(); g.ellipse(238, 332, 8, 5, 0.3, 0, 7); g.ellipse(274, 332, 8, 5, -0.3, 0, 7); g.fill();
    // moustache fine + bouc
    if (p.beard !== false) { const r = rng(5); g.fillStyle = 'rgba(8,5,3,0.75)';
      g.beginPath(); g.moveTo(196, 376); g.quadraticCurveTo(256, 352, 316, 376); g.quadraticCurveTo(256, 366, 196, 376); g.fill();
      for (let i = 0; i < 700; i++) { const a = r() * Math.PI, rr_ = 150 + r() * 70; const x = 256 + Math.cos(a) * rr_ * 0.8, y = 330 + Math.sin(a) * rr_ * 0.95; if (y < 420 && Math.abs(x - 256) < 120) continue; g.globalAlpha = 0.35; g.fillRect(x, y, 2, 2); }
      g.globalAlpha = 1; for (let i = 0; i < 260; i++) { const a = r() * 7, d = Math.sqrt(r()); g.fillStyle = 'rgba(8,5,3,0.55)'; g.fillRect(256 + Math.cos(a) * d * 40, 470 + Math.sin(a) * d * 20, 2.2, 2.2); } }
    // lèvres
    g.save(); g.translate(256, 404);
    const L = p.lips || ['#6e3a32', '#4e2620', '#2e1410'], open = mode === 1, dy = open ? 14 : 0;
    const upper = () => { g.beginPath(); g.moveTo(-60, 0); g.bezierCurveTo(-40, -16, -14, -22, 0, -12); g.bezierCurveTo(14, -22, 40, -16, 60, 0); g.bezierCurveTo(26, 6, -26, 6, -60, 0); g.closePath(); };
    const lower = () => { g.beginPath(); g.moveTo(-60, dy); g.bezierCurveTo(-34, dy + 8, 34, dy + 8, 60, dy); g.bezierCurveTo(44, dy + 36, -44, dy + 36, -60, dy); g.closePath(); };
    if (open) { g.fillStyle = '#2a0a0e'; g.beginPath(); g.ellipse(0, 7, 52, 18, 0, 0, 7); g.fill(); g.fillStyle = p.grill ? '#e9f2ff' : '#fff'; g.fillRect(-32, -3, 64, 9); if (p.grill) { g.fillStyle = '#9fd8ff'; for (let k = 0; k < 6; k++) g.fillRect(-30 + k * 11, -2, 4, 4); } }
    const lg = g.createLinearGradient(0, -24, 0, 40); lg.addColorStop(0, L[0]); lg.addColorStop(1, L[1]);
    for (const f of [upper, lower]) { f(); g.fillStyle = lg; g.fill(); g.strokeStyle = L[2]; g.lineWidth = 2.5; g.stroke(); }
    g.fillStyle = 'rgba(255,255,255,0.22)'; g.beginPath(); g.ellipse(-6, dy + 18, 16, 4, 0, 0, 7); g.fill();
    g.restore();
    if (p.faceTat) { g.fillStyle = 'rgba(15,10,20,0.75)'; g.font = '700 22px M'; g.save(); g.translate(150, 300); g.rotate(-0.2); g.fillText('✝', 0, 0); g.restore(); }
  });
}
function makeBoy(o = {}) {
  const root = new THREE.Group(), P = {}, out = o.outfit || {};
  const PR = o.toon ? { L: 1.74, by: 2.02, ty: 1.1, hy: 2.16, hs: 1 } : { L: 2.08, by: 2.42, ty: 1.2, hy: 2.06, hs: 0.62 };
  const skinC = o.skin || '#5e3a26';
  const skin = mat(skinC, { roughness: 0.45 });
  const tatM = new THREE.MeshStandardMaterial({ map: tatTex(skinC, 3), roughness: 0.45 });
  const LS = PR.L;
  const legs = new THREE.Group(); legs.scale.y = LS; root.add(legs);
  const pantM = new THREE.MeshPhysicalMaterial({ color: out.pants || '#111', roughness: 0.6, sheen: 0.5, sheenColor: new THREE.Color(out.pantsSheen || '#444'), bumpMap: twill, bumpScale: 0.12 });
  const hips = new THREE.Mesh(new THREE.LatheGeometry(lathePts([[0, 0.88], [0.44, 0.9], [0.5, 1.05], [0.48, 1.2], [0.46, 1.36], [0.45, 1.46], [0, 1.48]]), 40), pantM); hips.scale.z = 0.74; legs.add(hips);
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.455, 0.028, 8, 48), mat(out.belt || '#120d0a', { roughness: 0.35 })); belt.rotation.x = Math.PI / 2; belt.scale.y = 0.74; belt.position.y = 1.42; legs.add(belt);
  const buckle = box(0.16, 0.06, 0.03, GOLD(), 0.01); buckle.position.set(0, 1.42, 0.345); legs.add(buckle);
  const wide = out.wide ? 0.04 : 0;
  const lp = [[0.29, 1.12], [0.28, 0.9], [0.25 + wide, 0.6], [0.24 + wide, 0.3], [0.245 + wide * 1.3, 0.17]];
  P.legPiv = [];
  for (const s of [-1, 1]) { const lg = new THREE.Group(); lg.position.set(s * 0.25, 1.12, 0); legs.add(lg); P.legPiv.push(lg);
    const inner = new THREE.Group(); inner.position.y = -1.12; lg.add(inner);
    inner.add(new THREE.Mesh(new THREE.LatheGeometry(lathePts([[0, 1.13], ...lp, [0, 0.16]]), 32), pantM));
    inner.add(tube([new THREE.Vector3(0, 1.1, 0.27), new THREE.Vector3(0, 0.6, 0.255 + wide), new THREE.Vector3(0, 0.2, 0.25 + wide)], 0.006, mat('#000'), 10));
    const sh = new THREE.Group(); sh.scale.y = 1 / LS; sh.position.set(0, 0, 0.08); inner.add(sh);
    if (out.shoes === 'boots') { const b = box(0.36, 0.42, 0.66, mat('#1a1410', { roughness: 0.35 }), 0.1); b.position.set(0, 0.2, 0); sh.add(b); const so = box(0.38, 0.08, 0.7, mat('#e8dcc0'), 0.03); so.position.y = 0.04; sh.add(so); }
    else if (out.shoes === 'chunky') chunky(sh, out.shoeAccent || '#111');
    else sneaker(sh, out.shoeAccent || '#111');
    if (out.cargo) { const pk = box(0.2, 0.24, 0.1, pantM, 0.03); pk.position.set(s * 0.27, 0.62, 0.04); pk.rotation.y = s * Math.PI / 2; inner.add(pk); const fl = box(0.21, 0.05, 0.11, pantM, 0.02); fl.position.set(s * 0.28, 0.74, 0.04); fl.rotation.y = s * Math.PI / 2; inner.add(fl);
      for (let k = 0; k < 3; k++) { const st = new THREE.Mesh(new THREE.TorusGeometry(0.25 + wide, 0.012, 5, 28), pantM); st.rotation.x = Math.PI / 2 + (k - 1) * 0.12; st.position.y = 0.2 + k * 0.04; inner.add(st); } } }
  const body = new THREE.Group(); body.position.y = PR.by; root.add(body); P.body = body; P.baseY = PR.by;
  const trunk = new THREE.Group(); trunk.scale.set(1.06, PR.ty, 1); body.add(trunk); P.trunk = trunk;
  const tp = [[0, 0.02], [0.43, 0.06], [0.42, 0.4], [0.47, 0.7], [0.55, 0.95], [0.5, 1.07], [0.3, 1.17], [0, 1.19]];
  const chest = new THREE.Mesh(new THREE.LatheGeometry(lathePts(tp), 40), tatM); chest.scale.z = 0.68; trunk.add(chest);
  const shirtM = out.shirtSatin ? satin(out.shirt || '#0c0c0e', out.shirtSheen || '#555') : mat(out.shirt || '#0c0c0e', { roughness: 0.6, map: rib });
  const sp = tp.map(([r, y]) => [r ? r + 0.012 : 0, y]);
  const low = new THREE.Mesh(new THREE.LatheGeometry(lathePts(sp.filter(([r, y]) => y <= 0.75).concat([[interp(sp, 0.75), 0.75]])), 44), shirtM); low.scale.z = 0.69; trunk.add(low);
  const gapA = out.open ? 0.32 : 0.06;
  const upS = new THREE.Mesh(new THREE.LatheGeometry(lathePts([[interp(sp, 0.74), 0.74], ...sp.filter(([r, y]) => y > 0.75 && r > 0)]), 44, gapA, Math.PI * 2 - gapA * 2), shirtM); upS.scale.z = 0.69; trunk.add(upS);
  for (const s of [-1, 1]) { const col = box(0.2, 0.03, 0.16, shirtM, 0.01); col.position.set(s * 0.15, 1.12, 0.26); col.rotation.set(-0.6, 0, s * 0.5); trunk.add(col); }
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(o.toon ? 0.2 : 0.16, o.toon ? 0.23 : 0.19, o.toon ? 0.36 : 0.46, 18), tatM); neck.position.y = o.toon ? 1.26 : 1.31; trunk.add(neck);
  // veste
  P.arms = [];
  const jk = out.jacket ? (out.jacketLeather ? new THREE.MeshPhysicalMaterial({ color: out.jacket, roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.25 }) : new THREE.MeshPhysicalMaterial({ color: out.jacket, roughness: 0.7, sheen: 0.6, sheenColor: new THREE.Color(out.jacketSheen || '#ffffff'), bumpMap: twill, bumpScale: 0.1 })) : null;
  if (jk) {
    const jp = [[0.47, -0.18], [0.47, 0.1], [0.46, 0.4], [0.51, 0.7], [0.6, 0.95], [0.55, 1.08], [0.36, 1.16]];
    const ga = out.jacketClosed ? 0.08 : 0.5;
    const jac = new THREE.Mesh(new THREE.LatheGeometry(lathePts(jp), 56, ga, Math.PI * 2 - ga * 2), jk); jac.scale.z = 0.74; jac.material.side = THREE.DoubleSide; trunk.add(jac);
    for (const s of [-1, 1]) { const lap = box(0.13, 0.5, 0.03, jk, 0.02); lap.position.set(s * 0.2, 0.92, 0.37); lap.rotation.set(-0.25, s * 0.35, s * 0.32); trunk.add(lap);
      const pk = box(0.24, 0.02, 0.06, jk, 0.01); pk.position.set(s * 0.32, 0.15, 0.33); pk.rotation.y = s * 0.5; trunk.add(pk); }
    if (out.pin) { const pin = new THREE.Mesh(new THREE.OctahedronGeometry(0.04), DIAM()); pin.position.set(0.26, 0.95, 0.4); trunk.add(pin); }
  }
  let vars = null; if (out.varsity) vars = boyVarsity(trunk, out);
  const sleeveM = vars ? vars.sleeve : (jk || shirtM);
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(s * 0.6, 0.96, 0); trunk.add(sh);
    const up = new THREE.Mesh(new THREE.LatheGeometry(lathePts([[0.01, 0.17], [0.12, 0.15], [0.185, 0.08], [0.2, -0.02], [0.195, -0.25], [0.18, -0.52]].reverse()), 28), sleeveM); up.scale.z = 0.92; sh.add(up);
    const elbow = new THREE.Group(); elbow.position.y = -0.5; elbow.rotation.x = -0.15; sh.add(elbow);
    const eb = new THREE.Mesh(new THREE.SphereGeometry(0.168, 20, 14), sleeveM); eb.scale.z = 0.92; elbow.add(eb);
    const fa = new THREE.Mesh(new THREE.LatheGeometry(lathePts([[0.174, 0.02], [0.165, -0.2], [0.152, -0.42]].reverse()), 28), sleeveM); fa.scale.z = 0.92; elbow.add(fa);
    if (vars) { const cf = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.15, 0.12, 20), vars.rib); cf.position.y = -0.45; elbow.add(cf); }
    const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.09, 0.12, 12), tatM); wrist.position.y = -0.5; elbow.add(wrist);
    if (s === 1 && out.watch !== false) { const w = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 8, 20), GOLD()); w.rotation.x = Math.PI / 2; w.position.y = -0.45; elbow.add(w); const face_ = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.03, 16), DIAM()); face_.position.set(0, -0.45, 0.1); face_.rotation.x = Math.PI / 2; elbow.add(face_); }
    const hand = new THREE.Group(); hand.position.y = -0.62; elbow.add(hand);
    const palm = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 10), tatM); palm.scale.set(1, 1.15, 0.6); hand.add(palm);
    for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.12, 4, 8), skin); f.position.set(-0.085 + i * 0.057, -0.17, 0.01); hand.add(f);
      if (i === 1 || i === 3) { const ring = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.012, 6, 14), i === 1 ? GOLD() : DIAM()); ring.rotation.x = Math.PI / 2; ring.position.set(-0.085 + i * 0.057, -0.15, 0.01); hand.add(ring); } }
    const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.09, 4, 8), skin); th.position.set(-s * 0.12, -0.06, 0.05); th.rotation.z = s * 0.75; hand.add(th);
    P.arms.push({ sh, hand, s, elbow });
  }
  // bijoux : chaîne cubaine + perles
  const cuban = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.03, 8, 48), GOLD()); cuban.rotation.x = Math.PI / 2 + 0.45; cuban.scale.set(1, 0.85, 1); cuban.position.set(0, 1.1, 0.05); trunk.add(cuban);
  if (out.pearls !== false) { const n = 40, pm = new THREE.MeshPhysicalMaterial({ color: '#fff8ee', roughness: 0.15, clearcoat: 1, sheen: 1, sheenColor: new THREE.Color('#ffd6f0') });
    const I = new THREE.InstancedMesh(new THREE.SphereGeometry(0.024, 10, 8), pm, n); const m4 = new THREE.Matrix4();
    for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; m4.makeTranslation(Math.sin(a) * 0.25, 1.18 - (Math.cos(a) * 0.5 + 0.5) * 0.12, Math.cos(a) * 0.21 + 0.03); I.setMatrixAt(k, m4); } trunk.add(I); }
  if (out.pendant) { const pd = new THREE.Mesh(new THREE.OctahedronGeometry(0.07), DIAM()); pd.scale.y = 1.4; pd.position.set(0, 0.86, 0.4); trunk.add(pd); }
  // tête
  const head = new THREE.Group(); head.position.y = PR.hy; head.scale.setScalar(PR.hs); body.add(head); P.head = head;
  const hd = box(1.06, 1.18, 0.98, skin, 0.3); head.add(hd);
  const fp = o.face || {};
  const tex = [boyFace(fp, 0), boyFace(fp, 1), boyFace(fp, 2)];
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.04, 1.1), new THREE.MeshStandardMaterial({ map: tex[0], emissiveMap: tex[0], emissive: '#ffffff', emissiveIntensity: 0.42, transparent: true, roughness: 0.5 })); face.position.z = 0.495; head.add(face);
  P.face = face; P.tex = tex;
  for (const s of [-1, 1]) { const ear = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), skin); ear.scale.set(0.5, 1, 0.7); ear.position.set(s * 0.54, -0.05, 0.02); head.add(ear);
    const st = new THREE.Mesh(new THREE.OctahedronGeometry(0.04), DIAM()); st.position.set(s * 0.57, -0.14, 0.05); head.add(st); }
  // twists décolorés (pointes blondes)
  const hM = mat(o.hairColor || '#120a06', { roughness: 0.5 }), tipM = mat(o.tipColor || '#f0d890', { roughness: 0.45 });
  const r = rng(o.seed || 17);
  if (o.hair === 'cornrows') cornrows(head, mat(o.hairColor || '#1a0f08', { roughness: 0.45, metalness: 0.05 }), o.seed);
  else { const capH = box(1.1, 0.34, 1.02, hM, 0.16); capH.position.set(0, 0.47, -0.03); head.add(capH); }
  if (o.hair !== 'cornrows') for (let i = 0; i < 170; i++) { const az = r() * Math.PI * 2, pol = r() * 1.2;
    const n = new THREE.Vector3(Math.sin(pol) * Math.sin(az), Math.cos(pol), Math.sin(pol) * Math.cos(az));
    const base = new THREE.Vector3(n.x * 0.52, 0.42 + n.y * 0.22, n.z * 0.48 - 0.03);
    if (base.z > 0.36 && base.y < 0.62) continue;
    const L = (o.twistLen || 0.24) * (0.75 + r() * 0.5), d = n.clone().add(new THREE.Vector3(0, 0.6, -0.15)).normalize();
    const tipP = base.clone().addScaledVector(d, L).add(new THREE.Vector3(0, -L * 0.25, 0));
    head.add(tube([base, base.clone().addScaledVector(d, L * 0.5), tipP], 0.042, hM, 8));
    if (r() < 0.35) continue; const tip = new THREE.Mesh(new THREE.CapsuleGeometry(0.043, L * 0.18, 4, 8), tipM); tip.position.copy(tipP); tip.lookAt(tipP.clone().add(d)); tip.rotateX(Math.PI / 2); head.add(tip); }
  if (o.shades) { const gm = new THREE.MeshPhysicalMaterial({ color: '#0a0a12', roughness: 0.05, metalness: 0.6, clearcoat: 1 });
    for (const s of [-1, 1]) { const l = box(0.38, 0.2, 0.05, gm, 0.06); l.position.set(s * 0.22, 0.1, 0.53); head.add(l); }
    const br = box(0.12, 0.03, 0.03, GOLD()); br.position.set(0, 0.15, 0.54); head.add(br); P.shades = true; }
  root.userData = P; root.userData.kind = 'boy';
  return root;
}

const denimTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#c8d4e6'; g.fillRect(0, 0, w, h); const r = rng(5); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${r() * 0.25})`; g.fillRect(r() * w, r() * h, 1 + r() * 3, 1); }
  g.strokeStyle = 'rgba(40,60,100,0.18)'; g.lineWidth = 1; for (let i = -h; i < w; i += 4) { g.beginPath(); g.moveTo(i, h); g.lineTo(i + h, 0); g.stroke(); } });
function logoTex(text, col, bg) { return canvasTex(1024, 256, (g, w, h) => { if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); } g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `italic 900 ${text.length > 7 ? 175 : 215}px Georgia, serif`; g.fillText(text, w / 2, h / 2 + 8); }); }
// t-shirt court moulant (ou polo) : vraie coque avec épaisseur, col, manches, logo inventé
function girlTee(trunk, arms, out) {
  const tm = new THREE.MeshStandardMaterial({ color: out.color || '#ffffff', roughness: 0.78, map: rib, side: THREE.DoubleSide });
  const polo = !!out.polo;
  const prof = polo ? [[0.5, 0.36], [0.505, 0.5], [0.49, 0.66], [0.515, 0.86], [0.495, 0.99], [0.39, 1.1], [0.235, 1.165]]
                    : [[0.448, 0.645], [0.47, 0.72], [0.51, 0.86], [0.49, 0.99], [0.385, 1.1], [0.235, 1.165]];
  const sh = new THREE.Mesh(new THREE.LatheGeometry(lathePts(prof), 48), tm); sh.scale.z = 0.73; trunk.add(sh);
  const hem = new THREE.Mesh(new THREE.TorusGeometry(prof[0][0], 0.014, 8, 48), tm); hem.rotation.x = Math.PI / 2; hem.scale.y = 0.73; hem.position.y = prof[0][1]; trunk.add(hem);
  const neck = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.024, 10, 40), mat(out.collar || out.color || '#ffffff', { roughness: 0.8 })); neck.rotation.x = Math.PI / 2; neck.scale.y = 0.75; neck.position.y = 1.165; trunk.add(neck);
  for (const s of [-1, 1]) { const cup = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 16), tm); cup.position.set(s * 0.16, 0.8, 0.2); cup.scale.set(1.05, 0.8, 0.62); trunk.add(cup); }
  if (polo) { const cm = mat(out.collar || out.color, { roughness: 0.7 });
    for (const s of [-1, 1]) { const fl = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(s * 0.17, -0.02), new THREE.Vector2(s * 0.05, -0.15)])), new THREE.MeshStandardMaterial({ color: out.collar || out.color, roughness: 0.7, side: THREE.DoubleSide })); fl.position.set(s * 0.02, 1.15, 0.255); fl.rotation.x = -0.5; trunk.add(fl); }
    const pl = box(0.075, 0.2, 0.02, cm, 0.01); pl.position.set(0, 1.03, 0.335); pl.rotation.x = -0.25; trunk.add(pl);
    for (const y of [1.08, 1.0]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.01, 12), mat('#f4f1ea')); b.rotation.x = Math.PI / 2 - 0.25; b.position.set(0, y, 0.35 - (1.1 - y) * 0.2); trunk.add(b); }
    if (out.band) { const bd = new THREE.Mesh(new THREE.CylinderGeometry(0.522, 0.512, 0.15, 48, 1, true), new THREE.MeshStandardMaterial({ color: out.band, roughness: 0.7, side: THREE.DoubleSide })); bd.scale.z = 0.73; bd.position.y = 0.8; trunk.add(bd); } }
  if (out.logo) { const y = polo ? 0.8 : 0.85, r = polo ? 0.527 : 0.517;
    const lg = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.17, 32, 1, true, -0.72, 1.44), new THREE.MeshBasicMaterial({ map: logoTex(out.logo, out.logoCol || '#1b2a6a'), transparent: true, side: THREE.DoubleSide, toneMapped: false })); lg.scale.z = 0.73; lg.position.y = y; trunk.add(lg); }
  for (const a of arms) { const s = a.s;
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.235, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), tm); top.scale.set(1.2, 0.75, 0.85); top.position.set(-s * 0.11, -0.02, 0); a.sh.add(top);
    const sl = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.152, polo ? 0.36 : 0.3, 24, 1, true), tm); sl.position.set(-s * 0.005, polo ? -0.17 : -0.14, 0); sl.scale.z = 0.92; a.sh.add(sl);
    const cf = new THREE.Mesh(new THREE.TorusGeometry(0.152, 0.014, 8, 28), mat(polo ? (out.band || out.collar || out.color) : (out.color || '#fff'), { roughness: 0.8 })); cf.rotation.x = Math.PI / 2; cf.scale.y = 0.92; cf.position.set(-s * 0.005, polo ? -0.35 : -0.29, 0); a.sh.add(cf); }
  if (out.chain) { const ch = tube([new THREE.Vector3(-0.22, 1.17, 0.17), new THREE.Vector3(-0.13, 1.06, 0.33), new THREE.Vector3(0, 1.02, 0.37), new THREE.Vector3(0.13, 1.06, 0.33), new THREE.Vector3(0.22, 1.17, 0.17)], 0.006, GOLD(), 24); trunk.add(ch);
    const pd = new THREE.Mesh(new THREE.OctahedronGeometry(0.03), DIAM()); pd.position.set(0, 0.99, 0.375); trunk.add(pd); }
}
function highTop(sn, base, accent) {   // montante type « b-ball » 2017, colour-block, sans logo
  const pat = new THREE.MeshPhysicalMaterial({ color: accent, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 }), bm = mat(base, { roughness: 0.5 });
  const sole = box(0.3, 0.085, 0.78, mat('#f6f6f6', { roughness: 0.6 }), 0.04); sole.position.y = 0.05; sn.add(sole);
  const out = box(0.305, 0.025, 0.785, pat, 0.012); out.position.y = 0.012; sn.add(out);
  const upper = box(0.27, 0.2, 0.7, bm, 0.09); upper.position.set(0, 0.18, -0.01); sn.add(upper);
  const toe = new THREE.Mesh(new THREE.SphereGeometry(0.135, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), bm); toe.scale.set(1, 0.62, 1.25); toe.position.set(0, 0.1, 0.2); sn.add(toe);
  const mud = box(0.282, 0.075, 0.74, pat, 0.035); mud.position.set(0, 0.125, 0); sn.add(mud);
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.138, 0.27, 24), bm); col.position.set(0, 0.4, -0.12); sn.add(col);
  const wing = box(0.285, 0.15, 0.2, pat, 0.05); wing.position.set(0, 0.42, -0.16); sn.add(wing);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.016, 8, 24), pat); lip.rotation.x = Math.PI / 2; lip.position.set(0, 0.535, -0.12); sn.add(lip);
  const tongue = box(0.1, 0.17, 0.03, bm, 0.012); tongue.position.set(0, 0.48, 0.0); tongue.rotation.x = -0.22; sn.add(tongue);
  for (let i = 0; i < 5; i++) { const lace = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.16, 6), mat('#ffffff')); lace.rotation.z = Math.PI / 2; lace.position.set(0, 0.27 + i * 0.045, 0.14 - i * 0.035); sn.add(lace); }
}

// cuisse : plus épaisse d'avant en arrière en haut (raccord avec le bassin)
function thighF(y) { return 1 + 0.46 * Math.min(1, Math.max(0, (y - 0.7) / 0.6)); }
function thighZ(g) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) * thighF(p.getY(i))); g.computeVertexNormals(); return g; }
