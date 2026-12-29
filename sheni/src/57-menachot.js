  // plugin/js/menachot.js
  // ===== Beit Sheni 5.0.1 (MENACHOT_501): THE FIVE MEAL-OFFERINGS OF A VOW AND A GIFT - THEIR MAKING, THE BRINGING NEAR, THE HANDFUL AND
  // THE BURNING. יוני, 9.12.2026 17:50 (״כמה זמן יקח לך לעשות הדגמה ל... מנחות (5 סוגים)״), 17:54 (״תתחיל עם הדגמת המנחות״). The words,
  // as read in his library (the Rambam, Maaseh HaKorbanot, book 341):
  //  - 12:4 (341:211) the five that come "בנדר ונדבה": "מנחת הסלת... מנחת המחבת... מנחת המרחשת... מנחת מאפה תנור... מנחת רקיקין";
  //  - 13:5 (341:236) the fine flour: "נותן שמן בכלי. ואחר כך נותן עליו את הסלת. ואחר כך נותן שמן אחר על הסלת ובולל הסלת בו. ואחר כך
  //    נותנה בכלי שרת וצק לתוכה שמן... ונותן עליה לבונתה";
  //  - 13:6-7 (341:237-238) the pan and the deep pan: "ואחר כך לשה בפושרין ואופה אותה במחבת או במרחשת... ופותת אותה פתים ונותנה בכלי
  //    שרת ויוצק עליה שאר השמן ונותן לבונתה"; "מרחשת יש לה שפה והבצק שאופין אותו עליה רך... ומחבת אין לה שפה והבצק שאופין אותו בה קשה";
  //  - 13:8-9 (341:239-240) the oven: "אם חלות היא בולל הסלת בשמן ולש בפושרין ואופה ופותת ונותן בכלי שרת ונותן עליה לבונתה ואין בה
  //    יציקת שמן... ואם רקיקין היא לש את הסלת בפושרין ומושח את הרקיקין בשמן... ויראה לי שאחר אפיה מושח אותם"; "מושחן וחוזר ומושחן";
  //  - 13:10 (341:241) "אופין כל עשרון עשר חלות... כופל החלה לשנים והשנים לארבעה ומבדיל... וכלן פתיתין כזיתים";
  //  - 13:12-13 (341:243-244) the bringing: "מביא אדם סלת מתוך ביתו בקלתות של כסף... ומוליכה אצל כהן. והכהן מוליכה אצל המזבח ומגישה
  //    בקרן דרומית מערבית כנגד חדה של קרן ודיו. ומסלק את כל לבונתה לצד אחד וקומץ ממקום שנתרבה שמנה... ונותן הקמץ לכלי שרת... ומלקט את
  //    כל לבונתה ונותנה על הקמץ שבכלי ומעלהו על המזבח ומולחו. ונותנו על גבי האשים מכלי שרת"; "פושט אצבעותיו על פס ידו וקומץ";
  //  - 12:13 (341:220) "וקומצין מכלי שעל גבי קרקע. ואין מקדישין הקמץ בכלי שעל גבי קרקע" - so here he takes the handful from the vessel set
  //    on the floor, and the handful goes into a vessel in his hand; 12:9 (341:216) "והשאר נאכל לכהנים"; 12:23 (341:230) "ולישתן ועריכתן
  //    ואפיתן בפנים... וכל מעשיהן כשרים בזר עד שיבואו לבית הקמיצה. ומחבת ומרחשת היו בעזרה... ותנור של מקדש של מתכת היה";
  //  - the salt on the altar's top (40-altar.js SALT_HEAP_A2: "ובראשו של מזבח", Menachot 21b).
  // THE ORDER OF THE DEMONSTRATION: the fine flour's whole way (its making by its owner - an Israelite, "כשרים בזר" - at a table in the
  // court, the bringing to the priest, the bringing near at the south-west corner, the handful, its vessel, the frankincense on it, the
  // salt and the fire on the altar's top); then the four baked ones, each its own making only, at the same table, the pan and the oven
  // beside it - "and the rest as the fine flour's" (the caption).
  // MODEL CHOICES (MENACHOT_REBUILD_501, יוני 9.12.2026 19:10: ״הכל בורח, הכהן הולך אחורה על הכבש, אין סימטריה, אין חשיבה גיאומטרית...
  // ידיים לא מחוברות, ידיים מסוכלות״): העמדה על ציר המזבח והכבש, לפני רגלי הכבש - השולחן במרכז, הכירה משמאל בעל המנחה והתנור מימינו,
  // במרחק שווה; על השולחן: הקערה של הבלילה באמצע, כד השמן מימין וכד המים (הפושרין) משמאל, הסל של הסלת ומחתת הלבונה מאחור משני הצדדים,
  // וכלי השרת שבעבודה באמצע מאחור. גובה השולחן, הכירה והתנור - כך שהידיים מגיעות אליהם (בדיקה: כל יד מגיעה אל מקומה, לא מאחורי הגב
  // ולא בשיכול ידיים). הדמויות פונות לכיוון ההליכה. מן העמדה אל קרן המזבח ואל רגלי הכבש - מעבר של המצלמה (הדרך שם בין הספסלים צרה).
  // המקומות, הצורות, התנועות, הזמנים והמבט - בחירות של המודל.
  //@@include fig-kit
  async function buildMenachot(ctx2) {
    const SH = ctx2.shared;
    if (!ctx2.root || !SH.priestKit || typeof tm_figKit !== "function") return;
    const MN = { run: false, saved: null, kem: "rambam", off: 0, segB: 0, chk: null, ct: 0 };
    const G = new Group();
    G.name = "menachotDemo";
    G.visible = false;
    G.userData.noPickTree = true;
    ctx2.root.add(G);
    const FK = tm_figKit(ctx2, SH.priestKit, G);
    if (!FK) return;
    const { fl, FLC, KF, kohen, rest, stand, reach, toL, toW, fwd, RH, LH, handW, hangW } = FK;
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
    const win = (t, a, b) => sm((t - a) / Math.max(1e-3, b - a));
    const ang = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
    const angLerp = (a, b, u) => a + ang(b - a) * u;
    const std = (c, o) => new MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6 }, o || {}));
    const F = LV.KOH, TOP = F + 9;
    const goldM = (ctx2.M && ctx2.M.gold) || std(0xd2ab3e, { metalness: 0.85, roughness: 0.3 });
    const silverM = tm_silver({ side: DoubleSide }), copperM = std(0xa0643a, { metalness: 0.6, roughness: 0.45 });
    const ironM = std(0x3a3a3e, { metalness: 0.6, roughness: 0.5 }), clayM = std(0xb98457, { roughness: 0.9 });
    const flourM = std(0xf3efe4, { roughness: 0.95 }), oilM = std(0xd9b43c, { roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.85 });
    const waterM = std(0xbfd8e6, { roughness: 0.1, transparent: true, opacity: 0.6 }), mixM = std(0xeadba0, { roughness: 0.9 });
    const doughM = std(0xe9dcbc, { roughness: 0.9 }), frankM = std(0xf7f4ea, { roughness: 0.5 }), coalM = std(0xff6a1a, { emissive: 0xff4a10, emissiveIntensity: 0.9 });
    const mk = (geo, m, par) => { const o = new Mesh(geo, m); o.castShadow = true; o.userData.noPick = true; (par || G).add(o); return o; };
    const _p = new Vector3(), _w = new Vector3();
    // the hand turned so that its fingers go along F and its palm looks toward N, in the figure's own frame (as 57-chatat.js handQl)
    const handQl = (sd, F2, N) => {
      const Fh = new Vector3(0, -1, 0), Nh = new Vector3(-sd * Math.sin(0.95), 0, -Math.cos(0.95)), Bh = new Vector3().crossVectors(Fh, Nh);
      const Fn = F2.clone().normalize(), Nt = N.clone().addScaledVector(Fn, -N.dot(Fn)).normalize(), Bt = new Vector3().crossVectors(Fn, Nt);
      return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(Fn, Nt, Bt).multiply(new Matrix4().makeBasis(Fh, Nh, Bh).transpose()));
    };
    // KEMITZAH_502: הקמץ בתוך היד - לפני כף היד, תחת האצבעות הכפופות (במסגרת של היד: hand.js, מסובב כ־handRaw), וסיבובו עם היד
    // HOLD_RING_502: כף היד השמאלית פתוחה ופונה למעלה (הבצק, ערמת האפויות), במסגרת הנטייה של הדמות
    const palmUpL = (K) => new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -(K.st.lean || 0)).multiply(handQl(LH, new Vector3(-0.1, -0.15, 1), new Vector3(0, 1, 0)));
    const palmFw = (q) => { const c = Math.cos(q.yaw), s2 = Math.sin(q.yaw); return new Vector3(-0.1 * c + s2, -0.15, 0.1 * s2 + c).normalize(); };   // (אותה כף יד, בעולם: מן הפרק אל האצבעות)
    const KMZ_LUMP = new Vector3(0.01, -0.085, -0.032).applyAxisAngle(new Vector3(0, 1, 0), RH * 0.95).multiplyScalar(KF.FS), KMZ_Q = new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), RH * 0.95);
    // ---- the altar's measures now (as 57-chatat.js AL): its place (z), the Mishnah's or R. Yose's first
    const AL = () => {
      const P = SH.altarPlace, D = P && P.dz && P.dz[P.current] != null ? P.dz[P.current] : 12.5;
      const Y = !!(SH.altarMeasures && SH.altarMeasures.mode === "yose"), W = Y ? 28 : 32, RX = Y ? 2 : 0, RZ = Y ? -4 : 0;
      const x0 = 71.5 - W, z1 = -19.5 + W;
      return { D, Y, W, RX, RZ, x0, z1 };
    };
    const yawTo = (x, z, px, pz) => Math.atan2(px - x, pz - z);
    // ---- the vessels (a profile turned round the vertical: [radius, height] from the bottom)
    const lathe = (pts, seg) => new LatheGeometry(pts.map(([r, y]) => new Vector2(r, y)), seg || 28);
    const bowlG = (r, h) => tm_vkSpin([[0.002, 0], [r * 0.5, 0], [r * 0.6, 0.009], [r * 0.78, h * 0.27], [r * 0.91, h * 0.58], [r * 0.985, h * 0.94], [r * 0.995, h * 0.995], [r * 0.978, h], [r * 0.955, h * 0.94], [r * 0.875, h * 0.58], [r * 0.73, h * 0.29], [r * 0.5, 0.025], [0.002, 0.025]], 44, 4);   // JUG_702: קערות מעוגלות
    // ---- המידות: השולחן (גובה הדף, אורכו ורחבו), הכירה, התנור, הכלים
    const TT = 1.6, TW = 3.2, TD = 1.1, PAN_Y = 1.45, OVEN_H = 1.5;
    const R_KLI = 0.2, R_MIX = 0.26, R_BSK = 0.24;
    const JUG_NECK = 0.2, JUG_MOUTH = 0.27;
    let D = null;
    const build = () => {
      if (D) return D;
      D = {};
      D.owner = kohen(3, "minchaOwner", 0x5b4a3a, { tef: true });   // TEF_YAD_701: ישראל - תפילין של ראש ושל יד
      D.priest = kohen(14, "minchaPriest", undefined, { waist: true });   // STAND_BENT_700: מותניים - כפוף אל ערמת המלח
      // השולחן
      D.table = new Group(); G.add(D.table);
      mk(tm_tableG(TW, TD, TT), ctx2.M.cedar, D.table);   // PROPS_702: שולחן של ערכת הרהיטים (עד כאן תיבות)
      // הכירה: קערת נחושת רחבה על שלוש רגליים, הגחלים בתוכה; המחבת והמרחשת על שפתה (PAN_Y)
      D.brazier = new Group(); G.add(D.brazier);
      { const bm = copperM.clone(), by = PAN_Y - 0.25; bm.side = DoubleSide;
        const b = mk(lathe(tm_vkCurve([[0, 0], [0.22, 0], [0.4, 0.12], [0.46, 0.24], [0.48, 0.25], [0.45, 0.25], [0.38, 0.13], [0.21, 0.02], [0, 0.02]]), 28), bm, D.brazier); b.position.y = by;
        // (כל רגל מתחת לקרקעית הקערה - r 0.24, ראשה בתוך הדופן - אל הרצפה, r 0.42; כף קטנה תחתיה; טבעת ביניהן)
        const top = (a) => new Vector3(Math.cos(a) * 0.24, by + 0.03, Math.sin(a) * 0.24), bot = (a) => new Vector3(Math.cos(a) * 0.42, 0.02, Math.sin(a) * 0.42);
        for (let k = 0; k < 3; k++) {
          const a = k * Math.PI * 2 / 3 + Math.PI / 2, T0 = top(a), B0 = bot(a);
          const dv = T0.clone().sub(B0), len = dv.length(), l = mk(new CylinderGeometry(0.03, 0.035, len, 8), copperM, D.brazier);
          l.position.copy(T0).add(B0).multiplyScalar(0.5); l.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), dv.normalize());
          const ft = mk(new CylinderGeometry(0.05, 0.055, 0.03, 10), copperM, D.brazier); ft.position.set(B0.x, 0.015, B0.z);
        }
        { const yr = 0.45, rr = 0.42 - 0.18 * (yr - 0.02) / (by + 0.01), rg = mk(new TorusGeometry(rr, 0.014, 6, 30), copperM, D.brazier); rg.rotation.x = Math.PI / 2; rg.position.y = yr; }
        { const q = mk(tm_emberRound(0.355, 44, 0.05, 71, 0.052), tm_emberMat(false, true), D.brazier); q.position.y = by + 0.095; } }   // COALS_ROUND_702: גחלים לוחשות, כבשאר המדורות (עד כאן אבנים שחורות וכתומות)
      // מחבת: שטוחה, בלי שפה; מרחשת: עמוקה, ״יש לה שפה״ - שתיהן רחבות מפי הכירה ויושבות עליה
      D.machavat = mk(lathe([[0, 0], [0.5, 0], [0.51, 0.025], [0, 0.025]]), ironM, D.brazier); D.machavat.position.y = PAN_Y;
      D.marcheshet = mk(lathe([[0, 0], [0.42, 0], [0.5, 0.16], [0.515, 0.16], [0.43, 0.015], [0, 0.015]]), ironM, D.brazier); D.marcheshet.material = ironM.clone(); D.marcheshet.material.side = DoubleSide; D.marcheshet.position.y = PAN_Y;
      // התנור: ״ותנור של מקדש של מתכת היה״ - רחב למטה וצר למעלה, פתוח מלמעלה, פתח קטן לאש בתחתיתו
      D.oven = new Group(); G.add(D.oven);
      { const om = std(0x5b4636, { metalness: 0.55, roughness: 0.55 }); om.side = DoubleSide; const H = OVEN_H;
        mk(lathe([[0.56, 0], [0.55, 0.27 * H], [0.48, 0.63 * H], [0.36, 0.92 * H], [0.3, H], [0.27, H], [0.33, 0.91 * H], [0.45, 0.63 * H], [0.52, 0.27 * H], [0.53, 0]], 30), om, D.oven);
        const r = mk(new TorusGeometry(0.285, 0.025, 8, 24), om, D.oven); r.rotation.x = Math.PI / 2; r.position.y = H;
        const door = mk(new PlaneGeometry(0.24, 0.2), std(0x110b08, { roughness: 1, emissive: 0xff5a10, emissiveIntensity: 0.55 }), D.oven); door.position.set(0, 0.16, 0.565); door.rotation.x = -0.03;
        const c = mk(tm_emberRound(0.45, 46, 0.06, 73, 0.06), tm_emberMat(false, true), D.oven); c.position.y = 0.05; }
      // הכלים: סל הסלת של כסף (״קלתות של כסף״), כד השמן (לוג), כד המים, קערת הבלילה, כלי השרת (זהב), מחתת הלבונה, הכלי של הקמץ
      const fillOf = (r, m) => { const f = mk(new CylinderGeometry(r, r * 0.8, 1, 24), m); f.visible = false; return f; };
      D.basket = mk(bowlG(R_BSK, 0.17), silverM); D.basketFill = mk(tm_fillG(0.2, 0.15, 2), flourM, D.basket);   /* LUMP_702: פנים גבשושיים (עד כאן דסקה חלקה) */ D.basketFill.visible = false;
      const jug = (m) => { const g = new Group(); G.add(g); mk(tm_vkSpin([[0.002, 0], [0.062, 0.001], [0.074, 0.012], [0.092, 0.05], [0.1, 0.095], [0.094, 0.14], [0.072, 0.18], [0.049, 0.208], [0.044, 0.23], [0.048, JUG_MOUTH - 0.012], [0.054, JUG_MOUTH - 0.002], [0.05, JUG_MOUTH], [0.042, JUG_MOUTH - 0.01], [0.037, 0.225], [0.002, 0.215]], 40, 4), m, g); return g; };   // JUG_702: כרס וצוואר מעוגלים (עד כאן שבירות, והכד נראה מצולע)
      D.jug = jug(copperM); D.wjug = jug(clayM);
      D.mixer = mk(bowlG(R_MIX, 0.15), copperM); D.mixFill = mk(tm_fillG(0.21, 0.15, 5), flourM, D.mixer); D.mixFill.visible = false;
      const frG = [1, 2, 3, 4].map((k) => tm_lumpG(0.0185, k * 5)), crG = [1, 2, 3].map((k) => tm_lumpG(0.027, k * 7).scale(1, 0.5, 0.8)), crM = std(0xd8b46c, { roughness: 0.85 });   // LUMP_702: לבונה, ופתיתים
      D.kli = []; D.kliFill = []; D.pieces = []; D.frank = [];
      for (let i = 0; i < 5; i++) {
        const k = mk(bowlG(R_KLI, 0.12), goldM); D.kli.push(k);
        const f = mk(tm_fillG(0.16, 0.12, i + 7), i === 0 ? mixM : doughM, k); f.visible = false; D.kliFill.push(f);
        const P = new Group(); k.add(P); D.pieces.push(P);
        for (let j = 0; j < 24; j++) { const q = mk(crG[j % 3], crM, P); const a = j * 2.39996, r = 0.02 + 0.12 * Math.sqrt((j + 0.5) / 24); q.position.set(Math.cos(a) * r, 0.03 + (j % 3) * 0.012, Math.sin(a) * r); q.rotation.y = a; }
        P.visible = false;
        const Fr = new Group(); Fr.position.y = 0.1; k.add(Fr); D.frank.push(Fr);
        for (let j = 0; j < 9; j++) { const q = mk(frG[j % 4], frankM, Fr); q.rotation.set(j * 1.3, j * 2.1, j * 0.7); q.position.set((j % 3 - 1) * 0.022, 0.012 + Math.floor(j / 3) * 0.012, (Math.floor(j / 3) - 1) * 0.02); }
        Fr.visible = false;
      }
      D.frankCup = mk(bowlG(0.09, 0.06), goldM);
      for (let j = 0; j < 12; j++) { const q = mk(frG[(j + 1) % 4], frankM, D.frankCup); q.rotation.set(j * 1.1, j * 1.9, j); q.position.set(((j * 37) % 7 - 3) * 0.011, 0.03 + (j % 4) * 0.01, ((j * 53) % 7 - 3) * 0.011); }
      D.pinch = mk(new SphereGeometry(0.022, 6, 5), frankM); D.pinch.visible = false;   // (הלבונה, או המלח, בין האצבעות)
      D.handful = mk(new SphereGeometry(1, 10, 8).scale(0.05, 0.035, 0.045), std(0xeadfa6, { roughness: 0.8 })); D.handful.visible = false;   // הקמץ: סלת ושמן
      D.cup = mk(bowlG(0.13, 0.08), goldM);   // כלי השרת של הקמץ
      D.cupFill = mk(tm_fillG(0.1, 0.08, 9).scale(1, 0.04, 1), std(0xeadfa6, { roughness: 0.8 }), D.cup); D.cupFill.position.y = 0.045; D.cupFill.visible = false;
      D.cupFrank = new Group(); D.cup.add(D.cupFrank);
      for (let j = 0; j < 8; j++) { const q = mk(frG[(j + 2) % 4], frankM, D.cupFrank); q.rotation.set(j * 1.7, j, j * 2.3); q.position.set((j % 3 - 1) * 0.02, 0.075 + Math.floor(j / 3) * 0.01, ((j * 3) % 3 - 1) * 0.02); }
      D.cupFrank.visible = false;
      D.salt = mk(new SphereGeometry(0.03, 6, 5), std(0xffffff, { roughness: 0.4 })); D.salt.visible = false;
      // הבצק, החלות (עשר לעשרון - יג, י), הרקיקין
      D.dough = mk(new SphereGeometry(1, 16, 12), doughM); D.dough.visible = false;
      D.loaves = []; D.wafers = [];
      for (let j = 0; j < 10; j++) {
        const bmt = () => { const m = doughM.clone(); m.map = tm_crustTex(); return m; };   // BREAD_702 (shared/frag/bread-kit.js)
        D.loaves.push(mk(tm_loafG(0.08, 0.035, j + 1).translate(0, -0.0175, 0), bmt()));
        D.wafers.push(mk(tm_waferG(0.086, j + 1).translate(0, -0.004, 0), bmt()));
      }
      for (const q of D.loaves.concat(D.wafers)) q.visible = false;
      // הזרמים: השמן והמים מן הכד, הסלת מן הסל, הבלילה מן הקערה
      D.stream = mk(new CylinderGeometry(0.012, 0.016, 1, 6).translate(0, -0.5, 0), oilM); D.stream.castShadow = false; D.stream.visible = false;
      D.flourS = mk(tm_pourG(0.026, 0.05, 6), flourM);   /* LUMP_702: זרם עם גרגירים (עד כאן גליל חלק) */ D.flourS.castShadow = false; D.flourS.visible = false;
      D.fly = mk(new SphereGeometry(0.05, 8, 6), std(0xeadfa6, { roughness: 0.8 })); D.fly.visible = false;   // הקמץ בדרכו אל האש
      const tagMat = (text) => {
        const cv = document.createElement("canvas"), c = cv.getContext("2d"), fs = 46, font = "600 " + fs + "px 'Segoe UI', Arial, sans-serif";
        c.font = font; const w = Math.ceil(c.measureText(text).width) + 36, h = fs + 26; cv.width = w; cv.height = h; c.font = font;
        c.fillStyle = "rgba(42,32,22,0.84)"; const r = 14;
        c.beginPath(); c.moveTo(r, 0); c.lineTo(w - r, 0); c.quadraticCurveTo(w, 0, w, r); c.lineTo(w, h - r); c.quadraticCurveTo(w, h, w - r, h); c.lineTo(r, h); c.quadraticCurveTo(0, h, 0, h - r); c.lineTo(0, r); c.quadraticCurveTo(0, 0, r, 0); c.fill();
        c.fillStyle = "#ffe7a8"; c.textAlign = "center"; c.textBaseline = "middle"; c.direction = "rtl"; c.fillText(text, w / 2, h / 2 + 2);
        const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace;
        const sp = new Sprite(new SpriteMaterial({ map: tx, depthTest: false, transparent: true })); sp.renderOrder = 45; sp.center.set(0.5, 0); sp.scale.set(0.46 * w / h, 0.46, 1); sp.visible = false; G.add(sp); return sp;
      };
      D.tagO = tagMat("בעל המנחה"); D.tagP = tagMat("כהן");
      return D;
    };
    // ---- המקומות, בעולם. העמדה - על ציר המזבח והכבש (x 55.5), לפני רגלי הכבש ובין האכסדרה (z 61) לבין הכבש; קרן המזבח, שלחן הכסף
    // והכבש - עם המזבח (A.D, RX, RZ)
    const PL = () => {
      const A = AL(), Z = A.D, RX = A.RX, RZ = A.RZ;
      const SX0 = 55.5 + RX, OZ = 59.9, TZc = OZ - 0.32 - TD / 2;
      const RT = SH.rampTables, SV = RT && RT.silver ? RT.silver : [40, 18.2], STOP = RT && RT.top ? RT.top : 1.5;
      const CX = A.x0, CZ = A.z1 + Z, SVx = SV[0] + RX, SVz = SV[1] + RZ + Z;
      // SALT_SE_501 (יוני, 9.12.2026, תשובה 14 ״א״ - ״שים לב גם לשאר ההדגמות הרלוונטיות לשינוי זה״): ערמת המלח שבראש המזבח עברה אל
      // הקרן הדרומית מזרחית, בשפה המזרחית (40-altar.js) - הכהן עומד במקום הילוך הכהנים שממערב לה, ומשם אל האש - מדרום למערכה
      // SALT_YOSE_701: במזבח הראשון של רבי יוסי (28 על 28) הערמה ארבע אמות צפונה מכאן, עם הקרן (RZ)
      const SALT = [69.1, 7.6 + RZ + Z], SAL0 = [68.0, 7.6 + RZ + Z], sd = Math.hypot(SAL0[0] - SALT[0], SAL0[1] - SALT[1]);
      // MINCHA_LANE_701 (הסריקה הכללית, 23.12.2026 - אותה הדגמה בשיטות האחרות): הנתיב שממערב לשני השולחנות נמדד לפי מקומם בשיטה הנבחרת (LX). במזבח הראשון של
      // רבי יוסי הקרן זזה ארבע אמות מזרחה והשולחנות שתיים, ובכבשים של התוספות השולחנות זזים מערבה - ושם הכהן עלה עליהם. PV - הפנייה שמצפון להם
      const MT = (x, lz) => { const q = typeof SH.yoseMap === "function" ? SH.yoseMap(x, lz) : [x, lz]; return [q[0], q[1] + Z]; };
      const LX = Math.min(CX - 1.1, SVx - 1.35), PCx = CX - 0.95, SVPx = SVx - 1.25, moved = SVPx < PCx - 0.3;
      return { A, Z, SX0, OZ, TZc, LX, PV: moved ? [SVPx, SVz - 3.6] : null, OWN: [SX0, OZ], PRH: [SX0, TZc - TD / 2 - 0.32], BR: [SX0 - 2.8, TZc], OV: [SX0 + 2.8, TZc],
        CX, CZ, PC: [CX - 0.95, CZ + 1.05], AIS: [LX, CZ + 6.8], SVx, SVz, STOP, SVP: [SVx - 1.25, SVz],
        RAMPX: 60.9 + RX, FOOT: 41.9 + RZ + Z, TOPZ: 12.2 + RZ + Z,
        SALT, SALTP: [SALT[0] + (SAL0[0] - SALT[0]) / sd * 1.0, SALT[1] + (SAL0[1] - SALT[1]) / sd * 1.0], MIDF: MT(59.2, 6.2), FIREP: MT(58.6, 1.0), PYRE: MT(61.9, 1.0) };   // YOSE_ALTAR_701: ליד המערכה - כפי שהיא במזבח של רבי יוסי (עד כאן פסע שם על שפתה)
    };
    const FL = (x, z) => fl(x, z, F + 14, 30);
    // ---- הזמנים (שניות ההדגמה). מנחת הסלת; אחריה ארבע האפויות, כל אחת BK משלה
    const T = { enter: 0, arrive: 4.0, put: 4.2, oil1: 5.8, flour: 8.2, oil2: 11.0, mix: 12.9, toKli: 15.5, pour: 18.2, frank: 20.1, pin: 18.6,
      carry: 22.0, give: 23.4, pass: 24.4, leave: 25.6, cut1: 27.6, near: 30.6, touch: 31.4, down: 33.8, set: 36.6, cup: 37.8, aside: 38.8,
      kometz: 40.0, intoCup: 41.6, gather: 42.8, walk: 44.8, top: 64, salt: 64.3, toFire: 67.5, atFire: 72, burn: 72.4, rest: 74.4, b: [78, 103, 128, 153], bLen: 25, end: 178 };
    const BK = { oil1: 0.3, flour: 1.9, oil2: 4.1, water: 5.5, knead: 6.9, lift: 9.2, go: 9.8, shape: 11.8, bake: 13.8, collect: 16.0, back: 17.4,
      anoint: 19.3, brk: 19.4, brkW: 21.8, pour: 21.2, frank: 22.6, frankW: 23.4, done: 24.6 };
    const NAMES = ["מנחת הסלת", "מנחת המחבת", "מנחת המרחשת", "מנחת מאפה תנור — חלות", "מנחת מאפה תנור — רקיקין"];
    // ---- מסלול של דמות: קטעים. {t0, t1, at, y0, y1} - עומד (ופונה מ־y0 אל y1); {t0, t1, path, y0, y1} - הולך לאורך הקו, בהאצה ובהאטה,
    // ופניו לכיוון ההליכה (מן הנקודה שלפניו אל זו שאחריו - בפינה הוא פונה בהדרגה); בתחילת ההליכה הוא פונה אליה מ־y0, ובסופה אל y1
    const mkWay = (pts) => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, L, len: L[L.length - 1] }; };
    const posOn = (W, s) => { s = clamp(s, 0, W.len); let i = 0; while (i < W.L.length - 2 && s > W.L[i + 1]) i++; const a = W.pts[i], b = W.pts[i + 1], u = (s - W.L[i]) / Math.max(1e-6, W.L[i + 1] - W.L[i]); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; };
    const track = (segs) => {
      // (בהליכה: קודם פונה במקומו אל כיוון הדרך, הולך, ובסוף פונה במקומו אל y1 - כך הוא אף פעם לא הולך הצדה או אחורה; y0 null - כבר פונה לדרך)
      for (const s of segs) if (s.path) {
        s.W = mkWay(s.path);
        const P0 = s.path[0], P1 = s.path[1], Pn = s.path[s.path.length - 1], Pm = s.path[s.path.length - 2];
        s.d0 = Math.atan2(P1[0] - P0[0], P1[1] - P0[1]); s.d1 = Math.atan2(Pn[0] - Pm[0], Pn[1] - Pm[1]);
        if (s.y0 == null) s.y0 = s.d0;
        if (s.y1 == null) s.y1 = s.d1;
        const tIn = Math.min(0.6, Math.abs(ang(s.d0 - s.y0)) / Math.PI * 0.9), tOut = Math.min(0.6, Math.abs(ang(s.y1 - s.d1)) / Math.PI * 0.9);
        s.w0 = s.t0 + tIn; s.w1 = s.t1 - tOut;
      }
      return (t) => {
        let s = segs[0];
        for (const q of segs) if (t >= q.t0) s = q;
        if (s.at) { const dur = Math.max(1e-3, s.t1 - s.t0), ti = clamp(t - s.t0, 0, dur); return { x: s.at[0], z: s.at[1], yaw: angLerp(s.y0, s.y1, sm(ti / dur)), mv: 0, s: 0 }; }
        const W = s.W;
        if (t < s.w0) { const p = W.pts[0]; return { x: p[0], z: p[1], yaw: angLerp(s.y0, s.d0, sm((t - s.t0) / Math.max(1e-3, s.w0 - s.t0))), mv: 0, s: 0 }; }
        if (t > s.w1) { const p = W.pts[W.pts.length - 1]; return { x: p[0], z: p[1], yaw: angLerp(s.d1, s.y1, sm((t - s.w1) / Math.max(1e-3, s.t1 - s.w1))), mv: 0, s: W.len }; }
        const dur = Math.max(1e-3, s.w1 - s.w0), ti = clamp(t - s.w0, 0, dur), ta = Math.min(0.4, dur / 3), v = W.len / (dur - ta);
        const d = ti < ta ? v * ti * ti / (2 * ta) : ti > dur - ta ? W.len - v * (dur - ti) * (dur - ti) / (2 * ta) : v * (ti - ta / 2);
        const p = posOn(W, d), a = posOn(W, d - 0.35), b = posOn(W, d + 0.35);
        const yaw = Math.hypot(b[0] - a[0], b[1] - a[1]) > 1e-4 ? Math.atan2(b[0] - a[0], b[1] - a[1]) : s.d0;
        return { x: p[0], z: p[1], yaw, mv: ti > 0 && ti < dur ? 1 : 0, s: d };
      };
    };
    // the timeline and the two figures' ways - made at the start (the altar's place and measures)
    const TRK = { owner: null, priest: null, key: "" };
    const mkPlan = () => {
      const P = PL(), key = [P.SX0, P.CX, P.CZ, P.SVx, P.SVz, P.FOOT, (SH.kiyorLayout && SH.kiyorLayout.key) || ""].join(",");
      // (MINCHA_LANE_701: ובשיטות שהבור של הכיור עומד בנתיב הזה - סביבו; עד כאן הכהן הלך על פיו. kiyorAvoid - 55-tamid.js)
      const AV = (pts) => (typeof SH.kiyorAvoid === "function" ? SH.kiyorAvoid(pts) : pts);
      if (TRK.key === key) return P;
      TRK.key = key;
      const len = (pts) => mkWay(pts).len;
      const rampPts = [[P.RAMPX, Math.max(P.FOOT + 2.6, P.PRH[1] - 1.2)], [P.RAMPX, P.TOPZ], P.SALTP];
      T.top = T.walk + 0.3 + len(rampPts) / 2.1;
      T.salt = T.top + 0.3; T.toFire = T.salt + 3.2; T.atFire = T.toFire + len([P.SALTP, P.MIDF, P.FIREP]) / 1.9; T.burn = T.atFire + 0.4; T.rest = T.burn + 2.0;
      const b0 = Math.ceil(T.rest + 3.4);
      T.b = [b0, b0 + T.bLen, b0 + 2 * T.bLen, b0 + 3 * T.bLen]; T.end = b0 + 4 * T.bLen;
      const N = Math.PI, E = Math.PI / 2, Wst = -Math.PI / 2, S = 0;
      // בעל המנחה: בא ממערב לאורך האכסדרה, ועומד לפני השולחן; באפויות - אל הכירה (משמאלו) או אל התנור (מימינו), וחוזר
      const os = [{ t0: 0, t1: T.arrive, path: [[P.SX0 - 6.5, P.OZ], P.OWN], y0: null, y1: N }];
      let tp = T.arrive;
      for (let i = 0; i < 4; i++) {
        const b = T.b[i], FX = i >= 2 ? P.OV[0] : P.BR[0], FZ = i >= 2 ? P.OV[1] + 0.74 : P.BR[1] + 0.68;   // (close to it: he bends over it a little only)
        os.push({ t0: tp, t1: b + BK.go, at: P.OWN, y0: N, y1: N },
          { t0: b + BK.go, t1: b + BK.shape - 0.2, path: [P.OWN, [FX, FZ]], y0: N, y1: N },
          { t0: b + BK.shape - 0.2, t1: b + BK.back, at: [FX, FZ], y0: N, y1: N },
          { t0: b + BK.back, t1: b + BK.anoint - 0.1, path: [[FX, FZ], P.OWN], y0: N, y1: N });
        tp = b + BK.anoint - 0.1;
      }
      os.push({ t0: tp, t1: T.end + 5, at: P.OWN, y0: N, y1: N });
      TRK.owner = track(os);
      // הכהן: בא מצפון־מזרח אל מול בעל המנחה (מעבר לשולחן), לוקח ממנו, ופונה ללכת; (מעבר) - בא דרומה מן הקרן, מגיש, הולך אל שלחן
      // הכסף וקומץ; (מעבר) - עולה בכבש בצד ימין (המזרחי), אל המלח, ואל האש
      const cy = yawTo(P.PC[0], P.PC[1], P.CX, P.CZ), sy = yawTo(P.SALTP[0], P.SALTP[1], P.SALT[0], P.SALT[1]), fy = yawTo(P.FIREP[0], P.FIREP[1], P.PYRE[0], P.PYRE[1]);
      TRK.priest = track([
        { t0: T.pin, t1: T.carry + 0.4, path: [[P.SX0 + 5.0, P.PRH[1] - 2.6], [P.SX0 + 1.2, P.PRH[1] - 0.5], P.PRH], y0: null, y1: S },
        { t0: T.carry + 0.4, t1: T.leave, at: P.PRH, y0: S, y1: S },
        { t0: T.leave, t1: T.leave + 3.6, path: [P.PRH, [P.SX0 - 0.5, P.PRH[1] - 0.35], [P.SX0 - 7, P.PRH[1] - 0.35]], y0: S, y1: Wst },
        { t0: T.cut1, t1: T.near, path: AV(P.PV ? [P.AIS, [P.LX, P.PV[1]], P.PC] : [P.AIS, [P.AIS[0] + 0.05, P.PC[1] + 1.6], P.PC]), y0: null, y1: cy },
        { t0: T.near, t1: T.down, at: P.PC, y0: cy, y1: cy },
        { t0: T.down, t1: T.set - 0.2, path: AV(P.PV ? [P.PC, P.PV, P.SVP] : [P.PC, [P.PC[0], P.PC[1] + 1.0], P.SVP]), y0: cy, y1: E },
        { t0: T.set - 0.2, t1: T.walk, at: P.SVP, y0: E, y1: E },
        { t0: T.walk, t1: T.top, path: rampPts, y0: null, y1: sy },
        { t0: T.top, t1: T.toFire, at: P.SALTP, y0: sy, y1: sy },
        { t0: T.toFire, t1: T.atFire, path: [P.SALTP, P.MIDF, P.FIREP], y0: sy, y1: fy },   // (SALT_SE_501: south of the pyre, round its south-west corner)
        { t0: T.atFire, t1: T.end + 5, at: P.FIREP, y0: fy, y1: fy }]);
      return P;
    };
    // ---- הדמות במקומה, וידיה: נקודה במסגרת שלה (a לשמאלו, h גובה מרגליו, f לפניו) לפי המסלול (q); ההטיה הקטנה ביותר שבה כל יד מגיעה
    const OPq = (q, a, h, f, y0) => { const [x, z] = fwd(q.x, q.z, q.yaw, f, a); return new Vector3(x, (y0 != null ? y0 : FL(q.x, q.z)) + h, z); };
    const SHX = KF.sx, SHY = KF.sy, ARM = (KF.up + KF.fo) * 0.985;
    const reachOk = (pts, L) => { const c = Math.cos(L), s = Math.sin(L); for (const [sd, a, h, f] of pts) { const dx = a - sd * SHX, dy = h - SHY * c, dz = f - SHY * s; if (dx * dx + dy * dy + dz * dz > ARM * ARM) return false; } return true; };
    const leanFor = (pts) => { if (reachOk(pts, 0)) return 0; if (!reachOk(pts, 0.5)) return 0.5; let a = 0, b = 0.5; for (let i = 0; i < 14; i++) { const m = (a + b) / 2; if (reachOk(pts, m)) b = m; else a = m; } return b + 0.01; };
    // R: יד אל נקודה; בבדיקה (MN.chk) - נרשם כל מקום שהיד לא הגיעה אליו, יד מאחורי הגב, ויד שעוברת לצד השני (שיכול ידיים)
    // HOLD_RING_502 (יוני, 10.12.2026: ״כל הכלים במנחות של הבעלים לא תפוסים טוב בידים לאורך כל ההדגמה״): עד כאן פרק היד הגיע אל
    // הנקודה שבה אוחזים בכלי (צוואר הכד, שפת הקערה), והאצבעות הסגורות היו כשתי עשיריות אמה הלאה ממנה - הכלי ריחף ליד היד. עכשיו
    // ביד סגורה (grip) מרכז הטבעת של האצבעות מגיע אל הנקודה (פעמיים: היד מכוונת לפי האמה); ומה שמונח ביד - במקום הטבעת או על כף היד
    const ringW = (K, sd, pose, out) => { const A = K.arms[sd], KK = SH.priestKit; const v = KK && KK.handAt ? KK.handAt(sd, pose || "grip").applyQuaternion(A.hd.quaternion).add(A.hd.position) : A.hd.position.clone(); return toW(K, v, out || new Vector3()); };
    const R = (K, sd, P, pose, q) => {
      if (typeof q === "function") q = q(K);
      reach(K, sd, P, pose, q);
      const ring = pose === "grip" && !P._wr && SH.priestKit && SH.priestKit.handAt;
      if (ring) { const tg = P.clone(); for (let i = 0; i < 2; i++) { tg.add(_p.copy(P).sub(ringW(K, sd, "grip", _w))); reach(K, sd, tg, pose, q); } }
      if (MN.chk) {
        const h = ring ? ringW(K, sd, "grip", _w) : handW(K, sd, _w), dd = h.distanceTo(P), L = toL(K, P, _p), who = K === D.owner ? "owner" : "priest";
        if (dd > 0.04) MN.chk.push([+MN.ct.toFixed(2), who, sd, "far", +dd.toFixed(2)]);
        const fz = (P.x - K.st.x) * Math.sin(K.st.yaw) + (P.z - K.st.z) * Math.cos(K.st.yaw);   // (behind his body, not his leaning chest)
        if (fz < 0.05) MN.chk.push([+MN.ct.toFixed(2), who, sd, "behind", +fz.toFixed(2)]);
      }
    };
    // where the hand hangs at rest (the kit's hangW), in the house
    const restW = (q, sd) => OPq(q, sd * (SHX + 0.07), SHY - 0.985 * (KF.up + KF.fo), 0.1);
    // pose: the figure on its way (a little step's rise while it walks), leaning as its hands need, its hands (H: [sd, P, pose, q]); the rest hang
    // (drop: he goes down on his knees so far - the robe hides them - to what lies low, as the heap of salt)
    // STAND_BENT_700 (יוני, 20.12.2026: ״אפשר כיפוף, אבל בעמידה״; והגוף שירד אל תוך המזבח - נמדד: 0.9 אמה בתוך ראש המזבח): st - { pt, u }: עומד
    // על רגליו וכפוף אל pt (ידו הימנית), u - כמה מן הכיפוף; במקום ההורדה אל תוך הרצפה
    const pose = (K, q, H, lean0, drop, st) => {
      const y = FL(q.x, q.z) - (drop || 0) + (q.mv ? 0.016 * Math.abs(Math.sin(q.s * Math.PI / 0.85)) : 0);
      stand(K, q.x, y, q.z, q.yaw, 0);
      let L = lean0 || 0;
      if (H.length) {
        // the lean the hands need where they are going, as much as they have gone there (a hand still coming bends him only so far)
        const Hn = H.filter((h) => !h[1]._loc && !h[1]._nl), pts = Hn.map(([sd, P]) => { const l = toL(K, P, _p); return [sd, l.x, l.y, l.z]; }), gmax = Hn.length ? Math.max(...Hn.map((h) => (h[1]._g != null ? sm(h[1]._g) : 1))) : 0;
        if (pts.length && !(st && st.u > 0.001)) L = Math.max(L, leanFor(pts) * gmax);
      }
      stand(K, q.x, y, q.z, q.yaw, L);
      if (st && st.u > 0.001 && FK.stoopFor) FK.stoopFor(K, [[RH, st.pt]], st.u, { top: 1.05, dmax: 0.75 });   // STAND_BENT_700 (המותניים עד 60 מעלות, והשאר מן הברכיים - הגב אינו מאוזן)
      rest(K);
      const tg = H.map(([sd, P]) => (P._loc ? toW(K, P._loc, new Vector3()) : P._g != null ? new Vector3().lerpVectors(toW(K, hangW(K.arms[sd]), new Vector3()), P, sm(P._g)) : P));
      H.forEach(([sd, , ps, qq], j) => R(K, sd, tg[j], ps || "grip", qq));
      // (in the check: the hands crossed - the right one left of the left one; or one far over to the other side)
      if (MN.chk) {
        const loc = H.map(([sd], j) => [sd, toL(K, tg[j], new Vector3()).x]);
        const l = loc.find((v) => v[0] === LH), r = loc.find((v) => v[0] === RH), who = K === D.owner ? "owner" : "priest";
        if (l && r && l[1] < r[1] - 0.02) MN.chk.push([+MN.ct.toFixed(2), who, 0, "cross", +(l[1] - r[1]).toFixed(2)]);
        for (const [sd, x] of loc) if (sd * x < -0.32) MN.chk.push([+MN.ct.toFixed(2), who, sd, "over", +x.toFixed(2)]);
      }
    };
    // an object's place: at P, turned with yaw, then tipped about its own z (sideways: + to the figure's right) and x (+ forward); a point of it
    const place = (o, P, yaw, tz, tx) => { o.position.copy(P); o.rotation.set(0, yaw, 0); if (tz) o.rotateZ(tz); if (tx) o.rotateX(tx); o.updateMatrix(); return o; };
    // PTOF_NOWARP_700 (סריקת פייבל, 20.12.2026; כ־POUR_WARP_700): o.matrix של יחידה של 58-warp.js כולל את ההזזה המצוירת - הנקודה נלקחת
    // מן המקום עצמו (position, quaternion, scale), במספרי הבית. בראש המזבח ההזזה אפס, ולכן היום אין שינוי
    const _ptM = new Matrix4(), ptOf = (o, x, y, z) => new Vector3(x, y, z).applyMatrix4(_ptM.compose(o.position, o.quaternion, o.scale));
    // a hand moving from rest to a point, staying, and back (g: 0..1 to it, 1..0 back)
    // a point in the figure's own frame (with his lean): where it is as he leant the frame before (for what goes to it); the mark _loc - pose()
    // puts the hand there after this frame's lean (a thing held while he bends goes down with him, and not behind him)
    const OPl = (K, q, a, h, f) => { const st = K.st, near = st && Math.hypot(st.x - q.x, st.z - q.z) < 0.5, L = near && st.lean ? st.lean : 0, c = Math.cos(L), sn = Math.sin(L), y1 = h * c - f * sn, z1 = h * sn + f * c, [x, z] = fwd(q.x, q.z, q.yaw, z1, a); const v = new Vector3(x, (near ? st.y : FL(q.x, q.z)) + y1, z); v._loc = new Vector3(a, h, f); return v; };
    // (the mark _g: pose() blends it from where the hand hangs - in the figure's own frame, as he leans - to P)
    const NL = (v) => { v._nl = true; return v; };   // (a hand that does not bend him: at the fire his bending is set by the time, not by where his hand is)
    const toward = (q, sd, P, g) => { if (g >= 1) return P; const v = P.clone(); v._g = clamp(g, 0, 1); return v; };
    // ===== ONE FRAME
    const apply = (t) => {
      const d = build(), P = mkPlan(); MN.ct = t;
      const O = d.owner, K = d.priest;
      const y0 = FL(P.SX0, P.OZ);
      d.table.position.set(P.SX0, y0, P.TZc); d.table.rotation.set(0, 0, 0);
      d.brazier.position.set(P.BR[0], FL(P.BR[0], P.BR[1]), P.BR[1]);
      d.oven.position.set(P.OV[0], FL(P.OV[0], P.OV[1]), P.OV[1]);
      // reset what each frame decides
      for (const q of [d.basketFill, d.mixFill, d.stream, d.flourS, d.dough, d.handful, d.salt, d.fly, d.cupFill, d.cupFrank, d.pinch]) q.visible = false;
      for (const q of d.loaves.concat(d.wafers)) q.visible = false;
      for (let i = 0; i < 5; i++) { d.kliFill[i].visible = false; d.pieces[i].visible = false; d.frank[i].visible = false; d.kli[i].visible = false; }
      d.machavat.visible = d.marcheshet.visible = false;
      // ---- which part: the fine flour (s 0) or a baked one (s 1..4, u its own time)
      let s = 0, u = t;
      for (let i = 0; i < 4; i++) if (t >= T.b[i]) { s = i + 1; u = t - T.b[i]; }
      // ---- the owner's table, in his frame as he stands before it: a to his left, d from the near edge (its top TT)
      const qO = TRK.owner(t), qT = { x: P.SX0, z: P.OZ, yaw: Math.PI };
      const TP = (a, dd, h) => OPq(qT, a, TT + (h || 0), 0.32 + dd, y0);
      const AT = { basket: [0.5, 0.82], mixer: [0, 0.35], jug: [-0.62, 0.3], wjug: [0.62, 0.3], frankCup: [-0.5, 0.82], kli: [0, 0.82] };
      const SLOT = [null, [1.2, 0.82], [-1.2, 0.82], [1.2, 0.3], [-1.2, 0.3]];
      place(d.basket, TP(...AT.basket), Math.PI); place(d.mixer, TP(...AT.mixer), Math.PI); place(d.jug, TP(...AT.jug), Math.PI); place(d.wjug, TP(...AT.wjug), Math.PI);
      place(d.frankCup, TP(...AT.frankCup), Math.PI);
      const H = [];   // the owner's hands this frame
      let lean0 = 0;
      // the jug (one hand): from its place to above a point of the table, tipped toward the other hand (k: 0 rest .. 1 pour), the stream to y
      const jugAct = (J, sd, from, tgt, t0, t1, m, hb, he, wig) => {
        // OIL_POUR_603 (בדיקת ההערות מול 6.0.2, 69: ״שפיכת השמן במנחות - רגע השפיכה לא נתפס״): השלבים היו באורך קבוע, וכל יציקה שקצרה
        // משתי שניות ורבע (כולן חוץ ממשיחת הרקיקים) לא הגיעה לנטייה המלאה - הכד לא נטה די, והזרם לא נראה אף פעם. עכשיו השלבים מתכווצים
        // לפי משך היציקה, והזרם נראה בכל אחת
        const kq = Math.min(1, (t1 - t0) / 2.6);
        const g1 = win(t, t0, t0 + 0.45 * kq), g2 = win(t, t0 + 0.45 * kq, t0 + 0.95 * kq), tilt = 1.75 * win(t, t0 + 0.95 * kq, t0 + 1.3 * kq) * (1 - win(t, t1 - 0.85 * kq, t1 - 0.55 * kq)), g4 = win(t, t1 - 0.55 * kq, t1 - 0.15 * kq), gr = win(t, t1 - 0.15 * kq, t1 + 0.25);
        const th = sd === RH ? -tilt : tilt;   // (the right hand tips it to his left, the left to his right)
        const mouthA = (sd === RH ? 1 : -1) * JUG_MOUTH * Math.sin(1.75);
        const P1 = new Vector3().lerpVectors(TP(from[0], from[1]), TP(tgt[0] - mouthA * 0.92 + (wig ? wig(t) : 0), tgt[1], hb || 0.38), sm(g2) * (1 - sm(g4)));
        place(J, P1, Math.PI, th);
        const neck = ptOf(J, 0, JUG_NECK, 0);
        if (t < t1 + 0.25) H.push([sd, gr > 0 ? toward(qO, sd, neck, 1 - gr) : toward(qO, sd, neck, g1), "grip"]);
        if (tilt > 1.5) { const lip = ptOf(J, 0, JUG_MOUTH, 0), yS = TP(tgt[0], tgt[1], he || 0.04).y; d.stream.visible = true; d.stream.material = m; d.stream.position.copy(lip); d.stream.scale.set(1, Math.max(0.02, lip.y - yS), 1); }
      };
      // a two-handed vessel (its side points ±w at height hw), from a place to a place, tipped (tz sideways, tx forward)
      const twoAct = (o, w, hw, yaw, Pa, Pb, g, tz, tx, gIn, gOut) => {
        place(o, new Vector3().lerpVectors(Pa, Pb, sm(g)), yaw, tz, tx);
        const L = ptOf(o, w, hw, 0), Rr = ptOf(o, -w, hw, 0);
        H.push([LH, toward(qO, LH, L, gIn), "grip"], [RH, toward(qO, RH, Rr, gIn), "grip"]);
        if (gOut > 0) { H[H.length - 2][1] = toward(qO, LH, L, 1 - gOut); H[H.length - 1][1] = toward(qO, RH, Rr, 1 - gOut); }
      };
      const mixLevel = (h, m) => { if (h > 0.004) { d.mixFill.visible = true; d.mixFill.material = m; d.mixFill.position.set(0, 0.025 + h / 2, 0); d.mixFill.scale.set(1, h, 1); } };
      const kliLevel = (i, h, m) => { if (h > 0.004) { const f = d.kliFill[i]; f.visible = true; if (m) f.material = m; f.position.set(0, 0.025 + h / 2, 0); f.scale.set(1, h, 1); } };
      const basketLevel = (h) => { if (h > 0.004) { d.basketFill.visible = true; d.basketFill.position.set(0, 0.025 + h / 2, 0); d.basketFill.scale.set(1, h, 1); } };
      // the frankincense: a pinch from its cup (right hand) onto a vessel
      const frankAct = (i, t0) => {
        const cupP = TP(AT.frankCup[0], AT.frankCup[1], 0.08), kP = d.kli[i].position.clone().add(new Vector3(0, 0.16, 0));
        const g1 = win(t, t0, t0 + 0.4), g2 = win(t, t0 + 0.5, t0 + 0.9), gr = win(t, t0 + 1.0, t0 + 1.4);
        const hp = new Vector3().lerpVectors(cupP, kP, sm(g2));
        if (t < t0 + 1.4) { H.push([RH, gr > 0 ? toward(qO, RH, hp, 1 - gr) : toward(qO, RH, hp, g1), "fist"]); if (g1 >= 1 && g2 < 1) { d.pinch.visible = true; d.pinch.position.copy(ringW(O, RH, "fist", _w)); } }
        if (t >= t0 + 0.9) d.frank[i].visible = true;
      };
      // ======= the fine flour (s 0)
      if (s === 0) {
        const k0 = d.kli[0]; k0.visible = true;
        let kliPos = TP(...AT.kli), kliYaw = Math.PI, kliHeld = false;
        // he comes with the silver basket in his two hands, sets it down on the table (its back left)
        if (t < T.put + 1.2) {
          const carry = OPq(qO, 0, 1.78, 0.42), g = win(t, T.put, T.put + 1.0);
          twoAct(d.basket, R_BSK + 0.01, 0.1, qO.yaw, carry, TP(...AT.basket), g, 0, 0, 1, win(t, T.put + 0.8, T.put + 1.2));
          if (g < 1) d.basket.rotation.y = qO.yaw;
          basketLevel(0.11);
        } else basketLevel(t < T.flour + 1.2 ? 0.11 : 0.07);
        // ״ונותן שמן בכלי״ - the oil into the mixing bowl
        if (t >= T.oil1 && t < T.oil1 + 2.2) jugAct(d.jug, RH, AT.jug, AT.mixer, T.oil1, T.oil1 + 2.0, oilM);
        // ״ואחר כך נותן עליו את הסלת״ - the basket over the bowl, tipped toward his right
        if (t >= T.flour && t < T.flour + 2.6) {
          const g1 = win(t, T.flour, T.flour + 0.4), g2 = win(t, T.flour + 0.45, T.flour + 0.95), tilt = 1.45 * win(t, T.flour + 0.95, T.flour + 1.3) * (1 - win(t, T.flour + 1.9, T.flour + 2.1)), g4 = win(t, T.flour + 2.1, T.flour + 2.35), go = win(t, T.flour + 2.35, T.flour + 2.6);
          twoAct(d.basket, R_BSK + 0.01, 0.1, Math.PI, TP(...AT.basket), TP(0.27, 0.36, 0.5), g2 * (1 - g4), tilt, 0, g1, go);
          if (t > T.flour + 1.6) basketLevel(0.11 - 0.04 * win(t, T.flour + 1.2, T.flour + 1.9)); else if (t < T.flour + 1.2) basketLevel(0.11);
          if (tilt > 1.3) { const lip = ptOf(d.basket, -R_BSK, 0.17, 0); d.flourS.visible = true; d.flourS.rotation.y = Math.floor(t * 16) * 2.4; d.flourS.position.copy(lip); d.flourS.scale.set(1, Math.max(0.02, lip.y - TP(0, 0.35, 0.06).y), 1); }
        }
        if (t >= T.oil2 && t < T.oil2 + 1.8) jugAct(d.jug, RH, AT.jug, AT.mixer, T.oil2, T.oil2 + 1.6, oilM);
        // ״ובולל הסלת בו״ - the right hand round in the bowl, the left on its rim
        if (t >= T.mix && t < T.mix + 2.2) {
          const g = win(t, T.mix, T.mix + 0.35), gr = win(t, T.mix + 1.85, T.mix + 2.2), ph = (t - T.mix) * 7, c = TP(0, 0.35, 0.1);
          const hp = new Vector3(c.x + Math.cos(ph) * 0.08, c.y, c.z + Math.sin(ph) * 0.08), rim = TP(R_MIX + 0.01, 0.35, 0.15);
          H.push([RH, gr > 0 ? toward(qO, RH, hp, 1 - gr) : toward(qO, RH, hp, g), "rest"], [LH, gr > 0 ? toward(qO, LH, rim, 1 - gr) : toward(qO, LH, rim, g), "grip"]);
        }
        // the bowl's level: the oil, the flour on it, the oil again (yellowish, mixed); poured out into the vessel of service
        const lvl = t < T.oil1 + 1.2 ? 0 : t < T.flour + 1.2 ? 0.015 : t < T.toKli + 1.0 ? 0.015 + 0.06 * win(t, T.flour + 1.2, T.flour + 1.9) : 0.075 * (1 - win(t, T.toKli + 1.0, T.toKli + 1.6));
        mixLevel(lvl, t < T.oil2 + 1.0 ? flourM : mixM);
        // ״ואחר כך נותנה בכלי שרת״ - the bowl in his two hands, over the vessel, tipped forward
        if (t >= T.toKli && t < T.toKli + 2.4) {
          const g1 = win(t, T.toKli, T.toKli + 0.4), g2 = win(t, T.toKli + 0.45, T.toKli + 0.95), tilt = 1.3 * win(t, T.toKli + 0.95, T.toKli + 1.25) * (1 - win(t, T.toKli + 1.7, T.toKli + 1.9)), g4 = win(t, T.toKli + 1.9, T.toKli + 2.2), go = win(t, T.toKli + 2.2, T.toKli + 2.4);
          twoAct(d.mixer, R_MIX + 0.01, 0.09, Math.PI, TP(...AT.mixer), TP(0, 0.6, 0.45), g2 * (1 - g4), 0, tilt, g1, go);
          if (tilt > 1.1) { const lip = ptOf(d.mixer, 0, 0.15, R_MIX); d.flourS.visible = true; d.flourS.rotation.y = Math.floor(t * 16) * 2.4; d.flourS.material = mixM; d.flourS.position.copy(lip); d.flourS.scale.set(1, Math.max(0.02, lip.y - TP(0, 0.82, 0.1).y), 1); }
        }
        if (t >= T.toKli + 1.0) kliLevel(0, 0.07 * win(t, T.toKli + 1.0, T.toKli + 1.7), mixM);
        // ״וצק לתוכה שמן״
        if (t >= T.pour && t < T.pour + 1.8) jugAct(d.jug, RH, AT.jug, AT.kli, T.pour, T.pour + 1.6, oilM);
        // ״ונותן עליה לבונתה״
        place(k0, kliPos, kliYaw);
        if (t >= T.frank && t < T.carry) frankAct(0, T.frank);
        // ״ומוליכה אצל כהן״: he lifts it to before him, and over the table into the priest's hands
        if (t >= T.carry && t < T.pass + 0.6) {
          const g1 = win(t, T.carry, T.carry + 0.35), g2 = win(t, T.carry + 0.4, T.carry + 1.1), g3 = win(t, T.give, T.pass), go = win(t, T.pass, T.pass + 0.6);
          const Pa = TP(...AT.kli), Pb = TP(0, 0.22, 0.32), Pc = TP(0, 0.55, 0.35);
          const at = g3 > 0 ? new Vector3().lerpVectors(Pb, Pc, sm(g3)) : new Vector3().lerpVectors(Pa, Pb, sm(g2));
          if (t < T.pass) { twoAct(k0, R_KLI + 0.01, 0.07, Math.PI, at, at, 1, 0, 0, g1, 0); kliHeld = true; }
          else { place(k0, Pc, 0); const L = ptOf(k0, -R_KLI - 0.01, 0.07, 0), Rr = ptOf(k0, R_KLI + 0.01, 0.07, 0); H.push([LH, toward(qO, LH, ptOf(k0, -R_KLI - 0.01, 0.07, 0), 1 - go), "grip"], [RH, toward(qO, RH, ptOf(k0, R_KLI + 0.01, 0.07, 0), 1 - go), "grip"]); kliPos = Pc; kliYaw = 0; void L; void Rr; }
        }
        if (t < T.pass) kliLevel(0, t >= T.toKli + 1.0 ? 0.07 : 0, mixM);
        // ---- THE PRIEST (only the fine flour's way)
        K.G.visible = t >= T.pin && t < T.b[0] - 0.59;   // STAY_702 (M-113): עד חיתוך המצלמה (עד כאן נעלם לעינינו ליד האש, שתי שניות לפניו)
        if (K.G.visible) {
          const qK = TRK.priest(t), HK = [], post = []; let heapS = null;   // (STAND_BENT_700)
          const tabY = FL(P.SVP[0], P.SVP[1]) + P.STOP;
          const carryP = () => OPq(qK, 0, 1.92, 0.44);
          const SVk = new Vector3(P.SVx - 0.45, tabY, P.SVz + 0.28), SVc = new Vector3(P.SVx - 0.45, tabY, P.SVz - 0.3);
          let kP = null;
          // the cup: on the silver table; from T.cup in his left hand, by its rim; it goes with his hand (and tips over the fire at the end)
          const inHand = t >= T.cup + 0.8, tipC = t >= T.burn ? 1.6 * win(t, T.burn, T.burn + 0.5) * (1 - win(t, T.burn + 1.2, T.burn + 1.8)) : 0;
          let cupP = SVc.clone(), cupYaw = Math.PI / 2;
          if (t >= T.cup) { cupYaw = qK.yaw; cupP = inHand ? OPl(K, qK, 0.26, 1.86, 0.46) : new Vector3().lerpVectors(SVc, OPq(qK, 0.26, 1.86, 0.46), sm(win(t, T.cup + 0.45, T.cup + 0.8))); }
          place(d.cup, cupP, cupYaw, 0, tipC);
          if (inHand) HK.push([LH, OPl(K, qK, 0.41, 1.91, 0.46), "grip"]);
          else if (t >= T.cup) HK.push([LH, toward(qK, LH, ptOf(d.cup, 0.15, 0.05, 0), win(t, T.cup, T.cup + 0.4)), "grip"]);
          if (inHand) post.push(() => { const h = ringW(K, LH, "grip"); place(d.cup, new Vector3(), cupYaw, 0, tipC); const off = ptOf(d.cup, 0.15, 0.05, 0); place(d.cup, h.sub(off), cupYaw, 0, tipC); cupP = d.cup.position.clone(); });
          if (t < T.pass) { if (t >= T.give) { const g = win(t, T.give, T.pass); place(k0, k0.position, Math.PI); HK.push([LH, toward(qK, LH, ptOf(k0, -R_KLI - 0.01, 0.07, 0), g), "grip"], [RH, toward(qK, RH, ptOf(k0, R_KLI + 0.01, 0.07, 0), g), "grip"]); } }
          else if (t < T.cut1) { const g = win(t, T.pass, T.pass + 0.9); kP = new Vector3().lerpVectors(TP(0, 0.55, 0.35), carryP(), sm(g)); }
          else if (t < T.set) {
            kP = carryP();
            // ״ומגישה בקרן דרומית מערבית כנגד חדה של קרן״: the vessel to the corner's edge, and back
            if (t >= T.touch && t < T.down) { const tc = new Vector3(P.CX - 0.16, FL(P.PC[0], P.PC[1]) + 1.55, P.CZ + 0.16), g = win(t, T.touch, T.touch + 0.8) * (1 - win(t, T.down - 1.0, T.down - 0.2)); kP = new Vector3().lerpVectors(carryP(), tc, sm(g)); }
            if (t >= T.set - 0.2) { const g = win(t, T.set - 0.2, T.set + 0.7); kP = new Vector3().lerpVectors(carryP(), SVk, sm(g)); }
          } else kP = SVk.clone();
          if (kP) {
            place(k0, kP, qK.yaw); kliPos = kP; kliYaw = qK.yaw;
            const gOut = win(t, T.set + 0.7, T.set + 1.1);
            if (gOut < 1) HK.push([LH, toward(qK, LH, ptOf(k0, R_KLI + 0.01, 0.07, 0), 1 - gOut), "grip"], [RH, toward(qK, RH, ptOf(k0, -R_KLI - 0.01, 0.07, 0), 1 - gOut), "grip"]);
          }
          // at the silver table: the frankincense aside; the handful; into the cup; the frankincense gathered onto it
          // KEMITZAH_502 (יוני, 10.12.2026: ״בשתי הקריאות התפיסה לא נכונה והקמיצה ממש לא ברורה״): עד כאן היד נלחצה אל הסלת מלמעלה
          // וגב היד למעלה, האצבעות יצאו דרך דופן הכלי, והקמץ היה כדור ליד פרק היד, לא בתוכה. עכשיו, בשתי הקריאות, כפירוש רש״י ל״כדקמצי
          // אינשי״ (מנחות יא:, רש״י 2186:451): ״מכניס צדי אצבעותיו ודוחק בקמח והקמח נכנס בתוך ידו״ - והכסף משנה (4257:683) מביא אותו
          // ללשון הרמב״ם ״כדרך שקומץ כל האדם״; והברטנורא (635:21) לאותה לשון במשנה ״פושט את אצבעותיו על פס ידו״: ״מכניס צדי אצבעותיו
          // בקמח ומכניס הקמח לתוך ידו״. לא ״בראשי אצבעותיו... ופס ידו כלפי קמח״ ולא ״מן הצדדין״ (גב היד על הקמח) - ״דכל הני אבעיא לן
          // בגמרא ועלו בתיקו״ (תוספות יום טוב, 950:25). היד על צדה, הזרת למטה, נכנסת אל הסלת ונסגרת - לרמב״ם כל האצבעות (kmz5), לרש״י
          // שלש, והקטנה והאגודל ישרות (kmz3, hand.js); הקמץ בתוך היד; לרש״י ״הופך גב ידו למטה כדי שלא יפול מן הקומץ כלום״ (רש״י
          // 2186:436). ולכלי שבידו השמאלית - היד נהפכת ונפתחת, והקמץ נופל לתוכו. המקומות, הזמנים והזוויות - בחירות מודל
          const kometzTaken = t >= T.kometz + 0.85, rs = MN.kem === "rashi";
          if (t >= T.aside && t < T.gather) {
            const yS = 0.095, kL = (x, y, z) => ptOf(k0, x, y, z), cy = Math.cos(qK.yaw), sy = Math.sin(qK.yaw);
            const toWd = (v) => new Vector3(v.x * cy + v.z * sy, v.y, -v.x * sy + v.z * cy).normalize();   // (מסגרתו - x לשמאלו, z לפניו - אל העולם)
            const SIDE = [new Vector3(-0.1, -0.35, 1), new Vector3(1, 0, 0)], UPP = [new Vector3(0.12, -0.12, 1), new Vector3(0, 1, 0)], DWN = [new Vector3(0, -0.45, 1), new Vector3(0.15, -1, 0.1)];
            const mixD = (A, B, u) => [new Vector3().lerpVectors(A[0], B[0], u), new Vector3().lerpVectors(A[1], B[1], u)];
            let Pm, FN, ps = "flat", lump = 0, drop = -1, g0 = 1;
            if (t < T.kometz) {
              // ״ומסלק את כל לבונתה לצד אחד״: כף היד למטה, קצות האצבעות ליד הלבונה, ודוחף אותה לשמאלו - בתוך הכלי
              const g2 = win(t, T.aside + 0.45, T.aside + 0.95), up = win(t, T.aside + 1.0, T.kometz);
              g0 = win(t, T.aside, T.aside + 0.4); FN = [new Vector3(0.3, -0.55, 1), new Vector3(0, -1, 0.3)];
              Pm = kL(-0.07 + 0.1 * g2, yS + 0.03 + 0.1 * up, -0.02 * g2).addScaledVector(toWd(FN[0]), -0.2);
              ps = "flat";
            } else if (t < T.intoCup) {
              // הקמיצה: היד מסתובבת על צדה מעל הסלת, נכנסת בה, נסגרת, ועולה עם הקמץ (לרש״י - נהפכת, גב היד למטה)
              const gDn = win(t, T.kometz + 0.3, T.kometz + 0.65), gUp = win(t, T.kometz + 0.95, T.kometz + 1.4), gTn = rs ? gUp : 0;
              FN = t < T.kometz + 0.3 ? mixD([new Vector3(0.3, -0.55, 1), new Vector3(0, -1, 0.3)], SIDE, win(t, T.kometz, T.kometz + 0.3)) : mixD(SIDE, UPP, gTn);
              Pm = kL(-0.05, lerp(yS + 0.17, yS + 0.02, gDn) + 0.2 * gUp, -0.06);
              ps = t < T.kometz + 0.68 ? "flat" : t < T.kometz + 0.78 ? "rest" : (rs ? "kmz3" : "kmz5");
              lump = t >= T.kometz + 0.78 ? 1 : 0;
            } else {
              // ״ונותן הקמץ לכלי שרת״: מעל הכלי שבשמאלו, היד נהפכת ונפתחת, והקמץ נופל לתוכו
              const gGo = win(t, T.intoCup, T.intoCup + 0.6), gRel = win(t, T.intoCup + 0.55, T.intoCup + 0.8), open = t >= T.intoCup + 0.8, gAw = win(t, T.intoCup + 1.0, T.gather);
              const from = kL(-0.05, yS + 0.22, -0.06), over = cupP.clone().add(new Vector3(0, 0.2, 0));
              FN = mixD(rs ? UPP : SIDE, DWN, gRel);
              Pm = new Vector3().lerpVectors(from, over, sm(gGo)).add(new Vector3(0, 0.08 * gAw, 0));
              ps = open ? "open" : (rs ? "kmz3" : "kmz5"); lump = open ? 0 : 1; drop = open ? win(t, T.intoCup + 0.8, T.intoCup + 1.05) : -1;
            }
            const Fw = toWd(FN[0]), wrist = Pm.clone().addScaledVector(Fw, -0.12 * KF.FS / 1.4);   // (פרק היד - מאחורי אמצע כף היד)
            HK.push([RH, toward(qK, RH, wrist, g0), ps]);
            post.push(() => {
              const tg = g0 < 1 ? new Vector3().lerpVectors(toW(K, hangW(K.arms[RH]), new Vector3()), wrist, sm(g0)) : wrist;
              R(K, RH, tg, ps, new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -(K.st.lean || 0)).multiply(handQl(RH, FN[0], FN[1])));
              const hd = K.arms[RH].hd; K.G.updateMatrixWorld(true);
              if (lump) { d.handful.visible = true; d.handful.position.copy(hd.localToWorld(KMZ_LUMP.clone())); hd.getWorldQuaternion(d.handful.quaternion).multiply(KMZ_Q); d.handful.scale.set(1.1, 1.57, 0.76); }
              else if (drop >= 0 && drop < 1) { d.handful.visible = true; const a0 = hd.localToWorld(KMZ_LUMP.clone()), a1 = cupP.clone().add(new Vector3(0, 0.06, 0)); d.handful.position.lerpVectors(a0, a1, drop * drop); d.handful.scale.set(1.1, 1.2, 0.9); }
            });
          }
          if (t >= T.gather && t < T.walk) {
            const c = SVk, fy = kliPos.y + 0.12;
            { const g = win(t, T.gather, T.gather + 1.0), gr = win(t, T.gather + 1.1, T.gather + 1.5), a0 = new Vector3(c.x + 0.1, fy + 0.03, c.z - 0.05), a1 = cupP.clone().add(new Vector3(0, 0.14, 0)); HK.push([RH, toward(qK, RH, new Vector3().lerpVectors(a0, a1, sm(g)), 1 - gr), "fist"]); if (g > 0.05 && g < 0.95) post.push(() => { d.pinch.visible = true; d.pinch.position.copy(ringW(K, RH, "fist", _w)); }); }
          }
          // the frankincense on the vessel: on it, then aside, then gone (gathered)
          if (t < T.gather + 0.2) { const gF = win(t, T.aside + 0.45, T.aside + 0.95); d.frank[0].visible = true; d.frank[0].position.set(0.1 * gF, 0.1, -0.02 * gF); }   // (KEMITZAH_502: עם האצבעות, לא בקפיצה)
          kliLevel(0, kometzTaken ? 0.055 : 0.07, mixM);
          if (t >= T.intoCup + 1.0) d.cupFill.visible = true;   // (KEMITZAH_502: כשהקמץ נופל לתוכו)
          if (t >= T.gather + 1.0) d.cupFrank.visible = true;
          if (t >= T.salt && t < T.toFire) {
            // ״ומולחו״: a pinch from the heap of salt on the altar's top onto the handful (he bends to the heap, the cup in his hand with him)
            const hx = lerp(P.SALTP[0], P.SALT[0], 0.8), hz = lerp(P.SALTP[1], P.SALT[1], 0.8), hp0 = cupP.clone().add(new Vector3(0, 0.15, 0)), heap = new Vector3(hx, FL(hx, hz) + 0.3, hz);
            heapS = heap;   // STAND_BENT_700   // (HOLD_RING_502: על פני הערמה, בצדה הקרוב - לא בגובה הרצפה, שהיד לא הגיעה אליו)
            const g1 = win(t, T.salt, T.salt + 0.8) * (1 - win(t, T.salt + 1.3, T.salt + 2.1)), gr = win(t, T.salt + 2.4, T.salt + 2.9);
            HK.push([RH, toward(qK, RH, new Vector3().lerpVectors(hp0, heap, sm(g1)), t < T.salt + 0.5 ? win(t, T.salt, T.salt + 0.5) : 1 - gr), "fist"]);
            if (t > T.salt + 0.9 && t < T.salt + 2.3) post.push(() => { d.salt.visible = true; d.salt.position.copy(ringW(K, RH, "fist", _w)); });
          }
          if (t >= T.burn) {
            // ״ונותנו על גבי האשים מכלי שרת״: the cup tipped forward, the handful flies onto the pyre
            const g = win(t, T.burn, T.burn + 1.4), py = new Vector3(P.PYRE[0], TOP + 1.6, P.PYRE[1]);
            post.push(() => { if (g > 0.2 && g < 0.98) { const u2 = (g - 0.2) / 0.78; d.fly.visible = true; d.fly.position.set(lerp(cupP.x, py.x, u2), lerp(cupP.y + 0.1, py.y, u2) + Math.sin(u2 * Math.PI) * 0.8, lerp(cupP.z, py.z, u2)); } });
            if (g > 0.2) { d.cupFill.visible = false; d.cupFrank.visible = false; }
          }
          const dropS = t >= T.salt && t < T.toFire ? win(t, T.salt, T.salt + 0.7) * (1 - win(t, T.salt + 2.2, T.salt + 2.9)) : 0;
          pose(K, qK, HK, 0, 0, heapS && dropS > 0 ? { pt: heapS, u: dropS } : null);   // STAND_BENT_700: כפוף אל המלח (עד כאן ירד 0.9 אל תוך ראש המזבח)
          for (const f of post) f();
          d.cup.visible = true;
        } else d.cup.visible = false;
        // the owner, after the giving: at the table, his hands down
        pose(O, qO, H, lean0);
        if (!kliHeld && t < T.carry) place(k0, TP(...AT.kli), Math.PI);
      }
      // ======= the four baked ones (s 1..4): the mixing, the water, the kneading; the brazier (משמאלו) or the oven (מימינו); back; the breaking
      if (s > 0) {
        d.cup.visible = false; K.G.visible = false;
        const i = s, oven = i >= 3, wafers = i === 4, pan = i === 1 ? d.machavat : i === 2 ? d.marcheshet : null;
        if (pan) pan.visible = true;
        const bread = wafers ? d.wafers : d.loaves;
        // the earlier ones' vessels at the table's ends (put there while the eye is at the fire); this one's at the back, in the middle
        for (let j = 1; j < i; j++) { const k = d.kli[j]; k.visible = true; const sl = j === i - 1 && u < BK.shape ? AT.kli : SLOT[j]; place(k, TP(sl[0], sl[1]), Math.PI); d.pieces[j].visible = true; d.frank[j].visible = true; }
        const kw = d.kli[i]; kw.visible = u >= BK.shape || i === 1; place(kw, TP(...AT.kli), Math.PI);
        basketLevel(0.07 - 0.012 * (i - 1) - (u >= BK.flour + 1.2 ? 0.012 : 0));
        // the mixing: the oil, the flour, the oil (the wafers: the flour alone - "לש את הסלת בפושרין")
        if (!wafers && u >= BK.oil1 && u < BK.oil1 + 1.6) jugAct(d.jug, RH, AT.jug, AT.mixer, T.b[i - 1] + BK.oil1, T.b[i - 1] + BK.oil1 + 1.4, oilM);
        if (u >= BK.flour && u < BK.flour + 2.0) {
          const t0 = T.b[i - 1] + BK.flour, g1 = win(t, t0, t0 + 0.35), g2 = win(t, t0 + 0.4, t0 + 0.8), tilt = 1.45 * win(t, t0 + 0.8, t0 + 1.1) * (1 - win(t, t0 + 1.4, t0 + 1.6)), g4 = win(t, t0 + 1.6, t0 + 1.8), go = win(t, t0 + 1.8, t0 + 2.0);
          twoAct(d.basket, R_BSK + 0.01, 0.1, Math.PI, TP(...AT.basket), TP(0.27, 0.36, 0.5), g2 * (1 - g4), tilt, 0, g1, go);
          if (tilt > 1.3) { const lip = ptOf(d.basket, -R_BSK, 0.17, 0); d.flourS.visible = true; d.flourS.rotation.y = Math.floor(t * 16) * 2.4; d.flourS.material = flourM; d.flourS.position.copy(lip); d.flourS.scale.set(1, Math.max(0.02, lip.y - TP(0, 0.35, 0.06).y), 1); }
        }
        if (!wafers && u >= BK.oil2 && u < BK.oil2 + 1.4) jugAct(d.jug, RH, AT.jug, AT.mixer, T.b[i - 1] + BK.oil2, T.b[i - 1] + BK.oil2 + 1.2, oilM);
        // ״לשה בפושרין״: the water from its jug (his left hand), then the kneading with his two hands
        if (u >= BK.water && u < BK.water + 1.4) jugAct(d.wjug, LH, AT.wjug, AT.mixer, T.b[i - 1] + BK.water, T.b[i - 1] + BK.water + 1.2, waterM);
        const mixH = u < BK.flour + 1.0 ? (wafers ? 0 : 0.012) : u < BK.knead ? 0.07 : 0;
        mixLevel(mixH, u < BK.oil2 + 0.8 || wafers ? flourM : mixM);
        if (u >= BK.knead && u < BK.lift) {
          const kp = Math.sin((u - BK.knead) * 8) * 0.5 + 0.5, g = win(u, BK.knead, BK.knead + 0.35), c = TP(0, 0.35, 0.12);
          d.dough.visible = true; d.dough.position.set(c.x, c.y - 0.02, c.z); d.dough.scale.set(0.15 * (1 + 0.1 * kp * (i === 2 ? 1.6 : 1)), 0.08 * (1 - 0.18 * kp), 0.14);
          H.push([LH, toward(qO, LH, TP(0.09, 0.35, 0.14 + 0.05 * kp), g), "rest"], [RH, toward(qO, RH, TP(-0.09, 0.35, 0.14 + 0.05 * (1 - kp)), g), "rest"]);
        }
        // (his bending at the fire: by the time alone - down as he lays them, up while they bake, down as he takes them, up as he goes)
        if (u >= BK.shape && u < BK.back + 0.3) { const Lf = oven ? 0.34 : 0.24; lean0 = Lf * (win(u, BK.shape, BK.shape + 0.45) * (1 - win(u, BK.bake - 0.1, BK.bake + 0.35)) + win(u, BK.collect - 0.35, BK.collect + 0.1) * (1 - win(u, BK.back - 0.15, BK.back + 0.25))); }
        // the dough in his two hands, to the brazier or the oven
        const doughAt = (q) => OPq(q, 0, 1.86, 0.42);
        if (u >= BK.lift && u < BK.shape + 0.1) {
          const g = win(u, BK.lift, BK.lift + 0.5), dp = new Vector3().lerpVectors(TP(0, 0.35, 0.12), doughAt(qO), sm(g));
          d.dough.visible = true; d.dough.position.copy(dp); d.dough.scale.set(0.14, 0.1, 0.13);
          H.push([LH, dp.clone().add(new Vector3(0, 0.02, 0)).addScaledVector(new Vector3(Math.cos(qO.yaw), 0, -Math.sin(qO.yaw)), 0.12), "grip"], [RH, dp.clone().add(new Vector3(0, 0.02, 0)).addScaledVector(new Vector3(Math.cos(qO.yaw), 0, -Math.sin(qO.yaw)), -0.12), "grip"]);
        }
        let doughHand = false;
        // the places of the ten on the pan (round its middle) or on the oven's wall (just under its mouth, round it)
        const spot = (j) => {
          // (על המחבת: סביב נקודה קרובה אליו מעט, עד 0.24 מן האמצע; בתנור: על הדופן שמולו ומשני צדיו, מתחת לפיו - כדי שיגיע בלי להיכנס לתוכם)
          if (pan) { const a = j * 2.39996, r = 0.04 + 0.2 * Math.sqrt((j + 0.5) / 10), b = d.brazier.position; return { p: new Vector3(b.x + Math.cos(a) * r, b.y + PAN_Y + 0.045, b.z + 0.08 + Math.sin(a) * r), rot: null }; }
          const o = d.oven.position, a = Math.PI / 2 + (j - 4.5) * 0.21, r = 0.29 + (j % 2) * 0.015; return { p: new Vector3(o.x + Math.cos(a) * r, o.y + OVEN_H - 0.1 - (j % 2) * 0.05, o.z + Math.sin(a) * r), rot: -a };
        };
        const baked = win(u, BK.bake + 0.3, BK.collect - 0.2);
        const col = (q) => q.material.color.setRGB(lerp(0.91, 0.84, baked), lerp(0.86, 0.62, baked), lerp(0.74, 0.34, baked));
        // shaping onto the pan / the oven's wall: the dough in his left hand, his right takes from it and lays each one down
        if (u >= BK.shape && u < BK.collect) {
          const k = u < BK.bake ? clamp((u - BK.shape - 0.3) / (BK.bake - BK.shape - 0.45) * 10, 0, 10) : 10, n = clamp(Math.floor(k), 0, 10);
          const dHand = OPl(O, qO, 0.4, 1.78, 0.36);
          if (u < BK.bake) {
            d.dough.visible = n < 10; doughHand = true; const sc = 0.14 * Math.cbrt(Math.max(0.05, 1 - n / 10)); d.dough.scale.set(sc, sc * 0.75, sc * 0.95);
            const j = Math.min(9, n), fr = k - n, sp = spot(j).p, toSp = fr < 0.5 ? sm(fr * 2) : sm((1 - fr) * 2);
            H.push([LH, dHand, "flat", palmUpL], [RH, NL(new Vector3().lerpVectors(dHand.clone().addScaledVector(palmFw(qO), 0.12 * KF.FS / 1.4).add(new Vector3(0, 0.08, 0)), sp.clone().add(new Vector3(0, 0.05, 0)), toSp)), "rest"]);
          }
          for (let j = 0; j < n; j++) { const q = bread[j], S2 = spot(j); q.visible = true; q.position.copy(S2.p); if (S2.rot != null) q.rotation.set(0, S2.rot, Math.PI / 2 - 0.25); else q.rotation.set(0, 0, 0); col(q); }
        }
        // the baked ones taken up, one by one, into his left hand (a pile); back to the table; (the wafers: anointed, twice); broken into the vessel
        const b0 = wafers ? BK.brkW : BK.brk, bEnd = b0 + 1.4;
        let pileN = 0, brokeN = 0, hL = null, hR = null;
        if (u >= BK.collect && u < bEnd + 0.5) {
          const k = clamp((u - BK.collect - 0.1) / (BK.back - BK.collect - 0.5) * 10, 0, 10), n = Math.floor(k);
          const hold = u < BK.back ? OPl(O, qO, 0.4, 1.78, 0.36) : OPq(qO, 0.2, 1.82, 0.4), overV = TP(0.1, 0.82, 0.32), overT = TP(0.12, 0.5, 0.36);
          pileN = u < BK.back ? n : 10;
          brokeN = u >= b0 ? clamp(Math.floor((u - b0) / 1.4 * 10), 0, 10) : 0;
          // his left hand: holding the pile; over the table (the wafers, to be anointed); over the vessel; then down
          hL = hold;
          if (wafers && u >= BK.anoint - 0.15) hL = new Vector3().lerpVectors(hold, overT, sm(win(u, BK.anoint - 0.15, BK.anoint + 0.25)));
          if (u >= b0 - 0.4) hL = new Vector3().lerpVectors(wafers ? overT : hold, overV, sm(win(u, b0 - 0.4, b0)));
          if (u >= bEnd) hL = toward(qO, LH, overV, 1 - win(u, bEnd, bEnd + 0.4));
          H.push([LH, hL, "flat", palmUpL]);   // (HOLD_RING_502: הערמה על כף היד, לא ביד סגורה)
          const pileTop = hL.clone().addScaledVector(palmFw(qO), 0.12 * KF.FS / 1.4).add(new Vector3(0, 0.03 + Math.ceil(Math.max(0, pileN - brokeN) / 4) * (wafers ? 0.014 : 0.032), 0));
          if (u < BK.back) {
            // his right hand: from the pile to the next one on the pan / the oven's wall, and back with it
            const j = Math.min(9, n), fr = k - n, sp = spot(j).p, toSp = fr < 0.5 ? sm(fr * 2) : sm((1 - fr) * 2);
            if (n < 10) hR = NL(new Vector3().lerpVectors(pileTop.clone().add(new Vector3(0, 0.03, 0)), sp.clone().add(new Vector3(0, 0.04, 0)), toSp));
            for (let j2 = n; j2 < 10; j2++) { const q = bread[j2], S2 = spot(j2); q.visible = true; q.position.copy(S2.p); if (S2.rot != null) q.rotation.set(0, S2.rot, Math.PI / 2 - 0.25); else q.rotation.set(0, 0, 0); col(q); }
          }
          // ״ויראה לי שאחר אפיה מושח אותם״ - ״מושחן וחוזר ומושחן״: the oil over the pile, from side to side and back
          if (wafers && u >= BK.anoint && u < b0 - 0.4) jugAct(d.jug, RH, AT.jug, [0.12, 0.5], T.b[i - 1] + BK.anoint, T.b[i - 1] + b0 - 0.45, oilM, 0.78, 0.51, (tt) => 0.07 * Math.sin((tt - T.b[i - 1] - BK.anoint) * 4.2));
          // the breaking: ״כופל החלה לשנים והשנים לארבעה ומבדיל״ - his right hand from the pile into the vessel, piece after piece
          if (u >= b0 && u < bEnd + 0.4) {
            const ph = ((u - b0) * 10 / 1.4) % 1, kP = kw.position.clone().add(new Vector3(0, 0.14, 0)), pt = pileTop.clone().add(new Vector3(0, 0.03, 0));
            const P2 = u < bEnd ? new Vector3().lerpVectors(pt, kP, ph < 0.5 ? sm(ph * 2) : sm((1 - ph) * 2)) : kP;
            hR = u < b0 + 0.3 ? toward(qO, RH, P2, win(u, b0, b0 + 0.3)) : u >= bEnd ? toward(qO, RH, kP, 1 - win(u, bEnd, bEnd + 0.4)) : P2;
          }
          if (hR) H.push([RH, hR, "grip"]);
        }
        // the oil on the pieces (the pan and the deep pan: "ויוצק עליה שאר השמן"; the loaves: "ואין בה יציקת שמן"); the frankincense
        if ((i === 1 || i === 2) && u >= BK.pour && u < BK.pour + 1.4) jugAct(d.jug, RH, AT.jug, AT.kli, T.b[i - 1] + BK.pour, T.b[i - 1] + BK.pour + 1.2, oilM);
        const fT = wafers ? BK.frankW : BK.frank;
        if (u >= fT) frankAct(i, T.b[i - 1] + fT);
        pose(O, qO, H, lean0);
        // the dough, the pile - on his left hand as it came to be; the pieces in the vessel
        if (doughHand) d.dough.position.copy(ringW(O, LH, "flat")).add(new Vector3(0, 0.06, 0));   // (HOLD_RING_502: על כף היד הפתוחה)
        if (pileN > 0) { const sp0 = ringW(O, LH, "flat").add(new Vector3(0, 0.025, 0)); for (let j = brokeN; j < pileN; j++) { const q = bread[j], k2 = j - brokeN, ly = Math.floor(k2 / 4), a = (k2 % 4) * Math.PI / 2 + ly * 0.8, r = ly === 2 ? 0.02 : 0.045; q.visible = true; q.rotation.set((k2 % 2 ? 0.12 : -0.12), j * 0.7, 0); q.position.set(sp0.x + Math.cos(a) * r, sp0.y + ly * (wafers ? 0.014 : 0.032), sp0.z + Math.sin(a) * r); col(q); } }   // (a low heap in his palm, four to a layer)
        const pc = win(u, b0, bEnd);
        if (pc > 0.02) { d.pieces[i].visible = true; d.pieces[i].scale.set(1, Math.max(0.15, pc), 1); }
        // the fine flour's vessel went with the priest
        d.kli[0].visible = false;
      }
      // the tags
      const top = 3.25;
      d.tagO.visible = O.G.visible; d.tagO.position.set(O.st.x, O.st.y + top, O.st.z);
      d.tagP.visible = K.G.visible; d.tagP.position.set(K.st.x, K.st.y + top, K.st.z);
    };
    // ===== THE CAPTIONS and THE EYE
    // PSUKIM_700 (יוני, 19.12.2026: ״להדגמות הקרבנות תוסיף את הפסוקים מבלי להוסיף זמן (בכתובית מאוחדת) פס׳ לפני משנה״): הפסוק לפני
    // המשנה, באותה כתובית, בלי להוסיף זמן. כל שורה בטבלה - פסוק אחד, אות באות מן הספרייה; למחוק שורה - והכתובית חוזרת להיות בלי פסוק
    const PSUKIM_700 = {
        "men-0": ["ונפש כי־תקריב קרבן מנחה לה׳ סלת יהיה קרבנו ויצק עליה שמן ונתן עליה לבנה", "ויקרא ב, א"],   // שורה 32 בטבלה (המנחות)
        "men-carry": ["והקריבה אל־הכהן והגישה אל־המזבח", "ויקרא ב, ח"],   // שורה 33 בטבלה (המנחות)
        "men-aside": ["וקמץ משם מלא קמצו מסלתה ומשמנה על כל־לבנתה", "ויקרא ב, ב"],   // שורה 34 בטבלה (המנחות)
        "men-walk": ["וכל־קרבן מנחתך במלח תמלח", "ויקרא ב, יג"],   // שורה 35 בטבלה (המנחות)
        "men-rest": ["והנותרת ממנה יאכלו אהרן ובניו מצות תאכל במקום קדש", "ויקרא ו, ט"],   // שורה 36 בטבלה (המנחות)
        "men-b0": ["ואם־מנחה על־המחבת קרבנך סלת בלולה בשמן מצה תהיה", "ויקרא ב, ה"],   // שורה 37 בטבלה (המנחות)
        "men-brk": ["פתות אתה פתים ויצקת עליה שמן מנחה הוא", "ויקרא ב, ו"],   // שורה 38 בטבלה (המנחות)
        "men-b1": ["ואם־מנחת מרחשת קרבנך סלת בשמן תעשה", "ויקרא ב, ז"],   // שורה 39 בטבלה (המנחות)
        "men-b2": ["וכי תקרב קרבן מנחה מאפה תנור סלת חלות מצת בלולת בשמן", "ויקרא ב, ד"],   // שורה 40 בטבלה (המנחות)
        "men-b3": ["ורקיקי מצות משחים בשמן", "ויקרא ב, ד"],   // שורה 41 בטבלה (המנחות)
    };
    const PV7 = (key, s) => { const v = PSUKIM_700[key]; return v && v[0] ? "״" + v[0] + "״ (" + v[1] + "). " + s : s; };
    const caps = () => [
      [0, PV7("men-0", "״ותשע מנחות היחיד... מנחת הסלת... מנחת המחבת... מנחת המרחשת... מנחת מאפה תנור... מנחת רקיקין והיא באה בנדר ונדבה״ (רמב״ם, מעשה הקרבנות יב, ד)")],
      // SCAN_702 (B-034): הכתובית הראשונה (הפסוק ולשון הרמב״ם) נראתה פחות משלוש שניות. הבאות מתחילות מעט אחריה, עדיין בשעת מעשיהן
      [T.arrive + 0.6, "״מביא אדם סלת מתוך ביתו בקלתות של כסף או של זהב או של שאר מיני מתכות״ (יג, יב) — מנחת הסלת"],
      [T.oil1 + 1.6, "״ונותן שמן בכלי. ואחר כך נותן עליו את הסלת. ואחר כך נותן שמן אחר על הסלת ובולל הסלת בו״ (יג, ה)"],
      [T.toKli, "״ואחר כך נותנה בכלי שרת וצק לתוכה שמן... ונותן עליה לבונתה״ (יג, ה)"],
      [T.carry, PV7("men-carry", "״ומוליכה אצל כהן. והכהן מוליכה אצל המזבח ומגישה בקרן דרומית מערבית כנגד חדה של קרן ודיו״ (יג, יב)")],
      [T.set - 3.6, "״שנים במערב הכבש, אחד של שיש ואחד של כסף... על של כסף כלי שרת״ (שקלים ו, ד) — הכלי על שלחן הכסף, והכלי של הקמץ בידו: ״ואין מקדישין הקמץ בכלי שעל גבי קרקע״ (יב, יג)"],
      MN.kem === "rashi"
        ? [T.aside, PV7("men-aside", "רש״י והברטנורא: ״חופה שלש אצבעותיו על פס ידו וקומץ״ (מנחות יא.); ״זו קמיצה — ממנה מתחיל הקומץ מאותו אצבע שאצל הקטנה״; ״הופך גב ידו למטה כדי שלא יפול מן הקומץ כלום״ (רש״י שם); ובמחבת ובמרחשת ״מוחק בגודלו מלמעלה ובאצבעו קטנה מלמטה, וזו היא עבודה קשה שבמקדש״")]
        : [T.aside, PV7("men-aside", "״ומסלק את כל לבונתה לצד אחד וקומץ ממקום שנתרבה שמנה״ (יג, יב); ״כדרך שקומץ כל האדם פושט אצבעותיו על פס ידו וקומץ״ (יג, יג)")],
      [T.intoCup, "״ונותן הקמץ לכלי שרת ומקדשו בכלי שרת... ומלקט את כל לבונתה ונותנה על הקמץ שבכלי״ (יג, יב)"],
      [T.walk, PV7("men-walk", "״ומעלהו על המזבח ומולחו. ונותנו על גבי האשים מכלי שרת״ (יג, יב)")],
      [T.rest, PV7("men-rest", "״כל המנחות הקרבות לגבי המזבח נקמצות ומקטיר הקמץ כלו על גבי המזבח והשאר נאכל לכהנים״ (יב, ט)")],
      [T.b[0], PV7("men-b0", "מנחת המחבת: ״נותן השמן בכלי ונותן עליו הסלת. ונותן על הסלת שמן אחר ובולל הסלת ואחר כך לשה בפושרין ואופה אותה במחבת״ (יג, ו); ״ומחבת אין לה שפה והבצק שאופין אותו בה קשה כדי שלא יצא מכאן ומכאן״ (יג, ז)")],
      [T.b[0] + BK.brk, PV7("men-brk", "״אופין כל עשרון עשר חלות... כופל החלה לשנים והשנים לארבעה ומבדיל... וכלן פתיתין כזיתים״ (יג, י); ״ונותנה בכלי שרת ויוצק עליה שאר השמן ונותן לבונתה״ (יג, ו)")],
      [T.b[1], PV7("men-b1", "מנחת המרחשת: ״מרחשת יש לה שפה והבצק שאופין אותו עליה רך שהרי יש לה שפה ואינו יוצא״ (יג, ז)")],
      [T.b[2], PV7("men-b2", "מנחת מאפה תנור — חלות: ״בולל הסלת בשמן ולש בפושרין ואופה ופותת ונותן בכלי שרת ונותן עליה לבונתה ואין בה יציקת שמן״ (יג, ח); ״ותנור של מקדש של מתכת היה״ (יב, כג)")],
      [T.b[3], PV7("men-b3", "מנחת מאפה תנור — רקיקין: ״לש את הסלת בפושרין ומושח את הרקיקין בשמן... ויראה לי שאחר אפיה מושח אותם״ (יג, ח)")],
      [T.b[3] + BK.anoint, "״מביא לוג שמן לכל עשרון ומושחן וחוזר ומושחן עד שיכלה כל השמן שבלג״ (יג, ט)"],
      [T.b[3] + BK.done - 2, "״ונותן הפתיתין לכלי שרת ונותן עליה שמנה ולבונתה ומוליכה אצל כהן״ (יג, יב) — ומכאן ואילך בכל אחת כמנחת הסלת: הגשה, קמיצה, מליחה והקטרה"]
    ];
    const keys = () => {
      const P = mkPlan(), V = (x, y, z) => [x, y, z];
      const y0 = FL(P.SX0, P.OZ), yC = FL(P.PC[0], P.PC[1]);
      const open = [V(P.SX0 - 8.5, y0 + 5.0, P.OZ - 6.2), V(P.SX0 - 2.8, y0 + 1.6, P.OZ)];
      const front = [V(P.SX0, y0 + 3.6, P.OZ - 4.1), V(P.SX0, y0 + 1.55, P.OZ - 0.45)];
      const close = [V(P.SX0, y0 + 3.35, P.OZ - 3.45), V(P.SX0, y0 + 2.05, P.OZ - 0.55)];   // (his face in the frame, and the table)
      const prof = [V(P.SX0 + 5.2, y0 + 3.0, P.TZc - 1.6), V(P.SX0, y0 + 1.85, P.TZc)];   // (from the north-east, over the oven's side - not through it)
      // SCAN_702 (C-025): בשתי השניות הראשונות הכהן עוד בא מדרום, והמבט היה על השולחנות הריקים; עכשיו הוא פותח אליו ויורד איתו אל הקרן
      const cornerA = [V(P.CX - 3.8, yC + 4.2, P.CZ - 2.2), V(P.CX + 0.3, yC + 2.3, P.CZ + 4.6)];
      const corner = [V(P.CX - 3.8, yC + 4.2, P.CZ - 2.2), V(P.CX - 0.6, yC + 1.2, P.CZ + 1.2)];   // (from the north-west, over the yesod's corner and its two holes)
      const silv = [V(P.SVx + 2.3, yC + 3.4, P.SVz + 2.3), V(P.SVx - 0.9, yC + 1.75, P.SVz)];
      const brz = [V(P.BR[0] - 2.5, y0 + 3.5, P.OZ - 2.9), V(P.BR[0], y0 + 1.5, P.OZ - 0.7)];   // (the brazier from the north-west and the oven from the north-east - the one the mirror of the other)
      const ovn = [V(P.OV[0] + 2.5, y0 + 3.7, P.OZ - 2.9), V(P.OV[0], y0 + 1.45, P.OZ - 0.75)];
      // on the ramp: ahead of him and to the east, looking back at his face; at the top - the salt and the fire
      const q = (tt) => TRK.priest(tt), rampAt = (tt, ahead, side, up) => { const p = q(tt), y = FL(p.x, p.z); return [V(p.x + side, y + up, p.z - ahead), V(p.x, y + 1.5, p.z)]; };
      const sd2 = [P.SALT[0] - P.SALTP[0], P.SALT[1] - P.SALTP[1]], sn = Math.hypot(...sd2), su = [sd2[0] / sn, sd2[1] / sn];
      // SALT_SIDE_702 (סריקת ההדגמות, C-026): מן הצד, מצפון - הוא כפוף במותניים, ידו בערמה, והכלי בידו האחרת (עד כאן ממולו: גבו וכובעו בלבד, כמי ששוכב)
      const salt = [V(P.SALTP[0] + su[0] * 0.2 + su[1] * 3.5 - su[0] * 0.5, TOP + 2.5, P.SALTP[1] + su[1] * 0.2 - su[0] * 3.5), V(P.SALTP[0] + su[0] * 0.5, TOP + 1.15, P.SALTP[1] + su[1] * 0.5)];
      const fire = [V(P.FIREP[0] - 1.2, TOP + 6.2, P.FIREP[1] + 6.4), V(P.FIREP[0] - 0.2, TOP + 1.1, P.FIREP[1] + 1.4)];   // (high, from the south: over the heap of ash - his way, the pyre, the throw)   // (from the south: his way from the salt to the pyre, his side and the throw)   // (south of him: his side, the pyre, the throw)
      const mx = (P.SALTP[0] + P.FIREP[0]) / 2, mz = (P.SALTP[1] + P.FIREP[1]) / 2, fireA = [V(mx - 1.2, TOP + 6.2, mz + 6.4), V(mx - 0.2, TOP + 1.1, mz + 1.4)];   // (the same eye, over his way's middle)
      const K = [], key = (tt, A) => K.push([tt, A[0], A[1]]);
      const cut = (tt, A, B) => { key(tt - 0.02, A); key(tt, A); key(tt + 0.03, B); key(tt + 0.05, B); };
      key(0, open); key(T.arrive - 0.6, open); key(T.arrive + 0.8, front); key(T.oil1 - 0.4, front); key(T.oil1 + 0.3, close); key(T.frank + 1.0, close);
      key(T.carry - 0.3, prof); key(T.cut1 - 0.1, prof);
      cut(T.cut1, prof, cornerA); key(T.near - 1.4, cornerA); key(T.near + 0.5, corner);
      key(T.down + 0.8, corner); key(T.set - 0.4, silv); key(T.walk - 0.4, silv);
      const r0 = rampAt(T.walk + 0.2, 6.0, 4.0, 3.4), r1 = rampAt((T.walk + T.top) / 2, 6.5, 4.3, 3.6), r2 = rampAt(T.top - 2.6, 6.0, 3.6, 3.6);
      cut(T.walk, silv, r0);
      key((T.walk + T.top) / 2, r1); key(T.top - 2.6, r2); key(T.top + 0.6, salt); key(T.toFire + 0.15, salt);
      cut(T.toFire + 0.2, salt, fireA);
      key(T.atFire - 0.2, fire);
      key(T.rest + 2.4, fire);
      cut(T.b[0] - 0.6, fire, front);
      for (let i = 0; i < 4; i++) {
        const b = T.b[i], fc = i >= 2 ? ovn : brz;   // SCAN_702 (C-025): חוזרים אל השולחן יחד איתו (עד כאן חצי שנייה לפניו, והוא נראה רק בשולי התמונה)
        key(b + 0.6, close); key(b + BK.go - 0.2, close); key(b + BK.shape + 0.2, fc); key(b + BK.back + 0.4, fc); key(b + BK.back + 2.0, close); key(b + T.bLen - 0.2, close);
      }
      key(T.end, front);
      return K;
    };
    // ===== START, STOP
    const W = () => SH.walk;
    const leave = () => {
      if (!MN.saved) return;
      const sv = MN.saved; MN.saved = null;
      G.visible = false;
      if (sv.lg) sv.lg.visible = sv.labels;
      if (SH.demoHour) SH.demoHour.clear();
    };
    const finish = () => { MN.run = false; leave(); };
    //@@include demo-seg
    // DEMO_SEG_501: start(a, b) - the part between a and b alone (MN.off: added to the walk's clock); start() - the whole
    const start = (a, b) => {
      const Wk = W();
      if (!Wk) return false;
      if (typeof SH.stopDemos === "function") SH.stopDemos("menachotDemo");
      MN.off = a > 0 ? a : 0; MN.segB = b > 0 ? b : 0;
      build(); FLC.clear(); TRK.key = ""; mkPlan();
      let lg = null; try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
      MN.saved = { lg, labels: lg ? lg.visible : true };
      if (lg) lg.visible = false;
      G.visible = true;
      MN.run = true;
      apply(MN.off);
      if (MN.off || b > 0) { const sg = tm_seg(keys(), caps(), MN.off, b > 0 ? b : T.end); Wk.run(sg.K, sg.C, finish); }
      else Wk.run(keys(), caps(), finish);
      return true;
    };
    const PARTS = { kemitzah: () => { mkPlan(); return [T.set - 0.2, T.walk + 0.6]; } };
    const focus = (part) => { const P = PARTS[part]; if (!P) return start(); const [a, b] = P(); return start(a, b); };
    const stop = () => { if (!MN.run) return; const Wk = W(); if (Wk && Wk.on) Wk.stop(); else finish(); };
    ctx2.animated.push(() => {
      if (!MN.run) return;
      const Wk = W(); const t = Math.max(0, Wk && typeof Wk.now === "function" ? Wk.now() : 0) + (MN.off || 0);
      try { apply(t); } catch (e) { if (!MN.warned) { MN.warned = true; console.warn("[menachot]", e && e.message); } }
      if (SH.demoHour) SH.demoHour.set(10, "המנחות");
    });
    const walkEntry = () => (SH.demoStops || []).find((q) => q.id === "walk");
    (SH.demoStops || (SH.demoStops = [])).push({
      id: "menachotDemo", running: () => MN.run, stop,
      pause: () => { const w = walkEntry(); if (w) w.pause(); },
      resume: () => { const w = walkEntry(); if (w) w.resume(); },
      paused: () => { const w = walkEntry(); return !!(w && w.paused()); },
      restart: () => { const a = MN.off, b = MN.segB; stop(); start(a, b); }
    });
    SH.menachotKemitzah = { get mode() { return MN.kem; }, set(m) { MN.kem = m === "rashi" ? "rashi" : "rambam"; return MN.kem; } };
    SH.menachotDemo = { start: () => start(), focus, stop, T, BK, fl: (x, z) => FL(x, z), AL, at: (t) => { build(); FLC.clear(); G.visible = true; apply(t); return keys(); }, D: () => D };
    // (הבדיקות: קרן בעולם - מה היא פוגשת ראשון; המידות; המקומות; ובדיקת רגע: הידיים, וכיוון ההליכה מול הפנים)
    { const RC = new Raycaster();
      SH.menachotDemo.dbg = { KF, P: () => mkPlan(), A: AL, track: (t) => { mkPlan(); return { owner: TRK.owner(t), priest: TRK.priest(t) }; },
        check: (t) => { build(); G.visible = true; MN.chk = []; try { apply(t); } finally { const c = MN.chk; MN.chk = null; return c; } },
        ray: (o, dv, far, skipG) => { RC.set(new Vector3(...o), new Vector3(...dv).normalize()); RC.near = 0; RC.far = far || 100; RC.camera = ctx2.camera; const out = [];
          for (const h of RC.intersectObjects(ctx2.root.children, true)) { const q0 = h.object; if (!q0.isMesh) continue; let ok = true; const nm = []; for (let q = q0; q; q = q.parent) { if (q.visible === false) { ok = false; break; } if (skipG && q === G) { ok = false; break; } if (nm.length < 5) nm.push(q.name || q.type); } if (!ok) continue; const m = Array.isArray(q0.material) ? q0.material[0] : q0.material; if (m && m.visible === false) continue; out.push([+h.distance.toFixed(2), +h.point.y.toFixed(2), nm.join("<")]); if (out.length >= 4) break; }
          return out; } }; }
  }
