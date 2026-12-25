// ================= TENUES PRO (couches, coutures, matières) =================
// fourrure sur une surface de révolution (manteau, manches) : base + fibres instanciées orientées selon la normale
function furShell(prof, y0, y1, phiS, phiL, n, color, seed, zsc = 1, len = 0.13) {
  const grp = new THREE.Group(); const c0 = new THREE.Color(color), hsl = {}; c0.getHSL(hsl);
  const base = new THREE.Mesh(new THREE.LatheGeometry(lathePts(prof), 40, phiS, phiL), new THREE.MeshStandardMaterial({ color, roughness: 1, side: THREE.DoubleSide })); base.scale.z = zsc; grp.add(base);
  const fg = new THREE.SphereGeometry(0.026, 7, 5); fg.scale(1, len / 0.06, 1); fg.translate(0, len * 0.35, 0);
  const I = new THREE.InstancedMesh(fg, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95 }), n);
  const r = rng(seed || 3), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < n; i++) { const y = y0 + (y1 - y0) * r(), ph = phiS + phiL * r(), rad = interp(prof, y);
    const pos = new THREE.Vector3(Math.sin(ph) * rad, y, Math.cos(ph) * rad * zsc);
    const nr = new THREE.Vector3(Math.sin(ph) * 0.9, -0.3 + (r() - 0.5) * 0.4, Math.cos(ph) * 0.9).add(new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(0.35)).normalize();
    q.setFromUnitVectors(up, nr); m4.compose(pos, q, new THREE.Vector3(1, 0.6 + r() * 0.9, 1)); I.setMatrixAt(i, m4);
    I.setColorAt(i, new THREE.Color().setHSL(hsl.h, hsl.s * (0.8 + r() * 0.3), Math.min(1, hsl.l * (0.88 + r() * 0.16)))); }
  grp.add(I); return grp;
}
// drapé : plis verticaux (godets) qui s'ouvrent vers l'ourlet
function drape(geo, k, amp, y0, y1) { const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const w = clamp((y1 - y) / (y1 - y0)); const ph = Math.atan2(x, z); const f = 1 + amp * w * w * Math.sin(ph * k + Math.sin(ph * 3) * 0.6); p.setX(i, x * f); p.setZ(i, z * f); } geo.computeVertexNormals(); return geo; }
function quiltTex(base, line) { const t = canvasTex(256, 256, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); c.strokeStyle = line; c.lineWidth = 5;
  for (let i = -4; i < 8; i++) { c.beginPath(); c.moveTo(i * 48, 0); c.lineTo(i * 48 + h, h); c.stroke(); c.beginPath(); c.moveTo(i * 48 + h, 0); c.lineTo(i * 48, h); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,0.12)'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.beginPath(); c.arc(i * 48 + 24, j * 48 + 24, 10, 0, 7); c.fill(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
function ribTex(c1, c2, stripes) { const t = canvasTex(256, 64, (c, w, h) => { c.fillStyle = c1; c.fillRect(0, 0, w, h);
  if (stripes) { c.fillStyle = c2; c.fillRect(0, h * 0.3, w, h * 0.14); c.fillRect(0, h * 0.58, w, h * 0.14); }
  c.fillStyle = 'rgba(0,0,0,0.18)'; for (let x = 0; x < w; x += 6) c.fillRect(x, 0, 2, h); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(10, 1); return t; }
function luxBag(col, chainC) { const g = new THREE.Group();
  const bm = new THREE.MeshPhysicalMaterial({ color: '#ffffff', map: quiltTex(col, 'rgba(0,0,0,0.35)'), roughness: 0.35, clearcoat: 0.7, bumpMap: quiltTex('#808080', '#000'), bumpScale: 0.6 });
  const b = box(0.36, 0.26, 0.12, bm, 0.05); b.position.y = -0.3; g.add(b);
  const flap = box(0.37, 0.12, 0.125, bm, 0.04); flap.position.y = -0.22; g.add(flap);
  const cl = box(0.08, 0.05, 0.02, GOLD(), 0.01); cl.position.set(0, -0.24, 0.07); g.add(cl);
  const ch = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.012, 6, 24, Math.PI), chainC || GOLD()); ch.position.y = -0.17; g.add(ch); return g; }
// ---------------- FILLE : corset + jupe (mini froncée ou longue drapée) + manteau fourrure ----------------
function girlCorset(legs, trunk, skin, out, P) {
  const dm = satin(out.color, out.sheen), dark = mat(out.bone || '#2a0208', { roughness: 0.4 });
  // bas
  if (out.skirt === 'long') {
    const prof = [[0.5, 0.2], [0.47, 0.45], [0.45, 0.75], [0.5, 1.05], [0.52, 1.22], [0.46, 1.46], [0, 1.48]];
    const g = drape(new THREE.LatheGeometry(lathePts(prof), 96), 11, 0.09, 1.3, 0.2); const sk = new THREE.Mesh(g, satin(out.skirtColor || out.color, out.sheen)); sk.scale.z = 0.8; legs.add(sk);
  } else {
    const prof = [[0.43, 0.62], [0.47, 0.82], [0.52, 1.05], [0.53, 1.22], [0.46, 1.46]];
    const sk = new THREE.Mesh(drape(new THREE.LatheGeometry(lathePts(prof), 96), 14, 0.035, 1.3, 0.62), dm); sk.scale.z = 0.78; legs.add(sk);
    if (false) for (let k = 0; k < 8; k++) { const y = 0.7 + k * 0.095; const rn = new THREE.Mesh(new THREE.TorusGeometry(interp(prof, y) + 0.005, 0.006, 4, 56, Math.PI * 1.6), dark); rn.rotation.set(Math.PI / 2, 0, Math.PI * 0.2 + k * 0.4); rn.scale.y = 0.78; rn.position.y = y; legs.add(rn); }
  }
  // corset baleiné
  const cp = [[0, 0.04], [0.42, 0.06], [0.35, 0.32], [0.41, 0.6], [0.47, 0.82], [0.465, 0.9]];
  const cor = new THREE.Mesh(new THREE.LatheGeometry(lathePts(cp), 56), dm); cor.scale.z = 0.74; trunk.add(cor);
  for (let k = 0; k < 8; k++) { const a = -1.05 + k * 0.3; const pts = [0.08, 0.32, 0.6, 0.84].map((y) => new THREE.Vector3(Math.sin(a) * (interp(cp, y) + 0.008), y, Math.cos(a) * (interp(cp, y) + 0.008) * 0.74)); trunk.add(tube(pts, 0.008, out.boneGold ? GOLD() : dark, 16)); }
  for (const s of [-1, 1]) { const cup = new THREE.Mesh(new THREE.SphereGeometry(0.19, 28, 18), dm); cup.position.set(s * 0.16, 0.77, 0.17); cup.scale.set(1.05, 0.82, 0.62); trunk.add(cup); }
  const edge = tube([-1, -0.5, 0, 0.5, 1].map((u) => new THREE.Vector3(u * 0.36, 0.9 - Math.abs(u) * 0.02 - (Math.abs(u) < 0.2 ? 0.05 : 0), 0.28 + 0.05 * (1 - Math.abs(u)))), 0.014, out.pearlTrim ? new THREE.MeshPhysicalMaterial({ color: '#fffaf0', roughness: 0.15, clearcoat: 1 }) : dark, 24); trunk.add(edge);
  if (out.pearlTrim) { const n = 46, pm = new THREE.MeshPhysicalMaterial({ color: '#fffaf0', roughness: 0.12, clearcoat: 1, sheen: 1, sheenColor: new THREE.Color('#ffd6f0') }); const I = new THREE.InstancedMesh(new THREE.SphereGeometry(0.02, 10, 8), pm, n), m4 = new THREE.Matrix4();
    for (let k = 0; k < n; k++) { const a = -1.45 + 2.9 * k / (n - 1); const y = 0.06 + 0.02 * Math.sin(k); m4.makeTranslation(Math.sin(a) * (interp(cp, y) + 0.02), y, Math.cos(a) * (interp(cp, y) + 0.02) * 0.74); I.setMatrixAt(k, m4); } trunk.add(I); }
  for (let k = 0; k < 5; k++) { const ey = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.005, 4, 10), GOLD()); ey.position.set(0, 0.16 + k * 0.12, interp(cp, 0.16 + k * 0.12) * 0.74 + 0.005); trunk.add(ey); }
}
function girlFurCoat(trunk, arms, out) {
  const fc = out.coat, n = out.coatDense || 22000;
  const cp = [[0.6, 0.28], [0.64, 0.5], [0.69, 0.82], [0.66, 1.02], [0.52, 1.15]];
  trunk.add(furShell(cp, 0.28, 1.15, 0.6, Math.PI * 2 - 1.2, n, fc, 11, 0.8, 0.16));
  const col = furRing(0.36, 0.17, 0.86, Math.PI * 2, 11000, fc, 12); col.rotation.x = Math.PI / 2; col.scale.y = 0.8; col.position.y = 1.12; trunk.add(col);
  for (const a of arms) {
    a.sh.add(furShell([[0.25, -0.55], [0.28, -0.3], [0.27, -0.05], [0.2, 0.08]], -0.55, 0.06, 0, Math.PI * 2, 6000, fc, 13 + a.s, 1, 0.14));
    a.elbow.add(furShell([[0.27, -0.44], [0.27, -0.25], [0.24, 0.02]], -0.44, 0.02, 0, Math.PI * 2, 5500, fc, 15 + a.s, 1, 0.15));
  }
}
// ---------------- MEC : varsity cuir, tee, cargo, chunky ----------------
function chunky(sn, accent, base = '#f6f4f0') {
  const sole = box(0.4, 0.17, 0.78, mat(base, { roughness: 0.55 }), 0.07); sole.position.y = 0.085; sn.add(sole);
  for (let k = 0; k < 3; k++) { const w = box(0.41, 0.025, 0.79, mat(k === 1 ? accent : '#d9d4cc'), 0.01); w.position.y = 0.05 + k * 0.05; sn.add(w); }
  const up = box(0.35, 0.24, 0.66, mat('#ffffff', { roughness: 0.5 }), 0.11); up.position.set(0, 0.28, -0.02); sn.add(up);
  const sw = box(0.36, 0.1, 0.34, mat(accent, { roughness: 0.4 }), 0.04); sw.position.set(0, 0.26, -0.08); sn.add(sw);
  const toe = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat('#f1f1f1', { roughness: 0.5 })); toe.scale.set(1, 0.6, 1.1); toe.position.set(0, 0.17, 0.2); sn.add(toe);
  const tg = box(0.18, 0.18, 0.12, mat(accent), 0.05); tg.position.set(0, 0.42, 0.06); tg.rotation.x = -0.35; sn.add(tg);
  for (let i = 0; i < 4; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.22, 6), mat('#ffffff')); l.rotation.z = Math.PI / 2; l.position.set(0, 0.4 - i * 0.015, 0.14 - i * 0.07); sn.add(l); }
}
function boyVarsity(trunk, out) {
  const body = new THREE.MeshPhysicalMaterial({ color: out.vBody || '#121214', roughness: 0.32, clearcoat: 0.9, clearcoatRoughness: 0.25 });
  const rb = new THREE.MeshStandardMaterial({ map: ribTex(out.vRib || '#121214', out.vStripe || '#d9c9a8', true), roughness: 0.8 });
  const jp = [[0.5, -0.12], [0.49, 0.12], [0.48, 0.4], [0.53, 0.7], [0.62, 0.95], [0.57, 1.08], [0.38, 1.16]];
  const ga = out.vOpen ? 0.42 : 0.1;
  const jac = new THREE.Mesh(new THREE.LatheGeometry(lathePts(jp), 56, ga, Math.PI * 2 - ga * 2), body); jac.material.side = THREE.DoubleSide; jac.scale.z = 0.74; trunk.add(jac);
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.06, 10, 56, Math.PI * 2 - ga * 2), rb); hem.rotation.set(Math.PI / 2, 0, -Math.PI / 2 + ga); hem.scale.set(1, 0.74, 1.6); hem.position.y = -0.1; trunk.add(hem);
  const col = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.065, 10, 40, Math.PI * 2 - ga * 2.4), rb); col.rotation.set(Math.PI / 2 + 0.25, 0, -Math.PI / 2 + ga * 1.2); col.scale.set(1, 0.78, 1.4); col.position.y = 1.13; trunk.add(col);
  for (const s of [-1, 1]) { for (let k = 0; k < 5; k++) { const y = 0.05 + k * 0.22; const a = s * ga; const sn = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.02, 12), mat('#e9e1cc', { metalness: 0.6, roughness: 0.3 })); sn.rotation.x = Math.PI / 2; sn.position.set(Math.sin(a) * (interp(jp, y) + 0.01), y, Math.cos(a) * (interp(jp, y) + 0.01) * 0.74); trunk.add(sn); } }
  const patch = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.3), new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.9, map: canvasTex(256, 300, (c, w, h) => { c.font = '900 260px M'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 26; c.strokeStyle = out.vSleeve || '#e9dcc0'; c.strokeText(out.letter || 'R', w / 2, h / 2 + 10); c.fillStyle = out.vPatch || '#b3122a'; c.fillText(out.letter || 'R', w / 2, h / 2 + 10); }) }));
  const pa = -0.42; patch.position.set(Math.sin(pa) * (interp(jp, 0.75) + 0.03), 0.75, Math.cos(pa) * (interp(jp, 0.75) + 0.03) * 0.74); patch.rotation.y = pa * 0.8; trunk.add(patch);
  return { sleeve: new THREE.MeshPhysicalMaterial({ color: out.vSleeve || '#e9dcc0', roughness: 0.35, clearcoat: 0.8, clearcoatRoughness: 0.3 }), rib: rb };
}
function cornrows(head, hM, seed) {
  const r = rng(seed || 5); const seg = new THREE.SphereGeometry(1, 8, 6);
  const scalp = box(1.08, 0.3, 1.0, mat('#1c0f08', { roughness: 0.85 }), 0.15); scalp.position.set(0, 0.47, -0.03); head.add(scalp);
  const sideL = box(1.1, 0.75, 0.5, mat('#140a06', { roughness: 0.85 }), 0.16); sideL.position.set(0, 0.1, -0.3); head.add(sideL);
  const rows = 9, per = 34, I = new THREE.InstancedMesh(seg, hM, rows * per * 2), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(); let n = 0;
  for (let i = 0; i < rows; i++) { const xi = (i - (rows - 1) / 2) / ((rows - 1) / 2);
    const pts = []; for (let k = 0; k <= per; k++) { const u = k / per; const th = 0.32 + u * 2.05;
      const x = xi * 0.56 * (1 - 0.12 * Math.sin(u * Math.PI)); const y = 0.27 + Math.sin(th) * 0.43 - (u > 0.85 ? (u - 0.85) * 0.8 : 0); const z = Math.cos(th) * 0.57 - 0.04;
      pts.push(new THREE.Vector3(x, y, z)); }
    for (let k = 0; k < per; k++) { const a = pts[k], b = pts[k + 1], d = b.clone().sub(a); const L = d.length(); d.normalize();
      const side = new THREE.Vector3().crossVectors(d, new THREE.Vector3(0, 1, 0)).normalize();
      for (const sgn of [-1, 1]) { const c = a.clone().lerp(b, sgn < 0 ? 0.25 : 0.75).addScaledVector(side, sgn * 0.016);
        q.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.clone().addScaledVector(side, sgn * 0.6).normalize());
        m4.compose(c, q, new THREE.Vector3(0.046, 0.04, L * 0.8)); I.setMatrixAt(n++, m4); } } }
  I.count = n; head.add(I);
  for (let i = 0; i < 6; i++) { const x = (i - 2.5) * 0.12; head.add(tube([new THREE.Vector3(x, -0.2, -0.5), new THREE.Vector3(x * 1.1, -0.45, -0.52), new THREE.Vector3(x * 1.15, -0.62, -0.46)], 0.028, hM, 8)); }
}
// ---------------- FILLE : robe mini en sequins (paillettes qui scintillent), gants opéra satin, licou en strass ----------------
let SEQ = null;
function sequinMat(base, glow) {
  const T = canvasTex(512, 512, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); const r = rng(5);
    for (let y = 0; y < h + 10; y += 9) for (let x = (y / 9) % 2 ? 4.5 : 0; x < w + 10; x += 9) { const v = r(); c.fillStyle = v > 0.97 ? '#ffffff' : `rgba(${v > 0.5 ? 255 : 0},${v > 0.5 ? 255 : 0},${v > 0.5 ? 255 : 0},${0.08 + 0.25 * Math.abs(v - 0.5)})`;
      c.beginPath(); c.arc(x, y, 4.2, 0, 7); c.fill(); } });
  const E = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); const r = rng(9);
    for (let k = 0; k < 900; k++) { const x = r() * w, y = r() * h, a = r(); c.fillStyle = `rgba(255,255,255,${0.4 + 0.6 * a})`; c.beginPath(); c.arc(x, y, 2 + 2.5 * a, 0, 7); c.fill(); } });
  for (const t_ of [T, E]) { t_.wrapS = t_.wrapT = THREE.RepeatWrapping; t_.repeat.set(4, 4); }
  const m = new THREE.MeshPhysicalMaterial({ color: '#ffffff', map: T, bumpMap: T, bumpScale: 0.8, metalness: 0.55, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.1,
    iridescence: 0.6, iridescenceIOR: 1.5, emissive: glow || '#ffffff', emissiveMap: E, emissiveIntensity: 0.55, sheen: 0.6, sheenColor: new THREE.Color('#ffffff') });
  m.userData.twinkle = E; return m; }
function operaGloves(arms, col, skinM, nailM) {
  const gm = new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.25, sheen: 1, sheenColor: new THREE.Color('#5a5a66'), sheenRoughness: 0.3 });
  for (const a of arms) { a.sh.add(new THREE.Mesh(new THREE.LatheGeometry(lathePts([[0, -0.53], [0.088, -0.51], [0.096, -0.38], [0.11, -0.2], [0.112, -0.17], [0, -0.17]]), 28), gm));
    a.elbow.traverse((m) => { if (m.isMesh && m.material === nailM) m.visible = false; else if (m.isMesh && m.material === skinM) m.material = gm; });
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.112, 0.012, 8, 28), gm); cuff.rotation.x = Math.PI / 2; cuff.position.y = -0.18; cuff.scale.setScalar(0.98); a.sh.add(cuff); }
  return gm; }
function halterStrass(trunk) { const g = new THREE.Group(), n = 30, D = DIAM();
  for (const s of [-1, 1]) { const cv = new THREE.CatmullRomCurve3([new THREE.Vector3(s * 0.17, 0.9, 0.27), new THREE.Vector3(s * 0.15, 1.08, 0.2), new THREE.Vector3(s * 0.12, 1.24, 0.05), new THREE.Vector3(s * 0.06, 1.33, -0.12)]);
    for (let k = 0; k < n; k++) { const d = new THREE.Mesh(new THREE.OctahedronGeometry(0.017), D); d.position.copy(cv.getPoint(k / (n - 1))); d.rotation.set(k, k * 0.7, 0); g.add(d); } }
  trunk.add(g); return g; }
// ---------------- FIANCÉE : voile court perlé, surjupe organza à traîne, bague de fiançailles ----------------
function bridalVeil(head, col) { const g = new THREE.Group();
  const vm = new THREE.MeshPhysicalMaterial({ color: col || '#ffffff', transparent: true, opacity: 0.38, roughness: 0.6, side: THREE.DoubleSide, depthWrite: false, sheen: 1, sheenColor: new THREE.Color('#ffffff') });
  const geo = new THREE.LatheGeometry(lathePts([[0.42, 0.62], [0.56, 0.3], [0.66, -0.2], [0.74, -0.75], [0.8, -1.25]]), 48, Math.PI * 0.62, Math.PI * 0.76); drape(geo, 9, 0.06, -0.2, -1.25);
  const v = new THREE.Mesh(geo, vm); v.position.set(0, 0, -0.08); g.add(v);
  const pm = new THREE.MeshPhysicalMaterial({ color: '#fffaf0', roughness: 0.15, clearcoat: 1 }), n = 120, I = new THREE.InstancedMesh(new THREE.SphereGeometry(0.014, 8, 6), pm, n), m4 = new THREE.Matrix4(), r = rng(17);
  for (let k = 0; k < n; k++) { const y = 0.55 - r() * 1.7, a = Math.PI * (1.62 - 0.76 * r() - 1), rad = interp([[0.42, 0.62], [0.56, 0.3], [0.66, -0.2], [0.74, -0.75], [0.8, -1.25]].map(([a_, b]) => [a_, b]).reverse().map(([a_, b]) => [a_, b]), y) + 0.012;
    m4.makeTranslation(Math.sin(a + Math.PI) * rad, y, -Math.abs(Math.cos(a + Math.PI) * rad) - 0.08); I.setMatrixAt(k, m4); } g.add(I);
  
  head.add(g); return g; }
function overskirt(legs, col) { const om = new THREE.MeshPhysicalMaterial({ color: col || '#ffffff', transparent: true, opacity: 0.32, roughness: 0.5, side: THREE.DoubleSide, depthWrite: false, sheen: 1, sheenColor: new THREE.Color('#fff4e6') });
  const prof = [[0.62, 0.02], [0.6, 0.35], [0.56, 0.8], [0.55, 1.1], [0.5, 1.3], [0.47, 1.42]];
  const geo = drape(new THREE.LatheGeometry(lathePts(prof), 96), 13, 0.12, 1.3, 0.02);
  const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const z = p.getZ(i), y = p.getY(i); if (z < 0 && y < 0.5) { p.setZ(i, z - (0.5 - y) * 0.9 * (-z / 0.6)); p.setY(i, Math.max(0.005, y - (0.5 - y) * 0.12 * (-z / 0.6))); } } geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, om); m.scale.z = 0.82; legs.add(m); return m; }
function engagementRing(hand) { const g = new THREE.Group(); const band = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.006, 8, 20), GOLD()); band.rotation.x = Math.PI / 2; g.add(band);
  const st = new THREE.Mesh(new THREE.OctahedronGeometry(0.03), DIAM()); st.position.set(0, 0, 0.032); st.scale.set(1, 1.3, 1); g.add(st); g.position.set(0, -0.12, 0.05); hand.add(g); return g; }
