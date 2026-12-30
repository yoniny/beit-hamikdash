  // HOUSES: sheni
  // ===== CHAMBER_800 (יוני, 30.12.2026, 01:03: ״חלילין לשכת השיר לא אמתיים״; 28–29.12: ״אין עוד לא! - טפל״): חפצי הלשכות שעוד היו גליל או דיסקית: חלילי קנה, מצלתיים, דליים, גיגית,
  // מכתשת ועלי, כדי אגירה וכן של נר. המקום והגודל - כמו שהיו; הצורה והגוון - בחירת מודל
  // ״ולא היה מכה באבוב של נחשת אלא באבוב של קנה״ (ערכין ב, ג): קנה טבעי: שלושה פרקים, שישה נקבים, פייה דקה הקשורה בחוט, וקצה פתוח. לאורך z, מן הפייה (0) אל הקצה (L); הנקבים למעלה (+y)
  function tm_reedFluteG(L, sd) {
    const P = [], N = [], C = [], I = [], M = 18, s = sd * 2.71, R0 = 0.024 + 0.003 * Math.sin(s), kn = [0.3 + 0.03 * Math.sin(s * 3), 0.57 + 0.03 * Math.cos(s * 2), 0.83 + 0.02 * Math.sin(s * 5)], T = [0.93 + 0.1 * Math.sin(s * 1.3), 0.93 + 0.08 * Math.cos(s * 1.9), 0.92];
    const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), STR = [0.78, 0.62, 0.33], PALE = [0.9, 0.79, 0.52], KN = [0.42, 0.29, 0.13], CORD = [0.4, 0.13, 0.08], HOLE = [0.05, 0.035, 0.02];
    const ring = (z, r, c, w) => { const i0 = P.length / 3; for (let k = 0; k <= M; k++) { const a = k / M * Math.PI * 2, st = 1 + 0.09 * Math.sin(a * 7 + s) * (w || 0) + 0.05 * Math.sin(a * 13 + z * 9); P.push(Math.sin(a) * r, Math.cos(a) * r, z); N.push(Math.sin(a), Math.cos(a), 0); C.push(c[0] * T[0] * st, c[1] * T[1] * st, c[2] * T[2] * st); } return i0; };
    const join = (a, b) => { for (let k = 0; k < M; k++) I.push(a + k, b + k, a + k + 1, a + k + 1, b + k, b + k + 1); };
    const rad = (t) => { let r = R0 * (1 - 0.1 * t); for (const q of kn) { const d = Math.abs(t - q) * L; if (d < 0.02) r *= 1 + 0.13 * (1 - d / 0.02); else if (d < 0.034) r *= 0.965; } return r; };
    const col = (t) => { let c = mix(STR, PALE, 0.5 + 0.5 * Math.sin(t * 21 + s)); for (const q of kn) { const d = Math.abs(t - q) * L; if (d < 0.014) c = mix(KN, c, d / 0.02); } return c; };
    const S = [[0, 0.0065, PALE], [0.012, 0.0095, PALE], [0.046, 0.0115, PALE]].map((q) => ring(q[0], q[1], q[2], 0)); for (let i = 0; i < 2; i++) join(S[i], S[i + 1]);   // הפייה
    let pr = S[2]; for (let k = 0; k <= 10; k++) { const z = 0.046 + k * 0.004, q = ring(z, 0.0135 + 0.0075 * Math.min(1, k / 7) + (k % 2 ? 0.0022 : 0), CORD, 0); join(pr, q); pr = q; }   // החוט הכרוך
    const n = 46; for (let i = 0; i <= n; i++) { const t = i / n * 0.9 + 0.1, q = ring(t * L, rad(t), col(t), 1); join(pr, q); pr = q; }
    { const e = ring(L, rad(1) * 0.74, PALE, 0); join(pr, e); const b = ring(L - 0.05, rad(1) * 0.7, HOLE, 0); join(e, b); const i0 = P.length / 3; P.push(0, 0, L - 0.05); N.push(0, 0, 1); C.push(...HOLE); for (let k = 0; k < M; k++) I.push(b + k, i0, b + k + 1); }
    for (let i = 0; i < 6; i++) { const t = 0.42 + i * 0.074 + (i > 2 ? 0.02 : 0), z0 = t * L, r = rad(t); for (const [q, c, up] of [[0.0118, [0.95, 0.86, 0.62], 0.0008], [0.0084, HOLE, 0.0014]]) { const i0 = P.length / 3; P.push(0, r + up, z0); N.push(0, 1, 0); C.push(...c); for (let k = 0; k <= 12; k++) { const a = k / 12 * Math.PI * 2, u = Math.cos(a) * q / r; P.push(Math.sin(u) * (r + up), Math.cos(u) * (r + up), z0 + Math.sin(a) * q * 1.15); N.push(Math.sin(u), Math.cos(u), 0); C.push(...c); if (k) I.push(i0, i0 + k + 1, i0 + k); } } }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("normal", new Float32BufferAttribute(N, 3)); g.setAttribute("color", new Float32BufferAttribute(C, 3)); g.setIndex(I); return g;
  }
  const tm_reedM = () => tm_reedFluteG.m || (tm_reedFluteG.m = new MeshStandardMaterial({ vertexColors: true, roughness: 0.52, side: DoubleSide }));
  // ערמת חלילים מונחת: at - [[x, y, z, ry, גלגול]...], y - פני המשטח. גוף אחד לכולם
  function tm_flutesOn(par, at, L) {
    const G = at.map(([x, y, z, ry, roll], i) => { const l = L * (0.92 + 0.16 * ((i * 0.618) % 1)); return tm_reedFluteG(l, i + 1).translate(0, 0, -l / 2).rotateZ(roll || 0).rotateY(ry).translate(x, y + 0.0265, z); });
    const m = new Mesh(mergeGeometries(G), tm_reedM()); m.castShadow = m.receiveShadow = true; m.name = "reedFlutes"; par.add(m); return m;
  }
  // מצלת: טבור מורם, שפה דקה וחריטת עיגולים, וחוט עור קשור בטבור. שוכב, הטבור למעלה
  function tm_cymbalG(R) {
    const k = R / 0.131, g = tm_vkLathe([[0, 0], [0.036, 0.004], [0.05, 0.001], [0.1, -0.003], [0.128, -0.006], [0.131, -0.003], [0.128, 0.0005], [0.112, 0.0035], [0.11, 0.0022], [0.094, 0.0052], [0.092, 0.004], [0.07, 0.0075], [0.052, 0.0115], [0.041, 0.022], [0.026, 0.034], [0.006, 0.037], [0, 0.037]], 40).scale(k, k, k);
    return g.translate(0, 0.006 * k, 0);
  }
  const tm_cymStrapG = (R) => { const k = R / 0.131; return tm_vkTube([[0, 0.036, 0], [0.012, 0.06, 0.004], [0.03, 0.066, 0.012], [0.046, 0.05, 0.02], [0.062, 0.022, 0.026], [0.09, 0.01, 0.034]], 0.0042, { seg: 14, rad: 5 }).scale(k, k, k); };
  // מצלתיים על משטח: at - [[x, y, z, ry, הטיה]...]; מי שמוטה - נשען על זה שלפניו. גוף אחד לנחושת ואחד לחוטים
  function tm_cymbalsOn(par, mat, at, R) {
    const A = [], B = [], tf = (g, [x, y, z, ry, t]) => { const q = g.index ? g.toNonIndexed() : g.clone(); for (const k of Object.keys(q.attributes)) if (!/^(position|normal|uv)$/.test(k)) q.deleteAttribute(k); if (t) q.rotateZ(t).translate(0, Math.sin(Math.abs(t)) * R * 0.94, 0); return q.rotateY(ry || 0).translate(x, y, z); };
    for (const a of at) { A.push(tf(tm_cymbalG(R), a)); B.push(tf(tm_cymStrapG(R), a)); }
    const m = new Mesh(mergeGeometries(A), mat), st = new Mesh(mergeGeometries(B), tm_cymbalsOn.st || (tm_cymbalsOn.st = new MeshStandardMaterial({ color: 0x5a3520, roughness: 0.9 }))); m.castShadow = m.receiveShadow = st.castShadow = true; m.name = "cymbals"; st.name = "cymbalStraps"; par.add(m, st); return m;
  }
  // דלי של נחושת: דופן, שפה מגולגלת, שני חישוקים, אוזניים וידית מוטלת אל הצד. ← גוף אחד
  function tm_pailG(R, r, h) {
    const L = [tm_vkLathe([[r * 0.86, 0], [r, 0.012], [r + (R - r) * 0.12, h * 0.12], [r + (R - r) * 0.12 + 0.012, h * 0.135], [r + (R - r) * 0.18, h * 0.17], [r + (R - r) * 0.62, h * 0.62], [r + (R - r) * 0.62 + 0.012, h * 0.635], [r + (R - r) * 0.68, h * 0.66], [R, h - 0.02], [R + 0.018, h - 0.008], [R + 0.014, h + 0.006], [R - 0.008, h], [R - 0.024, h - 0.03], [r - 0.02, 0.05], [r * 0.5, 0.035], [0, 0.035]], 36, { bot: true })];
    for (const s of [-1, 1]) L.push(new TorusGeometry(0.03, 0.009, 7, 16).rotateY(Math.PI / 2).translate(s * (R + 0.014), h + 0.022, 0));
    const B = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI, y = Math.sin(a) * R * 0.98; B.push([Math.cos(a) * (R + 0.014), h + 0.02 + y * 0.24, y * 0.97]); } L.push(tm_vkTube(B, 0.0115, { seg: 26, rad: 7 }));
    return mergeGeometries(L.map((g) => { const q = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(q.attributes)) if (!/^(position|normal|uv)$/.test(k)) q.deleteAttribute(k); return q; }));
  }
  // גיגית: לוחות עץ זקופים, ושני חישוקי חבל. ← { wood, rope }
  function tm_tubG(R, r, h) {
    const n = 15, W = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, w0 = 2 * r * Math.sin(Math.PI / n) * 0.985, w1 = 2 * R * Math.sin(Math.PI / n) * 0.985, g = new BoxGeometry(1, h * (1 + 0.012 * Math.sin(i * 2.6)), 0.045, 1, 1, 1), p = g.attributes.position; for (let k = 0; k < p.count; k++) { const t = p.getY(k) > 0 ? 1 : 0; p.setX(k, p.getX(k) * (t ? w1 : w0) * (p.getZ(k) > 0 ? 1.05 : 0.95)); p.setZ(k, p.getZ(k) + (t ? R : r)); } g.translate(0, h / 2, 0).computeVertexNormals(); g.rotateY(a); W.push(g); }
    W.push(new CylinderGeometry(r * 0.99, r * 0.99, 0.05, 30).translate(0, 0.07, 0));
    const H = []; for (const t of [0.2, 0.24, 0.74, 0.78]) H.push(new TorusGeometry(r + (R - r) * t + 0.028, 0.013, 6, 40).rotateX(Math.PI / 2).translate(0, h * t, 0)); const mg = (L) => mergeGeometries(L.map((g) => (g.index ? g.toNonIndexed() : g)));
    return { wood: mg(W), rope: mg(H) };
  }
  // מכתשת אבן: רגל, בטן עבה, שפה, וחלל בתוכה
  const tm_mortarG = (k) => tm_vkLathe([[0.4, 0], [0.45, 0.03], [0.45, 0.1], [0.38, 0.17], [0.42, 0.26], [0.56, 0.5], [0.66, 0.78], [0.7, 0.86], [0.69, 0.91], [0.62, 0.92], [0.57, 0.86], [0.49, 0.62], [0.36, 0.42], [0.18, 0.34], [0, 0.32]].map(([a, b]) => [a * k, b * k]), 44, { bot: true });
  // עלי: שני ראשים עבים, ומותן דק שאוחזים בו
  const tm_pestleG = (L) => tm_vkSpin([[0, 0], [0.05, 0.006], [0.086, 0.045], [0.094, 0.13], [0.082, 0.26], [0.058, 0.44], [0.048, L * 0.5], [0.05, L * 0.66], [0.064, L * 0.86], [0.07, L - 0.09], [0.058, L - 0.025], [0, L]], 22);
  // כד אגירה: שולי בסיס, בטן, כתף, צוואר ושפה, ושתי אוזניים
  function tm_storeJarG(R, h) {
    const b = tm_vkLathe([[R * 0.5, 0], [R * 0.56, 0.02], [R * 0.62, h * 0.05], [R * 0.86, h * 0.28], [R, h * 0.52], [R * 0.95, h * 0.68], [R * 0.72, h * 0.82], [R * 0.5, h * 0.88], [R * 0.47, h * 0.94], [R * 0.56, h * 0.985], [R * 0.58, h], [R * 0.5, h], [R * 0.42, h * 0.95], [R * 0.4, h * 0.86], [R * 0.2, h * 0.8], [0, h * 0.8]], 36, { bot: true }), L = [b];
    for (const s of [-1, 1]) L.push(tm_vkTube([[s * R * 0.46, h * 0.95, 0], [s * R * 0.78, h * 0.965, 0], [s * R * 1.0, h * 0.86, 0], [s * R * 0.93, h * 0.7, 0]], (u) => 0.03 * (1 + 0.25 * Math.abs(2 * u - 1)), { seg: 16, rad: 8 }));
    return mergeGeometries(L.map((g) => { const q = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(q.attributes)) if (!/^(position|normal|uv)$/.test(k)) q.deleteAttribute(k); return q; }));
  }
  // כן של נר, מעץ חרוט: רגל רחבה, עמוד עם שני כפתורים, וצלחת
  const tm_lampStandG = (H) => tm_vkLathe([[0.26, 0], [0.27, 0.03], [0.24, 0.07], [0.12, 0.13], [0.075, 0.2], [0.095, 0.25], [0.075, 0.3], [0.055, H * 0.4], [0.06, H * 0.55], [0.09, H * 0.58], [0.06, H * 0.61], [0.05, H * 0.85], [0.08, H * 0.93], [0.21, H * 0.97], [0.23, H], [0.21, H], [0.19, H * 0.985], [0, H * 0.985]], 32, { bot: true });
  // גזרי עצים להסקה: קליפה וקצוות חתוכים (char-log.js)
  const tm_chLogs = () => tm_chLogs.m || (tm_chLogs.m = tm_freshLogMat(0x000000));
  // ===== CHAMBER_800 END
