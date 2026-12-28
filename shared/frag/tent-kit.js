  // HOUSES: rishon
  // ===== TENT_702 (shared/frag/tent-kit.js) - אוהלים של בד. יוני, 28.12.2026, 09:36: ״יש עוד אלמנטים שלא עברו ריאליזם?״. עד כאן אוהלי עולי הרגל שבמלוא היו מנסרות אטומות, ואוהל
  // הארון שבעיר דוד - חרוט. עכשיו: יריעות של אריג, מתוחות בין עמודים ושוקעות מעט ביניהם, שוליים שנופלים אל הקרקע בגלים, קצה סגור וקצה פתוח שיריעותיו פרושות לצדדים, מחצלת
  // בפנים, חבלים ויתדות. המידות, הצבעים, מספר העמודים והצורה - בחירת מודל.
  //   tm_tents(parent, list, name) -> [רשתות]   אוהל: { x, y, z, ry (הראש לאורך x שלו; הפתח ב־+x), L, W, H, col, poles (2), closed (סגור משני קצותיו), seed }
  //   ההולך: גוף אטום בצורת האוהל (מחסום), שאינו מצויר - camera: של הסצנה
  function tm_tents(parent, list, name, camera) {
    const cloth = new Map(), wood = { pos: [], idx: [] }, rope = { pos: [], idx: [] }, mat = { pos: [], idx: [] }, solid = { pos: [], idx: [] }, buf = () => ({ pos: [], uv: [], col: [], idx: [] });
    for (const T of list) {
      const L = T.L || 4.4, W = T.W || 3.8, H = T.H || 3.3, n = T.poles || 2, sd = (T.seed || 1) * 1.618, B = cloth.get(T.col) || cloth.set(T.col, buf()).get(T.col), c = Math.cos(T.ry || 0), s = Math.sin(T.ry || 0), PG = Math.max(3, Math.round(L / 1.3));
      const wp = (p) => [T.x + p[0] * c + p[2] * s, T.y + p[1], T.z - p[0] * s + p[2] * c];
      const ridge = (u) => { const k = u * (n - 1), f = k - Math.floor(k); return H - 0.055 * H * 4 * f * (1 - f) * (0.8 + 0.3 * Math.sin(sd + Math.floor(k))); };
      // נקודה על היריעה: sg - הצד, u - לאורך הראש, v - מן הראש (0) אל השוליים (1)
      const P = (sg, u, v) => { const yr = ridge(u), hem = 0.02 + 0.13 * Math.pow(Math.abs(Math.sin(u * Math.PI * PG)), 0.8), be = Math.sin(v * Math.PI) * 0.045 * H, e = (u - 0.5) * 2; return [(u - 0.5) * L + e * Math.pow(Math.abs(e), 3) * v * 0.32, yr + (hem - yr) * v - be * 0.75 + 0.03 * Math.sin(u * 27 + sd + sg) * v * v, sg * (W / 2 * v - be * 0.55 + 0.045 * Math.sin(u * 21 + sd * 2 + sg * 1.7) * v)]; };
      // רשת: f(i / nu, j / nv) -> נקודה; tone - כהות; w - רוחב היריעה בשביל האריג
      const grid = (nu, nv, f, tone, lu, lv) => { const b0 = B.pos.length / 3; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const u = i / nu, v = j / nv, p = wp(f(u, v)), band = Math.floor(v * 6 + 1e-6) % 2 ? 0.93 : 1, k = tone * band * (1 - 0.2 * Math.pow(v, 6)) * (0.97 + 0.05 * Math.sin(u * 9 + v * 5 + sd)); B.pos.push(p[0], p[1], p[2]); B.uv.push(u * lu * 1.6, v * lv * 1.6); B.col.push(k, k, k * 0.985); if (i < nu && j < nv) { const a = b0 + i * (nv + 1) + j; B.idx.push(a, a + 1, a + nv + 1, a + 1, a + nv + 2, a + nv + 1); } } };
      const SL = Math.hypot(H, W / 2), nu = Math.max(14, Math.round(L * 3));
      for (const sg of [-1, 1]) grid(nu, 9, (u, v) => P(sg, u, v), sg > 0 ? 1 : 0.97, L, SL);
      // קצה סגור: יריעה משולשת בין שני הצדדים, תפוחה מעט, ותפר באמצעה
      const gable = (u0, out) => grid(12, 9, (a, v) => { const p = P(-1, u0, v), q = P(1, u0, v), k = a; return [p[0] + (q[0] - p[0]) * k + out * (0.1 * Math.sin(k * Math.PI) * v + 0.035 * Math.sin(k * 25 + sd) * v), p[1] + (q[1] - p[1]) * k + (out ? 0.02 * Math.sin(k * 17) * v : 0), p[2] + (q[2] - p[2]) * k]; }, 0.9, W, SL);
      gable(0, -1);
      if (T.closed) gable(1, 1);
      else for (const sg of [-1, 1]) grid(6, 9, (a, v) => { const p = P(sg, 1, v), h = Math.pow(v, 0.8); return [p[0] + a * h * (0.5 + 0.06 * Math.sin(a * 7 + sd)), p[1] + a * h * 0.05 + 0.04 * Math.sin(a * 9 + v * 4) * v, p[2] - sg * a * h * W * (0.17 + 0.02 * Math.sin(v * 8 + sd))]; }, 0.95, W * 0.4, SL);   // הפתח: כל חצי יריעה מוסט הצדה
      // עץ וחבל: גליל דק בין שתי נקודות
      const rod = (Q, a, b, r0, r1, m) => { const A = wp(a), D = wp(b), d = [D[0] - A[0], D[1] - A[1], D[2] - A[2]], l = Math.hypot(...d) || 1, ax = d.map((q) => q / l), t = Math.abs(ax[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0]; let u = [ax[1] * t[2] - ax[2] * t[1], ax[2] * t[0] - ax[0] * t[2], ax[0] * t[1] - ax[1] * t[0]]; const ul = Math.hypot(...u); u = u.map((q) => q / ul); const v = [ax[1] * u[2] - ax[2] * u[1], ax[2] * u[0] - ax[0] * u[2], ax[0] * u[1] - ax[1] * u[0]], b0 = Q.pos.length / 3;
        for (const [E, r] of [[A, r0], [D, r1]]) for (let j = 0; j < m; j++) { const g = j / m * Math.PI * 2, x = Math.cos(g) * r, y = Math.sin(g) * r; Q.pos.push(E[0] + u[0] * x + v[0] * y, E[1] + u[1] * x + v[1] * y, E[2] + u[2] * x + v[2] * y); } for (let j = 0; j < m; j++) { const k = (j + 1) % m; Q.idx.push(b0 + j, b0 + k, b0 + m + j, b0 + k, b0 + m + k, b0 + m + j); } };
      for (let i = 0; i < n; i++) { const x = (i / (n - 1) - 0.5) * (L - 0.1); rod(wood, [x, -0.1, 0], [x + 0.02 * Math.sin(sd + i), H + (i === 0 || i === n - 1 ? 0.26 : 0.03), 0], 0.05 * (0.7 + H / 10), 0.04 * (0.7 + H / 10), 7); }
      const peg = (x, z) => rod(wood, [x + Math.sign(x) * 0.03, -0.12, z], [x + Math.sign(x) * 0.13, 0.17, z + Math.sign(z || 1) * 0.03], 0.03, 0.036, 5), sp = 0.36 * H + 0.35;
      for (const e of [-1, 1]) for (const g of [-1, 1]) { const x = e * (L / 2 + sp), z = g * W * 0.3; rod(rope, [e * (L / 2 - 0.05), H + 0.16, 0], [x + e * 0.08, 0.1, z], 0.014, 0.014, 4); peg(x, z); }
      for (const g of [-1, 1]) for (let i = 0; i <= PG; i++) { const p = P(g, Math.min(0.99, Math.max(0.01, i / PG)), 1); peg(p[0] || 0.001, p[2] + g * 0.05); }
      { const hx = L / 2 - 0.35, hz = W / 2 - 0.55, b0 = mat.pos.length / 3; for (const [x, z] of [[-hx, -hz], [hx, -hz], [hx, hz], [-hx, hz]]) mat.pos.push(...wp([x, 0.025, z])); mat.idx.push(b0, b0 + 2, b0 + 1, b0, b0 + 3, b0 + 2); }
      { const b0 = solid.pos.length / 3; for (const e of [-1, 1]) for (const q of [[e * L / 2, 0, -W / 2], [e * L / 2, 0, W / 2], [e * L / 2, H, 0]]) solid.pos.push(...wp(q)); solid.idx.push(b0, b0 + 1, b0 + 2, b0 + 3, b0 + 5, b0 + 4, b0, b0 + 2, b0 + 5, b0, b0 + 5, b0 + 3, b0 + 1, b0 + 4, b0 + 5, b0 + 1, b0 + 5, b0 + 2); }
    }
    const out = [], geo = (b) => { const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(b.pos, 3)); if (b.uv) { g.setAttribute("uv", new Float32BufferAttribute(b.uv, 2)); g.setAttribute("color", new Float32BufferAttribute(b.col, 3)); } g.setIndex(b.idx); g.computeVertexNormals(); return g; };
    const add = (b, m, nm, sh) => { if (!b.idx.length) return; const q = new Mesh(geo(b), m); q.name = name + "-" + nm; q.castShadow = sh; q.receiveShadow = true; q.userData.noPick = true; q.userData.walkNot = true; parent.add(q); out.push(q); };
    let i = 0; for (const [col, b] of cloth) { const t = typeof tm_clothTex === "function" ? tm_tents.T || (tm_tents.T = (() => { const q = tm_clothTex().clone(); q.repeat.set(1, 1); q.needsUpdate = true; return q; })()) : null, m = new MeshStandardMaterial({ color: col, roughness: 0.96, side: DoubleSide, vertexColors: true }); if (t) { m.map = t; m.bumpMap = t; m.bumpScale = 0.5; } add(b, m, "cloth" + i++, true); }
    add(wood, new MeshStandardMaterial({ color: 0x6b4a2c, roughness: 0.9 }), "wood", true); add(rope, new MeshStandardMaterial({ color: 0xb8a37a, roughness: 1 }), "rope", false); add(mat, new MeshStandardMaterial({ color: 0xa98a55, roughness: 1 }), "mat", false);
    const s = new Mesh(geo(solid), new MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: DoubleSide })), cl = camera && camera.layers; s.name = name + "Solid"; s.userData.noPick = s.userData.walkFloor = s.userData.walkBarrier = true; s.layers = new Layers(); s.layers.test = (l) => l !== cl; parent.add(s); out.push(s);   // לקרניים בלבד
    return out;
  }
  // ===== TENT_702 END
