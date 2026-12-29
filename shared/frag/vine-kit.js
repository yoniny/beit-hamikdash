  // HOUSES: sheni
  // ===== VINE_702 (shared/frag/vine-kit.js) - הגפן של זהב (מדות ג, ח), והתפוח. יוני, 28.12.2026, 11:05: ״אני רוצה עוד!״; 11:13: ״לא לשכוח גם את הר הבית, העזרה, ובית המקדש״.
  // עד כאן העלים היו לוחיות מרובעות, האשכולות - משולשים שטוחים, ולא היה לגפן קנה. המקום, הכלונסות, הזהב, ומקום האשכולות - כמו שהיו; צורת הקנה, העלה והאשכול - בחירת מודל
  // עלה גפן: במישור XY, הפטוטרת ב־(0,0), החוד אל -y, הפנים אל +z. חמש אונות משוננות, עורקים בולטים, והעלה מעט קעור. רוחבו כאחת
  function tm_vineLeafG() {
    if (tm_vineLeafG.G) return tm_vineLeafG.G; const LB = [[-Math.PI / 2, 0.62], [-Math.PI / 2 - 0.98, 0.56], [-Math.PI / 2 + 0.98, 0.56], [-Math.PI / 2 - 2.02, 0.42], [-Math.PI / 2 + 2.02, 0.42]], n = 60, P = [0, 0, 0.012], U = [0.5, 0.5], I = [], R = [0.36, 0.7, 1];
    const out = (a) => { let r = 0.2; for (const [b, l] of LB) { let d = Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))); r = Math.max(r, l * Math.pow(Math.max(0, 1 - Math.pow(d / 0.66, 1.7)), 0.55)); } return r * (1 + 0.055 * Math.sin(a * 27)); }, vein = (a) => { let m = 0; for (const [b] of LB) { const d = Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))); m = Math.max(m, 1 - Math.min(1, d / 0.1)); } return m; };
    for (const k of R) for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + Math.PI / 2, r = out(a) * k, x = Math.cos(a) * r, y = Math.sin(a) * r; P.push(x, y, 0.03 * vein(a) * (1 - k * 0.7) - 0.16 * r * r + 0.05 * Math.sin(x * 9) * k - 0.05 * (y < 0 ? y * y : 0)); U.push(0.5 + x, 0.5 + y); }
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; I.push(0, 1 + i, 1 + j); for (let q = 0; q < R.length - 1; q++) { const a = 1 + q * n + i, b = 1 + q * n + j, c = a + n, d = b + n; I.push(a, c, b, b, c, d); } }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return (tm_vineLeafG.G = g);
  }
  // BASKET_BED_702 (הרמב״ם, ביכורים ג, ז: עלים וכדומה מפסיקים בין מין למין): מצע של עלים בתוך סל, על כיפה נמוכה שבסיסה בגובה y0 (עד כאן כיפה חומה וחלקה)
  function tm_leafBedG(y0) {
    const L = [], put = (g, c) => { const q = g.index ? g.toNonIndexed() : g, n = q.attributes.position.count, C = new Float32Array(n * 3), k = new Color(c); for (let i = 0; i < n; i++) C.set([k.r, k.g, k.b], i * 3); q.setAttribute("color", new BufferAttribute(C, 3)); L.push(q); };
    put(new SphereGeometry(0.3, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.2, 1).translate(0, y0, 0), 0x27331a);
    let q7 = 907; const r7 = () => (q7 = (q7 * 16807) % 2147483647) / 2147483647, GR = [0x5f7a34, 0x6f8b3c, 0x4e6a2c, 0x7d9446, 0x587433];
    for (let i = 0; i < 30; i++) { const a = i * 2.39996 + r7() * 0.4, d = 0.27 * Math.sqrt((i + 0.6) / 30), k = 0.115 + 0.05 * r7(), y = y0 + 0.06 * Math.sqrt(Math.max(0, 1 - (d / 0.3) * (d / 0.3))); put(tm_vineLeafG().clone().scale(k, k, k).rotateX(-Math.PI / 2 + 0.25 * (r7() - 0.5)).rotateY(r7() * 6.28).rotateZ(-0.5 * d).rotateY(-a).translate(Math.cos(a) * d, y + 0.006 + 0.008 * r7(), Math.sin(a) * d), GR[i % 5]); }
    return mergeGeometries(L);
  }
  function tm_leafBedM() { return tm_leafBedM.M || (tm_leafBedM.M = new MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.75, side: DoubleSide })); }
  // o: { x, zp: מרחק הכלונסות מן האמצע, y0: הרצפה, yr: גובה הקורה, clusters: [[z, y, גודל]], mat }
  function tm_goldVine(par, o) {
    const { x, zp, y0, yr } = o, two = o.mat.clone(), T = [], LF = [], GR = []; two.side = DoubleSide; const h = (i) => hash(i * 1.618 + 7.7), leaf = (px, py, pz, s, q) => LF.push([px, py, pz, s, q]);
    for (const sd of [-1, 1]) {
      const z0 = sd * zp, H = yr - y0, pts = []; for (let i = 0; i <= 34; i++) { const u = i / 34, a = sd * u * 2 * Math.PI * 2.6 + 0.4, r = 0.31 + 0.07 * Math.sin(i * 1.9) - 0.04 * u; pts.push([x + Math.cos(a) * r, y0 + u * (H - 0.1), z0 + Math.sin(a) * r]); }   // הקנה עולה סביב הכלונס
      for (let i = 1; i <= 20; i++) { const u = i / 20; pts.push([x + 0.1 + 0.17 * Math.sin(u * 13 + sd), yr + 0.06 + 0.15 * Math.sin(u * 9.4 + sd * 2), z0 - sd * u * (zp - 0.1)]); }   // ומשם לאורך הקורה, אל האמצע
      T.push(tm_vkTube(pts, (u) => 0.165 - 0.115 * u + 0.012 * Math.sin(u * 90), { rad: 8, seg: 190 }));
      for (let i = 0; i < 15; i++) { const u = 0.16 + 0.8 * i / 14, k = Math.round(u * 34), p = pts[k], a = h(i + 40 * sd) * 6.28; leaf(p[0] + 0.12 + 0.12 * Math.cos(a), p[1], p[2] + 0.2 * Math.sin(a), 0.62 + 0.3 * h(i * 3 + sd), i + 20 * sd); }   // עלים לאורך הכלונס
      for (const u of [0.32, 0.55, 0.78]) { const p = pts[Math.round(u * 34)], q = []; for (let i = 0; i <= 12; i++) { const t = i / 12, a = t * 9; q.push([p[0] + 0.25 + 0.2 * t + 0.07 * Math.cos(a) * t, p[1] + 0.35 * t, p[2] - sd * 0.35 * t + 0.07 * Math.sin(a) * t]); } T.push(tm_vkTube(q, (t) => 0.022 - 0.012 * t, { rad: 5, seg: 30 })); }   // קנוקנות
    }
    for (let i = 0; i < 26; i++) {   // זלזלים: עולים ויורדים מן הקורה, ובקצה כל אחד עלים
      const z = -zp + 0.4 + (2 * zp - 0.8) * (i + 0.5 * h(i)) / 26, up = i % 3 !== 1, L = 0.55 + 0.75 * h(i + 3), a = (h(i + 9) - 0.5) * 1.5, q = []; for (let k = 0; k <= 8; k++) { const t = k / 8; q.push([x + 0.12 + 0.35 * t + 0.1 * Math.sin(t * 4 + i), yr + 0.05 + (up ? 1 : -0.55) * L * Math.sin(t * 1.9) * 0.9, z + a * t * 0.8 + 0.06 * Math.sin(t * 7 + i)]); }
      T.push(tm_vkTube(q, (t) => 0.05 - 0.03 * t, { rad: 6, seg: 16 })); leaf(...q[8], 0.75 + 0.35 * h(i + 5), i * 2 + 100); leaf(...q[5], 0.6 + 0.3 * h(i + 6), i * 2 + 101); if (i % 2) leaf(...q[3], 0.55 + 0.3 * h(i + 8), i + 300);
    }
    o.clusters.forEach(([z, y, k], c) => {   // האשכול: קנה, וסביבו טבעות של גרגרים שהולכות וקטנות
      const q = []; for (let i = 0; i <= 8; i++) { const t = i / 8; q.push([x + 0.1 + 0.2 * t, yr + (y - 0.1 - yr) * t, z + 0.1 * Math.sin(t * 3 + c)]); } q.push([x + 0.32, y - 1.2 * k, z]); T.push(tm_vkTube(q, () => 0.03, { rad: 6, seg: 14 })); const RW = [[4, 0.13], [8, 0.27], [10, 0.34], [9, 0.32], [8, 0.27], [6, 0.21], [5, 0.15], [3, 0.08], [1, 0]];
      RW.forEach(([n, r], j) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283 + j * 0.7 + 0.25 * h(i + j * 9 + c), w = r * (0.92 + 0.2 * h(i * 3 + j + c * 5)) * k; GR.push([x + 0.32 + Math.cos(a) * w, y - (j * 0.165 + 0.05 * h(i + j * 7 + c)) * k, z + Math.sin(a) * w * 1.12, (0.105 + 0.016 * h(i * 5 + j * 3 + c)) * k]); } });
    });
    const M4 = new Matrix4(), Q = new Quaternion(), E = new Euler(), V = new Vector3(), S = new Vector3(), add = (m, nm) => { m.name = nm; m.castShadow = true; m.receiveShadow = true; m.userData.noPick = false; par.add(m); return m; };
    add(new Mesh(tm_mgI(T), o.mat), "goldVineCanes");
    const lm = add(new InstancedMesh(tm_vineLeafG(), two, LF.length), "goldVineLeaves"); LF.forEach(([a, b, c, s, q], i) => { E.set((h(q + 1) - 0.5) * 0.9 - 0.15, Math.PI / 2 + (h(q + 2) - 0.5) * 1.5, (h(q + 3) - 0.5) * 1.5, "YXZ"); lm.setMatrixAt(i, M4.compose(V.set(a + 0.05, b, c), Q.setFromEuler(E), S.setScalar(s))); });
    const gm = add(new InstancedMesh(new SphereGeometry(1, 9, 7).scale(1, 1.18, 1), o.mat, GR.length), "goldVineGrapes"); Q.identity(); GR.forEach(([a, b, c, r], i) => gm.setMatrixAt(i, M4.compose(V.set(a, b, c), Q, S.setScalar(r)))); return { leaves: LF.length, grapes: GR.length };
  }
  // ערמת אפר עגולה: רדיוס R, גובה H, כיפה כמו שהייתה (״תפוח״) - פניה אינן חלקות, ולרגליה אפר שגלש; ועליה רסיסי פחם. ← גאומטריה עם צבעי קודקודים
  function tm_ashHeapG(R, H, seed, chips) {
    const nA = 96, nR = 26, P = [], U = [], C = [], I = [], N3 = (x, y, z) => Math.sin(x * 1.9 + seed + 1.3 * Math.sin(z * 1.4)) * 0.5 + Math.sin(z * 2.7 + 1.1 * Math.sin(x * 2.2 + y)) * 0.3 + Math.sin(x * 5.3 + z * 4.1 + y * 3) * 0.14 + Math.sin(x * 9.7 - z * 8.3) * 0.07;
    const at = (a, t) => { const p = Math.min(1, t) * Math.PI / 2, c = Math.cos(a), s = Math.sin(a), ex = Math.max(0, t - 1), r0 = R * Math.sin(p) + ex * R * (0.55 + 0.3 * Math.sin(a * 5 + seed) + 0.2 * Math.sin(a * 11)), y0 = H * Math.cos(p), k = N3(c * r0, y0, s * r0), w = Math.sin(p) * 0.6 + 0.4, d = 0.085 * k * w * (t > 1 ? 0.3 : 1); return [c * r0 * (1 + d / R), Math.max(0.012, y0 * (1 + 0.02 * k) + d * Math.cos(p) + (t > 1 ? 0.05 * (1 - ex * 5) : 0.05 * tm_sm(0.9, 1, t))), s * r0 * (1 + d / R), k]; };
    for (let j = 0; j <= nR; j++) for (let i = 0; i <= nA; i++) { const t = 0.0001 + 1.18 * j / nR, a = i / nA * 6.28318, q = at(a, t); P.push(q[0], q[1], q[2]); U.push(i / nA, 1 - j / nR); const b = 0.92 + 0.3 * q[3] + (t > 1 ? 0.35 : 0); C.push(b, b, b); }
    for (let j = 0; j < nR; j++) for (let i = 0; i < nA; i++) { const a = j * (nA + 1) + i, b = a + nA + 1; I.push(a, a + 1, b, a + 1, b + 1, b); }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.setAttribute("color", new Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); const G = [g];
    for (let i = 0; i < (chips || 0); i++) { const a = 6.283 * hash(seed + i * 1.7), t = 0.12 + 1.02 * Math.sqrt(hash(seed + i * 2.9)), q = at(a, t), s = 0.05 + 0.13 * Math.pow(hash(i * 3.7 + seed), 2), k = hash(i * 5.9) > 0.35, c = new BoxGeometry(s * (1 + 1.6 * hash(i * 4.4)), s * 0.7, s * (0.7 + 0.6 * hash(i * 6.6))).rotateX(3 * hash(i * 7.1)).rotateY(6 * hash(i * 8.3)).rotateZ(1.2 * hash(i * 9.2)).translate(q[0], q[1] + s * 0.18, q[2]), v = k ? 0.35 + 0.3 * hash(i) : 2.2 + 1.6 * hash(i * 2.2), cc = []; for (let j = 0; j < 24; j++) cc.push(v, v, v * 0.97); c.setAttribute("color", new Float32BufferAttribute(cc, 3)); G.push(c); }
    return tm_mgI(G);
  }
  // הנברשת של הילני כמנורה (רש״י, ברטנורא): שרשרת של טבעות, גוף חרוט ומצולע, חישוק מכויר, ושמונה קנים כפופים שבראשם בזיכי הנר (מספרם, הגודל והמקום - כמו שהיו)
  function tm_nivreshet(par, X, Y, Z, H, gold) {
    const G = [], L2 = (p, n) => new LatheGeometry(p.map(([r, y]) => new Vector2(r, y)), n || 40); const cat = [];
    { const im = new InstancedMesh(new TorusGeometry(0.085, 0.022, 6, 14).scale(0.8, 1.35, 1), gold, Math.floor((H - 1.5) / 0.19)), M4 = new Matrix4(), Q = new Quaternion(), UP = new Vector3(0, 1, 0), V = new Vector3(), S = new Vector3(1, 1, 1); for (let i = 0; i < im.count; i++) im.setMatrixAt(i, M4.compose(V.set(X, Y + 1.56 + i * 0.19, Z), Q.setFromAxisAngle(UP, (i % 2) * Math.PI / 2 + 0.2), S)); im.castShadow = true; im.name = "nivreshetChain"; par.add(im); }
    G.push(tm_ringBody([[0.02, -0.72], [0.07, -0.7], [0.1, -0.64], [0.06, -0.59], [0.2, -0.55], [0.5, -0.44], [0.78, -0.2], [0.92, 0.08], [0.95, 0.24]], 96, (a, u) => 1 + 0.045 * tm_sm(0.25, 0.45, u) * (1 - tm_sm(0.86, 1, u)) * Math.abs(Math.cos(9 * a)), null, [6, 1]));   // הכרס, בצלעות
    G.push(L2([[0.94, 0.22], [1.0, 0.25], [1.03, 0.3], [1.03, 0.36], [0.99, 0.4], [0.93, 0.41], [0.86, 0.37], [0.7, 0.22], [0.36, 0.14], [0.2, 0.2], [0.13, 0.32], [0.1, 0.44], [0.17, 0.53], [0.19, 0.6], [0.12, 0.68], [0.08, 0.86], [0.14, 0.95], [0.15, 1.02], [0.08, 1.1], [0.05, 1.26], [0.09, 1.31], [0.02, 1.36]], 56));
    G.push(new TorusGeometry(0.1, 0.026, 8, 18).translate(0, 1.45, 0), L2([[1.4, 0.2], [1.47, 0.18], [1.52, 0.21], [1.53, 0.26], [1.51, 0.31], [1.45, 0.33], [1.4, 0.31], [1.385, 0.255], [1.4, 0.2]], 88));
    for (let i = 0; i < 48; i++) { const a = i / 48 * 6.2832; G.push(new SphereGeometry(0.034, 6, 5).translate(Math.cos(a) * 1.53, 0.255, Math.sin(a) * 1.53)); }
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), P = [[0.16, 0.52], [0.44, 0.66], [0.78, 0.62], [1.05, 0.42], [1.28, 0.3], [1.45, 0.34], [1.45, 0.46]].map(([r, y]) => [c * r, y, s * r]); G.push(tm_vkTube(P, (u) => 0.05 - 0.016 * u, { rad: 7, seg: 26 }));
      const at = (g) => { cat.push(g.rotateY(-a).translate(c * 1.45, 0.44, s * 1.45)); }; at(L2([[0.05, 0], [0.13, 0.02], [0.24, 0.08], [0.3, 0.17], [0.31, 0.24], [0.28, 0.26], [0.25, 0.22], [0.19, 0.12], [0.02, 0.09]], 22)); at(new CylinderGeometry(0.035, 0.075, 0.2, 8, 1).rotateZ(-1.05).translate(0.34, 0.2, 0));   // הבזיך וחוטמו
      cat.push(new SphereGeometry(0.06, 9, 7).scale(1, 1.5, 1).translate(c * 1.45, 0.05, s * 1.45), new CylinderGeometry(0.012, 0.012, 0.12, 5).translate(c * 1.45, 0.15, s * 1.45));   // נטיף מתחת לחישוק
    }
    const m = new Mesh(tm_mgI(G.concat(cat)), gold); m.position.set(X, Y, Z); m.castShadow = m.receiveShadow = true; m.name = "nivreshet"; par.add(m); return m;
  }
  // השמשית (רמב״ם): מניפה של חצי עיגול, שתים עשרה גזרות קמורות ושפה מסולסלת. במישור XY, הפנים אל +z
  function tm_fanG(R) {
    const nA = 144, nR = 14, P = [], U = [], I = []; for (let j = 0; j <= nR; j++) for (let i = 0; i <= nA; i++) { const a = i / nA * Math.PI, e = Math.abs(Math.sin(12 * a)), t = j / nR, r = R * t * (1 + 0.035 * Math.sqrt(e) * t * t); P.push(Math.cos(a) * r, Math.sin(a) * r, 0.02 + 0.15 * t * Math.pow(e, 0.7)); U.push(i / nA * 3, t); } for (let j = 0; j < nR; j++) for (let i = 0; i < nA; i++) { const a = j * (nA + 1) + i, b = a + nA + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  // קנה המנורות שבעזרת נשים (סוכה נב: ״גובהה של מנורה חמשים אמה״): בסיס מדורג, עמוד מחורץ וכפתורים. H - הגובה; הרדיוסים - כמו שהיו
  function tm_lampShaftG(H) {
    const P = [[0.05, 0, 0], [2.1, 0, 0], [2.1, 0.32, 0], [2.02, 0.4, 0], [1.86, 0.44, 0], [1.86, 0.7, 0], [1.74, 0.78, 0], [1.42, 0.84, 0], [1.24, 0.98, 0], [1.3, 1.1, 0], [1.26, 1.24, 0], [1.02, 1.46, 0], [0.86, 1.8, 0], [0.8, 2.2, 0.4], [0.75, 2.6, 1]], r = (y) => 0.72 - 0.24 * y / H, end = H - 2.7, KN = [0.2, 0.38, 0.56, 0.74, 0.9].map((k) => k * H);
    let y = 2.6; for (const k of KN) { P.push([r(k - 0.95), k - 0.95, 1], [r(k) + 0.02, k - 0.8, 0.2], [r(k) + 0.1, k - 0.74, 0], [r(k) + 0.1, k - 0.62, 0], [r(k) + 0.02, k - 0.55, 0], [r(k) + 0.16, k - 0.4, 0], [r(k) + 0.31, k - 0.16, 0], [r(k) + 0.34, k, 0], [r(k) + 0.31, k + 0.16, 0], [r(k) + 0.16, k + 0.4, 0], [r(k) + 0.02, k + 0.55, 0], [r(k) + 0.1, k + 0.62, 0], [r(k) + 0.1, k + 0.74, 0], [r(k) + 0.02, k + 0.8, 0.2], [r(k + 0.95), k + 0.95, 1]); y = k; }
    void y; P.push([r(end), end, 1], [0.5, H - 2.45, 0.2], [0.72, H - 2.25, 0], [0.92, H - 1.98, 0], [0.9, H - 1.78, 0], [0.64, H - 1.55, 0], [0.55, H - 1.35, 0], [0.62, H - 1.2, 0], [0.5, H - 1.05, 0], [0.05, H - 1.0, 0]);
    return tm_ringBody(P.map((q) => [q[0], q[1]]), 64, (a, u, i) => 1 - 0.055 * P[i][2] * (0.5 - 0.5 * Math.cos(16 * a)), null, [4, 0.6]);
  }
  // ספל לראש המנורה: צלעות בכרסו ושפה מעובה (המידות כמו שהיו)
  function tm_lampCupG() { return tm_ringBody([[0.02, -0.06], [0.12, -0.05], [0.2, 0], [0.3, 0.01], [0.42, 0.1], [0.58, 0.25], [0.68, 0.42], [0.705, 0.5], [0.735, 0.53], [0.735, 0.575], [0.7, 0.6], [0.64, 0.57], [0.56, 0.4], [0.32, 0.18], [0.02, 0.14]], 48, (a, u, i) => (i > 2 && i < 6 ? 1 + 0.035 * Math.abs(Math.cos(8 * a)) : 1), null, [3, 1]); }
  // ===== VINE_702 END
