  // HOUSES: sheni
  // ===== WINDOWS96_702 (shared/frag/window-chest.js) - תשעים ושישה החלונות של בגדי הכהונה, בלשכת פנחס המלביש. יוני, 28.12.2026, 09:36: ״יש עוד אלמנטים שלא עברו ריאליזם?״. עד כאן היו
  // תמונה שטוחה אחת: דלתות מצוירות, ובארבע ״הפתוחות״ בגד מצויר. עכשיו: לוח אבן ובו תשעים ושישה חלונות של ממש - שקע, דלת של שלושה קרשים על שני צירים, טבעת, ובתוכו הבגד;
  // והדלתות נפתחות ונסגרות. ״וששה ותשעים חלון היו במקדש להניח בהן הבגדים ארבעה חלונות לכל משמר. ושם כל משמר כתוב על חלונותיו. וכלן סתומות... כל המכנסים בחלון אחד וכתוב עליו מכנסים...״
  // (רמב״ם, כלי המקדש ח, ח-ט). המידות, הדלתות, הטבעת וסדר החלונות - בחירת מודל.
  //   tm_windows96(ctx2, { names (24), kinds (4), w, h, wood, metal, linen, belt, open }) -> { G, pose(משמר, 0..1), all(כן/לא), at(משמר) }   פניו אל ‎+z; ראשיתו באמצע תחתיתו
  function tm_windows96(ctx2, o) {
    const PW = o.w, PH = o.h, G = new Group(), D = 0.3, NX = 1536, NY = 1024, X = (p) => p / NX * PW - PW / 2, Y = (p) => PH - p / NY * PH, sx = PW / NX, sy = PH / NY;
    const HW = 104 * sx, HH = 66 * sy, EDGE_X = [0, 18, 122, 134, 238, 256], EDGE_Y = [0, 82, 148, 180, 246, 256], W = [];
    for (let i = 0; i < 24; i++) for (let k = 0; k < 4; k++) { const gx = (5 - i % 6) * 256, gy = Math.floor(i / 6) * 256; W.push({ i, k, x: X(gx + 18 + (1 - k % 2) * 116 + 52), y: Y(gy + 82 + Math.floor(k / 2) * 98 + 33), s: k % 2 ? -1 : 1 }); }
    // ---- הלוח: אבן מסותתת, שם כל משמר מעל ארבעת חלונותיו, ומעל כל חלון - מה שבתוכו
    const cv = document.createElement("canvas"); cv.width = NX; cv.height = NY; const c = cv.getContext("2d"); c.fillStyle = "#cbb993"; c.fillRect(0, 0, NX, NY);
    for (let i = 0; i < 5200; i++) { const q = hash(i * 1.7), l = hash(i * 2.9); c.fillStyle = l > 0.5 ? "rgba(255,246,222,0.16)" : "rgba(92,72,42,0.13)"; c.fillRect(q * NX, hash(i * 3.3) * NY, 1 + 5 * hash(i * 4.1), 1 + 2 * hash(i * 5.3)); }
    c.direction = "rtl"; c.textAlign = "center"; c.textBaseline = "middle";
    for (let i = 0; i < 24; i++) {
      const gx = (5 - i % 6) * 256, gy = Math.floor(i / 6) * 256;
      c.strokeStyle = "rgba(86,66,38,0.55)"; c.lineWidth = 3; c.strokeRect(gx + 4, gy + 4, 248, 248); c.strokeStyle = "rgba(255,248,226,0.5)"; c.lineWidth = 1.5; c.strokeRect(gx + 7, gy + 7, 242, 242);
      c.font = "bold 40px 'David','Frank Ruhl Libre','Times New Roman',serif"; c.fillStyle = "rgba(255,248,228,0.7)"; c.fillText(o.names[i], gx + 129, gy + 33.5); c.fillStyle = "#33230f"; c.fillText(o.names[i], gx + 128, gy + 32);
      c.font = "bold 23px 'David','Frank Ruhl Libre','Times New Roman',serif"; for (let k = 0; k < 4; k++) c.fillText(o.kinds[k], gx + 70 + (1 - k % 2) * 116, gy + 69 + Math.floor(k / 2) * 98);
    }
    const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace; tx.anisotropy = 8;
    { const P = [], U = [], q4 = (a, b, y0, y1) => { const u0 = a / NX, u1 = b / NX, v0 = 1 - y1 / NY, v1 = 1 - y0 / NY, xa = X(a), xb = X(b), ya = Y(y1), yb = Y(y0); P.push(xa, ya, D, xb, ya, D, xb, yb, D, xa, ya, D, xb, yb, D, xa, yb, D); U.push(u0, v0, u1, v0, u1, v1, u0, v0, u1, v1, u0, v1); };
      for (let r = 0; r < 4; r++) for (let e = 0; e < 5; e++) { if (e % 2 === 0) { q4(0, NX, r * 256 + EDGE_Y[e], r * 256 + EDGE_Y[e + 1]); continue; }   // הרצועות שבין השורות - לכל רוחב הלוח
        for (let g = 0; g < 6; g++) for (const f of [0, 2, 4]) q4(g * 256 + EDGE_X[f], g * 256 + EDGE_X[f + 1], r * 256 + EDGE_Y[e], r * 256 + EDGE_Y[e + 1]); }
      const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.computeVertexNormals();
      const m = new Mesh(g, new MeshStandardMaterial({ map: tx, roughness: 0.88 })); m.receiveShadow = true; G.add(m); }
    { const F = []; for (const s of [-1, 1]) F.push(tm_plank(0.14, PH + 0.28, D + 0.05).translate(s * (PW / 2 + 0.07), PH / 2, (D + 0.05) / 2), tm_plank(PW, 0.14, D + 0.05).translate(0, s > 0 ? PH + 0.07 : -0.07, (D + 0.05) / 2)); tm_put(G, tm_mgI(F), o.wood, 0, 0, 0); }   // המסגרת
    // ---- השקעים: ארבע דפנות וגב, כהים יותר בפנים
    const mk = (g, m, n) => { const q = new InstancedMesh(g, m, n); q.receiveShadow = true; q.frustumCulled = false; G.add(q); return q; }, M = new Matrix4(), T = new Matrix4(), R = new Matrix4();
    { const P = [], C = [], a = HW / 2, b = HH / 2, z0 = 0.03, z1 = D, dk = [0.42, 0.33, 0.22], lt = [0.86, 0.76, 0.58], q = (L) => { for (const i of [0, 1, 2, 0, 2, 3]) { P.push(...L[i]); C.push(...(L[i][2] > 0.1 ? lt : dk)); } };
      q([[-a, -b, z0], [a, -b, z0], [a, b, z0], [-a, b, z0]]); q([[-a, -b, z1], [-a, -b, z0], [-a, b, z0], [-a, b, z1]]); q([[a, -b, z0], [a, -b, z1], [a, b, z1], [a, b, z0]]); q([[-a, -b, z1], [a, -b, z1], [a, -b, z0], [-a, -b, z0]]); q([[-a, b, z0], [a, b, z0], [a, b, z1], [-a, b, z1]]);
      const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("color", new Float32BufferAttribute(C, 3)); g.computeVertexNormals(); const n = mk(g, new MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }), 96); W.forEach((w, j) => n.setMatrixAt(j, M.makeTranslation(w.x, w.y, 0))); }
    // ---- הבגדים: מכנסים וכתונות מקופלים, מצנפת כרוכה, ואבנט מקופל
    const fold = tm_foldG(HW * 0.74, HH * 0.5, D * 0.66, 3, 4), belt = tm_foldG(HW * 0.6, HH * 0.32, D * 0.6, 3, 9), hat = tm_ringBody([[0.3, 0], [0.37, 0.02], [0.385, 0.08], [0.36, 0.15], [0.375, 0.22], [0.33, 0.29], [0.33, 0.36], [0.25, 0.43], [0.02, 0.47]], 20, (a, u) => 1 + 0.018 * Math.sin(a + u * 26), null, [2, 1]).scale(0.36, 0.36, 0.36);
    const things = [[fold, o.linen, (w) => w.k < 2], [hat, o.linen, (w) => w.k === 2], [belt, o.belt, (w) => w.k === 3]].map(([g, m, f]) => { const L = W.filter(f), q = mk(g, m, L.length); L.forEach((w, j) => q.setMatrixAt(j, M.makeTranslation(w.x, w.y - HH / 2 + 0.004, D * 0.46))); return { q, L }; });
    // ---- הדלתות: ראשית הצירים בקצה (x 0), והדלת לכיוון ‎+x; הימניות - בתמונת ראי
    const leaf = (s) => { const Lw = [], Lm = [], w = HW - 0.008, h = HH - 0.008, u = w / 3; for (let i = 0; i < 3; i++) Lw.push(tm_plank(u - 0.004, h, 0.026).translate(s * (i + 0.5) * u, 0, 0)); Lw.push(tm_plank(w, h, 0.008).translate(s * w * 0.5, 0, -0.016)); for (const y of [-1, 1]) { Lw.push(tm_plank(w * 0.9, 0.034, 0.012).translate(s * w * 0.5, y * h * 0.31, 0.019)); Lm.push(new BoxGeometry(w * 0.42, 0.016, 0.004).translate(s * w * 0.22, y * h * 0.31, 0.027)); }
      Lm.push(new TorusGeometry(0.021, 0.0042, 5, 12).translate(s * w * 0.86, -0.012, 0.03), new BoxGeometry(0.02, 0.02, 0.008).translate(s * w * 0.86, 0.009, 0.017)); return [tm_mgI(Lw), tm_mgI(Lm)]; };
    const doors = [-1, 1].map((s) => { const L = W.filter((w) => w.s === s), [gw, gm] = leaf(-s), q = mk(gw, o.wood, 48), m = mk(gm, o.metal, 48); q.castShadow = true; return { s, L, q, m }; });
    const A = new Float32Array(24), B = new Float32Array(24), MAX = 1.66;
    const put = (i) => {
      const a = A[i] * MAX;
      for (const d of doors) d.L.forEach((w, j) => { if (w.i !== i) return; T.makeTranslation(w.x + d.s * (HW / 2 - 0.004), w.y, D - 0.004); M.multiplyMatrices(T, R.makeRotationY(d.s * a)); d.q.setMatrixAt(j, M); d.m.setMatrixAt(j, M); d.q.instanceMatrix.needsUpdate = d.m.instanceMatrix.needsUpdate = true; });
      for (const t of things) t.L.forEach((w, j) => { if (w.i !== i) return; if (a > 0.02) M.makeTranslation(w.x, w.y - HH / 2 + 0.004, D * 0.46); else M.makeScale(0, 0, 0); t.q.setMatrixAt(j, M); t.q.instanceMatrix.needsUpdate = true; });   // (מאחורי דלת סגורה אין מה לצייר)
    };
    if (o.open != null) A[o.open] = B[o.open] = 1;
    for (let i = 0; i < 24; i++) put(i);
    G.traverse((q) => { q.userData.noPick = true; });
    let last = 0, all = false; const HOLD = {}, rest = (i) => (all ? 1 : HOLD[i] != null ? HOLD[i] : i === o.open ? 1 : 0);
    if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => {
      const now = performance.now(), dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now;
      for (let i = 0; i < 24; i++) { const t = rest(i); if (B[i] === t) continue; B[i] = t > B[i] ? Math.min(t, B[i] + dt / 0.8) : Math.max(t, B[i] - dt / 0.8); A[i] = B[i] * B[i] * (3 - 2 * B[i]); put(i); if (ctx2.requestRender) ctx2.requestRender(); }
    });
    // pose(משמר, 0..1) - פתיחה ביד הדגמה (מיד, בלי מעבר); null - חזרה לכלל: חלונות המשמר העובד פתוחים, והשאר סתומים
    return { G, all: (v) => { all = !!v; }, pose: (i, v) => { if (v == null) { delete HOLD[i]; return; } HOLD[i] = v; if (B[i] !== v) { B[i] = v; A[i] = v; put(i); } }, at: (i) => A[i] };
  }
  // ===== WINDOWS96_702 END
