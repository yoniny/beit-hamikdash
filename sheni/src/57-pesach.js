  // plugin/js/pesach.js
  // ===== Beit Sheni 4.8.7 (PESACH_487): THE PASSOVER OFFERING =====
  // The user, 8.12.2026 06:12 ("381 מאושר" - the design 379 and the model choices 380, all read in his library), 06:21 ("396. מתג" - the
  // weekday / Shabbat switch, with his sources: Pesachim 64a-b, the Meiri 64a, the Rambam Korban Pesach 1:11, the Shelah - all checked in
  // the library, 401), 06:28 ("אתה צודק: מתג" - throwing or pouring, 404). The stages, as Mishnah Pesachim 5 (book 53, lines 38-47):
  //  א. the hour (5:1): "בערבי פסחים נשחט (התמיד) בשבע ומחצה וקרב בשמונה ומחצה... והפסח אחריו" - the clock from 13:30;
  //  ב. the three groups (5:5): "נכנסה כת הראשונה, נתמלאת העזרה, נעלו דלתות העזרה. תקעו, הריעו ותקעו" - the court's gates really shut;
  //  ג. the rows (5:5): "הכהנים עומדים שורות שורות, ובידיהם בזיכי כסף ובזיכי זהב. שורה שכלה כסף כסף, ושורה שכלה זהב זהב... ולא היו
  //     לבזיכין שולים" (the Rambam 1:13: "מזרקי כסף ומזרקי זהב... כדי שיהיה להם נוי");
  //  ד. the blood (5:6): "שחט ישראל וקבל הכהן, נותנו לחברו וחברו לחברו, ומקבל את המלא ומחזיר את הריקן. כהן הקרוב אצל המזבח זורקו זריקה
  //     אחת כנגד היסוד" - or the Rambam 1:14: "שופכו שפיכה אחת כנגד היסוד" (the switch: Pesachim 64b "מאן תנא פסח בזריקה? רבי יוסי
  //     הגלילי היא"; Rashi there: "למרחוק, ולא בשפיכה בנחת מקריב הכלי לכותל המזבח");
  //  ה. the Hallel (5:7) by the Levites on the duchan, "אם גמרו שנו, ואם שנו שלשו"; the Rambam 1:12: "על כל קריאה וקריאה תוקעין שלש
  //     תקיעות בחצוצרות, תקיעה תרועה ותקיעה";
  //  ו. the hanging (5:9): "אנקליות של ברזל היו קבועים בכתלים ובעמודים... ומי שאין לו מקום... מקלות דקים חלקים... ומניח על כתפו ועל כתף
  //     חברו, ותולה ומפשיט";
  //  ז. the parts (5:10): "קרעו והוציא אמוריו, נתנו במגיס והקטירן על גבי המזבח";
  //  ח. the going out - by the switch: on a weekday each group goes out when it is done, the court opened and shut again for the next
  //     (the Shelah: "גמרו להקריב, פותחין העזרה. יצאה כת א', נכנס כת ב', נועלין דלתות העזרה"; the Rambam 1:15), and they go to roast at
  //     once (the Meiri 64a: "אבל בחול תיכף שהיה ענין ההקרבה נעשה היו יוצאין וצולין את פסחיהם"); on Shabbat (5:10, the Bartenura "בשבת
  //     קאמר", the Meiri, the Rambam 1:17) "יצתה כת ראשונה וישבה לה בהר הבית, שניה בחיל, והשלישית במקומה עומדת. חשכה, יצאו וצלו את
  //     פסחיהן". After the third, in both: "רוחצים את העזרה" (the Rambam 1:15, and 1:16 on Shabbat).
  // MODEL CHOICES (380, approved): about 60 in a group and a lamb to each ten (an illustration, not a number); four rows of priests, two of
  // silver and two of gold, from the place of slaughter to the altar's northern base; the slaughter, the hanging and the flaying shown at a
  // few companies only; the hours of the stages; where the companies stand, the Levites, the hooks used, the bowl of the parts.
  // ===== 4.8.8 (the user, 8.12.2026 13:27, 449: "המזרקים לא באמת עוברים בידים של הכהנים והדם לא נזרק אלא עף באויר מעצמו. אשמח שתטפל
  // בזה עד הסוף"; 13:38, 450-454): PESACH_PASS_488 - the bowl goes truly from hand to hand. Each priest holds one bowl; the head of the row
  // receives the blood (he turns to the slain lamb and holds his bowl to it); then each two neighbours turn to each other: the one nearer
  // the altar holds his empty bowl in his right hand, takes the full one from his fellow's two hands with his left, and then gives him the
  // empty ("ומקבל את המלא ומחזיר את הריקן" - the full first); the last turns to the altar, lifts the bowl and throws with his arms - the
  // blood leaves the bowl at the throw and flies to the altar's wall over the yesod and runs down onto it (or, in the pouring, he steps to
  // the yesod, brings the bowl over it to the wall and pours). Each row all silver or all gold - "לא היו מעורבין" (5:5; the Bartenura:
  // "דהכי שפיר טפי"); the bowls pointed beneath (shared/frag/mizrak.js - the Bartenura: "ותחתיהם חדים"). PESACH_HANG_488 (450): the lamb
  // hung on a hook of the low pillars - the Bartenura (5:9): "ובעמודים - שהיו קבועין בבית המטבחיים בעזרה עמודים קטנים נקראים ננסים" - by
  // its hind legs' hocks, head down (Tamid 4:2: "לא היה שובר בו את הרגל, אלא נוקבו מתוך ערכובו ותולה בו"; the Bartenura on 5:9: "ותולה
  // אותו בגידי ארכובותיו"), and flayed from above downward ("היה מפשיט ויורד עד שהוא מגיע לחזה", Tamid 4:2): the fleece goes and the
  // flesh shows beneath it. PESACH_STICK_488 (452): the stick on two shoulders, the lamb hung from it and flayed (on Shabbat too - the
  // Bartenura on 5:9: "ואין הלכה כרבי אליעזר, שמותר לטלטל אותן המקלות, דאין שבות במקדש"). PESACH_OUT_488 (454): each company goes out
  // with its lamb in its skin on a man's back - Pesachim 65b (106:2008): "תנא: כל אחד ואחד נותן פסחו בעורו, ומפשיל לאחוריו. אמר רב
  // עיליש: טייעות". PESACH_SLOW_488 (451: "הכל מורץ מדי שם תאט את זה"): the whole demonstration slower, each stage seen.
  // PESACH_ROAST_488 (460: "תראה גם את הצליה של הקרבן - זהירות! צריך דיוק ממש!"; 464: "א: מתג ב: מאושר ג: השפוד צריך להיות לאורך
  // התנור לא ע"י קורה אלא כמין ווים שתופסים אותו בתוך (!) התנור"): THE ROASTING - after the washing (on Shabbat after dark), outside the
  // mount by the foot of the Chulda gates' way (the place approved, 464 ב). Pesachim 7:1 (53:56): "כיצד צולין את הפסח, מביאין שפוד של
  // רמון, תוחבו מתוך פיו עד בית נקובתו, ונותן את כרעיו ואת בני מעיו לתוכו, דברי רבי יוסי הגלילי. רבי עקיבא אומר, כמין בשול הוא זה, אלא
  // תולין חוצה לו" - the switch (sh107; 464 א); the Bartenura (589:318, 320): "ולא שאר עצים, דמפקי מיא... ובשפוד של מתכת לא"; "תוחבן
  // בשפוד למעלה מפיו של טלה. והלכה כרבי עקיבא" - the lamb hangs its mouth up, the legs and the entrails on the spit above its mouth; the
  // Rambam (Korban Pesach 8:10, 350:105): "תוחבו מתוך פיו עד בית נקובתו בשפוד של עץ ותולהו לתוך התנור והאש למטה ותולה כרעיו ובני מעיו
  // בתנור חוצה לו... ושפוד של רמון היו בוררין לצליתו כדי שלא יזרק את מימיו ויבשלהו"; 7:2: "נגע בחרסו של תנור, יקלוף את מקומו" (the
  // Rambam 8:11 "מפני שהוא צלי החרס") - the lamb in the oven's middle, far from its sides; whole (the Rambam 10:11). The spit along the
  // oven, held by hooks inside it (464 ג). MODEL CHOICES: the oven's form and size, the hooks, the fire, the place, the men, the colours.
  // MODEL CHOICES (4.8.8): ten priests in a row, 2.1 amot apart; which hand holds which bowl; how they turn and lean; the hook's height
  // (the middle of three); the owner who carries, hangs and flays; when each stage comes and what the eye watches.
  async function buildPesach(ctx2) {
    const { M: M2, LV } = ctx2;
    const SH = ctx2.shared;
    if (!ctx2.root) return;
    const PS = { built: false, run: false, saved: null };
    // ---- the two switches (399, 405): read by the demonstration whenever it runs
    SH.pesachDay = SH.pesachDay || { mode: "chol", set(m) { this.mode = m === "shabbat" ? "shabbat" : "chol"; return this.mode; } };
    SH.pesachBlood = SH.pesachBlood || { mode: "zerika", set(m) { this.mode = m === "shefika" ? "shefika" : "zerika"; return this.mode; } };
    SH.pesachRoast = SH.pesachRoast || { mode: "akiva", set(m) { this.mode = m === "yossi" ? "yossi" : "akiva"; return this.mode; } };   // PESACH_ROAST_488 (464 א)
    // HOLACHA_SH_702 (דיווח, 27.12.2026: ״רצוי להוסיף... מחלוקת״): חכמים - בהליכה (ברירת המחדל), ורבי שמעון - ״מכשיר בהילוך, שהיה אומר: אי אפשר שלא בשחיטה ושלא בקבלה ושלא בזריקה, אבל אפשר בלא הילוך״
    // (זבחים יג., 130:510). אצלו - המוסרים עומדים במקומם, והאחרון זורק ממקומו
    SH.pesachHolacha = SH.pesachHolacha || { mode: "chachamim", set(m) { this.mode = m === "shimon" ? "shimon" : "chachamim"; return this.mode; } };
    // CUP_702 (דיווח, 27.12.2026): ״רבי יהודה אומר, כוס היה ממלא מדם התערבות, זרקו זריקה אחת על גבי המזבח, ולא הודו לו חכמים״ (פסחים ה, ח; 53:45)
    SH.pesachCup = SH.pesachCup || { mode: "no", set(m) { this.mode = m === "yehuda" ? "yehuda" : "no"; return this.mode; } };
    const G = new Group();
    G.name = "pesachDemo";
    G.visible = false;
    G.userData.noPickTree = true;   // its figures, lambs and bowls are no floor and no target
    ctx2.root.add(G);
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
    const win = (t, a, b) => sm((t - a) / Math.max(1e-3, b - a));
    const seg = (u, a, b) => clamp((u - a) / Math.max(1e-6, b - a), 0, 1);   // the share of u between a and b
    const lerpA = (a, b, u) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a + d * u; };
    // ---- the floor under a point of the house's numbers, as shown (WARP_FLOOR_487), not this demonstration
    const ray = new Raycaster(), RDN = new Vector3(0, -1, 0), FLC = new Map();
    const floorAt = (x, z, from) => {
      const k = Math.round(x * 2) + "," + Math.round(z * 2) + "," + Math.round(from || 30);
      if (FLC.has(k)) return FLC.get(k);
      const q0 = typeof WARP !== "undefined" && WARP.h ? WARP.h(x, z) : [x, z];
      ray.set(new Vector3(q0[0], from || 30, q0[1]), RDN); ray.near = 0; ray.far = 60; ray.camera = ctx2.camera;
      let y = null;
      for (const h of ray.intersectObjects(ctx2.root.children, true)) {
        const o = h.object;
        if (!o.isMesh || o.isSprite) continue;
        let ok = true;
        // BENCH_ONCE_700 (סריקת פייבל, 20.12.2026: הכהנים בשורה x 48 ריחפו אמה מעל האיצטבאות - הקרן פגעה בראש השורה, וההזזה של 58-warp.js
        // הרימה אותם עוד אמה): האיצטבאות אינן רצפה כאן - ההרמה עליהן היא של ההזזה בלבד (BENCH_FEET_487), כמו הקערות שבידיהם (liftH)
        for (let q = o; q; q = q.parent) { if (q.visible === false || q === G || q.name === "highBenches" || (q.userData && q.userData.noPickTree)) { ok = false; break; } }
        if (!ok) continue;
        const m = Array.isArray(o.material) ? o.material[0] : o.material;
        if (!m || m.visible === false || (m.transparent && m.opacity < 0.5 && !(o.userData && o.userData.fade))) continue;
        if (o.userData && (o.userData.walkDoor || o.userData.label)) continue;
        y = h.point.y; break;
      }
      FLC.set(k, y);
      return y;
    };
    const F = LV.KOH;   // the priests' court's floor (16)
    // EXEDRA_PESACH_701 (הסריקה הכללית, 23.12.2026): הקרן יורדת מגובה 30 - לגובה המזבח - רק במקום המזבח והכבש; בשאר העזרה מגובה 21, מתחת לגג האכסדרה. כשהמזבח
    // בצפון הכתות והבעלים עוברים תחתיו, והבעלים קפץ שם לרגע אל ראש הגג
    const fl = (x, z) => { const zN = altarN(), y = floorAt(x, z, x > 39 && x < 72 && z > zN - 1 && z < zN + 66 ? 30 : 21); return y == null ? F : y; };
    // PESACH_PASS_488: the benches' rows lift whatever stands over them where it is drawn (58-warp.js BENCH_FEET_487) - a priest on a row
    // and the bowl in his hand over the channel beside it would part; the bowl is set by its holder's lift, not its own
    const liftH = (x, z) => {
      const B = SH.benches; if (!B || !B.on || typeof B.liftAt !== "function") return 0;
      const w = typeof SH.warpP === "function" ? SH.warpP([x, F, z]) : [x, F, z];
      return B.liftAt(w[0], w[2], F) || 0;
    };
    // ---- the kit's figures (as the showbread's, 57-lechem.js): the robe, the face, hand.js's hands, the arms solved to the hands' places
    const KK = SH.priestKit;
    if (!KK || !KK.handWr) { console.warn("[pesach] no priest kit"); return; }
    const KF = (() => {
      const FS = KK.FS, sc = (q, s) => q.scale(s, s, s), W1 = (q) => KK.white(q);
      return { FS, up: KK.UP * FS, fo: KK.FORE * FS, sx: KK.SH_X * FS, sy: KK.SH_Y * FS,
        upG: sc(KK.sleeveUp(KK.UP).clone(), FS),
        foG: sc(KK.sleeveFo(KK.FORE).clone(), FS),
        footG: { 1: sc(KK.footGeo(1).translate(-0.1, 0, 0), FS), "-1": sc(KK.footGeo(-1).translate(0.1, 0, 0), FS) },
        neckG: KK.at(new CylinderGeometry(0.066, 0.072, 0.09, 12), 0, 1.925, 0),
        // the Israelite's kippah (as the bikkurim's, 57-add208.js HANDS_K)
        kipG: (() => { try { return W1(KK.at(KK.rot(KK.sph(KK.HR[0] * 1.09, KK.HR[1] * 1.09, KK.HR[2] * 1.09, 28, 7, 0, Math.PI * 2, 0, 0.99), -0.14), 0, KK.HEAD_Y + 0.002, -0.004)); } catch (_) { return null; } })(),
        kipB: (() => { try { return W1(KK.at(KK.rot(KK.sph(KK.HR[0] * 1.09, KK.HR[1] * 1.09, KK.HR[2] * 1.09, 28, 7, 0, Math.PI * 2, 0, 0.9), -0.55), 0, KK.HEAD_Y + 0.002, -0.006)); } catch (_) { return null; } })(),   // TEF_YAD_701: כיפה מעט לאחור, שהתפילין של ראש ייראו לפניה
        kipM: new MeshStandardMaterial({ color: 0x1c1c22, roughness: 0.9 }) };
    })();
    const DOWN = new Vector3(0, -1, 0), _a = new Vector3(), _n = new Vector3(), _w = new Vector3(), _v = new Vector3();
    const arm = (lean, sd, m) => {
      const up = new Mesh(KF.upG, m), fo = new Mesh(KF.foG, m), hd = new Mesh(KK.handWr(sd, "rest"), KK.mHand);
      for (const o of [up, fo, hd]) { o.castShadow = true; o.userData.noPick = true; lean.add(o); }
      const S0 = new Vector3(sd * KF.sx, KF.sy, 0); up.position.copy(S0);
      return { sd, S0, up, fo, hd, pose: "rest", E: new Vector3(), W: new Vector3() };
    };
    const armTo = (A, W, q, pose, pole) => {
      if (pose && A.pose !== pose) { A.hd.geometry = KK.handWr(A.sd, pose); A.pose = pose; if (KK.tefHand) KK.tefHand(A.hd, pose); }   // TEF_YAD_701
      const a = KF.up, b = KF.fo;
      _a.subVectors(W, A.S0); const D = _a.length() || 1e-6; _a.multiplyScalar(1 / D);
      const Dc = Math.min(D, a + b - 1e-4), ca = clamp((a * a + Dc * Dc - b * b) / (2 * a * Dc), -1, 1);
      _n.copy(pole).addScaledVector(_a, -pole.dot(_a)).normalize();
      A.E.copy(A.S0).addScaledVector(_a, a * ca).addScaledVector(_n, a * Math.sqrt(Math.max(0, 1 - ca * ca)));
      A.W.copy(A.S0).addScaledVector(_a, Dc);
      A.up.quaternion.setFromUnitVectors(DOWN, _w.subVectors(A.E, A.S0).normalize());
      A.fo.position.copy(A.E);
      A.fo.quaternion.setFromUnitVectors(DOWN, _w.subVectors(A.W, A.E).normalize());
      A.hd.position.copy(A.W);
      if (q) A.hd.quaternion.copy(q); else A.hd.quaternion.copy(A.fo.quaternion);
    };
    const POLE_HANG = { 1: new Vector3(0.25, 0, -1).normalize(), "-1": new Vector3(-0.25, 0, -1).normalize() };
    const POLE_HOLD = { 1: new Vector3(0.45, -1, -0.25).normalize(), "-1": new Vector3(-0.45, -1, -0.25).normalize() };
    const hangW = (A) => A.S0.clone().add(new Vector3(A.sd * 0.07, -(KF.up + KF.fo) * 0.985, 0.1));
    const handQ = (sd, Fv, N) => {
      const Fh = new Vector3(0, -1, 0), Nh = new Vector3(-sd * Math.sin(0.95), 0, -Math.cos(0.95)), Bh = new Vector3().crossVectors(Fh, Nh);
      const Fn = Fv.clone().normalize(), Nt = N.clone().addScaledVector(Fn, -N.dot(Fn)).normalize(), Bt = new Vector3().crossVectors(Fn, Nt);
      return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(Fn, Nt, Bt).multiply(new Matrix4().makeBasis(Fh, Nh, Bh).transpose()));
    };
    const Q_UP = { 1: handQ(1, new Vector3(0, 0, 1), new Vector3(0, 1, 0)), "-1": handQ(-1, new Vector3(0, 0, 1), new Vector3(0, 1, 0)) };   // palms up, fingers forward
    // PESACH_PASS_488: the palms up and turned in a little - the two hands hold the pointed bowl between them, under its sides
    const Q_CUP = { 1: handQ(1, new Vector3(0, 0.12, 1), new Vector3(-0.6, 1, 0)), "-1": handQ(-1, new Vector3(0, 0.12, 1), new Vector3(0.6, 1, 0)) };
    // the palms forward and down a little (flaying: the hands on the hanging lamb)
    const Q_WORK = { 1: handQ(1, new Vector3(0, -0.3, 1), new Vector3(-0.3, 0, 1)), "-1": handQ(-1, new Vector3(0, -0.3, 1), new Vector3(0.3, 0, 1)) };
    // a figure of the kit: a priest (robe null - his garments, the head's tefillin) or an Israelite in his robe's colour, with a kippah
    // STAND_BENT_700 (יוני, 20.12.2026 06:14: ״צריך להיות בעמידה! אפשר כיפוף, אבל בעמידה... שחיטה זה רק בעמידה״): waist - דמות עם
    // מותניים (הבעלים השוחט והכהן המקבל): הכתונת בשני חלקים במותניים, וכל מה שמעליהם - הגוף העליון, הראש והזרועות - בקבוצה B
    // שמסתובבת שם (כמו ב־shared/frag/fig-kit.js וב־55-tamid.js). עד כאן ״כרעו״: הדמות כולה הונמכה אל תוך הרצפה
    const kohen = (n, name, robe, waist) => {
      const g = new Group(), lean = new Group(), S = new Group(); g.add(lean); S.scale.setScalar(KF.FS); lean.add(S); G.add(g); g.name = name || "";
      const add = (par, geo, m) => { const o = new Mesh(geo, m); o.castShadow = true; o.userData.noPick = true; par.add(o); return o; };
      const priest = robe == null, robeM = priest ? KK.mRobe : KK.clothMat(robe);
      waist = !!(waist && KK.gRobeLow && KK.gRobeUp && KK.WAIST && KK.kidBody);
      const WY = waist ? KK.WAIST * KF.FS : 0;
      let B = null, U = S, AR = lean, low = null;
      if (waist) {
        B = new Group(); B.position.y = WY; lean.add(B);
        U = new Group(); U.scale.setScalar(KF.FS); U.position.y = -WY; B.add(U);
        AR = new Group(); AR.position.y = -WY; B.add(AR);
        low = add(S, KK.gRobeLow, robeM); add(U, KK.gRobeUp, robeM);
      } else add(S, KK.gRobeBody, robeM);
      add(U, KF.neckG, KK.mSkin);
      const hg = KK.headOn(U, KK.HEAD_Y, KK.mBeards[n % KK.mBeards.length], n);
      hg.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
      if (priest) { add(U, KK.gSash, (SH.tamid && SH.tamid.belt === "white") ? KK.mSashWhite : KK.mSashDyed); add(U, KK.gHat, KK.mHat).position.y = KK.HAT_Y; if (KK.tefOn) KK.tefOn(hg); }
      // TEF_YAD_701 (דיווח משתמש, 23.12.2026: ״הישראלים יכולים להניח גם תפילין של יד״): הבעלים - תפילין של ראש ושל יד; ובערב פסח שחל בשבת - בלי (SH.tefOff)
      else { if (KF.kipG) add(U, KF.kipB || KF.kipG, KF.kipM); if (KK.tefOn) KK.tefOn(hg); }
      const fl2 = add(g, KF.footG[1], KK.mSkin), fr = add(g, KF.footG[-1], KK.mSkin); fl2.position.x = 0.1 * KF.FS; fr.position.x = -0.1 * KF.FS;
      const K = { G: g, L: lean, arms: { 1: arm(AR, 1, robeM), "-1": arm(AR, -1, robeM) }, hold: null, st: { x: 0, y: 0, z: 0, yaw: 0, lean: 0 }, B, low, WY, bw: null };
      if (!priest && KK.tefArm) { const A = K.arms[1]; KK.tefArm(A.up, A.fo, KF.up, KF.fo, 0.07 * KF.FS, 0.056 * KF.FS, robeM, A.hd, 1); }   // TEF_YAD_701
      for (const sd of [1, -1]) armTo(K.arms[sd], hangW(K.arms[sd]), null, "rest", POLE_HANG[sd]);
      return K;
    };
    // the hands: hanging, or palms up before him (a bowl in them)
    const handsRest = (K) => { if (K.hold === "rest") return; K.hold = "rest"; for (const sd of [1, -1]) armTo(K.arms[sd], hangW(K.arms[sd]), null, "rest", POLE_HANG[sd]); };
    const handsBowl = (K, y, d, w) => { const key = "b" + y.toFixed(2) + d.toFixed(2); if (K.hold === key) return; K.hold = key; for (const sd of [1, -1]) armTo(K.arms[sd], new Vector3(sd * (w || 0.16), y, d), Q_UP[sd], "flat", POLE_HOLD[sd]); };
    // STAND_BENT_700: עומד וכפוף - במותניים th (עד כ־80 מעלות), והירכיים יורדות d ונסוגות 0.55 ממנו (הברכיים כפופות תחת הכתונת -
    // kidBody של הערכה, כמו בקידוש ידיים ורגליים). ״המסגרת שלו״ (toL, toW) היא אז של הגוף העליון הכפוף, שבו הזרועות. כל העמדה
    // (putK, stand) מתחילה זקופה. stoopFor - הכיפוף הקטן ביותר שבו כל יד מגיעה אל מקומה (hands: [[יד, נקודה בעולם], ...]; u - כמה ממנו עכשיו)
    const stoop = (K, th, d) => {
      if (!K.B) return;
      th = th || 0; d = d || 0;
      const on = th > 1e-4 || d > 1e-4;
      K.bw = on ? { th, d, c: Math.cos(th), s: Math.sin(th) } : null;
      K.B.rotation.x = th;
      KK.kidBody({ bend: K.B, body: K.low, neck: null }, on ? { drop: d, back: 0.55 * d, th, lift: 0 } : null, on ? 1 : 0);
    };
    const stoopFor = (K, hands, u) => {
      if (!K.B) return null;
      const bw0 = K.bw; K.bw = null;
      const pts = hands.map(([sd, P]) => { const l = toL(K, P); return [l.x - sd * KF.sx, l.y, l.z]; });
      K.bw = bw0;
      const RR = (KF.up + KF.fo) * 0.97, WY = K.WY, SY = KF.sy; let TOP = 1.22;   // KNEES_702 (fig-kit.js)
      const far = (th, d) => { const c = Math.cos(th), sn = Math.sin(th); let m = 0; for (const [x, y, z] of pts) { const yy = y - (WY - d), zz = z + 0.55 * d; m = Math.max(m, Math.hypot(x, yy * c + zz * sn - (SY - WY), -yy * sn + zz * c)); } return m; };
      const least = (fn, lo, hi, st) => { if (fn(lo)) return lo; let x = lo; while (x < hi && !fn(Math.min(hi, x + st))) x += st; if (x >= hi) return hi; let v = Math.min(hi, x + st); for (let i = 0; i < 10; i++) { const m = (x + v) / 2; if (fn(m)) v = m; else x = m; } return v; };
      const sol = () => { const th = least((t) => far(t, 0) <= RR, 0, TOP, 0.05), d = far(th, 0) <= RR ? 0 : least((q) => far(TOP, q) <= RR, 0, 0.7, 0.03); return [th, d]; };
      let [th, d] = sol(); if (d > 0 && far(TOP, d) > RR + 1e-3) { TOP = 1.39; [th, d] = sol(); }
      const k = u == null ? 1 : u;
      stoop(K, th * k, d * k);
      return { th, d };
    };
    const putK = (K, x, z, yaw, walking, t) => { const y = fl(x, z); K.st = { x, y, z, yaw, lean: 0 }; K.G.position.set(x, y + (walking ? Math.abs(Math.sin(t * 9)) * 0.03 : 0), z); K.G.rotation.y = yaw; K.L.rotation.x = 0; K.G.visible = true; if (K.bw) stoop(K, 0, 0); };
    // PESACH_PASS_488: where he stands - his feet (x, z), his face (yaw: 0 to +z, PI/2 to the east) and his lean forward from the feet;
    // a point of the house in his lean's frame and back (as three.js draws him: the turn about y, then the lean about his x)
    const stand = (K, x, z, yaw, lean) => { const y = fl(x, z); K.st = { x, y, z, yaw, lean: lean || 0 }; K.G.position.set(x, y, z); K.G.rotation.y = yaw; K.L.rotation.x = lean || 0; K.G.visible = true; K.hold = null; if (K.bw) stoop(K, 0, 0); };
    const toL = (K, P, out) => {
      const s = K.st, c = Math.cos(s.yaw), sn = Math.sin(s.yaw), dx = P.x - s.x, dy = P.y - s.y, dz = P.z - s.z;
      const x1 = c * dx - sn * dz, z1 = sn * dx + c * dz, cl = Math.cos(s.lean), sl = Math.sin(s.lean);
      let Y = dy * cl + z1 * sl, Z = -dy * sl + z1 * cl;
      if (K.bw) { const b = K.bw, y = Y - (K.WY - b.d), z = Z + 0.55 * b.d; Y = y * b.c + z * b.s + K.WY; Z = -y * b.s + z * b.c; }   // STAND_BENT_700
      return (out || new Vector3()).set(x1, Y, Z);
    };
    const toW = (K, p0, out) => {
      let qy = p0.y, qz = p0.z;
      if (K.bw) { const b = K.bw, y = qy - K.WY; qy = y * b.c - qz * b.s + (K.WY - b.d); qz = y * b.s + qz * b.c - 0.55 * b.d; }   // STAND_BENT_700
      const p = { x: p0.x, y: qy, z: qz };
      const s = K.st, cl = Math.cos(s.lean), sl = Math.sin(s.lean), y1 = p.y * cl - p.z * sl, z1 = p.y * sl + p.z * cl, c = Math.cos(s.yaw), sn = Math.sin(s.yaw);
      return (out || new Vector3()).set(s.x + p.x * c + z1 * sn, s.y + y1, s.z - p.x * sn + z1 * c);
    };
    // ---- the materials
    const std = (c, o) => new MeshStandardMaterial(Object.assign({ color: c, roughness: 0.5 }, o || {}));
    const silverM = tm_silver({ side: DoubleSide });   // (as the Tamid's bowl, MIZRAK_SILVER_A2)
    const goldM = M2.gold || std(0xd2ab3e, { metalness: 0.85, roughness: 0.3 });
    //@@include blood-kit
    const BKp = tm_bloodKit(G), bloodM = BKp.mat;   // BLOOD_KIT_501: הדם - רטוב ומבריק; השפיכה כטיפות; השלולית והנזילה כתמונות של דם
    const waterM = std(0x8fb6d6, { roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0, depthWrite: false });
    const woodM = M2.cedar || std(0x8a5a32, { roughness: 0.8 });
    // PESACH_HANG_488: the flesh under the fleece - the meat's red, its grain and the white of the fat (a canvas, as the Tamid's limbs)
    const meatM = (() => {
      const cv = document.createElement("canvas"); cv.width = cv.height = 128; const c = cv.getContext("2d");
      c.fillStyle = "#a8463c"; c.fillRect(0, 0, 128, 128); let q = 91; const rn = () => { q = (q * 1664525 + 1013904223) >>> 0; return q / 4294967296; };
      for (let k = 0; k < 80; k++) { c.strokeStyle = "#c6625a"; c.globalAlpha = 0.25 + rn() * 0.3; c.lineWidth = 0.6 + rn() * 1.4; const y0 = rn() * 128; c.beginPath(); c.moveTo(-4, y0); for (let x = 0; x <= 132; x += 12) c.lineTo(x, y0 + (rn() - 0.5) * 6); c.stroke(); }
      for (let k = 0; k < 30; k++) { c.fillStyle = "#f2e4cc"; c.globalAlpha = 0.35 + rn() * 0.45; c.beginPath(); c.ellipse(rn() * 128, rn() * 128, 1 + rn() * 6, 0.6 + rn() * 2, rn() * 3, 0, Math.PI * 2); c.fill(); }
      c.globalAlpha = 1; const t = new CanvasTexture(cv); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; t.repeat.set(3, 3);
      return std(0xffffff, { roughness: 0.42, map: t, bumpMap: t, bumpScale: 0.6 });   // MEAT_ALL_503: עם הבליטה שלו
    })();
    //@@include mizrak
    let D = null;
    // ===== THE PLAN (house numbers; the court's floor 16): the altar's north face at z -7 (its base, the yesod - an amah out from the
    // altar's wall at -6, an amah high, 40-altar.js buildBody); the rings' place z -15 .. -39 (40-altar.js RINGS_305), the tables z -43 ..
    // -47, the pillars with their hooks beyond; the Nikanor gate in the east (x 88)
    // PESACH_ROWS_701 (הסריקה של 7.0.1, לפי ההוראה ״ששום דבר אינו מרחף״; נמדד 23.12.2026): ארבעת הכהנים שבכל שורה שליד המזבח עומדים בשדה
    // האיצטבאות (״דמסגי אאיצטבי״, פסחים סה:). שתי שורות (44 ו־60) עמדו מעל הרווח שבין שתי שורות של איצטבאות, בגובה ראשן, ושום איצטבא
    // תחת כף הרגל; ושתיים (48 ו־56) על שפת איצטבא. מעתה כל שורה של כהנים עומדת על אמצע שורה של איצטבאות (אמצעיהן: 30.35 ועוד 1.45 לכל
    // שורה - 57-add208.js): 43.4, 47.75, 56.45, 60.8 (עד עכשיו 44, 48, 56, 60) - הזזה של רבע אמה עד שמונה עשיריות. כל שאר המקומות בהדגמה
    // (ראש השורה, השוחט, הזריקה, הכתמים שעל היסוד) נגזרים מן המספרים האלה
    const ROWS = [{ x: 43.4, metal: "silver" }, { x: 47.75, metal: "silver" }, { x: 56.45, metal: "gold" }, { x: 60.8, metal: "gold" }];
    // the altar's north face: z -7 in its place by Middot (the row "מקום המזבח" moves it - 40-altar.js altarPlace)
    // RAMP_THROW_701: נקודה במסגרת המזבח (מקומו ומידותיו בשיטה שנבחרה) - כמו A של 55-tamid.js
    const altP = (x, lz) => { const AP = SH.altarPlace, dz = AP && AP.dz && typeof AP.dz[AP.current] === "number" ? AP.dz[AP.current] : 12.5, q = SH.altarMeasures && SH.altarMeasures.mode === "yose" && typeof SH.yoseMap === "function" ? SH.yoseMap(x, lz) : [x, lz]; return [q[0], q[1] + dz]; };
    const altarN = () => { const AP = SH.altarPlace, dz = AP && AP.dz && typeof AP.dz[AP.current] === "number" ? AP.dz[AP.current] : 12.5; return -7 + (dz - 12.5); };
    const BLOOD_D = 0.9;   // PESACH_BLOOD_488: the blood's height at the end ("עד ארכובותיהם"; under the benches' top, an amah)
    const NP = 10; let DZP = 2.1;   // PESACH_PASS_488: ten priests in a row, 2.1 apart - two neighbours' hands meet between them (YOSE_24_603: בשיטה צפופה - פחות, prime)
    let Z_END = -9.6;
    const rowZ = (i) => Z_END - i * DZP;   // i 0 - at the altar ... NP - 1 - the row's head, by the place of slaughter
    let Z_HEAD = rowZ(NP - 1);
    const GATE = [91, 0];   // just inside the Nikanor gate
    // PESACH_HANG_488: the low pillars (40-altar.js colXs, nanZs - the Bartenura's layout, the default; the demonstration shows it while it
    // runs, as the lottery's, 55-payis.js) - the south row's hooks on their south faces, the middle of three (2.6 over the floor)
    const NAN_X = [43.5, 49, 54.5, 60], NAN_Z = -52.5, HOOK_Y = 1.7;   // HOOK_LOW_603 (בדיקת ההערות מול 6.0.2, 57: ״ההפשט על הוו הנמוך בננסין״): הסדר התחתון של האונקליות (40-altar.js HY 1.7; עד 6.0.2 האמצעי, 2.6)
    const hookAt = (i) => { const sz = SH.slaughterZ || 0; return [NAN_X[i], F + HOOK_Y + 0.05, NAN_Z + 0.4 + 0.34 - 0.04 + sz]; };
    const STICKS = [[66.5, -52], [36.5, -52]];   // the two companies with a stick on two shoulders - by the court's north wall
    const STICK_Y = 2.42, STICK_Z = 0.33;   // STICK_SHOULDERS_501: on the shoulders' top, beside the heads (the kit's figure at 1.4: the shoulder at about 2.45)
    const LEV_Z = [-15.2, -12.8, -10.4, -8, 8, 10.4, 12.8, 15.2];   // the Levites on the duchan (x 82.5 .. 85), a way left between them for the companies
    // ---- the timeline (written seconds; the walk runs it 1.5 times slower): the opening, three groups, the washing, the end.
    // PESACH_SLOW_488: each stage in its own time - the blood (the head receives, nine hand-overs, the throw), then the hanging and the
    // flaying, the parts, the going out with the lamb on the back; the second and third groups the same, the eye with them less
    const RCV = 2.2, SW = 1.5, THR = 2.6;   // the head's receiving; one hand-over between two; the throw (or the pour)
    const PASS_LEN = RCV + (NP - 1) * SW + THR;   // a row's blood from the slaughter to the altar
    const SALT_P = 4.2;   // PESACH_SALT_702 (הרמב״ם, קרבן פסח א, יד: ״ומוציא את האימורין ונותנן בכלי ומולחן ומקטירן״, 350:16): עצירה על הכבש, למליחה
    const CY = [{ t0: 5, full: true }, { t0: 0 }, { t0: 0 }];
    const cyc = (c) => {   // a group's moments
      const t0 = c.t0, f = !!c.full;
      // PESACH_SHECHITA_488: before the slaughter - the lamb bound, the wool plucked from its neck, the cut (until now 2.5 / 1.5 from the
      // doors' locking to the slaughter, and the lamb only lay down)
      const enter1 = t0 + (f ? 7 : 5.5), lock = enter1, slay = lock + (f ? 9 : 4.6), pass0 = slay;
      const bind = lock + (f ? 1.2 : 0.6), pluck0 = lock + (f ? 3.4 : 1.6), pluck1 = slay - (f ? 2.0 : 1.2), cut0 = slay - (f ? 1.1 : 0.7);
      const pass1 = slay + 1.2 + PASS_LEN;   // (the fourth row's lamb is slain 1.2 after the first's)
      const hang0 = f ? pass1 - 0.5 : slay + 3.5;   // the owners take the lambs to the hooks (in the first group after the blood is seen)
      const own1 = hang0 + 1.5 + OWN_LEN;   // the last owner done
      const emu0 = f ? hang0 + 1.5 + OWN.flay1 : -1, emu1 = f ? emu0 + 10 + SALT_P : -1;   // PESACH_SALT_702   // (RAMP_THROW_701: שתי שניות נוספות - לזריקה ולירידה)
      const exit0 = Math.max(f ? emu1 + 0.5 : pass1 + 0.5, own1 + 0.3);
      return { t0, enter1, lock, slay, pass0, pass1, hang0, hang1: own1, emu0, emu1, exit0, exit1: exit0 + 6.5, bind, pluck0, pluck1, cut0 };
    };
    // an owner's moments from his start (each lamb of the hooks; PESACH_HANG_488): he takes the slain lamb, carries it to his pillar,
    // hangs it, flays it from the hocks down to the chest, takes out the parts, and puts it in its skin on his back and goes back
    const OWN = { take: 0.8, walk1: 5.2, hang1: 6.4, flay1: 14.4, parts1: 15.6, wrap1: 17, back1: 22 };
    const OWN_LEN = OWN.back1;
    let C = [];
    const relay = () => {   // the groups one after another
      C = [];
      let t = CY[0].t0;
      for (const c of CY) { c.t0 = t; const q = cyc(c); C.push(q); t = q.exit1 + 0.5; }
    };
    relay();
    const T = { open: 0, wash0: 0, wash1: 0, end0: 0, end: 0 };
    const relayT = () => { const last = C[C.length - 1], cup = SH.pesachCup.mode === "yehuda" ? 8.4 : 0; T.cup0 = last.exit1 + 0.3; T.cup1 = T.cup0 + cup; T.wash0 = last.exit1 + 0.5 + cup; T.wash1 = T.wash0 + 17.6;   /* AZARA_WASH_502: 11 (8 עד כאן) - הפשיטה, ואחריה פתיחת הנקב; AMAH_OPEN_702: 17.6 (shared/frag/amah-open.js T.end) - רואים את הכהן שולף את הפקק */ T.roast0 = T.wash1 + 3.2;   /* DEMO_SEG_501: אחרי המבט מעל ההר (wash1 + 1.6) - עד כאן המפתח שלו בא אחרי מפתח התנור */ T.roast1 = T.roast0 + 19; T.end0 = T.roast1; T.end = T.end0 + 5; };
    relayT();
    const cycAt = (t) => { for (let i = C.length - 1; i >= 0; i--) if (t >= C[i].t0) return i; return -1; };
    const curC = (t) => { const i = cycAt(t); return i >= 0 ? C[i] : null; };
    let tNow = 0;
    // ---- the hour of each stage (DEMO_HOUR_487; model choices): the Tamid at 13:30 (5:1), the groups from 14:30, the washing at 17:00; on
    // Shabbat they wait until dark
    const hourAt = (t) => {
      const sh = SH.pesachDay.mode === "shabbat";
      const A = [[0, 13.5], [C[0].t0, 14.5], [C[1].t0, 15.33], [C[2].t0, 16.17], [T.wash0, 17], [T.wash1, 17.25], [T.roast0, sh ? 18.6 : 17.4], [T.end, sh ? 18.9 : 17.75]];
      let i = 0; while (i < A.length - 2 && t >= A[i + 1][0]) i++;
      const a = A[i], b = A[i + 1]; return a[1] + (b[1] - a[1]) * clamp((t - a[0]) / (b[0] - a[0]), 0, 1);
    };
    // ---- the lamb hung by its hocks, head down (PESACH_HANG_488): the lamb kit's jointed lamb (10-core.js lambKit build) - the body turned
    // head down, the hind legs up along it to the hook, the forelegs hanging down by the head. Two of it at one place: the fleece (cut away
    // from above as he flays - a plane in the world, the renderer's own clipping) over the flesh (the same lamb in the meat's colour, a
    // hair smaller). Its origin at the hook: the two hocks there
    let LK = null;
    const hungLamb = (name) => {
      const H = new Group(); H.name = name || "pesachHung"; H.visible = false; G.add(H);
      const cut = new Plane(new Vector3(0, -1, 0), 1e4);
      const mk = (mat, s) => {   // CARCASS_702: mat - הצמר, ובלעדיו - הגוף המופשט (shared/frag/carcass.js)
        const b = mat ? LK.build({ hung: true }) : tm_carcassBuild(LK), g = b.g; g.rotation.x = Math.PI / 2;
        b.legs[2].rotation.x = b.legs[3].rotation.x = Math.PI / 2;   // the hind legs up along the back of the body (to the hook)
        b.legs[2].position.x = 0.07; b.legs[3].position.x = -0.07;   // the two hocks together on one hook
        b.legs[0].rotation.x = b.legs[1].rotation.x = -Math.PI / 2 + 0.25;   // the forelegs down by the head
        b.head.rotation.x = -0.35;
        g.traverse((o) => { if (o.isMesh) { if (mat) o.material = mat; o.userData.noPick = true; o.castShadow = true; } });
        g.scale.setScalar(s);
        const W2 = new Group(); W2.add(g); H.add(W2);
        // the hocks' middle (the legH loft's hock: 0.37 down it, 0.085 back) to the group's origin
        W2.updateMatrixWorld(true);
        const hk = new Vector3(), a = b.legs[2].localToWorld(new Vector3(0, -0.37, -0.085)), c = b.legs[3].localToWorld(new Vector3(0, -0.37, -0.085));
        hk.addVectors(a, c).multiplyScalar(0.5); W2.worldToLocal(hk);
        g.position.sub(hk);
        return { W: W2, g, b };
      };
      const fleeceM = LK.mat.clone(); fleeceM.clippingPlanes = [cut]; fleeceM.clipShadows = true;
      const meat = mk(null, 1), fleece = mk(fleeceM, 1);
      return { H, cut, meat, fleece, len: 1.75, skirt: tm_hideSkirt(fleece.b.body) };
    };
    // the cut's height: u 0 - all the fleece on, 1 - flayed to the chest (Tamid 4:2 "עד שהוא מגיע לחזה"); from the hooves above the hook
    const HANG_TILT = -0.17;   // PESACH_HANG_488: from the hook's tip the body leans a little off the pillar (it lay against the post and the stone under it)
    const flayTo = (L, u) => {
      L.H.updateWorldMatrix(true, false);
      const top = _v.setFromMatrixPosition(L.H.matrixWorld).y + 0.32;
      L.cut.constant = u <= 0 ? 1e4 : top - u * L.len;
      if (u > 0) { L.fleece.b.body.updateWorldMatrix(true, false); L.skirt.at(L.cut.constant); } else L.skirt.m.visible = false;   // CARCASS_702
    };
    // ===== PESACH_ROAST_488: the oven, its fire, the hooks in it, the spit, the lamb, the men (see the header)
    const ROAST_AT = () => { const RP = SH.chuldaRamp || { zf: 364.5 }; return [13, RP.zf + 7.5]; };   // by the foot of the western Chulda gate's way (464 ב)
    // (its ground: far under the court - the way's foot is 54 amot under the mount; the ray from over it)
    const roastY = () => { const RP = SH.chuldaRamp || { yf: -28 }, [rx, rz] = ROAST_AT(), y = floorAt(rx, rz, RP.yf + 25); return y == null ? RP.yf : y; };
    const OV = { H: 2.9, R0: 1.0, R1: 0.8, TH: 0.13 };   // the oven: its height, its breadth below and at its mouth, its wall (to a man's eyes)
    const OV_YH = OV.H - 0.26, OV_MOUTH = OV_YH - 0.46;   // the hooks' height; the lamb's mouth (on the spit, under the legs and entrails)
    const buildRoast = () => {
      const R = { g: new Group() }; R.g.name = "pesachRoast"; R.g.visible = false; G.add(R.g);
      const clayM = R.clayM = std(0xffffff, { roughness: 0.95, vertexColors: true }), sootM = R.sootM = std(0x2b1e16, { roughness: 1, side: DoubleSide }), ironM = std(0x4f545c, { roughness: 0.45, metalness: 0.55 });
      const add = (geo, m, par) => { const o = new Mesh(geo, m); o.castShadow = true; o.receiveShadow = true; o.userData.noPick = true; (par || R.g).add(o); return o; };
      // the oven: a jar of clay, open above - its outside to the rim, and its inside, black with the soot
      // OVEN_REAL_702 (״תיקון ושיפוור אלמנטים״): חרס שנבנה ביד - חוליות טיט זו על זו, דופן לא אחידה, גווני שריפה, ופיח סביב הפה ולמטה (עד כאן גליל חלק בצבע אחד). המידות - כמו שהיו
      { const pr = [[0.001, 0], [OV.R0, 0]], ro = (y) => { const Q = [[0, OV.R0], [0.6, OV.R0 + 0.05], [OV.H * 0.62, (OV.R0 + OV.R1) / 2 + 0.07], [OV.H - 0.1, OV.R1 + 0.03], [OV.H, OV.R1]]; let i = 1; while (i < Q.length - 1 && y > Q[i][0]) i++; const a = Q[i - 1], b = Q[i], u = (y - a[0]) / (b[0] - a[0]), w = u * u * (3 - 2 * u); return a[1] + (b[1] - a[1]) * w; };
        for (let k = 1; k <= 58; k++) { const y = (OV.H - 0.1) * k / 58; pr.push([ro(y) + 0.012 * Math.abs(Math.sin(y / 0.27 * Math.PI)) - 0.006, y]); }
        pr.push([OV.R1 + 0.045, OV.H - 0.075], [OV.R1 + 0.05, OV.H - 0.035], [OV.R1 + 0.03, OV.H - 0.006], [OV.R1 - 0.01, OV.H + 0.004], [OV.R1 - OV.TH + 0.02, OV.H - 0.002], [OV.R1 - OV.TH, OV.H - 0.02]);
        const g7 = new LatheGeometry(pr.map(([r, y]) => new Vector2(r, y)), 64), P = g7.attributes.position, C = new Float32Array(P.count * 3), c = new Color(), a0 = new Color(0xb27a50), a1 = new Color(0x8f5b3a), a2 = new Color(0xc99667), so = new Color(0x2a1c14);
        for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), th = Math.atan2(z, x), r = Math.hypot(x, z), n1 = Math.sin(th * 3 + y * 2.1) * Math.cos(th * 2 - y * 3.7) + 0.5 * Math.sin(th * 7 + y * 6.3 + 1.7), k = 1 + 0.008 * n1;
          if (r > 0.1 && r > OV.R1 - OV.TH + 0.01) P.setXYZ(i, x * k, y, z * k);
          c.copy(a0).lerp(n1 > 0 ? a2 : a1, Math.min(0.75, Math.abs(n1) * 0.55)).multiplyScalar(0.86 + 0.14 * Math.abs(Math.sin(y / 0.27 * Math.PI)));
          const s7 = Math.max(0, 1 - y / (0.42 + 0.16 * Math.sin(th * 5 + 1))) * 0.75 + Math.max(0, (y - OV.H + 0.42 + 0.14 * Math.sin(th * 4 + 2) + 0.06 * Math.sin(th * 11)) / 0.42) * 0.8; c.lerp(so, Math.min(0.92, s7));
          C[i * 3] = c.r; C[i * 3 + 1] = c.g; C[i * 3 + 2] = c.b; }
        g7.setAttribute("color", new Float32BufferAttribute(C, 3)); g7.computeVertexNormals(); add(g7, clayM); }
      add(new LatheGeometry([[OV.R1 - OV.TH, OV.H - 0.001], [OV.R1 - OV.TH + 0.03, OV.H - 0.12], [(OV.R0 + OV.R1) / 2 - OV.TH + 0.07, OV.H * 0.62], [OV.R0 - OV.TH + 0.02, 0.6], [OV.R0 - OV.TH, 0.1], [0.001, 0.1]].map(([r, y]) => new Vector2(r, y)), 40), sootM);
      // the fire below (the Rambam 8:10 "והאש למטה"): the coals, a few small flames, and their light up the oven
      const bedM = new MeshStandardMaterial({ color: 0x2a1408, emissive: 0x7a2406, emissiveIntensity: 0.9, roughness: 1 });
      { const bed = add(new CircleGeometry(OV.R0 - OV.TH - 0.02, 24).rotateX(-Math.PI / 2), bedM); bed.position.y = 0.12; bed.castShadow = false; }   // the embers' bed
      { const m = add(tm_vkCoals(1.24, 1.24, 0.12, 120, 23), tm_emberMat()); m.castShadow = false; m.position.y = 0.1; }   // VESSEL_KIT_702: גחלים ממש
      R.flames = [];   // האש החיה של המזבח (עד כאן שישה חרוטים); נמוכה, הרחק מן הטלה
      if (typeof SH.liveFlame === "function") for (const [x, z, r, h] of [[0, 0, 0.2, 0.62], [0.32, 0.18, 0.15, 0.46], [-0.3, 0.2, 0.16, 0.5], [0.12, -0.36, 0.14, 0.42], [-0.26, -0.28, 0.13, 0.4]]) { const f = SH.liveFlame(R.g, x, 0.17, z, r, h, 0.85); if (f && f.userData) f.userData.noPick = true; }
      R.light = new PointLight(0xff8a3a, 0, 5, 1.6); R.light.position.set(0, 0.75, 0); R.g.add(R.light);
      // the hooks (464 ג): two of iron out of the oven's inside under its mouth, their ends round the spit - it hangs along the oven
      const rIn = OV.R1 - OV.TH + 0.04;
      for (const sd of [1, -1]) add(new TubeGeometry(new CatmullRomCurve3([new Vector3(sd * (rIn + 0.03), OV_YH + 0.06, 0), new Vector3(sd * rIn * 0.6, OV_YH + 0.01, 0), new Vector3(sd * 0.12, OV_YH - 0.02, 0), new Vector3(sd * 0.05, OV_YH - 0.05, sd * 0.05), new Vector3(-sd * 0.035, OV_YH - 0.06, sd * 0.02)]), 16, 0.022, 6, false), ironM);
      // the spit of pomegranate wood (7:1), from over the hooks down through the lamb from its mouth to its tail's end
      const yTop = OV_YH + 0.2, yBot = OV_MOUTH - 1.5;
      add(new CylinderGeometry(0.028, 0.024, yTop - yBot, 10).translate(0, (yTop + yBot) / 2, 0), std(0x6b4330, { roughness: 0.85 }));
      // the lamb: the kit's lamb, flayed (the meat's colour, browning as it roasts), its mouth up on the spit, its shanks off (the legs to the
      // knees: "כרעיו"), its legs laid along its body; turned so that its mouth and its tail's end are on the spit's line
      R.meat = tm_carcass().mat.clone(); R.meat.color = new Color(0xffffff);   // CARCASS_702
      const b = tm_carcassBuild(LK, { mat: R.meat }), g = b.g; for (const x of b.sh) x.visible = false;   // (כרעיו - בשפוד, או בתוכו)
      for (const L of b.legs) { L.rotation.x = Math.PI / 2; L.scale.set(1, 0.5, 1); }
      b.head.rotation.x = -0.45;   // its head along the neck, the mouth forward (to the spit)
      const W2 = new Group(); W2.add(g); R.g.add(W2);
      W2.updateMatrixWorld(true);
      const mouth = b.head.localToWorld(new Vector3(0, -0.03, 0.36)), tail = g.localToWorld(new Vector3(0, 0.8, -0.58));
      W2.worldToLocal(mouth); W2.worldToLocal(tail);
      const dir = new Vector3().subVectors(mouth, tail).normalize(), q = new Quaternion().setFromUnitVectors(dir, new Vector3(0, 1, 0));
      g.quaternion.premultiply(q); g.position.applyQuaternion(q);
      W2.updateMatrixWorld(true);
      const m2 = b.head.localToWorld(new Vector3(0, -0.03, 0.36)); W2.worldToLocal(m2);
      const S = 0.8; W2.scale.setScalar(S); g.position.sub(m2);   // (a yearling, a little smaller than the chamber's - it hangs free in the oven, over the fire)
      W2.position.set(0, OV_MOUTH, 0);
      R.lamb = W2;
      // R. Akiva's "תולין חוצה לו" (the Bartenura: "תוחבן בשפוד למעלה מפיו של טלה"): the four shanks and the entrails on the spit over its mouth
      R.out = new Group(); R.g.add(R.out);
      const hoofM = std(0x2e2620, { roughness: 0.6 });
      for (let k = 0; k < 4; k++) {
        const sh = new Group(), a = k * Math.PI / 2 + 0.4;
        add(new CylinderGeometry(0.026, 0.036, 0.28, 8).translate(0, -0.14, 0), R.meat, sh); const hf = add(new ConeGeometry(0.03, 0.06, 6), hoofM, sh); hf.position.y = -0.31; hf.rotation.z = Math.PI;
        sh.position.set(Math.cos(a) * 0.03, OV_YH - 0.06 - (k % 2) * 0.04, Math.sin(a) * 0.03); sh.rotation.set(0, a, 0.32); R.out.add(sh);   // pierced on the spit under the hooks, hanging
      }
      const coil = []; for (let k = 0; k <= 40; k++) { const a = k * 0.55, y = OV_MOUTH + 0.07 + k * 0.0016; coil.push(new Vector3(Math.cos(a) * 0.1, y + Math.sin(k * 0.9) * 0.015, Math.sin(a) * 0.1)); }
      add(new TubeGeometry(new CatmullRomCurve3(coil), 80, 0.03, 8, false), std(0xc49184, { roughness: 0.55 }), R.out);
      // PESACH_ROAST_VIEW_501: רבי יוסי הגלילי - ״ונותן את כרעיו ואת בני מעיו לתוכו״: הכרעים ובני המעיים בתוך גופו של הטלה, סביב השפוד
      // (במבט מלמעלה הטלה שקוף למחצה, והם נראים בתוכו). מקומם בתוכו - בחירת מודל
      R.inside = new Group(); R.inside.visible = false; R.g.add(R.inside);
      { const coil2 = []; for (let k = 0; k <= 46; k++) { const a = k * 0.6, y = OV_MOUTH - 0.3 - k * 0.0085; coil2.push(new Vector3(Math.cos(a) * 0.075, y + Math.sin(k * 0.9) * 0.012, Math.sin(a) * 0.075)); }
        add(new TubeGeometry(new CatmullRomCurve3(coil2), 90, 0.028, 8, false), std(0xc49184, { roughness: 0.55 }), R.inside);
        for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.4, sh = new Group(); add(new CylinderGeometry(0.024, 0.032, 0.26, 8).translate(0, -0.13, 0), std(0xb2705a, { roughness: 0.7 }), sh); sh.position.set(Math.cos(a) * 0.13, OV_MOUTH - 0.42 - (k % 2) * 0.12, Math.sin(a) * 0.13); sh.rotation.set(0, a, 0.12); R.inside.add(sh); } }
      // the men: the owner by the oven, looking in; his company round it (the crowd's figures)
      R.man = kohen(70, "pesachRoaster", 0x5a4632);
      R.co = new Group(); R.g.add(R.co);
      tm_people(ctx2).crowd(R.co, [[-3.1, -1.6, 1.1], [-3.4, 0.4, 1.45], [-2.5, 2.6, 2.3], [-0.4, 3.4, 3.0], [-3.0, -3.0, 0.75]], { y: 0, s: 1.4, pose: "stand", kind: "worker", robe: 0x4a5a3e, tone: (j) => j % 3, name: "pesachRoastCompany" });
      return R;
    };
    // ---- the build (on the first run)
    const build = () => {
      if (D) return D;
      D = {};
      LK = ctx2.H.lambKit();
      const lambG = D.lambG = { stand: LK.pose("stand"), lie: LK.pose("lie") };
      const lamb = () => { const m = new Mesh(lambG.stand, LK.mat); m.castShadow = true; m.userData.noPick = true; G.add(m); m.visible = false; return m; };
      // PESACH_SHECHITA_488: the jointed lamb of the kit for the slaughter (10-core.js LAMB_SHECHITA_488: bound, the wool plucked, the cut,
      // the head parted a little, the blood); the throat's place in its frame, bound
      const jlamb = () => { const L = LK.build(); L.g.visible = false; L.g.traverse((o) => { o.userData.noPick = true; }); G.add(L.g); return L; };
      { const L0 = LK.build(); L0.set({ pose: "bound" }); D.throatL = L0.throatL(new Vector3()); }
      // the knife (its form - a model choice): a blade and a handle, its edge down
      // KNIVES_702: סכין של ממש (tm_vkKnife, shared/frag/window-chest.js) - גב עבה, חוד דק, וידית עץ במסמרים; האורך, הרוחב והאחיזה - כמו שהיו
      { const kg = new Group(), kn = tm_vkKnife(0.4, 0.052, 0.01, 0.16, 0.86), R7 = new Matrix4().makeBasis(new Vector3(0, 0, 1), new Vector3(-1, 0, 0), new Vector3(0, -1, 0));
        kg.add(new Mesh(kn.steel.applyMatrix4(R7), tm_knifeSteel()), new Mesh(kn.wood.applyMatrix4(R7), woodM));
        kg.traverse((o) => { if (o.isMesh) o.userData.noPick = true; }); kg.visible = false; D.knives = [kg]; for (let k = 1; k < 4; k++) D.knives.push(kg.clone()); for (const k of D.knives) G.add(k); }
      // a tuft of the plucked wool in his hand; the blood from the cut to the bowl
      { const tg2 = new SphereGeometry(0.045, 8, 6), tm = new MeshStandardMaterial({ color: 0xf0e9da, roughness: 1 }); D.tufts = [0, 1, 2, 3].map(() => { const m = new Mesh(tg2, tm); m.visible = false; m.userData.noPick = true; G.add(m); return m; }); }
      { const sg = new CylinderGeometry(0.016, 0.024, 1, 8).translate(0, -0.5, 0); D.cutStreams = [0, 1, 2, 3].map(() => { const m = new Mesh(sg, bloodM); m.visible = false; m.userData.noPick = true; G.add(m); return m; }); }
      // the rows of priests, each with his bowl (PESACH_PASS_488: one bowl in each priest's hands; held at its middle - grip 0.5)
      D.rows = ROWS.map((R, ri) => {
        const P = [];
        for (let i = 0; i < NP; i++) { const K = kohen(ri * NP + i + 3, "pesachPriest", undefined, i === NP - 1); P.push(K); K.G.userData.liftNow = true; }   // (STAND_BENT_700: ראש השורה, המקבל - עם מותניים)
        const mat = R.metal === "gold" ? goldM : silverM;
        const bowls = [];
        for (let k = 0; k < NP; k++) {
          const b = tm_mizrak(mat, { r: 0.15, at: "rod", bloodMat: bloodM, seg: 24 }); b.traverse((o) => { if (o.isMesh) o.userData.noPick = true; }); b.userData.liftNow = true; G.add(b); bowls.push(b); b.visible = false;   // MIZRAK_ROD_501: נאחז בקצה הידית
          const bl = b.userData.blood; if (bl) { bl.position.y += 0.12 * b.userData.H; bl.scale.setScalar(0.92 / 0.8); }   // full - near its lip, seen from the side too
        }
        return { x: R.x, mat, P, bowls };
      });
      // the drops of the throwing (zerika) and the stream of the pouring (shefika), one set to each row's end
      const dropG = new SphereGeometry(0.036, 8, 6);
      D.drops = ROWS.map(() => { const a = []; for (let k = 0; k < 12; k++) { const m = new Mesh(dropG, bloodM); m.visible = false; m.userData.noPick = true; G.add(m); a.push(m); } return a; });
      D.streams = ROWS.map(() => ({ visible: false }));   // BLOOD_KIT_501: (the pouring's stream - drops, D.pd)
      D.pd = BKp.drops(260);
      // the blood on the altar's wall where it struck, running down onto the yesod (a streak: a canvas - dark at the strike and down its run)
      const streakM = (() => {
        const cv = document.createElement("canvas"); cv.width = 64; cv.height = 128; const c = cv.getContext("2d");
        const gr = c.createRadialGradient(32, 26, 2, 32, 26, 26); gr.addColorStop(0, "rgba(110,12,12,0.95)"); gr.addColorStop(1, "rgba(110,12,12,0)");
        c.fillStyle = gr; c.fillRect(0, 0, 64, 64);
        for (const [x0, w] of [[24, 5], [31, 7], [39, 4]]) { const g2 = c.createLinearGradient(0, 24, 0, 128); g2.addColorStop(0, "rgba(110,12,12,0.9)"); g2.addColorStop(1, "rgba(100,10,10,0.75)"); c.fillStyle = g2; c.fillRect(x0, 24, w, 104); }
        const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace;
        return new MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: 0.35, polygonOffset: true, polygonOffsetFactor: -2 });
      })();
      D.stains = ROWS.map((_, i) => { const m = new Mesh(new PlaneGeometry(0.4, 0.6).translate(0, -0.3, 0), BKp.dmat("run", 30 + i)); m.visible = false; m.userData.noPick = true; m.renderOrder = 4; G.add(m); return m; });   // BLOOD_KIT_501
      void streakM;
      const poolM = new MeshStandardMaterial({ color: 0x6a0c0c, roughness: 0.3, transparent: true, opacity: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
      D.pools = ROWS.map((_, i) => { const m = BKp.decal("pool", 0.5, 0.5, 20 + i, true); m.scale.set(1.4, 1, 0.8); return m; });   // and on the yesod's top (BLOOD_KIT_501)
      // FLAYED_BACK_603: הפסח המופשט בתוך עורו, לנשיאה על הגב - לארבעת הבעלים ולשתי הכתות המזרחיות (כך הראה סוכן הבדיקה: לכתות נשאר טלה בצמרו)
      const flayedBack = () => {
        const back = new Group(); back.userData.noPick = true; back.visible = false;
        const backIn = new Group(); back.add(backIn);
        { const carcM = D.__carcM || (D.__carcM = (() => {
            const cv = document.createElement("canvas"); cv.width = cv.height = 128; const c = cv.getContext("2d");
            c.fillStyle = "#cf9a8a"; c.fillRect(0, 0, 128, 128); let q = 57; const rn = () => { q = (q * 1664525 + 1013904223) >>> 0; return q / 4294967296; };
            for (let k = 0; k < 60; k++) { c.fillStyle = "#f1e5d6"; c.globalAlpha = 0.45 + rn() * 0.45; c.beginPath(); c.ellipse(rn() * 128, rn() * 128, 4 + rn() * 14, 2 + rn() * 6, rn() * 3, 0, Math.PI * 2); c.fill(); }
            for (let k = 0; k < 40; k++) { c.strokeStyle = "#b9675a"; c.globalAlpha = 0.25 + rn() * 0.3; c.lineWidth = 0.6 + rn() * 1.2; const y0 = rn() * 128; c.beginPath(); c.moveTo(-4, y0); c.lineTo(132, y0 + (rn() - 0.5) * 30); c.stroke(); }
            c.globalAlpha = 1; const t = new CanvasTexture(cv); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; t.repeat.set(2, 2);
            return std(0xffffff, { roughness: 0.55, map: t, bumpMap: t, bumpScale: 0.4 }); })());
          const meat = new Mesh(lambG.lie, carcM); meat.castShadow = true; meat.userData.noPick = true; backIn.add(meat);
          if (!lambG.lie.boundingBox) lambG.lie.computeBoundingBox(); const bb = lambG.lie.boundingBox, cx = (bb.min.x + bb.max.x) / 2, cy = (bb.min.y + bb.max.y) / 2, cz = (bb.min.z + bb.max.z) / 2;
          backIn.position.set(-cx, -cy, -cz);
          // (15.12.2026, יוני על הגליל: ״מה בדיוק קורה פה?״ - דף לבן דק נראה מן הצד כלהב) העור נבנה מגוף הטלה עצמו: המשולשים של החצי התחתון
          // של הגוף, מוגדלים מעט סביב מרכזו - עור בצורת הטלה, הצמר לחוץ, תחתיו ומשני צדדיו; הגב והראש פתוחים, והבשר נראה מלמעלה
          const hy = bb.min.y + (bb.max.y - bb.min.y) * 0.4, src = lambG.lie.index ? lambG.lie.toNonIndexed() : lambG.lie.clone();
          const pa = src.attributes.position, keep = [];
          for (let i = 0; i < pa.count; i += 3) { const yc = (pa.getY(i) + pa.getY(i + 1) + pa.getY(i + 2)) / 3; if (yc < hy) keep.push(i); }
          const hg = new BufferGeometry();
          Object.keys(src.attributes).forEach((k) => { const at = src.attributes[k], n = at.itemSize, arr = new Float32Array(keep.length * 3 * n);
            keep.forEach((i, j) => { for (let t = 0; t < 3; t++) for (let c = 0; c < n; c++) arr[(j * 3 + t) * n + c] = at.array[(i + t) * n + c]; });
            hg.setAttribute(k, new BufferAttribute(arr, n)); });
          src.dispose();
          hg.translate(-cx, -cy, -cz); hg.scale(1.06, 1.08, 1.05); hg.translate(cx, cy - (bb.max.y - bb.min.y) * 0.04, cz);
          const hideM = D.__hideM || (D.__hideM = (() => { const m = LK.mat.clone(); m.side = DoubleSide; return m; })());
          const hide = new Mesh(hg, hideM); hide.castShadow = true; hide.userData.noPick = true; backIn.add(hide); }
        return back;
      };
      // the companies: ten in two files, a lamb before them; four at the rows' heads, two in the east of the court
      const PP = tm_people(ctx2);
      const ROBES = [0x5a4632, 0x3e4a5a, 0x4a5a3e, 0x6a3e3e, 0x584a6a, 0x46586a];
      D.co = ROBES.map((c, i) => {
        const g = new Group(); G.add(g); g.visible = false; g.name = "pesachCompany";
        // COMPANY_702 (C-049 ג): לא שורות ישרות ולא בגד אחד לכולם - כל אחד עומד מעט אחרת, גבהים שונים, והבגדים מגוונים (צבע החבורה הוא של רובם, כדי שיכירו אותה)
        const h7 = (a, b) => { const q = Math.sin(a * 127.1 + b * 311.7 + i * 74.7) * 43758.5453; return q - Math.floor(q); };
        const pts = []; for (let r = 0; r < 5; r++) for (const sx of [-0.65, 0.65]) pts.push([sx + (h7(r, sx) - 0.5) * 0.2, -r * 1.05 + (h7(sx, r + 9) - 0.5) * 0.24, (h7(r + 3, sx * 2) - 0.5) * 0.44]);
        const WOOL = [0x6b5a42, 0x7a6a4c, 0x8a7a5e, 0x4c4236, 0x56504a, 0x3f4a56, 0x5a5e4a, 0x6e4a3a, 0x94866c], c0 = new Color(c), tw = new Color();
        const tint = (j) => (h7(j, 5) < 0.56 ? tw.copy(c0).multiplyScalar(0.8 + 0.55 * h7(j, 1)).getHex() : WOOL[Math.floor(h7(j, 2) * WOOL.length)]);
        const near7 = PP.crowd(g, pts, { y: 0, s: 1.4, pose: "stand", kind: "worker", robe: c, tint, vary: 0.07, tone: (j) => (i + j) % 3, name: "pesachCompany" + i, tef: true });   // TEF_YAD_701: ערב פסח - יום חול
        // PESACH_OUT_488: the eastern two's lamb in its skin on the back of the first of them, as they go out (65b "ומפשיל לאחוריו")
        // FLAYED_BACK_603: שחוט ומופשט בתוך עורו, תלוי לאורך הגב והראש למטה - כמו אצל הבעלים (backOn)
        const back = flayedBack(); back.position.set(-0.65, 1.9, -0.5); back.rotateY(Math.PI); back.rotateX(Math.PI / 2 - 0.08); back.scale.setScalar(0.9); g.add(back);
        const cw = near7 && near7.userData.crowd; return { g, lamb: lamb(), jl: jlamb(), back, y: null, cw, M0: cw ? pts.map((_, j) => cw.at(j).clone()) : null, ph: pts.map((_, j) => h7(j, 7) * 6.28), mv: 0 };
      });
      // PESACH_HANG_488: the four owners (the kit's Israelites, in their companies' colours) and their lambs - carried, hung, flayed
      D.own = [0, 1, 2, 3].map((i) => {
        const K = kohen(60 + i, "pesachOwner", ROBES[i], true);
        const L = hungLamb("pesachHung" + i);
        const carry = new Mesh(lambG.lie, LK.mat); carry.castShadow = true; carry.userData.noPick = true; carry.visible = false; G.add(carry);
        // BACK_FLAYED_603 (יוני, 15.12.2026, מן הסרטון: ״פסחה על גבה. צריך להראות בהמה שחוטה, שערה אפשט. איך זה נראה ככה? עם צמר, לא שחוטה״):
        // ״כל אחד ואחד נותן פסחו בעורו, ומפשיל לאחוריו״ (פסחים סה:; רש״י: ״כשהיו הולכין לבתיהם היה נותן פסחו בעורו ומפשילו לאחוריו״) -
        // הפסח שחוט ומופשט (צבע הבשר), ועורו, הצמר לחוץ, כרוך תחתיו ומשני צדדיו כשק פתוח, שהבשר נראה מלמעלה. עד כאן - טלה שלם בצמרו.
        // (15.12.2026, יוני: ״זה לא בצבע עור של בהמה; לא על הגב שלו ולא נראה בכלל קשור למציאות״) - הפסח תלוי לאורך הגב, הראש למטה,
        // והקבוצה מסתובבת סביב מרכז הטלה (backIn מזיז את הטלה כך שמרכזו בראשית); צבע הבשר - פגר מופשט: ורוד חיוור, וקרום לבן של שומן עליו
        const back = flayedBack(); G.add(back);

        return { K, L, carry, back };
      });
      // the two of a stick: two men side by side, the stick on a shoulder of each, the lamb hung from it by its hocks and flayed
      D.st = STICKS.map((p, i) => {
        const g = new Group(); G.add(g); g.visible = false;
        // STICK_SHOULDERS_501 (יוני, 9.12.2026 20:12: ״זה יוצא להם מהאזניים״ - המקל עבר בגובה הראש, בין שניים שעמדו זה ליד זה): ״מניח על כתפו
        // ועל כתף חבירו״ (ה, ט) - השניים עומדים זה מול זה, והמקל מונח על הכתף הימנית של האחד ועל השמאלית של חברו (שתיהן באותו צד), בגובה
        // הכתף ובצדי הראשים; הטלה תלוי באמצע, ביניהם
        PP.crowd(g, [[-0.95, 0, Math.PI / 2], [0.95, 0, -Math.PI / 2]], { y: 0, s: 1.4, pose: "stand", kind: "worker", robe: ROBES[(i + 3) % ROBES.length], tone: () => 1, armsDown: false, name: "pesachStick", exact: true });
        const SY = STICK_Y, SZ = STICK_Z;
        const stick = new Mesh(new CylinderGeometry(0.035, 0.035, 2.9, 8).rotateZ(Math.PI / 2), woodM); stick.position.set(0, SY, SZ); stick.castShadow = true; g.add(stick);
        const L = hungLamb("pesachStickLamb" + i); G.remove(L.H); g.add(L.H); L.H.position.set(0, SY - 0.06, SZ); L.H.rotation.y = Math.PI; L.H.visible = true;
        return { g, p, L };
      });
      // the lambs on the hooks of the eastern... (none: the four hooks' lambs are the owners')
      // the parts' bowl (5:10 "נתנו במגיס" - the Bartenura: "בקערה") and its priest
      { const bg = new Group(), bw = new Mesh(new LatheGeometry(tm_vkCurve([[0.001, 0], [0.22, 0], [0.32, 0.06], [0.36, 0.16], [0.34, 0.17], [0.3, 0.08], [0.2, 0.03], [0.001, 0.03]]).map(([r, y]) => new Vector2(r, y)), 26), silverM);
        bg.add(bw); 
        // EIM_REAL_702 (יוני, 27.12.2026: ״אני רוצה שיכלול תיקון ושיפור אלמנטים״): עד כאן היו האימורים כדורים אדומים ולבנים. עכשיו - חלבים, אליה, שתי כליות ויותרת הכבד (כמו באימורי העולה והשלמים, 55-tamid.js). צורתם - בחירת מודל
        { const fatM = std(0xefe2c8, { roughness: 0.45 }), kidM = std(0x6a2320, { roughness: 0.38 });
          const wavy = (g, a) => { const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const f = 1 + a * Math.sin(P.getX(i) * 47 + P.getZ(i) * 31) * Math.cos(P.getZ(i) * 53); P.setXYZ(i, P.getX(i) * f, P.getY(i), P.getZ(i) * f); } g.computeVertexNormals(); return g; };
          const add7 = (g, m, x, y, z, ry, rx) => { const o = new Mesh(g, m); o.position.set(x, y, z); o.rotation.set(rx || 0, ry || 0, 0); o.castShadow = true; bg.add(o); };
          add7(wavy(new SphereGeometry(0.13, 18, 9).scale(1.35, 0.3, 1), 0.1), fatM, -0.1, 0.085, 0.05, 0.4); add7(wavy(new SphereGeometry(0.12, 18, 9).scale(1.3, 0.32, 1), 0.12), fatM, 0.12, 0.09, 0.06, -0.6, 0.1); add7(wavy(new SphereGeometry(0.11, 18, 9).scale(1.5, 0.3, 0.9), 0.1), fatM, 0.02, 0.1, -0.13, 0.1);
          const tl = new LatheGeometry(tm_vkCurve([[0, -0.02], [0.08, 0.01], [0.115, 0.08], [0.105, 0.17], [0.07, 0.24], [0.03, 0.28], [0, 0.3]]).map(([r7, y7]) => new Vector2(r7, y7)), 26).rotateX(Math.PI / 2).scale(1.05, 0.45, 1); add7(tl, fatM, -0.02, 0.15, -0.08, 0.5, 0.06);
          const kd = new SphereGeometry(0.05, 14, 10).scale(1.4, 0.78, 0.95); add7(kd, kidM, -0.12, 0.155, 0.08, 0.5); add7(kd, kidM, 0.11, 0.155, -0.02, -0.5); add7(new SphereGeometry(0.075, 14, 9).scale(1.3, 0.3, 0.9), kidM, 0.05, 0.15, 0.12, 0.8, 0.1); }
        bg.traverse((o) => { if (o.isMesh) o.userData.noPick = true; }); bg.visible = false; G.add(bg); D.bowl = bg;
        D.bits = bg.children.slice(1); D.fly = D.bits.map((p) => { const m = new Mesh(p.geometry, p.material); m.userData.noPick = true; m.visible = false; G.add(m); return m; }); }   // RAMP_THROW_701: האימורים בזריקה
      D.emu = kohen(40, "pesachPartsPriest");
      // PESACH_SALT_702: העוזר במליחה, כלי המלח שבידיו, והגרגרים
      D.saltK = kohen(43, "pesachSaltPriest"); D.saltK.G.visible = false;
      { const bx = new Group(), w = 0.44, h = 0.16, dp = 0.3, th = 0.025; for (const [a, b, c2, x, y, z] of [[w, th, dp, 0, -h / 2, 0], [w, h, th, 0, 0, dp / 2], [w, h, th, 0, 0, -dp / 2], [th, h, dp, w / 2, 0, 0], [th, h, dp, -w / 2, 0, 0]]) { const m = new Mesh(new BoxGeometry(a, b, c2), woodM); m.position.set(x, y, z); m.castShadow = true; bx.add(m); }
        const sg = new Mesh(new SphereGeometry(0.2, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), std(0xf4f3ee, { roughness: 0.9 })); sg.scale.set(0.98, 0.42, 0.66); sg.position.y = 0.0; bx.add(sg); bx.traverse((o) => { if (o.isMesh) o.userData.noPick = true; }); bx.visible = false; G.add(bx); D.saltBox = bx;
        const gG = new BoxGeometry(0.017, 0.017, 0.017), gM = std(0xffffff, { roughness: 0.6 }); D.salt = []; for (let k = 0; k < 22; k++) { const m = new Mesh(gG, gM); m.userData.noPick = true; m.visible = false; G.add(m); D.salt.push(m); } }
      // CUP_702: הכהן והכוס של רבי יהודה
      D.cupK = kohen(46, "pesachCupPriest", null, true); D.cupK.G.visible = false;
      { const cg = new Group(), pr = [[0.0, -0.13], [0.06, -0.128], [0.066, -0.118], [0.09, -0.06], [0.104, 0.04], [0.108, 0.12], [0.1, 0.12], [0.096, 0.04], [0.082, -0.055], [0, -0.075]].map(([x, y]) => new Vector2(x, y)), cm = new Mesh(new LatheGeometry(pr, 26), silverM);
        cm.castShadow = true; cg.add(cm); const bd = new Mesh(new CircleGeometry(0.098, 24).rotateX(-Math.PI / 2), bloodM); bd.position.y = 0.075; cg.add(bd); cg.userData.blood = bd; cg.traverse((o) => { if (o.isMesh) o.userData.noPick = true; }); cg.visible = false; G.add(cg); D.cup = cg; }
      D.roast = buildRoast();
      D.smoke = tm_puffs(G, 8);   // PROPS_702: תפיחות של עשן (עד כאן כדור חלק)
      // the Levites on the duchan (Arachin 2:3; "קראו את ההלל" - 5:7, the Rambam 1:11 "קוראים הלויים את ההלל")
      D.lev = new Group(); G.add(D.lev);
      { const yD = fl(83.8, 10); PP.crowd(D.lev, LEV_Z.map((z) => [83.8, z, -Math.PI / 2]), { y: yD, s: 1.4, pose: "stand", kind: "levi", robe: 0xe9e3d3, tone: (i) => i % 4, name: "pesachLevites" }); }
      // the water of the washing: over the priests' court's floor
      // AZARA_WASH_502 (יוני, 10.12.2026, 245: ״שאמת המים מהלכת בעזרה, הכוונה היא שזה כל היום סגור, ועם יכולת להלך. כשפוקקים, זה פושט
      // והולך. יש לנו דרך לעשות את זה״): Rashi, Pesachim 64a (2162:3014): ״שאמת המים מהלכת בעזרה וכשהן רוצין להדיח העזרה פוקקין את נקב
      // יציאתה והמים פושטין והולכין על גדותיה ומדיחין את כל העזרה שרצפה של שיש היתה כולה ואחר כך פותחין הנקב והמים יוצאים״. The amah
      // as the model has it (57-add208.js AMAH_FLOW_420: covered, under the court's floor, from the shitin to the south wall's foot) - its
      // hole plugged all the eve (Rashi 65b, 2162:3076, PESACH_BLOOD_488): the water comes up at the amah's mouth by the shitin and spreads
      // over the whole floor, over the blood; then the hole is opened and all of it goes out by it, the water drawing back to the south
      // wall where the amah leaves the court. Where it comes up, how fast it spreads and goes - model choices. A mask (washMask) on its
      // own material: a disc from the mouth that grows, and one round the hole that shrinks
      D.washCv = document.createElement("canvas"); D.washCv.width = 128; D.washCv.height = 224;
      D.washTx = new CanvasTexture(D.washCv);
      const wM2 = waterM.clone(); wM2.alphaMap = D.washTx; wM2.color.set(0x7fb0d8); wM2.emissive = wM2.emissive || null;
      // AMAH_OPEN_702: עד הכותל הדרומי ממש (67.4; עד כאן 56), ומים חיים - אדוות והשתקפות של השמים (water.js), ולא צבע תכלת
      tm_water(wM2, { mode: "still", scale: 1.5, amp: 0.5, refl: 0.28, env: 0.08 }); wM2.roughness = 0.34;
      D.amah = tm_amahOpen(ctx2, G, { F, KK });
      D.water = new Mesh(new PlaneGeometry(64, 123.4).rotateX(-Math.PI / 2), wM2); D.water.position.set(44, F + 0.04, 5.7); D.water.renderOrder = 3; D.water.userData.noPick = true; D.water.visible = false; G.add(D.water);
      // PESACH_BLOOD_488 (a report the user sent, 8.12.2026 17:54: "אתם עושים דוכנים שיעמדו כשהדם ממלא את העזרה אבל לא עושים בקרבן פסח שהדם
      // באמת ממלא"): the court plugged and its floor under the blood - Pesachim 65b (106:2002): "למה פוקקין את העזרה? אמרו לו: שבח הוא לבני
      // אהרן שילכו עד ארכובותיהם בדם"; Rashi (2162:3076): "את נקב חומת העזרה שהדמים המתערבין באמה יוצאים בו לחוץ, והיו פוקקין אותו בכל
      // ערבי פסחים". It rises with the groups to under the benches' top (an amah - BENCH_HIGH_488; "דמסגי אאיצטבי", 106:2006), and goes
      // with the washing. Its height and how it rises - model choices (the user's answer: "דם עד 0.9")
      // (492, the user 18:15: "לא יכול להיות שהצבע יהיה אדום בלבד, צריך הדמיה של דם, דהיינו ניגר ולא יציב"): a liquid - darker and lighter
      // streaks that flow slowly (its colour map), small moving ripples (its normal map, the other way), the gloss of a wet surface
      const bloodLiquid = (() => {
        const N = 128, TAU2 = Math.PI * 2, W = [];
        let sd = 11; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
        for (let k = 0; k < 9; k++) W.push([1 + Math.floor(rnd() * 3), Math.floor(rnd() * 7) - 3, 0.5 + rnd() * 0.8, rnd() * TAU2]);   // (whole frequencies - the tile repeats seamlessly)
        const H = new Float32Array(N * N), S2 = new Float32Array(N * N);
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
          let h = 0, st = 0;
          for (const [fx, fy, a, ph] of W) h += a * Math.sin(TAU2 * (fy * x + fx * 3 * y) / N + ph);
          for (let k = 0; k < 4; k++) st += Math.sin(TAU2 * ((k + 1) * x / N + (k % 2 ? 1 : -1) * y / N) + k * 1.7) / (k + 1);
          H[y * N + x] = h; S2[y * N + x] = st;
        }
        const cv = document.createElement("canvas"), nv = document.createElement("canvas"); cv.width = cv.height = nv.width = nv.height = N;
        const cx = cv.getContext("2d"), nx = nv.getContext("2d"), ci = cx.createImageData(N, N), ni = nx.createImageData(N, N);
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
          const i = y * N + x, u = 0.5 + 0.28 * S2[i], q = 4 * i;
          ci.data[q] = 74 + 16 * u; ci.data[q + 1] = 5 + 3 * u; ci.data[q + 2] = 8 + 3 * u; ci.data[q + 3] = 255;   // (BLOOD_POOL_501: עמום, בלי פסים - לא בד)
          const dx = H[y * N + (x + 1) % N] - H[y * N + (x + N - 1) % N], dy = H[((y + 1) % N) * N + x] - H[((y + N - 1) % N) * N + x];
          const l = Math.hypot(dx * 0.5, dy * 0.5, 1);
          ni.data[q] = 128 + 127 * (-dx * 0.5 / l); ni.data[q + 1] = 128 + 127 * (-dy * 0.5 / l); ni.data[q + 2] = 128 + 127 / l; ni.data[q + 3] = 255;
        }
        cx.putImageData(ci, 0, 0); nx.putImageData(ni, 0, 0);
        const map = new CanvasTexture(cv), nrm = new CanvasTexture(nv);
        map.colorSpace = SRGBColorSpace;
        for (const t of [map, nrm]) { t.wrapS = t.wrapT = RepeatWrapping; }
        map.repeat.set(3, 6); nrm.repeat.set(14, 28);
        // BLOOD_POOL_501 (יוני, 9.12.2026 20:12: ״הדם בעזרה (כת ג') נראה יותר כמו שטיח״; 20:19 ״כן״ להצעה): נוזל - אדום כהה ועמוק; משטח רטוב
        // ומבריק (ציפוי שקוף, חספוס נמוך) שמחזיר את השמים ואת השמש; אדוות קטנות שזזות; בשוליים השכבה דקה ושקופה (alphaMap - שפה לא ישרה)
        const am = document.createElement("canvas"); am.width = 64; am.height = 128; const ac = am.getContext("2d"), ai = ac.createImageData(64, 128);
        for (let y = 0; y < 128; y++) for (let x = 0; x < 64; x++) {
          const e = Math.min(x, 63 - x, y / 2, (127 - y) / 2), wob = 1.2 * Math.sin(y * 0.37) + 0.9 * Math.sin(x * 0.53 + 1.3) + 0.6 * Math.sin((x + y) * 0.21);
          const a = Math.max(0, Math.min(1, (e - 0.6 + wob * 0.35) / 2.2)), q = 4 * (y * 64 + x);
          ai.data[q] = ai.data[q + 1] = ai.data[q + 2] = Math.round(255 * (0.35 + 0.65 * a)); ai.data[q + 3] = 255;
        }
        ac.putImageData(ai, 0, 0);
        const alphaMap = new CanvasTexture(am);
        // BLOOD_THREE_702: מפת הכיסוי משתנה עם הזמן - בכת הראשונה שלוליות סביב השורות, בשנייה הן מתרחבות, ובשלישית כל העזרה (D.cover). BLOOD_RED_702: הברק נחלש - עד כאן השמש והשמים נראו עליו ככתמים לבנים גדולים
        { const cv2 = document.createElement("canvas"); cv2.width = 96; cv2.height = 192; const c2 = cv2.getContext("2d"), im2 = c2.createImageData(96, 192), nz = new Float32Array(96 * 192), ed = new Float32Array(96 * 192);
          let sd2 = 29; const rn2 = () => (sd2 = sd2 * 16807 % 2147483647) / 2147483647, WV = []; for (let k = 0; k < 14; k++) WV.push([(rn2() - 0.5) * (0.5 + k * 0.16), (rn2() - 0.5) * (0.5 + k * 0.16), rn2() * TAU2, 1 / (1 + k * 0.22)]);
          for (let y = 0; y < 192; y++) for (let x = 0; x < 96; x++) { const i = y * 96 + x, X = 43.75 - 32.75 + 65.5 * (x + 0.5) / 96, Z = -67 + 134 * (y + 0.5) / 192; let n = 0; for (const [a, b, p, w] of WV) n += w * Math.sin(a * X * 1.6 + b * Z * 1.6 + p); nz[i] = n;
            const dx = Math.max(42 - X, 0, X - 62.5), dz = Math.max(-37 - Z, 0, Z - (-8)); ed[i] = Math.hypot(dx, dz);
            const e = Math.min(x, 95 - x, y / 2, (191 - y) / 2) / 1.5, wob = 1.2 * Math.sin(y * 0.25) + 0.9 * Math.sin(x * 0.36 + 1.3); im2.data[4 * i + 3] = 255; im2.data[4 * i] = Math.round(255 * clamp((e - 0.6 + wob * 0.35) / 2.2, 0, 1)); }
          const rim = Float32Array.from({ length: 96 * 192 }, (_, i) => 0.62 + 0.38 * im2.data[4 * i] / 255), tx2 = new CanvasTexture(cv2); let last = -1;
          D.coverTx = tx2;
          // R: עד היכן הגיע הדם (באמות מן השורות); 60 - הכול. h: כמה מן השטח שבפנים מכוסה
          D.cover = (R, h) => { const key = Math.round(R * 4) + Math.round(h * 40) * 1000; if (key === last) return; last = key;
            for (let i = 0; i < nz.length; i++) { const a = R >= 59 ? 1 : sm((R + 2.6 * nz[i] - ed[i]) / 2.2) * (h >= 1 ? 1 : sm((nz[i] * 0.42 + h * 2.4 - 0.9) / 0.5)), v = Math.round(255 * a * rim[i]); im2.data[4 * i] = im2.data[4 * i + 1] = im2.data[4 * i + 2] = v; }
            c2.putImageData(im2, 0, 0); tx2.needsUpdate = true; };
          D.cover(60, 1); }
        alphaMap.dispose();
        const liquid = new MeshPhysicalMaterial({ map, normalMap: nrm, normalScale: new Vector2(0.45, 0.45), alphaMap: D.coverTx, color: 0xffffff, roughness: 0.17, metalness: 0.0,
          clearcoat: 0.18, clearcoatRoughness: 0.16, envMapIntensity: 0.4, specularIntensity: 0.3, transparent: true, opacity: 0.97, depthWrite: false });
        // שפת השלולית ברורה ומעוגלת (ולא מטושטשת): סף על המפה, ומעט כהה יותר בשפה
        liquid.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace("#include <alphamap_fragment>", "float aM7 = texture2D( alphaMap, vAlphaMapUv ).g; float eD7 = smoothstep( 0.44, 0.52, aM7 ); diffuseColor.a *= eD7; diffuseColor.rgb *= mix( 0.62, 1.0, smoothstep( 0.5, 0.62, aM7 ) );"); };
        return liquid;
      })();
      D.flood = new Mesh(new PlaneGeometry(65.5, 134).rotateX(-Math.PI / 2), bloodLiquid);
      D.flood.position.set(43.75, F + 0.02, 0); D.flood.renderOrder = 2; D.flood.userData.noPick = true; D.flood.visible = false; G.add(D.flood);
      // FLOOD_RAMP_603 (יוני, 15.12.2026: הכבש ״מתארך״ בסוף ההדגמה - בחר ״ב״): הדם (ומי ההדחה שעליו) עמד על תחתית הכבש וכיסה אותה, וכשנעלם -
      // התגלתה, ונראה כאילו הכבש מתארך. עכשיו בשני המשטחים חור בתחומו של הכבש (ושל הכבשים הקטנים שלצדו), לפי מקומו בשעת ההדגמה - הדם סביבו ולא עליו
      // (15.12.2026, יוני: ״אין דם בכל הסביבה וזה סותר למשנה״ - החור הראשון נלקח מתחום כל קבוצת המזבח, ורשת ריקה בראשית הצירים הגדילה אותו לרוב העזרה.
      // עכשיו רק הכבש הגדול עצמו, והכבשים הקטנים הצמודים לו - כל אחד חור משלו, והדם בכל השאר)
      D.cutRamp = () => {
        const rm = ctx2.root.getObjectByName ? ctx2.root.getObjectByName("rampMain_hair") : null, rg = rm && rm.parent;
        if (!rg) return;
        rg.updateMatrixWorld(true);
        const tb = new Box3();
        const boxOf = (root) => { const bb = new Box3(); root.traverse((o) => { if (!o.isMesh || !o.geometry) return; for (let q = o; q && q !== rg; q = q.parent) if (q.visible === false) return; if (o.material && o.material.colorWrite === false) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); tb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); if (tb.min.y > F + BLOOD_D + 0.2) return; if (tb.max.x - tb.min.x < 0.05 && tb.max.z - tb.min.z < 0.05) return; bb.union(tb); }); return bb; };
        const main = rg.children.find((o) => o.visible && /^rampMain_/.test(o.name || ""));
        if (!main) return;
        const mb = boxOf(main); if (mb.isEmpty()) return;
        const boxes = [mb];
        rg.children.forEach((o) => {   // הכבשים הקטנים: צמודים לצד הכבש, גבוהים מן הרצפה, ובתחום אורכו
          if (o === main || !o.visible || /^rampMain_|rampWalk|deshen/.test(o.name || "")) return;
          const b = boxOf(o); if (b.isEmpty() || b.max.y < F + 3) return;
          const touch = Math.abs(b.min.x - mb.max.x) < 0.6 || Math.abs(b.max.x - mb.min.x) < 0.6;
          if (touch && b.min.z < mb.max.z && b.max.z > mb.min.z) boxes.push(b.clone());
        });
        // שני חורים לא ייגעו זה בזה (אחרת החיתוך נשבר): הקטן מתחיל רבע אמה מן הגדול
        for (let i = 1; i < boxes.length; i++) { const b = boxes[i]; if (b.min.x >= mb.max.x - 0.6) b.min.x = mb.max.x + 0.25; else b.max.x = mb.min.x - 0.25; }
        const key = boxes.map((b) => [b.min.x, b.max.x, b.min.z, b.max.z].map((v) => v.toFixed(2)).join()).join("|");
        if (D.__rampKey === key) return; D.__rampKey = key;
        const holed = (w, h, cx, cz) => {
          const sh = new Shape(); sh.moveTo(-w / 2, -h / 2); sh.lineTo(w / 2, -h / 2); sh.lineTo(w / 2, h / 2); sh.lineTo(-w / 2, h / 2); sh.closePath();
          boxes.forEach((bb) => {
            const x0 = Math.max(-w / 2 + 0.1, bb.min.x - cx), x1 = Math.min(w / 2 - 0.1, bb.max.x - cx), y0 = Math.max(-h / 2 + 0.1, -(bb.max.z - cz)), y1 = Math.min(h / 2 - 0.1, -(bb.min.z - cz));
            if (x1 > x0 && y1 > y0) { const hp = new Path(); hp.moveTo(x0, y0); hp.lineTo(x0, y1); hp.lineTo(x1, y1); hp.lineTo(x1, y0); hp.closePath(); sh.holes.push(hp); }
          });
          const g = new ShapeGeometry(sh, 1); const pa = g.attributes.position, uv = g.attributes.uv;
          for (let i = 0; i < pa.count; i++) uv.setXY(i, (pa.getX(i) + w / 2) / w, (pa.getY(i) + h / 2) / h);   // as the plane's
          return g.rotateX(-Math.PI / 2);
        };
        const og = D.flood.geometry; D.flood.geometry = holed(65.5, 134, 43.75, 0); og.dispose();
        const ow = D.water.geometry; D.water.geometry = holed(64, 123.4, 44, 5.7); ow.dispose();
      };
      // BLOOD_POOL_501: עיגולי אדווה סביב רגליו של כל מי שעומד או הולך בדם - טבעות שמתרחבות ונמוגות (מי שעומד: אחת לזמן; מי שהולך: בכל צעד)
      { const rg = new RingGeometry(0.86, 1, 40).rotateX(-Math.PI / 2), rm = new MeshBasicMaterial({ color: 0xb04a4a, transparent: true, opacity: 0.5, depthWrite: false });
        D.rings = []; for (let k = 0; k < 96; k++) { const m = new Mesh(rg, rm.clone()); m.visible = false; m.renderOrder = 3; m.userData.noPick = true; G.add(m); D.rings.push(m); } }
      PS.built = true;
      return D;
    };
    // ---- where a company stands and by which way it comes and goes (from the gate, round the altar's east side, to its place)
    // (PESACH_BENCH_487 - the demonstrations' check: the court's benches run north-south up to x 75.65 - the companies stand and walk east of
    // them, whole: until now the eastern ones and the way at x 76 stood in the last row)
    // YOSE_24_603 (יוני, 14.12.2026: ״ב״ - הדגמה צפופה לשיטות שאין בהן מקום): כשהמזבח כולו בצפון (רבי יוסי) או באמצע העזרה (רבי יהודה) -
    // אין בין המזבח לשולחנות מקום לשורה של עשרה ולכת שבראשה. אז: השורה מצטופפת עד אמה לפני השולחנות (prime), והכתות עומדות בצד, ממזרח
    // לשולחנות, זו אחר זו מצפון לדרום ופניהן למערב, אל השורות. הבעלים יוצא מכתו אל טלהו שבראש השורה, כמו תמיד. המקומות - בחירת מודל
    const CROWD = () => { const AP = SH.altarPlace; return !!(AP && (AP.current === "north" || AP.current === "middle")); };
    const HEAD = (i) => [ROWS[i].x, Z_HEAD - (CROWD() ? 0.6 : 2.6), 0];   // ראש השורה - שם הטלה והבעלים (בצפופה - ממש לפני השולחנות)
    const TARGET = (i) => i < 4 ? (CROWD() ? [66, Z_HEAD + 3 - i * 2.2, -Math.PI / 2] : HEAD(i)) : i === 4 ? [80, -22, 0] : [80, 22, Math.PI];   // COLUMN_702: שתי הכתות שבמזרח פונות אל אמצע העזרה (עד כאן - אל המזרח, וגבן אל המזבח)
    // RING_NECK_501 (יוני, 9.12.2026: ״הטלה לא נכנס בטבעת, זה אותה בעיה גם בקורבן פסח״): הטלה העקוד של כל שורה שוכב כשצווארו בתוך
    // הטבעת הקרובה (ממערב לראש השורה, בין עמודות הטבעות) - כמו התמיד (55-tamid.js RING_NECK_501): הטבעת עומדת, הצוואר עובר בה מצפון
    // לדרום, הראש מעבר לה. ברטנורא (מידות ג, ה): ״שמכניסים בהן צוואר הבהמה בשעת שחיטה״. שתי הכתות שבמזרח - בלי טבעות, כמו עד כאן
    const RING_NEAR = (x, z) => {
      const RL = SH.ringsLayout, md = RL ? RL.current : "six4";
      let best = [x, z], bd = 1e9;
      const put = (rx, rz) => { const d = Math.hypot(rx - x, rz - z); if (d < bd) { bd = d; best = [rx, rz]; } };
      if (RL && typeof RL.spots === "function") { for (const [rx, rz] of RL.spots()) put(rx, rz); return best; }   // YOSE_24_603: הטבעות כפי שהן מוצגות (גם לרבי יוסי)
      if (md === "four6") { for (let a = 0; a < 4; a++) for (let b = 0; b < 6; b++) put(42 + a * 20 / 3, -17 - b * 4); }
      else for (let a = 0; a < 6; a++) for (let b = 0; b < 4; b++) put(42 + a * 4, -18 - b * 6);
      return best;
    };
    const LAMB_P = (i) => { const tg = i < 4 ? HEAD(i) : TARGET(i); if (i >= 4) return [tg[0], tg[1] + (i === 4 ? 1.0 : -1.0)]; const r = RING_NEAR(tg[0] - 2, tg[1] + 1.0); return [r[0] - 0.75, r[1] - 0.48]; };
    const pathLen = (P) => { let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return L; };
    const along = (P, u) => {   // [x, z, yaw] at a share u of the way P
      let L = 0; const sg = []; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); sg.push(l); L += l; }
      let d = clamp(u, 0, 1) * L;
      for (let i = 1; i < P.length; i++) { const l = sg[i - 1]; if (d <= l || i === P.length - 1) { const f = l > 0 ? clamp(d / l, 0, 1) : 0, a = P[i - 1], b = P[i]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Math.atan2(b[0] - a[0], b[1] - a[1])]; } d -= l; }
      const z = P[P.length - 1]; return [z[0], z[1], 0];
    };
    // PESACH_HANG_488: an owner's way from his lamb (before his company, at the row's head) to his pillar: between his company's two files
    // (the row's line, between the rings' columns x 42, 46 ... 62), past the last rings, across to the gap between the tables, through
    // it, to the pillar. He stands by the lamb's east side from when the company stands in its place
    const GAPX = [46.25, 51.75, 57.25, 62.4];
    // YOSE_24_603: הדרך עוברת בין הטבעות האחרונות לשולחנות, ובין השולחנות - לפי מקומם עכשיו (לרבי יוסי הכול צפוני וצפוף יותר)
    const OWN_WAY = (i) => { const tg = HEAD(i), h = hookAt(i), lp = LAMB_P(i), sz = SH.slaughterZ || 0, RL = SH.ringsLayout;
      const rN = RL && typeof RL.spots === "function" ? Math.min(...RL.spots().map((q) => q[1])) - 0.6 : -36.6, tF = -40.75 + sz, zA = (rN + tF) / 2;
      return [[lp[0] + 0.95, lp[1]], [tg[0], tg[1] + 0.35], [tg[0], zA + 0.5], [GAPX[i], zA - 0.5], [GAPX[i], -47.6 + sz], [h[0], h[2] + 1.05]]; };
    // PESACH_CROWD_701 (הסריקה הכללית, 23.12.2026): בשיטות הצפופות (YOSE_24_603) הכתות עומדות ממזרח לשולחנות, והטלאים נשחטים בראשי השורות. עד כאן הבעלים וטלהו
    // הופיעו שם בבת אחת, ובצאתם קפץ הבעלים כעשרים אמה אל מאחורי כתו. עכשיו הוא מוליך את טלהו מכתו אל ראש השורה, במעבר שבין הטבעות לשולחנות, ובסוף הולך
    // באותה דרך אל מקום כתו, ויוצא אחריה. הדרך והקצב - בחירת מודל
    const CROWD_IN = (i) => { const W0 = OWN_WAY(i), zA = W0[2][1] - 0.5, tg = TARGET(i); return [[tg[0] - 1.3, tg[1]], [64.4, zA], [W0[0][0], zA], W0[0]]; };
    const crowdU = (i, t, c) => { const a = c.enter1 - 1.65 + i * 0.35, b = c.bind + i * 0.4 - 0.8; return (t - a) / (b - a); };   // 0 - יוצא מכתו; 1 - ליד מקום הטלה
    // COLUMN_702 (M-090, סריקת המפריך, 29.12.2026): הכתות נכנסות ויוצאות בטור. עד כאן כל חבורה נעה והסתובבה כגוש אחד, ובת אחת; וביציאה המערבית יצאה ראשונה, דרך השלוש
    // שעמדו ממזרח לה - אנשים עברו זה בתוך זה (0.01 עד 0.05 אמה), וגם הבעלים. עכשיו כל אחד הולך אחר חברו: בכניסה הבעלים והטלה בראש, והראשונים מגיעים אל המקום הרחוק; ביציאה כל
    // אחד פונה במקומו, האחרון בשורה יוצא ראשון, החבורה הקרובה לשער יוצאת לפני זו שממערב לה, והבעלים, והפסח על גבו, אחרי חבורתו. הדרך, הסדר והקצב - בחירת מודל
    const GATE_X = 96.8;   // בתוך מעבר השער; ממנו והלאה אינם נראים
    const bendP = (P, R) => {   // הדרך בפינות מעוגלות (קשת ברדיוס R), כדי ששניים ההולכים זה לצד זה לא ייכנסו זה בזה בפנייה
      const o = [P[0]];
      for (let i = 1; i < P.length - 1; i++) {
        const a = P[i - 1], b = P[i], c = P[i + 1], l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), ux = (b[0] - a[0]) / l1, uz = (b[1] - a[1]) / l1, vx = (c[0] - b[0]) / l2, vz = (c[1] - b[1]) / l2;
        const fi = Math.atan2(ux * vz - uz * vx, ux * vx + uz * vz), h = Math.tan(Math.abs(fi) / 2);
        if (h < 0.02) { o.push(b); continue; }
        const d = Math.min(R * h, l1 * 0.48, l2 * 0.48), r = d / h * Math.sign(fi), px = b[0] - ux * d, pz = b[1] - uz * d, cx = px - uz * r, cz = pz + ux * r, n = Math.max(2, Math.ceil(Math.abs(fi) / 0.2));
        for (let k = 0; k <= n; k++) { const g = fi * k / n, co = Math.cos(g), si = Math.sin(g); o.push([cx + (px - cx) * co - (pz - cz) * si, cz + (px - cx) * si + (pz - cz) * co]); }
      }
      o.push(P[P.length - 1]); return o;
    };
    // הדרך מן השער אל מקומו של הראשון בחבורה (in), וממנו אל השער (out). ארבע הכתות שבראשי השורות באות מצפון להן, בין הטבעות לשולחנות, כך שהקטע האחרון הוא בכיוון עמידתן
    const COLS = [];
    const COL = (i) => { const tg = TARGET(i), cr = CROWD(), k = tg[0] + "|" + tg[1] + "|" + cr; if (COLS[i] && COLS[i].k === k) return COLS[i];
      const z = GATE[1] + (i % 2 ? 1.4 : -1.4), A = [[GATE_X, z], [81, z]], T0 = [tg[0], tg[1]];
      const P = bendP(i >= 4 ? A.concat([[80.2, i === 4 ? -13 : 13], T0]) : cr ? A.concat([[77.6, -19], [tg[0] + 8.6, tg[1]], T0]) : A.concat([[77.6, -19], [72, tg[1] + 1.4], [tg[0] + 6, tg[1] - 6.5], [tg[0], tg[1] - 6.6], T0]), 2.2);
      return (COLS[i] = { k, in: P, out: P.slice().reverse(), L: pathLen(P) }); };
    const _pa = [0, 0], _pb = [0, 0], _pm = [0, 0], _cq = [0, 0, 0], _cg = [0, 0, 0], _ow = [0, 0, 0];
    const polyAt = (P, s, o) => { for (let i = 1; ; i++) { const a = P[i - 1], b = P[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (s <= l || i === P.length - 1) { o[0] = a[0] + (b[0] - a[0]) * s / l; o[1] = a[1] + (b[1] - a[1]) * s / l; return o; } s -= l; } };   // (לפני ההתחלה ואחרי הסוף - בהמשך ישר)
    const colAt = (P, s, lat, ro, o) => {   // הנקודה במרחק s על הדרך, lat לצדה; ro - עיגול הפינות
      polyAt(P, s - ro, _pa); polyAt(P, s + ro, _pb); polyAt(P, s, _pm);
      const yw = Math.atan2(_pb[0] - _pa[0], _pb[1] - _pa[1]);
      o[0] = (_pa[0] + _pb[0] + 2 * _pm[0]) / 4 + Math.cos(yw) * lat; o[1] = (_pa[1] + _pb[1] + 2 * _pm[1]) / 4 - Math.sin(yw) * lat; o[2] = yw; return o;
    };
    const colY = (P, s) => { let y = 0; for (const q of [-0.5, 0, 0.5]) { polyAt(P, s + q, _pm); y += fl(_pm[0], _pm[1]); } return y / 3; };   // מדרגה - עולים בה, ולא קופצים
    const colFull = (c) => c.enter1 - c.t0 > 6, EA = 0.6;   // EA - זמן ההאטה בסוף, והתחלת ההליכה ביציאה
    // כמה הלך האחרון שבטור בכניסה, או הראשון (לפי הסדר). המסלול הדרומי בשער ארוך ב־2.8, ולכן ההולכים בו יוצאים מעט קודם: שבע אמות בין כת לכת
    const colV = (c) => (colFull(c) ? 14 : 17.5), colSt = (i, c) => Math.min(i, 4) * (colFull(c) ? 0.5 : 0.42) - (i === 1 || i === 3 ? 2.8 / colV(c) : 0);
    const colIn = (i, t, c) => { const V = colV(c), L = COL(i).L + (i >= 4 ? 4.5 : 0), x = t - c.t0 - colSt(i, c), T1 = L / V - EA / 2, D = x <= 0 ? 0 : x < T1 ? V * x : x < T1 + EA ? L - V * EA / 2 * (1 - (x - T1) / EA) ** 2 : L; return i >= 4 ? D - 4.5 : D; };
    const colArr = (i, t, c) => t - c.t0 - colSt(i, c) - (COL(i).L + (i >= 4 ? 4.5 : 0)) / colV(c) - EA / 2;   // כמה זמן עבר מאז שהגיעו
    const outAt = (t, c, stays3) => t - (stays3 ? T.end0 + 6 : c.exit0);
    const colOut = (i, x) => { x -= i >= 4 ? 0 : CROWD() ? 0.25 * i : [0.7, 0.35, 0.35, 0][i]; return x <= 0 ? 0 : x < EA ? 16 * x * x / (2 * EA) : 16 * (x - EA / 2); };
    const ownWalk = (K, W, u, yA, yB, t) => { const L = pathLen(W), D = L * sm(u), q = colAt(W, D, 0, Math.min(0.6, D, L - D) + 0.03, _ow); putK(K, q[0], q[1], lerpA(lerpA(yA, q[2], sm(clamp(u / 0.12, 0, 1))), yB, sm(clamp((u - 0.88) / 0.12, 0, 1))), true, t); };   // הבעלים בדרכו: פונה בהדרגה
    const _cM = new Matrix4(), _cR = new Matrix4(), _cE = new Euler();
    const coStand = (c, tg) => {
      c.g.position.set(tg[0], fl(tg[0], tg[1]), tg[1]); c.g.rotation.y = tg[2]; c.g.visible = true;
      if (c.cw && c.mv) { c.mv = 0; c.M0.forEach((m0, j) => c.cw.pose(j, m0)); c.cw.done(); }
    };
    // P - הדרך; D - כמה הלכו; rev - האחרון שבשורה הולך ראשון; yaw(כיוון הדרך, כמה עבר על פי הפרש קטן בין איש לאיש) - לאן הוא פונה; am - כמה מן ההליכה (0 - עומד)
    const coCol = (c, P, D, L, rev, yawOf, am, t) => {
      const ro = 0.05 + 0.35 * clamp(Math.min(D, L - D) / 1.2, 0, 1), g0 = colAt(P, D, 0, ro, _cg), gx = g0[0], gz = g0[1], yg = yawOf(g0[2], 0.5), gy = colY(P, D), cs = Math.cos(yg), sn = Math.sin(yg);
      c.g.position.set(gx, gy, gz); c.g.rotation.y = yg; c.g.visible = true;
      if (!c.cw) return;
      c.mv = 1;
      c.M0.forEach((m0, j) => {   // COMPANY_702: כל אחד פוסע לעצמו - עולה ויורד מעט, ונוטה מצד לצד
        const e = m0.elements, px = e[12], bk = -e[14], s = rev ? D + bk : D - bk, q = colAt(P, s, rev ? -px : px, ro, _cq), a = t * 6.4 + c.ph[j], w = Math.sin(a) * am, dx = q[0] - gx, dz = q[1] - gz;
        if (q[0] > GATE_X - 0.05) { _cM.makeScale(0, 0, 0); if (!j) c.b0 = null; c.cw.pose(j, _cM); return; }
        const yj = yawOf(q[2], c.ph[j] / 6.28) - yg, X = dx * cs - dz * sn + 0.035 * w, Z = dx * sn + dz * cs, Y = e[13] + colY(P, s) - gy;
        _cE.set(0.03 * am, yj + 0.05 * w, 0.045 * w, "YXZ"); _cM.makeRotationFromEuler(_cE).multiply(_cR.copy(m0).setPosition(0, 0, 0)).setPosition(X, Y + 0.05 * am * Math.abs(Math.cos(a)), Z);
        if (!j) c.b0 = [X, Y, Z, yj];
        c.cw.pose(j, _cM);
      });
      c.cw.done();
    };
    // ===== PESACH_PASS_488: THE BOWLS FROM HAND TO HAND
    // MIZRAK_ROD_501 (יוני, 9.12.2026: ״המזרק יוצא מהידים... למה הוא לא מחזיק את המזרק בידית? בשביל מה היא נועדה? תקן בכל ההדגמות
    // (קרבן פסח ועוד)״): כל בזך נאחז בידית שלו, ביד אחת סגורה סביבה. עד כאן הוא היה מונח בשתי הידיים, תחת צדיו.
    //   - המלא תמיד ביד ימין: בקבלה, בהולכה מיד ליד ובזריקה. הריקן ביד שמאל.
    //   - במסירה שני הכהנים פונים זה אל זה. הידית עוברת ביניהם לרוחב, ושתי הידיים עליה: הנותן במקום שבו הוא אוחז, והמקבל במקום
    //     האחר - אחד בקצה הידית, והשני קרוב לשפה. לכן מקום האחיזה מתחלף מכהן לכהן בשורה (SFULL, SEMPTY). רק אחרי שהמקבל סגר את
    //     ידו, הנותן מרפה.
    //   - הראשון בשורה מעביר את הבזך הריק מיד שמאל לימין לפני השחיטה. האחרון, אחרי הזריקה, מחזיר אותו ליד שמאל.
    // המקומות, הזמנים והתנועות - בחירת מודל
    const HOLD_Y = 1.66;
    const C_REST = { 1: new Vector3(0.16, HOLD_Y, 0.32), "-1": new Vector3(-0.16, HOLD_Y, 0.32) };   // יד האוחזת לפניו, במסגרת שלו
    const SFULL = (j) => (j % 2 ? 0.3 : 0.97), SEMPTY = (j) => (j % 2 ? 0.97 : 0.3);
    // כיוון הידית מן היד אל הכלי (0 - לפניו, חיובי - לשמאלו): במנוחה הכלי לפני גופו; במסירה הידית לרוחב, אל הצד שמעבר ליד
    const psiRest = (sd, s) => (s > 0.6 ? 1 : -1) * -sd * 0.6, psiPass = (sd, s) => (s > 0.6 ? 1 : -1) * -sd * Math.PI / 2;
    const UPV = new Vector3(0, 1, 0);
    const _p = new Vector3(), _p2 = new Vector3(), _l = new Vector3(), _l2 = new Vector3(), _t = new Vector3(), _t2 = new Vector3();
    const _hq = new Quaternion(), _hm = new Matrix4(), _ha = new Vector3(), _hw = new Vector3(), _hx = new Vector3(), _hg = new Vector3(), _hc = new Vector3();
    const _me = new Euler(), _mq = new Quaternion(), _mq2 = new Quaternion(), _mAx = new Vector3(), _mP = new Vector3(), _mC = new Vector3(), _mO = new Vector3();
    const RING = {};
    const ringOf = (sd) => { if (!RING[sd]) { const G0 = KK.handAt(sd, "fist"), A0 = KK.handAt(sd, "fistAx").normalize(), W0 = G0.clone().negate(); W0.addScaledVector(A0, -W0.dot(A0)).normalize(); RING[sd] = { G: G0, M: new Matrix4().makeBasis(A0, W0, new Vector3().crossVectors(A0, W0)).transpose() }; } return RING[sd]; };
    // יד סגורה סביב הידית: C - מרכז הטבעת שלה, ax - כיוון הידית (אל הכלי), wd - הכיוון אל פרק היד; הכול במסגרת של הדמות
    const holdAtK = (K, sd, C, ax, wd) => {
      const R = ringOf(sd);
      _ha.copy(ax).normalize(); _hw.copy(wd).addScaledVector(_ha, -wd.dot(_ha));
      if (_hw.lengthSq() < 1e-6) _hw.set(0, 0, -1).addScaledVector(_ha, -_ha.z);
      _hw.normalize();
      _hm.makeBasis(_ha, _hw, _hx.crossVectors(_ha, _hw)).multiply(R.M);
      _hq.setFromRotationMatrix(_hm);
      _hg.copy(R.G).applyQuaternion(_hq);
      armTo(K.arms[sd], _hc.copy(C).sub(_hg), _hq, "fist", POLE_HOLD[sd]);
    };
    // מרכז הטבעת של היד בעולם, כפי שהזרוע הגיעה
    const ringW = (K, sd, out) => toW(K, _hc.copy(ringOf(sd).G).applyQuaternion(K.arms[sd].hd.quaternion).add(K.arms[sd].W), out);
    const rodL = (b, out) => out.set(-Math.cos(b.userData.rodA), -Math.sin(b.userData.rodA), 0);   // הידית מן הקצה אל השפה, במסגרת הכלי
    const rimL = (b) => { const U = b.userData; if (!U.rim0) U.rim0 = U.lip(0).add(U.lip(Math.PI)).multiplyScalar(0.5); return U.rim0; };
    // הסיבוב של הכלי: סביב האנך לפי פני האוחז ו־psi, והטיית הפה קדימה gam (בלי הטיית הגוף שלו: הכלי לא נוטה עמו)
    const bowlQ = (K, psi, gam, out) => { _me.set(0, K.st.yaw + Math.PI / 2 + psi, gam || 0, "YXZ"); return out.setFromEuler(_me); };
    // כיוון בעולם אל מסגרת הגוף הנוטה שלו
    const dirL = (K, v) => { _me.set((K.st.lean || 0) + (K.bw ? K.bw.th : 0), K.st.yaw, 0, "YXZ"); _mq2.setFromEuler(_me).invert(); return v.applyQuaternion(_mq2); };
    // אחרי שהכלי הועמד: נשמר מקומו בלי ההגבהה של הספסלים (P0), ומוגבה כמו האוחז (PESACH_PASS_488). מחזיר את מרכז הפה ואת השפה הקדמית
    const BR = { rim: new Vector3(), lip: new Vector3() };
    const finishB = (b, K) => {
      const U = b.userData; b.visible = true;
      b.updateMatrixWorld(true);
      b.localToWorld(BR.rim.copy(rimL(b)));
      b.localToWorld(BR.lip.copy(U.lip(-Math.PI / 2)));
      (U.P0 || (U.P0 = new Vector3())).copy(b.position);
      b.position.y += K ? liftH(K.st.x, K.st.z) - liftH(b.position.x, b.position.z) : 0;
      return BR;
    };
    // הכלי ביד sd של K, שמרכז הטבעת שלה ב־C (במסגרת שלו), במקום האחיזה s לאורך הידית (1 - בקצה)
    const holdB = (K, sd, b, C, psi, gam, s) => {
      const U = b.userData;
      bowlQ(K, psi, gam, _mq);
      dirL(K, rodL(b, _mAx).applyQuaternion(_mq));
      holdAtK(K, sd, C, _mAx, UPV);
      ringW(K, sd, _mP);
      b.quaternion.copy(_mq);
      rodL(b, _mAx).applyQuaternion(_mq);
      b.position.copy(_mP).addScaledVector(_mAx, -(1 - s) * U.rodL);
      return finishB(b, K);
    };
    // היד שאוחזת בכלי שכבר עומד במקומו, במקום s; w < 1 - היד בדרך אליו, מן המקום C0
    const gripB = (K, sd, b, s, w, C0) => {
      const U = b.userData;
      rodL(b, _mAx).applyQuaternion(b.quaternion);
      _mP.copy(U.P0).addScaledVector(_mAx, (1 - s) * U.rodL);
      toL(K, _mP, _mC);
      if (w != null && w < 1 && C0) _mC.lerpVectors(C0, _mC, w);
      holdAtK(K, sd, _mC, dirL(K, _mAx), UPV);
    };
    // מקום היד שמביא את מרכז הפה אל R (בעולם)
    const handFor = (K, b, R, psi, gam, s, out) => {
      const U = b.userData;
      bowlQ(K, psi, gam, _mq);
      _mO.copy(rimL(b)).addScaledVector(rodL(b, _mAx), -(1 - s) * U.rodL).applyQuaternion(_mq);   // מן היד אל הפה, בעולם
      return toL(K, _mC.copy(R).sub(_mO), out);
    };
    // מקום היד של הנותן במסירה: שתי האחיזות סביב M
    const passC = (Gv, b, sG, sR, psi, Mw, out) => {
      bowlQ(Gv, psi, 0, _mq); rodL(b, _mAx).applyQuaternion(_mq);
      return toL(Gv, _mP.copy(Mw).addScaledVector(_mAx, (sR - sG) / 2 * b.userData.rodL), out);
    };
    // כיוון הכלי (סביב האנך) ביחס לפני K, מסיבובו בעולם
    const psiOf = (K, b) => { rodL(b, _mAx).applyQuaternion(b.quaternion); return Math.atan2(_mAx.x, _mAx.z) - K.st.yaw; };
    const handFree = (K, sd) => armTo(K.arms[sd], hangW(K.arms[sd]), null, "rest", POLE_HANG[sd]);
    const FREE = { 1: new Vector3(0.22, 1.4, 0.22), "-1": new Vector3(-0.22, 1.4, 0.22) };   // יד שבאה לאחוז, מתחילת דרכה
    const lerpV = (a, b2, w, out) => out.lerpVectors(a, b2, w);
    // the yaw from (x, z) to a world point
    const yawTo = (x, z, P) => Math.atan2(P.x - x, P.z - z);
    const _c1 = new Vector3(), _c2 = new Vector3(), _c3 = new Vector3();
    // the frame of one row at time tau from its lamb's slaughter: each priest's stance, his hands, the bowls
    const M = new Vector3(), Pa = new Vector3(), Pb = new Vector3(), _pin = new Vector3();
    const rowFrame = (R, ri, tau, pour, shown) => {
      const x = R.x, E = Math.PI / 2;   // facing east
      // who is busy now: the head receiving (tau 0 .. RCV), the hand-over k (priests NP-1-k and NP-2-k), the last's throw
      let mode = "idle", k = -1, u = 0;
      if (tau >= -2.4 && tau < -1.1) { mode = "xfer"; u = (tau + 2.4) / 1.3; }   // MIZRAK_ROD_501: הבזך הריק עובר ליד ימין
      else if (tau >= -1.1 && tau < 0) { mode = "pre"; u = (tau + 1.1) / 1.1; }   // PESACH_SHECHITA_488: he comes down to the neck before the cut
      else if (tau >= 0 && tau < RCV) { mode = "rcv"; u = tau / RCV; }
      else if (tau >= RCV && tau < RCV + (NP - 1) * SW) { mode = "swap"; k = Math.floor((tau - RCV) / SW); u = (tau - RCV - k * SW) / SW; }
      else if (tau >= RCV + (NP - 1) * SW && tau < PASS_LEN) { mode = "throw"; u = (tau - RCV - (NP - 1) * SW) / THR; }
      for (let j = 0; j < NP; j++) {
        const K = R.P[j], b = R.bowls[j], z = rowZ(j);
        const busy = ((mode === "rcv" || mode === "pre" || mode === "xfer") && j === NP - 1) || (mode === "swap" && (j === NP - 1 - k || j === NP - 2 - k)) || (mode === "throw" && j === 0);
        if (busy) continue;
        // at rest: his empty bowl in his left hand, before him
        stand(K, x, z, E, 0);
        const s = SEMPTY(j);
        holdB(K, 1, b, C_REST[1], psiRest(1, s), 0, s);
        handFree(K, -1);
        if (b.userData.blood) b.userData.blood.visible = false;
      }
      const dr = D.drops[ri], st = D.streams[ri], sn = D.stains[ri];
      for (const m of dr) m.visible = false; st.visible = false;
      // the blood on the wall: from the throw (or the pour) until the group's going out (drawn by the caller's `stain`)
      const cs = D.cutStreams[ri]; if (cs) cs.visible = false;
      if (mode === "xfer") {
        // MIZRAK_ROD_501: יד ימין באה אל הידית (במקום האחר), נסגרת, ויד שמאל מרפה; הבזך עובר לפניו, ביד ימין
        const j = NP - 1, K = R.P[j], b = R.bowls[j], z = rowZ(j), sE = SEMPTY(j), sF = SFULL(j);
        stand(K, x, z, E, 0);
        if (u < 0.45) {
          holdB(K, 1, b, C_REST[1], psiRest(1, sE), 0, sE);
          gripB(K, -1, b, sF, sm(seg(u, 0.05, 0.42)), FREE[-1]);
        } else {
          const w = sm(seg(u, 0.5, 0.95));
          // (מאיפה: מקום ימין על הבזך כשהוא במנוחה ביד שמאל)
          holdB(K, 1, b, C_REST[1], psiRest(1, sE), 0, sE); gripB(K, -1, b, sF); const c0 = toL(K, ringW(K, -1, _c3), _c1), p0 = psiOf(K, b);
          holdB(K, -1, b, lerpV(c0, C_REST[-1], w, _c2), lerpA(p0, psiRest(-1, sF), w), 0, sF);
          handFree(K, 1);
        }
        if (b.userData.blood) b.userData.blood.visible = false;
      } else if (mode === "rcv" || mode === "pre") {   // the head goes to his slain lamb (north of him), bends and holds his bowl under its neck; the blood in it
        // PESACH_SHECHITA_488: from before the cut - a step to the neck, the bowl down under the throat, the blood running into it from the
        // cut (until now the bowl at his chest's height, 0.8 before him, after the slaughter). MIZRAK_ROD_501: ביד ימין, בידית; הפה
        // נוטה אל הצוואר
        const j = NP - 1, K = R.P[j], b = R.bowls[j], z = rowZ(j), sF = SFULL(j);
        const go = mode === "pre" ? sm(u) : 1 - sm(seg(u, 0.72, 1)), bend = mode === "pre" ? sm(seg(u, 0.3, 1)) : 1 - sm(seg(u, 0.62, 0.9));
        const th = throatAt(ri, _th, tNow), low = Pb.set(th.x - 0.06, th.y - 0.085, th.z + 0.12);
        const sx = lerp(x, low.x - 0.05, go), sz = lerp(z, low.z + 0.62, go);
        stand(K, sx, sz, lerpA(E, yawTo(sx, sz, low), sm(Math.min(1, go * 1.6))), 0);
        // STAND_BENT_700: עומד וכפוף אל הטלה שעל הרצפה, ככל שידו עם הבזך צריכה (עד כאן ״כרע״ - הדמות הונמכה אל תוך הרצפה)
        // TIP_FLOOR_701: 0.95 (עד כאן 0.75): חוד הבזך היה 0.065 אמה בתוך הרצפה בזמן הקבלה
        const gam = 0.95 * bend, psi = lerp(psiRest(-1, sF), 0, bend);
        { bowlQ(K, psi, gam, _mq); _mO.copy(rimL(b)).addScaledVector(rodL(b, _mAx), -(1 - sF) * b.userData.rodL).applyQuaternion(_mq); stoopFor(K, [[-1, _sbP.copy(low).sub(_mO)]], bend); }
        const C = lerpV(C_REST[-1], handFor(K, b, low, psi, gam, sF, _c1), bend, _c2);
        const BRr = holdB(K, -1, b, C, psi, gam, sF);
        handFree(K, 1);
        if (b.userData.blood) b.userData.blood.visible = mode === "rcv" && u > 0.25;
        if (cs && mode === "rcv" && u < 0.62) {   // the blood from the cut into the bowl
          const tgt = _w.copy(BRr.rim), dir = _n.copy(tgt).sub(th), len = dir.length();
          D.pd.stream(th, tgt, tau, { n: 10, r: 0.016, splash: false }); void len;   // BLOOD_KIT_501: מן הצוואר אל הבזך - כטיפות
        }
        // MIZRAK_ALL_502: הניתוז שבחתך - אל פי הבזך (הטלה צויר לפני השורות; כאן שוב, עם פי הבזך)
        const J2 = mode === "rcv" && D.co[ri] ? D.co[ri].jl : null;
        if (J2 && J2.lastSet && J2.g.visible) { J2.g.updateMatrixWorld(true); J2.set(Object.assign({}, J2.lastSet, { into: J2.g.worldToLocal(_pin.copy(BRr.rim)) })); }
      } else if (mode === "swap") {
        const jb = NP - 1 - k, ja = jb - 1, B = R.P[jb], A = R.P[ja], bF = R.bowls[jb], bE = R.bowls[ja];
        const zb = rowZ(jb), za = rowZ(ja);
        // the meeting point: between them, a little before them (east), at the hands' height
        // HOLACHA_STEP_701 (דיווח, 21.12.2026; יוני, 22.12.2026: ״ג״): ״התם נמי דניידי פורתא״ (זבחים יד:) - המוסר פוסע מעט אל חברו, מוסר,
        // וחוזר למקומו. עד כאן מסרו בעמידה במקום. אורך הפסיעה - בחירת מודל (בשורה צפופה - קטנה יותר)
        const stp = SH.pesachHolacha.mode === "shimon" ? 0 : Math.min(0.5, DZP * 0.24), zBs = zb + stp * sm(seg(u, 0, 0.2)) * (1 - sm(seg(u, 0.88, 1)));
        M.set(x + 0.32, fl(x, (za + zb + stp) / 2) + 1.84, (za + zb + stp) / 2);
        const tf = u < 0.5 ? sm(seg(u, 0, 0.2)) : 1 - sm(seg(u, 0.64, 0.86));   // turned to each other, leaning in
        const yB = yawTo(x, zBs, M), yA = yawTo(x, za, M);
        stand(B, x, zBs, lerpA(E, yB, tf), 0.17 * tf);
        stand(A, x, za, lerpA(E, yA, tf), 0.17 * tf);
        const sFB = SFULL(jb), sFA = SFULL(ja), sEA = SEMPTY(ja), sEB = SEMPTY(jb);
        // ---- the full, in the right hands: B lifts it to the meeting point; A's right closes on the handle; B lets go; A draws it to his
        // right, aside, while the empty goes to B; then before him
        const pPB = psiPass(-1, sFB), passB = passC(B, bF, sFB, sFA, pPB, M, _c3);
        if (u < 0.41) {
          const w1 = sm(seg(u, 0, 0.2)), w2 = sm(seg(u, 0.2, 0.38));
          const C = u < 0.2 ? lerpV(C_REST[-1], _c1.set(-0.08, HOLD_Y + 0.12, 0.48), w1, _c2) : lerpV(_c1.set(-0.08, HOLD_Y + 0.12, 0.48), passB, w2, _c2);
          holdB(B, -1, bF, C, lerpA(psiRest(-1, sFB), pPB, u < 0.2 ? 0.4 * w1 : 0.4 + 0.6 * w2), 0, sFB);
          if (u < 0.2) handFree(A, -1); else gripB(A, -1, bF, sFA, sm(seg(u, 0.22, 0.39)), FREE[-1]);
        } else {
          // where B gave it: its place then, held now by A
          holdB(B, -1, bF, passB, pPB, 0, sFB); gripB(A, -1, bF, sFA);
          const c0 = toL(A, ringW(A, -1, _c3), _c1), p0 = psiOf(A, bF);
          const aside = _c2.set(-0.34, HOLD_Y - 0.08, 0.22);
          let C, psi;
          if (u < 0.64) { const w = sm(seg(u, 0.42, 0.54)); C = lerpV(c0, aside, w, _t); psi = lerpA(p0, psiRest(-1, sFA), w); }
          else { const w = sm(seg(u, 0.66, 0.86)); C = lerpV(aside, C_REST[-1], w, _t); psi = psiRest(-1, sFA); }
          holdB(A, -1, bF, C, psi, 0, sFA);
          handFree(B, -1);
        }
        if (bF.userData.blood) bF.userData.blood.visible = true;
        // ---- the empty, in the left hands: A holds it aside (to his left, low) while the full comes; then to the meeting point; B's left
        // closes on it; A lets go; B draws it to his rest
        const pPA = psiPass(1, sEA), passA = passC(A, bE, sEA, sEB, pPA, M, _c3);
        if (u < 0.61) {
          const asideL = _c1.set(0.36, HOLD_Y - 0.22, 0.16);
          let C, psi;
          if (u < 0.46) { const w = sm(seg(u, 0, 0.2)); C = lerpV(C_REST[1], asideL, w, _c2); psi = psiRest(1, sEA); }
          else { const w = sm(seg(u, 0.46, 0.58)); C = lerpV(asideL, passA, w, _c2); psi = lerpA(psiRest(1, sEA), pPA, w); }
          holdB(A, 1, bE, C, psi, 0, sEA);
          if (u < 0.44) handFree(B, 1); else gripB(B, 1, bE, sEB, sm(seg(u, 0.44, 0.59)), FREE[1]);
        } else {
          holdB(A, 1, bE, passA, pPA, 0, sEA); gripB(B, 1, bE, sEB);
          const c0 = toL(B, ringW(B, 1, _c3), _c1), p0 = psiOf(B, bE), w = sm(seg(u, 0.63, 0.86));
          holdB(B, 1, bE, lerpV(c0, C_REST[1], w, _c2), lerpA(p0, psiRest(1, sEB), w), 0, sEB);
          handFree(A, 1);
        }
        if (bE.userData.blood) bE.userData.blood.visible = false;
      } else if (mode === "throw") {
        const K = R.P[0], b = R.bowls[0], zA = altarN(), yW = F + 1;   // the yesod's top; its face at zA, the altar's wall an amah in
        const sF = SFULL(0), sE = SEMPTY(0);
        let BRr = null;
        if (!pour) {
          // he turns to the altar (south), lifts the bowl to his chest, swings his arm forward and up - the blood leaves at 0.43 - and
          // back, and turns again to the east. MIZRAK_ROD_501: ביד ימין, בידית; בתנופה הפה נוטה קדימה, אל המזבח
          const turn = sm(seg(u, 0, 0.18)) * (1 - sm(seg(u, 0.82, 1)));
          // HOLACHA_STEP_701: ״הכהן הסמוך למזבח היה רחוק מעט מן המזבח עד שילך שתי פסיעות או שלש בבזך שבידו למזבח״ (מאירי, פסחים סד.):
          // הוא הולך אל המזבח, זורק, וחוזר. עד כאן זרק ממקומו
          const go = SH.pesachHolacha.mode === "shimon" ? 0 : sm(seg(u, 0.02, 0.3)) * (1 - sm(seg(u, 0.72, 1)));   // HOLACHA_SH_702
          stand(K, x, lerp(Z_END, zA - 0.75, go), lerpA(E, 0, turn), 0.12 * sm(seg(u, 0.3, 0.42)) * (1 - sm(seg(u, 0.55, 0.75))));
          const lift = sm(seg(u, 0.12, 0.3)), swing = sm(seg(u, 0.3, 0.43)), back = sm(seg(u, 0.5, 0.78));
          const C = _c1.set(lerp(-0.16, -0.06, lift), lerp(lerp(HOLD_Y, 1.98, lift), 2.22, swing), lerp(lerp(0.32, 0.26, lift), 0.66, swing));
          C.lerp(C_REST[-1], back);
          const psi = lerpA(psiRest(-1, sF), 0, lift * (1 - back)), gam = 1.25 * swing * (1 - back);
          BRr = holdB(K, -1, b, C, psi, gam, sF);
          if (b.userData.blood) b.userData.blood.visible = u < 0.43;
          // the drops: from the bowl's lip at the throw, in an arc to the altar's wall over the yesod, then running down to it
          const v = seg(u, 0.43, 0.62);
          if (u >= 0.43 && u < 0.9) {
            const lip = _t2.copy(BRr.lip), ly = liftH(K.st.x, K.st.z);
            dr.forEach((m, jj) => {
              const vj = clamp(v * 1.25 - jj * 0.02, 0, 1), sx = ((jj % 4) - 1.5) * 0.06, sy = (Math.floor(jj / 4) - 1) * 0.05;
              const hx = x + sx, hy = yW + 0.55 + sy, hz = zA + 1 - 0.05;
              let px = lerp(lip.x, hx, vj), py = lerp(lip.y + ly, hy, vj) + 0.45 * 4 * vj * (1 - vj), pz = lerp(lip.z, hz, vj);
              if (vj >= 1) { const run = seg(u, 0.62 + jj * 0.008, 0.88); py = lerp(hy, yW + 0.03, run); pz = hz + 0.02 * run; }
              m.visible = vj > 0; m.position.set(px, py - liftH(px, pz), pz);
            });
          }
        } else {
          // the pouring: he steps to the yesod, brings the bowl over it near the wall, tips it - a stream onto the yesod - and steps back
          const go = sm(seg(u, 0, 0.3)) * (1 - sm(seg(u, 0.78, 1))), turn = sm(seg(u, 0, 0.12)) * (1 - sm(seg(u, 0.86, 1)));
          const zS = lerp(Z_END, zA - 0.62, go);
          const reach = sm(seg(u, 0.3, 0.42)) * (1 - sm(seg(u, 0.68, 0.8)));
          stand(K, x, zS, lerpA(E, 0, turn), 0.2 * reach);
          const C = lerpV(C_REST[-1], _c1.set(-0.08, 1.52, 0.62), reach, _c2);
          const tip = 1.6 * sm(seg(u, 0.44, 0.56)) * (1 - sm(seg(u, 0.64, 0.74)));
          BRr = holdB(K, -1, b, C, lerpA(psiRest(-1, sF), 0, reach), tip, sF);
          if (b.userData.blood) b.userData.blood.visible = u < 0.54;
          if (u > 0.5 && u < 0.64) {
            const lip = BRr.lip, top = lip.y + liftH(K.st.x, K.st.z) - liftH(lip.x, lip.z);
            D.pd.stream(_t2.set(lip.x, top, lip.z), _w.set(lip.x + 0.04, yW + 0.01, lip.z), tau, { n: 16, r: 0.02 });   // BLOOD_KIT_501: כטיפות
          }
        }
        // MIZRAK_ROD_501: מן 0.8, יד שמאל אוחזת בבזך הריק (במקום האחר), יד ימין מרפה, והבזך עובר למנוחה ביד שמאל
        if (u >= 0.8) {
          gripB(K, 1, b, sE, sm(seg(u, 0.8, 0.88)), FREE[1]);
          if (u >= 0.88) {
            const c0 = toL(K, ringW(K, 1, _c3), _c1), p0 = psiOf(K, b), w = sm(seg(u, 0.9, 1));
            holdB(K, 1, b, lerpV(c0, C_REST[1], w, _c2), lerpA(p0, psiRest(1, sE), w), 0, sE);
            handFree(K, -1);
          }
        }
      }
      return mode;
    };
    // ---- the frame: everything by the clock t
    const apply = (t) => {
      const d = build();
      if (d.pd) d.pd.begin();   // BLOOD_KIT_501
      const sh = SH.pesachDay.mode === "shabbat", pour = SH.pesachBlood.mode === "shefika";
      const ci = cycAt(t), c = ci >= 0 ? C[ci] : null;
      tNow = t;   // PESACH_SHECHITA_488: for the throat's place in rowFrame
      // the gates: open until a group is in, shut (and the trumpets) while it is inside; open for its going out and the next one's coming in
      {
        let open = 1;
        if (c) {
          const stays = sh && ci === 2;   // on Shabbat the third stays until dark: the gates stay shut until the end
          open = 1 - win(t, c.lock - 0.4, c.lock + 0.6);
          if (t >= c.exit0 && !stays) open = win(t, c.exit0, c.exit0 + 0.8);
          if (stays && t >= T.end0 + 6) open = win(t, T.end0 + 6, T.end0 + 7);
        }
        if (t >= T.wash0 && !sh) open = 1;
        const NG = SH.nightGates; if (NG && typeof NG.demoPose === "function") NG.demoPose(open);
      }
      // the companies
      const stays3 = sh && ci === 2;
      d.co.forEach((co, i) => {
        co.back.visible = false; co.jl.g.visible = false;
        if (!c || t >= T.end && !stays3) { co.g.visible = false; co.lamb.visible = false; return; }
        const W7 = COL(i), P = W7.in, LP7 = W7.L, tg = TARGET(i), leaving = t >= c.exit0 && !(stays3 && t < T.end0 + 6), DI = colIn(i, t, c), arr = colArr(i, t, c);   // COLUMN_702
        const gone = () => { co.g.visible = false; co.lamb.visible = false; };
        if (leaving) {   // ארבע הכתות פונות לאחור, והאחרון שבשורה יוצא ראשון; שתי הכתות שבמזרח - ישר לפניהן
          const xo = outAt(t, c, stays3), D = colOut(i, xo); if (D >= LP7) return gone();
          coCol(co, W7.out, D, 1e9, i < 4, i < 4 ? (y, r) => lerpA(tg[2], y, sm(clamp((xo - 0.22 * r) / 0.45, 0, 1))) : (y) => y, clamp(D / 2, 0, 1), t);
        } else if (arr < (i < 4 ? 0 : 0.8)) {
          if (DI <= (i < 4 ? 0 : -4.5)) return gone();
          coCol(co, P, DI, LP7, i >= 4, i < 4 ? (y) => y : (y, r) => lerpA(y, tg[2], sm(clamp((arr + 0.1 - 0.22 * r) / 0.45, 0, 1))), clamp((LP7 - DI) / 3, 0, 1), t);
        } else coStand(co, tg);
        // the lamb: before the first man while they walk and stand; the four at the rows' heads slain (lying) until the owner takes it
        const L = co.lamb, J = co.jl, dt = i * 0.4;
        const bound = t >= c.bind + dt;
        const taken = i < 4 ? t >= c.hang0 + i * 0.5 + OWN.take : t >= c.hang0 + 0.8;
        if (!bound) {   // COLUMN_702: בראש הטור, ליד הבעלים, ומשם אל המקום שבו הוא נעקד (עד כאן קפץ לשם)
          L.geometry = d.lambG.stand;
          const q = colAt(P, i < 4 ? DI + 1.4 : DI - 1.4, i < 4 ? -0.5 : 0, 0.4, _cq), lp = LAMB_P(i); let x = q[0], z = q[1], yw = q[2], w = 0;   // (שתי הכתות שבמזרח - הטלה אחריהן: כשהן פונות, הוא לפניהן)
          if (i >= 4) w = sm(clamp((t - (c.bind + dt - 0.9)) / 0.8, 0, 1));
          else if (!CROWD()) w = sm(clamp((DI - LP7 + 5) / 5, 0, 1));
          else { const u = crowdU(i, t, c); if (u > 0) { const W = CROWD_IN(i), r = colAt(W, pathLen(W) * sm(clamp(u, 0, 1)) + 1.3, 0, 0.6, _ow), k = sm(clamp(u / 0.15, 0, 1)); x = lerp(x, r[0], k); z = lerp(z, r[1], k); yw = lerpA(yw, r[2], k); w = sm(clamp((u - 0.8) / 0.2, 0, 1)); } }   // PESACH_CROWD_701
          x = lerp(x, lp[0], w); z = lerp(z, lp[1], w);
          L.position.set(x, fl(x, z), z); L.rotation.set(0, lerpA(yw, 0, w), 0); L.visible = x < GATE_X - 0.05;
        }
        else if (!taken) {
          // PESACH_SHECHITA_488: bound on its side before the row's head priest (its neck to him, who receives the blood); the wool plucked
          // from the place of the cut (not on the Sabbath - the user's question 589, until he answers); the cut; the head parted a little
          L.visible = false;
          const [lx2, lz] = LAMB_P(i), lift = LIFT(i, t, c); J.g.position.set(lx2, fl(lx2, lz) + LIFT_Y * lift, lz); J.g.rotation.set(-LIFT_A * lift, 0, 0); J.g.visible = true;
          const pl = SH.pesachDay.mode === "shabbat" ? 0 : sm(clamp((t - (c.pluck0 + dt)) / (c.pluck1 - c.pluck0), 0, 1));
          const ct = sm(clamp((t - (c.cut0 + dt)) / (c.slay - c.cut0), 0, 1)), sp = sm(clamp((t - (c.slay + dt)) / 0.7, 0, 1));
          // (MIZRAK_ALL_502, 10-core.js: הדם מתקבל בבזך - אין כתמים ואין ניתוז על הרצפה; ובשעת הקבלה - אל פי הבזך, מ־rowFrame)
          J.lastSet = { pose: "bound", pluck: pl, cut: ct, sep: sp, tt: t + i * 0.31, vessel: true };
          J.set(J.lastSet);   // (LAMB_CUT_500: tt - the spurt's motion)
        } else L.visible = false;
        // the eastern two: their lamb in its skin on a back as they go out (the stick's two carry it until then)
        if (i >= 4 && leaving && co.b0) { const b = co.b0; co.back.visible = true; co.back.position.set(b[0] - 0.5 * Math.sin(b[3]), 1.9 + b[1], b[2] - 0.5 * Math.cos(b[3])); co.back.rotation.set(0, 0, 0); co.back.rotateY(b[3] + Math.PI); co.back.rotateX(Math.PI / 2 - 0.08); }   // (על גבו של הראשון בחבורה, גם כשהוא פונה)
      });
      // the owners (PESACH_HANG_488): each takes his slain lamb, carries it to his pillar, hangs it on the hook, flays it, takes out the
      // parts, puts it in its skin on his back and goes back to his company - and goes out behind it
      d.own.forEach((o, i) => {
        const K = o.K, L = o.L;
        o.carry.visible = false; o.back.visible = false; L.H.visible = false;
        if (!c) { K.G.visible = false; return; }
        const s0 = c.hang0 + i * 0.5, s = t - s0, Pw = OWN_WAY(i), h = hookAt(i), tg = TARGET(i);
        const leaving = t >= c.exit0 && !(stays3 && t < T.end0 + 6);
        if (leaving) {   // COLUMN_702: אחרי חבורתו, והפסח על גבו. PESACH_CROWD_701: בסידור הצפוף - מראש השורה אל מקום כתו, ומשם אחריה
          const R = COL(i).out, xo = outAt(t, c, stays3); let q, yw, mv;
          if (CROWD()) { const W = CROWD_IN(i).reverse().concat(R), D = colOut(4, xo - [0.35, 0.5, 0.25, 0.35][i]) * 1.06; if (D >= pathLen(W) - 0.05) { K.G.visible = false; return; } q = colAt(W, D, 0, Math.min(0.6, D) + 0.03, _ow); mv = D; }
          else { const D = colOut(i, xo), w = sm(clamp((D - 0.6) / 3.4, 0, 1)); q = colAt(R, D - 2, 0, 0.4, _ow); mv = D - 0.6; if (q[0] > GATE_X - 0.05) { K.G.visible = false; return; } q[0] = lerp(Pw[0][0], q[0], w); q[1] = lerp(Pw[0][1], q[1], w); }
          yw = lerpA(0, q[2], sm(clamp(mv / 1.2, 0, 1)));
          putK(K, q[0], q[1], yw, mv > 0, t); handsRest(K);
          o.back.visible = true; backOn(o.back, K);
          return;
        }
        d.knives[i].visible = false; d.tufts[i].visible = false;
        if (s < 0) {   // beside his company's front from when it stands in its place
          // COLUMN_702: בראש הטור, והטלה לידו (עד כאן הופיע פתאום ליד מקומו); PESACH_CROWD_701: בסידור הצפוף - משם אל ראש השורה
          const W7 = COL(i), P = W7.in, LP7 = W7.L, DI = colIn(i, t, c), u = CROWD() ? crowdU(i, t, c) : 0;
          if (DI < LP7 || (CROWD() && u < 1)) {
            const q = colAt(P, DI + 1.3, 0.45, 0.4, _ow); let x = q[0], z = q[1], yw = q[2], mv = DI < LP7;
            if (DI <= 0 || x > GATE_X - 0.05) { K.G.visible = false; return; }
            if (!CROWD()) { const w = sm(clamp((DI - LP7 + 5) / 5, 0, 1)); x = lerp(x, Pw[0][0], w); z = lerp(z, Pw[0][1], w); yw = lerpA(yw, 0, w); }
            else if (u > 0) { const W = CROWD_IN(i), r = colAt(W, pathLen(W) * sm(u), 0, Math.min(0.6, pathLen(W) * sm(u)) + 0.03, _cq), k = sm(clamp(u / 0.15, 0, 1)); x = lerp(x, r[0], k); z = lerp(z, r[1], k); yw = lerpA(lerpA(yw, r[2], k), 0, sm(clamp((u - 0.9) / 0.1, 0, 1))); mv = true; }
            putK(K, x, z, yw, mv, t); handsRest(K); return;
          }
          if (t >= c.bind + i * 0.4 - 0.8 && t < c.slay + i * 0.4 + 0.9) { ownerSlay(K, i, t, c); return; }   // PESACH_SHECHITA_488
          { const w = 1 - sm(clamp((t - c.slay - i * 0.4 - 0.9) / 0.5, 0, 1)), th = w > 0 && t > c.slay ? throatAt(i, _th, t) : null; putK(K, th ? lerp(Pw[0][0], th.x + 0.8, w) : Pw[0][0], th ? lerp(Pw[0][1], th.z - 0.15, w) : Pw[0][1], th ? -Math.PI / 2 * w : 0, false, t); }   // (חוזר ומזדקף בהדרגה)
          handsRest(K); return;
        }
        if (s < OWN.take) {   // from before his company to his lamb, and he lifts it
          const w = sm(s / OWN.take), bend = Math.sin(Math.PI * w);
          putK(K, Pw[0][0], Pw[0][1], -Math.PI / 2 * sm(clamp(s / 0.35, 0, 1)), false, t); K.st.lean = 0.3 * bend; K.L.rotation.x = K.st.lean;
          for (const sd of [1, -1]) armTo(K.arms[sd], _l.set(sd * 0.22, lerp(1.58, 1.05, bend), lerp(0.52, 0.75, bend)), Q_UP[sd], "flat", POLE_HOLD[sd]);
          o.carry.visible = w > 0.4; carryOn(o.carry, K);
        } else if (s < OWN.walk1) {   // he carries it in his arms to his pillar
          ownWalk(K, Pw, (s - OWN.take) / (OWN.walk1 - OWN.take), -Math.PI / 2, Math.PI, t); handsCarry(K);
          o.carry.visible = true; carryOn(o.carry, K);
        } else if (s < OWN.hang1) {   // he lifts it to the hook - by its hocks
          const w = sm((s - OWN.walk1) / (OWN.hang1 - OWN.walk1));
          putK(K, h[0], h[2] + 1.05, Math.PI, false, t);
          L.H.visible = true; L.H.position.set(h[0], h[1] - 0.9 * (1 - w), h[2] + 0.35 * (1 - w)); L.H.rotation.set(HANG_TILT, Math.PI, 0); flayTo(L, 0);
          for (const sd of [1, -1]) armTo(K.arms[sd], toL(K, _p.set(h[0] + sd * 0.12, h[1] - 0.25 - 0.9 * (1 - w), h[2] + 0.1), _l), Q_WORK[sd], "flat", POLE_HOLD[sd]);
        } else if (s < OWN.parts1) {   // he flays it from the hocks down (Tamid 4:2 "היה מפשיט ויורד"), then tears it and takes out the parts
          putK(K, h[0], h[2] + 1.05, Math.PI, false, t);
          L.H.visible = true; L.H.position.set(h[0], h[1], h[2]); L.H.rotation.set(HANG_TILT, Math.PI, 0);
          const fu = clamp((s - OWN.hang1) / (OWN.flay1 - OWN.hang1), 0, 1); flayTo(L, sm(fu));
          // FLAY_REACH_702: שתי ידיו אוחזות בשולי העור הנהפך ומושכות אותו מטה; הוא מתכופף עמו - עומד, במותניים ומעט מן הברכיים (עד כאן עמד זקוף, וידיו באוויר,
          // מעל הטלה התלוי בוו הנמוך). עד החזה - בידיו; ומשם העור יורד מעצמו
          const wob = Math.sin(s * 7) * 0.035, yH = Math.max(h[1] + 0.24 - sm(fu) * L.len, K.st.y + 0.84), bn = clamp((K.st.y + 1.62 - yH) / 0.78, 0, 1) * (1 - sm((s - OWN.flay1) / (OWN.parts1 - OWN.flay1)));
          stoop(K, 0.64 * sm(bn), 0.46 * sm(bn));
          for (const sd of [1, -1]) armTo(K.arms[sd], toL(K, _p.set(h[0] - sd * 0.25, yH + sd * wob, h[2] + 0.2 + 0.1 * bn), _l), Q_WORK[sd], "fist", POLE_HOLD[sd]);
        } else if (s < OWN.wrap1) {   // he takes it down and puts it in its skin (65b "נותן פסחו בעורו")
          const w = sm((s - OWN.parts1) / (OWN.wrap1 - OWN.parts1));
          putK(K, h[0], h[2] + 1.05, Math.PI, false, t);
          if (w < 0.5) { L.H.visible = true; L.H.position.set(h[0], h[1] - 0.6 * w, h[2]); flayTo(L, 1); }
          else { o.back.visible = true; backOn(o.back, K); }
          for (const sd of [1, -1]) armTo(K.arms[sd], _l.set(sd * 0.22, lerp(2.0, 2.45, w), lerp(0.6, -0.05, w)), Q_UP[sd], "flat", POLE_HOLD[sd]);
        } else {   // and back to his company with it on his back ("ומפשיל לאחוריו")
          if (s >= OWN.back1) putK(K, Pw[0][0], Pw[0][1], 0, false, t); else ownWalk(K, Pw.slice().reverse(), (s - OWN.wrap1) / (OWN.back1 - OWN.wrap1), Math.PI, 0, t);
          handsRest(K); o.back.visible = true; backOn(o.back, K);
        }
      });
      // the two of a stick (who had no place on a hook), from the hanging's time: the lamb hung from the stick by its hocks and flayed
      d.st.forEach((s, i) => {
        const on = c && t >= c.hang0 + 0.8 && t < c.exit0;
        s.g.visible = !!on; if (!on) return;
        s.g.position.set(s.p[0], fl(s.p[0], s.p[1]), s.p[1]); s.g.rotation.y = 0;
        const fu = clamp((t - (c.hang0 + 0.8 + OWN.hang1 - OWN.walk1)) / (OWN.flay1 - OWN.hang1), 0, 1);
        flayTo(s.L, sm(fu));
      });
      // the rows: the priests stand along them, faced east, each with his bowl; the blood from hand to hand (rowFrame)
      d.rows.forEach((R, ri) => {
        const tau = c ? t - (c.slay + ri * 0.4) : -1;
        rowFrame(R, ri, tau, pour, true);
        // the blood on the altar's wall, from the throw until the group goes out
        const sn = d.stains[ri], pl = d.pools[ri], thrT = c ? c.slay + ri * 0.4 + RCV + (NP - 1) * SW : 0, since = c ? t - (thrT + THR * (pour ? 0.55 : 0.6)) : -1;
        const keep = !!c && since > 0 && t < c.exit0, zA = altarN(), y0 = F + 1;
        sn.visible = keep && !pour; pl.visible = keep;
        if (sn.visible) { const run = clamp(since / (THR * 0.3), 0, 1); sn.position.set(R.x, y0 + 0.56, zA + 1 - 0.012); sn.rotation.set(0, Math.PI, 0); sn.scale.set(1, 0.3 + 0.62 * run, 1); }
        if (pl.visible) { const g2 = clamp(since / (THR * 0.3), 0.2, 1); pl.position.set(R.x, y0 + 0.012, zA + (pour ? 0.62 : 0.86)); pl.scale.set(1.4 * g2, 1, 0.8 * g2); }
      });
      // the parts: a priest with the bowl round the altar's east side, up the ramp, and the smoke on the fire (the first group only)
      {
        const K = d.emu, on = c && c.emu0 > 0 && t >= c.emu0 && t < c.emu1 + 1.5;
        K.G.visible = !!on; d.bowl.visible = !!on;
        if (on) {
          // PESACH_CAMS_487: seen from where he comes round the altar's east side to the ramp's foot (z 55), and up it - the way from the
          // slaughter place (150 amot) is not walked in the picture: at a walk it would take the whole group's time
          // PESACH_WALL_701 (הסריקה הכללית, 23.12.2026): הוא התחיל ב־x 73 - בתוך כותלו המערבי של חדר המסיבה (72 עד 72.5; החדר נוסף שם אחרי שהדרך
          // נקבעה) - ויצא דרך הכותל. עכשיו הוא מתחיל ממערב לכותל
          // RAMP_THROW_701 (הכרעת יוני, 23.12.2026: ״84. א... בדוק את כל ההדגמות״): עד כאן הוא נעצר באמצע הכבש, לא זרק דבר, והעשן עלה מן הכבש. עכשיו הוא עולה עד
          // ראש הכבש, וזורק משם את האימורים מן הקערה, מעל האוויר, אל המערכה (״שעומד בכבש וזורק אל עבר האויר למערכה״, רש״י זבחים סב:), ויורד. הדרך והזמנים - בחירת מודל
          const H = altP(60.8, 12.9), FP = altP(61.6, 3.0), tA = c.emu0 + 5.8 + SALT_P, yH = Math.atan2(FP[0] - H[0], FP[1] - H[1]);
          const SP = altP(58.8, 30), P = [[66, 60.5], [57.5, 60.5], SP, H], back = [H, altP(52, 15.5), altP(51.5, 36)];   // (south of the benches' ends, z 58 - PESACH_BENCH_487)
          // PESACH_SALT_702 (הרמב״ם, קרבן פסח א, יד, 350:16: ״ומוציא את האימורין ונותנן בכלי ומולחן ומקטירן הכהן על גבי המזבח״): עד כאן הועלו האימורים בלי מליחה. עכשיו הוא עוצר על הכבש
          // (״על גבי הכבש, ששם מולחים את האברים״, מנחות כא:), הקערה בשמאלו; ליד עומד כהן ובידיו כלי של מלח, והוא נוטל בימינו ומולח, שלוש פעמים. העוזר, הכלי והמספר - בחירת מודל
          const l1 = Math.hypot(P[1][0] - P[0][0], P[1][1] - P[0][1]) + Math.hypot(SP[0] - P[1][0], SP[1] - P[1][1]), l2 = Math.hypot(H[0] - SP[0], H[1] - SP[1]), uS = l1 / (l1 + l2), tS = c.emu0 + 5.8 * uS, tE = tS + SALT_P, salt = t >= tS && t < tE;
          const u = t < tS ? (t - c.emu0) / 5.8 : salt ? uS : clamp(uS + (t - tE) / 5.8, 0, 1), ub = clamp((t - tA - 1.9) / 3.4, 0, 1), q = ub > 0 ? along(back, ub) : along(P, Math.max(0, u));
          const nearS = clamp(1 - Math.min(Math.abs(t - tS), Math.abs(t - tE)) / 0.5, 0, 1), ySt = Math.atan2(-1, -0.25);   // בשעת המליחה - פונה אל העוזר (מערבה)
          const mvg = (u > 0 && u < 1 && !salt) || (ub > 0 && ub < 1), y0q = u < 1 || (ub > 0 && ub < 1) ? q[2] : ub >= 1 ? Math.PI : yH;
          const wS = salt ? sm(clamp((t - tS) / 0.45, 0, 1)) * (1 - sm(clamp((t - tE + 0.45) / 0.45, 0, 1))) : 0; void nearS;
          putK(K, q[0], q[1], lerpA(y0q, ySt, wS), mvg, t);
          const SK = d.saltK, sx = SP[0] - 1.55, sz = SP[1] - 0.35, sOn = t > tS - 3.2 && t < tE + 2.6;
          SK.G.visible = d.saltBox.visible = sOn; let gr = 0;
          if (sOn) { putK(SK, sx, sz, Math.PI / 2 - 0.2, false, t); handsBowl(SK, 1.5, 0.44, 0.17); d.saltBox.position.copy(toW(SK, _p.set(0, 1.52, 0.44), _p2)); d.saltBox.rotation.set(0, SK.G.rotation.y, 0); }
          const sw = sm(clamp((t - tA - 0.15) / 0.3, 0, 1)) * (1 - sm(clamp((t - tA - 0.75) / 0.5, 0, 1)));   // (הנפת הקערה לפנים)
          if (wS > 0) {   // הקערה בשמאלו; ימינו אל הכלי וחזרה אל מעל הקערה
            K.hold = "salt"; const cy = clamp((t - tS - 0.4) / (SALT_P - 0.9), 0, 0.9999) * 3, v = cy % 1, over = sm(seg(v, 0.38, 0.58)) * (1 - sm(seg(v, 0.92, 1))), shake = v > 0.58 && v < 0.92 ? Math.sin(v * 70) * 0.03 : 0;
            const bC = _c1.set(lerp(0, 0.14, wS), 1.5, 0.42); d.bowl.position.copy(toW(K, bC, _p2)); d.bowl.rotation.set(0, K.G.rotation.y, 0);
            armTo(K.arms[1], _c2.set(lerp(0.2, 0.18, wS), 1.47, 0.42), Q_UP[1], "flat", POLE_HOLD[1]);
            const inBox = toL(K, _p.copy(d.saltBox.position).add(_t.set(0, 0.2, 0)), _l), ov = _l2.set(bC.x - 0.06 + shake, 1.86, 0.44), hC = _c3.lerpVectors(inBox, ov, over); hC.y += 0.22 * Math.sin(Math.PI * clamp(over, 0, 1)); hC.lerp(_t2.set(-0.2, 1.47, 0.42), 1 - wS);
            armTo(K.arms[-1], hC, Q_WORK[-1], over > 0.5 ? "point" : "rest", POLE_HOLD[-1]);
            if (v > 0.58 && v < 0.95) { const top = toW(K, _p.set(ov.x, 1.78, 0.5), _p2); for (let k = 0; k < d.salt.length; k++) { const f = ((t * 2.2 + k / d.salt.length) % 1 + 1) % 1; const m = d.salt[gr++]; m.visible = true; m.position.set(top.x + Math.sin(k * 5.1) * 0.07 * (0.4 + f), top.y - 0.3 * f * f - 0.04 * f, top.z + Math.cos(k * 3.7) * 0.07 * (0.4 + f)); } }
          } else {
            handsBowl(K, 1.5 + 0.35 * sw, 0.42 + 0.3 * sw, 0.2);
            d.bowl.position.copy(toW(K, _p.set(0, 1.5 + 0.35 * sw, 0.42 + 0.3 * sw), _p2)); d.bowl.rotation.set(0, K.G.rotation.y, 0); d.bowl.rotateX(0.75 * sw);
          }
          for (let k = gr; k < d.salt.length; k++) d.salt[k].visible = false;
          const t0 = tA + 0.42, out = t >= t0;
          d.bits.forEach((m) => { m.visible = !out; });
          d.fly.forEach((m, k) => {
            const v = (t - t0 - k * 0.05) / 0.9; m.visible = out && v < 1.9;
            if (!m.visible) return;
            const w = clamp(v, 0, 1), S0 = toW(K, _p.set(0, 1.95, 0.8), _p2), yE = fl(H[0], H[1]) + 0.6 + 2.95;
            const dx = ((k * 7) % 5 - 2) * 0.32, dz = ((k * 3) % 4 - 1.5) * 0.34;
            m.position.set(lerp(S0.x, FP[0] + dx, w), lerp(S0.y, yE, w) + Math.sin(w * Math.PI) * 1.9, lerp(S0.z, FP[1] + dz, w)); m.rotation.set(w * 5 + k, w * 3, 0);
          });
        } else if (d.saltK.G.visible) { d.saltK.G.visible = d.saltBox.visible = false; for (const m of d.salt) m.visible = false; }
        if (!on && (d.fly[0].visible || !d.bits[0].visible)) { d.fly.forEach((m) => { m.visible = false; }); d.bits.forEach((m) => { m.visible = true; }); }
        const su = c && c.emu0 > 0 ? (t - (c.emu0 + 7.3 + SALT_P)) / 4 : -1;
        if (su > 0 && su < 1) { const FP = altP(61.6, 3.0); d.smoke.set(su, FP[0], F + 9 + 3.0, FP[1], 6); d.smokeOn = true; } else if (d.smokeOn) { d.smoke.set(2, 0, 0, 0, 1); d.smokeOn = false; }
      }
      // the Levites: on the duchan through the groups
      d.lev.visible = !!c && t < T.wash0;
      // the washing: the water over the court and away
      // AZARA_WASH_502: 0 .. 0.5 the water comes up at the amah's mouth (by the shitin) and spreads over the floor; 0.5 the hole is opened;
      // 0.55 .. 1 all draws back to the south wall's foot, where the amah leaves the court, and goes out
      // AMAH_OPEN_702 (יוני, 28.12.2026: ״שיראו שפותחים את אמת המים״): המים פושטים מפי האמה שליד השיתין על פני הדם העומד (הנקב פקוק), ומתערבים בו; הכהן שולף את הפקק מן הנקב
      // שבכותל הדרומי, והכול יוצא: תחילה הגובה יורד, ואחר כך מה שנשאר על הרצפה נמשך אל הנקב. w - שניות מתחילת הרחיצה
      const AT = d.amah.T, w = t - T.wash0, wOn = w > 0 && w < AT.end, wSp = clamp((w - AT.sp0) / (AT.sp1 - AT.sp0), 0, 1), wLv = 1 - sm((w - AT.dr0) / (AT.dr1 - 2.4 - AT.dr0)), wDr = clamp((w - (AT.dr1 - 4.4)) / 4.4, 0, 1);
      { d.water.visible = wOn && wSp > 0;
        if (d.water.visible) {
          const AP = SH.altarPlace, dz = AP && AP.dz && typeof AP.dz[AP.current] === "number" ? AP.dz[AP.current] : 12.5;
          // AMAH_COURT_800: ״המים פושטין והולכין על גדותיה״ (רש״י פסחים סד.) - מן התעלה עצמה, לכל אורכה (עד כאן מפי האמה שליד השיתין), ובסוף הם נמשכים אליה ואל הנקב
          const AQ8 = tm_amahPlan, CH8 = []; for (let x = 4; x < AQ8.X; x += 7) CH8.push([x, AQ8.Z, 0.7 + 0.3 * Math.sin(x)]); for (const z of [AQ8.Z, 62, 65]) CH8.push([AQ8.X, z, 1]); void dz;
          const cv = d.washCv, c = cv.getContext("2d"), W2 = cv.width, H2 = cv.height, px = (x) => (x - 12) / 64 * W2, py = (z) => (z + 56) / 123.4 * H2, sc = W2 / 64;
          // שפת המים אינה עיגול: לשונות שמקדימות ומפגרות, ושוליים רכים
          const blob = (x, z, R, wob) => { for (const [k, a] of [[1.0, 0.3], [0.975, 0.45], [0.95, 0.65], [0.925, 1]]) { c.globalAlpha = a; c.beginPath(); for (let i = 0; i <= 60; i++) { const b = i / 60 * Math.PI * 2, q = R * k * (1 + wob * (0.55 * Math.sin(b * 3 + 1.1) + 0.4 * Math.sin(b * 7 + 0.4 + w * 0.15) + 0.28 * Math.sin(b * 13 + 2.2))); const X = px(x) + Math.cos(b) * q * sc, Y = py(z) + Math.sin(b) * q * sc; if (i) c.lineTo(X, Y); else c.moveTo(X, Y); } c.fill(); } c.globalAlpha = 1; };
          c.globalCompositeOperation = "source-over"; c.fillStyle = "#000"; c.fillRect(0, 0, W2, H2); c.fillStyle = "#fff";
          const R8 = wDr <= 0 ? 0.6 + 134 * Math.pow(wSp, 1.45) : Math.max(0.3, 134 * (1 - sm(wDr)));
          for (const q of R8 > 22 ? [CH8[0], CH8[3], CH8[CH8.length - 1]] : CH8) blob(q[0], q[1], R8 * (0.9 + 0.1 * q[2]), 0.13);
          d.washTx.needsUpdate = true;
          // the water over the blood mixes with it: from clear blue to a reddish brown as it covers the floor; so it goes out by the hole, clearer to its end
          const mix = sm(wSp), end = 1 - wLv, m = d.water.material; m.opacity = lerp(lerp(0.72, 0.94, mix), 0.62, end); m.roughness = lerp(0.34, 0.85, end);
          m.color.setRGB(lerp(lerp(0.3, 0.2, mix), 0.3, end), lerp(lerp(0.46, 0.022, mix), 0.1, end), lerp(lerp(0.58, 0.02, mix), 0.09, end));
        }
      }
      // PESACH_BLOOD_488: the blood over the floor - in the third group (the user, 18:19: "הדם, צריך להיות רק לאחר הכת השלישית (רק אז היו כמויות
      // של דם)"), from its blood to its going out, to 0.9; the washing takes it away
      if (d.flood) {
        // BLOOD_THREE_702 (דיווח: ״זה אמור להתחיל כבר בכת ראשונה ולעלות בהדרגה״; יוני, 27.12.2026, 46: ״ב״ - מעט בשתי הכתות הראשונות, ומלא בשלישית): אחרי הראשונה שכבה דקה, אחרי השנייה
        // מעט יותר, ובשלישית - עד הארכובות. (הוראתו הקודמת, 8.12: רק בכת השלישית.) השיעור בכל כת - בחירת מודל
        const c0 = C[0], c1 = C[1], c2 = C[2], upC = (q) => clamp((t - q.slay - RCV) / Math.max(1, q.exit0 - q.slay - RCV), 0, 1), up = c0 ? 0.055 * upC(c0) + 0.095 * upC(c1) + 0.85 * upC(c2) : 0, down = w >= AT.sp1 ? 1 : 0;   // AZARA_WASH_502: the blood stays until the water is over it, and goes with it (mixed in it - its colour)
        const lv = (BLOOD_D * up + 0.07 * sm(wSp)) * (w > 0 ? wLv : 1);   // AMAH_OPEN_702: גובה הנוזל העומד - הדם, ואחר כך הדם והמים, עד שהפקק נשלף
        if (d.water.visible) d.water.position.y = F + Math.max(0.035, lv + 0.025);   // AZARA_WASH_502: over the blood
        d.amah.at(w, lv, true);
        d.flood.visible = !!c0 && lv > 0.02 && !down;
        if (d.flood.visible) {
          d.flood.position.y = F + lv;
          { const u0 = upC(c0), u1 = upC(c1), u2 = upC(c2), R = 0.5 + 3.5 * u0 + 7 * u1 + 49 * sm(u2 / 0.5), h = 0.24 + 0.2 * u0 + 0.22 * u1 + 0.35 * sm(u2 / 0.35); if (d.cover) d.cover(u2 > 0.5 ? 60 : R, u2 > 0.35 ? 1 : h);
            d.flood.material.opacity = lerp(0.82, 0.97, clamp(lv / 0.3, 0, 1)); }   // BLOOD_THREE_702: כמה מן הרצפה מכוסה, וכמה הדם אטום
          const m = d.flood.material;   // it flows: the streaks one way, the ripples another, and the ripples' strength breathes
          if (m.map) m.map.offset.set(t * 0.011, t * 0.004);
          if (m.normalMap) { m.normalMap.offset.set(-t * 0.021, t * 0.013); const k = 0.26 + 0.08 * Math.sin(t * 1.3); m.normalScale.set(k, k); }
        }
        // the ripples: by the time alone (a seek shows the same) - each figure its own phase; one walking leaves them behind him
        let ri2 = 0;
        if (d.flood.visible && d.rings) {
          const figs = [];
          for (const R of d.rows) for (const K of R.P) figs.push(K);
          for (const o of d.own) figs.push(o.K);
          if (d.emu) figs.push(d.emu);
          const yS = F + lv + 0.012;
          figs.forEach((K, fi) => {
            if (!K.G.visible || !K.st) return;
            const x = K.G.position.x, z = K.G.position.z;
            if (Math.abs(x - 43.75) > 32 || Math.abs(z) > 66) return;
            const lp = K._rp, mv = lp && lp.t < t && t - lp.t < 0.3 ? Math.hypot(x - lp.x, z - lp.z) / (t - lp.t) : 0, vx = mv > 0.2 ? (x - lp.x) / (t - lp.t) : 0, vz = mv > 0.2 ? (z - lp.z) / (t - lp.t) : 0;
            K._rp = { x, z, t };
            const per = mv > 0.2 ? 0.42 : 1.7, life = mv > 0.2 ? 1.1 : 1.5, off = (fi * 0.618) % 1 * per;
            for (let j = 0; ; j++) {
              const age = ((t - off) % per + per) % per + j * per;
              if (age >= life || ri2 >= d.rings.length) break;
              const m = d.rings[ri2++], u = age / life, r = 0.22 + 0.55 * u;
              m.visible = true; m.position.set(x - vx * age, yS, z - vz * age); m.scale.set(r, 1, r); m.material.opacity = 0.42 * clamp(lv / 0.25, 0.12, 1) * (1 - u) * (1 - u);
            }
          });
        }
        if (d.rings) for (let k = ri2; k < d.rings.length; k++) d.rings[k].visible = false;
      }
      // CUP_702: רבי יהודה - אחרי הכת השלישית כהן ממלא כוס מן הדם שעל הרצפה, הולך אל המזבח, וזורק זריקה אחת
      {
        const K = d.cupK, on = SH.pesachCup.mode === "yehuda" && t >= T.cup0 && t < T.cup1; K.G.visible = d.cup.visible = on;
        if (on) {
          const e = t - T.cup0, x = 52.1, zA = altarN(), w1 = sm(e / 1.3), w2 = sm((e - 4.0) / 0.9), w3 = sm((e - 6.6) / 1.4), z = lerp(lerp(lerp(zA - 7.0, zA - 3.4, w1), zA - 0.8, w2), zA - 5.6, w3);
          const mv = e < 1.3 || (e > 4.0 && e < 4.9) || e > 6.6, lvN = d.flood && d.flood.visible ? d.flood.position.y : F, dip = sm((e - 1.5) / 0.8) * (1 - sm((e - 2.9) / 0.9));
          stand(K, x, z, e > 6.7 ? Math.PI : 0, 0); if (mv) K.G.position.y += Math.abs(Math.sin(t * 9)) * 0.03;
          const swg = sm((e - 5.1) / 0.32) * (1 - sm((e - 5.75) / 0.6)), lift = sm((e - 4.5) / 0.5) * (1 - sm((e - 5.9) / 0.6));
          const rest = _c1.set(-0.12, 1.5, 0.42); rest.lerp(_c2.set(-0.08, 1.98, 0.3), lift); rest.lerp(_c2.set(-0.08, 2.18, 0.68), swg);
          const hw = toW(K, rest, _p), low = _p2.set(x - 0.12, lvN + 0.06 + 0.12 * (1 - sm((e - 2.1) / 0.35)), z + 0.72); hw.lerp(low, dip);
          const HW = _t.copy(hw); if (dip > 0.01) stoopFor(K, [[-1, HW]], dip);
          armTo(K.arms[-1], toL(K, HW, _l), Q_CUP[-1], "grip", POLE_HOLD[-1]); handFree(K, 1); K.hold = "cup";
          const cq = d.cup; cq.position.copy(HW).add(_t2.set(0, 0.07, 0)); cq.rotation.set(1.25 * swg + 0.55 * dip * (1 - sm((e - 2.4) / 0.4)), K.st.yaw, 0, "YXZ"); cq.userData.blood.visible = e > 2.3 && e < 5.35;
          if (e > 5.28 && e < 6.2 && d.pd) d.pd.arc(_c3.copy(cq.position), _w.set(x + 0.1, F + 1.6, zA + 0.95), clamp((e - 5.28) / 0.8, 0, 1), { n: 18, r: 0.026, h: 0.3 });
        }
      }
      if (d.pd) d.pd.end();
      // PESACH_ROAST_488: the roasting - the lamb in the oven from the start, browning; the switch: the shanks and the entrails on the spit
      // over its mouth (R. Akiva) or inside it (R. Yossi HaGlili - not seen)
      {
        const R = d.roast, on = t >= T.roast0 - 1.5 && t < T.end + 0.5;
        R.g.visible = on; R.man.G.visible = false;
        if (on) {
          const [rx, rz] = ROAST_AT(), y = roastY();
          R.g.position.set(rx, y, rz);
          const u = clamp((t - T.roast0) / (T.roast1 - T.roast0), 0, 1);
          R.meat.color.setRGB(lerp(1, 0.62, u), lerp(1, 0.42, u), lerp(1, 0.3, u));
          R.out.visible = SH.pesachRoast.mode !== "yossi";
          R.light.intensity = 2.6 + 0.6 * Math.sin(t * 13) * Math.sin(t * 7.3);
          R.flames.forEach((f, k) => { f.scale.set(1, 0.75 + 0.35 * Math.abs(Math.sin(t * (6 + k) + k)), 1); });
          putK(R.man, rx - 1.55, rz + 0.55, Math.atan2(1.55, -0.55), false, t); R.man.G.position.y = y; R.man.st.y = y;
          R.man.L.rotation.x = 0.12; R.man.st.lean = 0.12;
          for (const sd of [1, -1]) armTo(R.man.arms[sd], hangW(R.man.arms[sd]), null, "rest", POLE_HANG[sd]);
          R.man.hold = null;
        }
      }
    };
    // the lamb carried in the owner's arms (lying across them, before his chest), and on his back in its skin (across his shoulders)
    const handsCarry = (K) => { for (const sd of [1, -1]) armTo(K.arms[sd], _l.set(sd * 0.24, 1.58, 0.52), Q_UP[sd], "flat", POLE_HOLD[sd]); K.hold = null; };
    const carryOn = (m, K) => { const P = toW(K, _p.set(0, 1.46, 0.56), _p2); m.position.copy(P); m.rotation.set(0, K.st.yaw + Math.PI / 2, 0); m.scale.setScalar(0.92); };
    // BACK_HANG_603: ״ומפשילו לאחוריו״ - תלוי מאחורי הכתף לאורך הגב, הראש למטה (במקום שוכב לרוחב הכתפיים, בגובה הראש)
    // (גוף הטלה ארוך בציר z, ראשו ב־z+, גבו ב־y+; הדמות גבוהה 3.15, גבה ב־z -0.22): מסובבים בחצי סיבוב, ואז ברבע סביב x - הראש למטה,
    // הגב המופשט כלפי חוץ והעור כלפי האיש; ראש הטלה למטה וזנבו על הכתף
    const backOn = (m, K) => { const P = toW(K, _p.set(0, 1.9, -0.5), _p2); m.position.copy(P); m.rotation.set(0, 0, 0); m.rotateY(K.st.yaw + Math.PI); m.rotateX(Math.PI / 2 - 0.08); m.scale.setScalar(0.9); };
    // PESACH_SHECHITA_488: the throat of company i's bound lamb (house numbers); "שחט ישראל" (5:6) - the owner, east of its neck, facing
    // west: he binds it, the left hand on its head, the right plucks the wool from the place and throws it aside, then the knife across the
    // throat (lying on its side, the throat's breadth is up and down); he stands up as the blood runs. His place and his hands - model choices
    const _th = new Vector3(), _hr = new Vector3(), _hl = new Vector3();
    const _kr = new Vector3(), _kh = new Vector3(), _kx7 = new Vector3(), _kz7 = new Vector3(), _km7 = new Matrix4();   // KNIFE_THROAT_701
    const _sbP = new Vector3();
    // the owner lifts its front by the head from a little before the cut, until the blood is received (the throat over the bowl; until the
    // bowl, held in the priest's hands, can be under it) - turned about its middle, raised so that its hind part stays on the floor
    const LIFT_A = 0, LIFT_Y = 0;   // (lifted, it looked sitting up - the lamb stays on the floor, and the men go down to it)
    const LIFT = (i, t, c) => { const dt = i * 0.4; return sm(clamp((t - (c.cut0 + dt - 0.9)) / 0.7, 0, 1)) * (1 - sm(clamp((t - (c.slay + dt + RCV * 0.7)) / 0.8, 0, 1))); };
    const throatAt = (i, out, t) => {
      const [lx2, lz] = LAMB_P(i), T0 = D.throatL, c = curC(t), a = c ? LIFT(i, t, c) : 0, ca = Math.cos(LIFT_A * a), sa = Math.sin(LIFT_A * a);
      // rotation about x by -LIFT_A*a: y' = y cos + z sin, z' = -y sin + z cos
      return out.set(lx2 + T0.x, fl(lx2, lz) + LIFT_Y * a + T0.y * ca + T0.z * sa, lz - T0.y * sa + T0.z * ca);
    };
    const ownerSlay = (K, i, t, c) => {
      const dt = i * 0.4, th = throatAt(i, _th, t), b0 = c.bind + dt, p0 = c.pluck0 + dt, p1 = c.pluck1 + dt, k0 = c.cut0 + dt, sl = c.slay + dt;
      { const w = sm(clamp((t - b0 + 0.8) / 0.5, 0, 1)), W = OWN_WAY(i)[0]; putK(K, lerp(W[0], th.x + 0.8, w), lerp(W[1], th.z - 0.15, w), -Math.PI / 2 * w, false, t); }   // (פונה אל הטלה בהדרגה)
      const bend = sm(clamp((t - (b0 - 0.8)) / 0.6, 0, 1)) * (1 - sm(clamp((t - sl - 0.2) / 0.6, 0, 1)));
      const kn = D.knives[i], tf = D.tufts[i], shab = SH.pesachDay.mode === "shabbat";
      if (t < p0 || (shab && t < k0)) {   // binding it, the hands at its legs and its neck
        _hr.set(th.x - 0.25, th.y - 0.05, th.z - 0.45); _hl.set(th.x - 0.1, th.y + 0.02, th.z + 0.25);
      } else if (t < k0) {   // the wool plucked: the left hand on the head, the right at the throat and out
        const w = ((t - p0) * 1.6) % 1, out = Math.sin(w * Math.PI);
        _hl.set(th.x + 0.02, th.y + 0.06, th.z + 0.3);
        _hr.set(th.x + 0.05 + out * 0.3, th.y + 0.03 + out * 0.2, th.z - 0.03);
        // (FABLE_SCAN_500 F14: the plucked wool is not shown thrown aside - Bechorot 3:3 "ובלבד שלא יזיזנו ממקומו"; asked of the user)
      } else {   // the knife across the throat
        const u = sm(clamp((t - k0) / (sl - k0), 0, 1)), up = 1 - sm(clamp((t - sl) / 0.7, 0, 1));
        _hl.set(th.x + 0.02, th.y + 0.06, th.z + 0.3);
        // KNIFE_THROAT_701 (דיווח משתמש, 23.12.2026, על העולה והחטאת: ״הבעלים שוחט מהעורף״ - וכך היה גם כאן): הלהב יורד מעל הצוואר אל צד הגרון (מערב, ומעט
        // דרום), נוגע בו מבחוץ, והחוד פונה אל הצוואר; הידית למעלה, בצד השוחט. כמו בעולה (55-tamid.js, onThroat)
        const ca7 = Math.cos(0.7), sa7 = Math.sin(0.7), lf = 1 - up, saw = t < sl ? Math.sin((t - k0) * 9) * 0.06 : 0, r7 = 0.162 - 0.055 * u * up + 0.3 * lf;
        _kr.set(-0.614 * ca7, sa7, 0.789 * ca7); _kh.set(0.614 * sa7, ca7, -0.789 * sa7);   // (מן הצוואר החוצה; ואל הידית)
        _hr.set(th.x + 0.15 * 0.614, th.y + 0.12 * lf, th.z - 0.15 * 0.789).addScaledVector(_kr, r7).addScaledVector(_kh, 0.2 + saw);
        kn.visible = true; kn.position.copy(_hr);
        _kx7.copy(_kh).negate(); _kz7.crossVectors(_kx7, _kr); kn.quaternion.setFromRotationMatrix(_km7.makeBasis(_kx7, _kr, _kz7));
      }
      stoopFor(K, [[1, _hl], [-1, _hr]], bend);   // STAND_BENT_700: עומד וכפוף אל הטלה, ככל ששתי ידיו צריכות (עד כאן ״כרע״)
      armTo(K.arms[1], toL(K, _hl, _l), Q_WORK[1], "flat", POLE_HOLD[1]);
      armTo(K.arms[-1], toL(K, _hr, _l2), Q_WORK[-1], "flat", POLE_HOLD[-1]);
      K.hold = "slay";
    };
    // ---- the captions and the eye (the walk shows the keys where the courts are shown, 50-heichal.js)
    const caps = () => {
      const sh = SH.pesachDay.mode === "shabbat", pour = SH.pesachBlood.mode === "shefika";
      const c0 = C[0], thr0 = c0.slay + RCV + (NP - 1) * SW;
      const L = [
        [0, "ערב פסח. ״בערבי פסחים נשחט (התמיד) בשבע ומחצה וקרב בשמונה ומחצה... והפסח אחריו״ (פסחים ה, א). השעות — בחירת מודל"],
        [c0.t0, "״הפסח נשחט בשלש כתות... נכנסה כת הראשונה, נתמלאת העזרה, נעלו דלתות העזרה. תקעו, הריעו ותקעו״ (פסחים ה, ה)"],
        // SCAN_702 (B-034): שש כתוביות בעשר שניות - זו של השורות הוצגה עשירית שנייה ולא נראתה כלל, וזו של ההלל פחות משנייה. השורות - עכשיו כשהמבט הולך לאורך השורה והבזיכים בידיהם;
        // ההלל (ה, ז) - בכת השנייה, שבה יש זמן והלויים שעל הדוכן נראים. לשון הגמרא והרמ״א על הצמר, במלואה - בכרטיס
        [c0.lock + 0.4, "בהדגמה — הפסח נעקד כתמיד: ״לא היו כופתין את הטלה, אלא מעקדין אותו״ (תמיד ד, א); ברטנורא: ״היד עם הרגל, כעקדת יצחק״"],
        ...(sh ? [] : [[c0.pluck0, "לפני השחיטה תולשים את הצמר המסובך שבצוואר, ״שלא יבא לידי חלדה״ (רמ״א, יורה דעה כד, ח)"], [c0.pluck0 + 1.6, "ובקדשים: ״עושה מקום בקופיץ מכאן ומכאן ותולש השער, ובלבד שלא יזיזנו ממקומו״ (בכורות ג, ג)"]]),
        [c0.cut0, "״שחט ישראל וקבל הכהן״ (ה, ו) — הבעלים שוחט, והכהן שבראש השורה מקבל את הדם בבזיך"],
        [c0.slay + RCV + 0.2, "״נותנו לחברו וחברו לחברו, ומקבל את המלא ומחזיר את הריקן״ (ה, ו) — מקבל את המלא תחילה, ואחר כך מחזיר את הריקן"],
        [c0.slay + RCV + 4.9, "״הכהנים עומדים שורות שורות, ובידיהם בזיכי כסף ובזיכי זהב... ולא היו לבזיכין שולים, שמא יניחום ויקרש הדם״ (ה, ה); ברטנורא: ״רחבים היו מלמעלה ותחתיהם חדים״"],
        [c0.slay + RCV + SW * 5.9, "שורה של בזיכי זהב: ״שורה שכלה כסף כסף, ושורה שכלה זהב זהב. לא היו מערבין״ (ה, ה)"],   // GOLD_ROW_501: (the eye on the gold row - keys, mid2)
        [thr0 - 1.2, pour ? "הרמב״ם: ״שופכו שפיכה אחת כנגד היסוד״ (קרבן פסח א, יד); רש״י (פסחים סד:): ״בשפיכה — בנחת מקריב הכלי לכותל המזבח״" : "״כהן הקרוב אצל המזבח זורקו זריקה אחת כנגד היסוד״ (ה, ו) — ״מאן תנא פסח בזריקה? אמר רב חסדא: רבי יוסי הגלילי היא״ (פסחים סד:); רש״י: ״למרחוק״"],
        [c0.hang0 + 0.3, "״כיצד תולין ומפשיטין? אנקליות של ברזל היו קבועים בכתלים ובעמודים, שבהן תולין ומפשיטין״ (ה, ט); ברטנורא: ״ובעמודים — שהיו קבועין בבית המטבחיים בעזרה עמודים קטנים נקראים ננסים״"],
        [c0.hang0 + OWN.walk1, "״לא היה שובר בו את הרגל, אלא נוקבו מתוך ערכובו ותולה בו. היה מפשיט ויורד עד שהוא מגיע לחזה״ (תמיד ד, ב); ובפסח — ברטנורא: ״ותולה אותו בגידי ארכובותיו״ (פסחים ה, ט)"],
        [c0.hang0 + OWN.hang1 + 3.5, "״וכל מי שאין לו מקום לתלות ולהפשיט, מקלות דקים חלקים היו שם, ומניח על כתפו ועל כתף חברו, ותולה ומפשיט״ (ה, ט) — וכן בשבת: ״ואין הלכה כרבי אליעזר, שמותר לטלטל אותן המקלות, דאין שבות במקדש״ (ברטנורא)"],
        [c0.emu0 + 0.3, "״קרעו והוציא אמוריו, נתנו במגיס והקטירן על גבי המזבח״ (ה, י) — ברטנורא: ״במגיס — בקערה״"],   // (לשון הרמב״ם - בכתובית הבאה; עד כאן בשתיהן)
        [c0.emu0 + 3.2, "״ומוציא את האימורין ונותנן בכלי ומולחן ומקטירן הכהן על גבי המזבח״ (רמב״ם, קרבן פסח א, יד) — המליחה על הכבש: ״על גבי הכבש, ששם מולחים את האברים״ (מנחות כא:)"],   // PESACH_SALT_702
        [c0.exit0 - 1.5, "״יצתה כת ראשונה וכו׳. תנא: כל אחד ואחד נותן פסחו בעורו, ומפשיל לאחוריו. אמר רב עיליש: טייעות״ (פסחים סה:)"],
        [c0.exit0 + 2.5, sh ? "בשבת: ״יצתה כת הראשונה וישבה לה בהר הבית״ (פסחים סד:) — ברטנורא: ״בשבת קאמר, שאין יכולין להוליך פסחיהן״" : "״יצתה כת ראשונה, ונכנסה כת שניה״ (פסחים סד.); השל״ה: ״גמרו להקריב, פותחין העזרה. יצאה כת א׳, נכנס כת ב׳, נועלין דלתות העזרה״; ובחול — המאירי: ״תיכף שהיה ענין ההקרבה נעשה היו יוצאין וצולין את פסחיהם״"],
        [C[1].lock + 0.4, "״כמעשה הראשונה כך מעשה השניה והשלישית״ (ה, ז)"],
        [C[1].lock + 3.4, "״קראו את ההלל. אם גמרו — שנו, ואם שנו — שלשו, אף על פי שלא שלשו מימיהם״ (ה, ז); הרמב״ם: ״וכל זמן שהן שוחטין ומקריבין קוראים הלויים את ההלל... על כל קריאה וקריאה תוקעין שלש תקיעות בחצוצרות, תקיעה תרועה ותקיעה״ (א, יא—יב)"],
        [C[2].slay + 2, "״למה פוקקין את העזרה? אמרו לו: שבח הוא לבני אהרן שילכו עד ארכובותיהם בדם״ (פסחים סה:) — רש״י: ״את נקב חומת העזרה, שהדמים המתערבין באמה יוצאים בו לחוץ, והיו פוקקין אותו בכל ערבי פסחים״"],
        [C[2].slay + 8.5, "״בהולכת אברים לכבש ובהולכת דם, מיהא היכי אזלי? דמסגי אאיצטבי״ (פסחים סה:) — רש״י (זבחים לה.): ״איצטבאות גבוהין היו שם בנין אבנים, ואינן חוצצין, דמן הרצפה הן״. גובה הדם וקצב עלייתו — בחירת מודל"],
        [C[1].exit0, sh ? "בשבת: ״שניה בחיל״ (פסחים סד:) — ברטנורא: ״בחיל — בין הסורג לחומת העזרה של נשים״" : "״יצתה שניה, נכנסה שלישית״ (ה, ז) — פותחין את העזרה, ונועלין אחר הנכנסים; וכל כת יוצאת ופסחה על גבה"],
        [C[2].lock + 0.4, "״רבי יהודה אומר: מימיהם של כת שלישית לא הגיעו לאהבתי כי ישמע ה׳, מפני שעמה מועטין״ (ה, ז)"],
        [C[2].exit0, sh ? "בשבת: ״והשלישית במקומה עומדת״ (פסחים סד:); הרמב״ם: ״והשלישית עומדין במקומן בעזרה, ושוהים הכל עד מוצאי שבת״ (א, יז)" : "״יצאת שלישית״ — ופסחה על גבה, וצולין את פסחיהם (המאירי)"],
        ...(SH.pesachCup.mode === "yehuda" ? [[T.cup0, "״רבי יהודה אומר, כוס היה ממלא מדם התערבות, זרקו זריקה אחת על גבי המזבח״ (ה, ח); רש״י: ״המוטל על הרצפה״ — ״שאם ישפך דמו של אחד מהן, נמצא זה מכשירו״ (פסחים סה.)"], [T.cup0 + 5.6, "״ולא הודו לו חכמים״ (ה, ח)"]] : []),
        [T.wash0, sh ? "״ורוחצין את העזרה בשבת, שאין אסור שבות במקדש״ (רמב״ם קרבן פסח א, טז); במשנה: ״אלא שהכהנים מדיחים את העזרה שלא ברצון חכמים״ (ה, ח)" : "״שלמה כת שלישית ויצאת — רוחצים את העזרה״ (רמב״ם קרבן פסח א, טו)"],
        // AZARA_WASH_502: how they washed it - Rashi, Pesachim 64a (2162:3014), word for word
        [T.wash0 + 1.6, "״שאמת המים מהלכת בעזרה וכשהן רוצין להדיח העזרה פוקקין את נקב יציאתה והמים פושטין והולכין על גדותיה ומדיחין את כל העזרה״ (רש״י פסחים סד.)"],
        [T.wash0 + 6.2, "הנקב פקוק: ״את נקב חומת העזרה שהדמים המתערבין באמה יוצאים בו לחוץ, והיו פוקקין אותו בכל ערבי פסחים״ (רש״י פסחים סה:)"],
        [T.wash0 + 9.2, "״ואחר כך פותחין הנקב והמים יוצאים״ (רש״י פסחים סד.) — הכהן שולף את הפקק. מקום הנקב, הפקק והחבל — בחירת מודל"],
        [T.roast0 - 1.2, (sh ? "״חשכה — יצאו וצלו את פסחיהן״ (ה, י) — ברטנורא: ״שאין צליית הפסח דוחה את השבת״. " : "") + "״כיצד צולין את הפסח? מביאין שפוד של רמון, תוחבו מתוך פיו עד בית נקובתו״ (פסחים ז, א); ברטנורא: ״ולא שאר עצים, דמפקי מיא... ובשפוד של מתכת לא... דחם מקצתו חם כולו״"],
        [T.roast0 + 4.5, SH.pesachRoast.mode === "yossi" ? "״ונותן את כרעיו ואת בני מעיו לתוכו, דברי רבי יוסי הגלילי״ (ז, א)" : "״רבי עקיבא אומר, כמין בשול הוא זה, אלא תולין חוצה לו״ (ז, א); ברטנורא: ״תוחבן בשפוד למעלה מפיו של טלה. והלכה כרבי עקיבא״"],
        [T.roast0 + 9, "הרמב״ם (קרבן פסח ח, י): ״תוחבו מתוך פיו עד בית נקובתו בשפוד של עץ ותולהו לתוך התנור והאש למטה... ושפוד של רמון היו בוררין לצליתו כדי שלא יזרק את מימיו ויבשלהו״"],
        [T.roast0 + 13.5, "״נגע בחרסו של תנור, יקלוף את מקומו״ (ז, ב) — הרמב״ם: ״מפני שהוא צלי החרס״ (ח, יא). לכן הוא תלוי באמצע התנור, רחוק מדפנותיו"],
        [T.end0, "מספר האנשים, השורות, מקומות העמידה, הבעלים שתולים ומפשיטים, צורת התנור, הווים שבו, מקום הצלייה והשעות — בחירת מודל"]
      ];
      return L.sort((a, b) => a[0] - b[0]);
    };
    const keys = () => {
      const c0 = C[0], c1 = C[1], c2 = C[2], thr0 = c0.slay + RCV + (NP - 1) * SW;
      // PESACH_SLOW_488: the eye close to the hands - along the second row (silver, x 48) from its east, at its head; then down it after the
      // bowl; the altar's end for the throw; the pillars for the hanging and the flaying; the sticks; the going out at the gate
      const wide = [[118, 64, 52], [44, 16, -8]], gate = [[70, 30, 24], [86, 16, 0]];
      const hx = ROWS[1].x, zH = Z_HEAD, zE = Z_END;   // PESACH_ROWS_701: השורה השנייה במקומה החדש (48 עד עכשיו)
      const head = [[hx + 4.0, F + 4.1, zH + 1.4], [hx + 0.2, F + 1.6, zH - 0.7]];
      const L1 = LAMB_P(1), T1 = [L1[0] + D.throatL.x, L1[1] + D.throatL.z];   // RING_NECK_501: the second row's lamb by its ring - the neck in it, the cut and the bowl
      // SCAN_702 (A-025): מדרום־מערב ומעט למעלה - השוחט הכפוף, הטלה שבטבעת, הכהן שבא לקבל, ובני החבורה עומדים מאחוריהם (עד כאן מלמעלה ומקרוב, מעל גבו: לא היה ברור מי עושה מה)
      const near = [[T1[0] - 3.5, F + 4.8, T1[1] + 3.4], [T1[0] + 0.15, F + 0.55, T1[1] - 0.2]];   // (FABLE_SCAN_500 F15: higher - over the company's heads, not beside them)   // PESACH_SHECHITA_488: the second row's lamb, bound, close
      const mid1 = [[hx + 3.8, F + 4.0, rowZ(5) + 1.4], [hx + 0.3, F + 1.8, rowZ(6)]];
      // GOLD_ROW_501 (יוני, 9.12.2026: ״למה תוך כדי ההדגמה של הספלים לא רואים את הספלי זהב?... אולי צריך לעשות שורה-שורה״): המבט
      // עובר משורה של כסף (x 48) לשורה של זהב (x 56), מצד מערב שלה (בין השורות) - ״שורה שכלה כסף כסף, ושורה שכלה זהב זהב״
      const gx = ROWS.find((r) => r.metal === "gold").x;
      const mid2 = [[gx - 2.3, F + 5.0, rowZ(2) + 1.7], [gx - 0.1, F + 1.6, rowZ(3)]];   // (higher: over the tables by the rows)
      const altarEnd = [[hx + 4.6, F + 4.2, zE - 3.2], [hx - 0.2, F + 1.7, zE + 1.4]];
      // YOSE_24_603: המבטים אל המזבח ואל הננסין הולכים אחריהם (לרבי יוסי - המזבח 25 אמות צפונה, ובית המטבחים שש)
      const aZ = altarN() + 7, sZ = SH.slaughterZ || 0;
      const altarWide = [[68, 23, -18 + aZ], [51, 17.5, -9 + aZ]];
      const h7 = hookAt(1), hooks = [[h7[0] + 4.0, F + 2.9, h7[2] + 1.75], [h7[0] + 0.05, F + 1.5, h7[2] + 0.42]], hooksWide = [[62, 24, -38 + sZ], [52, 17.5, -51 + sZ]];
      const sticks = [[64.5, F + 3.6, -46.5], [66.5, F + 1.9, -52]];
      const ex = [[64, 30, -38], [86, 16, -4]], turn1 = [[72, 33, -30], [77, 16, 6]], turn2 = [[82, 38, -12], [56, 16, 5]];   // SCAN_702 (A-028): turn1, turn2 - מן השער אל המבט הרחב העין מסתובבת דרך דרום, ומה שהיא רואה תמיד לפניה (עד כאן הביטה לרגע ישר למטה)
      return [
        [0, ...wide], [3.5, ...wide],
        [c0.t0 + 0.8, ...gate], [c0.lock - 0.6, ...gate],
        [c0.lock + 0.6, ...wide],
        [c0.bind - 0.2, ...near], [c0.slay + 1.6, ...near],
        [c0.slay + 2.6, ...head], [c0.slay + RCV + SW * 1.2, ...head],
        [c0.slay + RCV + SW * 3.2, ...mid1], [c0.slay + RCV + SW * 4.6, ...mid1],
        [c0.slay + RCV + SW * 6.2, ...mid2], [c0.slay + RCV + SW * 7.4, ...mid2],
        // ALTAR_CUT_702 (C-049 א): חיתוך אל סוף השורה (עד כאן העין ירדה דרך האיצטבאות, ושתי שניות נראו הן לבדן)
        [thr0 - 1.26, ...mid2], [thr0 - 1.2, ...altarEnd], [thr0 + THR + 0.6, ...altarEnd], [thr0 + THR + 2.2, ...altarWide], [c0.hang0 + 0.2, ...altarWide],
        [c0.hang0 + 2.0, ...hooksWide], [c0.hang0 + OWN.walk1 - 0.4, ...hooksWide],
        [c0.hang0 + OWN.walk1 + 0.6, ...hooks], [c0.hang0 + OWN.hang1 + 3.2, ...hooks],
        [c0.hang0 + OWN.hang1 + 4.2, ...sticks], [c0.hang0 + OWN.flay1 - 0.6, ...sticks],
        // RAMP_THROW_701: עולה עם הכהן אל ראש הכבש - הזורק, הרווח והמערכה מן הצד
        ...(() => { const e1 = altP(71.6, 11.6), l1 = altP(61.3, 8.2), e0 = altP(80, 24), l0 = altP(58.5, 30); return [[c0.emu0 + 1.6, [e0[0], 31, e0[1]], [l0[0], 20, l0[1]]], [c0.emu0 + 2.6, [e0[0], 31, e0[1]], [l0[0], 20.5, l0[1] - 2]],
          ...(() => { const sp = altP(58.0, 30), yS = fl(sp[0], sp[1]); return [[c0.emu0 + 4.3, [sp[0] - 1.6, yS + 4.0, sp[1] + 4.4], [sp[0] + 0.2, yS + 1.6, sp[1] - 0.1]], [c0.emu0 + 4.0 + SALT_P, [sp[0] - 1.6, yS + 4.0, sp[1] + 4.4], [sp[0] + 0.2, yS + 1.6, sp[1] - 0.1]]]; })(),   // PESACH_SALT_702
          [c0.emu0 + 5.7 + SALT_P, [e1[0], F + 13.6, e1[1]], [l1[0], F + 10.3, l1[1]]], [c0.emu0 + 8.0 + SALT_P, [e1[0], F + 13.6, e1[1]], [l1[0], F + 10.3, l1[1]]]]; })(),
        [c0.exit0 - 1.8, ...hooksWide], [c0.exit0 + 0.6, ...ex], [c1.t0 + 2, ...ex],
        [c1.t0 + 3.1, ...turn1], [c1.t0 + 4.3, ...turn2], [c1.lock + 0.4, ...wide], [c1.slay + 1, ...head], [c1.slay + RCV + SW * 2.5, ...mid1], [c1.slay + PASS_LEN - THR - 0.5, ...altarEnd], [c1.slay + PASS_LEN + 1.5, ...altarEnd],
        [c1.exit0 - 0.5, ...hooksWide], [c1.exit0 + 0.8, ...ex], [c2.t0 + 2, ...ex],
        [c2.t0 + 3.1, ...turn1], [c2.t0 + 4.3, ...turn2], [c2.lock + 0.4, ...wide], [c2.slay + 1, ...mid1], [c2.slay + PASS_LEN - THR - 0.5, ...altarWide], [c2.exit0, ...altarWide],
        [c2.exit0 + 1, ...ex], ...(SH.pesachCup.mode === "yehuda" ? [[T.cup0 + 0.9, [49.5, F + 4.2, altarN() - 5.8], [52.0, F + 1.3, altarN() - 2.9]], [T.cup0 + 3.7, [49.5, F + 4.2, altarN() - 5.8], [52.0, F + 1.3, altarN() - 2.9]], [T.cup0 + 4.8, [49.3, F + 4.0, altarN() - 3.6], [52.0, F + 2.0, altarN() - 0.2]], [T.cup1 - 0.8, [49.3, F + 4.0, altarN() - 3.6], [52.0, F + 2.0, altarN() - 0.2]]] : []), ...(() => { const A = D.amah, V = A.view, X = A.X, z = A.ZW, wd = [[94, 66, 24], [42, 16, 6]], n1 = [V([X + 3.9, F + 4.7, z - 7.4]), V([X - 1.0, F + 1.95, z - 0.5])], n2 = [V([X + 3.3, F + 4.3, z - 6.6]), V([X - 0.9, F + 1.6, z - 0.9])], dn = [V([31, F + 18, 36]), V([45, F + 0.6, 62.0])]; return [[T.wash0 + 0.4, ...wd], [T.wash0 + 4.9, ...wd], [T.wash0 + 6.6, ...n1], [T.wash0 + 9.3, ...n1], [T.wash0 + 10.2, ...n2], [T.wash0 + 12.6, ...n2], [T.wash0 + 13.9, ...dn], [T.wash1, ...dn]]; })(),   // AMAH_OPEN_702: העזרה כולה; ליד הנקב - הפקק, הכהן והשליפה; ושוב העזרה כולה כשהיא מתנקה
        
        // PESACH_ROAST_488: over the mount to the oven, by it, and over its mouth - the spit, the hooks, the lamb in the fire's light
        ...(() => { const [rx, rz] = ROAST_AT(), y = roastY(); return [
          [T.wash1 + 1.6, [rx + 40, y + 70, rz - 40], [rx, y + 1, rz]],
          [T.roast0, [rx + 5.5, y + 4.6, rz + 5.0], [rx, y + 1.6, rz]], [T.roast0 + 4.2, [rx + 5.0, y + 4.4, rz + 4.4], [rx, y + 1.7, rz]],
          [T.roast0 + 6.0, [rx + 1.25, y + 4.7, rz + 1.45], [rx, y + 1.35, rz - 0.05]], [T.roast0 + 13.0, [rx + 1.1, y + 4.6, rz + 1.3], [rx, y + 1.2, rz]],
          [T.roast0 + 14.5, [rx + 3.6, y + 3.6, rz + 3.4], [rx, y + 1.5, rz]], [T.end0, [rx + 3.8, y + 3.8, rz + 3.6], [rx, y + 1.5, rz]],
          [T.end, [rx + 9, y + 7, rz + 9], [rx, y + 1.5, rz]]]; })()
      ];
    };
    // ---- sounds: the trumpets when the gates are shut (5:5) and at each reading of the Hallel (the Rambam 1:12)
    const BLASTS = () => { const a = []; for (const c of C) { a.push(c.lock + 0.2); a.push(c.pass0 + 0.6); if (c.pass1 - c.pass0 > 8) a.push(c.pass0 + 9); } return a; };
    let sndT = -1;
    // ---- start, stop
    const W = () => SH.walk;
    const leave = () => {
      if (!PS.saved) return;
      const sv = PS.saved;
      PS.saved = null;
      G.visible = false; if (D && D.amah) D.amah.at(-1e3, 0, false);
      const NG = SH.nightGates; if (NG && typeof NG.release === "function") { try { NG.release(); } catch (_) {} }
      if (SH.demoHour) SH.demoHour.clear();
      if (sv.slaughter && SH.slaughterLayout) { try { SH.slaughterLayout.set(sv.slaughter); } catch (_) {} }   // PESACH_HANG_488: the layout given back
      if ("camLow0" in sv) { if (sv.camLow0 === undefined) delete SH.camLow; else SH.camLow = sv.camLow0; }   // PESACH_ROAST_488
      if (sv.view && SH.viewLimits) { try { SH.viewLimits.back(sv.view); } catch (_) {} }   // FABLE_SCAN_500 F2: the view's limits as before the demonstration (they stayed widened to the oven)
      if (sv.clip === false && ctx2.renderer) ctx2.renderer.localClippingEnabled = false;
    };
    const finish = () => { PS.run = false; sndT = -1; leave(); };
    const prime = () => {
      build(); FLC.clear();
      Z_END = altarN() - 2.6;
      { const AP = SH.altarPlace, sz = AP && AP.current === "north" ? -6 : 0;   // (40-altar.js slaughterShift, בסידור ברטנורא שההדגמה מציגה)
        DZP = CROWD() ? Math.min(2.1, Math.max(1.15, (Z_END - (-40.75 + sz + 1.0)) / (NP - 1))) : 2.1; }   // YOSE_24_603
      Z_HEAD = rowZ(NP - 1);
      relay(); relayT();
      try { if (D.cutRamp) D.cutRamp(); } catch (_) {}   // FLOOD_RAMP_603
      if (ctx2.renderer && !ctx2.renderer.localClippingEnabled) ctx2.renderer.localClippingEnabled = true;   // the fleece cut away as he flays
      // PESACH_HANG_488: the pillars as the Bartenura (their hooks where the owners hang the lambs); and where they stand (R. Yose's place)
      const SL = SH.slaughterLayout, sg = ctx2.root.getObjectByName ? ctx2.root.getObjectByName("slaughter-place") : null;
      SH.slaughterZ = sg ? sg.position.z : 0;
      return SL && SL.current !== "bartenura" ? SL.current : null;
    };
    // PESACH_ROAST_VIEW_501 (יוני, 9.12.2026 20:15: ״בשיטות ר' יוסי ור״ע לגבי הצליה, במקום הדגמה קצרה תעשה פשוט מבט מלמעלה שמסביר את
    // ההבדל״): התנור לבדו, צלוי, מלמעלה - רבי עקיבא: הכרעים ובני המעיים על השפוד מעל פיו של הטלה (״תולין חוצה לו״); רבי יוסי הגלילי: בתוכו
    // (הטלה שקוף למחצה, והם נראים בתוכו). לשלושים שניות (SH.features.pesachRoastView), ומתחלף עם השיטה שנבחרה
    const RV = { on: false, hid: null };
    const roastView = () => {
      const d = build(), R = d.roast;
      const glass = (on) => { for (const m of [R.clayM, R.sootM]) if (m.transparent !== on) { m.transparent = on; m.opacity = on ? 0.3 : 1; m.depthWrite = !on; m.needsUpdate = true; } };   // (the oven's wall as glass: the lamb in it seen)
      if (!RV.on) {
        glass(false);
        if (RV.hid) { for (const [c, v] of RV.hid) c.visible = v; RV.hid = null; }
        R.out.visible = true; R.inside.visible = false; if (R.meat.transparent) { R.meat.transparent = false; R.meat.opacity = 1; R.meat.depthWrite = true; R.meat.needsUpdate = true; }
        if (!PS.run) G.visible = false;
        return;
      }
      if (!RV.hid) RV.hid = G.children.map((c) => [c, c.visible]);
      for (const c of G.children) c.visible = c === R.g;
      G.visible = true; R.g.visible = true;
      const [rx, rz] = ROAST_AT(), y = roastY(); R.g.position.set(rx, y, rz);
      R.meat.color.setRGB(0.62, 0.42, 0.3); R.light.intensity = 2.6;
      const yo = SH.pesachRoast.mode === "yossi";
      R.out.visible = !yo; R.inside.visible = yo; glass(true);
      if (R.meat.transparent !== yo) { R.meat.transparent = yo; R.meat.opacity = yo ? 0.38 : 1; R.meat.depthWrite = !yo; R.meat.needsUpdate = true; }
    };
    SH.features = SH.features || {};
    SH.features.pesachRoastView = { key: "pesachRoastView", secs: 30, isOn: () => RV.on, on: () => { if (PS.run) return; RV.on = true; roastView(); }, off: () => { RV.on = false; roastView(); } };
    { const S0 = SH.pesachRoast, set0 = S0.set.bind(S0); S0.set = (m) => { const r = set0(m); if (RV.on) roastView(); return r; }; }
    // ROAST_TOP_501 (יוני, 9.12.2026 21:08: ״המבט של הצליה צריך להיות ממש מלמעלה כך שיראו את ההבדל בגובה של הצליה״): המבט כמעט ישר
    // מלמעלה אל פי התנור (נטייה של כעשר מעלות בלבד) - רבי עקיבא: הכרעים ובני המעיים למעלה, על השפוד מעל הטלה; רבי יוסי הגלילי: בתוכו
    SH.pesachRoastView = { eye: () => { const [rx, rz] = ROAST_AT(), y = roastY(); return [[rx + 0.55, y + OV.H + 2.7, rz + 0.55], [rx, y + OV_MOUTH - 0.6, rz]]; } };
    //@@include demo-seg
    // DEMO_SEG_501: start(a, b) - הקטע שבין a ל־b בלבד (PS.off: הזמן שנוסף לשעון ההליכה); start() - כל ההדגמה
    const start = (a, b) => {
      const Wk = W();
      if (!Wk) return false;
      if (typeof SH.stopDemos === "function") SH.stopDemos("pesachDemo");
      if (RV.on) { RV.on = false; roastView(); }   // (PESACH_ROAST_VIEW_501: the view gives way to the demonstration)
      PS.off = a > 0 ? a : 0; PS.segB = b > 0 ? b : 0;
      const clip0 = ctx2.renderer ? ctx2.renderer.localClippingEnabled : null;   // FABLE_SCAN_500 R1: read before prime() turns it on
      const old = prime();
      if (old) SH.slaughterLayout.set("bartenura");
      PS.saved = { at: Date.now(), slaughter: old, camLow0: SH.camLow, view: SH.viewLimits ? SH.viewLimits.get() : null, clip: clip0 };   // FABLE_SCAN_500 F2: kept before the include, given back in leave
      try { if (SH.viewLimits) { const [rx, rz] = ROAST_AT(); SH.viewLimits.include([rx + 9, roastY() - 2, rz + 10]); } } catch (_) {}   // PESACH_ROAST_488
      { const lo = roastY() - 3; if (!(typeof SH.camLow === "number" && SH.camLow <= lo)) SH.camLow = lo; }   // PESACH_ROAST_488: the eye down to the oven, far under the mount
      G.visible = true;
      PS.run = true;
      apply(PS.off);
      if (PS.off || b > 0) { const sg = tm_seg(keys(), caps(), PS.off, b > 0 ? b : T.end); Wk.run(sg.K, sg.C, finish); }
      else Wk.run(keys(), caps(), finish);
      return true;
    };
    // the roasting alone (sh107: the legs and the innards hung outside it, or put inside it)
    const focus = (part) => {
      relay(); relayT();   // SCAN_702 (B-043): לוח הזמנים לפי מתג הכוס שנבחר עכשיו (CUP_702: 8.4 שניות) - בלי זה הצלייה התחילה באמצעה, או ברחיצת העזרה
      if (part === "roast") return start(T.roast0 - 0.3, T.roast0 + 10);
      // PESACH_BLOOD_FOCUS_502 (יוני, 10.12.2026 16:28: ״אמור להביא רק את החלק הזה בהדגמה כמו בביכורים״): sh106 - הזריקה או השפיכה של
      // הקבוצה הראשונה, בשיטה שנבחרה: מן הבזך שמגיע אל הכהן הקרוב אצל המזבח, ועד אחרי הזריקה (או השפיכה) של ארבע השורות
      if (part === "blood") { const c0 = C[0], t0 = c0.slay + RCV + (NP - 1) * SW; return start(t0 - 2.5, t0 + 0.4 * 3 + THR + 1.0); }   // (עד לפני שהמבט עובר אל העמודים)
      if (part === "cup") { SH.pesachCup.set("yehuda"); relay(); relayT(); return start(T.cup0 - 0.2, T.cup1 + 0.2); }   // CUP_702
      return start();
    };
    const stop = () => { if (!PS.run) return; const Wk = W(); if (Wk && Wk.on) Wk.stop(); else finish(); };
    ctx2.animated.push(() => {
      // FABLE_SCAN_500 F1: with the switch on the Sabbath (sh105), the priests without tefillin (the user's rule: none on Shabbat)
      { const TO = SH.tefOff || (SH.tefOff = new Set()); if ((PS.run || G.visible) && SH.pesachDay && SH.pesachDay.mode === "shabbat") TO.add("pesach"); else TO.delete("pesach"); }
      if (!PS.run) return;
      const Wk = W(); const t = Math.max(0, Wk && typeof Wk.now === "function" ? Wk.now() : 0) + (PS.off || 0);
      try { apply(t); } catch (e) { if (!PS.warned) { PS.warned = true; console.warn("[pesach]", e && e.message); } }
      if (SH.demoHour) SH.demoHour.set(hourAt(t), t < C[0].t0 ? "התמיד של בין הערבים" : t < T.wash0 ? "שחיטת הפסח — כת " + ["ראשונה", "שניה", "שלישית"][Math.max(0, cycAt(t))] : t < T.end0 ? "רחיצת העזרה" : "", true);
      if (sndT >= 0 && t > sndT && t - sndT < 1 && typeof SH.sfx === "function") { for (const b of BLASTS()) if (sndT < b && t >= b) { try { SH.sfx("trumpets"); } catch (_) {} } }
      // AMAH_OPEN_702: קול המים כשהם פושטים, וכשהפקק נשלף
      if (sndT >= 0 && t > sndT && t - sndT < 1 && typeof SH.sfx === "function" && D && D.amah) for (const [q, d, g] of [[T.wash0 + D.amah.T.sp0, 4.5, 0.5], [T.wash0 + D.amah.T.out0 + 0.1, 5.5, 0.9]]) if (sndT < q && t >= q) { try { SH.sfx("water", { dur: d, gain: g }); } catch (_) {} }
      sndT = t;
    });
    const walkEntry = () => (SH.demoStops || []).find((q) => q.id === "walk");
    (SH.demoStops || (SH.demoStops = [])).push({
      id: "pesachDemo", running: () => PS.run, stop,
      pause: () => { const w = walkEntry(); if (w) w.pause(); },
      resume: () => { const w = walkEntry(); if (w) w.resume(); },
      paused: () => { const w = walkEntry(); return !!(w && w.paused()); },
      restart: () => { const a = PS.off, b = PS.segB; stop(); start(a, b); }
    });
    SH.pesachDemo = { start: () => start(), focus, stop, get T() { relayT(); return T; }   /* (לפי מתג הכוס שנבחר עכשיו - B-043) */, get C() { return C; }, keys: () => keys(), at: (t) => { prime(); G.visible = true; { const lo = roastY() - 3; if (!(typeof SH.camLow === "number" && SH.camLow <= lo)) SH.camLow = lo; } try { if (SH.viewLimits) { const [rx, rz] = ROAST_AT(); SH.viewLimits.include([rx + 9, roastY() - 2, rz + 10]); } } catch (_) {} apply(t); }, done: () => { G.visible = false; leave(); },
      // (for the checks: the moments of the first group's blood)
      marks: () => { const c0 = C[0]; return { slay: c0.slay, rcv: RCV, sw: SW, thr: THR, np: NP, throw0: c0.slay + RCV + (NP - 1) * SW, hang0: c0.hang0, own: OWN, emu0: c0.emu0, exit0: c0.exit0, end: T.end }; } };
  }
