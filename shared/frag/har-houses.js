  // קטע משותף לשני הבתים: בית הכנסת ובית המדרש שבהר הבית (src/59-parallels.js, sheni/src/20-mount.js). קורא: har_house(C, name, X, Z, W, D, HH, text, kind)
  //   C = { ctx, H (עוזרי הבנייה), M (החומרים), g (הקבוצה), y0 (גובה הר הבית) }; kind: "syn" - בית כנסת, "midrash" - בית מדרש
  // SYNAGOGUE_B2, MIDRASH_B2 (הכרעות יוני 52 ו־71, 22.11.2026): יומא ז, א ״חזן הכנסת נוטל ספר תורה ונותנו לראש הכנסת״, ורש״י יומא סח: ״בית הכנסת - היה סמוך לעזרה בהר
  // הבית״; תוספתא חגיגה ב, ד ״נכנסין לבית המדרש שבהר הבית״. מקומם, מידותיהם וצורתם - בחירת מודל
  // SYN_FACE_702 (דיווח, 25.12.2026: ״בבית הכנסת שבהר הבית וכן בבית המדרש, כיוון הישיבה של המתפללים הוא לצד דרום כשגבם לעזרה, הרי התפילה צריכה להיות לכיוון קודש
  // הקדשים״; ושניים מ־29.11.2026: ״בבית כנסת אין עמוד לחזן... וכן אין שמה ארון קודש ובימה״, ״יש ספרים... והרי בזמנם לא היו ספרים חוץ מספרי התורה״). עכשיו:
  // בית הכנסת - לפי הרמב״ם, תפילה יא, ב–ד (מן התוספתא, מגילה ג): הפתח במזרח; ההיכל, שבו ספר התורה, בכותל שמתפללים כנגדו - במערב, כנגד קודש הקדשים; הבימה באמצע
  //   הבית; התיבה לפני ההיכל, אחוריה אליו ופניה לעם; הזקנים יושבים לפני ההיכל ופניהם לעם; וכל העם שורה אחרי שורה, פניהם אל הקודש, אל הזקנים ואל התיבה.
  // בית המדרש - ראש הישיבה בצפון, וגבו לעזרה, כזקנים; התלמידים פונים אליו ואל הקודש; הפתח בדרום, לצד הבאים משערי חולדה.
  // ובשניהם - מגילות, ולא ספרים כרוכים. מה שאין לו מקור - המידות, הצורות, מספר המקומות, הפתח של בית המדרש - בחירת מודל
  function har_merge(SY, tmp) {   // איחוד לפי החומר
    tmp.updateMatrixWorld(true);
    const byMat = new Map();
    tmp.traverse((o) => { if (o.isMesh) { if (!byMat.has(o.material)) byMat.set(o.material, []); byMat.get(o.material).push((o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld)); } });
    for (const [mat, list] of byMat) { const m = new Mesh(mergeGeometries(list), mat); m.castShadow = m.receiveShadow = true; m.userData.noPick = true; SY.add(m); }
  }
  function har_mats(M) {
    if (har_mats.m && har_mats.k === M) return har_mats.m;
    har_mats.k = M;
    return (har_mats.m = {
      wd: M.cedar, wd2: new MeshStandardMaterial({ color: 0x6a4a2c, roughness: 0.8 }), cloth: new MeshStandardMaterial({ color: 0x7a2a22, roughness: 0.92 }),
      blue: new MeshStandardMaterial({ color: 0x2b3a78, roughness: 0.9 }), brass: new MeshStandardMaterial({ color: 0xb8923a, roughness: 0.4, metalness: 0.5 }),
      paper: new MeshStandardMaterial({ color: 0xeee6cf, roughness: 0.8 }), rod: new MeshStandardMaterial({ color: 0x3e2a18, roughness: 0.7 })
    });
  }
  // מגילה פתוחה על שולחן: היריעה, ומשני צדיה הגלילים. ax "x" - הגלילים לאורך x
  function har_openScroll(tmp, H, q, x, y, z, w, d, ax) {
    H.box(tmp, w, 0.035, d, q.paper, x, y, z);
    for (const s of [-1, 1]) {
      const roll = new Mesh(new CylinderGeometry(0.085, 0.085, (ax === "x" ? w : d) - 0.04, 10), q.paper), rod = new Mesh(new CylinderGeometry(0.03, 0.03, (ax === "x" ? w : d) + 0.26, 8), q.rod);
      for (const m of [roll, rod]) { if (ax === "x") { m.rotation.z = Math.PI / 2; m.position.set(x, y + 0.09, z + s * d / 2); } else { m.rotation.x = Math.PI / 2; m.position.set(x + s * w / 2, y + 0.09, z); } tmp.add(m); }
    }
  }
  function har_synagogue(C, SY, X, Z, W, D) {
    const { H, M, y0 } = C, q = har_mats(M), tmp = new Group(), FL = y0 + 0.22;
    const bx = (w, h, d, mat, x, y, z) => H.box(tmp, w, h, d, mat, X + x, y, Z + z), xw = -(W / 2 - 1.2);   // xw - פני הכותל המערבי, מבפנים
    // ההיכל, על שתי מעלות, באמצע הכותל המערבי: ארון עץ, שתי דלתות ולפניהן פרוכת, ומעליו כרכוב
    bx(2.6, 0.3, 5.0, M.stoneSmooth, xw + 1.3, FL, 0); bx(1.9, 0.3, 4.2, M.stoneSmooth, xw + 0.95, FL + 0.3, 0);
    const HF = FL + 0.6;
    bx(1.15, 0.35, 3.1, q.wd2, xw + 0.58, HF, 0); bx(1.05, 4.6, 0.3, q.wd, xw + 0.53, HF + 0.35, -1.4); bx(1.05, 4.6, 0.3, q.wd, xw + 0.53, HF + 0.35, 1.4); bx(0.8, 4.6, 2.6, q.wd2, xw + 0.4, HF + 0.35, 0);
    bx(1.25, 0.3, 3.4, q.wd2, xw + 0.63, HF + 4.95, 0); bx(1.1, 0.55, 2.4, q.wd, xw + 0.55, HF + 5.25, 0); bx(0.95, 0.4, 1.3, q.wd, xw + 0.48, HF + 5.8, 0);
    for (const s of [-1, 1]) { bx(0.06, 4.1, 1.22, q.wd, xw + 0.84, HF + 0.5, s * 0.63); bx(0.05, 1.7, 0.86, q.wd2, xw + 0.88, HF + 0.75, s * 0.63); bx(0.05, 1.5, 0.86, q.wd2, xw + 0.88, HF + 2.75, s * 0.63); }
    bx(0.08, 0.08, 2.9, q.brass, xw + 1.02, HF + 4.72, 0);
    for (const s of [-1, 1]) { bx(0.07, 4.0, 0.62, q.blue, xw + 1.02, HF + 0.72, s * 1.06); bx(0.08, 0.14, 0.62, q.brass, xw + 1.025, HF + 0.72, s * 1.06); }   // הפרוכת, פתוחה לשני הצדדים
    // הזקנים: ספסל משני צדי ההיכל, גבו אל הכותל, פניהם אל העם
    for (const s of [-1, 1]) { bx(1.5, 0.3, 3.9, M.stoneSmooth, xw + 0.75, FL, s * (D / 2 - 1.2 - 1.95)); bx(0.75, 0.12, 3.6, q.wd, xw + 0.5, FL + 1.1, s * (D / 2 - 1.2 - 1.95)); bx(0.1, 1.5, 3.6, q.wd2, xw + 0.08, FL + 1.1, s * (D / 2 - 1.2 - 1.95)); for (const e of [-1, 0, 1]) bx(0.65, 0.8, 0.12, q.wd2, xw + 0.5, FL + 0.3, s * (D / 2 - 1.2 - 1.95) + e * 1.7); }
    // התיבה: לפני ההיכל, על הארץ, ומפה עליה; ומקום שליח הציבור ממזרח לה, על הארץ (מחצלת)
    const TX = xw + 4.1;
    bx(0.95, 2.0, 1.7, q.wd2, TX, FL, 0); bx(1.05, 0.1, 1.85, q.wd, TX, FL + 2.0, 0); bx(1.07, 0.5, 1.2, q.cloth, TX, FL + 1.62, 0); bx(1.0, 0.03, 1.2, q.cloth, TX, FL + 2.1, 0);
    bx(1.5, 0.03, 1.9, q.cloth, TX + 1.5, FL, 0);
    // הבימה באמצע הבית: שתי מעלות ממזרח ושתיים ממערב, מעקה מצפון ומדרום, ועליה שולחן וספר התורה
    const BX = 0.6, BH = 0.9;
    bx(3.2, BH, 3.2, M.stoneSmooth, BX, FL, 0); for (const s of [-1, 1]) { bx(0.5, 0.6, 1.8, M.stoneSmooth, BX + s * 1.85, FL, 0); bx(0.5, 0.3, 1.8, M.stoneSmooth, BX + s * 2.35, FL, 0); }
    for (const s of [-1, 1]) { bx(3.1, 0.12, 0.12, q.wd, BX, FL + BH + 1.35, s * 1.5); for (const e of [-1.45, -0.5, 0.5, 1.45]) bx(0.12, 1.35, 0.12, q.wd2, BX + e, FL + BH, s * 1.5); }
    bx(1.15, 1.5, 1.9, q.wd2, BX - 0.35, FL + BH, 0); bx(1.35, 0.12, 2.15, q.wd, BX - 0.35, FL + BH + 1.5, 0); bx(1.37, 0.34, 2.17, q.blue, BX - 0.35, FL + BH + 1.3, 0);
    har_openScroll(tmp, H, q, X + BX - 0.35, FL + BH + 1.63, Z, 0.85, 1.1, "x");
    // כל העם: שש שורות משני צדי הדרך שבאמצע, פניהם מערבה; לפני כל שורה שולחן (בקשת יוני, 24.11.2026: ״הוספת ספסלים ושלחנות״), בלי ספרים
    const L = 3.9, zc = 2.45 + L / 2;
    for (const s of [-1, 1]) for (let k = 0; k < 6; k++) {
      const cr = -5.1 + k * 2.8, b = cr + 1.0, t = cr - 0.2;
      bx(0.7, 0.12, L, q.wd, b, FL + 0.78, s * zc); for (const e of [-1, 1]) bx(0.6, 0.78, 0.12, q.wd2, b, FL, s * zc + e * (L / 2 - 0.3)); bx(0.06, 0.1, L, q.wd2, b - 0.32, FL + 0.5, s * zc);
      bx(1.15, 0.12, L, q.wd, t, FL + 1.38, s * zc); for (const e of [-1, 1]) bx(0.95, 1.38, 0.14, q.wd2, t, FL, s * zc + e * (L / 2 - 0.3)); bx(0.08, 0.12, L - 0.6, q.wd2, t, FL + 1.0, s * zc);
    }
    har_merge(SY, tmp);
  }
  // בית המדרש (MIDRASH_FURNISH_N13, יוני 24.11.2026: ספסלים ושולחנות לתלמידים, ארונות ספרים, ומקום מיוחד לראש הישיבה): הכול כמו שהיה, והבית הפוך - המקום המיוחד
  // בצפון, הפתח בדרום. כל חפץ נרשם ב־items (שם, תיבה) - לבדיקה שאין חפץ בתוך חפץ
  function har_midrash(C, SY, X, Z, items) {
    const { H, M, y0 } = C, q = har_mats(M), tmp = new Group(), FL = y0 + 0.22, S = -1;   // S - הצד: z במידות הישנות (ראש הישיבה בדרום) מתהפך
    const reg = (name, cx, cz, sx, sz, yb, yt) => items.push({ name, x0: X + cx - sx / 2, x1: X + cx + sx / 2, z0: Z + S * cz - sz / 2, z1: Z + S * cz + sz / 2, y0: yb, y1: yt });
    const bx = (w, h, d, mat, x, y, z) => H.box(tmp, w, h, d, mat, X + x, y, Z + S * z);
    const cyl = (r0, r1, h, mat, x, y, z, seg = 10) => { const m = new Mesh(new CylinderGeometry(r0, r1, h, seg), mat); m.position.set(X + x, y + h / 2, Z + S * z); tmp.add(m); return m; };
    // (א) שורות התלמידים: שני טורים, שלוש שורות בכל אחד - ספסל, ולפניו שולחן ארוך ועליו מגילות; פניהם אל ראש הישיבה
    const ROWS = [-3.6, -0.9, 1.8], TL = 5.6;
    for (const sx of [-1, 1]) for (const zc of ROWS) {
      const cx = sx * 4.7, bz = zc - 1.0, tz = zc + 0.2;
      bx(TL, 0.12, 0.7, q.wd, cx, FL + 0.78, bz);
      for (const e of [-1, 1]) bx(0.12, 0.78, 0.6, q.wd2, cx + e * (TL / 2 - 0.35), FL, bz);
      bx(TL, 0.1, 0.06, q.wd2, cx, FL + 0.5, bz + 0.32);
      reg("bench", cx, bz, TL, 0.7, FL, FL + 0.9);
      bx(TL, 0.12, 1.3, q.wd, cx, FL + 1.38, tz);
      for (const e of [-1, 1]) bx(0.14, 1.38, 1.1, q.wd2, cx + e * (TL / 2 - 0.35), FL, tz);
      bx(TL - 0.7, 0.12, 0.08, q.wd2, cx, FL + 1.0, tz);
      for (let k = -1; k <= 1; k++) har_openScroll(tmp, H, q, X + cx + k * 1.7, FL + 1.5, Z + S * (tz - 0.1), 0.85, 0.6, "z");
      reg("table", cx, tz, TL, 1.3, FL, FL + 1.5 + 0.18);
    }
    // (ג) מקומו של ראש הישיבה: במה (שישים מאיות אמה) ומעלה לפניה, שטיח, כסא מכובד, שולחן עיון, שתי מנורות, ויריעה על הכותל שמאחוריו
    const PT = FL + 0.6;
    bx(7.2, 0.6, 3.0, M.stoneSmooth, 0, FL, 4.9); reg("platform", 0, 4.9, 7.2, 3.0, FL, PT);
    bx(5.4, 0.3, 0.45, M.stoneSmooth, 0, FL, 3.2); reg("step", 0, 3.2, 5.4, 0.45, FL, FL + 0.3);
    bx(4.6, 0.03, 2.4, q.cloth, 0, PT, 4.9);
    const CZ = 5.45;
    bx(1.7, 0.14, 1.4, q.wd2, 0, PT + 0.95, CZ); bx(1.5, 0.16, 1.2, q.cloth, 0, PT + 1.09, CZ - 0.02);
    for (const ex of [-1, 1]) for (const ez of [-1, 1]) bx(0.16, 0.95, 0.16, q.wd2, ex * 0.75, PT, CZ + ez * 0.58);
    bx(1.7, 2.7, 0.14, q.wd2, 0, PT + 1.09, CZ + 0.68); bx(1.3, 0.9, 0.04, q.cloth, 0, PT + 1.9, CZ + 0.59);
    for (const ex of [-1, 1]) { bx(0.14, 0.12, 1.3, q.wd2, ex * 0.86, PT + 1.75, CZ - 0.02); bx(0.14, 0.66, 0.14, q.wd2, ex * 0.86, PT + 1.09, CZ - 0.58); bx(0.2, 0.34, 0.2, q.brass, ex * 0.84, PT + 3.79, CZ + 0.68); }
    reg("chair", 0, CZ + 0.05, 1.9, 1.5, PT, PT + 4.13);
    const DZ = 4.1;
    bx(2.4, 0.12, 0.9, q.wd, 0, PT + 1.4, DZ);
    for (const ex of [-1, 1]) bx(0.14, 1.4, 0.8, q.wd2, ex * 1.05, PT, DZ);
    har_openScroll(tmp, H, q, X, PT + 1.52, Z + S * DZ, 0.9, 0.55, "z");
    reg("desk", 0, DZ, 2.4, 0.9, PT, PT + 1.7);
    for (const ex of [-1, 1]) { cyl(0.28, 0.34, 0.12, q.brass, ex * 3.1, PT, 4.2); cyl(0.07, 0.07, 3.4, q.brass, ex * 3.1, PT + 0.12, 4.2); cyl(0.3, 0.12, 0.28, q.brass, ex * 3.1, PT + 3.5, 4.2); reg("lamp", ex * 3.1, 4.2, 0.7, 0.7, PT, PT + 3.78); }
    bx(4.6, 4.4, 0.06, q.cloth, 0, FL + 1.2, 6.33); bx(4.9, 0.14, 0.12, q.brass, 0, FL + 5.6, 6.3); bx(4.6, 0.12, 0.08, q.brass, 0, FL + 1.1, 6.32);
    reg("hanging", 0, 6.33, 4.9, 0.14, FL + 1.1, FL + 5.74);
    // (ב) ארונות הספרים: לאורך כותלי המזרח והמערב (ארבעה בכל אחד), ושניים בכל צד של ראש הישיבה; חמישה מדפים, ועליהם מגילות גלולות
    const CASES = [], CD = 0.9, CHT = 4.46, SH = 0.86;
    for (const sx of [-1, 1]) for (const zc of [-4.6, -2.2, 0.2, 2.6]) CASES.push({ ax: "z", cx: sx * 8.9, cz: zc, L: 2.2, sx });
    for (const sx of [-1, 1]) for (const xc of [5.15, 7.2]) CASES.push({ ax: "x", cx: sx * xc, cz: 5.95, L: 1.9, sx });
    const rolls = [];   // [x, y, z, האורך לאורך x?, רדיוס]
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (const c of CASES) {
      const z = c.ax === "z", aw = z ? CD : c.L, ad = z ? c.L : CD, into = z ? -c.sx : -1;   // into - מן הכותל אל החדר
      if (z) bx(0.1, CHT, c.L, q.wd2, c.cx - into * (CD / 2 - 0.05), FL, c.cz); else bx(c.L, CHT, 0.1, q.wd2, c.cx, FL, c.cz + (CD / 2 - 0.05));
      for (const e of [-1, 1]) { if (z) bx(CD, CHT, 0.1, q.wd2, c.cx, FL, c.cz + e * (c.L / 2 - 0.05)); else bx(0.1, CHT, CD, q.wd2, c.cx + e * (c.L / 2 - 0.05), FL, c.cz); }
      for (let k = 0; k <= 5; k++) bx(aw, 0.12, ad, q.wd, c.cx, FL + (k === 0 ? 0 : k === 5 ? CHT - 0.12 : 0.1 + k * SH - 0.06), c.cz);
      reg("bookcase", c.cx, c.cz, aw, ad, FL, FL + CHT);
      for (let k = 0; k < 5; k++) {
        const by = FL + (k === 0 ? 0.12 : 0.1 + k * SH + 0.06), r = 0.15, n = Math.floor((c.L - 0.24) / (2 * r + 0.01));
        const low = [];
        for (let row = 0; row < 2; row++) for (let i = 0; i < n - row; i++) {   // שתי שכבות; השנייה מונחת בין שני גלילים של הראשונה (ולא באוויר)
          if (row === 0) { if (!(low[i] = rnd() >= 0.06)) continue; } else if (rnd() < 0.3 || !low[i] || !low[i + 1]) continue;
          const u = -((n - 1 - row) * (2 * r + 0.01)) / 2 + i * (2 * r + 0.01), y = by + r + row * r * 1.74, dd = into * (0.02 + rnd() * 0.06);
          rolls.push(z ? [c.cx + dd, y, c.cz + u, true, r] : [c.cx + u, y, c.cz + dd, false, r]);
        }
      }
    }
    har_merge(SY, tmp);
    const M4 = new Matrix4(), R4 = new Matrix4(), cc = new Color(), TONES = [0xe9dfc4, 0xe2d5b4, 0xd8c8a2, 0xefe7d2, 0xcfbd96];
    const mkI = (geo, mat, tint) => { const m = new InstancedMesh(geo, mat, rolls.length); rolls.forEach((b, i) => { if (b[3]) R4.makeRotationZ(Math.PI / 2); else R4.makeRotationX(Math.PI / 2); M4.makeTranslation(X + b[0], b[1], Z + S * b[2]).multiply(R4); m.setMatrixAt(i, M4); if (tint) m.setColorAt(i, cc.setHex(TONES[(i * 7) % 5])); }); m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; m.castShadow = m.receiveShadow = true; m.userData.noPick = true; SY.add(m); };
    mkI(new CylinderGeometry(0.145, 0.145, 0.62, 10), new MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }), true);
    mkI(new CylinderGeometry(0.045, 0.045, 0.8, 6), q.rod, false);
  }
  function har_house(C, name, X, Z, W, D, HH, text, kind) {
    const { ctx: cx, H, M, g, y0 } = C, SY = new Group(), syn = kind === "syn";
    SY.name = name; g.add(SY); cx.layers[name] = SY;
    const door = [{ center: 0, width: 3, height: 6 }], wall = (o) => H.wall(SY, Object.assign({ height: HH, thickness: 1.2, mat: M.stoneLight, y: y0, openings: [] }, o));
    wall({ axis: "x", length: W, cx: X, cz: Z - D / 2 }); wall({ axis: "x", length: W, cx: X, cz: Z + D / 2, openings: syn ? [] : door });   // הפתח: בית המדרש - בדרום
    wall({ axis: "z", length: D - 1.2, cx: X - W / 2 + 0.6, cz: Z }); wall({ axis: "z", length: D - 1.2, cx: X + W / 2 - 0.6, cz: Z, openings: syn ? door : [] });   // בית הכנסת - במזרח
    for (let i = 0; i < 6; i++) H.box(SY, 0.5, 0.5, D + 1.2, M.cedar, X - W / 2 + 0.3 + i * ((W - 0.6) / 5), y0 + HH, Z);
    for (const sd of [-1, 1]) H.box(SY, W + 1.2, 0.5, 0.6, M.stone, X, y0 + HH, Z + sd * (D / 2 + 0.3));
    // HAR_ROOF_503 / HAR_ROOF_603 (יוני: ״גג לבית הכנסת ולבית המדרש שנפתח בלחיצה״): גג סגור על הקורות; המקום שבתפריט פותח אותו (<name>Roof), ועוד חצי דקה
    const roof = H.box(SY, W + 1.2, 0.6, D + 1.2, M.stone, X, y0 + HH + 0.5, Z);
    roof.name = name + "Roof";
    let open = false;
    (cx.shared.features || (cx.shared.features = {}))[name + "Roof"] = { key: name + "Roof", secs: 30, isOn: () => open, on: () => { open = true; roof.visible = false; }, off: () => { open = false; roof.visible = true; } };
    H.box(SY, W, 0.2, D, M.paveFine, X, y0 + 0.02, Z);   // הרצפה
    const dark = new MeshBasicMaterial({ color: 0x1d1610 }), nw = Math.floor((W - 6) / 3);
    for (let i = 0; i < nw; i++) for (const sd of [-1, 1]) {   // חלונות גבוהים בכתלים הארוכים
      const w = new Mesh(new PlaneGeometry(1.2, 2.2), dark); w.position.set(X - (nw - 1) * 1.5 + i * 3, y0 + HH - 3, Z + sd * (D / 2 + 0.62)); w.rotation.y = sd > 0 ? 0 : Math.PI; w.userData.noPick = true; SY.add(w);
    }
    if (syn) H.box(SY, 2, 0.6, 4.4, M.stoneSmooth, X + W / 2 + 1.0, y0, Z); else H.box(SY, 4.4, 0.6, 2, M.stoneSmooth, X, y0, Z + D / 2 + 1.6);   // מעלה לפני הפתח
    const lb = (t, x, y, z, size) => cx.labels.push({ text: t, x, y: y0 + y, z, size, layer: name });
    lb(text, X, HH + 4, Z, 2.2);
    if (syn) {
      har_synagogue(C, SY, X, Z, W, D);
      lb("ההיכל, ובו ספר התורה", X - W / 2 + 2.2, 8.3, Z, 0.9); lb("הבימה — באמצע הבית", X + 0.6, 5.4, Z, 0.8); lb("ספסלים ושולחנות (בחירת מודל)", X + 5.5, 3.6, Z + 4.4, 0.7);
    } else {
      har_midrash(C, SY, X, Z, (cx.shared.harMidrashItems = []));
      lb("ראש הישיבה — כסא מכובד על במה (בחירת מודל)", X, 9.2, Z - 4.9, 1.2); lb("ספסלים ושולחנות לתלמידים (בחירת מודל)", X - 4.7, 5.2, Z + 0.9, 1.2); lb("ארונות ספרים (בחירת מודל)", X + 8.9, 7, Z + 1, 1.2);
    }
    return SY;
  }
