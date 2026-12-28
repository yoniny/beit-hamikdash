  // HOUSES: sheni
  // ===== SLEEPER_702 (סריקת ההדגמות, 28.12.2026): מי שישן. עד כאן הישנים בעבודת הבוקר, בהדגמת הטבילה ובמשמרות היו קפסולה חלקה וכדור במקום ראש. עכשיו אדם ששוכב על צדו:
  // ראש אמיתי ועיניו עצומות, יד תחת הלחי, וכסותו עליו - כתף, מותניים, ירך, ברכיים כפופות וכפות הרגליים ניכרים תחתיה, והיא יורדת בקפלים אל הרצפה. תחתיו ״איש כסתו בארץ״
  // (תמיד א, א), ובגדי הכהונה מקופלים ״כנגד ראשיהן״. צורה, צבעים וקפלים - בחירת מודל. KK - ערכת הכהן (SH.priestKit).
  // tm_sleeper(KK, { seed, cover, bed, old, fold, short, cap }) -> Group: הראש אל ‎+z, הפנים אל ‎+x, הרצפה y 0. userData.cover - הכסות (לנשימה), userData.roll - האבנט המקופל
  const tm_SLP = {};
  function tm_sleeperCoverG(seed, short) {
    const key = "c" + seed + (short ? "s" : ""); if (tm_SLP[key]) return tm_SLP[key];
    const NU = 58, NV = 34, P = [], U = [], I = [], B = 0.15, kS = short ? 0.78 : 1; let sd = seed * 7919 + 13; const rr = () => (sd = (sd * 16807) % 2147483647) / 2147483647; const q = [rr() * 6, rr() * 6, rr() * 6, rr() * 6];
    // u: 0 הצוואר, 1 כפות הרגליים. [u, אמצע הגוף x, חצי הרוחב, הגובה]
    const R = [[0, 0, 0.2, 0.42], [0.05, 0, 0.25, 0.56], [0.12, 0.01, 0.27, 0.6], [0.25, 0.03, 0.26, 0.5], [0.36, 0.03, 0.24, 0.42], [0.48, 0.05, 0.28, 0.52], [0.56, 0.12, 0.29, 0.47], [0.66, 0.27, 0.29, 0.37], [0.73, 0.35, 0.26, 0.33], [0.8, 0.25, 0.22, 0.25], [0.89, 0.06, 0.18, 0.2], [0.95, -0.03, 0.17, 0.25], [1, -0.05, 0.15, 0.12]];
    const at = (u, k) => { let i = 1; while (i < R.length - 1 && u > R[i][0]) i++; const a = R[i - 1], b = R[i], f = Math.max(0, Math.min(1, (u - a[0]) / (b[0] - a[0]))), e = f * f * (3 - 2 * f); return a[k] + (b[k] - a[k]) * e; };
    for (let i = 0; i <= NU; i++) {
      const u = i / NU, z = 1.1 - u * 2.72 * kS, cx = at(u, 1) * (short ? 1.25 : 1), hw = at(u, 2), hh = at(u, 3), endF = tm_sm(0.965, 1, u);
      for (let j = 0; j <= NV; j++) {
        const v = j / NV * 2 - 1, s = Math.abs(v), sg = v < 0 ? -1 : 1; let x, y;
        const wv = Math.sin(u * 17 + q[0] + sg * 1.7) * 0.5 + Math.sin(u * 31 + q[1] - sg) * 0.32 + Math.sin(u * 53 + q[2]) * 0.18;   // גלי השוליים
        if (s < 0.56) { const a = s / 0.56 * Math.PI / 2; x = cx + sg * hw * Math.sin(a); y = B + hh * Math.pow(Math.max(0, Math.cos(a)), 0.72); }
        else if (s < 0.8) { const t = (s - 0.56) / 0.24, X0 = cx + sg * hw, X1 = sg * (0.53 + 0.03 * wv); x = X0 + (X1 - X0) * t; y = B + 0.012 + 0.03 * Math.max(0, wv) * Math.sin(Math.PI * t) + 0.05 * Math.pow(1 - t, 3); }
        else { const t = (s - 0.8) / 0.2, w = 0.53 + 0.03 * wv; x = sg * (w + 0.1 * Math.pow(t, 1.4) + 0.05 * wv * t); y = 0.012 + (B - 0.0) * (1 - tm_sm(0, 0.75, t)); }
        // קפלים: מן הכתף ומן הירך אל הברכיים ואל המותניים
        const on = Math.max(0, 1 - s / 0.62), fd = 0.017 * Math.sin(u * 40 + 3.2 * v + q[0]) * on * (1 - on * 0.45) + 0.013 * Math.sin(u * 23 - 7 * v + q[3]) * on;
        y += fd; x += 0.008 * Math.sin(u * 40 + q[1]) * on;
        if (endF > 0) y = y * (1 - endF) + 0.014 * endF;
        P.push(x, Math.max(0.01, y), z - (endF > 0 ? 0.03 * endF * wv : 0) + (u < 0.02 ? 0.02 * wv : 0)); U.push(u * 2.7, v * 1.05);
      }
    }
    for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + NV + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
    { const N = g.attributes.normal; let up = 0; for (let i = 0; i < N.count; i++) up += N.getY(i); if (up < 0) { g.setIndex(I.map((_, k) => I[k % 3 === 1 ? k + 1 : k % 3 === 2 ? k - 1 : k])); g.computeVertexNormals(); } }
    return (tm_SLP[key] = g);
  }
  function tm_sleeper(KK, o) {
    o = o || {}; const S = o.seed || 1, G = new Group(), FS = KK.FS, B = 0.15; G.name = "sleeper"; G.userData.noPickTree = true;
    const M = tm_SLP.M || (tm_SLP.M = {
      cov: [[0x7a6450, 0], [0x5c6675, 2], [0x7d6e4e, 1], [0x6b4d48, 4], [0x5d6a56, 3], [0x82725e, 1]].map(([c, k]) => new MeshStandardMaterial({ color: c, map: tm_stripeTex(k), roughness: 0.96, side: DoubleSide })),
      bed: [0xb9a988, 0xa89a80, 0xc2b69c].map((c) => new MeshStandardMaterial({ color: c, map: tm_stripeTex(3), roughness: 0.97 })),
      sleeve: new MeshStandardMaterial({ color: 0xe6dfcf, roughness: 0.93 }) });
    const put = (g, m, x, y, z, par) => { const q = new Mesh(g, m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; q.userData.noPick = true; (par || G).add(q); return q; };
    const kS = o.short ? 0.78 : 1, bedG = tm_SLP["b" + kS] || (tm_SLP["b" + kS] = tm_pillowG(1.12, B + 0.02, 1.35 + 1.75 * kS, 3)), pilG = tm_SLP.p || (tm_SLP.p = tm_pillowG(0.86, 0.2, 0.52, 7));
    put(bedG, M.bed[(o.bed || S) % 3], 0, 0, 1.66 - (1.35 + 1.75 * kS) / 2); put(pilG, M.bed[(S + 1) % 3], 0.03, B - 0.02, 1.36);
    const cov = put(tm_sleeperCoverG(1 + (S % 5), !!o.short), M.cov[(o.cover == null ? S : o.cover) % M.cov.length], 0, 0, 0);
    // הצוואר והכתף שמעל הכסות, הזרוע שלפניו, וכף ידו על הכר
    const lin = KK.white ? KK.white : (g) => g;
    put(tm_SLP.sh || (tm_SLP.sh = lin(new SphereGeometry(1, 20, 12).scale(0.21, 0.29, 0.24))), M.sleeve, 0, B + 0.27, 1.0);
    put(tm_SLP.nk || (tm_SLP.nk = new CylinderGeometry(0.095, 0.115, 0.3, 14).rotateX(Math.PI / 2)), KK.mSkin, 0.01, B + 0.29, 1.17);
    const E = new Vector3(0.44, B + 0.1, 0.86), W = new Vector3(0.31, B + 0.17, 1.24), S0 = new Vector3(0.1, B + 0.3, 0.98);
    const limb = (a, b, r0, r1) => { const d = b.clone().sub(a), L = d.length(), g = new CylinderGeometry(r1, r0, L, 12, 3); const q = put(g, M.sleeve, 0, 0, 0); q.position.copy(a).add(b).multiplyScalar(0.5); q.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()); return q; };
    limb(S0, E, 0.1, 0.085); limb(E, W, 0.085, 0.066); put(tm_SLP.el || (tm_SLP.el = new SphereGeometry(0.087, 12, 9)), M.sleeve, E.x, E.y, E.z);
    if (KK.handWr) { try {
      const h = put(KK.handWr(1), KK.mHand || KK.mSkin, W.x, W.y, W.z);
      const F = new Vector3(-0.32, 0.02, 1).normalize(), N = new Vector3(0, -1, 0).addScaledVector(F, F.y).normalize(), M1 = new Matrix4(), M2 = new Matrix4();
      const f0 = new Vector3(0, -1, 0), n0 = new Vector3(-Math.sin(0.95), 0, -Math.cos(0.95)); M1.makeBasis(f0, n0, new Vector3().crossVectors(f0, n0)); M2.makeBasis(F, N, new Vector3().crossVectors(F, N));
      h.quaternion.setFromRotationMatrix(M2.multiply(M1.transpose()));
    } catch (_) {} }
    // הראש: הקודקוד אל ‎+z, הפנים אל ‎+x ומעט אל הכר; העיניים עצומות
    const HG = new Group(); HG.scale.setScalar(FS); HG.position.set(0.02, B + 0.3, 1.42); HG.rotation.set(0, 0, 0); HG.matrixAutoUpdate = true;
    { const R = new Matrix4().makeBasis(new Vector3(0, 1, 0), new Vector3(0, 0, 1), new Vector3(1, 0, 0)); HG.quaternion.setFromRotationMatrix(R).premultiply(new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), -0.16)).multiply(new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), 0.12)); }
    G.add(HG); const hd = KK.headOn(HG, 0, KK.mBeards[o.old ? 0 : 1 + (S % Math.max(1, KK.mBeards.length - 1))], S, {}); if (KK.sleepHead) KK.sleepHead(hd);
    if (o.cap !== false) { const c = put(KK.gCap, tm_SLP.cap || (tm_SLP.cap = new MeshStandardMaterial({ color: 0x2a2520, roughness: 0.92 })), 0, 0, 0, hd); c.castShadow = false; }
    if (o.fold) {   // ״כנגד ראשיהן״ - ולא תחתיהן (תמיד כו:)
      const fz = 2.06; put(tm_SLP.fd || (tm_SLP.fd = lin(tm_foldG(0.72, 0.2, 0.5, 4, 5))), KK.mRobe, 0, 0, fz);
      const roll = put(tm_SLP.rl || (tm_SLP.rl = lin(new CylinderGeometry(0.075, 0.075, 0.4, 16).rotateZ(Math.PI / 2))), KK.mSashDyed, 0.06, 0.27, fz - 0.12); G.userData.roll = roll;
      const hat = put(KK.gHat, KK.mHat, -0.18, 0.2, fz + 0.12); hat.scale.setScalar(FS); hat.geometry.computeBoundingBox(); hat.position.y = 0.2 - hat.geometry.boundingBox.min.y * FS;
    }
    G.userData.cover = cov; return G;
  }
