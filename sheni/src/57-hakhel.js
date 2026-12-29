  // plugin/js/hakhel.js
  // ===== Beit Sheni 4.8.8 (HAKHEL_488): HAKHEL - THE KING'S READING =====
  // The user, 8.12.2026 17:57 ("תוסיף את הדגמת הקהל את הנשים תעשה מרחוק כך שלא יוצג ממש / כמובן שהנשים יהיו צנועות ממש"), 18:15
  // ("קח בחשבון שהקהל צריך להיות מלאאאאאאאאאא אנשים נשים וטף"), 19:34 (514: the high priest in his eight garments; "סגן אין לו 8 בגדים,
  // צריך בגדי הדיוט"; "תוסיף מתג" - the king reads sitting or standing), 19:35 ("תעמיד על הגזוזטראות" - the women on the balconies, a model
  // choice: no source puts them there at Hakhel; Middot 2:5 and Sukkah 51b speak of the women's court and of the rejoicing). The words, as
  // read in his library: Mishnah Sotah 7:8 (67:52) "פרשת המלך כיצד. מוצאי יום טוב הראשון של חג, בשמיני במוצאי שביעית, עושין לו בימה של
  // עץ בעזרה, והוא יושב עליה... חזן הכנסת נוטל ספר תורה ונותנה לראש הכנסת, וראש הכנסת נותנה לסגן, והסגן נותנה לכהן גדול, וכהן גדול נותנה
  // למלך, והמלך עומד ומקבל וקורא יושב. אגריפס המלך עמד וקבל וקרא עומד, ושבחוהו חכמים..."; the Rambam, Chagigah 3:1-7 (351:30-36): "תוקעין
  // בחצוצרות בכל ירושלים כדי להקהיל את העם. ומביאין בימה גדולה ושל עץ היתה ומעמידין אותה באמצע עזרת נשים... כדי להדרו ברב בני אדם...
  // ומוסיף שבע ברכות"; the Raavad (5292:16), the Yerushalmi, Megillah 1:4 (160:32), the Meiri, Megillah 5a (2194:45) - why it is put off
  // after Shabbat (the card). The demonstration: the trumpets; the people in the women's court round the wooden bimah in its middle, the
  // women on the balconies (57-add208.js SH.eznGezuztra), more on the Mount; the scroll from hand to hand - the chazan, the head of the
  // synagogue, the segan (in an ordinary priest's four), the high priest (in his eight - shared/frag/hp-kit.js), the king, standing; the
  // king reads, sitting (or standing, as Agrippas - the switch sh113); the passages; the blessings.
  // The demonstration itself is shared/frag/hakhel.js (tm_hakhel - one text for both houses); here, the Second House's place.
  // MODEL CHOICES: the bimah's size, height, steps and seat; where each stands; the scroll's form; the king's robe and crown; the
  // trumpeters; the people's number and places; the women on the balconies; the moments of each stage and what the eye watches.
  //@@include demo-seg
  //@@include hakhel
  async function buildHakhel(ctx2) {
    const SH = ctx2.shared;
    if (!SH.priestKit) return;
    // LESSER_BIG_503 (יוני, 13.12.2026: "לבדוק הכל"): אף אחד מן הקהל אינו בתוך לשכת סנהדרין קטנה - לפי המקום שבו הלשכה מצוירת
    // והמקום שבו האדם יצויר (העזרות הנמדדות בין הכתלים מזיזות את שניהם, כל אחד לפי מקומו: 58-warp.js; תיבה
    // במספרים כפי שנבנו החטיאה את האנשים שליד גב הלשכה, בהפרש שתי אמות וחצי); שתי הלשכות שבהר הבית (הקהל נבנה פעם אחת)
    const LB = [];
    const inLesser = (x, z) => {
      if (!LB.length && Array.isArray(SH.lesserGroups)) for (const o of SH.lesserGroups) { const v = o.visible; o.visible = true; o.updateWorldMatrix(true, true); const b = new Box3().setFromObject(o); o.visible = v; if (!b.isEmpty()) LB.push(b); }
      const P = [[x, z]];   // האדם במקום שנבנה (קהל המצויר כחתיכה אחת אינו זז) ובמקום שמידת העזרות מזיזה אותו
      try { if (typeof WARP === "object" && WARP && WARP.on && typeof WARP.d === "function") { const d = WARP.d(x, z, [0, 0]); P.push([x + d[0], z + d[1]]); } } catch (_) {}
      for (const b of LB) for (const [wx, wz] of P) if (wx > b.min.x - 0.7 && wx < b.max.x + 0.7 && wz > b.min.z - 0.7 && wz < b.max.z + 0.7) return true;
      return false;
    };
    return tm_hakhel(ctx2, {
      house: "sheni", KK: SH.priestKit, hpKit: SH.hpKit, CX: 161, CZ: 0, Y0: 6, floorFrom: 20,
      open: [[206, 36, -50], [184, 30, -40]],   // HAKHEL_OPEN_702 (M-053): גם כאן גג לשכת הסנהדרין הקטנה מילא את אמצע התמונה והסתיר את הבימה; מצפון־מזרח רואים את הקהל ואת הבימה
      bimBack: 11.4,   // LESSER_FULL_603: העין שמול הבימה - ב־x 149.6 (147 עד עכשיו): לשכת הסנהדרין שעל פתח העזרה מגיעה עכשיו עד x 147.9, והעין הייתה בתוכה
      // the women's court between its walls (10-core.js: 97.5 .. 224.6, z -63.6 .. 63.6 inside), without its four corner chambers, the lesser
      // Sanhedrin by its entrance, the fifteen steps, the golden lamps' stands and the roof's columns (the roofing "in the name of Rav Chaim
      // Kanievsky")
      area: [97.9, 224.4, -63.2, 63.4],
      free: (x, z) => {
        if (x < 97.5 || x > 224.6 || z < -63.6 || z > 63.6) return false;
        if ((x < 134.8 || x > 187.2) && Math.abs(z) > 26.3) return false;
        if (inLesser(x, z)) return false;   // LESSER_BIG_503: לשכת הסנהדרין הקטנה, בגודל מלא
        if (Math.hypot(x - 96, z) < 24.6) return false;
        const L = SH.simchaLamps && typeof SH.simchaLamps.spots === "function" ? SH.simchaLamps.spots() : [[155, -20], [173, -20], [155, 20], [173, 20]];
        for (const [mx, mz] of L) if (Math.hypot(x - mx, z - mz) < 3.2) return false;
        const C = SH.eznRoof && SH.eznRoof.on && Array.isArray(SH.eznRoof.cols) ? SH.eznRoof.cols : [];
        for (const [cx, cz] of C) if (Math.hypot(x - cx, z - cz) < 1.9) return false;
        return true;
      },
      // LESSER_BIG_503: ולא בתוך לשכת הסנהדרין הקטנה שבהר הבית - של רש״י (x 257.5..283) או של הפשט (306.7..332.2), z -26.5..-7
      outer: { rect: [248, 336, -110, 110], skip: (x, z) => (Math.abs(z) < 5 && x < 300) || inLesser(x, z) },   // הר הבית, ממזרח לחיל
      women: { show: (on) => { if (SH.eznGezuztra) SH.eznGezuztra.set(on); }, on: () => !!(SH.eznGezuztra && SH.eznGezuztra.on) }   // the balconies (57-add208.js)
    });
  }
