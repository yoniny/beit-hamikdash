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
    // KANIM_SIDE_702 (יוני, 29.12.2026, 07:05: ״315. מתג״): היכן נתן הכהן את הקנים בערב שבת, ״לארכו של שלחן״ (מנחות יא, ו): על הרצפה, לאורך השלחן - תוספות ורבנו גרשום (צז.), וזו
    // ברירת המחדל; או על השלחן עצמו, מצפון לדרום, באוויר שבין שתי המערכות - תוספות יום טוב ויכין. נקרא בזמן ההדגמה (kanim), וגם הבזיכים וגובה המערכות לפיו
    SH.lechemKanim = SH.lechemKanim || { mode: "floor", set(m) { this.mode = m === "table" ? "table" : "floor"; return this.mode; } };
    const onTbl = () => !!(D.canes && SH.lechemKanim && SH.lechemKanim.mode === "table"), PILE_H = 0.342;   // PILE_H - גובה ערימת הקנים שעל השלחן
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
    // ---- הדמויות. LECHEM_ALIVE_702 (יוני, 28.12.2026: ״בדקת את כל ההדגמות? ואת כל הדברים בעקיפין?״; סריקת ההדגמות, C-034, C-035): עד כאן היו לדמויות שבהדגמה גוף אחד בלי מותניים,
    // הן החליקו בלי צעדים, קפצו מכיוון לכיוון, והלחם עבר מן היד אל השלחן ברגע אחד - וזרועותיהן עברו דרך הלחם. עכשיו: ערכת הדמות המשותפת (shared/frag/fig-kit.js) - פוסעים,
    // פונים בהדרגה, מתכופפים; המערכה נישאת על שתי כפות משני צדיה, ומורדת אל השלחן ומורמת ממנו בידיים
    const KK = SH.priestKit;
    if (!KK || !KK.handWr || typeof tm_figKit !== "function") { console.warn("[lechem] no priest kit"); return; }
    const FK = tm_figKit(ctx2, KK, G), KF = FK.KF;
    const _v1 = new Vector3(), _w = new Vector3(), _q1 = new Quaternion(), _q2 = new Quaternion();
    const handQ = (sd, F, N) => {
      const Fh = new Vector3(0, -1, 0), Nh = new Vector3(-sd * Math.sin(0.95), 0, -Math.cos(0.95)), Bh = new Vector3().crossVectors(Fh, Nh);
      const Fn = F.clone().normalize(), Nt = N.clone().addScaledVector(Fn, -N.dot(Fn)).normalize(), Bt = new Vector3().crossVectors(Fn, Nt);
      return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(Fn, Nt, Bt).multiply(new Matrix4().makeBasis(Fh, Nh, Bh).transpose()));
    };
    const two = (f) => ({ 1: f(1), "-1": f(-1) });
    const Q_UP = two((sd) => handQ(sd, new Vector3(0, 0, 1), new Vector3(0, 1, 0)));   // palms up, fingers forward
    const Q_PUSH = two((sd) => handQ(sd, new Vector3(0, 1, 0.12), new Vector3(0, 0, 1)));   // LECHEM_SEEN_702: כפות הידיים על הדלת, האצבעות למעלה
    const Q_SIDE = two((sd) => handQ(sd, new Vector3(-sd * 0.72, 0, 0.69), new Vector3(0, 1, 0)));   // הכף תחת שפת המערכה, מן הצד
    const Q_PRESS = two((sd) => handQ(sd, new Vector3(0, -0.12, 1), new Vector3(-sd, 0, 0)));   // הכף על צד המערכה, האצבעות לפניו
    const fig = (n, name) => FK.kohen(n, name || "", null, { waist: true });
    // הידיים: L - [[יד (1 - שמאל, 1- - ימין), מקום פרק היד בעולם, סיבוב במסגרת שלו, צורת הכף], ...]; a - 0 תלויות, 1 במקומן; o.stoop - מתכופף כמה שצריך כדי להגיע
    const hands = (F, L, a, o) => {
      if (!(a > 0.003)) return;
      if (o && o.stoop) FK.stoopFor(F, L.map(([sd, P]) => [sd, P]), a, { top: 1.22 });
      for (const [sd, P, q, pose] of L) {
        const A = F.arms[sd], w = FK.toL(F, P, _v1); if (a < 1) w.lerpVectors(FK.hangW(A), _w.copy(w), a);
        FK.armTo(A, w, null, a > 0.5 ? pose : "rest", a > 0.5 ? FK.POLE_HOLD[sd] : FK.POLE_HANG[sd]);
        if (q) A.hd.quaternion.slerp(FK.qArm(F, q, _q1), a);
      }
    };
    // נקודה בעולם לפי המסגרת הזקופה שלו: x לשמאלו, y מעל רצפתו, z לפניו
    const at3 = (F, x, y, z) => { const q = F.st, c = Math.cos(q.yaw), sn = Math.sin(q.yaw); return new Vector3(q.x + c * x + sn * z, q.y + y, q.z - sn * x + c * z); };
    const handsPush = (F) => hands(F, [1, -1].map((sd) => [sd, at3(F, sd * 0.27, 2.15, 0.52), Q_PUSH[sd], "flat"]), 1);
    const handsSay = (F, a) => hands(F, [[-1, at3(F, -0.42, 1.95, 0.62), Q_UP[-1], "flat"]], a == null ? 1 : a);
    // הבזך: שתי הכפות תחתיו
    const handsCup = (F, o, a, only) => { if (only) { const lo = a * clamp((SP_Y + F.st.y - o.position.y) / 0.36, 0, 1); FK.stoop(F, 0.13 * lo, 0.5 * lo); } hands(F, (only ? [only] : [1, -1]).map((sd) => { const l = FK.toL(F, o.position, new Vector3()), z = Math.max(0.25, l.z - 0.17); return [sd, FK.toW(F, new Vector3(l.x + (only ? 0 : sd * 0.075), l.y - 0.05, z)), Q_UP[sd], "flat"]; }), a); };
    // המערכה (שש חלות, זו על זו): רוחבה חמישה טפחים ואורכה, לפניו, שישה. ביד - הכפות תחת שפתה משני הצדדים; על השלחן (m = 1) - על שני צדיה. brd(x) - כמה היד מול לוח של סניף
    // (0-1): שם הכף שטוחה על הלוח מבחוץ, ואינה עוברת בו
    const LW = 2.5 / 6, CAR_D = 0.92, CAR_Y = 1.72;
    const handsRow = (F, o, m, a, brd) => {
      const l = FK.toL(F, o.position, new Vector3()), f = F.st, c = Math.cos(f.yaw), sn = Math.sin(f.yaw), dx = o.position.x - f.x, dz = o.position.z - f.z, side = c * dx - sn * dz, fw = sn * dx + c * dz, up = o.position.y - f.y; void l;
      hands(F, [1, -1].map((sd) => {
        const X = side + sd * (LW + 0.125 + (0.075 - 0.125) * m), Y = up - 0.05 + 0.2 * m, Z = fw - 0.38 - 0.25 * m, P = at3(F, X, Y, Z), k = brd ? brd(P.x) * m : 0;
        const q = _q2.copy(Q_SIDE[sd]).slerp(Q_PRESS[sd], m).clone(); if (k > 0) { q.slerp(Q_PUSH[sd], k); P.y += 0.16 * k; }
        return [sd, P, q, "flat"];
      }), a, { stoop: true });
    };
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
        const cup = new Mesh(new LatheGeometry(tm_vkCurve([[0, 0], [0.062, 0], [0.07, 0.02], [0.058, 0.08], [0.07, 0.14], [0.066, 0.15], [0.058, 0.15], [0.052, 0.03], [0, 0.03]]).map((q) => new Vector2(q[0], q[1])), 26), gold);
        const mound = new Mesh(new SphereGeometry(0.052, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2), white); mound.scale.set(1, 0.55, 1); mound.position.y = 0.13;
        for (const o of [cup, mound]) { o.castShadow = true; o.userData.noPick = true; g.add(o); }
        g.userData.mound = mound;
        G.add(g); return g;
      };
      D.sp = { nw: [spoon(), spoon()], old: [spoon(), spoon()] };
      // LECHEM_SEEN_702: שני גזרי העצים של תמיד של בין הערבים - אמה כל אחד, ועציהם כעצי המערכה שבעבודת הבוקר
      { const lm = tm_freshLogMat(0x000000); D.logs = [0, 1].map(() => { const m = new Mesh(new CylinderGeometry(0.11, 0.125, 1, 12).rotateZ(Math.PI / 2), lm); m.castShadow = true; m.userData.noPick = true; m.visible = false; G.add(m); return m; }); }
      // the smoke of the frankincense on the altar
      D.smoke = tm_puffs(G, 8);   // LECHEM_ALIVE_702: תפיחות של עשן (עד כאן כדור חלק)
      // שני בגדים מקופלים, בלשכת פנחס המלביש: היוצאים מחזירים והנכנסים נוטלים
      D.cloth = [0, 1].map((i) => { const m = new Mesh(tm_foldG(0.82, 0.24, 0.6, 4, 11 + i), new MeshStandardMaterial({ color: 0xf2ecdc, roughness: 0.9, emissive: 0x302b22 })); m.castShadow = true; m.userData.noPick = true; m.visible = false; G.add(m); return m; });
      // KANIM_FRIDAY_702: הסניפים לבדם, ועשרים ושמונה הקנים - שבערב שבת הכהן שומט אותם מבין הלחמים (עד כאן נראה השלחן לבדו, והקנים נשארו בו כל השבת)
      if (TK && TK.parts) {
        const Pt = TK.parts(), GM = TK.rig.material;
        D.posts = new Mesh(Pt.box.posts, GM); D.posts.position.set(TBL.x, TK.FL, TBL.z); D.posts.castShadow = true; D.posts.userData.noPick = true; G.add(D.posts); if (SH.breadShape && SH.breadShape.shaped) SH.breadShape.shaped(D.posts, Pt.box.posts, Pt.boat.posts);
        D.canes = new InstancedMesh(Pt.box.tube, GM.clone(), 28); D.canes.material.side = DoubleSide; D.canes.frustumCulled = false; D.canes.castShadow = true; D.canes.userData.noPick = true; G.add(D.canes); if (SH.breadShape && SH.breadShape.shaped) SH.breadShape.shaped(D.canes, Pt.box.tube, Pt.boat.tube);
        // הסדר: שלושת האחרונים - הקנים שתחת החלה הרביעית במערכה המזרחית, בגובה כתפיו; כל השאר כבר מונחים
        const last = (q) => q[0] > 0 && Math.abs(q[2] - 2) < 0.1 ? 1 : 0; D.caneAt = { box: Pt.box.at.slice().sort((a, b) => last(a) - last(b)), boat: Pt.boat.at.slice().sort((a, b) => last(a) - last(b)) };
      }
      paintTags();
    };
    // ---- the places (the model's numbers; the house, the ulam and the court here are not moved by WARP_487)
    const TK = SH.tableKit || null;
    const TBL = TK ? TK.TBL : { x: -37, z: -7 }, SX = 3.5 / 6, SPX = 0.08;
    const tTop = () => (TK ? TK.FL + TK.TOP : (floorAt(TBL.x, TBL.z + 1.6, 40) || 22.4) + 1.5);
    const ULAM = { marble: [4, -6.9], gold: [4, 6.9],   // ULAM_NEAR_503 (הערות יוני 12.2026, ב2 27: ״שלחנות האולם הצמד אותם קצת יותר לפתח״): z ±8 -> ±6.9, ועמם עמידת הנושאים
      top: () => (floorAt(4, -9.6, 40) || 22) + 1.74 };
    // ---- the timeline (the written seconds; the screen's are SH.demoSlow times longer)
    const T = { fri: 0, fri2: 11, dawn: 21, gazit: 31, win: 40, walk: 49, marble: 66, lift: 72, inh: 75, at: 88, ex: 90, ex1: 98, spx: 100.9, spx1: 105.4, out: 106, gold: 121, gold1: 125, musaf: 126, musaf1: 142, div: 145, div1: 159, eve: 160, doors: 167, end: 175 };   // LECHEM_ALIVE_702: חמש שניות נוספו ליציאה - עד כאן רצו עם הלחם (שמונה אמות לשנייה)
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
    const timed = (L) => { let i = 0; while (i < L.length - 1) { let j = i + 1; while (L[j][0] == null) j++; if (j > i + 1) { const d = [0]; for (let k = i + 1; k <= j; k++) d.push(d[d.length - 1] + Math.hypot(L[k][1] - L[k - 1][1], L[k][2] - L[k - 1][2])); for (let k = i + 1; k < j; k++) L[k][0] = L[i][0] + (L[j][0] - L[i][0]) * d[k - i] / Math.max(1e-6, d[j - i]); } i = j; } return L; };
    // SPOONS_FIRST_702 (29.12.2026): הבזיכים הישנים ניטלים לפני שהמערכות נמשכות - עד כאן נמשכה המערכה המזרחית לאורך השלחן דרך שני הבזיכים, שעמדו עוד בין המערכות. איזה מהם קודם - לא
    // מצאנו מקור; בחירת מודל. והבזך עובר בין המערכות באוויר שביניהן (SPO), ולא דרך החלות
    const SPK0 = T.at - 2.8, SPK1 = T.at - 1.1;
    const UZ = 1.02, SPZ = 0.88;   // כמה רחוק מאמצע השלחן עומד הנושא: באולם; ונותן הבזיכים בהיכל (שידו תגיע אל בין המערכות)
    const routes = () => {
      const AL = AM();
      const tz = TBL.z, tx = TBL.x, nN = tz - 0.5 - 0.62, nS = tz + 0.5 + 0.62, nN2 = nN - 0.9, nS2 = nS + 0.9;
      // LECHEM_PASS_487 (the demonstrations' check): the eight walk abreast - north of the altar at x 38 (clear of its corner), within the
      // ulam's opening (|z| < 9.4 from x 22 to 12.5) and within the great gate (|z| < 4.4, x -6.5 .. 1.7 - the house's face); round the
      // east end of the tables in the ulam (their west end is a step from the house's face) (until now: through the altar's corner, the opening's side, the marble table and the gate's posts)
      // LECHEM_APART_702 (סריקת ההדגמות, M-088): איש אינו עובר בתוך חברו. עד כאן הוליכו נקודות משותפות שניים־שניים אל אותו מקום (ליד הפתח 0.09 אמה זה מזה), נותני הבזיכים עברו דרך
      // נושאי המערכות ליד השלחן, וכתף אחת עברה במזוזת השער. לכל אחד עכשיו שביל משלו, אמה לפחות מחברו: בכניסה - נוטלי הבזיכים (6, 7), אחריהם נוטלי המערכות (4, 5), אחריהם נושאי
      // החדשות (0, 1) ונושאי הבזיכים (2, 3) מצפונם; ואחרי שנדחפו המערכות פונים 0 ו־1 אל שני צדי השלחן, ומפנים מקום. בשער - עד 4.2 מאמצעו. נמדד בכל עשרים החלקים של השנייה
      const uM = ULAM.marble[1] - UZ, uG = ULAM.gold[1] + UZ, _ = null, yo = rY() ? 4.6 : 0, n0 = N0[0], z0 = N0[1], SPX2 = 0.45, rl = T.ex1 + (typeof onTbl === "function" && onTbl() ? 1.5 : 0.9);   // rl - ידיהם של 0 ו־1 כבר עזבו את המערכות
      // the new rows' bearers
      R[0] = timed([[T.walk, n0, z0 - 1.5], [_, 38.4, -13.2], [_, 17, -6.2], [_, 8, -8.1], [T.marble, 4 - SX, uM], [T.lift, 4 - SX, uM], [_, 5.9, uM - 0.2], [_, 5.9, -5.6], [_, 1.9, -1.4], [_, -2, -1.4], [_, -8, -1.5], [_, -30, -7.5], [T.at - 1, tx - SX + EW, nN], [T.ex - 0.1 + yo, tx - SX + EW, nN],
        [T.ex1, tx - SX, nN], [rl, tx - SX, nN], [rl + 1.2, tx - 2.4, nN - 0.6], [T.out + 1.1, tx - 2.4, nN - 0.6], [_, -14, -1.4], [_, 2.4, -1.4], [_, 12, -3], [T.gold1, 21, -4]]);
      R[1] = timed([[T.walk, n0 + 1.2, z0 - 1.5], [_, 38.4, -12], [_, 17, -5], [_, 9, -7.5], [T.marble, 4 + SX, uM], [T.lift, 4 + SX, uM], [_, 7.1, uM - 0.2], [_, 7.1, -5], [_, 1.9, -0.2], [_, -2, -0.2], [_, -8, -0.3], [_, -28.6, -6.8], [T.at - 1, tx + SX + EW, nN], [T.ex - 0.1 + yo, tx + SX + EW, nN],
        [T.ex1, tx + SX, nN], [rl, tx + SX, nN], [rl + 1.2, tx + 2.4, nN - 0.6], [T.out, tx + 2.4, nN - 0.6], [_, -14, -1.2], [_, 2.4, -1.2], [_, 12, -3.4], [T.gold1, 26, -5]]);
      // the new spoons' bearers: north of them, then into the middle
      for (const [i, sx] of [[2, -1], [3, 1]]) { const k = i - 2;
        R[i] = timed([[T.walk, n0 + 2.4, z0 - 1.5 + k * 1.2], [_, 38.4, -15.6 + k * 1.2], [_, 17, -8.6 + k * 1.2], [_, 8 + k * 1.2, -9.7 + k * 0.7], [T.marble, 4 + sx * 0.7, uM - 1.5], [T.lift + 0.6, 4 + sx * 0.7, uM - 1.5], [_, 6.5 + k * 1.2, uM - 1.5], [_, 6.5 + k * 1.2, -6 + k * 0.4], [_, 1.9, -3.8 + k * 1.2],
          [_, -2, -3.8 + k * 1.2], [_, -8, -3.9 + k * 1.2], [_, -26 + k * 1.6, -8.9 + k * 0.3], [T.at, tx + sx * 0.75, nN2], [T.spx - 1, tx + sx * 0.75, nN2], [T.spx, tx + sx * SPX2, tz - SPZ], [T.spx1 + 0.4, tx + sx * SPX2, tz - SPZ], [T.out + 0.6, tx + sx * 0.8, nN2 + 0.15], [_, -14, -3.7 + (1 - k) * 0.9], [_, 2.4, -3.7 + (1 - k) * 0.9], [_, 12, -6.4 + (1 - k) * 1.1], [T.gold1, 26, -8.4 + (1 - k) * 1.2]]); }
      // those who take the old spoons: first of all, to the middle of the south side; out before the rows, to the golden table
      for (const [i, sx] of [[6, -1], [7, 1]]) { const k = i - 6;
        R[i] = timed([[T.walk, n0 + 3.6, z0 + k * 1.2], [_, 38.4, -10.6 + k * 1.2], [_, 17, -3.6 + k * 1.2], [_, 6, -3.4 + k * 1.2], [_, -2, -1.2 + k * 1.2], [_, -8, -1.2 + k * 1.2], [_, -34.2 + k * 1.2, -5.3], [T.walk + 29, tx + sx * SPX2, tz + SPZ], [SPK1 + 0.1, tx + sx * SPX2, tz + SPZ], [SPK1 + 1.1, tx + sx * 0.75, nS2],
          [T.out - 1, tx + sx * 0.75, nS2], [_, -14, 3.2 + k], [_, 2.4, 3.2 + k * 0.95], [T.gold - 1.6, 4 + sx * 0.5, ULAM.gold[1] - SPZ - 0.9], [T.gold - 0.4, 4 + sx * SPX2, ULAM.gold[1] - SPZ], [T.gold1 + 0.6, 4 + sx * SPX2, ULAM.gold[1] - SPZ]]); }
      // those who take the old rows: after them, beside the table, and in when the spoons are out; out through the gate, then round the gold table's east end, one after the other
      for (const [i, sx] of [[4, -1], [5, 1]]) { const k = i - 4;
        R[i] = timed([[T.walk, n0 + 4.8, z0 + k * 1.2], [_, 38.4, -8.2 + k * 1.2], [_, 17, -1.2 + k * 1.2], [_, 6, -1 + k * 1.2], [_, -2, 1.2 + k * 1.2], [_, -8, 1.2 + k * 1.2], [_, -36.8 + k * 2.6, -4.4], [T.walk + 30.6, tx + sx * 1.46, nS + 0.12], [SPK1 + 0.8, tx + sx * 1.46, nS + 0.12], [T.ex - 1.45, tx + sx * SX, nS], [T.ex, tx + sx * SX, nS],
          [rY() ? T.ex + 3.5 : T.ex1, tx + sx * SX - EW, nS], [T.ex1 + 1.2, tx + sx * SX - EW, nS], [T.out - 1.2, tx + sx * SX - EW, nS2], [T.out - 0.4 + (1 - k) * 0.4, tx + sx * SX - EW, nS2], [_, -14, 1 + (1 - k) * 1.2], [_, 2.4, 1 + (1 - k) * 1.2], [_, 5.9 + k, 6], [_, 5.9 + k, uG + 0.3], [T.gold - 0.6, 4 + sx * SX, uG], [T.gold1 + 0.6, 4 + sx * SX, uG]]); }
      // the musaf's priest with the two spoons: from the ramp's foot up to the altar's top (the Second House's ramp: x 47.5 .. 63.5, its foot at 58)
      R.musaf = timed([[T.musaf, 55.5, 58], [_, 55.5, 26], [_, 57.6, 22.4], [T.musaf1 - 1.9, 61.3, 19.9], [T.div, 61.3, 19.9]]).map(([t, x, z]) => [t, AL.X(x), AL.Z(z)]);   // LECHEM_ALIVE_702: עד המערכה הגדולה (עד כאן עמד בראש הכבש, עשרים אמה מן האש)   // LECHEM_ALTAR_701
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
    const gone = (pts, t) => { let d = 0; for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], l = Math.hypot(b[1] - a[1], b[2] - a[2]); if (t >= b[0]) { d += l; continue; } if (t > a[0]) d += l * (t - a[0]) / (b[0] - a[0]); break; } return d; };
    const legs = (F, ph, a) => { const s = Math.sin(ph) * a; for (const sd of [1, -1]) { const q = F.feet[sd]; q.position.z = -sd * s * 0.26; q.position.y = a > 0 ? Math.max(0, -sd * Math.cos(ph)) * 0.08 * a : 0; } };
    const putFig = (F, x, z, yaw, from) => {
      // LINTEL_701 (הסריקה הכללית, 23.12.2026): בהיכל, באולם ובמעלותיו (x עד 36; רצפתם 22 ומטה) הקרן יורדת מגובה 30 ולא מ־40: בפתח ההיכל היא
      // פגעה במה שמעל הפתח, בגובה 38.4, ואחד הכהנים נראה שם לעשירית שנייה מעל הפתח
      const y = floorAt(x, z, from || (x < 36 ? 30 : 40));
      FK.stand(F, x, y != null ? y : LV.KOH, z, yaw != null ? yaw : F.st.yaw, 0); FK.rest(F); legs(F, 0, 0);
    };
    // הליכה: ידיים מתנדנדות (free) או נושאות; כל פסיעה תשע עשיריות האמה
    const step = (F, pts, t, free, back) => { const mv = along(pts, t)[3], ph = gone(pts, t) * Math.PI / 0.9 * (back ? -1 : 1); if (!mv) return; if (free) FK.stroll(F, ph, 1); legs(F, ph, 1); F.G.position.y += Math.abs(Math.cos(ph)) * 0.03; };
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
    const holdAt = (obj, F, d, y) => { obj.visible = true; obj.position.copy(at3(F, 0, y, d)); obj.rotation.set(0, F.st.yaw, 0); };
    const lieAt = (obj, x, y, z) => { obj.visible = true; obj.position.set(x, y, z); obj.rotation.set(0, 0, 0); };
    const HOLD_Y = 1.62, HOLD_D = 0.62, SP_Y = 1.86, SP_D = 0.6;
    const _pa = new Vector3(), _pb = new Vector3();
    const mixAt = (obj, a, b, u, minY) => { obj.position.lerpVectors(a, b, sm(u)); if (minY != null) obj.position.y = Math.max(obj.position.y, minY); };
    const win = (t, a, b) => sm((t - a) / (b - a));
    // ---- the frame: everything by the clock
    const hideTable = (on) => {   // the table's own loaves and spoons (45-vessels.js), and the loaves on the marble table of the ulam
      if (!TK) return;
      for (const m of [TK.bread, TK.spoons, TK.incense, ...(D.canes ? [TK.rig, TK.ends] : [])]) if (m) m.visible = !on;
      const ub = ctx2.root.getObjectByName("ulam-table-bread"); if (ub) ub.visible = !on;
    };
    const apply = (t) => {
      if (!LD.built) return;
      const top = tTop(), uTop = ULAM.top(), tx = TBL.x, tz = TBL.z;
      const yose = rY(), exA = T.ex, exB = yose ? T.ex + 3.5 : T.ex1, inA = yose ? T.ex + 4.5 : T.ex, inB = T.ex1, sld = (a, b) => sm((t - a) / (b - a));
      const newX = (k) => tx + (k ? SX : -SX) + EW * (1 - sld(inA, inB)), oldX = (k) => tx + (k ? SX : -SX) - EW * sld(exA, exB);
      // KANIM_SIDE_702: כשהקנים על השלחן, בין המערכות - המערכות מורמות מעליהן כשהן עוברות (rUp), והבזיכים עומדים עליהם (sUp). בחירת מודל
      const TB = onTbl(), sUp = TB ? PILE_H : 0, rUp = TB ? (PILE_H + 0.03) * win(t, exA - 0.75, exA) * (1 - win(t, inB, inB + 0.7)) : 0, relN = inB + (TB ? 0.75 : 0.1);
      // לאן פניו: ליד השלחן ובשלחנות האולם - אל השלחן; בצאתו מן ההיכל - אל הקודש, והוא מהלך לאחוריו (רמב״ם בית הבחירה ז, ד, כמו בעבודת הבוקר); ובשאר הדרך - אל הליכתו
      const faceOf = (i, q) => {
        const pts = R[i], p = along(pts, q);
        if (Math.abs(p[0] - tx) < 3.6 && Math.abs(p[1] - tz) < 2.6 && q > (i > 3 ? T.walk + 28.2 : T.at - 4) && q < T.out + (i ? 0.8 : 1.1)) return p[1] < tz ? FACE.n : FACE.s;
        if (!p[3] && Math.abs(p[0] - 4) < 2.4 && Math.abs(Math.abs(p[1]) - 8) < 3.4) return p[1] < (p[1] < 0 ? ULAM.marble[1] : ULAM.gold[1]) ? FACE.n : FACE.s;
        const out = q > T.out - 1 && p[0] < -4 ? Math.PI : 0;
        if (p[2] != null) return p[2] + out;
        for (let j = pts.length - 1; j > 0; j--) if (pts[j][0] <= q && Math.hypot(pts[j][1] - pts[j - 1][1], pts[j][2] - pts[j - 1][2]) > 0.05) return Math.atan2(pts[j][1] - pts[j - 1][1], pts[j][2] - pts[j - 1][2]) + out;
        return Math.atan2(pts[1][1] - pts[0][1], pts[1][2] - pts[0][2]);
      };
      const has = (i, q) => (i < 2 ? q < T.marble + 0.6 || (q > T.lift - 1 && q < T.ex1 + 0.6) : i < 4 ? q < T.spx1 + 0.4 : i < 6 ? q > T.ex - 1.4 && q < T.gold + 1.6 : q > SPK0 - 0.4 && q < T.gold + 1.4);   // ידיו עסוקות
      // the eight
      for (let i = 0; i < 8; i++) {
        const F = D.f[i], pts = R[i];
        if (t < T.walk || t > T.musaf) { F.G.visible = false; continue; }
        const p = along(pts, t); let x = p[0];
        if (i < 2 && t > inA - 0.1 && t < inB) x = newX(i); if ((i === 4 || i === 5) && t > exA && t < exB) x = oldX(i - 4);
        putFig(F, x, p[1], FK.softYaw((q) => faceOf(i, q), t, 0.36));
        step(F, pts, t, !has(i, t), t > T.out - 1 && p[0] < -4);
      }
      // המערכות: החדשות - בידי 0 ו־1; על שלחן השיש (יורדות אליו בידיים ומורמות ממנו); ועל השלחן שבהיכל - נדחפות לאורכו ממזרח. הישנות - נמשכות למערב אל ידי 4 ו־5, ועל שלחן הזהב
      const brd = (X) => 1 - clamp((Math.abs(Math.abs(X - tx) - SX) - LW) / 0.09, 0, 1);
      for (let k = 0; k < 2; k++) {
        const nw = D.rows.nw[k], od = D.rows.old[k], sx = k === 0 ? -1 : 1, bearer = D.f[k], taker = D.f[4 + k];
        // the new
        if (t < T.walk) nw.visible = false;
        else {
          const mTbl = _pb.set(4 + sx * SX, uTop, ULAM.marble[1]);
          holdAt(nw, bearer, CAR_D, CAR_Y);
          if (t < T.marble) handsRow(bearer, nw, 0, 1);
          else if (t < T.lift) {
            const u = Math.min(1, (t - T.marble) / 1.3) - Math.max(0, (t - (T.lift - 1.1)) / 1.1), a = t < T.marble + 1.3 ? 1 : t < T.lift - 1.7 ? 1 - win(t, T.marble + 1.4, T.marble + 2) : win(t, T.lift - 1.7, T.lift - 1.1);
            mixAt(nw, _pa.copy(nw.position), mTbl, u, uTop); nw.rotation.y = 0; handsRow(bearer, nw, sm(u), a);
          } else if (t < inA - 1.1) handsRow(bearer, nw, 0, 1);
          else if (t < inB) {   // LECHEM_EW_502: pushed in from the east end, along the table, "טפחו של זה כנגד טפחו של זה"
            const u = clamp((t - (inA - 1.1)) / 1, 0, 1); mixAt(nw, _pa.copy(nw.position), _pb.set(newX(k), top + rUp, tz), u, top); nw.rotation.y = 0; handsRow(bearer, nw, sm(u), 1, brd);
          } else { lieAt(nw, tx + sx * SX, top + rUp, tz); handsRow(bearer, nw, 1, 1 - win(t, relN, relN + 0.7), brd); }
        }
        // the old
        if (t < exB) { lieAt(od, oldX(k), top + rUp, tz); if (t > exA - 1.4) handsRow(taker, od, 1, win(t, exA - 1.4, exA - 0.5), brd); }   // LECHEM_EW_502: drawn west along the table, off its west end, into the takers' hands
        else if (t < T.gold) { holdAt(od, taker, CAR_D, CAR_Y); const u = 1 - clamp((t - exB) / 1, 0, 1); if (u > 0) { mixAt(od, _pa.copy(od.position), _pb.set(tx + sx * SX - EW, top + rUp, tz), u); } handsRow(taker, od, sm(u), 1); }
        else if (t >= T.musaf && t < T.div) lieAt(od, 4 + sx * SX, uTop, ULAM.gold[1]);
        else if (t < T.div) { const u = clamp((t - T.gold) / 1.3, 0, 1); holdAt(od, taker, CAR_D, CAR_Y); mixAt(od, _pa.copy(od.position), _pb.set(4 + sx * SX, uTop, ULAM.gold[1]), u, uTop); od.rotation.y = Math.PI; if (u >= 1) od.position.copy(_pb); handsRow(taker, od, sm(u), 1 - win(t, T.gold + 1.4, T.gold + 2)); }
        else if (t >= T.div1 + 2) od.visible = false;
      }
      // the spoons: the new carried by 2 and 3, set between the rows; the old taken by 6 and 7, on the golden table, then to the altar. ביד אחת - זו שלצד אמצע השלחן
      // SPO - פי האוויר שבין המערכות, מעט חוץ מן הסניפין: משם ועד אמצע השלחן הבזך הולך ביניהן, ומשם - אל ידי הנושא
      const spB = T.spx1 - 1.6, spG = (S, sx) => new Vector3(tx + sx * 0.055, top + sUp + 0.46, tz + S * 0.66), spL = (sx) => new Vector3(tx + sx * SPX, top + sUp, tz);
      const spAt = (o, S, sx, p, w) => { const a = spL(sx).lerp(spG(S, sx), sm(p)); a.y += 0.1 * Math.sin(Math.PI * clamp(p, 0, 1)); o.position.lerpVectors(a, _pa.copy(o.position), sm(w)); };
      for (let k = 0; k < 2; k++) {
        const nw = D.sp.nw[k], od = D.sp.old[k], sx = k === 0 ? -1 : 1, br = D.f[2 + k], tk = D.f[6 + k], hN = k === 0 ? 1 : -1, hO = -hN;
        if (t < T.walk) nw.visible = false;
        else {
          holdAt(nw, br, SP_D, SP_Y); const p = 1 - clamp((t - T.spx - 0.15) / (spB - T.spx - 0.15), 0, 1); if (t > T.spx - 0.6) { spAt(nw, -1, sx, p, 1 - (t - T.spx + 0.6) / 0.75); nw.rotation.y = 0; }
          if (t < T.spx - 0.3) handsCup(br, nw, 1); else handsCup(br, nw, 1 - win(t, spB + 0.1, spB + 0.8), hN);
        }
        if (t < T.gold + 0.4) {
          holdAt(od, tk, SP_D, SP_Y);
          if (t < SPK0) { lieAt(od, tx + sx * SPX, top + sUp, tz); if (t > SPK0 - 0.6) handsCup(tk, od, win(t, SPK0 - 0.6, SPK0), hO); }
          else if (t < SPK1 + 1.05) { spAt(od, 1, sx, (t - SPK0) / (SPK1 - SPK0), (t - SPK1 - 0.1) / 0.95); handsCup(tk, od, 1, hO); }
          else handsCup(tk, od, 1);
        }
        else if (t < T.musaf) { holdAt(od, tk, SP_D, SP_Y); const u = clamp((t - T.gold - 0.4) / 1, 0, 1); mixAt(od, _pa.copy(od.position), _pb.set(4 + sx * SPX, uTop, ULAM.gold[1]), u, uTop); handsCup(tk, od, 1 - win(t, T.gold + 1.5, T.gold + 2.1), hN); }
        else if (t >= T.musaf1 - 1.5) od.visible = false;
        od.userData.mound.visible = t < T.musaf1 - 1.5;
      }
      // the musaf's priest: שני הבזיכים, אחד בכל יד
      if (t >= T.musaf && t < T.div) {   // STAY_702 (M-113): עד המבט הבא (עד כאן נעלם לעינינו על המזבח, שנייה לפניו)
        const p = along(R.musaf, t), F = D.musaf; putFig(F, p[0], p[1], FK.softYaw((q) => { const r = along(R.musaf, q); return r[2] != null ? r[2] : Math.PI; }, t, 0.3), 40); step(F, R.musaf, t, false);
        const g = t - (T.musaf1 - 1.5), th = g > -0.9 ? Math.sin(Math.PI * clamp((g + 0.9) / 1.7, 0, 1)) : 0;   // ומטיל את הלבונה על האש
        for (const [k, sd] of [[0, 1], [1, -1]]) { const od = D.sp.old[k]; if (g < 0) { od.visible = true; od.position.copy(at3(F, sd * 0.2, SP_Y + 0.22 * th, SP_D + 0.2 * th)); od.rotation.set(0.9 * th, F.st.yaw, 0); } hands(F, [[sd, at3(F, sd * 0.2, SP_Y - 0.05 + 0.22 * th, SP_D - 0.17 + 0.2 * th), Q_UP[sd], "flat"]], g < 0.3 ? 1 : 1 - win(g, 0.3, 1)); }
      } else D.musaf.G.visible = false;
      // the smoke of the frankincense
      { const u = (t - (T.musaf1 - 1.5)) / 5, AL = AM(); if (u > 0 && u < 1) D.smoke.set(u, AL.X(61.5), (floorAt(AL.X(61.3), AL.Z(19.9), 40) || 25) + 3.0, AL.Z(17.2), 6); else D.smoke.set(2, 0, 0, 0, 1); }
      // the watches at the dividing
      for (const m of D.logs) m.visible = false;   // LECHEM_SEEN_702
      for (const m of D.cloth) m.visible = false;
      kanim(t);
      for (let i = 0; i < 6; i++) {
        const F = D.extra[i];
        const inc = i < 3, j = i % 3;   // LECHEM_SEEN_702
        if (t >= T.dawn && t < T.gazit) { const q = (inc ? R.dawnIn : R.dawnOut)[j]; putFig(F, q[0], q[1], inc ? 0 : Math.PI, 30); continue; }
        if (t >= T.gazit && t < T.win) { const q = (inc ? R.gzIn : R.gzOut)[j]; putFig(F, q[0], q[1], inc ? Math.PI : 0, 24); if (i === 3) handsSay(F, win(t, T.gazit + 0.6, T.gazit + 1.4) * (1 - win(t, T.win - 1.6, T.win - 0.9))); continue; }
        if (t >= T.win && t < T.walk) {   // LECHEM_ALIVE_702: אצל השולחן שתחת החלונות - איש המשמר היוצא מניח את בגדו המקופל, ואיש המשמר הנכנס נוטל את שלו (עד כאן - החלונות לבדם, תשע שניות)
          if (i !== 0 && i !== 3) { F.G.visible = false; continue; }
          const t0 = T.win + WIN_CUT, m = D.cloth[i ? 1 : 0]; putFig(F, 88.5, i ? -22.55 : -24.15, Math.PI / 2, 18);
          const tab = _pb.set(89.48, 15.29 + (i ? 0.3 : 0), i ? -23.1 : -23.75), u = i ? 1 - win(t, t0 + 0.8, t0 + 2.2) : win(t, t0 + 1.9, t0 + 3.2);   // 1 - בידיו
          m.visible = true; m.rotation.set(0, F.st.yaw, 0); m.position.copy(at3(F, 0, 1.72, 0.66)); m.position.lerpVectors(tab, m.position, u); m.position.y += 0.18 * Math.sin(Math.PI * u);
          const a = i ? 1 - win(t, t0 + 2.4, t0 + 3) : win(t, t0 + 1.2, t0 + 1.9);
          hands(F, [1, -1].map((sd) => { const l = FK.toL(F, m.position, new Vector3()); return [sd, FK.toW(F, new Vector3(l.x + sd * 0.4, l.y + 0.02, Math.max(0.3, l.z - 0.2))), Q_SIDE[sd], "flat"]; }), a, { stoop: true });
          continue;
        }
        if ((i === 3 || (i === 4 && onTbl())) && t >= T.fri2 && t < T.dawn) continue;   // kanim
        if (t >= T.eve && t < CUTD && i < 2) { const q = along(R.eve[i], t); putFig(F, q[0], q[1], q[2] != null ? q[2] : Math.PI, 40); step(F, R.eve[i], t, false); holdAt(D.logs[i], F, 0.55, 1.82); hands(F, [1, -1].map((sd) => [sd, at3(F, sd * 0.3, 1.64, 0.4), Q_UP[sd], "flat"]), 1); continue; }
        if (t >= CUTD && t <= T.end + 1 && i < 3 && GATE_TK()) {   // המשמר הנכנס מגיף את דלתות ההיכל מבפנים: כל אחד משני הכהנים מאחורי הכנף שלו, וידיו עליה; השלישי עומד ומביט
          if (i === 2) { putFig(F, -12.5, 4.6, Math.PI / 2 + 0.25, 30); continue; }
          const s = i === 0 ? -1 : 1, a = leafA(t), r = 3.5, mx = Math.cos(a), mz = -s * Math.sin(a), px = -4.5 - r * Math.sin(a), pz = s * (5 - r * Math.cos(a));
          putFig(F, px - 0.82 * mx, pz - 0.82 * mz, Math.atan2(mx, mz), 30);
          if (a > 0.02 && t > T.doors) legs(F, (leafA(T.doors) - a) * r * Math.PI / 0.9, 1);
          if (t < T.doors + 5.2) handsPush(F);
          continue;
        }
        if (t < T.div || t > T.eve) { F.G.visible = false; continue; }
        const [x, z] = (i < 3 ? R.divIn : R.divOut)[j];
        putFig(F, x, z, i < 3 ? Math.PI : 0);
        if (j === 0) { const od = D.rows.old[i ? 1 : 0]; if (t < T.div1 + 2) { holdAt(od, F, CAR_D, CAR_Y); handsRow(F, od, 0, 1); } }
      }
    };
    const WIN_CUT = 4.4;
    // KANIM_FRIDAY_702: ״אלא נכנס מערב שבת ושומטן ונותנן לארכו של שלחן״ (מנחות יא, ו): עשרים וחמישה קנים כבר מונחים, והכהן שומט את שלושת האחרונים - אוחז בקצה הקנה, מושך אותו מבין החלות
    // אליו, מפנה אותו לאורך השלחן ומניחו אצל חבריו. מקומם: ״על גבי הרצפה״, לאורך השלחן (רבנו גרשום, מנחות צז.; תוספות שם, ד״ה לאורכו). יש אומרים: על השלחן, בין שתי המערכות (תוספות יום טוב שם)
    const dirL = (F, v) => { const c = Math.cos(F.st.yaw), sn = Math.sin(F.st.yaw), x = c * v.x - sn * v.z, z = sn * v.x + c * v.z, b = F.bw; return b ? new Vector3(x, v.y * b.c + z * b.s, -v.y * b.s + z * b.c) : new Vector3(x, v.y, z); };
    const fist = (F, sd, P, ax, a) => {
      if (!(a > 0.003)) return; const A = F.arms[sd], S0 = FK.toW(F, A.S0, new Vector3());
      FK.holdAt(F, sd, FK.toL(F, P, new Vector3()), dirL(F, ax), dirL(F, S0.sub(P)), a > 0.4 ? "fist" : "rest");
      if (a < 1) { const W1 = A.W.clone(), q1 = A.hd.quaternion.clone(), ps = A.pose; FK.armTo(A, W1.lerpVectors(FK.hangW(A), W1, a), null, ps, FK.POLE_HANG[sd]); A.hd.quaternion.slerp(q1, a); }
    };
    const _cm = new Matrix4(), _cq = new Quaternion(), _cs = new Vector3(1, 1, 1), UPY = new Vector3(0, 1, 0);
    const KC7 = 3.05, KN0 = 25;
    const kanim = (t) => {
      if (!D.canes || !TK) return;
      const boat = !!(SH.breadShape && SH.breadShape.mode === "boat"), at = boat ? D.caneAt.boat : D.caneAt.box, HL = boat ? 0.51 : 0.585, FLR = TK.FL, F = D.extra[3];
      const TB = onTbl(), TH = TB ? 0 : Math.PI / 2;   // KANIM_SIDE_702: על השלחן - חמישה בשורה, שש שורות, מצפון לדרום, באוויר שני הטפחים שבין המערכות
      const pile = (n, o) => TB ? o.set(TBL.x + (n < 25 ? (n % 5) - 2 : n - 26) * 0.0612, FLR + TK.TOP + 0.032 + Math.floor(n / 5) * 0.056, TBL.z + (((n * 7) % 5) - 2) * 0.006)
        : n < 20 ? o.set(TBL.x + (n % 2 ? 0.6 : -0.6), FLR + 0.035 + Math.floor(n / 10) * 0.052, TBL.z + 0.56 + (Math.floor(n / 2) % 5) * 0.062 + (Math.floor(n / 10) % 2) * 0.03)
        : o.set(TBL.x + (n === 21 || n > 24 ? 0.6 : -0.6), FLR + 0.139, TBL.z + 0.56 + (n === 21 ? 0 : n > 24 ? n - 24 : n === 20 ? 0 : n - 21) * 0.062);
      const home = (n, o) => o.set(TBL.x + at[n][0], FLR + at[n][1], TBL.z);
      const setC = (n, p, th) => { _cq.setFromAxisAngle(UPY, th); D.canes.setMatrixAt(n, _cm.compose(p, _cq, _cs)); };
      D.posts.visible = D.canes.visible = true;
      for (let n = 0; n < 28; n++) if (n < KN0 || t >= T.dawn) setC(n, pile(n, _pa), TH); else setC(n, home(n, _pa), 0);
      if (t >= T.fri2 && t < T.dawn) {
        const c = clamp(Math.floor((t - T.fri2 - 0.3) / KC7), 0, 2), q = t - T.fri2 - 0.3 - c * KC7, n = KN0 + c, h = home(n, new Vector3()), g = pile(n, new Vector3());
        for (let m = KN0; m < n; m++) setC(m, pile(m, _pa), TH);
        if (TB) {   // הבזיכים שעל הקנים: כהן אחר אוחז בהם עד שהקנים מונחים
          const FX = D.extra[4]; putFig(FX, TBL.x + 1.75, TBL.z + 1.0, -1.9, 30);
          for (const [k, sd] of [[0, 1], [1, -1]]) { const o = D.sp.old[k]; o.visible = true; o.position.copy(at3(FX, sd * 0.2, SP_Y, SP_D)); o.rotation.set(0, FX.st.yaw, 0); }
          hands(FX, [1, -1].map((sd) => [sd, at3(FX, sd * 0.2, SP_Y - 0.05, SP_D - 0.17), Q_UP[sd], "flat"]), 1);
        }
        if (TB) {   // KANIM_SIDE_702: שומט את הקנה אליו, עובר אל האוויר שבין המערכות, ומכניסו לשם מן הדרום - בלי לסובבו
          const nx = c < 2 ? TBL.x + at[n + 1][0] - 0.3 : g.x - 0.3, x = h.x - 0.3 + (g.x - h.x) * win(q, 1.2, 1.85) + (nx - g.x + 0.3) * win(q, 2.65, KC7);
          const z = TBL.z + 1.24 + 0.86 * win(q, 0.45, 1.25) - 0.86 * win(q, 1.85, 2.45);
          putFig(F, x, z, Math.PI, 30); legs(F, (z + x) * Math.PI / 0.9, (q > 0.45 && q < 2.45) || q > 2.65 ? 1 : 0);
          const out = (HL + 0.58) * (win(q, 0.45, 1.25) - win(q, 1.85, 2.45)), k2 = win(q, 1.2, 1.85), C = new Vector3(h.x + (g.x - h.x) * k2, h.y + (g.y - h.y) * k2, h.z + (g.z - h.z) * k2 + out), d = new Vector3(0, 0, 1);
          setC(n, C, 0);
          const PR = C.clone().addScaledVector(d, HL - 0.07), PL = C.clone().addScaledVector(d, HL - 0.44), aR = win(q, 0, 0.45) * (1 - win(q, 2.5, 2.8)), aL = win(q, 0.9, 1.25) * (1 - win(q, 1.8, 2.1));
          if (q > 1.2) FK.stoopFor(F, [[-1, PR]], win(q, 1.2, 1.85) * (1 - win(q, 2.5, 2.95)), { top: 1.22 });
          fist(F, -1, PR, d.clone().negate(), aR); fist(F, 1, PL, d, aL);
          D.canes.instanceMatrix.needsUpdate = true;
          return;
        }
        // FLOOR_HEAD_702 (29.12.2026): עד כאן הניח אותם כשפניו אל השלחן, וכשהתכופף אל הרצפה עבר ראשו דרך הסניף והחלות. עכשיו הוא נסוג ממזרח לשלחן, פונה מערבה לאורכו, ומניח את הקנה
        // לפניו - ראשו לצד השלחן, ולא בתוכו
        const PX = TBL.x + 2.05, PZ = TBL.z + 0.95, w1 = win(q, 1.25, 1.95), w2 = win(q, 2.5, KC7), mx = (a, b, u) => a + (b - a) * u, last = c === 2;
        const x = mx(mx(h.x - 0.3, PX, w1), last ? PX : TBL.x + at[n + 1][0] - 0.3, w2), z = mx(mx(TBL.z + 1.24 + 0.86 * win(q, 0.45, 1.25), PZ, w1), last ? PZ : TBL.z + 1.24, w2), yaw = Math.PI * (1 + 0.5 * (w1 - (last ? 0 : w2)));
        putFig(F, x, z, yaw, 30); legs(F, (z - x) * Math.PI / 0.9, (q > 0.45 && q < 1.95) || (q > 2.5 && !last) ? 1 : 0);
        const fx = Math.sin(yaw), fz = Math.cos(yaw), k3 = win(q, 1.95, 2.4), C = h.clone(), d = new Vector3(-fx, 0, -fz);
        if (q <= 1.25) C.z += (HL + 0.58) * win(q, 0.45, 1.25);
        else { const f = mx(1.24 + 0.86 - (HL + 0.58), 1.02, w1), l = mx(0.3, PZ - g.z, w1); C.set(x + fx * f - fz * l, mx(h.y, FLR + 1.6, w1), z + fz * f + fx * l); if (k3 > 0) { const cy = C.y; C.lerp(g, k3); C.y = mx(cy, g.y, k3) + 0.06 * Math.sin(Math.PI * k3); } }
        if (q > 2.4) C.copy(g);
        setC(n, C, q > 2.4 ? Math.PI / 2 : yaw);
        const aR = win(q, 0, 0.45) * (1 - win(q, 2.42, 2.7)), aL = win(q, 1.0, 1.4) * (1 - win(q, 2.42, 2.7)), PR = C.clone().addScaledVector(d, HL - 0.07), PL = C.clone().addScaledVector(d, HL - 0.42);
        if (q > 1.9) FK.stoopFor(F, [[-1, PR], [1, PL]], k3 * (1 - win(q, 2.45, 2.95)), { top: 1.22 });
        fist(F, -1, PR, d.clone().negate(), aR); fist(F, 1, PL, d, aL);
      } else if (t < T.fri2) F.G.visible = false;
      D.canes.instanceMatrix.needsUpdate = true;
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
      [T.fri2, onTbl() ? "״נכנס מערב שבת ושומטן ונותנן לארכו של שלחן״ (מנחות יא, ו) — ״ובמקום הפנוי שבין שתי המערכות״ (תוספות יום טוב שם)" : "״לא סדור קנים ולא נטילתן דוחה את השבת, אלא נכנס מערב שבת ושומטן ונותנן לארכו של שלחן״ (מנחות יא, ו) — ״על הרצפה היה מניחו לאורך השולחן״ (תוספות מנחות צז.)"],
      [T.dawn, "שבת בשחר. ״משמרה היוצאת עושה תמיד של שחר ומוספין, משמרה הנכנסת עושה תמיד של בין הערבים ובזיכין״ (סוכה נו:); ״בשבת היו אומרים מזמור שיר ליום השבת״ (תמיד ז, ד)"],
      [T.gazit, "בלשכת הגזית: ״ובשבת מוסיפין ברכה אחת למשמר היוצא... משמר היוצא אומר למשמר הנכנס: מי ששכן את שמו בבית הזה, הוא ישכין ביניכם אהבה ואחוה ושלום וריעות״ (ברכות יב.)"],
      [T.win, "בלשכת פנחס המלביש: ״וכשיכנסו אנשי משמר לעבודה בשבת שלהן פותחין חלונותיהן... וכשיצאו מחזירין הבגדים לחלונותיהן וסותמין״ (רמב״ם כלי המקדש ח, ח)"],
      [T.walk, "״ארבעה כהנים נכנסין, שנים בידם שני סדרים, ושנים בידם שני בזיכים. וארבעה מקדימין לפניהם, שנים לטל שני סדרים, ושנים לטל שני בזיכים״ (מנחות יא, ז)" + (SH.lechemWho && SH.lechemWho.mode === "shmuel" ? " — לתנא דבי שמואל: ״שנים ממשמרה זו, ושנים ממשמרה זו״ (סוכה נו:)" : " — לרש״י: המשמר הנכנס ״מסלקין ומסדרין לחם הפנים״ (סוכה נו:)")],
      [T.marble, "״על של שיש נותנים לחם הפנים בכניסתו״ (מנחות יא, ז) — ברטנורא: ״להראות שמעלין בקדש״; יכין: ״כדי שיתקררו מחום הטבעי של האפייה״"],
      [T.at - 7, "״ושנים לטל שני בזיכים״ (מנחות יא, ז). בהדגמה הבזיכים הישנים ניטלים לפני המערכות — הסדר בחירת מודל"],   // SPOONS_FIRST_702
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
      const eveV = (t) => { const a = along(R.eve[0], t), b = along(R.eve[1], t), x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2, y = floorAt(x, z, 40) || 17; return [[x + 7.2, y + 4.6, z + 6.0], [x, y + 1.8, z - 0.6]]; };   // אחריהם ולצדם, מקרוב
      const fM = (z) => floorAt(X(55.5), Z(z), 40) || 17, fD = (x, z) => floorAt(x, z, 40) || 16.5;   // the ramp's floor under the musaf's priest; the court's
      // LECHEM_ALIVE_702 (סריקת ההדגמות, C-035): צילומים שנחתכים זה אל זה, וכל אחד מלווה את העושים: בלשכה - מתוכה, אל התנור ואל המדפים (עד כאן מבחוץ, מבעד לקיר שקוף וכנף שער); בערב שבת -
      // הכהן והקנים; הנושאים - מקרוב; באולם ובהיכל - מולם, כשהם נכנסים וכשהם יוצאים (עד כאן קיר זהב, ותשע שניות בלי אדם)
      const HE = LV.HEI, mid = (L, t) => { let x = 0, z = 0; for (const i of L) { const q = along(R[i], t); x += q[0]; z += q[1]; } return [x / L.length, z / L.length]; };
      const trk = (t0, t1, f) => { const out = [], n = Math.max(1, Math.ceil((t1 - t0) / 0.8)); for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n; const [a, b] = f(t); out.push([t, P(a), P(b)]); } return out; };
      const shots = [], shot = (t0, L) => { if (shots.length) { const z = shots[shots.length - 1]; shots.push([t0 - 0.06, z[1], z[2]]); } const f = L[0]; shots.push([t0, f[1], f[2]]); for (const k of L) if (k[0] > t0 + 1e-4) shots.push(k); };
      const K0 = LV.KOH, still = (t, a, b) => [t, P(a), P(b)];
      shot(T.fri, [still(T.fri, [-11.6, K0 + 5.6, -64.3], [-6.4, K0 + 1.9, -60.9]), still(T.fri + 6.2, [-10.6, K0 + 4.7, -63.7], [-6.0, K0 + 2.2, -60.8])]);
      shot(T.fri + 6.3, [still(T.fri + 6.3, [-4.0, K0 + 4.9, -63.6], [-10.6, K0 + 1.9, -61.3]), still(T.fri2 - 0.1, [-4.6, K0 + 4.6, -63.2], [-10.8, K0 + 2.0, -61.2])]);
      // (KANIM_SIDE_702: כשהקנים מונחים בין המערכות - מצפון ומלמעלה, אל תוך הרווח; מן הצד הן מסתירות אותו)
      if (onTbl()) shot(T.fri2, [still(T.fri2, [tx + 0.12, ty + 4.7, tz - 1.85], [tx + 0.1, ty, tz + 0.2]), still(T.dawn - 0.1, [tx + 0.06, ty + 4.3, tz - 1.8], [tx + 0.05, ty, tz + 0.2])]);
      else shot(T.fri2, [still(T.fri2, [tx + 5.6, ty + 3.2, tz + 5.2], [tx + 0.6, ty - 0.2, tz + 0.7]), still(T.dawn - 0.1, [tx + 5.0, ty + 2.9, tz + 4.8], [tx + 0.7, ty - 0.4, tz + 0.7])]);
      shot(T.dawn, [still(T.dawn, [90.2, 20.8, 2.4], [78, 17.6, 0]), still(T.gazit - 0.1, [88.6, 20.2, 1.2], [78, 17.6, 0])]);
      shot(T.gazit, [still(T.gazit, [86.2, 24.4, -60.7 + GZD], [86.3, 14.9, -67.6 + GZD]), still(T.win - 0.1, [85.4, 23.4, -61 + GZD], [86.3, 15.1, -67.4 + GZD])]);
      shot(T.win, [still(T.win, [84.8, 21.6, -24.95], [90.3, 21.4, -24.95]), still(T.win + WIN_CUT - 0.1, [85.6, 21.6, -24.7], [90.3, 21.5, -24.6])]);
      shot(T.win + WIN_CUT, [still(T.win + WIN_CUT, [86.75, 18.5, -25.95], [89.5, 16.1, -23.3]), still(T.walk - 0.1, [86.85, 18.3, -25.8], [89.5, 16.2, -23.3])]);
      // הנושאים בעזרה: מצפון־מערב, לפניהם; ואחר כך מתוך האולם, כשהם נכנסים בפתחו
      const WC = T.walk + 9.6;
      shot(T.walk, trk(T.walk, WC - 0.1, (t) => { const c = mid([0, 1, 2, 3], t), y = fD(c[0], c[1]), u = (t - T.walk) / (WC - T.walk); return AL.tight ? [[c[0] - 1, y + 9, c[1] - 9.5], [c[0], y + 1.8, c[1]]] : [[c[0] - 9.5 + 5 * u, y + 4.6 + u, c[1] - 6.4 - 2.4 * u], [c[0], y + 1.7, c[1] + 0.4]]; }));
      shot(WC, trk(WC, T.marble - 0.4, (t) => { const c = mid([0, 1], t), u = (t - WC) / (T.marble - 0.4 - WC); return [[3.2 + 0.6 * u, HE + 4.4, 5.6 - 0.6 * u], [c[0], HE + 1.7 - 0.3 * (1 - u), c[1]]]; }));
      shot(T.marble - 0.3, [still(T.marble - 0.3, [9.6, HE + 4.3, -9.7], [4.2, HE + 1.9, -7.3]), still(T.lift + 0.8, [9.1, HE + 4.1, -9.9], [4.3, HE + 1.9, -7.4])]);
      // LECHEM_GATE_488 (the user, 8.12.2026 13:25, a recording: "נתקע בקיר"): אין מעבר דרך הקיר - חיתוך אל תוך ההיכל, והם נכנסים בשער הגדול
      shot(T.lift + 2.6, trk(T.lift + 2.6, T.at - 3.2, (t) => { const c = mid([0, 1], t), u = (t - T.lift - 2.6) / (T.at - 5.8 - T.lift); return [[-17.5 - 9.5 * u, HE + 3.4 + 0.6 * u, 2.6 - 1.2 * u], [c[0], HE + 1.9, c[1]]]; }));
      shot(T.at - 3.1, [still(T.at - 3.1, [tx + 7.0, ty + 3.6, tz + 3.4], [tx + 0.4, ty + 0.5, tz]), still(T.ex - 0.5, [tx + 6.6, ty + 3.7, tz + 2.9], [tx + 0.2, ty + 0.6, tz]), still(T.ex1 + 0.6, [tx + 6.0, ty + 3.9, tz + 2.5], [tx - 0.7, ty + 0.5, tz])]);
      shot(T.spx - 0.2, [still(T.spx - 0.2, [tx + 1.5, ty + 6.3, tz + 2.7], [tx, ty + 0.2, tz]), still(T.spx1 + 0.3, [tx + 1.1, ty + 5.6, tz + 2.3], [tx, ty + 0.2, tz])]);
      // LECHEM_EYE_503 (055: המבט דרך כנף השער): יוצאים - מן ההיכל, ואחר כך מתוך האולם, מולם
      const XG = (() => { for (let t = T.out; t < T.gold; t += 0.1) if (along(R[4], t)[0] > -5.5) return t; return T.out + 5; })();
      shot(T.out - 0.6, trk(T.out - 0.6, XG - 0.1, (t) => { const c = mid([4, 5], t), u = (t - T.out + 0.6) / (XG - T.out + 0.6); return [[tx + 11 + 16 * u, HE + 6.4, -9.0 + 3.2 * u], [c[0], HE + 1.7, c[1]]]; }));
      shot(XG, trk(XG, T.gold - 0.4, (t) => { const c = mid([4, 5], t), u = (t - XG) / (T.gold - 0.4 - XG); return [[10.2, HE + 4.2, -5.2 + 11.6 * sm(u)], [Math.max(-1, c[0]), HE + 1.8, c[1]]]; }).concat([still(T.gold1 + 0.9, [9.8, HE + 4.1, 6.2], [4.1, HE + 1.9, 7.0])]));
      const SH0 = shots.slice(), lastS = SH0[SH0.length - 1];
      return [...SH0, [T.musaf - 0.06, lastS[1], lastS[2]],
        // the musaf's priest followed up the ramp (the eye beside him and behind, its look on him), then the frankincense on the fire
        // LECHEM_EYE_503 (062-063: המבט בעובי הכותל הדרומי, z 72 / 68): מדרום־מערב, בעזרה
        // LECHEM_ALIVE_702: מקרוב - ממזרח לו ומעט מעליו, לכל אורך הכבש; ובראש המזבח - הוא, האש ועשן הלבונה
        ...trk(T.musaf, T.musaf1 - 2.4, (t) => { const q = along(R.musaf, t), y = floorAt(q[0], q[1], 40) || 17, u = (t - T.musaf) / (T.musaf1 - 2.4 - T.musaf); return [[q[0] + 6.4, y + 4.3 + 0.8 * u, q[1] + 5.6 + 1.2 * u], [q[0], y + 1.8, q[1] - 0.8 - 2 * u]]; }),
        [T.musaf1 - 1.7, P([X(66.9), fM(21) + 4.7, Z(25.8)]), P([X(61.2), fM(21) + 2.0, Z(18.6)])], [T.div - 0.12, P([X(66.2), fM(21) + 4.5, Z(25.3)]), P([X(61.2), fM(21) + 2.6, Z(18.2)])],
        // the dividing: the incoming north of the altar, then the outgoing south of it
        // SOUTH_SEEN_503 (הערות יוני 12.2026, ב2 46; הסריקה 21: ״לא רואים את היציאה לדרום״): הצפון 5 שניות, והדרום - קרוב יותר (12 עד כאן) וארוך יותר (8 שניות)
        ...[T.div, T.div + 5.6].map((t) => [t, P(far ? [82, fD(71, zD - 0.8) + 8.5, zD - 6] : [75.6 - (t - T.div) * 0.3, fD(71, zD - 0.8) + 5.4, zD - 9.4]), P([71, fD(71, zD - 0.8) + 1.7, zD - 0.6])]),
        [T.div + 5.66, P([79.5, fD(73, 31.8) + 6.5, 41.5]), P([72.5, fD(72.5, 31.8) + 1.5, 31.8])], [T.div1, P([79.5, fD(73, 31.8) + 6.5, 41.5]), P([72.5, fD(72.5, 31.8) + 1.5, 31.8])],
        // LECHEM_SEEN_702: בין הערבים - אחרי שני הכהנים העולים בכבש; ובהגפת הדלתות - מתוך ההיכל, מול השער הגדול (עד כאן המבט הכללי מן המזרח, חמש עשרה שניות)
        [T.eve - 0.06, P([79.5, fD(73, 31.8) + 6.5, 41.5]), P([72.5, fD(72.5, 31.8) + 1.5, 31.8])],
        ...trk(T.eve, CUTD - 0.16, eveV), ...cut(CUTD, eveV(CUTD), GATE_TK() ? [[-19.5, LV.HEI + 5.4, 0.8], [-4.5, LV.HEI + 3.6, 0]] : [[-21, LV.HEI + 11, 6], [-2, LV.HEI + 9, 0]]),
        [T.end, P(GATE_TK() ? [-23, LV.HEI + 6.6, 0.8] : [-21, LV.HEI + 11, 6]), P(GATE_TK() ? [-4.5, LV.HEI + 4.2, 0] : [-2, LV.HEI + 9, 0])]
      ];
    };
    // ---- start, stop
    const W = () => SH.walk;
    const leave = () => {
      if (!LD.saved) return;
      if (LD.saved.lg) LD.saved.lg.visible = LD.saved.labels;
      LD.saved = null;
      G.visible = false;
      hideTable(false);
      if (LD.wins) { LD.wins = false; const PWn = SH.pinchasWindows; if (PWn && PWn.pose) { PWn.pose(0, null); PWn.pose(1, null); } }   // WINDOWS96_702
      if (SH.demoHour) SH.demoHour.clear();
    };
    const finish = () => { LD.run = false; LD.until = null; leave(); };
    // from, until (לא חובה): קטע בלבד - המתג ״היכן מונחים הקנים״ מריץ את ערב שבת שליד השלחן (KANIM_SIDE_702)
    const start = (from, until) => {
      const Wk = W();
      if (!Wk) return false;
      if (typeof SH.stopDemos === "function") SH.stopDemos("lechemDemo");
      build(); FLC.clear(); routes(); paintTags();
      let lg = null; try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}   // LECHEM_ALIVE_702 (C-035 ד): שמות המקומות עלו זה על זה מעל הכהנים - מוסתרים בזמן ההדגמה, כמו בהדגמות האחרות
      LD.saved = { at: Date.now(), lg, labels: lg ? lg.visible : true }; if (lg) lg.visible = false;
      if (SH.openFor) { try { SH.openFor("crt-lishkot-roofs", (T.walk + 2) * 1000 * (SH.demoSlow || 1.5)); } catch (_) {} }   // the bread's chamber, the Gazit and Pinchas' roofs
      hideTable(true);
      G.visible = true;
      LD.run = true;
      apply(0);
      Wk.run(keys(), caps(), finish);
      if (from > 0 && typeof Wk.seek === "function") Wk.seek(from);
      LD.until = typeof until === "number" ? until : null;
      return true;
    };
    const stop = () => { if (!LD.run) return; const Wk = W(); if (Wk && Wk.on) Wk.stop(); else finish(); };
    ctx2.animated.push(() => {
      if (!LD.run) return;
      const Wk = W(); const t = Math.max(0, Wk && typeof Wk.now === "function" ? Wk.now() : 0);
      if (LD.until != null && t > LD.until) { LD.until = null; stop(); return; }   // KANIM_SIDE_702: הקטע לבדו
      apply(t); gates(t);
      if (t >= T.win && t < T.walk && !LD.front && SH.openFor) { LD.front = true; try { SH.openFor("crt-pinchas-front", (T.walk - T.win + 2) * 1000 * (SH.demoSlow || 1.5)); } catch (_) {} }   // Pinchas' chamber: its front wall off, the windows seen
      if (t < T.win) LD.front = false;
      // WINDOWS96_702: ״וכשיצאו מחזירין הבגדים לחלונותיהן וסותמין״ - חלונות המשמר היוצא (יהויריב) נסגרים; ״וכשיכנסו... פותחין חלונותיהן״ - ושל הנכנס (ידעיה) נפתחים. איזה משמר - בחירת מודל
      { const PWn = SH.pinchasWindows; if (PWn && PWn.pose) { const on = t >= T.win - 0.5 && t < T.div, u = (a) => { const q = Math.max(0, Math.min(1, (t - T.win - a) / 1.1)); return q * q * (3 - 2 * q); }; if (on) { PWn.pose(0, 1 - u(0.9)); PWn.pose(1, u(2.3)); LD.wins = true; } else if (LD.wins) { LD.wins = false; PWn.pose(0, null); PWn.pose(1, null); } } }
      if (SH.demoHour) { const h = hourAt(t); SH.demoHour.set(h[1], h[2], true); }
    });
    const walkEntry = () => (SH.demoStops || []).find((d) => d.id === "walk");
    (SH.demoStops || (SH.demoStops = [])).push({
      id: "lechemDemo", running: () => LD.run, stop,
      pause: () => { const w = walkEntry(); if (w) w.pause(); },
      resume: () => { const w = walkEntry(); if (w) w.resume(); },
      paused: () => { const w = walkEntry(); return !!(w && w.paused()); },
      restart: () => { const seg = LD.until != null; stop(); if (seg) start(T.fri2 - 0.05, T.dawn - 0.2); else start(); }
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
    SH.lechemDemo = { start: () => start(), stop, focus: () => { stop(); return start(T.fri2 - 0.05, T.dawn - 0.2); }, T, D, at: (t) => { build(); routes(); FLC.clear(); G.visible = true; hideTable(true); apply(t); }, done: () => { G.visible = false; hideTable(false); } };
  }
