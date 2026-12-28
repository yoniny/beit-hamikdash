  // First Temple - 57-kelim.js: the vessels at the end of I Kings 7 as one exhibit (1.0.1-L, L.88; the user: "תוסיף כפתור להצגת כלים
  // (סירות סיפות מזמרות - כל מה שבסוף פרק ז) ותכניס למצגת").
  // I Kings 7:40, 7:45 (bronze), 7:48-50 (gold); II Chr 4:11, 4:16, 4:19-22. The golden altar, the tables and the menorot are built in their
  // places (55-interior.js): the exhibit does not repeat them, shared.kelim.existing points to their fly points.
  // Hidden by default: it opens only from its on-model pill (id "kelim") or from the UI through ctx.shared.kelim.set(v).
  // Contract: ctx.shared.kelim = { on, set(v), items: [{ key, name, label, verse, text, refs, shape, anchor, fly }], title, info, refs, existing },
  //   ctx.layers.kelim (the group; labels carry layer "kelim" and kelimKey), ctx.shared.flyPoints.kelim, ctx.shared.modelButtons += "kelim".
  // Every quote is kept with its book and line (KEL_ITEMS q: [who, words, [book, line]]); text and refs are composed from it, so a quote and
  // its link cannot part. Words are the DB's letter for letter; "..." marks an omission.
  // Shapes: "כציור הספר" = the book's pages מ (bronze), מג (the tweezers, the lamps) and מד (gold) - a model choice, the book is not a source;
  // the book itself says of its musical instruments and keys that they are for illustration only. Others: "בחירת מודל".
  // Place: the great court, north of the inner court and west of its north gates (x -81..-39, z -128..-108): free ground (scene scan of 1.11.2026),
  // on no path between the gates. Standing here, and the enlarged size, are a model choice: no source gives their place or size in the exhibit.

  // ----- the sources -----
  var KEL_V = { m: ["מלכים א ז, מ", ["V", 10, 7, 40]], mh: ["מלכים א ז, מה", ["V", 10, 7, 45]], mt: ["מלכים א ז, מט", ["V", 10, 7, 49]], n: ["מלכים א ז, נ", ["V", 10, 7, 50]],
    dya: ["דברי הימים ב ד, יא", ["V", 39, 4, 11]], dtz: ["דברי הימים ב ד, טז", ["V", 39, 4, 16]], dka: ["דברי הימים ב ד, כא", ["V", 39, 4, 21]], dkb: ["דברי הימים ב ד, כב", ["V", 39, 4, 22]] };
  var KEL_ITEMS = [
    // ---- bronze (front row, from the viewer's right) ----
    { key: "sirot", row: 0, name: "הסירות (הכירות)", label: "הסירות (ז, מ; ז, מה)", verse: "מלכים א ז, מ; ז, מה; דברי הימים ב ד, יא; ד, טז", v: ["m", "mh", "dya", "dtz"], metal: "נחושת",
      q: [["רש״י ז, מ", "הכירות הן הן סירות, כמה דאת אמר: ככיור אש בעצים; וכן: והכה בכיור", [3673, 448]],
        ["רש״י ז, מ", "הכירות. של נחשת, לדשן את המזבח", [3673, 449]],
        ["רש״י שמות כז, ג", "סירתיו. כמין יורות", [3692, 1902]],
        ["מצודת ציון ז, מ", "הכירות. הסירות, כמו (שמואל א ב יד) והכה בכיור", [3449, 281]],
        ["רלב״ג ז, מ", "והנה אלו הסירות היו משמשות לשום בהם דשן המזבח", [3645, 296]],
        ["מלבי״ם ז, מ", "שהיו עשוים לדשן את האפר ככירה, מלשון ככיור אש בעצים", [3394, 408]]],
      shape: "צורת הסיר והשלשלאות (בחירת מודל)." },
    { key: "yaim", row: 0, name: "היעים", label: "היעים (ז, מ; ז, מה)", verse: "מלכים א ז, מ; ז, מה; דברי הימים ב ד, יא; ד, טז", v: ["m", "mh", "dya", "dtz"], metal: "נחושת",
      q: [["רש״י ז, מ", "מגרפות של נחשת... לחתות בהן דשן בתוך הסירות", [3673, 450]],
        ["רש״י שמות כז, ג", "מגרפות שנוטלים בהם הדשן, והן כמין כסוי הקדרה של מתכת דק ולו בית יד", [3692, 1904]],
        ["מצודת ציון ז, מ", "היעים. המכבדות, לגרף בהם הדשן", [3449, 282]],
        ["רלב״ג ז, מה", "הם מגרפו׳ של נחושת לדשן בהם המזבח", [3645, 298]]],
      shape: "הצורה (בחירת מודל)." },
    { key: "mizrakotN", row: 0, name: "המזרקות של נחושת", label: "המזרקות (ז, מ; ז, מה)", verse: "מלכים א ז, מ; ז, מה; דברי הימים ב ד, יא", v: ["m", "mh", "dya"], metal: "נחושת",
      q: [["רש״י שמות כז, ג", "ומזרקתיו. לקבל בהם דם הזבחים", [3692, 1905]],
        ["מצודת ציון ז, מ", "המזרקות. הספלים המקבלים בו הדם לזריקה", [3449, 283]],
        ["רלב״ג ז, מה", "הם כלים יקבלו בהם הדם להזות על המזבח", [3645, 299]],
        ["פסחים ה, ה, בבזיכי הפסח", "ולא היו לבזיכין שולים, שמא יניחום ויקרש הדם", [53, 42]],
        ["ברטנורא פסחים ה, ה", "רחבים היו מלמעלה ותחתיהם חדים, כדי שלא יוכלו לישב על הקרקע", [589, 239]]],
      shape: "הצורה — חרוט ששוליו חדים, ומוט בצד השפה (בחירת מודל). הוא מונח על צדו, שאינו יכול לעמוד." },
    { key: "mazlegot", row: 0, name: "המזלגות", label: "המזלגות (דה״ב ד, טז)", verse: "דברי הימים ב ד, טז", v: ["dtz"], metal: "נחושת",
      q: [["רש״י דה״ב ד, טז", "וגם מודיענו מזלגות שלא הזכר למעלה", [3662, 155]],
        ["רש״י שמות כז, ג", "כמין אנקליות כפופים, ומכה בהם בבשר ונתחבים בו ומהפך בהן על גחלי המערכה שיהא ממהר שרפתן", [3692, 1906]]],
      shape: "במודל: הצורה בחירת מודל, על פי לשון רש״י ״כמין אנקליות כפופים״." },
    // ---- gold, 7:49 and the instruments of 7:50 (middle row) ----
    { key: "perach", row: 1, name: "הפרח", label: "הפרח (ז, מט)", verse: "מלכים א ז, מט; דברי הימים ב ד, כא", v: ["mt", "dka"], metal: "זהב",
      q: [["רש״י ז, מט", "והפרח. של מנורה", [3673, 460]],
        ["רש״י דה״ב ד, כא", "פרשו רבותינו (מנחות כח:) הוא כנגד אותו פרח שהוסיף משה בפרשת בהעלתך", [3662, 163]],
        ["רד״ק ז, מט", "פרחי המנורה כמו שכתוב במנורת משה כפתור ופרח", [3540, 520]],
        ["מצודת ציון ז, מט", "קבוצת פרחי המנורה", [3449, 294]],
        ["רלב״ג ז, מט", "שעד פרחה שהיה בסוף ירכה ועד הנרות שהיו בקצה המנורה השני הכל הי׳ זהב", [3645, 312]],
        ["מלבי״ם ז, מט", "והפרח של המנורה, מפני שהדין הוא שאם המנורה אינה באה זהב א״צ גביעים כפתורים ופרחים", [3394, 422]]],
      shape: "הפרח והכפתור שתחתיו — בחירת מודל." },
    { key: "nerot", row: 1, name: "הנרות", label: "הנרת (ז, מט)", verse: "מלכים א ז, מט; דברי הימים ב ד, כא", v: ["mt", "dka"], metal: "זהב",
      q: [["רש״י ז, מט", "והנרת. בזיכין שנותנין בהן השמן והפתילה", [3673, 461]],
        ["רש״י דה״ב ד, כ", "מכלל שלא היו הנרות אדוקין", [3662, 161]],
        ["רד״ק ז, מט", "וכן הנרות שבעה בכל מנורה כמו במנורת משה", [3540, 520]],
        ["מצודת ציון ז, מט", "עשוים כעין בזיכין, ובהם משימין השמן והפתילות", [3449, 295]]],
      shape: "במודל: הקערה — בחירת מודל; השמן והפתילה — כלשון רש״י." },
    { key: "melkachayim", row: 1, name: "המלקחים", label: "המלקחים (ז, מט)", verse: "מלכים א ז, מט; דברי הימים ב ד, כא", v: ["mt", "dka"], metal: "זהב",
      q: [["רש״י ז, מט", "והמלקחים. שמרימים בהן את הפתילה מתוך השמן", [3673, 462]],
        ["רש״י דה״ב ד, כא", "והמלקחים זהב. שמגביהים הפתילה מן הנר שיש בו השמן", [3662, 164]],
        ["מצודת ציון ז, מט", "הצבתים ילקחו בהם הפתילות למושכם ולהניחם על מקום הראוי", [3449, 296]],
        ["רלב״ג ז, מט", "וכן המלקחים היו זהב כמו שהוגבל בתורה", [3645, 312]]],
      shape: "הצורה (בחירת מודל)." },
    { key: "sefotZemer", row: 1, name: "הספות — לרש״י כלי זמר", label: "הספות לרש״י (ז, נ)", verse: "מלכים א ז, נ", v: ["n"], metal: "זהב",
      q: [["רש״י ז, נ", "והספות. כלי של מיני זמר הוא, וכן מזמרות", [3673, 464]],
        ["רלב״ג ז, נ", "ואפשר שיהיו גם כן הספות מינים אחרים מכלי זמר", [3645, 316]]],
      shape: "הפסוק אינו מפרש איזה כלי זמר. בדברי הימים ב ד, כב לא נזכרו הספות.\nבמודל: הצורה (בחירת מודל), להמחשה בלבד." },
    { key: "sefotKad", row: 1, name: "הספות — לרד״ק כעין כדים", label: "הספות לרד״ק (ז, נ)", verse: "מלכים א ז, נ", v: ["n"], metal: "זהב",
      q: [["רד״ק ז, נ", "ואפשר שהם הנקראים בדברי רז״ל קיתון קיתונות", [3540, 522]],
        ["מצודת ציון ז, נ", "כלים כעין כדים, כי תרגם יונתן: קולין", [3449, 298]],
        ["רלב״ג ז, נ", "הם בדמיון כדים העשויים לשום בהם יין", [3645, 315]]],
      shape: "צורת הכד בחירת מודל." },
    { key: "mizmerot", row: 1, name: "המזמרות", label: "המזמרות (ז, נ)", verse: "מלכים א ז, נ; דברי הימים ב ד, כב", v: ["n", "dkb"], metal: "זהב",
      q: [["רש״י ז, נ", "כלי של מיני זמר הוא, וכן מזמרות", [3673, 464]],
        ["רד״ק ז, נ", "והמזמרות. כלי שמזמרים בהם", [3540, 523]],
        ["מצודת ציון ז, נ", "והמזמרות. כלי זמר", [3449, 299]],
        ["רלב״ג ז, נ", "הם כלי זמר עשוים מזהב", [3645, 316]],
        ["מלבי״ם דה״ב ד, כב", "והמזמרות. כלי זמר", [3364, 124]],
        ["ערכין י:", "מגריפה היתה במקדש", [134, 340]],
        ["ערכין יא.", "עשרה נקבים היו בה, כל אחד ואחד מוציא עשרה מיני זמר", [134, 342]],
        ["ערכין יא.", "היא אמה וגבוה אמה, וקתא יוצא הימנה", [134, 342]],
        ["רש״י ערכין יא.", "ובכל נקב היה קנה אחד ובכל קנה וקנה היו בו י׳ נקבים", [2190, 390]]],
      shape: "במודל: **המגריפה**, כלי שיר שהיה במקדש (בחירת מודל), כדוגמה לכלי שיר, ולא כפירוש המילה ״מזמרות״ דווקא. עשרה קנים, ובכל קנה עשרה נקבים — כלשון רש״י בערכין." },
    // ---- gold, the rest of 7:50 (back row) ----
    { key: "mizrakotZ", row: 2, name: "המזרקות של זהב", label: "המזרקות (ז, נ)", verse: "מלכים א ז, נ; דברי הימים ב ד, כב", v: ["n", "dkb"], metal: "זהב",
      q: [["רש״י ז, נ", "והמזרקות. לקבל דם", [3673, 465]],
        ["רש״י דה״ב ד, כב", "והמזרקות. לזרוק בהם דם על המזבח", [3662, 168]],
        ["רלב״ג ז, נ", "הם לקבל הדם ואחשוב שהיו משמשים לדם קדשים אשר יובא אל הקדש פנימה", [3645, 317]],
        ["פסחים ה, ה, בבזיכי הפסח", "ולא היו לבזיכין שולים, שמא יניחום ויקרש הדם", [53, 42]],
        ["ברטנורא פסחים ה, ה", "רחבים היו מלמעלה ותחתיהם חדים, כדי שלא יוכלו לישב על הקרקע", [589, 239]]],
      shape: "הצורה — חרוט ששוליו חדים, ומוט בצד השפה (בחירת מודל). הוא מונח על צדו, שאינו יכול לעמוד." },
    { key: "kapot", row: 2, name: "הכפות", label: "הכפות (ז, נ)", verse: "מלכים א ז, נ; דברי הימים ב ד, כב", v: ["n", "dkb"], metal: "זהב",
      q: [["רש״י ז, נ", "והכפות. לבזיכי לבונה", [3673, 466]],
        ["מצודת ציון ז, נ", "והכפות. הבזיכין שבהם הלבונה", [3449, 300]],
        ["רלב״ג ז, נ", "הם לשום בהם מלא קומץ לבונה להקטיר", [3645, 318]]],
      shape: "הצורה בחירת מודל; בתוכה לבונה." },
    { key: "machtot", row: 2, name: "המחתות", label: "המחתות (ז, נ)", verse: "מלכים א ז, נ; דברי הימים ב ד, כב", v: ["n", "dkb"], metal: "זהב",
      q: [["רש״י ז, נ", "לחתות בהן תרומת הדשן וגחלים להוליך ממזבח החיצון למזבח הפנימי להקטיר קטרת", [3673, 467]],
        ["רש״י שמות כז, ג", "בית קבול יש להם לטל בהן גחלים מן המזבח", [3692, 1907]],
        ["מצודת ציון ז, נ", "כלים לחתות בהם האש על הקטורת", [3449, 301]],
        ["רלב״ג ז, נ", "הם לחתות בהם גחלים להוליך ממזבח החיצון למזבח הזהב", [3645, 319]]],
      shape: "הצורה (בחירת מודל)." },
    { key: "petotKey", row: 2, name: "הפותות — לרש״י מפתחות", label: "הפותות לרש״י (ז, נ)", verse: "מלכים א ז, נ; דברי הימים ב ד, כב", v: ["n", "dkb"], metal: "זהב",
      q: [["רש״י ז, נ", "והפתות. מפתחות, שמעתי. שמפתחין בהם את המנעול", [3673, 468]],
        ["מצודת דוד ז, נ", "זהב. מוסב על הפותות, שהם היו מזהב", [3345, 693]]],
      shape: "צורת המפתח (בחירת מודל), להמחשה בלבד." },
    { key: "petotTzir", row: 2, name: "הפותות — לרד״ק צירי הדלתות", label: "הפותות לרד״ק (ז, נ)", verse: "מלכים א ז, נ", v: ["n"], metal: "זהב",
      q: [["רד״ק ז, נ", "תרגום יונתן ומוגלסיא והם צירי הדלתות", [3540, 524]],
        ["מצודת ציון ז, נ", "הם העשויות להציב בהן צירי הדלתות, לסבב אילך ואילך, ובמשנה (כלים פרק יא משנה ב) והפותה שתחת הציר", [3449, 302]],
        ["רלב״ג ז, נ", "מה שיכנס ציר הדלת בו שהוא מחובר לדלת, הנה זה היה בדביר ובהיכל מזהב", [3645, 320]],
        ["מלבי״ם ז, נ", "והפותות י״מ צירי הדלתות שכ״ה בלשון המשנה", [3394, 424]]],
      shape: "במודל: הצורה בחירת מודל — בית הציר בסף, והציר מורם ממנו כדי שייראה." }
  ];
  var KEL_INFO_Q = [
    ["רד״ק ז, מה", "כעין אותם הכלים שהיו באהל מועד כן עשה חירם למלך שלמה בבית המקדש", [3540, 508]],
    ["רד״ק ז, מה", "ממורט. זך ונקי מכל חלודה ומכל סיג", [3540, 509]],
    ["רלב״ג ז, מט", "זהב סגור. ר״ל נקי ומזוקק", [3645, 313]]
  ];
  // the words of a quote joined for the screen; the same words are checked against the DB by the report's script
  function kel_quotes(q) {
    return q.map((e) => "'" + e[1] + "' (" + e[0] + ")").join("; ");
  }
  function kel_refs(q, vkeys) {
    const out = [], seen = {};
    for (const k of vkeys || []) out.push(KEL_V[k]);
    for (const e of q) {
      const id = e[2][0] + ":" + e[2][1];
      if (seen[id]) continue;
      seen[id] = true;
      out.push([e[0], ["L", e[2][0], e[2][1]]]);
    }
    return out;
  }

  //@@include kel-kit

  // מזרק, as the book pp. מ, מד: a cone with a rod at the rim. MIZRAK_A2 (the user: "הוא נראה כספל מאורך, רק מחודד בסופו"; and "המזרק
  // לא יכול לעמוד על הרצפה"): the shared construction (shared/frag/mizrak.js) - higher than it is broad (1.3 times), the rod straight
  // and thin, as long as the rim is broad; LAID ON ITS SIDE on the stand, its side on the stone, the mouth to the west and the rod toward
  // the viewer - "ותחתיהם חדים, כדי שלא יוכלו לישב על הקרקע" (the Bartenura, Pesachim 5:5). Until now standing on its point, leaning.
  function kel_mizrak(g, mat) {
    //@@include mizrak
    const R = 1.45, m = tm_mizrak(mat, { r: R, handleYaw: -Math.PI / 2, seg: 56 }), al = Math.atan(1 / 2.6);
    m.traverse((o) => { if (o.isMesh) o.receiveShadow = true; });
    m.rotation.z = Math.PI / 2 - al;   // its side (from the point to the rim) along the stone
    m.position.set(2.0, R * 0.05, 0);    // the middle of its length over the item's place; the rim's lip just over the stone
    g.add(m);
    return 3.0;
  }

  // ----- the build -----
  async function buildKelim(ctx) {
    const M2 = ctx.M, F = ctx.LV.HAR;
    const KX = -60, KZ = -118;           // the exhibit's centre, see the header (model choice)
    const g = new Group();
    g.name = "kelim";
    g.visible = false;                   // hidden by default: only the pill or the UI opens it
    ctx.root.add(g);
    ctx.layers.kelim = g;

    const gold = goldKind(M2.gold.clone(), "sagur");   // the one gold recipe; both faces, the vessels are open shells. GOLD_KINDS_452: 7:49-50 "זהב סגור"
    gold.map = TEX.goldSmooth.map;   // GOLD_ONE_701: כלים - זהב חלק, בלי קווי הלוחות של הכתלים
    gold.side = DoubleSide;
    const bronze = vsl_bronze(M2, 0xB8683A, 0.3);
    bronze.side = DoubleSide;
    const dark = new MeshStandardMaterial({ color: 0x3a2706, roughness: 0.8 });
    const oil = new MeshStandardMaterial({ color: 0xB98F1E, roughness: 0.18, metalness: 0.1, side: DoubleSide });
    const wick = new MeshStandardMaterial({ color: 0xE8E0CC, roughness: 0.9 });
    const incense = new MeshStandardMaterial({ color: 0xF2EEE2, roughness: 0.95 });

    // the stand: three stone steps, the front (south) lowest. Model choice.
    const ROWS = [
      { y: 0.8, z: 6.5, w: 30, d: 6.5, keys: 4, pitch: 7.2 },
      { y: 2.2, z: 0, w: 43, d: 6.5, keys: 6, pitch: 7 },
      { y: 3.6, z: -6.5, w: 43, d: 6.5, keys: 5, pitch: 7 }   // 0, +-7, +-14: between the middle row's +-3.5, +-10.5, +-17.5, nothing hides behind a tall one
    ];
    const standMat = new MeshStandardMaterial({ color: 0x8c8273, roughness: 0.88 });   // darker than the court's floor, so that the gold reads on it. STAND_702: אבן חלקה, גוש אחד (עד כאן מרקם של כותל - לבנים קטנות גם על פני הלוחות)
    // STAND_702: כל מדרגה - גוף אבן, ועליו לוחות אבן שפתם מסותתת ובולטת מעט לפנים, לוח לכל כלי (עד כאן: שלוש תיבות). הגבהים, והמקום שעליו עומד כל כלי - כמו שהיו
    standMat.userData = Object.assign({}, standMat.userData, { tmNat: [0.16, 0.3, 0, 0] });
    const slabMat = new MeshStandardMaterial({ color: 0xa3988a, roughness: 0.8 }); slabMat.userData = Object.assign({}, slabMat.userData, { tmNat: [0.14, 0.2, 0, 0] });
    for (const r of ROWS) {
      box(g, r.w, r.y - 0.24, r.d, standMat, KX, F, KZ + r.z);
      const n = Math.round(r.w / 7.1), sw = r.w / n, S = tm_vkBox(sw - 0.035, r.d + 0.2, 0.04, [[0.14, 0], [0.12, 0.02], [0.05, 0.055], [0.05, 0.075], [0, 0.1], [0, 0.2], [0.035, 0.24]], { top: true, bot: true, k: 2 });
      const im = new InstancedMesh(S, slabMat, n), m = new Matrix4(), cl = new Color();
      for (let i = 0; i < n; i++) { im.setMatrixAt(i, m.makeTranslation(KX - r.w / 2 + sw * (i + 0.5), F + r.y - 0.24, KZ + r.z + 0.1)); const q = 0.93 + 0.1 * Math.abs(Math.sin(i * 12.9 + r.z)); im.setColorAt(i, cl.setRGB(q, q * 0.995, q * 0.98)); }
      im.receiveShadow = im.castShadow = true; im.name = "kelimStandSlabs"; g.add(im);
    }

    const BUILD = {
      sirot: (t) => kel_sir(t, bronze),
      yaim: (t) => kel_yaa(t, bronze),
      mizrakotN: (t) => kel_mizrak(t, bronze),
      mazlegot: (t) => kel_mazleg(t, bronze),
      perach: (t) => kel_perach(t, gold),
      nerot: (t) => kel_ner(t, gold, oil, wick),
      melkachayim: (t) => kel_melkachayim(t, gold),
      sefotZemer: (t) => kel_cymbals(t, gold),
      sefotKad: (t) => kel_kad(t, gold),
      mizmerot: (t) => kel_magrefa(t, gold, dark),
      mizrakotZ: (t) => kel_mizrak(t, gold),
      kapot: (t) => kel_kaf(t, gold, incense),
      machtot: (t) => kel_machta(t, gold),
      petotKey: (t) => kel_key(t, gold, bronze, M2.stoneSmooth),
      petotTzir: (t) => kel_pota(t, gold, M2.stoneSmooth)
    };
    const items = [];
    const counters = [0, 0, 0];
    for (const it of KEL_ITEMS) {
      const r = ROWS[it.row], i = counters[it.row]++;
      const pitch = r.pitch;
      // Hebrew order: the first at the viewer's right; the viewer stands south of the stand and looks north, his right is east (+x)
      const x = KX + (r.keys - 1) / 2 * pitch - i * pitch, y = F + r.y, z = KZ + r.z;
      const t = new Group();
      t.name = "kelim-" + it.key;
      t.position.set(x, y, z);
      g.add(t);
      let h = 3;
      try {
        h = BUILD[it.key](t);
      } catch (e) {
        console.error("[kelim] " + it.key, e);
      }
      const text = kel_quotes(it.q) + ". " + it.shape;
      const anchor = [x, y + h / 2, z];
      items.push({
        key: it.key, name: it.name, label: it.label, verse: it.verse, metal: it.metal, text, shape: it.shape, refs: kel_refs(it.q, it.v), anchor,
        fly: { pos: [x, y + h / 2 + 7, z + 12], target: anchor }
      });
      ctx.labels.push({ text: it.label, x, y: y + h + 1.1, z, size: 2, layer: "kelim", kelimKey: it.key });
    }
    const TITLE = "כלי הבית — סוף פרק ז";
    ctx.labels.push({ text: TITLE, x: KX, y: F + 13.5, z: KZ - 6.5, size: 3.4, layer: "kelim", kelimKey: "__title" });
    ctx.labels.push({ text: "כלי הנחושת (ז, מ; ז, מה)", x: KX + 18.5, y: F + 3.4, z: KZ + 6.5, size: 2, layer: "kelim", kelimKey: "__nechoshet" });
    ctx.labels.push({ text: "כלי הזהב (ז, מט–נ)", x: KX - 18.5, y: F + 3.4, z: KZ + 6.5, size: 2, layer: "kelim", kelimKey: "__zahav" });

    const INFO = "כלי הבית שבסוף פרק ז.\nכלי הנחושת שעשה חירם: ״ויעש חירום את הכירות ואת היעים ואת המזרקות״ (ז, מ), ״נחשת ממרט״ (ז, מה), ועוד ״המזלגות״ (דברי הימים ב ד, טז).\nכלי הזהב שעשה שלמה: ״והפרח והנרת והמלקחים זהב״ (ז, מט), ״והספות והמזמרות והמזרקות והכפות והמחתות זהב סגור והפתות״ (ז, נ)." + kel_quotes(KEL_INFO_Q) + ". " +
      "מזבח הזהב, השלחן והמנורות (ז, מח–מט) עומדים במקומם בהיכל.\nבמודל: **המוצג כאן להמחשה בלבד** — לא מקומו בחצר ולא גודל הכלים מן המקורות, וכל צורה שאין לה מקור מסומנת ״בחירת מודל״.";
    const REFS = [["מלכים א ז, מ", ["V", 10, 7, 40]], ["מלכים א ז, מה", ["V", 10, 7, 45]], ["מלכים א ז, מח", ["V", 10, 7, 48]], ["מלכים א ז, מט", ["V", 10, 7, 49]], ["מלכים א ז, נ", ["V", 10, 7, 50]],
      ["דברי הימים ב ד, יא", ["V", 39, 4, 11]], ["דברי הימים ב ד, טז", ["V", 39, 4, 16]], ["דברי הימים ב ד, יט", ["V", 39, 4, 19]], ["דברי הימים ב ד, כ", ["V", 39, 4, 20]], ["דברי הימים ב ד, כא", ["V", 39, 4, 21]], ["דברי הימים ב ד, כב", ["V", 39, 4, 22]]]
      .concat(kel_refs(KEL_INFO_Q));

    ctx.shared.kelim = {
      on: false,
      title: TITLE,
      info: INFO,
      refs: REFS,
      items,
      existing: [   // built in their places in the house (55-interior.js): the UI may link to them
        { name: "מזבח הזהב", verse: "מלכים א ז, מח", fly: "incenseAltar" },
        { name: "השלחן", verse: "מלכים א ז, מח", fly: "shulchanot" },
        { name: "המנורות", verse: "מלכים א ז, מט", fly: "menorot" }
      ],
      set(v) {
        this.on = !!v;
        g.visible = this.on;
      }
    };

    ctx.shared.flyPoints = ctx.shared.flyPoints || {};
    // from the south, between the inner court's north wall and the stand; the view runs north over the free court (the ray stays clear)
    ctx.shared.flyPoints.kelim = { pos: [KX + 5, F + 21, KZ + 40], target: [KX + 5, F + 4.5, KZ - 2] };

    // the pill. It stands over the title; from inside the inner court or the house (no sight of the exhibit through the wall) it is not drawn
    const ANCHOR = [KX, F + 16, KZ - 6.5];
    ctx.shared.modelButtons = ctx.shared.modelButtons || [];
    ctx.shared.modelButtons.push({
      id: "kelim",
      label: "הצג את כלי הבית",
      labelOn: "הסתר את כלי הבית",
      title: "הכלים שבסוף פרק ז: הסירות, היעים והמזרקות של נחושת (ז, מ; ז, מה), המזלגות (דברי הימים ב ד, טז), והפרח, הנרות, המלקחים, הספות, המזמרות, המזרקות, הכפות, המחתות והפתות של זהב (ז, מט–נ).",
      anchor: () => {
        const c = ctx.camera.position;
        return c.z < -74 || c.y > 34 ? ANCHOR : null;
      },
      maxDist: 110,
      get: () => ctx.shared.kelim.on,
      set: (on) => ctx.shared.kelim.set(on)
    });
  }
