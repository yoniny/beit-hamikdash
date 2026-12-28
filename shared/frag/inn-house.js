  // HOUSES: sheni
  // ===== INN_HOUSE_702 (shared/frag/inn-house.js) - בית האכסניה שבירושלים, לסוף הדגמת השלמים (55-tamid.js, השלב shlH). יוני, 28.12.2026, על השאלה ״האם להראות גם דמות
  // של בעל הבית שמקבל את העור?״ - ״כן״. יומא יב.: ״אין משכירין בתים בירושלים לפי שאינה שלהן... לפיכך, עורות קדשים — בעלי אושפיזכנין נוטלין אותן בזרוע״; ריטב״א שם:
  // ״משום שכר מטות״ - ולכן נראות בפנים המטות. ״שמע מינה, אורח ארעא למישבק איניש גולפא ומשכא לאושפיזיה״ (רש״י: ״גולפא - קנקן של חרס״) - והקנקן עומד ליד הפתח.
  // שלושה בתים בשורה על הדרך שיוצאת מרגלי הכבש של שער חולדה המערבי; האמצעי - האכסניה, ואפשר לראות לתוכה. בלי זיזין וגזוזטראות אל הרחוב (רמב״ם, בית הבחירה ז, יד),
  // מעקה עשרה טפחים בראש הגג, ומזוזה בימין הנכנס, בטפח החיצון, בתחילת השליש העליון. המקום, המידות, הצורה והכלים - בחירת מודל.
  // עכשיו האכסניה היא אחד מן הבתים שבשדרה (ir-sheni.js): alone - בלי שני השכנים ובלי הרחוב, שהם שם של הערכה.
  //   tm_innHouse({ H, M, X, Z, gy, alone }) -> { g, FL, Y0, ST, rec }: X - אמצע הפתח; Z - פני החזית (פונה דרומה); gy(x, z) - גובה הקרקע; FL - רצפת הבית; rec - הבית לקירות ההליכה (tm_citySolid)
  function tm_innHouse(o) {
    const { H, M, X, Z, gy, alone } = o, G = new Group(), tmp = new Group(), T = 0.9, DP = 6.1, DW = 1.15, DH = 4.5, WH = 6.6, PAR = 1.7;
    G.name = "innHouse"; G.userData.noWarp = true;
    const LH = 0.2, Y0 = gy(X, Z + 0.5) + LH;                                            // הרחוב לפני הפתח
    let top = -1e9; for (const x of [-5, 0, 5]) for (const z of [-DP + T, -DP / 2, 0]) top = Math.max(top, gy(X + x, Z + z));
    const FL = Math.max(Y0 + 0.3, top + 0.06), ST = (FL - Y0) / 2;
    const std = (c, q) => new MeshStandardMaterial(Object.assign({ color: c, roughness: 0.92 }, q || {}));
    const mPl = std(0x8f7f63, { emissive: 0x2a1c0c, emissiveIntensity: 0.35 }), mDark = std(0x1d1712, { roughness: 1 }), mClay = std(0xa8623e, { roughness: 0.85 }), mClay2 = std(0x8f5232, { roughness: 0.85 });
    const mWool = std(0x4c5f7c), mLin = std(0xe4dac4), mRed = std(0x8a3a2a), mStraw = std(0xc7a866), mMz = std(0x7a5a32, { roughness: 0.55, metalness: 0.25 }), mIron = std(0x57504a, { metalness: 0.6, roughness: 0.5 });
    const mFlame = new MeshBasicMaterial({ color: 0xffc86a });
    for (const [m, c1, c2] of [[mWool, "#4c5f7c", "#d9cfb6"], [mRed, "#8a3a2a", "#d8b878"]]) {   // שמיכות צמר בפסים
      const cv = document.createElement("canvas"); cv.width = 64; cv.height = 64; const c = cv.getContext("2d"); c.fillStyle = c1; c.fillRect(0, 0, 64, 64); c.fillStyle = c2; for (const [y, h] of [[6, 3], [12, 2], [38, 3], [44, 2]]) c.fillRect(0, y, 64, h);
      c.globalAlpha = 0.18; c.fillStyle = "#000"; for (let y = 0; y < 64; y += 2) c.fillRect(0, y, 64, 1); const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(1, 1.2); m.map = t; m.color.set(0xffffff);
    }
    // (אבני הגזית של ההר גדולות מבית; כאן אותה אבן, במידה של שאר בתי העיר)
    const small = (m) => { const u = m.geometry.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * tm_CITY.K, u.getY(i) * tm_CITY.K); return m; };
    const bx = (w, h, d, mat, x, y, z) => { const m = H.box(tmp, w, h, d, mat, X + x, y, Z + z); return mat === M.stone ? small(m) : m; }, mesh = (geo, mat, x, y, z) => { const m = new Mesh(geo, mat); m.position.set(X + x, y, Z + z); tmp.add(m); return m; };
    // כותל החזית, ובו הפתחים: פוליגון עם חורים, בעובי הכותל; המרקם במידת העולם
    const front = (x0, x1, h, holes, y0) => {
      const s = new Shape(); s.moveTo(x0, -2.2); s.lineTo(x1, -2.2); s.lineTo(x1, h); s.lineTo(x0, h); s.closePath();
      for (const [a, b, c, d] of holes) { const q = new Path(); q.moveTo(a, c); q.lineTo(a, d); q.lineTo(b, d); q.lineTo(b, c); q.closePath(); s.holes.push(q); }
      small(mesh(new ExtrudeGeometry(s, { depth: T, bevelEnabled: false }).translate(0, 0, -T), M.stone, 0, y0, 0));
    };
    // דלת עץ: קרשים, שלושה קורות רוחב וטבעת של ברזל. בקבוצה משלה, כדי שתסתובב על צירה
    const leaf = (w, h) => {
      const D = new Group(), n = Math.round(w / 0.36), q = w / n;
      for (let i = 0; i < n; i++) H.box(D, q - 0.02, h, 0.12, M.cedar, (i + 0.5) * q, 0, 0);
      for (const y of [0.35, h * 0.5, h - 0.6]) H.box(D, w - 0.08, 0.24, 0.07, M.cedar, w / 2, y, 0.09);
      const r = new Mesh(new TorusGeometry(0.11, 0.022, 6, 16), mIron); r.position.set(w - 0.26, h * 0.46, 0.15); D.add(r); return D;
    };
    // מסגרת אבן מסותתת לפתח, שקועה מעט בכותל - אינה בולטת אל הרחוב; ומזוזה בימין הנכנס (הנכנס פונה צפונה - ימינו מזרח)
    const frame = (cx, hw, h, y0) => {
      for (const s of [-1, 1]) bx(0.26, h, 0.62, M.stoneSmooth, cx + s * (hw - 0.13), y0, -0.13 - 0.31);
      bx(2 * hw, 0.42, 0.62, M.stoneSmooth, cx, y0 + h - 0.42, -0.13 - 0.31);
      bx(0.08, 0.44, 0.09, mMz, cx + hw - 0.26 - 0.04, y0 + (h - 0.42) * 2 / 3, -0.13 - 0.06);
    };
    const windowIn = (cx, w, y, h, y0) => { for (const k of [-0.25, 0.25]) bx(0.07, h, 0.07, M.cedar, cx + k * w, y0 + y, -0.42); for (const k of [0.33, 0.67]) bx(w, 0.07, 0.07, M.cedar, cx, y0 + y + h * k, -0.4); };
    // בית: x0..x1, גובה הכותל עד הגג, המעקה מעליו
    const house = (x0, x1, h, doorX, open, y0, wins) => {
      const hw = open ? DW : 1.02, dh = open ? DH : 4.2, c = (x0 + x1) / 2, w = x1 - x0;
      front(x0, x1, h + PAR, [[doorX - hw, doorX + hw, 0, dh], ...wins.map(([wx, wy, ww, wh]) => [wx - ww / 2, wx + ww / 2, wy, wy + wh])], y0);
      for (const s of [-1, 1]) bx(T, h + PAR + 2.2, DP - T, M.stone, s < 0 ? x0 + T / 2 : x1 - T / 2, y0 - 2.2, -T - (DP - T) / 2);
      bx(w - 2 * T, h + PAR + 2.2, T, M.stone, c, y0 - 2.2, -DP + T / 2);
      bx(w - 2 * T, 0.5, DP - 2 * T, M.plaster, c, y0 + h - 0.05, -DP / 2);         // הגג השטוח
      frame(doorX, hw, dh, y0);
      for (const [wx, wy, ww, wh] of wins) windowIn(wx, ww, wy, wh, y0);
      if (!open) {
        const D = leaf(2 * hw - 0.52, dh - 0.42); D.position.set(X + doorX - hw + 0.26, y0, Z - 0.55); tmp.add(D);
        bx(w - 2 * T, h, 0.1, mDark, c, y0, -T - 0.06);                             // חושך מאחורי החלונות
      }
    };
    if (!alone) house(-14.8, -5.4, 5.7, -9.6, false, gy(X - 9.6, Z + 0.4) + LH + 0.05, [[-12.6, 3.6, 0.8, 1.1], [-7.0, 3.6, 0.8, 1.1]]);
    house(-5.4, 5.4, WH, 0, true, FL, [[-3.4, 4.7, 0.85, 1.2], [3.4, 4.7, 0.85, 1.2]]);
    if (!alone) house(5.4, 10.6, 7.9, 8.0, false, gy(X + 8, Z + 0.4) + LH + 0.05, [[6.9, 5.9, 0.7, 1.1], [9.1, 5.9, 0.7, 1.1]]);
    // האכסניה מבפנים: טיח, רצפה, קורות, שתי מטות מוצעות, שולחן קטן ונר, כדים, וקולב
    const xi = 5.4 - T, zi = -DP + T, zf = -T;
    bx(2 * xi, 0.3, -zi, M.paveFine, 0, FL - 0.3, zi / 2);
    bx(2 * xi, WH, 0.05, mPl, 0, FL, zi + 0.03); for (const s of [-1, 1]) bx(0.05, WH, zf - zi, mPl, s * (xi - 0.03), FL, (zi + zf) / 2);
    for (const s of [-1, 1]) bx(xi - DW, WH, 0.04, mPl, s * (DW + (xi - DW) / 2), FL, zf - 0.03);
    for (let k = -3; k <= 3; k++) bx(0.3, 0.32, zf - zi, M.cedar, k * 1.25, FL + WH - 0.4, (zi + zf) / 2);
    const bed = (cx, cz, len, wd, along, blanket) => {   // along "x" / "z"; הראש בצד ה־+
      const q = new Group(), b2 = (w, h, d, mat, x, y, z) => H.box(q, w, h, d, mat, x, y, z);
      for (const a of [-1, 1]) for (const b of [-1, 1]) q.add(new Mesh(tm_vkPost(0.17, a > 0 ? 1.45 : 1.0), M.cedar).translateX(a * (len / 2 - 0.09)).translateZ(b * (wd / 2 - 0.09)));
      for (const b of [-1, 1]) b2(len - 0.3, 0.2, 0.12, M.cedar, 0, 0.55, b * (wd / 2 - 0.09)); for (const a of [-1, 1]) b2(0.12, 0.2, wd - 0.3, M.cedar, a * (len / 2 - 0.09), 0.55, 0);
      b2(0.08, 0.5, wd - 0.3, M.cedar, len / 2 - 0.09, 0.85, 0);
      const soft = (w, h, d, mat, x, y, z) => { const m = new Mesh(tm_vkBox(w, d, 0.14, [[0.1, 0], [0.02, h * 0.3], [0, h * 0.55], [0.05, h * 0.86], [0.2, h]], { grain: true }), mat); m.position.set(x, y, z); q.add(m); };
      soft(len - 0.22, 0.24, wd - 0.2, mLin, 0, 0.72, 0); soft(len * 0.62, 0.1, wd - 0.06, blanket, -len * 0.17, 0.92, 0); soft(0.62, 0.22, wd - 0.42, mLin, len / 2 - 0.5, 0.95, 0);
      q.position.set(X + cx, FL, Z + cz); if (along === "z") q.rotation.y = Math.PI / 2; tmp.add(q);
    };
    bed(xi - 0.95, (zi + zf) / 2 - 0.1, 3.7, 1.55, "z", mWool); bed(0.55, zi + 0.95, 3.5, 1.5, "x", mRed);
    { const t = new Group(); t.position.set(X - 1.9, FL, Z + zi + 0.75); t.add(new Mesh(tm_vkTop(1.1, 0.12, 0.8).translate(0, 1.5, 0), M.cedar)); for (const a of [-1, 1]) for (const b of [-1, 1]) t.add(new Mesh(tm_vkPost(0.12, 1.5), M.cedar).translateX(a * 0.42).translateZ(b * 0.28));
      const lamp = new Mesh(tm_vkLathe([[0.02, 0], [0.09, 0], [0.14, 0.045], [0.12, 0.09], [0.05, 0.1], [0.04, 0.085]], 16), mClay2); lamp.position.set(0, 1.63, 0); t.add(lamp); const f = new Mesh(new SphereGeometry(0.035, 8, 8).scale(1, 2.1, 1), mFlame); f.position.set(0.12, 1.8, 0); t.add(f); tmp.add(t); }
    // קנקן של חרס, עם שתי ידיות (״גולפא״), ליד הפתח; ועוד אחד נמוך ממנו. וספסל אבן מלא
    const jug = (k, mat, x, z, y) => {
      const q = new Group(), P = [[0.02, 0], [0.13, 0], [0.16, 0.05], [0.27, 0.26], [0.33, 0.5], [0.31, 0.72], [0.2, 0.9], [0.115, 1.0], [0.1, 1.12], [0.135, 1.2], [0.14, 1.235], [0.1, 1.23], [0.075, 1.12], [0.06, 0.9]];
      q.add(new Mesh(tm_vkLathe(P, 28), mat)); for (const s of [-1, 1]) q.add(new Mesh(tm_vkTube([[s * 0.1, 1.13, 0], [s * 0.23, 1.14, 0], [s * 0.29, 1.03, 0], [s * 0.27, 0.86, 0], [s * 0.24, 0.8, 0]].map((p) => new Vector3(...p)), 0.026), mat));
      q.scale.setScalar(k); q.position.set(X + x, y, Z + z); q.rotation.y = 0.5 * x; tmp.add(q);
    };
    const lane = (x, z) => gy(x, z) + LH;
    jug(1.0, mClay, -1.95, 0.5, lane(X - 1.95, Z + 0.5)); jug(0.72, mClay2, -2.6, 0.42, lane(X - 2.6, Z + 0.42));
    bx(2.5, 0.95 + 0.4, 0.8, M.stoneSmooth, 3.4, lane(X + 3.4, Z + 0.4) - 0.4, 0.4);
    // שתי מעלות אל הפתח: אחת ברחוב, והשנייה - הסף
    bx(2.9, ST + 0.5, 0.62, M.stoneSmooth, 0, Y0 - 0.5, 0.31); bx(2 * DW, 0.4, T + 0.02, M.stoneSmooth, 0, FL - 0.4, -T / 2);
    { const D = leaf(2 * DW - 0.52, DH - 0.42); D.position.set(X - DW + 0.26, FL, Z - 0.8); D.rotation.y = 1.72; tmp.add(D); }   // הדלת פתוחה פנימה, על צירה המערבי - המזוזה שבמזרח גלויה
    har_merge(G, tmp);
    // הרחוב: ריצוף אבן שהולך אחרי הקרקע
    if (!alone) { const X0 = -17, X1 = 19, D = 8.4, NX = 12, NZ = 4, g = new PlaneGeometry(X1 - X0, D, NX, NZ).rotateX(-Math.PI / 2), P = g.attributes.position, uv = g.attributes.uv;
      for (let i = 0; i < P.count; i++) { const x = X + P.getX(i) + (X0 + X1) / 2, z = Z + P.getZ(i) + D / 2 - 0.05, e = P.getZ(i) > D / 2 - 0.1 || Math.abs(P.getX(i)) > (X1 - X0) / 2 - 0.1; P.setXYZ(i, x, gy(x, z) + (e ? -0.12 : LH), z); uv.setXY(i, x * 2.2, z * 2.2); }
      g.computeVertexNormals(); const m = new Mesh(g, M.paveFine); m.receiveShadow = true; m.userData.noPick = true; m.name = "innLane"; G.add(m); }
    G.traverse((m) => { if (m.isMesh) { m.userData.noPick = true; } });
    // הבית לקירות ההליכה: אותן מידות, אותו פתח, והמטות והשולחן שבפנים
    const rec = { x: X, z: Z - DP / 2, ry: 0, w: 10.8, d: DP, T, y: FL, base: FL - 2.2, h: WH, par: PAR, seed: 1, door: { s: 0, w: 2 * DW, h: DH }, step: FL - Y0, steps: [[Y0 + ST, DP / 2, DP / 2 + 0.62, Y0 - 0.5]],
      dr: { s: 0, s0: -DW, s1: DW, a: -DW + 0.26, b: DW - 0.26, y0: FL, y1: FL + DH - 0.42, yt: FL + DH, yC: FL + WH - 0.05, T }, room: [["bed", xi - 0.95, (zi + zf) / 2 - 0.1 + DP / 2, 0.78, 1.85], ["bed", 0.55, zi + 0.95 + DP / 2, 1.75, 0.75], ["table", -1.9, zi + 0.75 + DP / 2, 0.55, 0.4]] };
    return { g: G, FL, Y0, ST, lane, rec };
  }
