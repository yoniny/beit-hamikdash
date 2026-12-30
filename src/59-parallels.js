  // ===== 59-parallels.js (fix-c, 22.11.2026): THE FIRST TEMPLE'S COUNTERPARTS OF PLACES THAT ONLY THE SECOND TEMPLE HAD IN THE MODEL =====
  // The user went over chapter ב of the "same place" list (same-place-list.md, 09:38: "לבצע") - a place of the Second Temple with no
  // counterpart in the First is added here too and linked by the card's button "אותו מקום" (UI_SAME_PAIRS_C in shared/70-ui.js). Each
  // piece copies the Second Temple's own (sheni/src) and fits it to this house: the court 187 x 135 at y 6 (LV.AZ), the great court
  // 500 x 500 at y 0, the outer court x 93.5..228.5 at y 3, the bronze altar of II Chr 4:1 (40-altar.js: its group "altar" moves with the
  // row "מקום המזבח", ctx.shared.altarPlace; its measures with ctx.shared.altarYose). Built here:
  //   1. the synagogue and the house of study on the Temple Mount (Yoma 7:1; Rashi Yoma 68b; the Tosefta, Chagigah 2:4) - plain houses
  //      in the great court at the Second Temple model's places (x 161 / 40, z 112);
  //   2. "בין האולם ולמזבח" - its zone on the floor, lit for 15 s by its place (Kelim 1:9; Joel 2:17);
  //   3. the two tables west of the ramp - "שלחן החלבים" (Shekalim 6:4; Tamid 7:3), by the altar's south-west corner as the Ra'avad;
  //   4. the three firepans (Yoma 4:4; Yoma 44b), a hidden group shown by their place;
  //   5. the portions of Yehudah and Binyamin (Yoma 12a; Zevachim 53b) by the row "יסוד המזבח בדרום" (Tosafot Zevachim 61b / R. Tam);
  //   6. the windows of Beit HaChalifot where the knives were kept (Middot 4:7; Rashi Sukkah 56a), one for each of the 24 watches of
  //      I Chr 24 - in the north wing; Bilga's is open: its window was shut "כשנכנסו יוונים להיכל" (Sukkah 56b), in the Second Temple.
  // Every measure and place without a source is a model choice, so marked in the cards (src/slots/70-ui.slots.js, PARALLELS_C).
  //@@include har-houses
  function par_mergeInto(parent, tmp, opts) {   // the meshes of a temporary group merged by material into the parent (few draw calls)
    tmp.updateMatrixWorld(true);
    const byMat = new Map();
    tmp.traverse((o) => { if (o.isMesh) { if (!byMat.has(o.material)) byMat.set(o.material, []); byMat.get(o.material).push(o.geometry.clone().applyMatrix4(o.matrixWorld)); } });
    const out = [];
    for (const [mat, list] of byMat) {
      const m = new Mesh(tm_mgS(list), mat);
      m.castShadow = !!(opts && opts.shadow);
      m.receiveShadow = true;
      if (opts && opts.noPick) m.userData.noPick = true;
      parent.add(m);
      out.push(m);
    }
    return out;
  }
  // a label's sprite follows its label object when the label is moved (the labels are sprites made once by 70-ui.js)
  function par_moveLabel(ctx, l, x, y, z) {
    const ox = l.x, oy = l.y, oz = l.z;
    l.x = x; l.y = y; l.z = z;
    let lg = null;
    try { lg = ctx.root.getObjectByName("labels"); } catch (_) {}
    if (lg) for (const spr of lg.children) {
      if ((spr.userData && spr.userData.label === l) || (Math.abs(spr.position.x - ox) < 1e-3 && Math.abs(spr.position.y - oy) < 1e-3 && Math.abs(spr.position.z - oz) < 1e-3)) { spr.position.set(x, y, z); break; }
    }
  }

  async function buildParallels(ctx) {
    const M2 = ctx.M, H2 = ctx.H, CO2 = ctx.CO, LV2 = ctx.LV;
    const g = new Group();
    g.name = "parallels";
    ctx.root.add(g);
    ctx.layers = ctx.layers || {};
    ctx.shared.features = ctx.shared.features || {};
    const AZ = LV2.AZ;   // 6: the inner court's floor
    // the altar's frame (40-altar.js): its group moves along z with the row "מקום המזבח"; the measures go by the row "מידות המזבח"
    const altarG = () => { try { return ctx.root.getObjectByName("altar"); } catch (_) { return null; } };
    const yose = () => !!(ctx.shared.altarYose && ctx.shared.altarYose.current === "yose");
    const altarDz = () => { const A = ctx.shared.altarPlace; return A && A.dz && A.current in A.dz ? A.dz[A.current] + (A.extra || 0) : 10; };
    const ACX = (CO2.xAltarW + CO2.xAltarE) / 2;   // 55
    // the altar's base (the wall below the sovev) and its yesod's outline, in the altar's own frame (z round 0)
    const base = () => (yose() ? { x0: ACX - 13, x1: ACX + 13, z0: -13, z1: 13, yw: ACX - 14, ys: 14 } : { x0: ACX - 11, x1: ACX + 11, z0: -11, z1: 11, yw: ACX - 12, ys: 12 });
    const watchers = [];   // functions called when the altar's place or measures change (ZONES_FOLLOW_211 as in the Second Temple)
    {
      let k0 = "";
      ctx.animated.push(() => {
        const A = ctx.shared.altarPlace, R = ctx.shared.altarRTam;
        const k = (A ? A.current + ":" + (A.extra || 0) : "") + "|" + (yose() ? "y" : "c") + "|" + (R ? R.current : "");
        if (k === k0) return;
        k0 = k;
        for (const f of watchers) { try { f(); } catch (e) { console.warn("[parallels] follow", e && e.message); } }
      });
    }

    // ---------- 1. THE SYNAGOGUE AND THE HOUSE OF STUDY ON THE TEMPLE MOUNT (SYNAGOGUE_B2 / MIDRASH_B2 of the Second Temple's 20-mount.js) ----------
    // Yoma 7:1 (55:55) "חזן הכנסת נוטל ספר תורה ונותנו לראש הכנסת"; Rashi Yoma 68b (2157:2562) "בית הכנסת - היה סמוך לעזרה בהר הבית"; the
    // Tosefta, Chagigah 2:4 (200:17) "ובשבתות ובימים טובים נכנסין לבית המדרש שבהר הבית" (Sanhedrin 88b, 125:3450: "יושבין בחיל"). The
    // sources speak of the Second Temple's days; in this house the user's decision (same-place-list, 09:38: "לבצע"): the same plain houses
    // at the same places - in the great court, south of the outer court (x 161) and south of the inner court (x 40), z 112. Their places,
    // sizes and forms - model choices.
    // SYN_FACE_702: shared/frag/har-houses.js - קוד אחד לשני הבתים
    { const HC = { ctx, H: H2, M: M2, g, y0: LV2.HAR };
      har_house(HC, "harSynagogue", 161, 112, 24, 16, 13, "בית הכנסת שבהר הבית — ״היה סמוך לעזרה בהר הבית״ (רש״י יומא סח:)", "syn");
      har_house(HC, "harMidrash", 40, 112, 20, 14, 11, "בית המדרש שבהר הבית (תוספתא חגיגה ב, ד)", "midrash"); }

    // ---------- 2. "בין האולם ולמזבח" - THE ZONE ON THE FLOOR (as the Second Temple's zoneUlamAltar, 30-courts.js) ----------
    // From the ulam's front (x 18.5) to the altar's yesod (x 43, or 41 with R. Yose's altar), over the court's whole breadth (the Second
    // Temple's default). Kelim 1:9 "בין האולם ולמזבח מקודש ממנו, שאין בעלי מומין ופרועי ראש נכנסים לשם"; Joel 2:17 "בין האולם ולמזבח
    // יבכו הכהנים משרתי ה׳". The breadth and the end at the yesod - model choices. A place's feature (15 s).
    {
      const ZG = new Group();
      ZG.name = "zoneUlamAltar";
      ZG.visible = false;
      g.add(ZG);
      ctx.layers.zoneUlamAltar = ZG;
      const pm = new MeshBasicMaterial({ color: 0xff5a5a, transparent: true, opacity: 0.3, depthWrite: false }), fm = new MeshBasicMaterial({ color: 0xff5a5a });
      const unit = new BoxGeometry(1, 1, 1);
      const parts = [];
      for (let i = 0; i < 5; i++) { const m = new Mesh(unit, i ? fm : pm); m.userData.noPick = true; m.renderOrder = 2; ZG.add(m); parts.push(m); }
      const zl = { text: "בין האולם ולמזבח", x: 30, y: AZ + 3, z: 0, size: 2.2, layer: "zoneUlamAltar" };
      ctx.labels.push(zl);
      const z0 = -(CO2.AZ_W / 2 - 2.5), z1 = CO2.AZ_W / 2 - 2.5;   // between the walls' inner faces (z -+65)
      const fit = () => {
        const x0 = CO2.xUlamE, x1 = base().yw, y = AZ;
        const set = (m, w, h, d, x, yy, z) => { m.scale.set(w, h, d); m.position.set(x, yy, z); };
        set(parts[0], x1 - x0, 0.04, z1 - z0, (x0 + x1) / 2, y + 0.07, (z0 + z1) / 2);
        set(parts[1], x1 - x0, 0.22, 0.6, (x0 + x1) / 2, y + 0.11, z0);
        set(parts[2], x1 - x0, 0.22, 0.6, (x0 + x1) / 2, y + 0.11, z1);
        set(parts[3], 0.6, 0.22, z1 - z0, x0, y + 0.11, (z0 + z1) / 2);
        set(parts[4], 0.6, 0.22, z1 - z0, x1, y + 0.11, (z0 + z1) / 2);
        par_moveLabel(ctx, zl, (x0 + x1) / 2, y + 3, -30);
      };
      fit();
      watchers.push(fit);
      let on = false;
      ctx.shared.features.zoneUlamAltar = { key: "zoneUlamAltar", secs: 30, keep: true, isOn: () => on, on: () => { on = true; fit(); ZG.visible = true; }, off: () => { on = false; ZG.visible = false; } };   // ZONE_KEEP_501 (70-ui.js)
      ctx.shared.ulamAltar = { get x1() { return base().yw; } };
    }

    // ---------- 3. THE TWO TABLES WEST OF THE RAMP - "שלחן החלבים" (SHULCHAN_210 of the Second Temple's 40-altar.js) ----------
    // Shekalim 6:4 (54:41) "ושנים במערב הכבש, אחד של שיש ואחד של כסף, על של שיש היו נותנים את האברים, על של כסף כלי שרת"; the marble
    // one is "שלחן החלבים" of Tamid 7:3 (88:40; the Rambam's commentary there; the Bartenura), by the altar's south-west corner as the
    // Ra'avad (Melechet Shlomo, Tamid 7:3; 1202:319) "שהרי במערבו של כבש היה השלחן היינו בקרן מערבית דרומית". In the altar's group (they
    // go with the row "מקום המזבח"); with R. Yose's altar (28) 2 west and 2 south. West of the path to the yesod (Rashi's small ramp, which
    // runs askew from the big ramp to the yesod's corner) and of the shitin's slab; 1.2 x 1.6, an amah and a half high ("שהוא גבוה" - the
    // Rosh, Tamid 33b). The measures and the exact spot - model choices. ctx.shared.rampTables = { marble: [x, z], silver: [x, z], top }
    // in the world's frame (getters), for the demonstrations (the trumpeters stand on the marble one - the user's decision 102).
    {
      const TG = new Group();
      TG.name = "rampTables";
      const silver = tm_silver();   // TABLES_VIEW_503: הכסף כבבית שני — מתכת כסופה, ולא לבן כשיש; SILVER_SEEN_702: ולא מראה שחורה
      const TW = 1.2, TD = 1.6, LEG = 1.25, TT = 0.25;
      const MB = [ACX - 15.4, 13.6], SV = [ACX - 15.4, 15.8];   // x 39.6 (the yesod's west face at 43), z 13.6 / 15.8 (its south face at 12): off the view of the small ramps (flyPoints.mizbeachRamps)
      const mkTable = (mat, tx, tz) => {
        const P7 = [tm_vkTop(TW, TT, TD).translate(0, LEG, 0)];   // VESSEL_KIT_702: כשולחנות שבבית שני
        for (const lx of [-1, 1]) for (const lz of [-1, 1]) P7.push(tm_vkLeg(LEG, 0.105).translate(lx * (TW / 2 - 0.16), 0, lz * (TD / 2 - 0.16)));
        const m7 = new Mesh(mergeGeometries(P7), mat); m7.position.set(tx, AZ, tz); m7.castShadow = m7.receiveShadow = true; TG.add(m7);
      };
      mkTable(M2.marble, MB[0], MB[1]);
      mkTable(silver, SV[0], SV[1]);
      const ag = altarG();
      (ag || g).add(TG);
      const L1 = { text: "שלחן של שיש — שלחן החלבים", x: MB[0] - 0.8, y: AZ + 5.6, z: MB[1], size: 0.9 };
      const L2 = { text: "שלחן של כסף — לכלי שרת", x: SV[0] - 0.8, y: AZ + 4.8, z: SV[1], size: 0.9 };
      ctx.labels.push(L1, L2);
      const off = () => (yose() ? [-2, 2] : [0, 0]);
      const follow = () => {
        const [ox, oz] = off(), dz = ag ? altarDz() : 0;
        TG.position.set(ox, 0, oz);
        par_moveLabel(ctx, L1, MB[0] + ox - 0.8, AZ + 5.6, MB[1] + oz + dz);
        par_moveLabel(ctx, L2, SV[0] + ox - 0.8, AZ + 4.8, SV[1] + oz + dz);
      };
      follow();
      watchers.push(follow);
      ctx.shared.rampTables = {
        get marble() { const [ox, oz] = off(); return [MB[0] + ox, MB[1] + oz + altarDz()]; },
        get silver() { const [ox, oz] = off(); return [SV[0] + ox, SV[1] + oz + altarDz()]; },
        top: LEG + TT, floor: AZ
      };
      ctx.shared.flyPoints = ctx.shared.flyPoints || {};
    }

    // ---------- 4. THE THREE FIREPANS (the Second Temple's 50-heichal.js, section 3) ----------
    // Mishnah Yoma 4:4 (55:34) "בכל יום היה חותה בשל כסף ומערה בתוך של זהב, והיום חותה בשל זהב ובה היה מכניס. בכל יום חותה בשל ארבעת
    // קבין ומערה בתוך של שלשת קבין... בכל יום היתה כבדה, והיום קלה. בכל יום היתה ידה קצרה, והיום ארכה. בכל יום היה זהבה ירוק, והיום אדם";
    // Yoma 44b (107:1129-1130) "גלדה עבה, והיום רך"; "והיום היה לה ניאשתיק" - Rashi (2157:1718) "טבעת בראשה". Side by side on the court's
    // floor by the altar's south-west corner, west of the two tables, only to be compared: their measures, forms and place - model
    // choices. A hidden group in the altar's group, shown by its place (the feature "machtot").
    {
      const MG = new Group();
      MG.name = "machtot";
      MG.visible = false;
      const ag = altarG();
      (ag || g).add(MG);
      ctx.layers.machtot = MG;
      const silverM = tm_silver();   // SILVER_SEEN_702
      // VESSEL_KIT_702: הזהב הירוק והאדום - כמו בבית שני (עד כאן מראה כמעט גמורה, ושניהם נראו כהים); המחתות והגחלים - מערכת הכלים
      const goldRed = new MeshStandardMaterial({ color: 0xf0a060, roughness: 0.34, metalness: 0.5, envMapIntensity: 1.3, emissive: 0x6a2a0c, emissiveIntensity: 0.5 });
      const goldGreen = new MeshStandardMaterial({ color: 0xe6e07a, roughness: 0.34, metalness: 0.5, envMapIntensity: 1.3, emissive: 0x4a4a10, emissiveIntensity: 0.45 });
      const coalV = tm_emberMat();   // EMBER_702
      const part = (q, geo, mat, x, y, z) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; q.add(m); return m; };
      const MX = ACX - 17.6, MZ = [13.2, 14.8, 16.4];   // x 37.4, west of the tables (x 39..40.2)
      const one = (z, mat, w, d, h, th, handle, coals, ring) => {
        const q = new Group();
        q.position.set(MX, AZ, z);
        q.rotation.y = Math.PI / 2;          // the pan's own z -> the world's x; its handle (toward -z) -> the west
        MG.add(q);
        part(q, tm_vkPan(w, h, 0, h * 0.62, -d / 2 - handle, 0.024, { D: d, T: th, ring }), mat, 0, 0, 0);
        if (coals) part(q, tm_vkCoals(w - 2 * th - 0.03, d - 2 * th - 0.03, h * 0.62, 90, 5 + Math.round(z)), coalV, 0, 0.026, 0);
      };
      one(MZ[0], silverM, 0.5, 0.62, 0.2, 0.045, 0.34, false, false);      // every day: of silver, four kav
      one(MZ[1], goldGreen, 0.46, 0.56, 0.18, 0.045, 0.34, true, false);    // every day: of gold, three kav, thick, a short handle
      one(MZ[2], goldRed, 0.46, 0.56, 0.18, 0.018, 0.95, true, true);       // the day's: of red gold, three kav, thin, a long handle, the ring
      const LB = [
        { text: "1 · בכל יום — של כסף, ארבעת קבין", x: MX + 0.3, y: AZ + 0.95, z: MZ[0], size: 0.4, layer: "machtot" },
        { text: "2 · בכל יום — של זהב, שלושת קבין", x: MX + 0.3, y: AZ + 1.55, z: MZ[1], size: 0.4, layer: "machtot" },
        { text: "3 · ביום הכיפורים — זהב אדום, ידה ארוכה", x: MX + 0.3, y: AZ + 2.15, z: MZ[2], size: 0.4, layer: "machtot" }
      ];
      const PAN_INFO = ["של כסף, ארבעת קבין — ״בכל יום היה חותה בשל כסף״", "של זהב, שלושת קבין — ״ומערה בתוך של זהב״", "של זהב אדום, ידה ארוכה — ״והיום חותה בשל זהב ובה היה מכניס״"];
      const LN = ["1", "2", "3"].map((n, i) => ({ text: n, x: MX, y: AZ + 0.42, z: MZ[i], size: 0.3, layer: "machtot", title: "מחתה " + n,
        info: "מחתה " + n + ": " + PAN_INFO[i] + " (יומא ד, ד). ראו בלוח: ״שלוש המחתות — בכל יום וביום הכיפורים״.", refs: [["יומא ד, ד", { book: 55, index: 34 }]] }));
      ctx.labels.push(...LB, ...LN);
      const follow = () => {
        const ox = yose() ? -2 : 0, oz = yose() ? 2 : 0, dz = ag ? altarDz() : 0;
        MG.position.set(ox, 0, oz);
        LB.forEach((l, i) => par_moveLabel(ctx, l, MX + 0.3 + ox, l.y, MZ[i] + oz + dz));
        LN.forEach((l, i) => par_moveLabel(ctx, l, MX + ox, l.y, MZ[i] + oz + dz));
      };
      follow();
      watchers.push(follow);
      ctx.shared.features.machtot = { key: "machtot", isOn: () => MG.visible, on: () => { follow(); MG.visible = true; }, off: () => { MG.visible = false; } };
      ctx.shared.machtotAt = () => { const ox = yose() ? -2 : 0, oz = yose() ? 2 : 0; return [MX + ox, AZ, MZ[1] + oz + altarDz()]; };
    }

    // ---------- 5. THE PORTIONS OF YEHUDAH AND BINYAMIN (TRIBES_211 of the Second Temple's 57-add208.js) ----------
    // Yoma 12a (107:256): "מה היה בחלקו של יהודה — הר הבית, הלשכות והעזרות. ומה היה בחלקו של בנימין — אולם והיכל ובית קדשי הקדשים, ורצועה
    // היתה יוצאה מחלקו של יהודה ונכנסת לחלקו של בנימין, ובה היה מזבח בנוי"; Rashi there (2157:332); Zevachim 53b (130:1866) "וקרן מזרחית
    // דרומית לא היה לה יסוד... לפי שלא היתה בחלקו של טורף... מזבח אוכל בחלקו של יהודה אמה" (Rashi 2191:2590-2591 "אמה במזרחו אמה
    // בדרומו"). IN THIS HOUSE by the row "יסוד המזבח בדרום — ומקום המזבח" (ctx.shared.altarRTam, 40-altar.js): R. Tam's reading - the
    // First Temple's yesod ran as the Second's, so the portions as there: the east amah (its north end's amah out) and the south amah
    // (its west end's amah out) in Yehudah's, the strip from that south amah to the court's south wall; Tosafot's conclusion (the default)
    // - Tosafot Zevachim 61b (1936:659) "ובבית ראשון היה להם יסוד לדרום שהיה משוך בחלקו של טורף חוץ מרוח מזרחית שלא נשתנה שהיה בלא
    // יסוד (עד) חלקו של יהודה כמו בבית שני": the east amah as there; the south yesod in Binyamin's, and the strip south of it - three amot
    // south of the yesod's outline (the four amot the returnees added in the south, less the amah the altar ate in Yehudah's; how far -
    // a model choice, a question for the user). Gold - Yehudah's, blue - Binyamin's, dark gold - the strip. A place's feature (untimed).
    {
      const TG = new Group();
      TG.name = "tribes";
      TG.visible = false;
      g.add(TG);
      ctx.layers.tribes = TG;
      const unit = new BoxGeometry(1, 1, 1);
      const mk = (color, op) => {
        const g2 = new Group();
        const pm = new MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false }), fm = new MeshBasicMaterial({ color });
        const pool = [];
        TG.add(g2);
        const piece = (i, mat) => { if (!pool[i]) { pool[i] = new Mesh(unit, mat); pool[i].userData.noPick = true; pool[i].renderOrder = 2; g2.add(pool[i]); } pool[i].visible = true; pool[i].material = mat; return pool[i]; };
        let n = 0;
        return { begin() { n = 0; }, end() { for (let i = n; i < pool.length; i++) pool[i].visible = false; },
          fit(x0, x1, z0, z1, y, edges = [1, 1, 1, 1]) {
            if (x1 - x0 < 0.05 || z1 - z0 < 0.05) return;
            const d = z1 - z0, zc = (z0 + z1) / 2, w = x1 - x0, xc = (x0 + x1) / 2;
            const p0 = piece(n++, pm); p0.scale.set(w, 0.04, d); p0.position.set(xc, y + 0.08, zc);
            if (edges[0]) { const b = piece(n++, fm); b.scale.set(w, 0.22, 0.45); b.position.set(xc, y + 0.13, z0); }
            if (edges[1]) { const b = piece(n++, fm); b.scale.set(w, 0.22, 0.45); b.position.set(xc, y + 0.13, z1); }
            if (edges[2]) { const b = piece(n++, fm); b.scale.set(0.45, 0.22, d); b.position.set(x0, y + 0.13, zc); }
            if (edges[3]) { const b = piece(n++, fm); b.scale.set(0.45, 0.22, d); b.position.set(x1, y + 0.13, zc); }
          },
          column(x0, x1, z0, z1, y0, y1) { const c = piece(n++, pm); c.scale.set(x1 - x0, y1 - y0, z1 - z0); c.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); } };
      };
      const YE = mk(0xe39b12, 0.52), YS = mk(0xd98a00, 0.6), BI = mk(0x3d7fd6, 0.42);
      const TL1 = { text: "חלקו של יהודה — ממזרח לקו: החצר שממזרח למזבח והחצר החיצונה (רש״י יומא יב.)", x: 0, y: AZ + 2.8, z: 0, size: 1.7, layer: "tribes" };
      const TL2 = { text: "חלקו של בנימין — המזבח, האולם, ההיכל ובית קדשי הקדשים", x: 0, y: AZ + 2.8, z: 0, size: 1.7, layer: "tribes" };
      const TL3 = { text: "", x: 0, y: AZ + 2.4, z: 0, size: 1.5, layer: "tribes" };
      const TL4 = { text: "", x: 0, y: AZ + 11.5, z: 0, size: 1.3, layer: "tribes" };
      const TL5 = { text: "הר הבית — צדו המזרחי בחלקו של יהודה (רש״י יומא יב.)", x: 290, y: 2.6, z: -120, size: 3.2, layer: "tribes" };
      // the strip's and the band's texts by the reading (two labels each; the one of the reading on - a layer of its own)
      const LT = new Group(), LR = new Group();
      LT.name = "tribesTosafot"; LR.name = "tribesRTam";
      g.add(LT, LR);
      ctx.layers.tribesTosafot = LT; ctx.layers.tribesRTam = LR;
      const TL3T = { text: "הרצועה — מחלקו של יהודה, מדרום ליסוד הדרומי, שהיה ״משוך בחלקו של טורף״ (תוספות זבחים סא:); מקומה — בחירת מודל", x: 0, y: AZ + 2.4, z: 0, size: 1.5, layers: ["tribes", "tribesTosafot"] };
      const TL3R = { text: "הרצועה — מחלקו של יהודה, מאמתו הדרומית של המזבח ועד כותל החצר (ר״ת; עד היכן — בחירת מודל)", x: 0, y: AZ + 2.4, z: 0, size: 1.5, layers: ["tribes", "tribesRTam"] };
      const TL4T = { text: "״מזבח אוכל בחלקו של יהודה אמה״ — במזרח; לכן אין יסוד בקרן דרומית מזרחית (זבחים נג:)", x: 0, y: AZ + 11.5, z: 0, size: 1.3, layers: ["tribes", "tribesTosafot"] };
      const TL4R = { text: "״מזבח אוכל בחלקו של יהודה אמה״ — במזרח ובדרום (זבחים נג:)", x: 0, y: AZ + 11.5, z: 0, size: 1.3, layers: ["tribes", "tribesRTam"] };
      void TL3; void TL4;
      ctx.labels.push(TL1, TL2, TL3T, TL3R, TL4T, TL4R, TL5);
      let on = false;
      const ZS = CO2.AZ_W / 2 - 2.5, ZN = -ZS, XE = CO2.AZ_L / 2 - 2.5, XW = -XE;   // the court between its walls' inner faces (z -+65, x -+91)
      const apply = () => {
        const b = base(), dz = altarDz(), rt = !!(ctx.shared.altarRTam && ctx.shared.altarRTam.current === "rtam");
        const ax0 = b.x0, ax1 = b.x1, aN = b.z0 + dz, aS = b.z1 + dz, sx0 = ax0 + 1;
        const sz0 = rt ? aS - 1 : (b.ys + dz) + 3;   // the strip's north edge: the south amah (R. Tam), or three amot south of the yesod (Tosafot)
        YE.begin(); YS.begin(); BI.begin();
        YE.fit(ax1, XE, ZN, ZS, AZ, [1, 1, 1, 1]);                                       // Yehudah's: the court east of the line on the altar's east face
        if (ctx.shared.newCourt) { const nc = ctx.shared.newCourt; YE.fit(nc.x0 + 1, nc.x1 - 1, nc.z0 + 1, nc.z1 - 1, nc.y, [1, 1, 1, 1]); }   // and the outer court
        YS.fit(sx0, ax1, sz0, ZS, AZ, [1, 1, 1, 0]);                                       // the strip, to the court's south wall
        YS.column(ax1 - 1, ax1, aN + 1, aS, AZ, AZ + 9.3);                                 // the altar's east band (its north end's amah out)
        if (rt) YS.column(sx0, ax1 - 1, aS - 1, aS, AZ, AZ + 9.3);                         // R. Tam: and its south band (its west end's amah out)
        BI.fit(XW, sx0, ZN, ZS, AZ, [1, 1, 1, 1]);                                         // Binyamin's: west of the strip's line, the whole breadth
        BI.fit(sx0, ax1, ZN, sz0, AZ, [1, 1, 0, 1]);                                       // and north of the strip, to the line on the altar's east face
        YE.end(); YS.end(); BI.end();
        LT.visible = !rt; LR.visible = rt;
        par_moveLabel(ctx, TL1, (ax1 + XE) / 2 + 1, AZ + 2.8, -30);
        par_moveLabel(ctx, TL2, -10, AZ + 2.8, -55);
        par_moveLabel(ctx, TL3T, (sx0 + ax1) / 2, AZ + 2.4, (sz0 + ZS) / 2 + 3);
        par_moveLabel(ctx, TL3R, (sx0 + ax1) / 2, AZ + 2.4, (sz0 + ZS) / 2 + 3);
        par_moveLabel(ctx, TL4T, ax1 + 1, AZ + 11.5, aS + 1);
        par_moveLabel(ctx, TL4R, ax1 + 1, AZ + 11.5, aS + 1);
        TG.visible = on;
      };
      watchers.push(() => { if (on) apply(); });
      ctx.shared.features.tribes = { key: "tribes", timed: false, isOn: () => on, on: () => { on = true; apply(); }, off: () => { on = false; TG.visible = false; LT.visible = LR.visible = false; } };
    }

    // ---------- 6. THE WINDOWS OF BEIT HACHALIFOT, WHERE THE KNIVES WERE KEPT (CHALIFOT_WINDOWS_B2 of the Second Temple's 50-heichal.js) ----------
    // Middot 4:7 (89:34) "והוא היה נקרא בית החליפות, ששם גונזים את הסכינים"; Sukkah 5:8 (56:58) "בלגה לעולם חולקת בדרום, וטבעתה קבועה,
    // וחלונה סתומה"; Rashi there (2163:2731) "חלונות היו בבית החליפות בעובי כותלי התאים שבצפונו של היכל ששם גונזין את סכיניהן כדתנן במסכת
    // מדות (פ"ד משנה ז) וסתמו חלונה של בילגה". Twenty-four windows, one for each of the watches of I Chr 24:7-18 (38:795-806), in the north
    // wing (50-heichal.js: the wing's room z -16..-36, x 2.5..12.5, its floor at 12), on its west face - the wall against the chambers'
    // run ("בעובי כותלי התאים"), three rows of eight, two knives in each. Bilga's (the fifteenth lot, I Chr 24:14) is OPEN here: "וכששמעו
    // חכמים בדבר, קבעו את טבעתה וסתמו את חלונה" - "כשנכנסו יוונים להיכל" (Sukkah 56b, 108:1467), in the Second Temple's days; for "ויש
    // אומרים: משמרתו שוהה לבא" (108:1468) no time is said - open, a model choice. Until fix-c the house had 24 plain niches of a model
    // choice in both wings (removed from 50-heichal.js). The windows' size, height and places - model choices.
    {
      const F = LV2.HEI, XF = CO2.xHouseE;   // 12; the wing room's west face, x 2.5
      // CHALIFOT_B2_503 (הערות יוני 12.2026, ותשובתו: ״בית החליפות... חלונות כמו בב2 עם שמות המשמרות״): החלונות כמו בבית שני —
      // מסגרת עמוקה, שני מדפים ועליהם סכיני שחיטה (חלקם בנדן), ושלט אבן קטן מעל כל חלון ועליו שם המשמר (דברי הימים א כד, ז–יח, כסדר
      // הגורלות). הסדר — כמו בבית שני (הכרעת יוני שם): לעומד מולם, מימין לשמאל ומלמעלה למטה, השורה העליונה 1–8, השנייה 9–16, השלישית
      // 17–24. חלונה של בלגה פתוח כאן: ״קבעו את טבעתה וסתמו את חלונה״ — בימי בית שני (ראה למעלה). המידות והסידור — בחירת מודל
      const W24 = ["יהויריב", "ידעיה", "חרם", "שערים", "מלכיה", "מימן", "הקוץ", "אביה", "ישוע", "שכניהו", "אלישיב", "יקים", "חפה", "ישבאב", "בלגה", "אמר", "חזיר", "הפצץ", "פתחיה", "יחזקאל", "יכין", "גמול", "דליהו", "מעזיהו"];
      ctx.shared.watches24 = W24;
      const WIN_WALL = [[8, 7, 6, 5, 4, 3, 2, 1], [16, 15, 14, 13, 12, 11, 10, 9], [24, 23, 22, 21, 20, 19, 18, 17]];
      const nDark = new MeshBasicMaterial({ color: 0x3a2d20 });
      const bladeM = new MeshStandardMaterial({ color: 0xb9bcc0, metalness: 0.85, roughness: 0.3 });
      const handleM = new MeshStandardMaterial({ color: 0x5a3c22, roughness: 0.8 });
      const sheathM = new MeshStandardMaterial({ color: 0x2b1d12, roughness: 0.7 });
      const frameM = M2.stoneSmooth;
      const plateM = (() => {
        const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 512;
        const g2 = cv.getContext("2d");
        g2.direction = "rtl"; g2.textAlign = "center"; g2.textBaseline = "middle";
        for (let i = 0; i < 24; i++) {
          const gx = (i % 4) * 256, gy = Math.floor(i / 4) * 64;
          g2.fillStyle = "#d9cba6"; g2.fillRect(gx, gy, 256, 64);
          g2.strokeStyle = "#8c7650"; g2.lineWidth = 4; g2.strokeRect(gx + 3, gy + 3, 250, 58);
          g2.fillStyle = "#33240f"; g2.font = "bold 44px 'David','Frank Ruhl Libre','Times New Roman',serif";
          g2.fillText(W24[i], gx + 128, gy + 34);
        }
        const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace; tx.anisotropy = 8;
        return new MeshStandardMaterial({ map: tx, roughness: 0.85 });
      })();
      const PL_W = 1.0, PL_H = 0.22, PL_DY = 0.65;
      const plates = [];
      const tmp = new Group();
      // UNIFORM_STONE_700 (יוני, 21.12.2026 01:54: ״אגב זה כך גם בבית החליפות בב1״): מסגרות החלונות וטורי הארזים שעל הכותל כאן נבנו
      // בקופסאות שמרקמן מן 0 עד 1 בכל פאה - כל טור ארז, ארוך או קצר (בין החלונות), מתח את כל דוגמת העץ על אורכו, וכל מסגרת - את האבן.
      // עכשיו מרקמם לפי מקומם בעולם, באמות, כמו טורי הארזים של האולם עצמו (hei_worldUV ב־50-heichal.js: פאות x -> (-z, y + v0), פאות z ->
      // (x, y + v0), מעלה ומטה -> (x, -z)); v0 של טור ארז - מתחתיתו, כמו כל טור ארז של האולם (v0 = -תחתית הטור)
      const chUV = (geo, px, py, pz, v0) => {
        const p = geo.attributes.position, n = geo.attributes.normal, uv = geo.attributes.uv;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i) + px, yy = p.getY(i) + py, zz = p.getZ(i) + pz, ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
          if (ay >= ax && ay >= az) uv.setXY(i, x, -zz); else if (ax >= az) uv.setXY(i, -zz, yy + v0); else uv.setXY(i, x, yy + v0);
        }
        uv.needsUpdate = true;
        return geo;
      };
      // the windows on the wing room's west face (x XF), facing east: for one standing before them, the left is the south (c 0, z -18.2)
      // UNIFORM_STONE_700: מה שעל כותל הבית עצמו (z ±16..±27: ארבעת החלונות הראשונים בכל שורה, וטורי הכותל שם) - בקבוצה נפרדת, שנעלמת
      // עם כותל הבית בחתך ממזרח (ctx.sectionCut, ״פתח את העליות״) - עד כאן החלונות האלה ריחפו שם בלי כותל; מ־z ±27 - כותל האולם, שנשאר
      const tmpE = new Group(), platesE = [], KNL = new Map();
      const KN7 = [tm_vkBlade(0.5, 0.052, 0.011).translate(0, 0.006, 0.004), tm_vkBox(0.026, 0.062, 0.011, [[0.01, -0.53], [0.001, -0.515], [0, -0.35], [0, -0.04], [-0.003, -0.034], [-0.003, -0.01], [0.004, -0.003]], { grain: true, top: true, bot: true, k: 3 }),
        tm_vkBox(0.036, 0.046, 0.016, [[0.009, -0.004], [0.002, 0.006], [0.005, 0.045], [0.002, 0.09], [0.005, 0.13], [-0.001, 0.152], [0.005, 0.163], [0.014, 0.167]], { grain: true, top: true, bot: true, k: 3 })].map((g) => g.rotateX(Math.PI / 2));
      for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) {
        const z = -18.2 - c * 2.3, y = F + 2.4 + r * 1.3, k = r * 8 + c;
        const wi = WIN_WALL[2 - r][c] - 1;
        const T = Math.abs(z) < 27 ? tmpE : tmp, PL = Math.abs(z) < 27 ? platesE : plates;
        { const q = new PlaneGeometry(PL_W, PL_H), uv = q.attributes.uv, cx = wi % 4, cy = Math.floor(wi / 4);
          for (let j = 0; j < uv.count; j++) uv.setXY(j, (cx + uv.getX(j)) / 4, (8 - cy - 1 + uv.getY(j)) / 8);
          q.rotateY(Math.PI / 2); PL.push(q.translate(XF + 0.075, y + PL_DY, z)); }   // UNIFORM_STONE_700 (0.03 עד כאן)
        const d = new Mesh(new PlaneGeometry(0.8, 0.8), nDark); d.position.set(XF + 0.07, y, z); d.rotation.y = Math.PI / 2; T.add(d);   // UNIFORM_STONE_700: לפני טורי הכותל (0.02 עד כאן)
        // the reveal 0.3 deep, two shelves; [along the wall, up, width along, height, depth, out from the face]
        for (const [fz, fy, fw, fh, fd, fx] of [[0, 0.46, 1.0, 0.12, 0.3, 0.15], [0, -0.46, 1.0, 0.12, 0.3, 0.15], [-0.46, 0, 0.12, 0.8, 0.3, 0.15], [0.46, 0, 0.12, 0.8, 0.3, 0.15], [0, -0.07, 0.8, 0.035, 0.24, 0.13], [0, -0.30, 0.8, 0.035, 0.24, 0.13]]) {
          const f = new Mesh(chUV(new BoxGeometry(fd, fh, fw), XF + fx, y + fy, z - fz, 0), frameM); f.position.set(XF + fx, y + fy, z - fz); T.add(f);   // UNIFORM_STONE_700
        }
        for (const [sy, n] of [[-0.07, 2], [-0.30, 3]]) for (let q = 0; q < n; q++) {   // the knives lie along the wall, side by side
          const kx = XF + (0.05 + (n === 3 ? 0.05 + q * 0.055 : 0.07 + q * 0.09));
          const ky = y + sy + 0.0175, sz0 = z + 0.36 - ((k + q) % 2) * 0.04, sheath = (k + q) % 3 === 0;
          (KNL.get(T) || KNL.set(T, [[], [], []]).get(T)).forEach((L, i) => { if (i === 0 && sheath || i === 1 && !sheath) return; L.push(KN7[i].clone().translate(kx, ky + 0.028, sz0)); });   // KNIFE_702: סכין של ממש - להב, ידית עץ ומסמריה, או נדן (עד כאן ארבע תיבות)
        }
      }
      for (const [T, LL] of KNL) LL.forEach((L, i) => { if (L.length) { const q = new Mesh(mergeGeometries(L), [bladeM, sheathM, handleM][i]); q.castShadow = false; T.add(q); } });
      { const pm = new Mesh(mergeGeometries(plates), plateM); pm.userData.noPick = true; tmp.add(pm); }
      { const pm = new Mesh(mergeGeometries(platesE), plateM); pm.userData.noPick = true; tmpE.add(pm); }
      // CHALIFOT_BANDS_503 (יוני, 13.12.2026: ״תעשה את כולו כרותות ארזים — נראה לי שהוא מוגדר כחלק מן האולם״): הכותל שבו החלונות
      // (פני הכותל המזרחי של הבית בתוך חדר האגף) היה בחלקו z ±16..±27 אבן חלקה; עכשיו גם בו טור כרתת ארזים על כל שלושה טורי גזית, כמו
      // כל האולם (מלכים א ז, יב ״ולאלם הבית״; מצודת דוד, רלב״ג, מלבי״ם, רד״ק שם), בשני האגפים. הטור נקטע מול החלונות
      // UNIFORM_STONE_700 (יוני, 21.12.2026 01:54: ״אגב זה כך גם בבית החליפות בב1״): עד כאן טורי הארזים בלבד, מעל אבני כותל הבית
      // (z ±16..±27), שנדבכיהן בכל שלוש אמות מן הארץ (hei_worldUV, v0 0) - והארזים חתכו אותן בגבהים לא קבועים, ובגבול z ±27 פגשו את
      // כותל האולם, שכל טור גזית בו פותח את האבן מתחתיתו (bandWall, v0 = -תחתית הטור): אבן לא אחידה באותו כותל. עכשיו כל פני הכותל
      // שבחדר האגף, z ±16..±36 (עד הכותל החיצוני של האגף), מכוסים בטורים כמו האולם: שלושה טורי גזית, כל אחד בפני עצמו (v0 = -תחתיתו),
      // וטור ארז על גבם, עד ראש הכותל (46); עובי 0.06, כטורי הארזים שהיו כאן; החלונות לפני הטורים. מלוח החלון האפל
      // והשלט שמעליו - לפני הטורים (XF 0.07 ו־0.075; עד כאן 0.02 ו־0.03)
      {
        const ZA = 16, ZB = 36, TW = F + 34;   // TW: ראש הכותל (TOP של 50-heichal.js, 46)
        // (שני קטעים לכל טור: z ±16..±27 על כותל הבית - אל tmpE, ו־z ±27..±36 על כותל האולם; המרקם לפי העולם, ולכן בלי תפר ביניהם)
        for (const [za, zb, T] of [[ZA, 27, tmpE], [27, ZB, tmp]]) {
          const zEnd = (y) => (zb === ZB && y < F + 8 - 1e-6 ? ZB - 2 : zb);   // WICKET_702 (50-heichal.js): בשמונה האמות התחתונות פתוח שם מעבר הפשפש
          for (const sgn of [-1, 1]) for (let yb = F + 3; yb < TW - 1e-6; yb += 4) {
            const ze = zEnd(yb), zc = sgn * (za + ze) / 2;   // (שלם: החלונות לפניו; עד כאן נקטע מולם, וברווח נראתה אבן הכותל שמאחוריו)
            const bb = new Mesh(chUV(new BoxGeometry(0.06, 1, ze - za), XF + 0.03, yb + 0.5, zc, -yb), M2.cedar); bb.position.set(XF + 0.03, yb + 0.5, zc); T.add(bb);
          }
          for (const sgn of [-1, 1]) for (let ya = F; ya < TW - 1e-6; ya += 4) {   // טורי הגזית שבין טורי הארזים
            const ze = zEnd(ya), yt = Math.min(ya + 3, TW), zc = sgn * (za + ze) / 2;
            const sb = new Mesh(chUV(new BoxGeometry(0.06, yt - ya, ze - za), XF + 0.03, (ya + yt) / 2, zc, -ya), M2.stone); sb.position.set(XF + 0.03, (ya + yt) / 2, zc); T.add(sb);
          }
        }
      }
      const WG = new Group();
      WG.name = "chalifotWindows";
      g.add(WG);
      par_mergeInto(WG, tmp, { noPick: true });
      { const WGE = new Group(); WGE.name = "chalifotWindowsHouse"; g.add(WGE); par_mergeInto(WGE, tmpE, { noPick: true }); (ctx.sectionCut = ctx.sectionCut || []).push(WGE); }   // UNIFORM_STONE_700
      ctx.labels.push({ text: "בית החליפות — ״ששם גונזים את הסכינים״ (מידות ד, ז): כ״ד חלונות, אחד לכל משמר", x: XF + 1.2, y: F + 6.9, z: -26.25, size: 0.9 });
      ctx.shared.flyPoints = ctx.shared.flyPoints || {};
      // from the east and above, over the ulam's front and roof (the place opens them for 20 s, as the pill "פתח את האולם")
      // UNIFORM_STONE_700: המטרה חצי אמה לפני הכותל (עד כאן על פניו ממש - וההסתרה של מה שחוסם את המבט העמעמה את הכותל עצמו)
      ctx.shared.flyPoints.chalifotWindows = { pos: [27, F + 17, -26.25], target: [XF + 0.6, F + 3.4, -26.25] };
    }

    // ---------- 7. THE PILGRIM'S WALK AT A MAN'S EYE (PILGRIM_B2 of the Second Temple's 57-add208.js) ----------
    // Middot 2:2 (89:13): "כל הנכנסין להר הבית נכנסין דרך ימין ומקיפין ויוצאין דרך שמאל, חוץ ממי שארעו דבר, שהוא מקיף לשמאל"; the
    // Bartenura there (643:64): "כגון הנכנסים דרך שערי חלדה שהן מן הימין, מקיפין דרך שער הטדי". IN THIS HOUSE (the user's decision 111:
    // the way by the First Temple's own building, which has one gate on each side and no women's court): in by the southern gate - named
    // here "שער חולדה" - from the landing of the king's ascent before it, to the right (east) along the south of the great court, north
    // along its east (by the outer court and the eastern gate), west along its north, and out by the northern gate - "שער טדי". The walk
    // engine of 50-heichal.js (ctx.shared.walk); the eye 3.2 over the floor. The way and the pace - model choices; the order is the
    // Mishnah's, said in the Second Temple's days (the card says so).
    {
      // PILGRIM_FIG_488 (the user, 8.12.2026 13:48: "תוסיף אדם שעולה לרגל (כרעיון של מצב הליכה)"): a pilgrim walks before the eye (90-entry.js
      // ctx.shared.demoWalker), and the eye goes over his head - 4.6 over the floor (3.2 until now), as walk mode's eye behind its walker
      const EY = 4.6, Y = LV2.HAR + EY;
      // PILGRIM_EAST_502 (יוני, 10.12.2026: ״לא יכול להיות שהוא נכנס דרך הכבש מבית המלך״; 269: ״ג״): in by the eastern gate of the Mount,
      // up its ramp (20-mount.js: 84 amot, an amah in three, from the ground to the wall's face), and to the right - north - along the east,
      // west along the north, and out by the northern gate (Tadi). Until now up the king's winding ascent (RAMP13_420, the user's "ג" then).
      // The eye 4.6 over the ramp and its look along it; the way and the pace - model choices
      const MR = ctx.shared.mountRamps || { run: 84, rise: 28, wallFace: { E: 355.5 } }, WE = MR.wallFace.E, RUN = MR.run, GY = LV2.HAR - MR.rise;
      const rY = (x) => LV2.HAR - Math.min(RUN, Math.max(0, x - WE)) / 3;   // the ramp's surface over x (0 at the wall's face, out to RUN)
      const RK = (x) => [[x, rY(x) + EY, 0], [x - 24, rY(x - 24) + EY, 0]];
      const KEYS = [
        [0, [WE + RUN + 8, GY + EY, 0], [WE + RUN - 16, rY(WE + RUN - 16) + EY, 0]], [4, ...RK(WE + RUN - 28)], [8, ...RK(WE + 30)], [11, [WE + 3, Y, 0], [WE - 22, Y, 0]],
        [14, [WE - 16, Y, 0], [318, Y, -40]], [18, [318, Y, -22], [318, Y, -100]],
        [24, [314, Y, -128], [250, Y, -140]], [32, [190, Y, -141], [120, Y, -145]], [38, [116, Y, -148], [103, Y + 2, -170]],
        [42, [103, Y, -158], [103, Y + 3, -190]], [45, [103, Y, -171], [103, Y - 8, -215]]
      ];
      const CAPS = [
        [0, "״כל הנכנסין להר הבית נכנסין דרך ימין ומקיפין ויוצאין דרך שמאל״ (מידות ב, ב)"],
        [5, "ברטנורא שם: ״כגון הנכנסים דרך שערי חלדה שהן מן הימין, מקיפין דרך שער הטדי״. כאן — בכבש שלפני השער המזרחי"],
        [12, "נכנסים בשער המזרחי ופונים לימין — צפונה, לאורך המזרח"],
        [19, "״חוץ ממי שארעו דבר, שהוא מקיף לשמאל. מה לך מקיף לשמאל — שאני אבל, השוכן בבית הזה ינחמך״ (מידות ב, ב)"],
        [25, "מערבה, לאורך הצפון"],
        [37, "ויוצאים בשער הצפוני — שער טדי — דרך שמאל. המשנה נאמרה בימי הבית השני; המסלול בבית ראשון והשער שנכנסים בו — בחירת מודל"]
      ];
      const PW = { run: false, saved: null };
      // PILGRIM_GATES_700 (יוני, 20.12.2026 21:49: ״הוא נתקע בדלת במקום שהיא תפתח״ - ״עולה רגל״): כנפי שערי הר הבית עומדות פתוחות רק
      // מעט (20-mount.js: ajar 0.2 ו־0.38, ״כאילו נדחפו זה עתה״), וההולך והעין עברו ביניהן ודרכן - בשער המזרחי בכניסה, ובשער הצפוני (טדי)
      // ביציאה. בזמן ההליכה שני השערים האלה פתוחים לגמרי, כמו השער המערבי בהדגמת השילוח (LIB_GATE_503), ואחריה חוזרים כשהיו. קודם
      // השעה אוספת את השערים ופותחת את כולם (nightGates.demoPose(1); כל הדגמה פותחת אותם), כדי שהזווית הרחבה לא תיקלט אצלה כזווית הפתיחה
      // הרגילה, ושלא תחזיר אותם באמצע ההליכה
      const GW = { saved: null };
      const gatesWide = (on) => {
        if (on) {
          if (GW.saved) return;
          try { const NGt = ctx.shared.nightGates; if (NGt && typeof NGt.demoPose === "function") NGt.demoPose(1); else if (NGt && typeof NGt.release === "function") NGt.release(); } catch (_) {}
          GW.saved = [];
          const v = new Vector3(), xN = (CO2.harW + CO2.harE) / 2;   // השער הצפוני באמצע צדו (20-mount.js: MNT_NS_GATE_X); המזרחי על ציר הבית, z 0
          ctx.root.traverse((o) => {
            if (!o.userData || !o.userData.tmLeaf || !o.userData.walkDoor || !o.rotation.y) return;
            o.getWorldPosition(v);
            const east = Math.abs(v.x - CO2.harE) < 4 && Math.abs(v.z) < 8, north = Math.abs(v.z - CO2.harN) < 4 && Math.abs(v.x - xN) < 8;
            if (!east && !north) return;
            GW.saved.push([o, o.rotation.y]);
            o.rotation.y = (o.rotation.y < 0 ? -1 : 1) * 1.45;
          });
        } else if (GW.saved) { for (const [o, r] of GW.saved) o.rotation.y = r; GW.saved = null; }
      };
      // PILGRIM_LIFE_702 (סריקת ההדגמות, M-035): עולי הרגלים שבהר הבית - shared/frag/pilgrims.js, לשני הבתים. הכבש המזרחי, החצר, והכבש הצפוני
      const LIFE = tm_pilgrims(ctx, {
        kit: (G) => (typeof tm_figKit === "function" && typeof ark_kit === "function" ? tm_figKit(ctx, ark_kit(), G) : null),
        y: (x, z) => (x > WE ? rY(x) : z < MR.wallFace.N ? LV2.HAR - Math.min(RUN, MR.wallFace.N - z) / 3 : LV2.HAR),
        gate: (x, z) => Math.min(Math.abs(x - WE), Math.abs(z - MR.wallFace.N)), wide: (x, z) => (x > WE - 8 || z < MR.wallFace.N + 8 ? 0.9 : 1.15), floor: LV2.HAR, running: () => PW.run,
        groups: () => [[292, -62, 4], [268, -96, 3], [296, -112, 3], [236, -118, 4], [204, -112, 3], [176, -120, 4], [148, -114, 3], [70, -120, 4]],
        tail: [103, MR.wallFace.N - RUN - 60], meet: (pts, S) => S[pts.findIndex((p) => p[1] < -100)] - 20   // הפגישה - לפני הפינה הצפונית־מזרחית, באמצע הכתובית שעליו: הוא נראה מתקרב כל זמן הקריאה
      });
      const finish = () => {
        PW.run = false;
        LIFE.off();   // PILGRIM_LIFE_702
        gatesWide(false);   // PILGRIM_GATES_700
        if (ctx.shared.demoWalker) ctx.shared.demoWalker.set(false);   // PILGRIM_FIG_488
        const sv = PW.saved;
        if (sv && sv.lg) sv.lg.visible = sv.labels;
        if (sv && sv.view && ctx.shared.viewLimits) ctx.shared.viewLimits.back(sv.view);   // VIEW_BACK_701
        if (sv && sv.fade != null && ctx.shared.fadeState) ctx.shared.fadeState.on = sv.fade;
        PW.saved = null;
      };
      const start = () => {
        const Wk = ctx.shared.walk;
        if (!Wk) return false;
        if (typeof ctx.shared.stopDemos === "function") ctx.shared.stopDemos("pilgrimWalk");
        let lg = null; try { lg = ctx.root.getObjectByName("labels"); } catch (_) {}
        PW.saved = { lg, labels: lg ? lg.visible : true, view: ctx.shared.viewLimits ? ctx.shared.viewLimits.get() : null, fade: ctx.shared.fadeState ? ctx.shared.fadeState.on : null };
        if (lg) lg.visible = false;
        if (ctx.shared.fadeState) ctx.shared.fadeState.on = false;   // at a man's eye nothing is see-through: the gates he walks through stay whole
        if (ctx.shared.viewLimits) for (const k of KEYS) { ctx.shared.viewLimits.include(k[1]); ctx.shared.viewLimits.include(k[2]); }
        PW.run = true;
        gatesWide(true);   // PILGRIM_GATES_700
        if (ctx.shared.demoWalker) ctx.shared.demoWalker.set(true, { ahead: 11 });   // PILGRIM_AHEAD_603 (יוני, 14.12.2026: ״הולך הרגל הישראל לא נמצא כלל״: באחת עשרה אמות לפני העין הוא בתוך התמונה). PILGRIM_FIG_488; WALKER_SEEN_502 (יוני, 10.12.2026: ״שם לא מוצג הולך כלל״): 6 לפני העין (3.8 עד כאן) - בשדה הראייה (48 מעלות) ראשו היה בשולי התמונה התחתונים או מתחתם
        // LESSER_FULL_603: כשבית הדין שעל פתח הר הבית עומד אצל השער המזרחי (המתג ״מקום הסנהדראות הקטנות״), לשכתו - שגדלה בשביל דמויות
        // בגודל מלא - מגיעה מערבה עד x 316, והפנייה צפונה ב־x 318 עברה בתוכה (גם קודם עברה העין ארבע עשיריות אמה מכותלה). במצב הזה
        // ההולך ממשיך מערבה עוד שבע אמות, ופונה צפונה ב־x 311, ממערב ללשכה. המסלול - בחירת מודל (כמו קודם)
        const LP = ctx.shared.lesserPlace, K = LP && LP.mode === "mount" ? KEYS.slice(0, 4).concat([[14, [WE - 16, Y, 0], [WE - 44, Y, -3]], [17, [314, Y, -4], [311, Y, -40]], [19, [311, Y, -24], [311, Y, -100]]], KEYS.slice(6)) : KEYS;
        LIFE.on(K);   // PILGRIM_LIFE_702
        Wk.run(LIFE.low(K), CAPS, finish);
        return true;
      };
      const stop = () => { if (!PW.run) return; const Wk = ctx.shared.walk; if (Wk && Wk.on) Wk.stop(); else finish(); };
      const walkStop = () => (ctx.shared.demoStops || []).find((q) => q.id === "walk");
      (ctx.shared.demoStops || (ctx.shared.demoStops = [])).push({ id: "pilgrimWalk", running: () => PW.run, stop,
        pause: () => { const w = walkStop(); if (w && w.pause) w.pause(); },
        resume: () => { const w = walkStop(); if (w && w.resume) w.resume(); },
        paused: () => { const w = walkStop(); return !!(w && w.paused && w.paused()); }, restart: () => { stop(); start(); } });
      ctx.shared.pilgrimWalk = { start, stop, get on() { return PW.run; } };
    }

    // ---------- 8. THE WILLOW'S COMMANDMENT AND THE CIRCUIT OF THE ALTAR (ARAVAH_B2 of the Second Temple's 57-add208.js) ----------
    // Mishnah Sukkah 4:5 (56:44) "ובאין וזוקפין אותן בצדי המזבח, וראשיהן כפופין על גבי המזבח... בכל יום מקיפין את המזבח פעם אחת"; Sukkah
    // 45a (108:1165-1166) eleven amot, "כדי שיהו גוחות על גבי המזבח אמה"; "על היסוד מנח להו". From Rav Chaim Kanievsky, as brought in
    // Chalamish: many willows, thick at the foot, only where there is a yesod; perhaps not in the east and the south. IN THIS HOUSE: on the
    // yesod of the bronze altar (40-altar.js) along its north and west, as in the Second Temple (in Tosafot's reading of the First Temple's
    // yesod it ran along the south too, under the ramp - not drawn there: a model choice); eleven amot from the yesod's top (7) to 18, the
    // heads bent over the top (16). The circuit by the row "הקפת המזבח בערבה" (c1): priests alone (the default; Rashi Sukkah 43b), or
    // Israelites too (the Or Zarua in the name of the Yerushalmi). The way round the altar and its ramp keeps off the ten bases (45-vessels.js,
    // their block x 19..41) and the two tables. No tefillin - Chol HaMoed (ctx.shared.tefOff). The willows' number and form, the way, the
    // walkers' number and pace - model choices. In the altar's group: it goes with the row "מקום המזבח".
    {
      const AG = new Group();
      AG.name = "aravahDemo";
      AG.visible = false;
      const agp = altarG();
      (agp || g).add(AG);
      ctx.layers.aravahDemo = AG;
      const YT = AZ + 1;   // the yesod's top
      const AR = { circuit: "priests", built: false, walkers: { priests: [], all: [] }, t0: 0 };
      const AR_SP = 2.4;   // ROUND_HOLD_470: the walkers' pace on the way, amot a second (pose; roundLeft below)
      const trunkM = new MeshStandardMaterial({ color: 0x6d6a3e, roughness: 0.85 });
      const leafM = new MeshStandardMaterial({ color: 0x6f9a52, roughness: 0.8, side: DoubleSide });
      const leafIM = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, side: DoubleSide });
      const WG = {};
      const willows = (key) => {
        if (WG[key]) return WG[key];
        const b = base();
        const WGr = WG[key] = new Group(); WGr.name = "aravahWillows_" + key; AG.add(WGr);
        const x0 = b.yw, x1 = b.x1 + 1, zN = -b.ys, zS = b.ys;   // the yesod's outline: west x0, north zN
        const trunks = [], leaves = [];
        let q = 22112026;
        const rr = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
        const tubeOf = (pts, r0, r1, segs) => {
          const curve = new CatmullRomCurve3(pts), tube = new TubeGeometry(curve, segs, 1, 6, false), pos = tube.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            const ring = Math.floor(i / 7), u = ring / segs, c = curve.getPointAt(u), r = r0 + (r1 - r0) * Math.pow(u, 0.6);
            pos.setXYZ(i, c.x + (pos.getX(i) - c.x) * r, c.y + (pos.getY(i) - c.y) * r, c.z + (pos.getZ(i) - c.z) * r);
          }
          trunks.push(tube);
          return curve;
        };
        const leafAlong = (curve, u0, n, spread) => {
          for (let k = 0; k < n; k++) {
            const u = u0 + (1 - u0) * Math.sqrt(rr()), p = curve.getPoint(Math.min(1, u)), a = rr() * Math.PI * 2, sp = 0.04 + rr() * spread;
            leaves.push([p.x + Math.cos(a) * sp, p.y + (rr() - 0.3) * 0.2, p.z + Math.sin(a) * sp, rr() * Math.PI * 2, 0.25 + rr() * 0.75, rr()]);
          }
        };
        const willow = (fx, fz, ix, iz) => {
          const H = 10.6 + rr() * 0.8, reach = 2.5 + rr() * 0.6, px = -iz, pz = ix, sw = (rr() - 0.5) * 0.5, pts = [];
          for (let i = 0; i <= 10; i++) {
            const u = i / 10, y = YT + H * (u < 0.8 ? u : 0.8 + (u - 0.8) * 0.55);
            const bend = u < 0.72 ? 0.1 * u : 0.072 + Math.pow((u - 0.72) / 0.28, 1.5) * reach;   // the head bends over the altar
            pts.push(new Vector3(fx + ix * bend + px * sw * u, y, fz + iz * bend + pz * sw * u));
          }
          const ext = [H, sw], main = tubeOf(pts, 0.17 + rr() * 0.05, 0.035, 16);
          leafAlong(main, 0.38, 60, 0.3);
          const nb = 3 + Math.floor(rr() * 3);
          for (let k = 0; k < nb; k++) {
            const u0 = 0.3 + rr() * 0.4, p0 = main.getPoint(u0), side = (k % 2 ? 1 : -1) * (0.5 + rr() * 0.6), len = 1.8 + rr() * 1.8, inw = 0.3 + rr() * 0.6;
            const P = (t, up) => new Vector3(p0.x + px * side * t + ix * inw * t * t, p0.y + up, p0.z + pz * side * t + iz * inw * t * t);
            const bc = tubeOf([P(0, 0), P(0.45, len * 0.5), P(0.85, len * 0.85), P(1.2, len * 0.9 - 0.5)], 0.05, 0.015, 8);
            leafAlong(bc, 0.25, 32, 0.22);
          }
          return ext;
        };
        // ARAVA_SEE_702: חמש מן הערבות שבצפון - כל אחת לבדה, כדי שיזקפו אותן (tm_aravaRaise)
        const RX = [0, 1, 2, 3, 4].map((i) => x0 + 2.6 + i * (x1 - x0 - 5.6) / 4), up1 = WGr.userData.raise = [];
        for (let x = x0 + 0.5, k = 0; x < x1 - 0.3; x += 0.95 + (rr() - 0.5) * 0.35, k++) {   // along the north, on the yesod
          const z = k % 2 ? zN + 0.65 : zN + 0.3, n0 = trunks.length, m0 = leaves.length, [H, sw] = willow(x, z, 0, 1);
          if (RX.length && x >= RX[0]) { RX.shift(); const g1 = new Group(); g1.position.set(x, YT, z); WGr.add(g1); tm_willowMesh(g1, trunks.splice(n0), leaves.splice(m0), trunkM, leafIM, [x, YT, z]); up1.push({ g: g1, H, sw }); }
        }
        for (let z = zN + 1.3, k = 0; z < zS - 0.5; z += 0.95 + (rr() - 0.5) * 0.35, k++) willow(k % 2 ? x0 + 0.65 : x0 + 0.3, z, 1, 0);   // along the west
        tm_willowMesh(WGr, trunks, leaves, trunkM, leafIM);
        return WGr;
      };
      const build = () => {
        if (AR.built) return;
        AR.built = true;
        try {
          const PP = tm_people(ctx), branchG = new CylinderGeometry(0.02, 0.03, 1.6, 5).translate(0, 0.8, 0);
          const lulavG = new CylinderGeometry(0.018, 0.026, 1.9, 5).translate(0, 0.95, 0), etrogG = new SphereGeometry(0.1, 10, 8).scale(1, 1.35, 1);
          const lulavM = new MeshStandardMaterial({ color: 0x5f7a3a, roughness: 0.8 }), etrogM = new MeshStandardMaterial({ color: 0xd9c23a, roughness: 0.6 });
          const twig = new BoxGeometry(0.04, 0.3, 0.006);
          // FOUR_K (fix-k, 23.11.2026 - the user via the coordinator: "הכהנים אמורים להקיף עם ארבעת המינים בנטילה, ולא סתם בסחיבה"): as the
          // Second Temple's (57-add208.js FOUR_K) - every walker holds the four species in netilah all the way round: the lulav with its hadassim
          // and aravot upright in his right hand, the etrog in his left, the two hands close before his chest (shared/frag/arm-k.js, the kit's
          // arms and hand.js's hands). Until now the priests carried a willow's branch aside in a hanging hand
          //@@include arm-k
          // ARAVAH_209_K (the user's decision 209: "כהנים בערבה, ומתג ישראל — עם ד' מינים"): in the reading "priests" (o0) each priest holds a
          // willow's branch upright in his right hand, in netilah and shaken (Rashi in the card: "ביד נוטלין אותה ומנענעים ומקיפין בה"); in the
          // reading "all" (o1) every walker, priest and Israelite, the four species - the lulav in his right hand and the etrog in his left. Each
          // priest holds both, one shown at a time (pose, below)
          const AK = tm_armK(typeof ark_kit === "function" ? ark_kit() : null), sleeveOf = {};
          const mk = (kind, robe, list, n, name, israel) => {
            for (let i = 0; i < n; i++) {
              const G = new Group(); G.visible = false; AG.add(G);
              const rc = Array.isArray(robe) ? robe[i % robe.length] : robe;
              PP.crowd(G, [[0, 0, 0]], { y: 0, s: 1.4, pose: "stand", kind, robe: rc, tone: () => i % 4, exact: true, avnet: kind === "kohen" ? undefined : false, armsDown: false, name, arms: AK ? false : undefined });
              if (AK) {
                const sm3 = sleeveOf[rc] || (sleeveOf[rc] = new MeshStandardMaterial({ color: rc, vertexColors: true, roughness: 0.9 }));
                if (israel) G.userData.hold = AK.four(G, sm3);
                else { const hs = G.userData.holds = { aravah: AK.branch(G, sm3), four: AK.four(G, sm3) }; for (const o of hs.four.parts) o.visible = false; G.userData.hold = hs.aravah; G.userData.holdK = "aravah"; }   // ARAVAH_209_K
                list.push(G); continue;
              }
              if (israel) {
                const l = new Mesh(lulavG, lulavM); l.position.set(-0.36, 1.15, 0.3); l.rotation.x = 0.12; G.add(l);
                const et = new Mesh(etrogG, etrogM); et.position.set(0.36, 1.3, 0.32); G.add(et);
              } else {
                const br = new Mesh(branchG, leafM); br.position.set(-0.36, 1.15, 0.3); br.rotation.z = 0.25; G.add(br);
                for (let j = 0; j < 7; j++) { const t = new Mesh(twig, leafM); t.position.set(-0.36 + 0.25 * (0.4 + j * 0.09) + (j % 2 ? 0.06 : -0.06), 1.15 + 1.6 * (0.4 + j * 0.09), 0.3); t.rotation.z = j % 2 ? -0.6 : 0.6; G.add(t); }
              }
              list.push(G);
            }
          };
          mk("kohen", 0xf1ede2, AR.walkers.priests, 24, "aravahPriest", false);   // ARAVA_SEE_702: טור של ממש (עד כאן ארבעה עשר)
          mk("worker", [0x6b5a3e, 0x4a4f5a, 0x5c4a3a, 0x3e4a5e, 0x7a6a50], AR.walkers.all, 18, "aravahIsraelite", true);
          if (AK) AR.raiser = (WGr) => {   // ARAVA_SEE_702: הזוקפים, לערבות של המידה הנוכחית
            if (WGr.userData.raiser) return WGr.userData.raiser;
            const mat = sleeveOf[0xf1ede2] || (sleeveOf[0xf1ede2] = new MeshStandardMaterial({ color: 0xf1ede2, vertexColors: true, roughness: 0.9 }));
            const fig = (i) => { const G = new Group(); G.name = "aravahRaiser"; WGr.add(G); PP.crowd(G, [[0, 0, 0]], { y: 0, s: 1.4, pose: "stand", kind: "kohen", robe: 0xf1ede2, tone: () => (i + 1) % 4, exact: true, armsDown: false, arms: false, maxLv: 0, name: "aravahRaiser" }); return G; };
            return (WGr.userData.raiser = tm_aravaRaise(AK, fig, mat, WGr.userData.raise, AZ));
          };
        } catch (e) { console.warn("[parallels] aravah walkers", e && e.message); }
        // ARAVAH_TRUMPETS_702 (מעבר על כל ההדגמות, 29.12.2026): הכתובית אומרת ״תקעו והריעו ותקעו״ (סוכה ד, ה), ואיש לא תקע. שני כהנים עומדים לצד המזבח במזרח, בינו לבין דרך המקיפים, ותוקעים
        // כשהכתובית עולה. מקומם לא נתפרש - בחירת מודל
        try { AR.tr = tm_trumpetPair(ctx, AG, "aravahTrumpet"); AR.tr.up(0); } catch (e) { console.warn("[parallels] aravah trumpets", e && e.message); }
      };
      // the labels follow the altar's place (pushed now: the labels are made once)
      const LB = [];
      for (const [text, x, y, z, size] of [
        ["״ובאין וזוקפין אותן בצדי המזבח, וראשיהן כפופין על גבי המזבח״ (סוכה ד, ה)", ACX, AZ + 15, -14.5, 1.6],
        ["הערבות על היסוד בלבד — מפי הגר״ח קניבסקי, כפי שהובא בחלמיש", ACX - 17, AZ + 13.2, 3.5, 1.2],
        ["״בכל יום מקיפין את המזבח פעם אחת, ואומרים, אנא ה׳ הושיעה נא״ (סוכה ד, ה)", ACX, AZ + 17.2, 13, 1.5]]) {
        const l = { text, x, y, z: z + 10, size, layer: "aravahDemo" };
        ctx.labels.push(l); LB.push([l, z]);
      }
      // the way round, in the altar's frame: round the altar and its ramp; west of the yesod by 1.6, and south of the yesod no further
      // west than x 41.9 (the bases' block reaches x 41, and it stays where it is when the altar moves)
      const pathOf = () => {
        const b = base(), foot = yose() ? 44 : 42, R = 2.5, P = [];
        const XW = b.yw - 1.6, XWS = Math.max(XW, 41.9), XE = b.x1 + 4, ZN = -b.ys - 2.5, ZS = foot + 3;
        const arc = (cx, cz, a0) => { for (let i = 0; i <= 6; i++) { const a = a0 + (Math.PI / 2) * i / 6; P.push([cx + R * Math.cos(a), cz + R * Math.sin(a)]); } };
        arc(XE - R, ZN + R, -Math.PI / 2); arc(XE - R, ZS - R, 0); arc(XWS + R, ZS - R, Math.PI / 2);
        if (XWS > XW + 0.01) { P.push([XWS, b.ys + 2.6]); P.push([XW, b.ys + 1.2]); }   // the jog round the yesod's south-west corner (R. Yose's)
        arc(XW + R, ZN + R, Math.PI);
        const L = [0]; for (let i = 1; i <= P.length; i++) { const a = P[i - 1], c = P[i % P.length]; L.push(L[i - 1] + Math.hypot(c[0] - a[0], c[1] - a[1])); }
        return { P, L, len: L[P.length] };
      };
      let PATH = null, pathKey = "";
      const at = (s) => {
        const { P, L, len } = PATH; s = ((s % len) + len) % len;
        let i = 1; while (i < L.length && L[i] < s) i++;
        const a = P[(i - 1) % P.length], c = P[i % P.length], u = (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
        return [a[0] + (c[0] - a[0]) * u, a[1] + (c[1] - a[1]) * u, Math.atan2(a[0] - c[0], a[1] - c[1])];   // walking toward smaller s
      };
      const pose = () => {
        const t = (performance.now() - AR.t0) / 1000, sp = AR_SP;
        if (AR.tr && PATH) { const [u, n] = tm_aravahBlow(t, PATH.len / sp); AR.tr.up(u); if (n >= 0 && n !== AR.blown) { AR.blown = n; if (typeof ctx.shared.sfx === "function") { try { ctx.shared.sfx("trumpets"); } catch (_) {} } } }   // ARAVAH_TRUMPETS_702
        const list = AR.circuit === "all" ? AR.walkers.priests.concat(AR.walkers.all) : AR.walkers.priests;
        for (const G of AR.walkers.priests.concat(AR.walkers.all)) if (!list.includes(G)) G.visible = false;
        if (!list.length || !PATH) return;
        const gap = PATH.len / list.length, per = PATH.len / sp, tu = ((t % per) + per) % per, first = AR.story && tu < 0.335 * per;   // ARAVA_SEE_702: בזמן הזקיפה עוד אין מקיפים
        { const W1 = willows(yose() ? "yose" : "chronicles"), rk = (first || W1.userData.raiser) && AR.raiser ? AR.raiser(W1) : null; if (rk) rk.set(AR.story && tu < TM_ARAVA_U[0] * per ? tu : null, TM_ARAVA_U[0] * per); }
        list.forEach((G, i) => {
          const [x, z, yaw] = at(-t * sp + i * gap);
          G.position.set(x, AZ + Math.abs(Math.sin(t * 4.2 + i * 1.3)) * 0.05, z); G.rotation.y = yaw; G.visible = !first;
          { const hs = G.userData.holds, want = AR.circuit === "all" ? "four" : "aravah";   // ARAVAH_209_K: the priest's - by the reading
            if (hs && G.userData.holdK !== want) { for (const o of hs[G.userData.holdK].parts) o.visible = false; for (const o of hs[want].parts) o.visible = true; G.userData.hold = hs[want]; G.userData.holdK = want; } }
          if (G.userData.hold && G.userData.hold.tick) G.userData.hold.tick(t + i * 0.37);   // FOUR_K: the willow shaken
        });
      };
      const sync = () => {
        const key = yose() ? "yose" : "chronicles", dz = agp ? altarDz() : 0;
        if (key !== pathKey) { PATH = pathOf(); pathKey = key; }
        const W = willows(key);
        for (const k in WG) WG[k].visible = WG[k] === W;
        if (AR.tr) { const x = base().x1 + 1.6; AR.tr.at([[x, AZ, -3, 2.45], [x, AZ, -5.3, 2.45]]); }   // ARAVAH_TRUMPETS_702: פניהם לצפון־מזרח, אל המקיפים
        for (const [l, z] of LB) if (Math.abs(l.z - (z + dz)) > 1e-6) par_moveLabel(ctx, l, l.x, l.y, z + dz);
      };
      const tefOn = (on) => { const TO = ctx.shared.tefOff || (ctx.shared.tefOff = new Set()); if (on) TO.add("aravah"); else TO.delete("aravah"); };
      // TEF_OFF_482 (a report, 2.12.2026: "יש להכהנים תפילין בניסוך המים למרות שזה בלילה, וכן חול המועד. זה נוגע גם למצות ערבה"): the
      // demonstrations wrote their reasons into ctx.shared.tefOff, and nothing in this house read it (the Second Temple's 55-payis.js
      // does) - so the tefillin stayed. Now, once a frame: while any reason stands, the priest kit's tefillin are hidden (the user's rule,
      // 22.11.2026: none on Shabbat, a festival, its middle days, nor by night)
      ctx.animated.push(() => {
        const K = ark_kit.kit, TO = ctx.shared.tefOff;
        if (!K || !K.TEF) return;
        const off = !!(TO && TO.size > 0);
        if (K.TEF.on === off) K.tefSet(!off);
      });
      ctx.shared.aravah = {
        get circuit() { return AR.circuit; },
        setCircuit(m) { AR.circuit = m === "all" ? "all" : "priests"; if (AG.visible) pose(); return AR.circuit; },
        show() { const F2 = ctx.shared.features.aravah; if (F2 && !F2.isOn()) F2.on(); }
      };
      ctx.shared.features.aravah = { key: "aravah", timed: false, isOn: () => AG.visible,
        on: () => { build(); sync(); AR.t0 = performance.now(); AR.blown = -1; AR.pausedAt = null; AG.visible = true; tefOn(true); pose(); },
        off: () => { AG.visible = false; AR.pausedAt = null; AR.story = false; tefOn(false); } };
      // DEMO_STOP_G (the user, 23.11.2026 01:18): any switch, place or view ends the circuit and takes its figures away (as every demonstration).
      // DEMO_PAUSE_ARAVAH_420: and the bar of the demonstrations - "השהה" holds the circuit where it is (the figures stay), "המשך" goes on from
      // there, "מההתחלה" starts it again
      AR.pausedAt = null;
      // ROUND_HOLD_470 (the scan of 1.12.2026, V-B-25: the reading's slide that turned it on stood two minutes - the engine's cap): roundLeft() -
      // the seconds left of the present circuit (the way's length at the walkers' pace), so that a slide of the presentation shows one circuit
      (ctx.shared.demoStops || (ctx.shared.demoStops = [])).push({ id: "aravahDemo1", continuous: true, running: () => AG.visible, stop: () => ctx.shared.features.aravah.off(),
        roundLeft: () => { const per = PATH ? PATH.len / AR_SP : 0, t = ((AR.pausedAt !== null ? AR.pausedAt : performance.now()) - AR.t0) / 1000; return per > 0 ? Math.max(0, per - (((t % per) + per) % per)) : 0; },
        pause: () => { if (AG.visible && AR.pausedAt === null) AR.pausedAt = performance.now(); },
        resume: () => { if (AR.pausedAt !== null) { AR.t0 += performance.now() - AR.pausedAt; AR.pausedAt = null; } },
        paused: () => AG.visible && AR.pausedAt !== null,
        frac: () => { const per = PATH ? PATH.len / AR_SP : 0, t = ((AR.pausedAt !== null ? AR.pausedAt : performance.now()) - AR.t0) / 1000; return AG.visible && per > 0 ? (((t % per) + per) % per) / per : -1; }, total: () => (PATH ? PATH.len / AR_SP * 1000 : 0),   // DEMO_SCRUB_702: הקפה אחת
        restart: () => { const F2 = ctx.shared.features.aravah, st = AR.story; F2.off(); F2.on(); AR.story = st; } });
      // ARAVAH_CAP_702 (סריקת ההדגמות, M-039): בבית שני תוקן זה כבר ב־ARAVAH_CAP_503 (״מצלמה קבועה, בלי כתובית״), וכאן נשאר מבט אחד, רחוק ועומד, בלי שום הסבר. עכשיו כתובית בלשון המשנה לפי חלקי ההקפה
      // (walk.say - במצגת רק הלוח של השקופית); וכשההדגמה נפתחת מן התפריט, העין מקיפה לאט את המזבח, קרוב אל המקיפים: קשת מצפון אל צפון־מזרח ובחזרה - שם הערבות (הן על היסוד, ובמזרח ובדרום אין יסוד; משם מילאו הכבש וכותל חלק את התמונה), ולא ממערב - שם המכונות והאולם;
      // סיבוב אחד, ונשארת. כל נגיעה של המשתמש עוצרת אותה. הקשת - בחירת מודל
      const ACAPS = TM_ARAVA_CAPS;
      let aSaid = "", camT0 = -1, camLb = null;
      // ARAVAH_LABELS_702: כל זמן המבט של ההדגמה השמות והשלטים שבאוויר מוסתרים, כבבית שני - הם חזרו על לשון הכתובית, מעל המזבח; נגיעה במודל או סוף ההדגמה - וחוזרים
      const lbBack = () => { if (camLb) { camLb[0].visible = camLb[1]; camLb = null; } };
      const aSay = (txt) => { const Wk = ctx.shared.walk; if (txt === aSaid || !Wk || typeof Wk.say !== "function") return; aSaid = txt; Wk.say(txt); };
      // ARAVA_SEE_702: ארבעה מבטים, אחד לכל כתובית (shared/frag/arava-kit.js), במקום קשת אחת רחוקה, שבה המקיפים היו נקודות
      const camS = { i: -1, u: 2, gap: 0 };
      const arcAt = (u) => {
        const dz = altarDz(), b = base(), key = yose() ? "yose" : "chronicles"; if (!PATH || key !== pathKey) { PATH = pathOf(); pathKey = key; }
        const n = AR.circuit === "all" ? 42 : 24, t = AG.visible ? ((AR.pausedAt !== null ? AR.pausedAt : performance.now()) - AR.t0) / 1000 : 0, xs = [b.yw + 2.6, b.x1 - 2];
        const [pos, target] = tm_aravaEye(u, { F: AZ, cx: ACX, cz: dz, dz, zN: -b.ys, xs, tr: [b.x1 + 1.6, -4.15], at, len: PATH.len, n, sp: AR_SP, t, pz: 8, R: [31, 46, 20], A: [-0.85, -1.25], st: camS });
        return { pos, target };
      };
      ctx.shared.aravah.tour = () => { camT0 = performance.now(); AR.story = true; if (!camLb) { let lg = null; try { lg = ctx.root.getObjectByName("labels"); } catch (_) {} if (lg) { camLb = [lg, lg.visible]; lg.visible = false; } } };
      ctx.shared.aravah.view = () => arcAt(0);   // מבט המקום (70-ui.slots.js) - תחילת הקשת, שלא תהיה קפיצה
      for (const ev of ["pointerdown", "wheel", "touchstart", "keydown"]) window.addEventListener(ev, () => { camT0 = -1; lbBack(); }, true);
      ctx.animated.push(() => {
        if (!AG.visible) { aSay(""); camT0 = -1; lbBack(); return; }
        const now = performance.now();
        if (AR.pausedAt !== null) { if (camT0 >= 0) camT0 += now - (AR.camAt || now); AR.camAt = now; return; }
        AR.camAt = now; sync(); pose();
        const per = PATH ? PATH.len / AR_SP : 0, k = per > 0 ? (((now - AR.t0) / 1000) % per) / per : 0;
        let c = ACAPS[0]; for (const q of ACAPS) if (k >= q[0]) c = q; aSay(c[1]);
        if (camT0 < 0 || !ctx.camera || !ctx.controls) return;
        if (typeof ctx.camFlying === "function" && ctx.camFlying()) { camT0 = now; return; }   // אחרי טיסת המקום
        const v = arcAt(k);   // ARAVAH_LOOP_702 (29.12.2026): הקשת לפי שעון ההקפה, כמו הכתוביות, וחוזרת חלילה כל זמן שההדגמה פועלת (עד כאן נעצרה אחרי סיבוב אחד, והכתוביות חזרו מתחילתן)
         ctx.camera.position.set(...v.pos); ctx.controls.target.set(...v.target);
      });
    }

    // ---------- 9. THE WATER'S LIBATION FROM THE SHILOACH - A DEMONSTRATION (SHILOACH_305 / SHILOACH_CHALAMISH_B2 of the Second Temple) ----------
    // Mishnah Sukkah 4:9 (56:48): "נסוך המים כיצד. צלוחית של זהב מחזקת שלשת לגים היה ממלא מן השלוח. הגיעו לשער המים, תקעו והריעו ותקעו.
    // עלה בכבש ופנה לשמאלו, שני ספלים של כסף היו שם... מערבי של מים, מזרחי של יין... ולמנסך אומרים לו, הגבה ידך"; Sukkah 5:4 (56:54) - the
    // two priests with trumpets "בשער העליון שיורד מעזרת ישראל לעזרת נשים... עד שמגיעין לשער היוצא מזרח... הפכו פניהן למערב"; Tamid 7:3
    // (88:40) - the deputy on the horn with the sudar, the two on the table of the fats. IN THIS HOUSE (the user's decision 111): the way by
    // the First Temple's own building - no women's court and no gates of Chulda. The inner court's east gate (its round steps go down to the
    // outer court - Rashi on I Kings 6:36 calls that court "עזרת נשים") stands for "השער העליון", the outer court's east gate for "השער היוצא
    // מזרח"; across the great court to its west gate and down its stairs to the valley, south along it to the spring in the south-west corner
    // of the City of David (the user's 117, renewed: ctx.shared.shiloachSpring1 - its place, the spout and the stream - the shared builder
    // of the Second Temple's spring, shared/frag/shiloach.js); back by the same way and stairs, and across the great court to the inner
    // court's south-eastern gate, which stands for "שער המים" (the easternmost of the south, as Middot 1:4 orders the
    // Second Temple's gates - a model choice), up the ramp, to the left, into the western bowl (40-altar.js: the bowls by the south-west horn).
    // The card says the order is the Mishnah's, said in the Second Temple's days. At night by torches, back at dawn (as Chalamish draws the
    // Second Temple's); no tefillin (ctx.shared.tefOff). The way, its times and the figures' places - model choices.
    {
      const SP1 = () => ctx.shared.shiloachSpring1 || null;
      // the priests are the First Temple's own priest-kit figures (58-ark.js ark_priestFig: the white kutonet, the avnet, the migba'at),
      // a grip in each hand for the flask and the sudar
      const K = (() => { try { return typeof ark_kit === "function" && typeof ark_priestFig === "function" ? ark_kit() : null; } catch (_) { return null; } })();
      const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = (u) => u * u * (3 - 2 * u), lerp = (a, b, u) => a + (b - a) * u;
      const fnc = (f) => typeof f === "function";
      const groundY = (x, z, from) => { const y = fnc(ctx.shared.floorY) ? ctx.shared.floorY(x, from == null ? 40 : from, z) : -Infinity; return isFinite(y) ? y : -28; };
      const mkPriest = (n) => {
        const f = ark_priestFig(n), KG = ark_kitArms();
        for (const A2 of [f.L, f.R]) { const grip = new Group(); grip.position.set(0, -(KG.P.fo + 0.08), 0.03); A2.el.add(grip); A2.grip = grip; }
        f.g.traverse((m) => { if (m.isMesh) m.userData.noPick = true; });
        f.g.name = "shiloachPriest1";
        f.g.visible = false;
        return f;
      };
      const setArm = (A2, v, side) => { A2.sh.rotation.set(v[0], 0, side * v[1]); A2.el.rotation.set(v[2], 0, 0); };
      const ARM = { rest: [0.05, 0.08, -0.15], carry: [-0.25, 0.1, -0.85], fill: [-1.05, 0.12, -0.35], pour: [-1.2, 0.1, -0.55], tR: [-1.42, 0.05, -0.2], tL: [-1.28, -0.06, -0.38] };
      // TRUMPET_HANDS_N11: the First Temple's priest-kit figure has its hand fixed on the forearm (no wrist), so the two who blow are given a wrist
      // with the kit's hand (K.handWr), as the Second Temple's mkPriest has: the hand closes round the trumpet and the wrist turns the ring along it
      const KGP = () => ark_kitArms().P;
      const wristOn = (f) => {
        const KG = ark_kitArms(), HWk = (K.handWr && K.handAt) ? true : false;
        for (const A2 of [f.L, f.R]) {
          if (!HWk || A2.wr) continue;
          if (A2.hand) A2.hand.visible = false;
          const wr = new Group(); wr.position.y = -KG.P.fo; A2.el.add(wr);
          A2.hand2 = new Mesh(K.handWr(A2.side, "rest"), K.mHand); A2.hand2.castShadow = true; A2.hand2.userData.noPick = true; wr.add(A2.hand2);
          A2.wr = wr;
          const G = K.handAt(A2.side, "grip");
          A2.grip.position.set(G.x, -KG.P.fo + G.y, G.z);
        }
      };
      const holdB2 = (A2) => { if (A2.hand2) A2.hand2.geometry = K.handWr(A2.side, "grip"); };
      const _gq = new Quaternion(), _gv = new Vector3();
      const gripAlign = (A2, qt) => {
        if (!A2.wr) return;
        A2.el.updateWorldMatrix(true, false);
        A2.el.getWorldQuaternion(_gq).invert();
        _gv.set(0, 1, 0).applyQuaternion(qt).applyQuaternion(_gq);
        const AX = K.handAt(A2.side, "gripAx"), G = K.handAt(A2.side, "grip");
        A2.wr.quaternion.setFromUnitVectors(AX, _gv);
        A2.grip.position.copy(G).applyQuaternion(A2.wr.quaternion);
        A2.grip.position.y -= KGP().fo;
        A2.grip.updateMatrixWorld(true);
      };
      // ---- TRUMPET_HANDS_N11 (the user: "בהדגמות כהנים עם חצוצרות - הכהנים לא אוחזים את החצוצרה בידיים"): the trumpet is in BOTH hands in
      // every frame - the right by the mouthpiece, the left along the tube - whether he blows (at the mouth), walks or stands (before the
      // chest, its bell up and forward). `up` 0..1 - from the carrying pose to the mouth. The trumpet is placed in the figure's lean frame
      // (f.tr), and each arm is solved to it (the shoulder's two turns and the elbow's, damped Gauss-Newton on the hand's ring); the
      // wrist then turns the ring to the tube's way (gripAlign) and the arm is solved again. The poses and the places on the tube - model choices
      const TRUH = (() => {
        const eul = new Euler(), qS = new Quaternion(), qE = new Quaternion(), vq = new Vector3(), vp = new Vector3(), vt = new Vector3(), qW = new Quaternion();
        const P0 = new Vector3(), P1 = new Vector3(), P2 = new Vector3(), P3 = new Vector3();
        // the hand ring's place in the lean frame, for the arm's angles a (shoulder x), b (its turn out), c (elbow x)
        const fk = (A2, a, b, c, out) => {
          eul.set(a, 0, A2.side * b, "XYZ"); qS.setFromEuler(eul);
          eul.set(c, 0, 0, "XYZ"); qE.setFromEuler(eul);
          out.copy(A2.grip.position).applyQuaternion(qE).add(vq.set(0, -KGP().up, 0)).applyQuaternion(qS).add(vp.set(A2.side * KGP().sx, KGP().sy, 0));
          return out;
        };
        const solve = (A2, T, iters) => {
          let [a, b, c] = A2.ik || [-1.2, 0.05, -0.8];
          for (let it = 0; it < iters; it++) {
            fk(A2, a, b, c, P0);
            const r0 = vt.copy(T).sub(P0);
            if (r0.lengthSq() < 1e-8) break;
            const e = 1e-3, J = [];
            fk(A2, a + e, b, c, P1); J.push(P1.clone().sub(P0).multiplyScalar(1 / e));
            fk(A2, a, b + e, c, P2); J.push(P2.clone().sub(P0).multiplyScalar(1 / e));
            fk(A2, a, b, c + e, P3); J.push(P3.clone().sub(P0).multiplyScalar(1 / e));
            // damped least squares: d = J^T (J J^T + l I)^-1 r
            const l = 0.02, M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], rr = [r0.x, r0.y, r0.z], g = (v, i) => (i === 0 ? v.x : i === 1 ? v.y : v.z);
            for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { let q = i === j ? l : 0; for (let k = 0; k < 3; k++) q += g(J[k], i) * g(J[k], j); M[i][j] = q; }
            const det = M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
            if (Math.abs(det) < 1e-12) break;
            const inv = (i, j) => { const i1 = (i + 1) % 3, i2 = (i + 2) % 3, j1 = (j + 1) % 3, j2 = (j + 2) % 3; return (M[j1][i1] * M[j2][i2] - M[j1][i2] * M[j2][i1]) / det; };
            const y = [0, 1, 2].map((i) => inv(i, 0) * rr[0] + inv(i, 1) * rr[1] + inv(i, 2) * rr[2]);
            a += J[0].x * y[0] + J[0].y * y[1] + J[0].z * y[2];
            b += J[1].x * y[0] + J[1].y * y[1] + J[1].z * y[2];
            c += J[2].x * y[0] + J[2].y * y[1] + J[2].z * y[2];
            a = Math.max(-2.9, Math.min(1.0, a)); b = Math.max(-1.1, Math.min(1.2, b)); c = Math.max(-2.75, Math.min(0.05, c));
          }
          A2.ik = [a, b, c];
          setArm(A2, [a, b, c], A2.side);
          return fk(A2, a, b, c, P0).distanceTo(T);
        };
        const SR = 0.16, SL = 0.56;   // where on the tube (from the mouthpiece) the right and the left hand hold it
        // the whole hold; returns the larger miss of the two hands (in amot)
        const hold = (f, up) => {
          const tr = f.tr, k = Math.max(0, Math.min(1, up));
          const my = K.HEAD_Y * K.FS - 0.17;
          tr.position.set(0, KGP().sy - 0.5 + (my - (KGP().sy - 0.5)) * k, 0.3 + (0.14 - 0.3) * k);
          tr.rotation.set(0.85 + (1.25 - 0.85) * k, 0, 0);
          tr.visible = true;
          tr.updateMatrix();
          let miss = 0;
          for (const [A2, s] of [[f.R, SR], [f.L, SL]]) {
            P0.set(0, s, 0).applyMatrix4(tr.matrix);
            const T = P0.clone();
            holdB2(A2);
            miss = Math.max(miss, solve(A2, T, 6));
            // the wrist turns the ring along the tube, then the arm is solved again to the ring's new place
            f.g.updateWorldMatrix(true, false);
            f.lean.updateWorldMatrix(true, false);
            A2.sh.updateMatrixWorld(true);
            tr.updateWorldMatrix(true, false);
            tr.getWorldQuaternion(qW);
            gripAlign(A2, qW);
            miss = Math.max(miss, solve(A2, T, 4));
            A2.sh.updateMatrixWorld(true);
          }
          return miss;
        };
        return { hold };
      })();
      // ---- the night (the Second Temple's 55-payis.js NIGHT, carried over: the sky's sun under the horizon, the lights low; the dawn)
      const NIGHT = ctx.shared.nightKit || (ctx.shared.nightKit = (() => {
        let sky = null, sun = null, hemi = null, saved = null, envOff = false;
        const P = {
          night: { el: -16, az: 0.15, sunI: 0.5, sunC: 0x8fa6d8, hemI: 1.35, hemC: 0x7f8fc4, gndC: 0x3d4668, fog: 0x0a0f1c, exp: 1.0 },
          alot: { el: -11, az: 0.15, sunI: 0.5, sunC: 0x94a9d8, hemI: 1.35, hemC: 0x7f8fc4, gndC: 0x3d4668, fog: 0x121829, exp: 1.0 },
          heir: { el: -2, az: 0.15, sunI: 0.7, sunC: 0xffd9b0, hemI: 1.3, hemC: 0xa0a6c0, gndC: 0x5a5a68, fog: 0x4a4a58, exp: 0.95 },
          morning: { el: 9, az: 0.2, sunI: 1.5, sunC: 0xffe2bd, hemI: 0.62, hemC: 0xa9b3c8, gndC: 0x4a4436, fog: 0x8d8f98, exp: 0.9 }
        };
        const find = () => {
          if (sky && sun && hemi) return true;
          for (const o of ctx.scene.children) {
            if (o.isDirectionalLight) sun = o;
            else if (o.isHemisphereLight) hemi = o;
            else if (o.material && o.material.uniforms && o.material.uniforms.sunPosition) sky = o;
          }
          return !!(sky && sun && hemi);
        };
        const c1 = new Color(), c2 = new Color(), DAWN_H = 2;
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
          if (ctx.scene.fog) ctx.scene.fog.color.setHex(mixHex(A.fog, B.fog, k));
          ctx.renderer.toneMappingExposure = L(A.exp, B.exp);
        };
        return {
          P,
          begin() {
            if (!find() || saved) return !!saved;
            saved = { sp: sky.material.uniforms.sunPosition.value.clone(), sunI: sun.intensity, sunC: sun.color.getHex(), hemI: hemi.intensity,
              hemC: hemi.color.getHex(), gndC: hemi.groundColor.getHex(), fog: ctx.scene.fog ? ctx.scene.fog.color.getHex() : 0,
              exp: ctx.renderer.toneMappingExposure, env: ctx.scene.environment };
            return true;
          },
          set(a, b, k) {
            if (!saved) return;
            const A = P[a], B = P[b || a];
            apply(A, B, Math.max(0, Math.min(1, k || 0)));
            const el = A.el + (B.el - A.el) * Math.max(0, Math.min(1, k || 0)), dark = el < 3;
            if (dark !== envOff) { envOff = dark; ctx.scene.environment = dark ? null : saved.env; }
            // DAWN_ENV_702 (M-043): אור הסביבה נדלק כאן בבת אחת (הוא מתג: החומרים המכוונים נושאים אותו בעצמם - 10-core.js), והתמונה קפצה מדמדומים לצהריים. לכן אור הכיפה עולה
            // בהדרגה לפני המתג, בגוון אור הסביבה, עד אותה בהירות, וברגע שהסביבה נדלקת הוא חוזר למידתו. DAWN_H - נמדד בשלושה מבטים (המזבח, החצר, שער המים). לא בחשיפה: היא מחשיכה גם את השמים
            if (dark && el > -2) {
              const q = (el + 2) / 5, h = DAWN_H * q * q * (3 - 2 * q), w = h / (hemi.intensity + h);
              hemi.intensity += h; hemi.color.lerp(c2.setHex(0xffffff), w); hemi.groundColor.lerp(c2.setHex(0xa89c88), w);
            }
          },
          end() {
            if (!saved) return;
            sky.material.uniforms.sunPosition.value.copy(saved.sp);
            sun.intensity = saved.sunI; sun.color.setHex(saved.sunC);
            hemi.intensity = saved.hemI; hemi.color.setHex(saved.hemC); hemi.groundColor.setHex(saved.gndC);
            if (ctx.scene.fog) ctx.scene.fog.color.setHex(saved.fog);
            ctx.renderer.toneMappingExposure = saved.exp;
            ctx.scene.environment = saved.env;
            envOff = false;
            saved = null;
          },
          get on() { return !!saved; }
        };
      })());
      const SHL = { D: null, run: false, night: false, saved: null };
      const AW = (x, lz) => [x, lz + altarDz()];   // in the altar's frame (the row "מקום המזבח" moves it)
      const yAt = (D2, x, z, near) => { const k = Math.round(x * 4) + "," + Math.round(z * 4) + "," + Math.round(near); let y = D2.ys.get(k); if (y === undefined) { y = groundY(x, z, near + 2.6); D2.ys.set(k, y); } return y; };
      const plen = (pts) => { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; };
      const along = (pts, u) => {
        const L = plen(pts) * clamp(u, 0, 1);
        let acc = 0;
        for (let i = 1; i < pts.length; i++) {
          const a = pts[i - 1], b = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
          if (acc + l >= L || i === pts.length - 1) { const f = l > 0 ? clamp((L - acc) / l, 0, 1) : 0; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), Math.atan2(b[0] - a[0], b[1] - a[1])]; }
          acc += l;
        }
        return [pts[0][0], pts[0][1], 0];
      };
      // the beats (demo seconds; the walk engine runs them at ctx.shared.demoSlow)
      // (the user's decision 117, renewed 22.11.2026 14:35: the spring in the west - the way out by the great court's west gate, longer)
      const T = { walk0: 4.0, out1: 9.0, decl1: 11.8, east1: 18.8, steps1: 21.6, path1: 33.6, rim1: 34.8, fill0: 35.6, fill1: 38.6, back0: 39.6,
        backS: 51.6, back1: 54.0, wg0: 61.0, wg1: 63.4, blow0: 63.6, blow1: 67.8, in1: 70.6, ramp1: 75.0, top1: 77.8, pour0: 78.4, pour1: 82.0, end: 84.6 };
      const FILL_LEAN = 0.1, POUR_LEAN = 0.08, TILT = 1.62;
      const QG = new Quaternion(), QT = new Quaternion(), AX = new Vector3(), NECK = new Vector3(0, -0.21, 0), MOUTH = new Vector3(0, 0.3, 0), V1 = new Vector3();
      const setJug = (fig, jug, tilt, yaw) => {
        fig.g.updateMatrixWorld(true);
        fig.R.grip.getWorldQuaternion(QG).invert();
        QT.setFromAxisAngle(AX.set(Math.cos(yaw), 0, -Math.sin(yaw)), tilt);
        jug.quaternion.copy(QG).multiply(QT);
        jug.position.copy(NECK).applyQuaternion(QT).applyQuaternion(QG);
        jug.updateMatrixWorld(true);
      };
      const mouthW = (jug, out) => jug.localToWorld(out.copy(MOUTH));
      const measure = (D2, arm, lean, tilt) => {   // the flask's mouth from his feet, his face to +z
        const p = D2.p;
        p.g.position.set(0, 0, 0); p.g.rotation.y = 0;
        p.lean.position.set(0, 0, 0); p.lean.rotation.x = lean;
        setArm(p.R, arm, -1);
        setJug(p, D2.flask, tilt, 0);
        const m = mouthW(D2.flask, new Vector3()), o = p.g.getWorldPosition(new Vector3());
        return { x: m.x - o.x, y: m.y - o.y, z: m.z - o.z };
      };
      // the bowls of the libations (40-altar.js: by the south-west horn, on the top; R. Yose's altar takes them 2 west and 2 south)
      const BOWL = () => (yose() ? AW(ACX - 10.7, 10.6) : AW(ACX - 8.7, 8.6));   // the western, of the water
      const bowlY = () => { const B = BOWL(), k = Math.round(B[1] * 10) + (yose() ? 1000 : 0); if (SHL.byK !== k) { SHL.byK = k; SHL.by = groundY(B[0], B[1], 22); } return SHL.by; };
      const standP = () => { const B = BOWL(), o = SHL.offP || { x: 0, z: 0.9 }; return [B[0] - o.x, B[1] - o.z]; };
      // NO BOWLS IN THIS HOUSE (the user's 168 a, after 139): poured on the top at the south-west horn, and the water goes down - Rashi on
      // Zevachim 61b (2191:2950): "ובימי שלמה היה כמין בור כרוי אצל המזבח באותה זוית לירד הנסכים בתוכו ויורדין מן המזבח ולרצפה ושותתין שם".
      // The way of the water (a model choice): from where it falls on the top west to the west face, past the horn, then down the steps
      // of the sovev and the yesod to the floor and along it into the pit by the yesod's corner (40-altar.js of 139: x SHX - 0.55, z SHZ +
      // 0.55; R. Yose's altar 2 west and 2 south). The surfaces are probed (ctx.shared.floorY), so any altar of the row draws its own steps.
      const PIT = () => { const d = yose() ? 14 : 12; return AW(ACX - d - 0.55, d + 0.55); };
      const cascadePts = () => {
        const B = BOWL(), P = PIT(), d = yose() ? 12 : 10, A = AW(ACX - d - 0.35, B[1] - altarDz());
        const pts = [], seg = (a, b, n) => { for (let i = pts.length ? 1 : 0; i <= n; i++) pts.push([lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)]); };
        seg(B, A, 16); seg(A, P, 40);
        let lo = Infinity; const out = [];
        for (const [x, z] of pts) { const y = groundY(x, z, 26); lo = Math.min(lo, y); out.push([x, lo, z]); }
        return out;
      };
      // under the spring's fall, his face to its cliff (the kit's frame turned by its yaw: the figure's own offsets turned with it)
      const standF = () => {
        const S = SP1(), o = SHL.offF || { x: 0, z: 0.9 };
        if (!S) return [0, 0];
        if (S.kit && S.kit.lake && S.kit.standFor) { const q = S.kit.standFor(o); return [q.x, q.z]; }   // NATURAL_POOL (decision 122 b): on the bank, beside the fall
        const y = S.yaw || 0, c = Math.cos(y), n = Math.sin(y);
        return [S.spout[0] - (o.x * c + o.z * n), S.spout[2] - (-o.x * n + o.z * c)];
      };
      const standYaw = () => { const S = SP1(); if (!S) return 0; if (S.kit && S.kit.lake && S.kit.standFor) return S.kit.standFor(SHL.offF || { x: 0, z: 0.9 }).yaw; return S.yaw || 0; };
      //@@include torch-body
      const buildDemo = tm_sliced("shiloachFigures1", /*@slices*/ function* () {   // CITY_ON_800: גם הדמויות במנות (המעיין מודד את גובהו לפי ידו של הכהן)
        const DG = new Group();
        DG.name = "shiloachDemo1";
        DG.userData.noPickTree = true;   // OWN_FLOOR_800 (סריקת ההולכים, 30.12.2026): הדמויות אינן רצפה - בפנייה לשער המים שני מלווים נעמדו באוויר, בגובה חברם שעבר תחתם כשנמדד הגובה
        DG.userData.noFire = true;   // TORCH_LIVE_702 (M-033): האבוקות שביד אינן מדורות של מנוע הלילה - הזוהר הגדול שלו נגרר אחרי ההולכים, במקום שאין בו אדם (כבבית שני, TORCH_GLARE_702)
        DG.visible = false;
        ctx.root.add(DG);
        // SHIL_PAIRS_702 (מעבר על כל ההדגמות, 29.12.2026): שלושה זוגות תוקעים, כבבית שני - בשער המזרחי, בשער המים, ועל שולחן החלבים - וכל זוג במקומו מתחילת ההדגמה. עד כאן היה זוג אחד, שנעלם
        // משער המים והופיע על השולחן; וגם הסגן, כהן היין והלויים הופיעו בבת אחת כשהעין כבר הביטה למקומם. והחצוצרה - אותה חצוצרה של בית שני (TRUMPET_REAL_441), ולא מוט ומשפך
        const p = mkPriest(2), t1 = mkPriest(4), t2 = mkPriest(6), t3 = mkPriest(12), t4 = mkPriest(14), t5 = mkPriest(16), t6 = mkPriest(18);
        for (const f of [p, t1, t2, t3, t4, t5, t6]) DG.add(f.g);
        const gold = tm_vgold(ctx.M && ctx.M.gold);   // SILVER_SEEN_702
        const jugGeo = () => tm_goldFlaskG();   // a golden jug with a handle and a lip, as Chalamish draws it (the Second Temple's); FLASK_702
        const flask = new Mesh(jugGeo(), gold);
        flask.castShadow = true; flask.userData.noPick = true; flask.position.set(0, -0.2, 0.02);
        p.R.grip.add(flask);
        const fwater = new Mesh(new CylinderGeometry(0.035, 0.05, 1, 8, 1, true), tm_water(new MeshStandardMaterial({ color: 0x7fc0f0, transparent: true, opacity: 0.8, roughness: 0.1 }), { mode: "fall", scale: 0.3 }));   // WATER_420
        fwater.visible = false; DG.add(fwater);
        // the water going down from the top to the floor and the pit (NO_BOWLS_168): falls and sheets, rebuilt when the altar changes
        const cascade = new Group(); cascade.visible = false; DG.add(cascade);
        const cascM = tm_water(new MeshStandardMaterial({ color: 0x8fcaf2, transparent: true, opacity: 0.75, roughness: 0.08, metalness: 0.0, depthWrite: false }), { mode: "fall", scale: 0.5 });   // WATER_420
        const silver = tm_silver({ side: DoubleSide });   // SILVER_SEEN_702
        for (const f of [t1, t2, t3, t4, t5, t6]) {   // the silver trumpets (Numbers 10:2), from the mouth forward and up
          const tr = new Group();
          tr.add(new Mesh(tm_trumpetG(1.5), silver));
          tr.position.set(0, K.HEAD_Y * K.FS - 0.17, 0.14);
          tr.rotation.x = 1.25;
          tr.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.userData.noPick = true; } });
          f.lean.add(tr);
          f.tr = tr;
          wristOn(f);   // TRUMPET_HANDS_N11
        }
        const D2 = SHL.D = { DG, p, t1, t2, t3, t4, t5, t6, flask, fwater, cascade, cascM, ys: new Map() };
        // the rest of the people (the Second Temple's buildExtra): the wine's priest, the deputy with the sudar, the streams, the watchers,
        // the procession with torches, the Levite with the lyre at the spring, the Levites east of the altar
        try {
          const PP = tm_people(ctx);
          const ROBES = [0x6b5a3e, 0x4a4f5a, 0x5c4a3a, 0x3e4a5e, 0x7a6a50, 0x5a3e4a, 0x3e5a4a];
          const w = mkPriest(8); DG.add(w.g);
          const wjug = new Mesh(jugGeo(), gold); wjug.castShadow = true; wjug.userData.noPick = true; wjug.position.set(0, -0.2, 0.02); w.R.grip.add(wjug);
          const wwine = new Mesh(new CylinderGeometry(0.035, 0.05, 1, 8, 1, true), new MeshStandardMaterial({ color: 0x8a1626, transparent: true, opacity: 0.85, roughness: 0.15 }));
          wwine.visible = false; DG.add(wwine);
          const sg = mkPriest(10); DG.add(sg.g);
          const sud = (() => {   // the sudar (the Second Temple's: a black cloth 0.62 x 1.0, its corner in the hand)
            const sg2 = new Group(), W0 = 0.62, L0 = 1.0, geo = new PlaneGeometry(W0, L0, 6, 10);
            geo.translate(-W0 / 2, -L0 / 2, 0);
            const pos = geo.attributes.position, base0 = Float32Array.from(pos.array);
            const m = new Mesh(geo, new MeshStandardMaterial({ color: 0x17171c, roughness: 0.9, side: DoubleSide })); m.castShadow = true; m.userData.noPick = true; sg2.add(m);
            sg2.userData.tick = (t, k) => { for (let i = 0; i < pos.count; i++) { const x = base0[i * 3], y = base0[i * 3 + 1], d = Math.hypot(x, y) / L0; pos.array[i * 3 + 2] = (0.03 + 0.16 * k) * d * Math.sin(6.5 * d - (3 + 7 * k) * t) + 0.05 * k * d * d * Math.sin(2.1 * t); pos.array[i * 3] = x * (1 - 0.12 * k * d * (0.5 + 0.5 * Math.sin(4 * t + 3 * d))); } pos.needsUpdate = true; geo.computeVertexNormals(); };
            sg2.userData.tick(0, 0); return sg2;
          })();
          sg.R.grip.add(sud);
          // the men and boys who watch in the outer court, on both sides of the way
          const watch = new Group(); DG.add(watch); watch.visible = false;
          let q = 1122;
          const rr = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
          const men = [], boys = [];
          for (let x = 112; x < 218; x += 7 + rr() * 3) for (const sd of [-1, 1]) {
            const z = sd * (6.2 + rr() * 6), list = rr() < 0.3 ? boys : men, px = x + (rr() - 0.5) * 2;
            // LESSER_FULL_603: מי שמקומו בתוך לשכת הסנהדרין שעל פתח העזרה (x 104.5..133.2, z ‎-27.15..-7.9, ואמה סביבה) עומד מדרום, מאחורי
            // השורה הדרומית. גם לפני שהלשכה גדלה עמדו שם צופים בתוכה
            if (px > 103.5 && px < 134.2 && z < -6.9) list.push([px, 6.5 - z, Math.PI]);
            else list.push([px, z, sd > 0 ? Math.PI : 0]);
          }
          const yOC = ctx.shared.newCourt ? ctx.shared.newCourt.y : 3;
          PP.crowd(watch, men, { y: yOC, s: 1.4, pose: "stand", kind: "worker", robe: ROBES[1], tone: (i) => i % 4, name: "shiloachWatcher1" });
          PP.crowd(watch, boys, { y: yOC, s: 1.0, pose: "stand", kind: "worker", robe: ROBES[4], tone: (i) => (i + 1) % 4, name: "shiloachBoy1" });
          // the procession with torches: men and boys round the priest, out and back
          const torchM = new MeshStandardMaterial({ color: 0x5b3a1e, roughness: 0.8 });
          const flameM = new MeshStandardMaterial({ color: 0xffb13a, emissive: 0xff7a10, emissiveIntensity: 2.2, transparent: true, opacity: 0.92 });
          const stickG = new CylinderGeometry(0.025, 0.035, 1.1, 6).translate(0, 0.55, 0), flameG = new ConeGeometry(0.11, 0.36, 8).translate(0, 0.18, 0);
          const COL = [0x55683f, 0x5f4a68, 0x48607f, 0xb0904a, 0x8e4a3c, 0x4a7570, 0xa06a40, 0x70703f, 0x7c4a5e, 0x46547c, 0x96583a, 0x52706a];   // DYES_702 (29.12.2026): אותם צבעים, בגוני צמר ופשתן צבועים (פואה, איסטיס, רכפה, קליפות אגוז) - עד כאן צבעים בוהקים
          const glowTex = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 64; const c2 = cv.getContext("2d"); const gr = c2.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, "rgba(255,190,90,0.85)"); gr.addColorStop(0.4, "rgba(255,140,40,0.35)"); gr.addColorStop(1, "rgba(255,120,20,0)"); c2.fillStyle = gr; c2.fillRect(0, 0, 64, 64); return new CanvasTexture(cv); })();
          const glowM = new SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: AdditiveBlending, opacity: 0.4 });   // TORCH_LIVE_702: מאה זהרים זה על זה היו לבן מלא
          const fol = [], LANES = [-2.0, -0.9, 0.9, 2.0], lts = [];
          const KIDS = [17, 29, 53, 71, 88], LIT = [2, 20, 38, 56, 74, 92];   // ROUTE_CROWD (as the Second Temple's ROUTE_CROWD_B2; the user: "מלא אנשים"): 104, thirty ahead of him
          for (let i = 0; i < 104; i++) {
            const G = new Group(); G.visible = false; DG.add(G);
            const kid = KIDS.includes(i), boy = !kid && i % 5 === 3;
            PP.crowd(G, [[0, 0, 0]], { y: 0, s: kid ? 0.8 : boy ? 1.05 : 1.4, pose: "stand", kind: kid || boy ? "student" : "worker", robe: COL[(i * 5) % COL.length], tone: () => i % 4, exact: true, armsDown: kid, name: "shiloachProcession1" });
            let fl = null;
            if (!kid) {
              // TORCH_IN_HAND_603 (יוני, 15.12.2026: ״המלווים ההולכים עם הלפידים אינם מחזיקים אותם אלא הלפידים באוויר״): הלפיד בתוך כף היד הימנית
              // של הדמות (תנוחת "stand": כף ימין לפני החזה, ביחידות הדמות כ־[-0.085, 1.45, 0.33], כפול קנה הדמות). T0 הוא נקודת האחיזה:
              // המקל יורד ממנה 0.35 ועולה 0.75, נוטה מעט קדימה והחוצה לימין, כדי שהאש לא תהיה מול הפנים
              const sc = boy ? 1.05 : 1.4, T0 = new Group(); T0.position.set(-0.085 * sc, 1.45 * sc, 0.33 * sc); T0.rotation.set(0.15, 0, 0.28); G.add(T0);
              { const st = new Mesh(stickG, torchM); st.position.y = -0.35; T0.add(st); }
              fl = new Group(); fl.position.y = 1.1 - 0.35; T0.add(fl);   // TORCH_IN_HAND_603: ראש המקל
              if (fnc(ctx.shared.liveFlame)) tm_torchBody(ctx.shared.liveFlame(fl, 0, -0.05, 0, 0.17, 0.62, 0.95)); else fl.add(new Mesh(flameG, flameM));   // TORCH_LIVE_702 (M-033): האש של המזבח, במקום חרוט כתום
              const gl = new Sprite(glowM); gl.scale.set(1.45, 1.45, 1); gl.position.y = 0.2; gl.userData.noPick = true; fl.add(gl);
              // six lights in all (each light costs every material). TORCH_LIVE_702: הם עומדים בקבוצת ההדגמה עצמה, דולקים או כבויים - מספרם קבוע כל זמן ההדגמה. עד כאן נוספו ונגרעו באמצעה,
              // ובכל פעם הוכנו מחדש כל חומרי המודל, והתמונה נעצרה. אור רך ורחוק במקום חזק וקרוב, כבבית שני
              if (LIT.includes(i)) { const lt = new PointLight(0xffa040, 0, 45, 0.7); DG.add(lt); lts.push([lt, fl]); }
            }
            const lead = i < 30, k = lead ? i : i - 30;   // dense: each keeps a distance in amot from him (as there)
            fol.push({ G, fl, lag: i * 0.37, d: lead ? -(1.2 + k * 0.34) : 1.0 + k * 0.36, side: LANES[i % 4] + (((i * 7) % 5) - 2) * 0.08, rank: lead ? k * 0.34 : 0,
              // TORCH_WAIT_702 (M-034): מקום ההמתנה שלו מחוץ לשער המזרחי של החצר החיצונה, ו־w0 - המקום בדרך שבו הוא מצטרף אל השורה. שנים עשר ליד הכבש, שמונה עשר מולו, והשאר משני צדי הדרך
              w0: (lead ? 21 + (k % 9) * 1.1 : 35 + (k % 25) * 1.45) + ((i * 13) % 7) * 0.07,
              wait: !lead ? null : k < 12 ? [231.3 + (k % 4) * 1.75 + ((i * 11) % 5) * 0.08, 7.7 + Math.floor(k / 4) * 1.55 + ((i * 7) % 5) * 0.08]
                : [243.7 + ((k - 12) % 3) * 1.45 + ((i * 11) % 5) * 0.08, -7.6 + Math.floor((k - 12) / 3) * 1.95 + ((i * 7) % 5) * 0.08],
              ws: (i % 2 ? 1 : -1) * (2.5 + Math.floor(k / 25) * 1.25 + ((i * 11) % 5) * 0.09) });
          }
          // a Levite with a lyre at the spring
          const lev = new Group(); DG.add(lev); lev.visible = false;
          // LEVI_HANDS_702 (מעבר על כל ההדגמות, 29.12.2026): הכינור בידיו - השמאלית בזרוע הכינור, והימנית על המיתרים (עד כאן צף לפני החזה, והידיים בתנוחת עמידה). LEVI_LYRE_503 (יוני, 13.12.2026: ״אין לו
          // כינור וגם אינו נראה כלוי״): הכינור גדול מעט מן הרגיל, שייראה
          const musOf = (g, pts, y, kind, tone, name, k) => {
            const cr = PP.crowd(g, pts, { y, s: 1.4, pose: "stand", kind: "levi", robe: 0xe9e3d3, tone, exact: true, arms: false, name }), cw = cr && cr.userData ? cr.userData.crowd : null;
            musOf.kit = musOf.kit || tm_musicKit(ctx, new MeshStandardMaterial({ color: 0x8a5a2b, roughness: 0.6 }), silver);
            return musOf.kit.set(g, pts.map((p, i) => ({ x: p[0], y, z: p[1], yaw: p[2], kind, cw, ci: i, skin: tone(i), k })), 0xe9e3d3);
          };
          const levMus = musOf(lev, [[0, 0, 0]], 0, "lyre", () => 2, "shiloachLevite1", 1.35);
          // the Levites with the song east of the altar - "עמדים מזרח למזבח" (II Chr 5:12; 40-altar.js, the place of the singers), flutes among
          // them (Arachin 2:3 "ובשמונת ימי החג... החליל מכה לפני המזבח"); their faces to the people, east (the user's decision 99). In the altar's group
          const duch = new Group(); duch.visible = false;
          const agd = altarG(); (agd || DG).add(duch);
          const LZ = [-8.4, -6.0, -3.6, -1.2, 1.2, 3.6, 6.0, 8.4], flutes = [1, 3, 5], LX = ACX + 17;   // x 72 (the place: x 69..77)
          PP.crowd(duch, LZ.filter((_, i) => !flutes.includes(i)).map((z) => [LX, z, Math.PI / 2]), { y: AZ, s: 1.4, pose: "stand", kind: "levi", robe: 0xe9e3d3, tone: (i) => i % 4, name: "shiloachLevites1" });
          // LEVI_HANDS_702: החליל בידי המחללים, מפיהם (עד כאן בגובה המותניים, במידות הדמות הישנה, ואיש אינו נוגע בו)
          const flMus = musOf(duch, flutes.map((i) => [LX, LZ[i], Math.PI / 2]), AZ, "flute", (i) => 1 + i, "shiloachFlute1");
          Object.assign(D2, { w, wjug, wwine, sg, sud, watch, fol, lts, lev, duch, levMus, flMus });
        } catch (e) { console.warn("[parallels] shiloach people", e && e.message); }
        try { SHL.offF = measure(D2, ARM.fill, FILL_LEAN, 0); SHL.offP = measure(D2, ARM.pour, POUR_LEAN, TILT); } catch (e) { console.warn("[parallels] shiloach measure", e && e.message); }
        return D2;
      }, { ctx, pri: -1 });
      // ---------- 10. THE SPRING OF THE SHILOACH (item 10) - the shared build: tm_shiloach (B2's shared/frag/shiloach.js, brought in by
      // 20-mount.js; in the Second Temple SHILOACH_KIT_B2) - the cliff, the small opening, the white fall into the basin, the great pool,
      // the green, the torches' and the moon's light, the roar. ITS PLACE IN THIS HOUSE waits for the user (the coordinator's question
      // 117) - he answered (22.11.2026 12:09, again 12:11: "117 א"): IN THE KIDRON VALLEY, ON ITS WESTERN SLOPE, SOUTH-EAST OF THE MOUNT, as
      // proposed - "והורדתם אתו אל־גחון" (I Kings 1:33; Rashi: "הוא מעין השלוח"), "ויעלו משם" (1:45), "מערבה לגיחון בנחל" (II Chr 33:14).
      // The cliff in the slope (west), the water out to the east, toward the valley's floor; the great pool south of it, before its face;
      // the way comes down the valley from the north, to its east side. The mouth's height is measured on the priest's own figure, as there.
      // SPRING_C = null builds nothing (and hides the demonstration and its places).
      // RENEWED (the user, 22.11.2026 14:34-14:35: "המעין וברכת השלח עוברים למערב"): by the City of David's south-western corner, below the
      // city - its outlet (the Gihon) outside the wall ("מחוץ לעיר", II Chr 32:3-4 and its commentators), the water coming down into the
      // pool of the Shiloach within the wall (the Malbim on Nehemiah 3, 3370:85 "וקרוב לו למזרחו בתוך החומה היו מי השלוח"); the cliff to
      // the south-west, the water out to the north-east, toward the pool. (Until 14:35: in the Kidron, south-east of the mount.)
      const SPRING_C = { x: 14, z: 972, yaw: -0.6435, approach: [-14, 952], pool: { dx: 3.6, dz: -55.2, w: 14, d: 9 }, poolAt: [50, 930] };   // { x, z, yaw, approach: [x, z] (the way's end before it), lake (the kit's own: the natural pool, decision 122 b) }
      let springLabel = null;
      if (SPRING_C) {
        // THE CHANNEL to the pool (the user's 189 a): in the kit's frame, from just inside the natural pool's front to over the great pool's back
        // wall - a straight line at x 4 (east of the procession's arc and of the man by the fall); built and checked in section 12
        const CHANNEL_C = { x: 4.0, z0: -3.4, z1: -50.9 };
        ctx.shared.shiloach1 = { place: SPRING_C, channel: CHANNEL_C };
        // its label over the cliff (its height set when the spring is built, on the ground found then)
        springLabel = { text: "מעיין השילוח", x: SPRING_C.x, y: -36, z: SPRING_C.z, size: 4 };
        (ctx.labels = ctx.labels || []).push(springLabel);
      }
      const mergeStatic = /*@slices*/ function* (G0) {   // the kit's many fronds, boulders, leaves and spires - one mesh for each of their materials (few draw calls)
        const by = new Map();
        for (const o of G0.children) if (o.isMesh && !o.isInstancedMesh && o.material && !o.material.transparent) { const l = by.get(o.material) || []; l.push(o); by.set(o.material, l); }
        for (const [mat, list] of by) {
          if (list.length < 3) continue;
          let mg = null;
          try { mg = tm_mgS(list.map((o) => { o.updateMatrix(); return o.geometry.clone().applyMatrix4(o.matrix); })); } catch (_) { mg = null; }
          if (!mg) continue;
          const m = new Mesh(mg, mat);
          m.castShadow = list.some((o) => o.castShadow); m.receiveShadow = true; m.userData.noPick = true;
          G0.add(m);
          for (const o of list) G0.remove(o);
        }
      };
      // CITY_ON_800: במנות (עד כאן בבת אחת - כשבע עשיריות השנייה), כי העיר נבנית עכשיו בזמן פנוי אחרי הטעינה, והמעיין לפניה. SHL.spring נקבע רק כשהכול בנוי
      const buildSpring = tm_sliced("shiloachSpring1", /*@slices*/ function* () {
        if (!SPRING_C || typeof tm_shiloach !== "function" || !K) return null;
        try {
          while (!buildDemo.step(8)) yield 0;
          const D2 = buildDemo();
          if (!SHL.offF) SHL.offF = measure(D2, ARM.fill, FILL_LEAN, 0);
          const C = SPRING_C, yaw = C.yaw || 0, c = Math.cos(yaw), n = Math.sin(yaw);
          const Wl = (lx, lz) => [C.x + lx * c + lz * n, C.z - lx * n + lz * c];   // the kit's frame -> the world (as tm_shiloach's own)
          const g0 = Wl(0, -0.9), gy = groundY(g0[0], g0[1], 60);
          const mouthY = gy + Math.max(1.15, SHL.offF.y + 0.6), basinY = gy + 0.36;   // STREAM_702: הפתח גבוה מפי הצלוחית בשש עשיריות אמה, והזרם עובר בדיוק בפיה (meetY)
          const kit = yield* tm_shiloachG(ctx, { x: C.x, z: C.z, mouthY, yaw, ground: (x, z) => groundY(x, z, 60), parent: ctx.root, seed: 4706, name: "shiloachSpring1",
            basinY, meetY: gy + SHL.offF.y, basinDz: 0.55, fallZ: 0.5, pool: C.pool || null, lake: C.lake, lights: { torch: 46, moon: 20 },   // NATURAL_POOL (122 b): the fall into a natural pool; the walled pool - the Shiloach's, within the city's wall
            sfx: (nm, op) => { if (fnc(ctx.shared.sfx)) ctx.shared.sfx(nm, op); }, roar: { name: "water", dur: 4.5, gain: 3.2 } });
          // the kit's rill from the fall to the great pool (one flat strip, 0x8fc3ec) runs here about 55 amot - across the slope and through the
          // city's wall at one height; not drawn (the coordinator's note: "a thin blue line out of the wall") - the water's way to the pool
          // is not drawn (a question to the user)
          { const rm2 = []; kit.G.traverse((o) => { if (o.isMesh && o.material && o.material.color && o.material.color.getHex() === 0x8fc3ec && o.geometry && o.geometry.type === "PlaneGeometry") rm2.push(o); }); for (const o of rm2) { if (o.parent) o.parent.remove(o); if (o.geometry) o.geometry.dispose(); } SHL.rillHidden = rm2.length; }
          { const CHANNEL_C = (ctx.shared.shiloach1 && ctx.shared.shiloach1.channel) || { x: 4.0, z0: -3.4, z1: -50.9 }; const rmC = []; kit.G.traverse((o) => { if (!o.isMesh || !o.geometry || o === kit.G) return; if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); const r = o.geometry.boundingSphere.radius * Math.max(o.scale.x, o.scale.y, o.scale.z); if (r > 2.2) return; const p = o.position; if (Math.abs(p.x - CHANNEL_C.x) < 1.5 && p.z < -2.4 && p.z > CHANNEL_C.z1 - 1.2) rmC.push(o); }); for (const o of rmC) if (o.parent) o.parent.remove(o); SHL.chCleared = rmC.length; }   // CHANNEL_189
          kit.batchPlants(true);
          yield* mergeStatic(kit.G);
          kit.setBottom(basinY);
          const fp = Wl(0, -0.5);   // where the fall comes down (fallZ: 0.5 before the face)
          SHL.spring = ctx.shared.shiloachSpring1 = {
            kit, gy, yaw, Wl, mouthY, approach: C.approach || Wl(-8, -28), spout: [fp[0], mouthY, fp[1]],
            streamTo: (y) => kit.setBottom(y == null ? basinY : y), lights: (on) => kit.setLit(on ? 1 : 0)
          };
          const V3 = new Vector3(C.x, mouthY, C.z);
          ctx.animated.push(() => { if (!SHL.run && !(ctx.camera && ctx.camera.position.distanceTo(V3) < 70)) return; kit.tick(performance.now() / 1000); });
          // the eye may go down into the valley, to the spring (the guard's floor, 90-entry.js: under -27.5 only where the floor under the
          // target is lower - the valley)
          SHL.camLow = Math.min(-27.5, gy - 3);
          if (springLabel) { const lq = Wl(0, 3.5); par_moveLabel(ctx, springLabel, lq[0], gy + 18, lq[1]); }
          try { const IRD = ctx.shared.irDavid; if (IRD && fnc(IRD.buildChannel)) IRD.buildChannel(); } catch (e) { console.warn("[parallels] channel", e && e.message); }
        } catch (e) { console.warn("[parallels] shiloach spring", e && e.message); SHL.spring = null; }
        return SHL.spring;
      }, { ctx, pri: -1 });
      // גבול המצלמה יורד אל העמק רק כשהעין מתקרבת אליו, כמו קודם (ולא כשהמעיין נבנה מראש)
      const seeSpring = () => { const s = buildSpring(); if (s && SHL.camLow != null && !SHL.seen) { SHL.seen = true; ctx.shared.camLow = SHL.camLow; } return s; };
      // built at the first frame (the floor's ray needs the whole scene), as the Second Temple's
      // built when the eye comes within 300 amot of it, or when the demonstration starts (as the Second Temple's, d6d17d1: not at the first
      // frame - the load time)
      if (SPRING_C) { const VS = new Vector3(SPRING_C.x, -50, SPRING_C.z); ctx.animated.push(() => { if (!SHL.seen && !(buildSpring.done && !SHL.spring) && fnc(ctx.shared.floorY) && ctx.camera && ctx.camera.position.distanceTo(VS) < 300) seeSpring(); }); }
      // ---- the ways (each [x, z] in the world). Out: the inner court's east gate (x 93.5, its round steps to the outer court's floor),
      // the outer court's east gate (x 228.5) and its ramp, round the courts to the great court's west gate (x -147) and down its ramp (to
      // x -233.5, y -28; RAMP13_420: 84 amot at an amah in three); then to the spring. Back: up that ramp, across the great court south of
      // the inner court, to its south-eastern gate (x 40), up its ramp (z 90.5 -> 72.5), in, to the altar's ramp's foot, up its east half, on
      // the top to the left, to the bowl.
      const valley = () => {
        const S = SP1(), A = S ? S.approach : [-14, 952];
        // from the west gate's stairs' foot southward, west of the palace's terrace and of the City of David's wall, to the place before the
        // spring at the city's south-western corner (the user's decision 117, renewed: the Gihon in the west, as the Malbim) - model choices
        // [-165, 345]: round the mount's south-western corner (its west wall x -150, its south wall z 333) - not over it
        // RAMP13_420: from the foot of the west gate's ramp (84 amot out, an amah in three - 20-mount.js), back south-east to the level strip by
        // the wall (clear of the rose garden, x -177..-150, z 12..38), and on as before
        // VALLEY_CROWD_702: קודם ישר, עד מעבר לקצה הכבש, ורק אז דרומה - הדרך הישרה אל (‎-208, 36) עברה במעקה הכבש
        return [[-233.5, 0], [-239.5, 3.5], [-238, 14], [-208, 42], [-186, 92], [-170, 250], [-165, 345], [-110, 400], [-60, 560], [-36, 720], [-30, 860], A];
      };
      const WAYS = () => {
        const V = valley(), Vr = V.slice().reverse();
        return [
          { pts: [[91.6, 0], [91.7, 0]], t: [0, 0.1], near: 7, endYaw: Math.PI / 2 },   // in the gate, behind the two with trumpets
          { pts: [[91.7, 0], [98, 0], [106, 0], [226.5, 0]], t: [T.walk0 + 0.5, T.out1 + 0.5], near: 7, endYaw: -Math.PI / 2 },   // his face to the west there
          { pts: [[226.5, 0], [229.5, 0], [240.5, 0], [243, 74], [160, 97], [-90, 97], [-104, 80], [-112, 40], [-132, 1.4], [-149.5, 0]], t: [T.decl1 + 0.2, T.east1], near: 4, proc: true },   /* LIB_FLOW_702 (M-117): אל השער המערבי ישר, דרך אמצעו (עד כאן באלכסון, והמלווים נדחקו אל פתחו ברגע אחד) */   // round the outer court and the inner one, to the west gate (RAMP13_420: down the outer gate's ramp to its foot, x 238.5, before turning; south of the inner gates' ramps' feet, z 90.5, and round the inner court's corner)
          { pts: [[-149.5, 0], [-233.5, 0]], t: [T.east1, T.steps1], stairs: [0, -28], proc: true },   // RAMP13_420: down the ramp (was 28 amot of stairs)
          { pts: V, t: [T.steps1, T.path1], terrain: true, proc: true },
          { pts: [V[V.length - 1], standF()], t: [T.path1, T.rim1], terrain: true, endYaw: standYaw() },   // his face to the fall
          { pts: [standF()].concat(Vr.slice(1)), t: [T.back0, T.backS], terrain: true, proc: true },
          { pts: [[-233.5, 0], [-149.5, 0]], t: [T.backS, T.back1], stairs: [-28, 0], proc: true },
          // RAMP13_420: round the inner court's south-western corner (its podium x -98.5..98.5, z -72.5..72.5 - until now the way cut across it)
          // and along z 97, south of the feet of the south gates' ramps (18 amot out, to z 90.5 - 30-courts.js), to the foot of the eastern one
          { pts: [[-149.5, 0], [-132, 1.4], [-112, 40], [-104, 80], [-90, 97], [36, 97], [40, 94]], t: [T.back1 + 0.1, T.wg0], near: 4, proc: true },   // the procession with him, south of the inner court
          { pts: [[40, 94], [40, 90.5], [40, 72.5], [40, 71]], t: [T.wg0, T.wg1], steps: [[90.5, 0], [72.5, 6]], endYaw: Math.PI },   // up the gate's ramp, his face into the court
          { pts: [[40, 71], [40, 66], [46, 60], AW(57.0, 44.5)], t: [T.blow1, T.in1], near: 7 },
          { pts: [AW(57.0, 44.5), AW(57.0, yose() ? 15.5 : 13.5)], t: [T.in1, T.ramp1], ramp: true },
          { pts: [AW(57.0, yose() ? 15.5 : 13.5), AW(56.4, yose() ? 11.6 : 9.6)].concat(yose() ? [AW(50, 10.8), AW(46.6, 10.4)] : [AW(51.5, 8.9), AW(48.4, 8.3)]).concat([standP()]), t: [T.ramp1, T.top1], near: 18, endYaw: 0 }   // "ופנה לשמאלו"
        ];
      };
      // ROUTE_CROWD (as the Second Temple's ROUTE_CROWD_B2; the coordinator: "והמון לאורך הדרך"): men and boys standing on both sides of the
      // way outside the mount - down the valley to the spring - in small knots, their faces to the way; built when the demonstration starts
      // (the ground under each knot - one ray), in pieces of about fifty amot (each its own level of detail). Number and places - model choices
      const ROUTE_COL = [0x55683f, 0x5f4a68, 0x48607f, 0xb0904a, 0x8e4a3c, 0x4a7570, 0xa06a40, 0x70703f, 0x7c4a5e, 0x46547c];   // DYES_702 (29.12.2026): אותם צבעים, בגוני צמר ופשתן צבועים (פואה, איסטיס, רכפה, קליפות אגוז) - עד כאן צבעים בוהקים
      const buildRoute = (D2) => {
        if (D2.route) return D2.route;
        const RG = new Group(); RG.name = "shiloachRoute1"; RG.visible = false; D2.DG.add(RG); D2.route = RG;
        let q = 9133; const rr = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
        const PPr = tm_people(ctx), WS = WAYS().filter((w) => w.terrain && w.proc && w.t[1] <= T.path1 + 0.01);
        const chunks = []; let cur = [], acc = 0;
        for (const w of WS) {
          const L = plen(w.pts);
          for (let d = 4; d < L - 6; d += 5) {
            const qq = along(w.pts, d / L), yaw = qq[2], ph = yAt(D2, qq[0], qq[1], 60);
            for (const sd of [-1, 1]) {
              if (rr() < 0.2) continue;
              const off = sd * (3.4 + rr() * 1.4), x0 = qq[0] + Math.cos(yaw) * off, z0 = qq[1] - Math.sin(yaw) * off, gy0 = yAt(D2, x0, z0, 60);
              if (!isFinite(gy0) || !isFinite(ph) || Math.abs(gy0 - ph) > 1.6) continue;
              const n = 1 + (rr() < 0.55 ? 1 : 0) + (rr() < 0.25 ? 1 : 0);
              for (let k = 0; k < n; k++) { const a1 = (rr() - 0.5) * 1.8, b1 = sd * rr() * 0.9, x = x0 + Math.sin(yaw) * a1 + Math.cos(yaw) * b1, z = z0 + Math.cos(yaw) * a1 - Math.sin(yaw) * b1; cur.push([x, z, Math.atan2(qq[0] - x, qq[1] - z), gy0, rr()]); }
            }
            acc += 5; if (acc >= 50) { chunks.push(cur); cur = []; acc = 0; }
          }
        }
        if (cur.length) chunks.push(cur);
        let total = 0;
        chunks.forEach((C, ci) => {
          const men = C.filter((p2) => p2[4] >= 0.28), boys = C.filter((p2) => p2[4] < 0.28), avg = C.reduce((a2, p2) => a2 + p2[3], 0) / Math.max(1, C.length);
          if (men.length) PPr.crowd(RG, men.map((p2) => [p2[0], p2[1], p2[2], p2[3]]), { y: avg, s: 1.4, pose: "stand", kind: "worker", robe: ROUTE_COL[ci % ROUTE_COL.length], tone: (i) => (i + ci) % 4, name: "shiloachRoute1" });
          if (boys.length) PPr.crowd(RG, boys.map((p2) => [p2[0], p2[1], p2[2], p2[3]]), { y: avg, s: 1.05, pose: "stand", kind: "student", robe: ROUTE_COL[(ci + 5) % ROUTE_COL.length], tone: (i) => (i + ci + 1) % 4, name: "shiloachRouteBoy1" });
          total += C.length;
        });
        RG.userData.count = total;
        return RG;
      };
      const wayY = (D2, w, q, u) => {
        if (w.stairs) return yAt(D2, q[0], q[1], lerp(w.stairs[0], w.stairs[1], clamp(u, 0, 1)) + 1);   // on the treads (the ray from a little over the line of the stairs)
        if (w.steps) { const [a, b] = w.steps; return yAt(D2, q[0], q[1], (q[1] >= a[0] ? a[1] : q[1] <= b[0] ? b[1] : lerp(a[1], b[1], (a[0] - q[1]) / (a[0] - b[0]))) + 1); }
        return yAt(D2, q[0], q[1], w.terrain ? 60 : w.ramp ? 20 : w.near);
      };
      // TURN_SOFT_702 (מעבר על כל ההדגמות, 29.12.2026): הפנייה נמשכת כשליש שנייה לכל צד. עד כאן סבו בתמונה אחת - ובפרט ב״הפכו פניהם ממזרח למערב״ (סוכה ה, ד), חצי סיבוב. raw(q) - הכיוון לפי הדרך; הממוצע על פני
      // h לכל צד של q, בלי דילוג של סיבוב שלם
      const softYaw = (raw, q, h, n = 24) => {
        let a = raw(q - h), y = a, s = a;
        for (let i = 1; i <= n; i++) { const b = raw(q - h + (2 * h * i) / n); let d = (b - a) % 6.283185307; if (d > 3.1416) d -= 6.283185307; else if (d < -3.1415) d += 6.283185307; y += d; a = b; s += y; }
        return s / (n + 1);
      };
      const rawYaw = (WS) => (t) => { const w = wayAt(WS, Math.max(t, WS[0].t[0])), u = (t - w.t[0]) / Math.max(1e-3, w.t[1] - w.t[0]); return u >= 1 && w.endYaw != null ? w.endYaw : along(w.pts, u)[2]; };
      const placeOn = (D2, f, WS, w, t, carry, now) => {   // t - הזמן על הדרך w (לא אחרי סופה); now - הזמן עצמו, לפנייה
        const u = (t - w.t[0]) / Math.max(1e-3, w.t[1] - w.t[0]), q = along(w.pts, u);
        f.g.position.set(q[0], wayY(D2, w, q, u), q[1]);
        f.g.rotation.y = softYaw(rawYaw(WS), now, 0.35);
        const walking = u > 0 && u < 1, ph = t * 9;
        f.fl.position.z = walking ? 0.17 * Math.sin(ph) : 0;
        f.fr.position.z = walking ? -0.17 * Math.sin(ph) : 0;
        f.lean.position.y = walking ? Math.abs(Math.cos(ph)) * 0.035 : 0;
        setArm(f.L, walking ? [0.3 * Math.sin(ph), 0.08, -0.25] : ARM.rest, 1);
        setArm(f.R, carry ? ARM.carry : walking ? [-0.3 * Math.sin(ph), 0.08, -0.25] : ARM.rest, -1);
        return u;
      };
      const wayAt = (WS, t) => { let cur = null; for (const w of WS) if (t >= w.t[0] - 0.01) cur = w; return cur; };
      const apply = (t) => {
        const D2 = buildDemo(), WS = WAYS(), p = D2.p, S = SP1();
        const cur = wayAt(WS, t);
        p.g.visible = !!cur && t < T.end;
        if (cur) placeOn(D2, p, WS, cur, Math.min(t, cur.t[1]), true, t);
        const yaw = p.g.rotation.y;
        p.lean.rotation.x = 0;
        let fillK = 0, pourK = 0;
        if (t >= T.fill0 && t < T.back0) {   // filling under the spring's stream
          fillK = smooth(clamp((t - T.fill0) / 0.6, 0, 1)) * (1 - smooth(clamp((t - T.fill1) / 0.6, 0, 1)));
          setArm(p.R, ARM.carry.map((v, i) => lerp(v, ARM.fill[i], fillK)), -1);
          p.lean.rotation.x = FILL_LEAN * fillK;
        }
        if (t >= T.pour0 && t < T.end) {   // pouring on the top at the south-west horn (168 a: no bowls in this house), his hand raised ("ולמנסך אומרים לו, הגבה ידך")
          pourK = smooth(clamp((t - T.pour0) / 0.6, 0, 1)) * (1 - smooth(clamp((t - T.pour1) / 0.6, 0, 1)));
          setArm(p.R, ARM.carry.map((v, i) => lerp(v, ARM.pour[i], pourK)), -1);
          p.lean.rotation.x = POUR_LEAN * pourK;
        }
        setJug(p, D2.flask, TILT * pourK, yaw);
        const m = mouthW(D2.flask, V1);
        if (S && fnc(S.streamTo)) S.streamTo(fillK > 0.9 && p.g.visible ? m.y + 0.02 : null);
        D2.fwater.visible = false;
        if (pourK > 0.92 && p.g.visible) {
          const by = bowlY(), h = Math.max(0.05, m.y - by);
          D2.fwater.visible = true; D2.fwater.position.set(m.x, by + h / 2, m.z); D2.fwater.scale.y = h;
        }
        // the water down the altar (NO_BOWLS_168): it begins where the stream falls, runs to the floor and into the pit, and stops after the pouring
        { const runK = t >= T.pour0 + 0.6 && t < T.end ? clamp((t - T.pour0 - 0.6) / 1.6, 0, 1) * (1 - smooth(clamp((t - T.pour1 - 0.9) / 0.8, 0, 1))) : 0;
          D2.cascade.visible = runK > 0 && p.g.visible;
          if (D2.cascade.visible) {
            const key = (yose() ? "y" : "n") + Math.round(altarDz() * 10);
            if (D2.cascK !== key) {
              D2.cascK = key;
              while (D2.cascade.children.length) { const o = D2.cascade.children.pop(); if (o.geometry) o.geometry.dispose(); }
              const P3 = cascadePts(); let L = 0;
              for (let i = 1; i < P3.length; i++) {
                const a3 = P3[i - 1], b3 = P3[i], dy = a3[1] - b3[1], l = Math.hypot(b3[0] - a3[0], b3[2] - a3[2]);
                if (dy > 0.2) {   // a fall off an edge: a thin sheet from the upper surface to the lower
                  const f = new Mesh(new BoxGeometry(0.34, dy, 0.06), D2.cascM); f.position.set(b3[0], b3[1] + dy / 2 + 0.01, b3[2]); f.rotation.y = Math.atan2(b3[0] - a3[0], b3[2] - a3[2]);
                  f.userData.at = L; D2.cascade.add(f);
                }
                if (l > 1e-3) {   // a wet sheet on the surface
                  const w = new Mesh(new BoxGeometry(0.3, 0.02, l + 0.04), D2.cascM); w.position.set((a3[0] + b3[0]) / 2, b3[1] + 0.015, (a3[2] + b3[2]) / 2); w.rotation.y = Math.atan2(b3[0] - a3[0], b3[2] - a3[2]);
                  w.userData.at = L; D2.cascade.add(w);
                }
                L += l + Math.max(0, dy);
              }
              const pit = P3[P3.length - 1], pf = new Mesh(new CylinderGeometry(0.06, 0.06, 1, 8, 1, true), D2.cascM); pf.position.set(pit[0], pit[1] - 0.5, pit[2]); pf.userData.at = L; D2.cascade.add(pf);
              D2.cascL = L + 0.01;
              D2.cascade.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
            }
            const reach = runK * D2.cascL;
            for (const o of D2.cascade.children) o.visible = o.userData.at <= reach;
          }
        }
        // the opening (Sukkah 5:4): the two with trumpets in the inner court's east gate, their walk blowing to the outer court's east gate
        {
          for (const [f, sd] of [[D2.t1, -1], [D2.t2, 1]]) {
            const z = sd * 3.0, WT = [{ pts: [[94.4, z], [94.5, z]], t: [0, 0.1], near: 7, endYaw: Math.PI / 2 },
              { pts: [[94.4, z], [98.4, z], [106, z], [227.6, z]], t: [T.walk0, T.out1], near: 7, endYaw: -Math.PI / 2 }], wy = WT[t < T.walk0 ? 0 : 1];
            f.g.visible = true;
            placeOn(D2, f, WT, wy, Math.min(t, wy.t[1]), false, t);
            const blowK = t < T.walk0 ? smooth(clamp((t - 0.6) / 0.5, 0, 1)) * (1 - smooth(clamp((t - 3.4) / 0.4, 0, 1)))
              : t < T.out1 ? 1 - smooth(clamp((t - T.out1 + 0.4) / 0.4, 0, 1)) : 0;
            TRUH.hold(f, blowK);   // TRUMPET_HANDS_N11: both hands on the trumpet, walking too
          }
        }
        // at the altar two more stand ON THE TABLE OF THE FATS (Tamid 7:3; the user's decision 102) - the marble table (ctx.shared.rampTables)
        {
          const blowA = smooth(clamp((t - T.pour0 + 0.4) / 0.5, 0, 1)) * (1 - smooth(clamp((t - T.pour1) / 0.5, 0, 1)));
          const RT = ctx.shared.rampTables, MB = RT ? RT.marble : AW(ACX - 15.4, 13.6), B = BOWL();
          for (const [f, dz2] of [[D2.t3, -0.5], [D2.t4, 0.5]]) {   // TABLE_TWO_702 (סריקת הדמויות): אמה ביניהם (עד כאן 0.76, וכתפיהם נגעו זו בזו)
            f.g.visible = true;
            f.g.position.set(MB[0], AZ + (RT ? RT.top : 1.5) + 0.01, MB[1] + dz2);
            f.g.rotation.y = Math.atan2(B[0] - MB[0], B[1] - (MB[1] + dz2));
            TRUH.hold(f, blowA);   // TRUMPET_HANDS_N11
          }
        }
        // the two at the gate that stands for the Water Gate: on its steps' head, either side of the way in
        for (const [f, x] of [[D2.t5, 36.4], [D2.t6, 43.6]]) {
          f.g.visible = true;
          f.g.position.set(x, AZ, 73.4);
          f.g.rotation.y = x < 40 ? 0.35 : -0.35;   // their faces out, to the south, a little toward the way in
          const up = smooth(clamp((t - T.blow0 + 0.6) / 0.5, 0, 1)) * (1 - smooth(clamp((t - T.blow1) / 0.5, 0, 1)));
          TRUH.hold(f, up);   // TRUMPET_HANDS_N11
        }
        gateStep(t);
        try { extraApply(D2, WS, t); } catch (e) { if (!SHL.warned) { SHL.warned = true; console.warn("[parallels] shiloach extra", e && e.message); } }
      };
      const extraApply = (D2, WS, t) => {
        if (!D2.fol) return;
        if (SHL.night) {
          if (t < T.back0) NIGHT.set("night", "night", 0);
          else if (t < T.back1) NIGHT.set("night", "alot", smooth(clamp((t - T.back0) / (T.back1 - T.back0), 0, 1)));
          else if (t < T.in1) NIGHT.set("alot", "heir", smooth(clamp((t - T.back1) / (T.in1 - T.back1), 0, 1)));
          else NIGHT.set("heir", "morning", smooth(clamp((t - T.in1) / (T.top1 - T.in1), 0, 1)));
        }
        D2.watch.visible = t < T.decl1 + 0.5;
        if (D2.route) D2.route.visible = t >= T.decl1 && t < T.back1 + 1;   // ROUTE_CROWD
        const fl = 0.85 + 0.15 * Math.sin(t * 17);
        const wp = wayAt(WS, t);
        // the procession, from the great court's east gate out (decl1 + 1.2) to the gate that stands for the Water Gate (they stay below
        // it while the two blow): the way they walk - his, if it is one of theirs (proc, stairs, terrain), else the last of theirs before it
        // (they wait at its end, in their ranks)
        // TORCH_WAIT_702 (M-034): עד כאן הופיעו כולם בבת אחת סביב הכהן, אחרי שכבר רץ לבדו כמה שניות בחצר ריקה. עכשיו הם ממתינים לו מחוץ לשער, משני צדי הדרך, מעת שהשניים
        // תוקעים והולכים, ומצטרפים אליו כשהוא יוצא: כל אחד עומד במקומו עד שהשורה שלו מגיעה אליו (בחירת מודל)
        const W0 = WS.find((q) => q.proc);
        let pw = t >= T.walk0 && t < T.decl1 + 0.2 ? W0 : null;
        if (t >= T.decl1 + 0.2 && t < T.blow1 + 1.0) for (const q of WS) if ((q.proc || q.stairs || q.terrain) && t >= q.t[0] - 0.01) pw = q;
        const S = SP1(), sf = standF(), syw = S ? S.yaw || 0 : 0, sc = Math.cos(syw), sn = Math.sin(syw);
        // at the spring they stand in an arc behind him (the kit's frame: before its face, -z), clear of the pool on his east and of the
        // eye at his west side
        const atK = S ? smooth(clamp((t - (T.path1 - 0.6)) / 1.8, 0, 1)) * (1 - smooth(clamp((t - T.back0) / 1.0, 0, 1))) : 0;
        const pwI = pw ? WS.indexOf(pw) : -1;
        const onWay = (q) => !!q && (q.proc || q.stairs || q.terrain);
        const dirS = (i, q, L) => (q < 0 && onWay(WS[i - 1]) ? along(WS[i - 1].pts, 1)[2] : q > L && onWay(WS[i + 1]) ? along(WS[i + 1].pts, 0)[2] : along(WS[i].pts, L > 0 ? q / L : 0)[2]);   // הכיוון במרחק q על הדרך ה־i, גם מעבר לקצותיה
        const Sp = !pw || t < pw.t[0] ? 0 : pw === wp ? clamp((t - pw.t[0]) / Math.max(1e-3, pw.t[1] - pw.t[0]), 0, 1) * plen(pw.pts) : plen(pw.pts);
        const lerpA = (a, b, u) => { let d = (b - a) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; else if (d < -Math.PI) d += 2 * Math.PI; return a + d * u; };   // LIB_FLOW_702
        D2.fol.forEach((F, i) => {
          F.G.visible = !!pw;
          if (!pw) return;
          let w = pw, L = plen(w.pts), S2 = Sp - F.d;
          if (S2 < 0 && pwI > 0) { const pv = WS[pwI - 1]; if (pv.proc || pv.stairs || pv.terrain) { w = pv; L = plen(w.pts); S2 = Math.max(0, L + S2); } }
          // LIB_FLOW_702 (M-117, סריקת ההופעות, 29.12.2026): מי שהולך לפני הכהן ממשיך אל הדרך הבאה כשהוא מגיע לסוף הדרך הזאת. עד כאן המתין שם, וכשהכהן עבר לדרך הבאה - דילגו כשלושים איש
          // עשרים אמה קדימה, חמש פעמים בהליכה
          const flow = (q) => { const nq = WS[WS.indexOf(q) + 1]; return onWay(nq) && nq.t[0] - q.t[1] < 0.2 ? nq : null; };
          if (S2 > L && flow(w)) { S2 -= L; w = flow(w); L = plen(w.pts); }
          const wt = w === W0 ? smooth(clamp((S2 - F.w0) / 24, 0, 1)) : 1;   // TORCH_WAIT_702: 0 - עוד ממתין, 1 - הולך בשורתו
          if (w === W0) S2 = Math.max(S2, F.w0);
          S2 = clamp(S2, 0, flow(w) ? L : Math.max(0, L - 1.6 - F.rank));
          const u = L > 0 ? S2 / L : 0, qq = along(w.pts, u), wi = WS.indexOf(w), yaw = softYaw((q) => dirS(wi, q, L), S2, 1.6, 8), sd = F.wait ? F.side : lerp(F.ws, F.side, wt);   // TURN_SOFT_702: גם השורה סובבת בפינה בקשת (עד כאן קפץ כל אחד לצדו השני של הציר)
          let x = qq[0] + Math.cos(yaw) * sd, z = qq[1] - Math.sin(yaw) * sd;
          if (wt < 1 && F.wait) { x = lerp(F.wait[0], x, wt); z = lerp(F.wait[1], z, wt); }
          // LIB_RAIL_503 (יוני, הערה 51 ו־13.12.2026: ״עוברות במעקה״): על הכבש שלפני השער המערבי של הר הבית (רחבו 14, ציר z 0, x -233.5..-149.5)
          // השורות החיצוניות, בפנייה שבסופו, יצאו אל המעקה (z ±7) - נשארות בתוכו, 1.2 מן המעקה
          // VALLEY_CROWD_702 (M-042): רק על הכבש ובשער עצמם. עד כאן חל זה על כל מי שהיה בין שני הערכים של x - גם בעמק, מאה אמה דרומה משם: כל המלווים והאבוקות נשארו על הכבש,
          // והכהן הלך לבדו בחושך, הלוך ושוב
          if (w.stairs && x < -149 && x > -236) z = clamp(z, -5.8, 5.8);
          else if (x <= -137 && x >= -149 && Math.abs(z) < 14) z = clamp(z, -3.4, 3.4);   // LIB_GATE_503: ובשער עצמו - בין כנפיו הפתוחות (z ±5), גם בפנייה שלפניו
          let ry = t >= w.t[1] && w.endYaw != null && w === wp ? w.endYaw : yaw, near = w.stairs ? lerp(w.stairs[0], w.stairs[1], u) + 1 : w.terrain ? 60 : 4;
          if (atK > 0) {
            const row = i % 8, k = Math.floor(i / 8), ph = (-45 + 50 * (k + 0.5 * (row % 2)) / 13.5) * Math.PI / 180, r = 5.5 + row * 1.1;   // six rows, before the cliff, clear of the pool and of the eye across it
            const lx = Math.sin(ph) * r, lz = -Math.cos(ph) * r, ax = sf[0] + lx * sc + lz * sn, az = sf[1] - lx * sn + lz * sc;
            x = lerp(x, ax, atK); z = lerp(z, az, atK); near = 60;
            ry = lerpA(ry, Math.atan2(sf[0] - ax, sf[1] - az), smooth(clamp((atK - 0.2) / 0.6, 0, 1)));   // LIB_FLOW_702: פונים אל המעיין וממנו בהדרגה (עד כאן סבו כולם חצי סיבוב ברגע אחד)
          }
          if (wt < 1) ry = lerpA(Math.atan2(228 - x, -z), ry, smooth(clamp(wt * 1.6, 0, 1)));   // TORCH_WAIT_702: פניו אל השער; LIB_FLOW_702: ופונה אל הדרך בהדרגה
          F.G.position.set(x, yAt(D2, x, z, near) + (wt > 0 && u > 0 && u < 0.999 && atK < 0.99 ? Math.abs(Math.sin(t * 8 + F.lag)) * 0.04 : 0), z);
          F.G.rotation.y = ry;
          if (F.fl) F.fl.scale.set(fl, 0.9 + 0.2 * Math.sin(t * 23 + F.lag * 3), fl);
        });
        for (const [lt, f] of D2.lts) { lt.intensity = pw ? 5 * fl : 0; if (pw) { f.updateWorldMatrix(true, false); lt.position.setFromMatrixPosition(f.matrixWorld); lt.position.y += 0.25; } }   // TORCH_LIVE_702
        if (S && fnc(S.lights)) S.lights(SHL.run && t >= T.path1 - 2.8 && t < T.back0 + 2.4);   // SCAN_702 (M-019): העין מגיעה אל המעיין ב־path1 פחות 2.2, והאורות נדלקו רק שנייה אחריה - שתי שניות של תמונה שחורה
        // the Levite with the lyre at the spring: on its east, by the pool's corner, his face to the priest (seen behind him from the eye)
        const lvOn = !!S && t >= T.path1 - 1 && t < T.back0 + 1.6;
        D2.lev.visible = lvOn;
        if (lvOn) { const lp = S.Wl ? S.Wl(-3.0, -2.6) : [sf[0] - 2.1, sf[1] - 2.1]; D2.lev.position.set(lp[0], yAt(D2, lp[0], lp[1], 60), lp[1]); D2.lev.rotation.y = Math.atan2(sf[0] - lp[0], sf[1] - lp[1]); D2.levMus.play(performance.now() / 260, 1); }   // LEVI_HANDS_702
        // the libation: the wine's priest with him up the ramp, to the eastern bowl; the deputy on the south-west horn
        const w2 = D2.w, wOn = t >= T.back1 && t < T.end;   // SHIL_PAIRS_702: הוא כבר עומד לרגל הכבש כשהעין באה (וכן הסגן והלויים)
        w2.g.visible = wOn;
        if (wOn) {
          const B = BOWL(), o = SHL.offP || { x: 0, z: 0.9 }, sw = [B[0] + 0.9 - o.x, B[1] - o.z], zt = yose() ? 15.5 : 13.5;
          const WW = [{ pts: [AW(58.6, 46.5), AW(58.6, 46.6)], t: [0, 0.1], near: 7 },
            { pts: [AW(58.6, 46.6), AW(58.6, zt)], t: [T.in1 + 0.5, T.ramp1 + 0.5], ramp: true },   // (מן המקום שבו הוא עומד; עד כאן קפץ שתי אמות)
            { pts: [AW(58.6, zt), AW(58.0, zt - 3.8), AW(52.5, zt - 4.4), AW(49.4, zt - 5.0), sw], t: [T.ramp1 + 0.5, T.top1 + 0.5], near: 18, endYaw: 0 }];
          let cw = WW[0]; for (const q2 of WW) if (t >= q2.t[0] - 0.01) cw = q2;
          placeOn(D2, w2, WW, cw, Math.min(t, cw.t[1]), true, t);
          const pk = smooth(clamp((t - T.pour0) / 0.6, 0, 1)) * (1 - smooth(clamp((t - T.pour1) / 0.6, 0, 1)));
          if (pk > 0) { setArm(w2.R, ARM.carry.map((v, i) => lerp(v, ARM.pour[i], pk)), -1); w2.lean.rotation.x = POUR_LEAN * pk; } else w2.lean.rotation.x = 0;
          setJug(w2, D2.wjug, TILT * pk, w2.g.rotation.y);
          D2.wwine.visible = false;
          if (pk > 0.92) { const mm = D2.wjug.localToWorld(V1.copy(MOUTH)), by = bowlY(), h = Math.max(0.05, mm.y - by); D2.wwine.visible = true; D2.wwine.position.set(mm.x, by + h / 2, mm.z); D2.wwine.scale.y = h; }
        }
        const sOn = t >= T.back1 && t < T.end;
        D2.sg.g.visible = sOn;
        if (sOn) {
          const [hx, hz] = yose() ? AW(ACX - 11.5, 11.5) : AW(ACX - 9.5, 9.5);   // the south-west horn (40-altar.js: 1 x 1 x 1 on the top's corner)
          const hk = hx * 1000 + hz;
          // DEPUTY_RIM_470 (the scan of 1.12.2026: he stood inside the hollow horn, his shins in it - since HORNS_A2 the five rays at ±0.25
          // all fell into its mouth, 0.68 wide, onto the hollow's floor): on the horn's rim - the horn's own top (ctx.shared.__horns,
          // 40-altar.js; as the Second Temple's morning order does, SUDAR_A2), else the highest of five rays on its walls (±0.42; in
          // R. Yose's altar the horns are solid)
          if (SHL.hornK !== hk) {
            SHL.hornK = hk;
            let hy = -Infinity;
            for (const h of ctx.shared.__horns || []) {
              let seen = true; for (let o = h; o; o = o.parent) if (o.visible === false) { seen = false; break; }
              if (!seen) continue;
              const v = h.getWorldPosition(new Vector3());
              if (Math.hypot(v.x - hx, v.z - hz) < 0.6) hy = v.y + h.scale.y;
            }
            if (!isFinite(hy)) for (const [dx, dz2] of [[0, 0], [0.42, 0.42], [-0.42, 0.42], [0.42, -0.42], [-0.42, -0.42]]) hy = Math.max(hy, groundY(hx + dx, hz + dz2, 22));
            SHL.hornY = isFinite(hy) ? hy : AZ + 11;
          }
          const S3 = D2.sg;
          S3.g.position.set(hx, SHL.hornY, hz); S3.g.rotation.y = Math.PI / 2 + 0.35;
          const wave = smooth(clamp((t - T.pour0 + 0.7) / 0.5, 0, 1)) * (1 - smooth(clamp((t - T.pour1 - 0.4) / 0.5, 0, 1)));
          setArm(S3.R, ARM.rest.map((v, i) => lerp(v, [-2.85, 0.18, -0.15][i], wave)), -1);
          setArm(S3.L, ARM.rest, 1);
          S3.fl.position.z = S3.fr.position.z = 0; S3.lean.position.y = 0; S3.lean.rotation.x = 0;
          if (D2.sud && D2.sud.userData.tick) D2.sud.userData.tick(t, wave);
        }
        D2.duch.visible = t >= T.back1 && t < T.end;
        if (D2.duch.visible) D2.flMus.play(performance.now() / 200, smooth(clamp((t - T.top1) / 1.2, 0, 1)) * (1 - smooth(clamp((t - T.end + 1.2) / 1.2, 0, 1))));   // LEVI_HANDS_702: מנגנים בשעת הניסוך; לפני כן - החליל לפני החזה
      };
      // ---- the eye (keys [t, eye, look], demo seconds) and the words
      const pAt = (t) => {   // where he is at demo second t (for the eye)
        const D2 = buildDemo(), w = wayAt(WAYS(), t);
        if (!w) return [91.7, 6, 0];
        const u = clamp((t - w.t[0]) / Math.max(1e-3, w.t[1] - w.t[0]), 0, 1), q = along(w.pts, u);
        return [q[0], wayY(D2, w, q, u), q[1]];
      };
      const keys = () => {
        const S = SP1(), sy = S.gy, M = S.mouthY != null ? S.mouthY : S.spout[1];
        const Wl = S.Wl || ((lx, lz) => [S.spout[0] + lx, S.spout[2] + 0.5 + lz]), kp = (lx, y, lz) => { const q = Wl(lx, lz); return [q[0], y, q[1]]; };
        const off = (t, d) => { const p = pAt(t); return [t, [p[0] + d[0], p[1] + d[1], p[2] + d[2]], [p[0], p[1] + 1.4, p[2]]]; };
        const A1 = AW(57.0, 30), B = BOWL();
        return [
          [0, [118, 15, 18], [96, 9.5, 0]], [3.4, [119, 14.5, 16], [97, 9, 0]], [T.walk0 + 1.6, [150, 17, 26], [122, 4, 0]], [T.out1 - 1.2, [196, 15, 24], [224, 4, 0]],
          [T.out1 + 0.8, [244, 12, 13], [224, 5, 0]], [T.decl1, [242, 13, 14], [224, 5, 0]],
          // SCAN_702 (M-019): מאחוריהם, ממזרח ומלמעלה, לאורך הדרך. עד כאן מדרום - ובית הכנסת שבהר הבית (x 150, z 115) עמד בין העין לבינם, וארבע שניות נראה גגו בלבד
          off(T.decl1 + 0.8, [15, 16, 24]),   // מול פניו, כשהוא מקיף את החצר ממזרח (עד כאן הביטה העין אל הכותל, כי הדרך מתעגלת)
          off(T.decl1 + 1.6, [32, 20, 6]), off(T.decl1 + 3.2, [32, 22, 5]), off(T.decl1 + 4.8, [30, 23, 8]), off(T.east1 - 1.4, [20, 27, 25]),
          [T.east1, [-128, 34, 25], [-152, 3, 0]], [T.east1 + 0.7, [-152, 36, 31], [-174, -5, 0]], [T.east1 + 1.4, [-180, 18, 38], [-196, -15, 0]],   /* LIB_FLOW_702: גבוה מן הכותל (עד כאן עברה העין צמוד לראשו, ונראו רק אבניו) */ [T.steps1, [-256, -12, 26], [-234, -27, 2]],   // out by the west gate, over its wall (20), down its ramp (RAMP13_420: 84 amot)
          // VALLEY_CORNER_702 (M-046): הדרך מקיפה את פינת הר הבית (‎-165, 345), ובין שני מפתחות רחוקים העין הביטה בקו ישר, אל פינת הכותל, והם נדחקו אל שולי התמונה. מפתח בכל פנייה, הלוך וחזור
          ...[3, 3.9, 4.6, 5.4, 6.2, 7, 7.8, 8.5, 9.2].map((q) => off(T.steps1 + q, [-22, 18, 30])), off(T.steps1 + 10, [-24, 16, 26]),   // southward, west of the terrace and the city, before them
          // the spring (as the Second Temple's: the cliff, the opening and the pool at a man's height; the filling closer, from the side)
          [T.path1 - 2.2, kp(10.5, sy + 9, -35.4), kp(2.5, sy + 4, -1.4)],
          (() => { const p = pAt(T.path1 - 0.4), sp = S.spout; return [T.path1 - 0.4, kp(10, sy + 4.5, -16), [lerp(p[0], sp[0], 0.35), sy + 1.6, lerp(p[2], sp[2], 0.35)]]; })(),   // he comes in, the cliff beside
          [T.rim1, kp(3.4, sy + 2.0, -5.6), kp(-0.4, M - 0.3, -0.4)], [T.fill1, kp(3.0, sy + 1.8, -5.0), kp(-0.4, M - 0.3, -0.4)],   // across the pool (as the Second Temple's)
          [T.fill1 + 0.6, kp(3.6, sy + 7.5, -7.5), kp(-0.4, M - 0.8, -0.4)],   // up from the pool's side first - over the crowd round it
          off(T.back0 + 1.2, [9, 12, 13]),   // he turns back with the full flask
          off(T.back0 + 2.2, [-10, 17, -17]), ...[3.2, 4.4, 5.4, 6.5, 7.5].map((q) => off(T.back0 + q, [-24, 20, -40])),   // northward: before them, looking back at them
          off(T.back0 + 9.6, [-30, 18, -34]), off(T.backS - 1.7, [-36, 17, -20]),   // SCAN_702 (M-019): ועמם עד מרגלות הכבש. עד כאן עברה העין לשם לבדה, ושלוש שניות נראתה קרקע ריקה
          off(T.backS - 0.9, [-44, 16, -14]), [T.backS - 0.2, [-258, -12, 25], [-236, -27, 7]], [T.back1 - 0.4, [-190, 8, 22], [-150, 2, 0]],   // (M-046: עמהם עד רגל הכבש ממש, ולא לפניהם)
          // SCAN_702 (M-019): קרוב יותר (עד כאן תשעים אמה מהם). M-038: ועוד יותר קרוב, ובסוף ממולם, מצפון לבית המדרש שבהר הבית (x 30..50, z 105..119, גובהו 12): עד כאן עמדה העין מעל גגו,
          // והגג מילא את חצי התמונה כל זמן התקיעה בשער
          off(T.back1 + 0.9, [16, 22, 34]), off(T.back1 + 3.2, [18, 20, 32]), off(T.wg0 - 1.4, [23, 21, 7]),   // across the great court, from high in the south-east
          [T.wg0 - 0.2, [40, 12.5, 103.2], [40, 4, 88]], [T.wg1 - 0.4, [40, 11, 101], [40, 7.5, 73]], [T.blow1, [40.4, 10.2, 85], [40, 8.1, 73.2]],   // LIB_CAM_503 (הסריקה: ״מבט בתוך קיר״ בשער המים): מדרום, על ציר הכבש - עד עכשיו מדרום־מזרח (56, 96), וכותל עמד לפניו
          [T.blow1 + 1.0, [72, 34, 92], [48, 6, 60]], [T.blow1 + 1.5, [74, 32, 66], [55, 8, 52]],   /* LIB_WALL_700 (הצילום בשנייה 200: העין עברה בתוך כותל החצר הפנימית - z 65..70, עד גובה 26): מעל הכותל, ורק בתוך החצר יורדת */
          [T.in1 - 0.8, [76, 18, A1[1] + 18], [57, 8, A1[1] + 8]], [T.ramp1 - 1.0, [72, 22, A1[1] - 2], [57, 13, A1[1] - 12]],
          [T.top1, [33, 22, B[1] + 11], [B[0] + 3, 15.5, B[1] - 1]], [T.pour0 + 0.8, [41, 20.4, B[1] + 8.6], [B[0] + 0.3, 16.2, B[1] - 0.4]],
          [T.pour0 + 2.8, [48, 22.5, B[1] + 13], [B[0] + 0.6, 16.2, B[1] - 0.6]], [T.end, [48.5, 22.5, B[1] + 13.4], [B[0] + 0.6, 16.2, B[1] - 0.6]]
        ];
      };
      const caps = [
        [0, "״נסוך המים כיצד. צלוחית של זהב מחזקת שלשת לגים היה ממלא מן השלוח״ (סוכה ד, ט)"],
        [1.2, "״ועמדו שני כהנים בשער העליון שיורד מעזרת ישראל לעזרת נשים, ושתי חצוצרות בידיהן. קרא הגבר, תקעו והריעו ותקעו״ (סוכה ה, ד) — בבית ראשון: השער המזרחי של החצר הפנימית (בחירת מודל)"],
        [T.walk0 + 0.4, "״היו תוקעין והולכין, עד שמגיעין לשער היוצא מזרח״ (סוכה ה, ד) — בבית ראשון: השער המזרחי של החצר החיצונה (בחירת מודל)"],
        [T.out1 + 0.4, "״הגיעו לשער היוצא ממזרח, הפכו פניהן למערב, ואמרו... ואנו ליה עינינו״ (סוכה ה, ד)"],
        [T.decl1 + 0.2, "ויוצאים בשער המערבי של החצר הגדולה, בלפידים כפי שהובא בחלמיש — הדרך בבית ראשון: בחירת מודל; ההליכה מואצת"],
        [T.steps1, "אל השילוח — במערב, למטה מעיר דוד: ״מערבה לגיחון. הוא בצד מערב ירושלים״ (מלבי״ם דברי הימים ב לג, יד); הדרך: בחירת מודל"],
        [T.rim1 - 0.4, "״שילוח היה מוציא מים כאיסר״ (ירושלמי סוכה ה, ו); ״היה ממלא מן השלוח״ (סוכה ד, ט)"],
        [T.back0 + 0.6, "וחוזרים לפני עלות השחר, כפי שהובא בחלמיש — במעלות השער המערבי ובחצר הגדולה: בחירת מודל"],
        [T.wg0, "״הגיעו לשער המים, תקעו והריעו ותקעו״ (סוכה ד, ט) — בבית ראשון: השער המזרחי שבדרום החצר הפנימית, כסדר ״שבדרום, שער הדלק. שני לו, שער הבכורות. שלישי לו, שער המים״ (מדות א, ד); בחירת מודל"],
        [T.in1 - 0.4, "״עלה בכבש ופנה לשמאלו, שני ספלים של כסף היו שם״ (סוכה ד, ט) — בבית שני; בבית ראשון: ״ויורדין מן המזבח ולרצפה ושותתין שם״ (רש״י זבחים סא:)"],
        [T.top1 - 0.6, "״הסגן עומד על הקרן והסודרים בידו״ (תמיד ז, ג)"],
        [T.pour0 - 0.3, "״מערבי של מים, מזרחי של יין״; ״ולמנסך אומרים לו, הגבה ידך״ (סוכה ד, ט); ״ושני כהנים עומדים על שלחן החלבים ושתי חצוצרות של כסף בידם״ (תמיד ז, ג)"],
        [T.pour0 + 2.0, "״והניף הסגן בסודרין... ודברו הלוים בשיר״ (תמיד ז, ג); ״ובשנים עשר יום בשנה החליל מכה לפני המזבח... ובשמונת ימי החג״ (ערכין ב, ג). סדר המשנה נאמר בימי הבית השני"]
      ];
      const tefOn = (on) => { const TO = ctx.shared.tefOff || (ctx.shared.tefOff = new Set()); if (on) TO.add("shiloach1"); else TO.delete("shiloach1"); };
      const finish = () => {
        wideGate(false);   // LIB_GATE_503
        SHL.run = false;
        if (SHL.D) { SHL.D.DG.visible = false; if (SHL.D.duch) SHL.D.duch.visible = false; }
        if (SHL.night) { NIGHT.end(); SHL.night = false; }
        const S = SP1();
        if (S && fnc(S.streamTo)) S.streamTo(null);
        if (S && fnc(S.lights)) S.lights(false);
        tefOn(false);
        const sv = SHL.saved;
        if (sv && sv.lg) sv.lg.visible = sv.labels;
        if (sv && sv.view && ctx.shared.viewLimits) ctx.shared.viewLimits.back(sv.view);   // VIEW_BACK_701
        if (sv && sv.fade != null && ctx.shared.fadeState) ctx.shared.fadeState.on = sv.fade;
        if (SHL.camLow != null) ctx.shared.camLow = SHL.camLow; else delete ctx.shared.camLow;
        SHL.saved = null;
      };
      const LSLOW = 1.9;   // LIB_SLOW_503
      // LIB_GATE_503 (יוני, הערה 51: ״עוברים בתוך מעקות ודלתות״): כנפי השער המערבי של הר הבית ״פתוחים״ רק מעט (20.mount.js: ajar 0.2 ו־0.38 -
      // ״כאילו נדחפו זה עתה״), והשיירה עברה דרכם, בדרך החוצה ובחזרה. בזמן ההדגמה הם פתוחים לגמרי, ואחריה חוזרים כשהיו
      const WG = { saved: null };
      const wideGate = (on) => {
        if (on) {
          if (WG.saved) return;
          try { const NGt = ctx.shared.nightGates; if (NGt && typeof NGt.demoPose === "function") NGt.demoPose(1); } catch (_) {}   // (כמו gatesWide: בלילה הכנפיים סגורות, ואין כיוון לפתוח אליו)
          WG.saved = [];
          const v = new Vector3();
          // LIB_GATE_702 (M-109, מעבר על כל ההדגמות, 29.12.2026): וכך בשאר השערים שבדרך - השער המזרחי של החצר הפנימית ושל החיצונה, ושער המים: הרווח שבין הכנפיים שם היה 0.84 אמה, והכהן, התוקעים והמלווים עברו
          // דרכן. שער המים נפתח לפניו אחרי התקיעה (gateStep)
          ctx.root.traverse((o) => {
            if (!o.userData || !o.userData.tmLeaf || !o.userData.walkDoor) return;
            o.getWorldPosition(v); const water = Math.abs(v.x - 40) < 7 && v.z > 60 && v.z < 76;
            if (!water && !(Math.abs(v.z) < 8 && ((v.x < -140 && v.x > -156) || (v.x > 88 && v.x < 99) || (v.x > 220 && v.x < 236)))) return;
            WG.saved.push([o, o.rotation.y, water]); if (!water) o.rotation.y = (o.rotation.y < 0 ? -1 : 1) * 1.45;
          });
        } else if (WG.saved) { for (const [o, r] of WG.saved) o.rotation.y = r; WG.saved = null; }
      };
      const gateStep = (t) => { if (!WG.saved) return; const k = smooth(clamp((t - T.blow1 + 0.2) / 1.1, 0, 1)); for (const [o, r, water] of WG.saved) if (water) o.rotation.y = lerp(r, (r < 0 ? -1 : 1) * 1.45, k); };
      const start = () => {
        const T00 = performance.now();
        const Wk = ctx.shared.walk, S = seeSpring();
        if (!Wk || !K || !S) return false;
        const D2 = buildDemo();
        if (fnc(ctx.shared.stopDemos)) ctx.shared.stopDemos("shiloachDemo1");
        let lg = null;
        try { lg = ctx.root.getObjectByName("labels"); } catch (_) {}
        SHL.saved = { lg, labels: lg ? lg.visible : true, view: ctx.shared.viewLimits ? ctx.shared.viewLimits.get() : null, fade: ctx.shared.fadeState ? ctx.shared.fadeState.on : null };
        if (lg) lg.visible = false;
        if (ctx.shared.fadeState) ctx.shared.fadeState.on = false;
        if (ctx.shared.viewLimits) { for (const k of keys()) { ctx.shared.viewLimits.include(k[1]); ctx.shared.viewLimits.include(k[2]); } }
        ctx.shared.camLow = Math.min(-27.5, S.gy - 3);
        SHL.night = !!NIGHT.begin();
        tefOn(true);
        D2.ys.clear();   // YS_FRESH_701 (הסריקה הכללית, 23.12.2026): הגבהים שתחת הרגליים נמדדים מחדש בכל הפעלה. עד כאן נשמרו מן ההפעלה הקודמת, ומי שהחליף בינתיים את מקום המזבח או את מידתו ראה את הכהן עולה בכבש שבמקום הקודם, וצונח
        try { const t0 = performance.now(); buildRoute(D2); SHL.routeMs = performance.now() - t0; } catch (e) { console.warn("[parallels] shiloach route", e && e.message); }   // ROUTE_CROWD
        D2.DG.visible = true;
        SHL.run = true;
        wideGate(true);   // LIB_GATE_503
        apply(0);
        // LIB_SLOW_503 (הערות יוני, 51: ״ההדגמה כולה מורצת מדי ולא נעימה לעין״; 13.12.2026, ״2. ב״ - הליכה רצופה, רק לאט יותר): כל זמני
        // ההדגמה - המבט, הכתוביות, הדמויות והמים - פי LSLOW (עד עכשיו 84.6 שניות כתובות, כשתי דקות; עכשיו כארבע)
        Wk.run(keys().map((k) => [k[0] * LSLOW].concat(k.slice(1))), caps.map((c) => [c[0] * LSLOW].concat(c.slice(1))), finish);
        SHL.startMs = performance.now() - T00;
        return true;
      };
      const stop = () => { if (!SHL.run) return; const Wk = ctx.shared.walk; if (Wk && Wk.on) Wk.stop(); else finish(); };
      let sndT = -1;
      ctx.animated.push(() => {
        if (!SHL.run) { sndT = -1; return; }
        const Wk = ctx.shared.walk, t = Wk && fnc(Wk.now) ? Math.max(0, Wk.now()) / LSLOW : 0;   // LIB_SLOW_503
        try { apply(t); } catch (e) { console.warn("[parallels] shiloach", e && e.message); }
        try {
          if (sndT >= 0 && t > sndT && fnc(ctx.shared.sfx)) {
            if (sndT < 0.8 && t >= 0.8) ctx.shared.sfx("trumpets");
            for (const ts of [T.path1 - 1.2, T.rim1 + 1.5, T.fill0 + 2.5]) if (sndT < ts && t >= ts) ctx.shared.sfx("water", { dur: 4.5, gain: 3.2 });   // "נובעים בקול גדול"
            if (sndT < T.blow0 && t >= T.blow0) ctx.shared.sfx("trumpets");
            if (sndT < T.pour0 && t >= T.pour0) ctx.shared.sfx("trumpets");
            if (sndT < T.pour0 + 0.5 && t >= T.pour0 + 0.5) ctx.shared.sfx("water", { dur: 2.0, gain: 0.6 });
          }
        } catch (_) {}
        sndT = t;
      });
      const walkEntry = () => (ctx.shared.demoStops || []).find((q) => q.id === "walk");
      (ctx.shared.demoStops || (ctx.shared.demoStops = [])).push({ id: "shiloachDemo1", running: () => SHL.run, stop,
        pause: () => { const w = walkEntry(); if (w && w.pause) w.pause(); }, resume: () => { const w = walkEntry(); if (w && w.resume) w.resume(); },
        paused: () => { const w = walkEntry(); return !!(w && w.paused && w.paused()); }, restart: () => { stop(); start(); } });
      ctx.shared.shiloachDemo1 = { start, stop, T, get on() { return SHL.run; }, at: (t) => { buildSpring(); const D2 = buildDemo(); D2.DG.visible = true; apply(t); }, D: () => SHL.D, ways: () => WAYS(), spring: () => buildSpring(), springStep: (ms) => buildSpring.step(ms), keys: () => keys(), stats: () => ({ route: SHL.D && SHL.D.route ? SHL.D.route.userData.count : 0, routeMs: SHL.routeMs, walkers: SHL.D && SHL.D.fol ? SHL.D.fol.length : 0, startMs: SHL.startMs }) };
    }

    // ---------- 11. THE THIRTEEN SHOFAROT (item 22; the user's decision 112 ג, 22.11.2026 12:09: a switch of its own, off) ----------
    // Mishnah Shekalim 6:5 (54:42) "שלשה עשר שופרות היו במקדש, וכתוב עליהם, תקלין חדתין ותקלין עתיקין, קנין וגוזלי עולה, עצים, ולבונה, זהב
    // לכפרת. ששה, לנדבה" - said of the Second Temple. For the First Temple: the Malbim on II Kings 12:10 (3379:449) "וי"ל שרמז זה במ"ש ארון
    // אחד... שכל הי"ג ארונות נקראו בשם ארון אחד שאחד מספרו י"ג"; the Yerushalmi Shekalim 6:4 (154:215) "על ידי שהנדבה מרובה ריבו לה שופרות
    // הרבה. [שנאמר] וככלותם הביאו לפני המלך ויהוידע"; the Bartenura (2:1, 593:56) "כההיא דכתיב ביהוידע... והיו עומדים בעזרה". IN THIS
    // HOUSE: in the inner court, by Jehoiada's inner chest (20-mount.js, MNT_ARON_IN [70, -8]) - "אצל המזבח מימין בבוא איש בית ה׳" (II Kings
    // 12:10): north of the axis, on the right of him who comes in by the east gate; a row along z at x 80, their mouths to the west. The form
    // as the Second Temple's (57-add208.js): "תבות צרות מלמעלה ורחבות מלמטה עקמות כעין שופר" (the Bartenura 6:1, 593:213). Their place, size
    // and metal - model choices. A switch (a place with its feature and a pill on the model), off by default.
    {
      const shG = new Group();
      shG.name = "shofarot13";
      shG.visible = false;
      g.add(shG);
      ctx.layers.shofarot13 = shG;
      const prof = [[0, 0], [0.52, 0], [0.56, 0.08], [0.52, 0.45], [0.44, 0.85], [0.33, 1.15], [0.24, 1.32], [0.2, 1.4], [0, 1.4]].map(([r, y]) => new Vector2(r, y));
      const body = tm_shofarBodyG();   // SPIN_702 (הצדודית כמו prof, מעוגלת)
      const neck = new TubeGeometry(new CatmullRomCurve3([new Vector3(0, 1.36, 0), new Vector3(0, 1.62, 0), new Vector3(0.12, 1.86, 0), new Vector3(0.38, 1.98, 0)]), 24, 0.15, 24, false);
      const lip = new TorusGeometry(0.15, 0.04, 10, 28);
      const X0 = 80, Z0 = -10.5, DZ = -2.1, tmp = new Group();
      for (let i = 0; i < 13; i++) {
        const b = new Group(); b.position.set(X0, AZ, Z0 + i * DZ); b.rotation.y = Math.PI;   // the curved mouths toward the court (west)
        tmp.add(b);
        b.add(new Mesh(body, M2.bronze), new Mesh(neck, M2.bronze));
        const l = new Mesh(lip, M2.gold || M2.bronze); l.position.set(0.38, 1.98, 0); l.rotation.y = Math.PI / 2; b.add(l);
      }
      par_mergeInto(shG, tmp, { shadow: true, noPick: false });
      ctx.labels.push({ text: "שלשה עשר שופרות (שקלים ו, ה; מלבי״ם מלכים ב יב, י)", x: X0, y: AZ + 4.2, z: Z0 + 6 * DZ, size: 1.6, layer: "shofarot13" });
      const set13 = (on) => { shG.visible = !!on; return shG.visible; };
      ctx.shared.shofarot13 = { get on() { return shG.visible; }, set: set13, at: [X0, AZ, Z0 + 6 * DZ] };
      (ctx.shared.features = ctx.shared.features || {}).shofarot13 = { key: "shofarot13", timed: false, isOn: () => shG.visible, on: () => set13(true), off: () => set13(false) };
      ctx.shared.modelButtons = ctx.shared.modelButtons || [];
      ctx.shared.modelButtons.push({
        id: "par-shofarot13", label: "הצג את שלושה עשר השופרות", labelOn: "הסתר את שלושה עשר השופרות",
        title: "״שלשה עשר שופרות היו במקדש״ (שקלים ו, ה); בבית ראשון — כרמז המלבי״ם (מלכים ב יב, י): ״שכל הי״ג ארונות נקראו בשם ארון אחד״. אינו מוצג עד שמדליקים אותו",
        anchor: [X0, AZ + 3, Z0 + 6 * DZ], maxDist: 120, get: () => shG.visible, set: (on) => { set13(on); }
      });
    }

    // ---------- 12. THE CITY OF DAVID - A LAYER OF ITS OWN, OFF (the user's decision 153 א, 22.11.2026) - AND THE MILLO (150 א, 151 א, 152 א) ----------
    // The layer ctx.layers.irDavid (off): built only when it is first shown (as the spring - nothing at the load). Its outline, wall, the
    // fortress of Zion and the gates wait for the sources (the coordinator); until then IR_C.poly is provisional (the simple houses only).
    // THE MILLO: "וישב דוד במצדה ויקרא לה עיר דוד ויבן דוד סביב מן המלוא וביתה" (II Sam 5:9); "אך בת פרעה עלתה מעיר דוד אל ביתה אשר בנה
    // לה אז בנה את המלוא" (I Kings 9:24); "שלמה בנה את המלוא סגר את פרץ עיר דוד אביו" (11:27). Its place (the user, 150 א): outside the
    // fortress's wall and inside the city's wall, against the city's wall, by Pharaoh's daughter's house (60-palace.js: x 35..65, z 560..610) -
    // the Radak's Shorashim (6063:2110) "סמוך לחומה מבפנים", Rashi II Sam 5:9 (3688:113) "סביב למצודה", Metzudat David I Kings 9:24 (3345:889)
    // "שהיה סמוך לביתה". MILLO_C - its centre and size (moved when the city's wall is placed). Two rows: its FORM (151 א) - an open square for
    // the people's gatherings (the Radak 3541:200, the Shorashim, Metzudat David, the Malbim, the Ralbag, Abarbanel; the default) or Rashi's
    // mound - "הקף חומה נמוכה, וממלאין אותה עפר, וגבה התל באמצע, ומשפע והולך לכל רוח" (3688:113); and its TIME - before Solomon: empty, the
    // pilgrims' tents ("כי אביו הניחו לפרש בו עולי רגלים אהלים", Rashi I Kings 9:24, 3673:579), on Rashi's mound David's houses too ("ועליו
    // בנה דוד בתים"); after Solomon (the default - the model's time): houses for her servants ("לבנות לתוכו בתים, לעבדיה ולשפחותיה", 3673:579;
    // the Malbim 3394:580 "להיות מוגדר בשבילה לצניעות ובתים לעבדיה ומשרתיה" - the square fenced), and in Rashi's reading the tower ("ובנה שם
    // מגדל לבת פרעה ולאנשים שעובדין לה", Rashi Sanhedrin 101b, 2180:5595 - the user, 152 א). The breach in the city's wall - with the wall.
    // No women's figures: the pilgrims are men (the shared people kit). Sizes, the houses, the tents and the tower - model choices.
    {
      const IR = new Group(); IR.name = "irDavid"; IR.visible = false; g.add(IR); ctx.layers.irDavid = IR;
      const TH = (x, z) => (typeof ctx.shared.terrainH === "function" ? ctx.shared.terrainH(x, z) : -28);   // the ground (20-mount.js)
      const fnc = (f) => typeof f === "function", groundY = (x, z, from) => { const y = fnc(ctx.shared.floorY) ? ctx.shared.floorY(x, from == null ? 40 : from, z) : -Infinity; return isFinite(y) ? y : -28; };
      const flag = (name, on) => { const f = new Group(); f.name = name; f.visible = on; IR.add(f); ctx.layers[name] = f; return f; };
      const FL = { plaza: flag("milloPlaza", true), tel: flag("milloTel", false), before: flag("milloBefore", false), after: flag("milloAfter", true), hez: flag("irHezekiah", false),
        fortSep: flag("irFortSep", true), fortRashi: flag("irFortRashi", false) };
      // THE CITY (the user's decision 155 א, 22.11.2026, on the sources' proposal 62): south of the palace's terrace (60-palace.js: x 10..196,
      // z 352.5..672.5, its top -10) and lower than it, on a ridge that goes down southward; the Gihon below it ("כלם ירדו מציון עיר דוד שהיה
      // שם בגבוה העיר אל גיחון שהיה בשפל ההר", Abarbanel I Kings 1:38, 3574:116; "אך בת־פרעה עלתה מעיר דוד", 9:24). IR_C: its north edge
      // (N, from W to E), its southern tip (tip - a parameter: by the spring, when the spring's place is decided - 156 ב), the ridge's
      // heights (GR below). Its size, the ridge's form and the wall's line - model choices.
      const IR_C = { N: 690, W: 0, E: 210, tip: [105, 1010], houses: 750 };
      // THE GROUND (the coordinator's note, 22.11.2026 ~16:40, on the sources' 1.3 and 62 - "עלתה מעיר דוד", "בגבוה העיר אל גיחון שהיה בשפל
      // ההר"): a ridge high in the north (by the palace's terrace, -10 - the crest a little under it, the fortress at the top) going down
      // southward (drop); terraces across it (NT steps of RS amot up from the wall to the crest - the lanes and the houses on them follow the
      // heights); the wall on the brow, and outside it a steep slope down to the valleys' ground (Dk amot out for each amah of height, at
      // least D0); at the south-western corner the ground goes down to the pool's level (the spring and the pool below). Model choices.
      const GR = { crestN: -11.0, crestS: -16.5, relN: 3.0, relS: 1.0, minSpan: 1.5, NT: 5, RS: 10, D0: 6, Dk: 2.0 };   // the spine's height north/south; the brow over the valley north/south
      const MILLO_C = { x: 16, z: 722, w: 28, d: 44 };   // inside the city's west wall, at its north end - the nearest to Pharaoh's daughter's house (model choice)
      const ML = { form: "plaza", time: "before", fortress: "sep", built: false, parts: null,   // MILLO_BEFORE_503 (הערות יוני 12.2026, 53 א): ברירת המחדל — לפני שלמה
        fort: { x0: 92, x1: 160, z0: 704, z1: 762 },   // the fortress of Zion: in the city's upper part (model choice)
        towerAt: [154, 710], davidAt: [62, 790] };     // its tower; David's house (model choice)
      const stoneM = M2.stoneLight || M2.stone, earthM = new MeshStandardMaterial({ color: 0xa48a62, roughness: 1 }), floorM = new MeshStandardMaterial({ color: 0xc2ab84, roughness: 1 });
      const plasterM = new MeshStandardMaterial({ color: 0xd9ccb2, roughness: 0.95 }), roofM = new MeshStandardMaterial({ color: 0x8f7a5a, roughness: 1 });
      const tentMs = [0xe8dcc0, 0xc9b48a, 0xb88c5a, 0x9c7b52].map((c) => new MeshStandardMaterial({ color: c, roughness: 0.95, side: DoubleSide }));
      // the city's outline and its ridge: high along its middle, down to the ground (-28.5) at the wall; level under the Millo
      const POLY = (() => { const { N, W, E, tip } = IR_C, [tx, tz] = tip, L = tz - N; return [[W, N], [E, N], [E + 12, N + L * 0.25], [E, N + L * 0.53], [tx + 60, tz - 60], [tx, tz], [tx - 60, tz - 60], [W - 5, N + L * 0.53], [W - 12, N + L * 0.25]]; })();
      // GATES_483 (the user, 3.12.2026 03:40: "88 א", "89 תוסיף" - asked, once the wall became a wall for the walker and the city had no way
      // in or out: the three gates the verses name): the Spring Gate ("ואת שער העין החזיק שלון... ואת חומת ברכת השלח לגן־המלך ועד־המעלות
      // היורדות מעיר דויד", Nehemiah 3:15, 37:49; the Ralbag on 2:14, 3635:24, "השער אשר יבאו ממנו אל העין לשאב מים"; the Malbim on 3:14,
      // 3370:85, "וקרוב לו למזרחו בתוך החומה היו מי השלוח" - so in the south-western wall, the pool east of it within the wall, the spring
      // outside it), the Water Gate ("עד נגד שער המים למזרח והמגדל היוצא", Nehemiah 3:26, 37:60; Rashi 3658:163 "שער המים של צד המזרח";
      // Metzudat David on 12:37, 3320:829, "ועד שער המים העומד במזרח" - in the east wall, its northern stretch), and the gate between
      // the two walls ("דרך שער בין החמתים אשר על־גן המלך", II Kings 25:4, 11:718; Metzudat David 3335:1467 "בדרך השער העומד בין שתי
      // החומות אשר אצל גן המלך"; the Ralbag 3644:743 "אצל גן המלך" - in the south wall, by the king's garden; one wall only is drawn
      // there). Where along its wall each gate stands (the stretch of the outline, and how far along it), its size and its form - model
      // choices. Each: { id, i (the stretch POLY[i] -> POLY[i + 1]), u (how far along it), x, z, (dx, dz) along the wall, (nx, nz) into the city }
      // GATES_484 (the user, 5.12.2026 19:10: "אגב השערים לא קטנים מדי?"; 19:15, decision 117: "ב" - 8 by 7; told that the wall leaves
      // room for about 8 - it stands 9.3 to 11.5 amot over the thresholds - 21:05, decision 130 a: "תגביה"): the opening 8 amot wide
      // and 8 high (until 4.8.3: 6 by 5.5 - small beside the wall, and a man of 3). No source gives the gates' measure - a model
      // choice, as before
      const GATE = { w: 8, h: 8, pier: 2.4, over: 1.8 };
      const GATES = [["ayin", 6, 0.232], ["bein", 5, 0.775], ["mayim", 1, 0.3]].map(([id, i, u]) => {
        const [ax, az] = POLY[i], [bx, bz] = POLY[(i + 1) % POLY.length], L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L, x = ax + (bx - ax) * u, z = az + (bz - az) * u;
        let nx = -dz, nz = dx; if (nx * ((IR_C.W + IR_C.E) / 2 - x) + nz * ((IR_C.N + IR_C.tip[1]) / 2 - z) < 0) { nx = -nx; nz = -nz; }
        return { id, i, u, x, z, dx, dz, nx, nz, top: -Infinity };
      });
      // (x, z) in the way in from a gate: within pad of its axis, from t0 to t1 amot inside its wall
      const inGate = (x, z, pad, t0, t1) => GATES.some((G) => { const rx = x - G.x, rz = z - G.z, t = rx * G.nx + rz * G.nz; return t > t0 && t < t1 && Math.abs(rx * G.dx + rz * G.dz) < pad; });
      const inPoly = (x, z) => { let c = false; for (let i = 0, j = POLY.length - 1; i < POLY.length; j = i++) { const [xi, zi] = POLY[i], [xj, zj] = POLY[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
      const edgeDist = (x, z) => { let d = Infinity; for (let i = 0, j = POLY.length - 1; i < POLY.length; j = i++) { const [ax, az] = POLY[j], [bx, bz] = POLY[i], vx = bx - ax, vz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz))); d = Math.min(d, Math.hypot(x - ax - vx * t, z - az - vz * t)); } return d; };
      const segDist = (x, z, A, B) => { const vx = B[0] - A[0], vz = B[1] - A[1], t = Math.max(0, Math.min(1, ((x - A[0]) * vx + (z - A[1]) * vz) / (vx * vx + vz * vz))); return Math.hypot(x - A[0] - vx * t, z - A[1] - vz * t); };
      const edgeNear = (x, z) => { let d = Infinity, ex = x, ez = z; for (let i = 0, j = POLY.length - 1; i < POLY.length; j = i++) { const [ax, az] = POLY[j], [bx, bz] = POLY[i], vx = bx - ax, vz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz))), qx = ax + vx * t, qz = az + vz * t, dd = Math.hypot(x - qx, z - qz); if (dd < d) { d = dd; ex = qx; ez = qz; } } return { d, ex, ez }; };
      const sstep = (u) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };
      // the brow's height (at the wall) - down southward, never under the valley's ground + minRel; the terraces up from it to the crest
      const kz = (z) => Math.max(0, Math.min(1, (z - IR_C.N) / (IR_C.tip[1] - IR_C.N))), crest = (z) => GR.crestN + (GR.crestS - GR.crestN) * kz(z);
      const brow = (x, z) => TH(x, z) + GR.relN + (GR.relS - GR.relN) * kz(z);   // the brow (at the wall) - over the valley's ground beside it
      const tfrac = (d) => { const t = Math.max(0, Math.min(GR.NT, (d - 2) / GR.RS)), f = Math.floor(t), r = t - f; return Math.min(GR.NT, f + sstep((r - 0.7) / 0.3)) / GR.NT; };   // 0 at the wall .. 1 on the spine, in steps (terraces)
      const span = (x, z) => Math.max(GR.minSpan, crest(z) - brow(x, z));
      const MILLO_Y = () => padOf("millo").y;
      // the pool of the Shiloach (within the wall, at the south-western corner - section 10's SPRING_C.poolAt), the king's garden by it
      // (decision 161), David's tombs (162) and the stairs down from the city to the pool (Nehemiah 3:15)
      const POOL_AT = (ctx.shared.shiloach1 && ctx.shared.shiloach1.place && ctx.shared.shiloach1.place.poolAt) || [50, 930];
      // David's tombs OUTSIDE the city's wall, close by it, near the Shiloach pool (the user's 167 b, 22.11.2026 15:57) - the Radbaz on
      // Beit HaBechira 7:14 (5308:135): "והלא קברי בית דוד וקבר חולדה אינם בתוך ירושלים... וקברי בית דוד וקבר חולדה סמוכות היו"; no tunnel
      // (5308:130: "תדע שהרי קברי מלכות בית דוד לא מצינו שיהיה להם מחילות"). On the south-western wall (POLY[7] -> POLY[6]), six tenths
      // along it (clear of the spring's channel), the rock against the wall's outer face, the cave's opening outward. The place along the wall - a model choice.
      const TOMB_FX = 6.0;   // the rock face, this far out from the wall's line (the bank before it hewn steep)
      const TOMBS = (() => {
        const A = POLY[7], B = POLY[6], u = 0.6, ex = A[0] + (B[0] - A[0]) * u, ez = A[1] + (B[1] - A[1]) * u, L = Math.hypot(B[0] - A[0], B[1] - A[1]);
        let nx = (B[1] - A[1]) / L, nz = -(B[0] - A[0]) / L;
        if (nx * ((IR_C.W + IR_C.E) / 2 - ex) + nz * ((IR_C.N + IR_C.tip[1]) / 2 - ez) > 0) { nx = -nx; nz = -nz; }   // outward, away from the city
        return { e: [ex, ez], at: [ex + nx * (TOMB_FX + 2), ez + nz * (TOMB_FX + 2)], n: [nx, nz] };   // e: on the wall's line; at: before the opening
      })();
      const GARDEN_C = { x: 76, z: 946, w: 22, d: 15 }, TOMBS_AT = TOMBS.at, STAIR_C = { a: [84, 892], b: [58, 920] };
      // the low corner: the pool and the king's garden by it, at the pool's level (or a little over the valley's ground)
      const GARDEN_P = [GARDEN_C.x, GARDEN_C.z];
      const lowK = (x, z) => 1 - sstep((segDist(x, z, POOL_AT, GARDEN_P) - 13) / 16);
      const lowLevel = (x, z) => Math.max(TH(POOL_AT[0], POOL_AT[1]) - 0.5, TH(x, z) + 0.2);
      // level pads: the Millo, the fortress (the city's upper part) and David's house with the ark's tent - each at its own middle's height
      const PADS = [{ id: "millo", x0: MILLO_C.x - MILLO_C.w / 2 - 2, x1: MILLO_C.x + MILLO_C.w / 2 + 2, z0: MILLO_C.z - MILLO_C.d / 2 - 2, z1: MILLO_C.z + MILLO_C.d / 2 + 2 },
        { id: "fort", x0: ML.fort.x0 - 5, x1: ML.fort.x1 + 5, z0: ML.fort.z0 - 5, z1: ML.fort.z1 + 5 },
        { id: "david", x0: ML.davidAt[0] - 13, x1: ML.davidAt[0] + 30, z0: ML.davidAt[1] - 9, z1: ML.davidAt[1] + 9 }];
      const plateau = (x, z, d) => brow(x, z) + span(x, z) * tfrac(d);
      const padOf = (id) => { const P = PADS.find((q) => q.id === id); if (P.y == null) { const cx = (P.x0 + P.x1) / 2, cz = (P.z0 + P.z1) / 2; P.y = plateau(cx, cz, edgeDist(cx, cz)); } return P; };
      const inside = (x, z, d) => {
        if (Math.hypot(x - POOL_AT[0], z - POOL_AT[1]) < 11) return TH(POOL_AT[0], POOL_AT[1]) - 0.5;   // the pool's ground
        let h = plateau(x, z, d);
        for (const P0 of PADS) { const P = padOf(P0.id), bx = Math.max(P.x0 - x, 0, x - P.x1), bz = Math.max(P.z0 - z, 0, z - P.z1), k = 1 - sstep(Math.hypot(bx, bz) / 6); if (k > 0) h += (P.y - h) * k; }
        const lk = lowK(x, z); if (lk > 0) h += (lowLevel(x, z) - h) * lk;
        return Math.max(h, TH(x, z) + 0.2);
      };
      // the ground of the layer: inside the wall - the plateau; outside - the slope from the brow down to the valley (under the ground beyond)
      const ridgeH = (x, z) => {
        if (inPoly(x, z)) return inside(x, z, edgeDist(x, z));
        const E = edgeNear(x, z), he = inside(E.ex, E.ez, 0), rel = he - TH(E.ex, E.ez);
        if (rel <= 0.3) return TH(x, z) - 12;
        let D = Math.max(GR.D0, GR.Dk * rel);
        { const [nx, nz] = TOMBS.n, px = x - TOMBS.e[0], pz = z - TOMBS.e[1], ta = Math.abs(-px * nz + pz * nx), tp = px * nx + pz * nz;   // by David's tombs: a hewn bank, steep
          if (ta < 16 && tp > -2 && tp < 30) D += (Math.min(D, TOMB_FX - 0.4) - D) * (1 - sstep((ta - 9) / 7)); }
        if (E.d >= D) return TH(x, z) - 12;
        return Math.max(TH(x, z) - 0.05, TH(x, z) + rel * (1 - sstep(E.d / D)));
      };
      const groundAt = (x, z) => Math.max(TH(x, z), ridgeH(x, z));
      const gyAt = (x, z) => ridgeH(x, z);
      const instBoxes = (parent, list, mat, name) => {   // list [[x, y, z, sx, sy, sz, ry]] - one InstancedMesh (a unit box from its floor up)
        const geo = new BoxGeometry(1, 1, 1).translate(0, 0.5, 0), im = new InstancedMesh(geo, mat, list.length), m4 = new Matrix4(), qq = new Quaternion(), e = new Euler(), v = new Vector3(), sc = new Vector3();
        list.forEach((b, i) => { qq.setFromEuler(e.set(0, b[6] || 0, 0)); m4.compose(v.set(b[0], b[1], b[2]), qq, sc.set(b[3], b[4], b[5])); im.setMatrixAt(i, m4); });
        im.castShadow = im.receiveShadow = true; im.name = name || "irBoxes"; im.userData.noPick = true; parent.add(im); return im;
      };
      const instBoxesC = (parent, list, cols, name) => {   // as instBoxes, each box its own colour (cols: hex per box) - a white material
        const im = instBoxes(parent, list, new MeshStandardMaterial({ color: 0xffffff, roughness: 0.95 }), name), col = new Color();
        list.forEach((b, i) => im.setColorAt(i, col.setHex(cols[i % cols.length] != null ? cols[i] : 0xd9ccb2)));
        if (im.instanceColor) im.instanceColor.needsUpdate = true; return im;
      };
      // an outline moved inward by d (the outline is convex): the outline clipped by each edge's half-plane moved in by d (edges that vanish
      // on the way drop out by themselves); null when nothing is left
      const inset = (d) => {
        const n = POLY.length, cx = (IR_C.W + IR_C.E) / 2, cz = (IR_C.N + IR_C.tip[1]) / 2;
        let poly = POLY.map((p2) => p2.slice());
        for (let i = 0; i < n && poly.length >= 3; i++) {
          const [ax, az] = POLY[i], [bx, bz] = POLY[(i + 1) % n], l = Math.hypot(bx - ax, bz - az);
          let nx = -(bz - az) / l, nz = (bx - ax) / l; if (nx * (cx - ax) + nz * (cz - az) < 0) { nx = -nx; nz = -nz; }
          const f = (p2) => (p2[0] - ax) * nx + (p2[1] - az) * nz - d, out = [];
          for (let j = 0; j < poly.length; j++) {
            const P = poly[j], Q = poly[(j + 1) % poly.length], fp = f(P), fq = f(Q);
            if (fp >= 0) out.push(P);
            if ((fp >= 0) !== (fq >= 0)) { const t = fp / (fp - fq); out.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]); }
          }
          poly = out;
        }
        poly = poly.filter((p2, j) => Math.hypot(p2[0] - poly[(j + 1) % poly.length][0], p2[1] - poly[(j + 1) % poly.length][1]) > 0.5);
        return poly.length >= 3 ? poly : null;
      };
      // CITY_KIT_702: גם בתי המלוא - מערכת הבתים המשותפת; הפתח אל מקום הרחבה (מאמצע הבתים והלאה), והתיבה השקופה - להולך
      const houses = (parent, pts, name) => {   // simple houses, 5 x 5
        const mx = pts.reduce((q, p) => q + p[0], 0) / pts.length;
        const recs = pts.map((p, i) => { const w = p[3] || 5, d = p[4] || 5, dx = mx - p[0], ry = Math.abs(dx) > 1.5 ? (p[5] || 0) + (dx > 0 ? Math.PI / 2 : -Math.PI / 2) : (p[5] || 0), y = p[1] + 0.1; return { x: p[0], z: p[2], ry, w, d, y, base: p[1] - 0.6, h: 4.95 + (i % 3) * 0.35, seed: i * 53 + name.length * 11, ali: i % 4 === 2 }; });
        tm_city(parent, M2, recs, { name, camera: ctx.camera });
      };
      const buildMillo = () => {
        if (ML.parts) return ML.parts;
        const C = MILLO_C, hx = C.w / 2, hz = C.d / 2, gy = gyAt(C.x, C.z), G0 = new Group(); G0.name = "millo"; IR.add(G0);
        const P = new Group(), T = new Group(), tentsP = new Group(), tentsT = new Group(), housesP = new Group(), housesT = new Group(), davidT = new Group(), fence = new Group(), tower = new Group(), pilgrims = new Group();
        for (const q of [P, T]) G0.add(q);
        P.add(tentsP, housesP, fence); T.add(tentsT, housesT, davidT, tower); G0.add(pilgrims);
        const groundOf = (geo, x, z, hex) => { const u = geo.attributes.uv, q = geo.attributes.position; for (let i = 0; i < q.count; i++) u.setXY(i, (q.getX(i) + x) * 3.1, (q.getZ(i) + z) * 3.1); u.needsUpdate = true; const m = M2.ground ? M2.ground.clone() : new MeshStandardMaterial({ roughness: 1 }); m.color.setHex(hex); return m; };   // אדמה של ממש, במידת העולם (עד כאן - צבע חלק)
        // the square: a floor of beaten earth
        { const b = H2.box(P, C.w, 0.25, C.d, floorM, C.x, gy, C.z); b.material = groundOf(b.geometry, C.x, C.z, 0xe2cfa6); }
        // Rashi's mound: the low wall round it and the earth within, high in the middle and falling to every side
        const LW = 2.0, LT = 0.9;
        for (const [sx, sz, lx, lz] of [[0, -1, C.w, LT], [0, 1, C.w, LT], [-1, 0, LT, C.d], [1, 0, LT, C.d]]) H2.box(T, lx, LW, lz, stoneM, C.x + sx * (hx - LT / 2), gy, C.z + sz * (hz - LT / 2));
        // Rashi (II Samuel 5:9, 3688:113): "וגבה התל באמצע, ומשפע והולך לכל רוח" - a rounded hill, high in its middle, falling to every side (the coordinator's note)
        // a natural rounded hill: broad and round on top, its sides falling to the low wall (a dome, (1 - m²)^0.75), a little uneven
        // (the hill to 0.8 of the way to the low wall; a level ring of earth inside the wall round its foot)
        // its crown level (TOP) - David's houses stand on it ("ועליו בנה דוד בתים", Rashi there), the houses on the ground, not over the slope
        // TEL_702 (סריקת ״מה עוד גס״, 28.12.2026: ״כיפה חלקה ומושלמת״): קו המתאר של התל אינו אליפסה מדויקת, ובצדדיו שקעים ובליטות; הגובה, הראש השטוח והחומה הנמוכה - כמו שהיו
        const HR = 0.8, TOPH = 5.6, mR = (lx, lz) => { const a = Math.atan2(lz / (hz - LT), lx / (hx - LT)); return Math.hypot(lx / (hx - LT), lz / (hz - LT)) / HR * (1 + 0.05 * Math.sin(3 * a + 0.7) + 0.035 * Math.sin(5 * a + 2.1)); };
        const moundH = (lx, lz) => { const m = Math.min(1, mR(lx, lz)); return LW - 0.2 + Math.min(TOPH, 7.0 * Math.pow(1 - m * m, 0.75) + (0.3 * Math.sin(lx * 0.7) * Math.cos(lz * 0.45) + 0.55 * tm_rockN(lx * 0.34, 3.1, lz * 0.34)) * (1 - m) * Math.min(1, m * 2)); };
        // the hill (the coordinator's note: a clear hill, not a blur): a body of earth with its own light and shade and shadow, rising out of a
        // level floor of beaten earth in a clear line; stones on its sides; on its crown a level floor and a low retaining wall round it
        {
          const IW = C.w - 2 * LT, ID = C.d - 2 * LT;
          const flG = new PlaneGeometry(IW, ID).rotateX(-Math.PI / 2), fl = new Mesh(flG, groundOf(flG, C.x, C.z, 0xe2cfa6)); fl.position.set(C.x, gy + LW - 0.2 + 0.01, C.z); fl.receiveShadow = true; T.add(fl);   // the level floor round the hill
          const geo = new PlaneGeometry(IW, ID, 44, 70).rotateX(-Math.PI / 2), ps = geo.attributes.position;
          for (let i = 0; i < ps.count; i++) { const lx = ps.getX(i), lz = ps.getZ(i); ps.setY(i, mR(lx, lz) >= 1 ? LW - 0.2 - 0.3 : moundH(lx, lz)); }   // outside its foot - under the floor
          geo.computeVertexNormals();
          const mm = new Mesh(geo, groundOf(geo, C.x, C.z, 0xc9ad7c)); mm.position.set(C.x, gy, C.z); mm.castShadow = mm.receiveShadow = true; T.add(mm);
          if (typeof tm_terrainRaycast === "function") tm_terrainRaycast(mm, 44, 70);   // WALK_CITY_483: the mound is the walker's now - its 6,000 triangles by the cell
          // stones on its sides
          const sg = tm_rockGeo(51, 1).scale(0.32, 0.32, 0.32), sm3 = tm_rockMat(0xa39476),   // ROCK_702 (עד כאן גביש בן עשרים פאות)
            st = new InstancedMesh(sg, sm3, 70), m4 = new Matrix4(), qq = new Quaternion(), e = new Euler(), v = new Vector3(), sc = new Vector3();
          let qs = 7071, nS = 0; const rs = () => (qs = (qs * 1664525 + 1013904223) >>> 0) / 4294967296;
          for (let i = 0; i < 400 && nS < 70; i++) { const lx = (rs() - 0.5) * IW, lz = (rs() - 0.5) * ID, m = mR(lx, lz); if (m < 0.55 || m > 0.97) continue; const k3 = 0.6 + rs() * 1.1; qq.setFromEuler(e.set(rs() * 3, rs() * 3, rs() * 3)); m4.compose(v.set(C.x + lx, gy + moundH(lx, lz) - 0.08, C.z + lz), qq, sc.set(k3, k3 * 0.7, k3)); st.setMatrixAt(nS++, m4); }
          st.count = nS; st.castShadow = true; st.userData.walkNot = true; T.add(st);
          for (const [k, hex, N, s0] of [[0, 0x8f9a4e, 90, 0.5], [1, 0xb3a560, 70, 0.62]]) { const im = new InstancedMesh(tm_bladeGeo(71 + k, { n: 11, bend: 0.7, w: 0.05, r: 0.16 }), new MeshLambertMaterial({ color: hex, side: DoubleSide }), N); let n = 0; for (let i = 0; i < 900 && n < N; i++) { const lx = (rs() - 0.5) * IW, lz = (rs() - 0.5) * ID, m = mR(lx, lz); if (m < 0.56 || m > 1.0) continue; const s = s0 * (0.7 + 0.7 * rs()); qq.setFromEuler(e.set(0, rs() * 6.28, 0)); m4.compose(v.set(C.x + lx, gy + moundH(lx, lz) - 0.05, C.z + lz), qq, sc.set(s, s, s)); im.setMatrixAt(n++, m4); } im.count = n; im.userData.walkNot = true; im.receiveShadow = true; T.add(im); }   // עשבים על הצדדים
          // the crown: where the hill reaches TOPH - a level floor and a low retaining wall round its edge
          const mc = Math.sqrt(1 - Math.pow(TOPH / 7.0, 4 / 3)), ca = (hx - LT) * HR * mc, cb = (hz - LT) * HR * mc, cy = gy + LW - 0.2 + TOPH;
          const cf = new Mesh(new CircleGeometry(1, 48).rotateX(-Math.PI / 2), M2.ground ? M2.ground.clone() : new MeshStandardMaterial({ roughness: 1 })); cf.material.color.setHex(0xe6d3ab); { const u = cf.geometry.attributes.uv, q = cf.geometry.attributes.position; for (let i = 0; i < q.count; i++) u.setXY(i, q.getX(i) * ca * 3.1, q.getZ(i) * cb * 3.1); } cf.scale.set(ca, 1, cb); cf.position.set(C.x, cy + 0.04, C.z); cf.receiveShadow = true; T.add(cf);
          const NW = 30, wl = [];
          for (let i = 0; i < NW; i++) { const a0 = i / NW * Math.PI * 2, a1 = (i + 1) / NW * Math.PI * 2, x0 = Math.cos(a0) * ca, z0 = Math.sin(a0) * cb, x1 = Math.cos(a1) * ca, z1 = Math.sin(a1) * cb; wl.push([C.x + (x0 + x1) / 2, cy - 1.3, C.z + (z0 + z1) / 2, Math.hypot(x1 - x0, z1 - z0) + 0.12, 1.8, 0.55, -Math.atan2(z1 - z0, x1 - x0)]); }
          instBoxes(T, wl, stoneM, "milloCrownWall");
          T.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
        }
        const yT = (x, z) => gy + moundH(x - C.x, z - C.z), yTs = (x, z, w) => { const r = []; for (const u of [-0.5, 0, 0.5]) for (const v of [-0.5, 0, 0.5]) r.push(yT(x + u * w, z + v * w)); return r; };
        const yTmin = (x, z, w) => Math.min(...yTs(x, z, w)), onHill = (x, z, w, ry) => { const r = yTs(x, z, w), lo = Math.min(...r) - 0.3; return [x, lo, z, w, w, ry || 0, Math.max(...r) - lo + 3.0]; };   // a house on the hill: its foundation down to the lowest ground
        // the pilgrims' tents (before Solomon): four-sided, of cloth
        // TENT_702 (יוני, 28.12.2026: ״יש עוד אלמנטים שלא עברו ריאליזם?״): יריעות על עמודים, חבלים ויתדות (shared/frag/tent-kit.js); עד כאן - מנסרות אטומות
        const TENTS = [];
        for (let iz = 0; iz < 5; iz++) for (let ix = 0; ix < 3; ix++) { const k = TENTS.length, x = C.x - hx + 5 + ix * ((C.w - 10) / 2) + ((iz % 2) ? 1.0 : -1.0), z = C.z - hz + 5 + iz * ((C.d - 10) / 4); TENTS.push({ x, y: gy + 0.25, z, ry: ix === 0 ? 0.12 * (k % 3 - 1) : ix === 2 ? Math.PI + 0.12 * (k % 3 - 1) : (iz % 2 ? 1.2 : -1.3) + 0.1 * (k % 3), L: 4.4 + (k * 0.37) % 0.9, W: 3.8 + (k * 0.23) % 0.6, H: 3.2 + (k * 0.19) % 0.5, col: [0xd9ccb0, 0x6e543c, 0xb59a6e, 0x4f4036][(k * 3 + iz) % 4], seed: k + 3 }); }
        tm_tents(tentsP, TENTS, "milloTents", ctx.camera);
        // (Rashi's mound: no tents on it - the pilgrims' tents and the pilgrims are on the open square, the default reading)
        // the pilgrims: men, standing and sitting by the tents
        try {
          const PPm = tm_people(ctx), ptsS = [], ptsG = [];
          let q = 15011; const rr = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
          const inTent = (x, z, m) => TENTS.some((t) => { const c = Math.cos(t.ry), n = Math.sin(t.ry), dx = x - t.x, dz = z - t.z; return Math.abs(dx * c - dz * n) < t.L / 2 + m && Math.abs(dx * n + dz * c) < t.W / 2 + m * 0.6; });   // (לא בתוך אוהל ולא על חבליו)
          for (let i = 0, g = 0; i < 18 && g < 400; g++) { const x = C.x + (rr() - 0.5) * (C.w - 6), z = C.z + (rr() - 0.5) * (C.d - 6); if (inTent(x, z, 1.5)) continue; (i % 3 ? ptsS : ptsG).push([x, z, rr() * 6.28]); i++; }
          const COLS = [0x6b5a3e, 0x4a4f5a, 0x5c4a3a, 0x3e4a5e, 0x7a6a50];
          PPm.crowd(pilgrims, ptsS, { y: gy + 0.25, s: 1.4, pose: "stand", kind: "worker", robe: COLS[1], tone: (i) => i % 4, name: "milloPilgrims" });
          PPm.crowd(pilgrims, ptsG, { y: gy + 0.25, s: 1.4, pose: "ground", kind: "worker", robe: COLS[3], tone: (i) => (i + 2) % 4, name: "milloPilgrimsSit" });
        } catch (e) { console.warn("[parallels] millo pilgrims", e && e.message); }
        // after Solomon: the houses for her servants - on the square in two rows (and the square fenced, as the Malbim), on the mound in a grid
        const hp = []; for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) hp.push([C.x + sx * (hx - 4.2), gy + 0.25, C.z - hz + 4.5 + i * ((C.d - 9) / 5), 5, 5, 0]);
        houses(housesP, hp, "milloHousesP");
        const FT = 0.7, FH = 3.2, GW = 5;   // the fence round the square: a gate in the east (toward her house)
        for (const [sx, sz, lx, lz] of [[0, -1, C.w, FT], [0, 1, C.w, FT], [-1, 0, FT, C.d]]) H2.box(fence, lx, FH, lz, stoneM, C.x + sx * (hx - FT / 2), gy, C.z + sz * (hz - FT / 2));
        for (const sz of [-1, 1]) H2.box(fence, FT, FH, (C.d - GW) / 2, stoneM, C.x + hx - FT / 2, gy, C.z + sz * (GW / 2 + (C.d - GW) / 4));
        const CROWN = [[-1.0, -4.4], [1.3, 0], [-0.8, 4.4]];   // on the hill's level crown, inside its retaining wall
        const ht = CROWN.map(([lx, lz]) => onHill(C.x + lx, C.z + lz, 3.4, 0));
        houses(housesT, ht, "milloHousesT");
        const hd = CROWN.map(([lx, lz]) => onHill(C.x + lx, C.z + lz, 3.4, 0.12));   // David's houses on the hill ("ועליו בנה דוד בתים")
        { let n = 0, f = 0; for (const q of ht.concat(hd)) { n++; const w = q[3], c = Math.cos(q[5]), sn = Math.sin(q[5]); for (const [u, v] of [[-w / 2, -w / 2], [w / 2, -w / 2], [-w / 2, w / 2], [w / 2, w / 2]]) if (q[1] - yT(q[0] + u * c + v * sn, q[2] - u * sn + v * c) > 0.05) { f++; break; } } ML.milloChk = { houses: n, fail: f }; }
        houses(davidT, hd, "milloHousesDavid");
        // Rashi (Sanhedrin 101b): the tower for Pharaoh's daughter - at the city's wall's side (the west, for now), its foot in the low wall
        H2.box(tower, 7, 16, 7, stoneM, C.x - hx + 3.5, gy, C.z);
        for (const [dx, dz] of [[-3, -3], [-3, 0], [-3, 3], [0, -3], [0, 3], [3, -3], [3, 0], [3, 3]]) H2.box(tower, 1.2, 1.2, 1.2, stoneM, C.x - hx + 3.5 + dx, gy + 16, C.z + dz);
        G0.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
        // WALK_CITY_483: the Millo's own things are the walker's too - the square's floor and fence (its gate in the east), the houses, the
        // tents, the mound with its low wall and its crown, the tower. Not the pilgrims (figures: he walks through them, as everywhere) and
        // not the small stones on the mound's sides
        for (const q of [P, T]) q.traverse((o) => { if (o.isMesh && !o.userData.walkNot) o.userData.walkFloor = true; });
        for (const q of [tentsP, tentsT, housesP, housesT, davidT, fence, tower]) q.traverse((o) => { if (o.isMesh) o.userData.walkBarrier = true; });   // (walls, never floors - WALK_BARRIER_483; the square's floor, the mound, its low wall and its crown are walked on)
        ML.parts = { P, T, tentsP, tentsT, housesP, housesT, davidT, fence, tower, pilgrims, gy };
        return ML.parts;
      };
      const applyGarden = () => { const L = ctx.layers, o = ML.garden !== "in"; if (L.kingGardenOut) L.kingGardenOut.visible = o; if (L.kingGardenIn) L.kingGardenIn.visible = !o; };   // KING_GARDEN_702
      const applyMillo = () => {
        FL.plaza.visible = ML.form === "plaza"; FL.tel.visible = ML.form === "tel"; FL.before.visible = ML.time === "before"; FL.after.visible = ML.time !== "before"; FL.hez.visible = ML.time === "hezekiah";
        FL.fortSep.visible = ML.fortress === "sep"; FL.fortRashi.visible = ML.fortress === "rashi";
        const CP = ML.cityParts;
        if (CP) {
          CP.breachFill.visible = ML.time !== "before"; CP.outer.visible = ML.time === "hezekiah"; CP.arkTent.visible = ML.time === "before";
          CP.fortG.visible = ML.fortress === "sep"; CP.towers.visible = ML.fortress === "rashi";
        }
        const Q = ML.parts; if (!Q || !Q.P) return;
        const pl = ML.form === "plaza", bf = ML.time === "before";
        Q.P.visible = pl; Q.T.visible = !pl;
        Q.tentsP.visible = bf; Q.tentsT.visible = false; Q.pilgrims.visible = bf && pl;
        Q.housesP.visible = Q.fence.visible = !bf; Q.housesT.visible = !bf; Q.tower.visible = !bf; Q.davidT.visible = bf;
      };
      // THE CITY: the ridge, the houses, the wall (its breach before Solomon; Hezekiah's second wall and the pool between the walls), the
      // fortress of Zion and its tower (the row "מצודת ציון"), the stairs down from the city (Nehemiah 3:15), David's house and the ark's tent
      // ---- THE CHANNEL from the spring to the Shiloach pool (the user's 189 a): "יען כי מאס העם הזה את מי השלח ההלכים לאט" (Isaiah 8:6,
      // 12:167) - an open channel built of stone, narrow and shallow, its water going slowly; on the drawn ground (the terrain's own grid, and
      // the city's ground when it is built), its water level going down all the way (0.6 in a hundred) to over the great pool's back wall;
      // where it meets the city's wall, a small opening in the wall. Its course and form - model choices.
      const triAt = (A, x0, z0, nx, nz, dx, dz, x, z) => { const fx = (x - x0) / dx, fz = (z - z0) / dz, ix = Math.max(0, Math.min(nx - 1, Math.floor(fx))), iy = Math.max(0, Math.min(nz - 1, Math.floor(fz))), u = fx - ix, v = fz - iy, W1 = nx + 1, ia = ix + W1 * iy, ib = ix + W1 * (iy + 1), ic = ix + 1 + W1 * (iy + 1), id = ix + 1 + W1 * iy; return u + v <= 1 ? A(ia) + u * (A(id) - A(ia)) + v * (A(ib) - A(ia)) : A(ic) + (1 - u) * (A(ib) - A(ic)) + (1 - v) * (A(id) - A(ic)); };
      let TERR;   // the terrain's mesh (20-mount.js: 5200 wide, its vertices in the world's coordinates)
      const terrI = (x, z) => {
        if (TERR === undefined) { TERR = null; try { ctx.root.traverse((o) => { if (!TERR && o.isMesh && o.geometry && o.geometry.parameters && o.geometry.parameters.width === 5200) TERR = o; }); } catch (_) {} }
        if (!TERR) return TH(x, z);
        const P = TERR.geometry.parameters, A = TERR.geometry.attributes.position;
        return triAt((i) => A.getY(i) + TERR.position.y, A.getX(0) + TERR.position.x, A.getZ(0) + TERR.position.z, P.widthSegments, P.heightSegments, P.width / P.widthSegments, P.height / P.heightSegments, x, z);
      };
      const cityH = (x, z) => { const G3 = ML.gridh; if (!G3) return -Infinity; return Math.max(triAt((i) => G3.a[i], G3.x0, G3.z0, G3.nx, G3.nz, G3.dx, G3.dz, x, z), triAt((i) => G3.b[i], G3.x0, G3.z0, G3.nx, G3.nz, G3.dx, G3.dz, x, z)); };
      const drawnH = (x, z) => Math.max(terrI(x, z), cityH(x, z));
      const CHP = { ds: 1.0, slope: 0.006, wIn: 0.8, wall: 0.34, free: 0.15, floor: 0.3 };
      const chProf = () => {
        const S1 = ctx.shared.shiloachSpring1, C1 = ctx.shared.shiloach1 && ctx.shared.shiloach1.channel;
        if (!S1 || !S1.kit || !S1.kit.pool || !C1 || !fnc(S1.Wl)) return null;
        const a = S1.Wl(C1.x, C1.z0), b = S1.Wl(C1.x, C1.z1), L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(2, Math.round(L / CHP.ds)), ux = (b[0] - a[0]) / L, uz = (b[1] - a[1]) / L, px = -uz, pz = ux;
        const pts = [], gmax = [], gmin = [];
        for (let i = 0; i <= n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, z = a[1] + (b[1] - a[1]) * i / n; let hi = -Infinity, lo = Infinity; for (const o of [-0.7, 0, 0.7]) { const xx = x + px * o, zz = z + pz * o; hi = Math.max(hi, drawnH(xx, zz)); lo = Math.min(lo, terrI(xx, zz)); } pts.push([x, z]); gmax.push(hi); gmin.push(lo); }
        const W = new Array(n + 1), rim = S1.kit.pool.rim;
        W[n] = Math.max(rim + CHP.floor + 0.04, gmax[n] - CHP.free);   // over the great pool's back wall
        for (let i = n - 1; i >= 0; i--) W[i] = Math.max(gmax[i] - CHP.free, W[i + 1] + CHP.slope * (L / n));   // down all the way; its edge not under the ground
        const lake = S1.kit.lake ? S1.kit.lake.y : S1.kit.basinY;
        return { a, b, L, n, ux, uz, px, pz, pts, gmax, gmin, W, rim, lake, yaw: -Math.atan2(uz, ux) };
      };
      let CHG = null;
      const buildChannel = () => {
        const P = chProf(); if (!P) return null;
        // CHANNEL_LIFE_R7 (issue #2 R7): the same profile - nothing rebuilt; another - the old group's geometries, instance buffers and its
        // private water material released (the shared stone material and the water's texture stay)
        const sig = [P.a[0], P.a[1], P.b[0], P.b[1], P.n].concat(P.W, P.gmin).map((v) => Math.round(v * 1000)).join(",");
        if (CHG && ML.chSig === sig) return ML.channel;
        ML.chSig = sig;
        if (CHG) { g.remove(CHG); CHG.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.isInstancedMesh && typeof o.dispose === "function") o.dispose(); }); if (ML.chWater) { ML.chWater.dispose(); ML.chWater = null; } }
        CHG = new Group(); CHG.name = "shiloachChannel1"; g.add(CHG);
        const st = [], wa = [], half = CHP.wIn / 2 + CHP.wall / 2;
        for (let i = 0; i < P.n; i++) {
          const [x0, z0] = P.pts[i], [x1, z1] = P.pts[i + 1], cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, Wm = (P.W[i] + P.W[i + 1]) / 2, len = P.L / P.n + 0.03;
          const bot = Math.min(Wm - CHP.floor - 0.15, Math.min(P.gmin[i], P.gmin[i + 1]) - 0.25), top = Wm + CHP.free;
          for (const sd of [-1, 1]) st.push([cx + P.px * sd * half, bot, cz + P.pz * sd * half, len, top - bot, CHP.wall, P.yaw]);   // its two stone sides
          st.push([cx, bot, cz, len, Wm - CHP.floor - bot, CHP.wIn + 0.02, P.yaw]);   // its stone bed
          wa.push([cx, Wm - 0.03, cz, len, 0.03, CHP.wIn, P.yaw]);   // the water
        }
        instBoxes(CHG, st, ML.chStone || (ML.chStone = new MeshStandardMaterial({ color: 0x8f7e62, roughness: 0.95 })), "shiloachChannelStone");   // a darker stone than the sand round it
        if (!ML.chTex) { const cv = document.createElement("canvas"); cv.width = 64; cv.height = 16; const c2 = cv.getContext("2d"); c2.fillStyle = "#3f86c8"; c2.fillRect(0, 0, 64, 16); for (let k = 0; k < 9; k++) { c2.fillStyle = "rgba(220,240,255," + (0.18 + 0.2 * Math.random()) + ")"; c2.fillRect(Math.random() * 64, Math.random() * 16, 10 + Math.random() * 16, 1.2); } ML.chTex = new CanvasTexture(cv); ML.chTex.wrapS = ML.chTex.wrapT = RepeatWrapping; }
        const wm = ML.chWater = tm_water(new MeshStandardMaterial({ color: 0x9fc4e2, map: ML.chTex, transparent: true, opacity: 0.86, roughness: 0.08, metalness: 0.05 }), { mode: "flow", flow: [P.ux * 0.45, P.uz * 0.45], scale: 0.35 });   // WATER_420: its ripples go with it, slowly
        const wim = instBoxes(CHG, wa, wm, "shiloachChannelWater"); wim.castShadow = false; wim.renderOrder = 2;
        CHG.traverse((o) => { if (o.isMesh) o.userData.noPick = true; if (o.isMesh && o.name === "shiloachChannelStone") o.userData.walkFloor = true; });   // WALK_CITY_483: its stone sides and bed (a kerb he steps over), not its water
        ML.channel = P;
        return P;
      };
      ctx.animated.push(() => { if (ML.chTex && CHG && CHG.visible) ML.chTex.offset.x -= 0.0016; });   // the water going slowly ("ההלכים לאט")
      const buildCity = tm_sliced("irDavid", /*@slices*/ function* () {   // CITY_ON_800: במנות (עד כאן בבת אחת - כשנייה שלמה)
        ML.city = true;
        const CG = new Group(); CG.name = "irDavidCity"; IR.add(CG);
        let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity; for (const [x, z] of POLY) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
        x0 -= 26; x1 += 26; z0 -= 26; z1 += 26;   // the slopes outside the wall
        // the ridge: a grid over the outline, its outside sunk under the ground
        let GRIDH = null;   // the drawn ground (the two meshes' heights): what stands on the city stands on this, not on ridgeH (the grid's 4-amot triangles smooth the terraces' steps)
        {
          const nx = Math.round((x1 - x0) / 4), nz = Math.round((z1 - z0) / 4), geo = new PlaneGeometry(x1 - x0, z1 - z0, nx, nz).rotateX(-Math.PI / 2), ps = geo.attributes.position;
          // two meshes on the one grid (vertex colours do not survive the plugin's shared shader patch): the city's ground, light, and under it
          // the slopes outside the wall, rock-brown - each sunk a little under the other where it is not its own
          const hts = new Float32Array(ps.count), ins = new Uint8Array(ps.count);
          for (let i = 0; i < ps.count; i++) { const x = ps.getX(i) + (x0 + x1) / 2, z = ps.getZ(i) + (z0 + z1) / 2; hts[i] = ridgeH(x, z); ins[i] = inPoly(x, z) ? 1 : 0; }
          const geoS = geo.clone(), psS = geoS.attributes.position;
          for (let i = 0; i < ps.count; i++) { ps.setY(i, ins[i] ? hts[i] : hts[i] - 0.6); psS.setY(i, ins[i] ? hts[i] - 0.25 : hts[i]); }
          GRIDH = { x0, z0, nx, nz, dx: (x1 - x0) / nx, dz: (z1 - z0) / nz, a: Float32Array.from({ length: ps.count }, (_, i) => ps.getY(i)), b: Float32Array.from({ length: ps.count }, (_, i) => psS.getY(i)) }; ML.gridh = GRIDH;
          geo.computeVertexNormals(); geoS.computeVertexNormals();
          const sm2 = new Mesh(geoS, (() => { const u = geoS.attributes.uv, q = geoS.attributes.position; for (let i = 0; i < q.count; i++) u.setXY(i, (q.getX(i) + (x0 + x1) / 2) * 3.1, (q.getZ(i) + (z0 + z1) / 2) * 3.1); const m = M2.ground ? M2.ground.clone() : new MeshStandardMaterial({ roughness: 1 }); m.color.setHex(0xb09870); return m; })()); sm2.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); sm2.receiveShadow = true; sm2.userData.noPick = true; sm2.name = "irDavidSlopes"; CG.add(sm2);
          // CITY_KIT_702: אדמה כבושה (מרקם הקרקע של ההר, במידת העולם) - עד כאן צבע חלק
          { const uv = geo.attributes.uv; for (let i = 0; i < ps.count; i++) uv.setXY(i, (ps.getX(i) + (x0 + x1) / 2) * 3.1, (ps.getZ(i) + (z0 + z1) / 2) * 3.1); uv.needsUpdate = true; }
          const gmat = M2.ground ? M2.ground.clone() : new MeshStandardMaterial({ roughness: 1 }); gmat.color.setHex(0xd8c39c);
          const rm = new Mesh(geo, gmat); rm.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); rm.receiveShadow = true; rm.userData.noPick = true; rm.name = "irDavidGround"; CG.add(rm);
          // WALK_CITY_483: the two grids are 13,000 triangles each, and every ray of the walker in the city went through all of them
          // (5 ms of his frame's 9, measured): the mount's own narrowing (tm_terrainRaycast, 10-core.js) - a ray visits only the cells under it
          if (typeof tm_terrainRaycast === "function") { tm_terrainRaycast(sm2, nx, nz); tm_terrainRaycast(rm, nx, nz); }
        }
        const meshH = (x, z) => {   // the drawn ground at (x, z): the triangles of the grid (PlaneGeometry: a b d / b c d), the higher of the two meshes
          const G3 = GRIDH, fx = (x - G3.x0) / G3.dx, fz = (z - G3.z0) / G3.dz, ix = Math.max(0, Math.min(G3.nx - 1, Math.floor(fx))), iy = Math.max(0, Math.min(G3.nz - 1, Math.floor(fz))), u = fx - ix, v = fz - iy, W1 = G3.nx + 1;
          const ia = ix + W1 * iy, ib = ix + W1 * (iy + 1), ic = ix + 1 + W1 * (iy + 1), id = ix + 1 + W1 * iy, tri = (A) => (u + v <= 1 ? A[ia] + u * (A[id] - A[ia]) + v * (A[ib] - A[ia]) : A[ic] + (1 - u) * (A[ib] - A[ic]) + (1 - v) * (A[id] - A[ic]));
          return Math.max(tri(G3.a), tri(G3.b));
        };
        ctx.shared.irGroundH = meshH;   // PEOPLE_700: לרשת של ההולכים בעיר (61-hakhel.js) - משבצת על הקרקע ולא על גג
        const footMin = (x, z, w, d, ry, nS) => { const c = Math.cos(ry || 0), n = Math.sin(ry || 0), N = nS || 5; let lo = Infinity, hi = -Infinity; for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) { const u = (a / (N - 1) - 0.5) * w, v = (b / (N - 1) - 0.5) * d, y = meshH(x + u * c + v * n, z - u * n + v * c); lo = Math.min(lo, y); hi = Math.max(hi, y); } return [lo, hi]; };
        const CHK = { houses: 0, fail: 0, worst: 0 };   // the check: no corner of a house over ground lower than its bottom by more than 0.05
        const check = (x, z, w, d, ry, base) => { const c = Math.cos(ry || 0), n = Math.sin(ry || 0); let bad = 0; for (const [u, v] of [[-w / 2, -d / 2], [w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2]]) { const gap = base - meshH(x + u * c + v * n, z - u * n + v * c); if (gap > 0.05) { bad = 1; CHK.worst = Math.max(CHK.worst, gap); } } CHK.houses++; CHK.fail += bad; };
        // the houses: in the city, clear of the Millo, the fortress, the stairs and David's house
        // IR_STREET_503 (יוני, 13.12.2026 23:51: ״בעיר דוד תעשה את זה יותר רחוב ולא סתם בתים״): רחוב ראשי מרוצף, רוחבו שש אמות, עולה מראש
        // המדרגות שליד השילוח צפונה במעלה הרכס אל בית דוד; לאורכו משני צדיו בתים שפתחיהם אליו; ולכל בית בעיר דלת אל הסמטה שלפניו
        // וחלונות קטנים. אין מקור למקום הרחוב, לרוחבו ולצורת הבתים - בחירת מודל
        const STREET = [[84, 893], [96, 862], [104, 832], [100, 808], [93, 799]], ST_HW = 3;
        const streetD = (x, z) => { let d = Infinity; for (let i = 0; i + 1 < STREET.length; i++) d = Math.min(d, segDist(x, z, STREET[i], STREET[i + 1])); return d; };
        ML.street = STREET;
        const FZ = ML.fort, clearBase = (x, z) => !(Math.abs(x - MILLO_C.x) < MILLO_C.w / 2 + 5 && Math.abs(z - MILLO_C.z) < MILLO_C.d / 2 + 5) && !(x > FZ.x0 - 6 && x < FZ.x1 + 6 && z > FZ.z0 - 6 && z < FZ.z1 + 6) && !(Math.abs(x - ML.davidAt[0]) < 14 && Math.abs(z - ML.davidAt[1]) < 12) && !(Math.abs(x - ML.davidAt[0] - 24) < 11.5 && Math.abs(z - ML.davidAt[1] - 2) < 9.5) && Math.hypot(x - POOL_AT[0], z - POOL_AT[1]) > 15 && !(Math.abs(x - GARDEN_C.x) < GARDEN_C.w / 2 + 4 && Math.abs(z - GARDEN_C.z) < GARDEN_C.d / 2 + 4) && Math.hypot(x - TOMBS_AT[0], z - TOMBS_AT[1]) > 10 && segDist(x, z, STAIR_C.a, STAIR_C.b) > 7;
        const clear = (x, z) => clearBase(x, z) && streetD(x, z) > 6.4;   // IR_STREET_503: the street's own houses are placed apart (below)
        let q = 5303; const rr = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
        // the houses on the terraces (the coordinator's note): rows along the heights - each terrace a lane on its lower side and a row of
        // houses of different sizes (one or two storeys, flat roofs of earth and plaster), here and there a small court, a gap for an alley
        // stone and plaster tones (limestone yellows and greys), roofs of earth and lime
        const WALLC = [0xe4d8bd, 0xccb07c, 0xb7b0a1, 0xd2b79c], ROOFC = [0x9c8664, 0xa89170, 0x8f7a5a, 0xb09a74, 0x947e5c, 0xbcab88];   // four stone tones: white, honey, grey, rose
        const hs = [], hsC = [], rf = [], rfC = [], courts = [], rw = [];
        const foot = (x, z, w, d, ry) => footMin(x, z, w, d, ry, 5);   // the drawn ground under the footprint (5 x 5 points, the corners among them)
        // no house into another: each footprint (an oriented rectangle) against those already placed near it (separating axes), 0.25 apart
        const OCC = new Map(), okey = (x, z) => Math.floor(x / 12) + "," + Math.floor(z / 12);
        const corners = (r) => { const c = Math.cos(r[4]), n = Math.sin(r[4]); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [r[0] + a * r[2] * c + b * r[3] * n, r[1] - a * r[2] * n + b * r[3] * c]); };
        const sep = (A, B) => { const ca = corners(A), cb = corners(B); for (const r of [A, B]) { const c = Math.cos(r[4]), n = Math.sin(r[4]); for (const [ax2, az2] of [[c, -n], [n, c]]) { let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity; for (const [x, z] of ca) { const d = x * ax2 + z * az2; a0 = Math.min(a0, d); a1 = Math.max(a1, d); } for (const [x, z] of cb) { const d = x * ax2 + z * az2; b0 = Math.min(b0, d); b1 = Math.max(b1, d); } if (a1 < b0 || b1 < a0) return true; } } return false; };
        const free = (cx, cz, w, dd, ry) => { const R = [cx, cz, w / 2 + 0.25, dd / 2 + 0.25, ry]; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const L3 = OCC.get((Math.floor(cx / 12) + i) + "," + (Math.floor(cz / 12) + j)); if (L3) for (const q of L3) if (!sep(R, q)) return false; } return true; };
        const take = (cx, cz, w, dd, ry) => { const k2 = okey(cx, cz); if (!OCC.has(k2)) OCC.set(k2, []); OCC.get(k2).push([cx, cz, w / 2, dd / 2, ry]); };
        let FRONT = 1;   // +1: the house's front at its local +z; -1: at its local -z (set by the caller: toward the lane or the street)
        // CITY_KIT_702 (יוני, 28.12.2026: ״תעדכן בעיר דוד את הבתים ככה, שיראו ככה, ולא קופסאות שימורים״): הבית עצמו - כותל, פתח, חלונות, מעקה וגג - מערכת הבתים
        // המשותפת (shared/frag/city-kit.js). המקומות, הרוחב והעומק נשארו כמו שהיו; הקומות גבוהות יותר (עד כאן שלוש אמות, והפתח נמוך מן האנשים). התיבות (hs) נשארות
        // כקירות של מצב ההליכה, עד ראש המעקה, ואינן מצוירות
        const house = (cx, cz, w, dd, ry) => {   // walls from under the lowest ground of the footprint (a foundation down the slope), one storey or two
          const [lo, hi] = foot(cx, cz, w, dd, ry), two = rr() < 0.3, rh = rr() * 0.4, ci = Math.floor(rr() * WALLC.length);
          rr();   // (הסדר של המספרים נשמר - כדי שהבתים יעמדו בדיוק במקומם)
          const c = Math.cos(ry), n = Math.sin(ry), at = (u, v) => [cx + u * c + v * n, cz - u * n + v * c];   // local (u along the front, v out of it) -> world
          const fv = FRONT * (dd / 2 + 0.05), du = (rr() - 0.5) * Math.max(0, w - 2.4);
          const [dx2, dz2] = at(du, fv + FRONT * 0.3), [g0, g1] = footMin(dx2, dz2, 1.9, 0.8, ry, 3), dw = Math.min(1.9, w - 1.35);
          // הסף: מעל כל הקרקע שבתוך החדר (הבית חלול, ונכנסים אליו - שלא תבלוט האדמה ברצפתו); ההפרש מן הרחוב - במעלות. במדרון תלול מדי (יותר מאמה ושליש) אין בית
          let hiIn = -Infinity; for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) { const [px, pz] = at((a / 5 - 0.5) * (w - 0.9), (b / 5 - 0.5) * (dd - 0.9)); hiIn = Math.max(hiIn, meshH(px, pz)); }
          const y = Math.max(g1 + 0.08, hiIn + 0.06), hh = (two ? 8.9 : 4.95) + rh, base = lo - 0.6, top = y + hh + tm_CITY.PAR;
          if (y - g0 > 1.36) return;
          hs.push([cx, base, cz, w, top - base, dd, ry]); hsC.push(0); check(cx, cz, w, dd, ry, base); rf.push(0); rfC.push(0);
          hs[hs.length - 1].rec = { x: cx, z: cz, ry: FRONT > 0 ? ry : ry + Math.PI, w, d: dd, y, base, h: hh, tone: ci + (hs.length % 3 ? 0 : 2), seed: hs.length * 31 + 7, door: { s: FRONT * du * Math.max(0, w - dw - 1.1) / Math.max(0.1, w - 2.4), w: dw, h: 4.0 }, step: y - g0, ali: !two && hs.length % 5 < 2 && w > 4.4 };
        };
        const CXM = (IR_C.W + IR_C.E) / 2, CZM = (IR_C.N + IR_C.tip[1]) / 2;
        // flights of steps between the terraces: up each rise, every 30-40 amot along it; their places taken before the houses, the retaining
        // wall open where they climb
        const tst = [], tGaps = [];
        for (let k = 0; k < GR.NT; k++) {
          const ring = inset(2 + (k + 0.7) * GR.RS + 0.2); tGaps.push([]);
          if (!ring) break;
          for (let i = 0; i < ring.length; i++) {
            const [ax, az] = ring[i], [bx, bz] = ring[(i + 1) % ring.length], Le = Math.hypot(bx - ax, bz - az), vx = (bx - ax) / Le, vz = (bz - az) / Le, ry = -Math.atan2(vz, vx);
            let nx3 = -vz, nz3 = vx; if (nx3 * (CXM - ax) + nz3 * (CZM - az) < 0) { nx3 = -nx3; nz3 = -nz3; }
            for (let sPos = 8 + rr() * 14; sPos < Le - 6; sPos += 30 + rr() * 12) {
              const x = ax + vx * sPos, z = az + vz * sPos;
              if (!inPoly(x, z) || !clear(x, z) || lowK(x, z) > 0.05) continue;
              const b0 = brow(x, z), sp = span(x, z), lo = b0 + sp * k / GR.NT, up = b0 + sp * (k + 1) / GR.NT, N4 = 4;
              for (let j = 0; j < N4; j++) { const o = -0.8 + (j + 0.5) * 1.05, sx = x + nx3 * o, sz = z + nz3 * o, top = lo + (up - lo) * (j + 1) / N4, [g0] = footMin(sx, sz, 2.4, 1.05, ry, 3); tst.push([sx, g0 - 0.3, sz, 2.4, top - (g0 - 0.3), 1.08, ry]); }
              for (const sd of [-1, 1]) { const cx3 = x + vx * sd * 1.45 + nx3 * 1.3, cz3 = z + vz * sd * 1.45 + nz3 * 1.3, [g0] = footMin(cx3, cz3, 0.5, 4.2, ry, 3); tst.push([cx3, g0 - 0.3, cz3, 0.5, up + 0.6 - (g0 - 0.3), 4.2, ry]); }   // its two low side walls
              take(x + nx3 * 1.3, z + nz3 * 1.3, 3.4, 4.6, ry); tGaps[k].push([i, sPos]);
            }
          }
        }
        // IR_STREET_503: the street's houses first - on both its sides, their fronts and doors to it, a gap now and then for a lane
        for (let i = 0; i + 1 < STREET.length; i++) {
          const [ax, az] = STREET[i], [bx, bz] = STREET[i + 1], Le = Math.hypot(bx - ax, bz - az), vx = (bx - ax) / Le, vz = (bz - az) / Le, ry = -Math.atan2(vz, vx);
          for (const sd of [-1, 1]) {
            const nx3 = -vz * sd, nz3 = vx * sd;   // out of the street, to this side
            FRONT = (Math.sin(ry) * nx3 + Math.cos(ry) * nz3) > 0 ? -1 : 1;   // the front toward the street
            let sPos = 1.5 + rr() * 1.5, run = 0;
            while (sPos < Le - 2) {
              const w = 5.6 + rr() * 2.8, dd = 5.6 + rr() * 1.4; if (sPos + w > Le - 1) break;   // CITY_KIT_702: בית שאפשר לגור בו (עד כאן 4.4-7 על 4-5.2; הבתים גבוהים עכשיו יותר, ונראו כמגדלים)
              const off = ST_HW + 0.35 + dd / 2, cx = ax + vx * (sPos + w / 2) + nx3 * off, cz = az + vz * (sPos + w / 2) + nz3 * off;
              sPos += w + 0.35 + rr() * 0.6; run++;
              if (run > 3 + rr() * 3) { sPos += 3; run = 0; }   // a lane between the houses
              if (!inPoly(cx, cz) || !clearBase(cx, cz) || lowK(cx, cz) > 0.2 || streetD(cx, cz) < ST_HW + dd / 2 + 0.2 || !free(cx, cz, w, dd, ry)) continue;
              take(cx, cz, w, dd, ry); house(cx, cz, w, dd, ry);
            }
          }
        }
        for (let k = 0; k < 12 && hs.length < IR_C.houses; k++) {
          const dk = 2 + k * GR.RS, ring = inset(dk + 4.6);   // the row on the terrace's level part, the lane below it (toward the wall)
          if (!ring) break;
          for (let i = 0; i < ring.length && hs.length < IR_C.houses; i++) {
            const [ax, az] = ring[i], [bx, bz] = ring[(i + 1) % ring.length], Le = Math.hypot(bx - ax, bz - az), vx = (bx - ax) / Le, vz = (bz - az) / Le, ry0 = -Math.atan2(vz, vx);
            let nx2 = -vz, nz2 = vx; if (nx2 * (CXM - ax) + nz2 * (CZM - az) < 0) { nx2 = -nx2; nz2 = -nz2; }   // inward (uphill)
            FRONT = (Math.sin(ry0) * nx2 + Math.cos(ry0) * nz2) > 0 ? -1 : 1;   // IR_STREET_503: the front downhill, to the lane below the row
            let sPos = 2.5 + rr() * 2, run = 0;
            while (sPos < Le - 3 && hs.length < IR_C.houses) {
              const yard = rr() < 0.16, w = yard ? 9.6 + rr() * 1.5 : 5.4 + rr() * 3.6, dd = yard ? 6.6 : 5.4 + rr() * 1.3;   // CITY_KIT_702
              if (sPos + w > Le - 2.5) break;
              const jit = (rr() - 0.5) * 1.2, cx = ax + vx * (sPos + w / 2) + nx2 * jit, cz = az + vz * (sPos + w / 2) + nz2 * jit, ry = ry0 + (rr() - 0.5) * 0.16;   // rows not quite straight
              sPos += w + 0.4 + rr() * 1.1; run++;
              if (run > 3 + rr() * 5) { sPos += 2.6 + rr() * 1.4; run = 0; }   // an alley across the rows (not lined up from row to row)
              if (!inPoly(cx, cz) || !clear(cx, cz) || lowK(cx, cz) > 0.2 || rr() < 0.07 || !free(cx, cz, w, dd, ry)) continue;
              take(cx, cz, w, dd, ry);
              if (yard) {   // a house with its yard: the house at the yard's back corner, a low wall round the rest, open to the lane
                const c = Math.cos(ry), n = Math.sin(ry), ux = c, uz = -n, sd = rr() < 0.5 ? -1 : 1, hw = 5.2 + rr() * 0.8, hd = 5.0;
                const hx2 = cx + ux * sd * (w / 2 - hw / 2) + nx2 * (dd / 2 - hd / 2), hz2 = cz + uz * sd * (w / 2 - hw / 2) + nz2 * (dd / 2 - hd / 2);
                house(hx2, hz2, hw, hd, ry);
                const [lo, hi] = foot(cx, cz, w, dd, ry), wh = hi - lo + 1.7;
                courts.push([cx + nx2 * (dd / 2 - 0.25), lo - 0.4, cz + nz2 * (dd / 2 - 0.25), w, wh, 0.45, ry]);   // the back wall (uphill)
                courts.push([cx - ux * sd * (w / 2 - 0.22), lo - 0.4, cz - uz * sd * (w / 2 - 0.22), 0.45, wh, dd, ry]);   // the far side
                continue;
              }
              house(cx, cz, w, dd, ry);
            }
          }
        }
        // the terraces' retaining walls: at the foot of each rise, from the lower terrace to a little over the upper (in pieces along the heights;
        // open where a flight of steps climbs)
        for (let k = 0; k < GR.NT; k++) {
          const ring = inset(2 + (k + 0.7) * GR.RS + 0.2);
          if (!ring) break;
          for (let i = 0; i < ring.length; i++) {
            const [ax, az] = ring[i], [bx, bz] = ring[(i + 1) % ring.length], Le = Math.hypot(bx - ax, bz - az), ry = -Math.atan2(bz - az, bx - ax);
            const gaps = (tGaps[k] || []).filter((q) => q[0] === i).map((q) => q[1]).sort((p1, p2) => p1 - p2), runs = []; let s0 = 0;
            for (const gq of gaps) { if (gq - 1.25 > s0) runs.push([s0, gq - 1.25]); s0 = gq + 1.25; } if (Le > s0) runs.push([s0, Le]);
            for (const [r0, r1] of runs) {
              const np = Math.max(1, Math.round((r1 - r0) / 12)), pl = (r1 - r0) / np;
              for (let j = 0; j < np; j++) {
                const u = (r0 + (j + 0.5) * pl) / Le, x = ax + (bx - ax) * u, z = az + (bz - az) * u;
                if (!inPoly(x, z) || !clear(x, z) || lowK(x, z) > 0.05) continue;
                const b0 = brow(x, z), sp = span(x, z), lo = b0 + sp * k / GR.NT, up = b0 + sp * (k + 1) / GR.NT;
                const [g0, g1] = footMin(x, z, pl + 0.05, 1.6, ry, 4); rw.push([x, Math.min(lo, g0) - 0.6, z, pl + 0.05, Math.max(up, g1) + 0.5 - (Math.min(lo, g0) - 0.6), 0.7, ry]);
              }
            }
          }
        }
        // GATES_483: the way in from each gate stays open - what was placed in it goes (after the placing, so that every other house,
        // yard, wall and flight of the city stands exactly where it stood): houses and their roofs, yards (both their walls), the
        // terraces' walls across it (the rise there is the ground's own slope), flights of steps (all six boxes of a flight)
        {
          const drop = (list, group, hit, mates) => { const keep = []; for (let k = 0; k < list.length; k += group) { let bad = false; for (let j = 0; j < group; j++) if (hit(list[k + j])) bad = true; keep.push(!bad); } const f = (L2, g2) => { const o = []; for (let k = 0; k < L2.length; k++) if (keep[Math.floor(k / g2)]) o.push(L2[k]); L2.length = 0; for (const v of o) L2.push(v); }; f(list, group); for (const [L2, g2] of mates || []) f(L2, g2); };
          const along = (b) => { const c = Math.cos(b[6] || 0), n = Math.sin(b[6] || 0), lz = b[5] > b[3], len = lz ? b[5] : b[3], ux = lz ? n : c, uz = lz ? c : -n; for (const u of [-0.5, -0.25, 0, 0.25, 0.5]) if (inGate(b[0] + ux * u * len, b[2] + uz * u * len, GATE.w / 2 + 0.8, -1, 17)) return true; return false; };   // (a long box: five points along its length)
          drop(hs, 1, (h) => inGate(h[0], h[2], GATE.w / 2 + 1.2 + Math.max(h[3], h[5]) / 2, -2, 17), [[hsC, 1], [rf, 1], [rfC, 1]]);
          drop(courts, 2, (b) => along(b));
          drop(rw, 1, (b) => along(b));
          { const crossS = (b) => { const c = Math.cos(b[6] || 0), n = Math.sin(b[6] || 0), lz = b[5] > b[3], len = lz ? b[5] : b[3], ux = lz ? n : c, uz = lz ? c : -n; for (let u = -0.5; u <= 0.5001; u += 0.125) if (streetD(b[0] + ux * u * len, b[2] + uz * u * len) < ST_HW + 0.4) return true; return false; };
            drop(rw, 1, crossS); drop(courts, 2, crossS); }   // IR_STREET_503: the street climbs through the terraces' rises on its own paving
          drop(tst, 6, (b) => inGate(b[0], b[2], GATE.w / 2 + 1.6, -1, 17));   // (GATES_484: the three margins as they were, round the wider gate)
        }
        // (WALK_CITY_483: a flight's four steps and its two low side walls in two meshes - the side walls are fences for the walker, the
        // steps are his way up: a flight is entered at its foot or its head, not over its side)
        if (tst.length) { instBoxes(CG, tst.filter((b, k) => k % 6 < 4), M2.stoneLight || M2.stone, "irDavidSteps"); instBoxes(CG, tst.filter((b, k) => k % 6 >= 4), M2.stoneLight || M2.stone, "irDavidStepSides"); }
        ML.stepFlights = tst.length / 6;
        const pts = hs;
        // CITY_KIT_702: הבתים שנראים, ואתם הקירות והרצפות שההולך פוגש בהם - חלולים, עם פתח
        { ML.cityKit = tm_city(CG, M2, hs.map((h) => h.rec), { name: "irDavidHouse", ground: meshH, camera: ctx.camera }); }
        ML.doorCount = hs.length;
        // IR_STREET_503: the street's paving - a ribbon on the drawn ground (each point 0.12 over it), its stones by the amah
        {
          const PTS = []; for (let i = 0; i + 1 < STREET.length; i++) { const [ax, az] = STREET[i], [bx, bz] = STREET[i + 1], Le = Math.hypot(bx - ax, bz - az), N = Math.ceil(Le / 1.5); for (let k = 0; k < N; k++) PTS.push([ax + (bx - ax) * k / N, az + (bz - az) * k / N]); }
          PTS.push(STREET[STREET.length - 1]);
          const pos = [], uv = [], idx = []; let along = 0;
          PTS.forEach(([x, z], k) => {
            const [px, pz] = PTS[Math.max(0, k - 1)], [qx, qz] = PTS[Math.min(PTS.length - 1, k + 1)], L = Math.hypot(qx - px, qz - pz) || 1, tx = (qx - px) / L, tz = (qz - pz) / L;
            if (k) along += Math.hypot(x - PTS[k - 1][0], z - PTS[k - 1][1]);
            for (const sd of [-1, 1]) { const ex = x - tz * sd * ST_HW, ez = z + tx * sd * ST_HW, y = Math.max(meshH(ex, ez), meshH(x, z)) + 0.12; pos.push(ex, y, ez); uv.push((sd + 1) * ST_HW / 2 / 3, along / 3); }
            if (k) { const a = (k - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
          });
          const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
          const pm = (M2.paveFine || M2.pave || M2.stoneLight || M2.stone).clone(); pm.side = DoubleSide;
          const street = new Mesh(g, pm); street.name = "irDavidStreet"; street.receiveShadow = true; street.userData.noPick = true; CG.add(street);
          // a few men on the street, at its sides
          try {
            const PPs = tm_people(ctx), pts = [];
            // CITY_KIT_702: נכנסים לבתים - ואיש אינו עומד לפני פתח (הוא קיר להולך)
            const DP = ML.cityKit ? ML.cityKit.doors.map((h) => { const c = Math.cos(h.ry), n = Math.sin(h.ry), v = h.d / 2 + 0.9; return [h.x + h.dr.s * c + v * n, h.z - h.dr.s * n + v * c]; }) : [], byDoor = (x, z) => DP.some(([a, b]) => Math.hypot(a - x, b - z) < 2.0);
            for (let k = 3; k < PTS.length - 2; k += 4) { const [x, z] = PTS[k], [qx, qz] = PTS[k + 1], L = Math.hypot(qx - x, qz - z) || 1, tx = (qx - x) / L, tz = (qz - z) / L, sd = k % 8 < 4 ? 1 : -1, ex = x - tz * sd * (ST_HW - 0.9), ez = z + tx * sd * (ST_HW - 0.9); if (byDoor(ex, ez)) continue; pts.push([ex, ez, Math.atan2(tx, tz) + (k % 3 ? 0 : Math.PI), Math.max(meshH(ex, ez), meshH(x, z)) + 0.12]); }
            const RBs = [0x5a4a36, 0x3e4a58, 0x6a5038, 0x46503a, 0x7a6a50];
            RBs.forEach((rb, ci) => { const my = pts.filter((p, k) => k % RBs.length === ci); if (my.length) PPs.crowd(CG, my, { y: my[0][3], s: 1.4, pose: "stand", kind: "worker", robe: rb, tone: (i) => (i + ci) % 4, name: "irDavidStreetMen" }); });
          } catch (e) { console.warn("[parallels] street people", e && e.message); }
          // WALKERS_503 (יוני, 14.12.2026: ״מטרתי שמי שיטייל שם במצב הליכה ירגיש כאילו הוא ממש הולך בירושלים״; ״תוסיף אנשים הולכים״): שמונה
          // אנשים שהולכים לאורך הרחוב, הלוך וחזור, כל אחד בצד שלו (״ימין״ ו״שמאל״ - 1.6 אמה מאמצעו), בקצב שלו. כל אחד - המון של דמות
          // אחת (tm_people) בקבוצה משלו, והקבוצה זזה; מתעדכנים רק כשהמבט קרוב לרחוב (ולא בזמן הדגמה). מספרם, בגדיהם וקצבם - בחירות מודל
          try {
            // STROLL_702: דמויות שלמות, זרועותיהן לצדי הגוף ומתנדנדות עם הצעד (עד כאן גוש אחד קפוא, וידיו מושטות לפנים); ומפנות מקום למי שהולך במצב הליכה
            const RBw = [0x5a4a36, 0x3e4a58, 0x6a5038, 0x46503a, 0x7a6a50, 0x4a3e34, 0x384048, 0x5c5040], cxS = STREET.reduce((q, p) => q + p[0], 0) / STREET.length, czS = STREET.reduce((q, p) => q + p[1], 0) / STREET.length;
            tm_cityWalkers(ctx, { kit: tm_figKit(ctx, ark_kit(), CG), G: CG, pts: STREET, y: (x, z) => meshH(x, z) + 0.12, n: 8, lanes: [1.6, 0.9, 1.9], robes: RBw, center: [cxS, czS], name: "irDavidWalker" });
          } catch (e) { console.warn("[parallels] street walkers", e && e.message); }
        }
        if (courts.length) instBoxes(CG, courts, M2.stoneLight || M2.stone, "irDavidCourts");
        if (rw.length) instBoxes(CG, rw, M2.stone, "irDavidTerraces");
        ML.terraceCount = rw.length; ML.courtCount = courts.length / 2; ML.chk = CHK;
        ML.cityCount = pts.length;
        // the wall round the city (stone, 9 high on the outline); before Solomon a breach by the Millo (the user: "פרצה בחומה"; Rashi I Kings
        // 11:27 "שהיה הפרץ אחורי המלוא"); Hezekiah - another wall outside it by the Millo, and the pool between the two walls
        const WH = 9, WT = 2.6, wallM = M2.stone, segs = [], breach = { x: MILLO_C.x - MILLO_C.w / 2, z0: MILLO_C.z - 4, z1: MILLO_C.z + 4 };
        const wallG = new Group(), breachFill = new Group(), outer = new Group(), towers = new Group(); CG.add(wallG, breachFill, outer, towers);
        // a stretch of wall from its foot (the ground at the outline) to WH over the highest ground just inside it (the city stands behind it)
        const cxm = (IR_C.W + IR_C.E) / 2, czm = (IR_C.N + IR_C.tip[1]) / 2;
        const seg = (parent, ax, az, bx, bz, h, t, out, ybOver) => {
          const L = Math.hypot(bx - ax, bz - az); let nx = -(bz - az) / L, nz = (bx - ax) / L; if (nx * (cxm - (ax + bx) / 2) + nz * (czm - (az + bz) / 2) < 0) { nx = -nx; nz = -nz; }
          const g0 = Math.min(TH(ax, az), TH(bx, bz), TH((ax + bx) / 2, (az + bz) / 2));
          let hi = -Infinity;
          for (const u of [0, 0.15, 0.3, 0.5, 0.7, 0.85, 1]) { const x = ax + (bx - ax) * u, z = az + (bz - az) * u; hi = Math.max(hi, out ? groundAt(x, z) : ridgeH(x + nx * 1.6, z + nz * 1.6)); }   // on the brow: the plateau just inside
          const yb = ybOver != null ? ybOver : g0 - 1.5, top = hi + (out ? h : 6.5);
          const m = H2.box(parent, L + t * 0.6, top - yb, t, wallM, (ax + bx) / 2, yb, (az + bz) / 2); m.rotation.y = -Math.atan2(bz - az, bx - ax); m.userData.wallTop = top; return m;
        };
        for (let i = 0; i < POLY.length; i++) {
          const [ax, az] = POLY[i], [bx, bz] = POLY[(i + 1) % POLY.length];
          // the west wall's first stretch carries the breach: cut it into two, the breach's stone apart (shown after Solomon)
          if (i === POLY.length - 1) {   // from [W-12, N+L/4] back to [W, N]: the Millo's side
            const zA = Math.min(az, bz), zB = Math.max(az, bz), xAt = (z) => ax + (bx - ax) * (z - az) / (bz - az);
            seg(wallG, xAt(zA), zA, xAt(breach.z0), breach.z0, WH, WT); seg(wallG, xAt(breach.z1), breach.z1, xAt(zB), zB, WH, WT);
            seg(breachFill, xAt(breach.z0), breach.z0, xAt(breach.z1), breach.z1, WH, WT);
            ML.breachAt = [xAt((breach.z0 + breach.z1) / 2), (breach.z0 + breach.z1) / 2];
            segs.push([ax, az, bx, bz]); continue;
          }
          // the stretch's cuts: the channel's opening (CHANNEL_189: where the channel crosses this stretch, the wall in two, and over the
          // opening the wall from a little above the channel's edge) and the gates (GATES_483: the wall ends inside each gate's piers);
          // the wall is built between them
          const ex = bx - ax, ez = bz - az, Le = Math.hypot(ex, ez), cuts = [];
          const CP = chProf();
          if (CP) {
            const dx2 = CP.b[0] - CP.a[0], dz2 = CP.b[1] - CP.a[1], den = ex * dz2 - ez * dx2;
            if (Math.abs(den) > 1e-6) {
              const sE = ((CP.a[0] - ax) * dz2 - (CP.a[1] - az) * dx2) / den, tC = ((CP.a[0] - ax) * ez - (CP.a[1] - az) * ex) / den;
              if (sE > 0.05 && sE < 0.95 && tC > 0 && tC < 1) {
                const sinA = Math.abs(ex * dz2 - ez * dx2) / (Le * Math.hypot(dx2, dz2)), cosA = Math.sqrt(Math.max(0, 1 - sinA * sinA)), half = ((CHP.wIn + 2 * CHP.wall) / sinA + WT * cosA / Math.max(0.2, sinA)) / 2 + 0.3, g2 = (half + WT * 0.3) / Le, i2 = Math.round(tC * CP.n), topC = CP.W[i2] + CHP.free;
                // (the opening: the channel's width across the wall's slant, and its thickness; over it the wall, from a little above the channel)
                cuts.push({ s0: sE - g2, s1: sE + g2, over: [sE - half / Le, sE + half / Le, topC + 0.8] });
                ML.chOpening = [ax + ex * sE, az + ez * sE, topC + 0.8];
              }
            }
          }
          for (const G of GATES) if (G.i === i) { const hw = (GATE.w / 2 + GATE.pier / 2 + WT * 0.3) / Le; cuts.push({ s0: G.u - hw, s1: G.u + hw, gate: G }); }
          cuts.sort((c1, c2) => c1.s0 - c2.s0);
          const ends = [0].concat(...cuts.map((c) => [c.s0, c.s1]), [1]), tops = [];
          for (let k = 0; k < ends.length; k += 2) { const sa = ends[k], sb = ends[k + 1]; tops.push(sb > sa + 1e-3 ? seg(wallG, ax + ex * sa, az + ez * sa, ax + ex * sb, az + ez * sb, WH, WT).userData.wallTop : -Infinity); }
          cuts.forEach((c, k) => {
            if (c.over) seg(wallG, ax + ex * c.over[0], az + ez * c.over[0], ax + ex * c.over[1], az + ez * c.over[1], WH, WT, false, c.over[2]);
            if (c.gate) c.gate.top = Math.max(tops[k], tops[k + 1]);   // (the wall's top on the gate's two sides)
          });
          segs.push([ax, az, bx, bz]);
        }
        // GATES_483: each gate - a threshold level with the highest ground of its passage, two piers that the wall ends in, the wall
        // carried over the opening (GATE.h over the threshold) and raised a little over the wall's own top, two wooden leaves standing
        // open into the city, and steps of half an amah down from the threshold where the ground falls from it, outside or inside.
        // The leaves are not the walker's (userData.walkNot): the gate is open.
        const gatesG = new Group(); CG.add(gatesG);
        {
          const woodM = M2.cedar || new MeshStandardMaterial({ color: 0x6a4a2c, roughness: 0.8 }), ironM = new MeshStandardMaterial({ color: 0x3d3a38, roughness: 0.55, metalness: 0.55 }), D = WT + 0.8, gnd = (x, z) => Math.max(meshH(x, z), TH(x, z));
          for (const G of GATES) {
            const ry = -Math.atan2(G.dz, G.dx), P = (a, b) => [G.x + G.dx * a + G.nx * b, G.z + G.dz * a + G.nz * b];
            const put = (w, h, d, mat, a, b, y) => { const [x, z] = P(a, b), m = H2.box(gatesG, w, h, d, mat, x, y, z); m.rotation.y = ry; return m; };
            let lo = Infinity, hi = -Infinity;
            for (const a of [-GATE.w / 2, 0, GATE.w / 2]) for (const b of [-D / 2, -D / 4, 0, D / 4, D / 2]) { const [x, z] = P(a, b), y = gnd(x, z); lo = Math.min(lo, y); hi = Math.max(hi, y); }
            const sill = hi + 0.06, [ix, iz] = P(0, 1.6), top = Math.max((Number.isFinite(G.top) ? G.top : gyAt(ix, iz) + 6.5) + GATE.over, sill + GATE.h + 1.2);   // (GATES_484: never less than 1.2 of wall over the opening)
            G.sill = sill; G.topY = top;
            put(GATE.w + 0.2, sill - (lo - 0.8), D, stoneM, 0, 0, lo - 0.8).userData.walkTread = true;   // the threshold
            for (const sd of [-1, 1]) { const a = sd * (GATE.w / 2 + GATE.pier / 2), [x, z] = P(a, 0), yb = Math.min(TH(x, z), lo) - 1.5; put(GATE.pier, top - yb, D, wallM, a, 0, yb); }   // the piers
            put(GATE.w + 0.2, top - (sill + GATE.h), D, wallM, 0, 0, sill + GATE.h);   // over the opening
            for (const sd of [-1, 1]) { const lw = GATE.w / 2 - 0.15, lf = tm_plankLeaf(lw, GATE.h - 0.2, woodM, ironM), [x, z] = P(sd * (GATE.w / 2 - 0.13), D / 2 + lw / 2); lf.position.set(x, sill + 0.03, z); lf.rotation.y = ry + (sd > 0 ? Math.PI : 0); gatesG.add(lf); }   // PLANK_702: קרשים, בריחים, מסמרים וטבעת (עד כאן - לוח חלק)   // the leaves, open
            for (const side of [-1, 1]) for (let k = 1; k <= 14; k++) {   // the steps: outside (-1) and inside (1)
              const b = side * (D / 2 + (k - 0.5) * 1.0), g = Math.min(gnd(...P(-GATE.w / 2, b)), gnd(...P(0, b)), gnd(...P(GATE.w / 2, b))), yt = sill - 0.5 * k;
              if (yt <= g + 0.25) break;
              put(GATE.w, yt - (g - 0.8), 1.02, stoneM, 0, b, g - 0.8).userData.walkTread = true;
            }
          }
          // WALL2_484 (the user, 5.12.2026 19:10, on the one wall drawn by the gate "between the two walls": "יש לזה מקור"; shown the
          // sources, 19:15, decision 116: "כן"): A SECOND WALL BY THAT GATE. Read in his library: Metzudat David on II Kings 25:4
          // (3335:1467) "בדרך השער העומד בין שתי החומות אשר אצל גן המלך"; the Ralbag (3644:742) "שיצאו דרך שהיה בין שתי חומות כדי
          // שלא יראום כשדים ולא ירגישו בהם"; Chomat Anakh (3298:388) "דרך השער שהיה בין שתי החומות"; the Malbim (3379:759) "כי ירושלים
          // היתה מוקפת ג' חומות"; and on the same words in Isaiah 22:11 Rashi (3686:1417) "החומות כפולות: חיל וחומה". (Rashi on II Kings
          // 25:4, 3680:826, reads otherwise: a cave from the king's house to the plains of Jericho.) So: a stretch of an outer wall,
          // lower than the city's wall, outside it and along it by the gate - the gate opens into the way between the two, and one goes
          // out along that way, unseen from outside. NO SOURCE says where the second wall ran, how far from the first, how high or how
          // long - all MODEL CHOICES (W2): 12 amot out (middle to middle), its top 7 over the gate's threshold (the city's wall: about
          // 11.5), 2.2 thick, from 8 amot west of the gate's middle (short of the channel to the spring) to 44 east of it, toward the
          // city's tip; its two ends open (a stretch of a longer wall, as Hezekiah's other wall is drawn by the Millo alone).
          // SHOWN ONLY "בימי חזקיהו" (the user, 21:05, decision 130 c: "רק בימי חזקיהו"): in the group `outer`, with Hezekiah's other
          // wall by the Millo ("ולחוצה החומה אחרת", II Chr 32:5; the row's option "בימי חזקיהו — חומה כפולה") - at first it was shown
          // with the gate in every time. A wall for the walker while shown (WALK_CITY_483, at the build's end; a hidden mesh is none).
          {
            const G = GATES.find((q) => q.id === "bein"), W2 = { off: 12, a0: 8, a1: -44, h: 7, t: 2.2 };
            if (G && Number.isFinite(G.sill)) {
              const P = (a, b) => [G.x + G.dx * a + G.nx * b, G.z + G.dz * a + G.nz * b], [x0, z0] = P(W2.a0, -W2.off), [x1, z1] = P(W2.a1, -W2.off);
              let lo = Infinity;
              for (let k = 0; k <= 8; k++) { const x = x0 + (x1 - x0) * k / 8, z = z0 + (z1 - z0) * k / 8; lo = Math.min(lo, TH(x, z), gnd(x, z)); }
              const yb = lo - 1.5, top = G.sill + W2.h;
              const m = H2.box(outer, Math.hypot(x1 - x0, z1 - z0), top - yb, W2.t, wallM, (x0 + x1) / 2, yb, (z0 + z1) / 2);
              m.rotation.y = -Math.atan2(z1 - z0, x1 - x0);
              m.name = "irDavidWall2";
              m.userData.wallTop = top;
              G.wall2 = { a: [x0, z0], b: [x1, z1], top, off: W2.off, t: W2.t };
            }
          }
        }
        // Hezekiah: "ולחוצה החומה אחרת ויחזק את־המלוא עיר דויד" (II Chr 32:5); "ומקוה עשיתם בין החמתים" (Isaiah 22:11) - by the Millo
        // (Metzudat David there, 3318:1617, "וחיזק פרצות המלוא שהיתה בעיר דוד"); the other wall 14 amot out, along the west side; the pool between
        {
          const off = 14, [ax, az] = POLY[POLY.length - 1], [bx, bz] = POLY[0], [cx2, cz2] = POLY[POLY.length - 2];
          seg(outer, ax - off, az, bx - off, bz - 8, WH - 1, WT, true); seg(outer, cx2 - off, cz2, ax - off, az, WH - 1, WT, true);
          seg(outer, bx - off, bz - 8, bx + 30, bz - 8, WH - 1, WT, true);
          const pz = MILLO_C.z + 14, px = ax + (bx - ax) * (pz - az) / (bz - az) - off / 2;   // midway between the two walls
          const pool = new Mesh(new BoxGeometry(8, 0.3, 22), tm_water(new MeshStandardMaterial({ color: 0x2f6a9a, roughness: 0.15, metalness: 0.1 }), { scale: 1.4 }));   // WATER_420 (a little deeper: the sky is drawn in it now)
          // CITY_BUILD_482 (the user, 2.12.2026 23:59: "עיר דוד במצב הליכה מציג את הבתים באוויר"): the WATER_420 note above was put (4.2.0) in the
          // middle of this line, and everything after it on the line became part of the note - "const pgy = ..." and the pool's placing. So
          // the next line threw "pgy is not defined", and the city's build stopped here, every time, since 4.2.0: no pool, none of what is
          // built after it (the tower, the tombs, David's house, the tent), no ML.cityParts (the rows of the opinions could not show or
          // hide the city's parts), no channel - and no userData.walkFloor on the ground (WALK_CITY_N7, at the end of the build), so in
          // walk mode the walker stood on the mount's rock, ten amot under the city's ground, and saw the houses from below, in the air.
          // POOL_ALIGN_503 (הערות יוני 12.2026, 53: ״המקוה נכנס קצת בחומה״): המקוה מסובב לכיוון החומות (עד כאן עמד לאורך ציר z, והחומות
          // נטויות, וקצותיו נכנסו בהן), ורוחבו שמונה (היה תשע)
          const pgy = Math.max(groundAt(px - 5, pz), groundAt(px + 5, pz), groundAt(px, pz));
          const PGp = new Group(); PGp.position.set(px, 0, pz); PGp.rotation.y = Math.atan2(bx - ax, bz - az); outer.add(PGp);
          // POOL_702 (סריקת ״מה עוד גס״: ״מלבן כחול שטוח... בלי שפה ובלי עומק״): המים נמוכים מן השפה, ובקצה הצפוני מעלות שיורדות אליהם; ועל הקירות - אבני כיסוי. המידות והמקום - כמו שהיו
          pool.position.set(0, pgy - 0.22, 0); pool.userData.noPick = true; pool.userData.walkNot = true; PGp.add(pool);
          for (const [dx, dz, lx, lz] of [[-4.5, 0, 0.8, 23.6], [4.5, 0, 0.8, 23.6], [0, -11.4, 9.8, 0.8], [0, 11.4, 9.8, 0.8]]) H2.box(PGp, lx, 4.2, lz, M2.stoneLight || M2.stone, dx, pgy - 3.6, dz);
          { const cap = tm_vkBox(1.86, 1.1, 0.05, [[0.05, 0], [0, 0.04], [0, 0.16], [0.07, 0.24]], { top: true, bot: true, k: 2 }), L = []; for (let i = 0; i < 12; i++) for (const s of [-1, 1]) L.push([s * 4.5, (i - 5.5) * 1.88 + (i % 2 ? 0.03 : -0.02), Math.PI / 2 + 0.012 * (i % 3 - 1)]); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) L.push([(i - 2.5) * 1.72, s * 11.4, 0.01 * (i % 3 - 1)]);
            const im = new InstancedMesh(cap, M2.stoneLight || M2.stone, L.length), m = new Matrix4(), q = new Quaternion(), e = new Euler(), one = new Vector3(0.985, 1, 1), v = new Vector3(); L.forEach(([x, z, r], i) => im.setMatrixAt(i, m.compose(v.set(x, pgy + 0.58, z), q.setFromEuler(e.set(0, r, 0)), one))); im.castShadow = im.receiveShadow = true; im.name = "hezekiahPoolCap"; PGp.add(im);
            const S = []; for (let i = 0; i < 5; i++) S.push(tm_vkBox(7.9, 0.62, 0.03, [[0.02, 0], [0.02, 3.55 - i * 0.42 - 0.12], [0, 3.55 - i * 0.42 - 0.08], [0, 3.55 - i * 0.42 - 0.02], [0.02, 3.55 - i * 0.42]], { top: true }).translate(0, pgy - 3.25, 10.7 - i * 0.6)); const sm = new Mesh(tm_mgN ? tm_mgN(S) : tm_mgI(S), M2.stoneSmooth || M2.stone); sm.castShadow = sm.receiveShadow = true; sm.name = "hezekiahPoolSteps"; PGp.add(sm); }
          ML.poolAt = [px, pz];
        }
        // towers on the wall (in Rashi's reading - the whole city a fortress, Rashi II Sam 5:6 "מצודת ציון נקראה יבוס")
        const tl = []; for (const [ax, az, bx, bz] of segs) for (const u of [0, 0.5]) { const x = ax + (bx - ax) * u, z = az + (bz - az) * u; const L2 = Math.hypot(cxm - x, czm - z) || 1, hiT = Math.max(ridgeH(x + (cxm - x) / L2 * 1.6, z + (czm - z) / L2 * 1.6), ridgeH(x + (cxm - x) / L2 * 4, z + (czm - z) / L2 * 4)); tl.push([x, TH(x, z) - 2, z, 6.5, hiT + 6.5 + 4 - (TH(x, z) - 2), 6.5, -Math.atan2(bz - az, bx - ax)]); }
        instBoxes(towers, tl, wallM, "irDavidTowers");
        // the fortress of Zion (the default reading - Metzudat David II Sam 5:7, 3329:252 "שם מבצר חזק, סמוך למקום יבוס"; Abarbanel 3577:125;
        // the Malbim 3390:198): a walled fort in the city's upper part, its gate to the south; its tower - "מגדל דוד, הוא מצודת ציון" (Rashi Song
        // 4:4, 3659:208), high, seen from afar (Metzudat David 3316:122), shields hung on its walls ("לתלות המגינים על כתלי המגדל", 3316:123)
        const fortG = new Group(); CG.add(fortG);
        { const F = ML.fort, FH = 15, FT2 = 3, fy = padOf("fort").y - 3, w = F.x1 - F.x0, d = F.z1 - F.z0, gw = 6;
          H2.box(fortG, w, FH, FT2, wallM, (F.x0 + F.x1) / 2, fy, F.z0 + FT2 / 2);
          H2.box(fortG, FT2, FH, d, wallM, F.x0 + FT2 / 2, fy, (F.z0 + F.z1) / 2); H2.box(fortG, FT2, FH, d, wallM, F.x1 - FT2 / 2, fy, (F.z0 + F.z1) / 2);
          for (const sd of [-1, 1]) H2.box(fortG, (w - gw) / 2, FH, FT2, wallM, (F.x0 + F.x1) / 2 + sd * (gw / 2 + (w - gw) / 4), fy, F.z1 - FT2 / 2);
          for (const [cx3, cz3] of [[F.x0, F.z0], [F.x1, F.z0], [F.x0, F.z1], [F.x1, F.z1]]) H2.box(fortG, 7, FH + 5, 7, wallM, cx3, fy, cz3);
          // FORT_702 (יוני, 28.12.2026, 11:05: ״אני רוצה עוד!״): בתים של אנשי המצודה לאורך הכתלים מבפנים, פתחיהם אל החצר ונכנסים אליהם, ובור מים באמצע. עד כאן - חצר ריקה בין ארבעה כתלים. הכול - בחירת מודל
          const py = fy + 3, FR = [], add = (x, z, ry, w, i) => FR.push({ x, z, ry, w, d: 7, y: py + 0.17, base: py - 1.2, h: i % 3 === 1 ? 8.7 : 5.0 + (i % 2) * 0.35, seed: 700 + i * 13, door: { s: (i % 3 - 1) * 1.5, w: 1.9, h: 4.0 }, step: 0.17, ali: i % 4 === 2 });
          for (let i = 0; i < 6; i++) add(F.x0 + 9.2 + i * 8.25, F.z0 + FT2 + 3.55, 0, 8.2, i); for (let i = 0; i < 4; i++) add(F.x0 + FT2 + 3.55, F.z0 + 19 + i * 8.55, Math.PI / 2, 8.5, 7 + i); for (let i = 0; i < 4; i++) add(F.x1 - FT2 - 3.55, F.z0 + 20 + i * 8.55, -Math.PI / 2, 8.5, 12 + i);
          ML.fortKit = tm_city(fortG, M2, FR, { name: "fortHouse", ground: () => py, camera: ctx.camera });
          { const cx = (F.x0 + F.x1) / 2, cz = (F.z0 + F.z1) / 2 + 2, W = new Group(); W.position.set(cx, py, cz); fortG.add(W); const curb = new Mesh(new LatheGeometry([[1.25, -0.3], [1.75, -0.3], [1.78, 0.0], [1.68, 0.95], [1.72, 1.08], [1.3, 1.08], [1.25, 0.9], [1.25, -0.3]].map(([a, b]) => new Vector2(a, b)), 28), M2.stoneLight || M2.stone); curb.castShadow = curb.receiveShadow = true; W.add(curb);
            const wt = new Mesh(new CircleGeometry(1.26, 28).rotateX(-Math.PI / 2), tm_water(new MeshStandardMaterial({ color: 0x24404a, roughness: 0.1 }), { mode: "still", scale: 0.6 })); wt.position.y = 0.35; W.add(wt); const wd = M2.cedar || M2.stone; for (const x of [-1.95, 1.95]) { const p = new Mesh(new CylinderGeometry(0.11, 0.13, 4.2, 9).translate(0, 2.1, 0), wd); p.position.x = x; p.castShadow = true; W.add(p); } const br = new Mesh(new CylinderGeometry(0.12, 0.12, 4.3, 10).rotateZ(Math.PI / 2), wd); br.position.y = 3.95; br.castShadow = true; W.add(br);
            const rp = new Mesh(new CylinderGeometry(0.022, 0.022, 2.1, 6), new MeshStandardMaterial({ color: 0xb8a37a, roughness: 1 })); rp.position.y = 2.95; W.add(rp); const bk = new Mesh(new LatheGeometry(tm_vkCurve([[0.001, 0], [0.2, 0], [0.27, 0.42], [0.24, 0.42], [0.18, 0.05], [0.001, 0.05]]).map(([a, b]) => new Vector2(a, b)), 26), wd); bk.position.y = 1.48; bk.castShadow = true; W.add(bk); W.traverse((o) => { if (o.isMesh && o !== curb) o.userData.walkNot = true; }); } }
        const towerG = new Group(); CG.add(towerG);
        { const [tx, tz] = ML.towerAt, ty = ridgeH(tx, tz) - 1, TS = 11, TH = 36;
          H2.box(towerG, TS, TH, TS, M2.stoneLight || M2.stone, tx, ty, tz);
          for (const [dx, dz] of [[-4, -4], [-4, 0], [-4, 4], [0, -4], [0, 4], [4, -4], [4, 0], [4, 4]]) H2.box(towerG, 1.6, 1.6, 1.6, M2.stoneLight || M2.stone, tx + dx, ty + TH, tz + dz);
          // SHIELD_702 (יוני, 28.12.2026, 11:05: ״אני רוצה עוד!״): מגינים של ממש - גוף קמור מצופה עור, שפה, טבור ומסמרים של נחושת (rock-kit.js tm_shield); עד כאן עיגולים שטוחים
          const SG = tm_shield(), sh = new InstancedMesh(SG.body, new MeshStandardMaterial({ color: 0xffffff, roughness: 0.72 }), 4 * 3 * 5), sh2 = new InstancedMesh(SG.metal, new MeshStandardMaterial({ color: 0x9c7440, roughness: 0.46, metalness: 0.72 }), 4 * 3 * 5), m4 = new Matrix4(), qq = new Quaternion(), e = new Euler(), v = new Vector3(), one = new Vector3(1.02, 1.02, 1.02), SC = [0x7a4428, 0x8a2c1e, 0x5b3620, 0x9a6a34, 0x6d2a22], cl = new Color();
          let n = 0; for (let f = 0; f < 4; f++) for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { const a = f * Math.PI / 2, u = (c - 2) * 2.0, y = ty + TH - 6 - r * 3.4; v.set(tx + Math.sin(a) * (TS / 2 + 0.03) + Math.cos(a) * u, y, tz + Math.cos(a) * (TS / 2 + 0.03) - Math.sin(a) * u); qq.setFromEuler(e.set(0, a, 0)); m4.compose(v, qq, one); sh.setMatrixAt(n, m4); sh2.setMatrixAt(n, m4); sh.setColorAt(n, cl.setHex(SC[(f * 7 + r * 3 + c * 2) % 5])); n++; }
          // SHIELD_SW_702 (יוני, 28.12.2026, 17:10: ״הוסף מתג וכרטיס למגינים״): המגינים בקבוצה משלהם - features.towerShields; דלוקים מראש
          const shG = new Group(); shG.name = "towerShields"; shG.visible = ML.shields !== false; towerG.add(shG); ML.shieldG = shG; ML.shieldAt = [tx, ty + TH - 9, tz];
          sh2.castShadow = true; sh2.userData.noPick = sh2.userData.walkNot = true; shG.add(sh2);
          sh.castShadow = true; sh.userData.noPick = true; sh.userData.walkNot = true; shG.add(sh); }
        // the stairs down from the city to the pool of the Shiloach (Nehemiah 3:15 "ועד־המעלות היורדות מעיר דויד", after "חומת ברכת השלח
        // לגן־המלך"; the Ralbag there, 3635:56 "הנה מציון שהיא עיר דוד היו יורדות מעלות עד חומת ירושלים") - between two low parapets
        const stairG = new Group(); CG.add(stairG);
        { const [ax, az] = STAIR_C.a, [bx, bz] = STAIR_C.b, L = Math.hypot(bx - ax, bz - az), n = Math.round(L / 1.2), ry = -Math.atan2(bz - az, bx - ax) + Math.PI / 2, px = -(bz - az) / L, pz = (bx - ax) / L, sl = [];
          const rl = [];   // (WALK_CITY_483: the two parapets apart from the treads - fences for the walker; the stairs are entered at their head or their foot)
          for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = ax + (bx - ax) * u, z = az + (bz - az) * u, y = meshH(x, z), [g0] = footMin(x, z, 7.6, L / n, ry, 3); sl.push([x, g0 - 0.4, z, 6, y + 0.5 - (g0 - 0.4), L / n + 0.05, ry]); for (const sd of [-1, 1]) { const [p0] = footMin(x + px * sd * 3.4, z + pz * sd * 3.4, 0.8, L / n, ry, 3); rl.push([x + px * sd * 3.4, p0 - 0.4, z + pz * sd * 3.4, 0.8, y + 1.4 - (p0 - 0.4), L / n + 0.05, ry]); } }
          instBoxes(stairG, sl, M2.stoneLight || M2.stone, "irDavidStairs"); instBoxes(stairG, rl, M2.stoneLight || M2.stone, "irDavidStairsRail"); }
        // the king's garden by the pool (decision 161): walled, a court of the king's own within the city - a few trees and bushes, no orchard
        // ("ברכת השלח לגן־המלך", Nehemiah 3:15; the Malbim 3370:85 "והגן והברכה היו תוך חומת העיר")
        const gardenG = new Group(); gardenG.name = "kingGardenIn"; CG.add(gardenG); ctx.layers.kingGardenIn = gardenG;
        // KING_GARDEN_702: הגן שמחוץ לחומה (king-garden.js) - בין החומה שמדרום־מערב ובין המעיין, ושער בין החומותיים נפתח אל השביל שבאמצעו. u - לאורך החומה מן הפינה POLY[6], d - החוצה ממנה
        { const [ax, az] = POLY[6], [bx, bz] = POLY[5], L = Math.hypot(bx - ax, bz - az), ex = (bx - ax) / L, ez = (bz - az) / L, nx = -ez, nz = ex, u0 = 3, d0 = 2.6, W = 34, D = 30, KG = new Group(); KG.name = "kingGardenOut";
          let top = -Infinity; for (let i = 0; i <= 6; i++) for (let j = 1; j <= 5; j++) { const u = u0 + W * i / 6, d = d0 + 3 + (D - 3) * j / 5; top = Math.max(top, TH(ax + ex * u + nx * d, az + ez * u + nz * d)); }
          KG.position.set(ax + ex * u0 + nx * d0, top + 0.08, az + ez * u0 + nz * d0); KG.rotation.y = -Math.atan2(ez, ex); CG.add(KG); ctx.layers.kingGardenOut = KG; ML.gardenOutAt = [ax + ex * (u0 + W / 2) + nx * (d0 + D / 2), top, az + ez * (u0 + W / 2) + nz * (d0 + D / 2)];
          const spots = tm_kingGarden(KG, { W, D, M2 }), CT = { parent: KG, old: [], spots }; if (typeof ctx.shared.cityTreesPlant === "function") ctx.shared.cityTreesPlant(CT); else (ctx.shared.cityTreesMore = ctx.shared.cityTreesMore || []).push(CT); }
        applyGarden();
        // KING_GARDEN_702: גם הגן שבתוך החומה (המלבי״ם) - באותו כלי: גדר, שבילים, ערוגות, ברכה ודשא (עד כאן גדר, שבעה עצים ושיחים על חול). במידות של שש עשיריות, ופתחו לצפון, אל המעלות היורדות מן העיר
        { const G2 = GARDEN_C, k = 0.62, W = 34, D = 30, hw = W * k / 2, hd = D * k / 2, KI = new Group(); KI.name = "kingGardenInBuilt"; let top = -Infinity; for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) top = Math.max(top, meshH(G2.x - hw + W * k * i / 6, G2.z - hd + D * k * j / 6));
          KI.position.set(G2.x + hw, top + 0.06, G2.z + hd); KI.rotation.y = Math.PI; KI.scale.set(k, 1, k); gardenG.add(KI); const all = tm_kingGarden(KI, { W, D, M2, back: true }), spots = [0, 3, 4, 6, 8, 10].map((i) => [G2.x + hw - all[i][0] * k, top + 0.06, G2.z + hd - all[i][2] * k]);
          // CITY_TREES_503 (יוני: ״גם את העצים שבעיר דוד תעשה אמתיים״): הארמון (60-palace.js, REAL_TREES_503) נוטע במקומות האלה עצים של ממש
          ctx.shared.cityTrees = { parent: gardenG, old: [], spots }; if (typeof ctx.shared.cityTreesPlant === "function") ctx.shared.cityTreesPlant(ctx.shared.cityTrees); }
        // David's tombs (decisions 162, 167 b; the coordinator's notes): an opening hewn in the rock - a mass of natural rock against the wall's
        // outer side (an uneven face, the rock's colour, no built wall and no roof), a dark rectangular opening cut in its face, the rolling
        // stone beside it ("עד־נגד קברי דויד ועד־הברכה", Nehemiah 3:16; the Radbaz) - no tunnel. The group's frame: origin on the wall's line, +x out.
        const tombG = new Group(); CG.add(tombG);
        { const [ex5, ez5] = TOMBS.e, [nx5, nz5] = TOMBS.n, FX = TOMB_FX, ty5 = TH(ex5 + nx5 * FX, ez5 + nz5 * FX), slopeAt = (d) => groundAt(ex5 + nx5 * d, ez5 + nz5 * d);
          const rockM3 = new MeshStandardMaterial({ color: 0x9a8562, roughness: 0.97, flatShading: true }), darkM = new MeshStandardMaterial({ color: 0x120d0a, roughness: 1 });
          tombG.position.set(ex5, ty5, ez5); tombG.rotation.y = Math.atan2(-nz5, nx5);
          const back = 1.4, dep = FX - back, H5 = Math.max(4.4, slopeAt(back + 0.2) - ty5 + 0.6), W5 = 12, dw = 1.4, dh = 2.0;
          const nz3 = (x, y, z) => 0.5 * Math.sin(x * 1.7 + y * 2.3 + z * 1.1) + 0.5 * Math.sin(x * 0.9 - z * 2.1 + y * 0.7 + 1.3);
          const geo5 = new BoxGeometry(dep, H5 + 1, W5, 5, 7, 12).translate(back + dep / 2, (H5 + 1) / 2 - 1, 0), p5 = geo5.attributes.position;
          for (let i = 0; i < p5.count; i++) {
            const x = p5.getX(i), y = p5.getY(i), z = p5.getZ(i), u = (x - back) / dep, door = Math.abs(z) < dw / 2 + 0.55 && y < dh + 0.55 && u > 0.98;
            let X = x, Y = y, Z = z;
            if (y > -0.9) { X += door ? 0 : 0.5 * nz3(x, y, z) * Math.min(1, u * 1.5); Z += 0.45 * nz3(z, x, y) - z * 0.16 * u; }   // uneven, narrowing outward
            if (y > H5 - 1.2) { Y += 0.5 * nz3(y, z, x) - 1.1 * u * u; }   // the top uneven, falling to the face's brow
            if (door && Math.abs(z) < dw / 2 + 0.05 && y < dh) X = FX - 0.02;
            p5.setXYZ(i, X, Y, Z);
          }
          geo5.computeVertexNormals();
          const rock = new Mesh(geo5, rockM3); rock.castShadow = rock.receiveShadow = true; tombG.add(rock);
          const door = new Mesh(new BoxGeometry(1.0, dh, dw).translate(-0.5 + 0.04, dh / 2, 0), darkM); door.position.set(FX, 0, 0); tombG.add(door);   // the opening, cut into the face
          const golel = new Mesh(new CylinderGeometry(1.0, 1.0, 0.5, 14).rotateZ(Math.PI / 2), new MeshStandardMaterial({ color: 0xa8936e, roughness: 0.95, flatShading: true })); golel.position.set(FX + 0.65, 1.0, dw / 2 + 1.6); golel.rotation.x = 0.05; golel.castShadow = true; tombG.add(golel);   // the rolling stone, rolled aside
          for (const [bx2, bz2, r2] of [[FX + 0.8, -W5 / 2 + 0.6, 1.3], [FX + 1.4, W5 / 2 - 0.4, 0.9], [FX - 0.4, -W5 / 2 - 0.4, 1.6]]) { const bd = new Mesh(tm_rockGeo(53 + Math.round(r2 * 10)).scale(r2, r2, r2), tm_rockMat(0xb0a282));   // ROCK_702
            bd.position.set(bx2, r2 * 0.45, bz2); bd.rotation.set(bx2, bz2, r2); bd.castShadow = true; tombG.add(bd); }
          tombG.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
          ML.tombDoor = [ex5 + nx5 * FX, ty5 + 1, ez5 + nz5 * FX]; }
        // David's house (Nehemiah 12:37 "מעל לבית דויד"), and the tent he pitched for the ark until it went up to the Temple ("להעלות את־ארון
        // ברית־ה׳ מעיר דוד", I Kings 8:1) - the tent only before Solomon's house of God
        const davidG = new Group(), arkTent = new Group(); CG.add(davidG, arkTent);
        // DAVID_HOUSE_702 (יוני, 28.12.2026: ״ולא קופסאות שימורים״; ״אין אפשרות כניסה לבתים בעיר דוד ובכל המקומות״): בית גדול של אבן ושל ארז (״ועצי ארזים וחרשי עץ וחרשי אבן קיר ויבנו־בית לדוד״,
        // שמואל ב ה, יא), שנכנסים אליו; ובו - מעל המיטה - הכינור (״כנור היה תלוי למעלה ממטתו של דוד״, ברכות ג:, 103:81). המידות, החלונות והכלים - בחירת מודל. עד כאן - תיבה וגג שטוח
        { const [dx2, dz2] = ML.davidAt, [dg0, dg1] = footMin(dx2, dz2, 22, 14, 0, 6), fy = dg1 + 0.22, gd = Math.min(...[-1.4, 0, 1.4].map((u) => meshH(dx2 + 11.7, dz2 - u))), W2 = [];
          for (const s of [-4.7, 4.7]) W2.push([0, s, 2.3, 1.0, 1.7]); for (const s of [-4.8, -1.65, 1.65, 4.8]) W2.push([0, s, 7.0, 1.0, 1.75]); for (const f of [1, 3]) { for (const s of [-7.2, 0, 7.2]) W2.push([f, s, 2.6, 0.85, 1.4]); for (const s of [-8, -4, 0, 4, 8]) W2.push([f, s, 7.0, 0.95, 1.7]); } for (const s of [-3.4, 0, 3.4]) W2.push([2, s, 7.0, 0.95, 1.7]);
          const rec = { x: dx2, z: dz2, ry: Math.PI / 2, w: 14, d: 22, y: fy, base: dg0 - 0.9, h: 10.2, T: 0.8, par: 1.9, tone: 0, seed: 12, step: Math.max(0, fy - gd), door: { s: 0, w: 3.1, h: 5.3 }, open: true, ali: true, win: W2,
            room: [["bed", -4.6, -8.9, 1.75, 0.8], ["chest", -1.9, -9.6, 0.65, 0.35], ["table", 4.2, -8.7, 1.1, 0.62], ["jar", 5.7, -9.7, 0.3, 0.3], ["rug", 0, -1.2, 2.3, 5.2], ["post", -3.4, -4.6, 0.27, 0.27], ["post", 3.4, -4.6, 0.27, 0.27], ["post", -3.4, 1.8, 0.27, 0.27], ["post", 3.4, 1.8, 0.27, 0.27], ["chest", -5.6, 3.6, 0.35, 0.75], ["jar", 5.6, 7.6, 0.3, 0.3], ["jarS", 5.0, 8.4, 0.22, 0.22]] };
          ML.davidKit = tm_city(davidG, M2, [rec], { name: "davidHouse", ground: meshH, camera: ctx.camera }); ML.davidRec = rec; check(dx2, dz2, 22, 14, 0, dg0 - 0.5);
          { const K7 = tm_kinor(), g7 = new Group(), wm = new MeshStandardMaterial({ color: 0x7a4a26, roughness: 0.55 }), sm = new MeshStandardMaterial({ color: 0xe9dcc0, roughness: 0.6 }); for (const [ge, m] of [[K7.wood, wm], [K7.str, sm]]) { const q = new Mesh(ge, m); q.castShadow = true; q.userData.walkNot = true; g7.add(q); }
            { const pg = new Mesh(new CylinderGeometry(0.03, 0.03, 0.26, 6).rotateX(Math.PI / 2), wm); pg.position.set(0, 0.62, -0.05); pg.userData.walkNot = true; g7.add(pg); } g7.scale.setScalar(1.15); g7.rotation.y = Math.PI / 2; g7.position.set(dx2 - 11 + 0.8 + 0.12, fy + 2.75, dz2 + 4.6); g7.name = "kinorDavid"; davidG.add(g7); ML.kinorAt = g7.position; }
          const tx2 = dx2 + 24, tz2 = dz2 + 2, ty2 = footMin(tx2, tz2, 11, 8, 0, 4)[0] - 0.2; tm_tents(arkTent, [{ x: tx2, y: ty2, z: tz2, ry: 0, L: 11, W: 7.6, H: 6.0, poles: 3, closed: true, col: 0xe4dac4, seed: 41 }], "arkTent", ctx.camera); ML.arkAt = [tx2, ty2, tz2]; }   // TENT_702: אוהל של יריעות, סגור משני קצותיו (עד כאן - חרוט)
        CG.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
        // WALK_CITY_N7 (fix-n7, 24.11.2026): what one stands on in walk mode - the city's ground, the slopes outside the wall, the steps, the
        // courts and the stairs down to the pool of the Shiloach (shared/90-entry.js ent_solids: userData.walkFloor).
        // WALK_CITY_483 (the user, 3.12.2026 02:49: "עיר דוד מצב הליכה, הוא לא קיבל את ההוראה שלא לעבור בתים, שלא לעבור חפצים גדולים. הוא
        // מדלג, חוצה, עושה מה שבא"): N7 gave the walker only what he stands on - "the houses, walls and towers are not" - so the rules of
        // walk mode (a very large thing is a wall, a small one is hopped over, a ledge under two amot is climbed, a long low barrier is
        // passed only through its openings) never met them: he walked through every house, the city's wall, the fortress, the tower, David's
        // house, the terraces' walls, the garden's walls and trees, the tombs' rock (sent straight at each: through 8 of 8), and hopped over
        // the yards' low walls. Not seen before 4.8.2: until then the city was not built at all (CITY_BUILD_482). Now everything that stands
        // in the city is the walker's: the same flag, still noPick for the eye, the click and the camera. Left out (userData.walkNot): the
        // water of the pool between the walls (he walks its bed) and the shields hung on the tower. The garden's low bushes too (leaves an amah high). The yards' low walls are barriers
        // (userData.walkBarrier, 90-entry.js WALK_BARRIER_483): a fence round a yard, open to its lane - entered there, not over the wall;
        // and so the garden's wall, the low side walls of the terraces' flights of steps and the parapets of the stairs to the pool. The
        // houses and their roofs too: a roof under a terrace's wall was two climbs from the lane above (the wall's top, then the roof), or a
        // step down from a higher wall - a barrier is never stood upon, so no one walks the roofs. And the same of every other thing
        // that stands in the city (its wall and towers, the gates' piers, the fortress, the tower, David's house, the tent, the trees,
        // the tombs' rock and its boulders): none of them is a floor.
        // What he walks ON is the ground, the slopes, the flights' steps, the stairs' treads, the terraces' walls (climbed from below when
        // under two amot, stepped down from above - the engine's own rules) and the gates' thresholds and steps (userData.walkTread);
        // everything else of the city is a barrier - a wall, never a floor, and no place for a walk to begin in or on (WALK_START_483).
        CG.traverse((o) => { if (!o.isMesh || o.userData.walkNot || o.userData.walkTread && o.userData.walkFloor) return; o.userData.walkFloor = true; if (!/^irDavid(Ground|Slopes|Steps|Stairs|Terraces|Street)$/.test(o.name) && !o.userData.walkTread) o.userData.walkBarrier = true; });
        ML.cityParts = { wallG, breachFill, outer, towers, fortG, towerG, stairG, davidG, arkTent };
        try { buildChannel(); } catch (e) { console.warn("[parallels] channel", e && e.message); }
        applyMillo();
      }, { ctx, pri: -1 });
      const ensure = () => { if (!IR.visible) return; if (!ML.parts && !ML.failed) { try { buildMillo(); applyMillo(); } catch (e) { console.warn("[parallels] millo", e && e.message); ML.err = String(e && e.stack || e).slice(0, 300); ML.parts = null; ML.failed = true; } } if (!buildCity.done) { try { const t0 = performance.now(); buildCity(); ML.buildMs = Math.round(performance.now() - t0); } catch (e) { console.warn("[parallels] ir david", e && e.message); ML.errC = String(e && e.stack || e).slice(0, 300); } } };
      ctx.animated.push(() => { if (IR.visible && ((!ML.parts && !ML.failed) || !buildCity.done) && fnc(ctx.shared.floorY)) ensure(); });
      ctx.animated.push((ms) => { if (IR.visible) tm_cityFrame(ctx, ms); });
      const setLayer = (on) => {
        IR.visible = !!on;
        if (on) {
          // the spring and the Shiloach pool are at the city's south-west corner (117): built with the city, not only when the eye comes near -
          // first, so that the channel's opening in the wall is known when the wall is built
          try { const D1 = ctx.shared.shiloachDemo1; if (D1 && fnc(D1.spring)) D1.spring(); } catch (e) { console.warn("[parallels] ir david spring", e && e.message); }
          ensure();
        }
        // WALK_CITY_N7 (fix-n7, 24.11.2026; the user: from the City of David one could not walk on to the Shiloach, and back): the view's limits
        // (90-entry.js ent_view: a band 230 amot round the axis of the site, and the target no lower than -15) end at z ~740 and at -15 - the
        // city reaches z 1010 and the spring lies in the valley under it - so a walk was pushed back at every step. With the layer on, the
        // limits take in the city's outline and the spring (each point's own height: the spring's low); off - they are given back.
        try {
          const VL = ctx.shared.viewLimits;
          if (VL) {
            if (on) {
              if (!ML.vlSaved) ML.vlSaved = VL.get();
              const low = typeof ctx.shared.camLow === "number" ? ctx.shared.camLow : -45, SP = ctx.shared.shiloachSpring1;
              for (const [px, pz] of POLY) VL.include([px, low, pz]);
              VL.include([IR_C.tip[0], -12, IR_C.tip[1]]);
              if (SP && SP.spout) VL.include([SP.spout[0], low, SP.spout[2]]);
              if (SP && SP.approach) VL.include([SP.approach[0], low, SP.approach[1]]);
              // VIEW_CITY_483: every flight sets the limit anew to its own target (90-entry.js ent_viewInclude: R = max(R0, ...)), so the
              // flight to the city's own view (its target at z 820) cut the limit back to z ~850 at once - and the city's southern half
              // (the pool, the garden, the tombs, two of the gates) could not be turned round or come near without another button.
              // While the layer is shown the city's whole outline is the least limit (R0); off - R0 is given back with the rest.
              VL.set({ R0: VL.get().R });
            } else if (ML.vlSaved) { VL.set(ML.vlSaved); ML.vlSaved = null; }
          }
        } catch (e) { console.warn("[parallels] ir david view limits", e && e.message); }
        return IR.visible;
      };
      ctx.shared.irDavid = { houses: () => (ML.cityKit ? ML.cityKit.doors.concat(ML.davidKit ? ML.davidKit.doors : [], ML.fortKit && ML.fortress === "sep" ? ML.fortKit.doors : []) : []), get on() { return IR.visible; }, set: setLayer, millo: MILLO_C, ground: (x, z) => ridgeH(x, z), buildChannel: () => buildChannel(), rebuildChannel: () => { ML.chSig = null; return buildChannel(); }, channel: () => ML.channel || null, drawnH: (x, z) => drawnH(x, z), poly: () => IR_C.poly, gates: () => GATES.map((G) => ({ wall2: G.wall2 || null, id: G.id, x: G.x, z: G.z, dx: G.dx, dz: G.dz, nx: G.nx, nz: G.nz, sill: G.sill, top: G.topY, w: GATE.w, h: GATE.h })), stats: () => ({ houses: ML.cityCount || 0, terraces: ML.terraceCount || 0, courts: ML.courtCount || 0, flights: ML.stepFlights || 0, check: ML.chk || null, milloCheck: ML.milloChk || null, millo: !!ML.parts, err: ML.err, errC: ML.errC, buildMs: ML.buildMs }) };
      ctx.shared.millo = {
        get form() { return ML.form; }, get time() { return ML.time; },
        setForm(f) { ML.form = f === "tel" ? "tel" : "plaza"; applyMillo(); return ML.form; },
        setTime(t) { ML.time = t === "before" || t === "hezekiah" ? t : "after"; applyMillo(); return ML.time; },
        get fortress() { return ML.fortress; }, setFortress(f) { ML.fortress = f === "rashi" ? "rashi" : "sep"; applyMillo(); return ML.fortress; },
        at: () => [MILLO_C.x, gyAt(MILLO_C.x, MILLO_C.z), MILLO_C.z],
        poolAt: () => (ML.poolAt ? [ML.poolAt[0], gyAt(ML.poolAt[0], ML.poolAt[1]), ML.poolAt[1]] : null)   // HEZEKIAH_VIEW_501: המקוה שבין שתי החומות
      };
      applyMillo();
      const setShields = (on) => { ML.shields = !!on; if (ML.shieldG) ML.shieldG.visible = ML.shields; if (typeof ctx.requestRender === "function") ctx.requestRender(); };
      (ctx.shared.features = ctx.shared.features || {}).towerShields = { key: "towerShields", timed: false, isOn: () => IR.visible && ML.shields !== false, on: () => { if (!IR.visible) setLayer(true); setShields(true); }, off: () => setShields(false) };   // SHIELD_SW_702
      (ctx.shared.cardSwitches = ctx.shared.cardSwitches || {})["מגדל דוד — המגינים התלויים עליו"] = [["המגינים שעל המגדל", () => ML.shields !== false, (on) => setShields(on), "דלוק: המגינים תלויים על כתלי המגדל, ״כמגדל דויד״.\nכבוי: המגדל בלי המגינים."]];   // CARD_SW_702
      ctx.shared.towerShieldsAt = () => ML.shieldAt || [ML.towerAt[0], ridgeH(ML.towerAt[0], ML.towerAt[1]) + 26, ML.towerAt[1]];
      // KING_GARDEN_702 (יוני, 28.12.2026, 257: ״ג״): out - מחוץ לחומה, מן החומה ועד מי השילוח (תרגום קהלת ב, ה; ברירת המחדל); in - בתוך החומה (מלבי״ם נחמיה ג, יד)
      ctx.shared.kingGarden = { get mode() { return ML.garden === "in" ? "in" : "out"; }, set(k) { ML.garden = k === "in" ? "in" : "out"; applyGarden(); if (typeof ctx.shared.solidsChanged === "function") ctx.shared.solidsChanged(); if (typeof ctx.requestRender === "function") ctx.requestRender(); return this.mode; } };
      (ctx.shared.features = ctx.shared.features || {}).irDavid = { key: "irDavid", timed: false, isOn: () => IR.visible, on: () => setLayer(true), off: () => setLayer(false) };
      ctx.labels.push({ text: "המלוא — רחבה פנויה לאסיפת העם (רד״ק; ספר השרשים)", x: MILLO_C.x, y: -2, z: MILLO_C.z, size: 2.2, far: 240, layers: ["irDavid", "milloPlaza"] });
      ctx.labels.push({ text: "המלוא — ״הקף חומה נמוכה, וממלאין אותה עפר, וגבה התל באמצע״ (רש״י שמואל ב ה, ט)", x: MILLO_C.x, y: 0, z: MILLO_C.z, size: 2.2, far: 240, layers: ["irDavid", "milloTel"] });
      ctx.labels.push({ text: "אהלי עולי הרגלים — ״לפרש בו עולי רגלים אהלים״ (רש״י מלכים א ט, כד)", x: MILLO_C.x, y: -7, z: MILLO_C.z + 8, size: 1.4, far: 240, layers: ["irDavid", "milloBefore", "milloPlaza"] });
      ctx.labels.push({ text: "בתים לעבדיה ולשפחותיה (רש״י מלכים א ט, כד)", x: MILLO_C.x + 6, y: -7, z: MILLO_C.z - 8, size: 1.4, far: 240, layers: ["irDavid", "milloAfter"] });
      ctx.labels.push({ text: "מגדל לבת פרעה (רש״י סנהדרין קא:)", x: MILLO_C.x - MILLO_C.w / 2 + 3.5, y: 4, z: MILLO_C.z, size: 1.4, far: 240, layers: ["irDavid", "milloTel", "milloAfter"] });
      ctx.labels.push({ text: "עיר דוד", x: 112, y: 0, z: 905, size: 6, far: 1400, layers: ["irDavid", "irName"] });   // in the city's southern half - apart from the palace's and the fortress's labels
      ctx.labels.push({ text: "מצודת ציון", x: 126, y: 2, z: 745, size: 3, far: 420, layers: ["irDavid", "irFortSep"] });
      ctx.labels.push({ text: "מצודת ציון — העיר כולה מצודה (רש״י שמואל ב ה, ו)", x: 105, y: 4, z: 780, size: 2.4, far: 240, layers: ["irDavid", "irFortRashi"] });
      ctx.labels.push({ text: "מגדל דוד — ״הוא מצודת ציון״ (רש״י שיר השירים ד, ד); מגינים על כתליו", x: ML.towerAt[0], y: 27, z: ML.towerAt[1], size: 1.8, far: 240, layers: ["irDavid"] });
      ctx.labels.push({ text: "״המעלות היורדות מעיר דויד״ (נחמיה ג, טו)", x: (STAIR_C.a[0] + STAIR_C.b[0]) / 2 + 6, y: -12, z: (STAIR_C.a[1] + STAIR_C.b[1]) / 2, size: 1.8, far: 240, layers: ["irDavid"] });
      ctx.labels.push({ text: "גן המלך (נחמיה ג, טו)", x: GARDEN_C.x, y: -14, z: GARDEN_C.z, size: 1.8, far: 240, layers: ["irDavid", "kingGardenIn"] });
      { const [ax, az] = POLY[6], [bx, bz] = POLY[5], L = Math.hypot(bx - ax, bz - az), ex = (bx - ax) / L, ez = (bz - az) / L; ctx.labels.push({ text: "גן המלך — ״מן שור קרתא דבירושלם עד כיף מיא דשילוח״ (תרגום קהלת ב, ה)", x: ax + ex * 20 - ez * 18, y: -15, z: az + ez * 20 + ex * 18, size: 1.8, far: 240, layers: ["irDavid", "kingGardenOut"] }); }   // KING_GARDEN_702
      ctx.labels.push({ text: "קברי בית דוד — מחוץ לחומה (רדב״ז)", x: TOMBS_AT[0], y: -20.5, z: TOMBS_AT[1], size: 1.8, far: 240, layers: ["irDavid"] });   // low, over the rock - apart from the garden's label
      ctx.labels.push({ text: "ברכת השלח — בתוך החומה (מלבי״ם)", x: POOL_AT[0], y: -12, z: POOL_AT[1], size: 1.8, far: 240, layers: ["irDavid"] });
      ctx.labels.push({ text: "המשנה — לשיטת ״יש שפותרים״ ברש״י (מלכים ב כב, יד): ״בין שתי החומות, שהיא משנה לעיר״", x: -17, y: -14, z: 800, size: 1.6, far: 240, layers: ["irDavid", "irHezekiah"] });
      ctx.labels.push({ text: "בית דוד", x: ML.davidAt[0], y: -2, z: ML.davidAt[1], size: 2, far: 240, layers: ["irDavid"] });
      // GATES_483: the gates' names, each over its gate
      { const GN = { ayin: "שער העין (נחמיה ג, טו)", mayim: "שער המים — ״למזרח״ (נחמיה ג, כו)", bein: "״שער בין החמתים אשר על־גן המלך״ (מלכים ב כה, ד)" };
        for (const G of GATES) ctx.labels.push({ text: GN[G.id], x: G.x + G.nx * 1.5, y: gyAt(G.x + G.nx * 1.6, G.z + G.nz * 1.6) + 6.5 + GATE.over + 2.4, z: G.z + G.nz * 1.5, size: 1.8, far: 240, layers: ["irDavid"] }); }
      ctx.labels.push({ text: "אהל הארון — עד שהועלה למקדש (מלכים א ח, א)", x: ML.davidAt[0] + 24, y: -9, z: ML.davidAt[1] + 2, size: 1.6, far: 240, layers: ["irDavid", "milloBefore"] });
      ctx.labels.push({ text: "הפרצה — ״פרץ עיר דוד״ (מלכים א יא, כז)", x: MILLO_C.x - MILLO_C.w / 2 - 2, y: -14, z: MILLO_C.z, size: 1.6, far: 240, layers: ["irDavid", "milloBefore"] });
      ctx.labels.push({ text: "״ולחוצה החומה אחרת״ והמקוה בין החומות (דברי הימים ב לב, ה; ישעיהו כב, יא)", x: MILLO_C.x - MILLO_C.w / 2 - 12, y: -18, z: MILLO_C.z + 14, size: 1.6, far: 240, layers: ["irDavid", "irHezekiah"] });
      // LABELS (the coordinator's note: labels piled one on another): while the eye looks at the City of David (the layer on, the target in
      // the city), the labels of what is outside the city are hidden (a flag in every such label's layers); the city's own name only from afar
      { const FARF = new Group(), NAMEF = new Group(); FARF.name = "irFar"; NAMEF.name = "irName"; ctx.layers.irFar = FARF; ctx.layers.irName = NAMEF;
        let tagged = false;
        ctx.animated.push(() => {
          if (!tagged) {
            let lg = null; try { lg = ctx.root.getObjectByName("labels"); } catch (_) {}
            if (lg && lg.children.length) {
              for (const spr of lg.children) { const l = spr.userData.label, L = spr.userData.layers; if (!l || (L && L.indexOf("irDavid") >= 0)) continue; const x = l.x || 0, z = l.z || 0; if (x > -70 && x < 290 && z > 675 && z < 1070) continue; spr.userData.layers = (L || []).concat(["irFar"]); }
              tagged = true;
            }
          }
          const t = ctx.controls && ctx.controls.target, cp = ctx.camera && ctx.camera.position;
          FARF.visible = !(IR.visible && t && t.z > 690 && t.z < 1060 && t.x > -70 && t.x < 290);
          NAMEF.visible = !cp || Math.hypot(cp.x - 105, cp.y + 15, cp.z - 850) > 260;
        }); }
      ctx.shared.modelButtons = ctx.shared.modelButtons || [];
      // CITY_ON_800 (יוני, 30.12.2026, 15:05, על עיר דוד: ״658. אם לא משפיע על המהירות תדליק״). נמדד: במבט הכללי, בהר הבית, בהיכל, במזבח ובבית המלך היא אינה מוסיפה דבר לציור. בנייתה - כשנייה, ולכן
      // אינה בטעינה: היא נבנית במנות של שמונה אלפיות, בזמן פנוי אחריה, ואז מוצגת. מי שהלך אליה קודם - היא נשלמת שם מיד. מי שכיבה - זה נזכר לפעם הבאה (tm.city1.off)
      const cityOff = (v) => { try { if (v === undefined) return localStorage.getItem("tm.city1.off") === "1"; if (v) localStorage.setItem("tm.city1.off", "1"); else localStorage.removeItem("tm.city1.off"); } catch (_) {} return !!v; };
      IR.userData.keepOn = !cityOff();   // (מקום שהדליק אותה לפני שנבנתה - אינו מכבה אותה כשעוזבים אותו)
      if (IR.userData.keepOn) tm_sliced("irDavidShow", function* () {
        if (!ML.parts && !ML.failed) { const D1 = ctx.shared.shiloachDemo1; if (D1 && fnc(D1.springStep)) while (!D1.springStep(8)) yield 1; try { buildMillo(); yield 2; applyMillo(); } catch (e) { console.warn("[parallels] millo", e && e.message); ML.parts = null; ML.failed = true; } yield 3; }
        while (!buildCity.done) { buildCity.step(8); yield 4; }
      }, { ctx, pri: 4, after: () => { if (!IR.visible && IR.userData.keepOn) cityShow(true); } });
      const cityShow = (on) => { setLayer(on); if (ctx.ui && typeof ctx.ui.setLayer === "function") ctx.ui.setLayer("irDavid", !!on); if (ctx.requestRender) ctx.requestRender(); }, cityPick = (on) => { cityOff(!on); IR.userData.keepOn = !!on; cityShow(on); };   // cityPick - בחירת המשתמש
      ctx.shared.cityToggle = { label: "עיר דוד והמלוא", walk: "להציג את בתי עיר דוד והמלוא", box: [-70, 290, 660, 1070], title: "הבתים והרחובות של ירושלים: עיר דוד והמלוא", get: () => IR.visible, y: (x, z) => { const O = ctx.shared.irDavid; return O && fnc(O.drawnH) ? O.drawnH(x, z) : NaN; }, free: (x, z) => (IR.visible && ML.cityKit ? tm_cityFree(ctx.shared.irDavid.houses(), x, z) : null), set: cityPick };   // CITY_SWITCH_702: המתג שבתיבת ההליכה (shared/90-entry.js)
      ctx.shared.modelButtons.push({ id: "par-irDavid", label: "הצג את עיר דוד והמלוא", labelOn: "הסתר את עיר דוד", title: "עיר דוד: הבתים, המלוא (ומקום החומה והמצודה — לפי המקורות)",
        anchor: [105, 0, 700], get maxDist() { return IR.visible ? 120 : 320; }, get: () => IR.visible, set: cityPick });
    }
    ctx.shared.parallels = { watchers };
  }
