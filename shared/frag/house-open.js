  // ===== HOUSE_OPEN_800 (shared/frag/house-open.js) - בית של עיר מבפנים, במצב הליכה, לשני הבתים. יוני, 30.12.2026, 01:08, עם תמונה מתוך בית: ״מבט בתוך בית בעיר דוד. פשוט
  // הכל נחסם, לא רואים מה קורה בפנים״. עד כאן, כשההולך נכנס לבית, לא היה לעין שמאחוריו מקום בחדר, והמבט עבר אל עיניו - וכל המסך היה קיר.
  // עכשיו הבית שהוא נמצא בו נפתח: התקרה והגג מוסרים, הכותל שבין העין לחדר יורד עד גובה אמה, ושאר הכתלים עומדים עד התקרה. העין עולה ומביטה אל תוך החדר (90-entry.js,
  // ent_walkerRoom). כשהוא מסתובב, הכתלים עולים ויורדים בהתאם. כשהוא יוצא - הבית שוב שלם. מי שבחר ״מבט מן העיניים״ - רואה את החדר שלם, עם תקרתו, בזווית רחבה.
  // איך: הבית מוצא מן הגוש שלו (המשולשים שלו מתאפסים), ובמקומו נבנה בית אחד לבדו, מאותם מרובעים, חתוכים לפי גובה כל כותל. אין חומר חדש, ולכן אין הידור ואין עצירה.
  // הרהיטים - אותם רהיטים ובאותו מקום (tm_cityRoom), בצורה המלאה שלהם. החתך, הזווית והרהיטים - בחירת מודל
  const tm_HO = { H: null, G: null, items: null, k: [0, 0, 0, 0], out: null, shut: false, dirty: false, sun: null };
  const tm_HOLOW = 1.02;   // גובה הכותל הנמוך, מן הרצפה
  // באיזה בית הוא נמצא: בתוך החדר, או בעובי הפתח. מי שכבר בפנים - עד רבע אמה מחוץ לכותל (שלא יבהב על הסף)
  function tm_houseIn(at) {
    if (!at) return null; const cur = tm_HO.H;
    for (const S of tm_city.doors || []) {
      let vis = true; for (let q = S.G; q; q = q.parent) if (q.visible === false) { vis = false; break; } if (!vis) continue;
      for (const h of S.doors) {
        const dx = at[0] - h.x, dz = at[2] - h.z, r = h.w + h.d; if (dx * dx + dz * dz > r * r || at[1] < h.y - 1 || at[1] > h.dr.yC) continue;
        const c = Math.cos(h.ry), n = Math.sin(h.ry), u = dx * c - dz * n, v = dx * n + dz * c, iu = h.w / 2 - h.dr.T, iv = h.d / 2 - h.dr.T;
        if (Math.abs(u) < iu + 0.05 && v > -iv - 0.05 && v < (h === cur ? h.d / 2 + 0.3 : iv + 0.12)) return h;
      }
    }
    return null;
  }
  const tm_houseIdx = (m, a, b) => { const ix = m.geometry.index; if (ix.clearUpdateRanges) { ix.clearUpdateRanges(); ix.addUpdateRange(a, b - a); } ix.needsUpdate = true; };
  function tm_houseShut() {   // הבית חוזר לגוש שלו
    const O = tm_HO, H = O.H; if (!H) return; O.H = null;
    for (const k in H.rng) { const [a, b, keep] = H.rng[k], m = H.chunk.mesh[k]; if (!keep || !m) continue; m.geometry.index.array.set(keep, a); H.rng[k][2] = null; tm_houseIdx(m, a, b); }
    if (H.leaf) { H.leaf.cut = 1; tm_cityLeafAt(H); }
    if (O.G) { O.G.removeFromParent(); O.G.traverse((o) => { if (o.isMesh && o.geometry) o.geometry.dispose(); }); O.G = null; } O.items = O.out = null;
  }
  function tm_houseOpen(H) {
    const O = tm_HO, st = H.chunk; if (!st || !st.G) return false; if (!st.built) st.run(); if (!H.rng || !st.mesh) return false;
    const D = tm_cityDoor(H), c = Math.cos(H.ry), n = Math.sin(H.ry), iu = H.w / 2 - D.T, iv = H.d / 2 - D.T;
    for (const k in H.rng) { const [a, b] = H.rng[k], m = st.mesh[k]; if (!m || b <= a) continue; const A = m.geometry.index.array; H.rng[k][2] = A.slice(a, b); A.fill(A[a], a, b); tm_houseIdx(m, a, b); }
    // הבית לבדו, בלי הרהיטים הפשוטים
    const B = { stone: tm_cityBuf(), trim: tm_cityBuf(), wood: tm_cityBuf(), plain: tm_cityBuf() }, had = H.room; H.room = []; try { tm_cityHouse(B, H, true); } finally { if (had) H.room = had; else delete H.room; }
    const IT = [], cap = { stone: 0, trim: 0, wood: 0, plain: 260 };
    for (const k in B) { const b = B[k], m = b.pos.length / 12; for (let i = 0; i < m; i++) {
      const P = []; let y0 = 1e9, y1 = -1e9, cu = 0, cv = 0;
      for (let j = 0; j < 4; j++) { const p = (i * 4 + j) * 3, q = (i * 4 + j) * 2, x = b.pos[p] - H.x, y = b.pos[p + 1], z = b.pos[p + 2] - H.z; P.push([x, y, z, b.nor[p], b.nor[p + 1], b.nor[p + 2], b.uv[q], b.uv[q + 1], b.col[p], b.col[p + 1], b.col[p + 2]]); y0 = Math.min(y0, y); y1 = Math.max(y1, y); cu += (x * c - z * n) / 4; cv += (x * n + z * c) / 4; }
      const nu = P[0][3] * c - P[0][5] * n, nv = P[0][3] * n + P[0][5] * c, eu = Math.abs(cu) - iu, ev = Math.abs(cv) - iv; let s = -1;   // s: 0 חזית, 1 ימין, 2 אחור, 3 שמאל; 4 - תקרה וגג; 1- - עומד במקומו
      if (y0 > D.yC - 0.03 || (eu < -0.03 && ev < -0.03 && y0 >= D.yC - 0.24)) s = 4;
      else if ((eu >= -0.03 || ev >= -0.03) && y1 > H.y + tm_HOLOW - 0.1) s = Math.abs(nv) > 0.7 && ev >= -0.03 ? (cv > 0 ? 0 : 2) : Math.abs(nu) > 0.7 && eu >= -0.03 ? (cu > 0 ? 1 : 3) : ev >= eu ? (cv > 0 ? 0 : 2) : cu > 0 ? 1 : 3;
      if (k === "plain" && s >= 0 && s < 4 && Math.max(eu, ev) < 0.03) for (const q of P) { q[8] *= 1.3; q[9] *= 1.3; q[10] *= 1.28; }   // טיח הקירות שבפנים: בהיר מעט יותר, כי התקרה פתוחה
      IT.push({ k, s, y0, y1, P }); cap[k]++;
    } }
    const G = new Group(); G.name = "houseOpen"; G.position.set(H.x, 0, H.z); G.userData.noPickTree = true; const out = {};
    for (const k in B) { const N = cap[k] * 5, g = new BufferGeometry(), at = (z) => { const a = new Float32BufferAttribute(new Float32Array(N * z), z); a.setUsage(DynamicDrawUsage); return a; }; g.setAttribute("position", at(3)); g.setAttribute("normal", at(3)); g.setAttribute("uv", at(2)); g.setAttribute("color", at(3)); g.setIndex(new Uint32BufferAttribute(new Uint32Array(cap[k] * 9), 1));
      const m = new Mesh(g, st.mesh[k] ? st.mesh[k].material : tm_CITY.mats[k]); m.name = "houseOpen-" + k; m.castShadow = k === "stone" || k === "plain"; m.receiveShadow = true; m.frustumCulled = false; m.userData.noPick = m.userData.walkNot = true; G.add(m); out[k] = { g, m, n: 0, q: 0 }; }
    try { tm_houseRoom(H, G, tm_CITY.mats); } catch (e) { console.warn("[houseOpen]", e && e.message); }
    st.G.add(G); G.updateMatrixWorld(true); O.H = H; O.G = G; O.items = IT; O.out = out; O.k = [D.yC, D.yC, D.yC, D.yC]; O.dirty = true; return true;
  }
  // מרובע חתוך בגובה: כל מה שמעל h יורד. ארבע נקודות נכנסות, שלוש עד חמש יוצאות
  function tm_houseClip(P, h) {
    const R = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], ia = a[1] <= h, ib = b[1] <= h; if (ia) R.push(a); if (ia !== ib) { const t = (h - a[1]) / (b[1] - a[1]); R.push(a.map((v, j) => v + (b[j] - v) * t)); } } return R;
  }
  function tm_houseDraw() {
    const O = tm_HO, H = O.H, D = tm_cityDoor(H), c = Math.cos(H.ry), n = Math.sin(H.ry), hw = H.w / 2, hd = H.d / 2, iu = hw - D.T, iv = hd - D.T; for (const k in O.out) O.out[k].n = O.out[k].q = 0;
    const put = (o, P) => { const A = o.g.attributes, ix = o.g.index.array, i0 = o.n; if ((o.n + P.length) * 3 > A.position.array.length) return; for (const v of P) { const i = o.n++; A.position.array.set([v[0], v[1], v[2]], i * 3); A.normal.array.set([v[3], v[4], v[5]], i * 3); A.uv.array.set([v[6], v[7]], i * 2); A.color.array.set([v[8], v[9], v[10]], i * 3); } for (let i = 2; i < P.length; i++) { ix[o.q++] = i0; ix[o.q++] = i0 + i - 1; ix[o.q++] = i0 + i; } };
    for (const it of O.items) { const lim = O.shut || it.s < 0 ? 1e9 : it.s === 4 ? -1e9 : O.k[it.s]; if (it.y0 >= lim - 1e-4) continue; put(O.out[it.k], it.y1 > lim ? tm_houseClip(it.P, lim) : it.P); }
    if (!O.shut) {   // החתך: ליבת הכותל, כטיט ואבנים קטנות - ראש כל כותל, והפאות שבין כותל נמוך לגבוה
      const C0 = [0.5, 0.4, 0.275], quad = (p, nu, ny, nv, sh) => put(O.out.plain, p.map(([u, y, v]) => [u * c + v * n, y, -u * n + v * c, nu * c + nv * n, ny, -nu * n + nv * c, 0, 0, C0[0] * sh, C0[1] * sh, C0[2] * sh]));
      const top = (u0, u1, v0, v1, y) => { if (u1 - u0 > 0.01 && v1 - v0 > 0.01) quad([[u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0]], 0, 1, 0, 1); }, [k0, k1, k2, k3] = O.k;
      if (k0 >= D.yt - 0.01) top(-iu, iu, iv, hd, k0); else { top(-iu, D.s0, iv, hd, k0); top(D.s1, iu, iv, hd, k0); top(D.s0, D.a, iv, hd - tm_CITY.E0, k0); top(D.b, D.s1, iv, hd - tm_CITY.E0, k0); }
      top(iu, hw, -iv, iv, k1); top(-iu, iu, -hd, -iv, k2); top(-hw, -iu, -iv, iv, k3);
      for (const su of [1, -1]) for (const sv of [1, -1]) {
        const a = sv > 0 ? k0 : k2, b = su > 0 ? k1 : k3, y = Math.max(a, b), y0 = Math.min(a, b), ua = su > 0 ? iu : -hw, ub = su > 0 ? hw : -iu, va = sv > 0 ? iv : -hd, vb = sv > 0 ? hd : -iv; top(ua, ub, va, vb, y); if (y - y0 < 0.01) continue;
        // פאה שניצבת ל־v (u מ־ua עד ub), ופאה שניצבת ל־u
        const fv = (v, s) => quad(s > 0 ? [[ua, y0, v], [ub, y0, v], [ub, y, v], [ua, y, v]] : [[ub, y0, v], [ua, y0, v], [ua, y, v], [ub, y, v]], 0, 0, s, 0.82), fu = (u, s) => quad(s > 0 ? [[u, y0, vb], [u, y0, va], [u, y, va], [u, y, vb]] : [[u, y0, va], [u, y0, vb], [u, y, vb], [u, y, va]], s, 0, 0, 0.82);
        if (b > a) { fv(sv * hd, sv); fu(su * iu, -su); } else { fu(su * hw, su); fv(sv * iv, -sv); }
      }
    }
    for (const k in O.out) { const o = O.out[k]; for (const a in o.g.attributes) o.g.attributes[a].needsUpdate = true; o.g.index.needsUpdate = true; o.g.setDrawRange(0, o.q); o.m.visible = o.q > 0; }
    for (const q of O.shelf || []) q.visible = O.shut || O.k[2] > H.y + 2.9;
    if (H.leaf) { const cut = O.shut ? 1 : Math.max(0.05, Math.min(1, (O.k[0] - H.y) / (D.y1 - D.y0))); if (H.leaf.cut !== cut) { H.leaf.cut = cut; tm_cityLeafAt(H); } }
    O.dirty = false;
  }
  // הרהיטים בצורתם המלאה, במקום ובמידות של tm_cityRoom
  function tm_houseRoom(H, par, MT) {
    const G = new Group(); G.rotation.y = H.ry; par.add(G); const D = tm_cityDoor(H), W = [], P = [], SW = [], SP = [], y = H.y, sd = H.seed, iu = H.w / 2 - D.T, iv = H.d / 2 - D.T;
    const col = (g0, f) => { const g = g0.index ? g0.toNonIndexed() : g0, N = g.attributes.position.count, C = new Float32Array(N * 3), p = g.attributes.position; for (const k of Object.keys(g.attributes)) if (!/^(position|normal|uv)$/.test(k)) g.deleteAttribute(k); if (!g.attributes.uv) g.setAttribute("uv", new Float32BufferAttribute(new Float32Array(N * 2), 2)); for (let i = 0; i < N; i++) { const q = typeof f === "function" ? f(p.getX(i), p.getY(i), p.getZ(i)) : f; C.set(q, i * 3); } g.setAttribute("color", new Float32BufferAttribute(C, 3)); return g; };
    const wd = tm_CITY.WOOD[(sd + 2) % tm_CITY.WOOD.length].map((v) => v * 0.8), wood = (g, k) => W.push(col(g, wd.map((v) => v * (k || 1)))), plain = (g, f) => P.push(col(g, f));
    const CLAY = [0.42, 0.16, 0.075], LIN = [0.66, 0.58, 0.44], BL = [[0.1, 0.15, 0.3], [0.36, 0.08, 0.05], [0.16, 0.2, 0.09], [0.4, 0.27, 0.1]][sd % 4], B2 = [[0.62, 0.5, 0.3], [0.62, 0.5, 0.34], [0.55, 0.36, 0.16], [0.24, 0.07, 0.05]][sd % 4];
    const jar = (k) => { const g = [tm_vkLathe([[0.13, 0], [0.15, 0.015], [0.2, 0.1], [0.3, 0.34], [0.325, 0.52], [0.29, 0.7], [0.2, 0.85], [0.125, 0.92], [0.118, 0.98], [0.15, 1.03], [0.152, 1.05], [0.125, 1.05], [0.1, 0.98], [0.1, 0.9], [0, 0.86]], 26, { bot: true })]; for (const s of [-1, 1]) g.push(tm_vkTube([[s * 0.12, 0.96, 0], [s * 0.21, 0.98, 0], [s * 0.285, 0.88, 0], [s * 0.27, 0.74, 0]], 0.024, { seg: 12, rad: 7 })); return mergeGeometries(g.map((q) => { const t = q.index ? q.toNonIndexed() : q; for (const a of Object.keys(t.attributes)) if (!/^(position|normal|uv)$/.test(a)) t.deleteAttribute(a); return t; })).scale(k, k, k); };
    const clay = (t) => (x, yy) => { const s = t * (0.86 + 0.14 * Math.sin(yy * 26) * 0.35 + 0.1); return [CLAY[0] * s, CLAY[1] * s, CLAY[2] * s]; };
    let tab = null;
    for (const [kind, u, v, a, d] of tm_cityRoom(H)) {
      const at = (g, x, yy, z) => g.translate(u + x, y + yy, v + z);
      if (kind === "bed") {   // מסגרת על ארבע רגליים חרוטות, חבלים, מצע קש בציפה, שמיכה ארוגה בפסים וכר
        const al = a > d, L = al ? a : d, Q = al ? d : a, R = (g) => (al ? g : g.rotateY(-Math.PI / 2)), leg = (h) => tm_vkSpin([[0, 0], [0.055, 0.004], [0.062, 0.05], [0.045, 0.12], [0.06, 0.3], [0.075, 0.44], [0.075, h - 0.05], [0.05, h], [0, h + 0.01]], 14);
        for (const i of [-1, 1]) { for (const k of [-1, 1]) wood(at(R(leg(i < 0 ? 1.12 : 0.74).translate(i * (L - 0.08), 0, k * (Q - 0.08))), 0, 0, 0)); wood(at(R(tm_plank(2 * L - 0.2, 0.15, 0.07).translate(0, 0.5, i * (Q - 0.07))), 0, 0, 0)); wood(at(R(tm_plank(0.07, 0.15, 2 * Q - 0.2).translate(i * (L - 0.07), 0.5, 0)), 0, 0, 0)); }
        for (const h of [0.72, 0.92]) wood(at(R(tm_plank(0.05, 0.08, 2 * Q - 0.2).translate(-(L - 0.08), h, 0)), 0, 0, 0), 0.92);
        plain(at(R(tm_pillowG(2 * L - 0.14, 0.24, 2 * Q - 0.12, sd + 1).translate(0, 0.66, 0)), 0, 0, 0), LIN);
        const len = L * 1.36, z0 = L - 0.05 - len; plain(at(R(tm_coverG(2 * Q + 0.02, len, 0.79, 0.24, sd + 2, 1, 0.09).rotateY(Math.PI / 2).translate(z0, 0, 0)), 0, 0, 0), al ? (x) => { const t = (x - u - z0) / len, s = Math.abs((t * 9) % 1 - 0.5) < 0.13 || t < 0.07; return s ? B2 : BL; } : (x, yy, z) => { const t = (z - v - z0) / len, s = Math.abs((t * 9) % 1 - 0.5) < 0.13 || t < 0.07; return s ? B2 : BL; });
        plain(at(R(tm_pillowG(0.5, 0.2, 2 * Q * 0.8, sd + 3).translate(-L + 0.42, 0.86, 0)), 0, 0, 0), [0.74, 0.67, 0.53]);
      } else if (kind === "table") {   // לוחות, רגליים מחודדות וקושרות; קערה, קנקן, שתי כיכרות ונר דולק
        for (const i of [-1, 0, 1]) wood(at(tm_plank(2 * a, 0.075, 2 * d / 3 - 0.012), 0, 1.405, i * 2 * d / 3), 1.1); for (const i of [-1, 1]) { for (const k of [-1, 1]) wood(at(tm_vkSpin([[0, 0], [0.034, 0.003], [0.05, 0.4], [0.062, 1.2], [0.062, 1.37], [0, 1.37]], 12), i * (a - 0.1), 0, k * (d - 0.09))); wood(at(tm_plank(0.05, 0.11, 2 * d - 0.2), i * (a - 0.1), 1.3, 0)); } wood(at(tm_plank(2 * a - 0.22, 0.055, 0.05), 0, 0.42, 0));
        const T = 1.443; plain(at(tm_tableVesselG("bowl").scale(0.42, 0.55, 0.42), -a * 0.42, T, -d * 0.1), clay(0.95)); plain(at(jar(0.36), a * 0.05, T, -d * 0.42), clay(1.1));
        for (const [x, z, r] of [[-a * 0.02, d * 0.42, 0.3], [a * 0.2, d * 0.28, 1.4]]) plain(at(tm_vkSpin([[0, 0.09], [0.06, 0.086], [0.115, 0.062], [0.13, 0.03], [0.1, 0.004], [0, 0]], 20).rotateY(r).scale(1, 1, 0.92), x, T, z), (px, py) => { const q = 0.8 + 3 * (py - y - T); return [0.6 * q, 0.35 * q, 0.13 * q]; });
        tab = [u + a * 0.66, y + T, v - d * 0.1];
      } else if (kind === "chest") {   // ארגז: לוחות, מכסה מעוגל מעט ושני חישוקים
        for (const h of [0.2, 0.44, 0.68]) wood(at(tm_plank(2 * a - 0.02, 0.232, 2 * d - 0.02), 0, h, 0), 0.94 + 0.08 * ((h * 10) % 2)); for (const i of [-1, 1]) for (const k of [-1, 1]) wood(at(tm_plank(0.08, 0.86, 0.08), i * (a - 0.03), 0.43, k * (d - 0.03)), 1.08); wood(at(tm_plank(2 * a + 0.06, 0.07, 2 * d + 0.06), 0, 0.85, 0), 1.15); wood(at(tm_plank(2 * a - 0.04, 0.05, 2 * d - 0.08), 0, 0.905, 0), 1.1);
        for (const i of [-0.5, 0.5]) plain(at(new BoxGeometry(0.06, 0.94, 2 * d + 0.075), i * a, 0.47, 0), [0.12, 0.105, 0.09]);
      } else if (kind === "post") { wood(at(tm_vkSpin([[0, 0.2], [a * 0.86, 0.2], [a * 0.8, 0.5], [a * 0.76, 2], [a * 0.74, D.yC - y - 0.5], [0, D.yC - y - 0.48]], 20), 0, 0, 0)); plain(at(tm_vkLathe([[a + 0.1, 0], [a + 0.12, 0.04], [a + 0.12, 0.14], [a * 0.95, 0.22], [0, 0.22]], 24, { bot: true }), 0, 0, 0), [0.62, 0.55, 0.43]); }
      else if (kind === "rug") { const m = (x) => Math.abs(((x * 2.4) % 1 + 1) % 1 - 0.5); plain(at(new PlaneGeometry(2 * a, 2 * d, 26, 14).rotateX(-Math.PI / 2), 0, 0.028, 0), (x, yy, z) => { const e = Math.min(a - Math.abs(x - u), d - Math.abs(z - v)); return e < 0.1 ? B2 : e < 0.24 ? BL : m(x - u) + m(z - v) < 0.42 ? B2 : BL.map((q) => q * 1.25); }); }
      else plain(at(jar(kind === "jar" ? 0.95 : 0.66), 0, 0, 0), clay(kind === "jar" ? 1 : 0.86));
    }
    // מחצלת קנים באמצע החדר, אם יש לה מקום; ומדף על הכותל שמול הפתח, ועליו כלים
    if (!H.bare && !H.room) {
      if (iu > 1.9 && iv > 1.7) { const mu = Math.min(1.15, iu - 0.7), mv = Math.min(0.72, iv - 1.05); if (mv > 0.35) plain(new PlaneGeometry(2 * mu, 2 * mv, 40, 12).rotateX(-Math.PI / 2).translate(0, y + 0.026, 0.34), (x, yy, z) => { const s = 0.8 + 0.2 * Math.sin(x * 52) * Math.cos(z * 30), e = Math.min(mu - Math.abs(x), mv - Math.abs(z - 0.34)); return e < 0.07 ? [0.3 * s, 0.17 * s, 0.07 * s] : [0.56 * s, 0.42 * s, 0.2 * s]; }); }
      const L2 = Math.min(1.5, 2 * iu - 1), sy = y + 2.42, sz = -iv + 0.19, sx = Math.max(-iu + L2 / 2 + 0.2, Math.min(iu - L2 / 2 - 0.2, (sd % 5 - 2) * 0.2));
      if (L2 > 0.8 && !H.win) { const sw = (g) => SW.push(col(g, wd)); sw(tm_plank(L2, 0.07, 0.34).translate(sx, sy, sz)); for (const s of [-1, 1]) { sw(tm_plank(0.07, 0.26, 0.07).translate(sx + s * (L2 / 2 - 0.16), sy - 0.16, sz - 0.12)); sw(tm_plank(0.06, 0.06, 0.24).rotateX(0.75).translate(sx + s * (L2 / 2 - 0.16), sy - 0.13, sz - 0.02)); }
        const n = L2 > 1.2 ? 4 : 3; for (let i = 0; i < n; i++) { const x = sx - L2 / 2 + (i + 0.5) * L2 / n, k = (sd + i * 2) % 3; SP.push(col((k === 0 ? tm_tableVesselG("bowl").scale(0.32, 0.5, 0.32) : jar(k === 1 ? 0.34 : 0.27)).translate(x, sy + 0.036, sz), clay(0.85 + 0.14 * k))); } }
    }
    const add = (L, m, nm) => { if (!L.length) return null; const q = new Mesh(mergeGeometries(L), m); q.name = nm; q.castShadow = q.receiveShadow = true; q.userData.noPick = q.userData.walkNot = true; G.add(q); return q; };
    add(W, MT.wood, "houseOpen-furniture"); add(P, MT.plain, "houseOpen-things"); tm_HO.shelf = [add(SW, MT.wood, "houseOpen-shelf"), add(SP, MT.plain, "houseOpen-shelfThings")].filter(Boolean);   // המדף תלוי על הכותל שמאחור: כשהכותל יורד - גם הוא (tm_houseDraw)
    if (tab) { const lm = new Mesh(tm_clayLampG(0xb87a4c), tm_houseRoom.lamp || (tm_houseRoom.lamp = new MeshStandardMaterial({ vertexColors: true, roughness: 0.9 }))), fl = new Mesh(tm_lampFlameG(), tm_houseRoom.flame || (tm_houseRoom.flame = new MeshBasicMaterial({ vertexColors: true }))); for (const q of [lm, fl]) { q.position.set(...tab); q.rotation.y = -0.7; q.userData.noPick = q.userData.walkNot = true; G.add(q); } lm.castShadow = true; fl.translateY(0.083); fl.translateZ(0.128); }
  }
  // בכל תמונה, במצב הליכה: at - מקום ההולך; view - ״first״ או ״third״; yaw - לאן פניו. מחזיר אמת כשמשהו השתנה
  function tm_houseFrame(ctx, w, dt) {
    const O = tm_HO, at = w && w.on && typeof w.at === "function" ? w.at() : null, H = at ? tm_houseIn(at) : null; let ch = false;
    if (H !== O.H) { tm_houseShut(); if (H) tm_houseOpen(H); ch = true; }
    if (!O.H) return ch;
    const E = O.H, D = tm_cityDoor(E), first = w.view === "first", yaw = +w.yaw || 0, fx = Math.sin(yaw), fz = Math.cos(yaw), c = Math.cos(E.ry), n = Math.sin(E.ry); if (O.shut !== first) { O.shut = first; O.dirty = true; }
    // כותל שפניו החוצה פונות אל העין - יורד
    const N = [[n, c], [c, -n], [-n, -c], [-c, n]]; O.low = O.low || [false, false, false, false];
    for (let i = 0; i < 4; i++) { const dot = N[i][0] * fx + N[i][1] * fz; O.low[i] = O.low[i] ? dot < -0.18 : dot < -0.32; const want = O.low[i] ? E.y + tm_HOLOW : D.yC, k = O.k[i], v = dt * 11; if (Math.abs(want - k) > 1e-3) { O.k[i] = want > k ? Math.min(want, k + v) : Math.max(want, k - v); O.dirty = true; } }
    if (O.dirty) { tm_houseDraw(); ch = true; }
    return ch;
  }
  // לעין שמאחורי ההולך (90-entry.js): החדר שהוא נמצא בו, או null
  tm_HO.info = () => { const O = tm_HO, H = O.H; return H ? { x: H.x, z: H.z, y: H.y, yC: tm_cityDoor(H).yC, iu: H.w / 2 - tm_cityDoor(H).T, iv: H.d / 2 - tm_cityDoor(H).T, w: H.w, d: H.d, ry: H.ry, H } : null; };
  // ===== HOUSE_OPEN_800 END
