  // HOUSES: sheni
  // ===== IR_SHENI_702 (shared/frag/ir-sheni.js) - רחובות של בתים בירושלים, מדרום להר הבית. יוני, 28.12.2026, 08:13: ״לא יכול להיות שיש רק בית אחד... כל ירושלים, תעשה שדרה...
  // שיהיה רצף, מלא בתים״. שדרה ראשית לרגלי שני הכבשים של שערי חולדה, ועוד ארבעה רחובות במקביל לה (שניים במעלה ההר ושניים מדרום), סמטאות ביניהם, ובתים ברצף משני הצדדים -
  // מערכת הבתים המשותפת (city-kit.js): חלולים, ונכנסים אליהם במצב הליכה. בית האכסניה של סוף השלמים (inn-house.js) - אחד מהם, בשדרה, ליד שער חולדה המערבי.
  // בלי זיזין וגזוזטראות, בלי גינות ואילנות (רמב״ם, בית הבחירה ז, יד). המקום, מספר הבתים, הרחובות והצורה - בחירת מודל. השכבה כבויה, ונבנית רק כשמציגים אותה.
  //   tm_irSheni(ctx2, gy): gy(x, z) - גובה הקרקע (משולשי הרשת עצמם). SH.irYerushalayim = { build(), hold(on) - לשלב של הדגמה, houses(), inn - { x, z, FL, Y0, ST } }
  // גובה הקרקע במקום (x, z): המשולש עצמו של רשת השטח (terrain, 20-mount.js), ולא נוסחה - כדי שדבר לא ישקע ולא ירחף. n - מספר המשבצות לצד
  function tm_terrainTri(ctx2, n) {
    let T = null; return (x, z) => {
      if (!T) { const m = ctx2.root.getObjectByName("terrain"); if (!m) return -55; m.updateWorldMatrix(true, false); const P = m.geometry.attributes.position.array, e = m.matrixWorld.elements, W = n + 1; T = { P, W, x0: P[0] + e[12], z0: P[2] + e[14], cx: P[3] - P[0], cz: P[W * 3 + 2] - P[2], y: e[13] }; }
      const u = (x - T.x0) / T.cx, v = (z - T.z0) / T.cz, ix = Math.max(0, Math.min(n - 1, Math.floor(u))), iy = Math.max(0, Math.min(n - 1, Math.floor(v))), fu = u - ix, fv = v - iy, a = iy * T.W + ix, b = a + T.W, Y = (k) => T.P[k * 3 + 1] + T.y;
      return fu + fv <= 1 ? Y(a) + fu * (Y(a + 1) - Y(a)) + fv * (Y(b) - Y(a)) : Y(b + 1) + (1 - fu) * (Y(b) - Y(b + 1)) + (1 - fv) * (Y(a + 1) - Y(b + 1));
    };
  }
  function tm_irSheni(ctx2, gy) {
    const SH = ctx2.shared, M2 = ctx2.M, IR = new Group(), PV = 0.14; IR.name = "irYerushalayim"; IR.visible = false; IR.userData.noWarp = true; ctx2.root.add(IR); ctx2.layers = ctx2.layers || {}; ctx2.layers.irYerushalayim = IR;
    const INN = { x: -23, z: 502.7 }, O = SH.irYerushalayim = { built: false, inn: INN, get on() { return IR.visible; } };
    // הרחובות: [נקודות, חצי רוחב, הצדדים שיש בהם בתים]. הראשון - השדרה
    const ST = [
      { p: [[-122, 525.5], [-92, 512], [-62, 506.8], [-10, 506.8], [110, 506.8], [150, 508.4], [192, 512]], w: 4.1 },
      { p: [[-104, 534.6], [-60, 534], [120, 534], [190, 535]], w: 2.4 }, { p: [[-92, 559], [184, 559]], w: 2.2 },
      { p: [[-112, 480], [-12, 480]], w: 2.2 }, { p: [[12, 480], [98, 480]], w: 2.2 }, { p: [[122, 480], [192, 480]], w: 2.2 },
      { p: [[-108, 456], [-12, 456]], w: 2.0 }, { p: [[12, 456], [98, 456]], w: 2.0 }, { p: [[122, 456], [188, 456]], w: 2.0 }
    ], LANES = [-78, -46, 42, 74, 146], LW = 1.9, LZ = [447, 568];
    const segD = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); };
    const streetGap = (x, z) => { let g = Infinity; for (const S of ST) for (let i = 0; i + 1 < S.p.length; i++) g = Math.min(g, segD(x, z, S.p[i], S.p[i + 1]) - S.w); return g; };
    const RP = SH.chuldaRamp || { xs: [0, 110], zf: 499 };
    const build = () => {
      O.built = true; let q = 90210; const rr = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
      const recs = [], occ = [];   // occ: [x, z, חצי רוחב, חצי עומק, סיבוב]
      const cor = (r) => { const c = Math.cos(r[4]), n = Math.sin(r[4]); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [r[0] + a * r[2] * c + b * r[3] * n, r[1] - a * r[2] * n + b * r[3] * c]); };
      const apart = (A, B) => { const ca = cor(A), cb = cor(B); for (const r of [A, B]) { const c = Math.cos(r[4]), n = Math.sin(r[4]); for (const [ax, az] of [[c, -n], [n, c]]) { let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity; for (const [x, z] of ca) { const d = x * ax + z * az; a0 = Math.min(a0, d); a1 = Math.max(a1, d); } for (const [x, z] of cb) { const d = x * ax + z * az; b0 = Math.min(b0, d); b1 = Math.max(b1, d); } if (a1 <= b0 + 0.02 || b1 <= a0 + 0.02) return true; } } return false; };
      const free = (R) => { const r = Math.hypot(R[2], R[3]); for (const o of occ) if (Math.hypot(o[0] - R[0], o[1] - R[1]) < r + Math.hypot(o[2], o[3]) && !apart(o, R)) return false; return true; };   // OCC_REACH_702: לפי גודלם של שניהם (קודם: מרחק מרכזים עד 18 בלבד, ולכן קצותיו של כבש ארוך לא נבדקו)
      // RAMP_CLEAR_702 (יוני, 28.12.2026, 09:31: ״הגשר של העליה להר הבית נתקע בבתים... וגם אם לא הוא ממש קרוב״): רווח של תשע אמות לפחות משני צדי כל כבש לכל אורכו, וכיכר פתוחה
      // לרגליו - משפת הכבש עד הרחוב שמדרום לשדרה. (הכבש עצמו: 16 אמה, ומעקהו עד 8.6 ממרכזו)
      for (const x of RP.xs) occ.push([x, 440, 17.5, RP.zf - 440, 0], [x, (RP.zf + 531.5) / 2, 17.5, (531.5 - RP.zf) / 2 + 0.2, 0]);
      occ.push([-133, 536, 20, 14, 0]);                                                                                            // המעיין
      occ.push([INN.x, INN.z - 3.05, 5.4, 3.05, 0]);                                                                               // האכסניה
      for (const x of LANES) for (let z = LZ[0]; z < LZ[1]; z += 14) if (!RP.xs.some((r) => Math.abs(r - x) < 14)) occ.push([x, z + 7, LW, 7.1, 0]);   // הסמטאות
      const house = (x, z, w, d, ry) => {
        const c = Math.cos(ry), n = Math.sin(ry), at = (u, v) => gy(x + u * c + v * n, z - u * n + v * c), R = [x, z, w / 2, d / 2, ry]; if (!free(R)) return false;
        for (const [px, pz] of cor(R).concat([[x, z]])) if (streetGap(px, pz) < 0.02) return false;
        const s = (rr() - 0.5) * Math.max(0, w - 3.4), dw = Math.min(1.9, w - 1.35); let lo = Infinity, hiIn = -Infinity, g0 = Infinity, g1 = -Infinity;
        for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) { const u = a / 5 - 0.5, v = b / 5 - 0.5; lo = Math.min(lo, at(u * w, v * d)); hiIn = Math.max(hiIn, at(u * (w - 0.9), v * (d - 0.9))); }
        for (const u of [-0.9, 0, 0.9]) for (const v of [0.1, 0.6, 1.1]) { const y = at(s + u, d / 2 + v) + PV; g0 = Math.min(g0, y); g1 = Math.max(g1, y); }
        const y = Math.max(g1 + 0.07, hiIn + 0.06); if (y - g0 > 1.36) return false;
        const q0 = rr(), two = q0 < 0.34, tri = q0 < 0.055, k = recs.length; occ.push(R);   // CITY_VARY_702: גבהים שונים, ומעט בתים של שלוש קומות
        recs.push({ x, z, ry, w, d, y, base: lo - 0.8, h: tri ? 12.1 + rr() * 0.9 : two ? 8.2 + rr() * 1.8 : 4.95 + rr() * 1.2, seed: k * 37 + 11, door: { s, w: dw, h: 4.0 }, step: y - g0, ali: !two && k % 5 < 2, open: k % 13 === 5 }); return true;
      };
      // שורות הבתים לאורך כל רחוב, משני צדיו: צמודים זה לזה, ומדי פעם מעבר צר
      for (const S of ST) for (const sd of [-1, 1]) for (let i = 0; i + 1 < S.p.length; i++) {
        const [ax, az] = S.p[i], [bx, bz] = S.p[i + 1], L = Math.hypot(bx - ax, bz - az), vx = (bx - ax) / L, vz = (bz - az) / L, nx = vz * sd, nz = -vx * sd;   // sd -1: דרומה, 1: צפונה (הרחובות ממערב למזרח)
        const ry = Math.atan2(-nx, -nz); let s = 0.2;
        const near = S === ST[0] && sd === 1 && Math.abs(az - 506.8) < 0.1 && Math.abs(bz - 506.8) < 0.1;   // הצלע של האכסניה: מן הבית שלה והלאה, כדי שהשורה תהיה רצופה
        const run = (from, dir, max) => { let p = from, fails = 0; while (p < max && fails < 60) { const w = 5.8 + rr() * 3.0, d = 5.7 + rr() * 1.3, m = dir > 0 ? p + w / 2 : -(p + w / 2), off = S.w + 0.08 + d / 2, x = near ? INN.x + m : ax + vx * (p + w / 2) + nx * off, z = near ? 506.8 - off : az + vz * (p + w / 2) + nz * off; if (house(x, z, w, d, ry)) { p += w + 0.02; fails = 0; } else { p += 0.7; fails++; } } };
        if (near) { run(5.42, -1, INN.x - ax); run(5.42, 1, bx - INN.x); } else run(s, 1, L - 0.4);
      }
      O.kit = tm_city(IR, M2, recs, { name: "irHouse", ground: (x, z) => gy(x, z) + PV, camera: ctx2.camera });
      // האכסניה
      const I = tm_innHouse({ H: ctx2.H, M: M2, X: INN.x, Z: INN.z, gy: (x, z) => gy(x, z) + PV - 0.2, alone: true }); IR.add(I.g); Object.assign(INN, { FL: I.FL, Y0: I.Y0, ST: I.ST });
      I.g.traverse((o) => { if (o.isMesh) o.userData.walkNot = true; });
      O.innRec = Object.assign(I.rec, { leaf: null }); tm_citySolid(IR, [I.rec], "irInn", ctx2.camera);
      // הקרקע שבין הבתים: אדמה כבושה, ולא עשב (״ואינה נזרעת ואינה נחרשת״, שם). רשת על פני הקרקע עצמה; שוליה יורדים מתחתיה
      { const X0 = -114, X1 = 196, Z0 = 443, Z1 = 572, NX = 104, NZ = 44, eg = new PlaneGeometry(1, 1, NX, NZ), P = eg.attributes.position, U = eg.attributes.uv; for (let i = 0; i < P.count; i++) { const a = U.getX(i), b = 1 - U.getY(i), x = X0 + a * (X1 - X0), z = Z0 + b * (Z1 - Z0), e = a < 0.001 || a > 0.999 || b < 0.001 || b > 0.999; P.setXYZ(i, x, gy(x, z) + (e ? -0.15 : 0.06), z); U.setXY(i, x * 3.1, z * 3.1); }
        eg.computeVertexNormals(); const nr = eg.attributes.normal; if (nr.getY(500) < 0) { const I2 = eg.index; for (let i = 0; i < I2.count; i += 3) { const t = I2.getX(i); I2.setX(i, I2.getX(i + 1)); I2.setX(i + 1, t); } eg.computeVertexNormals(); }
        // GROUND_SOFT_800 (30.12.2026, כשהבתים נעשו מוצגים תמיד): השוליים של האדמה נראו מן השילוח כקו ישר וחד. עכשיו היא נמוגה אל העשב, בשפה לא ישרה
        { const c4 = new Float32Array(P.count * 4); for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), n = 2.6 * Math.sin(x * 0.21 + 1.7 * Math.sin(z * 0.13)) + 1.9 * Math.sin(z * 0.27 + 1.3 * Math.sin(x * 0.17)), t = Math.max(0, Math.min(1, (Math.min(x - X0, X1 - x, z - Z0, Z1 - z) + n - 4.6) / 9)); c4.set([1, 1, 1, t * t * (3 - 2 * t)], i * 4); } eg.setAttribute("color", new Float32BufferAttribute(c4, 4)); }
        const em = M2.ground.clone(); em.vertexColors = true; em.transparent = true; em.depthWrite = false; em.color.setHex(0xd8c39c); const E2 = new Mesh(eg, em); E2.name = "irGround"; E2.receiveShadow = true; E2.userData.noPick = E2.userData.walkFloor = E2.userData.walkTread = true; IR.add(E2); }
      // הריצוף: סרט לאורך כל רחוב וסמטה, חמש נקודות לרוחבו, על פני הקרקע
      const pos = [], uv = [], idx = [], strip = (P, w, up) => {
        const T = []; for (let i = 0; i + 1 < P.length; i++) { const [ax, az] = P[i], [bx, bz] = P[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 2)); for (let k = 0; k < n; k++) T.push([ax + (bx - ax) * k / n, az + (bz - az) * k / n]); } T.push(P[P.length - 1]);
        const NW = Math.max(6, Math.ceil(w * 2 / 1.5)), b0 = pos.length / 3; T.forEach(([x, z], k) => { const [px, pz] = T[Math.max(0, k - 1)], [qx, qz] = T[Math.min(T.length - 1, k + 1)], l = Math.hypot(qx - px, qz - pz) || 1, tx = (qx - px) / l, tz = (qz - pz) / l;
          for (let j = 0; j <= NW; j++) { const o = (j / NW * 2 - 1) * w, X = x - tz * o, Z = z + tx * o; pos.push(X, gy(X, Z) + up, Z); uv.push(X * 2.2, Z * 2.2); } if (k) for (let j = 0; j < NW; j++) { const a = b0 + (k - 1) * (NW + 1) + j, c = a + NW + 1; idx.push(a, a + 1, c, a + 1, c + 1, c); } });
      };
      for (const S of ST) strip(S.p, S.w + 0.12, PV); for (const x of LANES) strip([[x, LZ[0]], [x, LZ[1]]], LW, PV - 0.035); for (const x of RP.xs) { strip([[x, RP.zf - 2.2], [x, 503]], 17.4, PV - 0.02); strip([[x, 510.6], [x, 532]], 17.4, PV - 0.02); }   // הכיכר
      strip([[-120.5, 525], [-131, 529.4], [-138.5, 531.5]], 2.2, PV - 0.05);   // המשך השדרה אל המעיין, במקום פס הדרך
      const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
      { const nr = g.attributes.normal; for (let i = 0; i < nr.count; i++) if (nr.getY(i) < 0) { nr.setXYZ(i, -nr.getX(i), -nr.getY(i), -nr.getZ(i)); } } const pm = M2.paveFine.clone(); pm.side = DoubleSide; pm.polygonOffset = true; pm.polygonOffsetFactor = pm.polygonOffsetUnits = -4;   // מעל פס הדרך אל השילוח (57-add208.js, ‎-2)
     
      const pave = new Mesh(g, pm); pave.name = "irPaving"; pave.receiveShadow = true; pave.userData.noPick = pave.userData.walkFloor = pave.userData.walkTread = true; IR.add(pave);
      try { people(); } catch (e) { console.warn("[ir] people", e && e.message); }
    };
    // אנשים: עומדים בצדי הרחובות (לא לפני פתח, ולא לפני האכסניה), ושמונה שהולכים לאורך השדרה. מספרם ובגדיהם - בחירת מודל
    const people = () => {
      if (typeof tm_people !== "function") return; const PP = tm_people(ctx2), RB = [0x5a4a36, 0x3e4a58, 0x6a5038, 0x46503a, 0x7a6a50, 0x4a3e34], by = RB.map(() => []);
      const DP = O.kit.doors.map((h) => { const c = Math.cos(h.ry), n = Math.sin(h.ry), v = h.d / 2 + 0.9; return [h.x + h.dr.s * c + v * n, h.z - h.dr.s * n + v * c]; }), byDoor = (x, z) => DP.some(([a, b]) => Math.hypot(a - x, b - z) < 2.1); let k = 0;
      for (const S of ST.slice(0, 5)) for (let i = 0; i + 1 < S.p.length; i++) { const [ax, az] = S.p[i], [bx, bz] = S.p[i + 1], L = Math.hypot(bx - ax, bz - az), vx = (bx - ax) / L, vz = (bz - az) / L; for (let s = 6; s < L - 4; s += 13 + (k % 4) * 3) { const sd = k % 2 ? 1 : -1, o = S.w - 0.95, x = ax + vx * s - vz * o * sd, z = az + vz * s + vx * o * sd; k++; if (byDoor(x, z) || Math.hypot(x - INN.x, z - INN.z) < 11 || RP.xs.some((r) => Math.abs(x - r) < 11 && z < 512)) continue; const yw = Math.atan2(vz * sd, -vx * sd) + (k % 3 - 1) * 0.7; by[k % 6].push([x, z, yw, gy(x, z) + PV]); if (k % 3 === 0) { const x2 = x + Math.sin(yw) * 1.55, z2 = z + Math.cos(yw) * 1.55; if (!byDoor(x2, z2)) by[(k + 1) % 6].push([x2, z2, yw + Math.PI, gy(x2, z2) + PV]); } } }
      by.forEach((pts, i) => { if (pts.length) PP.crowd(IR, pts, { y: pts[0][3], s: 1.4, pose: "stand", kind: "worker", robe: RB[i], tone: (j) => (j + i) % 4, name: "irStreetMen" }); });
      IR.traverse((o) => { if (o.isMesh && o.userData.walkFloor == null && !o.userData.walkNot && /irStreetMen/.test((o.name || "") + (o.parent && o.parent.name || ""))) { o.userData.walkFloor = true; o.userData.walkBarrier = true; } });
      tm_cityWalkers(ctx2, { kit: tm_figKit(ctx2, SH.priestKit, IR), G: IR, pts: ST[0].p, y: (x, z) => gy(x, z) + PV, n: 10, lanes: [1.7, 2.3, 1.1], robes: RB, center: [35, 508], name: "irWalker", busy: false });
    };
    O.build = () => { if (O.built) return; try { build(); } catch (e) { console.warn("[ir] build", e && (e.stack || e.message)); O.err = String(e && e.stack || e).slice(0, 400); } };
    O.houses = () => (O.kit ? O.kit.doors : []);
    let held = null; O.hold = (on) => { if (on) { O.build(); if (held == null) held = IR.visible; IR.visible = true; } else if (held != null) { IR.visible = held; held = null; } };   // לשלב של הדגמה: מוצגת, ואחריו - כמו שהייתה
    // VIEW_IR_702: כל עוד העיר מוצגת, גבולות המבט (90-entry.js ent_view: רצועה סביב הר הבית) כוללים גם אותה, והעין רשאית לרדת עד הרחובות; וכשהיא כבה - חוזרים. בלי זה
    // אחרי התעופה אל העיר כל גרירה החזירה את המבט אל הר הבית. (כמו עיר דוד בבית ראשון, WALK_CITY_N7)
    let vl = null, low0; const LOW = -54.5, limits = (on) => { const VL = SH.viewLimits; if (!VL) return; try {
      if (on && !vl) { vl = VL.get(); for (const p of [[-124, -56, 574], [194, -56, 574], [-124, -56, 440]]) VL.include(p); VL.set({ R0: VL.get().R }); low0 = SH.camLow; if (!(typeof low0 === "number" && low0 <= LOW)) SH.camLow = LOW; }
      else if (!on && vl) { VL.set(vl); vl = null; if (SH.camLow === LOW) { if (low0 === undefined) delete SH.camLow; else SH.camLow = low0; } }
    } catch (_) {} };
    ctx2.animated.push((ms) => { if (!!vl !== (IR.visible && held == null)) limits(IR.visible && held == null); if (SH.shiloachPath && SH.shiloachPath.visible === IR.visible) SH.shiloachPath.visible = !IR.visible; if (!IR.visible) return; if (!O.built) O.build(); tm_cityFrame(ctx2, ms); });
    (SH.modelButtons || (SH.modelButtons = [])).push({ id: "ir-yerushalayim", label: "הצג את בתי ירושלים", labelOn: "הסתר את בתי ירושלים", get maxDist() { return IR.visible ? 120 : 460; },
      title: "רחובות ובתים בירושלים, מדרום להר הבית, לרגלי שערי חולדה. אפשר להיכנס לבתים במצב הליכה. מקומם, מספרם וצורתם - בחירת מודל.",
      anchor: () => [52, -42, 512], get: () => IR.visible, set: (on) => SH.cityToggle.set(on) });
    // נקודת ההתחלה של ההליכה מן המקום שבתפריט (אותם tg ו־cam שם): בכיכר שלרגלי הכבש המערבי, מול הכבש
    try { (SH.flyPoints = SH.flyPoints || {}).irYerushalayim = { pos: [-47, -20, 566], target: [4, -46, 496], walk: [-9, 512, Math.atan2(9, -20)] }; } catch (_) {}
    // CITY_SWITCH_702 (יוני, 28.12.2026, 09:32: ״תשאיר את הבתים האלו גם כמתג - ירושלים + מצב הליכה״): המתג שבתפריט (70-ui.slots.js) ושבתיבת ההליכה (shared/90-entry.js)
    // CITY_ON_800 (יוני, 30.12.2026, 14:00: ״אתה בטוח שזה מאט?״; 14:12, על ״שיהיו מוצגים מלכתחילה?״ - ״650. א״). נמדד: הבתים אינם מוסיפים דבר במבט הכללי, בהיכל ובמזבח, ארבעה אחוזים בהר
    // הבית, ועד שלושים ושניים מעל שערי חולדה. לכן הם מוצגים; ומי שכיבה אותם - זה נזכר לפעם הבאה (tm.city.off)
    SH.cityToggle = { label: "בתי ירושלים", walk: "להציג את בתי ירושלים", box: [-124, 194, 440, 574], title: "הבתים והרחובות של ירושלים, מדרום להר הבית", get: () => IR.visible, free: (x, z) => (IR.visible ? tm_cityFree(O.houses().concat(O.innRec || []), x, z) : null), set: (on) => { if (on) O.build(); if (ctx2.ui && typeof ctx2.ui.setLayer === "function") ctx2.ui.setLayer("irYerushalayim", !!on); else IR.visible = !!on; try { if (on) localStorage.removeItem("tm.city.off"); else localStorage.setItem("tm.city.off", "1"); } catch (_) {} if (ctx2.requestRender) ctx2.requestRender(); } };
    { let off = false; try { off = localStorage.getItem("tm.city.off") === "1"; } catch (_) {} if (!off) { O.build(); IR.visible = true; } }   // CITY_ON_800
    ctx2.labels.push({ text: "ירושלים — בתים ורחובות, מדרום להר הבית", x: 52, y: -36, z: 512, size: 3.4, layer: "irYerushalayim", far: 700 });
    return O;
  }
  // ===== IR_SHENI_702 END
