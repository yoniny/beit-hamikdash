  // ===== TIMBER_702 (shared/frag/timber-kit.js) - כבשי האלמוגים שלפני השערים, ודלתות השערים. יוני, 28.12.2026, 11:13: ״לא לשכוח גם את הר הבית, העזרה, ובית המקדש״.
  // עד כאן הכבש היה טריז אדום חלק, והדלת - לוח חלק במסגרת. החומר, המידות, השיפוע והמעקה - כמו שהיו; הקרשים, השלד, הטסים, המסמרים והטבעות - בחירת מודל
  // MERGE_SAFE_702: מיזוג של גופים שלחלקם יש מפתח (index) ולחלקם אין - למי שאין ניתן מפתח פשוט. בלי זה המיזוג נכשל, וכל מה שאחריו במודול אינו נבנה (כך נעלמה עיר דוד בבנייה אחת)
  const tm_mgS = (L) => { if (L.some((g) => g.index) && !L.every((g) => g.index)) for (const g of L) if (!g.index) { const n = g.attributes.position.count, a = new Array(n); for (let i = 0; i < n; i++) a[i] = i; g.setIndex(a); } return mergeGeometries(L, false); };
  const tm_mgI = (L) => { const q = tm_mgS(L); for (const g of L) g.dispose(); return q; };
  // כבש של עץ, במערכת הכבש (x - במורד, y 0 - ראשו): מהלך של קרשים לרוחב, ובצדדים שלד - קורה לאורך השיפוע, קורת סף, עמודים ואלכסונים
  function tm_rampDress(g, { run, rise, width, mat, name }) {
    const L = Math.hypot(run, rise), ang = Math.atan2(rise, run), c = Math.cos(ang), s = Math.sin(ang), D = [], S = [], along = (geo, u, off, z) => geo.rotateZ(-ang).translate(u * c + off * s, -u * s + off * c, z), n = Math.max(3, Math.round(L / 0.66)), pw = L / n;
    for (let i = 0; i < n; i++) D.push(along(tm_plank(pw - 0.028, 0.09, width + 0.18 + 0.06 * hash(i * 3.1)), (i + 0.5) * pw, -0.032 + 0.008 * hash(i * 5.7), 0));   // הפנים - מעט מעל הטריז (פחות משליש אצבע)
    for (const q of [-1, 1]) {
      const z = q * (width / 2 + 0.03), H = (x) => rise * (1 - x / run) - 0.2; S.push(along(tm_plank(L, 0.4, 0.2), L / 2, -0.29, z)); if (rise > 1.2) S.push(tm_plank(run * 0.985, 0.3, 0.2).translate(run / 2, -rise + 0.1, z));
      const m = Math.max(1, Math.round(run / 4.2)), X = []; for (let i = 0; i < m; i++) { const x = 0.16 + i * run / m, h = H(x) - 0.3; if (h < 0.5) break; X.push([x, h]); S.push(tm_plank(0.3, h, 0.18).translate(x, -rise + h / 2, z)); }
      for (let i = 0; i < X.length; i++) { const a = X[i], b = X[i + 1] || [run * (1 - 0.55 / Math.max(0.6, rise)), 0.45], x0 = a[0] + 0.1, x1 = b[0] - 0.1, y0 = a[1] - 0.25, y1 = 0.3; if (x1 - x0 < 0.8 || y0 < 0.9) continue; const len = Math.hypot(x1 - x0, y1 - y0); S.push(tm_plank(len, 0.2, 0.13).rotateZ(Math.atan2(y1 - y0, x1 - x0)).translate((x0 + x1) / 2, -rise + (y0 + y1) / 2, z)); }
    }
    for (const [A, nm] of [[D, "Deck"], [S, "Frame"]]) { const m = new Mesh(tm_mgI(A), mat); m.castShadow = nm === "Frame"; m.receiveShadow = true; m.name = name + nm; m.userData.walkNot = m.userData.noPick = true; g.add(m); }
  }
  // משטח של עץ (ראש התיבה y): פני קרשים, ובכל צד גלוי שלד - עמודים, קורת ראש, קורת סף וקורת אמצע, ולוחות עומדים ביניהם. sides: { N|S|E|W: גובה התחתית הגלויה }
  function tm_deckDress(g, { x0, x1, z0, z1, y, mat, along, sides, name, noDeck }) {
    const D = [], S = [], W = x1 - x0, Z = z1 - z0, az = along !== "x", L = az ? Z : W, C = az ? W : Z, n = Math.max(2, Math.round(C / 0.7)), pw = C / n;
    if (!noDeck) for (let i = 0; i < n; i++) { const u = (az ? x0 : z0) + (i + 0.5) * pw, y1 = y - 0.034 + 0.008 * hash(i * 4.3 + x0); D.push(az ? tm_plank(pw - 0.028, 0.09, L + 0.1).translate(u, y1, (z0 + z1) / 2) : tm_plank(L + 0.1, 0.09, pw - 0.028).translate((x0 + x1) / 2, y1, u)); }
    for (const k of Object.keys(sides || {})) {
      const yb = sides[k], H = y - yb; if (H < 0.9) continue; const ew = k === "E" || k === "W", len = ew ? Z : W, out = k === "E" || k === "S" ? 1 : -1, face = ew ? (out > 0 ? x1 : x0) : out > 0 ? z1 : z0, put = (u, yc, w, h, d, off) => S.push(ew ? tm_plank(d, h, w).translate(face + out * off, yc, z0 + u) : tm_plank(w, h, d).translate(x0 + u, yc, face + out * off));
      put(len / 2, y - 0.3, len + 0.12, 0.42, 0.2, 0.08); put(len / 2, yb + 0.16, len + 0.12, 0.32, 0.2, 0.08); if (H > 5) put(len / 2, yb + H / 2, len, 0.3, 0.17, 0.08);
      const m = Math.max(1, Math.round(len / 3.8)); for (let i = 0; i <= m; i++) put(0.17 + (len - 0.34) * i / m, yb + H / 2, 0.34, H - 0.1, 0.24, 0.09); const q = Math.max(2, Math.round(len / 0.62)); for (let i = 0; i < q; i++) put((i + 0.5) * len / q, yb + H / 2, len / q - 0.03, H - 0.4, 0.06, 0.02 + 0.012 * hash(i * 2.9 + yb));
    }
    for (const [A, nm] of [[D, "Deck"], [S, "Frame"]]) { if (!A.length) continue; const m = new Mesh(tm_mgI(A), mat); m.castShadow = nm === "Frame"; m.receiveShadow = true; m.name = (name || "deck") + nm; m.userData.walkNot = m.userData.noPick = true; g.add(m); }
  }
  // מדרגות של עץ, במערכת המדרגות (x - במעלה, y 0 - התחתית): קרש דריכה ששפתו בולטת, לוח עומד, וקורת צד לאורך השיפוע
  function tm_stairDress(g, { steps, tread, rise, width, mat }) {
    const P = [], run = steps * tread, L = Math.hypot(run, steps * rise), a = Math.atan2(rise, tread);
    for (let i = 0; i < steps; i++) { P.push(tm_plank(tread + 0.08, 0.09, width + 0.08).translate(i * tread + tread / 2 - 0.04, (i + 1) * rise - 0.034, 0)); if (rise > 0.24) P.push(tm_plank(0.04, rise - 0.12, width - 0.02).translate(i * tread - 0.015, (i + 0.5) * rise - 0.04, 0)); }
    for (const q of [-1, 1]) P.push(tm_plank(L, 0.42, 0.16).rotateZ(a).translate(run / 2 + 0.1, steps * rise / 2 - 0.16, q * (width / 2 + 0.03)));
    const m = new Mesh(tm_mgI(P), mat); m.castShadow = m.receiveShadow = true; m.name = "stairPlanks"; m.userData.walkNot = m.userData.noPick = true; g.add(m);
  }
  // המעקה: עמוד בכל שתי אמות ולו ראש, מאחז יד מעוגל, ושלב באמצע. המקום והגובה - כמו שהיו
  function tm_rampRail({ run, rise, width, railH }) {
    const P = [], ang = Math.atan2(rise, run), len = Math.hypot(run, rise);
    for (const s of [-1, 1]) {
      const z = s * (width / 2 - 0.2), n = Math.max(1, Math.round((run - 0.4) / 2)); for (let i = 0; i <= n; i++) { const d = 0.2 + (run - 0.4) * i / n, y = -rise * d / run; P.push(tm_plank(0.2, railH + 0.02, 0.2).translate(d, y + railH / 2, z), tm_plank(0.27, 0.07, 0.27).translate(d, y + railH + 0.13, z), tm_plank(0.17, 0.08, 0.17).translate(d, y + railH + 0.2, z)); }
      const hr = new CylinderGeometry(0.115, 0.115, len + 0.2, 12).rotateZ(Math.PI / 2); uvWorld(hr, 0.72, len); P.push(hr.scale(1, 0.85, 1).rotateZ(-ang).translate(run / 2, -rise / 2 + railH, z), tm_plank(len, 0.13, 0.09).rotateZ(-ang).translate(run / 2, -rise / 2 + railH * 0.52, z));
    }
    return tm_mgI(P);
  }
  // כנף של שער, במערכת שלה: x - מן הציר (0) אל שפתה (w), y - מן הסף, z - עובייה סביב 0. kind: "metal" - מצופה טסים (door-kit.js), "wood" - עץ. ← { body: באותו חומר של הכנף, trim: מסמרים, טבעת וצירים (לעץ) }
  function tm_doorDress(w, h, d, kind) {
    if (kind === "metal") return tm_metalDoor(w, h, d);   // DOOR_702 (door-kit.js)
    const B = [], T = [], M = T, st = Math.min(0.85, w * 0.17), rl = Math.min(0.8, h * 0.045), rz = 0.16, F = [0, 0.27, 0.73, 1].map((f) => Math.min(h - rl, Math.max(0, f * h - rl / 2))), bx = (A, a, b, c, x, y, z) => A.push((kind === "wood" && A === B ? tm_plank(a, b, c) : uvWorldBox(new BoxGeometry(a, b, c), a, b, c)).translate(x, y, z)), nail = (x, y, z, sd, r) => M.push(new ConeGeometry(r || 0.075, (r || 0.075) * 0.42, 7, 1).rotateX(sd * Math.PI / 2).translate(x, y, z));
    for (const sd of [-1, 1]) {
      const zp = sd * d / 2, zf = sd * (d / 2 + rz);
      for (let k = 0; k < F.length - 1; k++) {
        const y0 = F[k] + rl + 0.12, y1 = F[k + 1] - 0.12, x0 = st + 0.12, x1 = w - st - 0.12, W = x1 - x0, H = y1 - y0; if (W < 0.4 || H < 0.6) continue; const e = 0.13, rf = 0.09;
        for (const [a, b, x, y] of [[W, e, (x0 + x1) / 2, y0 + e / 2], [W, e, (x0 + x1) / 2, y1 - e / 2], [e, H - 2 * e, x0 + e / 2, (y0 + y1) / 2], [e, H - 2 * e, x1 - e / 2, (y0 + y1) / 2]]) bx(B, a, b, rf, x, y, zp + sd * (rf / 2 - 0.005));   // כרכוב סביב השקע
        const u0 = x0 + e + 0.07, u1 = x1 - e - 0.07, v0 = y0 + e + 0.07, v1 = y1 - e - 0.07; { const nb = Math.max(2, Math.round((u1 - u0) / 0.72)), bw = (u1 - u0) / nb; for (let i = 0; i < nb; i++) bx(B, bw - 0.03, v1 - v0, 0.06, u0 + (i + 0.5) * bw, (v0 + v1) / 2, zp + sd * (0.022 + 0.008 * (i % 2))); }   // לוחות עומדים
      }
      const nr0 = 0.075, ns = 1.15; for (const x of [st * 0.5, w - st * 0.5]) { const n = Math.round(h / ns); for (let i = 0; i <= n; i++) nail(x, 0.35 + i * (h - 0.7) / n, zf + sd * nr0 * 0.21, sd, nr0); } for (const y of F) { const n = Math.max(2, Math.round((w - 2 * st) / (ns * 0.83))); for (let i = 1; i < n; i++) nail(st + i * (w - 2 * st) / n, y + rl / 2, zf + sd * nr0 * 0.21, sd, nr0); }
      const hy = h > 12 ? 3.1 : Math.min(2.7, h * 0.5), hx = w - st * 0.5; M.push(new CylinderGeometry(0.27, 0.3, 0.05, 18).rotateX(Math.PI / 2).translate(hx, hy, zf + sd * 0.03), new TorusGeometry(0.24, 0.036, 7, 24).rotateX(-sd * 0.12).translate(hx, hy - 0.2, zf + sd * 0.105), new SphereGeometry(0.08, 9, 6).translate(hx, hy + 0.03, zf + sd * 0.075));   // הטבעת
      if (kind === "wood") for (const y of F) { const l = (w - st) * 0.72; bx(T, l, 0.24, 0.045, l / 2, y + rl / 2, zf + sd * 0.012); T.push(new CylinderGeometry(0.2, 0.2, 0.045, 14).rotateX(Math.PI / 2).translate(l, y + rl / 2, zf + sd * 0.012)); }   // צירים ארוכים
    }
    const fix = (A) => (A.length ? tm_mgI(A) : null); return { body: fix(B), trim: fix(T) };
  }
  // PLANK_DOOR_702 (29.12.2026): דלת של לשכה או של בית - קרשים עומדים, שלושה בדים לרוחב בכל צד, מסמרים, צירי ברזל ארוכים וטבעת (עד כאן לוח חלק). מידות הכנף - כמו שהיו בכל מקום; הפרטים - בחירת מודל.
  // tm_plankDoor(w, h, t): x - מן הציר (0) אל השפה (w), y - מן הסף, z - עובייה סביב 0 ← { body: עץ, trim: מתכת }
  function tm_plankDoor(w, h, t) {
    const B = [tm_plank(w - 0.03, h - 0.03, t * 0.3).translate(w / 2, h / 2, 0)], T = [], nb = Math.max(3, Math.round(w / 0.4)), bw = w / nb, zb = t * 0.31, th = Math.max(0.035, t * 0.28), bh = Math.min(0.42, 0.075 * h), Y = (h > 7 ? [0.1, 0.37, 0.64, 0.9] : [0.13, 0.5, 0.87]).map((f) => f * h);
    for (let i = 0; i < nb; i++) B.push(tm_plank(bw - 0.02, h - 0.012 * (i % 2), 2 * zb + 0.012 * (i % 2)).translate((i + 0.5) * bw, h / 2, 0));
    for (const sd of [-1, 1]) {
      const zf = sd * (zb + th), rz = (g) => g.rotateX(sd * Math.PI / 2);
      for (const y of Y) { B.push(tm_plank(w - 0.1, bh, th + 0.02).translate(w / 2, y, sd * (zb + th / 2 - 0.01))); for (let i = 0; i < nb; i++) for (const q of nb > 5 ? [0] : [-0.24, 0.24]) T.push(rz(new ConeGeometry(0.032, 0.02, 7)).translate((i + 0.5) * bw + q * bw, y + bh * 0.26 * (q < 0 ? 1 : -1), zf + sd * 0.008)); }
      for (const y of [Y[0], Y[Y.length - 1]]) { const L = w * 0.72, hs = bh * 0.42; T.push(new BoxGeometry(L, hs, 0.02).translate(L / 2, y, zf + sd * 0.008), rz(new CylinderGeometry(hs * 0.86, hs * 0.86, 0.02, 14)).translate(L, y, zf + sd * 0.008)); }
      const hx = w - Math.min(0.28, w * 0.16), hy = Math.min(2.35, h * 0.52); T.push(rz(new CylinderGeometry(0.075, 0.085, 0.03, 16)).translate(hx, hy, sd * (zb + 0.015)), new SphereGeometry(0.03, 9, 6).translate(hx, hy, sd * (zb + 0.045)), new TorusGeometry(0.095, 0.0145, 8, 24).rotateX(-sd * 0.16).translate(hx, hy - 0.085, sd * (zb + 0.052)));
    }
    for (const y of [Y[0], Y[Y.length - 1]]) T.push(new CylinderGeometry(0.045, 0.045, bh * 0.9, 12).translate(0, y, 0));
    return { body: tm_mgI(B), trim: tm_mgI(T) };
  }
  // כנף קיימת (Mesh של תיבה שמרכזה ב־0) נעשית דלת של קרשים באותן מידות. sd - באיזה קצה הציר: 1 - הקצה הנמוך (x או z), ‎-1 - הגבוה
  function tm_leafPlanks(m, sd, metal) {
    const P = m.geometry.parameters, Z = P.depth > P.width, W = Z ? P.depth : P.width, D = tm_plankDoor(W, P.height, Z ? P.width : P.depth), c = m.geometry.boundingBox || (m.geometry.computeBoundingBox(), m.geometry.boundingBox), o = [(c.min.x + c.max.x) / 2, (c.min.y + c.max.y) / 2, (c.min.z + c.max.z) / 2];
    for (const q of [D.body, D.trim]) { q.translate(-W / 2, -P.height / 2, 0); if (sd < 0) q.rotateY(Math.PI); if (Z) q.rotateY(-Math.PI / 2); q.translate(o[0], o[1], o[2]); }
    m.geometry = D.body; const r = new Mesh(D.trim, metal || tm_chestMetal()); r.castShadow = false; r.receiveShadow = true; r.userData.noPick = true; m.add(r); return m;
  }
  // ===== TIMBER_702 END
