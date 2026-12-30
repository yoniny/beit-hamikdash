  // plugin/js/payis.js
  // ===== Beit Sheni 1.9.5 (PAYIS_195): THE FOUR LOTTERIES AND "ברקאי" - A DEMONSTRATION WITH CAPTIONS, IN A NIGHT THAT TURNS TO DAY =====
  // The user (11.11.2026), on the question whether to draw the priests standing for the lottery in the Gazit's east half:
  //   21:21 "לצייר פיס אבל לא כברירת מחדל אלא כמתג + הפעלת כתוביות והדגמה מפורטת מה היה (אל תעשה קול - אלא מה שצורך קול בכתובית)"
  //   21:21 "כל הפיסות לפי הסדר לא לדלג על אף אחד"
  //   21:23 (dictated): add "אמר להם הממונה צאו וראו... הרואה אומר ברקאי" - someone goes up, find where; "צריך שיהיה מצב לילה כמובן"
  //   21:40 "שתי שיטות" - where and when the FIRST lottery is held is a row of the opinions table (rows_200.py part 14):
  //         "rambam" (the default, provisional - he was asked): Hilchot Temidin 6:1 "ויבואו ויעמדו בלשכת הגזית. ויפיסו פיס ראשון ושני";
  //         "tamid": the Mishnah's order (Tamid 1:2) as the Tiferet Yisrael reads it (Yachin, Tamid 1:35) - the first lottery at night
  //         in Beit HaMoked's holy half, "ועדיין לא היו הסנהדרין בגזית"; the other three in the Gazit.
  //   21:39 "ברור שהיה רק בבית שני" - nothing of this in the First Temple's model.
  // NOTHING IS SHOWN BY DEFAULT: the switch is the model button "crt-payis-demo" (and the panel's place "הפייסות — הדגמה"); a press
  // on the model, a second press on the button or any other switch (ctx.shared.demoStops) ends it and gives the day back.
  // EVERY CAPTION IS A SOURCE'S OWN WORDS, read in the user's library on 11.11.2026 (qa/fs/LIB_1111.md, "21:30–21:50"; book:line):
  //   Mishnah Tamid 1:2-3, 2:5, 3:1-2, 4:3, 5:2 (88:3-4, 11, 13-14, 25, 28); Yoma 2:1, 2:4, 3:1 (55:11, 14, 19); Yoma 23a (107:519),
  //   25a (107:580); Rashi Yoma 22a (2157:741), 28a (2157:1005, 1010); Rambam, Temidin 4:6-7, 6:1 (344:60-61, 87).
  // MODEL CHOICES (the sources give none of them): eighteen priests in the ring; the numbers counted (sixty and a hundred - Rashi's
  // own examples "או מאה או ששים"); eight "new ones" for the incense; the figures' shape; the torches' way round the court; the
  // watcher's place - Rashi: "על החומה או על הגג", "זה שעלה לגג"; the Bartenura and the Rambam: "מקום גבוה שהיה להם במקדש"; the
  // Meiri: "על החומה או על גג העזרה" - here the top of the court's east wall over the Gazit, by two ladders; the timing.
  // NOT DECIDED HERE, TOLD IN THE CARD: in what clothes (Yoma 24b: R. Nachman - weekday clothes, R. Sheshet - the holy garments; the
  // Rambam as R. Sheshet - so the figures wear the mitznefet the baraita speaks of); who names the number (Rashi and the Bartenura:
  // the appointed one; the Rambam: they agree on it; the Ritva after Tosafot: an elder or another priest); the count's direction
  // (Yerushalmi Yoma 2:1); R. Eliezer ben Yaakov, who has no fourth lottery (Tamid 5:2).
  //@@include omanin
  async function buildPayis(ctx2) {
    const { M: M2, LV } = ctx2;
    const SH = ctx2.shared;
    const FYG0 = (ctx2.shared.gazitFloor != null ? ctx2.shared.gazitFloor : LV.KOH) + 0.02;
    let FYG = FYG0;   // ISRAEL_LIFT_N2: + ctx2.shared.israelLift() (2.5 in the first Tanna's reading of the pispasin - the hall rises with the court of Israel), refreshed at each start   // the Gazit hall's floor (30-courts.js; GAZIT_FLOOR_B2 - 13.5 from 22.11.2026, 16 until then)
    const g = new Group();
    g.name = "payisDemo";
    g.visible = false;
    ctx2.root.add(g);
    //@@include hand
    //@@include strap
    //@@include priest-kit
    SH.priestKit = { FS, HEAD_Y, HAT_Y, SH_X, SH_Y, UP, FORE, HR, sph, at, rot, white, sleeveUp, sleeveFo, clothMat, gRobeBody, gSash, gHat, gCap, headOn, hairGeo, handRaw, handWr, handAt, handSk, mHand, footGeo,
      WAIST, gRobeLow, gRobeUp, bZ, spl,
      mat, mRobe, mSkin, mHat, mSashDyed, mSashWhite, mBeards,
      MIG, TEF, tefSet, tefOn, tefArm, tefHand, gTefR, mTef, kidHands, kidHZ, kidLegs, kidBody, bowDown, bowSet, sleepHead, headBare };   // HANDS_K: kidBody (KIDDUSH_CROUCH_K)   // MIGBAAT_A2, TEFILLIN_A2; FACE_E: headBare
    // HP_KIT_A2: the high priest in his eight and the priest in his four - one construction for both houses (shared/frag/hp-kit.js): the
    // morning service's high priest (55-tamid.js) and "בגדי הכהנים" (below); built when first asked
    //@@include hp-kit
    SH.hpKit = () => hpKit(SH.priestKit);
    await tm_yield();
    // HP_KIT_A2 (the user via the coordinator: "מתג כזה תעשה גם בבית שני"): "בגדי הכהנים" - a priest in his four garments and the high
    // priest in his eight, side by side between the ulam and the altar, facing east, as in the First Temple (58-ark.js): the same pair
    // (hpKit pair), its readings - the avnet of the common priest (Yoma 12b), the ephod and the mitznefet - set from the opinions table.
    // ctx.shared.priestGarments = { on, set(on), reading(o), state }
    {
      const PG = new Group();
      PG.name = "priestGarments";
      PG.visible = false;
      ctx2.root.add(PG);
      ctx2.layers.priestGarments = PG;
      // on the lower landing of the steps between the ulam and the altar ("אמה אמה ורובד שלש", Middot 3:6 - x 31..34, 2 amot above the
      // court; 30-courts.js), 7 amot west of the altar's west face (x 39.5) - model choice
      const X = 32.5, Y = LV.KOH + 2, Z = 14;
      let P = null;
      const want = { belt: "kilayim", ephod: "rashi", mitz: "rashi" };
      const PGI = { info: "בגדי הכהנים — הפירוט בתפריט, תחת ״הכהנים״: ״בגדי הכהנים — כהן הדיוט וכהן גדול״.", refs: [["רמב״ם כלי המקדש ח, א", { book: 338, index: 123 }], ["רמב״ם כלי המקדש ח, ב", { book: 338, index: 124 }]] };
      ctx2.labels.push(Object.assign({ text: "כהן הדיוט — ארבעה בגדים", x: X, y: Y + 3.9, z: Z - 1.4, size: 0.5, kMin: 0.32, layer: "priestGarments" }, PGI),
        Object.assign({ text: "כהן גדול — שמונה בגדים", x: X, y: Y + 4.35, z: Z + 1.4, size: 0.5, kMin: 0.32, layer: "priestGarments" }, PGI));
      SH.priestGarments = {
        get on() { return PG.visible; },
        get state() { return Object.assign({}, want); },
        reading(o) { Object.assign(want, o || {}); if (P) P.set(want); return Object.assign({}, want); },
        set(on) {
          if (on && !P) { P = SH.hpKit().pair(); P.g.position.set(X, Y, Z); PG.add(P.g); P.set(want); }
          PG.visible = !!on;
          return PG.visible;
        }
      };
    }
    // TEFILLIN_A2 (fix-a2; the user, 22.11.2026 01:04: "תפילין — אין לאף אחד בשבת, ביום טוב... ובחול המועד", nor by night): the
    // priests' tefillin (the kit's, and the morning service's - 55-tamid.js) are hidden while any reason in SH.tefOff stands - this
    // demonstration's night (until the dawn), the morning service's night (55-tamid.js applySky), and the High Priest's entry on
    // Yom Kippur (50-heichal.js ykEntry); by day they are seen
    SH.tefOff = SH.tefOff || new Set();
    ctx2.animated.push(() => {
      const off = SH.tefOff.size > 0 || !!(SH.ykEntry && SH.ykEntry.on);
      if (TEF.on === off) tefSet(!off);
    });
    const figure = (robe, sash, beard) => {
      const f = new Group(), n = beard || 0;
      const body = new Mesh(gRobe, robe);
      body.castShadow = true;
      f.add(body);
      f.add(new Mesh(gSkinStill, mSkin), new Mesh(gHandStill, mHand));
      if (sash) { const sm = new Mesh(gSash, mSashDyed); f.add(sm); SASHES.push(sm); }
      // (every priest a little different: the turn of his head, his height)
      const yaw = (rnd() - 0.5) * 0.5;
      const hg = headOn(f, HEAD_Y, mBeards[n % mBeards.length], n);
      hg.rotation.set((rnd() - 0.5) * 0.1, yaw, (rnd() - 0.5) * 0.07);
      tefOn(hg);   // TEFILLIN_A2
      const hat = new Group();
      hat.add(new Mesh(gHat, mHat));
      hat.position.y = HAT_Y;
      hat.rotation.y = yaw + (rnd() - 0.5) * 0.9;
      f.add(hat);
      const armR = new Group();
      armR.position.set(-SH_X, SH_Y, 0);
      armR.rotation.set(ARM_DOWN[0], 0, ARM_DOWN[1]);
      armR.add(new Mesh(gSleeve, robe));
      const hOpen = new Mesh(gHandOpen, mHand), hPoint = new Mesh(gHandPoint, mHand);
      hPoint.visible = false;
      armR.add(hOpen);
      armR.add(hPoint);
      f.add(armR);
      const hand = { on: false, get visible() { return this.on; }, set visible(v) { this.on = !!v; const a = v ? ARM_OUT : ARM_DOWN; armR.rotation.set(a[0], 0, a[1]); hOpen.visible = !v; hPoint.visible = !!v; } };
      // PAYIS_WHITE: the winner's mark - an arrow over his head (the garments are all white)
      const arrow = new Group();
      const ah = new Mesh(gArrowHead, mArrow), as = new Mesh(gArrowShaft, mArrow);
      ah.position.y = 0.2;
      as.position.y = 0.56;
      arrow.add(ah);
      arrow.add(as);
      arrow.position.y = ARROW_Y;
      arrow.visible = false;
      f.add(arrow);
      f.userData = { body, hat, hand, robe, arrow, tip: new Vector3(-SH_X, 1.49, 0.8) };
      f.scale.setScalar(FS * (0.97 + rnd() * 0.06));
      g.add(f);
      return f;
    };
    const face = (f, x, z) => { f.rotation.y = Math.atan2(x - f.position.x, z - f.position.z); };
    // PAYIS_LEAVE_702 (M-112): הפנייה נמשכת (חצי סיבוב - כחצי שנייה), כמו בעבודת הבוקר (55-tamid.js, softYaw); בקפיצה אל רגע אחר - מיד
    const turnTo = (f, y) => {
      const n7 = performance.now(), dt = n7 - (f.userData.tyT || -1e9); f.userData.tyT = n7; if (!(dt >= 0 && dt < 400)) { f.rotation.y = y; return; }
      let d = (y - f.rotation.y) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; else if (d < -Math.PI) d += Math.PI * 2;
      const l = 0.0085 * dt; f.rotation.y += Math.abs(d) < 2e-3 ? d : Math.max(-l, Math.min(l, d * (1 - Math.exp(-dt / 100))));
    };
    const torch = () => {
      const t = new Group();
      t.add(new Mesh(gStick, M2.cedar));
      // TORCHES_LIVE_N3 (the user: "כל הלפידים צריכים להיות באש חיה כמו במזבח"): the altar's live fire on the stick's head (40-altar.js, SH.liveFlame)
      const fl = typeof SH.liveFlame === "function" ? SH.liveFlame(t, 0, 1.15, 0, 0.3, 1.0, 0.95) : (() => { const c = new Mesh(gFlame, mFlame); c.position.y = 1.3; t.add(c); return c; })();
      const L = new PointLight(0xffa040, 0, 46, 1.6);
      L.position.y = 3.3;   // above the heads, so that the faces and the mitznefet are lit
      t.add(L);
      t.userData = { light: L, flame: fl };
      t.scale.setScalar(FS);
      t.visible = false;
      g.add(t);
      return t;
    };
    const N = 18, NEW = 8;
    await tm_yield();   // LOAD_SLICE_R10 (issue #2 R8): the figures in slices - the same figures, in the same order (the same random turns)
    const K = [];
    for (let i = 0; i < N; i++) { K.push(figure(mRobe, true, i)); if (i % 4 === 3) await tm_yield(); }
    const MEM = figure(mRobe, true, 0);              // the appointed one over the lotteries
    const WATCH = figure(mRobe, true, 3);            // "הרואה"
    const ELDER = new Group();                       // "וזקן יושב במערבה" - seated, in the unconsecrated half
    {
      // ELDER_702 (29.12.2026): הזקן - איש של ממש, יושב על שרפרף, בגלימה ובסודר כשאר הזקנים (עד כאן גליל ועליו ראש, על קוביית עץ). הלבוש והשרפרף - בחירת מודל
      const SEAT = 1 / FS, st = new Mesh(tm_stoolG(0.86, SEAT), M2.cedar);
      st.castShadow = st.receiveShadow = true;
      ELDER.add(st);
      tm_people(ctx2).crowd(ELDER, [[0, 0, 0]], { y: SEAT, s: 1, pose: "bench", seat: SEAT, kind: "judge", tone: () => 0, exact: true, shadow: true, fwd: 0.2, tef: true, name: "payisElder" });
      ELDER.position.set(ctx2.shared.payisDz != null ? 82.7 : 83.05, FYG, -67 + (ctx2.shared.payisDz || 0));   // PAYIS_HOLY_603: הזקן בחצי המערבי (החול), ממערב לפס, מול עיגול הפייס - ״פייס במזרחה, וזקן יושב במערבה״. מקומו המדויק - בחירת מודל (עד עכשיו על המיתר, שש אמות וחצי מצפון לעיגול; התלמידים שישבו כאן אינם מוצגים בשעת הפייס, 30-courts.js)   // GAZIT_GAP_603: הזקן נשאר שש אמות וחצי מעיגול הפייס (z ‎-80.5), כדי שתמונת ההדגמה לא תשתנה; אמצע המיתר זז שתי אמות צפונה ממנו (‎-82.5)   // GAZIT_FULL_603: אמצע המיתר כפי שהלשכה נותנת אותו (30-courts.js)   // GAZIT_NORTH_503: באמצע המיתר, לפני שורות התלמידים (הלשכה ארוכה צפונה, ואמצע חצי הגורן ב־z -73.5)   // NORTH_CHAMBERS_N2: the hall is x 76..91 now - the elder sits by the half oval's chord (x 83.5)
      // GAZIT_TY_603: מקום הזקן לפי שיטת החלוקה שבמתג (30-courts.js, gazitReading): בתפארת ישראל - בחצי הצפוני, בצפון־מערב, מול העיגול
      { const GR = ctx2.shared.gazitReading;
        const placeElder = () => { const e = GR.elder(); ELDER.position.x = e[0]; ELDER.position.z = e[1]; ELDER.rotation.y = e[2] == null ? 0 : e[2]; };
        if (GR) { placeElder(); GR.fns.push(placeElder); } }
      ELDER.scale.setScalar(FS);
      g.add(ELDER);
    }
    // SCALE_FIG_A2 (fix-a2, 22.11.2026; the user's decision 23): A FIGURE FOR SCALE - one priest, 170 cm tall in an amah of 48 cm =
    // 3.54 amot to the top of his head (the user's numbers: "גובה אדם ממוצע... באמה של 48 ס״מ — בחירת מודל"), in his garments, with the
    // head's tefillin (a weekday, by day). He stands on the floor a little to the right of what one looks at (a fifth of the view's
    // distance, 1.5 to 12 amot; the floor found under a point 2.5 amot over the target - not a roof over it), facing the eye, and goes with the view. Built when first asked (the lots' figures' sequence untouched).
    // SH.scaleFigure = { on, set(on) } - the row "דמות לקנה מידה" (70-ui.js). Where he stands - a model choice.
    {
      const SCALE_H = 3.54, SF = { on: false, f: null, at: new Vector3(Infinity, 0, 0), tg: new Vector3(Infinity, 0, 0) };
      const vR = new Vector3();
      const place = () => {
        const cam = ctx2.camera, oc = ctx2.controls;
        if (!cam || !oc || !SF.f) return;
        if (SF.at.distanceToSquared(cam.position) < 1e-6 && SF.tg.distanceToSquared(oc.target) < 1e-6) return;
        SF.at.copy(cam.position); SF.tg.copy(oc.target);
        const dx = oc.target.x - cam.position.x, dz = oc.target.z - cam.position.z, L = Math.hypot(dx, dz) || 1;
        const off = Math.max(1.5, Math.min(12, cam.position.distanceTo(oc.target) * 0.2));
        vR.set(-dz / L, 0, dx / L);   // the view's right
        let x = oc.target.x + vR.x * off, z = oc.target.z + vR.z * off;
        // SCALE_PLACE_H (fix-h, the user 23.11.2026, on the close views of the priests' garments: "מה אני אמור לראות פה?" - the figure stood
        // over the camera, the eye inside his robe): never nearer to the eye than 3.5 amot - in a close view he steps back, beyond the target
        { const ex = x - cam.position.x, ez = z - cam.position.z, d0 = Math.hypot(ex, ez), MIN = 3.5;
          if (d0 < MIN) { const k = Math.sqrt(Math.max(0, MIN * MIN - off * off)) - (ex * dx + ez * dz) / L; x += (dx / L) * Math.max(0, k); z += (dz / L) * Math.max(0, k); } }
        // (and the floor under him not higher than the target's own level: a ledge or a cornice over the target is no floor for him)
        const fAt = (px, pz) => { let f = typeof SH.floorY === "function" ? SH.floorY(px, oc.target.y + 2.5, pz) : -Infinity; if (isFinite(f) && f > oc.target.y + 0.5 && typeof SH.floorY === "function") f = SH.floorY(px, oc.target.y + 0.5, pz); return f; };
        // SCALE_FLAT_420 (the user 24.11.2026: "כהן בקנה מידה אם מסתובבים קצת - רואים שהוא עומד באוויר"): his whole footprint on one floor -
        // the floor found under his two feet and before and behind them (0.45 round his centre) must agree within 0.2; if not (a step's
        // edge, a ledge, the void), he moves along the view's right and left, half an amah at a time, to the nearest flat place
        const flatAt = (px, pz) => { const c = fAt(px, pz); if (!isFinite(c)) return null; for (const [ax, az] of [[0.45, 0], [-0.45, 0], [0, 0.45], [0, -0.45]]) { const q = fAt(px + ax, pz + az); if (!isFinite(q) || Math.abs(q - c) > 0.2) return null; } return c; };
        let fy = flatAt(x, z);
        if (fy === null) {
          for (let k = 1; k <= 12 && fy === null; k++) for (const sg of [1, -1]) { const tx = x + vR.x * 0.5 * k * sg, tz = z + vR.z * 0.5 * k * sg, f = flatAt(tx, tz); if (f !== null) { x = tx; z = tz; fy = f; break; } }
        }
        if (fy === null) fy = fAt(x, z);
        SF.f.position.set(x, isFinite(fy) ? fy : oc.target.y, z);
        SF.f.rotation.y = Math.atan2(cam.position.x - x, cam.position.z - z);
      };
      // SCALE_CI_700 (יוני, 20.12.2026, שאלה 31: ״מתג רק לדמות לקנה מידה״): אמה של 48 ס״מ (3.54 אמות) או של החזו״א, 57.6 ס״מ (2.95)
      SF.cm = 48;
      const fitH = () => { if (SF.f) SF.f.scale.setScalar((SCALE_H * 48 / SF.cm) / (HEAD_Y + HR[1])); };
      SH.scaleFigure = {
        get on() { return SF.on; },
        get cm() { return SF.cm; },
        amah(cm) { SF.cm = cm === 57.6 ? 57.6 : 48; fitH(); SF.at.set(Infinity, 0, 0); return SF.cm; },
        set(on) {
          SF.on = !!on;
          if (SF.on && !SF.f) {
            const f = figure(mRobe, true, 2);
            if (f.parent) f.parent.remove(f);
            f.scale.setScalar((SCALE_H * 48 / SF.cm) / (HEAD_Y + HR[1]));
            f.name = "scaleFigure";
            f.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
            f.userData.hand.visible = false;
            (ctx2.root || ctx2.scene).add(f);
            SF.f = f;
          }
          if (SF.f) { SF.f.visible = SF.on; SF.at.set(Infinity, 0, 0); place(); }
          return SF.on;
        }
      };
      ctx2.animated.push(() => { if (SF.on) place(); });
    }
    // OMANIN_461 (the user 26.11.2026, of the First Temple's demonstration: "תוסיף גם לבית שני"): the craftsmen lowered in boxes through
    // a lul of the upper storey into the Holy of Holies (shared/frag/omanin.js; Middot 4:5 is this house's own mishnah). The demonstration's
    // lul stands near the east end of the north wall (model choice); the storey's three lulin over the middle (50-heichal.js) stay as they are
    omaninSetup(ctx2, { x: -48.2, floor: LV.HEI, devirHeight: false,
      kit: (G) => (typeof tm_figKit === "function" && ctx2.shared.priestKit ? tm_figKit(ctx2, ctx2.shared.priestKit, G) : null),   // OMANIN_HANDS_702
      lastCap: "״ויבאו הכהנים לפנימה בית ה׳ לטהר ויוציאו את כל הטומאה״ (דברי הימים ב כט, טז) — הפסוק שמביאה התוספתא",
      fig: () => {
        const f = figure(mRobe, true, 6);
        if (f.parent) f.parent.remove(f);
        const U = f.userData, arm = f.children.find((c) => c.isGroup && c !== U.hat && c !== U.arrow && c.children.length >= 3);
        return { g: f, work: (on, t) => { U.hand.visible = !!on; if (on && arm) arm.rotation.x += 0.16 * Math.sin(t * 5.2); } };
      } });
    await tm_yield();
    const T1 = torch(), T2 = torch(), T3 = torch(), T4 = torch();
    // TORCHES_HELD_N3 (fix-n3, 24.11.2026 - the user, of a picture where a priest stood beside a torch and did not carry it; Tamid 1:3, 88:? "ונכנסו אחריו ושתי אבוקות של אור
    // בידם"; 3:4 "מבקרין אותו לאור האבוקות"): every torch of this demonstration is held in the hand of a priest who walks (or stands) with it - the torch is his hand's child, his arm
    // out - and no torch walks alone or stands on the floor. A torch's track and its "visible" are the carrier's (see the tracks' loop and syncCar below)
    const CAR = [T1, T2, T3, T4].map((T, i) => {
      const f = figure(mRobe, true, i + 5);
      f.visible = false; g.add(f);
      f.userData.hand.visible = true;
      f.add(T); T.scale.setScalar(1); T.position.set(-SH_X, 1.12, 0.62); T.rotation.set(0.12, 0, 0);
      T.userData.carrier = f;
      return f;
    });
    const syncCar = () => { for (const x of [T1, T2, T3, T4]) x.userData.carrier.visible = x.visible; };
    const MARK = new Mesh(new SphereGeometry(0.14, 10, 8), mMark);
    MARK.visible = false;
    // MARK_WARP_501 (יוני: ״כל מדי הספירה של הכהנים (הנקודה הצהובה בכל הפייסות) לא מעל הכהנים״): מקום הנקודה נלקח מן האצבע כפי שהיא
    // מוצגת (localToWorld - כבר מוזזת ב־WARP), ולכן היא אינה יחידה של ההזזה; עד עכשיו הוזזה שוב, שתיים וחצי אמות מן הכהן
    MARK.userData.noWarp = true;
    g.add(MARK);
    // two ladders for the watcher: from the court of Israel to the Gazit's roof, and from the roof to the top of the east wall
    const ladder = (x0, y0, z0, x1, y1, z1) => {
      const L = new Group();
      const len = Math.hypot(x1 - x0, y1 - y0, z1 - z0), n = Math.max(3, Math.round(len / 1.1));
      for (const s of [-0.45, 0.45]) {
        const r = new Mesh(new BoxGeometry(0.14, len, 0.14), M2.cedar);
        r.position.set(s, len / 2, 0);
        L.add(r);
      }
      for (let i = 1; i < n; i++) {
        const r = new Mesh(new BoxGeometry(0.9, 0.09, 0.09), M2.cedar);
        r.position.set(0, i * len / n, 0);
        L.add(r);
      }
      L.position.set(x0, y0, z0);
      L.lookAt(x1, y1, z1);
      L.rotateX(Math.PI / 2);
      g.add(L);
      return L;
    };
    const WX = 93.5, WY = 40.9, WZ = -60;            // the watcher's stand: the top of the court's east wall
    const RY = 30.4;                                 // the Gazit's roof
    ladder(89.4, 13.5, -51.4, 89.4, RY, -54.6);
    ladder(89.9, RY, WZ, 91.3, WY, WZ);
    // ---------- small text sprites over the winners (the UI's label painter; none if it is not there)
    const tags = [];
    const tagPool = new Map();
    const tag = (text, size) => {
      if (typeof ui_makeLabelSprite !== "function") return null;
      // Replays/seeks hide the old winners. Reuse their canvas, texture and sprite;
      // retain separate copies when the same caption is visible more than once.
      const key = JSON.stringify([text, size || 0.55]);
      const pool = tagPool.get(key);
      const spare = pool && pool.find((s) => !s.visible);
      if (spare) return spare;
      let s = null;
      try { s = ui_makeLabelSprite(text, size || 0.55); } catch (_) { s = null; }
      if (!s) return null;
      s.material.depthTest = false;
      s.renderOrder = 20;
      s.visible = false;
      g.add(s);
      tags.push(s);
      if (pool) pool.push(s); else tagPool.set(key, [s]);
      return s;
    };
    // ---------- the night: the sky's sun under the eastern horizon, the lights low, no environment; then the dawn, the morning, the day back
    const NIGHT = (() => {
      let sky = null, sun = null, hemi = null, saved = null, envOff = false;
      const P = {
        // NIGHT_CLEAR_208: a clear night for a presentation (was hemI 0.46-0.6, ground 0x0b0e18-0x1c1c26, exp 0.9 - places were black)
        night: { el: -16, az: 0.15, sunI: 0.5, sunC: 0x8fa6d8, hemI: 1.35, hemC: 0x7f8fc4, gndC: 0x3d4668, fog: 0x0a0f1c, exp: 1.0 },
        alot: { el: -11, az: 0.15, sunI: 0.5, sunC: 0x94a9d8, hemI: 1.35, hemC: 0x7f8fc4, gndC: 0x3d4668, fog: 0x121829, exp: 1.0 },
        barkai: { el: -7, az: 0.15, sunI: 0.55, sunC: 0x9fb0d8, hemI: 1.35, hemC: 0x8494c4, gndC: 0x424a6a, fog: 0x1a2238, exp: 1.0 },
        heir: { el: -2, az: 0.15, sunI: 0.7, sunC: 0xffd9b0, hemI: 1.3, hemC: 0xa0a6c0, gndC: 0x5a5a68, fog: 0x4a4a58, exp: 0.95 },
        morning: { el: 9, az: 0.2, sunI: 1.5, sunC: 0xffe2bd, hemI: 0.62, hemC: 0xa9b3c8, gndC: 0x4a4436, fog: 0x8d8f98, exp: 0.9 }
      };
      const find = () => {
        if (sky && sun && hemi) return true;
        for (const o of ctx2.scene.children) {
          if (o.isDirectionalLight) sun = o;
          else if (o.isHemisphereLight) hemi = o;
          else if (o.material && o.material.uniforms && o.material.uniforms.sunPosition) sky = o;
        }
        return !!(sky && sun && hemi);
      };
      const c1 = new Color(), c2 = new Color(), DAWN_H = 1.8;
      const mixHex = (a, b, k) => c1.setHex(a).lerp(c2.setHex(b), k).getHex();
      const apply = (A, B, k) => {
        const L = (a, b) => a + (b - a) * k;
        const el = L(A.el, B.el) * Math.PI / 180;
        sky.material.uniforms.sunPosition.value.set(Math.cos(el), Math.sin(el), L(A.az, B.az));
        sun.intensity = L(A.sunI, B.sunI);
        sun.color.setHex(mixHex(A.sunC, B.sunC, k));
        hemi.intensity = L(A.hemI, B.hemI);
        hemi.color.setHex(mixHex(A.hemC, B.hemC, k));
        hemi.groundColor.setHex(mixHex(A.gndC, B.gndC, k));
        if (ctx2.scene.fog) ctx2.scene.fog.color.setHex(mixHex(A.fog, B.fog, k));
        ctx2.renderer.toneMappingExposure = L(A.exp, B.exp);
      };
      return {
        P,
        begin() {
          if (!find() || saved) return !!saved;
          saved = { sp: sky.material.uniforms.sunPosition.value.clone(), sunI: sun.intensity, sunC: sun.color.getHex(), hemI: hemi.intensity,
            hemC: hemi.color.getHex(), gndC: hemi.groundColor.getHex(), fog: ctx2.scene.fog ? ctx2.scene.fog.color.getHex() : 0,
            exp: ctx2.renderer.toneMappingExposure, env: ctx2.scene.environment, shadow: sun.castShadow };
          return true;
        },
        // the state between two named phases (k 0..1); the environment map is off under the horizon (it lights every stone)
        set(a, b, k) {
          if (!saved) return;
          const A = P[a], B = P[b || a];
          apply(A, B, Math.max(0, Math.min(1, k || 0)));
          const el = A.el + (B.el - A.el) * Math.max(0, Math.min(1, k || 0)), dark = el < 3;
          if (dark !== envOff) {
            envOff = dark;
            ctx2.scene.environment = dark ? null : saved.env;
          }
          // DAWN_ENV_702 (M-043): אור הסביבה נדלק כאן בבת אחת (הוא מתג: החומרים המכוונים נושאים אותו בעצמם - 10-core.js), והתמונה קפצה מדמדומים לצהריים. לכן אור הכיפה עולה
          // בהדרגה לפני המתג, בגוון אור הסביבה, עד אותה בהירות, וברגע שהסביבה נדלקת הוא חוזר למידתו. DAWN_H - נמדד. לא בחשיפה: היא מחשיכה גם את השמים. כמו בבית ראשון (59-parallels.js)
          if (dark && el > -2) {
            const q = (el + 2) / 5, h = DAWN_H * q * q * (3 - 2 * q), w = h / (hemi.intensity + h);
            hemi.intensity += h; hemi.color.lerp(c2.setHex(0xffffff), w); hemi.groundColor.lerp(c2.setHex(0xa89c88), w);
          }
        },
        end() {
          if (!saved) return;
          sky.material.uniforms.sunPosition.value.copy(saved.sp);
          sun.intensity = saved.sunI;
          sun.color.setHex(saved.sunC);
          hemi.intensity = saved.hemI;
          hemi.color.setHex(saved.hemC);
          hemi.groundColor.setHex(saved.gndC);
          if (ctx2.scene.fog) ctx2.scene.fog.color.setHex(saved.fog);
          ctx2.renderer.toneMappingExposure = saved.exp;
          ctx2.scene.environment = saved.env;
          envOff = false;
          saved = null;
        },
        get on() { return !!saved; }
      };
    })();
    SH.nightKit = NIGHT;   // TAMID_NIGHT_207: the same night for the morning's service (55-tamid.js)
    // ---------- the caption (the walks' look: 50-heichal.js DW)
    // PAYIS_ROUND2: a fixed button over it stops the run and shows its time (the model's pill sat on the scene as the camera moved)
    let capEl = null, capTxt = null, stopEl = null;
    const shown = (el) => { try { return !!el && getComputedStyle(el).display !== "none" && el.getBoundingClientRect().width > 0; } catch (_) { return false; } };
    const capBuild = () => {
      if (capEl) return;
      capEl = document.createElement("div");
      capEl.id = "tm-payis-cap";
      capEl.setAttribute("dir", "rtl");
      Object.assign(capEl.style, { position: "fixed", left: "50%", bottom: "64px", transform: "translateX(-50%)", maxWidth: "min(820px, 78vw)", zIndex: "40",
        display: "none", flexDirection: "column", alignItems: "center", gap: "6px", pointerEvents: "none", userSelect: "none" });
      stopEl = document.createElement("button");
      stopEl.type = "button";
      stopEl.id = "tm-payis-stop";
      Object.assign(stopEl.style, { pointerEvents: "auto", cursor: "pointer", padding: "4px 12px", borderRadius: "14px", border: "1px solid rgba(255,236,170,.85)",
        background: "rgba(201,168,76,.92)", color: "#14110a", font: "12px 'Segoe UI',Arial,sans-serif", whiteSpace: "nowrap", boxShadow: "0 2px 8px rgba(0,0,0,.4)" });
      stopEl.addEventListener("click", (e) => { e.stopPropagation(); stop(); });
      capTxt = document.createElement("div");
      Object.assign(capTxt.style, { background: "rgba(var(--tm-ui-rgb, 42,32,22), 0.84)", color: "#f4ead0", font: "17px/1.55 var(--font-main, inherit)", padding: "8px 18px",
        borderRadius: "10px", textAlign: "center", boxShadow: "0 2px 10px rgba(0,0,0,0.35)" });
      capEl.appendChild(stopEl);
      stopEl.style.display = "none";   // STOP_PILL_501 (יוני, 9.12.2026: ״את המתג השני צריך להסיר, זה תעצור את ההדגמה, כי כבר יש עצור בפס ההדגמות״)
      capEl.appendChild(capTxt);
      document.body.appendChild(capEl);
    };
    // in the middle of the model's part of the window (beside the panel, not under it)
    const capPlace = () => {
      let x0 = 0, x1 = window.innerWidth;
      try {
        const p = document.getElementById("tm-panel");
        if (shown(p)) {
          const r = p.getBoundingClientRect();
          if (r.width > 40 && r.width < window.innerWidth * 0.6) { if (r.left > window.innerWidth / 2) x1 = r.left; else x0 = r.right; }
        }
      } catch (_) {}
      // CAP_STEADY_503 (הערות יוני 12.2026, ב2 42: ״הכתוביות כל הזמן מנסות לברוח הצידה, וחוזרות לאמצע — צריך שיהיו תמיד באמצע״): הכרטיס הצף
      // אינו מזיז אותן עוד (עד כאן, כשנפתח ונסגר, הן קפצו הצידה וחזרו); רק הלוח הקבוע קובע את אמצע החלק של המודל
      if (false) try {
        const xc = document.getElementById("tm-xcard");
        if (shown(xc) && !xc.classList.contains("min")) {
          const r = xc.getBoundingClientRect();
          let y0 = x0, y1 = x1;
          if (r.right < window.innerWidth * 0.6) y0 = Math.max(y0, r.right); else if (r.left > window.innerWidth * 0.4) y1 = Math.min(y1, r.left);
          if (y1 - y0 >= 300 && r.bottom > window.innerHeight - 190) { x0 = y0; x1 = y1; }
        }
      } catch (_) {}
      // CAP_STEADY_503: את מקומה קובע מעתה רק הכלל המשותף (90-entry.js CAP_FREE_470 ו־CAP_MIDDLE_501, כל 300 מ״ש) - שני החישובים, זה
      // ״אמצע החלק שמשמאל ללוח״ וזה ״אמצע החלון״, החליפו זה את זה, והכתובית קפצה 115 פיקסלים הצידה וחזרה (הסריקה, ב2 14)
      if (!capEl.style.left) capEl.style.left = "50%";
    };
    const caption = (text) => {
      capBuild(); text = tm_en(text);   // ENGLISH_702
      if (capTxt.textContent !== (text || "")) capTxt.textContent = text || "";
      capTxt.style.display = text ? "block" : "none";
    };
    const mmss = (v) => Math.floor(v / 60) + ":" + String(Math.floor(v % 60)).padStart(2, "0");
    const stopShow = (on, sec, dur) => {
      capBuild();
      if (!on) { capEl.style.display = "none"; return; }
      capPlace();
      const text = "■ עצור את ההדגמה · " + mmss(sec) + " מתוך " + mmss(dur);
      if (stopEl.textContent !== text) stopEl.textContent = text;
      capEl.style.display = "flex";
    };
    // ---------- the places
    // PAYIS_HOLY_603: עיגול הפייס, המבטים שעליו ונושאי האבוקות עומדים במקום שהלשכה נותנת (30-courts.js, payisDz) - בחלק שבקודש, שבתוך העזרה
    // (עד 6.0.3 ב־z ‎-67, ובסבב PAYIS_PLACE_603 שבע אמות צפונה משם, אחרי אמצע המיתר)
    const GZD = ctx2.shared.payisDz != null ? ctx2.shared.payisDz : 0;   /* PAYIS_HOLY_603: מקום העיגול כפי שהלשכה נותנת אותו (30-courts.js), בחלק שבקודש */
    const GZ = { x: 86.25, z: -67 + GZD, r: 2.4, y: FYG };   // NORTH_CHAMBERS_N2: the holy half is 5.5 wide now (10 until now): the ring, r 2.4 (3.9 until now)                       // the ring in the Gazit's east half ("פייס במזרחה")
    const refreshFYG = () => { FYG = FYG0 + (ctx2.shared.israelLift ? ctx2.shared.israelLift() : 0); GZ.y = FYG; ELDER.position.y = FYG; };
    const MK = { x: -18, z: -61.6, r: 2.7, y: LV.KOH };   // HEARTH_RING_503 (יוני, 13.12.2026: ״יש כהן בתוך המדורה״): r 2.7 - הצפוניים שבעיגול עמדו על שפת המדורה (-64.6; שפתה ב־-64.75), עכשיו חצי אמה ממנה; והדרומיים חצי אמה מן הכותל
      // FLOOR_211: clear of the hearth, whose southern half now stands on the one floor (z -62.6, r 3.3 until 2.0.1)                 // the ring in Beit HaMoked's holy half (the Tiferet Yisrael)
    const ringAt = (R, i, n) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [R.x + R.r * Math.cos(a), R.y, R.z + R.r * Math.sin(a)]; };
    // TAGS_FIT_702 (סריקה, D-010): שמות שלושה עשר הזוכים שבפייס השני, כל אחד ליד בעליו: [אותיות בשורה, [[מרחק ממרכז המעגל, גובה, גודל האות], …]]. המקומות חושבו למצלמת השמות
    // (camGazitTags): אין שם נוגע בחברו, בכהן, בחץ, בכתובית או בסרגלים, וכולם נראים באותו גודל. TAG_UP - כיוון ״למעלה״ שבתמונה, לשם שנכתב בשתי שורות ובשלוש
    const TAG13 = {
      he: [8, [[2.6, 4.65, 0.64], [3.84, 4.22, 0.66], [5.06, 4.65, 0.62], [4.86, 3.92, 0.61], [4.61, 3.9, 0.58], [5.1, 4.47, 0.52], [4.73, 4.52, 0.5], [3.41, 0.75, 0.67], [4.94, 4.67, 0.49], [4.34, 4.99, 0.5], [3.48, 4.21, 0.57], [3.64, 4.26, 0.59], [3.33, 4.1, 0.62]]],
      heN: [8, [[3.62, 4.32, 0.64], [3.25, 4.51, 0.61], [4.6, 4.82, 0.59], [4.69, 4.42, 0.57], [4.42, 4.5, 0.53], [4.65, 4.69, 0.5], [4.69, 4.3, 0.49], [4.45, 3.67, 0.51], [4.94, 5, 0.45], [4.3, 4.97, 0.48], [3.45, 4.22, 0.54], [3.49, 4.65, 0.55], [3.29, 4.12, 0.59]]],   // חלון צר
      en: [11, [[2.6, 4.51, 0.43], [5.4, 3.21, 0.48], [5.22, 3.69, 0.44], [4.76, 4.15, 0.41], [4.82, 4.62, 0.37], [4.01, 2.89, 0.4], [5.67, 5, 0.31], [3.61, 1.28, 0.43], [4.68, 5, 0.32], [4.36, 4.21, 0.36], [3.6, 4.64, 0.37], [3.48, 4.5, 0.39], [3.6, 4.03, 0.42]]]
    }, TAG_UP = [0.064, 0.491, -0.868];
    const tagLines = (t, n) => t.split(" ").reduce((a, w) => { const z = a.length - 1; if (z >= 0 && a[z].length + 1 + w.length <= n) a[z] += " " + w; else a.push(w); return a; }, []);
    // מקום כפי שהוא מוצג (WARP: החצרות נמדדות מכותל לכותל), ובחזרה אל מספרי הבית
    const shownAt = (q) => (typeof WARP !== "undefined" && WARP.p ? WARP.p(q) : q);
    const houseAt = (p) => { const q = p.slice(); for (let i = 0; i < 40; i++) { const w = shownAt(q); q[0] += (p[0] - w[0]) * 0.35; q[2] += (p[2] - w[2]) * 0.35; } return q; };
    const ROLES0 = ["שוחט", "זורק", "מדשן מזבח הפנימי", "מדשן את המנורה", "הראש והרגל", "שתי הידים", "העקץ והרגל", "החזה והגרה", "שתי הדפנות", "הקרבים", "הסלת", "החבתין", "היין"];
    // LIMBS_ORDER_800: חמשת הראשונים שבמעלי האיברים - לפי השיטה שנבחרה (55-tamid.js setLimb; יומא כה:)
    const rolesNow = () => { const T = SH.tamid, q = T && typeof T.limbPerm === "function" ? T.limbPerm() : null; return q ? [...ROLES0.slice(0, 4), ...q.map((i) => ROLES0[i]), ...ROLES0.slice(9)] : ROLES0; };
    // NUM_TAGS_800 (יוני, 29.12.2026, 21:50: ״אולי אפילו עם מספור, כדי שיהיה ברור הסדר״): עיגול זהב ובו מספר הזוכה, במקום החץ שמעל ראשו
    const numOn = (f, n) => {
      const U = f.userData, M = U.nums || (U.nums = new Map()); let q = M.get(n);
      if (!q) {
        const cv = document.createElement("canvas"), c = cv.getContext("2d"); cv.width = cv.height = 96;
        const g7 = c.createLinearGradient(0, 4, 0, 92); g7.addColorStop(0, "#ffeab4"); g7.addColorStop(1, "#d3a43e");
        c.beginPath(); c.arc(48, 48, 44, 0, Math.PI * 2); c.fillStyle = g7; c.fill(); c.lineWidth = 6; c.strokeStyle = "rgba(42,32,22,0.95)"; c.stroke();
        c.font = "700 " + (n > 9 ? 52 : 60) + "px 'Segoe UI', Arial, sans-serif"; c.fillStyle = "#2a2016"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(String(n), 48, 52);
        const t7 = new CanvasTexture(cv); t7.colorSpace = SRGBColorSpace;
        q = new Sprite(new SpriteMaterial({ map: t7, depthTest: false, transparent: true })); q.renderOrder = 21; q.scale.set(0.54, 0.54, 1); q.position.y = ARROW_Y + 0.05; f.add(q); M.set(n, q);
      }
      U.arrow.visible = false; q.visible = true;
    };
    const numsOff = (f) => { if (f.userData.nums) for (const q of f.userData.nums.values()) q.visible = false; };
    // ---------- the script: built for the reading, in seconds. Parts: cams [t, eye, look, move?] (t = the second the camera ARRIVES; it
    // rests on the pose before and moves in the last three seconds, or `move`), caps [t, text],
    // sky [t, phase a, phase b] (k runs to the next key), tracks { o, keys [t, x, y, z], faceTo? }, ev [t, fn], counts
    const build = (reading) => {
      const S = { cams: [], caps: [], sky: [], tracks: [], ev: [], counts: [], dur: 0, knock: 0, wicketAt: 1e9, dayAt: 1e9 };
      let t = 0;
      const cam = (dt, eye, look, mv, fov) => { S.cams.push([t + dt, eye, look, mv, fov]); };
      const cap = (dt, text) => { S.caps.push([t + dt, text]); };
      const ev = (dt, fn) => { S.ev.push([t + dt, fn]); };
      const track = (o, keys, faceTo) => { S.tracks.push({ o, keys: keys.map((k) => [t + k[0], k[1], k[2], k[3]]), faceTo: faceTo || null }); };
      const sky = (dt, a, b) => { S.sky.push([t + dt, a, b || a]); };
      // the ring forms: the priests come in through a doorway and stand round; n of them, the rest wait outside the view
      const enterRing = (R, from, n, t0, d) => {
        K.forEach((f, i) => {
          if (i >= n) { ev(t0, () => { f.visible = false; }); return; }
          const p = ringAt(R, i, n), s = t0 + (i / n) * d * 0.5;
          ev(t0, () => { f.visible = true; f.userData.hand.visible = false; f.userData.body.material = f.userData.robe; f.userData.hat.position.set(0, HAT_Y, 0); });
          track(f, [[t0, from[0] + (i % 3 - 1) * 0.5, from[1], from[2] + (i % 2) * 0.4], [s, from[0] + (i % 3 - 1) * 0.5, from[1], from[2] + (i % 2) * 0.4], [s + d * 0.5, p[0], p[1], p[2]]], [R.x, R.z]);
        });
      };
      // PAYIS_LEAVE_702 (M-112, סריקת ההופעות, 29.12.2026): והיוצאים - כל אחד ממקומו במעגל אל הפתח, זה אחר זה (עד כאן נעלמו כולם ברגע אחד, מול העין)
      const leaveRing = (R, to, n, t0, d) => {
        K.forEach((f, i) => {
          if (i >= n) return;
          const p = ringAt(R, i, n), s = t0 + ((n - 1 - i) / n) * d * 0.5, D = [to[0] + (i % 3 - 1) * 0.5, to[1], to[2] + (i % 2) * 0.4];
          track(f, [[t0, p[0], p[1], p[2]], [s, p[0], p[1], p[2]], [s + d * 0.5, D[0], D[1], D[2]]]);
          ev(s + d * 0.5, () => { f.visible = false; });
        });
      };
      // one lottery in the ring R of n priests: the mitznefet of the one at `start`, the fingers, the count of `num`, the winner(s)
      // [t0 .. t0 + 21 + extra]; returns the time it took
      const lottery = (R, n, start, num, t0, texts, winners) => {
        const sp = ringAt(R, start, n), ax = sp[0] - R.x, az = sp[2] - R.z, al = Math.hypot(ax, az);
        const mx = sp[0] - ax / al * 1.3, mz = sp[2] - az / al * 1.3;       // the appointed one before him, inside the ring
        ev(t0, () => { MEM.visible = true; MARK.visible = false; });
        track(MEM, [[t0, R.x, R.y, R.z], [t0 + 2.2, mx, R.y, mz]], [sp[0], sp[2]]);
        cap(t0, texts.ring);
        cap(t0 + 3, texts.hat);
        // the mitznefet is lifted and put back ("נוטל מצנפת מעל ראשו של אחד מהן ומחזירה" - the Rambam)
        const hat = K[start].userData.hat;
        S.tracks.push({ o: hat, local: true, keys: [[t + t0 + 3.2, 0, HAT_Y, 0], [t + t0 + 4.2, 0, HAT_Y + 0.68, 0.35], [t + t0 + 6.4, 0, HAT_Y + 0.68, 0.35], [t + t0 + 7.4, 0, HAT_Y, 0]] });
        cap(t0 + 8, texts.fingers);
        ev(t0 + 8.6, () => { for (let i = 0; i < n; i++) K[i].userData.hand.visible = true; });
        cap(t0 + 12, texts.num);
        // the count: from the one whose mitznefet was lifted, round and round ("וחוזר חלילה עד סוף המנין" - Rashi)
        const c0 = t0 + 14.5, cd = Math.min(11, 3.5 + num * 0.085);
        S.counts.push({ t0: t + c0, t1: t + c0 + cd, n, start, num, R, text: texts.count });
        ev(c0, () => { MARK.visible = true; });
        const w0 = (start + num - 1) % n, e0 = c0 + cd + 0.3;
        cap(e0, texts.win);
        winners.forEach((role, j) => {
          const idx = (w0 + j) % n;
          ev(e0 + j * 0.55, () => {
            K[idx].userData.arrow.visible = true;
            if (winners.length === 13) numOn(K[idx], j + 1);
            if (role) {
              if (winners.length === 13) {   // TAGS_FIT_702 (עד כאן בסדר אחיד ובשורה אחת: שניים נדבקו זה לזה, ואחד עמד מאחורי הכתובית)
                const tr = tm_en(role), [nl, T] = tr !== role ? TAG13.en : ctx2.camera && ctx2.camera.aspect < 1.3 ? TAG13.heN : TAG13.he, ln = tagLines(tr, nl), [r, h, sz] = T[j];
                const c = shownAt([R.x, R.y, R.z]), a = -Math.PI / 2 + idx * 2 * Math.PI / n;
                ln.forEach((tx, k) => {
                  const s2 = tag(tx, sz), o = ((ln.length - 1) / 2 - k) * sz * 1.02; if (!s2) return;
                  s2.position.set(...houseAt([c[0] + r * Math.cos(a) + o * TAG_UP[0], R.y + h + o * TAG_UP[1], c[2] + r * Math.sin(a) + o * TAG_UP[2]])); s2.visible = true;
                });
              } else { const p = ringAt(R, idx, n), s2 = tag(role, winners.length > 1 ? 0.42 : 0.5); if (s2) { s2.position.set(p[0], R.y + (winners.length > 1 ? 4.25 + (j % 2) * 0.5 : 5.7), p[2]); s2.visible = true; } }
            }
          });
        });
        const total = (e0 - t0) + winners.length * 0.55 + 4.5;
        ev(t0 + total, () => { for (let i = 0; i < n; i++) K[i].userData.hand.visible = false; MARK.visible = false; });
        return total;
      };
      const clearWins = (dt) => ev(dt, () => { for (const f of K) { f.userData.body.material = f.userData.robe; f.userData.arrow.visible = false; numsOff(f); } for (const s2 of tags) s2.visible = false; });
      const T_HAT = "״והממונה בא ונוטל מצנפת מראשו של אחד מהן, ויודעין שממנו פייס מתחיל״ (יומא כה.)";
      const T_FING = "״הממנה אומר להם הצביעו. ומה הן מוציאין, אחת או שתים, ואין מוציאין אגדל במקדש״ (יומא ב, א)";
      const T_RING = "״והכהנים מוקפין ועומדין כמין (ב)כוליאר״ (יומא כה.) — רש״י: ״עגול״";
      const numTxt = (w) => "רש״י: ״ומוציא מפיו מנין או מאה או ששים הרבה יותר משהיו שם הכהנים״ — כאן: " + w;
      const T_WIN = "רש״י: ״ומי שהמנין כלה בו הוא הזוכה וכן לכל הפייסות״";
      // ===== 1. the night; the appointed one comes
      sky(0, "night");
      ev(0, () => { for (const f of K) f.visible = false; MEM.visible = false; WATCH.visible = false; ELDER.visible = false; for (const x of [T1, T2, T3, T4]) x.visible = false; });
      const adj = !!(SH.mokedGates && SH.mokedGates.mode === "adjacent");   // the Rosh's second reading of the house's gates: the gate to the chel in its east wall
      const camOpen = [[30, 62, -160], [-14, 14, -90]];   // MOKED_NORTH_503: פניו הצפוניים של בית המוקד עשר אמות צפונה יותר (30-courts.js)                     // the north side by night: the court's wall, Beit HaMoked and its stairs from the chel
      const camMokedN = [[-18, 37, -120], [-18, 17, -89]];                  // before its gate to the chel
      // PAYIS_NEAR_702 (M-022, הסריקה הכללית): עד עכשיו עמדה העין עשרים עד שלושים וחמש אמות מעל העיגול, והתקרבה רק באמצע הפייס - והמצנפת שנלקחת ומוחזרת,
      // האצבעות והמניין נראו כנקודות. עכשיו היא יורדת אל העיגול בתחילת כל פייס, ועומדת קרוב עד סופו; ובפייס של שלושה עשר היא מתרחקת מעט
      // כשמתחלקות העבודות, כדי שכל השמות ייראו
      const camMokedIn = [[-18, 40, -80], [-18, 16.6, -65]], camMokedNear = [[-18, 31, -72.2], [-18, 16.5, -61.4]];   // into its holy half (the roofs are off)
      const camMokedS = [[-7, 34, -45], [-15.5, 18, -56]];                   // before its gate to the court (PAYIS_EYE_G12: from the side and lower - from straight above the front step hid the torch-bearers as they came out of the wicket)
      const camCourt = [[30, 230, 170], [30, 16, 35]], fovCourt = 38;       // the court from high in the south: the way behind the house and by the south, and the way by the north-east and the east
      const camMeet = [[62, 52, -20], [81, 17, 18]];
      const gzCam = (e, l) => [[e[0], e[1], e[2] + GZD], [l[0], l[1], l[2] + GZD]];   // PAYIS_PLACE_603
      const camGazit = gzCam([84.5, 28, -59.2], [85.3, 13.5, -70.4]), camGazitNear = gzCam([86.2, 26, -60], [86.3, 15.2, -67.9]), camGazit13 = gzCam([86.2, 26.5, -59.8], [86.3, 15.2, -67.8]), camGazitTags = gzCam([86.3, 29, -60.5], [86.7, 14.2, -67.9]);   // TAGS_EYE_702 (29.12.2026): מתחת לרצפת בית האבן שעל הלשכה (עד כאן בגובה 32, מעליה - ובמשך שתים עשרה שנייה נראו השמות על רצפה ריקה). TAGS_EYE_800 (30.12.2026): בתוך הלשכה, ולא בעובי הכותל הדרומי - משם מילאו פני המשקוף, כהים, רבע מן התמונה
        // the ring; the winners' tags above the caption
      // the altar where the rows "מקום המזבח" and "מידות המזבח" now put it (40-altar.js): the ramp's middle line and its shift
      const PL = SH.altarPlace, adz = PL && PL.dz && typeof PL.dz[PL.current] === "number" ? PL.dz[PL.current] : 0;
      const yose = !!(SH.altarMeasures && SH.altarMeasures.mode === "yose"), rx = 55.5 + (yose ? 2 : 0), rz = adz + (yose ? -4 : 0);
      const camAltar = [[70, 62, 65.5 + adz], [56, 20, 15.5 + adz]];   // from the south, over the ramp's foot: its east side (the way up) and its west (the way down) are both seen
      const Y = LV.KOH, YM = LV.AZ;   // the priests' court; the floor of the house's north half and of its gate to the chel
      // the one who won goes up the ramp to the top of the altar, alone and with no light ("מהלך לאור המערכה", Tamid 1:4) - up on the
      // ramp's EAST side and down on its WEST (Yoma 4:5 "בכל יום כהנים עולים במזרחו של כבש ויורדין במערבו"; the user, 12.11.2026:
      // he went up its middle); d seconds (twelve)
      const toAltar = (d) => {
        const f = K[6], xe = rx + 6, xw = rx - 6;
        ev(1.2, () => { for (const x of K) x.visible = false; MEM.visible = false; T1.visible = T2.visible = false; f.visible = true; f.userData.hand.visible = false; f.userData.arrow.visible = true; });
        track(f, [[1.2, xe + 5, Y, 45.4 + rz], [2.6, xe, Y, 43.2 + rz], [6.2, xe, Y + 9, 10.2 + rz], [6.9, rx + 5.1, Y + 9, 7.4 + rz], [7.8, rx + 5.1, Y + 9, 7.4 + rz], [8.5, xw, Y + 9, 10.2 + rz],
          [d - 0.3, xw, Y, 43.2 + rz]]);
        cap(5.2, "״בכל יום כהנים עולים במזרחו של כבש ויורדין במערבו״ (יומא ד, ה)");
        ev(d, () => { f.visible = false; f.userData.arrow.visible = false; });
      };
      // ===== 1. the night; the appointed one comes from the chel to the house where the priests sleep (the court is still locked)
      cam(0, camOpen[0], camOpen[1]);   // PAYIS_STAIRS_212: in the Rosh's reading too - the way up is outside (camMokedIn until 2.1.2)
      if (adj) { cam(3.2, [22, 24, -93], [7, 9, -74]); cam(6.2, [14, 30, -90], [0, 13, -74]); cam(8.9, camMokedIn[0], camMokedIn[1], 0.01); }   // his flight, his landing and the gate; a cut into the house
      cap(0.6, reading === "tamid" ? "״הממנה בא ודופק עליהם, והם פתחו לו״ (תמיד א, ב) — בבית המוקד, בלילה"
        : "רמב״ם (תמידין ו, א): ״סמוך לעלות השחר יבוא הממנה שעל הפיסות ויקיש על העזרה ופותחין לו״");
      ev(1, () => { MEM.visible = true; });
      ev(1.1, () => { T1.visible = true; T1.userData.light.intensity = 26; });   // PAYIS_SHORT_501 (its check): when his way begins (1.05) - not a moment before, elsewhere
      // PAYIS_STAIRS_212 (the user, 16.11.2026 02:52, a picture of the appointed one and the torch before a wall: "הוא לא עולה במדרגות",
      // "פייסות"): since CHEL_211 (30-courts.js) the chel is at the mount's level and the house's gate to the chel is reached by a flight
      // of 27 steps along its north face, from the soreg's opening at x 3.5 (20-mount.js) - rising westwards from x 1.5 (0) to x -12
      // (13.5), a landing 2.3 deep (z -79.8..-77.5) to x -24; until 2.1.2 the way went up the old steps (twelve to 6 and fifteen to 13.5,
      // z -100.9..-80.2), which are gone - the two walked up through the air before the house's base. Now: from the mount through the
      // opening, up the flight (the treads' middles: y = 1.75 - x), along the landing to the gate - the appointed one first, the torch
      // after him. The Rosh's reading (the gate in the east wall): through the same opening, east along the chel, up his flight
      // (x 16.5 .. 3 along z -73.3: y = 16.75 - x) and over his landing to the gate.
      const stairsY = (x0, x) => Math.max(0, Math.min(YM, x0 + 0.25 - x));
      const flight = (x0, xa, xb, z, ta, tb, n) => {   // points up a flight from xa to xb (xa > xb), y on the treads
        const out = [];
        for (let i = 0; i <= n; i++) { const u = i / n, x = xa + (xb - xa) * u; out.push([ta + (tb - ta) * u, x, stairsY(x0, x), z]); }
        return out;
      };
      // MOKED_TYT_WAY_451 (the user, 26.11.2026: "אביי כשמוגדר תפאי מראש" - "הם לא עולים"): in Tiferet Yisrael's reading of the chel's
      // steps (one flight round the walls, 20-mount.js chelSteps "around") the gate's sill is at six amot and twenty steps go up inside
      // it (30-courts.js MOKED_TYT_420) - the way here: up the twelve steps before the house (MOKED_TYT_WAY_451) or the steps round the
      // courts (the Rosh's gate), through the gate and up the steps inside it
      const tyt = !!(SH.chelSteps && SH.chelSteps.mode === "around"), S6 = 6;
      if (tyt && !adj) {
        const FZ = -88.65;   // MOKED_NORTH_503
        const way = (lag, xe, ze) => [[0.6 + lag, 3.9, 0, -97], [1.7 + lag, 3.9, 0, -90.9], [2.1 + lag, 3.2, 0, -89.2], [2.4 + lag, 2.0, 0, FZ], [3.1 + lag, -5.6, 0, FZ], [4.5 + lag, -12.1, S6, FZ], [6.6 + lag, xe, S6, ze]];
        S.knock = 7.1;
        track(MEM, way(0, -18.9, -88.5), [-18.9, -80]);
        track(T1, way(0.45, -16.9, -88.75));
        cam(5.8, camMokedN[0], camMokedN[1]);
      } else if (tyt) {
        const way = (lag, dz) => [[0.6 + lag, 3.9 + dz, 0, -97], [1.7 + lag, 3.9 + dz, 0, -90.9], [2.4 + lag, 6.5 + dz, 0, -77.2], [4.6 + lag, 6.5 + dz, S6, -70.6], [5.4 + lag, 3.6, S6, -71.6 - dz], [6.4 + lag, 0.5, S6, -73.3 + dz]];
        S.knock = 7.1;
        track(MEM, way(0, 0).concat([[7.4, -2.4, S6, -73.3], [8.95, -12.3, Y, -73.3]]), [-18, -67.5]);   // through the Rosh's eastern gate and up the twenty steps inside it
        track(T1, way(0.45, 1.4).concat([[7.75, -2.4, S6, -72.0], [9.05, -11.8, Y, -72.0]]));
      } else if (!adj) {
        const FZ = -88.65;   // קו האמצע של גרם המדרגות (MOKED_NORTH_503: -78.65 עד עכשיו)
        const way = (lag, xe, ze) => [[0.6 + lag, 3.9, 0, -97], [1.7 + lag, 3.9, 0, -90.9], [2.1 + lag, 3.2, 0, -89.2], [2.4 + lag, 2.0, 0, FZ]]
          .concat(flight(1.5, 1.75, -11.75, FZ, 2.5 + lag, 5.5 + lag, 6).slice(0, 7))
          .concat([[5.65 + lag, -12.4, YM, FZ], [6.6 + lag, xe, YM, ze]]);
        S.knock = 7.1;
        track(MEM, way(0, -18.9, -88.5), [-18.9, -80]);
        track(T1, way(0.45, -16.9, -88.75));
        cam(5.8, camMokedN[0], camMokedN[1]);
      } else {
        const FZ = -73.3;
        const way = (lag, dz) => [[0.6 + lag, 3.9 + dz, 0, -97], [1.7 + lag, 3.9 + dz, 0, -90.9], [2.1 + lag, 5.2, 0, -78.2 + dz], [3.1 + lag, 17.3, 0, -77.6 + dz], [3.5 + lag, 17.3, 0, FZ + dz]]
          .concat(flight(16.5, 16.75, 3.25, FZ + dz, 3.6 + lag, 6.3 + lag, 6))
          .concat([[6.75 + lag, -1.2, YM, FZ + dz]]);
        S.knock = 7.1;
        track(MEM, way(0, 0).concat([[7.6, -1.2, YM, FZ], [7.9, -3.0, YM, FZ], [8.6, -5.6, Y, FZ], [8.95, -7.5, Y, FZ]]), [-18, -67.5]);   // in at the Rosh's eastern gate (the wall at x -2) and up its five steps
        track(T1, way(0.45, 1.4).concat([[7.75, -1.0, YM, -71.9], [8.05, -3.0, YM, -71.7], [8.75, -5.6, Y, -71.6], [9.05, -7.0, Y, -71.6]]));
      }
      // into the house, round the hearth, up to its holy half
      // (FLOOR_211: the house is one floor, at the court's level - five steps inside each gate come up to it from the landing)
      // PAYIS_STAIRS_212: מן הרחבה (13.5) דרך השער ובחמש המעלות שבתוכו (MOKED_NORTH_503: z -86.5..-84, עד הרצפה שבגובה 16 - הפנים הצפוניים עשר אמות צפונה יותר)
      const inMem = tyt ? (adj ? [[-12.3, Y, -73.3], [-12.6, Y, -68.4], [-13.4, Y, -67]] : [[-18.9, S6, -88.5], [-18.9, S6, -87.6], [-18.9, Y, -77.4], [-22.6, Y, -75.2], [-22.6, Y, -68.2], [-22.4, Y, -67]])   /* HEARTH_RING_503: סביב המדורה ממערב, ולא דרכה */ : adj ? [[-7.5, Y, -73.3], [-7.6, Y, -69.2], [-12.6, Y, -68.4], [-13.4, Y, -67]] : [[-18.9, YM, -88.5], [-18.9, YM, -86.6], [-19.4, Y, -84.0], [-22.6, Y, -80.6], [-22.6, Y, -68.2], [-22.4, Y, -67]];   // MOKED_NORTH_503
      const inTor = tyt ? (adj ? [[-11.8, Y, -72.0], [-12.2, Y, -67.6], [-13.9, Y, -66.6]] : [[-16.9, S6, -88.75], [-17.2, S6, -87.6], [-17.2, Y, -77.4], [-13.9, Y, -75.2], [-13.9, Y, -68.2], [-13.9, Y, -67]])   /* HEARTH_RING_503: ממזרח */ : adj ? [[-7.0, Y, -71.6], [-7.2, Y, -68.6], [-12.2, Y, -67.6], [-13.9, Y, -66.6]] : [[-16.9, YM, -88.75], [-17.2, YM, -86.6], [-16.6, Y, -84.0], [-13.9, Y, -80.6], [-13.9, Y, -68.2], [-13.9, Y, -67]];
      // PAYIS_JUMP_501 (its check: the last leg, to the ring, took a fifth of the time - 12 amot a second): the time by the legs' lengths
      const walkIn = (o, pts, end, t0, d) => {
        const all = pts.concat([end]), L = [0];
        for (let i = 1; i < all.length; i++) L.push(L[i - 1] + Math.hypot(all[i][0] - all[i - 1][0], all[i][2] - all[i - 1][2]) + 0.3);
        const tot = L[L.length - 1] || 1;
        track(o, all.map((p, i) => [t0 + d * L[i] / tot, p[0], p[1], p[2]]));
      };
      if (reading === "tamid") {
        t = 9;
        cap(0, "״אמר להן, מי שטבל יבא ויפיס״ (תמיד א, ב) — הפייס הראשון: מי תורם את המזבח");
        cam(3, camMokedIn[0], camMokedIn[1]);
        walkIn(MEM, inMem, [MK.x, MK.y, MK.z], 0, 3.2);
        walkIn(T1, inTor, [-13.95, Y, -59.8], 0, 3);
        enterRing(MK, [-21.6, LV.KOH, -66.3], N, 0.8, 4.2);   // FLOOR_211: from beside the hearth, not through it
        t += 5.6;
        cam(2.4, camMokedNear[0], camMokedNear[1], 2.2);
        const d1 = lottery(MK, N, 4, 60, 0, { ring: T_RING + " — תפארת ישראל: בחצי בית המוקד שבקודש", hat: T_HAT, fingers: T_FING, num: numTxt("שישים"), count: "מונה והולך: ", win: "״הפיסו, זכה מי שזכה״ (תמיד א, ב) — " + T_WIN }, ["תורם את המזבח"]);
        t += d1;
        clearWins(0);
      } else {
        if (!adj) {   // they open for him and he goes in (PAYIS_STAIRS_212: up the five steps inside the gate, to the floor's 16)
          if (tyt) {   // MOKED_TYT_WAY_451: up the twenty steps inside the gate
            track(MEM, [[7.6, -18.9, S6, -88.5], [8.1, -18.9, S6, -87.6], [8.95, -18.9, Y, -77.4]]);   // MOKED_NORTH_503
            track(T1, [[7.75, -16.9, S6, -88.75], [8.2, -17.2, S6, -87.6], [8.98, -17.2, Y, -77.4]]);
          } else {
          track(MEM, [[7.6, -18.9, YM, -88.5], [8.1, -18.9, YM, -86.6], [8.75, -18.9, Y, -84.0], [8.95, -18.9, Y, -83.6]]);   // MOKED_NORTH_503
          track(T1, [[7.75, -16.9, YM, -88.75], [8.2, -17.2, YM, -86.6], [8.8, -17.2, Y, -84.0], [8.98, -17.2, Y, -83.6]]);
          }
        }
        t = 9;
      }
      // PAYIS_SHORT_501 (יוני, 10.12.2026, 95: ״תוציא את כל ה6״): the wicket and the two companies with the torches ("הכל שלום"), the terumah,
      // the pyres, "צאו וראו" and "ברקאי", and the passage of the garments and the avnet - all shown now in the morning's service (55-tamid.js,
      // its stages patrol, terumah, maarachah, barkai; the avnet - its row and its card) - are left out of the lotteries' demonstration
      // (4:13 until now); between the lotteries a line of the caption says what was there. The lotteries themselves are as they were
      ev(1.6, () => {   // PAYIS_LEAVE_702: כשהעין כבר בדרך (עד כאן נעלמו כולם לפני שזזה); ובלשכת הגזית עומדים כבר נושאי האבוקות והזקן
        for (const f of K) f.visible = false; MEM.visible = false; T1.visible = T2.visible = false;
        T3.visible = T4.visible = true; T3.userData.light.intensity = T4.userData.light.intensity = 20; CAR[2].position.set(88.2, FYG, -72.4 + GZD); CAR[3].position.set(88.2, FYG, -60.2 + GZD); face(CAR[2], 83.5, -66.3 + GZD); face(CAR[3], 83.5, -66.3 + GZD); syncCar(); ELDER.visible = true;
      });
      cam(2.2, camGazit[0], camGazit[1], 2.2);
      cap(0, reading === "tamid" ? "בינתיים: פתיחת הפשפש, בדיקת העזרה בשתי כתות, תרומת הדשן והמערכות — בהדגמת ״סדר עבודת הבוקר״"
        : "בינתיים: בדיקת העזרה בשתי כתות — בהדגמת ״סדר עבודת הבוקר״");
      t += 4.6;
      if (reading === "tamid") {
        cap(0, "״הציתו שתי המערכות באש, וירדו ובאו להם ללשכת הגזית״ (תמיד ב, ה)");
        t += 3.6;
      }
      // ===== the Gazit hall: the first two lotteries (the Rambam) or the second alone (the Mishnah's order)
      ev(0, () => { T1.visible = T2.visible = false; T3.visible = T4.visible = true; T3.userData.light.intensity = T4.userData.light.intensity = 20; CAR[2].position.set(88.2, FYG, -72.4 + GZD); CAR[3].position.set(88.2, FYG, -60.2 + GZD); face(CAR[2], 83.5, -66.3 + GZD); face(CAR[3], 83.5, -66.3 + GZD); syncCar(); ELDER.visible = true; });
      sky(0, "night", "alot");   // the first light: the Rambam, Temidin 4:1 - "נכנסין ללשכת הגזית אחר שיעלה עמוד השחר"
      sky(6, "alot");
      cam(3, camGazit[0], camGazit[1]);
      if (reading !== "tamid") cap(0, "רמב״ם (תמידין ו, א): ״ויבואו ויעמדו בלשכת הגזית. ויפיסו פיס ראשון ושני״");
      else cap(0, "״אמר להם הממנה, באו והפיסו״ (תמיד ג, א) — בלשכת הגזית");
      enterRing(GZ, [88.25, FYG, -55], N, 0.3, 4.8);   // PAYIS_LEAVE_702: באים מחוץ לפתח, מעבר לקצה התמונה (עד כאן הופיעו בו)
      track(MEM, [[0.3, 88.25, FYG, -54.8], [4.6, GZ.x, GZ.y, GZ.z]]);
      ev(0.3, () => { MEM.visible = true; });
      t += 5.6;
      cap(0, "״לשכת הגזית… פייס במזרחה, וזקן יושב במערבה״ (יומא כה.)");
      t += 3.6;
      if (reading !== "tamid") {
        cam(2.4, camGazitNear[0], camGazitNear[1], 2.2);
        const d1 = lottery(GZ, N, 4, 60, 0, { ring: T_RING, hat: T_HAT, fingers: T_FING, num: numTxt("שישים"), count: "מונה והולך: ", win: "הפייס הראשון: מי תורם את המזבח — " + T_WIN }, ["תורם את המזבח"]);
        t += d1;
        clearWins(0);
        cam(2.5, camGazit[0], camGazit[1]);
      }
      {
        cam(2.8, camGazit13[0], camGazit13[1], 2.2);
        cam(27.8, camGazitTags[0], camGazitTags[1], 1.8, 57);   // TAGS_FIT_702: זווית רחבה - מקום לשמות סביב המעגל
        const d2 = lottery(GZ, N, 11, 100, 0.4, { ring: "הפייס השני: ״מי שוחט, מי זורק, מי מדשן מזבח הפנימי, מי מדשן את המנורה, מי מעלה אברים לכבש…״ (תמיד ג, א)", hat: T_HAT, fingers: T_FING, num: numTxt("מאה"),
          count: "מונה והולך: ", win: "רמב״ם (תמידין ד, ו): ״הפיס השני זוכין בו שלשה עשר על סדר עמידתן״" }, rolesNow());
        t += d2 + 0.4;
        cap(0, "״שלשה עשר כהנים זכו בו״ (יומא ב, ג)");
        t += 4.2;
        clearWins(0);
      }

      // PAYIS_SHORT_501: "צאו וראו" and "ברקאי" - in the morning's service; the sky goes on to the morning, and the hour to 05:20
      leaveRing(GZ, [88.25, FYG, -55], N, 0.1, 4.1); track(MEM, [[2.2, GZ.x, GZ.y, GZ.z], [4.4, 88.25, FYG, -55]]);
      ev(4.4, () => { for (const f of K) f.visible = false; MEM.visible = false; T3.visible = T4.visible = false; });   // PAYIS_LEAVE_702: היום האיר, והאבוקות יוצאות אחריהם
      cap(0, reading === "tamid" ? "בינתיים: ״צאו וראו אם הגיע זמן השחיטה״, ו״ברקאי״ — בהדגמת ״סדר עבודת הבוקר״"
        : "בינתיים: תרומת הדשן, ״צאו וראו אם הגיע זמן השחיטה״, ו״ברקאי״ — בהדגמת ״סדר עבודת הבוקר״");
      sky(0, "alot", "heir");
      sky(4.4, "heir", "morning");
      S.barkaiAt = t + 2;   // DEMO_HOUR_487
      t += 4.6;
      // ===== the day: the third and the fourth lotteries, in the Gazit
      S.dayAt = t;
      cap(0, "אחרי שחיטת התמיד, זריקת דמו והעלאת האברים לכבש — ״וירדו ובאו להם ללשכת הגזית, לקרות את שמע״ (תמיד ד, ג)");
      sky(4.5, "morning");
      cam(3.2, camGazit[0], camGazit[1]);
      ev(0.2, () => { WATCH.visible = false; ELDER.visible = true; });
      ev(0.6, () => { MEM.visible = true; });   // PAYIS_SHORT_501 (its check): at the door when his way in begins
      enterRing(GZ, [88.25, FYG, -55], NEW, 0.6, 4.4);
      track(MEM, [[0.6, 88.25, FYG, -54.8], [4.6, GZ.x, GZ.y, GZ.z]]);
      t += 5.4;
      // PAYIS_SHORT_501: the passage of the garments and the avnet (PAYIS_GARMENTS, PAYIS_AVNET_PASS, 20.5 s) - out; the avnet of the reading
      // chosen stays on the priests
      ev(0, () => stripes(P.avnet !== "butz"));
      cam(2.6, camGazit[0], camGazit[1], 2.4);
      {
        cam(2.4, camGazitNear[0], camGazitNear[1], 2.2);
        const d3 = lottery(GZ, NEW, 2, 60, 0, { ring: "הפייס השלישי: ״אמר להם, חדשים לקטרת באו והפיסו״ (תמיד ה, ב) — רמב״ם: ״מי שלא הקטיר קטרת מימיו יבוא ויפיס״", hat: T_HAT, fingers: T_FING, num: numTxt("שישים"),
          count: "מונה והולך: ", win: "״הפיסו, זכה מי שזכה״ (תמיד ה, ב) — זכה בקטורת" }, ["מקטיר קטורת"]);
        t += d3;
        clearWins(0);
      }
      ev(0, () => { for (let i = 0; i < NEW; i++) { K[i].userData.robe = mRobe; K[i].userData.body.material = mRobe; } });
      cam(3, camGazit[0], camGazit[1]);
      // PAYIS_JUMP_501 (the open item of 4.8.7, 14 ד: "קפיצות של הקבוצה כולה"): the new ones of the third lottery, in the ring, were taken
      // to the door at once and walked in again with the rest (enterRing) - now they stay and step to their places in the larger ring, and
      // only the others come in from the door
      K.forEach((f, i) => {
        if (i >= NEW) return;
        const a0 = ringAt(GZ, i, NEW), a1 = ringAt(GZ, i, N);
        track(f, [[0.2, a0[0], a0[1], a0[2]], [2.2, a1[0], a1[1], a1[2]]], [GZ.x, GZ.z]);
      });
      K.forEach((f, i) => {
        if (i < NEW) return;
        if (i >= N) { ev(0.2, () => { f.visible = false; }); return; }
        const p = ringAt(GZ, i, N), s0 = 0.2 + (i / N) * 3.8 * 0.5, D = [88.25 + (i % 3 - 1) * 0.5, FYG, -55 + (i % 2) * 0.4];
        ev(0.2, () => { f.visible = true; f.userData.hand.visible = false; f.userData.body.material = f.userData.robe; f.userData.hat.position.set(0, HAT_Y, 0); });
        track(f, [[0.2, D[0], D[1], D[2]], [s0, D[0], D[1], D[2]], [s0 + 1.9, p[0], p[1], p[2]]], [GZ.x, GZ.z]);
      });
      t += 4.4;
      {
        cam(2.4, camGazitNear[0], camGazitNear[1], 2.2);
        const d4 = lottery(GZ, N, 7, 100, 0, { ring: "הפייס הרביעי: ״חדשים עם ישנים באו והפיסו, מי מעלה אברים מן הכבש למזבח״ (תמיד ה, ב)", hat: T_HAT, fingers: T_FING, num: numTxt("מאה"),
          count: "מונה והולך: ", win: "רמב״ם (תמידין ד, ח): ״הפיסו וזכה מי שזכה״" }, ["מעלה אברים למזבח"]);
        t += d4;
      }
      cap(0, "״ארבעה פיסות היו שם״ (יומא ב, ב)");
      t += 4;
      cap(0, "");
      S.dur = t + 0.5;
      S.caps.sort((a, b) => a[0] - b[0]);
      S.ev.sort((a, b) => a[0] - b[0]);
      S.cams.sort((a, b) => a[0] - b[0]);
      S.sky.sort((a, b) => a[0] - b[0]);
      return S;
    };
    // PAYIS_AVNET_PASS: the dyed bands of every avnet, on or off
    const stripes = (on) => { for (const m of SASHES) m.material = on ? mSashDyed : mSashWhite; };
    // ---------- the runner
    let RUN = null;
    // PAYIS_PACE_501 (יוני, 9.12.2026: ״היא גם קצת איטית״): כל ההדגמה מהירה ברבע - שנייה של התסריט היא 0.8 שנייה (הסדר והכתוביות כמו שהיו)
    const PACE = 1.25;
    const P = SH.payis = {
      reading: "tamid",   // LOTS_LINK_207 (the user, 12.11.2026 20:28: "אביי"): the default is the order of the Mishnah - the first lottery in Beit HaMoked
      // PAYIS_GARMENTS: the avnet of an ordinary priest - "rambam" (as Rabbi: embroidered with dyed wool) | "butz" (R. Elazar b. R. Shimon: white)
      avnet: "rambam",
      setAvnet(m) { this.avnet = m === "butz" ? "butz" : "rambam"; stripes(this.avnet === "rambam"); if (RUN) stop(); return this.avnet; },
      // three priests stand before the altar for `ms` (fifteen seconds), by day, to be seen from near: face, side and back
      garments(ms) { garmentsOn(ms || 30000); },
      get garmentsOn() { return !!GAR; },
      setReading(m) { this.reading = m === "tamid" ? "tamid" : "rambam"; if (RUN) stop(); return this.reading; },
      relimb() { if (!RUN) return; const sec = this.now(); stop(); start(); if (sec > 0) this.seek(sec); },   // LIMBS_ORDER_800: הסדר הוחלף באמצע - ממשיכים מאותה שנייה
      get on() { return !!RUN; },
      get _torches() { return { T: [T1, T2, T3, T4], CAR }; },   // TORCHES_HELD_N3: for the checks
      start() { start(); },
      stop() { stop(); },
      // tests: the state at a second of the script, the clock held there
      at(sec, free) { if (!RUN) start(); RUN.hold = Math.max(0, sec); RUN.free = !!free; RUN.evI = 0; resetFigures(); step(); return RUN ? RUN.S.dur : 0; },
      dur() { return RUN ? RUN.S.dur : build(this.reading).dur; },
      now() { return RUN ? (RUN.hold >= 0 ? RUN.hold : (performance.now() - RUN.t0) / 1000 * PACE) : -1; },   // DEMO_PAUSE_207 (tests: the run's second)
      // run on from a second of the script (tests; a skip, if the interface ever offers one)
      seek(sec) { if (!RUN) start(); RUN.hold = -1; RUN.free = false; RUN.t0 = performance.now() - Math.max(0, sec) * 1000 / PACE; RUN.evI = 0; RUN.sec = -1; resetFigures(); step(); },
      // tests: the captions and the cameras with their seconds
      timeline() { const S = RUN ? RUN.S : build(this.reading); return { dur: S.dur, caps: S.caps.map((c) => [Math.round(c[0] * 10) / 10, c[1]]), cams: S.cams.map((c) => [Math.round(c[0] * 10) / 10, c[1], c[2]]), sky: S.sky.map((c) => [Math.round(c[0] * 10) / 10, c[1], c[2] || ""]) }; }
    };
    const resetFigures = () => {
      for (const f of K) { f.visible = false; f.userData.hand.visible = false; f.userData.robe = mRobe; f.userData.body.material = mRobe; f.userData.arrow.visible = false; numsOff(f); f.userData.hat.position.set(0, HAT_Y, 0); }
      stripes(P.avnet !== "butz");
      MEM.visible = WATCH.visible = ELDER.visible = false;
      MARK.visible = false;
      for (const x of [T1, T2, T3, T4]) { x.visible = false; x.userData.light.intensity = 0; }
      syncCar();
      for (const s of tags) s.visible = false;
    };
    let KEEP = false;
    let GAR = null;
    const garmentsOff = () => {
      if (!GAR) return;
      clearTimeout(GAR);
      GAR = null;
      if (!RUN) { g.visible = false; resetFigures(); }
    };
    // FEET_ON_FLOOR_N18 (the user, 24.11.2026, of the card "בגדי הכהנים": the three priests stood in the air): the floor under a figure is
    // asked of the model itself (SH.floorY - a downward ray on the floors, from a little over the nominal level), and the nominal level is
    // only the fallback
    const groundAt = (x, z, nominal) => {
      let y = typeof SH.floorYH === "function" ? SH.floorYH(x, nominal + 1.5, z) : typeof SH.floorY === "function" ? SH.floorY(x, nominal + 1.5, z) : -Infinity;   // WARP_FLOOR_487: as shown
      if (!isFinite(y) || Math.abs(y - nominal) > 3) y = nominal;
      return y;
    };
    const garmentsOn = (ms) => {
      if (RUN) return;
      garmentsOff();
      resetFigures();
      stripes(P.avnet !== "butz");
      [[78.5, -1.7, Math.PI / 2], [78.5, 0, Math.PI], [78.5, 1.7, -Math.PI / 2]].forEach(([x, z, ry], i) => { const f = K[i]; f.position.set(x, groundAt(x, z, LV.KOH), z); f.rotation.y = ry; f.visible = true; });
      g.visible = true;
      GAR = setTimeout(() => { GAR = null; if (!RUN) { g.visible = false; resetFigures(); } }, ms);
    };
    const cardFold = (fold) => {
      try {
        const xc = document.getElementById("tm-xcard");
        if (!shown(xc)) return false;
        const b = xc.querySelector(".h .x");
        if (!b || xc.classList.contains("min") === !!fold) return false;
        KEEP = true;   // (every button's click stops the demonstrations - 90-entry.js; not this one's own fold)
        try { b.click(); } finally { KEEP = false; }
        return true;
      } catch (_) { return false; }
    };
    // ---------- PAYIS_GATES (the user, 12.11.2026: "למה בכלל השערים פתוחים?"): while it is night every gate the model draws with leaves
    // (10-core.js doors - tagged userData.tmDoors) is shut. The house of the hearth's gate to the chel is opened for the appointed
    // one ("והם פתחו לו", Tamid 1:2). With the day, and when it stops, every leaf is as it was. (The wicket in the gate to the
    // court, Middot 1:7 - 30-courts.js, WICKET_702.)
    const GT = { saved: null, chel: null, court: null }, gv = new Vector3();
    // GATES_WARP_501 (יוני, 9.12.2026: ״הם נכנסים בתוך הדלת - במקום שהיא תיפתח!״; ״הם יוצאים שוב דרך הקיר של הפשפש, והדלת של הפשפש לא
    // נפתחת״): השערים מוזזים (WARP_487 - בית המוקד שתיים וחצי אמות צפונה), והחיפוש היה במספרי הבית - שני השערים לא נמצאו (2.5 מהם,
    // והחיפוש עד 2.5), לא נפתחו, והפשפש לא נוצר. עכשיו החיפוש במקום המוצג
    const doorsOf = (x0, z0) => {
      const q = typeof WARP !== "undefined" && WARP.p ? WARP.p([x0, 0, z0]) : [x0, 0, z0], x = q[0], z = q[2];
      let best = null, bd = 2.5;
      ctx2.scene.traverse((o) => {
        if (!o.userData || !o.userData.tmDoors || o.children.length < 2) return;
        let p = o, vis = true;
        while (p && vis) { vis = p.visible; p = p.parent; }
        if (!vis) return;
        o.getWorldPosition(gv);
        const d = Math.hypot(gv.x - x, gv.z - z);
        if (d < bd) { bd = d; best = o; }
      });
      return best;
    };
    const setOpen = (g, a) => {
      if (!g) return;
      const inw = g.userData.tmDoors.inward || 1;
      g.children[0].rotation.y = -a * inw;
      g.children[1].rotation.y = Math.PI + a * inw;
    };
    // WICKET_702 (29.12.2026): הפשפש שבכנף השער אל העזרה נשאר במקומו גם בהדגמה (30-courts.js; עד כאן עמד בלילה לוח אחר במקומו, שתי אמות מעליו)
    const gatesNight = (on) => {
      if (on === !!GT.saved) return;
      if (on) {
        if (SH.nightGates) SH.nightGates.release();   // GATES_HOUR_487 (90-entry.js): the hour's shut gates open before they are saved
        GT.saved = [];
        ctx2.scene.traverse((o) => {
          if (!o.userData || !o.userData.tmDoors || o.children.length < 2) return;
          GT.saved.push([o, o.children[0].rotation.y, o.children[1].rotation.y]);
          setOpen(o, 0);
        });
        GT.chel = SH.mokedGates && SH.mokedGates.mode === "adjacent" ? doorsOf(-2.5, -73.3) : doorsOf(-18, -77);   // PAYIS_STAIRS_212: the Rosh's gate is in the east wall at x -2.5 since MOKED_WIDE_211 (-6.5 before - not found, the gate stayed shut)
        GT.court = doorsOf(-18, -58);
      } else {
        for (const [o, a, b] of GT.saved) { o.children[0].rotation.y = a; o.children[1].rotation.y = b; }
        GT.saved = null;
        GT.chel = GT.court = null;
      }
    };
    const gatesStep = (S, t) => {
      const night = t < S.dayAt;
      gatesNight(night);
      if (!night) return;
      const cl = (u) => Math.max(0, Math.min(1, u));
      setOpen(GT.chel, 1.5 * ease(cl((t - S.knock) / 0.9)));   // MOKED_LEAVES_IN_441: they open inward now - all the way, flat by the passage's walls, not half-way into the hall
    };
    const roofsBtn = () => (Array.isArray(SH.modelButtons) ? SH.modelButtons.find((b) => b && b.id === "crt-lishkot-roofs") : null);
    const labelsObj = () => ctx2.scene.getObjectByName("labels");
    function start() {
      refreshFYG();
      if (RUN) stop();
      garmentsOff();
      try { if (typeof SH.stopDemos === "function") SH.stopDemos(); } catch (_) {}
      const S = build(P.reading);
      RUN = { S, t0: performance.now(), hold: -1, evI: 0, roofs: false, labels: null, free: false, sec: -1, fov0: ctx2.camera ? ctx2.camera.fov : 0, pose: null, card: 0, w0: performance.now() };
      try { if (ctx2.camera && ctx2.controls && ctx2.controls.target) RUN.pose = { pos: ctx2.camera.position.toArray(), target: ctx2.controls.target.toArray() }; } catch (_) {}
      const rb = roofsBtn();
      if (rb && !rb.get()) { rb.set(true); RUN.roofs = true; }
      // the other buttons on the model are not shown while it runs (their anchors give nothing); stop() gives them back
      RUN.pills = [];
      for (const b of (Array.isArray(SH.modelButtons) ? SH.modelButtons : [])) {
        if (!b || b.id === "crt-payis-demo") continue;
        const d = Object.getOwnPropertyDescriptor(b, "anchor");
        if (!d || !("value" in d)) continue;
        RUN.pills.push([b, d.value]);
        b.anchor = null;
      }
      const lg = labelsObj();
      if (lg) { RUN.labels = lg.visible; lg.visible = false; }
      // SLAUGHTER_HOLD_211: the search's ways cross the slaughter place as it stands in the usual layout; the Ra'avyah's row and the
      // Gra's stand across them - the usual layout while the demonstration runs, the viewer's choice back at its end (stop())
      { const SL = SH.slaughterLayout; RUN.slaughter = SL && (SL.current === "raavyah" || SL.current === "gra") ? SL.current : null; if (RUN.slaughter) SL.set("bartenura"); }
      resetFigures();
      g.visible = true;
      NIGHT.begin();
      NIGHT.set("night");
      SH.tefOff.add("payis");   // TEFILLIN_A2: by night none (the step below gives them back with the dawn)
      try { if (typeof SH.navRepaint === "function") SH.navRepaint(); } catch (_) {}
    }
    function stop() {
      try { if (SH.sfx) SH.sfx.stop(); } catch (_) {}   // SOUND_211
      if (!RUN) return;
      const R = RUN;
      RUN = null;
      try { if (R.steps) R.steps.stop(); } catch (_) {}   // SOUNDS_300 (item 16)
      g.visible = false;
      resetFigures();
      caption("");
      stopShow(false);
      NIGHT.end();
      SH.tefOff.delete("payis");   // TEFILLIN_A2
      for (const [b, a] of R.pills || []) b.anchor = a;
      gatesNight(false);
      if (R.slaughter && SH.slaughterLayout) SH.slaughterLayout.set(R.slaughter);   // SLAUGHTER_HOLD_211
      if (R.card === 2) cardFold(false);
      if (R.fov0 && ctx2.camera && ctx2.camera.fov !== R.fov0) { ctx2.camera.fov = R.fov0; ctx2.camera.updateProjectionMatrix(); }
      try { if (R.pose && typeof ctx2.flyTo === "function") ctx2.flyTo(R.pose.pos, R.pose.target, 1200); } catch (_) {}
      const rb = roofsBtn();
      if (R.roofs && rb && rb.get()) rb.set(false);
      const lg = labelsObj();
      if (lg && R.labels !== null) lg.visible = R.labels;
      try { if (typeof SH.navRepaint === "function") SH.navRepaint(); } catch (_) {}
    }
    const ease = (u) => u * u * (3 - 2 * u);
    const v3 = new Vector3();
    function step() {
      const R = RUN;
      if (!R) return;
      if (typeof SH.sanhedrinRest === "function") SH.sanhedrinRest(1500);   // SANH_HOUR_800: גם כאן הסנהדרין עוד לא ישבה בלשכה
      const S = R.S, t = R.hold >= 0 ? R.hold : (performance.now() - R.t0) / 1000 * PACE;
      // DEMO_HOUR_487 (the user, 8.12.2026 06:16: "376. מאושר"): the appointee knocks at 04:15, "ברקאי" at 05:20 (the day's list) - model choices
      if (SH.demoHour) {
        const kn = S.knock || 0, bk = S.barkaiAt || 0;
        const h = t < kn ? 4.25 - (kn - t) / 600 : bk > kn && t < bk ? 4.25 + (5 + 20 / 60 - 4.25) * (t - kn) / (bk - kn) : 5 + 20 / 60 + (t - bk) / 400;
        SH.demoHour.set(h, t < kn ? "הממונה בא" : t < bk ? "הפייסות" : "ברקאי", true);
      }
      // (the place's click opens its card after it starts the run - so a moment later)
      if (!R.card && performance.now() - R.w0 > 350) R.card = cardFold(true) ? 2 : 1;
      gatesStep(S, t);
      // SOUND_211 (the user, 15.11.2026: sounds in the lots' demonstration too): the night's sounds - the knock and the gate that is
      // opened to him, the wicket, the torches - by the morning service's synthesizer (SH.sfx, 55-tamid.js); the words are captions
      if (R.hold < 0 && SH.sfx && R.sT != null && t > R.sT && t - R.sT < 0.75) {
        const hit = (x) => R.sT < x && t >= x;
        if (hit(S.knock - 0.75)) SH.sfx.play("knock");
        if (hit(S.knock + 0.1)) SH.sfx.play("door");
        if (hit(S.wicketAt)) SH.sfx.play("door");
        if (t < S.dayAt && t > S.knock + 2 && Math.floor(t / 4.4) !== Math.floor(R.sT / 4.4)) SH.sfx.play("torch");
      }
      R.sT = t;
      // the events up to now, in their order
      while (R.evI < S.ev.length && S.ev[R.evI][0] <= t) { const e = S.ev[R.evI++]; try { e[1](); } catch (_) {} if (!RUN) return; }
      // the tracks
      const lastT = new Map(); for (const tr of S.tracks) if (!tr.local && t >= tr.keys[0][0]) lastT.set(tr.o, tr);   // PAYIS_LEAVE_702: לכל דמות - רק הדרך האחרונה שהתחילה
      for (const tr of S.tracks) {
        const k = tr.keys;
        if (t < k[0][0] || (!tr.local && lastT.get(tr.o) !== tr)) continue;
        let i = 0;
        while (i < k.length - 2 && t > k[i + 1][0]) i++;
        const a = k[i], b = k[Math.min(k.length - 1, i + 1)];
        const u = b[0] > a[0] ? Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))) : 1, e = tr.local ? ease(u) : u;
        const x = a[1] + (b[1] - a[1]) * e, y = a[2] + (b[2] - a[2]) * e, z = a[3] + (b[3] - a[3]) * e;
        const to = tr.o.userData && tr.o.userData.carrier ? tr.o.userData.carrier : tr.o;   // TORCHES_HELD_N3: a torch's track moves its carrier
        to.position.set(x, y, z);
        if (tr.local) continue;
        const moving = u < 1 && (Math.abs(b[1] - a[1]) + Math.abs(b[3] - a[3]) > 0.05);
        if (moving) turnTo(to, Math.atan2(b[1] - a[1], b[3] - a[3]));
        else if (tr.faceTo && t >= k[k.length - 1][0]) turnTo(to, Math.atan2(tr.faceTo[0] - x, tr.faceTo[1] - z));
        else turnTo(to, to.rotation.y);
      }
      syncCar();
      // SOUNDS_300 (the user's item 16, 18.11.2026): soft barefoot steps (a "steps" loop at 0.7) while a priest walks - a figure (the
      // ring's priests, the appointed one, the watcher; not the torches, not a mitznefet) between two keys of his track that are apart;
      // none while the clock stands (a pause, a still frame: R.hold). stop() ends the loop. The night's own sounds (SOUND_211) stay
      try {
        let walk = false;
        if (R.hold < 0) for (const tr of S.tracks) {
          if (tr.local || !tr.o.visible || !(tr.o.userData && tr.o.userData.body)) continue;
          const k = tr.keys;
          if (t < k[0][0] || t >= k[k.length - 1][0]) continue;
          let i = 0;
          while (i < k.length - 2 && t > k[i + 1][0]) i++;
          const a = k[i], b = k[i + 1];
          if (b[0] > a[0] && Math.hypot(b[1] - a[1], b[3] - a[3]) > 0.05) { walk = true; break; }
        }
        if (walk && !R.steps && typeof SH.sfxLoop === "function") R.steps = SH.sfxLoop("steps");
        if (R.steps) R.steps.set(walk ? 0.7 : 0);
      } catch (_) {}
      // the count: the mark over the finger of the one now counted, and the number in the caption
      let line = "";
      for (const c of S.caps) { if (c[0] <= t) line = c[1]; else break; }
      for (const c of S.counts) {
        if (t < c.t0 || t > c.t1 + 0.25) continue;
        const kNow = Math.max(1, Math.min(c.num, Math.ceil((t - c.t0) / (c.t1 - c.t0) * c.num)));
        const f = K[(c.start + kNow - 1) % c.n];
        v3.copy(f.userData.tip);
        f.localToWorld(v3);
        g.worldToLocal(v3);
        MARK.position.set(v3.x, v3.y + 0.22, v3.z);
        line = c.text + kNow + " מתוך " + c.num;
      }
      caption(line);
      { const sec = Math.floor(Math.min(t, S.dur)); if (R.sec !== sec) { R.sec = sec; stopShow(true, sec, S.dur); } }
      R.frac = S.dur > 0 ? Math.max(0, Math.min(1, t / S.dur)) : -1;   // DEMO_FRAC_503 (הסריקה, ב2 15: פס ההתקדמות לא זז)
      for (const f of K) if (f.userData.arrow.visible) f.userData.arrow.position.y = ARROW_Y + 0.09 * Math.sin(t * 4 + f.id);
      // the flames flicker
      for (const x of [T1, T2, T3, T4]) if (x.visible) x.userData.flame.scale.y = 0.85 + 0.25 * Math.sin(t * 9 + x.id);
      // the sky
      {
        const K2 = S.sky;
        let i = 0;
        while (i < K2.length - 1 && t >= K2[i + 1][0]) i++;
        const a = K2[i], b = K2[i + 1];
        if (!b || a[1] === a[2]) NIGHT.set(a[1]);
        else NIGHT.set(a[1], a[2], (t - a[0]) / Math.max(0.01, b[0] - a[0]));
        if (a[1] === "night") SH.tefOff.add("payis"); else SH.tefOff.delete("payis");   // TEFILLIN_A2: from the dawn on
      }
      // the camera
      {
        const C = S.cams, cam = ctx2.camera, oc = ctx2.controls;
        let i = 0;
        while (i < C.length - 2 && t > C[i + 1][0]) i++;
        const a = C[i], b = C[Math.min(C.length - 1, i + 1)];
        // PAYIS_ROUND2: a key's second is when the camera arrives - it rests on the pose before, then moves (three seconds, or the key's own)
        const mv = Math.max(0.01, Math.min(typeof b[3] === "number" ? b[3] : 3, b[0] - a[0]));
        const u = b[0] > a[0] ? ease(Math.max(0, Math.min(1, (t - (b[0] - mv)) / mv))) : 1;
        const L = (p, q, j) => p[j] + (q[j] - p[j]) * u;
        if (cam && !R.free) {
          cam.position.set(L(a[1], b[1], 0), L(a[1], b[1], 1), L(a[1], b[1], 2));
          WARP.v(cam.position);   // WARP_487: the keys are the house's numbers - the eye goes where they are shown
          let lx = L(a[2], b[2], 0), ly = L(a[2], b[2], 1), lz = L(a[2], b[2], 2);
          { const w0 = WARP.d(lx, lz); lx += w0[0]; lz += w0[1]; }
          if (R.blend) {   // DEMO_PAUSE_207: after a pause, from where the viewer left the eye to the demonstration's, in 0.9 s
            const w = ease(Math.min(1, (performance.now() - R.blend.at) / 900)), P0 = R.blend.pos, T0 = R.blend.tg;
            cam.position.set(P0[0] + (cam.position.x - P0[0]) * w, P0[1] + (cam.position.y - P0[1]) * w, P0[2] + (cam.position.z - P0[2]) * w);
            lx = T0[0] + (lx - T0[0]) * w; ly = T0[1] + (ly - T0[1]) * w; lz = T0[2] + (lz - T0[2]) * w;
            if (w >= 1) R.blend = null;
          }
          if (oc && oc.target) oc.target.set(lx, ly, lz);
          cam.lookAt(lx, ly, lz);
          const fv = (a[4] || R.fov0) + ((b[4] || R.fov0) - (a[4] || R.fov0)) * u;
          if (R.fov0 && Math.abs(cam.fov - fv) > 0.01) { cam.fov = fv; cam.updateProjectionMatrix(); }
        }
      }
      if (R.hold < 0 && t >= S.dur) stop();
    }
    ctx2.animated.push(() => { if (RUN) step(); });
    // DEMO_PAUSE_207 (the user, 12.11.2026 20:34: "ההדגמה של הפייסות היא 4 דקות. אדם שעצר צריך להתחיל מההתחלה. יש סיכוי להשהות"): a press on
    // the model pauses the run (90-entry.js) - the clock stands at its second (hold), the eye is free; resume() goes on from that second,
    // the eye coming back to the demonstration's in under a second (blend); until 2.0.7 a press ended it
    const pauseRun = () => { const R = RUN; if (!R || R.paused != null || R.hold >= 0) return; R.paused = (performance.now() - R.t0) / 1000 * PACE; R.hold = R.paused; R.free = true; };
    const resumeRun = () => {
      const R = RUN;
      if (!R || R.paused == null) return;
      const t = R.paused;
      R.paused = null; R.hold = -1; R.free = false; R.t0 = performance.now() - t * 1000 / PACE;
      const cam = ctx2.camera, oc = ctx2.controls;
      if (cam && oc && oc.target) R.blend = { pos: cam.position.toArray(), tg: oc.target.toArray(), at: performance.now() };
    };
    (SH.demoStops || (SH.demoStops = [])).push({ id: "crt-payis-demo", running: () => !!RUN, stop: () => { if (!KEEP) stop(); },
      pause: pauseRun, resume: resumeRun, paused: () => !!(RUN && RUN.paused != null), restart: () => start(), frac: () => (RUN && typeof RUN.frac === "number" ? RUN.frac : -1), total: () => (RUN && RUN.S ? RUN.S.dur * 1000 / PACE : 0), seek: (f) => { if (!RUN) return; RUN.paused = null; SH.payis.seek(f * RUN.S.dur); } });   // DEMO_SCRUB_702: האירועים והדמויות נבנים מחדש מן הרגע שנבחר
    SH.demoStops.push({ id: "payis-garments", running: () => !!GAR, stop: () => garmentsOff() });
    const MB = Array.isArray(SH.modelButtons) ? SH.modelButtons : (SH.modelButtons = []);
    MB.push({
      id: "crt-payis-demo", label: "הדגמה: ארבעת הפייסות", labelOn: "עצור את ההדגמה", maxDist: 170,
      title: "סדר הבוקר במקדש, בלילה שהופך ליום, בכתוביות מלשון המשנה: ארבעת הפייסות לפי סדרם — בשיטה שנבחרה במתג (״הפייס הראשון — היכן ומתי״). בלי קול.",
      anchor: () => {
        if (RUN) return null;   // while it runs the fixed button under the model stops it
        const p = ctx2.camera && ctx2.camera.position;
        return p && p.x > 20 && p.z < 30 ? [84, 34.5, -60] : null;
      },
      get: () => !!RUN,
      set: (v) => { if (v) start(); else stop(); }
    });
    SH.flyPoints = SH.flyPoints || {};
    SH.flyPoints.payis = { pos: [84.6, 41, -47.5 + GZD], target: [83.6, 16.6, -66.6 + GZD] };   // PAYIS_PLACE_603
  }
