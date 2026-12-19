// ================= DÉCORS PREMIUM réutilisables =================
function marbleTex(base, vein, seed) { const t = canvasTex(1024, 1024, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); const r = rng(seed || 5);
  for (let i = 0; i < 26; i++) { c.strokeStyle = vein; c.globalAlpha = 0.08 + r() * 0.18; c.lineWidth = 1 + r() * 3; c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let k = 0; k < 12; k++) { x += (r() - 0.4) * 120; y += (r() - 0.5) * 90; c.lineTo(x, y); } c.stroke(); }
  c.globalAlpha = 0.25; c.strokeStyle = '#000'; c.lineWidth = 2; for (let k = 0; k <= 4; k++) { c.beginPath(); c.moveTo(k * 256, 0); c.lineTo(k * 256, h); c.stroke(); c.beginPath(); c.moveTo(0, k * 256); c.lineTo(w, k * 256); c.stroke(); } c.globalAlpha = 1; });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
function neonTex(text, col, w = 1024, h = 256, size = 150, font = 'italic 900') { return canvasTex(w, h, (c) => { c.clearRect(0, 0, w, h); c.font = `${font} ${size}px M`; c.textAlign = 'center'; c.textBaseline = 'middle';
  for (const [b, a] of [[40, 0.9], [18, 1], [6, 1]]) { c.shadowColor = col; c.shadowBlur = b; c.fillStyle = col; c.globalAlpha = a; c.fillText(text, w / 2, h / 2); }
  c.shadowBlur = 0; c.fillStyle = '#fff8fc'; c.globalAlpha = 0.9; c.fillText(text, w / 2, h / 2); }); }
function balloon(col, r, metal) { const m = new THREE.MeshPhysicalMaterial({ color: col, roughness: metal ? 0.18 : 0.3, metalness: metal ? 0.9 : 0, clearcoat: 1, clearcoatRoughness: 0.15 });
  const b = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 16), m); b.scale.y = 1.12; return b; }
function fairyCurtain(w, h, n, col, seed) { const g = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 6, 5), new THREE.MeshStandardMaterial({ color: '#fff', emissive: col, emissiveIntensity: 1.7 }), n); const r = rng(seed || 4), m4 = new THREE.Matrix4();
  for (let i = 0; i < n; i++) { const x = (r() - 0.5) * w, y = r() * h; m4.makeTranslation(x, y, 0); g.setMatrixAt(i, m4); } return g; }
function curtainTex(c1, c2) { const t = canvasTex(512, 64, (c, w, h) => { for (let x = 0; x < w; x++) { const k = 0.5 + 0.5 * Math.sin(x / w * Math.PI * 2 * 9); c.fillStyle = k > 0.5 ? c1 : c2; c.globalAlpha = 1; c.fillRect(x, 0, 1, h); const g2 = Math.floor(200 * k); c.fillStyle = `rgba(${g2},${g2},${g2},0.15)`; c.fillRect(x, 0, 1, h); } }); t.wrapS = THREE.RepeatWrapping; return t; }
function roundTable(clothC, flowerC) { const g = new THREE.Group();
  const cl = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.45, 1.5, 40, 1, true), mat(clothC, { roughness: 0.85, side: THREE.DoubleSide })); cl.position.y = 0.75; g.add(cl);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(1.27, 1.27, 0.04, 40), mat(clothC, { roughness: 0.8 })); top.position.y = 1.5; g.add(top);
  const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.5, 16), new THREE.MeshPhysicalMaterial({ color: '#f2c14e', metalness: 0.9, roughness: 0.2 })); vase.position.y = 1.77; g.add(vase);
  const r = rng(7); for (let i = 0; i < 22; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.1 + r() * 0.05, 10, 8), mat(flowerC[i % flowerC.length], { roughness: 0.8 })); f.position.set((r() - 0.5) * 0.55, 2.1 + r() * 0.35, (r() - 0.5) * 0.55); g.add(f); }
  for (let k = 0; k < 3; k++) { const a = k * 2.1; const cd = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.22, 10), mat('#fff8ea')); cd.position.set(Math.cos(a) * 0.6, 1.63, Math.sin(a) * 0.6); g.add(cd);
    const fl = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#ffb347', emissiveIntensity: 4 })); fl.position.set(Math.cos(a) * 0.6, 1.78, Math.sin(a) * 0.6); fl.scale.y = 1.8; g.add(fl); }
  for (let k = 0; k < 4; k++) { const a = k * 1.57 + 0.4; const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.02, 0.22, 10), new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.35, roughness: 0.05 })); gl.position.set(Math.cos(a) * 0.95, 1.65, Math.sin(a) * 0.95); g.add(gl); }
  return g; }
function cake() { const g = new THREE.Group(); const icing = new THREE.MeshPhysicalMaterial({ color: '#fffaf2', roughness: 0.4, sheen: 0.6, sheenColor: new THREE.Color('#ffe8f0') });
  const tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.4, 32), mat('#ffffff', { roughness: 0.8 })); tbl.position.y = 0.7; g.add(tbl);
  [[0.7, 0.6], [0.52, 0.5], [0.36, 0.42]].reduce((y, [r, h]) => { const t = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 36), icing); t.position.y = y + h / 2; g.add(t);
    const band = new THREE.Mesh(new THREE.TorusGeometry(r + 0.005, 0.025, 6, 36), GOLD()); band.rotation.x = Math.PI / 2; band.position.y = y + 0.04; g.add(band);
    for (let k = 0; k < 5; k++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), mat(k % 2 ? '#f7b6c8' : '#ffffff')); f.position.set(Math.cos(k * 0.4) * r, y + h * 0.8, Math.sin(k * 0.4) * r); g.add(f); }
    return y + h; }, 1.4);
  return g; }
function champagneTower() { const g = new THREE.Group(); const gm = new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: 0.3, roughness: 0.03, clearcoat: 1 }); const lq = new THREE.MeshStandardMaterial({ color: '#f5d77a', emissive: '#c9952a', emissiveIntensity: 0.35, transparent: true, opacity: 0.85 });
  const tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 1.4, 32), mat('#f4efe6', { roughness: 0.7 })); tbl.position.y = 0.7; g.add(tbl);
  for (let lv = 0; lv < 4; lv++) { const n = 4 - lv; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = (i - (n - 1) / 2) * 0.27, z = (j - (n - 1) / 2) * 0.27, y = 1.4 + lv * 0.26;
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.03, 0.14, 14, 1, true), gm); cup.position.set(x, y + 0.17, z); g.add(cup); const l = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.035, 0.1, 12), lq); l.position.set(x, y + 0.15, z); g.add(l);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.1, 6), gm); stem.position.set(x, y + 0.05, z); g.add(stem); } }
  return g; }

// salle de fête (fiançailles / mariage / anniversaire) : arche de ballons, rideau lumineux, néon, tables, gâteau, tour de champagne
function salleFete(g, o = {}) {
  const night = '#140a14';
  const back = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), new THREE.MeshStandardMaterial({ map: (() => { const t = curtainTex(o.curtain || '#e9d6c4', o.curtain2 || '#cdb39b'); t.repeat.set(6, 1); return t; })(), roughness: 0.9 })); back.position.set(0, 7, -6); g.add(back);
  for (const s of [-1, 1]) { const side = new THREE.Mesh(new THREE.PlaneGeometry(20, 14), mat('#3a2230', { roughness: 0.9 })); side.position.set(s * 12, 7, 2); side.rotation.y = -s * Math.PI / 2; g.add(side); }
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), mat(night)); ceil.position.set(0, 12, 2); ceil.rotation.x = Math.PI / 2; g.add(ceil);
  const ft = marbleTex('#efe7e2', '#7a6a6a', 8); ft.repeat.set(6, 4);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), new THREE.MeshPhysicalMaterial({ map: ft, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 })); floor.rotation.x = -Math.PI / 2; floor.position.z = 2; g.add(floor);
  const fc = fairyCurtain(16, 9, 900, '#ffd9a0', 3); fc.position.set(0, 2.2, -5.9); g.add(fc);
  const neon = new THREE.Mesh(new THREE.PlaneGeometry(7.5, 1.9), new THREE.MeshBasicMaterial({ map: neonTex(o.neon || 'Fiançailles', o.neonCol || '#ff5fb7'), transparent: true, color: '#c8c8c8' })); neon.position.set(0, 7.8, -5.85); g.add(neon);
  if (o.initials) { const ini = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.0), new THREE.MeshBasicMaterial({ map: neonTex(o.initials, '#ffd98a', 1024, 320, 200), transparent: true, toneMapped: false })); ini.position.set(0, 6.6, -5.85); g.add(ini); }
  const npl = new THREE.PointLight(o.neonCol || '#ff5fb7', 25, 12); npl.position.set(0, 7.5, -4.5); g.add(npl);
  // arche de ballons
  const cols = o.balloons || ['#ffffff', '#f3e2c7', '#f7b6c8', '#e8c27a'];
  const r = rng(12);
  for (let i = 0; i < 95; i++) { const a = Math.PI * (i / 94); const R = 4.4 + (r() - 0.5) * 0.6;
    const b = balloon(cols[i % cols.length], 0.32 + r() * 0.22, cols[i % cols.length] === '#e8c27a'); b.position.set(Math.cos(a) * R * 1.05, Math.sin(a) * R * 1.12 + 0.2, -4.8 + (r() - 0.5) * 0.9); g.add(b); }
  for (let i = 0; i < 18; i++) { const b = balloon(cols[i % cols.length], 0.2, false); b.position.set((r() - 0.5) * 22, 10.8 + r() * 0.8, (r() - 0.5) * 10); g.add(b); }
  // tables et déco
  const tl = roundTable('#ffffff', ['#ffffff', '#f7b6c8', '#e7c9a0']); tl.position.set(-6.5, 0, -1.5); g.add(tl);
  const tr = roundTable('#ffffff', ['#ffffff', '#f7b6c8', '#e7c9a0']); tr.position.set(7.0, 0, -0.5); g.add(tr);
  const ck = cake(); ck.position.set(4.6, 0, -3.6); g.add(ck);
  const ct = champagneTower(); ct.position.set(-4.4, 0, -3.8); g.add(ct);
  for (const s of [-1, 1]) { const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.5, 20, 14), new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#ffcf8a', emissiveIntensity: 2.2 })); lamp.position.set(s * 5.5, 9.5, 0); g.add(lamp);
    const pl = new THREE.PointLight('#ffcf8a', 30, 16); pl.position.set(s * 5.5, 9, 1); g.add(pl); }
  const spot = new THREE.SpotLight('#fff1e0', 140, 26, 0.38, 0.6); spot.position.set(0, 11.5, 6); spot.target.position.set(0, 2, 0); g.add(spot); g.add(spot.target); g.userData.spot = spot;
  const pink = new THREE.PointLight('#ff5fb7', 14, 14); pink.position.set(-5, 3, 3); g.add(pink);
  return g;
}

// chambre premium de la reine : murs taupe, LED, coiffeuse lumineuse, lit capitonné, dressing de sacs
function chambreReine(g, o = {}) {
  const wallC = o.wall || '#d9c2b8';
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), mat(wallC, { roughness: 0.95 })); wall.position.set(0, 5, -4); g.add(wall);
  for (const s of [-1, 1]) { const w2 = new THREE.Mesh(new THREE.PlaneGeometry(12, 10), mat(o.wall2 || '#cdb2a6', { roughness: 0.95 })); w2.rotation.y = -s * Math.PI / 2; w2.position.set(s * 6, 5, 0); g.add(w2); }
  for (let i = -7; i <= 7; i += 1.4) { const pan = box(1.2, 3.2, 0.06, mat(wallC, { roughness: 0.8 }), 0.03); pan.position.set(i, 2.0, -3.95); g.add(pan); }
  const ft = marbleTex('#f1ebe6', '#8a7a70', 11); ft.repeat.set(4, 3);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), new THREE.MeshPhysicalMaterial({ map: ft, roughness: 0.15, clearcoat: 1 })); floor.rotation.x = -Math.PI / 2; g.add(floor);
  const led = box(15, 0.08, 0.08, new THREE.MeshStandardMaterial({ color: o.led || '#ff2f6d', emissive: o.led || '#ff2f6d', emissiveIntensity: 3 })); led.position.set(0, 8.6, -3.9); g.add(led);
  // lit capitonné
  const bedM = new THREE.MeshPhysicalMaterial({ color: o.bed || '#efe6dc', roughness: 0.6, sheen: 1, sheenColor: new THREE.Color('#ffffff') });
  const head = box(4.6, 2.6, 0.4, bedM, 0.2); head.position.set(-3.6, 1.9, -3.7); g.add(head);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const bt = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), mat('#c8b9a6')); bt.position.set(-5.3 + i * 1.15, 1.2 + j * 0.65, -3.48); g.add(bt); }
  const bed = box(4.4, 0.9, 3.2, bedM, 0.25); bed.position.set(-3.6, 0.55, -2.0); g.add(bed);
  const duvet = box(4.5, 0.32, 2.2, satin(o.sheets || '#8a0f22', '#ff5070'), 0.15); duvet.position.set(-3.6, 1.1, -1.6); g.add(duvet);
  for (let k = 0; k < 3; k++) { const pil = box(1.2, 0.55, 0.45, satin(k === 1 ? '#f4e9dc' : (o.sheets || '#8a0f22')), 0.22); pil.position.set(-4.9 + k * 1.3, 1.45, -3.2); pil.rotation.x = -0.25; g.add(pil); }
  // coiffeuse hollywood
  const vt = box(2.8, 0.12, 1.0, mat('#ffffff', { roughness: 0.3 }), 0.04); vt.position.set(3.4, 2.0, -3.4); g.add(vt);
  for (const s of [-1, 1]) { const lg = box(0.1, 2.0, 0.1, GOLD()); lg.position.set(3.4 + s * 1.3, 1.0, -3.1); g.add(lg); }
  const mir = box(2.4, 2.4, 0.1, new THREE.MeshStandardMaterial({ color: '#cfe0f0', metalness: 0.4, roughness: 0.08 }), 0.06); mir.position.set(3.4, 3.6, -3.85); g.add(mir);
  for (let i = 0; i < 12; i++) { const a = i / 12; const x = i < 4 ? 3.4 - 1.3 : i < 8 ? 3.4 + 1.3 : 3.4 - 0.9 + (i - 8) * 0.6, y = i < 8 ? 2.6 + (i % 4) * 0.6 : 4.9;
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#fff4dc', emissiveIntensity: 3 })); b.position.set(x, y, -3.75); g.add(b); }
  for (let k = 0; k < 5; k++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.25 + (k % 3) * 0.08, 10), mat(['#f2c14e', '#ff3d6a', '#ffffff', '#111', '#f7b6c8'][k], { metalness: k === 0 ? 0.9 : 0.1, roughness: 0.2 })); p.position.set(2.5 + k * 0.4, 2.2, -3.3); g.add(p); }
  // étagère de sacs de luxe
  const sh = box(3.4, 0.1, 0.7, mat('#ffffff'), 0.02); sh.position.set(3.8, 6.2, -3.6); g.add(sh);
  const bagC = ['#111111', '#c8a27a', '#ff3d6a', '#f4e9dc']; for (let k = 0; k < 4; k++) { const bg = box(0.62, 0.48, 0.3, new THREE.MeshPhysicalMaterial({ color: bagC[k], roughness: 0.35, clearcoat: 0.6 }), 0.08); bg.position.set(2.5 + k * 0.85, 6.5, -3.6); g.add(bg);
    const hd = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.02, 6, 16, Math.PI), GOLD()); hd.position.set(2.5 + k * 0.85, 6.74, -3.6); g.add(hd); }
  // fenêtre de nuit sur la ville
  const win = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.4), new THREE.MeshBasicMaterial({ map: canvasTex(256, 330, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0d1030'); gr.addColorStop(1, '#4a2a5a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); const r = rng(2);
    for (let i = 0; i < 7; i++) { const bw = 26 + r() * 30, bh = 90 + r() * 160, x = i * 38; c.fillStyle = '#080a1c'; c.fillRect(x, h - bh, bw, bh); for (let k = 0; k < 14; k++) if (r() > 0.5) { c.fillStyle = '#ffd27a'; c.fillRect(x + 4 + (k % 3) * 8, h - bh + 8 + Math.floor(k / 3) * 16, 4, 7); } }
    c.fillStyle = '#fff6d8'; c.beginPath(); c.arc(200, 60, 18, 0, 7); c.fill(); c.strokeStyle = '#e9e2d6'; c.lineWidth = 10; c.strokeRect(0, 0, w, h); }) })); win.rotation.y = Math.PI / 2; win.position.set(-5.95, 5.0, 0.8); g.add(win);
  const rug = new THREE.Mesh(new THREE.CircleGeometry(2.4, 48), mat('#f6efe8', { roughness: 1 })); rug.rotation.x = -Math.PI / 2; rug.position.set(0.3, 0.01, 0.6); g.add(rug);
  const rg = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.09, 12, 48), new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#fff', emissiveIntensity: 1.3 })); rg.position.set(2.2, 4.6, -2.9); g.add(rg);
  const st = box(0.08, 3.4, 0.08, mat('#222')); st.position.set(2.2, 1.9, -2.9); g.add(st);
  const lamp = new THREE.PointLight('#ffd3b0', 10, 12); lamp.position.set(2.5, 5, 1); g.add(lamp);
  const red = new THREE.PointLight(o.led || '#ff2f6d', 12, 12); red.position.set(0, 8, -2); g.add(red);
  return g;
}
// ---------------- accessoires mariage + set toilettes (ép. 2) ----------------
function bouquet(hand) { const g = new THREE.Group(), r = rng(23), cols = ['#ffffff', '#fbe3e8', '#f6ecd9', '#ffffff'];
  for (let k = 0; k < 26; k++) { const a = r() * Math.PI * 2, rr_ = Math.sqrt(r()) * 0.17; const f = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), new THREE.MeshPhysicalMaterial({ color: cols[k % 4], roughness: 0.55, sheen: 1, sheenColor: new THREE.Color('#ffffff') }));
    f.position.set(Math.cos(a) * rr_, 0.08 - rr_ * 0.5 + r() * 0.03, Math.sin(a) * rr_); g.add(f); }
  for (let k = 0; k < 10; k++) { const a = k * 0.63; const l = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), mat('#6f8a5a', { roughness: 0.7 })); l.scale.set(1, 0.4, 1.8); l.position.set(Math.cos(a) * 0.19, 0.0, Math.sin(a) * 0.19); l.rotation.y = -a; g.add(l); }
  const st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.035, 0.3, 12), satin('#fbf6ee')); st.position.y = -0.17; g.add(st);
  g.position.set(0, -0.12, 0.12); g.rotation.x = 0.5; hand.add(g); return g; }
function cameraProp(hand) { const g = new THREE.Group(); const bm = mat('#141416', { roughness: 0.4 });
  const b = box(0.36, 0.24, 0.16, bm, 0.03); g.add(b); const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.09, 0.2, 20), bm); lens.rotation.x = Math.PI / 2; lens.position.z = 0.17; g.add(lens);
  const gl = new THREE.Mesh(new THREE.CircleGeometry(0.07, 20), new THREE.MeshPhysicalMaterial({ color: '#1a2a40', metalness: 0.6, roughness: 0.05, clearcoat: 1 })); gl.position.z = 0.271; g.add(gl);
  const fl = box(0.12, 0.08, 0.08, mat('#202022'), 0.01); fl.position.set(0.08, 0.17, 0); g.add(fl); const fw = box(0.1, 0.05, 0.01, new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#fff', emissiveIntensity: 0.6 }), 0.005); fw.position.set(0.08, 0.17, 0.045); g.add(fw);
  g.position.set(0, -0.15, 0.2); hand.add(g); return g; }
function djBooth(g, x, z) { const grp = new THREE.Group(); grp.position.set(x, 0, z);
  const front = box(2.6, 1.6, 0.9, new THREE.MeshPhysicalMaterial({ color: '#111114', roughness: 0.25, clearcoat: 1 }), 0.06); front.position.y = 0.8; grp.add(front);
  const strip = box(2.5, 0.06, 0.02, new THREE.MeshStandardMaterial({ color: '#ffd98a', emissive: '#ffd98a', emissiveIntensity: 2 }), 0.01); strip.position.set(0, 1.35, 0.46); grp.add(strip);
  const logo = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.5), new THREE.MeshBasicMaterial({ map: neonTex('DJ', '#ffd98a', 512, 160, 120), transparent: true })); logo.position.set(0, 0.85, 0.461); grp.add(logo);
  for (const s of [-1, 1]) { const d = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.04, 28), mat('#1c1c1f', { roughness: 0.3 })); d.position.set(s * 0.7, 1.63, 0); grp.add(d); }
  g.add(grp); return grp; }
function toilettes(g) { const wt_ = marbleTex('#f3eee9', '#9a8f88', 5); wt_.repeat.set(3, 2);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshPhysicalMaterial({ map: wt_, roughness: 0.2, clearcoat: 1 })); wall.position.set(0, 5, -3); g.add(wall);
  for (const s of [-1, 1]) { const sd = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshPhysicalMaterial({ map: wt_, roughness: 0.2, clearcoat: 1 })); sd.position.set(s * 6, 5, 2); sd.rotation.y = -s * Math.PI / 2; g.add(sd); }
  const ft = marbleTex('#2a2626', '#8a7f78', 6); ft.repeat.set(4, 4); const fl = new THREE.Mesh(new THREE.PlaneGeometry(14, 12), new THREE.MeshPhysicalMaterial({ map: ft, roughness: 0.15, clearcoat: 1 })); fl.rotation.x = -Math.PI / 2; g.add(fl);
  const mir = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.6), new THREE.MeshPhysicalMaterial({ color: '#c9d4dc', metalness: 0.9, roughness: 0.08 })); mir.position.set(0, 5.3, -2.95); g.add(mir);
  const fr = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 8, 4), GOLD()); fr.rotation.z = Math.PI / 4; fr.scale.set(2.95, 1.83, 1); fr.position.set(0, 5.3, -2.93); g.add(fr);
  for (let k = 0; k < 9; k++) { const bl = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), new THREE.MeshStandardMaterial({ color: '#fff', emissive: '#ffe7c2', emissiveIntensity: 2.2 })); bl.position.set(-2.0 + k * 0.5, 6.85, -2.85); g.add(bl); }
  const sink = box(5, 0.25, 1.2, new THREE.MeshPhysicalMaterial({ map: wt_, roughness: 0.15, clearcoat: 1 }), 0.05); sink.position.set(0, 3.2, -2.4); g.add(sink);
  const cab = box(5, 3.1, 1.1, mat('#1c1716', { roughness: 0.4 }), 0.05); cab.position.set(0, 1.55, -2.45); g.add(cab);
  for (const s of [-1, 1]) { const tap = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.03, 8, 16, Math.PI), GOLD()); tap.position.set(s * 1.2, 3.5, -2.6); g.add(tap); }
  const pl = new THREE.PointLight('#ffe2c0', 18, 10); pl.position.set(0, 6.5, -1); g.add(pl); }
