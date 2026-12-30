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
      paper: new MeshStandardMaterial({ color: 0xeee6cf, roughness: 0.8 }), rod: new MeshStandardMaterial({ color: 0x3e2a18, roughness: 0.7 }),
      cloth2: new MeshStandardMaterial({ color: 0x7a2a22, roughness: 0.94, side: DoubleSide }), blue2: new MeshStandardMaterial({ color: 0x2b3a78, roughness: 0.92, side: DoubleSide }), flame: new MeshBasicMaterial({ color: 0xffd98a })
    });
  }
  // מגילה פתוחה על שולחן: היריעה, ומשני צדיה הגלילים. ax "x" - הגלילים לאורך x
  function har_openScroll(tmp, H, q, x, y, z, w, d, ax) {
    H.box(tmp, w, 0.035, d, q.paper, x, y, z);
    { const ink = new Mesh(new PlaneGeometry(1, 1), har_ink()); ink.rotation.x = -Math.PI / 2; if (ax === "x") { ink.scale.set(d * 0.8, w * 0.78, 1); ink.rotation.z = Math.PI / 2; } else ink.scale.set(w * 0.8, d * 0.78, 1); ink.position.set(x, y + 0.04, z); tmp.add(ink); }   // FURN_702: שורות הכתב (בלי אותיות). INK_702 (יוני, 28.12.2026, 17:10: ״הכתב מאוזן במקום מאונך״): השורות נמתחות מגליל אל גליל, והעמודים זה ליד זה, כמו בספר תורה (עד כאן - מסובבות ברבע סיבוב)
    for (const s of [-1, 1]) {
      const roll = new Mesh(new CylinderGeometry(0.085, 0.085, (ax === "x" ? w : d) - 0.04, 16), q.paper), rod = new Mesh(tm_turn([[0.02, 0], [0.045, 0.02], [0.05, 0.06], [0.03, 0.09], [0.03, (ax === "x" ? w : d) + 0.17], [0.05, (ax === "x" ? w : d) + 0.2], [0.045, (ax === "x" ? w : d) + 0.24], [0.02, (ax === "x" ? w : d) + 0.26]], 10).translate(0, -((ax === "x" ? w : d) + 0.26) / 2, 0), q.rod);
      for (const m of [roll, rod]) { if (ax === "x") { m.rotation.z = Math.PI / 2; m.position.set(x, y + 0.09, z + s * d / 2); } else { m.rotation.x = Math.PI / 2; m.position.set(x + s * w / 2, y + 0.09, z); } tmp.add(m); }
    }
  }
  function har_ink() {   // עמודי כתב של מגילה: שורות דקות של דיו, בלי אותיות
    if (har_ink.M) return har_ink.M; const c = document.createElement("canvas"); c.width = 256; c.height = 128; const x = c.getContext("2d"); let q = 97; const r = () => (q = (q * 16807) % 2147483647) / 2147483647; x.fillStyle = "#33261a"; for (let k = 0; k < 3; k++) for (let i = 0; i < 14; i++) { let u = 8 + k * 84; const e = u + 72; while (u < e) { const l = 3 + r() * 9; x.globalAlpha = 0.45 + 0.35 * r(); x.fillRect(u, 8 + i * 8.2, Math.min(l, e - u), 2.6); u += l + 2.2; } }
    const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return (har_ink.M = new MeshLambertMaterial({ map: t, transparent: true, depthWrite: false }));
  }
  function har_synagogue(C, SY, X, Z, W, D) {
    const { H, M, y0 } = C, q = har_mats(M), tmp = new Group(), FL = y0 + 0.22;
    const bx = (w, h, d, mat, x, y, z) => H.box(tmp, w, h, d, mat, X + x, y, Z + z), xw = -(W / 2 - 1.2);   // xw - פני הכותל המערבי, מבפנים
    // ההיכל, על שתי מעלות, באמצע הכותל המערבי: ארון עץ, שתי דלתות ולפניהן פרוכת, ומעליו כרכוב
    bx(2.6, 0.3, 5.0, M.stoneSmooth, xw + 1.3, FL, 0); bx(1.9, 0.3, 4.2, M.stoneSmooth, xw + 0.95, FL + 0.3, 0);
    const HF = FL + 0.6;
    // FURN_702: בסיס וכרכובים מעוצבים, שני עמודים חרוטים, גמלון, דלתות של קרשים ופרוכת בקפלים (עד כאן: תיבות חלקות; המידות - כמו שהיו)
    const ge = (g, mat, x, y, z) => { const m = new Mesh(g, mat); m.position.set(X + x, y, Z + z); tmp.add(m); return m; };
    ge(tm_vkBox(1.25, 3.3, 0.03, [[0, 0], [0, 0.16], [0.03, 0.19], [0.05, 0.25], [0.1, 0.29], [0.1, 0.35]], { top: true }), q.wd2, xw + 0.63, HF, 0); bx(1.05, 4.6, 0.3, q.wd, xw + 0.53, HF + 0.35, -1.4); bx(1.05, 4.6, 0.3, q.wd, xw + 0.53, HF + 0.35, 1.4); bx(0.8, 4.6, 2.6, q.wd2, xw + 0.4, HF + 0.35, 0);
    ge(tm_vkBox(1.42, 3.62, 0.03, [[0.24, 0], [0.2, 0.05], [0.16, 0.07], [0.14, 0.12], [0.06, 0.17], [0.02, 0.2], [0, 0.23], [0, 0.29], [0.05, 0.32]], { top: true, bot: true }), q.wd2, xw + 0.71, HF + 4.95, 0);
    { const S = new Shape(); S.moveTo(-1.55, 0); S.lineTo(1.55, 0); S.bezierCurveTo(1.5, 0.3, 1.05, 0.28, 0.85, 0.42); S.bezierCurveTo(0.6, 0.6, 0.5, 0.95, 0, 1.0); S.bezierCurveTo(-0.5, 0.95, -0.6, 0.6, -0.85, 0.42); S.bezierCurveTo(-1.05, 0.28, -1.5, 0.3, -1.55, 0); ge(new ExtrudeGeometry(S, { depth: 0.5, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 3, curveSegments: 12, steps: 1 }).rotateY(Math.PI / 2), q.wd, xw + 0.35, HF + 5.27, 0);
      for (let i = 0; i < 8; i++) ge(new SphereGeometry(0.11, 8, 5).scale(0.45, 1.3, 0.6).translate(0, 0.2, 0).rotateX(i / 8 * 6.28318), q.brass, xw + 0.91, HF + 5.72, 0); ge(new SphereGeometry(0.1, 12, 8).scale(0.6, 1, 1), q.brass, xw + 0.92, HF + 5.72, 0); }
    for (const s of [-1, 1]) { ge(tm_turn([[0.16, 0], [0.17, 0.1], [0.12, 0.16], [0.15, 0.22], [0.1, 0.3], [0.115, 0.5], [0.12, 1.4], [0.105, 3.7], [0.14, 3.78], [0.1, 3.86], [0.13, 4.05], [0.19, 4.35], [0.19, 4.6]], 18), q.wd, xw + 1.1, HF + 0.35, s * 1.4);
      const D2 = tm_doorDress(1.2, 4.1, 0.08, "wood"), r = s * Math.PI / 2; if (D2.trim) D2.trim.scale(0.86, 1, 1);   // (הטבעות לא נפגשות באמצע)
      bx(0.06, 4.1, 1.2, q.wd, xw + 0.84, HF + 0.5, s * 0.63); for (const [g, mt] of [[D2.body, q.wd], [D2.trim, q.brass]]) if (g) ge(g.rotateY(r), mt, xw + 0.84, HF + 0.5, s * 1.23); }
    ge(tm_turn([[0.03, 0], [0.07, 0.03], [0.07, 0.09], [0.035, 0.13], [0.035, 2.87], [0.07, 2.91], [0.07, 2.97], [0.03, 3.0]], 12).rotateX(Math.PI / 2), q.brass, xw + 1.3, HF + 4.72, -1.5);
    for (const s of [-1, 1]) { ge(tm_drapeG(0.7, 4.0, 4, 0.055, 2 + s).rotateY(Math.PI / 2), q.blue2, xw + 1.3, HF + 0.72, s * 1.05); ge(tm_drapeG(0.7, 0.16, 4, 0.057, 2 + s).rotateY(Math.PI / 2), q.brass, xw + 1.306, HF + 0.6, s * 1.05); }   // הפרוכת, פתוחה לשני הצדדים
    // הזקנים: ספסל משני צדי ההיכל, גבו אל הכותל, פניהם אל העם
    for (const s of [-1, 1]) { bx(1.5, 0.3, 3.9, M.stoneSmooth, xw + 0.75, FL, s * (D / 2 - 1.2 - 1.95)); ge(tm_settleG(3.6, 0.75, 0.92, 2.3), q.wd, xw + 0.55, FL + 0.3, s * (D / 2 - 1.2 - 1.95)); }
    // התיבה: לפני ההיכל, על הארץ, ומפה עליה; ומקום שליח הציבור ממזרח לה, על הארץ (מחצלת)
    const TX = xw + 4.1;
    { const ch = tm_chest({ w: 0.95, l: 1.7, h: 2.1, wood: q.wd, lock: 0 }); ch.position.set(X + TX, FL, Z); tmp.add(ch); ge(tm_coverG(1.12, 1.15, 2.135, 0.5, 5, 0, 0.05), q.cloth2, TX, FL, 0); }
    { const cp = tm_carpet(1.5, 1.9); cp.position.set(X + TX + 1.5, FL, Z); SY.add(cp); }
    // הבימה באמצע הבית: שתי מעלות ממזרח ושתיים ממערב, מעקה מצפון ומדרום, ועליה שולחן וספר התורה
    const BX = 0.6, BH = 0.9;
    ge(tm_vkBox(3.3, 3.3, 0.04, [[0, 0], [0, 0.12], [0.03, 0.17], [0.09, 0.2], [0.1, 0.24], [0.1, BH - 0.22], [0.06, BH - 0.18], [0.02, BH - 0.14], [0, BH - 0.1], [0, BH - 0.02], [0.02, BH]], { top: true }), M.stoneSmooth, BX, FL, 0); for (const s of [-1, 1]) { bx(0.5, 0.6, 1.8, M.stoneSmooth, BX + s * 1.85, FL, 0); bx(0.5, 0.3, 1.8, M.stoneSmooth, BX + s * 2.35, FL, 0); }
    for (const s of [-1, 1]) { ge(tm_vkBox(3.0, 0.17, 0.05, [[0.03, 0], [0, 0.03], [0, 0.09], [0.04, 0.13]], { top: true, bot: true }), q.wd, BX, FL + BH + 1.33, s * 1.5); bx(2.9, 0.09, 0.1, q.wd, BX, FL + BH + 0.12, s * 1.5); for (const e of [-1.45, 1.45]) { bx(0.17, 1.52, 0.17, q.wd, BX + e, FL + BH, s * 1.5); ge(tm_turn([[0.09, 0], [0.11, 0.03], [0.05, 0.08], [0.1, 0.17], [0.08, 0.25], [0.01, 0.31]], 12), q.brass, BX + e, FL + BH + 1.52, s * 1.5); }
      for (let i = 1; i < 10; i++) ge(tm_turn([[0.045, 0], [0.06, 0.05], [0.03, 0.1], [0.055, 0.36], [0.03, 0.62], [0.055, 0.9], [0.03, 1.02], [0.045, 1.12]], 9), q.wd, BX - 1.45 + i * 0.29, FL + BH + 0.21, s * 1.5); }
    ge(tm_tableG(1.35, 2.15, 1.6), q.wd, BX - 0.35, FL + BH, 0); ge(tm_coverG(1.4, 2.2, 1.615, 0.42, 7, 2, 0.05), q.blue2, BX - 0.35, FL + BH, 0);
    har_openScroll(tmp, H, q, X + BX - 0.35, FL + BH + 1.645, Z, 0.85, 1.1, "x");
    // כל העם: שש שורות משני צדי הדרך שבאמצע, פניהם מערבה; לפני כל שורה שולחן (בקשת יוני, 24.11.2026: ״הוספת ספסלים ושלחנות״), בלי ספרים
    const L = 3.9, zc = 2.45 + L / 2;
    for (const s of [-1, 1]) for (let k = 0; k < 6; k++) {
      const cr = -5.1 + k * 2.8, b = cr + 1.0, t = cr - 0.2;
      ge(tm_benchG(L, 0.7, 0.9), q.wd, b, FL, s * zc); ge(tm_tableG(1.15, L, 1.5), q.wd, t, FL, s * zc);   // FURN_702
    }
    har_merge(SY, tmp);
  }
  // בית המדרש (MIDRASH_FURNISH_N13, יוני 24.11.2026: ספסלים ושולחנות לתלמידים, ארונות ספרים, ומקום מיוחד לראש הישיבה): הכול כמו שהיה, והבית הפוך - המקום המיוחד
  // בצפון, הפתח בדרום. כל חפץ נרשם ב־items (שם, תיבה) - לבדיקה שאין חפץ בתוך חפץ
  function har_midrash(C, SY, X, Z, items) {
    const { H, M, y0 } = C, q = har_mats(M), tmp = new Group(), FL = y0 + 0.22, S = -1, fires = [];   // S - הצד: z במידות הישנות (ראש הישיבה בדרום) מתהפך; fires - להבות המנורות
    const reg = (name, cx, cz, sx, sz, yb, yt) => items.push({ name, x0: X + cx - sx / 2, x1: X + cx + sx / 2, z0: Z + S * cz - sz / 2, z1: Z + S * cz + sz / 2, y0: yb, y1: yt });
    const bx = (w, h, d, mat, x, y, z) => H.box(tmp, w, h, d, mat, X + x, y, Z + S * z);
    const ge = (g, mat, x, y, z) => { const m = new Mesh(g, mat); m.position.set(X + x, y, Z + S * z); tmp.add(m); return m; };
    // (א) שורות התלמידים: שני טורים, שלוש שורות בכל אחד - ספסל, ולפניו שולחן ארוך ועליו מגילות; פניהם אל ראש הישיבה
    const ROWS = [-3.6, -0.9, 1.8], TL = 5.6;
    for (const sx of [-1, 1]) for (const zc of ROWS) {
      const cx = sx * 4.7, bz = zc - 1.0, tz = zc + 0.2;
      ge(tm_benchG(TL, 0.7, 0.9).rotateY(Math.PI / 2), q.wd, cx, FL, bz);   // FURN_702
      reg("bench", cx, bz, TL, 0.7, FL, FL + 0.9);
      ge(tm_tableG(TL, 1.3, 1.5), q.wd, cx, FL, tz);
      for (let k = -1; k <= 1; k++) har_openScroll(tmp, H, q, X + cx + k * 1.7, FL + 1.5, Z + S * (tz - 0.1), 0.85, 0.6, "z");
      reg("table", cx, tz, TL, 1.3, FL, FL + 1.5 + 0.18);
    }
    // (ג) מקומו של ראש הישיבה: במה (שישים מאיות אמה) ומעלה לפניה, שטיח, כסא מכובד, שולחן עיון, שתי מנורות, ויריעה על הכותל שמאחוריו
    const PT = FL + 0.6;
    ge(tm_vkBox(7.2, 3.0, 0.04, [[0.02, 0], [0.02, 0.1], [0.07, 0.15], [0.08, 0.2], [0.08, 0.4], [0.04, 0.45], [0, 0.49], [0, 0.57], [0.03, 0.6]], { top: true }), M.stoneSmooth, 0, FL, 4.9); reg("platform", 0, 4.9, 7.2, 3.0, FL, PT);
    bx(5.4, 0.3, 0.45, M.stoneSmooth, 0, FL, 3.2); reg("step", 0, 3.2, 5.4, 0.45, FL, FL + 0.3);
    { const cp = tm_carpet(5.6, 2.5); cp.position.set(X, PT, Z + S * 4.75); SY.add(cp); }
    const CZ = 5.45;
    { const A = tm_armchairG({ w: 1.4, d: 1.7, seat: 1.09, back: 3.75, arm: 1.87 }); for (const [g, mt] of [[A.frame, q.wd2], [A.trim, q.brass], [A.pad, q.cloth2]]) ge(g.rotateY(-Math.PI / 2), mt, 0, PT + 0.04, CZ); }   // FURN_702: כיסא ידיות, פניו אל התלמידים
    reg("chair", 0, CZ + 0.05, 1.9, 1.5, PT, PT + 4.13);
    const DZ = 4.1;
    ge(tm_tableG(2.4, 0.9, 1.5), q.wd, 0, PT + 0.04, DZ);
    har_openScroll(tmp, H, q, X, PT + 1.545, Z + S * DZ, 0.9, 0.55, "z");
    reg("desk", 0, DZ, 2.4, 0.9, PT, PT + 1.7);
    for (const ex of [-1, 1]) { const O = tm_oilStandG(); ge(O.stand, q.brass, ex * 3.1, PT, 4.2); O.flame.dispose(); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.28318; fires.push([X + ex * 3.1 + Math.cos(a) * 0.345, PT + 3.535, Z + S * 4.2 + Math.sin(a) * 0.345]); } reg("lamp", ex * 3.1, 4.2, 0.7, 0.7, PT, PT + 3.78); }
    ge(tm_drapeG(4.6, 4.4, 13, 0.075, 4), q.cloth2, 0, FL + 1.2, 6.27); ge(tm_drapeG(4.6, 0.2, 13, 0.077, 4), q.brass, 0, FL + 1.05, 6.265);
    ge(tm_turn([[0.03, 0], [0.09, 0.05], [0.09, 0.13], [0.045, 0.18], [0.045, 4.92], [0.09, 4.97], [0.09, 5.05], [0.03, 5.1]], 12).rotateZ(Math.PI / 2), q.brass, 2.55, FL + 5.64, 6.26);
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
      for (let k = 0; k <= 5; k++) bx(z ? aw - 0.03 : aw - 0.2, 0.12, z ? ad - 0.2 : ad - 0.03, q.wd,   /* CORNER_CUT_800: המדף בין הדפנות, ולא בתוכן */ c.cx, FL + (k === 0 ? 0 : k === 5 ? CHT - 0.12 : 0.1 + k * SH - 0.06), c.cz);
      ge(tm_vkBox(aw + 0.2, ad + 0.16, 0.03, [[0.1, 0], [0.09, 0.05], [0.05, 0.09], [0.03, 0.14], [0, 0.18], [0, 0.24], [0.04, 0.27]], { top: true, bot: true }), q.wd2, c.cx, FL + CHT, c.cz); ge(tm_vkBox(aw + 0.1, ad + 0.08, 0.03, [[0, 0], [0, 0.1], [0.03, 0.14], [0.05, 0.16]], {}), q.wd2, c.cx, FL, c.cz);   // FURN_702: כרכוב ובסיס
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
    // MIDRASH_FIRE_702: הלהבות של שתי המנורות - אש חיה, כבמנורה (lamp-fire.js); עד כאן - טיפות של צבע אחד
    { const LF = tm_lampFire(C.ctx && C.ctx.animated), im = new InstancedMesh(LF.geo, LF.mat, fires.length), m = new Matrix4(); fires.forEach((p, i) => im.setMatrixAt(i, m.makeScale(0.9, 0.85, 0.9).setPosition(p[0], p[1], p[2]))); im.computeBoundingSphere(); SY.add(tm_lampFireMesh(im)); }
    har_merge(SY, tmp);
    const M4 = new Matrix4(), R4 = new Matrix4(), cc = new Color(), TONES = [0xe9dfc4, 0xe2d5b4, 0xd8c8a2, 0xefe7d2, 0xcfbd96];
    const mkI = (geo, mat, tint) => { const m = new InstancedMesh(geo, mat, rolls.length); rolls.forEach((b, i) => { if (b[3]) R4.makeRotationZ(Math.PI / 2); else R4.makeRotationX(Math.PI / 2); M4.makeTranslation(X + b[0], b[1], Z + S * b[2]).multiply(R4); m.setMatrixAt(i, M4); if (tint) m.setColorAt(i, cc.setHex(TONES[(i * 7) % 5])); }); m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; m.castShadow = m.receiveShadow = true; m.userData.noPick = true; SY.add(m); };
    // ROLL_702: המגילות הגלולות - עגולות, ובקצותיהן רואים את הכריכות זו על זו; והמוטות - חרוטים, עם כפתור בכל קצה (עד כאן - עשר צלעות ושש צלעות)
    const cap = (() => { const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d"); x.fillStyle = "#f4ecd8"; x.fillRect(0, 0, 64, 64); x.strokeStyle = "rgba(96,74,44,.62)"; x.lineWidth = 1.1; x.beginPath(); for (let a = 0; a < 6.2832 * 7.5; a += 0.12) { const r = 9 + 22.5 * a / (6.2832 * 7.5), u = 32 + r * Math.cos(a), v = 32 + r * Math.sin(a); if (a) x.lineTo(u, v); else x.moveTo(u, v); } x.stroke(); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return new MeshStandardMaterial({ map: t, roughness: 0.85 }); })();
    mkI(new CylinderGeometry(0.145, 0.145, 0.62, 20), [new MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }), cap, cap], true);
    mkI(tm_turn([[0.012, -0.4], [0.04, -0.395], [0.05, -0.372], [0.036, -0.345], [0.03, -0.33], [0.03, 0.33], [0.036, 0.345], [0.05, 0.372], [0.04, 0.395], [0.012, 0.4]], 10), q.rod, false);
  }
  function har_house(C, name, X, Z, W, D, HH, text, kind) {
    const { ctx: cx, H, M, g, y0 } = C, SY = new Group(), syn = kind === "syn";
    SY.name = name; g.add(SY); cx.layers[name] = SY;
    const door = [{ center: 0, width: 3, height: 6 }], wall = (o) => H.wall(SY, Object.assign({ height: HH, thickness: 1.2, mat: M.stoneLight, y: y0, openings: [] }, o));
    const nw = Math.floor((W - 6) / 3), wins = []; for (let i = 0; i < nw; i++) wins.push({ center: -(nw - 1) * 1.5 + i * 3, width: 1.2, height: 2.2, y0: HH - 4.1 });   // FURN_702: חלונות פתוחים וסורג של עץ (עד כאן: מלבן שחור על הכותל)
    wall({ axis: "x", length: W, cx: X, cz: Z - D / 2, openings: wins }); wall({ axis: "x", length: W, cx: X, cz: Z + D / 2, openings: syn ? wins : door.concat(wins) });   // הפתח: בית המדרש - בדרום
    wall({ axis: "z", length: D - 1.2, cx: X - W / 2 + 0.6, cz: Z }); wall({ axis: "z", length: D - 1.2, cx: X + W / 2 - 0.6, cz: Z, openings: syn ? door : [] });   // בית הכנסת - במזרח
    for (let i = 0; i < 6; i++) H.box(SY, 0.5, 0.5, D + 1.2, M.cedar, X - W / 2 + 0.3 + i * ((W - 0.6) / 5), y0 + HH, Z);
    for (const sd of [-1, 1]) H.box(SY, W + 1.2, 0.5, 0.6, M.stone, X, y0 + HH, Z + sd * (D / 2 + 0.3));
    // HAR_ROOF_503 / HAR_ROOF_603 (יוני: ״גג לבית הכנסת ולבית המדרש שנפתח בלחיצה״): גג סגור על הקורות; המקום שבתפריט פותח אותו (<name>Roof), ועוד חצי דקה
    const roof = H.box(SY, W + 1.2, 0.6, D + 1.2, M.stone, X, y0 + HH + 0.5, Z);
    roof.name = name + "Roof";
    let open = false;
    (cx.shared.features || (cx.shared.features = {}))[name + "Roof"] = { key: name + "Roof", secs: 30, isOn: () => open, on: () => { open = true; roof.visible = false; shade(true); }, off: () => { open = false; roof.visible = true; shade(false); } };
    const inner = [], shade = (v) => { for (const m of inner) m.castShadow = v; };   // PERF_702: תחת גג סגור הכלים שבפנים אינם נכנסים למפת הצל של השמש; כשהגג נפתח - נכנסים
    H.box(SY, W, 0.2, D, M.paveFine, X, y0 + 0.02, Z);   // הרצפה
    { const G = []; for (const w of wins) for (const sd of [-1, 1]) { const x = X + w.center, z = Z + sd * (D / 2 + 0.2), y = y0 + HH - 4.1; for (const e of [-1, 1]) G.push(tm_plank(0.1, 2.2, 0.14).translate(x + e * 0.55, y + 1.1, z), tm_plank(1.0, 0.1, 0.14).translate(x, y + 1.1 + e * 1.05, z)); for (const e of [-0.27, 0, 0.27]) G.push(tm_plank(0.05, 2.0, 0.05).translate(x + e, y + 1.1, z)); for (let k = 0; k < 6; k++) G.push(tm_plank(1.0, 0.05, 0.05).translate(x, y + 0.35 + k * 0.3, z + 0.03)); }
      const m = new Mesh(tm_mgI(G), M.cedar); m.castShadow = m.receiveShadow = true; m.userData.noPick = true; m.name = name + "Lattice"; SY.add(m); }
    if (syn) H.box(SY, 2, 0.6, 4.4, M.stoneSmooth, X + W / 2 + 1.0, y0, Z); else H.box(SY, 4.4, 0.6, 2, M.stoneSmooth, X, y0, Z + D / 2 + 1.6);   // מעלה לפני הפתח
    const lb = (t, x, y, z, size) => cx.labels.push({ text: t, x, y: y0 + y, z, size, layer: name });
    lb(text, X, HH + 4, Z, 2.2);
    const n0 = SY.children.length;
    if (syn) {
      har_synagogue(C, SY, X, Z, W, D);
      lb("ההיכל, ובו ספר התורה", X - W / 2 + 2.2, 8.3, Z, 0.9); lb("הבימה — באמצע הבית", X + 0.6, 5.4, Z, 0.8); lb("ספסלים ושולחנות (בחירת מודל)", X + 5.5, 3.6, Z + 4.4, 0.7);
    } else {
      har_midrash(C, SY, X, Z, (cx.shared.harMidrashItems = []));
      lb("ראש הישיבה — כסא מכובד על במה (בחירת מודל)", X, 9.2, Z - 4.9, 1.2); lb("ספסלים ושולחנות לתלמידים (בחירת מודל)", X - 4.7, 5.2, Z + 0.9, 1.2); lb("ארונות ספרים (בחירת מודל)", X + 8.9, 7, Z + 1, 1.2);
    }
    for (const q of SY.children.slice(n0)) q.traverse((m) => { if (m.isMesh && m.castShadow) inner.push(m); }); shade(false);
    return SY;
  }
