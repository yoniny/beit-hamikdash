  // HOUSES: sheni
  // ===== PROPS_702 (shared/frag/props-kit.js) - חפצים קטנים של ההדגמות, שעד כאן היו תיבות, כדורים וגלילים (יוני, 28.12.2026, 11:05, על ״אלמנטים שלא היו טבעיים״: ״אני רוצה עוד!״)
  //   tm_ramHorns()            קרני האיל המסולסלות (Group במסגרת הראש של הכבש) - של האשם (55-tamid.js), ועכשיו גם של זכר הרחלים שבפרה
  //   tm_hyssopG(n, m, H, s)   אגודת אזוב: n קלחים, m גבעולים לכל קלח, עלים קטנים זוגות זוגות ותפרחת בראשם. הצבע שבקודקודים. ראשיתה למטה, על ציר y
  //   tm_tangleG(r, n, s)      סבך של זרדים, במרכזו
  //   tm_sieveG(r, h), tm_sieveStoneG(r, h)  כברה: עץ ורשת, או אבן מנוקבת;   tm_lumpG(r, s) גרגיר לבונה;   tm_dustG(n, R, s) פירורי אפר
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
  // SIEVE_702: כברה. wood - חישוק עץ כפוף, ועליו חישוק נמוך שמהדק את הרשת, ושני קשרים; net - רשת קלועה שתי וערב; stone - ״אבנים המנקבים נקבים דקים ככברה״ (ברטנורא פרה ג, יא): לוח אבן עגול
  // ומנוקב, ושפה סביבו. r - המחוגה, h - גובה הדופן; הרשת (או הלוח) בתחתית. המידות ומספר החוטים והנקבים - בחירת מודל
  function tm_sieveG(r, h) {
    const V = (L) => L.map((q) => new Vector2(q[0], q[1])), ni = (g) => (g.index ? g.toNonIndexed() : g), mg = (L) => mergeGeometries(L.map(ni));
    const rim = new LatheGeometry(V([[r - 0.016, 0], [r, 0], [r + 0.003, h * 0.5], [r, h], [r - 0.004, h + 0.005], [r - 0.012, h + 0.005], [r - 0.016, h], [r - 0.013, h * 0.5], [r - 0.016, 0]]), 44);
    const band = new LatheGeometry(V([[r, -0.012], [r + 0.013, -0.012], [r + 0.015, h * 0.2], [r + 0.013, h * 0.42], [r, h * 0.42]]), 44);
    const knot = [0.4, 3.5].map((a) => new CylinderGeometry(0.007, 0.007, h * 0.62, 6).translate(0, h * 0.24, 0).rotateZ(0.5).translate(r + 0.018, 0, 0).rotateY(a));
    const N = 23, net = [];
    for (let d = 0; d < 2; d++) for (let i = 0; i < N; i++) {
      const x = ((i + 0.5) / N * 2 - 1) * (r - 0.012), L = 2 * Math.sqrt(Math.max(0, (r - 0.01) ** 2 - x * x)); if (L < 0.06) continue;
      const b = new BoxGeometry(0.0075, 0.005, L, 1, 1, 6), P = b.attributes.position; for (let k = 0; k < P.count; k++) { const z = P.getZ(k); P.setY(k, P.getY(k) + 0.0035 * Math.cos(Math.PI * (z / (2 * r / N) + i + d))); }
      b.translate(x, 0.004, 0); if (d) b.rotateY(Math.PI / 2); net.push(b);
    }
    const nt = mg(net); nt.computeVertexNormals();
    return { wood: mg([rim, band, ...knot]), net: nt };
  }
  function tm_sieveStoneG(r, h) {
    const sh = new Shape(); sh.absarc(0, 0, r - 0.03, 0, Math.PI * 2, false);
    for (let i = -7; i <= 7; i++) for (let j = -7; j <= 7; j++) { const x = (i + (j & 1) * 0.5) * 0.058, y = j * 0.05; if (Math.hypot(x, y) > r - 0.07) continue; const p = new Path(); p.absarc(x, y, 0.0135, 0, Math.PI * 2, true); sh.holes.push(p); }
    const pl = new ExtrudeGeometry(sh, { depth: 0.035, bevelEnabled: false, curveSegments: 6 }).rotateX(-Math.PI / 2);
    const rim = new LatheGeometry([[r - 0.05, 0], [r - 0.012, 0.004], [r, 0.03], [r, h - 0.02], [r - 0.012, h], [r - 0.032, h - 0.004], [r - 0.036, h * 0.5], [r - 0.045, 0.034]].map((q) => new Vector2(q[0], q[1])), 40);
    return mergeGeometries([pl, rim.toNonIndexed()]);   // (הנורמלים של שניהם כמות שהם: השפה חלקה, ואינה מצולעת)
  }
  // LONG_HAIR_702 (29.12.2026): שיער ארוך ופזור של ממש - מעטה אחד שיורד מתחת לכיפה, חלק ממנו מאחורי הכתפיים וחלק לפניהן, בקווצות שמתחדדות אל הקצה, וסיבים עליו (עד כאן שתים עשרה צינורות
  // עבים לכל צד, שנראו כחבלים). HY - מרכז הראש (פניו אל ‎+z), במידות הערכה; האורך והצורה - בחירת מודל
  function tm_hairTex() {
    if (tm_hairTex.T) return tm_hairTex.T; const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"), rn = tm_rnd(77); x.fillStyle = "#b9b9b9"; x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1100; i++) { const X = rn() * 256, v = rn() < 0.5 ? 40 + rn() * 70 : 190 + rn() * 65, w = 6 * (rn() - 0.5); x.strokeStyle = `rgba(${v | 0},${v | 0},${v | 0},${(0.16 + rn() * 0.3).toFixed(2)})`; x.lineWidth = 0.6 + rn() * 1.1; for (const o of [-256, 0, 256]) { x.beginPath(); x.moveTo(X + o, 0); x.bezierCurveTo(X + o + w, 80, X + o - w, 176, X + o, 256); x.stroke(); } }
    const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return (tm_hairTex.T = t);
  }
  function tm_longHairG(HY, seed) {
    const rn = tm_rnd(seed || 5), HR = [0.128, 0.16, 0.14], P = [], U = [], I = [], cl = (v) => Math.max(0, Math.min(1, v)), sm = (v) => { v = cl(v); return v * v * (3 - 2 * v); }, mix = (a, b, k) => a + (b - a) * k;
    const at = (a, u, l, fr, up) => {   // a - הזווית מן העורף; u - לאורך הקווצה, 0 תחת הכיפה, 1 הקצה; l - מספר של הקווצה; up - כמה היא מוגבהת מעל שכנותיה
      const t = cl((u - 0.36) / 0.64), sd = a < 0 ? -1 : 1, dx = Math.sin(a), dz = -Math.cos(a), th = 0.9 + 1.0 * cl(u / 0.36), q = 1.05 + 0.1 * cl(u / 0.36) + up * 6, x0 = HR[0] * q * Math.sin(th) * dx, y0 = HY + HR[1] * q * Math.cos(th), z0 = HR[2] * q * Math.sin(th) * dz;
      if (!t) return [x0, y0, z0];
      const len = fr ? 0.25 + 0.07 * l : 0.42 - 0.05 * Math.abs(a) + 0.09 * l, y = mix(y0, HY - 0.31 - len, t), s = sm((y0 - y) / (y0 - (HY - 0.29))), w = (0.012 * Math.sin(7 * t + l * 6.3) + 0.007 * Math.sin(15 * t + l * 21)) * t, lo = cl((HY - 0.31 - y) / 0.4);
      const x1 = fr ? sd * (0.118 + 0.085 * cl((2.2 - Math.abs(a)) / 0.8)) : dx * (0.172 + 0.02 * lo), z1 = fr ? 0.146 + 0.008 * lo : -0.172 - 0.028 * Math.cos(a) - 0.022 * lo;
      return [mix(x0, x1, s) + w, y, mix(z0, z1, s) + (fr ? 1 : -1) * (up + 0.004 * Math.sin(t * 9 + l * 9) * t)];
    };
    // הנורמל - של המעטה כולו, ורק מעט של הקווצה: כך האור נופל על השיער ברצף, והקווצות נראות בסיבים ולא בקפלים
    const NR = [], sub = (p, q) => [p[0] - q[0], p[1] - q[1], p[2] - q[2]], crs = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], nrm = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }, dt = (p, q) => p[0] * q[0] + p[1] * q[1] + p[2] * q[2];
    const prox = (a, u, fr) => { const e = 0.03, u1 = Math.min(1, u + e), u0 = u1 - 2 * e, q = sm((u - 0.3) / 0.3), sd = a < 0 ? -1 : 1, n = nrm(crs(sub(at(a + e, u, 0.5, fr, 0), at(a - e, u, 0.5, fr, 0)), sub(at(a, u1, 0.5, fr, 0), at(a, u0, 0.5, fr, 0)))), out = [mix(Math.sin(a), sd * 0.35, q), 0.1, mix(-Math.cos(a), fr ? 1 : -1, q)]; return dt(n, out) < 0 ? [-n[0], -n[1], -n[2]] : n; };
    // כל קווצה - רצועה קמורה, רחבה מעט מן המרווח שלה, שוליה תחת שכנותיה, ומתחדדת אל הקצה; שתי שכבות זו על זו
    const lock = (a0, hw, fr, lay) => {
      const l = rn(), M = 24, N = 4, b = P.length / 3, u0 = rn(), pt = (i, j) => { const u = j / M, t = cl((u - 0.5) / 0.5), k = hw * (1 - 0.86 * t * t * t) * (1 + 0.08 * Math.sin(u * 7 + l * 6)), s = i / N * 2 - 1; return [at(a0 + s * k, u, l, fr, lay + (0.0095 * (1 - s * s) - 0.006 * s * s * s * s) * (1 - 0.5 * t)), a0 + s * k, u, s]; };
      const c0 = pt(1, 12)[0], fl = dt(crs(sub(pt(1, 13)[0], c0), sub(pt(2, 12)[0], c0)), prox(a0, 0.5, fr)) < 0;
      for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) { const [p, a, u, s] = pt(i, j), n = prox(a, u, fr), sl = 0.22 * s, tg = nrm(sub(at(a + 0.02, u, l, fr, lay), at(a - 0.02, u, l, fr, lay))), n2 = nrm([n[0] + tg[0] * sl, n[1] + tg[1] * sl, n[2] + tg[2] * sl]); P.push(...p); NR.push(...n2); U.push(u0 + s * hw * 0.55, u * 0.8); if (i < N && j < M) { const c = b + j * (N + 1) + i, d = c + N + 1; if (fl) I.push(c, c + 1, d, c + 1, d + 1, d); else I.push(c, d, c + 1, c + 1, d, d + 1); } }
    };
    for (let k = 0; k < 17; k++) { const a = -1.36 + 2.72 * k / 16; lock(a, 0.125, false, 0); } for (let k = 0; k < 16; k++) lock(-1.28 + 2.56 * (k + 0.5) / 16 + 0.04 * (rn() - 0.5), 0.105, false, 0.009);
    for (const s of [-1, 1]) { for (let k = 0; k < 5; k++) lock(s * (1.5 + 0.165 * k), 0.125, true, 0); for (let k = 0; k < 4; k++) lock(s * (1.6 + 0.165 * k), 0.1, true, 0.009); }
    // שערות בודדות בשוליים: סרטים דקים
    for (let i = 0; i < 60; i++) { const a = (rn() * 2 - 1) * 2.12, fr = Math.abs(a) > 1.43, l = rn(), w = 0.0016 + 0.0012 * rn(), of = 0.012 + 0.012 * rn(), ph = rn() * 6, b = P.length / 3; for (let j = 0; j <= 10; j++) { const u = 0.36 + 0.7 * j / 10, n = prox(a, Math.min(1, u), fr), p = at(a, Math.min(1, u), l, fr, 0.012), o = of * (0.3 + j / 10), c = Math.cos(a), sn = Math.sin(a), y = p[1] - Math.max(0, u - 1) * 0.5, X = p[0] + sn * o + 0.007 * Math.sin(j * 0.8 + ph), Z = p[2] - c * o * (fr ? -1 : 1); P.push(X - c * w, y, Z - sn * w, X + c * w, y, Z + sn * w); NR.push(...n, ...n); U.push(i * 0.13, u, i * 0.13 + 0.01, u); if (j < 10) { const e = b + 2 * j; I.push(e, e + 2, e + 1, e + 1, e + 2, e + 3); } } }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("normal", new Float32BufferAttribute(NR, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.setIndex(I); return g;
  }
  // LUMP_702: גרגיר לבונה - גוש קטן לא אחיד, בפאות (עד כאן כדור);  tm_dustG(n, R, s) - n פירורי אפר מפוזרים בכדור של R
  function tm_lumpG(r, seed) {
    const g = new IcosahedronGeometry(r, 0), P = g.attributes.position, rn = tm_rnd(seed || 3), M = new Map(), sx = 0.8 + 0.4 * rn(), sy = 0.7 + 0.35 * rn();
    for (let i = 0; i < P.count; i++) { const k = [P.getX(i), P.getY(i), P.getZ(i)].map((v) => Math.round(v * 1e5)).join(); if (!M.has(k)) M.set(k, 0.78 + 0.4 * rn()); const f = M.get(k); P.setXYZ(i, P.getX(i) * f * sx, P.getY(i) * f * sy, P.getZ(i) * f); }
    g.computeVertexNormals(); return g;
  }
  function tm_dustG(n, R, seed) {
    const rn = tm_rnd(seed || 7), L = [];
    for (let i = 0; i < n; i++) { const r = 0.004 + 0.008 * rn() * rn(), g = new TetrahedronGeometry(r, 0); g.rotateX(rn() * 6).rotateY(rn() * 6); const a = rn() * 6.28, z = rn() * 2 - 1, q = Math.sqrt(1 - z * z) * R * Math.sqrt(rn()); g.translate(Math.cos(a) * q, z * R, Math.sin(a) * q); L.push(g); }
    return mergeGeometries(L);
  }
  // tm_fillG(r1, r0, s) - סולת או בלילה שבתוך כלי: ערמה נמוכה שגובהה 1 סביב 0 (נמתחת בגובהה, כגליל שהייתה): גבוהה באמצע, גבשושית, ובה גושים קטנים
  function tm_fillG(r1, r0, seed) {
    const rn = tm_rnd(seed || 4), N = 40, K = 11, P = [], I = [], W = [];
    for (let i = 0; i < 7; i++) W.push([(rn() - 0.5) * 9, (rn() - 0.5) * 9, rn() * 6.28, 0.5 + 0.5 * rn()]);   // גלים של ממש במישור: בלי קמט במרכז
    const wav = (x, z) => { let v = 0; for (const [a, b, c, w] of W) v += w * Math.sin(a * x + b * z + c); return v / 4; };
    for (let i = 0; i <= K; i++) for (let j = 0; j < N; j++) { const q = i / K, a = (j + (i & 1) * 0.5) / N * Math.PI * 2, x = Math.cos(a) * q, z = Math.sin(a) * q, e = 1 - Math.pow(q, 6); P.push(x * r1, 0.5 + 0.5 * (1 - q * q) + e * (0.34 * wav(x, z) + (i ? 0.1 * (rn() - 0.5) * Math.min(1, Math.max(0, q - 0.16) * 2.2) : 0)), z * r1); }
    for (let j = 0; j < N; j++) { const a = (j + (K & 1) * 0.5) / N * Math.PI * 2; P.push(Math.cos(a) * r0, -0.5, Math.sin(a) * r0); }
    for (let i = 0; i <= K; i++) for (let j = 0; j < N; j++) { const a = i * N + j, b = i * N + (j + 1) % N, c = a + N, d = b + N; if (i & 1) I.push(a, b, d, a, d, c); else I.push(a, b, c, b, d, c); }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
    { const M = g.attributes.normal; let x = 0, y = 0, z = 0; for (let j = 0; j < N; j++) { x += M.getX(j); y += M.getY(j); z += M.getZ(j); } const d = Math.hypot(x, y, z) || 1; for (let j = 0; j < N; j++) M.setXYZ(j, x / d, y / d, z / d); }   // (קודקודי האמצע - נורמל אחד: בלי כוכב של קמטים במרכז)
    const L = [g.toNonIndexed()]; L[0].deleteAttribute("uv");
    for (let i = 0; i < 16; i++) { const a = rn() * 6.28, q = 0.9 * Math.sqrt(rn()), x = Math.cos(a) * q, z = Math.sin(a) * q, k = tm_lumpG(r1 * (0.018 + 0.03 * rn()), i + 11); k.deleteAttribute("uv"); k.scale(1, 6, 1).translate(x * r1, 0.5 + 0.5 * (1 - q * q) + 0.34 * wav(x, z), z * r1); L.push(k); }
    return mergeGeometries(L);
  }
  // tm_moundG(r, seed, n, half) - ערמה קטנה (קטורת, תבלין, מלח, קמח) במקום כדור חלק, באותן מידות: פנים גבשושיים, ו־n פירורים בחציה העליון. half - חצי כדור (בסיסו ב־y 0)
  function tm_moundG(r, seed, n, half) {
    const rn = tm_rnd(seed || 6), g = half ? new SphereGeometry(r, 30, 12, 0, Math.PI * 2, 0, Math.PI / 2) : new SphereGeometry(r, 30, 18), P = g.attributes.position, W = [];
    for (let i = 0; i < 9; i++) W.push([(rn() - 0.5) * 13, (rn() - 0.5) * 13, (rn() - 0.5) * 13, rn() * 6.28]);
    const f = (x, y, z) => { let v = 0; for (const [a, b, c, d] of W) v += Math.sin((a * x + b * y + c * z) / r + d); return 1 + 0.028 * v; };
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), k = half && y < r * 0.02 ? 1 : f(x, y, z); P.setXYZ(i, x * k, y * k, z * k); }
    g.computeVertexNormals(); { const N = g.attributes.normal, S = 31, Q = half ? 13 : 19; for (let j = 0; j < Q; j++) { const a = j * S, b = a + 30, nx = N.getX(a) + N.getX(b), ny = N.getY(a) + N.getY(b), nz = N.getZ(a) + N.getZ(b), l = Math.hypot(nx, ny, nz) || 1; for (const q of [a, b]) N.setXYZ(q, nx / l, ny / l, nz / l); } }   // (בלי תפר)
    const L = [g.toNonIndexed()];
    for (let i = 0; i < (n == null ? 20 : n); i++) { const a = rn() * 6.28, u = 0.12 + 0.88 * rn(), q = Math.sqrt(1 - u * u) * r, x = Math.cos(a) * q, y = u * r, z = Math.sin(a) * q, k = f(x, y, z) * 0.99; L.push(tm_lumpG(r * (0.045 + 0.075 * rn()), i * 3 + 5).translate(x * k, y * k, z * k)); }
    return mergeGeometries(L);
  }
  // tm_pourG(r0, r1, s) - סולת שנשפכת: זרם דק ולא אחיד שמתרחב כלפי מטה, וגרגירים סביבו; אורכו 1 (מ־0 עד 1-), ונמתח
  function tm_pourG(r0, r1, seed) {
    const rn = tm_rnd(seed || 5), N = 9, M = 14, P = [], I = [];
    for (let i = 0; i <= M; i++) { const u = i / M, r = r0 + (r1 - r0) * u, x0 = 0.4 * r0 * Math.sin(u * 5 + 1), z0 = 0.4 * r0 * Math.cos(u * 4.3); for (let j = 0; j < N; j++) { const a = j / N * Math.PI * 2, q = r * (0.4 + 0.42 * rn()); P.push(x0 + Math.cos(a) * q, -u, z0 + Math.sin(a) * q); } }
    for (let i = 0; i < M; i++) for (let j = 0; j < N; j++) { const a = i * N + j, b = i * N + (j + 1) % N; I.push(a, b, a + N, b, b + N, a + N); }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
    const L = [g.toNonIndexed()];
    for (let i = 0; i < 60; i++) { const u = rn(), r = (r0 + (r1 - r0) * u) * (0.6 + 0.9 * rn()), a = rn() * 6.28, k = new TetrahedronGeometry(0.0025 + 0.004 * rn(), 0); k.deleteAttribute("uv"); k.rotateX(rn() * 6).scale(1, 5, 1).translate(Math.cos(a) * r, -u, Math.sin(a) * r); L.push(k); }
    return mergeGeometries(L);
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
