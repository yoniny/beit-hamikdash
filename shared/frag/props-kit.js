  // HOUSES: sheni
  // ===== PROPS_702 (shared/frag/props-kit.js) - חפצים קטנים של ההדגמות, שעד כאן היו תיבות, כדורים וגלילים (יוני, 28.12.2026, 11:05, על ״אלמנטים שלא היו טבעיים״: ״אני רוצה עוד!״)
  //   tm_ramHorns()            קרני האיל המסולסלות (Group במסגרת הראש של הכבש) - של האשם (55-tamid.js), ועכשיו גם של זכר הרחלים שבפרה
  //   tm_hyssopG(n, m, H, s)   אגודת אזוב: n קלחים, m גבעולים לכל קלח, עלים קטנים זוגות זוגות ותפרחת בראשם. הצבע שבקודקודים. ראשיתה למטה, על ציר y
  //   tm_tangleG(r, n, s)      סבך של זרדים, במרכזו
  //   tm_linkG(hw, hh, r)      חוליה של שלשלת
  //   tm_woolG(R, y0, y1, k)   חוט של צמר כרוך k פעמים סביב ציר y;   tm_woolTailG(L)  לשון של צמר שזור, תלויה מן 0 ולמטה
  const tm_propM = (o) => new MeshStandardMaterial(Object.assign({ vertexColors: true, roughness: 0.9, side: DoubleSide }, o || {}));
  function tm_propB() {   // בונה גוף ממשולשים, עם צבע לכל קודקוד
    const P = [], C = [], tri = (a, b, c, k) => { for (const p of [a, b, c]) { P.push(p[0], p[1], p[2]); C.push(k[0], k[1], k[2]); } };
    const tube = (pts, r0, r1, k0, k1, sd) => { const n = pts.length - 1; let U = null; const R = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d) || 1e-6, D = d.map((v) => v / l); if (!U) U = Math.abs(D[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
        const V = [D[1] * U[2] - D[2] * U[1], D[2] * U[0] - D[0] * U[2], D[0] * U[1] - D[1] * U[0]], vl = Math.hypot(...V) || 1e-6, W = V.map((v) => v / vl), X = [W[1] * D[2] - W[2] * D[1], W[2] * D[0] - W[0] * D[2], W[0] * D[1] - W[1] * D[0]]; U = X; const r = r0 + (r1 - r0) * i / n;
        return Array.from({ length: sd }, (_, j) => { const t = j / sd * Math.PI * 2, c = Math.cos(t) * r, s = Math.sin(t) * r; return [p[0] + W[0] * c + X[0] * s, p[1] + W[1] * c + X[1] * s, p[2] + W[2] * c + X[2] * s]; }); });
      for (let i = 0; i < n; i++) { const u = i / n, k = [0, 1, 2].map((q) => k0[q] + (k1[q] - k0[q]) * u); for (let j = 0; j < sd; j++) { const e = (j + 1) % sd; tri(R[i][j], R[i + 1][j], R[i + 1][e], k); tri(R[i][j], R[i + 1][e], R[i][e], k); } } };
    const done = () => { const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("color", new Float32BufferAttribute(C, 3)); g.computeVertexNormals(); return g; };
    return { tri, tube, done };
  }
  const tm_rnd = (s) => { let q = ((s || 1) * 7919) % 2147483647; return () => (q = (q * 16807) % 2147483647) / 2147483647; };
  function tm_hyssopG(n, m, H, seed) {
    const B = tm_propB(), rn = tm_rnd(seed || 5), st = [0.3, 0.22, 0.14], sg = [0.3, 0.34, 0.17];
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2 + rn() * 0.5, b0 = [Math.cos(a) * 0.016, 0, Math.sin(a) * 0.016], s0 = [Math.cos(a) * 0.014, H * (0.3 + 0.06 * rn()), Math.sin(a) * 0.014]; B.tube([b0, [b0[0] * 0.8, H * 0.14, b0[2] * 0.8], s0], 0.0085, 0.007, st, st, 5);
      for (let j = 0; j < m; j++) {
        const c = a + (j - (m - 1) / 2) * (1.5 / m) + (rn() - 0.5) * 0.3, sp = 0.05 + 0.045 * rn(), h = H * (0.86 + 0.14 * rn()), pts = []; for (let q = 0; q <= 5; q++) { const u = q / 5; pts.push([s0[0] + Math.cos(c) * sp * Math.pow(u, 1.3) + 0.004 * Math.sin(q * 2 + j), s0[1] + (h - s0[1]) * u, s0[2] + Math.sin(c) * sp * Math.pow(u, 1.3) + 0.004 * Math.cos(q * 3 + i)]); }
        B.tube(pts, 0.006, 0.0028, st, sg, 4);
        const at = (u) => { const f = Math.min(4.999, u * 5), k = Math.floor(f), w = f - k; return [0, 1, 2].map((q) => pts[k][q] + (pts[k + 1][q] - pts[k][q]) * w); };
        for (let q = 0; q < 9; q++) { const u = 0.1 + q * 0.093, p = at(u), L = 0.042 * (1 - 0.45 * u), t0 = q * Math.PI / 2 + j;   // זוגות עלים, כל זוג ניצב לזה שמתחתיו
          for (const e of [0, Math.PI]) { const t = t0 + e + (rn() - 0.5) * 0.3, dx = Math.cos(t), dz = Math.sin(t), up = 0.35 + 0.3 * rn(), tip = [p[0] + dx * L, p[1] + L * up, p[2] + dz * L], mid = [p[0] + dx * L * 0.5, p[1] + L * up * 0.62, p[2] + dz * L * 0.5], w = L * 0.24, k = 0.82 + 0.3 * rn(), cl = [0.36 * k, 0.4 * k, 0.24 * k], c2 = [0.44 * k, 0.48 * k, 0.31 * k];
            B.tri(p, [mid[0] - dz * w, mid[1], mid[2] + dx * w], tip, cl); B.tri(p, tip, [mid[0] + dz * w, mid[1], mid[2] - dx * w], c2); } }
        const tp = pts[5]; for (let q = 0; q < 9; q++) { const t = q * 2.4, r = 0.011, y = -0.03 + q * 0.0055, k = 0.85 + 0.2 * rn(), c3 = [0.62 * k, 0.61 * k, 0.48 * k]; B.tri([tp[0], tp[1] + y, tp[2]], [tp[0] + Math.cos(t) * r, tp[1] + y + 0.008, tp[2] + Math.sin(t) * r], [tp[0] + Math.cos(t + 1) * r * 0.7, tp[1] + y + 0.016, tp[2] + Math.sin(t + 1) * r * 0.7], c3); }
      }
    }
    const th = [0.62, 0.52, 0.36], ring = (y) => { const p = []; for (let i = 0; i <= 10; i++) { const t = i / 10 * Math.PI * 2; p.push([Math.cos(t) * 0.026, y + 0.002 * Math.sin(t), Math.sin(t) * 0.026]); } B.tube(p, 0.0045, 0.0045, th, th, 4); }; ring(H * 0.12); ring(H * 0.14); ring(H * 0.158);
    return B.done();
  }
  function tm_tangleG(r, n, seed) {
    const B = tm_propB(), rn = tm_rnd(seed || 9), dir = () => { const z = rn() * 2 - 1, t = rn() * Math.PI * 2, s = Math.sqrt(1 - z * z); return [Math.cos(t) * s, z, Math.sin(t) * s]; };
    for (let i = 0; i < n; i++) { const a = dir(), b = dir(), c = dir(), k = 0.8 + 0.4 * rn(), col = [0.34 * k, 0.26 * k, 0.17 * k], pts = []; for (let q = 0; q <= 7; q++) { const u = q / 7, x = [0, 1, 2].map((e) => a[e] * (1 - u) * (1 - u) + 2 * b[e] * u * (1 - u) * 1.2 + c[e] * u * u), f = r * (0.62 + 0.38 * Math.abs(u - 0.5) * 2) ; pts.push([x[0] * f, x[1] * f * 1.15, x[2] * f]); }
      B.tube(pts, r * 0.075, r * 0.035, col, col, 4); if (i % 2) { const p = pts[7], d = dir(); B.tube([p, [p[0] + d[0] * r * 0.45, p[1] + Math.abs(d[1]) * r * 0.45, p[2] + d[2] * r * 0.45]], r * 0.034, r * 0.012, col, col, 3); } }
    return B.done();
  }
  function tm_woolG(R, y0, y1, k) {
    const B = tm_propB(), n = Math.ceil(k * 16), p = []; for (let i = 0; i <= n; i++) { const u = i / n, t = u * k * Math.PI * 2; p.push([Math.cos(t) * (R + 0.003 * Math.sin(i * 2.3)), y0 + (y1 - y0) * u, Math.sin(t) * (R + 0.003 * Math.sin(i * 2.3))]); }
    B.tube(p, 0.0135, 0.0135, [0.72, 0.05, 0.09], [0.6, 0.035, 0.07], 6); return B.done();
  }
  function tm_woolTailG(L) {   // שלושה חוטים שזורים, וקצה פרום
    const B = tm_propB(); for (let s = 0; s < 3; s++) { const p = []; for (let i = 0; i <= 26; i++) { const u = i / 26, t = u * L * 26 + s * 2.094, r = 0.0125 * (1 - 0.25 * u); p.push([Math.cos(t) * r + 0.018 * Math.sin(u * 5), -u * L, Math.sin(t) * r + 0.012 * Math.sin(u * 3.4)]); } B.tube(p, 0.012, 0.009, [0.74, 0.05, 0.1], [0.62, 0.04, 0.08], 5);
      const e = p[26]; for (let q = 0; q < 3; q++) { const a = q * 2.1 + s; B.tube([e, [e[0] + Math.cos(a) * 0.014, e[1] - 0.03, e[2] + Math.sin(a) * 0.014], [e[0] + Math.cos(a) * 0.022, e[1] - 0.062, e[2] + Math.sin(a) * 0.022]], 0.004, 0.0015, [0.7, 0.06, 0.1], [0.7, 0.06, 0.1], 3); } }
    return B.done();
  }
  function tm_ramHorns() {
    const horns = new Group(); horns.name = "ramHorns";
    const hcv = document.createElement("canvas"); hcv.width = 64; hcv.height = 256; const hc = hcv.getContext("2d");
    const gr = hc.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#8a7656"); gr.addColorStop(1, "#d8c9a6"); hc.fillStyle = gr; hc.fillRect(0, 0, 64, 256);
    for (let y = 0; y < 256; y += 5) { hc.fillStyle = "rgba(70,55,35," + (0.25 + 0.2 * Math.sin(y * 1.7)) + ")"; hc.fillRect(0, y, 64, 1.6); }   // the growth rings
    const htx = new CanvasTexture(hcv); htx.colorSpace = SRGBColorSpace; htx.wrapS = htx.wrapT = RepeatWrapping;
    const hm = new MeshStandardMaterial({ map: htx, roughness: 0.7, bumpMap: htx, bumpScale: 0.4 });
    for (const sd of [-1, 1]) {
      const pts = [];
      // HORNS_APART_700 (יוני, 19.12.2026, על האשם: ״לא רואים את הבעלים סומך״): שורשי הקרניים בצדי הקודקוד (0.09 מן האמצע, 0.05 עד כאן -
      // שני השורשים נגעו זה בזה באמצע הראש, והתחילו רבע אמה מעל הראש, במקום שבו מונחות הידיים), והסלסול נמוך יותר, סביב האוזן. כך
      // נשאר בין שתי הקרניים מקום לשתי הידיים, והן נראות. המידות - בחירת מודל
      for (let i = 0; i <= 24; i++) { const t = i / 24, th = t * Math.PI * 1.75, r = 0.125 * (1 - 0.3 * t); pts.push(new Vector3(sd * (0.09 + 0.16 * Math.pow(t, 1.2)), 0.01 + r * Math.cos(th), -0.07 - r * Math.sin(th))); }
      const cur = new CatmullRomCurve3(pts), tg = new TubeGeometry(cur, 48, 0.05, 10, false);
      const P = tg.attributes.position, NN = 48 + 1, RS = 10 + 1;   // taper the tube from its root to its tip
      for (let i = 0; i < NN; i++) { const t = i / 48, c = cur.getPointAt(t), k = 1 - 0.68 * t; for (let j = 0; j < RS; j++) { const q = i * RS + j; P.setXYZ(q, c.x + (P.getX(q) - c.x) * k, c.y + (P.getY(q) - c.y) * k, c.z + (P.getZ(q) - c.z) * k); } }
      tg.computeVertexNormals();
      const hmesh = new Mesh(tg, hm); hmesh.castShadow = true; hmesh.userData.noPick = true; horns.add(hmesh);
    }
    return horns;
  }
  // חוליה של שלשלת, במישור xy: hw, hh - חצי הרוחב וחצי הגובה של קו האמצע, r - עובי. שתי קשתות וצדדים ישרים
  function tm_linkG(hw, hh, r) {
    const P = [], N = [], I = [], L = [], a = 9, R = 9, s = hh - hw; for (const u of [1, -1]) for (let i = 0; i <= a; i++) { const t = (u > 0 ? 0 : Math.PI) + i / a * Math.PI; L.push([Math.cos(t) * hw, Math.sin(t) * hw + u * s, Math.cos(t), Math.sin(t)]); }
    for (const [x, y, nx, ny] of L) for (let j = 0; j < R; j++) { const f = j / R * Math.PI * 2, c = Math.cos(f), q = Math.sin(f); P.push(x + nx * c * r, y + ny * c * r, q * r); N.push(nx * c, ny * c, q); }
    const n = L.length; for (let i = 0; i < n; i++) for (let j = 0; j < R; j++) { const A = i * R + j, B = i * R + (j + 1) % R, C = (i + 1) % n * R + j, D = (i + 1) % n * R + (j + 1) % R; I.push(A, C, B, B, C, D); }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("normal", new Float32BufferAttribute(N, 3)); g.setAttribute("uv", new Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.setIndex(I); return g;
  }
  // ===== PROPS_702 END
