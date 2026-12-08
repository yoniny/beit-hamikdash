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
  async function buildPesach(ctx2) {
    const { M: M2, LV } = ctx2;
    const SH = ctx2.shared;
    if (!ctx2.root) return;
    const PS = { built: false, run: false, saved: null };
    // ---- the two switches (399, 405): read by the demonstration whenever it runs
    SH.pesachDay = SH.pesachDay || { mode: "chol", set(m) { this.mode = m === "shabbat" ? "shabbat" : "chol"; return this.mode; } };
    SH.pesachBlood = SH.pesachBlood || { mode: "zerika", set(m) { this.mode = m === "shefika" ? "shefika" : "zerika"; return this.mode; } };
    const G = new Group();
    G.name = "pesachDemo";
    G.visible = false;
    G.userData.noPickTree = true;   // its figures, lambs and bowls are no floor and no target
    ctx2.root.add(G);
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
    const win = (t, a, b) => sm((t - a) / Math.max(1e-3, b - a));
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
        for (let q = o; q; q = q.parent) { if (q.visible === false || q === G || (q.userData && q.userData.noPickTree)) { ok = false; break; } }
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
    const fl = (x, z) => { const y = floorAt(x, z, 30); return y == null ? F : y; };
    // ---- the kit's priests (as the showbread's, 57-lechem.js): the robe, the face, hand.js's hands, the arms solved to the hands' places
    const KK = SH.priestKit;
    if (!KK || !KK.handWr) { console.warn("[pesach] no priest kit"); return; }
    const KF = (() => {
      const FS = KK.FS, sc = (q, s) => q.scale(s, s, s), W1 = (q) => KK.white(q);
      return { FS, up: KK.UP * FS, fo: KK.FORE * FS, sx: KK.SH_X * FS, sy: KK.SH_Y * FS,
        upG: sc(mergeGeometries([W1(KK.sph(0.07, 0.07, 0.07, 14, 10)), W1(KK.at(new CylinderGeometry(0.07, 0.058, KK.UP, 14), 0, -KK.UP / 2, 0)), W1(KK.at(KK.sph(0.058, 0.058, 0.058, 12, 8), 0, -KK.UP, 0))]), FS),
        foG: sc(W1(KK.at(new CylinderGeometry(0.056, 0.046, KK.FORE, 14), 0, -KK.FORE / 2, 0)), FS),
        footG: { 1: sc(KK.footGeo(1).translate(-0.1, 0, 0), FS), "-1": sc(KK.footGeo(-1).translate(0.1, 0, 0), FS) },
        neckG: KK.at(new CylinderGeometry(0.066, 0.072, 0.09, 12), 0, 1.925, 0) };
    })();
    const DOWN = new Vector3(0, -1, 0), _a = new Vector3(), _n = new Vector3(), _w = new Vector3(), _v = new Vector3();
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
    const handQ = (sd, Fv, N) => {
      const Fh = new Vector3(0, -1, 0), Nh = new Vector3(-sd * Math.sin(0.95), 0, -Math.cos(0.95)), Bh = new Vector3().crossVectors(Fh, Nh);
      const Fn = Fv.clone().normalize(), Nt = N.clone().addScaledVector(Fn, -N.dot(Fn)).normalize(), Bt = new Vector3().crossVectors(Fn, Nt);
      return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(Fn, Nt, Bt).multiply(new Matrix4().makeBasis(Fh, Nh, Bh).transpose()));
    };
    const Q_UP = { 1: handQ(1, new Vector3(0, 0, 1), new Vector3(0, 1, 0)), "-1": handQ(-1, new Vector3(0, 0, 1), new Vector3(0, 1, 0)) };   // palms up, fingers forward
    const kohen = (n, name) => {
      const g = new Group(), lean = new Group(), S = new Group(); g.add(lean); S.scale.setScalar(KF.FS); lean.add(S); G.add(g); g.name = name || "";
      const add = (par, geo, m) => { const o = new Mesh(geo, m); o.castShadow = true; o.userData.noPick = true; par.add(o); return o; };
      add(S, KK.gRobeBody, KK.mRobe);
      add(S, KF.neckG, KK.mSkin);
      const hg = KK.headOn(S, KK.HEAD_Y, KK.mBeards[n % KK.mBeards.length], n);
      hg.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
      add(S, KK.gSash, (SH.tamid && SH.tamid.belt === "white") ? KK.mSashWhite : KK.mSashDyed); add(S, KK.gHat, KK.mHat).position.y = KK.HAT_Y; if (KK.tefOn) KK.tefOn(hg);
      const fl2 = add(g, KF.footG[1], KK.mSkin), fr = add(g, KF.footG[-1], KK.mSkin); fl2.position.x = 0.1 * KF.FS; fr.position.x = -0.1 * KF.FS;
      const K = { G: g, L: lean, arms: { 1: arm(lean, 1, KK.mRobe), "-1": arm(lean, -1, KK.mRobe) }, hold: null };
      for (const sd of [1, -1]) armTo(K.arms[sd], hangW(K.arms[sd]), null, "rest", POLE_HANG[sd]);
      return K;
    };
    // the hands: hanging, or palms up before him (a bowl in them)
    const handsRest = (K) => { if (K.hold === "rest") return; K.hold = "rest"; for (const sd of [1, -1]) armTo(K.arms[sd], hangW(K.arms[sd]), null, "rest", POLE_HANG[sd]); };
    const handsBowl = (K, y, d, w) => { const key = "b" + y.toFixed(2) + d.toFixed(2); if (K.hold === key) return; K.hold = key; for (const sd of [1, -1]) armTo(K.arms[sd], new Vector3(sd * (w || 0.16), y, d), Q_UP[sd], "flat", POLE_HOLD[sd]); };
    const putK = (K, x, z, yaw, walking, t) => { const y = fl(x, z); K.G.position.set(x, y + (walking ? Math.abs(Math.sin(t * 9)) * 0.03 : 0), z); K.G.rotation.y = yaw; K.G.visible = true; };
    // ---- the materials
    const std = (c, o) => new MeshStandardMaterial(Object.assign({ color: c, roughness: 0.5 }, o || {}));
    const silverM = std(0xe4e8ee, { metalness: 0.55, roughness: 0.22, emissive: 0x5a6068, emissiveIntensity: 0.35, side: DoubleSide });   // (as the Tamid's bowl, MIZRAK_SILVER_A2)
    const goldM = M2.gold || std(0xd2ab3e, { metalness: 0.85, roughness: 0.3 });
    const bloodM = std(0x6e0c0c, { roughness: 0.35, transparent: true, opacity: 0.95 });
    const waterM = std(0x8fb6d6, { roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0, depthWrite: false });
    const woodM = M2.cedar || std(0x8a5a32, { roughness: 0.8 });
    //@@include mizrak
    let D = null;
    // ===== THE PLAN (house numbers; the court's floor 16): the altar's north face at z -7 (its base, the yesod); the rings' place z -15 ..
    // -39 (40-altar.js RINGS_305), the tables z -43 .. -47, the pillars with their hooks beyond; the Nikanor gate in the east (x 88)
    const ROWS = [{ x: 44, metal: "silver" }, { x: 48, metal: "silver" }, { x: 56, metal: "gold" }, { x: 60, metal: "gold" }];
    // the altar's north face: z -7 in its place by Middot (the row "מקום המזבח" moves it - 40-altar.js altarPlace)
    const altarN = () => { const AP = SH.altarPlace, dz = AP && AP.dz && typeof AP.dz[AP.current] === "number" ? AP.dz[AP.current] : 12.5; return -7 + (dz - 12.5); };
    const NP = 8, DZP = 3.3;   // eight priests in a row, the last 2.6 from the altar's base; 3.3 apart
    let Z_END = -9.6;
    const rowZ = (i) => Z_END - i * DZP;   // i 0 - at the altar ... NP - 1 - the row's head, by the place of slaughter
    let Z_HEAD = rowZ(NP - 1);
    const GATE = [91, 0];   // just inside the Nikanor gate
    const HOOKS = [[43.5, -51.3], [49, -51.3], [54.5, -51.3], [60, -51.3]];   // the pillars' hooks (40-altar.js colXs; the pillars' south face z -51.7)
    const STICKS = [[66.5, -52], [36.5, -52]];   // the two companies with a stick on two shoulders - by the court's north wall
    const LEV_Z = [-15.2, -12.8, -10.4, -8, 8, 10.4, 12.8, 15.2];   // the Levites on the duchan (x 82.5 .. 85), a way left between them for the companies
    // ---- the timeline (written seconds; the walk runs it 1.5 times slower): the opening, three groups, the washing, the end
    const CY = [{ t0: 5, len: 30, full: true }, { t0: 35, len: 18 }, { t0: 53, len: 18 }];
    const T = { open: 0, wash0: 71, wash1: 78, end0: 78, end: 88 };
    const cyc = (c) => {   // a group's moments
      const t0 = c.t0, f = !!c.full;
      return { t0, enter1: t0 + (f ? 5 : 4), lock: t0 + (f ? 5 : 4), slay: t0 + (f ? 6 : 4.5), pass0: t0 + (f ? 7.5 : 5.5), pass1: t0 + (f ? 18 : 11), hang0: t0 + (f ? 17 : 10.5), hang1: t0 + (f ? 21 : 13),
        emu0: f ? t0 + 18 : -1, emu1: f ? t0 + 26 : -1, exit0: t0 + (f ? 26 : 14), exit1: t0 + c.len };
    };
    const C = CY.map(cyc);
    const cycAt = (t) => { for (let i = C.length - 1; i >= 0; i--) if (t >= C[i].t0) return i; return -1; };
    // ---- the hour of each stage (DEMO_HOUR_487; model choices): the Tamid at 13:30 (5:1), the groups from 14:30, the washing at 17:00; on
    // Shabbat they wait until dark
    const hourAt = (t) => {
      const sh = SH.pesachDay.mode === "shabbat";
      const A = [[0, 13.5], [C[0].t0, 14.5], [C[1].t0, 15.33], [C[2].t0, 16.17], [T.wash0, 17], [T.end0, 17.25], [T.end, sh ? 18.4 : 17.5]];
      let i = 0; while (i < A.length - 2 && t >= A[i + 1][0]) i++;
      const a = A[i], b = A[i + 1]; return a[1] + (b[1] - a[1]) * clamp((t - a[0]) / (b[0] - a[0]), 0, 1);
    };
    // ---- the build (on the first run)
    const build = () => {
      if (D) return D;
      D = {};
      const LK = ctx2.H.lambKit();
      const lambG = D.lambG = { stand: LK.pose("stand"), lie: LK.pose("lie") };
      const lamb = () => { const m = new Mesh(lambG.stand, LK.mat); m.castShadow = true; m.userData.noPick = true; G.add(m); m.visible = false; return m; };
      // the rows of priests, their bowls before them
      D.rows = ROWS.map((R, ri) => {
        const P = [];
        for (let i = 0; i < NP; i++) { const K = kohen(ri * NP + i + 3, "pesachPriest"); P.push(K); }
        const mat = R.metal === "gold" ? goldM : silverM;
        const full = [], empty = [];
        for (let k = 0; k < 3; k++) { const b = tm_mizrak(mat, { r: 0.15, bloodMat: bloodM, seg: 24 }); b.userData.blood && (b.userData.blood.visible = true); G.add(b); full.push(b); b.visible = false; }
        for (let k = 0; k < 3; k++) { const b = tm_mizrak(mat, { r: 0.15, seg: 24 }); G.add(b); empty.push(b); b.visible = false; }
        return { x: R.x, mat, P, full, empty };
      });
      // the drops of the throwing (zerika) and the stream of the pouring (shefika), one set to each row's end
      const dropG = new SphereGeometry(0.045, 8, 6);
      D.drops = ROWS.map(() => { const a = []; for (let k = 0; k < 10; k++) { const m = new Mesh(dropG, bloodM); m.visible = false; m.userData.noPick = true; G.add(m); a.push(m); } return a; });
      D.streams = ROWS.map(() => { const m = new Mesh(new CylinderGeometry(0.025, 0.035, 1, 8), bloodM); m.visible = false; m.userData.noPick = true; G.add(m); return m; });
      // the companies: ten in two files, a lamb before them; four at the rows' heads, two in the east of the court
      const PP = tm_people(ctx2);
      const ROBES = [0x5a4632, 0x3e4a5a, 0x4a5a3e, 0x6a3e3e, 0x584a6a, 0x46586a];
      D.co = ROBES.map((c, i) => {
        const g = new Group(); G.add(g); g.visible = false; g.name = "pesachCompany";
        const pts = []; for (let r = 0; r < 5; r++) for (const sx of [-0.65, 0.65]) pts.push([sx, -r * 1.05, 0]);
        PP.crowd(g, pts, { y: 0, s: 1.4, pose: "stand", kind: "worker", robe: c, tone: (j) => (i + j) % 3, name: "pesachCompany" + i });
        return { g, lamb: lamb(), y: null };
      });
      // the two of a stick: two men side by side, the stick on a shoulder of each, the lamb hung from it
      D.st = STICKS.map((p, i) => {
        const g = new Group(); G.add(g); g.visible = false;
        PP.crowd(g, [[-0.9, 0, 0], [0.9, 0, 0]], { y: 0, s: 1.4, pose: "stand", kind: "worker", robe: ROBES[(i + 3) % ROBES.length], tone: () => 1, name: "pesachStick" });
        const stick = new Mesh(new CylinderGeometry(0.035, 0.035, 2.6, 8).rotateZ(Math.PI / 2), woodM); stick.position.set(0, 2.72, 0.08); stick.castShadow = true; g.add(stick);
        const lb = new Mesh(lambG.lie, LK.mat); lb.rotation.set(-Math.PI / 2, 0, 0); lb.position.set(0, 1.9, 0.15); lb.userData.noPick = true; g.add(lb);
        return { g, p };
      });
      // the lambs on the pillars' hooks (four companies' lambs, after the slaughter)
      D.hung = HOOKS.map(() => { const m = new Mesh(lambG.lie, LK.mat); m.visible = false; m.userData.noPick = true; m.rotation.set(-Math.PI / 2, 0, 0); G.add(m); return m; });
      // the parts' bowl (5:10 "נתנו במגיס" - the Bartenura: "בקערה") and its priest
      { const bg = new Group(), bw = new Mesh(new LatheGeometry([[0.001, 0], [0.22, 0], [0.32, 0.06], [0.36, 0.16], [0.34, 0.17], [0.3, 0.08], [0.2, 0.03], [0.001, 0.03]].map(([r, y]) => new Vector2(r, y)), 20), silverM);
        bg.add(bw); for (let k = 0; k < 5; k++) { const p = new Mesh(new SphereGeometry(0.07 + 0.02 * (k % 2), 8, 6), std(k % 2 ? 0xe8e0c8 : 0x9a2a2a, { roughness: 0.6 })); p.position.set(Math.cos(k * 1.3) * 0.12, 0.12, Math.sin(k * 1.3) * 0.12); bg.add(p); }
        bg.traverse((o) => { if (o.isMesh) o.userData.noPick = true; }); bg.visible = false; G.add(bg); D.bowl = bg; }
      D.emu = kohen(40, "pesachPartsPriest");
      D.smoke = new Mesh(new SphereGeometry(0.6, 10, 8), std(0xd8d8d8, { transparent: true, opacity: 0, depthWrite: false })); D.smoke.userData.noPick = true; D.smoke.visible = false; G.add(D.smoke);
      // the Levites on the duchan (Arachin 2:3; "קראו את ההלל" - 5:7, the Rambam 1:11 "קוראים הלויים את ההלל")
      D.lev = new Group(); G.add(D.lev);
      { const yD = fl(83.8, 10); PP.crowd(D.lev, LEV_Z.map((z) => [83.8, z, -Math.PI / 2]), { y: yD, s: 1.4, pose: "stand", kind: "levi", robe: 0xe9e3d3, tone: (i) => i % 4, name: "pesachLevites" }); }
      // the water of the washing: over the priests' court's floor
      D.water = new Mesh(new PlaneGeometry(64, 112).rotateX(-Math.PI / 2), waterM); D.water.position.set(44, F + 0.04, 0); D.water.renderOrder = 3; D.water.userData.noPick = true; D.water.visible = false; G.add(D.water);
      PS.built = true;
      return D;
    };
    // ---- where a company stands and by which way it comes and goes (from the gate, round the altar's east side, to its place)
    // (PESACH_BENCH_487 - the demonstrations' check: the court's benches run north-south up to x 75.65 - the companies stand and walk east of
    // them, whole: until now the eastern ones and the way at x 76 stood in the last row)
    const TARGET = (i) => i < 4 ? [ROWS[i].x, Z_HEAD - 2.6, 0] : i === 4 ? [80, -22, Math.PI / 2 + 0.6] : [80, 22, Math.PI / 2 - 0.6];
    const WAY = (i) => { const tg = TARGET(i), g = [GATE[0], GATE[1] + (i % 2 ? 1.4 : -1.4)], d = [81, g[1]];   // over the duchan between the Levites
      return i < 4 ? [g, d, [77.2, -14], [74, Z_HEAD - 4.5 - i * 0.4], [tg[0], tg[1]]] : [g, d, [tg[0], tg[1]]]; };
    const along = (P, u) => {   // [x, z, yaw] at a share u of the way P
      let L = 0; const seg = []; for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push(l); L += l; }
      let d = clamp(u, 0, 1) * L;
      for (let i = 1; i < P.length; i++) { const l = seg[i - 1]; if (d <= l || i === P.length - 1) { const f = l > 0 ? clamp(d / l, 0, 1) : 0, a = P[i - 1], b = P[i]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Math.atan2(b[0] - a[0], b[1] - a[1])]; } d -= l; }
      const z = P[P.length - 1]; return [z[0], z[1], 0];
    };
    const coPut = (c, i, x, z, yaw, walking, t) => {
      const yF = fl(x, z);
      c.y = c.y == null || !walking ? yF : c.y + (yF - c.y) * 0.25;   // (eased over a step's height - the duchan's steps, the court's)
      c.g.position.set(x, c.y + (walking ? Math.abs(Math.sin(t * 8 + i)) * 0.03 : 0), z); c.g.rotation.y = yaw; c.g.visible = true;
    };
    // ---- the frame: everything by the clock t
    const apply = (t) => {
      const d = build();
      const sh = SH.pesachDay.mode === "shabbat", pour = SH.pesachBlood.mode === "shefika";
      const ci = cycAt(t), c = ci >= 0 ? C[ci] : null;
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
        if (!c || t >= T.end && !stays3) { co.g.visible = false; co.lamb.visible = false; return; }
        const P = WAY(i), tg = TARGET(i);
        const inU = (t - (c.t0 + i * 0.35)) / ((c.enter1 - c.t0) - 1.75);
        let x, z, yaw, walking = false;
        const leaving = t >= c.exit0 && !(stays3 && t < T.end0 + 6);
        const outU = leaving ? (t - (stays3 ? T.end0 + 6 : c.exit0) - i * 0.3) / 3.2 : 0;
        if (leaving) { if (outU >= 1) { co.g.visible = false; co.lamb.visible = false; return; } const q = along(P, 1 - clamp(outU, 0, 1)); x = q[0]; z = q[1]; yaw = q[2] + Math.PI; walking = outU > 0; if (outU <= 0) { x = tg[0]; z = tg[1]; yaw = tg[2]; } }
        else if (inU < 1) { if (inU <= 0) { co.g.visible = false; co.lamb.visible = false; return; } const q = along(P, inU); x = q[0]; z = q[1]; yaw = q[2]; walking = true; }
        else { x = tg[0]; z = tg[1]; yaw = tg[2]; }
        coPut(co, i, x, z, yaw, walking, t);
        // the lamb: before the first man while they walk and stand; the four at the rows' heads - slaughtered (lying), then taken to a hook
        const L = co.lamb, fx = Math.sin(yaw), fz = Math.cos(yaw);
        // (the two in the east too - PESACH_LAMBS_487: their lambs go to the sticks, "כל מי שאין לו מקום לתלות", 5:9)
        const slain = t >= c.slay + i * 0.4;
        if (!slain) { L.geometry = d.lambG.stand; L.position.set(x + fx * 1.4, co.y, z + fz * 1.4); L.rotation.set(0, yaw, 0); L.visible = true; }
        else if (t < (i < 4 ? c.hang0 + i * 0.5 : c.hang0 + 0.8)) { L.geometry = d.lambG.lie; L.position.set(tg[0], fl(tg[0], tg[1] + 1.6), tg[1] + 1.6); L.rotation.set(0, Math.PI / 2, 0); L.visible = true; }
        else L.visible = false;
      });
      // the lambs on the hooks: from the hanging on, until the company goes out
      d.hung.forEach((m, i) => {
        const on = c && t >= c.hang0 + i * 0.5 && t < c.exit0 + 0.2 + i * 0.3;
        m.visible = !!on; if (!on) return;
        const [hx, hz] = HOOKS[i], u = win(t, c.hang0 + i * 0.5, c.hang0 + i * 0.5 + 0.8);
        m.position.set(hx, F + lerp(0.6, 1.55, u), hz + 0.3); m.rotation.set(-Math.PI / 2 * u, 0, 0);
      });
      // the two of a stick (who had no place on a hook), in the hanging's time
      d.st.forEach((s, i) => {
        const on = c && t >= c.hang0 + 0.8 && t < c.exit0 + 0.6;
        s.g.visible = !!on; if (!on) return;
        s.g.position.set(s.p[0], fl(s.p[0], s.p[1]), s.p[1]); s.g.rotation.y = 0;
      });
      // the rows: the priests stand along them, faced east, their hands before them; the bowls go from hand to hand - the full toward the
      // altar, the empty back ("ומקבל את המלא ומחזיר את הריקן"); the last throws (or pours) at the base and gives the empty back
      const passing = c && t >= c.pass0 && t < c.pass1;
      const PER = 3.2;   // a bowl from the row's head to the altar, in seconds
      d.rows.forEach((R, ri) => {
        R.P.forEach((K, i) => {
          let z = rowZ(i), x = R.x;
          // the last, at the altar: in the pouring he steps to the base with each bowl and back
          if (i === 0 && pour && passing) { const ph = ((t - c.pass0 - ri * 0.25) / PER * 1) % 1; const k = ph > 0.72 ? Math.sin(Math.PI * clamp((ph - 0.72) / 0.28, 0, 1)) : 0; z = lerp(Z_END, -7.9, k); }
          putK(K, x, z, Math.PI / 2, false, t);
          handsBowl(K, 1.55, 0.42, 0.16);
        });
        const nF = R.full.length;
        for (let k = 0; k < nF; k++) {
          const bF = R.full[k], bE = R.empty[k];
          if (!passing) { bF.visible = bE.visible = false; continue; }
          const ph = ((t - c.pass0 - ri * 0.25) / PER + k / nF) % 1;   // 0 at the head, 1 at the altar
          const zF = lerp(Z_HEAD, Z_END, Math.min(1, ph / 0.72)), zE = lerp(Z_END, Z_HEAD, clamp((ph - 0.2) / 0.75, 0, 1));
          const yH = fl(R.x, zF) + 1.62;
          bF.visible = ph < 0.8; bF.position.set(R.x + 0.42, yH, zF); bF.rotation.set(0, 0, 0);
          bE.visible = ph > 0.2 && ph < 0.95; bE.position.set(R.x + 0.62, fl(R.x, zE) + 1.58, zE); bE.rotation.set(0, 0, 0);
          if (bF.userData.blood) bF.userData.blood.visible = true;
          // the throw / the pour: at ph 0.72 .. 0.84 for the bowl at the end
          if (ph >= 0.72 && ph < 0.9) {
            const u = clamp((ph - 0.72) / 0.12, 0, 1), y0 = fl(R.x, Z_END) + 1.65, wy = F + 1.15;   // the base's side (the yesod an amah high; just over it)
            if (!pour) {
              bF.rotation.set(-0.9 * Math.sin(Math.PI * u), 0, 0);
              d.drops[ri].forEach((m, j) => { const v = clamp(u * 1.3 - j * 0.035, 0, 1); m.visible = v > 0 && v < 1; m.position.set(R.x + 0.42 + (j % 3 - 1) * 0.04, lerp(y0, wy, v) + 0.6 * Math.sin(Math.PI * v), lerp(Z_END + 0.3, -7.05, v)); });
              d.streams[ri].visible = false;
            } else {
              bF.position.z = -7.9 + 0.35; bF.rotation.set(-1.25 * Math.sin(Math.PI * Math.min(1, u * 1.2)), 0, 0);
              const s = d.streams[ri], top = bF.position.y + 0.1, bot = wy - 0.1; s.visible = u > 0.15 && u < 0.85; s.scale.set(1, Math.max(0.01, top - bot), 1); s.position.set(R.x + 0.42, (top + bot) / 2, -7.15);
              d.drops[ri].forEach((m) => { m.visible = false; });
            }
          } else if (k === 0) { d.drops[ri].forEach((m) => { m.visible = false; }); d.streams[ri].visible = false; }
        }
        if (!passing) { d.drops[ri].forEach((m) => { m.visible = false; }); d.streams[ri].visible = false; }
      });
      // the parts: a priest with the bowl round the altar's east side, up the ramp, and the smoke on the fire (the first group only)
      {
        const K = d.emu, on = c && c.emu0 > 0 && t >= c.emu0 && t < c.emu1 + 1.5;
        K.G.visible = !!on; d.bowl.visible = !!on;
        if (on) {
          // PESACH_CAMS_487: seen from where he comes round the altar's east side to the ramp's foot (z 55), and up it - the way from the
          // slaughter place (150 amot) is not walked in the picture: at a walk it would take the whole group's time
          const P = [[73, 60.5], [55.5, 60.5], [55.5, 27]];   // (south of the benches' ends, z 58 - PESACH_BENCH_487)
          const u = clamp((t - c.emu0) / (c.emu1 - c.emu0 - 1.2), 0, 1), q = along(P, u);
          putK(K, q[0], q[1], u < 1 ? q[2] : Math.PI, u > 0 && u < 1, t);
          handsBowl(K, 1.5, 0.42, 0.2);
          K.G.updateMatrixWorld(true);
          d.bowl.position.copy(K.L.localToWorld(_v.set(0, 1.5, 0.42))); d.bowl.rotation.y = K.G.rotation.y;
        }
        const su = c && c.emu0 > 0 ? (t - (c.emu1 - 1.0)) / 4 : -1;
        d.smoke.visible = su > 0 && su < 1;
        if (d.smoke.visible) { const y0 = fl(55.5, 15) + 0.8; d.smoke.position.set(55.5, y0 + su * 6, 15); d.smoke.scale.setScalar(1 + su * 3); d.smoke.material.opacity = 0.55 * (1 - su); }
      }
      // the Levites: on the duchan through the groups
      d.lev.visible = !!c && t < T.wash0;
      // the washing: the water over the court and away
      { const u = (t - T.wash0) / (T.wash1 - T.wash0); d.water.visible = u > 0 && u < 1; if (d.water.visible) d.water.material.opacity = 0.42 * Math.sin(Math.PI * u); }
    };
    // ---- the captions and the eye (the walk shows the keys where the courts are shown, 50-heichal.js)
    const caps = () => {
      const sh = SH.pesachDay.mode === "shabbat", pour = SH.pesachBlood.mode === "shefika";
      const L = [
        [0, "ערב פסח. ״בערבי פסחים נשחט (התמיד) בשבע ומחצה וקרב בשמונה ומחצה... והפסח אחריו״ (פסחים ה, א). השעות — בחירת מודל"],
        [C[0].t0, "״הפסח נשחט בשלש כתות... נכנסה כת הראשונה, נתמלאת העזרה, נעלו דלתות העזרה. תקעו, הריעו ותקעו״ (פסחים ה, ה)"],
        [C[0].lock + 0.8, "״הכהנים עומדים שורות שורות, ובידיהם בזיכי כסף ובזיכי זהב. שורה שכלה כסף כסף, ושורה שכלה זהב זהב... ולא היו לבזיכין שולים, שמא יניחום ויקרש הדם״ (ה, ה); הרמב״ם: ״מזרקי כסף ומזרקי זהב... כדי שיהיה להם נוי״ (קרבן פסח א, יג). ארבע שורות — בחירת מודל"],
        [C[0].pass0, pour ? "״שחט ישראל וקבל הכהן, נותנו לחברו וחברו לחברו, ומקבל את המלא ומחזיר את הריקן״ (ה, ו); הרמב״ם: ״שופכו שפיכה אחת כנגד היסוד״ (קרבן פסח א, יד) — כרבי ישמעאל; רש״י (פסחים סד:): ״בשפיכה — בנחת מקריב הכלי לכותל המזבח״" : "״שחט ישראל וקבל הכהן, נותנו לחברו וחברו לחברו, ומקבל את המלא ומחזיר את הריקן. כהן הקרוב אצל המזבח זורקו זריקה אחת כנגד היסוד״ (ה, ו) — ״מאן תנא פסח בזריקה? רבי יוסי הגלילי היא״ (פסחים סד:); רש״י: ״למרחוק״"],
        [C[0].pass0 + 5, "״קראו את ההלל. אם גמרו — שנו, ואם שנו — שלשו, אף על פי שלא שלשו מימיהם״ (ה, ז); הרמב״ם: ״וכל זמן שהן שוחטין ומקריבין קוראים הלויים את ההלל... על כל קריאה וקריאה תוקעין שלש תקיעות בחצוצרות, תקיעה תרועה ותקיעה״ (א, יא—יב)"],
        [C[0].hang0, "״כיצד תולין ומפשיטין? אנקליות של ברזל היו קבועים בכתלים ובעמודים, שבהן תולין ומפשיטין. וכל מי שאין לו מקום לתלות ולהפשיט, מקלות דקים חלקים היו שם, ומניח על כתפו ועל כתף חברו, ותולה ומפשיט״ (ה, ט)"],
        [C[0].emu0 + 1.2, "״קרעו והוציא אמוריו, נתנו במגיס והקטירן על גבי המזבח״ (ה, י) — ברטנורא: ״במגיס — בקערה״; הרמב״ם: ״ומוציא את האימורין ונותנן בכלי ומולחן ומקטירן הכהן על גבי המזבח״ (א, יד)"],
        [C[0].exit0, sh ? "בשבת: ״יצתה כת הראשונה וישבה לה בהר הבית״ (פסחים סד:) — ברטנורא: ״בשבת קאמר, שאין יכולין להוליך פסחיהן״" : "״יצתה כת ראשונה, ונכנסה כת שניה״ (פסחים סד.); השל״ה: ״גמרו להקריב, פותחין העזרה. יצאה כת א׳, נכנס כת ב׳, נועלין דלתות העזרה״; ובחול — המאירי: ״תיכף שהיה ענין ההקרבה נעשה היו יוצאין וצולין את פסחיהם״"],
        [C[1].lock + 0.4, "״כמעשה הראשונה כך מעשה השניה והשלישית״ (ה, ז)"],
        [C[1].exit0, sh ? "בשבת: ״שניה בחיל״ (פסחים סד:) — ברטנורא: ״בחיל — בין הסורג לחומת העזרה של נשים״" : "״יצתה שניה, נכנסה שלישית״ (ה, ז) — פותחין את העזרה, ונועלין אחר הנכנסים"],
        [C[2].lock + 0.4, "״רבי יהודה אומר: מימיהם של כת שלישית לא הגיעו לאהבתי כי ישמע ה׳, מפני שעמה מועטין״ (ה, ז)"],
        [C[2].exit0, sh ? "בשבת: ״והשלישית במקומה עומדת״ (פסחים סד:); הרמב״ם: ״והשלישית עומדין במקומן בעזרה, ושוהים הכל עד מוצאי שבת״ (א, יז)" : "״יצאת שלישית״ — וצולין את פסחיהם (המאירי)"],
        [T.wash0, sh ? "״ורוחצין את העזרה בשבת, שאין אסור שבות במקדש״ (רמב״ם קרבן פסח א, טז); במשנה: ״אלא שהכהנים מדיחים את העזרה שלא ברצון חכמים״ (ה, ח)" : "״שלמה כת שלישית ויצאת — רוחצים את העזרה״ (רמב״ם קרבן פסח א, טו)"],
        [T.end0, sh ? "״חשכה — יצאו וצלו את פסחיהן״ (ה, י) — ברטנורא: ״שאין צליית הפסח דוחה את השבת״. מספר האנשים, השורות, מקומות העמידה והשעות — בחירת מודל" : "בחול כל כת יוצאת מיד וצולה (המאירי פסחים סד.). מספר האנשים, השורות, מקומות העמידה והשעות — בחירת מודל"]
      ];
      return L.sort((a, b) => a[0] - b[0]);
    };
    const keys = () => {
      const c0 = C[0], c1 = C[1], c2 = C[2];
      // (the rows seen from the north-east, clear of the altar; the going out seen from the rows' heads toward the gate - PESACH_CAMS_487)
      const wide = [[118, 64, 52], [44, 16, -8]], gate = [[70, 30, 24], [86, 16, 0]], rows = [[76, 26, -42], [52, 17, -20]], altarEnd = [[68, 23, -18], [51, 17.5, -9]], hooks = [[68, 25, -34], [52, 18.5, -50]];
      const ex = [[64, 30, -38], [86, 16, -4]];
      return [
        [0, ...wide], [3.5, ...wide],
        [c0.t0 + 0.8, ...gate], [c0.lock - 0.6, ...gate],
        [c0.lock + 0.6, ...wide], [c0.pass0 - 0.4, ...rows], [c0.pass0 + 4, ...rows],
        [c0.pass0 + 5, ...altarEnd], [c0.hang0 - 0.4, ...altarEnd],
        [c0.hang0 + 0.4, ...hooks], [c0.emu0 + 1.0, ...hooks],
        [c0.emu0 + 2.2, [80, 31, 33], [57, 20, 40]], [c0.emu1 - 0.6, [80, 31, 33], [57, 21.5, 34]],
        [c0.exit0 + 0.4, ...ex], [c1.t0 + 2, ...ex],
        [c1.lock + 0.4, ...wide], [c1.pass0 + 0.4, ...rows], [c1.pass0 + 3.2, ...altarEnd], [c1.exit0 - 0.2, ...altarEnd],
        [c1.exit0 + 0.6, ...ex], [c2.t0 + 2, ...ex],
        [c2.lock + 0.4, ...rows], [c2.pass0 + 3, ...altarEnd], [c2.exit0, ...altarEnd],
        [c2.exit0 + 1, ...wide], [T.wash0 + 0.5, [100, 50, 44], [46, 16, 0]], [T.end0, [100, 50, 44], [46, 16, 0]], [T.end, ...wide]
      ];
    };
    // ---- sounds: the trumpets when the gates are shut (5:5) and at each reading of the Hallel (the Rambam 1:12)
    const BLASTS = () => { const a = []; for (const c of C) { a.push(c.lock + 0.2); a.push(c.pass0 + 0.6); if (c.pass1 - c.pass0 > 8) a.push(c.pass0 + 6); } return a; };
    let sndT = -1;
    // ---- start, stop
    const W = () => SH.walk;
    const leave = () => {
      if (!PS.saved) return;
      PS.saved = null;
      G.visible = false;
      const NG = SH.nightGates; if (NG && typeof NG.release === "function") { try { NG.release(); } catch (_) {} }
      if (SH.demoHour) SH.demoHour.clear();
    };
    const finish = () => { PS.run = false; sndT = -1; leave(); };
    const start = () => {
      const Wk = W();
      if (!Wk) return false;
      if (typeof SH.stopDemos === "function") SH.stopDemos("pesachDemo");
      build(); FLC.clear();
      Z_END = altarN() - 2.6; Z_HEAD = rowZ(NP - 1);
      PS.saved = { at: Date.now() };
      G.visible = true;
      PS.run = true;
      apply(0);
      Wk.run(keys(), caps(), finish);
      return true;
    };
    const stop = () => { if (!PS.run) return; const Wk = W(); if (Wk && Wk.on) Wk.stop(); else finish(); };
    ctx2.animated.push(() => {
      if (!PS.run) return;
      const Wk = W(); const t = Math.max(0, Wk && typeof Wk.now === "function" ? Wk.now() : 0);
      try { apply(t); } catch (e) { if (!PS.warned) { PS.warned = true; console.warn("[pesach]", e && e.message); } }
      if (SH.demoHour) SH.demoHour.set(hourAt(t), t < C[0].t0 ? "התמיד של בין הערבים" : t < T.wash0 ? "שחיטת הפסח — כת " + ["ראשונה", "שניה", "שלישית"][Math.max(0, cycAt(t))] : t < T.end0 ? "רחיצת העזרה" : "", true);
      if (sndT >= 0 && t > sndT && t - sndT < 1 && typeof SH.sfx === "function") { for (const b of BLASTS()) if (sndT < b && t >= b) { try { SH.sfx("trumpets"); } catch (_) {} } }
      sndT = t;
    });
    const walkEntry = () => (SH.demoStops || []).find((q) => q.id === "walk");
    (SH.demoStops || (SH.demoStops = [])).push({
      id: "pesachDemo", running: () => PS.run, stop,
      pause: () => { const w = walkEntry(); if (w) w.pause(); },
      resume: () => { const w = walkEntry(); if (w) w.resume(); },
      paused: () => { const w = walkEntry(); return !!(w && w.paused()); },
      restart: () => { stop(); start(); }
    });
    SH.pesachDemo = { start, stop, T, C, at: (t) => { build(); FLC.clear(); Z_END = altarN() - 2.6; Z_HEAD = rowZ(NP - 1); G.visible = true; apply(t); }, done: () => { G.visible = false; leave(); } };
  }
