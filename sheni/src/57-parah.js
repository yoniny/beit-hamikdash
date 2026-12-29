  // plugin/js/parah.js
  // ===== Beit Sheni 4.8.8 (PARAH_488): THE BURNING OF THE RED HEIFER =====
  // The user, 8.12.2026 17:54 ("תוסיף את הדגמת שריפת הפרה... חפש את כל המקורות בדיוק"); he was told (Parah 3:5 - the heifers were made
  // by Moshe, by Ezra and after him: "שמעון הצדיק ויוחנן כהן גדול עשו שתים שתים...") that the Mishnah's order is the Second House's;
  // his answers: all the parts ("הכל"), a switch for every dispute ("הכול") and the place of Beit HaEven - the switch (18:36 "מתג": the row
  // sh7 "לשכת בית האבן — מקומה", 57-add208.js SH.beitEven). The stages, as the Mishnah, Parah 3 (book 94, lines 13-23), and the Rambam,
  // Parah Adumah 1:12, 2:1, 2:7, 3:1-4 (book 372, lines 14, 19, 25, 28-31) - all read in the user's library:
  //  א. Beit HaEven (3:1; the Rambam 2:1 "ובית אבן היתה נקראת מפני שכל כליה כלי אבנים") - the priest set apart seven days, stone vessels;
  //  ב. the courts over the hollow rock and the oxen with doors on their backs, the children with stone cups (3:2) - to the Shiloach: the
  //     switch sh111 - "ירדו ומלאום" or Rabbi Yose "ממקומו היה משלשל וממלא" (the Bartenura: "מעל גבי השורים היו משלשלים חבל");
  //  ג. at the Mount they go down and walk (3:3; the Rambam 2:7); at the gate of the women's court (the Bartenura: "של נשים, הסמוכה
  //     לחיל") the urn (קלל) and the ram: the rope between its horns, the stick and its tangle thrown into the urn, the ram struck - it
  //     draws back - "ונוטל ומקדש, כדי שיראה על פני המים"; or (sh111) Rabbi Yose "אלא הוא נוטל ומקדש";
  //  ד. they sprinkle on the burning priest (the Rambam 2:7 "ומזין על הכהן השורף");
  //  ה. he, the heifer and all its helpers go out by the eastern gate (Middot 1:3) on the ramp (3:6; the row sh90) - the elders before
  //     them (3:7);
  //  ו. on the Mount of Anointing: they make him unclean, lay their hands on him, "אישי כהן גדול, טבל אחת" - he goes down into the house of
  //     immersion and comes up (3:7-8);
  //  ז. the pyre "כמין מגדל, ומפתחין בה חלונות, וחזיתה מערבה" (3:8; the Bartenura: "רחבה מלמטה וצרה מלמעלה"; Yachin: its top broad - the
  //     heifer and the priest on it) in its pit (3:10 "גתה" - the Bartenura: "גמא שהיתה בקרקע"); the heifer bound with a rope of reed, on
  //     the pyre, its head south and its face west; the priest east, his face west (3:9);
  //  ח. he slaughters with his right and receives in his left - or (sh108) Rabbi Yehuda: receives in his right and gives to his left; seven
  //     sprinklings toward the Holy of Holies, a dipping for each (3:9) - he sees the heichal's door (Middot 2:4) - the finger wiped on the
  //     heifer after each (the Rambam 3:2), the hand at the end (3:9);
  //  ט. he goes down and lights - with small pieces (אליתות) or (sh109) Rabbi Akiva - palm branches (חריות); stands far and watches (the
  //     Rambam 3:2); it bursts - he stands outside the pit (3:10; Yachin); the cedar, the hyssop and the scarlet - "...זה" three times on
  //     each, and they answer "הין" three times (the Rambam); wound together and thrown into the fire (3:11);
  //  י. burnt: beaten with sticks and sifted with sieves - or (sh110) Rabbi Yishmael: stone mallets and stone sieves; divided in three -
  //     in the chel, on the Mount of Anointing, and among all the watches (3:11; the Rambam 3:4).
  // The priest: "ארבעה כלים של כהן הדיוט, בין שעשאה כהן הדיוט בין שעשאה כהן גדול" (the Rambam 1:12), barefoot.
  // MODEL CHOICES: the chamber's vessels; the courts' place and the oxen's way; the urn, its niche and the ram; the house of immersion, its
  // place and its door; the pyre's size, its logs and windows, the pit and the ladder; the number of the elders and the helpers; who lifts
  // the heifer; the hands' ways; the three parts' vessels; the moments of each stage and what the eye watches.
  //@@include fig-kit
  async function buildParah(ctx2) {
    const { M: M2, LV } = ctx2;
    const SH = ctx2.shared;
    if (!ctx2.root) return;
    const PR = { built: false, run: false, saved: null };
    // ---- the four switches of the disputes (sh108 - sh111): read whenever the demonstration runs
    const sw2 = (key, a, b) => (SH[key] = SH[key] || { mode: a, set(m) { this.mode = m === b ? b : a; return this.mode; } });
    sw2("parahRecv", "chachamim", "yehuda");      // sh108: 3:9 - who receives
    sw2("parahFire", "alitot", "chariot");        // sh109: 3:9 - Rabbi Akiva
    sw2("parahBeat", "chachamim", "yishmael");    // sh110: 3:11 - Rabbi Yishmael
    sw2("parahYose", "chachamim", "yose");        // sh111: 3:2 and 3:3 - Rabbi Yose
    // PARAH_500 (the user, 9.12.2026 00:57: "590. אם כך צריך לעשות מתג שלישי כרמבם"): a third state - the Rambam (Parah Adumah 2:7):
    // they go down to the Shiloach and fill (not as Rabbi Yose in 3:2), and they take the ash themselves, without the ram (as Rabbi Yose in 3:3)
    SH.parahYose.set = function (m) { this.mode = m === "yose" || m === "rambam" ? m : "chachamim"; return this.mode; };
    const G = new Group();
    G.name = "parahDemo";
    G.visible = false;
    G.userData.noPickTree = true;   // its figures and things are no floor and no target
    ctx2.root.add(G);
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
    const win = (t, a, b) => sm((t - a) / Math.max(1e-3, b - a));
    const lerpA = (a, b, u) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a + d * u; };
    // HAKHEL_488: the figures' kit - the floor, the kit's figures and their arms, the ways - for this demonstration and for others (57-hakhel.js:
    // SH.figKit(group)); each with its own group (its floor's rays pass by it)
    const figKit = (G) => tm_figKit(ctx2, SH.priestKit, G);   // FIG_KIT_488 (shared/frag/fig-kit.js)
    SH.figKit = figKit;
    const FK = figKit(G);
    if (!FK) return;
    const { FLC, fl, KF, kohen, rest, stand, toL, toW, reach, reachL, handW, fwd, way, along, walkK, RH, LH } = FK;
    // ---- the materials
    const std = (c, o) => new MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6 }, o || {}));
    const stoneM = std(0xb8b0a0, { roughness: 0.85 }), stoneDk = std(0x8e877a, { roughness: 0.9 }), ashM = std(0x6f6a66, { roughness: 1 }), charM = std(0x1d1916, { roughness: 1 });
    //@@include blood-kit
    //@@include ash-kit
    const BKr = tm_bloodKit(G), bloodM = BKr.mat, waterM = std(0x7fa9c4, { roughness: 0.1, metalness: 0.1 });
    const ropeM = std(0xb69a62, { roughness: 0.95 }), cedarM = std(0x9a4e2c, { roughness: 0.7 });
    const mk = (geo, m, par) => { const o = new Mesh(geo, m); o.castShadow = true; o.userData.noPick = true; (par || G).add(o); return o; };
    const woodW = ctx2.M.cedar.clone(), leafM = tm_propM(); woodW.color.set(0xe2c39a);   // PROPS_702 (shared/frag/props-kit.js): עץ בהיר בסיביו; וגופים שצבעם בקודקודיהם
    const lathe = (pts, seg) => new LatheGeometry(pts.map(([r, y]) => new Vector2(r, y)), seg || 18);
    const jarG = lathe(tm_vkCurve([[0.001, 0], [0.26, 0], [0.36, 0.25], [0.4, 0.6], [0.36, 0.95], [0.26, 1.12], [0.24, 1.22], [0.29, 1.28], [0.27, 1.32]]));
    const cupG = lathe(tm_vkCurve([[0.001, 0], [0.07, 0], [0.085, 0.04], [0.1, 0.2], [0.09, 0.21], [0.075, 0.06], [0.001, 0.06]]), 26);
    const basinG = lathe(tm_vkCurve([[0.001, 0], [0.3, 0], [0.42, 0.1], [0.5, 0.32], [0.46, 0.33], [0.36, 0.12], [0.001, 0.12]]), 26);
    // a thin rod from A to B (a rope, a stick, a line)
    const _w = new Vector3();
    const rod = (r, m, par) => { const o = mk(new CylinderGeometry(r, r, 1, 6), m, par); o.castShadow = false; return o; };
    const rodSet = (o, A, B) => { _w.subVectors(B, A); const L = _w.length() || 1e-4; o.position.copy(A).addScaledVector(_w, 0.5); o.scale.set(1, L, 1); o.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), _w.multiplyScalar(1 / L)); o.visible = true; };
    // ROPE_HEAD_702 (סריקת ההדגמות, M-082): החבל שבו מוליכים את הפרה - מן היד אל שורש הקרן שבצד המסייע. עד כאן נמדד קצהו מן הקרקע אבל הוצב במסגרת של הצוואר, וריחף באוויר מעל ראשה
    const leadRope = (K, sd) => { const HG = D.cow.HG; HG.updateMatrixWorld(true); handW(K, sd, _p); const e = HG.worldToLocal(_q.copy(_p)).x > 0 ? 1 : -1; _q.set(0.2 * e, 0.17, 0.86).applyMatrix4(HG.matrixWorld); rodSet(D.ramRope, _p, _q); };
    // ROPE_STEP_702 (M-086): החבל שבין קרני הזכר למקל עובר על שפת המעלה העליונה, ומשם אל המקל. עד כאן נמתח בקו ישר, ונעלם בתוך המעלות
    const _e = new Vector3();
    const ropeOver = (A, B) => {
      let k = 0, up = 0.02;
      for (let i = 1; i < 30; i++) { const u = i / 30, h = fl(lerp(A.x, B.x, u), lerp(A.z, B.z, u), 20) + 0.05 - lerp(A.y, B.y, u); if (h > up) { up = h; k = u; } }
      if (!k) return rodSet(D.ramRope, A, B);
      _e.set(lerp(A.x, B.x, k), lerp(A.y, B.y, k) + up, lerp(A.z, B.z, k)); rodSet(D.ramRope, A, _e); rodSet(D.ramRope2, _e, B);
    };
    const RAM_K = 1.14;   // PROPS_702: איל - גדול מעט מן הכבש (באשם 1.12)
    let D = null;
    // ===== THE PLACES (house numbers): Beit HaEven by the switch sh7; the Shiloach (57-add208.js SH.shiloach.POOL); the western Chulda
    // gate's ramp (SH.chuldaRamp); the women's court's eastern gate (x 228.5 - 10-core.js eznE); the eastern gate of the Mount (harE 353)
    // and the ramp (20-mount.js); the Mount of Anointing's top (SH.olives: x 1150, z 0) - the pyre there, the house of immersion south-west
    // of it, toward the house (MODEL CHOICE)
    const OLV = () => SH.olives || { x: 1150, z: 0 };
    const beitEven = () => {
      const tos = SH.beitEven && SH.beitEven.mode === "tosafot", B = tos ? SH.beitEvenOut : SH.beitEvenUpper;
      const at = B && B.at ? B.at : tos ? [86, 0, -135] : [86, 30.4, -62.5];
      return { c: [at[0], at[2]], y: at[1], d: tos ? [0, 1] : [-1, 0] };   // d: from the chamber's middle to its door (rashi: west; Tosafot: south)
    };
    const build = () => {
      if (PR.built) return D;
      PR.built = true;
      D = {};
      // ---- the burning priest, two helpers (priests), two elders who lay their hands on him, two children
      D.P = kohen(0, "parahKohen", null, { waist: true });   // STAND_BENT_700: מותניים - עומד וכפוף אל הצוואר בשחיטה
      D.H1 = kohen(2, "parahHelper1", null, { waist: true });   /* PARAH_WALKS_701: מתכופף אל הכד */ D.H2 = kohen(4, "parahHelper2", null, { waist: true });   /* LADDER_OFF_702: מתכופף אל הסולם */
      D.E1 = kohen(5, "parahElder1", 0x26262c); D.E2 = kohen(7, "parahElder2", 0x2e2a26);
      D.C1 = kohen(1, "parahChild1", 0xd6ccb4, { beard: "none", sc: 0.6 }); D.C2 = kohen(3, "parahChild2", 0xbcc6cf, { beard: "none", sc: 0.6 });
      // ---- the heifer (57-add208.js SH.oxBuild: a red hide, plain horns) and the two oxen with doors on their backs
      if (typeof SH.oxBuild === "function") {
        D.cow = SH.oxBuild({ parent: G, name: "parahHeifer", red: true, plain: true });
        D.cow.G.scale.setScalar(0.92);
        D.oxen = [0, 1].map((i) => {
          const o = SH.oxBuild({ parent: G, name: "parahOx" + i, plain: true });
          const bed = new Group(); o.P.add(bed);   // PARAH_ROPE_702: הדלת ומי שעליה - יחד
          // PROPS_702: ״דלתות״ - חמישה קרשים, ושלוש קורות חוצות (עד כאן תיבה אחת)
          { const L = []; for (let k = 0; k < 5; k++) L.push(tm_plank(0.41, 0.1, 3.0).translate((k - 2) * 0.42, -0.01, 0)); for (const dz of [-1.1, 0, 1.1]) L.push(tm_plank(2.14, 0.06, 0.18).translate(0, 0.08, dz)); const door = mk(tm_mgI(L), woodW, bed); door.position.set(0, 2.78, -0.2); door.receiveShadow = true; }
          // the child sitting on the door (the people's kit, cross-legged), a stone cup in his hands
          const rc = new Group(); rc.position.set(0, 2.84, -0.25); bed.add(rc);
          // RIDERS_501 (יוני: ״כשהם יורדים הם פתאום משתנים - לא אותן דמויות״): the rider in the robe's colour of the child who walks (D.C1 / D.C2)
          try { tm_people(ctx2).crowd(rc, [[0, 0, 0]], { y: 0, s: 0.85, pose: "ground", kind: "student", exact: true, name: "parahRider" + i, feet: "bare", robe: i ? 0xbcc6cf : 0xd6ccb4 }); } catch (e) { console.warn("[parah] rider", e && e.message); }
          const cup = mk(cupG, stoneM, rc); cup.position.set(0, 0.2, 0.26);
          return { o, rc, cup, bed };
        });
      }
      // ---- the stone vessels of Beit HaEven (placed by the switch when shown)
      D.beV = new Group();
      { mk(tm_vkTop(4.2, 0.24, 1.2), stoneM, D.beV).position.set(0, 0.86, 0); for (const x of [-1.55, 0, 1.55]) mk(tm_vkBox(0.42, 0.98, 0.05, [[0, 0], [0, 0.1], [0.04, 0.15], [0.04, 0.74], [0, 0.79], [0, 0.87]], { k: 2 }), stoneM, D.beV).position.set(x, 0, 0);   // (PROPS_702: לוח אבן על שלושה עמודים)
        const j = mk(jarG, stoneDk, D.beV); j.position.set(-1.4, 1.1, 0); j.scale.setScalar(0.9);
        const bs = mk(basinG, stoneDk, D.beV); bs.position.set(0.3, 1.1, 0);
        for (const x of [1.25, 1.7]) mk(cupG, stoneM, D.beV).position.set(x, 1.1, 0.1);
        D.beV.traverse((o) => { o.userData.noWarp = true; }); G.add(D.beV); }   // (58-warp.js: the group moves as one, its things with it - marked before it joins the house: the warp takes what is added at once)
      // ---- the cups in the standing children's hands, the hyssop for the sprinkling, the water's ash
      D.cup1 = mk(cupG, stoneM); D.cup2 = mk(cupG, stoneM);
      D.cupW = mk(new CylinderGeometry(0.085, 0.085, 0.01, 14), waterM); D.cupAsh = mk(new CylinderGeometry(0.05, 0.06, 0.012, 10), ashM);
      D.hyssop = new Group(); G.add(D.hyssop);
      mk(tm_hyssopG(3, 3, 0.62, 3), leafM, D.hyssop);   // PROPS_702: ״שלשה קלחים ובהם שלשה גבעולים״ (פרה יא, ט)
      D.drops = [0, 1, 2, 3, 4].map(() => mk(new SphereGeometry(0.03, 6, 4), waterM));
      // ---- the ropes from the riders' hands to the water (Rabbi Yose)
      D.ropes = [0, 1, 2, 3].map(() => rod(0.02, ropeM));   // (לכל ילד שניים: מידו אל קצה הדלת, ומשם אל המים)
      // ---- the urn (קלל) in the gate of the women's court - in a niche of the gate's southern side (Yachin: "כמין ארובה עמוקה בעובי
      // הכותל"; MODEL CHOICE: its size, the niche's depth), the ash at its mouth; the ram, the rope between its horns, the stick and its tangle
      D.urn = new Group(); G.add(D.urn);
      { const j = mk(jarG, stoneDk, D.urn); j.scale.set(1.25, 1.25, 1.25);
        const a = mk(new CylinderGeometry(0.3, 0.3, 0.02, 14), ashM, D.urn); a.position.y = 1.55;
        // PROPS_702: גומחה רדודה בכותל השער (z ‏5), והקלל לפניה על אבן: גב כהה, שתי מזוזות ומשקוף (עד כאן לוח אבן שעמד בצד השני - בין הקלל לשער, והסתיר אותו מן המסתכל)
        const nz = -0.69; mk(new BoxGeometry(1.5, 2.5, 0.05), stoneDk, D.urn).position.set(0, 1.3, nz); for (const x of [-0.86, 0.86]) mk(tm_vkBox(0.24, 0.26, 0.04, [[-0.03, 0.05], [-0.03, 0.2], [0, 0.24], [0, 2.4], [-0.03, 2.44], [-0.03, 2.56]], { top: true, k: 2 }), stoneM, D.urn).position.set(x, 0, nz + 0.09);
        mk(new BoxGeometry(2.1, 0.24, 0.3), stoneM, D.urn).position.set(0, 2.66, nz + 0.1); mk(tm_vkTop(1.7, 0.1, 1.24), stoneM, D.urn).position.set(0, -0.04, 0.02); }
      D.ram = new Group(); G.add(D.ram);
      // PROPS_702: האיל של ערכת הבהמות (10-core.js lambKit), עם קרניו המסולסלות של איל האשם; והחבל קשור בין קרניו (עד כאן כדורים וגלילים)
      { const L = ctx2.H.lambKit().build(); L.set({}); L.head.add(tm_ramHorns()); L.g.scale.setScalar(RAM_K); D.ram.add(L.g); D.ramL = L; L.g.updateMatrixWorld(true);
        const tie = mk(new CylinderGeometry(0.02, 0.02, 0.2, 7).rotateZ(Math.PI / 2), ropeM, L.head); tie.position.set(0, 0.128, -0.07); mk(new SphereGeometry(0.034, 9, 7).scale(1.2, 1, 1), ropeM, L.head).position.set(0, 0.15, -0.062);
        D.ram.updateMatrixWorld(true); D.ramTie = D.ram.worldToLocal(L.head.localToWorld(new Vector3(0, 0.17, -0.062))); D.ram.traverse((o) => { o.userData.noPick = true; }); }
      D.ramRope = rod(0.016, ropeM); D.ramRope2 = rod(0.016, ropeM);
      D.stick = new Group(); G.add(D.stick);
      { const s = mk(new CylinderGeometry(0.025, 0.031, 1.5, 9), woodW, D.stick); s.position.y = 0.75; const tg = mk(tm_tangleG(0.17, 22, 4), leafM, D.stick); tg.position.y = 1.5;   /* PROPS_702: ״מקל ומסבך״ (פרה ג, ג) - סבך זרדים, ולא כדור */ D.stickAsh = mk(new SphereGeometry(0.1, 8, 6), ashM, D.stick); D.stickAsh.position.y = 1.56; }
      D.ashFall = [0, 1, 2, 3, 4, 5].map((k) => mk(tm_dustG(22, 0.075, k + 3), ashM));   // LUMP_702: פירורים (עד כאן כדורים)
      // ---- THE MOUNT OF ANOINTING: the pit (גת), the pyre, the ladder, the house of immersion
      D.olv = new Group(); G.add(D.olv);
      // the pyre (3:8 "כמין מגדל... חלונות... וחזיתה מערבה"): logs in courses, each course two logs crossing the one under it, wide below
      // and narrow above (the Bartenura), the gaps between the logs its windows; the west face's two lowest logs parted - its face, where the
      // fire is lit (the Bartenura: "והוא המקום שמאחיזין בו את האור"); on top a floor of logs laid close, for the heifer and the priest
      // (Yachin). The woods: cedar, oren, cypress and smooth fig (3:8). MODEL CHOICE: its height, breadth and number of courses
      D.woods = [0x8e4c30, 0x6c5236, 0xa48664, 0x9c968a].map((c) => std(c, { roughness: 0.88, emissive: 0x000000, map: tm_barkTex(), bumpMap: tm_barkTex(), bumpScale: 1.2 }));   // BARK_TEX_603: עצים של ממש, בקליפה (עד עכשיו צבע אחד חלק)
      D.pyre = new Group(); D.olv.add(D.pyre);
      D.logs = [];
      const NL = 8, LS = 0.56, LR = 0.27;
      D.PH = NL * LS + 0.45;   // the deck's top over the pit's floor
      { let q = 17; const rn = () => { q = (q * 1664525 + 1013904223) >>> 0; return q / 4294967296; };
        const log = (len, m, x, y, z, alongX) => { const o = mk(new CylinderGeometry(LR, LR * 1.05, len, 9), m, D.pyre); o.position.set(x, y, z); if (alongX) o.rotation.z = Math.PI / 2; else o.rotation.x = Math.PI / 2; D.logs.push(o); return o; };
        for (let k = 0; k < NL; k++) {
          const h = lerp(3.1, 2.05, k / (NL - 1)), y = LR + k * LS, len = 2 * h + 0.7, ax = k % 2 === 0;
          for (const s of [-1, 1]) {
            const m = D.woods[Math.floor(rn() * 4)];
            if (!ax && s < 0 && k < 2) { const l2 = len / 2 - 0.65; log(l2, m, -h, y, -len / 4 - 0.3, false); log(l2, m, -h, y, len / 4 + 0.3, false); }   // the west face parted
            else if (ax) log(len, m, 0, y, s * h, true); else log(len, m, s * h, y, 0, false);
          }
          if (k > 0 && k < NL - 1) for (let j = 0; j < 3; j++) log(0.9 + rn() * 1.2, D.woods[Math.floor(rn() * 4)], (rn() - 0.5) * h, y + 0.05, (rn() - 0.5) * h, rn() < 0.5);   // within
        }
        const top = LR + NL * LS - 0.1, hT = 2.05;
        for (let x = -hT; x <= hT + 1e-6; x += 2 * LR * 1.02) log(2 * hT + 0.6, D.woods[Math.floor(rn() * 4)], x, top, 0, false);   // the deck (logs along z)
        D.deckY = top + LR;
      }
      // the pit: a hollow in the ground, lined with stones - its rim (MODEL CHOICE: its size; its floor the ground's)
      D.pit = new Group(); D.olv.add(D.pit);
      { const R = 4.7; for (const [x, z, lx, lz] of [[0, -R, 2 * R + 0.6, 0.6], [0, R, 2 * R + 0.6, 0.6], [-R, 0, 0.6, 2 * R], [R, 0, 0.6, 2 * R]]) { const b = mk(new BoxGeometry(lx, 1.5, lz), stoneDk, D.pit); b.position.set(x, -0.05, z); }   // PIT_FLOOR_701: השפה יורדת אל תוך הקרקע (ההר משופע, ובמזרח נראה רווח תחתיה)
        // PIT_FLOOR_701 (הסריקה הכללית, 23.12.2026): רצפת הגת מונחת על שיפוע ההר (prime). עד כאן היא הייתה לוח ישר, וההר כיסה את חציה המערבי
        D.pitF = mk(new PlaneGeometry(2 * R - 0.6, 2 * R - 0.6, 14, 14).rotateX(-Math.PI / 2), std(0x4a4036, { roughness: 1 }), D.pit); D.pitF.receiveShadow = true; }
      // the ladder on the pyre's east side
      D.ladder = new Group(); D.olv.add(D.ladder);
      { const x0 = 3.55, x1 = 2.35, H = D.deckY;
        for (const z of [-0.45, 0.45]) { const r = rod(0.06, woodW, D.ladder); rodSet(r, new Vector3(x0, 0, z), new Vector3(x1, H + 0.6, z)); r.castShadow = true; }
        for (let y = 0.45; y < H; y += 0.6) { const u = y / (H + 0.6), r = mk(new CylinderGeometry(0.04, 0.04, 0.9, 6), woodW, D.ladder); r.rotation.x = Math.PI / 2; r.position.set(lerp(x0, x1, u), y, 0); } }
      // the house of immersion (3:7 "ובית טבילה היה שם"): a small house of stone, its door north (MODEL CHOICE: its size, place and door)
      D.tev = new Group(); D.olv.add(D.tev);
      { const W2 = 3.5, L2 = 3, H = 5.5;
        for (const [x, z, lx, lz] of [[0, L2, 2 * W2, 0.6], [-W2, 0, 0.6, 2 * L2], [W2, 0, 0.6, 2 * L2]]) { const b = mk(new BoxGeometry(lx, H, lz), stoneM, D.tev); b.position.set(x, H / 2, z); }
        for (const s of [-1, 1]) { const b = mk(new BoxGeometry(W2 - 1.1, H, 0.6), stoneM, D.tev); b.position.set(s * (W2 + 1.1) / 2, H / 2, -L2); }
        const lt = mk(new BoxGeometry(2.4, H - 3.6, 0.6), stoneM, D.tev); lt.position.set(0, 3.6 + (H - 3.6) / 2, -L2);
        const rf = mk(new BoxGeometry(2 * W2 + 0.6, 0.5, 2 * L2 + 0.6), stoneDk, D.tev); rf.position.y = H + 0.25; }
      // ---- the elders of Israel on the Mount (3:7 "וזקני ישראל היו מקדימים ברגליהם להר המשחה"): the people's kit's elders, in black,
      // their beards white and grey (MODEL CHOICE: eight, and where they stand)
      D.eld = [[-9.4, 2.6, 1.8], [-10.8, 1.2, 1.7], [-8.0, 0.6, 1.8], [-12.2, 3.0, 1.9], [-6.8, -1.6, 1.6], [-9.8, -1.2, 1.7]].map(([x, z, yaw], i) => {
        const K = kohen(9 + i, "parahElder" + (i + 3), [0x23232a, 0x2c2a28, 0x262a30][i % 3]); K.eld = [x, z, yaw]; return K; });
      // ---- the knife, the blood in his palm, the drops of the sprinkling
      D.knife = new Group(); G.add(D.knife);
      { const kn = tm_vkKnife(0.42, 0.064, 0.012, 0.17, 1); for (const [g, m] of [[kn.steel, tm_knifeSteel()], [kn.wood, woodW]]) mk(g.rotateX(Math.PI).translate(0, 0.1, 0), m, D.knife); }   // KNIVES_702: (עד כאן תיבה וגליל) החוד אל הצוואר, ‎-z
      D.palm = mk(new SphereGeometry(0.075, 10, 6).scale(1, 0.25, 1), bloodM);
      D.bdrops = [0, 1, 2, 3, 4].map(() => mk(new SphereGeometry(0.028, 6, 4), bloodM));
      D.flow = mk(new CylinderGeometry(0.02, 0.012, 1, 6), bloodM); D.fdrops = BKr.drops(24);   // BLOOD_KIT_501: (the flow into the palm - drops)
      // PARAH_CUT_501 (יוני, 9.12.2026: ״כשיש שחיטה צריך לראות שחיטה. משהו קורה לבהמה, משפריץ דם״): החתך בצוואר הפרה, והדם הניתז ממנו
      // בתחילת הקבלה (עד כאן רק הסכין והזרם אל כף היד). צורתם - בחירת מודל
      D.gash = mk(new SphereGeometry(1, 12, 6).scale(0.15, 0.05, 0.035), bloodM); D.gash.visible = false;
      D.spurt = Array.from({ length: 10 }, () => { const m = mk(new SphereGeometry(0.024, 6, 4), bloodM); m.visible = false; return m; });
      // ---- the lit bundle (אליתות - short thick pieces; חריות - palm branches), the cedar, the hyssop and the scarlet
      D.lite = new Group(); G.add(D.lite);
      D.liteA = new Group(); D.lite.add(D.liteA); D.liteC = new Group(); D.lite.add(D.liteC);
      for (let k = 0; k < 6; k++) { const s = mk(new CylinderGeometry(0.035, 0.04, 0.45, 6), D.woods[k % 4], D.liteA); s.position.set(Math.cos(k) * 0.05, 0.22, Math.sin(k) * 0.05); s.rotation.set(Math.cos(k * 3) * 0.15, 0, Math.sin(k * 3) * 0.15); }
      for (let k = 0; k < 4; k++) { const s = mk(new BoxGeometry(0.12, 1.2, 0.01), std(0x8a7a3e, { roughness: 0.9, side: DoubleSide }), D.liteC); s.position.set((k - 1.5) * 0.04, 0.6, 0); s.rotation.set(0.1 * k, k * 0.5, (k - 1.5) * 0.12); }
      D.liteF = ctx2.shared.liveFlame ? ctx2.shared.liveFlame(D.lite, 0, 0.55, 0, 0.14, 0.5, 0.9) : null;
      D.bundle = new Group(); G.add(D.bundle);
      { const c = mk(new CylinderGeometry(0.035, 0.04, 0.9, 7), cedarM, D.bundle); c.position.y = 0.45;
        mk(tm_hyssopG(3, 3, 0.66, 8), leafM, D.bundle).position.set(0.045, 0.2, 0.02);   // PROPS_702: האזוב, והצמר כרוך סביבם (עד כאן מקלות וטבעות)
        mk(tm_woolG(0.066, 0.34, 0.62, 6.5), leafM, D.bundle);
        D.tongue = mk(tm_woolTailG(0.46), leafM, D.bundle); D.tongue.position.set(0.066, 0.36, 0); }
      // ---- the fire: the altar's live flames (40-altar.js ctx2.shared.liveFlame) in the pyre - its face, its courses, its top; the smoke
      D.fl = [];
      if (ctx2.shared.liveFlame) {
        const add = (x, y, z, r, h, op, ph) => { const f = ctx2.shared.liveFlame(D.olv, x, y, z, r, h, op); f.userData.op0 = op; f.userData.w0 = f.userData.w; f.userData.h0 = f.userData.h; f.userData.y0 = y; f.userData.ph = ph; f.visible = false; D.fl.push(f); };
        add(-2.7, 0.25, 0, 0.5, 1.6, 0.95, 0);   // the face (west)
        for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; add(Math.cos(a) * 1.9, 0.3, Math.sin(a) * 1.9, 0.75, 3.2, 0.85, 1); }
        for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + 0.4; add(Math.cos(a) * 1.4, 2.0, Math.sin(a) * 1.4, 0.8, 3.6, 0.85, 2); }
        for (const [x, z] of [[-0.9, -1.1], [0.9, -0.9], [-0.8, 1.0], [0.8, 1.1], [0, 0]]) add(x, D.deckY - 0.3, z, 0.95, 4.2, 0.85, 3);
      }
      D.smokeT = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 64; const c = cv.getContext("2d"); const g2 = c.createRadialGradient(32, 32, 2, 32, 32, 31); g2.addColorStop(0, "rgba(255,255,255,0.9)"); g2.addColorStop(0.5, "rgba(255,255,255,0.4)"); g2.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g2; c.fillRect(0, 0, 64, 64); const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; return t; })();
      D.smoke = [];
      for (let k = 0; k < 22; k++) { const s = new Sprite(new SpriteMaterial({ map: D.smokeT, color: 0x6a6460, transparent: true, opacity: 0, depthWrite: false })); s.raycast = () => {}; s.userData.noPick = true; s.visible = false; D.olv.add(s); D.smoke.push(s); }
      D.split = mk(new BoxGeometry(0.12, 0.08, 1.9), std(0xff7a24, { emissive: 0xff5a10, emissiveIntensity: 1.4 }));   // the burst (3:10)
      // ---- the ash: the heap, the sticks or the stone mallets, the sieves (wood or stone); the three parts' jars and the watches' small ones
      // SCAN_702 (A-034): ערמה עגולה ולא אחידה, במרקם של אפר, ושברי פחם לא אחידים (עד כאן חרוט חלק וקוביות); וכל הבסיס ב־0
      D.heap = mk(tm_ashMound(2.2, 1.15, 16, 11), tm_ashMat({ base: "#756f69", spots: ["#5a554f", "#8a847c", "#a8a29a", "#c9c4bb"], char: 420 }), D.olv);
      D.heap2 = mk(tm_ashMound(0.9, 0.42, 10, 5), tm_ashMat({ base: "#9d9791", spots: ["#8b857e", "#aaa49c", "#bcb6ae", "#d6d1c8"], char: 0 }), D.olv);
      D.heapY = (r) => 1.15 * Math.pow(Math.max(0, 1 - (r / 2.2) ** 2), 1.3); const charG = [1, 2, 3, 4].map((k) => tm_charBit(0.14, k));
      D.coals = [];
      for (let k = 0; k < 14; k++) { const c = mk(charG[k % 4], charM, D.olv); c.rotation.set(k, k * 2, k * 3); D.coals.push(c); }
      D.bone = mk(new CylinderGeometry(0.06, 0.07, 0.5, 6), std(0xd8d0bc, { roughness: 0.9 }), D.olv); D.bone.rotation.z = Math.PI / 2;
      D.beaters = [0, 1].map(() => { const g2 = new Group(); G.add(g2); const st = mk(new CylinderGeometry(0.04, 0.05, 1.6, 10), woodW, g2); st.position.y = 0.6; const hd = mk(tm_vkBox(0.23, 0.23, 0.05, [[0.035, -0.18], [0.005, -0.15], [0, -0.09], [0.014, 0], [0, 0.09], [0.005, 0.15], [0.035, 0.18]], { top: true, bot: true, k: 3 }).rotateZ(Math.PI / 2), stoneDk, g2); hd.position.y = 0.78; const hs = mk(new CylinderGeometry(0.035, 0.035, 0.8, 10), woodW, g2); hs.position.y = 0.28; return { g: g2, st, hd, hs }; });   // MALLET_HELD_603 (דיווח משתמש, 15.12.2026: ״בחביטת אפר הפרה לרבי ישמעאל - בזמן החביטה המקבות נראים חתוכים״): הקת בתוך הידיים והראש בקצה - עד כה הקת התחילה כשמונה עשיריות אמה מעל הידיים, והראש ירד אל תוך הרצפה
      D.sieve = new Group(); G.add(D.sieve);
      { const sv = tm_sieveG(0.45, 0.15);   // SIEVE_702: (עד כאן גליל, ועיגול חלק וסתום במקום רשת)
        D.sieveW = mk(sv.wood, woodW, D.sieve); D.sieveMesh = mk(sv.net, std(0xb79a6a, { roughness: 1, side: DoubleSide }), D.sieve);
        D.sieveS = mk(tm_sieveStoneG(0.46, 0.13), stoneM, D.sieve); for (const m of [D.sieveW, D.sieveMesh, D.sieveS]) m.position.y = -0.07; }
      D.jars = [0, 1, 2].map(() => { const g2 = new Group(); D.olv.add(g2); mk(jarG, stoneDk, g2).scale.setScalar(0.8); const a = mk(new CylinderGeometry(0.23, 0.23, 0.02, 12), ashM, g2); a.position.y = 1.04; return g2; });
      D.small = new Group(); D.olv.add(D.small);
      for (let k = 0; k < 24; k++) { const j = mk(jarG, stoneM, D.small); j.scale.setScalar(0.34); j.position.set((k % 12) * 0.38 - 2.1, 0, Math.floor(k / 12) * 0.42); }
      // ---- the line of sight from his eye to the heichal's door (as 20-mount.js parahSight, drawn over everything)
      D.sight = new Group(); G.add(D.sight);
      { const lm = new MeshBasicMaterial({ color: 0x14285e, transparent: true, opacity: 0.95, depthWrite: false, depthTest: false });
        D.sightL = new Mesh(new CylinderGeometry(0.14, 0.14, 1, 10, 1, true), lm); D.sightL.renderOrder = 8; D.sightL.userData.noPick = true; D.sight.add(D.sightL);
        // SCAN_702 (A-031): תחילת הקו סגורה (עד כאן צינור פתוח, שנראה כקצה חץ), ושלט אומר מהו
        D.sightE = new Mesh(new SphereGeometry(0.14, 14, 10), lm); D.sightE.renderOrder = 8; D.sightE.userData.noPick = true; D.sight.add(D.sightE);
        const cv = document.createElement("canvas"), c = cv.getContext("2d"), fs = 46, font = "600 " + fs + "px 'Segoe UI', Arial, sans-serif", tx9 = "קו ראייתו — אל פתח ההיכל"; c.font = font;
        const w = Math.ceil(c.measureText(tx9).width) + 36, h = fs + 26; cv.width = w; cv.height = h; c.font = font; c.fillStyle = "rgba(20,40,94,0.86)"; c.beginPath(); if (c.roundRect) c.roundRect(0, 0, w, h, 14); else c.rect(0, 0, w, h); c.fill();
        c.fillStyle = "#ffffff"; c.textAlign = "center"; c.textBaseline = "middle"; c.direction = "rtl"; c.fillText(tx9, w / 2, h / 2 + 2);
        const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace; D.sightT = new Sprite(new SpriteMaterial({ map: tx, depthTest: false, transparent: true })); D.sightT.renderOrder = 46; D.sightT.raycast = () => {}; D.sightT.userData.noPick = true; D.sightT.center.set(0.5, 0); D.sightT.scale.set(0.62 * w / h, 0.62, 1); D.sight.add(D.sightT); }
      // the groups that stand in the courts move as one (58-warp.js), their things with them
      for (const g2 of [D.urn, D.ram, D.stick, D.hyssop]) g2.traverse((o) => { if (o !== g2) o.userData.noWarp = true; });
      // the materials that burn: the heifer's (its hide to coal) and the logs'
      D.burnM = [];
      if (D.cow) D.cow.G.traverse((o) => { if (o.isMesh && o.material && !D.burnM.includes(o.material)) D.burnM.push(o.material); });
      for (const m of D.burnM.concat(D.woods)) { m.userData.c0 = m.color.clone(); if (m.emissive) m.userData.e0 = m.emissive.clone(); }
      return D;
    };
    const CHAR = new Color(0x1a120c), GLOW = new Color(0xff5a1a);
    const burnSet = (list, b, g) => { for (const m of list) { if (!m.userData.c0) continue; m.color.copy(m.userData.c0).lerp(CHAR, b); if (m.emissive && m.userData.e0) { m.emissive.copy(m.userData.e0).lerp(GLOW, g); m.emissiveIntensity = 1; } } };
    // ===== THE TIMES (the walk's written seconds)
    const T = { be0: 0, shl0: 13, fill0: 17, fill1: 27, shlGo: 30, mt0: 35, mtWalk: 37, urn0: 45, thr: 47, hit: 50, take: 52.5, spr0: 65, out0: 76, olv0: 98, lay: 103, tev0: 108, tev1: 113.5, pyre0: 119, lift0: 126, lift1: 129, climb0: 130, slay0: 133.5, rcv: 135.5, sp0: 139, spD: 2.0, wipe1: 155, desc0: 156.6, light0: 160, ins: 166, out1: 167.5, burst: 181, step: 182.5, bundle: 185, decl: 187, wrap: 196, thr2: 197, ashT: 202, beat0: 202.5, div0: 220, carry: 228, end: 238 };
    // ZACHAR_SLOW_503 (דיווח מאוצריא, 13.12.2026: ״מה שקורה שם עם הזכר לא בדיוק הבנתי כיון שזה קצת מהר״; יוני: ״תעשה, ותדייק גם״): הקטע של
    // הזכר (פרה ג, ג) ארוך עכשיו בחמש שניות וחצי - הזריקה לקלל, ההכאה, הרתיעה לאחור והאפר הנשפך מן המסבך לאט, וכיתוב לכל שלב (המשנה
    // וברטנורא); כל מה שאחריו נדחה בהתאם
    { const Z0 = T.take; for (const k in T) if (k !== "spD" && T[k] > Z0) T[k] += 5.5; T.thr = 48.5; T.hit = 53.5; T.take = 58; }
    let P0 = null;   // the measured places (prime)
    const measure = () => {
      const O = OLV(), top = fl(O.x, O.z, 160, 260);
      const RP = SH.chuldaRamp || { zf: 364.5, yAt: (z) => -28 * Math.min(1, Math.max(0, (z - 335) / 29.5)) };
      const POOL = (SH.shiloach && SH.shiloach.POOL) || [-133, 535.1];
      const harE = (ctx2.CO && ctx2.CO.harE) || 353, GX = 228.5;
      const be = beitEven();
      const pyre = [O.x, O.z], tev = [O.x - 15, O.z + 14];
      return { O, top, RP, POOL, harE, GX, be, pyre, tev,
        shlY: fl(POOL[0], POOL[1] - 3.3, 40, 160), urnY: fl(GX + 0.6, 4.3, 20), chelY: fl(GX + 5, 2, 20),
        ox: [[POOL[0] + 3.4, POOL[1] - 5.6, -2.55], [POOL[0] - 1.6, POOL[1] - 6.6, 2.9]],
        // PARAH_ROPE_702 (סריקת ההדגמות, M-073: לרבי יוסי ישבו הילדים וגבם אל המים, והחבל ירד מחיקם דרך גופם ודרך הדלת - ומן העין של ההדגמה לא נראה כלום): השוורים עומדים וגבם אל שפת הבריכה,
        // הדלת בולטת מעט אל המים, והילדים יושבים בקצה, פניהם אל המים, ומשלשלים את הכוס בחבל מעל קצה הדלת. המקומות - בחירת מודל
        oxY: [[POOL[0] + 1.9, POOL[1] - 4.2, 3.09, POOL[0] + 1.6, POOL[1] - 0.75], [POOL[0] - 1.5, POOL[1] - 4.7, -3.08, POOL[0] - 1.35, POOL[1] - 1.55]] };
    };
    // ===== THE STATE AT SECOND t
    const _p = new Vector3(), _q = new Vector3(), _r = new Vector3();
    const oxPose = (o, x, z, yaw, mv, t, from) => {
      const y = fl(x, z, from, 160), ph = t * 1.1, PH = [0.25, 0.75, 0, 0.5];
      o.G.position.set(x, y, z); o.G.rotation.set(0, yaw, 0); o.G.visible = true;
      o.P.position.set(0, mv ? Math.abs(Math.sin(ph * Math.PI * 2)) * 0.03 : 0, 0); o.P.rotation.set(0, 0, 0); o.HG.rotation.set(mv ? Math.sin(ph * Math.PI * 4) * 0.04 : 0.05, 0, 0);
      if (typeof SH.oxLegs === "function") o.P.position.y = -SH.oxLegs(o, PH.map((p) => (mv ? 0.3 * Math.sin((ph + p) * Math.PI * 2) : 0)), PH.map((p) => (mv ? Math.max(0, Math.sin((ph + p) * Math.PI * 2 + 1.3)) * 0.55 : 0)));   // BEAST_702: הגוף על הפרסה הנמוכה
    };
    // PARAH_THROAT_502 (יוני, 10.12.2026: ״בשתי הקריאות (כנראה שהרחקת א הפרה וזה התרחק מהכהן)״ - הדם נטף מכף היד אל העצים): עד כאן
    // ״הגרון״ היה נקודה קבועה באוויר (X0 + 0.15), כאמה וחצי ממזרח לצוואר, והכהן עמד עוד אמה ורבע ממזרח לה, זקוף; ידו לא הגיעה אליה,
    // והטיפות ירדו מכף היד אל העצים. עכשיו הגרון הוא נקודה על הצוואר עצמו (בקבוצת הראש: בצד התחתון של הצוואר, סמוך לראש), והחתך, הסכין,
    // כף היד, הזרם והשפריץ יוצאים ממנו. הכהן כורע ממזרח לצווארה (״כהן עומד במזרח ופניו למערב״ - ג, ט), נוטה מעליו וידיו בגרון; אחרי
    // הקבלה הוא קם וחוזר למקומו להזאות. הראש מוטה פחות אל החזה (PT.r; היה 0.75), כדי שהגרון לא ייבלע בחזה; פניה עדיין למערב.
    // r - הטיית הראש; th - החתך, pa - כף היד, בקבוצת הראש; kd, ka - מקום הכהן מן הגרון (לרוחב הצוואר ולאורכו); lean, cr - נטייתו וכריעתו.
    // כולם בחירות מודל
    const PT = { r: 0.45, th: [-0.19, -0.31, 0.6], pa: [-0.16, -0.43, 0.72], kd: 1.3, ka: -1.2, yo: 0 };   // STAND_BENT_700: kd 1.3, ka -1.2 (1.6, -0.4 עד כאן) - עומד ליד הצוואר, מעט אל הגוף: כפוף מעליו, ראשו מעל הצוואר ולא בראש הפרה (נמדד בחמש אפשרויות)
    const TH = { th: new Vector3(), n: new Vector3(), tg: new Vector3(), pa: new Vector3(), s: new Vector3(), a: new Vector3(), pk: [0, 0], yk: 0 };
    const throatSet = () => {
      const o = D.cow; o.G.updateMatrixWorld(true); const M = o.HG.matrixWorld;
      TH.th.set(PT.th[0], PT.th[1], PT.th[2]).applyMatrix4(M); TH.pa.set(PT.pa[0], PT.pa[1], PT.pa[2]).applyMatrix4(M);
      // הניצב והמשיק בחתך: חתך הצוואר שם - אליפסה (57-add208.js, הצוואר: מ־(0, 0, 0) עד (0, -0.1, 0.92), חצי עומקו מ־0.45 עד 0.3, חצי רוחבו מ־0.33 עד 0.24)
      const u = clamp(PT.th[2] / 0.92, 0, 1), rv = 0.45 - 0.15 * u, rw = 0.33 - 0.09 * u, nx = PT.th[0] / (rw * rw), ny = (PT.th[1] + 0.1 * u) / (rv * rv);
      TH.n.set(nx, ny, 0).normalize().transformDirection(M); TH.tg.set(ny, -nx, 0).normalize().transformDirection(M);
      // גב הצוואר (הצד שאליו הכהן): ה־y של קבוצת הראש, שטוח
      TH.s.set(0, 1, 0).transformDirection(M); TH.s.y = 0; TH.s.normalize();
      const ax = -TH.s.z, az = TH.s.x, px = TH.th.x + TH.s.x * PT.kd + ax * PT.ka, pz = TH.th.z + TH.s.z * PT.kd + az * PT.ka;   // (ka - לאורך הצוואר; שלילי - אל הגוף)
      TH.a.set(ax, 0, az); TH.pk = [px, pz]; TH.yk = Math.atan2(TH.th.x - px, TH.th.z - pz) + PT.yo;
      return TH;
    };
    const _kx = new Vector3(), _ky = new Vector3(), _kz = new Vector3(), _km = new Matrix4();
    const basisQ = (q, X, Y, Z) => q.setFromRotationMatrix(_km.makeBasis(X, Y, Z));
    // כף היד המקבלת: שטוחה, האצבעות אל מחוץ לצוואר ומעט למטה (לא כהמשך האמה - כך נכנסו האצבעות בדלדול שתחת הצוואר); ברבע של קבוצת הנטייה שלו
    const _qW = new Quaternion(), _qL = new Quaternion(), _eK = new Euler(), _dH = new Vector3(), DOWN_ = new Vector3(0, -1, 0);
    const palmQ = (K) => { _dH.set(-TH.s.x, -0.3, -TH.s.z).normalize(); _qW.setFromUnitVectors(DOWN_, _dH); return _qL.setFromEuler(_eK.set(K.st.lean + (K.bw ? K.bw.th : 0), K.st.yaw, 0, "YXZ")).invert().multiply(_qW); };   // (STAND_BENT_700: וכיפוף המותניים)
    // the heifer bound and lying on her left side, her back to the east, her head to the south, her face turned west (3:9)
    const cowLie = (x, y, z, b) => {
      const o = D.cow; if (!o) return;
      o.G.position.set(x, y, z); o.G.rotation.set(0, 0, 0); o.G.visible = true;
      o.P.rotation.set(0, 0, -Math.PI / 2); o.P.position.set(-1.85, 0.62, 0); o.HG.rotation.set(PT.r, 0, 0);
      if (typeof SH.oxLegs === "function") SH.oxLegs(o, [-0.85, -0.85, 0.9, 0.9], [0.9, 0.9, 0.9, 0.9]);
      const s = 1 - 0.55 * (b || 0); o.P.scale.set(s, 1 - 0.4 * (b || 0), 1);
    };
    const hideAll = () => {
      for (const k of ["P", "H1", "H2", "E1", "E2", "C1", "C2"]) if (D[k]) D[k].G.visible = false;
      for (const K of D.eld) K.G.visible = false;
      if (D.cow) D.cow.G.visible = false;
      for (const x of D.oxen || []) x.o.G.visible = false;
      for (const k of ["beV", "cup1", "cup2", "cupW", "cupAsh", "hyssop", "urn", "ram", "ramRope", "ramRope2", "stick", "olv", "knife", "palm", "flow", "lite", "bundle", "sight", "split", "sieve"]) if (D[k]) D[k].visible = false;
      for (const a of [D.drops, D.ropes, D.ashFall, D.bdrops, D.beaters.map((b) => b.g), D.jars, D.spurt]) for (const o of a) o.visible = false;
      if (D.gash) D.gash.visible = false;
      D.small.visible = false;
    };
    // a cup held in the left hand, its water and (when given) the ash on it
    const cupIn = (K, cup, ash) => { handW(K, LH, _p); cup.position.set(_p.x, _p.y - 0.05, _p.z); cup.visible = true; if (ash != null) { D.cupW.position.set(_p.x, _p.y + 0.13, _p.z); D.cupW.visible = true; D.cupAsh.position.set(_p.x, _p.y + 0.14, _p.z); D.cupAsh.visible = ash; } };
    const holdCup = (K) => reachL(K, LH, 0.16, KF.sy - 0.55, 0.36, "flat");
    // RIDERS_HOP_702 (M-111, סריקת ההופעות, 29.12.2026; יוני: ״כשהם יורדים הם פתאום משתנים״): הילד קם מישיבתו על הדלת ויורד בקפיצה קלה אל צד השור (v: 0 על הדלת, 1 על הקרקע); והעלייה - אותה דרך, בחזרה
    const _hop = new Vector3();
    const hopOff = (K, X, q, yg, ya, yb, v) => {
      X.o.G.updateMatrixWorld(true); _hop.set(0, 0, 0).applyMatrix4(X.rc.matrixWorld); const a = sm(v / 0.35), h = clamp((v - 0.35) / 0.65, 0, 1), hs = sm(h);
      stand(K, lerp(_hop.x, q[0], hs), lerp(_hop.y - 0.75 * (1 - a), yg, Math.pow(h, 2.4)) + 0.5 * Math.sin(Math.PI * h), lerp(_hop.z, q[1], hs), lerpA(ya, yb, sm(v)), 0);
    };
    // PARAH_WALKS_701 (הסריקה הכללית, 23.12.2026 - בדיקת קפיצות המקום): בשריפת הפרה, הכהן ושני העוזרים קפצו לעין ממקום למקום - שלוש עד עשר אמות - בכל פעם
    // שמעשה אחד נגמר ואחר התחיל (וגם כשהפרה פנתה בדרכה: המוליך והמחמר זזים עמה). עכשיו מי שמקומו התחלף פוסע אליו (3.5 עד 8 אמות בשנייה), ופוסע מעל שפת
    // הגת כשהיא בדרכו. קפיצה בזמן (הזזת הסרגל), או מעבר למקום אחר (יותר מ־14 אמות) - מיד, כמקודם
    let tNow = NaN;
    const rimUp = (x, z) => { const m = Math.abs(Math.max(Math.abs(x - P0.pyre[0]), Math.abs(z - P0.pyre[1])) - 4.7), u = clamp((m - 0.35) / 0.55, 0, 1); return 0.72 * (1 - u * u * (3 - 2 * u)); };
    const easer = (K) => {
      const E = { t: NaN, x: 0, z: 0, yaw: 0, tb: NaN, xb: 0, zb: 0, yb: 0, on: false, off: -9 };
      return (x, y, z, yaw) => {
        const t = tNow;
        if (t !== E.t) { E.tb = E.t; E.xb = E.x; E.zb = E.z; E.yb = E.yaw; E.onb = E.on; E.t = t; }   // תמונה חדשה: מן המקום שבו נראה בתמונה הקודמת
        const dt = t - E.tb, dx = x - E.xb, dz = z - E.zb, d = Math.hypot(dx, dz), go = dt > 0 && dt < 0.6 && t >= T.olv0 && d < 14 && d > (E.onb ? 0.02 : 0.6);
        E.on = go;
        let w = yaw;
        if (go) {
          const st = Math.min(d, clamp(d / 0.9, 3.5, 8) * dt); x = E.xb + dx / d * st; z = E.zb + dz / d * st; w = Math.atan2(dx, dz); E.off = t;
          if (d > 0.6 || Math.abs(y - fl(x, z, 160, 260)) > 1.2) y = Math.max(y > P0.top + 1.5 ? y : -1e9, fl(x, z, 160, 260) + rimUp(x, z) + Math.abs(Math.sin(t * 7.5)) * 0.04);
        }
        if (dt > 0 && dt < 0.6 && t - E.off < 0.6) { const q = Math.atan2(Math.sin(w - E.yb), Math.cos(w - E.yb)); yaw = E.yb + q * (1 - Math.exp(-dt * 11)); }
        E.x = x; E.z = z; E.yaw = yaw;
        return [x, y, z, yaw];
      };
    };
    const apply = (t) => {
      tNow = t; if (D && D.P && !D.P.ease) for (const K of [D.P, D.H1, D.H2]) K.ease = easer(K);
      if (D && D.fdrops) D.fdrops.begin();
      try { applyIn(t); } finally { if (D && D.fdrops) D.fdrops.end(); }
    };
    const seat = (X, back) => { X.bed.position.z = back ? -0.45 : 0; X.rc.position.z = back ? -1.22 : -0.25; X.rc.rotation.y = back ? Math.PI : 0; };   // PARAH_ROPE_702: פניו אל המים, בקצה הדלת
    const applyIn = (t) => {
      if (!D || !P0) return;
      hideAll();
      const A = P0, yose = SH.parahYose.mode === "yose", yTake = yose || SH.parahYose.mode === "rambam";   // (the filling as Rabbi Yose; the taking as he and the Rambam)
      // ---------- א. BEIT HAEVEN (0 - 13), and ד. the sprinkling on him (65 - 76)
      if (t < T.shl0 || (t >= T.spr0 && t < T.out0)) {
        const be = A.be, [cx, cz] = be.c, [dx, dz] = be.d, yaw = Math.atan2(dx, dz), y = be.y;
        D.beV.visible = true; { const q = typeof WARP !== "undefined" && WARP.h ? WARP.h(cx - dx * 2.8, cz - dz * 2.8) : [cx - dx * 2.8, cz - dz * 2.8]; D.beV.position.set(q[0], y, q[1]); }   // (left by the warp - set where a figure there is shown) D.beV.rotation.y = yaw;
        if (t < T.shl0) {
          stand(D.P, cx - dx * 1.2, y, cz - dz * 1.2, yaw + 0.5 * Math.sin(t * 0.25), 0); rest(D.P);
        } else {
          // the child at the door, the hyssop dipped in the cup and shaken toward him (the Rambam 2:7)
          const u = t - T.spr0;
          stand(D.P, cx + dx * 3.7, y, cz + dz * 3.7, yaw, 0); rest(D.P);
          stand(D.C1, cx + dx * 6.4, y, cz + dz * 6.4, yaw + Math.PI, 0); holdCup(D.C1); cupIn(D.C1, D.cup1, true);
          const k = u % 2.4, up = k < 0.8 ? 0 : k < 1.3 ? (k - 0.8) / 0.5 : 1 - clamp((k - 1.6) / 0.8, 0, 1);
          reachL(D.C1, RH, -0.1, KF.sy - 0.5 + up * 0.75, 0.34 + up * 0.2, "grip");
          handW(D.C1, RH, _p); D.hyssop.position.copy(_p); D.hyssop.rotation.set(0.4 + up * 0.9, D.C1.st.yaw, 0); D.hyssop.visible = true;
          if (k > 1.25 && k < 1.75) D.drops.forEach((d, i) => { const f = (k - 1.25) / 0.5; d.position.set(lerp(_p.x, D.P.st.x, f) + (i - 2) * 0.05, _p.y + 0.4 + f * 0.3 - f * f * 0.9 + i * 0.03, lerp(_p.z, D.P.st.z, f) + (i - 2) * 0.04); d.visible = true; });
        }
      }
      // ---------- ב. THE SHILOACH (13 - 35): the oxen at the pool; the children go down and fill, or let down the cups from their places
      else if (t < T.mt0) {
        const [px, pz] = A.POOL, HD = 0.85;   // RIDERS_HOP_702: משך הירידה מן השור, והעלייה עליו
        D.oxen.forEach((X, i) => {
          seat(X, yose); const [ox, oz, oy, wx, wz] = (yose ? A.oxY : A.ox)[i], ry0 = T.fill0 + 3.5, ry1 = T.shlGo - 0.8, go = t > T.shlGo, P = way([[ox, oz], [ox + (i ? 2 : 0.5), oz - 6], [px + 8, pz - 18]]), s = go ? (t - T.shlGo) * 1.4 : 0, q = go ? along(P, s) : [ox, oz, oy];
          oxPose(X.o, q[0], q[1], go ? lerpA(oy, q[2], clamp(s / 2, 0, 1)) : oy, go, t, 40);
          const K = i ? D.C2 : D.C1, cup = i ? D.cup2 : D.cup1, down = !yose && t > T.fill0 && t < T.fill1;
          X.rc.visible = !down; X.cup.visible = !down && !(yose && t > ry0 && t < ry1);
          if (down) {
            // he goes down by the ox's side to the water, dips the cup and comes back (MODEL CHOICE: the way)
            // SHILOACH_501 (יוני, 9.12.2026: ״הם פונים ימינה במקום שמאלה לכיוון השילוח״): the oxen stand with their backs to the pool - he goes
            // down by his ox's outer side and back to the water's edge (until now forward, away from it)
            const side = fwd(ox, oz, oy, -0.2, i ? -1.6 : 1.6), edge = [lerp(px, ox, 0.42), lerp(pz, oz, 0.42)], P2 = way([side, edge]);
            const u = t - T.fill0, mid = (T.fill1 - T.fill0) / 2, v2 = Math.max(1.3, P2.len / (mid - 1.2 - HD)), s2 = clamp(u < mid ? (u - HD) * v2 : P2.len - (u - mid - 1.2) * v2, 0, P2.len), hv = u < HD ? u / HD : u > 2 * mid - HD ? (2 * mid - u) / HD : 1;
            const q2 = along(P2, s2), at = s2 >= P2.len - 0.01, yy = fl(q2[0], q2[1], 40, 160);
            if (hv < 1) hopOff(K, X, q2, yy, oy, u < mid ? q2[2] : q2[2] + Math.PI, hv);
            else stand(K, q2[0], yy + (at ? 0 : Math.abs(Math.sin(t * 8)) * 0.03), q2[1], at ? oy : u < mid ? q2[2] : q2[2] + Math.PI, at ? 0.35 : 0);
            if (at) reachL(K, LH, 0.12, KF.sy - 1.35, 0.55, "flat"); else holdCup(K);
            rest(K, RH);
            cupIn(K, cup, null);
          } else if (yose && t > ry0 && t < ry1) {
            // Rabbi Yose: from his place he lets the cup down on a rope, fills it and draws it up (PARAH_ROPE_702: over the door's edge - to the water before him; the act - while its caption stands)
            const u = (t - ry0 - i * 0.35) / (ry1 - ry0 - 0.35), dn = sm(u < 0.36 ? u / 0.36 : u < 0.58 ? 1 : 1 - (u - 0.58) / 0.42), a = clamp(dn / 0.08, 0, 1), b = clamp((dn - 0.08) / 0.92, 0, 1);
            let wy = A.shlY; try { const k = SH.shiloach.kit(); if (k && k.lake) wy = k.lake.y; } catch (_) {}
            X.o.G.updateMatrixWorld(true); _p.set(0, 0.18, 0.3).applyMatrix4(X.rc.matrixWorld); _r.set(0, 0.08, 0.5).applyMatrix4(X.rc.matrixWorld);
            if (b > 0) _q.set(lerp(_r.x, wx, b), lerp(_r.y, wy + 0.04, b), lerp(_r.z, wz, b)); else _q.copy(_p).lerp(_r, a);
            if (b > 0) { rodSet(D.ropes[i], _p, _r); rodSet(D.ropes[i + 2], _r, _q); } else rodSet(D.ropes[i], _p, _q);
            cup.position.copy(_q); if (b > 0) cup.position.y -= 0.12 * Math.min(1, b * 8); cup.visible = true;
          }
        });
      }
      // ---------- ג. AT THE MOUNT (35 - 45): before the western gate of Chulda they get down and walk
      else if (t < T.urn0) {
        const RP = A.RP, zs = RP.zf - 14;
        D.oxen.forEach((X, i) => {
          const x = i ? 1.6 : -1.6, s = clamp(T.mt0 + 1.5 - t, 0, 1.5) * 1.3, mv = t < T.mt0 + 1.5;
          seat(X, false); oxPose(X.o, x, zs + s, Math.PI, mv, t, 10);
          const off = t > T.mtWalk; X.rc.visible = !off; X.cup.visible = !off;
          if (off) { const K = i ? D.C2 : D.C1, P = way([[x + (i ? 1.4 : -1.4), zs], [x * 0.6, zs - 9]]); if (t < T.mtWalk + 0.85) { const q = along(P, 0); hopOff(K, X, q, fl(q[0], q[1], 10, 120), Math.PI, q[2], (t - T.mtWalk) / 0.85); } else walkK(K, P, t, T.mtWalk + 0.95, 1.3, 10, Math.PI); holdCup(K); rest(K, RH); cupIn(K, i ? D.cup2 : D.cup1, null); }
        });
      }
      // ---------- ג. THE URN AND THE RAM at the gate of the women's court (45 - 65)
      else if (t < T.spr0) {
        const GX = A.GX, uy = A.urnY, cy = A.chelY;
        D.urn.visible = true; D.urn.position.set(GX + 0.6, uy, 4.3); D.urn.rotation.y = Math.PI;
        const K = D.C1, kx = GX + 3.2, kz = 2.6;
        stand(K, kx, fl(kx, kz, 20), kz, -Math.PI / 2 + 0.55, 0); holdCup(K); cupIn(K, D.cup1, t > T.take + 1.2);
        stand(D.C2, kx + 1.6, fl(kx + 1.6, -1.2, 20), -1.2, -Math.PI / 2 + 0.2, 0); reachL(D.C2, LH, 0.16, KF.sy - 0.55, 0.36, "flat"); rest(D.C2, RH); cupIn(D.C2, D.cup2, null);
        const mouth = _r.set(GX + 0.6, uy + 1.62, 4.3);
        if (!yTake) {
          // the ram east of the urn, the rope between its horns to the stick
          const back = win(t, T.hit + 0.15, T.hit + 2.8) * 1.6, rx = GX + 4.6 + back, rz = 4.6;
          D.ram.visible = true; D.ram.position.set(rx, fl(rx, rz, 20), rz); D.ram.rotation.y = -Math.PI / 2; { const mv = back > 0.01 && back < 1.59; D.ramL.set(mv ? { pose: "walk", ph: -back * 9 } : {}); }
          const horn = _q.set(rx - D.ramTie.z, D.ram.position.y + D.ramTie.y, rz + D.ramTie.x);
          let tip;
          if (t < T.thr) { handW(K, RH, _p); D.stick.position.copy(_p); D.stick.rotation.set(0, 0, 0.9); reachL(K, RH, -0.2, KF.sy - 0.2, 0.3, "grip"); }
          else if (t < T.hit + 0.15) {
            const f = win(t, T.thr, T.thr + 1.5); handW(K, RH, _p);
            D.stick.position.set(lerp(_p.x, mouth.x, f), lerp(_p.y, mouth.y - 1.2, f) + Math.sin(f * Math.PI) * 0.8, lerp(_p.z, mouth.z, f)); D.stick.rotation.set(0, 0, lerp(0.9, 0.12, f));
            if (t < T.thr + 0.9) reachL(K, RH, -0.15, KF.sy + 0.15, 0.6, "grip"); else if (t > T.hit - 1.2) reachL(K, RH, -0.1, KF.sy - 0.25, 0.85, "flat"); else rest(K, RH);
          } else {
            // struck - it draws back, and the stick comes out of the urn with the ash on its tangle
            const f = win(t, T.hit + 0.15, T.hit + 2.8); D.stick.position.set(lerp(mouth.x, GX + 2.4, f), lerp(mouth.y - 1.2, fl(GX + 2.4, 4.4, 20) + 0.05, f) + Math.sin(f * Math.PI) * 0.5, lerp(mouth.z, 4.4, f)); D.stick.rotation.set(0, 0, lerp(0.12, 1.5, f));
            if (t > T.take && t < T.take + 1.2) reachL(K, RH, 0.05, KF.sy - 1.25, 0.55, "rest"); else if (t >= T.take + 1.2 && t < T.take + 2.2) reachL(K, RH, 0.1, KF.sy - 0.42, 0.4, "rest"); else rest(K, RH);
            if (t > T.take) K.L.rotation.x = K.st.lean = t < T.take + 1.2 ? 0.45 * win(t, T.take, T.take + 0.5) : 0.45 * (1 - win(t, T.take + 1.2, T.take + 1.6));
            D.ashFall.forEach((a, i) => { const k = (t - T.hit - 1.2) * 0.8 - i * 0.12; if (k > 0 && k < 1) { a.position.set(D.stick.position.x + (i - 2.5) * 0.05, D.stick.position.y + 1.4 - k * 1.2, D.stick.position.z + (i % 2) * 0.05); a.visible = true; } });
          }
          D.stick.visible = true; D.stickAsh.visible = t > T.hit && t < T.take + 0.9;
          tip = new Vector3(-Math.sin(D.stick.rotation.z) * 1.5, Math.cos(D.stick.rotation.z) * 1.5, 0).add(D.stick.position);
          if (t >= T.thr) ropeOver(horn, tip);
        } else {
          // Rabbi Yose: he takes of the ash himself and puts it on the water
          const f = t < T.thr + 0.5 ? 0 : t < T.thr + 2.5 ? win(t, T.thr + 0.5, T.thr + 1.6) : 1 - win(t, T.thr + 3, T.thr + 4);
          if (t > T.thr + 0.5 && t < T.thr + 5) { reach(K, RH, _p.set(lerp(K.st.x - 0.3, mouth.x + 0.15, f), lerp(K.st.y + 1.2, mouth.y + 0.05, f), lerp(K.st.z - 0.4, mouth.z, f)), "rest"); K.L.rotation.x = K.st.lean = 0.25 * f; } else rest(K, RH);
          cupIn(K, D.cup1, t > T.thr + 4.4);
        }
      }
      // ---------- ה. THE GOING OUT by the eastern gate, on the ramp (76 - 98)
      else if (t >= T.out0 && t < T.olv0) {
        const x0 = A.harE - 20, P = way([[x0, 0], [A.harE + 60, 0]]), v = 2.1, u = t - T.out0 - 1;
        const at = (dx, dz) => { const q = along(P, u * v + dx); return [q[0], dz]; };
        // GATE_LANE_702 (סריקת ההדגמות, M-081): דלתות השער המזרחי פתוחות לתוכו, וביניהן שלוש אמות ושני שלישים - כולם עוברים שם. עד כאן עבר המסייע המוליך את הפרה דרך כנף הדלת
        const c = at(4.2, 0.35); oxPose(D.cow, c[0], c[1], Math.PI / 2, u > 0, t, 5);
        const h1 = at(7.1, -1.15); walkK(D.H1, way([[h1[0] - 0.01, h1[1]], [h1[0], h1[1]]]), 1, 0, 0, 5); D.H1.G.position.y += u > 0 ? Math.abs(Math.sin(t * 7.5)) * 0.04 : 0; stand(D.H1, D.H1.st.x, D.H1.G.position.y, h1[1], Math.PI / 2, 0); reachL(D.H1, RH, -0.3, KF.sy - 0.6, 0.3, "grip"); rest(D.H1, LH);   // (ביד שלצד הפרה)
        const p = at(0.4, 0.3); stand(D.P, p[0], fl(p[0], p[1], 5) + (u > 0 ? Math.abs(Math.sin(t * 7.5 + 1)) * 0.04 : 0), p[1], Math.PI / 2, 0); rest(D.P);
        const h2 = at(-1.8, 1.05); stand(D.H2, h2[0], fl(h2[0], h2[1], 5) + (u > 0 ? Math.abs(Math.sin(t * 7.5 + 2)) * 0.04 : 0), h2[1], Math.PI / 2, 0); rest(D.H2);
        // the rope from the helper's hand to the heifer's head
        leadRope(D.H1, RH);
      }
      // ---------- ו. ON THE MOUNT OF ANOINTING (98 - 238)
      else if (t >= T.olv0) {
        const O = A.O, Y = A.top, [X0, Z0] = A.pyre, [TX, TZ] = A.tev, dk = Y + D.deckY;
        D.olv.visible = true; D.olv.position.set(X0, Y, Z0);
        const COWP = () => way([[X0 - 34, Z0 - 6], [X0 - 16, Z0 - 9], [X0 + 2, Z0 - 9.5], [X0 + 6.8, Z0 - 6], [X0 + 6.6, Z0 + 2.2]]);
        D.tev.position.set(TX - X0, fl(TX, TZ, 160, 260) - Y, TZ - Z0);
        for (const K of D.eld) { const [ex, ez, ey] = K.eld, x = X0 + ex, z = Z0 + ez; stand(K, x, fl(x, z, 160, 260), z, ey, 0); }
        const ashed = t >= T.ashT;
        D.pyre.visible = !ashed; D.ladder.visible = true;
        // LADDER_OFF_702 (M-113): אחרי שהכהן ירד מן הסולם, שני המסייעים נוטלים אותו משני צדיו, נושאים אותו זקוף אל מחוץ לגת, ומשכיבים אותו על הארץ במזרח (עד כאן נעלם לעינינו שתי שניות
        // אחרי הירידה). מי שנוטל אותו, הדרך, המקום והזמנים - בחירת מודל. x - מקום הרגל, th - הנטייה מן האנך מזרחה, s - מקום האחיזה לאורך השלב
        const LA0 = Math.atan2(1.2, D.deckY + 0.6), LL = Math.hypot(1.2, D.deckY + 0.6), LT = T.light0 + 4.0, LDT = 6.6, LD = (() => {
          const u = clamp((t - LT) / LDT, 0, 1), up = sm(u / 0.13), go = sm((u - 0.12) / 0.5), dn = sm((u - 0.6) / 0.4), x = lerp(3.55, 9.0, go);
          const gy = (q) => fl(X0 + q, Z0, 160, 260) - Y, th = lerp(lerp(-LA0, 0.06, up), Math.PI / 2 - (dn > 0 ? Math.atan2(gy(9.0 + LL) - gy(9.0), LL) : 0) - 0.02, dn), s = Math.min(1.62 / Math.max(0.05, Math.cos(th)), 4.7);
          const y = u > 0 ? lerp(0, gy(x), go) + rimUp(X0 + x + s * Math.sin(th) - 0.05, Z0) * up + 0.28 * up * (1 - sm((u - 0.58) / 0.06)) : 0;   // (מעל שפת הגת - עולה עם הנושאים)
          return { u, dn, x, y, th, s, P: (z, ds, o) => o.set(X0 + x + (s + ds) * Math.sin(th), Y + y + (s + ds) * Math.cos(th), Z0 + z) }; })();
        { const f = -LD.th - LA0; D.ladder.rotation.z = f; D.ladder.position.set(LD.x - 3.55 * Math.cos(f), LD.y - 3.55 * Math.sin(f), 0); }
        // the fire's strength: lit at its face, the courses, the top; it bursts; it dies down
        const fire = t < T.ins ? 0 : ashed ? 0 : Math.min(win(t, T.ins, T.ins + 8), 1 - 0.75 * win(t, T.thr2 + 2, T.ashT));
        const lvl = [win(t, T.ins, T.ins + 2), win(t, T.ins + 1.5, T.ins + 6), win(t, T.ins + 4, T.ins + 10), win(t, T.ins + 8, T.burst - 1)];
        const fall = win(t, T.ashT - 2.4, T.ashT);   // SCAN_702 (A-034): קריסת העצים בסוף השריפה
        for (const f of D.fl) { f.position.y = f.userData.y0 * (1 - 0.9 * fall); const ph = f.userData.ph, k = lvl[ph] * (1 - 0.75 * win(t, T.thr2 + 2, T.ashT)) * (t >= T.burst && t < T.burst + 3 && ph === 3 ? 1.35 : 1); f.visible = !ashed && k > 0.02; f.userData.op = f.userData.op0 * k; f.userData.h = f.userData.h0 * (0.35 + 0.65 * k); f.userData.w = f.userData.w0 * (0.6 + 0.4 * k); }
        const burnt = win(t, T.ins + 4, T.ashT), cowB = win(t, T.burst - 6, T.ashT);
        burnSet(D.woods, burnt * 0.9, fire * 0.1); burnSet(D.burnM, cowB * 0.94, win(t, T.burst - 2, T.burst) * 0.12 * (1 - win(t, T.thr2 + 2, T.ashT)));
        D.smoke.forEach((s, i) => { const on = !ashed && fire > 0.05, k = (t * 0.22 + i / D.smoke.length) % 1; s.visible = on; if (!on) return; s.position.set(Math.sin(i * 2.1) * 0.8 + k * 4, D.deckY + 1 + k * 26, Math.cos(i * 1.7) * 0.8 - k * 2); const sz = 2.5 + k * 9; s.scale.set(sz, sz, 1); s.material.opacity = fire * 0.45 * (1 - k) * Math.min(1, k * 5); });
        // the heap, the coals, the bone (after it is burnt)
        { const hy = t < T.div0 ? 0.15 + 0.85 * win(t, T.ashT - 2.4, T.ashT) : 1 - 0.85 * win(t, T.div0 + 1, T.div0 + 6); D.heap.visible = t > T.ashT - 2.4; D.heap.position.set(0, D.lowA || 0, 0); D.heap.scale.set(0.6 + 0.4 * Math.min(1, hy / 0.6), hy, 0.6 + 0.4 * Math.min(1, hy / 0.6)); if (t >= T.div0) D.heap.scale.x = D.heap.scale.z = 1; }   // PARAH_WALKS_701: הבסיס על הקרקע (עד כאן הערמה הקטנה ריחפה כחצי אמה)
        D.heap2.visible = ashed && t > T.beat0 + 3; { const k2 = 0.4 + 0.6 * win(t, T.beat0 + 3, T.div0); D.heap2.position.set(-2.6, D.lowB || 0, 2.2); D.heap2.scale.setScalar(k2); }
        D.coals.forEach((c, i) => { c.visible = ashed && t < T.beat0 + 8 + i * 0.5; const r = 0.45 + (i % 5) * 0.3; c.position.set(Math.cos(i * 2.4) * r, D.heapY(r) + 0.02 + (D.lowA || 0), Math.sin(i * 2.4) * r); });
        D.bone.visible = ashed && t < T.beat0 + 11; D.bone.position.set(0.7, D.heapY(0.81) + 0.03 + (D.lowA || 0), -0.4);
        // the heifer: led up, bound, lifted onto the pyre and lying there; she burns
        if (D.cow) {
          if (t < T.lift0) {
            const P = COWP(), s = (t - T.olv0 + 1) * 2.0, q = along(P, s), mv = s > 0 && s < P.len;
            oxPose(D.cow, q[0], q[1], mv ? q[2] : -Math.PI / 2, mv, t, 160); D.cowQ = [q[0], q[1], mv ? q[2] : -Math.PI / 2, mv];
          } else {
            const f = win(t, T.lift0, T.lift1), x = lerp(X0 + 5.4, X0 - 0.45, f), z = lerp(Z0 + 2.2, Z0 - 0.15, f), y = lerp(fl(X0 + 5.4, Z0 + 2.2, 160, 260), dk, f) + Math.sin(f * Math.PI) * 0.8;
            const sink = (t > T.burst + 6 ? win(t, T.burst + 6, T.ashT) * 2.2 : 0) + (D.deckY - 0.6) * fall;
            cowLie(x, y - sink, z, cowB);
            if (ashed) D.cow.G.visible = false;
          }
        }
        if (t >= T.burst && t < T.burst + 3) { D.split.visible = true; D.split.position.set(X0 - 1.0, dk + 0.4, Z0); D.split.scale.set(1, 1, win(t, T.burst, T.burst + 0.6)); }
        // the logs sink as they burn
        for (const l of D.logs) l.scale.set(1 - 0.3 * burnt, 1, 1 - 0.3 * burnt);
        // SCAN_702 (A-034): בסוף השריפה העצים קורסים, והערמה עולה במקומם (עד כאן התחלפו בבת אחת)
        D.pyre.position.y = -1.2 * win(t, T.thr2 + 1, T.ashT - 2.2) - (D.deckY - 0.6) * fall;
        // SCAN_702 (M-063): שלושת הכדים והכדים הקטנים עומדים במקומם מתחילת עשיית האפר, והאפר עולה בהם בשעת החלוקה (עד כאן הופיעו מלאים בבת אחת, והקטנים - כמה שניות אחריהם)
        if (ashed) {
          const f9 = win(t, T.div0 + 0.6, T.div0 + 5);
          D.jars.forEach((j, i) => { j.visible = true; j.position.set(-1.35 + i * 1.5, fl(X0 - 1.35 + i * 1.5, Z0 + 3.4, 160, 260) - Y + 0.03, 3.4); j.rotation.y = 0; const a = j.children[1]; if (a) { a.visible = f9 > 0; a.position.y = lerp(0.25, 1.04, f9); } });
          D.jars[1].position.set(TX - X0 + 2.6, D.tev.position.y, TZ - Z0 - 3.6);
          D.small.visible = true; D.small.position.set(0.3, fl(X0 + 0.3, Z0 + 5.4, 160, 260) - Y, 5.25);   // (מחוץ לשפת הגת)
        }
        // ---- the priest
        const K = D.P, pe = [X0 + 1.45, Z0 + 0.6];
        const SVW = way([[X0 + 6.3, Z0 - 2.4], [X0 + 7.0, Z0 - 0.2], [X0 + 7.3, Z0 + 1.6], [X0 + 6.6, Z0 + 6.3], [X0 - 2.6, Z0 + 6.3], [X0 - 2.6, Z0 + 3.4]]), SVV = 3.9, SV0 = T.thr2 + 1.75, SV1 = SV0 + SVW.len / SVV;
        if (t < T.lay + 0.5) {
          // he comes up from the ramp's way to the elders by the house of immersion
          const P = way([[X0 - 30, Z0 + 1.8], [X0 - 22, Z0 + 3.2], [TX + 1.2, TZ - 6.2]]); walkK(K, P, t, T.olv0, 1.9, 160, 0); rest(K);
        } else if (t < T.tev0) {
          stand(K, TX + 1.2, fl(TX + 1.2, TZ - 6.2, 160, 260), TZ - 6.2, 0, 0); rest(K);
        } else if (t < T.tev1) {
          // he goes down into the house of immersion (unseen there), comes up and dries himself
          const u = t - T.tev0;
          // PARAH_TEVILA_702 (M-111, סריקת ההופעות, 29.12.2026): הוא נכנס פנימה אל צד הבית, ונסתר מאחורי הכותל, וחוזר משם (עד כאן נעלם בפתח, מול העין, והופיע בו)
          const IN = [[TX + 0.2, TZ - 2.6], [TX - 0.3, TZ - 1.5], [TX - 2.0, TZ - 0.8]];
          if (u < 3.2) { walkK(K, way([[TX + 1.2, TZ - 6.2], ...IN]), t, T.tev0, 2.6, 160); rest(K); }
          else { walkK(K, way([...IN.slice().reverse(), [TX + 0.6, TZ - 5.2]]), t, T.tev0 + 3.2, 2.5, 160, Math.PI); rest(K); }
        } else if (t < T.climb0) {
          const P = way([[TX + 0.6, TZ - 5.2], [X0 + 5.6, Z0 - 6.5], [X0 + 5.6, Z0 - 1.2]]); walkK(K, P, t, T.tev1, 1.9, 160, -Math.PI / 2); rest(K);
        } else if (t < T.slay0) {
          // up the ladder. LADDER_501 (יוני, 9.12.2026: ״הוא נכנס בתוך הסולם״): on its face, east of its rungs (the ladder leans west: its foot
          // at x 3.55, its head at 2.35 over the deck), his hands on its two rails; at its head he steps over onto the deck (until now he
          // went straight to his place on the deck, through the rungs)
          const LX = (y) => X0 + 3.55 - 1.2 * clamp((y - Y) / (D.deckY + 0.6), 0, 1), f = win(t, T.climb0, T.slay0 - 1.3), y = lerp(Y, dk, f), g = win(t, T.slay0 - 1.3, T.slay0 - 0.3);
          const TT = throatSet(), x = lerp(LX(y) + 0.42, TT.pk[0], g), z = lerp(Z0, TT.pk[1], g), wob = Math.sin(t * 6) * 0.2, yh = y + KF.sy + 0.1;   // PARAH_THROAT_502: אל מקומו ליד הצוואר
          stand(K, x, y, z, lerp(-Math.PI / 2, TT.yk, g), 0.08);
          if (g < 0.5) { reach(K, RH, _p.set(LX(yh + wob) + 0.04, yh + wob, Z0 - 0.45), "grip"); reach(K, LH, _q.set(LX(yh - wob) + 0.04, yh - wob, Z0 + 0.45), "grip"); } else rest(K);
        } else if (t < T.desc0) {
          // PARAH_THROAT_502: ליד הצוואר מן השחיטה עד סוף הקבלה; מזדקף וחוזר למקומו (pe) לפני ההזאות
          // STAND_BENT_700 (יוני, 20.12.2026 06:14: ״צריך להיות בעמידה! אפשר כיפוף, אבל בעמידה... שחיטה זה רק בעמידה״): עומד על שתי רגליו
          // וכפוף אל הצוואר, ככל ששתי ידיו צריכות (FK.stoopFor). עד כאן כרע (הדמות הונמכה 0.7 אל תוך המערכה, ונטתה חצי רדיאן)
          const TT = throatSet(), up = win(t, T.sp0 - 0.9, T.sp0 - 0.1), kn = t < T.sp0 - 0.9 ? win(t, T.slay0, T.slay0 + 0.5) : 1 - up;
          stand(K, lerp(TT.pk[0], pe[0], up), dk, lerp(TT.pk[1], pe[1], up), lerp(TT.yk, -Math.PI / 2 + 0.25, up), 0.08);
          const yehuda = SH.parahRecv.mode === "yehuda", throat = TT.th;
          FK.stoopFor(K, [[RH, _p.copy(throat).addScaledVector(TT.tg, 0.28).addScaledVector(TT.a, -0.15).addScaledVector(TT.n, 0.07)], [LH, TT.pa]], kn, { top: 1.2, dmax: 0.5 });   // (המותניים עד 69 מעלות והירכיים עד חצי אמה - כך ראשו נשאר מעל הצוואר)
          if (t >= T.rcv) { D.gash.visible = true; D.gash.position.copy(throat); basisQ(D.gash.quaternion, TT.tg, _ky.crossVectors(TT.n, TT.tg), TT.n); D.gash.scale.set(1, 0.4, 0.55); }
          const cupL = toW(K, _q.set(0.16, KF.sy - 0.5, 0.42)), cupR = toW(K, new Vector3(-0.14, KF.sy - 0.48, 0.44));
          if (t < T.rcv) {
            // the slaughter: the knife in his right hand across the throat, drawn to and fro; the left palm under it (or, Rabbi Yehuda: the right receives)
            const f = (t - T.slay0) / (T.rcv - T.slay0), saw = f > 0.3 ? Math.sin((f - 0.3) * Math.PI * 4) * 0.07 : 0;
            // (היד הימנית מצפון לשמאלית - פניו למערב; הלהב מן היד אל מעבר לחתך, על פני הצוואר)
            // KNIFE_GRIP_700 (יוני, 21.12.2026 00:53, על תמונת היד: ״למה הוא תופס את הסכין כך?״): עד כאן היד הגיעה אל המקום באגרוף שכיוונו
            // לפי הזרוע, והסכין כוונה לבדה מן היד אל מעבר לחתך - הלהב יצא מן האגרוף כלפי מטה, כפגיון. עכשיו היד אוחזת בניצב לאורך הסכין
            // (FK.holdAt, כתער המצורע): הניצב בתוך האגרוף, והלהב יוצא ממנו אל הצוואר, וחודו מעבר לחתך; פרק היד מאחורי היד, אל הגוף ולמעלה
            const hW = _p.copy(throat).addScaledVector(TT.tg, 0.28 + saw).addScaledVector(TT.a, -0.15).addScaledVector(TT.n, 0.07);
            _ky.copy(throat).addScaledVector(TT.tg, -0.16).addScaledVector(TT.n, 0.02).sub(hW).normalize();   // מן היד אל קצה הלהב
            const st0 = new Vector3(K.st.x, K.st.y, K.st.z), o0 = toL(K, st0.clone()), axL = toL(K, st0.clone().add(_ky)).sub(o0).normalize();
            const kW = FK.holdAt(K, RH, toL(K, hW.clone()), axL, new Vector3(-0.2, 0.5, -1), "grip", new Vector3());
            reach(K, LH, TT.pa, "flat", palmQ(K));
            D.knife.position.copy(kW); _kz.copy(TT.n).addScaledVector(_ky, -TT.n.dot(_ky)).normalize(); _kx.crossVectors(_ky, _kz); basisQ(D.knife.quaternion, _kx, _ky, _kz); D.knife.visible = true;
            if (f > 0.35) { D.gash.visible = true; D.gash.position.copy(throat); basisQ(D.gash.quaternion, TT.tg, _ky.crossVectors(TT.n, TT.tg), TT.n); D.gash.scale.set(Math.max(0.05, sm((f - 0.35) / 0.65)), 0.4, 0.55); }
          } else if (t < T.sp0) {
            const f = win(t, T.rcv, T.rcv + 1.5), back = t >= T.sp0 - 0.9;
            if (back) { reach(K, LH, cupL, "flat"); rest(K, RH); }
            else if (!yehuda) { reach(K, LH, TT.pa, "flat", palmQ(K)); rest(K, RH); }
            else if (t < T.rcv + 1.6) { reach(K, RH, TT.pa, "flat", palmQ(K)); rest(K, LH); }
            else { const g = win(t, T.rcv + 1.6, T.sp0 - 1.0); reach(K, RH, _p.set(lerp(TT.pa.x, cupL.x, g), lerp(TT.pa.y, cupL.y + 0.08, g), lerp(TT.pa.z, cupL.z, g)), "flat"); reach(K, LH, cupL, "flat"); }
            const hand = back || !yehuda || t >= T.rcv + 1.6 ? LH : RH;
            handW(K, hand, _p); if (!back && !(yehuda && t >= T.rcv + 1.6)) _p.addScaledVector(_dH, 0.07);   // (PARAH_THROAT_502: אמצע כף היד השטוחה, לא פרק היד)
            D.palm.position.set(_p.x, _p.y + 0.03, _p.z); D.palm.visible = true; D.palm.scale.setScalar(0.3 + 0.7 * f);
            if (f < 1) { D.fdrops.stream(_r.copy(throat).addScaledVector(TT.n, 0.03), _p.clone().add(new Vector3(0, 0.03, 0)), t, { n: 10, r: 0.018, splash: false }); }   // BLOOD_KIT_501: כטיפות
            // PARAH_CUT_501: the spurt in the first moment, beside the flow into the palm (PARAH_THROAT_502: out of the cut, along its normal)
            const su = t - T.rcv;
            // (PARAH_THROAT_502: גם הוא אל כף היד, בקשת קטנה מן החתך - הדם כולו בכף; עד כאן ניתז לצדדים וירד אל העצים)
            if (su < 1.3) D.spurt.forEach((m, k) => { const ph = (su * 1.6 + k * 0.11) % 1, a = (k % 5 - 2) * 0.05, hh = 0.12 + (k % 3) * 0.05; m.position.copy(throat).lerp(_p, ph).addScaledVector(TT.n, 4 * hh * ph * (1 - ph)).addScaledVector(TT.tg, a * Math.sin(ph * Math.PI)); m.visible = true; });
          } else {
            // seven sprinklings toward the Holy of Holies: the finger dipped in the left palm, the blood shaken westward, the finger wiped on the
            // heifer (the Rambam 3:2); at the end the hand wiped on her (3:9)
            reach(K, LH, cupL, "flat"); handW(K, LH, _q); D.palm.position.set(_q.x, _q.y + 0.03, _q.z); D.palm.visible = t < T.wipe1;
            const k = Math.floor((t - T.sp0) / T.spD), u = (t - T.sp0) - k * T.spD;
            if (k < 7) {
              const flank = _r.set(X0 + 0.55, dk + 0.95, Z0 - 0.5 + (k % 3) * 0.35);
              const up = toW(K, new Vector3(-0.22, KF.sy + 0.5, 0.62)), dip = _p.set(_q.x - 0.02, _q.y + 0.1, _q.z);
              let W2;
              if (u < 0.45) W2 = dip; else if (u < 1.0) { const g = win(u, 0.45, 0.85); W2 = new Vector3(lerp(dip.x, up.x, g), lerp(dip.y, up.y, g), lerp(dip.z, up.z, g)); }
              else if (u < 1.55) { const g = win(u, 1.0, 1.4); W2 = new Vector3(lerp(up.x, flank.x, g), lerp(up.y, flank.y, g), lerp(up.z, flank.z, g)); }
              else { const g = win(u, 1.55, 2.0); W2 = new Vector3(lerp(flank.x, dip.x, g), lerp(flank.y, dip.y, g), lerp(flank.z, dip.z, g)); }
              reach(K, RH, W2, "point");
              if (u > 0.8 && u < 1.6) D.bdrops.forEach((d, i) => { const g = (u - 0.8) / 0.8; d.position.set(up.x - g * 4.5 - i * 0.12, up.y + g * 0.6 - g * g * 1.6, up.z + (i - 2) * 0.08); d.visible = true; });
            } else {
              const g = win(t, T.sp0 + 7 * T.spD, T.wipe1);
              const rub = Math.sin(t * 7) * 0.16;   // WIPE_501 (יוני: ״לא רואים שהוא מקנח בגוף הפרה״): to and fro on her flank
              reach(K, RH, _p.set(X0 + 0.6 + rub, dk + 0.9, Z0 - 0.2), "flat"); if (t > T.sp0 + 7 * T.spD + 0.6) reach(K, LH, _q.set(X0 + 0.6 - rub, dk + 0.85 + g * 0.1, Z0 + 0.3), "flat");
            }
            D.sight.visible = t < T.wipe1; if (D.sight.visible) { const eye = toW(K, new Vector3(0, KF.sy + 0.42, 0.1)), door = O.door ? new Vector3(O.door[0], O.door[1], O.door[2]) : new Vector3(1.65, 30, 0); const st9 = eye.clone().lerp(door, 3.5 / eye.distanceTo(door)); rodSet(D.sightL, st9, door); D.sightE.position.copy(st9); D.sightT.position.copy(eye).lerp(door, 11 / eye.distanceTo(door)); D.sightT.position.y += 0.35; }
          }
        } else if (t < T.light0 + 0.5) {
          // down the ladder; the helper hands him the lit bundle
          // LADDER_501: down its face, his face to it (west), the hands on the rails
          const LX = (y) => X0 + 3.55 - 1.2 * clamp((y - Y) / (D.deckY + 0.6), 0, 1), g = win(t, T.desc0, T.desc0 + 0.9), f = win(t, T.desc0 + 0.9, T.light0 - 0.5), y = lerp(dk, Y, f);
          const x = lerp(pe[0], LX(y) + 0.42, g), z = lerp(pe[1], Z0, g), wob = Math.sin(t * 6) * 0.2, yh = y + KF.sy + 0.1;
          stand(K, x, y, z, f > 0.95 ? Math.PI / 2 : -Math.PI / 2, 0.08);
          if (g > 0.5 && f < 0.95) { reach(K, RH, _p.set(LX(yh + wob) + 0.04, yh + wob, Z0 - 0.45), "grip"); reach(K, LH, _q.set(LX(yh - wob) + 0.04, yh - wob, Z0 + 0.45), "grip"); } else rest(K);
        } else if (t < T.out1) {
          // round the pyre in the pit to its face (west); the bundle put in at the face's window
          const P = way([[X0 + 3.95, Z0 - 0.3], [X0 + 3.95, Z0 + 3.9], [X0 - 3.95, Z0 + 3.9], [X0 - 3.95, Z0 + 0.4]]), mv = walkK(K, P, t, T.light0 + 0.5, 1.6, 160, Math.PI / 2);
          const ins = !mv && t > T.ins - 1.2;
          if (ins) { K.L.rotation.x = K.st.lean = 0.35; reach(K, RH, _p.set(X0 - 2.9, Y + 0.55, Z0 + 0.1), "grip"); } else reachL(K, RH, -0.18, KF.sy - 0.5, 0.42, "grip");
          rest(K, LH);
          if (t < T.ins + 0.4) { handW(K, RH, _p); D.lite.position.copy(_p); D.lite.rotation.set(ins ? 0 : 0.4, K.st.yaw, ins ? 1.2 : 0); D.lite.visible = true; D.liteA.visible = SH.parahFire.mode !== "chariot"; D.liteC.visible = SH.parahFire.mode === "chariot"; }
        } else if (t < T.burst + 1.5) {
          // he stands far (within the pit) and watches (the Rambam 3:2; Yachin)
          const P = way([[X0 - 3.95, Z0 + 0.4], [X0 - 3.95, Z0 - 3.95], [X0 + 3.95, Z0 - 3.95], [X0 + 4.05, Z0 - 2.2]]); walkK(K, P, t, T.out1, 1.7, 160, -Math.PI / 2); rest(K);
        } else if (t < SV0) {
          // he goes out of the pit; the cedar, the hyssop, the scarlet; "...זה" three times; wound together and thrown
          const P = way([[X0 + 4.05, Z0 - 2.2], [X0 + 6.3, Z0 - 2.4]]); walkK(K, P, t, T.burst + 1.5, 1.3, 160, -Math.PI / 2 + 0.2);
          if (t > T.burst + 2.2 && t < T.burst + 2.9) K.G.position.y += Math.sin((t - T.burst - 2.2) / 0.7 * Math.PI) * 0.4;   // over the rim
          if (t < T.bundle) rest(K);
          else if (t < T.wrap) { const k = Math.floor((t - T.decl) / 3), u = (t - T.decl) - k * 3, lift = t > T.decl && k < 3 && u < 1.6 ? sm(u / 0.5) * (1 - sm((u - 1.1) / 0.5)) : 0; reachL(K, RH, -0.12, KF.sy - 0.45 + lift * 0.55, 0.45 + lift * 0.1, "grip"); reachL(K, LH, 0.2, KF.sy - 0.5, 0.4, "flat"); }
          else if (t < T.thr2) { reachL(K, RH, -0.05, KF.sy - 0.4, 0.42, "grip"); reachL(K, LH, 0.05, KF.sy - 0.38, 0.44, "flat"); }
          else { const g = win(t, T.thr2, T.thr2 + 0.5); reachL(K, RH, -0.15, KF.sy - 0.3 + g * 0.6, 0.45 + g * 0.3, "open"); rest(K, LH); }
          if (t >= T.bundle - 0.8) {
            if (t < T.thr2 + 0.35) { handW(K, RH, _p); D.bundle.position.copy(_p); D.bundle.rotation.set(0.3, K.st.yaw, 0.2); }
            else { const g = win(t, T.thr2 + 0.35, T.thr2 + 1.6); handW(K, RH, _p); D.bundle.position.set(lerp(_p.x, X0 - 0.2, g), lerp(_p.y, dk + 0.6, g) + Math.sin(g * Math.PI) * 2.2, lerp(_p.z, Z0, g)); D.bundle.rotation.set(g * 6, 0, g * 4); }
            D.bundle.visible = t < T.thr2 + 1.7; D.tongue.visible = t < T.wrap;
          }
        } else if (t < SV1) {
          // PARAH_WALKS_701: אחרי שהשליך אל תוך השריפה הוא הולך מחוץ לגת, מדרום, אל מקום הכבירה (עד כאן קפץ לשם בבת אחת, מעבר לערמת האפר)
          walkK(K, SVW, t, SV0, SVV, 160, Math.PI * 0.85); { const r = rimUp(K.st.x, K.st.z); K.st.y += r; K.G.position.y += r; } rest(K);
          D.bundle.visible = t < T.thr2 + 1.7 && D.bundle.visible;
        } else if (t < T.div0) {
          // the beating and the sifting: two priests strike the ash, the burning priest sifts (MODEL CHOICE: who)
          stand(K, X0 - 2.6, fl(X0 - 2.6, Z0 + 3.4, 160, 260), Z0 + 3.4, Math.PI * 0.85, 0.2);   // PIT_FLOOR_701: על שיפוע ההר
          const ish = SH.parahBeat.mode === "yishmael", u = t - T.beat0, shake = Math.sin(u * 9) * 0.08;
          reach(K, RH, _p.set(X0 - 2.6 + 0.45 + shake, Y + 1.35, Z0 + 2.55), "grip"); reach(K, LH, _q.set(X0 - 2.6 - 0.45 + shake, Y + 1.35, Z0 + 2.55), "grip");   // ARMS_SIDE_701: פניו צפונה - ימינו במזרח (עד כאן שתי הזרועות היו מוצלבות)
          D.sieve.visible = true; D.sieve.position.set(X0 - 2.6 + shake, Y + 1.3, Z0 + 2.45); D.sieveW.visible = D.sieveMesh.visible = !ish; D.sieveS.visible = ish;
          D.ashFall.forEach((a, i) => { const k = (u * 1.6 + i / 6) % 1; a.position.set(X0 - 2.6 + (i - 2.5) * 0.12, Y + 1.2 - k * 0.9, Z0 + 2.4 + (i % 2) * 0.1); a.visible = true; });
        } else {
          // the three parts (MODEL CHOICE: the vessels): one carried away to the chel, one set by the house of immersion, one in the watches'
          // small jars
          const u = t - T.div0;
          walkK(K, way([[X0 - 2.6, Z0 + 3.4], [X0 - 2.6, Z0 + 6.3], [X0 + 3.3, Z0 + 6.3], [X0 + 3.2, Z0 + 2.6]]), t, T.div0 + 0.2, 3.2, 160, t < T.div0 + 0.2 ? Math.PI * 0.85 : -Math.PI / 2 - 0.4);   // PARAH_WALKS_701: מחוץ לגת, מדרום לכדים
          { const r = rimUp(K.st.x, K.st.z); K.st.y += r; K.G.position.y += r; } rest(K);
        }
        // ---- the helpers: lead the heifer up; bind and lift her; hand him the bundles; beat the ash; carry the jar
        if (t < T.lift1 + 0.5) {
          if (t > T.lift0 - 0.5) { stand(D.H1, X0 + 3.6, fl(X0 + 3.6, Z0 + 3.4, 160, 260), Z0 + 3.4, -Math.PI * 0.75, 0.2); stand(D.H2, X0 + 4.0, fl(X0 + 4.0, Z0 + 0.6, 160, 260), Z0 + 0.6, -Math.PI * 0.4, 0.2); const c = D.cow.G.position; reach(D.H1, LH, _p.set(c.x + 0.3, c.y + 0.9, c.z + 0.6), "flat"); reach(D.H1, RH, _q.set(c.x + 0.5, c.y + 1.0, c.z - 0.4), "flat"); reach(D.H2, LH, _p.set(c.x + 0.4, c.y + 0.8, c.z - 0.9), "flat"); reach(D.H2, RH, _q.set(c.x + 0.6, c.y + 0.9, c.z - 1.6), "flat"); }
          else if (D.cowQ) {
            // the one leads her by a rope, before her at her left; the other goes behind her
            const [cx, cz, cy, mv] = D.cowQ, a = fwd(cx, cz, cy, 3.4, -1.3), b = fwd(cx, cz, cy, -3.6, 0.4), bob = mv ? Math.abs(Math.sin(t * 7.5)) * 0.04 : 0;
            stand(D.H1, a[0], fl(a[0], a[1], 160, 260) + bob, a[1], cy, 0); reachL(D.H1, LH, 0.25, KF.sy - 0.6, 0.45, "grip"); rest(D.H1, RH);
            stand(D.H2, b[0], fl(b[0], b[1], 160, 260) + bob, b[1], cy, 0); rest(D.H2);
            leadRope(D.H1, LH);
          }
        } else if (t < T.ashT) {
          stand(D.H1, X0 + 6.2, fl(X0 + 6.2, Z0 + 1.2, 160, 260), Z0 + 1.2, -Math.PI / 2, 0); rest(D.H1);
          stand(D.H2, X0 + 7.9, fl(X0 + 7.9, Z0 - 1, 160, 260), Z0 - 1, -Math.PI / 2 - 0.1, 0); rest(D.H2);   // (M-089: כאן, והדרך אל הכבירה מסביבם - הכהן אינו עובר בתוך אחד מהם)
          // LADDER_OFF_702: הולכים אל הסולם, אוחזים בו משני צדיו, ונושאים אותו; ובסוף מתכופפים, מניחים אותו וחוזרים למקומם
          if (t > T.light0 + 1.3 && t < LT + 13) [[D.H1, 1, [6.2, 1.2], T.light0 + 2.0, 2.2, LH], [D.H2, -1, [7.9, -1], T.light0 + 1.3, 2.5, RH]].forEach(([H, sd, P0h, ta, v, near]) => {
            const lift7 = () => { const r = rimUp(H.st.x, H.st.z); H.st.y += r; H.G.position.y += r; }, z7 = sd * 0.81, home = sd > 0 ? -Math.PI / 2 : -Math.PI / 2 - 0.1;
            const at7 = LD.P(sd * 0.45, 0, _r).x - 0.05 - 0.55 * LD.dn;   // (בסוף הסולם לפניו, והוא מתכופף אליו)
            if (t < LT - 0.55) { if (t > ta) { walkK(H, way([[X0 + P0h[0], Z0 + P0h[1]], [X0 + 4.9, Z0 + sd], [X0 + 3.22, Z0 + z7]]), t, ta, v, 160, -Math.PI / 2); lift7(); rest(H); } return; }
            if (t < LT + LDT + 0.6) {
              const w = sm((t - LT + 0.55) / 0.5), off = sm((t - LT - LDT) / 0.5);
              stand(H, at7, fl(at7, Z0 + z7, 160, 260), Z0 + z7, -Math.PI / 2 - sd * Math.PI * w, 0); lift7();
              const A7 = LD.P(sd * 0.45, 0, _p), B7 = LD.P(sd * 0.45, 0.4, _q), k = Math.min(w, 1 - off);
              FK.stoopFor(H, [[near, A7], [-near, B7]], k);
              if (w > 0.6 && off < 0.4) { reach(H, near, A7, "grip"); reach(H, -near, B7, "grip"); } else rest(H);
              return;
            }
            const xe = X0 + 9.0 + 4.7 * Math.sin(LD.th) - 0.6; walkK(H, way([[xe, Z0 + z7], [X0 + P0h[0], Z0 + P0h[1]]]), t, LT + LDT + 0.6, 2.2, 160, home); rest(H);
          });
          if (t > T.desc0 && t < T.light0 + 0.6) { reachL(D.H1, RH, -0.15, KF.sy - 0.3, 0.5, "grip"); handW(D.H1, RH, _p); D.lite.position.copy(_p); D.lite.rotation.set(0.2, D.H1.st.yaw, 0); D.lite.visible = true; D.liteA.visible = SH.parahFire.mode !== "chariot"; D.liteC.visible = SH.parahFire.mode === "chariot"; }
          if (t > T.burst + 1 && t < T.bundle) { stand(D.H2, X0 + 7.0, fl(X0 + 7.0, Z0 - 2.6, 160, 260), Z0 - 2.6, -Math.PI / 2 - 0.3, 0); reachL(D.H2, RH, -0.15, KF.sy - 0.3, 0.5, "grip"); handW(D.H2, RH, _p); D.bundle.position.copy(_p); D.bundle.rotation.set(0.3, D.H2.st.yaw, 0.2); D.bundle.visible = true; D.tongue.visible = true; }
        } else {
          const ish = SH.parahBeat.mode === "yishmael", u = t - T.beat0;
          [[D.H1, 1.6, -1.2, -Math.PI / 2 - 0.6, 0], [D.H2, -0.3, -2.0, -0.15, 1.3]].forEach(([H, dx, dz, yaw, ph], i) => {
            if (t > T.div0) {
              if (i) { stand(H, X0 + dx + 4, fl(X0 + dx + 4, Z0 + dz - 1, 160, 260), Z0 + dz - 1, yaw, 0); rest(H); return; }
              // PARAH_WALKS_701: העוזר הולך סביב הערמה אל הכד הראשון, אוחז בו בשפתו בשתי ידיו, מרים אותו, מסתובב ונושא אותו לפניו (עד כאן קפץ לשם, והכד ריחף
              // לצדו). מקומו, הזמנים והאחיזה - בחירת מודל
              const J = [X0 - 1.35, Z0 + 3.4], S0 = [J[0] - 0.62, J[1]], W0 = way([[X0 + dx, Z0 + dz], [X0 + 0.7, Z0 - 3.3], [X0 - 3.2, Z0 - 3.0], [X0 - 3.95, Z0 + 1.6], [X0 - 3.6, Z0 + 3.4], S0]), a0 = T.div0 + 1.6;
              const up = sm((t - T.carry) / 0.8), tn = sm((t - T.carry - 0.8) / 0.7), go = T.carry + 1.5, kn = sm((t - T.carry + 0.7) / 0.7);
              if (t <= T.carry) walkK(H, W0, t, a0, 3.1, 160, t < a0 ? yaw : Math.PI / 2);
              else if (t < go) stand(H, S0[0], fl(S0[0], S0[1], 160, 260), S0[1], Math.PI / 2 + tn * (Math.atan2(-3.43, 2) - Math.PI / 2), 0);
              else { walkK(H, way([S0, [X0 - 5.4, Z0 + 5.4], [X0 - 14, Z0 + 6], [X0 - 40, Z0 + 2]]), t, go, 1.9, 160); const r = rimUp(H.st.x, H.st.z); H.st.y += r; H.G.position.y += r; }
              if (kn <= 0) { rest(H); return; }
              // שתי ידיו על שפת הכד (1.03 מעל תחתיתו); הוא מתכופף אליו, והכד עולה עם ידיו
              const f0 = Math.sin(H.st.yaw), f1 = Math.cos(H.st.yaw), hy = H.st.y + lerp(1.03, KF.sy - 0.75, up), jar = D.jars[0];
              _p.set(H.st.x + f0 * 0.62 - f1 * 0.25, hy, H.st.z + f1 * 0.62 + f0 * 0.25); _q.set(H.st.x + f0 * 0.62 + f1 * 0.25, hy, H.st.z + f1 * 0.62 - f0 * 0.25);
              rest(H); FK.stoopFor(H, [[RH, _p], [LH, _q]], kn, { top: 1.2, dmax: 0.6 }); reach(H, RH, _p, "grip"); reach(H, LH, _q, "grip");
              if (t > T.carry) { handW(H, RH, _p); handW(H, LH, _q); _p.lerp(_q, 0.5); jar.position.set(_p.x - X0, Math.max(jar.position.y, _p.y - Y - 1.03), _p.z - Z0); jar.rotation.y = H.st.yaw; }
              return;
            }
            stand(H, X0 + dx, fl(X0 + dx, Z0 + dz, 160, 260), Z0 + dz, yaw, 0.18);
            const k = (u * 1.25 + ph * 0.5) % 1, lift = k < 0.6 ? sm(k / 0.6) : 1 - sm((k - 0.6) / 0.15);
            reachL(H, RH, -0.05, KF.sy - 0.6 + lift * 0.75, 0.42 + lift * 0.05, "grip"); reachL(H, LH, 0.05, KF.sy - 0.7 + lift * 0.75, 0.4, "grip");
            // BEAT_501 (יוני, 9.12.2026: ״המקלות לא באמת מכות באפר״): the stick raised back over his shoulder, and at the stroke its end down
            // on the ash, between him and the heap's middle (until now it pointed up when his hands were low, and down when they were raised)
            const B = D.beaters[i]; handW(H, RH, _p); handW(H, LH, _q); B.g.position.copy(_p).lerp(_q, 0.5);
            const hit = _r.set(X0 + dx * 0.32, Y + 0.28, Z0 + dz * 0.32).sub(B.g.position).normalize(), upv = new Vector3(-Math.sin(yaw) * 0.35, 1, -Math.cos(yaw) * 0.35).normalize();
            B.g.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), upv.lerp(hit, 1 - lift).normalize()); B.g.visible = true;
            B.hd.visible = ish; B.hs.visible = ish; B.st.visible = !ish;
          });
        }
        // the two elders who lay their hands on him (3:8)
        if (t >= T.olv0 && t < T.pyre0) {   // PARAH_TEVILA_702: אחרי הסמיכה הם פונים הצידה ומחכים לו, עד שהעין עוברת אל המערכה (עד כאן נעלמו מול העין)
          const lay = t > T.lay && t < T.tev0 + 0.6, go = T.tev0 + 0.75;
          if (t < go) { stand(D.E1, TX + 0.45, fl(TX + 0.45, TZ - 7.35, 160, 260), TZ - 7.35, 0.3, 0.06); stand(D.E2, TX + 1.95, fl(TX + 1.95, TZ - 7.35, 160, 260), TZ - 7.35, -0.3, 0.06); }
          else { walkK(D.E1, way([[TX + 0.45, TZ - 7.35], [TX - 1.7, TZ - 8.2]]), t, go, 1.5, 160, 0.35); walkK(D.E2, way([[TX + 1.95, TZ - 7.35], [TX + 0.6, TZ - 8.8], [TX - 0.6, TZ - 9.2]]), t, go + 0.2, 1.7, 160, 0.2); }
          // (he faces south: his left shoulder is to the east - the eastern elder's; his right to the western one's)
          if (lay) { const sL = toW(K, new Vector3(0.2, KF.sy + 0.02, -0.08)), sR = toW(K, new Vector3(-0.2, KF.sy + 0.02, -0.08)); reach(D.E1, LH, sR, "flat"); reach(D.E1, RH, _p.set(sR.x - 0.05, sR.y - 0.3, sR.z - 0.12), "flat"); reach(D.E2, RH, sL, "flat"); reach(D.E2, LH, _q.set(sL.x + 0.05, sL.y - 0.3, sL.z - 0.12), "flat"); }
          else { rest(D.E1); rest(D.E2); }
        }
      }
    };
    // ===== THE CAPTIONS (the words of the Mishnah, Parah 3; the Rambam, Parah Adumah; the Bartenura; Yachin) and THE EYE
    const caps = () => {
      const yose = SH.parahYose.mode === "yose", ramb = SH.parahYose.mode === "rambam", yTake = yose || ramb, yeh = SH.parahRecv.mode === "yehuda", akiva = SH.parahFire.mode === "chariot", ish = SH.parahBeat.mode === "yishmael", tos = SH.beitEven && SH.beitEven.mode === "tosafot";
      const L = [
        [T.be0, "״שבעת ימים קדם לשרפת הפרה מפרישין כהן השורף את הפרה מביתו ללשכה שעל פני הבירה, צפונה מזרחה, ובית אבן היתה נקראת״ (פרה ג, א). " + (tos ? "מקומה כדברי התוספות — חוץ לעזרה (המתג)" : "מקומה כדברי רש״י והרמב״ם — בעזרה (המתג)")],
        [T.be0 + 5, "הרמב״ם (פרה אדומה ב, א): ״ובית אבן היתה נקראת מפני שכל כליה כלי אבנים שאין מקבלין טמאה. ובכלי האבן היה משתמש כל שבעת ימי ההפרשה״"],
        [T.be0 + 9.5, "״ומזין עליו כל שבעת הימים מכל חטאות שהיו שם. רבי יוסי אומר, לא היו מזין עליו אלא בשלישי ובשביעי בלבד״ (ג, א)"],
        [T.shl0, "״חצרות היו בירושלים בנויות על גבי סלע ותחתיהם חלול, מפני קבר התהום... ומביאים שורים ועל גביהן דלתות, ותינוקות יושבין על גביהן וכוסות של אבן בידם״ (ג, ב)"],
        [T.shl0 + 4.2, "ברטנורא: ״ומביאים שורים — שכרסן רחבה כדי שלא יהיו רגליו של תינוק היושב עליהן מאהילות על הארץ מפני קבר התהום״; ״ועל גביהן דלתות — ועוד זאת מעלה יתרה״"],
        // SCAN_702 (B-034): שלוש כתוביות בארבע שניות - זו של ברטנורא נראתה פחות משנייה. ״הגיעו לשילוח״ - כשהם יורדים אל המים
        [T.fill0 + 4.5, yose ? "״רבי יוסי אומר, ממקומו היה משלשל וממלא״ (ג, ב) — ברטנורא: ״מעל גבי השורים היו משלשלים חבל וממלאים מים, ולא היו יורדים לתוך השלוח״ (המתג)" : ramb ? "הרמב״ם (פרה אדומה ב, ז): ״הגיעו לשילוח יורדין שם וממלאין שאין לחוש שם מפני קבר התהום שאין דרך בני אדם לקבר בנהרות״ — ברטנורא (ג, ב): ״ואין הלכה כרבי יוסי״ (המתג)" : "״הגיעו לשלוח, ירדו ומלאום, ועלו וישבו על גביהן״ (ג, ב) — ברטנורא: ״ובתוך הנהר ליכא לספוקי לקבר התהום, דלא עבידי דקברי בנהרות״"],
        [T.mt0, "״באו להר הבית וירדו. הר הבית והעזרות, תחתיהם חלול, מפני קבר התהום״ (ג, ג); הרמב״ם: ״הגיעו להר הבית יורדין ומהלכין על רגליהן... ומהלכין עד פתח העזרה״"],
        [T.urn0, ramb ? "הרמב״ם (ב, ז): ״ובפתח העזרה היה קלל של אפר נוטלין האפר ונותנין במים שבכוסות״ — בלי הזכר, כרבי יוסי (ג, ג); ברטנורא: ״והלכה כרבי יוסי״ (המתג)" : yose ? "״רבי יוסי אומר, אל תתנו מקום לצדוקים לרדות, אלא הוא נוטל ומקדש״ (ג, ג) — ברטנורא: ״לפיכך היה אפשר שאיש טהור יהיה נוטל את אפר הפרה, ולא הצרכו לזכר של רחלים״ (המתג)" : "״ובפתח העזרה היה מתקן קלל של חטאת, ומביאין זכר של רחלים וקושרים חבל בין קרניו, וקושרים מקל ומסבך בראשו של חבל, וזורקו לתוך הקלל״ (ג, ג) — ברטנורא: ״בפתח העזרה — של נשים, הסמוכה לחיל״"],
        ...(yTake ? [[T.hit - 0.5, "ברטנורא: ״בפתח העזרה — של נשים, הסמוכה לחיל״; ״קלל — כד קטן״"]] : [
          [T.thr - 0.3, "״וקושרים מקל ומסבך בראשו של חבל, וזורקו לתוך הקלל״ (ג, ג) — ברטנורא: ״ומה שהיו זורקים המקל לתוך הקלל ולא בדרך הנחה, שלא יטמא האפר בהסט משום ספק זיבה״"],
          [T.hit - 1.2, "״ומכה את הזכר ונרתע לאחוריו״ (ג, ג)"],
          [T.hit + 1.0, "ברטנורא: ״כשהיה הזכר נרתע לאחוריו והיה המקל יוצא מן הקלל קולט מן האפר עמו ונשפך על גבי השורים והתינוק נוטלו ואינו צריך להוציא ידו לחוץ״"],
          [T.take, "״ונוטל ומקדש, כדי שיראה על פני המים״ (ג, ג)"]]),
        [T.take + 3.5, "יכין: ״היה כמין ארובה עמוקה בעובי הכותל... והוא היה מתוקן להעמיד שם כד אבן גדול״. צורת הקלל ומקומו בפתח — בחירת מודל"],
        [T.take + 8, "״וצריכין היו התינוקות להזות, דברי רבי יוסי הגלילי. רבי עקיבא אומר, לא היו צריכין להזות״ (ג, ד)"],
        [T.spr0, "הרמב״ם (פרה אדומה ב, ז): ״ובפתח העזרה היה קלל של אפר נוטלין האפר ונותנין במים שבכוסות ומזין על הכהן השורף״"],
        [T.spr0 + 5, "הרמב״ם (ב, ז): ״כשמזין עליו בימי ההפרשה אין מזה עליו אלא אדם שלא נטמא במת מעולם״"],
        [T.out0, "״שער המזרחי, עליו שושן הבירה צורה, שבו כהן גדול השורף את הפרה ופרה וכל מסעדיה יוצאים להר המשחה״ (מידות א, ג)"],
        [T.out0 + 5, "״וכבש היו עושים מהר הבית להר המשחה, כפין על גבי כפין, וכפה כנגד האטם, מפני קבר התהום״ (פרה ג, ו). צורת הכבש — לפי המתג"],
        [T.out0 + 11, "״לא היתה פרה רוצה לצאת, אין מוציאין עמה שחורה, שלא יאמרו, שחורה שחטו. ולא אדמה, שלא יאמרו, שתים שחטו. רבי יוסי אומר, לא משום זה, אלא משום שנאמר והוציא אתה, לבדה״ (ג, ז)"],
        [T.out0 + 17, "״וזקני ישראל היו מקדימים ברגליהם להר המשחה, ובית טבילה היה שם״ (ג, ז)"],
        [T.olv0, "״ומטמאים היו את הכהן השורף את הפרה, מפני הצדוקים, שלא יהיו אומרים, במערבי שמש היתה נעשית״ (ג, ז)"],
        [T.lay, "״סמכו ידיהם עליו ואמרו לו, אישי כהן גדול, טבל אחת״ (ג, ח) — ברטנורא: ״לפי שפעמים נעשית על ידי כהן גדול. אבל בכל כהן היא כשרה״"],
        [T.tev0, "״ירד וטבל ועלה ונסתפג״ (ג, ח) — ברטנורא: ״ונסתפג — ונתקנח״. הטבילה בתוך בית הטבילה, ואינה נראית"],
        [T.tev1, "הרמב״ם (פרה אדומה א, יב): ״והעושה אותה לובש ארבעה כלים של כהן הדיוט, בין שעשאה כהן הדיוט בין שעשאה כהן גדול״"],
        [T.pyre0, "״ועצים היו מסדרים שם, עצי ארזים וארנים וברושים ועצי תאנה חלקה. ועושין אותה כמין מגדל, ומפתחין בה חלונות, וחזיתה מערבה״ (ג, ח)"],
        [T.pyre0 + 3.5, "ברטנורא: ״כמין מגדל — רחבה מלמטה וצרה מלמעלה״; ״חלונות — להכניס בהן האש להבעיר העצים״; ״וחזיתה מערבה — ...והוא המקום שמאחיזין בו את האור, היה פונה לצד מערב, דהינו כלפי המקדש״"],
        [T.lift0, "״כפתוה בחבל של מגג ונתנוה על גב המערכה, ראשה בדרום ופניה למערב״ (ג, ט) — ברטנורא: ״חבל עשוי ממין של גמי, כדי שיהיו כל מעשיה בדבר שאינו מקבל טמאה״"],
        [T.climb0, "יכין: ״ונראה דעכ״פ הי׳ ראש המערכה רחב כדי להניח עליו הפרה שם. וגם הכהן השוחטה היה צריך לעמוד שם אצלה״. הסולם — בחירת מודל"],
        [T.slay0, yeh ? "״רבי יהודה אומר, בימינו היה מקבל ונותן לשמאלו, ומזה בימינו״ (ג, ט) — ברטנורא: ״כשאר קבלת הדם של קדשים, שאם קבל בשמאל פסול״ (המתג)" : "״הכהן עומד במזרח ופניו למערב. שחט בימינו וקבל בשמאלו״ (ג, ט); הרמב״ם: ״שוחט בימינו ומקבל הדם בשמאלו״"],
        [T.sp0, "״טבל והזה שבע פעמים כנגד בית קדש הקדשים. על כל הזיה, טבילה״ (ג, ט); ״שהכהן השורף את הפרה עומד בראש הר המשחה, ומתכון ורואה בפתחו של היכל בשעת הזית הדם״ (מידות ב, ד)"],
        [T.sp0 + 7, "הרמב״ם (ג, ב): ״ושירי הדם שבאצבע פסולים להזיה לפיכך על כל הזאה מקנח אצבעו בגופה של פרה״ (כך בהדגמה). ברטנורא: ״ובין הזאה להזאה מקנח אצבעו בשפת המזרק״"],
        [T.sp0 + 7 * T.spD, "״גמר מלהזות, קנח את ידו בגופה של פרה״ (ג, ט) — ברטנורא: ״כדי שישרף הדם עמה, כדכתיב ושרף את הפרה את ערה ואת בשרה ואת דמה״"],
        [T.desc0 + 1.2, akiva ? "״רבי עקיבא אומר, בחריות״ (ג, ט) — ברטנורא: ״בחריות — זמורות של דקל״ (המתג)" : "״ירד והצית את האש באליתות״ (ג, ט) — ברטנורא: ״אליתות — עצים קטנים שמלהיבין בהם עצי המערכה״"],
        [T.ins - 0.5, "הרמב״ם (ג, ב): ״והצית את האש בעצים קטנים והכניסן תחת עצי המערכה והתחיל האש בה, והכהן עומד ברחוק ומשמר לה עד שיצת את האור ברבה ותקרע בטנה״"],
        [T.out1 + 6, "יכין: ״דמשעה שהצית האש עד השתא עמד הכהן למטה תוך גיתה. דהיינו תוך הגומא. שהיה המערכה בתוכה״"],
        [T.burst, "״נבקעה, ועמד חוץ מגתה״ (ג, י) — ברטנורא: ״גתה — גמא שהיתה בקרקע כמין גת עשויה לשרפת הפרה״"],
        [T.bundle - 0.8, "״נטל עץ ארז ואזוב ושני תולעת״ (ג, י); הרמב״ם: ״עץ ארז ואזוב אין פחות מטפח וצמר צבוע בתולעת משקל חמשה סלעים״"],
        [T.decl, "״עץ ארז זה עץ ארז זה עץ ארז זה״ — ״והן אומרין לו הין הין הין, שלש פעמים על כל אחד ואחד״ (הרמב״ם ג, ב)"],
        [T.decl + 3, "״אזוב זה אזוב זה אזוב זה״ — ״הין הין הין״"],
        [T.decl + 6, "״שני תולעת זה שני תולעת זה שני תולעת זה״ — ״הין הין הין״. הרמב״ם: ״וכל כך למה לפי שמיני ארזים שבעה הן ומיני אזוב ארבעה...״"],
        [T.wrap, "״כרכן בשירי הלשון והשליך לתוך שרפתה״ (ג, יא) — ברטנורא: ״כדי שיהא להן כבד ויפלו לתוך שרפת הפרה ולא תקלט השלהבת את הלשון״"],
        [T.ashT, ish ? "״רבי ישמעאל אומר, במקבות של אבן ובכברות של אבן היתה נעשית״ (ג, יא) — ברטנורא: ״בכברות של אבן — אבנים המנקבים נקבים דקים ככברה״ (המתג)" : "״נשרפה, חובטין אותה במקלות, וכוברין אותה בכברות״ (ג, יא)"],
        [T.beat0 + 7, "״שחור שיש בו אפר, כותשין אותו. ושאין בו, מניחין אותו. העצם, בין כך ובין כך היה נכתש״ (ג, יא); הרמב״ם: ״חובטין אותה במקלות היא וכל עצי המערכה שנשרפה בהן״"],
        [T.div0, "״וחולקים אותו לשלשה חלקים, אחד נתן בחיל, ואחד נתן בהר המשחה, ואחד היה מתחלק לכל המשמרות״ (ג, יא)"],
        [T.div0 + 6, "הרמב״ם (ג, ד): ״זה שמתחלק לכל המשמרות היו הכהנים מקדשין ממנו. וזה שנתן בהר המשחה היו ישראל מזין ממנו. וזה שנתן בחיל היה מוכן ומצנע״"],
        [T.div0 + 12, "הרמב״ם (ג, ד): ״ותשע פרות אדמות נעשו משנצטוו במצוה זו עד שחרב הבית בשניה... והעשירית יעשה המלך המשיח מהרה יגלה אמן כן יהי רצון״"],
        [T.end - 3, "כלי בית האבן, מקום החצרות ודרך השוורים, הקלל והזכר, בית הטבילה, צורת המערכה ומידותיה, הגת, הסולם, מספר הזקנים והמסעדים, וכלי האפר — בחירת מודל"]
      ];
      return L.sort((a, b) => a[0] - b[0]);
    };
    const keys = () => {
      const A = P0, be = A.be, [cx, cz] = be.c, [dx, dz] = be.d, by = be.y, px = -dz, pz = dx;   // (px, pz): across the door
      const [qx, qz] = A.POOL, sy = A.shlY, RP = A.RP, zs = RP.zf - 14, ry = typeof RP.yAt === "function" ? RP.yAt(zs) : -20, GX = A.GX, uy = A.urnY;
      const [X0, Z0] = A.pyre, Y = A.top, dk = Y + D.deckY, [TX, TZ] = A.tev, E = A.harE;
      const beIn = [[cx + dx * 4.4 + px * 1.2, by + 3.3, cz + dz * 4.4 + pz * 1.2], [cx - dx * 1.5, by + 0.95, cz - dz * 1.5]];   // SCAN_702 (M-060): המבט נמוך יותר - הכתוביות כאן בנות שלוש וארבע שורות, ומי שמדובר בו עומד מעליהן
      const beOut = [[cx + dx * 10.5 + px * 4.5, by + 4.2, cz + dz * 10.5 + pz * 4.5], [cx + dx * 5, by + 2.2, cz + dz * 5]];
      const pool = [[qx + 9, sy + 6.5, qz - 15], [qx + 0.5, sy + 1.2, qz - 3]], pool2 = SH.parahYose.mode === "yose" ? [[qx + 6.7, sy + 3.6, qz - 3.4], [qx + 1.0, sy + 1.4, qz - 2.8]] : [[qx + 4.5, sy + 4.2, qz - 12.5], [qx, sy + 1.5, qz - 4]];   // PARAH_ROPE_702: לרבי יוסי - מן הצד, והחבלים נראים
      const mt = [[2.5, ry + 6.5, zs + 12], [0, ry + 0.2, zs - 3]], urn = [[GX + 8.3, uy + 3.7, -3.7], [GX + 2.0, uy - 0.55, 3.4]], urn2 = [[GX + 9.0, uy + 4.4, -2.0], [GX + 2.8, uy - 2.7, 3.7]];   // SCAN_702 (A-029): גם הזכר בתמונה כשהוא נרתע לאחוריו, והכול מעל הכתובית
      const out1 = [[E - 31, 8.4, -4.6], [E - 12, 1.2, 0]],   // SCAN_702 (A-030): מאחוריהם ומלמעלה, והם הולכים אל השער הפתוח (עד כאן העין עמדה לפניהם, והתמונה הייתה ריקה עד שכהן אחד עבר בקצה שלה)
        out2 = [[E + 4, 5.2, -9], [E + 30, 1.5, 0]], out3 = [[E + 42, 9, 12], [E + 20, 1.2, 0]];
      const olv = [[TX + 9, Y + 5.5, TZ - 15], [TX - 2, Y + 0.7, TZ - 6.5]], lay = [[TX - 6.2, Y + 3.9, TZ - 9.2], [TX + 1.4, Y + 1.2, TZ - 5.4]];   // SCAN_702 (A-033): ממערב ומעט מצפון, אל פתח בית הטבילה - הסמיכה, הכניסה לטבילה והיציאה ממנה (עד כאן נראה כותל הבית מן הצד, והפתח לא)
      const pyreW = [[X0 + 13, Y + 7.5, Z0 + 13], [X0, Y + 2.8, Z0]], lift = [[X0 + 12, Y + 5.5, Z0 + 8], [X0 + 1, Y + 3.2, Z0 + 0.5]],
        climb = [[X0 + 13.6, Y + 6.8, Z0 + 9], [X0 + 1, Y + 5.1, Z0 + 0.5]];   // CLIMB_EYE_702 (סריקה, M-121): העין עולה עם הכהן אל ראש המערכה (עד כאן עמד ראשו מאחורי הסרגל העליון)
      // PARAH_CUT_501: the slaughter and the receiving (until 5.0.1 from the south-west, low; until then over his back - now: PARAH_THROAT_502 below);
      // WIPE_501: the wiping from the north-east, by her flank (he stands south-east of her)
      // PARAH_THROAT_502: ממערב, מעט מצפון ולמעלה - הכהן מול המצלמה, הסכין, החתך וכף היד שתחתיו (הגרון כ־X0 - 0.76, dk + 0.75, Z0 + 1.33)
      const slay = [[X0 - 2.5, dk + 2.05, Z0 + 0.85], [X0 - 0.65, dk + 0.95, Z0 + 1.4]], wipe = [[X0 + 4.3, dk + 3.0, Z0 - 4.2], [X0 + 0.7, dk + 0.9, Z0 + 0.1]], spr = [[X0 + 6.2, dk + 4.8, Z0 + 2.4], [X0 - 30, dk - 9, Z0 - 0.5]], sprFar = [[X0 + 12.5, dk + 6.4, Z0 + 3.2], [X0 - 60, dk - 18, Z0 - 2]];   // SCAN_702 (M-061): העין עמדה תשע אמות מדרום לו ופנתה מערבה, והוא היה מחוץ לתמונה באמצע שבע ההזאות
      const light = [[X0 - 11, Y + 4.5, Z0 + 7], [X0 - 3, Y + 1.2, Z0 + 1]], fire = [[X0 + 16, Y + 8, Z0 - 12], [X0, Y + 4, Z0]], decl = [[X0 + 13, Y + 4.6, Z0 - 8.5], [X0 + 5.5, Y + 2.6, Z0 - 2]];
      const beat = [[X0 + 7, Y + 5, Z0 + 7], [X0, Y + 0.6, Z0 + 0.8]], div = [[X0 + 9, Y + 6, Z0 + 11], [X0 - 1, Y + 1, Z0 + 3]], end = [[X0 + 22, Y + 14, Z0 + 16], [X0 - 60, Y - 12, Z0]];
      const cut = (t, a, b) => [[t - 0.05, ...a], [t, ...b]];   // a cut between far places: the eye stays, and is at once at the next
      // OUT_FOLLOW_501 (יוני: ״יש פה איזה בריחה של קטע שלא מוצג כלום״ - ב״לא היתה פרה רוצה לצאת״): the eye goes with the heifer along the
      // ramp, ahead of her and to the side, looking back at her (the place of the going out, below: x = E - 20 + 4.2 + 2.1 (t - out0 - 1)); until now it stood
      // ahead of her on the empty ramp
      const cowX = (t) => E - 20 + 4.2 + 2.1 * Math.max(0, t - T.out0 - 1), follow = [];
      const gateOut = [[E + 12.6, 6.4, -6.0], [E - 2, 0.9, -0.2]];   // (on the ramp, outside the gate, looking back at it as she comes out)
      for (let t = T.out0 + 9.5; t <= T.olv0 - 0.6 + 1e-6; t += 2) follow.push([t, [cowX(t) + 10.5, 6.4, -6.0], [cowX(t) + 0.8, 0.6, 0]]);   // (ahead of her, looking back: behind her the gate's walls; נמוך - גם המסייע המוליך אותה כולו מעל הכתובית)
      return [
        [0, ...beIn], [T.shl0 - 0.6, ...beIn], ...cut(T.shl0, beIn, pool), [T.fill0 - 0.5, ...pool], [T.fill0 + 1.5, ...pool2], [SH.parahYose.mode === "yose" ? T.shlGo - 0.2 : T.fill1 + 1, ...pool2], [T.mt0 - 0.6, ...pool],
        ...cut(T.mt0, pool, mt), [T.urn0 - 0.6, ...mt], ...cut(T.urn0, mt, urn), [T.thr - 0.3, ...urn], [T.hit + 0.5, ...urn2], [T.take + 3, ...urn2], [T.spr0 - 0.6, ...urn],
        ...cut(T.spr0, urn, beOut), [T.out0 - 0.6, ...beOut], ...cut(T.out0, beOut, out1), [T.out0 + 3.5, ...out1], ...cut(T.out0 + 3.6, out1, gateOut), [T.out0 + 8, ...gateOut], ...follow,
        ...cut(T.olv0, out3, olv), [T.lay - 0.5, ...olv], [T.lay + 0.6, ...lay], [T.tev1 - 0.5, ...lay], [T.pyre0, ...pyreW], [T.lift0 - 0.5, ...pyreW], [T.lift0 + 0.8, ...lift], [T.climb0 + 0.2, ...lift], [T.climb0 + 1.7, ...climb], [T.climb0 + 2.6, ...climb],
        [T.slay0 + 0.4, ...slay], [T.sp0 - 0.3, ...slay], [T.sp0 + 1.2, ...spr], [T.sp0 + 3 * T.spD, ...spr], [T.sp0 + 4.5 * T.spD, ...sprFar], [T.sp0 + 6.2 * T.spD, ...sprFar], [T.sp0 + 7 * T.spD + 0.1, ...wipe], [T.wipe1 + 0.4, ...wipe], [T.desc0 + 2.5, ...lift],
        [T.light0 + 3.5, ...light], [T.ins + 1.5, ...light], [T.out1 + 1.5, [X0 - 16.5, Y + 6.6, Z0 - 1.5], [X0 - 1, Y + 1.8, Z0]], [T.out1 + 3.1, [X0 - 10, Y + 7.6, Z0 - 14], [X0, Y + 2.6, Z0]], [T.out1 + 5.8, ...fire],   /* SCAN_702 (M-062): מסביב למערכה, מצפון - הדרך הישרה עברה מעליה, וגוף הפרה מילא את התמונה */
        [T.burst - 1, ...fire], [T.burst + 2, ...decl], [T.thr2 + 2, ...decl], [T.ashT - 0.6, ...fire],
        [T.beat0 + 1, ...beat], [T.div0 - 0.5, ...beat], [T.div0 + 2, ...div], [T.end - 4, ...div], [T.end, ...end]
      ];
    };
    // ===== START, STOP
    const W = () => SH.walk;
    const leave = () => {
      if (!PR.saved) return;
      const sv = PR.saved; PR.saved = null;
      G.visible = false;
      if (sv.lg) sv.lg.visible = sv.labels;
      if (sv.view && SH.viewLimits) SH.viewLimits.back(sv.view);   // VIEW_BACK_701
      if (sv.camLow0 === undefined) delete SH.camLow; else SH.camLow = sv.camLow0;
      const GP = SH.gateParochot; if (GP && sv.par != null && typeof GP.set === "function") { try { GP.set(sv.par); } catch (_) {} }
      if (D) { burnSet(D.woods, 0, 0); burnSet(D.burnM, 0, 0); if (D.cow) D.cow.P.scale.set(1, 1, 1); }
    };
    const soloSet = (v) => { for (const g7 of SH.beitEvenSolo || []) g7.visible = v; };   // BEIT_EVEN_ONE_701: הכהן הקבוע שבלשכת בית האבן (57-add208.js) - הוא הכהן השורף עצמו
    const finish = () => { PR.run = false; soloSet(true); leave(); };
    const pitFit = () => {   // PIT_FLOOR_701
      const g = D.pitF && D.pitF.geometry; if (!g) return;
      const p = g.attributes.position, [X0, Z0] = P0.pyre;
      for (let i = 0; i < p.count; i++) { const y = fl(X0 + p.getX(i), Z0 + p.getZ(i), 160, 260); p.setY(i, Math.abs(y - P0.top) < 3 ? y - P0.top + 0.03 : 0.03); }
      p.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); g.computeBoundingBox();
      // תחתית הערמות - הנמוכה שבקרקע שסביבן, שלא ירחפו בצד היורד
      const low = (cx, cz, r) => { let m = 0; for (let k = 0; k < 12; k++) { const a = k / 6 * Math.PI, y = fl(X0 + cx + Math.cos(a) * r, Z0 + cz + Math.sin(a) * r, 160, 260) - P0.top; if (Math.abs(y) < 2) m = Math.min(m, y); } return m; };
      D.lowA = low(0, 0, 2.1); D.lowB = low(-2.6, 2.2, 0.8);
    };
    const prime = () => { build(); FLC.clear(); P0 = measure(); pitFit(); };
    //@@include demo-seg
    // DEMO_SEG_501: start(a, b) - הקטע שבין a ל־b בלבד (PR.off: הזמן שנוסף לשעון ההליכה); start() - כל ההדגמה
    const start = (a, b) => {
      const Wk = W();
      if (!Wk) return false;
      if (typeof SH.stopDemos === "function") SH.stopDemos("parahDemo");
      PR.off = a > 0 ? a : 0; PR.segB = b > 0 ? b : 0;
      // PARAH_ROOFS_701 (הסריקה האחרונה, 24.12.2026): לרש״י ולרמב״ם לשכת בית האבן היא עלייה על גג שלוש הלשכות, והיא נלקחת עם הגגות כשהם פתוחים. מי שבא מלשכה
      // שפותחת את הגגות (לחצי דקה) ראה את הכהן השורף באוויר, בלי הלשכה. עכשיו ההדגמה סוגרת אותם, כמו המקום ״לשכת בית האבן״ (BEIT_EVEN_ROOFS_700)
      if (!PR.off) try { const id7 = "crt-lishkot-roofs", T7 = SH.__pillT, b7 = (SH.modelButtons || []).find((x) => x && x.id === id7); if (T7 && T7[id7] > 0) { clearTimeout(T7[id7]); T7[id7] = 0; } if (b7 && b7.get()) b7.set(false); } catch (_) {}
      prime();
      let lg = null; try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
      const GP = SH.gateParochot;
      PR.saved = { lg, labels: lg ? lg.visible : true, view: SH.viewLimits ? SH.viewLimits.get() : null, camLow0: SH.camLow, par: GP ? GP.mode : null };
      if (lg) lg.visible = false;
      if (GP && typeof GP.set === "function") { try { GP.set("up"); } catch (_) {} }   // (the parochot of the openings would stand in the line of sight, as 20-mount.js parahSight)
      if (SH.viewLimits) { const O = P0.O; for (const q of [[O.x + 30, P0.top + 20, 30], [O.x - 40, P0.top - 10, -30], [P0.POOL[0], P0.shlY - 2, P0.POOL[1] + 10]]) SH.viewLimits.include(q); }
      { const lo = P0.shlY - 3; if (!(typeof SH.camLow === "number" && SH.camLow <= lo)) SH.camLow = lo; }
      G.visible = true;
      PR.run = true; soloSet(false);
      apply(PR.off);
      if (PR.off || b > 0) { const sg = tm_seg(keys(), caps(), PR.off, b > 0 ? b : T.end); Wk.run(sg.K, sg.C, finish); }
      else Wk.run(keys(), caps(), finish);
      return true;
    };
    // the part of each dispute alone (sh108 - sh111), in the reading chosen
    const PARTS = { recv: () => [T.slay0 - 1.5, T.sp0 + 2.5], fire: () => [T.desc0 - 0.6, T.ins + 2.5], beat: () => [T.beat0 - 1, T.div0 - 0.5], yose: () => [T.shl0 - 1, T.take + 3.5] };
    const focus = (part) => { const P = PARTS[part]; if (!P) return start(); const [a, b] = P(); return start(a, b); };
    const stop = () => { if (!PR.run) return; const Wk = W(); if (Wk && Wk.on) Wk.stop(); else finish(); };
    ctx2.animated.push(() => {
      if (!PR.run) return;
      const Wk = W(); const t = Math.max(0, Wk && typeof Wk.now === "function" ? Wk.now() : 0) + (PR.off || 0);
      try { apply(t); } catch (e) { if (!PR.warned) { PR.warned = true; console.warn("[parah]", e && e.message); } }
    });
    const walkEntry = () => (SH.demoStops || []).find((q) => q.id === "walk");
    (SH.demoStops || (SH.demoStops = [])).push({
      id: "parahDemo", running: () => PR.run, stop,
      pause: () => { const w = walkEntry(); if (w) w.pause(); },
      resume: () => { const w = walkEntry(); if (w) w.resume(); },
      paused: () => { const w = walkEntry(); return !!(w && w.paused()); },
      restart: () => { const a = PR.off, b = PR.segB; stop(); start(a, b); }
    });
    SH.parahDemo = { start: () => start(), focus, stop, get T() { return T; }, at: (t) => { prime(); G.visible = true; apply(t); return keys(); }, keys: () => { prime(); return keys(); }, P: () => P0, D: () => D };
  }
