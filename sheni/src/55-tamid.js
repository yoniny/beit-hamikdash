  // plugin/js/tamid.js
  // ===== 55-tamid.js — "סדר עבודת הבוקר": the morning's service by Masechet Tamid, a demonstration in stages (2.0, 11.11.2026) =====
  // The user (11.11.2026): "הדלקת הנרות וכל הסדר הידוע של הבוקר... לעשות הדגמה להקרבת קורבן התמיד, לפי הסדר"; "תתחיל דווקא בגדול";
  // his decisions: the Second Temple only; two orders in one switch - Abaye's (Yoma 33a, "אליבא דאבא שאול"; the default) and the
  // Rambam's (Temidin uMusafin 6, as the Chachamim); the lamps in two readings in one switch - the Rambam's (the default: the menorah
  // north-south, Beit HaBechirah 3:12; the middle lamp faces the Holy of Holies and is the western, 3:8; the two left for the second
  // entry = the middle and the one north of it, the Tiferet Yisrael; lit in the morning, "והדלקת הנרות היא הטבתם", Temidin 3:12) and
  // Rashi's, the Ra'avad's and the Bartenura's ("אלו אותם אנשים": the menorah east-west as this Tanna, the two eastern by the door, the
  // western the second from the east, Rashi Shabbat 22b; in the morning left unlit until the evening, the Bartenura); simple figures (the
  // priests in their four garments); the lamb without its slaughter; sounds; the night turning to dawn. Not yet a part of the plugin's
  // release: a separate viewing file first (the user: "שלא תצרף לתוסף עד שאגיד לך").
  // HOW: the stages' words are TAMID_DATA (56-tamid-data.js, generated from the library's texts by tools/tamid_200.py); the presentation
  // (75-tour.js, mode "tamid") shows each stage as a slide whose timeline it drives: ctx.shared.tamid.seek(stage, sec, order) every
  // frame. The world is a pure function of the moment: every frame starts from the night and replays every earlier stage to its end and
  // the current one to its second (SC[id]) - so prev / next / pause / speed just work, in either order. A figure walks from wherever the
  // earlier stages left it, by the court's ways (route(): a small graph of the doors, the lanes, the ramp and the steps). Nothing is built
  // before the first use (ensure()). Units: amot; +x east, +z south, y up. Model choices are marked "model choice".
  // The lamps' reading is a reading of the model as well (the opinions table): the menorah turns east-west in Rashi's reading.
  async function buildTamid(ctx2) {
    const DATA = typeof TAMID_DATA !== "undefined" ? TAMID_DATA : null;
    if (!DATA) return;
    // KETORET_702: שלב הגחלים ארוך בשלוש שניות - הצבירה והרידוד נראים, זה אחר זה - וכל כתובית עם המעשה שלה
    { const q = DATA.stages && DATA.stages.gechalim, k = DATA.stages && DATA.stages.ketoret; if (q && q.dur < 17) { q.dur = 17; if (q.caps && q.caps[1]) q.caps[1][0] = 7.6; }
      if (k && k.dur < 30 && k.caps && k.caps.length === 4) { k.dur = 30; const c = k.caps.map((x) => x[1]); k.caps = [[1, c[0]], [7.4, "נִתְפַּזֵּר מִמֶּנּוּ לְתוֹכוֹ, נוֹתְנוֹ לוֹ בְחָפְנָיו"], [10.8, c[1]], [13.4, c[2]], [17, c[3]]];   // המשנה כסדרה: חפניו לפני ״הוי זהיר״
        k.text = "אוהבו או קרובו של המקטיר נותן את הקטורת לתוך חפניו. כולם פורשים מבין האולם ולמזבח, והוא מפזר אותה על הגחלים, מן הצד הרחוק ממנו: ״הוי זהיר שמא תתחיל לפניך, שלא תכוה״. והעשן עולה.";
        k.refs = (k.refs || []).concat([["רמב״ם תמידין ומוספין ג, ז", "Mishneh_Torah,_Daily_Offerings_and_Additional_Offerings.3.7"], ["רמב״ם תמידין ומוספין ג, ח", "Mishneh_Torah,_Daily_Offerings_and_Additional_Offerings.3.8"]]); }
      if (q && q.refs && q.refs.length === 1) q.refs.push(["רמב״ם תמידין ומוספין ג, ז", "Mishneh_Torah,_Daily_Offerings_and_Additional_Offerings.3.7"]); }
    // SALT_STAGE_S2 (fix-s2, 23.11.2026 - the user: "הדגמת הבוקר — שלב מליחת האברים לפני ההקטרה"; Tamid 4:3, 88:25: "הלכו ונתנום מחצי
    // הכבש ולמטה במערבו, ומלחום"): a stage of its own, "melach", right after "evarim" in both orders - the nine, who set the limbs, the
    // fine flour, the cakes and the wine on the ramp's lower half by its west side, salt them. Its caption is the Mishnah's words as the
    // data has them (until now the last caption of "evarim", which moves here), with the source; the salt is the ramp's ("על גבי הכבש
    // — ששם מולחים את האברים", Menachot 21b, in the salt's card). The gestures and the stage's length - model choices
    if (DATA.stages && DATA.stages.evarim && !DATA.stages.melach) {
      const ev = DATA.stages.evarim, cs = (ev.caps || []).find((c) => /מְלָחוּם|מלחום/.test(c[1]));
      if (cs) {
        ev.caps = ev.caps.filter((c) => c !== cs);
        DATA.stages.melach = { id: "melach", title: "מליחת האברים על הכבש", dur: 12, v: (ev.v || []).slice(-1), vr: [], caps: [[0.6, cs[1] + " (תמיד ד, ג)"]],
          text: "הכהנים מולחים את האברים, הסולת, החביתין והיין שנתנו על הכבש — מחציו ולמטה, במערבו.", refs: [["תמיד ד, ג", "Mishnah_Tamid.4.3"]], lamps: null };
        for (const o of Object.keys(DATA.orders || {})) { const L = DATA.orders[o], i = L.indexOf("evarim"); if (i >= 0 && L.indexOf("melach") < 0) L.splice(i + 1, 0, "melach"); }
      }
    }
    // TAMID_HEFSHET_488 (the user, 8.12.2026 21:30-21:38: "תוסיף שחיטה גם בעבודת הבוקר"; "תוסיף גם הפשט"; "564. ב" - all of Tamid 4:2-4:3,
    // the limbs given to those who won them): a stage of its own, "hefshet", after "dam" in both orders; its captions the Mishnah's words as
    // the library has them (Tamid 4:2, 88:24; 4:3, 88:25), "..." where words are left out. The slaughter itself in "akedah" (the wool
    // plucked) and "dam" (the cut; the head parted a little; the blood into the mizrak) - TAMID_SHECHITA_488
    const HEF_ADD = 5.2;   // CARRY_PACE_701: כמה התארכה הדרך אל האונקלי   // PASS_LIMB_702: וההרמה מן הארץ נמשכת 1.7 שניות (עד כאן 0.9 - הגב קפץ)
    if (DATA.stages && DATA.stages.dam && !DATA.stages.hefshet) {
      const M42 = "לא היה שובר בו את הרגל, אלא נוקבו מתוך ערכובו ותולה בו. היה מפשיט ויורד עד שהוא מגיע לחזה. הגיע לחזה, חתך את הראש ונתנו למי שזכה בו. חתך את הכרעים ונתנן למי שזכה בהן. מרק את ההפשט, קרע את הלב והוציא את דמו. חתך את הידים ונתנן למי שזכה בהן. עלה לרגל הימנית, חתכה ונתנה למי שזכה בה, ושתי ביצים עמה. קרעו, ונמצא כלו גלוי לפניו. נטל את הפדר ונתנו על בית שחיטת הראש מלמעלן. נטל את הקרבים ונתנן למי שזכה בהם להדיחן. והכרס מדיחין אותה בבית מדיחין כל צרכה. והקרבים מדיחין אותן שלשה פעמים במעוטה, על שלחנות של שיש שבין העמודים";
      const M43 = "נטל את הסכין והפריש את הראה מן הכבד, ואצבע הכבד מן הכבד, ולא היה מזיזה ממקומה. נקב את החזה ונתנו למי שזכה בו. עלה לדפן הימנית, היה חותך ויורד עד השדרה, ולא היה נוגע בשדרה, עד שהוא מגיע לשתי צלעות רכות. חתכה ונתנה למי שזכה בה, והכבד תלויה בה. בא לו לגרה, והניח בה שתי צלעות מכאן ושתי צלעות מכאן. חתכה ונתנה למי שזכה בה, והקנה והלב והראה תלוים בה. בא לו לדפן השמאלית... חתכה ונתנה למי שזכה בה, והשדרה עמה, והטחול תלוי בה... בא לו לעקץ, חותכו ונתנו למי שזכה בו, והאליה ואצבע הכבד ושתי כליות עמו. נטל רגל השמאלי ונתנה למי שזכה בה";
      DATA.stages.hefshet = { id: "hefshet", title: "ההפשט והניתוח", dur: 46 + HEF_ADD, v: [{ lbl: "תמיד ד, ב", w: M42 }, { lbl: "תמיד ד, ג", w: M43 }], vr: [],
        caps: [[0.5, "״לא היה שובר בו את הרגל, אלא נוקבו מתוך ערכובו ותולה בו״ (תמיד ד, ב)"], [3.4, "״היה מפשיט ויורד עד שהוא מגיע לחזה״"],
          [10.4, "״הגיע לחזה, חתך את הראש ונתנו למי שזכה בו״"], [13.2, "״חתך את הכרעים ונתנן למי שזכה בהן. מרק את ההפשט״"],
          [18.6, "״קרע את הלב והוציא את דמו״"], [20.6, "״חתך את הידים ונתנן למי שזכה בהן״"], [23.4, "״עלה לרגל הימנית, חתכה ונתנה למי שזכה בה, ושתי ביצים עמה״"],
          [26.2, "״קרעו, ונמצא כלו גלוי לפניו. נטל את הפדר ונתנו על בית שחיטת הראש מלמעלן. נטל את הקרבים ונתנן למי שזכה בהם להדיחן״"],
          [30.2, "״נטל את הסכין והפריש את הראה מן הכבד, ואצבע הכבד מן הכבד... נקב את החזה ונתנו למי שזכה בו״ (תמיד ד, ג)"],
          [33.4, "״עלה לדפן הימנית, היה חותך ויורד עד השדרה... חתכה ונתנה למי שזכה בה, והכבד תלויה בה״"],
          [35.8, "״בא לו לגרה... חתכה ונתנה למי שזכה בה, והקנה והלב והראה תלוים בה״"],
          [38.4, "״בא לו לדפן השמאלית... חתכה ונתנה למי שזכה בה, והשדרה עמה, והטחול תלוי בה״"],
          [41.4, "״בא לו לעקץ, חותכו ונתנו למי שזכה בו, והאליה ואצבע הכבד ושתי כליות עמו. נטל רגל השמאלי ונתנה למי שזכה בה״"]].map((c) => (c[0] > 3 ? [c[0] + HEF_ADD, c[1]] : c)),
        text: "מי שזכה בשחיטה תולה את הטלה באונקלי שבעמודים הננסין, מפשיט עד החזה, ומנתח אותו אבר אבר; כל אבר ניתן למי שזכה בו, כסדר המשנה. העמוד והאונקלי, ומי מן הכהנים מפשיט — בחירת מודל.",
        refs: [["תמיד ד, ב", "Mishnah_Tamid.4.2"], ["תמיד ד, ג", "Mishnah_Tamid.4.3"]], lamps: null };
      for (const o of Object.keys(DATA.orders || {})) { const L = DATA.orders[o], i = L.indexOf("dam"); if (i >= 0 && L.indexOf("hefshet") < 0) L.splice(i + 1, 0, "hefshet"); }
      if (DATA.stages.akedah) { DATA.stages.akedah.text = "הטלה נעקד בטבעת השנייה שבקרן הצפונית מערבית (רמב״ם תמידין א, יא: ״של בית המטבחים״); איזו מן הטבעות היא השנייה — בחירת מודל. לפני השחיטה השוחט תולש את הצמר המסובך שבצוואר: ״תחת צמר מסובך מהו? תיקו״ (חולין ל:); הרמ״א (יורה דעה כד, ח): ״וכן יש ליזהר בכבשים שיש להם צמר מסובך בצואריהם לתלוש הצמר המסובך שלא יבא לידי חלדה״. ובקדשים — ״עושה מקום בקופיץ מכאן ומכאן ותולש השער, ובלבד שלא יזיזנו ממקומו״ (בכורות ג, ג); ולכן הצמר התלוש נשאר במקומו משני צדי הסכין. השחיטה — בשלב הבא.";
        DATA.stages.akedah.caps.push([5.4, "לפני השחיטה — תולשים את הצמר המסובך שבצוואר (חולין ל:; רמ״א יורה דעה כד, ח)"]); DATA.stages.akedah.refs = (DATA.stages.akedah.refs || []).concat([["חולין ל:", { book: 132, index: 873 }], ["שו״ע יורה דעה כד, ח", { book: 383, index: 184 }], ["בכורות ג, ג", { book: 83, index: 22 }], ["ברטנורא בכורות ג, ג", { book: 636, index: 96 }]]); }
      if (DATA.stages.evarim) DATA.stages.evarim.text = DATA.stages.evarim.text.replace("(אינם מוצגים)", "(בשלב הקודם)");
    }
    // LAMB_WALK_701 (הסריקה הכללית, 23.12.2026): השוחט הלך מן הכיור אל לשכת הטלאים שבבית המוקד - כמאה ושלושים אמה, סביב מעלות האולם - בשש שניות וחצי, ונראה
    // רץ (בשיאו כשלושים אמה בשנייה). השלב התארך ב־5.4 שניות; הבאת הטלה, השקייתו והאבוקות - אחריו, כסדרן (SC.lamb, CAMK.lamb). המשכים - בחירת מודל
    const LAMB_ADD = 5.4;
    { const L = DATA.stages && DATA.stages.lamb; if (L && !L.add701) { L.add701 = LAMB_ADD; L.dur += LAMB_ADD; L.caps = (L.caps || []).map(([t, w]) => [t < 6 ? t : t + LAMB_ADD, w]); } }
    // KETORET_702, BOW_KNEES_702: שלב הגחלים 18.8 שניות (17), ושלב הקטורת 31.5 (30): הנכנס מרים את המחתה לפני שהוא קרב, והמשתחווה יורד על ברכיו ופוסע לאחוריו
    { const L = DATA.stages && DATA.stages.gechalim; if (L && L.dur < 18.8) { L.caps = (L.caps || []).map(([t, w]) => [t < 5 ? t : t < 11 ? t + 0.7 : t + 1.4, w]); L.dur = 18.8; } }
    { const L = DATA.stages && DATA.stages.ketoret; if (L && L.dur < 31.4) { L.caps = (L.caps || []).map(([t, w]) => [t < 11 ? t : t + 1.4, w]); L.dur = 31.5; } }
    const F = LV.KOH, MK = 13.5, HEI = LV.HEI, ACX = 55.5, ACZ = -3.5, TOP0 = F + 9;
    const SH = ctx2.shared;
    const KID = {};   // KIDDUSH_FOOT_213: the raised leg, the hand's place on the foot, the priest's spots and the stream (below)
    const fnc = (f) => typeof f === "function";
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
    const lerp = (a, b, u) => a + (b - a) * u;
    const smooth = (u) => u * u * (3 - 2 * u);
    const HP = Math.PI / 2;
    // the altar's place (the opinions table moves `mv` of 40-altar.js along z; all its own coordinates below are in its frame: A(), V3())
    const altDz = () => { const P = SH.altarPlace; return P && P.dz && P.dz[P.current] != null ? P.dz[P.current] : 12.5; };
    const topLift = () => (SH.tapuach && SH.tapuach.mode === "raavad" ? 1 : 0);
    let D = altDz(), TOP = TOP0;
    // YOSE_ALTAR_701 (הסריקה הכללית, 23.12.2026 - אותן הדגמות בשיטות האחרות): המזבח הראשון של רבי יוסי קטן בארבע אמות (28 על 28), והכבש שתי אמות מזרחה וארבע
    // צפונה. המקומות של ההדגמות על ראש המזבח, על הכבש ואצל הפינה הדרומית־מערבית כתובים לפי המזבח של 32. לכן בשיטה הזאת הכהנים הלכו באוויר מעבר לשפתו
    // וצנחו אל הסובב ואל הרצפה, האברים הונחו ליד הכבש, והדם נזרק אל מקום ריק. עכשיו A ו־V3 מעתיקים כל מקום כזה אל מקומו שם (40-altar.js yoseMap).
    // A0 - בלי העתקה: למקומות שכבר נמדדו לפי השיטה (שני השולחנות)
    const isYose = () => !!(SH.altarMeasures && SH.altarMeasures.mode === "yose");
    const yoMap = (x, lz) => (fnc(SH.yoseMap) ? SH.yoseMap(x, lz) : [x, lz]);
    const A0 = (x, lz) => [x, lz + D];
    const A = (x, lz) => { if (isYose()) { const q = yoMap(x, lz); return [q[0], q[1] + D]; } return [x, lz + D]; };
    const V3 = (x, y, lz) => { const q = A(x, lz); return [q[0], y, q[1]]; }, V0 = (x, y, lz) => [x, y, lz + D];   // (V0 - בלי העתקה)
    // SW_EYE_701 (אותה סריקה): המבט אל הקרן הדרומית־מערבית - הזריקה (pour 0), והשפיכה על היסוד הדרומי (1). מאז שהכיור והמוכני עומדים ליד הקרן הזאת הם הסתירו את
    // הכהן ואת השפיכה מן המבט שמדרום־מערב. עכשיו העין ממזרח לדרך ליסוד, בינה לבין הכבש; ובשיטה שבה גם משם משהו מסתיר - המקום הראשון
    // ברשימה שממנו הקו אל הכהן ואל מקום הדם פנוי. המקומות נמדדים מפינת המזבח (cx, cz), ונשמרים לכל שיטה. בכבשים של התוספות הכבש השלישי מכסה את הכותל
    // הדרומי שאצל הקרן, והדם נראה רק על הכותל המערבי; לכן שם - קודם מצפון־מערב (NW), ומשם נראים הכהן, הדם והשפיכה על היסוד
    const swMemo = new Map();
    const swPick = (pour) => {
      const yo = isYose(), cx = yo ? 43.5 : 39.5, cz = yo ? 8.5 : 12.5, L = SH.kiyorLayout, key = [pour, D, yo, !!(SH.ramps && SH.ramps.tosafot), (L && L.key) || ""].join("|");
      const hit = swMemo.get(key); if (hit) return hit;
      const w = (x, y, z) => [x, F + y, z + D], st = pour ? YS(13.9) : A(38.2, 13.6);
      const pts = [[st[0], F + 2.7, st[1]], [st[0], F + 1.3, st[1]], pour ? w(cx + 1.5, 1.15, cz - 0.4) : w(cx + 0.93, 3.1, cz - 0.93)];
      const NW = w(cx - 6, 6.5, cz - 3.5);
      const T1 = pour ? w(cx + 1.6, 1.3, cz + 0.1) : w(cx + 1.4, 1.6, cz + 0.2), C = [pour ? w(cx + 5.1, 6, cz + 6) : w(cx + 4.1, 6.5, cz + 9), pour ? w(cx - 3, 5, cz + 5.2) : w(cx - 8.5, 5, cz + 7.5), w(cx - 0.6, 7, cz + 7.4), w(cx - 4.6, 6, cz + 7.4), w(cx - 4.5, 10, cz + 9), NW, w(cx - 2, 15, cz + 8)];
      if (SH.ramps && SH.ramps.tosafot) C.unshift(NW);
      const clear = (E) => pts.every((P) => { const h = SH.sightHit(E, P); return h == null || h >= Math.hypot(P[0] - E[0], P[1] - E[1], P[2] - E[2]) - 0.35; });
      let E = C[0]; if (fnc(SH.sightHit)) for (const c of C) if (clear(c)) { E = c; break; }
      const r = [E, E === NW ? (pour ? w(cx + 1.4, 1.3, cz) : w(cx + 0.9, 1.9, cz - 0.4)) : T1]; swMemo.set(key, r); return r;
    };
    const swEye = (t0, t1, t2, t3) => [[t0, ...swPick(0)], [t1, ...swPick(0)], [t2, ...swPick(1)], [t3, ...swPick(1)]];
    // בין הקרן הזאת לצפון המזבח - ממערבו ומעליו, ולא דרכו
    const wEye = (t, z, z1) => [t, V0(31, F + 13, z), V0(38.4, F + 1.5, z1)];
    // TOS_LANE_701 (אותה סריקה): בשיטת התוספות בכבשים הקטנים שני השולחנות עומדים כשתי אמות מערבה, והדרך ליסוד מגיעה אליו במקום אחר, מחוץ לכבש השלישי. ההדגמות
    // הלכו גם שם במקומות של השיטה הראשונה: עלו על שני השולחנות, ופסעו מעל הדרך ליסוד לצדה. laneW - הנתיב שממערב לשולחנות, במקום שהם עומדים בו עכשיו;
    // YS - העמידה על סוף הדרך ליסוד, אצל היסוד הדרומי
    const laneW = (x) => { const RT = SH.rampTables; return Math.min(x, (RT ? RT.marble[0] : 40) + (isYose() ? 2 : 0) - 1.25); };
    const YS = (lz) => A(SH.ramps && SH.ramps.tosafot ? 40.55 : 41.4, lz);
    // ALTAR_NORTH_701 (אותה סריקה): כשהמזבח באמצע העזרה או כולו בצפון (רבי יהודה, רבי יוסי הגלילי), פניו הצפוניים קרובים לבית המטבחים. דרכים ועמידות
    // שנכתבו במספרים קבועים, לפי מקומו של המזבח במשנה, עברו שם דרך המזבח ומעליו. altN - פניו הצפוניים עכשיו; roundNW - פינתו הצפונית־מערבית, למי שבא
    // מבית המטבחים אל הנתיב שממערב למזבח (כשהמזבח במקומו במשנה או לרש״י - אין בה צורך, והדרך כמקודם)
    const altN = () => D - 19.5;
    const roundNW = () => (altN() < -12 ? [[38.2, altN() - 1.4]] : []);
    // והמבטים: RK - מבט שנקבע לפי הטבעת השנייה במקומה הרגיל (z -30), זז עמה (סידור הטבעות; ולרבי יוסי הגלילי הטבעות צפופות צפונה מן המזבח);
    // HK - מבט אל הווים, זז עם בית המטבחים. בלעדיהם המצלמה עמדה בשיטה הזאת בתוך גוף המזבח
    const RK = (x, y, z) => [x, y, z + RING2[1] + 30], HK = (x, y, z) => [x, y, z + (SH.slaughterZ || 0)];
    // (the methods never use `this`: the tour calls them unbound)
    const TM = SH.tamid = {
      order: "abba", lamps: "rambam", belt: "kilayim", mitz: "rashi", ephod: "rashi", shalom: "mishna", kidd: "tk", hp: "off", active: false, stage: -1, sec: 0, qa: null,
      dbgW: () => W,   // (בדיקות: העולם של ההדגמה - הדמויות, הטלה, הכלים)
      readings: () => ({ order: TM.order, lamps: TM.lamps, belt: TM.belt, mitz: TM.mitz, ephod: TM.ephod, shalom: TM.shalom, kidd: TM.kidd, hp: TM.hp, magr: TM.magr || "braita", pakia: TM.pakia || "bavli", chav: tm_chavLoaves(SH).mode, limb: TM.limb || "tk" }),
      // HP_TAMID_A2 (the user's decision 70 a): the high priest in his eight garments - Tamid 7:1, 7:3 (88:38, 40) - "בזמן שכהן גדול
      // נכנס להשתחוות" and "בזמן שכהן גדול רוצה להקטיר": in the stages of the blessing and of the limbs, when chosen
      setHp: (m) => { TM.hp = m === "on" ? "on" : "off"; retour(); return TM.hp; },
      // KIDDUSH_A2 (the user's decision 82): the kiddush - the Tanna Kamma and the Rambam (the default) or R. Yose b. R. Yehuda with his
      // fellow helping him (Zevachim 19b, 130:754-755) - the presentation built again at the same stage
      setKidd: (m) => { TM.kidd = m === "ryose" ? "ryose" : "tk"; retour(); return TM.kidd; },
      // NIGHT_WATCH_305: the row "״שלום עליך״" - who says it: the officer (the Mishnah, Middot 1:2; the default, the user 23:49) or
      // the guard (the Gemara, Tamid 27b; the Rambam, Beit HaBechira 8:10) - the presentation built again at the same stage
      setShalom: (m) => { TM.shalom = m === "gemara" ? "gemara" : "mishna"; retour(); return TM.shalom; },
      // the priests' belt (Yoma 12b, Ravin: "לא נחלקו אלא באבנטו של כהן הדיוט... שרבי אומר: של כלאים, ורבי אלעזר ברבי שמעון אומר: של
      // בוץ"; the high priest's in the days of the year "דברי הכל של כלאים") - at once, the stage going on
      setBelt: (m) => { TM.belt = m === "white" ? "white" : "kilayim"; applyGarb(); return TM.belt; },
      // the high priest's mitznefet: Rashi's or the Ramban's (buildHP) - at once
      setMitz: (m) => { TM.mitz = m === "ramban" ? "ramban" : "rashi"; applyGarb(); return TM.mitz; },
      // the ephod's breadth (the user, 12.11.2026: Rashi and the Rambam): Rashi "רחבו כמדת רחב גבו של אדם ויותר" (28:6), girded round to
      // the front (28:26); the Rambam "רחבו כרחב גבו של אדם מכתף לכתף" (Klei HaMikdash 9:9) - at once
      setEphod: (m) => { TM.ephod = m === "rambam" ? "rambam" : "rashi"; applyGarb(); return TM.ephod; },
      // MAGREFA_TWO_503 (יוני, 14.12.2026: ״לגבי המגרפה יש מח׳ בגמ׳ בערכין איך היתה נראית״): ערכין יא. (134:342) - שמואל: ״עשרה נקבים היו בה,
      // כל אחד ואחד מוציא עשרה מיני זמר״, ורש״י שם (2190:390): ״ובכל נקב היה קנה אחד ובכל קנה וקנה היו בו י׳ נקבים״; הברייתא: ״היא אמה
      // וגבוה אמה, וקתא יוצא הימנה, ועשרה נקבים היו בה, כל אחד מוציא מאה מיני זמר״ (״מתניתא גוזמא״ - רב נחמן בר יצחק). The box, its
      // והקת ומידתה - כברייתא (הכרעה 62); בלשון שמואל - אותה התיבה, וקנה בכל נקב (אורכם - בחירת מודל)
      // BEGADIM_702 (דיווח, 27.12.2026: ״וביומא כג איתא שהיו עושים בשתי בגדים״; יוני, 154: ״ב (שיראה רק את הקטע הזה)״): המוציא את הדשן - בארבעה בגדים (רבי יוחנן, ברירת המחדל) או בשנים, כתונת ומכנסים (ריש לקיש).
      // אם הקטע מוצג עכשיו - הוא מתחיל מחדש, בבגדים שנבחרו
      setBegadim: (m) => { TM.begadim = m === "rl" ? "rl" : "ry"; if (TM.garbDx) TM.garbDx(); if (fnc(TM.begadimAgain)) TM.begadimAgain(); return TM.begadim; },
      setAsh: (m) => { TM.ashKind = m === "keves" ? "keves" : "ayil"; if (TM.ram != null && TM.ashOn) TM.ram = TM.ashKind === "ayil"; },   // ASH_KIND_700
      exhibit: { list: () => EXH_LIST, fly: (k) => EXH.fly(k), ready: () => { EXH.build(); }, set: (v) => EXH.set(v), on: () => EXH.on },   // SPECIAL_ITEMS_503
      setChav: (m) => tm_chavLoaves(SH).set(m),   // CHAVITIN_TRAY_702
      setLimb: (m) => { TM.limb = LIMB_ORD[m] ? m : "tk"; retour(); if (SH.payis && fnc(SH.payis.relimb)) SH.payis.relimb(); return TM.limb; },   // LIMBS_ORDER_800
      limbPerm: () => LIMB_ORD[TM.limb || "tk"].map((n) => n - 1),   // (הדגמת הפייסות: מקום כל אחד מחמשת הראשונים ברשימת שלושה עשר)
      setPakia: (m) => { TM.pakia = m === "yerushalmi" ? "yerushalmi" : "bavli"; EXH.sync(); if (ctx2.requestRender) ctx2.requestRender(); return TM.pakia; },   // PAKIA_TWO_800
      setMagr: (m) => { TM.magr = m === "shmuel" ? "shmuel" : "braita"; const P0 = W && W.props && W.props.magrefa; if (P0 && P0.o.userData.reeds) P0.o.userData.reeds.visible = TM.magr === "shmuel"; EXH.sync(); return TM.magr; },
      // the opinions table's row "סדר עבודת הבוקר": while the presentation runs, it is built again in the new order at the same stage
      setOrder: (m) => {
        const v = m === "rambam" ? "rambam" : "abba";
        if (v === TM.order) return v;
        TM.order = v;
        retour();
        return v;
      },
      // the row "המנורה והנרות בבוקר": the menorah's turning (a reading of the model) and the lamps of the demonstration
      setLamps: (m) => {
        TM.lamps = m === "rashi" || m === "rashiMen" ? m : "rambam";   // LAMP_WEST_700: rashiMen - רש״י במנחות צח:
        applyLampRot();
        retour();
        return TM.lamps;
      },
      list: (o) => DATA.orders[o || TM.order] || DATA.orders.abba,
      slides: () => { const o = TM.order; return TM.list(o).map((id, i) => slideOf(id, i, o)); },
      begin: () => { const PY = SH.payis; if (PY && PY.avnet) TM.belt = PY.avnet === "butz" ? "white" : "kilayim";   // TAMID_FIG_207: the row "אבנטו של כהן הדיוט"
        ensure(); applyGarb(); TM.active = true; W.group.visible = true; enterWorld(); play(TM.order, 0, 0); rigOn(); warmDemo(); return true; },   // DEMO_WARM_700
      end: () => { if (!TM.active) return; TM.active = false; leaveWorld(); },
      seek: (i, sec, o) => { if (TM.active) play(o || TM.order, i, sec); },
      duration: (i, o) => { const st = DATA.stages[TM.list(o)[i]]; return st ? durOf(st, o) : 0; },
      camAt: (i, sec, o) => { const ck = CAMK[TM.list(o)[i]]; return ck ? camKey(ck(o || TM.order), sec) : null; },   // (tests: the moving eye)
      figAt: (k) => (W && W.figs[k] ? Object.assign({}, W.figs[k].st) : null),   // (tests: where a figure stands)
      figKeys: () => (W ? Object.keys(W.figs) : []),   // (tests: the figures' names - the path check against the table and the walls)
      propsAll: () => (W ? W.props : null),   // HANDS_LIMBS_503 (לבדיקות: האם כל דבר מוחזק נמצא בידו?)
      figObj: (k) => (W && (k === "lamb" ? W.lamb : W.figs[k])) || null,   // (RING_NECK_501: גם הטלה, לבדיקות)   // HANDS_K (tests: the figure itself - its hands and feet at kiddush)
      kidEyes: () => Array.from(kidEyeMemo.entries()).map(([k, v]) => [k, v.how, v.E]),   // KID_CLEAR_470 (tests: the kiddush's side eye chosen, by layout)
      qaClear: (e, t) => {   // TAMID_QA_207 (tests: is the line from the target to the eye free of the model's solids?)
        const o = new Vector3(t[0], t[1], t[2]), d = new Vector3(e[0] - t[0], e[1] - t[1], e[2] - t[2]), len = d.length();
        if (len < 1e-3) return null;
        const rc = TM._rc || (TM._rc = new Raycaster());
        rc.set(o, d.normalize()); rc.near = 0.4; rc.far = len; rc.camera = ctx2.camera;   // (a sprite asks for the camera)
        const seen = (x) => { for (let q = x; q; q = q.parent) { if (!q.visible || q === (W && W.group) || q.name === "labels") return false; } return true; };
        for (const h of rc.intersectObject(ctx2.root, true)) { const m = h.object; if (!m.isMesh || !seen(m)) continue; const mt = Array.isArray(m.material) ? m.material[0] : m.material; if (mt && (mt.transparent && mt.opacity < 0.5)) continue; return [+h.distance.toFixed(2), m.name || (m.parent && m.parent.name) || m.type]; }
        return null;
      }
    };
    const retour = () => {
      const T = SH.tour;
      if (!TM.active || !T || !fnc(T.retamid)) return;
      try { T.retamid(); } catch (_) {}
    };
    const applyLampRot = () => { const m = SH.menorah; if (m && fnc(m.setRot)) m.setRot(TM.lamps !== "rambam"); };   // (rashiMen - גם מזרח ומערב)
    // ---------------------------------------------------------------- the slides (75-tour.js mode "tamid")
    // GAZIT_PLACE_211 (found 15.11.2026, while the officers were placed): the hall of hewn stone has stood in the court's north-EAST
    // since 1.9.5 (30-courts.js: inner x 69..89, z -78..-56; the lottery's place its east half, x 79..89; the door to the court in
    // the south wall at x 79.75..82.25) - but this demo, written after that, still gathered the priests where the hall had stood
    // before (x 47..73): in the open court, west of the building. Now: the ring in the hall's east half, as the lots demo's
    // (55-payis.js: its centre (84, -67)), the way in by the hall's own door, and the lots demo's eye over it.
    const GZD = ctx2.shared.payisDz != null ? ctx2.shared.payisDz : 0;   /* PAYIS_HOLY_603: מקום העיגול כפי שהלשכה נותנת אותו (30-courts.js), בחלק שבקודש */   // PAYIS_PLACE_603 (55-payis.js): מקום הפייס שבע אמות צפונה, והמבט שעליו עמו
    // SCAN_702 (A-048): העין בתוך הלשכה, אחת עשרה אמות מעל הרצפה - רואים את הפנים, את האצבעות ואת התוויות (עד כאן מגובה ארבעים אמה: העיגול היה כתם קטן)
    const GZV = [[86.2, 24.5, -60.7 + GZD], [86.3, 14.6, -68 + GZD]];   // the hall of hewn stone from inside, above its south wall's foot (its roof opened)
    const menView = () => {
      const m = SH.menorah;
      if (!m) return [[-31, 27.5, 9], [-37, 26.5, 6.5]];
      const M = m.MEN;
      return m.ew ? [[M.x + 4.6, m.FL + 4, M.z - 5.6], [M.x, m.FL + 2.5, M.z]] : [[M.x + 5.2, m.FL + 3.7, M.z - 2.6], [M.x, m.FL + 2.4, M.z]];
    };
    // LAMPS_IN_702: הכהן שעל האבן כולו בתמונה, מן המצנפת עד בסיס המנורה (עד כאן נחתך ראשו)
    // MEN_EW_702 (29.12.2026): כשהמנורה ממזרח למערב - ממזרח, לאורכה: פניו מן הצד, ימינו שעל הנר והכוז שבשמאלו (עד כאן מצפון־מזרח, וגבו הסתיר את הנרות)
    const menWhole = () => { const [e, t] = menView(), m = SH.menorah, y = m ? m.FL : LV.HEI, k = 1.25; if (m && m.ew) return [[m.MEN.x + 5.7, y + 4.5, m.MEN.z + 1.4], [m.MEN.x - 0.1, y + 3.0, m.MEN.z - 0.5]]; return [[t[0] + (e[0] - t[0]) * k, y + 3.9, t[2] + (e[2] - t[2]) * k], [t[0], y + 2.95, t[2]]]; };
    // SCAN_702 (A-049, M-017): עין שהולכת עם דמות (goEye). בשלבים שבהם מישהו הולך דרך ארוכה עמדה העין במקומה, והתמונה הייתה ריקה או שהוא נראה בה כנקודה: השוחט - אחת עשרה שניות של
    // לשכה ריקה; הזוכה במחתה - עשר שניות; השניים שמוציאים את דישון המזבח הפנימי והמנורה - כל השלב, מן המבט הכללי על המקדש כולו (לשלב לא היה מבט משלו); הטלה בדרכו לבית
    // המטבחיים; והיחיד שהולך אל הכיור. GO_EYE - לכל שלב: עד איזו שנייה, אחרי מי (המפתח של הדמות), ומקום העין ביחס אליו לפי מקומו (g) או לפי השנייה. המקומות נבחרו כך שאין
    // ביניהם דבר, ושהעין אינה בתוך קיר: בנתיב הצפוני - לאורכו; לאורך המזבח - מעליו; ומדרום - לפני הלשכות. בחירת מודל
    const LAMB_IN = 5.6 + LAMB_ADD, ramp01 = (v, a, b) => smooth(clamp((v - a) / (b - a), 0, 1)), mix3 = (p, q, u) => p.map((v, i) => lerp(v, q[i], u));
    const byTime = (K, t) => { let i = 0; while (i < K.length - 2 && K[i + 1][0] <= t) i++; return mix3(K[i][1], K[i + 1][1], ramp01(t, K[i][0], K[i + 1][0])); };
    const lambOff = (z) => mix3([4, 12.5, Math.min(9, 55 - z)], [11.5, 7.5, -1.5], ramp01(-z, 28, 46));   // מן הכיור צפונה לאורך המזבח, מעל שפתו; ובנתיב הצפוני - מאחוריו
    const DESH_OFF = [[0, [16, 11, 6]], [2.3, [14, 12, 4]], [3.8, [14, 15, 1]], [5.3, [13.5, 17, -6]], [6.8, [10, 14.5, -11]], [8.3, [2, 14, -12]], [9.8, [6, 10, -7]], [11.4, [6.9, 7.2, -2.5]], [12.5, [6.9, 7.2, -2.5]]];   // מעל המזבח והכבש, והם מקיפים אותם; ובסוף - ממזרח ומעט מצפון, אל מקום הדשן שלפניהם
    const GO_EYE = {
      lamb: { to: () => LAMB_IN, who: "s1", off: (g) => lambOff(g.z) },
      kiyor: { to: () => 8.3, who: "t", off: (g) => mix3([-11.5, 7.5, -1], [2, 9, -11], ramp01(g.z, -47, -30)) },   // ״ולא נר בידו, אלא מהלך לאור המערכה״ (תמיד א, ד): מאחוריו
      machta: { to: () => 8.15, who: "mc", off: (g) => mix3([-3, 10, 10], [9, 10, Math.max(2, Math.min(9, 54 - g.z))], ramp01(g.z, -46, -30)) },
      deshen: { to: () => 1e9, who: "s3", off: (g, sec) => byTime(DESH_OFF, sec) },
      // HEI_IN_702 (C-028, הסריקה: ארבע שניות של היכל ריק בראש השלב): נכנסים עמו מן האולם אל ההיכל, מאחוריו ומעליו; into - כמה זמן העין עוברת ממנו אל המצלמה של השלב
      inner: { to: () => 4.8, into: 2, who: "s3", ty: 2.1, off: (g) => [7, 4.6, 1.2 - 0.35 * g.z] },
      // LAMPS_IN_702 (הבדיקה של עבודת הבוקר, 29.12.2026): גם לשני שלבי הנרות ולהוצאת הטני - נכנסים עם הכהן (עד כאן שש שניות של מנורה או של היכל בלי איש)
      lamps5: { to: () => 5.0, into: 2, who: "s4", ty: 2.1, off: (g) => [7, 4.6, -1.2 - 0.35 * g.z] },
      lamps2: { to: () => 4.6, into: 2, who: "s4", ty: 2.1, off: (g) => [7, 4.6, -1.2 - 0.35 * g.z] },
      teni: { to: () => 5.0, into: 2, who: "s3", ty: 2.1, off: (g) => [7, 4.6, 1.2 - 0.35 * g.z] },
      gechalim: { to: () => 5.2, into: 2, who: "mc", ty: 2.1, off: (g) => [7, 4.6, 1.3 - 0.35 * g.z] },
      ketoret: { to: () => 5.6, into: 2, who: "k", ty: 2.1, off: (g) => [7.4, 4.8, 0.6 - 0.35 * g.z] },
      tobeit: { to: () => 1e9, who: "s1", ty: 1.3, off: (g) => mix3([11.5, 7.5, -1.5], [9.5, 8, 7], ramp01(g.x, 24, 40)) }   // לפניהם, ופניהם אליה
    };
    const LEY = { id: "", sec: -9, cam: new Vector3(), tg: new Vector3() };
    const goEye = (id, sec) => {
      const E = GO_EYE[id]; if (!E || sec >= E.to()) return false;
      const f = W && W.figs[E.who]; if (!f || !f.st || !f.st.vis || !f.g) return false;
      const g = f.g.getWorldPosition(new Vector3()), o = E.off(g, sec), dt = sec - LEY.sec, first = LEY.id !== id || !(dt > 0 && dt < 0.5), near = first && sec < 0.6 && ctx2.camera.position.distanceTo(g) < 24;
      if (near) { LEY.cam.copy(ctx2.camera.position); LEY.tg.copy(ctx2.controls.target); }   // (מן המקום שאליו עפה השקופית)
      const k = near ? 0.06 : first ? 1 : 1 - Math.exp(-dt / 0.28);   // (מחליקה אחריו; בקפיצה של השעון - מיד במקומה)
      LEY.tg.lerp(new Vector3(g.x, g.y + (E.ty || 1.7), g.z), k); LEY.cam.lerp(new Vector3(g.x + o[0], g.y + o[1], g.z + o[2]), k); LEY.sec = sec; LEY.id = id;
      ctx2.camera.position.copy(LEY.cam); ctx2.controls.target.copy(LEY.tg);
      if (E.into && CAMK[id] && sec > E.to() - E.into) { const w = ramp01(sec, E.to() - E.into, E.to()), [p0, t0] = camKey(CAMK[id](TM.order), sec), p = WARP.p(p0), t = WARP.p(t0); ctx2.camera.position.lerp(new Vector3(p[0], p[1], p[2]), w); ctx2.controls.target.lerp(new Vector3(t[0], t[1], t[2]), w); }   // HEI_IN_702
      ctx2.camera.lookAt(ctx2.controls.target);
      return true;
    };
    const VIEW = {
      // TAMID_VIEWS_207: the eyes that stood inside a wall in the current model (moked, lot1, patrol, lamb) - from where the place is seen
      // NIGHT_VIEWS_209: from above the hall itself, north of its gate - the gate's two open leaves (gold, twenty amot high, at
      // z -57.5..-53.2) stood across the picture of an eye south of them, as two dark slabs; from here the hearth, the elders on the
      // stone ledges and the four rooms are seen whole
      ihb: () => CAMK.ihb()[0].slice(1), gevini: () => CAMK.gevini()[0].slice(1),   // NIGHT_WATCH_305
      moked: () => CAMK.moked()[0].slice(1),   // NIGHT_WATCH_305: the moving eye's first key (MOKED_WIDE_211's eye at its end)
      lot1: (o) => (o === "rambam" ? GZV : [[-18, 30.5, -59], [-18, 14, -70.3]]),   // SCAN_702 (M-016): קרוב יותר - העיגול סביב האש והאצבעות (עד כאן מגובה 35 אמה מעל הרצפה: חמישה אחוזים מגובה התמונה)
      patrol: () => CAMK.patrol()[0].slice(1),
      kiyor: () => [[-27, 24, -51], [-15.5, 18, -50]],   // KIYOR_A2; KIYOR_VIEW_S2: the moving eye's first key (CAMK.kiyor); SCAN_702 (M-017): תחילה מאחורי ההולך (GO_EYE)
      // KIYOR_A2: the twelve round the laver; KIYOR_PLACE_470: where the laver stands now (40-altar.js ctx2.shared.kiyorLayout) - from the
      // south-east, above the ring of the twelve (on the steps or the court's floor)
      kiyor12: () => { const L = KLAY(); if (!L) return [[34.5, 28, 44.5], [22, 17.6, 54.7]]; return [[L.B[0] + 10.5, L.hB + 11, L.B[1] + 11.5], [L.B[0], (F + L.hB) / 2 + 1.2, L.B[1]]]; },
      terumah: () => [V3(88, 44, 46), V3(56, 21, 18)],
      tapuach: () => [V3(82, 42, 28), V3(55.5, 25, -3.5)],
      maarachah: () => [V3(84, 42, 24), V3(60, 26, 0)],
      maarachah2: () => [V3(30, 40, 30), V3(47, 25.5, 4)],
      gezirin: () => [V3(84, 42, 20), V3(61.5, 27, 1)],
      lot2: () => CAMK.lot2()[0].slice(1),
      barkai: () => [[40, 46, -60], [120, 40, -40]],
      akedah0: () => (altN() < -12 ? [[31, F + 13, RING2[1] - 9], [42, 16.5, RING2[1] + 1]] : [[54, 25, -10], [42, 16.5, -25]]),   // (המבט הרחב - לקרבנות: VIEW.olahS)
      lamb: () => { const L = KLAY(); if (!L) return CAMK.lamb()[0].slice(1); const x = L.B[0] + 0.5, z = L.B[1] + 6, o = lambOff(z); return [[x + o[0], F + 1 + o[1], z + o[2]], [x, F + 2.7, z]]; },   // NIGHT_VIEWS_209: the moving eye (CAMK.lamb); SCAN_702 (A-049): קודם אצל הכיור, שממנו הוא יוצא
      tobeit: () => [[-5, 23.5, -51.5], [-16.7, 17.3, -50]],   // ALTAR_NORTH_701; SCAN_702 (M-017): לפני הטלה והשוחט (GO_EYE)
      keys: () => CAMK.keys()[0].slice(1),
      gate: () => [[34, 30, 12], [1, 26, -7]],
      inner: () => [[0.6, 26.7, -0.6], [-6.4, 24.2, -2.8]],   // ALTAR_EAST_305; HEI_IN_702: תחילה עם הנכנס
      lamps5: () => [[18.6, 26.7, -0.2], [11.6, 24.2, 1.6]],   // LAMPS_IN_702: תחילה עם הנכנס (GO_EYE), ואחר כך אל המנורה (CAMK)
      akedah: () => CAMK.akedah()[0].slice(1),
      dam: () => CAMK.dam()[0].slice(1),
      hefshet: () => [HK(45.2, F + 3.6, -46.0), HK(49.3, F + 1.7, -51.6)],   // TAMID_HEFSHET_488: the hook and the line of those who come for their limbs
      evarim: () => [V3(34, 46, 40), V3(50, 18, 32)],
      melach: () => [V3(37.8, 22.6, 34.9), V3(48.6, 19.2, 35.5)],   // SALT_STAGE_S2: from the west, a little above - the nine in their row on the ramp's lower half, the parts before them
      shema: () => CAMK.shema()[0].slice(1),
      lot34: () => CAMK.lot34()[0].slice(1),
      machta: () => [[82.5, 23.5, -46], [85.5, 15.5, -56]],   // SCAN_702 (M-017): תחילה עם הזוכה במחתה, היוצא מן הלשכה (GO_EYE)
      deshen: () => [[36, F + 17, 4], [20.5, F + 7.5, -2]],   // SCAN_702 (M-017): לשלב לא היה מבט משלו
      magrefa: () => [[78, 36, -30], [40, 18, 0]],   // LEV_COME_702 (C-031): מתוך העזרה (עד כאן ממזרח לכותלה, והשנייה הראשונה נראתה מבעד לו)
      teni: () => [[34, 26.7, -3.4], [27, 24.2, -3.4]],   // ALTAR_EAST_305; LAMPS_IN_702: תחילה עם הנכנס (GO_EYE)
      lamps2: () => [[18.6, 26.7, -0.2], [11.6, 24.2, 1.6]],   // LAMPS_IN_702
      gechalim: () => [[34, 26.7, 4.8], [27, 24.2, 5.4]],   // KETORET_702; HEI_IN_702: תחילה עם הנכנס (GO_EYE)
      ketoret: () => [[34.4, 26.9, 2.8], [27, 24.2, 3.4]],
      // BIRKAT_VIEW_209: the eye stood on the altar's top, in its fire - now in the court between the ulam and the altar, at the south
      birkat: () => [[34, 27, 20], [20, 20.5, -1]],
      haalaah: () => [V3(82, 46, 42), V3(57, 24, 8)],
      mincha: () => [V3(82, 46, 42), V3(57, 24, 8)],
      nesachim: () => [[64, 64, 48], [60, 18, 8]],
      shir: () => CAMK.shir()[0].slice(1),
      sof: () => [[150, 130, 130], [30, 16, 0]]
    };
    // a stage whose eye moves with it: keyframes [sec, pos, target] (smoothed between them), from the slide's own view at 0
    // SCAN_702 (C-038, C-039; סקר כל השלבים, 29.12.2026): שלבים שעמדו במבט אחד, רחוק או ישר מלמעלה. gzEye - בלשכת הגזית: מצפון לעיגול, מעל הראשים, אל הממונה שבפתח ואל האצבעות, והסנהדרין מימין; dz, up - כמה אחורה וגבוה
    const gzEye = (dz, up, dx, ty) => { const f = 13.5 + (SH.israelLift ? SH.israelLift() : 0), z = GZZ - GZB; return [[GZX + dx, f + up, z - dz], [GZX + 0.05, f + ty, GZZ + 0.6]]; };
    // BARKAI_HIGH_702 (סקר השלבים, 29.12.2026): הרואה עמד על גג לשכת הגזית, ממערב ללשכת בית האבן שנבנתה עליו - וכותלה עמד בינו לבין המזרח. עכשיו הוא על הגג העליון, של בית האבן: המקום הגבוה
    // ביותר שם, והמזרח פתוח לפניו. בשיטת התוספות (שבה בית האבן בחוץ) - על גג לשכת הגזית, במזרחו. ״על מקום גבוה״ (ברטנורא); איזה - בחירת מודל
    const BKP = () => { const u = SH.beitEven && SH.beitEven.mode !== "tosafot" && SH.beitEvenUpper; return u ? [90.0, u.y + 9.6, -63.2] : [88.5, Number.isFinite(SH.gazitRoofY) ? SH.gazitRoofY : 30.4, -63.2]; };
    const KT0 = 14.9;   // KETORET_702: הרגע שבו ״אוהבו או קרובו״ יצא מן ההיכל, והתמונה עוברת אל העזרה (״פרשו העם״)
    const CAMK = {
      lot1: (o) => { const v = VIEW.lot1(o); if (o !== "rambam") return [[0, v[0], v[1]], [60, v[0], v[1]]]; const A7 = gzEye(8.6, 7.8, -1.2, 1.1), B7 = gzEye(4.8, 7.4, -0.7, 0.9), C7 = gzEye(6.2, 7.2, -1.2, 1.3); return [[0, ...A7], [3.4, ...A7], [6.4, ...B7], [10.4, ...B7], [12.4, ...C7], [26, ...C7]]; },   // NUM_TAGS_800: לסדר הרמב״ם (שני הפייסות יחד בלשכת הגזית) - אל העיגול ושמות שלושה עשר הזוכים, כמו בפייס השני
      lot2: () => { const A7 = gzEye(8.6, 7.8, -1.2, 1.1), B7 = gzEye(4.8, 7.4, -0.7, 0.9), C7 = gzEye(6.2, 7.2, -1.2, 1.3); return [[0, ...A7], [6, ...A7], [9.4, ...B7], [15, ...B7], [17, ...C7], [26, ...C7]]; },
      shema: () => [[0, ...gzEye(8.6, 7.8, -1.2, 1.1)], [5, ...gzEye(8.6, 7.8, -1.2, 1.1)], [9.5, ...gzEye(5.2, 6.6, -1.6, 1.4)], [19, ...gzEye(4.6, 6.4, 0.8, 1.4)]],
      lot34: () => [[0, ...gzEye(4.6, 6.4, 0.8, 1.4)], [2.4, ...gzEye(4.8, 7.4, -0.7, 0.9)], [16, ...gzEye(5.8, 7.0, -1.2, 1.2)]],
      // ״ברקאי״: אל הרואה שעל גג לשכת הגזית, והשחר לפניו; ובתקיעות - אל השניים שבשער ניקנור
      barkai: () => { const b = BKP(), E = (dx, dy, dz) => [b[0] + dx, b[1] + dy, b[2] + dz]; return [[0, [40, 46, -60], [120, 40, -40]], [1.2, [40, 46, -60], [120, 40, -40]], [4.4, E(-11.4, 5.4, -4.2), E(8, 2.1, 2.8)], [9.1, E(-10.2, 4.7, -3.6), E(8, 2.3, 2.8)],
        [9.14, [95.3, 17.5, 4.0], [91.2, 15.8, -0.7]], [16, [95.0, 17.1, 3.6], [91.2, 15.8, -0.6]]]; },   // NIK_EYE_702 (29.12.2026): בתוך השער, לפני הכנף (עד כאן עברה העין דרך הכנף, ופיתוחיה נראו בחלל)
      // העקדה: מקרוב - האוחזים סביב הטלה שבטבעת, ואחר כך התלישה (באותו מבט של השחיטה, מעט רחוק יותר)
      akedah: () => { const [lx, lz] = LAMB_AT(), th = [lx + 0.743, lz + 0.745], q7 = SBV().cam, k = 1.3, E1 = [th[0] - 4.6, F + 4.9, th[1] + 8.4], T1 = [th[0] - 0.3, F + 1.1, th[1] - 0.9], T2 = [th[0] + q7[3], F + q7[4] + 0.1, th[1] + q7[5]], E2 = [T2[0] + (q7[0] - q7[3]) * k, F + 1.75, T2[2] + (q7[2] - q7[5]) * k];
        return [[0, E1, T1], [3.6, E1, T1], [5.6, E2, T2], [10.2, E2, T2], [13, [th[0] - 3.4, F + 3.4, th[1] + 6.0], [th[0] - 0.2, F + 1.2, th[1] - 0.5]], [16, [th[0] - 3.4, F + 3.4, th[1] + 6.0], [th[0] - 0.2, F + 1.2, th[1] - 0.5]]]; },
      // דישון המזבח הפנימי: עם הנכנס (GO_EYE), ואל גג המזבח והטני שלפניו
      inner: () => { const E1 = [-28.3, 26.4, 3.7], T1 = [-31.45, 23.45, 0.3]; return [[0, [-20, 27.6, 7], [-32.25, 24.4, 0]], [3, [-22, 27.4, 6], [-32.25, 24.4, 0]], [5.2, E1, T1], [11.4, E1, T1], [13.6, [-25.4, 27.2, 5.6], [-30.2, 23.5, 0.1]], [16, [-25.0, 27.2, 5.6], [-29.4, 23.5, 0.1]]]; },
      // LAMPS_IN_702: שני שלבי הנרות - אל המנורה, אחרי שנכנסו עם הכהן; והוצאת הטני - מן המזבח ומזרחה, עם מי שמשתחוה ופוסע לאחוריו (עד כאן יצא מן התמונה, ונשאר היכל בלי איש)
      lamps5: () => { const v = menWhole(); return [[0, v[0], v[1]], [40, v[0], v[1]]]; },
      // BACK_MEN_702: אחרי שלקח את הכוז - אל מקום ההשתחוויה, מדרום־מזרח, והמנורה משמאל; ואחר כך אחורה, עם הפוסע לאחוריו (עד כאן עמדה העין במקומה, והוא נעצר מולה ומגבעתו מילאה את התמונה)
      lamps2: () => { const v = menWhole(), B = [[-27.0, 27.4, 5.4], [-38.4, 23.0, 3.6]], C = [[-20.4, 27.6, 5.6], [-32.6, 23.2, 3.2]]; return [[0, v[0], v[1]], [14.3, v[0], v[1]], [15.7, ...B], [18.4, ...B], [21.2, ...C], [40, ...C]]; },
      teni: () => [[0, [-21.6, 27.2, 6.0], [-30.0, 23.8, 0]], [6.0, [-21.6, 27.2, 6.0], [-30.0, 23.8, 0]], [7.6, [-14.6, 27.4, 5.6], [-26.0, 23.0, -0.3]], [10.3, [-14.6, 27.4, 5.6], [-26.0, 23.0, -0.3]], [13.6, [-7.8, 27.6, 5.2], [-19.0, 23.4, -0.3]], [16, [-7.8, 27.6, 5.2], [-19.0, 23.4, -0.3]]],
      // השיר: ״ופניהם אל העם״ (הכרעת יוני 99) - ממזרח, מעזרת ישראל, אל פני הלויים; עד כאן מעל המזבח, ורובה של התמונה - ראש המזבח
      // SHIR_GATE_702 (C-039): העין באמצע פתח ניקנור, והיא פונה לאורך השורה (עד כאן נעה מצד אל צד, וכנף השער כיסתה את רוב התמונה בשליש הראשון ובשליש האחרון)
      shir: () => [[0, [92.8, 19.6, -0.9], [83.9, 16.2, -6.4]], [2, [92.8, 19.6, -0.9], [83.9, 16.2, -6.4]], [8, [93.4, 20.2, 0.2], [83.9, 16.5, 0.4]], [14, [92.8, 19.6, 0.9], [83.9, 16.2, 6.4]], [16, [92.8, 19.6, 0.9], [83.9, 16.2, 6.4]]],
      // KETORET_702: מקרוב, אל גג מזבח הזהב - הצבירה, הרידוד והפיזור. ובאמצע - ״פרשו העם״: מבחוץ, הממונה שבפתח והכהנים הפורשים מן המעלות
      gechalim: () => [[0, [-25.6, 28.4, -6.4], [-31.9, 24.2, 0]], [3.8, [-25.6, 28.4, -6.4], [-31.9, 24.2, 0]], [6.2, [-29.6, 26.7, -3.1], [-31.95, 24.05, 0.05]], [11.7, [-29.6, 26.7, -3.1], [-31.95, 24.05, 0.05]], [13.4, [-26.2, 27.2, -6.2], [-28.9, 23.3, 0.1]], [18.8, [-25.4, 27.4, -6.4], [-27.0, 23.4, 0.1]]],
      ketoret: () => [[0, [-24, 28.2, 7], [-31.6, 24.6, 0]], [4, [-24, 28.2, 7], [-31.6, 24.6, 0]], [6.4, [-34.9, 26.6, -0.7], [-31.2, 24.35, -0.75]], [10.9, [-34.9, 26.6, -0.7], [-31.2, 24.35, -0.75]], [12.6, [-33.0, 27.0, -5.6], [-28.6, 23.2, -1.2]], [KT0 - 0.08, [-33.0, 27.0, -5.6], [-28.6, 23.2, -1.2]],
        [KT0 - 0.04, [43, 29.5, 17], [24, 20.5, -5]], [KT0 + 3.7, [41, 29, 15.5], [26, 20, -7]], [KT0 + 3.74, [-30.3, 26.5, 2.7], [-32.0, 24.0, -0.05]], [KT0 + 9.0, [-30.3, 26.5, 2.7], [-32.0, 24.0, -0.05]], [KT0 + 11.0, [-26.6, 27.4, 6.0], [-29.4, 23.4, 0]], [KT0 + 17, [-25.6, 27.4, 6.2], [-27.4, 23.4, 0]]],
      // SCAN_702 (M-017): השניים עומדים לפני פתח ההיכל כל השלב - העין מתקרבת אליהם ורואה את הטני ואת הכוז שבידיהם (עד כאן מרחוק: שבעה אחוזים מגובה התמונה)
      keys: () => [[0, [42, 30.5, 17], [14, 22.6, 0]], [6, [24.5, 26.4, 8.2], [11.4, 23.7, 0]], [14, [24.5, 26.4, 8.2], [11.4, 23.7, 0]]],
      // MACHTA_VIEW_420 (the user 24.11.2026: "מחתה במזבח לא לוקח מהמערכה הולך קדימה יותר"): the one with the fire-pan - at the second pyre
      // (its coals, 40-altar.js addPyre(46, 5)), from the south-east over the altar's top; then at the silver table west of the ramp
      machta: () => { const P = A(46, 5), S = A(40, 18.2);
        return [[0, [80, 44, 50], [52, 22, 20]], [7.4, [80, 44, 50], [52, 22, 20]], [9.6, [P[0] + 8, TOP + 6.5, P[1] + 8.5], [P[0] + 0.8, TOP + 0.6, P[1] + 0.6]], [14.6, [P[0] + 8, TOP + 6.5, P[1] + 8.5], [P[0] + 0.8, TOP + 0.6, P[1] + 0.6]],
          // MACHTA_NEAR_702 (הבדיקה של כל ההדגמות, 29.12.2026): עירוי הגחלים מן הכסף אל הזהב - מקרוב, מצפון־מערב: פניו, שתי המחתות והשולחן (עד כאן מעבר לכיור, והוא מילא חצי מן התמונה)
          // (בירידתו מן המזבח - חיתוך אל השולחן: בדרך הביטה העין ברצפה)
          [16.2, [S[0] - 3.5, F + 5.4, S[1] - 4.3], [S[0] + 1.3, F + 1.6, S[1] + 1.4]], [16.9, [S[0] - 3.5, F + 5.4, S[1] - 4.3], [S[0] + 1.3, F + 1.6, S[1] + 1.4]], [18.3, [S[0] - 3.2, F + 4.6, S[1] - 2.5], [S[0] + 1.0, F + 1.25, S[1] + 0.3]], [22, [S[0] - 3.2, F + 4.6, S[1] - 2.5], [S[0] + 1.0, F + 1.25, S[1] + 0.3]]]; },
      // NIGHT_WATCH_305: with Ish Har HaBayit along the north chel, then with Ben Bavi by the west
      // (NIGHT_SIT_305: the sleepers seen beside the one who comes to them - from the west of the gate of the spark, from the south-west
      // behind the house of the kaporet; until the second draft the eye looked over the officer's back)
      // KIYOR_VIEW_S2 (the user: "צריך מהכיוון השני, לראות גם את הכיור וגם את המוכני"; the coordinator: "הכיור והמוכני גדולים וברורים, מאירים,
      // ובלי עמוד לפניהם. בזמן הקידוש רואים גם את הכהן המקדש"): from the south, between the well and the court's wall - above, while the
      // at a man's height, under the exedra's overhang (from above it hides the wheel) and east of the well (the laver comes up beside the
      // eye, not under it), west of the wall of לשכת המדיחין: the toothed wheel, the well, the laver rising and set on its base, and at the
      // kiddush the priest at its west spout. Until now from the north-west, the wheel behind its posts
      // KIYOR_EYE_430 (the scan, 25.11.2026): with the Bechorot gate at x 30 (WATER_GATE_N4) its west pier (x 24.8 - 27.4, z 61 - 65.6) held
      // the eye; since SOUTH_SMALL_430 the gate stands at x 54 and the eye is where it was approved, x 26.3
      // KIYOR_PLACE_470: the same frame wherever the laver stands - the eye a little under the demonstration's (40-altar.js mukhniDemo), first
      // on the well's mouth and the wheel, then lifted with the laver to its base
      kiyor: () => { const L = KLAY(), f = SH.flyPoints && SH.flyPoints.mukhniDemo; if (!L || !f) return [[0, [26.3, 20.4, 62.8], [20.6, 17.8, 59.4]], [40, [26.3, 20.4, 62.8], [20.2, 19.6, 56.4]]];
        const e = [f.pos[0], f.pos[1] - 3.2, f.pos[2]], t1 = [(L.P[0] + L.C[0]) / 2, L.hP + 1.8, (L.P[1] + L.C[1]) / 2], t2 = [(L.B[0] + L.C[0]) / 2, L.hB + 3.7, (L.B[1] + L.C[1]) / 2];
        return [[0, e, t1], [10.5, e, t1], [13.6, e, t2], [40, e, t2]]; },
      // NIGHT_SHOWN_700 (יוני, 21.12.2026 06:31: ״נעלם הקטע של השריפה של הבגדים״): המבטים שלאורך החיל הצפוני ובקרן הצפונית־מערבית - במקום
      // שבו החיל מוצג (WARP, כמו השומרים והדרכים שלפניהם - NWP); שני האחרונים, אל השומר שאחורי בית הכפורת, נבחרו כבר במקום המוצג (WEST_GUARD_700)
      ihb: () => { const W3 = (p) => { const q = MKW(p[0], p[2]); return [q[0], p[1], q[1]]; }, K = (t, e, l) => [t, W3(e), W3(l)];
        return [K(0, [-28, 17, -99], [-42, 1.6, -77.2]), K(2.6, [-49, 7.5, -89], [-41.2, 1.5, -76.9]), K(6.4, [-49, 7.5, -89], [-41.2, 1.5, -76.9]),
        K(11.2, [-80, 6.2, -83], [-71.3, 1.3, -76.7]), K(12.0, [-82, 4.6, -80.5], [-71.3, 1.2, -76.6]), K(18.3, [-82, 4.6, -80.5], [-71.3, 1.2, -76.6]),
        // NIGHT_SHOWN_700: השריפה - מן הצפון, מתוך החיל, קרוב: שולי הכסות שבצדו המערבי של השומר, בין השומר ובין איש הר הבית, והכסות שעל הארץ
        // לפני האבן (עד כאן מצפון־מערב, ואיש הר הבית עמד בין העין ובין האש; ועוד קודם - המשטח שלפני השער הסתיר את שניהם)
        K(19.3, [-72.2, 6.3, -81.4], [-71.9, 1.5, -75.9]), K(21.6, [-72.2, 6.1, -81.2], [-71.9, 1.5, -75.9]),   // NIGHT_HEADS_702 (29.12.2026): מעל הסורג, ורואים את השניים כולם (עד כאן נחתכו הראשים, והסורג כיסה חצי מן התמונה)
        K(22.6, [-67.8, 6.3, -81.4], [-71.4, 1.5, -76.0]), K(25.6, [-67.9, 6.0, -81.1], [-71.4, 1.5, -76.0]),   // (ואחר כך מצפון־מזרח: הכסות הבוערת לפני האבן, והשניים מימין לה)
        K(27.0, [-84, 22, -100], [-98.5, 2, -78.5]), K(29.6, [-88, 12, -93], [-98.6, 1.8, -77.4]), K(30.2, [-88, 12, -93], [-98.6, 1.8, -77.4]),
        // WEST_ROUND_701: בן בבי ממערב לגרמי המדרגות, והמבט הולך עמו לכל אורך החיל המערבי. המפתחות לפי מקומו בכל רגע (נמדד: עד כאן הוא יצא מן התמונה לשנייה)
        [32.1, [-110, 10.3, -68], [-101.5, 1.7, -54]], [33.4, [-114, 9.5, -48], [-103.4, 1.6, -35]], [34.6, [-114, 9.2, -29], [-103.3, 1.7, -17]],
        [35.6, [-113.5, 9, -13], [-103.1, 1.8, -4.5]], [36.6, [-112.5, 8.5, 3.5], [-100, 1.9, -2.5]], [37.6, [-104, 4.5, 6.4], [-99.6, 1.2, -0.4]],
        [46, [-104, 4.5, 6.4], [-99.6, 1.2, -0.4]]]; },   // WEST_GUARD_700: אל השומר במקומו החדש   // INNER_FLIGHT_603: השומר באמצע (z 0)
      // Gevini on the landing: from the north-east, then from before him when he turns to the chel
      // MOKED_NORTH_503: פניו הצפוניים של בית המוקד עשר אמות צפונה יותר (30-courts.js) - והמבטים שלפניו עמו
      gevini: () => [[0, [-2, 21, -105], [-13.5, 14.6, -89.1]], [3.0, [-8.6, 16.9, -96.4], [-15.4, 15.9, -89.0]], [6.2, [-8.6, 16.9, -96.4], [-15.4, 15.9, -89.0]],
        [7.4, [-15.0, 16.4, -98.6], [-15.5, 15.8, -89.0]], [14, [-15.0, 16.4, -98.6], [-15.5, 15.8, -89.0]]],
      // NIGHT_WATCH_305 (the user, 19.11.2026 21:24: "4. הממונה"): the officer across the chel and up the flight, then into the house
      moked: () => [[0, [16, 8.5, -104], [7, 2.4, -89]], [1.0, [16, 8.5, -104], [7, 2.4, -89]], [5.6, [5, 13, -104.5], [-6.5, 8.5, -89.2]],
        [9.2, [-8, 20.5, -103], [-18, 14.6, -89.4]], [10.6, [-8, 20.5, -103], [-18, 14.6, -89.4]], [11.6, [-10, 48, -98], [-18, 14, -76]], [12.6, [-18, 50.5, -58.6], [-18, 14, -69]], [22, [-18, 50.5, -58.6], [-18, 14, -69]]],
      // NESACHIM_BOW_209: the libation from above, then - at the bows of the song ("והשתחוו העם", Tamid 7:3) - the priests on the
      // ulam's steps bowing toward the house, from the court
      // NESECH_CLOSE_420 (the user 24.11.2026: "ניסוך מקרוב יותר שיראו את המנסך"): from 6 s - near the south-west horn, the one who pours and
      // the bowls (until now the whole stage from [64, 64, 48])
      nesachim: () => { const p = A(SFALIM_POUR[0], SFALIM_POUR[1]), E = [p[0] + 6.5, TOP + 6, p[1] + 9], T = [p[0] - 0.3, TOP + 1.4, p[1] + 0.6];
        return [[0, [64, 64, 48], [60, 18, 8]], [3.5, [64, 64, 48], [60, 18, 8]], [6.5, E, T], [19.4, E, T], [21.2, [36, 27, 26], [20, 18.5, -3]], [30, [35, 26.5, 24], [20, 18.5, -3]]]; },
      // RAMP_THROW_701 (הכרעת יוני, 23.12.2026: ״84. א״ - זורק מראש הכבש): קודם המבט הרחב, כמו שהיה; כשהכהן עולה - העין מתקרבת מדרום־מזרח, ומלמעלה (כדי שהסגן,
      // העומד לימינו של הכהן הגדול, לא יסתיר אותו), ורואים את ראש הכבש, את האיבר מעל הרווח ואת המערכה; ובסוף, בעריכה - אל המערכה. המרחק והגובה - בחירת מודל
      haalaah: () => { const E0 = V3(82, 46, 42), T0 = V3(57, 24, 8), E1 = V3(74, 35, 39), T1 = V3(58, 22.6, 18), E2 = V3(51.5, 31.5, 17), T2 = V3(59.4, 26.6, 3.4);
        // LIMBS_NEAR_702 (הבדיקה של כל ההדגמות, 29.12.2026): עשרים ושלוש שניות נראה מרחוק, והוא היה קטן. עכשיו: בפעם הראשונה העין אצל האברים שבכבש, עולה אחריו, ורואה את הזריקה מקרוב; בשנייה -
        // הדרך כולה; ובשלישית - ראש המזבח
        const P1 = V3(42.6, 24.6, 38.4), PT = V3(49.6, 20.9, 31.0), C1 = V3(49.5, 28.0, 31.5), CT = V3(57.2, 23.2, 18.5), R1 = V3(53.4, 28.6, 20.6), RT = V3(61.2, 26.4, 8.6), M1 = V3(78, 36, 41.5), MT = V3(57.4, 24.6, 25.7), R2 = V3(52.2, 28.4, 14.6), RT2 = V3(61.0, 26.2, 9.4);
        /* LIMBS_ALL_702 (29.12.2026): M1 - גם האברים שבתחתית הכבש בתמונה, וגם ראש המזבח (עד כאן יצא הנושא מן התמונה בכל פעם שירד ליטול); וכן בתחילת המנחה */ return [[0, E0, T0], [1.4, E0, T0], [4.7, P1, PT], [6.6, P1, PT], [7.8, C1, CT], [8.8, R1, RT], [10.2, R1, RT], [12.4, M1, MT], [21.7, M1, MT], [21.75, R2, RT2], [23.2, R2, RT2], [25.4, E2, T2], [30 + 4.2, E2, T2]]; },   // (PICK_PAIR_702: HA_ADD)   // ARR_REACH_701: העריכה - מדרום־מערב, מקרוב
      // MINCHA_EYE_702 (הבדיקה של כל ההדגמות, 29.12.2026): לשלב הזה לא היה מבט משלו, והעין העוקבת קפצה בין השניים העולים לבין מי שהולכים בעזרה, ופעם עמדה בכותל. עכשיו: אצל הסולת והחביתין שבכבש, אחריו בעלייתו,
      // וההנחה על האש מקרוב; ובסוף - אל המבט של ניסוך היין
      mincha: () => { const M1 = V3(78, 36, 41.5), MT = V3(57.4, 24.6, 25.7), P1 = V3(42.4, 22.8, 45.6), PT = V3(49.4, 18.9, 38.0), C1 = V3(49.8, 27.2, 33.0), CT = V3(57.4, 22.8, 20), Y1 = V3(51.6, 28.4, 12.6), YT = V3(59.3, 26.0, 4.0);
        return [[0, M1, MT], [2.4, M1, MT], [4.5, P1, PT], [5.5, P1, PT], [6.8, C1, CT], [7.8, Y1, YT], [9.0, Y1, YT], [9.05, P1, PT], [9.9, P1, PT], [11.2, C1, CT], [12.2, Y1, YT], [13.7, Y1, YT], [17, ...CAMK.nesachim()[0].slice(1)]]; },
      // NIGHT_VIEWS_209: the lamb - first from above the hall (as the hall's own eye), the slaughterer going in to the lambs' room
      // (its south-west room) and out with the lamb; when they reach the gate, a cut to the court, south-east of the gate, where it is
      // given to drink from the gold cup and examined by the torch's light (12-22.5). A cut, not a flight: every way from above the
      // hall down to the court passes through the gate's open leaves (gold, twenty amot high)
      lamb: () => [[0, [-16, 32, -58], [-21, 14, -65.5]], [9.4 + LAMB_ADD, [-16, 32, -58], [-21, 14, -65.5]],   // LAMB_WALK_701; SCAN_702 (A-049): מקרוב - השוחט ולשכת הטלאים (עד כאן מגובה שלושים אמה מעל הרצפה)
        [9.5 + LAMB_ADD, [-12.4, 19.3, -44.2], [-17.0, 16.4, -50.2]], [24 + LAMB_ADD, [-12.4, 19.3, -44.2], [-17.0, 16.4, -50.2]]],   /* STAND_BENT_700: מעט רחוק וגבוה יותר - המשקה עומד עכשיו (כפוף), וראשו בתוך התמונה */   // CUP_CLOSE_420 (the user 24.11.2026: "לא רואים את ספל הזהב"): near - the lamb, the cup and the torch (until now from [-3, 29, -37])
      patrol: () => [[0, [-18, 32, -58.8], [-18, 14.3, -69.6]], [9, [-18, 32, -58.8], [-18, 14.3, -69.6]],   // NIGHT_VIEWS_209 (the first nine seconds); SCAN_702 (M-016): קרוב יותר - הרמת הטבלה והיציאה באבוקות
        // (NIGHT_VIEWS_209: up above the hall first - straight on to the high eye, the way passed ten amot over the house's roof)
        [12, [-18, 150, -60], [-18, 15, -45]],
        [15, [8, 158, 88], [8, 14, 10]], [23, [8, 158, 88], [8, 14, 10]],   // SCAN_702 (M-016): קרוב יותר (עד כאן מגובה 210) - שתי האבוקות מקיפות את העזרה
        [27, [88.4, 19.8, 26.5], [88.4, 15.6, 18.0]], [30, [88.4, 18.6, 25.5], [88.4, 15.8, 18.3]], [34, [88.4, 18.6, 25.5], [88.4, 15.8, 18.3]]],   // SHALOM_NEAR_702 (29.12.2026): אותו מבט מבפנים, קרוב ונמוך יותר (עד כאן מגובה הכתלים, והאנשים היו קטנים בפתח)   // (SMALL_ROOMS_487: x 88.5, the chamber's middle - 87 until 4.8.6)   // CHAV_IN_420 (the user 24.11.2026: "מבט מבפנים ולא מבחוץ - לא רואים כלום"): from inside the chavitin makers' chamber (its roof open), out through its door to the meeting; until now from above the chambers' roofs
      // DAM_VIEW_501 (יוני, 9.12.2026: ״תוסיף שחיטה ממש גם בעבודת הבוקר, שרואים כמו קורבן פסח, חתך, דם״; ״בזריקה בדרום מערב, מוכני
      // מסתיר, צריך למצוא מבט חדש״): מקרוב, ממזרח לטבעת - החתך, הדם והמזרק תחתיו - עד שהמקבל קם; אחר כך הקרן המזרחית צפונית כמו
      // שהיה; בקרן המערבית דרומית ובשפיכה על היסוד הדרומי - מדרום־מערב ומלמעלה, מעל הכיור והמוכני (הם עומדים ממש ממערב לקרן)
      dam: () => { const [lx, lz] = LAMB_AT(), th = [lx + 0.743, lz + 0.745], q7 = SBV().cam, rE = [th[0] + q7[0], F + q7[1], th[1] + q7[2]], rT = [th[0] + q7[3], F + q7[4], th[1] + q7[5]], neE = [77, 27, Math.max(-50.5, D - 41)];   // (neE - ALTAR_NORTH_701: לפני הלשכות שבצפון, לא בתוכן)   // STAND_BENT_700: מן הדרום - שני העומדים הכפופים מן הצד (עד כאן מדרום־מזרח, מקרוב: השוחט העומד הסתיר)
        const [rx, rz] = RING2, SB = SBV(), nr = [V3(79, F + 5, -27), V3(72, F + 1.5, -19.5)]; void neE;   // SCAN_702 (C-030): הולכים עמו אל הקרן, ורואים את הזריקה מקרוב (עד כאן משלושים וחמש אמה)
        return [[0, rE, rT], [2.1, rE, rT], ...holEye(2.2, 3.4, "tam1", () => [[th[0] + SB.mx, th[1] + SB.mz], [th[0] + SB.mx - 0.15, th[1] + 1.3], [rx - 0.6, altN() < -12 ? altN() - 1.3 : -9.6], A(71.6, -21.4), A(72.4, -20.4)]), [6.1, ...nr], [7.8, ...nr], ...holEye(7.8, 3.2 + HOL_ADD),   // HOLACHA_701   // DAM_CLEAR_420: x 86 stood in Pinchas' chamber (in the court of Israel since CHAMBERS_EAST_N2)
          ...swEye(11.3 + HOL_ADD, 13.6 + HOL_ADD, 15.0 + HOL_ADD, 20 + HOL_ADD) /* SCAN_702 (M-018): כמו בכל הקרבנות (SW_EYE_701). עד כאן, במזבח הרגיל, הסתירה המכונה של הכיור את הכהן בשפיכה כולה */ ]; }
    };
    // KIDDUSH_VIEW_K (fix-k, 23.11.2026 - the user: "הזווית לא נכונה. אני רוצה שיראו איך הוא מקדש ממש"; the coordinator: from the side - the
    // whole figure, the tap, and the right hand flat on the back of the right foot): while he sanctifies, the eye goes to his right side -
    // out from the laver along the spout's way (he stands sideways to the spout, the laver at his left), a little before him, at his
    // bowed back's height; and back after it. In "kiyor" (S2's moving eye, KIYOR_VIEW_S2, kept before and after) from 15.2 to 20.2; in
    // "kiyor12" the priest at the west spout (s7), from 8.2 to 15.8. The distance and the height - model choices
    // KID_CLEAR_470 (the scan of 1.12.2026: with the laver in its 4.7.0 place by the ulam's steps the eye of the west spout's priest stood
    // low against the steps' edge - the stone two thirds of the picture, his hands and feet hidden): the eye stays as it was where it stands
    // over its ground (the first surface down from above it at least 1.75 under it) and its lines to his hands, his feet and his head are
    // clear of the model's solids (ctx.shared.sightHit); else the first of these that is: the same eye 2.3 over the ground under it; turned
    // round him by 25 and then 50 degrees, toward his front or his back (over the ground there too); on his other side; nearer (4 amot) -
    // his right side and its height first, as the user's framing asks. Tested once for each layout (kidEyeMemo); else as it was
    const kidEyeMemo = new Map();
    const kidEye = (q, y0, E0, T, fw, rt) => {
      const sh = SH.sightHit;
      if (!fnc(sh) || !fnc(SH.floorY)) return E0;
      const L = KLAY(), key = [q.p[0].toFixed(2), q.p[1].toFixed(2), q.yaw.toFixed(3), y0.toFixed(2), L ? L.key : "", altDz(), SH.ulamSteps && SH.ulamSteps.mode, SH.otem && SH.otem.mode].join("|");
      if (kidEyeMemo.has(key)) return kidEyeMemo.get(key).E;
      const pts = [T, [q.p[0], y0 + 0.2, q.p[1]], [q.p[0] - fw[0] * 0.1, y0 + 1.9, q.p[1] - fw[1] * 0.1]];   // his hands, his feet, his head
      const top = (E) => { const g = SH.floorY(E[0], E[1] + 8, E[2]); return isFinite(g) ? g : -Infinity; };
      const clear = (E) => pts.every((P) => { const h = sh(E, P); return h == null || h >= Math.hypot(P[0] - E[0], P[1] - E[1], P[2] - E[2]) - 0.3; });
      const ok = (E) => top(E) <= E[1] - 1.75 && clear(E);
      const lift = (E) => { const g = top([E[0], y0 + 2.3, E[2]]); return g > y0 + 0.5 && g < y0 + 5 ? [E[0], g + 2.3, E[2]] : null; };
      const v = [E0[0] - T[0], E0[2] - T[2]];
      const rot = (a, s) => [T[0] + (v[0] * Math.cos(a) - v[1] * Math.sin(a)) * s, y0 + 2.3, T[2] + (v[0] * Math.sin(a) + v[1] * Math.cos(a)) * s];
      const C = [["as is", E0], ["raised", lift(E0)]];
      for (const d of [25, -25, 50, -50]) { const E = rot((d * Math.PI) / 180, 1); C.push(["turned " + d, E], ["turned " + d + ", raised", lift(E)]); }
      C.push(["his other side", [q.p[0] - rt[0] * 5.6 + fw[0] * 0.7, y0 + 2.3, q.p[1] - rt[1] * 5.6 + fw[1] * 0.7]], ["nearer", rot(0, 4 / 5.6)]);
      let out = { how: "none clear - as it was", E: E0 };
      for (const [how, E] of C) if (E && ok(E)) { out = { how, E }; break; }
      kidEyeMemo.set(key, out);
      return out.E;
    };
    const kidSide = (i, sec0, sec1, base) => {
      const q = KID.flatSpot(i), fw = [Math.sin(q.yaw), Math.cos(q.yaw)], rt = [-Math.cos(q.yaw), Math.sin(q.yaw)], L = KLAY();
      let y0 = F;   // KIYOR_PLACE_470: the floor where he stands (on the steps, amid them or by the altar)
      if (L && typeof SH.floorY === "function") { const fy = SH.floorY(q.p[0], Math.max(F, L.hB) + 2.4, q.p[1]); if (isFinite(fy) && fy > F - 1 && fy < F + 8) y0 = fy; }
      // KIDD_LOW_486 (the user, 7.12.2026 00:22, with a picture of the reading of R. Yose: "הכתובית חוסמת"): the eye looks at his hands on his
      // feet (0.35 over the floor), not at his bowed back (1.05) - his hands and feet came out at the picture's foot, under the caption
      const T = [q.p[0] + fw[0] * 0.3, y0 + 0.35, q.p[1] + fw[1] * 0.3];
      const E = kidEye(q, y0, [q.p[0] + rt[0] * 5.6 + fw[0] * 0.7, y0 + 2.3, q.p[1] + rt[1] * 5.6 + fw[1] * 0.7], T, fw, rt);   // KID_CLEAR_470
      const K0 = base || [[0, E, T]], at = (t) => { const v = camKey(K0, t); return [t, v[0], v[1]]; };
      return K0.filter((k) => k[0] < sec0).concat([at(sec0), [sec0 + 0.8, E, T], [sec1 - 0.8, E, T], at(sec1)], K0.filter((k) => k[0] > sec1));
    };
    { const k0 = CAMK.kiyor; if (k0) CAMK.kiyor = (o) => kidSide(6, 15.2, 20.2, k0(o)); }
    // SCAN_702 (M-017): שש השניות הראשונות הראו כיור בלי איש. עכשיו העין רואה את השנים עשר רצים אליו - יוצאים מלשכת הגזית ומתחלקים משני צדי המזבח, ואחר כך לאורך מערבו - ומגיעה עמם אל
    // הכיור. (בהדגמת הקידוש העצמאית, שמתחילה כשהם כבר עומדים שם - כמו שהיה)
    { const v12 = VIEW.kiyor12, run12 = () => [[[30, F + 20, 6], [60, F, -40]], [[26, F + 18, 16], [40, F, 2]]];
      CAMK.kiyor12 = () => { const v = v12(), [a, b] = run12(); return kidSide(TM.kidd === "ryose" ? 0 : 6, 8.2, 15.8, (TM.solo ? [[0, v[0], v[1]]] : [[0, a[0], a[1]], [2.8, a[0], a[1]], [4.9, b[0], b[1]], [6.9, v[0], v[1]]]).concat([[30, v[0], v[1]]])); };
      VIEW.kiyor12 = () => (TM.solo ? v12() : run12()[0]); }   // KIDD_HELP_T_441: in R. Yose's reading the eye at the upper spout (s1 and his fellow)
    // SCAN_702 (M-002): עין שהולכת אחרי מישהו היא שורת מפתחות צפופה (כשניים בשנייה). עד כאן התרככה כל תנועה בין שני מפתחות לעצמה: העין נעצרה כמעט בכל מפתח
    // ושבה והאיצה (בהולכה של העולה: מאמה וחצי בשנייה עד עשרים ושתיים, חמש עשרה עצירות בשש שניות), והכהן רעד בתמונה. ckV - המהירות נמשכת דרך מפתח שמשני
    // צדדיו קטעים קצרים (עד 1.3 שניות), בלי לחרוג מן הדרך. בקצוות, במקום שהעין עומדת ובמפתחות הרחוקים זה מזה - אפס, כמו שהיה
    // CUT_HARD_702 (הבדיקה של עבודת הבוקר, 29.12.2026; כמו ב־50-heichal.js): שני מפתחות סמוכים (עד 0.06 שנייה) אל מקום רחוק הם חיתוך: עד חציו המבט הראשון, ומשם השני. עד כאן עברה
    // העין ביניהם שתיים־ארבע תמונות, והקיר או הגג שבדרך הבהב (״ברקאי״ - מן הגג אל שער ניקנור; הקטורת - מן ההיכל אל העזרה, ובחזרה)
    const camCut = (p, q) => q[0] - p[0] <= 0.06 && Math.hypot(q[1][0] - p[1][0], q[1][1] - p[1][1], q[1][2] - p[1][2]) > 4;
    const ckV = (K, j, c, k) => {
      const p = K[j - 1], q = K[j], r = K[j + 1]; if (!p || !r) return 0;
      const h0 = q[0] - p[0], h1 = r[0] - q[0]; if (h0 < 0.01 || h1 < 0.01 || h0 > 1.3 || h1 > 1.3 || camCut(p, q) || camCut(q, r)) return 0;
      const s0 = (q[c][k] - p[c][k]) / h0, s1 = (r[c][k] - q[c][k]) / h1;
      return s0 * s1 <= 0 ? 0 : (3 * (h0 + h1)) / ((2 * h1 + h0) / s0 + (h1 + 2 * h0) / s1);
    };
    const camKey = (K, sec) => {
      let j = 0;
      while (j < K.length - 1 && K[j + 1][0] <= sec) j++;
      if (j >= K.length - 1) {   // HOLD_DRIFT_700: אחרי המפתח האחרון (או כשיש מפתח אחד) המבט עומד - אותה תנועה עדינה, במחזור של שמונה שניות
        const e = K[K.length - 1][1], l = K[K.length - 1][2], s7 = Math.sin(Math.PI * Math.max(0, sec - K[K.length - 1][0]) / 8), w7 = s7 * s7, dx = e[0] - l[0], dy = e[1] - l[1], dz = e[2] - l[2], d = Math.hypot(dx, dy, dz);
        const th = Math.min(0.07, 0.5 / Math.max(1, d)) * w7, c7 = Math.cos(th), n7 = Math.sin(th), k7 = 1 - 0.035 * w7;
        return [[l[0] + (dx * c7 - dz * n7) * k7, l[1] + dy * k7, l[2] + (dx * n7 + dz * c7) * k7], [l[0], l[1], l[2]]];
      }
      const a = K[j], b = K[j + 1], u = smooth(clamp((sec - a[0]) / Math.max(0.01, b[0] - a[0]), 0, 1));
      if (camCut(a, b)) { const q = u < 0.5 ? a : b; return [q[1].slice(), q[2].slice()]; }   // CUT_HARD_702
      // HOLD_DRIFT_700 (יוני, 19.12.2026: ״שאין שניות פנויות שלא משתנה כלום״): מבט שעומד במקומו בין שני מפתחות זהים (2.5 שניות ויותר) אינו
      // קופא - העין מתקרבת מעט וסובבת מעט סביב מה שהיא מביטה בו, וחוזרת, ברכות (עד חצי אמה הצידה ו־3.5% קרוב יותר). בחירת מודל
      const dt7 = b[0] - a[0];
      if (dt7 >= 2.5 && Math.abs(a[1][0] - b[1][0]) + Math.abs(a[1][1] - b[1][1]) + Math.abs(a[1][2] - b[1][2]) + Math.abs(a[2][0] - b[2][0]) + Math.abs(a[2][1] - b[2][1]) + Math.abs(a[2][2] - b[2][2]) < 0.05) {
        const s7 = Math.sin(Math.PI * clamp((sec - a[0]) / dt7, 0, 1)), w7 = s7 * s7, e = a[1], l = a[2], dx = e[0] - l[0], dy = e[1] - l[1], dz = e[2] - l[2], d = Math.hypot(dx, dy, dz);
        const th = Math.min(0.07, 0.5 / Math.max(1, d)) * w7, c7 = Math.cos(th), n7 = Math.sin(th), k7 = 1 - 0.035 * w7;
        return [[l[0] + (dx * c7 - dz * n7) * k7, l[1] + dy * k7, l[2] + (dx * n7 + dz * c7) * k7], [l[0], l[1], l[2]]];
      }
      const h9 = b[0] - a[0], v9 = clamp((sec - a[0]) / Math.max(0.01, h9), 0, 1), cv = (c) => a[c].map((v, k) => lerp(v, b[c][k], u) + h9 * v9 * (1 - v9) * ((1 - v9) * ckV(K, j, c, k) - v9 * ckV(K, j + 1, c, k)));   // SCAN_702 (M-002)
      return [cv(1), cv(2)];
    };
    const tourHeld = () => { const T = SH.tour; try { return !!(T && T.state && T.state.paused); } catch (_) { return false; } };
    const viewOf = (id, o) => {
      D = altDz();
      const f = VIEW[id], v = f ? f(o) : [[150, 130, 130], [30, 16, 0]];
      return { pos: v[0].slice(), target: v[1].slice() };
    };
    const DAYS = ["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"];
    const durOf = (st, o) => ((o || TM.order) === "rambam" && st.durR) || st.dur;   // NUM_TAGS_800
    // LIMBS_ORDER_800: לשון כל שיטה, אות באות (המשנה יומא ב, ג - 107:586; הברייתא שם כה: - 107:600–601)
    const LIMB_CAP = {
      tk: "״הראש והרגל, ושתי הידים, העוקץ והרגל, והחזה והגרה, ושתי הדפנות״ (יומא ב, ג)",
      azzai: "בן עזאי: ״דרך הלוכו״ — ״הראש והרגל, החזה והגרה, ושתי ידים, ושתי דפנות, העוקץ והרגל״ (יומא כה:)",
      yose: "רבי יוסי: ״דרך הפשטו״ — ״הראש והרגל, העוקץ והרגל, ושתי דפנות, ושתי הידים, החזה והגרה״ (יומא כה:)",
      akiva: "רבי עקיבא: ״דרך ניתוחו״ — ״הראש והרגל, ושתי ידים, החזה והגרה, ושתי דפנות, והעוקץ והרגל״ (יומא כה:)",
      glili: "רבי יוסי הגלילי: ״דרך עילויו״ — ״הראש והרגל, החזה והגרה, ושתי הדפנות, והעוקץ והרגל, ושתי הידים״ (יומא כה:)" };
    const slideOf = (id, i, o) => {
      const st = DATA.stages[id], R = o === "rambam", n = TM.list(o).length;
      const verses = st.v.map((x) => [0, x.w, x.lbl]);
      if (R) for (const x of st.vr || []) verses.push([0, x.w, x.lbl]);
      const text = st.lamps ? st.lamps[TM.lamps] || st.text : st.text;
      if (id === "shir") {
        const d = new Date().getDay();
        verses.splice(0, verses.length, [0, DATA.shir[d] || DATA.shir[0], "תמיד ז, ד — " + (d === 6 ? "השיר של שבת" : "השיר של יום " + DAYS[d])]);
      }
      const caps = (st.capsG && TM.shalom === "gemara" ? st.capsG : R && st.capsR ? st.capsR : st.caps).map(([t, c]) => ({ t, text: c }));   // NIGHT_WATCH_305: capsG
      // LAMPS_CAP_300 (the user, 18.11.2026, "א+ג": the lamp he fixes as it was, and a caption): in the Rambam's reading all seven lamps
      // burn at the second dressing - at the first he lit the five ("והדלקת הנרות היא הטבתם", Temidin 3) - the caption says so at the
      // stage's start, and the Mishnah's first words follow at 3.6 (he reaches the menorah at 4.6)
      // LAMP_WEST_700: ברש״י שבמנחות - גרסת הגמרא (תמיד לג., 138 שורה 206) בראש השלב
      if ((id === "lamps5" || id === "lamps2") && TM.lamps === "rashiMen" && caps.length) { caps[0].t = Math.max(caps[0].t, 3.6); caps.unshift({ t: 0, text: "כגרסת הגמרא (תמיד לג.): ״נכנס ומצא שתי נרות מערביים דולקין״" }); }
      if (id === "lamps2" && TM.lamps === "rambam" && caps.length) { caps[0].t = Math.max(caps[0].t, 3.6); caps.unshift({ t: 0, text: "כרמב״ם: בהטבה הראשונה הדליק את החמישה, ולכן כל השבעה דולקים" }); }
      { const q = TM.limb || "tk", put = (t, w) => { caps.push({ t, text: w }); caps.sort((x, y) => x.t - y.t); };   // LIMBS_ORDER_800
        if (id === "lot2") { for (const c of caps) if (c.t === 20) c.t = 25.2; put(17.4, LIMB_CAP[q]); }
        else if (q !== "tk" && id === "evarim") put(4.2, LIMB_CAP[q]);
        else if (q !== "tk" && id === "haalaah") put(5.2, LIMB_CAP[q]);
        else if (R && id === "lot1") put(13, LIMB_CAP[q]); }
      return { kind: "tamid", part: 0, id, order: o, title: st.title, sub: (R ? "סדר הרמב״ם" : "סדר אביי") + " · שלב " + (i + 1) + " מתוך " + n,
        text, refs: st.refs, verses, go: [viewOf(id, o)], anim: "tamid", stage: i, caps, dur: durOf(st, o) };
    };
    // ---------------------------------------------------------------- the world (built on its first use)
    let W = null;
    // PERF_800: buildWorld הוא מחולל. ensure() בונה עד הסוף (כמו תמיד); TM.prepStep(ms) בונה מנה של עד ms אלפיות, ← true כשהעולם בנוי. מנה שהתחילה
    // נמשכת מאותו מקום, גם כש־ensure() נקראת באמצע
    let Wgen = null, Wn = 0;
    const ensure = () => { if (!W) { if (!Wgen) Wgen = buildWorld(); let r = Wgen.next(); while (!r.done) r = Wgen.next(); W = r.value; Wgen = null; applyGarb(); } return W; };
    const ensureStep = (ms) => { if (W) return true; if (!Wgen) Wgen = buildWorld(); const t0 = performance.now(); let t1 = t0; for (;;) { const r = Wgen.next(), n1 = performance.now(); if (n1 - t1 > 25 && window.__tmSliceLog) window.__tmSliceLog.push(["tamid", Wn, Wn + 1, Math.round(n1 - t1)]); t1 = n1; Wn++; if (r.done) { W = r.value; Wgen = null; applyGarb(); return true; } if (performance.now() - t0 > (ms || 12)) return false; } };
    TM.prepStep = ensureStep; SH.demoPrep = ensureStep;   // PERF_800: 70-ui.js (לפני הדגמה) ו־90-entry.js (בזמן פנוי אחרי הטעינה)
    // SPECIAL_ITEMS_503 (יוני, 14.12.2026: ״נעשה תפריט שמכיל את כל הפריטים שיש בה תמיד בעבודת הבוקר... דברים מיוחדים. תעשה להם תפריט.
    // ולראות אותם מקרוב, מבט אחד. כמו מה שעשית כלי המקדש בב1״): עמדת תצוגה - העתקים של כלי ההדגמה (מן העולם שלה, W.props) על שולחן אבן
    // בהר הבית, דרומית לעזרות; כל כלי - מקום בתפריט (70-ui.slots.js, ״כלי עבודת הבוקר — אחד אחד״) ומבט מקרוב. מקום העמדה, השולחן, סדר
    // הכלים ומרחקיהם - בחירות מודל: ״המוצג כאן להמחשה בלבד״, לא מקומם ולא גודלם ביחס לבניין. הלשונות - אות באות מן הספרייה (תמיד 88,
    // מידות 89, ערכין 134)
    //@@include kel-kit
    //@@include ash-kit
    // EXH_APART_700 (יוני, 17.12.2026 16:53: ״כל הכלים בתצוגת יחיד נכנסו אחד בתוך השני וצריך להרחיקם האחד מן השני״): מרחק 6.4 (היה 5.2),
    // וכל כלי עד 3.6 אמות לרוחב (היה 4.4) - בין כלי לכלי לפחות 2.8 אמות (היו 0.8)
    const EXH_AT = [104, 0, 150], EXH_SP = 6.4, EXH_H = 0.9, EXH_W = 3.6;   // EXH_BIG_603: מרחק 5.2 ושולחן נמוך (עד 6.0.2: 3.4 ו־1.6) - לכלים המוגדלים
    const EXH_LIST = [
      // SPECIAL_ITEMS_503 (יוני, 14.12.2026: ״למה אין מחתות, מזרקים, ועוד כלים שכבר נמצאים בשימוש״): כל כלי שבהדגמות, לא רק מה שנזכר
      // בשמו במסכת תמיד - כסדר השימוש בהם; כלי של הדגמה אחרת (בזיכי הפסח, צלוחית הניסוך, הקלתות והסל) - make: אותה הצורה שבהדגמה שלו
      { k: "stick", name: "מקלו של איש הר הבית", ids: ["stick"], lay: true, text: "״איש הר הבית היה מחזר על כל משמר ומשמר, ואבוקות דולקין לפניו... נכר שהוא ישן, חובטו במקלו״ (מידות א, ב).", refs: [["משנה מדות א, ב", { book: 89, index: 3 }]] },
      // (יוני, 14.12.2026: ״תכניס את הפקיע אם יש משהו כזה״ - בהדגמה ביד בן בבי; כפירושו הראשון של הברטנורא - רצועה להלקות)
      // PAKIA_TWO_800 (יוני, 29.12.2026: ״תוסיף פקיע גם לשיטה השניה״): alt - הפתילות, לפי הירושלמי; TM.pakia (setPakia; השורה sh_pakia שבתפריט ובכרטיס)
      { k: "pakia", name: "הפקיע", make: "whip", alt: () => [tm_wicksSet()], text: "״בן בבי על הפקיע״ (שקלים ה, א). הברטנורא מביא שני פירושים. האחד, כבבלי: ״להלקות הכהנים והלוים שנמצאו ישנים על משמרותיהם, שהיו שומרים את המקדש בלילה״. והשני: ״ובירושלמי מפרש, הפקיע, הפתילות של מנורה ושל בית השואבה״.\nבמודל — שניהם, לפי המתג.", refs: [["משנה שקלים ה, א", { book: 54, index: 31 }], ["ברטנורא שקלים ה, א", { book: 593, index: 182 }], ["יומא כג.", { book: 107, index: 523 }], ["רש״י יומא כג.", { book: 2157, index: 800 }], ["ירושלמי שקלים ה, א", { book: 154, index: 148 }], ["קרבן העדה שקלים ה, א", { book: 1446, index: 868 }], ["פני משה שקלים ה, א", { book: 1807, index: 546 }]] },
      { k: "tools", name: "המגרפות והצנורות", ids: ["tool1", "tool2"], kit: "tools", text: "״נטלו את המגרפות ואת הצנורות ועלו לראש המזבח״ (תמיד ב, א). צורתם — כרש״י (שמות כז, ג): ״מגרפות שנוטלים בהם הדשן, והן כמין כסוי הקדרה של מתכת דק ולו בית יד״; ״ומזלגתיו. כמין אנקליות כפופים... ובלשון חכמים צנוריות״.", refs: [["משנה תמיד ב, א", { book: 88, index: 7 }], ["רש״י שמות כז, ג — ״ויעיו״", { book: 3692, index: 1904 }], ["רש״י שמות כז, ג — ״ומזלגתיו״", { book: 3692, index: 1906 }]] },
      { k: "knife", name: "הסכין", ids: ["knife"], lay: true, text: "״נטל את הסכין והפריש את הראה מן הכבד, ואצבע הכבד מן הכבד״ (תמיד ד, ג). צורתה — בחירת מודל.", refs: [["משנה תמיד ד, ג", { book: 88, index: 25 }]] },
      { k: "mizrak", name: "המזרק", ids: ["mizrak"], hold: "ring", text: "בו קיבל את הדם: ״שחט השוחט, וקבל המקבל. בא לו לקרן מזרחית צפונית, ונותן מזרחה צפונה״ (תמיד ד, א). רש״י (שמות כז, ג): ״ומזרקתיו. לקבל בהם דם הזבחים״.", refs: [["משנה תמיד ד, א", { book: 88, index: 23 }], ["רש״י שמות כז, ג", { book: 3692, index: 1905 }]] },
      { k: "bazichin", name: "בזיכי הכסף ובזיכי הזהב", ids: ["mizrak", "mizrak"], hold: "ring", tint: ["silver", "gold"], text: "בפסח: ״הכהנים עומדים שורות שורות, ובידיהם בזיכי כסף ובזיכי זהב. שורה שכלה כסף כסף, ושורה שכלה זהב זהב. לא היו מערבין. ולא היו לבזיכין שולים, שמא יניחום ויקרש הדם״ (פסחים ה, ה).", refs: [["משנה פסחים ה, ה", { book: 53, index: 42 }]] },
      { k: "kuz", name: "הכוז", ids: ["kuz"], rot: -Math.PI / 2, text: "״והכוז דומה לקיתון גדול של זהב״ (תמיד ג, ו). בו הוציא המדשן את דשן המנורה: ״והניח את הכוז על מעלה שניה״ (ג, ט); ״נטל את הכוז ממעלה שניה, והשתחוה ויצא״ (ו, א).", refs: [["משנה תמיד ג, ו", { book: 88, index: 18 }], ["משנה תמיד ג, ט", { book: 88, index: 21 }], ["משנה תמיד ו, א", { book: 88, index: 34 }]] },
      { k: "teni", name: "הטני", ids: ["teni"], text: "״הטני דומה לתרקב גדול של זהב, מחזיק קבין וחצי״ (תמיד ג, ו). בו דישן את מזבח הפנימי: ״נכנס ונטל הטני והניחו לפניו, והיה חופן ונותן לתוכו״ (ג, ט).", refs: [["משנה תמיד ג, ו", { book: 88, index: 18 }], ["משנה תמיד ג, ט", { book: 88, index: 21 }]] },
      { k: "keys", name: "המפתחות", ids: ["keys"], flat: true, text: "מפתחות העזרה: ״וטבלא של שיש וטבעת היתה קבועה בה, ושלשלת שהמפתחות היו תלויות בה. הגיע זמן הנעילה, הגביה את הטבלא בטבעת ונטל את המפתחות מן השלשלת״ (מידות א, ט). ובהיכל: ״ושני מפתחות, אחד יורד לאמת השחי ואחד פותח כיון״ (תמיד ג, ו).", refs: [["משנה מדות א, ט", { book: 89, index: 10 }], ["משנה תמיד ג, ו", { book: 88, index: 18 }]] },
      { k: "cup", name: "הכוס של זהב", ids: ["cup"], text: "״נכנסו ללשכת הכלים, והוציאו משם תשעים ושלשה כלי כסף וכלי זהב. השקו את התמיד בכוס של זהב״ (תמיד ג, ד).", refs: [["משנה תמיד ג, ד", { book: 88, index: 16 }]] },
      { k: "machta", name: "מחתת הכסף ומחתת הזהב", ids: ["machtaS", "machtaG"], text: "״מי שזכה במחתה, נטל מחתת הכסף, ועלה לראש המזבח, ופנה את הגחלים הילך והילך וחתה. ירד וערן לתוך של זהב״ (תמיד ה, ה).", refs: [["משנה תמיד ה, ה", { book: 88, index: 31 }], ["משנה תמיד ו, ב", { book: 88, index: 35 }]] },
      { k: "kaf", name: "הכף והבזך", ids: ["kaf", "bazach"], text: "״מי שזכה בקטרת, היה נוטל את הכף. והכף דומה לתרקב גדול של זהב, מחזיק שלשת קבים, והבזך היה בתוכו, מלא וגדוש קטרת. וכסוי היה לו, וכמין מטוטלת היה עליו מלמעלן״ (תמיד ה, ד). ״היה נוטל את הבזך מתוך הכף ונותנו לאוהבו או לקרובו״ (ו, ג). כאן שניהם זה לצד זה, שייראו.", refs: [["משנה תמיד ה, ד", { book: 88, index: 30 }], ["משנה תמיד ו, ג", { book: 88, index: 36 }]] },
      { k: "magrefa", name: "המגריפה", ids: ["magrefa"], rot: -0.85 /* MAGREFA_HANDLE_700 (סריקת 18.12.2026, ממצא 26: קת המגריפה אינה נראית בתצוגת הכלים): ב־-0.55 הקת הוסתרה מאחורי התיבה; ב־-0.85 הנקבים עדיין אל המבט, והקת יוצאת מאחוריה לצד */,   /* MAGREFA_FACE_700 (יוני, 18.12.2026 00:48: ״תסתכל, איך נראית מגרפה בהדגמת הבוקר ותתאים לפי זה״): כבהדגמה - עשרת הנקבים פונים אל המבט (עד כאן -1.1: הנקבים הצידה, ונראתה קופסה ריקה), והקת נראית מן הצד */ text: "״הגיעו בין האולם ולמזבח, נטל אחד את המגרפה וזורקה בין האולם ולמזבח. אין אדם שומע קול חברו בירושלים מקול המגרפה״ (תמיד ה, ו). צורתה — שתי הלשונות שבערכין יא. (שמואל והברייתא), במתג ״המגריפה״.", refs: [["משנה תמיד ה, ו", { book: 88, index: 32 }], ["ערכין יא.", { book: 134, index: 342 }], ["רש״י ערכין יא.", { book: 2190, index: 390 }]] },
      { k: "tru", name: "שתי החצוצרות", ids: ["tru1", "tru2"], rot: Math.PI / 2, stack: 0.5, text: "״ושני כהנים עומדים על שלחן החלבים ושתי חצוצרות של כסף בידם, תקעו והריעו ותקעו״ (תמיד ז, ג).", refs: [["משנה תמיד ז, ג", { book: 88, index: 40 }]] },
      { k: "flags", name: "הסודרים", ids: ["flags"], flat: true, text: "״הסגן עומד על הקרן והסודרים בידו״; ״שחה לנסך, והניף הסגן בסודרין״ (תמיד ז, ג).", refs: [["משנה תמיד ז, ג", { book: 88, index: 40 }]] },
      { k: "cym", name: "הצלצל", ids: ["cymL", "cymR"], rot: Math.PI / 2, hold: "rack", text: "״והקיש בן ארזא בצלצל, ודברו הלוים בשיר״ (תמיד ז, ג).", refs: [["משנה תמיד ז, ג", { book: 88, index: 40 }]] },
      { k: "wine", name: "כלי היין לנסך", ids: ["p9"], text: "״נתנו לו יין לנסך, הסגן עומד על הקרן והסודרים בידו״ (תמיד ז, ג). צורתו — בחירת מודל.", refs: [["משנה תמיד ז, ג", { book: 88, index: 40 }]] },
      { k: "nevel", name: "הנבל", ids: ["nevel1"], text: "״הודו לה׳ בכנור בנבל עשור״ (ערכין יג:), ורש״י: ״בנבל עשור - של עשר נימין״.", refs: [["ערכין יג:", { book: 134, index: 440 }], ["רש״י ערכין יג:", { book: 2190, index: 507 }]] },
      { k: "tzlochit", name: "צלוחית של זהב", make: "tzlochit", text: "בניסוך המים בחג: ״נסוך המים כיצד. צלוחית של זהב מחזקת שלשת לגים היה ממלא מן השלוח״ (סוכה ד, ט). צורתה — בחירת מודל, כמו בהדגמת שמחת בית השואבה.", refs: [["משנה סוכה ד, ט", { book: 56, index: 48 }]] },
      { k: "kaltot", name: "קלתות הכסף והזהב, וסל הנצרים", make: "baskets", text: "בביכורים: ״העשירים מביאים בכוריהם בקלתות של כסף ושל זהב, והעניים מביאין אותם בסלי נצרים של ערבה קלופה, והסלים והבכורים נתנין לכהנים״ (ביכורים ג, ח).", refs: [["משנה ביכורים ג, ח", { book: 50, index: 33 }]] },
      { k: "kinor", name: "הכינור", ids: ["lyre1"], text: "״רבי יהודה אומר: כנור של מקדש של שבעת נימין היה, שנאמר: ׳שבע שמחות פניך׳״ (ערכין יג:).", refs: [["ערכין יג:", { book: 134, index: 437 }]] }
    ];
    // (למצגת: ctx.shared.tamidExhibit - תכונה שהמצגת מדליקה בשקופית, 75-tour.js featureOf)
    ctx2.shared.tamidExhibit = { get on() { return EXH.on; }, set: (v) => EXH.set(v) };
    // EXH_LABELS_503 (יוני, 14.12.2026: ״יש תוויות על כל הכלים בשתי הבתים?״): תווית לכל כלי בעמדה - בשכבה tamidExhibit (קבוצה ריקה שגלויה
    // רק כשהעמדה דולקת); מקומן במספרי הבית, כמו המבט (WARP - כמו שאר התוויות)
    const EXH_LAYER = new Group(); EXH_LAYER.name = "tamidExhibitLayer"; EXH_LAYER.visible = false; ctx2.scene.add(EXH_LAYER); ctx2.layers.tamidExhibit = EXH_LAYER;
    const exhPos = (i) => [EXH_AT[0] + i * EXH_SP, EXH_AT[1] + EXH_H, EXH_AT[2]];
    // EXH_CENTER_702 (C-019, C-021, הסריקה הכללית): העמדה כולה זזה כגוף אחד, והמבטים והתוויות מועברים כל אחד לפי מקומו (WARP) - ולכן המבט זז פעמיים, ותוויות שני הכלים האחרונים (״קלתות״,
    // ״הכינור״) עמדו חמש אמות מן הכלי. exhUn - מן המקום המוצג אל מספרי הבית שמהם הוא נוצר (בחיפוש חוצה: ההזזה אינה אחידה, אבל עולה תמיד)
    const exhUn = (q) => {
      const h = q.slice();
      if (typeof WARP === "undefined" || !WARP.on) return h;
      for (const ax of [0, 2]) { let lo = q[ax] - 12, hi = q[ax] + 12; for (let i = 0; i < 40; i++) { h[ax] = (lo + hi) / 2; if (h[ax] + WARP.d(h[0], h[2])[ax ? 1 : 0] < q[ax]) lo = h[ax]; else hi = h[ax]; } }
      return h;
    };
    { const c = [EXH_AT[0] + (EXH_LIST.length - 1) * EXH_SP / 2, EXH_AT[1], EXH_AT[2]]; let o = [0, 0]; try { const q = WARP.p(c); o = [q[0] - c[0], q[2] - c[2]]; } catch (_) {}   // הזזת העמדה, כמו ב־build
      EXH_LIST.forEach((e, i) => { const p = exhPos(i), q = exhUn([p[0] + o[0], p[1] + 3.9, p[2] + o[1] - 0.6]); ctx2.labels.push({ text: e.name, x: q[0], y: q[1], z: q[2], size: 1.0, layer: "tamidExhibit" }); }); }
    const EXH = {
      g: null, on: false, list: EXH_LIST,
      // (במספרי הבית: התפריט מעביר את המבט דרך WARP, והעמדה נבנית במקומות שאחרי WARP.p - שניהם נפגשים)
      // EXH_FLY_700 (יוני, 17.12.2026: ״במקל מופיע הסירות... במגרפה מופיע הסכין״): המבט כוון אל exhPos(i), בלי ההזזה של העמדה כולה
      // (WARP - g.position) ובלי מרכז הכלים עצמם; עכשיו - אל מרכז הכלים כפי שהם עומדים (centers, נמדד בבנייה), וגובה המבט לפי גובהם
      centers: {},
      // EXH_CENTER_702: המקומות שלמטה (flyShown) נמדדים כפי שהם מוצגים, והטיסה (90-entry.js flyTo) מעבירה כל מבט דרך WARP.p - ולכן הוא עמד 2.5 אמות מזרחה מן הכלי, ברווח שבינו ובין
      // הכלי הבא, ובכלי האחרון 7.5, מחוץ לתמונה
      fly(k) { const f = this.flyShown(k); return { pos: exhUn(f.pos), target: exhUn(f.target) }; },
      flyShown(k) {
        const C = this.centers[k === "pakia" && TM.pakia === "yerushalmi" ? "pakiaAlt" : k];
        if (C && k === "pakia") return { pos: [C.x, C.top + 2.75, C.z + 2.7], target: [C.x, C.y, C.z + 0.1] };   // PAKIA_TWO_800
        if (C && C.h < 0.75) return { pos: [C.x, C.top + 3.7, C.z + 3.5], target: [C.x, C.y, C.z + 0.1] };   // EXH_LOW_702: כלי שמונח שטוח (המקל, הפקיע, המפתחות, הסכין) - המבט מלמעלה ומקרוב, אחרת רואים רק את צדו הדק
        if (C) return { pos: [C.x, C.top + 2.2, C.z + 6.0], target: [C.x, C.y, C.z] };   // (EXH_APART_700: קרוב יותר - הכלים עד 3.6 לרוחב, לא 4.4)
        // (before the stand is built - not built here, it builds the whole morning world: the same WARP shift as build())
        const cx = EXH_AT[0] + (EXH_LIST.length - 1) * EXH_SP / 2; let o = { x: 0, z: 0 };
        try { const q = WARP.p([cx, EXH_AT[1], EXH_AT[2]]); o = { x: q[0] - cx, z: q[2] - EXH_AT[2] }; } catch (_) {}
        if (this.g) o = this.g.position;
        const i = Math.max(0, EXH_LIST.findIndex((e) => e.k === k)), p = exhPos(i);
        return { pos: [p[0] + o.x, p[1] + 3.4, p[2] + o.z + 7.6], target: [p[0] + o.x, p[1] + 1.3, p[2] + o.z] };
      },
      sync() { if (!this.g) return; const y = TM.pakia === "yerushalmi"; this.g.traverse((o) => { if (o.name === "magrefaReeds") o.visible = TM.magr === "shmuel"; if (o.name === "exhPakia") o.visible = !y; if (o.name === "exhPakiaAlt") o.visible = y; }); },
      build() {
        if (this.g) return this.g;
        const w = ensure(), g = new Group(); g.name = "tamidExhibit"; g.visible = false; g.userData.noWarp = true;
        const stone = new MeshStandardMaterial({ color: 0xd2c8b4, roughness: 0.85 }), cloth = new MeshStandardMaterial({ color: 0x5a2230, roughness: 0.95 });
        const L = EXH_LIST.length * EXH_SP + 1.2, cx = EXH_AT[0] + (EXH_LIST.length - 1) * EXH_SP / 2;
        const wp = (q) => { try { return WARP.p(q); } catch (_) { return q; } }, c0 = wp([cx, EXH_AT[1], EXH_AT[2]]), dx0 = c0[0] - cx, dz0 = c0[2] - EXH_AT[2];   // WARP: העמדה כולה במקום אחד אחרי ההזזה
        g.position.set(dx0, 0, dz0);
        // EXH_TABLE_702 (יוני, 28.12.2026: ״אני רוצה עוד!״): לוח ששפתו מכוירת, רגליים עם בסיס וכותרת, ומפה ארוגה ששוליה מעוטרים (עד כאן - תיבות ופס של צבע אחד). המידות - כמו שהיו
        const top = new Mesh(tm_vkBox(L, 4.6, 0.05, [[0.07, 0], [0.03, 0.03], [0.03, 0.07], [0, 0.1], [0, 0.18], [0.03, 0.22]], { top: true, bot: true, k: 3 }), stone); top.position.set(cx, EXH_AT[1] + EXH_H - 0.22, EXH_AT[2]); g.add(top);
        { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const x = cv.getContext("2d"); x.fillStyle = "#5f2131"; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 256; i += 2) { x.fillStyle = i % 4 ? "rgba(255,220,200,.05)" : "rgba(20,0,8,.14)"; x.fillRect(0, i, 256, 1); x.fillRect(i, 0, 1, 256); }
          const zig = (y, s) => { x.strokeStyle = "#c79a4a"; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= 8; i++) x.lineTo(i * 32, y + (i % 2 ? s : -s)); x.stroke(); x.fillStyle = "#c79a4a"; for (let i = 0; i < 8; i++) { x.beginPath(); x.arc(i * 32 + 16, y, 3, 0, 7); x.fill(); } }; for (const y of [10, 34, 222, 246]) { x.fillStyle = "#c79a4a"; x.fillRect(0, y - 2, 256, 4); } zig(22, 6); zig(234, 6);
          x.strokeStyle = "rgba(199,154,74,.34)"; x.lineWidth = 2; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const u = 32 + i * 64, v = 74 + j * 54; x.beginPath(); x.moveTo(u, v - 13); x.lineTo(u + 13, v); x.lineTo(u, v + 13); x.lineTo(u - 13, v); x.closePath(); x.stroke(); }
          const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.wrapS = RepeatWrapping; t.repeat.set((L - 0.4) / 3.6, 1); t.anisotropy = 8; cloth.map = t; cloth.color.setHex(0xffffff); }
        const runner = new Mesh(new PlaneGeometry(L - 0.4, 3.6).rotateX(-Math.PI / 2), cloth); runner.position.set(cx, EXH_AT[1] + EXH_H + 0.018, EXH_AT[2]); runner.receiveShadow = true; g.add(runner);
        { const lh = EXH_H - 0.22, lg = tm_vkBox(0.62, 4.1, 0.03, [[0, 0], [0, 0.1], [0.05, 0.15], [0.06, 0.2], [0.06, lh - 0.18], [0.05, lh - 0.13], [0, lh - 0.08], [0, lh]], { k: 2 }); for (const dx of [-L / 2 + 0.6, -L / 6, L / 6, L / 2 - 0.6]) { const leg = new Mesh(lg, stone); leg.position.set(cx + dx, EXH_AT[1], EXH_AT[2]); g.add(leg); } }
        const b = new Box3(), c = new Vector3();
        EXH_LIST.forEach((e, i) => {
          const p = exhPos(i);
          const silverM = tm_silver(), goldM = tm_vgold(ctx2.M && ctx2.M.gold);   // SILVER_SEEN_702
          // make: כלי של הדגמה אחרת - אותן הצורות שבה (57-add208.js: jugGeo של ״צלוחית של זהב״; basketG ושפת הסל LIP של הביכורים, וחומרי WMt)
          const made = () => {
            if (e.make === "whip") { const q = w.props.pakia.o.children; const st = q[1].material.clone(); st.color.setHex(0x9c6b42); return [tm_whipLaid(q[0].material, st)]; }   // PAKIA_TWO_800: מונח על השולחן (עד כאן נטתה הרצועה למעלה, באוויר)
            if (e.make === "tzlochit") return [new Mesh(tm_goldFlaskG(), tm_vgold(ctx2.M && ctx2.M.gold))];
            // KALTOT_WEAVE_503 (יוני: ״מזה?״ - בלי פירות נראו כקערות): קלוע - צלעות עומדות ושלוש חגורות סביב (״קפות מצפות כסף וזהב״ - הברטנורא;
            // ״סלי נצרים של ערבה קלופה״), ובתוכם ערמת פירות משבעת המינים: ענבים, תאנים ורמונים. הקליעה והפירות - בחירות מודל
// WICKER_702, FRUIT_KIT_702: סל קלוע ממש והפירות של הביכורים (עד כאן צלעות וטבעות על קערה, וכדורים). של כסף ושל זהב - ״קפות מצפות״, קלועות גם הן
            if (e.make === "baskets") return [tm_silver({ side: DoubleSide }), tm_vgold(ctx2.M && ctx2.M.gold, { side: DoubleSide }), tm_wickerMat()].map((m, bi) => { const B = new Group(), FK = tm_fruits();
              m.vertexColors = true;
              B.add(new Mesh(tm_vkBasket([[0.22, 0], [0.3, 0.12], [0.34, 0.3], [0.36, 0.34]], { n: 28, rows: 11, k: 4, amp: 0.0105, rim: { R: 0.385, y: 0.335, r: 0.026 } }), m));
              B.add(new Mesh(tm_leafBedG(0.288), tm_leafBedM()));   // BASKET_BED_702
              const F7 = { pom: FK.pom(0.08, 0xb3262c), fig: FK.fig(1.05, 0x4a2147, 0x7c6a3e), figG: FK.fig(1, 0x6c7a34, 0x9aa858), gr: FK.grapes(0.0185, 7, 0x3a1c48, 11 + bi), grG: FK.grapes(0.018, 6, 0x9fae4c, 37 + bi) }, put = (k, x, y, z, rx, ry, rz) => { const f = new Mesh(F7[k], FK.mat); f.position.set(x, y, z); f.rotation.set(rx, ry, rz); B.add(f); };
              const V7 = new Group(); V7.rotation.y = bi * 1.9;
              for (const q of [["pom", 0.12, 0.37, 0.06, -0.15, 0.3, 0.3], ["pom", -0.06, 0.375, -0.11, 0.2, 1.1, -0.2], ["pom", -0.15, 0.35, 0.13, 0.4, 2, 0.1], ["fig", 0.17, 0.34, -0.12, 0.3, 0, 0.2], ["figG", -0.2, 0.34, -0.02, -0.3, 1, 0.3], ["fig", 0.02, 0.39, 0.04, -0.2, 2, 0.1], ["figG", 0.05, 0.35, 0.22, 0.5, 0.4, -0.2], ["gr", 0.05, 0.4, -0.16, 1.45, 0, 0.4], ["grG", -0.13, 0.385, 0.02, 1.5, 0.6, -0.9], ["gr", 0.2, 0.35, 0.02, 1.35, 0, 1.6]]) { put(...q); V7.add(B.children[B.children.length - 1]); }
              B.add(V7);
              return B; });
            return [];
          };
          // KEL_KIT_603 (יוני, 14.12.2026: ״הכלים של בית ראשון נראים אמיתיים... בבית שני נראים זבל״; 18: ״כן... תעשה את זה בכל הבית״):
          // kit - כלי שצורתו כבעמדת כלי המקדש של בית ראשון (shared/frag/kel-kit.js): היעה והמזלג - כרש״י (שמות כז, ג), כמו שם
          const kitOf = () => {
            const cu = tm_copper(0xb4602c, 0.3, { metalness: 0.85 }); cu.side = DoubleSide;
            if (e.kit === "tools") { const a = new Group(), z = new Group(); kel_yaa(a, cu); kel_mazleg(z, cu); return [a, z]; }
            return [];
          };
          const objs0 = e.kit ? kitOf() : e.make ? made() : e.ids.map((id) => { const P0 = w.props[id]; return P0 && P0.o ? P0.o.clone(true) : null; });
          for (const [objs, alt] of e.alt ? [[objs0, false], [e.alt(), true]] : [[objs0, false]]) {   // PAKIA_TWO_800: שתי צורות באותו מקום, ורק אחת מהן נראית (sync)
          // EXH_BIG_603: כל כלי מוגדל, כבעמדה של בית ראשון - כל הכלים שבמקום אחד יחד, עד EXH_W (עכשיו 3.6) לרוחב ו־3.2 לגובה, ולא פחות
          // מגודלם (עד 6.0.2 בגודלם בהדגמה, על שולחן גבוה - קטנים מאוד מן המבט). ההגדלה - בחירת מודל: ״להמחשה בלבד״
          const ig = new Group(), bb = new Box3();
          let cur = 0;
          objs.forEach((o, j) => {
            if (!o) return;
            if (e.tint && e.tint[j]) { const tm = e.tint[j] === "gold" ? goldM : silverM; o.traverse((q) => { if (q.isMesh && q.material && q.material.color && q.material.color.r + q.material.color.g + q.material.color.b > 1.2) q.material = tm; }); }
            // DoubleSide: כף המגרפה (כיפה דקה) נראתה רק מצד אחד - ומן המבט לא נראתה כלל
            o.traverse((q) => { if (q.isMesh && q.material && !Array.isArray(q.material) && q.material.side !== DoubleSide) { q.material = q.material.clone(); q.material.side = DoubleSide; } });
            // rot: סיבוב סביב האנך, שיראו את הכלי מן המבט; flat: שוכב (הסודר); lay: מונח לאורכו (הסכין); stack: זה מאחורי זה (החצוצרות)
            o.visible = true; o.position.set(0, 0, 0); o.scale.set(1, 1, 1);
            o.rotation.set(e.flat ? -Math.PI / 2 : 0, e.rot || 0, e.lay && !alt ? Math.PI / 2 : 0, "YXZ");
            o.updateMatrixWorld(true);
            b.setFromObject(o); b.getCenter(c);
            const sz = b.max.clone().sub(b.min), gap = 0.12 * Math.max(sz.x, sz.z);
            if (e.stack) { o.position.set(-c.x, -b.min.y, cur - b.min.z); cur += sz.z + gap; }
            else { o.position.set(cur - b.min.x, -b.min.y, -c.z); cur += sz.x + gap; }
            o.traverse((q) => { q.userData = Object.assign({}, q.userData, { noPick: true }); });
            ig.add(o);
          });
          ig.updateMatrixWorld(true); bb.setFromObject(ig);
          const isz = bb.max.clone().sub(bb.min), ic = bb.getCenter(new Vector3());
          // EXH_FIT_700 + EXH_APART_700: כל כלי - גם כלי הערכה (kit), שאינם במידות אמה, וגם כלי ההדגמה - מוקטן או מוגדל עד EXH_W לרוחב
          // ו־3.2 לגובה; לפני כן הגדול נשאר בגודלו, ונכנס אל הכלי שלידו
          const s = Math.min(8, EXH_W / Math.max(isz.x, isz.z, 0.01), 3.2 / Math.max(isz.y, 0.01));
          ig.scale.setScalar(s);
          ig.position.set(p[0] - ic.x * s, p[1] + 0.03 - bb.min.y * s, p[2] - ic.z * s);
          g.add(ig);
          // EXH_HOLD_702 (יוני: ״ששום דבר אינו מרחף״): מזרק ובזך - תחתיתם חדה, ואינם עומדים מעצמם (משנה פסחים ה, ה) - בכן של טבעת על שלוש רגליים; הצלצלים - במעמד עץ. (המקל, הפקיע והמפתחות - מונחים). הכן - רק בתצוגה
          if (e.hold) { const br = tm_copper(0x8a6a38, 0.42, { metalness: 0.7 }), wd = ctx2.M && ctx2.M.cedar || stone, rc = new Raycaster(), H7 = isz.y; ig.updateMatrixWorld(true); const inv = ig.matrixWorld.clone().invert();
            for (const o of ig.children.slice()) { const bo = new Box3().setFromObject(o), lo = bo.min.clone().applyMatrix4(inv), hi = bo.max.clone().applyMatrix4(inv);
              if (e.hold === "rack") { const m = new Mesh(tm_vkBox((hi.x - lo.x) * 0.62, Math.max(0.16, (hi.z - lo.z) * 1.6), 0.012, [[0, 0], [0, H7 * 0.05], [0.012, H7 * 0.09]], { top: true, k: 2 }), wd); m.position.set((lo.x + hi.x) / 2, lo.y - H7 * 0.02, (lo.z + hi.z) / 2); ig.add(m); continue; }
              let tip = null; const v = new Vector3(); o.traverse((q) => { if (!q.isMesh || !q.geometry.attributes.position) return; const pp = q.geometry.attributes.position; for (let i = 0; i < pp.count; i++) { v.fromBufferAttribute(pp, i).applyMatrix4(q.matrixWorld); if (!tip || v.y < tip.y) tip = v.clone(); } }); if (!tip) continue;
              const hy = lo.y + (hi.y - lo.y) * 0.34, yw = v.set(0, hy, 0).applyMatrix4(ig.matrixWorld).y; let R = 0; for (let k = 0; k < 6; k++) { rc.set(new Vector3(tip.x, yw, tip.z), new Vector3(Math.cos(k * 1.047), 0, Math.sin(k * 1.047))); rc.far = 3; const h = rc.intersectObject(o, true); if (h.length) R = Math.max(R, h[h.length - 1].distance); } R /= s; if (!(R > 0.005)) continue;
              const t0 = tip.clone().applyMatrix4(inv), tb = (hi.y - lo.y) * 0.014, G3 = [new TorusGeometry(R + tb * 1.1, tb, 9, 40).rotateX(Math.PI / 2).translate(0, hy, 0)]; for (let k = 0; k < 3; k++) { const a = k * 2.094 + 0.5, c3 = Math.cos(a), s3 = Math.sin(a), q = (r, y) => [c3 * r, y, s3 * r]; G3.push(tm_vkTube([q(R + tb, hy), q(R + tb * 5, hy * 0.72 + lo.y * 0.28), q(R + tb * 3.4, hy * 0.35 + lo.y * 0.65), q(R + tb * 6.4, lo.y + tb)], () => tb * 0.85, { rad: 8, seg: 16 }), new SphereGeometry(tb * 1.5, 10, 7).scale(1, 0.6, 1).translate(c3 * (R + tb * 6.4), lo.y + tb * 0.9, s3 * (R + tb * 6.4))); }
              const st = new Mesh(tm_mgN(G3), br); st.position.set(t0.x, 0, t0.z); st.castShadow = true; ig.add(st); } }
          { g.updateMatrixWorld(true); const wb = new Box3().setFromObject(ig), wc = wb.getCenter(new Vector3()); this.centers[alt ? e.k + "Alt" : e.k] = { x: wc.x, y: wc.y, z: wc.z, top: wb.max.y, h: wb.max.y - wb.min.y }; if (e.alt) ig.name = alt ? "exhPakiaAlt" : "exhPakia"; }   // EXH_FLY_700
          }
        });
        ctx2.scene.add(g); this.g = g; this.sync(); return g;
      },
      set(v) { this.on = !!v; if (this.on) this.build(); if (this.g) this.g.visible = this.on; EXH_LAYER.visible = this.on; if (ctx2.requestRender) ctx2.requestRender(); return this.on; }
    };
    const applyGarb = () => {
      if (!W) return;
      const bm = TM.belt === "white" ? W.MAT.beltW : W.MAT.beltK;
      const K7 = SH.priestKit, km = K7 ? (TM.belt === "white" ? K7.mSashWhite : K7.mSashDyed) : bm;   // TAMID_FIG_207
      for (const id in W.figs) { const f = W.figs[id]; if (f.kind === "K" && f.belt) f.belt.material = f.belt.userData.kit ? km : bm; }
      for (const p of W.piles) p.material = bm;
      const m = W.hp && W.hp.mitz;
      if (m) { for (const g of m.rashi) g.visible = TM.mitz !== "ramban"; for (const g of m.ramban) g.visible = TM.mitz === "ramban"; }
      const e = W.hp && W.hp.ephod;
      if (e) { e.rashi.visible = TM.ephod !== "rambam"; e.rambam.visible = TM.ephod === "rambam"; }
    };
    function* buildWorld() {   // PERF_800: מחולל - הבנייה נעצרת בין החלקים (yield), כדי שאפשר יהיה לבנות במנות בלי להקפיא את החלון (ensureStep)
      const group = new Group();
      group.name = "tamid-world";
      group.visible = false;
      // NOPICK_TREE_470 (shared/90-entry.js ent_solids; found by the checks of 1.12.2026: the parts the kiddush adds to a figure - its bowed
      // body, its legs and hands - were not noPick, and after one kiddush the floor's ray of the next met the priests' own backs: the twelve
      // stood up to 1.4 amot in the air): nothing of this world is a floor, a wall or a roof for the camera or for the figures' floor
      group.userData.noPickTree = true;
      ctx2.scene.add(group);
      const altarG = new Group();   // what stands on the altar or by it: moved with it (D) and lifted with the Ra'avad's table
      group.add(altarG);
      const std = (color, o = {}) => new MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, o));
      // the tunic's weave (Rambam, Klei HaMikdash 8:16 "בתים בתים... כמו בית הכוסות"): white, a grid of fine lines, four cells to a tile
      const weave = (() => {
        const cv = document.createElement("canvas");
        cv.width = cv.height = 64;
        const c = cv.getContext("2d");
        c.fillStyle = "#ffffff"; c.fillRect(0, 0, 64, 64);
        c.fillStyle = "#d3ccba";
        for (let i = 0; i < 4; i++) { c.fillRect(i * 16, 0, 2, 64); c.fillRect(0, i * 16, 64, 2); }
        const tx = new CanvasTexture(cv);
        tx.wrapS = tx.wrapT = RepeatWrapping;
        tx.colorSpace = SRGBColorSpace;
        tx.anisotropy = 4;
        return tx;
      })();
      yield;   // PERF_800
      const MAT = {
        fig: std(0xffffff, { vertexColors: true, roughness: 0.9, map: weave }),
        skin: std(0xc4946c, { roughness: 0.8 }), cap: std(0x2a2520, { roughness: 1 }),
        gold: tm_vgold(ctx2.M && ctx2.M.gold), silver: tm_silver(),   // SILVER_SEEN_702: עד כאן מראה כמעט גמורה, שהחזירה שמים כהים - והכלים נראו שחורים
        bronze: tm_copper(0xb7823e, 0.35, { metalness: 0.8 }),   // COPPER_C (fix-c): the book's copper (shared/frag/copper.js; until now std(0xb7823e))
        wood: std(0x7c5130, { roughness: 0.95 }),   // WOOD_BACK_441 (the user 25.11.2026: "שוב הלפד מוצג כך! 4 פעמים הבטחת שתיקנת" - a white stick): this line was swallowed into COPPER_C's comment above - MAT.wood undefined, and every wooden thing of the morning service (the torches' sticks, the officer's staff, the knife's handle - 19 places) drawn in three's default material: white
        woodNew: std(0xd2a46c, { roughness: 0.9, emissive: 0xff5a10, emissiveIntensity: 0 }),
        logNew: tm_freshLogMat(0xff5a10),   // FRESH_LOG_603: העצים החדשים - קליפה וקצוות חתוכים (shared/frag/char-log.js)
        ash: std(0x77726c, { roughness: 1 }), wool: std(0xf1ece0, { roughness: 1 }), woolDark: std(0x8c8072, { roughness: 1 }),
        portion: std(0xc79a8c, { roughness: 0.85 }), flour: std(0xf8f5ec, { roughness: 1 }), cake: std(0xd8ad62, { roughness: 0.85 }),
        salt: std(0xffffff, { roughness: 0.6 }), cloth: std(0xfaf8f2, { roughness: 0.95, side: DoubleSide }),
        blanket: [std(0x5b4637), std(0x46505e), std(0x5e5440), std(0x4b3c3c)], incense: std(0x6a3f22, { roughness: 1 }),
        ember: new MeshBasicMaterial({ color: 0xff7a26 }), blood: new MeshBasicMaterial({ color: 0x6e0b0b, transparent: true, opacity: 0, depthWrite: false })
      };
      yield;   // PERF_800
      // ---- the figures: one body of merged pieces coloured by vertex (the tunic, the belt, the head, the beard, the hat), the arms in two
      // pieces each and the feet; one material for all - 7 draws a figure. The garments by the Rambam, Klei HaMikdash 8 - 10: the tunic
      // "משבצת היתה שהיא בתים בתים באריגתה כמו בית הכוסות" (8:16: the weave below, a fine check, white in white) "עד למעלה מן העקב", its
      // sleeve "עד פס ידו. ורחבו כרחב היד" (8:17); the belt "רחבו כמו שלש אצבעות" (8:19), girded "כנגד אצילי ידיו ומקיפו כרך על כרך עד
      // שגומר וקושר" (10:1; "על לבביהון", 10:2 - above the elbow of the hanging arm), of wool and linen ("והאבנט לבדו רקום בצמר", 8:1 -
      // Rebbi) or of linen (Rabbi Elazar b. R. Shimon; Yoma 12b) - TM.belt; its colours by 8:13 (techelet "כעצם שמים", argaman "הצמר הצבוע
      // אדום", tola'at shani "הצבוע בתולעת", shesh the linen), its threads twined (twine below), no knot shown;
      // the hat "ובניו צונפין בה ככובע ולפיכך נקראת מגבעת" (8:2), "קושר בה כל ראשו ומעלה הכפלים עליו כעין מגבעת" (the Ramban, Shemot
      // 28:31, as Rashi's "כמין כפת כובע" for the sons) - wound over the whole head, rising like a hill. The high priest: buildHP below
      const V2 = (r, y) => new Vector2(r, y);
      const tint = (geo, hex) => {
        const c = new Color(hex), n = geo.attributes.position.count, a = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
        geo.setAttribute("color", new BufferAttribute(a, 3));
        return geo;
      };
      yield;   // PERF_800
      // the weave's texture coordinates: the woven linen scaled to the cells; what is not of it takes a point inside a cell (plain)
      const plain = (geo) => { const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.12, 0.12); return geo; };
      const uvScale = (geo, fu, fv) => { const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * fu, uv.getY(i) * fv); return geo; };
      const uvLathe = (geo, fu, fv) => { const uv = geo.attributes.uv, p = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * fu, p.getY(i) * fv); return geo; };
      // the body (the user, 12.11.2026: "מה עשית בכתפיים?... נראה יותר שמלה"): a man's, not a bell - broad at the shoulders, flat before
      // and behind (its depth ZS of its breadth - the tunic and all that lies on it), the tunic falling to above the heel ("עד למעלה מן
      // העקב", 8:17) and the bare feet seen below it
      const ZS = 0.66;
      const TUNIC = [V2(0.001, 0.2), V2(0.36, 0.2), V2(0.355, 0.6), V2(0.335, 1.3), V2(0.3, 1.85), V2(0.315, 2.2), V2(0.335, 2.42), V2(0.36, 2.56),
        V2(0.375, 2.61), V2(0.36, 2.66), V2(0.3, 2.72), V2(0.21, 2.77), V2(0.125, 2.8), V2(0.08, 2.815), V2(0.001, 2.815)];
      const robeR = (y) => { for (let i = 2; i < TUNIC.length; i++) { const a = TUNIC[i - 1], b = TUNIC[i]; if (y <= b.y) return lerp(a.x, b.x, clamp((y - a.y) / Math.max(1e-6, b.y - a.y), 0, 1)); } return 0.08; };
      const COL = { linen: 0xf2eee3, hat: 0xf7f4ec, hat2: 0xe9e4d6, shesh: 0xf1ebdc, techelet: 0x2f58a6, argaman: 0x8e1f24, tolaat: 0xc23a30, beltW: 0xe6e0cf,
        skin: 0xc9a07c, beard: 0x35261b, beardW: 0xf4f2ee, beardG: 0xdcd8d0, beardD: 0xbcb6ac, hair: 0xdedad2, levite: 0xd8cfb7, levCap: 0x2a2520 };
      yield;   // PERF_800
      // a fabric of twined threads (the user: "חוט מכל מין יחד שזורים... בעצם יוצר עירוב צבעים"; "האבנט לא מספיק שזור"): the threads
      // across (th pixels each), every thread twined of the kinds - its plies seen as short slanting strokes, each of one kind - the
      // kinds coming in patches along it (the site's picture 194, "אבנט משש חוטים"; model choice). kinds: [colour, weight]
      const twine = (w, h, kinds, seed, th = 4, bias = 1.2, patch = 1, chev = false) => {
        const cv = document.createElement("canvas");
        cv.width = w; cv.height = h;
        const c = cv.getContext("2d"), img = c.createImageData(w, h), d = img.data;
        let sd = seed;
        const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
        const K = kinds.map(([n, wt]) => [[(n >> 16) & 255, (n >> 8) & 255, n & 255], wt]), GX = 8, GY = 2, grid = K.map(() => Array.from({ length: GX * GY }, rnd));
        const at = (k, i, j) => grid[k][(((j % GY) + GY) % GY) * GX + (((i % GX) + GX) % GX)];
        const noise = (k, x, y) => {
          const gx = (x / w) * GX, gy = (y / h) * GY, i = Math.floor(gx), j = Math.floor(gy), fx = smooth(gx - i), fy = smooth(gy - j);
          return lerp(lerp(at(k, i, j), at(k, i + 1, j), fx), lerp(at(k, i, j + 1), at(k, i + 1, j + 1), fx), fy);
        };
        const hash = (a, b) => { const q = Math.sin(a * 127.1 + b * 311.7 + seed) * 43758.5453; return q - Math.floor(q); };
        for (let y = 0; y < h; y++) {
          const t = Math.floor(y / th), fy = ((y % th) + 0.5) / th;
          for (let x = 0; x < w; x++) {
            const q = x + (chev && t % 2 ? (1 - fy) : fy) * 4 + t * 1.7, seg = Math.floor(q / 4), ph = (q / 4) % 1;   // AVNET_211: chev - a braid
            let best = 0, bv = -1;
            for (let k = 0; k < K.length; k++) { const v = patch * noise(k, x, y) + 0.9 * hash(t * 7 + k, seg) + bias * K[k][1]; if (v > bv) { bv = v; best = k; } }
            const sh = (0.6 + 0.4 * Math.sin(Math.PI * ph)) * (0.76 + 0.24 * Math.sin(Math.PI * fy)), col = K[best][0], o = (y * w + x) * 4;
            d[o] = Math.min(255, col[0] * sh); d[o + 1] = Math.min(255, col[1] * sh); d[o + 2] = Math.min(255, col[2] * sh); d[o + 3] = 255;
          }
        }
        c.putImageData(img, 0, 0);
        return cv;
      };
      yield;   // PERF_800
      const texOf = (cv) => { const t = new CanvasTexture(cv); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };
      // the belt (the user: "יותר מדי הארגמן בולט"; then "לא תיקנת את הצבע... של האבנט"): the techelet the most of it, the white, the two
      // reds (the Rambam 8:13: argaman "הצמר הצבוע אדום", tola'at shani "הצבוע בתולעת") - as the site's 194
      // AVNET_211 (the user, 14.11.2026: "אבנט כהן גדול צריך עירוב צבעים יותר טוב", and the picture of the coiled avnet he sent): finer
      // threads, almost no large patches - every ply its own kind by the weights - in rows leaning one way and the other, as a braid;
      // from a step away the four kinds melt into one mixed hue
      MAT.beltK = std(0xffffff, { map: texOf(twine(256, 64, [[COL.techelet, 0.3], [COL.argaman, 0.24], [COL.tolaat, 0.21], [COL.shesh, 0.25]], 777, 3, 0.55, 0.12, true)), roughness: 0.85 });
      MAT.beltW = std(0xffffff, { map: texOf(twine(256, 64, [[0xf1ece0, 0.5], [0xddd5c2, 0.3], [0xfbf8f1, 0.3]], 99, 3, 0.6, 0.15, true)), roughness: 0.9 });
      // three fingers a turn (24 to the amah; "רחבו כמו שלש אצבעות", Klei HaMikdash 8:19) - AVNET_211 (the user: "אבנט הכהנים רחב יותר"):
      // four turns "כרך על גבי כרך", each a little above the last, so that the band is seen broader and thicker than one turn - model choice
      const BELT_Y = 2.02, BELT_H = 0.19, BELT_TURNS = 4, BELT_BULGE = 0.021;
      // the belt, its own mesh: wound round "כרך על כרך" (10:1; three turns seen, each a little rounded - model choice), of wool and linen,
      // every thread the four kinds twined together - Rashi, Yoma 71b: "דיש בו נמי ארבע מינין וכל אחד כפול ששה וכששוזרן יחד הוו להו כ"ד" -
      // or, for Rabbi Elazar b. R. Shimon, of linen only (TM.belt; the high priest's always of wool and linen: "בשאר ימות השנה — דברי הכל של
      // כלאים", Yoma 12b). No knot nor ends hanging (the user: "מה הקשר של הסרט באפוד ובאבנט? לא קשור")
      const beltG = (() => {
        const r0 = robeR(BELT_Y + BELT_H / 2) + 0.012, prof = [V2(r0 - 0.012, BELT_Y)];
        for (let k = 0; k <= 48; k++) { const u = k / 48; prof.push(V2(r0 + BELT_BULGE * Math.sqrt(Math.sin(Math.PI * ((u * BELT_TURNS) % 1))), BELT_Y + u * BELT_H)); }   // AVNET_211
        prof.push(V2(r0 - 0.012, BELT_Y + BELT_H));
        return uvLathe(new LatheGeometry(prof, 56), 9, 1 / BELT_H).scale(1, 1, ZS);
      })();
      yield;   // PERF_800
      // the hat (the user, 12.11.2026: "המגבעת לא מגבעת"; the site's picture 194, "מגבעת שיטה ב", worn in its picture 498): the cloth wound
      // round the head and on up in slanting turns, each lying over the last, to a tall rounded top - as an egg ("קושר בה כל ראשו ומעלה
      // הכפלים עליו כעין מגבעת", the Ramban 28:31); set a little back on the head, its front edge above the forehead
      const HAT = [[0, 0.2], [0.05, 0.208], [0.12, 0.207], [0.2, 0.198], [0.28, 0.181], [0.35, 0.157], [0.41, 0.127], [0.46, 0.092], [0.495, 0.056], [0.515, 0.025], [0.522, 0.001]];
      const hatR = (y) => { for (let i = 1; i < HAT.length; i++) if (y <= HAT[i][0]) return lerp(HAT[i - 1][1], HAT[i][1], (y - HAT[i - 1][0]) / (HAT[i][0] - HAT[i - 1][0])); return 0.001; };
      const migbaat = () => {
        const NR = 80, NY = 52, H = 0.522, pos = [], col = [], uv = [], idx = [];
        const c0 = new Color(COL.hat), c1 = new Color(COL.hat2).multiplyScalar(0.8);
        for (let j = 0; j <= NY; j++) {
          const y = (H * j) / NY, r0 = hatR(y), fade = clamp(y / 0.06, 0, 1) * clamp((H - 0.02 - y) / 0.1, 0, 1);
          for (let i = 0; i <= NR; i++) {
            // each turn out where it lies over the one below, in where the next goes over it; the shade under the next one's edge
            const ph = (i / NR) * Math.PI * 2, t = ((((ph / (Math.PI * 2)) * 10 + y * 10) % 1) + 1) % 1, r = r0 + fade * (0.012 * (1 - t) - 0.004);
            pos.push(Math.sin(ph) * r * 0.93, y, Math.cos(ph) * r);
            const cc = c0.clone().lerp(c1, fade * 0.6 * Math.pow(t, 5));
            col.push(cc.r, cc.g, cc.b);
            uv.push(0.12, 0.12);
          }
        }
        for (let j = 0; j < NY; j++) for (let i = 0; i < NR; i++) { const a = j * (NR + 1) + i, b = a + NR + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
        const g = new BufferGeometry();
        g.setAttribute("position", new Float32BufferAttribute(pos, 3));
        g.setAttribute("color", new Float32BufferAttribute(col, 3));
        g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
        g.setIndex(idx);
        g.computeVertexNormals();
        return [g.rotateX(-0.17).translate(0, 3.08, HZ - 0.012)];
      };
      yield;   // PERF_800
      // kind: "K" a priest (the belt of wool and linen), "W" a priest (the belt of linen), "H" the high priest (his hair seen; his
      // mitznefet apart), "L" a Levite (his own clothes)
      // folds of hanging cloth on a garment round the y axis: its radius waved round, by the height (amp(y))
      const folds = (geo, n, amp) => {
        const p = geo.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = amp(y);
          if (!a) continue;
          const ph = Math.atan2(x, z), k = 1 + a * Math.sin(n * ph + 0.8 * Math.sin(3 * ph + y * 2.1));
          p.setX(i, x * k); p.setZ(i, z * k);
        }
        geo.computeVertexNormals();
        return geo;
      };
      yield;   // PERF_800
      // a geometry mirrored to the other side (x), its faces turned back out
      const mirrorX = (g) => {
        const p = g.attributes.position, n = g.attributes.normal;
        for (let i = 0; i < p.count; i++) { p.setX(i, -p.getX(i)); n.setX(i, -n.getX(i)); }
        const ix = g.index.array;
        for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; }
        return g;
      };
      const gs = (a, b, sa, sb) => Math.exp(-(a * a) / (2 * sa * sa) - (b * b) / (2 * sb * sb));
      // the head (the user: "הפנים... בובתיות"; then "למתוח קצת את הפנים, מדי נמוכות"): an egg taller than it is broad (HD: its half
      // breadth, height and depth; its middle at y); the nose, the brows, the cheekbones, the lower lip and the chin raised, the eyes set
      // in, the jaw narrowing (model choice). headDef: a point of the unit sphere to the head's, both in its units; headAt: a point on it
      // (th round from before, +x the left; ys up) and `off` out from it - the beard and the hair lie on it
      const HD = { a: 0.158, b: 0.232, c: 0.185, y: 3.0 }, HZ = 0.06;   // HZ: the head's middle before the body's
      yield;   // PERF_800
      const headDef = (x, y, z) => {
        if (z > 0) {
          z += 0.15 * gs(x, y + 0.14, 0.07 + 0.09 * clamp(-(y + 0.02) / 0.3, 0, 1), 0.13) * clamp(1 + (y + 0.3) * 7, 0, 1);   // the nose
          z -= 0.06 * (gs(x - 0.33, y + 0.02, 0.11, 0.07) + gs(x + 0.33, y + 0.02, 0.11, 0.07));                              // the eyes set in
          z += 0.035 * gs(0, y - 0.11, 1, 0.06) * (Math.abs(x) < 0.55 ? 1 : 0.4);                                              // the brows
          z += 0.04 * (gs(x - 0.52, y + 0.2, 0.15, 0.13) + gs(x + 0.52, y + 0.2, 0.15, 0.13));                                // the cheekbones
          z += 0.03 * gs(x, y + 0.465, 0.15, 0.035);                                                                            // the lower lip
          z += 0.05 * gs(x, y + 0.78, 0.22, 0.13);                                                                              // the chin
        }
        if (y < -0.35) x *= 1 - 0.3 * (-0.35 - y);   // the jaw
        if (z < 0 && y < -0.3) z *= 1 - 0.38 * smooth(clamp((-0.3 - y) / 0.6, 0, 1));   // the nape, drawn in to the neck
        return [x, y, z];
      };
      yield;   // PERF_800
      const headAt = (th, ys, off) => {
        const rho = Math.sqrt(Math.max(0, 1 - ys * ys)), [x, y, z] = headDef(rho * Math.sin(th), ys, rho * Math.cos(th));
        const n = new Vector3(x / HD.a, y / HD.b, z / HD.c).normalize();
        return new Vector3(x * HD.a, HD.y + y * HD.b, z * HD.c + HZ).addScaledVector(n, off);
      };
      // the neckline lower before than behind - the chin over it (model choice): a garment's top dipped before, zs its flattening
      const neckDip = (geo, zs) => {
        const p = geo.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
          if (y <= 2.6 || z <= 0) continue;
          const r = Math.hypot(x, z / zs), c = r > 1e-4 ? z / zs / r : 0;
          p.setY(i, y - 0.07 * smooth(clamp((y - 2.6) / 0.22, 0, 1)) * Math.pow(c, 1.5));
        }
        geo.computeVertexNormals();
        return geo;
      };
      yield;   // PERF_800
      const bodyGeo = (kind) => {
        const lev = kind === "L", parts = [];
        // the tunic, its cloth falling in folds below the belt (the user: "משהו לא חי") - model choice; flat before and behind (ZS)
        const robe = neckDip(folds(new LatheGeometry(TUNIC, 48), 9, (y) => 0.045 * clamp((2.0 - y) / 1.8, 0, 1)).scale(1, 1, ZS), ZS);
        parts.push(tint(lev ? plain(robe) : uvLathe(robe, 8, 3.4), lev ? COL.levite : COL.linen));
        for (const s of [1, -1]) { const dg = new SphereGeometry(1, 16, 10).scale(0.13, 0.05, 0.085).translate(s * 0.36, 2.6, 0); parts.push(tint(lev ? plain(dg) : uvScale(dg, 2, 2), lev ? COL.levite : COL.linen)); }   // the shoulders
        parts.push(tint(plain(new CylinderGeometry(0.066, 0.078, 0.2, 14, 1, true).rotateX(0.2).translate(0, 2.88, 0.02)), COL.skin));   // the neck
        if (kind !== "HK") for (const s of [1, -1]) parts.push(tint(plain(new SphereGeometry(1, 10, 8).scale(0.016, 0.046, 0.03).rotateY(s * 0.35).translate(s * 0.162, 2.985, HZ - 0.012)), COL.skin));   // the ears (TAMID_FIG_207: none on HK)
        if (lev) parts.push(tint(plain(new SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, HP).scale(0.18, 0.17, 0.2).translate(0, 3.09, HZ)), COL.levCap));
        else if (kind === "H" || kind === "HK") parts.push(tint(plain(new SphereGeometry(1, 18, 9, 0, Math.PI * 2, 0, 1.0).scale(0.166, 0.246, 0.194).translate(0, 3.0, HZ)), COL.hair));   // his hair, seen between the tzitz and the mitznefet
        else parts.push(...migbaat());
        return mergeGeometries(parts);
      };
      yield;   // PERF_800
      // the arm: the sleeve from the shoulder (its top round) to the elbow; the forearm, the sleeve's end at the wrist ("עד פס ידו", 8:17)
      const sleeve = (lev) => mergeGeometries([new CylinderGeometry(0.086, 0.077, 0.62, 16, 1, true).translate(0, -0.31, 0), new SphereGeometry(0.092, 16, 8, 0, Math.PI * 2, 0, HP).scale(1, 0.5, 1)]
        .map((g) => tint(lev ? plain(g) : uvScale(g, 2, 2), lev ? COL.levite : COL.linen)));
      // the hand, open (the user: "תפתח להם גם את הידיים"): the palm toward the body, the fingers a little bent, the thumb before; side +1
      // the left hand, -1 the right (mirrored)
      const handG = (side) => {
        const parts = [], Q = new Quaternion(), DN = new Vector3(0, -1, 0);
        const bone = (r, len, from, dir) => {
          const g = new CapsuleGeometry(r, len, 3, 8);
          g.applyQuaternion(Q.setFromUnitVectors(DN, dir));
          return g.translate(from.x + (dir.x * len) / 2, from.y + (dir.y * len) / 2, from.z + (dir.z * len) / 2);
        };
        parts.push(new CylinderGeometry(0.036, 0.04, 0.06, 12).translate(0, -0.585, 0));                    // the wrist
        parts.push(new SphereGeometry(1, 14, 10).scale(0.021, 0.05, 0.043).translate(-0.004, -0.635, 0.004));   // the palm
        [[0.031, 0.072, 0.0105], [0.011, 0.08, 0.011], [-0.009, 0.075, 0.0105], [-0.027, 0.06, 0.0092]].forEach(([z, len, r], k) => {   // the fingers
          const a1 = 0.12 + 0.05 * k, a2 = a1 + 0.38, d1 = new Vector3(-Math.sin(a1), -Math.cos(a1), 0), d2 = new Vector3(-Math.sin(a2), -Math.cos(a2), 0);
          const p0 = new Vector3(-0.004, -0.675, z * 0.95), p1 = p0.clone().addScaledVector(d1, len * 0.55);
          parts.push(bone(r, len * 0.55, p0, d1), bone(r * 0.9, len * 0.45, p1, d2));
        });
        const t1 = new Vector3(-0.35, -0.62, 0.7).normalize(), t2 = new Vector3(-0.45, -0.85, 0.3).normalize(), t0 = new Vector3(-0.008, -0.61, 0.03);   // the thumb
        parts.push(bone(0.0125, 0.04, t0, t1), bone(0.011, 0.034, t0.clone().addScaledVector(t1, 0.04), t2));
        const g = mergeGeometries(parts.map((q) => tint(plain(q), COL.skin)));
        return side > 0 ? g : mirrorX(g);
      };
      yield;   // PERF_800
      const fore = (lev, side) => mergeGeometries([
        tint(lev ? plain(new CylinderGeometry(0.079, 0.064, 0.56, 16, 1, true)) : uvScale(new CylinderGeometry(0.079, 0.064, 0.56, 16, 1, true), 2, 2), lev ? COL.levite : COL.linen).translate(0, -0.28, 0),
        tint(lev ? plain(new SphereGeometry(0.08, 14, 8)) : uvScale(new SphereGeometry(0.08, 14, 8), 2, 2), lev ? COL.levite : COL.linen),   // the elbow
        handG(side)]);
      const headG = (() => {
        const g = new SphereGeometry(1, 48, 40), p = g.attributes.position, uv = g.attributes.uv;
        for (let i = 0; i < p.count; i++) {
          const [x, y, z] = headDef(p.getX(i), p.getY(i), p.getZ(i));
          uv.setXY(i, z > -0.05 ? 0.5 + x * 0.5 : 0.015, z > -0.05 ? 0.5 + y * 0.5 : 0.5);
          p.setXYZ(i, x * HD.a, y * HD.b + HD.y, z * HD.c + HZ);
        }
        g.computeVertexNormals();
        return g;
      })();
      yield;   // PERF_800
      // the face painted (projected from before; the back of the head plain skin): the eyes with their lids, the brows' hairs, the
      // nose's shades, the mouth - the lower lip seen under the moustache (the user: "אין פה")
      MAT.face = std(0xffffff, { roughness: 0.72, map: (() => {
        const cv = document.createElement("canvas");
        cv.width = cv.height = 256;
        const c = cv.getContext("2d");
        let gr = c.createRadialGradient(128, 128, 20, 128, 140, 150);
        gr.addColorStop(0, "#dcb38f"); gr.addColorStop(0.6, "#cba17d"); gr.addColorStop(1, "#b98f6c");
        c.fillStyle = gr; c.fillRect(0, 0, 256, 256);
        for (const s of [-1, 1]) {   // the cheeks' warmth
          gr = c.createRadialGradient(128 + s * 60, 160, 2, 128 + s * 60, 160, 32);
          gr.addColorStop(0, "rgba(205,115,95,0.3)"); gr.addColorStop(1, "rgba(205,115,95,0)");
          c.fillStyle = gr; c.fillRect(0, 0, 256, 256);
        }
        for (const s of [-1, 1]) {   // the eyes
          const ex = 128 + s * 42, ey = 131;
          gr = c.createRadialGradient(ex, ey, 2, ex, ey, 22);
          gr.addColorStop(0, "rgba(95,60,45,0.38)"); gr.addColorStop(1, "rgba(95,60,45,0)");
          c.fillStyle = gr; c.fillRect(ex - 30, ey - 26, 60, 52);
          c.fillStyle = "#ece4d8"; c.beginPath(); c.ellipse(ex, ey, 11.5, 4.8, 0, 0, Math.PI * 2); c.fill();
          c.fillStyle = "#5c412b"; c.beginPath(); c.arc(ex - s, ey + 0.4, 4.4, 0, Math.PI * 2); c.fill();
          c.fillStyle = "#130c07"; c.beginPath(); c.arc(ex - s, ey + 0.4, 2, 0, Math.PI * 2); c.fill();
          c.fillStyle = "rgba(255,255,255,0.85)"; c.beginPath(); c.arc(ex - s - 1.3, ey - 1.1, 0.9, 0, Math.PI * 2); c.fill();
          c.strokeStyle = "#3a271b"; c.lineWidth = 2.4; c.beginPath(); c.ellipse(ex, ey + 1.2, 12.4, 6.4, 0, Math.PI * 1.07, Math.PI * 1.93); c.stroke();
          c.strokeStyle = "rgba(95,62,46,0.5)"; c.lineWidth = 1; c.beginPath(); c.ellipse(ex, ey - 1, 11.4, 5.4, 0, Math.PI * 0.12, Math.PI * 0.88); c.stroke();
          c.strokeStyle = "rgba(125,85,64,0.4)"; c.lineWidth = 1; c.beginPath(); c.ellipse(ex, ey - 3.5, 13, 9, 0, Math.PI * 1.12, Math.PI * 1.88); c.stroke();
        }
        let sd = 99;
        const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
        c.lineWidth = 1.3;
        for (const s of [-1, 1]) for (let k = 0; k < 46; k++) {   // the brows: hairs, grey and white
          const u = rnd(), x0 = 128 + s * (24 + u * 34), y0 = 116 - Math.sin(u * Math.PI) * 4 + (rnd() - 0.5) * 4;
          c.strokeStyle = rnd() < 0.55 ? "rgba(232,229,222,0.92)" : "rgba(140,130,120,0.85)";
          c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + s * (5 + rnd() * 4), y0 - 1.5 - rnd() * 1.5); c.stroke();
        }
        for (const s of [-1, 1]) {   // the nose's shades, the nostrils
          gr = c.createLinearGradient(128 + s * 3, 0, 128 + s * 15, 0);
          gr.addColorStop(0, "rgba(120,78,58,0)"); gr.addColorStop(1, "rgba(120,78,58,0.3)");
          c.fillStyle = gr; c.fillRect(Math.min(128 + s * 3, 128 + s * 15), 126, 12, 36);
          c.fillStyle = "rgba(68,38,28,0.62)"; c.beginPath(); c.ellipse(128 + s * 7, 162, 3.6, 2, s * 0.3, 0, Math.PI * 2); c.fill();
        }
        c.strokeStyle = "rgba(120,78,58,0.25)"; c.lineWidth = 1;   // the forehead's lines
        for (const y of [90, 99]) { c.beginPath(); c.moveTo(96, y); c.quadraticCurveTo(128, y - 4, 160, y); c.stroke(); }
        // the mouth: the upper lip (mostly under the moustache), the line between, the lower lip with its light
        c.fillStyle = "#9b5a4d"; c.beginPath(); c.ellipse(128, 180.5, 15, 3.2, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = "#b06c5e"; c.beginPath(); c.ellipse(128, 187.5, 14.5, 5, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = "rgba(255,226,210,0.35)"; c.beginPath(); c.ellipse(127, 186.3, 7, 1.5, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "#4b231d"; c.lineWidth = 1.7; c.beginPath(); c.moveTo(112.5, 183.2); c.quadraticCurveTo(128, 185.6, 143.5, 183.2); c.stroke();
        const tx = new CanvasTexture(cv);
        tx.colorSpace = SRGBColorSpace;
        tx.anisotropy = 8;
        return tx;
      })() });
      yield;   // PERF_800
      // the beard (the user: "הזקן... לא מחובר לאוזניים, יצוק מדי... אין פה"): of hairs, not a cast - from before the ears (joined there
      // to the hair) and from under the cheekbones, over the jaw and the chin, from below the lower lip (the mouth seen), hanging to the
      // upper chest and lying on what is there (env: the least depth before the body at x, y); the moustache over the upper lip; the
      // hair below the hat round the back of the head, the ears out of it. Locks in all of it; its edges of single hairs (beardTex)
      const sheet = (rows, uvf) => {
        const pos = [], uv = [], idx = [], NV = rows.length, NU = rows[0].length;
        rows.forEach((row, j) => row.forEach((p, i) => { pos.push(p.x, p.y, p.z); uv.push(...uvf(i, j)); }));
        for (let j = 0; j < NV - 1; j++) for (let i = 0; i < NU - 1; i++) { const a = j * NU + i, b = a + NU; idx.push(a, b, a + 1, b, b + 1, a + 1); }
        const g = new BufferGeometry();
        g.setAttribute("position", new Float32BufferAttribute(pos, 3));
        g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
        g.setIndex(idx);
        g.computeVertexNormals();
        return g;
      };
      yield;   // PERF_800
      const beardG = (env) => {
        const geos = [], TH = 1.62, NT = 44, NS = 12, NK = 18;
        const lock = (th, u) => 0.0055 * Math.sin(th * 21 + 1.7 * Math.sin(th * 6)) * (0.35 + u);
        const top = (th) => { const a = Math.abs(th); return a > 1.45 ? lerp(0.14, -0.28, smooth(clamp((a - 1.45) / 0.2, 0, 1))) : a > 1.25 ? 0.14 : a > 0.6 ? lerp(-0.3, 0.14, smooth((a - 0.6) / 0.65)) : lerp(-0.54, -0.3, smooth(a / 0.6)); };
        const jaw = (th) => { const a = Math.abs(th); return a > 1.5 ? -0.45 - (a - 1.5) * 0.8 : lerp(-0.95, -0.45, Math.pow(smooth(a / 1.5), 1.2)); };
        const rows = [];
        for (let j = 0; j <= NS; j++) {   // over the face
          const s = j / NS, row = [];
          for (let i = 0; i <= NT; i++) {
            const th = lerp(-TH, TH, i / NT), sb = smooth(clamp((Math.abs(th) - 1.15) / 0.3, 0, 1)) * (1 - s), p = headAt(th, lerp(top(th), jaw(th), s), (lerp(0.005, 0.03, smooth(s)) + lock(th, s)) * (1 - 0.6 * sb)), zmin = env(p.x, p.y);
            if (zmin > 0 && p.z < zmin + 0.012) p.z = zmin + 0.012;
            row.push(p);
          }
          rows.push(row);
        }
        const J = rows[NS];
        for (let k = 1; k <= NK; k++) {   // hanging below the jaw
          const u = k / NK, row = [];
          for (let i = 0; i <= NT; i++) {
            const th = lerp(-TH, TH, i / NT), q = th / TH, e = Math.sin(q * HP), cq = Math.cos(q * HP);
            const p = J[i].clone().lerp(new Vector3(0.075 * q, 2.545 + 0.08 * q * q, 0.21 + HZ - 0.06 * q * q), Math.pow(u, 0.9));
            p.z += 0.04 * Math.sin(Math.PI * u) * cq + lock(th, 1) * cq * 1.2;
            p.x += 0.03 * Math.sin(Math.PI * u) * e + lock(th, 1) * e * 1.2;
            const tuck = smooth(clamp((Math.abs(q) - 0.78) / 0.22, 0, 1)) * Math.sin(Math.PI * u);   // its sides drawn back toward the neck
            p.x = lerp(p.x, Math.sign(q) * 0.085, 0.45 * tuck); p.z = lerp(p.z, HZ + 0.02, 0.5 * tuck);
            const zmin = env(p.x, p.y);
            if (zmin > 0 && p.z < zmin + 0.014) p.z = zmin + 0.014;
            row.push(p);
          }
          rows.push(row);
        }
        geos.push(sheet(rows, (i, j) => [(i / NT) * 5, j <= NS ? (j / NS) * 0.45 : 0.45 + ((j - NS) / NK) * 0.55]));
        {   // the moustache: from under the nose over the upper lip, its ends down past the mouth into the beard; its hairs falling
          const NU = 24, NV = 6, mrows = [];
          for (let j = 0; j <= NV; j++) {
            const t = j / NV, row = [];
            for (let i = 0; i <= NU; i++) {
              const xs = lerp(-0.36, 0.36, i / NU), a = Math.abs(xs) / 0.36, ys = lerp(-0.285 - 0.1 * a * a, -0.4 - 0.2 * Math.pow(a, 1.6), t);
              row.push(headAt(Math.asin(clamp(xs / Math.sqrt(1 - ys * ys), -1, 1)), ys, 0.005 + 0.011 * Math.sin(Math.PI * Math.min(1, t * 1.25)) * (1 - 0.4 * a)));
            }
            mrows.push(row);
          }
          geos.push(sheet(mrows, (i, j) => [(i / NU) * 2.2, 0.62 + (j / NV) * 0.38]));
        }
        {   // the hair, below the hat round the back (to the nape) and the sides (to the ears' lobes), the ears out of it
          const NTh = 34, NSh = 10, hrows = [], huv = [];
          for (let j = 0; j <= NSh; j++) {
            const s = j / NSh, row = [];
            for (let i = 0; i <= NTh; i++) {
              const th = lerp(1.22, Math.PI * 2 - 1.22, i / NTh), wb = smooth(clamp(1 - Math.abs(th - Math.PI) / 1.9, 0, 1));
              const ys = lerp(lerp(0.42, 0.32, wb), lerp(-0.45, -0.82, wb), s), ear = Math.min(1, gs(th - HP, ys + 0.02, 0.34, 0.42) + gs(th - 3 * HP, ys + 0.02, 0.34, 0.42));
              row.push(headAt(th, ys, (lerp(0.009, 0.015, s) + 0.6 * lock(th * 1.3, s)) * (1 - 0.9 * ear)));
              const ew = smooth(clamp(ear * 2.2, 0, 1));
              (huv[j] = huv[j] || []).push([(i / NTh) * 6, lerp(0.3 + s * 0.66, 0.012 + s * 0.05, ew)]);
            }
            hrows.push(row);
          }
          geos.push(sheet(hrows, (i, j) => huv[j][i]));
        }
        return mergeGeometries(geos);
      };
      yield;   // PERF_800
      // what the beard lies on: the tunic; the high priest's - the robe, and the breastplate on it (in his torso, scaled ZS)
      const MEIL = [[0.3, 0.456], [0.55, 0.45], [1.3, 0.4], [1.85, 0.36], [2.3, 0.39], [2.52, 0.405], [2.62, 0.395], [2.68, 0.37], [2.74, 0.31], [2.83, 0.155]];
      const meilR = (y) => { for (let i = 1; i < MEIL.length; i++) if (y <= MEIL[i][0]) return lerp(MEIL[i - 1][1], MEIL[i][1], clamp((y - MEIL[i - 1][0]) / (MEIL[i][0] - MEIL[i - 1][0]), 0, 1)); return 0; };
      const envK = (x, y) => { if (y > 2.8) return -1; const R = robeR(y); return ZS * Math.sqrt(Math.max(0, R * R - x * x)); };
      const envH = (x, y) => { if (y > 2.83) return -1; const R = meilR(y); let z = ZS * Math.sqrt(Math.max(0, R * R - x * x)); if (y < 2.53 && Math.abs(x) < 0.26) z = Math.max(z, ZS * 0.466); return z; };
      // the hairs: a body whole between its two ends, single hairs at the top (where it begins on the face) and at the bottom (its end)
      const beardTex = (() => {
        const W2 = 128, H2 = 512, cv = document.createElement("canvas");
        cv.width = W2; cv.height = H2;
        const c = cv.getContext("2d");
        let sd = 4321;
        const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
        c.fillStyle = "#eeece7"; c.fillRect(0, 0.07 * H2, W2, 0.83 * H2);
        for (let k = 0; k < 1300; k++) {
          const x0 = rnd() * W2, y0 = (rnd() < 0.55 ? rnd() * 0.12 : rnd() * 0.05) * H2, y1 = (0.86 + rnd() * 0.14) * H2, g = (178 + rnd() * 77) | 0, ph = rnd() * 6;
          c.strokeStyle = "rgba(" + g + "," + (g - 3) + "," + (g - 8) + "," + (0.55 + rnd() * 0.45).toFixed(2) + ")";
          c.lineWidth = 0.7 + rnd() * 1.1;
          c.beginPath();
          for (let y = y0; y <= y1; y += 8) { const x = x0 + Math.sin(y * 0.022 + ph) * 3; if (y === y0) c.moveTo(x, y); else c.lineTo(x, y); }
          c.stroke();
        }
        const tx = new CanvasTexture(cv);
        tx.wrapS = RepeatWrapping;
        tx.colorSpace = SRGBColorSpace;
        tx.anisotropy = 8;
        return tx;
      })();
      yield;   // PERF_800
      MAT.beard = [COL.beardW, COL.beardG, COL.beardD].map((col) => std(col, { map: beardTex, alphaTest: 0.42, side: DoubleSide, roughness: 0.92, bumpMap: beardTex, bumpScale: 0.6 }));
      // the feet, bare (Zevachim 24a: nothing between the feet and the floor): a man's foot in its length, the toes, the ankle up into the
      // hem; the left foot (its great toe within, -x), the right mirrored
      const footG = (() => {
        const g = new SphereGeometry(1, 18, 12), p = g.attributes.position;
        for (let i = 0; i < p.count; i++) {
          let x = p.getX(i), y = p.getY(i);
          const z = p.getZ(i), f = Math.max(0, z);
          if (y < 0) y *= 0.25;                                // the sole flat
          y *= 1 - 0.5 * f;                                    // low toward the toes
          x *= 1 + 0.22 * f - 0.25 * Math.max(0, -z);          // broad at the ball, narrow at the heel
          p.setXYZ(i, x * 0.068, 0.012 + (y + 0.25) * 0.055, z * 0.215 + 0.12);
        }
        g.computeVertexNormals();
        const parts = [g, new CylinderGeometry(0.047, 0.052, 0.2, 12).translate(0, 0.14, -0.02)];   // the ankle
        [[-0.042, 0.315, 0.016], [-0.02, 0.33, 0.013], [0.0, 0.333, 0.012], [0.019, 0.327, 0.0115], [0.037, 0.315, 0.011]].forEach(([x, z, r]) => parts.push(new SphereGeometry(r, 8, 6).scale(1, 0.8, 1.3).translate(x, 0.022, z)));   // the toes
        return mergeGeometries(parts);
      })();
      yield;   // PERF_800
      // the garments by the sleepers' heads (Tamid 1:1 "פושטין ומקפלין ומניחין אותן"; the Gemara 27a: "כנגד ראשיהן", not under them - "תיפוק
      // ליה משום איסורא דכלאים"): the folded linen and the hat; the belt rolled on them (its own mesh, roll)
      const pileGeo = () => mergeGeometries([
        tint(uvScale(new BoxGeometry(0.44, 0.1, 0.34), 2, 2), COL.linen).translate(0, 0.05, 0),
        tint(plain(new SphereGeometry(0.11, 10, 6, 0, Math.PI * 2, 0, HP).scale(1, 0.75, 1)), COL.hat).translate(0.08, 0.1, 0.07)
      ]);
      const G = {
        K: bodyGeo("K"), H: bodyGeo("H"), HK: bodyGeo("HK"), L: bodyGeo("L"), head: headG, beard: { K: beardG(envK), H: beardG(envH) }, pile: pileGeo(), belt: beltG,
        roll: uvScale(new CylinderGeometry(0.045, 0.045, 0.26, 12).rotateZ(HP), 4, 1),
        upperP: sleeve(false), upperL: sleeve(true), foreP: { 1: fore(false, 1), "-1": fore(false, -1) }, foreL: { 1: fore(true, 1), "-1": fore(true, -1) },
        foot: { 1: footG, "-1": mirrorX(footG.clone()) }
      };
      yield;   // PERF_800
      const figs = {};
      // TAMID_FIG_207 (the user, 12.11.2026 19:28: "שים לב להתאים את הדמויות לאלו שעשית בשרשור הזה"): the priests and the Levites are
      // the lotteries' priest (55-payis.js PAYIS_FIGURE4; his parts in SH.priestKit, shared) on this skeleton - g, lean, the two arms (sh,
      // el, grip) and the feet, which the poses below move; the high priest keeps this demonstration's body under his eight garments
      // (fitted to it: buildHP), with the priest's head, beard, sleeves, hands and feet. Without the kit (never in the plugin): as before.
      const KIT = SH.priestKit || null;
      const KG = KIT ? (() => {
        const K = KIT, FS = K.FS, sc = (q, s) => q.scale(s, s, s);
        const W1 = (q) => K.white(q);
        // an arm in amot: the sleeve from the shoulder to the elbow (up) and from the elbow to the wrist (fore), the priest's radii
        const upper = (up) => sc(K.sleeveUp(up / FS).clone(), FS);   // CLOTH_702
        const fore = (fo) => sc(K.sleeveFo(fo / FS).clone(), FS);
        const hand = (side, fo) => sc(K.at(K.handRaw(side), 0, -(fo / FS + 0.045), 0), FS);
        const handW = (side) => sc(K.at(K.handRaw(side), 0, -0.045, 0), FS);   // BIRKAT_HANDS_A2: the hand in its own wrist frame
        const foot = (side) => sc(K.footGeo(side).translate(-side * 0.1, 0, 0), FS);
        const P = { sx: K.SH_X * FS, sy: K.SH_Y * FS, up: K.UP * FS, fo: K.FORE * FS };      // the priest's own arm
        const H = { sx: 0.39, sy: 2.6, up: 0.6, fo: 0.66 };                                     // the high priest's: as this body (his garments)
        return {
          P, H,
          upP: upper(P.up), foP: fore(P.fo), handP: { 1: hand(1, P.fo), "-1": hand(-1, P.fo) }, handW: { 1: handW(1), "-1": handW(-1) },
          upH: upper(H.up), foH: fore(H.fo), handH: { 1: hand(1, H.fo), "-1": hand(-1, H.fo) },
          foot: { 1: foot(1), "-1": foot(-1) },
          // KIDDUSH_FOOT_213: the leg that rises - the thigh under the kutonet (along +y, 1 long: scaled to its length), the knee, the shin
          thigh: W1(new CylinderGeometry(0.084 * FS, 0.1 * FS, 1, 12, 1, true).translate(0, 0.5, 0)),
          knee: W1(K.sph(0.09 * FS, 0.09 * FS, 0.09 * FS, 12, 8)),
          shin: W1(new CylinderGeometry(0.04 * FS, 0.05 * FS, 1, 10, 1, true).translate(0, 0.5, 0)),
          neck: sc(K.at(new CylinderGeometry(0.066, 0.072, 0.09, 12), 0, 1.925, 0), 1),
          mLev: K.clothMat(COL.levite), mLevCap: K.mat(COL.levCap, { roughness: 0.9 }),
          // HAND_A2 (the user: "הידיים נראות מזעזע"): the kit's hand (shared/frag/hand.js) in its poses - rest, open (the blessing), flat
          // (kiddush), grip (round a handle), point ("הצביעו") - in the wrist's frame; the grip's place: the middle of the closed hand
          hands: K.handWr ? Object.fromEntries(["rest", "open", "flat", "grip", "fist", "point", "bless", "cup"].map((k) => [k, { 1: K.handWr(1, k), "-1": K.handWr(-1, k) }])) : null,
          gripAt: K.handAt ? { 1: K.handAt(1, "grip"), "-1": K.handAt(-1, "grip") } : null,
          // HAND_GRIP_A2: the closed hand's rings - round a handle (grip) and round a thin rod (fist): their middles and their ways
          ring: K.handAt ? Object.fromEntries(["grip", "fist"].map((k) => [k, { at: { 1: K.handAt(1, k), "-1": K.handAt(-1, k) }, ax: { 1: K.handAt(1, k + "Ax"), "-1": K.handAt(-1, k + "Ax") } }])) : null
        };
      })() : null;
      yield;   // PERF_800
      const makeFigKit = (id, kind) => {
        const K = KIT, FS = K.FS, lev = kind === "L", hp = kind === "H", n = Object.keys(figs).length;
        // HP_KIT_A2: the high priest - the one construction of both houses (SH.hpKit, shared/frag/hp-kit.js: his body, his eight
        // garments and their readings - the ephod, the mitznefet - on the kit's head, sleeves, hands and feet)
        if (hp && SH.hpKit) {
          const F = SH.hpKit().figure();
          F.g.visible = false;
          group.add(F.g);
          const f = { id, g: F.g, lean: F.lean, bend: null, legs: null, A: F.A, L: F.L, R: F.R, fl: F.fl, fr: F.fr, levite: false, kind, body: F.body, belt: F.belt, st: null, tag: null, kit: true, neck: null, upper: null, garb: F.garb };
          figs[id] = f;
          return f;
        }
        const g = new Group(), lean = new Group();
        g.add(lean);
        let body, belt = null, bend = null, neckG = null, upG = null;   // NIGHT_SIT_305: the neck's pivot; the part above the waist
        if (hp) {
          body = new Mesh(G.HK, MAT.fig);              // this demonstration's body (no ears: the head is the priest's)
          body.castShadow = true;
          lean.add(body);
          belt = new Mesh(G.belt, MAT.beltK);           // his avnet: "דברי הכל של כלאים"
          lean.add(belt);
          const hs = new Group();                       // the priest's head, where this body's head was (its mitznefet and tzitz sit on it)
          hs.scale.setScalar(1.3);
          hs.position.set(0, 3.0 - 1.3 * K.HEAD_Y, HZ);
          lean.add(hs);
          const hh = K.headOn(hs, K.HEAD_Y, K.mBeards[0], 1);
          if (K.tefOn) K.tefOn(hh);   // TEFILLIN_A2: "שערו היה נראה בין ציץ למצנפת, ששם מניחין תפילין" (Zevachim 19a)
        } else {
          const S = new Group();
          S.scale.setScalar(FS);
          lean.add(S);
          // KIDDUSH_BEND_212: the robe in two at the waist (55-payis.js WAIST) - all above it in `bend`, turned there (the legs upright)
          const WY = (K.WAIST || 0) * FS;
          bend = new Group();
          bend.position.y = WY;
          lean.add(bend);
          const U = new Group();
          U.scale.setScalar(FS);
          U.position.y = -WY;
          bend.add(U);
          body = new Mesh(K.gRobeLow || K.gRobeBody, lev ? KG.mLev : K.mRobe);
          body.castShadow = true;
          S.add(body);
          if (K.gRobeUp) { const up = new Mesh(K.gRobeUp, lev ? KG.mLev : K.mRobe); up.castShadow = true; U.add(up); }
          // NIGHT_SIT_305: the neck, the head and its cap or hat in one group, turned at the neck's foot (NK) - a guard asleep bows his
          // head (applyFig: headA). Not turned, all is where it was.
          const NKY = 1.86, NK = new Group();
          NK.position.y = NKY;
          U.add(NK);
          neckG = NK; upG = U;
          { const nk = new Mesh(KG.neck, K.mSkin); nk.position.y = -NKY; NK.add(nk); }
          if (!lev) { belt = new Mesh(K.gSash, TM.belt === "white" ? K.mSashWhite : K.mSashDyed); belt.userData.kit = true; U.add(belt); }
          const hg = K.headOn(NK, K.HEAD_Y - NKY, K.mBeards[n % K.mBeards.length], n);
          hg.rotation.set(0, (((n * 0.618) % 1) - 0.5) * 0.4, 0);   // every man a little different (a fixed turn, no chance)
          // TEFILLIN_A2: the head's tefillin on every priest and Levite (the Levite's cap set back, that they be seen before it)
          if (lev) { const cap = new Mesh(K.gCap, KG.mLevCap); cap.position.y = K.HEAD_Y - NKY; cap.rotation.x = -0.52; NK.add(cap); }
          else { const hat = new Mesh(K.gHat, K.mHat); hat.position.y = K.HAT_Y - NKY; hat.rotation.y = hg.rotation.y + (((n * 0.37) % 1) - 0.5) * 0.9; NK.add(hat); }
          if (K.tefOn) K.tefOn(hg);
        }
        const A = hp ? KG.H : KG.P, armMat = lev ? KG.mLev : K.mRobe;
        const arm = (side) => {   // side +1 = the left (+x), -1 = the right
          const sh = new Group();
          const by = bend ? bend.position.y : 0;   // KIDDUSH_BEND_212: the arms go with the body above the waist
          sh.position.set(side * A.sx, A.sy - by, 0);
          (bend || lean).add(sh);
          // LEVITE_SLEEVE_A2 (the user's decision 96, corrected): the sleeve is not rolled up - the arm tefillin under it (K.tefArm, below)
          sh.add(new Mesh(hp ? KG.upH : KG.upP, armMat));
          const el = new Group();
          el.position.y = -A.up;
          sh.add(el);
          el.add(new Mesh(hp ? KG.foH : KG.foP, armMat));
          // BIRKAT_HANDS_A2: the hand on a wrist joint (it turns and bends for the priestly blessing - applyFig)
          const wr = new Group();
          wr.position.y = -A.fo;
          el.add(wr);
          wr.add(wr.userData.hand = new Mesh(KG.handW[side], K.mHand || K.mSkin));
          const grip = new Group();
          // HAND_A2: where a handle lies in the closed hand (until now 0.08 under the wrist and 0.03 before it - by the small hand)
          if (KG.gripAt) { grip.position.set(KG.gripAt[side].x, -A.fo + KG.gripAt[side].y, KG.gripAt[side].z); grip.userData.fo = A.fo; }
          else grip.position.set(0, -(A.fo + 0.08), 0.03);
          el.add(grip);
          return { sh, el, grip, wr };
        };
        const L = arm(1), R = arm(-1);
        // TEFILLIN_A2 (the user, 00:58: "תפילין גם ללויים... של ראש ושל יד"): the Levite's arm tefillin, on his left arm (L)
        // LEVITE_SLEEVE_A2: the box a bulge in the sleeve over it, the strap seen only where it comes out by the hand
        if (lev && K.tefArm) K.tefArm(L.sh, L.el, A.up, A.fo, 0.07 * FS, 0.056 * FS, armMat, L.wr, 1);
        const fl = new Mesh(KG.foot[1], K.mSkin), fr = new Mesh(KG.foot[-1], K.mSkin);
        fl.position.x = 0.1 * FS;
        fr.position.x = -0.1 * FS;
        g.add(fl, fr);
        // KIDDUSH_FOOT_213 (the user, 16.11.2026 17:14): a leg that rises for kiddush, on each side - hidden while he stands (his own foot)
        let legs = null;
        if (bend) {
          legs = {};
          for (const side of [1, -1]) {
            const lg = new Group();
            lg.visible = false;
            lean.add(lg);
            const th = new Mesh(KG.thigh, lev ? KG.mLev : K.mRobe), kn = new Mesh(KG.knee, lev ? KG.mLev : K.mRobe);
            const sn = new Mesh(KG.shin, K.mSkin), ft = new Mesh(KG.foot[side], K.mSkin);
            for (const m of [th, kn, sn, ft]) { m.castShadow = true; lg.add(m); }
            legs[side] = { g: lg, th, kn, sn, ft };
          }
        }
        g.visible = false;
        group.add(g);
        const f = { id, g, lean, bend, legs, A, L, R, fl, fr, levite: lev, kind, body, belt, st: null, tag: null, kit: true, neck: neckG, upper: upG };   // NIGHT_SIT_305
        figs[id] = f;
        return f;
      };
      yield;   // PERF_800
      const makeFig = (id, kind) => {
        if (KIT) return makeFigKit(id, kind);   // TAMID_FIG_207
        const lev = kind === "L", g = new Group(), lean = new Group();
        g.add(lean);
        const body = new Mesh(G[kind], MAT.fig);
        lean.add(new Mesh(G.head, MAT.face));
        const bd = new Mesh(kind === "H" ? G.beard.H : G.beard.K, MAT.beard[kind === "H" ? 0 : Object.keys(figs).length % MAT.beard.length]);   // the beards' shades by turns
        bd.castShadow = true;
        lean.add(bd);
        body.castShadow = true;
        lean.add(body);
        let belt = null;
        if (!lev) { belt = new Mesh(G.belt, MAT.beltK); belt.castShadow = true; lean.add(belt); }
        const arm = (side) => {   // side +1 = the left (+x), -1 = the right
          const sh = new Group();
          sh.position.set(side * 0.39, 2.6, 0);
          lean.add(sh);
          sh.add(new Mesh(lev ? G.upperL : G.upperP, MAT.fig));
          const el = new Group();
          el.position.y = -0.6;
          sh.add(el);
          el.add(new Mesh(lev ? G.foreL[side] : G.foreP[side], MAT.fig));
          const grip = new Group();
          grip.position.set(0, -0.66, 0.03);
          el.add(grip);
          return { sh, el, grip };
        };
        const L = arm(1), R = arm(-1);
        const fl = new Mesh(G.foot[1], MAT.skin), fr = new Mesh(G.foot[-1], MAT.skin);
        fl.castShadow = fr.castShadow = true;
        fl.position.x = 0.1;
        fr.position.x = -0.1;
        g.add(fl, fr);
        g.visible = false;
        group.add(g);
        const f = { id, g, lean, L, R, fl, fr, levite: lev, kind, body, belt, st: null, tag: null };
        figs[id] = f;
        return f;
      };
      yield;   // PERF_800
      for (const id of FIG_IDS) { makeFig(id, "K"); yield; }   // PERF_800: עצירה אחרי כל דמות
      for (const id of LEV_IDS) { makeFig(id, "L"); yield; }
      // DESHEN_OUT_700 (יוני, 18.12.2026 02:26, על הוצאת הדשן: ״כן שיראו קצת בלויים״): הכהן שמוציא את הדשן - ״ופשט את בגדיו ולבש
      // בגדים אחרים והוציא את הדשן״ (ויקרא ו, ד); רש״י: ״לכך ולבש בגדים אחרים פחותין מהם״. אותה דמות של כהן, ובגדיו אפורים מעט, ובהם
      // כתמים של אפר ופיח ושוליים משופשפים. הגוון והכתמים - בחירת מודל
      { const fw = makeFig("dx", "K"), wm = MAT.fig.clone();
        try {
          const src = weave.image, cv = document.createElement("canvas"); cv.width = src.width; cv.height = src.height; const c = cv.getContext("2d");
          c.drawImage(src, 0, 0); c.fillStyle = "rgba(120,110,95,0.12)"; c.fillRect(0, 0, cv.width, cv.height);   // greyer, older linen
          let q = 71; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647;
          for (let k = 0; k < 9; k++) { const x = rn() * cv.width, y = rn() * cv.height, r = 4 + rn() * 14, g = c.createRadialGradient(x, y, 0, x, y, r);
            g.addColorStop(0, "rgba(96,88,76," + (0.1 + rn() * 0.12) + ")"); g.addColorStop(1, "rgba(80,72,62,0)"); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); }   // ash and soot stains
          for (let k = 0; k < 40; k++) { c.strokeStyle = "rgba(255,250,240,0.35)"; c.lineWidth = 0.6; c.beginPath(); const x = rn() * cv.width, y = rn() * cv.height; c.moveTo(x, y); c.lineTo(x + rn() * 6 - 3, y + rn() * 6 - 3); c.stroke(); }   // worn threads
          const tx = new CanvasTexture(cv); tx.wrapS = tx.wrapT = RepeatWrapping; tx.colorSpace = SRGBColorSpace; tx.repeat.copy(weave.repeat); wm.map = tx;
        } catch (_) {}
        wm.color = new Color(0xe6dfd2);
        // (הסריקה של 18.12: הגלימה של ערכת הכהנים היא K.mRobe ולא MAT.fig - לכן ההחלפה לא חלה. עכשיו כל חומר לבן שבדמות - הגלימה, השרוולים,
        // המכנסיים והמגבעת - מוחלף בעותק אפור מעט, ובו הכתמים)
        const worn = new Map(), CLOTH7 = new Set([MAT.fig, KIT && KIT.mRobe, KIT && KIT.mHat].filter(Boolean));
        yield;   // PERF_800
        fw.g.traverse((o) => { if (!o.isMesh || !o.material || Array.isArray(o.material)) return; const m0 = o.material;
          if (m0 === MAT.fig) { o.material = wm; return; }
          // WORN_CLOTH_700 (יוני, 19.12.2026: ״פני כהן לא אמורים להיות בלויים״; ״בגדים כן, כהן עצמו לא״; ״מעט דהויים, בלי קרעים״): רק הבגדים -
          // הכתונת, השרוולים והמגבעת (חומרי הבד של הערכה). עד כאן הוחלף כל חומר לבן, וגם העור (הפנים, הידיים והרגליים - חומר לבן ועליו
          // תמונת הפנים) קיבל את אריג הבד המוכתם: הפנים והרגליים נראו כבד, והמגבעת מוזרה
          if (!CLOTH7.has(m0)) return;
          if (!worn.has(m0)) { const m1 = m0.clone(); m1.color = new Color(0xe2d9c6); worn.set(m0, m1); }   // (גוון שמנת מעט כהה ואחיד, באריג של הכתונת עצמה - בלי מרקם אחר: הוא יצא כרשת של קווים על הבד)
          o.material = worn.get(m0); });
        MAT.figWorn = wm;
        // BEGADIM_702: ריש לקיש (יומא כג:) - ״יש לך עבודה שכשירה בשני כלים?״: כתונת ומכנסים, בלי מצנפת ובלי אבנט. והראש אינו גלוי (יוני, 156: ״לא יכול להיות בלי כיסוי ראש!״): כרוך בגמי -
        // הצעת המדווח, ואין לה מקור (כך נאמר גם בכרטיס). צורת הכריכה, מספר הכריכות והגוון - בחירת מודל. החבל כרוך באלכסון סביב הראש, מעל התפילין שבמצח, וקצות הגמי יוצאים מאחור
        if (KIT) {
          let hat = null; fw.g.traverse((o) => { if (o.isMesh && o.geometry === KIT.gHat) hat = o; });
          const reedTex = () => { const cv = document.createElement("canvas"); cv.width = 256; cv.height = 32; const c = cv.getContext("2d"); c.fillStyle = "#a8965a"; c.fillRect(0, 0, 256, 32);
            let q = 913; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647, C7 = ["#8d9150", "#c3b173", "#7c7038", "#b7a766", "#98a05c", "#d0c088", "#6d6433"];
            for (let k = 0; k < 260; k++) { c.strokeStyle = C7[(rn() * C7.length) | 0]; c.globalAlpha = 0.35 + rn() * 0.5; c.lineWidth = 0.7 + rn() * 1.6; const x = rn() * 256; for (const dx of [0, 256, -256]) { c.beginPath(); c.moveTo(x + dx, -1); c.lineTo(x + dx + 15, 33); c.stroke(); } }
            const t = new CanvasTexture(cv); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; t.repeat.set(7, 1); return t; };
          const reed = () => {   // הכריכה: שש כריכות וחצי של חבל, קלוע מעט זו בזו, עד ראש הראש
            const NU = 60, BN = 6.5, NV = 78, pos = [], uv = [], col = [], idx = [], G7 = new Group();
            for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) {
              const u = i / NU, v = j / NV, a = u * Math.PI * 2 + Math.PI, fr = Math.pow(Math.max(0, Math.cos(a)), 2);
              const w = v * BN + u, t = w - Math.floor(w), rope = Math.sqrt(Math.max(0, 1 - Math.pow(2 * t - 1, 2)));   // חתך החבל - עגול
              const th = Math.min(1, v * 1.02) * 1.5, R = Math.cos(th) * 0.985 + 0.03, H = 0.018 + 0.052 * fr * Math.pow(1 - v, 1.4) + 0.125 * Math.sin(th);
              const k = 1 + 0.085 * rope + 0.012 * Math.sin(w * 5.1 + a * 3), x = R * k * 0.124 * Math.sin(a), z = R * k * 0.136 * Math.cos(a) - 0.012, y = H + 0.011 * rope * Math.sin(th), cc = Math.cos(0.12), sn = Math.sin(0.12);
              pos.push(x, y * cc + z * sn, -y * sn + z * cc); uv.push(u + v * 0.3, t); const g = 0.5 + 0.5 * Math.pow(rope, 0.6); col.push(g, g, g);
            }
            for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const p0 = j * (NU + 1) + i, q0 = p0 + NU + 1; idx.push(p0, p0 + 1, q0, p0 + 1, q0 + 1, q0); }
            const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new Float32BufferAttribute(uv, 2)); g.setAttribute("color", new Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
            const m = new MeshStandardMaterial({ map: reedTex(), vertexColors: true, roughness: 0.95, metalness: 0, side: DoubleSide }); G7.add(new Mesh(g, m));
            const e = [], ei = [], ec = []; let q = 377; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647;   // קצות הגמי, מאחור
            for (let k = 0; k < 9; k++) { const a0 = (rn() - 0.5) * 1.5, L = 0.07 + rn() * 0.09, up = -0.4 + rn() * 1.5, w = 0.005 + rn() * 0.003, b0 = e.length / 3;
              for (let i = 0; i <= 5; i++) { const t = i / 5, y = 0.035 + L * (up * t - 0.9 * t * t), z = -0.142 - L * 0.62 * t, x = Math.sin(a0) * (0.03 + L * t), ww = w * (1 - 0.8 * t); e.push(x - ww, y, z, x + ww, y, z); const c7 = 0.8 + 0.25 * rn(); ec.push(0.72 * c7, 0.68 * c7, 0.4 * c7, 0.72 * c7, 0.68 * c7, 0.4 * c7); if (i) { const b = b0 + i * 2; ei.push(b - 2, b - 1, b, b - 1, b + 1, b); } } }
            const eg = new BufferGeometry(); eg.setAttribute("position", new Float32BufferAttribute(e, 3)); eg.setAttribute("color", new Float32BufferAttribute(ec, 3)); eg.setIndex(ei); eg.computeVertexNormals();
            G7.add(new Mesh(eg, new MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0, side: DoubleSide })));
            G7.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return G7;
          };
          yield;   // PERF_800
          let rG = null;
          TM.garbDx = () => { const two = TM.begadim === "rl"; if (two && !rG && hat) { rG = reed(); rG.position.copy(hat.position); rG.rotation.y = hat.rotation.y; hat.parent.add(rG); } if (hat) hat.visible = !two; if (rG) rG.visible = two; if (fw.belt) fw.belt.visible = !two; };
        } }
      yield;   // PERF_800
      makeFig("own", "L");   // KORBAN_501: the owner of an individual's offering (a model choice: the Levites' plain robe, not a priest's)
      // TZOARIM_A2 (the user's decision 69): the Levites' little ones - "אין קטן נכנס לעזרה לעבודה אלא בשעה שהלוים עומדים בשיר... רבי
      // אליעזר בן יעקב אומר, אין עולין למנין, ואין עומדים על הדוכן, אלא בארץ היו עומדין, וראשיהן מבין רגלי הלוים, וצוערי הלוים היו
      // נקראין" (Arachin 2:6; 84:12). Three boys, a Levite's figure at 0.72, without beard (their hair a plain cap of hair) and without
      // tefillin; their age and size - model choices
      for (const id of LEV_KIDS) {
        yield;   // PERF_800
        const f = makeFig(id, "L");
        f.g.scale.setScalar(0.72);
        f.kid = true;
        const heads = [];
        f.g.traverse((o) => { if (o.isMesh && o.name === "tefillin-rosh") heads.push(o); });
        { const ends = []; f.g.traverse((o) => { if (o.isMesh && o.name === "tefillin-rosh-ends") ends.push(o); }); for (const e of ends) e.removeFromParent(); }   // TEF_ENDS_BODY_420: their hanging ends too (now on the neck)
        for (const m of heads) { const hg = m.parent; m.removeFromParent(); if (KIT && KIT.headBare) { KIT.headBare(hg, KID_HAIR); continue; } const hair = hg.children[2]; if (hair && hair.isMesh) { hair.visible = false; const head = hg.children[0]; head.geometry.computeBoundingBox(); const bb = head.geometry.boundingBox, c = bb.getCenter(new Vector3()), sz = bb.getSize(new Vector3()); const sc = new Mesh(new SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, 1.5), KID_HAIR); sc.scale.set(sz.x * 0.53, sz.y * 0.53, sz.z * 0.54); sc.rotation.x = -0.42; sc.position.set(c.x, c.y + sz.y * 0.04, c.z - sz.z * 0.03); hg.add(sc); } }   // the hair over the crown and the back, the forehead and the face bare
        const arm = [];
        if (KIT && KIT.mTef) f.g.traverse((o) => { if (o.isMesh && o.name === "tefillin-bulge") arm.push(o); else if (o.isMesh && o.material === KIT.mTef) arm.push(o.parent && o.parent.isGroup && o.parent.children.every((c) => c.material === KIT.mTef) ? o.parent : o); });
        for (const o of new Set(arm)) o.removeFromParent();
      }
      yield;   // PERF_800
      // NIGHT_WATCH_305: the night's watch - Ish Har HaBayit (his tribe is not said: plain clothes in a colour of his own, as the
      // officers' "not said"), four Levite guards, and Ben Bavi and Gevini - priests ("בן בביי, שם כהן", Rabbeinu Elyakim on Yoma 23a;
      // "כהן ששמו גביני", the Bartenura on Tamid 3:8), in the priests' garments without the avnet: "לפיכך לובשם ביום עבודתו ואפילו
      // שלא בשעת עבודה, חוץ מן האבנט מפני שהוא שעטנז" (the Rambam, Klei HaMikdash 8:11)
      for (const id of ["bbv", "gev"]) { const f = makeFig(id, "K"); if (f.belt) f.belt.visible = false; yield; }   // PERF_800: עצירה אחרי כל דמות
      for (const id of ["ihb", "gk", "gn", "gc", "gp"]) { makeFig(id, "L"); yield; }
      if (KG) { const mI = KG.mLev.clone(); mI.color.setHex(0x56606e); figs.ihb.g.traverse((o) => { if (o.isMesh && o.material === KG.mLev) o.material = mI; }); }
      // INN_HOUSE_702: בעל האושפיזא (יומא יב.), בבגד בצבע אחר מן הבעלים. הצבע והמראה - בחירת מודל
      makeFig("inn", "L");
      yield;   // PERF_800
      if (KG) { const mI = KG.mLev.clone(), mC = KG.mLevCap.clone(); mI.color.setHex(0x8a6a48); mC.color.setHex(0x4a3a2c); figs.inn.g.traverse((o) => { if (o.isMesh && o.material === KG.mLev) o.material = mI; else if (o.isMesh && o.material === KG.mLevCap) o.material = mC; }); }
      // ---- the high priest in his eight (Rambam, Klei HaMikdash 9 - 10; 10:3 "לובש המעיל. ועל המעיל האפוד והחשן וחוגר בחשב האפוד על
      // המעיל מתחת החשן... ואחר כך צונף במצנפת וקושר הציץ למעלה מן המצנפת ושערו היה נראה בין ציץ למצנפת ושם היה מניח תפלין"):
      //  the robe "כלו תכלת... ואין לו בית יד" (9:3), to the feet (the Ramban 28:31 "עד רגלי האדם"; its opening not drawn), on its hem
      //   "פעמון ורמון פעמון ורמון": 72 bells of gold and as many pomegranates of the three wools (9:4);
      //  the ephod "רחבו כרחב גבו של אדם מכתף לכתף. וארכו מכנגד אצילי הידים מאחוריו עד הרגלים", its band "קשור על לבו תחת החשן", its two
      //   shoulders with a square shoham in gold on each (9:9 - 9:11; the stones' colour a model choice; the names on them not drawn);
      //  the breastplate "זרת על זרת... ארבעה טורים של אבן המפרשים בתורה כל אבן מהן מרבע ומשקע בבית של זהב" (9:6), "על לבו בשוה"
      //   (9:11), the stones of Shemot 28:17 - 20 in their rows, the tribes' names on them "כתולדותם... על האדם ראובן ועל ישפה בנימין" (9:7;
      //   Rashi 28:10, 28:21) and above and below them the Gemara's words (Yoma 73b; the user: as the Gemara); the
      //   first of a row at the viewer's right (model choice: as it is read); the stones' colours are not in the verse - a model choice,
      //   only to tell them apart; the chains of gold from its upper rings to the shoulders, the cords of techelet from its lower rings
      //   under the arms to the ephod's (9:8 - 9:11);
      //  the tzitz "טס של זהב רחב שתי אצבעות ומקיף מאזן לאזן... קדש מלמטה לה' מלמעלה" (9:1);
      //  the mitznefet - TM.mitz: Rashi "כמין כפת כובע" (28:4) "למעלה בגבה הראש ואינה עמקה לכנס בה כל הראש עד המצח", with his three
      //   cords, the middle one over it (28:37); or the Ramban "כעין צניף שצונף בו את ראשו, מגלגל ומחזיר... כפל על כפל" (28:31; the Rambam
      //   8:2 "כמי שלופף על השבר"), with the Rambam's one cord "נקשר... כנגד הערף" (9:2) "למעלה מן המצנפת" (10:3)
      // HP_KIT_A2: his eight garments - buildHP, its stones and its textures - are now in shared/frag/hp-kit.js (SH.hpKit), one
      // construction for both houses; the readings as before (TM.ephod, TM.mitz - applyGarb)
      const hpGarb = makeFig("hp", "H").garb || null;
      yield;   // PERF_800
      // ---- the sleepers of Beit HaMoked (Tamid 1:1): the elders on the stone benches ("רובדין של אבן", 30-courts.js - MOKED_WIDE_211,
      // FLOOR_211: the lower step x -33..-31 top 17, the upper -33..-32 top 18, z -69.5..-65.5, and the same on the east; the floor
      // 16), the young on the floor by the hearth, each
      // on his own garment, covered in his own clothes
      const sleepers = new Group(), piles = [];
      group.add(sleepers);
      {
        // SLEEPERS_N3 (fix-n3, 24.11.2026 - the user: "לא רואים כהנים ישנים על הרובדים"): the four elders of the house of the father - Middot 1:8 "וזקני
        // בית אב ישנים שם" (on the rovdin) - lie where the chosen reading of "רובדין של אבן" puts them (30-courts.js ROVDIN_A2, SH.rovdin.mode): the Rosh's, the
        // Bartenura's, the Rambam's and the Tiferet Yisrael's - on the top terrace of each end wall ("וברובד העליון היו ישנים זקני הבית אב", Yachin 1:56),
        // two side by side; the Mefaresh's - each in a bed-niche in the wall. Until 4.1.0 they lay inside the terraces' stone (the terraces had grown to
        // five, and these four were still where the two old steps had been). The young - "ופרחי כהונה איש כסתו בארץ" - on the floor, as before.
        // Every elder is built twice (the terrace's and the niche's, a shorter lying figure), and the one of the chosen reading is shown (sleepersNow)
        const GEO = () => SH.rovdinGeo || { FL: F, wxW: -33, wxE: -3, d0: 4.5, ds: 0.6, n: 5, z0: -69.9, z1: -65.1, NY0: [F + 1.6, F + 4.4], NDEP: 0.9, zc: -68.8 };
        const eld = [];
        SLEEP.forEach(([x, y, z, yaw], i) => {
          // SLEEPER_702: אדם ישן ממש, על צדו (shared/frag/sleeper-kit.js); זקני בית אב - זקנם לבן. compact - במיטה שבתוך כניסת החומה
          const mk = (compact) => {
            const s = tm_sleeper(KIT, { seed: i + 2, cover: i % 4, old: i < 4, short: compact, fold: !compact });
            if (i < 4) s.scale.setScalar(compact ? 0.74 : 0.85);
            if (s.userData.roll) piles.push(s.userData.roll);
            sleepers.add(s);
            return s;
          };
          const s = mk(false);
          s.position.set(x, y, z);
          s.rotation.y = yaw;
          if (i < 4) { const sN = mk(true); eld.push({ i, s, sN }); }
        });
        yield;   // PERF_800
        // where the elder i lies: [x, y, z, yaw] on the top terrace, or in his niche - the walkers' hint (hintY below) and the rising (RISEn) use these too
        const sleeperSpot = (i, mef) => {
          const g = GEO(), west = i < 2, sx = west ? 1 : -1, wallX = west ? g.wxW : g.wxE, k = i % 2;
          const sh = (r) => { const q = MKW(r[0], r[2]); return [q[0], r[1], q[1], r[3]]; };   // MOKED_SHOWN_700: כפי שהרובדין מוצגים
          if (mef) return sh([wallX - sx * (g.NDEP / 2 - 0.05), g.NY0[k] + 0.2, g.zc - 0.45, 0]);
          const dTop = g.d0 - g.ds * (g.n - 1);   // the top terrace's width (2.1)
          return sh([wallX + sx * (dTop * (k ? 0.76 : 0.26)), g.FL + g.n, -67.5 + (k ? 0.2 : -0.2), k ? Math.PI : 0]);
        };
        W_sleeperSpot = sleeperSpot;
        sleepersNow = () => {
          const mef = !!(SH.rovdin && SH.rovdin.mode === "mefaresh");
          for (const e of eld) { const p = sleeperSpot(e.i, mef); e.s.visible = !mef; e.sN.visible = mef; const t = mef ? e.sN : e.s; t.position.set(p[0], p[1], p[2]); t.rotation.y = p[3]; }
        };
        yield;   // PERF_800
        sleepersNow();
        SH.sleepersNow = () => sleepersNow();   // SLEEPERS_N3: called by the rovdin switch (30-courts.js)
      }
      yield;   // PERF_800
      // ---- the lamb (Tamid 3:3): faces +z; legs that swing; bound = on its side, the legs together (4:1 "ראשו לדרום ופניו למערב")
      // LAMB_211 (the user, 14.11.2026: "את הטלאים עשית ציוריים מדי, אני רוצה אותם ממש אמיתיים"): the kit's lamb (10-core.js
      // lambKit: the animal's own build, with its joints) - the same lamb as in its chamber. Until 2.0.1: a ball, a tube and sticks.
      const lamb = (() => {
        const L = ctx2.H.lambKit().build();
        L.g.visible = false;
        group.add(L.g);
        L.set({ pose: "bound" }); const thL = L.throatL(new Vector3()); L.set({});   // TAMID_SHECHITA_488: the throat's place, bound (the lamb's frame)
        // KORBAN_501: the head's place, standing (the lamb's frame) - where the owner's hands rest in the leaning
        let hdL = new Vector3(0, 0.62, 0.62);
        try { L.g.updateMatrixWorld(true); hdL = L.g.worldToLocal(L.head.getWorldPosition(new Vector3())); } catch (_) {}
        // ASHAM_700: קרני האיל (אשם - איל; רמב״ם מעשה הקרבנות א, יד: ״איל... הזכרים בני שנתים״) - שתי קרניים מסולסלות משני צדי הראש:
        // יוצאות מלמעלה, נכרכות לאחור, למטה ולפנים סביב האוזן, עבות בבסיסן ודקות בקצה, ובהן טבעות־צמיחה. נראות רק באשם (TM.ram), והאיל
        // גדול מן הכבש. צורתן, גודלן וצבען - בחירת מודל
        const horns = tm_ramHorns(); horns.visible = false; try { L.head.add(horns); } catch (_) {}   // PROPS_702: shared/frag/props-kit.js
        // ASHAM_700: the head's and the throat's places scale with the beast (the ram is bigger) - the hands and the knife find them
        const scl = (v) => { const k = TM.ram ? 1.12 : 1; return { x: v.x * k, y: v.y * k, z: v.z * k }; };
        return { g: L.g, body: L.body, legs: L.legs, head: L.head, set: L.set, throatL: L.throatL, get thL() { return scl(thL); }, get hdL() { return scl(hdL); }, st: null, horns };
      })();
      yield;   // PERF_800
      // TAMID_HEFSHET_488: the lamb hung by its hocks on a hook of the pillars (as the Passover's, 57-pesach.js PESACH_HANG_488) - the
      // fleece over the flesh, cut away from above as he flays (a plane in the world, the renderer's own clipping); the head, the forelegs
      // and the right hind leg hidden as each is cut off and given
      const hung = (() => {
        const H = new Group(); H.visible = false; group.add(H);
        const cut = new Plane(new Vector3(0, -1, 0), 1e4), LKt = ctx2.H.lambKit();
        const mk = (mat, sc) => {   // CARCASS_702: מתחת לצמר - גוף מופשט של ממש, חלקים־חלקים (shared/frag/carcass.js); mat - הצמר, ובלעדיו - הבשר
          const b = mat ? LKt.build({ hung: true }) : tm_carcassBuild(LKt, { parts: true }), g = b.g; g.rotation.x = Math.PI / 2;
          b.legs[2].rotation.x = b.legs[3].rotation.x = Math.PI / 2;
          b.legs[2].position.x = 0.07; b.legs[3].position.x = -0.07;
          b.legs[0].rotation.x = b.legs[1].rotation.x = -Math.PI / 2 + 0.25;
          b.head.rotation.x = -0.35;
          g.traverse((o) => { if (o.isMesh) { if (mat) o.material = mat; o.userData.noPick = true; o.castShadow = true; } });
          g.scale.setScalar(sc);
          const W2 = new Group(); W2.add(g); H.add(W2);
          W2.updateMatrixWorld(true);
          const hk = new Vector3(), a1 = b.legs[2].localToWorld(new Vector3(0, -0.37, -0.085)), a2 = b.legs[3].localToWorld(new Vector3(0, -0.37, -0.085));
          hk.addVectors(a1, a2).multiplyScalar(0.5); W2.worldToLocal(hk);
          g.position.sub(hk);
          return { W: W2, g, b };
        };
        const fleeceM = LKt.mat.clone(); fleeceM.clippingPlanes = [cut]; fleeceM.clipShadows = true;
        const meat = mk(null, 1), fleece = mk(fleeceM, 1), horns = tm_ramHorns(); horns.visible = false; try { meat.b.head.add(horns); } catch (_) {}   // RAM_HUNG_702 (M-114): גם כשהאיל תלוי - קרניו עליו, ובמידתו (עד כאן נעלמו, והוא קטן, ברגע שנתלה)
        return { H, cut, meat, fleece, horns, len: 1.75, skirt: tm_hideSkirt(fleece.b.body) };
      })();
      yield;   // PERF_800
      // ---- the vessels and the other things: each a prop, in the world or held at a figure's grip
      const props = {};
      const prop = (id, o, grip, upright = true) => { const p = { id, o, grip: grip || { p: [0, 0, 0], r: [0, 0, 0] }, upright, st: null }; o.visible = false; group.add(o); props[id] = p; return p; };
      const mesh = (geo, mat, x = 0, y = 0, z = 0) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; return m; };
      const pan = (mat) => {   // a fire pan: a shallow box with a long handle (Tamid 1:4 "מחתת הכסף"; 5:5 "לתוך של זהב")
        const g = new Group();
        // PAN_OPEN_603 (יוני, 14.12.2026: ״איך זה מחתה, בדיוק?״): עד 6.0.2 גוש מלא. עכשיו כלי פתוח - שולי מתכת דקים, ארבע דפנות נמוכות
        // ושפה, ״בית קבול יש להם לטל בהן גחלים״ (רש״י שמות כז, ג); הגחלים בתוכו. המידות - בחירת מודל
        // PAN_KAV_702: ״בכל יום חותה בשל ארבעת קבין ומערה בתוך של שלשת קבין״ (יומא ד, ד, 55:34) - של זהב קטנה, בשורש השלישי של שלושה רבעים (0.909); עד כאן שתיהן במידה אחת.
        // ובלי טבעת בראשן (״בכל יום לא היה לה ניאשתיק״, יומא מד:)
        const kv = mat === MAT.gold ? 0.909 : 1, W = 0.62 * kv, H = 0.13 * kv, Z0 = 0.62;   // VESSEL_KIT_702: פינות מעוגלות, שפה, ובית יד שיוצא מן הדופן; בית היד - בעובי שהיד סוגרת (HAND_GRIP_A2: 0.028)
        g.add(mesh(tm_vkPan(W, H, Z0, 0.08, -0.275, 0.028), mat));
        const coals = mesh(tm_vkCoals(W - 0.07, W - 0.07, 0.085 * kv, 46, mat === MAT.gold ? 11 : 5), tm_emberMat(), 0, 0.03, Z0);   // EMBER_702: גחלים לוחשות
        coals.visible = false; coals.castShadow = false;
        g.add(coals);
        g.userData.coals = coals;
        return g;
      };
      yield;   // PERF_800
      // DESHEN_OUT_700: THE PESACHTER - ״ופסכתר היתה כלי גדול מחזקת לתך, ושתי שרשרות היו בה, אחת שהוא מושך בה ויורד, ואחת שהוא אוחז בה
      // מלמעלן בשביל שלא תתגלגל... ומורידין בה את הדשן מעל גבי המזבח״ (תמיד ה, ה; 88:31); הברטנורא (634:188, 190): ״כלי אחד גדול. תרגום
      // סירותיו, פסכתרוותיה״, ״אחת מצד זה ואחת מצד זה... היה כהן אחד לפניו שמושכו בשרשרת וכהן אחד היה למעלה מן הפסכתר ותופס בשרשרת שלפניו
      // שלא תתגלגל במדרון הכבש״; היכין (818:562, 564): ״ואת קערותיו מתרגמינן וית פסכתרוותיה״, ״מחזקת לתך הוא ט״ו סאין שהוא חצי כור״.
      // לכן: סיר גדול ורחב, פתוח מלמעלה (כופין אותו על הגחלים ועל השרץ), עם שתי שרשרות משני צדיו, ובתוכו אפר. לתך - כמאה וחמישים ליטר
      // (בשיעור סאה כשמונה עד עשרה ליטר): קוטר כאמה וחצי וגובה כשלושה רבעי אמה. המתכת, צורת הדפנות ואורך השרשרות - בחירת מודל
      // the ash: finer and darker spots, a few unburnt bits (shared/frag/ash-kit.js)
      // (כמו התפוח - ״האפר צריך להיות כדשן שחור״, יוני 10.11.2026; 40-altar.js ashMat): שחור, כתמים כהים ובהירים מעט, גרגרים שחורים
      // ומעט נקודות בהירות, ושברי פחם. עד הסריקה של 18.12 - אפור בהיר, שלא התאים לתפוח שממנו נלקח
      const ASHM = tm_ashMat({ base: "#232120", spots: ["#1a1918", "#3a3734", "#55514c", "#9a958c"] });
      MAT.ash = ASHM;
      const ashMound = tm_ashMound;   // ASH_ROUND_700; ASH_KIT_702: ערמה עגולה ולא אחידה (shared/frag/ash-kit.js)
      yield;   // PERF_800
      prop("psk", (() => {
        const g = new Group(), cu = tm_copper(0xb7823e, 0.4, { metalness: 0.8 });   // VESSEL_KIT_702: הנחושת של כל הבית (עד כאן חום כהה)
        const prof = [[0.001, 0], [0.5, 0], [0.66, 0.08], [0.74, 0.3], [0.76, 0.62], [0.8, 0.7], [0.78, 0.72], [0.72, 0.66], [0.7, 0.3], [0.62, 0.11], [0.001, 0.06]].map(([x, y]) => new Vector2(x, y));
        const body = mesh(new LatheGeometry(prof, 40), cu); body.material = cu.clone(); body.material.side = DoubleSide; g.add(body);
        const fill = mesh(ashMound(0.7, 0.28, 16, 7), ASHM, 0, 0.55, 0); fill.name = "pskAsh"; fill.visible = false; g.add(fill);
        const link = new TorusGeometry(0.045, 0.012, 6, 12), lm = std(0x5a4a3a, { roughness: 0.5, metalness: 0.8 });
        for (const sd of [-1, 1]) {   // the two chains: at the rim's two sides along the way (+z - down the ramp, -z - up it), rising to the hands
          const ch = new Group(); ch.name = sd > 0 ? "pskChainFront" : "pskChainBack";
          for (let k = 0; k < 16; k++) { const l = new Mesh(link, lm); l.position.set(0, 0, k * 0.075); l.rotation.set(0, k % 2 ? HP : 0, HP); l.castShadow = true; ch.add(l); }
          ch.position.set(0, 0.7, sd * 0.78); ch.rotation.y = sd > 0 ? 0 : Math.PI; ch.rotation.x = -0.6; g.add(ch);
          const ring = mesh(new TorusGeometry(0.06, 0.016, 8, 16), lm, 0, 0.7, sd * 0.78); g.add(ring);
        }
        g.userData.fill = fill;
        return g;
      })(), null);
      yield;   // PERF_800
      prop("kup", (() => {   // the vessel he carries the ash out in - a deep basket of palm leaves (a model choice: no source names it)
        const g = new Group(), cv = document.createElement("canvas"); cv.width = 128; cv.height = 64; const c = cv.getContext("2d");
        c.fillStyle = "#9c7a4a"; c.fillRect(0, 0, 128, 64); for (let y = 0; y < 64; y += 6) for (let x = 0; x < 128; x += 8) { c.fillStyle = ((x / 8 + y / 6) % 2) ? "#7d5f36" : "#b38f5b"; c.fillRect(x, y, 7, 5); }
        const tx = new CanvasTexture(cv); tx.wrapS = tx.wrapT = RepeatWrapping; tx.colorSpace = SRGBColorSpace; tx.repeat.set(4, 1);
        const bm = std(0xffffff, { roughness: 0.95, map: tx, side: DoubleSide });
        g.add(mesh(new CylinderGeometry(0.3, 0.22, 0.36, 18, 1, true), bm, 0, 0.18, 0));
        g.add(mesh(new CircleGeometry(0.22, 18).rotateX(HP), bm, 0, 0.005, 0));
        const a2 = mesh(ashMound(0.28, 0.1, 10, 13), ASHM, 0, 0.3, 0); a2.name = "kupAsh"; a2.visible = false; g.add(a2); g.userData.fill = a2;
        // KUP_HANDLE_700 (יוני, 19.12.2026, על הוצאת הדשן: ידיים שאינן אוחזות בסל - ״ידיים לא מחוברות לכלי״): שתי אוזניים לסל, והיד סגורה על
        // אחת מהן (כמו הטני) - הסל תלוי מן היד. עד כאן לא הייתה לו ידית, והוא ריחף שליש אמה מתחת ליד. האוזניים וצורתן - בחירת מודל
        for (const sd of [-1, 1]) g.add(mesh(new TorusGeometry(0.09, 0.02, 6, 12, Math.PI).rotateY(HP), bm, sd * 0.3, 0.3, 0));
        return g;
      })(), { p: [0, -0.32, 0.1], r: [0, 0, 0] }).handle = { at: [-0.3, 0.39, 0], atL: [0.3, 0.39, 0], dir: [0, 0, 1] };
      yield;   // PERF_800
      prop("ashBit", mesh(ashMound(0.42, 0.2, 8, 19), ASHM), null).o.userData.scalable = true;   // the ash as it falls from the basket (ASH_ROUND_700: עגולה, וגדלה כשהאפר יוצא מן הסל)
      // SCOOP_700: האפר שעל ראש המזבח סביב התפוח, שממנו מעלים על גביו (״החלו מעלין באפר על גבי התפוח״) - ארבע ערמות קטנות, אחת לפני כל
      // כהן; קטנות בכל גריפה. מקומן וגודלן - בחירת מודל
      for (let i = 0; i < 4; i++) prop("ashP" + i, mesh(ashMound(0.62, 0.16, 7, 31 + i), ASHM), null).o.userData.scalable = true;
      // HAND_GRIP_A2: held by the handle's end (applyProps - holdHandle)
      prop("machtaS", pan(MAT.silver), { p: [0, -0.1, 0.05], r: [0, 0, 0] }).handle = { at: [0, 0.08, -0.2], dir: [0, 0, 1] };
      prop("machtaG", pan(MAT.gold), { p: [0, -0.1, 0.05], r: [0, 0, 0] }).handle = { at: [0, 0.08, -0.2], dir: [0, 0, 1] };
      prop("teni", (() => {   // "הטני דומה לתרקב גדול של זהב" (3:6): a deep golden basket with two handles
        const g = new Group();
        // VESSEL_KIT_702: דופן, שפה מעובה, בסיס ופנים; האוזניים - במקומן
        g.add(mesh(tm_vkLathe([[0.2, 0], [0.245, 0.004], [0.252, 0.03], [0.243, 0.046], [0.262, 0.14], [0.29, 0.26], [0.31, 0.365], [0.318, 0.385], [0.334, 0.4], [0.334, 0.418], [0.322, 0.428], [0.304, 0.42], [0.298, 0.38], [0.276, 0.25], [0.246, 0.12], [0.225, 0.045], [0.16, 0.028]], 40, { top: true, bot: true }), MAT.gold));
        for (const s of [-1, 1]) g.add(mesh(new TorusGeometry(0.09, 0.022, 10, 24, Math.PI).rotateY(HP), MAT.gold, s * 0.32, 0.3, 0), ...[-1, 1].map((q7) => mesh(new SphereGeometry(0.032, 12, 8), MAT.gold, s * 0.312, 0.3, q7 * 0.09)));
        const ash = mesh(tm_ashMound(0.27, 0.09, 7, 19), tm_ashMat({ base: "#8f8a83", spots: ["#aaa59c", "#78746e", "#c6c0b5", "#504c48"], char: 70 }), 0, 0.28, 0);   // DISHUN_HANDS_702: אותו אפר שעל גג המזבח (עד כאן דיסקית שחורה)
        ash.visible = false;
        g.add(ash);
        g.userData.ash = ash;
        return g;
      })(), { p: [0, -0.32, 0.22], r: [0, 0, 0] }).handle = { at: [-0.32, 0.39, 0], atL: [0.32, 0.39, 0], dir: [0, 0, 1] };   // HANDS_LIMBS_503: בידיתו (עד עכשיו לפני היד, 0.23 ממנה), תלוי החוצה
      yield;   // PERF_800
      prop("kuz", (() => {   // "והכוז דומה לקיתון גדול של זהב" (3:6): a pitcher with a handle
        const g = new Group();
        // VESSEL_KIT_702: בטן עגולה, צוואר, שפה ובסיס; האוזן יוצאת מן הבטן אל השפה, ועוברת במקום שבו היד אוחזת (0, 0.4, ‎-0.32)
        g.add(mesh(tm_vkLathe([[0.1, 0], [0.142, 0.003], [0.147, 0.02], [0.13, 0.036], [0.15, 0.06], [0.188, 0.115], [0.208, 0.18], [0.205, 0.25], [0.185, 0.32], [0.155, 0.39], [0.122, 0.45], [0.103, 0.5], [0.103, 0.54], [0.115, 0.58], [0.134, 0.605], [0.134, 0.616], [0.124, 0.618], [0.103, 0.585], [0.09, 0.54], [0.09, 0.5], [0.11, 0.44], [0.15, 0.37], [0.19, 0.24], [0.17, 0.1], [0.1, 0.04]], 40, { top: true, bot: true }), MAT.gold));
        g.add(mesh(tm_vkTube([[0, 0.24, -0.198], [0, 0.262, -0.255], [0, 0.325, -0.303], [0, 0.4, -0.32], [0, 0.476, -0.302], [0, 0.545, -0.23], [0, 0.592, -0.128]], (u) => 0.0225 - 0.004 * Math.sin(u * 3.1416), { seg: 26, rad: 10 }), MAT.gold));
        return g;
      })(), { p: [0, -0.3, 0.12], r: [0, 0, 0] }).handle = { at: [0, 0.4, -0.32], dir: [1, 0, 0] };   // HANDS_LIMBS_503: בידיתו (עד עכשיו 0.19 מן היד)
      prop("kaf", (() => {   // "והכף דומה לתרקב גדול של זהב... והבזך היה בתוכו, מלא וגדוש קטרת. וכסוי היה לו" (6:3 / 5:4)
        const g = new Group();
        g.add(mesh(tm_vkLathe([[0.2, 0], [0.262, 0.004], [0.27, 0.028], [0.258, 0.045], [0.275, 0.12], [0.305, 0.24], [0.332, 0.35], [0.322, 0.352], [0.292, 0.23], [0.262, 0.11], [0.235, 0.045], [0.16, 0.03]], 44, { top: true, bot: true }), MAT.gold));   // VESSEL_KIT_702
        g.add(mesh(new TorusGeometry(0.34, 0.028, 10, 48).rotateX(HP), MAT.gold, 0, 0.36, 0));   // HAND_GRIP_A2: its lip rolled - where the hand holds it (a model choice)
        const lid = new Group();
        lid.add(mesh(new SphereGeometry(0.29, 44, 14, 0, Math.PI * 2, 0, Math.PI / 2.4), MAT.gold, 0, 0.295, 0));   // HAND_GRIP_A2: within the lip, on it (0.35 until now - over it)
        lid.add(mesh(tm_vkLathe([[0.034, 0], [0.026, 0.016], [0.022, 0.03], [0.034, 0.045], [0.05, 0.066], [0.056, 0.09], [0.048, 0.116], [0.026, 0.134], [0.0008, 0.14]], 24), MAT.gold, 0, 0.572, 0));   // כפתור חרוט
        // KAF_CLOTH_A2 (the user's decision 61): "ומטוטלת היתה עליו מלמעלה" (Tamid 5:4) - as the Aruch in the Bartenura (634:180)
        // "חתיכת בגד... שהיה נתון על כסוי הבזך כמין סודר קטן לנוי", the Yachin (818:546) and the Mefaresh (2105:394) "מפה קטנה מאד כמין
        // חתיכת בגד": a small cloth lying on the cover, round its knob. Its colour and size - model choices.
        lid.add(mesh(new SphereGeometry(0.297, 18, 4, 0, Math.PI * 2, 0, 0.5), MAT.cloth, 0, 0.295, 0));
        g.add(lid);
        g.userData.lid = lid;
        return g;
      })(), { p: [0, -0.3, 0.25], r: [0, 0, 0] }).handle = { at: [0, 0.36, -0.34], dir: [1, 0, 0], dirL: [-1, 0, 0] };   // HAND_GRIP_A2: by the lip, the vessel hanging outward
      yield;   // PERF_800
      prop("bazach", (() => {   // the dish of incense, "מלא וגדוש"
        const g = new Group();
        g.add(mesh(tm_vkLathe([[0.09, 0], [0.118, 0.002], [0.122, 0.014], [0.112, 0.022], [0.148, 0.04], [0.182, 0.07], [0.2, 0.098], [0.201, 0.104], [0.194, 0.106], [0.18, 0.09]], 40, { bot: true, top: true }), MAT.gold));   // VESSEL_KIT_702
        // KETORET_REAL_700 (יוני, 18.12.2026 00:31, על צילום הבזך בתצוגת הכלים: ״הפנים של הבזך לא אמיתי״): עד כאן כיפה חומה חלקה. עכשיו
        // קטורת של ממש - ״מלא וגדוש קטרת״ (תמיד ה, ד), והיא שחוקה ״דקה מן הדקה״ (כריתות ו:): תל של אבקה שעולה מעל שפת הבזך, ופני התל
        // לא חלקים (גבשושיות קלות), ומרקם של גרגרים דקים בגווני חום, אדמדם, צהבהב וכהה - כתערובת של סממנים. הגוונים, הגובה והגבשושיות - בחירת מודל
        {
          // a polar grid with ONE centre vertex (a sphere's pole has many, and the bumps tore it into a star)
          const R0 = 0.188, RN = 14, SN = 48, pos = [0, 0.188 * 0.34, 0], uvs = [0.5, 0.5], idx = [];
          const hAt = (x, z) => { const rad = Math.hypot(x, z) / R0; return R0 * 0.34 * Math.sqrt(Math.max(0, 1 - rad * rad)) + 0.0025 * Math.sin(x * 61 + z * 17) * Math.cos(z * 53 - x * 11) * Math.min(1, (1 - rad) * 6); };
          for (let r = 1; r <= RN; r++) for (let k = 0; k < SN; k++) {
            const rr2 = R0 * r / RN, a = k / SN * Math.PI * 2, x = rr2 * Math.cos(a), z = rr2 * Math.sin(a);
            pos.push(x, r === RN ? 0 : hAt(x, z), z); uvs.push(x / (2 * R0) + 0.5, z / (2 * R0) + 0.5);
          }
          const vi = (r, k) => r === 0 ? 0 : 1 + (r - 1) * SN + (k % SN);
          for (let k = 0; k < SN; k++) idx.push(0, vi(1, k + 1), vi(1, k));
          for (let r = 1; r < RN; r++) for (let k = 0; k < SN; k++) idx.push(vi(r, k), vi(r, k + 1), vi(r + 1, k + 1), vi(r, k), vi(r + 1, k + 1), vi(r + 1, k));
          const pg = new BufferGeometry(); pg.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3)); pg.setAttribute("uv", new BufferAttribute(new Float32Array(uvs), 2)); pg.setIndex(idx);
          pg.computeVertexNormals();
          const heap = mesh(pg, tm_ketoretM(), 0, 0.1, 0); heap.name = "ketoretHeap"; g.add(heap);
        }
        return g;
      })(), { p: [0, -0.06, 0.12], r: [0, 0, 0] }).handle = { at: [0, 0.09, -0.19], dir: [1, 0, 0] };   // HANDS_LIMBS_503: בשפתו (עד עכשיו 0.12 מן היד)
      yield;   // PERF_800
      // MAGREFA_ERCHIN_A2 (the user's decision 62): the magrefa that is thrown (Tamid 5:6) as the Gemara, Arachin 11a (134:342) "היא אמה
      // וגבוהה אמה, וקתא יוצא הימנה, ועשרה נקבים היו בה" - a box of an amah, an amah high, a handle out of it, ten holes. Its breadth
      // (half an amah), its metal and the holes' places - model choices. Until now a broad blade on a handle.
      prop("magrefa", (() => {
        const g = new Group();
        g.add(mesh(new BoxGeometry(1.0, 1.0, 0.5), MAT.bronze, 0, 0, 1.2));
        const hm = new MeshStandardMaterial({ color: 0x1a120c, roughness: 1 });
        for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) { const h = new Mesh(new CircleGeometry(0.055, 10), hm); h.position.set(-0.36 + c * 0.18, 0.2 - r * 0.4, 1.2 + 0.252); g.add(h); }
        const reeds = new Group(); reeds.name = "magrefaReeds"; reeds.visible = TM.magr === "shmuel"; g.add(reeds); g.userData.reeds = reeds;   // MAGREFA_TWO_503: רש״י - קנה בכל נקב, ועשרה נקבים בכל קנה
        const reedM = std(0xc8b27a, { roughness: 0.7 });
        for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) { const x = -0.36 + c * 0.18, y = 0.2 - r * 0.4, L = 0.55 + ((r * 5 + c) % 4) * 0.08;
          reeds.add(mesh(new CylinderGeometry(0.035, 0.04, L, 8).rotateX(HP), reedM, x, y, 1.2 + 0.25 + L / 2));
          for (let k = 0; k < 10; k++) { const hh = new Mesh(new CircleGeometry(0.011, 6), hm); hh.position.set(x, y + 0.036, 1.2 + 0.3 + k * (L - 0.1) / 10); hh.rotation.x = -HP; reeds.add(hh); } }
        g.add(mesh(new CylinderGeometry(0.028, 0.028, 0.95, 8).rotateX(HP), MAT.wood, 0, 0, 0.5));   // HAND_GRIP_A2: as thick as the hand's ring (0.04 until now)
        return g;
      })(), { p: [0, 0, 0], r: [1.0, 0, 0] }, false).handle = { at: [0, 0, 0.1], dir: [0, 0, 1] };   // held by its handle's end, along the hand's ring
      yield;   // PERF_800
      props.magrefa.upright = true;   // HAND_GRIP_A2: held level, the box before him (not up in the air when the arm is bent); thrown - as it was
      prop("mizrak", (() => {   // the bowl of the blood
        // MIZRAK_SILVER_A2 (the user, on picture 37: black, as a funnel - "כלי שרת — מתכת: כסף או זהב, עם ברק"): silver that shines in the
        // dawn too - less mirror (it reflected the dark sky), its own light a little; inside and out
        const mzM = std(0xe4e8ee, { metalness: 0.5, roughness: 0.22, emissive: 0x5a6068, emissiveIntensity: 0.55, side: DoubleSide });
        // MIZRAK_A2 (the user: "הוא נראה כספל מאורך, רק מחודד בסופו"; held "ביד אחת, בידית או בגוף, איך שנראה טבעי"): the shared cone with
        // its rod (shared/frag/mizrak.js), held in one hand by the rod's end, the cone before him and a little inward; until now a broad
        // bowl with a short point, its point in the palm
        //@@include mizrak
        const bm = MAT.blood.clone();
        bm.opacity = 0.95;
        return tm_mizrak(mzM, { r: 0.17, at: "rod", handleYaw: 1.92, bloodMat: bm });
      })(), { p: [0, 0, 0.02], r: [0, 0, 0] });   // MIZRAK_A2: the rod's end in the hand
      yield;   // PERF_800
      // HAND_GRIP_A2: the thin rod (0.0085) in the closed fist (its ring 0.006 x 1.4), a little in from its end; the rod's way from its end
      // to the cone (mizrak.js: up at atan 0.42, turned by handleYaw)
      { const p = props.mizrak, a = Math.atan2(0.42, 1), hy = 1.92, d = [-Math.cos(a) * Math.cos(hy), -Math.sin(a), Math.cos(a) * Math.sin(hy)];
        p.hold = "fist"; p.handle = { at: d.map((v) => v * 0.022), dir: d }; }
      // KNIFE_A2 (the user's decision 72 e - a model choice): the slaughterer's knife in his hand - a long blade, straight, without a point,
      // and a wooden handle; along the hand's way (its -y)
      prop("knife", (() => {
        const g = new Group();
        // VESSEL_KIT_702: להב שגבו עבה וחודו דק, ושתי כפות של עץ מסומרות אל זנבו; האורך, הרוחב והאחיזה - כמו שהיו
        const kM = std(0xd3d8de, { metalness: 0.5, roughness: 0.24, emissive: 0x3a4046, emissiveIntensity: 0.35 });
        g.add(mesh(tm_vkBox(0.05, 0.06, 0.021, [[0.012, -0.085], [0.002, -0.072], [0.006, -0.03], [0.003, 0.03], [0.006, 0.08], [-0.001, 0.106], [0.006, 0.12], [0.018, 0.124]], { grain: true, top: true, bot: true, k: 4 }), MAT.wood));
        for (const y7 of [-0.05, 0.02, 0.085]) g.add(mesh(new CylinderGeometry(0.0055, 0.0055, 0.054, 10).rotateZ(HP), kM, 0, y7, 0));
        g.add(mesh(tm_vkBlade(0.5, 0.075, 0.012), kM, 0, -0.08, 0.004));
        return g;
      })(), { p: [0, 0.02, 0.0], r: [0, 0, 0] }, false);
      yield;   // PERF_800
      prop("cup", mesh(tm_vkLathe([[0.07, 0], [0.1, 0.004], [0.104, 0.02], [0.092, 0.032], [0.083, 0.07], [0.086, 0.115], [0.104, 0.19], [0.128, 0.262], [0.132, 0.27], [0.126, 0.274], [0.119, 0.262], [0.094, 0.19], [0.076, 0.115], [0.07, 0.07], [0.05, 0.05]], 36, { bot: true, top: true }), (() => { const m = MAT.gold.clone(); m.side = 2; if (m.metalness != null) m.metalness = Math.min(m.metalness, 0.55); if (m.roughness != null) m.roughness = Math.max(m.roughness, 0.35); if (m.emissive) m.emissive.setHex(0x3a2806); return m;   /* CUP_BOTH_451: seen as gold at night too, inside and out */ })()), { p: [0, -0.12, 0.1], r: [0, 0, 0] });   // LAMB_CUP_451: larger (0.2 tall, 0.09 wide until now), and closed at its lip
      const torch = (k) => {   // "ושתי אבוקות של אור בידם" (1:3)
        const g = new Group();
        g.add(mesh(new CylinderGeometry(0.05, 0.04, 1.3, 6), MAT.wood, 0, 0.45, 0));
        // TORCHES_LIVE_N3 (fix-n3, 24.11.2026 - the user: "כל הלפידים צריכים להיות באש חיה כמו במזבח"): the altar's live fire (40-altar.js, SH.liveFlame - a camera-facing
        // flame, always up on the screen) on the stick's head, instead of an orange cone that leaned with the torch in the hand
        const fl = fnc(SH.liveFlame) ? SH.liveFlame(g, 0, 1.05, 0, 0.26, 1.15, 0.95) : (() => { const c = new Mesh(new ConeGeometry(0.16, 0.5, 8), new MeshBasicMaterial({ color: 0xffb04a })); c.position.y = 1.32; g.add(c); return c; })();
        const li = new PointLight(0xffa04a, 0, 34, 1.6);
        li.position.y = 1.5;
        g.add(li);
        g.userData.light = li;
        return prop("torch" + k, g, { p: [0, -0.1, 0.1], r: [-0.25, 0, 0] }, false);
      };
      yield;   // PERF_800
      torch(1); torch(2);
      // ---- NIGHT_WATCH_305 (the user, 19.11.2026 21:24 "5. להוסיף את איש הר הבית, כולל שומר ישן וכו'"; 23:26 "2. כתפא"י", "3. ב") - the
      // night's watch on the chel (SC.ihb, SC.gevini): the guards' lanterns - "משמע שהאבוקות עומדות במקומן בפנסין סביב, שלא יתכבו ברוח"
      // (Tiferet Yisrael, Middot 1:2) - two of them giving light where the stage is (N.lantA); the stones the guards sit on; the cloak
      // that is burnt ("לשרוף את כסותו - ר"ל רק כסותו העליון שמסתמא התחתל בו, ובא עי"ז לשינה", there), the officer's staff ("חובטו במקלו - בפקיע שבהמקל", there), Ben Bavi's pakia (Yoma 23a "מאי פקיע -
      // נגדא", Rashi "מפסקת בראשה לרצועות דקות") and the lantern's torch. Their places, forms and colours - model choices.
      const NW = (() => {
        const grp = new Group();
        grp.name = "night-watch";
        group.add(grp);
        const mCloak = std(0x6e5c46, { roughness: 1 }), mStone = std(0x8f8a80, { roughness: 0.95 }), mStrap = std(0x5a3a22, { roughness: 0.8 });
        const mFlame = new MeshBasicMaterial({ color: 0xffb04a });
        const mGlass = new MeshStandardMaterial({ color: 0xfff1c8, roughness: 0.2, transparent: true, opacity: 0.22, emissive: 0xffb04a, emissiveIntensity: 0.35, depthWrite: false });
        // the lanterns: [x, z, the floor] - 0 at the gate of the offering, 1 at the gate of the spark, 2 at the court's north-west corner,
        // 3 behind the house of the kaporet (Middot 1:1 "ואחד אחורי בית הכפורת"), 4-7 on the way, 8 at the foot of Beit HaMoked's
        // flight, 9 on its landing
        // NIGHT_SHOWN_700 (יוני, 21.12.2026 06:31: ״נעלם הקטע של השריפה של הבגדים״): הפנסים שלאורך החיל - במקום שבו החיל מוצג (WARP: הכתלים,
        // והמשטחים וגרמי המדרגות שלפני השערים, מוצגים שתי אמות וחצי החוצה). עד כאן עמדו הפנסים בתוך המשטחים ובתוך הכתלים, ולא נראו
        const LANT = [[-43.6, -75.0, 0], [-73.6, -75.0, 0], [-97.3, -74.9, 0], [-97.2, -3.6, 0], [-58.5, -75.0, 0], [-87.0, -75.0, 0], [-97.1, -42.0, 0],
          [-36.4, -75.0, 0], [6.5, -87.8, 0], [-22.5, -89.2, 13.5]].map((p) => MKP(p));   // MOKED_NORTH_503   // MOKED_SHOWN_700: המדרגות והמשטח כפי שהם מוצגים
        const LG = new Group();
        LG.visible = false;
        grp.add(LG);
        const lanterns = LANT.map(([x, z, fy]) => {
          const g = new Group();
          g.position.set(x, fy, z);
          g.add(mesh(new CylinderGeometry(0.06, 0.085, 2.5, 8), MAT.wood, 0, 1.25, 0));
          for (const [dx, dz] of [[-0.2, -0.2], [0.2, -0.2], [0.2, 0.2], [-0.2, 0.2]]) g.add(mesh(new CylinderGeometry(0.018, 0.018, 0.62, 5), MAT.bronze, dx, 2.81, dz));
          g.add(mesh(new BoxGeometry(0.5, 0.05, 0.5), MAT.bronze, 0, 2.5, 0));
          g.add(mesh(new ConeGeometry(0.34, 0.2, 4).rotateY(Math.PI / 4), MAT.bronze, 0, 3.2, 0));
          const gl = new Mesh(new BoxGeometry(0.4, 0.58, 0.4), mGlass);
          gl.position.y = 2.81;
          gl.renderOrder = 2;
          g.add(gl);
          const fl = fnc(SH.liveFlame) ? SH.liveFlame(g, 0, 2.62, 0, 0.17, 0.62, 0.9) : (() => { const c = new Mesh(new ConeGeometry(0.075, 0.26, 8), mFlame); c.position.y = 2.7; g.add(c); return c; })();   // TORCHES_LIVE_N3
          LG.add(g);
          return { g, fl };
        });
        const LPAIR = { 1: [0, 1], 2: [2, 3], 3: [8, 9] };
        const lights = [0, 1].map(() => { const l = new PointLight(0xffa64a, 0, 24, 1.6); grp.add(l); return l; });
        // NIGHT_SIT_305: the stones the guards sit on (the Tamid figures themselves sit - applyFig "sit", "doze"): at the gate of the
        // offering, at the gate of the spark, behind the house of the kaporet - each in its guard's frame (his face +z), the seat 0.63 high
        const stones = new Group();
        stones.visible = false;
        grp.add(stones);
        for (const [x, z, yaw] of [[...MKW(-41.6, -75.9), Math.PI], [...MKW(-71.6, -75.8), Math.PI], [-99.35, 0.0, -HP]]) {   // NIGHT_SHOWN_700: שתי הראשונות במקום שבו החיל מוצג (עד כאן צמודות לבנוי)   // WEST_GUARD_700 (97.7- עד כאן: בתוך הבסיס)   // INNER_FLIGHT_603: אחורי בית הכפורת - באמצע, בין שני הגרמים הפנימיים
          const st = new Group();
          st.position.set(x, 0, z);
          st.rotation.y = yaw;
          const b = new Mesh(tm_hewnG(0.78, 0.63, 0.56, 1 + stones.children.length).translate(0, -0.315, 0), mStone);   // PROP_702: אבן מסותתת, ולא קופסה
          b.position.set(0, 0.315, -0.06);
          b.castShadow = true;
          b.receiveShadow = true;
          st.add(b);
          stones.add(st);
        }
        // the cloak on the ground, and its fire
        const cloakG = new Group(), cloakCloth = [];   // CLOAK_S2: the cloth's folds (hidden while only the hem burns on him)
        {
          // a cloth fallen in a heap: a few low folds over one another (NIGHT_SIT_305: until the second draft one flat disc)
          { const c = new Mesh(tm_heapClothG(0.62, 0.3, 3), mCloak); c.castShadow = c.receiveShadow = true; cloakG.add(c); cloakCloth.push(c); }   // CLOAK_S2; PROP_702: בד אחד מקומט (עד כאן ארבעה אליפסואידים)
        }
        // its fire: tongues of flame over it, orange about and yellow in the middle, and their light on the chel
        const mFlameO = new MeshBasicMaterial({ color: 0xff7424, transparent: true, opacity: 0.88, depthWrite: false });
        const cloakFl = [];
        if (fnc(SH.liveFlame)) for (const [x, z, r, h] of [[0.02, 0.03, 0.2, 0.72], [0.27, -0.1, 0.15, 0.52], [-0.24, 0.12, 0.16, 0.56], [0.06, -0.24, 0.12, 0.4]]) { const fl = SH.liveFlame(cloakG, x, 0.06, z, r, h, 0.92); fl.visible = false; cloakFl.push(fl); }   // PROP_702: אש חיה, כמו בלפידים (עד כאן אחד עשר חרוטים)
        else for (let i = 0; i < 11; i++) {
          const inner = i >= 7, an = i * 2.4, rr = inner ? 0.1 + 0.05 * (i % 2) : 0.24 + 0.08 * (i % 3) / 2;
          const h = inner ? 0.62 + 0.12 * (i % 2) : 0.36 + 0.1 * ((i * 7) % 3) / 2;
          const fl = new Mesh(new ConeGeometry(inner ? 0.075 : 0.1, h, 7).translate(0, h / 2, 0), inner ? mFlame : mFlameO);
          fl.position.set(Math.cos(an) * rr * 1.2, 0.1, Math.sin(an) * rr);
          fl.visible = false;
          cloakG.add(fl);
          cloakFl.push(fl);
        }
        // KIYOR_LIGHT_S2 (the coordinator, of the stage "kiyor": "המבט כהה... הכיור והמוכני גדולים וברורים, מאירים"): a soft light over the
        // laver and the machine while that night stage is shown (N.kiyorLit; no lamp is drawn - a viewing light, a model choice)
        const kiyorL = new PointLight(0xffe2bc, 0, 26, 1.4);
        kiyorL.position.set(21.5, 25.5, 62.5);
        grp.add(kiyorL);
        const cloakL = new PointLight(0xff8a3a, 0, 10, 1.8);
        cloakL.position.set(0, 0.6, 0);
        cloakG.add(cloakL);
        const cloakCol = new Color(0x6e5c46), charCol = new Color(0x241a12);
        prop("cloakN", cloakG, null, false);
        // the staff (held at a third of it), the strap at its head
        const stickG = new Group();
        stickG.add(mesh(tm_staffG(2.4, 0.045, 2), MAT.wood, 0, 0.55, 0));   // PROP_702
        stickG.add(mesh(tm_strapG(0.46, 0.036, 0.01, 0.62, 1), mStrap, 0.03, 1.68, 0));
        prop("stick", stickG, { p: [0, -0.1, 0.1], r: [-0.25, 0, 0] }, false);
        // the pakia: a handle and a strap, split at its end into thin straps
        const pakG = new Group();
        pakG.add(mesh(new CylinderGeometry(0.03, 0.035, 0.45, 7), MAT.wood, 0, 0.12, 0));
        { const st = mesh(tm_strapG(0.55, 0.05, 0.012, 0.5, 2), mStrap, 0, 0.33, 0); pakG.add(st); const u = 1, X = 0.5 * 0.55 * 0.75, Y = 0.33 + 0.55 * (1 - 0.16); void u;   // PROP_702: רצועה רכה, ובקצה ארבע רצועות דקות
          for (const [i, dz] of [-0.02, -0.007, 0.007, 0.02].entries()) { const q = mesh(tm_strapG(0.32, 0.011, 0.007, 0.7 + 0.12 * i, 3 + i), mStrap, X, Y - 0.01, dz); q.rotation.z = -0.62 - 0.05 * i; q.rotation.y = (i - 1.5) * 0.12; pakG.add(q); } }
        prop("pakia", pakG, { p: [0, -0.06, 0.08], r: [-0.4, 0, 0] }, false);
        // the torch of the lantern at the gate of the spark (lantern 1 shows no flame while it is out)
        const ltG = new Group();
        ltG.add(mesh(new CylinderGeometry(0.03, 0.025, 0.7, 6), MAT.wood, 0, 0.2, 0));
        if (fnc(SH.liveFlame)) SH.liveFlame(ltG, 0, 0.55, 0, 0.14, 0.62, 0.95); else { const f = new Mesh(new ConeGeometry(0.075, 0.26, 8), mFlame); f.position.y = 0.66; ltG.add(f); }   // TORCHES_LIVE_N3
        prop("ltorch", ltG, { p: [0, -0.08, 0.08], r: [-1.55, 0, 0] }, false);   // TORCH_FWD_420 (the user 24.11.2026: "הלפיד שוב לכיוון הכהן ולא הלוי" - bent over, the flame pointed back at the officer): held forward, the flame ahead - lowered, to the hem
        // none of these is a floor or a wall: the figures' floor ray (floorAt) and the camera pass through them
        for (const o of [grp, cloakG, stickG, pakG, ltG]) o.traverse((m) => { m.userData.noPick = true; });
        return {
          grp, lanterns,
          apply(N) {
            LG.visible = N.lanterns > 0.5;
            // CHEL_FLOOR_503: הפנסים ואבני השומרים של "y 0" - על הרצפה שתחתם, נמצאת פעם אחת, כשהם מוצגים לראשונה
            if (LG.visible && !this.__floored) { this.__floored = true; const fy = (x, z) => (typeof SH.__chelY === "function" ? SH.__chelY(x, z) : null);
              lanterns.forEach((L) => { const p = L.g.position; if (p.y === 0) { const y = fy(p.x, p.z); if (y != null) p.y = y; } });
              for (const st of stones.children) { const y = fy(st.position.x, st.position.z); if (y != null) st.position.y = y; } }
            const pair = LG.visible ? LPAIR[N.lantA | 0] : null;
            lights.forEach((l, i) => { if (pair) { const p = lanterns[pair[i]].g.position; l.position.set(p.x, p.y + 2.85, p.z); l.intensity = 16; } else l.intensity = 0; });
            lanterns[1].fl.visible = !(N.ltorchOut > 0.5);
            const tt = performance.now() * 0.001;
            lanterns.forEach((L, i) => { L.fl.scale.set(1, 1 + 0.16 * Math.sin(tt * 9 + i * 1.3), 1); });
            stones.visible = LG.visible;
            const cf = N.cloakFire;
            cloakFl.forEach((m, i) => { m.visible = cf > 0.02; const w = 0.8 + 0.3 * Math.sin(tt * 11 + i * 1.7); m.scale.set(Math.max(0.01, cf * (0.9 + 0.1 * w)), Math.max(0.01, cf * w), Math.max(0.01, cf * (0.9 + 0.1 * w))); });
            cloakL.intensity = cf > 0.02 ? cf * (5 + 1.2 * Math.sin(tt * 13)) : 0;
            mCloak.color.copy(cloakCol).lerp(charCol, clamp(cf * 1.4, 0, 1) * 0.7);   // the cloth blackens as it burns
            for (const c of cloakCloth) c.visible = !(N.cloakCloth < 0.5);   // CLOAK_S2: the fire alone at the hem of the cloak he wears
            kiyorL.intensity = N.kiyorLit > 0 ? 34 * N.kiyorLit : N.gazitLit > 0 ? 46 * N.gazitLit : 0;   // KIYOR_LIGHT_S2; GAZIT_LIGHT_702: ואותו אור רך מעל העיגול שבלשכת הגזית, בפייס השני, שהוא לפני עלות השחר (עד כאן כמעט לא נראו הפנים והאצבעות)
            if (N.gazitLit > 0 && !(N.kiyorLit > 0)) kiyorL.position.set(GZX + GZSH[0], 13.5 + (SH.israelLift ? SH.israelLift() : 0) + 7.4, GZZ + GZSH[1] - 1.5);
            if (N.kiyorLit > 0) { const L = KLAY(); if (L) kiyorL.position.set((L.B[0] + L.P[0] + L.C[0]) / 3, Math.max(L.hB, L.hP) + 9.5, (L.B[1] + L.P[1] + L.C[1]) / 3 + 3); }   // KIYOR_PLACE_470
          }
        };
      })();
      yield;   // PERF_800
      // TOOLS_RASHI_A2 (the user's decision 63): "נטלו את המגרפות ואת הצנורות ועלו לראש המזבח" (Tamid 2:1) - as Rashi on the vessels of
      // the Mishkan's altar (Shemot 27:3, 3692:1904, 1906): the shovel (toolS) "מגרפות שנוטלים בהם הדשן, והן כמין כסוי הקדרה של מתכת דק ולו
      // בית יד" - a thin round metal dish, like a pot's lid, on a handle; the fork (toolF) "כמין אונקליות כפופים" - bent hooks. Until now a
      // square blade and three straight prongs. Their sizes - model choices.
      // TOOLS_COPPER_603 (יוני, 14.12.2026: ״כלי לא נכון תקן גם בהדגמות״): ״לכל כליו תעשה נחשת״ (שמות כז, ג) - גם בית היד של נחושת (עד
      // 6.0.2 של עץ); המגרפה ״כמין כסוי הקדרה של מתכת דק״ - כסוי דק ושטוח מעט, ושפתו נראית (עד עכשיו כדור חצוי עבה), ובית היד מחובר
      // לשפתו; המזלג - שלוש אנקליות כפופות וחדות. המידות - בחירת מודל
      // SCOOP_BOWL_700 (יוני, 20.12.2026, על הוצאת הדשן: ״הכף הפוכה, הוא לא באמת שופך את הדשן״): ״מגרפות שנוטלים בהם הדשן, והן כמין כסוי
      // הקדרה״ (רש״י שמות כז, ג) - כסוי הקדרה שנוטלים בו הדשן הופך את פניו: הקמור למטה והשקוע למעלה, והדשן בתוכו. עד עכשיו הקמור למעלה,
      // ככסוי שעל הקדרה - ואין בו מקום לדשן. ובכף: מעט אפר (load), שנראה כשהיא נושאת (rodHold: wk.load), וגם נשפך כשהיא נוטה על צדה
      const toolS = () => {
        const g = new Group(), R = 0.27, T = 0.012;
        const prof = [[0.001, 0.05], [R * 0.45, 0.044], [R * 0.85, 0.022], [R, 0], [R + 0.01, -0.006], [R - 0.004, -0.006 - T], [R * 0.85, 0.022 - T], [R * 0.45, 0.044 - T], [0.001, 0.05 - T]];
        const bowl = prof.map(([r, y]) => [r, -y]).reverse();   // SCOOP_BOWL_700: הפוך - הקמור למטה (וסדר הנקודות הפוך, כדי שפני השטח יפנו החוצה)
        // SCOOP_SEEN_700 (יוני, 20.12.2026, תמונה של המגרפה שליד הפסכתר: ״את זה ראית?״): מלמעלה נראו רק השפה ובית היד - פני הקערה לא צוירו
        // (צד אחד בלבד, והקליפה דקה). עכשיו הקערה נצבעת משני צדדיה
        const bm = MAT.bronze2 || (MAT.bronze2 = (() => { const m = MAT.bronze.clone(); m.side = DoubleSide; return m; })());
        // והעיקר: הקמור של הקערה ירד חמש מאיות מתחת לאפס, והמגרפה שהונחה על הרצפה שקעה בה - מרכז הקערה היה מתחת לרצפה, ונראתה טבעת ריקה.
        // עכשיו הקערה עולה (0.06), ותחתיתה נוגעת ברצפה; בית היד בגובה שפתה
        g.add(mesh(new LatheGeometry(bowl.map(([r, y]) => new Vector2(r, y)), 28), bm, 0, 0.06, 0.82));
        const ld = mesh(ashMound(0.2, 0.07, 5, 23), ASHM, 0, 0.06 - 0.035, 0.82); ld.name = "scoopAsh"; ld.visible = false; ld.castShadow = false; g.add(ld); g.userData.load = ld;
        g.add(mesh(new CylinderGeometry(0.022, 0.026, 1.06, 8).rotateX(HP), MAT.bronze, 0, 0.055, 0.03));
        g.add(mesh(new SphereGeometry(0.03, 8, 6), MAT.bronze, 0, 0.055, -0.5));
        return g;
      };
      yield;   // PERF_800
      const toolF = () => {
        const g = new Group();
        for (const x of [-0.075, 0, 0.075]) {
          const hook = new CatmullRomCurve3([new Vector3(x, 0, 0.6), new Vector3(x, 0.0, 0.8), new Vector3(x * 1.25, -0.03, 0.93), new Vector3(x * 1.3, -0.12, 0.98), new Vector3(x * 1.25, -0.2, 0.92)]);
          g.add(mesh(new TubeGeometry(hook, 16, 0.014, 6, false), MAT.bronze));
          g.add(mesh(new ConeGeometry(0.014, 0.05, 6).rotateX(-2.2), MAT.bronze, x * 1.25, -0.215, 0.905));   // the hook's sharp point
        }
        g.add(mesh(new BoxGeometry(0.22, 0.03, 0.04), MAT.bronze, 0, 0, 0.6));
        g.add(mesh(new CylinderGeometry(0.022, 0.026, 1.06, 8).rotateX(HP), MAT.bronze, 0, 0.02, 0.07));
        return g;
      };
      prop("tool1", toolS(), null, false); prop("tool2", toolF(), null, false); prop("tool3", toolS(), null, false); prop("tool4", toolF(), null, false);
      // TOOL_GRIP_700 (יוני, 19.12.2026: ״ידיים לא מחוברות לכלי, כלי הפוך כמו הכף שמוציאה את הדשן״): המגרפה והמזלג מוחזקים בבית היד - היד
      // סגורה סביבו, סמוך לקצהו, ופני הכלי למעלה (עד כאן הכלי נתלה באמצע המוט כפי שהיד מסובבת - שכוב על צדו או הפוך). ובעבודה בשתי ידיים
      // (rod): המוט עובר בשתי הידיים, והכף בקצהו - במקום שהתסריט נותן לה (applyProps, rodHold)
      for (const k of ["tool5", "tool6", "tool7"]) prop(k, toolS(), null, false);   // (הוצאת הדשן: מגרפות לכל הגורפים)
      for (const k of ["tool1", "tool2", "tool3", "tool4", "tool5", "tool6", "tool7"]) { props[k].handle = { at: [0, 0.03, -0.3], dir: [0, 0, 1] }; props[k].rod = { zR: -0.3, y: 0.03 }; }
      const logGeo = new CylinderGeometry(0.22, 0.22, 3.6, 16).rotateZ(HP);
      // LOG_COLD_800 (יוני, 30.12.2026, 21:56, על ערמה כתומה שלרגלי הכבש: ״מה זה הכתום הזה?״): העצים שעל המערכה זוהרים כשהם נדלקים (glow, woodNew / logNew), ומה שבידי הכהנים ושלרגלי הכבש היה מאותו
      // חומר - והערמה זהרה למטה, כאילו גם היא בוערת, כל הבוקר. להם חומר משלהם, בלי זוהר; והערמה מסולקת אחרי שהמערכה מסודרת (SC.gezirin)
      MAT.logCold = MAT.logNew.map((m) => { const c = m.clone(); if (c.emissive) c.emissive.setHex(0); c.emissiveIntensity = 0; return c; }); MAT.woodCold = MAT.woodNew.clone(); MAT.woodCold.emissive.setHex(0); MAT.woodCold.emissiveIntensity = 0;
      { const g35 = new CylinderGeometry(0.22, 0.22, 3.5, 16).rotateZ(HP), GR = { p: [0, 0.1, 0.2], r: [1.17, HP, 0] }; for (let i = 1; i <= 4; i++) for (const s9 of ["R", "L"]) prop("carry" + s9 + i, tm_freshLog(mesh(g35, MAT.woodCold), MAT.logCold), GR, false); }   // PYRE_LAID_800: גזר בכל יד, לאורך ההליכה
      // PYRE_LAID_800: ערמת הגזרים לרגלי הכבש, שממנה כל אח נוטל את שלו (המקום ומספר הגזרים - בחירת מודל)
      { const G8 = new Group(); for (const [y, n] of [[0.22, 4], [0.62, 1]]) for (let i = 0; i < n; i++) { const q = tm_freshLog(mesh(logGeo, MAT.woodCold, 0.05 * ((i * 7 + n) % 3 - 1), y, (i - (n - 1) / 2) * 0.47), MAT.logCold); G8.add(q); } prop("woodF", G8, null, false); }
      // האגודות של המערכה השנייה: גזרים קטנים כגזריה (1.5 אמה)
      for (let i = 1; i <= 2; i++) { const G8 = new Group(), g8 = new CylinderGeometry(0.09, 0.09, 1.5, 10).rotateZ(HP); for (const [z, y] of [[-0.19, 0.09], [0, 0.09], [0.19, 0.09], [-0.095, 0.25], [0.095, 0.25], [0, 0.41]]) G8.add(tm_freshLog(mesh(g8, MAT.woodCold, 0.03 * ((i + z * 20) % 2), y, z), MAT.logCold)); G8.userData.two = { half: 0.42, hy: 0.1, fw: 0.28 }; prop("fagot" + i, G8, null, false); }
      // ONE_KOHEN_211 (the refuter, R-04): the two gezirin of the morning in the hands of the one who won the terumah (below, SC.maarachah)
      // - two flat boards an amah by an amah, as the model's own (40-altar.js GEZIRIN_DEFAULT_195: Zevachim 62b "אורכן אמה, ורוחבן אמה")
      { const g2 = new Group(); for (const [i, dy] of [0, 0.115].entries()) { const q = mesh(tm_PK.gzG || (tm_PK.gzG = tm_gezirG(0.94, 0.1, 0.94)), tm_gezirM(), 0.012 * i, dy, -0.01 * i); q.rotation.y = i * 0.05; g2.add(q); } prop("carryT", g2, { p: [0, -0.2, 0.42], r: [0, 0, 0] }, false); }
      // the new wood on the pyres (40-altar.js): the great pyre GP x 59.7..64.2, z ACZ + 4.5 +- 4, six layers to TOP + 3, and the model's two
      // gezirin on it (TOP + 3..4, z GP.cz +- 1, the gap between them left open: "ורוח היה בין הגזרין") - the new logs lie beside them; the
      // second pyre at (46, 5), 1.5 x 1, its top TOP + 0.7 (addPyre)
      const L1 = [], L2 = [];
      yield;   // PERF_800
      const GPZ = ACZ + 4.5;
      for (const dz of [-3.4, -2.4, 2.4, 3.4]) { const m = tm_freshLog(mesh(new CylinderGeometry(0.22, 0.22, 4.3, 16).rotateZ(HP), MAT.woodNew, 61.95, TOP0 + 3.22, GPZ + dz), MAT.logNew); altarG.add(m); L1.push(m); }
      for (const z of [4.6, 5.0, 5.4]) { const m = tm_freshLog(mesh(new CylinderGeometry(0.1, 0.1, 1.4, 12).rotateZ(HP), MAT.woodNew, 46, TOP0 + 0.8, z), MAT.logNew); altarG.add(m); L2.push(m); }
      // the model's own gezirin (40-altar.js): hidden until the stage that lays them. GEZ_FIND_211: since 1.9.5 they are two boards
      // 0.94 x 0.1 x 0.94 (GEZIRIN_DEFAULT_195), and this search still looked for the old beams 4.5 x 1 x 1 - it found nothing, so the two
      // boards lay on the pyre from the demonstration's first second. Both sizes are looked for now.
      const modelGez = [];
      try { ctx2.root.traverse((o) => { const p = o.isMesh && o.geometry && o.geometry.parameters; if (!p) return;
        const near = (v, w) => Math.abs(v - w) < 0.011;
        if ((near(p.width, 0.94) && near(p.height, 0.1) && near(p.depth, 0.94)) || (near(p.width, 4.5) && p.height === 1 && p.depth === 1)) modelGez.push(o); }); } catch (_) {}
      // KEY_SLAB_211: the keys of the court on their ring, taken from under the marble tablet (30-courts.js mokedSlab; Middot 1:9)
      prop("keys", (() => {
        const g = new Group();
        g.add(mesh(new TorusGeometry(0.06, 0.0095, 10, 40), MAT.bronze));   // KEY_702 (furn-kit.js tm_keyG): שלושה מפתחות על הטבעת, כל אחד בזווית משלו (עד כאן - שלושה מוטות וקובייה)
        for (const [dx, rz, ry, L] of [[-0.035, -0.17, 0.5, 0.27], [0.002, 0.02, -0.25, 0.285], [0.037, 0.2, 0.15, 0.262]]) { const k = mesh(tm_keyG(L), MAT.bronze); k.position.set(dx, -Math.sqrt(0.0036 - dx * dx) + 0.008, 0); k.rotation.set(0, ry, rz); g.add(k); }
        return g;
      })(), { p: [0, -0.06, 0.06], r: [0, 0, 0] }, false);
      yield;   // PERF_800
      // the heap of the morning's ash east of the ramp (1:4), the golden altar's ash, the portions, the salt
      const mAsh8 = tm_ashMat({ base: "#8f8a83", spots: ["#aaa59c", "#78746e", "#c6c0b5", "#504c48"], char: 70 });
      prop("ashHeap", mesh(tm_ashMound(0.55, 0.36, 9, 71), mAsh8));   // PROP_702: ערמת אפר, ולא חרוט
      prop("ashGold", mesh(tm_ashMound(0.34, 0.12, 7, 23), mAsh8));   // ASH_KIT_702
      const portionGeo = new SphereGeometry(0.22, 10, 8).scale(1.4, 0.8, 0.9);
      // LIMBS_441 (the user 25.11.2026: "אברים - תעשה צורת אברים ממש (רגל, ראש כפי המשנה)"; until now pink lumps): the lamb's limbs as the
      // nine carry them to the ramp - Tamid 4:3: "הראש בימינו... והרגל בשמאלו" (the first: the head and the right hind leg); "השני, שתי
      // הידים" (the forelegs); "השלישי, העוקץ ורגל" (the fat tail and the other hind leg); "הרביעי, החזה והגרה" (the breast and the neck,
      // the windpipe with it); "החמישי, שתי הדפנות" (the two flanks, their ribs); "הששי, הקרביים בבזך" (the entrails in a dish); and the
      // flour, the chavitin and the wine (7-9, as before). Flayed (4:3 "הפשיטו"): the meat, the white fat, the bones' ends, the hooves; the
      // head with its small horns and its muzzle. In amot, each as a yearling lamb's; their forms and sizes - model choices
      const LIMB = (() => {
        // the meat's own surface: the grain of the muscle, the white of the fat through it (a canvas, as the model's other textures)
        const meatTex = (base, fib, fat) => { const cv = document.createElement("canvas"); cv.width = cv.height = 128; const c = cv.getContext("2d");
          c.fillStyle = base; c.fillRect(0, 0, 128, 128); let q = 77; const rn = () => { q = (q * 1664525 + 1013904223) >>> 0; return q / 4294967296; };
          for (let k = 0; k < 90; k++) { c.strokeStyle = fib; c.globalAlpha = 0.25 + rn() * 0.3; c.lineWidth = 0.6 + rn() * 1.4; const y0 = rn() * 128; c.beginPath(); c.moveTo(-4, y0); for (let x = 0; x <= 132; x += 12) c.lineTo(x, y0 + Math.sin(x * 0.05 + k) * 3 + (rn() - 0.5) * 2); c.stroke(); }
          for (let k = 0; k < 26; k++) { c.fillStyle = fat; c.globalAlpha = 0.35 + rn() * 0.45; c.beginPath(); c.ellipse(rn() * 128, rn() * 128, 1 + rn() * 5, 0.6 + rn() * 1.6, rn() * 3, 0, Math.PI * 2); c.fill(); }
          c.globalAlpha = 1; const t = new CanvasTexture(cv); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; t.repeat.set(2, 2); return t; };
        const tM1 = meatTex("#9c3a32", "#c2584c", "#f2e2cc"), tM2 = meatTex("#b2483e", "#d0705e", "#f4e6d2"), tF = meatTex("#efe2c8", "#e2cfae", "#fff8ea");   // MEAT_ALL_503: והבליטה שלהם מאותם הסיבים
        const mMeat = std(0xffffff, { roughness: 0.42, map: tM1, bumpMap: tM1, bumpScale: 0.6 }), mMeat2 = std(0xffffff, { roughness: 0.4, map: tM2, bumpMap: tM2, bumpScale: 0.6 });
        const mFat = std(0xffffff, { roughness: 0.45, map: tF, bumpMap: tF, bumpScale: 0.5 }), mBone = std(0xece4d2, { roughness: 0.42 }), mHoof = std(0x2e2620, { roughness: 0.6 }), mHorn = std(0xb39a74, { roughness: 0.7 }), mEyeL = std(0x1c1210, { roughness: 0.25 });
        const cap = (r, l, m, x, y, z, rx = 0, ry = 0, rz = 0) => { const o = mesh(new CapsuleGeometry(r, l, 4, 10), m, x, y, z); o.rotation.set(rx, ry, rz); return o; };
        const lathe = (prof, m, segs = 18) => { const geo = new LatheGeometry(prof.map(([r, y]) => V2(Math.max(0.002, r), y)), segs); geo.computeVertexNormals(); return mesh(geo, m); };
        // CARCASS_702: האברים שביד הם אותם חלקים עצמם שהיו על הטלה התלוי (shared/frag/carcass.js), ומה שתלוי בהם לפי תמיד ד, ג (88:25). בלי הכרעיים - הם נחתכו לפני כן, ובבזך
        const CK = tm_carcass(), cm = (geo, k) => { const o = mesh(geo, CK.mat); if (k) o.scale.setScalar(k); return o; };
        const leg = (g, x, y, z, rz, len = 1, fore = false) => { const Lg = new Group(); Lg.position.set(x, y, z); Lg.rotation.z = rz; Lg.add(cm(fore ? CK.limb.legF : CK.limb.legH, fore ? len / 0.85 : len)); g.add(Lg); return Lg; };
        const head = (g, x, y, z) => { const o = cm(CK.limb.head, 1.1); o.position.set(x, y, z); g.add(o); return o; };
        // HANDS_LIMBS_503: שני חלקי זוג אברים, כל אחד בקבוצה משלו (ראו 1..5 למטה). איך כל אחד תלוי בידו (בגוף הנושא;
        // בחירות מודל לפי המשנה): הראש בקרניו, חתך הצוואר למעלה והחוטם למטה ולאחור אל זרועו; רגל
        // בשוקה שמעל הפרסה, הירך למטה, צד העור החוצה (ממנו והלאה); האליה בעיקרה, משתלשלת; החזה
        // והצוואר בקצותיהם, תלויים; דופן בשפתה, תלויה, צד העור החוצה
        const TURN = { head: [[1, 0, 0], [0, -0.32, 0.95]], tail: [[1, 0, 0], [0, 0, 1]],
          legR: [[0, 1, 0], [-1, 0, 0]], legL: [[0, 1, 0], [1, 0, 0]], breast: [[0, 1, 0], [0, 0, 1]], neck: [[0, -1, 0], [0, 0, -1]],   // CARCASS_702: הגרה אחוזה בצלעותיה, והצוואר והקנה תלויים
          flankR: [[0, 1, 0], [-1, 0, 0]], flankL: [[0, -1, 0], [1, 0, 0]] };
        const pair = (bR, plR, hpR, tR, bL, plL, hpL, tL) => {
          const g = new Group(), parts = {};
          for (const [side, b, pl, hp, tn] of [["R", bR, plR, hpR, tR], ["L", bL, plL, hpL, tL]]) {
            const q = new Group(); b(q, 0, 0, 0); q.position.set(pl[0], pl[1], pl[2]); q.rotation.set(0, pl[4] || 0, pl[3] || 0); g.add(q);
            const [bx, by] = TURN[tn], X = new Vector3(...bx).normalize(), Y = new Vector3(...by).normalize(), Z = new Vector3().crossVectors(X, Y).normalize();
            Y.crossVectors(Z, X);
            parts[side] = { o: q, hp: new Vector3(...hp), q: new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(X, Y, Z)), p0: q.position.clone(), q0: q.quaternion.clone() };
          }
          g.userData.parts = parts; return g;
        };
        // TNF_ORDER_702 (רמב״ם, מעשה הקרבנות ט, ח; 341:155: ״נותן את החלבים על ידי הבעלים, וחזה ושוק למעלה, ושתי הכליות ויותרת הכבד למעלה מהם״): עד כאן היו החלבים למעלה,
        // והכליות והיותרת לא היו. אותם אימורים (חלבים, כליות ויותרת) - גם בידי הכהן שמעלה אותם. צורתם - בחירת מודל
        const mKid = std(0x6a2320, { roughness: 0.38 }), blobs = (g, L7) => { for (const [x, y, z, r7, ry] of L7) { const o = mesh(new SphereGeometry(r7, 14, 9).scale(1.55, 0.34, 1.05), mFat, x, y, z); o.rotation.set(0.06 * Math.sin(x * 40), ry, 0.08 * Math.cos(z * 50)); g.add(o); } };
        const helev = (g) => blobs(g, [[-0.2, 0.03, 0.05, 0.13, 0.4], [0.19, 0.03, 0.07, 0.13, -0.5], [0.0, 0.045, -0.1, 0.14, 0.1], [-0.07, 0.06, 0.12, 0.11, 1.0], [0.1, 0.06, -0.02, 0.11, 2.0], [-0.16, 0.05, -0.11, 0.09, 1.6]]);
        const kidneys = (g, y) => { for (const [x, z, ry] of [[-0.075, 0.03, 0.5], [0.06, -0.05, -0.4]]) { const o = mesh(new SphereGeometry(0.05, 14, 10).scale(1.45, 0.78, 0.95), mKid, x, y, z); o.rotation.y = ry; g.add(o); }
          const lb = mesh(new SphereGeometry(0.075, 14, 9).scale(1.35, 0.3, 0.9), mKid, 0.01, y - 0.01, 0.1); lb.rotation.set(0.1, 0.8, 0.12); g.add(lb); };
        const breast = (g, x, y, z) => { const o = cm(CK.limb.breast, 0.82); o.position.set(x, y, z); g.add(o); };
        return {
          eim: () => { const g = new Group(); helev(g); kidneys(g, 0.115); return g; },
          tnf: () => { const g = new Group(); helev(g); breast(g, -0.13, 0.085, 0.02); leg(g, -0.06, 0.15, 0.13, 0.0, 0.62); kidneys(g, 0.235); return g; },
          chsk: () => { const g = new Group(); breast(g, -0.13, 0.02, 0.0); leg(g, -0.06, 0.09, 0.12, 0.0, 0.62); return g; },
          krb: () => { const g = new Group(); g.add(cm(CK.limb.gutH)); return g; },   // הקרביים ביד המנתח
          kra: () => { const g = new Group(); for (let k = 0; k < 4; k++) { const q = cm(k < 2 ? CK.limb.shF : CK.limb.shH); q.position.set(((k % 2) - 0.5) * 0.07, -0.13, (k >> 1) * 0.07 - 0.035); q.rotation.set((k >> 1) * 0.16 - 0.08, k * 1.3, -HP + ((k % 2) - 0.5) * -0.2, "YXZ"); g.add(q); } return g; },   // ארבע הכרעיים
          // HANDS_LIMBS_503 (יוני, 14.12.2026: ״לא מחובר לידים שלו - בדוק בכולם״): עד עכשיו כל אבר היה חתיכה אחת ביד ימין בלבד,
          // יד שמאל ריקה והבשר תלוי לפניהן. עכשיו כל חלק בידו, כבתמיד ד, ג (88:25): ״הראש בימינו, וחוטמו
          // כלפי זרועו, וקרניו בין אצבעותיו, ובית שחיטתו מלמעלן... והרגל של ימין בשמאלו, ובית עורו לחוץ. השני, בשתי ידים, של ימין בימינו, של
          // שמאל בשמאלו... השלישי, בעקץ וברגל. העקץ בימינו, והאליה מדלדלת בין אצבעותיו... הרגל של שמאל בשמאלו... הרביעי, בחזה ובגרה. החזה
          // בימינו, והגרה בשמאלו... החמישי, בשתי דפנות. של ימין בימינו, ושל שמאל בשמאלו, ובית עורן לחוץ״. A part: its place in the group (on
          // הכבש, כמו קודם), הנקודה שבה היד אוחזת בו (hp), וסיבובו בגוף הנושא (x: שמאלו, y: למעלה, z: לפניו) -
          // לאן הולכים צירי x ו־y שלו (bx, by)
          1: () => pair(head, [-0.2, 0.16, 0.06, 0], [0, 0.1, 0.0], "head",
                        (q) => leg(q, 0, 0, 0, 0), [-0.05, 0.12, -0.16, 0.08], [0.45, 0, -0.022], "legL"),
          2: () => pair((q) => leg(q, 0, 0, 0, 0, 0.85, true), [-0.32, 0.1, -0.09, 0.1], [0.4, 0, 0.014], "legR",
                        (q) => leg(q, 0, 0, 0, 0, 0.85, true), [-0.28, 0.12, 0.1, 0.06], [0.4, 0, 0.014], "legL"),
          3: () => pair((q) => q.add(cm(CK.limb.tail)), [-0.18, 0.08, -0.2, 0, 0.4], [0, 0, -0.02], "tail",   // the fat tail of the sheep, broad and flat (CARCASS_702: ״ואצבע הכבד ושתי כליות עמו״)
                        (q) => leg(q, 0, 0, 0, 0), [-0.05, 0.12, 0.12, 0.06], [0.45, 0, -0.022], "legL"),
          4: () => pair((q) => q.add(cm(CK.limb.breast)), [-0.13, 0.06, 0, 0], [0.19, 0.02, 0], "breast",
                        (q) => q.add(cm(CK.limb.neck)), [0.24, 0.12, 0.02, 0], [-0.1, 0.16, 0], "neck"),   // CARCASS_702: ״והגרה בשמאלו, וצלעותיה בין אצבעותיו״; ״והקנה והלב והראה תלוים בה״
          5: () => pair((q) => q.add(cm(CK.limb.flR)), [0, 0.06, -0.2, 0], [0.29, -0.01, 0.04], "flankR",   // ״והכבד תלויה בה״
                        (q) => q.add(cm(CK.limb.flL)), [0, 0.14, 0.18, 0], [-0.29, -0.01, 0.04], "flankL"),   // ״והשדרה עמה, והטחול תלוי בה״
          6: () => { const g0 = new Group(), g = new Group(), kr = new Group(); g0.add(g); g0.add(kr); g0.userData.in6 = g; g0.userData.kr6 = kr; g0.add(mesh(tm_vkDish(0.3, 0.22, 0.12), MAT.silver));   // the bazakh, a broad shallow dish
            // SHANKS_702: ״הששי, בקרבים הנתונים בבזך וכרעים על גביהם מלמעלה״ (תמיד ד, ג) - ארבע הכרעיים מונחות על הקרביים (עד כאן לא היו)
            for (let k = 0; k < 4; k++) { const q = cm(k < 2 ? CK.limb.shF : CK.limb.shH, 1.15); q.position.set(0, (k % 2) * 0.03, (k - 1.5) * 0.085); q.rotation.y = k % 2 ? 0.14 : Math.PI - 0.1; kr.add(q); }
            g.add(cm(CK.limb.gut));   // בני המעיים - צינור אחד מפותל, והכבד והכרס ביניהם
            return g0; }
        };
      })();
      yield;   // PERF_800
      for (let i = 1; i <= 9; i++) {
        let o;
        if (i === 7) o = (() => { const g = new Group(); g.add(mesh(tm_vkLathe([[0.17, 0], [0.22, 0.004], [0.226, 0.026], [0.214, 0.04], [0.236, 0.075], [0.272, 0.15], [0.294, 0.23], [0.302, 0.252], [0.302, 0.264], [0.292, 0.268], [0.28, 0.25], [0.26, 0.16]], 40, { bot: true, top: true }), MAT.silver));
          const fl7 = new SphereGeometry(0.276, 36, 10, 0, Math.PI * 2, 0, HP).scale(1, 0.26, 1), P7 = fl7.attributes.position; for (let k = 0; k < P7.count; k++) P7.setY(k, P7.getY(k) * (1 + 0.1 * Math.sin(P7.getX(k) * 21 + 1) * Math.cos(P7.getZ(k) * 17))); fl7.computeVertexNormals(); g.add(mesh(fl7, MAT.flour, 0, 0.236, 0)); return g; })();   // VESSEL_KIT_702: ״מלא וגדוש״ - הסולת עולה מעל השפה
        else if (i === 8) o = tm_chavitinBowl(MAT.silver, SH);   // CHAVITIN_TRAY_702 (shared/frag/bread-kit.js)
        else if (i === 9) o = (() => { const g = new Group(); g.add(mesh(tm_vkLathe([[0.09, 0], [0.13, 0.003], [0.135, 0.018], [0.12, 0.032], [0.145, 0.06], [0.178, 0.12], [0.19, 0.185], [0.182, 0.25], [0.155, 0.32], [0.118, 0.38], [0.098, 0.42], [0.098, 0.45], [0.108, 0.48], [0.124, 0.498], [0.124, 0.508], [0.114, 0.51], [0.094, 0.48], [0.084, 0.44], [0.1, 0.38], [0.15, 0.3], [0.17, 0.18], [0.1, 0.04]], 40, { bot: true, top: true }), MAT.gold)); return g; })();
        else o = LIMB[i]();
        prop("p" + i, o, i === 9 ? { p: [0, 0.02, 0], r: [0, 0, 0] } : { p: [0, -0.16, 0.24], r: [0, 0, 0] });   // JUG_IN_HAND_451 (the user 26.11.2026, a picture of the wine: the jug hung in the air before his hand): the jug by its neck in the hand; the limbs and the trays before the hands, as they were
        if (i === 6) props.p6.handle = { at: [0, 0.12, -0.3], dir: [1, 0, 0] };   // HANDS_LIMBS_503: בזך הקרביים ביד אחת (של המעלה אותם) - בשפתו
      }
      // KORBAN_501: an individual's olah - all its limbs in one large dish, carried by one priest (the Rambam, Maaseh HaKorbanot 6:19,
      // 341:107: "אבל עולות היחיד אם רצו להוליך נתחיה בפחות מאלו או ביותר מוליכין"); the shelamim's waving - the fats with the breast and
      // the thigh (9:6, 341:153), and the fats alone, to the fire. The dish and the forms - model choices
      {
        const dish = (r) => { const g = new Group(); g.add(mesh(tm_vkDish(r, r * 0.82, 0.12), MAT.silver)); return g; };
        // TWO_HANDS_502: הבזך בשתי הידיים, בשפתו משני צדיו - קטן מעט (רדיוס 0.5 במקום 0.6), שיהיה בהישג שתי הזרועות; האיברים בתוכו בהתאם
        const bz = dish(0.5);
        for (const [i, x, z, ry, sc] of [[1, -0.19, -0.14, 0.4, 0.7], [2, 0.15, -0.17, -0.3, 0.7], [3, -0.1, 0.17, 1.2, 0.7], [4, 0.19, 0.14, 2.2, 0.64], [5, 0, 0, 0.2, 0.6]]) { const o = LIMB[i](); o.scale.setScalar(sc); o.position.set(x, 0.07, z); o.rotation.y = ry; o.userData.noBB = true; bz.add(o); }
        // SALT_CLEAR_502: המלח שעל האיברים אחרי המליחה - גרגרים לבנים על פני האיברים (נמצאים בקרן אנכית מלמעלה), נגלים לפי N.bzSalt
        { bz.updateMatrixWorld(true); const rc = new Raycaster(), dn = new Vector3(0, -1, 0), lm = []; bz.children.forEach((c, i) => { if (i > 1) lm.push(c); });
          const coat = new Group(), gM = MAT.salt; let q = 977; const rn = () => { q = (q * 1664525 + 1013904223) >>> 0; return q / 4294967296; };
          for (let k = 0; k < 90 && coat.children.length < 60; k++) { const a = rn() * 6.283, r = Math.sqrt(rn()) * 0.4, x = Math.cos(a) * r, z = Math.sin(a) * r;
            rc.set(new Vector3(x, 2, z), dn); const h = rc.intersectObjects(lm, true)[0]; if (!h) continue;
            const g = mesh(new SphereGeometry(0.014 + rn() * 0.01, 5, 4), gM, h.point.x, h.point.y + 0.008, h.point.z); g.userData.noPick = true; coat.add(g); }
          coat.userData.noBB = true; bz.add(coat); bz.userData.coat = coat; }
        prop("bzk", bz, { p: [0, -0.16, 0.44], r: [0, 0, 0] });
        yield;   // PERF_800
        prop("bzkE", dish(0.5), { p: [0, -0.16, 0.44], r: [0, 0, 0] });
        // SALT_CLEAR_502: המלח היורד מן היד אל הבזך - גרגרים בטור, נופלים (applyProps, לפי זמן השלב)
        prop("saltRain", (() => { const g = new Group(); let q = 31; const rn = () => { q = (q * 1664525 + 1013904223) >>> 0; return q / 4294967296; };
          for (let k = 0; k < 34; k++) { const c = mesh(new SphereGeometry(0.011 + rn() * 0.008, 5, 4), MAT.salt, 0, 0, 0); c.userData.x0 = (rn() - 0.5) * 0.12; c.userData.z0 = (rn() - 0.5) * 0.12; c.userData.noPick = true; g.add(c); }
          return g; })(), { p: [0, 0, 0], r: [0, 0, 0] });
        prop("tnf", LIMB.tnf(), { p: [0, -0.08, 0.32], r: [0, 0, 0] });   // TNF_ORDER_702
        prop("chsk", LIMB.chsk(), { p: [0, -0.08, 0.32], r: [0, 0, 0] });
        prop("krb", LIMB.krb(), { p: [0, -0.02, 0], r: [0, 0, 0] }); prop("kra", LIMB.kra(), { p: [0, -0.02, 0], r: [0, 0, 0] });
        const em = LIMB.eim();
        // EIMURIM_SALT_702: והמלח שעליהם אחרי המליחה (כמו SALT_CLEAR_502)
        { em.updateMatrixWorld(true); const rc = new Raycaster(), dn = new Vector3(0, -1, 0), lm = em.children.slice(), coat = new Group(); let q = 311; const rn = () => { q = (q * 1664525 + 1013904223) >>> 0; return q / 4294967296; };
          for (let k = 0; k < 120 && coat.children.length < 36; k++) { const a = rn() * 6.283, d = Math.sqrt(rn()) * 0.26, x = Math.cos(a) * d, z = Math.sin(a) * d; rc.set(new Vector3(x, 2, z), dn); const h = rc.intersectObjects(lm, true)[0]; if (!h) continue;
            const g = mesh(new SphereGeometry(0.011 + rn() * 0.008, 5, 4), MAT.salt, h.point.x, h.point.y + 0.006, h.point.z); g.userData.noPick = true; coat.add(g); }
          coat.userData.noBB = true; em.add(coat); em.userData.coat = coat; }
        yield;   // PERF_800
        prop("eim", em, { p: [0, -0.16, 0.24], r: [0, 0, 0] });
        // HIDE_701 (הכרעת יוני, 23.12.2026: ״81. א״): העור שהופשט, מקופל: הצמר כלפי חוץ, ובין הקפלים נראה צדו הפנימי. צורתו וקיפולו - בחירת מודל
        prop("hide", (() => {
          const g = new Group(), LK7 = ctx2.H.lambKit(), wool = std(0xeee5d2, { roughness: 0.97 }), skin = std(0xd3a094, { roughness: 0.75 });
          if (LK7 && LK7.mat && LK7.mat.bumpMap) { wool.bumpMap = LK7.mat.bumpMap; wool.bumpScale = 1.6; }
          const fold = (m, w, h, d, y, sag, seed) => {   // שכבה: כר שטוח, מעוגל בשוליו, גלי מעט ונופל בקצותיו
            const geo = new SphereGeometry(1, 30, 14), P = geo.attributes.position;
            for (let i = 0; i < P.count; i++) {
              const x = P.getX(i), yy = P.getY(i), z = P.getZ(i), sx = Math.sign(x) * Math.pow(Math.abs(x), 0.62), sz = Math.sign(z) * Math.pow(Math.abs(z), 0.62), n = 1 + 0.05 * Math.sin(x * 9 + seed) + 0.05 * Math.sin(z * 11 + seed * 2);
              P.setXYZ(i, sx * w * n, yy * h - sag * Math.pow(Math.abs(sx), 3) + 0.012 * Math.sin(x * 14 + z * 6 + seed), sz * d * n);
            }
            geo.computeVertexNormals(); const o = mesh(geo, m, 0, y, 0); o.castShadow = true; g.add(o);
          };
          fold(wool, 0.4, 0.075, 0.27, 0.03, 0.12, 1.3); fold(skin, 0.385, 0.03, 0.262, 0.085, 0.11, 2.1); fold(wool, 0.37, 0.07, 0.25, 0.14, 0.09, 4.4); fold(skin, 0.352, 0.028, 0.243, 0.195, 0.08, 5.2); fold(wool, 0.335, 0.065, 0.228, 0.245, 0.07, 7.9);
          return g; })(), { p: [0, -0.1, 0.3], r: [0, 0, 0] });
      }
      yield;   // PERF_800
      // SALT_RAMP_441 (the user 25.11.2026: "זה לא מליחה... האבר באוויר והמלח כדור, המלח צריך להיות על הכבש ומערים בתוכו את האברים"):
      // the salt lies spread ON THE RAMP, on its lower half, on its west side - Tamid 4:3 "ונתנום מחצי הכבש ולמטה במערבו, ומלחום"; Middot
      // 5:3 (the salt chamber) "שם היו נותנין מלח לקרבן" - a layer along the nine places (onRamp: 1.25 apart, the ramp falling 0.282 to the
      // amah southward), with low heaps in it; the limbs are set down into it (SC.evarim) and the salt is strewn over them (SC.melach). Its
      // breadth, its depth and the heaps - model choices
      prop("salt", (() => { const g = new Group(), SL = 0.282, th = Math.atan(SL), mS = std(0xf2f0ea, { roughness: 0.72 }), mS2 = std(0xe6e3da, { roughness: 0.8 });
        let q = 4417; const rn = () => { q = (q * 1664525 + 1013904223) >>> 0; return q / 4294967296; };
        // heaped as it was poured, not laid out: lumpy heaps of many sizes along the strip, a ragged thin spread under them, loose grains
        const lump = (r, h, x, z, m) => { const geo = new SphereGeometry(r, 12, 7, 0, Math.PI * 2, 0, HP); const P = geo.attributes.position;
          for (let k = 0; k < P.count; k++) { const a = Math.atan2(P.getZ(k), P.getX(k)), f = 1 + 0.22 * Math.sin(a * 3 + r * 17) + 0.12 * Math.sin(a * 5 + h * 23); P.setX(k, P.getX(k) * f); P.setZ(k, P.getZ(k) * f * (0.75 + rn() * 0.05)); P.setY(k, P.getY(k) * (h / r) * (0.85 + 0.3 * rn())); }
          geo.computeVertexNormals(); const o = mesh(geo, m, x, -SL * z + 0.01, z); o.rotation.set(th, rn() * 6.28, 0); g.add(o); };
        for (let i = 0; i < 9; i++) {   // round each place where a limb goes, and between them
          const zc = (i - 4) * 1.25;
          lump(0.32 + rn() * 0.16, 0.02 + rn() * 0.015, (rn() - 0.5) * 0.3, zc + (rn() - 0.5) * 0.3, mS2);   // the thin spread under the limb
          const n = 3 + Math.floor(rn() * 3);
          for (let k = 0; k < n; k++) { const a = rn() * 6.28, r = 0.42 + rn() * 0.3;   // the heaps round it, not on it (the limb lies in among them)
            lump(0.09 + rn() * 0.16, 0.07 + rn() * 0.12, Math.cos(a) * r * 0.8, zc + Math.sin(a) * r, mS); }
        }
        for (let k = 0; k < 40; k++) { const z = (rn() - 0.5) * 11.5, x = (rn() - 0.4) * 1.4; g.add(mesh(new SphereGeometry(0.025 + rn() * 0.02, 5, 3), mS, x, -SL * z + 0.02, z)); }
        return g; })());
      yield;   // PERF_800
      // LIBATION_441 (the user 25.11.2026: "אין ניסוך אמיתי"): the wine seen poured - a dark red stream from the jug into the eastern bowl,
      // and (Rashi's reading: "חוטם אחד בספל... ויורדין דרך החוטמין על גב המזבח") a thin stream from its spout down into the hole in the top
      { const mW = std(0x5e0b16, { roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.9 });
        prop("wineFall", mesh(new CylinderGeometry(0.022, 0.03, 1.15, 8, 1, true).translate(0, 0.575, 0), mW), null, false);
        prop("wineSpout", mesh(new CylinderGeometry(0.010, 0.014, 0.1, 6, 1, true).translate(0, 0.01, 0), mW), null, false); }   // SPOUT_SHORT_441 (the user 26.11.2026, "ב"): shorter, and down into the hole (0.04 under the top, 0.06 over it)
      // SALT_STAGE_S2: each of the nine's pinch of salt, in his right hand while he salts (SC.melach)
      for (let i = 1; i <= 9; i++) prop("saltH" + i, (() => { const g = new Group(); g.add(mesh(tm_pinchG(0.085, 26, i), MAT.salt, 0, -0.02, 0)); return g; })());   // PROP_702: קורט של גרגרים
      // MAARACHOT2_211 (stage ב; the user: the arrangements in detail): the limbs and the fats not consumed from the evening - charred, on the
      // old fire until "סונקין אותם לצדדי המזבח" (Tamid 2:1) and "מחזירין אותן למערכה" (2:5); and the kindling lit in the gaps between the
      // new logs - "ורוח היה בין הגזרין, שהיו מציתין את האליתא משם" (2:4). Their number, form and places - model choices
      const charMat = new MeshStandardMaterial({ color: 0x3a2116, roughness: 1, emissive: 0x2a0a02, emissiveIntensity: 0.6 });
      // OLD_LIMBS_800: שוכבים על צדם. צורת הירך כבר מונחת לאורך x, ועד כאן סובבו אותה שוב, והאיברים עמדו זקופים על המזבח כטיפות כהות
      // PROP_702: אברים שרופים בצורתם (הירך, היד והצוואר - shared/frag/carcass.js), ולא שני כדורים; והאליתא - זרדים ואש חיה
      { const CK = tm_carcass(); [["legH", 0.8, 0.09, [0.15, 0.6, 0.06]], ["legF", 0.8, 0.08, [-0.1, -0.5, -0.05]], ["legH", 0.72, 0.09, [0.1, 2.2, 0.04]]].forEach(([k, sc, y, r], i) => { const o = new Group(), m = mesh(CK.limb[k], charMat, 0, 0, 0); m.scale.setScalar(sc); m.rotation.set(r[0], r[1], r[2]); o.add(m); o.updateMatrixWorld(true); const b = new Box3().setFromObject(m), c = b.getCenter(new Vector3()); m.position.set(-c.x, -b.min.y + 0.01, -c.z); prop("old" + (i + 1), o, null, false); void y; }); }
      yield;   // PERF_800
      for (let i = 1; i <= 3; i++) prop("kindle" + i, (() => {
        const o = new Group(); for (let k = 0; k < 5; k++) { const t = mesh(tm_staffG(0.55 + 0.1 * (k % 3), 0.022, k + i), MAT.wood, 0.03 * (k - 2), 0.05 + 0.02 * (k % 2), 0); t.rotation.set(HP, 0, (k - 2) * 0.35 + i); o.add(t); }
        if (fnc(SH.liveFlame)) SH.liveFlame(o, 0, 0.03, 0, 0.15, 0.62, 0.95); else o.add(mesh(new ConeGeometry(0.16, 0.55, 8).translate(0, 0.27, 0), new MeshBasicMaterial({ color: 0xffb347 }))); return o; })(), null, false);
      // the blood's marks: the two corners above the yesod and below the red line (40-altar.js: the body x 40.5..70.5, z -18.5..11.5,
      // the line at F + 4.925) - "מתנה אחת שהן שתים", one on each face of the corner; the remainder on the southern yesod (its top F + 1)
      const blood = {};
      // BLOOD_THROW_A2 (the user via the coordinator: "בזריקת הדם — שפיכה של דם ממש, כולל טיפות"): the marks are stains - a splash with
      // drops round it and runs down from it (the corners' faces), a pool on the yesod and its runs down the yesod's face - not plain
      // rectangles; the throw itself, the drops and the pouring of the remainder: bloodFx (below). Their forms - model choices.
      const stainTex = (seed, kind) => {
        const W2 = 128, H2 = kind === "pool" ? 128 : 192, cv = document.createElement("canvas");
        cv.width = W2; cv.height = H2;
        const c = cv.getContext("2d");
        let sd = seed * 977 + 31;
        const rnd = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
        const blob = (cx, cy, R, n, wob) => {
          c.beginPath();
          for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, r = R * (1 + wob * (rnd() - 0.5) + 0.12 * Math.sin(a * 3 + seed)); const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r; if (i) c.lineTo(x, y); else c.moveTo(x, y); }
          c.closePath(); c.fill();
        };
        const cy = kind === "pool" ? 64 : kind === "drip" ? 8 : 62;
        const g = c.createRadialGradient(64, cy, 4, 64, cy, kind === "pool" ? 58 : 46);
        g.addColorStop(0, "rgba(72,4,6,0.98)"); g.addColorStop(0.7, "rgba(102,10,12,0.95)"); g.addColorStop(1, "rgba(122,18,18,0.9)");
        c.fillStyle = g;
        if (kind !== "drip") blob(64, cy, kind === "pool" ? 46 : 34, 28, 0.55);
        for (let i = 0; i < (kind === "pool" ? 10 : 16); i++) {   // the drops thrown round it
          const a = rnd() * Math.PI * 2, d = (kind === "pool" ? 50 : 40) + rnd() * 22, r = 1.5 + rnd() * 4.5;
          blob(64 + Math.cos(a) * d, cy + Math.sin(a) * d * (kind === "pool" ? 1 : 0.8), r, 10, 0.4);
        }
        if (kind !== "pool") {   // the runs down from it
          const n = kind === "drip" ? 7 : 6;
          for (let i = 0; i < n; i++) {
            const x = 64 + (rnd() - 0.5) * (kind === "drip" ? 100 : 54), y0 = cy + (kind === "drip" ? 0 : 18 + rnd() * 10), L = (kind === "drip" ? 60 : 40) + rnd() * (kind === "drip" ? 110 : 90), w = 3 + rnd() * 5;
            c.beginPath(); c.moveTo(x - w / 2, y0); c.lineTo(x - w * 0.3, y0 + L); c.arc(x, y0 + L, w * 0.42, Math.PI, 0, true); c.lineTo(x + w / 2, y0); c.closePath(); c.fill();
          }
        }
        const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.anisotropy = 4;
        return t;
      };
      yield;   // PERF_800
      const bmark = (key, w, h, x, y, z, ry, kind = "wall", seed = 1) => {
        const m = new Mesh(new PlaneGeometry(w, h), new MeshStandardMaterial({ map: stainTex(seed, kind), color: 0xffffff, emissive: 0x2a0204, transparent: true, opacity: 0, depthWrite: false, roughness: 0.22, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2 }));
        m.position.set(x, y, z); m.rotation.y = ry; m.renderOrder = 3; m.visible = false; m.userData.kind = kind; altarG.add(m); (blood[key] = blood[key] || []).push(m);
      };
      bmark("ne", 1.5, 2.25, 69.75, F + 2.75, -18.53, Math.PI, "wall", 1); bmark("ne", 1.5, 2.25, 70.53, F + 2.75, -17.75, HP, "wall", 2);
      bmark("sw", 1.5, 2.25, 41.25, F + 2.75, 11.53, 0, "wall", 3); bmark("sw", 1.5, 2.25, 40.47, F + 2.75, 10.75, -HP, "wall", 4);
      { const m = new Mesh(new PlaneGeometry(0.9, 0.9).rotateX(-HP), new MeshStandardMaterial({ map: stainTex(5, "pool"), emissive: 0x2a0204, transparent: true, opacity: 0, depthWrite: false, roughness: 0.15, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.set(41.0, F + 1.016, 12.0); m.renderOrder = 3; m.visible = false; m.userData.kind = "pool"; altarG.add(m); blood.ys = [m]; }
      bmark("ys", 1.4, 0.9, 41.2, F + 0.55, 12.515, 0, "drip", 6);   // the runs down the yesod's south face (its face z 12.5)
      blood.corner = { ne: [70.5, F + 3.1, -18.5], sw: [40.5, F + 3.1, 11.5], ys: [41.0, F + 1.03, 12.0] };   // (YESOD_POUR_502: מרכז אמת היסוד שבדרום - עד כאן 41.2, והשלולית גלשה מעבר לשפתה)   // where the throw strikes (altarG's frame)
      { // the jet and its drops (instanced), the poured stream (pieces of a tube)
        const bm = new MeshPhysicalMaterial({ color: 0x6a080b, emissive: 0x3a0305, emissiveIntensity: 1, roughness: 0.2, metalness: 0, clearcoat: 0.3, clearcoatRoughness: 0.15, envMapIntensity: 0.5, specularIntensity: 0.5 });   // (BLOOD_KIT_501: wet)   // BLOOD_RED_702   // (its own glow a little: red, not black, in the dawn's shade)
        const drops = new InstancedMesh(new SphereGeometry(1, 8, 6), bm, 72);
        drops.frustumCulled = false; drops.count = 0; drops.userData.noPick = true; group.add(drops);
        const pour = [];
        for (let i = 0; i < 8; i++) { const q = new CylinderGeometry(1, 1, 1, 7, 1, true); q.translate(0, 0.5, 0); const m = new Mesh(q, bm); m.visible = false; m.userData.noPick = true; group.add(m); pour.push(m); }
        blood.fx = { drops, pour };
      }
      yield;   // PERF_800
      // the trumpets, the cymbals, the flags, the lyres
      const trumpet = () => {   // TRUMPET_REAL_441 (the user: "החצוצרות לא חצוצרות"): the long straight tube, the mouthpiece, two knobs, the flared bell - along +z
        const P = [], L = 1.6, at = (r, y) => P.push(V2(r, y * L));
        at(0.004, 0); at(0.03, 0.0); at(0.032, 0.012); at(0.02, 0.03); at(0.014, 0.045);
        for (const k of [0.33, 0.6]) { at(0.014, k - 0.02); at(0.026, k - 0.01); at(0.028, k); at(0.026, k + 0.01); at(0.014, k + 0.02); }
        for (let i = 0; i <= 10; i++) { const u = i / 10; at(0.015 + 0.11 * Math.pow(u, 3.2), 0.78 + u * 0.22); }
        const m2 = MAT.silver.clone(); m2.side = DoubleSide;
        const g = new Group(); g.add(mesh(new LatheGeometry(P, 32).rotateX(HP), m2, 0, 0, -0.05)); return g; };
      prop("tru1", trumpet(), { p: [0, 0, 0], r: [-1.1, 0, 0] }, false);
      prop("tru2", trumpet(), { p: [0, 0, 0], r: [-1.1, 0, 0] }, false);
      // CYMBAL_603 (יוני, 14.12.2026: ״זה צלצל?״): עד 6.0.2 שני דיסקים שטוחים. עכשיו שתי צלחות נחושת כצלצלים: באמצע כל צלחת כיפה בולטת,
      // סביבה שוליים רחבים ושטוחים מעט שקמורים, ומאחורי הכיפה רצועת עור לאחיזה; פני הצלחות זו מול זו. הצורה והמידות - בחירת מודל
      const cym = (sd) => {
        const g = new Group(), R = 0.28, T = 0.008;
        const prof = [[0.001, 0.07], [0.04, 0.068], [0.075, 0.05], [0.085, 0.02], [0.12, 0.012], [R * 0.8, 0.004], [R, 0], [R, -T], [R * 0.8, 0.004 - T], [0.12, 0.012 - T], [0.085, 0.02 - T], [0.075, 0.05 - T], [0.04, 0.068 - T], [0.001, 0.07 - T]];
        const m2 = MAT.bronze.clone(); m2.side = DoubleSide;
        const plate = new Mesh(new LatheGeometry(prof.map(([r, y]) => new Vector2(r, y)), 48).rotateZ(sd * HP), m2);
        plate.castShadow = true; g.add(plate);
        const strap = new Mesh(new TorusGeometry(0.035, 0.008, 6, 12, Math.PI).rotateY(HP).rotateZ(sd * HP), new MeshStandardMaterial({ color: 0x5a3a22, roughness: 0.9 }));
        strap.position.set(-sd * 0.07, 0, 0); g.add(strap);
        return g;
      };
      yield;   // PERF_800
      prop("cymL", cym(1), { p: [0, -0.05, 0.05], r: [0, 0, 0] }, false);
      prop("cymR", cym(-1), { p: [0, -0.05, 0.05], r: [0, 0, 0] }, false);
      prop("flags", SH.makeSudar(), null, false);   // SUDAR_A2: the flag (SH.makeSudar, below); until now a pole with a white cloth
      for (let i = 1; i <= 9; i++) {   // LEVITES_211: nine lyres (six until 2.0.1)
        const g = new Group();
        // KINOR_FRAME_503 (יוני, 14.12.2026, על הכינור שבעמדת התצוגה: ״חתוך״): עד עכשיו המסגרת הייתה קשת אחת של 234° - זרוע שמאל ירדה עד
        // למטה, וזרוע ימין נקטעה באמצע. עכשיו מסגרת שלמה: תיבת קול למטה, שתי זרועות שוות נוטות מעט החוצה, וקורה עליהן, והמיתרים מן התיבה
        // עד הקורה. הצורה - בחירת מודל
        // KINOR7_A2 (fix-a2; approved by the user's rule - the source is explicit): seven strings - Arachin 13b (134:437): "כנור של מקדש
        // של שבעת נימין היה" (five until now; in the instruments' chambers already seven)
        { const K7 = tm_kinor(); g.add(mesh(K7.wood, MAT.wood), mesh(K7.str, MAT.salt)); }   // SHIR_702: כינור שנבנה, shared/frag/vessel-kit.js
        prop("lyre" + i, g, { p: [0, 0.1, 0.05], r: [0, 0, 0] });   // MUSICIANS_305: upright (false until 2.0.13), on the hand (0.2 above it)
      }
      yield;   // PERF_800
      for (let i = 1; i <= 2; i++) {   // LEVITES_211: two harps (נבלים) - a tall frame with a resonator below and more strings; the form - model choice
        const g = new Group();
        // NEVEL10_A2 (the user's decision 66): ten strings - "בנבל עשור" (Psalms 33:2, in Arachin 13b 134:440), "של עשר נימין" (Rashi
        // there, 2190:507); seven until now. (Rashi's other reading - a wind instrument "כמפוח של נפחים", 2190:509 - in the stage's text.)
        { const K7 = tm_nevel.t || (tm_nevel.t = tm_nevel(0.95, 0.56, 0.06, 10)); g.add(mesh(K7.wood, MAT.wood), mesh(K7.str, MAT.salt)); }   // SHIR_702
        prop("nevel" + i, g, { p: [0, 0.05, -0.05], r: [0, Math.PI, 0] });   // MUSICIANS_305: upright, its strings toward his middle, its foot at the hand
      }
      // the role tags over the figures (sprites, drawn over everything on a dark plate)
      // TAG_FIT_470 (the scan of 1.12.2026): tagMat(text, true) - the same tag in two lines, for fitTag, when even at its smallest readable
      // size the one line is wider than the free part of the picture (a tag of up to 134 letters, in a near view); broken at the space
      // nearest its middle - after "—", ";", "," or ":" if one is near, never inside a bracket. tagMat(text) - one line, drawn as it was;
      // `hk` is the plate's height in one-line plates
      const tagLines = (text) => {
        if (text.length <= 40) return [text];
        let best = -1, bestC = Infinity, par = 0;
        for (let i = 1; i < text.length - 1; i++) {
          const ch = text[i];
          if (ch === "(") par++; else if (ch === ")") par--;
          if (ch !== " ") continue;
          const c = Math.max(i, text.length - i - 1) - (/[—;,:]/.test(text[i - 1]) ? 6 : 0) + (par > 0 ? 12 : 0);
          if (c < bestC) { bestC = c; best = i; }
        }
        return best < 0 ? [text] : [text.slice(0, best), text.slice(best + 1)];
      };
      yield;   // PERF_800
      const tagCache = new Map();
      const tagMat = (text, two) => {
        const key = two ? text + "\n" : text;
        if (tagCache.has(key)) return tagCache.get(key);
        const cv = document.createElement("canvas"), c = cv.getContext("2d"), fs = 46, font = "600 " + fs + "px 'Segoe UI', Arial, sans-serif";
        c.font = font;
        const lines = two ? tagLines(text) : [text], lh = fs + 12;
        const w = Math.ceil(Math.max(...lines.map((l) => c.measureText(l).width))) + 36;
        cv.width = w; cv.height = fs + 26 + (lines.length - 1) * lh;
        c.font = font;
        c.fillStyle = "rgba(42,32,22,0.84)";   // PALETTE_B_472: the tag over a figure - the brown of the boxes over the model (70-ui.js --tm-ui-rgb; a canvas takes no CSS variable)
        const r = 14, h = cv.height;
        c.beginPath(); c.moveTo(r, 0); c.lineTo(w - r, 0); c.quadraticCurveTo(w, 0, w, r); c.lineTo(w, h - r); c.quadraticCurveTo(w, h, w - r, h); c.lineTo(r, h); c.quadraticCurveTo(0, h, 0, h - r); c.lineTo(0, r); c.quadraticCurveTo(0, 0, r, 0); c.fill();
        c.fillStyle = "#ffe7a8"; c.textAlign = "center"; c.textBaseline = "middle"; c.direction = "rtl";
        lines.forEach((l, i) => c.fillText(l, w / 2, (fs + 26) / 2 + 2 + i * lh));
        const t = new CanvasTexture(cv);
        t.colorSpace = SRGBColorSpace;
        const v = { m: new SpriteMaterial({ map: t, depthTest: false, transparent: true }), aspect: w / h, hk: h / (fs + 26), lines: lines.length };
        tagCache.set(key, v);
        return v;
      };
      // NUM_TAGS_800: מספר בעיגול זהב, ולצידו (side 1 - לימין המסך, ‎-1 - לשמאלו) לוח עם השם. cx - מרכז העיגול, חלקיק מן הרוחב
      const numMat = (n, text, side) => {
        const key = "#" + n + "|" + side + "|" + text;
        if (tagCache.has(key)) return tagCache.get(key);
        const cv = document.createElement("canvas"), c = cv.getContext("2d"), H = 84, R = H / 2, f1 = "600 48px 'Segoe UI', Arial, sans-serif";
        c.font = f1;
        const tw = text ? Math.ceil(c.measureText(text).width) : 0, w = text ? H + 14 + tw + 24 : H;
        cv.width = w; cv.height = H;
        const X = (x) => (side > 0 ? x : w - x);
        if (text) {
          const y0 = 9, y1 = H - 9, r = 16;
          c.fillStyle = "rgba(42,32,22,0.88)";
          c.beginPath(); c.moveTo(X(R), y0); c.lineTo(X(w - r), y0); c.quadraticCurveTo(X(w), y0, X(w), y0 + r); c.lineTo(X(w), y1 - r); c.quadraticCurveTo(X(w), y1, X(w - r), y1); c.lineTo(X(R), y1); c.closePath(); c.fill();
          c.font = f1; c.fillStyle = "#ffe7a8"; c.textAlign = "center"; c.textBaseline = "middle"; c.direction = "rtl";
          c.fillText(text, X(H + 10 + tw / 2), R + 2);
        }
        const cx = X(R), g7 = c.createLinearGradient(0, 4, 0, H - 4); g7.addColorStop(0, "#ffeab4"); g7.addColorStop(1, "#d3a43e");
        c.beginPath(); c.arc(cx, R, R - 3, 0, Math.PI * 2); c.fillStyle = g7; c.fill(); c.lineWidth = 5; c.strokeStyle = "rgba(42,32,22,0.95)"; c.stroke();
        c.font = "700 " + (n > 9 ? 46 : 54) + "px 'Segoe UI', Arial, sans-serif"; c.fillStyle = "#2a2016"; c.textAlign = "center"; c.textBaseline = "middle"; c.direction = "ltr"; c.fillText(String(n), cx, R + 3);
        const t = new CanvasTexture(cv);
        t.colorSpace = SRGBColorSpace;
        const v = { m: new SpriteMaterial({ map: t, depthTest: false, transparent: true }), aspect: w / H, cx: cx / w };
        tagCache.set(key, v);
        return v;
      };
      yield;   // PERF_800
      // DESHEN_OUT_700: שפך הדשן, לצפון ירושלים מחוץ לחומה (זבחים קו.; רש״י ויקרא ד, יב): תל אפר גדול ונמוך, ולידו תלים קטנים ישנים,
      // אפר פזור על הקרקע, וסלעים סביב. נראה רק בהדגמה (N.dump). גודלו וצורתו - בחירת מודל
      const dump = new Group(); dump.name = "deshenDump"; dump.visible = false; group.add(dump);
      { const big = new Mesh(ashMound(9, 2.2, 40, 31), MAT.ash); big.receiveShadow = true; big.castShadow = true; dump.add(big);
        for (const [x, z, r, h, sd] of [[-11, 4, 4.5, 1.1, 37], [9, -7, 3.8, 0.9, 41], [-6, -10, 3.0, 0.7, 43], [12, 6, 2.6, 0.5, 47]]) { const m = new Mesh(ashMound(r, h, 18, sd), MAT.ash); m.position.set(x, 0, z); m.receiveShadow = true; dump.add(m); }
        const sp = new Mesh(ashMound(16, 0.08, 30, 53), MAT.ash); sp.position.y = -0.03; sp.receiveShadow = true; dump.add(sp);   // the thin spread round
        const rk = tm_rockMat(0xab9f88), rg = tm_rockGeo(57, 1);   // ROCK_702 (עד כאן שנים־עשר־פאון)
        let q = 61; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647;
        for (let k = 0; k < 22; k++) { const a2 = rn() * Math.PI * 2, r = 15 + rn() * 5, m = new Mesh(rg, rk); m.position.set(Math.cos(a2) * r, 0.1, Math.sin(a2) * r); m.scale.set(0.5 + rn() * 0.9, 0.3 + rn() * 0.5, 0.5 + rn() * 0.8); m.rotation.set((rn() - 0.5) * 0.36, rn() * 3, (rn() - 0.5) * 0.36); m.position.y = -0.22 * m.scale.y;   /* ROCK_SIT_801: שוכבים על הקרקע ושקועים בה מעט (עד כאן נטו עד ששים מעלות, ונראו מרחפים) */ m.castShadow = true; dump.add(m); }
        dump.traverse((o) => { if (o.isMesh) o.userData.noPick = true; }); }
      return { group, dump, altarG, MAT, G, figs, hp: hpGarb, piles, lamb, hung, props, sleepers, L1, L2, modelGez, blood, tagMat, numMat, paths: new Map(), routes: new Map(), night: NW,   // NIGHT_WATCH_305
        hands: KG ? KG.hands : null, gripAt: KG ? KG.gripAt : null, ring: KG ? KG.ring : null,   // HAND_A2; HAND_GRIP_A2
        handMid: KG && SH.priestKit && SH.priestKit.handWr ? (() => { const m = {}; return (kind, side) => m[kind + side] || (m[kind + side] = SH.priestKit.handWr(side, kind, true)); })() : null };
    }
    // ---------------------------------------------------------------- the cast
    const FIG_IDS = ["mem", "t", "mc", "cv", "s1", "s2", "s3", "s4", "s5", "s6", "s7", "s8", "s9", "s10", "s11", "s12", "s13", "k", "f", "e", "b1", "b2", "b3", "b4", "sg", "tr1", "tr2"];
    // LEVITES_211 (stage ב, point 28; the user: V): "אין פוחתין משנים עשר לוים עומדים על הדוכן" (Arachin 2:6); "אין פוחתין משני נבלים ולא
    // מוסיפין על ששה... ואין פוחתין מתשעה כנורות, ומוסיפין עד לעולם. והצלצל לבד" (2:5) - twelve: nine with lyres, two with harps, and Ben
    // Arza with the cymbal (no flute - only on twelve days, Rambam KH 3:6). Until 2.0.1 six and Ben Arza.
    // SINGERS_211 (the refuter, R-06; the user, 15.11.2026 18:12: "2. ב"): THE TWELVE OF THE DUCHAN SING WITH THEIR MOUTHS, AND THE PLAYERS
    // ARE OTHERS - the Rambam, Klei HaMikdash 3:3 (338:39): "ואין פוחתין משנים עשר לוים עומדים על הדוכן בכל יום לומר שירה על הקרבן... ואין
    // אומרין שירה אלא בפה בלא כלי... ואחרים היו עומדים שם מנגנין בכלי שיר. מהן לוים ומהן ישראלים מיחסין... ואין אלו המשוררים על פי הכלים
    // עולין למנין השנים עשר". (Rav Papa, Arachin 13b, 134:435: the twelve are "כנגד תשעה כנורות ושני נבלים וצלצל אחד" - said in the
    // stage's words.) So: twelve singers, "v1".."v12", their hands empty; and the players - nine lyres ("l1".."l9"), two harps ("l10",
    // "l11") and Ben Arza with the cymbal ("ba"). Until this fix the twelve of the duchan were the players themselves. All are drawn
    // as Levites (whether some players were Israelites of good descent - not drawn); their spots along the duchan - model choices.
    const LEV_SING = ["v1", "v2", "v3", "v4", "v5", "v6", "v7", "v8", "v9", "v10", "v11", "v12"];
    const LEV_IDS = ["l1", "l2", "l3", "l4", "l5", "l6", "l7", "l8", "l9", "l10", "l11", "ba", ...LEV_SING];
    const LEV_PLAY = LEV_IDS.slice(0, 11);
    const LEV_KIDS = ["y1", "y2", "y3"];   // TZOARIM_A2
    const KID_HAIR = new MeshStandardMaterial({ color: 0x3a2a1e, roughness: 0.95, metalness: 0 });
    // LIMBS_ORDER_800 (יוני, 29.12.2026: 21:50 ״צריך שיהיה כל ה־13, אולי אפילו עם מספור, כדי שיהיה ברור הסדר״; 21:53 ״יש בכך מח׳״; 21:56 ״469. א״): סדר חמשת הראשונים שבמעלי האיברים -
    // חמש שיטות (יומא כה.–כה:, 107:586–601). s5 הראש והרגל, s6 שתי הידים, s7 העוקץ והרגל, s8 החזה והגרה, s9 שתי הדפנות; אחריהם לכל השיטות: הקרבים, הסולת, החביתין והיין.
    // הניתוח עצמו (שלב ההפשט) - כסדר המשנה בתמיד, לכולם: ״וכולן עומדים שם עד שיקבלו שם כולן והולכין ומוליכין אותן לכבש זה אחר זה ובסדר הולכתן פליגי הני תנאי״ (רש״י יומא כה:, 2157:920)
    const LIMB_ORD = { tk: [5, 6, 7, 8, 9], azzai: [5, 8, 6, 9, 7], yose: [5, 7, 9, 6, 8], akiva: [5, 6, 8, 9, 7], glili: [5, 8, 9, 7, 6] };
    const R13 = () => ["s1", "s2", "s3", "s4", ...LIMB_ORD[TM.limb || "tk"].map((n) => "s" + n), "s10", "s11", "s12", "s13"], NINE = () => R13().slice(4), pOf = (k) => "p" + (+k.slice(1) - 4);
    const ROLE = { s1: "השוחט", s2: "הזורק", s3: "מדשן מזבח הפנימי", s4: "מדשן המנורה", s5: "הראש והרגל", s6: "שתי הידים", s7: "העוקץ והרגל", s8: "החזה והגרה",
      s9: "שתי הדפנות", s10: "הקרבים", s11: "הסולת", s12: "החביתין", s13: "היין" };
    const LOT1 = ["t", "b1", "b2", "b3", "b4", "s1", "s5", "s6", "s7", "s8"];   // those who woke in Beit HaMoked (model choice: ten)
    const ALLP = () => ["t", "mc", "b1", "b2", "b3", "b4", ...R13(), "k", "f", "e", "sg", "tr1", "tr2"];   // the priests of the hall of hewn stone
    const REST = ["t", "b1", "b2", "b3", "s1", "s2", "s5", "s6", "s7", "s8", "s9", "s10"];   // the priests who have no vessel in the stages of the heichal
    let W_sleeperSpot = null, sleepersNow = () => {};   // SLEEPERS_N3 (set when the sleepers are built)
    // SLEEPERS_N3: where the elder i stands up (the first four, by the chosen reading of the rovdin): on the top terrace where he lay, or on the floor before his niche
    const riseOf = (i) => {
      if (i >= 4 || !W_sleeperSpot) return RISE[i];
      const mef = !!(SH.rovdin && SH.rovdin.mode === "mefaresh"), p = W_sleeperSpot(i, mef), g = SH.rovdinGeo || { wxW: -33, wxE: -3 };
      if (!mef) return [p[0], p[2]];
      return [i < 2 ? g.wxW + 2.6 : g.wxE - 2.6, p[2] + 0.45];
    };
    const riseH = (i) => { const r = riseOf(i); return hintY(r[0], r[1]); };
    // MOKED_SHOWN_700 (בדיקת המיקומים של עבודת הבוקר, 21.12.2026 - יוני: ״תבדוק הכל! כי זו הדגמה שבנויה על מיקומים שזזו מלא״): ההזזה של
    // המידות (58-warp.js, WARP_487) חלה רק על מה שבתוך ctx2.root, ועולם ההדגמה נוסף אל הסצנה - הדמויות עומדות במספרים שלהן כמו שהם. אבל
    // בית המוקד, והמשטח והמדרגות שבצפונו, מוצגים מוזזים שתי אמות וחצי צפונה. כך המדורה עמדה שתי אמות וחצי מצפון לטבעת הכהנים: אחד קם
    // בתוך האש, והממונה עמד בה והצביע; הזקנים עמדו על שפת הרובדין, באוויר; והממונה וגביני עלו בצד המדרגות, באוויר. עכשיו כל נקודה של
    // ההדגמה בתוך בית המוקד ובצפונו - במקום שבו היא מוצגת (WARP.p), והרצפה שתחתיה נמדדת שם (floorAt)
    const MKW = (x, z) => { try { if (typeof WARP === "object" && WARP && WARP.on && fnc(WARP.p)) { const q = WARP.p([x, 0, z]); return [q[0], q[2]]; } } catch (_) {} return [x, z]; };
    const MKP = (p) => { const q = MKW(p[0], p[1]); return p.length > 2 ? [q[0], q[1], ...p.slice(2)] : q; };
    const MK_DZ = MKW(-18, -67.5)[1] + 67.5;   // (שתי אמות וחצי צפונה: -2.5)
    const MK_ZONE = (x, z) => x > -36 && x < 10 && z < -53 + MK_DZ && z > -112;   // (בית המוקד, ומצפון לו עד החיל - כפי שהם מוצגים)
    const HC = MKW(-18, -67.5);   // המדורה (30-courts.js: X, Z), כפי שהיא מוצגת
    // the sleepers: [x, y, z, yaw] (the body along its local z, the head at +z), and where each rises - the ten of LOT1 in order
    const SLEEP = [[-31.6, F + 1, -67.5, 0], [-32.5, F + 2, -67.5, Math.PI], [-4.4, F + 1, -67.5, 0], [-3.5, F + 2, -67.5, Math.PI],
      // (SLEEP_CLEAR_211: the two by the hearth lie beside the aisle's middle line, not on it - the officer's way in from the north gate
      // and the priests' way out by the south gate run along x -18, and a way's floor is sampled once, sometimes while a sleeper still lay there)
      [-15.4, F, -72.6, HP], [-20.6, F, -61.3, -HP], [-23.6, F, -67.5, 0], [-12.4, F, -67.5, Math.PI], [-20.15, F + 0.1, -70.5, -HP], [-10.8, F, -67.5, 0]].map(([x, y, z, yw]) => { const q = MKW(x, z); return [q[0], y, q[1], yw]; });   // MOKED_SHOWN_700
    // KEY_SLAB_211: the ninth lies on the marble tablet (30-courts.js mokedSlab, its top F + 0.1), his head to the west - the one who locked:
    // "החזיר את המפתחות לשלשלת ואת הטבלא למקומה, נתן כסותו עליה, ישן לו" (Middot 1:9); he rises beside it (the ring keeps its old spots)
    const RISE = [[-30.1, -66.4], [-30.1, -68.8], [-5.9, -66.4], [-5.9, -68.8], [-16.6, -71.3], [-20.4, -62.6], [-22.6, -66.2], [-13.4, -69.2], [-21.6, -72.0], [-13.6, -66.0]].map((p) => MKP(p));   // MOKED_SHOWN_700
    // ---------------------------------------------------------------- the floor under a point, and the ways of the court
    // KIYOR_FIT_470 (the scan: in the Rambam's reading of the ulam's steps the priests at the laver stood 3 to 5 amot in the air - the hint
    // was a slope from x 39.5 to 20.5 whatever the reading, and a floor found far from it was not believed): the steps' height at x, as
    // 50-heichal.js draws them (the Bartenura's 3 flat amot, Tiferet Yisrael's 1, the Rambam's 16; each step half an amah)
    const STEPS_W = { bartenura: [3, [1, 1, 1, 3, 1, 1, 3, 1, 1, 1, 1, 4]], tiferet: [1, [1, 1, 3, 1, 1, 3, 1, 1, 3, 1, 1, 4]], rambam: [16, [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5]] };
    const stepsH = (x) => {
      const R = STEPS_W[SH.ulamSteps && SH.ulamSteps.mode] || STEPS_W.bartenura;
      let sx = 39.5 - R[0], h = 0;
      if (x >= sx) return 0;
      for (const w of R[1]) { h += 0.5; if (x >= sx - w) return h; sx -= w; }
      return 6;
    };
    // OTEM_501: R. Shemaya's threshold (six amot, in the great gate) and its steps, in the ulam and in the heichal (50-heichal.js) - 0 in the other reading
    const otR = (x, z) => (SH.otem && fnc(SH.otem.rise) ? SH.otem.rise(x, z) : 0);
    const hintY = (x, z) => {
      const lz = z - D;
      if (x > -34 && x < -2 && z > -87.5 + MK_DZ && z < -57.5 + MK_DZ) {   // MOKED_NORTH_503   // MOKED_SHOWN_700: כפי שהוא מוצג
        // SLEEPERS_N3: the rovdin's terraces (the Rosh's reading and its like) - the elders walk down them from where they lay
        const g = SH.rovdinGeo;
        if (g && !(SH.rovdin && SH.rovdin.mode === "mefaresh") && z > g.z0 + MK_DZ && z < g.z1 + MK_DZ) {
          const d = x < -18 ? x - g.wxW : g.wxE - x;
          if (d > 0 && d < g.d0) return F + Math.min(g.n, Math.floor((g.d0 - d) / g.ds) + 1);
        }
        return F;
      }                                             // Beit HaMoked (MOKED_WIDE_211, FLOOR_211: 32 wide, one floor at the court's level; the steps inside its gate to the chel are found from above)
      if (x > -34 && x < 9 && z <= -87.5 + MK_DZ && z > -110) return null;   // MOKED_NORTH_503   // MOKED_SHOWN_700                                           // before its gate to the chel: whatever is there (CHEL_211: the landing and the flight along the north face)
      if (x > 77.8 && x < 89.2 && z > -78.2 && z < -55.8) return F;                                          // GAZIT_PLACE_211: the hall of hewn stone's floor (over the court of Israel's strip too)
      // TOS_LANE_701: בכבשים של התוספות הדרך ליסוד יוצאת מן הכבש הגדול בגובה שלוש אמות, ולצדה ראשיתו של הכבש השלישי, באותו גובה. בלי הגובה הזה המדידה התחילה מתחת לפניהן,
      // והכהן שהלך עליהן אל הכבש צנח אל הרצפה, הלך בתוך הכבשים ועלה בבת אחת על הכבש הגדול
      if (SH.ramps && SH.ramps.tosafot) { const X = x - (isYose() ? 2 : 0), Z = lz + (isYose() ? 4 : 0); const w = X - 44.41 + Math.max(0, 27.93 - Z) * 0.283; if (Z > 21 && Z < 32.2 && w > -1 && w <= 3.2) return F + (w > 0.95 ? 3 + (32 - Z) * 0.145 : 3 - (32 - Z) * 0.1); }
      if (isYose()) {   // YOSE_ALTAR_701
        if (x > 45.4 && x < 69.7 && lz > -17.6 && lz < 6.6) return TOP;
        if (x > 49.5 && x < 65.5 && lz >= 6.5 && lz < 38.6) return F + 9 * (38.6 - lz) / 32;
      } else {
      if (x > 41 && x < 70 && lz > -18 && lz < 11) return TOP;                                               // the altar's top
      if (x > 47.5 && x < 63.5 && lz >= 10.5 && lz < 42.6) return F + 9 * (42.6 - lz) / 32;                 // the ramp
      }
      if (x > 17.5 && x <= 39.5 && Math.abs(z) <= 50) return F + stepsH(x);                                  // the ulam's steps (KIYOR_FIT_470: by the reading in force)
      if (x > 1.5 && x <= 17.5 && Math.abs(z) <= 50) return HEI + otR(x, z);                               // the ulam (OTEM_501: the threshold's steps)
      if (x <= 1.5 && x > -82.5 && Math.abs(z) <= 35) return HEI + houseRise(x) + otR(x, z);               // the house (OTEM_501: the threshold, its steps)
      if (x > 85) return MK + (SH.israelLift ? SH.israelLift() : 0);                                                                                 // the court of Israel (DUCHAN_GAP_A2: the duchan x 82.5..85)
      return F;
    };
    const floorCache = new Map();
    // CLEFT_701: האם הנקודה על שורת איצטבאות (כפי שהיא מצוירת)
    const onRow = (x, z) => { try { const B = SH.benches; if (B && B.on && fnc(B.rects)) for (const r of B.rects()) if (x > r[0] - 0.1 && x < r[1] + 0.1 && z > r[2] - 0.1 && z < r[3] + 0.1) return true; } catch (_) {} return false; };
    const floorAt = (x, z, h) => {
      if (h != null && h >= 900) return h - 1000;   // CHEL_FLOOR_503: גובה מדויק (ON_CHEL - ברשימת הרצפות של ההליכה אין חיל)
      const hint = h != null ? h : hintY(x, z);
      if (h == null && hint === TOP) return TOP;   // TOP_FLAT_800: ראש המזבח ישר. עד כאן נמדדה הרצפה בקרן, והיא פגעה בגזרים של המערכה - והעומד לידה הוגבה עליהם כשתי אמות
      const key = Math.round(x * 4) + "," + Math.round(z * 4) + "," + (hint == null ? "n" : Math.round(hint * 2));
      let y = floorCache.get(key);
      if (y !== undefined) return y;
      // TAMID_FLOOR_701 (הסריקה של 7.0.1; נמדד 23.12.2026: שישה מן הלוויים שעל הדוכן - שני המשוררים שבקצותיו וארבעה מן המנגנים - עמדו חצי
      // אמה עד אמה בתוך המעלות): דמויות ההדגמה עומדות במספרים שלהן כמו שהם (MOKED_SHOWN_700: עולם ההדגמה אינו בתוך ctx2.root, וההזזה של
      // 58-warp אינה חלה עליו), ולכן הרצפה שתחתיהן נמדדת במקום הזה עצמו (SH.floorY). עד עכשיו, מחוץ לבית המוקד, היא נמדדה ״במקום המוצג״
      // (SH.floorYH) - כאילו הדמות מוזזת עם הלשכה הסמוכה: ליד לשכות פנחס המלביש ועושי חביתין (עד שתי אמות וחצי מהן) נמדדה הרצפה עד
      // אמה ושבע עשיריות מזרחה, על מעלה נמוכה יותר
      const fyH = fnc(SH.floorY) ? SH.floorY : SH.floorYH;   // MOKED_SHOWN_700: נקודות בית המוקד כבר במקום שבו הן מוצגות; TAMID_FLOOR_701: וכן כל שאר הנקודות
      y = fnc(fyH) ? fyH(x, (hint == null ? F : hint) + 2.2, z) : fnc(SH.floorY) ? SH.floorY(x, (hint == null ? F : hint) + 2.2, z) : -Infinity;   // WARP_FLOOR_487: as shown
      // CLEFT_701 (הסריקה הכללית, 23.12.2026 - בדיקת קפיצות הגובה): הקרן יורדת בנקודה אחת, ויש מקומות שבהם הנקודה אינה מה שהרגל דורכת עליו:
      // א. סדק צר - האוויר שבין ראש הכבש למזבח: היורדים מן המזבח צנחו שם לרגע יותר משתי אמות וחזרו. כשהרצפה נמוכה מן הצפוי ביותר מ־0.8 אמה, ומשני
      //    הצדדים (0.6 אמה) היא גבוהה - פוסעים מעליו, בגובה הנמוך מבין השניים;
      // ב. דבר דק שעומד על הרצפה - טבעות השחיטה: העוברים ביניהן עלו על ראש הטבעת כאמה, וירדו. כשהרצפה גבוהה מן הצפוי חצי אמה עד אמה וחצי, ומשני הצדדים
      //    (0.35 אמה) היא בגובה הצפוי - זו הרצפה. (שורת איצטבאות רחבה שלושת רבעי אמה, ושם שני הצדדים נמדדים רק כשאין שורה)
      if (hint != null && isFinite(y) && fnc(fyH)) {
        const at = (xx, zz) => { const v = fyH(xx, hint + 2.2, zz); return isFinite(v) ? v : -1e9; };
        if (hint - y > 0.8 && hint - y < 12) { for (const [dx, dz] of [[0, 0.6], [0.6, 0]]) { const p = at(x - dx, z - dz), q = at(x + dx, z + dz); if (p - y > 0.8 && q - y > 0.8) { y = Math.min(p, q); break; } } }
        else if (y - hint > 0.45 && y - hint < 1.5 && !onRow(x, z)) { for (const [dx, dz] of [[0, 0.35], [0.35, 0]]) { const p = at(x - dx, z - dz), q = at(x + dx, z + dz); if (Math.abs(p - hint) < 0.12 && Math.abs(q - hint) < 0.12) { y = Math.max(p, q); break; } } }
      }
      if (hint == null) { if (!isFinite(y)) y = MK; }
      else if (!(isFinite(y) && Math.abs(y - hint) < 3.2)) y = hint;
      floorCache.set(key, y);
      return y;
    };
    // the regions of the court and the nodes that join them (model choices: the lanes a few amot from the walls and the furniture)
    const regionOf = (x, z) => {
      const lz = z - D;
      if (x > -30 && x < -6 && z > -87.5 + MK_DZ && z < -57.5 + MK_DZ) return "moked";   // MOKED_NORTH_503   // MOKED_SHOWN_700
      if (x > -34 && x < 9 && z <= -87.5 + MK_DZ) return "mokedN";
      if (x > 68.8 && x < 89.2 && z > CO.gazitN + 1.4 && z < -55.8) return "gazit";   // GAZIT_FULL_603: עד כותלה הצפוני החדש (-93.2 עד עכשיו)   // GAZIT_NORTH_503: הלשכה מגיעה עכשיו עד z -93   // GAZIT_PLACE_211 (x 46.8..73.2 until 2.0.1)
      if (isYose()) {   // YOSE_ALTAR_701
        if (x > 43.4 && x < 71.6 && lz > -19.6 && lz < 8.6) return "top";
        if (x >= 49.5 && x <= 65.5 && lz >= 8.6 && lz < 38.7) return "ramp";
      } else {
      if (x > 39.4 && x < 71.6 && lz > -19.6 && lz < 12.6) return "top";
      if (x >= 47.5 && x <= 63.5 && lz >= 12.6 && lz < 42.7) return "ramp";
      }
      if (x <= -4.5 && Math.abs(z) < 10.5) return "heichal";
      if (x > -4.5 && x <= 1.5 && Math.abs(z) < 5) return "gate";
      if (x > 1.5 && x <= 12.5 && Math.abs(z) < 36) return "ulam";
      if (x > 12.5 && x <= 17.5 && Math.abs(z) < 10) return "ulamDoor";
      if (x > 17.5 && x < 39.4 && Math.abs(z) <= 50) return "steps";
      if (x > 85) return "israel";   // DUCHAN_GAP_A2
      if (x >= 71.6) return "courtE";
      if (lz <= -19.6) return "courtN";
      // YOSE_ALTAR_701: הדרום והדרום־מערב נמדדים מן המזבח שלפנינו (במזבח של רבי יוסי - ארבע אמות צפונה; עד כאן המקום שבין השולחנות למזבח נחשב שם צפון, ומי שהלך אליו
      // חצה את המזבח). ALTAR_NORTH_701: ומדרום לרגל הכבש - דרום, גם כשהכבש כולו צפונה מכאן
      const yo = isYose(), sF = yo ? 8.6 : 12.6;
      if (x > (yo ? 65.5 : 63.5) && lz >= sF) return "courtSE";
      if (x >= 39.4 && x < (yo ? 49.5 : 47.5) && lz >= sF) return "courtSW";
      if (yo && x >= 39.4 && x <= 43.4 && lz > -19.6) return "steps";
      if (z > 50 || lz >= (yo ? 38.7 : 42.7)) return "courtS";
      return "courtN";
    };
    // STEPS_FOOT_700 (יוני, 21.12.2026 00:50: ״שניה אח״כ הוא עובר בתוך הקיר (היוצא בתרומת הדשן)״): הדרך מצפון העזרה אל מזרחה פנתה
    // סביב פינת שתים עשרה המעלות בנקודות קבועות (ST_NE [34.4, -51], CN [36, -48.5]), אבל המעלות נמשכות עד מרגלותיהן - שלוש אמות מן
    // המזבח לברטנורא (x 36.5), אמה אחת לתפארת ישראל (38.5), ולרמב״ם קרקע עד 23.5 - וההולך חתך את פינת המעלה התחתונה והשנייה, ונראה
    // כעובר בתוך קיר. עכשיו הצמתים שליד המעלות - מזרחה ממרגלות המעלות בשיטה שנבחרה, ועוד שבע עשיריות אמה; והמחסום שלהן (STEPS_BLK) עד
    // מרגלותיהן
    const STEPS_BLK = [17.5, 36.6, -50.4, 50.4];
    const stepsFoot = () => { const m = SH.ulamSteps && SH.ulamSteps.mode; return m === "tiferet" ? 38.5 : m === "rambam" ? 23.5 : 36.5; };
    // ROW_LANE_701 (הסריקה הכללית, 23.12.2026): rowLane - אמצע שורת האיצטבאות שעומדת לאורך רוב הקטע (z0 עד z1), עד 0.85 אמה מן המספר
    // שניתן; מבין שתי שורות - זו שמכסה יותר מן הקטע, ואם הן שוות - הקרובה. אין שורה כזאת (או שהאיצטבאות אינן מוצגות) - המספר כמות שהוא.
    // משמש את ASH_ROW_701. שני המסלולים הארוכים שלאורך השורות (בין מעלות האולם למזבח, x 38.2 עד 38.4, וממזרח למזבח, x 74.5) נשארו
    // ברווח הצר שבין שתי שורות, שם ההולך בגובה ראשיהן: הם כתובים במפורש בעשרות הליכות, כאן ובכל הקרבנות, ובמבטים שהולכים אחריהן - לא שונו בסבב הזה
    const ROWL = { ver: -1, m: new Map() };
    const rowLane = (x, z0, z1) => {
      try {
        const B = SH.benches; if (!B || !B.on || !fnc(B.rects)) return x;
        const R = B.rects(), ver = B.ver || 0;
        if (ROWL.ver !== ver) { ROWL.ver = ver; ROWL.m.clear(); }
        const key = x.toFixed(2) + "," + z0.toFixed(1) + "," + z1.toFixed(1), hit = ROWL.m.get(key);
        if (hit !== undefined) return hit;
        const cov = new Map();
        for (const r of R) { const c = Math.round(((r[0] + r[1]) / 2) * 100) / 100; if (Math.abs(c - x) > 0.85) continue; const o = Math.min(r[3], z1) - Math.max(r[2], z0); if (o > 0) cov.set(c, (cov.get(c) || 0) + o); }
        let best = x, bc = 0.5 * (z1 - z0);   // (לפחות חצי מן הקטע)
        for (const [c, o] of cov) if (o > bc + 0.5 || (Math.abs(o - bc) <= 0.5 && best !== x && Math.abs(c - x) < Math.abs(best - x))) { best = c; bc = o; }
        ROWL.m.set(key, best);
        return best;
      } catch (_) { return x; }
    };
    const nodes = () => {
      const ft = stepsFoot(), xc = Math.max(36, ft + 0.7), xb = laneW(Math.max(38.4, ft + 0.7));   // (laneW: TOS_LANE_701)
      STEPS_BLK[1] = Math.max(33.9, ft + 0.1);
      return nodes0(xc, xb);
    };
    const nodes0 = (xc, xb) => ({
      MN_OUT: MKP([-18, -88.65]), MN_IN: MKP([-18, -84.4]), /* MOKED_NORTH_503 */ MK_C: MKP([-18, -62.6]), MS_IN: MKP([-18, -59.6]), MS_OUT: MKP([-18, -55.3]),   /* MOKED_SHOWN_700 */
      CN_W: [-15, -52.2], CN: [xc, -48.5], NL: [65.45, -49.6], GZ_OUT: [88.4, -51.4], GZ_IN: [88.4, -59.7], GZ_C: [86.2, -61.4],   /* WAYS_800: הכותל הוא מ־z ‎-58.5 עד ‎-56.5; עד כאן (‎-57.4) פנו מערבה בתוך עובי הפתח, ועברו דרך מזוזתו */   // NORTH_CHAMBERS_N2: the hall's door, in its south wall at x 87..89.5 (it was still drawn at x 81, where the door stood until 22.11)
      CNE: [74.5, -47], CE: [74.5, -12], CE2: [74.5, 32],   // CHAMBERS_EAST_N2: the lane x 74.5 (77.5 until now - the Parvah and the Madichin stand from x 77)
       CSE: A(68.4, 32.6), RF_E: A(64.8, 42.1), RF: A(55.5, 41.6), RT: A(55.5, 11.6),
      TOP_S: A(55.5, 8.4), RF_W: A(46.6, 42.1), RFW2: A(49.6, 41.9), RFE2: A(61.4, 41.9), CSW: A(41.6, 30), CSW_N: YS(14.4), STB_S: [xb, 48.6], STB_N: [xb, -12],
      ST_C: [30, -1], LAV: [24.6, 52.6], UL_D: [15, 0], UL: [8, 0], G_OUT: [2.6, 0], G_IN: [-6.2, 0], HEI: [-22, 0], WK: [3.4, -19],
      ISR: [92, 0], DUCH: [83.6, 0], UL_NE: [18.6, -52.2], CV_D: [88.5, 15.6], ST_NE: [xc, -51.0], ST_SE: [xc, 51.0]
    });
    // ROUTER_BLOCK_215: the north lane passes the ulam's platform (it reaches z -51) by the corner UL_NE, not across its edge
    const EDGES = [["MN_OUT", "MN_IN"], ["MN_IN", "MK_C"], ["MK_C", "MS_IN"], ["MS_IN", "MS_OUT"], ["MS_OUT", "CN_W"], ["CN_W", "UL_NE"], ["UL_NE", "ST_NE"], ["ST_NE", "CN"], ["CN", "NL"], ["NL", "GZ_OUT"],
      ["GZ_OUT", "GZ_IN"], ["GZ_IN", "GZ_C"], ["CNE", "GZ_OUT"], ["NL", "CNE"], ["CNE", "CE"], ["CE", "CE2"], ["CE2", "CSE"], ["CSE", "RF_E"], ["RF_E", "RF"], ["RF", "RT"], ["RT", "TOP_S"],
      ["RF_W", "RFW2"], ["RFW2", "RF"], ["RF_E", "RFE2"], ["RFE2", "RF"], ["RF_W", "CSW"], ["CSW", "CSW_N"], ["CSW", "STB_S"], ["STB_S", "ST_SE"], ["ST_SE", "LAV"], ["STB_S", "RF_W"], ["STB_S", "STB_N"], ["STB_N", "CN"], ["CN", "ST_C"], ["STB_N", "ST_C"],
      ["STB_S", "ST_C"], ["ST_C", "UL_D"], ["UL_D", "UL"], ["UL", "G_OUT"], ["G_OUT", "G_IN"], ["G_IN", "HEI"], ["UL", "WK"], ["CE", "DUCH"], ["CE2", "DUCH"], ["DUCH", "ISR"], ["CV_D", "DUCH"]];   // ROUTER_BLOCK_215: CV_D before the chavitin chamber's door - CHAMBERS_EAST_N2: now in its north wall (x 87, z 19.5), the way to it by the gate (the edge to CE2 crossed the chamber)
    const REG_NODES = { moked: ["MK_C", "MS_IN", "MN_IN"], mokedN: ["MN_OUT"], gazit: ["GZ_C", "GZ_IN"], top: ["TOP_S"], ramp: ["RF", "RT", "RFW2", "RFE2"], heichal: ["HEI", "G_IN"],
      gate: ["G_IN", "G_OUT"], ulam: ["UL", "WK", "G_OUT"], ulamDoor: ["UL_D"], steps: ["ST_C", "STB_N", "STB_S", "UL_D"], israel: ["ISR", "CV_D"],
      courtE: ["CE", "CE2", "CNE", "DUCH"], courtN: ["CN", "CN_W", "NL", "CNE", "STB_N", "MS_OUT"], courtSE: ["CSE", "RF_E"], courtSW: ["CSW", "CSW_N", "RF_W", "STB_S"], courtS: ["LAV", "STB_S", "ST_SE"] };   // ROUTER_BLOCK_215: ST_NE and ST_SE - round the corners of the ulam's twelve steps (to z ±50), not over them
    const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    // ROUTER_BLOCK_215: the house (70 wide) and the ulam on its platform (100 wide, to x 17.5) stand in the court, with half
    // an amah to spare; a straight hop between two points outside them that would cross them is not taken
    // (and the low wall at x 90..91 before the court's east wall, open only at the gate, the wickets and the chambers' doors)
    // (and the ulam's twelve steps - a hop round their corners, not over them)
    const BLK = [[-83, 1.5, -35.6, 35.6], [1, 17.9, -51.6, 51.6], STEPS_BLK,   // STEPS_FOOT_700 (עד כאן [17.5, 33.9, -50.4, 50.4])
      ...[[-65, -28.5], [-19.5, -14.6], [-9.4, -5.6], [5.6, 9.4], [14.6, 19.5], [28.5, 65]].map(([z0, z1]) => [89.6, 91.4, z0 - 0.4, z1 + 0.4]),
      // CHAMBERS_EAST_N2: the chambers of the court of Israel (30-courts.js): Pinchas's, the chavitin makers', the Madichin, the Parvah, the salt
      [85.6, 91.7, -28.9, -19.1], [85.6, 91.7, 19.1, 28.9], [71.5, 91.7, 54.6, 65.7], [73.4, 81.2, 48.9, 55],   // SOUTH_SMALL_430: the three of the south in their row (x 72..91) and the mesibah's stair with its landing before them (until now the column of CHAMBERS_EAST_N2)
      // NORTH_CHAMBERS_N2: the three northern chambers, one building (30-courts.js): the Gazit hall x 76..91, the Golah and the Etz x 70.8..76
      [70.3, 91.7, CO.gazitN - 0.6, -53.4]];   // GAZIT_FULL_603: -95.2 עד עכשיו   // GAZIT_NORTH_503: עד כותלה הצפוני (-80.5 עד עכשיו)
    const inBlk = (p) => BLK.some(([x0, x1, z0, z1]) => p[0] > x0 && p[0] < x1 && p[1] > z0 && p[1] < z1);
    const segBox = (p, q, x0, x1, z0, z1) => {
      let t0 = 0, t1 = 1;
      const dx = q[0] - p[0], dz = q[1] - p[1];
      const clip = (den, num) => {
        if (den === 0) return num >= 0;
        const t = num / den;
        if (den < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; }
        return true;
      };
      return clip(-dx, p[0] - x0) && clip(dx, x1 - p[0]) && clip(-dz, p[1] - z0) && clip(dz, z1 - p[1]) && t0 < t1;
    };
    const blocked = (p, q) => !inBlk(p) && !inBlk(q) && BLK.some(([x0, x1, z0, z1]) => segBox(p, q, x0, x1, z0, z1));
    // TOS_LEG_701 (הסריקה האחרונה, 24.12.2026): בכבשים של התוספות עומדים ממערב לכבש הגדול הכבש השלישי והדרך ליסוד - גוף של שלוש אמות עד שש. הקטע הראשון והאחרון
    // של כל הליכה חתכו את פינתו: בדרך אל הכיור וממנו האחים קפצו לרגע אל ראשו וירדו. עכשיו קטע כזה אינו נבחר, והולכים סביב הפינה (CSW). אותם קווים כמו ב־kBlocked
    const segGap = (a1, b1, c1, d1) => {   // המרחק בין שני קטעים
      const cr = (o, p, q) => (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0]);
      if (cr(a1, b1, c1) * cr(a1, b1, d1) < 0 && cr(c1, d1, a1) * cr(c1, d1, b1) < 0) return 0;
      const pd = (p, a2, b2) => { const vx = b2[0] - a2[0], vz = b2[1] - a2[1], l2 = vx * vx + vz * vz, t = l2 > 1e-9 ? Math.max(0, Math.min(1, ((p[0] - a2[0]) * vx + (p[1] - a2[1]) * vz) / l2)) : 0; return Math.hypot(p[0] - a2[0] - vx * t, p[1] - a2[1] - vz * t); };
      return Math.min(pd(a1, c1, d1), pd(b1, c1, d1), pd(c1, a1, b1), pd(d1, a1, b1));
    };
    const tosLeg = (p, q, plat) => {   // plat - רק ראשיתו של הכבש השלישי, שלוש אמות
      if (!(SH.ramps && SH.ramps.tosafot)) return false;
      const yo = isYose(), ox = yo ? 2 : 0, oz = (yo ? -4 : 0) + D, dx = yo ? 2.6 : 4.6;   // (SOV_DX - 40-altar.js)
      const len = dist(p, q); if (len > 3.6) { const k = 1.6 / len, u = [q[0] - p[0], q[1] - p[1]]; [p, q] = [[p[0] + u[0] * k, p[1] + u[1] * k], [q[0] - u[0] * k, q[1] - u[1] * k]]; }   // (העומדים אצל דדי הכיור קרובים לדרך ליסוד בעצמם)
      return segGap(p, q, [45.5 + ox, 31.93 + oz], [45.5 + ox, 27.93 + oz]) < 2.4 || !plat && (segGap(p, q, [44.41 + ox, 27.93 + oz], [44.41 + ox - dx * 0.944, 12.6 + oz]) < 1.3 || segGap(p, q, [46.41 + ox, 27.93 + oz], [46.41 + ox - dx, 11.69 + oz]) < 1.5);
    };
    // KIYOR_PLACE_470: the laver's layout (40-altar.js ctx2.shared.kiyorLayout) - and a way kept clear of its base (and the stone block under
    // it) and of its machine: a leg that would pass through one goes round it (the shorter side, every 30 degrees)
    const KLAY = () => (SH.kiyorLayout && SH.kiyorLayout.B ? SH.kiyorLayout : null);
    // KIYOR_FIT_470 (the scan: in "evarim" two of the nine walked through the machine - their walk is not by the court's ways): every walk
    // goes round them (the actor's walk, below), and round on the side that is free of the altar, the two tables and the other of the two
    // (until now the shorter side always - by the altar's corner it led through the silver table)
    const kBlocked = (x, z, skip) => {
      const L = KLAY(); if (!L) return false;
      const yo = !!(SH.altarMeasures && SH.altarMeasures.mode === "yose"), d0 = altDz(), ax0 = yo ? 43.5 : 39.5, aS = (yo ? 8.5 : 12.5) + d0, aN = -19.5 + d0;
      if (x > ax0 - 0.45 && x < 71.95 && z > aN - 0.45 && z < aS + 0.45) return true;   // the altar
      const RT = SH.rampTables;
      for (const p of [RT ? RT.marble : [40, 16], RT ? RT.silver : [40, 18.2]]) if (Math.abs(x - p[0] - (yo ? 2 : 0)) < 1.05 && Math.abs(z - p[1] - (yo ? -4 : 0) - d0) < 1.25) return true;   // the two tables
      // the walk to the yesod (Rashi's; Tosafot's along their third ramp) - a raised way, not to be crossed (40-altar.js solve: the same lines)
      for (const q of (SH.ramps && SH.ramps.tosafot ? [[44.41, 31.93, 44.41, 27.93], [44.41, 27.93, 40.07, 12.6]] : [[47.9, 36.5, 40.9, 12.6]])) {
        const x1 = q[0] + (yo ? 2 : 0), z1 = q[1] + (yo ? -4 : 0) + d0, x2 = q[2] + (yo ? (q[3] < 13 ? 4 : 2) : 0), z2 = q[3] + (yo ? -4 : 0) + d0, vx = x2 - x1, vz = z2 - z1;
        const t = Math.max(0, Math.min(1, ((x - x1) * vx + (z - z1) * vz) / (vx * vx + vz * vz)));
        if (Math.hypot(x - x1 - vx * t, z - z1 - vz * t) < 1.35) return true;
      }
      if (skip !== 0 && Math.hypot(x - L.B[0], z - L.B[1]) < (L.plH || 1.6) * 1.42 + 0.55) return true;
      if (skip !== 1 && Math.hypot(x - L.C[0], z - L.C[1]) < 1.9) return true;
      if (skip !== 2 && L.P && Math.hypot(x - L.P[0], z - L.P[1]) < (L.W ? (L.W / 2) * Math.SQRT2 : (L.wellR || 2)) + 0.3) return true;
      return false;
    };
    // HEAP_ROUND_701 (הסריקה הכללית, 23.12.2026 - בדיקת קפיצות הגובה): התפוח שבאמצע ראש המזבח. האחים שמעלים את האפר ומסדרים את המערכה חצו אותו בדרכם אל
    // מקומם שמעברו השני - עלו עליו עד 2.3 אמות וירדו - ואחד מהם עבר גם בקצה המערכה הגדולה, שנוגעת בו ממזרח. עכשיו כל הליכה בראש המזבח עוקפת אותו,
    // בצד שמחוץ למערכה (מערב). בהוצאת הדשן - לא: שם הדרכים סביב הערמה כתובות נקודה אחר נקודה
    // (הרדיוס - של התפוח אחרי שהעלו עליו את דשן הבוקר, N.tap 1.28: 5.09 אמות, ולא 4.5. במזבח של רבי יוסי התפוח קטן בשישית, ומקומו שתי אמות מזרחה וצפונה)
    const heapC = () => { const c = A(ACX, ACZ); return [c[0], c[1], isYose() ? 5 / 6 : 1]; };
    const heapObs = () => {
      const TP = SH.tapuach; if (!TP || TP.mode === "raavad") return null;
      const c = heapC(), k = c[2];
      return [c[0], c[1], 5.25 * k + 0.05, (q) => q[0] > c[0] + 3.2 * k];   // (ועוד רבע אמה - avoidKiyor: שלא ייגע בגדו באפר)
    };
    const avoidKiyor = (pts, heap) => {
      const L = KLAY();
      if (!L || !pts || pts.length < 2) return pts;
      // KIYOR_FIT_470: and the well (its lid stands open while the laver is in it - "kiyor": he walked by its rim to the wheel)
      const obs = [[L.B[0], L.B[1], (L.plH || 1.6) * 1.42 + 0.55], [L.C[0], L.C[1], 1.9], [L.P[0], L.P[1], (L.W ? (L.W / 2) * Math.SQRT2 : (L.wellR || 2)) + 0.3]];   // (the well's square stone, its corners too: amid the steps it stands below them)
      // SLAUGHTER_TABLES_701 (הסריקה של 7.0.1; נמדד 23.12.2026: בשלבים ״לבית המטבחיים״, ״העקדה״, ״ההפשט״ ו״האברים״ כהנים שהלכו בין מקומות
      // העמידה שלהם חצו את שולחנות השיש - וכל מי שרגליו עד אמה וחצי מתחת לרצפה מורם אליה (groundUp), וכך הם עלו על השולחן וירדו ממנו):
      // גם שולחנות השיש שבבית המטבחיים הם מכשול שכל הליכה עוקפת (40-altar.js SH.slaughterTables - כפי שהם מוצגים, בכל סידור) - tableWay, למטה
      if (heap) { const H = heapObs(); if (H) obs.push(H); }   // HEAP_ROUND_701
      // a way's own turning point (not its start or its end) that falls by them is moved out to their edge (the morning order's ways were
      // drawn before the laver stood there: "evarim" turns at 38.2, 33.6 - by the base's block)
      let cur = pts.map((q, i) => {
        if (i === 0 || i === pts.length - 1) return q;
        for (const [cx, cz, r] of obs) { const d = Math.hypot(q[0] - cx, q[1] - cz); if (d < r) { const k = (r + 0.25) / Math.max(d, 1e-3); return [cx + (q[0] - cx) * k, cz + (q[1] - cz) * k]; } }
        return q;
      });
      const round = ([cx, cz, r, bf], oi) => {
        const out = [cur[0]];
        for (let i = 1; i < cur.length; i++) {
          const p = out[out.length - 1], q = cur[i], dx = q[0] - p[0], dz = q[1] - p[1], L2 = dx * dx + dz * dz;
          const t = L2 > 1e-9 ? Math.max(0, Math.min(1, ((cx - p[0]) * dx + (cz - p[1]) * dz) / L2)) : 0;
          const inP = Math.hypot(p[0] - cx, p[1] - cz) < r, inQ = Math.hypot(q[0] - cx, q[1] - cz) < r;
          if (!inP && !inQ && Math.hypot(p[0] + dx * t - cx, p[1] + dz * t - cz) < r) {
            const a0 = Math.atan2(p[1] - cz, p[0] - cx), a1 = Math.atan2(q[1] - cz, q[0] - cx);
            let d = a1 - a0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
            const rr = r + 0.25;
            const arc = (dd) => { const n = Math.max(2, Math.ceil(Math.abs(dd) / (Math.PI / 6))), A = []; for (let k = 1; k < n; k++) { const a = a0 + (dd * k) / n; A.push([cx + Math.cos(a) * rr, cz + Math.sin(a) * rr]); } return A; };
            const A1 = arc(d), A2 = arc(d - Math.sign(d || 1) * 2 * Math.PI);
            const bad = (A) => A.filter((q2) => (bf ? bf(q2) : kBlocked(q2[0], q2[1], oi))).length;
            for (const q2 of bad(A2) < bad(A1) ? A2 : A1) out.push(q2);
          }
          out.push(q);
        }
        cur = out;
      };
      obs.forEach(round);
      // AVOID_TWICE_701 (הסריקה הכללית, 23.12.2026): העקיפות נוספו זו אחר זו - הכן, המוכני, הבור - ומי שעקף את הבור עבר אחריו בתוך רגלי המוכני (כשהמזבח באמצע
      // העזרה: הבור לפני המוכני, והשולחנות מצדו). לכן עוברים על שלושתם פעם שנייה; דרך שכבר פנויה אינה משתנה
      obs.slice(0, 3).forEach(round);
      return tableWay(cur);
    };
    // TABLE_WAY_702 (דיווח מאוצריא על 7.0.1: ״הכהן עולה על השולחנות״; נמדד: בהפשט העולה הכהן עבר על השולחן שב־49, ‎-44.5, כי הוא עומד צמוד לשולחן, והעקיפה - עיגול סביב
    // השולחן - דילגה על מי שמתחיל או מסיים בתוך העיגול): השולחן הוא מלבן, והדרך עוברת בפינות של השולחנות, בדרך הקצרה שאינה נוגעת באף אחד מהם (חצי רוחב הגוף ממנו).
    // מי שעומד צמוד לשולחן יוצא ממנו בלי לעבור עליו
    const TW = { list: null, map: new Map() };
    const tableWay = (pts) => {
      let TB = null; try { TB = fnc(SH.slaughterTables) ? SH.slaughterTables() : null; } catch (_) {}
      if (!TB || !TB.length || !pts || pts.length < 2) return pts;
      if (TW.list !== TB) { TW.list = TB; TW.map.clear(); }
      const M = 0.42, dist = (p, T) => Math.hypot(Math.max(Math.abs(p[0] - T[0]) - T[2], 0), Math.max(Math.abs(p[1] - T[1]) - T[3], 0));
      const cross = (p, q, T, m) => {   // האם הקטע עובר בתוך המלבן (מוגדל ב־m)
        let t0 = 0, t1 = 1; for (const k of [0, 1]) { const d = q[k] - p[k], lo = T[k] - T[2 + k] - m, hi = T[k] + T[2 + k] + m; if (Math.abs(d) < 1e-9) { if (p[k] <= lo || p[k] >= hi) return false; continue; } let a = (lo - p[k]) / d, b = (hi - p[k]) / d; if (a > b) { const c = a; a = b; b = c; } t0 = Math.max(t0, a); t1 = Math.min(t1, b); if (t0 >= t1 - 1e-6) return false; } return true;
      };
      const around = (p, q) => {
        const mg = TB.map((T) => { const d = Math.min(dist(p, T), dist(q, T)); return d <= 0.02 ? -1 : Math.min(M, d - 0.02); }), bad = (a, b) => TB.some((T, i) => mg[i] >= 0 && cross(a, b, T, mg[i]));
        if (!bad(p, q)) return [];
        const N = [p, q], e = M + 0.07; TB.forEach((T) => { for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const c = [T[0] + sx * (T[2] + e), T[1] + sz * (T[3] + e)]; if (!TB.some((V) => V !== T && dist(c, V) < M)) N.push(c); } });
        const D = N.map(() => Infinity), F = N.map(() => -1), done = N.map(() => false); D[0] = 0;
        for (;;) { let i = -1; for (let k = 0; k < N.length; k++) if (!done[k] && D[k] < Infinity && (i < 0 || D[k] < D[i])) i = k; if (i < 0 || i === 1) break; done[i] = true; for (let k = 1; k < N.length; k++) { if (done[k]) continue; const L = D[i] + Math.hypot(N[k][0] - N[i][0], N[k][1] - N[i][1]) + 0.05; if (L < D[k] - 1e-9 && !bad(N[i], N[k])) { D[k] = L; F[k] = i; } } }
        const W = []; for (let k = F[1]; k > 0; k = F[k]) W.unshift(N[k]); return W;
      };
      const out = [pts[0]];
      for (let i = 1; i < pts.length; i++) {
        let q = pts[i];
        if (i < pts.length - 1) for (const T of TB) if (dist(q, T) < M) { const ox = T[2] + M + 0.07 - Math.abs(q[0] - T[0]), oz = T[3] + M + 0.07 - Math.abs(q[1] - T[1]); q = ox < oz ? [q[0] + (q[0] < T[0] ? -ox : ox), q[1]] : [q[0], q[1] + (q[1] < T[1] ? -oz : oz)]; }   // פינה של דרך שנפלה על שולחן - אל צדו
        const p = out[out.length - 1], key = p[0].toFixed(2) + "," + p[1].toFixed(2) + ">" + q[0].toFixed(2) + "," + q[1].toFixed(2);
        let w = TW.map.get(key); if (w === undefined) { w = around(p, q); if (TW.map.size > 1500) TW.map.clear(); TW.map.set(key, w); }
        for (const c of w) out.push(c); out.push(q);
      }
      return out;
    };
    SH.kiyorAvoid = (pts) => avoidKiyor(pts);   // KIYOR_FIT_470: for the other demonstrations' walks (57-add208.js: the first fruits, the willows)
    // KIYOR_FIT_470 (the checks: in R. Yose HaGlili's reading one of the priests waiting on the ulam's steps - "magrefa" and on - stood in the
    // laver's machine): a place to stand that falls in the base's block or the machine's footing is moved out to their edge
    const kSpot = (p) => {
      const L = KLAY(); if (!L || !p) return p;
      for (const [cx, cz, r] of [[L.B[0], L.B[1], (L.plH || 1.6) * 1.42 + 0.3], [L.C[0], L.C[1], 1.75]]) {
        const d = Math.hypot(p[0] - cx, p[1] - cz);
        if (d < r) { const k = r / Math.max(d, 1e-3); return [cx + (p[0] - cx) * k, cz + (p[1] - cz) * k]; }
      }
      return p;
    };
    // LID_CLEAR_701 (הכרעת יוני, 24.12.2026: ״צריך להזיז״): מקום עמידה שנופל על מכסה בור הכיור, או על שפתו - אל אבני הרצפה שלידו
    const offLid = (p) => {
      const L = KLAY(); if (!L || !L.P || !(L.wellR > 0) || !p) return p;
      const d = Math.hypot(p[0] - L.P[0], p[1] - L.P[1]); if (d >= L.wellR + 0.3) return p;
      const k = (L.wellR + 0.45) / Math.max(d, 1e-3);
      return [L.P[0] + (p[0] - L.P[0]) * k, L.P[1] + (p[1] - L.P[1]) * k];
    };
    // WELL_SPOT_470 (the scan of 1.12.2026: in "machta" figure k waited at [37.6, 21] - a place drawn before the laver stood there, inside
    // its well's square stone in Tosafot Yom Tov's layout, 1.95 from the well's middle, and he stood over its mouth until he walked on in
    // "המגרפה"): a waiting place that falls within the well (avoidKiyor's own radius) is moved out to its edge. Only at this place - the
    // twelve at the spouts stand by design up to 3.4 from the well's middle (Tiferet Yisrael's layout), and stay as they are
    const kOutWell = (p) => {
      const L = KLAY(); if (!L || !L.P || !p) return p;
      const r = (L.W ? (L.W / 2) * Math.SQRT2 : (L.wellR || 2)) + 0.3, d = Math.hypot(p[0] - L.P[0], p[1] - L.P[1]);
      if (d >= r) return p;
      const k = (r + 0.15) / Math.max(d, 1e-3);
      return [L.P[0] + (p[0] - L.P[0]) * k, L.P[1] + (p[1] - L.P[1]) * k];
    };
    // PYRE_ROUND_800 (סריקת ההולכים, 30.12.2026): היורד מראש המזבח הלך בקו ישר אל ראש הכבש, ועבר בתוך גזרי המערכה הגדולה. עכשיו - סביב פינתה (לא מצפון־מערב: שם התפוח)
    const pyreRound = (p, q) => {
      const a = A(59.4, -2.9), b = A(64.5, 5.0), x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), z0 = Math.min(a[1], b[1]), z1 = Math.max(a[1], b[1]), m = 0.95;
      const ins = (t) => t[0] > x0 && t[0] < x1 && t[1] > z0 && t[1] < z1, hit = (u, v) => segBox(u, v, x0, x1, z0, z1);
      if (ins(p) || ins(q) || !hit(p, q)) return [p, q];
      const SE = [x1 + m, z1 + m], NE = [x1 + m, z0 - m], SW = [x0 - m, z1 + m]; let best = null, bl = Infinity;
      for (const c of [[SE], [SW], [NE], [NE, SE], [SE, NE], [SE, SW], [SW, SE], [NE, SE, SW], [SW, SE, NE]]) { const P = [p, ...c, q]; let l = 0, ok = true; for (let i = 1; i < P.length && ok; i++) { if (hit(P[i - 1], P[i])) ok = false; l += dist(P[i - 1], P[i]); } if (ok && l < bl) { bl = l; best = P; } }
      return best || [p, q];
    };
    const route = (p, q) => {
      const rp = regionOf(p[0], p[1]), rq = regionOf(q[0], q[1]);
      if (rp === rq && rp !== "courtN") return avoidKiyor(rp === "top" ? pyreRound(p, q) : [p, q]);
      const key = p[0].toFixed(1) + "," + p[1].toFixed(1) + ">" + q[0].toFixed(1) + "," + q[1].toFixed(1) + "@" + D + "@" + ((KLAY() || {}).key || "");
      const hit = W.routes.get(key);
      if (hit) return hit;
      const N = nodes(), dd = {}, prev = {}, done = new Set();
      // ALTAR_NORTH_701: הקטע הראשון והאחרון אינם עוברים דרך גוף המזבח
      // TABLES_LEG_701 (אותה סריקה): ולא דרך שני השולחנות (בעלי החצוצרות, בדרכם אל שולחן השיש, חתכו את פינת שולחן הכסף)
      const RT7 = SH.rampTables, tx7 = (RT7 ? RT7.marble[0] : 40) + (isYose() ? 2 : 0), tz7 = (RT7 ? (RT7.marble[1] + RT7.silver[1]) / 2 : 17.1) + (isYose() ? -4 : 0) + D;
      const off = (r) => r !== "top" && r !== "ramp", over = (a, b) => segBox(a, b, (isYose() ? 43.5 : 39.5) - 0.3, 71.6, D - 19.5, D + (isYose() ? 8.5 : 12.5)) || segBox(a, b, tx7 - 0.9, tx7 + 0.9, tz7 - 2.2, tz7 + 2.2);
      const legs = (r, ok, bad) => { const L7 = (REG_NODES[r] || ["CN"]).filter(ok); for (const lv of [0, 1]) { const g = off(r) ? L7.filter((n) => !bad(n, lv)) : L7; if (g.length) return g; } return L7; };   // מי שעומד על הדרך ליסוד עצמה - לפחות לא דרך ראשית הכבש
      const seeds = legs(rp, (n) => !blocked(p, N[n]) && !(off(rp) && over(p, N[n])), (n, lv) => tosLeg(p, N[n], lv));
      for (const n of seeds.length ? seeds : REG_NODES[rp] || ["CN"]) { dd[n] = dist(p, N[n]); prev[n] = null; }
      const adj = {};
      for (const [a, b] of EDGES) { (adj[a] = adj[a] || []).push(b); (adj[b] = adj[b] || []).push(a); }
      for (;;) {
        let u = null;
        for (const n in dd) if (!done.has(n) && (u === null || dd[n] < dd[u])) u = n;
        if (u === null) break;
        done.add(u);
        for (const v of adj[u] || []) { const c = dd[u] + dist(N[u], N[v]); if (dd[v] === undefined || c < dd[v]) { dd[v] = c; prev[v] = u; } }
      }
      let best = null, bc = Infinity;
      const ends = legs(rq, (n) => dd[n] !== undefined && !blocked(N[n], q) && !(off(rq) && over(N[n], q)), (n, lv) => tosLeg(N[n], q, lv));
      for (const n of ends.length ? ends : REG_NODES[rq] || ["CN"]) if (dd[n] !== undefined && dd[n] + dist(N[n], q) < bc) { bc = dd[n] + dist(N[n], q); best = n; }
      const out = [p];
      if (best) { const chain = []; for (let n = best; n; n = prev[n]) chain.unshift(N[n]); for (const c of chain) if (dist(c, out[out.length - 1]) > 0.4) out.push(c); }
      if (dist(q, out[out.length - 1]) > 0.05) out.push(q);
      for (let i = out.length - 1; i > 0; i--) if (regionOf(out[i][0], out[i][1]) === "top" && regionOf(out[i - 1][0], out[i - 1][1]) === "top") out.splice(i - 1, 2, ...pyreRound(out[i - 1], out[i]));   // PYRE_ROUND_800
      const out2 = avoidKiyor(out);   // KIYOR_PLACE_470
      W.routes.set(key, out2);
      return out2;
    };
    // a path: points [x, z] or [x, z, y-hint]; sampled every 1.2 amot, each sample's floor taken once
    const pathOf = (pts) => {
      const key = pts.map((p) => p[0].toFixed(2) + "," + p[1].toFixed(2) + (p[2] != null ? "," + p[2].toFixed(2) : "")).join(";");
      let P = W.paths.get(key);
      if (P) return P;
      const S = [];
      let s = 0;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        if (i === 0) { S.push({ x: a[0], z: a[1], h: a[2], s: 0, y: null }); continue; }
        const b = pts[i - 1], L = Math.hypot(a[0] - b[0], a[1] - b[1]), n = Math.max(1, Math.ceil(L / 1.2));
        for (let k = 1; k <= n; k++) {
          const u = k / n;
          S.push({ x: lerp(b[0], a[0], u), z: lerp(b[1], a[1], u), h: a[2] != null && b[2] != null ? lerp(b[2], a[2], u) : u === 1 ? a[2] : undefined, s: s + L * u, y: null });
        }
        s += L;
      }
      P = { S, len: s };
      W.paths.set(key, P);
      return P;
    };
    const yOf = (q) => (q.y == null ? (q.y = floorAt(q.x, q.z, q.h)) : q.y);
    const pathAt = (P, d) => {
      const S = P.S;
      if (S.length === 1) return { x: S[0].x, y: yOf(S[0]), z: S[0].z, yaw: null };
      d = clamp(d, 0, P.len);
      let i = 1;
      while (i < S.length - 1 && S[i].s < d) i++;
      const a = S[i - 1], b = S[i], u = b.s > a.s ? clamp((d - a.s) / (b.s - a.s), 0, 1) : 1;
      return { x: lerp(a.x, b.x, u), y: lerp(yOf(a), yOf(b), u), z: lerp(a.z, b.z, u), yaw: Math.atan2(b.x - a.x, b.z - a.z) };
    };
    // ---------------------------------------------------------------- the state of the world, from the night (resetState) by the stages (SC)
    const N = {};
    const S0 = {};   // where each figure stands when the current stage begins (a stage walks from there)
    const resetState = () => {
      for (const id in W.figs) {
        const f = W.figs[id];
        if (!f.st) f.st = {};
        Object.assign(f.st, { vis: false, x: 0, y: 0, z: 0, yaw: 0, pose: "stand", ph: 0, t: 0, tag: "", num: null, cloak: false, yFix: false });   // NIGHT_SIT_305: cloak
        if (!S0[id]) S0[id] = { vis: false, x: 0, z: 0, yaw: 0 };
      }
      W.lamb.st = { vis: false, x: 0, y: 0, z: 0, yaw: 0, pose: "stand", ph: 0 };
      for (const id in W.props) { const p = W.props[id]; if (!p.st) p.st = {}; Object.assign(p.st, { vis: false, fig: null, hand: "R", x: 0, y: 0, z: 0, ry: 0, rx: 0, sc: 1, alt: null, turn: 0 }); }
      Object.assign(N, { pskFill: 0, kupFill: 0, dump: 0, inn: 0 });   // DESHEN_OUT_700; INN_HOUSE_702
      N.knAim = null;   // KNIFE_ON_NECK_700
      N.pskHold = null;   // PSK_CHAINS_700
      Object.assign(N, { kidWater: 0, sleepers: 1, gate: 0, mukhni: 1, lamps: [1, 1, 1, 1, 1, 1, 1], tap: 1, l1: 0, l2: 0, gz: 0, glow: 0, ashGold: 1, coals: 0, flat: 1, pow: null, palmK: 0, palmWho: "k", palmM: null, bzK: 1, bzTip: 0, grain: null, smoke: 0,
        blood: { ne: 0, sw: 0, ys: 0 }, chelG: 0, roofs: false, roofsShut: false, torches: [0, 0], coalsS: 0, coalsG: 0, teniAsh: 0, kafLid: 1, mizrak: 0, mzTilt: 0, panOut: 0, panTip: 0, jugTilt: 0, slab: 0, slabKeys: 1, fx: [], night: 1, ltAimPts: null, ltAimU: -1,
        lanterns: 0, lantA: 0, joltN: 0, joltP: 0, cloakFire: 0, ltorchOut: 0, bzSalt: 0, saltR: 0 });   // NIGHT_WATCH_305 //   // NIGHT_COALS_304: night
      N.lamps.fill(1);
      N.cloakCloth = 1;   // CLOAK_S2
      N.lay = null;   // PYRE_LAID_800
      N.kiyorLit = 0; N.gazitLit = 0; N.noSanh = 0;   // KIYOR_LIGHT_S2, GAZIT_LIGHT_702, SANH_HOUR_800
      resetHung();
    };
    const resetHung = () => Object.assign(N, { hung: 0, flay: 0, hHead: 0, hFore: 0, hRH: 0, hShk: 0, hOpen: 0, hBrs: 0, hFlR: 0, hNck: 0, hFlL: 0, p6k: 1, p6i: 1, pv: {} });   // TAMID_HEFSHET_488; pv - PASS_LIMB_702
    const snap = () => { for (const id in W.figs) { const s = W.figs[id].st, o = S0[id]; o.vis = s.vis; o.x = s.x; o.z = s.z; o.yaw = s.yaw; } };
    // the script API of one stage at its second `tau` (every call does nothing before its own time)
    const API = (tau, id, prevId) => {
      const fig = (k) => W.figs[k], P = (k) => W.props[k];
      const a = {
        tau, prev: prevId,
        // CARRY_PACE_701: אותו שלב, d שניות אחר כך - כל מה שנקרא ממנו מתאחר ב־d (הזמנים שבתסריט נשארים כמו שהם)
        later(d) { const b = API(tau - d, id, prevId); b.fx = (name, t) => { N.fx.push([id, name, t + d]); }; return b; },
        from(k, fb) { const s = S0[k]; return s && s.vis ? [s.x, s.z] : fb; },
        seen(k) { return !!(S0[k] && S0[k].vis); },
        path(p, q) { return route(p, q); },
        // a walk along points between two times; at its end a pose and a facing
        walk(k, pts, t0, t1, o = {}) {
          if (tau < t0) return;
          const f = fig(k), Pth = pathOf(o.raw ? pts : avoidKiyor(pts, !/^dsh/.test(id))), T = Math.max(0.01, t1 - t0), u = clamp((tau - t0) / T, 0, 1);   // KIYOR_FIT_470: round the base and the machine
          const d = Pth.len * (u < 1 ? lerp(u, smooth(u), 0.35) : 1);
          const q = pathAt(Pth, d);
          Object.assign(f.st, { vis: true, x: q.x, y: q.y, z: q.z, yFix: false });
          if (q.yaw != null && u < 1) f.st.yaw = q.yaw;
          if (o.back && u < 1) f.st.yaw += Math.PI;   // BACK_OUT_702: ״כל שהשלים עבודה ונסתלק לו אינו יוצא ואחוריו להיכל אלא מהלך אחורנית מעט מעט״ (רמב״ם, בית הבחירה ז, ד) - פניו אל ההיכל, והוא פוסע לאחוריו
          if (u < 1) { const v = Pth.len / T; f.st.pose = o.hang ? "walkHang" : o.carry ? "walkCarry" : o.hold ? "walkHold" : "walk"; f.st.ph = v > 3.2 ? (tau - t0) * 14 : d * 4.5; }
          else { if (q.yaw != null) f.st.yaw = q.yaw; f.st.pose = o.end || "stand"; if (o.yaw != null) f.st.yaw = o.yaw; }
        },
        // to a point by the court's ways, from where the figure stood when the stage began (or o.from)
        go(k, q, t0, t1, o = {}) {
          q = kSpot(q);   // KIYOR_FIT_470
          const p = o.from || a.from(k, null);
          if (!p) { a.at(k, q[0], q[1], o.yaw, t0, o); return; }
          a.walk(k, route(p, q), t0, t1, o);
        },
        at(k, x, z, yaw, t = 0, o = {}) {
          if (tau < t) return;
          const f = fig(k);
          Object.assign(f.st, { vis: true, x, z, y: o.y != null ? o.y : floorAt(x, z, o.h), pose: o.pose || "stand", yFix: o.y != null }); if (o.ph != null) f.st.ph = o.ph;   // KNEEL_FIX_700: גובה שניתן במפורש (כריעה) - כמות שהוא
          if (yaw != null) f.st.yaw = yaw;
        },
        pose(k, p, t0, t1 = 1e9) { if (tau >= t0 && tau < t1) { const f = fig(k); f.st.pose = p; f.st.t = tau - t0; f.st.tl = t1 - tau; } },
        // BOW_KNEES_702: משתחווה. things - [[כלי, יד], ...]: כשידיו יורדות אל הרצפה הוא מניח שם את מה שבידו, וכשהוא קם הוא נוטל אותו
        bow(k, t0, t1, things) {
          a.pose(k, "prostrate", t0, t1); const K = SH.priestKit, DN = t1 - t0, on = t0 + Math.min(1.7, 0.44 * DN) * 0.78, off = t1 - Math.min(1.4, 0.38 * DN) * 0.78;
          if (!things || tau < on || !K || !K.bowDown) return;
          if (tau >= off) { for (const [p, hand] of things) a.hold(k, p, hand, off); return; }
          const q = fig(k).st, B = K.bowDown(0.78), FS = K.FS, sn = Math.sin(q.yaw), c = Math.cos(q.yaw), fw = (B.hand + 0.06) * FS;
          for (const [p, hand] of things) { const sd = (hand === "L" ? 1 : -1) * 0.72; a.put(p, q.x + sn * fw + c * sd, null, q.z + c * fw - sn * sd, on, q.yaw); }
        },
        // פסיעה קטנה בזמן שידיו עסוקות (work): מ־p0 אל p1, פניו yaw
        stepWork(k, p0, p1, yaw, fn, t0, t1) {
          if (tau < t0 || tau >= t1) return;
          const u = smooth(clamp((tau - t0) / (t1 - t0), 0, 1)), L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]); a.at(k, lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u), yaw, t0);
          a.work(k, (t) => Object.assign(fn(t), { ph: u * L * 4.5, in1: true, out1: true }), t0, t1);
        },
        // LAMPS_HANDS_219: at lamp i of the menorah from t0 to t1 - the hand on its side at its wick's mouth (applyFig, trimArm)
        trim(k, i, t0, t1) { if (tau >= t0 && tau < t1) { const f = fig(k); f.st.pose = "trim"; f.st.lamp = i; f.st.t = tau - t0; f.st.tl = t1 - tau; } },
        // WORK_HANDS_501: from t0 to t1 his hands at points of the world - fn(tau) -> { R: [x, y, z], L: [x, y, z], lean } (one of them may be
        // missing: that arm as he stands); applyFig, workArm
        work(k, fn, t0, t1) { if (tau >= t0 && tau < t1) { const f = fig(k); f.st.pose = "work"; f.st.wk = fn(tau); f.st.t = tau - t0; f.st.tl = t1 - tau; } },
        face(k, yaw, t) { if (tau >= t) fig(k).st.yaw = yaw; },
        hide(k, t = 0) { if (tau >= t) fig(k).st.vis = false; },
        // TAG_SRC_470 (the scan of 1.12.2026; the user's answer, 1.12.2026): the figures' tags carry no source brackets - as the labels on
        // the model, the sources are in the card: the stage's source list (TAMID_DATA stages.*.refs; עירובין קד., שו״ע אורח חיים קכח, יב and
        // תמיד ז, א added there for the three that were only in a tag); the 24 tags' words kept, their brackets taken out - where a bracket
        // also named the reading (״ואחרים מסדרין״ - the Tiferet Yisrael's; the third pile - Rabbi Yose's), the name stays in the words
        tag(k, text, t0 = 0, t1 = 1e9) { if (tau >= t0 && tau < t1) fig(k).st.tag = text; },
        num(k, n, text, t0, side, t1 = 1e9) { if (tau >= t0 && tau < t1) fig(k).st.num = [n, text, side, tau - t0]; },   // NUM_TAGS_800
        cloak(k, t0 = 0, t1 = 1e9) { if (tau >= t0 && tau < t1) fig(k).st.cloak = true; },   // NIGHT_SIT_305: wrapped in his cloak
        part(id, v, t) { if (tau >= t) N.pv[id] = v; },   // PASS_LIMB_702: "p4L" - החלק שביד שמאל של הזוג הרביעי
        alt(p, side, f, hand, t0, t1, both) { if (tau >= t0) { const st = P(p).st; st.alt = Object.assign({}, st.alt, { [side]: tau < t1 ? [f, hand, both] : null }); } },
        hold(k, p, hand, t, o) { if (tau >= t) Object.assign(P(p).st, { vis: true, fig: k, hand, belt: false, split: !!(o && o.split), two: (o && o.two) || null, turn: (o && o.turn) || 0 }); },
        // KNIFE_BELT_702 (M-113): מי שידיו נצרכות לדבר אחר תוחב את הסכין בחגורתו, ושולף אותה משם (עד כאן נעלמה מידו והופיעה בה). מקומה - בחירת מודל
        belt(k, p, t) { if (tau >= t) Object.assign(P(p).st, { vis: true, fig: k, hand: "R", belt: true, split: false, two: null, turn: 0 }); },   // HANDS_LIMBS_503: split - כל חלק בידו; two - בשתי הידיים; turn - HAND_TO_HAND_702
        // SET_DOWN_702 (הבדיקה של המסירה, 27.12.2026: הבזך והאימורים נפלו אמה וחצי ברגע אחד מן הידיים אל הכבש, וחזרו אליהן): מי שמניח דבר מתכופף, מוריד אותו בשתי ידיו עד
        // המקום ומרפה; ומי שנוטל - יורד אליו בידיים ריקות, אוחז ומרים. spot [x, y, z] - מקום תחתית הדבר; t - רגע ההרפיה (או האחיזה). המשכים - בחירת מודל
        setDown(k, id, spot, t, o = {}) { a.lower(k, id, spot, t - 1.05, t, true, o); a.lower(k, id, spot, t, t + 0.55, false, Object.assign({ rel: true }, o)); },
        pickUp(k, id, spot, t, o = {}) { a.lower(k, id, spot, t - 0.8, t, false, Object.assign({ down: true }, o)); a.lower(k, id, spot, t, t + 0.85, true, Object.assign({ up: true }, o)); },
        // PICK_PAIR_702 (״העברה מיד ליד... צריך בדיקה טובה״, 27.12.2026: מן הסריקה - האברים שעל הכבש ריחפו אמה וחצי אל ידי העומד זקוף): k מתכופף אל שני דברים שלפניו, אחד לכל יד, אוחז אותם
        // בשנייה t ומזדקף עמם. pr, pl - מקומם; ids - [של ימין, של שמאל]. הזמנים - בחירת מודל
        pickPair(k, ids, pr, pl, t) {
          const dn = 0.8, up = 0.7; if (tau < t - dn) return;
          if (tau >= t) { a.hold(k, ids[0], "R", t); a.hold(k, ids[1], "L", t); }
          if (tau >= t + up) return;
          const f = fig(k), q = f.st, y0 = floorAt(q.x, q.z), sn = Math.sin(q.yaw), c = Math.cos(q.yaw), hi = (sd) => [q.x + sn * 0.5 + c * sd * 0.3, y0 + f.A.sy - 0.62, q.z + c * 0.5 - sn * sd * 0.3], mx = (a0, b0, u) => [lerp(a0[0], b0[0], u), lerp(a0[1], b0[1], u), lerp(a0[2], b0[2], u)];
          if (tau < t) a.work(k, () => ({ R: pr, L: pl, lean: 0, stoop: 1, tIn: 0.72, out1: true }), t - dn, t);
          else { const u = smooth(clamp((tau - t) / up, 0, 1)); a.work(k, () => ({ R: mx(pr, hi(-1), u), L: mx(pl, hi(1), u), lean: 0, stoop: 1, in1: true, out1: true }), t, t + up); }
        },
        lower(k, id, spot, t0, t1, held, o) {
          if (tau < t0 || tau >= t1) return;
          const f = fig(k), md = TWO[id] || "side", rim = md === "rim", d = twoDim(id), q = f.st, fd = d.fw + (rim ? 0.2 : 0.24), yw = Math.atan2(spot[0] - q.x, spot[2] - q.z), sn = Math.sin(yw), c = Math.cos(yw);
          q.yaw = yw;
          const hi = [q.x + sn * fd, (q.yFix ? q.y : floorAt(q.x, q.z)) + f.A.sy - (rim ? 0.66 : 0.72), q.z + c * fd], lo = [spot[0], spot[1] + d.hy, spot[2]], u0 = clamp((tau - t0) / (t1 - t0), 0, 1), u = held ? smooth(o.up ? 1 - u0 : u0) : 1, p = [lerp(hi[0], lo[0], u), lerp(hi[1], lo[1], u), lerp(hi[2], lo[2], u)];
          a.work(k, () => ({ R: [p[0] - c * d.half, p[1], p[2] + sn * d.half], L: [p[0] + c * d.half, p[1], p[2] - sn * d.half], lean: 0, stoop: 1, in1: held || o.rel, out1: held || o.down, tIn: 0.7, tOut: 0.5 }), t0, t1);
        },
        // HAND_TO_HAND_702 (דיווח מאוצריא על 7.0.1, 27.12.2026: ״כשהבעלים מביא לכהן את העור או האימורים אינו מוסר מיד ליד, אלא ידי הכהן מגיעות עד גוף הבעלים, וכן ידי
        // הבעלים מגיעות עד גוף הכהן״): עד כאן עמדו שניהם אמה ורבע זה מזה, והדבר דילג מיד ליד. עכשיו gk, העומד ב־G, מושיט את id בשתי ידיו אל אמצע הדרך; rk, העומד ב־Q,
        // אוחז בצדו האחר; ובשנייה t הדבר אצלו, והוא מביא אותו אליו. המרחק ביניהם (a.handGap) - כאורך שתי זרועות מושטות. המרחקים והזמנים - בחירת מודל
        handTo(gk, rk, id, G, Q, t, o = {}) {
          const md = TWO[id] || o.two || "side", rim = md === "rim", d = twoDim(id), tg = t - (o.reach || 0.75), tb = t + 0.45, tr = t - 0.7, te = t + (o.draw || 0.8);
          if (tau < Math.min(tg, tr) || tau >= te) return;
          const yg = Math.atan2(Q[0] - G[0], Q[1] - G[1]), fd = d.fw + (rim ? 0.2 : 0.24), up = rim ? 0.66 : 0.72;
          const cen = (k, q, yaw) => [q[0] + Math.sin(yaw) * fd, floorAt(q[0], q[1], q[2]) + fig(k).A.sy - up, q[1] + Math.cos(yaw) * fd];   // (q[2] - גובה מפורש, מחוץ להר)
          const cg = cen(gk, G, yg), cr = cen(rk, Q, yg + Math.PI), M = [(G[0] + Q[0]) / 2, Math.min(cg[1], cr[1]) - 0.02, (G[1] + Q[1]) / 2], dl = rim ? 0.24 : Math.max(0.1, d.fw * 0.5);
          const at = (c, yaw, q) => { const cs = Math.cos(yaw), sn = Math.sin(yaw), h = rim ? Math.sqrt(Math.max(0.01, d.half * d.half - q * q)) : d.half;
            return { R: [c[0] - h * cs - q * sn, c[1], c[2] + h * sn - q * cs], L: [c[0] + h * cs - q * sn, c[1], c[2] - h * sn - q * cs], off: [q * sn, q * cs], grab: rim ? [q / d.half, h / d.half] : [0, 1], lean: 0 }; };
          const mix = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u), lerp(p[2], q[2], u)];
          if (tau >= tg && tau < tb) { const u = smooth(clamp((tau - tg) / (t - 0.12 - tg), 0, 1)); a.work(gk, () => ({ ...at(mix(cg, M, u), yg, dl * u), in1: true }), tg, tb); }
          if (tau >= tr) { const u = smooth(clamp((tau - t - 0.12) / (te - t - 0.12), 0, 1)); a.work(rk, () => ({ ...at(mix(M, cr, u), yg + Math.PI, dl * (1 - u)), out1: true }), tr, te); }
        },
        put(p, x, y, z, t, ry = 0, rx = 0) { if (tau >= t) Object.assign(P(p).st, { vis: true, fig: null, x, y: y == null ? floorAt(x, z) : y, z, ry, rx }); },
        putA(p, x, lz, t, ry = 0, y = null) { const q = A(x, lz); a.put(p, q[0], y, q[1], t, ry); },   // by the altar: (x, z) in its own frame
        // a thrown or tossed prop flying from where it is to a point between two times (an arc of height h)
        fly(p, to, t0, t1, h = 1) {
          if (tau < t0) return;
          const st = P(p).st;
          if (tau >= t1) { Object.assign(st, { vis: true, fig: null, x: to[0], y: to[1], z: to[2] }); return; }
          const from = st.fig ? gripWorld(st.fig, st.hand) : [st.x, st.y, st.z];
          const u = (tau - t0) / (t1 - t0);
          Object.assign(st, { vis: true, fig: null, x: lerp(from[0], to[0], u), y: lerp(from[1], to[1], u) + Math.sin(u * Math.PI) * h, z: lerp(from[2], to[2], u) });
        },
        gone(p, t) { if (tau >= t) P(p).st.vis = false; },
        scale(p, v, t = 0) { if (tau >= t) P(p).st.sc = v; },   // SCOOP_700: גודל של כלי מונח שמסומן userData.scalable (ערמות האפר)
        set(key, v, t) { if (tau >= t) N[key] = v; },
        ramp(key, v0, v1, t0, t1) { if (tau < t0) return; const u = clamp((tau - t0) / Math.max(0.01, t1 - t0), 0, 1); N[key] = lerp(v0, v1, smooth(u)); },
        lamp(i, v0, v1, t0, t1) { if (tau < t0) return; const u = clamp((tau - t0) / Math.max(0.01, t1 - t0), 0, 1); N.lamps[i] = lerp(v0, v1, u); },
        blood(k, t0, t1) { if (tau >= t0) N.blood[k] = clamp((tau - t0) / Math.max(0.01, t1 - t0), 0, 1); },
        lamb(x, z, yaw, t, pose = "stand") { if (tau >= t) Object.assign(W.lamb.st, { vis: true, x, z, y: floorAt(x, z), yaw, pose }); },
        lambWalk(pts, t0, t1, yawEnd) {
          if (tau < t0) return;
          const Pth = pathOf(pts), u = clamp((tau - t0) / Math.max(0.01, t1 - t0), 0, 1), q = pathAt(Pth, Pth.len * u);
          Object.assign(W.lamb.st, { vis: true, x: q.x, y: q.y, z: q.z, pose: u < 1 ? "walk" : "stand", ph: Pth.len * u * 7 });
          if (q.yaw != null) W.lamb.st.yaw = u < 1 || yawEnd == null ? q.yaw : yawEnd;
        },
        lambGone(t) { if (tau >= t) W.lamb.st.vis = false; },
        // TAMID_SHECHITA_488: the lamb's pluck / cut / sep / bleed (10-core.js LAMB_SHECHITA_488) from v0 to v1 between two times
        lambSet(key, v0, v1, t0, t1) { if (tau < t0) return; const u = clamp((tau - t0) / Math.max(0.01, t1 - t0), 0, 1); W.lamb.st[key] = lerp(v0, v1, smooth(u)); },
        fx(name, t) { N.fx.push([id, name, t]); },   // a sound at its second (play() sounds it when the clock passes it)
        roofs(t0 = 0, t1 = 1e9) { if (tau >= t0 && tau < t1) N.roofs = true; },
        // BARKAI_ROOF_701: רק בשלב שרץ עכשיו (שלב שכבר עבר מחושב שוב בכל תמונה, בסופו - tau גדול ממשכו - וכל מה שנקבע בו נשאר)
        roofsShut(t0 = 0, t1 = 1e9) { const sd = DATA.stages[id]; if (tau >= t0 && tau < t1 && (!sd || tau <= sd.dur)) N.roofsShut = true; }
      };
      return a;
    };
    const gripWorld = (k, hand) => {
      const f = W.figs[k], gp = (hand === "L" ? f.L : f.R).grip;
      f.g.updateMatrixWorld(true);
      const v = new Vector3();
      gp.getWorldPosition(v);
      return [v.x, v.y, v.z];
    };
    // the circle of a lottery (Rambam 4:1 "והן עומדין בהקפה"): `ids` on an arc round a centre, facing it; the arc leaves a gap at `gap`
    // (an angle; the officer stands there)
    const ringSpots = (ids, cx, cz, rx, rz, gap = -HP, open = 0.5) => ids.map((k, i) => {
      const an = gap + open + (i + 0.5) / ids.length * (Math.PI * 2 - 2 * open);
      const x = cx + Math.cos(an) * rx, z = cz + Math.sin(an) * rz;
      return [k, x, z, Math.atan2(cx - x, cz - z)];
    });
    // Beit HaMoked: the ring round the hearth (30-courts.js: the hearth at (-18, -67.5), its stones 2.4 round), each rising to the nearest
    // place; and the way round the hearth to the gate (a figure never walks through the fire)
    const MOKED_RING = (() => {
      const spots = ringSpots(LOT1, HC[0], HC[1], 4.3, 4.3).map((x) => x.slice(1)), used = new Set();   // MOKED_SHOWN_700: סביב המדורה כפי שהיא מוצגת
      return RISE.map((r) => { let b = -1, bd = 1e9; spots.forEach((x, j) => { const d = Math.hypot(x[0] - r[0], x[1] - r[1]); if (!used.has(j) && d < bd) { bd = d; b = j; } }); used.add(b); return spots[b]; });
    })();
    const byHearth = (p) => { const sd = p[0] < HC[0] ? -1 : 1, zN = HC[1] - 3.1, zS = HC[1] + 3.1; return p[1] < HC[1] ? [[HC[0] + sd * 3.6, zN], [HC[0] + sd * 3.6, zS]] : p[1] < zS ? [[HC[0] + sd * 3.6, zS]] : []; };   // MOKED_SHOWN_700
    // PAYIS_HOLY_603 (הכרעת יוני, 16.12.2026: ״פיס - תעביר לקודש״): הכהנים מתקבצים בחלק שבקודש שבתוך העזרה (z ‎-70..-56, ארבע עשרה אמות), ולכן
    // העיגול המוארך שלהם קצר יותר - 12.6 לאורך (14.8 עד עכשיו), כדי שלא יעבור את קו הכותל הצפוני ולא ייכנס בכותל הדרומי
    const GZB = ctx2.shared.payisDz != null ? 6.3 : 7.4;
    const GZX = 86.25, GZZ = -67 + GZD;   // PAYIS_PLACE_603   // GAZIT_PLACE_211: the middle of the hall's east half (60, -63.3 until 2.0.1 - where the hall stood before 1.9.5)
    const GZSH = (() => { const q = MKW(GZX, GZZ); return [q[0] - GZX, q[1] - GZZ]; })();   // GAZIT_SHOWN_800
    const gather = (a, ids, t0, t1) => {   // all into the hall of hewn stone, its holy half ("מקום הפייס"), round the officer (model choice: an
      // ellipse, the officer in its gap at the door's side)
      a.set("noSanh", 1, 0);   // SANH_HOUR_800
      // GAZIT_SHOWN_800 (יוני, 29.12.2026, 21:49: ״יש כהנים בקיר״): לשכת הגזית מוצגת עם כותל העזרה, שתי אמות וחצי צפונה מן המספרים שלה (WARP), והעיגול עמד במספרים עצמם:
      // הממונה ושניים שלידו מדרום לכותל, ועוד שניים בתוכו. מעתה כל העיגול מוזז כמו הלשכה, והמרחק מן הכותל הדרומי - שבע עשיריות האמה, כמו שנקבע
      for (const [k, x0, z0, yaw] of ringSpots(ids, GZX, GZZ, 2.25, GZB, HP, 0.42)) { const x = x0 + GZSH[0], z = z0 + GZSH[1];   // RING_NARROW_603 (יוני, 16.12.2026, 11: ״א״): חצי אמה צר יותר (2.5 עד עכשיו) - הכהנים המערביים עברו את הפס בשליש אמה אל צד החול; עכשיו כל העיגול ממזרח לפס, במרכז החלק שבקודש
          // PAYIS_HOLY_603: GZB (7.4 עד עכשיו)   // GAZIT_PLACE_211: the east half is ten by twenty-two, long north-south
        if (a.seen(k)) a.go(k, [x, z], t0, t1, { yaw });
        else a.at(k, x, z, yaw, t0);
      }
      { const mx = GZX + GZSH[0], mz = GZZ + GZB - 0.4 + GZSH[1]; if (a.seen("mem")) a.go("mem", [mx, mz], t0, t1, { yaw: Math.PI }); else a.at("mem", mx, mz, Math.PI, t0); }
    };
    // the lamps by the reading (45-vessels.js: index 0..6 along the row - north-south: 0 the southern, 3 the middle, 6 the northern;
    // east-west: 0 the western, 6 the eastern)
    const lampSets = () => (TM.lamps === "rashiMen"
      ? { five: [2, 3, 4, 5, 6], east: 1, west: 0, light: false }   // LAMP_WEST_700: the two western; the western = the outer one in the west (Rashi Menachot 98b); the others left unlit as in Rashi's reading (a model choice)
      : TM.lamps === "rashi"
      ? { five: [0, 1, 2, 3, 4], east: 6, west: 5, light: false }   // the two eastern by the door; the western = the second from the east
      : { five: [0, 1, 2, 5, 6], east: 4, west: 3, light: true });  // the middle (the western) and the one north of it (Tiferet Yisrael)
    const menorahWay = () => {   // the priest's way to the stone before the menorah, and his place on its top step
      const m = SH.menorah;
      if (!m || !fnc(m.at)) return { pre: [-40, 3.5], ap: [-39.6, 6.5], stand: [-37.6, 6.5], y: HEI + houseRise(-37) + 1.42, yaw: HP, kuz: [-38, 6.9], kuzY: HEI + houseRise(-37) + 0.94 };
      const M = m.MEN;
      return { pre: m.ew ? [M.x + 0.4, M.z - 3.6] : [M.x - 3.4, M.z - 3.1], ap: m.at(0, -2.3), stand: m.at(0, -0.62), y: m.FL + m.stoneTop, yaw: M.rot,
        kuz: m.at(0.36, -1.05), kuzY: m.FL + 2 * m.stoneStep };
    };
    const GA = () => SH.goldenAltar || { x: -32.25, z: 0, top: 25.9 };   // ALTAR_EAST_305
    const BOWSPOT = (p) => [GA().x + 5.0, p[1]];   // BOW_SPOT_209: where one bows in the heichal after his service at the golden altar - east of it
    // YOSE_24_603: הטבעת השנייה של העמודה המערבית מן הקרן הצפונית - מן הטבעות כפי שהן מוצגות (ringsLayout.spots: הסידור, ולרבי יוסי
    // הצפופות שבצפון); עד כאן קבוע [42, -30], ולרבי יוסי הטלה נעקד בתוך המזבח
    const RING2 = { get 0() { return ring2()[0]; }, get 1() { return ring2()[1]; }, *[Symbol.iterator]() { yield this[0]; yield this[1]; } };
    const ring2 = () => { const RL = SH.ringsLayout; if (!RL || typeof RL.spots !== "function") return [42, -30];
      const sp = RL.spots(), x0 = Math.min(...sp.map((q) => q[0])), col = sp.filter((q) => Math.abs(q[0] - x0) < 0.01).sort((p, q) => p[1] - q[1]); return col[1] || col[0]; };
    const toRing = (p) => Math.atan2(RING2[0] - p[0], RING2[1] - p[1]);   // NINE_FACE_800: אל הטבעת שבה שוחטים, במקומה בשיטה שנבחרה
    const RING2_OLD = [42, -30];   // Rambam 1:11 "על קרן צפונית מערבית של בית המטבחים על טבעת שניה" - model choice: the second ring of the western
    // column from that corner (40-altar.js: the rings at 42 + 4i, -18 - 6j; the north is -z)
    // ---------------------------------------------------------------- THE STAGES (each its own words in TAMID_DATA, by its id)
    const SC = {};
    // MAARACHOT2_211: where the unconsumed limbs lie (the altar's frame): on the old fire, at the altar's east side ("לצדדי המזבח"), on the new pyre
    const OLDL = { fire: [[61.0, 3.3, 0.0], [62.6, 3.35, 2.2], [60.4, 3.3, 3.1]], side: [[66.2, 0.25, -2.4], [66.3, 0.25, -0.6], [66.2, 0.25, 1.2]], back: [[61.3, 3.5, -0.9], [62.5, 3.55, 1.4], [61.1, 3.5, 2.7]] };
    const oldAt = (where, i) => { const p = OLDL[where][i]; return V3(p[0], TOP + p[1], p[2]); };
    // ---------------------------------------------------------------- NIGHT_WATCH_305: the night's watch and Gevini's call
    // (the user, 19.11.2026 21:24: "5. להוסיף את איש הר הבית, כולל שומר ישן וכו', תוסיף אח"כ את גביני צועק (את הצעקה תדגים בתנועות גוף
    // עם יד על הפה וכד', והמלל בכתובית)... את בן בבי שמכה אותם (תעשה אחד ער ואחד ישן - ובישן הכאה)"; 23:26: "2. כתפא"י", "3. ב"; 23:49:
    // "שלום עליך - א"). Every figure walks the chel on its own floor (y 0: hintY gives the court's there), between the court's wall
    // (z -74.25, x -96.75) and the soreg (z -80, x -100). The places of the posts, the lanterns and the ways - model choices.
    // CHEL_FLOOR_503 (הסריקה 12.2026, ב2 2–3; הודעת החנות על בן בבי): ״y 0״ היה גובה החיל לפני שנבנו שתים עשרה מעלותיו (CHEL_RING_420) -
    // השומרים ישבו ועמדו שלוש אמות ויותר בתוך האבן, ובן בבי הלך בתוכה. עכשיו כל אחד על פני הרצפה שתחתיו, הנמצאת מלמעלה
    // (רשימת הרצפות של ההליכה (SH.floorY) אינה מחזיקה את פני החיל - היא ענתה שם 0; קרן העין עצמה למטה, על מה שנראה)
    const chRay = new Raycaster(), chO = new Vector3(), chD = new Vector3(0, -1, 0);
    // CHY_CACHE_700 (יוני, 20.12.2026 21:51: ״הדגמת עבודת הבוקר נתקעת ברמה לא נורמלית!!״; 22:04: ״זה לא אטי, זה פשוט נתקע!״): הפרופיל
    // הראה שכ־95% מזמן החישוב של כל תמונה, בכל שלב של ההדגמה, הלכו לכאן: ״העולם הוא פונקציה של הרגע״ - כל תמונה משחזרת את שלב
    // הלילה (SC.ihb), ובו ON_CHEL מוצא את רצפת החיל בכל חצי אמה של דרכי השומרים ובן בבי (INNER_FLIGHT_603, 15.12) - כ־300 קרניים
    // בכל תמונה דרך כל המודל. ברתמת הבדיקה: כ־650 מ״ש לתמונה (בבנייה של 14.12 - כ־220). רצפת החיל אינה זזה: כל נקודה נמדדת פעם
    // אחת, ונשמרת (במאית אמה)
    const chMemo = new Map();
    const CHY = (x, z) => {
      const key = Math.round(x * 100) + "," + Math.round(z * 100);
      const got = chMemo.get(key);
      if (got !== undefined) return got;
      const y = CHY0(x, z);
      chMemo.set(key, y);
      return y;
    };
    // CHEL_FAST_800 (יוני, 29.12.2026: ״עבודת הבוקר נתקע בערך 20 שני׳ מהלחיצה״): שלוש מאות הקרניים האלה עברו על כל המודל, קרן קרן - שניות. עכשיו: רשימה אחת של מה שמוצג, וכל קרן
    // שואלת רק את מי שבמשבצת שלה (SH.rayHold, SH.rayFirst - DOWN_GRID_800). אותם גבהים
    const chSeen = { t: -1e9, L: null }, hold = (f) => (fnc(SH.rayHold) ? SH.rayHold(f) : f());
    const chList = () => {
      const now = performance.now(); if (chSeen.L && now - chSeen.t < 3000) return chSeen.L;
      const L = [], walk = (o) => { if (o.visible === false || (W && o === W.group)) return; if (o.isMesh) L.push(o); for (const c of o.children) walk(c); };
      for (const c of ctx2.root.children) walk(c); chSeen.L = L; chSeen.t = now; return L;
    };
    const CHY0 = (x, z) => {
      try {
        chRay.set(chO.set(x, 20, z), chD); chRay.near = 0; chRay.far = 30; chRay.camera = ctx2.camera;
        if (fnc(SH.rayFirst)) { const h = SH.rayFirst(chRay, chList(), (q) => q.point.y < 19); if (h) return h.point.y; }
        else {
        const hs = chRay.intersectObjects(ctx2.root.children, true);
        for (const h of hs) { let o = h.object, ok = o.visible && !o.isSprite && !o.isLine && !o.isPoints; for (let q = o; ok && q; q = q.parent) if (q.visible === false || (W && q === W.group)) ok = false; if (ok && h.point.y < 19) return h.point.y; }
        }
      } catch (_) {}
      const y = fnc(SH.floorYH) ? SH.floorYH(x, 20, z) : NaN; return isFinite(y) ? y : 3.1;
    };
    SH.__chelY = CHY;
    // INNER_FLIGHT_603: נקודה כל חצי אמה - ההולך דורך על כל מדרגה; עד עכשיו רק בנקודות שנכתבו, וביניהן עלה וירד באלכסון, באוויר
    const ON_CHEL = (pts) => hold(() => { const out = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[i + 1]; out.push([a[0], a[1], 1000 + CHY(a[0], a[1])]); if (!b) break; const n = Math.floor(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.5); for (let k = 1; k < n; k++) { const x = a[0] + (b[0] - a[0]) * k / n, z = a[1] + (b[1] - a[1]) * k / n; out.push([x, z, 1000 + CHY(x, z)]); } } return out; });
    // WEST_GUARD_700 (יוני, 21.12.2026: ״דופק על הקיר?!״ - בן בבי): השומר שאחורי בית הכפורת ישב בתוך הבסיס שבמערב העזרה - פני
    // הבסיס כאן ב־x -98.5, והוא ב־97.7- - ולא נראה; ובן בבי, שעמד מחוץ לבסיס, הכה בקיר. עכשיו השומר בחיל, שמונה וחצי עשיריות אמה
    // מפני הבסיס (x -99.35), ובן בבי ממערב לו
    // NIGHT_SHOWN_700 (יוני, 21.12.2026 06:31: ״סוף סוף עבודת הבוקר לא נתקע, אבל נעלם הקטע של השריפה של הבגדים״): כמו בבית המוקד
    // (MOKED_SHOWN_700) - הכתלים, והמשטחים וגרמי המדרגות שלפני השערים (CHEL_STEPS_420), מוצגים שתי אמות וחצי החוצה (WARP_487), ומקומות
    // הלילה נשארו במספרים שלהם: השומר שבשער הניצוץ ישב בגומחה שבין המשטח לגרם, צמוד לבנוי, והכסות נפלה לרגלי הבנוי, חציה בתוכו;
    // המשטח שממערב לו הסתיר מן המבט את השומר ואת האש; איש הר הבית, כשבא אל שולי הכסות, עלה על ראש המשטח (13.5 אמות); והפנסים עמדו
    // בתוך הבנוי. עכשיו כל מקומות הלילה שנקבעו לפני ההזזה - השומרים, האבנים, הפנסים, דרכי איש הר הבית ובן בבי והמבטים - במקום שבו
    // הם מוצגים (MKW), כמו שתוכננו: השומר שתי אמות ושבע עשיריות לפני הבנוי, והדרך באמצע החיל. מה שנקבע כבר במקום המוצג נשאר:
    // השומר שאחורי בית הכפורת ושתי הנקודות שלפניו (WEST_GUARD_700) והמבטים אליו
    const NWP = { gk: MKW(-41.6, -75.9), gn: MKW(-71.6, -75.8), gc: MKW(-97.9, -76.0), gp: [-99.35, 0.0], cloak: MKW(-70.4, -76.2) }; //   // (the cloak falls on his east side, before the stone - NIGHT_SIT_305)
    const faceTo = (from, to) => Math.atan2(to[0] - from[0], to[1] - from[1]);
    const upAt = (p, yaw) => [p[0] + 0.62 * Math.sin(yaw), p[1] + 0.62 * Math.cos(yaw)];   // NIGHT_SIT_305: where he stands up (SIT.step before the stone)
    const NIGHT_FIGS = ["ihb", "bbv", "gk", "gn", "gc", "gp"];
    SC.ihb = (a) => {
      const GM = TM.shalom === "gemara";   // the row "״שלום עליך״": the guard says it (the Gemara, Tamid 27b; the Rambam) - or the officer (the Mishnah)
      a.set("lanterns", 1, 0);
      a.set("lantA", 1, 0);
      a.at("gc", NWP.gc[0], NWP.gc[1], -2.36, 0, { y: CHY(NWP.gc[0], NWP.gc[1]) });   // the north-west corner's guard, awake, at his post all night
      // NIGHT_SIT_305: the guards on their stones - the gate of the offering's awake, the gate of the spark's and the one behind the
      // house of the kaporet asleep, wrapped in their cloaks
      a.at("gk", NWP.gk[0], NWP.gk[1], Math.PI, 0, { y: CHY(NWP.gk[0], NWP.gk[1]), pose: "sit" });
      a.at("gn", NWP.gn[0], NWP.gn[1], Math.PI, 0, { y: CHY(NWP.gn[0], NWP.gn[1]), pose: "doze" });
      a.cloak("gn", 0, 21.0);   // CLOAK_S2: on him until he throws it (16.4 until now)
      a.at("gp", NWP.gp[0], NWP.gp[1], -HP, 0, { y: CHY(NWP.gp[0], NWP.gp[1]), pose: "doze" });
      a.cloak("gp", 0);
      // ---- Ish Har HaBayit (Middot 1:2): along the north chel, westward
      const p0 = MKW(-36.5, -78.0), p1 = MKW(-40.4, -78.0), p2 = MKW(-69.8, -77.9), p3 = MKW(-70.6, -77.3);   // NIGHT_SHOWN_700: במקום המוצג
      a.hold("ihb", "stick", "R", 0);
      a.at("ihb", p0[0], p0[1], -HP, 0, { y: CHY(p0[0], p0[1]) });
      a.walk("ihb", ON_CHEL([p0, p1]), 0.8, 2.6, { yaw: faceTo(p1, NWP.gk) });
      a.tag("ihb", "איש הר הבית", 0.6, 26);
      // the guard of the gate of the offering is awake: he sees him by the lantern's light and rises (Tiferet Yisrael: "כדי שכשהשומר ער,
      // יראה להשר ויקום לפניו")
      a.face("gk", faceTo(NWP.gk, p1), 2.4);
      a.pose("gk", "situp", 2.4, 3.3);
      const gkU = upAt(NWP.gk, faceTo(NWP.gk, p1));
      a.at("gk", gkU[0], gkU[1], faceTo(NWP.gk, p1), 3.3, { y: CHY(gkU[0], gkU[1]) });
      if (GM) { a.pose("gk", "hail", 3.6, 5.6); a.tag("gk", "״איש הר הבית, שלום עליך״", 3.6, 6.2); }
      a.walk("ihb", ON_CHEL([p1, MKW(-55, -78.2), p2]), 6.4, 11.2, { yaw: faceTo(p2, NWP.gn) });
      a.face("gk", Math.PI, 7.5);
      // the guard of the gate of the spark sleeps: he does not rise
      if (!GM) { a.pose("ihb", "hail", 12.0, 13.8); a.tag("ihb", "״שלום עליך״", 12.0, 14.2); }
      a.walk("ihb", ON_CHEL([p2, p3]), 14.4, 14.9, { yaw: faceTo(p3, NWP.gn) });
      a.pose("ihb", "strike", 14.9, 16.3);
      a.fx("strike", 15.25); a.fx("strike", 15.95);
      a.ramp("joltN", 1, 0, 15.25, 15.65); a.ramp("joltN", 1, 0, 15.95, 16.35);
      // CLOAK_S2 (fix-s2, 23.11.2026 - the user, of the morning's night: "שריפת כסותו — הכוונה הבגד שעליו, כדי להעיר אותו!"; Middot 1:2,
      // 89:3: "ורשות היה לו לשרף את כסותו... קול בן לוי לוקה ובגדיו נשרפין, שישן לו על משמרו"): the blows do not wake him;
      // the officer takes the torch from the lantern and sets a small flame to the hem of the cloak while it is still on him, and only
      // then he wakes and leaps up, throws the cloak from him to the ground, where it burns a little and dies down. No harm to the body:
      // the flame only at the hem, small, and the cloak off him at once. (Until now he woke at the blows, his cloak fell, and the
      // officer burned it on the ground.) The flame's size, the timing and where it falls - model choices
      const pl = MKW(-73.0, -75.9), LT1 = MKW(-73.6, -75.0);   // NIGHT_SHOWN_700: לפני הפנס שבשער הניצוץ (LANT[1]), במקומם המוצג
      a.walk("ihb", ON_CHEL([p3, pl]), 16.6, 17.6, { yaw: faceTo(pl, LT1) });
      a.pose("ihb", "reachL", 17.6, 18.2);
      a.set("ltorchOut", 1, 18.0);
      a.hold("ihb", "ltorch", "L", 18.0);
      const pc = MKW(-72.9, -76.25);   // NIGHT_SHOWN_700   // by his west side, the face to the hem of his cloak - TORCH_AIM_441: truly west of him now (it was [-71.05, -77.0], EAST of him: the torch crossed his lap to the hem, its flame hidden in it)
      const hq = MKW(-71.95, -75.7), hem = [hq[0], CHY(hq[0], hq[1]) + 0.78, hq[1]];   // the cloak's hem at his west side, by the seat (he sits facing north: yaw PI)   // NIGHT_SHOWN_700: במקום המוצג, ומעל הרצפה שם
      // TORCH_AIM_441: where the torch's stick points - ahead of him and up while he carries it (out of the lantern, to the hem, and back), down
      // to the hem itself while he sets it alight (the flame touches it)
      // (the point 0.2 before the hem, on his side: the torch's flame just outside the cloak, against it - not hidden inside it)
      const hl = Math.hypot(pc[0] - hem[0], pc[1] - hem[2]) || 1, hemO = [hem[0] + (pc[0] - hem[0]) / hl * 0.2, hem[1], hem[2] + (pc[1] - hem[2]) / hl * 0.2];
      a.set("ltAimPts", ["fwd", hemO, "fwd"], 18.0);
      a.set("ltAimU", 0, 18.0);
      a.ramp("ltAimU", 0, 1, 19.2, 19.6);
      a.ramp("ltAimU", 1, 2, 21.0, 21.5);
      a.walk("ihb", ON_CHEL([pl, pc]), 18.3, 19.1, { yaw: faceTo(pc, [hem[0], hem[2]]) });
      a.pose("ihb", "lowerL", 19.2, 20.4);
      a.set("cloakCloth", 0, 19.5);
      a.put("cloakN", hem[0], hem[1], hem[2], 19.5, 0.5);
      a.ramp("cloakFire", 0, 0.24, 19.6, 20.2);   // a small flame at the hem
      a.fx("ignite", 19.6);
      // now he wakes - the cloak still on him - and leaps up, throwing it from him
      a.face("gn", faceTo(NWP.gn, p3), 20.5);
      a.pose("gn", "wake", 20.5, 21.5);
      a.set("cloakCloth", 1, 21.0);
      // NIGHT_SHOWN_700: הכסות נופלת לפני האבן, בצד מזרח (NWP.cloak), על הרצפה שם - עד כאן נפלה תשע עשיריות אמה מערבה וחצי אמה דרומה
      // משם, אל תחתית האבן עצמה, והאבן עמדה עליה; והאש שעליה גדולה מעט (0.8 ולא 0.5), שתיראה - ״ובגדיו נשרפין״ (מידות א, ב)
      const CLK = [NWP.cloak[0], NWP.cloak[1]];
      a.fly("cloakN", [CLK[0], CHY(CLK[0], CLK[1]) + 0.02, CLK[1]], 21.0, 21.6, 0.5);
      a.ramp("cloakFire", 0.24, 0.8, 21.6, 22.4);   // NIGHT_SHOWN_700 (0.5 עד כאן)
      const gnU = upAt(NWP.gn, faceTo(NWP.gn, p3));
      a.at("gn", gnU[0], gnU[1], faceTo(NWP.gn, p3), 21.5, { y: CHY(gnU[0], gnU[1]) });
      // GN_CLEAR_700 (בדיקת המיקומים): הלך אל [-72.6, -76.6] - צמוד לפינת המשטח שלפני השער, ופניו אל הפינה. NIGHT_SHOWN_700: הנקודה
      // שתוכננה, במקום המוצג - שתי אמות ושש עשיריות לפני המשטח, ופניו אל הכסות שעל הארץ
      const GN2 = MKW(-72.6, -76.6);
      a.walk("gn", ON_CHEL([gnU, GN2]), 21.6, 22.4, { yaw: faceTo(GN2, CLK) });
      // the torch back to the lantern
      a.fx("torch", 21.2);
      a.walk("ihb", ON_CHEL([pc, pl]), 21.2, 22.0, { yaw: faceTo(pl, LT1) });
      a.pose("ihb", "reachL", 22.0, 22.5);
      a.gone("ltorch", 22.3);
      a.set("ltorchOut", 0, 22.3);
      a.ramp("cloakFire", 0.8, 0.3, 23, 26);   // NIGHT_SHOWN_700 (0.5 אל 0.25 עד כאן)
      // ---- Ben Bavi (Shekalim 5:1 "בן בבי על הפקיע"; the Yachin there: "והיה הוא או אנשיו חוזרים על המשמורת בלילה"): by the west
      a.set("lantA", 2, 26.0);
      const b0 = MKW(-91.0, -78.2), b1 = MKW(-99.2, -78.4), b2 = [-100.7, -2.6], b3 = [-100.6, -1.1];   // NIGHT_SHOWN_700: b0, b1 במקום המוצג   // WEST_GUARD_700: b2, b3 ממערב לשומר (עד כאן [-99.1, -2.2], [-98.9, -0.9])   // INNER_FLIGHT_603: אל השומר שבאמצע
      a.hold("bbv", "pakia", "R", 26.0);
      a.at("bbv", b0[0], b0[1], -HP, 26.0, { y: CHY(b0[0], b0[1]) });
      a.tag("bbv", "בן בבי — על הפקיע", 26.0, 46);
      a.walk("bbv", ON_CHEL([b0, b1]), 26.4, 28.6, { yaw: faceTo(b1, NWP.gc) });
      a.face("gc", faceTo(NWP.gc, b1), 27.8);
      // WEST_ROUND_701 (הסריקה הכללית, 23.12.2026 - בדיקת קפיצות הגובה): לפני השער המערבי עומדים בחיל משטח ושני גרמי מדרגות (13.5 אמות; כפי שהם מוצגים -
      // מ־x ‎-98.5 עד ‎-103.2, מ־z ‎-37 עד ‎-3), והדרך עברה עליהם: בן בבי עלה בשלוש שניות אל ראש המשטח וירד. עכשיו הוא עובר ממערב להם, באמצע מה שנשאר
      // פנוי בחיל (עד הסורג, x ‎-108.5), ומשם אל השומר
      a.walk("bbv", ON_CHEL([b1, MKW(-99.2, -60), [-105.7, -41], [-105.7, -1.8], b2]), 30.0, 36.6, { yaw: faceTo(b2, NWP.gp) });   // NIGHT_SHOWN_700: באמצע החיל המערבי כפי שהוא מוצג (עד כאן שש עשיריות אמה מן הכותל, ליד מעקה הגרמים)
      a.face("gc", -2.36, 31.0);
      a.walk("bbv", ON_CHEL([b2, b3]), 37.6, 38.1, { yaw: faceTo(b3, NWP.gp) });
      a.pose("bbv", "strike", 38.1, 39.5);
      a.fx("strike", 38.45); a.fx("strike", 39.15);
      a.ramp("joltP", 1, 0, 38.45, 38.85); a.ramp("joltP", 1, 0, 39.15, 39.55);
      a.face("gp", faceTo(NWP.gp, b3), 39.6);
      a.pose("gp", "wake", 39.6, 40.6);
      const gpU = upAt(NWP.gp, faceTo(NWP.gp, b3));
      a.at("gp", gpU[0], gpU[1], faceTo(NWP.gp, b3), 40.6, { y: CHY(gpU[0], gpU[1]) });
    };
    // Gevini the herald (the Bartenura on Tamid 3:8: "כהן ששמו גביני, שהיה מכריז בכל בוקר בבית המקדש"; the Yachin there: "מכריז בכל
    // בוקר בהר הבית לפני שער בית המוקד הסגור" - on the landing, as in the officers' layer, GEVINI_211): up the flight, his hands about
    // his mouth; first to the gate (the priests within), then to the chel (the Levites and Israel) - model choice. The officer stands
    // at the gate from the stage before (Tamid 1:2 "פעמים שהוא בא מקריאת הגבר, או סמוך לו מלפניו או מלאחריו").
    SC.gevini = (a) => {
      a.roofs();
      const gv = MKP([-15.5, -88.9]);   // MOKED_NORTH_503   // MOKED_SHOWN_700
      a.walk("gev", [[3.0, -88.65], [-11.5, -88.65], [-12.6, -88.75]].map(MKP).concat([[gv[0], gv[1], 13.5]]), 0.2, 3.0, { yaw: 0 });
      a.tag("gev", "גביני — הכרוז", 0.2, 14);
      a.pose("gev", "call", 3.3, 13.4);
      [[6.2, 0.8], [6.35, 1.6], [6.5, 2.4], [6.65, Math.PI]].forEach(([t, y]) => a.face("gev", y, t));
    };
    SC.moked = (a) => {
      a.roofs();
      for (let i = 0; i < 3; i++) { const q = oldAt("fire", i); a.put("old" + (i + 1), q[0], q[1], q[2], 0, i * 1.1); }   // MAARACHOT2_211
      // NIGHT_WATCH_305: the officers of the watch gone; the lanterns' light at the flight and its landing
      for (const k of ["ihb", "bbv"]) a.hide(k, 0);
      for (const pr of ["cloakN", "stick", "pakia", "ltorch"]) a.gone(pr, 0);
      a.set("lantA", 3, 0);
      // SOREG_IN_800 (יוני, 29.12.2026, 21:10, עם תמונה: ״מדלג מעל הסורג״): הוא התחיל ב־x 8 - בדיוק על צלעו המזרחית של הסורג שסביב בית המוקד, וירד מראשו. עכשיו הוא בא מבחוץ ונכנס בפתח
      // הסורג שכנגד המעלות (x 3.5, 20-mount.js MOKED_NORTH_503), ומשם אל המעלות
      a.walk("mem", [[3.5, -101.2], [3.5, -93.5], [1.8, -88.9], [-12, -88.65], [-13.2, -89.4], [-18, -89.4, 13.5]].map(MKP), 0.4, 9.6, { yaw: 0 });   // MOKED_SHOWN_700   // MOKED_NORTH_503   // NIGHT_WATCH_305: 2..12 until 3.0.4 (CAMK.moked) //   // MOKED_KNOCK_215: on the landing, clear of the leaf ajar   // CHEL_211: across the chel and up the flight along the house's north face
    };
    // the first lot: Abaye's order - in Beit HaMoked round the hearth; the Rambam's - the first and the second together, in the hall of
    // hewn stone, after the search (6:1)
    SC.lot1 = (a) => {
      a.roofs();
      if (a.prev === "moked" || a.prev === "gevini") {   // NIGHT_WATCH_305: after Gevini's call too
        // MOKED_KNOCK_215: on the landing before the gate (z -79.8..-77.5, 13.5 high) - until 2.0.14 at z -80.5, beyond its edge, so the
        // officer stood on the ground below it and walked in through the landing's stone; the gate opens (CHEL_GATE_215)
        { const q = MKW(-18, -89.4); a.at("mem", q[0], q[1], 0, 0, { h: 13.5 }); }   // MOKED_SHOWN_700
        a.pose("mem", "knock", 0.5, 3);
        a.fx("knock", 0.6);
        a.fx("door", 1.7);   // SOUND_211: "והם פתחו לו"
        a.ramp("chelG", 0, 1, 1.7, 2.6);
        a.set("sleepers", 0, 2.2);
        LOT1.forEach((k, i) => {
          const sp = MOKED_RING[i], yaw = Math.atan2(HC[0] - sp[0], HC[1] - sp[1]);   // MOKED_SHOWN_700
          { const r0 = riseOf(i); a.at(k, r0[0], r0[1], yaw, 2.2, { h: i < 4 ? riseH(i) : F }); }
          // LOT1_RING_211: the ring's spot is [x, z, yaw] - given whole as a path point, its yaw was read as the floor's height, and the
          // ten sank under the floor when they reached the ring (so it was in 2.0.1 as published, found 15.11.2026 while the wider
          // house was checked)
          a.walk(k, [riseOf(i), [sp[0], sp[1]]], 2.6 + i * 0.12, 5.4 + i * 0.12, { yaw });
        });
        a.walk("mem", [[-18, -89.4, 13.5], [-18, -84.4], [-18, -72.2]].map(MKP), 3, 6.5, { yaw: 0 });   // MOKED_SHOWN_700
        for (const k of LOT1) a.pose(k, "fingers", 8, 13);
        a.pose("mem", "point", 8.5, 12.5);
        a.tag("t", "זכה בתרומת הדשן", 13);
        return;
      }
      a.set("gazitLit", 1, 0); a.set("gazitLit", 0, durOf(DATA.stages.lot1, "rambam") + 0.5);   // NUM_TAGS_800
      gather(a, ALLP(), 0, 6.5);
      for (const k of ALLP()) a.pose(k, "fingers", 7, 11);
      a.pose("mem", "point", 7.5, 11);
      a.tag("t", "זכה בתרומת הדשן", 11.5);
      R13().forEach((k, i) => a.num(k, i + 1, ROLE[k], 12 + i * 0.45, i < 6 ? 1 : -1));
    };
    // the search with torches (1:3): the officer opens the wicket, all come out after him, two groups go round the court - one by the east,
    // one by the west (behind the house and along the south) - and meet at the chamber of the chavitin's makers by the Nikanor gate (model
    // choice: the lanes; the walk is quick). In the Rambam's order the stage begins with the knock and the waking (6:1).
    // KLI_SHIR_211: they meet before the chavitin chamber's door (through the court's east wall at z 24, the bar shura broken there) - the
    // ends were at x 92.4, inside the wall's thickness (x 91..96), and the third of the east group stood on the bar shura (x 90..91)
    // NANASIN_CLEAR_701 (הסריקה הכללית, 23.12.2026 - הבדיקה של קירות בהליכה מהירה): הכת שמקיפה דרך המזרח הלכה לאורך הכותל הצפוני בשלושה
    // נתיבים (z ‎-51.2 עד ‎-50.6, ועוד 0.7 ו־1.4 צפונה) - והנתיב הצפוני עבר בתוך שורת העמודים הננסין שבבית המטבחיים (z ‎-52.5; העמוד מ־‎-53.02
    // עד ‎-51.98, והאונקליות עד ‎-51.73), והאמצעי באונקליות. עכשיו, אחרי קצה מעלות האולם (x 36.6, z ‎-50.4), הדרך יורדת 1.5 אמות דרומה (z ‎-49.7),
    // והנתיב הצפוני עובר שש עשיריות אמה מדרום לאונקליות. שולחנות השיש (z ‎-45.25 עד ‎-40.75) רחוקים ממנה
    // SCAN_702 (M-015): לשכת עושי חביתין מוצגת כשתי אמות וחצי מזרחה מן המספרים שכאן (WARP), והדמויות עמדו ממערב לפתחה - והעין שבתוך הלשכה ראתה רק תוויות. עכשיו - לפני הפתח המוצג:
    // הכת שבאה מן המזרח (ומגיעה ראשונה) במזרחו, והכת שבאה מן המערב במערבו, ופניהם אלו אל אלו
    const CVX = MKW(88.5, 18.7)[0];
    const EAST = [[-14, -52.4], [36, -51.2], [40.5, -49.7], [62, -49.7], [74.5, -47], [75.4, -20], [75.4, 14.4], [CVX + 0.9, 16.2]];   // (SMALL_ROOMS_487: the end x 86.6 and 89.0 - before the door's middle, x 88.5; 85.0 and 87.4 until 4.8.6)   // CHAMBERS_EAST_N2: the lane x 74.5..75.4 and the end before the door in the chamber's north wall (z 19.5)
    const WEST = [[-22, -52.4], [-80, -52.4], [-88.4, -44], [-88.4, 44], [-80, 53.6], [16, 53.6], [44.5, 54.2],   // PLATFORM_215: z 53.6 (52.2 until 2.0.14 - the third, 1.4 inside, walked in the ulam's platform)
      [66, 54.2], [73, 46], [75.4, 28], [75.4, 14.8], [CVX - 1.3, 16.2]];   // PATROL_END_700: 88.5 (89.0 עד כאן)
    SC.patrol = (a) => {
      const night = a.prev === "moked" || a.prev === "gevini";   // (the Rambam's order; NIGHT_WATCH_305)
      a.roofs(0, 9);
      let t0 = 1;
      const start = {};
      if (night) {
        { const q = MKW(-18, -89.4); a.at("mem", q[0], q[1], 0, 0, { h: 13.5 }); }   // MOKED_KNOCK_215   // MOKED_SHOWN_700
        a.pose("mem", "knock", 0.5, 2.6);
        a.fx("knock", 0.6);
        a.fx("door", 1.7);   // SOUND_211: "והם פתחו לו"
        a.ramp("chelG", 0, 1, 1.7, 2.6);   // CHEL_GATE_215
        a.set("sleepers", 0, 2.4);
        LOT1.forEach((k, i) => { const r0 = riseOf(i); a.at(k, r0[0], r0[1], Math.PI, 2.4, { h: i < 4 ? riseH(i) : F }); start[k] = r0; });
      } else LOT1.forEach((k) => { start[k] = a.from(k, MKP([-18, -64])); });   // MOKED_SHOWN_700
      // KEY_SLAB_211 (stage ב; the user, 14.11.2026 22:22): first to the marble tablet - he lifts it by its ring and takes the key from the
      // chain under it ("נטל את המפתח" - Tamid 1:3; "מתחת הטבלא של שיש" - Melechet Shlomo there; Middot 1:9), puts the tablet back, and
      // then to the wicket. He stands north of the tablet, facing south (model choice)
      const SL = SH.mokedSlab, sp = MKP(SL ? [SL.x, SL.z - 1.25] : [-20, -71.75]);   // MOKED_SHOWN_700: הטבלה כפי שהיא מוצגת
      if (night) a.walk("mem", [...[[-18, -89.4, 13.5], [-18, -84.4]].map(MKP), sp], 2.8, 4.4, { yaw: 0 });
      else a.walk("mem", [a.from("mem", MKP([-18, -72.2])), sp], 1, 1.8, { yaw: 0 });
      const ts = night ? 4.6 : 2;
      a.pose("mem", "scoop", ts, ts + 2.6);
      a.ramp("slab", 0, 1, ts + 0.3, ts + 1.1);
      a.set("slabKeys", 0, ts + 1.5);
      a.hold("mem", "keys", "R", ts + 1.5);
      a.ramp("slab", 1, 0, ts + 1.8, ts + 2.5);
      a.fx("door", ts + 2.4);   // SOUND_211: the tablet back in its place
      a.tag("mem", "מגביה את טבלת השיש בטבעת — המפתחות תחתיה", ts, ts + 3);
      t0 = ts + 2.8;
      const mp = sp;
      a.walk("mem", [mp, ...byHearth(mp), MKP([-18, -59.6])], t0, t0 + 1.4, { hold: true, yaw: 0 });   // MOKED_SHOWN_700
      a.pose("mem", "knock", t0 + 1.4, t0 + 2.6);   // the key in the wicket
      a.tag("mem", "״נטל את המפתח ופתח את הפשפש״", t0 + 1.2, t0 + 4.2);   // KEYS_211: Tamid 1:3 (88:4), as a caption
      a.fx("door", t0 + 2.3); a.fx("torch", t0 + 3.4); a.fx("torch", 13); a.fx("torch", 21);   // SOUND_211: "ופתח את הפשפש"; the torches
      a.walk("mem", [[-18, -59.6], [-18, -55.3], [-18.6, -53.2]].map(MKP), t0 + 2.6, t0 + 4, { yaw: Math.PI });   // MOKED_SHOWN_700
      a.gone("keys", t0 + 4.2);   // KEY_SLAB_211 (model choice: kept in his clothes)
      const E = ["b1", "s5", "s6"], Wg = ["b3", "s7", "s8"], stay = ["t", "b2", "b4", "s1"];
      a.hold("b1", "torch1", "R", 0);
      a.hold("b3", "torch2", "R", 0);
      a.set("torches", [1, 1], 0);
      // PATROL_END_700 (בדיקת המיקומים, 21.12.2026 - יוני: ״תבדוק הכל! כי זו הדגמה שבנויה על מיקומים שזזו מלא״): שתי הכתות נפגשות בעזרת ישראל,
      // לפני לשכת עושי חביתין (x 85 עד 89.6 - בין המעלה שבשולי הדוכן לבין הכותל הנמוך). עד כאן השלישי בכל כת עמד 0.9 אמה הצידה ממי שלפניו:
      // ממזרח (s6) - על המעלה (x 84.8), שקוע בה אמה; וממערב (s8) - בתוך הכותל הנמוך (x 90.8). עכשיו בסוף הדרך כל כת בטור אחד, אמה ושתי עשיריות זה אחר זה
      // (הדרך עצמה כמו שהיתה - כל אחד בנתיב משלו, 0.9 הצידה ו־0.7 אחורה; רק נקודת הסוף בטור)
      // LUL_STAIRS_701 (הסריקה הכללית, 23.12.2026 - הבדיקה של קירות בהליכה מהירה): הכת שמקיפה דרך המערב עברה מאחורי הבית בקו ישר (x ‎-88.4,
      // ‎-87.5, ‎-86.6) - דרך המעלות שעולות מן העזרה אל הלול שאחורי בית הכפורת (LUL_STEPS_603, מ־16.12.2026: רגלן ב־x ‎-89 כפי שהן מוצגות,
      // רוחבן ארבע) ודרך מעקות הנחושת שלהן: כל אחד עלה על שתיים עד חמש מעלות וירד. עכשיו הם עוקפים את רגל המעלות ממערב, בטור, אמה עד
      // שתי אמות ממנה (בין רגל המעלות לכותל המערבי של העזרה שבע אמות)
      const lulRound = (pts, i) => {
        const L = SH.lulStairs; if (!L) return pts;
        let d = 0; try { d = MKW(L.x1, 0)[0] - L.x1; } catch (_) { d = 0; }
        const foot = L.x0 + d, top = L.x1 + d, hw = L.hw, res = [];
        for (let j = 0; j < pts.length; j++) {
          const b = pts[j], q = j ? pts[j - 1] : null;
          if (q && Math.abs(q[0] - b[0]) < 0.5 && q[0] > foot - 0.9 && q[0] < top + 0.6 && Math.min(q[1], b[1]) < -hw - 4.2 && Math.max(q[1], b[1]) > hw + 4.2) {
            const sg = b[1] > q[1] ? 1 : -1, xd = foot - 2.2 + 0.6 * i;
            res.push([q[0], -sg * (hw + 4)], [xd, -sg * (hw + 1.4)], [xd, sg * (hw + 1.4)], [q[0], sg * (hw + 4)]);
          }
          res.push(b);
        }
        return res;
      };
      const out = (k, i, list, t1, t2, side) => a.walk(k, [start[k], ...byHearth(start[k]), MKP([-18 + side * 0.6, -59.6]), MKP([-18 + side * 0.6, -55.4]), [-18 + side * 0.6, -53.7],   /* WAYS_800: קודם אל מחוץ לשער, ורק אחר כך פונים - הפונים מערבה עברו דרך קצה הדלת הפתוחה */ ...lulRound(list.map(([x, z], j) => j === list.length - 1 ? [x - 0.2 * i * side, z - 1.2 * i] : [x + (i ? -0.9 * i * side : 0), z - 0.7 * i]), i)], t1, t2, { yaw: -side * HP });
      E.forEach((k, i) => out(k, i, EAST, t0 + 3 + i * 0.4, 24.6 + i * 0.4, 1));
      Wg.forEach((k, i) => out(k, i, WEST, t0 + 3.2 + i * 0.4, 27 + i * 0.4, -1));
      stay.forEach((k, i) => a.walk(k, [start[k], ...byHearth(start[k]), MKP([-18, -59.6]), MKP([-18, -55.4]), [-18.2, -53.6], [-21.4 + i * 1.6, -51.8 + (i % 2) * 0.8]], t0 + 4 + i * 0.4, t0 + 7.5 + i * 0.4, { yaw: Math.PI }));   // MOKED_SHOWN_700
      for (const k of [...E, ...Wg]) a.pose(k, "greet", 28.5, 31.5);
      // SHALOM_211 (stage ב, point 20; the user: "מוחשי יותר"): "הגיעו אלו ואלו, אמרו שלום, הכל שלום" (Tamid 1:3) - the words as captions
      a.tag("b1", "״שלום״", 28.6, 35);
      a.tag("b3", "״הכל שלום״", 29.6, 36.5);
      a.roofs(26, 1e9);   // CHAV_IN_420: the chambers' roofs open for the eye inside
      a.at("cv", CVX - 0.2, 18.7, Math.PI, 31);   // CHAV_DOOR_503 (הסריקה 12.2026, ב2 6: ״עושי חביתין בתוך עמוד״): z 18.7 - לפני הפתח, בעזרת ישראל; ב־20.5 עמד בתוך כנף הדלת, הפתוחה פנימה   // (SMALL_ROOMS_487: x 88.5, the door's middle - 87 until 4.8.6)   // "העמידו עושי חבתים לעשות חבתים" (CHAMBERS_EAST_N2: in the door of the chamber, in the court of Israel - the door in its north wall, x 87, z 19.5; his face north, to those who come; KLI_SHIR_211: x 96.7, z 24 until now)
      a.tag("cv", "עושי חביתין", 31);
      a.set("torches", [0, 0], 33.6);
      a.gone("torch1", 33.6); a.gone("torch2", 33.6);
    };
    // KIYOR_A2 / KIDDUSH_A2 (fix-a2; the user's decisions 58, 82, 38): the winner turns Ben Katin's wheel and the arm raises the laver
    // out of the well onto its base (the Mefaresh, Tamid 28b, 2105:153); then he sanctifies at a spout: he opens its tap, puts his right
    // hand on his right foot and his left hand on his left foot, bows and sanctifies all four at once - Zevachim 19b (130:754) "מניח ידו
    // הימנית על גבי רגלו הימנית, וידו השמאלית על גבי רגלו השמאלית, ומקדש"; the Rambam, Biat HaMikdash 5:16 (340:93) "ושוחה ומקדש"; and the
    // water goes down to the floor. Until now (KIDDUSH_FOOT_213) the right foot raised under the stream, then the left.
    const KIY = () => (fnc(SH.kiyorInfo) ? SH.kiyorInfo() : { R: 2, x: 22, z: 54.7, foot: F + 1.3, spouts: [] });
    KID.spotAt = (i, out = 1.75) => { const I = KIY(), o = I.spouts[i] || { a: -HP }, r = I.R + out; return { p: [I.x + Math.sin(o.a) * r, I.z + Math.cos(o.a) * r], yaw: o.a + Math.PI }; };
    // KIDDUSH_FLAT_A2: where he stands for the palms on the feet - sideways to the spout, the laver at his left: the stream comes out of
    // the spout and falls in an arc (KID.waterAt) past his left side, under his bowed body, onto the backs of his hands on his feet; his
    // hands' middle d amot out from the spout's mouth (until now he faced the laver - bowed so, his body was under the stream). Model choice
    // SPOUT_211_K (fix-k, 23.11.2026 - decision 211: the mouths come down to 1.5 over the floor, 40-altar.js; the coordinator: "תתאים גם את
    // מיקום הכהן כך שיעמוד מתחת לזרם"): the water leaves the low mouth level and falls KID_DX out onto his hands; it comes to him from his
    // FRONT-LEFT (KID_PH from his face), not from his left: stooping as a man stoops (KIDDUSH_CROUCH_K) his shoulders and head are over his
    // hands, and from the side or behind the jet passes through his left arm or the kutonet - measured over all sides and distances
    // (both readings, "tk" and "ryose"): from 45 degrees and 2.0 out its axis keeps 0.059 / 0.051 from him (the stream's own half-breadth
    // 0.03). Until now he stood sideways, the laver at his left, his hands 0.9 out. Model choice
    const KID_PH = Math.PI / 4, KID_DX = 2.0;
    KID.flatSpot = (i, d = KID_DX) => {
      const I = KIY(), o = I.spouts[i] || { a: -HP, p: [I.x, F, I.z - I.R] }, ua = [Math.sin(o.a), Math.cos(o.a)];
      const rh = Math.hypot(o.p[0] - I.x, o.p[2] - I.z) + d, yaw = o.a + Math.PI - KID_PH, fw = [Math.sin(yaw), Math.cos(yaw)], hz = (SH.priestKit && SH.priestKit.kidHZ) || 0.29;
      const P = [I.x + ua[0] * rh - fw[0] * hz, I.z + ua[1] * rh - fw[1] * hz];
      // STEPS_KIYOR_503 (הערות יוני 12.2026, ב2 44; הסריקה 48: לתפארת ישראל, הכיור באמצע המעלות, ושלושה מן הכהנים עמדו על רצפת העזרה שמתחת
      // לקצה המעלות): כשהכיור על מעלות האולם (x 17.5..39.5, |z| עד 50), מי שמקומו יוצא מן המעלות מתקרב אל הכיור עד שהוא עליהן - ידיו קרובות
      // יותר אל הדד (עד 0.9 במקום 2.0), והזרם הולך אחר ידיו (KID.waterAt)
      // KID_FLOOR_700 (יוני, 20.12.2026, על הקידוש בתחילת הוצאת הדשן: ״הקידוש... הוא בתוך הזה״): הכלל הזה נועד לכיור שעומד על המעלות
      // (תפארת ישראל), אבל נבדק רק לפי x - וגם הכיור שבמקומו הרגיל (״tyt״: הבסיס על רצפת העזרה, x 36.55..39.77, למרגלות המעלות שנגמרות
      // ב־36.5) נחשב ״על המעלות״. כל מי שמקומו ממזרח ל־39.3 נדחק אל הבסיס - בשלב התפוח, בהוצאת הדשן ובשנים עשר שבמזרח: הגוף הכפוף נכנס
      // בבסיס עד שש עשיריות אמה, והראש נגע בו. עכשיו - רק כשהבסיס עצמו על המעלות (רצפת הבור שלו, hP, גבוהה מרצפת העזרה)
      const KL = KLAY(), onSteps = !!(KL && KL.hP > F + 0.2);
      if (onSteps && d > 0.95 && I.x > 17.5 && I.x < 39.5 && Math.abs(I.z) < 50 && (Math.abs(P[1]) > 49.4 || P[0] > 39.3 || P[0] < 17.7)) return KID.flatSpot(i, Math.max(0.9, d - 0.25));
      if (onSteps && I.x > 17.5 && I.x < 39.5 && Math.abs(I.z) < 50) { P[1] = Math.max(-49.4, Math.min(49.4, P[1])); P[0] = Math.max(17.7, Math.min(39.3, P[0])); }   // (ואם בכל זאת - בשפת המעלות)
      return { p: P, yaw };
    };
    // west of the drum's handles (40-altar.js: until 4.6.2 the post x 17.4, z 58.05, the handles at x 16.05 - the spot [15.15, 57.15]);
    // KIYOR_PLACE_470: by the machine wherever it stands (ctx2.shared.kiyorLayout.C)
    const wheelSpot = () => { const M = SH.mukhni; if (M && fnc(M.crankSpot) && KLAY()) { const q = M.crankSpot(); return [q[0], q[2]]; } const L = KLAY(); return L ? [L.C[0] - 2.25, L.C[1] - 0.9] : [15.15, 57.15]; };   // CRANK_702: על בסיס המכונה, ליד הידית
    // PAN_TOS_701 (הכרעת יוני, 24.12.2026, 228: ״ב״): בכבשים של התוספות הזווית שבין הכבש הגדול למזבח סגורה - הכבש השלישי ממערב לה - והכהן קפץ מעליו אליה ובחזרה.
    // בשיטה הזאת המחתה מונחת מחוץ לכבשים הקטנים, בזווית שבין צדם המערבי למזבח, בין הדרך ליסוד לשולחנות; והוא בא אליה ויוצא ממנה על הרצפה, מדרום
    // המקומות נמדדו (24.12.2026, מפת גבהים ליד הכבשים בכל שיטה; A0 - בלי העתקה): במזבח שבמשנה - בין הדרך ליסוד לשלחן השיש. במזבח של רבי יוסי הזווית במקום אחר
    // (הדרך ליסוד בסופה ארבע אמות מזרחה), ושם יש רווח גדול יותר. ובמעלות האולם של תפארת ישראל, במזבח שבמשנה, אין שם אלא רצועה של אמה והשולחנות עומדים בה -
    // המחתה מדרום להם, אצל הדרך ליסוד, והכהן ממזרח לה. way ו־out - הנתיב הצר שבין הבור, האיצטבאות והמוכני לבין הדרך ליסוד
    const panAt = () => {
      if (!(SH.ramps && SH.ramps.tosafot)) return { at: A(46.4, 14.1), ry: Math.PI, st: A(45.3, 15.3), yaw: Math.PI * 0.8, way: null, out: [] };
      if (isYose()) return { at: A0(42.95, 10.4), ry: Math.PI, st: A0(42.8, 12.05), yaw: Math.PI * 0.98, way: [A0(43.75, 25), A0(43.8, 18.5), A0(43.5, 15.4)], out: [A0(43.5, 15.4), A0(43.8, 18.5), A0(43.75, 25)] };
      // (הדרך היוצאת - קו אחד, מקביל לשפת הדרך ליסוד - x 39.13 ועוד 0.283 לכל אמה דרומה מ־12.6 - ורחוק ממנה שישים ושתיים מאיות האמה; ואחר כך בין שתי שורות האיצטבאות)
      if (SH.ulamSteps && SH.ulamSteps.mode === "tiferet") return { at: A0(39.2, 20.1), ry: -HP, st: A0(40.75, 20.0), yaw: -HP, way: [A0(41.22, 24.6), A0(41.2, 22.4), A0(40.95, 21.2)], out: [A0(40.95, 21.2), A0(41.2, 22.4), A0(41.22, 24.6), A0(41.6, 30)] };
      return { at: A0(39.45, 15.1), ry: Math.PI, st: A0(39.65, 16.7), yaw: Math.PI * 1.04, way: [A0(41.22, 24.6), A0(41.2, 22.4), A0(41.09, 21.8), A0(40.3, 19.0)], out: [A0(40.3, 19.0), A0(41.09, 21.8), A0(41.2, 22.4), A0(41.22, 24.6), A0(41.6, 30)] };
    };
    SC.kiyor = (a) => {
      { const P7 = panAt(); a.put("machtaS", P7.at[0], null, P7.at[1], 0, P7.ry); }   // "והרי המחתה נתונה במקצוע בין הכבש למזבח, במערבו של כבש"
      const WHEEL_SPOT = wheelSpot();
      const CRK7 = SH.mukhni && fnc(SH.mukhni.crankSpot) && KLAY() ? SH.mukhni.crankSpot() : null;
      a.go("t", WHEEL_SPOT, 0, CRK7 ? 9.0 : 9.4, { yaw: HP });   // PACE_215: round the house and the altar
      if (CRK7) { a.walk("t", [kSpot(WHEEL_SPOT), WHEEL_SPOT], 9.0, 9.4, { raw: true, yaw: HP }); a.at("t", CRK7[0], CRK7[2], HP, 9.4, { y: CRK7[1] }); }   // CRANK_702: צעד אחד, אל בסיס המכונה (kSpot מרחיק ממנה כל מקום עמידה)
      a.ramp("mukhni", 1, 0, 9.8, 14);
      // CRANK_702: שתי ידיו בידית, והיא מוליכה אותן (עד כאן עמד במרחק שתי אמות ממנה, וידיו באוויר)
      if (SH.mukhni && fnc(SH.mukhni.crankAt)) a.work("t", () => { const h = SH.mukhni.crankAt((SH.mukhni.END || 5.6) * N.mukhni); return { R: [h[0], h[1], h[2] + 0.1], L: [h[0], h[1], h[2] - 0.1], stoop: true, fwd: -0.03, top: 0.75, bend: 0.05, grab: [1, 0], tIn: 0.3 }; }, 9.5, 14.3); else a.pose("t", "carry", 9.6, 14.2);
      a.fx("mukhni", 10.6);
      const W8 = KID.flatSpot(6);                   // the spout on the laver's west side (40-altar.js: spout 6 at 270 degrees) - KIDDUSH_FLAT_A2
      a.walk("t", avoidKiyor([WHEEL_SPOT, W8.p]), 14.4, 15.6, { yaw: W8.yaw });   // KIYOR_PLACE_470: round the base and the machine
      a.pose("t", "kiddush", 15.8, 19.6);
      a.set("kidWater", 1, 16.4); a.set("kidWater", 0, 19.0);
      a.fx("water", 16.4);   // SOUND_211
      if (TM.kidd === "ryose") {
        // KIDD_HELP_T_441 (the user 25.11.2026: "קידוש - ר' יוסי לא רואים כהן מסייע"): in Rabbi Yose b. R. Yehuda's reading the first one too -
        // his hands one on the other over his feet, one foot on the other - is held by a fellow ("וחבירו מסייעו", Zevachim 19b): b1, at his side
        // away from the laver, his face to him, his hands on his side and back (as at the twelve). Where he comes from - model choice
        // KIDD_HELP_501 (יוני, 10.12.2026: ״הכהן המסייע עומד הפוך... הוא עומד לכיוון המצלמה״): at his right, level with his waist, his face
        // and his bow straight to him (across his facing), his hands on his bowed back
        const side = [W8.p[0] - Math.cos(W8.yaw) * 0.7 + Math.sin(W8.yaw) * 0.15, W8.p[1] + Math.sin(W8.yaw) * 0.7 + Math.cos(W8.yaw) * 0.15];
        a.go("b1", side, 9.0, 15.2, { yaw: W8.yaw + Math.PI / 2 });
        a.pose("b1", "support", 15.8, 19.6);
        a.tag("t", "מסובב את הגלגל ומעלה את הכיור", 9.6, 14.6); a.tag("t", "מקדש — ״מניח שתי ידיו זו על גב זו, ועל גבי שתי רגליו זו על גבי זו״", 15.0, 19.6);   // SCAN_702 (A-051)
        a.tag("b1", "״וחבירו מסייעו״ — לרבי יוסי ברבי יהודה", 15.8, 19.6);
      } else { a.tag("t", "מסובב את הגלגל ומעלה את הכיור", 9.6, 14.6); a.tag("t", "שוחה ומקדש — יד ימין על רגל ימין, ויד שמאל על רגל שמאל", 15.0, 19.6); }   // SCAN_702 (A-051): כל מעשה ותוויתו (עד כאן תווית אחת ארוכה לשניהם, לרוחב כל התמונה, על הגלגל ועל הכיור)
    };
    // KIYOR_A2 (the user's decision 83): THE TWELVE AT ONCE - "כדי שיהיו שנים עשר אחיו הכהנים העסוקין בתמיד מקדשין ידיהן ורגליהן בבת
    // אחת. תנא: שחרית במילואו — מקדש ידיו ורגליו מן העליון" (Yoma 37a, 107:888): s1 at the upper spout, s2..s12 at the eleven. In R. Yose
    // b. R. Yehuda's reading his fellow (b1) stands by s1 and helps him ("וחבירו מסייעו", 130:755). Who stands where - model choices.
    SC.kiyor12 = (a) => {
      for (let i = 0; i < 12; i++) {
        const k = "s" + (i + 1), q = KID.flatSpot(i);   // KIDDUSH_FLAT_A2 (KID.spotAt(i, 1.55 / 1.75) - facing the laver - until now)
        a.go(k, q.p, 0.2 + i * 0.15, 7 + i * 0.15, { yaw: q.yaw });
        a.pose(k, "kiddush", 8.6 + (i % 3) * 0.1, 15.4);
      }
      a.set("kidWater", 12, 9.2); a.set("kidWater", 0, 15);
      a.fx("water", 9.2);
      if (TM.kidd === "ryose") {
        // KIDDUSH_RYOSE_A2: "וחבירו מסייעו" (Zevachim 19b, 130:755) - the one at the upper spout (s1), standing on one foot, is held by
        // a fellow (b1): at his right (away from the laver), his face to him, his hands on his side and back. KIDDUSH_HELP1_A2 (the user's
        // decision 120 b, via the coordinator: "חבר אחד בלבד, אצל הכהן שבדד העליון. שאר האחד עשר מקדשים בלי חבר מצויר") - until now a
        // fellow for each of the twelve. Who he is and where he stands - model choices
        {
          // KIDD_HELP_501 (יוני, 10.12.2026: ״הכהן המסייע עומד הפוך במקום שפניו והכיפוף יהיו לכיון הכהן הוא עומד לכיוון המצלמה״): until now
          // at his right and a little behind, his face to the feet of the one he held - from the eye he stood beyond him, his face to it.
          // Now at his right, level with his waist, his face and his bow straight to him (across his facing), his hands on his bowed back
          const q = KID.flatSpot(0), side = [q.p[0] - Math.cos(q.yaw) * 0.7 + Math.sin(q.yaw) * 0.15, q.p[1] + Math.sin(q.yaw) * 0.7 + Math.cos(q.yaw) * 0.15];
          a.go("b1", side, 0.4, 7.6, { yaw: q.yaw + Math.PI / 2 });
          a.pose("b1", "support", 8.4, 15.4);
        }
        a.tag("b1", "״וחבירו מסייעו״ — לרבי יוסי ברבי יהודה", 8.6, 15.4);
        a.tag("s4", "״מניח שתי ידיו זו על גב זו, ועל גבי שתי רגליו זו על גבי זו״", 8.6, 15.4);
      }
      a.tag("s1", "מן הדד העליון — ״שחרית במילואו מקדש ידיו ורגליו מן העליון״", 8.6, 15.4);
      a.tag("s6", "שנים עשר כהנים מקדשים בבת אחת", 8.6, 15.4);
    };
    SC.terumah = (a) => {
      const P7 = panAt(), pan = P7.st;
      // (raw: הנתיב הצר נכתב נקודה אחר נקודה, בין אבן הבור לדרך ליסוד - בלי העקיפה, שמוציאה כל נקודה אל מחוץ לעיגול שסביב אבן הבור; היא חלה רק על הדרך עד אליו וממנו והלאה)
      if (P7.way) a.walk("t", [...avoidKiyor(a.path(a.from("t", pan), P7.way[0]), true), ...P7.way.slice(1), pan], 0, 4.2, { yaw: P7.yaw, raw: true }); else a.go("t", pan, 0, 4.2, { yaw: P7.yaw });
      a.hold("t", "machtaS", "R", 4.4);
      if (P7.way) { a.ramp("panOut", 0, 1, 4.6, 5.0); a.ramp("panOut", 1, 0, 6.6, 7.1); }   // PAN_OUT_701: בנתיב הצר המחתה ישר לפניו, ולא אל הכבש שלשמאלו
      // EAST_UP_211 (the refuter, R-12): "בכל יום כהנים עולים במזרחו של כבש ויורדין במערבו" (Yoma 4:5; 55:35) - every ascent of the
      // demonstration runs on the ramp's EAST half (x 58..61; its middle 55.5) and every descent on the west half. Until this fix the
      // ascents ran on the west half too - against the very rule that the new arrows on the ramp teach. From the fire-pan (west of the
      // ramp) he walks down to the ramp's foot, across it, and up its east side.
      // CIRCUIT_304 (the user, 19.11.2026 19:24, of the Mishnah Zevachim 6:3 - 130:2152 - "כל העולין למזבח עולין דרך ימין, ומקיפין,
      // ויורדין דרך שמאל... מה לא ברור בזה? זה לא נקרא הקפה"; the Rambam, Ma'aseh HaKorbanot 7:11, 341:123, and his commentary there:
      // "וסובב על המזבח כלו"): up the east side to the inner coals at the night's heap (NIGHT_COALS_304: by the old fire's south-west),
      // then round the whole altar on the priests' walk - east, the south-east horn, north, west, south - and down the ramp's WEST side;
      // below, round the ramp's foot to its east (the user, 19:35: "מאושר"; no source names it) and north some ten amot (Tamid 1:4;
      // the Tiferet Yisrael, 818:126 "עד י' אמות מתחלת תחתית הכבש"). Until 2.0.12 he went down straight from the coals, no circuit.
      const SC0 = A(59.0, 4.7);   // by the heap's south-west foot, his face to its heart
      { const up = [A(46.6, 41.9), A(49.6, 41.9), A(60.2, 41.7), A(60.0, 12.2), A(59.6, 8.0), SC0], n = P7.out.length;
        // YESOD_WAY_800 (סריקת ההולכים, 30.12.2026): הזווית שבין הכבש למזבח סגורה בדרך ליסוד - כבש צר ונמוך, מצד הכבש הגדול אל היסוד - והוא קפץ מעליה. עכשיו הוא עולה עליה, הולך בה, ומגיע
        // ממנה אל הכבש הגדול במקום שגובהן שווה; יורד במערבו אל רגלו, חוצה, ועולה במזרחו - כמו עד כאן (EAST_UP_211)
        const yw = [A(44.4, 18.0), A(43.1, 19.8), A(46.9, 35.1), A(48.4, 36.9), A(48.9, 41.9), ...up.slice(2)];
        a.walk("t", n ? [pan, ...P7.out.slice(0, n - 1), ...avoidKiyor([P7.out[n - 1], ...up], true)] : [pan, ...yw], 4.8, 10.6, { hold: true, yaw: 2.6, raw: true }); }
      a.pose("t", "scoop", 10.8, 14);
      a.fx("coals", 11.2);   // SOUND_211
      a.set("coalsS", 1, 13);
      a.walk("t", [SC0, A(60.8, 9.0), A(68.0, 9.0), A(68.0, -16.0), A(43.0, -16.0), A(43.0, 9.0), A(51.2, 9.4)], 14.2, 22.0, { hold: true, yaw: 0 });   // CIRCUIT_304: the priests' walk
      a.walk("t", [A(51.2, 9.4), A(51.2, 12.2), A(50.6, 40.6), A(55.5, 42.2), A(64.6, 42.3), A(64.6, 33.95)], 22.2, 29.4, { hold: true, yaw: Math.PI });
      a.pose("t", "pour", 29.8, 32.4);
      a.fx("coals", 30.2);   // SOUND_211
      a.set("coalsS", 0, 31.4);
      a.putA("ashHeap", 64.6, 32.6, 31.2);   // DESHEN_PLACE_503: במקום הדשן - עשר אמות מסוף הכבש, ושוליה שלושה טפחים ממנו (עד עכשיו 64.05, 32.4 - נגעה בכבש)
      a.putA("machtaS", 65.55, 34.5, 33.4, 0.4);
      a.tag("t", "תרומת הדשן", 1, 14.1);
      a.tag("t", "מקיף את כל המזבח — ״ומקיפין, ויורדין דרך שמאל״", 14.2, 22.1);   // CIRCUIT_304
      a.tag("t", "יורד במערב הכבש, ומקיף את רגלו אל מזרח הכבש", 22.2, 29.5);
      a.tag("t", "צובר את הגחלים — כעשר אמות מתחתית הכבש", 29.6, 33.4);
      // BROTHERS_215: the two brothers who stood by Beit HaMoked go, at a walk, to the meeting place of the patrol before the chavitin
      // makers' chamber (Tamid 1:3, "הגיעו אלו ואלו אצל בית עושי חביתין"), where their brothers stand - so that the run to the laver in
      // the next stage ("והם רצו ובאו", 2:1) starts there for all four, and not 150 amot away (until 2.0.14 it was run in 4.4 s)
      a.go("b2", [86.0, 16.4], 3, 21, { yaw: Math.PI });   // CHAMBERS_EAST_N2: before the door in the chamber's north wall (x 87, z 19.5) - north of it, their backs to the door
      a.go("b4", [87.8, 16.4], 3.6, 21.6, { yaw: Math.PI });
      // (in the Rambam's order the lots were cast in the hall of hewn stone after the search: the two who carried the torches come too)
      a.go("b1", [86.6, 16.2], 3.3, 21.3, { yaw: Math.PI });
      a.go("b3", [89.0, 16.2], 3.9, 21.9, { yaw: Math.PI });
    };
    // סביב התפוח, רחוק מן המערכה. HEAP_ROUND_701: 5.45 אמות מאמצעו (עד עכשיו 4.6): הוא גדל כשמעלים עליו את האפר, מ־4.5 אמות ל־5.09, והעומדים נשארו כחצי אמה בתוכו.
    // ובמזבח של רבי יוסי - סביב מקומו שם. המקום האחרון מעט צפונה (1.70 ולא 1.75), שיהיה רחוק מן המערכה כמקודם
    const TAP = [0.55, 0.95, 1.35, 1.70].map((f) => [Math.cos(f * Math.PI), Math.sin(f * Math.PI)]);
    const tapAt = (i) => { const c = heapC(); return [c[0] + TAP[i][0] * 5.45 * c[2], c[1] + TAP[i][1] * 5.45 * c[2]]; };
    const B4 = ["b1", "b2", "b3", "b4"];
    // KIYOR_BRO_501 (יוני, 10.12.2026, עם תמונה מגרסה 5.0: ״האחים, הבעיה היתה שהם נשארו במקום הישן של הכיור״): "רצו וקדשו ידיהם
    // ורגליהם מן הכיור" (Tamid 2:1) - until now the four stood in a row at a fixed place (x 23..27, z 52.8 - the laver's place before
    // KIYOR_PLACE_470), their arms forward, with no laver and no water. Now at the laver where it stands, at four of its spouts on the side
    // they come from (the east), each as at the twelve (KID.flatSpot: his place, his bow, the water on his hands). Which spouts - model choice
    const BRO_SP = [2, 1, 0, 11];
    SC.tapuach = (a) => {
      B4.forEach((k, i) => {
        const q = KID.flatSpot(BRO_SP[i]), w = q.p;
        a.go(k, w, 0, 6.4, { yaw: q.yaw });   // PACE_215 / BROTHERS_215: from the chavitin chamber, running (4.4 s until 2.0.14)
        a.pose(k, "kiddush", 6.6, 8.8);
        a.hold(k, "tool" + (i + 1), "R", 9.0);
        const c = tapAt(i);
        a.walk(k, avoidKiyor([w, ...route(w, A(58.0 + i * 0.9, 41.4)).slice(1), A(58.2 + i * 0.9, 12.2), c]), 9.1, 14.3, { hold: true, yaw: Math.atan2(-TAP[i][0], -TAP[i][1]) });   // EAST_UP_211
        a.pose(k, "shovel", 14.5, 21);
      });
      a.ramp("tap", 1, 1.28, 15, 21);
      a.set("kidWater", 4, 6.8); a.set("kidWater", 0, 8.8);   // KIYOR_BRO_501: the water at their four spouts
      a.fx("water", 6.9); a.fx("coals", 15.2); a.fx("coals", 18.2);   // SOUND_211
      a.tag("b1", "האחים", 1, 8);
      // MAARACHOT2_211: "האברין והפדרין שלא נתאכלו מבערב, סונקין אותם לצדדי המזבח" (Tamid 2:1) - before the ash goes up to the heap
      for (let i = 0; i < 3; i++) a.fly("old" + (i + 1), oldAt("side", i), 14.4 + i * 0.4, 15.4 + i * 0.4, 0.5);
      a.tag("b2", "״סונקין אותם לצדדי המזבח״ — האברים שלא נתאכלו", 14.2, 18.5);
    };
    // ONE_KOHEN_211 (the refuter, R-04; the user, 15.11.2026 18:13: approved): THE GREAT PYRE AND THE TWO LOGS OF THE MORNING ARE ONE
    // PRIEST'S WORK - the one who won the terumah: "מי שזכה בתרומת הדשן (יזכה) בסידור מערכה ובשני גזירי עצים" (Yoma 22a; 107:486);
    // the Rambam, Temidin uMusafin 4:5 (344:59): "והוא מסדר את המערכה. והוא מעלה שני גזרי עצים למזבח"; 2:3 (344:18): "שני גזרים של בין
    // הערבים מעלין אותן שני כהנים... אבל של שחר בכהן אחד"; the Tiferet Yisrael, Tamid 2 (818:163, 179): "וזה שזכה בתרומת הדשן הולך בראשון
    // ונושא ב' גזירי עצים", "אותו שזכה בתרומת הדשן מסדר המערכה הגדולה... ואחרים מסדרין מערכה שנייה של קטורת... ואח"כ הזוכה בתרומת הדשן
    // מניח ב' הגיזרין על המערכה הגדולה". Until this fix the four brothers laid the great pyre and two of them laid the logs (the
    // evening's rule), and the winner stood aside. Now: he goes up first with the two logs; his brothers bring the wood up after him
    // ("החלו מעלין בגזרין", Tamid 2:3) and hand it over; he lays the pyre, and - alone - the two logs. THE SECOND PYRE (the user, 18:39:
    // "הוסף שיטה בתוך המצגת לכמה שניות"): the brothers lay it, as the Tiferet Yisrael; and for a few seconds the Rambam's way is said and
    // shown - Temidin 6:1 (344:87) "ואחר כך מסדר מערכה גדולה. ואחר כך מסדר מערכה שניה" - the winner steps over to it.
    // The spots and the times: model choices. Every ascent on the ramp's east side (EAST_UP_211).
    const T_PYRE = () => A(61.9, 7.0), BRO = [[59.3, 8.6], [60.9, 9.0], [62.9, 9.0], [64.5, 8.6]];
    // PYRE_LAID_800 (יוני, 29.12.2026, 21:46: ״לא רואים את העצים בחלק שמסדרים את המערכה מחדש, יש כמה שניות שלא רואים את העצים עד שזה נערם כערימה״; 23:53, על השאלה מי מסדר - ״א״: רק
    // הזוכה, ואחיו מגישים לידיו): עד כאן נעלמו הגזרים מן הידיים בשנייה 10.6, והמערכה הופיעה בבת אחת בשנייה 13.5. עכשיו כל העצים נראים כל הזמן. תפארת ישראל (יכין תמיד ב, 818:179): ״דאחר
    // שהעלו כל העצים הנ"ל למזבח... אותו שזכה בתרומת הדשן מסדר המערכה הגדולה״ - לכן העצים כבר שוכבים בראש המזבח סביב מקום המערכה (המזרחיים, הצפוניים והדרומיים), והוא לבדו מניח: שורה
    // ממזרח, שורה מצפון, וחוזר חלילה; את השורה החמישית מגישים לו ארבעת אחיו, שהעלו כל אחד שני גזרים, ובשישית שניים דוחפים אליו את הארוכים מדרום. המקומות, הסדר והקצב - בחירת מודל
    const PYZ = [-2, 0, 2, 4];
    const PY9 = (() => {
      const acts = [], E = 64.62, N = -3.78, S = 5.4; let t = 7.2, i = 0;
      const add = (o, gap) => { o.t = t; o.i = i; acts.push(o); i += o.n; t += o.d + gap; };
      const rowE = (l, zs, d, end) => zs.forEach((z, k) => add({ l, side: "E", p: [E, z], c: z, n: 2, d }, k === zs.length - 1 ? end : 0.04)), rowN = (l, end) => [61.025, 63.125].forEach((x, k) => add({ l, side: "N", p: [x, N], c: x, n: 2, d: 0.66 }, k ? end : 0.08));
      rowE(0, [4, 2, 0, -2], 0.56, 0.36); rowN(1, 0.3); rowE(2, [-2, 0, 2, 4], 0.56, 0.85); rowN(3, 0.34);
      const tB = t; rowE(4, [-2, 0, 2, 4], 0.8, 0.5); const tL = t; for (let j = 0; j < 4; j++) add({ l: 5, side: "S", p: [59.9 + 1.05 * j, S], c: 60.5 + 1.05 * j, n: 1, d: 1.45, j }, 0.08);
      for (const q of acts) { q.go = q.t + q.d * (q.l < 4 ? 0.62 : q.l === 4 ? 0.8 : 0.95); }
      acts.forEach((q, k) => { const p = acts[k - 1]; q.on = !p ? q.t : p.side === q.side ? q.t + q.d * (q.l < 4 ? 0.2 : 0.08) : q.t + 0.03; });
      return { acts, tB, tL, end: t, E, N, S, hang: { dx: -0.64, y: 1.91, z: 0.49 }, by: 67.2 };
    })();
    const PY_VIA = { EN: [[64.74, -3.7]], NE: [[64.74, -3.7]], ES: [[64.74, 5.35]] };
    // איפה שוכב גזר מספר i לפני שהונח: [dx, dy, dz] מן המקום הסופי שלו; null - הוא בידי האחים
    const pyMat = (i) => { const l = i < 8 ? 0 : i < 12 ? 1 : i < 20 ? 2 : i < 24 ? 3 : i < 32 ? 4 : 5, dy = -0.5 * l; return l === 0 ? [5.25, dy, 0] : l === 2 ? [5.25, dy, 0.5] : l === 1 ? [0, dy, -9.55] : l === 3 ? [0.52, dy, -9.55] : l === 4 ? null : [0, dy, 8.6]; };
    // המעשה q בשנייה T: כמה הגזר (או הזוג) רחוק ממקומו, והידיים
    const pyLog = (q, T) => {
      const u = clamp((T - q.t) / q.d, 0, 1), e = (a, b) => smooth(clamp((u - a) / (b - a), 0, 1)), y1 = 0.25 + 0.5 * q.l, m = pyMat(q.i);
      if (q.l === 4) { const H = PY9.hang, a1 = e(0.2, 0.88), up = 2.8, y = u < 0.58 ? lerp(H.y, up, e(0.18, 0.58)) : lerp(up, y1, e(0.78, 1)); return { u, dx: (PY9.by + H.dx - 61.95) * (1 - a1), dy: y - y1, dz: 0, sp: (H.z - 0.5) * (1 - a1) }; }
      if (q.l === 5) { const y = u < 0.7 ? lerp(0.25, 3.08, e(0.1, 0.34)) : lerp(3.08, y1, e(0.88, 1)); return { u, dx: 0, dy: y - y1, dz: 8.6 * (1 - e(0.24, 0.92)), sp: 0 }; }
      const yc = Math.max(1.25, y1 + 0.42), y = u < 0.62 ? lerp(0.25, yc, e(0.2, 0.46)) : lerp(yc, y1, e(0.8, 1)), k = 1 - e(0.24, 0.9); return { u, dx: m[0] * k, dy: y - y1, dz: m[2] * k, sp: 0 };
    };
    const pyreAt = (T) => {
      const AC = PY9.acts, air = [], out = { lay: { f: 0, air, at: pyMat, b: 0 }, W: null, B: {}, P: {} }; let cur = null, m = 0;
      for (const q of AC) { if (T >= q.t + q.d) out.lay.f = (q.i + q.n) / 36; else if (T >= q.t && !cur) cur = q; }
      AC.forEach((q, k) => { if (T >= q.on) m = k; });
      // הזוכה: המקום, הפנים והרגליים
      const q = AC[m], nx = AC[m + 1], FY9 = { E: -HP, N: 0, S: HP }; let x = q.p[0], z = q.p[1], yaw = FY9[q.side], ph = null, walk = false;
      if (nx && T > q.go) {
        const same = nx.side === q.side, u0 = clamp((T - q.go) / Math.max(0.01, nx.on - q.go), 0, 1), P = [q.p, ...(PY_VIA[q.side + nx.side] || []), nx.p], L = []; let S9 = 0; for (let k = 1; k < P.length; k++) { const d = Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1]); L.push(d); S9 += d; }
        let d = (same ? u0 : lerp(u0, smooth(u0), 0.5)) * S9; ph = d * 3.6; let k = 0; while (k < L.length - 1 && d > L[k]) { d -= L[k]; k++; } const v = clamp(d / Math.max(1e-6, L[k]), 0, 1); x = lerp(P[k][0], P[k + 1][0], v); z = lerp(P[k][1], P[k + 1][1], v);
        if (!same) { walk = true; const y0 = Math.atan2(P[k + 1][0] - P[k][0], P[k + 1][1] - P[k][1]), y1 = u0 < 0.14 ? FY9[q.side] : u0 > 0.86 ? FY9[nx.side] : y0, tr = (a, b, w) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * w; yaw = u0 < 0.14 ? tr(FY9[q.side], y0, smooth(u0 / 0.14)) : u0 > 0.86 ? tr(y0, FY9[nx.side], smooth((u0 - 0.86) / 0.14)) : y1; }
      }
      out.W = { x, z, yaw, ph, walk, H: null };
      const handsAt = (cur, T) => {
        const g = pyLog(cur, T), yH = 0.25 + 0.5 * cur.l + g.dy + 0.2, c = cur.c, cl = (v, a, b) => Math.max(a, Math.min(b, v));
        if (cur.side === "E") { const cx = 61.95 + g.dx, hf = cur.l === 4 ? 1.65 : 2.12, hx = cl(PY9.E - 0.36, cx - hf, cx + hf), w = 0.5 + g.sp; return { R: [hx, yH, c - w + g.dz], L: [hx, yH, c + w + g.dz] }; }
        if (cur.side === "N") { const cz = 1 + g.dz, hz = cl(PY9.N + 0.36, cz - 3.88, cz + 3.88); return { R: [c - 0.525 + g.dx, yH, hz], L: [c + 0.525 + g.dx, yH, hz] }; }
        const cz = 1 + g.dz, hz = (v) => Math.max(4.5, cl(v, cz - 2.88, cz + 2.88)); const yS = Math.max(yH, 1.25); return { R: [c - 0.04, yS, hz(5.7)], L: [c - 0.04, yS, hz(5.15)] };   // (הוא אוחז בגזר משעה שהורם)
      };
      { const kc = AC.findIndex((r) => T < r.t + r.d), c9 = AC[kc], p9 = AC[kc - 1]; if (c9) { const T9 = Math.max(T, c9.t), h1 = handsAt(c9, T9), same = p9 && p9.side === c9.side, t0 = same ? p9.t + p9.d : c9.t, v = smooth(clamp((T - t0) / Math.max(0.01, c9.t + c9.d * 0.2 - t0), 0, 1)); if (T >= t0) { if (same && v < 1) { const h0 = handsAt(p9, p9.t + p9.d), mx = (a, b) => a.map((q9, n) => lerp(q9, b[n], v)); out.W.H = { R: mx(h0.R, h1.R), L: mx(h0.L, h1.L) }; for (const h of ["R", "L"]) out.W.H[h][1] += 0.35 * Math.sin(Math.PI * v); } else out.W.H = h1; } let r0 = kc; while (r0 > 0 && AC[r0 - 1].side === c9.side) r0--; out.W.from = AC[r0].t; } }
      if (cur) {
        const g = pyLog(cur, T), y = 0.25 + 0.5 * cur.l + g.dy, c = cur.c;
        for (let k = 0; k < cur.n; k++) air.push([cur.i + k, g.dx, g.dy, g.dz + (cur.n === 2 && cur.l === 4 ? (k ? 1 : -1) * g.sp : 0)]);
        if (cur.l === 4) { const k = PY9.acts.indexOf(cur) - PY9.acts.findIndex((q9) => q9.l === 4), cx = 61.95 + g.dx, bx = Math.max(65.95, Math.min(PY9.by, cx + 0.36)), hx = Math.max(cx, bx - 0.95), w = 0.5 + g.sp; out.B[k] = { x: bx, H: cx + 1.6 >= hx ? { R: [hx, y + 0.12, c - w], L: [hx, y + 0.12, c + w] } : null }; }
        if (cur.l === 5) { const cz = 1 + g.dz, zq = Math.max(6.35, cz + 3.55), hz = Math.max(zq - 0.75, cz + 2.7); out.P = { j: cur.j, z: zq, H: cz + 2.95 >= zq - 1.25 ? { R: [c + 0.13, y + 0.1, Math.min(hz, cz + 2.95)], L: [c - 0.13, y + 0.1, Math.min(hz, cz + 2.95)] } : null }; }
      }
      return out;
    };
    SC.maarachah = (a) => {
      // SALT_A2 (the user's decision 51): before the wood goes up - "בוזקין מלח על גבי כבש בשביל שלא יחליקו" (Eruvin 104a, 105:3801), "בהולכת
      // עצים למערכה" (3807); the salt strewn on the ramp is the altar's own (40-altar.js SALT_A2) - here it is said
      a.tag("t", "״בוזקין מלח על גבי כבש בשביל שלא יחליקו״ — בהולכת עצים למערכה", 0.2, 3.6);
      const RV = !!(SH.tapuach && SH.tapuach.mode === "raavad"), tp = T_PYRE(), t0 = a.from("t", A(64.6, 33.95)), SE = PY9.end, S0R = 12.5, T = a.tau;
      a.walk("t", [t0, A(64.6, 42.3), A(60.9, 41.9)], 0.3, 2.0, { yaw: -HP });
      a.hold("t", "carryT", "R", 2.1);
      if (RV) { a.walk("t", [A(60.9, 41.9), A(60.9, 12.2), tp], 2.3, 6.0, { carry: true, yaw: Math.PI }); a.putA("carryT", 58.2, 8.6, 6.3, 0, TOP + 0.06); }
      else {   // עולה בצד המערבי של הכבש, מניח את שני הגזרים בראש המזבח, ועובר אל מזרח המערכה
        a.walk("t", [A(60.9, 41.9), A(58.6, 27), A(58.6, 11.2)], 2.3, 5.1, { carry: true, yaw: Math.PI });
        { const q = A(57.3, 10.7); a.setDown("t", "carryT", [q[0], TOP + 0.02, q[1]], 5.9); a.put("carryT", q[0], TOP + 0.06, q[1], 5.9, 0); }
        a.walk("t", [A(58.6, 11.2), A(59.2, 6.6), A(60.4, 5.45), A(64.5, 5.3), A(PY9.E, 4)], 6.35, 7.15, { yaw: -HP });
      }
      a.putA("woodF", 56.6, 44.35, 0); a.putA("fagot1", 68.7, 7.4, 0, HP, TOP + 0.02); a.putA("fagot2", 68.7, 9.2, 0, HP, TOP + 0.02);
      const W3 = (p) => { const q = A(p[0], p[2]); return [q[0], TOP + p[1], q[1]]; }, Q = T >= PY9.acts[0].t && !RV ? pyreAt(Math.min(T, PY9.end)) : null;
      B4.forEach((k, i) => {
        a.gone("tool" + (i + 1), 0);
        const c = a.from(k, tapAt(i)), tk = 4.6 + i * 0.42, ids = ["carryR" + (i + 1), "carryL" + (i + 1)], P0 = A(56.5, 43.15), W0 = A(56.6, 44.35), LP = (s9) => [W0[0], floorAt(W0[0], W0[1]) + (i < 2 ? 1.02 : 0.62), W0[1] + [-0.24, 0.24, -0.47, 0.47][i] + s9 * 0.12];
        a.walk(k, [c, A(50.8 + i * 0.7, 12.2), A(50.4 + i * 0.7, 41.2), A(52.2, 43.1), P0], 0.2 + i * 0.36, tk - 0.05, { yaw: HP });
        a.pose(k, "place", tk - 0.05, tk + 0.32);
        ids.forEach((id, n) => { const L = LP(n ? 1 : -1); a.put(id, L[0], L[1], L[2], 0, HP); if (T >= tk && T < tk + 0.3) { const g = gripWorld(k, n ? "L" : "R"), u = smooth((T - tk) / 0.3); a.put(id, lerp(L[0], g[0], u), lerp(L[1], g[1] + 0.1, u), lerp(L[2], g[2], u), tk, HP); } a.hold(k, id, n ? "L" : "R", tk + 0.3); });
        const E1 = RV ? A(BRO[i][0], BRO[i][1]) : A(PY9.by, PYZ[i]), t1 = RV ? 10.9 + i * 0.36 : 12.7 + i * 0.32;
        a.walk(k, RV ? [P0, A(59.2, 43.0), A(60.4, 41.4), A(60.2, 12.2), E1] : [P0, A(57.4, 41.4), A(57.4, 12.4), A(58.6, 7.0), A(60.6, 5.75), A(65.2, 5.75), A(PY9.by, 4.6), E1], tk + 0.35, t1, { hang: true, yaw: RV ? Math.PI : -HP });
        const act = PY9.acts.filter((q) => q.l === 4)[i], te = RV ? S0R + 0.35 * i : act.t;
        a.pose(k, "hang", t1, te); for (const id of ids) a.gone(id, te);
        if (RV || T < act.t) return;
        const b = Q && Q.B[i], bx = b ? b.x : lerp(65.95, PY9.by, smooth(clamp((T - act.t - act.d) / 0.6, 0, 1))), p = A(bx, PYZ[i]); a.at(k, p[0], p[1], -HP, act.t);
        if (b && b.H) a.work(k, () => ({ R: W3(b.H.R), L: W3(b.H.L), lean: 0, stoop: 1, high: 1, tIn: 0.12, ph: Math.abs(bx - PY9.by) * 3.6 }), act.t, act.t + act.d);
      });
      // שני הכהנים שמדרום: עומדים אצל הגזרים הארוכים, ודוחפים אותם אל הזוכה, זה אחר זה
      if (!RV) ["s9", "s10"].forEach((k, n) => {
        const mine = PY9.acts.filter((q) => q.l === 5 && q.j % 2 === n), home = [A(59.1, 7.7), A(58.6, 9.1)][n], T9 = Math.max(1.4, 0); a.at(k, home[0], home[1], HP, T9);
        mine.forEach((q, m) => {
          const qx = Math.min(q.c, 62.95), mx = m ? Math.min(mine[m - 1].c, 62.95) : 0;   // RAMP_EDGE_800: ראש הכבש נגמר ב־x 63.5; הדוחף את הגזר הרביעי (63.65) עמד באוויר לידו, וצנח אל הרצפה
          const sp = A(qx, 13.15), en = A(qx, 6.35), bk = m ? A(mx, 6.35) : home, ts = m ? mine[m - 1].t + q.d + 0.05 : q.t - 1.5;
          a.walk(k, m ? [bk, A(mx - 0.6, 7.6), A(mx - 0.6, 14.1), A(qx, 14.1), sp] : [bk, A(59.3, 13.4), A(qx, 13.9), sp], ts, q.t - 0.03, { yaw: Math.PI });
          if (T >= q.t && T < q.t + q.d + 0.05) { const g = Q && Q.P && Q.P.j === q.j ? Q.P : { z: 6.35, H: null }, p = A(qx, g.z); a.at(k, p[0], p[1], Math.PI, q.t); if (g.H) a.work(k, () => ({ R: W3(g.H.R), L: W3(g.H.L), lean: 0, stoop: 1, high: 1, tIn: 0.12, ph: (13.15 - g.z) * 3 }), q.t, q.t + q.d); }
          if (T >= q.t + q.d + 0.05) a.at(k, en[0], en[1], Math.PI, q.t + q.d + 0.05);
          if (m === mine.length - 1) a.walk(k, [en, A(qx - 0.6, 8.6)], q.t + q.d + 0.2, q.t + q.d + 1.1, { yaw: Math.PI });
        });
      });
      if (RV) {   // לראב״ד הגזרים קצרים, ובאמה שבצד השולחן: העומדים במקומם, והערמה גדלה גזר אחר גזר
        a.pose("t", "place", S0R - 0.6, SE); B4.forEach((k) => a.pose(k, "place", S0R - 0.6, SE));
        a.set("lay", { f: clamp((T - S0R) / (SE - S0R), 0, 1), air: [], b: 0 }, 0);
      } else {
        a.set("lay", { f: 0, air: [], at: pyMat, b: 0 }, 0);
        if (Q) {
          const w = Q.W, p = A(w.x, w.z); a.set("lay", Q.lay, 0); a.at("t", p[0], p[1], w.yaw, PY9.acts[0].t, w.walk ? { pose: "walk", ph: w.ph } : {});
          if (w.H && !w.walk) a.work("t", () => ({ R: W3(w.H.R), L: W3(w.H.L), lean: 0, stoop: 1, high: 1, tIn: 0.14, ph: w.ph }), w.from, SE);
        }
      }
      if (T >= SE) a.set("lay", { f: 1, air: [], b: 0 }, SE);
      a.ramp("l1", 0, 4, SE - 0.6, SE + 0.9);
      a.ramp("night", 1, 0, RV ? S0R + 1.2 : 8.4, RV ? SE : 15);   // NIGHT_COALS_304: the great pyre laid - its logs come, the night's heap goes
      for (const q of PY9.acts) if (!RV && (q.l < 5 ? q === PY9.acts.find((r) => r.l === q.l) : true)) a.fx("wood", q.t + q.d * 0.8);   // SOUND_211
      a.tag("b1", "אחיו הכהנים מעלים את העצים — ״החלו מעלין בגזרין״", 5.4, 11.6);
      if (!RV) a.tag("b3", "אחיו מגישים לו את הגזרים", PY9.tB - 1, SE - 0.6);
      a.tag("t", "הזוכה בתרומת הדשן מסדר את המערכה הגדולה", 7, SE + 0.8);
    };
    { const L = DATA.stages && DATA.stages.maarachah; if (L && !L.add800) { L.add800 = 1; L.dur = Math.max(L.dur, PY9.end + 1.5); } }
    SC.maarachah2 = (a) => {
      // PYRE_LAID_800: כל אחד מהם נוטל אגודה של גזרים קטנים, נושא אותה בשתי ידיו, מניחה ליד מקום המערכה השנייה, והיא נערמת גזר אחר גזר
      const RV = !!(SH.tapuach && SH.tapuach.mode === "raavad"), FG = [[68.7, 7.4], [68.7, 9.2]], EX = RV ? [] : [A(67.2, 4.4)];
      ["b1", "b2"].forEach((k, i) => {
        const id = "fagot" + (i + 1), sp = A(FG[i][0], FG[i][1]), P1 = A(FG[i][0] - 1.15, FG[i][1]), Q1 = A(47.9, 5.75 - 1.35 * i), D1 = A(47.25, 6.35 - 2.6 * i), y = TOP + 0.02;
        a.put(id, sp[0], y, sp[1], 0, HP);
        a.walk(k, [a.from(k, A(BRO[i][0], BRO[i][1])), ...EX, P1], 0.2 + 0.25 * i, 1.7 + 0.25 * i, { yaw: HP });
        a.pickUp(k, id, [sp[0], y, sp[1]], 2.4 + 0.25 * i);
        a.hold(k, id, "R", 2.4 + 0.25 * i);
        a.walk(k, [P1, A(57.4, 8.7 + 0.8 * i), A(50.4, 7.4 + 0.8 * i), Q1], 3.3 + 0.25 * i, 6.2 + 0.25 * i, { carry: true, yaw: -HP });
        a.setDown(k, id, [D1[0], y, D1[1]], 7.4 + 0.2 * i); a.put(id, D1[0], y, D1[1], 7.4 + 0.2 * i, HP);
        a.pose(k, "place", 8.2 + 0.2 * i, 11.2); a.gone(id, 10.4 + 0.5 * i);
      });
      if (a.tau >= 7.6) a.set("lay", { f: 1, air: [], b: clamp((a.tau - 7.6) / 2.9, 0, 1) }, 7.6);
      a.ramp("l2", 0, 3, 10.2, 11.4);
      a.fx("wood", 7.8);   // SOUND_211
      a.tag("b1", "המערכה השנייה, של קטורת — ״ואחרים מסדרין״, לתפארת ישראל", 1.2, 10.8);
      // the Rambam's way, for a few seconds: the winner himself comes over to the second pyre
      a.walk("t", [a.from("t", T_PYRE()), A(57.4, 9.6), A(51.4, 8.8), A(49.9, 6.6)], 9.2, 11.6, { yaw: -HP });
      a.pose("t", "place", 11.8, 13.4);
      a.tag("t", "ולרמב״ם — הזוכה בתרומת הדשן מסדר גם את המערכה השנייה", 9.4, 15.6);
      // MAARACHOT2_211: the third arrangement, "לקיים מצות האש" (the Rambam, Temidin uMusafin 2:4; 344:19) - when the reading "מניין המערכות"
      // has three or four (40-altar.js ctx2.shared.maarachot; its logs at (46, -11) in the altar's frame burn all the while in the model)
      const MC = SH.maarachot;
      if (MC && MC.count >= 3) {
        a.walk("b2", [A(47.7, 4.4), A(48.7, -2), A(48.9, -9.4)], 9.3, 11.2, { yaw: -HP });
        a.pose("b2", "place", 11.4, 13.6);
        a.fx("wood", 11.6);
        a.tag("b2", "המערכה השלישית — לקיום האש, לרבי יוסי", 11.2, 15.6);
      }
    };
    SC.gezirin = (a) => {
      const tp = T_PYRE();
      a.gone("woodF", 0);   // LOG_COLD_800: המערכה מסודרת, והערמה שלרגלי הכבש כלתה
      a.walk("t", [a.from("t", A(49.9, 6.6)), A(51.4, 8.8), A(57.4, 9.6), tp], 0.2, 2.0, { yaw: Math.PI });
      a.pose("t", "place", 2.3, 5);
      a.gone("carryT", 3.9);
      a.set("gz", 1, 4);
      a.fx("wood", 2.6);   // SOUND_211
      a.tag("t", "שני גזרי עצים — בשחר כהן אחד מעלה אותם, הזוכה בתרומת הדשן", 1.2, 5.2);
      // MAARACHOT2_211: "האברים והפדרים שלא נתאכלו מבערב, מחזירין אותן למערכה" (Tamid 2:5), and the kindling in the gaps (2:4)
      a.from("b3", A(BRO[2][0], BRO[2][1])); a.from("b4", A(BRO[3][0], BRO[3][1]));
      a.pose("b3", "place", 5.4, 7.2);
      for (let i = 0; i < 3; i++) a.fly("old" + (i + 1), oldAt("back", i), 5.5 + i * 0.35, 6.6 + i * 0.35, 0.8);
      a.tag("b3", "״מחזירין אותן למערכה״", 5.3, 7.6);
      [-2.9, 0, 2.9].forEach((dz, i) => { const q = V3(61.95, TOP + 3.32, ACZ + 4.5 + dz); a.put("kindle" + (i + 1), q[0], q[1], q[2], 7.6 + i * 0.3); });
      a.tag("b4", "מציתין את האליתא — ״ורוח היה בין הגזרין״", 7.6, 9.6);
      for (let i = 1; i <= 3; i++) a.gone("kindle" + i, 13.2);
      a.ramp("glow", 0, 1, 9.6, 13);
      a.fx("ignite", 10);
      a.tag("b3", "״הציתו שתי המערכות באש״", 9.8, 13.6);   // MAARACHOT_211: Tamid 2:5 (88:11), as a caption
    };
    { const L = DATA.stages && DATA.stages.lot2, L1 = DATA.stages && DATA.stages.lot1; if (L && !L.add800) { L.add800 = 1; L.dur += 5;
        L.text += " והמספר שמעל ראשו — סדר הזכייה. בסדר חמשת האברים הראשונים נחלקו חמישה תנאים (יומא כה.–כה:); בוחרים ביניהם בכרטיס, בשורה ״סדר האברים״."; L.refs = (L.refs || []).concat([["יומא כה:", { book: 107, index: 600 }], ["רש״י יומא כה:", { book: 2157, index: 920 }]]); } if (L1 && !L1.durR) L1.durR = 24; }   // (durR - לסדר הרמב״ם: שם שני הפייסות יחד)
    SC.lot2 = (a) => {
      a.roofs(); a.set("gazitLit", 1, 0); a.set("gazitLit", 0, DATA.stages.lot2.dur + 0.5);
      gather(a, ALLP(), 0, 9);
      for (const k of ALLP()) a.pose(k, "fingers", 10, 15);
      a.pose("mem", "point", 10.5, 15);
      // NUM_TAGS_800: כל שלושה עשר השמות, עם המספר מעל הראש, ונשארים עד סוף השלב (עד כאן: זה אחר זה, ובסוף רק ״החביתין״ ו״היין״)
      R13().forEach((k, i) => a.num(k, i + 1, ROLE[k], 15.4 + i * 0.66, i < 6 ? 1 : -1));
    };
    SC.barkai = (a) => {
      for (const k of ["gk", "gn", "gc", "gp"]) a.hide(k, 0);   // NIGHT_WATCH_305: the watch ends with the light
      a.set("lanterns", 0, 0); a.set("lantA", 0, 0);
      // BARKAI_ROOF_701 (הסריקה של 7.0.1, לפי ההוראה ״ששום דבר אינו מרחף״; נמדד 23.12.2026): הרואה עמד בגובה 33.5, שלוש אמות ועשירית באוויר
      // מעל גג לשכת הגזית (ראש הגג: 30.4 - 30-courts.js), והגג עצמו היה פתוח כל השלב (גגות הלשכות, שנפתחו בשלבים הקודמים, נשארו פתוחים).
      // מעתה הלשכות סגורות כל זמן שהוא שם, והוא עומד על הגג עצמו; בשלב הבא הן נפתחות שוב
      a.roofsShut(0, 15.6);   // (עד שהרואה יורד: 15.4)
      // BARKAI_UP_215: he leaves the hall and is seen on its roof (until 2.0.14 he slid there at once, through the wall), and after the
      // call he goes down out of sight - until 2.0.14 he stood on the roof to the Shema, and then was set inside the hall's west wall
      a.hide("b2", 0.4);
      { const b7 = BKP(); a.at("b2", b7[0], b7[2], HP, 1.4, { y: b7[1] }); }   // "on a high place" (Bartenura) - model choice (BARKAI_HIGH_702)
      a.pose("b2", "point", 7, 16);
      // SOUND_211: no tone for "ברקאי" - a man's call is a caption only (the user, 15.11.2026: speech in the captions)
      // BARKAI_211 (stage ב, point 24; the user: "ברור יותר"): "אם הגיע, הרואה אומר, ברקאי" (Tamid 3:2) - the call itself, as a caption
      a.tag("b2", "הרואה — עולה למקום גבוה", 2, 7.8);
      a.tag("b2", "״ברקאי!״ — הגיע זמן השחיטה", 7.8, 15.4);
      a.hide("b2", 15.4);
      // GATES_TEKIOT_A2 (the user's decision 64): "שלש לפתיחת שערים" (Sukkah 5:5, 56:55) - "כשפותחים שערי העזרה היו תוקעים תקיעה תרועה
      // תקיעה" (the Bartenura there, 588:258; the Rambam, Klei HaMikdash 7:5, 338:106) - with the light, two priests with silver trumpets
      // at Nikanor's gate, inside it, facing east: a tekia, a terua and a tekia. Who blows and where - model choices.
      // TRUMPET_WALK_701 (הסריקה הכללית, 23.12.2026): הם הולכים לשם מפתח לשכת הגזית, בעזרת ישראל: ממערב ללשכת פנחס המלביש (כותלה המערבי, כפי שהוא מוצג, x 88.6),
      // ובין שני הטורים של השופרות (86.5 ו־89.0, רדיוס 0.56) - x 87.75; ומשם אל מקומם שמול השער. עד כאן הם נעלמו מליד הלשכה והופיעו בשער בבת אחת
      a.walk("tr1", [a.from("tr1", [87.8, -58.4]), [88.0, -51], [87.75, -46], [87.75, -7.2], [91.4, -2.2]], 0.8, 8.2, { hold: true, yaw: HP });
      a.walk("tr2", [a.from("tr2", [87.4, -57.6]), [88.0, -51], [87.75, -46], [87.75, -6.2], [89.6, 0.4], [91.4, 2.2]], 1.3, 8.6, { hold: true, yaw: HP });
      a.hold("tr1", "tru1", "R", 0); a.hold("tr2", "tru2", "R", 0);   // (28.12.2026: החצוצרות בידיהם כל הדרך; עד כאן הופיעו בידיהם ברגע אחד, כשעמדו בשער)
      a.pose("tr1", "trumpet", 9.5, 14.9); a.pose("tr2", "trumpet", 9.5, 14.9);   // TRUMPET_800: החצוצרות ליד הפה מתחילת התקיעה הראשונה ועד סוף האחרונה
      for (const [t, fx] of [[9.95, "tekiaOne"], [11.45, "teruaOne"], [12.95, "tekiaOne"]]) a.fx(fx, t);
      a.tag("tr1", "שלש לפתיחת שערים — ״כשפותחים שערי העזרה היו תוקעים תקיעה תרועה תקיעה״", 9.4, 15.6);
    };
    SC.lamb = (a) => {
      const W0 = LAMB_ADD;   // LAMB_WALK_701: זמן נוסף להליכה מן הכיור אל לשכת הטלאים; כל מה שאחריה נדחה בו
      // the lamb from its chamber - the south-west room of Beit HaMoked (30-courts.js, MOKED_WIDE_211: its doorway to the hall at x -25,
      // z -65.2; the chamber's wall to the aisle at x -23.3)
      a.go("s1", MKP([-23.9, -66.9]), 0, 6.6 + W0, { yaw: -HP });   // MOKED_SHOWN_700: לשכת הטלאים כפי שהיא מוצגת
      { const q = MKW(-25.0, -66.1); a.lamb(q[0], q[1], Math.PI, 6.8 + W0); }
      const way = [[-25.0, -66.1], [-21.8, -66.6], [-19.4, -62.4], [-18, -57.5], [-17.4, -51.4]].map(MKP);
      a.walk("s1", [[-23.9, -66.9], [-21.2, -66.0], [-19.2, -61.4], [-18.8, -55.4], [-19.2, -50.2]].map(MKP), 7.2 + W0, 12 + W0, { yaw: HP });
      a.lambWalk(way, 7.4 + W0, 12.4 + W0, HP);
      a.fx("bleat", 8.2 + W0); a.fx("bleat", 15.4 + W0);   // SOUND_211
      a.go("s2", [-15.4, -49.6], 0, 9 + W0, { yaw: -HP * 0.7 });
      a.hold("s2", "cup", "R", 9 + W0);
      // LAMB_CUP_451 (the user 26.11.2026, a picture: "אין פה דלי של זהב והכהן לא משקה את הטלה"): "משקין את התמיד בכוס של זהב" (Tamid 3:4) -
      // when the lamb has stopped, the one with the golden cup comes to its head, his face to it, and holds the cup at its mouth (until now he
      // stood two amot away and offered the air). Where he stands - model choice
      // CUP_STEP_701 (הסריקה הכללית, 23.12.2026): שתי אמות מן המקום שבו הוא עומד (a.walk). a.go מתחיל תמיד מן המקום שבו הדמות הייתה בסוף השלב הקודם
      // (הכיור), ולכן הכהן עם הכוס נעלם מליד הטלה, ועבר בתשע עשיריות השנייה את כל העזרה - מן הכיור ועד לשם
      a.walk("s2", [[-15.4, -49.6], [-15.35, -51.0]], 12.5 + W0, 13.4 + W0, { yaw: -HP });   // (the lamb stops at -17.4 facing east - 10-core.js lambKit: the head at +z, 0.68 out; its muzzle at about -16.5)
      // CUP_MOUTH_501 (יוני, 9.12.2026: ״הכוס של זהב היא מעל הראש של הטלה״): הוא כורע מול הטלה (הדמות מונמכת, כמו המקבל), ויד ימין
      // עם הכוס לפני פיו - לא מעל ראשו. גובה הפה (כאמה מן הרצפה) - לפי הטלה של הערכה
      // STAND_BENT_700: עומד וכפוף אל הטלה (עד כאן הונמך אל תוך הרצפה)
      a.at("s2", -15.35, -51.0, -HP, 13.45 + W0);
      a.work("s2", () => ({ R: [-16.27, floorAt(-16.4, -51.4) + 0.98, -51.32], lean: 0, stoop: 1 }), 13.5 + W0, 17.5 + W0);
      a.go("b1", [-16.6, -53.8], 0, 9.5 + W0, { yaw: -HP });
      a.hold("b1", "torch1", "R", 9.5 + W0);
      a.set("torches", [1, 0], 9.5 + W0);
      a.pose("b1", "offer", 18 + W0, 22.5 + W0);
      a.tag("s1", "השוחט", 1);
      // LAVER_LEAVE_451 (the user 26.11.2026, a picture of priests standing by the laver: "הם לא עושים קידוש"): when the twelve have
      // sanctified (kiyor12) they no longer stand at its spouts all through this stage, as if waiting to sanctify - they go on to their
      // places: the six to the place of slaughter north of the altar and the two after them (where SC.tobeit sets them; until now they
      // walked there only in the next stage), the two of the keys to the hall's steps (SC.keys). Model choice
      // NINE_FACE_800 (יוני, 29.12.2026, 21:52, עם תמונה: ״הם לא אמורים להיות לכיוון השוחט? למה הם הפוכים?״): פניהם צפונה וגבם אל מקום השחיטה. עכשיו כל אחד פונה אל הטבעת (toRing)
      ["s5", "s6", "s7", "s8", "s9", "s10"].forEach((k, i) => { const p = [45.2 + (i % 3) * 1.4, -37.2 - Math.floor(i / 3) * 1.4]; a.go(k, p, 1.5 + i * 0.4, 13 + i * 0.4, { yaw: toRing(p) }); });
      ["s11", "s12"].forEach((k, i) => { const p = [45.2 + i * 1.4, -40.2]; a.go(k, p, 4 + i * 0.4, 15.5 + i * 0.4, { yaw: toRing(p) }); });
      a.go("s3", [11.6, -1.6], 2, 12, { yaw: -HP }); a.go("s4", [11.6, 1.6], 2.4, 12.4, { yaw: -HP });
    };
    SC.tobeit = (a) => {
      a.gone("cup", 0); a.gone("torch1", 0); a.set("torches", [0, 0], 0);
      const lamb0 = [W.lamb.st.x || -17.4, W.lamb.st.z || -51.4];
      const way = [lamb0, [8, -52.4], [18.6, -52.4], [34.4, -51.0], [36, -47.8], [40.9, RING2[1] - 4.6], [42, RING2[1] - 1.1]];   // ALTAR_NORTH_701: אל הטבעת השנייה במקומה בסידור ובשיטה שנבחרו   // PLATFORM_215: round the ulam's corner and its steps' corner
      a.lambWalk(way, 0.6, 9, 0);
      a.walk("s1", [a.from("s1", [-19.2, -50.2]), [8, -53.8], [18.6, -53.8], [34.6, -52.4], [36, -49.2], [43.4, RING2[1] - 5.4], [43.5, RING2[1] - 2.4]], 0.4, 9, { yaw: -HP });
      ["s5", "s6", "s7", "s8", "s9", "s10"].forEach((k, i) => { const p = [45.2 + (i % 3) * 1.4, -37.2 - Math.floor(i / 3) * 1.4]; a.go(k, p, 1 + i * 0.3, 11 + i * 0.3, { yaw: toRing(p) }); });   // NINE_FACE_800
      // NINE_215: the meal, the cakes and the wine (Tamid 4:3 - the nine who carry to the ramp) come out of the hall after them, and wait
      // behind them (model choice); until 2.0.14 they stayed in the hall and were set by the row of the nine at once, 50 amot away
      ["s11", "s12", "s13"].forEach((k, i) => { const p = [45.2 + i * 1.4, -40.2]; a.go(k, p, 2.8 + i * 0.3, 13 + i * 0.3, { yaw: toRing(p) }); });
      a.tag("s1", "השוחט", 1.5);
    };
    SC.keys = (a) => {
      a.go("s3", [11.6, -1.6], 0, 11, { hold: true, yaw: -HP });
      a.go("s4", [11.6, 1.6], 0.3, 11.3, { hold: true, yaw: -HP });
      a.hold("s3", "teni", "R", 0); a.hold("s4", "kuz", "R", 0);
      a.tag("s3", "הטני", 3); a.tag("s4", "הכוז", 3);
    };
    SC.gate = (a) => {
      // to the northern wicket (50-heichal.js: the Sages' way - from the wicket to the cell, from the cell into the heichal)
      a.walk("s3", [a.from("s3", [11.6, -1.6]), [6.4, -12], [3.4, -18.6], [0.4, -19]], 0, 4.4, { hold: true });
      a.hide("s3", 4.6);
      a.at("s3", -6.4, -2.8, HP, 14, { pose: "stand" });
      a.ramp("gate", 0, 1, 10, 15.5);
      a.fx("gate", 10);
      for (const i of lampSets().five) a.lamp(i, 1, 0, 2, 3);   // by now five have gone out (the morning finds two burning, 3:9)
      a.tag("s3", "הפשפש הצפוני", 0.5, 4.6);
    };
    SC.inner = (a) => {
      // DISHUN_HANDS_702 (סקר השלבים, 29.12.2026): ״נכנס ונטל הטני והניחו לפניו, והיה חופן ונותן לתוכו, ובאחרונה כבד את השאר לתוכו והניחו ויצא״ (תמיד ג, ט; 88:21). עד כאן עמד ונענע את ידיו מעל
      // המזבח. עכשיו הוא מתכופף ומניח את הטני, חופן בשתי כפיו מן הגג, מעביר אל מעל הטני ומרפה - ארבע פעמים. מספר הפעמים, הדרך והזמנים - בחירת מודל
      const g = GA(), sp = [g.x + 1.5, g.z], tn = [g.x + 1.12, g.z + 0.98], ty = floorAt(tn[0], tn[1]), T0 = 5.8, CY = 1.36, N7 = 4, T1 = T0 + CY * N7;
      a.walk("s3", [a.from("s3", [-6.4, -2.8]), [-24, -1.4], sp], 0, 4.2, { hold: true, yaw: -HP });
      a.setDown("s3", "teni", [tn[0], ty, tn[1]], 5.3); a.put("teni", tn[0], null, tn[1], 5.3); a.face("s3", -HP + 0.25, 5.6);
      a.work("s3", (t) => {
        const n = (t - T0) / CY, u = clamp(n - Math.floor(n), 0, 1), go = smooth(clamp((u - 0.3) / 0.28, 0, 1)) * (1 - smooth(clamp((u - 0.78) / 0.22, 0, 1))), op = smooth(clamp((u - 0.58) / 0.14, 0, 1)) * (1 - smooth(clamp((u - 0.86) / 0.14, 0, 1)));
        const side = 0.1 * ((Math.floor(n) % 2) * 2 - 1), A7 = [g.x + 0.08, g.top + 0.1, g.z + side], B7 = [tn[0] - 0.02, ty + 1.12, tn[1]], C = [lerp(A7[0], B7[0], go), lerp(A7[1], B7[1], go) + 0.34 * Math.sin(Math.PI * go) * (go < 1 ? 1 : 0), lerp(A7[2], B7[2], go)];
        const gather = u < 0.3 ? 1 - smooth(u / 0.3) : 0, h = 0.066 + 0.2 * gather + 0.05 * op, y = lerp(-HP, -0.45, go), sn = Math.sin(y), c = Math.cos(y), H7 = (sd) => ({ P: [C[0] + c * sd * h, C[1] - 0.02 * gather, C[2] - sn * sd * h], F: [sn, -0.22 - 0.25 * op, c], N: [-c * sd * (0.35 + 1.4 * gather + 1.2 * op), 1 - 0.75 * gather - 0.7 * op, sn * sd * (0.35 + 1.4 * gather + 1.2 * op)] }), R = H7(-1), L = H7(1);
        W.figs.s3.st.yaw = lerp(-HP + 0.12, -0.5, smooth(clamp((u - 0.24) / 0.3, 0, 1)) * (1 - smooth(clamp((u - 0.8) / 0.2, 0, 1))));   // (פונה בגופו אל הטני וחוזר)
        N.palmK = u < 0.28 ? clamp((u - 0.12) / 0.16, 0, 1) : u < 0.6 ? 1 : clamp(1 - (u - 0.6) / 0.16, 0, 1); N.palmWho = "s3"; N.palmM = "ash";
        return { R: R.P, L: L.P, palm: { R, L, shape: "cup" }, lean: 0, stoop: 1, bend: 0.25, tIn: 0.4, tOut: 0.45 };
      }, T0, T1);
      a.fx("coals", T0 + 0.7);   // SOUND_211
      a.ramp("ashGold", 1, 0, T0 + 0.2, T1 - 0.6);
      a.ramp("teniAsh", 0, 1, T0 + 0.8, T1 - 0.3);
      a.walk("s3", [sp, [sp[0] + 6.4, sp[1]]], 11.9, 14.6, { back: true, yaw: -HP });   // BACK_OUT_702; היציאה - בראש השלב הבא
      a.walk("s3", [[sp[0] + 6.4, sp[1]], [-20, -0.8]], 14.6, 16, { yaw: HP });
    };
    const toMenorah = (a, k, t0, t1, hold) => {
      const w = menorahWay(), p = a.from(k, [11.6, 1.6]);
      a.walk(k, [p, [-6, 1.4], [-29, 3], w.pre, w.ap, w.stand], t0, t1, { hold, yaw: w.yaw });
      a.at(k, w.stand[0], w.stand[1], w.yaw, t1 + 0.05, { y: w.y });
      return w;
    };
    // RIGHT_LAMP_702: הצעדים הקטנים שעל האבן שלפני המנורה - seq: [[שנייה, נר], ...]; t1 - חוזר לאמצע; עד t2. ימינו מול הנר, ולא יותר מחצי אמה לכל צד (האבן רחבה אמה וחצי)
    const lampSteps = (a, k, w, seq, t1, t2) => {
      if (a.tau < seq[0][0] - 0.6 || a.tau >= t2) return;
      const c = Math.cos(w.yaw), sn = Math.sin(w.yaw), off = (i) => { const q = SH.menorah.lampPos(i), dx = q[0] - w.stand[0], dz = q[2] - w.stand[1]; return clamp(dx * c - dz * sn + 0.2, -0.42, 0.5); };
      let s7 = 0; for (const [t, i] of seq) s7 = lerp(s7, off(i), smooth(clamp((a.tau - t + 0.55) / 0.7, 0, 1))); s7 *= 1 - smooth(clamp((a.tau - t1) / 0.8, 0, 1));
      a.at(k, w.stand[0] + c * s7, w.stand[1] - sn * s7, w.yaw, seq[0][0] - 0.6, { y: w.y });
    };
    SC.lamps5 = (a) => {
      const L = lampSets();
      for (const i of L.five) a.lamp(i, 0, 0, 0, 0.1);
      { const p = a.from("s3", null); if (p && p[0] < 8) a.walk("s3", [p, [-6, -1.6], [10.6, -2.6]], 0, 3.6, { yaw: HP }); }   // DISHUN_HANDS_702
      const w = toMenorah(a, "s4", 0, 5, true);
      const w7 = lampSteps(a, "s4", w, L.five.map((i, n) => [6 + n * 2.6, i]), 19.6, 26.4);   // RIGHT_LAMP_702: פוסע מעט לצד, כך שכל נר לפני ימינו
      a.hold("s4", "kuz", "L", 5.3);   // RIGHT_LAMP_702: הכוז בשמאלו כל הזמן, ובימינו הוא מטיב
      L.five.forEach((i, n) => {
        const t = 6 + n * 2.6;
        a.trim("s4", i, t, t + 2.6);   // LAMPS_HANDS_219: his hand at this lamp while it is dressed (and lit, in the Rambam's reading)
        if (L.light) a.lamp(i, 0, 1, t + 1.8, t + 2.4);   // the Rambam: "ומדליק נר שכבה" (3:12)
      });
      a.put("kuz", w.kuz[0], w.kuzY, w.kuz[1], 24.6, w.yaw);
      a.face("s4", Math.atan2(w.kuz[0] - w.stand[0], w.kuz[1] - w.stand[1]), 22.2);   // (פונה אל המעלות, ואז מתכופף)
      a.setDown("s4", "kuz", [w.kuz[0], w.kuzY, w.kuz[1]], 24.6); void w7;   // (מתכופף ומניחו על המעלה השנייה; עד כאן ירד הכוז לבדו)
      a.walk("s4", [w.stand, w.ap, w.pre, [-29, 3], [-6, 1.4], [10.6, 2.6]], 26.5, 29.6, { yaw: HP });
      a.tag("s4", "מטיב חמש נרות", 6, 21);
    };
    // RING_NECK_501 (יוני, 9.12.2026: ״הטלה לא נכנס בטבעת״): הטלה העקוד שוכב כך שצווארו עובר בתוך הטבעת השנייה - הטבעת עומדת
    // (מישורה ממזרח למערב), והצוואר עובר בה מצפון לדרום; הראש מעבר לה, בדרום (״ראשו לדרום״), והגוף בצפון. ברטנורא (מידות ג, ה):
    // ״שמכניסים בהן צוואר הבהמה בשעת שחיטה״. עד כאן הטלה שכב 0.8 אמה ממזרח לטבעת. LAMB_AT - מקומו; כל העומדים סביבו זזים עמו
    const LAMB_AT = () => [RING2[0] - 0.75, RING2[1] - 0.48];
    // LAMB_CARRY_701 (הבדיקה של הידיים, 23.12.2026): הבהמה השחוטה נישאה בגובה המותניים, בתוך גופו של הנושא, מתחת לידיו (ובעבודת הבוקר נשארה על הארץ
    // עד שהופיעה על האונקלי). עכשיו הנושא עומד ליד גבה, מתכופף, אוחז אותה מתחתיה בשתי ידיו, מרים אותה ונושא אותה לפניו על זרועותיו. נמדד במסגרת
    // הדמות: הגב 0.21 לפני הבטן, הבהמה באמצע הגוף, ותחתיתה על אמות הידיים (הידיים בגובה 2.03, 0.71 לפניו). באיל - הכול פי 1.12. הזמנים - בחירת מודל
    const CARRY_AT = (lx, lz) => [lx + 1.3, lz + 0.165 * (TM.ram ? 1.12 : 1)];   // ממזרח לגב, פניו מערבה
    // FLAY_STAND_701 (הבדיקה של הידיים, 23.12.2026): המפשיט עמד קרוב מדי (1.13 אמות מן האונקלי) ונטוי לפנים, וכשהעבודה ירדה נכנסו מרפקיו אל תוך גופו, והידיים לא הגיעו
    // אל הבהמה (עד 0.19 אמה). עכשיו 1.3 ממנו, זקוף, ומתכופף רק ככל שהעבודה יורדת (stoopFor) - זרועות כמעט ישרות. המרחק - בחירת מודל
    const FLAY_AT = (hx, hz) => [hx + 0.975, hz + 0.86];
    const HANG_IN = 0.3;   // LAMB_HANG_702: כמה אחרי שהגיע אל האונקלי הבהמה כבר תלויה עליו (ובינתיים - מן הזרועות אליו)
    // מקום הבהמה וכיוונה בדרך מן הזרועות (s.hk 0) אל האונקלי (1): אמצע הגוף עובר ביושר אל האונקלי, בגובה החזה, והגוף מתהפך סביבו. C - אמצע הגוף
    const _hgM = new Matrix4(), _hgP = new Vector3(), _hgQ = new Quaternion(), _hgS = new Vector3(), _hgE = new Euler();
    const hangXf = (s) => {
      const Hg = W.hung, h = HOOK(), g7 = Hg.fleece.g, k = s.hk || 0, K = TM.ram ? 1.12 : 1; Hg.H.position.set(h[0], h[1], h[2]); Hg.H.rotation.set(-0.33, Math.PI, 0); Hg.H.scale.setScalar(K); Hg.H.updateMatrix(); Hg.fleece.W.updateMatrix(); g7.updateMatrix();
      _hgM.copy(Hg.H.matrix).multiply(Hg.fleece.W.matrix).multiply(g7.matrix).decompose(_hgP, _hgQ, _hgS);
      const cen = (u) => { const fi = -HP * (1 - u); return new Vector3(-0.83 * Math.sin(fi) - 0.3 * (1 - u), 0.83 * Math.cos(fi) + 0.32 * (1 - u), 0).multiplyScalar(K); };   // (אמצע הגוף במסגרת הבהמה - 10-core.js, "hang")
      const Q = new Quaternion().setFromEuler(_hgE.set(0, s.yaw, 0)), C = cen(0).applyQuaternion(Q).add(new Vector3(s.x, s.y, s.z)).lerp(cen(1).applyQuaternion(_hgQ).add(_hgP), k); C.y += 0.12 * Math.sin(Math.PI * k); Q.slerp(_hgQ, k);
      return { P: cen(k).applyQuaternion(Q).negate().add(C), Q, C };
    };
    const liftCarry = (a, k, lx, lz, tB, tU, tG) => {   // tB: מתכופף; tU: הבהמה על זרועותיו; tG: נתלית
      const K = TM.ram ? 1.12 : 1, pk = CARRY_AT(lx, lz), fy = floorAt(lx, lz), u0 = tB + 0.75, up = (t) => smooth(clamp((t - u0) / (tU - u0), 0, 1));
      a.work(k, (tau) => { const u = up(tau), x = lerp(lx + 0.72 * K, pk[0] - 0.71, u), y = lerp(fy + 0.2, fy + 2.0, u); return { R: [x, y, pk[1] - 0.27], L: [x, y, pk[1] + 0.27], lean: 0, stoop: 1, tIn: 0.75, out1: true }; }, tB, tU);   // (עד אחרי tU: הידיים אינן יורדות ממנה לפני שהנשיאה מתחילה)
      a.pose(k, "carry", tU);
      return () => {   // (אחרי הדרך שלו - a.walk - שמקומו כבר ידוע)
        if (a.tau < u0 || a.tau >= tG + HANG_IN) return;
        const q = W.figs[k].st, u = up(a.tau), yw = softYaw(W.figs[k]), sn = Math.sin(yw), c = Math.cos(yw), fw = 0.21 + 1.05 * K, sd = 0.165 * K;   // TURN_SOFT_702: הבהמה פונה עם גופו
        Object.assign(W.lamb.st, { vis: true, pose: "bound", x: lerp(lx, q.x + sn * fw - c * sd, u), z: lerp(lz, q.z + c * fw + sn * sd, u), y: lerp(fy, q.y + 1.89, u), yaw: lerp(0, yw + HP, u) });
        if (a.tau > tG - 0.45) {   // LAMB_HANG_702: ושתי ידיו עמה, אחת בכל קצה של גופה, עד שהיא תלויה - ומשם אל תחילת ההפשט, למעלה
          const S = W.lamb.st; Object.assign(S, { pose: "hang", hk: smooth((a.tau - tG + 0.45) / (0.45 + HANG_IN)) }); if (!W.hung) return;
          const X = hangXf(S), kk = S.hk, C = X.C, ax = new Vector3(0, 0, 1).applyQuaternion(X.Q), h = HOOK(), w = smooth(clamp((a.tau - tG + 0.1) / 0.2, 0, 1));
          const to = new Vector3(q.x - C.x, q.y + 1.9 - C.y - 0.5 * (1 - kk), q.z - C.z); to.addScaledVector(ax, -to.dot(ax)).normalize();
          const ul = Math.hypot(q.x - h[0], q.z - h[2]) || 1, U = [(q.x - h[0]) / ul, (q.z - h[2]) / ul];   // (hands של ההפשט, בתחילתו)
          const at = (e) => { const p = C.clone().addScaledVector(ax, 0.24 * e - 0.25 * kk).addScaledVector(to, 0.2 * K), f = e < 0 ? [h[0] + U[0] * 0.22 + U[1] * 0.1, F + 2.95, h[2] + U[1] * 0.22 - U[0] * 0.1] : [h[0] + U[0] * 0.27 - U[1] * 0.18, F + 3.09, h[2] + U[1] * 0.27 + U[0] * 0.18];
            return [lerp(p.x, f[0], w), lerp(p.y, f[1], w), lerp(p.z, f[2], w)]; };
          a.work(k, () => ({ R: at(-1), L: at(1), lean: 0, bend: 0.2 * Math.sin(Math.PI * kk), in1: true, out1: true }), tG - 0.45, tG + HANG_IN);
        }
      };
    };
    SC.akedah = (a) => {
      const [rx, rz] = RING2, [lx, lz] = LAMB_AT(), ox = lx - rx, oz = lz - (rz - 0.9);
      a.lamb(lx, lz, 0, 0, "bound");   // "ראשו לדרום ופניו למערב" - the neck in the ring, the head south of it, the body north of it
      [["s5", 39.6 + ox, rz - 0.8 + oz, HP], ["s6", 39.6 + ox, rz - 1.9 + oz, HP], ["s7", 39.7 + ox, rz - 3 + oz, HP],   /* STAND_BENT_700: אמה מערבה - המקבל עומד עכשיו לפניהם, כפוף */ ["s8", 41.6 + ox, rz - 3.9 + oz, 0], ["s9", 42.8 + ox, rz - 3.9 + oz, 0], ["s10", 44 + ox, rz - 3.4 + oz, -HP * 0.6]]
        .forEach(([k, x, z, yaw], i) => { a.go(k, [x, z], 0.3 + i * 0.15, 3.6 + i * 0.15, { yaw }); a.pose(k, "hold", 4 + i * 0.1); });
      // KNIFE_ON_NECK_700: השוחט ממזרח לצוואר ממש (עד כאן אמה מצפון לו - תלש ושחט באוויר)
      const SB = SBV(), thA = [lx + W.lamb.thL.x, lz + W.lamb.thL.z], thYA = floorAt(thA[0], thA[1]) + (W.lamb.thL ? W.lamb.thL.y : 0.32);
      a.go("s1", [thA[0] + SB.sx, thA[1] + SB.sz], 0.8, 3.2, { yaw: SB.sy });   // "השוחט עומד במזרח ופניו למערב"
      a.go("s2", [thA[0] + SB.mx, thA[1] + SB.mz], 0, 8, { yaw: HP });   // STAND_BENT_700: המקבל ממתין במקום שבו יקבל
      a.hold("s2", "mizrak", "R", 8.2);
      a.tag("s2", "המקבל — הזורק", 9);
      a.tag("s1", "השוחט", 9);
      a.hold("s1", "knife", "R", 3.4);   // KNIFE_A2
      a.pose("s1", "hold", 3.6);
      // TAMID_SHECHITA_488: before the slaughter the wool is plucked from the place of the cut (Chullin 30b; the Rema, YD 24:8) - the
      // slaughterer bowed over its neck (the knife in his hand - KNIFE_A2)
      // STAND_BENT_700: עומד וכפוף אל הצוואר - שמאלו תולשת את הצמר שעל הגרון, וימינו (והסכין בה) לידו
      a.work("s1", (tau) => { const w = Math.sin(tau * 6) * 0.03; return { R: [thA[0] + 0.42, thYA + 0.3, thA[1] - 0.02], L: [thA[0] + 0.06, thYA + 0.1 + Math.abs(w), thA[1] + 0.05 + w], lean: 0, stoop: 1, top: 1.12 }; }, 5.2, 9.8);
      a.lambSet("pluck", 0, 1, 5.6, 9.4);
      a.tag("s1", "תולש את הצמר שבצוואר", 5.2, 9.8);
    };
    // STAND_BENT_700: מקומות העומדים בשחיטה ובקבלה, מן הגרון (th): השוחט ממזרח לצוואר (sx, sz), פניו למערב; המקבל ממערב־צפון לו
    // (mx, mz), פניו למזרח, וימינו אוחזת את ידית המזרק ב־(hx, hy, hz) כך שפי המזרק תחת החתך. שניהם עומדים וכפופים. בחירות מודל
    // MZ_TILT_700: היד במקום אחר (עד כאן 0.113, 0.309, 0.102), כך שבנטייה החדשה פי המזרק 0.035 תחת החתך, במרכזו
    // KNEES_702: השוחט מעט דרומה (z 0.6, היה 0.3) ופניו אל הגרון ממש (sy), והעין מדרום ומעט ממערב (15 מעלות) - הראשים של השניים נראים כל אחד לעצמו
    const SBV = () => ({ sx: 1.28, sz: 0.6, sy: Math.atan2(0.1 - 1.28, 0.2 - 0.6), mx: -1.35, mz: -0.55, hx: 0.307, hy: 0.342, hz: -0.069, cam: [-0.8, 1.35, 3.48, -0.05, 0.95, -0.1] });   // (המבט: יוני, 25: ״תקריב יותר רק שלא יחתך האדם״ - 3.55 אמות במקום 4.3; שתי הדמויות שלמות, עם המגבעת)
    // HOLACHA_701 (דיווח משתמש, 23.12.2026: ״בהדגמת עולת בהמה ובהדגמת שלמים, בין זריקה אחת לשנייה המצלמה בורחת לרצפה, במקום לעקוב אחרי הכהן שמוליך את הדם -
    // מצוות הולכה, אחת מארבע עבודות״): שבעים אמה סביב המזבח, בשלוש שניות וחצי - הכהן רץ, והעין קיצרה את דרכה דרך הרצפה. עכשיו ההליכה ארוכה בשלוש שניות, והעין הולכת
    // עמו: מחוץ למזבח, מעט אחריו ומעליו, ופניה אליו כל הדרך. ובמקום שמשהו מסתיר אותו - העין עולה. וכן בתמיד של עבודת הבוקר. המרחק, הגובה והקצב - בחירת מודל
    const HOL_ADD = 3, HOL_PTS = () => [A(72.4, -20.4), A(71.6, -21.4), A(38.2, -21.2), A(38.2, 13.6)], holMemo = new Map();
    const holEye = (t0, T0, name, ptsF) => hold(() => holEye0(t0, T0, name, ptsF));   // CHEL_FAST_800
    const holEye0 = (t0, T0, name, ptsF) => {   // name, ptsF: דרך אחרת (ההולכה הראשונה, מן הבהמה אל הקרן המזרחית־צפונית)
      if (!W) return [];
      const L = SH.kiyorLayout, key = [D, isYose(), !!(SH.ramps && SH.ramps.tosafot), (L && L.key) || "", name || "", name ? SH.slaughterZ || 0 : ""].join("|");
      let K = holMemo.get(key);
      if (!K) {
        K = [];
        const P = pathOf(avoidKiyor(ptsF ? ptsF() : HOL_PTS(), true)), c0 = A(ACX, ACZ), n = 15;
        for (let i = 1; i <= n; i++) {
          const u = i / (n + 0.6), d = P.len * lerp(u, smooth(u), 0.35), q = pathAt(P, d), a = pathAt(P, d - 6), b = pathAt(P, d + 6);
          let ox = q.x - c0[0], oz = q.z - c0[1]; const ol = Math.hypot(ox, oz) || 1; ox /= ol; oz /= ol;
          let gx = b.x - a.x, gz = b.z - a.z; const gl = Math.hypot(gx, gz) || 1; gx /= gl; gz /= gl;
          const pts = [[q.x, q.y + 2.8, q.z], [q.x, q.y + 1.4, q.z]], E0 = (h) => [q.x + ox * 7.4 - gx * 4.2, q.y + h, q.z + oz * 7.4 - gz * 4.2];
          const clear = (E) => pts.every((p) => { const s1 = SH.sightHit(E, p); return s1 == null || s1 >= Math.hypot(p[0] - E[0], p[1] - E[1], p[2] - E[2]) - 0.4; });
          let E = E0(5.4); if (fnc(SH.sightHit)) for (const h of [5.4, 7.5, 10, 13, 16]) { const e = E0(h); if (clear(e)) { E = e; break; } }
          K.push([u, E, [q.x, q.y + 1.9, q.z]]);
        }
        // (גובה העין מוחלק, שלא תקפוץ בין נקודה לנקודה)
        const hs = K.map((k) => k[1][1]); K.forEach((k, i) => { k[1][1] = Math.max(hs[i], (hs[Math.max(0, i - 1)] + hs[i] + hs[Math.min(hs.length - 1, i + 1)]) / 3); });
        holMemo.set(key, K);
      }
      return K.map(([u, E, T]) => [t0 + T0 * u, E, T]);
    };
    { const L = DATA.stages && DATA.stages.dam; if (L && !L.add701) { L.add701 = HOL_ADD; L.dur += HOL_ADD; L.caps = (L.caps || []).map(([t, w]) => [t < 9 ? t : t + HOL_ADD, w]); } }
    // KNIFE_THROAT_701 (דיווח משתמש, 23.12.2026: ״בהדגמת עולת בהמה וחטאת בהמה הבעלים שוחט מהעורף״): הבהמה שוכבת על צדה, גבה למזרח וגרונה למערב ומעט לדרום,
    // והשוחט עומד במזרחה. עד כאן הלהב שכב אופקי ממזרח למערב, והידית בצד העורף - הוא נכנס אל הצוואר מן העורף. עכשיו הוא יורד מעל הצוואר אל צדו האחר: הלהב נוגע
    // בגרון מבחוץ, החוד פונה אל הצוואר, והידית למעלה, בצד השוחט. t - ההולכה וההובאה (לאורך הלהב), dep - עומק החתך, up - ההרמה בסוף.
    // מוחזר: p - הנקודה שבלהב על הגרון, d - מן הידית אל הקצה, e - לאן פונה החוד, h - מקום היד. הזווית (ארבעים מעלות מעל אמצע הגרון) - בחירת מודל
    const THROAT_N = [-0.614, 0.789], THROAT_R = 0.15, THROAT_A = 0.7;   // (כיוון הגרון - 10-core.js: nv, בטלה הקשור; עובי הצוואר שם)
    const onThroat = (th, thY, t, dep, up) => {
      const c = Math.cos(THROAT_A), s2 = Math.sin(THROAT_A), rad = [c * THROAT_N[0], s2, c * THROAT_N[1]], hd = [-s2 * THROAT_N[0], c, -s2 * THROAT_N[1]];   // (החוצה מן הצוואר; ואל הידית)
      const r = THROAT_R + 0.012 - 0.055 * dep * (1 - up) + 0.3 * up, q = [th[0] - THROAT_R * THROAT_N[0] + r * rad[0] + t * hd[0], thY + r * rad[1] + t * hd[1] + 0.12 * up, th[1] - THROAT_R * THROAT_N[1] + r * rad[2] + t * hd[2]];
      return { p: q, d: [-hd[0], -hd[1], -hd[2]], e: [-rad[0], -rad[1], -rad[2]], h: [q[0] + 0.33 * hd[0], q[1] + 0.33 * hd[1], q[2] + 0.33 * hd[2]] };
    };
    SC.dam = (a) => {
      const [rx, rz] = RING2, [lx, lz] = LAMB_AT();
      a.lamb(lx, lz, 0, 0, "bound");
      // TAMID_SHECHITA_488: "שחט השוחט, וקבל המקבל" - the knife across the throat (bowed over it), the head parted a little, the blood
      // running into the mizrak; the receiver down on his knees by the neck, the mizrak under it (the kit has no knees: the figure lowered
      // as it is, its robe to the floor), until he rises and goes to the horn (his walk from 2.2, below)
      const th = [lx + W.lamb.thL.x, lz + W.lamb.thL.z];
      // MIZRAK_UNDER_501: המקבל נמוך יותר (היה 0.85 בתוך הרצפה), והמזרק נוטה אל הצוואר כל זמן הקבלה - פיו תחת החתך
      const SB = SBV(), thY0 = floorAt(th[0], th[1]) + (W.lamb.thL ? W.lamb.thL.y : 0.32);
      a.at("s2", th[0] + SB.mx, th[1] + SB.mz, HP, 0, { pose: "hold" });
      a.work("s2", () => ({ R: [th[0] + SB.hx, thY0 + SB.hy, th[1] + SB.hz], lean: 0, stoop: 1 }), 0, 2.15);   // STAND_BENT_700
      a.ramp("mzTilt", 0, 1, 0, 0.45);
      a.ramp("mzTilt", 1, 0, 1.95, 2.35);
      // KNIFE_ON_NECK_700 (יוני, 19.12.2026: ״הסכין לא נוגעת בבהמה ולא נוצר חתך!... בדוק זאת בכל הקרבנות״): גם בתמיד - השוחט כורע אל
      // הצוואר, הלהב לרוחב הגרון, בהולכה והובאה, ושמאלו על הראש (עד כאן תנוחת ״rub״: שתי ידיו למטה, והסכין בכיוון היד)
      {
        const sw0 = [th[0] + SB.sx, th[1] + SB.sz], thY = thY0;
        const knf = (tau) => onThroat(th, thY, tau >= 0.1 && tau < 1.0 ? Math.sin((tau - 0.1) * 9) * 0.07 : 0, clamp((tau - 0.2) / 0.7, 0, 1), smooth(clamp((tau - 1.1) / 0.5, 0, 1)));   // KNIFE_THROAT_701
        if (a.tau < 1.9) {
          a.at("s1", sw0[0], sw0[1], SB.sy, 0);
          N.knAim = knf(a.tau);
          a.work("s1", (tau) => ({ R: knf(tau).h, L: [th[0] + 0.08, thY + 0.2, th[1] + 0.33], lean: 0, stoop: 1, top: 1.12 }), 0, 1.9);
        } else a.at("s1", sw0[0], sw0[1], SB.sy, 1.9);
      }
      a.lambSet("cut", 0, 1, 0.2, 0.9);
      a.lambSet("sep", 0, 1, 0.9, 1.6);
      a.lambSet("bleed", 0, 0.2, 0.9, 1.1);
      a.lambSet("bleed", 0.2, 0, 1.8, 2.1);
      a.set("mizrak", 1, 1.6);
      const ne = A(72.4, -20.4), sw = A(38.2, 13.6), ys = YS(13.9);
      a.walk("s2", [a.from("s2", [th[0] + SB.mx, th[1] + SB.mz]), [th[0] + SB.mx - 0.15, th[1] + 1.3], [rx - 0.6, altN() < -12 ? altN() - 1.3 : -9.6], A(71.6, -21.4), ne], 2.2, 5.6, { hold: true, yaw: -Math.PI / 4 });
      a.pose("s2", "throw", 5.8, 7.6);
      a.blood("ne", 6.0, 7.6);   // BLOOD_THROW_A2: the jet seen (6.6 .. 7.4 until now)
      const H = HOL_ADD;   // HOLACHA_701
      a.walk("s2", [ne, A(71.6, -21.4), A(38.2, -21.2), sw], 7.8, 11 + H, { hold: true, yaw: Math.PI * 0.75 });
      a.pose("s2", "throw", 11.2 + H, 13.0 + H);
      a.blood("sw", 11.4 + H, 13.0 + H);
      a.walk("s2", [sw, ys], 14 + H, 15.2 + H, { yaw: Math.PI });
      a.pose("s2", "pour", 16 + H, 19 + H);
      a.blood("ys", 16.6 + H, 18.6 + H);
      a.set("mizrak", 0, 18.6 + H);
      a.tag("s2", "הזורק", 0.5);
    };
    // TAMID_HEFSHET_488: the hanging, the flaying and the cutting (Tamid 4:2-4:3) - the slaughterer (s1) carries the slain lamb from the
    // ring to the hook and hangs it by its hock, flays it down to the chest, and cuts it limb by limb; each of the nine comes to him for
    // the limb he won, in the Mishnah's order, and goes back to wait in a row south of the pillars (the next stage brings them to their row
    // by the altar). The first: the head, then the right hind leg; the second: the forelegs; the sixth: the entrails in their dish (the
    // cleaning, "על שלחנות של שיש שבין העמודים", not shown); the fourth: the breast, then the neck; the fifth: the two flanks; the third:
    // the tail with the fat tail, and the left hind leg. The times of each - model choices
    // CARRY_PACE_701 (23.12.2026): הדרך מן הטבעת אל האונקלי - כעשרים וארבע אמות - נעשתה בפחות משתי שניות, בריצה, ודרך אחד מן האוחזים בטלה שעומד בצפונו. עכשיו בהליכה
    // (כארבע אמות בשנייה), ממזרח לעומדים, בין שתי עמודות של טבעות; וכל מה שאחרי התלייה מתאחר (later). CARRY_WAY - הדרך. הזמנים - בחירת מודל
    // (במעבר שבין השולחנות המערביים עומדים בעבודת הבוקר שלושה כהנים, ולכן הוא עובר במעבר שממזרחו)
    const CARRY_WAY = (pick, at) => { const [rx, rz] = RING2, h = HOOK(), z1 = Math.min(rz - 1.4, Math.max(rz - 7.4, h[2] + 14.4)); return [pick, [rx + 2.8, rz - 1.4], [rx + 2.8, z1], [h[0] + 1, z1 - 1.2], [h[0] + 2.7, z1 - 2.8], [h[0] + 2.7, Math.min(z1 - 2.9, h[2] + 6.4)], at]; };
    // המבט אחרי הנושא, מן הטבעת אל האונקלי: ממערב לדרכו ומעליו. t0, t1 - תחילת ההליכה וסופה
    const carryEye = (t0, t1) => { const T = (u) => t0 + (t1 - t0) * u; return [[t0 + 0.3, RK(44, F + 6, -24), RK(42, F + 1, -30)], [T(0.4), RK(43, F + 6.5, -29.5), RK(46.5, F + 1.5, -37.5)], [T(0.65), HK(43.4, F + 6.5, -34), HK(51, F + 1.5, -41)],
      [T(0.82), HK(43.6, F + 5.2, -41), HK(51.2, F + 1.6, -47)], [t1 + 0.15, HK(45.2, F + 3.6, -46.0), HK(49.3, F + 1.7, -51.6)]]; };
    SC.hefshet = (a) => {
      const [rx, rz] = RING2, h = HOOK(), hx = h[0], hz = h[2], at = FLAY_AT(hx, hz);   // (he stands by the lamb's side, east of it - it is seen)
      const [lx, lz] = LAMB_AT();
      a.lamb(lx, lz, 0, 0, "bound");
      a.lambGone(3.1 + HEF_ADD + HANG_IN);
      a.gone("mizrak", 0);
      // LAMB_CARRY_701: קודם מרים את הטלה על זרועותיו, ואז נושא אותו אל האונקלי; הסכין אינה בידו כשהוא נושא, והיא חוזרת בהפשט
      a.gone("knife", 0.3); a.hold("s1", "knife", "R", 3.2 + HEF_ADD);
      { const pick = CARRY_AT(lx, lz); a.walk("s1", [a.from("s1", [lx + 2.25, lz - 0.62]), pick], 0, 0.4, { yaw: -Math.PI / 2 });
        const put = liftCarry(a, "s1", lx, lz, 0.4, 2.1, 3.1 + HEF_ADD);
        a.walk("s1", CARRY_WAY(pick, at), 2.15, 3.1 + HEF_ADD, { carry: true, yaw: Math.atan2(-0.85, -0.75) });   // ARMS_SIDE_701: פניו אל התלוי ממש (היה מוסט בעשר מעלות, ויד שמאל נשלחה לימינו)
        put(); }
      a = a.later(HEF_ADD);   // CARRY_PACE_701
      a.set("hung", 1, 3.1 + HANG_IN);
      a.ramp("flay", 0, 0.62, 3.4, 10);
      a.set("hHead", 1, 10.6);
      a.ramp("flay", 0.62, 1, 14.8, 18.6);
      a.set("hFore", 1, 20.8);
      a.set("hRH", 1, 23.6);
      // CARCASS_702: ״קרעו ונמצא כולו גלוי לפניו״; וכל נתח - ברגע שהוא נחתך וניתן (הזמנים: PASS, למטה)
      a.set("hShk", 1, 13.2); a.set("hOpen", 1, 25.4); a.set("hBrs", 1, 30.2); a.set("hFlR", 1, 33.4); a.set("hNck", 1, 35.8); a.set("hFlL", 1, 38.4);
      a.set("hung", 0, 41.42);
      // FLAY_HANDS_501 (יוני, 9.12.2026: ״בהפשט, הידיים מחבקות את הטלה במקום להפשיט אותו, וגם אותו דבר הסכין, בכלל לא נמצא אחרי הטלה״):
      // יד ימין עם הסכין על הטלה התלוי, בקו שבו העור נפרד (הוא יורד עם ההפשט), ויד שמאל מושכת את העור מעליו; בין ההפשטות - הסכין
      // במקום האבר שהוא מנתח עכשיו (הראש למטה, הרגליים האחוריות למעלה). הגבהים - בחירת מודל
      // PASS_LIMB_702 (יוני, 27.12.2026: ״שהכול יהיה טבעי ואמיתי יותר״; ודיווח מאוצריא: ״אינו מוסר מיד ליד״): עד כאן כל אבר דילג מן הטלה אל ידי הזוכה בו, והמנתח לא נתן דבר. עכשיו
      // הוא חותך, והאבר בשמאלו; הוא פונה אל הזוכה, מושיט, וזה נוטל את החלק ביד שבה הוא נושא אותו (תמיד ד, ג) - הראש בימינו, הרגל בשמאלו; ואת הכרעיים והקרביים
      // הוא נותן אל תוך הבזך שביד השישי. מקומות העמידה והזמנים - בחירת מודל
      const GAP = 1.75, TK = [at[0] + 0.4506 * GAP, at[1] + 0.8927 * GAP], yT = Math.atan2(0.4506, 0.8927), yK = yT + Math.PI, yF7 = Math.atan2(-0.85, -0.75), dY = yT - yF7;   // (הפנייה הקצרה: 158 מעלות)
      const DT = 0.95, Mh = F + 1.92, M = [(at[0] + TK[0]) / 2, Mh, (at[1] + TK[1]) / 2], W1 = [hx + 4.3, hz + 1.9], W2 = [hx + 5.9, hz + 2.6];   // (W1, W2 - הממתינים, ממזרח למסירה)
      const PASS = [[10.6, "s5", "p1", "R"], [13.2, "s10", "kra", "k"], [20.8, "s6", "p2", "RL"], [23.6, "s5", "p1", "L"], [26.2, "s10", "krb", "i"], [30.2, "s8", "p4", "R"], [33.4, "s9", "p5", "R"], [35.8, "s8", "p4", "L"], [38.4, "s9", "p5", "L"], [41.4, "s7", "p3", "RL"]];
      const pw = (t) => { let w = 0; for (const [tc] of PASS) w = Math.max(w, Math.min(smooth(clamp((t - tc) / 0.55, 0, 1)), 1 - smooth(clamp((t - tc - DT - 0.12) / 0.5, 0, 1)))); return w; };
      {
        const yTop = 2.97, yL = 1.75;   // the flaying's line: from the hook's height + 0.32 down the lamb's length (applyHung)
        const KN = [[3.2, yTop], [3.4, yTop], [10.0, yTop - 0.62 * yL], [10.6, 1.25], [12.0, 1.3], [13.2, 1.4], [14.2, 1.4], [14.8, yTop - 0.62 * yL], [18.6, yTop - yL],
          [20.2, 1.5], [20.8, 1.5], [22.2, 1.5], [23.2, 2.75], [23.6, 2.75], [25.0, 2.6], [25.9, 2.0], [26.2, 2.0], [29.6, 1.6], [30.2, 1.6], [31.8, 1.6], [32.8, 2.1], [33.4, 2.1], [34.9, 2.0], [35.5, 1.35],
          [35.8, 1.35], [37.3, 1.4], [38.1, 2.1], [38.4, 2.1], [40.0, 2.2], [40.8, 2.8], [43.4, 2.8]];
        const knY = (t) => { for (let i = 1; i < KN.length; i++) if (t <= KN[i][0]) { const [t0, y0] = KN[i - 1], [t1, y1] = KN[i]; return y0 + (y1 - y0) * clamp((t - t0) / Math.max(1e-3, t1 - t0), 0, 1); } return KN[KN.length - 1][1]; };
        const ux = at[0] - hx, uz = at[1] - hz, ul = Math.hypot(ux, uz) || 1, U = [ux / ul, uz / ul], Vv = [-U[1], U[0]];
        // מן הטלה אל המקבל - סביב גופו, עם הפנייה (זווית, מרחק וגובה), ולא דרך גופו
        const polar = (P, T, w) => { const a0 = Math.atan2(P[0] - at[0], P[2] - at[1]), r0 = Math.hypot(P[0] - at[0], P[2] - at[1]); let d = T[0] - a0; while (d - dY > Math.PI) d -= Math.PI * 2; while (d - dY < -Math.PI) d += Math.PI * 2;
          const an = a0 + d * w, rr = lerp(r0, T[1], w) - 0.12 * Math.sin(w * Math.PI); return [at[0] + Math.sin(an) * rr, lerp(P[1], T[2], w), at[1] + Math.cos(an) * rr]; };
        a.face("s1", yF7 + dY * pw(a.tau), 3.2);
        a.work("s1", (tau) => {
          let tw = softYaw(W.figs.s1) - yF7; while (tw > Math.PI + 0.4) tw -= Math.PI * 2; while (tw < -Math.PI + 0.4) tw += Math.PI * 2;
          const y = F + knY(tau), q = Math.sin(tau * 5.5) * 0.05, w = clamp(tw / dY, 0, 1), pc = PASS.find(([tc]) => tau >= tc && tau < tc + 1.7), bowl = pc && (pc[3] === "k" || pc[3] === "i");
          // ARMS_SIDE_701 (יוני, 23.12.2026, על גיליון 425: ״תראה מה קרה ליד השמאלית שלו״): הימין על ימין הטלה כפי שהוא רואה אותו, והשמאל על שמאלו
          const R0 = [hx + U[0] * 0.22 - Vv[0] * (0.1 + q), y - 0.02, hz + U[1] * 0.22 - Vv[1] * (0.1 + q)], L0 = [hx + U[0] * 0.27 + Vv[0] * 0.18, y + 0.12, hz + U[1] * 0.27 + Vv[1] * 0.18];
          return { R: polar(R0, [yT - 0.75, 0.52, F + 1.75], w), L: polar(L0, [yT + 0.05, bowl ? GAP - 0.72 : GAP / 2 - 0.03, bowl ? F + 2.2 : Mh], w), lean: 0, stoop: 1, in1: true };   // FLAY_STAND_701; in1 - LAMB_HANG_702
        }, 3.2, 43.4);
      }
      a.tag("s1", "מפשיט ומנתח", 3.2, 43.4);
      const ROW = ROW9, GATE7 = [51.75, hz + 6.1];   // ROW_EAST_702: הבאים עוברים במעבר שבין השולחנות, ולא לפני עין המתבונן
      for (const id of ["p1", "p2", "p3", "p4", "p5"]) for (const sd of ["R", "L"]) a.part(id + sd, 0, 0);
      a.set("p6k", 0, 0); a.set("p6i", 0, 0);
      const seen = {};
      for (const [tc, k, id, sd] of PASS) {
        const tg = tc + DT, bowl = sd === "k" || sd === "i", i = { s5: 0, s6: 1, s7: 2, s8: 3, s9: 4, s10: 5 }[k], again = seen[k], last = !PASS.some((q) => q[1] === k && q[0] > tc), wt = k === "s5" || k === "s8" ? W1 : W2, c = bowl;
        seen[k] = true;
        // GIVE_BACK_701 (הסריקה הכללית, 23.12.2026): מי שבא לקבל אבר שני בא מן המקום שבו הוא ממתין - שתי אמות משם. a.go מתחיל מן המקום שבו הדמות
        // הייתה בסוף השלב הקודם, ולכן ארבעה מהם נעלמו מליד התלוי, הופיעו עשרים וארבע אמות משם, ורצו בחזרה
        if (bowl && !again) a.hold(k, "p6", "R", Math.max(0.3, tc - 7), { two: "rim" });   // (הבזך בידו מרגע שהוא בא)
        if (again) a.walk(k, [wt, TK], tc - 1.4, tc - 0.1, { yaw: yK, carry: c, hang: !c });
        else { const f0 = a.from(k, [44, hz + 18]), w0 = f0[0] < 39.6 ? 37.7 : f0[0];   // (סביב מי שעדיין עומד ליד הטלה)
          a.walk(k, [f0, ...(w0 < 38 ? [[w0, f0[1]]] : []), [w0, hz + 15.4], [w0 + 1.2, hz + 14.6], [51.75, hz + 14.6], GATE7, TK], Math.max(0.3, tc - 7), tc - 0.3, { yaw: yK, carry: c }); }   // (מן המקום שליד הטבעות - בשבע שניות)
        if (bowl) {
          a.pose(k, "carry", again ? tc - 0.1 : tc - 0.3, tg + 0.5);
          a.hold("s1", id, "L", tc + 0.02); a.gone(id, tg); a.set(sd === "k" ? "p6k" : "p6i", 1, tg);
        } else {
          a.hold(k, id, "R", tc, { split: true });
          for (const q of sd) { a.part(id + q, 1, tc + 0.02); a.alt(id, q, "s1", "L", tc, tg, sd.length > 1); }
          const rt = [-Math.cos(yK), Math.sin(yK)], fr = [Math.sin(yK), Math.cos(yK)], two = sd.length > 1, H = (q) => { const o = two ? (q === "R" ? 0.07 : -0.07) : 0; return [M[0] - fr[0] * 0.05 + rt[0] * o, Mh - 0.03, M[2] - fr[1] * 0.05 + rt[1] * o]; };
          a.work(k, () => ({ R: sd.includes("R") ? H("R") : undefined, L: sd.includes("L") ? H("L") : undefined, lean: 0 }), tg - 0.6, tg + 0.45);
        }
        if (last) a.walk(k, [TK, [ROW(i)[0], hz + 4.0], ROW(i)], tg + 0.5, tg + 2.9, { carry: c, hang: !c, yaw: Math.PI });
        else a.walk(k, [TK, ...(wt === W2 ? [[hx + 3.4, hz + 3.7]] : []), wt], tg + 0.5, tg + (wt === W2 ? 2.0 : 1.7), { carry: c, hang: !c, yaw: Math.atan2(hx - wt[0], hz - wt[1]) });
        if (bowl) a.pose(k, "carry", tg + (last ? 2.9 : 2.0));
      }
      for (const [k, w, t0, t1] of [["s5", "הראש", 11.0, 13.2], ["s5", "הרגל הימנית", 24.0, 26.2], ["s6", "שתי הידים", 21.2, 23.4], ["s10", "הכרעים", 13.6, 15.8], ["s10", "הקרבים", 26.6, 28.8], ["s8", "החזה", 30.6, 32.8], ["s9", "הדפן הימנית", 33.8, 35.8], ["s8", "הגרה", 36.2, 38.4], ["s9", "הדפן השמאלית", 38.8, 41.0], ["s7", "העוקץ והאליה, והרגל השמאלית", 41.8, 44.4]]) a.tag(k, w, t0, t1);
    };
    // ROW_EAST_702 (הבדיקה של המסירה, 27.12.2026): השורה של נושאי האברים (״נמצאו כלם עומדין בשורה, והאברים בידם״) עמדה ממש לפני העין, ומי שהלך אליה הסתיר את התלוי ואת המנתח.
    // עכשיו היא ממזרח להם, אמה מן השולחנות (SLAUGHTER_TABLES_701)
    const ROW9 = (i) => [53.2 + i * 1.3, HOOK()[2] + 5.55];
    // the nine in a row with the limbs (4:3), to the lower half of the ramp, its west side, and salt (Rambam 6:3)
    const onRamp = (i) => A(48.25, 30.2 + i * 1.25), RX0 = () => onRamp(0)[0] + 0.65;   // (RX0 - מקום העומד מול האברים: ממזרח להם)
    // SHULCHAN_210: the two tables west of the ramp (40-altar.js: ctx2.shared.rampTables, in mv's frame; R. Yose's first altar moves them
    // with the ramps, 2 east and 4 north)
    const tableLocal = (k) => {
      const RT = SH.rampTables, p = RT && RT[k] ? RT[k] : k === "silver" ? [40, 18.2] : [40, 16];
      const y = !!(SH.altarMeasures && SH.altarMeasures.mode === "yose");
      return [p[0] + (y ? 2 : 0), p[1] + (y ? -4 : 0)];
    };
    const tableAt = (k) => { const p = tableLocal(k); return A0(p[0], p[1]); };
    const tableTop = () => (SH.rampTables && SH.rampTables.top) || 1.5;
    { const L = DATA.stages && DATA.stages.evarim; if (L && !L.add800) { L.add800 = 1; L.dur += 4; } }   // NUM_TAGS_800: זמן לקרוא את תשעת השמות
    SC.evarim = (a) => {
      a.lambGone(0.5);
      a.gone("mizrak", 0);
      a.gone("knife", 0);   // KNIFE_A2
      NINE().forEach((k, i) => {
        const row = ROW9(i), hz = HOOK()[2], c5 = i >= 5;
        a.walk(k, [a.from(k, row), row], 0, 1.8, { yaw: Math.PI, carry: c5, hang: !c5 });   // ROW_EAST_702: עומדים בשורה, ואז הולכים בזה אחר זה
        a.hold(k, pOf(k), "R", 0.4, i < 5 ? { split: true } : i < 8 ? { two: "rim" } : { two: "side" });   // HANDS_LIMBS_503: הבזך, הסולת והחלות בשתי הידיים; WINE_HANDS_702 (יוני, 29.12.2026, 18:58): וגם כד היין, לפניו (עד כאן עמד על כף ידו האחת, ליד כתפו)
        if (c5) a.pose(k, "carry", 1.8);
        const s = onRamp(i);
        // TABLES_215: west of the two tables by the altar's south-west corner (x 39.4..40.6, z 28..31.2) - until 2.0.14 the way cut over
        // the silver table's corner
        a.walk(k, [row, [51.75, hz + 5.9], [51.75, hz + 13.0], [39.4, hz + 14.0], ...roundNW(), [laneW(38.4), -10], [laneW(38.4), 26], [laneW(38.2), 33.6], A(41.6, 30), A(46.6, 41.9), A(48.9, 42.3), [RX0(), s[1]]], 2.4 + i * 0.3, 16.4 + i * 0.3, { carry: c5, hang: !c5, yaw: -HP });
        a.put(pOf(k), s[0], null, s[1], 17.4 + i * 0.3, HP);
        a.pose(k, "place", 16.8 + i * 0.3, 18 + i * 0.3);
      });
      a.put("salt", onRamp(4)[0] + 0.05, null, onRamp(4)[1], 0.1);   // SALT_RAMP_441: the salt already on the ramp when they come
      NINE().forEach((k, i) => a.num(k, i + 1, ROLE[k], 17.6 + i * 0.32, 2));   // NUM_TAGS_800: ״הראשון, בראש וברגל… השביעי, בסלת. השמיני, בחבתין. התשיעי, ביין״ (תמיד ד, ג)
      a.tag("s5", "האברים", 2, 17);   // SALT_STAGE_S2: the salt in the stage of its own (below; until now put here at 15 s)
    };
    // KIYOR_LIGHT_S2: the stage "kiyor" (its own script is not touched - the kiddush is agent H's, HANDS_K) lit while it is shown, and
    // not in the stages after it (they replay it at its end: the light off at its end)
    { const sk0 = SC.kiyor; if (sk0) SC.kiyor = (a) => { sk0(a); a.set("kiyorLit", 1, 0); a.set("kiyorLit", 0, (DATA.stages.kiyor ? DATA.stages.kiyor.dur : 20) + 0.5); }; }
    // SALT_STAGE_S2: "ומלחום" (Tamid 4:3) - each of the nine, on the ramp east of what he set down, his face to the west: a scoop of salt,
    // then over his part, twice; the grains seen on the parts
    SC.melach = (a) => {
      NINE().forEach((k, i) => {
        const s = onRamp(i);
        a.at(k, s[0] + 0.6, s[1], -HP, 0, { y: null });
        for (const r of [0, 3.6]) {
          const t0 = 0.8 + r + i * 0.28;
          a.pose(k, "scoop", t0, t0 + 1.1);
          a.pose(k, "rub", t0 + 1.2, t0 + 3.2);   // SALT_RAMP_441: bowed, his hands on his part (until now "place", standing, the hands in the air)
          a.hold(k, "saltH" + (i + 1), "R", t0 + 0.7);   // the pinch, from the scoop until it is strewn over his part
          a.gone("saltH" + (i + 1), t0 + 2.2);
        }
      });
      a.put("salt", onRamp(4)[0] + 0.05, null, onRamp(4)[1], 0);   // SALT_RAMP_441: the layer under the limbs, from the stage before
      a.tag("s5", "מולחים את האברים — ״ונתנום מחצי הכבש ולמטה במערבו, ומלחום״", 0.6, 11.5);
    };
    SC.shema = (a) => {
      a.roofs();
      gather(a, ALLP(), 0, 8.5);
    };
    SC.lot34 = (a) => {
      a.roofs();
      gather(a, ALLP(), 0, 0.1);
      for (const k of ALLP()) a.pose(k, "fingers", 2, 7);
      a.tag("k", "זכה בקטורת", 7.5);
      a.tag("e", "מעלה האברים מן הכבש למזבח", 10);
    };
    { const L = DATA.stages && DATA.stages.machta; if (L && !L.add701) { L.add701 = 1; L.dur += 1; } }   // MACHTA_POUR_701: שנייה נוספת, להנחת מחתת הכסף ולנטילת של הזהב
    SC.machta = (a) => {
      a.hold("k", "kaf", "R", 0.5);
      a.go("k", kOutWell([37.6, 21]), 0.5, 9, { hold: true, yaw: -HP });   // WELL_SPOT_470
      a.tag("k", "הכף", 1, 12);
      // SHULCHAN_210: the golden machta lies on the silver table, by the altar's south-west corner (40-altar.js) - he comes down the ramp,
      // round the foot of the path to the yesod, and stands east of the table, his face to the west
      const sv = tableLocal("silver");
      const up = A(60.4, 41.4), coal = A(47.7, 5.0), stand = A0(sv[0] + 1.25, sv[1] + 0.1);
      a.go("mc", A(66, 35.4), 0.5, 7.8, { yaw: -HP });
      a.hold("mc", "machtaS", "R", 8);
      a.walk("mc", [A(66, 35.4), A(64.6, 42.2), up, A(60.6, 12.2), A(52, 8.6), coal], 8.2, 12.8, { hold: true, yaw: -HP });
      a.pose("mc", "scoop", 13, 14.6);   // MACHTA_VIEW_420: he stands at the second pyre's east end, his face to it (z 5.0 - its line; 6.6 until now, an amah and a half south of it), and takes from its coals
      a.fx("coals", 13.2);   // SOUND_211
      a.set("coalsS", 1, 14);
      a.walk("mc", [coal, A(50.6, 12.2), A(50.4, 41.2), A(46.8, 42), A(44.2, 38.8), A(42.2, 30), A(41.6, 22.5), stand], 14.8, 17.8, { hold: true, yaw: -HP });
      // MACHTA_POUR_701 (הסריקה האחרונה של 7.0.1, 24.12.2026): ״ירד וערן לתוך של זהב״ - עכשיו הוא מערה ממש מעל מחתת הזהב. עד כאן היא עמדה בקצה השולחן שלידו, והוא עירה
      // מעבר לקצהו האחר; שתיהן היו מונחות כשחציין מחוץ לשולחן; וכשנטל את מחתת הזהב ירדה ידו, והמחתה עמדה רבע אמה בתוך השולחן. הסדר עכשיו: מחתת הכסף נוטה על צדה מעל
      // של הזהב (N.panTip), מונחת על השולחן מצפון לה, והוא נוטל את של הזהב בידיתה ומחזיק אותה מעל השולחן עד שהוא הולך משם. המקומות נמדדו (tl/machm.js); הם והזמנים - בחירת מודל
      const tb = F + tableTop() + 0.02, tz = sv[1] + D;
      a.put("machtaG", sv[0] + 0.45, tb, tz + 0.35, 0, -HP);   // on the silver table (Rambam Beit HaBechirah 2:15: the table of silver for the vessels)
      a.pose("mc", "tip", 17.9, 19.5);
      a.ramp("panTip", 0, 1, 18.3, 18.8); a.ramp("panTip", 1, 0, 19.1, 19.5);
      a.fx("coals", 18.4);   // SOUND_211
      a.set("coalsS", 0, 18.95); a.set("coalsG", 1, 18.95);
      a.pose("mc", "hold", 19.5);
      { const u7 = (t0) => smooth(clamp((a.tau - t0) / 0.45, 0, 1)); a.face("mc", -HP - 0.6 * (a.tau < 20 ? u7(19.5) : 1 - u7(20.05)), 19.5); }   // פונה מעט צפונה, מניח את של הכסף, וחוזר
      a.put("machtaS", sv[0] + 0.62, tb, tz - 0.4, 20, -HP);
      a.hold("mc", "machtaG", "R", 20.55);
      a.tag("mc", "מי שזכה במחתה", 9.5);
    };
    const stepsSpot = (i, n) => offLid([34.6 - (i % 2) * 1.6, -13 + (i / Math.max(1, n - 1)) * 26]);   // LID_CLEAR_701: מי שמקומו על מעלות האולם נופל על מכסה הבור - עומד לידו
    SC.magrefa = (a) => {
      a.pose("mc", "hold", 0, 7.2);   // MACHTA_UP_701
      a.hold("b4", "magrefa", "R", 0);
      a.go("b4", [38.2, -6], 0, 5, { hold: true, yaw: -HP });
      a.pose("b4", "throw", 5.2, 6.2);
      a.fly("magrefa", [28, floorAt(28, -2) + 0.52, -2], 5.7, 6.6, 1.6);
      a.fx("magrefa", 6.6);
      REST.forEach((k, i) => a.go(k, stepsSpot(i, REST.length), 7 + i * 0.1, 12 + i * 0.1, { yaw: -HP }));
      [["k", [27, 3.4]], ["mc", [27, 5.4]], ["f", [27, 7.4]], ["s3", [27, -3.4]], ["s4", [27, -5.4]], ["e", [33, 14]], ["s11", [33, 16]], ["s12", [33, 18]], ["s13", [33, 20]]]
        .forEach(([k, p], i) => a.go(k, p, 7 + i * 0.15, 12.2 + i * 0.15, { yaw: -HP, hold: k === "k" || k === "mc" }));
      // LEVITES_211 / SINGERS_211: in through Nikanor's gate, then each to his place along the duchan - the twelve singers in its
      // middle part (six north and six south of the middle, where Ben Arza stands with the cymbal and the two trumpeters come later),
      // and the players beyond them on both sides: five lyres north; four lyres and the two harps south (the spots: model choices)
      // CHAMBERS_EAST_N2 (fix-n2): the chambers of the gate stand in the court of Israel now (z -28.5..-19.5 and 19.5..28.5, x 82.5..91.5) and
      // close the way along the duchan beyond them - the twelve singers stay in the duchan's middle (x 83.3, z +-3.6..15.6 and the one at
      // 0.6) and the eleven players (five lyres north, four lyres and the two harps south: as before) stand in a second row on the step of an
      // amah (x 84.7), between the chambers (z -18.2..18.2; until now z +-18.4..30.4, in one row)
      const LX = [84.7, 84.7, 84.7, 84.7, 84.7, 84.7, 84.7, 84.7, 84.7, 84.7, 84.7, 83.3, 83.3, 83.3, 83.3, 83.3, 83.3, 83.3, 83.3, 83.3, 83.3, 83.3, 83.3, 83.3];
      const LZ = [-18.2, -15.8, -13.4, -11.0, -8.6, 6.2, 8.6, 11.0, 13.4, 15.8, 18.2, 0.6,
        -15.6, -13.2, -10.8, -8.4, -6.0, -3.6, 3.6, 6.0, 8.4, 10.8, 13.2, 15.6];
      // LEVITES_GATE_215: two files through the gate's opening (its walls at z ±5, the low wall west of it open at |z| < 5.6),
      // and only west of the wicket frames (x 89.7) each turns to his place
      LEV_IDS.forEach((k, i) => {
        const s = LZ[i] < 0 ? -1.2 : 1.2;
        // LEV_CHESTS_701 (הסריקה הכללית, 23.12.2026): הלוויים שמקומם בצפון הדוכן הלכו מפתח שער ניקנור בקו ישר אל מקומם - דרך שלוש עשרה
        // השופרות (שני טורים, x 85.5 ו־88, מ־z ‎-9.5 עד ‎-18.5; 57-add208.js), ועלו עליהן בדרכם. עכשיו הם באים קודם אל שורתם שעל הדוכן,
        // מדרום לשופרות (z ‎-6.5), והולכים לאורכה אל מקומם; הרחוק הולך ראשון (כסדר שהיה), ואיש אינו עובר דרך חברו
        const lw = LZ[i] < -7 ? [[98.4, s], [89.4, s], [LX[i], -6.5], [LX[i], LZ[i]]] : [[98.4, s], [89.4, s], [LX[i], LZ[i]]];
        a.walk(k, lw, 7 + i * 0.12, 12.4 + i * 0.12, { yaw: HP });   // DUCHAN_GAP_A2: on the duchan's second step (x 83..83.5; until then 86.3); LEVITES_EAST_A2: their faces to the people, east (the user's decision 99; west until now)
        if (i < 9) a.hold(k, "lyre" + (i + 1), "L", 7);
        else if (i < 11) a.hold(k, "nevel" + (i - 8), "L", 7);
      });
      a.hold("ba", "cymL", "L", 7); a.hold("ba", "cymR", "R", 7);
      // TZOARIM_A2: the little ones behind them, on the ground of the court of Israel before the duchan's step (x 85.4), their heads at
      // the height of the Levites' legs, by the singers (their spots - model choices)
      [[-6.0, -1], [6.0, 1], [10.8, 1]].forEach(([z, sd], i) => a.walk(LEV_KIDS[i], [[98.4, sd * 1.2], [89.4, sd * 1.2], [85.45, z]], 10.2 + i * 0.3, 14.2 + i * 0.3, { yaw: HP }));   // LEVITES_EAST_A2
      a.tag("y2", "צוערי הלויים — ״בארץ היו עומדין, וראשיהן מבין רגלי הלוים״", 14.4, 18);
      a.tag("v6", "שנים עשר לויים — אומרים שירה בפה", 10, 14);
      a.tag("l3", "המנגנים בכלי שיר — אינם ממניין השנים עשר", 10.6, 14);
    };
    SC.teni = (a) => {
      const g = GA(), sp = [g.x + 1.8, g.z - 0.4];
      a.put("magrefa", 28, floorAt(28, -2) + 0.52, -2, 0);
      a.walk("s3", [a.from("s3", [27, -3.4]), [15, -1.4], [-6, -1.4], [-24, -1.6], sp], 0, 5, { yaw: -HP });
      a.hold("s3", "teni", "R", 5.2);
      // BOW_SPOT_209 (the user, 13.11.2026 02:57: "...כאילו הוא משתחוה על המזבח"): he bowed where he stood, by the golden altar, and lay
      // over it - now he steps back east first, and bows toward the devir with the altar before him, not under him (model choice: 4.4 east)
      const bs = BOWSPOT(sp);
      a.walk("s3", [sp, bs], 5.6, 6.9, { hold: true, back: true, yaw: -HP });
      a.bow("s3", 7.0, 10.2, [["teni", "R"]]);   // PROSTRATE_WEST_209: toward the devir
      a.walk("s3", [bs, [bs[0] + 7, bs[1]]], 10.4, 13.6, { hold: true, back: true, yaw: -HP });   // BACK_OUT_702: פוסע לאחוריו; היציאה - בראש השלב הבא
    };
    SC.lamps2 = (a) => {
      const L = lampSets();
      { const p = a.from("s3", null); if (p && p[0] < 14) a.walk("s3", [p, [-6, -1.6], [15, -2], [19.2, -4.6]], 0, 4.4, { hold: true, yaw: HP }); }   // BACK_OUT_702
      const w = toMenorah(a, "s4", 0, 4.6, false);
      lampSteps(a, "s4", w, [[5.3, L.east]], 11.4, 12.55);   // RIGHT_LAMP_702
      a.trim("s4", L.east, 5.2, 11.2);   // LAMPS_HANDS_219: his hand at the eastern lamp while it is dressed (until now "reach" 5..12, over the lamps)
      if (L.light) { a.lamp(L.east, 1, 0.5, 6, 7.5); a.lamp(L.east, 0.5, 1, 9, 10.5); }   // the Rambam: "ונר שמצאו שלא כבה מתקנו" (3:12)
      else a.lamp(L.east, 1, 0, 6, 8);                                                          // the Bartenura: new oil and wick, left unlit until the evening
      a.tag("s4", L.light ? "מתקן את הנר שמצפון לאמצעי — האמצעי, הנר המערבי, נשאר דולק" : TM.lamps === "rashiMen" ? "מדשן את המזרחי שבשניים — המערבי, הקיצוני שבמערב, נשאר דולק" : "מדשן את המזרחי — המערבי, השני מן המזרח, נשאר דולק", 6, 16);
      a.walk("s4", [w.stand, w.ap], 12.6, 13.2);
      a.hold("s4", "kuz", "L", 14); a.pickUp("s4", "kuz", [w.kuz[0], w.kuzY, w.kuz[1]], 14);   // RIGHT_LAMP_702
      // BACK_MEN_702 (הבדיקה של הבנייה הסופית, 29.12.2026): הוא פסע לאחוריו מן המקום שבין המנורה לפרוכת בקו ישר, דרך קצה הקנים והאבן, ונעצר מול עין הצופה. עכשיו הוא יוצא צפונה מן המקום הזה, משתחווה, ופוסע לאחוריו בצד המנורה
      const bq = SH.menorah && !SH.menorah.ew ? [w.ap[0], w.ap[1] - 3.1] : w.ap;
      if (bq !== w.ap) a.walk("s4", [w.ap, bq], 14.5, 15.35, { hold: true, yaw: -HP, end: "hold" });
      else a.face("s4", -HP, 14.7);
      a.bow("s4", 15.4, 18.4, [["kuz", "L"]]);   // PROSTRATE_WEST_209: toward the devir (he stood at the menorah)
      a.pose("s4", "hold", 18.4);   // הכוז לפניו (ביד שמוטה הוא תלוי מאחורי ירכו)
      a.walk("s4", [bq, [bq[0] + 7.5, Math.min(bq[1] - 0.2, 3.4)]], 18.6, 21.7, { hold: true, back: true, yaw: -HP, end: "hold" });   // BACK_OUT_702; היציאה - בראש השלב הבא
    };
    SC.gechalim = (a) => {
      // KETORET_702 (יוני, 28.12.2026, 22:38: ״לא נראה גחלים... חפש מקורות״): ״צובר את הגחלים על גבי המזבח הפנימי ומרדדן בשולי המחתה״ (רמב״ם, תמידין ומוספין ג, ז; 344:38). המחתה נוטה
      // על צדה והגחלים נצברות באמצע הגג; ואחר כך הוא עובר עליהן בתחתית המחתה, הלוך ושוב, עד שהן שטוחות ״על פני כל המזבח״ (תוספות יום טוב; 944:202). התנועות והזמנים - בחירת מודל
      const g = GA(), sp = [g.x + 1.6, g.z + 0.3], s0 = [g.x + 2.75, g.z + 0.3], top = g.top, bs = [g.x + 5.0, sp[1]];   // BOW_SPOT_209: משתחווה רחוק מן המזבח; s0 - כאן המחתה שבידו עוד אינה נוגעת בדופן
      { const p = a.from("s4", null); if (p && p[0] < 14) a.walk("s4", [p, [-6, 1.4], [15, 2], [19.2, 4.6]], 0, 4.4, { hold: true, yaw: HP }); }   // BACK_OUT_702: המטיב יוצא, וזה נכנס
      a.walk("mc", [...route(a.from("mc", [27, 5.4]), [-6, 1.2]), [-24, 1.2], s0], 0, 5, { hold: true, yaw: -HP });
      a.set("flat", 0, 0);
      // מרים את המחתה מעל גובה הגג, וקרב; ובסוף - פוסע לאחוריו והיא עוד מורמת (C-029: היא הייתה צמודה לדופן המזבח)
      const up = [g.x + 0.95, top + 0.42, g.z - 0.05];
      a.work("mc", () => ({ R: [up[0] + 0.95, up[1], up[2]], lean: 0.02, stoop: 1, tIn: 0.45, out1: true }), 4.9, 5.4);
      a.stepWork("mc", s0, sp, -HP, () => ({ R: [lerp(up[0] + 0.95, up[0], smooth(clamp((a.tau - 5.4) / 0.6, 0, 1))), up[1], up[2]], lean: 0.02, stoop: 1 }), 5.4, 6.0);
      a.at("mc", sp[0], sp[1], -HP, 6.0);
      a.pose("mc", "tip", 6.0, 8.2);
      a.ramp("panTip", 0, 1, 6.5, 7.1); a.ramp("panTip", 1, 0, 7.7, 8.2);
      a.fx("coals", 6.7);   // SOUND_211
      a.ramp("coals", 0.02, 1, 6.7, 7.7); a.set("coalsG", 0, 7.5);
      a.ramp("panOut", 0, 1.25, 8.2, 8.6); a.ramp("panOut", 1.25, 0, 12.0, 12.5);
      const rub = (t) => { const w = (t - 8.8) * 2.6, k = smooth(clamp((t - 8.8) / 0.5, 0, 1)) * smooth(clamp((11.6 - t) / 0.4, 0, 1)); return { R: [g.x + 0.8 + 0.15 * k * Math.sin(w), top + 0.15 + 0.12 * (1 - k) + 0.24 * (1 - smooth(clamp((t - 9.0) / 2.1, 0, 1))), g.z - 0.02 + 0.17 * k * Math.cos(w * 0.77)], lean: 0.12, stoop: 1 }; };   // בשולי המחתה
      a.work("mc", (t) => Object.assign(rub(t), { out1: true }), 8.3, 11.7);
      a.ramp("flat", 0, 1, 9.0, 11.3);
      a.stepWork("mc", sp, s0, -HP, () => { const u = smooth(clamp((a.tau - 11.7) / 0.8, 0, 1)); return { R: [g.x + 0.8 + 1.1 * u, top + 0.27 + 0.2 * u, g.z - 0.02], lean: 0.12 * (1 - u), stoop: 1 }; }, 11.7, 12.5);
      a.walk("mc", [s0, bs], 12.5, 13.4, { hold: true, back: true, yaw: -HP });
      a.bow("mc", 13.5, 16.3, [["machtaG", "R"]]);   // ״והשתחוה ויצא״ (תמיד ו, ב). PROSTRATE_WEST_209: toward the devir
      a.walk("mc", [bs, [bs[0] + 5.6, bs[1]]], 16.4, 18.8, { hold: true, back: true, yaw: -HP });
      a.tag("mc", "צובר את הגחלים", 6.1, 8.3); a.tag("mc", "מרדד אותן בשולי המחתה", 8.5, 11.7);
    };
    SC.ketoret = (a) => {
      // KETORET_702 (יוני, 28.12.2026, 22:38: ״לא נראה קטורת, חפש מקורות״). הסדר - רמב״ם, תמידין ומוספין ג, ז-ט (344:38-40): ״וזה שבידו הכף נוטל את הבזך מתוך הכף ונותנו לאוהבו או לקרובו... נותן לו לתוך
      // חפניו... ומשתחוה ויוצא. ואומרין לזה המקטיר הזהר שלא תתחיל מלפניך שלא תכוה. ומתחיל ומשליך הקטרת על האש בנחת כמי שמרקד סלת עד שתתרדד על כל האש״. עד כאן הוא החזיק כף ריקה ליד המזבח,
      // והקטורת לא נראתה. מקומם של השניים, התנועות והזמנים - בחירת מודל
      const g = GA(), top = g.top, sk = [g.x + 1.16, g.z], sf = [g.x + 1.3, g.z - 1.72], M = [sk[0] + 0.05, top + 0.47, g.z - 0.56], T9 = KT0 - 13.5;   // עומדים זה מול זה, מצפון לדרום (C-027: עד כאן צמודים, ונראו מן העין כגוף אחד)
      a.set("coals", 1, 0); a.set("flat", 1, 0);
      { const p = a.from("mc", null); if (p && p[0] < 14) a.walk("mc", [p, [-6, 1.6], [15, 2.6], [19.2, 6.6]], 0, 4.6, { hold: true, yaw: HP }); }   // BACK_OUT_702
      a.walk("k", [...route(a.from("k", [27, 3.4]), [-6, 0.4]), [-24, 0.4], sk], 0, 5, { hold: true, yaw: Math.PI });
      a.walk("f", [...route(a.from("f", [27, 7.4]), [-6, -0.8]), [-24, -1.4], sf], 0.3, 5.3, { yaw: 0 });
      a.set("kafLid", 0, 5.5);
      a.hold("f", "bazach", "R", 5.8);   // "נוטל את הבזך מתוך הכף ונותנו לאוהבו או לקרובו"
      a.hold("f", "kaf", "L", 6.8);
      a.tag("f", "אוהבו או קרובו", 6, 12);
      // ״נותנו לו בחפניו״: הבזך נוטה מעל כפות ידיו
      { const dx = M[0] - sf[0], dz = M[2] - sf[1], l = Math.hypot(dx, dz) || 1, H = [M[0] - dx / l * 0.3, M[1] + 0.19, M[2] - dz / l * 0.3];
        a.work("f", () => ({ R: H, lean: 0.06, stoop: 0 }), 7.8, 10.6);
        a.ramp("bzTip", 0, 1, 8.3, 9.0); a.ramp("bzTip", 1, 0, 10.1, 10.6);
        a.ramp("bzK", 1, 0, 8.8, 10.1); a.ramp("palmK", 0, 1, 8.9, 10.2);
        a.set("grain", { a: [M[0] - dx / l * 0.1, M[1] + 0.2, M[2] - dz / l * 0.1], b: [M[0], M[1] + 0.05, M[2]], r: 0.045 }, 8.75); a.set("grain", null, 10.15); }
      const bf = [g.x + 5.0, sf[1]];   // BOW_SPOT_209
      a.face("f", -HP, 10.9);
      a.walk("f", [sf, bf], 11.0, 12.3, { hold: true, back: true, yaw: -HP });
      a.bow("f", 12.4, 14.8, [["bazach", "R"], ["kaf", "L"]]);   // ״ומשתחוה ויוצא״
      a.walk("f", [bf, [-24, -1.6], [-6, -1.6], [15, -1], [19.2, 1.2], [19.2, 4.4]], KT0, KT0 + 3.4, { hold: true, yaw: HP });
      a.go("mem", [16.2, -6], 0, 9, { yaw: -HP });
      a.pose("mem", "point", 13.4 + T9, 16.4 + T9);
      a.tag("mem", "הממונה: הקטר", 13.4 + T9, 17 + T9);
      // "פרשו העם" - the priests on the steps step back from between the ulam and the altar (model choice: to the north, by the rings)
      REST.forEach((k, i) => a.go(k, [41 + (i % 4) * 1.6, Math.min(-21, altN() - 1.6) - Math.floor(i / 4) * 1.6], 13.8 + T9 + i * 0.05, 17 + T9 + i * 0.05, { yaw: -HP }));
      ["b4", "e", "s11", "s12", "s13"].forEach((k, i) => a.go(k, [48 + i * 1.5, Math.min(-24.8, altN() - 1.6)], 14 + T9, 17.2 + T9, { yaw: -HP }));
      // הקטורת בחפניו, ואחר כך על הגחלים: מן הצד הרחוק (מערב) אליו, הלוך ושוב לרוחב, ״בנחת״. את הקטורת הוא מקבל כשפניו אל אוהבו, ואז הוא פונה אל המזבח
      const T0 = 17.8 + T9, T1 = 22.0 + T9, M2 = [sk[0] - 0.5, top + 0.47, g.z], TU = 11.4;
      a.face("k", Math.PI, 5); if (a.tau >= TU) a.face("k", lerp(Math.PI, 1.5 * Math.PI, smooth(clamp((a.tau - TU) / 1.1, 0, 1))), TU);
      a.work("k", (t) => {
        const up = smooth(clamp((t - T0 + 0.7) / 0.7, 0, 1)) * smooth(clamp((T1 + 0.7 - t) / 0.6, 0, 1)), u = clamp((t - T0) / (T1 - T0), 0, 1), op = up * smooth(clamp((t - T0 + 0.15) / 0.3, 0, 1)), z = 0.2 * Math.sin(u * 6 * Math.PI) * up;
        const h = lerp(0.062, 0.075, op);
        if (t < T0 - 1) {   // לפני הפנייה ובזמנה: חפניו לפניו, לפי הכיוון שאליו הוא פונה
          const y = W.figs.k.st.yaw, sn = Math.sin(y), c = Math.cos(y), q = smooth(clamp((t - TU) / 1.1, 0, 1)), r = lerp(0.56, 0.5, q), C = [sk[0] + sn * r + 0.05 * (1 - q), lerp(M[1], M2[1], q), g.z + c * r], sd2 = (s7) => ({ P: [C[0] + c * s7 * h, C[1], C[2] - sn * s7 * h], F: [sn + c * -0.2 * s7, 0.05, c + sn * 0.2 * s7], N: [-c * s7 * 0.35, 1, sn * s7 * 0.35] }), R = sd2(-1), L = sd2(1);
          return { R: R.P, L: L.P, palm: { R, L, shape: "cup" }, lean: 0, stoop: 1, bend: 0.2, tIn: 0.6, tOut: 0.5 };
        }
        const c = [lerp(M2[0], g.x - 0.26 + 0.56 * u, up), lerp(M2[1], top + 0.5, up), g.z + z], n = (sd) => [0, lerp(1, 0.55, op), -sd * lerp(0.35, 0.85, op)], F = (sd) => [-1, lerp(0.05, -0.3, up), sd * -0.2];
        const R = { P: [c[0], c[1], c[2] - h], F: F(-1), N: n(-1) }, L = { P: [c[0], c[1], c[2] + h], F: F(1), N: n(1) }; return { R: R.P, L: L.P, palm: { R, L, shape: "cup" }, lean: 0, stoop: 1, bend: 0.2, tIn: 0.6, tOut: 0.5 };
      }, 7.2, T1 + 1.2);
      a.ramp("palmK", 1, 0, T0, T1);
      { const u = clamp((a.tau - T0) / (T1 - T0), 0, 1), x = g.x - 0.26 + 0.56 * u, z = g.z + 0.2 * Math.sin(u * 6 * Math.PI); a.set("grain", { a: [x, top + 0.46, z], b: [x, top + 0.05, z], r: 0.085 }, T0); a.set("grain", null, T1); }
      a.set("pow", 0, 0); a.ramp("pow", 0, 1, T0 + 0.1, T1 + 0.2);
      a.ramp("smoke", 0, 1, T0 + 0.7, T1 + 0.8);
      a.fx("hiss", T0 + 0.3);   // SOUND_211: the incense on the coals
      const bs = [g.x + 5.0, sk[1]];   // BOW_SPOT_209: back from the golden altar before he bows
      a.walk("k", [sk, bs], T1 + 1.3, T1 + 2.7, { back: true, yaw: -HP });
      a.bow("k", T1 + 2.8, T1 + 5.6);   // PROSTRATE_WEST_209: toward the devir
      a.walk("k", [bs, [bs[0] + 5.6, bs[1]]], T1 + 5.7, T1 + 8.1, { back: true, yaw: -HP });
      a.tag("k", "המקטיר", 17.2 + T9, T1 + 5);
    };
    SC.birkat = (a) => {
      a.set("smoke", 1, 0); a.set("coals", 1, 0);
      // "עמדו הראשונים לדרום אחיהם הכהנים, וחמשה כלים בידם: הטני ביד אחד, והכוז ביד אחד, והמחתה ביד אחד, והבזך ביד אחד, וכף וכסויה ביד אחד"
      [["s3", "teni"], ["s4", "kuz"], ["mc", "machtaG"], ["f", "bazach"], ["k", "kaf"]].forEach(([k, p], i) => {
        a.hold(k, p, "R", 0);
        const p7 = a.from(k, null); if (p7 && p7[0] < 14) a.walk(k, [p7, [-6, 0.6], [15, 1.4], [18.4, 3 + i * 0.8], [18.8, 9.4 + i * 1.6], [20.9, 9.4 + i * 1.6]]   /* WAYS_800: יוצאים מפתח האולם, ורק אז פונים (עד כאן דרך מזוזתו) */, 0, 6, { yaw: HP, hold: true }); else   // BACK_OUT_702: המקטיר עוד בדרכו החוצה
        a.go(k, [20.9, 9.4 + i * 1.6], 0, 6, { yaw: HP, hold: true });   // STEP_EDGE_420 (the user 24.11.2026: the blessing priests stood in the air - x 21.6 was the top step's very edge, 21.62..21.75): 0.75 in
      });
      const others = [...REST, "b4", "e", "s11", "s12", "s13"];
      others.forEach((k, i) => a.go(k, [20.9, 7.6 - i * 1.6], 0.3 + i * 0.08, 6.5 + i * 0.08, { yaw: HP }));
      // BIRKAT_VESSELS_A2 (the user's decision 98: "הכלים לידם על המעלות, כבחלמיש; הידיים מורמות ופנויות"): the five set their vessels
      // down on the step beside them (at their left, between them and the next), raise their hands empty, and take them up again after
      [["s3", "teni"], ["s4", "kuz"], ["mc", "machtaG"], ["f", "bazach"], ["k", "kaf"]].forEach(([k, p], i) => {
        a.pose(k, "place", 8.7, 9.6);
        a.put(p, 21.95, null, 9.4 + i * 1.6 + 0.62, 9.3, HP);
        a.hold(k, p, "R", 18.9);
      });
      for (const k of [...others, "s3", "s4", "mc", "f", "k"]) a.pose(k, "raise", 10, 18.5);
      a.tag("s5", "״וחולקים אצבעותיהם... ה׳ אוירים״, ״תוך כפיהם כנגד הארץ״", 10.6, 18.5);   // BIRKAT_V_A2 (382:1024)
      // HP_TAMID_A2: Tamid 7:1 (88:38) "בזמן שכהן גדול נכנס להשתחוות, שלשה אוחזין בו, אחד בימינו, ואחד בשמאלו, ואחד באבנים טובות... נכנס
      // והשתחוה ויצא" - he goes into the heichal with three priests holding him (b1 at his right, b2 at his left, b3 before him by the
      // stones of the breastplate), bows and comes out; at the blessing he stands in the middle, his hands not above the tzitz - "חוץ מכהן
      // גדול שאינו מגביה את ידיו למעלה מן הציץ" (7:2, 88:39). The three's places - model choices.
      if (TM.hp === "on") {
        const IN = [[20.5, 0], [15, 0], [8, 0], [2.6, 0], [-6.2, 0], [-12, 0]];
        a.walk("hp", IN, 0, 5.2, { yaw: -HP });
        [["b1", 1.0, 0], ["b2", -1.0, 0], ["b3", 0, -0.75]].forEach(([k, dz, dx]) => a.walk(k, IN.map(([x, z]) => [x + dx, z + dz]), 0, 5.2, { yaw: -HP }));
        a.pose("hp", "prostrate", 5.4, 7.2);
        a.walk("hp", [[-12, 0], [-6.2, 0], [2.6, 0], [8, 0], [15, 0], [20.9, 0]], 7.4, 10, { yaw: HP });
        [["b1", 7.6, 1.6], ["b2", 7.6, -1.6], ["b3", 7.6, 3.2]].forEach(([k, t, z]) => a.walk(k, [[-12, z * 0.6], [2.6, z * 0.6], [15, z], [20.9, z * 6]], t, 10.2, { yaw: HP }));
        a.pose("hp", "raiseHP", 10.4, 18.5);   // BIRKAT_V_A2: blessing, his hands not over the tzitz (until now "offer" - held before him)
        a.tag("hp", "״בזמן שכהן גדול נכנס להשתחוות, שלשה אוחזין בו״", 0.5, 7.2);
        a.tag("hp", "״חוץ מכהן גדול שאינו מגביה את ידיו למעלה מן הציץ״", 10.4, 18.5);
      }
      // SOUND_211: no chord for the blessing - the priests' words are a caption only (the user, 15.11.2026: speech in the captions)
    };
    // UPTOP_701: נמדד בכל קריאה. עד כאן נמדד פעם אחת, בהפעלה הראשונה; ומי שהחליף אחר כך את מקום המזבח ראה את הכהנים עולים אל המקום הישן
    const UPTOP = () => A(57.4, 7.2), FIRE = () => V3(61.9, TOP + 3.6, 1);
    // RAMP_THROW_701 (דיווח משתמש, 23.12.2026; הכרעת יוני: ״84. א (מה שהרמב״ם כתב בראש המזבח הכוונה בראש הכבש - כד' המשנה.) בדוק את כל ההדגמות״): את האיברים
    // והאימורים זורקים מראש הכבש, מעל האוויר שבינו לבין המזבח, ולא מעל המזבח, ליד המערכה. זבחים סב: (130:2125): ״מה דם בזריקה, אף בשר בזריקה״; רש״י (2191:3012):
    // ״שעומד בכבש וזורק אל עבר האויר למערכה״; רמב״ם, בית הבחירה ב, יג (337:36): ״ואויר מעט היה מפסיק בין הכבש למזבח כדי לתן האיברים למזבח בזריקה״; והמשנה למלך,
    // מעשה הקרבנות ו, ד (4613:53), על ״לראש המזבח״: ״דהיינו בסוף הכבש ומשם היה זורק״. ובעולה, אחר כך: ״ואחר שזורקן חוזר ועורך אותן על האש״ (רמב״ם שם, 341:92).
    // RTOP - מקום הזורק: ראש הכבש, בחציו המזרחי, מול המערכה (הרווח, בכל שיטה, צפונה ממנו); PYRE(i) - מקום הנפילה, בצד המערכה הקרוב אליו; ARR - מקומו בשעת
    // העריכה, ליד המערכה, ממערב לה. המקומות, קשת הזריקה והזמנים - בחירת מודל
    const RTOP = () => A(60.8, 12.9), ARR = () => A(58.5, 4.2);
    const PYRE_P = [[61.2, 3.9], [60.6, 3.0], [62.2, 3.3], [61.1, 2.2], [62.3, 2.0], [60.8, 1.2]];
    const PYRE = (i = 0) => { const q = PYRE_P[i % PYRE_P.length]; return V3(q[0], TOP + 2.95, q[1]); };
    const toYaw = (p, q) => Math.atan2(q[0] - p[0], q[q.length - 1] - p[1]);
    const RT_YAW = () => toYaw(RTOP(), PYRE(0));
    // ״חוזר ועורך אותן על האש״: מראש הכבש אל ליד המערכה, נוטל את הצינורא שמונחת שם, ומסדר בה את האיברים שעל האש, זה אחר זה
    // ARR_REACH_701 (הבדיקה של הידיים, 23.12.2026): העורך עמד רחוק מן המערכה (2.4 עד 3.8 אמות מן האיברים), וראש הצינורא נשאר באוויר, עד אמה ושליש מהם; והיא קפצה אל
    // ידו מן המקום שבו שכבה. עכשיו הוא מתכופף אליה ונוטל אותה, עוקף את ערמת הגחלים שלרגלי המערכה, ועומד אצלה ממש (ARG): ראש הצינורא מגיע אל כל אחד משלושת
    // האיברים, והוא פונה אל כל אחד מהם. ARR_ALL - כל העריכה, מן הרגע שהוא עוזב את ראש הכבש. המקומות והזמנים - בחירת מודל
    const ARG = () => A(59.1, 2.2), ARR_ALL = 8.2;
    const arrange = (a, k, t0, from) => {
      const p = ARG(), lie = A(58.05, 6.3), by = A(57.85, 7.35), ord = [1, 3, 5], per = 1.15, tW = t0 + 4.7, YW = ord.map((i) => toYaw(p, PYRE(i)));
      a.put("tool2", lie[0], TOP + 0.04, lie[1], 0, Math.PI);   // (בית ידה אליו)
      a.walk(k, [from || RTOP(), A(59.4, 9.6), by], t0, t0 + 2.0, { yaw: Math.PI });
      a.work(k, () => ({ R: [lie[0], TOP + 0.08, lie[1] + 0.3], lean: 0, stoop: 1 }), t0 + 2.05, t0 + 2.95);
      a.hold(k, "tool2", "R", t0 + 2.9);   // (עד כאן 2.5: בזמן שהיה כפוף נכנס ראשה של הצינורא רבע אמה אל תוך גג המזבח)
      a.walk(k, [by, A(57.7, 5.6), A(57.9, 3.6), p], t0 + 2.95, t0 + 4.65, { hold: true, yaw: YW[0] });
      const at = (tau) => { const u = Math.max(0, tau - tW) / per, n = Math.min(ord.length - 1, Math.floor(u)); return { n, v: u - n, yaw: n > 0 ? lerp(YW[n - 1], YW[n], smooth(clamp((u - n) / 0.35, 0, 1))) : YW[0] }; };
      if (a.tau >= tW) a.at(k, p[0], p[1], at(a.tau).yaw, tW);
      a.work(k, (tau) => {
        const f = W.figs[k].st, q = at(tau), w = q.v < 1 ? Math.sin(q.v * Math.PI) : 0;
        const g0 = PYRE(ord[Math.max(0, q.n - 1)]), g1 = PYRE(ord[q.n]), m = q.n > 0 ? smooth(clamp(q.v / 0.35, 0, 1)) : 1, g = [lerp(g0[0], g1[0], m), g1[1], lerp(g0[2], g1[2], m)];
        const sn = Math.sin(f.yaw), c = Math.cos(f.yaw), yH = f.y + 3.28;   // (המערכה גבוהה כמעט כקומתו: ידיו מורמות, ובית היד עובר מעל שפתה, ולא דרך העצים)
        const D3 = [g[0] - sn * 0.25 * (1 - w), g[1] + 0.1 + 0.27 * (1 - w), g[2] - c * 0.25 * (1 - w)];   // (ראש הצינורא: יורד אל האיבר, דוחף אותו מעט, ועולה)
        const R0 = [f.x - c * 0.12, f.z + sn * 0.12], ux = D3[0] - R0[0], uz = D3[2] - R0[1], ul = Math.hypot(ux, uz) || 1, dy = yH - D3[1], fl = Math.sqrt(1.23 * 1.23 - dy * dy);
        const Rh = [D3[0] - ux / ul * fl, yH, D3[2] - uz / ul * fl], m2 = 0.32 / 1.23;
        return { R: Rh, L: [lerp(Rh[0], D3[0], m2), lerp(Rh[1], D3[1], m2), lerp(Rh[2], D3[2], m2)], lean: 0.16 };
      }, tW, t0 + ARR_ALL);
    };
    // שלב העלאת האיברים בתמיד התארך, כדי שגם העריכה תיראה
    // PICK_PAIR_702: היכן אוחזים את id המונח ב־g (אמצע שתי האחיזות של זוג אברים, כפי שהם שוכבים על הכבש)
    const _lp = new Vector3(), layAt = (id, g) => {
      const o = W.props[id].o, st = W.props[id].st, q = o.userData.parts, y = floorAt(g[0], g[1]); if (!q) return [g[0] + 0.1, y + 0.3, g[1]];
      let x = 0, h = 0, z = 0; for (const sd of ["R", "L"]) { _lp.copy(q[sd].hp).applyQuaternion(q[sd].q0).add(q[sd].p0); x += _lp.x / 2; h += _lp.y / 2; z += _lp.z / 2; }
      const ry = st.ry || 0, c = Math.cos(ry), sn = Math.sin(ry), sc = o.scale.x || 1; return [g[0] + (x * c + z * sn) * sc, y + h * sc + 0.1, g[1] + (-x * sn + z * c) * sc];
    };
    const ARR_ADD = 7.3, HA_P = 6.4, HA_ADD = 3 * (HA_P - 5);   // PICK_PAIR_702: כל הרמה מן הכבש נמשכת שנייה וארבע עשיריות יותר - הוא מתכופף אל האברים, אוחז בהם ומזדקף
    { const L = DATA.stages && DATA.stages.haalaah; if (L && !L.add701) { L.add701 = ARR_ADD; L.dur += ARR_ADD + HA_ADD; L.caps = (L.caps || []).concat([[19.4 + HA_ADD, "״ואחר שזורקן חוזר ועורך אותן על האש״ (רמב״ם, מעשה הקרבנות ו, ד)"]]); } }
    SC.haalaah = (a) => {
      a.go("e", [RX0(), onRamp(0)[1] + 0.6], 0, 5, { yaw: -HP });   // PACE_215: from the ulam's steps round the altar (3 s until 2.0.14)
      const hpOn = TM.hp === "on", RE = hpOn ? A(59.5, 13.5) : RTOP();   // (כשכהן גדול מקטיר - הוא בראש הכבש, והמושיט לשמאלו)
      const PN = NINE().map(pOf);   // LIMBS_ORDER_800
      for (let i = 0; i < 3; i++) {
        const t = 5 + i * HA_P + 1.4, at = [RX0(), onRamp(2 * i)[1] + 0.6], q1 = PN[2 * i], q2 = PN[2 * i + 1];
        { const g1 = onRamp(2 * i), g2 = onRamp(2 * i + 1); a.pickPair("e", [q1, q2], layAt(q1, g1), layAt(q2, g2), t - 0.6); }   // PICK_PAIR_702
        a.walk("e", [at, A(59.4, (at[1] - D + 16) / 2), RE], t + 0.1, t + 2.2, { carry: true, yaw: hpOn ? HP : RT_YAW() });   // EAST_UP_211: the limbs lie on the ramp's west half (Tamid 4:3); he crosses to its east side as he climbs   // RAMP_THROW_701
        if (hpOn) { a.hold("hp", q1, "R", t + 2.35); a.hold("hp", q2, "L", t + 2.35); }   // ״הושיט לו הראשון... וסמך עליהן וזרקן״
        else a.pose("e", "throw", t + 2.4, t + 3.05);
        a.fx("hiss", t + 3.5);   // SOUND_211
        a.fly(q1, PYRE(2 * i), t + 2.55, t + 3.4, 2.0);
        a.fly(q2, PYRE(2 * i + 1), t + 2.68, t + 3.53, 2.0);
        a.gone(q1, 19 + HA_ADD + ARR_ALL); a.gone(q2, 19 + HA_ADD + ARR_ALL);   // (הם נשארים על האש עד סוף השלב)
        if (i < 2) a.walk("e", [RE, A(51.8, 15.5), [RX0(), onRamp(2 * i + 2)[1] + 0.6]], t + 3.45, t + 5.0, { yaw: -HP });
      }
      arrange(a, "e", 19.0 + HA_ADD, RE);
      a.tag("e", "מעלה האברים למזבח", 1, 18.9 + HA_ADD);
      a.tag("e", "חוזר ועורך אותם על האש", 18.9 + HA_ADD);
      // HP_TAMID_A2: Tamid 7:3 (88:40) "בזמן שכהן גדול רוצה להקטיר, היה עולה בכבש והסגן בימינו. הגיע למחצית הכבש, אחז הסגן בימינו
      // והעלהו. הושיט לו הראשון הראש והרגל, וסמך עליהן וזרקן" - he goes up the ramp's east side with the deputy at his right; the one who
      // brings the limbs up hands them to him at the top, and he throws them (the others' order - as the stage)
      if (TM.hp === "on") {
        const up = [A(60.2, 41.7), A(60.0, 26), RTOP()];   // RAMP_THROW_701: ״כהן גדול שהיה בראש הכבש״ (ברטנורא, תמיד ז, ג)
        a.walk("hp", up, 0, 4.6, { yaw: RT_YAW() });
        a.walk("sg", up.map((q) => [q[0] + 1.2, q[1] + 0.3]), 0, 4.6, { yaw: Math.PI });   // RAMP_THROW_701: ״והסגן בימינו״ - העולה צפונה, ימינו במזרח (עד כאן הלך לשמאלו)
        a.pose("sg", "greet", 2.2, 4.4);
        for (let i = 0; i < 3; i++) { const t = 5 + i * HA_P + 1.4; a.pose("hp", "offer", t + 2.2, t + 2.5); a.pose("hp", "throw", t + 2.5, t + 3.1); }
        a.tag("hp", "״בזמן שכהן גדול רוצה להקטיר, היה עולה בכבש והסגן בימינו״", 0.4, 6);
        a.tag("hp", "״הושיט לו הראשון הראש והרגל, וסמך עליהן וזרקן״", 6.2, 20);
      }
      // PACE_215: the two of the meal and the cakes walk meanwhile to their places by their parts on the ramp (until 2.0.14 they ran
      // there in the first 3 s of the next stage)
      a.go("s11", [RX0(), onRamp(6)[1] + 0.6], 6, 18, { yaw: -HP });
      a.go("s12", [RX0(), onRamp(7)[1] + 0.6], 7, 19, { yaw: -HP });
    };
    // (הזמנים: 5 + i * HA_P - הוא מגיע אל האברים; מתכופף, אוחז ומזדקף; t - יוצא לדרכו)
    // DESHEN_211 (the user, 15.11.2026 18:12, with the sources he sent; the refuter R-05, S4-15): THE ASHES OF THE TENI AND THE KUZ ARE
    // POURED OUT AS SOON AS THE TWO VESSELS ARE TAKEN OUT, after the trimming of the two lamps - the Bartenura, Tamid 6:1 (634:201):
    // "היה ממתין עד לאחר זריקת התמיד שהיה הזוכה בדשון המנורה עושה הטבת שתי נרות וגומר השלמת דשון המנורה, ואז היו שניהן מוציאין זה הטני
    // וזה הכוז ושופכים הדשן במקום אחד אצל המזבח קדמה" (and on 3:9, 634:123); the Rosh on Tamid 33a (2224:289): "כדי שיוציאם ביחד". So a
    // stage of its own, "deshen", right after "lamps2" in BOTH orders (in Abaye's - before the incense; in the Rambam's, where the two
    // lamps follow the incense - after it). Until this fix the pouring stood inside "haalaah", after the incense and the blessing in
    // Abaye's order, and its time was called a model choice. Afterwards the two stand at the blessing with the vessels in their hands
    // (Tamid 7:2). The place: "מקום שנותנין מראות העוף ודשון מזבח הפנימי והמנורה" (Tamid 1:4; 88:5), east of the ramp; the Rambam
    // (Temidin uMusafin 3:12; 344:43): "משליכו במקום הדשן אצל המזבח עם דשון המזבח הפנימי והחיצון". The way there (round the ramp's foot,
    // north along its east side) and their spots east of the heap - model choices.
    SC.deshen = (a) => {
      [["s3", "teni"], ["s4", "kuz"]].forEach(([k, p], i) => {
        // ASH_PLACE_215: the two lanes across the ramp's foot lie north of its edge (z 55.2, where the chambers begin - until 2.0.14 the
        // second walked in their wall), and the two stand south of the small ramp (x 63.5..65.7, to z 44.4 - the first stood in it)
        const ap = A(65.7, 33.55 + i * 1.1), st = a.from(k, [19.2, i ? 4.6 : -4.6]);
        a.hold(k, p, p === "kuz" ? "L" : "R", 0);
        // ASH_ROW_701 (הסריקה הכללית, 23.12.2026): הצלע האחרונה, צפונה אל מקום הדשן, עברה לאורך שפת שורת האיצטבאות ולא עליה (x 66 עד 65.7;
        // השורה מ־66.25) - והשניים הלכו שם שני שלישי אמה עד אמה מעל הרצפה. עכשיו הם הולכים על השורה עצמה, ויורדים ממנה אל מקומם שליד הערמה
        const q4 = A(66.0, 39.6), xr = rowLane(q4[0], Math.min(q4[1], ap[1]), Math.max(q4[1], ap[1]));
        a.walk(k, [...route(st, A(46.6, 42.0 - i * 0.7)), A(55.5, 41.6 - i * 0.7), A(64.6, 41.9 - i * 0.7), [xr, q4[1]], [xr, ap[1] + 0.35], ap], 0.4 + i * 0.5, 10.6 + i * 0.5, { hold: true, yaw: -HP });
        a.pose(k, "pour", 11.2 + i * 0.4, 14.0);
      });
      a.fx("coals", 11.7);   // SOUND_211
      a.set("teniAsh", 0, 12.8);
      a.tag("s3", "דישון מזבח הפנימי והמנורה — אל מקום הדשן שבמזרח הכבש", 9.6, 16.5);
    };
    SC.mincha = (a) => {
      ["s11", "s12"].forEach((k, i) => {
        // PACE_215: the stage is 17 s (14 until 2.0.14): in the Rambam's order the two come from the blessing on the ulam's steps (round
        // the altar, some 70 amot - they ran it in 3 s), in Abaye's they are at their places already (they came in the stage before)
        const at = [RX0(), onRamp(6 + i)[1] + 0.6], t = 5.2 + i * 4.4;
        a.go(k, at, 0, 5.0 + i * 0.6, { yaw: -HP });
        a.hold(k, "p" + (7 + i), "R", t, i < 2 ? { two: "rim" } : null);   // HANDS_LIMBS_503: הסולת והחלות בשתי הידיים
        // RAMP_THROW_701: הסולת והחביתין אינם ״בשר״ - אין בהם זריקה; הם ניתנים על האש ממש, ליד המערכה (״ונותנו על גבי האשים״)
        a.walk(k, [at, A(59.6, (at[1] - D + 12.2) / 2), A(59.8, 12.2), ARR()], t + 0.2, t + 2.6, { carry: true, yaw: toYaw(ARR(), PYRE(1)) });   // EAST_UP_211
        a.pose(k, "throw", t + 2.7, t + 3.3);
        a.fx("hiss", t + 3.4);   // SOUND_211
        a.fly("p" + (7 + i), PYRE(1 + 2 * i), t + 2.8, t + 3.4, 0.5);
        a.gone("p" + (7 + i), t + 4.6);
        a.walk(k, [ARR(), A(51.4, 12.2), A(50.8, 34 + i * 1.6)], t + 3.6, t + 5.6);
      });
      if (a.seen("e")) a.walk("e", [a.from("e", ARG()), A(51.4, 12.2), A(50.8, 38.4)], 0.2, 4.4);   // (עורך האיברים יורד לפני שהם עולים)
      // PACE_215: meanwhile the wine's priest to his place by the ramp, the deputy (with the flags) to its foot, and the two trumpeters to
      // the marble table (until 2.0.14 they all ran there in the first seconds of the next stage, some 120 amot in 5 s)
      a.go("s13", [RX0(), onRamp(8)[1] + 0.6], 3, 13, { yaw: -HP });
      a.go("sg", A(46.0, 40.0), 1, 13, { yaw: -HP });
      { const W7 = trWait(); a.go("tr1", W7.p[0], 1.5, 13.5, { yaw: W7.yaw }); a.go("tr2", W7.p[1], 2, 13.8, { yaw: W7.yaw }); }
    };
    // LID_CLEAR_701 (הכרעת יוני, 24.12.2026, על העומדים על מכסה בור הכיור: ״צריך להזיז״): שני בעלי החצוצרות ממתינים ממערב לשולחן השיש, וכשהמזבח בצפון נמצא שם
    // המכסה. אז הם ממתינים מצפון לשולחן או ממזרחו - במקום הראשון שהוא על אבני הרצפה ופנוי
    const trWait = () => {
      const tb = tableAt("marble"), L = KLAY(), off7 = (p) => !L || !L.P || !(L.wellR > 0) || Math.hypot(p[0] - L.P[0], p[1] - L.P[1]) >= L.wellR + 0.36;
      const C7 = [{ p: [[tb[0] - 1.3, tb[1] - 0.4], [tb[0] - 1.3, tb[1] + 0.4]], yaw: HP }, { p: [[tb[0] - 1.0, tb[1] - 1.45], [tb[0] - 0.15, tb[1] - 1.45]], yaw: 0 }, { p: [[tb[0] + 1.3, tb[1] - 0.4], [tb[0] + 1.3, tb[1] + 0.4]], yaw: -HP },
        { p: [[tb[0] - 1.3, tb[1] + 1.45], [tb[0] - 1.3, tb[1] + 2.25]], yaw: HP }];   // (והאחרון - ממערב לשולחן הכסף)
      return C7[0].p.every(off7) ? C7[0] : C7.slice(1).find((c) => c.p.every((q) => off7(q) && !kBlocked(q[0], q[1], 2))) || C7[0];
    };
    const SFALIM_POUR = [44.08, 8.43];   // WINE_HANDS_702: בשתי ידיים - צעד קטן קרוב יותר (היה 44.15, 8.3), כדי שפי הכד יגיע אל מעל אמצע הספל   // POUR_JUG_501: קרוב יותר (היה 44.4, 7.45), כדי שפי הכד הנוטה יהיה מעל הספל   // SFALIM_303: where the priest of the libations stands to pour into the wine's bowl (40-altar.js: x 43.95, z 9.4) - the jug in his right hand, west of him and 1.95 before him, over its middle
    SC.nesachim = (a) => {
      // the wine at the south-west horn (the libation bowls there); the deputy on the horn with the flags; two priests with silver
      // trumpets on the marble table (the table of the fats, Rambam 2:15), then beside Ben Arza at the duchan (model choice: its middle)
      a.go("s13", [RX0(), onRamp(8)[1] + 0.6], 0, 2.6, { yaw: -HP });
      a.hold("s13", "p9", "R", 2.8, { two: "side" });   // WINE_HANDS_702
      a.walk("s13", [[RX0(), onRamp(8)[1] + 0.6], A(59.6, (onRamp(8)[1] + 0.6 - D + 12.2) / 2), A(59.4, 12.0), A(50.8, 9.8), A(46.6, 8.6), A(45.0, 8.05), A(SFALIM_POUR[0], SFALIM_POUR[1])], 3, 7, { carry: true, yaw: 0 });   // EAST_UP_211: up the east side, and at the top to his left, to the south-west horn; SFALIM_303: north of the bowls, to the wine's, facing it
      a.hold("sg", "flags", "R", 0);
      // SUDAR_A2: "הסגן עומד על הקרן" - up onto the south-west horn itself (its top: 40-altar.js, the hollow horns - he stands on its rim,
      // over the small square mouth), beside it on the altar's top first
      const HS = (SH.__horns || []).map((h) => { const v = h.getWorldPosition(new Vector3()); return { x: v.x, y: v.y + h.scale.y, z: v.z, h }; }).filter((q) => q.h.visible !== false && (!q.h.parent || q.h.parent.visible !== false));
      const sw = HS.length ? HS.reduce((b, q) => (q.z - q.x > b.z - b.x ? q : b)) : null;
      if (sw) {
        a.go("sg", [sw.x + 1.05, sw.z - 1.05], 0, 6, { hold: true, yaw: -Math.PI * 0.75 });
        // STEP_UP_701 (הסריקה הכללית, 23.12.2026): אל הקרן, ואל שולחן השיש - בפסיעה (עד כאן הופיעו למעלה בבת אחת)
        a.walk("sg", [[sw.x + 1.05, sw.z - 1.05], [sw.x, sw.z, 1000 + sw.y]], 6.05, 6.6, { hold: true, yaw: -Math.PI * 0.75 });
        a.at("sg", sw.x, sw.z, -Math.PI * 0.75, 6.6, { y: sw.y });
      } else a.go("sg", A(42.4, 7.4), 0, 6, { hold: true, yaw: -Math.PI * 0.75 });
      // SHULCHAN_210: the marble table stands by the altar's south-west corner (40-altar.js, ctx2.shared.rampTables - the Ra'avad); the
      // two step up onto it from its west side, and down to it again
      const tb = tableAt("marble"), TTOP = F + tableTop();
      const W7 = trWait(), sw1 = W7.p[0], sw2 = W7.p[1];
      a.go("tr1", sw1, 0, 5.2, { hold: true, yaw: W7.yaw });
      a.go("tr2", sw2, 0, 5.2, { hold: true, yaw: W7.yaw });
      // TABLE_TRUMPETS_A2 (the user's decision 102; as the water's libation, 57-add208.js): both on the marble table, 0.38 apart from its
      // middle along z, their faces to the bowls of the libations (40-altar.js: x 43.95, z 9.4) - until now facing east
      const sfB = A(43.95, 9.4), ywB = (q) => Math.atan2(sfB[0] - q[0], sfB[1] - q[1]);
      a.walk("tr1", [sw1, [tb[0], tb[1] - 0.38, 1000 + TTOP]], 5.25, 5.85, { hold: true, yaw: HP }); a.walk("tr2", [sw2, [tb[0], tb[1] + 0.38, 1000 + TTOP]], 5.25, 5.85, { hold: true, yaw: HP });   // STEP_UP_701
      a.at("tr1", tb[0], tb[1] - 0.38, ywB([tb[0], tb[1] - 0.38]), 5.85, { y: TTOP });
      a.at("tr2", tb[0], tb[1] + 0.38, ywB([tb[0], tb[1] + 0.38]), 5.85, { y: TTOP });
      a.hold("tr1", "tru1", "R", 0); a.hold("tr2", "tru2", "R", 0);
      a.pose("tr1", "trumpet", 6, 10); a.pose("tr2", "trumpet", 6, 10);
      a.fx("tekia", 6.42);
      const ba = [83.6, 0.6];   // DUCHAN_GAP_A2 (86.6 until then)
      a.at("ba", ba[0], ba[1], HP, 0);   // LEVITES_EAST_A2: Ben Arza, a Levite - his face to the people too
      a.walk("tr1", [[tb[0], tb[1] - 0.38], ...route(sw1, [ba[0] - 0.2, ba[1] - 1.8])], 10.4, 20.4, { hold: true, yaw: -HP });   // PACE_215: to 13.8 until 2.0.14 (they blow there at 21)
      a.walk("tr2", [[tb[0], tb[1] + 0.38], ...route(sw2, [ba[0] - 0.2, ba[1] + 1.8])], 10.4, 20.4, { hold: true, yaw: -HP });
      // POUR_JUG_501: הכד מעל ספל היין, קרוב לגופו; הוא נוטה, ופיו מעל הספל; הזרם יורד ממנו אל הספל. WINE_HANDS_702: בשתי ידיו, והכד נוטה ביניהן (עד כאן - על כף ימינו לבדה)
      { const wb0 = A(43.95, 9.4), h7 = twoDim("p9").half;
        a.work("s13", () => ({ R: [wb0[0] - h7, TOP0 + 1.36, wb0[1] - 0.29], L: [wb0[0] + h7, TOP0 + 1.36, wb0[1] - 0.29], lean: 0.27 }), 12.8, 17.2); }
      a.ramp("jugTilt", 0, 1, 13.3, 13.85);
      a.ramp("jugTilt", 1, 0, 16.55, 17.0);
      a.fx("pour", 13.3);   // SOUND_211: the wine
      { const wb = A(43.95, 9.4), ws = A(43.95, 9.4 + 0.69);   // SPOUT_SHORT_441: the hole (40-altar.js HZ)   // LIBATION_441: into the wine's bowl (40-altar.js BX[1], BZ), and out by its spout to the hole (HZ)
        a.put("wineFall", wb[0], TOP0 + 0.1, wb[1], 13.8); a.gone("wineFall", 16.6);
        if (!SH.sfalim || SH.sfalim.mode !== "tosafot") { a.put("wineSpout", ws[0], TOP0 + 0.0, ws[1], 14.2); a.gone("wineSpout", 17.0); } }
      a.pose("sg", "wave", 13.4, 17);
      a.pose("ba", "cymbal", 13.8, 15);
      a.fx("cymbal", 14);
      a.fx("song", 14.6);
      // MUSICIANS_305: the players and the twelve singers, with a pause at each section while the trumpets sound - "הגיעו לפרק - חלק
      // שבשיר. שכל שיר של יום חלקוהו לג' חלקים, שמפסיקין שם בין פרק לפרק" (Yachin, Tamid 7, 818:712); the song again after each
      for (const [t0, t1] of [[14.6, 21], [23.2, 26], [28.2, 30]]) { LEV_PLAY.forEach((k) => a.pose(k, "play", t0, t1)); LEV_SING.concat(LEV_KIDS).forEach((k) => a.pose(k, "sing", t0, t1)); }   // TZOARIM_A2: and the little ones
      a.fx("song", 23.2); a.fx("song", 28.2);
      for (const t of [21, 26]) { a.pose("tr1", "trumpet", t, t + 2); a.pose("tr2", "trumpet", t, t + 2); a.fx("tekiaShort", t + 0.42); }
      // PROSTRATE_WEST_209 (the user, 13.11.2026 02:57: "בעבודת הבוקר יש כמה פאדיחות עם ההשתחוויות יוצא שכאילו הוא משתחוה על המזבח"):
      // "הגיעו לפרק, תקעו, והשתחוו העם" (Tamid 7:3) - TOWARD THE HOUSE. The priests on the ulam's steps stood facing the people for the
      // blessing (east, to the altar): they turn west first. The three at their service on the altar's top and its ramp (the limbs,
      // the meal-offerings: "e", "s11", "s12") do not bow there. (Until 2.0.8 all of them bowed as they stood - to the altar, and on it.)
      const BOW = [...REST, "b4", "s3", "s4", "mc", "f", "k"];
      for (const k of BOW) a.face(k, -HP, 20.9);
      for (const k of BOW) { a.pose(k, "prostrate", 21.6, 24.6); a.pose(k, "prostrate", 26.6, 29.6); }
      a.tag("sg", "״הסגן עומד על הקרן והסודרים בידו״; ״הניף הסגן בסודרין״", 1, 18);
      a.tag("ba", "בן ארזא — הצלצל", 12, 18);
      a.tag("s13", "הנסכים", 3, 18);
    };
    SC.shir = (a) => {
      LEV_PLAY.forEach((k) => a.pose(k, "play", 0, 16));
      LEV_SING.concat(LEV_KIDS).forEach((k) => a.pose(k, "sing", 0, 16));   // MUSICIANS_305; TZOARIM_A2
      a.fx("song", 0.5);
      a.tag("v6", "שיר של יום", 0.5, 16);
    };
    SC.sof = () => {};
    // ---------------------------------------------------------------- applying the state to the scene
    // VESSEL_BENT_702 (יוני, 29.12.2026, 18:47, על הטני שבגיליון 532: ״הטני בתוך הגוף״): מי שעומד ובידו הטני או הכוז - זרועו כפופה, והכלי לפניו, כמו בהליכה. עד כאן נשמטה זרועו כשעצר, והכלי, שרחבו שני שלישי
    // אמה, נכנס לתוך בגדו (נמדד: רבע אמה)
    const VESSEL_BENT = { teni: 1, kuz: 1 };
    const POSES = {   // [right shoulder x, abduct, elbow], [left ...], lean - the arm hangs down; a negative x lifts it forward
      stand: [[0.05, 0.08, -0.15], [0.05, 0.08, -0.15], 0], hold: [[-0.55, 0.05, -1.0], [0.05, 0.08, -0.15], 0], carry: [[-0.5, -0.12, -1.15], [-0.5, -0.12, -1.15], 0], hang: [[-0.22, 0.3, -0.95], [-0.22, 0.3, -0.95], 0],   // HANDS_LIMBS_503: אבר תלוי מכל יד, הידיים מרוחקות, האמות קדימה
      fingers: [[-1.25, 0.05, -0.45], [0.05, 0.08, -0.15], 0], knock: [[-1.4, 0.05, -1.3], [0.05, 0.08, -0.15], 0.05], wash: [[-0.95, -0.12, -0.55], [-0.95, -0.12, -0.55], 0.18],
      scoop: [[-0.95, 0.05, -0.35], [-0.95, 0.05, -0.35], 0.42], rub: [[-0.35, 0.06, -0.12], [-0.35, 0.06, -0.12], 0], shovel: [[-0.85, -0.1, -0.5], [-0.75, -0.25, -0.7], 0.3], place: [[-0.9, -0.1, -0.4], [-0.9, -0.1, -0.4], 0.35],
      pour: [[-1.15, 0.05, -0.35], [0.05, 0.08, -0.15], 0.22], tip: [[-1.15, 0.05, -0.35], [0.05, 0.08, -0.15], 0],   /* MACHTA_POUR_701: כמו pour, זקוף - מעל השולחן שלפניו */ offer: [[-1.0, -0.05, -0.6], [-0.6, -0.1, -0.8], 0.15], water: [[-0.35, -0.1, -0.5], [0.05, 0.08, -0.15], 0.42],   /* LAMB_CUP_451: stooping, the cup low at the lamb's mouth */ point: [[-1.7, 0.1, -0.05], [0.05, 0.08, -0.15], 0],
      reach: [[-1.95, -0.05, -0.55], [-1.65, -0.08, -0.7], 0], raise: [[-2.53, -0.17, -0.04], [-2.43, -0.17, -0.04], 0], raiseHP: [[-1.82, -0.15, -0.04], [-1.78, -0.15, -0.04], 0], greet: [[-0.6, 0.05, -1.2], [-0.6, 0.05, -1.2], 0.12],
      trumpet: [[-1.5, -0.25, -1.45], [-1.45, -0.3, -1.55], 0], cymbal: [[-1.0, 0.5, -1.2], [-1.0, 0.5, -1.2], 0], wave: [[-2.6, 0.35, -0.2], [0.05, 0.08, -0.15], 0],
      play: [[-0.75, -0.15, -1.15], [-0.2, -0.12, -1.35], 0], throw: [[-1.5, 0.05, -0.2], [0.05, 0.08, -0.15], 0.1], prostrate: [[-2.9, 0.4, 0], [-2.9, 0.4, 0], 1.48],
      // KIDDUSH_211 (the user, 14.11.2026 23:36; Zevachim 19b, 130:754): "מניח ידו הימנית על גבי רגלו הימנית, וידו השמאלית על גבי רגלו
      // השמאלית, ומקדש" - each hand down to its leg. KIDDUSH_BEND_212 (the user, 16.11.2026 13:31: "הכהן צריך להיות כמה שיותר זקוף ורק
      // היד שלו על הרגל (כיפוף ולא נפילה...)"): the legs upright, the body bends at the waist (KB), each hand on its leg as low as it
      // reaches (kidReach) - until 2.1.2 the whole figure leaned from the ankles (0.5), as falling. The arms below: only where there is
      // no waist (the high priest's body) - there the old lean, a little less.
      kiddush: [[-0.3, 0.14, 0], [-0.3, 0.14, 0], 0.4],
      support: [[-0.7, -0.08, -0.35], [-0.7, -0.08, -0.35], 0.5],   // KIDD_HELP_T_441: bowed to the bowed back, his arms forward on it   // KIDDUSH_RYOSE_A2: the fellow's hands on the side and back of the one who sanctifies
      // NIGHT_WATCH_305: "שלום עליך" - the right hand raised before him; the blow of the staff or the pakia (applyFig); woken; up from
      // the stone; the left hand to the lantern and down to the cloak; the herald's two hands about his mouth (callArms)
      hail: [[-1.25, 0.12, -0.75], [0.05, 0.08, -0.15], 0.04], strike: [[-0.85, 0.05, -0.15], [0.05, 0.08, -0.15], 0.1],
      startle: [[0.05, 0.08, -0.15], [0.05, 0.08, -0.15], 0], rise: [[0.05, 0.08, -0.15], [0.05, 0.08, -0.15], 0],
      reachL: [[0.05, 0.08, -0.15], [-1.9, -0.05, -0.4], 0], lowerL: [[0.05, 0.08, -0.15], [-0.6, -0.05, -0.2], 0], call: [[-0.9, 0.2, -1.6], [-0.9, 0.2, -1.6], 0]
    };
    const KB = 0.95;   // KIDDUSH_BEND_212: how far he bends at the waist (rad) - a model choice
    // NIGHT_SIT_305 (the user, 19.11.2026 21:24: "כולל שומר ישן"): A GUARD ON HIS STONE. The legs (KIDDUSH_FOOT_213's: the thigh, the
    // knee, the shin, the foot) bent at the hip and the knee, the robe over the knees down to the feet (sitParts) and its lower part
    // hidden; awake ("sit") upright, the hands on the thighs; asleep ("doze") bent forward at the waist, the head bowed, the hands in
    // the lap, a slow breath - and a start at each blow (N.joltN, N.joltP); "situp": up in 0.9 s; "wake": up in 0.35 s, the hands
    // raised as "startle". The cloak about his shoulders (cloakOn: the API's cloak()) - "רק כסותו העליון שמסתמא התחתל בו, ובא עי"ז
    // לשינה" (Tiferet Yisrael, Middot 1:2). The stone's height (seat, amot), the postures and the cloak's form - model choices.
    // step: how far before the stone he stands up (his feet stay where they were; the stage puts the standing man there)
    const SIT = { seat: 0.63, step: 0.62, knee: [0.125, 1.02, 0.42], ank: [0.13, 0.47], gPel: null, gDrape: null, gCloak: null, mCloak: null };
    const sitArms = (f, doze) => {   // the hands' places: in the lap (asleep), on the thighs (awake); the targets in the bend's frame
      const key = doze ? "d" : "a";
      f.sitArms = f.sitArms || {};
      if (f.sitArms[key]) return f.sitArms[key];
      const K = SH.priestKit, FS = K.FS, WY = f.bend.position.y, A = f.A, th = doze ? 0.36 : 0, cb = Math.cos(th), sb = Math.sin(th), out = {};
      for (const side of [1, -1]) {
        const T = doze ? [side * 0.07, WY + 0.15 * FS, 0.25 * FS] : [side * 0.15, WY + 0.14 * FS, 0.3 * FS];
        const dy = T[1] - WY, Tb = [T[0], dy * cb + T[2] * sb, -dy * sb + T[2] * cb];
        out[side] = reach([side * A.sx, A.sy - WY, 0], Tb, A.up, A.fo + 0.06 * FS, side);
      }
      return (f.sitArms[key] = out);
    };
    const sitPose = (f, s, p, t) => {
      const doze = p === "doze", wake = p === "wake";
      const u = p === "situp" ? 1 - smooth(clamp(t / 0.9, 0, 1)) : wake ? 1 - smooth(clamp(t / 0.35, 0, 1)) : 1, w = 1 - u;
      const H = sitArms(f, doze || wake), q = { u, bend: 0, bz: 0, head: 0, lean: 0, R: H[-1], L: H[1], shift: doze || p === "sit" ? 0 : SIT.step * w };
      const mix = (a2, b2) => [lerp(a2[0], b2[0], w), lerp(a2[1], b2[1], w), lerp(a2[2], b2[2], w)];
      if (doze) {
        const jo = f.id === "gn" ? N.joltN : f.id === "gp" ? N.joltP : 0, br = Math.sin(t * 1.25);
        q.bend = 0.36 + 0.012 * br + 0.06 * jo * Math.sin(t * 31);
        q.bz = 0.04 * jo * Math.sin(t * 23);
        q.head = 0.62 + 0.03 * br;
      } else if (wake) {
        const k = smooth(clamp(t / 0.25, 0, 1)) * (1 - smooth(clamp((t - 0.6) / 0.4, 0, 1))), S2 = [lerp(0.05, -1.0, k), lerp(0.08, 0.45, k), lerp(-0.15, -1.25, k)];
        q.R = mix(H[-1], S2); q.L = mix(H[1], S2); q.bend = 0.36 * u; q.head = 0.62 * u; q.lean = -0.1 * k;
      } else if (p === "situp") {
        q.R = mix(H[-1], POSES.stand[0]); q.L = mix(H[1], POSES.stand[1]); q.bend = 0.3 * Math.sin(Math.PI * w);   // forward as he rises
      }
      return q;
    };
    const sitParts = (f) => {   // the seat under the robe above the waist, and the robe hanging from each knee (the robe's own material)
      const FS = SH.priestKit.FS, mR = f.body.material, g = new Group();
      if (!SIT.gPel) {   // (white vertex colours: the robe's material takes them, as the kit's legs)
        SIT.gPel = SH.priestKit.white(new SphereGeometry(1, 16, 10).scale(0.22 * FS, 0.12 * FS, 0.21 * FS));
        SIT.gDrape = SH.priestKit.white(new CylinderGeometry(0.1 * FS, 0.088 * FS, 1, 12, 1, true).translate(0, 0.5, 0));
      }
      const pel = new Mesh(SIT.gPel, mR);
      pel.castShadow = true;
      pel.position.set(0, f.bend.position.y - 0.04 * FS, -0.03 * FS);
      g.add(pel);
      const dr = {};
      for (const side of [1, -1]) { const m = new Mesh(SIT.gDrape, mR); m.castShadow = true; g.add(m); dr[side] = m; }
      g.visible = false;
      f.lean.add(g);
      return (f.sitP = { g, pel, dr });
    };
    // u: 1 seated, 0 standing - the body lowered so the hip is just over the stone, the knee before it, the foot on the floor
    const setSit = (f, u) => {
      const P = f.sitP || sitParts(f), on = u > 0.001;
      P.g.visible = on;
      if (on) { f.body.visible = u < 0.3; f.sitHid = true; }
      else if (f.sitHid) { f.body.visible = true; f.sitHid = false; }
      P.pel.visible = on && u >= 0.3;
      if (!on) return;   // the legs as setLeg left them (hidden, the feet his own)
      const FS = SH.priestKit.FS, hk = SIT.seat / FS + 0.1, dk = (1 - hk) * u;   // the hip over the floor when seated; its drop now (kit units)
      f.lean.position.y -= dk * FS;
      for (const side of [1, -1]) {
        const lg = f.legs[side];
        lg.g.visible = true;
        (side > 0 ? f.fl : f.fr).visible = false;
        const Hp = [side * 0.1 * FS, FS, 0];
        const Kp = [side * lerp(0.1, SIT.knee[0], u) * FS, lerp(0.55 + dk, SIT.knee[1], u) * FS, lerp(0.02, SIT.knee[2], u) * FS];
        const Ap = [side * lerp(0.1, SIT.ank[0], u) * FS, (dk + 0.15) * FS, lerp(-0.01, SIT.ank[1], u) * FS];
        seg(lg.th, Hp, Kp);
        lg.kn.position.set(Kp[0], Kp[1], Kp[2]);
        seg(lg.sn, Kp, Ap);
        lg.ft.rotation.set(0, 0, 0);
        lg.ft.position.set(Ap[0], Ap[1] - 0.15 * FS, Ap[2] + 0.01 * FS);
        seg(P.dr[side], Kp, [Ap[0], Ap[1] + 0.02 * FS, Ap[2]]);
      }
    };
    const cloakOn = (f, on) => {   // a cloak over the shoulders and the back, open before him; with the body above the waist
      if (!f.cloakG) {
        if (!on) return;
        if (!SIT.gCloak) {
          SIT.mCloak = new MeshStandardMaterial({ color: 0x6e5c46, roughness: 1, metalness: 0, side: DoubleSide });
          // rings from the neck down to below the waist (the kit's units): [y, half-breadth, half-depth] about the body and over the
          // arms; round him from his back (0) to ±2.3 rad, open before him; soft folds that grow toward the hem
          const RG = [[1.875, 0.1, 0.085], [1.84, 0.21, 0.13], [1.79, 0.34, 0.17], [1.72, 0.42, 0.195], [1.6, 0.4, 0.205], [1.4, 0.35, 0.21],
            [1.2, 0.33, 0.215], [1.0, 0.33, 0.225], [0.82, 0.34, 0.24]], NS = 30, PM = 2.3, pos = [], idx = [];
          RG.forEach(([y, a2, b2]) => {
            const k = clamp((1.72 - y) / 0.8, 0, 1);
            for (let j = 0; j <= NS; j++) { const ph = -PM + (2 * PM * j) / NS, w2 = 1 + 0.045 * k * Math.sin(9 * ph + 0.6); pos.push(a2 * w2 * Math.sin(ph), y, -0.02 - b2 * w2 * Math.cos(ph)); }
          });
          for (let i = 0; i < RG.length - 1; i++) for (let j = 0; j < NS; j++) { const q0 = i * (NS + 1) + j, q2 = q0 + NS + 1; idx.push(q0, q2, q0 + 1, q0 + 1, q2, q2 + 1); }
          SIT.gCloak = new BufferGeometry();
          SIT.gCloak.setAttribute("position", new Float32BufferAttribute(pos, 3));
          SIT.gCloak.setIndex(idx);
          SIT.gCloak.computeVertexNormals();
        }
        const m = new Mesh(SIT.gCloak, SIT.mCloak);
        m.castShadow = true;
        m.userData.noPick = true;
        f.upper.add(m);   // in the kit's units, above the waist
        f.cloakG = m;
      }
      f.cloakG.visible = on;
    };
    // NIGHT_WATCH_305: the herald's hands cupped about his mouth - the targets in the bending part's frame, as kidReach's (cached)
    const callArms = (f) => {
      if (f.callArms) return f.callArms;
      const K = SH.priestKit, FS = K.FS, WY = f.bend.position.y, A = f.A, my = K.HEAD_Y * FS - 0.135 - WY, out = {};
      for (const side of [1, -1]) out[side] = reach([side * A.sx, A.sy - WY, 0], [side * 0.075, my, 0.27], A.up, A.fo + 0.06 * FS, side);
      return (f.callArms = out);
    };
    const gripDown = () => (W && W.gripAt ? -W.gripAt[1].y : 0.08);   // HAND_A2: the closed hand's middle under the wrist (0.08 with the small hand)
    // an arm reaching a point: sp the shoulder, tp the point (in its parent's frame, amot); a the upper arm, b the forearm to the palm;
    // side as setArm's. [shoulder x, abduct, elbow] - the elbow bends forward. Out of reach: the arm straight toward the point.
    const reach = (sp, tp, a, b, side) => {
      const vx = tp[0] - sp[0], vy = tp[1] - sp[1], vz = tp[2] - sp[2], D3 = Math.hypot(vx, vy, vz) || 1e-6;
      const al = Math.asin(clamp(vx / D3, -0.9, 0.9)), ca = Math.cos(al);
      const Dp = Math.min(Math.hypot(vy, vz), (a + b) * ca - 1e-4), a2 = a * ca, b2 = b * ca;
      let phT = Math.atan2(-vz, -vy); if (phT > 1.7) phT -= Math.PI * 2;   // REACH_UP_702: יד מורמת מעל הכתף ומעט מאחוריה - הזרוע עולה מלפנים (עד כאן התהפכה הזווית, והיד קפצה שתי אמות)
      const be = Math.acos(clamp((a2 * a2 + Dp * Dp - b2 * b2) / (2 * a2 * Dp), -1, 1));
      const ga = Math.acos(clamp((a2 * a2 + b2 * b2 - Dp * Dp) / (2 * a2 * b2), -1, 1));
      return [phT + be, side * al, -(Math.PI - ga)];
    };
    // the hands' places for kiddush on a figure with a waist: on the front of each leg, the lowest it reaches (cached on the figure)
    // LAMPS_HANDS_219 (the user, 18.11.2026: "הוא לא באמת מטיב שם, הוא מתעסק שם למעלה"): the arm that reaches lamp s.lamp (the foot of
    // its flame, ctx2.shared.menorah.lampPos) - the hand on the lamp's side of him; the target in the frame of the arm's parent, as kidFoot's
    const trimArm = (f, s) => {
      const q = SH.menorah.lampPos(s.lamp), c = Math.cos(s.yaw), sn = Math.sin(s.yaw), dx = q[0] - s.x, dz = q[2] - s.z;
      const lx = dx * c - dz * sn, lz = dx * sn + dz * c, side = -1, A = f.A   /* RIGHT_LAMP_702 (דיווח, 26.12.2026: ״הכהן מדליק את המנורה ביד שמאל????״): תמיד בימין (״כל עבודה... בימין״). עד כאן - ביד הקרובה אל הנר */, WY = f.bend ? f.bend.position.y : 0;
      return { side, arm: reach([side * A.sx, A.sy - WY, 0], [lx, q[1] - s.y - WY, lz - 0.12], A.up, A.fo + gripDown(), side) };
    };
    // WORK_HANDS_501: an arm to a point of the world (as trimArm to a lamp): the side's shoulder to the closed hand's middle
    const workArm = (f, s, side, q, ln, bd, dd = 0) => {   // STAND_BENT_700: dd - כמה ירדו המותניים (ואחורה 0.55 ממנו) בכיפוף הברכיים
      const c = Math.cos(s.yaw), sn = Math.sin(s.yaw), dx = q[0] - s.x, dz = q[2] - s.z;
      const lx = dx * c - dz * sn, lz0 = dx * sn + dz * c, A = f.A, WY = f.bend ? (f.bend.userData.y0 != null ? f.bend.userData.y0 : f.bend.position.y) : 0;
      // (the body leans forward about the feet by ln: the point in the leaning body's frame)
      const cl = Math.cos(ln || 0), sl = Math.sin(ln || 0), ly0 = q[1] - s.y, ly = ly0 * cl + lz0 * sl, lz = -ly0 * sl + lz0 * cl;
      // KORBAN_501: bowed at the waist by bd (the arms are the bending part's): the point in that part's frame (as kidReach's toBend)
      let yy = ly - (WY - dd), zz = lz - 0.12 + 0.55 * dd;
      if (bd && f.bend) { const cb = Math.cos(bd), sb = Math.sin(bd), y2 = yy * cb + zz * sb, z2 = -yy * sb + zz * cb; yy = y2; zz = z2; }
      return reach([side * A.sx, A.sy - WY, 0], [lx, yy, zz], A.up, A.fo + gripDown(), side);
    };
    // STAND_BENT_700 (יוני, 20.12.2026 06:14, על גיליון 313: ״צריך להיות בעמידה! אפשר כיפוף, אבל בעמידה... שחיטה זה רק בעמידה״): מי
    // שידיו עובדות ליד הרצפה (השוחט, מקבל הדם, המשקה, המולח) עומד על שתי כפות רגליו וכפוף אל מלאכתו - לא כורע על ברכיו ולא מונמך אל
    // תוך הרצפה. הכיפוף כמו בקידוש ידיים ורגליים (הערכה: KIDDUSH_CROUCH_K - ״כפוף כאדם כפוף״): במותניים עד 80 מעלות, והשאר מן
    // הברכיים - הירכיים יורדות ונסוגות (d, ואחורה 0.55 ממנו), הברכיים קדימה תחת הכתונת, והראש מורם. stoopFor - הכיפוף הקטן ביותר
    // שבו כל יד מגיעה אל מקומה (הזרוע עד 0.96 מאורכה); החשבון כמו ב־workArm. כמה - בחירת מודל
    const stoopFor = (f, s, wk, ln) => {
      const A = f.A, WY = f.bend.userData.y0 != null ? f.bend.userData.y0 : f.bend.position.y, c = Math.cos(s.yaw), sn = Math.sin(s.yaw), RR = (A.up + A.fo + gripDown()) * 0.96, cl = Math.cos(ln || 0), sl = Math.sin(ln || 0), pts = [];
      for (const [side, q] of [[-1, wk.R], [1, wk.L]]) if (q) { const dx = q[0] - s.x, dz = q[2] - s.z, lz0 = dx * sn + dz * c, ly0 = q[1] - s.y; pts.push([dx * c - dz * sn - side * A.sx, ly0 * cl + lz0 * sl, -ly0 * sl + lz0 * cl - (wk.fwd == null ? 0.12 : wk.fwd)]); }   // CRANK_702: fwd 0 - כשהכף אוחזת בדבר עצמו
      const far = (th, d) => { const cb = Math.cos(th), sb = Math.sin(th); let m = 0; for (const [x, y, z] of pts) { const yy = y - (WY - d), zz = z + 0.55 * d; m = Math.max(m, Math.hypot(x, yy * cb + zz * sb - (A.sy - WY), -yy * sb + zz * cb)); } return m; };
      // KNEES_702 (הסריקה של ההדגמות, A-002, C-030: שני הכפופים עמדו ברגליים ישרות וגב מאוזן, כשולחן, וראשיהם נגעו): עומד וכפוף כדרך בני אדם - הגב עד שבעים מעלות (wk.top - פחות),
      // והשאר בכיפוף הברכיים; ורק כשגם כך הידיים אינן מגיעות - עד שמונים. הזוויות - בחירת מודל
      let TOP = wk.top || 1.22; const b0 = Math.min(wk.bend || 0, TOP);
      const least = (fn, lo, hi, st) => { if (fn(lo)) return lo; let x = lo; while (x < hi && !fn(Math.min(hi, x + st))) x += st; if (x >= hi) return hi; let u = Math.min(hi, x + st); for (let i = 0; i < 10; i++) { const m = (x + u) / 2; if (fn(m)) u = m; else x = m; } return u; };
      if (wk.high && far(0, 0) > RR) { let bt = 0, bf = far(0, 0); for (let t = 0.05; t <= TOP; t += 0.05) { const q = far(t, 0); if (q <= RR) { bt = t; break; } if (q < bf - 1e-3) { bf = q; bt = t; } } if (far(bt, 0) <= RR || bt < 0.6) return { th: bt, d: 0 }; }   // PYRE_LAID_800: ידיים גבוהות - אין להתכופף אליהן
      const th = least((t) => far(t, 0) <= RR, b0, TOP, 0.05);
      const d = far(th, 0) <= RR ? 0 : least((q) => far(TOP, q) <= RR, 0, 0.62, 0.03);
      if (d > 0 && far(TOP, d) > RR + 1e-3) { TOP = 1.39; const t2 = least((t) => far(t, 0) <= RR, b0, TOP, 0.05); return { th: t2, d: far(t2, 0) <= RR ? 0 : least((q) => far(TOP, q) <= RR, 0, 0.9, 0.03) }; }
      return { th, d };
    };
    const kidReach = (f) => {
      if (f.kidArms) return f.kidArms;
      const K = SH.priestKit, FS = K.FS, WY = f.bend.position.y, cb = Math.cos(KB), sb = Math.sin(KB);   // (KIT is the world builder's own)
      const A = f.A, a = A.up, b = A.fo + 0.06 * FS;
      const toBend = (x, y, z) => { const dy = y - WY; return [x, dy * cb + z * sb, -dy * sb + z * cb]; };   // the figure's frame -> the bending part's
      const out = {};
      for (const side of [1, -1]) {
        const sp = [side * A.sx, A.sy - WY, 0];
        let best = null;
        for (let y = 0.18; y <= 1.2; y += 0.02) {
          const tp = toBend(side * 0.1 * FS, y * FS, (K.spl(K.bZ, y) + 0.05) * FS);
          if (Math.hypot(tp[0] - sp[0], tp[1] - sp[1], tp[2] - sp[2]) <= (a + b) * 0.985) { best = tp; break; }
        }
        out[side] = reach(sp, best || toBend(side * 0.1 * FS, 0.9 * FS, 0.25 * FS), a, b, side);
      }
      return (f.kidArms = out);
    };
    // KIDDUSH_FOOT_213 (the user, 16.11.2026 17:14: "הקידוש צריך להיות יד ימין על רגל ימין (מורמת) וכן בשמאל לפי הסדר! בכל ההדגמות!"):
    // the leg in the figure's frame (the priest's kit units; side +1 the left): the hip; the knee and the ankle standing (0) and raised
    // (1: the thigh a little above the level, the shin down and forward); the foot's pitch (the toes a little down). The foot's ankle
    // point is (0, 0.15, -0.01) of its geometry, its top (0, 0.06, 0.10). The shapes and the height - model choices.
    // KIDDUSH_LEG_214 (as the First Temple's 58-ark.js ARK_LEG): the leg reaches further forward and the foot is higher - the knee at the
    // hip's height, the hand on the foot 1.34 above the floor and 1.3 ahead of him; until 2.0.13 the knee rose above the hip and the shin
    // ran in under the bent body, so that the leg itself was hardly seen - and the bend is less (42 degrees instead of 48)
    const LEG = { hip: 1.0, k0: [0.1, 0.55, 0.02], k1: [0.18, 1.12, 0.43], a0: [0.1, 0.15, -0.01], a1: [0.27, 1.02, 0.83], pitch: 0.1, side: 0.12 };   // side: the body leans a little to the standing leg (the head off the stream)
    const legAt = (side, u) => {
      const L2 = (a, b) => [side * lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
      return { H: [side * 0.1, LEG.hip, 0], K: L2(LEG.k0, LEG.k1), A: L2(LEG.a0, LEG.a1), pitch: LEG.pitch * u };
    };
    const footTop = (A, pitch) => { const c = Math.cos(pitch), sn = Math.sin(pitch); return [A[0], A[1] - 0.09 * c - 0.11 * sn, A[2] - 0.09 * sn + 0.11 * c]; };
    KID.local = (side) => { const FS = SH.priestKit.FS, q = legAt(side, 1), T = footTop(q.A, q.pitch); return [T[0] * FS, (T[1] + 0.035) * FS, T[2] * FS]; };   // the hand's place (amot)
    // where he stands for each side: the hand on the raised foot at KID.P (under the north spout's stream)
    // KIDDUSH_SOUTH_214: his face to the laver (south) for both - the right foot raised ahead of him, a step west, the left; he stands on
    // the court's floor, 0.56 north of the well's curb (until 2.0.13 he faced east for the right and west for the left and stood on the
    // well's wall - from the laver's own eye, in the west, the right was washed behind his back). From that eye both are seen from the side.
    KID.P = [22, 54.25];   // 40-altar.js: the laver KX 22, KZ 57; the north spout's mouth at z 55.35 - the stream comes 1.1 out
    KID.yaw = () => 0;
    KID.spot = (side) => {
      const T = KID.local(side), ps = KID.yaw(side), x2 = T[0] * Math.cos(ps) + T[2] * Math.sin(ps), z2 = -T[0] * Math.sin(ps) + T[2] * Math.cos(ps);
      return [KID.P[0] - x2, KID.P[1] - z2];
    };
    // the bend (the least that lets the hand reach the foot) and the arm's angles, per figure and side (cached)
    const kidFoot = (f, side) => {
      f.kidFoot = f.kidFoot || {};
      if (f.kidFoot[side]) return f.kidFoot[side];
      const K = SH.priestKit, FS = K.FS, WY = f.bend.position.y, A = f.A, a = A.up, b = A.fo + 0.06 * FS;
      const T = KID.local(side), sp = [side * A.sx, A.sy - WY, 0];
      const ph = side * LEG.side, cp = Math.cos(ph), spp = Math.sin(ph);   // the bend group: Rx(th) then Rz(ph) (Euler XYZ) - the target back through both
      let th = 0, Tb = null;
      for (th = 0; th <= 1.3; th += 0.02) {
        const cb = Math.cos(th), sb = Math.sin(th), dy = T[1] - WY, y1 = dy * cb + T[2] * sb, z1 = -dy * sb + T[2] * cb;
        Tb = [T[0] * cp + y1 * spp, -T[0] * spp + y1 * cp, z1];
        if (Math.hypot(Tb[0] - sp[0], Tb[1] - sp[1], Tb[2] - sp[2]) <= (a + b) * 0.985) break;
      }
      return (f.kidFoot[side] = { th, ph, arm: reach(sp, Tb, a, b, side) });
    };
    const _lv = new Vector3(), _lw = new Vector3(), _lup = new Vector3(0, 1, 0);
    const seg = (m, a, b) => { _lv.set(a[0], a[1], a[2]); _lw.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const n = _lw.length() || 1e-6; m.position.copy(_lv); m.quaternion.setFromUnitVectors(_lup, _lw.multiplyScalar(1 / n)); m.scale.set(1, n, 1); };
    const setLeg = (f, side, u) => {
      const lg = f.legs[side], on = u > 0.02;
      if (lg.g.visible !== on) lg.g.visible = on;
      const own = side > 0 ? f.fl : f.fr;
      if (own.visible === on) own.visible = !on;
      if (!on) return;
      const FS = SH.priestKit.FS, q = legAt(side, u), H = q.H.map((v) => v * FS), Kp = q.K.map((v) => v * FS), A = q.A.map((v) => v * FS);
      seg(lg.th, H, Kp);
      lg.kn.position.set(Kp[0], Kp[1], Kp[2]);
      seg(lg.sn, Kp, A);
      const c = Math.cos(q.pitch), sn = Math.sin(q.pitch), ay = 0.15 * FS, az = -0.01 * FS;
      lg.ft.rotation.set(q.pitch, 0, 0);
      lg.ft.position.set(A[0], A[1] - (ay * c - az * sn), A[2] - (ay * sn + az * c));
    };
    // the north spout's stream (40-altar.js: its mouth at x 22, y KY + 1.22 - 0.129, z 55.35, pointing north and down by 0.35) onto the
    // hand on the raised foot (KID.P), and off the foot to the floor; built on first use
    // KIYOR_A2 / KIDDUSH_A2: the water from a spout's tap onto the hands on the feet, and off them to the floor (decision 38: "המים היו
    // נשפכים על הרצפה ולא לתוך קערה") - for the spouts in `list` (40-altar.js kiyorInfo: their mouths); built on first use
    // KIDDUSH_WATER_A2 (the user: "גם היד נשטפת, ולא רק נשענת על הרגל"): the stream from the tap falls ON THE HANDS that lie on the feet,
    // and runs off them onto the feet and down to the floor; water seen on the hands and on the feet - at each spout, for the priest
    // who sanctifies there ("t" at the west spout; "s1".."s12" at the twelve). The stream follows his hands as he bends (KID.waterAt,
    // every frame while it runs). Until now the stream fell to a point at the laver's foot.
    // KID_WATER_FIG_700 (יוני, 20.12.2026, על הקידוש בתחילת הוצאת הדשן: ״לא יורד מים״): ארבעת האחים (b1..b4) מקדשים בארבעה דדים (BRO_SP),
    // אבל הזרם חיפש בכל דד את ״s״ ומספר הדד (s3, s2, s1, s12) - דמויות שאינן מקדשות שם - ולכן לא הוצג כלל (גם בשלב התפוח של עבודת הבוקר).
    // עכשיו figs: מי מקדש בכל דד (ברירת המחדל - כמו עד כאן: s1..s12 בשנים עשר, ו־t בדד אחד)
    KID.water = (list, figs) => {
      const g = new Group();
      g.name = "kiddushWater";
      const M = tm_water(new MeshStandardMaterial({ color: 0x7db8ec, emissive: 0x15406a, emissiveIntensity: 0.5, roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.8, depthWrite: false }), { mode: "fall", scale: 0.3 });   // WATER_420
      const cyl = (r0, r1) => { const q = new CylinderGeometry(r1, r0, 1, 7, 1, true); q.translate(0, 0.5, 0); const m = new Mesh(q, M); m.renderOrder = 5; g.add(m); return m; };
      const blob = (sx, sy, sz) => { const m = new Mesh(new SphereGeometry(1, 10, 6), M); m.scale.set(sx, sy, sz); m.renderOrder = 5; g.add(m); return m; };
      g.userData.items = list.map((i) => ({
        i, fig: figs ? figs[list.indexOf(i)] : list.length > 1 ? "s" + (i + 1) : "t",
        stream: [], jet: null, pud: null, on: -1,   // JET_801 (יוני, 30.12.2026, 22:30: ״לא עדכנת את הזרם שם. זה נכון גם לגבי הכיור״): הזרם והשלולית מערכת jet-kit (נבנים כשהמים נפתחים); עד כאן שמונה גלילים ועיגול
        drip: [cyl(0.02, 0.016), cyl(0.02, 0.016), cyl(0.014, 0.012), cyl(0.014, 0.012)],
        film: [blob(0.05, 0.012, 0.065), blob(0.05, 0.012, 0.065), blob(0.06, 0.012, 0.09), blob(0.06, 0.012, 0.09)],   // KIDDUSH_FLAT_A2: thinner - the hands seen under the water
        pool: null
      }));
      W.group.add(g);
      return g;
    };
    const _kq = [new Vector3(), new Vector3(), new Vector3(), new Vector3(), new Vector3(), new Vector3()], _kb = new Vector3(), _kc = new Vector3();
    const v3a = (v) => [v.x, v.y, v.z];
    KID.waterAt = (g) => {
      const I = KIY();
      for (const it of g.userData.items || []) {
        const o = I.spouts[it.i], f = W.figs[it.fig];
        const show = !!(o && f && f.g.visible && f.st && f.st.pose === "kiddush");
        for (const m of [...it.drip, ...it.film]) m.visible = show;
        if (it.jet) it.jet.g.visible = it.pud.g.visible = show;
        if (!show) { it.on = -1; continue; }
        const T8 = tm_waterU.uTmT.value; if (it.on < 0 || T8 < it.on) it.on = T8;
        if (!it.jet) { it.jet = tm_jet({ r: 0.036, drops: g.userData.items.length < 5 }); it.pud = tm_jetPuddle({ r: 0.5, seed: it.i * 1.7 }); g.add(it.jet.g, it.pud.g); }
        const op8 = Math.min(1, (T8 - it.on) / 0.5);
        // KIDDUSH_FLAT_A2: the palms on the feet - the stream onto the backs of both hands between them, off the fingers onto the toes
        // and off the toes to the floor ("המים מהברז נופלים על גב היד, ומשם על הרגל, ושתיהן נשטפות יחד")
        const FSk = SH.priestKit ? SH.priestKit.FS : 1, flat = !!(f.R.wr && f.kidH);
        const hR = flat ? f.R.wr.localToWorld(_kq[0].set(0, -0.064 * FSk, 0)) : f.R.grip.getWorldPosition(_kq[0]);   // HAND_A2: the palm's middle (0.05 with the small hand)
        const hL = flat ? f.L.wr.localToWorld(_kq[1].set(0, -0.064 * FSk, 0)) : f.L.grip.getWorldPosition(_kq[1]);
        const fR = flat ? f.fr.localToWorld(_kq[2].set(0, 0.03 * FSk, 0.2 * FSk)) : f.fr.getWorldPosition(_kq[2]);
        const fL = flat ? f.fl.localToWorld(_kq[3].set(0, 0.03 * FSk, 0.2 * FSk)) : f.fl.getWorldPosition(_kq[3]);
        if (!flat) { const ft = 0.11 * FSk; fR.y += ft; fL.y += ft; }
        const H = _kq[4].copy(hR).add(hL).multiplyScalar(0.5); H.y += flat ? 0.045 : 0.03;
        // the stream: out of the tap and down onto the hands (a quadratic curve in four pieces)
        const P0 = _kq[5].set(o.p[0], o.p[1], o.p[2]), sx = Math.sin(o.a), sz = Math.cos(o.a);
        const C = _kc.set(o.p[0] + sx * 0.3, o.p[1] - 0.05, o.p[2] + sz * 0.3);
        // KIDDUSH_FLAT_A2: out of the mouth level and falling - straight on across, down as the square of the way (a jet's arc); JET_801: צינור אחד רציף
        it.jet.set({ from: P0, to: H, open: op8, closing: false, t: T8 });
        // off the hands onto the feet, and off the feet to the floor
        seg(it.drip[0], v3a(hR), v3a(fR)); seg(it.drip[1], v3a(hL), v3a(fL));
        const fy0 = (f.st && typeof f.st.y === "number" ? f.st.y : F) + 0.01;   // KIYOR_PLACE_470: his own floor (the steps)
        seg(it.drip[2], v3a(fR), [fR.x, fy0, fR.z]); seg(it.drip[3], v3a(fL), [fL.x, fy0, fL.z]);
        // the water on the hands and on the feet
        it.film[0].position.copy(hR); it.film[1].position.copy(hL);
        it.film[2].position.copy(fR); it.film[3].position.copy(fL);
        it.film[0].rotation.y = it.film[1].rotation.y = it.film[2].rotation.y = it.film[3].rotation.y = f.g.rotation.y;
        it.pud.set({ x: (fR.x + fL.x) / 2, y: fy0 + 0.002, z: (fR.z + fL.z) / 2, grow: Math.min(1, Math.max(0, (T8 - it.on - 0.6) / 3)), t: T8 });
      }
    };
    // SUDAR_A2 (the user: "הגבהת הסודר כמו בחלמיש — שייך גם להדגמת הבוקר"; B-04, B-05): THE DEPUTY'S SUDAR - "הסגן עומד על הקרן
    // והסודרין בידו... הניף הסגן בסודרין, והקיש בן ארזא בצלצל, ודברו הלוים בשיר" (Tamid 7:3, 88:40); its form a flag - the Rambam's
    // commentary there (575:79) "וסודרין — הם דגלים"; its size, its colour and the way it is held as the booklet draws it: a black cloth
    // held by its corner, hanging by his side, then raised high and waved. SH.makeSudar() - for both demonstrations (the water's
    // libation, 57-add208.js, too): a Group whose origin is the corner in the hand, the cloth along its -y (and -x); .userData.tick(t, k) ripples
    // it (k 0 - still, 1 - waved). Its measures (0.62 x 1.0) and the ripple - model choices.
    SH.makeSudar = () => {
      // SUDAR_CLOTH_702: אותו סודר שחור, ועכשיו הוא בד: אריג, אמרה בשוליים, וקפלים שיוצאים מן הפינה שביד (עד כאן לוח חלק)
      const g = new Group(), W0 = 0.62, L0 = 1.0, geo = new PlaneGeometry(W0, L0, 18, 28);
      geo.translate(-W0 / 2, -L0 / 2, 0);   // from the corner in the hand along the fingers' way (down by his side; up over the raised hand)
      const pos = geo.attributes.position, base = Float32Array.from(pos.array), FD = new Float32Array(pos.count), CL = new Float32Array(pos.count * 3);
      for (let i = 0; i < pos.count; i++) { const x = -base[i * 3], y = -base[i * 3 + 1], d = Math.hypot(x, y), th = Math.atan2(x, y), e = Math.min(x, y, W0 - x, L0 - y), hem = e < 0.028 ? 0.8 : 1;
        FD[i] = 0.03 * Math.min(1, d * 1.5) * Math.sin(th * 13 + 0.7 + 0.8 * d) + 0.012 * d * Math.sin(th * 29 + d * 5) + 0.008 * Math.sin(x * 17 + 1) * Math.sin(y * 11); CL.fill(hem, i * 3, i * 3 + 3); }
      geo.setAttribute("color", new BufferAttribute(CL, 3));
      const wv = tm_clothTex().clone(); wv.repeat.set(5, 8); wv.needsUpdate = true;
      const m = new Mesh(geo, new MeshStandardMaterial({ color: 0x25252b, map: wv, bumpMap: wv, bumpScale: 0.5, vertexColors: true, roughness: 0.86, metalness: 0, side: DoubleSide }));
      m.castShadow = true;
      g.add(m);
      g.userData.tick = (t, k) => {
        for (let i = 0; i < pos.count; i++) {
          const x = base[i * 3], y = base[i * 3 + 1], d = Math.hypot(x, y) / L0;
          pos.array[i * 3 + 2] = FD[i] * (1 - 0.45 * k) + (0.03 + 0.16 * k) * d * Math.sin(6.5 * d - (3 + 7 * k) * t) + 0.05 * k * d * d * Math.sin(2.1 * t);
          pos.array[i * 3] = x * (1 - 0.12 * k * d * (0.5 + 0.5 * Math.sin(4 * t + 3 * d)));
        }
        pos.needsUpdate = true;
        geo.computeVertexNormals();
      };
      g.userData.tick(0, 0);
      return g;
    };
    const setArm = (A2, v, side) => { A2.sh.rotation.x = v[0]; A2.sh.rotation.z = side * v[1]; A2.el.rotation.x = v[2]; };
    // MUSICIANS_305 (the user, 19.11.2026 21:08: "צריך גם לעשות את הלוויים מנגנים, אותו דבר בעבודת הבוקר. אם הם מנגנים, לא יכולים
    // לעמוד כמו פסלים"): THE PLAYER'S RIGHT HAND on the strings of the instrument in his left (the lyre: seven strings on its face - KINOR7_A2; the
    // harp: ten along it - NEVEL10_A2) - across them and back, a stroke in about 0.45 s, from the face of the strings nearer to him; the left arm
    // as POSES.play. And every Levite of the song - the players and the twelve singers - sways a little with it (songSway: the body
    // above the waist, aside and forward). Until 2.0.13 the right arm swung 0.12 in the air, and the singers stood still. The
    // motions - model choices
    const PLAY_STR = { lyre: [[-0.14, 0.33], [0.14, 0.38]], nevel: [[0.1, 0.45], [0.42, 0.55]] };
    const mPA = new Matrix4(), mPB = new Matrix4(), mPI = new Matrix4(), qP = new Quaternion(), eP = new Euler(), vP = new Vector3(), vP1 = new Vector3(), vP2 = new Vector3();
    const figNo = (f) => { if (f.no == null) { let h = 0; for (const c of String(f.id)) h = (h * 31 + c.charCodeAt(0)) % 997; f.no = h; } return f.no; };
    const playArm = (f, t) => {
      if (!f.A || !f.L || !f.L.grip || !f.R) return null;
      const inst = /^l(10|11)$/.test(f.id) ? "nevel" : /^l[1-9]$/.test(f.id) ? "lyre" : null, pr = inst && W.props[inst + "1"];
      if (!pr) return null;
      setArm(f.L, POSES.play[1], 1);
      f.L.sh.updateMatrix(); f.L.el.updateMatrix(); f.L.grip.updateMatrix();
      mPA.multiplyMatrices(f.L.sh.matrix, f.L.el.matrix).multiply(f.L.grip.matrix);
      if (pr.upright) {   // upright (applyProps): its own place in the hand, turned as the figure and by its own turn (grip.r[1])
        vP.set(pr.grip.p[0], pr.grip.p[1], pr.grip.p[2]).applyMatrix4(mPA);
        mPA.makeRotationY(pr.grip.r[1] || 0).setPosition(vP);
      } else {
        mPB.compose(vP.set(pr.grip.p[0], pr.grip.p[1], pr.grip.p[2]), qP.setFromEuler(eP.set(pr.grip.r[0], pr.grip.r[1], pr.grip.r[2])), vP2.set(1, 1, 1));
        mPA.multiply(mPB);   // the instrument in the frame of the arms' parent
      }
      const sp = f.R.sh.position;
      vP1.copy(sp).applyMatrix4(mPI.copy(mPA).invert());   // the right shoulder in the instrument's frame: which face of the strings is his
      const side = vP1.z >= 0 ? 1 : -1, ab = PLAY_STR[inst], u = 0.5 + 0.5 * Math.sin(t * 14 + figNo(f));
      vP.set(ab[0][0] + (ab[1][0] - ab[0][0]) * u, ab[0][1] + (ab[1][1] - ab[0][1]) * u, side * 0.06).applyMatrix4(mPA);
      return reach([sp.x, sp.y, sp.z], [vP.x, vP.y, vP.z], f.A.up, f.A.fo + gripDown(), -1);
    };
    const songSway = (f, s) => {
      const t = s.t || 0, k = smooth(clamp(t / 0.6, 0, 1)) * smooth(clamp((s.tl == null ? 9 : s.tl) / 0.5, 0, 1)), ph = figNo(f) * 0.11;
      return [0.055 * k * Math.sin(t * 2.4 + ph), k * (0.04 + 0.035 * Math.sin(t * 4.8 + ph))];
    };
    const _qI = new Quaternion();   // KIDDUSH_FLAT_A2
    const BLESS_PALM = 1, _qW1 = new Quaternion(), _qW2 = new Quaternion(), _qW3 = new Quaternion(), _vX = new Vector3(1, 0, 0), _vY = new Vector3(0, 1, 0), _vZ = new Vector3(0, 0, 1);   // BIRKAT_V_A2
    // TAMID_BENCH_LIFT_603 (דיווח משתמש, 16.12.2026: ״תעשו בבקשה שהאנשים לא ׳ישקעו׳ ברצפה״ - בהדגמת השלמים): הדמויות של עולם ההדגמה
    // (עבודת הבוקר, העולה, השלמים, החטאת ועוד) אינן ״יחידות״ של 58-warp, ולכן לא הורמו מעל שורות האיצטבאות כשאר הדמויות (BENCH_FEET_487) -
    // נמדד: כהן שהלך לאורך השורות היה אמה בתוכן, ובעל הקרבן חצי אמה. עכשיו: מי שעומד ברצפת העזרה מורם בגובה השורה שתחת רגליו (SH.benches.liftAt,
    // באותה עלייה רכה של STEP_SOFT_503); מי שהדרך שלו כבר בגובה השורה - כמות שהוא
    const benchUp = (x, y, z) => { const B = SH.benches; if (!B || !B.on || typeof B.liftAt !== "function" || y > F + 0.3 || y < F - 0.5) return 0; try { return B.liftAt(x, z, y) || 0; } catch (_) { return 0; } };
    // ועוד: מי שרגליו מתחת לרצפה כפי שהיא מוצגת (נמדד בשלמים: הכהן והבעלים במקום הסמיכה, שזז עם מקום המזבח, אמה ורבע וחצי אמה בתוך
    // הרצפה) - עולה אל הרצפה, אם היא עד אמה וחצי מעל רגליו (floorAt - מן הרצפה שהעין רואה, במטמון)
    const groundUp = (x, y, z) => { if (y === TOP) return y;   /* TOP_FLAT_800 */ let fl = NaN; try { fl = floorAt(x, z, y); } catch (_) { fl = NaN; } return isFinite(fl) && fl > y + 0.06 && fl - y < 1.6 ? fl : y; };
    // ROW_BASE_701 (הסריקה הכללית, 23.12.2026 - בדיקת קפיצות הגובה): הגובה לאורך דרך נמדד בנקודות (עד 1.2 אמה זו מזו), וביניהן - בקו ישר. נקודה שנפלה
    // על שורת איצטבאות העלתה את כל הקטע שלפניה ושאחריה, ועל זה נוספה ההגבהה הרכה של השורה: החוצים את השורות לאט עלו עד 1.3 אמות, צנחו ושוב עלו. ליד שורה
    // (עד אמה וחצי) הבסיס הוא רצפת העזרה, וההגבהה - לפי המקום שבו הוא דורך עכשיו; מה שגבוה באמת (הכבש, הדרך ליסוד) נמדד תחתיו (groundUp)
    const rowBase = (x, y, z) => {
      if (!(y > F + 0.05 && y <= F + 1.05)) return y;
      try { const B = SH.benches; if (B && B.on && fnc(B.rects)) for (const r of B.rects()) if (x > r[0] - 1.5 && x < r[1] + 1.5 && z > r[2] - 1.5 && z < r[3] + 1.5) return F; } catch (_) {}
      return y;
    };
    const placeY = (x, y0, z) => { const y = rowBase(x, y0, z); return Math.max(y + benchUp(x, y, z), groundUp(x, y, z)); };
    // TURN_SOFT_702 (יוני, 27.12.2026: ״שהכול יהיה טבעי ואמיתי יותר״): מי שפונה - פונה. עד כאן כל דמות התהפכה ברגע אחד אל כיוונה החדש, בפינות הדרך ובסופה. עכשיו הגוף מסתובב
    // בתנועה (חצי סיבוב - כחצי שנייה). בקפיצה ממקום למקום, או כשמריצים את ההדגמה אל רגע אחר - מיד. הקצב - בחירת מודל
    const softYaw = (f) => {
      const s = f.st, n7 = performance.now(), dt = n7 - (f.tyT || 0);
      if (f.tyY == null || N.leap || !(dt >= 0 && dt < 500) || Math.hypot(s.x - f.tyX, s.z - f.tyZ) > 1.5) f.tyY = s.yaw;
      else {
        let d = (s.yaw - f.tyY) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; else if (d < -Math.PI) d += Math.PI * 2;
        const lim = 0.0085 * dt; f.tyY = Math.abs(d) < 2e-3 ? s.yaw : f.tyY + clamp(d * (1 - Math.exp(-dt / 100)), -lim, lim);
      }
      f.tyT = n7; f.tyX = s.x; f.tyZ = s.z;
      return f.tyY;
    };
    // SPREAD_702 (הסריקה הרציפה, 28.12.2026): בהליכה בקבוצה - אל לשכת הגזית, אל הפיסות, בסיבוב השמירה, אל השתחוויה - כהנים עברו זה בתוך זה (נמדד: עד מאית אמה בין שני גופים). עכשיו מי שמהלך
    // זז מעט הצידה מחברו: ההולכים זה מול זה - כל אחד לימינו, וההולכים יחד - זה מזה. עד חצי אמה מן הדרך, ובהדרגה. מי שעובד או אוחז בדבר - במקומו. רק בעבודת הבוקר. המידה - בחירת מודל
    const SPREAD_R = 0.95, SPREAD_MAX = 0.55;
    const spread = (id) => {
      const L = [], now = performance.now(), dt = now - (W.spT || 0), on = !/^(olah|ash|cht|shl|dsh)/.test(id); W.spT = now;
      const jump = N.leap || !(dt >= 0 && dt < 500), keep = jump ? 0 : Math.exp(-dt / 280), lim = jump ? 9 : 0.0032 * dt;
      for (const k in W.figs) {
        const f = W.figs[k], s = f.st; if (!s.vis || !on) { f.sp = null; continue; }
        const o = f.sp && !jump ? f.sp : { x: 0, z: 0 }; f.sp = { x: o.x * keep, z: o.z * keep, x0: o.x, z0: o.z };
        L.push(f); f.spW = /^walk/.test(s.pose) ? 1 : s.pose === "stand" ? 0.3 : 0;
      }
      if (!L.length) return;
      for (let it = 0; it < (jump ? 8 : 3); it++) for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
        const a = L[i], b = L[j], w = a.spW + b.spW; if (!w || Math.abs(a.st.y - b.st.y) > 1.5) continue;
        const dx = b.st.x + b.sp.x - a.st.x - a.sp.x, dz = b.st.z + b.sp.z - a.st.z - a.sp.z, d = Math.hypot(dx, dz), rr = a.spW + b.spW > 1.2 ? SPREAD_R : 0.8; if (d >= rr) continue;
        const ya = a.st.yaw, yb = b.st.yaw, ra = [-Math.cos(ya), Math.sin(ya)], rb = [-Math.cos(yb), Math.sin(yb)];   // לימינו של כל אחד
        let nx = d > 0.03 ? dx / d : -ra[0], nz = d > 0.03 ? dz / d : -ra[1]; const p = (rr - d) * 0.5, opp = a.spW === 1 && b.spW === 1 && Math.cos(ya - yb) < 0.2 ? 1 : 0;
        const ka = 2 * a.spW / w, kb = 2 * b.spW / w;
        if (opp) { a.sp.x += ra[0] * p * 1.3 * ka; a.sp.z += ra[1] * p * 1.3 * ka; b.sp.x += rb[0] * p * 1.3 * kb; b.sp.z += rb[1] * p * 1.3 * kb; }
        const q = opp ? 0.25 : 1; a.sp.x -= nx * p * ka * q; a.sp.z -= nz * p * ka * q; b.sp.x += nx * p * kb * q; b.sp.z += nz * p * kb * q;
      }
      for (const f of L) {
        const o = f.sp; let m = Math.hypot(o.x, o.z); if (m > SPREAD_MAX) { o.x *= SPREAD_MAX / m; o.z *= SPREAD_MAX / m; }
        const ex = o.x - o.x0, ez = o.z - o.z0, e = Math.hypot(ex, ez); if (e > lim) { o.x = o.x0 + ex * lim / e; o.z = o.z0 + ez * lim / e; }
        if (Math.abs(o.x) + Math.abs(o.z) > 1e-3) { f.st.x += o.x; f.st.z += o.z; }
      }
    };
    const applyFig = (f) => {
      const s = f.st;
      f.g.visible = !!s.vis;
      if (!s.vis) { if (f.tag) f.tag.visible = false; f.tyY = null; f.psKey = null; return; }
      s.yaw = softYaw(f);
      const was7 = [[f.R.sh.rotation.x, -f.R.sh.rotation.z, f.R.el.rotation.x], [f.L.sh.rotation.x, f.L.sh.rotation.z, f.L.el.rotation.x], f.lean.rotation.x, f.bend ? f.bend.rotation.x : 0];   // POSE_SOFT_702: היכן היו ידיו וגבו בתמונה הקודמת (לפני שמודדים את התנוחה החדשה)
      // KNEEL_FIX_700 (יוני, 19.12.2026: ״הסכין לא נוגעת בבהמה ולא נוצר חתך! (אגב כל הדם צריך להיות במזרק) - בדוק זאת בכל הקרבנות״): מי
      // שהונמך בכוונה (הבעלים הכורע אל הצוואר, המקבל שעל ברכיו, המולח) נשאר בגובה שניתן לו. מאז TAMID_BENCH_LIFT_603 (16.12) כל מי שרגליו
      // עד אמה וחצי מתחת לרצפה הורם אליה - וכך הכורעים הועמדו זקופים, וידיהם, שחושבו לפי הכריעה, נשארו גבוהות: נמדד - הסכין חצי אמה מן
      // הצוואר, והמזרק אמה מעליו (לא תחת החתך). כך בעולה, בשלמים, באשם, בחטאת ובתמיד של עבודת הבוקר
      // STAND_ROW_701 (הסריקה הכללית, 23.12.2026): העלייה הרכה אל האיצטבא (STEP_SOFT_503: לאורך 0.9 אמה לפני שפת השורה ואחריה) נועדה למי
      // שעולה על שורה או יורד ממנה. מי שעמד ליד שורה, או הלך לאורכה בלי לעלות עליה, הוגבה גם הוא - ונשאר באוויר לידה. נמדד: זורק המגרפה
      // 0.99 אמה מעל הרצפה כ־115 שניות; שני המדשנים שבמזרח הכבש 0.66 כדקה, ובתחילת הליכתם הבאה שוב. עכשיו ההגבהה החלקית ניתנת רק למי
      // שחוצה את שפת השורה (תנועתו אל השורה או ממנה); מי שעל השורה עצמה, או ברווח הצר שבין שתי שורות, מוגבה כמו עד עכשיו; וכל השאר -
      // העומד ליד שורה, וההולך לאורכה - על הרצפה. המעבר בהדרגה (קבוע זמן 0.06 שנייה בהליכה, 0.15 בעמידה); בקפיצה ממקום למקום - מיד
      let py = s.y;
      if (!s.yFix) {
        const yb = rowBase(s.x, s.y, s.z), up = benchUp(s.x, yb, s.z), top = (SH.benches && SH.benches.RH) || 1;   // (על השורה עצמה ההגבהה מלאה בדיוק; 0.05 אמה מעבר לשפתה - כבר 0.99)
        const nowL = performance.now(), dtL = nowL - (f.luT || 0), ddx = f.luX == null ? 0 : s.x - f.luX, ddz = f.luX == null ? 0 : s.z - f.luZ, dd = Math.hypot(ddx, ddz);
        const jump = f.luX == null || dd > 1.5 || !(dtL >= 0 && dtL < 500), sp = !jump && dtL > 0 ? dd / (dtL / 1000) : 0, moving = sp >= 0.12;
        let tgt = up;
        const part = up > 0 && up < top - 1e-3, gap7 = part && benchUp(s.x - 0.55, yb, s.z) >= top - 0.02 && benchUp(s.x + 0.55, yb, s.z) >= top - 0.02;
        // GAP_ALONG_702 (M-093, סריקת הרגליים; כמו BIK_GAP_702): ברווח הצר שבין שתי שורות נשאר מוגבה רק מי שחוצה אותן. ההולך לאורך הרווח, והעומד בו - על רצפת העזרה (עד כאן ריחפו בו אמה:
        // הכהן הבא לקבל את הדם, בתחילת העולה, האשם, החטאת והשלמים)
        if (gap7) { if (!moving || Math.abs(ddz) > 1.7 * Math.abs(ddx)) tgt = 0; }
        else if (part) {
          let cross = false;
          if (moving) {   // חוצה את שפת השורה: התנועה בכיוון שבו ההגבהה משתנה (ולא לאורך השורה)
            const gx = benchUp(s.x + 0.15, yb, s.z) - benchUp(s.x - 0.15, yb, s.z), gz = benchUp(s.x, yb, s.z + 0.15) - benchUp(s.x, yb, s.z - 0.15), gl = Math.hypot(gx, gz);
            cross = gl > 1e-4 && Math.abs(ddx * gx + ddz * gz) >= 0.3 * dd * gl;
          }
          if (!cross) tgt = 0;
          else {   // ההולך לאט עולה סמוך לשפת השורה, ולא 0.9 אמה לפניה: העלייה נמשכת כשליש שנייה בכל מהירות (מ־2.6 אמות בשנייה ומעלה - כל 0.9 האמה)
            const h = clamp(up / top, 0, 1), d = 0.9 * (0.5 + Math.sin(Math.asin(1 - 2 * h) / 3)), band = clamp(sp * 0.35, 0.15, 0.9), v = clamp(1 - d / band, 0, 1);
            tgt = top * v * v * (3 - 2 * v);
          }
        }
        f.lu = jump || !Number.isFinite(f.lu) ? tgt : f.lu + (tgt - f.lu) * (1 - Math.exp(-dtL / (moving ? 60 : 150)));
        if (Math.abs(f.lu - tgt) < 1e-3) f.lu = tgt;
        f.luT = nowL; f.luX = s.x; f.luZ = s.z;
        py = Math.max(yb + f.lu, groundUp(s.x, yb, s.z));   // ROW_BASE_701
      }
      // STAIR_SOFT_702 (הסריקה של התנועות, 28.12.2026): מי שעלה במדרגה הוגבה בבת אחת חצי אמה (העולה אל המנורה, היורד מן האבן שלפניה). עכשיו הגוף עולה ויורד
      // בכחמישית שנייה. מדרון (הכבש) וגרם מדרגות רציף אינם מתעכבים: רק קפיצה תלולה מ־1.15 נחשבת מדרגה
      // (STAIR_LAG_800: עד כאן 0.45, ובמחשב איטי - שש עשרה תמונות בשנייה ומטה - גם העולה בגרם של חצי אמה על חצי אמה נחשב ״קופץ״, ורגליו פיגרו ושקעו במדרגות עד אמה). המשך - בחירת מודל
      { const n7 = performance.now(), dt7 = n7 - (f.syT || 0), h7 = f.syY == null ? 9 : Math.hypot(s.x - f.syX, s.z - f.syZ), d7 = f.syY == null ? 0 : py - f.syY;
        if (N.leap || h7 > 1.5 || !(dt7 >= 0 && dt7 < 500) || Math.abs(d7) > 1.95) f.syO = 0;   /* (עד כאן 1.3: בעלי החצוצרות ירדו מן השולחן, ותורם הדשן מן הדרך ליסוד, בבת אחת) */
        else { f.syO = (f.syO || 0) * Math.exp(-dt7 / 105); if (Math.abs(d7) > 0.12 + 1.15 * h7) f.syO -= d7; if (Math.abs(f.syO) < 2e-3) f.syO = 0; }
        f.syT = n7; f.syY = py; f.syX = s.x; f.syZ = s.z; py += f.syO; }
      f.g.position.set(s.x, py, s.z);
      f.g.rotation.y = s.yaw;
      const p = s.pose;
      let pitch = 0;   // PROSTRATE_FLAT_420
      let R = POSES.stand[0], Lv = POSES.stand[1], lean = 0, bob = 0, fz0 = 0, fz1 = 0, bendA = 0, bendZ = 0, legR = 0, legL = 0, headA = 0, sitU = 0, sitZ = 0, kidU = 0, kidH = null, stoopOn = false, bowB = null, bowHP = null;   // NIGHT_SIT_305: headA, sitU, sitZ   // KIDDUSH_FLAT_A2: kidU, kidH   // STAND_BENT_700: stoopOn
      if (p === "walk" || p === "walkCarry" || p === "walkHold" || p === "walkHang") {
        const sw = Math.sin(s.ph);
        R = p === "walkHang" ? POSES.hang[0] : p === "walkCarry" ? POSES.carry[0] : p === "walkHold" ? POSES.hold[0] : [-0.32 * sw, 0.08, -0.25];
        Lv = p === "walkHang" ? POSES.hang[1] : p === "walkCarry" ? POSES.carry[1] : [0.32 * sw, 0.08, -0.25];
        if (p === "walkHold" && f.hL && !f.hR) { Lv = POSES.hold[0]; R = [-0.32 * sw, 0.08, -0.25]; }   // HOLD_LEFT_702: מי שהכלי בשמאלו - שמאלו כפופה, וימינו חופשית
        bob = Math.abs(Math.cos(s.ph)) * 0.035;
        fz0 = 0.17 * sw; fz1 = -0.17 * sw;
      } else {
        const P0 = POSES[p] || POSES.stand, t = s.t || 0;
        R = P0[0]; Lv = P0[1]; lean = P0[2];
        if (p === "hold" && f.hL && !f.hR) { R = P0[1]; Lv = P0[0]; }   // HOLD_LEFT_702
        if (p === "stand" || p === "trim" || p === "point") { if (f.vR && p === "stand") R = POSES.hold[0]; if (f.vL) Lv = POSES.hold[0]; }   // VESSEL_BENT_702
        if (p === "throw") { const u = clamp(t / 0.7, 0, 1); R = [lerp(0.7, -1.5, u), 0.05, lerp(-0.6, -0.2, u)]; }
        else if (p === "wave") R = [-2.6, 0.35 + 0.35 * Math.sin(t * 9), -0.2];
        else if (p === "cymbal") { const u = Math.abs(Math.sin(t * 5)); R = Lv = [-1.0, 0.15 + 0.5 * u, -1.25]; }
        else if (p === "rub" && f.bend) {   // SALT_RAMP_441 (the user: "ידי הכהנים צריכים להיות למטה (בכיפוף הכהנים) ולגעת בבשר"): bowed deep at the waist over
          // his part on the ramp, both hands down on the meat, rubbing the salt into it to and fro
          const u = smooth(clamp(t / 0.6, 0, 1)), w = Math.sin(t * 5.2);
          bendA = 1.38 * u; lean = 0; R = [lerp(R[0], -1.42 + 0.14 * w, u), 0.1, -0.08]; Lv = [lerp(Lv[0], -1.42 - 0.14 * w, u), 0.1, -0.08];   // (the arms raised forward as far as he bows: straight down to the ramp)
        }
        else if (p === "shovel" || p === "scoop" || p === "place") { const w = Math.sin(t * 3.2); R = [R[0] + 0.25 * w, R[1], R[2]]; Lv = [Lv[0] + 0.25 * w, Lv[1], Lv[2]]; }
        else if (p === "wash") { const w = Math.sin(t * 6); R = [R[0] + 0.1 * w, R[1], R[2]]; Lv = [Lv[0] - 0.1 * w, Lv[1], Lv[2]]; }
        else if (p === "play" || p === "sing") {   // MUSICIANS_305: the player's right hand over the strings; both sway with the song
          if (p === "play") { const H = playArm(f, t); R = H || [R[0] + 0.12 * Math.sin(t * 7), R[1], R[2]]; }
          const w = songSway(f, s);
          bendZ = w[0]; bendA = w[1];
        }
        else if (p === "fingers") R = [R[0] + 0.06 * Math.sin(t * 2), R[1], R[2]];
        else if (p === "prostrate") {   // BOW_KNEES_702: על ברכיו, על כפות ידיו, ומשם שטוח; וקם באותה דרך (priest-kit.js). הירידה והקימה - חלק ממשך התנוחה, כל כמה שהוא
          const D = t + (s.tl == null ? 9 : s.tl), dn = Math.min(1.7, 0.44 * D), up = Math.min(1.4, 0.38 * D), v = Math.min(clamp(t / dn, 0, 1), clamp((D - t) / up, 0, 1)); lean = 0;
          if (f.bend && SH.priestKit && SH.priestKit.bowDown) { bowB = SH.priestKit.bowDown(v); R = bowB.arm(-1); Lv = bowB.arm(1); bendA = bowB.th; headA = bowB.neck; }
          else { const a = smooth(clamp(v / 0.46, 0, 1)), k = smooth(clamp((v - 0.42) / 0.58, 0, 1)); pitch = 1.5 * k; bowHP = [a, k]; R = Lv = [lerp(0.05 - 0.4 * a, -2.9, k), 0.4 * k, 0]; }
        }   // PROSTRATE_FLAT_420 (the user 24.11.2026, a picture of the bowing priests lying in the air: the body bent at the hips over straight legs, the trunk level at the waist's height): "השתחוויה זו פישוט ידים ורגלים" (Megillah 22b) - the whole body down on the ground, the arms out before him; it was lean 1.48 at the hips
        else if (p === "knock") R = [-1.4 + 0.2 * Math.sin(t * 9), 0.05, -1.3];
        else if (p === "strike") {   // NIGHT_WATCH_305: raised high and brought down, twice in 1.4 seconds
          const ph = (t / 0.7) % 1, k = ph < 0.55 ? smooth(ph / 0.55) : 1 - smooth(Math.min(1, (ph - 0.55) / 0.2));
          R = [lerp(-0.85, -2.75, k), lerp(0.05, 0.3, k), lerp(-0.15, -0.55, k)]; lean = 0.1 + 0.08 * (1 - k);
        }
        else if (p === "hail") R = [-1.25 - 0.12 * Math.sin(t * 5), 0.12, -0.75];
        else if (p === "startle") { const u = smooth(clamp(t / 0.25, 0, 1)) * (1 - smooth(clamp((t - 0.6) / 0.4, 0, 1))); R = Lv = [lerp(0.05, -1.0, u), lerp(0.08, 0.45, u), lerp(-0.15, -1.25, u)]; lean = -0.1 * u; }
        else if (p === "rise" && f.bend) { const u = 1 - smooth(clamp(t / 0.8, 0, 1)); bendA = 0.6 * u; R = Lv = [lerp(0.05, -0.5, u), 0.15, lerp(-0.15, -0.6, u)]; }
        else if (p === "lowerL" && f.bend) { const u = smooth(clamp(t / 0.4, 0, 1)); bendA = 0.55 * u; }
        else if (p === "call" && f.bend && f.A && SH.priestKit) { const H = callArms(f); R = H[-1]; Lv = H[1]; bendA = 0.1 + 0.06 * Math.sin(t * 2.6); }
        else if ((p === "sit" || p === "doze" || p === "situp" || p === "wake") && f.legs && f.bend && f.A && SH.priestKit) {   // NIGHT_SIT_305
          const q = sitPose(f, s, p, t);
          R = q.R; Lv = q.L; bendA = q.bend; bendZ = q.bz; headA = q.head; sitU = q.u; lean = q.lean; sitZ = q.shift;
        }
        else if (p === "work" && f.A && s.wk) {   // WORK_HANDS_501
          const tl = s.tl == null ? 9 : s.tl, u = (s.wk.in1 ? 1 : smooth(clamp(t / (s.wk.tIn || 0.4), 0, 1))) * (s.wk.out1 ? 1 : smooth(clamp(tl / (s.wk.tOut || 0.3), 0, 1)));   // HAND_TO_HAND_702: in1, out1 - בלי מעבר (הידיים כבר על הדבר, או נשארות עליו)
          s.wkU = u;
          const mix = (q, w) => [lerp(q[0], w[0], u), lerp(q[1], w[1], u), lerp(q[2], w[2], u)];
          lean = (s.wk.lean || 0) * u; if (s.wk.ph != null) { const w7 = Math.sin(s.wk.ph); fz0 = 0.17 * w7; fz1 = -0.17 * w7; bob = Math.abs(Math.cos(s.wk.ph)) * 0.035; }   // BOW_KNEES_702: stepWork
          const st = f.bend && s.wk.stoop ? stoopFor(f, s, s.wk, s.wk.lean || 0) : null;   // STAND_BENT_700: עומד וכפוף ככל שידיו צריכות
          const bd = f.bend ? (st ? st.th : s.wk.bend || 0) * u : 0;   // KORBAN_501: a bow at the waist (the leaning on the lamb's head)
          if (bd) bendA = bd;
          if (st && SH.priestKit && SH.priestKit.kidBody) { const lift = Math.max(0, st.th - 0.72); SH.priestKit.kidBody(f, { drop: st.d, back: 0.55 * st.d, th: st.th, lift }, u); headA = -lift * u; f.kBowed = true; stoopOn = true; }
          const dd = st ? st.d * u : 0;
          if (s.wk.R) R = mix(POSES.stand[0], workArm(f, s, -1, s.wk.R, lean, bd, dd));
          if (s.wk.L) Lv = mix(POSES.stand[1], workArm(f, s, 1, s.wk.L, lean, bd, dd));
          if (st && st.th > 0.3) { const fa = [-0.95 * st.th, 0.08, -0.25]; if (!s.wk.R) R = mix(POSES.stand[0], fa); if (!s.wk.L) Lv = mix(POSES.stand[1], fa); }   // STAND_BENT_700: היד הפנויה תלויה למטה (ולא נשארת לאורך הגב הכפוף)
        }
        else if (p === "trim" && f.A && SH.menorah && fnc(SH.menorah.lampPos)) {   // LAMPS_HANDS_219: the hand to the lamp and back, the other arm as he stands
          const H = trimArm(f, s), tl = s.tl == null ? 9 : s.tl, u = smooth(clamp(t / 0.4, 0, 1)) * smooth(clamp(tl / 0.3, 0, 1));
          const mix = (q, w) => [lerp(q[0], w[0], u), lerp(q[1], w[1], u), lerp(q[2], w[2], u)];
          if (H.side < 0) R = mix(POSES.stand[0], H.arm); else Lv = mix(POSES.stand[1], H.arm);
          if (f.hL && !f.hR) Lv = reach([f.A.sx, f.A.sy - (f.bend ? f.bend.position.y : 0), 0], [0.54, 1.42 - (f.bend ? f.bend.position.y : 0), 0.06], f.A.up, f.A.fo + gripDown(), 1);   // RIGHT_LAMP_702: הכוז בשמאלו, לצדו - ולא בין קני המנורה
        }
        else if ((p === "kidR" || p === "kidL") && f.legs && SH.priestKit) {   // KIDDUSH_FOOT_213: the foot raised, the hand on it
          const side = p === "kidR" ? -1 : 1, tl = s.tl == null ? 9 : s.tl;
          const u = smooth(clamp(t / 0.55, 0, 1)) * smooth(clamp(tl / 0.45, 0, 1)), H = kidFoot(f, side);
          const mix = (q, w) => [lerp(q[0], w[0], u), lerp(q[1], w[1], u), lerp(q[2], w[2], u)], other = [0.15, 0.32, -0.3];
          if (side < 0) { R = mix(POSES.stand[0], H.arm); Lv = mix(POSES.stand[1], other); legR = u; }
          else { Lv = mix(POSES.stand[1], H.arm); R = mix(POSES.stand[0], other); legL = u; }
          lean = 0; bendA = H.th * u; bendZ = H.ph * u;
        }
        else if (p === "kiddush" && f.bend && f.L.wr && SH.priestKit && SH.priestKit.kidHands) {
          // KIDDUSH_FLAT_A2 (the user via the coordinator: "כף היד על כף הרגל, וכך שניהם בו זמנית"): the feet together, he bows, each palm
          // flat on the back of its foot (the kit's kidHands - the same in the First Temple); until now each hand on the front of its leg
          // as low as it reached (kidReach, KB)
          // KIDDUSH_RYOSE_A2 (the user's decision 82 c): in Rabbi Yose b. R. Yehuda's reading the twelve stand on the left foot, the right
          // laid on it, and the hands one on the other above (the kit's kidHands "ryose"); the one at the upper spout held by his fellow (SC.kiyor12)
          const md = TM.kidd === "ryose" && /^(s\d+|t)$/.test(f.id) ? "ryose" : "tk";   // KIDD_HELP_T_441: the first one (t) too
          const u = smooth(clamp(t / 0.8, 0, 1)), H = SH.priestKit.kidHands(f, setArm, md), mix = (q, w) => [lerp(q[0], w[0], u), lerp(q[1], w[1], u), lerp(q[2], w[2], u)];
          R = mix(POSES.stand[0], H.arm[-1]); Lv = mix(POSES.stand[1], H.arm[1]); lean = 0; bendA = H.th * u; kidU = u; kidH = H;
          if (SH.priestKit.kidBody) { SH.priestKit.kidBody(f, H, u); headA = -H.lift * u; f.kBowed = true; }   // HANDS_K (KIDDUSH_CROUCH_K): the hips down and back, the kutonet over bent knees, the head up
        }
        else if (p === "kiddush" && f.bend && SH.priestKit && SH.priestKit.bZ) {   // KIDDUSH_BEND_212: upright legs, bent at the waist, the hands on the legs
          const u = smooth(clamp(t / 0.8, 0, 1)), H = kidReach(f), mix = (q, w) => [lerp(q[0], w[0], u), lerp(q[1], w[1], u), lerp(q[2], w[2], u)];
          R = mix(POSES.stand[0], H[-1]); Lv = mix(POSES.stand[1], H[1]); lean = 0.03 * u; bendA = KB * u;
        }
      }
      // POSE_SOFT_702 (הבדיקה של המסירה, 27.12.2026: היד קפצה עד אמה בתמונה אחת, בכל פעם שהתנוחה התחלפה - מעמידה לנשיאה, מהליכה לעמידה): כשתנוחה מתחלפת, הזרועות עוברות
      // מן המקום שבו היו אל התנוחה החדשה בתוך חמישית שנייה, וכשהדרך ארוכה - עד שלוש חמישיות. בקפיצה בזמן - מיד. הקצב - בחירת מודל
      {
        const n8 = performance.now(), d8 = n8 - (f.psT || 0), k8 = p + (f.two7 || ""); f.psT = n8;
        if (N.leap || f.psKey == null || !(d8 >= 0 && d8 < 500)) { f.psFrom = null; f.psKey = k8; }
        else if (f.psKey !== k8) {   // ככל שהדרך ארוכה יותר - לאט יותר (עד שלוש חמישיות השנייה): הרמת הידיים בברכה, הזקיפה מן המליחה. במסירה מיד ליד - תמיד חמישית, שהידיים ייפגשו בזמן
          const hh = /^work/.test(f.psKey) || /^work/.test(k8); f.psKid = /^kiddush/.test(f.psKey); f.psKey = k8; f.psFrom = was7; f.psU = 0;
          const far = Math.max(Math.abs(was7[0][0] - R[0]), Math.abs(was7[0][2] - R[2]), Math.abs(was7[1][0] - Lv[0]), Math.abs(was7[1][2] - Lv[2]), stoopOn ? 0 : 1.3 * Math.abs(was7[3] - bendA));
          f.psD = hh ? 200 : clamp(130 + 200 * far, 200, 620);
        }
        // KIDDUSH_RISE_702 (אותה בדיקה): המקדש התיישר מקידוש ידיו ורגליו ברגע אחד. עכשיו הוא מזדקף בחצי שנייה, וידיו עולות עמו
        const kP = p === "kiddush" && kidH ? kidH : null; if (kP) { f.kidWas = kP; f.kidRise = 1; } else if (N.leap || !(d8 >= 0 && d8 < 500)) f.kidWas = null;
        else if (f.kidWas) {
          f.kidRise -= d8 / 520; const kr = smooth(clamp(f.kidRise, 0, 1)), H = f.kidWas;
          if (f.kidRise <= 0 || !SH.priestKit) f.kidWas = null;
          else { const mk = (q, w) => [lerp(q[0], w[0], kr), lerp(q[1], w[1], kr), lerp(q[2], w[2], kr)]; if (!f.psFrom || f.psKid) { R = mk(R, H.arm[-1]); Lv = mk(Lv, H.arm[1]); f.psFrom = null; } bendA = lerp(bendA, H.th, kr); kidU = kr; kidH = H; lean *= 1 - kr; if (SH.priestKit.kidBody) { SH.priestKit.kidBody(f, H, kr); headA = lerp(headA, -H.lift, kr); f.kBowed = true; } }
        }
        if (f.psFrom) {
          f.psU += d8 / (f.psD || 200); const v8 = smooth(clamp(f.psU, 0, 1)), mx = (q, w) => [lerp(q[0], w[0], v8), lerp(q[1], w[1], v8), lerp(q[2], w[2], v8)];
          R = mx(f.psFrom[0], R); Lv = mx(f.psFrom[1], Lv); if (Math.abs(lean) < 1 && Math.abs(f.psFrom[2]) < 1) lean = lerp(f.psFrom[2], lean, v8); if (!stoopOn && !kidH) bendA = lerp(f.psFrom[3], bendA, v8); f.psV = v8; if (f.psU >= 1) f.psFrom = null;
        }
      }
      f.g.rotation.order = "YXZ"; f.g.rotation.x = pitch; // PROSTRATE_FLAT_420: the whole figure forward onto the ground, about its feet
      if (bowHP) { const F7 = SH.priestKit ? SH.priestKit.FS : 1.4, kn = 0.55 * F7, Ky = lerp(kn, (0.09 + 0.12 * bowHP[1]) * F7, bowHP[0]); f.g.position.y += Ky - kn * Math.cos(pitch); const dz = 0.5 * F7 * bowHP[0] - kn * Math.sin(pitch); f.g.position.x += dz * Math.sin(s.yaw); f.g.position.z += dz * Math.cos(s.yaw); }   // BOW_KNEES_702: מי שגופו מחלק אחד (הכהן הגדול) - יורד על ברכיו, ונשען סביבן
      if (f.kBowed && !kidH && !stoopOn && !bowB && SH.priestKit && SH.priestKit.kidBody) { SH.priestKit.kidBody(f, null, 0); f.kBowed = false; }   // HANDS_K: up again after kiddush
      setArm(f.R, R, -1);
      setArm(f.L, Lv, 1);
      // BIRKAT_HANDS_A2 (the user: "צריכים להושיט ידיים בדיוק כמו בחלמיש!" - B-07, B-25): in the blessing the arms go up straight before him,
      // about 55 degrees over the level, side by side (POSES.raise); the hands turned so that the palms face forward, to the people, and
      // bent back at the wrist - the fingers up. Elsewhere the hand straight on the arm
      if (f.id === "sg" && W.props.flags && W.props.flags.o.userData.tick) { const fl = W.props.flags.o; if (fl.visible) fl.userData.tick(p === "wave" ? (s.t || 0) : performance.now() / 1000, p === "wave" ? 1 : 0); }   // SUDAR_A2
      // BIRKAT_V_A2 (the user, via the coordinator: "שגב היד כלפי השמיים, אבל תנוחת היד יותר לכיוון העם"; Shulchan Aruch OC 128:12, 382:1024
      // "כדי שיהא תוך כפיהם כנגד הארץ ואחורי ידיהם כנגד השמים", "ומגביהים יד ימנית קצת למעלה מהשמאלית"; the Rambam, Tefillah 14:9, 302:238
      // "ומגביהין ידיהם למעלה על גבי ראשיהן... חוץ מכהן גדול שאין מגביה ידיו למעלה מן הציץ"): the arms forward to the people, some 37
      // degrees from the upright, the hands over the heads (the high priest's lower - raiseHP: not over the tzitz), drawn in so that the two
      // hands are side by side, the thumbs near each other (the fifth space), the right a little higher; the palms toward the earth, the
      // fingers forward. BLESS_PALM: 1 - the palms toward the earth (the Shulchan Aruch); 0 - toward the people, the fingers up (until now).
      // MODEL CHOICES: the arms 35 (the right) and 41 (the left) degrees from the upright, drawn in 0.17 rad - the hands' tops 3.33 and 3.27
      // amot over the feet, 0.025 apart (the thumbs); the high priest's 1.82 / 1.78 rad from hanging, 0.15 in - their tops 3.06 / 3.01, the
      // tzitz's top 3.12; the fingers' spread in the V (hand.js "bless": 0.15 rad each pair)
      if (f.R.wr) for (const [A2, sd] of [[f.R, -1], [f.L, 1]]) {
        if (p === "raise" || p === "raiseHP") {
          const th = A2.sh.rotation.x + A2.el.rotation.x, ph = (Math.PI - th) + (-Math.PI / 2 - th - (Math.PI - th)) * BLESS_PALM;
          _qW1.setFromAxisAngle(_vZ, -A2.sh.rotation.z); _qW2.setFromAxisAngle(_vX, ph); _qW3.setFromAxisAngle(_vY, -sd * 0.95);
          A2.wr.quaternion.copy(_qW1).multiply(_qW2).multiply(_qW3);   // (the shoulder's turn outward undone, then the wrist's bend and turn)
        } else if (bowB && bowB.palm > 0) { _qW1.setFromAxisAngle(_vX, bowB.wrist); _qW3.setFromAxisAngle(_vY, -sd * 0.95 * bowB.palm); A2.wr.quaternion.copy(_qW1).multiply(_qW3); }   // BOW_KNEES_702: כף היד שטוחה על הרצפה
        else A2.wr.rotation.set(0, 0, 0);
      }
      if (kidH && f.R.wr) for (const [A2, sd] of [[f.R, -1], [f.L, 1]]) A2.wr.quaternion.slerpQuaternions(_qI, kidH.wq[sd], kidU);   // KIDDUSH_FLAT_A2: the palms down on the feet
      // HAND_A2: the hands' pose - open in the blessing and the greeting, flat on the feet in kiddush and on the floor in prostration and
      // on the fellow's side (support), the first finger out in the lotteries and in pointing, a fist in knocking; else at rest (a little
      // bent). A held vessel closes its hand round it (applyProps, after this)
      if (f.R.wr && W.hands) {
        const hk = { R: "rest", L: "rest" };
        if (p === "raise" || p === "raiseHP") hk.R = hk.L = "bless";   // BIRKAT_V_A2
        else if (p === "hail") hk.R = "open";
        else if ((p === "kiddush" && kidH) || p === "prostrate" || p === "support") hk.R = hk.L = "flat";
        else if (p === "fingers" || p === "point") hk.R = "point";
        else if (p === "knock" || p === "strike") hk.R = "grip";
        f.handK = hk;
        setHands(f);
      }
      if (f.bend) { f.bend.rotation.x = bendA; f.bend.rotation.z = bendZ; }
      if (f.legs) { setLeg(f, -1, legR); setLeg(f, 1, legL); }
      f.lean.rotation.x = lean;
      f.lean.position.y = bob + (lean > 1 ? 0.36 * Math.sin(lean) : 0);
      f.fl.position.z = fz0;
      f.fr.position.z = fz1;
      // KIDDUSH_FLAT_A2 / KIDDUSH_RYOSE_A2: the feet at kiddush (and the leg laid on the other) - the kit's kidLegs; else where they stand
      if (kidH && SH.priestKit.kidLegs) SH.priestKit.kidLegs(f, kidH, kidU);
      else if (f.kit) { const fx = 0.1 * SH.priestKit.FS; f.fl.position.x = fx; f.fr.position.x = -fx; f.fl.position.y = f.fr.position.y = 0; f.fl.rotation.set(0, 0, 0); f.fr.rotation.set(0, 0, 0); }
      f.fl.visible = f.fr.visible = lean < 1;
      if (bowB) { SH.priestKit.bowSet(f, bowB); f.kBowed = true; }   // BOW_KNEES_702
      if (f.neck) f.neck.rotation.x = headA;   // NIGHT_SIT_305
      if (f.legs && (sitU > 0 || f.sitP)) setSit(f, sitU);   // NIGHT_SIT_305: on his stone - after the lean and the feet
      if (sitZ > 0) { f.lean.position.z = sitZ; f.fl.position.z += sitZ; f.fr.position.z += sitZ; }   // getting up: the body over the feet
      else if (f.lean.position.z !== 0) f.lean.position.z = 0;
      if (f.upper && (s.cloak || f.cloakG)) cloakOn(f, !!s.cloak);
      if (s.tag) {
        const tm = W.tagMat(s.tag);
        if (!f.tag) { f.tag = new Sprite(tm.m); f.tag.renderOrder = 45; f.tag.center.set(0.5, 0); W.group.add(f.tag); }
        if (f.tag.material !== tm.m) f.tag.material = tm.m;
        // TAG_FIT_470: the plate's own place and size as they were (its foot over the head, 0.62 amah high), kept in f.tagB with the
        // figure's middle; fitTags (play's end, and every frame while the demonstration is on) keeps it in the picture
        const ty = s.y + (lean > 1 ? 1.2 : 3.75) - (bowB ? 2.4 * bowB.dn / 0.82 : 0);   // BOW_KNEES_702: השלט יורד עמו
        f.tagB = [s.x, ty, s.z, 0.62 * tm.aspect, 0.62, s.y + (lean > 1 ? 0.5 : 1.6)];
        f.tagS = s.tag;
        f.tag.scale.set(0.62 * tm.aspect, 0.62, 1);
        f.tag.position.set(s.x, ty, s.z);
        f.tag.visible = true;
        f.tagHid = false;   // KID_CLEAR_470 (fitTag may hide it again in this frame)
      } else if (f.tag) { f.tag.visible = false; f.tagHid = false; }
      if (s.num) {   // NUM_TAGS_800
        if (!f.numS) { f.numS = new Sprite(W.numMat(s.num[0], s.num[1], s.num[2]).m); f.numS.renderOrder = 46; W.group.add(f.numS); }
        f.numB = [s.x, s.y + 3.7, s.z]; f.numV = s.num; f.numS.visible = true;
      } else if (f.numS && f.numS.visible) f.numS.visible = false;
    };
    // TAG_FIT_470 (the scan of 1.12.2026 - in the kiddush's close side view, KIDDUSH_VIEW_K, the tags stood out of the picture: the upper
    // spout's wider than it and under the places' panel, the others above it, under the top bar): a tag whose figure is in the picture is
    // kept inside the part of the picture that nothing covers (tagFree: under the top bar and the demonstration's buttons, beside the
    // places' panel, the card and the presentation's box, above the row of buttons and the caption at the bottom) - first made smaller
    // (a line never under 20 pixels), then moved in along the eye's right and up, at its own depth. A tag that is inside stays exactly as
    // it was. The eye, the figures and the stages do not change. Every demonstration of this engine: the morning order and the kiddush's own
    const _fgP = new Vector3(), _fgR = new Vector3(), _fgU = new Vector3();
    let tagFR = null, tagFRk = "", tagFRn = 0;
    const tagFree = () => {   // the free part of the picture, in the camera's own -1..1 (read again on a new size, and every 12th time)
      const el = ctx2.renderer && ctx2.renderer.domElement;
      if (!el || !fnc(el.getBoundingClientRect)) return null;
      const r = el.getBoundingClientRect(), key = Math.round(r.width) + "x" + Math.round(r.height);
      if (tagFR && key === tagFRk && ++tagFRn < 12) return tagFR;
      tagFRk = key; tagFRn = 0;
      let x0 = -1, x1 = 1, y0 = -1, y1 = 1;
      try {
        const nx = (px) => ((px - r.left) / Math.max(1, r.width)) * 2 - 1, ny = (py) => 1 - ((py - r.top) / Math.max(1, r.height)) * 2;
        const seen = (e) => {
          if (!e) return null;
          const cs = getComputedStyle(e);
          if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) return null;
          const q = e.getBoundingClientRect();
          if (q.width < 20 || q.height < 12 || q.right <= r.left || q.left >= r.right || q.bottom <= r.top || q.top >= r.bottom) return null;
          return q;
        };
        for (const id of ["tm-panel", "tm-xcard", "tm-tour-box"]) {
          const q = seen(document.getElementById(id));
          if (!q) continue;
          if (q.width > r.width * 0.7) { if (q.top > r.top + r.height * 0.5) y0 = Math.max(y0, ny(q.top)); continue; }   // a phone's sheet: the foot
          if (q.height < r.height * 0.35 && q.top < r.top + r.height * 0.3) { y1 = Math.min(y1, ny(q.bottom)); continue; }   // a box folded to its head: the top
          if ((q.left + q.right) / 2 < r.left + r.width / 2) x0 = Math.max(x0, nx(q.right)); else x1 = Math.min(x1, nx(q.left));
        }
        for (const sel of ["header.topbar", "#tm-dpause"]) {
          const q = seen(document.querySelector(sel));
          if (q && q.bottom < r.top + r.height * 0.3) y1 = Math.min(y1, ny(q.bottom));
        }
        for (const id of ["tm-nav", "tm-compass", "tm-kidd-cap", "tm-reset-all"]) {   // RESET_FOOT_480
          const q = seen(document.getElementById(id));
          if (q && q.top > r.top + r.height * 0.5) y0 = Math.max(y0, ny(q.top));
        }
      } catch (_) {}
      x0 += 0.02; x1 -= 0.02; y0 += 0.03; y1 -= 0.03;
      if (x1 - x0 < 0.3) { x0 = -0.97; x1 = 0.97; }
      if (y1 - y0 < 0.3) { y0 = -0.97; y1 = 0.97; }
      tagFR = { x0, x1, y0, y1, hPx: Math.max(200, r.height) };
      return tagFR;
    };
    const fitTag = (f, R, cam) => {
      const b = f.tagB, sp = f.tag, m1 = W.tagMat(f.tagS);
      sp.position.set(b[0], b[1], b[2]);
      sp.scale.set(b[3], b[4], 1);
      if (sp.material !== m1.m) sp.material = m1.m;
      if (!R) return;
      _fgP.set(b[0], b[5], b[2]).project(cam);   // the figure's middle: out of the picture - its tag stays where it is
      const figIn = _fgP.z > -1 && _fgP.z < 1 && Math.abs(_fgP.x) <= 1 && Math.abs(_fgP.y) <= 1;
      _fgP.set(b[0], b[1], b[2]).applyMatrix4(cam.matrixWorldInverse);
      const d = -_fgP.z;
      if (!(d > 0.3)) return;
      const P = cam.projectionMatrix.elements, sx = P[0] / d, sy = P[5] / d;   // the picture's -1..1 per amah at the tag's depth (with the lens shift)
      _fgP.set(b[0], b[1], b[2]).project(cam);
      // KID_CLEAR_470: ...but the tag of a figure out of the picture that would stand cut at its edge (half a plate over nothing) is not
      // drawn in this frame (the kiddush's side eye, turned round its priest, leaves the upper spout's man out)
      if (!figIn) { const hw = (b[3] * sx) / 2, x = _fgP.x, y = _fgP.y; if (x + hw > -1 && x - hw < 1 && y + b[4] * sy > -1 && y < 1) { sp.visible = false; f.tagHid = true; } return; }
      if (f.tagHid) { sp.visible = true; f.tagHid = false; }
      const ax = _fgP.x, ay = _fgP.y, fw = R.x1 - R.x0, fh = R.y1 - R.y0, minL = 40 / R.hPx;   // (a line of 20 pixels, in the picture's -1..1)
      // the one line, made smaller to fit; when even at its smallest readable size it is wider than the free part - the two lines
      let bw = b[3], bh = b[4], m = m1;
      // TAG_MAX_502 (יוני, 10.12.2026: ״הכתוביות (שוחט ומקבל) ענקיות!״): במבט קרוב השלט גדל בלי גבול - עכשיו שורה לכל היותר 30 פיקסלים
      const maxL = 60 / R.hPx;
      let w0 = bw * sx, h0 = bh * sy, k = Math.min(1, fw / w0, fh / h0, maxL / h0), kMin = Math.min(1, minL / h0);
      if (k < kMin && f.tagS.length > 40) {
        const m2 = W.tagMat(f.tagS, true);
        if (m2.lines > 1) {
          m = m2; bh = 0.62 * m2.hk; bw = bh * m2.aspect; w0 = bw * sx; h0 = bh * sy;
          k = Math.min(1, fw / w0, fh / h0, (maxL * m2.hk) / h0); kMin = Math.min(1, (minL * m2.hk) / h0);
        }
      }
      if (k < kMin) k = kMin;
      const w = w0 * k, h = h0 * k;
      let dx = 0, dy = 0;
      if (w >= fw) dx = (R.x0 + R.x1) / 2 - ax;
      else if (ax - w / 2 < R.x0) dx = R.x0 - (ax - w / 2);
      else if (ax + w / 2 > R.x1) dx = R.x1 - (ax + w / 2);
      if (h >= fh || ay + h > R.y1) dy = R.y1 - (ay + h);
      else if (ay < R.y0) dy = R.y0 - ay;
      if (k === 1 && dx === 0 && dy === 0 && m === m1) return [ax - w / 2, ay, ax + w / 2, ay + h, false, sy];
      if (m !== m1) sp.material = m.m;
      _fgR.setFromMatrixColumn(cam.matrixWorld, 0).normalize();
      _fgU.setFromMatrixColumn(cam.matrixWorld, 1).normalize();
      sp.position.addScaledVector(_fgR, dx / sx).addScaledVector(_fgU, dy / sy);   // (W.group stands at the origin, unturned)
      sp.scale.set(bw * k, bh * k, 1);
      return [ax + dx - w / 2, ay + dy, ax + dx + w / 2, ay + dy + h, true, sy];   // (its rectangle in the picture's -1..1, moved)
    };
    // NUM_TAGS_800: שלושה עשר השלטים הממוספרים: העיגול על ראש בעליו, והשם אל מחוץ למעגל. גובה השלט - לפי הרווח הקטן שבין שני שכנים באותו צד, כדי ששום שלט לא יעלה על חברו
    const layNums = (cam) => {
      const L = []; for (const id in W.figs) { const f = W.figs[id]; if (f.numS && f.numS.visible) L.push(f); }
      if (!L.length) return;
      cam.updateMatrixWorld();
      const R = tagFree(), hPx = (R && R.hPx) || 700, P = cam.projectionMatrix.elements; let mx = 0;
      for (const f of L) { _fgP.set(f.numB[0], f.numB[1], f.numB[2]).applyMatrix4(cam.matrixWorldInverse); f.numD = -_fgP.z; _fgP.applyMatrix4(cam.projectionMatrix); f.numP = [_fgP.x, _fgP.y]; mx += _fgP.x / L.length; }
      for (const f of L) { const d = f.numP[0] - mx; if (f.numSd == null || f.numV[3] < 0.05) f.numSd = f.numV[2]; if (Math.abs(f.numV[2]) === 2) f.numSd = f.numV[2] / 2; else if (Math.abs(d) > 0.08) f.numSd = d > 0 ? 1 : -1; }
      let gap = 1e9; for (const sd of [1, -1]) { const Y = L.filter((f) => f.numSd === sd).map((f) => f.numP[1]).sort((a, b) => a - b); for (let i = 1; i < Y.length; i++) gap = Math.min(gap, Y[i] - Y[i - 1]); }
      const px = clamp((gap * hPx) / 2 * 0.98, 17, 27);
      for (const f of L) {
        const m = W.numMat(f.numV[0], f.numV[1], f.numSd), sy = P[5] / Math.max(0.3, f.numD), h = (px * 2) / hPx / sy, u = clamp(f.numV[3] / 0.28, 0, 1), k = u < 1 ? 0.3 + 0.7 * u + 0.35 * Math.sin(u * Math.PI) : 1;
        if (f.numS.material !== m.m) f.numS.material = m.m;
        f.numS.center.set(m.cx, 0); f.numS.scale.set(h * m.aspect * k, h * k, 1); f.numS.position.set(f.numB[0], f.numB[1], f.numB[2]);
      }
    };
    const fitTags = () => {
      const cam = ctx2.camera;
      if (!W || !cam || !cam.isPerspectiveCamera) return;
      layNums(cam);
      let R = null, cu = false;
      const rs = [];
      for (const id in W.figs) {
        const f = W.figs[id];
        if (!f.tag || !(f.tag.visible || f.tagHid) || !f.tagB) continue;   // (KID_CLEAR_470: a tag the fit hid, while the stage holds and the eye turns)
        if (!cu) { cam.updateMatrixWorld(); R = tagFree(); cu = true; }
        const q = fitTag(f, R, cam);
        if (q) rs.push([f, q]);
      }
      if (!R || !rs.some((e) => e[1][4])) return;
      // two tags moved in to the same edge are not left one on the other: a moved tag that meets another goes down, below it, while it
      // stays in the free part (the top one first; the tags that did not move stay where they are)
      const placed = rs.filter((e) => !e[1][4]).map((e) => e[1]), gap = 8 / R.hPx;
      for (const [f, q] of rs.filter((e) => e[1][4]).sort((a, b) => b[1][3] - a[1][3])) {
        let dy = 0;
        for (let it = 0; it < 6; it++) {
          const hit = placed.find((o) => q[0] < o[2] && o[0] < q[2] && q[1] + dy < o[3] && o[1] < q[3] + dy);
          if (!hit) break;
          dy = hit[1] - gap - q[3];
          if (q[1] + dy < R.y0) { dy = 0; break; }   // (no room below it: as it was)
        }
        if (dy) { _fgU.setFromMatrixColumn(cam.matrixWorld, 1).normalize(); f.tag.position.addScaledVector(_fgU, dy / q[5]); }
        placed.push([q[0], q[1] + dy, q[2], q[3] + dy]);
      }
    };
    if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => { if (TM.active && W) fitTags(); });   // (the eye moved by the viewer while the stage holds)
    // HAND_A2: put a figure's hands to their poses (f.handK: { R, L }), each its own geometry (KG.hands) - the Levite's left hand, with the
    // strap of his tefillin on it, stays at rest
    // HAND_SDF_A2 (the coordinator: no drop in the frame rate where the near figures are many): a figure more than HAND_FAR amot from the
    // eye has its hands in fewer faces (hand.js "mid": 3,000 triangles - 7,500 near); made when first wanted
    const HAND_FAR = 4.5, _hv = new Vector3();
    const setHands = (f) => {
      const far = !!(W.handMid && ctx2.camera && f.g && f.g.getWorldPosition(_hv).distanceTo(ctx2.camera.position) > HAND_FAR);
      for (const [A2, side, k] of [[f.R, -1, "R"], [f.L, 1, "L"]]) {
        const m = A2.wr && A2.wr.userData.hand;
        if (!m) continue;
        // TEF_YAD_701: יד שמאל של בעל הקרבן בכל תנוחה, והרצועה שעליה עמה (strap.js tm_tefYad) - עד כאן נשארה תמיד ״rest״ בגלל הרצועה, וכשנסגרה על כלי הרצועה נשארה באוויר
        const kind = f.levite && f.id !== "own" && side > 0 && f.handK[k] !== "grip" ? "rest" : f.handK[k],   /* TORCH_GRIP_441: a Levite's left hand closes round what it holds (the officer's torch hung by his open hand) */ geo = W.hands[kind] && (far ? W.handMid(kind, side) : W.hands[kind][side]);
        if (geo && m.geometry !== geo) m.geometry = geo;
        if (side > 0 && geo && SH.priestKit && SH.priestKit.tefHand) SH.priestKit.tefHand(A2.wr, kind);
      }
    };
    const _lmI = new Vector3();   // (MIZRAK_ALL_502)
    const applyLamb = () => {
      const L = W.lamb, s = L.st;
      L.g.visible = !!s.vis;
      if (!s.vis) return;
      L.g.position.set(s.x, placeY(s.x, s.y, s.z), s.z);   // TAMID_BENCH_LIFT_603
      { const ram = !!TM.ram; if (L.horns) L.horns.visible = ram; L.g.scale.setScalar(ram ? 1.12 : 1); }   // ASHAM_700: האיל
      L.g.rotation.set(0, s.yaw, 0);
      // LAMB_HANG_702 (M-114, סריקת ההופעות, 29.12.2026): התלייה נראית - הבהמה עולה מן הזרועות אל האונקלי ומתהפכת, רגליה למעלה (עד כאן דילגה לשם ברגע אחד). hk: 0 בזרועות, 1 תלויה
      if (s.pose === "hang" && W.hung) { const X = hangXf(s); L.g.position.copy(X.P); L.g.quaternion.copy(X.Q); }
      // bound: on its side, the legs west, held together (model choice for "ופניו למערב"); LAMB_SHECHITA_488: the kit's set - the wool
      // plucked, the cut, the head parted, the blood (s.pluck, s.cut, s.sep, s.bleed)
      // MIZRAK_ALL_502 (10-core.js): כאן הדם תמיד מתקבל במזרק (התמיד, העולה והשלמים) - vessel; ובשעת הקבלה (המזרק נוטה תחת החתך) - פיו
      let into = null;
      const mz = W.props.mizrak && W.props.mizrak.o;
      if (mz && mz.visible && N.mzTilt > 0.05 && mz.userData.lip) {
        mz.updateWorldMatrix(true, false); L.g.updateMatrixWorld(true);
        into = mz.localToWorld(_lmI.copy(mz.userData.lip(0)).add(mz.userData.lip(Math.PI)).multiplyScalar(0.5)); into.y -= 0.03; L.g.worldToLocal(into);
      }
      L.set({ pose: s.pose, k: s.hk, ph: s.ph, pluck: s.pluck, cut: s.cut, sep: s.sep, bleed: s.bleed, tt: W.secNow || 0, vessel: true, into });   // LAMB_CUT_500: הזמן - לתנועת השפריץ
    };
    // TAMID_HEFSHET_488: the hook - on the second of the western pillars (the Bartenura's layout, 40-altar.js colXs; which pillar - a
    // model choice), its place moving with the slaughter place (R. Yose's reading)
    const HOOK = () => { const sg = ctx2.root.getObjectByName ? ctx2.root.getObjectByName("slaughter-place") : null, sz = sg ? sg.position.z : 0; return [49, F + 2.65, -52.5 + 0.7 + sz]; };
    const _hgV = new Vector3();
    let clipOn = false;
    const applyHung = () => {
      const L = W.hung; if (!L) return;
      { const P6 = W.props.p6 && W.props.p6.o; if (P6 && P6.userData.kr6) { P6.userData.kr6.visible = N.p6k > 0.5; P6.userData.kr6.position.y = N.p6i > 0.5 ? 0.17 : 0.055; P6.userData.in6.visible = N.p6i > 0.5; } }   // SHANKS_702
      L.H.visible = N.hung > 0.5;
      if (!L.H.visible) { if (clipOn && ctx2.renderer) { ctx2.renderer.localClippingEnabled = false; clipOn = false; } return; }
      const h = HOOK(); L.H.position.set(h[0], h[1], h[2]); L.H.rotation.set(-0.33, Math.PI, 0); L.H.scale.setScalar(TM.ram ? 1.12 : 1); L.horns.visible = !!TM.ram;   // RAM_HUNG_702   // CARCASS_702: גבו נשען על קצה האונקלי שמתחתיו (0.17 עד כאן - והוא עבר בתוך הגוף)
      if (ctx2.renderer && !ctx2.renderer.localClippingEnabled) { ctx2.renderer.localClippingEnabled = true; clipOn = true; }
      L.H.updateWorldMatrix(true, false);
      const rs = TM.ram ? 1.12 : 1, top = _hgV.setFromMatrixPosition(L.H.matrixWorld).y + 0.32 * rs;
      L.cut.constant = N.flay <= 0 ? 1e4 : top - N.flay * L.len * rs;
      L.fleece.W.visible = N.flay < 0.995;   // (בסוף ההפשט אין עוד עור)
      if (N.flay > 0 && N.flay < 0.995) { L.fleece.b.body.updateWorldMatrix(true, false); L.skirt.at(L.cut.constant); } else L.skirt.m.visible = false;
      for (const q of [L.meat.b, L.fleece.b]) { q.head.visible = !(N.hHead > 0.5); q.legs[0].visible = q.legs[1].visible = !(N.hFore > 0.5); q.legs[3].visible = !(N.hRH > 0.5); }
      // CARCASS_702: כל מה שניתן - חסר בגוף: הכרעיים (ואז גם עור הידיים יורד), דופן הבטן כשהיא נקרעת, החזה, הדופן הימנית, הגרה, והדופן השמאלית והשדרה עמה (תמיד ד, ב–ג)
      if (N.hShk > 0.5) L.fleece.b.legs[0].visible = L.fleece.b.legs[1].visible = false;
      { const P7 = L.meat.b.P; for (const x of L.meat.b.sh) x.visible = !(N.hShk > 0.5); P7.belly.visible = !(N.hOpen > 0.5); P7.breast.visible = !(N.hBrs > 0.5); P7.flR.visible = !(N.hFlR > 0.5); P7.neck.visible = !(N.hNck > 0.5); P7.flL.visible = P7.spine.visible = !(N.hFlL > 0.5); }
    };
    const QA = new Quaternion(), QB = new Quaternion(), EU = new Euler();
    const _taT = new Vector3(), _taP = new Vector3(), _taD = new Vector3(), _taUp = new Vector3(0, 1, 0);   // TORCH_AIM_441
    // HAND_GRIP_A2 (the coordinator, on 53: "באחיזת כלי, האצבעות עוטפות את הידית, בלי לחדור לתוכה ובלי רווח"): a vessel held by its
    // handle (p.handle: { at - a point on the handle's axis where the hand holds it, dir - the handle's way from the hand to the vessel, in
    // the vessel's frame }) lies in the closed hand's ring: the handle's axis through the ring's middle and along its way (the ring as
    // wide as the handle - hand.js: grip 0.02, fist 0.006 kit units). An upright vessel (a fire pan, the mizrak) stays level: it turns
    // about the upright so that its handle goes the hand's way, and the wrist bends the hand to the handle; any other (the magrefa) goes
    // with the hand, its handle along the ring, its top as near up as it can be. MODEL CHOICES: the fire pans' and the magrefa's handles
    // 0.028 amah in radius (as the ring; 0.035 and 0.04 until now), held at their ends; the kaf's lip rolled (0.028) and held by it, the
    // vessel hanging outward; the mizrak's thin rod in the fist, 0.022 in from its end
    const _hA = new Vector3(), _hD = new Vector3(), _hW = new Vector3(), _hQ = new Quaternion(), _hQE = new Quaternion(), _hM = new Matrix4(), _hM2 = new Matrix4();
    const _hX = new Vector3(), _hY = new Vector3(), _hZ = new Vector3(), _hUp = new Vector3(0, 1, 0);
    const holdHandle = (f, A2, side, p, hk) => {
      const gp = A2.grip, o = p.o, H = p.handle, R = W.ring[hk], AX = R.ax[side], G = R.at[side], HAT = side > 0 && H.atL ? H.atL : H.at;   // HANDS_LIMBS_503: atL - הידית האחרת, ליד שמאל
      A2.el.updateWorldMatrix(true, false);
      A2.el.getWorldQuaternion(_hQE);
      _hA.copy(AX).applyQuaternion(A2.wr.quaternion).applyQuaternion(_hQE);   // the ring's way in the world, as the arm holds it
      const hd = side > 0 && H.dirL ? H.dirL : H.dir;
      _hD.set(hd[0], hd[1], hd[2]).normalize();
      if (p.upright) {
        // its level way: the ring's, and where the ring stands nearly upright (the forearm before him) the forearm's
        _hX.set(0, -1, 0).applyQuaternion(A2.wr.quaternion).applyQuaternion(_hQE);
        const lh = Math.hypot(_hA.x, _hA.z), wf = clamp(1 - lh / 0.6, 0, 1);
        // PAN_OUT_701: המחתה שביד פונה כשישים מעלות אל צדו האחר (שמונה עשיריות אמה משמאל לאמצעו); N.panOut מחזיר אותה אל לפניו - 45 מעלות (בחירת מודל)
        const out7 = N.panOut > 0 && (p === W.props.machtaS || p === W.props.machtaG) ? side * N.panOut * 0.785 : 0;
        _hQ.setFromAxisAngle(_hUp, Math.atan2(_hA.x + _hX.x * wf, _hA.z + _hX.z * wf) - Math.atan2(_hD.x, _hD.z) + out7);
        // MIZRAK_UNDER_501 (יוני: ״בעבודת הבוקר, בשלב הדם, המזרק מעט מעל החתך ולא ממש תחתיו״): בקבלת הדם המזרק נוטה סביב היד -
        // הצד הרחוק למטה, והפה פונה אל הצוואר - כדי שיהיה תחת החתך. הצוואר של הטלה העקוד גבוה מן הרצפה פחות מגובה המזרק, ולכן
        // מזרק זקוף אינו יכול לעמוד תחתיו. N.mzTilt בין 0 ל־1; הנטייה המלאה 55 מעלות (בחירת מודל)
        // MZ_TILT_700 (סריקת פייבל, 20.12.2026: חוד המזרק ירד עד 15.8, והרצפה ב־16 - בעולה, בשלמים, באשם, בחטאת ובתמיד): הנטייה המלאה
        // 85 מעלות (עד כאן 55; ב־70 החוד עוד היה 0.1 בתוך הרצפה): המזרק כמעט על צדו, פיו אל הצוואר, תחת החתך, והחוד מעל הרצפה
        const MZ_TILT = 1.48;
        if (p === W.props.mizrak && N.mzTilt > 0) {
          _hY.copy(_hD).applyQuaternion(_hQ).setY(0);
          if (_hY.lengthSq() > 1e-8) { _hY.normalize(); _hZ.crossVectors(_hUp, _hY).normalize(); _hQ.premultiply(QA.setFromAxisAngle(_hZ, N.mzTilt * MZ_TILT)); }
        }
        if (N.bzTip > 0 && p === W.props.bazach) { _hY.copy(_hD).applyQuaternion(_hQ).normalize(); _hQ.premultiply(QA.setFromAxisAngle(_hY, N.bzTip * 1.15)); }   // KETORET_702: הבזך נוטה סביב שפתו שביד, והקטורת יורדת לחפניו
        if (N.panTip > 0 && (p === W.props.machtaS || p === W.props.machtaG)) { _hY.copy(_hD).applyQuaternion(_hQ).normalize(); _hQ.premultiply(QA.setFromAxisAngle(_hY, N.panTip * 0.9)); }   // MACHTA_POUR_701: נוטה על צדה, סביב הידית - הפתח הלאה ממנו
        _hW.copy(_hD).applyQuaternion(_hQ).applyQuaternion(QB.copy(_hQE).invert());   // the handle's way in the elbow's frame
        A2.wr.quaternion.setFromUnitVectors(AX, _hW);
      } else {
        const bx = (v, d, u) => { v.copy(u).addScaledVector(d, -u.dot(d)); if (v.lengthSq() < 1e-6) v.set(1, 0, 0).addScaledVector(d, -d.x); return v.normalize(); };
        bx(_hY, _hD, _hUp); _hX.crossVectors(_hY, _hD); _hM.makeBasis(_hX, _hY, _hD);           // the vessel's own: (side, up, handle)
        bx(_hY, _hA, _hUp); _hX.crossVectors(_hY, _hA); _hM2.makeBasis(_hX, _hY, _hZ.copy(_hA));  // the same in the world
        _hQ.setFromRotationMatrix(_hM2.multiply(_hM.transpose()));
      }
      gp.position.set(G.x, G.y, G.z).applyQuaternion(A2.wr.quaternion);   // the ring turns with the wrist, about its joint
      gp.position.y -= gp.userData.fo;
      gp.updateWorldMatrix(true, false);
      gp.getWorldQuaternion(QA);
      o.quaternion.copy(QA.invert()).multiply(_hQ);
      o.position.set(-HAT[0], -HAT[1], -HAT[2]).applyQuaternion(o.quaternion);
    };
    // TRUMPET_HANDS_N11 (the user: "הכהנים לא אוחזים את החצוצרה בידיים"): a silver trumpet (tru1, tru2) is in BOTH hands in every frame - the
    // right by the mouthpiece, the left along the tube - at the mouth while the pose is "trumpet" (it rises and falls with the pose's
    // time), else before his chest, its bell up and forward; also while he walks and stands. The trumpet is placed in the figure's lean
    // frame and each arm is solved to it (the shoulder's two turns and the elbow's: damped Gauss-Newton on the closed hand's ring); the
    // wrist turns the ring along the tube and the arm is solved again. The two places on the tube and the poses - model choices
    const _tq = new Quaternion(), _tq2 = new Quaternion(), _te = new Euler(), _tv = [new Vector3(), new Vector3(), new Vector3(), new Vector3(), new Vector3()], _tz = new Vector3(0, 0, 1);
    const trFk = (f, A2, side, a, b, c, out) => {
      _te.set(a, 0, side * b, "XYZ"); _tq.setFromEuler(_te);
      _te.set(c, 0, 0, "XYZ"); _tq2.setFromEuler(_te);
      out.copy(A2.grip.position).applyQuaternion(_tq2).add(_tv[4].set(0, -f.A.up, 0)).applyQuaternion(_tq).add(A2.sh.position);
      if (f.bend) out.y += f.bend.position.y;
      return out;
    };
    const trSolve = (f, A2, side, T, iters) => {
      let [a, b, c] = A2.ik || [-1.2, 0.05, -0.8];
      const P0 = _tv[0], P1 = _tv[1], P2 = _tv[2], P3 = _tv[3];
      for (let it = 0; it < iters; it++) {
        trFk(f, A2, side, a, b, c, P0);
        const r0 = [T.x - P0.x, T.y - P0.y, T.z - P0.z];
        if (r0[0] * r0[0] + r0[1] * r0[1] + r0[2] * r0[2] < 1e-8) break;
        const e = 1e-3, J = [];
        for (const [da, db, dc, Pn] of [[e, 0, 0, P1], [0, e, 0, P2], [0, 0, e, P3]]) { trFk(f, A2, side, a + da, b + db, c + dc, Pn); J.push([(Pn.x - P0.x) / e, (Pn.y - P0.y) / e, (Pn.z - P0.z) / e]); }
        const l = 0.02, M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { let q = i === j ? l : 0; for (let k = 0; k < 3; k++) q += J[k][i] * J[k][j]; M[i][j] = q; }
        const det = M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
        if (Math.abs(det) < 1e-12) break;
        const inv = (i, j) => { const i1 = (i + 1) % 3, i2 = (i + 2) % 3, j1 = (j + 1) % 3, j2 = (j + 2) % 3; return (M[j1][i1] * M[j2][i2] - M[j1][i2] * M[j2][i1]) / det; };
        const y = [0, 1, 2].map((i) => inv(i, 0) * r0[0] + inv(i, 1) * r0[1] + inv(i, 2) * r0[2]);
        a += J[0][0] * y[0] + J[0][1] * y[1] + J[0][2] * y[2];
        b += J[1][0] * y[0] + J[1][1] * y[1] + J[1][2] * y[2];
        c += J[2][0] * y[0] + J[2][1] * y[1] + J[2][2] * y[2];
        a = clamp(a, -2.9, 1.0); b = clamp(b, -1.1, 1.2); c = clamp(c, -2.75, 0.05);
      }
      A2.ik = [a, b, c];
      A2.sh.rotation.set(a, 0, side * b); A2.el.rotation.set(c, 0, 0);
      return trFk(f, A2, side, a, b, c, P0).distanceTo(T);
    };
    // IK_START_702 (הבדיקה של המסירה מיד ליד, 27.12.2026): החיפוש התחיל תמיד מן הזווית הקודמת של הזרוע, ואחרי תנועה רחבה נתקע לפעמים בפתרון עקום (המרפק למעלה, היד מאחור).
    // עכשיו הוא מתחיל מן הפתרון הישיר של שתי העצמות (reach) - מרפק למטה - ורק מדייק אותו; וכך גם אותו רגע נראה תמיד אותו דבר
    const ikStart = (f, A2, side, T) => { A2.ik = reach([side * f.A.sx, f.A.sy, 0], [T.x, T.y, T.z], f.A.up, f.A.fo + gripDown(), side); };
    // TRUMPET_800 (יוני, 29.12.2026, 21:50: ״קריאה ממשיכה למרות שהידיים שלהם לא תופסות את החצוצרות בפה״): כל ״תקיעה״ השמיעה את כל הסדר (תקיעה, תרועה ותקיעה), וכך נשמעו שלושה סדרים זה על זה,
    // עוד ארבע שניות אחרי שהחצוצרות ירדו. עכשיו כל קול לעצמו, והקול עובר רק כשהחצוצרה ליד הפה - בכל מהירות של ההדגמה, גם בהשהיה
    const TRK = { k: 0, g: null, on: null };
    const trHold = (f, p) => {
      if (!f.A || !f.L.wr || !W.ring || !W.ring.grip || !SH.priestKit) return false;
      const o = p.o, s = f.st, k = s.pose === "trumpet" ? smooth(clamp((s.t || 0) / 0.4, 0, 1)) * smooth(clamp((s.tl == null ? 9 : s.tl) / 0.3, 0, 1)) : 0;
      TRK.k = Math.max(TRK.k, k);   // TRUMPET_800
      if (o.parent !== f.lean) f.lean.add(o);
      // the trumpet (its tube along +z, from the mouthpiece at z -0.1): its mouthpiece at the mouth, or before his chest
      const my = SH.priestKit.HEAD_Y * SH.priestKit.FS - 0.17, dy = lerp(0.62, 0.32, k), dz = Math.sqrt(1 - dy * dy);
      const d = _tv[4].set(0, dy, dz);
      const mx = 0, mY = lerp(f.A.sy - 0.5, my, k), mZ = lerp(0.3, 0.14, k);
      o.quaternion.setFromUnitVectors(_tz, d);
      o.position.set(mx + d.x * 0.1, mY + d.y * 0.1, mZ + d.z * 0.1);
      o.scale.set(1, 1, 1);
      const dir = d.clone();
      let miss = 0;
      f.handK = f.handK || { R: "grip", L: "grip" }; f.handK.R = f.handK.L = "grip"; setHands(f);
      for (const [A2, side, zz] of [[f.R, -1, 0.26], [f.L, 1, 0.82]]) {
        const T = new Vector3(mx, mY, mZ).addScaledVector(dir, zz + 0.0);
        const AX = W.ring.grip.ax[side], G = W.ring.grip.at[side];
        for (let pass = 0; pass < 2; pass++) {
          miss = Math.max(miss, trSolve(f, A2, side, T, pass ? 4 : 6));
          // the wrist turns the ring along the tube (in the elbow's frame), the ring goes with it
          _te.set(A2.sh.rotation.x, 0, A2.sh.rotation.z, "XYZ"); _tq.setFromEuler(_te);
          _te.set(A2.el.rotation.x, 0, 0, "XYZ"); _tq2.setFromEuler(_te); _tq.multiply(_tq2).invert();
          const ax = _tv[3].copy(dir).applyQuaternion(_tq);
          A2.wr.quaternion.setFromUnitVectors(AX, ax);
          A2.grip.position.set(G.x, G.y, G.z).applyQuaternion(A2.wr.quaternion);
          A2.grip.position.y -= f.A.fo;
        }
      }
      f.trMiss = miss;
      return true;
    };
    // TWO_HANDS_502 (יוני, 10.12.2026: ״ב: האברים בבזך הכלי לא מוצמד לידים של הכהן אלא מרחף (לכל הדרך)״; ובשלמים: ״הבשר באוויר, גם
    // בתנופה וגם כשהוא אצל הבעלים״): הבזך, והחלקים שעל הידיים (האימורים עם החזה והשוק, והאימורים לבדם) - בשתי הידיים. עד כאן היו תלויים
    // ביד ימין, 0.3-0.45 לפניה, והיד סגורה באוויר. עכשיו הבזך - הידיים אוחזות בשפתו משני צדיו; החלקים - הידיים בצדיהם, מעט מתחת לאמצעם.
    // הדבר לפניו, והזרועות אליו (כמו החצוצרות, trHold). כשהידיים בעבודה (התנופה) - הדבר בין שתי הידיים, היכן שהן. בזריקה (״throw״) הבזך
    // נוטה קדימה ומורם. הגבהים, המרחקים והנטייה - בחירות מודל
    const TWO = { fagot1: "side", fagot2: "side", bzk: "rim", bzkE: "rim", tnf: "side", eim: "side", hide: "side", chsk: "side" };   // HIDE_701
    const _2v = new Vector3(), _2w = new Vector3(), _2q = new Quaternion(), _2q2 = new Quaternion(), _2e = new Euler(), _2b = new Box3();
    const twoDim = (id) => {
      const p = W.props[id], o = p && p.o;
      if (!o) return { half: 0.2, hy: 0, fw: 0.3 };
      if (o.userData.two) return o.userData.two;
      const par = o.parent, pos = o.position.clone(), q = o.quaternion.clone(), b = new Box3();
      if (par) par.remove(o);
      o.position.set(0, 0, 0); o.quaternion.identity(); o.updateMatrixWorld(true);
      const noBB = (c) => { for (let q = c.parent; q && q !== o; q = q.parent) if (q.userData.noBB) return true; return false; };   // HANDS_LIMBS_503: כל קבוצה עד הכלי (האברים שבבזך נמנו - הידיים מעליהם, והבזך למטה)
      o.traverse((c) => { if (!c.isMesh || !c.geometry || noBB(c)) return; if (!c.geometry.boundingBox) c.geometry.computeBoundingBox(); _2b.copy(c.geometry.boundingBox).applyMatrix4(c.matrixWorld); b.union(_2b); });
      o.position.copy(pos); o.quaternion.copy(q); if (par) par.add(o);
      const ex = Math.max(b.max.x, -b.min.x), ez = Math.max(b.max.z, -b.min.z), rim = (TWO[id] || (p.st && p.st.two)) === "rim";
      return (o.userData.two = { half: rim ? ex - 0.02 : ex * 0.82,   // HANDS_LIMBS_503: האצבעות סביב השפה (עד עכשיו ex + 0.03 - היד 0.13..0.17 ממנה)
         hy: rim ? b.max.y - 0.045 : b.min.y + 0.4 * (b.max.y - b.min.y), fw: ez });
    };
    // HANDS_LIMBS_503: שני חלקי אבר, כל אחד תלוי בידו (הידיים במקום שתנוחתו שמה אותן, סגורות סביבו)
    const _shV = new Vector3(), _shQ = new Quaternion();
    // PASS_LIMB_702: N.pv["p4L"] - החלק כבר נחתך או עוד לא (0); st.alt - מי אוחז עכשיו כל חלק ובאיזו יד (המנתח, עד שהוא נותן אותו לכהן)
    const splitHold = (k, f0, o, id, alt) => {
      if (!f0.lean || !f0.R.grip || !f0.L.grip) return false;
      for (const side of ["R", "L"]) {
        const P2 = o.userData.parts[side], al = alt && alt[side], f = al ? W.figs[al[0]] : f0, A2 = (al ? al[1] : side) === "L" ? f.L : f.R, on = N.pv[id + side] !== 0;
        P2.o.visible = on; if (!on) continue;
        if (!f.lean || !A2.grip) continue;
        f.handK = f.handK || { R: "rest", L: "rest" }; f.handK[(al ? al[1] : side) === "L" ? "L" : "R"] = "grip"; setHands(f);
        f.lean.updateWorldMatrix(true, true);
        if (P2.o.parent !== f.lean) f.lean.add(P2.o);
        A2.grip.getWorldPosition(_shV); f.lean.worldToLocal(_shV);
        P2.o.quaternion.copy(P2.q);
        P2.o.position.copy(_shV).sub(P2.hp.clone().applyQuaternion(P2.q));
        if (al && al[2]) P2.o.position.z += side === "R" ? 0.05 : -0.05;
      }
      return true;
    };
    // HANDS_LIMBS_503: זוג אברים מוחזק שלם ביד אחת (המעלה אותם למזבח - שניים בשתי ידיו; המפשיט
    // כשהוא נותן אותם): באחיזת החלק של אותה יד, החלק תלוי כמו שהוא תלוי ביד הנושא, והאחר עמו
    const _whQ = new Quaternion(), _whV = new Vector3();
    const wholeHold = (f, o, h) => {   // שני החלקים תלויים מאותה יד, מעט זה מזה, כל אחד כמו שהוא תלוי ביד הנושא שלו
      const A2 = h === "L" ? f.L : f.R;
      if (!f.lean || !A2.grip) return false;
      f.handK = f.handK || { R: "grip", L: "grip" }; f.handK[h] = "grip"; setHands(f);
      f.lean.updateWorldMatrix(true, true);
      A2.grip.getWorldPosition(_whV); f.lean.worldToLocal(_whV);
      for (const [side, dz] of [["R", 0.04], ["L", -0.04]]) {
        const P2 = o.userData.parts[side];
        if (P2.o.parent !== f.lean) f.lean.add(P2.o);
        P2.o.quaternion.copy(P2.q);
        P2.o.position.copy(_whV).sub(P2.hp.clone().applyQuaternion(P2.q)); P2.o.position.z += dz; P2.o.visible = true;
      }
      return true;
    };
    // TOOL_GRIP_700: כלי ארוך בשתי ידיים בזמן עבודה - המוט (ציר z של הכלי) עובר מן היד האחורית (ימין) אל הקדמית (שמאל), ופני הכלי למעלה
    const _rA = new Vector3(), _rB = new Vector3(), _rZ = new Vector3(), _rX = new Vector3(), _rY = new Vector3(), _rM = new Matrix4(), _kP = new Vector3(), _kQ = new Quaternion(), _kS = new Vector3();
    const rodHold = (k, f, p) => {
      const s = f.st;
      if (!(s.pose === "work" && s.wk && s.wk.R && s.wk.L) || !f.R.grip || !f.L.grip) return false;
      const o = p.o; if (o.parent !== W.group) W.group.add(o);
      f.handK = f.handK || { R: "grip", L: "grip" }; f.handK.R = f.handK.L = "grip"; setHands(f);
      const A = gripWorld(k, "R"), B = gripWorld(k, "L");
      _rA.set(A[0], A[1], A[2]); _rB.set(B[0], B[1], B[2]); W.group.worldToLocal(_rA); W.group.worldToLocal(_rB);
      _rZ.subVectors(_rB, _rA); if (_rZ.lengthSq() < 1e-6) return false; _rZ.normalize();
      _rX.set(0, 1, 0).cross(_rZ); if (_rX.lengthSq() < 1e-6) _rX.set(1, 0, 0); _rX.normalize(); _rY.crossVectors(_rZ, _rX);
      _rM.makeBasis(_rX, _rY, _rZ); o.quaternion.setFromRotationMatrix(_rM);
      // SCOOP_700: wk.roll - המגרפה מסובבת סביב בית היד (הכף נוטה על צדה ונשפכת); wk.load - האפר שבכף (0..1); wk.fall - גוש אפר שנופל
      // מן הכף אל הכלי (נקודה בעולם ההדגמה, או null)
      if (s.wk.roll) o.quaternion.multiply(_rQ.setFromAxisAngle(_rZ1, s.wk.roll));
      o.position.copy(_rA).addScaledVector(_rZ, -p.rod.zR).addScaledVector(_rY, -p.rod.y);
      const ld = o.userData.load;
      if (ld) { const v = clamp(s.wk.load || 0, 0, 1); ld.visible = v > 0.03; if (ld.visible) ld.scale.set(0.45 + 0.55 * v, v, 0.45 + 0.55 * v); }
      if (s.wk.fall) {
        let fb = o.userData.fallBit;
        if (!fb) { fb = o.userData.fallBit = new Mesh(new IcosahedronGeometry(0.09, 1), W.MAT.ash); fb.castShadow = false; fb.userData.noPick = true; W.group.add(fb); }
        fb.visible = true; fb.position.set(s.wk.fall[0], s.wk.fall[1], s.wk.fall[2]); fb.scale.set(1, 1.6, 1).multiplyScalar(s.wk.fallK == null ? 1 : s.wk.fallK);
      } else if (o.userData.fallBit) o.userData.fallBit.visible = false;
      return true;
    };
    const _rQ = new Quaternion(), _rZ1 = new Vector3(0, 0, 1);
    const twoHold = (k, f, p, id, md) => {
      const mode = TWO[id] || md;
      if (!mode || !f.A || !f.R.wr || !f.L.wr || !W.ring || !W.ring.grip) return false;
      const o = p.o, s = f.st, d = twoDim(id), trn = p.st.turn || 0;
      f.handK = f.handK || { R: "grip", L: "grip" }; f.handK.R = f.handK.L = "grip"; setHands(f);
      if (s.pose === "work" && s.wk && s.wk.R && s.wk.L) {   // the hands where the work put them: the thing between them, level, turned with him
        if (o.parent !== W.group) W.group.add(o);
        const A = gripWorld(k, "R"), B = gripWorld(k, "L"), of = s.wk.off || [0, 0];   // HAND_TO_HAND_702: off - הידיים אוחזות בצדו הקרוב, ואמצעו לפניהן
        _2v.set((A[0] + B[0]) / 2 + of[0], (A[1] + B[1]) / 2, (A[2] + B[2]) / 2 + of[1]); W.group.worldToLocal(_2v);
        const jt = id === "p9" && N.jugTilt > 0 ? N.jugTilt * 1.92 : 0, y7 = s.yaw + trn;   // WINE_HANDS_702: הכד נוטה סביב הקו שבין שתי ידיו, פיו קדימה ולמטה (עד 110 מעלות)
        o.position.set(_2v.x - Math.sin(y7) * Math.sin(jt) * d.hy, _2v.y - Math.cos(jt) * d.hy, _2v.z - Math.cos(y7) * Math.sin(jt) * d.hy); o.rotation.set(jt, y7, 0, "YXZ");
        return true;
      }
      if (o.parent !== f.lean) f.lean.add(o);
      const th = s.pose === "throw" ? smooth(clamp((s.t || 0) / 0.35, 0, 1)) * smooth(clamp((s.tl == null ? 9 : s.tl) / 0.3, 0, 1)) : 0, pitch = th * 0.8;
      const rim = mode === "rim", C = _2v.set(0, f.A.sy - (rim ? 0.66 : 0.72) + th * 0.3, d.fw + (rim ? 0.2 : 0.24) + th * 0.12);
      for (const [A2, side] of [[f.R, -1], [f.L, 1]]) {
        const sx = Math.sign(A2.sh.position.x) || side, T = _2w.set(C.x + sx * d.half, C.y, C.z);
        const AX = W.ring.grip.ax[side], G = W.ring.grip.at[side]; ikStart(f, A2, side, T);
        for (let pass = 0; pass < 2; pass++) {
          trSolve(f, A2, side, T, pass ? 4 : 6);
          _te.set(A2.sh.rotation.x, 0, A2.sh.rotation.z, "XYZ"); _tq.setFromEuler(_te);
          _te.set(A2.el.rotation.x, 0, 0, "XYZ"); _tq2.setFromEuler(_te); _tq.multiply(_tq2).invert();
          const ax = _tv[3].set(0, -Math.sin(pitch), Math.cos(pitch)).applyQuaternion(_tq);   // the ring along the rim (tipped with it)
          A2.wr.quaternion.setFromUnitVectors(AX, ax);
          A2.grip.position.set(G.x, G.y, G.z).applyQuaternion(A2.wr.quaternion);
          A2.grip.position.y -= f.A.fo;
        }
      }
      if (f.psFrom && f.psV < 1) {   // POSE_SOFT_702: הזרועות באות אל תנוחת הנשיאה, והדבר ביניהן
        for (const [A2, q] of [[f.R, f.psFrom[0]], [f.L, f.psFrom[1]]]) { const sg = A2 === f.L ? 1 : -1; A2.sh.rotation.x = lerp(q[0], A2.sh.rotation.x, f.psV); A2.sh.rotation.z = lerp(sg * q[1], A2.sh.rotation.z, f.psV); A2.el.rotation.x = lerp(q[2], A2.el.rotation.x, f.psV); }
        f.lean.updateWorldMatrix(true, true); f.R.grip.getWorldPosition(_2v); f.L.grip.getWorldPosition(_2w); _2v.add(_2w).multiplyScalar(0.5); f.lean.worldToLocal(_2v);
      }
      o.position.set(C.x, C.y - d.hy * Math.cos(pitch), C.z - d.hy * Math.sin(pitch));
      f.lean.updateWorldMatrix(true, false); f.lean.getWorldQuaternion(_2q).invert();   // level in the world whatever his lean; tipped by `pitch`
      _2e.set(pitch, f.g.rotation.y, 0, "YXZ"); _2q2.setFromEuler(_2e); o.quaternion.copy(_2q).multiply(_2q2);
      if (trn) { _2e.set(0, trn, 0); _2q2.setFromEuler(_2e); o.quaternion.multiply(_2q2); }   // HAND_TO_HAND_702
      return true;
    };
    // HAND_TO_HAND_702: הידיים של המוסר ושל המקבל סגורות על הדבר ממש (הזרועות נפתרות אל מקומן, כמו בנשיאה), והאצבעות לאורך שפתו
    const _gbq = new Quaternion();
    const grabHands = (f) => {
      const s = f.st, g = s.wk && s.pose === "work" && s.wk.grab; if (!g || !f.A || !f.R.wr || !f.L.wr || !W.ring || !W.ring.grip || !f.lean) return;
      const u = s.wkU == null ? 1 : s.wkU; if (u < 0.02) return;
      f.handK = f.handK || { R: "grip", L: "grip" }; f.handK.R = f.handK.L = "grip"; setHands(f);
      f.lean.updateWorldMatrix(true, false);
      for (const [A2, side, q] of [[f.R, -1, s.wk.R], [f.L, 1, s.wk.L]]) {
        const T = _2w.set(q[0], q[1], q[2]); W.group.localToWorld(T); f.lean.worldToLocal(T);
        const bq = f.bend && (f.bend.rotation.x || f.bend.rotation.z) ? _gbq.copy(f.bend.quaternion).invert() : null;   // CRANK_702: גוף כפוף - הנקודה והציר במסגרת הגוף העליון (הזרועות מסתובבות עמו; עד כאן החטיאה היד את הדבר ככל שהוא כפוף יותר)
        if (bq) { T.sub(f.bend.position).applyQuaternion(bq); T.y += f.bend.position.y; }
        const AX = W.ring.grip.ax[side], G = W.ring.grip.at[side], r0 = [A2.sh.rotation.x, A2.sh.rotation.z, A2.el.rotation.x]; ikStart(f, A2, side, T);
        for (let pass = 0; pass < 2; pass++) {
          trSolve(f, A2, side, T, pass ? 4 : 6);
          _te.set(A2.sh.rotation.x, 0, A2.sh.rotation.z, "XYZ"); _tq.setFromEuler(_te);
          _te.set(A2.el.rotation.x, 0, 0, "XYZ"); _tq2.setFromEuler(_te); _tq.multiply(_tq2).invert();
          const ax = _tv[3].set(side * g[0], 0, g[1]); if (bq) ax.applyQuaternion(bq); ax.applyQuaternion(_tq);
          A2.wr.quaternion.setFromUnitVectors(AX, ax);
          A2.grip.position.set(G.x, G.y, G.z).applyQuaternion(A2.wr.quaternion);
          A2.grip.position.y -= f.A.fo;
        }
        if (u < 1) { A2.sh.rotation.x = lerp(r0[0], A2.sh.rotation.x, u); A2.sh.rotation.z = lerp(r0[1], A2.sh.rotation.z, u); A2.el.rotation.x = lerp(r0[2], A2.el.rotation.x, u); A2.wr.quaternion.slerpQuaternions(_qI, A2.wr.quaternion.clone(), u); }
      }
    };
    // SEMICHA_PALMS_702: כף יד פתוחה מונחת על דבר - wk.palm { R, L: { P - אמצע הכף, F - כיוון האצבעות, N - פני הכף } } בעולם ההדגמה; הזרוע נפתרת אל שורש היד
    const _pF = new Vector3(), _pN = new Vector3(), _pB = new Vector3(), _pT = new Vector3(), _pM1 = new Matrix4(), _pM2 = new Matrix4(), _pq = new Quaternion(), _pg = new Quaternion();
    const palmHands = (f) => {
      const s = f.st, g = s.wk.palm; if (!f.A || !f.R.wr || !f.L.wr || !SH.priestKit) return;
      const u = s.wkU == null ? 1 : s.wkU; if (u < 0.02) return;
      f.handK = f.handK || { R: "rest", L: "rest" };
      W.group.getWorldQuaternion(_pg);
      for (const [A2, sd, q, k, B] of [[f.R, -1, g.R, "R", POSES.stand[0]], [f.L, 1, g.L, "L", POSES.stand[1]]]) {
        if (!q) continue;
        f.handK[k] = u > 0.35 ? g.shape || "flat" : "rest";   // KETORET_702: shape - ״cup״, חפניים
        _pF.set(q.F[0], q.F[1], q.F[2]).normalize(); _pN.set(q.N[0], q.N[1], q.N[2]).addScaledVector(_pF, -(q.N[0] * _pF.x + q.N[1] * _pF.y + q.N[2] * _pF.z)).normalize(); _pB.crossVectors(_pF, _pN);
        _pT.set(q.P[0], q.P[1], q.P[2]).addScaledVector(_pF, -0.062 * SH.priestKit.FS); W.group.localToWorld(_pT);
        const par = A2.sh.parent; par.updateWorldMatrix(true, false); par.worldToLocal(_pT);
        const v = reach([A2.sh.position.x, A2.sh.position.y, A2.sh.position.z], [_pT.x, _pT.y, _pT.z], f.A.up, f.A.fo, sd);
        setArm(A2, [lerp(B[0], v[0], u), lerp(B[1], v[1], u), lerp(B[2], v[2], u)], sd);
        A2.sh.updateMatrixWorld(true);
        _pM2.makeBasis(_pF, _pN, _pB);
        _pF.set(0, -1, 0); _pN.set(-sd * Math.sin(0.95), 0, -Math.cos(0.95)); _pB.crossVectors(_pF, _pN); _pM1.makeBasis(_pF, _pN, _pB);
        _pq.setFromRotationMatrix(_pM2.multiply(_pM1.transpose())).premultiply(_pg);   // הסיבוב הרצוי בעולם
        A2.el.getWorldQuaternion(_tq).invert(); A2.wr.quaternion.slerpQuaternions(_qI, _tq.multiply(_pq), u);
      }
      setHands(f);
    };
    // KETORET_702: הקטורת בדרכה - בבזך (N.bzK), בחפניו (N.palmK) ובאוויר (N.grain: { a, b, r } - מאין לאן, ופיזור). ״נותן לו לתוך חפניו״ (רמב״ם, תמידין ומוספין ג, ז; 344:38). הכמות, הגרגרים
    // ומהירותם - בחירת מודל
    let KTX = null;
    const ketoretFx = () => {
      const bz = W.props.bazach && W.props.bazach.o.getObjectByName("ketoretHeap"); if (bz) { bz.visible = N.bzK > 0.03; bz.scale.set(0.55 + 0.45 * N.bzK, Math.max(0.05, N.bzK), 0.55 + 0.45 * N.bzK); }
      if (!KTX) {
        if (!(N.palmK > 0.02) && !N.grain) return;
        const h = new Mesh(new SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), tm_ketoretM()), gr = new InstancedMesh(new IcosahedronGeometry(1, 0), tm_ketoretM(), 190); h.name = "ketoretPalms"; h.castShadow = true; gr.frustumCulled = false; gr.name = "ketoretGrains"; gr.userData.noPick = h.userData.noPick = true; W.group.add(h); W.group.add(gr);
        let q = 77; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647; KTX = { h, gr, P: Array.from({ length: 190 }, () => [rn(), rn() * 6.283, Math.sqrt(rn()), 0.0085 + 0.0085 * rn()]), m: new Matrix4(), q: new Quaternion(), e: new Euler(), v: new Vector3(), s: new Vector3() };
      }
      const f = W.figs[N.palmWho || "k"], w = f && f.st.pose === "work" && f.st.wk && f.st.wk.palm; { const m7 = N.palmM === "ash" ? (KTX.ash || (KTX.ash = new MeshStandardMaterial({ color: 0x8b867f, roughness: 1 }))) : tm_ketoretM(); if (KTX.h.material !== m7) KTX.h.material = m7; } KTX.h.visible = N.palmK > 0.02 && !!w && f.st.vis;
      if (KTX.h.visible) { const k = Math.cbrt(N.palmK), A = w.R.P, B = w.L.P; KTX.h.position.set((A[0] + B[0]) / 2, (A[1] + B[1]) / 2 + 0.012, (A[2] + B[2]) / 2); KTX.h.scale.set(0.1 * k, 0.052 * k, 0.085 * k); }
      const g = N.grain; KTX.gr.visible = !!g; if (!g) return;
      const t = W.secNow || 0; for (let i = 0; i < KTX.P.length; i++) { const [ph, an, r, sz] = KTX.P[i], u = (t * 1.9 + ph) % 1, w2 = g.r * r * (0.35 + 0.65 * u); KTX.v.set(g.a[0] + (g.b[0] - g.a[0]) * u + Math.cos(an) * w2, g.a[1] + (g.b[1] - g.a[1]) * (0.35 * u + 0.65 * u * u), g.a[2] + (g.b[2] - g.a[2]) * u + Math.sin(an) * w2); KTX.m.compose(KTX.v, KTX.q.setFromEuler(KTX.e.set(an + t * 5, ph * 9, t * 3)), KTX.s.set(sz, sz, sz)); KTX.gr.setMatrixAt(i, KTX.m); }
      KTX.gr.instanceMatrix.needsUpdate = true;
    };
    // PUT_SOFT_702 (אותה בדיקה): בכל ההדגמות - דבר שעובר מן היד אל מקום קרוב (או ממנו אל היד) עובר בתנועה קצרה, ולא מופיע שם. רק עד ארבע אמות; ובקפיצה בזמן - מיד
    const _spP = new Vector3(), _spQ = new Quaternion(), _spS = new Vector3(), _spF = new Quaternion();
    const softOne = (o, key, on, now) => {
      const u = o.userData; if (!on) { u.sp7 = null; return; }
      o.updateWorldMatrix(true, false); o.matrixWorld.decompose(_spP, _spQ, _spS);
      let m = u.sp7; const dt = m ? now - m.T : 1e9;
      if (!m || N.leap || !(dt >= 0 && dt < 500)) { u.sp7 = m = { key, T: now, P: _spP.clone(), Q: _spQ.clone(), from: null }; return; }
      if (m.key !== key) { m.key = key; const d = m.P.distanceTo(_spP); m.from = d > 0.12 && d < 4.2 ? { P: m.P.clone(), Q: m.Q.clone(), u: 0, D: 340 * Math.max(1, d / 1.8) } : null; }
      if (m.from) {
        m.from.u += dt / m.from.D; const v = smooth(clamp(m.from.u, 0, 1));
        _spP.lerpVectors(m.from.P, _spP, v); _spP.y += Math.sin(v * Math.PI) * 0.1; _spF.copy(m.from.Q).slerp(_spQ, v); _spQ.copy(_spF);
        if (m.from.u >= 1) m.from = null;
        m.P.copy(_spP); m.Q.copy(_spQ);
        o.parent.worldToLocal(_spP); o.position.copy(_spP); o.parent.getWorldQuaternion(_spF).invert(); o.quaternion.copy(_spF.multiply(_spQ)); o.updateMatrixWorld(true);
      } else { m.P.copy(_spP); m.Q.copy(_spQ); }
      m.T = now;
    };
    const softProps = () => {
      const now = performance.now();
      for (const id in W.props) {
        const p = W.props[id], o = p.o, s = p.st; if (id === "salt" || id === "knife") continue;
        if (o.userData.parts) { for (const side of ["R", "L"]) { const q = o.userData.parts[side].o, al = s.alt && s.alt[side]; softOne(q, al ? al[0] + al[1] : s.fig ? s.fig + side : "", !!(o.visible && q.visible), now); } continue; }
        const fw = s.fig && W.figs[s.fig] && W.figs[s.fig].st;
        softOne(o, s.fig ? s.fig + s.hand + (p.rod && fw.pose === "work" && fw.wk && fw.wk.R && fw.wk.L ? "2" : "") : "", !!o.visible, now);
      }
    };
    const applyProps = () => { applyProps0(); try { softProps(); } catch (_) {} };
    const applyProps0 = () => {
      for (const k in W.figs) { const f = W.figs[k]; if (f.st.vis && f.st.pose === "work" && f.st.wk) { if (f.st.wk.grab) grabHands(f); else if (f.st.wk.palm) palmHands(f); } }   // HAND_TO_HAND_702, SEMICHA_PALMS_702
      for (const id in W.props) {
        const p = W.props[id], s = p.st, o = p.o;
        if (o.userData.load) { o.userData.load.visible = false; if (o.userData.fallBit) o.userData.fallBit.visible = false; }   // SCOOP_700 (rodHold מציג אותם)
        if (o.userData.parts && !(s.vis && s.fig)) for (const side of ["R", "L"]) { const P2 = o.userData.parts[side]; if (P2.o.parent !== o) o.add(P2.o); P2.o.position.copy(P2.p0); P2.o.quaternion.copy(P2.q0); P2.o.visible = N.pv[id + side] !== 0; }   // HANDS_LIMBS_503: חוזרים יחד
        if (!s.vis) { o.visible = false; continue; }
        if (o.userData.coat) { const C2 = o.userData.coat.children, n = Math.round(C2.length * clamp(N.bzSalt || 0, 0, 1)); C2.forEach((c, i) => { c.visible = i < n; }); }   // SALT_CLEAR_502
        if (s.fig) {
          const f = W.figs[s.fig];
          if (!f.st.vis) { o.visible = false; continue; }
          if (s.belt && f.bend) { if (o.parent !== f.bend) f.bend.add(o); o.position.set(0.225, 1.72 - SH.priestKit.WAIST * SH.priestKit.FS, 0.19); o.rotation.set(0.05, -0.6, 0.06); o.visible = true; continue; }   // KNIFE_BELT_702
          if (/^tru[12]$/.test(id) && trHold(f, p)) { o.visible = true; continue; }   // TRUMPET_HANDS_N11: both hands
          if (p.rod && rodHold(s.fig, f, p)) { o.visible = true; continue; }   // TOOL_GRIP_700
          if ((TWO[id] || s.two) && twoHold(s.fig, f, p, id, s.two)) { o.visible = true; continue; }   // TWO_HANDS_502
          if (s.split && o.userData.parts && splitHold(s.fig, f, o, id, s.alt)) { o.visible = true; continue; }   // HANDS_LIMBS_503
          if (o.userData.parts && wholeHold(f, o, s.hand === "L" ? "L" : "R")) { o.visible = true; continue; }   // HANDS_LIMBS_503: זוג שלם ביד אחת - באחיזת החלק שלו
          // KNIFE_ON_NECK_700 (יוני, 19.12.2026: ״הסכין לא נוגעת בבהמה ולא נוצר חתך!״): בשעת השחיטה מקום הסכין נקבע לפי הצוואר ולא לפי
          // סיבוב היד - הלהב שוכב לרוחב הגרון, חודו הלאה מן השוחט, חודרת אל החתך ככל שהוא מעמיק, ונעה לאורכה בהולכה והובאה; היד באה אל
          // הידית (התסריט נותן לה את מקום הידית). N.knAim: { p - אמצע הלהב, d - כיוון הלהב מן הידית אל החוד } (במסגרת של עולם ההדגמה)
          if (id === "knife" && N.knAim) {
            // KNIFE_HAND_701 (23.12.2026): כשהיד באה אל הצוואר וכשהיא חוזרת ממנו - הסכין בתוך ידו, ופונה מכיוונה ביד אל כיוונה על הגרון באותו קצב
            // של הזרוע (workArm: 0.6 שנייה בבוא, חצי שנייה בחזור). עד כאן נשארה הסכין ברגעים האלה באוויר ליד הצוואר, והיד ריקה
            const w7 = smooth(clamp((f.st.t || 0) / 0.6, 0, 1)) * smooth(clamp((f.st.tl == null ? 9 : f.st.tl) / 0.5, 0, 1)), held7 = w7 < 0.999;
            if (held7) {
              const gp = f.R.grip, hk = p.hold || "grip";
              if (f.handK && W.hands) { f.handK.R = hk; setHands(f); }
              if (o.parent !== gp) gp.add(o);
              let hd = false;
              if (W.ring && gp.userData.fo != null) { const G = W.ring[hk].at[-1]; gp.position.set(G.x, -gp.userData.fo + G.y, G.z); if (p.handle && f.R.wr) { holdHandle(f, f.R, -1, p, hk); hd = true; } }
              if (!hd) { o.position.set(p.grip.p[0], p.grip.p[1], p.grip.p[2]); o.rotation.set(p.grip.r[0], p.grip.r[1], p.grip.r[2]); }
              f.g.updateMatrixWorld(true); o.updateWorldMatrix(true, false); o.matrixWorld.decompose(_kP, _kQ, _kS);
              W.group.updateWorldMatrix(true, false); W.group.worldToLocal(_kP); W.group.getWorldQuaternion(QA); _kQ.premultiply(QA.invert());
            }
            if (o.parent !== W.group) W.group.add(o);
            const K7 = N.knAim; _rY.set(-K7.d[0], -K7.d[1], -K7.d[2]).normalize();   // (הלהב לאורך y- של הסכין)
            const eg7 = K7.e;   // KNIFE_THROAT_701: לאן פונה החוד
            // HAND_ON_KNIFE_700 (יוני, 20.12.2026, על גיליון 311: ״היד לא באמת מחוברת״): הידית בתוך כף היד ממש - הסכין יוצאת ממקום האחיזה
            // של ימינו אל אמצע הלהב שעל הגרון (עד כאן הונחה לפי הגרון בלבד, והיד נשארה כעשירית אמה מן הידית)
            let g7 = null;
            { const Gw = gripWorld(s.fig, "R"); _2v.set(Gw[0], Gw[1], Gw[2]); W.group.worldToLocal(_2v); const ex = _2v.x - K7.p[0], ey = _2v.y - K7.p[1], ez = _2v.z - K7.p[2], el = Math.hypot(ex, ey, ez);
              if (el > 0.22 && el < 0.46) { g7 = [_2v.x, _2v.y, _2v.z]; _rY.set(ex, ey, ez).multiplyScalar(1 / el); } }
            if (eg7) { _rZ.set(eg7[0], eg7[1], eg7[2]).addScaledVector(_rY, -(eg7[0] * _rY.x + eg7[1] * _rY.y + eg7[2] * _rY.z)).normalize(); _rX.crossVectors(_rY, _rZ); }
            else {
              _rX.set(0, 1, 0).cross(_rY); if (_rX.lengthSq() < 1e-6) _rX.set(0, 0, 1); _rX.normalize(); _rZ.crossVectors(_rX, _rY);   // (רוחב הלהב - z - אנכי: החוד למטה אל הגרון)
              const zs = _rZ.y > 0 ? -1 : 1; if (zs < 0) { _rZ.multiplyScalar(-1); _rX.multiplyScalar(-1); }
            }
            _rM.makeBasis(_rX, _rY, _rZ); o.quaternion.setFromRotationMatrix(_rM);
            if (held7) {
              const Gw = gripWorld(s.fig, "R"); _2v.set(Gw[0], Gw[1], Gw[2]); W.group.worldToLocal(_2v);
              o.position.copy(_kP).lerp(_2v, w7); o.quaternion.copy(_kQ.slerp(o.quaternion, w7));
              if (f.handK && W.hands && w7 > 0.5) { f.handK.R = "fist"; setHands(f); }
              o.visible = true; continue;
            }
            if (g7) o.position.set(g7[0], g7[1], g7[2]); else o.position.set(K7.p[0], K7.p[1], K7.p[2]).addScaledVector(_rY, 0.33);
            if (f.handK && W.hands) { f.handK.R = "fist"; setHands(f); }
            o.visible = true; continue;
          }
          if (id === "saltRain") {   // SALT_CLEAR_502: from the hand straight down, by the stage's clock (a seek shows the same)
            const A = gripWorld(s.fig, s.hand), u = N.saltR || 0, tt = W.secNow || 0, n = o.children.length;
            if (o.parent !== W.group) W.group.add(o);
            _2v.set(A[0], A[1], A[2]); W.group.worldToLocal(_2v); o.position.copy(_2v); o.rotation.set(0, 0, 0);
            o.children.forEach((c, i) => { const ph = (tt * 1.6 + i * 0.6180339) % 1; c.position.set(c.userData.x0 * (0.3 + ph), -0.05 - ph * 0.5, c.userData.z0 * (0.3 + ph)); c.visible = i < n * clamp(u * 1.5, 0, 1); });
            o.visible = u > 0.02; continue;
          }
          const A2 = s.hand === "L" ? f.L : f.R, gp = A2.grip, side = s.hand === "L" ? 1 : -1, hk = /^(lyre|nevel)/.test(id) ? null : p.hold || "grip";
          if (f.handK && W.hands && hk) { f.handK[s.hand === "L" ? "L" : "R"] = hk; setHands(f); }   // HAND_A2: closed round what it holds (the instruments rest on the hand)
          if (o.parent !== gp) gp.add(o);
          if (hk && W.ring && gp.userData.fo != null) {   // HAND_GRIP_A2: the grip where this pose's ring is
            const G = W.ring[hk].at[side];
            gp.position.set(G.x, -gp.userData.fo + G.y, G.z);
            if (p.handle && A2.wr) { holdHandle(f, A2, side, p, hk); o.visible = true; continue; }
          }
          o.position.set(p.grip.p[0], p.grip.p[1], p.grip.p[2]);
          o.rotation.set(p.grip.r[0], p.grip.r[1], p.grip.r[2]);
          // TORCH_AIM_441 (the user 26.11.2026, of the burning of the cloak: "כיון הלפיד הוא לכהן כך שהאש שורפת אותו ולא את בגד הלוי"): the
          // lantern's torch is not left to the hand's turn (a fixed turn in the grip pointed it back at the officer in one pose or another) -
          // its stick is aimed, from the hand, at a point of the stage (N.ltAimPts, along N.ltAimU): the lantern, before him on his way, the
          // cloak's hem, the lantern again
          if (id === "ltorch" && N.ltAimPts && N.ltAimU >= 0) {
            // ("fwd": ahead of the holder and up - 1.6 before his face, as he turns: the way he walks with it)
            const fs = f.st, pt = (q) => (q === "fwd" ? [fs.x + Math.sin(fs.yaw) * 1.6, (fs.y || 0) + 2.1, fs.z + Math.cos(fs.yaw) * 1.6] : q);
            const P = N.ltAimPts, u = clamp(N.ltAimU, 0, P.length - 1), i0 = Math.min(P.length - 2, Math.floor(u)), k = u - i0, A = pt(P[i0]), B = pt(P[i0 + 1]);
            _taT.set(lerp(A[0], B[0], k), lerp(A[1], B[1], k), lerp(A[2], B[2], k));
            W.group.localToWorld(_taT);
            gp.updateWorldMatrix(true, false);
            _taP.copy(o.position).applyMatrix4(gp.matrixWorld);
            _taD.subVectors(_taT, _taP);
            if (_taD.lengthSq() > 1e-6) {
              _taD.normalize(); QB.setFromUnitVectors(_taUp, _taD); gp.getWorldQuaternion(QA); o.quaternion.copy(QA.invert()).multiply(QB);
              // TORCH_GRIP_441 (the user 26.11.2026, of the torch at the hem: it floated by the open hand, the hand did not hold it): the stick
              // turns about the hand, not about its own fixed spot in the grip - its lower part (0.13 above the butt, the stick -0.15..0.55) stays in the closed hand
              o.position.set(0, -0.02, 0).applyQuaternion(o.quaternion).negate();
            }
          }
          if (p.upright) {   // vessels stay upright whatever the arm does
            gp.getWorldQuaternion(QA);
            // POUR_JUG_501 (יוני, 9.12.2026: ״הוא לא מנסך באמת״): כד היין נוטה בניסוך - פיו קדימה ולמטה, אל ספל היין (N.jugTilt, 0..1:
            // עד 110 מעלות), סביב ציר הרוחב של המחזיק
            const jt = id === "p9" && N.jugTilt > 0 ? N.jugTilt * 1.92 : 0;
            EU.set(jt, f.g.rotation.y + (p.grip.r[1] || 0), 0, "YXZ");   // MUSICIANS_305: and its own turn
            QB.setFromEuler(EU);
            o.quaternion.copy(QA.invert()).multiply(QB);
          }
        } else {
          if (o.parent !== W.group) W.group.add(o);
          o.position.set(s.x, s.y, s.z);
          o.rotation.set(s.rx || 0, s.ry || 0, 0);
          if (o.userData.scalable) { if (!o.userData.sc0) o.userData.sc0 = o.scale.clone(); const k = Math.max(0.001, s.sc == null ? 1 : s.sc); o.scale.copy(o.userData.sc0).multiplyScalar(k); }   // SCOOP_700
        }
        o.visible = true;
      }
    };
    // BLOOD_THROW_A2: the throw - out of the mizrak in a dark red jet, in an arc onto the corner (N.blood.ne / .sw rising 0..1: the jet
    // to 0.45, its drops striking by 0.75; drops thrown back off the stone and falling); the remainder poured onto the southern yesod
    // (N.blood.ys): a stream out of the tilted bowl down to the yesod, a few drops splashing there. Zevachim 5:4 "ושירים היה שופך על
    // יסוד דרומי"; the forms and the timing - model choices
    const _bv = [new Vector3(), new Vector3(), new Vector3()], _bm4 = new Matrix4(), _bq = new Quaternion(), _bs = new Vector3();
    const bhash = (i, k) => { const q = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return q - Math.floor(q); };
    const bloodFx = () => {
      const B = W.blood && W.blood.fx;
      if (!B) return;
      const mz = W.props.mizrak && W.props.mizrak.o;
      let n = 0;
      for (const m of B.pour) m.visible = false;
      const put = (x, y, z, r) => { if (n >= B.drops.instanceMatrix.count) return; _bm4.compose(_bs.set(x, y, z), _bq, _bv[2].set(r, r * 1.15, r)); B.drops.setMatrixAt(n++, _bm4); };
      if (mz && mz.visible) {
        mz.updateWorldMatrix(true, false);
        const src = mz.userData.lip ? mz.localToWorld(_bv[0].copy(mz.userData.lip(0)).setY(mz.userData.rimY - 0.02)) : mz.localToWorld(_bv[0].set(0, 0.15, 0.18));   // MIZRAK_A2: its rim before him
        for (const k of ["ne", "sw"]) {
          const v = N.blood[k];
          if (!(v > 0.001 && v < 0.999)) continue;
          const c = W.blood.corner[k], T = W.altarG.localToWorld(_bv[1].set(c[0], c[1], c[2]));
          const out = [T.x - src.x, 0, T.z - src.z], ol = Math.hypot(out[0], out[2]) || 1;   // away from the stone: back toward the thrower
          for (let i = 0; i < 40; i++) {   // the jet: drops launched one after another, each flying 0.3 of the way
            const u0 = (i / 40) * 0.45, p = (v - u0) / 0.3;
            if (p <= 0) continue;
            if (p < 1) {
              const j1 = bhash(i, 1) - 0.5, j2 = bhash(i, 2) - 0.5;
              put(lerp(src.x, T.x, p) + j1 * 0.12 * p, lerp(src.y, T.y, p) + Math.sin(Math.PI * p) * 0.45 + j2 * 0.1 * p, lerp(src.z, T.z, p) - j1 * 0.08 * p, 0.014 + 0.018 * bhash(i, 3));
            } else if (p < 1.9 && i % 3 !== 0) {   // thrown back off the stone, and falling
              const q = (p - 1) / 0.9, a = (bhash(i, 4) - 0.5) * 2.2, sp = 0.5 + 0.7 * bhash(i, 5), ux = -out[0] / ol, uz = -out[2] / ol;
              const dx = ux * Math.cos(a) - uz * Math.sin(a), dz = ux * Math.sin(a) + uz * Math.cos(a);
              put(T.x + dx * sp * q, T.y + (0.6 * bhash(i, 6)) * q - 2.6 * q * q, T.z + dz * sp * q, 0.018 + 0.015 * bhash(i, 7));
            }
          }
          if (false) {   // (BLOOD_KIT_501: no tube - the jet is its drops alone, as the user asked: ״כטיפות ולא סתם צבע אדום״)
            const head = Math.min(1, v / 0.3), tail = Math.max(0, (v - 0.2) / 0.3);
            for (let s2 = 0; s2 < 6; s2++) {
              const pa = lerp(tail, head, s2 / 6), pb = lerp(tail, head, (s2 + 1) / 6), at = (pp) => [lerp(src.x, T.x, pp), lerp(src.y, T.y, pp) + Math.sin(Math.PI * pp) * 0.45, lerp(src.z, T.z, pp)];
              const m = B.pour[s2]; seg(m, at(pa), at(pb)); m.scale.x = m.scale.z = 0.02; m.visible = pb > pa + 1e-3;
            }
          }
        }
        const v = N.blood.ys;
        if (v > 0.02 && v < 0.92) {   // the remainder poured out: a stream from the lip down to the yesod
          const c = W.blood.corner.ys, T = W.altarG.localToWorld(_bv[1].set(c[0], c[1], c[2]));
          const at = (t) => [lerp(src.x, T.x, t), src.y - (src.y - T.y) * t * t, lerp(src.z, T.z, t)];
          // BLOOD_KIT_501: the poured remainder as drops falling one after another (faster as they fall), not a tube
          for (let i = 0; i < 20; i++) { const ph = ((v * 8.8 + i / 20) % 1 + 1) % 1, P = at(ph); put(P[0] + (bhash(i, 11) - 0.5) * 0.012, P[1], P[2] + (bhash(i, 12) - 0.5) * 0.012, 0.015 + 0.007 * bhash(i, 13)); }
          for (let i = 0; i < 10; i++) { const ph = (v * 9 + bhash(i, 8)) % 1, a = bhash(i, 9) * 6.283, d = 0.06 + 0.2 * ph; put(T.x + Math.cos(a) * d, T.y + 0.25 * Math.sin(Math.PI * ph), T.z + Math.sin(a) * d, 0.014 + 0.01 * bhash(i, 10)); }   // (YESOD_POUR_502: בתוך אמת היסוד)
        }
      }
      B.drops.count = n;
      B.drops.instanceMatrix.needsUpdate = true;
    };
    let roofAt = 0;
    // YOSE_ALTAR_701: הסימנים שעל המזבח עצמו, במקומם במזבח של רבי יוסי - הדם שבפינה הדרומית־מערבית ועל היסוד הדרומי, והעצים החדשים שעל שתי המערכות
    const yoseMarks = (y) => {
      const at0 = (m) => m.userData.y0 || (m.userData.y0 = m.position.clone());
      for (const k of ["sw", "ys"]) {
        for (const m of W.blood[k] || []) { const p0 = at0(m); m.position.set(p0.x + (y ? 4 : 0), p0.y, p0.z - (y ? 4 : 0)); }
        const C0 = W.blood.corner0 || (W.blood.corner0 = { sw: W.blood.corner.sw.slice(), ys: W.blood.corner.ys.slice() });
        W.blood.corner[k] = [C0[k][0] + (y ? 4 : 0), C0[k][1], C0[k][2] - (y ? 4 : 0)];
      }
      for (const m of W.L1.concat(W.L2)) { const p0 = at0(m), q = y ? yoMap(p0.x, p0.z) : [p0.x, p0.z]; m.position.set(q[0], p0.y, q[1]); m.scale.set(y ? 5 / 6 : 1, 1, y ? 5 / 6 : 1); }
    };
    const INN_AT = [-23, 502.7];   // INN_HOUSE_702: אמצע הפתח, ופני החזית (הפונה דרומה) - ממערב לרגלי הכבש של שער חולדה המערבי, על הדרך היורדת משם (״ויוצאין דרך שמאל״ - מידות ב, ב). המקום - בחירת מודל
    const applyWorld = () => {
      if (!!W.yoseNow !== isYose()) { W.yoseNow = isYose(); yoseMarks(W.yoseNow); }
      W.altarG.position.z = D;
      W.altarG.position.y = TOP - TOP0;
      W.sleepers.visible = N.sleepers > 0.5; sleepersNow();   // SLEEPERS_N3
      if (W.night) W.night.apply(N);   // NIGHT_WATCH_305
      W.L1.forEach((m, i) => { m.visible = N.l1 > i + 0.5; });
      W.L2.forEach((m, i) => { m.visible = N.l2 > i + 0.5; });
      for (const m of W.modelGez) m.visible = N.gz > 0.5;
      if (SH.altarNight && fnc(SH.altarNight.set)) SH.altarNight.set(N.night, N.lay);   // NIGHT_COALS_304; PYRE_LAID_800
      W.MAT.woodNew.emissiveIntensity = 0.4 * N.glow;
      if (W.MAT.logNew) for (const lm of W.MAT.logNew) lm.emissiveIntensity = 0.4 * N.glow;   // FRESH_LOG_603
      // LOG_BURNT_800 (30.12.2026, עם LOG_COLD_800): גם ארבעת העצים העליונים שעל המערכה זהרו כתום אחיד כל הבוקר. עכשיו הם זוהרים מעט כשהם נדלקים, ומשנדלקו - חרוכים, וגחלת בקצותיהם, כשאר עצי המערכה
      { const bn = N.glow > 0.6; if (W.burnt8 !== bn) { W.burnt8 = bn; const q8 = bn ? tm_charLogMat() : W.MAT.logNew; for (const m of W.L1.concat(W.L2)) m.material = q8; } }
      { const P1 = W.props.psk, P2 = W.props.kup; for (const [P0, v] of [[P1, N.pskFill], [P2, N.kupFill]]) { const fl = P0 && P0.o.userData.fill; if (!fl) continue; if (fl.userData.y0 == null) fl.userData.y0 = fl.position.y;   // (יוני, 06:22: ״רואים שם ממש לקחו אפר?״ - האפר עולה בכלי בהדרגה, כשהתפוח קטן)
          fl.visible = v > 0.02; fl.scale.set(0.55 + 0.45 * Math.min(1, v), Math.max(0.05, Math.min(1, v)), 0.55 + 0.45 * Math.min(1, v)); fl.position.y = fl.userData.y0 - 0.32 * (1 - Math.min(1, v)); }   // DESHEN_OUT_700
        // INN_HOUSE_702, IR_SHENI_702: בשלב של האכסניה מוצגים רחובות ירושלים (shared/frag/ir-sheni.js), ואחריו הם חוזרים למצבם
        { const IY = SH.irYerushalayim, on = N.inn > 0.5; if (IY && (on || W.irHeld)) { IY.hold(on); W.irHeld = on; W.inn = IY.inn; } }
        if (W.dump) { W.dump.visible = N.dump > 0.5;
          // DESHEN_SPOT_700: במקום בית הדשן של השיטה הנבחרת (נקבע מחדש כשהשיטה מתחלפת); בית הדשן הקבוע מוסתר כל עוד הערמה של ההדגמה נראית
          const at = fnc(SH.deshenDumpAt) ? SH.deshenDumpAt() : (SH.deshenDump || [118, -540]), key = at[0].toFixed(1) + "," + at[1].toFixed(1);
          if (W.dump.visible && W.dump.userData.placed !== key) { const [x, z] = at; const gd = fnc(SH.deshenGround) ? SH.deshenGround : floorAt, y0 = gd(x, z); W.dump.position.set(x, y0, z); W.dump.userData.placed = key;
            // DUMP_BURIED_701: הקרקע שם משופעת (במזרח - שלוש אמות וחצי לרוחב השפך), והשפך היה לוח ישר: בצד אחד מעל הקרקע ובצד אחר תחתיה.
            // עכשיו הוא מונח על פניה - הפרש הגובה נמדד ברשת של 441 נקודות, וכל קדקוד עולה או יורד לפיו
            const GN = 21, GR = 20, Gd = []; for (let i = 0; i < GN; i++) for (let j = 0; j < GN; j++) { const v = gd(x - GR + 2 * GR * i / (GN - 1), z - GR + 2 * GR * j / (GN - 1)); Gd.push((isFinite(v) && Math.abs(v - y0) < 12 ? v - y0 : 0) + 0.05); }
            const dG = (px, pz) => { const u = clamp((px + GR) / (2 * GR), 0, 1) * (GN - 1), w = clamp((pz + GR) / (2 * GR), 0, 1) * (GN - 1), i = Math.min(GN - 2, Math.floor(u)), j = Math.min(GN - 2, Math.floor(w)), a = u - i, b = w - j; return (Gd[i * GN + j] * (1 - a) + Gd[(i + 1) * GN + j] * a) * (1 - b) + (Gd[i * GN + j + 1] * (1 - a) + Gd[(i + 1) * GN + j + 1] * a) * b; };
            for (const o of W.dump.children) {
              if (!o.isMesh) continue;
              if (o.material !== W.MAT.ash) { if (o.userData.y0 == null) o.userData.y0 = o.position.y; o.position.y = o.userData.y0 + dG(o.position.x, o.position.z); continue; }   // הסלעים
              const P = o.geometry.attributes.position; if (!o.userData.yy) { o.userData.yy = new Float32Array(P.count); for (let i = 0; i < P.count; i++) o.userData.yy[i] = P.getY(i); }
              for (let i = 0; i < P.count; i++) P.setY(i, o.userData.yy[i] + dG(o.position.x + P.getX(i), o.position.z + P.getZ(i)));
              P.needsUpdate = true; o.geometry.computeVertexNormals(); o.geometry.computeBoundingSphere(); o.geometry.boundingBox = null;
            } }
          const BG = W.dumpBG || (W.dumpBG = ctx2.scene.getObjectByName("beitHadeshen"));
          if (BG) { if (W.dump.visible) { if (BG.userData.vis0 == null) { BG.userData.vis0 = BG.visible; BG.visible = false; } } else if (BG.userData.vis0 != null) { BG.visible = BG.userData.vis0; BG.userData.vis0 = null; } } } }
      const T = SH.tapuach;
      if (T && T.heap) { const h = T.heap; if (!h.userData.s0) h.userData.s0 = h.scale.clone(); const s0 = h.userData.s0; h.scale.set(s0.x * Math.sqrt(N.tap), s0.y * N.tap, s0.z * Math.sqrt(N.tap)); }
      const g = SH.goldenAltar;
      if (g) {
        // KETORET_702 (ember.js): coals - כמה מן הגחלים כבר על המזבח, flat - צבורות או מרודדות, pow - כמה מן הקטורת כבר פזורה (בלי ערך: לפי העשן)
        if (g.coals) { g.coals.visible = N.coals > 0.01; if (g.ketoret) g.ketoret.set(N.pow != null ? N.pow : N.smoke, N.flat, N.coals, 1); }
        for (const m of g.smoke || []) {
          const k = Math.max(0.02, N.smoke), ht = m.geometry.parameters ? m.geometry.parameters.height : 0;
          m.visible = N.smoke > 0.02;
          m.scale.y = k;
          m.position.y = g.top + 0.05 + ht * k / 2;
        }
        ketoretFx();   // KETORET_702
        const ag = W.props.ashGold;
        if (N.ashGold > 0.02) { Object.assign(ag.st, { vis: true, fig: null, x: g.x, y: g.top + 0.01, z: g.z - 0.13 }); ag.o.scale.setScalar(Math.max(0.05, N.ashGold)); } else ag.st.vis = false;
      }
      for (const k of ["ne", "sw", "ys"]) for (const m of W.blood[k]) {   // BLOOD_THROW_A2: a stain shows when the blood reaches it, and grows
        const v = N.blood[k], kd = m.userData.kind, a = kd === "drip" ? clamp((v - 0.55) / 0.4, 0, 1) : kd === "pool" ? clamp((v - 0.12) / 0.5, 0, 1) : clamp((v - 0.32) / 0.25, 0, 1);
        m.visible = a > 0.01; m.material.opacity = 0.95 * a;
        const sc = kd === "drip" ? 1 : 0.55 + 0.45 * smooth(a); m.scale.set(sc, kd === "drip" ? 0.4 + 0.6 * smooth(a) : sc, sc);
        if (kd === "drip") m.position.y = F + 1.0 - 0.45 * m.scale.y;
      }
      W.props.machtaS.o.userData.coals.visible = N.coalsS > 0.5;
      W.props.machtaG.o.userData.coals.visible = N.coalsG > 0.5;
      { const q = W.props.teni.o.userData.ash, k = clamp(N.teniAsh, 0, 1); q.visible = k > 0.03; q.scale.set(0.74 + 0.26 * k, 0.6 + 0.4 * k, 0.74 + 0.26 * k); q.position.y = 0.07 + 0.21 * k; }   // DISHUN_HANDS_702: עולה עם כל חפינה
      if (SH.mokedSlab && fnc(SH.mokedSlab.pose)) SH.mokedSlab.pose(N.slab, N.slabKeys > 0.5);   // KEY_SLAB_211
      W.props.kaf.o.userData.lid.visible = N.kafLid > 0.5;
      W.props.mizrak.o.userData.blood.visible = N.mizrak > 0.5;
      W.props.torch1.o.userData.light.intensity = N.torches[0] ? 26 : 0;
      W.props.torch2.o.userData.light.intensity = N.torches[1] ? 26 : 0;
      const m = SH.menorah;
      if (m && m.lampK) for (let i = 0; i < 7; i++) m.lampK[i] = clamp(N.lamps[i], 0, 1);
      if (SH.greatGate && fnc(SH.greatGate.pose)) { try { SH.greatGate.pose(N.gate); } catch (_) {} }
      chelGate(N.chelG);   // CHEL_GATE_215
      if (SH.mukhni && fnc(SH.mukhni.pose)) { try { SH.mukhni.pose(TM.solo ? 0 : (SH.mukhni.END || 5.6) * N.mukhni, null); } catch (_) {} }   // KIDD_SOLO_UP_441 (the scan of 4.5.0): in the kiddush's own demonstration the laver stands up on its base, the well covered - it was left sunk in the well (the night's state), and the lid off
      {   // KIYOR_A2: 1 - the west spout (the winner), 12 - all twelve; built again when the laver's size changed
        const sz = SH.kiyorSize ? SH.kiyorSize.mode : "", want = N.kidWater >= 12 ? "all" : N.kidWater === 4 ? "four" : N.kidWater > 0 ? "one" : "";
        if (want && (!W.kidWater || W.kidWater.userData.k !== want + sz)) {
          if (W.kidWater) {
            W.group.remove(W.kidWater);
            // KID.water owns these geometries and its one shared-within-the-group material. Removing the group alone
            // leaves their renderer allocations alive after every one/all-spout or laver-size change.
            const materials = new Set();
            W.kidWater.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); materials.add(o.material); } });
            for (const material of materials) material.dispose();
          }
          try { W.kidWater = KID.water(want === "all" ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] : want === "four" ? BRO_SP : [6], want === "four" ? B4 : null); W.kidWater.userData.k = want + sz; } catch (_) { W.kidWater = null; }   // KID_WATER_FIG_700
        }
        if (W.kidWater) { W.kidWater.visible = !!want; if (want) KID.waterAt(W.kidWater); }   // KIDDUSH_WATER_A2
      }
      const now = performance.now();
      // BARKAI_ROOF_701: שלב שצריך את גגות הלשכות במקומם (הרואה עומד על גג לשכת הגזית) סוגר את מה שההדגמה פתחה - בעצמו ולכל משכו: הפתיחה
      // של שלב קודם נשארת בתוקף גם בשלבים שאחריו (כל שלב שעבר מחושב שוב בסופו), והשעון של הפתיחה אינו סוגר בזמן ההדגמה (המצגת מחזיקה כל
      // פתיחה עד סוף השקף: shared/90-entry.js, __autoHold). לשכות שהמשתמש פתח בעצמו (בלי שעון) נשארות פתוחות. בשלב שאחריו הן נפתחות שוב
      if (N.noSanh > 0.5 && fnc(SH.sanhedrinRest)) SH.sanhedrinRest(1500);   // SANH_HOUR_800
      if (N.roofsShut) {
        try {
          const id = "crt-lishkot-roofs", b = (SH.modelButtons || []).find((q) => q && q.id === id), TT = SH.__pillT;
          if (b && b.get() && TT && TT[id]) { if (TT[id] > 0) clearTimeout(TT[id]); TT[id] = 0; b.set(false); }
          roofAt = 0;
        } catch (_) {}
      } else if (N.roofs && fnc(SH.openFor) && now - roofAt > 2500) { roofAt = now; try { SH.openFor("crt-lishkot-roofs", 6000); } catch (_) {} }
    };
    // the night (0), the first light (1: "האיר פני כל המזרח"), sunrise (2), the morning (3): the sun from the east, the sky, the lights,
    // the fog, the environment. The light comes with "ברקאי" and grows to the end, whichever the order (skyAt)
    const SKYC = { night: new Color(0x070b16), fogN: new Color(0x0a0f1c), fog: new Color(), dir: new Vector3() };
    let saved = null;
    const applySky = (s) => {
      const K = SH.sky;
      // TEFILLIN_A2 (the user's decision 67: "חוץ מבתחילת הבוקר לפני שעלה עמוד השחר"): the tefillin from the dawn ("alot", s 0.6) on
      // TEF_S2 (fix-s2, 23.11.2026 - the coordinator's word on the user's decision 67: no tefillin on anyone by night, until "ברקאי"):
      // until the east is lit at "ברקאי" (skyAt: 2.0 at 7.4 s of that stage, the call at 7.8 s) - until now from the first grey (0.6)
      if (SH.tefOff) { if (TM.active && s < 2.0) SH.tefOff.add("tamid"); else SH.tefOff.delete("tamid"); }
      if (!K || !saved) return;
      // TAMID_NIGHT_207: the lotteries' night (55-payis.js NIGHT) - the phase by the demonstration's clock of the sky
      const NK = SH.nightKit;
      if (NK && saved.night) {
        const ph = s < 0.6 ? ["night", "alot", s / 0.6] : s < 1.2 ? ["alot", "barkai", (s - 0.6) / 0.6] : s < 2 ? ["barkai", "heir", (s - 1.2) / 0.8] : ["heir", "morning", Math.min(1, s - 2)];
        NK.set(ph[0], ph[1], ph[2]);
        K.sky.visible = true;
        ctx2.scene.background = saved.bg;
        return;
      }
      const day = clamp(s / 3, 0, 1), dark = 1 - smooth(clamp(s / 2.2, 0, 1));   // dark: 1 in the night, 0 from the sunrise
      const el = s < 1 ? -14 + 10 * s : s < 2 ? -4 + 9 * (s - 1) : 5 + 17 * (s - 2);   // degrees: -14 .. -4 .. 5 .. 22
      const az = MathUtils.degToRad(s < 2 ? 92 : lerp(92, 112, s - 2));
      const dir = SKYC.dir.setFromSphericalCoords(1, MathUtils.degToRad(90 - el), az);
      K.sky.material.uniforms.sunPosition.value.copy(dir);
      K.sky.visible = s > 0.6;
      ctx2.scene.background = s > 0.6 ? saved.bg : SKYC.night;
      K.sun.position.copy(dir).multiplyScalar(700);
      // the night is a dim blue light (model choice: enough to see the figures by), and the torches, the hearth and the pyres
      const sk = clamp((el + 2) / 24, 0, 1);
      K.sun.intensity = K.sunInt * lerp(0.28, 1, Math.max(sk, 1 - dark));
      K.sun.color.setRGB(lerp(0.55, 1, sk), lerp(0.66, 0.93, sk), lerp(1, 0.8, sk));
      K.hemi.intensity = K.hemiInt * lerp(1.15, 0.72, dark);   // LIGHT_UP_420 (the user 24.11.2026: "צריך קצת יותר תאורה"): 1 .. 0.5 until now
      ctx2.renderer.toneMappingExposure = K.exposure * lerp(1.1, 0.78, dark);   // LIGHT_UP_420: 1 .. 0.6 until now
      ctx2.scene.environment = K.env; ctx2.scene.environmentIntensity = 1;   // ENV_FADE_500: שמיים משלה, ואור הסביבה במלואו (כעד עכשיו)
      if (ctx2.scene.fog) ctx2.scene.fog.color.copy(SKYC.fogN).lerp(SKYC.fog.setHex(K.fogColor), day);
    };
    // DEMO_HOUR_487 (the user, 8.12.2026 00:29: "תוסיף שעון לפי שלב"): the hour of each stage - the hours of the day's and the night's
    // events ("יום ולילה", 70-ui.js DN_EVENTS: the appointee 4:15, the ashes 4:30, Barkai 5:20, the great gate 5:40; the Shema at sunrise,
    // 6:00 - as the sky above, skyAt) where the order has those stages, the first stage at 3:30 and the last at 6:45; the stages between
    // them evenly, and the clock goes on through each stage. All model choices (twelve even hours a day, sunrise at 6)
    const HOUR_ANCHOR = { lot1: 4.25, terumah: 4.5, barkai: 5 + 20 / 60, gate: 5 + 40 / 60, shema: 6 };
    const hourAt = (list, i, sec) => {
      const pts = [];   // [index, hour]
      pts.push([0, 3.5]);
      list.forEach((id, k) => { if (HOUR_ANCHOR[id] != null && k > 0 && k < list.length - 1) pts.push([k, HOUR_ANCHOR[id]]); });
      pts.push([list.length - 1, 6.75]);
      pts.sort((a, b) => a[0] - b[0]);
      const st = DATA.stages[list[i]] || { dur: 1 }, u = clamp(sec / Math.max(1, durOf(st)), 0, 1), x = i + u;
      for (let k = 0; k + 1 < pts.length; k++) {
        const [a, ha] = pts[k], [b, hb] = pts[k + 1];
        const last = k + 2 === pts.length;
        if (x >= a && (x <= b || last)) return b > a ? ha + (hb - ha) * Math.min(1, (x - a) / (b - a)) : ha;
      }
      return 6.75;
    };
    const skyAt = (list, i, sec) => {
      if (TM.solo) return 3.0;   // KIDD_DAY_441 (the user 25.11.2026: "קידוש ידיים ורגלים - כהדגמה נפרדת חייב להיות באור יום ממש וללא העלאת המכונני"): the kiddush's own run in full day
      const kB = list.indexOf("barkai");
      if (kB < 0 || i < kB) return 0;
      const st = DATA.stages[list[i]], u = clamp(sec / Math.max(1, durOf(st)), 0, 1);
      // BARKAI_LIGHT_306 (a report sent on to the user: "כשהרואה אומר ברקאי לא רואים את האור"): the east lights while the watcher goes
      // up and looks - the night kit's "heir", whose glow is the first seen in the east, by 7.4 s (his call, 7.8 s: "אם הגיע, הרואה
      // אומר, ברקאי", Tamid 3:2) - and a little more by 11.8 s ("האיר פני כל המזרח", 12 s), the sun still under the horizon
      // ("קודם שתעלה החמה", the Rambam, Temidin 1:2). The next stages: the dawn to the stage of the Shema (the sun at the horizon by
      // its end), then the morning. Until 2.0.14 the light began at 2 s and was only at "barkai" (still dark) at 14 s. Model choices
      if (i === kB) return sec < 7.4 ? 2.0 * smooth(clamp((sec - 1.4) / 6.0, 0, 1)) : 2.0 + 0.08 * smooth(clamp((sec - 7.4) / 4.4, 0, 1));
      const n = list.length - 1 - kB, kS = list.indexOf("shema");
      const v = (k) => kS > kB + 1 && kS < list.length - 1 ? (k <= kS ? lerp(2.08, 2.18, (k - kB) / (kS - kB)) : lerp(2.18, 3.0, (k - kS) / (list.length - 1 - kS))) : lerp(2.08, 3.0, (k - kB) / Math.max(1, n));
      return lerp(v(i - 1 >= kB ? i - 1 : kB), v(i), u);
    };
    const enterWorld = () => {
      const K = SH.sky, lg = ctx2.scene.getObjectByName("labels");
      // the model's labels are put aside while the demonstration runs (its own tags name the priests); they come back at its end
      saved = { bg: ctx2.scene.background, sunCol: K ? K.sun.color.clone() : null, labels: lg ? lg.visible : null };
      { const NK = SH.nightKit; saved.night = !TM.solo && !!(NK && NK.begin()); }   // TAMID_NIGHT_207 (KIDD_DAY_441: not in the kiddush's own run)
      if (lg) lg.visible = false;
      if (fnc(SH.stopDemos)) { try { SH.stopDemos("tamid-demo"); } catch (_) {} }   // (TAMID_STOP_209: the others, not itself)
      // SLAUGHTER_HOLD_211: the priests' ways cross the slaughter place as it stands in the usual layout (two rows of pillars, the
      // tables south of them) - the Ra'avyah's row and the Gra's (40-altar.js, SLAUGHTER_SPLIT_211) stand across those ways. While
      // the demonstration runs the usual layout is shown; the viewer's choice comes back at its end
      { const SL = SH.slaughterLayout; saved.slaughter = SL && (SL.current === "raavyah" || SL.current === "gra") ? SL.current : null; if (saved.slaughter) SL.set("bartenura"); }
      { const AL = ctx2.layers && ctx2.layers.altar28; saved.altar28 = !!(AL && AL.visible); if (AL) AL.visible = false; }   // MEAS_OFF_420 (the user 24.11.2026: "לכבות את הצבע הצף על המזבח המראה את המידות שלו")
      applyLampRot();
      floorCache.clear();
      W.paths.clear();
      W.routes.clear();
      lastI = -1;
    };
    // DEMO_WARM_700 (יוני, 21.12.2026 00:20: ״עבודת בוקר עדיין נתקע ממש״): מדידה עם ציור (בלי ציור החישובים כבר קלים - CHY_CACHE_700) הראתה
    // שההדגמה עוצרת כדי להדר תוכניות צל (shader programs): בשקופית הראשונה 92 חדשות, בשקופית ״שתי כתות עם אבוקות״ 39, ועוד בודדות. הסיבה:
    // מספר מקורות האור הנקודתיים שבסצנה משתנה - האבוקות, הפנסים, הכסות הבוערת והאור שעל הכיור נדלקים ונכבים עם הקבוצות שלהם, ואורות
    // האש של הלילה (90-entry.js) נכנסים ויוצאים - ו־three.js מהדר מחדש את כל החומרים המוארים בכל מספר חדש של אורות (במחשב עם Windows -
    // עשרות אלפיות שנייה לכל תוכנית, כלומר שניות ארוכות של עצירה). עכשיו, כל זמן שההדגמה רצה, מספר האורות קבוע: לכל אור של ההדגמה
    // ״אור ממלא מקום״ בקבוצה שתמיד גלויה (הוא מקבל את מקומו, צבעו ועוצמתו - 0 כשהאור עצמו מוסתר), ואורות האש נשארים בסצנה גם ביום
    // (בעוצמה 0; daytime.fires.hold). ובתחילת ההדגמה כל התוכניות מהודרות מראש, במקביל (SH.warmShaders) - המצגת ממתינה להן, והציור
    // עומד, עם ההודעה ״מכין את ההדגמה…״; בפעם השנייה הן כבר מוכנות
    const RIG = { g: null, pairs: [], on: false, warmAt: 0 };
    const rigSync = () => {
      if (!RIG.on) return;
      for (const [o, p] of RIG.pairs) {
        let on = W.group.visible;
        for (let q = o.parent; on && q; q = q.parent) { if (q.visible === false) on = false; if (q === ctx2.scene) break; }
        if (on && o.parent) { o.parent.updateWorldMatrix(true, false); p.position.copy(o.position).applyMatrix4(o.parent.matrixWorld); }
        p.color.copy(o.color); p.distance = o.distance; p.decay = o.decay; p.intensity = on ? o.intensity : 0;
      }
    };
    const rigOn = () => {
      if (!RIG.g) {
        RIG.g = new Group(); RIG.g.name = "tm-tamidRig"; RIG.g.userData.noPick = true;
        W.group.traverse((o) => { if (o.isPointLight) { const p = new PointLight(o.color.getHex(), 0, o.distance, o.decay); p.castShadow = false; p.userData.noPick = true; RIG.g.add(p); RIG.pairs.push([o, p]); } });
      }
      RIG.on = true;
      for (const [o] of RIG.pairs) o.visible = false;   // (the original itself never counts while the demonstration runs)
      if (!RIG.g.parent) ctx2.scene.add(RIG.g);
      rigSync();
      try { const DT = SH.daytime; if (DT && DT.fires && fnc(DT.fires.hold)) DT.fires.hold(true); } catch (_) {}
    };
    const rigOff = () => {
      RIG.on = false;
      if (RIG.g && RIG.g.parent) RIG.g.parent.remove(RIG.g);
      for (const [o] of RIG.pairs) o.visible = true;
      try { const DT = SH.daytime; if (DT && DT.fires && fnc(DT.fires.hold)) DT.fires.hold(false); } catch (_) {}
    };
    if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => { if (TM.active && RIG.on) rigSync(); });
    const warmDemo = () => {
      if (!fnc(SH.warmShaders)) return;
      const T = SH.tour, toast = document.getElementById("toast"), t0 = performance.now();
      let held = false;
      try { const st = T && fnc(T.state) ? T.state() : null; if (st && st.running && !st.paused && fnc(T.pause)) { T.pause(true); held = true; } } catch (_) {}
      if (toast) { toast.textContent = "מכין את ההדגמה…"; toast.classList.add("show"); }
      SH.renderHoldUntil = performance.now() + 30000;
      const done = () => {
        SH.renderHoldUntil = 0;
        if (toast && toast.textContent === "מכין את ההדגמה…") toast.classList.remove("show");
        if (held) { try { if (TM.active && fnc(T.pause)) T.pause(false); } catch (_) {} }
        RIG.warmAt = performance.now() - t0;
      };
      // WARM_HI_700: הראש הקרוב (השיער הדק, העיניים - shared/frag/priest-kit.js headOn) נבנה רק כשהעין מתקרבת לדמות, ולכן חומריו לא היו
      // בסצנה בשעת ההכנה, ונבנו בשקופית הראשונה (ארבע הכנות חדשות במדידה). כאן: ראש קרוב אחד נבנה עכשיו (LOD.update מול מצלמה שבמקומו),
      // וההכנה מכינה גם אותו; שאר הראשים הקרובים - באותם חומרים
      try {
        let one = null; W.group.traverse((o) => { if (!one && o.isLOD && o.update !== LOD.prototype.update) one = o; });
        if (one) { const cm = new PerspectiveCamera(); one.getWorldPosition(cm.position); cm.updateMatrixWorld(true); one.update(cm); }
      } catch (_) {}
      let p = null;
      try { p = SH.warmShaders({ hi: RIG.pairs.length > 0 }); } catch (_) { p = null; }   // PERF_800: גם המדרגה הגבוהה של האורות (האבוקות והפנסים)
      if (p && fnc(p.then)) p.then(done, done); else done();
    };
    const leaveWorld = () => {
      SH.menorahBy = null;   // LAMP_GLARE_702
      rigOff();   // DEMO_WARM_700
      W.group.visible = false;
      if (SH.tefOff) SH.tefOff.delete("tamid");   // TEFILLIN_A2
      stopSounds();
      if (saved && saved.slaughter && SH.slaughterLayout) { SH.slaughterLayout.set(saved.slaughter); saved.slaughter = null; }   // SLAUGHTER_HOLD_211
      if (saved && saved.altar28) { const AL = ctx2.layers && ctx2.layers.altar28; if (AL) AL.visible = true; saved.altar28 = false; }   // MEAS_OFF_420
      if (saved && saved.night && SH.nightKit) SH.nightKit.end();   // TAMID_NIGHT_207 (the lines below give the day back as well)
      const K = SH.sky;
      if (K) {
        K.sky.material.uniforms.sunPosition.value.copy(K.sunDir);
        K.sky.visible = true;
        K.sun.position.copy(K.sunDir).multiplyScalar(700);
        K.sun.intensity = K.sunInt;
        if (saved && saved.sunCol) K.sun.color.copy(saved.sunCol);
        K.hemi.intensity = K.hemiInt;
        ctx2.renderer.toneMappingExposure = K.exposure;
        ctx2.scene.environment = K.env; ctx2.scene.environmentIntensity = 1;   // ENV_FADE_500: שמיים משלה, ואור הסביבה במלואו (כעד עכשיו)
        if (ctx2.scene.fog) ctx2.scene.fog.color.setHex(K.fogColor);
      }
      ctx2.scene.background = saved ? saved.bg : null;
      { const lg = ctx2.scene.getObjectByName("labels"); if (lg && saved && saved.labels != null) lg.visible = saved.labels; }
      const m = SH.menorah;
      if (m && fnc(m.reset)) m.reset();
      if (SH.mokedSlab && fnc(SH.mokedSlab.pose)) SH.mokedSlab.pose(0, true);   // KEY_SLAB_211: the tablet in its place, the keys under it
      { const BG = W.dumpBG; if (BG && BG.userData.vis0 != null) { BG.visible = BG.userData.vis0; BG.userData.vis0 = null; } }   // DUMP_BACK_701 (24.12.2026): בית הדשן של המודל, שמוסתר בזמן הוצאת הדשן, חוזר מיד בסופה. עד כאן חזר רק כשהתחילה הדגמה אחרת של הקרבנות
      const T = SH.tapuach;
      if (T && T.heap && T.heap.userData.s0) T.heap.scale.copy(T.heap.userData.s0);
      const g = SH.goldenAltar;
      if (g) { if (g.coals) { g.coals.visible = true; if (g.ketoret) g.ketoret.set(1, 1, 1, 1); } for (const s of g.smoke || []) { s.visible = true; s.scale.y = 1; s.position.y = g.top + 0.05 + (s.geometry.parameters ? s.geometry.parameters.height / 2 : 0); } }
      for (const o of W.modelGez) o.visible = true;
      if (SH.altarNight && fnc(SH.altarNight.set)) SH.altarNight.set(0);   // NIGHT_COALS_304: the model's own pyres again
      chelGate(-1);   // CHEL_GATE_215: the leaves as they were
      if (SH.greatGate && fnc(SH.greatGate.pose)) { try { SH.greatGate.pose(1); } catch (_) {} }
      if (SH.mukhni && fnc(SH.mukhni.stop)) { try { SH.mukhni.stop(); } catch (_) {} }
      saved = null;
      TM.stage = -1;
    };
    // CHEL_GATE_215: the gate of Beit HaMoked to the chel (10-core.js doors, tagged userData.tmDoors; it stands ajar in the model) -
    // "הממונה בא ודופק עליהם, והם פתחו לו" (Tamid 1:2): from the knock its leaves open out to the chel (half a radian - the landing
    // before it is 2.3 amot deep), so that the officer walks in through the doorway and not through the leaves (found 16.11.2026: he passed between
    // two leaves ajar, 0.4 amah apart). At the demo's end the leaves are as they were.
    const CG = { o: null, r0: null, cur: null };
    const chelGate = (u) => {
      if (u < 0) { if (CG.o && CG.r0) { CG.o.children[0].rotation.y = CG.r0[0]; CG.o.children[1].rotation.y = CG.r0[1]; } CG.o = CG.r0 = CG.cur = null; return; }
      if (!CG.o) {
        if (SH.nightGates) SH.nightGates.release();   // GATES_HOUR_487: the hour's shut gates open before their places are saved
        // MOKED_SHOWN_700: השער שבצפון - בפני הבית החדשים (MOKED_NORTH_503: ZN + 0.5; עד כאן [-18, -77], מקומו הישן, ולא נמצא - והשער לא נפתח),
        // כפי שהוא מוצג
        const P0 = SH.mokedGates && SH.mokedGates.mode === "adjacent" ? MKP([-2.5, -73.3]) : MKP([-18, (SH.mokedNorth != null ? SH.mokedNorth : -87.5) + 0.5]);
        let best = null, bd = 2.5;
        const v = new Vector3();
        ctx2.scene.traverse((o) => {
          if (!o.userData || !o.userData.tmDoors || o.children.length < 2) return;
          let q = o, vis = true;
          while (q && vis) { vis = q.visible; q = q.parent; }
          if (!vis) return;
          o.getWorldPosition(v);
          const d = Math.hypot(v.x - P0[0], v.z - P0[1]);
          if (d < bd) { bd = d; best = o; }
        });
        if (!best) return;
        CG.o = best; CG.r0 = [best.children[0].rotation.y, best.children[1].rotation.y];
      }
      if (u === CG.cur) return;
      CG.cur = u;
      if (u <= 0) { CG.o.children[0].rotation.y = CG.r0[0]; CG.o.children[1].rotation.y = CG.r0[1]; return; }
      // half a radian: the leaves open out over the landing before the gate (it is 2.3 deep) and leave 1.6 amot between them
      const inw = CG.o.userData.tmDoors.inward || 1, a = 0.5, k = Math.min(1, u);
      CG.o.children[0].rotation.y = lerp(CG.r0[0], -a * inw, k);
      CG.o.children[1].rotation.y = lerp(CG.r0[1], Math.PI + a * inw, k);
    };
    // FOLLOW_420 (the user 24.11.2026: "צבר את הגחלים המצלמה לא עוקבת - כך כל חלק המזבח, גחלים, גזרי עצים וכו'"; "אברים לכבש - מצלמה
    // לא עוקבת"; "כל עבודת הבוקר צריך בדיקת מעקב מצלמה"): a stage without a moving eye of its own (CAMK) - until now its slide's one view
    // the whole stage - follows the one who works: the figure that moved last (it stays with him while he stands and works, and passes
    // to another only when that one moves on), seen from the side of the stage's own view, at its height, nearer (10-18 amot), the eye
    // gliding after him. A line from the eye to him through a wall raises the eye. A jump of the clock (a seek) puts it there at once
    // (the stages on the altar and the ramp and about them; indoors - the hearth, the hewn stone's hall, the heichal - the stage's own view stays:
    // there a following eye stands in the walls)
    const FOLLOW_ON = new Set(["terumah", "tapuach", "maarachah", "maarachah2", "gezirin", "evarim", "melach", "haalaah", "mincha", "magrefa"]);
    const FOL = { key: "", last: {}, actor: null, still: 0, cam: new Vector3(), tg: new Vector3(), sec: 0, el: 0, chk: 0, blocked: false };
    const fv = new Vector3(), fw = new Vector3(), fq = new Vector3();
    // LEV_COME_702 (סריקת ההדגמות, C-031): מן הכתובית ״ובן לוי שהוא שומע את קולה״ - שני מבטים אל הלויים: ממערב, מצפון למזבח, כשהם נכנסים בשער ניקנור אל הדוכן; ואחר כך משער ניקנור, אל
    // פניהם ואל הצוערים שלפניהם (עד כאן ישר מלמעלה: ראשים ותווית). [מתי, עין, יעד, עין בסוף, יעד בסוף, עד מתי]; בחירת מודל
    const FOL_CUT = { evarim: [[17.3, [41.15, 34.49, 39.97], [49.26, 21.8, 35.92], [41.64, 33.68, 39.67], [49.24, 21.8, 35.87], 26, 1]],   // NUM_TAGS_800: כל התשעה על הכבש, עם המספר והשם
      maarachah: [[9.2, [73, 34.4, 17], [62.6, 26, 0.6], [71.5, 33.6, 18.5], [62.2, 26.4, 2.4], 26, 1]], magrefa: [[9.9, [74.5, 24.4, -13.8], [88, 16.2, -7], [75.6, 22.8, -10.6], [87, 15.9, -4.5], 14.3], [14.3, [92.9, 19.6, -0.8], [84.4, 15.3, 3.4], [92.9, 19, 0.6], [84.6, 15.2, 5], 17]] };
    const followCam = (id, o, sec) => {
      { const c7 = (FOL_CUT[id] || []).filter((c) => sec >= c[0]).pop();
        if (c7) { const u = smooth(clamp((sec - c7[0]) / (c7[5] - c7[0]), 0, 1)), wp7 = (q) => { if (!c7[6]) return WARP.p(q); const w = A(q[0], q[2]); return [w[0], q[1], w[1]]; }, p7 = wp7(c7[1].map((v, i) => lerp(v, c7[3][i], u))), t7 = wp7(c7[2].map((v, i) => lerp(v, c7[4][i], u)));   // c7[6] - במסגרת המזבח
          ctx2.camera.position.set(p7[0], p7[1], p7[2]); ctx2.controls.target.set(t7[0], t7[1], t7[2]); ctx2.camera.lookAt(t7[0], t7[1], t7[2]); FOL.key = ""; return; } }
      const key = id + "|" + o;
      let jump = Math.abs(sec - FOL.sec) > 0.9;
      const dts = Math.max(0, Math.min(0.5, sec - FOL.sec));   // FOLLOW_TAG_420: the glide by the stage's own time (not by frames - at 0.1 s a step the eye trailed 13 amot behind him round the altar)
      if (FOL.key !== key) { FOL.key = key; FOL.last = {}; FOL.actor = null; FOL.still = 0; FOL.cam.copy(ctx2.camera.position); FOL.tg.copy(ctx2.controls.target); FOL.el = 0; FOL.chk = 0; FOL.blocked = false; jump = false; }
      FOL.sec = sec;
      let best = null, bd = 0.012;
      for (const k in W.figs) {
        const f = W.figs[k], st = f.st;
        if (!st || !st.vis || !f.g) { delete FOL.last[k]; continue; }
        const L = FOL.last[k], q = f.g.getWorldPosition(fq);   // (world: the figures' group moves with the altar's place)
        if (L && !jump) { const d = Math.hypot(q.x - L[0], q.z - L[2]) + Math.abs(q.y - L[1]) * 0.5; if (d > bd) { bd = d; best = k; } }
        FOL.last[k] = [q.x, q.y, q.z];
      }
      // FOLLOW_TAG_420 (the sweep: in "תרומת הדשן" the eye left the priest raking on the altar for two others walking in the court): the one
      // whose caption is shown now is the one the stage is about - he is followed while it is shown (of several with captions, the one
      // that moved last); without a caption, as before, the one that moved last
      const tagged = [];
      for (const k in W.figs) { const f = W.figs[k]; if (f.st && f.st.vis && f.st.tag && f.g) tagged.push(k); }
      if (tagged.length === 1) { FOL.actor = tagged[0]; FOL.still = 0; }
      else {
        const pool = tagged.length > 1 ? tagged : null;
        const cur = FOL.actor && W.figs[FOL.actor] && W.figs[FOL.actor].st.vis && (!pool || pool.includes(FOL.actor)) ? FOL.actor : null;
        const best2 = pool && best && !pool.includes(best) ? null : best;
        if (best2 === cur) FOL.still = 0; else if (cur) FOL.still++;
        if (!cur || (best2 && FOL.still > 20)) { if (best2) { FOL.actor = best2; FOL.still = 0; } else if (!cur && pool) { FOL.actor = pool[0]; FOL.still = 0; } }
      }
      if (!FOL.actor || !W.figs[FOL.actor] || !W.figs[FOL.actor].st.vis) return;
      const v = VIEW[id] ? VIEW[id](o) : null;
      if (!v || !v[0] || !v[1]) return;
      const g = W.figs[FOL.actor].g.getWorldPosition(fq);
      let hx = v[0][0] - v[1][0], hz = v[0][2] - v[1][2], hl = Math.hypot(hx, hz);
      if (hl < 1e-3) { hx = 0; hz = 1; hl = 1; }
      hx /= hl; hz /= hl;
      const full = Math.hypot(hl, v[0][1] - v[1][1]);
      const D = Math.max(8, Math.min(12.5, full * 0.4));   // FOLLOW_TAG_420: nearer (10-18 showed him small)
      const el0 = Math.max(0.35, Math.min(0.95, Math.atan2(v[0][1] - v[1][1], hl)));
      fw.set(g.x, g.y + 1.6, g.z);
      const put = (e) => fv.set(fw.x + hx * Math.cos(e) * D, fw.y + Math.sin(e) * D, fw.z + hz * Math.cos(e) * D);
      put(Math.min(1.25, el0 + FOL.el));
      if (--FOL.chk <= 0 && fnc(TM.qaClear)) {   // every few frames: a wall between - higher at once (up to nearly over him); nothing free - the stage's own view
        FOL.chk = 6;
        // PAN_TOS_701: בכבשים של התוספות הכהן והמחתה נמוכים מן הכבש השלישי, שעומד בינם לבין העין; כשהחזה נראה - חציו התחתון והמחתה עדיין מוסתרים. לכן בזמן שהוא
        // נוטל את המחתה (שנייה 3.7 עד 5) העין עולה עד שגם רגליו, וגם המקום שלפניו, נראים; ואם אין גובה כזה - כמו תמיד, לפי החזה
        const y7 = W.figs[FOL.actor].st.yaw || 0, low = id === "terumah" && sec > 3.7 && sec < 5 && SH.ramps && SH.ramps.tosafot ? [[g.x, g.y + 0.3, g.z], [g.x + Math.sin(y7) * 1.3, g.y + 0.25, g.z + Math.cos(y7) * 1.3]] : [];
        const free = (all) => { try { return !TM.qaClear(fv.toArray(), fw.toArray()) && !(all && low.some((P) => TM.qaClear(fv.toArray(), P))); } catch (_) { return true; } };   // (qaClear: null when the line is free)
        const L7 = low.length > 0;
        if (free(L7)) { if (FOL.el > 0) { const e2 = Math.max(0, FOL.el - 0.05); put(Math.min(1.25, el0 + e2)); if (free(L7)) FOL.el = e2; else put(Math.min(1.25, el0 + FOL.el)); } FOL.blocked = false; }
        else {
          let found = false;
          if (L7) { for (let e = FOL.el + 0.25; e <= 1.2 && !found; e += 0.25) { put(Math.min(1.25, el0 + e)); if (free(true)) { FOL.el = e; found = true; } } if (!found) { put(Math.min(1.25, el0 + FOL.el)); found = free(false); } }
          for (let e = FOL.el + 0.25; e <= 1.2 && !found; e += 0.25) { put(Math.min(1.25, el0 + e)); if (free(false)) { FOL.el = e; found = true; } }
          FOL.blocked = !found;
        }
      }
      if (FOL.blocked) { fv.set(v[0][0], v[0][1], v[0][2]); fw.set(v[1][0], v[1][1], v[1][2]); WARP.v(fv); WARP.v(fw); }   // WARP_487: the stage's view as shown
      const k = jump ? 1 : 1 - Math.exp(-dts / 0.3);
      FOL.tg.lerp(fw, k); FOL.cam.lerp(fv, k);
      ctx2.camera.position.copy(FOL.cam);
      ctx2.controls.target.copy(FOL.tg);
      ctx2.camera.lookAt(FOL.tg);
    };
    // ---------------------------------------------------------------- the clock
    let lastI = -1, lastSec = 0, lastO = "";
    const play = (o, i, sec) => {
      const list = TM.list(o);
      i = clamp(i | 0, 0, list.length - 1);
      const d = altDz(), top = TOP0 + topLift();
      if (d !== D || top !== TOP) { D = d; TOP = top; floorCache.clear(); W.paths.clear(); W.routes.clear(); }
      // SLOPE_FLOOR_700 (יוני, 21.12.2026 00:29: ״למה הוא מרחף? ברגע שמורידים את שיפוע ההיכל אז כל הכהנים מרחפים״): גם רצפת ההיכל
      // (משופעת לרש״י או שטוחה - SH.floorSlope), רובדי האבן בבית המוקד (SH.rovdin) והגבהת עזרת ישראל (SH.israelLift) מזיזים את הרצפה
      // שהכהנים הולכים עליה - עד עכשיו לא היו ברשימה, וגובה הרצפה שנשמר (floorCache) והדרכים שחושבו (W.paths, W.routes) נשארו מן
      // הקריאה הקודמת: אחרי הורדת השיפוע הכהנים הלכו בגובה הרצפה המשופעת, באוויר
      { const IL = fnc(SH.israelLift) ? SH.israelLift() : 0;
        const kk = ((KLAY() || {}).key || "") + "|" + (SH.ulamSteps && SH.ulamSteps.mode) + "|" + (SH.otem && SH.otem.mode) + "|" + (SH.floorSlope && SH.floorSlope.current) + "|" + (SH.rovdin && SH.rovdin.mode) + "|" + (+IL || 0).toFixed(3) + "|" + (isYose() ? "y" : "") + "|" + ((SH.ramps && SH.ramps.tosafot) ? "t" : "");
        if (kk !== W.kLayKey) { W.kLayKey = kk; floorCache.clear(); chMemo.clear(); W.paths.clear(); W.routes.clear(); } }   // KIYOR_FIT_470: the laver's layout or the steps changed (CHY_CACHE_700: גם רצפת החיל - נמדדת מחדש)
      N.leap = !(o === lastO && ((i === lastI && Math.abs(sec - lastSec) < 0.75) || (i === lastI + 1 && sec < 0.75)));   // TURN_SOFT_702 (לפני התסריטים: גם הם שואלים לאן הגוף פונה עכשיו)
      resetState();
      for (let k = 0; k <= i; k++) {
        const id = list[k], st = DATA.stages[id], fn = SC[id];
        if (k === i) for (const f in W.figs) { W.figs[f].st.tag = ""; W.figs[f].st.num = null; }
        snap();
        const dK = durOf(st, o), tau = k < i ? dK + 1 : clamp(sec, 0, dK);
        if (fn) { try { fn(API(tau, id, k > 0 ? list[k - 1] : null)); } catch (e) { console.warn("[tamid] stage " + id + ":", e && e.message); } }
      }
      if (fnc(TM.qa)) { try { TM.qa(API(1e9, "qa", null)); } catch (e) { console.warn("[tamid] qa:", e && e.message); } }
      if (TM.garbDx && W.garbWas !== TM.begadim) { W.garbWas = TM.begadim; TM.garbDx(); }   // BEGADIM_702
      for (const id in W.figs) { const f7 = W.figs[id]; f7.two7 = ""; f7.hL = f7.hR = f7.vL = f7.vR = false; }
      for (const id in W.props) { const q = W.props[id].st; if (q.vis && q.fig && W.figs[q.fig]) { if (q.hand === "L") W.figs[q.fig].hL = true; else W.figs[q.fig].hR = true; if (VESSEL_BENT[id] && !q.belt) W.figs[q.fig][q.hand === "L" ? "vL" : "vR"] = true; } }   // HOLD_LEFT_702, VESSEL_BENT_702
      for (const id in W.props) { const q = W.props[id].st; if (q.vis && q.fig && W.figs[q.fig] && (TWO[id] || q.two)) W.figs[q.fig].two7 = "2"; }   // POSE_SOFT_702: מי שנושא בשתי ידיו - ומי שהדבר יצא מידיו
      spread(list[i]);   // SPREAD_702
      for (const id in W.figs) applyFig(W.figs[id]);
      W.secNow = sec;
      applyHung();   // TAMID_HEFSHET_488
      applyWorld();
      applyProps();
      // PSK_CHAINS_700 (יוני, 19.12.2026: ״ידיים לא מחוברת לכלי״): שתי השרשרות של הפסכתר נמתחות מן הטבעות שבשפתו אל הידיים שאוחזות בהן
      // (N.pskHold: { f, b } - שמות הדמויות); בלי אוחז - שתיהן עולות מעט מן השפה. עד כאן הן היו קבועות בכלי, אחת עולה ואחת יורדת, והידיים רחוקות מהן
      { const pk = W.props.psk; if (pk && pk.o.visible) { pk.o.updateMatrixWorld(true);
          for (const [nm, key, sd] of [["pskChainFront", "f", 1], ["pskChainBack", "b", -1]]) { const ch = pk.o.getObjectByName(nm); if (!ch) continue;
            const who = N.pskHold && N.pskHold[key], fg = who && W.figs[who];
            if (fg && fg.st.vis) { const g = gripWorld(who, "R"); _rA.set(g[0], g[1], g[2]); pk.o.worldToLocal(_rA); } else _rA.set(0, 1.25, sd * 1.55);
            _rB.subVectors(_rA, ch.position); const L = _rB.length() || 1; ch.quaternion.setFromUnitVectors(_rZ.set(0, 0, 1), _rB.multiplyScalar(1 / L)); ch.scale.set(1, 1, Math.min(1.7, L / 1.16)); } } }
      { const f7 = (list[i] === "lamps5" || list[i] === "lamps2") && W.figs.s4; SH.menorahBy = f7 && f7.st && f7.st.vis ? [f7.st.x, f7.st.z] : null; }   // LAMP_GLARE_702
      applyLamb();   // (MIZRAK_ALL_502: אחרי הכלים - פי המזרק שבידו של המקבל, באותו ציור)
      bloodFx();   // BLOOD_THROW_A2
      if (!TM.solo) applySky(skyAt(list, i, sec));   // KIDD_SOLO_441: the kiddush's own demonstration keeps the model's day untouched
      if (SH.demoHour) {   // DEMO_HOUR_487; DN_SCENE_487: a stage played from the day's list (SH.stageHour) - from that event's hour, going on as here
        try {
          const ov = SH.stageHour && SH.stageHour.id === list[i] ? SH.stageHour : null;
          if (TM.solo) SH.demoHour.clear();
          else SH.demoHour.set(ov ? (ov.h + hourAt(list, i, sec) - hourAt(list, i, 0) + 24) % 24 : hourAt(list, i, sec), (DATA.stages[list[i]] || {}).title || "");
        } catch (_) {}
      }
      // the moving eye of a stage (CAMK), after the slide's own flight (sec > 0) and never while the viewer holds the presentation
      const ck = CAMK[list[i]];
      if (GO_EYE[list[i]] && sec > 0.02 && !tourHeld() && ctx2.camera && ctx2.controls && goEye(list[i], sec)) { /* SCAN_702 (A-049, M-017): העין עם ההולך */ }
      else if (ck && sec > 0.02 && !tourHeld() && ctx2.camera && ctx2.controls) {
        const [p0, t0] = camKey(ck(o), sec), p = WARP.p(p0), t = WARP.p(t0);   // WARP_487: the key's numbers, as shown
        ctx2.camera.position.set(p[0], p[1], p[2]);
        ctx2.controls.target.set(t[0], t[1], t[2]);
        // CAM_219 (the audit): aimed in this very frame - it is written after controls.update(), and a key past the polar limit (the
        // patrol's, 0.11 rad from straight above) was drawn aimed from the clamped pose, about 5 degrees off its target
        ctx2.camera.lookAt(t[0], t[1], t[2]);
      } else if (!ck && FOLLOW_ON.has(list[i]) && sec > 0.6 && !tourHeld() && ctx2.camera && ctx2.controls) followCam(list[i], o, sec);
      fitTags();   // TAG_FIT_470: the tags in the picture, from the eye just set
      // the sounds of the current stage whose second the clock has just passed (forward, in the same stage, not by a jump)
      if (i === lastI && o === lastO && sec > lastSec && sec - lastSec < 0.75) {
        const cur = list[i];
        for (const [sid, name, t] of N.fx) if (sid === cur && t > lastSec && t <= sec) sound(name);
      }
      if (AC && TRK.g) { const on = TRK.k > 0.8 && sec > lastSec - 1e-6; if (on !== TRK.on) { TRK.on = on; try { TRK.g.gain.cancelScheduledValues(AC.currentTime); TRK.g.gain.setTargetAtTime(on ? 1 : 0, AC.currentTime, on ? 0.012 : 0.03); } catch (_) {} } }
      TRK.k = 0;
      lastI = i; lastSec = sec; lastO = o;
      TM.stage = i; TM.sec = sec;
      // LEAP_TWICE_702 (28.12.2026): בקפיצה לרגע אחר - מה שיוצא מיד של מישהו (איבר שנזרק) חושב לפי המקום שבו עמד קודם. מחשבים פעם שנייה, מן המקום שבו הוא עומד עכשיו - שגם בהדגמה עצורה התמונה תהיה נכונה
      if (N.leap && !W.again) { W.again = true; try { play(o, i, sec); } finally { W.again = false; } }
    };
    // ---------------------------------------------------------------- the sounds (WebAudio, made here; no files)
    let AC = null, master = null;
    const live = new Set();
    const ac = () => {
      if (SH.soundOff) return null;   // SOUND_211: the settings' row "קולות בהדגמות"
      if (!AC) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (!C) return null;
        try { AC = new C(); master = AC.createGain(); master.gain.value = 0.55; master.connect(AC.destination); } catch (_) { return null; }
      }
      if (AC.state === "suspended") { try { AC.resume(); } catch (_) {} }
      return AC;
    };
    const stopSounds = () => { for (const n of live) { try { n.stop(); } catch (_) {} } live.clear(); };
    (SH.soundStops || (SH.soundStops = [])).push(stopSounds);   // SOUND_211: the row silences what sounds now
    const noiseBuf = (a, sec) => { const b = a.createBuffer(1, Math.max(1, Math.floor(a.sampleRate * sec)), a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; };
    const env = (g, t, att, hold, rel, peak) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + att); g.gain.setValueAtTime(peak, t + att + hold); g.gain.exponentialRampToValueAtTime(0.0001, t + att + hold + rel); };
    const osc = (a, type, f, t, dur, peak, dest, att = 0.02, rel = 0.3) => {
      const o = a.createOscillator(), g = a.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t);
      env(g, t, att, Math.max(0, dur - att), rel, peak);
      o.connect(g); g.connect(dest || master);
      o.start(t); o.stop(t + dur + rel + 0.05);
      live.add(o); o.onended = () => live.delete(o);
      return o;
    };
    const noise = (a, t, dur, peak, fType, fFreq, q = 1, rel = 0.2) => {
      const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
      s.buffer = noiseBuf(a, dur + rel + 0.1);
      f.type = fType; f.frequency.value = fFreq; f.Q.value = q;
      env(g, t, 0.005, dur, rel, peak);
      s.connect(f); f.connect(g); g.connect(master);
      s.start(t); s.stop(t + dur + rel + 0.1);
      live.add(s); s.onended = () => live.delete(s);
    };
    const brass = (a, t, dur, f = 466) => {   // a silver trumpet: two detuned saws through a low-pass that opens
      const lp = a.createBiquadFilter();
      lp.type = "lowpass"; lp.Q.value = 2;
      lp.frequency.setValueAtTime(600, t); lp.frequency.linearRampToValueAtTime(2600, t + 0.12);
      if (!TRK.g || TRK.g.context !== a) { TRK.g = a.createGain(); TRK.g.gain.value = TRK.on ? 1 : 0; TRK.g.connect(master); }   // TRUMPET_800
      lp.connect(TRK.g);
      for (const o of [osc(a, "sawtooth", f, t, dur, 0.16, lp, 0.05, 0.12), osc(a, "sawtooth", f * 1.004, t, dur, 0.12, lp, 0.05, 0.12), osc(a, "square", f / 2, t, dur, 0.04, lp, 0.05, 0.12)]) brs.add(o);
    };
    const brs = new Set(), brassOff = () => { for (const n of brs) { try { n.stop(); } catch (_) {} live.delete(n); } brs.clear(); };   // קול חדש - הקודם נפסק
    // SOUNDS_300 (the user's item 18, 18.11.2026: "רעש האש בעבודת הבוקר הוא גבוה מדי ומציק"): the fire's sounds - the coals, the
    // torch, the hiss of what is put on the fire, the piles' kindling - at FIRE_LOW of their peaks before it (the others as they were).
    // 55-payis.js sounds its torches by this synthesizer too (SH.sfx.play)
    const FIRE_LOW = 0.37;
    const sound = (name) => {
      const a = ac();
      if (!a) return;
      const t = a.currentTime + 0.02;
      try {
        if (name === "knock") { for (let i = 0; i < 3; i++) { noise(a, t + i * 0.32, 0.03, 0.9, "lowpass", 380, 1, 0.15); osc(a, "sine", 95, t + i * 0.32, 0.05, 0.5, null, 0.003, 0.18); } }
        else if (name === "mukhni") { const o = osc(a, "sawtooth", 70, t, 2.6, 0.07, null, 0.2, 0.4); o.frequency.linearRampToValueAtTime(95, t + 2.6); noise(a, t + 0.3, 2.3, 0.08, "bandpass", 900, 0.8, 0.5); noise(a, t + 2.7, 0.4, 0.2, "lowpass", 600, 1, 0.8); }
        else if (name === "gate") { const o = osc(a, "sawtooth", 58, t, 4.2, 0.1, null, 0.3, 0.6); o.frequency.linearRampToValueAtTime(82, t + 3); noise(a, t, 4.2, 0.12, "lowpass", 160, 1, 0.6); osc(a, "sine", 46, t + 4.3, 0.2, 0.6, null, 0.005, 0.6); }
        else if (name === "magrefa") {
          // MAGREFA_LOUD_503 (יוני, 14.12.2026: ״הקול שהיא עושה חלש מדי למה שמתואר בגמ׳״): ״אין אדם שומע קולו של חבירו בירושלים מקול
          // המגריפה״ (תמיד ה, ו), and ״כל אחד ואחד מוציא עשרה מיני זמר, נמצאת כולה מוציאה מאה מיני זמר״ (ערכין יא.). Until now a short
          // צלצול. עכשיו: מכת נפילתה, ואקורד גדול של קולות רבים שמתגבר ונמשך, דרך מדחס (שיהיה
          // חזק ולא יישבר). הצלילים והאורך - בחירות מודל
          const comp = a.createDynamicsCompressor(); comp.threshold.value = -14; comp.knee.value = 8; comp.ratio.value = 6; comp.attack.value = 0.004; comp.release.value = 0.25; comp.connect(master);
          noise(a, t, 0.12, 1.0, "lowpass", 900, 0.8, 0.5); osc(a, "sine", 62, t, 0.15, 0.9, comp, 0.003, 0.9);
          const base = [110, 138.6, 164.8, 220, 277.2, 329.6, 440, 554.4, 659.3, 880, 1108.7, 1318.5];
          base.forEach((f, i) => { for (const d of [-1, 1]) osc(a, i % 3 ? "triangle" : "sawtooth", f * (1 + d * 0.004), t + 0.05 + i * 0.03, 2.8, (i < 6 ? 0.16 : 0.1) * (i % 3 ? 1 : 0.45), comp, 0.18, 2.2); });
          noise(a, t + 0.05, 2.6, 0.25, "bandpass", 2400, 0.9, 1.8);
        }
        else if (name === "ignite") noise(a, t, 1.4, 0.18 * FIRE_LOW, "bandpass", 1200, 0.6, 1.2);   // SOUNDS_300: FIRE_LOW
        // SOUND_211 (the user, 15.11.2026: more sounds in the morning's service; speech stays in the captions): a door on its pivot and
        // its thud; water at the laver; a shovel in the coals and their crackle; logs laid on the pile; the lamb; the hiss of what is
        // put on the fire; wine poured; a torch. All made here, model choices
        else if (name === "door") { const o = osc(a, "sawtooth", 140, t, 0.7, 0.05, null, 0.05, 0.2); o.frequency.linearRampToValueAtTime(95, t + 0.7); noise(a, t, 0.7, 0.06, "bandpass", 700, 4, 0.2); noise(a, t + 0.85, 0.03, 0.5, "lowpass", 300, 1, 0.2); }
        else if (name === "water") { for (let i = 0; i < 5; i++) noise(a, t + i * 0.33 + Math.random() * 0.1, 0.12, 0.22, "bandpass", 1500 + Math.random() * 1400, 1.2, 0.25); noise(a, t, 1.8, 0.05, "highpass", 2500, 0.5, 0.5); }
        else if (name === "coals") { noise(a, t, 0.5, 0.25 * FIRE_LOW, "bandpass", 2400, 2.5, 0.25); noise(a, t + 0.6, 0.45, 0.2 * FIRE_LOW, "bandpass", 2000, 2.5, 0.3); for (let i = 0; i < 8; i++) noise(a, t + 0.2 + Math.random() * 1.6, 0.012, 0.35 * FIRE_LOW, "highpass", 3000, 0.8, 0.05); }   // SOUNDS_300: FIRE_LOW
        else if (name === "wood") { for (let i = 0; i < 4; i++) { const tt = t + i * 0.55; noise(a, tt, 0.02, 0.6, "bandpass", 520 + i * 60, 3, 0.12); osc(a, "sine", 150 + i * 14, tt, 0.03, 0.3, null, 0.002, 0.12); } }
        else if (name === "bleat") {
          const bp = a.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1100; bp.Q.value = 2.5; bp.connect(master);
          const o = osc(a, "sawtooth", 420, t, 0.7, 0.14, bp, 0.05, 0.15); o.frequency.linearRampToValueAtTime(360, t + 0.7);
          const l = a.createOscillator(), lg = a.createGain(); l.frequency.value = 11; lg.gain.value = 26; l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + 1); live.add(l); l.onended = () => live.delete(l);
        }
        else if (name === "hiss") { noise(a, t, 2.2, 0.1 * FIRE_LOW, "highpass", 3500, 0.6, 1.0); for (let i = 0; i < 10; i++) noise(a, t + Math.random() * 2.4, 0.012, 0.3 * FIRE_LOW, "highpass", 2800, 0.8, 0.05); }   // SOUNDS_300: FIRE_LOW
        else if (name === "pour") { noise(a, t, 1.6, 0.12, "bandpass", 900, 1.2, 0.5); for (let i = 0; i < 6; i++) osc(a, "sine", 500 + Math.random() * 500, t + 0.1 + i * 0.25, 0.04, 0.05, null, 0.005, 0.12); }
        else if (name === "torch") { noise(a, t, 3.0, 0.07 * FIRE_LOW, "lowpass", 500, 0.7, 1.0); for (let i = 0; i < 14; i++) noise(a, t + Math.random() * 3.2, 0.012, 0.3 * FIRE_LOW, "highpass", 2600, 0.8, 0.05); }   // SOUNDS_300: FIRE_LOW
        else if (name === "barkai") osc(a, "sine", 660, t, 0.6, 0.05, null, 0.2, 0.8);
        else if (name === "strike") { noise(a, t, 0.06, 0.45, "lowpass", 900, 0.8, 0.08); osc(a, "sine", 120, t, 0.05, 0.22, null, 0.003, 0.1); }   // NIGHT_WATCH_305: a soft blow
        else if (name === "tekia") { brassOff(); brass(a, t, 1.4); for (let i = 0; i < 9; i++) brass(a, t + 1.75 + i * 0.2, 0.13); brass(a, t + 3.75, 1.4); }   // TERUAH_305: the nine each heard
        else if (name === "tekiaOne") { brassOff(); brass(a, t, 1.75); }   // TRUMPET_800: תקיעה אחת
        else if (name === "teruaOne") { brassOff(); for (let i = 0; i < 9; i++) brass(a, t + i * 0.2, 0.13); }   // תרועה אחת
        else if (name === "tekiaShort") { brassOff(); brass(a, t, 1.3); }
        else if (name === "cymbal") { noise(a, t, 0.05, 0.7, "highpass", 4000, 0.6, 1.8); for (const f of [3150, 4470, 5560, 7230]) osc(a, "square", f, t, 0.02, 0.025, null, 0.001, 1.2); }
        else if (name === "song" || name === "blessing") {   // a quiet choir of four voices (and for the song a lyre) - model choice
          const base = name === "blessing" ? 196 : 220, chord = [1, 5 / 4, 3 / 2, 2];
          const lp = a.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1400; lp.connect(master);
          chord.forEach((r, i) => { osc(a, "triangle", base * r, t + i * 0.12, 5.5, 0.05, lp, 1.2, 2.2); osc(a, "sawtooth", base * r * 1.003, t + i * 0.12, 5.5, 0.012, lp, 1.2, 2.2); });
          if (name === "song") [0, 2, 4, 5, 7, 9, 7, 4].forEach((s, i) => osc(a, "sine", base * 2 * Math.pow(2, s / 12), t + 0.4 + i * 0.55, 0.02, 0.12, null, 0.003, 1.4));
        }
      } catch (_) {}
    };
    // SOUNDS_300: ctx2.shared.sfx is the demonstrations' synthesizer of 90-entry.js - a function, made before the modules are built.
    // play / stop are hung on it and do not take its place: before SOUNDS_300 this object replaced it, and in this house its sounds
    // were silent and every "steps" loop threw (its step calls ctx.shared.sfx("step"))
    SH.sfx = Object.assign(typeof SH.sfx === "function" ? SH.sfx : {}, { play: (name) => sound(name), stop: stopSounds });   // SOUND_211: 55-payis.js sounds the night with it
    // ===== KORBAN_501 (יוני, 10.12.2026, 81א: ״תעשה עכשיו״; the answers to question 36: ״א: זר / ב: מה שהכי קל / ג: הכי קל / ד: 1 / ה: 1 /
    // ו: 1״): AN INDIVIDUAL'S OLAH AND SHELAMIM, each a demonstration of its own, played by this engine on orders of their own (as the
    // kiddush's, KIDD_SOLO_441 below - by day, the model's light untouched). The owner (a model choice: the Levites' plain robe) leans his
    // two hands on the lamb's head between its horns, and slaughters it at once - a stranger may slaughter; the priest receives the blood
    // in the mizrak, throws it twice from the floor, on the north-eastern and the south-western corners below the middle, and pours the
    // rest on the southern yesod. The olah: in the north; flayed and cut on the hook, all its limbs in one large dish carried by one priest,
    // salted on the ramp, then up and on the fire. The shelamim: in the south of the altar; the fats with the breast and the thigh on the
    // owner's hands and the priest's under them, waved in the east, and the fats on the fire. The places, the dish and the times - model
    // choices. Every quotation was read in the library (book:line): the Mishnah, Zevachim 5:4, 5:7 (80:30, 33); the Rambam, Maaseh
    // HaKorbanot 3:12, 3:14, 5:1, 5:6, 6:4, 6:19, 9:6, 9:7 (341:50, 52, 67, 72, 92, 107, 153, 154)
    {
      const KC = {
        z54: "״העולה, קדשי קדשים, שחיטתה בצפון, וקבול דמה בכלי שרת בצפון, ודמה טעון שתי מתנות שהן ארבע, וטעונה הפשט ונתוח וכליל לאשים״ (זבחים ה, ד)",
        z57: "״שלמים, קדשים קלים, שחיטתן בכל מקום בעזרה, ודמן טעון שתי מתנות שהן ארבע״ (זבחים ה, ז)",
        smk: "״והסומך עומד במזרח ופניו למערב ומניח שתי ידיו בין שתי קרניו״ (רמב״ם, מעשה הקרבנות ג, יד)",
        tkf: "״ובמקום שסומכין שוחטין. ותכף לסמיכה שחיטה״ (רמב״ם ג, יב)",
        zar: "״ששחיטת הקדשים כשרה בזרים ומקבלת הדם ואילך מצות כהנה״ (רמב״ם ה, א)",
        zrk: "״וזורק ממנו במזרק שתי זריקות על שתי זויות המזבח באלכסון מחצי המזבח ולמטה על קרן מזרחית צפונית ועל קרן מערבית דרומית״ (רמב״ם ה, ו)",
        shir: "״ושירי הדם נשפכין על היסוד הדרומי״ (רמב״ם ה, ו)",
        hfs: "״וטעונה הפשט ונתוח״ (זבחים ה, ד). ״וכן ההפשט והנתוח... כשרה בזרים״ (רמב״ם, ביאת מקדש ט, ו) — הבעלים מפשיט ומנתח",   // FLAY_ISRAEL_701
        yah: "״אבל עולות היחיד אם רצו להוליך נתחיה בפחות מאלו או ביותר מוליכין״ (רמב״ם ו, יט) — כהן אחד, וכל האיברים בבזך אחד",
        ram: "״מוליכין את כל הנתחים לכבש ומולחין אותם שם״ (רמב״ם ו, ד)",
        up: "״ואחר כך מעלין כל האיברים לראש המזבח״ (רמב״ם ו, ד)",
        fire: "״וזורק כל האיברים על האש״ (רמב״ם ו, ד)",
        im: "״ומפשיט ומוציא האימורין. ואחר כך מנתח את הבשר ומפריש החזה ושוק הימין״ (רמב״ם ט, ו). ״אבל עורות קדשים קלים לבעלים״ (ה, יט)",   // FLAY_ISRAEL_701
        tnf: "״ונותן האימורין עם החזה והשוק על ידי הבעלים וכהן מניח ידו תחת ידי הבעלים ומניף הכל לפני ה׳ במזרח״ (רמב״ם ט, ו)",
        how: "״וכיצד הוא מניף. מוליך ומביא מעלה ומוריד״ (רמב״ם ט, ז)",
        eat: "״ונאכלין בכל העיר לכל אדם... המורם מהם כיוצא בהן, אלא שהמורם נאכל לכהנים, לנשיהם ולבניהם ולעבדיהם״ (זבחים ה, ז)"
      };
      // PSUKIM_700 (יוני, 19.12.2026: ״להדגמות הקרבנות תוסיף את הפסוקים מבלי להוסיף זמן (בכתובית מאוחדת) פס׳ לפני משנה״): הפסוק לפני
      // המשנה, באותה כתובית, בלי להוסיף זמן. כל שורה בטבלה - פסוק אחד, אות באות מן הספרייה; למחוק שורה - והכתובית חוזרת להיות בלי פסוק.
      // הפסוקים של העולה (KC.smk, KC.zar, KC.zrk...) רק בעולה; ״וסמך ידו על־ראש קרבנו ושחטו״ (KC.tkf; הכרעת יוני: ״כן״) בעולה, באשם ובחטאת,
      // ולא בשלמים - שם הפסוק כולו כבר בכתובית הראשונה (KC.z57). KA.vid - בלי פסוק (הכרעת יוני: ״לא, זה לא אשם״)
      const PSUKIM_700 = {
          "KC.z54": ["ושחט אתו על ירך המזבח צפנה לפני ה׳ וזרקו בני אהרן הכהנים את־דמו על־המזבח סביב", "ויקרא א, יא"],   // שורה 1 בטבלה (עולת בהמה)
          "KC.smk": ["וסמך ידו על ראש העלה ונרצה לו לכפר עליו", "ויקרא א, ד"],   // שורה 2 בטבלה (עולת בהמה)
          "KC.tkf": ["וסמך ידו על־ראש קרבנו ושחטו", "ויקרא ג, ב"],   // שורה 3 בטבלה (עולת בהמה)
          "KC.zar": ["ושחט את־בן הבקר לפני ה׳ והקריבו בני אהרן הכהנים את־הדם", "ויקרא א, ה"],   // שורה 4 בטבלה (עולת בהמה)
          "KC.zrk": ["וזרקו את־הדם על־המזבח סביב", "ויקרא א, ה"],   // שורה 5 בטבלה (עולת בהמה)
          "KC.hfs": ["והפשיט את־העלה ונתח אתה לנתחיה", "ויקרא א, ו"],   // שורה 7 בטבלה (עולת בהמה)
          "KC.ram": ["על כל־קרבנך תקריב מלח", "ויקרא ב, יג"],   // שורה 9 בטבלה (עולת בהמה)
          "KC.up": ["וערכו בני אהרן הכהנים את הנתחים את־הראש ואת־הפדר על־העצים אשר על־האש אשר על־המזבח", "ויקרא א, ח"],   // שורה 10 בטבלה (עולת בהמה)
          "KC.fire": ["והקטיר הכהן את־הכל המזבחה עלה אשה ריח־ניחוח לה׳", "ויקרא א, ט"],   // שורה 11 בטבלה (עולת בהמה)
          "KC.z57": ["וסמך ידו על־ראש קרבנו ושחטו פתח אהל מועד וזרקו בני אהרן הכהנים את־הדם על־המזבח סביב", "ויקרא ג, ב"],   // שורה 12 בטבלה (שלמים)
          "KC.im": ["והקריב מזבח השלמים אשה לה׳ את־החלב המכסה את־הקרב ואת כל־החלב אשר על־הקרב", "ויקרא ג, ג"],   // שורה 13 בטבלה (שלמים)
          "KC.tnf": ["ידיו תביאינה את אשי ה׳ את־החלב על־החזה יביאנו את החזה להניף אתו תנופה לפני ה׳", "ויקרא ז, ל"],   // שורה 14 בטבלה (שלמים)
          "KC.eat": ["ואת חזה התנופה ואת שוק התרומה תאכלו במקום טהור אתה ובניך ובנתיך אתך", "ויקרא י, יד"],   // שורה 16 בטבלה (שלמים)
          "KA.z55": ["במקום אשר ישחטו את־העלה ישחטו את־האשם ואת־דמו יזרק על־המזבח סביב", "ויקרא ז, ב"],   // שורה 17 בטבלה (אשם)
          "KA.eat": ["כל־זכר בכהנים יאכלנו במקום קדוש יאכל קדש קדשים הוא", "ויקרא ז, ו"],   // שורה 20 בטבלה (אשם)
          "chtS-0": ["וסמך את־ידו על ראש החטאת ושחט אתה לחטאת במקום אשר ישחט את־העלה", "ויקרא ד, לג"],   // שורה 21 בטבלה (חטאת בהמה)
          "chtE-eat": ["הכהן המחטא אתה יאכלנה במקום קדש תאכל בחצר אהל מועד", "ויקרא ו, יט"],   // שורה 22 בטבלה (חטאת בהמה)
      };
      const PV7 = (key, s) => { const v = PSUKIM_700[key]; return v && v[0] ? "״" + v[0] + "״ (" + v[1] + "). " + s : s; };
      const PK = (key) => PV7(key, key.slice(0, 3) === "KA." ? KA[key.slice(3)] : KC[key.slice(3)]);
      const stg = (id, title, dur, caps) => { DATA.stages[id] = { id, title, dur, v: [], vr: [], caps, text: "" }; };
      // the lamb's head, standing, at (x, z) and yaw (the owner's hands on it)
      const headAt = (x, z, yaw) => { const h = (W && W.lamb && W.lamb.hdL) || { x: 0, y: 0.62, z: 0.62 }, c = Math.cos(yaw), sn = Math.sin(yaw); return [x + h.x * c + h.z * sn, floorAt(x, z) + h.y, z - h.x * sn + h.z * c]; };
      // the leaning and the slaughter at (lx, lz) - the lamb facing west, the owner east of its head ("ופניו למערב"); then bound (the head
      // south, as the tamid's) and slaughtered by the owner, the priest's mizrak under the cut
      // YS_WAY_701 (הסריקה הכללית, 23.12.2026): מן המקום שבו הוא עומד אצל היסוד הדרומי (על קצה הדרך שיורדת ליסוד) אל מזרחו של הכבש: על הדרך הזאת עצמה, עד
      // המקום שבו היא יוצאת מן הכבש (שם שניהם שווים בגובה), במורד הכבש, וסביב רגלו. עד כאן ירד ממנה, ועלה עליה וירד שוב בדרכו. במזבח הראשון של רבי יוסי -
      // על הדרך שלו (YOSE_ALTAR_701). ובכבשים של התוספות - על הדרך שמחוץ לכבש השלישי, ומשם על ראשיתו של הכבש הקטן אל הכבש הגדול (TOS_LANE_701)
      const FROM_YS = () => (SH.ramps && SH.ramps.tosafot ? [YS(14.6), A(44.3, 27.6), A(44.41, 31.2), A(48.6, 31.5), A(49.6, 40.5), A(52, 44.2), A(60.2, 44.0)]
        : isYose() ? [A0(45.4, 10.6), A0(46.6, 16.5), A0(48.4, 25.4), A0(49.8, 31.9), A0(51.6, 36.5), A0(54, 40.2), A0(62.2, 40.0)]
        : [A(41.4, 14.6), A(43.2, 20.5), A(45.8, 29.4), A(47.75, 35.9), A(49.6, 40.5), A(52, 44.2), A(60.2, 44.0)]);
      const leanSlay = (a, lx, lz, ownFrom, priFrom) => {
        // SEMICHA_PALMS_702 (דיווח מאוצריא על 7.0.1: ״בסמיכה ידי הבעלים שוקעים בקרבן״): עד כאן היו הידיים קמוצות, אחת מתחת לשנייה, בתוך הצמר שמאחורי הראש; והסומך עצמו עמד בתוך
        // צלע הבהמה. עכשיו הוא עומד לצדה, ממזרח לראש ופניו למערב, כפוף אליה; ושתי כפות ידיו פתוחות, זו לצד זו, מונחות על ראשה בין הקרניים (גובה הראש נמדד מן הדגם)
        const yaw = -HP, hd = headAt(lx, lz, yaw), K7 = TM.ram ? 1.12 : 1, os = [hd[0] + 0.55 * K7, hd[2] + 0.72 * K7], oy = -HP - 0.55;
        a.lamb(lx, lz, yaw, 0, "stand");
        // WAY_DIRECT_702 (הסריקה, M-094): הבעלים והכהן הולכים ישר אל הבהמה. עד כאן הלכו בדרכי העזרה, שתחילתן ליד האיצטבאות שלפני האולם: בעולה, באשם ובחטאת שניהם התרחקו מן הבהמה שלושים
        // אמה וחזרו אליה, במקום ארבע ושבע אמות. והמזרק ביד הכהן מתחילת ההדגמה (עד כאן הופיע בידו אחרי שנייה)
        a.walk("own", [ownFrom, os], 0, 3.0, { yaw: oy });
        const pz = (TM.ram ? 0.74 : 0.71) * K7, fw7 = [Math.sin(oy), Math.cos(oy)], rt7 = [-Math.cos(oy), Math.sin(oy)], hy7 = floorAt(lx, lz) + 1.3 * K7 + 0.034;   // HORNS_APART_700: באיל - לפני שורשי הקרניים הגדולות
        const palm = (sd) => { const k = -sd * 0.066, P = [lx - pz + rt7[0] * k, hy7, lz + rt7[1] * k], t = sd * 0.16, c = Math.cos(t), q = Math.sin(t);   // (האצבעות נוטות מעט זו אל זו)
          return { P, F: [fw7[0] * c + rt7[0] * q, -0.17, fw7[1] * c + rt7[1] * q], N: [0, -1, 0] }; };
        const pR = palm(-1), pL = palm(1);
        a.work("own", () => ({ R: pR.P, L: pL.P, palm: { R: pR, L: pL }, lean: 0, stoop: 1, bend: 0.3 }), 3.2, 8.2);
        a.tag("own", "הבעלים — סומך שתי ידיו בין שתי קרניו", 3.2, 8.2);
        // SLAY_CUT_702 (M-113, סריקת ההופעות, 29.12.2026): מן הסמיכה אל השחיטה המבט מתחלף (slayEyes, 8.4), והבהמה כבר מוטלת וצווארה בטבעת, הכהן עומד לקבל, והבעלים בא
        // עם הסכין. עד כאן הפכה הבהמה מעומדת לשוכבת, וממקום למקום, ברגע אחד ולעיני הצופה; והסכין הופיעה בידו באמצע הדרך
        a.lamb(lx, lz, 0, 8.4, "bound");
        const th = [lx + W.lamb.thL.x, lz + W.lamb.thL.z];
        // KORBAN_SLAY_502 (יוני, 10.12.2026: ״הבעלים לא באמת שוחט (לא רואים את פעולת השחיטה)״): עד כאן עמד אמה וחצי מן הגרון, זקוף, וזרועו
        // ישרה באוויר. עכשיו ממזרח לצוואר, כפוף מעליו: הסכין בימינו על הגרון, בהולכה והובאה; שמאלו על הראש, אוחז אותו. מקומו ותנועתו - בחירות מודל
        const SB = SBV(), ow = [th[0] + SB.sx, th[1] + SB.sz],   /* STAND_BENT_700: עומד ממזרח לצוואר, וכפוף אליו */ thY = floorAt(th[0], th[1]) + (W.lamb.thL ? W.lamb.thL.y : 0.32);
        a.at("own", ow[0] + 1.1, ow[1] + 0.8, SB.sy, 8.4);
        a.walk("own", [[ow[0] + 1.1, ow[1] + 0.8], ow], 8.4, 9.4, { yaw: SB.sy });   // SLAY_CUT_702
        a.at("own", ow[0], ow[1], SB.sy, 9.4);
        a.hold("own", "knife", "R", 8.4);
        // KNIFE_ON_NECK_700: הלהב לרוחב הגרון (הטלה: ראשו לדרום, גופו לצפון - הצוואר לאורך z; השוחט ממזרח), ממזרח למערב; ידו על הידית.
        // בהולכה והובאה הלהב נע לאורכו, ויורד אל החתך. אחרי השחיטה (11.0) הוא מרים אותה מעט
        const knf = (tau) => onThroat(th, thY, tau >= 10.0 && tau < 11.0 ? Math.sin((tau - 10.0) * 9) * 0.07 : 0, clamp((tau - 10.2) / 0.7, 0, 1), Math.max(1 - smooth(clamp((tau - 9.95) / 0.25, 0, 1)), smooth(clamp((tau - 11.1) / 0.5, 0, 1))));   // KNIFE_THROAT_701
        if (a.tau >= 9.8 && a.tau < 12.6) N.knAim = knf(a.tau);
        a.work("own", (tau) => ({ R: knf(tau).h, L: [th[0] + 0.08, thY + 0.2, th[1] + 0.33], lean: 0, stoop: 1, top: 1.12 }), 9.8, 12.6);
        a.tag("own", "הבעלים — שוחט", 9.8, 12.6);
        a.walk("s2", [priFrom, [th[0] - 1.6, th[1] + 1.4]], 0, 4.4, { hold: true, end: "hold", yaw: Math.PI * 0.82 });   // WAY_DIRECT_702
        a.hold("s2", "mizrak", "R", 0);
        a.at("s2", th[0] + SB.mx, th[1] + SB.mz, HP, 8.4, { pose: "hold" });   // STAND_BENT_700: מקום הקבלה; SLAY_CUT_702
        a.work("s2", () => ({ R: [th[0] + SB.hx, thY + SB.hy, th[1] + SB.hz], lean: 0, stoop: 1 }), 9.7, 13.0);
        a.tag("s2", "כהן — מקבל את הדם במזרק", 9.8, 13.4);
        a.ramp("mzTilt", 0, 1, 9.6, 10.05);
        a.ramp("mzTilt", 1, 0, 12.6, 13.05);
        a.lambSet("cut", 0, 1, 10.2, 10.9);
        a.lambSet("sep", 0, 1, 10.9, 11.6);
        a.lambSet("bleed", 0, 0.2, 10.9, 11.1);
        a.lambSet("bleed", 0.2, 0, 12.0, 12.4);
        a.set("mizrak", 1, 11.6);   // (הסכין נשארת בידו עד סוף השלב - KNIFE_HAND_701; עד כאן נעלמה מידו ב־12.6)
      };
      // the two throws and the rest (the tamid's "dam", without its slaughter): from the priest's place, round to the corners
      const throws = (a, toNE, toSW) => {
        const ne = A(72.4, -20.4), sw = A(38.2, 13.6), ys = YS(13.9), H = HOL_ADD;
        a.walk("s2", toNE(a.from("s2", A(40, 0))), 0.2, 5.2, { hold: true, yaw: -Math.PI / 4 });
        a.pose("s2", "throw", 5.4, 7.2);
        a.blood("ne", 5.6, 7.2);
        a.walk("s2", toSW(ne), 7.4, 10.8 + H, { hold: true, yaw: Math.PI * 0.75 });
        a.pose("s2", "throw", 11.0 + H, 12.8 + H);
        a.blood("sw", 11.2 + H, 12.8 + H);
        a.walk("s2", [sw, ys], 13.6 + H, 14.8 + H, { yaw: Math.PI });
        a.pose("s2", "pour", 15.4 + H, 18.2 + H);
        a.blood("ys", 16.0 + H, 18.0 + H);
        a.set("mizrak", 0, 18.0 + H);
        a.gone("mizrak", 18.4 + H);
        a.tag("s2", "כהן — מוליך את הדם", 0.3, 5.2);   // HOLACHA_701: גם ההולכה הראשונה
        a.tag("s2", "כהן — זורק", 5.2, 7.4);
        a.tag("s2", "כהן — מוליך את הדם", 7.4, 10.8 + H);
        a.tag("s2", "כהן — זורק", 10.8 + H, 18.4 + H);
      };
      const ownStay = (a) => { const q = a.from("own", null); if (q) a.at("own", q[0], q[1], -HP, 0); };
      // DAY_PYRE_502 (יוני, 10.12.2026, תמונת גל הגחלים הקטן ולידו כיפה כהה: ״למה על מערכה כזו ולא מערכה שלמה?״): הקרבנות - ביום,
      // והמערכה הגדולה ערוכה ובוערת (הגזרים, השנייה, הגחלים) - כמו אחרי סידור המערכות בעבודת הבוקר. עד כאן מצב הלילה (N.night 1, ובלי גזרים),
      // והאיברים עפו אל גל קטן ליד ערימת הלילה
      const dayAltar = (a) => { a.set("night", 0, 0); a.set("l1", 4, 0); a.set("l2", 3, 0); a.set("glow", 1, 0); a.set("gz", 1, 0); };
      // ---- the olah
      stg("olahS", "עולה — סמיכה ושחיטה", 14, [[0.2, PK("KC.z54")], [3.2, PK("KC.smk")], [8.4, PK("KC.tkf")], [11.0, PK("KC.zar")]]);
      SC.olahS = (a) => { dayAltar(a); const [lx, lz] = LAMB_AT(); leanSlay(a, lx, lz, [lx + 5.5, lz + 4.5], [lx - 4.0, lz + 4.0]); };
      stg("olahD", "עולה — הזריקה", 19.5 + HOL_ADD, [[0.2, PK("KC.zrk")], [13.4 + HOL_ADD, KC.shir]]);
      SC.olahD = (a) => {
        const [lx, lz] = LAMB_AT(), [rx, rz] = RING2;
        a.lamb(lx, lz, 0, 0, "bound");
        ownStay(a);
        a.hold("s2", "mizrak", "R", 0);
        throws(a, (p) => [p, [rx - 0.6, altN() < -12 ? altN() - 1.3 : -9.6], A(71.6, -21.4), A(72.4, -20.4)], (ne) => [ne, A(71.6, -21.4), A(38.2, -21.2), A(38.2, 13.6)]);
      };
      // BACK_WALK_701 (הסריקה הכללית, 23.12.2026): מן הדרום, אחרי שפיכת השיריים, אל הבהמה שבצפון - חמישים ושש אמות סביב המזבח, בפחות משלוש שניות: הוא נראה רץ
      // לפני העין. השלב (בעולה ובאשם) התארך בשלוש שניות, וכל מה שאחרי ההליכה - אחריה. המשך - בחירת מודל
      const BACK_ADD = 3;
      // FLAY_ISRAEL_701 (דיווח משתמש, 23.12.2026: ״ישראל אינו פסול לעבודה זו... ראוי להדגים את הישראל עושה זאת... מפשיט ונותן את העור לכהן אחד ואת האיברים לכהן אחר״;
      // הכרעת יוני: ״81. א״): הבעלים נושא את הבהמה אל האונקלי, מפשיט, ונותן את העור לכהן מאנשי המשמר; מנתח (בעולה) או מוציא את האימורין (באשם ובחטאת), ונותן
      // אותם לכהן המעלה. רמב״ם, ביאת מקדש ט, ו (340:148): ״וכן ההפשט והנתוח והולכת עצים למזבח כשרה בזרים... הולכת איברים היא שצריכה כהנה״; מעשה הקרבנות ה, כ
      // (341:86): ״וכל העורות מחלקין אותן אנשי משמר ביניהן מערב שבת לערב שבת״. עד כאן הפשיט הכהן שזרק את הדם. בשלמים - העור אצל הבעלים (ה, יט; 341:85).
      // המקומות, הדרכים והזמנים - בחירת מודל
      KC.zarF = "״וכן ההפשט והנתוח... כשרה בזרים״ (רמב״ם, ביאת מקדש ט, ו) — הבעלים מפשיט";
      KC.or = "העור: ״וכל העורות מחלקין אותן אנשי משמר ביניהן מערב שבת לערב שבת״ (רמב״ם, מעשה הקרבנות ה, כ)";
      const OWN_AT = () => { const [lx, lz] = LAMB_AT(), SB = SBV(); return [lx + W.lamb.thL.x + SB.sx, lz + W.lamb.thL.z + SB.sz]; };
      const FL_ADD = 4.1;   // CARRY_PACE_701: כמה התארכה הדרך אל האונקלי; FL_T וכל מה שאחרי התלייה - בשעון המאוחר (later)
      const FL_T = { hang: 7.8, skin: 15.1, give: 16.4, cut0: 17.4, cut1: 19.6, take: 21.0 }, FL_X = 1.4;   // HAND_TO_HAND_702: זמן לשתי המסירות (FL_X - כמה התארך השלב)
      const HAND_GAP = 1.95, GIVE_AT = (at) => { const x = 0.675, z = 1.09, l = Math.hypot(x, z); return [at[0] + (x / l) * HAND_GAP, at[1] + (z / l) * HAND_GAP]; };   // HAND_TO_HAND_702: מקום המקבל
      const BACK_WAY = () => { const h = HOOK(), sp = SH.ringsLayout && fnc(SH.ringsLayout.spots) ? [...new Set(SH.ringsLayout.spots().map((q) => Math.round(q[0] * 10) / 10))].sort((p, q) => p - q) : [], lane = sp.length > 2 ? (sp[1] + sp[2]) / 2 : 48;   // SCAN_702 (A-004): גם העין הולכת בה
        return [A(38.3, 13.6), A(38.2, -21.4), ...(altN() < -12 ? [] : [[lane, -13.6]]), [lane, -39.6 + (SH.slaughterZ || 0)], [h[0] + 3.0, h[2] + 3.7]]; };
      const flayGive = (a, limbs) => {
        const [lx, lz] = LAMB_AT(), h = HOOK(), hx = h[0], hz = h[2], at = FLAY_AT(hx, hz), to = GIVE_AT(at), wait = [hx + 3.0, hz + 3.7], pick = CARRY_AT(lx, lz), T = FL_T, yF = Math.atan2(-0.85, -0.75);   // (פניו אל התלוי ממש)
        a.lamb(lx, lz, 0, 0, "bound");
        // הבעלים: מרים את הבהמה הקשורה, נושא אותה על זרועותיו אל האונקלי ותולה אותה
        a.walk("own", [a.from("own", OWN_AT()), pick], 4.0, 4.9, { yaw: -HP });
        a.belt("own", "knife", 4.4);   // KNIFE_BELT_702 (עד כאן נעלמה, וחזרה בהפשט)
        const put = liftCarry(a, "own", lx, lz, 4.9, 6.7, T.hang + FL_ADD);   // LAMB_CARRY_701
        a.walk("own", CARRY_WAY(pick, at), 6.75, T.hang + FL_ADD, { carry: true, yaw: yF });
        put();
        a.at("s5", hx + 4.0, hz + 2.6, Math.PI + 0.9, 0);
        const a0 = a; a = a.later(FL_ADD);   // CARRY_PACE_701
        a.lambGone(T.hang + HANG_IN);
        a.set("hung", 1, T.hang + HANG_IN);
        a.hold("own", "knife", "R", T.hang + 0.1);
        a.ramp("flay", 0, 0.62, 8.0, 11.8);
        if (limbs) a.set("hHead", 1, 12.2);
        a.ramp("flay", 0.62, 1, 12.6, 15.0);
        const yTop = 2.97, yL = 1.75, ux = at[0] - hx, uz = at[1] - hz, ul = Math.hypot(ux, uz) || 1, U = [ux / ul, uz / ul], Vv = [-U[1], U[0]];
        const hands = (y, tau) => { const w = Math.sin(tau * 5.5) * 0.05; return { R: [hx + U[0] * 0.22 - Vv[0] * (0.1 + w), y - 0.02, hz + U[1] * 0.22 - Vv[1] * (0.1 + w)], L: [hx + U[0] * 0.27 + Vv[0] * 0.18, y + 0.12, hz + U[1] * 0.27 + Vv[1] * 0.18], lean: 0, stoop: 1 }; };   // ARMS_SIDE_701, FLAY_STAND_701
        a.work("own", (tau) => Object.assign(hands(F + yTop - yL * clamp((tau - 8.0) / 7.0, 0, 1), tau), { in1: true }), 8.0, T.skin);   // (LAMB_HANG_702: מן התלייה, בלי להוריד את הידיים)
        a.tag("own", limbs ? "הבעלים — מפשיט ומנתח" : "הבעלים — מפשיט ומוציא את האימורים", 8.0, T.skin);
        // העור - לכהן מאנשי המשמר
        a.belt("own", "knife", T.skin); a.hold("own", "knife", "R", T.cut0); a.belt("own", "knife", T.cut1);
        a.hold("own", "hide", "R", T.skin, { turn: Math.PI });
        a.pose("own", "carry", T.skin, T.give);
        a.face("own", toYaw(at, to), T.skin + 0.1);
        a.walk("s5", [[hx + 4.0, hz + 2.6], to], 13.6, 14.9, { yaw: toYaw(to, at) });
        a.pose("s5", "carry", T.give);
        a.handTo("own", "s5", "hide", at, to, T.give);   // HAND_TO_HAND_702
        a.hold("s5", "hide", "R", T.give);
        a.tag("s5", "כהן מאנשי המשמר — מקבל את העור", 14.6, 19.0);
        a.walk("s5", [to, [hx + 4.6, hz + 2.2], [hx + 8.6, hz + 3.8]], T.give + 0.9, 21.4, { carry: true, yaw: HP });
        // הניתוח, או הוצאת האימורין
        a.face("own", yF, T.give + 0.5);
        a.work("own", (tau) => hands(F + (limbs ? 1.75 + 0.75 * Math.sin((tau - T.cut0) * 1.5) : 1.95), tau), T.cut0, T.cut1);
        if (limbs) { a.set("hShk", 1, T.cut0 + 0.3); a.set("hFore", 1, T.cut0 + 0.7); a.set("hRH", 1, T.cut0 + 1.0); a.set("hOpen", 1, T.cut0 + 1.25); a.set("hBrs", 1, T.cut0 + 1.45); a.set("hFlR", 1, T.cut0 + 1.65); a.set("hNck", 1, T.cut0 + 1.85); a.set("hFlL", 1, T.cut0 + 2.05); a.set("hung", 0, T.cut1); }   // CARCASS_702
        else a.set("hOpen", 1, T.cut0 + 0.5);
        a.tag("own", limbs ? "הבעלים — מנתח" : "הבעלים — מוציא את האימורים", T.cut0, T.take);
        const load = limbs ? "bzk" : "eim";
        a.hold("own", load, "R", T.cut1, { turn: Math.PI }); a.pose("own", "carry", T.cut1, T.take); a.face("own", toYaw(at, to), T.cut1 + 0.1);
        // הכהן שזרק: מן הדרום, אחרי שפיכת השיריים, במערב המזבח ובין הטבעות (OLAH_ROUND_701, BACK_WALK_701), ממתין, ומקבל את האיברים
        a0.walk("s2", [a.from("s2", YS(13.9)), ...BACK_WAY()], 0, 8.6 + FL_ADD, { yaw: toYaw(wait, at) });
        a.walk("s2", [wait, to], 19.0, 19.9, { yaw: toYaw(to, at) });
        a.pose("s2", "carry", T.take);
        a.handTo("own", "s2", load, at, to, T.take);   // HAND_TO_HAND_702
        a.hold("s2", load, "R", T.take);
        return { at, to };
      };
      stg("olahF", "עולה — הפשט ונתוח", 22.4 + FL_X + FL_ADD, [[0.2, PK("KC.hfs")], [15.2 + FL_ADD, KC.or], [19.8 + FL_ADD, KC.yah]]);
      SC.olahF = (a) => {
        flayGive(a, true);
        a.later(FL_ADD).tag("s2", "כהן אחד — כל האיברים בבזך אחד", FL_T.take + 0.1);
      };
      KC.arr = "״ואחר שזורקן חוזר ועורך אותן על האש״ (רמב״ם ו, ד)";   // RAMP_THROW_701
      // EIMURIM_SALT_702 (דיווח מאוצריא על 7.0.1: ״הכהן לא מולח את האימורים, כך באשם ובשלמים״): גם האימורים נמלחים על הכבש לפני שמעלים אותם: באשם, בחטאת ובשלמים - אותה מליחה
      // של העולה (saltOn: מניח, לוקח מלא כפו מן המלח שעל הכבש, מפזר, ונוטל; 8.6 עד 15.6 בשעון של שלב העולה; a.later מזיז אותה). עד כאן עלה ישר אל ראש המזבח
      const saltOn = (a, id, s, stand) => {
        const sp7 = [s[0], floorAt(s[0], s[1]) + (id === "bzk" ? 0 : 0.04), s[1]];
        a.pose("s2", "carry", 8.4, 8.45);
        a.setDown("s2", id, sp7, 9.5);   // SET_DOWN_702
        a.put(id, sp7[0], sp7[1], sp7[2], 9.5, HP);
        a.put("salt", onRamp(4)[0] + 0.05, null, onRamp(4)[1], -99);
        // SALT_CLEAR_502 (יוני, 10.12.2026: ״במליחה הוא לא באמת מולח ויש שם גם חזרתיות כזו״): מליחה אחת, ברורה - כורע אל המלח שעל הכבש,
        // לוקח מלא כפו, מביא אותה מעל הבזך ומפזר על האיברים: המלח נופל מידו, ונגלה עליהם (N.bzSalt). עד כאן ״scoop״ ו״rub״ פעמיים, וידיו
        // באוויר. הכריעה, התנועות והקצב - בחירות מודל
        {
          const [bx, bzz] = s, yB = floorAt(bx, bzz), q3 = onRamp(3), sp = [q3[0] + 0.42, floorAt(q3[0] + 0.42, q3[1]) + 0.12, q3[1] - 0.15], ov = [bx + 0.06, yB + (id === "bzk" ? 0.62 : 0.5), bzz + 0.02];
          // STAND_BENT_700: עד כאן המלח נלקח ליד רגלו הימנית, ועמידה כפופה הייתה כריעה עמוקה כמעט עד הרצפה. עכשיו הוא פוסע אל המלח (ממזרח לו,
          // פניו אליו - שלושה רבעי אמה), כפוף אליו, לוקח, וחוזר אל הבזך
          const atS = [sp[0] + 0.75, sp[2]];
          { const w = smooth(clamp((a.tau - 10.05) / 0.5, 0, 1)) * (1 - smooth(clamp((a.tau - 11.35) / 0.6, 0, 1)));   // (צעד אחד, פניו אל המלח - בלי להסתובב)
            if (a.tau >= 10.05 && a.tau < 11.95) a.at("s2", lerp(stand[0], atS[0], w), lerp(stand[1], atS[1], w), -HP, 10.05); }
          const KR = [[10.35, [sp[0], sp[1] + 0.25, sp[2]]], [10.85, sp], [11.3, sp], [12.1, ov], [13.9, ov], [14.3, [ov[0] + 0.2, ov[1] + 0.25, ov[2] + 0.3]]];
          const at3 = (t) => { if (t <= KR[0][0]) return KR[0][1]; for (let i = 1; i < KR.length; i++) if (t <= KR[i][0]) { const u = smooth((t - KR[i - 1][0]) / (KR[i][0] - KR[i - 1][0])), A2 = KR[i - 1][1], B2 = KR[i][1]; return [lerp(A2[0], B2[0], u), lerp(A2[1], B2[1], u), lerp(A2[2], B2[2], u)]; } return KR[KR.length - 1][1]; };
          a.work("s2", (tau) => { const q = at3(tau), on = tau > 12.1 && tau < 13.9 ? 1 : 0, w = tau * 7;
            return { R: [q[0] + on * 0.07 * Math.cos(w), q[1], q[2] + on * 0.07 * Math.sin(w)], lean: 0, stoop: 1 }; }, 10.35, 14.3);   // STAND_BENT_700: עומד על הכבש וכפוף אל המלח
          a.hold("s2", "saltH1", "R", 10.9); a.gone("saltH1", 13.9);
          a.hold("s2", "saltRain", "R", 12.1); a.set("saltR", 1, 12.1); a.set("saltR", 0, 13.9); a.gone("saltRain", 13.9);
          a.ramp("bzSalt", 0, 1, 12.2, 13.9);
        }
        a.pickUp("s2", id, sp7, 15.5);   // SET_DOWN_702
        a.hold("s2", id, "R", 15.5); a.pose("s2", "carry", 16.3, 16.6);
      };
      stg("olahE", "עולה — המליחה וההעלאה", 34.4, [[0.2, PK("KC.ram")], [15.6, PK("KC.up")], [19.4, PK("KC.fire")], [22.4, KC.arr]]);
      const OLAHE_WAY = (stand) => [...roundNW(), [laneW(38.4), -10], [laneW(38.4), 26], [laneW(38.2), 33.6], A(41.6, 30), A(46.6, 41.9), A(48.9, 42.3), stand], ST2 = () => [RX0(), onRamp(2)[1] + 0.6];   // SEEN_EYE_702
      SC.olahE = (a) => {
        const h = HOOK(), at = FLAY_AT(h[0], h[2]), s = onRamp(2), stand = [RX0(), s[1] + 0.6];
        a.hold("s2", "bzk", "R", 0);
        a.walk("s2", [a.from("s2", at), ...OLAHE_WAY(stand)], 0, 8.6, { carry: true, yaw: -HP });
        saltOn(a, "bzk", s, stand);
        a.tag("s2", "מולח את האיברים", 10.0, 15.2);
        // RAMP_THROW_701: מראש הכבש; ואחר כך עולה ועורך אותם
        const RT = RTOP(), yT = RT_YAW(), yR = floorAt(RT[0], RT[1]);
        a.walk("s2", [stand, A(59.4, (stand[1] - D + 16) / 2), RT], 16.4, 19.4, { carry: true, yaw: yT });
        a.pose("s2", "throw", 19.6, 20.4);
        a.gone("bzk", 19.6);
        a.hold("s2", "bzkE", "R", 19.6);
        for (let i = 1; i <= 5; i++) { a.put("p" + i, RT[0] + Math.sin(yT) * 0.5 + (i - 3) * 0.08, yR + 1.35, RT[1] + Math.cos(yT) * 0.5, 19.6); a.fly("p" + i, PYRE(i - 1), 19.7 + i * 0.09, 20.6 + i * 0.09, 2.0); a.gone("p" + i, 21.6 + ARR_ALL); }
        a.fx("hiss", 20.8);
        a.tag("s2", "כהן — זורק מראש הכבש אל המערכה", 19.3, 21.6);
        { const sn = Math.sin(yT), c = Math.cos(yT), q = [RT[0] + c * 0.95 + sn * 0.3, RT[1] - sn * 0.95 + c * 0.3], qy = floorAt(q[0], q[1]); a.pose("s2", "carry", 20.4, 20.5); a.setDown("s2", "bzkE", [q[0], qy, q[1]], 21.5); a.put("bzkE", q[0], qy, q[1], 21.5); }   // SET_DOWN_702: לשמאלו (עד כאן הופיע שלוש אמות משם)
        arrange(a, "s2", 22.0);
        a.tag("s2", "חוזר ועורך אותם על האש", 22.4, 21.6 + ARR_ALL);
        { const q9 = A(54.8, 8.4); a.walk("s2", [ARG(), q9], 30.4, 32.8, { hold: true, yaw: toYaw(q9, ARG()) }); }   // OLAH_END_702 (29.12.2026): נסוג מעט, ועומד מול המערכה עד סוף ההדגמה (עד כאן ירד, ושמונה השניות האחרונות הראו מזבח בלי איש)
      };
      // ---- the shelamim: in the south of the altar (answer ד), the waving east of it (ה)
      // SHL_EAST_502 (יוני, 10.12.2026: ״הבעלים מדלג על הכבש בניסיון לשוחטו (אולי תמצא מקום נקי בלי אלמנטים שיכולים לתקוע?)״; ״כשהם
      // הולכים לכיוון התנופה, פתאום רואים את הבעלים והכהן נתקעים בכבש״): the shelamim are slaughtered east of the altar, in the open court
      // between it and the duchan, a little south of the waving - ״שחיטתן בכל מקום בעזרה״ (זבחים ה, ז). Until now south of it, by the small
      // ramp to the sovev (x 46.4), the owner walking over it; and the way to the waving ran along the altar's south face, through the big ramp.
      // Now the priest goes round the altar by the north (״ומקיפין״ is the altar's own; here only a way on the court's floor), the
      // owner's few steps are on the open floor. The place and the ways - model choices
      const SS = () => A(78.5, 7.5);
      stg("shlS", "שלמים — סמיכה ושחיטה", 14, [[0.2, PK("KC.z57")], [3.2, KC.smk], [8.4, KC.tkf], [11.0, KC.zar]]);
      SC.shlS = (a) => { dayAltar(a); const [lx, lz] = SS(); leanSlay(a, lx, lz, [lx + 3.0, lz + 6.0], [lx - 4.0, lz + 5.5]); };
      stg("shlD", "שלמים — הזריקה", 19.5 + HOL_ADD, [[0.2, KC.zrk], [13.4 + HOL_ADD, KC.shir]]);
      SC.shlD = (a) => {
        const [lx, lz] = SS();
        a.lamb(lx, lz, 0, 0, "bound");
        ownStay(a);
        a.hold("s2", "mizrak", "R", 0);
        throws(a, (p) => [p, A(75.6, 6.0), A(75.6, -21.6), A(72.4, -20.4)], (ne) => [ne, A(71.6, -21.4), A(38.2, -21.2), A(38.2, 13.6)]);   // SHL_EAST_502
      };
      // SHL_FLAY_702 (דיווחים מאוצריא על 7.0.1: ״אולי רצוי לעשות כמו שעשיתם בקרבן עולה, שהבעלים מפשיט״; ״הבעלים עדיין מחזיק את הסכין שלא לצורך״): עד כאן הבהמה נעלמה ממקומה,
      // והעור הופיע מקופל על הרצפה. עכשיו גם בשלמים שלב של הפשט: הבעלים נושא אותה אל האונקלי, מפשיט, מניח את העור המקופל לצדו - ״אבל עורות קדשים קלים לבעלים״ (רמב״ם,
      // מעשה הקרבנות ה, יט; 341:85) - ומוציא את האימורים, החזה ושוק הימין (ט, ו; 341:153); והולך בהם אל מקום התנופה. הדרכים, הזמנים ומקום העור - בחירת מודל
      // (הפינה הצפונית־מזרחית של שורות האיצטבאות שסביב המזבח, כפי שהן עומדות עכשיו: עוקפים אותה, ולא הולכים עליהן)
      const benchNE = () => { let L = []; try { if (SH.benches && SH.benches.on) L = SH.benches.rects() || []; } catch (_) {} let x = -1e9, z = 1e9; for (const q of L) if (q[1] < 80) { x = Math.max(x, q[1]); z = Math.min(z, q[2]); } return x > 60 ? [x, z] : [A(74.5, 0)[0], altN() - 1]; };
      const OWN_T = () => A(78.6, -3.0), PRI_T = () => A(76.8, -3.0), PRI_G = () => A(76.65, -3.0);   // WAVE_GAP_702: מקום התנופה - בין האיצטבאות לדוכן
      const SHL_BACK = () => { const h = HOOK(), at = FLAY_AT(h[0], h[2]), [bx, bz] = benchNE(); return [at, [h[0] + 6.6, h[2] + 6.4], [h[0] + 9.4, h[2] + 15.4], [bx - 1.5, bz - 2.4], [bx + 1.9, bz - 1.0], [bx + 2.6, bz + 3.5], OWN_T()]; };
      const SHL_TO = () => { const [lx, lz] = SS(), h = HOOK(), at = FLAY_AT(h[0], h[2]), [bx, bz] = benchNE(), pk = CARRY_AT(lx, lz); return [pk, [bx + 3.2, pk[1] - 5], [bx + 2.4, bz + 3.5], [bx + 1.9, bz - 1.0], [bx - 1.5, bz - 2.4], [h[0] + 9.4, h[2] + 15.4], [h[0] + 2.7, h[2] + 6.4], at]; };
      stg("shlF", "שלמים — ההפשט והוצאת האימורים", 30, [[0.2, PK("KC.im")]]);
      SC.shlF = (a) => {
        dayAltar(a);
        const [lx, lz] = SS(), h = HOOK(), hx = h[0], hz = h[2], at = FLAY_AT(hx, hz), yF = Math.atan2(-0.85, -0.75), pick = CARRY_AT(lx, lz), hd = [hx + 2.35, hz + 0.75], yH = Math.atan2(hd[0] - at[0], hd[1] - at[1]);
        a.lamb(lx, lz, 0, 0, "bound");
        a.walk("own", [a.from("own", [lx + 1.9, lz + 1.0]), pick], 0.3, 1.1, { yaw: -HP });
        a.belt("own", "knife", 0.6);   // KNIFE_BELT_702
        const put = liftCarry(a, "own", lx, lz, 1.1, 2.9, 14.0);
        a.walk("own", SHL_TO(), 2.95, 14.0, { carry: true, yaw: yF });
        put();
        a.lambGone(14.0 + HANG_IN);
        a.set("hung", 1, 14.0 + HANG_IN);
        a.hold("own", "knife", "R", 14.1);
        a.ramp("flay", 0, 1, 14.2, 21.0);
        const yTop = 2.97, yL = 1.75, ux = at[0] - hx, uz = at[1] - hz, ul = Math.hypot(ux, uz) || 1, U = [ux / ul, uz / ul], Vv = [-U[1], U[0]];
        const hands = (y, tau) => { const w = Math.sin(tau * 5.5) * 0.05; return { R: [hx + U[0] * 0.22 - Vv[0] * (0.1 + w), y - 0.02, hz + U[1] * 0.22 - Vv[1] * (0.1 + w)], L: [hx + U[0] * 0.27 + Vv[0] * 0.18, y + 0.12, hz + U[1] * 0.27 + Vv[1] * 0.18], lean: 0, stoop: 1 }; };
        a.work("own", (tau) => Object.assign(hands(F + yTop - yL * clamp((tau - 14.2) / 6.8, 0, 1), tau), { in1: true }), 14.2, 21.1);   // LAMB_HANG_702
        a.tag("own", "הבעלים — מפשיט", 14.2, 21.1);
        // העור מקופל, ומונח על הרצפה לצדו
        a.belt("own", "knife", 21.1);
        a.hold("own", "hide", "R", 21.1); a.pose("own", "carry", 21.1, 21.8); a.face("own", yH, 21.15);
        { const gy = floorAt(hd[0], hd[1]) + 0.08, hh = twoDim("hide"), sn = Math.sin(yH), c = Math.cos(yH), y0 = floorAt(at[0], at[1]) + W.figs.own.A.sy - 0.72, r0 = hh.fw + 0.24, r1 = Math.hypot(hd[0] - at[0], hd[1] - at[1]);
          a.work("own", (tau) => { const u = smooth(clamp((tau - 21.85) / 1.0, 0, 1)), rr = lerp(r0, r1, u), y = lerp(y0, gy + hh.hy, u), x = at[0] + sn * rr, z = at[1] + c * rr; return { R: [x - c * hh.half, y, z + sn * hh.half], L: [x + c * hh.half, y, z - sn * hh.half], lean: 0, stoop: 1, in1: true, tOut: 0.6 }; }, 21.8, 23.6);
          a.put("hide", hd[0], gy, hd[1], 22.9, yH); }
        a.tag("own", "העור — לבעלים", 21.2, 23.8);
        // האימורים, החזה ושוק הימין
        a.face("own", yF, 23.6); a.hold("own", "knife", "R", 23.9);
        a.work("own", (tau) => hands(F + 1.95 + 0.45 * Math.sin((tau - 23.9) * 1.3), tau), 23.9, 27.4);
        a.set("hRH", 1, 26.4);
        a.tag("own", "הבעלים — מוציא את האימורים, ומפריש את החזה ושוק הימין", 23.9, 27.4);
        a.belt("own", "knife", 27.4);
        a.hold("own", "tnf", "R", 27.4); a.pose("own", "carry", 27.4);
        a.at("s2", ...YS(13.9), Math.PI, 0);
      };
      stg("shlT", "שלמים — התנופה", 28.2, [[0.2, "״ומניף הכל לפני ה׳ במזרח״ (רמב״ם, מעשה הקרבנות ט, ו)"], [12.4, PK("KC.tnf")], [18.4, KC.how]]);
      SC.shlT = (a) => {
        // WAVE_GAP_702 (דיווח מאוצריא על 7.0.1: ״רצוי להרחיק את הישראל מהכהן קצת, בשביל שהאימורים לא יכנסו לתוך הגוף של הכהן והישראל; כמו כן הבעלים עדיין מחזיק את הסכין שלא
        // לצורך, והסכין גם נכנסת לתוך גוף הכהן״): עד כאן עמדו אמה ועשירית זה מזה. עכשיו 1.8, והדבר באמצע, קרוב לשניהם; והסכין אינה בידו
        const O = OWN_T(), Kp = PRI_T(), Y = F + 2.0, [bnx] = benchNE();   // (the hands before the chest - the figures are some 3.4 amot tall)
        a.hold("own", "tnf", "R", 0); a.pose("own", "carry", 0);
        a.walk("own", SHL_BACK(), 0.3, 10.8, { carry: true, yaw: -HP });
        a.pose("own", "carry", 10.8);
        // SHL_EAST_502: the priest from the south-west corner (the remainder on the yesod) round the altar by the west and the north (the big ramp blocks the south), brisk
        a.walk("s2", [a.from("s2", YS(13.9)), A(38.3, 13.6), A(38.2, -21.4), A(73.8, -21.8), [bnx + 1.3, A(0, -11)[1]], Kp], 0.4, 12.0, { yaw: HP });
        // the waving: forth and back, then up and down - twice; the owner's hands round the portion, the priest's under them
        const wv = (tau) => { const u = tau - 12.6, cyc = 3.2, k = Math.floor(u / cyc) % 2, ph = (u % cyc) / cyc * Math.PI * 2, d = Math.sin(ph) * (k === 0 ? 0.17 : 0.24);
          return k === 0 ? [d, 0] : [0, d]; };
        const hw = twoDim("tnf").half;   // TWO_HANDS_502: the owner's hands at the portion's sides (until now 0.16 - inside it), the priest's under them
        a.work("own", (tau) => { const [dx, dy] = wv(tau), cx = O[0] - 0.9 - dx, cz = O[1]; return { R: [cx + 0.1, Y + dy + 0.06, cz - hw], L: [cx + 0.1, Y + dy + 0.06, cz + hw], off: [-0.1, 0], lean: 0.05 }; }, 12.6, 25.4);
        a.work("s2", (tau) => { const [dx, dy] = wv(tau), cx = O[0] - 0.9 - dx, cz = O[1]; return { R: [cx + 0.02, Y + dy - 0.1, cz + hw + 0.03], L: [cx + 0.02, Y + dy - 0.1, cz - hw - 0.03], lean: 0.05 }; }, 12.6, 25.4);
        a.tag("own", "הבעלים — האימורים, החזה והשוק על ידיו", 12.4, 25.4);
        a.tag("s2", "כהן — ידיו תחת ידי הבעלים, ומניף", 12.4, 25.4);
        // אחרי התנופה הכהן נוטל את האימורים, והחזה והשוק נשארים על ידי הבעלים עד אחרי ההקטרה (רמב״ם ט, יא)
        a.gone("tnf", 25.8);
        a.hold("s2", "eim", "R", 25.8);
        a.pose("s2", "carry", 25.8);
        a.hold("own", "chsk", "R", 25.8); a.pose("own", "carry", 25.8);
      };
      // EIMURIM_SALT_702: גם אימורי השלמים נמלחים על הכבש
      const SHL_LATE = 2.6, SHL_ADD = 11.4;   // SHL_LATE - המליחה אחרי זו שבשעון של העולה; SHL_ADD - כמה התארך השלב
      stg("shlE", "שלמים — האימורים על המזבח", 18.4 + SHL_ADD, [[0.2, "האימורים — אל המזבח"], [10.8, "״על כל־קרבנך תקריב מלח״ (ויקרא ב, יג). ״ואחר שמניפן מולח האימורין ומקטירן על גבי המזבח״ (רמב״ם, מעשה הקרבנות ט, יא)"], [21.8, "האימורים — על האש שעל המזבח"], [14.0 + SHL_ADD, PK("KC.eat")]]);
      const SHLE_WAY = (stand) => { const e1 = A(75.6, 13.6), e2 = A(71.4, 47.0), eW = e2[1] > 50.9 ? [e1, [71.2, 50.2], [71.25, Math.min(e2[1], 58)], e2] : [e1, e2]; return [...eW, A(60.2, 46.4), A(51.6, 45.4), stand]; };   // SEEN_EYE_702
      SC.shlE = (a) => {
        a.hold("s2", "eim", "R", 0);
        // SHL_EAST_502: from the waving south, east of the small ramp and Beit HaDeshen, to the big ramp's foot, and up (until now across them)
        // SHL_ROUND_701 (הסריקה הכללית, 23.12.2026 - הבדיקה החדשה של קירות בהליכה מהירה): הצלע שאל רגל הכבש חתכה את הפינה הצפונית־מערבית
        // של חדר המסיבה (כותלו המערבי, x 72 עד 72.5, מ־z 51.4 ודרומה כפי שהוא מוצג) - הכהן הלך בתוך הכותל כשלוש אמות. עכשיו הוא עובר ממערב
        // לכותל, כשני שלישי אמה ממנו. כשהמזבח עומד צפונה מכאן הדרך נגמרת לפני החדר, ונשארת כמות שהיא
        const s = onRamp(2), stand = [RX0(), s[1] + 0.6];
        a.walk("s2", [a.from("s2", PRI_T()), ...SHLE_WAY(stand)], 0, 11.0, { carry: true, yaw: -HP });
        const b = a.later(SHL_LATE);
        saltOn(b, "eim", s, stand);
        b.tag("s2", "כהן — מולח את האימורים", 10.0, 15.2);
        b.walk("s2", [stand, A(59.4, (stand[1] - D + 16) / 2), RTOP()], 16.4, 19.4, { carry: true, yaw: RT_YAW() });   // RAMP_THROW_701
        b.pose("s2", "throw", 19.6, 20.4);
        b.fly("eim", PYRE(0), 19.8, 20.7, 2.0);
        b.gone("eim", 24.0);
        b.fx("hiss", 20.8);
        b.tag("s2", "כהן — זורק מראש הכבש אל המערכה", 19.4, 21.5);
        b.walk("s2", [RTOP(), A(51.8, 15.5), A(51.2, 36)], 21.6, 25.5, { yaw: -HP });
        // ״ואין הכהנים זוכין בחזה ושוק אלא לאחר הקטר האימורין״ (רמב״ם, מעשה הקרבנות ט, יא; 341:158): כהן בא ונוטל אותם מידי הבעלים, אחרי ההקטרה
        const q = OWN_T(), G = PRI_G(), [bnx, bnz] = benchNE(); a.at("own", q[0], q[1], -HP, 0);
        a.hold("own", "chsk", "R", 0, { turn: Math.PI }); a.pose("own", "carry", 0, 27.3);
        a.walk("s5", [[bnx + 1.6, bnz - 5], [bnx + 1.5, bnz + 2], G], 20.6, 26.0, { yaw: HP });
        a.pose("s5", "carry", 27.3);
        a.handTo("own", "s5", "chsk", q, G, 27.3);
        a.hold("s5", "chsk", "R", 27.3);
        a.tag("s5", "כהן — החזה והשוק לכהנים, אחרי ההקטרה", 26.2, 18.4 + SHL_ADD);
        a.tag("own", "הבעלים — שאר הבשר נאכל בכל העיר", 28.0, 18.4 + SHL_ADD);
      };
      // ---- ASHAM_700 (יוני, 18.12.2026 01:22: ״תוסיף הדגמת... אשם... באשם איל״): האשם - קדשי קדשים: ״אלו הן אשמות, אשם גזלות, אשם
      // מעילות, אשם שפחה חרופה, אשם נזיר, אשם מצרע, אשם תלוי, שחיטתן בצפון, וקבול דמן בכלי שרת בצפון, ודמן טעון שתי מתנות שהן ארבע,
      // ונאכלין לפנים מן הקלעים לזכרי כהנה בכל מאכל ליום ולילה עד חצות״ (זבחים ה, ה; 80:31). הבהמה - איל (רמב״ם מעשה הקרבנות א, י: ״האשם
      // אינו בא אלא מזכרי כבשים בלבד. יש אשם בא מגדולי מין זה״; א, יד: ״וכל מקום שנאמר איל או אילים הם הזכרים בני שנתים״): הכבש של
      // ההדגמות, גדול ממנו, ובראשו קרני איל מסולסלות (TM.ram, applyLamb). הסמיכה והווידוי (ג, יד: ״ומתודה... על אשם עון אשם״), השחיטה
      // והקבלה בצפון - במקום של העולה; הזריקה - כבעולה; והאימורים על האש והאכילה בעזרה - כבחטאת. גודל האיל וצורת הקרניים - בחירת מודל
      const KA = {
        z55: "״אלו הן אשמות, אשם גזלות, אשם מעילות, אשם שפחה חרופה, אשם נזיר, אשם מצרע, אשם תלוי, שחיטתן בצפון, וקבול דמן בכלי שרת בצפון״ (זבחים ה, ה)",
        ayil: "״האשם אינו בא אלא מזכרי כבשים בלבד. יש אשם בא מגדולי מין זה״ (רמב״ם, מעשה הקרבנות א, י); ״וכל מקום שנאמר איל או אילים הם הזכרים בני שנתים״ (א, יד)",
        vid: "״ומניח שתי ידיו בין שתי קרניו ומתודה על חטאת עון חטאת ועל אשם עון אשם״ (רמב״ם ג, יד)",
        dam: "״ודמן טעון שתי מתנות שהן ארבע״ (זבחים ה, ה)",
        eat: "״ונאכלין לפנים מן הקלעים לזכרי כהנה בכל מאכל ליום ולילה עד חצות״ (זבחים ה, ה)"
      };
      stg("ashS", "אשם — סמיכה ושחיטה", 14, [[0.2, PK("KA.z55")], [3.2, KA.vid], [8.4, PK("KC.tkf")], [11.0, KC.zar]]);
      // ASH_KIND_700 (יוני, 18.12.2026 06:30: ״תכתוב בבולד שאשם מצורע, ונזיר אינם איל - ותוסף מתג לכבש באשמות אלו״): זבחים י, ה (80:76)
      KA.kind = "״כל האשמות שבתורה באין בני שתים ובאין בכסף שקלים, חוץ מאשם נזיר ואשם מצרע, שהן באין בני שנתן ואינן באין בכסף שקלים״ (זבחים י, ה)";
      // ASH_CAPS_700 (יוני, 19.12.2026, על האשם: ״יש כתוביות לא מאוחדות״): עד כאן שלוש כתוביות התחלפו בשלוש השניות הראשונות (המשנה, 1.6 שניות;
      // ״כל האשמות״, 1.4 שניות), ובזריקה שתיים בשתי שניות. עכשיו: בפתיחה המשנה לבדה (עם הפסוק) עד הסמיכה; ״כל האשמות״ - בשלב ההפשט, שיש בו
      // זמן לקרוא; ובזריקה - המשנה ולשון הרמב״ם בכתובית אחת. וכן בכל הקרבנות: ״תכף לסמיכה שחיטה״ עד סוף השחיטה (11.0), ו״מקבלת הדם ואילך
      // מצות כהנה״ בשעת הקבלה - עד כאן הראשונה הוצגה 1.4 שניות בלבד   // (KA.ayil - בכרטיס)
      SC.ashS = (a) => { dayAltar(a); const [lx, lz] = LAMB_AT(); leanSlay(a, lx, lz, [lx + 5.5, lz + 4.5], [lx - 4.0, lz + 4.0]); };
      stg("ashD", "אשם — הזריקה", 19.5 + HOL_ADD, [[0.2, KA.dam + ". " + KC.zrk], [13.4 + HOL_ADD, KC.shir]]);
      SC.ashD = (a) => {
        const [lx, lz] = LAMB_AT(), [rx, rz] = RING2;
        a.lamb(lx, lz, 0, 0, "bound");
        ownStay(a);
        a.hold("s2", "mizrak", "R", 0);
        throws(a, (p) => [p, [rx - 0.6, altN() < -12 ? altN() - 1.3 : -9.6], A(71.6, -21.4), A(72.4, -20.4)], (ne) => [ne, A(71.6, -21.4), A(38.2, -21.2), A(38.2, 13.6)]);
      };
      // ASHAM_FLAY_700 (יוני, 19.12.2026: ״למה אין הפשט וניתוח באשם ובעולה?״): שלב ההפשט באשם, בין הזריקה לאימורים: האיל תלוי
      // באונקלי, הכהן מפשיט את עורו ומוציא את האימורין, והולך בהם אל הכבש - ״ומפשיט ומוציא האימורין ומולחן וזורקן על גב האשים״ (רמב״ם,
      // מעשה הקרבנות ט, א; 341:148). אין כאן ניתוח לנתחים כבעולה (הרמב״ם אינו מזכיר ניתוח באשם). המקום, הדרך והזמנים - בחירת מודל
      stg("ashF", "אשם — הפשט והוצאת האימורים", 24.8 + FL_X + FL_ADD, [[0.2, "״ומפשיט ומוציא האימורין ומולחן וזורקן על גב האשים״ (רמב״ם, מעשה הקרבנות ט, א). " + KC.zarF], [7.4 + FL_ADD, KA.kind], [15.2 + FL_ADD, KC.or], [20.2 + FL_X + FL_ADD, "האימורים — אל המזבח"]]);
      const eimOff = (a0, r) => {   // מן האונקלי אל הכבש, והאימורים בידיו
        const a = a0.later(FL_ADD);   // CARRY_PACE_701
        a.walk("s2", [r.to, ...roundNW(), [38.4, -10], A(38.3, 13.0), YS(14.6)], 20.5 + FL_X, 24.6 + FL_X, { carry: true, yaw: Math.PI });
        a.tag("s2", "כהן — האימורים בידו", FL_T.take + 0.1);
      };
      SC.ashF = (a) => { dayAltar(a); eimOff(a, flayGive(a, false)); };   // FLAY_ISRAEL_701
      // EIMURIM_SALT_702: האימורים של האשם ושל החטאת - מן היסוד אל הכבש, מליחה, ואל ראש הכבש. EM_ADD - כמה התארך השלב
      const EM_ADD = 9.9;
      const eimUp = (a) => {
        dayAltar(a);
        const s = onRamp(2), stand = [RX0(), s[1] + 0.6];
        a.at("s2", ...YS(14.6), Math.PI, 0);
        a.hold("s2", "eim", "R", 0.6);
        a.walk("s2", [...FROM_YS().slice(0, -1), stand], 0.8, 8.4, { carry: true, yaw: -HP });   // YS_WAY_701
        saltOn(a, "eim", s, stand);
        a.tag("s2", "כהן — מולח את האימורים", 10.0, 15.2);
        a.walk("s2", [stand, A(59.4, (stand[1] - D + 16) / 2), RTOP()], 16.4, 19.4, { carry: true, yaw: RT_YAW() });   // RAMP_THROW_701
        a.pose("s2", "throw", 19.6, 20.4);
        a.fly("eim", PYRE(0), 19.8, 20.7, 2.0);
        a.gone("eim", 23.9);
        a.fx("hiss", 20.8);
        a.tag("s2", "כהן — זורק מראש הכבש אל המערכה", 19.4, 21.7);
        a.walk("s2", [RTOP(), A(51.8, 15.5), A(51.2, 36)], 22.1, 26.1, { yaw: -HP });
      };
      stg("ashE", "אשם — האימורים והאכילה", 22 + EM_ADD, [[0.2, "האימורים — אל המזבח"], [8.6, "״על כל־קרבנך תקריב מלח״ (ויקרא ב, יג). ״ומפשיט ומוציא האימורין ומולחן וזורקן על גב האשים״ (רמב״ם, מעשה הקרבנות ט, א)"], [19.4, "האימורים — על האש שעל המזבח"], [12.4 + EM_ADD, PK("KA.eat")]]);
      SC.ashE = (a) => eimUp(a);
      // ---- DESHEN_OUT_700 (יוני, 18.12.2026 00:27: ״תעשו בבקשה שהיה הדגמה של הוצאת הדשן״; 00:34: ״10.ג״ - גם העלאת האפר לתפוח וגם
      // ההוצאה; 02:26: ״6. כן״ - שפך הדשן בצפון ירושלים מחוץ לחומה, ״7. כן שיראו קצת בלויים״, ״8.א והרמבם בכתובית (בגלל שאין שינוי אמיתי
      // בפעולות)״): ארבעה שלבים - (1) ״החלו מעלין באפר על גבי התפוח״ (תמיד ב, ב) - כשלב התפוח של עבודת הבוקר; (2) הורדת הערמה בפסכתר -
      // ״וגורפין אותה הערמה בפסכתר... ומורידין אותו למטה״ (רמב״ם תמידים ב, יג), שני כהנים בשתי השרשרות על הכבש (הברטנורא, תמיד ה, ה);
      // (3) כהן בבגדים אחרים, פחותים (ויקרא ו, ד ורש״י), ממלא מן הדשן ויוצא; (4) לצפון ירושלים, חוץ לחומה - ״היכן נשרפין? לצפון ירושלים,
      // חוץ לשלש מחנות״ (זבחים קו.), ״אל שפך הדשן. מקום ששופכין בו הדשן המסלק מן המזבח״ (רש״י ויקרא ד, יב) - והוא שופך. ההדגמה כרש״י
      // (ויקרא ו, ד): ״כשהוא הרבה... ואין זה חובה לכל יום״; והרמב״ם בכתובית. מקום השפך, מרחקו מן החומה, צורת הסל והדרכים - בחירת מודל
      const KD = {
        kid: "״מהרו וקדשו ידיהן ורגליהן מן הכיור, נטלו את המגרפות ואת הצנורות ועלו לראש המזבח״ (תמיד ב, א)",   // DESHEN_REAL_700 א (88:7)
        tap: "״החלו מעלין באפר על גבי התפוח. ותפוח היה באמצע המזבח, פעמים עליו כשלש מאות כור. וברגלים לא היו מדשנין אותו, מפני שהוא נוי למזבח״ (תמיד ב, ב)",
        rashi: "רש״י (ויקרא ו, ד): ״והוציא את הדשן. הצבור בתפוח, כשהוא הרבה ואין מקום למערכה, מוציאו משם; ואין זה חובה לכל יום״",
        rambam: "והרמב״ם (תמידין ומוספין ב, יג): ״ומעלין אותו ערמה על גבי התפוח. וגורפין אותה הערמה בפסכתר. והוא כלי גדול שמחזיק לתך. ומורידין אותו למטה. וברגלים לא היו מורידין אותו״",
        psk: "״ושתי שרשרות היו בה, אחת שהוא מושך בה ויורד, ואחת שהוא אוחז בה מלמעלן בשביל שלא תתגלגל... ומורידין בה את הדשן מעל גבי המזבח״ (תמיד ה, ה)",
        bart: "הברטנורא: ״היה כהן אחד לפניו שמושכו בשרשרת וכהן אחד היה למעלה מן הפסכתר ותופס בשרשרת שלפניו שלא תתגלגל במדרון הכבש״",
        beg: "״ופשט את בגדיו ולבש בגדים אחרים והוציא את הדשן אל מחוץ למחנה״ (ויקרא ו, ד); רש״י: ״לכך ולבש בגדים אחרים פחותין מהם״",
        // BEGADIM_702: הכתוביות של הקטע בקריאת ריש לקיש (יומא כג:, 107:538-540; מקדש דוד חלק ב תקנט, 5894:558)
        rl: "ריש לקיש (יומא כג:): ״אי סלקא דעתך עבודה היא, יש לך עבודה שכשירה בשני כלים?״. מקדש דוד: ״לר״ל דס״ל בפ״ב דיומא דהוצאת הדשן א״צ רק ב׳ כלים״ — כתונת ומכנסים, בלי מצנפת ואבנט",
        ry: "רבי יוחנן (יומא כג:): ״גלי רחמנא בכתונת ומכנסים, והוא הדין למצנפת ואבנט״ — ארבעה בגדים; ״בגדים אחרים״ — ״פחותין מהן״",
        gemi: "הראש כרוך בגמי — הצעה לכיסוי הראש; אין לה מקור מפורש",
        any: "״כל מי שירצה מן הכהנים ממלא מן הדשן שהורידו למטה ומוציא חוץ לעיר לשפך הדשן. ואין להוצאת הדשן לחוץ פיוס אלא כל הרוצה״ (רמב״ם ב, יד)",
        lazy: "״מימיו לא נתעצל הכהן מלהוציא את הדשן״ (תמיד ב, ב)",
        where: "״היכן נשרפין? לצפון ירושלים, חוץ לשלש מחנות״ (זבחים קו.); רש״י (ויקרא ד, יב): ״אל שפך הדשן. מקום ששופכין בו הדשן המסלק מן המזבח״. ולרבי אליעזר — במזרח (יומא סח.). ההדגמה הולכת למקום שבחרת בשורה ״בית הדשן שחוץ לעיר״",   // DESHEN_SPOT_700
        gently: "״וכשמוציאין אותו לחוץ לעיר מניחין אותו במקום שאין הרוחות מנשבות בו בחזקה... ולא יפזרנו שם שנאמר ושמו. שיניחנו בנחת״ (רמב״ם ב, טו)"
      };
      // DESHEN_SPOT_700 (יוני, 21.12.2026 01:35, ״ד כן״ - ״שההדגמה תלך למקום של השיטה שבחרת, צפון או מזרח״): עד כאן שפך הדשן של ההדגמה עמד
      // במקום משלו (118, ‎-540), צפונה וקרוב לעיר, ולא בבית הדשן של השיטות (57-add208.js SH.deshenOut: רבנן - בצפון, רבי אליעזר - במזרח). עכשיו
      // הוא במקום הערמה הגדולה של בית הדשן שבשיטה הנבחרת (מרכז הקבוצה, ועוד 6- לאורך x), ובשעת ההדגמה בית הדשן הקבוע מוסתר - שלא יהיו שתי ערמות
      const DUMP_AT = () => { const D = SH.deshenOut; if (D && fnc(D.spot)) { const sp = D.spot(); if (sp) return [sp[0] - 6, sp[1]]; } return SH.deshenDump || [118, -540]; };
      SH.deshenDumpAt = DUMP_AT;
      // DUMP_GROUND_700 (הסריקה של 19.12.2026): מחוץ להר הבית אין ״רצפה״ ברשימת הרצפות של ההדגמה, ולכן גובה ברירת המחדל (13.5) ניתן לשפך
      // הדשן ולכהן - והם ריחפו כארבעים אמה מעל הקרקע שם (נמדד: הקרקע בגובה 30- בערך). עכשיו הגובה נמדד בקרן מלמעלה אל הקרקע המוצגת
      const _grR = new Raycaster(), _grC = new Map();
      const groundRay = (x, z) => { const k = Math.round(x * 2) + "," + Math.round(z * 2); if (_grC.has(k)) return _grC.get(k);
        let y = MK; try { _grR.set(new Vector3(x, 400, z), new Vector3(0, -1, 0)); _grR.far = 900; _grR.camera = ctx2.camera;
          for (const h of _grR.intersectObjects(ctx2.root.children, true)) { const o = h.object; if (!o.isMesh || o.isSprite) continue; let ok = true; for (let q = o; q; q = q.parent) if (q.visible === false || (W && q === W.group) || q.name === "beitHadeshen") { ok = false; break; } if (!ok) continue; y = h.point.y; break; } } catch (_) {}   // DUMP_BURIED_701 (דיווח, 22.12.2026: ״המוציא את הדשן נכנס לתוך ערמת האפר, וכן ביציאתו״): בית הדשן הקבוע אינו קרקע - הקרן פגעה בראש ערמתו (שתי אמות ומעלה), וכל השפך של ההדגמה עמד בגובה הזה והכהן היה קבור בו עד צווארו
        _grC.set(k, y); return y; };
      const GH = (x, z) => [x, z, 1000 + groundRay(x, z)];   // נקודת דרך בגובה הקרקע המדויק (floorAt: h >= 900)
      // ---- SHL_INN_702 (יוני, 28.12.2026, על השאלה ״האם להראות גם דמות של בעל הבית שמקבל את העור?״ - ״כן״): סוף השלמים. הבעלים מביא את עור השלמים אל בית אכסניתו
      // שבירושלים, ובעל האושפיזא נוטל אותו מידו. יומא יב. (107:258): ״אין משכירין בתים בירושלים לפי שאינה שלהן. רבי אלעזר בר (צדוק) אומר: אף לא מטות. לפיכך, עורות קדשים —
      // בעלי אושפיזכנין נוטלין אותן בזרוע. אמר אביי: שמע מינה, אורח ארעא למישבק איניש גולפא ומשכא לאושפיזיה״; רש״י (2157:336): ״עורות קדשים - של שלמי חגיגה ושמחה שעולי
      // רגלים שוחטין ואוכלין שם״; הריטב״א (1940:145): ״והוא הדין של תודות ושלמים שלהם... בעלי אושפיזין נוטלין אותו בזרוע משום שכר מטות״. הבית - shared/frag/inn-house.js.
      // המקום, השעה והתנועות - בחירת מודל. הרחובות והבתים שסביבו - shared/frag/ir-sheni.js (״כל ירושלים... שיהיה רצף, מלא בתים״)
      const INN_GY = tm_terrainTri(ctx2, 220);
      const LANE = (x, z) => [x, z, 1000 + INN_GY(x, z) + 0.14], INN_P = (x, z) => [x, z, 1000 + (W.inn && W.inn.FL != null ? W.inn.FL : INN_GY(INN_AT[0], INN_AT[1]) + 0.6)], INN_ST = () => [INN_AT[0], INN_AT[1] + 0.34, 1000 + (W.inn && W.inn.FL != null ? W.inn.Y0 + W.inn.ST : INN_GY(INN_AT[0], INN_AT[1]) + 0.35)];
      const INN_Q = () => LANE(INN_AT[0] - 0.95, INN_AT[1] + 2.3), INN_G = () => LANE(INN_AT[0] - 0.95 + HAND_GAP, INN_AT[1] + 2.3);
      stg("shlH", "שלמים — העור, לבעל האושפיזא", 17.5, [[0.2, "העור — לבעלים, והוא מביא אותו אל בית אכסניתו שבירושלים"], [5.6, "״לפיכך, עורות קדשים — בעלי אושפיזכנין נוטלין אותן בזרוע״ (יומא יב.); ריטב״א: ״משום שכר מטות״"], [11.6, "״אורח ארעא למישבק איניש גולפא ומשכא לאושפיזיה״ (שם) — דרך ארץ שהאורח מניח לבעל הבית את הקנקן ואת העור"]]);
      SC.shlH = (a) => {
        a.set("inn", 1, 0);
        const X = INN_AT[0], Z = INN_AT[1], Q = INN_Q(), G = INN_G(), wayIn = [LANE(-1.5, 501.2), LANE(-6.0, 504.2), LANE(-13.5, 506.3), LANE(X + 5.0, Z + 3.2), G], s0 = LANE(-0.4, 498.8);
        a.at("own", s0[0], s0[1], -HP, 0, { y: s0[2] - 1000 });
        a.hold("own", "hide", "R", 0); a.pose("own", "carry", 0, 9.6);
        a.walk("own", [s0, ...wayIn], 0.1, 7.4, { carry: true, yaw: -HP });
        // בעל הבית יוצא אליו: מן החדר, אל הסף, ובמעלה אל הרחוב
        const in0 = INN_P(X + 0.35, Z - 3.6), in1 = INN_P(X, Z - 0.5);
        a.at("inn", in0[0], in0[1], 0, 0, { y: in0[2] - 1000 });
        a.walk("inn", [in0, in1, INN_ST(), LANE(X - 0.45, Z + 1.3), Q], 4.0, 7.2, { yaw: HP });
        a.handTo("own", "inn", "hide", G, Q, 9.6);
        a.hold("inn", "hide", "R", 9.6); a.pose("inn", "carry", 9.6);
        // הוא מכניס את העור אל הבית, והאורח נכנס אחריו
        a.walk("inn", [Q, LANE(X - 0.45, Z + 1.3), INN_ST(), in1, INN_P(X + 0.8, Z - 2.6)], 11.2, 14.4, { carry: true, yaw: HP });
        a.walk("own", [G, LANE(X + 0.55, Z + 1.35), INN_ST(), in1, INN_P(X - 0.6, Z - 2.2)], 13.6, 16.9, { yaw: Math.PI });
        a.tag("own", "הבעלים — עור השלמים על ידיו", 0.3, 6.8);
        a.tag("inn", "בעל האושפיזא — נוטל את העור", 7.4, 11.4);
      };
      CAMK.shlH = () => {
        // מן האוויר מעל הגגות שמדרום לשדרה, אל תוך השדרה, ואל הפתח; ובסוף - לאורך השדרה, אל הכבש ואל כותל הר הבית
        const X = INN_AT[0], Z = INN_AT[1], y = INN_GY(X, Z + 1);
        return [[0, [X - 26, y + 30, Z + 58], [X + 16, y + 14, Z - 34]], [3.4, [X - 18.5, y + 19, Z + 31], [X + 11, y + 6.5, Z - 7]] /* INN_ROOF_702: חיתוך אל השדרה - עד כאן ירדה העין דרך הסוכך שעל גג הבית שמדרום לה, והוא מילא את התמונה */, [3.45, [X - 10.4, y + 6.9, Z + 7.0], [X + 5.2, y + 2.8, Z + 1.7]], [5.2, [X - 9.0, y + 6.4, Z + 7.2], [X + 3.5, y + 2.6, Z + 1.6]], [7.0, [X - 4.6, y + 3.7, Z + 7.6], [X + 0.4, y + 1.9, Z + 1.6]], [8.6, [X - 3.4, y + 3.6, Z + 8.0], [X + 0.05, y + 1.38, Z + 1.8]], [11.2, [X - 3.4, y + 3.6, Z + 8.0], [X + 0.05, y + 1.38, Z + 1.8]],
          [14.0, [X - 4.0, y + 3.7, Z + 7.9], [X + 0.4, y + 1.9, Z + 0.4]], [17.5, [X - 9.5, y + 5.2, Z + 6.6], [X + 6, y + 3.4, Z - 0.6]]];
      };
      TM.innLim = () => { const y = INN_GY(INN_AT[0], INN_AT[1] + 1); return { low: y - 4, pts: [[INN_AT[0] - 28, y - 2, INN_AT[1] + 62], [INN_AT[0] + 18, y - 2, INN_AT[1] + 62]] }; };   // INN_LIMITS_702
      VIEW.shlH = () => { const y = INN_GY(INN_AT[0], INN_AT[1] + 1); return [[INN_AT[0] - 9.5, y + 5.2, INN_AT[1] + 6.6], [INN_AT[0] + 6, y + 3.4, INN_AT[1] - 0.6]]; };
      stg("dshT", "הוצאת הדשן — העלאת האפר על התפוח", 21.5, [[0.2, KD.kid], [9.2, KD.tap], [15.4, KD.rashi]]);
      // DESHEN_REBUILD_700 (יוני, 19.12.2026: ״לא רואים שם את הכהנים הולכים לא את המסלול של המזבח עד שכל אחד בעמדתו להוציא את הדשן...
      // בתחיל ההדגמה יש כמה שני׳ שאין שום תצוגה משתנית רק כתובת״; ״תבדוק שכל מה שרצית לבנות באמת נבנה״): השלב נבנה מחדש, ולא עוד שלב
      // התפוח של עבודת הבוקר כמות שהוא. מן השנייה הראשונה הם מקדשים מן הכיור, נוטלים את הכלים, והולכים אל הכבש ועולים בו - והמבט הולך
      // עמם: הכיור, רגל הכבש, הכבש, וראש המזבח - עד שכל אחד בעמדתו סביב התפוח, ומעלים את האפר. המבטים - בחירת מודל
      // DESHEN_REAL_700 (יוני, 20.12.2026, עם שש תמונות: ״יש שם כהן שמרחף מעל המערכה, המחתה עצמה, הכף הפוכה הוא לא באמת שופך את הדשן,
      // הכהן נכנס לתוך הפסחתר הזה. אין מצב שמוציאים דשן, והם לא באמת לוקחים ממנו מתוך הסלסלה, והדשן מתקטן והם נשארים עדיין רחוקים. הקידוש
      // הידיים והרגליים הוא בתוך הזה, לא יורד מים״; ״רק דשן״) - ההדגמה כולה נבנתה שוב:
      //  א. הקידוש: הכהנים נדחקו אל בסיס הכיור (KID_FLOOR_700), והזרם חיפש דמויות אחרות (KID_WATER_FIG_700) - עכשיו כל אחד במקומו, והמים
      //     יורדים מן הדד על ידיו ורגליו; והכתובית הראשונה - ״מהרו וקדשו ידיהן ורגליהן מן הכיור״ (תמיד ב, א), לא התפוח;
      //  ב. המקומות סביב התפוח - בדרומו ובמערבו, מול המבט: הרביעי עמד מצפון לתפוח ומאחורי המערכה הגדולה, ומן המבט נראה כמרחף מעליה;
      //     והדרך אליהם - סביב התפוח, לא דרכו;
      //  ג. הכף - קערה פתוחה למעלה (SCOOP_BOWL_700), וגריפה של ממש (scoop): יורדת אל האפר, עולה מלאה, עוברת אל מקום השפיכה, נוטה על
      //     צדה - והאפר נופל; הערמה שממנה נוטלים קטנה רק בכל גריפה, ומה שמקבל גדל רק בכל שפיכה;
      //  ד. הפסכתר והכהנים שעל שרשרותיו נעים יחד, במרחק קבוע לאורך הדרך (עד כאן כל אחד בשעון שלו - והמושך נכנס לתוך הפסכתר על הכבש);
      //  ה. בשפך הדשן הסל מונח על הקרקע ונוטה לאט, והאפר יוצא ממנו ונערם לפניו - ערמה עגולה (ASH_ROUND_700).
      // המקומות, הדרכים, התנועות והזמנים - בחירת מודל
      const TAP_MAX7 = 1.2, TAP_END7 = 1.0, HEAP_R7 = 4.5 * Math.sqrt(TAP_MAX7);   // (רדיוס התפוח 4.5 וגובהו 3 - 40-altar.js; N.tap מגדיל את הרדיוס בשורש ואת הגובה כמות שהוא)
      // YOSE_ALTAR_701: במזבח הראשון של רבי יוסי כל מה שבראש המזבח מוקטן לחמש שישיות, וגם התפוח. לפי זה המרחקים ממנו - עד כאן גרפו שם באוויר, לידו
      const KH7 = () => (isYose() ? 5 / 6 : 1);
      const heapR7 = (tp) => 4.5 * Math.sqrt(tp) * KH7(), heapY7 = (r, tp) => TOP + 3 * tp * Math.sqrt(Math.max(0, 1 - (r / heapR7(tp)) * (r / heapR7(tp))));
      const HC7 = () => A(ACX, ACZ);   // אמצע התפוח (בעולם ההדגמה)
      // DESHEN_REAL_700 (ב): ארבעת המקומות - מדרום־מערב עד מערב (המערכה הגדולה במזרח, והמבט מדרום־מערב), 6.1 מאמצע התפוח
      const TAP_F7 = [0.62, 0.78, 0.94, 1.1], TAP_RP7 = 6.1, TOOL4 = ["tool1", "tool3", "tool5", "tool6"];
      const lerp3 = (p, q, u) => [lerp(p[0], q[0], u), lerp(p[1], q[1], u), lerp(p[2], q[2], u)];
      // SCOOP_700: גריפה אחת בכל `per` שניות, מ־t0 עד t1 (רק גריפות שלמות). n - מספר הגריפה; took - כמה נלקחו (הכף מלאה), poured - כמה נשפכו
      const scoopN = (tau, t0, t1, per) => {
        const full = Math.max(0, Math.floor((t1 - t0) / per + 1e-6));
        if (tau < t0) return { n: 0, u: -1, full, took: 0, poured: 0 };
        const T = tau - t0, n = Math.floor(T / per), u = T / per - n;
        if (n >= full) return { n: full, u: -1, full, took: full, poured: full };
        return { n, u, full, took: n + (u >= 0.34 ? 1 : 0), poured: n + (u >= 0.78 ? 1 : 0) };
      };
      // SCOOP_700: הכהן גורף בשתי ידיים: הכף יורדת אל האפר שב־src(n), נוטלת ממנו (0.26-0.40), עולה ועוברת אל מעל dst(n) (0.40-0.66), נוטה
      // על צדה - והאפר נופל אל dst (0.66-0.84), וחוזרת (0.84-1). src / dst - [x, y, z] בעולם ההדגמה (פני האפר שנוטלים ממנו, והמקום שהאפר
      // נופל עליו); hi - גובה הכף מעל dst בשעת השפיכה. side - לאיזה צד הכף נוטה
      const scoop = (a, k, t0, t1, per, src, dst, side, hi = 0.5) => a.work(k, (tau) => {
        const f = W.figs[k].st, S = scoopN(tau, t0, t1, per); let sn = Math.sin(f.yaw), c = Math.cos(f.yaw);
        const n = Math.min(S.n, Math.max(0, S.full - 1)), P = src(n), Q = dst(n);
        const hov = [P[0] - sn * 0.15, P[1] + 0.45, P[2] - c * 0.15], up = [P[0] - sn * 0.25, P[1] + 0.32, P[2] - c * 0.25], over = [Q[0], Q[1] + hi, Q[2]];
        let D3 = hov, roll = 0, load = 0, fall = null, fallK = 1;
        const u = S.u;
        if (u < 0) D3 = hov;
        else if (u < 0.26) D3 = lerp3(hov, P, smooth(u / 0.26));
        else if (u < 0.4) { const v = smooth((u - 0.26) / 0.14); D3 = lerp3(P, up, v); load = v; }
        else if (u < 0.66) { const v = smooth((u - 0.4) / 0.26); D3 = lerp3(up, over, v); D3[1] += Math.sin(v * Math.PI) * 0.2; load = 1; }
        else if (u < 0.84) {
          const v = smooth((u - 0.66) / 0.18); D3 = over; roll = side * 2.0 * v; load = 1 - v;
          if (v > 0.2) { const w = clamp((v - 0.2) / 0.8, 0, 1); fall = [over[0], over[1] - 0.08 - (over[1] - 0.08 - Q[1]) * w * w, over[2]]; fallK = 1 - 0.45 * w; }
        } else { const v = smooth((u - 0.84) / 0.16); D3 = lerp3(over, hov, v); roll = side * 2.0 * (1 - v); }
        // SCOOP_TURN_801 (סריקה, E-027): הגורף פונה עם הכף - אל התפוח כשהוא נוטל, ואל הפסכתר כשהוא שופך (עד 45 מעלות לכל צד). עד כאן עמד בזווית שביניהם, וידו נחצתה אל הצד השני עד שנראה שוכב
        { let dy = Math.atan2(D3[0] - f.x, D3[2] - f.z) - f.yaw; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI; f.yaw += clamp(dy, -0.8, 0.8); sn = Math.sin(f.yaw); c = Math.cos(f.yaw); }
        const H0 = [f.x + sn * 0.4 - c * 0.22, f.y + 1.7, f.z + c * 0.4 + sn * 0.22];
        const vx = D3[0] - H0[0], vy = D3[1] - H0[1], vz = D3[2] - H0[2], L = Math.hypot(vx, vy, vz) || 1, d = [vx / L, vy / L, vz / L];
        const drop = f.y + 1.1 - D3[1];
        return { R: [D3[0] - d[0] * 1.12, D3[1] - d[1] * 1.12, D3[2] - d[2] * 1.12], L: [D3[0] - d[0] * 0.62, D3[1] - d[1] * 0.62, D3[2] - d[2] * 0.62], lean: 0.08, bend: clamp(0.1 + drop * 0.2, 0.1, 0.5), stoop: true, roll, load, fall, fallK };   // (stoop - כפוף ככל שידיו צריכות להגיע: STAND_BENT_700)
      }, t0, t1);
      // (גריפה הלוך ושוב בלי לשאת דבר - נשארה רק לשלבים שאינם מעבירים אפר)
      const rake = (a, k, t0, t1, dip, lift, per) => a.work(k, (tau) => {
        const f = W.figs[k].st, u = 0.5 - 0.5 * Math.cos((tau - t0) * (Math.PI * 2 / (per || 2.4)));
        const D3 = [lerp(dip[0], lift[0], u), lerp(dip[1], lift[1], u) + Math.sin(u * Math.PI) * 0.12, lerp(dip[2], lift[2], u)];
        const sn = Math.sin(f.yaw), c = Math.cos(f.yaw), H0 = [f.x + sn * 0.4 - c * 0.22, f.y + 1.7, f.z + c * 0.4 + sn * 0.22];
        const vx = D3[0] - H0[0], vy = D3[1] - H0[1], vz = D3[2] - H0[2], L = Math.hypot(vx, vy, vz) || 1, d = [vx / L, vy / L, vz / L];
        return { R: [D3[0] - d[0] * 1.12, D3[1] - d[1] * 1.12, D3[2] - d[2] * 1.12], L: [D3[0] - d[0] * 0.62, D3[1] - d[1] * 0.62, D3[2] - d[2] * 0.62], lean: 0.1, bend: 0.3 + 0.35 * (1 - u) };
      }, t0, t1);
      const T_SC7 = (i) => 9.3 + i * 0.45, PER_T7 = 2.4, T1_T7 = 21.4;
      SC.dshT = (a) => {
        dayAltar(a);
        const HC = HC7();
        // the heap rises with each pour (SCOOP_700)
        let pr = 0, fu = 0;
        for (let i = 0; i < 4; i++) { const S = scoopN(a.tau, T_SC7(i), T1_T7, PER_T7); pr += S.poured; fu += S.full; }
        const tapNow = TAP_END7 + (TAP_MAX7 - TAP_END7) * pr / Math.max(1, fu);
        a.set("tap", tapNow, 0);
        // DESHEN_FILE_702 (M-091, סריקת המפריך): ארבעתם הולכים זה אחר זה, באותה מהירות: הקרוב לדרך יוצא ראשון, והוא גם המרחיק ללכת סביב התפוח. עד כאן יצא הרחוק ראשון, וכולם
        // הגיעו יחד - ומן הכיור עד רגל הכבש הלכו זה בתוך זה (0.01 עד 0.4 אמה), ונראו כאיש אחד
        const RP7 = TAP_RP7 * KH7(), END7 = B4.map((_, i) => { const f = TAP_F7[i] * Math.PI; return [HC[0] + Math.cos(f) * RP7, HC[1] + Math.sin(f) * RP7]; });
        const WAY7 = B4.map((_, i) => {
          // the way: to the ramp's foot and up its east half (EAST_UP_211); from its head round the heap's south-west on a ring 7.3 from its
          // middle, to his place (DESHEN_REAL_700 ב: until now straight from the ramp's head, through the heap)
          const w = KID.flatSpot(BRO_SP[i]).p, f = TAP_F7[i] * Math.PI, hd = A(58.2 + i * 0.9, 12.2), arc = [], g0 = Math.atan2(hd[1] - HC[1], hd[0] - HC[0]);
          for (let g = g0 + 0.3; g < f - 0.08; g += 0.3) arc.push([HC[0] + Math.cos(g) * 7.3 * KH7(), HC[1] + Math.sin(g) * 7.3 * KH7()]);
          return avoidKiyor([w, ...route(w, A(58.0 + i * 0.9, 41.4)).slice(1), hd, ...arc, END7[i]]);
        }), LEN7 = WAY7.map((p) => pathOf(p).len), ST7 = (i) => 2.3 + (3 - i) * 0.16, V7 = Math.max(...LEN7.map((l, i) => l / (T_SC7(i) - 0.1 - ST7(i))));
        B4.forEach((k, i) => {
          const q = KID.flatSpot(BRO_SP[i]), w = q.p;
          a.go(k, w, 0, 0.1, { yaw: q.yaw });   // (במקומו ליד הכיור - כמו בעבודת הבוקר: המקום כפי שהכיור מוצג)
          a.pose(k, "kiddush", 0.2, 2.1);
          a.hold(k, TOOL4[i], "R", 2.3);
          const f = TAP_F7[i] * Math.PI, cs = Math.cos(f), sn = Math.sin(f), yw = Math.atan2(-cs, -sn);
          a.walk(k, WAY7[i], ST7(i), ST7(i) + LEN7[i] / V7, { hold: true, yaw: yw });
          // SCOOP_700: the ash on the altar's top before him (ashP), up onto the heap's slope - the little heap smaller with each scoop
          const pp = [HC[0] + cs * 5.0 * KH7(), HC[1] + sn * 5.0 * KH7()], S = scoopN(a.tau, T_SC7(i), T1_T7, PER_T7), kk = 1 - 0.8 * S.took / Math.max(1, S.full);
          a.put("ashP" + i, pp[0], TOP, pp[1], 0, f); a.scale("ashP" + i, kk, 0); a.gone("ashP" + i, 21.45);
          scoop(a, k, T_SC7(i), T1_T7, PER_T7, () => [pp[0] + cs * 0.12, TOP + 0.05 + 0.1 * kk, pp[1] + sn * 0.12], () => { const r = 4.25 * KH7(); return [HC[0] + cs * r, heapY7(r, tapNow) + 0.04, HC[1] + sn * r]; }, i % 2 ? 1 : -1, 0.45);
        });
        a.set("kidWater", 4, 0.3); a.set("kidWater", 0, 2.1);
        a.fx("water", 0.4); a.fx("coals", 10.4); a.fx("coals", 14.0); a.fx("coals", 17.6);
        a.tag("b1", "מקדשים ידיהם ורגליהם, ועולים למזבח", 0.2, 9.1);
        a.tag("b1", "מעלים את האפר על גבי התפוח", 9.2, 21.5);
      };
      // the pesachter's way (DESHEN_REAL_700 ד): from the heap's south foot over the altar's top to the ramp's head, down the ramp (its middle)
      // and on the floor to the foot - one way for it and for the two on its chains: b1 1.95 before it, b2 1.75 after it
      const PSK_TOP = () => { const HC = HC7(); return [HC[0] - 0.4, HC[1] + HEAP_R7 * KH7() + 1.05]; },   /* (at the heap's south foot: 0.27 clear of it when it is highest, toward the ramp) */ PSK_HEAD = () => A(56.2, 11.6), PSK_FOOT = () => A(56.2, 45.2);
      const PSK_PTS = () => [PSK_TOP(), PSK_HEAD(), A(56.2, 42.4), PSK_FOOT()];
      const polyAt = (pts, s) => {   // [x, z, yaw, segment] at the length s along the line (before its start / after its end - on its first / last piece)
        let acc = 0;
        for (let i = 0; i < pts.length - 1; i++) {
          const p0 = pts[i], p1 = pts[i + 1], L = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1e-6;
          if (s <= acc + L || i === pts.length - 2) { const u = (s - acc) / L; return [p0[0] + (p1[0] - p0[0]) * u, p0[1] + (p1[1] - p0[1]) * u, Math.atan2(p1[0] - p0[0], p1[1] - p0[1]), i]; }
          acc += L;
        }
        return [pts[0][0], pts[0][1], 0, 0];
      };
      const polyLen = (pts) => { let L = 0; for (let i = 0; i < pts.length - 1; i++) L += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); return L; };
      const PSK_T0 = 9.6, PSK_V = 3.0, PSK_AHEAD = 1.95, PSK_BEHIND = 1.75, T_SCP = [2.3, 3.1], PER_P7 = 1.8, T1_P7 = 8.2;
      stg("dshP", "הוצאת הדשן — הורדת הערמה בפסכתר", 26, [[0.2, KD.rambam], [9.0, KD.psk], [15.0, KD.bart]]);
      SC.dshP = (a) => {
        dayAltar(a);
        const HC = HC7(), t0 = PSK_TOP(), hd = PSK_HEAD(), ft = PSK_FOOT(), yTop = TOP + 0.02, PTS = PSK_PTS(), LEN = polyLen(PTS);
        const slope = Math.atan2(yTop - floorAt(ft[0], ft[1]), Math.hypot(ft[0] - hd[0], ft[1] - hd[1]));
        // SCOOP_700: the two fill it from the heap - the heap smaller with each scoop, the pesachter fuller with each pour
        const S1 = scoopN(a.tau, T_SCP[0], T1_P7, PER_P7), S2 = scoopN(a.tau, T_SCP[1], T1_P7, PER_P7), FU = Math.max(1, S1.full + S2.full);
        const tapNow = TAP_MAX7 - (TAP_MAX7 - TAP_END7) * (S1.took + S2.took) / FU, fillNow = (S1.poured + S2.poured) / FU;
        a.set("tap", tapNow, 0); a.set("pskFill", fillNow, 0);
        const p1 = [t0[0] - 1.45, t0[1] - 0.35], p2 = [t0[0] + 1.45, t0[1] - 0.35];
        // (b2 from his place west of the heap round the south of the pesachter - not through it, and not through b1)
        a.walk("b1", [a.from("b1", p1), p1], 0, 2.2, { yaw: 0 });
        a.walk("b2", [a.from("b2", p2), [t0[0] - 3.2, t0[1] + 1.6], [t0[0], t0[1] + 2.1], [t0[0] + 1.8, t0[1] + 1.3], p2], 0, 3.0, { yaw: 0 });
        a.hold("b1", "tool1", "R", 0); a.hold("b2", "tool3", "R", 0);   // (שתי מגרפות - tool3: המגרפה השנייה)
        const dipOf = (p) => (n) => { const R = Math.max(heapR7(tapNow) - 0.35, Math.hypot(p[0] - HC[0], p[1] - HC[1]) - 1.7), g = Math.atan2(p[1] - HC[1], p[0] - HC[0]);   /* DIP_REACH_801 (סריקה, E-027): לא רחוק מ־1.7 אמה מן הגורף - כשהתפוח קטן גורפים מן האפר שבשוליו; עד כאן השני התכופף אליו עד שנראה שוכב */ return [HC[0] + Math.cos(g) * R, heapY7(R, tapNow) + 0.03, HC[1] + Math.sin(g) * R]; };
        const into = (sd) => () => [t0[0] + sd * 0.15, yTop + 0.55 - 0.32 * (1 - Math.min(1, fillNow)) + 0.06, t0[1]];
        const faceOf = (p) => { const q = dipOf(p)(0), m = [(q[0] + t0[0]) / 2, (q[2] + t0[1]) / 2]; return Math.atan2(m[0] - p[0], m[1] - p[1]); };
        a.face("b1", faceOf(p1), 2.2); a.face("b2", faceOf(p2), 3.0);
        scoop(a, "b1", T_SCP[0], T1_P7, PER_P7, dipOf(p1), into(-1), 1, 0.55);
        scoop(a, "b2", T_SCP[1], T1_P7, PER_P7, dipOf(p2), into(1), -1, 0.55);
        a.fx("coals", 3.4); a.fx("coals", 5.6); a.fx("coals", 7.2);
        a.put("tool1", p1[0] - 0.9, yTop, p1[1] + 0.6, 8.3, 0.4); a.put("tool3", p2[0] + 0.9, yTop, p2[1] + 0.6, 8.3, -0.4);   // (המגרפות מונחות על ראש המזבח)
        // the way down (DESHEN_REAL_700 ד): s - how far the pesachter has gone; b1 before it, his face to it, pulling; b2 after it, holding
        const s = clamp((a.tau - PSK_T0) * PSK_V, 0, LEN), at = polyAt(PTS, s);
        const yAt = (q) => (q[3] === 0 ? yTop : floorAt(q[0], q[1]) + 0.02);
        a.put("psk", at[0], yAt(at), at[1], 0, at[2], at[3] === 1 ? slope : 0);
        const F0 = polyAt(PTS, PSK_AHEAD), B0 = polyAt(PTS, 0.55);
        a.walk("b1", [p1, [p1[0] + 0.15, t0[1] + 1.6], [F0[0], F0[1]]], 8.4, PSK_T0, { yaw: F0[2] + Math.PI });   // (round the pesachter's west side, to before it)
        a.walk("b2", [p2, [B0[0], B0[1]]], PSK_T0, PSK_T0 + (2.3 / PSK_V), { yaw: B0[2] });   // (to after it, once it has gone 2.3 from where it stood)
        if (a.tau >= PSK_T0) { const q = polyAt(PTS, s + PSK_AHEAD); a.at("b1", q[0], q[1], q[2] + Math.PI, 0); }
        if (a.tau >= PSK_T0 + 2.3 / PSK_V) { const q = polyAt(PTS, s - PSK_BEHIND); a.at("b2", q[0], q[1], q[2], 0); }
        // the hands on the chains: each holds his chain before his chest with both hands, his face to the vessel (PSK_CHAINS_700)
        const tEnd = PSK_T0 + LEN / PSK_V;
        if (a.tau >= PSK_T0 && a.tau < tEnd + 0.4) N.pskHold = { f: "b1", b: a.tau >= PSK_T0 + 2.3 / PSK_V ? "b2" : null };
        const hands7 = (k) => (tau) => { const f = W.figs[k].st, sn = Math.sin(f.yaw), c = Math.cos(f.yaw); return { R: [f.x + sn * 0.44, f.y + 1.72, f.z + c * 0.44], L: [f.x + sn * 0.56 + c * 0.05, f.y + 1.62, f.z + c * 0.56 - sn * 0.05], lean: -0.05 }; };
        a.work("b1", hands7("b1"), PSK_T0, tEnd + 0.4);
        a.work("b2", hands7("b2"), PSK_T0 + 2.3 / PSK_V, tEnd + 0.4);
        a.tag("b1", "גורפין את הערמה בפסכתר", 2.3, 8.2);
        // TAGS_APART_700 (סריקת 18.12.2026, ממצא 19: שתי התוויות ״מושך בשרשרת״ ו״אוחז בה מלמעלן״ זו על זו - השניים צמודים לפסכתר): התוויות
        // זו אחר זו, כל אחת בחצי הזמן, באותן מילים
        a.tag("b1", "מושך בשרשרת ויורד", 12.8, 17.9); a.tag("b2", "אוחז בה מלמעלן, שלא תתגלגל", 17.9, tEnd);
      };
      stg("dshO", "הוצאת הדשן — בבגדים אחרים, ממלא ויוצא", 17.5, [[0.2, KD.beg], [6.0, KD.any], [12.0, KD.lazy]]);
      const T_SCO = 3.3, PER_O7 = 1.8, T1_O7 = 8.8;
      const DSH_OUT = () => { const f = PSK_FOOT(), st = [f[0] + 1.75, f[1]], q1 = A(66.0, 45.2), q2 = A(74.6, 42.5), q3 = A(76.6, 37), zR = 49.9;   // (DESHEN_ROUND_701, למטה)
        return q2[1] > zR - 3.5 ? [st, q1, [70.4, Math.min(q1[1], zR)], [76.6, Math.min(q3[1], zR - 0.4)], A(76.6, -22), A(75.0, -40)] : [st, q1, q2, q3, A(76.6, -22), A(75.0, -40)]; };
      SC.dshO = (a) => {
        dayAltar(a); a.set("tap", TAP_END7, 0);
        const ft = PSK_FOOT(), y0 = floorAt(ft[0], ft[1]) + 0.02, yawDown = Math.atan2(ft[0] - PSK_HEAD()[0], ft[1] - PSK_HEAD()[1]);
        // SCOOP_700: from the pesachter into the basket - the basket fuller with each pour, the pesachter a little emptier with each scoop
        const S = scoopN(a.tau, T_SCO, T1_O7, PER_O7), kup = S.poured / Math.max(1, S.full), psk = 1 - 0.2 * S.took / Math.max(1, S.full);
        a.set("pskFill", psk, 0); a.set("kupFill", kup, 0);
        a.put("psk", ft[0], y0, ft[1], 0, yawDown, 0);
        // east of it, his face to it (west): the basket on the floor before him, to his left, clear of the pesachter (0.3 between them)
        const st = [ft[0] + 1.75, ft[1]], bk = [ft[0] + 0.9, ft[1] + 1.1];
        a.walk("dx", [[ft[0] + 10, ft[1] - 0.4], [ft[0] + 5, ft[1] - 0.2], st], 0, 3.0, { hold: true, yaw: -HP });
        a.hold("dx", "kup", "L", 0); a.hold("dx", "tool7", "R", 0);
        a.put("kup", bk[0], null, bk[1], 3.1);
        scoop(a, "dx", T_SCO, T1_O7, PER_O7, () => [ft[0] + 0.12, y0 + 0.55 - 0.32 * (1 - psk) + 0.05, ft[1] + 0.05], () => [bk[0], y0 + 0.3 * Math.max(0.15, kup) + 0.05, bk[1]], -1, 0.5);
        a.fx("coals", 4.4); a.fx("coals", 6.2); a.fx("coals", 8.0);
        a.put("tool7", ft[0] + 0.9, null, ft[1] - 1.1, 8.9, 1.2);   // (המגרפה מונחת ליד הפסכתר)
        a.at("dx", st[0], st[1], -HP, 8.9);
        a.pose("dx", "place", 9.0, 9.5);
        a.hold("dx", "kup", "R", 9.4);
        a.pose("dx", "carry", 9.5);
        // out: east along the altar's south, north along its east (clear of the priests' table), toward the court's north
        // DESHEN_ROUND_701 (הסריקה הכללית, 23.12.2026): הדרך עברה בתוך חדר המסיבה ובית הטבילה שבדרום־מזרח העזרה - דרך כותלו המערבי, מעל פי
        // המסיבה, ודרך כותלו הצפוני - והמבט הולך אחריו בדיוק שם (כך כבר ב־7.0.0, ובכל שלוש השיטות שבלשכות המדיחין והפרוה). החדר, כפי שהוא
        // מוצג: x מ־72 עד 82.5, ומ־z 51.4 דרומה עד כותל העזרה. עכשיו הדרך עוקפת את פינתו הצפונית־מערבית, כאמה וחצי ממנה. המספרים של העקיפה
        // הם מספרי המקום עצמו (החדר אינו זז עם המזבח); כשהמזבח עומד צפונה מכאן (״ממוצע״, ״כולו בצפון״) הדרך הישנה רחוקה מן החדר ונשארת
        const out = DSH_OUT();
        a.walk("dx", out, 9.6, 17.4, { carry: true });   // (אחרי העקיפה - על הרצפה, ממזרח לשורות האיצטבאות, לא על גביהן)
        a.tag("dx", TM.begadim === "rl" ? "כתונת ומכנסים — ממלא מן הדשן" : "כהן בבגדים אחרים — ממלא מן הדשן", 3.2, 9.5);
        a.tag("dx", "ויוצא", 9.6, 17.4);
      };
      stg("dshW", "הוצאת הדשן — אל שפך הדשן, חוץ לירושלים", 19, [[0.2, KD.where], [6.4, KD.gently], [12.0, KD.lazy]]);
      SH.deshenGround = groundRay;
      SC.dshW = (a) => {
        a.set("dump", 1, 0);
        const [dx0, dz0] = DUMP_AT(), st = [dx0 + 1.0, dz0 + 10.2];   // (at the big heap's edge - its radius 9)
        // the way: a hundred and ten amot northward over the open ground (shown fast), to the heap's edge
        a.at("dx", dx0 - 8, dz0 + 120, Math.PI, 0, { y: groundRay(dx0 - 8, dz0 + 120) });
        a.hold("dx", "kup", "R", 0); a.pose("dx", "carry", 0);
        a.walk("dx", [GH(dx0 - 8, dz0 + 120), GH(dx0 - 6, dz0 + 95), GH(dx0 - 3, dz0 + 70), GH(dx0, dz0 + 45), GH(dx0 + 0.6, dz0 + 25), GH(st[0], st[1])], 0.1, 6.8, { carry: true, yaw: Math.PI });
        // (רמב״ם תמידים ב, טו: ״ולא יפזרנו שם שנאמר ושמו. שיניחנו בנחת״) - DESHEN_REAL_700 ה: הוא מתכופף ומניח את הסל על הקרקע לפניו
        // (7.0-7.5), מטה אותו לאט על שפתו הצפונית אל התל (7.6-8.9) - והאפר יוצא ממנו ונערם לפי פיו, ערמה עגולה שגדלה כשהסל מתרוקן;
        // מעמיד אותו (9.3-9.9), נוטל אותו והולך. עד כאן ידיו ירדו והאפר הופיע על הקרקע בבת אחת, והסל לא נטה
        const B = [st[0], st[1] - 0.66], gB = groundRay(B[0], B[1]), tau = a.tau;   // DUMP_STAND_801: הסל קרוב לרגליו, וידיו על שתי אוזניו ואחר כך על שני צדיו - ימינו במזרח, כי פניו לצפון (עד כאן הוא נשען אמה וחצי לפניו אל שפת הסל, וירד עד שנראה שוכב על התל)
        const th = 1.75 * smooth(clamp((tau - 7.6) / 1.3, 0, 1)) * (1 - smooth(clamp((tau - 9.3) / 0.6, 0, 1))), sT = Math.sin(th), cT = Math.cos(th);
        const O = [B[0], gB + 0.22 * sT, B[1] - 0.22 + 0.22 * cT];   // (the basket's foot; it turns about its north edge, which stays on the ground)
        const out = smooth(clamp((tau - 7.8) / 1.4, 0, 1));
        a.set("kupFill", 1 - out, 0);
        if (tau >= 7.5 && tau < 9.95) a.put("kup", O[0], O[1], O[2], 7.5, 0, -th);
        a.hold("dx", "kup", "R", 9.95);
        const ab = [B[0], B[1] - 0.22 - 0.5];
        a.put("ashBit", ab[0], groundRay(ab[0], ab[1]) + 0.01, ab[1], 7.9); a.scale("ashBit", 0.12 + 0.88 * out, 0);
        // his hands: on the basket's two ears while he lowers it and lifts it, and down its two sides as it turns
        a.work("dx", (tt) => {
          const u = smooth(clamp((tt - 7.0) / 0.5, 0, 1)) * (1 - smooth(clamp((tt - 9.95) / 0.4, 0, 1)));
          const k7 = th / 1.75, hy = 0.4 - 0.3 * k7, hx = 0.3 - 0.02 * k7, R = [O[0] + hx, O[1] + hy * cT + 0.04 * k7 * sT, O[2] - hy * sT + 0.04 * k7 * cT], L = [O[0] - hx, R[1], R[2]];
          const R0 = [st[0] + 0.24, gB + 1.5, st[1] - 0.55], L0 = [st[0] - 0.24, gB + 1.46, st[1] - 0.52];
          return { R: lerp3(R0, R, u), L: lerp3(L0, L, u), lean: 0, bend: 0.2 * u, stoop: true, in1: true, out1: true };   // (in1, out1: ידיו על האוזניים לפני כן ואחרי כן, ואינן עוברות דרך צדי הגוף)
        }, 7.0, 10.4);
        a.pose("dx", "carry", 10.4);
        a.walk("dx", [GH(st[0], st[1]), GH(dx0 + 0.6, dz0 + 27), GH(dx0, dz0 + 44)], 11.0, 19.0, { carry: true });   // DUMP_END_702 (29.12.2026): הולך כדרך הליכתו, והעין אחריו עד הסוף (עד כאן רץ מעבר לעין, ושמונה שניות נראה התל לבדו; ואחר כך עמד בשדה שש שניות - סריקה, D-016)
        a.tag("dx", "אל שפך הדשן — ההליכה מוצגת מהר", 0.2, 6.8);
        a.tag("dx", "מניח את הדשן בנחת", 7.0, 10.4);
      };
      const DSH_TOP = () => [V3(44.5, TOP + 6.2, 9), V3(55.2, TOP + 1.3, -3.2)];   // SCAN_702 (M-012): בו נגמרת התרומה, וממנו מתחיל מילוי הפסכתר (עד כאן קפצה המצלמה ביניהם ארבע אמות)
      CAMK.dshT = () => { const q = KID.flatSpot(BRO_SP[1]).p, top = DSH_TOP();   // (מדרום־מערב, קרוב: התפוח והכהנים סביבו - מן המזרח המערכה מסתירה)   // DESHEN_REBUILD_700: המבט הולך עם הכהנים
        // DESHEN_FILE_702 (M-091): העין גבוהה מן הכבש, ואינו מסתיר את הכיור (עד כאן כיסה חצי מן התמונה); והיא הולכת לפני הכהנים, ממזרח לדרכם, ורחוק מכנפי השער הדרומי (עד כאן עברה כנף של זהב לפניה)
        const e0 = [q[0] + 7.4, F + 9.4, q[1] + 7.2], g0 = [q[0] - 0.1, F + 1.5, q[1] + 1.5], m = V3(46.4, F + 1.6, 41);
        return [[0, e0, g0], [2.3, e0, g0], [3.7, V3(56.5, F + 9.8, 43.6), [lerp(q[0], m[0], 0.6), F + 1.6, lerp(q[1], m[2], 0.55)]], [4.8, V3(65.5, F + 9.2, 47), V3(53, F + 1.6, 40.6)],
          [6.0, V3(70, F + 11, 42), V3(59.6, F + 4.6, 31)], [7.4, V3(71, TOP + 5, 30), V3(59, TOP - 1, 16)], [9.4, ...top], [21.5, ...top]]; };
      CAMK.dshP = () => { const t = PSK_TOP(), h = PSK_HEAD(), f = PSK_FOOT();
        const nE = [t[0] - 4.4, TOP + 3.5, t[1] + 4.7], nT = [t[0] - 0.2, TOP + 1.0, t[1] - 0.9];   // DESHEN_REAL_700: קרוב בשעת המילוי - הכפות, הערמה והפסכתר
        return [[0, ...DSH_TOP()], [1.8, nE, nT], [8.3, nE, nT], [10.0, [t[0] - 7, TOP + 6, t[1] + 8], [t[0], TOP + 0.8, t[1] - 0.6]],
          [12.6, [h[0] + 10, TOP + 4.2, h[1] + 5], [h[0], TOP + 1.4, h[1] + 1]], [15.2, [h[0] + 7.5, TOP + 1.5, h[1] + 12], [h[0], TOP - 2.6, h[1] + 9]], [18, [(h[0] + f[0]) / 2 + 7.5, F + 8.2, (h[1] + f[1]) / 2 + 4], [(h[0] + f[0]) / 2, F + 5, (h[1] + f[1]) / 2 + 1]],   // (קרוב יותר: הידיים על השרשרות)
          [23, [f[0] + 10, F + 5, f[1] - 4], [f[0], F + 0.8, f[1] - 1]], [26, [f[0] + 10, F + 5, f[1] - 4], [f[0], F + 0.8, f[1] - 1]]]; };
      // DESHEN_CAM_700 (בדיקת קו הראייה, 20.12.2026): dshP ב־12.6 - העין עלתה (ראשי הכהנים נחתכו בראש התמונה); dshO ב־10.9 וב־11.9 - העין הולכת
      // אחרי הכהן (נמדד: 10.9 ב־71.5, 56; 11.5 ב־76, 51; 12.2 ב־76.6, 41) - מדרום־מערב לו ולמעלה, בעמדות שהקו מהן אליו פנוי (נמדד בקרן; מספרי עולם, לא V3 - דרכו אינה זזה עם המזבח); עד כאן עמדה ליד לשכת המדיחין, וכשפנה צפונה היה מאחוריה
      CAMK.dshO = () => { const f = PSK_FOOT(), e0 = [f[0] + 4.6, F + 3.7, f[1] - 3.9], g0 = [f[0] + 0.8, F + 0.95, f[1] + 0.4];   // DESHEN_REAL_700: קרוב יותר - הכף, הפסכתר והסל (0.95 - SCAN_702, M-012: ראש המגבעת נחתך בראש התמונה, 0.7 עד כאן)   // (מן הצפון־מזרח, בעזרה הפתוחה - לא מתוך האכסדרה שבדרום)
        // DESHEN_REAL_700: המבט שאחריו כשהוא יוצא - ממערב לדרכו ולמעלה (עד כאן ממזרח לה, x 88: מתוך הכותל והלשכות שבמזרח העזרה)
        // DESHEN_EYE_702 (הבדיקה של כל ההדגמות, 29.12.2026): כשההדגמה מתחילה בבגדים - הכהן נראה מתחילתה, בא אל הפסכתר (עד כאן בא מאחורי העין, ושתי שניות נראה הפסכתר לבדו); ובצאתו העין
        // הולכת אחריו קרוב (עד כאן מגובה שתים עשרה, והוא היה קטן)
        const first = KB.run === "dshB" ? [[0, [f[0] + 0.6, F + 4.0, f[1] - 8.6], [f[0] + 5.4, F + 1.5, f[1] - 0.3]], [2.5, [f[0] + 1.4, F + 3.9, f[1] - 7.6], [f[0] + 1.6, F + 1.2, f[1]]], [3.7, e0, g0]] : [[0, [f[0] + 10, F + 5, f[1] - 4], [f[0], F + 0.8, f[1] - 1]], [2.2, e0, g0]];
        return first.concat([[9.2, e0, g0]], seenEye("dshOut", DSH_OUT(), 9.6, 17.4, [-5.4, 5.8, -4.6], 18).slice(1)); };
      CAMK.dshW = () => { const [x, z] = DUMP_AT(), y = groundRay(x, z);
        // DESHEN_REAL_700 ה: בשעת ההנחה המבט קרוב - הסל נוטה והאפר יוצא ממנו (מדרום־מזרח, כשלוש אמות וחצי)
        const sx2 = x + 1.0, sz2 = z + 10.2 - 0.85, gs = groundRay(sx2, sz2);
        // DUMP_BURIED_701: השפך שבמזרח בתחום הזזת החצרות (WARP), והכהן עומד במקומו שלא הוזז - המבט פנה שתי אמות וחצי צפונה לו, והוא נראה
        // בשולי התמונה. המספרים כאן הפוכים להזזה, כדי שהעין תגיע אל המקום עצמו
        const un = (p) => { const q = p.slice(); try { for (let i = 0; i < 12; i++) { const w = WARP.p(q); q[0] += p[0] - w[0]; q[2] += p[2] - w[2]; } } catch (_) { return p; } return q; };
        // DESHEN_EYE_702: בדרך אל שפך הדשן העין הולכת אחריו, קרוב, והשפך נראה לפניו (עד כאן רחוקה ממנו כארבעים אמות, והוא היה נקודה)
        const W7 = [[x - 8, z + 120], [x - 6, z + 95], [x - 3, z + 70], [x, z + 45], [x + 0.6, z + 25], [x + 1.0, z + 10.2]], L7 = [0]; for (let i = 1; i < W7.length; i++) L7.push(L7[i - 1] + Math.hypot(W7[i][0] - W7[i - 1][0], W7[i][1] - W7[i - 1][1]));
        const on7 = (d) => { let i = 1; while (i < W7.length - 1 && L7[i] < d) i++; const u = clamp((d - L7[i - 1]) / (L7[i] - L7[i - 1]), 0, 1.4); return [lerp(W7[i - 1][0], W7[i][0], u), lerp(W7[i - 1][1], W7[i][1], u)]; };
        const go7 = []; for (let i = 0; i <= 9; i++) { const u = i / 9, p = on7(L7[5] * lerp(u, smooth(u), 0.35)), gy = groundRay(p[0], p[1]), n7 = smooth(clamp(u / 0.4, 0, 1)), ex = p[0] + lerp(5.5, 4.4, n7), ez = p[1] + lerp(17, 8.2, n7); go7.push([0.1 + 6.7 * u, [ex, Math.max(gy, groundRay(ex, ez)) + lerp(7.5, 3.9, n7), ez], [p[0] - 0.6, gy + 1.7, p[1] - lerp(7, 3.4, n7)]]); }
        const end7 = [15, 16, 17, 18, 19].map((t) => { const u = (t - 11) / 8, d = 33.8 * lerp(u, smooth(u), 0.35), px = x + 1 - d / 33.8, pz = z + 10.2 + d, gy = groundRay(px, pz), ex = px + 6, ez = pz - 17.2; return [t, [ex, Math.max(gy, groundRay(ex, ez)) + 4.6, ez], [px, gy + 1.5, pz - 0.8]]; });
        const K = [[0, ...go7[0].slice(1)], ...go7,
          [7.6, [sx2 + 4.6, gs + 3.0, sz2 + 3.4], [sx2 - 0.1, gs + 1.3, sz2 + 0.1]], [10.2, [sx2 + 4.6, gs + 3.0, sz2 + 3.4], [sx2 - 0.1, gs + 1.3, sz2 + 0.1]], [11.0, [sx2 + 4.8, gs + 3.1, sz2 + 2.8], [sx2 - 0.1, gs + 1.4, sz2 + 0.5]],   /* DUMP_WHOLE_801 (סריקה, E-028): הכהן כולו נראה, ולא רק מותניו והסל */
          [12.6, [x + 7.4, y + 4.0, z + 8.6], [x + 0.9, y + 1.5, z + 15.4]], ...end7];   // DUMP_END_702
        return K.map((k) => [k[0], un(k[1]), un(k[2])]); };
      VIEW.dshT = () => [V3(70, TOP + 8, 22), V3(56, TOP + 1, -3)];
      // ---- the beast's chatat, whole (38: "הסמיכה והשחיטה לפני הדם, והאימורים והאכילה אחריו"): the leaning, the slaughter in the north
      // and the receiving here (a ewe - "כל חטאת יחיד נקבה", the Rambam, Maaseh HaKorbanot 1:15; the lamb kit's form, a model choice); the
      // blood on the four horns - the chatat's own demonstration (57-chatat.js, its beast's part); then the fats on the fire, and the
      // priests eating at their table in the court (57-add208.js, AZARA_SEAT_B2). Zevachim 5:3 (80:29)
      // CHT_KIND_502 (יוני, 10.12.2026: ״חטאת זה בכשבה או שעירה... לפחות הוסף לכתובית״): the Rambam's words (341:17), and what is drawn here
      stg("chtS", "חטאת — סמיכה ושחיטה", 22, [[0.2, PV7("chtS-0", "״שחיטתן בצפון, וקבול דמן בכלי שרת בצפון״ (זבחים ה, ג). חטאת יחיד — כשבה או שעירה: ״כל חטאת יחיד נקבה... ואינה באה מן הבקר״ (רמב״ם, מעשה הקרבנות א, טו); כאן — כשבה")], [3.2, KC.smk], [8.4, PK("KC.tkf")], [11.0, KC.zar], [14.2, "הכהן עם המזרק — אל הכבש"]]);
      const CHTS_WAY = () => [...roundNW(), [laneW(38.4), -10], A0(laneW(38.4), 13.5), A0(laneW(38.2), 21.1), A(41.6, 30), A(44.5, 44.0), A(47.0, 46.0), A(55.5, 45.0)];   // SCAN_702 (A-007): גם העין הולכת בה
      SC.chtS = (a) => {
        dayAltar(a);
        const [lx, lz] = LAMB_AT();
        leanSlay(a, lx, lz, [lx + 5.5, lz + 4.5], [lx - 4.0, lz + 4.0]);
        // YS_WAY_701: ממערב לשני השולחנות ולדרך שיורדת ליסוד, עד רגל הכבש (עד כאן עלה בדרכו על השולחן, ופעמיים על הדרך ליסוד)
        a.walk("s2", [a.from("s2", [lx - 1, lz + 1]), ...CHTS_WAY()], 14.0, 21.6, { hold: true, yaw: Math.PI });
        a.tag("s2", "כהן — המזרק בידו", 14.0, 21.6);
      };
      // FLAY_ISRAEL_701: גם בחטאת - ״ומפשיטה ומפריש האימורים ומולחן וזורקן על גבי האשים״ (רמב״ם, מעשה הקרבנות ז, א; 341:113). עד כאן האימורים הופיעו ביד הכהן, בלי הפשט
      stg("chtF", "חטאת — הפשט והוצאת האימורים", 24.8 + FL_X + FL_ADD, [[0.2, "״ומפשיטה ומפריש האימורים ומולחן וזורקן על גבי האשים״ (רמב״ם, מעשה הקרבנות ז, א). " + KC.zarF], [15.2 + FL_ADD, KC.or], [20.2 + FL_X + FL_ADD, "האימורים — אל המזבח"]]);
      SC.chtF = (a) => {
        dayAltar(a);
        { const o = OWN_AT(); a.at("own", o[0], o[1], -HP, 0); a.belt("own", "knife", 0); a.at("s2", ...YS(13.9), Math.PI, 0); }   // (אחרי הדגמת הדם: כל אחד במקומו)
        a.lambSet("pluck", 1, 1, 0, 0.01); a.lambSet("cut", 1, 1, 0, 0.01); a.lambSet("sep", 1, 1, 0, 0.01);
        eimOff(a, flayGive(a, false));
      };
      stg("chtE", "חטאת — האימורים והאכילה", 22 + EM_ADD, [[0.2, "האימורים — אל המזבח"], [8.6, "״על כל־קרבנך תקריב מלח״ (ויקרא ב, יג). ״ומפשיטה ומפריש האימורים ומולחן וזורקן על גבי האשים״ (רמב״ם, מעשה הקרבנות ז, א)"], [19.4, "האימורים — על האש שעל המזבח"], [12.4 + EM_ADD, PV7("chtE-eat", "״ונאכלין לפנים מן הקלעים לזכרי כהנה בכל מאכל ליום ולילה עד חצות״ (זבחים ה, ג)")]]);
      SC.chtE = (a) => eimUp(a);
      // SCAN_702 (A-006, A-007): בהולכה אל הכבש עברה העין בתוך שער העזרה שבדרום (קורות הדלת והכותל מילאו את התמונה, בשניות 19.8 עד 22), והכהן היה קטן; ובאימורים
      // הביטה מלמעלה, מעשרים ושתיים אמות. עכשיו היא הולכת לפניו ורואה את פניו ואת מה שבידו: בהולכה - לפי כיוון הליכתו, ובאימורים - מדרום לו
      CAMK.chtS = () => { const [lx, lz] = LAMB_AT(); return CAMK.olahS().slice(0, -1).concat(seenEye("chtS", [[lx - 1, lz + 1], ...CHTS_WAY()], 14.0, 21.6, [-1.5, 5.2, 8.0], 15, true, 2.0)); };
      CAMK.chtE = () => [[0, ...swPick(1)]].concat(seenEye("eimUp", [...FROM_YS().slice(0, -1), ST2()], 0.8, 8.4, [-3.0, 5.4, 7.6], 14).slice(1), saltEye(0), [[21.4, ...thrE()],   // FIRE_NEAR_502   // RAMP_THROW_701   // EIMURIM_SALT_702
        [22.4, [84.5, F + 5.6, 37.5], [77.2, F + 1.4, 45]], [22 + EM_ADD, [84.5, F + 5.6, 37.5], [77.2, F + 1.4, 45]]]);
      // SCAN_702 (M-017): הזוכה במחתה עולה בכבש - העין עמו, מדרום־מזרח (עד השנייה 8.15 - GO_EYE); משם, כמו עד כאן: אצל המערכה השנייה, ואצל שולחן הכסף
      { const m0 = CAMK.machta; CAMK.machta = () => { const K = m0(); return seenEye("mcUp", [A(66, 35.4), A(64.6, 42.2), A(60.4, 41.4), A(60.6, 12.2), A(52, 8.6), A(47.7, 5.0)], 8.2, 12.8, [9, 8.5, 6], 12).concat([[13.6, ...K[3].slice(1)], [16.15, ...K[3].slice(1)]], K.slice(4)); }; }
      CAMK.ashS = () => CAMK.olahS(); CAMK.ashD = () => CAMK.olahD(); CAMK.ashE = () => CAMK.chtE();
      CAMK.ashF = () => CAMK.olahF().slice(0, -1).concat([[20.4 + FL_X + FL_ADD, HK(45.2, F + 3.6, -46.0), HK(49.3, F + 1.7, -51.6)], [22.4 + FL_X + FL_ADD, [30, F + 12, -22], [38.4, F + 1, -8]], wEye(23.7 + FL_X + FL_ADD, -2, 5), [24.8 + FL_X + FL_ADD, ...swPick(1)]]);   // ASHAM_FLAY_700: כבעולה, ובסוף אחרי הכהן אל הכבש   // ASHAM_700: כעולה וכחטאת
      VIEW.ashS = () => VIEW.olahS(); VIEW.ashD = () => VIEW.olahD(); VIEW.ashE = () => VIEW.chtE(); VIEW.ashF = () => VIEW.olahF(); CAMK.chtF = () => { const K = CAMK.ashF(), C2 = SH.chatatDemo; if (!C2 || !fnc(C2.pourEye)) return K; const [e, l] = C2.pourEye(); return [[0, e, l], [0.3, [e[0] - 1.9, e[1] + 1.3, e[2] + 0.5], [l[0] - 1.3, l[1] + 0.9, l[2] - 0.1]], ...K.slice(1)]; };   /* M-084: מן המבט שבו נגמרה השפיכה - ישר אל הדרך (עד כאן קפצה העין לרגע אל דרום הכבש, ומשם חזרה) */ VIEW.chtF = () => VIEW.olahF();   // FLAY_ISRAEL_701
      VIEW.chtS = () => VIEW.olahS();   /* FABLE_700 (10): VIEW.olahS מוגדר בהמשך - עד כאן היה כאן ריק */ VIEW.chtE = () => swPick(1);
      const ORD = { olah: ["olahS", "olahD", "olahF", "olahE"], shl: ["shlS", "shlD", "shlF", "shlT", "shlE", "shlH"], cht: ["chtS"], chtE: ["chtF", "chtE"], ash: ["ashS", "ashD", "ashF", "ashE"], dsh: ["dshT", "dshP", "dshO", "dshW"], dshB: ["dshO", "dshW"] };   // BEGADIM_702: dshB - רק הקטע של הבגדים   // DESHEN_OUT_700: dsh   // ASHAM_700: ash
      for (const k in ORD) DATA.orders["korban_" + k] = ORD[k];
      // the moving eye of each stage (its keys: [second, eye, target]) - by the deed, near (the follow eye lost him on the long walks)
      // THROW_ROUND_701 (הסריקה הכללית, 23.12.2026): מן הקרן המזרחית־צפונית אל המערבית־דרומית המבט הולך עכשיו סביב המזבח, מצפונו וממערבו, כמו הכהן. עד כאן הוא עבר
      // ישר דרך גוף המזבח, וכשנייה וחצי נראתה רק הרצפה
      const thr = () => [[5.0, V3(79, F + 5, -27), V3(72, F + 1.5, -19.5)], [7.4, V3(79, F + 5, -27), V3(72, F + 1.5, -19.5)]].concat(holEye(7.4, 3.4 + HOL_ADD), swEye(10.9 + HOL_ADD, 13.2 + HOL_ADD, 14.8 + HOL_ADD, 18.6 + HOL_ADD));   // HOLACHA_701   // SW_EYE_701 (YESOD_POUR_502, יוני: ״לא רואים את השפיכה ליסוד״)
      // FIRE_NEAR_502 (יוני, 10.12.2026: ״לא רואים את הקרבת כל האברים בחטאת״): the eye on the altar's top nearer - the priest at the ramp's
      // head and the pyre before him, some nine amot away (until now from 70, TOP + 7, 24: the parts flew small)
      // RAMP_THROW_701: thrE - הזורק בראש הכבש, הרווח שלפניו והמערכה, מן הצד (ממזרח); arrE - העריכה, ליד המערכה
      const thrE = () => [V3(71.6, TOP + 4.4, 11.6), V3(61.3, TOP + 1.3, 8.2)], arrE = () => [V3(54.6, TOP + 4.6, 9.8), V3(59.8, TOP + 2.4, 2.6)], pikE = () => [V3(50.5, TOP + 6.5, 13.5), V3(59.0, TOP + 1.4, 6.6)], extE = () => [V3(64.5, TOP + 7.5, 14.5), V3(56.5, TOP + 0.8, 8.0)];   // ARR_REACH_701: מדרום־מערב - רואים את ידיו, את הצינורא ואת האיברים (ממזרח הסתירה אותו המערכה)
      // KORBAN_VIEW_502 (יוני, 10.12.2026: ״שתנה למבט מהצד שיראו על מה הוא סומך״): הסמיכה מן הצד (מצפון לראש, בגובה הידיים), והשחיטה
      // מדרום־מזרח, נמוך - הסכין על הגרון, החתך והמזרק שתחתיו. עד כאן מאחורי הבעלים ומעליו. המקומות - בחירות מודל
      // EIMURIM_SALT_702: המבט אל המליחה שעל הכבש, ואחרי העולה אל ראשו (d - כמה התאחרה המליחה מן השעון של העולה)
      const saltEye = (d) => [[9.3 + d, V3(42.2, F + 6.2, 39.4), V3(48.5, F + 2.0, 32.7)], [10.6 + d, V3(42.0, F + 6.0, 39.2), V3(48.5, F + 2.1, 32.7)], [15.6 + d, V3(42.0, F + 6.0, 39.2), V3(48.5, F + 2.2, 32.7)],
        // SCAN_702 (A-005): בעלייתו עברה העין לפניו, והוא נשאר בפינת התמונה, מאחורי הכתובית. עכשיו היא סובבת אותו: ממערב, דרך הדרום, אל מקום הזריקה שממזרח
        ...seenEye("climb", [ST2(), A(59.4, (ST2()[1] - D + 16) / 2), RTOP()], 16.4 + d, 19.4 + d, orbit([[0, -48, 9.2, 3.6], [1, 92, 10.8, 4.5]]), 6).slice(0, -1), [19.6 + d, ...thrE()]];
      // SHL_FLAY_702: עין שהולכת אחרי דרך (ptsF, בין t0 ל־t1 של ההליכה), בהיסט קבוע ממנה; אותה מהירות של a.walk
      const flMemo = new Map();
      const followEye = (name, ptsF, t0, t1, off, n = 9) => {
        const P0 = ptsF(), key = name + "|" + P0.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(";"); let K = flMemo.get(key);
        if (!K) { K = []; const P = pathOf(avoidKiyor(P0, true)); for (let i = 0; i <= n; i++) { const u = i / n, q = pathAt(P, P.len * lerp(u, smooth(u), 0.35)), b = pathAt(P, P.len * lerp(u, smooth(u), 0.35) + 2.5); K.push([u, [q.x + off[0], q.y + off[1], q.z + off[2]], [b.x, q.y + 1.5, b.z]]); } flMemo.set(key, K); }
        return K.map(([u, e, l]) => [t0 + (t1 - t0) * u, e, l]);
      };
      // SEEN_EYE_702 (הבדיקה ״הדמות העיקרית נראית״, 28.12.2026: בעולה, כשהכהן עובר בין המזבח לכיור, הסתיר אותו המוכני כשנייה; ובשלמים, בדרך אל הכבש, עברה העין צמוד לכותלו,
      // והתמונה כולה הייתה אבן): כמו followEye, אבל כל נקודת עין נבדקת - הקו ממנה אל ראשו ואל ידיו פנוי. אם לא - העין סובבת אותו או עולה, הכי מעט ביחס לנקודה שלפניה
      // rel: ההיסט ביחס לכיוון הליכתו (הציר השלישי - לפניו, הראשון - לשמאלו), והעין מקדימה אותו גם אחרי שהוא פונה
      // SCAN_702 (A-009): אחרי שעלתה כדי לראות, העין נשארה גבוהה גם כשהקו נפתח (העלייה הייתה זולה מן החזרה), והכהן נראה קטן ומלמעלה: המחיר של הגובה הוכפל, והיא יורדת
      // חזרה. ו־off יכול להיות גם פונקציה של הדרך (0 עד 1), כשהעין עוברת מצד לצד (orbit: זווית במעלות - 0 מדרום לו, 90 ממזרח; מרחק; גובה)
      const orbit = (K) => (u) => { let i = 0; while (i < K.length - 2 && K[i + 1][0] <= u) i++; const a = K[i], b = K[i + 1], w = smooth(clamp((u - a[0]) / (b[0] - a[0]), 0, 1)), th = lerp(a[1], b[1], w) * Math.PI / 180, R = lerp(a[2], b[2], w); return [Math.sin(th) * R, lerp(a[3], b[3], w), Math.cos(th) * R]; };
      const seenEye = (name, P0, t0, t1, off, n = 16, rel = false, ty = 1.5) => {
        const L = SH.kiyorLayout, key = "seen|" + name + "|" + D + "|" + isYose() + "|" + !!(SH.ramps && SH.ramps.tosafot) + "|" + ((L && L.key) || "") + "|" + P0.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(";"); let K = flMemo.get(key);
        if (!K) {
          K = []; const P = pathOf(avoidKiyor(P0, true)), at = (u) => pathAt(P, P.len * lerp(u, smooth(u), 0.35)); let a0 = 0, e0 = 0;
          const free = (E, T) => { const h = SH.sightHit(E, T); return h == null || h >= Math.hypot(E[0] - T[0], E[1] - T[1], E[2] - T[2]) - 0.35; };
          for (let i = 0; i <= n; i++) {
            const of7 = fnc(off) ? off(i / n) : off, R = Math.hypot(of7[0], of7[2]), A0 = Math.atan2(of7[0], of7[2]);
            // (הקו נבדק לא רק ברגע עצמו, אלא גם במחצית הדרך אל הנקודות הסמוכות - והעין זזה עמו)
            const A1 = A0 + (rel ? ((d) => { const p = pathAt(P, d - 4), r = pathAt(P, d + 4); return Math.atan2(r.x - p.x, r.z - p.z); })(P.len * lerp(i / n, smooth(i / n), 0.35)) : 0);
            const u = i / n, q = at(u), b = pathAt(P, q.d != null ? q.d + 1.6 : P.len * lerp(u, smooth(u), 0.35) + 1.6), near = [q, at(Math.min(1, u + 0.5 / n)), at(Math.max(0, u - 0.5 / n)), at(Math.min(1, u + 0.25 / n)), at(Math.max(0, u - 0.25 / n))]; let best = null, bc = 1e9;
            const C = []; for (const de of [0, 0.25, 0.5, 0.8, 1.2]) for (const da of [0, 0.35, -0.35, 0.7, -0.7, 1.05, -1.05, 1.4, -1.4, 1.8, -1.8, 2.2, -2.2, 2.7, -2.7]) C.push([Math.abs(da - a0) * 1.5 + Math.abs(de - e0) * 0.8 + 0.25 * Math.abs(da) + 0.95 * de, da, de]);
            C.sort((x, y) => x[0] - y[0]);
            for (const [c, da, de] of C) {
              if (c >= bc) break;
              const Rk = R * (1 - 0.4 * Math.min(1, de)), ox = Math.sin(A1 + da) * Rk, oy = of7[1] + de * R * 0.9, oz = Math.cos(A1 + da) * Rk; let bad = 0;
              if (fnc(SH.sightHit)) for (const m of near) { if (!free([m.x + ox, m.y + oy, m.z + oz], [m.x, m.y + 2.2, m.z])) { bad++; if (c + bad * 3 >= bc) break; } }
              // (וגם סביבו - שלא תעמוד כנף דלת או כותל על חצי התמונה)
              if (c + bad * 3 < bc && fnc(SH.sightHit)) { const l = Math.hypot(ox, oz) || 1, px = oz / l * 2.8, pz = -ox / l * 2.8; for (const [k, h] of [[-1, 0.9], [1, 0.9], [-1, 3.6], [1, 3.6]]) { if (!free([q.x + ox, q.y + oy, q.z + oz], [q.x + px * k, q.y + h, q.z + pz * k])) bad += 0.25; if (c + bad * 3 >= bc) break; } }
              if (c + bad * 3 < bc) { bc = c + bad * 3; best = [[q.x + ox, q.y + oy, q.z + oz], da, de]; }
            }
            a0 = best[1]; e0 = best[2]; K.push([u, best[0], [b.x, q.y + ty, b.z]]);
          }
          flMemo.set(key, K);
        }
        return K.map(([u, e, l]) => [t0 + (t1 - t0) * u, e, l]);
      };
      // SCAN_702 (A-001, A-003): (א) הפתיחה הביטה מדרום־מזרח, על הבהמה לבדה, ובדרך אל מבט הסמיכה עברה העין מעל הבהמה - ונראו רק רגליים ושולי גלימה. עכשיו היא פותחת
      // באותו צד, מרחוק: הבעלים והכהן באים אל הבהמה, והיא מתקרבת (wide). (ב) מן הסמיכה אל השחיטה היא עברה דרך הבעלים; עכשיו המבט מתחלף (SLAY_CUT_702). (ג) מבט השחיטה
      // הקרוב (יוני, 25: ״תקריב יותר רק שלא יחתך האדם״) נקבע לשני הכפופים; לפני שהתכופפו ואחרי שהזדקפו נחתכו ראשיהם. far - אותו מבט, רחוק וגבוה יותר, כל עוד הם זקופים
      const slayEyes = (C2, end) => [[0, ...C2.wide], [2.2, ...C2.wide], [3.4, ...C2.side], [8.37, ...C2.side], [8.42, ...C2.far], [9.7, ...C2.far],   /* SLAY_CUT_702 */ [10.3, ...C2.slay], [11.8, ...C2.slay], [12.5, ...C2.far], [13.3, ...C2.far], [14, ...end]];
      const lsCam = (lx, lz) => { const hd = headAt(lx, lz, -HP), tl = (W && W.lamb && W.lamb.thL) || { x: 0.74, z: 0.75 }, th = [lx + tl.x, lz + tl.z], fy = floorAt(lx, lz);
        // SEMICHA_VIEW_700 (יוני, 19.12.2026, על גיליון הסמיכה: ״צריך לראות את הבעלים עצמו! (מבט מרוחק יותר)״): מבט הסמיכה מרוחק - הבעלים כולו,
        // הבהמה כולה, ושתי ידיו על ראשה. הכיוון נבחר בחישוב: קרן מן העין אל כל אחת משתי הידיים מול משולשי הקרניים, הבהמה וגוף הבעלים -
        // מצפון־מערב ובזווית של כשלושים מעלות שתיהן גלויות (מן הצד, כמו שהיה, הקרן הקרובה הסתירה אותן). המרחק - בחירת מודל
        return { wide: [[hd[0] - 4.6, fy + 5.4, hd[2] - 7.4], [hd[0] + 0.9, fy + 1.1, hd[2] + 1.4]], far: [[th[0] + 0.25, fy + 2.0, th[1] + 6.4], [th[0] - 0.05, fy + 1.72, th[1] - 0.1]],   // SCAN_702 (A-001, A-003)
          side: [[hd[0] - 1.97, fy + 3.68, hd[2] - 3.47], [hd[0] + 0.45, fy + 1.3, hd[2] + 0.1]], slay: ((q) => [[th[0] + q[0], fy + q[1], th[1] + q[2]], [th[0] + q[3], fy + q[4], th[1] + q[5]]])(SBV().cam) }; };   // STAND_BENT_700: מן הדרום (מצד ראש הבהמה) - שני העומדים הכפופים מן הצד, והצוואר ביניהם (עד כאן מקרוב, מדרום־מזרח: השוחט העומד הסתיר)
      Object.assign(CAMK, {
        olahS: () => { const [lx, lz] = LAMB_AT(); return slayEyes(lsCam(lx, lz), [RK(47, F + 6, -24), RK(42, F + 1, -29.5)]); },   // (המפתח האחרון - המבט שבו נפתח השלב הבא: עד כאן קפצה העין ביניהם כחמש אמות)
        // HOLACHA_701: גם בהולכה הראשונה, מן הבהמה אל הקרן המזרחית־צפונית, העין מלווה את הכהן (עד כאן רצה לפניו, והוא יצא מן התמונה)
        olahD: () => [[0, RK(47, F + 6, -24), RK(42, F + 1, -29.5)]].concat(holEye(0.2, 4.6, "olah1", () => { const [lx, lz] = LAMB_AT(); return [[lx - 1.0, lz + 1.4], [RING2[0] - 0.6, altN() < -12 ? altN() - 1.3 : -9.6], A(71.6, -21.4), A(72.4, -20.4)]; }), thr()),
        // SCAN_702 (A-004): העין הביטה כשלוש שניות בכותל המזבח הריק, והכהן חתוך בפינה. עכשיו היא מלווה אותו כשהוא יוצא מן היסוד, ופונה מיד צפונה, אל הבעלים שליד הבהמה
        // RINGS_CUT_702 (הבדיקה של כל ההדגמות, 29.12.2026): בדרך אל הטבעות עברה העין כארבע שניות על מדרגות ועל כותל המזבח, ואיש לא נראה. עכשיו: אחרי הכהן שיוצא מן היסוד - ומיד אל הבעלים שליד הבהמה
        olahF: () => { const bk = seenEye("back", [YS(13.9), ...BACK_WAY()], 0, 8.6 + FL_ADD, [-7.2, 5.6, 4.2], 24).filter((k) => k[0] > 0.5 && k[0] < 2.2); return [[0, ...swPick(1)], ...bk, [2.2, ...bk[bk.length - 1].slice(1)], [2.25, RK(46.6, F + 7.4, -21.2), RK(41.8, F + 1, -29.8)], [4.9, RK(44, F + 6, -24), RK(42, F + 1, -30)], ...carryEye(6.75, 7.8 + FL_ADD), [22.4 + FL_X + FL_ADD, HK(45.2, F + 3.6, -46.0), HK(49.3, F + 1.7, -51.6)]]; },   // BACK_WALK_701; CARRY_PACE_701: העין אחרי הנושא
        // CARRY_PACE_701: בעבודת הבוקר העין עמדה כל השלב מול האונקלי, והנושא בא מאחוריה. עכשיו היא רואה את ההרמה, ובאה אחריו
        hefshet: () => [[0, RK(47.4, F + 5.6, -24.6), RK(42, F + 1, -30.4)], [1.2, RK(47.4, F + 5.6, -24.6), RK(42, F + 1, -30.4)], ...carryEye(2.15, 3.1 + HEF_ADD).slice(1), [46 + HEF_ADD, HK(45.2, F + 3.6, -46.0), HK(49.3, F + 1.7, -51.6)]],
        olahE: () => [[0, HK(45.2, F + 3.6, -46.0), HK(49.3, F + 1.7, -51.6)], ...(() => { const h = HOOK(), q = FLAY_AT(h[0], h[2]); return seenEye("olahE", [q, ...OLAHE_WAY(ST2())], 0, 8.6, [-8.5, 8.5, 5.5]).slice(1); })(),
          ...saltEye(0), [21.7, ...thrE()], [21.8, ...pikE()], [24.6, ...pikE()], [26.4, ...arrE()], [29.9, ...arrE()], [31.4, ...extE()], [34.4, ...extE()]],   // RAMP_THROW_701; ובעלייתו המבט מאחוריו, מדרום (עד כאן עבר מעליו, ונראה רק הכבש)
        // SHL_EAST_502: the eyes after the place (east of the altar) and the ways round it
        shlS: () => { const [lx, lz] = SS(); return slayEyes(lsCam(lx, lz), [[lx + 5.8, F + 5, lz + 6.4], [lx - 0.2, F + 1, lz - 0.6]]); },
        shlD: () => { const [lx, lz] = SS(); return [[0, [lx + 5.8, F + 5, lz + 6.4], [lx - 0.2, F + 1, lz - 0.6]]].concat(holEye(0.2, 4.6, "shl1", () => [[lx - 1.0, lz + 1.4], A(75.6, 6.0), A(75.6, -21.6), A(72.4, -20.4)]), thr()); },   // HOLACHA_701
        // SHL_FLAY_702: העין אחרי הבעלים - אל האונקלי, וחזרה אל מקום התנופה
        shlF: () => { const [lx, lz] = SS(); return [[0, ...swPick(1)], [1.4, [lx + 6.0, F + 5.4, lz + 6.8], [lx + 0.6, F + 1.0, lz + 0.2]], ...followEye("shlTo", SHL_TO, 2.95, 14.0, [5.2, 5.6, 7.4]).slice(0, -2), [14.4, HK(45.2, F + 3.6, -46.0), HK(49.3, F + 1.7, -51.6)], [30, HK(45.2, F + 3.6, -46.0), HK(49.3, F + 1.7, -51.6)]]; },
        shlT: () => [[0, HK(45.2, F + 3.6, -46.0), HK(49.3, F + 1.7, -51.6)], ...followEye("shlBack", SHL_BACK, 0.3, 10.8, [6.0, 6.2, 7.6]).slice(1, -1),
          [12.0, V3(78.0, F + 3.7, 2.2), V3(77.7, F + 1.95, -3)], [28.2, V3(78.0, F + 3.7, 2.2), V3(77.7, F + 1.95, -3)]],
        // (the scan of 10.12.2026, 15: the keys in order - near the fire until 13.6, then to the owner, before the eating's caption at 14)
        shlE: () => [[0, V3(78.0, F + 3.7, 2.2), V3(77.7, F + 1.95, -3)], ...seenEye("shlE", [PRI_T(), ...SHLE_WAY(ST2())], 0, 11.0, [-3.8, 7.6, 8.6], 16, true).slice(1)].concat(saltEye(SHL_LATE), [[23.6, ...thrE()], [25.6, V3(79.0, F + 4.0, 3.2), V3(77.6, F + 1.9, -3)], [18.4 + SHL_ADD, V3(79.0, F + 4.0, 3.2), V3(77.6, F + 1.9, -3)]])
      });
      Object.assign(VIEW, {
        olahS: () => VIEW.akedah0(), olahD: () => [V3(80, 40, -45), V3(55, 18, 0)], olahF: () => [HK(45.2, F + 3.6, -46.0), HK(49.3, F + 1.7, -51.6)],
        olahE: () => [V3(34, 46, 40), V3(52, 20, 26)], shlS: () => [V3(92, 26, 24), V3(78.5, 16.5, 7.5)], shlD: () => [V3(80, 40, -45), V3(55, 18, 0)],
        shlF: () => [HK(45.2, F + 3.6, -46.0), HK(49.3, F + 1.7, -51.6)], shlT: () => [V3(77, 24, 16), V3(77, 17, -3)], shlE: () => [V3(82, 46, 42), V3(57, 24, 8)]
      });
      // the runner (as the kiddush's own, below): its clock, its captions, its stop
      const KB = { run: null, t0: 0, pausedAt: null, cap: null, last: "" };
      const capsOf = (id) => id === "dshO" && (TM.begadim === "rl" || KB.run === "dshB") ? (TM.begadim === "rl" ? [[0.2, KD.rl], [8.8, KD.gemi], [12.6, KD.any]] : [[0.2, KD.ry], [6.6, KD.beg], [12.6, KD.any]]) : DATA.stages[id].caps || [];   // BEGADIM_702
      TM.begadimAgain = () => { if (KB.run && /^dsh/.test(KB.run)) startK("dshB"); };
      const total = (k) => ORD[k].reduce((s2, id) => s2 + DATA.stages[id].dur, 0);
      const stageAt = (k, sec) => { let t = sec; const L = ORD[k]; for (let i = 0; i < L.length; i++) { const d = DATA.stages[L[i]].dur; if (t <= d || i === L.length - 1) return [i, clamp(t, 0, d)]; t -= d; } return [0, 0]; };
      const slowK = () => SH.demoSlow || 1;
      // CAP_KB_702 (סריקת ההדגמות, M-078): כתוביות ההדגמה כולה ברשימה אחת, וזמן לקרוא כל אחת (shared/frag/cap-read.js) - הגבולות שביניהן זזים, והזמן והמעשה כשהיו. עד כאן עמדה
      // הכתובית הראשונה, עם הפסוק (ארבעים מילים), ארבע שניות וחצי
      const capLine = () => {
        if (KB.capL) return KB.capL;
        const o = []; let t = 0;
        for (const id of ORD[KB.run]) { for (const q of capsOf(id)) o.push([t + q[0], q[1]]); t += DATA.stages[id].dur; }
        const R = SH.walk && SH.walk.read;
        return (KB.capL = fnc(R) ? R(o, t, slowK()) : o.sort((x, y) => x[0] - y[0]));
      };
      const capK = () => {
        if (KB.cap) return KB.cap;
        const d = document.createElement("div");
        d.id = "tm-korban-cap"; d.setAttribute("dir", "rtl");
        Object.assign(d.style, { position: "fixed", left: "50%", bottom: "54px", transform: "translateX(-50%)", maxWidth: "min(620px, 64vw)",
          background: "rgba(var(--tm-ui-rgb, 42,32,22), 0.72)", color: "#f4ead0", font: "13px/1.45 var(--font-main, inherit)", padding: "4px 12px",
          borderRadius: "8px", zIndex: "40", textAlign: "center", userSelect: "none", boxShadow: "0 2px 10px rgba(0,0,0,0.35)", display: "none" });
        document.body.appendChild(d);
        return (KB.cap = d);
      };
      const seatF = () => (SH.features || {}).azaraSeating;
      const stopK = (keepChain) => {
        if (!keepChain) KB.chain = null;
        if (KB.seat) { KB.seat = false; const F2 = seatF(); if (F2 && fnc(F2.off)) try { F2.off(); } catch (_) {} }
        if (!KB.run) return;
        KB.run = null; KB.pausedAt = null; TM.ram = false; TM.ashOn = false;
        { const sv = KB.lowSaved; KB.lowSaved = null; if (sv) { if (sv.view && SH.viewLimits) SH.viewLimits.back(sv.view); if (sv.camLow0 === undefined) delete SH.camLow; else SH.camLow = sv.camLow0; } }   // DUMP_GROUND_700
        if (TM.active && TM.solo) { TM.active = false; leaveWorld(); }
        TM.solo = false;
        if (KB.cap) KB.cap.style.display = "none";
      };
      const startK = (k) => {
        if (fnc(SH.stopDemos)) { try { SH.stopDemos("korban-demo"); } catch (_) {} }
        stopK();
        ensure(); applyGarb();
        TM.solo = true; TM.active = true; W.group.visible = true;
        enterWorld();
        if (k !== "chtE") KB.whole = k;   // SCAN_501 (3): the demonstration as a whole - the chatat's last part is of "cht"
        KB.run = k; KB.t0 = performance.now(); KB.pausedAt = null; KB.last = ""; KB.seatDone = false; TM.ashOn = k === "ash"; TM.ram = k === "ash" && TM.ashKind !== "keves";   // ASHAM_700; ASH_KIND_700: כבש באשם נזיר ובאשם מצורע
        KB.capL = null;
        { const c0 = capLine()[0]; KB.last = c0 ? c0[1] : ""; capK().textContent = tm_en(KB.last); }   // M-077: הכתובית הראשונה מיד (עד כאן נראתה לרגע הכתובית האחרונה של החלק הקודם)
        capK().style.display = "";
        // DUMP_GROUND_700: שפך הדשן למטה, מחוץ להר הבית - העין מותרת לרדת לשם בזמן ההדגמה (כמו בהליכת עולה הרגל), ובסופה חוזר הגבול
        if (/^dsh/.test(k)) { try { const [qx, qz] = fnc(SH.deshenDumpAt) ? SH.deshenDumpAt() : (SH.deshenDump || [118, -540]), gy = fnc(SH.deshenGround) ? SH.deshenGround(qx, qz) : -30;   // DESHEN_SPOT_700
          if (!KB.lowSaved) KB.lowSaved = { camLow0: SH.camLow, view: SH.viewLimits ? SH.viewLimits.get() : null };
          if (!(typeof SH.camLow === "number" && SH.camLow <= gy - 6)) SH.camLow = gy - 6; if (SH.viewLimits) { SH.viewLimits.include([qx, gy - 3, qz - 30]); SH.viewLimits.include([qx, gy - 3, qz + 160]); } } catch (_) {} }
        // INN_LIMITS_702 (סריקת ההדגמות, השלמים): בית האושפיזא בירושלים, מחוץ להר הבית ולמטה ממנו - בלי זה, כשעצרו את ההדגמה בשלב הזה, העין נדחקה בחזרה אל גבול ההר והתמונה נעלמה
        if ((ORD[k] || []).includes("shlH") && TM.innLim) { try { const L = TM.innLim(); if (!KB.lowSaved) KB.lowSaved = { camLow0: SH.camLow, view: SH.viewLimits ? SH.viewLimits.get() : null }; if (!(typeof SH.camLow === "number" && SH.camLow <= L.low)) SH.camLow = L.low; if (SH.viewLimits) for (const q of L.pts) SH.viewLimits.include(q); } catch (_) {} }
        try { const v = VIEW[ORD[k][0]](), p = WARP.p(v[0]), t = WARP.p(v[1]); ctx2.camera.position.set(p[0], p[1], p[2]); ctx2.controls.target.set(t[0], t[1], t[2]); } catch (_) {}
        play("korban_" + k, 0, 0);
      };
      if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => {
        if (KB.chain) {
          const C2 = SH.chatatDemo, ent = (SH.demoStops || []).find((q) => q.id === "chatatDemo"), Wk = SH.walk;
          const T2 = C2 && C2.T, now2 = Wk && fnc(Wk.now) ? Wk.now() : 0, on = !!(ent && ent.running());
          if (on) KB.chainLast = now2;
          if (on && T2 && now2 >= T2.bird0 - 0.3) { try { C2.stop(); } catch (_) {} }
          // SCAN_501 (4): its walk stopped from outside before its end (not by the chain, not at its end) - no going on to the fats
          if (!on && performance.now() - KB.chainT > 1500 && T2 && !(KB.chainLast >= T2.bird0 - 2)) { KB.chain = null; return; }
          if (!on || (T2 && now2 >= T2.bird0 - 0.3)) { const nx = KB.chain; KB.chain = null; if (on || performance.now() - KB.chainT > 1500) startK(nx); }
          return;
        }
        if (!KB.run) return;
        const now = KB.pausedAt != null ? KB.pausedAt : performance.now(), sec = (now - KB.t0) / 1000 / slowK(), Dk = total(KB.run), [i, s2] = stageAt(KB.run, Math.min(sec, Dk));
        play("korban_" + KB.run, i, s2);
        // the chatat: its own demonstration of the blood between the two (its beast's part - until its bird), then the fats and the table
        // SCAN_501 (8): turned on by the demonstration only if it was off - and so off at its end only then (KB.seatDone: once a run)
        if ((KB.run === "chtE" || KB.run === "ash") && /^(cht|ash)E$/.test(ORD[KB.run][i]) && s2 >= 12.2 + EM_ADD && !KB.seat && !KB.seatDone) { const F2 = seatF(); KB.seatDone = true; if (F2 && fnc(F2.on) && !(fnc(F2.isOn) && F2.isOn())) { try { F2.on(); KB.seat = true; } catch (_) {} } }
        if (KB.run === "cht" && sec >= Dk) {
          const C2 = SH.chatatDemo;
          stopK(true);
          if (C2 && fnc(C2.start) && C2.start(true)) { KB.chain = "chtE"; KB.chainT = performance.now(); KB.chainLast = 0; }
          return;
        }
        const caps = capLine();
        let c = caps.length ? caps[0][1] : "";
        for (const q of caps) if (q[0] <= sec) c = q[1];
        if (c !== KB.last) { KB.last = c; capK().textContent = tm_en(c); }   // ENGLISH_702
        if (sec > Dk + (/^dsh/.test(KB.run) ? 0.1 : 4)) stopK();   // DUMP_END_702: בהוצאת הדשן הוא הולך עד הסוף, ואין המתנה על תמונה עומדת
      });
      // SCAN_501 (2, 3): while the chain runs the chatat's blood (its own demonstration, its own entry) - its pause is that entry's (this
      // one stood "running and not paused", so the button paused again and never resumed); "again" - the whole demonstration from its start
      const chEnt = () => (SH.demoStops || []).find((q) => q.id === "chatatDemo");
      (SH.demoStops || (SH.demoStops = [])).push({ id: "korban-demo", running: () => !!KB.run || !!KB.chain, stop: () => stopK(),
        pause: () => { if (KB.run && KB.pausedAt == null) KB.pausedAt = performance.now(); },
        resume: () => { if (KB.pausedAt == null) return; KB.t0 += performance.now() - KB.pausedAt; KB.pausedAt = null; },
        paused: () => { if (KB.chain && !KB.run) { const e2 = chEnt(); return !!(e2 && fnc(e2.paused) && e2.paused()); } return KB.pausedAt != null; },
        restart: () => { const k = KB.whole || KB.run; if (KB.run || KB.chain) startK(k); },
        // DEMO_SCRUB_702: ציר הזמן - החלק שעבר, קפיצה, וכיתובי השלבים (החטאת: כל חלק והציר שלו; הדם שבאמצע - הליכה, והציר שלה)
        frac: () => { if (!KB.run) return -1; const now = KB.pausedAt != null ? KB.pausedAt : performance.now(); return clamp((now - KB.t0) / 1000 / slowK() / total(KB.run), 0, 1); },
        seek: (f) => { if (KB.run) KB.t0 = (KB.pausedAt != null ? KB.pausedAt : performance.now()) - f * total(KB.run) * 1000 * slowK(); },
        marks: () => { if (!KB.run) return []; const Dk = total(KB.run); return capLine().map((q) => [q[0] / Dk, q[1]]); } });
      const api = (k) => ({ start: () => startK(k), stop: stopK, get on() { return KB.run === k; }, dur: () => total(k),
        seek(t) { if (KB.run === k) KB.t0 = (KB.pausedAt != null ? KB.pausedAt : performance.now()) - t * 1000 * slowK(); } });
      SH.olahDemo = api("olah");
      SH.shelamimDemo = api("shl");
      SH.chatatFullDemo = api("cht");
      SH.chatatEndDemo = api("chtE");
      SH.ashamDemo = api("ash");   // ASHAM_700
      SH.deshenBegadimDemo = api("dshB");   // BEGADIM_702
      SH.deshenDemo = api("dsh");   // DESHEN_OUT_700   // (בדיקות: האימורים והאכילה לבדם)
    }
    // KIDD_SOLO_441 (the user 25.11.2026: "קידוש כהדגמה - צור הדגמה חדשה לגמרי ולא כחלק מעבודת הבוקר (שים לב, שבעבודת הבוקר, לא מוצג בטעות
    // אור יום)"): THE KIDDUSH'S OWN DEMONSTRATION - not a run of the presentation of the morning's service (until now: the presentation started
    // with one stage only, and a flag for its day - which the presentation then carried). Its own clock, its own caption and its own entry
    // among the demonstrations (pause, again, stop, speed); the twelve at the laver in the day, the model's light untouched (no night, no
    // dawn); the presentation's flags are not touched, so the morning's service keeps its night and its dawn. The figures and their stage are
    // the morning's (SC.kiyor12), played by the same engine (play) on an order of one stage ("kidd"). The reading - the row "קידוש ידיים
    // ורגליים" (TM.kidd) or the two chips under the caption; a change starts it again
    {
      // KIDD_GO_702 (סריקה, D-011): להדגמה שלב משלה: קידוש השנים עשר (kiyor12), ואחריו הם הולכים איש לעבודתו, כמו בסדר הבוקר (LAVER_LEAVE_451), והכתובית אומרת זאת. עד כאן עמדו זקופים סביב הכיור
      // כעשר שניות, והכתובית עדיין ״שוחה ומקדש״. והעין מקיפה את הכיור בדרכה אל הכהן ובחזרה (עד כאן עברה צמוד לגופו, והוא מילא חצי תמונה)
      const K12 = DATA.stages.kiyor12;
      DATA.stages.kiddSolo = Object.assign({}, K12, { id: "kiddSolo", dur: 19.6, caps: K12.caps.concat([[15.9, "סיימו לקדש ידיהם ורגליהם, והולכים איש לעבודתו"]]) });
      DATA.orders.kidd = ["kiddSolo"];
      SC.kiddSolo = (a) => {
        SC.kiyor12(a);
        const at = (k) => KID.flatSpot(+k.slice(1) - 1).p, q0 = KID.flatSpot(0);   // (from - ממקומו ליד הדד; בלעדיו היו מדלגים אל סוף הדרך)
        ["s5", "s6", "s7", "s8", "s9", "s10", "s11", "s12", "s1", "s2"].forEach((k, i) => { const p = [45.2 + (i % 3) * 1.4, -37.2 - Math.floor(i / 3) * 1.4]; a.go(k, p, 15.8 + i * 0.12, 38 + i * 0.12, { from: at(k), yaw: toRing(p) }); });   // (בהליכה, ולא בריצה; ההדגמה נגמרת כשהם יוצאים מן התמונה)
        a.go("s3", [11.6, -1.6], 16.1, 30, { from: at("s3"), yaw: -HP }); a.go("s4", [11.6, 1.6], 16.4, 30.4, { from: at("s4"), yaw: -HP });
        if (TM.kidd === "ryose") a.go("b1", [46.6, -41.4], 16.2, 38.6, { from: [q0.p[0] - Math.cos(q0.yaw) * 0.7 + Math.sin(q0.yaw) * 0.15, q0.p[1] + Math.sin(q0.yaw) * 0.7 + Math.cos(q0.yaw) * 0.15], yaw: toRing([46.6, -41.4]) });
      };
      VIEW.kiddSolo = VIEW.kiyor12;
      CAMK.kiddSolo = () => {
        const v = VIEW.kiyor12(), L = KLAY(), K1 = kidSide(TM.kidd === "ryose" ? 0 : 6, 8.2, 15.8, [[0, v[0], v[1]], [30, v[0], v[1]]]), hit = K1.find((k) => Math.abs(k[0] - 9) < 1e-6);
        if (!L || !hit) return K1;
        const E = hit[1], T = hit[2], pol = (P) => [Math.hypot(P[0] - L.B[0], P[2] - L.B[1]), Math.atan2(P[2] - L.B[1], P[0] - L.B[0])], p = pol(v[0]), q = pol(E);
        let d = q[1] - p[1];
        while (d > Math.PI) d -= 2 * Math.PI;
        while (d < -Math.PI) d += 2 * Math.PI;
        const arc = (u) => { const an = p[1] + d * u, r = p[0] + (q[0] - p[0]) * u * u; return [[L.B[0] + Math.cos(an) * r, v[0][1] + (E[1] - v[0][1]) * u * u * u * u, L.B[1] + Math.sin(an) * r], v[1].map((w, j) => w + (T[j] - w) * u)]; };
        const row = (t0, t1, back) => { const R = []; for (let j = 0; j <= 10; j++) { const w = j / 10, u = 0.5 - 0.5 * Math.cos(Math.PI * w), k = arc(back ? 1 - u : u); R.push([t0 + (t1 - t0) * w, k[0], k[1]]); } return R; };
        return [[0, v[0], v[1]], ...row(6.9, 8.9), ...row(15.1, 17.1, true), [30, v[0], v[1]]];
      };
      const KD = { run: false, t0: 0, pausedAt: null, cap: null, txt: null, chips: null, last: "" };
      const dur = () => DATA.stages.kiddSolo.dur, FROM = 5;   // FROM: השנייה בשלב שממנה ההדגמה מתחילה
      const slow = () => SH.demoSlow || 1;
      const capEl = () => {
        if (KD.cap) return KD.cap;
        const d = document.createElement("div");
        d.id = "tm-kidd-cap";
        d.setAttribute("dir", "rtl");
        // KIDD_CAP_SMALL_486 (the user, 7.12.2026 00:37: "בעיקר תקטין את הכתובית" - it hid the hands and the feet): a smaller letter, a narrower
        // box, lower and lighter; the chips smaller (until now 17px, up to 820px wide, 64px over the foot)
        Object.assign(d.style, { position: "fixed", left: "50%", bottom: "54px", transform: "translateX(-50%)", maxWidth: "min(520px, 56vw)",
          background: "rgba(var(--tm-ui-rgb, 42,32,22), 0.72)", color: "#f4ead0", font: "13px/1.4 var(--font-main, inherit)", padding: "4px 12px",
          borderRadius: "8px", zIndex: "40", textAlign: "center", userSelect: "none", boxShadow: "0 2px 10px rgba(0,0,0,0.35)", display: "none" });
        KD.txt = document.createElement("div");
        KD.chips = document.createElement("div");
        Object.assign(KD.chips.style, { display: "flex", gap: "0.35rem", justifyContent: "center", marginTop: "0.2rem", font: "11px/1.25 var(--font-main, inherit)" });
        for (const [k, lab] of [["tk", "תנא קמא והרמב״ם"], ["ryose", "ר׳ יוסי בר׳ יהודה — וחבירו מסייעו"]]) {
          const b = document.createElement("button");
          b.type = "button"; b.textContent = lab; b.dataset.k = k;
          Object.assign(b.style, { background: "rgba(201,168,76,0.16)", color: "#f4ead0", border: "1px solid var(--tm-ui-edge, rgba(201,168,76,0.7))", borderRadius: "0.45em", padding: "0.1em 0.6em", cursor: "pointer" });
          b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); TM.kidd = k; start(); });
          KD.chips.appendChild(b);
        }
        d.appendChild(KD.txt); d.appendChild(KD.chips);
        document.body.appendChild(d);
        KD.cap = d;
        return d;
      };
      // PALETTE_PIC_472: the reading that is on - solid gold with dark letters (as the approved picture's "on" chips, 70-ui.js --tm-ui-on)
      const paintChips = () => { if (KD.chips) for (const b of KD.chips.children) { const on = b.dataset.k === TM.kidd; b.style.background = on ? "var(--tm-ui-on, #c9a84c)" : "rgba(201,168,76,0.16)"; b.style.color = on ? "var(--tm-ui-on-ink, #1a1200)" : "#f4ead0"; } };
      const stop = () => {
        if (!KD.run) return;
        KD.run = false;
        KD.pausedAt = null;
        if (TM.active && TM.solo) { TM.active = false; leaveWorld(); }
        TM.solo = false;
        if (KD.cap) KD.cap.style.display = "none";
      };
      const start = () => {
        if (fnc(SH.stopDemos)) { try { SH.stopDemos("kiddush-demo"); } catch (_) {} }   // the others (the presentation too) - not itself
        stop();
        ensure(); applyGarb();
        TM.solo = true; TM.active = true; W.group.visible = true;
        enterWorld();
        KD.t0 = performance.now() - FROM * 1000 * slow(); KD.pausedAt = null; KD.run = true; KD.last = "";   // from the stage's fifth second: the twelve are by then at their spouts (their walk there, from wherever the morning's service has them, is the service's)
        capEl().style.display = "";
        paintChips();
        play("kidd", 0, 5);
      };
      if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => {
        if (!KD.run) return;
        const now = KD.pausedAt != null ? KD.pausedAt : performance.now(), sec = (now - KD.t0) / 1000 / slow(), D = dur();
        play("kidd", 0, Math.min(sec, D));
        const caps = DATA.stages.kiddSolo.caps;
        let c = caps.length ? caps[0][1] : "";
        for (const q of caps) if (q[0] <= sec) c = q[1];
        if (c !== KD.last) { KD.last = c; if (KD.txt) KD.txt.textContent = tm_en(c); }
        if (sec > D + 0.5) stop();   // then the model as it was (KIDD_GO_702: עד כאן ארבע שניות של תמונה עומדת)
      });
      (SH.demoStops || (SH.demoStops = [])).push({ id: "kiddush-demo", running: () => KD.run, stop,
        pause: () => { if (KD.run && KD.pausedAt == null) KD.pausedAt = performance.now(); },
        resume: () => { if (KD.pausedAt == null) return; KD.t0 += performance.now() - KD.pausedAt; KD.pausedAt = null; },
        paused: () => KD.pausedAt != null,
        restart: () => start(),
        frac: () => (KD.run ? clamp((((KD.pausedAt != null ? KD.pausedAt : performance.now()) - KD.t0) / 1000 / slow() - FROM) / (dur() - FROM), 0, 1) : -1),   // DEMO_SCRUB_702 (KIDD_GO_702: מתחילת ההדגמה; עד כאן התחיל הסרגל בשליש)
        seek: (f) => SH.kiddushDemo.seek(FROM + f * (dur() - FROM)),
        marks: () => DATA.stages.kiddSolo.caps.map((q) => [Math.max(0, q[0] - FROM) / (dur() - FROM), q[1]]) });
      SH.kiddushDemo = { start, stop, get on() { return KD.run; }, seek(t) { if (KD.run) KD.t0 = (KD.pausedAt != null ? KD.pausedAt : performance.now()) - t * 1000 * slow(); } };
    }
    // ---------------------------------------------------------------- the button on the model (over the altar), as the other demonstrations
    {
      const MB = Array.isArray(SH.modelButtons) ? SH.modelButtons : (SH.modelButtons = []);
      MB.push({
        id: "tamid-demo", label: "הדגמה: סדר עבודת הבוקר", labelOn: "עצור את ההדגמה", maxDist: 150,
        title: "סדר עבודת הבוקר לפי מסכת תמיד — מבית המוקד בלילה ועד שיר הלויים, שלב אחר שלב, בלשון המשנה ובסדר שנבחר בתפריט, תחת ״שיטות ומחלוקות״ (אביי או הרמב״ם).",
        anchor: () => [ACX, TOP0 + 7.5, ACZ + 14 + altDz()],
        // SCAN_702 (M-015): וכשהיא רצה הוא אינו מוצג - ״עצור את ההדגמה״ ריחף מעל ראש המזבח ומעל הכהנים כל זמן סדר הבוקר, ועצירה יש בסרגל של המצגת
        show: () => !(function () { const T = SH.tour; try { const s = T && fnc(T.state) ? T.state() : null; return !!(s && s.running && s.mode === "tamid"); } catch (_) { return false; } })() && !(ctx2.layers && ctx2.layers.altar28 && ctx2.layers.altar28.visible && (!ctx2.layers.altarMside || ctx2.layers.altarMside.visible)),   // MEASURES_211: not over the plates of the altar's measures (MEAS_BEHIND_470: while they are seen)
        get: () => { const T = SH.tour; try { const s = T && fnc(T.state) ? T.state() : null; return !!(s && s.running && s.mode === "tamid"); } catch (_) { return false; } },
        set: (on) => { const T = SH.tour; if (!T) return; if (on) T.start("tamid"); else if (fnc(T.stop)) T.stop(); }
      });
    }
    // TAMID_STOP_209 (the full review, 13.11.2026): the demonstration runs as the presentation's fourth mode, so the rule of 90-entry.js
    // "every switch first stops the demonstrations" (ctx.shared.demoStops) did not reach it: a place pressed in the panel flew there, and
    // the demonstration's moving eye took the camera back at once (and went on, stage after stage). Now it is one of them - a switch
    // ends it; the presentation's own banner is not a switch (90-entry.js), and its own start stops the others but not itself
    (SH.demoStops || (SH.demoStops = [])).push({
      id: "tamid-demo",
      running: () => { const T = SH.tour; try { const s = T && fnc(T.state) ? T.state() : null; return !!(s && s.running && s.mode === "tamid"); } catch (_) { return false; } },
      stop: () => { const T = SH.tour; if (T && fnc(T.stop)) T.stop(); }
    });
  }
