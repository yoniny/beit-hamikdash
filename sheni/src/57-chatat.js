  // plugin/js/chatat.js
  // ===== Beit Sheni 5.0.0 (CHATAT_488): THE CHATAT'S BLOOD - THE BEAST'S ABOVE, ON THE FOUR HORNS; THE BIRD'S BELOW =====
  // The user, 8.12.2026 21:38 ("תוסיף הדגמה של נתינת דם בד' קרנות של חטאת ומיצוי דם בחטאת העוף (באותה הדגמה) שים לב למיקום של המיצוי
  // ביחס לסובב"), 21:43 ("אתה יודע שהחטאת זה עם כהן, נכון? שעולה בכבש"), 21:45 ("וכמובן שיש יסוד אח״כ"), 21:49 ("העליה בסובב היא
  // בעייתית וצריכה המון תשומת לב!"). The words, as read in his library:
  //  - Zevachim 5:3 (80:29): "ודמן טעון ארבע מתנות על ארבע קרנות. כיצד. עלה בכבש ופנה לסובב, ובא לו לקרן דרומית מזרחית, מזרחית צפונית,
  //    צפונית מערבית, מערבית דרומית. שירי הדם היה שופך על יסוד דרומי";
  //  - the Rambam, Maaseh HaKorbanot 5:7 (341:73) - "מחצי מזבח ולמעלה... וטובל אצבעו הימנית הסמוכה לגודל בדם. וסומך באצבעו הגדולה מכאן
  //    ובגודל מכאן ומחטא ויורד כנגד חדה של קרן עד שיכלה כל הדם שבאצבעו"; 5:8 (341:74) "וכשגומר הנתינה על הקרן מקנח אצבעו בשפת המזרק.
  //    ואחר כך טובל פעם שניה"; 5:10 (341:76) "עולה בכבש ופונה לימינו ומהלך על הסובב ונותן בקרן דרומית מזרחית תחלה... ועל יסוד אותה
  //    הקרן שהשלים בה המתנות הוא שופך שירי הדם... זה יסוד דרומי";
  //  - the bird: the Rambam 7:6 (341:118) "מולק אותה בקרן דרומית מערבית... ויורד בצפרנו עד שיחתך הסימנין או רב אחד מהן ואינו מבדיל
  //    הראש מן הגוף... ומזה מדמה על קיר המזבח למטה מאמצעו. ושירי הדם מתמצים על היסוד"; 7:8 (341:120) "אוחז שתי רגליה בין שתי
  //    אצבעותיו ושתי אגפיה בין שתי אצבעותיו. ומותח צוארה אל רחב שתי אצבעותיו ומולק"; Kinim 1:1 (90:2) "חטאת העוף נעשית למטה, וחטאת
  //    בהמה למעלה. עולת העוף נעשית למעלה, ועולת הבהמה למטה".
  // THE WAY UP (the user's care, 21:49): from the big ramp's lower third onto the small ramp east of it (40-altar.js SMALL_RAMPS3/4_211 -
  // Rashi, Zevachim 62b: its piece along the big ramp flush with it, then its diagonal up to the sovev's height, its head cut along the
  // sovev's edge) - "ופונה לימינו" - and on the sovev's walk (between the upper wall and the slab's edge) to the south-east corner; round
  // the sovev to the four; down: by the same small ramp and the big ramp to the walk to the yesod (Rashi's, from the big ramp's west side),
  // or - in Tosafot's reading (the switch: the third ramp on the west, SH.ramps.tosafot) - by the western ramp, the Lechem Shamayim's "לירידה,
  // שבו יורדין מן המזבח להוליך בו שירים ליסוד דרומי", and the walk beside it. The other altar (R. Yose's first, 28) by its own measures.
  // MODEL CHOICES: where each one stands, the gestures, the times, the eye; the bird's form; the blood's marks.
  //@@include fig-kit
  //@@include mizrak
  //@@include walk-aside
  async function buildChatat(ctx2) {
    const SH = ctx2.shared;
    // KOHEN_ZONE_603 (יוני, 14.12.2026: ״שערי העזרה״): במצב הליכה - בתוך העזרה (עזרת ישראל ועזרת הכהנים) הדמות בלבנים, ובעזרת הנשים
    // ובהר הבית אדם רגיל (90-entry.js). המספרים כמו שהעזרה מצוירת, אחרי הזזת המידות (58-warp.js) - לכן בפונקציה, שנקראת בזמן ההליכה
    if (SH) SH.kohenZone = () => { const P = SH.warpP || ((a) => a), a = P([CO.azW, 0, CO.azN]), b = P([CO.azE, 0, CO.azS]); return [[Math.min(a[0], b[0]), Math.max(a[0], b[0]), Math.min(a[2], b[2]), Math.max(a[2], b[2])]]; };
    if (!ctx2.root || !SH.priestKit || typeof tm_figKit !== "function") return;
    const CH = { run: false, saved: null };
    const G = new Group();
    G.name = "chatatDemo";
    //@@include blood-kit
    G.visible = false;
    G.userData.noPickTree = true;
    ctx2.root.add(G);
    const FK = tm_figKit(ctx2, SH.priestKit, G);
    if (!FK) return;
    // WALKERS_503 (יוני, 14.12.2026: ״תוסיף אנשים הולכים (בעזרה ופנימה - כהנים)״; ובעיר ובשווקים, ״שמי שיטייל שם במצב הליכה ירגיש
    // כאילו הוא ממש הולך בירושלים״; ״זה יגנוב מלא משאבים״ - לכן): אנשים שהולכים מעצמם בכמה אזורים - כהנים בעזרה, ישראל בעזרת נשים
    // (אנשים בלבד - כלל המודל), בהר הבית ובשוק. כל אזור נבנה רק בפעם הראשונה שהמבט קרוב אליו, ומתעדכן רק כשהמבט קרוב (ולא בזמן הדגמה,
    // שלא יעברו בתוך דמויותיה). הדרכים: רשת של משבצות 2.5 אמות - משבצת פנויה כשהרצפה שבה (ctx.shared.floorY, רשימת הרצפות של ההליכה)
    // היא רצפת האזור, ואין עליה דבר; ההולך הולך בקו ישר אל משבצת פנויה אחרת, רק כשכל הקו פנוי, נח מעט ובוחר אחרת. מספרם, מהירותם
    // ובגדיהם - בחירות מודל
    try {
      const WGRP = new Group(); WGRP.name = "walkersAll"; WGRP.userData.noPickTree = true; ctx2.scene.add(WGRP);
      const FKW = tm_figKit(ctx2, SH.priestKit, WGRP);
      const ZONES = [
        // PEOPLE_700 (יוני, 18.12.2026 00:25: ״אני רוצה כמעט בכל מבט לראות אנשים!״; 00:32: ״רק לא במבט מקורב מדי - שלא יראה תקוע״;
        // 01:19, על כהנים בהיכל: ״א״ - מתהלכים כבעזרה): העזרה כולה (עד כאן רק רצועה במזרחה) - כהנים, ובעזרת ישראל (אחת עשרה האמות
        // שבמזרח העזרה) ישראלים; ההיכל (כהנים; לא בקודש הקדשים); עזרת הנשים כולה; והר הבית מכל צדדיו (עד כאן רצועה בדרום). מספרם
        // ומקומם - בחירת מודל
        { k: "azarah", x0: -84, x1: 79, z0: -66, z1: 70, y: 16, n: 12, priest: true },
        { k: "yisrael", x0: 85, x1: 96, z0: -66, z1: 70, ylo: 13.0, yhi: 14.2, n: 4 },   // (הסריקה של 18.12: עזרת ישראל מ־x 85, בגובה 13.5 - עד כאן הוצבו בעזרת הכהנים)
        // PAROCHET_CLEAR_701 (דיווח, 22.12.2026: הכהנים ״חודרים... לתוך קודש הקודשים דרך הפרוכת״; יוני: ״רק לא לקודש הקודשים״): עד -44 הם
        // הגיעו עד אמה מן הפרוכת, ובשיטת התוספות יום טוב, שפינתה כפולה אל ההיכל, עברו בתוך הפינה. עכשיו - לא קרוב מחמש אמות
        { k: "heichal", x0: -39.5, x1: -7, z0: -8.5, z1: 8.5, ylo: 21.5, yhi: 27.5, top: 45, n: 3, priest: true, R: 90 },
        { k: "nashim", x0: 102, x1: 228, z0: -64, z1: 64, y: 6, n: 10 },
        { k: "mount", x0: 102, x1: 330, z0: 64, z1: 320, y: 0, n: 8 },   // (הדרום בשני חלקים - כל רשת נמדדת לבדה, במקביל)
        { k: "mountSW", x0: -126, x1: 102, z0: 64, z1: 320, y: 0, n: 7 },
        { k: "mountN", x0: -126, x1: 330, z0: -160, z1: -72, y: 0, n: 8 },
        { k: "mountE", x0: 240, x1: 330, z0: -72, z1: 64, y: 0, n: 4 },
        { k: "mountW", x0: -126, x1: -96, z0: -72, z1: 64, y: 0, n: 3 },
        { k: "shuk", x0: 166, x1: 330, z0: -236.5, z1: -227.5, y: null, n: 8, layer: "shukYerushalayim" }   // (רק כשהשווקים מוצגים) ROOF_WALKER_603: רק ברחוב שבין שתי שורות החנויות - עד 6.0.2 התחום כלל גם את גגות החנויות השטוחים, והולך נראה על גג
      ];
      const ROBES = [0x3e4a5a, 0x5a4632, 0x2c2a28, 0x4f5a3a, 0x6a5a48, 0x30343c, 0x5a3c30, 0x464646];
      // WALKERS_LAZY_700 (יוני, 17.12.2026 19:39: ״לא מוצגים אנשים הולכים כלל / הטעינה נדפקה וחזרה להיות איטית״): הבנייה בטעינה (WALKERS_EAGER_700)
      // בוטלה - הדמויות נבנות שוב כשהרשת של האזור נגמרת. גם תקציב 4 מ״ש לפריים בוטל: במחשב אמיתי כל משבצת היא חמש קרניים, והרשת לא נגמרה
      // (והתוסף מצייר רק כשמשהו זז) - חזרה ל־120 משבצות בפריים. נשאר: הרשת אינה נמדדת, וההולכים אינם מופיעים לראשונה, באמצע תעופה
      const CS = 2.5, demoOn = () => (ctx2.shared.demoStops || []).some((d) => { try { return !!(d && typeof d.running === "function" && d.running()); } catch (_) { return false; } });
      const fy = (x, z, top) => { const f = ctx2.shared.floorY; const v = f ? f(x, top, z) : null; return typeof v === "number" && isFinite(v) ? v : null; };
      const build = (Z) => {
        Z.nx = Math.max(1, Math.floor((Z.x1 - Z.x0) / CS)); Z.nz = Math.max(1, Math.floor((Z.z1 - Z.z0) / CS));
        Z.ok = new Uint8Array(Z.nx * Z.nz); Z.h = new Float32Array(Z.nx * Z.nz); Z.free = [];
        Z.bi = 0; Z.ready = false;
      };
      // WALK_IDLE_700 (יוני, 18.12.2026: ״בית שני עדיין תקוע״ - ״תנועה קופצנית״): הרשת נמדדה בתוך הפריים - 120 משבצות, חמש קרניים כל אחת,
      // 600 קרניים בכל פריים עד שכל הרשתות נגמרו (כ־46,000 משבצות), והתנועה קפצה. עכשיו: (1) המדידה רצה מחוץ לפריים, בזמן הפנוי של הדפדפן
      // (requestIdleCallback; ובלעדיו setTimeout), במנות קטנות עד שנגמר הזמן הפנוי, ולא בשעת תעופה או הדגמה; ממשיכה גם כשהמודל עומד.
      // (2) רשת שנגמרה נשמרת במכשיר (localStorage), ובטעינה הבאה נלקחת משם בלי קרניים - אחרי בדיקה של עשר משבצות באקראי מול הרצפה של
      // עכשיו (אם המודל השתנה - נמדדת מחדש). ההולכים, מספרם ומקומם - כמו שהיו
      const cellMeasure = (Z, top, b) => {
        const i = Math.floor(b / Z.nz), j = b % Z.nz, x = Z.x0 + (i + 0.5) * CS, z = Z.z0 + (j + 0.5) * CS, y0 = fy(x, z, top);
        if (y0 == null || (Z.y != null && Math.abs(y0 - Z.y) > 0.2) || (Z.ylo != null && (y0 < Z.ylo || y0 > Z.yhi))) return null;
        for (const [dx, dz] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) { const y1 = fy(x + dx, z + dz, top); if (y1 == null || Math.abs(y1 - y0) > 0.25) return null; }   // (ארבע פינות המשבצת באותו גובה - אין עליה דבר, ואין מדרגה)
        return y0;
      };
      const zTop = (Z) => (Z.top != null ? Z.top : (Z.y == null ? 60 : Z.y + 40));
      const cacheKey = (Z) => "tm2.walkgrid." + [Z.k, Z.x0, Z.x1, Z.z0, Z.z1, Z.y, Z.ylo, Z.yhi, Z.top, CS].join("_");
      const cacheLoad = (Z) => {
        try {
          const raw = localStorage.getItem(cacheKey(Z)); if (!raw) return false;
          const bin = atob(raw), N = Z.nx * Z.nz; if (bin.length !== N * 2) return false;
          const h = new Float32Array(N), ok = new Uint8Array(N);
          for (let c = 0; c < N; c++) { const v = (bin.charCodeAt(2 * c) << 8) | bin.charCodeAt(2 * c + 1); if (v !== 0xffff) { ok[c] = 1; h[c] = v / 100 - 50; } }
          // (בדיקה: עשר משבצות באקראי נמדדות שוב; אם אחת שונה - הרשת נמדדת מחדש)
          const top = zTop(Z); let sd = 7 + N;
          for (let t = 0; t < 10; t++) { sd = (sd * 1664525 + 1013904223) >>> 0; const c = sd % N, y = cellMeasure(Z, top, c); if ((y == null) !== !ok[c] || (y != null && Math.abs(y - h[c]) > 0.05)) return false; }
          Z.ok = ok; Z.h = h; Z.free = []; for (let c = 0; c < N; c++) if (ok[c]) Z.free.push(c);
          Z.bi = N; return true;
        } catch (_) { return false; }
      };
      const cacheSave = (Z) => {
        try { const N = Z.nx * Z.nz; let s = ""; const ch = [];
          for (let c = 0; c < N; c++) { const v = Z.ok[c] ? Math.max(0, Math.min(65534, Math.round((Z.h[c] + 50) * 100))) : 0xffff; ch.push(String.fromCharCode(v >> 8, v & 255)); if (ch.length > 4096) { s += ch.join(""); ch.length = 0; } }
          s += ch.join(""); localStorage.setItem(cacheKey(Z), btoa(s));
        } catch (_) {}
      };
      const finish = (Z) => {
        Z.ready = true; Z.W = [];
        if (Z.free.length < 6) return;
        let sd = 503 + Z.k.length * 17; const rnd = () => (sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296;
        Z.rnd = rnd;
        for (let w = 0; w < Z.n; w++) {
          const K = Z.priest ? FKW.kohen(20 + w, "walker_" + Z.k) : FKW.kohen(20 + w, "walker_" + Z.k, ROBES[(w * 3 + Z.k.length) % ROBES.length]);
          const c = Z.free[Math.floor(rnd() * Z.free.length)];
          const W = { K, c, x: Z.x0 + (Math.floor(c / Z.nz) + 0.5) * CS, z: Z.z0 + (c % Z.nz + 0.5) * CS, yaw: rnd() * 6.283, tx: null, tz: null, wait: rnd() * 4, ph: rnd() * 6 };
          W.y = Z.h[c]; FKW.stand(K, W.x, W.y, W.z, W.yaw, 0); K.G.visible = false; Z.W.push(W);   // (WALKERS_EAGER_700: נראה רק בלולאה, אחרי Z.shown)
        }
      };
      // (מנה אחת: עד maxCells משבצות; מחזיר אמת כשהרשת נגמרה)
      const stepBuild = (Z, maxCells) => {
        if (Z.bi === 0 && !Z.triedCache) { Z.triedCache = true; if (cacheLoad(Z)) { finish(Z); return true; } }
        const top = zTop(Z), N = Z.nx * Z.nz, end = Math.min(N, Z.bi + maxCells);
        for (; Z.bi < end; Z.bi++) { const y0 = cellMeasure(Z, top, Z.bi); if (y0 == null) continue; Z.ok[Z.bi] = 1; Z.h[Z.bi] = y0; Z.free.push(Z.bi); }
        if (Z.bi < N) return false;
        cacheSave(Z); finish(Z); return true;
      };
      let idleOn = false;
      const idleWork = (dl) => {
        idleOn = false;
        const fl = ctx2.shared.isFlying, busyNow = (fl && fl()) || demoOn();
        let Zw = null, best = Infinity;
        for (const Z of ZONES) if (Z.want && !Z.ready) { const d = Math.hypot(_cp.x - (Z.x0 + Z.x1) / 2, _cp.z - (Z.z0 + Z.z1) / 2); if (d < best) { best = d; Zw = Z; } }
        if (!Zw) return;
        if (!busyNow) {
          const left = () => (dl && typeof dl.timeRemaining === "function" ? dl.timeRemaining() : 0);
          let n = 0;
          do { if (Zw.bi == null) build(Zw); if (stepBuild(Zw, 8)) { Zw.want = false; break; } n += 8; } while (left() > 3 && n < 400);
          if (!dl) { /* (בלי requestIdleCallback: מנה אחת קטנה בכל פעם) */ }
        }
        idleAsk();
      };
      const idleAsk = () => {
        if (idleOn) return; idleOn = true;
        if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(idleWork, { timeout: 500 }); else setTimeout(() => idleWork(null), 40);
      };
      const cellAt = (Z, x, z) => { const i = Math.floor((x - Z.x0) / CS), j = Math.floor((z - Z.z0) / CS); return i < 0 || j < 0 || i >= Z.nx || j >= Z.nz ? -1 : i * Z.nz + j; };
      const lineFree = (Z, x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(L / 0.8); for (let s = 0; s <= n; s++) { const c = cellAt(Z, x0 + (x1 - x0) * s / n, z0 + (z1 - z0) * s / n); if (c < 0 || !Z.ok[c]) return false; } return true; };
      const pick = (Z, W) => {
        for (let k = 0; k < 24; k++) {
          const c = Z.free[Math.floor(Z.rnd() * Z.free.length)], x = Z.x0 + (Math.floor(c / Z.nz) + 0.5) * CS, z = Z.z0 + (c % Z.nz + 0.5) * CS;
          if (Math.hypot(x - W.x, z - W.z) < 6 || Math.hypot(x - W.x, z - W.z) > 40) continue;
          if (lineFree(Z, W.x, W.z, x, z)) { W.tx = x; W.tz = z; W.pv = { i: 0, n: Math.max(1, Math.ceil(Math.hypot(x - W.x, z - W.z) / 2.5)), x0: W.x, z0: W.z }; return; }   // WALK_AHEAD_700: הדרך נבדקת לפני היציאה
        }
        W.wait = 2;
      };
      const _cp = new Vector3();
      // PEOPLE_700: ״רק לא במבט מקורב מדי - שלא יראה תקוע״ - במבט קרוב אל דבר (המצלמה עד 14 אמות מן המטרה, ולא במצב הליכה) אין הולך
      // בסביבת המטרה (עד 16 אמות ממנה), שלא יעמוד לפני מה שהמבט מראה; והולך רחוק מ־170 אמות אינו מצויר (קטן מכדי להיראות; כל הולך הוא כחמש עשרה צורות לציור), ורק לקרובים מ־60 יש צל
      let closeT = null;
      const walkerShown = (W) => {
        { const fl = ctx2.shared.isFlying; if (fl && fl() && !W.K.G.visible) return false; }   // (יוני, 18.12.2026 06:37: ״את ההגדרה שהם לא נטענים עד לסיום התעופה, שכחת״ - הולך שלא נראה אינו מופיע באמצע תעופה, אלא כשהיא נגמרת)
        const d = Math.hypot(W.x - _cp.x, W.z - _cp.z) + Math.abs(W.y - _cp.y) * 0.5; if (d > 170) return false;   // (רחוק - קטן מכדי להיראות, ועולה בציור)
        { const sh = d < 60; if (W.sh !== sh) { W.sh = sh; W.K.G.traverse((o) => { if (o.isMesh) o.castShadow = sh; }); } }   // (צל - רק לקרובים)
        return !(closeT && Math.hypot(W.x - closeT.x, W.z - closeT.z) < 16 && Math.abs(W.y - closeT.y) < 12);
      };
      // WALK_AHEAD_700 (סריקת השינויים, 19.12.2026): הרשת נמדדת פעם אחת (ונשמרת במכשיר), אבל שיטה שנבחרת אחר כך מעמידה דברים בדרך -
      // לשכה, שולחנות, מזבח במקום אחר - וההולכים עברו בתוכם. עכשיו הולך שבחר דרך אינו יוצא אליה עד שנבדקה: הרצפה שלאורך הדרך, נקודה
      // בכל שתי אמות וחצי (משבצת), מול הגובה שנמדד ברשת - שתי קרניים בפריים לכל ההולכים יחד (בינתיים הוא עומד, לכל היותר שנייה וחומש). משבצת
      // שהשתנתה נסגרת והוא בוחר דרך אחרת; ומי שעומד בעצמו בתוך דבר שנוסף עובר למשבצת פנויה
      let ahBudget = 0, ahFly = false, wlOne = false;
      const pathCheck = (Z, W) => {   // true - הדרך נבדקה עד סופה
        const P = W.pv, top = zTop(Z), thr = 0.3 + 2.2 * (Z.tol || 0.25), f = P.n ? P.i / P.n : 0;
        const x = P.x0 + (W.tx - P.x0) * f, z = P.z0 + (W.tz - P.z0) * f, c = cellAt(Z, x, z), y = c < 0 ? null : fy(x, z, top);
        if (c >= 0 && y != null && Math.abs(y - Z.h[c]) <= thr) { if (++P.i > P.n) { W.pv = null; return true; } return false; }
        if (c >= 0) Z.ok[c] = 0;
        if (P.i === 0) {   // עומד בתוך דבר שנוסף - למשבצת פנויה אחרת
          for (let k = 0; k < 8; k++) { const c2 = Z.free[Math.floor(Z.rnd() * Z.free.length)]; if (!Z.ok[c2]) continue; const x2 = Z.x0 + (Math.floor(c2 / Z.nz) + 0.5) * CS, z2 = Z.z0 + (c2 % Z.nz + 0.5) * CS, y2 = fy(x2, z2, top); if (y2 == null || Math.abs(y2 - Z.h[c2]) > thr) { Z.ok[c2] = 0; continue; } W.x = x2; W.z = z2; W.y = Z.h[c2]; FKW.stand(W.K, W.x, W.y, W.z, W.yaw, 0); break; }
        }
        W.pv = null; W.tx = null; W.wait = 0.5;
        return false;
      };
      const aside = tm_walkAside(cellAt); let meAt = null;   // WALKERS_ASIDE_702 (shared/frag/walk-aside.js)
      let lastT = null;
      ctx2.animated.push((tms) => {
        { const wm = ctx2.shared.walkMode, tg = ctx2.controls && ctx2.controls.target, cm = ctx2.camera; closeT = !(wm && wm.on) && tg && cm && cm.position.distanceTo(tg) < 14 ? tg : null; }
        const t = tms / 1000, dt = lastT == null ? 0 : Math.min(0.1, Math.max(0, t - lastT)); lastT = t;
        const cam = ctx2.camera; if (!cam) return;
        cam.getWorldPosition(_cp);
        { const wm = ctx2.shared.walkMode; meAt = wm && wm.on && typeof wm.at === "function" ? wm.at() : null; }   // WALKERS_ASIDE_702
        const busy = demoOn();
        wlOne = false; ahBudget = 0; ahFly = !!(ctx2.shared.isFlying && ctx2.shared.isFlying());   // WALK_AHEAD_700: הקרניים שנורו בפריים הזה; בזמן תעופה - בלי בדיקה
          for (const Z of ZONES) {
          const cx = (Z.x0 + Z.x1) / 2, cz = (Z.z0 + Z.z1) / 2, R = Math.hypot(Z.x1 - Z.x0, Z.z1 - Z.z0) / 2 + 260;   // WALKERS_FAR_603 (יוני, 14.12.2026: ״למה א״א לעשות אנשים הולכים גם במבט מרוחק״): נראים עד 260 אמות מתחומם (עד 6.0.2 - 90)
          const lay = Z.layer ? ctx2.layers && ctx2.layers[Z.layer] : null;
          const near = !busy && (!Z.layer || (lay && lay.visible)) && Math.hypot(_cp.x - cx, _cp.z - cz) < (Z.R ? Math.hypot(Z.x1 - Z.x0, Z.z1 - Z.z0) / 2 + Z.R : R) && _cp.y < (Z.y != null ? Z.y : Z.ylo != null ? Z.ylo : 40) + 300;
          if (!near) { if (Z.W) for (const W of Z.W) W.K.G.visible = false; continue; }
          if (Z.bi == null) build(Z);
          if (!Z.ready) { Z.want = true; idleAsk(); continue; }   // WALK_IDLE_700: נמדדת בזמן הפנוי (idleWork), לא בפריים
          // WALKERS_EAGER_700: הפעם הראשונה שהדמויות נראות (העלאת הצורות, והציור הראשון שלהן ושל צלן) - לא באמצע תעופה, אלא כשהיא נגמרת
          if (!Z.shown) { const fl = ctx2.shared.isFlying; if (fl && fl()) continue; Z.shown = true; }
          for (const W of Z.W) {
            W.K.G.visible = walkerShown(W);
            if (meAt && W.K.G.visible && aside(meAt, Z, W, dt)) { W.ph += dt * 10; if (W.wait > 0 || W.tx == null || W.pv) { FKW.stand(W.K, W.x, W.y, W.z, W.yaw, 0); if (W.pv) { W.pv = null; W.tx = null; W.wait = 0.4; } } }   // WALKERS_ASIDE_702
            if (W.wait > 0) { W.wait -= dt; if (W.wait <= 0) pick(Z, W); continue; }
            if (W.tx == null) { pick(Z, W); continue; }
            if (W.pv) {   // WALK_AHEAD_700: עומד עד שדרכו נבדקה - שתי קרניים בפריים לכל ההולכים יחד (מספר קבוע, לא תקציב זמן: הלקח של WALKERS_LAZY_700); לא בזמן תעופה; ומי שלא נבדק בתוך שנייה וחומש יוצא לדרכו כמו עד כאן
              // WALKERS_WALL_701: לפני הכול - קיר בינו לבין יעדו (דרך אחת בפריים); אם יש, הוא בוחר יעד אחר
              if (!W.pv.wl) {
                if (wlOne) continue; wlOne = true; W.pv.wl = 1;
                const wb = ctx2.shared.wallBetween, ct = cellAt(Z, W.tx, W.tz);
                if (typeof wb === "function" && wb(W.x, W.y, W.z, W.tx, ct >= 0 ? Z.h[ct] : W.y, W.tz, Z.tol ? 2.2 : 1.3)) { W.pv = null; W.tx = null; W.wait = 0.3; continue; }
              }
              if (ahFly || (W.pv.w = (W.pv.w || 0) + dt) > 1.2) W.pv = null;
              else { while (W.pv && ahBudget < 2) { ahBudget++; if (pathCheck(Z, W)) break; } if (W.pv || W.tx == null) continue; }
            }
            const dx = W.tx - W.x, dz = W.tz - W.z, d = Math.hypot(dx, dz), v = 2.8 * dt   /* (יוני, 06:37: ״ההולכים הולכים לאט״ - 2.8 אמות בשנייה, קצב הליכה של אדם; עד כאן 2.1) */;   // WALKERS_FAST_603 (יוני: ״כדאי שילכו קצת יותר מהר״): 2.1 אמות בשנייה (עד 6.0.2 - 1.15)
            if (d < 0.2) { W.tx = null; W.wait = 1.5 + Z.rnd() * 5; FKW.stand(W.K, W.x, W.y, W.z, W.yaw, 0); continue; }
            const goal = Math.atan2(dx, dz); let dy = goal - W.yaw; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI;
            W.yaw += dy * Math.min(1, dt * 4);
            const s = Math.min(v, d); W.x += dx / d * s; W.z += dz / d * s;
            const c = cellAt(Z, W.x, W.z); if (c >= 0 && Z.ok[c]) W.y = Z.h[c];
            W.ph += dt * 14;
            FKW.stand(W.K, W.x, W.y + Math.abs(Math.sin(W.ph)) * 0.04, W.z, W.yaw, 0);
          }
        }
      });
      ctx2.shared.walkers = { zones: ZONES, build };   // (לבדיקות)
    } catch (e) { console.warn("[walkers]", e && e.message); }
    let NIGHTG = null;   // MISHMAROT_701: הכלים של הישנים, לשאר המשמרות
    // NITZ_KOHEN_503 (יוני, 13.12.2026, על שומרי עליית שער הניצוץ: ״איך זה נראה כהנים?״): עד עכשיו ישבו שם שלוש דמויות פשוטות של ההמון,
    // שנראו כחרוטים. עכשיו - שלושה כהנים בבגדי הכהונה, הדמויות המלאות של ההדגמות (SH.priestKit), עומדים לפני הספסל שבעלייה. העלייה נבנית
    // ב־30-courts.js לפני שערכת הכהנים קיימת, ולכן הם נבנים כאן ונוספים לקבוצת השומרים (נראים רק בשעת לילה, כמוה). עמידתם ומקומם - בחירת מודל
    try {
      const NG = ctx2.layers && ctx2.layers.nitzotzGuards;
      if (NG) {
        const NA = new Group(); NA.name = "nitzAwake"; NG.add(NA);   // NITZ_MODE_503: הערים; הישנים - ב־nitzSleep (למטה)
        const FKN = tm_figKit(ctx2, SH.priestKit, NA);
        // NITZ_SIT_503 (יוני, 13.12.2026: ״תושיב אותם על הספסל ולא שיעמדו כפסלים״): יושבים על הספסל שבצד העזרה, פניהם אל העלייה - ״עליות לא
        // נתקדשו״ (תפארת ישראל, בכרטיס), והשומר יושב, ועומד כשבא איש הר הבית (רמב״ם בית הבחירה ח, י: ״וכל משמר שאינו עומד...״). הגוף מורד
        // עד שהירכיים על הספסל; הכתונת על ברכיו ויורדת מהן אל הרצפה, והידיים על הברכיים. התנוחה - בחירת מודל
        const FLR = 41.2, SEAT = FLR + 0.65,   /* (the room's floor is 41.2 - room() lays it 0.3 over its base 40.9) */ KFk = FKN.KF, FS = KFk.FS, KKk = FKN.KK;
        const W2s = (q) => (KKk.white ? KKk.white(q) : q);
        const gLap = W2s(new BoxGeometry(0.5, 0.24, 0.64)), gDrp = W2s(new BoxGeometry(0.48, 1, 0.2).translate(0, 0.5, 0));   // NITZ_SIT_503: הברכיים; הגלימה התלויה (הגובה לפי קנה המידה)
        const TRIO = [];   // MISHMAR_LIVE_701: הדמויות שעל הספסל - שיניעו ראש וידיים
        if (FKN) [[-81, -64.85, Math.PI], [-78, -64.85, Math.PI], [-75, -64.85, Math.PI]].forEach(([x, z, yaw], i) => {
          const K = FKN.kohen(i + 3, "nitzotzKohenFull", null, { tef: false }) /* TEF_YAD_701: שומרי הלילה - בלי תפילין, גם כשמציגים אותם ביום */, hipY = FS;   // הירך במסגרתו (FS מעל רגליו)
          const gy = SEAT + 0.17 - hipY, fy = FLR - gy;   // הירך 0.17 מעל המושב: הירכיים עליו, לא בתוכו   // ראשית המסגרת שלו תחת המושב; הרצפה במסגרתו
          FKN.stand(K, x, gy, z, yaw);
          const mk2 = (geo) => { const m = new Mesh(geo, KKk.mRobe); m.castShadow = true; m.userData.noPick = true; K.G.add(m); return m; };
          // הברכיים והגלימה תלויה מן הברכיים עד הרצפה - בד אחד, כמו שנראה איש יושב בכתונת ארוכה; הרגליים תחת שוליה
          const kneeY = hipY + 0.02, LAPD = 0.62, lap = mk2(gLap), drp = mk2(gDrp);
          lap.position.set(0, kneeY - 0.1, LAPD / 2 - 0.02);
          drp.scale.set(1, kneeY - fy, 1); drp.position.set(0, fy, LAPD - 0.1);
          for (const sd of [1, -1]) {
            const ft = K.G.children.find((o) => o.isMesh && o.geometry === KFk.footG[sd]);
            if (ft) ft.position.set(sd * 0.12 * FS, fy, LAPD - 0.02);
            FKN.reachL(K, sd, sd * 0.15 * FS, kneeY + 0.06, LAPD - 0.12);   // היד על הברך
          }
          TRIO.push({ K, FKN, kneeY, LAPD, FS });
          // NITZ_HEM_503 (סריקת ההדגמות, 13.12.2026: ״כפות הרגליים 1.09 אמות מתחת לרצפה״): הכתונת של הכהן העומד, כשהגוף הורד אל הספסל, ירדה
          // בשוליה 0.44 אמה אל תוך הרצפה. עכשיו - כל חלק שיורד מתחת לרצפה מוגבל מעט מעליה (בתוך הספסל, שם הוא מוסתר)
          try {
            K.G.updateWorldMatrix(true, true);
            const vW = new Vector3(), inv = new Matrix4();
            K.G.traverse((m) => {
              if (!m.isMesh || !m.geometry || !m.geometry.attributes.position) return;
              const P0 = m.geometry.attributes.position; let low = false;
              for (let j = 0; j < P0.count; j++) { vW.fromBufferAttribute(P0, j).applyMatrix4(m.matrixWorld); if (vW.y < FLR - 0.01) { low = true; break; } }
              if (!low) return;
              const gq = m.geometry.clone(), P = gq.attributes.position; inv.copy(m.matrixWorld).invert();
              for (let j = 0; j < P.count; j++) { vW.fromBufferAttribute(P, j).applyMatrix4(m.matrixWorld); if (vW.y < FLR + 0.03) { vW.y = FLR + 0.03; vW.applyMatrix4(inv); P.setXYZ(j, vW.x, vW.y, vW.z); } }
              P.needsUpdate = true; gq.computeBoundingBox(); gq.computeBoundingSphere(); m.geometry = gq;
            });
          } catch (_) {}
        });
        // NITZ_MODE_503: הישנים - על הרצפה, בבגדי עצמם (שמיכה על הגוף, כמו זקני בית אב בבית המוקד), וכנגד ראשו של כל אחד בגדי כהונתו מקופלים:
        // הכתונת, האבנט כרוך עליה, והמגבעת. מקומם בעלייה, צבעי הבגדים וצורת הקיפול - בחירת מודל
        const asleep = [];   // MISHMAR_LIVE_701
        const NS = new Group(); NS.name = "nitzSleep"; NS.visible = false; NG.add(NS);
        const KKs = SH.priestKit, HPI = Math.PI / 2, W2 = (q) => (KKs.white ? KKs.white(q) : q);
        const own = [0x6e5c46, 0x5a6470, 0x7a6a50].map((c) => new MeshStandardMaterial({ color: c, roughness: 0.95 }));
        const hairM = new MeshStandardMaterial({ color: 0x2a2018, roughness: 0.9 });
        const gBody = new CapsuleGeometry(0.36, 1.9, 4, 10).rotateZ(HPI), gHead = new SphereGeometry(0.2, 12, 10), gHair = new SphereGeometry(0.212, 12, 6, 0, Math.PI * 2, 0, HPI);
        const gFold = W2(new BoxGeometry(0.5, 0.2, 0.58)), gRoll = W2(new CylinderGeometry(0.07, 0.07, 0.42, 10).rotateX(HPI)) /* ROLL_COLOR_603: חומר האבנט צבוע לפי קודקודים. בלי צבע קודקודים הגליל יוצא שחור. */, gCap = W2(new CylinderGeometry(0.12, 0.14, 0.26, 14));
        const put = (par, geo, m, x, y, z) => { const o = new Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; o.userData.noPick = true; par.add(o); return o; };
        // SLEEPER_700 (יוני, 18.12.2026, ממצא 22 בסריקה: ״כן״ - מראה אמיתי): במקום קפסולה חלקה - כסות פרושה על גוף שוכב: כתפיים, מותניים,
        // ירכיים, ברכיים וכפות רגליים ניכרים מתחתיה, שוליה נופלים אל הרצפה, וקפלים לרוחבה. צורתה וקפליה - בחירת מודל
        const blanketGeo = (seed) => {
          const NU = 40, NV = 18, L = 2.35, pos = [], idx = []; let sd = seed; const rr = () => (sd = sd * 16807 % 2147483647) / 2147483647;
          const ph = [rr() * 6, rr() * 6, rr() * 6];
          // along the body (u: 0 the shoulders .. 1 the feet): the half width and the height under the cloth
          const prof = [[0, 0.3, 0.28], [0.08, 0.36, 0.34], [0.3, 0.3, 0.27], [0.45, 0.33, 0.3], [0.62, 0.27, 0.24], [0.72, 0.24, 0.26], [0.86, 0.2, 0.19], [0.95, 0.19, 0.24], [1, 0.17, 0.12]];
          const at = (u, k) => { for (let i = 1; i < prof.length; i++) if (u <= prof[i][0]) { const a = prof[i - 1], b = prof[i], f = (u - a[0]) / (b[0] - a[0]), e = f * f * (3 - 2 * f); return a[k] + (b[k] - a[k]) * e; } return prof[prof.length - 1][k]; };
          for (let i = 0; i <= NU; i++) { const u = i / NU, x = -0.95 + u * L, hw = at(u, 1) + 0.16, hh = at(u, 2);
            for (let j = 0; j <= NV; j++) { const v = j / NV * 2 - 1, w = Math.abs(v), top = Math.max(0, 1 - w * w), y = hh * Math.pow(top, 0.55) + 0.012 * Math.sin(u * 26 + ph[0] + v * 2) * top + 0.008 * Math.sin(v * 9 + ph[1]) * (1 - w);
              const spread = w > 0.86 ? (w - 0.86) * 0.9 : 0;   // the hem spread out on the floor
              pos.push(x + 0.02 * Math.sin(v * 7 + ph[2]) * w, Math.max(0.005, y), v * (hw + spread)); } }
          for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + 1, c = a + NV + 1, d = c + 1; idx.push(a, b, c, b, d, c); }   // (the faces up)
          const gq = new BufferGeometry(); gq.setAttribute("position", new Float32BufferAttribute(pos, 3)); gq.setIndex(idx); gq.computeVertexNormals(); return gq;
        };
        [[-82.2, -70.6, 0], [-78.6, -70.6, 1], [-75.0, -70.6, 2]].forEach(([x, z, i]) => {
          const sg = new Group(); sg.position.set(x, FLR, z); NS.add(sg);
          { const bm = new Mesh(blanketGeo(311 + i * 97), own[i]); asleep.push([bm, 311 + i * 97]); bm.position.set(0.15 - 0.2, 0, 0); bm.castShadow = bm.receiveShadow = true; bm.userData.noPick = true; sg.add(bm); }   // SLEEPER_700
          put(sg, gHead, KKs.mSkin, -1.2, 0.3, 0);
          put(sg, gHair, hairM, -1.25, 0.3, 0).rotation.z = HPI;
          put(sg, gFold, KKs.mRobe, -1.82, 0.13, 0);                                     // "מקפלין אותן ומניחין אותן כנגד ראשיהן"
          put(sg, gRoll, KKs.mSashDyed, -1.82, 0.3, -0.1);
          put(sg, gCap, KKs.mHat, -1.82, 0.36, 0.14).rotation.z = HPI;
        });
        if (SH.nitzGuardMode) SH.nitzGuardMode.set(SH.nitzGuardMode.mode);
        NIGHTG = { put, blanketGeo, gHead, gHair, gFold, gRoll, gCap, hairM, own, KKs, HPI, NG, asleep, trio: TRIO };   // MISHMAROT_701
      }
    } catch (_) {}
    // ===== MISHMAROT_701 (דיווח משתמש, 23.12.2026: ״הזמן לפי השעה שבמחשב, 11 בלילה... בשעה כזאת השומרים צריכים להיות במקומם״; הכרעת יוני: ״83. א״):
    // עשרים וארבעה המשמרות במקומם בכל שעות הלילה, בדמויות מלאות. מידות א, א: ״בשלשה מקומות הכהנים שומרים בבית המקדש, בבית אבטינס, ובבית הניצוץ,
    // ובבית המוקד. והלוים בעשרים ואחד מקום. חמשה, על חמשה שערי הר הבית. ארבעה, על ארבע פנותיו מתוכו. חמשה, על חמשה שערי העזרה. ארבעה, על ארבע
    // פנותיה מבחוץ. ואחד בלשכת הקרבן, ואחד בלשכת הפרכת, ואחד לאחורי בית הכפרת״. חמשת שערי העזרה - כל השערים מלבד הניצוץ והמוקד, ובחוץ (רמב״ם, בית
    // הבחירה ח, ח: ״ועל חמשה שערי העזרה חוץ לעזרה שהרי הכהנים שומרים על שער המוקד ועל שער הניצוץ״); השומר מבחוץ יושב, ומי שבתוך העזרה עומד (״שאין
    // ישיבה בעזרה״ - ברטנורא, מידות א, א). לשכת הקרבן - לשכת הטלאים שבבית המוקד (תפארת ישראל שם); מקום לשכת הפרוכת - בחירת מודל. בית אבטינס ועליית
    // הניצוץ - שם השומרים כבר עומדים (30-courts.js, ולמעלה כאן). בבית המוקד: זקני בית אב ישנים על הרובדין ופרחי כהונה על הרצפה (מידות א, ח), ושני
    // כהנים ערים בפתח שאל העזרה. אצל כל משמר פנס (״פנסין סביב״ - תפארת ישראל, מידות א, ב). נראים בלילה של ״יום ולילה״ ולפי שעת המחשב, ולא בזמן הדגמה
    // (שיש לה שומרים משלה, ושדרכה עוברת במקומות האלה); ועם הכרטיס ״המשמרות״ - בכל שעה. נבנים בלילה הראשון. מספר הדמויות, הישיבה והפנסים - בחירת מודל
    try {
      const MG7 = new Group(); MG7.name = "mishmarot"; MG7.visible = false; MG7.userData.noPickTree = true; ctx2.scene.add(MG7);   // (בסצנה עצמה: המקומות כאן כפי שהמודל מוצג, אחרי WARP)
      ctx2.layers = ctx2.layers || {}; ctx2.layers.mishmarot = MG7;
      const PI7 = Math.PI, H7 = PI7 / 2;
      // [x, z, הפנים (0 - דרומה, PI/2 - מזרחה), יושב?, צד הפנס (1 - לשמאלו)] - במקום המוצג
      const LEV7 = [
        // ובסוף כל שורה - הדרך של איש הר הבית אל המשמר (MISHMAR_LIVE_701): נקודות על רצפה אחת, הנקודה הרביעית בכל אחת (1) - מקום העמידה לפני השומר
        [346.6, 7.4, -H7, 1, 1, [[341.5, 38], [343.6, 8.8, 1], [341.5, -22]]], [-140.6, 7.2, H7, 1, -1, [[-136, -22], [-137.6, 8.6, 1], [-136, 38]]], [62.8, -162.0, 0, 1, 1, [[94, -156], [64.2, -159.0, 1], [32, -156]]],   // חמשת שערי הר הבית: שושן, קיפונוס, טדי,
        [7.0, 326.4, PI7, 1, -1, [[-24, 320.5], [5.6, 323.4, 1], [38, 320.5]]], [118.2, 326.4, PI7, 1, -1, [[88, 320.5], [116.8, 323.4, 1], [148, 320.5]]],   // חולדה, חולדה
        [-142.6, -163.0, PI7 / 4, 0, 1, [[-138, -122], [-138, -156], [-139.8, -160.2, 1], [-133, -156.4], [-106, -156]]], [348.4, -163.0, -PI7 / 4, 0, -1, [[341.5, -128], [341.5, -156], [345.8, -160.0, 1], [335, -156], [310, -156]]],   // ארבע פנותיו, מתוכו
        // (שתי הפינות הדרומיות: לפני העמוד שבפינה, מצפון לו - בפינה עצמה עמד השומר דחוק בין העמוד לכתלים, ולא נראה)
        [-142.3, 321.0, H7, 0, -1, [[-136, 293], [-136, 317.6], [-138.2, 320.8, 1], [-130, 321], [-106, 321]]], [348.3, 321.0, -H7, 0, 1, [[341, 293], [341, 317.6], [344.2, 320.8, 1], [335.5, 321], [310, 321]]],
        [-41.6, -78.4, PI7, 1, 1, [[-74, -80.2], [-44.0, -80.6, 1], [-74, -80.2]]], [-67.2, 74.4, 0, 1, 1, [[-97, 79.4], [-68.4, 77.4, 1], [-34, 79.4]]], [56.6, 74.4, 0, 1, 1, [[26, 81], [47, 81], [55.2, 78.4, 1], [63, 81], [88, 81]]],   // חמשת שערי העזרה, מבחוץ: הקרבן, הדלק, הבכורות,
        [88.6, 74.4, 0, 1, 1, [[58, 79.6], [87.2, 77.6, 1], [120, 79.6]]], [101.8, 8.6, H7, 1, 1, [[138, 4], [109, 5.4], [105.6, 7.2, 1], [109, 9.4], [138, 13]]],   // המים, ניקנור
        [-100.4, -78.5, -PI7 * 0.75, 0, 1, [[-103.6, -46], [-103.6, -76], [-102.9, -79.9, 1], [-80, -80.4]]], [97.4, -75.4, PI7 * 0.75, 0, 1, [[130, -80.2], [100.2, -77.6, 1], [130, -80.2]]],   // ארבע פנותיה, מבחוץ
        [-99.8, 75.4, -PI7 / 4, 0, 1, [[-103.6, 44], [-103.6, 74], [-102.4, 78.0, 1], [-80, 79.6]]], [98.6, 75.6, PI7 / 4, 0, 1, [[70, 79.6], [100.8, 78.4, 1], [130, 79.6]]],
        [-99.35, 0, -H7, 1, 1, [[-105.6, -30], [-105.6, -3.4], [-103.2, -0.9, 1], [-105.6, 1.6], [-105.6, 30]]]   // אחורי בית הכפורת
      ];
      // בתוך העזרה - במספרי הבית
      const IN7 = [[-30, -45, H7, 0, 1], [-26.6, -66.1, PI7, 0, 1]];   // לשכת הפרוכת; לשכת הקרבן - ליד פתחה, בבית המוקד
      { // תווית קטנה מעל כל משמר, מקרוב בלבד (התוויות נבנות במספרי הבית, והמקומות כאן כפי שהמודל מוצג)
        const un = (x, z) => { let hx = x, hz = z; for (let k = 0; k < 6; k++) { const q = typeof WARP === "object" && WARP && WARP.on ? WARP.d(hx, hz, [0, 0]) : [0, 0]; hx = x - q[0]; hz = z - q[1]; } return [hx, hz]; };
        LEV7.forEach(([x, z, , sit], i) => { const h = un(x, z); ctx2.labels.push({ text: "משמר לויים", x: h[0], y: (i === 13 ? 13.5 : 0) + (sit ? 4.4 : 5.0), z: h[1], size: 0.8, far: 90, layer: "mishmarot" }); });
        IN7.forEach(([x, z]) => ctx2.labels.push({ text: "משמר לויים", x, y: 21, z, size: 0.8, far: 90, layer: "mishmarot" }));
        ctx2.labels.push({ text: "משמר כהנים", x: -18, y: 21, z: -59.2, size: 0.8, far: 90, layer: "mishmarot" }); }
      const LANT = [];   // MISHMAR_LIVE_701: כל הפנסים - ולהבות הקרובים לעין הן אש חיה (torches, להלן)
      const lantern = (par, pts) => {   // פנסים: מוט, בית נחושת, זכוכית ולהבה - כולם עותקים של גוף אחד; הלהבה כתומה וזוהרת, ולכן מנוע הלילה (90-entry.js FIRES_486) נותן לה הילה, ולשלושת הקרובים לעין גם אור
        const n = pts.length; if (!n) return;
        const cyl = (r0, r1, h, x, y, z, k) => new CylinderGeometry(r0, r1, h, k || 6).translate(x, y, z);
        const cage = [new BoxGeometry(0.5, 0.05, 0.5).translate(0, 2.5, 0), new ConeGeometry(0.36, 0.2, 4).rotateY(PI7 / 4).translate(0, 3.2, 0), cyl(0.05, 0.05, 0.1, 0, 3.34, 0)];
        for (const [dx, dz] of [[-0.2, -0.2], [0.2, -0.2], [0.2, 0.2], [-0.2, 0.2]]) cage.push(cyl(0.02, 0.02, 0.62, dx, 2.81, dz, 5));
        const parts = [[mergeGeometries([cyl(0.06, 0.085, 2.5, 0, 1.25, 0, 8), new CylinderGeometry(0.3, 0.36, 0.14, 10).translate(0, 0.07, 0), cyl(0.065, 0.05, 0.2, 0, 2.6, 0, 8)]), ctx2.M && ctx2.M.cedar || new MeshStandardMaterial({ color: 0x6b4a2a, roughness: 0.9 })],
          [mergeGeometries(cage.map((q) => { const g = q.index ? q.toNonIndexed() : q; return g; })), ctx2.M && ctx2.M.bronze || new MeshStandardMaterial({ color: 0xa0703a, metalness: 0.7, roughness: 0.4 })],
          [new BoxGeometry(0.38, 0.58, 0.38).translate(0, 2.81, 0), new MeshBasicMaterial({ color: 0xffb765, transparent: true, opacity: 0.2, depthWrite: false })],
          [new SphereGeometry(0.1, 10, 8).scale(0.8, 1.9, 0.8).translate(0, 2.76, 0), new MeshStandardMaterial({ color: 0xffb04a, emissive: 0xff8a2a, emissiveIntensity: 2.6, roughness: 1 })]];
        const m = new Matrix4();
        parts.forEach(([g, mt], k) => { const im = new InstancedMesh(g, mt, n); pts.forEach(([x, y, z, a], i) => im.setMatrixAt(i, m.makeRotationY(a || 0).setPosition(x, y, z))); im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.castShadow = false; im.receiveShadow = k < 2; im.userData.noPick = true; im.name = "mishmarLantern" + k; if (k === 2) im.renderOrder = 2; par.add(im); if (k === 3) pts.forEach(([x, y, z, a], i) => LANT.push({ x, y, z, a: a || 0, im, i, par, on: null })); });
      };
      // הפנס שאצל הלויים שבשער הניצוץ (עד כאן כדור זוהר, שש עשיריות אמה מעל הרצפה), עם הקבוצה שלהם
      if (NIGHTG) lantern(NIGHTG.NG, [[-72.9, 16, -58.4, 0.3]]);
      const buildG = () => {
        const PP = tm_people(ctx2), W = (x, z) => { const q = typeof SH.warpP === "function" ? SH.warpP([x, 0, z]) : [x, 0, z]; return [q[0], q[2]]; };
        const fy = (x, z, from) => { const y = typeof SH.floorY === "function" ? SH.floorY(x, from, z) : NaN; return Number.isFinite(y) ? y : 0; };
        const L = [], stones = [], SEAT = 0.95, S7 = 1.45;
        const post = (x, z, yaw, sit, ls, from, kind, robe, tone, lane, ng) => {
          const y = fy(x, z, from), sn = Math.sin(yaw), cs = Math.cos(yaw), stat = new Group(); (ng ? NIGHTG.NG : MG7).add(stat);
          POSTS.push({ x, y, z, yaw, sit, ls, stat, priest: kind === "kohen", lane, ng, i: POSTS.length });   // MISHMAR_LIVE_701
          PP.crowd(stat, [[x, z, yaw]], { minLv: 1, y: sit ? y + SEAT : y, s: S7, pose: sit ? "bench" : "stand", seat: SEAT, kind, robe, tone: () => tone, exact: true, armsDown: !sit && kind !== "kohen", name: "mishmar" });
          if (sit) stones.push([x - sn * 0.1, y, z - cs * 0.1, yaw]);
          if (ng) return;
          for (const sd of [ls, -ls]) {   // הפנס לצדו, על אותה רצפה; אם שם מדרגה או שפה - מן הצד האחר
            const lx = x + cs * 1.35 * sd + sn * 0.95, lz = z - sn * 1.35 * sd + cs * 0.95, ly = fy(lx, lz, y + 1.5);
            if (Math.abs(ly - y) < 0.12 || sd === -ls) { L.push([lx, Math.abs(ly - y) < 0.12 ? ly : y, lz, yaw]); break; }
          }
        };
        LEV7.forEach(([x, z, yaw, sit, ls, lane], i) => post(x, z, yaw, sit, ls, 17.5, "worker", 0xe9e3d3, i % 3, lane));
        IN7.forEach(([x, z, yaw, sit, ls], i) => { const q = W(x, z); post(q[0], q[1], yaw, sit, ls, 18.5, "worker", 0xe9e3d3, 1 + i); });
        // האבנים שהם יושבים עליהן
        { const g = new BoxGeometry(0.95, SEAT, 0.7).translate(0, SEAT / 2, -0.12), im = new InstancedMesh(g, (ctx2.M && ctx2.M.stoneSmooth) || new MeshStandardMaterial({ color: 0xcfc6b2, roughness: 0.95 }), stones.length), m = new Matrix4();
          stones.forEach(([x, y, z, a], i) => im.setMatrixAt(i, m.makeRotationY(a).setPosition(x, y, z))); im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.receiveShadow = true; im.userData.noPick = true; im.name = "mishmarStone"; MG7.add(im); }
        // בית המוקד: שני כהנים ערים בפתח שאל העזרה, מבפנים; זקני בית אב על הרובד העליון (או בגומחות, למפרש), ופרחי הכהונה סביב המדורה, על הרצפה
        for (const [x, z, yaw, ls] of [[-21.4, -59.2, 0.35, 1], [-14.6, -59.2, -0.35, -1]]) { const q = W(x, z); post(q[0], q[1], yaw, 0, ls, 18.5, "kohen", 0xf1ede2, 1); }
        if (NIGHTG) for (const [x, z, yaw, ls] of [[-81.4, -58.6, H7 * 0.6, 1], [-74.6, -58.6, -H7 * 0.6, -1]]) { const q = W(x, z); post(q[0], q[1], yaw, 0, ls, 18.5, "worker", 0xe9e3d3, 1, null, true); }   // הלויים שבשער הניצוץ (30-courts.js, עד כאן שתי דמויות עומדות)
        const Q = NIGHTG;
        if (Q) {
          const mats = Q.own.concat([0x5c5048, 0x4e5a52].map((c) => new MeshStandardMaterial({ color: c, roughness: 0.95 })));
          const sleeper = (par, x, y, z, yaw, seed, k, fold) => {   // כמו הישנים שבעליית הניצוץ (NITZ_MODE_503, SLEEPER_700): ראשו אל x-
            const sg = new Group(); sg.position.set(x, y, z); sg.rotation.y = yaw; par.add(sg);
            const bm = new Mesh(Q.blanketGeo(seed), mats[k % mats.length]); BREATH.push([bm, seed]); bm.position.set(-0.05, 0, 0); bm.castShadow = bm.receiveShadow = true; bm.userData.noPick = true; sg.add(bm);
            Q.put(sg, Q.gHead, Q.KKs.mSkin, -1.2, 0.3, 0); Q.put(sg, Q.gHair, Q.hairM, -1.25, 0.3, 0).rotation.z = Q.HPI;
            if (fold) { Q.put(sg, Q.gFold, Q.KKs.mRobe, -1.82, 0.13, 0); Q.put(sg, Q.gRoll, Q.KKs.mSashDyed, -1.82, 0.3, -0.1); Q.put(sg, Q.gCap, Q.KKs.mHat, -1.82, 0.36, 0.14).rotation.z = Q.HPI; }
            return sg;
          };
          const G7 = SH.rovdinGeo || { FL: 16, wxW: -33, wxE: -3, d0: 4.5, ds: 0.6, n: 5, NY0: [17.6, 20.4], NDEP: 0.9, zc: -68.8 };
          const eR = new Group(), eM = new Group(); MG7.add(eR); MG7.add(eM);
          for (const [i, west] of [[0, true], [1, true], [2, false], [3, false]]) {
            const sx = west ? 1 : -1, wallX = west ? G7.wxW : G7.wxE, k = i % 2, dTop = G7.d0 - G7.ds * (G7.n - 1);
            const a = W(wallX + sx * dTop * (k ? 0.76 : 0.26), -67.5 + (k ? 0.3 : -0.3)), b = W(wallX - sx * (G7.NDEP / 2 - 0.05), G7.zc);
            sleeper(eR, a[0], G7.FL + G7.n, a[1], k ? H7 : -H7, 911 + i * 53, i, false).scale.setScalar(0.96);
            sleeper(eM, b[0], G7.NY0[k] + 0.2, b[1], -H7, 911 + i * 53, i, false).scale.set(0.8, 0.8, 0.8);
          }
          const sync = () => { const mf = !!(SH.rovdin && SH.rovdin.mode === "mefaresh"); eM.visible = mf; eR.visible = !mf; };
          sync(); MG7.userData.sync = sync;
          // (במקום המוצג: ממערב למדורה וממזרחה, ומצפון לה - משני צדי המעבר)
          [[-24.6, -70.6, H7 + 0.15], [-11.6, -70.7, -H7 + 0.1], [-15.3, -76.4, PI7 + 0.2], [-20.8, -76.6, -0.15]].forEach(([x, z, yaw], i) => sleeper(MG7, x, fy(x, z, 18.5), z, yaw, 421 + i * 71, i + 1, true));
        }
        lantern(MG7, L);
      };
      const POSTS = [], BREATH = [];   // POSTS: המשמרות שמחוץ לבית אבטינס (הרובים שם - LIVE.rovim)
      if (NIGHTG && NIGHTG.asleep) for (const q of NIGHTG.asleep) BREATH.push(q);
      // ---- MISHMAR_LIVE_701 (יוני, 23.12.2026 17:56: ״השומרים שלא יהיו רק בובות״): השומרים הקרובים אל העין הם דמויות מלאות וחיות (ערכת הדמויות של ההדגמות):
      // היושב מסתכל סביב, מניח ידיים על ברכיו, שולב אותן, נוגע בזקנו; מדי פעם קם, פוסע כמה פסיעות, עומד ומסתכל, וחוזר לשבת. העומד פוסע הלוך ושוב. מרחוק -
      // הדמות הפשוטה, באותו מקום. ״איש הר הבית היה מחזר על כל משמר ומשמר, ואבוקות דולקין לפניו״ (מידות א, ב; 89:3): כשהעין ליד משמר, הוא בא אליו;
      // השומר קם (״כדי שכשהשומר ער, יראה להשר ויקום לפניו״ - תפארת ישראל), ובשיטת הגמרא והרמב״ם במתג ״שלום עליך״ (בית הבחירה ח, י; 337:144) גם אומר לו
      // ״איש הר הבית, שלום עליך״. הישנים - הכסות עולה ויורדת. התנועות, הקצב, הדרכים ומספר האבוקות - בחירת מודל
      const LIVE = (() => {
        const ACT = new Group(); ACT.name = "mishmarLive"; ACT.userData.noPickTree = true; ctx2.scene.add(ACT);
        const FKG = tm_figKit(ctx2, SH.priestKit, ACT); if (!FKG) return null;
        const KG7 = FKG.KF, KKg = FKG.KK, FSg = KG7.FS, HIP = FSg, KNEE = HIP + 0.02, LAPD = 0.74, SEAT = 0.95, clampG = (v, a, b) => (v < a ? a : v > b ? b : v), smG = (u) => { u = clampG(u, 0, 1); return u * u * (3 - 2 * u); }, lerpG = (a, b, u) => a + (b - a) * u;
        const lerpA7 = (a, b, u) => { let d = b - a; while (d > PI7) d -= 2 * PI7; while (d < -PI7) d += 2 * PI7; return a + d * u; };
        const white = (q) => (KKg.white ? KKg.white(q) : q);
        // הכתונת על הברכיים (עומקה 1, נמתח לפי הישיבה), והחלק שיורד מן הברכיים אל הרצפה (גובהו 1): בד אחד, עם שתי ירכיים וקפלים
        const sheet = (nu, nv, fn) => { const pos = [], idx = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) pos.push(...fn(i / nu * 2 - 1, j / nv)); for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
          const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return white(g); };
        const side7 = (x) => smG((Math.abs(x) - 0.76) / 0.24), hump = (x) => 0.05 * Math.cos((Math.abs(x) - 0.5) * PI7 * 1.7);
        const gLap7 = sheet(22, 8, (x, v) => [x * 0.3, 0.06 + hump(x) * (0.4 + 0.6 * v) - 0.22 * side7(x) - 0.05 * Math.pow(v, 5) + 0.006 * Math.sin(v * 9 + x * 5), v]);
        const gDrp7 = sheet(26, 12, (x, v) => [x * (0.3 + 0.035 * v), 1 - v, (0.012 + 0.035 * v) * Math.cos(x * 7.5 + 0.6) * (0.3 + 0.7 * v) * (1 - side7(x)) - 0.36 * side7(x) + 0.07 * v * (1 - side7(x))]);
        // הכסות (״ורשות היה לו לשרף את כסותו״ - מידות א, ב): גלימה עבה על הכתפיים, סגורה תחת הזקן ופתוחה מלפנים, בקפלים. במידות הערכה (לפני ההגדלה);
        // בישיבה היא נאספת אל האבן (scale.y סביב הצוואר). הגזרה והצבעים - בחירת מודל
        const CY = 1.885, gCl7 = (() => {
          const PR = [[1.885, 0.1, 0.095], [1.85, 0.185, 0.128], [1.805, 0.275, 0.156], [1.755, 0.333, 0.172], [1.68, 0.362, 0.205], [1.5, 0.388, 0.248], [1.2, 0.402, 0.268], [0.9, 0.412, 0.268], [0.62, 0.422, 0.27], [0.35, 0.434, 0.276]];
          return sheet(46, 36, (u, v) => {
            const t7 = v * (PR.length - 1), i = Math.min(PR.length - 2, Math.floor(t7)), f = t7 - i, y = lerpG(PR[i][0], PR[i + 1][0], f), rx = lerpG(PR[i][1], PR[i + 1][1], f), rz = lerpG(PR[i][2], PR[i + 1][2], f);
            const tm = PI7 * (y > 1.7 ? lerpG(0.8, 0.95, smG((y - 1.7) / 0.09)) : lerpG(0.63, 0.8, smG((y - 1.35) / 0.35))), a = u * tm, k = clampG((1.72 - y) / 1.1, 0, 1), fo = Math.sin(9 * a + 0.6) * 0.6 + Math.sin(15 * a + 2.1) * 0.4;
            return [Math.sin(a) * rx * (1 + 0.035 * k * fo), y - CY, -Math.cos(a) * rz * (1 + 0.075 * k * fo)];
          });
        })();
        const CLOAK = [0x5a4634, 0x6a6556, 0x4b5663, 0x75583a, 0x545a45, 0x6b2f2a], clM = new Map(), cloakM = (c) => { if (!clM.has(c)) clM.set(c, new MeshStandardMaterial({ color: c, roughness: 0.96, side: DoubleSide })); return clM.get(c); };
        const doubles = new Map(), dbl = (m) => { if (!doubles.has(m)) { const q = m.clone(); q.side = DoubleSide; doubles.set(m, q); } return doubles.get(m); };
        // הראש על ציר בצוואר, והכיפה (או המגבעת) עמו
        const headPivot = (K) => {
          const S0 = K.L.children.find((c) => c.isGroup && c.children.some((q) => !q.isMesh)); if (!S0) return null;
          const pv = new Group(), y0 = KKg.HEAD_Y - 0.1; pv.position.y = y0;
          for (const q of S0.children.slice()) if (!q.isMesh || q.geometry === KG7.kipG || q.geometry === KG7.kipB || q.geometry === KKg.gHat) { q.position.y -= y0; pv.add(q); }
          S0.add(pv); return pv;
        };
        // כף רגל: מקומה בעמידה
        const KID7 = new MeshStandardMaterial({ color: 0x3a2a1e, roughness: 0.95 });
        const mkActor = (n, robe, cloak, o7) => {
          const K = FKG.kohen(60 + n, "mishmarLive", robe, Object.assign({ tef: false }, o7)), A = { K, n, pv: headPivot(K), P: null, h: { 1: new Vector3(), "-1": new Vector3() }, hq: { 1: new Quaternion(), "-1": new Quaternion() }, hy: 0, hp: 0, sit: 0, wk: 0, x: 0, z: 0, yaw: 0, t: 0, c: 0, ft: {} };
          const rm = K.arms[1].up.material;
          for (const sd of [1, -1]) A.ft[sd] = K.G.children.find((o) => o.isMesh && o.geometry === KG7.footG[sd]);
          A.lap = new Mesh(gLap7, dbl(rm)); A.drp = new Mesh(gDrp7, dbl(rm)); for (const m of [A.lap, A.drp]) { m.userData.noPick = true; m.visible = false; K.G.add(m); }
          if (cloak != null) { const S0 = K.L.children.find((c) => c.isGroup && c.children.some((q) => !q.isMesh)); A.cl = new Mesh(gCl7, cloakM(cloak)); A.cl.userData.noPick = true; A.cl.position.y = CY; (S0 || K.L).add(A.cl); }
          if (o7 && o7.beard === "none" && KKg.headBare) { let hg = null; K.L.traverse((o) => { if (o.userData && o.userData.face) hg = o; }); if (hg) KKg.headBare(hg, KID7); }   // נער: שיער כהה, בלי זקן (כמו פרחי הלויים, 55-tamid.js)
          K.G.traverse((o) => { if (o.isMesh) o.castShadow = false; }); K.G.visible = false;
          return A;
        };
        // כיוון היד: האצבעות אל F וכף היד אל N, במסגרת של הדמות (כמו handQl של ההדגמה, להלן)
        const hQ7 = (sd, F, N) => {
          const Fh = new Vector3(0, -1, 0), Nh = new Vector3(-sd * Math.sin(0.95), 0, -Math.cos(0.95)), Bh = new Vector3().crossVectors(Fh, Nh), Fn = new Vector3(...F).normalize(), N0 = new Vector3(...N), Nt = N0.addScaledVector(Fn, -N0.dot(Fn)).normalize(), Bt = new Vector3().crossVectors(Fn, Nt);
          return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(Fn, Nt, Bt).multiply(new Matrix4().makeBasis(Fh, Nh, Bh).transpose()));
        };
        const HANG = (sd) => [[sd * (KG7.sx + 0.07), KG7.sy - (KG7.up + KG7.fo) * 0.985, 0.1], null], KN = (sd) => [[sd * 0.17, KNEE + 0.2, LAPD - 0.32], [-sd * 0.1, -0.2, 1], [0, -1, -0.2]];
        const HP7 = {};   // מקום שורש היד, כיוון האצבעות וכיוון הכף - לכל תנוחה
        for (const sd of [1, -1]) for (const sit of [false, true]) {
          const R = sit ? KN(sd) : HANG(sd), set = (k, v) => { HP7[sd + k + sit] = { p: v[0], q: v[1] ? hQ7(sd, v[1], v[2]) : null }; };
          set("rest", R);
          set("clasp", sit ? [[sd * 0.15, KNEE + 0.25, 0.42], [-sd * 0.85, -0.22, 0.42], [0, -0.7, -0.7]] : [[sd * 0.15, 1.72, 0.37], [-sd * 0.9, -0.12, 0.25], [0, -0.35, -1]]);
          set("beard", sd < 0 ? [[-0.15, 2.3, 0.38], [0.42, 0.88, -0.12], [0.25, 0.05, -1]] : sit ? KN(sd) : [[0.12, 1.86, 0.38], [-0.95, 0.12, 0.15], [0, -0.2, -1]]);
          set("warm", sit ? [[sd * 0.15, KNEE + 0.5, 0.5], [-sd * 0.12, 0.3, 1], [-sd, 0, 0]] : [[sd * 0.15, 1.9, 0.46], [-sd * 0.12, 0.3, 1], [-sd, 0, 0]]);
          set("cloak", sd < 0 ? [[0.02, 2.12, 0.33], [0.75, 0.55, 0], [0, 0, -1]] : R);
          set("greet", sd < 0 ? [[-0.4, 2.36, 0.42], [-0.05, 1, 0.12], [0.15, 0, 1]] : R);
        }
        const RHAND = (sd, k, sit) => (HP7[sd + k + !!sit] || HP7[sd + "rest" + !!sit]).p;
        const _t7 = new Vector3();
        const hands = (A, k, dt, sit, swing) => { for (const sd of [1, -1]) { const H = HP7[sd + k + !!sit] || HP7[sd + "rest" + !!sit], q = H.p, m = A.K.arms[sd]; _t7.set(q[0], q[1] + (k === "warm" ? sd * 0.03 * Math.sin((A.t || 0) * 5) : 0), q[2] + (swing ? sd * swing : 0));
          const u = A.snap ? 1 : 1 - Math.exp(-dt * (swing ? 14 : 3.4)); A.h[sd].lerp(_t7, u); FKG.armTo(m, A.h[sd], null, "rest", !H.q ? FKG.POLE_HANG[sd] : FKG.POLE_HOLD[sd]); A.hq[sd].slerp(H.q || m.fo.quaternion, u); m.hd.quaternion.copy(A.hq[sd]); } };
        const look = (A, dt, yw, pt) => { if (!A.pv) return; const k = A.snap ? 1 : 1 - Math.exp(-dt * 2.6); A.hy += (yw - A.hy) * k; A.hp += (pt - A.hp) * k; A.pv.rotation.set(A.hp, A.hy, 0); };
        const LOOKS = [0, -0.62, -0.2, 0.55, 0.12, 0.7, -0.4, 0.05];
        const glance = (A, t) => { const i = Math.floor(t / 2.9 + A.n * 1.7) & 7; return LOOKS[(i * 3 + A.n) & 7]; };
        // העמדה: sit 0..1 (עומד .. יושב). היושב - על האבן; העומד - אמה פחות שליש לפניה
        const place = (A, x, z, y, yaw, sit, walking, dt) => {
          const K = A.K, gy = y + (SEAT + 0.16 - HIP) * sit, bob = walking ? Math.abs(Math.sin(A.wk * 2.4)) * 0.03 : 0.004 * Math.sin(A.t * 1.7 + A.n);
          FKG.stand(K, x, gy + bob, z, yaw, 0.42 * Math.sin(PI7 * clampG(sit, 0, 1)) * (sit > 0 && sit < 1 ? 1 : 0) + (walking ? 0.035 : 0));
          const on = sit > 0.04; A.lap.visible = A.drp.visible = on; const fy7 = y - gy - bob;
          if (on) { const D7 = LAPD * sit; A.lap.position.set(0, KNEE, 0); A.lap.scale.set(1, 1, D7); A.drp.position.set(0, fy7, D7 - 0.02); A.drp.scale.set(1, KNEE + 0.03 - fy7, lerpG(0.12, 1, smG(sit))); }
          for (const sd of [1, -1]) { const f = A.ft[sd]; if (!f) continue; const s7 = Math.sin(A.wk * 2.4 + (sd > 0 ? 0 : PI7)); f.position.set(sd * (0.1 + 0.02 * sit) * FSg, walking ? Math.max(0, Math.cos(A.wk * 2.4 + (sd > 0 ? 0 : PI7))) * 0.1 : fy7, walking ? s7 * 0.24 : (LAPD - 0.17) * sit); }
          if (A.cl) { const k7 = lerpG(1, 0.645, smG(sit)); A.cl.scale.set(1, k7, 1); A.cl.rotation.y = walking ? 0.05 * Math.sin(A.wk * 2.4) : 0; }
          K.G.visible = true;
        };
        const N_L = 5, L7 = [], K7 = [], R7 = []; let made = 0, budget = 1;
        // הדרך הקצרה שבה הוא פוסע: אל הצד שאין בו פנס, או לצד השני, או לפנים - במקום פנוי, על אותה רצפה
        const wayOf = (P) => {
          if (P.w !== undefined) return P.w; if (budget-- <= 0) return null;   // בדיקת דרך אחת בכל פריים
          const f = [Math.sin(P.yaw), Math.cos(P.yaw)], r = [f[1], -f[0]], out = P.sit ? 0.66 : 0, o0 = [P.x + f[0] * (out + (P.sit ? 0.5 : 0.2)), P.z + f[1] * (out + (P.sit ? 0.5 : 0.2))];
          for (const [d, l] of [[[r[0] * -P.ls, r[1] * -P.ls], 4.6], [[-r[0] * -P.ls, -r[1] * -P.ls], 4.6], [f, 3.4]]) {
            const e = [o0[0] + d[0] * l, o0[1] + d[1] * l]; let ok = true;
            for (let i = 0; ok && i <= 6; i++) { const y = SH.floorY(o0[0] + d[0] * l * i / 6, P.y + 2.4, o0[1] + d[1] * l * i / 6); if (!(Math.abs(y - P.y) < 0.12)) ok = false; }
            if (ok && typeof SH.sightHit === "function") for (const h of [1.2, 2.7]) for (const w of [-0.4, 0.4]) { const a = [o0[0] + d[1] * w, P.y + h, o0[1] - d[0] * w], b = [e[0] + d[0] * 0.5 + d[1] * w, P.y + h, e[1] + d[1] * 0.5 - d[0] * w], s7 = SH.sightHit(a, b); if (s7 != null && s7 < l + 0.4) ok = false; }
            if (ok) return (P.w = { a: o0, b: e, l, yaw: Math.atan2(d[0], d[1]) });
          }
          return (P.w = null);
        };
        const tagOf = (text) => {   // כתובית קטנה מעל הראש
          const cv = document.createElement("canvas"), c = cv.getContext("2d"), fs = 46, font = "600 " + fs + "px 'Segoe UI', Arial, sans-serif"; c.font = font;
          const w = Math.ceil(c.measureText(text).width) + 36; cv.width = w; cv.height = fs + 26; c.font = font; c.fillStyle = "rgba(42,32,22,0.84)";
          const r = 14, h = cv.height; c.beginPath(); c.moveTo(r, 0); c.lineTo(w - r, 0); c.quadraticCurveTo(w, 0, w, r); c.lineTo(w, h - r); c.quadraticCurveTo(w, h, w - r, h); c.lineTo(r, h); c.quadraticCurveTo(0, h, 0, h - r); c.lineTo(0, r); c.quadraticCurveTo(0, 0, r, 0); c.fill();
          c.fillStyle = "#ffe7a8"; c.textAlign = "center"; c.textBaseline = "middle"; c.direction = "rtl"; c.fillText(text, w / 2, h / 2 + 2);
          const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace; const sp = new Sprite(new SpriteMaterial({ map: tx, depthWrite: false, transparent: true })); sp.renderOrder = 45; sp.center.set(0.5, 0); sp.scale.set(0.5 * w / h, 0.5, 1); sp.visible = false; sp.userData.noPick = true; ACT.add(sp); return sp;
        };
        // ---- איש הר הבית, ומקלו בידו (״חובטו במקלו״ - מידות א, ב). הוא הולך לבדו: ״מדלא קאמר ונושאים אבוקות לפניו, משמע שהאבוקות עומדות במקומן בפנסין סביב,
        // שלא יתכבו ברוח״ (תפארת ישראל שם, יכין א, יד; 819:30) - הכרעת יוני, 23.12.2026 (״ב״ לשאלה 115). הפנסים - אלה שליד המשמרות (lantern)
        const PT = { P: null, t: 0, s: 0, wait: 3, near: null, way: null };
        const buildPatrol = () => {
          PT.o = mkActor(17, 0xd9d2c2, CLOAK[5]); PT.o.n = 3;
          const wood = (ctx2.M && ctx2.M.cedar) || new MeshStandardMaterial({ color: 0x6b4a2a, roughness: 0.9 });
          const st = new Mesh(new CylinderGeometry(0.035, 0.045, 3.0, 8), wood); st.userData.noPick = true; PT.o.K.L.add(st); st.position.set(-0.46, 1.5, 0.4); PT.stick = st;
          PT.tagO = tagOf("איש הר הבית"); PT.tagG = tagOf("״איש הר הבית, שלום עליך״");
        };
        const hidePatrol = () => { PT.P = null; if (PT.o) { PT.o.K.G.visible = PT.tagO.visible = PT.tagG.visible = false; } };
        const _pj = new Vector3(), inView = (q, y) => { _pj.set(q[0], y + 2, q[1]).project(ctx2.camera); return _pj.z < 1 && Math.abs(_pj.x) < 1.05 && Math.abs(_pj.y) < 1.05; };
        const stepPatrol = (dt, best) => {
          if (PT.P) {
            const W7 = PT.way, v = 2.7; PT.t += dt;
            const atS = PT.s >= W7.stop && PT.hold > 0; if (atS) PT.hold -= dt; else PT.s += v * dt;
            if (!atS && PT.s > W7.stop && PT.hold > 0) PT.s = W7.stop;
            const q = FKG.along(W7.P, Math.min(PT.s, W7.P.len)); let y = PT.P.y; if (typeof SH.floorY === "function") { const y1 = SH.floorY(q[0], (PT.y == null ? PT.P.y : PT.y) + 1.6, q[1]); if (Number.isFinite(y1) && Math.abs(y1 - (PT.y == null ? y1 : PT.y)) < 2) y = y1; } PT.y = y; const gone = PT.s >= W7.P.len || (PT.s > W7.stop + 12 && !inView(q, y));
            if (gone || !PT.P.live || (best && best !== PT.P && Math.hypot(best.x - PT.P.x, best.z - PT.P.z) > 70)) { hidePatrol(); PT.wait = 34; return; }
            {
              const A = PT.o, yw = atS ? Math.atan2(PT.P.live.x - q[0], PT.P.live.z - q[1]) : q[2]; A.t += dt; if (!atS) A.wk += v * dt; A.yaw = A.snap ? yw : lerpA7(A.yaw, yw, 1 - Math.exp(-dt * 6));
              place(A, q[0], q[1], y, A.yaw, 0, !atS, dt); look(A, dt, atS ? 0.08 * Math.sin(A.t) : 0.2 * Math.sin(A.t * 0.8), 0);
              // ימינו על המקל; שמאלו מתנופפת בהליכה
              const L0 = RHAND(1, "rest", false); _t7.set(L0[0], L0[1], L0[2] + (atS ? 0 : 0.12 * Math.sin(A.wk * 2.4))); FKG.armTo(A.K.arms[1], _t7, null, "rest", FKG.POLE_HANG[1]);
              FKG.holdAt(A.K, -1, _c7.set(-0.46, 2.02, 0.4), _a7.set(0, 1, 0), _w7.set(0, -0.15, -1), "grip"); A.snap = false;
            }
            PT.tagO.visible = true; PT.tagO.position.set(q[0], y + 3.5, q[1]);
            const gm = !!(SH.tamid && SH.tamid.shalom === "gemara"), say = atS && gm && PT.hold < 4.2 && PT.hold > 1.2; PT.tagG.visible = say; if (say) PT.tagG.position.set(PT.P.live.x, y + 3.6, PT.P.live.z);
            PT.P.met = PT.s > W7.stop - 9 && (PT.s < W7.stop + 5) ? { yaw: Math.atan2(q[0] - PT.P.live.x, q[1] - PT.P.live.z), say } : null;
            return;
          }
          if (!best || !best.lane) { PT.near = null; return; }
          if (PT.near !== best) { PT.near = best; PT.wait = Math.min(PT.wait, 3); }
          PT.wait -= dt; if (PT.wait > 0) return;
          if (!PT.o) { buildPatrol(); PT.wait = 0.4; return; }
          // מתחיל מן הקצה שאינו נראה
          let pts = best.lane.map((q) => q.slice()); if (inView(pts[0], best.y) && !inView(pts[pts.length - 1], best.y)) pts.reverse();
          const P7 = FKG.way(pts.map((q) => [q[0], q[1]])), i = pts.findIndex((q) => q[2]); PT.way = { P: P7, stop: P7.L[Math.max(0, i)] }; PT.P = best; PT.s = 0; PT.t = 0; PT.hold = 6; PT.y = null; if (typeof SH.floorY === "function") { const y0 = SH.floorY(pts[0][0], best.y + 2, pts[0][1]); if (Number.isFinite(y0)) PT.y = y0; } PT.o.snap = true;
        };
        const _c7 = new Vector3(), _a7 = new Vector3(), _w7 = new Vector3();
        // ---- השומר: מחזור של ארבעים שניות ליושב, שלושים לעומד
        const guard = (A, dt) => {
          const P = A.P, met = P.met && PT.P === P ? P.met : null, w = P.w !== undefined ? P.w : wayOf(P); A.t += dt;
          const f = [Math.sin(P.yaw), Math.cos(P.yaw)], up = [P.x + f[0] * 0.66, P.z + f[1] * 0.66];
          if (met && P.sit && A.c % 40 < 20) A.c += 20 - (A.c % 40);   // איש הר הבית בא: הוא קם
          A.c += dt;
          let c = A.c % (P.sit ? 40 : 30), sit = 0, x = up[0], z = up[1], yaw = P.yaw, wk = false, hk = "rest", gl = glance(A, A.t), pit = 0.03;
          if (P.sit) {
            if (met && c > 21.4) { c = 22; A.c = Math.floor(A.c / 40) * 40 + 22; }
            const u0 = c < 20 ? 1 : c < 21.4 ? 1 - smG((c - 20) / 1.4) : c < 32 ? 0 : c < 33.4 ? smG((c - 32) / 1.4) : 1; sit = u0;
            x = lerpG(up[0], P.x, sit); z = lerpG(up[1], P.z, sit);
            hk = sit > 0.5 ? (c < 7 ? "rest" : c < 11 ? "beard" : c < 15 ? "rest" : c < 20 ? "clasp" : c < 36.5 ? "rest" : "warm") : "clasp";
            if (w && c > 23 && c < 32) { const u = c < 25.2 ? (c - 23) / 2.2 : c < 28.8 ? 1 : c < 31 ? 1 - (c - 28.8) / 2.2 : 0, s7 = u; x = lerpG(up[0], w.b[0], s7); z = lerpG(up[1], w.b[1], s7); if (c < 25.2) { wk = true; yaw = Math.atan2(w.b[0] - up[0], w.b[1] - up[1]); } else if (c < 28.8) yaw = P.yaw; else if (c < 31) { wk = true; yaw = Math.atan2(up[0] - w.b[0], up[1] - w.b[1]); } }
          } else {
            x = P.x; z = P.z; if (met) c = A.c % 30 > 21 ? A.c % 30 : 2;
            hk = c < 4 ? "clasp" : c < 8 ? "rest" : c < 13 ? "beard" : c < 18 ? "clasp" : c < 25 ? "rest" : "cloak";
            if (w && c > 8 && c < 21) { const u = c < 10.6 ? (c - 8) / 2.6 : c < 18 ? 1 : 1 - (c - 18) / 2.6, s7 = clampG(u, 0, 1); x = lerpG(P.x, w.b[0], s7); z = lerpG(P.z, w.b[1], s7); if (c < 10.6) { wk = true; yaw = Math.atan2(w.b[0] - P.x, w.b[1] - P.z); } else if (c < 18) yaw = P.yaw; else if (c < 20.6) { wk = true; yaw = Math.atan2(P.x - w.b[0], P.z - w.b[1]); } }
          }
          // בלי קפיצות: אם מקומו צריך להשתנות (איש הר הבית בא באמצע הפסיעה) - הוא הולך אליו
          if (!A.snap) { const dx = x - A.x, dz = z - A.z, d = Math.hypot(dx, dz), m = 3.4 * dt; if (d > m) { x = A.x + dx / d * m; z = A.z + dz / d * m; if (d > 0.4) { wk = true; yaw = Math.atan2(dx, dz); } } }
          if (met && !wk) { yaw = lerpA7(P.yaw, met.yaw, 1 - sit); hk = met.say ? "greet" : sit > 0.5 ? hk : "rest"; gl = 0; pit = met.say ? 0.1 : 0.02; }
          if (P.turn != null && c > 12 && c < 20) { yaw = P.turn; gl *= 0.3; }   // הרובים: פונים זה אל זה
          if (wk) { gl = 0; hk = "rest"; A.wk += dt * 1.9; }
          A.yaw = A.snap ? yaw : lerpA7(A.yaw, yaw, 1 - Math.exp(-dt * (wk ? 8 : 4))); A.x = x; A.z = z;
          place(A, x, z, P.y, A.yaw, sit, wk, dt); hands(A, hk, dt, sit > 0.5, wk ? (A.cl ? 0.12 : 0.18) * Math.sin(A.wk * 2.4) : 0); look(A, dt, gl, pit); A.snap = false;
        };
        // האבוקות שבפנסים: ששת הקרובים אל העין (עד 48 אמות) - באש החיה של המזבח (SH.liveFlame; ״כל הלפידים צריכים להיות באש חיה כמו במזבח״ - יוני, 24.11.2026);
        // האור וההילה - של הלהבה הפשוטה, שמתכווצת שם אל ראש האבוקה (noFire: מנוע הלילה אינו סופר את האש החיה פעם שנייה)
        const FL7 = [], _m7 = new Matrix4(), _q7 = new Quaternion(), _y7 = new Vector3(0, 1, 0), _s7 = new Vector3(), _p7 = new Vector3(); let flT = -1e9;
        const sizeOf = (L, k) => { L.im.setMatrixAt(L.i, _m7.compose(_p7.set(L.lx, L.ly + 2.66 * (1 - k), L.lz), _q7.setFromAxisAngle(_y7, L.a), _s7.set(k, k, k))); L.im.instanceMatrix.needsUpdate = true; };
        // LANT_AT_701 (נמצא בבדיקת שער הניצוץ, 23.12.2026): הפנס שאצל שער הניצוץ נבנה עם הבית, וזז אתו כשהחדרים הוזזו; האש החיה נשארה במקום הישן, שתי אמות מן הפנס,
        // באוויר. מקום האש נקרא עכשיו מן הפנס עצמו, כפי שהוא עומד
        const at7 = (L) => { if (L.lx !== undefined) return L; L.im.getMatrixAt(L.i, _m7); _p7.setFromMatrixPosition(_m7); L.lx = _p7.x; L.ly = _p7.y; L.lz = _p7.z; L.im.updateWorldMatrix(true, false); _p7.applyMatrix4(L.im.matrixWorld); L.x = _p7.x; L.y = _p7.y; L.z = _p7.z; return L; };
        const torches = (E, now) => {
          if (now - flT < 400 || typeof SH.liveFlame !== "function") return; flT = now;
          const near = LANT.filter((L) => { for (let q = L.par; q; q = q.parent) if (q.visible === false) return false; return true; }).map(at7).map((L) => [Math.hypot(L.x - E[0], L.y + 2.8 - E[1], L.z - E[2]), L]).filter((q) => q[0] < 48).sort((a, b) => a[0] - b[0]).slice(0, 6).map((q) => q[1]);
          for (const F of FL7) if (F.L && !near.includes(F.L)) { sizeOf(F.L, 1); F.L.on = null; F.L = null; F.m.visible = false; }
          for (const L of near) if (!L.on) { let F = FL7.find((q) => !q.L); if (!F) { if (FL7.length >= 6) break; const m = SH.liveFlame(ACT, 0, 0, 0, 0.16, 0.5, 1); m.userData.noFire = m.userData.noPick = true; F = { m, L: null }; FL7.push(F); } F.L = L; L.on = F; F.m.position.set(L.x, L.y + 2.62, L.z); F.m.visible = true; sizeOf(L, 0.2); }
        };
        let last = 0, tick = 0;
        // הרובים שבבית אבטינס (״בית אבטינס ובית הניצוץ היו עליות, והרובים שומרים שם״ - תמיד א, א): נערים, גם ביום; כשהעין בחדר או לידו
        let ROV = null;
        const rovim = () => { if (!ROV) { const L = SH.rovim || [], W = (r) => (typeof SH.warpP === "function" ? SH.warpP([r.x, r.y, r.z]) : [r.x, r.y, r.z]), Q = L.map(W); ROV = L.map((r, i) => { const q = Q[i], o = Q[1 - i]; return { x: q[0], y: q[1], z: q[2], yaw: r.yaw, robe: r.robe, sit: 0, ls: 1, stat: r.stat, rov: true, i: 40 + i, w: null, turn: o ? Math.atan2(o[0] - q[0], o[2] - q[2]) : null }; }).filter((P) => P.stat); } return ROV; };
        const shown7 = (o) => { for (let q = o; q; q = q.parent) if (q.visible === false) return false; return true; };
        const drop = (A) => { A.P.stat.visible = true; A.P.live = null; A.P.met = null; A.P = null; A.K.G.visible = false; };
        const step = () => {
          const now = performance.now(), dt = last ? Math.min(0.25, (now - last) / 1000) : 0; last = now; budget = 1;
          const vis = MG7.visible, ngV = !!(NIGHTG && NIGHTG.NG.visible);
          ctx2.camera.getWorldPosition(_t7); const E = [_t7.x, _t7.y, _t7.z], far7 = (P) => Math.hypot(P.x - E[0], P.y + 2 - E[1], P.z - E[2]);
          const RV = rovim().filter((P) => far7(P) < 24 && shown7(P.stat.parent));
          if (!vis && !ngV && !RV.length) { if (ACT.visible) { ACT.visible = false; hidePatrol(); for (const A of L7.concat(K7, R7)) if (A.P) drop(A); } return; }
          ACT.visible = true;
          if (vis || ngV) {
            const tt = now / 1000; for (const [m, sd] of BREATH) m.scale.y = 1 + 0.045 * Math.sin(tt * 1.55 + sd);
            if (ngV) for (const T of (NIGHTG.trio || [])) {   // שלושת הכהנים שבעליית הניצוץ: ראש וידיים
              if (!T.A) { T.A = { n: T.K.st.x | 0, hy: 0, hp: 0, pv: null, h: { 1: new Vector3(), "-1": new Vector3() }, hq: { 1: new Quaternion(), "-1": new Quaternion() }, K: T.K, snap: true, t: 0 }; T.A.pv = headPivot(T.K); }
              const c = (tt + T.A.n * 5.3) % 26, k = c < 9 ? "rest" : c < 14 ? "beard" : c < 20 ? "rest" : "clasp"; hands(T.A, k, dt, true, 0); look(T.A, dt, glance(T.A, tt), 0.04); T.A.snap = false;
            }
            torches(E, now);
          } else hidePatrol();
          const L = (vis || ngV ? POSTS.filter((P) => (P.ng ? ngV : vis)) : []).map((P) => [far7(P), P]).filter((q) => q[0] < 62).sort((a, b) => a[0] - b[0]);
          for (const [pool, kind, max] of [[L7, 0, N_L], [K7, 1, 2], [R7, 2, 2]]) {
            const want = kind === 2 ? RV.slice(0, max) : L.filter((q) => !!q[1].priest === !!kind).slice(0, max).map((q) => q[1]);
            for (const A of pool) if (A.P && !want.includes(A.P)) drop(A);
            for (const P of want) if (!P.live) {
              let A = pool.find((q) => !q.P);
              if (!A && pool.length < max && now - tick > 60) {
                tick = now; const n = pool.length;
                A = kind === 2 ? mkActor(5 + n, P.robe, null, { sc: 0.8, beard: "none" }) : kind ? mkActor(made, null) : mkActor([0, 4, 9, 13, 7][n], [0xe9e3d3, 0xdcd3bd, 0xe4dccb, 0xd8d2c4, 0xeae5d8][n], CLOAK[n]);
                made++; pool.push(A);
              }
              if (!A) break;
              A.P = P; P.live = A; P.stat.visible = false; A.snap = true; A.t = P.i * 7.3; A.c = (P.i * 11.7) % (P.sit ? 20 : 30); A.wk = 0;
            }
            for (const A of pool) if (A.P) guard(A, dt);
          }
          if (vis || ngV) stepPatrol(dt, L.length && L[0][0] < 46 && !L[0][1].ng && !L[0][1].priest ? L[0][1] : null);
        };
        return { step, L7, K7, R7, PT, ACT, wayOf, rovim };
      })();
      // ---- STATIONS_701 (30-courts.js, SH.stations): בעלי מלאכה קבועים בלשכות, שידיהם בכלי: מפטם הקטורת כותש במכתשת (העלי עולה ויורד עם ידיו), והלש
      // בעריבה. נבנים כשהעין קרובה (35 אמות); מרחוק - הדמות הפשוטה, באותו מקום. התנועה והקצב - בחירת מודל
      const STN = (() => {
        const L0 = SH.stations || []; if (!L0.length) return null;
        const GS = new Group(); GS.name = "stationsLive"; GS.userData.noPickTree = true; ctx2.scene.add(GS);
        const FKS = tm_figKit(ctx2, SH.priestKit, GS); if (!FKS) return null;
        const vis = (o) => { for (let q = o; q; q = q.parent) if (q.visible === false) return false; return true; }, s7 = (u) => { u = u < 0 ? 0 : u > 1 ? 1 : u; return u * u * (3 - 2 * u); };
        const E = new Vector3(), PR = new Vector3(), PL = new Vector3(), C = new Vector3(), ax = new Vector3(), wd = new Vector3(), T0 = new Vector3();
        // כיוון במסגרת הדמות הזקופה - אל מסגרת הגוף העליון הכפוף
        const dirL = (K, x, y, z, out) => { const b = K.bw; return b ? out.set(x, y * b.c + z * b.s, -y * b.s + z * b.c) : out.set(x, y, z); };
        const at = (S, f, y, a, out) => out.set(S.X + Math.sin(S.yaw) * f + Math.cos(S.yaw) * a, S.Y + y, S.Z + Math.cos(S.yaw) * f - Math.sin(S.yaw) * a);   // f - לפניו, a - לשמאלו
        const work = {
          pound: (S, t) => {   // העלי: עולה לאט, נופל, ונח רגע; שתי הידיים סביבו, זו מעל זו
            const u = (t / 1.35) % 1, h = u < 0.58 ? s7(u / 0.58) : u < 0.8 ? 1 - Math.pow((u - 0.58) / 0.22, 2) : 0, K = S.K, m = S.tool, up = 0.36 * h;
            m.position.y = S.y0 + up; m.updateMatrixWorld(true); T0.setFromMatrixPosition(m.matrixWorld);
            FKS.stoop(K, 0.42 - 0.14 * h, 0);
            for (const [sd, y] of [[FKS.LH, 0.12], [FKS.RH, 0.46]]) { C.copy(T0); C.y += y; FKS.holdAt(K, sd, FKS.toL(K, C, PR), dirL(K, 0, 1, 0, ax), dirL(K, sd * 0.35, 0.05, -1, wd), "grip"); }
          },
          knead: (S, t) => {   // לישה: האגרופים לוחצים בבצק לסירוגין, והבצק משנה מעט את צורתו
            const p = t * 2 * Math.PI / 1.5, K = S.K, m = S.tool, a = Math.sin(p), b = Math.sin(p + Math.PI), dn = (q) => Math.max(0, q);
            m.scale.set(S.s0.x * (1 + 0.06 * dn(a)), S.s0.y * (1 - 0.1 * Math.abs(a)), S.s0.z * (1 + 0.04 * dn(b))); m.updateMatrixWorld(true); T0.setFromMatrixPosition(m.matrixWorld);
            const f0 = Math.sin(S.yaw) * (T0.x - S.X) + Math.cos(S.yaw) * (T0.z - S.Z), top = T0.y - S.Y + S.s0.y;
            at(S, f0 - 0.06 + 0.1 * a, top + 0.15 - 0.07 * dn(a) + 0.05 * dn(-a), -0.2, PR); at(S, f0 - 0.06 + 0.1 * b, top + 0.15 - 0.07 * dn(b) + 0.05 * dn(-b), 0.2, PL);
            FKS.stoopFor(K, [[FKS.RH, PR], [FKS.LH, PL]], 1, { min: 0.45 });
            FKS.reach(K, FKS.RH, PR, "fist"); FKS.reach(K, FKS.LH, PL, "fist");
          }
        };
        const step = () => {
          ctx2.camera.getWorldPosition(E);
          const t = performance.now() / 1000;
          for (const S of L0) {
            if (S.bad) continue;
            if (S.X === undefined) { const q = typeof SH.warpP === "function" ? SH.warpP([S.x, S.y, S.z]) : [S.x, S.y, S.z]; S.X = q[0]; S.Y = q[1]; S.Z = q[2]; S.y0 = S.tool.position.y; S.s0 = S.tool.scale.clone(); }
            const on = Math.hypot(E.x - S.X, E.y - S.Y - 2, E.z - S.Z) < 35 && vis(S.stat.parent);
            if (!on) { if (S.K && S.K.G.visible) { S.K.G.visible = false; S.stat.visible = true; S.tool.position.y = S.y0; S.tool.scale.copy(S.s0); } continue; }
            try {
              if (!S.K) {
                S.K = FKS.kohen(S.n, S.name, S.robe == null ? null : S.robe, { waist: true, sc: S.sc || 1 });
                if (S.rosh) {   // תפילין של ראש, כמו שהיו לדמות הפשוטה
                  const KK7 = SH.priestKit; let hg = null; S.K.G.traverse((o) => { if (o.userData && o.userData.face) hg = o; if (o.isMesh && FKS.KF.kipB && o.geometry === FKS.KF.kipG) o.geometry = FKS.KF.kipB; });
                  if (hg && KK7.tefOn) KK7.tefOn(hg);
                }
              }
              S.stat.visible = false;
              FKS.stand(S.K, S.X, S.Y, S.Z, S.yaw, 0);
              work[S.kind](S, t);
            } catch (e) { S.bad = true; if (S.K) S.K.G.visible = false; S.stat.visible = true; console.warn("[stations]", e && e.message); }
          }
        };
        return { step, L: L0, FKS };
      })();
      SH.stationsLive = STN;   // (לבדיקות)
      let done7 = false;
      (ctx2.animated || (ctx2.animated = [])).push(() => {
        const t = SH.tefOff, N7 = SH.nightGates, GL = ctx2.layers.guards;
        const v = !!(GL && GL.visible) || (!!(t && t.has && t.has("night")) && !(N7 && typeof N7.busy === "function" && N7.busy()));
        if ((v || (NIGHTG && NIGHTG.NG.visible)) && !done7) { done7 = true; try { buildG(); } catch (e) { console.warn("[mishmarot]", e && e.message); } }
        if (v && MG7.userData.sync) MG7.userData.sync();
        if (MG7.visible !== v) { MG7.visible = v; if (ctx2.requestRender) ctx2.requestRender(); }
        if (LIVE) try { LIVE.step(); } catch (e) { if (!LIVE.err) { LIVE.err = true; console.warn("[mishmarot]", e && e.message); } }
        if (STN) STN.step();   // STATIONS_701
      });
      SH.mishmarot = { group: MG7, LEV7, IN7, POSTS, LIVE, get built() { return done7; } };   // (לבדיקות)
    } catch (e) { console.warn("[mishmarot]", e && e.message); }
    const { fl, FLC, KF, kohen, rest, stand, toW, reach, way, along, RH, LH, holdMz, mzLip } = FK;
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
    const win = (t, a, b) => sm((t - a) / Math.max(1e-3, b - a));
    const std = (c, o) => new MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6 }, o || {}));
    const F = LV.KOH;
    const BKt = tm_bloodKit(G), bloodM = BKt.mat, goldM = (ctx2.M && ctx2.M.gold) || std(0xd2ab3e, { metalness: 0.85, roughness: 0.3 });
    const mk = (geo, m, par) => { const o = new Mesh(geo, m); o.castShadow = true; o.userData.noPick = true; (par || G).add(o); return o; };
    const _p = new Vector3(), _q = new Vector3(), _r = new Vector3(), _c = new Vector3(), _s = new Vector3();
    // NAIL_501: the hand turned so that its fingers go along F and its palm looks toward N, in the figure's own frame (as arm-k.js handQ:
    // the hand's frame - the fingers down, the palm toward (-sd sin 0.95, 0, -cos 0.95))
    const handQl = (sd, F, N) => {
      const Fh = new Vector3(0, -1, 0), Nh = new Vector3(-sd * Math.sin(0.95), 0, -Math.cos(0.95)), Bh = new Vector3().crossVectors(Fh, Nh);
      const Fn = F.clone().normalize(), Nt = N.clone().addScaledVector(Fn, -N.dot(Fn)).normalize(), Bt = new Vector3().crossVectors(Fn, Nt);
      return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(Fn, Nt, Bt).multiply(new Matrix4().makeBasis(Fh, Nh, Bh).transpose()));
    };
    const BIRD_S = 1.6;
    // ---- the altar's measures now (40-altar.js): its place (SH.altarPlace, z), the Mishnah's or R. Yose's first (28), the small ramps' reading
    const AL = () => {
      const P = SH.altarPlace, D = P && P.dz && P.dz[P.current] != null ? P.dz[P.current] : 12.5;
      const Y = !!(SH.altarMeasures && SH.altarMeasures.mode === "yose"), W = Y ? 28 : 32, RX = Y ? 2 : 0, RZ = Y ? -4 : 0, SDX = Y ? 2.6 : 4.6;
      const x0 = 71.5 - W, z1 = -19.5 + W, ZT = 42.6 - 32 / 3 + RZ, ZJ = ZT - 4, ZH = 11.69 + RZ, tos = !!(SH.ramps && SH.ramps.tosafot);
      const sE = 70.08, sW = x0 + 1.42, sN = -18.08, sS = z1 - 1.42;   // the sovev's walk: its middle line on each side
      return { D, Y, W, RX, RZ, SDX, x0, z1, ZT, ZJ, ZH, tos, sE, sW, sN, sS,
        horns: { se: [69.5, z1 - 2], ne: [69.5, -17.5], nw: [x0 + 2, -17.5], sw: [x0 + 2, z1 - 2] },   // each horn's outer corner (its edge - "חדה")
        out: { se: [1, 1], ne: [1, -1], nw: [-1, -1], sw: [-1, 1] } };
    };
    const H = (A, x, y, lz) => [x, y, lz + A.D];   // the altar's frame to the house's (its place)
    // BIRD_FLOOR_701 (נמצא בסריקה האחרונה, 24.12.2026): מקומו של הכהן שמולק את חטאת העוף, אצל הקרן הדרומית־מערבית. לתוספות יום טוב בור הכיור שם, ומכסהו מעץ,
    // ורגליו עמדו על שפת המכסה. עכשיו הוא עומד על אבני הרצפה: ״צריך שיהיה עומד על הרצפה. ואם היה דבר חוצץ בינו ובין הקרקע... פסל״ (רמב״ם, ביאת מקדש ה, יז; 340:94).
    // מקומו: בין המכסה לקצה הקרן כשיש שם מקום (במזבח הראשון של רבי יוסי), ואם אין - מצפון למכסה, קרוב לו ככל האפשר
    const birdZ = (A) => {
      const z0 = A.z1 - 3.4, L = SH.kiyorLayout;
      if (!L || !L.P || !(L.wellR > 0)) return z0;
      const dx = A.x0 - 0.65 - L.P[0], r = L.wellR + 0.36, c = L.P[1] - A.D;
      if (Math.abs(dx) >= r) return z0;
      const h = Math.sqrt(r * r - dx * dx);
      if (z0 <= c - h || z0 >= c + h) return z0;
      return c + h <= A.z1 - 1.3 ? c + h : c - h;   // (הקיר שלפניו נגמר ב־A.z1 - 1)
    };
    // ---- the build
    let D = null;
    const build = () => {
      if (D) return D;
      D = {};
      D.k1 = kohen(11, "chatatPriest");
      D.k2 = kohen(12, "chatatBirdPriest");
      // NAIL_501 (יוני, 9.12.2026: ״הגדלת ציפורן לכהן המולק?״; ״ב, אצבע״): ״קוצץ ויורד בצפרן ממול ערף״ (רמב״ם מעשה הקרבנות ו, כג,
      // 341:111); ״ויורד בצפרנו״ (ז, ו, 341:118). הציפורן של האצבע שליד האגודל ביד ימין - גדולה, כדי שתיראה (גודלה - בחירת מודל):
      // לוח דק על גב קצה האצבע, ובולט מעט מעבר לה. מקומה - מן היד עצמה בתנוחת "point" (הנקודה הנמוכה ביותר - קצה האצבע; גב היד -
      // הפוך מכף היד, shared/frag/arm-k.js handQ), והיא נראית רק במליקה (בה היד בתנוחה הזאת)
      try {
        const hd = D.k2.arms[RH].hd, KK = SH.priestKit, gP = KK && typeof KK.handWr === "function" ? KK.handWr(RH, "point") : null;
        if (hd && gP) {
          const pa = gP.attributes.position, v = new Vector3(), Tp = new Vector3(0, 1e9, 0);
          let y0 = -1e9;
          for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i); if (v.y < Tp.y) Tp.copy(v); if (v.y > y0) y0 = v.y; }
          const Hl = y0 - Tp.y, r = 0.074 * Hl, C = new Vector3(); let n = 0;
          for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i); if (v.distanceTo(Tp) < 2.6 * r) { C.add(v); n++; } }
          C.multiplyScalar(1 / Math.max(1, n));
          const dir = Tp.clone().sub(C).normalize(), back = new Vector3(RH * Math.sin(0.95), 0, Math.cos(0.95));
          back.addScaledVector(dir, -back.dot(dir)).normalize();
          const nail = new Mesh(new SphereGeometry(1, 14, 8).scale(r * 0.95, r * 0.28, r * 1.9), new MeshStandardMaterial({ color: 0xead7c6, roughness: 0.35 }));
          nail.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(new Vector3().crossVectors(back, dir), back, dir));
          nail.position.copy(Tp).addScaledVector(dir, -0.35 * r).addScaledVector(back, 0.78 * r);
          nail.castShadow = false; nail.userData.noPick = true; nail.visible = false; nail.name = "melikaNail";
          hd.add(nail); D.nail = nail; D.HL = Tp.length();
        }
      } catch (_) { D.nail = null; }
      // the mizrak (shared/frag/mizrak.js): its blood within. MIZRAK_ROD_501: נאחז בקצה הידית (at: "rod")
      D.mz = tm_mizrak(goldM, { r: 0.15, at: "rod", bloodMat: bloodM, seg: 24 });
      D.mz.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
      G.add(D.mz);
      const bl = D.mz.userData.blood; if (bl) bl.visible = true;
      // the blood on each horn's edge: two narrow strips on the two outer faces at the corner, growing down as his finger goes
      D.marks = {};
      const markG = new PlaneGeometry(0.11, 1).translate(0, -0.5, 0);
      // BLOOD_KIT_501: כל סימן - תמונה של דם שנמשח באצבע ונזל (לא פס צבוע)
      const markG2 = new PlaneGeometry(0.15, 1).translate(0, -0.5, 0);
      let mi = 0;
      for (const k of ["se", "ne", "nw", "sw"]) { D.marks[k] = [mk(markG2, BKt.dmat("run", 11 + mi++)), mk(markG2, BKt.dmat("run", 11 + mi++))]; for (const m of D.marks[k]) { m.castShadow = false; m.visible = false; m.renderOrder = 4; } }
      void markG;
      // the remainder: its stream and its pool on the yesod
      // BLOOD_KIT_501: השפיכה כטיפות; השלולית על היסוד - צורה לא סגלגלה ומבריקה
      D.drip = BKt.drops(48);
      D.pool = BKt.decal("pool", 0.7, 0.7, 3, true);
      // the bird (a turtledove or a young pigeon; its form - a model choice): its body along +z, its head and neck forward; the head on a pivot
      // BIRD_SEEN_501 (יוני: ״לא רואים את העוף שהוא ממצה״): העוף גדול פי 1.6 (גודלו - בחירת מודל), ומבט קרוב אליו (keys)
      { const g = new Group(), grey = std(0x8f8f96, { roughness: 0.85 }), dark = std(0x5e5e66, { roughness: 0.85 }), pink = std(0xc58a86, { roughness: 0.7 });
        mk(new SphereGeometry(1, 14, 10).scale(0.085, 0.08, 0.15), grey, g);
        for (const s of [-1, 1]) { const w = mk(new SphereGeometry(1, 10, 8).scale(0.03, 0.06, 0.14), dark, g); w.position.set(s * 0.075, 0.015, -0.02); }
        const tl = mk(new BoxGeometry(0.09, 0.015, 0.14), dark, g); tl.position.set(0, 0.01, -0.19);
        for (const s of [-1, 1]) { const lg = mk(new CylinderGeometry(0.006, 0.006, 0.08, 5), pink, g); lg.position.set(s * 0.03, -0.09, -0.02); }
        const neck = new Group(); neck.position.set(0, 0.04, 0.12); g.add(neck);
        mk(new CylinderGeometry(0.03, 0.04, 0.09, 8).rotateX(0.5).translate(0, 0.03, 0.02), grey, neck);
        const hd = mk(new SphereGeometry(0.042, 10, 8), grey, neck); hd.position.set(0, 0.075, 0.05);
        const bk = mk(new ConeGeometry(0.012, 0.035, 6).rotateX(Math.PI / 2), dark, neck); bk.position.set(0, 0.07, 0.095);
        const cut = mk(new SphereGeometry(1, 8, 6).scale(0.03, 0.008, 0.02), bloodM, neck); cut.position.set(0, 0.06, 0.0); cut.visible = false;
        g.scale.setScalar(BIRD_S); g.visible = false; G.add(g);
        D.bird = { g, neck, cut }; }
      // its blood on the wall below the red line (the spots of the sprinkling) and its streak down to the yesod (the pressing)
      // BLOOD_KIT_501: ההזאה - כתם וטיפות שניתזו על הקיר; המיצוי - נזילות לאורך הקיר אל היסוד; ושם - שלולית קטנה
      D.spots = BKt.decal("splash", 0.46, 0.46, 5);
      D.streak = mk(new PlaneGeometry(0.2, 1).translate(0, -0.5, 0), BKt.dmat("run", 7)); D.streak.castShadow = false; D.streak.visible = false; D.streak.renderOrder = 4;
      D.bpool = BKt.decal("pool", 0.4, 0.4, 9, true);
      // the name tags (as the Hakhel's, HAKHEL_TAGS_488)
      const tagMat = (text) => {
        const cv = document.createElement("canvas"), c = cv.getContext("2d"), fs = 46, font = "600 " + fs + "px 'Segoe UI', Arial, sans-serif";
        c.font = font; const w = Math.ceil(c.measureText(text).width) + 36, h = fs + 26; cv.width = w; cv.height = h; c.font = font;
        c.fillStyle = "rgba(42,32,22,0.84)"; const r = 14;
        c.beginPath(); c.moveTo(r, 0); c.lineTo(w - r, 0); c.quadraticCurveTo(w, 0, w, r); c.lineTo(w, h - r); c.quadraticCurveTo(w, h, w - r, h); c.lineTo(r, h); c.quadraticCurveTo(0, h, 0, h - r); c.lineTo(0, r); c.quadraticCurveTo(0, 0, r, 0); c.fill();
        c.fillStyle = "#ffe7a8"; c.textAlign = "center"; c.textBaseline = "middle"; c.direction = "rtl"; c.fillText(text, w / 2, h / 2 + 2);
        const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace;
        const sp = new Sprite(new SpriteMaterial({ map: tx, depthTest: false, transparent: true })); sp.renderOrder = 45; sp.center.set(0.5, 0); sp.scale.set(0.46 * w / h, 0.46, 1); sp.visible = false; G.add(sp); return sp;
      };
      D.tag1 = tagMat("כהן — חטאת בהמה"); D.tag2 = tagMat("כהן — חטאת העוף");
      return D;
    };
    // ---- the times (seconds)
    const T = { up0: 1.0, horn: [15.2, 27.2, 39.2, 51.2], gift: 4.4, down0: 56.0, pour0: 79.0, pour1: 82.0, bird0: 82.5, melika0: 86.0, melika1: 89.0, haza0: 89.3, haza1: 91.8, mitz0: 92.1, mitz1: 96.0, end: 100 };   // MELIKA_501: יותר זמן לעוף
    const ORDER = ["se", "ne", "nw", "sw"];
    const V_DOWN = 4.6;
    // the times now: the way down is as long as the reading makes it (round the sovev in Rashi's) - the pouring and the bird after it
    const times = () => {
      const A = AL(), PDn = hw(A, ways(A).down), need = PDn.len / V_DOWN + 0.6, off = Math.max(0, need - (T.pour0 - T.down0));
      const T2 = Object.assign({}, T); for (const k of ["pour0", "pour1", "bird0", "melika0", "melika1", "haza0", "haza1", "mitz0", "mitz1", "end"]) T2[k] = T[k] + off;
      return T2;
    };
    // the ways, in the altar's frame (x, local z)
    const ways = (A) => {
      const ex = 64.59 + A.RX, exH = ex + A.SDX, wx = 46.41 + A.RX, wxH = wx - A.SDX;
      const corner = { se: [A.sE, A.sS], ne: [A.sE, A.sN], nw: [A.sW, A.sN], sw: [A.sW, A.sS] };
      // FABLE_SCAN_500 F17: across to the small ramp inside its piece along the big ramp (ZJ .. ZT) - not at its south end, where it begins (the feet fell to the floor)
      const up = [[55.5 + A.RX, 45 + A.RZ], [55.8 + A.RX, A.ZT - 1.0], [ex, A.ZT - 1.4], [ex, A.ZJ], [exH, A.ZH], [exH + 0.1, A.sS + 0.25], corner.se];
      const round = [[corner.se, corner.ne], [corner.ne, corner.nw], [corner.nw, corner.sw]];
      const f = (A.ZJ - (12.6 + A.RZ)) / (A.ZJ - A.ZH), px = 44.41 + A.RX;
      // FABLE_SCAN_500 F18: in Rashi's reading the south sovev is closed by the big ramp's head (it stands over it, a hair from the altar) - the
      // way down from the south-west horn is back round the sovev to the small ramp in the east (the question asked of the user, 604)
      const down = A.tos
        ? [corner.sw, [wxH, A.sS + 0.25], [wxH, A.ZH], [wx, A.ZJ], [wx, A.ZT - 0.35], [px, A.ZT - 0.35], [px, A.ZJ], [px - A.SDX * f + 0.2, 12.6 + A.RZ + 0.5]]
        // CHATAT_STEP_701 (הסריקה הכללית, 23.12.2026): מן הכבש הגדול אל הדרך ליסוד הוא חצה באלכסון, והגיע אל שפת הכבש שתי אמות וחצי צפונה מראש
        // הדרך - במקום שהכבש כבר גבוה ממנה 0.8 אמה, ולכן עמד רגע באוויר וירד בבת אחת. עכשיו הוא חוצה בראש הדרך עצמו (40-altar.js yesodPath:
        // z 36.5, ראשה שווה שם לכבש), 0.14 ממערב לשפת הכבש (x 47.5), ומשם הולך באמצעה
        : [corner.sw, corner.nw, corner.ne, corner.se, [exH + 0.1, A.sS + 0.25], [exH, A.ZH], [ex, A.ZJ], [ex, A.ZT - 1.4], [56 + A.RX, A.ZT - 1.0], [48.3 + A.RX, 36.7 + A.RZ],
          [47.36 + A.RX, 36.3 + A.RZ], [(A.Y ? 49.36 : 47.14) - 0.1, 33.9 + A.RZ], [A.x0 + 1.4, 12.6 + A.RZ + 0.6]];
      return { up, round, down, corner };
    };
    // the house's points of a way
    const hw = (A, pts) => way(pts.map(([x, z]) => [x, z + A.D]));
    const yawTo = (x, z, px, pz) => Math.atan2(px - x, pz - z);
    // walking along P from t0 at v amot a second; the floor's ray from over the altar
    const walkOn = (K, P, t, t0, v, yaw1) => {
      const s = (t - t0) * v, q = along(P, s), mv = s > 0 && s < P.len;
      let y = fl(q[0], q[1], F + 14, 30);
      // (a narrow cleft under his feet, both its sides higher - the hair between two walks: he steps over it)
      // CLEFT_CELL_701 (הסריקה הכללית, 23.12.2026): 0.6 ולא 0.35 - הרצפה נשמרת במשבצות של חצי אמה, ובמרחק 0.35 שני הצדדים נפלו לפעמים באותה משבצת עם
      // הסדק עצמו, והוא לא זוהה: בעלייה מן הכבש הקטן אל הסובב, ובירידה, הכהן נפל לעשירית שנייה עד רצפת העזרה (5.4 אמות) וחזר
      for (const [dx, dz] of [[0.6, 0], [0, 0.6]]) { const a = FK.floorAt(q[0] - dx, q[1] - dz, F + 14, 30), b = FK.floorAt(q[0] + dx, q[1] + dz, F + 14, 30); if (a != null && b != null && a - y > 0.8 && b - y > 0.8) y = Math.min(a, b); }   // FLOOR_EVEN_702: לסדק די במשבצות של חצי אמה
      stand(K, q[0], y + (mv ? Math.abs(Math.sin(t * 7.5)) * 0.03 : 0), q[1], !mv && yaw1 != null ? yaw1 : q[2], 0);
      return mv;
    };
    const V_UP = 3.0, V_ROUND = 4.2;
    // ---- one frame
    const apply = (t) => {
      const d = build(), A = AL(), WY = ways(A), K1 = d.k1, K2 = d.k2, T = times();
      for (const k of ORDER) for (const m of d.marks[k]) m.visible = false;
      if (d.mz) d.mz.visible = true;   // MIZ_BACK_701 (24.12.2026): בהדגמת עולת העוף (birdOnly) המזרק מוסתר, ולא חזר: מי שפתח אחריה את חטאת בהמה ראה את הכהן נותן את הדם בלי מזרק
      d.drip.begin(); d.pool.visible = false; d.spots.visible = d.streak.visible = d.bpool.visible = false; d.bird.g.visible = false; d.bird.cut.visible = false;
      // ---- the first priest: up, round the four horns, down to the yesod
      const PU = hw(A, WY.up), PD = hw(A, WY.down);
      let phase = "up", hk = -1, hu = 0;
      if (t < T.horn[0]) walkOn(K1, PU, t, T.up0, Math.max(V_UP, PU.len / (T.horn[0] - T.up0 - 0.2)));   // CHATAT_STEP_701: עד הקרן ממש (עד כאן נשארה אמה, והוא קפץ אותה)
      else if (t < T.down0) {
        for (let i = 0; i < 4; i++) if (t >= T.horn[i]) hk = i;
        const h0 = T.horn[hk], k = ORDER[hk], c = WY.corner[k], hc = A.horns[k];
        if (t < h0 + T.gift) { phase = "gift"; hu = (t - h0) / T.gift; stand(K1, c[0], fl(c[0], c[1] + A.D, F + 14, 30), c[1] + A.D, yawTo(c[0], c[1], hc[0], hc[1]), 0); }
        else if (hk < 3) { phase = "round"; const P = hw(A, WY.round[hk]); walkOn(K1, P, t, h0 + T.gift, Math.max(V_ROUND, P.len / (T.horn[hk + 1] - h0 - T.gift - 0.1))); }
        else { phase = "wait"; stand(K1, c[0], fl(c[0], c[1] + A.D, F + 14, 30), c[1] + A.D, yawTo(c[0], c[1], hc[0], hc[1]), 0); }
      } else if (t < T.pour0) { phase = "down"; walkOn(K1, PD, t, T.down0, V_DOWN); }
      else { phase = "pour"; const e = WY.down[WY.down.length - 1], yb = [A.x0 + 1.5, A.z1 - 0.5], bk = win(t, T.pour1 + 0.4, T.pour1 + 1.6) * 1.6, ex = e[0] + bk * 0.25, ez = e[1] + bk;   // (and a step back after it)
        stand(K1, ex, fl(ex, ez + A.D, F + 14, 30), ez + A.D, yawTo(e[0], e[1], yb[0], yb[1]), 0.12 * win(t, T.pour0, T.pour0 + 0.6) * (1 - win(t, T.pour1, T.pour1 + 0.4))); }
      // the mizrak in his left hand, before him; his right hand: at rest, or dipping, giving on the horn's edge, wiping on the rim
      // MIZRAK_ROD_501: ביד שמאל, בקצה הידית; הכלי לפניו, אל אמצע גופו. בשפיכה הפה נוטה קדימה, אל היסוד (עד כ־70 מעלות), וחוזר
      const T0 = times(), gam = phase === "pour" ? 1.2 * win(t, T0.pour0, T0.pour0 + 0.8) * (1 - win(t, T0.pour1 + 0.1, T0.pour1 + 0.7)) : 0;
      const rim = holdMz(K1, LH, d.mz, _c.set(0.2, KF.sy - 0.5 + 0.1 * gam, 0.3 + 0.08 * gam), -0.5, gam, 1, null, _r);
      if (phase === "gift") {
        const k = ORDER[hk], hc = A.horns[k], so = A.out[k], ex = hc[0] + so[0] * 0.05, ez = hc[1] + so[1] * 0.05 + A.D;
        const top = F + 9.95, bot = F + 9.1;
        // 0 .. 0.2 the finger into the blood; .. 0.35 up to the horn's top; .. 0.8 down its edge; .. 1 back, wiped on the rim
        if (hu < 0.2) reach(K1, RH, _q.copy(rim).add(new Vector3(0, -0.06 * Math.sin(hu / 0.2 * Math.PI), 0)), "point");
        else if (hu < 0.35) reach(K1, RH, _q.set(lerp(rim.x, ex, win(hu, 0.2, 0.35)), lerp(rim.y, top, win(hu, 0.2, 0.35)), lerp(rim.z, ez, win(hu, 0.2, 0.35))), "point");
        else if (hu < 0.8) reach(K1, RH, _q.set(ex, lerp(top, bot, win(hu, 0.35, 0.8)), ez), "point");
        else reach(K1, RH, _q.copy(rim).add(new Vector3(0, 0.02, 0)), "point");
      } else rest(K1, RH);
      // the horns' marks: given, they stay
      for (let i = 0; i < 4; i++) {
        const h0 = T.horn[i]; if (t < h0 + T.gift * 0.35) continue;
        const k = ORDER[i], hc = A.horns[k], so = A.out[k], u = clamp((t - h0 - T.gift * 0.35) / (T.gift * 0.45), 0, 1), len = 0.85 * u + 0.02;
        const [ma, mb] = d.marks[k], top = F + 9.97;
        ma.visible = mb.visible = true;
        ma.position.set(hc[0] + so[0] * 0.004, top, hc[1] + A.D - so[1] * 0.055); ma.rotation.set(0, so[0] > 0 ? Math.PI / 2 : -Math.PI / 2, 0); ma.scale.set(1, len, 1);
        mb.position.set(hc[0] - so[0] * 0.055, top, hc[1] + A.D + so[1] * 0.004); mb.rotation.set(0, so[1] > 0 ? 0 : Math.PI, 0); mb.scale.set(1, len, 1);
      }
      // the remainder poured on the yesod's south (in the south-west corner, "יסוד דרומי")
      const yb = H(A, A.x0 + 1.5, F + 1.0, A.z1 - 0.5);
      if (phase === "pour") {
        // MIZRAK_ROD_501: הדם יוצא מן השפה הקדמית (הרחוקה מן היד) ונופל על היסוד שתחתיה; השלולית שם
        // YESOD_POUR_502 (יוני, 10.12.2026: ״השפיכה לא ליסוד ממש אלא קצת ימינה״): the stream lands on the south yesod's own amah (x0+1 .. x0+2,
        // ״ואוכל בדרום אמה אחת״) - until now wherever the lip was over in x (east of it)
        const lip = mzLip(d.mz, -Math.PI / 2, _q), pz = clamp(lip.z, A.z1 + A.D - 0.92, A.z1 + A.D - 0.08), land = _s.set(clamp(lip.x, A.x0 + 1.12, A.x0 + 1.88), yb[1] + 0.02, pz);
        if (!CH.pool) CH.pool = new Vector3();
        if (t < T.pour0 + 0.85 || !CH.poolSet) { CH.pool.copy(land); CH.poolSet = true; }   // (BLOOD_KIT_501: a segment that starts after the pour finds its place too)
        if (t > T.pour0 + 0.6 && t < T.pour1 + 0.3 && !CH.birdOnly) d.drip.stream(lip, land, t, { n: 18, r: 0.02 });   // BLOOD_KIT_501
        if (d.mz.userData.blood) d.mz.userData.blood.visible = t < T.pour1;
      } else if (d.mz.userData.blood) d.mz.userData.blood.visible = true;
      if (t > T.pour0 + 0.8) { const pp = CH.poolSet ? CH.pool : _s.set(yb[0], yb[1] + 0.02, yb[2]); d.pool.visible = true; d.pool.position.set(pp.x, yb[1] + 0.012, pp.z); const g = win(t, T.pour0 + 0.8, T.pour1); d.pool.scale.set(0.3 + 0.7 * g, 1, 0.3 + 0.7 * g); }
      // ---- the second priest, the bird, at the south-west corner below - on the floor west of the yesod, his face east to the wall
      const wx = A.x0 + 1.0, bz = birdZ(A), kx = A.x0 - 0.65;   // the wall's face (over the west yesod) and the place by the corner
      stand(K2, kx, fl(kx, bz + A.D, F + 14, 30), bz + A.D, Math.PI / 2, t >= T.haza0 ? 0.18 : 0);
      rest(K2);
      if (t >= T.bird0 - 3) {
        // the bird in his left hand (its legs and wings between his fingers), its neck stretched forward; his right hand at its nape
        const hold = t < T.haza0 ? 0 : t < T.mitz0 ? win(t, T.haza0, T.haza0 + 0.6) : 1, press = win(t, T.mitz0, T.mitz0 + 0.8);
        const bx = lerp(lerp(kx + 0.6, wx - 0.4, hold), wx - 0.2, press), by = F + lerp(lerp(2.45, 2.75, hold), 2.35, press), bzz = bz + A.D;
        reach(K2, LH, _q.set(bx - 0.08 * BIRD_S, by - 0.13 * BIRD_S, bzz + 0.1 * BIRD_S), "grip");   // HANDS_OUT_503: מתחת לגופו
        const b = d.bird; b.g.visible = true; b.g.position.set(bx, by, bzz); b.g.rotation.set(0, Math.PI / 2, 0);
        // BIRD_SEEN_501: במליקה היד הימנית מעל העורף, והאצבע יורדת אליו מלמעלה (״ויורד בצפרנו״) - פרק היד מעליו ומעט אליו
        if (D.nail) D.nail.visible = t >= T.melika0 - 0.3 && t < T.melika1 + 0.2;   // NAIL_501
        // NAIL_501: the finger down to the nape - the hand turned so (the fingers down and a little forward, the palm toward him, the nail
        // toward the bird's head), the wrist above the nape by the hand's length, so that the fingertip is on it. (Until now the hand was
        // not turned: the finger went on along the forearm, up into the air)
        if (t >= T.melika0 - 0.3 && t < T.melika1 + 0.2) {
          b.g.updateMatrixWorld(true); const nape = b.cut.localToWorld(_s.set(0, 0.04, 0));   // HANDS_OUT_503   // (the cut's place on the nape - the fingertip on it)
          const yw = K2.st.yaw, cy = Math.cos(yw), sy = Math.sin(yw), Fl = _r.set(0, -0.96, 0.28).normalize();
          const Fw = _c.set(Fl.x * cy + Fl.z * sy, Fl.y, -Fl.x * sy + Fl.z * cy), L = (D.HL || 0.3) * 1.04;
          reach(K2, RH, _q.copy(nape).addScaledVector(Fw, -L), "point", handQl(RH, Fl, new Vector3(0, 0.25, -1)));
        }
        // "ויורד בצפרנו עד שיחתך הסימנין... ואינו מבדיל" - the head bent back from the nape, still on
        const mel = win(t, T.melika0, T.melika1); b.neck.rotation.x = 0.9 * mel; b.cut.visible = mel > 0.3;
        // "ומזה מדמה על קיר המזבח למטה מאמצעו" - spots on the wall under the red line
        if (t >= T.haza0 + 0.8) { d.spots.visible = true; d.spots.position.set(wx - 0.004, F + 2.8, bzz); d.spots.rotation.set(0, -Math.PI / 2, 0); const g = win(t, T.haza0 + 0.8, T.haza1); d.spots.scale.setScalar(0.4 + 0.6 * g); }
        // "ושירי הדם מתמצים על היסוד" - the neck pressed to the wall, the blood running down to the yesod
        if (t >= T.mitz0 + 0.6) { const g = win(t, T.mitz0 + 0.6, T.mitz1); d.streak.visible = true; d.streak.position.set(wx - 0.005, F + 2.4, bzz); d.streak.rotation.set(0, -Math.PI / 2, 0); d.streak.scale.set(1, Math.max(0.02, (2.4 - 1.0) * g), 1);
          if (g > 0.85) { d.bpool.visible = true; d.bpool.position.set(wx - 0.45, F + 1.012, bzz); } }
      } else K2.G.visible = t >= T.down0;   // (he waits by the corner from when the first goes down)
      // the tags over their heads
      const top1 = 3.25;
      d.drip.end();
      d.tag1.visible = K1.G.visible; d.tag1.position.set(K1.st.x, K1.st.y + top1, K1.st.z);
      if (CH.birdOnly) {   // OF_CHATAT_502: inside the bird's demonstration (below) - the second priest and his bird alone
        K1.G.visible = false; d.tag1.visible = false; if (d.mz) d.mz.visible = false; d.pool.visible = false;
        for (const k of ORDER) for (const m of d.marks[k]) m.visible = false;
      }
      d.tag2.visible = K2.G.visible && t < T.bird0 + 0.9; d.tag2.position.set(K2.st.x, K2.st.y + top1, K2.st.z);   // (BIRD_SEEN_501: לא במבט הקרוב, שבו השלט מסתיר)
    };
    // ===== THE CAPTIONS and THE EYE
    // PSUKIM_700 (יוני, 19.12.2026: ״להדגמות הקרבנות תוסיף את הפסוקים מבלי להוסיף זמן (בכתובית מאוחדת) פס׳ לפני משנה״): הפסוק לפני
    // המשנה, באותה כתובית, בלי להוסיף זמן. כל שורה בטבלה - פסוק אחד, אות באות מן הספרייה; למחוק שורה - והכתובית חוזרת להיות בלי פסוק
    const PSUKIM_700 = {
        "chatat-0": ["ולקח הכהן מדם החטאת באצבעו ונתן על־קרנת מזבח העלה", "ויקרא ד, כה"],   // שורה 23 בטבלה (דם החטאת)
        "chatat-down": ["ואת־דמו ישפך אל־יסוד מזבח העלה", "ויקרא ד, כה"],   // שורה 24 בטבלה (דם החטאת)
        "chatat-melika": ["ומלק את־ראשו ממול ערפו ולא יבדיל", "ויקרא ה, ח"],   // שורה 25 בטבלה (חטאת העוף)
        "chatat-haza": ["והזה מדם החטאת על־קיר המזבח", "ויקרא ה, ט"],   // שורה 26 בטבלה (חטאת העוף)
        "chatat-mitz": ["והנשאר בדם ימצה אל־יסוד המזבח חטאת הוא", "ויקרא ה, ט"],   // שורה 27 בטבלה (חטאת העוף)
        "olatof-mel": ["והקריבו הכהן אל־המזבח ומלק את־ראשו והקטיר המזבחה", "ויקרא א, טו"],   // שורה 28 בטבלה (עולת העוף)
        "olatof-kn": ["ונמצה דמו על קיר המזבח", "ויקרא א, טו"],   // שורה 29 בטבלה (עולת העוף)
        "olatof-cr": ["והסיר את־מראתו בנצתה והשליך אתה אצל המזבח קדמה אל־מקום הדשן", "ויקרא א, טז"],   // שורה 30 בטבלה (עולת העוף)
        "olatof-sh": ["ושסע אתו בכנפיו לא יבדיל", "ויקרא א, יז"],   // שורה 31 בטבלה (עולת העוף)
    };
    const PV7 = (key, s) => { const v = PSUKIM_700[key]; return v && v[0] ? "״" + v[0] + "״ (" + v[1] + "). " + s : s; };
    const caps = () => { const T = times(); return [
      [0, PV7("chatat-0", "״חטאות הצבור והיחיד... ודמן טעון ארבע מתנות על ארבע קרנות. כיצד. עלה בכבש ופנה לסובב, ובא לו לקרן דרומית מזרחית, מזרחית צפונית, צפונית מערבית, מערבית דרומית״ (זבחים ה, ג)")],
      [6.5, "הרמב״ם (מעשה הקרבנות ה, י): ״עולה בכבש ופונה לימינו ומהלך על הסובב ונותן בקרן דרומית מזרחית תחלה״ — מן השליש התחתון של הכבש הגדול אל הכבש הקטן שבמזרחו, ובו עד הסובב"],
      [T.horn[0], "״וטובל אצבעו הימנית הסמוכה לגודל בדם. וסומך באצבעו הגדולה מכאן ובגודל מכאן ומחטא ויורד כנגד חדה של קרן עד שיכלה כל הדם שבאצבעו״ (רמב״ם, מעשה הקרבנות ה, ז) — ״מחצי מזבח ולמעלה״"],
      [T.horn[0] + T.gift - 0.4, "״וכשגומר הנתינה על הקרן מקנח אצבעו בשפת המזרק. ואחר כך טובל פעם שניה״ (ה, ח) — ומהלך על הסובב לקרן הבאה"],
      [T.horn[1], "הקרן השנייה — מזרחית צפונית"], [T.horn[2], "הקרן השלישית — צפונית מערבית"], [T.horn[3], "הקרן הרביעית — מערבית דרומית"],
      [T.down0, PV7("chatat-down", "״ועל יסוד אותה הקרן שהשלים בה המתנות הוא שופך שירי הדם... זה יסוד דרומי״ (ה, י); ״שירי הדם היה שופך על יסוד דרומי״ (זבחים ה, ג)" + (SH.ramps && SH.ramps.tosafot ?  " — יורד בכבש שבמערב: ״לירידה, שבו יורדין מן המזבח להוליך בו שירים ליסוד דרומי״ (לחם שמים, בית הבחירה ב, יד)" : " — לרש״י (זבחים סד.) ״יש לו כבש קטן במזרח לפנות הימנו לסובב״, ובמערב אין; ולכן כשהגיע לקרן מערבית דרומית ״היה צריך לחזור על עקיבו״ (תוספות שם, על דברי רש״י) — חוזר סביב הסובב אל הכבש הקטן שבמזרח"))],
      [T.bird0, "״חטאת העוף נעשית למטה, וחטאת בהמה למעלה. עולת העוף נעשית למעלה, ועולת הבהמה למטה״ (קינים א, א)"],
      [T.bird0 + 1.8, "״כיצד אוחז חטאת העוף בשעת מליקה. אוחז שתי רגליה בין שתי אצבעותיו ושתי אגפיה בין שתי אצבעותיו. ומותח צוארה אל רחב שתי אצבעותיו ומולק״ (רמב״ם ז, ח)"],
      // MELIKA_501 (יוני: ״יש הבדל בין עולה לחטאת״): לשון המשנה בחטאת העוף, ומולה בעולת העוף
      [T.melika0, PV7("chatat-melika", "״חטאת העוף כיצד היתה נעשית. היה מולק את ראשה ממול ערפה ואינו מבדיל״ (זבחים ו, ד). ובעולת העוף: ״היה מולק את ראשה ממול ערפה ומבדיל״ (ו, ה)")],
      // YACHIN_HANDS_603 (יוני, 15.12.2026: ״מהיכין משמע שזו יד ימין״, ולהוסיף את לשונו לכיתוב): מה עושה כל יד - לשון היכין, אות באות מן הספרייה
      [T.melika0 + 1.6, "״ומושיב העוף על אחורי כף ידו השמאלית... ומותח עור הגרון עם ב' הסימנים בידו הימנית על צד פנימית של אצבע ואמה, ואוחז להעור ההוא בין אצבע לאגודל... ואח\"כ קוצץ בצפרנו השדרה והמפרקת״ (תפארת ישראל, יכין זבחים ו, כב)"],
      [T.haza0, PV7("chatat-haza", "״מולק אותה בקרן דרומית מערבית... ויורד בצפרנו עד שיחתך הסימנין או רב אחד מהן ואינו מבדיל הראש מן הגוף... ומזה מדמה על קיר המזבח למטה מאמצעו״ (ז, ו) — למטה מחוט הסיקרא")],
      [T.mitz0, PV7("chatat-mitz", "״ושירי הדם מתמצים על היסוד״ (ז, ו) — המיצוי על היסוד שלמטה, והסובב למעלה, מעל חוט הסיקרא")]
    ]; };
    const keys = () => {
      const A = AL(), V = (x, y, lz) => H(A, x, y, lz), T = times();
      // at each horn the eye stands out beside him, on his right (the hand that gives), a little above: his arm, the horn and its edge seen
      const WY = ways(A), side = (k) => { const c = WY.corner[k], h = A.horns[k], th = Math.atan2(h[0] - c[0], h[1] - c[1]), rx = -Math.cos(th), rz = Math.sin(th), o = A.out[k];
        return [V(c[0] + rx * 5.2 + o[0] * 1.6, F + 10.6, c[1] + rz * 5.2 + o[1] * 1.6), V(h[0] + o[0] * 0.3, F + 9.0, h[1] + o[1] * 0.3)]; };
      const ramp = [V(77, F + 15, 33), V(59, F + 3, 27)], se = side("se"), ne = side("ne"), nw = side("nw"), sw = side("sw");
      const down = [V(A.x0 + 4, F + 26, A.z1 + 36), V(A.x0 + 16, F + 3, A.z1 + 8)], low = [V(A.x0 - 9.5, F + 5.6, A.z1 + 2.2), V(A.x0 + 1.2, F + 3.6, A.z1 - 3.2)];   // (the bird's blood below the red line, the sovev over it)
      // BIRD_SEEN_501: מקרוב, מצפון־מערב ומעט מלמעלה - העוף ביד שמאל של הכהן, המליקה, ההזאה על הקיר והמיצוי אל היסוד
      const bz9 = birdZ(A), bird = [V(A.x0 - 2.6, F + 3.7, bz9 - 2.9), V(A.x0 + 0.35, F + 2.2, bz9)];
      return [[0, ...ramp], [T.horn[0] - 3, ...ramp], [T.horn[0] - 0.6, ...se], [T.horn[0] + T.gift, ...se],
        [T.horn[1] - 0.8, ...ne], [T.horn[1] + T.gift, ...ne], [T.horn[2] - 0.8, ...nw], [T.horn[2] + T.gift, ...nw], [T.horn[3] - 0.8, ...sw], [T.horn[3] + T.gift, ...sw],
        [T.down0 + 3, ...down], [T.pour0 - 2, ...down], [T.pour0 - 0.2, ...low], [T.bird0 - 0.2, ...low], [T.bird0 + 1.1, ...bird], [T.end, ...bird]];
    };
    // ===== START, STOP
    const W = () => SH.walk;
    const leave = () => {
      if (!CH.saved) return;
      const sv = CH.saved; CH.saved = null;
      G.visible = false;
      if (sv.lg) sv.lg.visible = sv.labels;
      if (SH.demoHour) SH.demoHour.clear();
    };
    const finish = () => { CH.run = false; leave(); };
    const start = () => {
      const Wk = W();
      if (!Wk) return false;
      if (typeof SH.stopDemos === "function") SH.stopDemos("chatatDemo");
      build(); FLC.clear(); CH.poolSet = false;
      let lg = null; try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
      CH.saved = { lg, labels: lg ? lg.visible : true };
      if (lg) lg.visible = false;
      G.visible = true;
      CH.run = true;
      apply(0);
      Wk.run(keys(), caps(), finish);
      return true;
    };
    const stop = () => { if (!CH.run) return; const Wk = W(); if (Wk && Wk.on) Wk.stop(); else finish(); };
    ctx2.animated.push(() => {
      if (!CH.run) return;
      const Wk = W(); const t = Math.max(0, Wk && typeof Wk.now === "function" ? Wk.now() : 0);
      try { apply(t); } catch (e) { if (!CH.warned) { CH.warned = true; console.warn("[chatat]", e && e.message); } }
      if (SH.demoHour) SH.demoHour.set(10, "נתינת דם החטאת");
    });
    const walkEntry = () => (SH.demoStops || []).find((q) => q.id === "walk");
    (SH.demoStops || (SH.demoStops = [])).push({
      id: "chatatDemo", running: () => CH.run, stop,
      pause: () => { const w = walkEntry(); if (w) w.pause(); },
      resume: () => { const w = walkEntry(); if (w) w.resume(); },
      paused: () => { const w = walkEntry(); return !!(w && w.paused()); },
      restart: () => { stop(); start(); }
    });
    SH.chatatDemo = { start, stop, get T() { return times(); }, at: (t) => { build(); FLC.clear(); G.visible = true; apply(t); return keys(); }, D: () => D };

    // ===== OLAT_OF_501 (יוני, 9.12.2026: ״לא הדגמת את עולת העוף״): עולת העוף - כולה למעלה, בקרן דרומית מזרחית =====
    // המקורות, כפי שנקראו בספרייה שלו: משנה זבחים ו, ה (80:40); הרמב״ם מעשה הקרבנות ו, כ–כג (341:108–111); ברטנורא שם (639:242–250);
    // הגמרא זבחים סה. (130:2212, ״וממצה מדמה על קיר המזבח. אם עשאה למטה מרגליו, אפילו אמה – כשרה״) ורש״י שם (2191:3105, 3145);
    // תמיד א, ד (88:5) - בית הדשן: ״מקום שנותנין מראות העוף״, במזרח הכבש (ההדגמה של התמיד: ערמת הדשן ב־64.6, 32.6 - DESHEN_PLACE_503).
    // תשובותיו (22:05): 11 ״צריך להיות באמה מתחת״ - המיצוי על הקיר שמתחת לסובב, מעל החוט (״אם עשאה למטה מרגליו, אפילו אמה״): כורע
    // בשפת הסובב, מתכופף ושולח ידיו מטה, והדם נוזל בקיר אל הבליטה שלמטה (רש״י נד.); 12 ״מתג״ - OF.crop: ״hand״ (הרמב״ם: ״בידו״) או
    // ״knife״ (ברטנורא: ״קודר בו כמין ארבה״) - השורה sh115; 13 ״ב״ - יורד, מניח בבית הדשן וחוזר; 16 ״ב״ - הדרך כולה, ״עולין דרך ימין,
    // ומקיפין ויורדין דרך שמאל״ (זבחים ו, ג), מהר פי שלושה; 14 ״א״ - ערמת המלח שבראש המזבח עברה אל הקרן (40-altar.js SALT_SE_501).
    // בחירות מודל: היכן עומד וכורע, התנועות, הזמנים, המבט, צורת העוף והסכין.
    const OF = { run: false, saved: null, mitz: "below", crop: "hand", warned: false };
    const VF = 3 * V_ROUND;   // (16 ב: the way down and back, three times as fast)
    const GO = new Group();
    GO.name = "olatOfDemo";
    GO.visible = false;
    GO.userData.noPickTree = true;
    ctx2.root.add(GO);
    const FKO = tm_figKit(ctx2, SH.priestKit, GO);
    // REAL_KNEEL_700 (יוני, 20.12.2026, על גיליון 311: ״גוף... שנגמר באוויר... אין ברכיים, שוקיים, כפות רגליים״ - ״בכל הקרבנות״): גם הכהן של
    // עולת העוף, הכורע על הסובב אל מיצוי הדם, כורע ממש - ברכיו על הסובב לפניו, שוקיו מקופלות לאחור, כפות רגליו זקופות מאחוריו, והכתונת על
    // הירכיים ועל השוקיים. עד כאן הדמות ירדה אל תוך הסובב כמות שהיא (OF_KNEE_502). drop - כמה הונמך; ln - נטייתו. צורת הכריעה - בחירת מודל
    const figKneel = (FKx, K, drop, ln) => {
      const on = drop > 0.3, KFx = FKx.KF, KKx2 = FKx.KK;
      if (!K.kn) {
        if (!on) return;
        const g = new Group(), mk = (geo, m) => { const q = new Mesh(geo, m); q.castShadow = true; q.userData.noPick = true; g.add(q); return q; };
        const gD = KKx2.white(new CylinderGeometry(0.14, 0.123, 1, 12, 1, true).translate(0, 0.5, 0)), gK = KKx2.white(new SphereGeometry(0.14, 12, 8)), P = {};
        for (const sd of [1, -1]) P[sd] = { th: mk(gD, KKx2.mRobe), sh: mk(gD, KKx2.mRobe), kn: mk(gK, KKx2.mRobe), ft: mk(KFx.footG[sd], KKx2.mSkin) };
        K.G.add(g);
        K.kn = { g, P, feet: K.G.children.filter((q) => q.isMesh && (q.geometry === KFx.footG[1] || q.geometry === KFx.footG[-1])), up: new Vector3(0, 1, 0), d: new Vector3() };
      }
      K.kn.g.visible = on;
      for (const f of K.kn.feet) f.visible = !on;
      if (!on) return;
      const FS = KFx.FS, hy = FS * Math.cos(ln), hz = FS * Math.sin(ln), TH = 0.45 * FS, v = hy - drop - 0.1, kz = Math.max(Math.sqrt(Math.max(TH * TH - v * v, 0)), 0.12), low = Math.max(0, Math.min(1, (kz - 0.12) / 0.4));
      const seg = (m, a2, b2) => { const d = K.kn.d.set(b2[0] - a2[0], b2[1] - a2[1], b2[2] - a2[2]), n = d.length() || 1e-6; m.position.set(a2[0], a2[1], a2[2]); m.quaternion.setFromUnitVectors(K.kn.up, d.multiplyScalar(1 / n)); m.scale.set(1, n, 1); };
      for (const sd of [1, -1]) {
        const Q = K.kn.P[sd], Hp = [sd * 0.14, Math.max(hy, drop + 0.16), hz], Kp = [sd * (0.14 + 0.06 * low), drop + 0.1, hz + kz], Ap = [sd * (0.15 + 0.15 * low), drop + 0.27, Math.min(hz + kz - 0.4 * FS, hz - 0.06)];
        seg(Q.th, Hp, Kp); Q.kn.position.set(Kp[0], Kp[1], Kp[2]); seg(Q.sh, Kp, [Ap[0], Ap[1] + 0.02, Ap[2] + 0.1]);
        Q.ft.rotation.set(Math.PI / 2, 0, 0); Q.ft.position.set(Ap[0], Ap[1] - 0.01 * FS, Ap[2] - 0.15 * FS);
      }
    };
    const BKo = tm_bloodKit(GO);
    const mkO = (geo, m, par) => { const o = new Mesh(geo, m); o.castShadow = true; o.userData.noPick = true; (par || GO).add(o); return o; };
    let DO = null;
    const buildO = () => {
      if (DO) return DO;
      DO = {};
      DO.k = FKO.kohen(13, "olatOfPriest");
      // הציפורן (כמו NAIL_501 של המולק בחטאת)
      try {
        const hd = DO.k.arms[RH].hd, KK = SH.priestKit, gP = KK && typeof KK.handWr === "function" ? KK.handWr(RH, "point") : null;
        if (hd && gP) {
          const pa = gP.attributes.position, v = new Vector3(), Tp = new Vector3(0, 1e9, 0);
          let y0 = -1e9;
          for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i); if (v.y < Tp.y) Tp.copy(v); if (v.y > y0) y0 = v.y; }
          const Hl = y0 - Tp.y, r = 0.074 * Hl, C = new Vector3(); let n = 0;
          for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i); if (v.distanceTo(Tp) < 2.6 * r) { C.add(v); n++; } }
          C.multiplyScalar(1 / Math.max(1, n));
          const dir = Tp.clone().sub(C).normalize(), back = new Vector3(RH * Math.sin(0.95), 0, Math.cos(0.95));
          back.addScaledVector(dir, -back.dot(dir)).normalize();
          const nail = new Mesh(new SphereGeometry(1, 14, 8).scale(r * 0.95, r * 0.28, r * 1.9), new MeshStandardMaterial({ color: 0xead7c6, roughness: 0.35 }));
          nail.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(new Vector3().crossVectors(back, dir), back, dir));
          nail.position.copy(Tp).addScaledVector(dir, -0.35 * r).addScaledVector(back, 0.78 * r);
          nail.castShadow = false; nail.userData.noPick = true; nail.visible = false;
          hd.add(nail); DO.nail = nail; DO.HL = Tp.length();
        }
      } catch (_) { DO.nail = null; }
      // העוף: הגוף (בכף שמאל) והראש - שני חלקים, כי ״ומבדיל״; הכנפיים על צירים (השסע פותח אותן); המוראה, העור והנוצה שכנגדה ובני
      // המעיים - חלק אחד שיוצא מן הגוף; וכתם דם בבית המליקה של כל חלק
      const grey = std(0x8f8f96, { roughness: 0.85 }), dark = std(0x5e5e66, { roughness: 0.85 }), pink = std(0xc58a86, { roughness: 0.7 }), gut = std(0xb0656a, { roughness: 0.55 });
      const body = new Group(), head = new Group();
      mkO(new SphereGeometry(1, 14, 10).scale(0.085, 0.08, 0.15), grey, body);
      const wings = [-1, 1].map((sd) => { const w = new Group(); w.position.set(sd * 0.06, 0.04, 0.04); body.add(w); const m = mkO(new SphereGeometry(1, 10, 8).scale(0.03, 0.06, 0.14), dark, w); m.position.set(sd * 0.015, -0.025, -0.06); return w; });
      const tl = mkO(new BoxGeometry(0.09, 0.015, 0.14), dark, body); tl.position.set(0, 0.01, -0.19);
      for (const sd of [-1, 1]) { const lg = mkO(new CylinderGeometry(0.006, 0.006, 0.08, 5), pink, body); lg.position.set(sd * 0.03, -0.09, -0.02); }
      mkO(new CylinderGeometry(0.03, 0.035, 0.05, 8).rotateX(0.5).translate(0, 0.045, 0.13), grey, body);   // the stump of the neck
      const cutB = mkO(new CircleGeometry(0.03, 12), BKo.mat, body); cutB.position.set(0, 0.066, 0.145); cutB.rotation.set(-1.07, 0, 0); cutB.visible = false;
      const cleft = mkO(new PlaneGeometry(0.02, 0.2), BKo.mat, body); cleft.position.set(0, 0.081, -0.01); cleft.rotation.x = -Math.PI / 2; cleft.visible = false;
      const crop = new Group(); crop.position.set(0, -0.035, 0.1); body.add(crop);
      mkO(new SphereGeometry(0.03, 10, 8), pink, crop);
      const skin = mkO(new SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, 1.1).scale(0.045, 0.02, 0.045), grey, crop); skin.rotation.x = Math.PI; skin.position.y = -0.018;
      const guts = mkO(new TorusGeometry(0.022, 0.007, 6, 14, 4.4), gut, crop); guts.position.set(0, -0.02, -0.035); guts.rotation.set(1.2, 0, 0.4);
      mkO(new CylinderGeometry(0.03, 0.035, 0.04, 8).rotateX(0.5).translate(0, 0.01, 0.0), grey, head);
      const hs = mkO(new SphereGeometry(0.042, 10, 8), grey, head); hs.position.set(0, 0.045, 0.035);
      const bk = mkO(new ConeGeometry(0.012, 0.035, 6).rotateX(Math.PI / 2), dark, head); bk.position.set(0, 0.04, 0.08);
      const cutH = mkO(new CircleGeometry(0.03, 12), BKo.mat, head); cutH.position.set(0, -0.012, -0.012); cutH.rotation.set(Math.PI - 1.07, 0, 0); cutH.visible = false;
      const salt = new MeshStandardMaterial({ color: 0xf6f4ee, roughness: 0.8 });
      const sH = mkO(new SphereGeometry(0.05, 8, 6), salt, head); sH.position.set(0, 0.0, 0.01); sH.scale.set(1, 0.5, 1); sH.visible = false;
      const sB = mkO(new SphereGeometry(1, 10, 6).scale(0.09, 0.03, 0.15), salt, body); sB.position.set(0, 0.07, 0); sB.visible = false;
      for (const o of [body, head]) { o.scale.setScalar(BIRD_S); o.visible = false; GO.add(o); }
      DO.b = { body, head, wings, cutB, cutH, cleft, crop, sH, sB };
      // הדם על הקיר: נזילה ממקום המיצוי (כמו המיצוי בחטאת); ובמיצוי שמתחת לסובב - עד הבליטה שלמטה ושם שלולית קטנה
      DO.run1 = mkO(new PlaneGeometry(0.22, 1).translate(0, -0.5, 0), BKo.dmat("run", 21)); DO.run2 = mkO(new PlaneGeometry(0.22, 1).translate(0, -0.5, 0), BKo.dmat("run", 22));
      for (const m of [DO.run1, DO.run2]) { m.castShadow = false; m.visible = false; m.renderOrder = 4; }
      DO.pool = BKo.decal("pool", 0.45, 0.45, 23, true);
      DO.drip = BKo.drops(30);
      // (14 א: the salt - the altar's own heap on its top, by the south-east horn: 40-altar.js SALT_SE_501)
      DO.saltHeap = new Group(); GO.add(DO.saltHeap);
      // הסכין (12 ב, ברטנורא): להב ונצב; צורתה וגודלה - בחירת מודל
      { const kn = new Group(), steel = new MeshStandardMaterial({ color: 0xc9ccd2, metalness: 0.85, roughness: 0.3 }), wood = std(0x6b4a2b, { roughness: 0.8 });
        const bl = mkO(new BoxGeometry(0.035, 0.006, 0.22).translate(0, 0, 0.13), steel, kn); bl.castShadow = false;
        mkO(new CylinderGeometry(0.018, 0.018, 0.12, 8).rotateX(Math.PI / 2).translate(0, 0, -0.03), wood, kn);
        kn.visible = false; GO.add(kn); DO.knife = kn; }
      // בית הדשן: ערמה קטנה של דשן במקום (כמו בהדגמת התמיד - ״צבר את הגחלים... מקום שנותנין מראות העוף״); גודלה - בחירת מודל
      DO.ash = mkO(new SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(0.55, 0.3, 0.55), std(0x77716a, { roughness: 1 }));
      DO.ash.visible = false;
      // השלטים (כמו בחטאת)
      const tagO = (text) => {
        const cv = document.createElement("canvas"), c = cv.getContext("2d"), fs = 46, font = "600 " + fs + "px 'Segoe UI', Arial, sans-serif";
        c.font = font; const w = Math.ceil(c.measureText(text).width) + 36, h = fs + 26; cv.width = w; cv.height = h; c.font = font;
        c.fillStyle = "rgba(42,32,22,0.84)"; const r = 14;
        c.beginPath(); c.moveTo(r, 0); c.lineTo(w - r, 0); c.quadraticCurveTo(w, 0, w, r); c.lineTo(w, h - r); c.quadraticCurveTo(w, h, w - r, h); c.lineTo(r, h); c.quadraticCurveTo(0, h, 0, h - r); c.lineTo(0, r); c.quadraticCurveTo(0, 0, r, 0); c.fill();
        c.fillStyle = "#ffe7a8"; c.textAlign = "center"; c.textBaseline = "middle"; c.direction = "rtl"; c.fillText(text, w / 2, h / 2 + 2);
        const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace;
        const sp = new Sprite(new SpriteMaterial({ map: tx, depthTest: false, transparent: true })); sp.renderOrder = 45; sp.center.set(0.5, 0); sp.scale.set(0.46 * w / h, 0.46, 1); sp.visible = false; GO.add(sp); return sp;
      };
      // OF_CHATAT_502: the comparison's two signs, over the two corners (large: seen from afar)
      DO.tagUp = tagO("עולת העוף — למעלה, בקרן דרומית מזרחית"); DO.tagDn = tagO("חטאת העוף — למטה, בקרן מערבית דרומית");
      for (const t of [DO.tagUp, DO.tagDn]) t.scale.multiplyScalar(3.2);
      DO.tagK = tagO("כהן — עולת העוף"); DO.tagA = tagO("בית הדשן"); DO.tagC = tagO("המראה והנוצה"); DO.tagH = tagO("הראש — על גבי האשים"); DO.tagB = tagO("הגוף — על גבי האשים");
      return DO;
    };
    // ---- the places (the altar's frame, as ways(); H() to the house's)
    const OPL = (A) => {
      const c = ways(A).corner.se, hc = A.horns.se, sz = A.z1 - 4.9;   // (the heap: 40-altar.js SALT_SE_501 - x 69.1, z 7.6 by the Mishnah's altar)
      return { c, hc, salt: [69.1, sz], step: [69.95, sz],   // he stands on the east sovev, his face to the heap over him
        // 11: he kneels at the sovev's edge, his face east, bent over it; his hands down on the wall under the sovev, 0.5 north of the corner
        // OF_KNEE_502 (יוני, 10.12.2026: ״כשהוא ממצא דמה, תראה שהוא בתוך המזבח״): the figure has no knees - it tilts whole from its feet,
        // and its lower part is hidden in the sovev. Until now (root 68.3, drop 0.75, lean 1.1) its body came out of the walk at x 69.8 nearly
        // lying, his shoulders 0.35 over the walk and still over it (70.46) - as one sunk in the altar. Now it comes out of the walk at x 70.0
        // (the walk: 69.5 - the upper altar's face - to 70.66), more upright (52 degrees), his shoulders over the edge (70.8) and 0.62 over
        // the walk: as one kneeling at the edge and bending over it, his hands down on the wall under the sovev
        knee: { z: c[1] - 0.1, root: 68.88, drop: 0.885, lean: 0.9, wall: 70.5 },
        deshen: [64.05 + A.RX, 32.6 + A.RZ],   /* DESHEN_PLACE_503: x + 0.55 = מרכז הערמה (64.6) */   // ״מקום שנותנין מראות העוף״ (the Tamid's heap)
        stand: [65.4 + A.RX, 34.1 + A.RZ],   // where he stands to put them there
        pyre: [61.9 + A.RX, 1.0 + A.RZ] };   // the great pyre (40-altar.js GP; 57-menachot.js PYRE)
    };
    // 13 ב / 16 ב: the way down - round the sovev from the south-east horn (״ומקיפין״) and down by the chatat's way (״ויורדין דרך שמאל״),
    // on the floor round the ramp's foot to Beit HaDeshen; the way back - up the ramp's east half (״עולין דרך ימין״) and the small ramp
    const oways = (A) => {
      const WY = ways(A), P = OPL(A), d = WY.down;
      const cut = A.tos ? d.length : d.length - 1;   // (Rashi's: not the last step to the yesod - he goes on round the ramp's foot)
      const down = [WY.corner.se, WY.corner.ne, WY.corner.nw, ...d.slice(0, cut), [44.3 + A.RX, 46.2 + A.RZ], [64.9 + A.RX, 46.1 + A.RZ], P.stand];
      const up = [P.stand, [61.6 + A.RX, 45.2 + A.RZ], [60.6 + A.RX, A.ZT - 1.0], ...WY.up.slice(2)];
      return { down, up };
    };
    // ---- the times
    const OT0 = { up0: 1.0 };
    const otimes = () => {
      const A = AL(), PU = hw(A, ways(A).up), at = OT0.up0 + PU.len / V_UP, OW = oways(A);
      const T = { up0: OT0.up0, at };
      T.mel0 = at + 1.6; T.mel1 = T.mel0 + 3.2; T.sep = T.mel1 + 0.7;
      T.kn0 = T.sep + 0.3; T.kn1 = T.kn0 + 1.4;   // he kneels at the edge
      T.mitz0 = T.kn1; T.mitz1 = T.mitz0 + 3.6;   // the blood of the body and of the head, on the wall under the sovev
      T.hk0 = T.mitz1 + 0.3; T.hk1 = T.hk0 + 2.2;   // the head's cut pressed to the wall
      T.kn2 = T.hk1 + 0.2; T.kn3 = T.kn2 + 1.4;   // he stands up
      T.hs0 = T.kn3 + 0.3; T.hs1 = T.hs0 + 2.8;   // to the salt and back
      T.ht0 = T.hs1 + 0.4; T.ht1 = T.ht0 + 1.5;   // the head thrown on the fires
      T.cr0 = T.ht1 + 1.2; T.cr1 = T.cr0 + 3.6;   // the crop, the skin, the feathers and the entrails out
      T.d0 = T.cr1 + 0.5; T.d1 = T.d0 + hw(A, OW.down).len / VF;   // down to Beit HaDeshen
      T.p0 = T.d1 + 0.2; T.p1 = T.p0 + 2.2;   // put there
      T.u0 = T.p1 + 0.2; T.u1 = T.u0 + hw(A, OW.up).len / VF;   // and back up to the corner
      T.sh0 = T.u1 + 1.0; T.sh1 = T.sh0 + 3.0;   // split by its wings
      T.bs0 = T.sh1 + 0.5; T.bs1 = T.bs0 + 2.8;   // salted
      T.bt0 = T.bs1 + 0.4; T.bt1 = T.bt0 + 1.7;   // thrown on the fires
      T.end = T.bt1 + 4.0;
      return T;
    };
    // a throw: from P0 to P1 in u (0..1), its top h over the higher end
    const arc = (P0, P1, u, h, out) => { const y = lerp(P0.y, P1.y, u) + 4 * h * u * (1 - u); return out.set(lerp(P0.x, P1.x, u), y, lerp(P0.z, P1.z, u)); };
    const _o1 = new Vector3(), _o2 = new Vector3(), _o3 = new Vector3(), _o4 = new Vector3(), _o5 = new Vector3(), _qa = new Quaternion(), _qb = new Quaternion(), _e1 = new Euler();
    // the bird's body held in his left hand: where it is (P), its yaw and pitch; the hand under it, behind its wings
    const holdBody = (K, P, yaw, pitch) => {
      const b = DO.b; b.body.visible = true; b.body.position.copy(P); b.body.rotation.set(pitch || 0, yaw, 0, "YXZ");
      b.body.updateMatrixWorld(true);
      reach(K, LH, b.body.localToWorld(_o4.set(-0.03, -0.13, -0.07)), "grip");   // HANDS_OUT_503 (הערות יוני 12.2026, ב2 54; הסריקה 35, 40: כף היד בתוך גוף העוף): מתחתיו, לא בתוכו
    };
    // the head on the neck (before it is cut off): from the body's frame, bent back by `bend`
    const headOnBody = (bend) => {
      const b = DO.b; b.body.updateMatrixWorld(true);
      b.head.position.copy(b.body.localToWorld(_o3.set(0, 0.06, 0.15)));
      b.body.getWorldQuaternion(_qa); _qb.setFromEuler(_e1.set(-0.5 + 0.9 * bend, 0, 0)); b.head.quaternion.copy(_qa).multiply(_qb);
      b.head.visible = true;
    };
    const applyO = (t) => {
      const d = buildO(), A = AL(), WY = ways(A), K = d.k, T = otimes(), P = OPL(A), OW = oways(A), b = d.b, KN = P.knee;
      const Hp = (x, y, lz, out) => (out || new Vector3()).set(x, y, lz + A.D);
      const yS = fl(P.c[0], P.c[1] + A.D, F + 14, 30);   // the sovev's walk under him
      d.drip.begin();
      for (const o of [d.run1, d.run2]) o.visible = false;
      d.pool.visible = false; b.cutB.visible = b.cutH.visible = b.cleft.visible = b.sH.visible = b.sB.visible = false; d.knife.visible = false;
      for (const w of b.wings) w.rotation.set(0, 0, 0);
      if (b.crop.parent !== b.body) b.body.add(b.crop);
      b.crop.position.set(0, -0.035, 0.1); b.crop.rotation.set(0, 0, 0); b.crop.scale.setScalar(1); b.crop.visible = true;
      // ---- where he is: up the ramp; at the corner (his face to the horn); kneeling at the edge; at the salt; down and back
      // at the corner his face is outward, to the south-east (his back to the horn): the bird before him over the sovev's edge, seen from the court
      const yawC = Math.PI / 4, yawW = -Math.PI / 2, yawE = Math.PI / 2;
      const kn = win(t, T.kn0, T.kn1) * (1 - win(t, T.kn2, T.kn3));   // 0 standing .. 1 kneeling
      const atStep = win(t, T.hs0, T.hs0 + 0.8) * (1 - win(t, T.hs1 - 0.8, T.hs1)) + win(t, T.bs0, T.bs0 + 0.8) * (1 - win(t, T.bs1 - 0.8, T.bs1));
      let trip = 0;   // 1 while he is away (down, at Beit HaDeshen, back)
      let knD7 = 0, knL7 = 0;   // REAL_KNEEL_700
      if (t < T.at) walkOn(K, hw(A, WY.up), t, T.up0, V_UP);
      else if (t >= T.d0 && t < T.p0) { trip = 1; walkOn(K, hw(A, OW.down), t, T.d0, VF); }
      else if (t >= T.p0 && t < T.u0) { trip = 1; const st = P.stand, dz = yawTo(st[0], st[1], P.deshen[0] + 0.55, P.deshen[1]); stand(K, st[0], fl(st[0], st[1] + A.D, F + 3, 10), st[1] + A.D, dz, 0.42 * win(t, T.p0 + 0.2, T.p0 + 0.8) * (1 - win(t, T.p1 - 0.6, T.p1))); }
      else if (t >= T.u0 && t < T.u1) { trip = 1; walkOn(K, hw(A, OW.up), t, T.u0, VF); }
      else if (kn > 0) {
        // the kneeling: his root sinks (KN.drop) and he bends forward from it (KN.lean), his face east; the robe below the walk is hidden in the sovev
        const sx = lerp(P.c[0], KN.root, kn), sz = lerp(P.c[1], KN.z, kn), yw = lerp(yawC, yawE, sm(kn * 1.6));
        stand(K, sx, yS - KN.drop * kn, sz + A.D, yw, KN.lean * kn);
        knD7 = KN.drop * kn; knL7 = KN.lean * kn;
      } else {
        const sx = lerp(P.c[0], P.step[0], atStep), sz = lerp(P.c[1], P.step[1], atStep), yw = atStep > 0.01 ? lerp(yawC, yawW, atStep) : yawC;
        stand(K, sx, fl(sx, sz + A.D, F + 14, 30), sz + A.D, yw, Math.max(0.1 * win(t, T.mel0 - 0.6, T.mel0), 0.12 * atStep));
      }
      figKneel(FKO, K, knD7, knL7);   // REAL_KNEEL_700
      rest(K);
      const S = K.st, fw = (f, up, side, out) => FKO.toW(K, (out || _o1).set(side || 0, up, f), out || _o1);   // a point in his own frame (x: his left)
      // ---- the parts of the bird
      const sepd = t >= T.sep, bend = win(t, T.mel0 + 0.6, T.mel1);
      // the wall under the sovev, on its east face, north of the corner (its face x = 70.5; the sovev's slab over it to 70.66)
      const wallY = F + 5.47, wz = KN.z + A.D;
      // OF_HOLD_502 (יוני, 10.12.2026: ״העוף, היד והיונה נתקעת בתוך הבן אדם״): the bird before him, clear of his robe - 0.6 before his middle (0.42 until now)
      let bodyP = fw(0.6, KF.sy - 0.48, 0.1, new Vector3()), yawB = S.yaw + 0.25, pitchB = 0;
      if (t >= T.mel0 - 0.6 && t < T.kn0) { const u = win(t, T.mel0 - 0.6, T.mel0); bodyP.lerp(fw(0.64, KF.sy - 0.16, -0.02, _o3), u); yawB = S.yaw + 0.25 * (1 - u) - 0.1 * u; }
      // 11: the body's neck (its cut) pressed to the wall under his feet - the body upright, its neck down and in to the wall, his hand outside the slab
      const press = (z0) => _o5.set(KN.wall + 0.24, wallY + 0.17, z0);
      const mz = win(t, T.mitz0 - 0.6, T.mitz0 + 0.5) * (1 - win(t, T.hk1 - 0.4, T.kn2 + 0.4));
      if (kn > 0.01 && t < T.kn3) { bodyP.lerp(press(wz - 0.3), mz); yawB = lerp(yawB, -Math.PI / 2, mz); pitchB = -1.25 * mz; }
      const bsalt = win(t, T.bs0 + 0.6, T.bs0 + 1.3) * (1 - win(t, T.bs1 - 1.3, T.bs1 - 0.6));
      const heapTop = Hp(P.salt[0] + 0.25, F + 9.3, P.salt[1], _o2);
      if (t >= T.bs0 && t < T.bs1) bodyP.lerp(_o3.copy(heapTop).add(_o4.set(0.05, 0.2, 0.22)), bsalt);
      if (t < T.bt0) { holdBody(K, bodyP, yawB, pitchB); b.body.scale.setScalar(BIRD_S); }
      else {
        rest(K, LH);
        const u = clamp((t - T.bt0) / (T.bt1 - T.bt0), 0, 1), P1 = Hp(P.pyre[0], F + 11.4, P.pyre[1], _o3);
        b.body.visible = t < T.bt1 + 1.4; b.body.position.copy(arc(bodyP, P1, u, 2.2, _o4)); b.body.rotation.set(-u * 6, yawB + u * 3, 0);
        b.body.scale.setScalar(BIRD_S * Math.max(0.01, 1 - win(t, T.bt1 + 0.2, T.bt1 + 1.4)));
      }
      // the head: on the neck; in his right hand; thrown on the fires
      let headInHand = false;
      if (!sepd) headOnBody(bend);
      else if (t < T.ht0) headInHand = true;
      else {
        const u = clamp((t - T.ht0) / (T.ht1 - T.ht0), 0, 1), P0 = FKO.handW(K, RH, _o3).clone(), P1 = Hp(P.pyre[0], F + 11.4, P.pyre[1], _o4);
        if (t < T.ht1 + 1.4) { b.head.visible = true; b.head.position.copy(arc(OF.h0 || P0, P1, u, 2.4, _o1)); b.head.rotation.set(u * 7, 0, u * 3); b.head.scale.setScalar(BIRD_S * Math.max(0.01, 1 - win(t, T.ht1 + 0.2, T.ht1 + 1.4))); }
        else b.head.visible = false;
      }
      if (t < T.ht0 + 0.01) b.head.scale.setScalar(BIRD_S);
      // ---- his right hand
      if (t >= T.mel0 - 0.3 && t < T.sep + 0.05) {
        // the melikah: the nail down at the nape (NAIL_501), from above the neck
        b.head.updateMatrixWorld(true); const nape = b.head.localToWorld(_o3.set(0, 0.045, -0.02));   // HANDS_OUT_503: הציפורן על העורף, לא בתוך הצוואר
        const yw = S.yaw, cy = Math.cos(yw), sy = Math.sin(yw), Fl = _r.set(0, -0.96, 0.28).normalize();
        const Fw = _c.set(Fl.x * cy + Fl.z * sy, Fl.y, -Fl.x * sy + Fl.z * cy), L = (d.HL || 0.3) * 1.04;
        reach(K, RH, _q.copy(nape).addScaledVector(Fw, -L), "point", handQl(RH, Fl, new Vector3(0, 0.25, -1)));
        if (d.nail) d.nail.visible = true;
      } else {
        if (d.nail) d.nail.visible = false;
        if (headInHand) {
          // the head in his right hand: beside the body; down at the wall (its cut - the mitzui, and ״והקיף בית מליקתו למזבח״); at the salt; up to throw
          let hp = fw(0.4, KF.sy - 0.5, -0.32, new Vector3());
          const hk = win(t, T.mitz0 - 0.6, T.mitz0 + 0.5) * (1 - win(t, T.hk1 - 0.4, T.kn2 + 0.4));
          if (kn > 0.01 && t < T.kn3) hp.lerp(press(wz + 0.32), hk);
          const hsu = win(t, T.hs0 + 0.6, T.hs0 + 1.3) * (1 - win(t, T.hs1 - 1.3, T.hs1 - 0.6));
          if (t >= T.hs0 && t < T.hs1) hp.lerp(_o3.copy(heapTop).add(_o4.set(0.05, 0.12, -0.18)), hsu);
          const wind = win(t, T.hs1, T.ht0);
          if (wind > 0) hp.lerp(fw(0.1, KF.sy + 0.45, -0.35, _o3), wind);
          b.head.visible = true; b.head.position.copy(hp); b.head.scale.setScalar(BIRD_S);
          // its cut toward the wall while it is pressed (the head upside down, its cut east-west to the wall), else held up
          b.head.rotation.set(Math.PI * 0.85 - 1.1 * hk, kn > 0.01 ? -Math.PI / 2 : S.yaw, 0, "YXZ");
          b.head.updateMatrixWorld(true);
          reach(K, RH, b.head.localToWorld(_o4.set(0, 0.0, -0.03)), "grip");
          if (t >= T.hs1) OF.h0 = (OF.h0 || new Vector3()).copy(hp);
        } else if (t >= T.cr0 - 0.6 && t < T.d0) {
          // the crop with the skin and the feathers over it, and the entrails that come with it. 12: by hand (the Rambam: ״בידו״), or the
          // knife round it first (the Bartenura: ״קודר בו כמין ארבה״) - two turns round the crop, then out by hand
          b.body.updateMatrixWorld(true);
          const at0 = b.body.localToWorld(_o3.set(0, -0.07, 0.165)).clone(),   /* HANDS_OUT_503: על הזפק שבחזהו, מבחוץ (עד כאן בתוך הגוף) */ knf = OF.crop === "knife", cut1 = T.cr0 + (knf ? 1.8 : 0.8), pull = win(t, cut1, T.cr1 - 0.4);
          let hp = at0.clone();
          if (knf && t < cut1) { const a = (t - T.cr0) / 1.8 * Math.PI * 4; b.body.localToWorld(hp.set(0.045 * Math.cos(a), -0.075, 0.1 + 0.045 * Math.sin(a))); }
          else if (t >= cut1) { hp.add(_o4.set(0, -0.12 * pull, 0)); hp.addScaledVector(_o1.copy(fw(1, 0, 0, _o1)).sub(FKO.toW(K, _o4.set(0, 0, 0), new Vector3())).normalize(), -0.25 * pull); if (b.crop.parent !== GO) GO.attach(b.crop); b.crop.position.copy(hp); b.crop.scale.setScalar(BIRD_S); }
          reach(K, RH, hp, "grip");
          if (knf) { FKO.handW(K, RH, _o4); d.knife.visible = true; d.knife.position.copy(_o4); d.knife.lookAt(at0); }
        } else if (trip) {
          // he carries them in his right hand, down, and puts them on the heap (bending), and goes back up with his hands free of them
          if (b.crop.parent !== GO) GO.attach(b.crop);
          const putU = win(t, T.p0 + 0.6, T.p0 + 1.4), gy = fl(P.deshen[0] + 0.55, P.deshen[1] + A.D, F + 3, 10), onHeap = Hp(P.deshen[0] + 0.55, gy + 0.3, P.deshen[1], _o3);
          if (t < T.p0 + 1.4) {
            const hp = fw(0.38, KF.sy - 0.75, -0.3, _o4).lerp(_o1.copy(onHeap).add(_o5.set(0, 0.06, 0)), putU);
            reach(K, RH, hp, "grip"); b.crop.position.copy(hp).add(_o5.set(0, -0.05, 0)); b.crop.scale.setScalar(BIRD_S);
          } else { rest(K, RH); b.crop.position.copy(onHeap); b.crop.rotation.set(0.3, 1.1, 0); b.crop.scale.setScalar(BIRD_S); }
        } else if (t >= T.sh0 - 0.5 && t < T.sh1 + 0.3) {
          // ״ושסע אתו בכנפיו״ - ״בידו בלא סכין״: his right hand at the far wing, the wings drawn apart; the body not parted (״לא יבדיל״)
          b.body.updateMatrixWorld(true);
          reach(K, RH, b.body.localToWorld(_o3.set(-0.1, 0.05, 0.0)), "grip");
        } else rest(K, RH);
      }
      // after it was put there, the crop lies on Beit HaDeshen
      if (t >= T.u0) { const gy = fl(P.deshen[0] + 0.55, P.deshen[1] + A.D, F + 3, 10); if (b.crop.parent !== GO) GO.attach(b.crop); b.crop.position.copy(Hp(P.deshen[0] + 0.55, gy + 0.3, P.deshen[1], _o1)); b.crop.rotation.set(0.3, 1.1, 0); b.crop.scale.setScalar(BIRD_S); }
      // the wings apart, the split on the back
      const spl = win(t, T.sh0, T.sh1 - 0.8);
      if (t >= T.sh0) { b.wings[0].rotation.z = -1.1 * spl; b.wings[1].rotation.z = 1.1 * spl; b.cleft.visible = spl > 0.2; b.cleft.scale.set(1 + 2 * spl, 1, 1); }
      // the blood: the cuts; on the wall under the sovev, down to the ledge (Rashi, Zevachim 54a); a little pool on it
      b.cutB.visible = sepd; b.cutH.visible = sepd;
      if (t >= T.mitz0 + 0.3) {
        const g = win(t, T.mitz0 + 0.3, T.hk1 + 1.5), y0 = wallY + 0.05, y1 = F + 0.62, len = Math.max(0.02, (y0 - y1) * g);
        d.run1.visible = d.run2.visible = true;
        d.run1.position.set(KN.wall + 0.004, y0, wz - 0.3); d.run1.rotation.set(0, Math.PI / 2, 0); d.run1.scale.set(1, len, 1);
        d.run2.position.set(KN.wall + 0.004, y0, wz + 0.3); d.run2.rotation.set(0, Math.PI / 2, 0); d.run2.scale.set(1, Math.max(0.02, len * win(t, T.mitz0 + 0.8, T.hk1 + 2.0) / Math.max(1e-3, g)), 1);
        if (g > 0.95) { d.pool.visible = true; d.pool.position.set(KN.wall + 0.16, y1 + 0.012, wz); d.pool.scale.setScalar(0.6 + 0.4 * win(t, T.hk1 + 1.5, T.hk1 + 3)); }
      }
      if (t >= T.hs0 + 1.2) b.sH.visible = true;
      if (t >= T.bs0 + 1.2) b.sB.visible = t < T.bt1 + 1.4;
      // Beit HaDeshen, and the tags
      { const gy = fl(P.deshen[0], P.deshen[1] + A.D, F + 3, 10); d.ash.visible = true; d.ash.position.copy(Hp(P.deshen[0] + 0.55, gy, P.deshen[1], _o1));
        d.tagA.visible = t >= T.cr0 - 1 && t < T.u0 + 2; d.tagA.position.set(d.ash.position.x, gy + 1.0, d.ash.position.z); }
      d.tagK.visible = t < T.at - 1 || (trip > 0 && !(t >= T.p0 - 0.4 && t < T.u0 + 0.6)); d.tagK.position.set(S.x, S.y + 3.25, S.z);
      d.tagC.visible = t >= T.d0 && t < T.u0 + 2; if (d.tagC.visible) { b.crop.getWorldPosition(_o1); d.tagC.position.set(_o1.x, _o1.y + 0.45, _o1.z); }
      d.tagH.visible = t >= T.ht0 && t < T.ht1 + 1.6; if (d.tagH.visible) { b.head.getWorldPosition(_o1); d.tagH.position.set(_o1.x, _o1.y + 0.35, _o1.z); }
      d.tagB.visible = t >= T.bt0 && t < T.bt1 + 1.6; if (d.tagB.visible) { b.body.getWorldPosition(_o1); d.tagB.position.set(_o1.x, _o1.y + 0.4, _o1.z); }
      d.drip.end();
    };
    // ===== THE CAPTIONS and THE EYE
    const ocaps = () => { const T = otimes(), knf = OF.crop === "knife"; return [
      [0, "״עולת העוף כיצד היתה נעשית. עלה בכבש ופנה לסובב, בא לו לקרן דרומית מזרחית״ (זבחים ו, ה). ברטנורא: ״לפי שעולת העוף נעשית למעלה, דלא כתיב בעולת העוף יסוד, אלא בחטאת העוף בלבד״"],
      [T.at - 1.5, "ברטנורא: ״בא לו לקרן דרומית מזרחית. לפי שהיא קרובה לבית הדשן ששם משליך המראה והנוצה״"],
      [T.mel0, PV7("olatof-mel", "״היה מולק את ראשה ממול ערפה ומבדיל״ (זבחים ו, ה). הרמב״ם (מעשה הקרבנות ו, כג): ״כיצד מולקין. קוצץ ויורד בצפרן ממול ערף״; ״וצריך לחתך שני הסימנים בעולה כשהוא יורד״")],
      [T.sep, "״ומבדיל. ואם לא הבדיל פסולה״ (הרמב״ם ו, כ)"],
      [T.kn0, PV7("olatof-kn", "״וממצה את דמה על קיר המזבח״ (זבחים ו, ה); ״וממצה דם הראש ודם הגוף על קיר המזבח למעלה מן החוט שבאמצע המזבח״ (הרמב״ם ו, כ). בברייתא (זבחים סה.): ״אם עשאה למטה מרגליו, אפילו אמה – כשרה״; רש״י: ״שהחוט למטה מן הסובב אמה״")],
      [T.mitz1 - 1.2, "הדם יורד בקיר אל הבליטה: רש״י (זבחים נד.): ״עשוי כמין בליטה קטנה כנגד אותה הקרן לקבל בה דם עולת העוף שלא יפול לארץ״"],
      [T.hk0, "״נטל את הראש, והקיף בית מליקתו למזבח״. ברטנורא: ״מקרב ודוחק בית המליקה בקיר המזבח כדי שיתמצה הדם״"],
      [T.hs0, "״וספגו במלח, וזרקו על גבי האשים״ (זבחים ו, ה). המלח: ״בראשו של מזבח – ששם מולחין הקומץ והלבונה והקטורת... ועולת העוף״ (מנחות כא:)"],
      [T.cr0, PV7("olatof-cr", knf ? "״בא לו לגוף והסיר את המראה ואת הנוצה ואת בני מעים היוצאים עמה, והשליכן לבית הדשן״. ברטנורא: ״מראה. זפק״; ״נוצה. קודר בו כמין ארבה ונוטל כל העור והנוצה שכנגד הזפק עם הזפק ומשליך״"
        : "״בא לו לגוף והסיר את המראה ואת הנוצה ואת בני מעים היוצאים עמה, והשליכן לבית הדשן״. הרמב״ם (ו, כא): ״והסיר את המראה והעור שעליה בידו עם הנוצה ואת בני מעים היוצאין עמה ומשליכן לבית הדשן״")],
      [T.d0, "״כל העולים למזבח, עולין דרך ימין, ומקיפין ויורדין דרך שמאל״ (זבחים ו, ג) — מקיף את הסובב ויורד אל בית הדשן. ההליכה מוצגת מהר פי שלושה"],
      [T.p0 - 0.6, "בית הדשן — ״מקום שנותנין מראות העוף ודשון מזבח הפנימי והמנורה״ (תמיד א, ד), במזרח הכבש"],
      [T.u0, "וחוזר — ״עולין דרך ימין״: בצד המזרחי של הכבש, אל הקרן. ההליכה מוצגת מהר פי שלושה"],
      [T.sh0, PV7("olatof-sh", "״שסע ולא הבדיל. ואם הבדיל, כשר״ (זבחים ו, ה). הרמב״ם (ו, כב): ״״ושסע אתו בכנפיו״. בידו בלא סכין״. ברטנורא: ״שסע. את העוף בין אגפים ולא היה מבדיל״")],
      [T.bs0, "״וספגו במלח, וזרקו על גבי האשים״ (זבחים ו, ה)"]
    ]; };
    const okeys = () => {
      const A = AL(), V = (x, y, lz) => H(A, x, y, lz), T = otimes(), P = OPL(A), yS = F + 6.0;
      const foot = [V(67, F + 12.5, 45), V(56, F + 2.2, 38.5)], ramp = [V(79, F + 13, 33), V(68, F + 5, 20)];   // (the small ramp, up to the sovev)
      const close = [V(P.c[0] + 2.1, yS + 2.75, P.c[1] + 2.5), V(P.c[0] + 0.3, yS + 1.95, P.c[1] + 0.3)];   // before him, outside the corner, a little above: his face, his hands, the bird
      const saltV = [V(P.step[0] + 1.9, yS + 4.4, P.step[1] - 3.3), V(P.salt[0] + 0.3, yS + 2.7, P.step[1])];   // from the north-east, above: his arm and the heap
      const below = [V(P.knee.wall + 4.6, F + 6.6, P.knee.z + 4.4), V(P.knee.wall, F + 4.9, P.knee.z - 0.3)];   // outside, from the south-east: he bent over the edge, his hands under the sovev, the wall down to the ledge
      const fire = [V(P.pyre[0] + 8, F + 15.5, P.pyre[1] + 9.5), V(P.pyre[0] + 2.5, F + 10.5, P.pyre[1] + 3.5)];
      const high = [V(P.c[0] + 4.2, yS + 6.2, P.c[1] - 0.6), V(P.c[0] - 0.2, yS + 2.0, P.c[1] - 0.9)];   // high, outside the corner (the way between the close eyes)
      const tripV = [V(84, F + 24, 44), V(57, F + 3, 18)];   // the whole altar and the ramp, from the south-east, high
      const desh = [V(P.stand[0] + 5.5, F + 6.5, P.stand[1] + 6.5), V(P.deshen[0] + 0.5, F + 1.0, P.deshen[1] - 0.5)];
      // (מן הכריעה אל המלח, ומן השסיעה אל המלח - דרך מבט גבוה מחוץ לקרן: בדרך הישרה העין עברה דרך הכהן)
      return [[0, ...foot], [3.5, ...foot], [8, ...ramp], [T.at - 3, ...ramp], [T.at - 0.6, ...close], [T.sep + 0.1, ...close], [T.kn0 + 0.7, ...below], [T.kn1, ...below],   // (הכריעה נראית מבחוץ: מלמעלה, בתחילתה, הכהן נראה כשוכב)
        [T.hk1 + 0.6, ...below],
        [T.kn3 + 0.1, ...high], [T.hs0 + 0.6, ...saltV], [T.hs1 - 0.3, ...saltV], [T.ht0 - 0.2, ...close], [T.ht0 + 0.3, ...fire], [T.ht1 + 0.7, ...fire], [T.cr0 - 0.2, ...close], [T.cr1, ...close],
        [T.d0 + 1.2, ...tripV], [T.d1 - 1.0, ...tripV], [T.p0 - 0.2, ...desh], [T.p1, ...desh], [T.u0 + 1.0, ...tripV], [T.u1 - 0.8, ...tripV],
        [T.sh0 - 0.6, ...close], [T.sh1 + 0.1, ...close], [T.bs0 + 0.2, ...high], [T.bs0 + 0.9, ...saltV], [T.bs1 - 0.3, ...saltV], [T.bt0 - 0.2, ...close], [T.bt0 + 0.3, ...fire], [T.end, ...fire]];
    };
    // ===== OF_CHATAT_502 (יוני, 10.12.2026: ״צריך גם הדגמה לחטאת העוף. תכניס את זה, עולת העוף, חטאת העוף, בסלש כזה, באותה הדגמה, שיראו
    // שם את ההבדל... אפילו עם שלטים, וזה ברור מאוד״): after the olat ha'of, in the same demonstration, the chatat ha'of - the bird's part of
    // the chatat's demonstration (its second priest, at the south-west corner below; CH.birdOnly: without the first priest, his mizrak and
    // the horns' blood), on its own clock. Between them the altar's south from afar, and two signs over the two corners; the captions set the
    // two side by side in the Mishnah's words (זבחים ו, ד-ה; קינים א, א - read in his library, 80:39-40, 90:2); at the end the two signs
    // again, and the differences in short. The view from afar and the times - model choices
    const OC = { BR: 4.5, LEAD: 0.2, SUM: 7.0 };
    const ctimesOC = () => { const T = otimes(), C = times(), c0 = C.bird0 - OC.LEAD, cs = T.end + OC.BR, ce = cs + (C.end - c0); return { T, C, c0, cs, ce, end: ce + OC.SUM }; };
    const applyOC = (t) => {
      const X = ctimesOC(), d = buildO();
      if (t <= X.T.end) { G.visible = false; CH.birdOnly = false; applyO(t); d.tagUp.visible = d.tagDn.visible = false; return; }
      applyO(X.T.end);
      const dc = build(); G.visible = true; CH.birdOnly = true;
      apply(X.c0 + clamp(t - X.cs, 0, X.C.end - X.c0));
      const S = d.k.st, K2 = dc.k2.st, sg = t < X.cs + 0.4 || t > X.ce + 0.8;
      d.tagUp.visible = sg; d.tagUp.position.set(S.x, S.y + 3.6, S.z);
      d.tagDn.visible = sg; d.tagDn.position.set(K2.x, K2.y + 3.6, K2.z);
      if (sg) dc.tag2.visible = false;
    };
    const okeysOC = () => {
      const X = ctimesOC(), A = AL(), V = (x, y, lz) => H(A, x, y, lz), sh = X.cs - X.c0;
      const wide = [V(60.5, F + 26, A.z1 + 27), V(60.5, F + 3, A.z1 - 4)];   // the altar's south, high over the big ramp (it stands between the two corners): both corners
      const ck = keys().filter((k) => k[0] >= X.c0 - 1e-6).map((k) => [k[0] + sh, k[1], k[2]]);
      return okeys().concat([[X.T.end + 1.4, ...wide], [X.cs - 0.6, ...wide]], ck, [[X.ce + 1.4, ...wide], [X.end, ...wide]]);
    };
    const ocapsOC = () => {
      const X = ctimesOC(), sh = X.cs - X.c0, C = X.C;
      const cc = caps().filter((c) => c[0] > C.bird0 + 0.01).map((c) => [c[0] + sh, c[1]]);
      return ocaps().concat([[X.T.end + 0.6, "״חטאת העוף נעשית למטה, וחטאת בהמה למעלה. עולת העוף נעשית למעלה, ועולת הבהמה למטה״ (קינים א, א) — ועכשיו חטאת העוף: למטה, בקרן מערבית דרומית"]],
        cc, [[C.mitz1 + sh, "״אין למזבח אלא דמה, וכלה לכהנים״ (זבחים ו, ד). ובעולת העוף: ״וספגו במלח, וזרקו על גבי האשים״ (ו, ה)"],
        [X.ce + 0.6, "ההבדלים, בקיצור — עולת העוף: למעלה, בקרן דרומית מזרחית; מבדיל את הראש; ממצה את דמה על הקיר; הראש והגוף על האשים. חטאת העוף: למטה, בקרן מערבית דרומית; אינו מבדיל; מזה מדמה על הקיר, והשירים מתמצים על היסוד; אין למזבח אלא דמה, וכולה לכהנים"]]);
    };
    const leaveO = () => {
      if (!OF.saved) return;
      const sv = OF.saved; OF.saved = null;
      GO.visible = false; G.visible = false; CH.birdOnly = false;
      if (sv.lg) sv.lg.visible = sv.labels;
      if (SH.demoHour) SH.demoHour.clear();
    };
    const finishO = () => { OF.run = false; leaveO(); };
    const startO = (from, until) => {
      const Wk = W();
      if (!Wk || !FKO) return false;
      if (typeof SH.stopDemos === "function") SH.stopDemos("olatOfDemo");
      buildO(); FKO.FLC.clear(); FLC.clear(); OF.h0 = OF.c0 = null;
      let lg = null; try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
      OF.saved = { lg, labels: lg ? lg.visible : true };
      if (lg) lg.visible = false;
      GO.visible = true;
      OF.run = true;
      build(); FLC.clear(); CH.poolSet = false; G.visible = false;   // OF_CHATAT_502
      applyOC(0);
      Wk.run(okeysOC(), ocapsOC(), finishO);
      if (from > 0 && typeof Wk.seek === "function") Wk.seek(from);   // OLAT_OF_501: the switch (sh115) - from just before the crop
      OF.until = typeof until === "number" ? until : null;   // SEG_ONLY_700 (יוני, 18.12.2026: ״רק החלק הזה״): the switch's part only - it ends after the crop
      return true;
    };
    const stopO = () => { if (!OF.run) return; const Wk = W(); if (Wk && Wk.on) Wk.stop(); else finishO(); };
    ctx2.animated.push(() => {
      if (!OF.run) return;
      const Wk = W(); const t = Math.max(0, Wk && typeof Wk.now === "function" ? Wk.now() : 0);
      try { applyOC(t); } catch (e) { if (!OF.warned) { OF.warned = true; console.warn("[olatOf]", e && e.message); } }
      if (OF.until != null && t > OF.until) { OF.until = null; stopO(); return; }   // SEG_ONLY_700
      if (SH.demoHour) SH.demoHour.set(10, t > otimes().end ? "חטאת העוף" : "עולת העוף");
    });
    (SH.demoStops || (SH.demoStops = [])).push({
      id: "olatOfDemo", running: () => OF.run, stop: stopO,
      pause: () => { const w = walkEntry(); if (w) w.pause(); },
      resume: () => { const w = walkEntry(); if (w) w.resume(); },
      paused: () => { const w = walkEntry(); return !!(w && w.paused()); },
      restart: () => { const u = OF.until; stopO(); if (u != null) { const T = otimes(); startO(T.cr0 - 2.5, u); } else startO(); }
    });
    SH.olatOfDemo = { keys: () => okeysOC(), start: () => startO(0), CT: () => ctimesOC(), focus: (part) => { const T = otimes(); stopO(); return part === "crop" ? startO(T.cr0 - 2.5, T.cr1 + 1.2) : startO(0); }, stop: stopO, get T() { return otimes(); }, at: (t) => { buildO(); FKO.FLC.clear(); GO.visible = true; applyOC(t); return okeysOC(); }, D: () => DO,
      set: (k, v) => { if (k in OF && typeof v === "string") OF[k] = v; return OF[k]; } };
  }
