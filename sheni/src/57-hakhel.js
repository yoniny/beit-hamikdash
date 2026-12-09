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
    return tm_hakhel(ctx2, {
      house: "sheni", KK: SH.priestKit, hpKit: SH.hpKit, CX: 161, CZ: 0, Y0: 6, floorFrom: 20,
      // the women's court between its walls (10-core.js: 97.5 .. 224.6, z -63.6 .. 63.6 inside), without its four corner chambers, the lesser
      // Sanhedrin by its entrance, the fifteen steps, the golden lamps' stands and the roof's columns (the roofing "in the name of Rav Chaim
      // Kanievsky")
      area: [97.9, 224.4, -63.2, 63.4],
      free: (x, z) => {
        if (x < 97.5 || x > 224.6 || z < -63.6 || z > 63.6) return false;
        if ((x < 134.8 || x > 187.2) && Math.abs(z) > 26.3) return false;
        if (x > 115.8 && x < 137.6 && z > -28.6 && z < -13.2) return false;
        if (Math.hypot(x - 96, z) < 24.6) return false;
        const L = SH.simchaLamps && typeof SH.simchaLamps.spots === "function" ? SH.simchaLamps.spots() : [[141, -20], [181, -20], [141, 20], [181, 20]];
        for (const [mx, mz] of L) if (Math.hypot(x - mx, z - mz) < 3.2) return false;
        const C = SH.eznRoof && SH.eznRoof.on && Array.isArray(SH.eznRoof.cols) ? SH.eznRoof.cols : [];
        for (const [cx, cz] of C) if (Math.hypot(x - cx, z - cz) < 1.9) return false;
        return true;
      },
      outer: { rect: [248, 336, -110, 110], skip: (x, z) => Math.abs(z) < 5 && x < 300 },   // the Mount, east of the chel
      women: { show: (on) => { if (SH.eznGezuztra) SH.eznGezuztra.set(on); }, on: () => !!(SH.eznGezuztra && SH.eznGezuztra.on) }   // the balconies (57-add208.js)
    });
  }
