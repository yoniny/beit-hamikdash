  // plugin/js/lechem.js
  // ===== Beit Sheni 4.8.7 (LECHEM_487): THE SHOWBREAD AND THE CHANGING OF THE WATCHES ON SHABBAT =====
  // The user, 7.12.2026 23:35 ("לחם הפונים וחילוף המשמרות אני רוצה. תגיד לי בדיוק, תחפש מקורות"); the stages and their sources were sent
  // to him (322), all read in his library, and approved: 323 "מאושר" (the model choices), 324 (23:52): "א: מתג" (who are the eight -
  // Rashi, Sukkah 56b: the incoming watch "מסלקין ומסדרין לחם הפנים"; the Tanna of the school of Shmuel there: "ארבעה כהנים היו נכנסין
  // שם, שנים ממשמרה זו, ושנים ממשמרה זו"), "ב: מתג" (the Tanna Kamma / R. Yose, Menachot 11:7), "ג: V" (Bilgah - the Mishnah's line
  // only), "ד: כן כמו שצריך" (the Friday stage). The order of the day is the Rambam's (Temidin uMusafin 6:11: the two spoons of frankincense
  // burnt with the musafin, before the musafin's wine). The stages:
  //  א. Friday - the chamber of the showbread's makers (Middot 1:6; Menachot 11:2 "לישתן ועריכתן בחוץ, ואפיתן בפנים"; 11:9) and the
  //     reeds (11:6 "נכנס מערב שבת ושומטן ונותנן לארכו של שלחן");
  //  ב. dawn - the outgoing watch (Sukkah 56b; Tosefta Sukkah 4:12; Rashi there on the doors; Tamid 7:4 "מזמור שיר ליום השבת");
  //  ג. the chamber of hewn stone - the Shabbat blessing (Berachot 12a; the Rambam 6:4);
  //  ד. the windows of the garments (the Rambam, Klei HaMikdash 8:8) - in the chamber of Pinchas;
  //  ה. the new bread - four go in with two rows and two spoons, four before them (Menachot 11:7); on the marble table of the ulam as it
  //     comes in (the Mishnah there; the Bartenura; Yachin);
  //  ו. "טפחו של זה כנגד טפחו של זה" - the incoming in the north, their faces south; the outgoing in the south (11:7); R. Yose (a switch);
  //  ז. the old bread on the golden table of the ulam (11:7; the Bartenura "עד שיקטרו בזיכים");
  //  ח. the musafin and the two spoons (Num 28:9; the Rambam 6:3, 6:11; the song "האזינו", 6:9);
  //  ט. the dividing - "הנכנסין חולקין בצפון, והיוצאין בדרום" (Sukkah 5:8; 56b; the Rambam 5:3; R. Yehuda; Bilgah);
  //  י. towards evening - the incoming watch's Tamid, "אז ישיר" (the Rambam 6:9), and the doors shut by the incoming (Rashi, above).
  // MODEL CHOICES (approved, 323): the marble table north of the heichal's door and the golden south (as they stand since 1.1.0); the
  // spoons a small bowl on a foot; the dividing in the court north and south of the altar; the loaves' form as the table's reading. And
  // these (said in the captions): the hours of the stages; where each of the eight stands at the table (the stacks' bearers at its
  // long side, the spoons' after them, between the stacks); that the musaf's priest is seen only from the ramp's foot; the figures' tags.
  async function buildLechem(ctx2) {
    const { M: M2, LV } = ctx2;
    const SH = ctx2.shared;
    if (!ctx2.root) return;
    const LD = { built: false, run: false, saved: null };
    // ---- the two switches (324 א, ב): read by the demonstration whenever it runs
    SH.lechemWho = SH.lechemWho || { mode: "rashi", set(m) { this.mode = m === "shmuel" ? "shmuel" : "rashi"; if (LD.built) paintTags(); return this.mode; } };
    // ORDER_LIVE_503 (הערות יוני 12.2026, ב2 47; הסריקה 49: בזמן ההדגמה הבחירה ברבי יוסי לא שינתה דבר - הדרכים חושבו פעם אחת): הדרכים מחושבות מחדש
    SH.lechemOrder = SH.lechemOrder || { mode: "tk", set(m) { this.mode = m === "yose" ? "yose" : "tk"; try { if (LD.built && typeof routes === "function") { routes(); if (typeof FLC !== "undefined" && FLC.clear) FLC.clear(); } } catch (_) {} return this.mode; } };
    const G = new Group();
    G.name = "lechemDemo";
    G.visible = false;
    G.userData.noPickTree = true;   // NOPICK_TREE_470: its figures and loaves are no floor and no target
    ctx2.root.add(G);
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
    // ---- the floor under a point: the house as drawn (not this demonstration), from above the point's level
    const ray = new Raycaster(), RDN = new Vector3(0, -1, 0), FLC = new Map();
    const floorAt = (x, z, from) => {
      const k = Math.round(x * 4) + "," + Math.round(z * 4) + "," + Math.round(from || 40);
      if (FLC.has(k)) return FLC.get(k);
      const q0 = typeof WARP !== "undefined" && WARP.h ? WARP.h(x, z) : [x, z];   // WARP_FLOOR_487: the floor where (x, z) is shown
      ray.set(new Vector3(q0[0], (from || 40), q0[1]), RDN); ray.near = 0; ray.far = 60; ray.camera = ctx2.camera;
      let y = null;
      const hs = ray.intersectObjects(ctx2.root.children, true);
      for (const h of hs) {
        const o = h.object;
        if (!o.isMesh || o.isSprite) continue;
        let ok = true;
        for (let q = o; q; q = q.parent) { if (q.visible === false || q === G || q.name === "highBenches" || (q.userData && q.userData.noPickTree)) { ok = false; break; } }
        if (!ok) continue;
        const m = Array.isArray(o.material) ? o.material[0] : o.material;
        if (!m || m.visible === false || (m.transparent && m.opacity < 0.5 && !(o.userData && o.userData.fade))) continue;
        if (o.userData && (o.userData.walkDoor || o.userData.label)) continue;
        y = h.point.y; break;
      }
      // LECHEM_BENCH_701 (הסריקה של 7.0.1, לפי ההוראה ״ששום דבר אינו מרחף״; נמדד 23.12.2026: שמונת הכהנים שליד המזבח, ושלושת כהני כל משמר
      // בחלוקת הלחם, עמדו אמה שלמה באוויר מעל ראשי האיצטבאות): הגובה כאן הוא רצפת העזרה שתחת האיצטבאות, והאיצטבאות עצמן אינן נחשבות רצפה.
      // כל דמות שעומדת מעל האיצטבאות מוגבהת אל ראשן בציור (58-warp.js, BENCH_FEET_487), וגם מעל הרווח הצר שבין שתי שורות היא נשארת בגובה
      // ראשן (STEP_SOFT_503) - כך שאין קפיצה בכל צעד. עד עכשיו הגובה כאן עלה גם הוא אל ראש השורה (HOP_FIX_603), וההגבהה שבציור נוספה עליו
      FLC.set(k, y);
      return y;
    };
    // ---- the figures: the kit's priest (the robe, the face, hand.js's hands), the arms solved to where the hands must be (as the first
    // fruits' bringer and priest, 57-add208.js HANDS_K)
    const KK = SH.priestKit;
    if (!KK || !KK.handWr) { console.warn("[lechem] no priest kit"); return; }
    const KF = (() => {
      const FS = KK.FS, sc = (q, s) => q.scale(s, s, s), W1 = (q) => KK.white(q);
      return { FS, up: KK.UP * FS, fo: KK.FORE * FS, sx: KK.SH_X * FS, sy: KK.SH_Y * FS,
        upG: sc(KK.sleeveUp(KK.UP).clone(), FS),
        foG: sc(KK.sleeveFo(KK.FORE).clone(), FS),
        footG: { 1: sc(KK.footGeo(1).translate(-0.1, 0, 0), FS), "-1": sc(KK.footGeo(-1).translate(0.1, 0, 0), FS) },
        neckG: KK.at(new CylinderGeometry(0.066, 0.072, 0.09, 12), 0, 1.925, 0) };
    })();
    const DOWN = new Vector3(0, -1, 0), _a = new Vector3(), _n = new Vector3(), _w = new Vector3();
    const arm = (lean, sd, m) => {
      const up = new Mesh(KF.upG, m), fo = new Mesh(KF.foG, m), hd = new Mesh(KK.handWr(sd, "rest"), KK.mHand);
      for (const o of [up, fo, hd]) { o.castShadow = true; o.userData.noPick = true; lean.add(o); }
      const S0 = new Vector3(sd * KF.sx, KF.sy, 0); up.position.copy(S0);
      return { sd, S0, up, fo, hd, pose: "rest", E: new Vector3(), W: new Vector3() };
    };
    const armTo = (A, W, q, pose, pole) => {
      if (pose && A.pose !== pose) { A.hd.geometry = KK.handWr(A.sd, pose); A.pose = pose; }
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
    const handQ = (sd, F, N) => {
      const Fh = new Vector3(0, -1, 0), Nh = new Vector3(-sd * Math.sin(0.95), 0, -Math.cos(0.95)), Bh = new Vector3().crossVectors(Fh, Nh);
      const Fn = F.clone().normalize(), Nt = N.clone().addScaledVector(Fn, -N.dot(Fn)).normalize(), Bt = new Vector3().crossVectors(Fn, Nt);
      return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(Fn, Nt, Bt).multiply(new Matrix4().makeBasis(Fh, Nh, Bh).transpose()));
    };
    const Q_UP = { 1: handQ(1, new Vector3(0, 0, 1), new Vector3(0, 1, 0)), "-1": handQ(-1, new Vector3(0, 0, 1), new Vector3(0, 1, 0)) };   // palms up, fingers forward
    const Q_PUSH = { 1: handQ(1, new Vector3(0, 1, 0.12), new Vector3(0, 0, 1)), "-1": handQ(-1, new Vector3(0, 1, 0.12), new Vector3(0, 0, 1)) };   // LECHEM_SEEN_702: כפות הידיים על הדלת, האצבעות למעלה
    const fig = (n, name) => {
      const g = new Group(), lean = new Group(), S = new Group(); g.add(lean); S.scale.setScalar(KF.FS); lean.add(S); G.add(g); g.name = name || "";
      const add = (par, geo, m) => { const o = new Mesh(geo, m); o.castShadow = true; o.userData.noPick = true; par.add(o); return o; };
      add(S, KK.gRobeBody, KK.mRobe);
      add(S, KF.neckG, KK.mSkin);
      const hg = KK.headOn(S, KK.HEAD_Y, KK.mBeards[n % KK.mBeards.length], n);
      hg.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
      add(S, KK.gSash, (SH.tamid && SH.tamid.belt === "white") ? KK.mSashWhite : KK.mSashDyed); add(S, KK.gHat, KK.mHat).position.y = KK.HAT_Y; if (KK.tefOn) KK.tefOn(hg);
      const fl = add(g, KF.footG[1], KK.mSkin), fr = add(g, KF.footG[-1], KK.mSkin); fl.position.x = 0.1 * KF.FS; fr.position.x = -0.1 * KF.FS;
      const F = { G: g, L: lean, arms: { 1: arm(lean, 1, KK.mRobe), "-1": arm(lean, -1, KK.mRobe) }, hold: null };
      for (const sd of [1, -1]) armTo(F.arms[sd], hangW(F.arms[sd]), null, "rest", POLE_HANG[sd]);
      return F;
    };
    // the hands: hanging, or under a thing held before him (half-width w, its bottom at height y, d before him)
    const handsRest = (F) => { if (F.hold === "rest") return; F.hold = "rest"; for (const sd of [1, -1]) armTo(F.arms[sd], hangW(F.arms[sd]), null, "rest", POLE_HANG[sd]); };
    const handsUnder = (F, w, y, d) => { const k = w + ":" + y + ":" + d; if (F.hold === k) return; F.hold = k; for (const sd of [1, -1]) armTo(F.arms[sd], new Vector3(sd * w, y - 0.03, d), Q_UP[sd], "flat", POLE_HOLD[sd]); };
    // LECHEM_SEEN_702: שתי הידיים שטוחות על הדלת שלפניו; ומי שאומר את הברכה - ידו הימנית לפניו, כפה למעלה
    const handsPush = (F) => { if (F.hold === "push") return; F.hold = "push"; for (const sd of [1, -1]) armTo(F.arms[sd], new Vector3(sd * 0.27, 2.15, 0.52), Q_PUSH[sd], "flat", POLE_HOLD[sd]); };
    const handsSay = (F) => { if (F.hold === "say") return; F.hold = "say"; armTo(F.arms[1], hangW(F.arms[1]), null, "rest", POLE_HANG[1]); armTo(F.arms[-1], new Vector3(-0.42, 1.95, 0.62), Q_UP[-1], "flat", POLE_HOLD[-1]); };
    // ---- the tags over the figures: "משמר נכנס" / "משמר יוצא" - of one size on the screen, near or far (about 100 x 25 pixels), hidden
    // behind a wall like the figure under it
    const tagTex = (text, bg) => {
      const c = document.createElement("canvas"); c.width = 256; c.height = 64;
      const x = c.getContext("2d");
      x.fillStyle = bg; x.beginPath(); if (x.roundRect) x.roundRect(2, 2, 252, 60, 18); else x.rect(2, 2, 252, 60); x.fill();
      x.fillStyle = "#fff"; x.font = "bold 34px Arial"; x.textAlign = "center"; x.textBaseline = "middle"; x.direction = "rtl"; x.fillText(text, 128, 34);
      const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
    };
    const TAG = { in: null, out: null };
    const mkTag = (F) => { const s = new Sprite(new SpriteMaterial({ map: TAG.in, depthTest: true, depthWrite: false, transparent: true, sizeAttenuation: false })); s.scale.set(0.12, 0.03, 1); s.position.set(0, 4.3, 0); s.renderOrder = 40; s.userData.noPick = true; F.G.add(s); F.tag = s; };
    // ---- the loaves and the spoons: the table's own (45-vessels.js breadKit), cut into the two rows and the two spoons
    const BK = SH.breadKit || null;
    const split = (geo, axis) => {   // the triangles of a merged geometry by the side of their middle along `axis`, each half moved to its own middle
      if (!geo) return null;
      const g = geo.index ? geo.toNonIndexed() : geo.clone(), P = g.attributes.position, n = P.count / 3, names = Object.keys(g.attributes);
      const halves = [[], []];
      for (let t = 0; t < n; t++) { let c = 0; for (let j = 0; j < 3; j++) c += P.getComponent(t * 3 + j, axis); halves[c / 3 < 0 ? 0 : 1].push(t); }
      return halves.map((tris) => {
        const o = new BufferGeometry();
        for (const nm of names) { const A = g.attributes[nm], arr = new A.array.constructor(tris.length * 3 * A.itemSize); tris.forEach((t, i) => { for (let j = 0; j < 3 * A.itemSize; j++) arr[i * 3 * A.itemSize + j] = A.array[t * 3 * A.itemSize + j]; }); o.setAttribute(nm, new BufferAttribute(arr, A.itemSize)); }
        o.computeBoundingBox();
        const cx = (o.boundingBox.min.x + o.boundingBox.max.x) / 2, cz = (o.boundingBox.min.z + o.boundingBox.max.z) / 2;
        o.translate(-cx, -o.boundingBox.min.y, -cz);   // its foot at 0, its middle over 0
        o.computeBoundingBox(); o.computeBoundingSphere();
        return o;
      });
    };
    const D = {};
    const build = () => {
      if (LD.built) return;
      LD.built = true;
      TAG.in = tagTex("משמר נכנס", "rgba(40,90,170,0.92)");
      TAG.out = tagTex("משמר יוצא", "rgba(170,100,20,0.92)");
      // the eight at the table: 0,1 - the new rows; 2,3 - the new spoons; 4,5 - who take the old rows; 6,7 - the old spoons
      D.f = []; for (let i = 0; i < 8; i++) { const F = fig(i + 3, "lechemPriest" + i); mkTag(F); D.f.push(F); }
      // the watches at the dividing - three more of each, standing
      D.extra = []; for (let i = 0; i < 6; i++) { const F = fig(i + 11, "lechemWatch" + i); mkTag(F); D.extra.push(F); }
      D.musaf = fig(17, "lechemMusaf"); mkTag(D.musaf);
      // the rows (stacks of six) and the spoons
      const bA = BK ? split(BK.geo, 0) : null, bB = BK && BK.geoB ? split(BK.geoB, 0) : null;
      const shaped = (m, i) => { if (bA && bB && SH.breadShape && typeof SH.breadShape.shaped === "function") { try { SH.breadShape.shaped(m, bA[i], bB[i]); } catch (_) {} } };
      const rowMesh = (i) => { const m = new Mesh(bA ? bA[i] : new BoxGeometry(0.83, 0.33 * 6, 1), BK ? BK.mat : new MeshStandardMaterial({ color: 0xa2612d })); m.castShadow = true; m.userData.noPick = true; shaped(m, i); G.add(m); return m; };
      D.rows = { nw: [rowMesh(0), rowMesh(1)], old: [rowMesh(0), rowMesh(1)] };
      const gold = new MeshStandardMaterial({ color: 0xffdc86, metalness: 0.85, roughness: 0.3, emissive: 0x6b4a10, emissiveIntensity: 0.45 });
      const white = new MeshStandardMaterial({ color: 0xf4efe2, roughness: 0.95 });
      const spoon = () => {
        const g = new Group();
        const cup = new Mesh(new LatheGeometry([[0, 0], [0.062, 0], [0.07, 0.02], [0.058, 0.08], [0.07, 0.14], [0.066, 0.15], [0.058, 0.15], [0.052, 0.03], [0, 0.03]].map((q) => new Vector2(q[0], q[1])), 14), gold);
        const mound = new Mesh(new SphereGeometry(0.052, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2), white); mound.scale.set(1, 0.55, 1); mound.position.y = 0.13;
        for (const o of [cup, mound]) { o.castShadow = true; o.userData.noPick = true; g.add(o); }
        g.userData.mound = mound;
        G.add(g); return g;
      };
      D.sp = { nw: [spoon(), spoon()], old: [spoon(), spoon()] };
      // LECHEM_SEEN_702: שני גזרי העצים של תמיד של בין הערבים - אמה כל אחד, ועציהם כעצי המערכה שבעבודת הבוקר
      { const lm = tm_freshLogMat(0x000000); D.logs = [0, 1].map(() => { const m = new Mesh(new CylinderGeometry(0.11, 0.125, 1, 12).rotateZ(Math.PI / 2), lm); m.castShadow = true; m.userData.noPick = true; m.visible = false; G.add(m); return m; }); }
      // the smoke of the frankincense on the altar
      D.smoke = new Mesh(new SphereGeometry(0.6, 12, 8), new MeshBasicMaterial({ color: 0xdcd6cc, transparent: true, opacity: 0, depthWrite: false }));
      D.smoke.userData.noPick = true; G.add(D.smoke);
      paintTags();
    };
    // ---- the places (the model's numbers; the house, the ulam and the court here are not moved by WARP_487)
    const TK = SH.tableKit || null;
    const TBL = TK ? TK.TBL : { x: -37, z: -7 }, SX = 3.5 / 6, SPX = 0.08;
    const tTop = () => (TK ? TK.FL + TK.TOP : (floorAt(TBL.x, TBL.z + 1.6, 40) || 22.4) + 1.5);
    const ULAM = { marble: [4, -6.9], gold: [4, 6.9],   // ULAM_NEAR_503 (הערות יוני 12.2026, ב2 27: ״שלחנות האולם הצמד אותם קצת יותר לפתח״): z ±8 -> ±6.9, ועמם עמידת הנושאים
      top: () => (floorAt(4, -9.6, 40) || 22) + 1.74 };
    // ---- the timeline (the written seconds; the screen's are SH.demoSlow times longer)
    const T = { fri: 0, fri2: 11, dawn: 21, gazit: 31, win: 40, walk: 49, marble: 66, lift: 72, inh: 75, at: 88, ex: 90, ex1: 98, spx: 99, spx1: 105, out: 106, gold: 116, gold1: 120, musaf: 121, musaf1: 137, div: 138, div1: 152, eve: 153, doors: 160, end: 168 };
    const rY = () => SH.lechemOrder && SH.lechemOrder.mode === "yose";
    // the routes: [[t, x, z], ...] - each figure walks from point to point between the times; faces where it goes (or `face` when it stands)
    const N0 = [44, -14];
    // LECHEM_EW_502 (יוני, 10.12.2026: ״ההכנסה של לחם הפנים בשבת אינה נכונה טכנית (היה צריך להיכנס ממזרח למערב אין סיכוי מצפון לדרום)״):
    // the rows slide along the table's length - the old drawn off its west end, the new pushed in from its east end after them, ״וטפחו
    // של זה כנגד טפחו של זה״ (Menachot 11:7) - all four rows one line moving west by EW; until now across it, from north to south. The
    // bearers walk beside their rows (the new north of the table, the old south of it). The distance - model choice
    const EW = 4 * (3.5 / 6);
    const R = {};
    // LECHEM_ALTAR_701 (הסריקה הכללית, 23.12.2026): ההדגמה נכתבה לפי המזבח במקומו במשנה. כשבחרו בו באמצע העזרה או בצפון, שמונת הכהנים עמדו עם הלחם על ראש המזבח, וכהן
    // הבזיכין הלך על הרצפה והתפוח עלה באש במקום אחר; וגם המשמר הנכנס עמד על המזבח. AM - לפי המזבח שלפנינו: X, Z - מקום על הכבש ועל ראש המזבח (ולרבי יוסי, במזבח
    // הראשון, שתי אמות מזרחה וארבע צפונה); zN - פניו הצפוניים; tight - אין מקום לעמוד מצפון לו, והשמונה עומדים ממערבו, בדרכם אל האולם. המקומות - בחירת מודל
    const AM = () => {
      const AP = SH.altarPlace, D = AP && AP.dz && typeof AP.dz[AP.current] === "number" ? AP.dz[AP.current] : 12.5, yo = !!(SH.altarMeasures && SH.altarMeasures.mode === "yose");
      return { zN: D - 19.5, tight: D - 19.5 < -12, X: (x) => x + (yo ? 2 : 0), Z: (z) => z + D - 12.5 - (yo ? 4 : 0) };
    };
    const routes = () => {
      const AL = AM();
      const tz = TBL.z, tx = TBL.x, nN = tz - 0.5 - 0.62, nS = tz + 0.5 + 0.62, nN2 = nN - 0.9, nS2 = nS + 0.9;
      // LECHEM_PASS_487 (the demonstrations' check): the eight walk abreast - north of the altar at x 38 (clear of its corner), within the
      // ulam's opening (|z| < 9.4 from x 22 to 12.5) and within the great gate (|z| < 4.4, x -6.5 .. 1.7 - the house's face); round the
      // east end of the tables in the ulam (their west end is a step from the house's face) (until now: through the altar's corner, the opening's side, the marble table and the gate's posts)
      const inDoor = [[-2, -2.4], [-8, -2.6]];
      // the new rows' bearers
      for (const [i, sx] of [[0, -1], [1, 1]]) R[i] = [[T.walk, N0[0] + i * 1.2, N0[1] - 1.5], [T.walk + 3, 38.4, -15.6 + i * 1.2], [T.walk + 11, 17, -8.6 + i * 1.2], [T.walk + 15, 8, -10.2], [T.marble, 4 + sx * SX, -8.45], [T.lift, 4 + sx * SX, -8.45], [T.lift + 1, 5.9 + i * 0.9, -8.45], [T.lift + 2, 5.9 + i * 0.9, -6], [T.lift + 3, 0, i === 0 ? -2.4 : -1.5], ...inDoor.map(([x, z], k) => [T.lift + 4 + k * 1.6, x, z + (i === 0 ? 0 : 0.9)]), [T.inh + 5, -24, -7.8], [T.at - 1, tx + sx * SX + EW, nN], [T.ex - 0.1 + (rY() ? 4.6 : 0), tx + sx * SX + EW, nN], [T.ex1, tx + sx * SX, nN], [T.ex1 + 1, tx + sx * SX, nN], [T.out, tx + sx * SX, nN2], [T.out + 4, -14, -1.5 - i * 0.9], [T.out + 8, -2, -1.5 - i * 0.9], [T.out + 12, 12, -4 - i * 1.2], [T.gold1, 36, -10 - i * 1.2]];
      // the new spoons' bearers: after them, then into the middle
      for (const [i, sx] of [[2, -1], [3, 1]]) R[i] = [[T.walk, N0[0] + 2.4, N0[1] - 1.5 + (i - 2) * 1.2], [T.walk + 4, 38.4, -13.2 + (i - 2) * 1.2], [T.walk + 12, 17, -6.2 + (i - 2) * 1.2], [T.walk + 16, 8, -11.2], [T.marble, 4 + sx * 0.7, -9.6], [T.lift, 4 + sx * 0.7, -9.6], [T.lift + 1.5, 6.6 + (i - 2) * 0.9, -9.6], [T.lift + 2.6, 7.2 + (i - 2) * 0.9, -6.6], [T.lift + 3.5, 0, i === 2 ? -4.2 : -3.3], ...inDoor.map(([x, z], k) => [T.lift + 4.5 + k * 1.6, x, z - 0.9 - (3 - i) * 0.9]), [T.inh + 6, -24.6, -9.0], [T.at, tx + sx * 0.75, nN2], [T.ex1 + 0.6, tx + sx * 0.75, nN2], [T.spx, tx + sx * 0.32, nN], [T.spx1, tx + sx * 0.32, nN], [T.out, tx + sx * 0.75, nN2], [T.out + 4, -14, -3.3 - (i - 2) * 0.9], [T.out + 8, -2, -3.3 - (i - 2) * 0.9], [T.out + 12, 12, -6 - (i - 2) * 1.2], [T.gold1, 36, -6 - (i - 2) * 1.2]];
      // those who take the old: before them, to the south side; out through the gate, then round the gold table's west side, one after the other
      for (const [i, sx] of [[4, -1], [5, 1]]) R[i] = [[T.walk, N0[0] + 3.6, N0[1] + (i - 4) * 1.2], [T.walk + 3, 38.4, -10.6 + (i - 4) * 1.2], [T.walk + 10, 17, -3.6 + (i - 4) * 1.2], [T.walk + 14, 6, -4], [T.walk + 16, -2, 1 + (i - 4)], [T.walk + 18, -8, 1.5 + (i - 4)], [T.walk + 26, tx + sx * SX, nS], [T.ex, tx + sx * SX, nS], [rY() ? T.ex + 3.5 : T.ex1, tx + sx * SX - EW, nS], [T.ex1 + 1, tx + sx * SX - EW, nS], [T.out, tx + sx * SX - EW, nS2], [T.out + 3.2, -14, 1.5 + (i - 4) * 0.9], [T.out + 5, -4, 1.5 + (i - 4) * 0.9], [T.out + 6, 2.6, 1.5 + (i - 4) * 0.9], [T.out + 7, 5.9 + (i - 4) * 0.9, 6], [T.out + 8, 5.9 + (i - 4) * 0.9, 8.45], [T.gold - 1, 4 + sx * SX, 8.45], [T.gold1, 4 + sx * SX, 8.45]];
      for (const [i, sx] of [[6, -1], [7, 1]]) R[i] = [[T.walk, N0[0] + 4.8, N0[1] + (i - 6) * 1.2], [T.walk + 3.5, 38.4, -8.2 + (i - 6) * 1.2], [T.walk + 10.5, 17, -1.2 + (i - 6) * 1.2], [T.walk + 14.5, 6, -1.8], [T.walk + 16.5, -2, 3 + (i - 6)], [T.walk + 18.5, -8, 3.5 + (i - 6)], [T.walk + 26, tx + sx * 0.75, nS2], [T.ex1 + 0.6, tx + sx * 0.75, nS2], [T.spx, tx + sx * 0.32, nS], [T.spx1, tx + sx * 0.32, nS], [T.out, tx + sx * 0.75, nS2], [T.out + 3.2, -14, 3.3 + (i - 6) * 0.9], [T.out + 5, -4, 3.3 + (i - 6) * 0.9], [T.out + 6, 2.6, 3.3 + (i - 6) * 0.9], [T.out + 7, 7.7 + (i - 6) * 0.9, 6], [T.out + 8, 7.7 + (i - 6) * 0.9, 9.6], [T.gold - 1, 4 + sx * 0.7, 9.6], [T.gold1, 4 + sx * 0.7, 9.6]];
      // the musaf's priest with the two spoons: from the ramp's foot up to the altar's top (the Second House's ramp: x 47.5 .. 63.5, its foot at 58)
      R.musaf = [[T.musaf, 55.5, 61], [T.musaf + 3, 55.5, 57], [T.musaf + 12, 55.5, 27.5], [T.musaf1, 55.5, 24.5]].map(([t, x, z]) => [t, AL.X(x), AL.Z(z)]);   // LECHEM_ALTAR_701
      // the dividing: the incoming north of the altar - east of the rings, clear of the benches (seen from above) - the outgoing south of it
      // (east of the ramp) - two rows each
      // LECHEM_BENCH_701: מי שעומד בתוך שדה האיצטבאות עומד על ראש שורה, ולא מעל הרווח שבין שתי שורות - המקום מוזז אל אמצע השורה הקרובה
      // (עד שלושה רבעי אמה). שלושת כהני המשמר היוצא: 70, 72, 74 -> 69.5, 72.4, 75.3 (שלוש שורות, שורה פנויה בין כהן לכהן)
      const rowX = (x, z) => {
        try {
          const B = SH.benches, L = B && B.on && typeof B.rects === "function" ? B.rects() : [];
          let best = x, bd = 0.76;
          for (const r of L) { if (r[1] - r[0] > 1.2 || z < r[2] || z > r[3]) continue; const c = (r[0] + r[1]) / 2, d = Math.abs(c - x); if (d < bd) { bd = d; best = c; } }
          return best;
        } catch (_) { return x; }
      };
      const zD = Math.min(-28, AL.zN - 3), N = [[69, zD], [71, zD], [73, zD], [70, zD - 1.6], [72, zD - 1.6], [74, zD - 1.6]], S = [[69.5, 31], [72.4, 31], [75.3, 31], [71, 32.6], [73, 32.6], [75, 32.6]].map(([x, z]) => [rowX(x, z), z]);   // the second row between the first's
      R.divIn = N; R.divOut = S;
      // LECHEM_SEEN_702 (הסריקה: בשחר, בלשכת הגזית ובערב לא נראה איש שעליו מדברת הכתובית): שתי המשמרות, שלושה מכל אחת, זו מול זו - בשחר ממזרח למזבח, ובלשכת הגזית
      // במקום הפייס; ובין הערבים שניים מן המשמר הנכנס עולים בכבש, ובידם שני גזרי העצים. המקומות - בחירת מודל
      const GZ = -67 + (SH.payisDz != null ? SH.payisDz : 0);
      R.dawnIn = [[79.2, -2.2], [80.3, -3.7], [79.2, -5.2]]; R.dawnOut = [[79.2, 2.2], [80.3, 3.7], [79.2, 5.2]];
      R.gzOut = [[86.3, GZ - 1.7], [84.9, GZ - 1.3], [87.7, GZ - 1.3]]; R.gzIn = [[86.3, GZ + 1.7], [84.9, GZ + 1.3], [87.7, GZ + 1.3]];
      R.eve = [0, 1].map((j) => [[T.eve, 54.6 + j * 1.8, 61.5 + j * 1.9], [T.doors, 54.6 + j * 1.8, 34 + j * 1.9]].map(([t, x, z]) => [t, AL.X(x), AL.Z(z)]));
      if (AL.tight) for (let i = 0; i < 8; i++) if (R[i] && R[i][1]) { R[i][0][1] = 38.9; R[i][0][2] = R[i][1][2]; }   // LECHEM_ALTAR_701
      for (let i = 0; i < 8; i++) if (R[i] && R[i][0]) R[i][0][1] = rowX(R[i][0][1], R[i][0][2]);   // LECHEM_BENCH_701: שמונת הכהנים בעמידתם לפני ההליכה
    };
    const along = (pts, t) => {   // [x, z, yaw, moving]
      if (!pts || !pts.length) return null;
      if (t <= pts[0][0]) { const b = pts[1] || pts[0]; return [pts[0][1], pts[0][2], Math.atan2(b[1] - pts[0][1], b[2] - pts[0][2]), false]; }
      for (let i = 0; i + 1 < pts.length; i++) {
        const a = pts[i], b = pts[i + 1];
        if (t <= b[0]) {
          const u = b[0] > a[0] ? (t - a[0]) / (b[0] - a[0]) : 1, dx = b[1] - a[1], dz = b[2] - a[2], mv = Math.hypot(dx, dz) > 0.05;
          return [a[1] + dx * u, a[2] + dz * u, mv ? Math.atan2(dx, dz) : null, mv];
        }
      }
      const z = pts[pts.length - 1]; return [z[1], z[2], null, false];
    };
    const putFig = (F, x, z, yaw, from) => {
      // LINTEL_701 (הסריקה הכללית, 23.12.2026): בהיכל, באולם ובמעלותיו (x עד 36; רצפתם 22 ומטה) הקרן יורדת מגובה 30 ולא מ־40: בפתח ההיכל היא
      // פגעה במה שמעל הפתח, בגובה 38.4, ואחד הכהנים נראה שם לעשירית שנייה מעל הפתח
      const y = floorAt(x, z, from || (x < 36 ? 30 : 40));
      F.G.position.set(x, y != null ? y : LV.KOH, z);
      if (yaw != null) F.G.rotation.y = yaw;
      F.G.visible = true;
    };
    // the incoming face south (+z) at the table and the outgoing north; at the tables of the ulam, the bearers face the table
    const FACE = { n: 0, s: Math.PI };
    const paintTags = () => {
      if (!D.f) return;
      const sh = SH.lechemWho && SH.lechemWho.mode === "shmuel";
      // Rashi: the eight of the incoming watch; the school of Shmuel: two of each watch in each four
      // one tag over each four when all are of one watch (Rashi), each figure's own when the watches are mixed (the school of Shmuel)
      D.f.forEach((F, i) => { const inc = !sh || i % 2 === 0; F.tag.material.map = inc ? TAG.in : TAG.out; F.inc = inc; F.tag.visible = sh || i % 4 === 0; });
      D.extra.forEach((F, i) => { F.tag.material.map = i < 3 ? TAG.in : TAG.out; F.tag.visible = i === 0 || i === 3; });
      D.musaf.tag.material.map = TAG.in;   // "משמרה הנכנסת עושה ... ובזיכין" (Sukkah 56b)
      for (const F of [...D.f, ...D.extra, D.musaf]) F.tag.material.needsUpdate = true;
    };
    // ---- a thing held before a figure (its frame) or lying at a place
    const holdAt = (obj, F, d, y) => { obj.visible = true; _w.set(0, y, d).applyEuler(F.G.rotation); obj.position.set(F.G.position.x + _w.x, F.G.position.y + y, F.G.position.z + _w.z); obj.rotation.set(0, F.G.rotation.y, 0); };
    const lieAt = (obj, x, y, z) => { obj.visible = true; obj.position.set(x, y, z); obj.rotation.set(0, 0, 0); };
    const HOLD_Y = 1.62, HOLD_D = 0.62;
    // ---- the frame: everything by the clock
    const hideTable = (on) => {   // the table's own loaves and spoons (45-vessels.js), and the loaves on the marble table of the ulam
      if (!TK) return;
      for (const m of [TK.bread, TK.spoons, TK.incense]) if (m) m.visible = !on;
      const ub = ctx2.root.getObjectByName("ulam-table-bread"); if (ub) ub.visible = !on;
    };
    const apply = (t) => {
      if (!LD.built) return;
      const top = tTop(), uTop = ULAM.top(), tx = TBL.x, tz = TBL.z;
      // the eight
      for (let i = 0; i < 8; i++) {
        const F = D.f[i], pts = R[i];
        if (t < T.walk || t > T.div) { F.G.visible = false; continue; }
        const p = along(pts, t);
        let yaw = p[2];
        // standing: by the table in the heichal (the incoming south, the outgoing north), at the tables of the ulam (toward the table)
        if (!p[3]) {
          const atTbl = Math.abs(p[0] - tx) < 3.6 && Math.abs(p[1] - tz) < 3.2, atU = Math.abs(p[0] - 4) < 2 && Math.abs(Math.abs(p[1]) - 8) < 3.4;
          if (atTbl) yaw = p[1] < tz ? FACE.n : FACE.s;
          else if (atU) yaw = p[1] < 0 ? FACE.n : FACE.s;
          else if (yaw == null) yaw = F.G.rotation.y;
        }
        putFig(F, p[0], p[1], yaw);
      }
      // the rows: the new - carried by 0 and 1, on the marble table while it cools, on the table in the heichal; the old - on the table,
      // taken by 4 and 5, on the golden table of the ulam, then to the dividing
      const yose = rY(), exA = T.ex, exB = yose ? T.ex + 3.5 : T.ex1, inA = yose ? T.ex + 4.5 : T.ex, inB = T.ex1;
      for (let k = 0; k < 2; k++) {
        const nw = D.rows.nw[k], od = D.rows.old[k], sx = k === 0 ? -1 : 1, bearer = D.f[k], taker = D.f[4 + k];
        // the new
        if (t < T.walk) nw.visible = false;
        else if (t < T.marble) { holdAt(nw, bearer, HOLD_D, HOLD_Y); handsUnder(bearer, 0.36, HOLD_Y, HOLD_D); }
        else if (t < T.lift) { lieAt(nw, 4 + sx * SX, uTop, ULAM.marble[1]); handsRest(bearer); }
        else if (t < inA) { holdAt(nw, bearer, HOLD_D, HOLD_Y); handsUnder(bearer, 0.36, HOLD_Y, HOLD_D); }
        else if (t < inB) {   // LECHEM_EW_502: pushed in from the east end, along the table, "טפחו של זה כנגד טפחו של זה"
          const u = sm((t - inA) / (inB - inA)), y0 = bearer.G.position.y + HOLD_Y;
          lieAt(nw, tx + sx * SX + EW * (1 - u), y0 + (top - y0) * Math.min(1, u * 4), tz);
          handsUnder(bearer, 0.36, nw.position.y - bearer.G.position.y, Math.max(0.3, Math.abs(nw.position.z - bearer.G.position.z) - 0.35));
        } else { lieAt(nw, tx + sx * SX, top, tz); handsRest(bearer); }
        // the old
        if (t < exA) lieAt(od, tx + sx * SX, top, tz);
        else if (t < exB) {   // LECHEM_EW_502: drawn west along the table, off its west end, into the takers' hands
          const u = sm((t - exA) / (exB - exA)), y1 = taker.G.position.y + HOLD_Y;
          lieAt(od, tx + sx * SX - EW * u, top + (y1 - top) * Math.max(0, u * 2.2 - 1.2), tz + 1.05 * Math.max(0, u * 2.2 - 1.2));
          od.rotation.y = Math.PI; handsUnder(taker, 0.36, od.position.y - taker.G.position.y, Math.max(0.3, Math.abs(od.position.z - taker.G.position.z) - 0.35));
        } else if (t < T.gold) { holdAt(od, taker, HOLD_D, HOLD_Y); handsUnder(taker, 0.36, HOLD_Y, HOLD_D); }
        else if (t < T.div) { lieAt(od, 4 + sx * SX, uTop, ULAM.gold[1]); handsRest(taker); }
        else if (t < T.div1 + 2) { const W = k === 0 ? D.extra[0] : D.extra[3]; holdAt(od, W, HOLD_D, HOLD_Y); handsUnder(W, 0.36, HOLD_Y, HOLD_D); }
        else od.visible = false;
        if (t > T.div1 + 2 || t < T.walk) { if (t >= T.div) { /* gone with the watches */ } }
      }
      // the spoons: the new carried by 2 and 3, set between the rows; the old taken by 6 and 7, on the golden table, then to the altar
      const spA = yose ? T.spx + 3 : T.spx, spB = T.spx1;
      for (let k = 0; k < 2; k++) {
        const nw = D.sp.nw[k], od = D.sp.old[k], sx = k === 0 ? -1 : 1, br = D.f[2 + k], tk = D.f[6 + k];
        if (t < T.walk) nw.visible = false;
        else if (t < spA) { holdAt(nw, br, 0.5, HOLD_Y - 0.05); handsUnder(br, 0.09, HOLD_Y - 0.05, 0.5); }
        else if (t < spB) { const u = sm((t - spA) / (spB - spA)), y0 = br.G.position.y + HOLD_Y - 0.05; lieAt(nw, tx + sx * SPX, y0 + (top - y0) * u, tz - 0.55 * (1 - u)); if (u > 0.9) handsRest(br); else handsUnder(br, 0.09, nw.position.y - br.G.position.y, Math.max(0.3, nw.position.z - br.G.position.z)); }
        else { lieAt(nw, tx + sx * SPX, top, tz); handsRest(br); }
        const oA = T.spx, oB = yose ? T.spx + 2.5 : T.spx1;
        if (t < oA) lieAt(od, tx + sx * SPX, top, tz);
        else if (t < oB) { const u = sm((t - oA) / (oB - oA)), y1 = tk.G.position.y + HOLD_Y - 0.05; lieAt(od, tx + sx * SPX, top + (y1 - top) * u, tz + 0.55 * u); handsUnder(tk, 0.09, od.position.y - tk.G.position.y, Math.max(0.3, tk.G.position.z - od.position.z)); }
        else if (t < T.gold) { holdAt(od, tk, 0.5, HOLD_Y - 0.05); handsUnder(tk, 0.09, HOLD_Y - 0.05, 0.5); }
        else if (t < T.musaf) { lieAt(od, 4 + sx * SPX, uTop, ULAM.gold[1]); handsRest(tk); }
        else if (t < T.musaf1 - 1.5) { holdAt(od, D.musaf, 0.5, HOLD_Y - 0.05); od.position.x += sx * 0.12; handsUnder(D.musaf, 0.2, HOLD_Y - 0.05, 0.5); }
        else { od.visible = false; }
        od.userData.mound.visible = t < T.musaf1 - 1.5;
      }
      // the musaf's priest
      if (t >= T.musaf && t < T.musaf1 + 2) { const p = along(R.musaf, t); putFig(D.musaf, p[0], p[1], p[2] != null ? p[2] : Math.PI, 40); if (t >= T.musaf1 - 1.5) handsRest(D.musaf); }
      else D.musaf.G.visible = false;
      // the smoke of the frankincense
      { const u = (t - (T.musaf1 - 1.5)) / 4, s = D.smoke;
        if (u > 0 && u < 1) { s.visible = true; s.material.opacity = 0.55 * (1 - u); const AL = AM(), y0 = (floorAt(AL.X(55.5), AL.Z(15), 40) || 25) + 0.8; s.position.set(AL.X(55.5), y0 + u * 6, AL.Z(15)); s.scale.setScalar(1 + u * 3); } else s.visible = false; }
      // the watches at the dividing
      for (const m of D.logs) m.visible = false;   // LECHEM_SEEN_702
      for (let i = 0; i < 6; i++) {
        const F = D.extra[i];
        const inc = i < 3, j = i % 3;   // LECHEM_SEEN_702
        if (t >= T.dawn && t < T.gazit) { const q = (inc ? R.dawnIn : R.dawnOut)[j]; putFig(F, q[0], q[1], inc ? 0 : Math.PI, 30); handsRest(F); continue; }
        if (t >= T.gazit && t < T.win) { const q = (inc ? R.gzIn : R.gzOut)[j]; putFig(F, q[0], q[1], inc ? Math.PI : 0, 24); if (i === 3 && t > T.gazit + 0.8 && t < T.win - 1) handsSay(F); else handsRest(F); continue; }
        if (t >= T.eve && t < CUTD && i < 2) { const q = along(R.eve[i], t); putFig(F, q[0], q[1], q[2] != null ? q[2] : Math.PI, 40); holdAt(D.logs[i], F, HOLD_D, HOLD_Y - 0.1); handsUnder(F, 0.3, HOLD_Y - 0.22, HOLD_D); continue; }
        if (t >= CUTD && t <= T.end + 1 && i < 3 && GATE_TK()) {   // המשמר הנכנס מגיף את דלתות ההיכל מבפנים: כל אחד משני הכהנים מאחורי הכנף שלו, וידיו עליה; השלישי עומד ומביט
          if (i === 2) { putFig(F, -12.5, 4.6, Math.PI / 2 + 0.25, 30); handsRest(F); continue; }
          const s = i === 0 ? -1 : 1, a = leafA(t), r = 3.5, mx = Math.cos(a), mz = -s * Math.sin(a), px = -4.5 - r * Math.sin(a), pz = s * (5 - r * Math.cos(a));
          putFig(F, px - 0.82 * mx, pz - 0.82 * mz, Math.atan2(mx, mz), 30);
          if (t < T.doors + 5.2) handsPush(F); else handsRest(F);
          continue;
        }
        if (t < T.div || t > T.eve) { F.G.visible = false; continue; }
        const [x, z] = (i < 3 ? R.divIn : R.divOut)[i % 3 + (i < 3 ? 0 : 0)];
        putFig(F, x, z, i < 3 ? Math.PI : 0);
        if (i !== 0 && i !== 3) handsRest(F);
      }
    };
    // ---- the gates at the end: the incoming watch shuts them (Rashi, Sukkah 56b) - through the gates of the hour (90-entry.js), held
    // LECHEM_SEEN_702: העין בתוך ההיכל, מול השער הגדול, מ־CUTD; הכנפיים הפנימיות כבר אינן צמודות לכותל (מאה מעלות), ונסגרות בארבע שניות. leafA - זווית הכנף הפנימית (0 - סגורה)
    const CUTD = T.doors - 0.4, GATE_TK = () => !SH.greatGate || SH.greatGate.mode !== "yehuda";
    const leafA = (t) => (100 / 180) * Math.PI * (1 - sm((t - T.doors) / 4.4));
    const gates = (t) => {
      const NG = SH.nightGates; if (NG && typeof NG.demoPose === "function") NG.demoPose(t < T.doors ? 1 : 1 - sm((t - T.doors) / 4));
      const GG = SH.greatGate; if (t >= CUTD && GG && typeof GG.pose === "function" && GATE_TK()) GG.pose(Math.acos(1 - 2 * leafA(t) / Math.PI) / Math.PI);
    };
    // ---- the hour of each stage (DEMO_HOUR_487; model choices): Friday afternoon, the dawn, the morning, the musaf, the dividing, the evening
    const HOURS = [[T.fri, 14, "ערב שבת"], [T.dawn, 5.4, "שחר"], [T.gazit, 6.1, "לשכת הגזית"], [T.win, 6.3, "חלונות הבגדים"], [T.walk, 7, "הכנסת הלחם"], [T.musaf, 8.5, "המוספין והבזיכין"], [T.div, 9.5, "חלוקת הלחם"], [T.eve, 14.5, "תמיד של בין הערבים"], [T.doors, 17.8, "נעילת הדלתות"]];
    const hourAt = (t) => { let h = HOURS[0]; for (const q of HOURS) if (t >= q[0]) h = q; return h; };
    // ---- the captions and the eye
    const caps = () => [
      [T.fri, "ערב שבת. ״דרומית מזרחית, היא היתה לשכת עושי לחם הפנים״ (מידות א, ו); ״לישתן ועריכתן בחוץ, ואפיתן בפנים״ (מנחות יא, ב); ״נאפה בערב שבת, ונאכל בשבת״ (מנחות יא, ט)"],
      [T.fri2, "״לא סדור קנים ולא נטילתן דוחה את השבת, אלא נכנס מערב שבת ושומטן ונותנן לארכו של שלחן״ (מנחות יא, ו)"],
      [T.dawn, "שבת בשחר. ״משמרה היוצאת עושה תמיד של שחר ומוספין, משמרה הנכנסת עושה תמיד של בין הערבים ובזיכין״ (סוכה נו:); ״בשבת היו אומרים מזמור שיר ליום השבת״ (תמיד ז, ד)"],
      [T.gazit, "בלשכת הגזית: ״ובשבת מוסיפין ברכה אחת למשמר היוצא... משמר היוצא אומר למשמר הנכנס: מי ששכן את שמו בבית הזה, הוא ישכין ביניכם אהבה ואחוה ושלום וריעות״ (ברכות יב.)"],
      [T.win, "בלשכת פנחס המלביש: ״וכשיכנסו אנשי משמר לעבודה בשבת שלהן פותחין חלונותיהן... וכשיצאו מחזירין הבגדים לחלונותיהן וסותמין״ (רמב״ם כלי המקדש ח, ח)"],
      [T.walk, "״ארבעה כהנים נכנסין, שנים בידם שני סדרים, ושנים בידם שני בזיכים. וארבעה מקדימין לפניהם, שנים לטל שני סדרים, ושנים לטל שני בזיכים״ (מנחות יא, ז)" + (SH.lechemWho && SH.lechemWho.mode === "shmuel" ? " — לתנא דבי שמואל: ״שנים ממשמרה זו, ושנים ממשמרה זו״ (סוכה נו:)" : " — לרש״י: המשמר הנכנס ״מסלקין ומסדרין לחם הפנים״ (סוכה נו:)")],
      [T.marble, "״על של שיש נותנים לחם הפנים בכניסתו״ (מנחות יא, ז) — ברטנורא: ״להראות שמעלין בקדש״; יכין: ״כדי שיתקררו מחום הטבעי של האפייה״"],
      [T.at, rY() ? "רבי יוסי: ״אפלו אלו נוטלין ואלו מניחין, אף זו היתה תמיד״ (מנחות יא, ז); ״אפילו סילק את הישנה שחרית וסידר את החדשה ערבית — אין בכך כלום״ (מנחות צט:)" : "״המכניסים עומדים בצפון, ופניהם לדרום. המוציאין עומדים בדרום, ופניהם לצפון. אלו מושכין ואלו מניחין, וטפחו של זה כנגד טפחו של זה, שנאמר לפני תמיד״ (מנחות יא, ז); ברטנורא: ״ועד שלא יגביהו מן השלחן אלו מניחין״"],
      [T.spx, "ושני הבזיכים: ״ושנים בידם שני בזיכים״ (מנחות יא, ז). מקום עמידתם ליד השלחן — בחירת מודל"],
      [T.out, "״יצאו ונתנו על השלחן של זהב שהיה באולם״ (מנחות יא, ז) — ברטנורא: ״עד שיקטרו בזיכים״"],
      [T.musaf, "המוספין: ״וביום השבת שני כבשים בני שנה תמימם״ (במדבר כח, ט). ״בשבת מקטירין את שני בזיכי לבונה עם המוספין, קדם נסוך היין של מוספין״ (רמב״ם תמידים ומוספין ו, יא); השיר: ״במוספי שבת אומרים שירת האזינו״ (שם ו, ט)"],
      [T.div, "״הנכנסין חולקין בצפון, והיוצאין בדרום. בלגה לעולם חולקת בדרום, וטבעתה קבועה, וחלונה סתומה״ (סוכה ה, ח); ״הנכנס נוטל שש, והיוצא נוטל שש. רבי יהודה אומר, הנכנס נוטל שבע״ (שם) — ברטנורא: ״בשכר הגפת דלתות... ואין הלכה כרבי יהודה״"],
      [T.eve, "בין הערבים: המשמר הנכנס עושה את התמיד — ״שני גזרים של בין הערבים מעלין אותן שני כהנים״ (רמב״ם תמידים ומוספין ב, ג); ״במנחה של שבת אומר אז ישיר משה״ (שם ו, ט)"],
      [T.doors, "״שמשמר הנכנס מגיף הדלתות ערבית שפתח אותן משמר היוצא״ (רש״י סוכה נו:). השעות, מקומות העמידה והדמויות — בחירת מודל"]
    ];
    const keys = () => {
      const tz = TBL.z, tx = TBL.x, ty = tTop();
      const P = (a) => a;   // (WARP_FLOOR_487: the walk itself shows the keys where they are shown - 50-heichal.js)
      const AL = AM(), X = AL.X, Z = AL.Z, zD = Math.min(-28, AL.zN - 3), far = zD < -28;   // LECHEM_ALTAR_701
      const GZD = SH.payisDz != null ? SH.payisDz : 0;
      const cut = (t, a, b) => [[t - 0.1, P(a[0]), P(a[1])], [t - 0.05, P(a[0]), P(a[1])], [t, P(b[0]), P(b[1])], [t + 0.05, P(b[0]), P(b[1])]];   // LECHEM_SEEN_702: חיתוך בין שני מבטים
      const fM = (z) => floorAt(X(55.5), Z(z), 40) || 17, fD = (x, z) => floorAt(x, z, 40) || 16.5;   // the ramp's floor under the musaf's priest; the court's
      return [
        // the bakers' chamber (its roof off): the oven, the baker, the shelves of the loaves (seen in a picture)
        [T.fri, P([1, 30, -50]), P([-7, 18.5, -62.5])], [T.fri2 - 0.5, P([1, 30, -50]), P([-7, 18.5, -62.5])],
        // LECHEM_EYE_503 (הסריקה 12.2026, ב2 22: ״המצלמה בתוך קיר/עמוד״): הקפיצה אל תוך הבית - חלק עשרים של שנייה, ולא חצי שנייה דרך כתליו
        [T.fri2 - 0.47, P([1, 30, -50]), P([-7, 18.5, -62.5])], [T.fri2 - 0.42, P([1, 30, -50]), P([-7, 18.5, -62.5])], [T.fri2 - 0.37, P([tx + 6, ty + 3.5, tz + 6]), P([tx, ty, tz])], [T.fri2, P([tx + 6, ty + 3.5, tz + 6]), P([tx, ty, tz])],
        // LECHEM_SEEN_702: בשחר - שתי המשמרות ממזרח למזבח, והוא וההיכל מאחוריהן (עד כאן המבט הכללי מן המזרח, מאה אמה מהן); בלשכת הגזית - מתוך הלשכה, כמו בסדר הבוקר (עד כאן ממרומים, תשעים
        // אמה מעליה); והמעברים - חיתוך של חלק עשרים של שנייה ולא חצי שנייה דרך הכתלים
        ...cut(T.dawn, [[tx + 6, ty + 3.5, tz + 6], [tx, ty, tz]], [[90.2, 20.8, 2.4], [78, 17.6, 0]]),
        ...cut(T.gazit, [[89.2, 20.6, 1.6], [78, 17.8, 0]], [[86.2, 24.4, -60.7 + GZD], [86.3, 14.9, -67.6 + GZD]]),
        // (עד כאן: עין [83.5, 104.4, -42.1], מטרה [83.5, 15, -82.5] - GAZIT_GAP_603, GAZIT_FULL_603)
        ...cut(T.win, [[85.4, 23.4, -61 + GZD], [86.3, 15.1, -67.4 + GZD]], [[84.8, 21.6, -24.95], [90.3, 21.4, -24.95]]),
        [T.walk - 0.1, P([84.8, 21.6, -24.95]), P([90.3, 21.4, -24.95])], [T.walk - 0.05, P([84.8, 21.6, -24.95]), P([90.3, 21.4, -24.95])],
        // LECHEM_EYE_503 (031: הנושאים מוסתרים מאחורי כותל האולם): המבט על קו הפתח (|z| < 9.4), ומביט פנימה
        AL.tight ? [T.walk, P([37.5, 29, -33]), P([38, 17.5, -14])] : [T.walk, P([58, 30, -30]), P([42, 17, -13])], [T.walk + 8, P([38, 28, -8]), P([18, 19, -8])],
        [T.marble - 1, P([10, 26, -15]), P([4, 23.5, -6.9])], [T.lift + 1, P([10, 26, -15]), P([4, 23.5, -6.9])],
        // LECHEM_GATE_488 (the user, 8.12.2026 13:25, a recording: "נתקע בקיר" - from the marble table into the house the eye went through
        // the house's front wall north of the great gate): onto the gate's line in the ulam, in through the gate (|z| < 4.4, x 1.7 .. -6.5)
        // at a man's eye, after the bearers, and then to the table
        [T.inh - 0.6, P([8.5, LV.HEI + 3.6, -0.8]), P([-6, LV.HEI + 2.6, -2.2])], [T.inh + 2.2, P([-3.5, LV.HEI + 3.5, -0.9]), P([-18, LV.HEI + 2.4, -4])],
        [T.inh + 5.5, P([-14, LV.HEI + 3.8, -1.6]), P([tx, ty, tz])],
        [T.at - 3, P([tx + 7, ty + 3.2, tz + 4]), P([tx, ty, tz])], [T.spx1 + 1, P([tx + 6, ty + 3, tz + 1.5]), P([tx, ty - 0.3, tz])],
        // LECHEM_EYE_503 (055: המבט דרך כנף השער): יוצא בדרך שנכנס - דרך אמצע השער הגדול, בגובה עיני אדם
        [T.out + 1.2, P([-3.5, LV.HEI + 3.5, -0.9]), P([8.5, LV.HEI + 2.6, 0])], [T.out + 2.6, P([8.5, LV.HEI + 3.6, 0]), P([12, LV.HEI + 2, 6])],
        [T.out + 4, P([12, 26, 15]), P([4, 23.5, 6.9])], [T.gold1 + 0.5, P([12, 26, 15]), P([4, 23.5, 6.9])],
        // the musaf's priest followed up the ramp (the eye beside him and behind, its look on him), then the frankincense on the fire
        // LECHEM_EYE_503 (062-063: המבט בעובי הכותל הדרומי, z 72 / 68): מדרום־מערב, בעזרה
        [T.musaf, P([X(39), fM(61) + 8, Z(63)]), P([X(55.5), fM(61) + 1.5, Z(61)])], [T.musaf + 3, P([X(40), fM(57) + 8, Z(60)]), P([X(55.5), fM(57) + 1.5, Z(57)])],
        [T.musaf + 12, P([X(67), fM(27.5) + 8, Z(39)]), P([X(55.5), fM(27.5) + 1.5, Z(27.5)])], [T.musaf1, P([X(67), fM(24.5) + 9, Z(34)]), P([X(55.5), fM(15) + 1, Z(16)])],
        // the dividing: the incoming north of the altar, then the outgoing south of it
        // SOUTH_SEEN_503 (הערות יוני 12.2026, ב2 46; הסריקה 21: ״לא רואים את היציאה לדרום״): הצפון 5 שניות, והדרום - קרוב יותר (12 עד כאן) וארוך יותר (8 שניות)
        ...[T.div, T.div + 5].map((t) => [t, P(far ? [82, fD(71, zD - 0.8) + 8.5, zD - 6] : [71, fD(71, zD - 0.8) + 10, -46]), P([71, fD(71, zD - 0.8) + 1.5, zD - 0.8])]),
        [T.div + 6.5, P([79.5, fD(73, 31.8) + 6.5, 41.5]), P([72.5, fD(72.5, 31.8) + 1.5, 31.8])], [T.div1, P([79.5, fD(73, 31.8) + 6.5, 41.5]), P([72.5, fD(72.5, 31.8) + 1.5, 31.8])],
        // LECHEM_SEEN_702: בין הערבים - אחרי שני הכהנים העולים בכבש; ובהגפת הדלתות - מתוך ההיכל, מול השער הגדול (עד כאן המבט הכללי מן המזרח, חמש עשרה שניות)
        ...cut(T.eve, [[79.5, fD(73, 31.8) + 6.5, 41.5], [72.5, fD(72.5, 31.8) + 1.5, 31.8]], [[X(68), fM(60) + 7, Z(61)], [X(55.5), fM(59) + 2, Z(59)]]),
        ...cut(CUTD, [[X(68), fM(36) + 7, Z(45)], [X(55.5), fM(36) + 2, Z(35.5)]], GATE_TK() ? [[-19.5, LV.HEI + 5.4, 0.8], [-4.5, LV.HEI + 3.6, 0]] : [[-21, LV.HEI + 11, 6], [-2, LV.HEI + 9, 0]]),
        [T.end, P(GATE_TK() ? [-23, LV.HEI + 6.6, 0.8] : [-21, LV.HEI + 11, 6]), P(GATE_TK() ? [-4.5, LV.HEI + 4.2, 0] : [-2, LV.HEI + 9, 0])]
      ];
    };
    // ---- start, stop
    const W = () => SH.walk;
    const leave = () => {
      if (!LD.saved) return;
      LD.saved = null;
      G.visible = false;
      hideTable(false);
      if (SH.demoHour) SH.demoHour.clear();
    };
    const finish = () => { LD.run = false; leave(); };
    const start = () => {
      const Wk = W();
      if (!Wk) return false;
      if (typeof SH.stopDemos === "function") SH.stopDemos("lechemDemo");
      build(); FLC.clear(); routes(); paintTags();
      LD.saved = { at: Date.now() };
      if (SH.openFor) { try { SH.openFor("crt-lishkot-roofs", (T.walk + 2) * 1000 * (SH.demoSlow || 1.5)); } catch (_) {} }   // the bread's chamber, the Gazit and Pinchas' roofs
      hideTable(true);
      G.visible = true;
      LD.run = true;
      apply(0);
      Wk.run(keys(), caps(), finish);
      return true;
    };
    const stop = () => { if (!LD.run) return; const Wk = W(); if (Wk && Wk.on) Wk.stop(); else finish(); };
    ctx2.animated.push(() => {
      if (!LD.run) return;
      const Wk = W(); const t = Math.max(0, Wk && typeof Wk.now === "function" ? Wk.now() : 0);
      apply(t); gates(t);
      if (t >= T.win && t < T.walk && !LD.front && SH.openFor) { LD.front = true; try { SH.openFor("crt-pinchas-front", (T.walk - T.win + 2) * 1000 * (SH.demoSlow || 1.5)); } catch (_) {} }   // Pinchas' chamber: its front wall off, the windows seen
      if (t < T.win) LD.front = false;
      if (SH.demoHour) { const h = hourAt(t); SH.demoHour.set(h[1], h[2], true); }
    });
    const walkEntry = () => (SH.demoStops || []).find((d) => d.id === "walk");
    (SH.demoStops || (SH.demoStops = [])).push({
      id: "lechemDemo", running: () => LD.run, stop,
      pause: () => { const w = walkEntry(); if (w) w.pause(); },
      resume: () => { const w = walkEntry(); if (w) w.resume(); },
      paused: () => { const w = walkEntry(); return !!(w && w.paused()); },
      restart: () => { stop(); start(); }
    });
    // DEMO_HOUR_487 (the user, 8.12.2026 06:16: "376. מאושר, למצות ערבה תעשה בערך ב8:00 בבוקר (היה לאחר התפילה שהיתה בנץ) הכהן גדול
    // בקטורת צריך להיות ב10:00"): the demonstrations of one hour, and the laver's three parts (the evening 18:00, the night 23:00, the morning
    // 04:20 - before the hands' washing and the ashes); all model choices. The rejoicing, the water's libation and the lotteries set theirs
    // by their stages (57-add208.js, 55-payis.js); the Tamid and the showbread their own
    {
      const ONE = [["mes-tevila-demo", 1, "הכהן יורד לבית הטבילה"], ["hei-pish-demo", 5 + 36 / 60, "הכניסה בפשפש"], ["hei-gate-demo", 5 + 40 / 60, "פתיחת השער הגדול"],
        ["aravahDemo", 8, "מצות ערבה — אחר התפילה"], ["hei-yk-entry", 10, "הכהן הגדול בקטורת"], ["simcha-lamps", 19, "המנורות של זהב"]];
      const runs = (id) => (SH.demoStops || []).some((d) => d && d.id === id && typeof d.running === "function" && (() => { try { return d.running(); } catch (_) { return false; } })());
      ctx2.animated.push(() => {
        const DH = SH.demoHour; if (!DH) return;
        if (runs("alt-mukhni-demo")) {
          const L = ctx2.layers || {}, mo = L.mukhniMorning && L.mukhniMorning.visible, ni = L.mukhniNight && L.mukhniNight.visible;
          DH.set(mo ? 4 + 20 / 60 : ni ? 23 : 18, mo ? "המוכני — בבוקר" : ni ? "המוכני — בלילה" : "המוכני — בערב", true);
          return;
        }
        for (const [id, h, lb] of ONE) if (runs(id)) { DH.set(h, lb, true); return; }
      });
    }
    // LECHEM_TEF_488 (the user, 8.12.2026 21:08: "בהדגמה של לחם הפנים וחילוף המשמרות, הכהנים עם תפילין, ובשבת אין לובשים תפילין"; his
    // rule, 22.11.2026: none on Shabbat, a festival, its middle days, nor by night): the priests' tefillin hidden while this Sabbath's
    // demonstration is shown (SH.tefOff - 55-payis.js hides the kit's; the people kit's tefOK). It was built without it
    ctx2.animated.push(() => { const TO = SH.tefOff || (SH.tefOff = new Set()); if (LD.run || G.visible) TO.add("lechem"); else TO.delete("lechem"); });
    SH.lechemDemo = { start, stop, T, D, at: (t) => { build(); routes(); FLC.clear(); G.visible = true; hideTable(true); apply(t); }, done: () => { G.visible = false; hideTable(false); } };
  }
