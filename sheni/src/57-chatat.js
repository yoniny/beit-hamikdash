  // plugin/js/chatat.js
  // ===== Beit Sheni 5.0.0 (CHATAT_488): THE CHATAT'S BLOOD - THE BEAST'S ABOVE, ON THE FOUR HORNS; THE BIRD'S BELOW =====
  // The user, 8.12.2026 21:38 ("תוסיף הדגמה של נתינת דם בד' קרנות של חטאת ומיצוי דם בחטאת העוף (באותה הדגמה) שים לב למיקום של המיצוי
  // ביחס לסובב"), 21:43 ("אתה יודע שהחטאת זה עם כהן, נכון? שעולה בכבש"), 21:45 ("וכמובן שיש יסוד אח״כ"), 21:49 ("העליה בסובב היא
  // בעייתית וצריכה המון תשומת לב!"). The words, as read in his library:
  //  - Zevachim 5:3 (80:29): "ודמן טעון ארבע מתנות על ארבע קרנות. כיצד. עלה בכבש ופנה לסובב, ובא לו לקרן דרומית מזרחית, מזרחית צפונית,
  //    צפונית מערבית, מערבית דרומית. שירי הדם היה שופך על יסוד דרומי";
  //  - the Rambam, Maaseh HaKorbanot 5:7 (341:73) - "מחצי מזבח ולמעלה... וטובל אצבעו הימנית הסמוכה לגודל בדם. וסומך באצבעו הגדולה מכאן
  //    ובגודל מכאן ומחטא ויורד כנגד חדה של קרן עד שיכלה כל הדם שבאצבעו"; 5:8 (341:74) "וכשגומר הנתינה על הקרן מקנח אצבעו בשפת המזרק.
  //    ואחר כך טובל פעם שניה"; 5:10 (341:76) "עולה בכבש ופונה לימינו ומהלך על הסובב ונותן בקרן דרומית מזרחית תחלה... ועל יסוד אותה
  //    הקרן שהשלים בה המתנות הוא שופך שירי הדם... זה יסוד דרומי";
  //  - the bird: the Rambam 7:6 (341:118) "מולק אותה בקרן דרומית מערבית... ויורד בצפרנו עד שיחתך הסימנין או רב אחד מהן ואינו מבדיל
  //    הראש מן הגוף... ומזה מדמה על קיר המזבח למטה מאמצעו. ושירי הדם מתמצים על היסוד"; 7:8 (341:120) "אוחז שתי רגליה בין שתי
  //    אצבעותיו ושתי אגפיה בין שתי אצבעותיו. ומותח צוארה אל רחב שתי אצבעותיו ומולק"; Kinim 1:1 (90:2) "חטאת העוף נעשית למטה, וחטאת
  //    בהמה למעלה. עולת העוף נעשית למעלה, ועולת הבהמה למטה".
  // THE WAY UP (the user's care, 21:49): from the big ramp's lower third onto the small ramp east of it (40-altar.js SMALL_RAMPS3/4_211 -
  // Rashi, Zevachim 62b: its piece along the big ramp flush with it, then its diagonal up to the sovev's height, its head cut along the
  // sovev's edge) - "ופונה לימינו" - and on the sovev's walk (between the upper wall and the slab's edge) to the south-east corner; round
  // the sovev to the four; down: by the same small ramp and the big ramp to the walk to the yesod (Rashi's, from the big ramp's west side),
  // or - in Tosafot's reading (the switch: the third ramp on the west, SH.ramps.tosafot) - by the western ramp, the Lechem Shamayim's "לירידה,
  // שבו יורדין מן המזבח להוליך בו שירים ליסוד דרומי", and the walk beside it. The other altar (R. Yose's first, 28) by its own measures.
  // MODEL CHOICES: where each one stands, the gestures, the times, the eye; the bird's form; the blood's marks.
  //@@include fig-kit
  //@@include mizrak
  async function buildChatat(ctx2) {
    const SH = ctx2.shared;
    if (!ctx2.root || !SH.priestKit || typeof tm_figKit !== "function") return;
    const CH = { run: false, saved: null };
    const G = new Group();
    G.name = "chatatDemo";
    //@@include blood-kit
    G.visible = false;
    G.userData.noPickTree = true;
    ctx2.root.add(G);
    const FK = tm_figKit(ctx2, SH.priestKit, G);
    if (!FK) return;
    const { fl, FLC, KF, kohen, rest, stand, toW, reach, way, along, RH, LH, holdMz, mzLip } = FK;
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
    const win = (t, a, b) => sm((t - a) / Math.max(1e-3, b - a));
    const std = (c, o) => new MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6 }, o || {}));
    const F = LV.KOH;
    const BKt = tm_bloodKit(G), bloodM = BKt.mat, goldM = (ctx2.M && ctx2.M.gold) || std(0xd2ab3e, { metalness: 0.85, roughness: 0.3 });
    const mk = (geo, m, par) => { const o = new Mesh(geo, m); o.castShadow = true; o.userData.noPick = true; (par || G).add(o); return o; };
    const _p = new Vector3(), _q = new Vector3(), _r = new Vector3(), _c = new Vector3(), _s = new Vector3();
    // NAIL_501: the hand turned so that its fingers go along F and its palm looks toward N, in the figure's own frame (as arm-k.js handQ:
    // the hand's frame - the fingers down, the palm toward (-sd sin 0.95, 0, -cos 0.95))
    const handQl = (sd, F, N) => {
      const Fh = new Vector3(0, -1, 0), Nh = new Vector3(-sd * Math.sin(0.95), 0, -Math.cos(0.95)), Bh = new Vector3().crossVectors(Fh, Nh);
      const Fn = F.clone().normalize(), Nt = N.clone().addScaledVector(Fn, -N.dot(Fn)).normalize(), Bt = new Vector3().crossVectors(Fn, Nt);
      return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(Fn, Nt, Bt).multiply(new Matrix4().makeBasis(Fh, Nh, Bh).transpose()));
    };
    const BIRD_S = 1.6;
    // ---- the altar's measures now (40-altar.js): its place (SH.altarPlace, z), the Mishnah's or R. Yose's first (28), the small ramps' reading
    const AL = () => {
      const P = SH.altarPlace, D = P && P.dz && P.dz[P.current] != null ? P.dz[P.current] : 12.5;
      const Y = !!(SH.altarMeasures && SH.altarMeasures.mode === "yose"), W = Y ? 28 : 32, RX = Y ? 2 : 0, RZ = Y ? -4 : 0, SDX = Y ? 2.6 : 4.6;
      const x0 = 71.5 - W, z1 = -19.5 + W, ZT = 42.6 - 32 / 3 + RZ, ZJ = ZT - 4, ZH = 11.69 + RZ, tos = !!(SH.ramps && SH.ramps.tosafot);
      const sE = 70.08, sW = x0 + 1.42, sN = -18.08, sS = z1 - 1.42;   // the sovev's walk: its middle line on each side
      return { D, Y, W, RX, RZ, SDX, x0, z1, ZT, ZJ, ZH, tos, sE, sW, sN, sS,
        horns: { se: [69.5, z1 - 2], ne: [69.5, -17.5], nw: [x0 + 2, -17.5], sw: [x0 + 2, z1 - 2] },   // each horn's outer corner (its edge - "חדה")
        out: { se: [1, 1], ne: [1, -1], nw: [-1, -1], sw: [-1, 1] } };
    };
    const H = (A, x, y, lz) => [x, y, lz + A.D];   // the altar's frame to the house's (its place)
    // ---- the build
    let D = null;
    const build = () => {
      if (D) return D;
      D = {};
      D.k1 = kohen(11, "chatatPriest");
      D.k2 = kohen(12, "chatatBirdPriest");
      // NAIL_501 (יוני, 9.12.2026: ״הגדלת ציפורן לכהן המולק?״; ״ב, אצבע״): ״קוצץ ויורד בצפרן ממול ערף״ (רמב״ם מעשה הקרבנות ו, כג,
      // 341:111); ״ויורד בצפרנו״ (ז, ו, 341:118). הציפורן של האצבע שליד האגודל ביד ימין - גדולה, כדי שתיראה (גודלה - בחירת מודל):
      // לוח דק על גב קצה האצבע, ובולט מעט מעבר לה. מקומה - מן היד עצמה בתנוחת "point" (הנקודה הנמוכה ביותר - קצה האצבע; גב היד -
      // הפוך מכף היד, shared/frag/arm-k.js handQ), והיא נראית רק במליקה (בה היד בתנוחה הזאת)
      try {
        const hd = D.k2.arms[RH].hd, KK = SH.priestKit, gP = KK && typeof KK.handWr === "function" ? KK.handWr(RH, "point") : null;
        if (hd && gP) {
          const pa = gP.attributes.position, v = new Vector3(), Tp = new Vector3(0, 1e9, 0);
          let y0 = -1e9;
          for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i); if (v.y < Tp.y) Tp.copy(v); if (v.y > y0) y0 = v.y; }
          const Hl = y0 - Tp.y, r = 0.074 * Hl, C = new Vector3(); let n = 0;
          for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i); if (v.distanceTo(Tp) < 2.6 * r) { C.add(v); n++; } }
          C.multiplyScalar(1 / Math.max(1, n));
          const dir = Tp.clone().sub(C).normalize(), back = new Vector3(RH * Math.sin(0.95), 0, Math.cos(0.95));
          back.addScaledVector(dir, -back.dot(dir)).normalize();
          const nail = new Mesh(new SphereGeometry(1, 14, 8).scale(r * 0.95, r * 0.28, r * 1.9), new MeshStandardMaterial({ color: 0xead7c6, roughness: 0.35 }));
          nail.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(new Vector3().crossVectors(back, dir), back, dir));
          nail.position.copy(Tp).addScaledVector(dir, -0.35 * r).addScaledVector(back, 0.78 * r);
          nail.castShadow = false; nail.userData.noPick = true; nail.visible = false; nail.name = "melikaNail";
          hd.add(nail); D.nail = nail; D.HL = Tp.length();
        }
      } catch (_) { D.nail = null; }
      // the mizrak (shared/frag/mizrak.js): its blood within. MIZRAK_ROD_501: נאחז בקצה הידית (at: "rod")
      D.mz = tm_mizrak(goldM, { r: 0.15, at: "rod", bloodMat: bloodM, seg: 24 });
      D.mz.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
      G.add(D.mz);
      const bl = D.mz.userData.blood; if (bl) bl.visible = true;
      // the blood on each horn's edge: two narrow strips on the two outer faces at the corner, growing down as his finger goes
      D.marks = {};
      const markG = new PlaneGeometry(0.11, 1).translate(0, -0.5, 0);
      // BLOOD_KIT_501: כל סימן - תמונה של דם שנמשח באצבע ונזל (לא פס צבוע)
      const markG2 = new PlaneGeometry(0.15, 1).translate(0, -0.5, 0);
      let mi = 0;
      for (const k of ["se", "ne", "nw", "sw"]) { D.marks[k] = [mk(markG2, BKt.dmat("run", 11 + mi++)), mk(markG2, BKt.dmat("run", 11 + mi++))]; for (const m of D.marks[k]) { m.castShadow = false; m.visible = false; m.renderOrder = 4; } }
      void markG;
      // the remainder: its stream and its pool on the yesod
      // BLOOD_KIT_501: השפיכה כטיפות; השלולית על היסוד - צורה לא סגלגלה ומבריקה
      D.drip = BKt.drops(48);
      D.pool = BKt.decal("pool", 0.7, 0.7, 3, true);
      // the bird (a turtledove or a young pigeon; its form - a model choice): its body along +z, its head and neck forward; the head on a pivot
      // BIRD_SEEN_501 (יוני: ״לא רואים את העוף שהוא ממצה״): העוף גדול פי 1.6 (גודלו - בחירת מודל), ומבט קרוב אליו (keys)
      { const g = new Group(), grey = std(0x8f8f96, { roughness: 0.85 }), dark = std(0x5e5e66, { roughness: 0.85 }), pink = std(0xc58a86, { roughness: 0.7 });
        mk(new SphereGeometry(1, 14, 10).scale(0.085, 0.08, 0.15), grey, g);
        for (const s of [-1, 1]) { const w = mk(new SphereGeometry(1, 10, 8).scale(0.03, 0.06, 0.14), dark, g); w.position.set(s * 0.075, 0.015, -0.02); }
        const tl = mk(new BoxGeometry(0.09, 0.015, 0.14), dark, g); tl.position.set(0, 0.01, -0.19);
        for (const s of [-1, 1]) { const lg = mk(new CylinderGeometry(0.006, 0.006, 0.08, 5), pink, g); lg.position.set(s * 0.03, -0.09, -0.02); }
        const neck = new Group(); neck.position.set(0, 0.04, 0.12); g.add(neck);
        mk(new CylinderGeometry(0.03, 0.04, 0.09, 8).rotateX(0.5).translate(0, 0.03, 0.02), grey, neck);
        const hd = mk(new SphereGeometry(0.042, 10, 8), grey, neck); hd.position.set(0, 0.075, 0.05);
        const bk = mk(new ConeGeometry(0.012, 0.035, 6).rotateX(Math.PI / 2), dark, neck); bk.position.set(0, 0.07, 0.095);
        const cut = mk(new SphereGeometry(1, 8, 6).scale(0.03, 0.008, 0.02), bloodM, neck); cut.position.set(0, 0.06, 0.0); cut.visible = false;
        g.scale.setScalar(BIRD_S); g.visible = false; G.add(g);
        D.bird = { g, neck, cut }; }
      // its blood on the wall below the red line (the spots of the sprinkling) and its streak down to the yesod (the pressing)
      // BLOOD_KIT_501: ההזאה - כתם וטיפות שניתזו על הקיר; המיצוי - נזילות לאורך הקיר אל היסוד; ושם - שלולית קטנה
      D.spots = BKt.decal("splash", 0.46, 0.46, 5);
      D.streak = mk(new PlaneGeometry(0.2, 1).translate(0, -0.5, 0), BKt.dmat("run", 7)); D.streak.castShadow = false; D.streak.visible = false; D.streak.renderOrder = 4;
      D.bpool = BKt.decal("pool", 0.4, 0.4, 9, true);
      // the name tags (as the Hakhel's, HAKHEL_TAGS_488)
      const tagMat = (text) => {
        const cv = document.createElement("canvas"), c = cv.getContext("2d"), fs = 46, font = "600 " + fs + "px 'Segoe UI', Arial, sans-serif";
        c.font = font; const w = Math.ceil(c.measureText(text).width) + 36, h = fs + 26; cv.width = w; cv.height = h; c.font = font;
        c.fillStyle = "rgba(42,32,22,0.84)"; const r = 14;
        c.beginPath(); c.moveTo(r, 0); c.lineTo(w - r, 0); c.quadraticCurveTo(w, 0, w, r); c.lineTo(w, h - r); c.quadraticCurveTo(w, h, w - r, h); c.lineTo(r, h); c.quadraticCurveTo(0, h, 0, h - r); c.lineTo(0, r); c.quadraticCurveTo(0, 0, r, 0); c.fill();
        c.fillStyle = "#ffe7a8"; c.textAlign = "center"; c.textBaseline = "middle"; c.direction = "rtl"; c.fillText(text, w / 2, h / 2 + 2);
        const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace;
        const sp = new Sprite(new SpriteMaterial({ map: tx, depthTest: false, transparent: true })); sp.renderOrder = 45; sp.center.set(0.5, 0); sp.scale.set(0.46 * w / h, 0.46, 1); sp.visible = false; G.add(sp); return sp;
      };
      D.tag1 = tagMat("כהן — חטאת בהמה"); D.tag2 = tagMat("כהן — חטאת העוף");
      return D;
    };
    // ---- the times (seconds)
    const T = { up0: 1.0, horn: [15.2, 27.2, 39.2, 51.2], gift: 4.4, down0: 56.0, pour0: 79.0, pour1: 82.0, bird0: 82.5, melika0: 86.0, melika1: 89.0, haza0: 89.3, haza1: 91.8, mitz0: 92.1, mitz1: 96.0, end: 100 };   // MELIKA_501: יותר זמן לעוף
    const ORDER = ["se", "ne", "nw", "sw"];
    const V_DOWN = 4.6;
    // the times now: the way down is as long as the reading makes it (round the sovev in Rashi's) - the pouring and the bird after it
    const times = () => {
      const A = AL(), PDn = hw(A, ways(A).down), need = PDn.len / V_DOWN + 0.6, off = Math.max(0, need - (T.pour0 - T.down0));
      const T2 = Object.assign({}, T); for (const k of ["pour0", "pour1", "bird0", "melika0", "melika1", "haza0", "haza1", "mitz0", "mitz1", "end"]) T2[k] = T[k] + off;
      return T2;
    };
    // the ways, in the altar's frame (x, local z)
    const ways = (A) => {
      const ex = 64.59 + A.RX, exH = ex + A.SDX, wx = 46.41 + A.RX, wxH = wx - A.SDX;
      const corner = { se: [A.sE, A.sS], ne: [A.sE, A.sN], nw: [A.sW, A.sN], sw: [A.sW, A.sS] };
      // FABLE_SCAN_500 F17: across to the small ramp inside its piece along the big ramp (ZJ .. ZT) - not at its south end, where it begins (the feet fell to the floor)
      const up = [[55.5 + A.RX, 45 + A.RZ], [55.8 + A.RX, A.ZT - 1.0], [ex, A.ZT - 1.4], [ex, A.ZJ], [exH, A.ZH], [exH + 0.1, A.sS + 0.25], corner.se];
      const round = [[corner.se, corner.ne], [corner.ne, corner.nw], [corner.nw, corner.sw]];
      const f = (A.ZJ - (12.6 + A.RZ)) / (A.ZJ - A.ZH), px = 44.41 + A.RX;
      // FABLE_SCAN_500 F18: in Rashi's reading the south sovev is closed by the big ramp's head (it stands over it, a hair from the altar) - the
      // way down from the south-west horn is back round the sovev to the small ramp in the east (the question asked of the user, 604)
      const down = A.tos
        ? [corner.sw, [wxH, A.sS + 0.25], [wxH, A.ZH], [wx, A.ZJ], [wx, A.ZT - 0.35], [px, A.ZT - 0.35], [px, A.ZJ], [px - A.SDX * f + 0.2, 12.6 + A.RZ + 0.5]]
        : [corner.sw, corner.nw, corner.ne, corner.se, [exH + 0.1, A.sS + 0.25], [exH, A.ZH], [ex, A.ZJ], [ex, A.ZT - 1.4], [56 + A.RX, A.ZT - 1.0], [48.3 + A.RX, 36.5 + A.RZ], [A.x0 + 1.4, 12.6 + A.RZ + 0.6]];
      return { up, round, down, corner };
    };
    // the house's points of a way
    const hw = (A, pts) => way(pts.map(([x, z]) => [x, z + A.D]));
    const yawTo = (x, z, px, pz) => Math.atan2(px - x, pz - z);
    // walking along P from t0 at v amot a second; the floor's ray from over the altar
    const walkOn = (K, P, t, t0, v, yaw1) => {
      const s = (t - t0) * v, q = along(P, s), mv = s > 0 && s < P.len;
      let y = fl(q[0], q[1], F + 14, 30);
      // (a narrow cleft under his feet, both its sides higher - the hair between two walks: he steps over it)
      for (const [dx, dz] of [[0.35, 0], [0, 0.35]]) { const a = fl(q[0] - dx, q[1] - dz, F + 14, 30), b = fl(q[0] + dx, q[1] + dz, F + 14, 30); if (a - y > 0.8 && b - y > 0.8) y = Math.min(a, b); }
      stand(K, q[0], y + (mv ? Math.abs(Math.sin(t * 7.5)) * 0.03 : 0), q[1], !mv && yaw1 != null ? yaw1 : q[2], 0);
      return mv;
    };
    const V_UP = 3.0, V_ROUND = 4.2;
    // ---- one frame
    const apply = (t) => {
      const d = build(), A = AL(), WY = ways(A), K1 = d.k1, K2 = d.k2, T = times();
      for (const k of ORDER) for (const m of d.marks[k]) m.visible = false;
      d.drip.begin(); d.pool.visible = false; d.spots.visible = d.streak.visible = d.bpool.visible = false; d.bird.g.visible = false; d.bird.cut.visible = false;
      // ---- the first priest: up, round the four horns, down to the yesod
      const PU = hw(A, WY.up), PD = hw(A, WY.down);
      let phase = "up", hk = -1, hu = 0;
      if (t < T.horn[0]) walkOn(K1, PU, t, T.up0, V_UP);
      else if (t < T.down0) {
        for (let i = 0; i < 4; i++) if (t >= T.horn[i]) hk = i;
        const h0 = T.horn[hk], k = ORDER[hk], c = WY.corner[k], hc = A.horns[k];
        if (t < h0 + T.gift) { phase = "gift"; hu = (t - h0) / T.gift; stand(K1, c[0], fl(c[0], c[1] + A.D, F + 14, 30), c[1] + A.D, yawTo(c[0], c[1], hc[0], hc[1]), 0); }
        else if (hk < 3) { phase = "round"; const P = hw(A, WY.round[hk]); walkOn(K1, P, t, h0 + T.gift, V_ROUND); }
        else { phase = "wait"; stand(K1, c[0], fl(c[0], c[1] + A.D, F + 14, 30), c[1] + A.D, yawTo(c[0], c[1], hc[0], hc[1]), 0); }
      } else if (t < T.pour0) { phase = "down"; walkOn(K1, PD, t, T.down0, V_DOWN); }
      else { phase = "pour"; const e = WY.down[WY.down.length - 1], yb = [A.x0 + 1.5, A.z1 - 0.5], bk = win(t, T.pour1 + 0.4, T.pour1 + 1.6) * 1.6, ex = e[0] + bk * 0.25, ez = e[1] + bk;   // (and a step back after it)
        stand(K1, ex, fl(ex, ez + A.D, F + 14, 30), ez + A.D, yawTo(e[0], e[1], yb[0], yb[1]), 0.12 * win(t, T.pour0, T.pour0 + 0.6) * (1 - win(t, T.pour1, T.pour1 + 0.4))); }
      // the mizrak in his left hand, before him; his right hand: at rest, or dipping, giving on the horn's edge, wiping on the rim
      // MIZRAK_ROD_501: ביד שמאל, בקצה הידית; הכלי לפניו, אל אמצע גופו. בשפיכה הפה נוטה קדימה, אל היסוד (עד כ־70 מעלות), וחוזר
      const T0 = times(), gam = phase === "pour" ? 1.2 * win(t, T0.pour0, T0.pour0 + 0.8) * (1 - win(t, T0.pour1 + 0.1, T0.pour1 + 0.7)) : 0;
      const rim = holdMz(K1, LH, d.mz, _c.set(0.2, KF.sy - 0.5 + 0.1 * gam, 0.3 + 0.08 * gam), -0.5, gam, 1, null, _r);
      if (phase === "gift") {
        const k = ORDER[hk], hc = A.horns[k], so = A.out[k], ex = hc[0] + so[0] * 0.05, ez = hc[1] + so[1] * 0.05 + A.D;
        const top = F + 9.95, bot = F + 9.1;
        // 0 .. 0.2 the finger into the blood; .. 0.35 up to the horn's top; .. 0.8 down its edge; .. 1 back, wiped on the rim
        if (hu < 0.2) reach(K1, RH, _q.copy(rim).add(new Vector3(0, -0.06 * Math.sin(hu / 0.2 * Math.PI), 0)), "point");
        else if (hu < 0.35) reach(K1, RH, _q.set(lerp(rim.x, ex, win(hu, 0.2, 0.35)), lerp(rim.y, top, win(hu, 0.2, 0.35)), lerp(rim.z, ez, win(hu, 0.2, 0.35))), "point");
        else if (hu < 0.8) reach(K1, RH, _q.set(ex, lerp(top, bot, win(hu, 0.35, 0.8)), ez), "point");
        else reach(K1, RH, _q.copy(rim).add(new Vector3(0, 0.02, 0)), "point");
      } else rest(K1, RH);
      // the horns' marks: given, they stay
      for (let i = 0; i < 4; i++) {
        const h0 = T.horn[i]; if (t < h0 + T.gift * 0.35) continue;
        const k = ORDER[i], hc = A.horns[k], so = A.out[k], u = clamp((t - h0 - T.gift * 0.35) / (T.gift * 0.45), 0, 1), len = 0.85 * u + 0.02;
        const [ma, mb] = d.marks[k], top = F + 9.97;
        ma.visible = mb.visible = true;
        ma.position.set(hc[0] + so[0] * 0.004, top, hc[1] + A.D - so[1] * 0.055); ma.rotation.set(0, so[0] > 0 ? Math.PI / 2 : -Math.PI / 2, 0); ma.scale.set(1, len, 1);
        mb.position.set(hc[0] - so[0] * 0.055, top, hc[1] + A.D + so[1] * 0.004); mb.rotation.set(0, so[1] > 0 ? 0 : Math.PI, 0); mb.scale.set(1, len, 1);
      }
      // the remainder poured on the yesod's south (in the south-west corner, "יסוד דרומי")
      const yb = H(A, A.x0 + 1.5, F + 1.0, A.z1 - 0.5);
      if (phase === "pour") {
        // MIZRAK_ROD_501: הדם יוצא מן השפה הקדמית (הרחוקה מן היד) ונופל על היסוד שתחתיה; השלולית שם
        const lip = mzLip(d.mz, -Math.PI / 2, _q), pz = clamp(lip.z, A.z1 + A.D - 0.92, A.z1 + A.D - 0.08), land = _s.set(lip.x, yb[1] + 0.02, pz);
        if (!CH.pool) CH.pool = new Vector3();
        if (t < T.pour0 + 0.85 || !CH.poolSet) { CH.pool.copy(land); CH.poolSet = true; }   // (BLOOD_KIT_501: a segment that starts after the pour finds its place too)
        if (t > T.pour0 + 0.6 && t < T.pour1 + 0.3) d.drip.stream(lip, land, t, { n: 18, r: 0.02 });   // BLOOD_KIT_501
        if (d.mz.userData.blood) d.mz.userData.blood.visible = t < T.pour1;
      } else if (d.mz.userData.blood) d.mz.userData.blood.visible = true;
      if (t > T.pour0 + 0.8) { const pp = CH.poolSet ? CH.pool : _s.set(yb[0], yb[1] + 0.02, yb[2]); d.pool.visible = true; d.pool.position.set(pp.x, yb[1] + 0.012, pp.z); const g = win(t, T.pour0 + 0.8, T.pour1); d.pool.scale.set(0.3 + 0.7 * g, 1, 0.3 + 0.7 * g); }
      // ---- the second priest, the bird, at the south-west corner below - on the floor west of the yesod, his face east to the wall
      const wx = A.x0 + 1.0, bz = A.z1 - 3.4, kx = A.x0 - 0.65;   // the wall's face (over the west yesod) and the place by the corner
      stand(K2, kx, fl(kx, bz + A.D, F + 14, 30), bz + A.D, Math.PI / 2, t >= T.haza0 ? 0.18 : 0);
      rest(K2);
      if (t >= T.bird0 - 3) {
        // the bird in his left hand (its legs and wings between his fingers), its neck stretched forward; his right hand at its nape
        const hold = t < T.haza0 ? 0 : t < T.mitz0 ? win(t, T.haza0, T.haza0 + 0.6) : 1, press = win(t, T.mitz0, T.mitz0 + 0.8);
        const bx = lerp(lerp(kx + 0.6, wx - 0.4, hold), wx - 0.2, press), by = F + lerp(lerp(2.45, 2.75, hold), 2.35, press), bzz = bz + A.D;
        reach(K2, LH, _q.set(bx - 0.1 * BIRD_S, by - 0.05 * BIRD_S, bzz + 0.12 * BIRD_S), "grip");
        const b = d.bird; b.g.visible = true; b.g.position.set(bx, by, bzz); b.g.rotation.set(0, Math.PI / 2, 0);
        // BIRD_SEEN_501: במליקה היד הימנית מעל העורף, והאצבע יורדת אליו מלמעלה (״ויורד בצפרנו״) - פרק היד מעליו ומעט אליו
        if (D.nail) D.nail.visible = t >= T.melika0 - 0.3 && t < T.melika1 + 0.2;   // NAIL_501
        // NAIL_501: the finger down to the nape - the hand turned so (the fingers down and a little forward, the palm toward him, the nail
        // toward the bird's head), the wrist above the nape by the hand's length, so that the fingertip is on it. (Until now the hand was
        // not turned: the finger went on along the forearm, up into the air)
        if (t >= T.melika0 - 0.3 && t < T.melika1 + 0.2) {
          b.g.updateMatrixWorld(true); const nape = b.cut.localToWorld(_s.set(0, 0.012, 0));   // (the cut's place on the nape - the fingertip on it)
          const yw = K2.st.yaw, cy = Math.cos(yw), sy = Math.sin(yw), Fl = _r.set(0, -0.96, 0.28).normalize();
          const Fw = _c.set(Fl.x * cy + Fl.z * sy, Fl.y, -Fl.x * sy + Fl.z * cy), L = (D.HL || 0.3) * 0.94;
          reach(K2, RH, _q.copy(nape).addScaledVector(Fw, -L), "point", handQl(RH, Fl, new Vector3(0, 0.25, -1)));
        }
        // "ויורד בצפרנו עד שיחתך הסימנין... ואינו מבדיל" - the head bent back from the nape, still on
        const mel = win(t, T.melika0, T.melika1); b.neck.rotation.x = 0.9 * mel; b.cut.visible = mel > 0.3;
        // "ומזה מדמה על קיר המזבח למטה מאמצעו" - spots on the wall under the red line
        if (t >= T.haza0 + 0.8) { d.spots.visible = true; d.spots.position.set(wx - 0.004, F + 2.8, bzz); d.spots.rotation.set(0, -Math.PI / 2, 0); const g = win(t, T.haza0 + 0.8, T.haza1); d.spots.scale.setScalar(0.4 + 0.6 * g); }
        // "ושירי הדם מתמצים על היסוד" - the neck pressed to the wall, the blood running down to the yesod
        if (t >= T.mitz0 + 0.6) { const g = win(t, T.mitz0 + 0.6, T.mitz1); d.streak.visible = true; d.streak.position.set(wx - 0.005, F + 2.4, bzz); d.streak.rotation.set(0, -Math.PI / 2, 0); d.streak.scale.set(1, Math.max(0.02, (2.4 - 1.0) * g), 1);
          if (g > 0.85) { d.bpool.visible = true; d.bpool.position.set(wx - 0.45, F + 1.012, bzz); } }
      } else K2.G.visible = t >= T.down0;   // (he waits by the corner from when the first goes down)
      // the tags over their heads
      const top1 = 3.25;
      d.drip.end();
      d.tag1.visible = K1.G.visible; d.tag1.position.set(K1.st.x, K1.st.y + top1, K1.st.z);
      d.tag2.visible = K2.G.visible && t < T.bird0 + 0.9; d.tag2.position.set(K2.st.x, K2.st.y + top1, K2.st.z);   // (BIRD_SEEN_501: לא במבט הקרוב, שבו השלט מסתיר)
    };
    // ===== THE CAPTIONS and THE EYE
    const caps = () => { const T = times(); return [
      [0, "״חטאות הצבור והיחיד... ודמן טעון ארבע מתנות על ארבע קרנות. כיצד. עלה בכבש ופנה לסובב, ובא לו לקרן דרומית מזרחית, מזרחית צפונית, צפונית מערבית, מערבית דרומית״ (זבחים ה, ג)"],
      [6.5, "הרמב״ם (מעשה הקרבנות ה, י): ״עולה בכבש ופונה לימינו ומהלך על הסובב ונותן בקרן דרומית מזרחית תחלה״ — מן השליש התחתון של הכבש הגדול אל הכבש הקטן שבמזרחו, ובו עד הסובב"],
      [T.horn[0], "״וטובל אצבעו הימנית הסמוכה לגודל בדם. וסומך באצבעו הגדולה מכאן ובגודל מכאן ומחטא ויורד כנגד חדה של קרן עד שיכלה כל הדם שבאצבעו״ (רמב״ם, מעשה הקרבנות ה, ז) — ״מחצי מזבח ולמעלה״"],
      [T.horn[0] + T.gift - 0.4, "״וכשגומר הנתינה על הקרן מקנח אצבעו בשפת המזרק. ואחר כך טובל פעם שניה״ (ה, ח) — ומהלך על הסובב לקרן הבאה"],
      [T.horn[1], "הקרן השנייה — מזרחית צפונית"], [T.horn[2], "הקרן השלישית — צפונית מערבית"], [T.horn[3], "הקרן הרביעית — מערבית דרומית"],
      [T.down0, "״ועל יסוד אותה הקרן שהשלים בה המתנות הוא שופך שירי הדם... זה יסוד דרומי״ (ה, י); ״שירי הדם היה שופך על יסוד דרומי״ (זבחים ה, ג)" + (SH.ramps && SH.ramps.tosafot ?  " — יורד בכבש שבמערב: ״לירידה, שבו יורדין מן המזבח להוליך בו שירים ליסוד דרומי״ (לחם שמים, בית הבחירה ב, יד)" : " — לרש״י (זבחים סד.) ״יש לו כבש קטן במזרח לפנות הימנו לסובב״, ובמערב אין; ולכן כשהגיע לקרן מערבית דרומית ״היה צריך לחזור על עקיבו״ (תוספות שם, על דברי רש״י) — חוזר סביב הסובב אל הכבש הקטן שבמזרח")],
      [T.bird0, "״חטאת העוף נעשית למטה, וחטאת בהמה למעלה. עולת העוף נעשית למעלה, ועולת הבהמה למטה״ (קינים א, א)"],
      [T.bird0 + 1.8, "״כיצד אוחז חטאת העוף בשעת מליקה. אוחז שתי רגליה בין שתי אצבעותיו ושתי אגפיה בין שתי אצבעותיו. ומותח צוארה אל רחב שתי אצבעותיו ומולק״ (רמב״ם ז, ח)"],
      // MELIKA_501 (יוני: ״יש הבדל בין עולה לחטאת״): לשון המשנה בחטאת העוף, ומולה בעולת העוף
      [T.melika0, "״חטאת העוף כיצד היתה נעשית. היה מולק את ראשה ממול ערפה ואינו מבדיל״ (זבחים ו, ד). ובעולת העוף: ״היה מולק את ראשה ממול ערפה ומבדיל״ (ו, ה)"],
      [T.haza0, "״מולק אותה בקרן דרומית מערבית... ויורד בצפרנו עד שיחתך הסימנין או רב אחד מהן ואינו מבדיל הראש מן הגוף... ומזה מדמה על קיר המזבח למטה מאמצעו״ (ז, ו) — למטה מחוט הסיקרא"],
      [T.mitz0, "״ושירי הדם מתמצים על היסוד״ (ז, ו) — המיצוי על היסוד שלמטה, והסובב למעלה, מעל חוט הסיקרא"]
    ]; };
    const keys = () => {
      const A = AL(), V = (x, y, lz) => H(A, x, y, lz), T = times();
      // at each horn the eye stands out beside him, on his right (the hand that gives), a little above: his arm, the horn and its edge seen
      const WY = ways(A), side = (k) => { const c = WY.corner[k], h = A.horns[k], th = Math.atan2(h[0] - c[0], h[1] - c[1]), rx = -Math.cos(th), rz = Math.sin(th), o = A.out[k];
        return [V(c[0] + rx * 5.2 + o[0] * 1.6, F + 10.6, c[1] + rz * 5.2 + o[1] * 1.6), V(h[0] + o[0] * 0.3, F + 9.0, h[1] + o[1] * 0.3)]; };
      const ramp = [V(77, F + 15, 33), V(59, F + 3, 27)], se = side("se"), ne = side("ne"), nw = side("nw"), sw = side("sw");
      const down = [V(A.x0 + 4, F + 26, A.z1 + 36), V(A.x0 + 16, F + 3, A.z1 + 8)], low = [V(A.x0 - 9.5, F + 5.6, A.z1 + 2.2), V(A.x0 + 1.2, F + 3.6, A.z1 - 3.2)];   // (the bird's blood below the red line, the sovev over it)
      // BIRD_SEEN_501: מקרוב, מצפון־מערב ומעט מלמעלה - העוף ביד שמאל של הכהן, המליקה, ההזאה על הקיר והמיצוי אל היסוד
      const bird = [V(A.x0 - 2.6, F + 3.7, A.z1 - 3.4 - 2.9), V(A.x0 + 0.35, F + 2.2, A.z1 - 3.4)];
      return [[0, ...ramp], [T.horn[0] - 3, ...ramp], [T.horn[0] - 0.6, ...se], [T.horn[0] + T.gift, ...se],
        [T.horn[1] - 0.8, ...ne], [T.horn[1] + T.gift, ...ne], [T.horn[2] - 0.8, ...nw], [T.horn[2] + T.gift, ...nw], [T.horn[3] - 0.8, ...sw], [T.horn[3] + T.gift, ...sw],
        [T.down0 + 3, ...down], [T.pour0 - 2, ...down], [T.pour0 - 0.2, ...low], [T.bird0 - 0.2, ...low], [T.bird0 + 1.1, ...bird], [T.end, ...bird]];
    };
    // ===== START, STOP
    const W = () => SH.walk;
    const leave = () => {
      if (!CH.saved) return;
      const sv = CH.saved; CH.saved = null;
      G.visible = false;
      if (sv.lg) sv.lg.visible = sv.labels;
      if (SH.demoHour) SH.demoHour.clear();
    };
    const finish = () => { CH.run = false; leave(); };
    const start = () => {
      const Wk = W();
      if (!Wk) return false;
      if (typeof SH.stopDemos === "function") SH.stopDemos("chatatDemo");
      build(); FLC.clear(); CH.poolSet = false;
      let lg = null; try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
      CH.saved = { lg, labels: lg ? lg.visible : true };
      if (lg) lg.visible = false;
      G.visible = true;
      CH.run = true;
      apply(0);
      Wk.run(keys(), caps(), finish);
      return true;
    };
    const stop = () => { if (!CH.run) return; const Wk = W(); if (Wk && Wk.on) Wk.stop(); else finish(); };
    ctx2.animated.push(() => {
      if (!CH.run) return;
      const Wk = W(); const t = Math.max(0, Wk && typeof Wk.now === "function" ? Wk.now() : 0);
      try { apply(t); } catch (e) { if (!CH.warned) { CH.warned = true; console.warn("[chatat]", e && e.message); } }
      if (SH.demoHour) SH.demoHour.set(10, "נתינת דם החטאת");
    });
    const walkEntry = () => (SH.demoStops || []).find((q) => q.id === "walk");
    (SH.demoStops || (SH.demoStops = [])).push({
      id: "chatatDemo", running: () => CH.run, stop,
      pause: () => { const w = walkEntry(); if (w) w.pause(); },
      resume: () => { const w = walkEntry(); if (w) w.resume(); },
      paused: () => { const w = walkEntry(); return !!(w && w.paused()); },
      restart: () => { stop(); start(); }
    });
    SH.chatatDemo = { start, stop, get T() { return times(); }, at: (t) => { build(); FLC.clear(); G.visible = true; apply(t); return keys(); }, D: () => D };
  }
