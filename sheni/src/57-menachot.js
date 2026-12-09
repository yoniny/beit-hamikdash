  // plugin/js/menachot.js
  // ===== Beit Sheni 5.0.1 (MENACHOT_501): THE FIVE MEAL-OFFERINGS OF A VOW AND A GIFT - THEIR MAKING, THE BRINGING NEAR, THE HANDFUL AND
  // THE BURNING. יוני, 9.12.2026 17:50 (״כמה זמן יקח לך לעשות הדגמה ל... מנחות (5 סוגים)״), 17:54 (״תתחיל עם הדגמת המנחות״). The words,
  // as read in his library (the Rambam, Maaseh HaKorbanot, book 341):
  //  - 12:4 (341:211) the five that come "בנדר ונדבה": "מנחת הסלת... מנחת המחבת... מנחת המרחשת... מנחת מאפה תנור... מנחת רקיקין";
  //  - 13:5 (341:236) the fine flour: "נותן שמן בכלי. ואחר כך נותן עליו את הסלת. ואחר כך נותן שמן אחר על הסלת ובולל הסלת בו. ואחר כך
  //    נותנה בכלי שרת וצק לתוכה שמן... ונותן עליה לבונתה";
  //  - 13:6-7 (341:237-238) the pan and the deep pan: "ואחר כך לשה בפושרין ואופה אותה במחבת או במרחשת... ופותת אותה פתים ונותנה בכלי
  //    שרת ויוצק עליה שאר השמן ונותן לבונתה"; "מרחשת יש לה שפה והבצק שאופין אותו עליה רך... ומחבת אין לה שפה והבצק שאופין אותו בה קשה";
  //  - 13:8-9 (341:239-240) the oven: "אם חלות היא בולל הסלת בשמן ולש בפושרין ואופה ופותת ונותן בכלי שרת ונותן עליה לבונתה ואין בה
  //    יציקת שמן... ואם רקיקין היא לש את הסלת בפושרין ומושח את הרקיקין בשמן... ויראה לי שאחר אפיה מושח אותם"; "מושחן וחוזר ומושחן";
  //  - 13:10 (341:241) "אופין כל עשרון עשר חלות... כופל החלה לשנים והשנים לארבעה ומבדיל... וכלן פתיתין כזיתים";
  //  - 13:12-13 (341:243-244) the bringing: "מביא אדם סלת מתוך ביתו בקלתות של כסף... ומוליכה אצל כהן. והכהן מוליכה אצל המזבח ומגישה
  //    בקרן דרומית מערבית כנגד חדה של קרן ודיו. ומסלק את כל לבונתה לצד אחד וקומץ ממקום שנתרבה שמנה... ונותן הקמץ לכלי שרת... ומלקט את
  //    כל לבונתה ונותנה על הקמץ שבכלי ומעלהו על המזבח ומולחו. ונותנו על גבי האשים מכלי שרת"; "פושט אצבעותיו על פס ידו וקומץ";
  //  - 12:13 (341:220) "וקומצין מכלי שעל גבי קרקע. ואין מקדישין הקמץ בכלי שעל גבי קרקע" - so here he takes the handful from the vessel set
  //    on the floor, and the handful goes into a vessel in his hand; 12:9 (341:216) "והשאר נאכל לכהנים"; 12:23 (341:230) "ולישתן ועריכתן
  //    ואפיתן בפנים... וכל מעשיהן כשרים בזר עד שיבואו לבית הקמיצה. ומחבת ומרחשת היו בעזרה... ותנור של מקדש של מתכת היה";
  //  - the salt on the altar's top (40-altar.js SALT_HEAP_A2: "ובראשו של מזבח", Menachot 21b).
  // THE ORDER OF THE DEMONSTRATION: the fine flour's whole way (its making by its owner - an Israelite, "כשרים בזר" - at a table in the
  // court, the bringing to the priest, the bringing near at the south-west corner, the handful, its vessel, the frankincense on it, the
  // salt and the fire on the altar's top); then the four baked ones, each its own making only, at the same table, the pan and the oven
  // beside it, their vessels left in a row - "and the rest as the fine flour's" (the caption).
  // MODEL CHOICES: the table, the brazier and the oven, their places (south-west of the altar, by the corner of the bringing near), the
  // vessels' forms, the loaves' and the pieces' size, the gestures, the times and the eye.
  //@@include fig-kit
  async function buildMenachot(ctx2) {
    const SH = ctx2.shared;
    if (!ctx2.root || !SH.priestKit || typeof tm_figKit !== "function") return;
    const MN = { run: false, saved: null, kem: "rambam", off: 0, segB: 0 };
    const G = new Group();
    G.name = "menachotDemo";
    G.visible = false;
    G.userData.noPickTree = true;
    ctx2.root.add(G);
    const FK = tm_figKit(ctx2, SH.priestKit, G);
    if (!FK) return;
    const { fl, FLC, KF, kohen, rest, stand, reach, way, along, RH, LH, handW } = FK;
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
    const win = (t, a, b) => sm((t - a) / Math.max(1e-3, b - a));
    const std = (c, o) => new MeshStandardMaterial(Object.assign({ color: c, roughness: 0.6 }, o || {}));
    const F = LV.KOH, TOP = F + 9;
    const goldM = (ctx2.M && ctx2.M.gold) || std(0xd2ab3e, { metalness: 0.85, roughness: 0.3 });
    const silverM = std(0xd9dde3, { metalness: 0.85, roughness: 0.25 }), copperM = std(0xa0643a, { metalness: 0.6, roughness: 0.45 });
    const ironM = std(0x3a3a3e, { metalness: 0.6, roughness: 0.5 }), woodM = std(0x7a5634, { roughness: 0.85 });
    const flourM = std(0xf3efe4, { roughness: 0.95 }), oilM = std(0xd9b43c, { roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.85 });
    const doughM = std(0xe9dcbc, { roughness: 0.9 }), frankM = std(0xf7f4ea, { roughness: 0.5 }), coalM = std(0xff6a1a, { emissive: 0xff4a10, emissiveIntensity: 0.9 });
    const mk = (geo, m, par) => { const o = new Mesh(geo, m); o.castShadow = true; o.userData.noPick = true; (par || G).add(o); return o; };
    const _p = new Vector3(), _q = new Vector3(), _w = new Vector3();
    // the hand turned so that its fingers go along F and its palm looks toward N, in the figure's own frame (as 57-chatat.js handQl)
    const handQl = (sd, F2, N) => {
      const Fh = new Vector3(0, -1, 0), Nh = new Vector3(-sd * Math.sin(0.95), 0, -Math.cos(0.95)), Bh = new Vector3().crossVectors(Fh, Nh);
      const Fn = F2.clone().normalize(), Nt = N.clone().addScaledVector(Fn, -N.dot(Fn)).normalize(), Bt = new Vector3().crossVectors(Fn, Nt);
      return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(Fn, Nt, Bt).multiply(new Matrix4().makeBasis(Fh, Nh, Bh).transpose()));
    };
    // ---- the altar's measures now (as 57-chatat.js AL): its place (z), the Mishnah's or R. Yose's first
    const AL = () => {
      const P = SH.altarPlace, D = P && P.dz && P.dz[P.current] != null ? P.dz[P.current] : 12.5;
      const Y = !!(SH.altarMeasures && SH.altarMeasures.mode === "yose"), W = Y ? 28 : 32, RX = Y ? 2 : 0, RZ = Y ? -4 : 0;
      const x0 = 71.5 - W, z1 = -19.5 + W;
      return { D, Y, W, RX, RZ, x0, z1 };
    };
    const yawTo = (x, z, px, pz) => Math.atan2(px - x, pz - z);
    // ---- the vessels (a profile turned round the vertical: [radius, height] from the bottom)
    const lathe = (pts, seg) => new LatheGeometry(pts.map(([r, y]) => new Vector2(r, y)), seg || 28);
    const bowlG = (r, h) => lathe([[0, 0], [r * 0.55, 0], [r * 0.62, 0.012], [r * 0.9, h * 0.55], [r, h], [r * 0.97, h], [r * 0.86, h * 0.55], [r * 0.5, 0.025], [0, 0.025]]);
    let D = null;
    const build = () => {
      if (D) return D;
      D = {};
      D.owner = kohen(3, "minchaOwner", 0x5b4a3a);
      D.priest = kohen(14, "minchaPriest");
      // the table, the brazier with its two pans, the oven
      D.table = new Group(); G.add(D.table);
      { const top = mk(new BoxGeometry(2.6, 0.08, 1.05), woodM, D.table); top.position.y = 1.21;
        for (const [x, z] of [[-1.2, -0.42], [1.2, -0.42], [-1.2, 0.42], [1.2, 0.42]]) { const l = mk(new BoxGeometry(0.08, 1.2, 0.08), woodM, D.table); l.position.set(x, 0.6, z); } }
      // the brazier under the pans (18:39: ״למה הוא נראה כמו פנס?״ - until then a tall drum with a glowing top): a wide, low copper basin
      // on three legs, its coals within - black, some of them glowing
      D.brazier = new Group(); G.add(D.brazier);
      { const bm = copperM.clone(); bm.side = DoubleSide;
        const b = mk(lathe([[0, 0], [0.22, 0], [0.4, 0.12], [0.46, 0.24], [0.48, 0.25], [0.45, 0.25], [0.38, 0.13], [0.21, 0.02], [0, 0.02]], 28), bm, D.brazier); b.position.y = 0.62;
        // BRAZIER_LEGS_501 (the user, 18:54: "שים לב שהרגליים... באמת מחוברות אליו"): each leg from under the basin's bottom (r 0.24, where
        // its wall is y 0.633 - the leg's top a little into it) out and down to the floor (r 0.4), a small foot under it; a ring between them
        for (let k = 0; k < 3; k++) {
          const a = k * Math.PI * 2 / 3 + 0.4, top = new Vector3(Math.cos(a) * 0.24, 0.66, Math.sin(a) * 0.24), bot = new Vector3(Math.cos(a) * 0.4, 0.02, Math.sin(a) * 0.4);
          const dv = top.clone().sub(bot), len = dv.length(), l = mk(new CylinderGeometry(0.03, 0.035, len, 8), copperM, D.brazier);
          l.position.copy(top).add(bot).multiplyScalar(0.5); l.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), dv.normalize());
          const ft = mk(new CylinderGeometry(0.05, 0.055, 0.03, 10), copperM, D.brazier); ft.position.set(bot.x, 0.015, bot.z);
        }
        { const rg = mk(new TorusGeometry(0.34, 0.014, 6, 30), copperM, D.brazier); rg.rotation.x = Math.PI / 2; rg.position.y = 0.26; }   // (at y 0.26 the legs are at r 0.34)
        const coalBlk = std(0x1c1714, { roughness: 0.95 });
        for (let k = 0; k < 34; k++) { const a = k * 2.39996, r = 0.34 * Math.sqrt((k + 0.5) / 34), q = mk(new DodecahedronGeometry(0.045 + (k % 3) * 0.01, 0), k % 3 === 0 ? coalM : coalBlk, D.brazier); q.position.set(Math.cos(a) * r, 0.72 + (k % 4) * 0.012, Math.sin(a) * r); q.rotation.set(k, k * 0.7, 0); q.castShadow = false; } }
      // מחבת: flat, without a rim; מרחשת: deep, with a rim ("יש לה שפה")
      D.machavat = mk(lathe([[0, 0], [0.36, 0], [0.37, 0.025], [0, 0.025]]), ironM, D.brazier); D.machavat.position.y = 0.87;
      D.marcheshet = mk(lathe([[0, 0], [0.3, 0], [0.34, 0.16], [0.355, 0.16], [0.31, 0.015], [0, 0.015]]), ironM, D.brazier); D.marcheshet.material = ironM.clone(); D.marcheshet.material.side = DoubleSide; D.marcheshet.position.y = 0.87;
      // the oven: "ותנור של מקדש של מתכת היה" - a metal drum, open above, the fire within
      // (18:39) an oven's own form: wide below and narrowing up, open above, a small door for the fire at its foot; of metal (12:23), dark
      D.oven = new Group(); G.add(D.oven);
      { const om = std(0x5b4636, { metalness: 0.55, roughness: 0.55 }); om.side = DoubleSide;
        mk(lathe([[0.56, 0], [0.55, 0.3], [0.48, 0.7], [0.36, 1.02], [0.3, 1.1], [0.27, 1.1], [0.33, 1.0], [0.45, 0.7], [0.52, 0.3], [0.53, 0]], 30), om, D.oven);
        const r = mk(new TorusGeometry(0.285, 0.025, 8, 24), om, D.oven); r.rotation.x = Math.PI / 2; r.position.y = 1.1;
        const door = mk(new PlaneGeometry(0.24, 0.2), std(0x110b08, { roughness: 1, emissive: 0xff5a10, emissiveIntensity: 0.55 }), D.oven); door.position.set(0, 0.16, 0.565); door.rotation.x = -0.03;
        const c = mk(new CylinderGeometry(0.46, 0.46, 0.06, 18), coalM, D.oven); c.position.y = 0.06; }
      // the owner's silver basket of flour (קלתות של כסף), the oil's jug (a log), the mixing vessel, the vessels of service (gold), the frankincense's cup
      const fillOf = (r, m) => { const f = mk(new CylinderGeometry(r, r * 0.8, 1, 24), m); f.visible = false; return f; };
      D.basket = mk(bowlG(0.24, 0.17), silverM); D.basketFill = fillOf(0.2, flourM);
      D.jug = new Group(); G.add(D.jug);
      mk(lathe([[0, 0], [0.07, 0], [0.1, 0.09], [0.09, 0.17], [0.045, 0.22], [0.05, 0.27], [0.042, 0.27], [0.036, 0.22], [0, 0.22]]), copperM, D.jug);
      D.mixer = mk(bowlG(0.26, 0.15), copperM); D.mixFill = fillOf(0.2, flourM);
      D.kli = []; D.kliFill = []; D.pieces = []; D.frank = [];
      for (let i = 0; i < 5; i++) {
        D.kli.push(mk(bowlG(0.24, 0.13), goldM));
        D.kliFill.push(fillOf(0.19, i === 0 ? flourM : doughM));
        const P = new Group(); G.add(P); D.pieces.push(P);
        for (let j = 0; j < 24; j++) { const q = mk(new BoxGeometry(0.045, 0.02, 0.035), std(0xd8b46c, { roughness: 0.85 }), P); const a = j * 2.39996, r = 0.03 + 0.14 * Math.sqrt((j + 0.5) / 24); q.position.set(Math.cos(a) * r, 0.03 + (j % 3) * 0.012, Math.sin(a) * r); q.rotation.y = a; }
        P.visible = false;
        const Fr = new Group(); G.add(Fr); D.frank.push(Fr);
        for (let j = 0; j < 9; j++) { const q = mk(new SphereGeometry(0.018, 6, 4), frankM, Fr); q.position.set((j % 3 - 1) * 0.022, 0.012 + Math.floor(j / 3) * 0.012, (Math.floor(j / 3) - 1) * 0.02); }
        Fr.visible = false;
      }
      D.frankCup = mk(bowlG(0.08, 0.06), goldM); D.frankHeap = new Group(); G.add(D.frankHeap);
      for (let j = 0; j < 12; j++) { const q = mk(new SphereGeometry(0.016, 6, 4), frankM, D.frankHeap); q.position.set(((j * 37) % 7 - 3) * 0.012, 0.03 + (j % 4) * 0.01, ((j * 53) % 7 - 3) * 0.012); }
      D.handful = mk(new SphereGeometry(1, 10, 8).scale(0.05, 0.035, 0.045), std(0xeadfa6, { roughness: 0.8 })); D.handful.visible = false;   // the handful (קמץ): flour and oil
      D.cup = mk(bowlG(0.13, 0.08), goldM);   // the vessel of service for the handful
      D.cupFill = fillOf(0.1, std(0xeadfa6, { roughness: 0.8 }));
      D.cupFrank = new Group(); G.add(D.cupFrank);
      for (let j = 0; j < 8; j++) { const q = mk(new SphereGeometry(0.016, 6, 4), frankM, D.cupFrank); q.position.set((j % 3 - 1) * 0.02, 0.07 + Math.floor(j / 3) * 0.01, ((j * 3) % 3 - 1) * 0.02); }
      D.cupFrank.visible = false;
      D.salt = mk(new SphereGeometry(0.03, 6, 5), std(0xffffff, { roughness: 0.4 })); D.salt.visible = false;
      // the dough, the loaves (ten to a tenth, 13:10), the wafers
      D.dough = mk(new SphereGeometry(1, 16, 12), doughM); D.dough.visible = false;
      D.loaves = []; D.wafers = [];
      for (let j = 0; j < 10; j++) {
        D.loaves.push(mk(new CylinderGeometry(0.075, 0.08, 0.04, 14), doughM.clone()));
        D.wafers.push(mk(new CylinderGeometry(0.085, 0.085, 0.012, 16), doughM.clone()));
      }
      for (const q of D.loaves.concat(D.wafers)) q.visible = false;
      // the streams: the oil from the jug, the flour from the basket
      D.oilS = mk(new CylinderGeometry(0.012, 0.016, 1, 6).translate(0, -0.5, 0), oilM); D.oilS.castShadow = false; D.oilS.visible = false;
      D.flourS = mk(new CylinderGeometry(0.03, 0.045, 1, 8).translate(0, -0.5, 0), flourM); D.flourS.castShadow = false; D.flourS.visible = false;
      D.fly = mk(new SphereGeometry(0.05, 8, 6), std(0xeadfa6, { roughness: 0.8 })); D.fly.visible = false;   // the handful on its way to the fire
      // the name tags (as 57-chatat.js)
      const tagMat = (text) => {
        const cv = document.createElement("canvas"), c = cv.getContext("2d"), fs = 46, font = "600 " + fs + "px 'Segoe UI', Arial, sans-serif";
        c.font = font; const w = Math.ceil(c.measureText(text).width) + 36, h = fs + 26; cv.width = w; cv.height = h; c.font = font;
        c.fillStyle = "rgba(42,32,22,0.84)"; const r = 14;
        c.beginPath(); c.moveTo(r, 0); c.lineTo(w - r, 0); c.quadraticCurveTo(w, 0, w, r); c.lineTo(w, h - r); c.quadraticCurveTo(w, h, w - r, h); c.lineTo(r, h); c.quadraticCurveTo(0, h, 0, h - r); c.lineTo(0, r); c.quadraticCurveTo(0, 0, r, 0); c.fill();
        c.fillStyle = "#ffe7a8"; c.textAlign = "center"; c.textBaseline = "middle"; c.direction = "rtl"; c.fillText(text, w / 2, h / 2 + 2);
        const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace;
        const sp = new Sprite(new SpriteMaterial({ map: tx, depthTest: false, transparent: true })); sp.renderOrder = 45; sp.center.set(0.5, 0); sp.scale.set(0.46 * w / h, 0.46, 1); sp.visible = false; G.add(sp); return sp;
      };
      D.tagO = tagMat("בעל המנחה"); D.tagP = tagMat("כהן");
      return D;
    };
    // ---- the places (the altar's frame: x, local z; the house's z = local z + A.D)
    const PL = (A) => {
      // (the table south-west of the ramp's foot, in the open floor there: between the altar and the ulam stand the laver, the mukhni and
      // its pit; the priest goes by the strip between them and the ramp, x 43.6, to the corner)
      const TX = 38.5 + A.RX, TZ = 46.5 + A.RZ;
      // the silver table west of the ramp, "על של כסף כלי שרת" (Shekalim 6:4; 40-altar.js rampTables: by the south-west corner, as the Ra'avad):
      // there he sets the vessel down and takes the handful from it, the cup of service taken into his hand ("ואין מקדישין הקמץ בכלי שעל גבי קרקע")
      const RT = SH.rampTables, SVt = RT && RT.silver ? RT.silver : [40, 18.2], sTop = RT && RT.top ? RT.top : 1.5;
      const SX = SVt[0] + A.RX, SZ = SVt[1] + A.RZ;
      return {
        SX, SZ, STOP: sTop, SPX: SX - 1.25, SPZ: SZ,                      // the silver table; where he stands before it (to its west, facing east)
        TX, TZ, OX: TX - 0.2, OZ: TZ + 0.95,                           // the table; the owner before it (to its south), facing it
        WX: TX - 1.9, WZ: TZ + 0.95,                                     // where the priest waits for it, west of the owner
        TOC: [[TX - 1.9, TZ + 0.95], [43.6 + A.RX, TZ + 0.2], [43.6 + A.RX, A.z1 + 3.5], [A.x0 - 0.7, A.z1 + 1.7]],   // his way to the corner
        BX: TX + 2.25, BZ: TZ,                                           // the brazier with the pans
        VX: TX + 3.75, VZ: TZ,                                           // the oven: east of the brazier, on the floor (north of it the low walls' ends - it stood on one)
        PX: A.x0 - 0.7, PZ: A.z1 + 1.7,                                  // the priest at the south-west corner, facing it (off the pit's cover west of it)
        CX: A.x0, CZ: A.z1,                                              // the corner itself (the yesod's corner: its edge)
        // his way: south along the ramp's west side, round its foot, up by its east side ("כל העולים למזבח עולין דרך ימין", as the
        // morning's priests in 55-tamid.js, x 60.9), on the top to the salt (40-altar.js SALT_HEAP_A2: x ACX - 4.3, z 6.9) and to the great
        // pyre's west side (40-altar.js GP: x 59.7..64.2, z ACZ + 4.5)
        RAMP: [[SX - 1.25, SZ], [SX - 1.25, SZ + 1.6], [43.6 + A.RX, SZ + 1.8], [43.6 + A.RX, 46.2 + A.RZ], [60.9 + A.RX, 46.2 + A.RZ], [60.9 + A.RX, 41.9 + A.RZ]],
        UP: [[60.9 + A.RX, 41.9 + A.RZ], [60.9 + A.RX, 12.2 + A.RZ], [52.6 + A.RX, 7.6 + A.RZ]],
        FIRE: [[52.6 + A.RX, 7.6 + A.RZ], [58.6 + A.RX, 1.0 + A.RZ]],
        SALT: [51.2 + A.RX, 6.9 + A.RZ], PYRE: [61.9 + A.RX, 1.0 + A.RZ]
      };
    };
    // ---- the times
    const T = {
      s1: 0, arrive: 2.2, oil1: 6.0, flour: 8.0, oil2: 10.0, mix: 11.4, toKli: 14.0, pour: 15.6, frank: 17.0, carry: 18.6, give: 20.6,
      near: 31.4, down: 35.0, aside: 37.4, kometz: 38.6, intoCup: 40.6, gather: 42.0, walk: 43.8, salt: 67.0, burn: 70.0, rest: 72.4,
      b: [75, 96, 117, 138], bLen: 21, end: 161
    };
    // the five: the fine flour's vessel 0; the four baked ones 1..4 (מחבת, מרחשת, חלות, רקיקין)
    const NAMES = ["מנחת הסלת", "מנחת המחבת", "מנחת המרחשת", "מנחת מאפה תנור — חלות", "מנחת מאפה תנור — רקיקין"];
    // a baked one's own times (u: seconds from its start)
    const BK = { oil1: 0.6, flour: 1.6, oil2: 2.6, mix: 3.2, knead: 5.0, shape: 7.2, bake: 9.0, bakeEnd: 12.6, anoint: 12.8, anointEnd: 14.6, brk: 14.8, brkEnd: 16.8, pour: 17.0, frank: 18.4, done: 19.6 };
    // ---- one frame
    const putAt = (o, x, y, z, ry) => { o.position.set(x, y, z); if (ry != null) o.rotation.set(0, ry, 0); };
    const fill = (f, x, y, z, h) => { f.visible = h > 0.004; if (f.visible) { f.position.set(x, y + h / 2, z); f.scale.set(1, h, 1); } };
    const apply = (t) => {
      const d = build(), A = AL(), P = PL(A), Z = A.D, Fl = (x, z) => fl(x, z + Z, F + 14, 30);
      const TY = Fl(P.TX, P.TZ), tTop = TY + 1.25;
      d.table.position.set(P.TX, TY, P.TZ + Z);
      d.brazier.position.set(P.BX, Fl(P.BX, P.BZ), P.BZ + Z);
      d.oven.position.set(P.VX, Fl(P.VX, P.VZ), P.VZ + Z);
      const O = d.owner, K = d.priest;
      // the table's places (x offsets): the basket, the mixer, the oil, the frankincense; the five vessels' row along its back edge
      const at = (dx, dz) => [P.TX + dx, P.TZ + dz + Z];
      const [bx, bz] = at(-0.95, 0.12), [mx, mz] = at(-0.25, 0.1), [jx, jz] = at(0.95, -0.25), [fx, fz] = at(0.95, 0.2);
      const rowAt = (i) => at(-1.0 + 0.5 * i, -0.33);
      const kliAt = (i) => (i === 0 ? at(0.38, 0.08) : at(0.38, 0.08));
      // reset what each frame decides
      for (const q of [d.basketFill, d.mixFill, d.oilS, d.flourS, d.dough, d.handful, d.salt, d.fly, d.cupFill, d.cupFrank]) q.visible = false;
      for (const q of d.loaves.concat(d.wafers)) q.visible = false;
      for (let i = 0; i < 5; i++) { d.kliFill[i].visible = false; d.pieces[i].visible = false; d.frank[i].visible = false; }
      d.machavat.visible = d.marcheshet.visible = false;
      // ---- which part: the fine flour (s = 0) or a baked one (s = 1..4, u its own time)
      let s = 0, u = t;
      for (let i = 0; i < 4; i++) if (t >= T.b[i]) { s = i + 1; u = t - T.b[i]; }
      const ow = (x, z, yaw, lean) => stand(O, x, Fl(x, z - Z), z, yaw, lean || 0);
      // ---- THE OWNER
      // he comes with the silver basket (2.2 s before), stands at the table; after the fine flour's giving he is back at the table
      const OW = way([[P.OX - 5, P.OZ + 4 + Z], [P.OX, P.OZ + Z]]);
      rest(O);
      // the vessels' resting places: the basket on the table (once he has put it down), the jug, the frankincense's cup, the mixer
      putAt(d.basket, bx, tTop, bz); putAt(d.jug, jx, tTop, jz, 0); putAt(d.frankCup, fx, tTop, fz); putAt(d.mixer, mx, tTop, mz);
      d.frankHeap.position.set(fx, tTop, fz);
      for (let i = 0; i < 5; i++) { const [rx, rz] = i === 0 ? kliAt(0) : rowAt(i); putAt(d.kli[i], rx, tTop, rz); d.kli[i].visible = true; }
      const hold = (o, sd, dy, fwd) => { const h = handW(O, sd, _w); const yw = O.st.yaw; o.position.set(h.x + Math.sin(yw) * (fwd || 0), h.y + (dy || 0), h.z + Math.cos(yw) * (fwd || 0)); };
      const pourJug = (tx, tz, tyTop, on) => {   // the jug in his right hand, tipped over (tx, tz); its stream down to tyTop
        const hy = tTop + 0.55;
        reach(O, RH, _q.set(tx + 0.12, hy, tz), "grip");
        hold(d.jug, RH, -0.2, 0); d.jug.rotation.set(0, O.st.yaw, 0); d.jug.rotateX(1.9 * on);
        if (on > 0.6) { const lip = d.jug.localToWorld(_p.set(0, 0.27, 0)); d.oilS.visible = true; d.oilS.position.copy(lip); d.oilS.scale.set(1, Math.max(0.02, lip.y - tyTop), 1); }
      };
      const flourFrom = (tx, tz, tyTop, on) => {   // the basket in his left hand, tipped over (tx, tz)
        reach(O, LH, _q.set(tx - 0.18, tTop + 0.5, tz), "grip");
        hold(d.basket, LH, -0.2, 0.05); d.basket.rotation.set(0, O.st.yaw, 0); d.basket.rotateZ(-1.5 * on);
        if (on > 0.5) { const lip = d.basket.localToWorld(_p.set(0.22, 0.15, 0)); d.flourS.visible = true; d.flourS.position.copy(lip); d.flourS.scale.set(1, Math.max(0.02, lip.y - tyTop), 1); }
      };
      const basketRest = (h) => { if (h > 0.004 && Math.abs(d.basket.position.x - bx) < 1e-3 && Math.abs(d.basket.position.z - bz) < 1e-3) fill(d.basketFill, bx, tTop + 0.02, bz, h); };
      const mixIn = (x, z, ph) => reach(O, RH, _q.set(x + Math.cos(ph) * 0.08, tTop + 0.12, z + Math.sin(ph) * 0.08), "point");
      // ======= the fine flour (s = 0)
      if (s === 0) {
        if (t < T.arrive) { const mv = (t - 0) * 2.6; const q = along(OW, mv); stand(O, q[0], Fl(q[0], q[1] - Z), q[1], q[2], 0); reach(O, LH, _q.set(q[0] + Math.sin(q[2]) * 0.35, Fl(q[0], q[1] - Z) + 1.35, q[1] + Math.cos(q[2]) * 0.35), "grip"); hold(d.basket, LH, -0.22, 0.05); d.basket.rotation.set(0, q[2], 0); fill(d.basketFill, d.basket.position.x, d.basket.position.y + 0.02, d.basket.position.z, 0.11); }
        else if (t < T.carry) {
          ow(P.OX, P.OZ + Z, Math.PI, 0.12);
          const full = 0.09;
          // "ונותן שמן בכלי" - the first oil into the mixer
          if (t >= T.oil1 && t < T.flour) pourJug(mx, mz, tTop + 0.03, win(t, T.oil1, T.oil1 + 0.6) * (1 - win(t, T.flour - 0.5, T.flour)));
          // "ואחר כך נותן עליו את הסלת"
          if (t >= T.flour && t < T.oil2) flourFrom(mx, mz, tTop + 0.04, win(t, T.flour, T.flour + 0.5) * (1 - win(t, T.oil2 - 0.4, T.oil2)));
          else basketRest(t < T.flour ? 0.11 : 0);
          // "ואחר כך נותן שמן אחר על הסלת ובולל הסלת בו"
          if (t >= T.oil2 && t < T.mix) pourJug(mx, mz, tTop + 0.08, win(t, T.oil2, T.oil2 + 0.4) * (1 - win(t, T.mix - 0.3, T.mix)));
          if (t >= T.mix && t < T.toKli) mixIn(mx, mz, t * 7);
          const inMix = t < T.toKli ? full * win(t, T.flour + 0.4, T.oil2) : full * (1 - win(t, T.toKli, T.toKli + 1.2));
          if (t >= T.flour) fill(d.mixFill, mx, tTop + 0.02, mz, inMix);
          if (t >= T.oil2 + 0.4) d.mixFill.material = d.kliFill[1].material;   // (oiled: the flour turns yellowish)
          else d.mixFill.material = flourM;
          // "ואחר כך נותנה בכלי שרת" - from the mixer into the gold vessel
          const [kx, kz] = kliAt(0);
          if (t >= T.toKli && t < T.pour) { reach(O, LH, _q.set(mx, tTop + 0.35, mz - 0.05), "grip"); hold(d.mixer, LH, -0.18, 0.04); d.mixer.rotation.set(0, O.st.yaw, 0); d.mixer.rotateZ(-1.2 * win(t, T.toKli, T.toKli + 0.6)); if (t > T.toKli + 0.5) { d.flourS.visible = true; d.flourS.material = d.kliFill[1].material; const lip = d.mixer.localToWorld(_p.set(0.24, 0.14, 0)); d.flourS.position.copy(lip); d.flourS.scale.set(1, Math.max(0.02, lip.y - tTop - 0.05), 1); } }
          else d.flourS.material = flourM;
          if (t >= T.toKli + 0.5) fill(d.kliFill[0], kx, tTop + 0.02, kz, 0.08 * win(t, T.toKli + 0.5, T.pour - 0.2));
          if (t >= T.toKli + 0.5) d.kliFill[0].material = d.kliFill[1].material;
          // "וצק לתוכה שמן" - the oil poured on it in the vessel
          if (t >= T.pour && t < T.frank) pourJug(kx, kz, tTop + 0.1, win(t, T.pour, T.pour + 0.4) * (1 - win(t, T.frank - 0.3, T.frank)));
          // "ונותן עליה לבונתה" - the frankincense from its cup onto it
          if (t >= T.frank) { const g = win(t, T.frank, T.frank + 1.2); reach(O, RH, _q.set(lerp(fx, kx, g), tTop + 0.22, lerp(fz, kz, g)), "grip"); if (g > 0.95) { d.frank[0].visible = true; d.frank[0].position.set(kx, tTop + 0.1, kz); } }
        } else if (t < T.give) {
          // he gives it to the priest who waits beside him ("ומוליכה אצל כהן"): he turns to him, the vessel in his two hands
          const g = win(t, T.carry, T.carry + 0.8), yw = Math.PI + (-Math.PI / 2 - Math.PI) * g;
          ow(P.OX, P.OZ + Z, Math.PI - Math.PI / 2 * g, 0);
          const [kx, kz] = kliAt(0), cx = lerp(kx, P.OX - 0.5, g), cz = lerp(kz, P.OZ + Z, g), cy = tTop + 0.05 + 0.1 * g;
          reach(O, LH, _q.set(cx, cy, cz + 0.2), "grip"); reach(O, RH, _q.set(cx, cy, cz - 0.2), "grip");
          putAt(d.kli[0], cx, cy - 0.04, cz); fill(d.kliFill[0], cx, cy - 0.02, cz, 0.08); d.frank[0].visible = true; d.frank[0].position.set(cx, cy + 0.06, cz);
        } else ow(P.OX, P.OZ + Z, Math.PI, 0);   // at the table again
      }
      // ---- THE PRIEST (the fine flour's way)
      {
        const pyw = yawTo(P.PX, P.PZ, P.CX, P.CZ);
        const ps = (x, z, yaw, lean) => stand(K, x, Fl(x, z), z + Z, yaw, lean || 0);
        rest(K);
        const RW = way(P.RAMP.concat(P.UP.slice(1)).map(([x, z]) => [x, z + Z])), FW = way(P.FIRE.map(([x, z]) => [x, z + Z]));
        const cupHold = () => { const h = handW(K, LH, _w); putAt(d.cup, h.x, h.y - 0.16, h.z); return d.cup.position; };
        const cupOnFloor = () => putAt(d.cup, P.SX + 0.15, Fl(P.SPX, P.SPZ) + P.STOP + 0.005, P.SZ + Z - 0.45);   // (on the silver table until he takes it)
        K.G.visible = s === 0 && t < T.rest + 1.5;
        if (K.G.visible) {
          const TW = way(P.TOC.map(([x, z]) => [x, z + Z]));
          if (t < T.give) { ps(P.WX, P.WZ, Math.PI / 2); cupOnFloor(); if (t > T.carry + 0.6) { const c = d.kli[0].position; reach(K, LH, _q.set(c.x, c.y + 0.06, c.z + 0.2), "grip"); reach(K, RH, _q.set(c.x, c.y + 0.06, c.z - 0.2), "grip"); } }
          else if (t < T.near - 0.4) {
            // he carries it to the south-west corner ("והכהן מוליכה אצל המזבח")
            const sw = (t - T.give) * TW.len / (T.near - 0.4 - T.give), q = along(TW, sw), mv = sw < TW.len;
            stand(K, q[0], Fl(q[0], q[1] - Z) + (mv ? Math.abs(Math.sin(t * 7.5)) * 0.03 : 0), q[1], q[2], 0);
            const yw = q[2], cx = q[0] + Math.sin(yw) * 0.45, cz = q[1] + Math.cos(yw) * 0.45, cy = K.st.y + 1.25;
            reach(K, LH, _q.set(cx + Math.cos(yw) * 0.2, cy, cz - Math.sin(yw) * 0.2), "grip"); reach(K, RH, _q.set(cx - Math.cos(yw) * 0.2, cy, cz + Math.sin(yw) * 0.2), "grip");
            putAt(d.kli[0], cx, cy - 0.04, cz); fill(d.kliFill[0], cx, cy - 0.02, cz, 0.08); d.frank[0].visible = true; d.frank[0].position.set(cx, cy + 0.06, cz);
            cupOnFloor();
          }
          else if (t < T.walk) {
            // he brings it near the corner's edge ("ומגישה בקרן דרומית מערבית כנגד חדה של קרן"); then to the silver table: the vessel on it,
            // his cup in his left hand, his right - the frankincense aside, the handful, into the cup, the frankincense gathered onto it
            const atTable = t >= T.down + 1.6;
            const toTab = way([[P.PX, P.PZ + Z], [P.SPX, P.SPZ + Z]]);
            if (t < T.down) ps(P.PX, P.PZ, pyw, 0.2 * win(t, T.near, T.near + 1) * (1 - win(t, T.down - 0.8, T.down)));
            else if (!atTable) { const q = along(toTab, (t - T.down) * toTab.len / 1.6); stand(K, q[0], Fl(q[0], q[1] - Z), q[1], q[2], 0); }
            else ps(P.SPX, P.SPZ, Math.PI / 2, 0.1);
            const c = new Vector3(), yw = K.st.yaw, tabY = Fl(P.SPX, P.SPZ) + P.STOP + 0.005;
            if (t < T.near) c.set(K.st.x + Math.sin(yw) * 0.45, K.st.y + 1.25, K.st.z + Math.cos(yw) * 0.45);
            else if (t < T.down) { const g = win(t, T.near, T.near + 1.6) * (1 - win(t, T.down - 1.0, T.down - 0.2)); c.set(lerp(K.st.x + Math.sin(yw) * 0.45, P.CX - 0.2, g), lerp(K.st.y + 1.25, F + 1.08, g), lerp(K.st.z + Math.cos(yw) * 0.45, P.CZ + Z + 0.2, g)); }
            else if (!atTable) c.set(K.st.x + Math.sin(yw) * 0.45, K.st.y + 1.25, K.st.z + Math.cos(yw) * 0.45);
            else { const g = win(t, T.down + 1.6, T.down + 2.3); c.set(lerp(K.st.x + 0.45, P.SX - 0.1, g), lerp(K.st.y + 1.25, tabY, g), lerp(K.st.z, P.SZ + Z + 0.2, g)); }
            const onTable = atTable && t >= T.down + 2.3;
            putAt(d.kli[0], c.x, c.y - (onTable ? 0 : 0.04), c.z);
            const kometzTaken = t >= T.kometz + 0.8;
            fill(d.kliFill[0], c.x, c.y + (onTable ? 0.02 : -0.02), c.z, kometzTaken ? 0.065 : 0.08);
            const fy = c.y + (onTable ? 0.1 : 0.06);
            if (t < T.aside) { d.frank[0].visible = true; d.frank[0].position.set(c.x, fy, c.z); }
            else if (t < T.gather) { d.frank[0].visible = true; d.frank[0].position.set(c.x + 0.12, fy - 0.01, c.z - 0.06); }   // "ומסלק את כל לבונתה לצד אחד"
            const cupOnTable = () => putAt(d.cup, P.SX + 0.15, tabY, P.SZ + Z - 0.45);
            if (!onTable) { reach(K, LH, _q.set(c.x + Math.cos(yw) * 0.2, c.y + 0.05, c.z - Math.sin(yw) * 0.2), "grip"); reach(K, RH, _q.set(c.x - Math.cos(yw) * 0.2, c.y + 0.05, c.z + Math.sin(yw) * 0.2), "grip"); cupOnTable(); }
            else {
              const hasCup = t >= T.aside - 0.8;
              if (hasCup) { const g = win(t, T.aside - 0.8, T.aside); reach(K, LH, _q.set(lerp(P.SX + 0.15, c.x - 0.12, g), lerp(tabY + 0.12, tabY + 0.2, g), lerp(P.SZ + Z - 0.45, c.z - 0.4, g)), "grip"); cupHold(); } else { cupOnTable(); rest(K, LH); }
              const cp = d.cup.position;
              if (t < T.aside) rest(K, RH);
              else if (t < T.kometz) reach(K, RH, _q.set(c.x + 0.1 * win(t, T.aside, T.kometz), c.y + 0.12, c.z), "rest");
              // KEMITZAH_501 (יוני, 9.12.2026, שאלה 6: ״א״): the hand of the handful by the reading chosen (MN.kem) - the Rambam (the default):
              // "כדרך שקומץ כל האדם פושט אצבעותיו על פס ידו וקומץ" (13:13) - the whole hand closed round it ("grip"); Rashi and the Bartenura:
              // "חופה שלש אצבעותיו על פס ידו וקומץ" (Menachot 11a, 131:353,355) - the three fingers from the ring finger folded on the palm
              // ("fist"), and then "הופך גב ידו למטה כדי שלא יפול מן הקומץ כלום" (Rashi 11a, 2186:436): the palm up as it goes to the cup
              else if (t < T.intoCup) { const g = win(t, T.kometz, T.kometz + 0.8), rs = MN.kem === "rashi", up = rs ? win(t, T.kometz + 0.9, T.kometz + 1.5) : 0; reach(K, RH, _q.set(c.x - 0.03, c.y + 0.14 - 0.04 * Math.sin(g * Math.PI) + 0.05 * up, c.z + 0.03), g > 0.5 ? (rs ? "fist" : "grip") : "rest", up > 0.05 ? handQl(RH, new Vector3(0.2, -0.15, 1), new Vector3(0, 1, 0)) : undefined); if (g > 0.5) { d.handful.visible = true; const h = handW(K, RH, _w); d.handful.position.set(h.x, h.y - 0.06 + 0.1 * up, h.z); } }
              else if (t < T.gather) { const g = win(t, T.intoCup, T.intoCup + 0.9), rs = MN.kem === "rashi"; const h0 = _p.set(c.x, c.y + 0.16, c.z); reach(K, RH, _q.set(lerp(h0.x, cp.x, g), lerp(h0.y, cp.y + 0.16, g), lerp(h0.z, cp.z, g)), g < 0.9 ? (rs ? "fist" : "grip") : "rest", rs && g < 0.75 ? handQl(RH, new Vector3(0.2, -0.15, 1), new Vector3(0, 1, 0)) : undefined); if (g < 0.9) { d.handful.visible = true; const h = handW(K, RH, _w); d.handful.position.set(h.x, h.y - 0.06 + (rs && g < 0.75 ? 0.1 : 0), h.z); } }
              else { const g = win(t, T.gather, T.gather + 1.2); reach(K, RH, _q.set(lerp(c.x + 0.12, cp.x, g), lerp(c.y + 0.12, cp.y + 0.14, g), lerp(c.z - 0.06, cp.z, g)), "grip"); if (g < 0.95) { d.frank[0].visible = true; d.frank[0].position.set(lerp(c.x + 0.12, cp.x, g), lerp(fy - 0.01, cp.y + 0.06, g), lerp(c.z - 0.06, cp.z, g)); } }
              if (t >= T.intoCup + 0.8) fill(d.cupFill, cp.x, cp.y + 0.01, cp.z, 0.05);
              if (t >= T.gather + 1.1) { d.cupFrank.visible = true; d.cupFrank.position.copy(cp); }
            }
          } else {
            // the vessel's remainder stays on the silver table ("והשאר נאכל לכהנים"); he goes up with the cup, salts it, puts it on the fire
            { const tabY = Fl(P.SPX, P.SPZ) + P.STOP + 0.005, bx = P.SX - 0.1, bz = P.SZ + Z + 0.2; putAt(d.kli[0], bx, tabY, bz); fill(d.kliFill[0], bx, tabY + 0.02, bz, 0.065); }
            const sWalk = (t - T.walk) * RW.len / (T.salt - T.walk - 0.4), onFire = t >= T.burn - 1.4;
            const q = onFire ? along(FW, (t - (T.burn - 1.4)) * FW.len / 1.2) : along(RW, Math.min(sWalk, RW.len)), mv = onFire ? t < T.burn - 0.2 : sWalk < RW.len;   // (at his pace, to the salt in time; then to the pyre)
            let yaw = q[2];
            const saltT = t >= T.salt && t < T.burn, burnT = t >= T.burn;
            if (saltT) { const S2 = P.SALT; yaw = yawTo(q[0], q[1], S2[0], S2[1] + Z); }
            if (burnT) yaw = yawTo(q[0], q[1], P.PYRE[0], P.PYRE[1] + Z);
            stand(K, q[0], fl(q[0], q[1], F + 14, 30) + (mv ? Math.abs(Math.sin(t * 7.5)) * 0.03 : 0), q[1], yaw, saltT ? 0.3 * win(t, T.salt, T.salt + 0.6) * (1 - win(t, T.burn - 0.6, T.burn)) : 0);
            reach(K, LH, _q.set(q[0] + Math.sin(yaw) * 0.42 + Math.cos(yaw) * 0.15, K.st.y + 1.35, q[1] + Math.cos(yaw) * 0.42 - Math.sin(yaw) * 0.15), "grip");
            const cp = cupHold();
            fill(d.cupFill, cp.x, cp.y + 0.01, cp.z, 0.05); d.cupFrank.visible = !burnT || t < T.burn + 0.5; d.cupFrank.position.copy(cp);
            if (saltT) {
              // "ומולחו": a pinch from the heap of salt on the altar's top onto the handful
              const g = (t - T.salt) / (T.burn - T.salt), S2 = [P.SALT[0], TOP + 0.35, P.SALT[1] + Z];
              const k = g < 0.45 ? win(g, 0, 0.45) : 1 - win(g, 0.55, 1);
              reach(K, RH, _q.set(lerp(cp.x, S2[0], k), lerp(cp.y + 0.15, S2[1], k), lerp(cp.z, S2[2], k)), "fist");
              if (g > 0.4 && g < 0.95) { d.salt.visible = true; const h = handW(K, RH, _w); d.salt.position.set(h.x, h.y - 0.06, h.z); }
            } else if (burnT) {
              // "ונותנו על גבי האשים מכלי שרת" - the cup tipped: the handful flies onto the pyre
              const g = win(t, T.burn, T.burn + 1.4), py = [P.PYRE[0], TOP + 1.6, P.PYRE[1] + Z];
              d.cup.rotation.set(0, yaw, 0); d.cup.rotateX(1.6 * win(t, T.burn, T.burn + 0.5));
              if (g > 0.2 && g < 0.98) { const u2 = (g - 0.2) / 0.78; d.fly.visible = true; d.fly.position.set(lerp(cp.x, py[0], u2), lerp(cp.y + 0.1, py[1], u2) + Math.sin(u2 * Math.PI) * 0.8, lerp(cp.z, py[2], u2)); }
              if (g > 0.2) d.cupFill.visible = false, d.cupFrank.visible = false;
              rest(K, RH);
            } else rest(K, RH);
          }
        } else { d.cup.visible = s === 0; }
        d.cup.visible = K.G.visible;
      }
      // ======= the four baked ones (s = 1..4): each at the table, its pan or the oven, then its vessel in the row
      if (s > 0) {
        const i = s, oven = i >= 3, wafers = i === 4, pan = i === 1 ? d.machavat : i === 2 ? d.marcheshet : null;
        if (pan) pan.visible = true;
        const bread = wafers ? d.wafers : d.loaves;
        const [kx, kz] = kliAt(i);
        // the earlier ones' vessels in their row, ready
        for (let j = 1; j < i; j++) { const [rx, rz] = rowAt(j); putAt(d.kli[j], rx, tTop, rz); d.pieces[j].visible = true; d.pieces[j].position.set(rx, tTop + 0.02, rz); d.frank[j].visible = true; d.frank[j].position.set(rx, tTop + 0.09, rz); }
        putAt(d.kli[i], kx, tTop, kz);
        // where he stands: at the table; at the brazier or the oven while it bakes
        const atFire = u >= BK.shape + 0.6 && u < BK.bakeEnd + 0.4;
        const FXZ = oven ? [P.VX, P.VZ] : [P.BX, P.BZ];
        if (!atFire) ow(P.OX, P.OZ + Z, Math.PI, 0.12);
        else ow(FXZ[0] - 0.2, FXZ[1] + 0.9 + Z, Math.PI, 0.18);
        // the mixing (13:6 "נותן השמן בכלי ונותן עליו הסלת. ונותן על הסלת שמן אחר ובולל"; the wafers: "לש את הסלת בפושרין" - no oil before)
        if (!wafers) {
          if (u >= BK.oil1 && u < BK.flour) pourJug(mx, mz, tTop + 0.03, win(u, BK.oil1, BK.oil1 + 0.3) * (1 - win(u, BK.flour - 0.3, BK.flour)));
          if (u >= BK.flour && u < BK.oil2) flourFrom(mx, mz, tTop + 0.04, win(u, BK.flour, BK.flour + 0.3) * (1 - win(u, BK.oil2 - 0.3, BK.oil2)));
          if (u >= BK.oil2 && u < BK.mix) pourJug(mx, mz, tTop + 0.08, win(u, BK.oil2, BK.oil2 + 0.2) * (1 - win(u, BK.mix - 0.2, BK.mix)));
        } else if (u >= BK.flour && u < BK.mix) flourFrom(mx, mz, tTop + 0.04, win(u, BK.flour, BK.flour + 0.3) * (1 - win(u, BK.mix - 0.3, BK.mix)));
        if (u < BK.flour) basketRest(0.11);
        if (u >= BK.mix && u < BK.knead) mixIn(mx, mz, u * 8);
        if (u >= BK.flour && u < BK.knead) { fill(d.mixFill, mx, tTop + 0.02, mz, 0.09 * win(u, BK.flour + 0.3, BK.oil2)); d.mixFill.material = wafers ? flourM : d.kliFill[1].material; }
        // the kneading, with warm water ("לשה בפושרין"): the dough in his two hands on the table; the deep pan's soft, the pan's hard (13:7)
        if (u >= BK.knead && u < BK.shape + 0.6) {
          const kp = Math.sin(u * 9) * 0.5 + 0.5, soft = i === 2;
          d.dough.visible = true; d.dough.position.set(mx, tTop + 0.09, mz + 0.05);
          d.dough.scale.set(0.16 * (1 + 0.12 * kp * (soft ? 1.6 : 1)), 0.09 * (1 - 0.2 * kp), 0.14);
          if (u >= BK.shape) d.dough.scale.multiplyScalar(1 - win(u, BK.shape, BK.shape + 0.6));
          reach(O, RH, _q.set(mx - 0.08, tTop + 0.18 + 0.05 * (1 - kp), mz + 0.05), "rest"); reach(O, LH, _q.set(mx + 0.08, tTop + 0.18 + 0.05 * kp, mz + 0.05), "rest");
        }
        // ten loaves to a tenth (13:10): on the pan, or in the oven; then baked, golden
        const baked = win(u, BK.bake + 0.5, BK.bakeEnd);
        if (u >= BK.shape && u < BK.brkEnd) {
          const n = clamp(Math.floor((u - BK.shape) / 0.16) + 1, 0, 10);
          for (let j = 0; j < 10; j++) {
            const q = bread[j];
            if (j >= n || (u >= BK.brk && j < Math.floor((u - BK.brk) / (BK.brkEnd - BK.brk) * 10))) continue;
            q.visible = true;
            const a = j * 2.39996, r = 0.04 + 0.21 * Math.sqrt((j + 0.5) / 10);
            let x, y, z;
            if (u < BK.shape + 1.2 || u >= BK.bakeEnd + 0.2) { x = mx + Math.cos(a) * r * 1.4; y = tTop + 0.02; z = mz + Math.sin(a) * r * 1.4 - 0.05; }   // on the table
            else if (pan) { const p0 = pan.getWorldPosition(_p); x = p0.x + Math.cos(a) * r; y = p0.y + 0.04; z = p0.z + Math.sin(a) * r; }
            else { const o0 = d.oven.position, b = j * Math.PI / 5; x = o0.x + Math.cos(b) * 0.33; y = o0.y + 0.5 + (j % 2) * 0.13; z = o0.z + Math.sin(b) * 0.33; q.rotation.set(0, -b, Math.PI / 2 - 0.3); q.position.set(x, y, z); q.material.color.setRGB(lerp(0.91, 0.82, baked), lerp(0.86, 0.6, baked), lerp(0.74, 0.32, baked)); continue; }   // (on the oven's inner wall, round it)
            q.position.set(x, y, z); q.rotation.set(0, 0, 0);
            q.material.color.setRGB(lerp(0.91, 0.82, baked), lerp(0.86, 0.6, baked), lerp(0.74, 0.32, baked));
          }
        }
        if (atFire) { const fp = oven ? d.oven.position : d.brazier.position; reach(O, RH, _q.set(fp.x - 0.1, fp.y + (oven ? 1.3 : 1.15), fp.z + 0.12), "rest"); }
        // the wafers anointed after the baking ("ויראה לי שאחר אפיה מושח אותם"; "מושחן וחוזר ומושחן")
        if (wafers && u >= BK.anoint && u < BK.anointEnd) {
          const j = Math.floor((u - BK.anoint) / (BK.anointEnd - BK.anoint) * 20) % 10, q = d.wafers[j];
          reach(O, RH, _q.set(q.position.x + 0.04 * Math.sin(u * 14), tTop + 0.07, q.position.z), "rest");
          for (const w of d.wafers) if (w.visible) w.material.color.setRGB(0.86, 0.68, 0.34);
        }
        // the breaking: each loaf folded in two and in four ("כופל החלה לשנים והשנים לארבעה ומבדיל"), the pieces into the gold vessel
        if (u >= BK.brk && u < BK.brkEnd) { const g = (u - BK.brk) / (BK.brkEnd - BK.brk); reach(O, RH, _q.set(lerp(mx, kx, (g * 10) % 1), tTop + 0.14, lerp(mz, kz, (g * 10) % 1)), "grip"); reach(O, LH, _q.set(mx + 0.1, tTop + 0.14, mz), "grip"); }
        const pc = win(u, BK.brk, BK.brkEnd);
        if (pc > 0.02) { d.pieces[i].visible = true; d.pieces[i].position.set(kx, tTop + 0.02, kz); d.pieces[i].scale.set(1, Math.max(0.1, pc), 1); }
        // the oil poured on the pieces (the pan and the deep pan: "ויוצק עליה שאר השמן"; not the loaves: "ואין בה יציקת שמן")
        if ((i === 1 || i === 2) && u >= BK.pour && u < BK.frank) pourJug(kx, kz, tTop + 0.08, win(u, BK.pour, BK.pour + 0.3) * (1 - win(u, BK.frank - 0.3, BK.frank)));
        if (u >= BK.frank) { const g = win(u, BK.frank, BK.frank + 1.0); reach(O, RH, _q.set(lerp(fx, kx, g), tTop + 0.22, lerp(fz, kz, g)), "grip"); if (g > 0.95) { d.frank[i].visible = true; d.frank[i].position.set(kx, tTop + 0.09, kz); } }
        if (u >= BK.done) { const [rx, rz] = rowAt(i), g = win(u, BK.done, BK.done + 1.0); const x = lerp(kx, rx, g), z = lerp(kz, rz, g); putAt(d.kli[i], x, tTop, z); d.pieces[i].position.set(x, tTop + 0.02, z); d.frank[i].position.set(x, tTop + 0.09, z); }
      }
      // the fine flour's vessel, from the second part on: back in the row, as a sign (the priest has burnt its handful)
      if (s > 0) { const [rx, rz] = rowAt(0); putAt(d.kli[0], rx, tTop, rz); fill(d.kliFill[0], rx, tTop + 0.02, rz, 0.065); d.kliFill[0].material = d.kliFill[1].material; }
      // the tags
      const top = 3.25;
      d.tagO.visible = O.G.visible; d.tagO.position.set(O.st.x, O.st.y + top, O.st.z);
      d.tagP.visible = K.G.visible; d.tagP.position.set(K.st.x, K.st.y + top, K.st.z);
    };
    // ===== THE CAPTIONS and THE EYE
    const caps = () => [
      [0, "״ותשע מנחות היחיד... מנחת הסלת והיא באה בנדר ונדבה. מנחת המחבת והיא באה בנדר ונדבה. מנחת המרחשת והיא באה בנדר ונדבה. מנחת מאפה תנור והיא באה בנדר ונדבה. מנחת רקיקין והיא באה בנדר ונדבה״ (רמב״ם, מעשה הקרבנות יב, ד)"],
      [T.arrive - 1.4, "״מביא אדם סלת מתוך ביתו בקלתות של כסף או של זהב או של שאר מיני מתכות״ (יג, יב) — מנחת הסלת"],
      [T.oil1, "״ונותן שמן בכלי. ואחר כך נותן עליו את הסלת. ואחר כך נותן שמן אחר על הסלת ובולל הסלת בו״ (יג, ה)"],
      [T.toKli, "״ואחר כך נותנה בכלי שרת וצק לתוכה שמן... ונותן עליה לבונתה״ (יג, ה)"],
      [T.carry, "״ומוליכה אצל כהן. והכהן מוליכה אצל המזבח ומגישה בקרן דרומית מערבית כנגד חדה של קרן ודיו״ (יג, יב)"],
      [T.down, "״שנים במערב הכבש, אחד של שיש ואחד של כסף... על של כסף כלי שרת״ (שקלים ו, ד) — הכלי על שלחן הכסף, והכלי של הקמץ בידו: ״ואין מקדישין הקמץ בכלי שעל גבי קרקע״ (יב, יג)"],
      MN.kem === "rashi"
        ? [T.aside, "רש״י והברטנורא: ״חופה שלש אצבעותיו על פס ידו וקומץ״ (מנחות יא.); ״זו קמיצה — ממנה מתחיל הקומץ מאותו אצבע שאצל הקטנה״; ״הופך גב ידו למטה כדי שלא יפול מן הקומץ כלום״ (רש״י שם); ובמחבת ובמרחשת ״מוחק בגודלו מלמעלה ובאצבעו קטנה מלמטה, וזו היא עבודה קשה שבמקדש״"]
        : [T.aside, "״ומסלק את כל לבונתה לצד אחד וקומץ ממקום שנתרבה שמנה״ (יג, יב); ״כדרך שקומץ כל האדם פושט אצבעותיו על פס ידו וקומץ״ (יג, יג)"],
      [T.intoCup, "״ונותן הקמץ לכלי שרת ומקדשו בכלי שרת... ומלקט את כל לבונתה ונותנה על הקמץ שבכלי״ (יג, יב)"],
      [T.walk, "״ומעלהו על המזבח ומולחו. ונותנו על גבי האשים מכלי שרת״ (יג, יב)"],
      [T.rest, "״כל המנחות הקרבות לגבי המזבח נקמצות ומקטיר הקמץ כלו על גבי המזבח והשאר נאכל לכהנים״ (יב, ט)"],
      [T.b[0], "מנחת המחבת: ״נותן השמן בכלי ונותן עליו הסלת. ונותן על הסלת שמן אחר ובולל הסלת ואחר כך לשה בפושרין ואופה אותה במחבת״ (יג, ו); ״ומחבת אין לה שפה והבצק שאופין אותו בה קשה כדי שלא יצא מכאן ומכאן״ (יג, ז)"],
      [T.b[0] + BK.brk, "״אופין כל עשרון עשר חלות... כופל החלה לשנים והשנים לארבעה ומבדיל... וכלן פתיתין כזיתים״ (יג, י); ״ונותנה בכלי שרת ויוצק עליה שאר השמן ונותן לבונתה״ (יג, ו)"],
      [T.b[1], "מנחת המרחשת: ״מרחשת יש לה שפה והבצק שאופין אותו עליה רך שהרי יש לה שפה ואינו יוצא״ (יג, ז)"],
      [T.b[2], "מנחת מאפה תנור — חלות: ״בולל הסלת בשמן ולש בפושרין ואופה ופותת ונותן בכלי שרת ונותן עליה לבונתה ואין בה יציקת שמן״ (יג, ח); ״ותנור של מקדש של מתכת היה״ (יב, כג)"],
      [T.b[3], "מנחת מאפה תנור — רקיקין: ״לש את הסלת בפושרין ומושח את הרקיקין בשמן... ויראה לי שאחר אפיה מושח אותם״ (יג, ח)"],
      [T.b[3] + BK.anoint, "״מביא לוג שמן לכל עשרון ומושחן וחוזר ומושחן עד שיכלה כל השמן שבלג״ (יג, ט)"],
      [T.b[3] + BK.done, "״ונותן הפתיתין לכלי שרת ונותן עליה שמנה ולבונתה ומוליכה אצל כהן״ (יג, יב) — ומכאן ואילך בכל אחת כמנחת הסלת: הגשה, קמיצה, מליחה והקטרה"]
    ];
    const keys = () => {
      const A = AL(), P = PL(A), Z = A.D, V = (x, y, lz) => [x, y, lz + Z];
      const tbl = [V(P.TX - 0.5, F + 3.2, P.TZ - 3.3), V(P.TX + 0.2, F + 1.2, P.TZ + 0.5)];   // the table from the north: his face, his hands (the brazier and the oven aside)
      const far = [V(P.TX + 9, F + 9, P.TZ - 8), V(P.TX + 0.5, F + 1.2, P.TZ + 0.5)];
      const give = [V(P.TX - 1.0, F + 3.0, P.TZ - 3.4), V(P.TX - 1.1, F + 1.3, P.TZ + 0.9)];
      const walkC = [V(A.x0 - 6, F + 11, A.z1 + 34), V(43.6 + A.RX, F + 1.5, A.z1 + 14)];
      const corner = [V(P.PX + 3.4, F + 2.7, P.PZ + 2.4), V(P.CX - 0.35, F + 1.1, P.CZ + 0.45)];   // the bringing near, from the south-east of him
      const silv = [V(P.SX + 3.0, F + 3.1, P.SZ + 1.8), V(P.SX - 0.5, F + 1.6, P.SZ)];        // the handful at the silver table, from across it (his face, his hands)
      const pan = [V(P.BX - 0.5, F + 3.1, P.BZ - 2.5), V(P.BX - 0.1, F + 1.0, P.BZ + 0.2)];   // (from the north, over the low walls: his face, the pan; the oven east of the brazier, out of the frame)
      const ov = [V(P.VX + 1.5, F + 4.4, P.VZ - 1.3), V(P.VX - 0.05, F + 0.8, P.VZ)];   // (from above: the loaves inside the oven)
      const rampW = [V(A.x0 - 9, F + 15, A.z1 + 38), V(A.x0 + 12, F + 2.5, A.z1 + 20)], rampE = [V(78 + A.RX, F + 13, 38 + A.RZ), V(61 + A.RX, F + 5, 24 + A.RZ)];
      const top = [V(A.x0 + 8, TOP + 6.5, 16 + A.RZ), V(A.x0 + 16, TOP + 1.0, 4 + A.RZ)];
      const fire = [V(A.x0 + 15.5, TOP + 3.6, 8.5 + A.RZ), V(A.x0 + 20.5, TOP + 1.2, 1.0 + A.RZ)];
      const K = [[0, ...far], [T.arrive + 0.4, ...tbl], [T.carry - 0.4, ...tbl], [T.carry + 0.4, ...give], [T.give + 0.8, ...give], [T.give + 2.4, ...walkC], [T.near - 1.6, ...walkC], [T.near - 0.2, ...corner], [T.down + 0.4, ...corner], [T.down + 1.6, ...silv], [T.walk + 0.6, ...silv], [T.walk + 2.2, ...rampW], [T.walk + 11.8, ...rampW], [T.walk + 13.4, ...rampE], [T.salt - 2.6, ...rampE], [T.salt - 1.2, ...top], [T.burn - 1.6, ...top], [T.burn - 0.2, ...fire], [T.rest + 1.4, ...fire]];
      for (let i = 0; i < 4; i++) {
        const b = T.b[i], ov4 = i >= 2;
        K.push([b + 0.2, ...tbl], [b + BK.shape + 0.4, ...tbl], [b + BK.shape + 1.2, ...(ov4 ? ov : pan)], [b + BK.bakeEnd - 0.2, ...(ov4 ? ov : pan)], [b + BK.bakeEnd + 0.6, ...tbl], [b + T.bLen - 0.2, ...tbl]);
      }
      K.push([T.end, ...tbl]);
      return K;
    };
    // ===== START, STOP
    const W = () => SH.walk;
    const leave = () => {
      if (!MN.saved) return;
      const sv = MN.saved; MN.saved = null;
      G.visible = false;
      if (sv.lg) sv.lg.visible = sv.labels;
      if (SH.demoHour) SH.demoHour.clear();
    };
    const finish = () => { MN.run = false; leave(); };
    //@@include demo-seg
    // DEMO_SEG_501: start(a, b) - the part between a and b alone (MN.off: added to the walk's clock); start() - the whole
    const start = (a, b) => {
      const Wk = W();
      if (!Wk) return false;
      if (typeof SH.stopDemos === "function") SH.stopDemos("menachotDemo");
      MN.off = a > 0 ? a : 0; MN.segB = b > 0 ? b : 0;
      build(); FLC.clear();
      let lg = null; try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
      MN.saved = { lg, labels: lg ? lg.visible : true };
      if (lg) lg.visible = false;
      G.visible = true;
      MN.run = true;
      apply(MN.off);
      if (MN.off || b > 0) { const sg = tm_seg(keys(), caps(), MN.off, b > 0 ? b : T.end); Wk.run(sg.K, sg.C, finish); }
      else Wk.run(keys(), caps(), finish);
      return true;
    };
    const PARTS = { kemitzah: () => [T.aside - 1.4, T.walk + 0.6] };
    const focus = (part) => { const P = PARTS[part]; if (!P) return start(); const [a, b] = P(); return start(a, b); };
    const stop = () => { if (!MN.run) return; const Wk = W(); if (Wk && Wk.on) Wk.stop(); else finish(); };
    ctx2.animated.push(() => {
      if (!MN.run) return;
      const Wk = W(); const t = Math.max(0, Wk && typeof Wk.now === "function" ? Wk.now() : 0) + (MN.off || 0);
      try { apply(t); } catch (e) { if (!MN.warned) { MN.warned = true; console.warn("[menachot]", e && e.message); } }
      if (SH.demoHour) SH.demoHour.set(10, "המנחות");
    });
    const walkEntry = () => (SH.demoStops || []).find((q) => q.id === "walk");
    (SH.demoStops || (SH.demoStops = [])).push({
      id: "menachotDemo", running: () => MN.run, stop,
      pause: () => { const w = walkEntry(); if (w) w.pause(); },
      resume: () => { const w = walkEntry(); if (w) w.resume(); },
      paused: () => { const w = walkEntry(); return !!(w && w.paused()); },
      restart: () => { const a = MN.off, b = MN.segB; stop(); start(a, b); }
    });
    SH.menachotKemitzah = { get mode() { return MN.kem; }, set(m) { MN.kem = m === "rashi" ? "rashi" : "rambam"; return MN.kem; } };
    SH.menachotDemo = { start: () => start(), focus, stop, T, BK, fl: (x, z) => fl(x, z, F + 14, 30), AL, at: (t) => { build(); FLC.clear(); G.visible = true; apply(t); return keys(); }, D: () => D };
  }
