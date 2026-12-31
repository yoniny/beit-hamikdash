  // plugin/js/heichal.js
  //@@include avit-facade
  function m4(x, y, z, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
    const m = new Matrix4();
    m.compose(
      new Vector3(x, y, z),
      new Quaternion().setFromEuler(new Euler(rx, ry, rz)),
      new Vector3(sx, sy, sz)
    );
    return m;
  }
  // 1.3.0: a splayed window reveal - outer ow x oh at z 0, narrowing to iw x ih at z -depth (Menachot 86b "שקופים אטומים" as Rashi reads it:
  // open outside, narrow inside; the First Temple plugin's windows, the user: "תעשה כמו בבית ראשון")
  function hei_splayGeo(ow, oh, iw, ih, depth) {
    const o = [[-ow / 2, -oh / 2, 0], [ow / 2, -oh / 2, 0], [ow / 2, oh / 2, 0], [-ow / 2, oh / 2, 0]];
    const n = [[-iw / 2, -ih / 2, -depth], [iw / 2, -ih / 2, -depth], [iw / 2, ih / 2, -depth], [-iw / 2, ih / 2, -depth]];
    const quads = [[o[0], o[1], n[1], n[0]], [o[3], n[3], n[2], o[2]], [o[0], n[0], n[3], o[3]], [o[1], o[2], n[2], n[1]]];
    const pos = [], uv = [];
    const tuv = [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]];
    for (const q of quads) {
      const tri = [q[0], q[1], q[2], q[0], q[2], q[3]];
      for (let i = 0; i < 6; i++) {
        pos.push(tri[i][0], tri[i][1], tri[i][2]);
        uv.push(tuv[i][0] * ow, tuv[i][1] * depth);
      }
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
    geo.setAttribute("uv", new BufferAttribute(new Float32Array(uv), 2));
    geo.computeVertexNormals();
    return geo;
  }
  // WIN_LIGHT_700 (יוני, 21.12.2026 00:35: ״אמור להראות אור שיוצא מבית המקדש כפי שמבואר בראשונים - אל תעשה לי קרן מעצבנת תעשה אור
  // אמתי שיוצא משם״; 00:39: ״אני דיברתי על שקופים אטומים בב1 אבל לכאו׳ היה גם בב2״): כבבית הראשון (src/50-heichal.js hei_winLight) -
  // ״שקופים אטומים״, ״לא לאורה אני צריך״ (מנחות פו:); המהר״ל: ״מבית המקדש יצא האורה... ממנו מתפשט האור לכל המציאות״. הקצה הפנימי
  // מאיר, הדפנות מוארות ממנו, וזוהר רך סביב הפתח, חזק יותר בלילה; בלי קרן ובלי מקור אור. noFire - אינו ״אש״ של הלילה. בחירת מודל
  function hei_winLight(parent, cx, mats, o) {
    const G = new Group(); G.name = "winLight"; G.userData.noFire = true; parent.add(G);
    // WIN_WARM_700 (בדיקת הצילומים, 21.12.2026): האור היה לבן, ודפנות החלון כולן לבנות כמעט - כקופסה זוהרת. עכשיו גוון של אור נרות
    // (צהוב־כתום), ודפנות החלון מוארות פחות ודועכות מהר יותר אל הפתח החיצון, כך שאבן החלון נראית; ההילה ביום חלשה (0.12), ובלילה חזקה
    const out = [], WARM = [1.0, 0.8, 0.52];
    const inM = new MeshBasicMaterial({ color: new Color(1.0, 0.86, 0.6), toneMapped: false });
    out.push(instMesh(G, new PlaneGeometry(o.iw, o.ih), inM, mats.map((m) => m.clone().multiply(new Matrix4().makeTranslation(0, 0, -o.depth + 0.15))), false));
    const wg = hei_splayGeo(o.ow - 0.02, o.oh - 0.02, o.iw - 0.01, o.ih - 0.01, o.depth), pa = wg.attributes.position, col = new Float32Array(pa.count * 3);
    for (let i = 0; i < pa.count; i++) { const f = Math.pow(Math.min(1, Math.max(0, -pa.getZ(i) / o.depth)), 2.6) * 0.4; /* (חזק ליד הקצה, ונחלש מהר אל הפתח - שיראו את עומק החלון) */ col[i * 3] = WARM[0] * f; col[i * 3 + 1] = WARM[1] * f; col[i * 3 + 2] = WARM[2] * f; }
    wg.setAttribute("color", new BufferAttribute(col, 3));
    const wM = new MeshBasicMaterial({ vertexColors: true, transparent: true, blending: AdditiveBlending, depthWrite: false, toneMapped: false, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4 });
    out.push(instMesh(G, wg, wM, mats, false));
    const cv = document.createElement("canvas"); cv.width = cv.height = 128; const c = cv.getContext("2d");
    const gr = c.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,232,190,0.95)"); gr.addColorStop(0.22, "rgba(255,214,150,0.5)"); gr.addColorStop(0.55, "rgba(255,200,130,0.14)"); gr.addColorStop(1, "rgba(255,196,120,0)");
    c.fillStyle = gr; c.fillRect(0, 0, 128, 128);
    const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace;
    const sM = new SpriteMaterial({ map: tx, transparent: true, blending: AdditiveBlending, depthWrite: false, toneMapped: false, opacity: 0.12 });
    const v = new Vector3(), q = new Quaternion(), sc = new Vector3(), zv = new Vector3();
    for (const m of mats) { m.decompose(v, q, sc); zv.set(0, 0, 1).applyQuaternion(q); const sp = new Sprite(sM); sp.position.copy(v).addScaledVector(zv, 0.5); sp.scale.set(o.ow * 1.7, o.oh * 1.9, 1); sp.userData.noPick = true; sp.raycast = () => {}; G.add(sp); out.push(sp); }
    if (Array.isArray(cx.animated)) { let last = -1; cx.animated.push(() => { const D = cx.shared && cx.shared.daytime, k = D && typeof D.nightK === "function" ? D.nightK() : 0; if (Math.abs(k - last) < 0.01) return; last = k; sM.opacity = 0.12 + 0.5 * k; inM.color.setRGB(1.0, 0.86 - 0.04 * k, 0.6 - 0.06 * k); }); }
    return out;
  }
  function instMesh(parent, geo, mat, mats, shadows = true) {
    const im = new InstancedMesh(geo, mat, mats.length);
    mats.forEach((mm, i) => im.setMatrixAt(i, mm));
    im.castShadow = shadows;
    im.receiveShadow = shadows;
    parent.add(im);
    return im;
  }
  function spikeMats(segs) {
    const out = [];
    for (const s of segs) {
      const dx = s.x2 - s.x1, dz = s.z2 - s.z1;
      const n = Math.max(2, Math.floor(Math.hypot(dx, dz) / 2) + 1);
      for (let i = 0; i < n; i++) {
        const t = i / (n - 1);
        out.push(m4(s.x1 + dx * t, s.y, s.z1 + dz * t));
      }
    }
    return out;
  }
  async function build4(ctx2) {
    const { H: H2, M: M2 } = ctx2;
    const g = new Group();
    g.name = "heichal";
    ctx2.root.add(g);
    const F = LV.HEI;
    const AZ = LV.KOH;
    const E = CO.xUlamE;
    const W = CO.xHeiW;
    const cut = [];
    H2.box(g, 16.5, 6, 102, M2.marble, 9.25, AZ, 0);
    const otemBlock = H2.box(g, 84.5, 6, 72, M2.marble, -41.25, AZ, 0);   // 1.9.0: named - the Raavad's cells stand in it (the cells below)
    // Middot 3:6 (+5:1): "בין האולם ולמזבח עשרים ושתים אמה, ושתים עשרה מעלות היו שם, רום מעלה חצי אמה ושלחה אמה, אמה אמה ורובד שלש, ואמה אמה
    // ורובד שלש, והעליונה אמה אמה ורובד ארבע". 1.7.1 (the user: "נא לתקן וליצור שתי שיטות"): three drawn readings, switched from the opinions
    // table (ctx2.shared.ulamSteps.set("bartenura" | "tiferet" | "rambam")); the treads run from the altar's west face (x 39.5) west to the
    // ulam (x 17.5), 22 amot, each tread half an amah higher than the one before it, 12 risers = 6 amot = the ulam's floor (LV.HEI - LV.KOH).
    //  - Bartenura (default): 3 amot of flat floor by the altar, then treads 1,1,1 | 3 | 1,1 | 3 | 1,1,1,1 | 4 - the landing (רובד) is itself a
    //    step, "מעלה רביעית היה רחבה שלש אמות... המעלה העליונה היתה רחבה ארבע אמות" (Bartenura 3:6 in the name of R. Baruch). 3 + 19 = 22.
    //  - Tiferet Yisrael (Yachin 3:6): 1 amah of floor, then "שתי מעלות ורובד שלש" three times and "שתי מעלות ורובד ארבע": 1,1,3 | 1,1,3 | 1,1,3 | 1,1,4.
    //  - Rambam (Beit HaBechirah 6:4, as quoted in the notes): level ground, then 12 treads of half an amah next to the ulam.
    // The steps run the whole width of the ulam (100 amot, Tiferet Yisrael 3:6: "לכל רוחב האולם"); before 1.7.1 the model drew 4·4·4 narrow
    // steps and three landings, a reading of neither commentator.
    {
      const ALTAR_W = 39.5;
      const stB = new Group(), stT = new Group(), stR = new Group();
      stT.visible = false;
      stR.visible = false;
      g.add(stB);
      g.add(stT);
      g.add(stR);
      // KIYOR_PLACE_470: a step is cut round what stands in it - the laver's well amid the steps (Yachin, Middot 3:61: "הבאר ההוא היה בנוי
      // באמצע המעלות לצד דרום, על שפוע ההר"), the well by the altar where it takes a step's amah (Tosafot Yom Tov, Yoma 3:10: "במקום הבור
      // חסרו מן המעלות עד כדי שעורה"), the machine's footing - ctx2.shared.ulamStepsCut(cuts), from 40-altar.js (ctx2.shared.boxHoles: 30-courts.js)
      const stepBox = (grp, w, lvl, mat, cx, cuts) => {
        const hs = (cuts || []).filter((H) => H.x - H.w / 2 < cx + w / 2 && H.x + H.w / 2 > cx - w / 2);
        if (hs.length && typeof ctx2.shared.boxHoles === "function") ctx2.shared.boxHoles(grp, w, lvl, 100, mat, cx, AZ, 0, hs);
        else H2.box(grp, w, lvl, 100, mat, cx, AZ, 0);
      };
      const treads = (grp, flat, widths, cuts) => {   // each entry is one step (riser 0.5), landings are the wide ones
        let sx = ALTAR_W - flat, lvl = 0;
        for (const w of widths) {
          lvl += 0.5;
          stepBox(grp, w, lvl, w >= 3 ? M2.marble : M2.stoneSmooth, sx - w / 2, cuts);
          sx -= w;
        }
        if (Math.abs(sx - (ALTAR_W - 22)) > 1e-6) console.warn("ulam steps do not fill 22 amot", widths, sx);
      };
      const buildSteps = (cuts) => {
        for (const grp of [stB, stT, stR]) for (const m of grp.children.slice()) { grp.remove(m); if (m.geometry) m.geometry.dispose(); }
        treads(stB, 3, [1, 1, 1, 3, 1, 1, 3, 1, 1, 1, 1, 4], cuts);
        treads(stT, 1, [1, 1, 3, 1, 1, 3, 1, 1, 3, 1, 1, 4], cuts);
        let rx = ALTAR_W - 16, rl = 0;
        for (let i = 0; i < 12; i++) {
          rl += 0.5;
          stepBox(stR, 0.5, rl, M2.stoneSmooth, rx - 0.25, cuts);
          rx -= 0.5;
        }
      };
      buildSteps([]);
      ctx2.shared.ulamStepsCut = buildSteps;
      ctx2.shared.ulamSteps = {
        mode: "bartenura",
        set(m) {
          if (m === "mishnah") m = "bartenura";   // the name used up to 1.7.0
          this.mode = m;
          stB.visible = m === "bartenura";
          stT.visible = m === "tiferet";
          stR.visible = m === "rambam";
        }
      };
    }
    // 1.1.0 (Middot 4:6; Rambam Beit HaBechirah 4:3): "ההיכל מאה על מאה על רום מאה" - the 100 amot of height INCLUDE the 6-amah otem (the
    // solid base under the floor: "האוטם שש אמות, וגובהו ארבעים..."), so they are counted from the Azara floor (y 16): walls 22..62,
    // ceiling layers 62..67, upper storey 67..107, its ceiling 107..112, parapet 112..115, kalah orev 115..116. Before 1.1.0 the model
    // counted the 100 from the Heichal floor (top at 122) and was 6 amot too tall.
    const frontWall = H2.wall(g, {
      axis: "z",
      length: 100,
      height: 88.5,   // 1.9.5: up to the gold band (110.5), as the other walls; until 1.9.4 it rose to 115 as its own parapet, five amot thick
      thickness: 5,
      mat: M2.marble,
      occlude: false,
      cx: 15,
      cz: 0,
      y: F,
      openings: [{ center: 0, width: 20, height: 40 }]
    });
    // 1.9.2 (the user: "דווקא בכפתור אני רוצה שהוא יציג את האולם במבט ממורכז"): the ulam's front with its dress - the button "פתח את
    // האולם" (hei-ulam-front, below) takes it away with the ceiling, and the eye stands before the ulam, in its middle
    const ulamFrontCut = [frontWall];
    ulamFrontCut.push(
      H2.box(g, 0.4, 2.5, 40, M2.stoneSmooth, 17.5, F, -30),
      H2.box(g, 0.4, 2.5, 40, M2.stoneSmooth, 17.5, F, 30),
      H2.box(g, 0.15, 37.5, 5, M2.gold, 17.575, F + 2.5, -12.7),
      H2.box(g, 0.15, 37.5, 5, M2.gold, 17.575, F + 2.5, 12.7),
      H2.box(g, 0.15, 3.5, 32, M2.gold, 17.575, 72.5, 0),
      H2.box(g, 6.2, 1.53, 102.4, M2.gold, 15.6, 110.5, 0));   // 1.9.5: the roof's gold band over the facade (until 1.9.4 a band of the facade's own, at 99..102)
    // ULAM_WINDOWS_B2 (fix-b2, 22.11.2026 - the user's decisions 72 (א) and 74): WINDOWS IN THE ULAM'S WALLS, SEALED - "וחלונים אטמות ותמרים
    // מפו ומפו אל כתפות האולם" (Ezekiel 41:26, 14:1129); the Metzudat David there (3334:3398): "באולם היו חלונות סתומות במחיצה בהירה וזכה";
    // the Abarbanel (3569:1112): "שהיו חלונות רחבות מפנים צרות מבחוץ או שהיו אטומות מזכוכית"; and of the Second Temple - Rabbenu Shemaya
    // (Middot 3:8, 645:120): "...בימי חגי זכריה ומלאכי בחלונות עליות האולם לנוי וליופי". In the ulam's WALL, not on the opening's shoulders -
    // "שבאולם בית שני לא היו כתפות לפתח לצפון ולדרום" (Rashi, Ezekiel 40:48; 3684:2148). Drawn: on the facade, at the height of the upper
    // storey, two rows of six on each side of the opening, along the whole width of the facade (decision: "חלונות לכל האורך"), each shut with a light, clear pane in a frame. Their number, size and places -
    // model choices. (They go with the facade when "פתח את האולם" opens it.)
    {
      // ULAM_GLASS_420 (the user, 24.11.2026: "עם חלונות זכוכית שקופות היום זה לבן"; "סיכמנו על כל האורך"): clear glass - the dark of the room
      // seen through it (until now a white pane); rows over the facade's whole height and width, between the pilasters (until now two rows,
      // and the pilasters ran across some of them). Their number, size and places - model choices
      const paneM = new MeshStandardMaterial({ color: 0x31414d, roughness: 0.08, metalness: 0.35, transparent: true, opacity: 0.88, emissive: 0x0b1218 });
      const UWG = new Group(); UWG.name = "ulamWindows"; g.add(UWG); ctx2.layers.ulamWindows = UWG;
      const WH = 6, X = 17.5;
      // [z, width]: three wide between the opening's gold frame (to z 15.2) and the first pilaster (z 33.7), one narrow in each gap between
      // the pilasters (z 34.5, 39.5, 44.5, 49 - each 1.6 wide)
      const COLS = [[18.6, 4], [24.6, 4], [30.6, 4], [37, 2], [42, 2], [46.75, 1.6]], ROWS = [26, 40, 54, 68, 82, 96];
      const frames = [];
      for (const yb of ROWS) for (const sd of [-1, 1]) for (const [zc, WW] of COLS) {
        if (yb < 72 && zc - WW / 2 - 0.4 < 15.4) continue;   // (clear of the beams over the opening)
        const z = sd * zc, yc = yb + WH / 2;
        const pane = new Mesh(new BoxGeometry(0.12, WH, WW), paneM); pane.position.set(X + 0.08, yc, z); pane.userData.noPick = true; UWG.add(pane); ulamFrontCut.push(pane);
        for (const [dy, dz, h, w] of [[WH / 2 + 0.2, 0, 0.4, WW + 0.8], [-WH / 2 - 0.2, 0, 0.4, WW + 0.8], [0, WW / 2 + 0.2, WH, 0.4], [0, -WW / 2 - 0.2, WH, 0.4]]) {
          const fg = new BoxGeometry(0.35, h, w); fg.translate(X + 0.17, yc + dy, z + dz); frames.push(fg);
        }
      }
      { const f = new Mesh(mergeGeometries(frames), M2.stoneSmooth); f.castShadow = true; f.userData.noPick = true; UWG.add(f); ulamFrontCut.push(f); }
      ctx2.labels.push({ text: "חלונות של זכוכית ״במחיצה בהירה וזכה״ (מצודת דוד, יחזקאל מא, כו) — ״בחלונות עליות האולם״ (רבינו שמעיה, מידות ג, ח)", x: X + 2, y: 101, z: -32, size: 1.8, layer: "ulamWindows" });
    }
    // AMALTERA_430 (the user 25.11.2026, of a note sent to him: "באמלתרא יש מחלוקת בגמרא איך היתה נראת אם קינים או פסי עץ ובתוך השיטה שהיה
    // קינים יש שתי ביאורים בערוך" - "כן"): THE FIVE MALTERAOT OVER THE ULAM'S DOOR (Middot 3:7: "וחמש מלתראות של מילת היו על גביו...") in three
    // readings (ctx2.shared.amaltera.set): Eruvin 3a "מאי אמלתרא? רב חמא בריה דרבה בר אבוה אמר: קיני. כי אתא רב דימי אמר, אמרי במערבא:
    // פסקי דארזא" - "kinim": Rashi "כגון קיני עופות היו בולטין מתחת האולם למעלה מן הפתח", R. Chananel and the Aruch "קורה ועליה כמין קיני
    // העופות לקנן עליהן" - the beam, and on it forms of birds' nests; "boards": the Aruch's other explanation "קיני הן לוחים שעשויין תחת הקורה
    // ועשויין כצורת הקן עושין להם פתחים קטנים" - boards under the beam in the form of a nest, with small openings; "cedar": Rashi "כלונסות של
    // ארז ארוכין תחובין בכותל", the Aruch - drawn on until the door's side - long cedar poles set into the wall. The widths as the Mishnah
    // (the lowest 22, the top 30) and the course of stones between them, as before; the beams of the first two of "מילה" wood (Rashi: "עץ שגדילין
    // בו מילין"). The forms, the sizes, the spacing and the colours - model choices. Until now: five plain cedar beams in every reading.
    const beamW = [22, 24, 26, 28, 30];
    {
      const AG = { kinim: new Group(), boards: new Group(), cedar: new Group(), planks: new Group(), painted: new Group(), stepped: new Group() };
      for (const k of Object.keys(AG)) { AG[k].name = "amaltera_" + k; g.add(AG[k]); }
      const milaM = new MeshStandardMaterial({ color: 0x6b4a2e, roughness: 0.82 }), twigM = new MeshStandardMaterial({ color: 0x8c6c48, roughness: 0.95 }), holeM = new MeshStandardMaterial({ color: 0x140c06, roughness: 1 });
      const FX = 17.2;   // the beams' back (in the facade), their front at 18.0
      for (const k of ["kinim", "boards"]) for (let i = 0; i < 5; i++) ulamFrontCut.push(H2.box(AG[k], 0.8, 1, beamW[i], milaM, 17.6, 62.5 + i * 2, 0));
      // "kinim": on each beam's top, at its front, a row of nests (open bowls of twigs), one every amah and a half
      { const nestG = new LatheGeometry([[0.001, 0], [0.16, 0.01], [0.27, 0.08], [0.33, 0.2], [0.34, 0.27], [0.3, 0.27], [0.27, 0.16], [0.18, 0.08], [0.001, 0.07]].map(([r, y]) => new Vector2(r, y)), 14);
        const M = []; for (let i = 0; i < 5; i++) { const n = Math.floor((beamW[i] - 1) / 1.5); for (let j = 0; j < n; j++) M.push(m4(17.78, 63.5 + i * 2, -((n - 1) * 1.5) / 2 + j * 1.5)); }
        ulamFrontCut.push(instMesh(AG.kinim, nestG, twigM, M)); }
      // "boards": under each beam (under the lowest - only where it lies on the wall, past the door's sides), a row of small wooden boxes in
      // the form of a nest, each with a small round opening in its front
      { const boxG = new BoxGeometry(0.55, 0.62, 0.9), holeG = new CylinderGeometry(0.11, 0.11, 0.08, 14); holeG.rotateZ(Math.PI / 2);   // (the opening: a dark disc set into the front, half in it - a flat one drowned in the face)
        const MB = [], MH = [];
        for (let i = 0; i < 5; i++) { const n = Math.floor(beamW[i] / 1.1), y = 62.5 + i * 2 - 0.31;
          for (let j = 0; j < n; j++) { const z = -((n - 1) * 1.1) / 2 + j * 1.1; if (i === 0 && Math.abs(z) < 10.5) continue; MB.push(m4(FX + 0.3 + 0.275, y, z)); MH.push(m4(FX + 0.3 + 0.55 + 0.01, y - 0.05, z)); } }
        ulamFrontCut.push(instMesh(AG.boards, boxG, milaM, MB)); ulamFrontCut.push(instMesh(AG.boards, holeG, holeM, MH, false)); }
      // "cedar": round cedar poles, half in the wall, each the beam's length
      { const M = []; for (let i = 0; i < 5; i++) M.push(m4(17.55, 63 + i * 2, 0, Math.PI / 2, 0, 0, 1, beamW[i], 1));
        ulamFrontCut.push(instMesh(AG.cedar, new CylinderGeometry(0.46, 0.46, 1, 16), M2.cedar, M)); }
      // AMALTERA_440: "planks" - R. Chananel (Eruvin 3a; 2133 line 15) and the Aruch, its first explanation (ערך אמלתרא; 5814 line 440):
      // "פיסקי דארזא פיר' לוח ארז רחבה ארבעה טפחים" - a flat board four handbreadths wide, not Rashi's pole (the user sent the respondent's
      // answer, 25.11.2026: R. Chananel brings the Yerushalmi - "לא מפני רחבה אלא מפני חשיבותא" - a board, its width). Five cedar boards, four
      // handbreadths (two thirds of an amah) high, each the Mishnah's length; their thickness and how far out of the wall - model choices
      for (let i = 0; i < 5; i++) ulamFrontCut.push(H2.box(AG.planks, 0.6, 2 / 3, beamW[i], M2.cedar, 17.55, 63 + i * 2 - 1 / 3, 0));
      // "painted": the Bartenura (Middot 3:7) - "קורות מצוירות ומכוירות" of "מילת" wood: the beams as until now, painted and carved (a band of
      // rosettes between two carved grooves, along each beam's face); the paint and the carving - model choices
      { const cv = document.createElement("canvas"); cv.width = 256; cv.height = 128; const c = cv.getContext("2d");
        c.fillStyle = "#6b4a2e"; c.fillRect(0, 0, 256, 128);
        c.fillStyle = "rgba(40,22,10,0.55)"; c.fillRect(0, 14, 256, 8); c.fillRect(0, 106, 256, 8);   // the carved grooves
        c.fillStyle = "#c9a44a"; c.fillRect(0, 24, 256, 4); c.fillRect(0, 100, 256, 4);
        for (const x of [64, 192]) { c.fillStyle = "#8c2a22"; c.beginPath(); c.arc(x, 64, 30, 0, Math.PI * 2); c.fill(); c.fillStyle = "#c9a44a"; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; c.beginPath(); c.ellipse(x + Math.cos(a) * 17, 64 + Math.sin(a) * 17, 9, 5, a, 0, Math.PI * 2); c.fill(); } c.fillStyle = "#2c4a7a"; c.beginPath(); c.arc(x, 64, 8, 0, Math.PI * 2); c.fill(); }
        c.fillStyle = "#2c4a7a"; for (const x of [0, 128, 256]) { c.beginPath(); c.moveTo(x, 40); c.lineTo(x + 18, 64); c.lineTo(x, 88); c.lineTo(x - 18, 64); c.closePath(); c.fill(); }
        const t = new CanvasTexture(cv); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; t.repeat.set(0.5, 1); t.anisotropy = 8;   // (the box's uv in amot: a tile every two)
        const pm = new MeshStandardMaterial({ map: t, roughness: 0.7 });
        for (let i = 0; i < 5; i++) ulamFrontCut.push(H2.box(AG.painted, 0.8, 1, beamW[i], pm, 17.6, 62.5 + i * 2, 0));
        // AMALTERA_440 (the user 25.11.2026: "עיין שם במשנה ובמפרשיה לראות אם יש תוספת"): "stepped" - the Rambam (commentary on the Mishnah,
        // Middot 3:7; 573 line 42): "הקורה המפותחת שבה חופרין צורות ודמיונות", and "היתה ג"כ כל אחת יוצאת על האחרת ולא היו כולם בשטח אחד" -
        // each beam stands out before the one under it; and the course of stones over each - flush with it (Chok Natan, 6026 line 75: "שלא היה
        // בולט אלא מלמטה אבל מלמעלה היה בנין של אבנים שעליו שוה לו"). How far each stands out (0.4) - a model choice.
        { const ST = 0.4;
          for (let i = 0; i < 5; i++) { const d = 0.8 + ST * i;
            ulamFrontCut.push(H2.box(AG.stepped, d, 1, beamW[i], pm, FX + d / 2, 62.5 + i * 2, 0));
            if (i < 4) ulamFrontCut.push(H2.box(AG.stepped, d, 1, beamW[i], M2.marble, FX + d / 2, 63.5 + i * 2, 0)); } } }
      ctx2.shared.amaltera = { mode: "kinim", set(k) { this.mode = AG[k] ? k : "kinim"; for (const q of Object.keys(AG)) AG[q].visible = q === this.mode; return this.mode; } };
      ctx2.shared.amaltera.set("kinim");
    }
    await tm_yield();   // LOAD_SLICE_R10
    const pilG = H2.uvWorldBox(new BoxGeometry(0.5, 76, 1.6), 0.5, 76, 1.6);
    const pilMats = [];
    for (const zz of [34.5, 39.5, 44.5, 49]) {
      pilMats.push(m4(17.6, 60, zz));
      pilMats.push(m4(17.6, 60, -zz));
    }
    ulamFrontCut.push(instMesh(g, pilG, M2.marble, pilMats));
    // AVIT_FACADE_702: חזית ההיכל כדגם ירושלים שבמוזיאון ישראל (shared/frag/avit-facade.js) - במתג, כבוי. ציפוי שעומד לפני החזית הקיימת ומכסה אותה; נבנה בהדלקה
    // הראשונה. הוא נפתח עם ״פתח את האולם״ (ulamFrontCut), ומוסתר בזמן הדגמה ומצגת, כמו המגדלים (30-courts.js avitBusy)
    {
      const AV = new Group(); AV.name = "avitFacadeRoot"; AV.visible = false; AV.userData.noWarp = true; g.add(AV);
      let built = false, tI = 0;
      const hide = (on) => { for (const nm of ["ulamWindows"].concat(["kinim", "boards", "cedar", "planks", "painted", "stepped"].map((k) => "amaltera_" + k))) { const q = g.getObjectByName(nm); if (!q) continue; if (on) { if (q.userData.avWas === undefined) q.userData.avWas = q.visible; q.visible = false; } else if (q.userData.avWas !== undefined) { q.visible = q.userData.avWas; delete q.userData.avWas; } } if (!on && ctx2.shared.amaltera) ctx2.shared.amaltera.set(ctx2.shared.amaltera.mode); };
      const show = (J) => {
        const busy = typeof ctx2.shared.avitBusy === "function" && ctx2.shared.avitBusy(), want = J.on && !busy;
        if (want && !built) { built = true; const B = avf_build({ F, X: 17.5, top: 116.6, back: 0.5 }); AV.add(B.g); const open = ulamFrontCut.length && ulamFrontCut[0].visible === false; for (const m of B.meshes) { m.visible = !open; ulamFrontCut.push(m); } }
        if (AV.visible !== want) { AV.visible = want; hide(want); if (typeof ctx2.shared.solidsChanged === "function") ctx2.shared.solidsChanged(); if (ctx2.requestRender) ctx2.requestRender(); }
      };
      ctx2.shared.avitFacade = { on: false, set(v) { this.on = !!v; show(this); if (this.on && !tI) tI = setInterval(() => show(this), 400); if (!this.on && tI) { clearInterval(tI); tI = 0; } return this.on; } };
    }
    // 1.3.0 (the user): the ulam's inner width - two readings, both drawn, switched by ctx2.shared.ulamWidth (the opinions table):
    //  "mishnah" (Middot 4:7 as Rashi / Tosafot Yom Tov read it): the hollow is 70, as wide as the house, and the 15 amot by which the ulam
    //    exceeds the house on each side are בית החליפות, the rooms where the knives were kept (solid blocks here, with their label);
    //  "rambam" (Beit HaBechirah 4:5): the ulam's wall is 5 and "from the ulam's wall to the wall of the kodesh ten amot" - the hollow is 90.
    //  Until 1.2.0 the model had a 55-amah hollow with 22.5-amah blocks (Yossi's choice). The south pieces of each reading are in the
    //  cutaway (they hide with "פתח את ההיכל"); a reading's pieces live in its own Group (ctx2.layers.ulamMishnah / ulamRambam), so a
    //  hidden reading stays hidden whatever the cutaway does, and its labels (layer: ...) follow the group.
    const ulamM = new Group(), ulamR = new Group();
    g.add(ulamM);
    g.add(ulamR);
    ctx2.layers = ctx2.layers || {};
    ctx2.layers.ulamMishnah = ulamM;
    ctx2.layers.ulamRambam = ulamR;
    // WICKET_702 (הסריקה, C-002, כמו בבית ראשון: ״מלבן שחור מוחלט: אין בפנים רצפה, קיר או עומק״): עד כאן היו הפשפשים לוחות שחורים על פני הגוש.
    // עכשיו הם פתחים של ממש: בשמונה האמות התחתונות של בית החליפות נפתח בקרן מעבר באלכסון, חמש אמות אל תוך הבניין, ואורו פוחת והולך; רצפה, תקרה,
    // מזוזות ודלת עץ פתוחה. האגף עצמו אטום כמו שהיה (בשיטה זו). הרוחב, עומק המעבר והדלת - בחירת מודל; הגובה והמקום - כמו שהיו
    const WK = { w: 2, h: 8, d: 5, x0: 1.5, x1: 12.5, zi: 35, zo: 50 };
    // KNIVES_702: חלונות הסכינים - שקעים של ממש ״בעובי כותלי התאים״ (רש״י סוכה נו:); עד כאן מסגרות אבן שבלטו מן הכותל, ובתוכן לוח כהה. הכותל נבנה סביב שדה החלונות, והשדה
    // עצמו - tm_knifeNiches (shared/frag/window-chest.js). [x] של העמודה הראשונה, הרווח בין עמודה לעמודה, גובה מרכז השורה התחתונה; לרמב״ם מתחיל השדה מעבר לפשפש שבקרן (עד כאן עמדה העמודה הראשונה לפני פתחו)
    const KNF = { m: [2.6, 1.25], t: [2.6, 1.25], r: [4.12, 1.1], y: 2.4, py: 1.3, dn: 0.55, up: 0.85, cols: 8, rows: 3 };
    // הכותל סביב השדה: מסגרת של פני שיש בלבד (מ־x0 עד x1, מן הרצפה עד H, ב־zFace); th - גם שאר הכותל שמאחוריה, בעובי הזה, בלי פניו. בלי פאות צד בתפר: פאה נסתרת שמתחילה
    // בדיוק על פני הכותל נראתה כקו כהה דק. faces - משאיר בקופסה רק את הפאות האלה (0 מזרח, 1 מערב, 2 למעלה, 3 למטה, 4 דרום, 5 צפון)
    const faces = (m, keep) => { const ix = m.geometry.index, A = ix.array; m.geometry.groups.forEach((gr, i) => { if (!keep.includes(i)) A.fill(A[gr.start], gr.start, gr.start + gr.count); }); ix.needsUpdate = true; return m; };
    const knWall = (par, k, x0, x1, H, zFace, th) => {
      const fx0 = KNF[k][0] - KNF[k][1] / 2, fx1 = fx0 + KNF.cols * KNF[k][1], fy0 = KNF.y - KNF.dn, fy1 = KNF.y + (KNF.rows - 1) * KNF.py + KNF.up, P = [], U = [];
      for (const [a, c, b, d] of [[x0, x1, 0, fy0], [x0, x1, fy1, H], [x0, fx0, fy0, fy1], [fx1, x1, fy0, fy1]]) for (const [x, y] of [[a, b], [c, b], [c, d], [a, b], [c, d], [a, d]]) { P.push(x, F + y, zFace); U.push(x - KNF[k][0], y - KNF.y); }
      const g7 = new BufferGeometry(); g7.setAttribute("position", new BufferAttribute(new Float32Array(P), 3)); g7.setAttribute("normal", new BufferAttribute(new Float32Array(P.map((_, i) => (i % 3 === 2 ? 1 : 0))), 3)); g7.setAttribute("uv", new BufferAttribute(new Float32Array(U), 2));
      const m = new Mesh(g7, M2.marble); m.name = "knifeWallFrame"; m.castShadow = m.receiveShadow = true; par.add(m); return th ? [m, faces(H2.box(par, x1 - x0, H, th, M2.marble, (x0 + x1) / 2, F, zFace - th / 2), [0, 1, 2, 3, 5])] : [m];
    };
    const wkIn = M2.marble.clone(); wkIn.vertexColors = true;
    const wkWing = (sg) => {
      const list = [faces(H2.box(ulamM, 11, 90 - WK.h, 15, M2.marble, 7, F + WK.h, 42.5 * sg), [0, 1, 2, 4, 5])], inn = [];
      // פני הגוש שמתחת, מארבעת צדדיו - לוחות (קופסאות, שעורקי השיש שלהן ממשיכים את של שכניהן: ent_uniformStone, 90-entry.js); ובקרן - הפתח
      const TH = 0.12, zN = sg < 0 ? 5 : 4;   // (zN - הפאה שפונה החוצה, בצפון או בדרום). רק הפאות החיצוניות, ובלי תחתית לגוש שמעליהן: כך אין בתפרים קו כהה
      list.push(faces(H2.box(ulamM, TH, WK.h, 15 - WK.w, M2.marble, WK.x0 + TH / 2, F, sg * (WK.zi + (15 - WK.w) / 2)), [1]), faces(H2.box(ulamM, 11 - WK.w, WK.h, TH, M2.marble, WK.x0 + WK.w + (11 - WK.w) / 2, F, sg * (WK.zo - TH / 2)), [zN]),
        ...(sg < 0 ? knWall(ulamM, "m", WK.x0, WK.x1, WK.h, -WK.zi) : [faces(H2.box(ulamM, 11, WK.h, TH, M2.marble, 7, F, sg * (WK.zi + TH / 2)), [5])]), faces(H2.box(ulamM, TH, WK.h, 15, M2.marble, WK.x1 - TH / 2, F, sg * 42.5), [0]));
      const P = (x, z) => [x, sg * z];
      const quad = (to, pts, n, uv, col) => {   // pts: ארבע נקודות [x, y, z] לפי הסדר; n: כלפי חוץ
        const e1 = [0, 1, 2].map((k) => pts[1][k] - pts[0][k]), e2 = [0, 1, 2].map((k) => pts[3][k] - pts[0][k]);
        const f = (e1[1] * e2[2] - e1[2] * e2[1]) * n[0] + (e1[2] * e2[0] - e1[0] * e2[2]) * n[1] + (e1[0] * e2[1] - e1[1] * e2[0]) * n[2];
        const ge = new BufferGeometry();
        ge.setAttribute("position", new BufferAttribute(new Float32Array(pts.flat()), 3));
        ge.setAttribute("normal", new BufferAttribute(new Float32Array([n, n, n, n].flat()), 3));
        ge.setAttribute("uv", new BufferAttribute(new Float32Array(uv.flat()), 2));
        if (col) ge.setAttribute("color", new BufferAttribute(new Float32Array(col.flatMap((c) => [c, c, c * 0.97])), 3));
        ge.setIndex(f > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]);
        to.push(ge);
      };
      // המעבר: שני כתליו, רצפתו ותקרתו - בשמונה חוליות, כהות והולכות פנימה; ובסופו חושך
      const R2 = Math.SQRT1_2, N = 8, A = (t) => P(WK.x0 + t, WK.zo - WK.w - t), B = (t) => P(WK.x0 + WK.w + t, WK.zo - t), lum = (t) => 0.05 + 0.95 * Math.pow(1 - t / WK.d, 1.7);
      for (let i = 0; i < N; i++) {
        const t0 = (WK.d * i) / N, t1 = (WK.d * (i + 1)) / N, c0 = lum(t0), c1 = lum(t1), L0 = t0 * Math.SQRT2, L1 = t1 * Math.SQRT2, y0 = F + 0.02, y1 = F + WK.h;
        for (const [Q, n] of [[A, [R2, 0, sg * R2]], [B, [-R2, 0, -sg * R2]]]) {
          const a = Q(t0), b = Q(t1);
          quad(inn, [[a[0], F, a[1]], [b[0], F, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], n, [[L0, 0], [L1, 0], [L1, WK.h], [L0, WK.h]], [c0, c1, c1, c0]);
        }
        const a0 = A(t0), a1 = A(t1), b0 = B(t0), b1 = B(t1);
        quad(inn, [[a0[0], y0, a0[1]], [a1[0], y0, a1[1]], [b1[0], y0, b1[1]], [b0[0], y0, b0[1]]], [0, 1, 0], [[L0, 0], [L1, 0], [L1, 2.8], [L0, 2.8]], [c0, c1, c1, c0]);
        quad(inn, [[a0[0], y1, a0[1]], [a1[0], y1, a1[1]], [b1[0], y1, b1[1]], [b0[0], y1, b0[1]]], [0, -1, 0], [[L0, 0], [L1, 0], [L1, 2.8], [L0, 2.8]], [c0 * 0.8, c1 * 0.8, c1 * 0.8, c0 * 0.8]);
      }
      { const c = P(WK.x0, WK.zo), a = A(0), b = B(0);   // הרצפה והתקרה שבקרן עצמה, לפני המעבר (משולש)
        for (const [y, n] of [[F + 0.02, [0, 1, 0]], [F + WK.h, [0, -1, 0]]]) quad(inn, [[a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [c[0], y, c[1]]], n, [[0, 0], [0, 2.8], [-1.4, 1.4], [-1.4, 1.4]], [1, 1, 1, 1]); }
      { const a = A(WK.d), b = B(WK.d); quad(inn, [[a[0], F, a[1]], [b[0], F, b[1]], [b[0], F + WK.h, b[1]], [a[0], F + WK.h, a[1]]], [-R2, 0, sg * R2], [[0, 0], [2.8, 0], [2.8, WK.h], [0, WK.h]], [0.05, 0.05, 0.05, 0.05]); }
      { const m = new Mesh(mergeGeometries(inn), wkIn); m.name = "chalifotWicketPassage"; m.castShadow = m.receiveShadow = true; m.userData.noUniform = true; ulamM.add(m); list.push(m); }
      return list;
    };
    wkWing(-1);              // בית החליפות north (z 35..50)
    cut.push(...wkWing(1));   // בית החליפות south
    // 1.9.3 (the user, of the kuntres' author's note 5: "כן תמיד"; 21:02 "קרן זווית"): THE TWO WICKETS OF BEIT HACHALIFOT, WICKETS AT THE CORNER -
    // Zevachim 55b "רבי יוסי ברבי יהודה אומר: שני פשפשין היו בבית החליפות, וגובהן שמנה, כדי להכשיר את העזרה כולה לאכילת קדשי קדשים
    // ולשחיטת קדשים קלים" (130, line 1920); "והא איכא צדדין" - Rashi (2191, lines 2692, 2699): "ובאותן שני כתלים היו שני פתחים קטנים...
    // ופתוחין למערב", "דפתח להו בקרן זוית - של אולם, מקצת הפתח פונה לצפון ומקצתו למערב, וכן בדרום". So each wicket stands at the outer
    // western corner of its excess (x 1.5, z -50 / 50): two amot of it in the western face and two in the side face, eight high, from
    // the ulam's floor. Its width - a model choice. A real opening since WICKET_702 (above): here its frame and its door
    {
      for (const sg of [-1, 1]) {
        // WICKET_702: דלת הפשפש - כנף אחת של קרשי ארז, פתוחה אל תוך המעבר ונשענת על כותלו
        const leaf = new Group(), lw = 2.62;
        for (let i = 0; i < 4; i++) H2.box(leaf, lw / 4 - 0.02, WK.h - 0.3, 0.13, M2.cedar, lw / 8 + (i * lw) / 4, 0.1, 0);
        for (const yb of [1.1, 3.9, 6.6]) H2.box(leaf, lw - 0.1, 0.3, 0.05, M2.bronze, lw / 2, yb - 0.15, 0.09 * sg);
        { const rg = new Mesh(new TorusGeometry(0.17, 0.035, 8, 20), M2.bronze); rg.position.set(lw - 0.35, 3.1, 0.15 * sg); leaf.add(rg); }
        leaf.position.set(WK.x0 + 0.41, F, sg * (WK.zo - WK.w - 0.09));   // הציר - במזוזה שבכותל המערבי
        leaf.rotation.y = (sg * Math.PI) / 4;
        ulamM.add(leaf);
        const wk = [leaf,
          H2.box(ulamM, 0.3, 8.4, 0.4, M2.stoneSmooth, 1.4, F, 47.8 * sg),     // the frame: the jamb in the western face
          H2.box(ulamM, 0.4, 8.4, 0.3, M2.stoneSmooth, 3.7, F, 50.1 * sg),     // the jamb in the side face
          H2.box(ulamM, 0.3, 0.4, 2.5, M2.stoneSmooth, 1.4, F + 8, 48.9 * sg), // the lintel, round the corner
          H2.box(ulamM, 2.5, 0.4, 0.3, M2.stoneSmooth, 2.6, F + 8, 50.1 * sg)];
        if (sg > 0) cut.push(...wk);
        ctx2.labels.push({ text: "פשפש בית החליפות — בקרן זווית, גבוה שמונה", x: 0.4, y: F + 9.8, z: 51 * sg, size: 1, layer: "ulamMishnah" });
      }
    }
    ctx2.ulamOpenCut = [];   // 1.5.0 (the user: "הוסף כפתור פתח את האולם"): the ulam's roof and the mass above it, of both readings
    ctx2.ulamOpenCut.push(H2.box(ulamM, 11, 0.4, 70, M2.cedar, 7, 63.9, 0), H2.box(ulamM, 11, 46.2, 70, M2.marble, 7, 64.3, 0));
    cut.push(...ctx2.ulamOpenCut);
    // 1.9.3: the side walls with the wicket's part at their west end (x 1.5..3.5, eight high) - see the wickets below
    faces(knWall(ulamR, "r", 3.5, 12.5, 90, -45, 5)[1], [0, 2, 3, 5]);   // the ulam's own wall north (z 45..50), x 3.5..12.5 (KNIVES_702: ובו שדה החלונות)
    faces(H2.box(ulamR, 2, 82, 5, M2.marble, 2.5, F + 8, -47.5), [1, 2, 3, 4, 5]); faces(H2.box(ulamR, 0.1, 8, 5, M2.marble, 3.55, F, -47.5), [1]);   // (מעל הפשפש; ומזוזתו)
    cut.push(H2.box(ulamR, 9, 90, 5, M2.marble, 8, F, 47.5), H2.box(ulamR, 2, 82, 5, M2.marble, 2.5, F + 8, 47.5));
    { const a = H2.box(ulamR, 11, 0.4, 90, M2.cedar, 7, 63.9, 0), b = H2.box(ulamR, 11, 46.2, 90, M2.marble, 7, 64.3, 0); ctx2.ulamOpenCut.push(a, b); cut.push(a, b); }
    // 1.9.3 (the wickets - "כן תמיד"; "קרן זווית"): in the Rambam's reading the hall is 90 wide, so the ulam's excess over the house (z 35..45)
    // has a western wall of its own (one amah thick, x 0.5..1.5 - a model choice), which closes the hall and the corner (z up to 50).
    // The wicket at the corner (Rashi, Zevachim 55b): two amot in the western wall by the corner (z 43..45) and two in the side wall's
    // west end (x 1.5..3.5, above), both real openings eight high.
    for (const sg of [-1, 1]) {
      const wk = [H2.box(ulamR, 1, 90, 8, M2.marble, 1, F, 39 * sg), H2.box(ulamR, 1, 82, 2, M2.marble, 1, F + 8, 44 * sg), H2.box(ulamR, 1, 90, 5, M2.marble, 1, F, 47.5 * sg)];
      if (sg > 0) cut.push(...wk);
      ctx2.labels.push({ text: "פשפש בית החליפות — בקרן זווית, גבוה שמונה", x: 0, y: F + 9.8, z: 51 * sg, size: 1, layer: "ulamRambam" });
    }
    ulamR.visible = false;
    // 1.9.3 (the user, of the kuntres, point 2: "תוסיף את שיטת רשי"): THE ULAM'S CEILING A VAULT - Rashi Yoma 52a "כותל אולם - כותל החיצון
    // למטה רוחב היסוד והאסקופה ולמעלה מגובה כיפת הפתח עובי החומה שעולה עד ק' אמה לבד רוחב כיפת החלל שהיא י"א אמה" (2157, line 1959);
    // the Tosafot RID there: "ומשמע מדבריו שאותן י"א אמה... כיפה היתה עליהם" (2109, line 159). A barrel vault over the eleven amot, its
    // crown at the flat ceiling's height, in each reading of the width; hidden by default. Its height and form - model choices.
    const ulamVaults = [];
    {
      // 1.9.3: "כיפת הפתח" (Rashi Yoma 52a) - the ulam's doorway, 20 wide and 40 high (Middot 3:7), ends in an arch: the two corners over
      // the arch are filled, in the wall's five amot. The arch's crown at the doorway's forty - a model choice. Rashi's reading only.
      const ag = new Group();
      g.add(ag);
      const sh = new Shape();
      sh.moveTo(-10, F + 30); sh.absarc(0, F + 30, 10, Math.PI, 0, true); sh.lineTo(10, F + 40.02); sh.lineTo(-10, F + 40.02); sh.closePath();
      const ageo = new ExtrudeGeometry(sh, { depth: 5.02, bevelEnabled: false, curveSegments: 28 });
      ageo.rotateY(Math.PI / 2);
      ageo.translate(12.49, 0, 0);
      const am = new Mesh(ageo, M2.marble);
      am.castShadow = am.receiveShadow = true;
      ag.add(am);
      ulamFrontCut.push(am);
      ulamVaults.push(ag);
    }
    for (const [grp, len] of [[ulamM, 70], [ulamR, 90]]) {
      const vg = new Group();
      grp.add(vg);   // 1.9.3 (20:04): seen by default
      const VR = 5.5, VY1 = 63.95, VY0 = 63.9 - VR;
      const sh = new Shape();
      sh.moveTo(1.5, VY0); sh.absarc(7, VY0, VR, Math.PI, 0, true); sh.lineTo(12.5, VY1); sh.lineTo(1.5, VY1); sh.closePath();
      const vgeo = new ExtrudeGeometry(sh, { depth: len, bevelEnabled: false, curveSegments: 28 });
      vgeo.translate(0, 0, -len / 2);
      const vm = new Mesh(vgeo, M2.marble);
      vm.castShadow = vm.receiveShadow = true;
      vg.add(vm);
      ctx2.ulamOpenCut.push(vm);
      cut.push(vm);
      ulamVaults.push(vg);
    }
    // "vault" - Rashi (the default); "none" - the Tosafot RID (Yoma 52a): "האולם לא הי' אלא כותל אחד... ובינו ובין ההיכל הי' אויר מגולה ולא
    // הי' שם תקרה ולא כיפה" - the ceiling, the building over it and the cap are not there (as when the ulam's roof is opened)
    ctx2.shared.ulamCeiling = { mode: "vault", set(m) { this.mode = m === "none" ? "none" : "vault"; for (const v of ulamVaults) v.visible = this.mode === "vault"; if (ctx2.shared.__ulamRoofApply) ctx2.shared.__ulamRoofApply(); if (ctx2.shared.__chainsApply) ctx2.shared.__chainsApply(); return this.mode; } };   // CHAINS_RID_502
    {
      const MB = Array.isArray(ctx2.shared.modelButtons) ? ctx2.shared.modelButtons : (ctx2.shared.modelButtons = []);
      let on = false;
      // the ceiling only - the place "האולם" (its view from above) and the vine's and the tables' places open it for 15 s
      // (ctx.shared.openFor); 1.9.2: not a button on the model any more (the button is hei-ulam-front)
      MB.push({
        id: "hei-ulam", label: "פתח את תקרת האולם", labelOn: "סגור את תקרת האולם", removal: true, maxDist: 320,
        title: "מסיר את תקרת האולם ואת הבניין שמעליה, כדי לראות מלמעלה את פנים האולם. כלי צפייה בלבד; נסגר מעצמו.",
        anchor: () => null,
        get: () => on,
        set: (v) => { on = !!v; for (const m of ctx2.ulamOpenCut) m.visible = !(on || ctx2.shared.ulamCeiling.mode === "none"); if (ctx2.shared.__ulamTopMarks) ctx2.shared.__ulamTopMarks(on); },   // CHAINS_CEIL_502   // ULAMVIEW_211: the frames of the reading on the top
        under: () => !!(ctx2.shared.camUnder && ctx2.shared.camUnder(ctx2.ulamOpenCut)),   // 1.9.2
        near: () => !!(ctx2.shared.camNear && ctx2.shared.camNear(ctx2.ulamOpenCut, 30))   // ROOF_BACK_486: back only when the eye has gone
      });
      // 1.9.2 (the user: "הוסף מתג צף פתח את האולם כמו בבית ראשון (גם במיקום המתג)"; "דווקא בכפתור אני רוצה שהוא יציג את האולם במבט
      // ממורכז (כהשלמה לברירת מחדל שהיא מלמעלה)"): THE BUTTON "פתח את האולם", as the First Temple plugin's ui-ulam - on the ulam's front
      // over its doorway, seen from the east; it takes away the front with its dress and the ceiling, and the eye stands before the ulam,
      // in its middle (70-ui.js REVEAL "hei-ulam-front"). A viewing tool only.
      let front = false;
      // CHAINS_CEIL_502 (יוני, 10.12.2026 20:12: ״כשמסירים את קיר האולם, רואים שהשרשרות לא מחוברות לתקרה״): "פתח את האולם" takes away the
      // front only - the ceiling stays, and the chains hang from it (״קבועות בתקרת האולם״); until now the ceiling went with the front
      ctx2.shared.__ulamRoofApply = () => { for (const m of ctx2.ulamOpenCut) m.visible = !(on || ctx2.shared.ulamCeiling.mode === "none"); };   // 1.9.3
      const A_TOP = [15, 116.8, 0], A_FRONT = [18.3, 66.5, 0], A_OPEN = [18.3, 57.5, 0];   // reused: no allocation per frame
      ctx2.shared.__ulamFrontCut = ulamFrontCut;   // (for the checks)
      MB.push({
        id: "hei-ulam-front", label: "פתח את האולם", labelOn: "סגור את האולם", removal: true, maxDist: 150,   // 1.9.3: 150 (it showed from Nikanor's gate, 179 away)
        title: "מסיר את חזית האולם (התקרה נשארת, והשרשרות תלויות בה), ומעמיד את המבט מול האולם, באמצעו: גפן הזהב, שני השולחנות, השרשרות, קורות הארז ופתח ההיכל. כלי צפייה בלבד — לאולם לא היו דלתות (מידות ב, ג).",
        // over the front's top from above (the place's view), else on its face over the doorway from the east; with the front taken away,
        // a little lower (where the doorway's head was), so that "סגור את האולם" stands in the centred view and not over its top edge
        anchor: () => { const c = ctx2.camera; if (!c) return null; if (c.position.y > 100) return A_TOP; return c.position.x > 17 ? (front ? A_OPEN : A_FRONT) : null; },
        get: () => front,
        set: (v) => {
          front = !!v;
          for (const m of ulamFrontCut) m.visible = !front;   // CHAINS_CEIL_502: the ceiling stays
        },
        under: () => !!(ctx2.shared.camUnder && ctx2.shared.camUnder(ctx2.ulamOpenCut))
      });
    }
    // ALIYOT_OPEN_700 (יוני, 18.12.2026 15:44: ״המבט של בית דלפא בבית שני נמצא בכפתור צף פתח את העליות״ - כבבית ראשון, hei-aliyot-open):
    // הכפתור הצף ״פתח את העליות״ על חזית האולם - החתך ממזרח (ctx.sectionCut: כותל ההיכל המזרחי ומה שעליו; התקרות נשארות, חתוכות בקצן
    // המזרחי), חזית האולם ותקרתו בכפתוריהן, והמבט ממזרח לאורך הבית - כל הגובה בתמונה: ההיכל, אמה כיור ובית דלפה, העלייה ותקרתה
    {
      const MB2 = Array.isArray(ctx2.shared.modelButtons) ? ctx2.shared.modelButtons : (ctx2.shared.modelButtons = []);
      // HEICHAL_STRIP_700 (יוני, 19.12.2026 18:23: ״אני מתלבט אם לא כדאי שהכל יהיה סגור חוץ מההיכל כולו לגובה, אבל בצדדים שיהיה סגור״ -
      // והסכמתי): לא כל חזית האולם ותקרתו - רק פס ברוחב ההיכל (z בין 10.5- ל־10.5), לכל הגובה, נחתך מהם (מישורי חיתוך על עותק של החומר,
      // clipIntersection: נחתך רק מה שבין שני המישורים); האולם בצדדים, בית החליפות וחזית האולם שבצדדים נשארים סגורים
      const STRIP = [new Plane(new Vector3(0, 0, -1), -10.5), new Plane(new Vector3(0, 0, 1), -10.5)];
      const clipOrig = new Map(), clipMat = new Map();
      const clipOne = (m, on) => {
        if (!m || !m.isMesh) return;
        if (on) { if (clipOrig.has(m)) return; const om = m.material; clipOrig.set(m, om);
          const mk = (x) => { if (!x) return x; let c = clipMat.get(x); if (!c) { c = x.clone(); c.clippingPlanes = STRIP; c.clipIntersection = true; c.side = DoubleSide; clipMat.set(x, c); } return c; };
          m.material = Array.isArray(om) ? om.map(mk) : mk(om);
        } else if (clipOrig.has(m)) { m.material = clipOrig.get(m); clipOrig.delete(m); }
      };
      const stripSet = (on) => {
        try { if (ctx2.renderer) ctx2.renderer.localClippingEnabled = true; } catch (_) {}
        const L = [].concat(ctx2.shared.__ulamFrontCut || [], ctx2.ulamOpenCut || []);
        for (const o of L) { if (!o) continue; if (o.isMesh) clipOne(o, on); else if (o.traverse) o.traverse((q) => clipOne(q, on)); }
      };
      let aOn = false;
      // KEEP_STRIP_700: כשהפס פתוח, מה שנחתך בו (בין שני המישורים) אינו מחזיק את העין שבתוך הבית (shared/90-entry.js, cam_keepInside1)
      ctx2.shared.keepSkip = (h) => aOn && !!h && !!h.object && clipOrig.has(h.object) && Math.abs(h.point.z) <= 10.5;
      ctx2.shared.aliyotOpenB2 = { get: () => aOn, set: (v) => {
        aOn = !!v;
        try { const U = ctx2.ui; if (U && typeof U.setSection === "function") { if (aOn && typeof U.setCutaway === "function") U.setCutaway(false); U.setSection(aOn); } } catch (_) {}
        stripSet(aOn); if (ctx2.requestRender) ctx2.requestRender();
      } };
      MB2.push({
        id: "hei-aliyot-open", label: "פתח את העליות", labelOn: "סגור את העליות", removal: true, maxDist: 320,
        title: "פותח פס ברוחב ההיכל, לכל הגובה: כותל ההיכל המזרחי, ומחזית האולם ותקרתו רק מה שכנגד ההיכל (הצדדים נשארים סגורים); ומראה ממזרח, לאורך הבית, את ההיכל, את שכבות התקרה — אמה כיור ובית דלפה, תקרה ומעזיבה — את העלייה ואת תקרתה (מידות ד, ו). כלי צפייה בלבד.",
        anchor: () => { const c = ctx2.camera; return c && c.position.x > 20 && !aOn ? [18.6, 90, 0] : (aOn ? [18.6, 90, 0] : null); },
        get: () => aOn,
        set: (v) => { ctx2.shared.aliyotOpenB2.set(v); if (aOn) { try { if (ctx2.ui && typeof ctx2.ui.fly === "function") ctx2.ui.fly([175, 70, 0], [-30, 68, 0]); } catch (_) {} } }
      });
    }
    // ULAM_ENTER_501 (70-ui.js; the user, 30.11.2026: "ניסיתי הרבה זמן להכנס לתוך האולם"): the ulam for the pill "כניסה לאולם" - its doorway
    // 20 x 40 (Middot 3:7; its outer face x 17.5, the floor 22 = LV.HEI), low in the opening (the pill "פתח את האולם" stands over it, y 66.5); the
    // threshold on the top landing at a man's height (3 amot); the hall inside (x 1.5..12.5, behind the front wall of 5, Middot 4:7), the eye level
    ctx2.shared.ulamEnter = {
      door: [18.6, 27.5, 0],
      outside: { pos: [20.2, 25.2, 0], target: [1.5, 25.0, 0] },
      inside: { pos: [11.0, 25.2, 0], target: [1.5, 25.0, 0] },
      box: [1.5, 17.5, -50, 50, LV.HEI, LV.HEI + 90],
      maxDist: 150
    };
    // 1.8.0 (the user: "מתג רוחב האולם ב־3 הקריאות, מבט מלמעלה שיראו ההבדלים"): the Tiferet Yisrael's reading (Middot 4:7, Yachin 70-72) as a
    // third: the fifteen amot by which the ulam exceeds the house on each side are its wall, 5 (z 45..50), and a room, 10 north-south by 11
    // east-west ("והוא היה נקרא בית החליפות אותו רווח של י׳ אמה מצפון לדרום וי״א אמה ממזרח למערב... היה חדר מכאן ומכאן"), where each
    // watch kept its knives, with two doors: one to the ulam and one at its outer western corner ("בזוית צפונית מערבית"), each 8 amot high,
    // to make the whole court fit for slaughtering kodashim kalim (Zevachim 55b). The ulam between them 70 wide, as the house. Model choices:
    // the room 20 high, its partition from the ulam (1, on the house's line z 35), its western wall (1, x 0.5..1.5), the doors 4 wide.
    await tm_yield();   // LOAD_SLICE_R10
    const ulamT = new Group();
    g.add(ulamT);
    ulamT.visible = false;
    ctx2.layers.ulamTiferet = ulamT;
    {
      const RH = 20, MW = M2.marble;
      const roofs = [H2.box(ulamT, 11, 0.4, 70, M2.cedar, 7, 63.9, 0), H2.box(ulamT, 11, 46.2, 70, MW, 7, 64.3, 0)];
      for (const sg of [-1, 1]) {
        const keep = [];
        keep.push(...(sg < 0 ? knWall(ulamT, "t", 0.5, 12.5, 90, -45, 5) : [H2.box(ulamT, 12, 90, 5, MW, 6.5, F, 47.5 * sg)]));   // the ulam's own wall (z 45..50), to the western wall's line
        keep.push(H2.box(ulamT, 3.5, RH, 1, MW, 3.25, F, 35 * sg), H2.box(ulamT, 3.5, RH, 1, MW, 10.75, F, 35 * sg), H2.box(ulamT, 4, RH - 8, 1, MW, 7, F + 8, 35 * sg));   // the partition, its door at x 5..9
        keep.push(H2.box(ulamT, 1, 90, 4.5, MW, 1, F, 37.75 * sg), H2.box(ulamT, 1, 90, 1, MW, 1, F, 44.5 * sg), H2.box(ulamT, 1, 90 - 8, 4, MW, 1, F + 8, 42 * sg));   // the western wall, its door at z 40..44
        const above = H2.box(ulamT, 11, 90 - RH, 10.5, MW, 7, F + RH, 39.75 * sg);                // over the room, up to the ulam's top
        roofs.push(above);
        if (sg > 0) cut.push(...keep, above);
      }
      ctx2.ulamOpenCut.push(...roofs);
      cut.push(roofs[0], roofs[1]);
      for (const sg of [-1, 1]) ctx2.labels.push({ text: "בית החליפות — חדר (תפארת ישראל)", x: 7, y: F + 12, z: 40 * sg, size: 1.3, layer: "ulamTiferet" });
      ctx2.labels.push({ text: "חלל האולם — תשעים אמה (רמב״ם)", x: 7, y: F + 30, z: 30, size: 1.5, layer: "ulamRambam" }, { text: "חלל האולם — שבעים אמה", x: 7, y: F + 30, z: 22, size: 1.5, layer: "ulamMishnah" }, { text: "חלל האולם — שבעים אמה", x: 7, y: F + 30, z: 22, size: 1.5, layer: "ulamTiferet" });
    }
    // CHALIFOT_WINDOWS_B2 (fix-b2, 22.11.2026 - the user's decision 72 (ב)): THE WINDOWS OF BEIT HACHALIFOT, WHERE THE KNIVES WERE KEPT -
    // Middot 4:7 (89:34): "והוא היה נקרא בית החליפות, ששם גונזים את הסכינים"; Sukkah 5:8 (56:58): "בלגה לעולם חולקת בדרום, וטבעתה קבועה,
    // וחלונה סתומה"; Rashi there (2163:2731): "וחלונה סתומה - חלונות היו בבית החליפות בעובי כותלי התאים שבצפונו של היכל ששם גונזין את
    // סכיניהן כדתנן במסכת מדות (פ"ד משנה ז) וסתמו חלונה של בילגה". So: twenty-four windows - one for each watch (Bilga's is one of them),
    // in the north, in the wall's thickness, each a niche with knives in it; Bilga's shut with stone. Drawn in each reading of the ulam's
    // width on the face of the north part toward the ulam (the Mishnah's: the block's face, z -35; the Tiferet Yisrael's: the room's
    // north wall, z -45 (its partition has the door); the Rambam's: the hall's north end, z -45). Three rows of eight; their size, height and places, and
    // the order of the windows (WINDOW_NAMES_H: the order of the watches in I Chronicles 24 - the user's decision 197 a) - model choices.
    {
      const plugM = M2.stoneSmooth.clone(); plugM.color.set(0xd8bf92);   // (אבני הסתימה - גוון אבן, שיובדלו מן השיש)
      // WINDOW_NAMES_H (fix-h, 23.11.2026 - the user: "השמות של המשמרות"): each window's watch written on a small stone plate over it, in
      // the three readings. The names - ctx2.shared.watches24 (30-courts.js: I Chronicles 24:7-18, the order of the lots). THE ORDER OF THE
      // WINDOWS - this one array, WIN_WALL: the wall as one sees it standing before it (the rows from the top, each from the left to the
      // right); each number - the watch by the order of the lots (1 Yehoyariv ... 24 Maazyahu). The user's decision 197 a (23.11.2026): from
      // the right to the left and from the top down, for one standing before them - the top row 1-8, the second 9-16, the third 17-24;
      // Bilga, the fifteenth, the seventh from the right in the second row - and only its window shut (it goes by its name).
      const WIN_WALL = [
        [8, 7, 6, 5, 4, 3, 2, 1],
        [16, 15, 14, 13, 12, 11, 10, 9],
        [24, 23, 22, 21, 20, 19, 18, 17]
      ];
      const W24N = ctx2.shared.watches24 || null;
      const watchAt = (r, c) => WIN_WALL[2 - r][c] - 1;   // r 0 the lowest row, c 0 the westmost (the viewer's left)
      // the plates: one picture of the 24 names (4 x 8 cells of 256 x 64), each plate's face on its own cell
      const plateM = (() => {
        if (!W24N) return null;
        const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 512;
        const g2 = cv.getContext("2d");
        g2.direction = "rtl"; g2.textAlign = "center"; g2.textBaseline = "middle";
        for (let i = 0; i < 24; i++) {
          const gx = (i % 4) * 256, gy = Math.floor(i / 4) * 64;
          g2.fillStyle = "#d9cba6"; g2.fillRect(gx, gy, 256, 64);
          g2.strokeStyle = "#8c7650"; g2.lineWidth = 4; g2.strokeRect(gx + 3, gy + 3, 250, 58);
          g2.fillStyle = "#33240f"; g2.font = "bold 44px 'David','Frank Ruhl Libre','Times New Roman',serif";
          g2.fillText(W24N[i], gx + 128, gy + 34);
        }
        const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace; tx.anisotropy = 8;
        return new MeshStandardMaterial({ map: tx, roughness: 0.85 });
      })();
      const PL_W = 1.0, PL_H = 0.22, PL_DY = 0.65;   // over the window's frame (its top at +0.52), under the next row's (at +0.78)
      const plateGeo = (i, x, y, z, dir) => {   // dir: the way its face looks (+1: +z)
        const q = new PlaneGeometry(PL_W, PL_H), uv = q.attributes.uv, cx = i % 4, cy = Math.floor(i / 4);
        for (let j = 0; j < uv.count; j++) uv.setXY(j, (cx + uv.getX(j)) / 4, (8 - cy - 1 + uv.getY(j)) / 8);
        if (dir < 0) q.rotateY(Math.PI);
        return q.translate(x, y, z);
      };
      const windows = (parent, zFace, k) => {   // k: השיטה (KNF)
        const [x0, px] = KNF[k], plates = [], bil = W24N ? W24N.indexOf("בלגה") : -1;   // WINDOW_NAMES_H: Bilga's by its name
        const N = tm_knifeNiches({ cols: KNF.cols, rows: KNF.rows, px, py: KNF.py, dn: KNF.dn, up: KNF.up, names: watchAt, shut: bil >= 0 ? bil : watchAt(1, 7), marble: M2.marble, cedar: M2.cedar, stone: plugM });
        N.G.position.set(x0, F + KNF.y, zFace + 0.012); parent.add(N.G); const bilgaAt = N.shutAt ? [x0 + N.shutAt[0], F + KNF.y + N.shutAt[1]] : null, dir = 1;
        for (let r = 0; r < KNF.rows; r++) for (let c = 0; c < KNF.cols; c++) if (plateM) plates.push(plateGeo(watchAt(r, c), x0 + c * px, F + KNF.y + r * KNF.py + PL_DY, zFace + 0.035, dir));
        if (plateM && plates.length) { const pm = new Mesh(mergeGeometries(plates), plateM); pm.userData.noPick = true; parent.add(pm); }   // WINDOW_NAMES_H
        ctx2.labels.push({ text: "בית החליפות — ״ששם גונזים את הסכינים״ (מידות ד, ז): כ״ד חלונות, אחד לכל משמר", x: 7, y: F + 7.2, z: zFace + dir * 1.5, size: 0.9, layer: parent === ulamM ? "ulamMishnah" : parent === ulamT ? "ulamTiferet" : "ulamRambam" });
        // WINDOW_NAMES_H: on Bilga's shut stone (its plate over it says "בלגה"); until now over the windows above it, and crowding them
        ctx2.labels.push({ text: "״וחלונה סתומה״ — בלי סכינים, כי סתום", x: bilgaAt ? bilgaAt[0] : 2.6 + 7 * 1.25, y: bilgaAt ? bilgaAt[1] : F + 2.4 + 1.3, z: zFace + dir * 0.35, size: 0.3, layer: parent === ulamM ? "ulamMishnah" : parent === ulamT ? "ulamTiferet" : "ulamRambam" });
      };
      windows(ulamM, -35, "m");        // the Mishnah's reading: on the north block's face toward the ulam
      windows(ulamT, -45, "t");        // the Tiferet Yisrael's: in the room, on its north wall (the partition has its door)
      windows(ulamR, -45, "r");        // the Rambam's: on the hall's north end
    }
    await tm_yield();   // LOAD_SLICE_R10
    ctx2.shared.ulamWidth = { mode: "mishnah", set(m) { this.mode = m === "rambam" || m === "tiferet" ? m : "mishnah"; ulamM.visible = this.mode === "mishnah"; ulamR.visible = this.mode === "rambam"; ulamT.visible = this.mode === "tiferet"; } };
    // ULAMVIEW_211 (the user, 14.11.2026: "בהצגת השינויים באולם (רמב״ם, תפא״י וכו') צריך להרחיק את המבט כדי שיובן הפער"): the row's
    // view is from higher up, over the ulam's whole width (content.json), and while the ulam's roof is open the reading's own parts
    // are framed on the building's top, each with its name: the hollow - a blue frame; בית החליפות - an orange one (the solid
    // fifteen amot of the Tosafot Yom Tov, Tiferet Yisrael's rooms; none for the Rambam, whose hollow is ninety). Signs of the
    // model, as the courts' zones.
    {
      const Y = 112.3, T = 0.8;
      const mH = new MeshBasicMaterial({ color: 0x1596d6 }), mW = new MeshBasicMaterial({ color: 0xf07a00 });
      const holders = [];
      const holder = (grp) => { const h = new Group(); h.visible = false; grp.add(h); holders.push(h); return h; };
      const frame = (parent, x0, x1, za, zb, mat) => {
        const z0 = Math.min(za, zb), z1 = Math.max(za, zb);
        const bar = (w, d, x, z) => { const b = new Mesh(new BoxGeometry(w, 0.5, d), mat); b.position.set(x, Y, z); b.userData.noPick = true; parent.add(b); };
        bar(x1 - x0 + T, T, (x0 + x1) / 2, z0); bar(x1 - x0 + T, T, (x0 + x1) / 2, z1);
        bar(T, z1 - z0, x0, (z0 + z1) / 2); bar(T, z1 - z0, x1, (z0 + z1) / 2);
      };
      const hM = holder(ulamM), hT = holder(ulamT), hR = holder(ulamR);
      frame(hM, 1.5, 12.5, -35, 35, mH);
      for (const sg of [-1, 1]) frame(hM, 1.5, 12.5, 36.1 * sg, 49.6 * sg, mW);
      frame(hT, 1.5, 12.5, -34.4, 34.4, mH);
      for (const sg of [-1, 1]) frame(hT, 1.5, 12.5, 35.6 * sg, 45 * sg, mW);
      frame(hR, 1.5, 12.5, -45, 45, mH);
      const topL = new Group();
      topL.visible = false;
      g.add(topL);
      ctx2.layers.ulamTopMarks = topL;
      ctx2.shared.__ulamTopMarks = (v) => { for (const h of holders) h.visible = !!v; topL.visible = !!v; };
      ctx2.labels.push(
        { text: "חלל האולם — שבעים אמה", x: 7, y: Y + 4, z: 0, size: 4.4, layers: ["ulamMishnah", "ulamTopMarks"] },
        { text: "בית החליפות", x: 7, y: Y + 4, z: -42.8, size: 3, layers: ["ulamMishnah", "ulamTopMarks"] },
        { text: "בית החליפות", x: 7, y: Y + 4, z: 42.8, size: 3, layers: ["ulamMishnah", "ulamTopMarks"] },
        { text: "חלל האולם — שבעים אמה", x: 7, y: Y + 4, z: 0, size: 4.4, layers: ["ulamTiferet", "ulamTopMarks"] },
        { text: "בית החליפות — חדר (תפארת ישראל)", x: 7, y: Y + 4, z: -40.3, size: 2.6, layers: ["ulamTiferet", "ulamTopMarks"] },
        { text: "בית החליפות — חדר (תפארת ישראל)", x: 7, y: Y + 4, z: 40.3, size: 2.6, layers: ["ulamTiferet", "ulamTopMarks"] },
        { text: "חלל האולם — תשעים אמה (רמב״ם)", x: 7, y: Y + 4, z: 0, size: 4.4, layers: ["ulamRambam", "ulamTopMarks"] }
      );
    }
    ctx2.labels.push({ text: "בית החליפות", x: 7, y: F + 24, z: -42.5, size: 1.6, layer: "ulamMishnah" }, { text: "בית החליפות", x: 7, y: F + 24, z: 42.5, size: 1.6, layer: "ulamMishnah" });
    const ulamCap = H2.box(g, 11.7, 1.53, 102.4, M2.gold, 6.65, 110.5, 0);   // 1.9.5: 1.53 - its top a hair over the tops of the wings' blocks (112), which showed through it in patches
    // 1.8.0: "פתח את האולם" opens the top too (the gold cap and the parapets), so the three readings of the width are seen from above
    ctx2.ulamOpenCut.push(ulamCap);   // (1.9.5: the ulam's parapets are pieces of the roof's ring, below; they hide with this list too)
    // 1.9.1 (the user: "צורת הבנין — כציור"): THE BUILDING'S SHAPE - two readings (ctx2.shared.houseShape, the opinions table):
    //  "rambam" (the default): the Rambam's Commentary on Middot 4:7 (book 573, line 59) "והיה כולו ר"ל כל ההיכל מאה על מאה היו מטין הבנין מעט
    //    לצד מערב וכשימשך לצד המזרח מתרחב כדמות האריה", drawn as a trapezoid in his autograph (Kafih); Beit HaBechirah 4:5 (337, 66) "מן הצפון
    //    לדרום מאה אמה. עבי כתל האולם חמש אמות. ומכתל אולם עד כתל הקדש עשר אמות", and 4:9 (337, 70) "ויציעים היו מקיפין לבית כלו מסביב חוץ
    //    לכתל המסבה" - so the ulam's wall (5) runs along the whole house on the north and the south, ten amot out from the cells' outer wall,
    //    and the galleries stand in that space (his drawing of the house, Middot 4:2). The west, after Beit HaBechirah 4:4 (the length 100 ends
    //    with the cells' wall), has no such wall: the galleries pass round it outside. The narrowing: 100 at the ulam, 94 at the west (the
    //    inner faces 45 -> 42 from the axis) - "מעט", a model choice (his drawing narrows more, as a sketch). The walls rise with the ulam to
    //    its top (y 112, a parapet over it); the space between them and the house is open to the sky (model choice).
    //    And the bands, 4:9: "וכן סביב לכתלי האולם מלמטה עד למעלה כך היו אמה אחת חלק ורבד שלש אמות. ואמה חלק ורבד שלש אמות עד למעלה. ונמצאו
    //    הרבדין מקפין לכתלים. רחב כל רבד שלש אמות עד למעלה. ובין כל רבד ורבד אמה. ורבד העליון היה רחבו ארבע אמות" - read by height (the
    //    user: "רוחב היינו הגובה"): from the house's floor (22) an amah plain and a band of 3, and so up; the top band 4 (108..112), so the
    //    plain under it is 2 (the count does not close - a model choice); each band stands out an amah (model choice), on the outer faces of
    //    the long walls and their ends. The ulam's front keeps its own (the model's) dress.
    //  "mishnah": as the model was until 1.9.0 - the house 70 wide behind the ulam's 100 (Middot 4:7 "וההיכל צר מאחוריו ורחב מלפניו").
    {
      const shellG = new Group();
      shellG.name = "house-shell-rambam";
      g.add(shellG);
      const Y0 = AZ, YT = 112, XE = 1.5, XW = -82.5, NE = 45, NW = 42, T5 = 5;
      const L = Math.hypot(XE - XW, NE - NW), ang = Math.asin((NE - NW) / L);
      const parts = [], southBands = [];
      // 1.9.5: the shell's parapets, one group a reading (the reading of the parapet shows its own: applyTop, below)
      const shellParTK = new Group(), shellParRY = new Group();
      shellG.add(shellParTK); shellG.add(shellParRY);
      shellParRY.visible = false;
      ctx2.__shellPar = { tk: shellParTK, ry: shellParRY };
      const slab = (s, w, h, off, y, mat) => {   // a slab along the slanted line, its centre `off` out from the wall's inner face
        const m = H2.box(shellG, L, h, w, mat || M2.marble, (XE + XW) / 2, y, s * ((NE + NW) / 2 + off));
        m.rotation.y = s < 0 ? ang : -ang;   // north: the west end nearer the axis (z grows westward); south mirrored
        parts.push([m, s]);
        if (ctx2.herodAdd && !mat) ctx2.herodAdd(m);
        if (s > 0) cut.push(m);
        else (ctx2.shellNorth = ctx2.shellNorth || []).push(m);   // 1.9.1: the north wall - the mesibah's pill takes it off with its own wall
        return m;
      };
      for (const s of [-1, 1]) {
        slab(s, T5, YT - Y0, T5 / 2, Y0);                          // the wall, 5 thick
        // its parapet. 1.9.5: on the top band's edge - the line of the parapets of the ulam's ends (until 1.9.4 on the wall's own edge, an
        // amah inside that line, three amot in both readings and without the spikes): three amot and the spikes, or four amot (Middot 4:6)
        for (const [hh, grp] of [[3, shellParTK], [4, shellParRY]]) {
          const pm = H2.box(grp, L, hh, 0.9, M2.marble, (XE + XW) / 2, YT, s * ((NE + NW) / 2 + T5 + 0.6));
          pm.rotation.y = s < 0 ? ang : -ang;
          parts.push([pm, s]);
          if (s > 0) cut.push(pm);
          else (ctx2.shellNorth = ctx2.shellNorth || []).push(pm);
        }
        {
          const sg0 = new ConeGeometry(0.12, 1, 6);
          sg0.translate(0, 0.5, 0);
          const sm = instMesh(shellParTK, sg0, M2.gold, spikeMats([{ x1: XW + 1, z1: s * (NW + T5 + 0.6), x2: XE - 1, z2: s * (NE + T5 + 0.6), y: YT + 3 }]), false);
          parts.push([sm, s]);
          if (s > 0) cut.push(sm);
          else (ctx2.shellNorth = ctx2.shellNorth || []).push(sm);
        }
        // the bands (4:9), on the outer face: 1 plain + 3, ..., the top band 4
        const bands = [];
        for (let y = F + 1; y + 3 <= YT - 4 - 1; y += 4) bands.push([y, 3]);
        bands.push([YT - 4, 4]);
        // 1.9.2 (the loading and the rotation were slower since 1.9.1): the bands of a side in one group, instanced - 4 draws a side
        // instead of 42; the group's pieces go to the side's list (the south to the cutaway, the north to the mesibah's pill)
        const bandG = new Group();
        shellG.add(bandG);
        for (const [by, bh] of bands) {
          const m = H2.box(bandG, L, bh, 1, M2.stoneSmooth, (XE + XW) / 2, by, s * ((NE + NW) / 2 + T5 + 0.5));
          m.rotation.y = s < 0 ? ang : -ang;
        }
        // the wall's west end: the bands turn round it (an end face 5 wide)
        for (const [by, bh] of bands) H2.box(bandG, 1, bh, T5 + 1, M2.stoneSmooth, XW - 0.5, by, s * (NW + T5 / 2 + 0.5));
        H2.instancify(bandG, 1);
        for (const m of bandG.children) { if (s > 0) { cut.push(m); southBands.push(m); } else (ctx2.shellNorth = ctx2.shellNorth || []).push(m); }
      }
      // SHELL_ROOF_503 (הערות יוני 12.2026, ב2 25: ״בדעת הרמב״ם שהבית היה מאה על מאה... נראה לי שהוא לא נכון, ברר את זה ותקן״; לשאלה - ״ב״: הכותל והרווח
      // מקורים, כהמשך של האולם): הרמב״ם בית הבחירה ד, ג (337:64): ״ההיכל שבנו בני גולה היה מאה אמה על מאה אמה על רום מאה״; ד, ה (337:66): ״מן הצפון לדרום
      // מאה אמה. עבי כתל האולם חמש אמות. ומכתל אולם עד כתל הקדש עשר אמות... הרי מאה אמה״. עד עכשיו הרווח שבין כותל האולם ובין כותל הבית היה פתוח
      // לשמים, והבניין נראה כשני כתלים לצד בית של שבעים; עכשיו הרווח מקורה בגובה ראש האולם, והבניין גוש אחד של מאה. עובי התקרה - בחירת מודל
      {
        const HW = 35, RT = 1.5;   // פני הבית מבחוץ (כותל התאים); ועובי הגג
        for (const s of [-1, 1]) {
          const sh = new Shape();
          sh.moveTo(XE, s * HW); sh.lineTo(XW, s * HW); sh.lineTo(XW, s * NW); sh.lineTo(XE, s * NE); sh.lineTo(XE, s * HW);
          const geo = new ExtrudeGeometry(sh, { depth: RT, bevelEnabled: false });
          geo.rotateX(Math.PI / 2);   // y של הצורה -> z של המודל; וההבלטה -> למטה (y -RT..0)
          const m = new Mesh(geo, M2.marble);
          m.position.y = YT;
          m.castShadow = m.receiveShadow = true;
          shellG.add(m);
          if (s > 0) cut.push(m); else (ctx2.shellNorth = ctx2.shellNorth || []).push(m);
        }
      }
      ctx2.labels.push(
        { text: "הרווח שבין כותל האולם לבית — מקורה בגובה האולם (בחירת מודל)", x: -40, y: YT + 3, z: -40, size: 1.5, layer: "houseShellRambam" },
        { text: "כותל האולם — ״עבי כתל האולם חמש אמות״ (רמב״ם בית הבחירה ד, ה)", x: -30, y: YT + 4, z: -(NE + 2.5), size: 1.7, layer: "houseShellRambam" },
        { text: "הרובדים — ״אמה אחת חלק ורבד שלש אמות״ (רמב״ם ד, ט)", x: -10, y: F + 30, z: -(NE + T5 + 1.6), size: 1.4, layer: "houseShellRambam" },
        { text: "״מטין הבנין מעט לצד מערב״ — מאה במזרח, תשעים וארבע במערב (פירוש המשניות ד, ז)", x: -78, y: YT + 4, z: 0, size: 1.6, layer: "houseShellRambam" }
      );
      ctx2.layers.houseShellRambam = shellG;
      ctx2.shared.houseShape = {
        mode: "mishnah",
        set(m) { this.mode = m === "rambam" ? "rambam" : "mishnah"; shellG.visible = this.mode === "rambam"; return this.mode; }
      };
      ctx2.shared.houseShape.set("mishnah");   // 1.9.3 (the user, 21:00: "להפוך את ברירת המחדל"): the Mishnah's shape by default - the wickets of Beit HaChalifot are seen
      // 1.9.3 (the user: "מתג במאה שמראה את הפשפש"): in the Rambam's shape his south wall hides the south wicket - the feature
      // shellSouth takes it off for a place's 15 s (as shellNorth, below) and gives back what was shown before
      {
        const sp = parts.filter((p) => p[1] > 0).map((p) => p[0]).concat(southBands);
        let sOff = false, was = null;
        ctx2.shared.features = ctx2.shared.features || {};
        ctx2.shared.features.shellSouth = { key: "shellSouth", isOn: () => sOff,
          on: () => { if (sOff) return; sOff = true; was = sp.map((m) => m.visible); for (const m of sp) m.visible = false; },
          off: () => { if (!sOff) return; sOff = false; sp.forEach((m, i) => { m.visible = was ? was[i] : true; }); was = null; } };
      }
      // 1.9.1 (the user, on the place of Beit HaMoked's gate: "גם זו תקלה"): the Rambam's north wall stands between the court's north strip and
      // the house, so a view of a door in the north row (from the court's side) needs it off for a while - the feature shellNorth (a place's 15 s)
      ctx2.shared.features = ctx2.shared.features || {};
      let nOff = false;
      ctx2.shared.features.shellNorth = { key: "shellNorth", isOn: () => nOff,
        on: () => { nOff = true; for (const m of ctx2.shellNorth || []) m.visible = false; },
        off: () => { nOff = false; for (const m of ctx2.shellNorth || []) m.visible = true; } };
    }
    // ===== 1.4.0 (the user, "להוסיף הכל"): THE 38 CELLS, THE MESIBAH, THE UPPER STOREY AND ITS LULIN (Middot 4:3-5, 4:7; Rambam 4:10-13).
    // Until 1.3.0 the house's long sides were solid blocks 25 thick with the cells drawn on them. Now, per side (north s = -1, south s = +1),
    // from the room outward: the house's wall 6 (z 10..16) - it recedes one amah per storey, so the cell is 5, 6 and 7 wide (4:4 "התחתונה
    // חמש ורובד שש, האמצעית שש ורובד שבע, והעליונה שבע"); the cell (16..21); the cells' wall 5 (21..26); the mesibah 3 (26..29; in the south
    // "בית הורדת המים", 4:7); its wall (29..35). Three storeys (model choice: 14 amot each, 22..36..50..64, the roof of the cells at 64 - the
    // Mishnah gives the storeys no height), 15 cells a side and 8 in the west (3 + 3 + 2, 4:3), the partitions 0.5 (model choice); each cell has
    // three doors - to the right, to the left and to the one above it (4:3) - drawn as dark openings. The mesibah climbs along the north from
    // the north-east corner to the cells' roof at the north-west (4:5 "הלך על גבי כל פני הצפון עד שהוא מגיע למערב"), then one walks on the
    // roofs round the west and along the south to the door of the upper storey, which opens to the south (4:5); the pill "פתח את המסבה"
    // takes the mesibah's outer wall off. The upper storey (67..107) is hollow: the ceiling layers of the house (62..67: כיור, בית דלפה,
    // תקרה, מעזיבה), its floor with the three lulin over the Holy of Holies (4:5 "ולולין היו פתוחין בעליה לבית קדש הקדשים") and the row of
    // ראשי פספסין between its kodesh part and its devir part. The south pieces are in the cutaway ("פתח את ההיכל").
    // ===== 1.9.0 (the user: "איורי התאים חובה כל השיטות"): THE CELLS BY READINGS. Until 1.8.2 fifteen cells a storey were drawn on each
    // side; Middot 4:3 "שבצפון ושבדרום, חמשה על גבי חמשה, וחמשה על גביהם. ושבמערב, שלשה על גבי שלשה, ושנים על גביהם" (Rambam 4:10) -
    // five a storey in the north and the south, three, three and two in the west. Per side, outward from the house's inner face (|z| 10;
    // x -65.5 in the west): the house's wall, the cell, the cell's outer wall - seventeen amot (4:7 "כתל התא חמש, והתא שש, כתל ההיכל שש");
    // then, in the north, the mesibah 3 (27..30) and its wall 5 (30..35), in the south "בית הורדת המים" and its wall (1.9.0: they were
    // 26..29 and 29..35). How the cells widen 5, 6, 7 (4:4 "התחתונה, חמש, ורבד שש. והאמצעית, שש, ורבד שבע. והעליונה, שבע") - eight
    // readings, ctx2.shared.cellsReading (the opinions table "צורת התאים"); each reading is its own Group (ctx2.layers.cells_<key>), built
    // when it is first chosen; its south part goes into the cutaway; its labels stand at the section (x -37.4) and follow its layer:
    //   rashi    - Rashi and the R"Sh (TYT 4:4; R. Shemaya, the Rosh): the house's wall 6, 5, 4, the cells 5, 6, 7; the 17th amah in the outer
    //              wall (6) - model choice
    //   ri       - Ri in Tosafot (Yoma 52a, Bava Batra 61a; the Yad Ramah): the wall 7, 6, 5; the Mishnah (4:7) measures the middle storey
    //   riB      - Ri, "אי נמי": half an amah from every wall, the partitions too - the wall 6.5, 6, 5.5, the outer wall 5.5, 5, 4.5, square cells
    //   riC      - Ri, "עוד": the lower cell 6 in the Second Temple; CELLS_RIC_S2 (fix-s2, 23.11.2026 - the user's decision 196 א): the storeys
    //              above as the Har HaMoriah on the Rambam, Beit HaBechirah 4:9 (5474:203): "היו כל התאים התחתון והתיכון והעליון הכל חללו
    //              ששה אמות, וכן עובי כותל ההיכל היה שוה בעובי בכל גובה הכותל, היה עב ששה אמות" - the cells 6, 6, 6, the house's wall 6 all its
    //              height, the cell's outer wall 5: 17 on every storey, as Middot 4:7 (until now 6, 7, 8 and the wall 6, 5, 4 - not stated)
    //   rybm     - R. Yitzchak bar Mordechai: the ledges in the cell's outer wall - its top course 6, then 7, standing out one amah, then two
    //   habachur - R. Yitzchak HaBachur: no ledge in the house's wall; the beams from partition to partition in recesses of half an amah on
    //              each face; the cells 6 wide on every storey, their length 5, 6, 7
    //   rid      - Tosafot RID (Bava Batra 61a, Kovetz Shitot Kamai): the house's wall 6 and, in the lower cell, a wall of one amah against it up
    //              to the ceiling, for the beams; the wall 5 from the middle ceiling up
    //   raavad   - the Raavad (Hasagot 4:9): the cell 5 only opposite the otem (6 amot, 16..22 - the lower storey stands there, as the TYT reads
    //              him, 4:3), then 6; the house's wall 7, then 6; the common otem block gives way to the cells there
    // The cells' centres along the wall are the same in every reading (five in the 67 amot from the house's front wall, x -4.5, to the line
    // of the west wall, -71.5, partitions of 2 - model choice; in the west three in z -22..22, two on the top storey).
    await tm_yield();   // LOAD_SLICE_R10
    const cellsG = new Group();
    g.add(cellsG);
    const cutS = [];   // the south side's common pieces (into the cutaway)
    const outerWalls = [];   // the house's outer faces (the Herod material swap below)
    const wallBox = (w, h, d, x, y, z, s, keep) => { const m = H2.box(cellsG, w, h, d, M2.marble, x, y, z); if (s > 0 && !keep) cutS.push(m); return m; };
    const dark = new MeshStandardMaterial({ color: 0x15110b, roughness: 1 });
    const seamM = M2.marble.clone();   // XTRA_AMAH_502: הקו בין כותל התא לאמה הנוספת - השיש עצמו, כהה (שחור נראה כפתח, ובלילה גם אפור רגיל)
    seamM.color.multiplyScalar(0.45);
    const unitBox = new BoxGeometry(1, 1, 1);
    // CELLS_LOW_502 (יוני, 10.12.2026: ״תאים מול האוטם״; 111 (6)): the lower storey of the cells stands opposite the otem - six amot, from
    // the court's floor to the heichal's (the Raavad, Hasagot 4:9; the Tosafot Yom Tov on Middot 4:3 for the Rambam and the R"B; the
    // Tiferet Yisrael; Maasei LaMelech 4:11) - the middle storey level with the heichal, with its door and the pishpesh; the roof stays (52):
    // (5.0.2: no more ctx2.shared.cellsLower - the storeys' heights are of ctx2.shared.cellsHeights, below: "tyt" 16..22..28..34 opposite the
    // otem, "yr" - the Yad Ramah, Bava Batra 61a: "ביציע התחתונה ששוה קרקעה לקרקע ההיכל" - 22..27..32..37 from the heichal's floor; in
    // R. Shemaya's reading of the otem - a threshold, none under the house - always "yr")
    // CELLS_SPLIT_502 (יוני, 10.12.2026, 160 א–ג, 163 א, 182, 188): the readings' breadths only (hw - the house's wall, cw - the cell, ow - the
    // cell's outer wall; three storeys). The storeys' heights are of the heights row (HT_ST below), the same for every reading; the west and
    // the north / south are chosen apart (W_KEYS, N_KEYS): the west band is built of the west reading, the north and south rows of theirs
    // (the corners: x of the west reading, z of the north / south one). "rambam" - his own drawing, the whole house (rambamCells)
    const CELLS_R = {
      // XTRA_AMAH_502 (יוני, 211/224: ״רק לעבות את הקיר מבלי לגעת בו? (כאילו קיר שאין מאחוריו כלום)״): כותל התא חמש, כלשון המשנה, ומאחוריו
      // עוד אמה של כותל מלא שאינה שייכת לשום תא (xtra), קו דק ביניהם - בחירת מודל; כך כל צד עשרים וחמש, והמסבה במקומה
      rashi: { hw: [6, 5, 4], cw: [5, 6, 7], ow: [6, 6, 6], xtra: 1 },
      ri: { hw: [7, 6, 5], cw: [5, 6, 7], ow: [5, 5, 5] },
      riB: { hw: [6.5, 6, 5.5], cw: [5, 6, 7], ow: [5.5, 5, 4.5], len: [5, 6, 7] },
      riC: { hw: [6, 6, 6], cw: [6, 6, 6], ow: [5, 5, 5] },   // CELLS_RIC_S2 (the user's decision 196 א): the Har HaMoriah; 5.0.2: in the west one with habachur (160 א 4)
      rybm: { hw: [6, 6, 6], cw: [5, 6, 7], ow: [5, 5, 5], shift: true },
      habachur: { hw: [6, 6, 6], cw: [6, 6, 6], ow: [5, 5, 5], len: [5, 6, 7], along: true },
      rid: { hw: [6, 6, 5], cw: [6, 6, 7], ow: [5, 5, 5], pil: true },
      raavad: { hw: [7, 6, 6], cw: [5, 6, 6], ow: [5, 5, 5] },
      rambam: { rambam: true }   // 1.9.1: his own drawings (rambamCells below); 5.0.2 (188): in the menu again
    };
    const W_KEYS = ["ri", "rybm", "riB", "habachur", "rid", "rambam"], N_KEYS = ["ri", "rashi", "rid", "rambam"];
    // the storeys (the floors of the three and the roof's top): "tyt" - the Raavad, and the Tosafot Yom Tov for the Rambam and the R"B (Middot
    // 4:4, 948:161: "היתה בגובה ו' אמות ומסתמא מדה וקצב אחת לשלשת הדיוטאוות"), six each from the court's floor, the lower opposite the otem;
    // "yr" - the Yad Ramah (7576:668: "שכשעלה כותל ההיכל חמש אמות שהוא שיעור קומת התא"; "ביציע התחתונה ששוה קרקעה לקרקע ההיכל") and Rashi
    // (I Kings 6:6, 3673:220: "קומת התא חמש אמות"), five each from the heichal's floor. In R. Shemaya's otem (none under the house) - "yr"
    const HT_ST = { tyt: [16, 22, 28, 34], yr: [22, 27, 32, 37] };
    // the Rambam's (176, 182): "tyt" - the Tosafot Yom Tov, as above; "ml" - the Maasei LaMelech's first (4:11, 4304:339): the cells within
    // the house's wall from the depth ("הי' התא שבכותל היכל בעומק הקרקע"; 4:11 "ואח"כ בנו הכותל בקרקע חלול בגובה ה' אמות דכשעלה אמה אחת"),
    // 17..32, the rest on the otem's floor, five each to fifteen ("שאר התאים דלא הי' גובהם רק ט"ו אמות... נבנו על קרקע האוטם שוה לקרקע
    // היכל"), 22..37; in the west the house's wall holds two cells only ("אבל התאים שבכותל מערבי לא הי' רק שניים זה ע"ג זה"); "ml2" - his
    // second ("והנה אי נאמר שגם בשאר התאים בדיוטא תחתונה היו נגד האוטם בעומק הקרקע"), all 17..32. h - the strip in the house's wall, o - the others
    const HT_RM = { tyt: { h: [16, 22, 28, 34], o: [16, 22, 28, 34] }, ml: { h: [17, 22, 27, 32], o: [22, 27, 32, 37], ml: true }, ml2: { h: [17, 22, 27, 32], o: [17, 22, 27, 32], ml: true }, yr: { h: [22, 27, 32, 37], o: [22, 27, 32, 37] } };
    const HTS = { mode: "tyt", rmode: "tyt" };
    const shemayaOn = () => !!(ctx2.shared.otem && ctx2.shared.otem.mode === "shemaya");
    const htKey = () => (shemayaOn() ? "yr" : HTS.mode);             // the other readings' heights now
    const rmKey = () => (shemayaOn() ? "yr" : HTS.rmode);            // the Rambam's
    const ST_NOW = () => HT_ST[htKey()];
    // the labels of each reading, at the section (text, y, z); tools/rows_190.py maps them to the reading's card
    // HOLLOW_WALL_603 (יוני, 14.12.2026: ״אני פשוט רוצה שתכתוב שם תוית כותל חלול - מעל כותל ממש - במדויק״): בשורות הרמב״ם - ״כותל חלול״ מעל כותל ההיכל
    const CELLS_LBL = {"rashi": [["צורת התאים — רש״י והר״ש", 63.6, -22.5], ["קומה תחתונה", 29.0, -40], ["כותל ההיכל 6", 31.6, -13.0], ["התא 5", 29.0, -18.5], ["כותל התא 5 ועוד אמה", 26.4, -24.0], ["קומה אמצעית", 43.0, -40], ["כותל ההיכל 5", 45.6, -12.5], ["התא 6", 43.0, -18.0], ["כותל התא 5 ועוד אמה", 40.4, -24.0], ["קומה עליונה", 57.0, -40], ["כותל ההיכל 4", 59.6, -12.0], ["התא 7", 57.0, -17.5], ["כותל התא 5 ועוד אמה", 54.4, -24.0], ["המסבה 3", 60, -28.5], ["כותל המסבה 5", 30, -32.5]], "ri": [["צורת התאים — ר״י בתוספות, היד רמ״ה והראב״ד", 63.6, -22.5], ["קומה תחתונה", 29.0, -40], ["כותל ההיכל 7", 31.6, -13.5], ["התא 5", 29.0, -19.5], ["כותל התא 5", 26.4, -24.5], ["קומה אמצעית", 43.0, -40], ["כותל ההיכל 6", 45.6, -13.0], ["התא 6", 43.0, -19.0], ["כותל התא 5", 40.4, -24.5], ["קומה עליונה", 57.0, -40], ["כותל ההיכל 5", 59.6, -12.5], ["התא 7", 57.0, -18.5], ["כותל התא 5", 54.4, -24.5], ["המסבה 3", 60, -28.5], ["כותל המסבה 5", 30, -32.5]], "riB": [["צורת התאים — ר״י, פירוש שני", 63.6, -22.5], ["קומה תחתונה", 29.0, -40], ["כותל ההיכל 6½", 31.6, -13.25], ["התא 5 על 5", 29.0, -19.0], ["כותל התא 5½", 26.4, -24.25], ["קומה אמצעית", 43.0, -40], ["כותל ההיכל 6", 45.6, -13.0], ["התא 6 על 6", 43.0, -19.0], ["כותל התא 5", 40.4, -24.5], ["קומה עליונה", 57.0, -40], ["כותל ההיכל 5½", 59.6, -12.75], ["התא 7 על 7", 57.0, -19.0], ["כותל התא 4½", 54.4, -24.75], ["המסבה 3", 60, -28.5], ["כותל המסבה 5", 30, -32.5]], "riC": [["צורת התאים — ר״י, פירוש שלישי", 63.6, -22.5], ["קומה תחתונה", 29.0, -40], ["כותל ההיכל 6", 31.6, -13.0], ["התא 6", 29.0, -19.0], ["כותל התא 5", 26.4, -24.5], ["קומה אמצעית", 43.0, -40], ["כותל ההיכל 6", 45.6, -13.0], ["התא 6", 43.0, -19.0], ["כותל התא 5", 40.4, -24.5], ["קומה עליונה", 57.0, -40], ["כותל ההיכל 6", 59.6, -13.0], ["התא 6", 57.0, -19.0], ["כותל התא 5", 54.4, -24.5], ["המסבה 3", 60, -28.5], ["כותל המסבה 5", 30, -32.5]], "rybm": [["צורת התאים — ר׳ יצחק בר מרדכי", 63.6, -22.5], ["קומה תחתונה", 29.0, -40], ["כותל ההיכל 6", 31.6, -13.0], ["התא 5", 29.0, -18.5], ["כותל התא 5", 26.4, -23.5], ["קומה אמצעית", 43.0, -40], ["כותל ההיכל 6", 45.6, -13.0], ["התא 6", 43.0, -19.0], ["כותל התא 5", 40.4, -24.5], ["קומה עליונה", 57.0, -40], ["כותל ההיכל 6", 59.6, -13.0], ["התא 7", 57.0, -19.5], ["כותל התא 5", 54.4, -25.5], ["השורה העליונה — 6", 34.5, -24], ["השורה העליונה — 7", 48.5, -25.5], ["המסבה 3", 60, -28.5], ["כותל המסבה 5", 30, -32.5]], "habachur": [["צורת התאים — ר׳ יצחק הבחור", 63.6, -22.5], ["קומה תחתונה", 29.0, -40], ["כותל ההיכל 6", 31.6, -13.0], ["התא 6, אורכו 5", 29.0, -19.0], ["כותל התא 5", 26.4, -24.5], ["קומה אמצעית", 43.0, -40], ["כותל ההיכל 6", 45.6, -13.0], ["התא 6, אורכו 6", 43.0, -19.0], ["כותל התא 5", 40.4, -24.5], ["קומה עליונה", 57.0, -40], ["כותל ההיכל 6", 59.6, -13.0], ["התא 6, אורכו 7", 57.0, -19.0], ["כותל התא 5", 54.4, -24.5], ["המסבה 3", 60, -28.5], ["כותל המסבה 5", 30, -32.5]], "rid": [["צורת התאים — תוספות רי״ד", 63.6, -22.5], ["קומה תחתונה", 29.0, -40], ["כותל ההיכל 6", 31.6, -13.0], ["כותל של אמה", 24.5, -16.5], ["התא 5", 29.0, -19.5], ["כותל התא 5", 26.4, -24.5], ["קומה אמצעית", 43.0, -40], ["כותל ההיכל 6", 45.6, -13.0], ["התא 6", 43.0, -19.0], ["כותל התא 5", 40.4, -24.5], ["קומה עליונה", 57.0, -40], ["כותל ההיכל 5", 59.6, -12.5], ["התא 7", 57.0, -18.5], ["כותל התא 5", 54.4, -24.5], ["המסבה 3", 60, -28.5], ["כותל המסבה 5", 30, -32.5]], "rambam": [["צורת התאים — הרמב״ם, כציורו", 65.5, -22.5], ["קומה תחתונה", 29.0, -47], ["קומה אמצעית", 43.0, -47], ["קומה עליונה", 57.0, -47], ["תא — כותל ההיכל 6: הכותל חלול, והתא בתוכו", 33.5, -13.0], ["כותל חלול", 62.0, -13.0], ["תא — התא 6", 30.5, -19.0], ["תא — כותל התא 5", 27.5, -24.5], ["תא — המסבה 3", 24.5, -28.5], ["תא — כותל המסבה 5", 33.5, -32.5], ["יציע חמש", 25.0, -37.5], ["רובד שש", 36.9, -38.0], ["יציע שש", 40.0, -38.0], ["רובד שבע", 50.9, -38.5], ["יציע שבע", 54.0, -38.5]], "raavad": [["צורת התאים — הרמב״ם (כדברי הראב״ד והתוי״ט)", 63.6, -22.5], ["כנגד האוטם", 19.0, -40], ["כותל ההיכל 7", 21.6, -13.5], ["התא 5", 19.0, -19.5], ["כותל התא 5", 16.4, -24.5], ["קומה אמצעית", 32.5, -40], ["כותל ההיכל 6", 35.1, -13.0], ["התא 6", 32.5, -19.0], ["כותל התא 5", 29.9, -24.5], ["קומה עליונה", 53.5, -40], ["כותל ההיכל 6", 56.1, -13.0], ["התא 6", 53.5, -19.0], ["כותל התא 5", 50.9, -24.5], ["המסבה 3", 60, -28.5], ["כותל המסבה 5", 30, -32.5]]};
    // HEI_WINDOWS_488 (the user, 8.12.2026 17:50, of a forwarded report: "475. בהחלט להוסיף הכל"): the cells' storeys ten amot each (22..32..42..52;
    // fourteen until now - 22..36..50..64), so that their roofs stand under the heichal's forty and its windows over them - the Yachin on
    // Middot 4:24 (819:526): "גגי התאים העליונים היה למטה מהמ' אמה, כדי שלמעלה מגגי התאים העליונים יהיו חלונות ההיכל... אולם כותלי ההיכל
    // גופיה היו גבוהים הרבה מכל כותלי התאים ומכותלי המסיבה ובית הורדת המים. ושם היה חלונות ההיכל, וחלונות של ק"ק... ועל כל חלון היה כיפה
    // מוזהבת". The storeys' height - a model choice (the Mishnah gives none). The labels of the readings move down with them
    { const ry = (y) => (y <= 22 ? y : y <= 64 ? 22 + (y - 22) * 30 / 42 : y - 12); for (const k of Object.keys(CELLS_LBL)) for (const L of CELLS_LBL[k]) L[1] = Math.round(ry(L[1]) * 10) / 10; }
    const CELL_CX = [0, 1, 2, 3, 4].map((i) => -4.5 - 13.4 * (i + 0.5));   // -11.2, -24.6, -38, -51.4, -64.8
    const CELL_WZ = { 3: [-44 / 3, 0, 44 / 3], 2: [-11, 11] };              // the west cells' centres (z)
    const CUT_X = -38;   // the section through the middle cell
    ctx2.layers = ctx2.layers || {};
    // the readings' labels show only in their section (the navigation box's "חתך" on, east-west, at the middle cell): a layer whose
    // visibility is read from ctx2.shared.section (the label loop reads ctx.layers[...].visible every frame)
    {
      const secLayer = new Group();
      Object.defineProperty(secLayer, "visible", { get: () => { const S = ctx2.shared.section; return !!(S && S.on && S.axis === "x" && Math.abs(S.v - CUT_X) < 4); }, set: () => {} });
      ctx2.layers.cellsSection = secLayer;
      // CELLS_SPLIT_502: the west reading's section - across the house at z -3, through the west band (ctx2.shared.cellsReading.flyW)
      const secLayerW = new Group();
      Object.defineProperty(secLayerW, "visible", { get: () => { const S = ctx2.shared.section; return !!(S && S.on && S.axis === "z" && Math.abs(S.v + 3) < 4); }, set: () => {} });
      ctx2.layers.cellsSectionW = secLayerW;
    }
    // CELLS_CLEAN_211: while the cells' section shows, the labels that are not its own are put aside (names of far gates and chambers stood
    // among the numbers). By the sprite's MATERIAL, not its own visibility - the interface's label loop sets that every frame.
    if (Array.isArray(ctx2.animated)) {
      let lgc = null, last = false;
      ctx2.animated.push(() => {
        const CS = ctx2.layers.cellsSection, CW = ctx2.layers.cellsSectionW, onN = !!(CS && CS.visible), onW = !onN && !!(CW && CW.visible), on = onN || onW;
        if (!on && !last) return;
        if (!lgc) { try { lgc = ctx2.scene.getObjectByName("labels"); } catch (_) { lgc = null; } }
        if (!lgc) return;
        const keep = onN ? "cellsSection" : "cellsSectionW";
        for (const spr of lgc.children) {
          const L = spr.userData.layers, hide = on && !(L && L.indexOf(keep) >= 0);
          if (spr.material && spr.material.visible === hide) spr.material.visible = !hide;
        }
        last = on;
      });
    }
    // 1.9.1 (the user: "בלחיצת מתג המסיבה אמור להיפתח הקירוי שלה"): in the Rambam's reading the mesibah is the lowest cell of its strip (z 27..30,
    // x -82.5..-4.5; rambamCells below) - its place cuts the model by height above that storey (the section, axis "y", at 35.2, for 15 s)
    // and this layer marks it: an amber plate on its floor and its name, shown while that cut is on and the Rambam's reading is chosen
    await tm_yield();   // LOAD_SLICE_R10
    {
      const mp = new Group();
      Object.defineProperty(mp, "visible", { get: () => { const S = ctx2.shared.section, R = ctx2.shared.cellsReading; return !!(S && S.on && S.axis === "y" && S.v < 40 && (!R || R.mode === "rambam")); }, set: () => {} });
      const plate = new Mesh(new BoxGeometry(78, 0.08, 3), new MeshBasicMaterial({ color: 0xffb21a, transparent: true, opacity: 0.45, depthWrite: false }));
      plate.position.set(-43.5, F + 0.15, -28.5);
      plate.userData.noPick = true;
      mp.add(plate);
      g.add(mp);
      ctx2.layers.mesibahPlan = mp;
      ctx2.labels.push({ text: "המסבה — התא התחתון שברצועה זו (פירוש המשניות לרמב״ם)", x: -43.5, y: F + 6, z: -28.5, size: 1.6, layer: "mesibahPlan" });
    }
    // CELLS_LOW_502 / CELLS_SPLIT_502: the labels' heights follow the storeys of ctx2.shared.cellsHeights (and the Rambam's of his own row)
    // CELLS_SPLIT_502: the parts built, one for each west reading, north / south reading and heights ("w|n|h"; the Rambam's "rambam|rambam|r"
    // + his heights) - each built when first shown
    const cellParts = {};
    const partOf = (ck) => {
      if (cellParts[ck]) return cellParts[ck];
      const grp = new Group(), south = new Group();
      grp.visible = false;
      grp.add(south);
      cellsG.add(grp);
      return (cellParts[ck] = { grp, south, built: false });
    };
    // the labels: the north / south reading's at its section (x -38, "cellsSection"), the west reading's at the west section (z -3,
    // "cellsSectionW"; x for the breadth: -55.5 - |z|, no mesibah there); one set for each heights - the old lines (22..32..42..52) to its storeys
    const TITLE_N = { ri: "צורת התאים בצפון ובדרום — ר״י בתוספות, היד רמ״ה והראב״ד", rashi: "צורת התאים בצפון ובדרום — רש״י, הר״ש והרא״ש", rid: "צורת התאים בצפון ובדרום — תוספות רי״ד", rambam: "צורת התאים — הרמב״ם, כציורו" };
    const TITLE_W = { ri: "צורת התאים במערב — ר״י בתוספות, היד רמ״ה והראב״ד; וכן רש״י, הר״ש והרא״ש", rybm: "צורת התאים במערב — ר׳ יצחק בר מרדכי", riB: "צורת התאים במערב — ר״י, ״אי נמי״", habachur: "צורת התאים במערב — ר״י ״עוד״ ור׳ יצחק הבחור", rid: "צורת התאים במערב — תוספות רי״ד", rambam: "צורת התאים — הרמב״ם, כציורו" };
    const remapY = (y, st) => {
      if (y >= 52) return Math.round((st[3] + (y - 52)) * 10) / 10;
      const k = y < 32 ? 0 : y < 42 ? 1 : 2, f = (y - [22, 32, 42][k]) / 10;
      return Math.round((st[k] + f * (st[k + 1] - st[k])) * 10) / 10;
    };
    ctx2.layers = ctx2.layers || {};
    const CRm = () => ctx2.shared.cellsReading || { mode: "ri", ns: "ri" };
    for (const key of N_KEYS) ctx2.layers["cellsN_" + key] = { get visible() { return CRm().ns === key; } };
    for (const key of W_KEYS) ctx2.layers["cellsW_" + key] = { get visible() { return CRm().mode === key; } };
    for (const hk of Object.keys(HT_ST)) ctx2.layers["cellsHt_" + hk] = { get visible() { return CRm().mode !== "rambam" && htKey() === hk; } };
    for (const rk of Object.keys(HT_RM)) ctx2.layers["cellsHtR_" + rk] = { get visible() { return CRm().mode === "rambam" && rmKey() === rk; } };
    const pushSet = (key, side) => {
      const rows = CELLS_LBL[key] || [], rb = key === "rambam", hts = rb ? Object.keys(HT_RM) : Object.keys(HT_ST);
      for (const hk of hts) {
        let storey = -1;
        for (const [text0, y, z] of rows) {
          if (/^(קומה|כנגד האוטם)/.test(text0)) storey++;
          const title = text0.indexOf("צורת התאים") === 0, small = text0.indexOf("תא — ") === 0;
          if (side === "w" && (/מסבה/.test(text0) || (rb && !title))) continue;   // the west: no mesibah; the Rambam's west - his title only
          const text = title ? (side === "w" ? TITLE_W : TITLE_N)[key] : text0;
          const mH = /^כותל ההיכל (\S+)$/.exec(text), mO = /^כותל התא (\S+)$/.exec(text), mC = /^התא (\d+)/.exec(text);
          const hot = !rb && !!((mH && mH[1] !== "6") || (mO && mO[1] !== "5") || (mC && storey >= 0 && storey <= 2 && +mC[1] !== [5, 6, 7][storey]) || /^(כותל של אמה|השורה העליונה)|ועוד אמה$/.test(text));   // XTRA_AMAH_502
          const st = rb ? (Math.abs(z) < 16 && !/^קומה/.test(text) ? HT_RM[hk].h : HT_RM[hk].o) : HT_ST[hk];
          const yy = remapY(y, st);
          const rec = side === "w"
            ? { text, x: /^קומה/.test(text) ? -88 : -55.5 - Math.abs(z), y: yy, z: -1.4, layers: ["cellsW_" + key, "cellsSectionW", (rb ? "cellsHtR_" : "cellsHt_") + hk] }   // SECTION_W_502: החתך במערב ב־z ‎-1.9 (היה ‎-3), התוויות לפניו
            : { text, x: CUT_X + 0.6, y: yy, z, layers: ["cellsN_" + key, "cellsSection", (rb ? "cellsHtR_" : "cellsHt_") + hk] };
          rec.size = title ? 3.4 : small ? 2.3 : rb ? 3 : hot ? 3 : 2.4;   // 1.9.1: the Rambam's five strips, smaller
          if (hot) { rec.box = true; rec.rim = "#e0562f"; rec.onTop = true; }
          if (title) rec.onTop = true;   // CELLS_TITLE_TOP_502 (סריקת Fable, 10.12.2026): הכותרת נבלעה מאחורי הכותל החתוך - עתה היא מעל הכל
          ctx2.labels.push(rec);
        }
      }
    };
    for (const key of N_KEYS) pushSet(key, "n");
    for (const key of W_KEYS) pushSet(key, "w");
    // ===== 1.9.1 (the user: "איורי התאים כפי שהבאת מקאפח"; and before it "כך תעשה"): THE RAMBAM'S CELLS, by his own drawings in the
    // Commentary on the Mishnah (Middot 4:3, Kafih's edition from the autograph - the page images checked; the library's translation, book
    // 573 line 51): "כבר אמרנו בתמיד שתא נקראת ההרחקה שיש בין שתי הכתלים... תמצא בצפון חמשה הרחקות והם כותל מסבה ומסבה וכותל התא והתא
    // וכותל ההיכל וכמותם בדרום... כותל המסיבה וכותל התא וכותל ההיכל לא היה כותל סתום אלא שני כותלים וביניהם הרחקה"; Mishneh Torah, Beit
    // HaBechirah 4:10 "כל אלו המקומות הפנויים שבין הכתלים הם הנקראים תאים". Per side (north, south): six thin walls and five strips, each strip
    // one long cell a storey, three storeys (his drawing: three rows of five, the lowest row named כותל ההיכל, התא, כותל התא, המסבה, כותל
    // המסבה); in the west three strips (כותל התא, התא, כותל ההיכל), three and three, and on the top storey TWO cells, each half the band
    // (his drawing: the line between them over the middle of the middle strip). The thin walls one amah (model choice: no source gives their
    // thickness), so the strips are 4, 6, 3, 3 and 3 clear. The inner three strips run round the north, the west and the south (his drawing
    // of 4:2: nested bands); the corner squares are the west cells' (a partition closes each north / south cell there - model choice). The
    // mesibah: for him the lowest cell of its strip ("לקצת התאים היו שמות כגון שקרא השורה התחתונה מהם מסיבה ובית הורדת המים"), and the cell
    // with five doors stood "בדיוטא האמצעית של התאים והוא שהיה על גבי המסיבה" (Kafih) - so the staircase of the other readings is not drawn
    // here; how one went up in it, he does not explain. The doors: one in every thin wall between two cells, a storey (the cell's right and
    // left), and one in every floor (to the cell above), drawn as dark openings. THE YATZI'IM (Middot 4:4; the Commentary there: "הם
    // הגזוזטראות המקיפות להיכל מבחוץ... וכן היה מוקף כל ההיכל מבחוץ לכותל המסבה ג' גזוזטראות"; Mishneh Torah 4:9 "ויציעים היו מקיפין לבית
    // כלו מסביב חוץ לכתל המסבה... וכן היו השלש יציעים מקיפים לבית משלשה רוחותיו"): his drawing has the wall straight and the galleries
    // growing outward - the lowest 5, the middle 6, the top 7, each one amah beyond the one under it, a רובד (slab) of 6 and of 7 between
    // them (Kafih: "עד שאי אפשר לטפס בכותל"). Here round the north, the west and the south, their floors at the cells' storeys (22 on a
    // plinth like the otem, 36, 50), the slabs one amah thick, a railing on each edge, the top one open: model choices.
    const nonRambam = new Group();   // the common pieces the Rambam's reading replaces: the mesibah's staircase and the outer wall 30..35
    cellsG.add(nonRambam);
    ctx2.layers.nonRambamCells = nonRambam;
    const rambamCells = (P, boxXZ, inst, doors, doorsS, outer, PART, RH) => {
      // CELLS_SPLIT_502 (176, 182): the storeys by the Rambam's heights (HT_RM): SH - the strip within the house's wall (and its walls), SO -
      // the others; ML - the Maasei LaMelech's (in the west the house's wall holds two cells; the top storey's two over the outer strips)
      const SH = RH.h, SO = RH.o, ML = !!RH.ml, same = SH.every((v, i) => v === SO[i]);
      const yb = (S, k) => (k === 0 ? S[0] : S[k] - 1), yt = (S, k) => (k < 2 ? S[k + 1] - 1 : S[3]);
      const WALLS = [[0, 1], [5, 6], [12, 13], [16, 17], [20, 21], [24, 25]];   // offsets from the inner face (|z| 10; x -65.5 in the west)
      const STRIPS = [[1, 5], [6, 12], [13, 16], [17, 20], [21, 24]];             // the five cells; the inner three turn round the west
      const XE = -4.5, XWE = -82.5, IN = 10, XI = -65.5, DOOR_X = -31;          // the doors in the long walls: off the section at -38
      const SoS = (j) => (j === 0 ? SH : SO);                                    // a strip's storeys
      // a door from a strip of the others' storey k into the house's wall strip - where one of its storeys holds it (the ML: one storey down)
      const inH = (y0, y1) => [0, 1, 2].some((j) => y0 >= yb(SH, j) - 1e-6 && y1 <= (j < 2 ? SH[j + 1] - 1 : SH[3] - 1) + 1e-6);
      for (const s of [-1, 1]) {
        const Z = (a, b) => (s < 0 ? [-(IN + b), -(IN + a)] : [IN + a, IN + b]);
        const D = s > 0 ? doorsS : doors;
        for (let k = 0; k < 3; k++) {
          const top = k === 2;
          WALLS.forEach(([a, b], i) => {
            // the inner four walls reach the west leg's outer face; on the top storey (his drawing) the middle two stop at the house's west face
            let xw = i < 4 ? XI - b : XWE;
            if (top && !ML && (i === 1 || i === 2)) xw = XI - 1;
            const S = i === 0 ? SH : SO;
            // HOLLOW_WALL_603 (יוני, 14.12.2026: ״לא ניכר שהכתלים חלולים״; 31: ״תחפש אתה״): הרמב״ם (ד, י; 337:71): ״כל אלו המקומות הפנויים
            // שבין הכתלים הם הנקראים תאים״, ובמעשה למלך (ד, יא; 4304:339): ״ואח"כ בנו הכותל בקרקע חלול״, ״הי' התא שבכותל היכל בעומק הקרקע...
            // ונבנה שם חלול״ - שני פני כותל ההיכל (0..1 ו־5..6) באבן של הבית (עד עכשיו הפנימי בשיש והחיצון באבן המחיצות - ולא נראו ככותל
            // אחד), והתא שבתוכו בין שניהם; ותווית ״כותל ההיכל — חלול״
            const m = boxXZ(s, xw, XE, yb(S, k), yt(S, k), ...Z(a, b), i === 0 || i === 1 ? (M2.stone || undefined) : i === 5 ? undefined : PART);
            if (i === 5 && m) outer.push(m);
            if (i === 1 && k === 0 && SH[0] < SO[0]) boxXZ(s, xw, XE, SH[0], SO[0], ...Z(a, b), PART);   // ML: below the others' cells, beside the house wall's
            if (i > 1 && i < 5) inst(D, DOOR_X, SO[k] + 1.5, s * (IN + (a + b) / 2), 1.6, 3, b - a + 0.1);   // the door between two cells
            if (i === 1 && inH(SO[k], SO[k] + 3)) inst(D, DOOR_X, SO[k] + 1.5, s * (IN + (a + b) / 2), 1.6, 3, b - a + 0.1);
          });
          // the corner partitions: a north / south cell of an inner strip ends where the west cell begins (on the top storey of his drawing: at
          // the house's west face)
          STRIPS.slice(0, 3).forEach(([a, b], j) => { const xc = top && !ML ? XI - 1 : XI - a, S = SoS(j); boxXZ(s, xc, xc + 1, yb(S, k), yt(S, k), ...Z(a, b), PART); });
          boxXZ(s, XWE, XWE + 1, yb(SO, k), yt(SO, k), ...Z(17, 25), PART);   // the outer two strips' west end (they do not turn)
          boxXZ(s, XE - 1, XE, yb(SO, k), yt(SO, k), ...Z(17, 25), PART);     // and their east end (the house's front wall reaches |z| 27)
          if (k < 2) {
            STRIPS.forEach(([a, b], j) => inst(D, DOOR_X - 9, SoS(j)[k + 1] - 0.25, s * (IN + (a + b) / 2), 1.2, 0.6, Math.min(1.2, b - a - 0.4)));   // the door up
            if (same) boxXZ(s, XWE, XE, SO[k + 1] - 0.5, SO[k + 1], ...Z(0, 25));                                                                // the floor above
            else { boxXZ(s, XI, XE, SH[k + 1] - 0.5, SH[k + 1], ...Z(0, 6)); boxXZ(s, XWE, XE, SO[k + 1] - 0.5, SO[k + 1], ...Z(6, 25)); }
          }
        }
        if (same) boxXZ(s, XWE, XE, SO[3] - 1, SO[3] - 0.25, ...Z(0, 25));   // the cells' roof (under the walk)
        else {
          boxXZ(s, XWE, XE, SO[3] - 1, SO[3] - 0.25, ...Z(6, 25));
          boxXZ(s, XI, XE, SH[3] - 1, SO[3], ...Z(0, 6));                     // ML: the house's wall whole over its cells, to the others' roof
        }
      }
      // the west band (x -65.5 .. -82.5): the inner four walls' west legs
      if (!ML) {
        // his drawing: on the top storey two cells, the line between them at x -74
        for (let k = 0; k < 3; k++) {
          const y0 = yb(SO, k), y1 = yt(SO, k), top = k === 2;
          WALLS.slice(0, 4).forEach(([a, b], i) => {
            if (top && (i === 1 || i === 2)) return;
            const m = boxXZ(-1, XI - b, XI - a, y0, y1, -(IN + a), IN + a, i === 0 || i === 3 ? undefined : PART);
            if (i === 3 && m) outer.push(m);
            if (!top && (i === 1 || i === 2)) inst(doors, XI - (a + b) / 2, SO[k] + 1.5, 0, b - a + 0.1, 3, 1.6);
          });
          if (top) {
            boxXZ(-1, -74.5, -73.5, y0, y1, -(IN + 16), IN + 16, PART);
            inst(doors, -74, SO[k] + 1.5, 0, 1.1, 3, 1.6);
          } else STRIPS.slice(0, 3).forEach(([a, b]) => inst(doors, XI - (a + b) / 2, SO[k + 1] - 0.25, 7, Math.min(1.2, b - a - 0.4), 0.6, 1.2));
          if (k < 2) boxXZ(-1, XWE, XI, SO[k + 1] - 0.5, SO[k + 1], -IN, IN);
        }
        boxXZ(-1, XWE, XI, SO[3] - 1, SO[3] - 0.25, -IN, IN);
      } else {
        // the Maasei LaMelech (4:11): "אבל התאים שבכותל מערבי לא הי' רק שניים זה ע"ג זה אחד בדיוטא תחתונה בקרקע ואחד עלי' תוך כותל היכל";
        // "בעליונה שלא היו רק שניים א"כ עמדו אלו שניים על ב' התאים החיצונים" - the house's wall: two cells, then whole; the outer two strips three
        const hTop = yt(SH, 1);                                                      // the top of the house wall's second cell
        boxXZ(-1, XI - 1, XI, SH[0], hTop, -IN, IN);                                 // its inner face
        boxXZ(-1, XI - 6, XI - 5, SH[0], hTop, -(IN + 5), IN + 5, PART);             // between it and the cell
        boxXZ(-1, XI - 6, XI, hTop, SO[3], -(IN + 6), IN + 6);                       // whole above, to the roof
        boxXZ(-1, XI - 6, XI, SH[1] - 0.5, SH[1], -IN, IN);                           // its floor between the two
        inst(doors, XI - 3, SH[1] - 0.25, 7, 1.2, 0.6, 1.2);                          // the door up
        const m3 = boxXZ(-1, XI - 13, XI - 12, SO[0], SO[3], -(IN + 12), IN + 12, PART);   // between the two outer strips
        const m4 = boxXZ(-1, XI - 17, XI - 16, SO[0], SO[3], -(IN + 16), IN + 16);         // the outer face
        if (m4) outer.push(m4);
        void m3;
        for (let k = 0; k < 3; k++) {
          inst(doors, XI - 12.5, SO[k] + 1.5, 0, 1.1, 3, 1.6);                                            // between the outer two
          if (inH(SO[k], SO[k] + 3) && SO[k] + 3 <= hTop) inst(doors, XI - 5.5, SO[k] + 1.5, 0, 1.1, 3, 1.6);   // into the house wall's cell
          if (k < 2) {
            for (const [a, b] of STRIPS.slice(1, 3)) inst(doors, XI - (a + b) / 2, SO[k + 1] - 0.25, 7, Math.min(1.2, b - a - 0.4), 0.6, 1.2);
            boxXZ(-1, XWE, XI - 6, SO[k + 1] - 0.5, SO[k + 1], -IN, IN);
          }
        }
        boxXZ(-1, XWE, XI - 6, SO[3] - 1, SO[3] - 0.25, -IN, IN);
      }
      // the yatzi'im: three galleries outside the mesibah's wall (|z| 35; x -82.5 in the west), the lowest 5, the middle 6, the top 7 - at the
      // others' storeys
      const GW = [5, 6, 7], GX1 = 1.5, GO = 35, rail = M2.stoneLight || M2.marble;   // the east end: the wings' back face (x 1.5)
      for (const s of [-1, 1]) {
        const Zg = (a, b) => (s < 0 ? [-(GO + b), -(GO + a)] : [GO + a, GO + b]);
        if (SO[0] > 16.01) boxXZ(s, XWE - GW[0], GX1, 16, SO[0], ...Zg(0, GW[0]));   // the plinth of the lowest gallery (up to its floor)
        for (let k = 0; k < 3; k++) {
          const w = GW[k], y = SO[k];
          if (k > 0) boxXZ(s, XWE - w, GX1, y - 1, y, ...Zg(0, w));         // the רובד: the slab of 6, of 7
          { const m7 = boxXZ(s, XWE - w, GX1, y, y + 1.2, ...Zg(w - 0.3, w), rail); if (m7) m7.userData.walkBarrier = true; }       // the railing on its edge (RAIL_BAR_702)
        }
      }
      if (SO[0] > 16.01) boxXZ(-1, XWE - GW[0], XWE, 16, SO[0], -GO, GO);    // the west galleries (the north and south ones reach round the corners)
      for (let k = 0; k < 3; k++) {
        const w = GW[k], y = SO[k];
        if (k > 0) boxXZ(-1, XWE - w, XWE, y - 1, y, -GO, GO);
        { const m7 = boxXZ(-1, XWE - w, XWE - w + 0.3, y, y + 1.2, -(GO + w), GO + w, rail); if (m7) m7.userData.walkBarrier = true; }   // RAIL_BAR_702
      }
    };
    await tm_yield();   // LOAD_SLICE_R10
    const otemBlockRef = otemBlock;   // the common otem block - hidden for the readings whose lower storey stands in it
    // CELLS_SPLIT_502: ck = "west|north-south|heights" (the Rambam's "rambam|rambam|r:" + his heights' key)
    const buildCells = (ck) => {
      const [wk, nk, hk] = ck.split("|"), P = partOf(ck);
      if (P.built) return P;
      P.built = true;
      const Rw = CELLS_R[wk] || CELLS_R.ri, Rn = CELLS_R[nk] || CELLS_R.ri;
      const ST = Rw.rambam ? HT_RM[hk.slice(2)].o : HT_ST[hk];
      const beams = [], beamsS = [], doors = [], doorsS = [], outer = [];
      const boxXZ = (s, x0, x1, y0, y1, z0, z1, mat) => {
        if (x1 - x0 < 0.01 || y1 - y0 < 0.01 || z1 - z0 < 0.01) return null;
        return H2.box(s > 0 ? P.south : P.grp, x1 - x0, y1 - y0, z1 - z0, mat || M2.marble, (x0 + x1) / 2, y0, (z0 + z1) / 2);
      };
      const PART = M2.stoneLight || M2.marble;   // the partitions in a warmer stone, so that a cell reads as a room in the section
      const inst = (list, cx, cy, cz, sx, sy, sz) => list.push(m4(cx, cy, cz, 0, 0, 0, sx, sy, sz));
      const yb = (k) => (k === 0 ? ST[0] : ST[k] - 1), yt = (k) => (k < 2 ? ST[k + 1] - 1 : ST[3]);
      rambamBody: {
      if (Rw.rambam) {   // 1.9.1
        const RH = HT_RM[hk.slice(2)] || HT_RM.tyt;
        rambamCells(P, boxXZ, inst, doors, doorsS, outer, PART, RH);
        // his cells opposite the otem (176, 182): the common block gives way; the house's inner otem, under the front wall, and solid under
        // each strip up to its lowest floor
        const lo = Math.min(RH.h[0], RH.o[0]);
        if (lo < 21.99) {
          boxXZ(-1, -65.5, 1, 16, 22, -10, 10);
          for (const s of [-1, 1]) {
            H2.box(P.grp, 5.5, 6, 26, M2.marble, -1.75, 16, s * 23);                                    // x -4.5..1, |z| 10..36
            const Zs = (a, b2) => (s < 0 ? [-b2, -a] : [a, b2]);
            if (lo > 16.01) boxXZ(s, -82.5, -4.5, 16, lo, ...Zs(10, 35));
            if (RH.o[0] > lo + 0.01) boxXZ(s, -82.5, -4.5, lo, RH.o[0], ...Zs(16, 35));
          }
          if (lo > 16.01) boxXZ(-1, -82.5, -65.5, 16, lo, -10, 10);
          if (RH.o[0] > lo + 0.01) boxXZ(-1, -82.5, -71.5, lo, RH.o[0], -16, 16);
        }
        break rambamBody;
      }
      const hw = Rn.hw, cw = Rn.cw, ow = Rn.ow, R = Rn;                    // the north and south rows: of their reading
      const A = (k) => 10 + hw[k], B = (k) => 10 + hw[k] + cw[k], O = (k) => B(k) + ow[k];
      const xW = (k) => -65.5 - Rw.hw[k];                                 // the line of the west wall's outer face (of the west reading)
      const xOut = (k) => -65.5 - Rw.hw[k] - Rw.cw[k] - Rw.ow[k];        // the west band's outer face (-82.5; rybm -81.5, -82.5, -83.5)
      const Lx = (k) => (Rn.len ? Rn.len[k] : 11.4), Lz = (k, n) => (Rw.len ? Rw.len[k] : n === 3 ? 44 / 3 - 2 : 20);
      for (const s of [-1, 1]) {
        const Z = (a, b) => (s < 0 ? [-b, -a] : [a, b]);
        const D = s > 0 ? doorsS : doors, BM = s > 0 ? beamsS : beams;
        for (let k = 0; k < 3; k++) {
          const y0 = yb(k), y1 = yt(k);
          // PISH_DOORS_420 (the user 24.11.2026: "בשיטת חכמים בכל הקריאות הכהן נבלע פעמיים בקיר!"; Middot 4:2-3 "ונכנס להתא, ומהתא להיכל"):
          // the north-east cell's two doors made real openings in the storey of the pishpesh (the floor F) - in the cell's east end wall in
          // line with the pishpesh (z 17.5..20.5), and in the house's wall at x -7.6..-5.4 (his way at -6.5); 6.2 high. Until now only the
          // pishpesh went through, and he walked through two solid walls. Their width and height - model choices
          // CELLS_SPLIT_502 (יוני, 212): as high as the storey allows (its ceiling's beams a quarter over it) - 4.75 in six amot, 3.75 in five
          const DH = Math.min(6.2, y1 - F - 0.25), pishK = s < 0 && y0 <= F + 0.01 && DH >= 3.5;
          if (pishK) {
            boxXZ(s, xW(k), -7.6, y0, y1, ...Z(10, A(k))); boxXZ(s, -5.4, -4.5, y0, y1, ...Z(10, A(k)));
            boxXZ(s, -7.6, -5.4, y0, F, ...Z(10, A(k))); boxXZ(s, -7.6, -5.4, F + DH, y1, ...Z(10, A(k)));
          } else
          boxXZ(s, xW(k), -4.5, y0, y1, ...Z(10, A(k)));                                       // the house's wall
          if (R.pil && k === 0) boxXZ(s, xW(0), -4.5, ST[0], ST[1] - 1, ...Z(A(0), A(0) + 1));   // RID: the wall of one amah
          if (R.shift && k < 2) {
            boxXZ(s, xOut(k), -4.5, y0, ST[k + 1] - 2, ...Z(B(k), O(k)));                       // the cell's outer wall
            boxXZ(s, xOut(k), -4.5, ST[k + 1] - 2, ST[k + 1] - 1, ...Z(B(k), B(k) + 6 + k));     // its top course, 6 and 7
          } else if (R.xtra) {   // XTRA_AMAH_502: כותל התא חמש, הקו, והאמה הנוספת - שלוש קופסאות זו בצד זו (כך גם פני החתך שלהן נפרדים, SECTION_CAPS_502)
            const zl = O(k) - R.xtra;
            boxXZ(s, xOut(k), -4.5, y0, y1, ...Z(B(k), zl - 0.03));
            boxXZ(s, xOut(k) - 0.03, -4.47, y0, y1 + 0.03, ...Z(zl - 0.03, zl + 0.03), seamM);
            boxXZ(s, xOut(k), -4.5, y0, y1, ...Z(zl + 0.03, O(k)));
          } else boxXZ(s, xOut(k), -4.5, y0, y1, ...Z(B(k), O(k)));
          // the partitions of the five cells (a door in each one between two cells) and the end pieces
          const L = Lx(k), cells = CELL_CX.map((c) => [c - L / 2, c + L / 2]);
          const pieces = [[cells[0][1], -4.5]];
          for (let i = 0; i < 4; i++) pieces.push([cells[i + 1][1], cells[i][0]]);
          pieces.push([xW(k), cells[4][0]]);
          pieces.forEach(([p0, p1], i) => {
            if (pishK && i === 0) {   // PISH_DOORS_420: the end wall's door, in line with the pishpesh
              const za = Math.max(A(k), 17.5), zb = Math.min(B(k), 20.5);
              boxXZ(s, p0, p1, y0, y1, ...Z(A(k), za), PART); boxXZ(s, p0, p1, y0, y1, ...Z(zb, B(k)), PART);
              boxXZ(s, p0, p1, y0, F, ...Z(za, zb), PART); boxXZ(s, p0, p1, F + DH, y1, ...Z(za, zb), PART);
              return;
            }
            boxXZ(s, p0, p1, y0, y1, ...Z(A(k), B(k)), PART);
            if (i > 0 && i < 5) inst(D, (p0 + p1) / 2, ST[k] + 1.5, s * (A(k) + cw[k] / 2), p1 - p0 + 0.1, 3, 1.6);
          });
          if (k < 2) {
            const a1 = A(k + 1), b1 = B(k + 1), yS = ST[k + 1];
            for (const c of CELL_CX) inst(D, c, yS - 0.5, s * (a1 + cw[k + 1] / 2), 1.2, 1.04, 1.2);   // the door to the cell above
            boxXZ(s, xW(k + 1), -4.5, yS - 0.5, yS, ...Z(a1, Math.max(b1, B(k))));                      // the floor above
            if (R.along) {   // the beams from partition to partition (R. Yitzchak HaBachur)
              const L1 = Lx(k + 1);
              for (const c of CELL_CX) for (let zz = a1 + 0.5; zz < b1 - 0.2; zz += 1) inst(BM, c, yS - 0.75, s * zz, L1, 0.5, 0.5);
            } else {
              const za = R.pil && k === 0 ? A(0) : a1, zb = R.shift ? B(k) + 1 : Math.max(B(k), b1) + 0.5;
              for (const [x0, x1] of cells) for (let xx = x0 + 0.75; xx < x1 - 0.2; xx += 1.5) inst(BM, xx, yS - 0.75, s * (za + zb) / 2, 0.5, 0.5, zb - za);
            }
          }
        }
        boxXZ(s, xW(2), -4.5, ST[3] - 1, ST[3] - 0.25, ...Z(A(2), B(2)));   // the cells' roof (under the walk, 63.75)
      }
      // the west band: three, three and two cells between z -B and B (the corners are theirs)
      for (let k = 0; k < 3; k++) {
        const y0 = yb(k), y1 = yt(k), n = k < 2 ? 3 : 2, x0 = xW(k), x1 = x0 - Rw.cw[k], bz = B(k);
        boxXZ(-1, x0, -65.5, y0, y1, -10, 10);                                               // the house's west wall (the corners are the north / south walls')
        if (Rw.pil && k === 0) boxXZ(-1, x0 - 1, x0, ST[0], ST[1] - 1, -bz, bz);
        if (Rw.shift && k < 2) {
          outer.push(boxXZ(-1, xOut(k), x1, y0, ST[k + 1] - 2, -bz, bz));
          outer.push(boxXZ(-1, x1 - 6 - k, x1, ST[k + 1] - 2, ST[k + 1] - 1, -bz, bz));
        } else outer.push(boxXZ(-1, xOut(k), x1, y0, y1, -bz, bz));
        const L = Lz(k, n), cells = CELL_WZ[n].map((c) => [c - L / 2, c + L / 2]);
        const pieces = [[-bz, cells[0][0]]];
        for (let i = 0; i + 1 < n; i++) pieces.push([cells[i][1], cells[i + 1][0]]);
        pieces.push([cells[n - 1][1], bz]);
        pieces.forEach(([p0, p1], i) => {
          boxXZ(-1, x1, x0, y0, y1, p0, p1, PART);
          if (i > 0 && i < n) inst(doors, (x0 + x1) / 2, ST[k] + 1.5, (p0 + p1) / 2, 1.6, 3, p1 - p0 + 0.1);
        });
        if (k < 2) {
          const xa = xW(k + 1), xb = xa - Rw.cw[k + 1], yS = ST[k + 1], n1 = k + 1 < 2 ? 3 : 2, bz1 = B(k + 1);
          for (const c of CELL_WZ[n1]) inst(doors, (xa + xb) / 2, yS - 0.5, c, 1.2, 1.04, 1.2);
          boxXZ(-1, Math.min(xb, x1), xa, yS - 0.5, yS, -Math.max(bz, bz1), Math.max(bz, bz1));
          if (Rw.along) {
            const L1 = Lz(k + 1, n1);
            for (const c of CELL_WZ[n]) for (let xx = xb + 0.5; xx < xa - 0.2; xx += 1) inst(beams, xx, yS - 0.75, c, 0.5, 0.5, Math.min(L1, L + 1));
          } else {
            const xs = Rw.pil && k === 0 ? x0 : xa, xe = Rw.shift ? x1 - 1 : Math.min(x1, xb) - 0.5;
            for (const [z0, z1] of cells) for (let zz = z0 + 0.75; zz < z1 - 0.2; zz += 1.5) inst(beams, (xs + xe) / 2, yS - 0.75, zz, xs - xe, 0.5, 0.5);
          }
        }
      }
      boxXZ(-1, xW(2) - Rw.cw[2], xW(2), ST[3] - 1, ST[3] - 0.25, -B(2), B(2));
      // the Raavad: the lower storey stands in the otem - the common block gives way, these pieces stay (the house's inner otem, the strip
      // under the front wall, the rims under the mesibah and outside the west band)
      if (ST[0] < 21.99) {
        // CELLS_LOW_502: from the reading's own outer faces (O(0), xOut(0)) - the Raavad's 27 and -82.5 as before; R. Yitzchak bar
        // Mordechai's 26 and -81.5
        const o0 = O(0), xo = xOut(0);
        boxXZ(-1, -65.5, 1, 16, 22, -10, 10);
        for (const s of [-1, 1]) {
          H2.box(P.grp, 5.5, 6, 26, M2.marble, -1.75, 16, s * 23);                    // x -4.5..1, |z| 10..36
          H2.box(P.grp, 79, 6, 36 - o0, M2.marble, -44, 16, s * (o0 + 36) / 2);        // x -83.5..-4.5, |z| O(0)..36
        }
        boxXZ(-1, -83.5, xo, 16, 22, -o0, o0);
      }
      }   // rambamBody
      const im = (parent, list, mat) => { if (list.length) instMesh(parent, unitBox, mat, list, false); };
      im(P.grp, beams, M2.cedar);
      im(P.south, beamsS, M2.cedar);
      im(P.grp, doors, dark);
      im(P.south, doorsS, dark);
      // CELL_DOOR_702 (סריקה, D-012): לפתחים שבין התאים - מזוזות ומשקוף, ולפתח שבין תא לתא שעל גביו - שפה, משני צדיו. עד כאן נראו כמרובעים שחורים על הקיר ועל הרצפה. צורתם - בחירת מודל
      const frames = (D) => { const R = []; for (const M of D) { const e = M.elements, x = e[12], y = e[13], z = e[14], sx = e[0], sy = e[5], sz = e[10];
        if (sy > 2) { const al = Math.abs(sz - 1.6) < 0.01, t = (al ? sx : sz) + 0.16;   // al - רחבו לאורך z
          for (const q of [-0.89, 0.89]) if (al) inst(R, x, y, z + q, t, sy, 0.18); else inst(R, x + q, y, z, 0.18, sy, t);
          if (al) inst(R, x, y + sy / 2 + 0.11, z, t, 0.22, 1.96); else inst(R, x, y + sy / 2 + 0.11, z, 1.96, 0.22, t);
        } else for (const u of [-1, 1]) { const h = y + u * (sy / 2 + 0.01); for (const q of [-1, 1]) { inst(R, x, h, z + q * (sz / 2 + 0.07), sx + 0.28, 0.1, 0.14); inst(R, x + q * (sx / 2 + 0.07), h, z, 0.14, 0.1, sz); } } } return R; };
      im(P.grp, frames(doors), M2.marble);
      im(P.south, frames(doorsS), M2.marble);
      // the house's outer faces (Herod) and the cutaway: at the first build into the lists below; later straight into the live ones
      for (const m of outer) if (m) (ctx2.herodAdd ? ctx2.herodAdd(m) : outerWalls.push(m));
      if (Array.isArray(ctx2.cutaway) && ctx2.cutawayReady) { P.south.visible = ctx2.cutaway.length ? ctx2.cutaway[0].visible !== false : true; if (!ctx2.cutaway.includes(P.south)) ctx2.cutaway.push(P.south); } else if (!cutS.includes(P.south)) cutS.push(P.south);   // CELLS_LOW_502: built again - once
    };
    await tm_yield();   // LOAD_SLICE_R10
    // CELLS_SPLIT_502 (160 א–ב, 163 א, 188): the reading of the west (mode) and of the north and south (ns) - apart; the Rambam's drawing is
    // of the whole house (chosen in either, both are "rambam"; another chosen in one, the other back to "ri" if it was his). The heights
    // (ctx2.shared.cellsHeights below) are of all. Each change shows the part of the three (cellParts, built when first shown); the hooks
    // (onChange) follow it: the vessels' cell, the cells from above
    const ckNow = (CR) => (CR.mode === "rambam" ? "rambam|rambam|r:" + rmKey() : CR.mode + "|" + CR.ns + "|" + htKey());
    ctx2.shared.cellsReading = {
      mode: "ri", ns: "ri", keys: W_KEYS.slice(), nsKeys: N_KEYS.slice(), cutX: CUT_X, onChange: [],
      roof() { return this.mode === "rambam" ? HT_RM[rmKey()].o[3] : HT_ST[htKey()][3]; },
      low() { return this.mode === "rambam" ? Math.min(HT_RM[rmKey()].h[0], HT_RM[rmKey()].o[0]) : HT_ST[htKey()][0]; },
      apply() {
        const ck = ckNow(this);
        buildCells(ck);
        for (const k of Object.keys(cellParts)) cellParts[k].grp.visible = k === ck;
        if (otemBlockRef) otemBlockRef.visible = this.low() > 21.99;
        nonRambam.visible = this.mode !== "rambam";   // 1.9.1
        ctx2.shared.__cellsRoof = this.roof();   // ROOF_502
        try { roofShow(); } catch (_) {}
        try { NEDOOR.ready(); } catch (_) {}
        try { LULHOLE.ready(); } catch (_) {}   // 1.9.3: and the lul behind the Kaporet   // 1.9.2: the door of the north-east cell is cut in the new reading's walls too
        for (const f of this.onChange) { try { f(); } catch (_) {} }
        if (ctx2.requestRender) ctx2.requestRender();
      },
      set(key) {
        if (!CELLS_R[key] || W_KEYS.indexOf(key) < 0) key = "ri";
        if (key === "rambam") this.mode = this.ns = "rambam";
        else { this.mode = key; if (this.ns === "rambam") this.ns = "ri"; }
        this.apply();
        return this.mode;
      },
      setNS(key) {
        if (!CELLS_R[key] || N_KEYS.indexOf(key) < 0) key = "ri";
        if (key === "rambam") this.mode = this.ns = "rambam";
        else { this.ns = key; if (this.mode === "rambam") this.mode = "ri"; }
        this.apply();
        return this.ns;
      }
    };
    // the storeys' heights (176, 182, 207, 208): mode - of the other readings ("tyt" | "yr"), rmode - of the Rambam's ("tyt" | "ml" | "ml2");
    // in R. Shemaya's otem both "yr" (htKey, rmKey); sync() after the otem's reading changes
    // HEIGHT_SLIDE_503 (הערות יוני 12.2026, ב2 32 ב: ״צריך שיוצג בבירור ההבדל בין שיטות הגובה״ - לבחירתו, ״א״): בבחירת שיטת גובה מן הכרטיס הקומות
    // מחליקות לאט (שלוש שניות) מגובהן לשיטה הקודמת אל גובהן החדש, ורצפות התאים מודגשות בזהב (HS_GLOW_503) - בזמן התנועה ועוד
    // ארבע שניות אחריה (כמו המזבח, ALTAR_SLIDE_503)
    const hsLv = () => { const CR = ctx2.shared.cellsReading; if (CR && CR.mode === "rambam") { const R = HT_RM[shemayaOn() ? "yr" : HTS.rmode] || HT_RM.tyt; return R.o; } return HT_ST[shemayaOn() ? "yr" : HTS.mode] || HT_ST.tyt; };
    // HS_GHOST_503 (13.12.2026): בתחילה - קווים אדומים סביב הבית, אחר כך - העתק אדום של הרצפות בגובה הקודם. שניהם לא נשארו; ראה HS_GLOW_503
    const hsG = new Group(); hsG.visible = false; hsG.name = "cellsHeightGhost"; ctx2.scene.add(hsG);
    // HS_GLOW_503 (יוני, 13.12.2026, על ההעתק האדום: ״לא מוצא חן בעיני... אולי מספיק להבליט את רצפת התאים?״; ואחר כך, על ההדגשה של כל
    // הרצפה לכל אורכה: ״למה זה צריך להיות משוך כלפי החוצה? שים את זה בולט בנקודה שם, מה אני צריך לראות?״): מה שצריך לראות - כמה עלתה או
    // ירדה כל רצפה. לכן בכל קומה רק קטע קצר של שפת הרצפה, בנקודה הקרובה ביותר למקום שאליו מסתכלים, צבוע זהב, וזז עם התאים; ולידו תווית:
    // ״רצפת הקומה האמצעית — עלתה חמש אמות״. נראה בזמן התנועה ועוד ארבע שניות, ודוהה
    const hsM = new MeshBasicMaterial({ color: 0xffc21a, transparent: true, opacity: 0.92, depthWrite: false }), hsE = new LineBasicMaterial({ color: 0xfff1a8, transparent: true, opacity: 1 });
    const HS_NAMES = ["רצפת הקומה התחתונה", "רצפת הקומה האמצעית", "רצפת הקומה העליונה"];
    const HS_NUM = ["", "אמה אחת", "שתי אמות", "שלוש אמות", "ארבע אמות", "חמש אמות", "שש אמות", "שבע אמות", "שמונה אמות", "תשע אמות", "עשר אמות"];
    const hsTags = [];
    const hsTagClear = () => { for (const t of hsTags) { try { t.el.remove(); } catch (_) {} } hsTags.length = 0; };
    const hsBuild = (grp, lv0, lv1) => {
      for (const c of hsG.children.slice()) { hsG.remove(c); if (c.geometry) c.geometry.dispose(); }
      hsTagClear();
      grp.updateMatrixWorld(true);
      const tg = ctx2.controls && ctx2.controls.target ? ctx2.controls.target.clone() : new Vector3(-40, 20, -24);
      const bb = new Box3(), best = [null, null, null];
      grp.traverse((o) => {
        if (!o.isMesh || o.isInstancedMesh || !o.geometry) return;
        let v = true; for (let q = o; q && q !== grp; q = q.parent) if (!q.visible) { v = false; break; } if (!v) return;
        try { bb.setFromObject(o); } catch (_) { return; }
        if (bb.isEmpty() || bb.max.y - bb.min.y > 1.3 || (bb.max.x - bb.min.x) * (bb.max.z - bb.min.z) < 4) return;   // לוח דק ורחב
        const k = lv1.findIndex((h) => Math.abs(bb.max.y - h) < 0.7);
        if (k < 0 || k > 2) return;   // שלוש הקומות (לא הגג)
        const d = bb.distanceToPoint(tg);
        if (!best[k] || d < best[k].d) best[k] = { d, b: bb.clone() };
      });
      best.forEach((B, k) => {
        if (!B) return;
        const b = B.b, cx = Math.min(Math.max(tg.x, b.min.x), b.max.x), cz = Math.min(Math.max(tg.z, b.min.z), b.max.z);
        const wx = Math.min(b.max.x - b.min.x, 2.2), wz = Math.min(b.max.z - b.min.z, 2.2);
        const x = Math.min(Math.max(cx, b.min.x + wx / 2), b.max.x - wx / 2), z = Math.min(Math.max(cz, b.min.z + wz / 2), b.max.z - wz / 2);
        const geo = new BoxGeometry(wx + 0.12, b.max.y - b.min.y + 0.16, wz + 0.12);
        const m = new Mesh(geo, hsM); m.position.set(x, (b.min.y + b.max.y) / 2, z); m.renderOrder = 8; m.userData.noPick = true; hsG.add(m);
        const e = new LineSegments(new EdgesGeometry(geo), hsE); e.position.copy(m.position); e.userData.noPick = true; hsG.add(e);
        const dd = Math.round(lv1[k] - lv0[k]), n = Math.abs(dd);
        const el = document.createElement("div");
        el.textContent = HS_NAMES[k] + " — " + (dd === 0 ? "לא זזה" : (dd > 0 ? "עלתה " : "ירדה ") + (HS_NUM[n] || n + " אמות"));
        el.setAttribute("aria-hidden", "true");
        el.style.cssText = "position:fixed;left:0;top:0;z-index:30;pointer-events:none;white-space:nowrap;direction:rtl;font:600 13px/1.3 system-ui,sans-serif;color:#2a1c00;background:#ffc21a;border:1px solid #fff1a8;border-radius:7px;padding:2px 9px;box-shadow:0 1px 4px rgba(0,0,0,.45);display:none";
        document.body.appendChild(el);
        hsTags.push({ el, m });
      });
      return null;
    };
    ctx2.layers.cellsHeightGhost = hsG;
    const HS = { t0: -1, g: null, dy: 0, off: 0, f0: -1 };
    const hsStart = (lv0) => {
      const lv1 = hsLv(), ck = ckNow(ctx2.shared.cellsReading), P = cellParts[ck];
      if (!P || Math.abs(lv1[0] - lv0[0]) < 1e-3) return;
      if (HS.g) HS.g.position.y = 0; P.grp.position.y = 0; hsG.position.y = 0;
      hsBuild(P.grp, lv0, lv1);
      hsG.visible = true; clearTimeout(HS.off); HS.f0 = -1; hsM.opacity = 0.92; hsE.opacity = 1;
      if (HS.g && HS.g !== P.grp) HS.g.position.y = 0;
      HS.g = P.grp; HS.dy = lv0[0] - lv1[0]; HS.t0 = performance.now(); P.grp.position.y = HS.dy; hsG.position.y = HS.dy;
    };
    if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => {
      if (HS.f0 >= 0) {   // דהייה, שנייה וחצי, אחרי ארבע שניות של עמידה
        const f = (performance.now() - HS.f0) / 1500;
        if (f >= 1) { HS.f0 = -1; hsG.visible = false; hsM.opacity = 0.92; hsE.opacity = 1; hsTagClear(); } else if (f > 0) { hsM.opacity = 0.92 * (1 - f); hsE.opacity = 1 - f; for (const t of hsTags) t.el.style.opacity = String(1 - f); }
        if (ctx2.requestRender) ctx2.requestRender();
      }
      if (hsTags.length && ctx2.camera) {   // התוויות הולכות אחרי סימניהן שעל המסך
        const el0 = ctx2.renderer ? ctx2.renderer.domElement : document.querySelector("canvas"), rc = el0.getBoundingClientRect(), v = new Vector3();
        for (const t of hsTags) {
          t.m.getWorldPosition(v); v.y += 0.9; v.project(ctx2.camera);
          const on = hsG.visible && v.z > -1 && v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 1;
          t.el.style.display = on ? "block" : "none";
          if (on) t.el.style.transform = "translate(" + Math.round(rc.left + (v.x + 1) / 2 * rc.width) + "px," + Math.round(rc.top + (1 - v.y) / 2 * rc.height) + "px) translate(-50%,-100%)";
        }
      }
      if (HS.t0 < 0 || !HS.g) return;
      const u = Math.min(1, (performance.now() - HS.t0) / 3000), e = u * u * (3 - 2 * u);
      HS.g.position.y = HS.dy * (1 - e); hsG.position.y = HS.g.position.y;
      if (u >= 1) { HS.t0 = -1; HS.g.position.y = 0; hsG.position.y = 0; HS.f0 = performance.now() + 4000; }
    });
    ctx2.shared.cellsHeights = {
      get mode() { return HTS.mode; }, get rmode() { return HTS.rmode; },
      set(m) { const lv0 = hsLv(); HTS.mode = HT_ST[m] ? m : "tyt"; ctx2.shared.cellsReading.apply(); hsStart(lv0); return HTS.mode; },
      setR(m) { const lv0 = hsLv(); HTS.rmode = HT_RM[m] && m !== "yr" ? m : "tyt"; ctx2.shared.cellsReading.apply(); hsStart(lv0); return HTS.rmode; },
      sync() { ctx2.shared.cellsReading.apply(); }
    };
    // WALK_LEVEL_801 (יוני, 31.12.2026, 02:05; 90-entry.js, ent_walkLevel): שלוש קומות התאים - בגובהן לפי השיטה שמוצגת - וגגם; העלייה שמעל ההיכל, וגג ההיכל
    (ctx2.shared.walkLevels = ctx2.shared.walkLevels || []).push(
      { b: [-71.5, 1.5, -16, 16], t: "אתה בעלייה, הקומה שמעל ההיכל", y0: 60, y1: 104 }, { b: [-71.5, 20, -45, 45], t: "אתה על גג ההיכל", y0: 105, y1: 130 },
      { b: [-82.5, -4.5, -35, 35], no: [-65.5, -4.5, -10, 10], y: () => (ctx2.shared.cellsReading.mode === "rambam" ? HT_RM[rmKey()].o : ST_NOW()), roof: true });
    ctx2.shared.cellsReading.apply();   // 1.9.3: the default (the others are built when first chosen); CELLS_MERGE_502: "ri"
    // ===== KELIM_211 (the user, 14.11.2026, of the place "לשכת הכלים": "מה הוא מציג?"; "אמורה להציג את מה שהיה בה"): until now the
    // place showed a label over the cells and the house cut across. Now: THE NINETY-THREE VESSELS - "נכנסו ללשכת הכלים, והוציאו משם
    // תשעים ושלשה כלי כסף וכלי זהב" (Tamid 3:4) - stand on three stepped shelves in ONE CELL, the middle one of the north side, in its
    // lowest storey (the Tiferet Yisrael, Yachin there: "לא ידעתי מקומה. ואפשר שהיתה באותן ל"ח לשכות שהיו סביב לכותלי ההיכל" - which
    // cell is a model choice), and the place's view looks down into that cell, the house cut by height just under the cell's beams
    // (ctx2.shared.section, axis "y"; no cut across the house, no parochet in the picture). The cell's floor and place follow the
    // cells' reading (CELLS_R: st, hw, cw; the Rambam's drawings: the middle strip of the five). MODEL CHOICES: the cell, the shelves,
    // the vessels' shapes (bowls, cups and pans, silver and gold in turn), their order. ctx2.shared.features.kelim (not timed);
    // ctx2.shared.kelimView() - the view, by the reading (the line of sight clears the top of the cell's inner wall).
    {
      const KG = new Group();
      KG.name = "kelimChamber";
      KG.visible = false;
      cellsG.add(KG);
      ctx2.layers.kelim = KG;
      const silverK = tm_silver();   // SILVER_SEEN_702
      const prof = (pts) => new LatheGeometry(pts.map(([r, y]) => new Vector2(r, y)), 14);
      const SHAPES = [prof([[0, 0], [0.07, 0], [0.09, 0.03], [0.15, 0.11], [0.17, 0.16], [0.155, 0.16], [0.13, 0.11], [0, 0.04]]),            // a bowl
        prof([[0, 0], [0.06, 0], [0.05, 0.02], [0.02, 0.05], [0.02, 0.14], [0.07, 0.19], [0.09, 0.3], [0.075, 0.3], [0.05, 0.2], [0, 0.17]]),  // a cup on a stem
        prof([[0, 0], [0.16, 0], [0.18, 0.05], [0.165, 0.05], [0.15, 0.015], [0, 0.015]])];                                                       // a pan
      const N = 31, SH_Y = [1.0, 2.0, 3.0], SH_D = [1.1, 0.8, 0.5], LEN = 10.4, CX2 = CELL_CX[2];   // the lower a shelf, the deeper: every row shows from above
      const meshes = [];
      for (let sp = 0; sp < 3; sp++) for (let mt = 0; mt < 2; mt++) {
        const im = new InstancedMesh(SHAPES[sp], mt ? M2.gold : silverK, 93);
        im.count = 0;
        im.castShadow = true;
        im.frustumCulled = false;
        KG.add(im);
        meshes.push(im);
      }
      const m4k = new Matrix4();
      for (let r = 0; r < 3; r++) for (let i = 0; i < N; i++) {
        const k = r * N + i, im = meshes[(k % 3) * 2 + ((i + r) % 2)];
        m4k.makeTranslation(-LEN / 2 + 0.2 + i * (LEN - 0.4) / (N - 1), SH_Y[r] + 0.06, SH_D[r] - 0.25);
        im.setMatrixAt(im.count++, m4k);
      }
      for (const im of meshes) im.instanceMatrix.needsUpdate = true;
      SH_Y.forEach((y, r) => H2.box(KG, LEN, 0.06, SH_D[r], M2.cedar, 0, y, SH_D[r] / 2));
      for (const x of [-LEN / 2 + 0.04, -LEN / 6, LEN / 6, LEN / 2 - 0.04]) {   // the uprights: a stepped side under each shelf
        SH_Y.forEach((y, r) => H2.box(KG, 0.08, y - (r ? SH_Y[r - 1] : 0), SH_D[r], M2.cedar, x, r ? SH_Y[r - 1] : 0, SH_D[r] / 2));
      }
      // the cell by the reading: its floor, the height of the cut (just under the beams of the floor above) and its two long walls
      const geo = () => {   // CELLS_SPLIT_502: the north side's reading, and the heights
        const CRk = ctx2.shared.cellsReading, R = CELLS_R[CRk.ns] || CELLS_R.ri;
        if (R.rambam) { const SO = HT_RM[rmKey()].o; return { y0: SO[0], yCut: SO[1] - 1.04, zIn: -23, zOut: -26 }; }
        const ST = HT_ST[htKey()];
        return { y0: ST[0], yCut: ST[1] - 1.04, zIn: -(10 + R.hw[0]), zOut: -(10 + R.hw[0] + R.cw[0]) };
      };
      const kLbl = { text: "תשעים ושלושה כלי כסף וכלי זהב (תמיד ג, ד)", x: CX2, y: 20.3, z: -21.6, size: 1.05, box: true, onTop: true, layer: "kelim" };
      ctx2.labels.push(kLbl);
      let lblSpr = null;
      const place = () => {
        const g = geo();
        KG.position.set(CX2, g.y0, g.zOut);   // against the cell's outer wall, the shelves towards the house
        if (!lblSpr) { try { const lg = ctx2.scene.getObjectByName("labels"); if (lg) lblSpr = lg.children.find((sp) => sp.userData.label === kLbl) || null; } catch (_) {} }
        if (lblSpr) lblSpr.position.set(CX2, g.y0 + 4.3, g.zOut + 0.25);
        return g;
      };
      let prevSec = null;
      ctx2.shared.kelimView = () => {
        // the eye stands over the cell's inner wall and looks down at the shelves: at 62 degrees, or steeper where the cell is deep
        // (the line from the bottom shelf's front must clear the top of the cell's inner wall), 15.5 amot from the shelves - the
        // rack fills the middle of the picture, and little of the cut wall shows under it
        // KELIM_FRONT_420 (the user 24.11.2026: "לשכת הכלים לא תוקן המבט!" - from above the vessels were seen as a strip): from the front,
        // at the shelves' height - the cell cut along its inner wall (a section across z, below), the eye in the house before it
        const g = geo();
        return { cam: [CX2, g.y0 + 2.6, g.zOut + 8.6], tg: [CX2, g.y0 + 1.5, g.zOut + 0.6] };
      };
      ctx2.shared.features = ctx2.shared.features || {};
      const apply = () => { const g = place(), S = ctx2.shared.section; if (S && typeof S.set === "function") S.set(true, "z", g.zIn - 0.05); };   // KELIM_FRONT_420 (across y at the cell's top until now)
      ctx2.shared.features.kelim = { key: "kelim", timed: false, isOn: () => KG.visible,
        on: () => {
          const S = ctx2.shared.section;
          if (S && !prevSec) prevSec = { on: !!S.on, axis: S.axis, v: S.v };
          KG.visible = true;
          apply();
        },
        off: () => {
          KG.visible = false;
          const S = ctx2.shared.section;
          if (S && typeof S.set === "function" && prevSec) { S.set(prevSec.on, prevSec.axis, prevSec.v); prevSec = null; }
        } };
      // another reading of the cells chosen while the vessels show: they move to the new cell, and the cut with them
      ctx2.shared.cellsReading.onChange.push(() => { if (KG.visible) apply(); });   // CELLS_SPLIT_502: any change - a reading, the heights
    }
    // CELLS_TOP_SH_501 (יוני, 10.12.2026, 70א: ״נכון, ביקשתי מספור גם בית שני״): THE CELLS FROM ABOVE, as in the first house
    // (CELLS_TOP_501, src/50-heichal.js): over the cells' roof (52) each cell's place a plate of its own colour, and its numbers written flat
    // in it - in each place the lowest, the middle and the top one after another ("1 · 2 · 3"), place after place from the north (east to
    // west), round the west (north to south), to the south (west to east); the order a model choice. In the west the top storey has two
    // cells ("ושבמערב, שלשה על גבי שלשה, ושנים על גביהן", Middot 4:3): each is named at the place of the outer ones under it. The reading in
    // force (ctx2.shared.cellsReading): the Rambam's strips (rambamCells) or the other readings' cells - each by its own breadth (hw, cw). While
    // the view is on, whatever stands above the cells' roof within the house's place is put aside. ctx2.shared.features.cellsTop (the menu's
    // "התאים — מבט מלמעלה")
    {
      let CT_Y = 34.2;   // ROOF_502: over the cells' roof - set by sync from ctx2.shared.__cellsRoof (34 or 37; 52 until 5.0.2)
      const CTG = {}, unitB = new BoxGeometry(1, 1, 1);
      const PAL = [0xe8b4a0, 0xa9cfe0, 0xc6dca2, 0xeed59a, 0xc9b6e2, 0x9fd8c8, 0xf0b9cf, 0xd9c7a3, 0xb3c7f0, 0xe2cf9e, 0xa8d4a8, 0xf2c49b, 0xc0c8d4];
      const mats = {}, matOf = (c) => mats[c] || (mats[c] = new MeshBasicMaterial({ color: c }));
      const plate = (grp, x0, x1, z0, z1, c) => { const m = new Mesh(unitB, matOf(c)); m.scale.set(Math.abs(x1 - x0), 0.2, Math.abs(z1 - z0)); m.position.set((x0 + x1) / 2, CT_Y, (z0 + z1) / 2); m.userData.noPick = true; grp.add(m); };
      const txt = (grp, text, cx, cz, h, alongZ) => {
        const cv = document.createElement("canvas"), c = cv.getContext("2d"), fs = 64, font = "700 " + fs + "px 'Segoe UI', Arial, sans-serif";
        c.font = font; const w = Math.ceil(c.measureText(text).width) + 20, hh = fs + 18; cv.width = w; cv.height = hh; c.font = font;
        c.fillStyle = "#22160a"; c.textAlign = "center"; c.textBaseline = "middle"; c.direction = "rtl"; c.fillText(text, w / 2, hh / 2 + 2);
        const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace; tx.anisotropy = 4;
        const m = new Mesh(new PlaneGeometry(h * w / hh, h), new MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false }));
        m.rotation.set(-Math.PI / 2, 0, alongZ ? Math.PI / 2 : 0); m.position.set(cx, CT_Y + 0.13, cz); m.renderOrder = 3; m.userData.noPick = true; grp.add(m);
      };
      // a storey's cells, [x0, x1, z0, z1, label x, label z, breadth, along z], in their order (north, west, south)
      const genCells = (Rw, Rn, k) => {   // CELLS_SPLIT_502: the north and south of theirs, the west of its own
        const zi = 10 + Rn.hw[0], zo = zi + Rn.cw[0], xi = -65.5 - Rw.hw[0], xo = xi - Rw.cw[0], cw = Rn.cw[0], cwW = Rw.cw[0], out = [];
        for (let i = 0; i < 5; i++) { const cx = CELL_CX[i]; out.push([cx - 6.7, cx + 6.7, -zo, -zi, cx, -(zi + zo) / 2, cw, false]); }
        const zs = [-zo, -zo / 3, zo / 3, zo];
        for (const j of k < 2 ? [0, 1, 2] : [0, 2]) out.push([xo, xi, zs[j], zs[j + 1], (xo + xi) / 2, (zs[j] + zs[j + 1]) / 2, cwW, true]);
        for (let i = 4; i >= 0; i--) { const cx = CELL_CX[i]; out.push([cx - 6.7, cx + 6.7, zi, zo, cx, (zi + zo) / 2, cw, false]); }
        return out;
      };
      const rmCells = (k, ML) => {   // the Rambam's strips (rambamCells below: the walls of an amah, the strips 4, 6, 3, 3, 3; the inner three turn round the west)
        const out = [], IN = 10, XI = -65.5, XE = -4.5, XWE = -82.5, STR = [[1, 5], [6, 12], [13, 16], [17, 20], [21, 24]], top = k === 2 && !ML;
        const xw = (i, a) => (i >= 3 ? XWE + 1 : top ? XI : XI - a + 1);
        const mx = (i, a) => ((i >= 3 ? XWE + 1 : XI - a + 1) + XE) / 2;
        STR.forEach(([a, b], i) => out.push([xw(i, a), XE, -(IN + b), -(IN + a), mx(i, a), -(IN + (a + b) / 2), b - a, false]));
        if (top) { out.push([XI - 8.5, XI - 1, -(IN + 16), IN + 16, XI - 3, 0, 4, true]); out.push([XI - 16, XI - 9.5, -(IN + 16), IN + 16, XI - 14.5, 0, 3, true]); }
        else STR.slice(0, 3).forEach(([a, b], j) => { if (!(ML && k === 2 && j === 0)) out.push([XI - b, XI - a, -(IN + b), IN + b, XI - (a + b) / 2, 0, b - a, true]); });   // ML: in the west the house wall's two
        STR.forEach(([a, b], i) => out.push([xw(i, a), XE, IN + a, IN + b, mx(i, a), IN + (a + b) / 2, b - a, false]));
        return out;
      };
      const build = (key0) => {
        const key = key0 + "@" + CT_Y;   // ROOF_502: a group for each roof
        if (CTG[key]) return CTG[key];
        const [wk, nk, hk] = key0.split("|"), Rw = CELLS_R[wk] || CELLS_R.ri, Rn = CELLS_R[nk] || CELLS_R.ri, ML = !!(Rw.rambam && HT_RM[hk.slice(2)] && HT_RM[hk.slice(2)].ml);
        const grp = new Group(), R = Rw, at = new Map();
        grp.visible = false; grp.name = "cellsTop-" + key; g.add(grp);
        for (let k = 0; k < 3; k++) {
          (R.rambam ? rmCells(k, ML) : genCells(Rw, Rn, k)).forEach(([x0, x1, z0, z1, lx, lz, br, alongZ], j) => {
            if (k === 0) plate(grp, x0, x1, z0, z1, PAL[j % PAL.length]);   // the lowest storey's places (the others are over them)
            const kk = Math.round(lx * 2) + ":" + Math.round(lz * 2);
            if (!at.has(kk)) at.set(kk, { x: lx, z: lz, br, alongZ, c: 0 });
            at.get(kk).c++;
          });
        }
        let n = 0;
        for (const v of at.values()) { const ns = []; for (let q = 0; q < v.c; q++) ns.push(++n); txt(grp, ns.join(" · "), v.x, v.z, Math.min(2.6, 0.7 * v.br), v.alongZ); }
        return (CTG[key] = grp);
      };
      for (const RF of [32, 34, 37]) ctx2.labels.push({ text: "שלושים ושמונה התאים — בכל מקום: התחתון · האמצעי · העליון", x: -40, y: RF + 1, z: -36, size: 3.2, layers: ["cellsTopSh", "cellsRoof" + RF], onTop: true, box: "rgba(60,30,10,.9)" });
      const lblG = new Group(); lblG.visible = false; g.add(lblG); ctx2.layers.cellsTopSh = lblG;
      let on = false;
      const hidden = [], _bx = new Box3();
      const clear = (go) => {
        if (go) {
          if (hidden.length) return;
          const RT = ctx2.root;
          RT.updateMatrixWorld(true);
          RT.traverse((o) => {
            if (!(o.isMesh || o.isInstancedMesh) || !o.visible || o.isSprite || !o.geometry) return;
            for (let q = o; q && q !== RT; q = q.parent) if ((q.name && q.name.indexOf("cellsTop-") === 0) || q.name === "labels") return;
            if (o.isInstancedMesh) { if (!o.boundingBox) o.computeBoundingBox(); _bx.copy(o.boundingBox); }
            else { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); _bx.copy(o.geometry.boundingBox); }
            _bx.applyMatrix4(o.matrixWorld);
            // (only what stands within the house's place over the cells - its walls, roof, the aliyah, the walk's parapets; not the ulam)
            if (_bx.max.y > CT_Y + 0.4 && _bx.min.x > -90 && _bx.max.x < 2.2 && _bx.min.z > -42 && _bx.max.z < 42) { o.visible = false; hidden.push(o); }
          });
        } else { for (const o of hidden) o.visible = true; hidden.length = 0; }
      };
      const sync = () => {
        const CR = ctx2.shared.cellsReading, key = ckNow(CR);   // CELLS_SPLIT_502: the part shown (west | north and south | heights)
        CT_Y = CR.roof() + 0.2;   // ROOF_502
        if (on) build(key);
        for (const k in CTG) CTG[k].visible = on && k === key + "@" + CT_Y;
        lblG.visible = on;
        clear(on);
        if (ctx2.requestRender) ctx2.requestRender();
      };
      ctx2.shared.cellsReading.onChange.push(() => { if (on) { clear(false); sync(); } });   // CELLS_SPLIT_502: a reading or the heights
      ctx2.shared.features = ctx2.shared.features || {};
      ctx2.shared.features.cellsTop = { key: "cellsTop", secs: 90, isOn: () => on, on: () => { on = true; sync(); }, off: () => { on = false; sync(); } };
      // (as CELLS_CLEAN_211: while the view is on, the labels that are not its own are put aside - a far label stood large over the cells)
      if (Array.isArray(ctx2.animated)) {
        let lgc = null, last = false;
        ctx2.animated.push(() => {
          if (!on && !last) return;
          if (!lgc) { try { lgc = ctx2.scene.getObjectByName("labels"); } catch (_) { lgc = null; } }
          if (!lgc) return;
          for (const spr of lgc.children) {
            const L = spr.userData.layers, hide = on && !(L && L.indexOf("cellsTopSh") >= 0);
            if (spr.material && spr.material.visible === hide) spr.material.visible = !hide;
          }
          last = on;
        });
      }
    }
    const HW_X = [-60.5, -50.5, -39, -31.5, -24, -16.5, -9], HW_Y0 = 55.75, HW_Y1 = 58.25;
    // HOUSE_NARROW_501 (מכתב שהעביר יוני, 9.12.2026; יוני: ״בגדול זה בן אדם צודק, אז תעבור על המקורות ותתקן״; ״עכשיו, לפני הפרסום״):
    // מעל גגי התאים הבית רחב שלושים ושתיים - עשרים, ושני כתלים של שש. יכין (מידות ד, ג, אות כד, 819:526): ״גובה כל ג׳ דיוטות התאים...
    // היה נמוך הרבה מגובה רווח ההיכל... כדי שלמעלה מגגי התאים העליונים יהיו חלונות ההיכל. שוב היה כותל החיצונה של התאים שמקיף כל התאים...
    // ובאותו כותל היו חלונות התאים״; בועז (ד, ג, 1329:22): ״וכי אפשר שיהיו גגי התאים גבוהים יותר מהכיור שסביב להיכל, דא״כ לא היה יופי
    // הכיור נראה בחוץ כלל. ותו א״כ לאיה היו חלונות ההיכל פונות״. עד 5.0.0 (1.3.0, ״תעשה כמו בבית ראשון״, בלי מקור): כותל חיצוני ומסה
    // מעליו עד הגג, ברוחב שבעים, ומעל הגגות מעבר מקורה. עכשיו: הכותל החיצוני עד גגי התאים (52) ומעליו מעקה (52..54, גובהו - בחירת מודל);
    // כותלי הבית מעל התאים גלויים, באורך הבית (x -71.5..1.5); חלונות העלייה (״וחלונות העלייה של היכל״, שם) - בכותלי הבית, בשתי שורות
    // (70, 95), כנגד חלונות ההיכל (מקומם - בחירת מודל); הגג, פס הזהב, המעקה וכלה עורב - ברוחב הזה
    const HN_X0 = -71.5, HN_L = 1.5 - HN_X0, HN_C = (HN_X0 + 1.5) / 2, AW_Y = [70, 95];   // the house over the cells: x -71.5..1.5; the aliyah's windows' centres
    // ALIYAH_DOOR_501 (יוני, 10.12.2026, שאלה 66: ״מתג״): THE ALIYAH'S DOOR IN TWO READINGS, in the house's south wall (3 x 8, 67..75):
    //   yachin  - Yachin (Middot 4:3, 24; 819:526): ״והגשר הזה עולה בשפוע עד פתח העלייה של ההיכל, והפתח הזה היה סמוך לקרן דרומית מזרחית של
    //             ההיכל מבחוץ״ - by the house's south-east corner (x -4), the steps rising along all the south roofs to it;
    //   shemaya - R. Shemaya (Middot 4:5; 645:142): ״היכל מעל גגות התאים עד שהוא מגיע בבין קדש הקדשים ובין ההיכל ושם פתח לעליות״ - by
    //             the line between the heichal and the Holy of Holies (x -45); the Meiri there (6033:68): ״ומהלך קצת בדרום״.
    // Both doorways are cut in the wall; the one not chosen is filled. Each its steps (from the south-west corner, x -74, y 52, to its
    // door's west side, 67), its bridge in to the door, its dark plate and the cedar posts inside. Until now one door at x -27.75 (no source)
    // (the aliyah's room ends at x -4.5, the house's east wall, and the aliyah's window at x -9 ends at -7.5: the Yachin door at -7..-4,
    // the nearest to the corner it can be; its cedar posts west of it, pc. Distances - model choices)
    // (the R. Shemaya door: its west side on the line x -45 - on the line itself stand the pispasin's heads and the aliyah's parochot, and
    // its posts east of it; model choices)
    const ADS = { yachin: { x0: -7, x1: -4, x: -5.5, pc: -9.5 }, shemaya: { x0: -45, x1: -42, x: -43.5, pc: -39.5 } };
    for (const k in ADS) Object.assign(ADS[k], { y0: 67, y1: 75, xe: ADS[k].x0 });
    const ADK = { mode: "yachin", parts: {} };   // HEI_WINDOWS_488: the windows over the cells' roofs (west to east; their openings 3 x 2.5 - as the upper storey's)
    // ROOF_502 (יוני, 10.12.2026: ״אתה עושה את זה 6 או 5... לפי השיטות, אין בחירות מודל בדברים האלה״; ״אתה עושה מתג בין היד רמה
    // לתוספות יום טוב״): THE CELLS' ROOF by the storeys' height of the reading chosen - the Tosafot Yom Tov (Middot 4:4): ״היתה בגובה ו'
    // אמות ומסתמא מדה וקצב אחת לשלשת הדיוטאוות״, from the court's floor opposite the otem, the roof at 34; the Yad Ramah (Bava Batra 61a):
    // ״שכשעלה כותל ההיכל חמש אמות שהוא שיעור קומת התא״, from the heichal's floor, the roof at 37 (until 5.0.2 ten amot a storey, the roof at
    // 52 - a model choice). Everything that stands on the roof or reaches it - the outer walls, the parapets, the house's walls over the
    // cells, the walks, the mesibah's steps - is built once for each roof (ROOFS), in its own group, shown by the roof of the reading and
    // the heights in force (ctx2.shared.__cellsRoof, set by ctx2.shared.cellsReading.apply)
    const ROOFS = [32, 34, 37], roofG = {}, roofGN = {};   // CELLS_SPLIT_502: 32 - the Maasei LaMelech's second for the Rambam
    const curRoof = () => (ROOFS.indexOf(ctx2.shared.__cellsRoof) >= 0 ? ctx2.shared.__cellsRoof : 34);
    const ROOF_VAR = [];   // [group, its roof] - each shown with its roof (roofShow)
    const roofShow = () => { const c = curRoof(); for (const [gr, rf] of ROOF_VAR) gr.visible = rf === c; };
    for (const RF of ROOFS) {
      roofG[RF] = new Group(); roofG[RF].name = "cellsRoof" + RF; cellsG.add(roofG[RF]); ROOF_VAR.push([roofG[RF], RF]);
      roofGN[RF] = new Group(); nonRambam.add(roofGN[RF]); ROOF_VAR.push([roofGN[RF], RF]);
      ctx2.layers["cellsRoof" + RF] = { get visible() { return curRoof() === RF; } };
    }
    roofShow();
    const wallBoxIn = (P, w, h, d, x, y, z, s) => { const m = H2.box(P, w, h, d, M2.marble, x, y, z); if (s > 0) cutS.push(m); return m; };
    for (const RF of ROOFS) {
    const RG = roofG[RF], RGN = roofGN[RF];
    // the common walls: the mesibah's (in the south: בית הורדת המים) outer wall, 30..35, from the house's floor (22) to the cells' roof,
    // and the walk's outer wall over it (64..72); the north ones go with the mesibah's pill
    for (const s of [-1, 1]) {
      const mw = wallBoxIn(RGN, 84, RF - 22, 5, -40.5, 22, s * 32.5, s), mu = wallBoxIn(RG, 84, 2, 5, -40.5, RF, s * 32.5, s);   // HOUSE_NARROW_501: 22..the roof, and a parapet over it (until 5.0.0 the walk's wall 52..60); ROOF_502: RF   // 1.9.1: the Rambam's reading has its own double wall there
      outerWalls.push(mw, mu);
      if (s < 0) (ctx2.mesibahCut = ctx2.mesibahCut || []).push(mw, mu);
      // the house's wall over the cells (52..64, the windows' band) and the upper storey's (z 10..16); HEI_WINDOWS_488: from 52 (64), its outer
      // four amot open where the windows are (the splayed reveals and their dark backs, below), the inner two whole
      // HOUSE_NARROW_501: in the south wall the aliyah's door (AD, 3 x 8, 67..75 - "שפתחה של עלייה פתוח לדרום", 4:5) goes through both
      // layers: a piece that meets it is built round it (until 5.0.0 the door was drawn on the outer mass, at |z| 35)
      const cutAround = (w, h, d, x, y, z, R) => {   // ALIYAH_DOOR_501: round each doorway in R
        const x0 = x - w / 2, x1 = x + w / 2, y1 = y + h;
        const r = R.find((q) => !(x1 <= q.x0 || x0 >= q.x1 || y1 <= q.y0 || y >= q.y1));
        if (!r) { if (w > 1e-6 && h > 1e-6) wallBoxIn(RG, w, h, d, x, y, z, s); return; }
        const rest = R.filter((q) => q !== r);
        if (r.x0 > x0) cutAround(r.x0 - x0, h, d, (x0 + r.x0) / 2, y, z, rest);
        if (x1 > r.x1) cutAround(x1 - r.x1, h, d, (r.x1 + x1) / 2, y, z, rest);
        const a0 = Math.max(x0, r.x0), a1 = Math.min(x1, r.x1);
        if (r.y0 > y) cutAround(a1 - a0, r.y0 - y, d, (a0 + a1) / 2, y, z, rest);
        if (y1 > r.y1) cutAround(a1 - a0, y1 - r.y1, d, (a0 + a1) / 2, r.y1, z, rest);
      };
      const wb = (w, h, d, x, y, z) => cutAround(w, h, d, x, y, z, s < 0 ? [] : [ADS.yachin, ADS.shemaya]);
      wb(HN_L, 107 - RF, 2, HN_C, RF, s * 11);
      // its outer four amot: whole, and open at the windows' bands - the house's (HW_Y0..HW_Y1) and the aliyah's two (AW_Y, 2.5 high)
      { const bands = [[HW_Y0, HW_Y1, HW_X]]; for (const y of AW_Y) bands.push([y - 1.25, y + 1.25, HW_X]);
        let y0 = RF;
        for (const [b0, b1, xs] of bands) {
          wb(HN_L, b0 - y0, 4, HN_C, y0, s * 14);
          let x0 = HN_X0; for (const x of xs) { wb(x - 1.5 - x0, b1 - b0, 4, (x0 + x - 1.5) / 2, b0, s * 14); x0 = x + 1.5; } wb(1.5 - x0, b1 - b0, 4, (x0 + 1.5) / 2, b0, s * 14);
          y0 = b1;
        }
        wb(HN_L, 107 - y0, 4, HN_C, y0, s * 14); }
    }
    // the west: the upper storey's west wall, the walk's outer wall and the mass above it, the walk's floor (the cells' roof)
    await tm_yield();   // LOAD_SLICE_R10
    H2.box(RG, 2, 107 - RF, 20, M2.marble, -66.5, RF, 0);   // HEI_WINDOWS_488: from the roof; the outer four amot open at the Holy of Holies' two west windows
    H2.box(RG, 4, HW_Y0 - RF, 20, M2.marble, -69.5, RF, 0);
    outerWalls.push(H2.box(RG, 5, 2, 60, M2.marble, -80, RF, 0));            // x -82.5..-77.5, z -30..30: HOUSE_NARROW_501 - a parapet over the roof (until 5.0.0 the walk's wall 52..60, its piers and a mass over them to 107)
    // (16.12.2026, סריקת ההבהובים: רצפת ההילוך שבמערב ורצפות ההילוך שבצפון ובדרום חפפו בשתי הפינות באותו גובה, בשני גוונים, והבהבו;
    // זו שבמערב - מאית אמה מתחתן)
    H2.box(RG, 6, 0.3, 60, M2.marble, -74.5, RF - 0.26, 0);                      // the west walk's floor (z -30..30)
    ctx2.labels.push({ text: "התאים — שלושים ושמונה, בשלוש קומות", x: -40, y: RF + 2.5, z: 36.5, size: 1.6, layer: "cellsRoof" + RF });
    }   // ROOF_502: the roofs
    H2.box(cellsG, 4, 107 - HW_Y1, 20, M2.marble, -69.5, HW_Y1, 0);
    for (const [z0, z1] of [[-10, -6.5], [-3.5, 3.5], [6.5, 10]]) H2.box(cellsG, 4, HW_Y1 - HW_Y0, z1 - z0, M2.marble, -69.5, HW_Y0, (z0 + z1) / 2);
    for (const m of cutS) cut.push(m);
    ctx2.labels.push({ text: "בית הורדת המים", x: -20, y: 28, z: 28.5, size: 1.1 });
    // the mesibah: the sloped passage in the north (z 26..29), from the north-east corner (y 22) to the cells' roof at the north-west (y 64)
    {
      // 1.5.0 (the user: "המסיבה תבדוק טוב ותאייר מחדש"): a STAIRCASE in the passage (z 26..29), 84 steps of half an amah (Middot 2:3 "כל
      // המעלות שהיו שם רום מעלה חצי אמה"), from the north-east corner (y 22) up to the cells' roof at the north-west (y 64) - and from there
      // the walk on the cells' roofs: "הגיע למערב והפך פניו לדרום, הלך על כל פני מערב עד שהוא מגיע לדרום; הגיע לדרום והפך פניו למזרח, היה
      // מהלך בדרום עד שהוא מגיע לפתחה של עליה" (4:5) - a paved path with a low parapet along the west and the south roofs to the door
      // MESIBAH_READ_502 (יוני, 10.12.2026, 226: ״מתג ואת ר' יהוסף גם״; 228–229): THE MESIBAH BY THREE READINGS (ctx2.shared.mesibahReading,
      // the card's row "המסבה — צורתה"). Until 5.0.2 one staircase of half an amah (Middot 2:3, said of another place - a model choice):
      //  ramp    - a smooth slope along the north, without steps: the Yachin (Middot 4, 38; 819): ״והיה כעין כבש בצד צפון מההיכל. והכבש הזאת
      //            מתחלת להשתפע ועולה״; the Rosh (4:5): ״המסבה זו לא היתה מדרגה עלה כמו בלולים אלא מדרגה חלקה היתה ומהלכת ממזרח למערב על פני
      //            כל הצפון ובקרן צפונית מערבית היו עולים על ראש התא״
      //  spiral  - steps round a pillar in the north-east corner, up to the cells' roof, and from there the walk on the roofs - the Kesef
      //            Mishneh (Beit HaBechirah 4:12): ״פי' מסיבה בנין כמין עמוד חלול עשוי כמו מעלות סביב והעולה בו עולה דרך היקף כן כתב הרד"ק״;
      //            the Melechet Shlomo (4:5) from the Radak: ״והלול בנין עמוד אבנים עשוי מעלות מעלות והעולה בו מקיף והולך סביב העמוד״. The
      //            pillar and the steps within the mesibah's three amot (x -7.5..-4.5) - its size, twelve steps a turn, a model choice
      //  yehosef - R. Yehosef (the Melechet Shlomo 4:5): ״כמין מדרגה היתה עולה ממזרח למערב לאורך התאים ומפני שגגות התאים היו גבוהים הרבה
      //            ולא היה די במדרגה זו... עשה בראשה מדרגה אחרת שהיא הולכת מצפון לדרום ואותה המדרגה לא היתה אלא שלש אמות כרוחב המסבה ואח"כ
      //            בראש אותה המדרגה עשה מדרגה אחרת ממערב למזרח״ - the user's reading (229): the first in the mesibah, up to the cells' roof; the
      //            second on the west roofs, north to south; the third on the south roofs, west to east, to the aliyah's door. How much each
      //            rises he does not say: the two over the roof share what is left to the door (67) equally - a model choice; steps of half an amah
      //  gra     - GRA_MESIBAH_603 (יוני, 14.12.2026: ״לדעת הגר״א... במקום פתח העליה היו כלונסאות... לעלות אל פתח העליה״): באורי הגר״א
      //            (מידות ד, ה; 7509:57): ״הלך כל פני המערב. פי' על גגות התאים כי המסיבה לא היה אלא מצד צפון״ - במערב ובדרום הולכים על
      //            הגגות עצמם, בלי מסבה ובלי מדרגות; ו־7509:58: ״פי' בהכלונסאות היו עולין לעלייה דרך פתח של עליה. ומן העלייה היו עולין
      //            לגגה של עליה״ - הכלונסות שבפתח הן שבהן עולים מן הגגות אל העלייה. במודל: המסבה שבצפון - כבש משופע כבשיטה הראשונה (הגר״א
      //            אינו מפרש את צורתה - שאלה ליוני); הכלונסות לפני הפתח, מגג התאים ועד ראש הבית, ושליבות ביניהן (בחירות מודל - שאלה ליוני)
      const MES = { mode: "ramp", by: { ramp: [], spiral: [], yehosef: [], gra: [] }, notSpiral: [], lidW: [], onChange: [] };
      const MES_YM = (RF) => (RF + 67) / 2;   // R. Yehosef's west flight's top
      const MES_XO = (RF) => Math.ceil(-4.5 - 72 * (RF - 0.25 - 4.2 - 22) / (RF - 22));   // STAIRS_WALK_503: the opening over the mesibah's top, from x -76.5 to here
      ctx2.shared.__MES = MES;
      MES.apply = () => {
        // (the scan of 10.12.2026, 4: in the Rambam's cells the mesibah is his lowest cell - the flights to the door and the roof's opening
        // are as in the slope's reading, whatever is chosen here; the choice comes back with another reading of the cells)
        const CRm = ctx2.shared.cellsReading, eff = CRm && CRm.mode === "rambam" ? "ramp" : MES.mode;
        const on = new Set(MES.by[eff] || []);
        for (const k in MES.by) for (const gq of MES.by[k]) gq.visible = on.has(gq);
        for (const m of MES.notSpiral) m.visible = eff !== "spiral";
        for (const m of MES.lidW) m.visible = eff === "spiral" || !!(CRm && CRm.mode === "rambam");   // STAIRS_WALK_503: הפתח בקרן הצפונית המערבית
        for (const f of MES.onChange) { try { f(MES.mode); } catch (_) {} }
        if (ctx2.requestRender) ctx2.requestRender();
      };
      ctx2.shared.mesibahReading = {
        get mode() { return MES.mode; },
        keys: ["ramp", "spiral", "yehosef", "gra"],
        set(m) { MES.mode = MES.by[m] ? m : "ramp"; MES.apply(); return MES.mode; }
      };
      for (const RF of ROOFS) {
        const n = Math.round((RF - 22) * 2), gR = new Group(), gS = new Group(), gY = new Group();
        roofGN[RF].add(gR, gS, gY); MES.by.ramp.push(gR); MES.by.spiral.push(gS); MES.by.yehosef.push(gY); MES.by.gra.push(gR);   // GRA_MESIBAH_603
        H2.stairs(gR, { width: 3, totalRise: RF - 22, steps: n, dir: "W", x: -4.5, y: 22, z: -28.5, tread: 72 / n, ramp: true });   // the slope
        H2.stairs(gY, { width: 3, totalRise: RF - 22, steps: n, dir: "W", x: -4.5, y: 22, z: -28.5, tread: 72 / n });              // his first flight
        // his second, on the west roofs (x -76..-73), north to south from z -27 to 25.5, and a landing to the third (z 25.5..30)
        const YM = MES_YM(RF), n2 = Math.round((YM - RF) * 2);
        H2.stairs(gY, { width: 3, totalRise: YM - RF, steps: n2, dir: "S", x: -74.5, y: RF, z: -27, tread: 52.5 / n2 });
        H2.box(gY, 3, YM - RF, 4.5, M2.stoneSmooth || M2.marble, -74.5, RF, 27.75);
        // the spiral: a pillar (r 0.45) and the steps round it, each a stone of half an amah, from the floor (22) to the roof, a hole in the roof over it
        const cx = -6, cz = -28.5, ns = Math.round((RF - 22) * 2);
        const pil = new Mesh(new CylinderGeometry(0.45, 0.45, RF - 22 + 1.2, 16), M2.marble);
        pil.position.set(cx, 22 + (RF - 22 + 1.2) / 2, cz); pil.castShadow = pil.receiveShadow = true; gS.add(pil);
        const stepG = new BoxGeometry(1.05, 0.5, 0.62);
        const SM = [];
        for (let i = 0; i < ns; i++) { const th = i * Math.PI / 6; SM.push(m4(cx + 0.97 * Math.cos(th), 22 + i * 0.5 + 0.25, cz + 0.97 * Math.sin(th), 0, -th, 0)); }
        instMesh(gS, stepG, M2.stoneSmooth || M2.marble, SM, true);
        // STAIRS_WALK_503: בראש הלול - משטח ברבע הדרומי־מזרחי של הפתח, בגובה הגג, שממנו יוצאים לגג (עד 5.0.2 ההולך בו לא יכול היה לצאת למעלה)
        H2.box(gS, 1.7, 0.3, 1.8, M2.stoneSmooth || M2.marble, -5.35, RF - 0.25, -27.9);
        // STAIRS_WALK_503 (יוני, 14.12.2026: ״תעשה מצב הליכה לכל המדרגות״): המסיבה יוצאת אל גג התאים בקרן הצפונית המערבית (מידות ד, ה:
        // ״מקרן מזרחית צפונית לקרן צפונית מערבית שבה היו עולים לגגות התאים״) - בגג פתח מעליה (x -76.5..MES_XO), ומעקה בשני צדדיו שעל הגג;
        // עד 5.0.2 הגג היה שלם מעליה, וההולך בה ״קפץ״ אל הגג. מידות הפתח והמעקה - בחירת מודל
        const XO = MES_XO(RF);   // the opening's east edge: where the slope is low enough under the roof for the walker (his eye 3.3)
        for (const gq of [gR, gY]) {
          for (const [w, d, x, z] of [[XO + 73.5, 0.3, (XO - 73.5) / 2, -26.85], [0.3, 3, XO + 0.15, -28.5]]) { const m = H2.box(gq, w, 1.1, d, M2.stoneSmooth || M2.marble, x, RF - 0.1, z); m.userData.walkBarrier = true; }
        }
      }   // ROOF_502: to the roof   // HEI_WINDOWS_488: 60 steps to 52 (84 to 64)   // 1.9.1: not in the Rambam's reading   // 1.9.0: z 27..30 (was 26..29)
      const pathMat = M2.marble.clone(); pathMat.color.multiplyScalar(0.92);
      for (const RF of ROOFS) {   // ROOF_502
        H2.box(roofG[RF], 69, 0.3, 11, pathMat, -42, RF - 0.25, -21.5);                        // the north walk's floor (the cells' roof, z 16..30; 1.9.0: was 16..29)
        { const XO = MES_XO(RF);
          H2.box(roofG[RF], -7.5 - XO, 0.3, 3, pathMat, (XO - 7.5) / 2, RF - 0.25, -28.5);         // STAIRS_WALK_503: מעל המסיבה - עד הפתח שבקרן המערבית
          MES.lidW.push(H2.box(roofG[RF], XO + 76.5, 0.3, 3, pathMat, (XO - 76.5) / 2, RF - 0.25, -28.5)); }     // ...והפתח סגור כשאין שם מסיבה עולה (הלול, הרמב״ם)
        H2.box(roofG[RF], 3, 0.3, 11, pathMat, -6, RF - 0.25, -21.5);                          // MESIBAH_READ_502: its east end, round the spiral's opening (x -7.5..-4.5, z -30..-27)
        MES.notSpiral.push(H2.box(roofG[RF], 3, 0.3, 3, pathMat, -6, RF - 0.25, -28.5));       // the opening's lid in the other readings
        cut.push(H2.box(roofG[RF], 72, 0.3, 14, pathMat, -40.5, RF - 0.25, 23));
      }
      // HEI_WINDOWS_488: from the roofs (52) up to the aliyah's door (67) - steps along the south walk, from its west end eastward to the door
      // (the Yachin, 4:24: "שוב מתחלת גשר משתפע ממערב למזרח, ממעל לגגי תאים הדרומיים... והגשר הזה עולה בשפוע עד פתח העלייה"); thirty of half an amah
      // (ALIYAH_DOOR_501: the steps are built with the door, one flight a reading - below)               // the south walk's floor, to the aliyah's door (1.9.0: into the cutaway itself)
      for (const RF of ROOFS) ctx2.labels.push({ text: "על גגות התאים — למערב ולדרום, עד פתח העלייה", x: -74.5, y: RF + 5, z: 0, size: 1.2, layer: "cellsRoof" + RF });
      // the mesibah's outer wall is its own list and pill (ctx2.mesibahCut) so the passage can be seen from the north
      ctx2.mesibahCut = ctx2.mesibahCut || [];
      // (1.9.0: the mesibah's outer wall and the walk's wall over it are pushed where they are built, with the cells)
      const MB = Array.isArray(ctx2.shared.modelButtons) ? ctx2.shared.modelButtons : (ctx2.shared.modelButtons = []);
      let on = false;
      MB.push({
        id: "hei-mesibah", label: "פתח את המסבה", labelOn: "סגור את המסבה", removal: true, maxDist: 260, layer: "nonRambamCells",
        title: "מסיר את הכותל החיצוני של המסבה שבצפון הבית, כדי לראות את המעבר העולה מקרן מזרחית־צפונית אל גג התאים (מידות ד, ה). כלי צפייה בלבד.",
        anchor: () => (ctx2.camera && ctx2.camera.position.z < -20 ? [-40, 45, -35.5] : null),
        scope: (c) => !!c && /מס(?:י)?בה/.test(c.title),   // PILL_SCOPE_N8: only for the place of the mesibah (not over other views and demonstrations)
        get: () => on,
        set: (v) => { on = !!v; for (const m of ctx2.mesibahCut) m.visible = !on; for (const m of ctx2.shellNorth || []) m.visible = !on; }   // 1.9.1: and the Rambam's north wall
      });
      ctx2.labels.push({ text: "המסבה — עולה מקרן מזרחית צפונית", x: -40, y: 40, z: -30, size: 1.4, layer: "nonRambamCells" });
    }
    // 1.9.2 (the user: "המסיבה לא ברור מה יצא, אמנם רואים מלמעלה אבל אין לי מושג מה זה המסיבה"; "צריך להיות מוסבר במצגת — אולי ע״י
    // צבע צף"): THE MESIBAH IN A FLOATING COLOUR - the place lights it for 15 s (the feature mesibahGlow), drawn over the walls, the house
    // closed: the passage itself as a pale amber body - in the reading chosen in the cells' row: the Rambam's, the lowest cell of its strip
    // (z -30..-27, x -81.5..-5.5, 22..35); the others', the sloped way from the north-east corner up to the roofs at the north-west - and
    // moving chevrons along the Mishnah's way (Middot 4:5): "היה עולה במסבה ופניו למערב, הלך על כל פני הצפון עד שהוא מגיע למערב" - west
    // along the north; "הגיע למערב והפך פניו לדרום" - south along the west roofs; "הגיע לדרום והפך פניו למזרח... עד שהוא מגיע לפתחה של
    // עליה" - east along the south roofs to the aliyah's door, which glows too (aliyahDoor). In the Rambam's reading the climb from his cell
    // to the roofs is a dotted line, without chevrons: he does not say how one went up. Colours, sizes and speed - model choices.
    {
      const mg = new Group();
      mg.visible = false;
      g.add(mg);
      const bodyM = new MeshBasicMaterial({ color: 0xffb21a, transparent: true, opacity: 0.28, depthTest: false, depthWrite: false });
      const edgeM = new LineBasicMaterial({ color: 0xff9a00, transparent: true, opacity: 0.95, depthTest: false });
      const addBody = (parent, w, h, d, x, y, z, rz, rx) => {
        const geo = new BoxGeometry(w, h, d);
        const m = new Mesh(geo, bodyM);
        m.position.set(x, y, z);
        if (rz) m.rotation.z = rz;
        if (rx) m.rotation.x = rx;
        m.renderOrder = 14;
        m.userData.noPick = true;
        parent.add(m);
        const e = new LineSegments(new EdgesGeometry(geo), edgeM);
        e.position.copy(m.position);
        e.rotation.copy(m.rotation);
        e.renderOrder = 15;
        e.userData.noPick = true;
        parent.add(e);
      };
      const rbG = new Group(), stG = new Group();
      mg.add(rbG, stG);
      const rbK = {};   // CELLS_SPLIT_502: the Rambam's - the lowest cell of the strip, by his heights
      for (const rk of Object.keys(HT_RM)) {
        const SO = HT_RM[rk].o, y0 = SO[0], y1 = SO[1] - 1;
        rbK[rk] = new Group(); rbG.add(rbK[rk]);
        addBody(rbK[rk], 76, y1 - y0, 3, -43.5, y0, -28.5);
      }
      const stR = {};   // ROOF_502: the sloped way to each roof
      const MESg = ctx2.shared.__MES;   // MESIBAH_READ_502: the bodies by the mesibah's reading
      for (const RF of ROOFS) {
        const H = RF - 22; stR[RF] = new Group(); stG.add(stR[RF]);
        const gA = new Group(), gSp = new Group(), gW = new Group(); stR[RF].add(gA, gSp, gW);
        addBody(gA, Math.hypot(72, H), 4, 3, -40.5, 22 + H / 2 + 2.3, -28.5, -Math.atan2(H, 72));   // the others': the sloped way, 4 over the steps
        addBody(gSp, 3, H + 2, 3, -6, 22 + (H + 2) / 2, -28.5);                                     // the spiral's column
        const Hw = (RF + 67) / 2 - RF;
        addBody(gW, 3, 4, Math.hypot(52.5, Hw), -74.5, RF + Hw / 2 + 2.3, -0.75, 0, -Math.atan2(Hw, 52.5));   // R. Yehosef's second flight
        if (MESg) { MESg.by.ramp.push(gA); MESg.by.yehosef.push(gA, gW); MESg.by.spiral.push(gSp); MESg.by.gra.push(gA); }
      }
      ctx2.layers.mesibahGlow = mg;
      ctx2.layers.mesibahGlowRB = rbG;
      ctx2.layers.mesibahGlowST = stG;
      ctx2.labels.push(
        ...Object.keys(HT_RM).map((rk) => ({ text: "המסבה", x: -43.5, y: HT_RM[rk].o[1] + 1.5, z: -31, size: 2.2, layers: ["mesibahGlow", "mesibahGlowRB", "cellsHtR_" + rk], onTop: true, box: true })),
        ...ROOFS.map((RF) => ({ text: "המסבה", x: -40.5, y: 22 + (RF - 22) / 2 + 6, z: -31, size: 2.2, layers: ["mesibahGlow", "mesibahGlowST", "cellsRoof" + RF], onTop: true, box: true }))
      );
      // the dotted climb of the Rambam's reading, at the strip's west end
      const WAYS_M = [];   // the ways of the chevrons: [points, the reading's group]
      for (const rk of Object.keys(HT_RM)) {
        const SO = HT_RM[rk].o, yw = SO[0] + 0.45;   // CHEV_FLOOR_503 (הערות יוני 12.2026, ב2 34: ״החצים שיהיו ברצפה לאורך כל ההדגמה״; הסריקה, 41: הם ריחפו בגובה הראש) - על הרצפה
        const dash = new Line(new BufferGeometry().setFromPoints([new Vector3(-80, yw, -28.5), new Vector3(-80, SO[3] + 0.6, -28.5)]),
          new LineDashedMaterial({ color: 0xff9a00, dashSize: 1.3, gapSize: 1.0, transparent: true, opacity: 0.95, depthTest: false }));
        dash.computeLineDistances();
        dash.renderOrder = 15;
        dash.userData.noPick = true;
        rbK[rk].add(dash);
        WAYS_M.push({ grp: rbK[rk], pts: [[-6.5, yw, -28.5], [-80, yw, -28.5]] });                                      // in his cell, westward
      }
      for (const RF of ROOFS) {   // ROOF_502: on each roof
        const R1 = RF + 0.45, R2 = RF + 0.45;   // CHEV_FLOOR_503
        for (const k in ADS) {   // ALIYAH_DOOR_501: on the roofs, up the steps and over the bridge to the door of the reading
          const A = ADS[k];
          const YM2 = (RF + 67) / 2 + 0.45, door3 = [[A.xe, 67.6, 28.5], [A.x, 67.6, 28.5], [A.x, 67.6, 16.6]];   // CHEV_FLOOR_503
          const helix = []; for (let i = 0; i <= (RF - 22) * 2; i++) { const th = i * Math.PI / 6; helix.push([-6 + 1.0 * Math.cos(th), 22.95 + i * 0.5, -28.5 + 1.0 * Math.sin(th)]); }
          WAYS_M.push({ grp: rbG, door: k, rf: RF, pts: [[-80, R1, -28.5], [-80, R1, 28.5], [-74, R1, 28.5], [A.xe, 67.6, 28.5], [A.x, 67.6, 28.5], [A.x, 67.6, 16.6]] },
            { grp: stG, door: k, rf: RF, mode: "ramp", pts: [[-5.5, 22.45, -28.5], [-76.5, R2, -28.5], [-79.5, R2, -28.5], [-79.5, R2, 28.5], [-74, R2, 28.5]].concat(door3) },
            { grp: stG, door: k, rf: RF, mode: "spiral", pts: helix.concat([[-6, R2, -28.5], [-79.5, R2, -28.5], [-79.5, R2, 28.5], [-74, R2, 28.5]], door3) },
            // GRA_MESIBAH_603: על הגגות עד לפני הפתח, ובכלונסות למעלה אל הפתח
            { grp: stG, door: k, rf: RF, mode: "gra", pts: [[-5.5, 22.45, -28.5], [-76.5, R2, -28.5], [-79.5, R2, -28.5], [-79.5, R2, 28.5], [A.x, R2, 28.5], [A.x, R2, 18.2], [A.x, 67.6, 18.2], [A.x, 67.6, 16.6]] },
            { grp: stG, door: k, rf: RF, mode: "yehosef", pts: [[-5.5, 22.45, -28.5], [-76.5, R2, -28.5], [-74.5, R2, -27], [-74.5, YM2, 25.5], [-74.5, YM2, 28.5], [-73, YM2, 28.5]].concat(door3) });
        }
      }
      const chevM = new MeshBasicMaterial({ color: 0xff5a1f, transparent: true, opacity: 0.95, depthTest: false, depthWrite: false });
      const chevG = new ConeGeometry(0.5, 1.3, 3);
      ctx2.shared.__mesGlowM = { bodyM, edgeM, chevM };   // CHEV_FLOOR_503: ההליכה מסתירה את הגופים, ומניחה לכהן להסתיר את הסימנים (למטה, mesibahDemo)
      const SPACING = 5, SPEED = 5;   // amot between chevrons; amot a second
      const UPY = new Vector3(0, 1, 0), qv = new Quaternion(), mm = new Matrix4(), dv = new Vector3(), pv = new Vector3(), one = new Vector3(1, 1, 1);
      for (const W of WAYS_M) {
        W.seg = [];
        W.len = 0;
        for (let i = 0; i + 1 < W.pts.length; i++) {
          const a2 = new Vector3(...W.pts[i]), b2 = new Vector3(...W.pts[i + 1]), L = a2.distanceTo(b2);
          W.seg.push({ a: a2, d: b2.clone().sub(a2).normalize(), L, s0: W.len });
          W.len += L;
        }
        W.n = Math.max(1, Math.floor(W.len / SPACING));
        W.inst = new InstancedMesh(chevG, chevM, W.n);
        W.inst.renderOrder = 16;
        W.inst.frustumCulled = false;
        W.inst.userData.noPick = true;
        W.grp.add(W.inst);
      }
      const t0m = performance.now();
      ctx2.animated.push(() => {
        if (!mg.visible) return;
        const R = ctx2.shared.cellsReading, rb = !R || R.mode === "rambam";
        rbG.visible = rb;
        stG.visible = !rb;
        for (const rk in rbK) rbK[rk].visible = rmKey() === rk;   // CELLS_SPLIT_502
        for (const RF of ROOFS) stR[RF].visible = RF === curRoof();   // ROOF_502
        const off = ((performance.now() - t0m) / 1000) * SPEED;
        for (const W of WAYS_M) {
          if (!W.grp.visible || (W.grp.parent && !W.grp.parent.visible)) continue;
          W.inst.visible = (!W.door || W.door === ADK.mode) && (!W.rf || W.rf === curRoof()) && (!W.mode || !MESg || W.mode === MESg.mode);   // ALIYAH_DOOR_501; ROOF_502; MESIBAH_READ_502
          if (!W.inst.visible) continue;
          for (let i = 0; i < W.n; i++) {
            const s2 = (i * (W.len / W.n) + off) % W.len;
            let sg = W.seg[0];
            for (const q of W.seg) if (s2 >= q.s0) sg = q;
            pv.copy(sg.a).addScaledVector(sg.d, s2 - sg.s0);
            qv.setFromUnitVectors(UPY, dv.copy(sg.d));
            mm.compose(pv, qv, one);
            W.inst.setMatrixAt(i, mm);
          }
          W.inst.instanceMatrix.needsUpdate = true;
        }
      });
      const doorOf = () => ctx2.layers.aliyahDoor;
      ctx2.shared.features = ctx2.shared.features || {};
      ctx2.shared.features.mesibahGlow = { key: "mesibahGlow", isOn: () => mg.visible,
        on: () => { mg.visible = true; const d = doorOf(); if (d) d.visible = true; },
        off: () => { mg.visible = false; const d = doorOf(), ag = ctx2.layers.aliyahGlow; if (d) d.visible = !!(ag && ag.visible); } };
    }
    // 1.4.0 (the user: "הורודס כמתג"): Herod's building - Bava Batra 4a / Sukkah 51b (124, line 74; 108, lines 1317-1318): "במאי בנייה?
    // אמר רבה: באבני שישא ומרמרא. איכא דאמרי: באבני כוחלא, שישא ומרמרא. אפיק שפה ועייל שפה, כי היכי דנקביל סידא. סבר למשעייה
    // בדהבא, אמרו ליה רבנן: שבקיה, דהכי שפיר טפי, דמיחזי כי אידוותא דימא". Rashi (Bava Batra 4a): "שישא - שיש ירוק", "ומרמרא - שיש
    // לבן", "כוחלא - שיש צבוע כעין כחול", "אידוותא דימא - גלי הים"; (Sukkah 51b) "כגלי הים שהאבנים משונים במראיהן זו מזו והעינים
    // המסתכלות בהן שוטטות ונראות כאילו גלי הים הם נדים ונעים". From 1.4.0 to 1.9.4 the reading dressed THE HEICHAL'S WALLS in
    // courses of the three marbles.
    // 1.9.5 (a remark sent on to the user, 11.11.2026: "בבנין הורדוס השיש הצבוע לא הי' בקירות ההיכל... השיש כגלי הים הי' בריצפה";
    // the user: "להסיר את שיטת הקירות, ולהעביר לרצפה"): the walls keep their stone in every reading, and the reading lays the three
    // marbles in THE AZARAH'S FLOOR (the pieces of 30-courts.js, ctx2.herodFloor) - the Rambam, Beit HaBechirah 1:10 "ומרצפין את כל
    // העזרה באבנים יקרות" (337, line 12), Har HaMoriah there "כוונתו באבני שיש" (5474, line 25). That the coloured marble was in the
    // floor - by Shoshanei Yaakov (8031:2754) and the Aruch (7550:4119), verified in Otzaria; the card cites them. The floor: slabs
    // of two amot in the three marbles, their rows waving like the sea (the slabs' size and the rows' wave - model choices).
    await tm_yield();   // LOAD_SLICE_R10
    const herodFloorTex = (() => {
      const SZ = 1024, N = 12, T = SZ / N;   // the tile is 24 amot: 12 x 12 slabs of 2 amot
      const cv = document.createElement("canvas");
      cv.width = cv.height = SZ;
      const c = cv.getContext("2d");
      const MARBLE = [["#f1eee7", "#e2ddd0"], ["#a9c0a2", "#8ea886"], ["#9db4d0", "#839dbd"]];   // white, green, blue
      for (let i = 0; i < N; i++) {
        const wave = Math.round(1.6 * Math.sin((2 * Math.PI * i) / N));   // the rows wave across the tile (one wave a tile: it joins itself)
        for (let j = 0; j < N; j++) {
          const kind = (((j + wave) % 3) + 3) % 3, x = i * T, y = j * T;
          const [a, b2] = MARBLE[kind];
          const gr = c.createLinearGradient(x, y, x + T, y + T);
          gr.addColorStop(0, a); gr.addColorStop(0.35 + hash(i * 7.3 + j * 3.1) * 0.3, b2); gr.addColorStop(1, a);
          c.fillStyle = gr; c.fillRect(x, y, T, T);
          for (let v = 0; v < 5; v++) {   // the veins of the marble
            c.strokeStyle = kind === 0 ? "rgba(150,140,125,0.22)" : "rgba(255,255,255,0.26)";
            c.lineWidth = 1 + hash(v + i * 1.7 + j) * 1.4;
            c.beginPath();
            let px = x + hash(v * 3.3 + i + j * 2.9) * T, py = y + hash(v * 5.1 + j + i * 0.7) * T;
            c.moveTo(px, py);
            for (let k = 0; k < 4; k++) { px += (hash(k + v + i * 2.1) - 0.4) * 30; py += (hash(k * 2.2 + v + j) - 0.5) * 24; c.lineTo(Math.min(x + T, Math.max(x, px)), Math.min(y + T, Math.max(y, py))); }
            c.stroke();
          }
          c.fillStyle = "rgba(60,55,45,0.5)"; c.fillRect(x, y, T, 1.5); c.fillRect(x, y, 1.5, T);   // the joints
        }
      }
      const tx = new CanvasTexture(cv);
      tx.wrapS = tx.wrapT = RepeatWrapping; tx.anisotropy = 8; tx.colorSpace = SRGBColorSpace; tx.repeat.set(1 / 24, 1 / 24);
      return tx;
    })();
    const herodFloorMat = new MeshStandardMaterial({ map: herodFloorTex, roughness: 0.3, metalness: 0.03, envMapIntensity: 0.9 });
    const herodPairs = (ctx2.herodFloor || []).map((m) => [m, m.material]);
    ctx2.shared.herod = { on: false, mat: herodFloorMat, get() { return this.on; }, set(on) { this.on = !!on; herodPairs.forEach(([m, b]) => { m.material = this.on ? herodFloorMat : b; });
      (ctx2.herodDyn || []).forEach((m) => { m.material = this.on ? herodFloorMat : (m.userData.herodBase || m.material); }); } };   // KIYOR_PLACE_470: the pave refilled round the laver's well (30-courts.js kiyorFill)
    ctx2.herodAdd = () => {};   // (1.9.5: the house's outer faces keep their stone - nothing joins the swap any more)
    // HEROD_RELIEF_B2 (fix-b2, 22.11.2026 - the user's decision 78): "אפיק שפה ועייל שפה, כי היכי דנקביל סידא" (Bava Batra 4a, 124:74;
    // Sukkah 51b, 108:1318); Rashi (Sukkah 51b, 2163:2425): "אפיק שפה - שורה של אבנים נכנסה ושורה יוצאה". A reading of its own (ctx2.shared.
    // herodRelief.set, off by default): on the house's outer faces every other course of stones stands out. The courses' height (two
    // amot), how far a course stands out (0.15), and which faces (the house's four, from the heichal's floor up) - model choices.
    {
      const RG = new Group(); RG.name = "herodRelief"; RG.visible = false; g.add(RG); ctx2.layers.herodRelief = RG;
      const parts = { keep: [], cutS: [], front: [] };
      const band = (list, x0, x1, z0, z1, y0, y1) => { const geo = new BoxGeometry(Math.max(0.05, x1 - x0), y1 - y0, Math.max(0.05, z1 - z0)); geo.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); list.push(geo); };
      const CH = 2, OUT = 0.15, TOP = 110.5;   // the house's top: the gold band (110.5; the 100 amot are counted from the court's floor, 16)
      // ROOF_502: the house's three faces once for each roof (the course that meets it - on the cells' outer wall or on the house's own)
      const facesOf = {}; for (const RF of ROOFS) facesOf[RF] = { keep: [], cutS: [] };
      for (let y = F; y + CH <= TOP + 0.01; y += 2 * CH) {
        const y1 = y + CH;
        // HOUSE_NARROW_501: up to the cells' roofs on the cells' outer wall, over it on the house's own walls (|z| 16, x -71.5)
        for (const RF of ROOFS) {
          const lo = y1 <= RF + 0.01, HZ = lo ? 35 : 16, HX = lo ? -82.5 : HN_X0, P = facesOf[RF];
          band(P.keep, HX, 1.5, -HZ - OUT, -HZ, y, y1);                 // the house's north face
          band(P.cutS, HX, 1.5, HZ, HZ + OUT, y, y1);                   // its south face (into the cutaway)
          band(P.keep, HX - OUT, HX, -HZ, HZ, y, y1);                   // its west face
        }
        band(parts.keep, 1.5, 17.5, -50 - OUT, -50, y, y1);               // the ulam's north end
        band(parts.cutS, 1.5, 17.5, 50, 50 + OUT, y, y1);                 // its south end
        // RELIEF_WIN_503 (הערות יוני 12.2026, ב2 52: ״שורה נכנסת ושורה יוצאת — נכנס גם לתוך החלונות וחוסם אותם באמצע״): בחזית האולם השורה
        // הבולטת נקטעת כנגד כל חלון ומסגרתו (החלונות - ULAM_GLASS_420 למעלה: אותן עמודות ושורות)
        const WCOLS = [[18.6, 4], [24.6, 4], [30.6, 4], [37, 2], [42, 2], [46.75, 1.6]], WROWS = [26, 40, 54, 68, 82, 96], WWH = 6;
        const frontBand = (z0, z1) => {
          const gaps = [];
          for (const yb of WROWS) { if (yb + WWH + 0.4 <= y || yb - 0.4 >= y1) continue; for (const sd of [-1, 1]) for (const [zc, WW] of WCOLS) { if (yb < 72 && zc - WW / 2 - 0.4 < 15.4) continue; const a = sd * zc - WW / 2 - 0.4, b = sd * zc + WW / 2 + 0.4; if (b > z0 && a < z1) gaps.push([Math.max(z0, a), Math.min(z1, b)]); } }
          gaps.sort((p, q) => p[0] - q[0]);
          let zz = z0;
          for (const [a, b] of gaps) { if (a - zz > 0.05) band(parts.front, 17.5, 17.5 + OUT, zz, a, y, y1); zz = Math.max(zz, b); }
          if (z1 - zz > 0.05) band(parts.front, 17.5, 17.5 + OUT, zz, z1, y, y1);
        };
        frontBand(-50, -10);             // the ulam's front, beside its opening (20 wide, 40 high)
        frontBand(10, 50);
        if (y >= F + 40) frontBand(-10, 10);
      }
      const mk = (list, par) => { const m = new Mesh(mergeGeometries(list), M2.marble); m.castShadow = true; m.receiveShadow = true; m.userData.noPick = true; (par || RG).add(m); return m; };
      mk(parts.keep);
      cut.push(mk(parts.cutS));
      for (const RF of ROOFS) { const sub = new Group(); RG.add(sub); ROOF_VAR.push([sub, RF]); mk(facesOf[RF].keep, sub); cut.push(mk(facesOf[RF].cutS, sub)); }
      roofShow();
      ulamFrontCut.push(mk(parts.front));
      ctx2.labels.push({ text: "״אפיק שפה ועייל שפה״ — שורה של אבנים נכנסה ושורה יוצאה (בבא בתרא ד.; רש״י סוכה נא:)", x: 20, y: F + 70, z: -40, size: 2.4, layer: "herodRelief" });
      ctx2.shared.herodRelief = { on: false, set(v) { this.on = !!v; RG.visible = this.on; if (ctx2.requestRender) ctx2.requestRender(); return this.on; } };
    }
    // 1.9.5 (a remark sent on to the user, 11.11.2026: "בגג ההיכל המעקות לא חופפים"; the user: "מצוין"): ONE RING. Until 1.9.4 the
    // house's top was pieced together: the facade's wall rose to 115 as its own parapet, five amot thick, with a gold band of its own at
    // 99..102, while the other sides had the gold band at 110.5..112 and a thin parapet on it; the west parapet ended short of the north
    // and the south ones (an open slit at both corners), and the parapets of the ulam's ends stood beside the facade's end, off its
    // line. Now the facade's wall ends under the gold band like every other wall, the band runs round the facade too, and one parapet
    // stands on the band's edge all round the roof, its corners closed: three amot and the spikes over it (the Tanna Kamma), or four
    // amot (R. Yehuda) - Middot 4:6. A piece hides with what stands under it: the ulam's with the ulam's ceiling (ulamOpenCut), the
    // facade's with the front (ulamFrontCut), the south side's with the house's cutaway (cut). mkRing builds a ring at a height - the
    // roof's (112) and the one over the Abarbanel's twenty amot (132, below).
    const KO_SETS = [], KO_IRON = new MeshStandardMaterial({ color: 0x55585e, metalness: 0.55, roughness: 0.5 });   // KO_SHAPE_441
    const KO_GOLD = M2.gold || new MeshStandardMaterial({ color: 0xd2ab3e, metalness: 0.85, roughness: 0.3 }), KO_LEAD = new MeshStandardMaterial({ color: 0x6d7076, metalness: 0.4, roughness: 0.6 });   // KO_JOSEPHUS_501
    const parTK = new Group(), parRY = new Group();
    g.add(parTK);
    g.add(parRY);
    parRY.visible = false;
    ctx2.layers = ctx2.layers || {};
    ctx2.layers.parapetTK = parTK;
    ctx2.layers.parapetYehuda = parRY;
    const mkRing = (parent, y0, h, spikes, lists) => {
      const gS = new Group(), gUN = new Group(), gUS = new Group(), gF = new Group();
      parent.add(gS); parent.add(gUN); gS.add(gUS); parent.add(gF);
      const segs = new Map();
      const piece = (grp, x0, x1, z0, z1) => {
        H2.box(grp, x1 - x0, h, Math.abs(z1 - z0), M2.marble, (x0 + x1) / 2, y0, (z0 + z1) / 2);
        if (!segs.has(grp)) segs.set(grp, []);
        return segs.get(grp);
      };
      // the west side, whole, with both its corners
      // HOUSE_NARROW_501: the ring round the narrow house (its faces |z| 16, x -71.5; the band's edge 1.5 out) - until 5.0.0 round the 70
      piece(parent, -72.85, -71.95, -17.35, 17.35).push({ x1: -72.4, z1: -16.9, x2: -72.4, z2: 16.9, y: y0 + h });
      for (const [sg, gB, gU] of [[-1, parent, gUN], [1, gS, gUS]]) {
        piece(gB, -71.95, 1.85, sg * 16.45, sg * 17.35).push({ x1: -70.4, z1: sg * 16.9, x2: 1.4, z2: sg * 16.9, y: y0 + h });       // the house's side, from the west parapet to the wing's return
        piece(gU, 0.95, 1.85, sg * 17.35, sg * 50.15).push({ x1: 1.4, z1: sg * 18.9, x2: 1.4, z2: sg * 48.6, y: y0 + h });             // the return over the wing's west face
        piece(gU, 0.95, 12.5, sg * 50.15, sg * 51.05).push({ x1: 1.4, z1: sg * 50.6, x2: 11.4, z2: sg * 50.6, y: y0 + h });            // the ulam's end
        piece(gF, 12.5, 17.65, sg * 50.15, sg * 51.05).push({ x1: 13.4, z1: sg * 50.6, x2: 17.4, z2: sg * 50.6, y: y0 + h });          // ... and its part over the facade's wall
      }
      piece(gF, 17.65, 18.55, -51.05, 51.05).push({ x1: 18.1, z1: -50.6, x2: 18.1, z2: 50.6, y: y0 + h });                             // the facade, whole, with both its corners
      if (spikes) {
        // KO_SHAPE_441 (the user 25.11.2026, of the shapes of kalah orev: "תעשה גם את 7 הפתוחה"): the reading of its form (the row "צורת
        // כליא עורב", ctx2.shared.kalaOrevShape): "rambam" (the default) - "וטס של ברזל כמו סיף גבהו אמה על גבי המעקה סביב" (the Rambam,
        // Beit HaBechirah 4:3, 337:64; the Bartenura, 643:198): an iron blade an amah high along the parapet's top (until now gold spikes there - a model
        // choice); "rashi" - "טבלאות של ברזל אמה על אמה ובהן מסמרות גבוהין אמה... ומחפין בהן ראש הגג של היכל" (Rashi, Arachin 6a): nails
        // along the parapet's top too (the Tiferet Yisrael: "כל שטח הגג וראש המעקה"), and the roof's plates (KO_ROOF, below); "aruch" - "עשו
        // צורה להבריח העופות מגג ההיכל" (the Aruch, in the Tosafot): figures on the roof (KO_ROOF), nothing on the parapet. The blade's
        // thickness, the nails' spacing and the figures' form - model choices.
        const bG = new BoxGeometry(1, 1, 0.08), nG = new ConeGeometry(0.05, 1, 4, 1, true);
        bG.translate(0, 0.5, 0); nG.translate(0, 0.5, 0);
        // KO_JOSEPHUS_501 (יוני, 9.12.2026: ״תשנה לזהב ותכתוב שזה יוסף בן מתתיהו״; 17:20: ״התכוונתי לכליא עורב בדומה למסך הבחירה ולא
        // שפיצים על כל הגג״): "josephus" - ״ועל ראש כפתו היו נעוצים ווי זהב מוחדים״ (מלחמת היהודים ה, ה, ו, 3137:657); ״השפודים אשר על
        // גג ההיכל עם קרקעיותיהם העשויות עופרת״ (ו, ה, א, 3137:742): שורה של ווי זהב על ראש המעקה, סביב, כל אחד על בסיס עופרת - כתמונת
        // מסך הבחירה (unified/background.svg). מקומם, גובהם (אמה) וצפיפותם (אחד לאמה) - בחירת מודל. (עד כאן - ווי זהב על כל שטח הגג)
        const jG = new ConeGeometry(0.11, 1, 8, 1); jG.translate(0, 0.12 + 0.5, 0);
        const lG = new CylinderGeometry(0.15, 0.18, 0.12, 10); lG.translate(0, 0.06, 0);
        for (const [grp, sl] of segs) {
          const gBl = new Group(), gNa = new Group(), gJo = new Group();
          gBl.name = "ko-blade"; gNa.name = "ko-nails"; gJo.name = "ko-gold"; gNa.visible = gJo.visible = false;
          grp.add(gBl, gNa, gJo);
          KO_SETS.push([gBl, "rambam"], [gNa, "rashi"], [gJo, "josephus"]);
          const bm = [], nm = [], jm = [];
          for (const l of sl) {
            const dx = l.x2 - l.x1, dz = l.z2 - l.z1, L = Math.hypot(dx, dz);
            const mm = new Matrix4().makeRotationY(-Math.atan2(dz, dx));
            mm.scale(new Vector3(L + 0.9, 1, 1));
            mm.setPosition((l.x1 + l.x2) / 2, l.y, (l.z1 + l.z2) / 2);
            bm.push(mm);
            const n = Math.max(2, Math.floor(L / 0.5) + 1);
            for (let i = 0; i < n; i++) { const t = i / (n - 1); for (const off of [-0.22, 0.22]) { const ox = -dz / (L || 1) * off, oz = dx / (L || 1) * off; nm.push(m4(l.x1 + dx * t + ox, l.y, l.z1 + dz * t + oz)); } }
            const nj = Math.max(2, Math.round(L) + 1);   // KO_JOSEPHUS_501: one to an amah, in the parapet's middle
            for (let i = 0; i < nj; i++) { const t = i / (nj - 1); jm.push(m4(l.x1 + dx * t, l.y, l.z1 + dz * t)); }
          }
          const ib = instMesh(gBl, bG, KO_IRON, bm, false), inl = instMesh(gNa, nG, KO_IRON, nm, false);
          const ij = instMesh(gJo, jG, KO_GOLD, jm, false), il = instMesh(gJo, lG, KO_LEAD, jm, false);
          ib.userData.noPick = inl.userData.noPick = ij.userData.noPick = il.userData.noPick = true;
        }
      }
      if (lists) {
        cut.push(gS);
        ctx2.ulamOpenCut.push(gUN, gUS);
        ulamFrontCut.push(gF);
      }
      return { gS, gUN, gUS, gF };
    };
    await tm_yield();   // LOAD_SLICE_R10
    mkRing(parTK, 112, 3, true, true);    // maakeh 3 amot (112..115) and an amah of kalah orev over it
    mkRing(parRY, 112, 4, false, true);   // "לא היה כלה עורב עולה מן המדה, אלא ארבע אמות היה מעקה" (112..116), R. Yehuda
    // 1.4.0 (the user): "120 אמה" - the Abarbanel (I Kings 8:10, after Josephus): the house 120 high. An extra band of 20 amot over the
    // roof (115..135) with its own parapet, in ctx2.layers.height120 (off; the opinions table); the Mishnah's 100 (Middot 4:6) stays the default.
    const h120 = new Group();
    h120.visible = false;
    g.add(h120);
    ctx2.layers = ctx2.layers || {};
    ctx2.layers.height120 = h120;
    // 1.9.5: on the house's own plan (the house 70 wide, the ulam 100), from the roof's gold band up twenty amot, a gold band and a
    // ring of the parapet's reading over it (132..136 - the hundred and twenty with the parapet, as the Mishnah's hundred). Until 1.9.4
    // a block 100 x 70 stood on the old parapet's top (115) with parapets of its own to 138, the eastern one hanging over the wings.
    H2.box(h120, HN_L, 18.5, 32, M2.marble, HN_C, 112, 0);   // HOUSE_NARROW_501: on the narrow house (until 5.0.0 84 x 70)
    H2.box(h120, 16, 18.5, 100, M2.marble, 9.5, 112, 0);
    H2.box(h120, 0.78 - (HN_X0 - 1.5), 1.5, 35, M2.gold, (0.78 + HN_X0 - 1.5) / 2, 130.5, 0);
    H2.box(h120, 17.9, 1.5, 102.4, M2.gold, 9.75, 130.5, 0);
    const h120TK = new Group(), h120RY = new Group();
    h120.add(h120TK); h120.add(h120RY);
    mkRing(h120TK, 132, 3, true, false);
    mkRing(h120RY, 132, 4, false, false);
    // KO_ROOF (KO_SHAPE_441): over the roof inside the parapet (the house x -82.95..17.65, z +-35.45; the ulam x 0.95..17.65, z +-50.15),
    // at its height y - for Rashi iron plates and nails (two to an amah), for the Aruch eight figures (a pole, a round cap and strips of
    // cloth round its top, the field-guards' kind: "כדרך שעושין עכשיו שומרי זרעים"); in the reading of the parapet (parTK / h120TK) only.
    const koRoof = (parent, y) => {
      const gN = new Group(), gA = new Group();
      gN.name = "ko-roof-nails"; gA.name = "ko-roof-figures"; gN.visible = gA.visible = false;
      parent.add(gN, gA);
      KO_SETS.push([gN, "rashi"], [gA, "aruch"]);
      const rects = [[-71.95, 0.95, -16.45, 16.45], [0.95, 17.65, -50.15, 50.15]];   // HOUSE_NARROW_501 (until 5.0.0 the house's part 70 wide)
      for (const [x0, x1, z0, z1] of rects) { const pl = H2.box(gN, x1 - x0, 0.1, z1 - z0, KO_IRON, (x0 + x1) / 2, y, (z0 + z1) / 2); pl.castShadow = false; pl.userData.noPick = true; }
      const nG = new ConeGeometry(0.05, 1, 4, 1, true); nG.translate(0, 0.5, 0);
      const mats = [];
      for (const [x0, x1, z0, z1] of rects) for (let x = x0 + 0.35; x < x1; x += 0.7) for (let z = z0 + 0.35; z < z1; z += 0.7) mats.push(m4(x, y + 0.1, z));
      const inl = instMesh(gN, nG, KO_IRON, mats, false); inl.userData.noPick = true;
      const wood = new MeshStandardMaterial({ color: 0x6b4a2a, roughness: 0.9 }), cloth = new MeshStandardMaterial({ color: 0x7a1f1f, roughness: 0.95, side: DoubleSide });
      for (const [x, z] of [[-64, -9], [-64, 9], [-42, -9], [-42, 9], [-20, -9], [-20, 9], [9, -38], [9, 38]]) {   // HOUSE_NARROW_501: on the narrow roof
        // (no cross-bar: a pole, a round cap on it and six strips of cloth hanging round its top, each turned its own way)
        const pole = H2.box(gA, 0.25, 5, 0.25, wood, x, y, z);
        const cap = new Mesh(new CylinderGeometry(0.9, 0.9, 0.15, 16), wood); cap.position.set(x, y + 5.05, z);
        pole.userData.noPick = cap.userData.noPick = true; gA.add(cap);
        for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + 0.3, st = new Mesh(new PlaneGeometry(0.3, 1.6), cloth); st.position.set(x + Math.cos(a) * 0.8, y + 4.15, z + Math.sin(a) * 0.8); st.rotation.y = -a; st.userData.noPick = true; gA.add(st); }
      }
    };
    koRoof(parTK, 112);
    koRoof(h120TK, 132);
    ctx2.shared.kalaOrevShape = { mode: "rambam", set(m) { this.mode = ["rashi", "aruch", "josephus"].includes(m) ? m : "rambam"; for (const [o, k] of KO_SETS) o.visible = k === this.mode; if (ctx2.requestRender) ctx2.requestRender(); return this.mode; } };
    const applyTop = () => {
      const ry = ctx2.shared.parapet.mode === "yehuda", hi = h120.visible;
      parTK.visible = !ry && !hi; parRY.visible = ry && !hi;
      h120TK.visible = !ry; h120RY.visible = ry;
      if (ctx2.__shellPar) { ctx2.__shellPar.tk.visible = !ry; ctx2.__shellPar.ry.visible = ry; }
    };
    ctx2.shared.parapet = { mode: "tk", set(m) { this.mode = m === "yehuda" ? "yehuda" : "tk"; applyTop(); } };
    ctx2.shared.height120 = { get: () => h120.visible, set: (on) => { h120.visible = !!on; applyTop(); } };
    applyTop();
    ctx2.labels.push({ text: "תוספת עד 120 אמה — אברבנאל, יוסף בן מתתיהו", x: -32, y: 126, z: 18, size: 1.6, layer: "height120" });
    // CEIL_LAYERS_700 (בקשה שהעביר יוני, 18.12.2026 13:03: ״אמה כיור ואמתיים בית דילפה... אם כהרמב״ם שבית דילפה הוא תקרה כפולה או
    // הפירוש שהם קורות שתומכות את התקרה שמעליו״; יוני 13:09: ״א מתג ג שיטות, ב גם בעלייה, ג... אולי שלט קטן״): שכבות התקרה כלשון המשנה
    // (מדות ד, ו; 89:33): ״אמה כיור, ואמתים בית דלפה, ואמה תקרה, ואמה מעזיבה״ - בתקרת ההיכל (62..67) ובתקרת העלייה (107..112), בשלוש
    // שיטות (ctx2.shared.ceilReading): rambam - פיה״מ (573:57): ״וכיור הוא פיתוח וההחפירות שמפתחים הבנאים בסיד ובאבנים״, ״לעשות לבית
    // שני קרויים קירוי למעלה מחבירו ונותנים בין שניהם מעט הרחקה וקורים אותו החלל בית הדילפה״; bart - הברטנורא (643:194-196): ״הקורה
    // התחתונה של תקרה היתה עביה אמה... טוחה בזהב ומצירת ציורים נאים נקראת כיור״, ״הקורות העליונות הנשענות על הקורה התחתונה היה עבין
    // שתי אמות״, ״תקרה. הנסרים שנותנין על הקורות היו עבין אמה״; yachin - היכין (819:584, 586, 588): ״פטורי ציצים של גיפס מוזהבים היו כמו
    // שפה גבוה אמה ממעל להמ׳ אמה... סביב״, ״קורות רחבות, עבות בגובה ב׳ אמות, שהיה שוכבות על אורך הכותלים סביב״, ״ואמה תקרה הנסרים
    // המונחים על המויער לאטטען״. כל שכבה בצפון ובדרום לחוד - הדרומית בחתך (״פתח את ההיכל״), ובחתך רואים את השכבות; התוויות בקצה המזרחי
    // של החתך. עד כאן: לוח זהב ומעליו מילוי שיש אחד. הצבעים, רוחב הקורות והמרווחים, ציורי הכיור ועובי שני הקירויים - בחירת מודל
    const CEIL_R = ["rambam", "bart", "yachin"], CEIL_G = { rambam: [], bart: [], yachin: [] };
    {
      const tex = (draw, rep) => { const cv = document.createElement("canvas"); cv.width = cv.height = 256; draw(cv.getContext("2d")); const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(rep[0], rep[1]); t.anisotropy = 4; return t; };
      // CEIL_GOLD_702 (29.12.2026, מעבר על כל ההדגמות): מתוך ההיכל ומתוך קודש הקדשים נראתה התקרה כריבוע שחור (מתכת הפונה למטה, שאין מה שישתקף בה) - גם כשהכתובית אומרת ״עד שמגיע לשמי קורה״.
      // עכשיו רואים את הכיור: ריבועים שקועים במסגרת מדורגת, ובכל אחד שושן פתוח, בזהב עמום מן הכתלים. ״פיתוח וההחפירות״ - כהסבר הרמב״ם שלמעלה; ציור הפיתוח - בחירת מודל
      const carved = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 512; const c = cv.getContext("2d"), G = (k) => `rgb(${Math.min(255, Math.round(232 * k))},${Math.min(255, Math.round(184 * k))},${Math.min(255, Math.round(88 * k))})`;
        const poly = (k, P) => { c.fillStyle = G(k); c.beginPath(); P.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); };
        const bev = (o, d, lit, sh) => { const m = 512 - o, i = o + d, n = m - d; poly(lit, [[o, o], [m, o], [n, i], [i, i]]); poly((lit + sh) / 2 + 0.06, [[o, o], [i, i], [i, n], [o, m]]); poly(sh, [[o, m], [i, n], [n, n], [m, m]]); poly((lit + sh) / 2 - 0.06, [[m, o], [m, m], [n, n], [n, i]]); };
        c.fillStyle = G(0.8); c.fillRect(0, 0, 512, 512); bev(0, 10, 1.05, 0.5); bev(30, 20, 0.46, 1.04); poly(0.66, [[50, 50], [462, 50], [462, 462], [50, 462]]); bev(58, 9, 1.02, 0.48); bev(74, 12, 0.44, 0.98); poly(0.54, [[86, 86], [426, 86], [426, 426], [86, 426]]);
        const leaf = (x, y, a, L, W, k) => { c.save(); c.translate(x, y); c.rotate(a); const g = c.createLinearGradient(0, -W, 0, W); g.addColorStop(0, G(k * 1.12)); g.addColorStop(0.46, G(k)); g.addColorStop(0.54, G(k * 0.7)); g.addColorStop(1, G(k * 0.52)); c.fillStyle = g; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(L * 0.25, -W, L * 0.72, -W, L, 0); c.bezierCurveTo(L * 0.72, W, L * 0.25, W, 0, 0); c.fill(); c.strokeStyle = G(0.28); c.lineWidth = 2.5; c.stroke(); c.restore(); };
        for (let k = 0; k < 8; k++) leaf(256, 256, k * Math.PI / 4 + Math.PI / 8, 158, 30, 0.78); for (let k = 0; k < 8; k++) leaf(256, 256, k * Math.PI / 4, 142, 40, 1.0);
        { const g = c.createRadialGradient(246, 244, 3, 256, 256, 36); g.addColorStop(0, G(1.2)); g.addColorStop(0.7, G(0.85)); g.addColorStop(1, G(0.42)); c.fillStyle = g; c.beginPath(); c.arc(256, 256, 34, 0, Math.PI * 2); c.fill(); }
        for (const [x, y, a] of [[92, 92, Math.PI / 4], [420, 92, Math.PI * 3 / 4], [420, 420, -Math.PI * 3 / 4], [92, 420, -Math.PI / 4]]) for (const d of [-0.62, 0, 0.62]) leaf(x, y, a + d, d ? 54 : 68, d ? 11 : 15, 0.9);
        const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(12 / 61, 0.2); t.anisotropy = 8; return t; })();   // (ריבוע של חמש אמות: המרקם נמדד באמות)
      const painted = tex((c) => { c.fillStyle = "#d4af4c"; c.fillRect(0, 0, 256, 256); c.fillStyle = "#8c2a22"; c.fillRect(0, 100, 256, 56);   // gold, a painted band of palms and flowers
        c.fillStyle = "#2f5a3a"; for (let x = 16; x < 256; x += 48) { c.beginPath(); c.moveTo(x, 150); c.quadraticCurveTo(x + 12, 104, x + 24, 150); c.fill(); }
        c.fillStyle = "#e9d48a"; for (let x = 40; x < 256; x += 48) { c.beginPath(); c.arc(x, 128, 9, 0, Math.PI * 2); c.fill(); } }, [1 / 2.9, 1 / 2.9]);
      const plaster = tex((c) => { c.fillStyle = "#cfc6b4"; c.fillRect(0, 0, 256, 256); let q = 5; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647;
        for (let k = 0; k < 4000; k++) { c.fillStyle = rn() > 0.5 ? "rgba(120,110,95,0.35)" : "rgba(240,232,215,0.35)"; c.fillRect(rn() * 256, rn() * 256, 1 + rn() * 2, 1 + rn() * 2); }
        for (let k = 0; k < 40; k++) { c.fillStyle = "rgba(150,140,125,0.6)"; c.beginPath(); c.arc(rn() * 256, rn() * 256, 4 + rn() * 9, 0, Math.PI * 2); c.fill(); } }, [8, 3]);
      const mCarved = new MeshStandardMaterial({ map: carved, metalness: 0.35, roughness: 0.45, color: 0xffffff, emissive: 0xffffff, emissiveMap: carved, emissiveIntensity: 0.34 });
      const mPainted = new MeshStandardMaterial({ map: painted, metalness: 0.25, roughness: 0.5, color: 0xffffff, emissive: 0xffffff, emissiveMap: painted, emissiveIntensity: 0.34 });
      const mPlaster = new MeshStandardMaterial({ map: plaster, bumpMap: plaster, bumpScale: 0.6, roughness: 1, color: 0xffffff });
      const mGyps = new MeshStandardMaterial({ color: 0xe8c25a, metalness: 0.4, roughness: 0.45, emissive: 0x8a6a28, emissiveIntensity: 0.45 }), mUnder = M2.gold.clone(); mUnder.emissive.setHex(0x9a7430); mUnder.emissiveIntensity = 0.55;   // CEIL_GOLD_702
      const X0 = -65.5, X1 = -4.5, XL = X1 - X0, XC = (X0 + X1) / 2, ZW = 10;
      const sets = [];
      const layerBoxes = (G, y0) => {   // returns a function that adds a box per half (north into G.n, south into G.s)
        return (w, h, xc, y, zc, zh, m) => {   // zc - centre, zh - depth in z (both halves cut at z 0)
          const z0 = zc - zh / 2, z1 = zc + zh / 2;
          if (z1 > 0) { const a0 = Math.max(0, z0); H2.box(G.n, w, h, z1 - a0, m, xc, y, (a0 + z1) / 2); }
          if (z0 < 0) { const a1 = Math.min(0, z1); H2.box(G.s, w, h, a1 - z0, m, xc, y, (z0 + a1) / 2); }
        };
      };
      for (const y0 of [62, 107]) {
        for (const r of CEIL_R) {
          const G = { n: new Group(), s: new Group() }; G.n.name = "ceil_" + r + "_" + y0 + "N"; G.s.name = "ceil_" + r + "_" + y0 + "S"; g.add(G.n, G.s); cut.push(G.s);
          // CEIL_FLICKER_700 (יוני, 19.12.2026: ״לפני שיש עשן הבהובים באזור הלול שמאחורי הכפורת״): החצי הדרומי של תקרת כל שיטה נמצא גם ברשימת
          // החיתוך של הבית (cut), ומי שמחזיר את החיתוך מציג את כל מה שברשימה - וכך שלוש התקרות של שלוש השיטות הוצגו יחד, זו בתוך זו, והבהבו
          // (נמדד בקודש הקדשים בהדגמת יום הכיפורים: שלושתן נראות, 610 אמות מרובעות של פאות חופפות). עכשיו לחצי הדרומי שתי קבוצות: החיצונה
          // לחיתוך, והפנימית לשיטה - והוא נראה רק כששתיהן מוצגות
          const sIn = new Group(); sIn.name = "ceilIn_" + r + "_" + y0 + "S"; G.s.add(sIn);
          CEIL_G[r].push(G.n, sIn);
          const B = layerBoxes({ n: G.n, s: sIn }, y0);
          if (r === "rambam") {
            B(XL, 1, XC, y0, 0, 2 * ZW, mCarved);                       // כיור - carved work, gilded below (״וכל הבית... מצופה זהב״)
            B(XL, 0.35, XC, y0 + 1, 0, 2 * ZW, M2.cedar);              // the lower roofing
            B(XL, 0.12, XC, y0 + 1.35, 0, 2 * ZW, mPlaster);
            B(XL, 0.35, XC, y0 + 2.65, 0, 2 * ZW, M2.cedar);           // the upper roofing; between them the hollow - בית הדילפה
            for (let x = X0 + 1; x < X1; x += 4) B(0.5, 1.18, x, y0 + 1.47, 0, 2 * ZW, M2.cedar);   // posts that hold the upper roofing apart (a model choice)
            B(XL, 1, XC, y0 + 3, 0, 2 * ZW, M2.cedar);                 // תקרה - ״ותקרה קרוי הקורות בלבד״
            B(XL, 1, XC, y0 + 4, 0, 2 * ZW, mPlaster);                 // מעזיבה - ״הסיד והאבנים שנותנין על הקרוי״
          } else if (r === "bart") {
            for (let x = X0; x < X1 - 0.1; x += 3.05) B(Math.min(2.9, X1 - x), 1, x + Math.min(2.9, X1 - x) / 2, y0, 0, 2 * ZW, mPainted);   // the lower beams: wide, gilded and painted - כיור
            for (let z = -ZW + 0.6; z < ZW; z += 1.6) B(XL, 2, XC, y0 + 1, z, 0.22, M2.cedar);   // the upper beams: two amot high, narrow (״טפח או פחות״) - בית דלפה
            B(XL, 1, XC, y0 + 3, 0, 2 * ZW, M2.cedar);                 // תקרה - the boards on them
            B(XL, 1, XC, y0 + 4, 0, 2 * ZW, mPlaster);                 // מעזיבה
          } else {
            B(XL, 1, XC, y0, ZW - 0.45, 0.9, mGyps); B(XL, 1, XC, y0, -ZW + 0.45, 0.9, mGyps);   // כיור - a gilded plaster cornice round the walls' top
            B(0.9, 1, X0 + 0.45, y0, 0, 2 * ZW - 1.8, mGyps); B(0.9, 1, X1 - 0.45, y0, 0, 2 * ZW - 1.8, mGyps);
            B(XL, 2, XC, y0 + 1, ZW - 1.0, 2.0, M2.cedar); B(XL, 2, XC, y0 + 1, -ZW + 1.0, 2.0, M2.cedar);   // בית דלפה - wide beams lying along the walls round, as a frame
            B(2.0, 2, X0 + 1.0, y0 + 1, 0, 2 * ZW - 4, M2.cedar); B(2.0, 2, X1 - 1.0, y0 + 1, 0, 2 * ZW - 4, M2.cedar);
            for (let x = X0; x < X1 - 0.1; x += 1.25) B(Math.min(1.15, X1 - x), 1, x + Math.min(1.15, X1 - x) / 2, y0 + 3, 0, 2 * ZW, M2.cedar);   // תקרה - the boards on the frame
            B(XL, 0.08, XC, y0 + 2.92, 0, 2 * ZW - 4, mUnder);        // their gilded undersides (the house plated)
            B(XL, 1, XC, y0 + 4, 0, 2 * ZW, mPlaster);                 // מעזיבה
          }
          sets.push({ r, y0, G });
        }
      }
      const lab = (r, y0, rows) => rows.forEach(([t, dy]) => ctx2.labels.push({ text: t, x: X1 - 1.2, y: y0 + dy, z: 0.2, size: 1.25, layer: "ceil_" + r }));
      for (const y0 of [62, 107]) {
        lab("rambam", y0, [["כיור — ״פיתוח וההחפירות שמפתחים הבנאים בסיד ובאבנים״", 0.5], ["בית דלפה — ״כדי שאם יטיף הקירוי העליון יעמדו מים באותו החלל״", 2.0], ["תקרה — ״קרוי הקורות בלבד״", 3.5], ["מעזיבה — ״הסיד והאבנים שנותנין על הקרוי״", 4.5]]);
        lab("bart", y0, [["כיור — ״הקורה התחתונה... טוחה בזהב ומצירת ציורים נאים״", 0.5], ["בית דלפה — ״הקורות העליונות הנשענות על הקורה התחתונה״", 2.0], ["תקרה — ״הנסרים שנותנין על הקורות״", 3.5], ["מעזיבה", 4.5]]);
        lab("yachin", y0, [["כיור — ״פטורי ציצים של גיפס מוזהבים... סביב״", 0.5], ["בית דלפה — ״קורות רחבות... על אורך הכותלים סביב״", 2.0], ["תקרה — ״הנסרים המונחים על המויער לאטטען״", 3.5], ["מעזיבה", 4.5]]);
      }
      for (const r of CEIL_R) ctx2.layers["ceil_" + r] = { get visible() { return ctx2.shared.ceilReading.mode === r; } };
    }
    ctx2.shared.ceilReading = { mode: "rambam", set(m) { this.mode = CEIL_R.includes(m) ? m : "rambam"; for (const r of CEIL_R) for (const o of CEIL_G[r]) o.visible = r === this.mode; if (ctx2.requestRender) ctx2.requestRender(); } };
    ctx2.shared.ceilReading.set("rambam");
    {
      const dk = new MeshStandardMaterial({ color: 0x15110b, roughness: 1 });
      // the three lulin over the Holy of Holies (x -65.5..-45.5): 2 x 2 each (model choice), seen from the storey and from the devir
      for (const z of [-6, 0, 6]) {
        H2.box(g, 2, 0.06, 2, dk, -55.5, 67.0, z);
        H2.box(g, 2, 0.06, 2, dk, -55.5, 61.95, z);
      }
      // ראשי פספסין: a low row of posts across the storey, on the line of the parochet (x -45)
      const pg = new BoxGeometry(0.3, 1.2, 0.3);
      // ALIYAH_PAR_218: in two rows - the middle one stands only in the reading of the parochot from wall to wall (below, aliyahParochot)
      instMesh(g, pg, M2.cedar, [-8, -6, 6, 8].map((z) => m4(-45, 67.6, z)), false);
      ctx2.__pispMid = instMesh(g, pg, M2.cedar, [-4, -2, 0, 2, 4].map((z) => m4(-45, 67.6, z)), false);
      // the storey's door to the south (4:5) and the two cedar posts by it, by which one climbs to its roof
      // HOUSE_NARROW_501: the door through the house's south wall (AD; the dark plate in it, a little in), the cedar posts before it, and
      // from the top of the south steps (ALIYAH_DOOR_501: at the door's west side, 67) a bridge east along them and in to the door ("גשר... עולה בשפוע עד פתח העלייה",
      // Yachin 4:24) - its form and thickness, model choices. (Until 5.0.0 the door was a plate on the outer mass's face, z 35.1)
      // HOUSE_NARROW_501: the two cedar posts INSIDE the aliyah by its door, joined by rungs, up to its roof - Yachin (Middot 4:5, 44;
      // 819:564): ״בעליה סמוך לפתח מבפנים היו כלונסאות של ארז, שמחוברות בשליבות״; R. Shemaya (645:142): ״ובפתחה של עלייה בפנים... היו
      // שני כלונסות זקופות למעלה כלפי גג הבית ובין הכלונסות שליבות שבהן עולין לגגה של עלייה״ (until 5.0.0 outside the door, without
      // rungs). Their distance, thickness and the rungs' spacing - model choices
      // ALIYAH_DOOR_501: all this once for each reading of the door's place (ADS), shown by the switch aliyahDoorPlace; the other's
      // doorway filled (plug). The steps from the south-west corner (x -74, y 52) to the door's west side, a rise of 15 in 30 steps
      for (const k in ADS) {
        const A = ADS[k], dg = new Group(), sg = new Group(), plug = new Group();
        g.add(dg); cellsG.add(sg); cellsG.add(plug);
        { const pl = H2.box(dg, 3, 8, 0.3, dk, A.x, 67, 12.2); pl.userData.walkDoor = true; cut.push(pl); }   // (with the south wall in the cutaway - until now it stayed in the air there)   // STAIRS_WALK_503: the doorway's dark plate is no wall to the walker (until 5.0.2 he stopped at it, and could not come into the aliyah)
        { const PZ = 9.2, ip = new Group(); dg.add(ip);   // GRA_MESIBAH_603: בשיטת הגר״א הכלונסות הן שלפני הפתח (למטה), ואלו אינן
          const MEi = ctx2.shared.__MES; if (MEi) MEi.by.ramp.push(ip), MEi.by.spiral.push(ip), MEi.by.yehosef.push(ip);
          H2.box(ip, 0.5, 40, 0.5, M2.cedar, A.pc - 2.5, 67, PZ); H2.box(ip, 0.5, 40, 0.5, M2.cedar, A.pc + 2.5, 67, PZ);
          for (let y = 68; y < 107; y += 1.2) H2.box(ip, 4.5, 0.18, 0.22, M2.cedar, A.pc, y, PZ); }
        const sgO = new Group(), sgY = new Group(), sgR = new Group(), sgG = new Group(), plat = new Group();   // MESIBAH_READ_502: the flight from the roof (spiral) / R. Yehosef's third / TY_BRIDGE_603: the Tiferet Yisrael's bridge / GRA_MESIBAH_603: the Gra's poles; the landing before the door (not in the Gra's)
        sg.add(sgO, sgY, sgR, sgG, plat);
        const MESr = ctx2.shared.__MES;
        if (MESr) { MESr.by.ramp.push(sgR, plat); MESr.by.spiral.push(sgO, plat); MESr.by.yehosef.push(sgY, plat); MESr.by.gra.push(sgG); }
        // GRA_MESIBAH_603: מפתן צר בפתח, ושתי כלונסות של ארז לפניו עם שליבות - מגג התאים ועד ראש הבית (107)
        H2.box(sgG, A.x1 - A.x0 + 0.8, 1, 1.2, M2.marble, A.x, 66, 16.6);
        for (const RF of ROOFS) {   // ROOF_502: from each roof up to the door (67)
          const sr = new Group(), n = Math.round((67 - RF) * 2);
          sgO.add(sr); ROOF_VAR.push([sr, RF]);
          H2.stairs(sr, { width: 3, totalRise: 67 - RF, steps: n, dir: "E", x: -74, y: RF, z: 28.5, tread: (A.xe + 74) / n });
          // TY_BRIDGE_603 (יוני, 14.12.2026: ״לדעת התפארת ישראל היתה ע״י כבש לאורך הרוח הדרומית של כותל ההיכל, ולא ע״י מדרגות״): יכין, מדות ד,
          // אות כד (819): ״אז שוב מתחלת גשר משתפע ממערב למזרח, ממעל לגגי תאים הדרומיים שמחוץ לכותל ההיכל. והגשר הזה עולה בשפוע עד פתח העלייה
          // של ההיכל״ (819:526, אות באות). לכן בשיטה זו (המסיבה ״כבש״) - גשר
          // משופע בלי מעלות, מן הקרן הדרומית־מערבית עד הפתח, עם מעקה (עד 6.0.2 מדרגות גם כאן). רוחבו (3) והמעקה - בחירת מודל
          { const rr = new Group(); sgR.add(rr); ROOF_VAR.push([rr, RF]);
            H2.ramp(rr, { x: A.xe, y: 67, z: 28.5, dir: "W", width: 3, rise: 67 - RF, slope: (A.xe + 74) / (67 - RF), mat: M2.stoneSmooth || M2.marble, base: 0.3, rail: true, name: "tyBridge" }); }
          { const gp = new Group(); sgG.add(gp); ROOF_VAR.push([gp, RF]);   // GRA_MESIBAH_603: הכלונסות מן הגג הזה
            const PZ = 17.6, PH = 107 - RF;
            H2.box(gp, 0.5, PH, 0.5, M2.cedar, A.x - 1.9, RF, PZ); H2.box(gp, 0.5, PH, 0.5, M2.cedar, A.x + 1.9, RF, PZ);
            for (let y = RF + 0.9; y < 106.5; y += 1.2) H2.box(gp, 3.8, 0.18, 0.22, M2.cedar, A.x, y, PZ); }
          const YM = (RF + 67) / 2, sy = new Group(), n3 = Math.round((67 - YM) * 2);   // R. Yehosef's third: from his second's top, west to east, to the door
          sgY.add(sy); ROOF_VAR.push([sy, RF]);
          H2.box(sy, 3, YM - RF, 3, M2.stoneSmooth || M2.marble, -74.5, RF, 28.5);          // (the landing's corner under it)
          H2.stairs(sy, { width: 3, totalRise: 67 - YM, steps: n3, dir: "E", x: -73, y: YM, z: 28.5, tread: (A.xe + 73) / n3 });
          H2.box(sy, A.xe + 73, YM - RF, 3, M2.stoneSmooth || M2.marble, (A.xe - 73) / 2, RF, 28.5);   // the flight's base, down to the roof
        }
        H2.box(plat, A.x1 + 0.4 - A.xe, 1, 3, M2.marble, (A.x1 + 0.4 + A.xe) / 2, 66, 28.5);
        H2.box(plat, A.x1 - A.x0 + 0.8, 1, 11, M2.marble, A.x, 66, 21.5);
        sg.traverse((m) => { if (m.isMesh) cut.push(m); });
        cut.push(H2.box(plug, A.x1 - A.x0, A.y1 - A.y0, 6, M2.marble, A.x, A.y0, 13));
        ADK.parts[k] = { dg, sg, plug };
      }
      if (ctx2.shared.__MES) {   // MESIBAH_READ_502: the default reading's flights (the south ones are built just above); and with each reading of the cells
        ctx2.shared.__MES.apply();
        if (ctx2.shared.cellsReading && Array.isArray(ctx2.shared.cellsReading.onChange)) ctx2.shared.cellsReading.onChange.push(() => ctx2.shared.__MES.apply());
      }
      ctx2.layers.aliyahDoorY = ADK.parts.yachin.dg;
      ctx2.layers.aliyahDoorS = ADK.parts.shemaya.dg;
      // 1.9.1 (the user: "פתח העלייה לא ברור — שים צבע צף"): the doorway glows for 15 s (the feature aliyahDoor) - an amber plate in it
      // and a frame round it, drawn over the wall
      {
        const grp = new Group();
        grp.visible = false;
        const pm = new MeshBasicMaterial({ color: 0xffb21a, transparent: true, opacity: 0.5, depthWrite: false });
        const plate = new Mesh(new BoxGeometry(3, 8, 0.1), pm);
        plate.position.set(0, 71, 16.35);   // ALIYAH_DOOR_501: the group goes to the door of the reading (grp.position.x)
        plate.userData.noPick = true;
        grp.add(plate);
        const fm = new MeshBasicMaterial({ color: 0xff9a00 });
        for (const [w, h, x, y] of [[4, 0.45, 0, 75.25], [4, 0.45, 0, 66.75], [0.45, 8.9, -1.8, 71], [0.45, 8.9, 1.8, 71]]) {
          const b2 = new Mesh(new BoxGeometry(w, h, 0.22), fm);
          b2.position.set(x, y, 16.45);
          b2.userData.noPick = true;
          grp.add(b2);
        }
        g.add(grp);
        ctx2.layers.aliyahDoor = grp;
        // ALIYAH_DOOR_501: the switch of the door's place (the card's row "פתח העלייה — מקומו")
        const setDoor = (m) => {
          if (!ADS[m]) return;
          ADK.mode = m;
          for (const k in ADK.parts) { const P = ADK.parts[k], on = k === m; P.dg.visible = on; P.sg.visible = on; P.plug.visible = !on; }
          grp.position.x = ADS[m].x;
        };
        ctx2.shared.aliyahDoorPlace = { get mode() { return ADK.mode; }, set: setDoor, at: (m) => ADS[m || ADK.mode] };
        setDoor(ADK.mode);
        ctx2.shared.features = ctx2.shared.features || {};
        ctx2.shared.features.aliyahDoor = { key: "aliyahDoor", isOn: () => grp.visible, on: () => { grp.visible = true; }, off: () => { grp.visible = false; } };
      }
      // 1.9.2 (the user: "העלייה ברירת מחדל תצוגה מהצד"; "ממש לא! בית סגור והצגת העליה מבחוץ עם הלולין"): THE UPPER STOREY SEEN FROM
      // OUTSIDE, the house closed - its room (over the heichal and the Holy of Holies, x -65.5..-4.5, 67..107) as a pale amber body drawn
      // over the walls, its edges, the three lulin in its floor (Middot 4:5 "ולולין היו פתוחין בעליה לבית קדש הקדשים") as bright squares,
      // and its doorway's glow (aliyahDoor) - the feature aliyahGlow (the place's 15 s; the card's switch "העלייה — מבט")
      {
        const ag = new Group();
        ag.visible = false;
        const bodyM = new MeshBasicMaterial({ color: 0xffb21a, transparent: true, opacity: 0.22, depthTest: false, depthWrite: false });
        const body = new Mesh(new BoxGeometry(61, 40, 20), bodyM);
        body.position.set(-35, 87, 0);
        body.renderOrder = 14;
        body.userData.noPick = true;
        ag.add(body);
        const edges = new LineSegments(new EdgesGeometry(new BoxGeometry(61, 40, 20)), new LineBasicMaterial({ color: 0xff9a00, transparent: true, opacity: 0.9, depthTest: false }));
        edges.position.copy(body.position);
        edges.renderOrder = 15;
        ag.add(edges);
        const lm = new MeshBasicMaterial({ color: 0xff3b1f, transparent: true, opacity: 0.95, depthTest: false, depthWrite: false });
        for (const z of [-6, 0, 6]) {
          const q = new Mesh(new BoxGeometry(2.2, 0.3, 2.2), lm);
          q.position.set(-55.5, 67.2, z);
          q.renderOrder = 16;
          q.userData.noPick = true;
          ag.add(q);
        }
        g.add(ag);
        ctx2.layers.aliyahGlow = ag;
        ctx2.labels.push(
          { text: "העלייה — מעל ההיכל וקודש הקדשים, גובהה ארבעים אמה", x: -35, y: 101, z: 11, size: 2, layer: "aliyahGlow", onTop: true, box: true },
          { text: "הלולין — פתוחים בעלייה לבית קודש הקדשים", x: -55.5, y: 71.5, z: 11, size: 1.6, layer: "aliyahGlow", onTop: true, box: true }
        );
        // LULIN_GLOW_603 (יוני, 14.12.2026: ״שים צבע הצף בלולים, שיראו מה קורה שם״): צבע צף בתוך שלושת הלולין עצמם - פיר אדום מתקרת קודש
        // הקדשים (61.95) עד רצפת העלייה (67.2) - והתכונה lulinGlow לבדה (גם במבט מקודש הקדשים)
        const lg = new Group(); lg.visible = false; g.add(lg); ctx2.layers.lulinGlow = lg;
        const shaftM = new MeshBasicMaterial({ color: 0xff3b1f, transparent: true, opacity: 0.55, depthTest: false, depthWrite: false });
        for (const z of [-6, 0, 6]) for (const G2 of [ag, lg]) {
          const q = new Mesh(new BoxGeometry(2.05, 5.3, 2.05), shaftM);
          q.position.set(-55.5, 64.6, z); q.renderOrder = 16; q.userData.noPick = true; G2.add(q);
        }
        ctx2.shared.features.lulinGlow = { key: "lulinGlow", isOn: () => lg.visible, on: () => { lg.visible = true; }, off: () => { lg.visible = false; } };
        const door = ctx2.layers.aliyahDoor;
        ctx2.shared.features.aliyahGlow = { key: "aliyahGlow", isOn: () => ag.visible,
          on: () => { ag.visible = true; if (door) door.visible = true; },
          off: () => { ag.visible = false; if (door) door.visible = false; } };
      }
      ctx2.labels.push(
        { text: "העלייה — ארבעים אמה", x: -35, y: 90, z: 0, size: 2 },
        { text: "לולין לבית קודש הקדשים", x: -55.5, y: 69, z: 0, size: 1.1 },
        { text: "ראשי פספסין — בין הקודש לקודש הקדשים", x: -45, y: 69.6, z: -9, size: 1 },
        // ALIYAH_DOOR_501: over the door of each reading, with its group
        { text: "פתח העלייה — פתוח לדרום, ושני כלונסות של ארז", x: ADS.yachin.x, y: 77, z: 18.5, size: 1.2, layer: "aliyahDoorY" },
        { text: "פתח העלייה — פתוח לדרום, ושני כלונסות של ארז", x: ADS.shemaya.x, y: 77, z: 18.5, size: 1.2, layer: "aliyahDoorS" }
      );
    }
    await tm_yield();   // LOAD_SLICE_R10
    // CEIL_LAYERS_700: over the walls only - the house's ceiling layers over the storey's inside (x -65.5..-4.5, z +-10) are the readings' layers above
    for (const [w, d, xc, zc] of [[HN_L, 6, HN_C, 13], [HN_L, 6, HN_C, -13], [6, 20, HN_X0 + 3, 0], [6, 20, -1.5, 0]]) { const b = H2.box(g, w, 3.5, d, M2.marble, xc, 107, zc); if (zc < 0) cut.push(b); if (xc === -1.5) (ctx2.sectionCut = ctx2.sectionCut || []).push(b); }   // SECTION_E_700: the east piece goes with the section
    // (until 7.0.0 one block HN_L x 3.5 x 32 over the whole house)
    { const bx0 = HN_X0 - 1.5, bx1 = 0.78, bl = bx1 - bx0, bc = (bx0 + bx1) / 2;   // the gold band (its edge 1.5 out, as before: until 5.0.0 84.78 x 73)
      // CEIL_LAYERS_700: the band round the walls only, and over the inside a thin gold top on the readings' layers (in halves - the south in the cutaway)
      for (const [w, d, xc, zc] of [[bl, 7.5, bc, 13.75], [bl, 7.5, bc, -13.75], [-65.5 - bx0, 20, (bx0 - 65.5) / 2, 0], [bx1 + 4.5, 20, (bx1 - 4.5) / 2, 0]]) { const b = H2.box(g, w, 1.5, d, M2.gold, xc, 110.5, zc); if (zc < 0) cut.push(b); if (xc > -4.5) (ctx2.sectionCut = ctx2.sectionCut || []).push(b); }
      H2.box(g, 61, 0.06, 10, M2.gold, -35, 112, 5); cut.push(H2.box(g, 61, 0.06, 10, M2.gold, -35, 112, -5)); }
    // 1.4.0 (the user): the parapet in two readings (Middot 4:6) - ctx2.shared.parapet: "tk" - three amot of maakeh and one amah of kalah
    // orev, the spikes (112..116); "yehuda" - "לא היה כלה עורב עולה מן המדה, אלא ארבע אמות היה מעקה": four amot, no spikes (112..116)
    // 1.4.0: the drawn storey lines and cells of 1.0.x are gone - the cells are built above

    // 1.3.0 (the user: "תעשה כמו בבית ראשון"): the windows are splayed reveals - 3 x 2.5 outside narrowing to 1 x 1 inside, 4 deep, with a
    // dark inner square - at Yossi's places (two rows, y 70 and 95, eight per side; a model choice - Middot gives the house no windows,
    // the ulam's "העטרות שבחלונות" are 3:8). Before 1.3.0: flat dark slabs.
    const winG = hei_splayGeo(3, 2.5, 1, 1, 4);
    const winMat = M2.stoneLight.clone();
    winMat.side = DoubleSide;
    const backG = new PlaneGeometry(1, 1);
    const backMat = new MeshStandardMaterial({ color: 1445897, roughness: 1, side: DoubleSide });
    // HOUSE_NARROW_501: the upper storey's windows now stand in the house's own walls (|z| 16, at the windows of the house's columns,
    // HW_X), not in the outer mass at |z| 35 (gone) - "וחלונות העלייה של היכל" (Yachin, Middot 4:3, 24; 819:526)
    const winN = [], winS = [], backN = [], backS = [];
    for (const x of HW_X) {
      for (const yy of AW_Y) {
        winN.push(m4(x, yy, -16.05, 0, Math.PI, 0));
        winS.push(m4(x, yy, 16.05, 0, 0, 0));
        backN.push(m4(x, yy, -16.05 + 3.9, 0, Math.PI, 0));
        backS.push(m4(x, yy, 16.05 - 3.9, 0, 0, 0));
      }
    }
    instMesh(g, winG, winMat, winN, false);
    instMesh(g, backG, backMat, backN, false);
    cut.push(instMesh(g, winG, winMat, winS, false), instMesh(g, backG, backMat, backS, false));
    const WLO = { ow: 3, oh: 2.5, iw: 1, ih: 1, depth: 4 };   // WIN_LIGHT_700
    hei_winLight(g, ctx2, winN, WLO); cut.push(...hei_winLight(g, ctx2, winS, WLO));
    // HEI_WINDOWS_488: THE HEICHAL'S AND THE HOLY OF HOLIES' WINDOWS over the cells' roofs (52), in the house's wall (z 10..16; the west
    // wall x -65.5..-71.5), and a gilded dome over each - the Yachin (Middot 4:24, 819:526): "ושם היה חלונות ההיכל, וחלונות של ק"ק, וחלונות
    // העלייה של היכל. ועל כל חלון היה כיפה מוזהבת"; (3:76, 819:465): "לתוס' גיטין [ד"ז א'] בשם הגאונים, היו כיפות מוזהבות ממעל להחלונות
    // של היכל בחוץ, ועשוייות כעטרות"; Tosafot Gittin 7a (1917:93): "העטרות שבחלונות פירשו נמי הגאונים כעין כיפות מוזהבות שעושין בחלונות";
    // the Bartenura on Middot 3:8 (643:167): "ורואין את העטרת - שבחלונות של היכל". Splayed as the upper storey's; inside, a square of
    // daylight on the wall's lining. Their number, places and size, and the domes' size - model choices
    {
      const XH = HW_X, WY = (HW_Y0 + HW_Y1) / 2, domeG = new SphereGeometry(1.75, 18, 8, 0, Math.PI, 0, Math.PI / 2);
      const dayM = new MeshBasicMaterial({ color: 0xe4edf3 }), domeM = M2.gold.clone(); domeM.side = DoubleSide;
      const wN = [], wS = [], bN = [], bS = [], dN = [], dS = [], pN = [], pS = [];
      for (const x of XH) {
        wN.push(m4(x, WY, -16.05, 0, Math.PI, 0)); wS.push(m4(x, WY, 16.05, 0, 0, 0));
        bN.push(m4(x, WY, -16.05 + 3.9, 0, Math.PI, 0)); bS.push(m4(x, WY, 16.05 - 3.9, 0, 0, 0));
        dN.push(m4(x, HW_Y1 + 0.1, -16.05, 0, Math.PI, 0)); dS.push(m4(x, HW_Y1 + 0.1, 16.05, 0, 0, 0));
        pN.push(m4(x, WY, -9.35, 0, 0, 0)); pS.push(m4(x, WY, 9.35, 0, Math.PI, 0));
      }
      const pG = new PlaneGeometry(1.1, 1.1);
      const DOMES = [];   // ATAROT_488: the domes - the Geonim and Yachin; hidden in Rashi's reading (below)
      instMesh(g, winG, winMat, wN, false); instMesh(g, backG, backMat, bN, false); DOMES.push(instMesh(g, domeG, domeM, dN, false)); instMesh(g, pG, dayM, pN, false);
      cut.push(instMesh(g, winG, winMat, wS, false), instMesh(g, backG, backMat, bS, false), DOMES[DOMES.push(instMesh(g, domeG, domeM, dS, false)) - 1], instMesh(g, pG, dayM, pS, false));
      hei_winLight(g, ctx2, wN, WLO); cut.push(...hei_winLight(g, ctx2, wS, WLO));   // WIN_LIGHT_700
      // the Holy of Holies' west wall: two
      const wW = [], bW = [], dW = [], pW = [];
      for (const z of [-5, 5]) { wW.push(m4(-71.55, WY, z, 0, -Math.PI / 2, 0)); bW.push(m4(-71.55 + 3.9, WY, z, 0, -Math.PI / 2, 0)); dW.push(m4(-71.55, HW_Y1 + 0.1, z, 0, -Math.PI / 2, 0)); pW.push(m4(-64.85, WY, z, 0, Math.PI / 2, 0)); }
      instMesh(g, winG, winMat, wW, false); instMesh(g, backG, backMat, bW, false); DOMES.push(instMesh(g, domeG, domeM, dW, false)); instMesh(g, pG, dayM, pW, false);
      hei_winLight(g, ctx2, wW, WLO);   // WIN_LIGHT_700
      // YACHIN_WIN_501: the two windows of the gate's wall toward the ulam (the wall itself - gateWall, below, with their holes): the reveal
      // on its ulam face (x 1.5), the dark back, the dome over each on the ulam's side (with DOMES), the square of daylight inside
      { const wE = [], bE = [], dE = [], pE = [];
        for (const z of [-2.75, 2.75]) { wE.push(m4(1.55, WY, z, 0, Math.PI / 2, 0)); bE.push(m4(1.55 - 3.9, WY, z, 0, Math.PI / 2, 0)); dE.push(m4(1.55, HW_Y1 + 0.1, z, 0, Math.PI / 2, 0)); pE.push(m4(-4.56, WY, z, 0, -Math.PI / 2, 0)); }
        const gE = new Group(); g.add(gE); (ctx2.sectionCut = ctx2.sectionCut || []).push(gE);   // SECTION_E_700: בקבוצה משלהם - עם הכותל בחתך (נראות הכיפות לפי השיטה נשארת בכיפות עצמן)
        instMesh(gE, winG, winMat, wE, false); instMesh(gE, backG, backMat, bE, false); DOMES.push(instMesh(gE, domeG, domeM, dE, false)); instMesh(gE, pG, dayM, pE, false); hei_winLight(gE, ctx2, wE, WLO); }   // WIN_LIGHT_700
      ctx2.labels.push({ text: "חלונות ההיכל — מעל גגי התאים (יכין, מידות ד, ג, אות כד)", x: -24, y: 62.5, z: 19, size: 1.3 });   // FABLE_FIX_500 (F7): the mishnah and the letter, as the cards
      // ATAROT_488 (the user, 8.12.2026 19:08, of his sources on Middot 3:8 "ורואין את העטרת": "לכתוב את המקורות ולהוסיף מתג"; 19:14 "רק
      // לחלם ולטוביה - כתוב מפורש!"): TWO READINGS of the crowns in the windows (the row sh112; ctx2.shared.atarot.set("geonim" | "rashi")).
      // The default - the domes above: Tosafot Gittin 7a (1917:93) and the Mordechai, Berachot 100-101 (Kovetz Shitot Kamai 7545:8681) in the
      // Geonim's name, "כעין כיפות מוזהבות שעושין בחלונות"; Yachin (819:465, 526). Rashi on Zechariah 6:14 (3677:191): "והעטרות תהיינה
      // בהיכל ה׳ לזכרון טוב לחלם ולטוביה אשר התנדבו הכסף והזהב. ואותן עטרות היו תלויות בחלונות בגבה ההיכל" (and so the Radak 3544:250,
      // the Metzudat David 3331:260, the Malbim 3375:158, the Meiri 6033:56) - the crowns themselves hang in the windows: two (the user's
      // word - the two who gave), of gold and of silver. MODEL CHOICES: in the two windows nearest the ulam, the gold one south and the silver
      // north; their size; the chain they hang by
      {
        const silverM = tm_silver(), goldM2 = M2.gold.clone();   // SILVER_SEEN_702
        const crownG = (() => { const parts = [new CylinderGeometry(0.42, 0.4, 0.3, 28, 1, true)]; for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; parts.push(new ConeGeometry(0.06, 0.2, 6).translate(Math.cos(a) * 0.42, 0.25, Math.sin(a) * 0.42)); parts.push(new SphereGeometry(0.035, 8, 6).translate(Math.cos(a) * 0.42, 0.37, Math.sin(a) * 0.42)); } parts.push(new TorusGeometry(0.41, 0.03, 6, 28).rotateX(Math.PI / 2).translate(0, -0.15, 0)); return mergeGeometries(parts.map((q) => q.index ? q.toNonIndexed() : q)); })();
        const CR = new Group(); CR.name = "heichalAtarot"; CR.visible = false; g.add(CR);
        const xC = XH[XH.length - 1];
        for (const [z, m] of [[16.05 - 1.7, goldM2], [-16.05 + 1.7, silverM]]) {
          const c = new Mesh(crownG, m); c.position.set(xC, WY - 0.35, z); c.castShadow = true; CR.add(c);
          const ch = new Mesh(new CylinderGeometry(0.02, 0.02, HW_Y1 - (WY - 0.35) - 0.15, 6), m); ch.position.set(xC, (HW_Y1 + WY - 0.2) / 2, z); CR.add(ch);
          if (z > 0) cut.push(c, ch);
        }
        // ATAROT_MS_501 (יוני, 9.12.2026 23:19: ״תוסיף את השיטת מלאכת שלמה״): THE THIRD READING - מלאכת שלמה (מידות ג, ח, 1210:137):
        // ״ושרשרות של זהב היו קבועות בתקרות האולם ותלויות למטה באולם שאוחזין בהם פרחי כהונה ומפסגין ועולין ליהנות בהדר העטרות שעשו חלם
        // וחבריו... בחלונות עליית האולם״ (וכעין זה ברבנו שמעיה, 645:120) - העטרות בחלונות האולם: שתיים, של זהב ושל כסף, תלויות מבפנים
        // בשני החלונות העליונים של חזית האולם (54..60) שליד השרשרות (z ±24.6; השרשרות ב־±21, ±25), ובחלון - זכוכית כמו מבחוץ. ״עליית
        // האולם״ - במודל חלקו העליון של חלל האולם, תחת תקרתו; המקום והגודל - בחירות מודל
        const MS = new Group(); MS.name = "ulamAtarot"; MS.visible = false; g.add(MS);
        { const paneI = new MeshStandardMaterial({ color: 0x31414d, roughness: 0.08, metalness: 0.35, transparent: true, opacity: 0.88, emissive: 0x0b1218 });
          for (const [z, m] of [[24.6, goldM2], [-24.6, silverM]]) {
            const pn = new Mesh(new BoxGeometry(0.1, 6, 4), paneI); pn.position.set(12.44, 57, z); MS.add(pn);
            for (const [dy, dz, h, w] of [[3.2, 0, 0.4, 4.8], [-3.2, 0, 0.4, 4.8], [0, 2.2, 6, 0.4], [0, -2.2, 6, 0.4]]) { const f = new Mesh(new BoxGeometry(0.3, h, w), M2.stoneSmooth || M2.marble); f.position.set(12.35, 57 + dy, z + dz); MS.add(f); }
            const c = new Mesh(crownG, m); c.position.set(11.9, 57.4, z); c.castShadow = true; MS.add(c);
            const ch = new Mesh(new CylinderGeometry(0.02, 0.02, 59.6 - 57.75, 6), m); ch.position.set(11.9, (59.6 + 57.75) / 2, z); MS.add(ch);
            const hk = new Mesh(new BoxGeometry(0.55, 0.08, 0.08), m); hk.position.set(12.15, 59.6, z); MS.add(hk);
          }
          MS.traverse((o) => { if (o.isMesh) { o.userData.noPick = true; const UF = ctx2.shared.__ulamFrontCut; if (Array.isArray(UF)) UF.push(o); } }); }
        ctx2.shared.atarot = { mode: "geonim", set(k) { this.mode = k === "rashi" ? "rashi" : k === "ms" ? "ms" : "geonim"; for (const d of DOMES) d.visible = this.mode === "geonim"; CR.visible = this.mode === "rashi"; MS.visible = this.mode === "ms"; if (ctx2.requestRender) ctx2.requestRender(); return this.mode; } };
      }
    }
    H2.box(g, 6, 85, 1.1, M2.marble, -2, F, -35);
    H2.box(g, 60.3, 0.06, 18.6, M2.marble, -34.71, F + 0.01, 0);
    H2.box(g, 6.24, 0.06, 10.1, M2.marble, -1.42, F + 0.01, 0);
    H2.box(g, 10.68, 0.06, 54.8, M2.marble, 7.06, F + 0.01, 0);
    const FL = F + 0.08;
    // 1.9.3 (the user, of the kuntres, point 24: "חובה לשנות"): THE SLOPING FLOOR - a wedge of the floor's marble on the level floor, from
    // the heichal's door to the west wall of the Holy of Holies, rising HOUSE_SLOPE.rise (10-core.js; Rashi Menachot 99a "דבית המקדש היה
    // משופע ולצד מערב מגביה יותר"). The vessels (45-vessels.js), the parochot and the rock below stand on it by houseRise(x).
    {
      const zh = 9.38, L = HOUSE_SLOPE.x0 - HOUSE_SLOPE.x1;
      const sh = new Shape();
      sh.moveTo(0, 0); sh.lineTo(-L, 0); sh.lineTo(-L, HOUSE_SLOPE.rise); sh.closePath();
      const wg = new ExtrudeGeometry(sh, { depth: 2 * zh, bevelEnabled: false });
      wg.translate(HOUSE_SLOPE.x0, FL - 0.01, -zh);
      const wedge = new Mesh(wg, M2.marble);
      wedge.name = "houseSlope";
      wedge.receiveShadow = true;
      g.add(wedge);
    }
    // 1.9.3 (the user, of the kuntres, point 7: "תעשה כולל כרטיס"): THE SLAB OF THE SOTAH'S DUST - Mishnah Sotah 2:2 "נכנס להיכל ופנה
    // לימינו, ומקום היה שם אמה על אמה, וטבלא של שיש, וטבעת היתה קבועה בה. וכשהוא מגביהה, נוטל עפר מתחתיה" (67, line 13); Rashi Sotah 15b
    // "לאחזה בטבעתה ולהגביהה מבין הרצפה שהיא כולה באבני שיש" (2172, line 851). To the right of him who enters = the north; drawn as
    // the keys' slab of Beit HaMoked (a marble tablet of an amah, a ring). The exact spot - a model choice.
    {
      const sx = -8.6, sz = -7.4, sy = FL + houseRise(sx);
      const sotahBase = H2.box(g, 1.05, 0.012, 1.05, new MeshStandardMaterial({ color: 0x5a5044, roughness: 0.95 }), sx, sy, sz);   // (SOTAH_EARTH_700: מוסתר כשהטבלה מוגבהת - מתחתיה העפר)
      // SOTAH_LIFT_700 (יוני, 17.12.2026: ״אין מתג הסר את הטבלה״): הטבלה והטבעת בקבוצה משלה; במתג ״הסר את הטבלה״ היא מוגבהת ונשענת
      // ממערב למקומה (״וכשהוא מגביהה, נוטל עפר מתחתיה״), ונראה הבור הרדוד ובו העפר. עומק הבור, צבע העפר ומקום ההשענה - בחירת מודל
      const slab = new Group(); slab.name = "sotahSlab"; slab.position.set(sx, sy, sz); g.add(slab);
      {   // SOTAH_HINGE_700: two bronze hinges on the slab's west edge (the knuckle on the floor, its leaf on the slab)
        for (const dz of [-0.3, 0.3]) {
          const k = new Mesh(new CylinderGeometry(0.045, 0.045, 0.2, 14), M2.bronze);   /* (יוני, 01:04: ״אין צירים״ - גדולים יותר, ועלה גם מתחת לטבלה) */ k.rotation.x = Math.PI / 2; k.position.set(sx - 0.5, sy + 0.08, sz + dz); k.castShadow = true; g.add(k);
          H2.box(slab, 0.22, 0.014, 0.18, M2.bronze, -0.39, 0.08, dz); H2.box(slab, 0.22, 0.014, 0.18, M2.bronze, -0.39, -0.014, dz);   // its leaves, on the slab's top and under it
        }
      }
      H2.box(slab, 1, 0.08, 1, M2.marble, 0, 0, 0);
      H2.ring(slab, 0.18, 0.04, M2.bronze, 0, 0.12, 0);
      const dust = new Group(); dust.name = "sotahDust"; dust.visible = false; g.add(dust);
      // SOTAH_EARTH_700 (יוני, 17.12.2026 19:48-19:49, בתמונה: ״לא רואים את האפר״; ״זה לא אפר״): עד עכשיו ריבוע שחור ובו עיגול חום חלק. עכשיו
      // עפר של ממש: ״נוטל עפר מתחתיה״ (סוטה ב, ב) - מסגרת אבן כהה סביב מקום הטבלה (שולי הגומה), ובתוכה עפר: משטח רך ולא ישר (גבשושיות
      // ושקעים), מרקם של גרגרים בכמה גוונים של חום, כהה יותר בשוליים (העומק), וגרגרים וגושים קטנים פזורים עליו. הגוונים, הגבשושיות
      // והגרגרים - בחירת מודל
      {
        const rim = new MeshStandardMaterial({ color: 0x6f675c, roughness: 0.9 });
        for (const [w, d, dx, dz] of [[1.06, 0.05, 0, -0.505], [1.06, 0.05, 0, 0.505], [0.05, 0.96, -0.505, 0], [0.05, 0.96, 0.505, 0]]) H2.box(dust, w, 0.02, d, rim, sx + dx, sy + 0.004, sz + dz);   // the pit's edges
        const cv = document.createElement("canvas"); cv.width = cv.height = 256; const c2 = cv.getContext("2d");
        let sd = 7; const r2 = () => (sd = sd * 16807 % 2147483647) / 2147483647;
        c2.fillStyle = "#6b5137"; c2.fillRect(0, 0, 256, 256);
        for (let i = 0; i < 5200; i++) {   // grains: brown, ochre, grey and dark specks
          const t = r2(), col = t < 0.35 ? "#5a412b" : t < 0.6 ? "#7d6244" : t < 0.78 ? "#8f7655" : t < 0.9 ? "#3e2d1f" : "#9b8f7e";
          c2.fillStyle = col; c2.globalAlpha = 0.55 + r2() * 0.45; const z = 0.6 + r2() * 2.2; c2.fillRect(r2() * 256, r2() * 256, z, z * (0.6 + r2() * 0.8));
        }
        c2.globalAlpha = 1;
        const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace; tx.anisotropy = 8;
        const N = 36, eg = new PlaneGeometry(0.99, 0.99, N, N); eg.rotateX(-Math.PI / 2);   // (״עפר צריך להיות הרבה״, 20:37: גבוה ומלא עד השוליים)
        const P = eg.attributes.position, col = new Float32Array(P.count * 3);
        for (let i = 0; i < P.count; i++) {
          const x = P.getX(i), z = P.getZ(i), e = Math.min(1, Math.max(Math.abs(x), Math.abs(z)) / 0.495);   // 0 the middle .. 1 the edge
          const h = 0.006 + 0.15 * Math.pow(1 - e * e, 1.4) + 0.018 * Math.sin(x * 23 + z * 7) * Math.cos(z * 19 - x * 5) * (1 - e) + (r2() - 0.5) * 0.01 * (1 - e);
          P.setY(i, h);
          const k = 1 - 0.3 * Math.pow(e, 3); col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = k;   // darker toward the pit's edges
        }
        eg.setAttribute("color", new BufferAttribute(col, 3)); eg.computeVertexNormals();
        const em = new Mesh(eg, new MeshStandardMaterial({ map: tx, vertexColors: true, roughness: 1 })); em.position.set(sx, sy + 0.002, sz); em.receiveShadow = true; dust.add(em);
        const cg = new IcosahedronGeometry(1, 0), cm = new MeshStandardMaterial({ color: 0x5e4630, roughness: 1, flatShading: true });
        const clods = new InstancedMesh(cg, cm, 130), M4 = new Matrix4(), Q = new Quaternion(), E = new Euler(), SV = new Vector3(), PV = new Vector3();
        for (let i = 0; i < 130; i++) {   // small clods and grains on the earth
          const x = (r2() - 0.5) * 0.9, z = (r2() - 0.5) * 0.9, e = Math.max(Math.abs(x), Math.abs(z)) / 0.495, r = 0.006 + r2() * (i < 24 ? 0.026 : 0.012);
          E.set(r2() * 6, r2() * 6, r2() * 6); Q.setFromEuler(E); SV.set(r, r * (0.6 + r2() * 0.4), r * (0.8 + r2() * 0.4));
          PV.set(sx + x, sy + 0.002 + 0.006 + 0.15 * Math.pow(Math.max(0, 1 - e * e), 1.4) + r * 0.3, sz + z); M4.compose(PV, Q, SV); clods.setMatrixAt(i, M4);
        }
        clods.instanceMatrix.needsUpdate = true; clods.castShadow = true; dust.add(clods);
      }
      ctx2.shared.sotahSlab = {
        on: false,
        set(v) {
          this.on = !!v; dust.visible = this.on; if (sotahBase) sotahBase.visible = !this.on;   // SOTAH_EARTH_700
          // SOTAH_HINGE_700 (יוני, 17.12.2026 21:08: ״רק צריך להיות מחובר כאילו עם צירים״): הטבלה נפתחת כמכסה על ציר שבשפתה המערבית -
          // שפתה המערבית נשארת במקומה, והמזרחית עולה (72 מעלות). הציר והזווית - בחירת מודל
          // SOTAH_REST_700 (יוני, 18.12.2026 01:17: ״אני רוצה שזה עדיין יהיה מחובר ולא עומד באויר״): הציר בשפה העליונה המערבית, בגובה
          // הרצפה, והטבלה מתהפכת עליו ושוכבת על הרצפה ממערב לגומה - מחוברת, ולא באוויר
          if (this.on) { const a = Math.PI, ox = 0.5, oy = -0.08; slab.position.set(sx - 0.5 + ox * Math.cos(a) - oy * Math.sin(a), sy + 0.08 + ox * Math.sin(a) + oy * Math.cos(a), sz); slab.rotation.set(0, 0, a); }
          else { slab.position.set(sx, sy, sz); slab.rotation.set(0, 0, 0); }
          if (ctx2.requestRender) ctx2.requestRender();
        }
      };
      ctx2.labels.push({ text: "טבלא של שיש וטבעת — עפר הסוטה", x: sx, y: sy + 1.7, z: sz, size: 0.9 });
      // SOTAH_PILL_700 (יוני, 17.12.2026 18:07: ״תבדוק את המתג של הטבלה... כבר 3 פעמים תוקן ולא מוצג״; 18:08: ״אני רוצה לראות את המתג
      // הצף!״): עד עכשיו המתג היה רק שורה בכרטיס של המקום. עכשיו גם כפתור צף על המודל, מעל הטבלה - כמו ״הסר ענן״. אותו מצב כמו השורה
      // (ctx2.shared.sotahSlab.on); מקומו בעולם בכל פריים (אחרי ההזזה של המידות, WARP)
      {
        const _sp = new Vector3();
        (ctx2.shared.modelButtons || (ctx2.shared.modelButtons = [])).push({
          id: "sotahSlab", label: "הסר את הטבלא", labelOn: "החזר את הטבלא", maxDist: 45,
          title: "״וטבלא של שיש, וטבעת היתה קבועה בה. וכשהוא מגביהה, נוטל עפר מתחתיה״ (סוטה ב, ב).",
          anchor: () => { g.updateWorldMatrix(true, false); _sp.set(sx, sy + 1.1, sz).applyMatrix4(g.matrixWorld); return [_sp.x, _sp.y, _sp.z]; },
          get: () => !!ctx2.shared.sotahSlab.on,
          set: (on) => {
            ctx2.shared.sotahSlab.set(on); if (typeof ctx2.shared.opMark === "function") ctx2.shared.opMark("sh_sota", on ? "o1" : "o0");   // (והשורה שבכרטיס מסומנת כמותו)
            // SOTAH_CLOSE_700: בהסרה - המבט מתקרב אל העפר (כמו בשורה שבכרטיס, 70-ui.slots.js)
            if (on && ctx2.ui && typeof ctx2.ui.fly === "function") { const sh = ctx2.shared.otem && ctx2.shared.otem.mode === "shemaya"; ctx2.ui.fly(sh ? [-9.9, 24.0, -5.9] : [-7.3, 24.0, -5.9], [-8.6, 22.1, -7.4]); }
          }
        });
      }
    }
    // 1.4.0: the gold liners of the room are the CARVED gold (Yoma 54a "כרובים דצורתא"; I Kings 6:29 - cherubim, palms, open flowers), the
    // First Temple plugin's canvas carving (45-vessels.js int_carvedMat); plain gold if that fails
    let lineMat = M2.gold;
    try { lineMat = int_carvedMat(5, 10); lineMat.userData.tmSame = 1; /* SAME_ENV_800: שני הקירות שווים */ ctx2.labels.push({ text: "כרובים דצורתא — פיתוחי הקירות (יומא נד.)", x: -25, y: 50, z: -9.3, size: 1.3 }); } catch (e) { console.warn("[heichal] carvings skipped:", e && e.message); }
    // PISH_DOORS_420: the north liner with the cell's door at x -7.6..-5.4 (the way from the cell into the house)
    H2.box(g, 57.9, 40, 0.6, lineMat, -36.55, F, -9.68); H2.box(g, 0.9, 40, 0.6, lineMat, -4.95, F, -9.68); H2.box(g, 2.2, 33.8, 0.6, lineMat, -6.5, F + 6.2, -9.68);
    const lineS = H2.box(g, 61, 40, 0.6, lineMat, -35, F, 9.68);
    H2.box(g, 0.6, 40, 18.76, lineMat, -65.18, F, 0);
    cut.push(lineS);
    // YACHIN_WIN_501 (מכתב שהעביר יוני, 9.12.2026; יוני: ״בגדול זה בן אדם צודק, אז תעבור על המקורות ותתקן״): יכין (מידות ג, ח, אות עה,
    // 819:463): ״מפסגין בהשרשרות הללו עד נגד העטרות שממעל לחלונות ההיכל שהיו תחת תקרת האולם. שהרי תקרת האולם ממעל לחלל ההיכל
    // וחלונותיו״; (אות עו, 819:465): ״היו כיפות מוזהבות ממעל להחלונות של היכל בחוץ... וכן מוכח דאם העטרות בפנים ההיכל היו, האיך
    // כשיפסגו באולם יהיו יכולים לראות העטרות שבפנים״ - לכן חלונות ההיכל שהעטרות מעליהם פונים אל האולם: שני חלונות בכותל שבין ההיכל
    // לאולם, מעל פתח ההיכל (גובהם כחלונות שמעל התאים), וכיפה מוזהבת מעל כל אחד מצד האולם (ATAROT_488, DOMES). עד 5.0.0 החלונות היו רק
    // בכותלי הצפון והדרום, ומתוך האולם לא נראו. מספרם, מקומם וגודלם - בחירות מודל. הכותל: ארבע אמות מבחוץ (צד האולם) עם החלונות, ושתיים
    // מבפנים שלמות, כשאר חלונות ההיכל
    const GWIN_Z = [-2.75, 2.75], GWIN_Y = 55.75;   // the windows' centres (z) and their bottom (y; 3 x 2.5, as the windows over the cells)
    const gateWall = new Group(); g.add(gateWall);   // 1.9.1: kept - R. Yehuda's way (below) puts a passage in its north jamb while it is shown
    H2.wall(gateWall, { axis: "z", length: 20, height: 85, thickness: 2, mat: M2.gold, occlude: false, cx: -3.5, cz: 0, y: F, openings: [{ center: 0, width: 10, height: 20 }] });
    H2.wall(gateWall, { axis: "z", length: 20, height: 85, thickness: 4, mat: M2.gold, occlude: false, cx: -0.5, cz: 0, y: F,
      openings: [{ center: 0, width: 10, height: 20 }, ...GWIN_Z.map((z) => ({ center: -z, width: 3, height: 2.5, y0: GWIN_Y - F }))] });   // (axis z: the shape's x is -z)
    // OTEM_501 (יוני, 10.12.2026, 112: ״א״ - מתג ״האוטם״): R. Shemaya (Middot 4:6, 645:146): ״האוטם שש אמות. המפתן גבוה מהארץ שש אמה בבנין
    // אטום חומה סתומה וצריך לומר מעלות היו באולם שמהן עולים על המפתן ומורדות בהיכל לירד בהן מהמפתן״ - as the Maasei LaMelech (Beit
    // HaBechirah 4:3, 4304:315) brings it in the name of another book: ״שהקרקע האולם וההיכל כולו בשוה אלא שהמפתן הזה הי׳ מפסיק ביניהן כמו
    // מחיצה״. So: the floors as they are; in the gateway a threshold of solid building six amot high (its depth the wall's six, its breadth
    // the gateway's ten); steps in the ulam up to it and in the heichal down from it (twelve of half an amah each side); the gateway's twenty
    // from the threshold up, its doors with it (the great gate, "great-gate", and the bare marble behind them). The default - the base
    // under the whole house (the Yachin, 4:6, 819:580; the Tosafot Yom Tov there, 948:174), as until now. The steps' number and depth,
    // and the walls' height (not raised) - model choices
    const OT_H = 6, OTK = { on: false };
    const gateWallS = new Group(); gateWallS.visible = false; g.add(gateWallS);
    H2.wall(gateWallS, { axis: "z", length: 20, height: 85, thickness: 2, mat: M2.gold, occlude: false, cx: -3.5, cz: 0, y: F, openings: [{ center: 0, width: 10, height: 20, y0: OT_H }] });
    H2.wall(gateWallS, { axis: "z", length: 20, height: 85, thickness: 4, mat: M2.gold, occlude: false, cx: -0.5, cz: 0, y: F,
      openings: [{ center: 0, width: 10, height: 20, y0: OT_H }, ...GWIN_Z.map((z) => ({ center: -z, width: 3, height: 2.5, y0: GWIN_Y - F }))] });
    const otemG = new Group(); otemG.visible = false; otemG.name = "otem-shemaya"; g.add(otemG);
    H2.box(otemG, 6.03, OT_H + 0.015, 10, M2.marble, -1.5, F, 0);   // the threshold, x -4.5..1.5. OTEM_CLEAN_702 (סריקת ההדגמות, M-072): מאית וחצי מעל כותל הזהב שתחת הפתח - שניהם היו באותו מקום בדיוק, ורצפת המפתן הבהבה בין שיש לזהב
    // STAIRS_MARBLE_502 (יוני, 10.12.2026: ״מדרגות בשיש״): of the threshold's marble (until now the default grey stone)
    H2.stairs(otemG, { width: 10, totalRise: OT_H, steps: 12, dir: "W", x: 7.5, y: F, z: 0, tread: 0.5, mat: M2.marble });     // in the ulam, up westward to it
    H2.stairs(otemG, { width: 10, totalRise: OT_H, steps: 12, dir: "E", x: -10.5, y: F, z: 0, tread: 0.5, mat: M2.marble });   // in the heichal, from it down westward
    ctx2.labels.push({ text: "האוטם — המפתן, שש אמות (רבנו שמעיה)", x: 4, y: F + OT_H + 2.5, z: 6.5, size: 1.1, layer: "otemShemaya" });
    ctx2.layers.otemShemaya = otemG;
    const otemSet = (m) => {
      OTK.on = m === "shemaya";
      otemG.visible = OTK.on;
      const tun = ctx2.shared.__pishTunnelOn;
      gateWall.visible = !OTK.on && !tun; gateWallS.visible = OTK.on && !tun;
      if (tun && ctx2.shared.pishTunnel) ctx2.shared.pishTunnel(true);   // OTEM_501: R. Yehuda's way of the reading chosen
      for (const nm of ["great-gate", "behind-doors"]) { const o = g.getObjectByName(nm); if (o) o.position.y = OTK.on ? OT_H : 0; }
      if (ctx2.shared.cellsHeights) ctx2.shared.cellsHeights.sync();   // CELLS_LOW_502: no otem under the house - the cells from the heichal's floor
      // OTEM_501: a demonstration through the doorway that runs - again from its start, in the reading chosen (its ways and its eyes
      // are of its start)
      try {
        const SH = ctx2.shared, run = (id) => (SH.demoStops || []).some((d) => d && d.id === id && typeof d.running === "function" && d.running());
        if (run("hei-pish-demo") && typeof SH.pishpeshDemo === "function") SH.pishpeshDemo();
        else if (run("hei-gate-demo") && SH.greatGate) SH.greatGate.demo(SH.greatGate.mode);
        if (run("hei-yk-entry") && SH.ykEntry && typeof SH.ykEntry.start === "function") SH.ykEntry.start();
      } catch (_) {}
      if (ctx2.requestRender) ctx2.requestRender();
    };
    // OTEM_501 (יוני, 10.12.2026: ״טיפלת בפתיחת הדלתות בשיטה שלו?״): the floor's rise over the threshold and its steps, in R. Shemaya's
    // reading (0 elsewhere, and in the other) - the threshold x -4.5..1.5, six amot; its steps, twelve of half an amah, in the heichal
    // x -10.5..-4.5 and in the ulam 1.5..7.5 (as drawn above); all ten amot wide (|z| <= 5). For the demonstrations' figures and the morning order's
    const otemRise = (x, z) => {
      if (!OTK.on || Math.abs(z) > 5) return 0;
      if (x >= -4.5 && x <= 1.5) return OT_H;
      if (x > -10.5 && x < -4.5) return Math.min(OT_H, (Math.floor((x + 10.5) / 0.5) + 1) * 0.5);
      if (x > 1.5 && x < 7.5) return Math.min(OT_H, (Math.floor((7.5 - x) / 0.5) + 1) * 0.5);
      return 0;
    };
    ctx2.shared.otem = { get mode() { return OTK.on ? "shemaya" : "base"; }, set: otemSet, rise: otemRise };
    // BEHIND_DOORS_306 (a report sent on to the user, 20.11.2026; the user: "רק בבית שני"): "והפנימיות נפתחות לתוך הבית לכסות אחר
    // הדלתות, שכל הבית טוח בזהב, חוץ מאחר הדלתות" (Middot 4:1). The gate wall was all gold; now its inner face beside the doorway -
    // from the doorway to the side walls' liners, the doors' height (Tiferet Yisrael there: "חוץ מאותן ה' אמות מזה ומזה לדלתות
    // כגובה הדלתות, דמדאין הזהב נראה כשנפתחות") - is the building's bare marble, under the inner doors when they stand open. In the
    // Tanna Kamma's reading only (ctx2.shared.greatGate.set); what was there instead of gold is not said - the marble, a model choice
    const bareBehind = new Group();
    bareBehind.name = "behind-doors";
    g.add(bareBehind);
    for (const sd of [-1, 1]) H2.box(bareBehind, 0.05, 20, 4.38, M2.marble, -4.53, F, sd * 7.19);
    // 1.9.1 (the user: "תוסיף הדגמה לפתיחת הדלתות לשתי השיטות"; "תוסיף רעש של פתיחת דלת כבדה ופתיחה ע״י מפתח מזהב (פותות - רק רש״י)"):
    // ===== 1.9.2 (the user, on the two demonstrations: "בהדגמת הפשפש אני רוצה שההדגמה ממש תכניס אותי לתוך הפשפש ולא מלמעלה עם מעקב";
    // "הדגמת הדלת - לא רואים את ב' הדלתות, ההדגמה לא מספיק חיה"; "ההדגמה מציגה בכל פעם רק את א' מן השיטות"): THE WALK - the camera at a
    // man's eye (3.2 amot over the floor) along keys [t (s), eye, look], smooth through them (Catmull-Rom; a key repeated is a pause), led in
    // from wherever the camera is (1.4 s), with the Mishnah's words under the picture for each stage and events at set moments. A press on
    // the model (a drag) ends the walk where it is; the doors finish by themselves. ctx2.shared.walk = { run(keys, caps, onEnd, events),
    // stop(), on, LEAD }. The speed and the eye's height - model choices.
    // 1.9.2 (the user: "כל ההדגמות יותר איטיות"): every demonstration runs at SLOW of its written timing - the walk, the doors, the
    // captions and the sounds alike (all of them are written in "demo seconds"; the clocks below divide the real time by SLOW)
    const SLOW = ctx2.shared.demoSlow || (ctx2.shared.demoSlow = 1.5);
    //@@include cap-read
    const DEMO_STOPS = ctx2.shared.demoStops || (ctx2.shared.demoStops = []);   // 90-entry.js stopDemos: any switch stops these first
    // BAR_RESTART_702 (סריקת ההדגמות, M-047): ״מההתחלה״ בסרגל ההדגמה גם להדגמה שכולה הליכה (המסבה, כניסת הכהן הגדול): ההליכה עצמה, "walk", אינה יודעת להתחיל מחדש, והכפתור לא הופיע
    const barOf = (restart) => { const w = () => DEMO_STOPS.find((d) => d.id === "walk"); return { pause: () => { const q = w(); if (q) q.pause(); }, resume: () => { const q = w(); if (q) q.resume(); }, paused: () => { const q = w(); return !!(q && q.paused()); }, restart }; };
    const DW = (() => {
      const LEAD = 1.4;
      let S = null, capEl = null;
      // 1.9.2: CENTRIPETAL Catmull-Rom (alpha 0.5) - the uniform one overshot at the corners and on long legs (the mesibah's walk went out
      // through its wall: the far start of the lead-in pulled the first leg's tangent); the lead-in itself (from wherever the camera was to
      // the first key) is a plain eased line, and the far start is not a neighbour of the legs after it
      const crc = (P0, P1, P2, P3, u) => {
        const d = (A, B) => Math.max(1e-4, Math.sqrt(Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2])));
        const t1 = d(P0, P1), t2 = t1 + d(P1, P2), t3 = t2 + d(P2, P3), t = t1 + u * (t2 - t1);
        const L = (A, B, ta, tb) => A.map((v, q) => ((tb - t) * v + (t - ta) * B[q]) / (tb - ta));
        const A1 = L(P0, P1, 0, t1), A2 = L(P1, P2, t1, t2), A3 = L(P2, P3, t2, t3);
        const B1 = L(A1, A2, 0, t2), B2 = L(A2, A3, t1, t3);
        return L(B1, B2, t1, t2);
      };
      const at = (keys, t, k) => {
        const n = keys.length;
        if (t <= keys[0][0]) return keys[0][k];
        if (t >= keys[n - 1][0]) return keys[n - 1][k];
        let i = 0;
        while (i < n - 2 && t > keys[i + 1][0]) i++;
        const u = (t - keys[i][0]) / Math.max(1e-6, keys[i + 1][0] - keys[i][0]);
        if (i === 0) { const e = u * u * (3 - 2 * u), a = keys[0][k], b = keys[1][k]; return [0, 1, 2].map((q) => a[q] + (b[q] - a[q]) * e); }
        // CUT_HARD_702 (GATE_PLAN_702): חיתוך (tCut: עד חלק עשרים של שנייה, אל מקום רחוק) אינו תעופה: עד חציו המבט הראשון, ומשם השני. עד כאן עברה העין ארבע־חמש תמונות בתוך הכתלים. ומשני צדיו אין העקומה מושכת אל המבט שמעבר לו
        const cut = (j) => j > 0 && j < n - 1 && keys[j + 1][0] - keys[j][0] <= 0.06 && Math.hypot(keys[j + 1][1][0] - keys[j][1][0], keys[j + 1][1][1] - keys[j][1][1], keys[j + 1][1][2] - keys[j][1][2]) > 6;
        if (cut(i)) return (u < 0.5 ? keys[i] : keys[i + 1])[k].slice();
        const P = (j) => keys[Math.max(1, Math.min(n - 1, j))][k];
        return crc(cut(i - 1) ? P(i) : P(i - 1), P(i), P(i + 1), cut(i + 1) ? P(i + 1) : P(i + 2), u);
      };
      // WALK_SOFT_204 (the user, 12.11.2026 02:14: "המצלמה במסיבה כשהיא פונה שמאלה/ימינה זווית המעבר יותר חלקה ולא ריצה מוזרה של
      // המצלמה ... בעיה זו קיימת גם בפשפשים"): until 2.0.3 the look POINT went by a curve from key to key - at a corner it swept from far
      // ahead to far aside within a second, and the eye spun. A walk run with { soft: true } turns BY ANGLE: the heading and the tilt
      // at each key are those of its look point; between the keys they go evenly, smoothed over TURN_W seconds to each side (a turn
      // begins a little before its corner and ends a little after it); and no leg turns faster than TURN_MAX degrees a second - a leg
      // that would is given more time, and the keys, the captions and the events after it move with it (W.now(): the walk's WRITTEN
      // second, for a demonstration that keeps its own clock). { from, count }: only the legs from the written second `from` on, among
      // the first `count` keys, are so stretched; after the key `count` the look goes by its points again and the times stay as
      // written (the great gate's views, which follow the wicket's walk in one run)
      const TURN_W = 0.7, TURN_MAX = 40;
      const softPlan = (keys, from, cnt) => {
        const n = keys.length, yaw = [], pit = [], ts = [keys[0][0]], cuts = [];
        for (let i = 0; i < n; i++) {
          const e = keys[i][1], l = keys[i][2], dx = l[0] - e[0], dy = l[1] - e[1], dz = l[2] - e[2];
          let y = Math.atan2(dx, dz);
          if (i) { while (y - yaw[i - 1] > Math.PI) y -= 2 * Math.PI; while (y - yaw[i - 1] < -Math.PI) y += 2 * Math.PI; }
          yaw.push(y);
          pit.push(Math.atan2(dy, Math.hypot(dx, dz)));
          if (i) {
            const dt = keys[i][0] - keys[i - 1][0], need = Math.abs(yaw[i] - yaw[i - 1]) * 180 / Math.PI / TURN_MAX;
            // CUT_SOFT_702 (הסריקה, M-020): מעבר של חלק עשרים של שנייה אל מקום רחוק הוא חיתוך: אינו נמתח, והפנייה אינה מוחלקת מעבר לו (עד כאן היה נעשה טיסה של שלוש שניות דרך הכתלים)
            const cut = i > 1 && dt > 0 && dt <= 0.06 && Math.hypot(keys[i][1][0] - keys[i - 1][1][0], keys[i][1][1] - keys[i - 1][1][1], keys[i][1][2] - keys[i - 1][1][2]) > 6;
            if (cut) cuts.push([ts[i - 1], ts[i - 1] + dt]);
            ts.push(ts[i - 1] + (!cut && i > 1 && i <= cnt && dt > 0 && keys[i - 1][0] >= from - 1e-6 ? Math.max(dt, need) : dt));
          }
        }
        return { src: keys.map((k) => k[0]), ts, yaw, pit, tu: 1e9, cuts };
      };
      const pw = (xs, ys, x) => {   // the broken line through (xs, ys) at x; beyond its ends it goes on one for one
        const n = xs.length;
        if (x <= xs[0]) return ys[0] + (x - xs[0]);
        if (x >= xs[n - 1]) return ys[n - 1] + (x - xs[n - 1]);
        let i = 0;
        while (i < n - 2 && x > xs[i + 1]) i++;
        return ys[i] + (x - xs[i]) / Math.max(1e-6, xs[i + 1] - xs[i]) * (ys[i + 1] - ys[i]);
      };
      const lin = (xs, ys, x) => (x <= xs[0] ? ys[0] : x >= xs[xs.length - 1] ? ys[ys.length - 1] : pw(xs, ys, x));
      const softLook = (P, t, e, d) => {   // (d: the written look point's distance - the controls' pivot stays where it was written)
        let y = 0, p = 0, lo = -1e9, hi = 1e9;
        for (const [a, b] of P.cuts || []) { if (t >= b) lo = Math.max(lo, b); else if (t <= a) hi = Math.min(hi, a); else { lo = a; hi = b; } }   // CUT_SOFT_702
        for (let k = -4; k <= 4; k++) { const w = 1 - Math.abs(k) / 5, tt = Math.max(lo, Math.min(hi, t + k * TURN_W / 4)); y += w * lin(P.ts, P.yaw, tt); p += w * lin(P.ts, P.pit, tt); }
        y /= 5;
        p /= 5;
        const c = Math.cos(p);
        return [e[0] + Math.sin(y) * c * d, e[1] + Math.sin(p) * d, e[2] + Math.cos(y) * c * d];
      };
      const caption = (text) => {
        text = tm_en(text);   // ENGLISH_702
        if (!capEl) {
          capEl = document.createElement("div");
          capEl.id = "tm-walk-cap";
          capEl.setAttribute("dir", "rtl");
          Object.assign(capEl.style, { position: "fixed", left: "50%", bottom: "64px", transform: "translateX(-50%)", maxWidth: "min(760px, 74vw)",
            background: "rgba(var(--tm-ui-rgb, 42,32,22), 0.8)", color: "#f4ead0", font: "17px/1.55 var(--font-main, inherit)", padding: "8px 18px",
            borderRadius: "10px", zIndex: "40", pointerEvents: "none", textAlign: "center", userSelect: "none", boxShadow: "0 2px 10px rgba(0,0,0,0.35)" });
          document.body.appendChild(capEl);
        }
        if (capEl.textContent !== (text || "")) capEl.textContent = text || "";
        capEl.style.display = text ? "block" : "none";
      };
      // 1.9.2: a walk sees with a wider eye (66 degrees instead of 48 - the doorway is narrow), and gives the old one back at its end
      let fov0 = 0;
      const setFov = (v) => { const cam = ctx2.camera; if (cam && cam.isPerspectiveCamera && Math.abs(cam.fov - v) > 0.01) { cam.fov = v; cam.updateProjectionMatrix(); } };
      const stop = () => {
        if (!S) return;
        const s2 = S;
        S = null;
        if (fov0) { setFov(fov0); fov0 = 0; }
        caption("");
        if (s2.onEnd) { try { s2.onEnd(); } catch (_) {} }
      };
      ctx2.animated.push(() => {
        if (!S) return;
        if (S.pausedAt != null) return;   // DEMO_PAUSE_207: paused - the clock stands, the eye is the viewer's
        const cam = ctx2.camera, c = ctx2.controls;
        if (!cam) return;
        const t = (performance.now() - S.t0) / 1000 / SLOW;
        const e = at(S.keys, t, 1);
        let l = at(S.keys, t, 2);
        if (S.soft) {   // WALK_SOFT_204
          const w = Math.max(0, Math.min(1, (S.soft.tu - t) / TURN_W));
          if (w > 0) { const sl = softLook(S.soft, t, e, Math.max(0.5, Math.hypot(l[0] - e[0], l[1] - e[1], l[2] - e[2]))); l = [0, 1, 2].map((q) => l[q] + (sl[q] - l[q]) * w); }
        }
        if (S.blend) {   // DEMO_PAUSE_207: after a pause, from where the viewer left the eye back to the walk's, in 0.9 s
          const w0 = Math.min(1, (performance.now() - S.blend.at) / 900), w = w0 * w0 * (3 - 2 * w0), P0 = S.blend.pos, T0 = S.blend.tg;
          for (let q = 0; q < 3; q++) { e[q] = P0[q] + (e[q] - P0[q]) * w; l[q] = T0[q] + (l[q] - T0[q]) * w; }
          if (w0 >= 1) S.blend = null;
        }
        // MES_ORBIT_603 (יוני, 14.12.2026: ״מצלמה קפיצות לא ברורות כשהוא מסתובב (בא׳ השיטות) המבט צריך להיות קצת מרוחק כדי שיראה את
        // כל הלול הזה״): opt.camFn - מבט משלו (מחוץ לעין) בחלק מן ההליכה; המעבר אליו וממנו - חלק, בקבוע זמן של שליש שנייה
        if (S.camFn) {
          let r = null; try { r = S.camFn(); } catch (_) {}
          const now = performance.now(), dt = Math.min(0.1, Math.max(0, (now - (S.cfT || now)) / 1000)); S.cfT = now;
          if (r) S.cfUntil = now + 1200;
          if (r || now < (S.cfUntil || 0)) {
            const P1 = r ? r[0] : e, T1 = r ? r[1] : l, P0 = S.cfP || cam.position.toArray(), T0 = S.cfL || (c && c.target ? c.target.toArray() : l), k = 1 - Math.exp(-dt / 0.33);
            S.cfP = P0.map((v, q) => v + (P1[q] - v) * k); S.cfL = T0.map((v, q) => v + (T1[q] - v) * k);
            for (let q = 0; q < 3; q++) { e[q] = S.cfP[q]; l[q] = S.cfL[q]; }
          } else { S.cfP = S.cfL = null; }
        }
        // HOLD_DRIFT_700 (יוני, 19.12.2026: ״שאין שניות פנויות שלא משתנה כלום״): מבט שעומד במקומו בין שני מפתחות זהים (2.5 שניות ויותר) אינו
        // קופא - העין מתקרבת מעט וסובבת מעט סביב מה שהיא מביטה בו, וחוזרת, ברכות (עד חצי אמה הצידה ו־3.5% קרוב יותר). בחירת מודל
        if (!S.camFn && !S.blend) {
          const K7 = S.keys; let i7 = 0; while (i7 < K7.length - 2 && t > K7[i7 + 1][0]) i7++;
          const a7 = K7[i7], b7 = K7[i7 + 1], dt7 = b7 ? b7[0] - a7[0] : 0;
          if (b7 && i7 > 0 && dt7 >= 2.5 && t >= a7[0] && t <= b7[0] && Math.abs(a7[1][0] - b7[1][0]) + Math.abs(a7[1][1] - b7[1][1]) + Math.abs(a7[1][2] - b7[1][2]) + Math.abs(a7[2][0] - b7[2][0]) + Math.abs(a7[2][1] - b7[2][1]) + Math.abs(a7[2][2] - b7[2][2]) < 0.05) {
            const s7 = Math.sin(Math.PI * (t - a7[0]) / dt7), w7 = s7 * s7, dx = e[0] - l[0], dy = e[1] - l[1], dz = e[2] - l[2], d = Math.hypot(dx, dy, dz);
            const th = Math.min(0.07, 0.5 / Math.max(1, d)) * w7, c7 = Math.cos(th), n7 = Math.sin(th), k7 = 1 - 0.035 * w7;
            cam.position.set(l[0] + (dx * c7 - dz * n7) * k7, l[1] + dy * k7, l[2] + (dx * n7 + dz * c7) * k7);
            if (c && c.target) c.target.set(l[0], l[1], l[2]);
            cam.lookAt(l[0], l[1], l[2]);
          } else { cam.position.set(e[0], e[1], e[2]); if (c && c.target) c.target.set(l[0], l[1], l[2]); cam.lookAt(l[0], l[1], l[2]); }
        } else {
        cam.position.set(e[0], e[1], e[2]);
        if (c && c.target) c.target.set(l[0], l[1], l[2]);
        cam.lookAt(l[0], l[1], l[2]);
        }
        let cap = "";
        for (const [ct, txt] of S.caps) if (t >= ct) cap = txt;
        caption(cap);
        // DEMO_SKIP_N1: the walk's time went back (the bar's "אחורה"): the events after the new second are to come again
        if (S.lastT != null && t < S.lastT - 1e-6) S.events = S.evAll.filter((ev) => ev[0] > t);
        S.lastT = t;
        while (S.events.length && t >= S.events[0][0]) { const ev = S.events.shift(); try { ev[1](); } catch (_) {} if (!S) return; }
        if (t >= S.keys[S.keys.length - 1][0] + 0.4) stop();
      });
      // DEMO_PAUSE_207: a press on the model pauses the walk (90-entry.js) - until 2.0.7 it ended it
      const pauseW = () => { if (S && S.pausedAt == null) S.pausedAt = performance.now(); };
      const resumeW = () => {
        if (!S || S.pausedAt == null) return;
        S.t0 += performance.now() - S.pausedAt;
        S.pausedAt = null;
        const cam = ctx2.camera, c = ctx2.controls;
        if (cam && c && c.target) S.blend = { pos: cam.position.toArray(), tg: c.target.toArray(), at: performance.now() };
      };
      const W = {
        LEAD,
        read: tm_capRead,   // CAP_KB_702: אותו זמן קריאה גם להדגמות הקרבנות (55-tamid.js)
        run(keys, caps, onEnd, events, opt) {
          stop();
          keys = tm_capHold(keys, caps, SLOW);   // CAP_LAST_702
          caps = tm_capRead(caps, keys[keys.length - 1][0] + 0.4, SLOW);   // CAP_READ_702
          keys = tm_capHold(keys, caps, SLOW);
          const cam = ctx2.camera, c = ctx2.controls;
          const k0 = [0, cam ? cam.position.toArray() : keys[0][1], c && c.target ? c.target.toArray() : keys[0][2]];
          if (cam && cam.isPerspectiveCamera) { fov0 = cam.fov; setFov(66); }
          // WARP_FLOOR_487 (the wall check of 8.12.2026): the keys are the house's numbers - the eye and its look where they are SHOWN (the
          // courts measured between the walls, 58-warp.js: ctx2.shared.warpP), as a place's flight (90-entry.js flyTo); until now the eye
          // stood at the numbers themselves, 2.5 to 7.5 amot from what it looks at beyond the courts' walls (opt.shown: given as shown)
          const wq = !(opt && opt.shown) && typeof ctx2.shared.warpP === "function" ? ctx2.shared.warpP : (a) => a;
          let K = [k0].concat(keys.map(([t, eye, look]) => [t + LEAD, wq(eye), wq(look)])), wp = (t) => t, soft = null;
          if (opt && opt.soft) {   // WALK_SOFT_204
            const cnt = opt.count === undefined ? K.length - 1 : Math.min(K.length - 1, opt.count);   // (K has the lead-in's key before the walk's)
            soft = softPlan(K, (opt.from || 0) + LEAD, cnt);
            wp = (t) => pw(soft.src, soft.ts, t);
            if (cnt < K.length - 1) soft.tu = soft.ts[cnt];
            K = K.map((k, i) => [soft.ts[i], k[1], k[2]]);
          }
          S = { t0: performance.now(), onEnd, soft, keys: K, camFn: opt && typeof opt.camFn === "function" ? opt.camFn : null,
            caps: (caps || []).map(([t, txt]) => [wp(t + LEAD), txt]),
            events: (events || []).map(([t, fn]) => [wp(t + LEAD), fn]).sort((a, b) => a[0] - b[0]) };
          S.evAll = S.events.slice(); S.cnt = opt && opt.count != null ? Math.min(S.keys.length - 1, opt.count) : 0;   // PATH_AHEAD_702
        },
        // DEMO_SKIP_N1 (the user, 23.11.2026: "קדימה / אחורה" in every demonstration): the milliseconds (of the demonstration clock) to the start of the
        // next stage - a stage is a caption - or, backward, to the start of this one (to the one before it when this one began less than 1.5 written
        // seconds ago, and to the very start before the first); null where there is none
        stageMs(dir) {
          if (!S) return null;
          const t = ((S.pausedAt != null ? S.pausedAt : performance.now()) - S.t0) / 1000 / SLOW, end = S.keys[S.keys.length - 1][0] + 0.4;
          const T = [0].concat(S.caps.map((c) => c[0])).filter((x) => x < end - 0.3).sort((a, b) => a - b);
          if (dir > 0) { const nx = T.find((x) => x > t + 0.05); return nx == null ? null : (nx - t) * 1000 * SLOW; }
          if (t < 0.15) return null;
          let pv = 0;
          for (const x of T) if (x < t - 1.5) pv = x;
          return (pv - t) * 1000 * SLOW;
        },
        // DEMO_PROGRESS_487 (the user's 341: a progress bar): how much of the walk has gone, 0..1 (the lead-in is its start); -1 with no walk
        frac() {
          if (!S) return -1;
          const t = ((S.pausedAt != null ? S.pausedAt : performance.now()) - S.t0) / 1000 / SLOW, end = S.keys[S.keys.length - 1][0];
          return end > 0 ? Math.max(0, Math.min(1, t / end)) : 0;
        },
        // DEMO_SCRUB_702 (יוני, 27.12.2026, 53 - ציר זמן שאפשר לגרור): המילישניות (של שעון ההדגמה) מן הרגע הזה אל החלק f (0 עד 1); והשלבים: [חלק, כיתוב]
        seekMs(f) { if (!S) return null; const t = ((S.pausedAt != null ? S.pausedAt : performance.now()) - S.t0) / 1000 / SLOW, end = S.keys[S.keys.length - 1][0]; return (Math.max(0, Math.min(0.995, f)) * end - t) * 1000 * SLOW; },
        marks() { if (!S) return []; const end = S.keys[S.keys.length - 1][0]; return end > 0 ? S.caps.map(([t, x]) => [t / end, x]).filter((q) => q[0] < 1) : []; },
        // the walk's written second now, from its own start (after the lead-in)
        now() { if (!S) return -1; const t = ((S.pausedAt != null ? S.pausedAt : performance.now()) - S.t0) / 1000 / SLOW; return (S.soft ? pw(S.soft.ts, S.soft.src, t) : t) - LEAD; },   // DEMO_PAUSE_207: stands while paused
        stop,
        // PATH_AHEAD_702 (סריקת ההדגמות, C-044: במסבה, כשהעין פנתה, הכהן שלפניה ״נזרק״ אל מחוץ לגשר, ורגליו באוויר): הנקודה שבמסלול ההליכה, d אמות לפני העין - ולא לפי הכיוון שהעין מביטה בו.
        // [x, y, z של העין שם, הכיוון שם], או null כשנשארו פחות משתי אמות עד סוף ההליכה
        ahead(d) {
          if (!S) return null; const K7 = S.keys, end = K7[Math.min(K7.length - 1, S.cnt || K7.length - 1)][0]; let t = ((S.pausedAt != null ? S.pausedAt : performance.now()) - S.t0) / 1000 / SLOW, a = at(K7, t, 1), L = 0;
          if (t < LEAD) { t = LEAD; a = at(K7, t, 1); }   // WALKER_START_702 (M-113): בזמן שהעין טסה אל תחילת ההליכה הוא כבר עומד במקומו, לפניה (עד כאן הופיע שם ברגע אחד אחרי שהגיעה)
          while (t < end) { const t2 = Math.min(end, t + 0.08), b = at(K7, t2, 1), q = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); if (L + q >= d) { const u = (d - L) / Math.max(1e-6, q), p = a.map((v, i) => v + (b[i] - v) * u), c = at(K7, Math.min(end, t2 + 0.25), 1), e = at(K7, Math.max(0, t - 0.25), 1); return [p[0], p[1], p[2], Math.atan2(c[0] - e[0], c[2] - e[2])]; } L += q; a = b; t = t2; }
          return L > 2 ? [a[0], a[1], a[2], null] : null;
        },
        seek(t) { if (S && !S.soft) S.t0 = (S.pausedAt != null ? S.pausedAt : performance.now()) - (t + LEAD) * 1000 * SLOW; },   // (the checks' way to a moment: SEEK_488)
        get on() { return !!S; }
      };
      ctx2.shared.walk = W;
      DEMO_STOPS.push({ id: "walk", running: () => !!S, stop, pause: pauseW, resume: resumeW, paused: () => !!(S && S.pausedAt != null) });
      return W;
    })();
    // ===== KOHEN_ACTOR_211 (the user, 15.11.2026, of the walk from the wicket to the great gate: a whole priest, not a hand): ONE PRIEST
    // WHO WALKS AND USES HIS HANDS - the lotteries' priest (55-payis.js, his parts in ctx2.shared.priestKit) on the morning service's
    // skeleton (55-tamid.js makeFigKit: two arms - shoulder, elbow, grip - and the feet), built when a demonstration first needs him.
    // KOH.pose(o) each frame: o.x, o.y, o.z - where he stands; o.yaw - his facing (without it: the way he moves); his step goes by the
    // distance moved (the arms swing, the feet, a little rise and fall); o.base - "rest" | "hold" (the right arm bent, something in the
    // hand); o.armR / o.armL = { p: [x, y, z] (a point of the world for the palm), w: 0..1, pole: [x, y, z] (his own frame: where the
    // elbow leans) } - the arm reaches there (two bones; a far point stretches the arm toward it); o.key = { dir: [x, y, z], turn } |
    // true - the key in his right hand (life-size; `dir` - the way it points); o.xray - the right arm and the key are drawn over the
    // stone (inside a wall). KOH.hide(). Model choices: his look (as the lotteries' priests), the key's form and size.
    await tm_yield();   // LOAD_SLICE_R10
    const KOH = (() => {
      let A = null, bad = false;
      const KEYL = 0.36;
      const DN = new Vector3(0, -1, 0), XV = new Vector3(1, 0, 0), tS = new Vector3(), tD = new Vector3(), tP = new Vector3(), tU = new Vector3(), tE = new Vector3(), tF = new Vector3(), tW = new Vector3();
      const qS = new Quaternion(), qE = new Quaternion(), qI = new Quaternion();
      const BASE = { rest: [0.05, 0.08, -0.15], hold: [-0.55, 0.05, -1.0] };
      const DEF_POLE = { 1: [0.35, -1, -0.5], "-1": [-0.35, -1, -0.5] };
      const build = () => {
        const K = ctx2.shared.priestKit;
        if (!K || bad) { bad = true; return null; }
        try {
          const FS = K.FS, sc = (q) => q.scale(FS, FS, FS), W1 = (q) => K.white(q);
          const up = K.UP * FS, fo = K.FORE * FS, sx = K.SH_X * FS, sy = K.SH_Y * FS;
          const gUp = sc(K.sleeveUp(up / FS).clone());
          const gFo = sc(K.sleeveFo(fo / FS).clone());
          // HAND_A2: the hand at rest, and closed round what he holds (o.props, o.key - setActor); the grip's place: the closed hand's middle
          // KAF_HANDS_800 (30.12.2026, דיווחי המחתה והכף): כף היד על פרק משלה (wr), בסוף הזרוע - היא מסתובבת אל הכלי (o.hR, o.hL; fists). כשהפרק ישר - כמו שהיה
          const gHands = new Proxy({}, { get: (_, ps) => ({ 1: K.handWr(1, ps), "-1": K.handWr(-1, ps) }) });
          const gAt = (side) => (K.handAt ? K.handAt(side, "grip") : new Vector3(0, -0.08, 0.03));
          const gFoot = (side) => sc(K.footGeo(side).translate(-side * 0.1, 0, 0));
          const g0 = new Group(), lean = new Group(), S = new Group();
          g0.name = "kohen-actor";
          g0.visible = false;
          g0.add(lean);
          S.scale.setScalar(FS);
          lean.add(S);
          // SCAN_702 (M-010; כמו STAND_BENT_700 בשאר הדמויות): הוא מתכופף מן המותניים. עד כאן נטה כולו מן הרגליים, כמו מקל, כשהניח את המחתה וכשצבר את הקטורת. הכתונת בשני חלקים: low - עד
          // המותניים, ובקבוצה B, שמסתובבת במותניים - כל מה שמעליהם (U - הגוף והראש, AR - הזרועות). כשהוא זקוף - כמו שהיה
          const waist = !!(K.gRobeLow && K.gRobeUp && K.WAIST && K.kidBody), WY = waist ? K.WAIST * FS : 0;
          const B = waist ? new Group() : null, U = waist ? new Group() : S, AR = waist ? new Group() : lean, low = waist ? new Mesh(K.gRobeLow, K.mRobe) : null;
          if (waist) { B.position.y = WY; lean.add(B); U.scale.setScalar(FS); U.position.y = AR.position.y = -WY; B.add(U, AR); low.castShadow = true; S.add(low); }
          const body = new Mesh(waist ? K.gRobeUp : K.gRobeBody, K.mRobe);
          body.castShadow = true;
          U.add(body);
          U.add(new Mesh(K.at(new CylinderGeometry(0.066, 0.072, 0.09, 12), 0, 1.925, 0), K.mSkin));   // the neck
          const sash = new Mesh(K.gSash, K.mSashDyed);   // KOH_CARRY_211: white in the reading "של בוץ", and for the High Priest on Yom Kippur (o.white)
          U.add(sash);
          const NK = new Group(), NKY = 1.86; NK.position.y = NKY; U.add(NK);   // KAF_HANDS_800: הראש והמגבעת על הצוואר - נוטה אל מה שהוא עושה (o.nod)
          const hgA = K.headOn(NK, K.HEAD_Y - NKY, K.mBeards[1 % K.mBeards.length], 1); if (K.tefOn) K.tefOn(hgA);   // TEFILLIN_A2 (fix-a2's request; the user's decision 67): the head's tefillin - gone by themselves on Yom Kippur (55-payis.js, ykEntry)
          const hat = new Mesh(K.gHat, K.mHat);
          hat.position.y = K.HAT_Y - NKY;
          NK.add(hat);
          const mRobeX = K.mRobe.clone(), mSkinX = (K.mHand || K.mSkin).clone();   // the right arm's own materials (drawn over the stone inside a wall)
          mRobeX.transparent = mSkinX.transparent = true;
          const arm = (side, mR, mS) => {
            const sh = new Group();
            sh.position.set(side * sx, sy, 0);
            AR.add(sh);
            const m1 = new Mesh(gUp, mR);
            sh.add(m1);
            const el = new Group();
            el.position.y = -up;
            sh.add(el);
            const m2 = new Mesh(gFo, mR), m3 = new Mesh(gHands.rest[side], mS), wr = new Group();
            wr.position.y = -fo; wr.add(m3);   // KAF_HANDS_800
            el.add(m2, wr);
            const grip = new Group(), G = gAt(side);
            grip.position.set(G.x, -fo + G.y, G.z);
            el.add(grip);
            for (const m of [m1, m2, m3]) m.castShadow = true;
            return { sh, el, wr, grip, G, meshes: [m1, m2, m3], hand: m3, side, q0: new Quaternion(), e0: new Quaternion() };
          };
          const L = arm(1, K.mRobe, K.mHand || K.mSkin), R = arm(-1, mRobeX, mSkinX);
          const fl = new Mesh(gFoot(1), K.mSkin), fr = new Mesh(gFoot(-1), K.mSkin);
          fl.position.x = 0.1 * FS;
          fr.position.x = -0.1 * FS;
          g0.add(fl, fr);
          g0.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
          g.add(g0);
          const keyM = new MeshStandardMaterial({ color: 0xd9b24a, roughness: 0.3, metalness: 0.9, transparent: true });
          const key = new Group();
          key.visible = false;
          { const kk = (KEYL + 0.13) / 0.27; key.add(new Mesh(tm_keyG(0.27).scale(kk, kk, kk).rotateZ(Math.PI / 2).rotateX(Math.PI).translate(-0.13, 0, 0), keyM));   // KEY_702: טבעת, צווארון, קנה חרוט ושיניים (עד כאן - גליל, קובייה וטבעת)
            for (const m of key.children) { m.castShadow = true; m.userData.noPick = true; } }
          g.add(key);
          A = { g0, lean, B, U, low, body, WY, bw: null, L, R, fl, fr, key, sash, K, white: false, props: null, mats: [mRobeX, mSkinX, keyM], P: { sx, sy, up, fo, gd: -gAt(1).y }, gHands, NK, ph: 0, wk: 0, yaw: 0, yawT: null, last: null, xray: false };
        } catch (_) { bad = true; A = null; }
        return A;
      };
      const setBase = (arm, v, side) => { arm.sh.rotation.set(v[0], 0, side * v[1]); arm.el.rotation.set(v[2], 0, 0); };
      // two bones to a point given in his own frame; w - how far from the base pose toward it
      const reach = (a, arm, side, t, pole, w, L9) => {
        if (!(w > 0.001)) return;
        const P = a.P, L1 = P.up, L2 = L9 || P.fo + (P.gd || 0.08);   // HAND_A2: to the closed hand's middle (KAF_HANDS_800: L9 - אל פרק היד)
        arm.q0.copy(arm.sh.quaternion);
        arm.e0.copy(arm.el.quaternion);
        tS.set(side * P.sx, P.sy, 0);
        tD.copy(t).sub(tS);
        const d = Math.min(L1 + L2 - 0.004, Math.max(Math.abs(L1 - L2) + 0.03, tD.length()));
        tD.normalize();
        const cA = Math.min(1, Math.max(-1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))), Aa = Math.acos(cA);
        const pl = pole || DEF_POLE[side];
        tP.set(pl[0], pl[1], pl[2]);
        tP.addScaledVector(tD, -tP.dot(tD));
        if (tP.lengthSq() < 1e-4) { tP.set(0, 0, -1); tP.addScaledVector(tD, -tP.dot(tD)); }
        tP.normalize();
        tU.copy(tD).multiplyScalar(Math.cos(Aa)).addScaledVector(tP, Math.sin(Aa));       // the upper arm
        tE.copy(tS).addScaledVector(tU, L1);                                             // the elbow
        tF.copy(tS).addScaledVector(tD, d).sub(tE).normalize();                          // the forearm
        qS.setFromUnitVectors(DN, tU);
        tF.applyQuaternion(qI.copy(qS).invert());
        qE.setFromUnitVectors(DN, tF);
        arm.sh.quaternion.copy(arm.q0).slerp(qS, Math.min(1, w));
        arm.el.quaternion.copy(arm.e0).slerp(qE, Math.min(1, w));
      };
      const toLocal = (a, p, out) => {   // a point of the world in his own frame
        const dx = p[0] - a.g0.position.x, dz = p[2] - a.g0.position.z, c = Math.cos(a.yaw), sn = Math.sin(a.yaw);
        const ly = p[1] - a.g0.position.y - a.lean.position.y, lz = dx * sn + dz * c, th = a.lean.rotation.x;   // YK_KK_488: his bow (o.lean) - the point in the bowed frame
        if (a.bw) { const b = a.bw, yy = ly - (a.WY - b.d), zz = lz + 0.55 * b.d; return out.set(dx * c - dz * sn, yy * b.c + zz * b.s + a.WY, -yy * b.s + zz * b.c); }   // SCAN_702 (M-010)
        return th ? out.set(dx * c - dz * sn, ly * Math.cos(th) + lz * Math.sin(th), -ly * Math.sin(th) + lz * Math.cos(th)) : out.set(dx * c - dz * sn, ly, lz);
      };
      // SCAN_702 (M-010): הכיפוף הקטן ביותר שבו שתי הידיים מגיעות אל מקומן - במותניים (עד 80 מעלות), ורק אז מן הברכיים (עד שלוש עשיריות); באותו חשבון של stoopFor (fig-kit.js)
      const bowTo = (a, pts, k, d0) => {   // k - כמה מן הכיפוף עכשיו, שלא יקפוץ אליו; d0 - קודם מן הברכיים, במידה הזאת (KAF_STEPS_800), והמותניים - רק מה שחסר
        a.bw = null;
        const P = a.P, RR = (P.up + P.fo) * 0.97, SY = P.sy - a.WY, L = pts.filter((v) => v[1]).map(([sd, p]) => { const q = toLocal(a, p, new Vector3()); return [q.x - sd * P.sx, q.y, q.z]; });
        const far = (th, d) => { const c = Math.cos(th), sn = Math.sin(th); let m = 0; for (const [x, y, z] of L) { const yy = y - (a.WY - d), zz = z + 0.55 * d; m = Math.max(m, Math.hypot(x, yy * c + zz * sn - SY, -yy * sn + zz * c)); } return m; };
        const least = (fn, hi) => { if (fn(0)) return 0; if (!fn(hi)) return hi; let lo = 0, v = hi; for (let i = 0; i < 14; i++) { const m = (lo + v) / 2; if (fn(m)) v = m; else lo = m; } return v; };
        let th = least((q) => far(q, d0 || 0) <= RR, 1.39), d = th >= 1.389 ? Math.max(d0 || 0, least((q) => far(1.39, q) <= RR, 0.3)) : d0 || 0;
        th *= k; d *= k;
        a.bw = th > 1e-3 ? { th, d, c: Math.cos(th), s: Math.sin(th) } : null;
      };
      // KAF_HANDS_800: כף היד מכוונת אל הכלי. hand(side, h) -> { W - פרק היד, q - סיבוב הכף, shape - תנוחתה }, בעולם: h = { C, ax, wd } - אגרוף סביב ידית (אמצעו; כיוון הידית, מצד הזרת אל האצבע; ומן
      // האגרוף אל פרק היד), או { P, F, N } - כף פתוחה (אמצעה, כיוון האצבעות, ולאן פניה). mix - בין שתיים. בכל אלה - אותם מקומות כמו o.armR, בלי ההסטה של WARP
      const HB = {}, YV = new Vector3(0, 1, 0), V3 = (v) => (v.isVector3 ? v.clone() : new Vector3(v[0], v[1], v[2])), mB = (x, y) => new Matrix4().makeBasis(x, y, new Vector3().crossVectors(x, y));
      const fistOf = (side) => { if (HB[side]) return HB[side]; const K = ctx2.shared.priestKit, G = K.handAt(side, "grip"), Ax = K.handAt(side, "gripAx").normalize(), Wh = G.clone().negate(); Wh.addScaledVector(Ax, -Wh.dot(Ax)).normalize();
        return (HB[side] = { G, Ax, B: mB(Ax, Wh).transpose(), P: mB(new Vector3(0, -1, 0), new Vector3(-side * Math.sin(0.95), 0, -Math.cos(0.95))).transpose() }); };
      const hand = (side, h) => {
        const f = fistOf(side);
        if (h.C) { const x = V3(h.ax).normalize(), y = V3(h.wd); y.addScaledVector(x, -y.dot(x)).normalize(); const q = new Quaternion().setFromRotationMatrix(mB(x, y).multiply(f.B)); return { q, W: V3(h.C).sub(f.G.clone().applyQuaternion(q)), shape: h.shape || "grip" }; }
        const x = V3(h.F).normalize(), y = V3(h.N); y.addScaledVector(x, -y.dot(x)).normalize();
        return { q: new Quaternion().setFromRotationMatrix(mB(x, y).multiply(f.P)), W: V3(h.P).addScaledVector(x, -0.062 * ctx2.shared.priestKit.FS), shape: h.shape || "flat" };
      };
      const mixH = (h1, h2, u) => (u <= 0 ? h1 : u >= 1 ? h2 : { q: h1.q.clone().slerp(h2.q, u), W: h1.W.clone().lerp(h2.W, u), shape: u < 0.5 ? h1.shape : h2.shape });
      const bodyQ = (a, out) => { out.setFromAxisAngle(YV, a.yaw); if (a.bw) out.multiply(qI.setFromAxisAngle(XV, a.bw.th)); return out; };
      const toWorld = (a, v) => { const y1 = v.y - a.WY, b = a.bw || { c: 1, s: 0, d: 0 }, ly = y1 * b.c - v.z * b.s + a.WY - b.d, lz = y1 * b.s + v.z * b.c - 0.55 * b.d, c = Math.cos(a.yaw), sn = Math.sin(a.yaw), p = a.g0.position; return new Vector3(p.x + v.x * c + lz * sn, p.y + a.lean.position.y + ly, p.z - v.x * sn + lz * c); };
      const pose = (o) => {
        const a = A || build();
        if (!a) return false;
        const now = performance.now(), first = !a.g0.visible || !a.last || now - a.last.t > 600;
        let moved = first ? 0 : Math.hypot(o.x - a.last.x, o.z - a.last.z);
        if (moved > 2.5) moved = 0;                                   // a jump (another scene) is no step
        a.ph += moved * 2.9;
        a.wk = first ? 0 : a.wk + ((moved > 0.002 ? 1 : 0) - a.wk) * 0.2;
        let yaw = o.yaw;
        if (yaw == null) yaw = moved > 0.004 ? Math.atan2(o.x - a.last.x, o.z - a.last.z) : a.yawT == null ? a.yaw : a.yawT;
        a.yawT = yaw;
        let dy = yaw - a.yaw;
        while (dy > Math.PI) dy -= 2 * Math.PI;
        while (dy < -Math.PI) dy += 2 * Math.PI;
        a.yaw = first || o.snap ? yaw : a.yaw + dy * 0.2;
        a.last = { x: o.x, z: o.z, t: now };
        const sw = Math.sin(a.ph), wk = a.wk;
        a.g0.visible = true;
        a.g0.position.set(o.x, o.y, o.z);
        a.g0.rotation.y = a.yaw;
        a.lean.position.y = Math.abs(Math.cos(a.ph)) * 0.035 * wk;
        // YK_KK_488: a bow (forward); SCAN_702 (M-010): מן המותניים, כמה שהידיים צריכות
        a.lean.rotation.x = 0;
        if (a.B) { if (o.lean > 0.001) bowTo(a, [[-1, o.hR ? o.hR.W.toArray() : o.armR && o.armR.p], [1, o.hL ? o.hL.W.toArray() : o.armL && o.armL.p]], Math.min(1, o.lean / 0.3), o.drop); else a.bw = null; const b = a.bw; a.B.rotation.x = b ? b.th : 0; a.K.kidBody({ bend: a.B, body: a.low, neck: null }, b ? { drop: b.d, back: 0.55 * b.d, th: b.th, lift: 0 } : null, b ? 1 : 0); }
        else a.lean.rotation.x = o.lean || 0;
        const st7 = o.stride == null ? 1 : o.stride;   // PAN_CLEAR_700 (ה): פסיעה קצרה (בין שתי הפרוכות)
        a.fl.position.z = 0.17 * sw * wk * st7;
        a.fr.position.z = -0.17 * sw * wk * st7;
        const hold = o.base === "hold";
        const mix = (b, s2) => [b[0] + (-0.32 * s2 - b[0]) * wk, b[1] + (0.08 - b[1]) * wk, b[2] + (-0.25 - b[2]) * wk];
        const carry = o.base === "carry";   // KOH_CARRY_211: both arms bent, something in each hand (o.props = { r, l }: his own things, hung on the hands)
        const hang = (v) => (a.bw ? [v[0] - a.bw.th * 0.92, v[1], v[2]] : v);   // KAF_HANDS_800: זרוע שאינה אוחזת - תלויה למטה גם כשהוא כפוף (עד כאן נשארה צמודה לגופו, מורמת לאחור)
        setBase(a.R, hold || carry ? BASE.hold : hang(mix(BASE.rest, sw)), -1);
        setBase(a.L, carry ? BASE.hold : hang(mix(BASE.rest, -sw)), 1);
        { const wh = !!o.white || !!(ctx2.shared.payis && ctx2.shared.payis.avnet === "butz"); if (a.white !== wh) { a.white = wh; a.sash.material = wh ? a.K.mSashWhite : a.K.mSashDyed; } }
        { const pr = o.props || null; if (a.props !== pr) { if (a.props) { if (a.props.r) a.R.grip.remove(a.props.r); if (a.props.l) a.L.grip.remove(a.props.l); } a.props = pr; if (pr) { if (pr.r) a.R.grip.add(pr.r); if (pr.l) a.L.grip.add(pr.l); } } }
        if (o.armR) reach(a, a.R, -1, toLocal(a, o.armR.p, tW), o.armR.pole, o.armR.w == null ? 1 : o.armR.w);
        if (o.armL) reach(a, a.L, 1, toLocal(a, o.armL.p, tW), o.armL.pole, o.armL.w == null ? 1 : o.armL.w);
        a.NK.rotation.x = o.nod || 0;
        for (const [arm, side, H] of [[a.R, -1, o.hR], [a.L, 1, o.hL]]) {   // KAF_HANDS_800
          arm.wr.quaternion.identity(); arm.grip.position.set(arm.G.x, -a.P.fo + arm.G.y, arm.G.z); arm.short = 0;
          if (!H) continue;
          const w = H.w == null ? 1 : H.w;
          toLocal(a, [H.W.x, H.W.y, H.W.z], tW); arm.short = Math.max(0, tE.set(side * a.P.sx, a.P.sy, 0).distanceTo(tW) - a.P.up - a.P.fo);   // (short - כמה חסר לזרוע; לבדיקות)
          reach(a, arm, side, tW, H.pole, w, a.P.fo);
          bodyQ(a, qS).invert().multiply(H.q); qE.copy(arm.sh.quaternion).multiply(arm.el.quaternion).invert().multiply(qS); arm.wr.quaternion.slerp(qE, Math.min(1, w));
        }
        const xr = !!o.xray;
        if (xr !== a.xray) {
          a.xray = xr;
          for (const m of a.mats) { m.depthTest = !xr; m.needsUpdate = true; }
          for (const m of a.R.meshes) m.renderOrder = xr ? 21 : 0;
          a.key.traverse((q) => { q.renderOrder = xr ? 22 : 0; });
        }
        a.key.visible = !!o.key;
        // HAND_A2: a hand that holds something closes round it
        if (a.gHands) for (const [A2, held, H] of [[a.R, !!(o.key || (a.props && a.props.r)), o.hR], [a.L, !!(a.props && a.props.l), o.hL]]) { const gq = a.gHands[H && !(H.w < 0.5) ? H.shape : held ? "grip" : "rest"][A2.side]; if (A2.hand.geometry !== gq) A2.hand.geometry = gq; }
        if (o.key) {
          a.g0.updateMatrixWorld(true);
          a.R.grip.getWorldPosition(a.key.position);
          if (o.key.dir) tD.set(o.key.dir[0], o.key.dir[1], o.key.dir[2]).normalize();
          else { a.R.el.getWorldPosition(tE); tD.copy(a.key.position).sub(tE).normalize(); }
          a.key.quaternion.setFromUnitVectors(XV, tD);
          if (o.key.turn) a.key.rotateX(o.key.turn);
        }
        return true;
      };
      // fists(pr, k): האגרוף מסתובב על פרק היד, במידת k, עד שבית היד של מה שהוא נושא (ציר z של pr.r, pr.l) עובר בתוכו - ולא מתחתיו. carry(side, at): אותו דבר, מחושב לעומד במקומו: הכף, והכלי שבה
      const fistTo = (side, d, k, out) => out.identity().slerp(qE.setFromUnitVectors(fistOf(side).Ax, d), k);
      const fists = (pr, k) => { const a = A; if (!a) return; for (const [arm, side, g7] of [[a.R, -1, pr && pr.r], [a.L, 1, pr && pr.l]]) { if (!g7 || g7.parent !== arm.grip) continue; fistTo(side, tD.set(0, 0, 1).applyQuaternion(g7.quaternion), k, arm.wr.quaternion); tW.copy(arm.G).applyQuaternion(arm.wr.quaternion); arm.grip.position.set(tW.x, tW.y - a.P.fo, tW.z); } };
      const carry = (side, at, k) => {
        const a = A || build(), P = a.P, X1 = new Vector3(1, 0, 0), qs = new Quaternion().setFromEuler(new Euler(BASE.hold[0], 0, side * BASE.hold[1])), qf = qs.clone().multiply(new Quaternion().setFromAxisAngle(X1, BASE.hold[2])), rq = new Quaternion().setFromAxisAngle(X1, 1.55);
        const W = new Vector3(0, -P.fo, 0).applyQuaternion(qf).add(new Vector3(0, -P.up, 0).applyQuaternion(qs)).add(new Vector3(side * P.sx, P.sy, 0)), wq = fistTo(side, new Vector3(0, 0, 1).applyQuaternion(rq), k, new Quaternion());
        const hq = qf.clone().multiply(wq), p = W.clone().add(fistOf(side).G.clone().applyQuaternion(hq)), y7 = new Quaternion().setFromAxisAngle(YV, at.yaw), T = (v) => v.applyQuaternion(y7).add(new Vector3(at.x, at.y, at.z));
        return { hand: { W: T(W), q: y7.clone().multiply(hq), shape: "grip" }, p: T(p), q: y7.clone().multiply(qf).multiply(rq) };
      };
      // arms(): המרפקים ופרקי הידיים, בעולם, אחרי pose
      const arms = () => { const a = A, o = {}; for (const [arm, k] of [[a.R, "R"], [a.L, "L"]]) { const e = new Vector3(0, -a.P.up, 0).applyQuaternion(arm.sh.quaternion).add(arm.sh.position), w = new Vector3(0, -a.P.fo, 0).applyQuaternion(tQ9.copy(arm.sh.quaternion).multiply(arm.el.quaternion)).add(e); o["E" + k] = toWorld(a, e); o["W" + k] = toWorld(a, w); } o.up = new Vector3(0, 1, 0).applyQuaternion(bodyQ(a, tQ9)); return o; };
      const tQ9 = new Quaternion(), mouth = () => { const a = A, FS = ctx2.shared.priestKit.FS, y = a.NK.position.y; return toWorld(a, new Vector3(0, 1.984 - y, 0.142).multiplyScalar(FS).applyAxisAngle(XV, a.NK.rotation.x).add(new Vector3(0, y * FS, 0))); };   // mouth() - מקום פיו
      return { pose, hand, mix: mixH, fists, carry, arms, mouth, KEYL, hide() { if (A) { A.g0.visible = false; A.key.visible = false; A.last = null; } }, dims() { const a = A || build(); return a ? a.P : null; },
        get shown() { return !!(A && A.g0.visible); }, get actor() { return A; } };
    })();
    await tm_yield();   // LOAD_SLICE_R10
    ctx2.shared.kohenActor = KOH;
    // SOUNDS_300 (the user's items 7 and 10, 18.11.2026; "קול צעדים יחף אמור להיות יחסית נמוך"): THE PRIEST'S SOFT BAREFOOT STEPS - one
    // "steps" loop of 90-entry.js (ctx2.shared.sfxLoop) while KOH's place changes, whoever poses him (the wicket's walk, the great gate's
    // after it, the High Priest's); none while he stands or is hidden. kohSteps(level) every frame of a running demonstration (0 while it
    // is paused), kohSteps(-1) at its end. A halt under a quarter of a second is no halt (a corner); a jump is no walk
    const walkPaused = () => { const w = DEMO_STOPS.find((d) => d && d.id === "walk"); try { return !!(w && w.paused()); } catch (_) { return false; } };
    const kohSteps = (() => {
      let L = null, last = null, until = 0;
      return (level) => {
        try {
          if (level < 0) { if (L) L.stop(); L = null; last = null; until = 0; return; }
          const a = KOH.actor, now = performance.now();
          if (a && a.g0.visible) {
            const p = a.g0.position;
            if (last && now > last.t) { const v = Math.hypot(p.x - last.x, p.z - last.z) / ((now - last.t) / 1000); if (v > 0.4 && v < 12) until = now + 250; }
            last = { x: p.x, z: p.z, t: now };
          } else { last = null; until = 0; }
          const v = level > 0 && now < until ? level : 0;
          if (!L && v > 0 && typeof ctx2.shared.sfxLoop === "function") L = ctx2.shared.sfxLoop("steps");
          if (L) L.set(v);
        } catch (_) {}
      };
    })();
    // 1.9.2 (the user: "תעשה גם הדגמה למסיבה"): THE MESIBAH, WALKED at a man's eye (DW), in the reading chosen in the cells' row, with
    // its floating colour lit all the way (mesibahGlow) - the Mishnah's way (Middot 4:5, book 89): "ומסבה היתה עולה מקרן מזרחית צפונית
    // לקרן צפונית מערבית, שבה היו עולים לגגות התאים. היה עולה במסבה ופניו למערב... הגיע למערב, והפך פניו לדרום... הגיע לדרום, והפך פניו
    // למזרח. היה מהלך בדרום, עד שהוא מגיע לפתחה של עליה, שפתחה של עליה פתוח לדרום". The readings with a staircase (z -30..-27, x -4.5..-76.5,
    // 22..64): up the steps westward, on the roofs south along the west and east along the south, to the aliyah's door (x -30, z 35, 67..75).
    // The Rambam's (the default): along his cell, the lowest of its strip, westward; at its west end the eye RISES in a flight to the roofs -
    // he does not say how one went up (the dotted line of the floating colour) - and walks on. A button on the model at the mesibah's foot,
    // and a place of the tree. The eye's height (3.2-3.4 over the floor or the step), the timing - model choices.
    {
      // ROOF_502: by the roof of the heights chosen (curRoof: 34 or 37; 52 until 5.0.2) - read when the walk starts
      const Y0 = 22, ys = (x) => Y0 + ((-4.5 - x) / 72) * (curRoof() - 22) + 3.4;   // the eye over the step at x
      let RW = 37.1;                                                    // the eye on the roofs (3.1 over the walk's floor) - set by MWof
      // ROOF_WALK_603 (יוני, 16.12.2026: ההולך שלפני העין ״על הרצפה שהעין הולכת עליה״, בכל ההליכות): על גג המערב העין הלכה ב־x ‎-79.5,
      // מעל המעקה (x ‎-82.5..-77.5, שתי אמות מעל הגג), ולא מעל רצפת ההילוך (x ‎-77.5..-71.5). הכהן עמד על המעקה, אמה ועשירית מתחת
      // לעין, וראשו היה מעל התמונה (נמדד בכל חמש השיטות, שש שניות). עכשיו העין מעל אמצע רצפת ההילוך (WX), כמו בשיטת רבי יהוסף
      const WX = -74.5;
      // ALIYAH_DOOR_501: the roofs' walk, the steps and the bridge, to the door of the reading (A); about 8 amot a second on the steps
      const roofOf = (A) => {
        const run = A.xe + 74, RS = 67 - curRoof(), yS = (x) => RW + Math.min(RS, Math.max(0, (x + 74) / run * RS));
        const xm = (-74 + A.xe) / 2, xt = A.xe - 2, t1 = 18 + (xm + 78) / 8, t2 = 18 + (xt + 78) / 8, yT = yS(A.xe);
        return {
          roof: [
            [17.0, [WX, RW, 25.0], [WX, RW - 0.6, 45]],   // ROOF_WALK_603
            // PATH_AHEAD_702: הפנייה אל הגשר בשלוש נקודות קרובות (העקומה סטתה כאמה דרומה, והכהן עבר מחוץ למעקה הגשר)
            [17.5, [WX + 0.2, RW, 27.1], [WX + 5.2, RW - 0.5, 32.4]],
            [18.0, [-73.2, RW + 0.05, 28.35], [xm, yS(xm) - 0.6, 29.2]],
            [18.0 + (t1 - 18.0) * 0.16, [-73.2 + (xm + 73.2) * 0.16, yS(-73.2 + (xm + 73.2) * 0.16), 28.5], [xm, yS(xm) - 0.6, 28.5]],
            [18.0 + (t1 - 18.0) * 0.4, [-73.5 + (xm + 73.5) * 0.4, yS(-73.5 + (xm + 73.5) * 0.4), 28.5], [xm + 6, yS(xm + 6) - 0.6, 28.5]],   // (על הקו: העקומה סטתה דרומה, אל מעקה המדרגות)
            [t1, [xm, yS(xm), 28.5], [xt, yS(xt) - 0.4, 28.5]],
            [t2, [xt, yS(xt), 28.5], [xt + 14, yT - 0.1, 28.5]],
            [t2 + 1.5, [A.x, yT, 27.0], [A.x, yT - 0.6, 10]],   // on the bridge, turning to the door (in the house's wall, z 16)
            [t2 + 3.5, [A.x, yT, 21.0], [A.x, yT - 0.8, 10]]
          ],
          out: [[t2 + 5.5, [A.x - 8, 73.0, 30.0], [A.x, 71.0, 16.1]], [t2 + 8.0, [A.x, 76.5, 45.0], [A.x, 71.0, 16.1]]]
        };
      };
      // MESIBAH_READ_502: R. Yehosef's way from the north-west corner - up his second flight on the west roofs, and his third on the south
      // ones to the door (about 7 amot a second); the eye 3.1 over the step
      const roofOfY = (A) => {
        const RF = curRoof(), YM = (RF + 67) / 2, yW = (z) => RW + Math.min(1, Math.max(0, (z + 27) / 52.5)) * (YM - RF);
        const yS = (x) => YM + 3.1 + Math.min(67 - YM, Math.max(0, (x + 73) / (A.xe + 73) * (67 - YM)));
        const xm = (-73 + A.xe) / 2, xt = A.xe - 2, t0 = 21.0, t1 = t0 + (xm + 73) / 7, t2 = t0 + (xt + 73) / 7, yT = yS(A.xe);
        return {
          roof: [
            [11.8, [WX, RW, -27.6], [-74.5, RW + 1, 0]],   // ROOF_WALK_603
            [13.0, [-74.5, yW(-25), -25], [-74.5, yW(5) - 0.4, 10]],
            [20.0, [-74.5, yW(24), 24], [-74.5, yW(25.5), 45]],
            [t0, [-73.5, YM + 3.1, 28.5], [xm, yS(xm) - 0.6, 28.5]],
            [t1, [xm, yS(xm), 28.5], [xt, yS(xt) - 0.4, 28.5]],
            [t2, [xt, yS(xt), 28.5], [xt + 14, yT - 0.1, 28.5]],
            [t2 + 1.5, [A.x, yT, 27.0], [A.x, yT - 0.6, 10]],
            [t2 + 3.5, [A.x, yT, 21.0], [A.x, yT - 0.8, 10]]
          ],
          out: [[t2 + 5.5, [A.x - 8, 73.0, 30.0], [A.x, 71.0, 16.1]], [t2 + 8.0, [A.x, 76.5, 45.0], [A.x, 71.0, 16.1]]],
          t1
        };
      };
      // the spiral: round the pillar (x -6, z -28.5) a step of half an amah a quarter second, the eye on the steps' middle (r 1), forward
      // and a little up; from the roof west along the north
      const spiralK = () => {
        const ns = Math.round((curRoof() - 22) * 2), out = [];
        for (let i = 0; i <= ns; i += 3) {
          const th = i * Math.PI / 6, c = Math.cos(th), sn = Math.sin(th), y = 22 + i * 0.5 + 3.2;
          out.push([i * 0.25, [-6 + c, y, -28.5 + sn], [-6 + c - sn * 4, y + 1.2, -28.5 + sn + c * 4]]);
        }
        const tS = ns * 0.25;
        // ROOF_WALK_603: שני מפתחות ביניים על הקו עצמו - העקומה שבין שני מפתחות רחוקים סטתה עד z ‎-31.4, אל מקום הכותל החיצון
        // (שנפתח בזמן ההליכה): לא הייתה שם רצפה, והכהן לא הוצג כשלוש שניות
        const tA = tS + 0.9, xA = -7.5, xB = -72.0, kx = (f) => xA + (xB - xA) * f, kt = (f) => tA + (12.0 - tA) * f;
        out.push([tA, [xA, RW, -28.5], [-30, RW - 0.6, -28.5]], [kt(1 / 3), [kx(1 / 3), RW, -28.5], [kx(1 / 3) - 22, RW - 0.6, -28.5]], [kt(2 / 3), [kx(2 / 3), RW, -28.5], [kx(2 / 3) - 22, RW - 0.6, -28.5]],
          [12.0, [xB, RW, -28.5], [-95, RW - 0.6, -28.5]], [13.2, [WX, RW, -17.0], [WX, RW - 0.6, 6]]);   // (נגמרת ב־x ‎-72: הכהן שלפני העין על רצפת ההילוך, לא על המעקה)
        return { keys: out, tS };
      };
      const MWof = (A) => { RW = curRoof() + 3.1; const R = roofOf(A), rY0 = HT_RM[rmKey()].o[0];
        // ROOF_WALK_603: העלייה במסבה שבצפון - שני מפתחות ביניים על הקו עצמו (העקומה שבין שני מפתחות רחוקים סטתה צפונה, עד מעל הכותל
        // החיצון), והיא נגמרת ב־x ‎-72: הכהן, שלוש אמות וחצי לפני העין, עומד אז על רצפת ההילוך ולא על המעקה שבמערב
        const nk = (t, x) => [t, [x, ys(x), -28.5], [x - 14, ys(x - 14) + 0.6, -28.5]];
        const NK = [nk(0.0, -6.0), nk(1.5, -8.0), nk(4.5, -8 - 64 / 3), nk(7.5, -8 - 128 / 3), [10.5, [-72.0, ys(-72.0), -28.5], [-90, ys(-74.5) + 1.5, -28.5]]];
        return {   // CELLS_SPLIT_502: his lowest floor
        out: R.out,
        spiral: spiralK().keys.concat(R.roof),
        yehosef: (() => { const Y = roofOfY(A); return { keys: [
          ...NK
        ].concat(Y.roof), out: Y.out, t1: Y.t1 }; })(),
        stairs: [
          ...NK,
          [11.8, [WX, RW, -25.5], [WX, RW - 0.6, 0]],   // ROOF_WALK_603
          [13.2, [WX, RW, -17.0], [WX, RW - 0.6, 6]]
        ].concat(R.roof),
        // GRA_MESIBAH_603: בצפון כבכבש; על הגגות בגובה אחד עד לפני הפתח, ובכלונסות למעלה אל הפתח (כ־4 אמות בשנייה)
        gra: (() => { const A = ADS[ADK.mode], tE = 18 + (A.x + 78) / 8, tC = tE + 1.5, tU = tC + (67 - curRoof()) / 4; return { keys: [
          ...NK,
          [11.8, [WX, RW, -25.5], [WX, RW - 0.6, 0]],   // ROOF_WALK_603
          [13.2, [WX, RW, -17.0], [WX, RW - 0.6, 6]],
          [17.0, [WX, RW, 25.0], [WX, RW - 0.6, 45]],
          [18.0, [-73.5, RW, 28.5], [A.x, RW - 0.6, 28.5]],
          [18.0 + (tE - 18.0) / 3, [-73.5 + (A.x - 1.5 + 73.5) / 3, RW, 28.5], [A.x, RW - 0.6, 28.5]],   // (על הקו: העקומה סטתה דרומה עד z 31.6, אל מעל המעקה שבדרום)
          [18.0 + (tE - 18.0) * 2 / 3, [-73.5 + (A.x - 1.5 + 73.5) * 2 / 3, RW, 28.5], [A.x + 4, RW - 0.5, 28.5]],
          [tE, [A.x - 1.5, RW, 28.5], [A.x + 8, RW - 0.4, 28.5]],
          [tC, [A.x, RW, 22.5], [A.x, RW + 5, 12]],
          [tU, [A.x, 70.1, 22.5], [A.x, 70.4, 10]],
          [tU + 1.5, [A.x, 70.1, 16.8], [A.x, 69.6, 10]]
        ], out: [[tU + 3.5, [A.x - 8, 73.0, 30.0], [A.x, 71.0, 16.1]], [tU + 6.0, [A.x, 76.5, 45.0], [A.x, 71.0, 16.1]]], tE, tC, tU }; })(),
        rambam: [
          [0.0, [-6.5, rY0 + 3.2, -28.5], [-30, rY0 + 3.5, -28.5]],
          [9.0, [-77.5, rY0 + 3.2, -28.5], [-95, rY0 + 3.5, -28.5]],
          [10.2, [-79.5, rY0 + 4.0, -28.5], [-79.5, RW + 10, -26.5]],
          [12.2, [WX, RW + 0.4, -27.0], [WX, RW - 0.6, 0]],   // ROOF_WALK_603
          [13.6, [WX, RW, -18.0], [WX, RW - 0.6, 6]]
        ].concat(R.roof)
      }; };
      const C0 = "״ומסבה היתה עולה מקרן מזרחית צפונית לקרן צפונית מערבית, שבה היו עולים לגגות התאים״ (מידות ד, ה)";
      const C1 = "״היה עולה במסבה ופניו למערב. הלך על כל פני הצפון, עד שהוא מגיע למערב״";
      const C2 = "״הגיע למערב, והפך פניו לדרום. הלך כל פני מערב עד שהוא מגיע לדרום״";
      const C3 = "״הגיע לדרום, והפך פניו למזרח. היה מהלך בדרום, עד שהוא מגיע לפתחה של עליה, שפתחה של עליה פתוח לדרום״";
      // MESIBAH_READ_502: the reading's own words (the card cites them; the library's text, letter by letter)
      const CRAMP = "״והיה כעין כבש בצד צפון מההיכל. והכבש הזאת מתחלת להשתפע ועולה״ (תפארת ישראל, יכין, מידות ד, אות לח)";
      // TY_BRIDGE_603: הגשר המשופע שבדרום, בשיטת התפארת ישראל (819:526, אות באות)
      const CBRIDGE = "״אז שוב מתחלת גשר משתפע ממערב למזרח, ממעל לגגי תאים הדרומיים שמחוץ לכותל ההיכל. והגשר הזה עולה בשפוע עד פתח העלייה של ההיכל״ (תפארת ישראל, יכין, מידות ד, אות כד)";
      // GRA_MESIBAH_603: באורי הגר״א (7509:57–58, אות באות)
      const CGRA1 = "״הלך כל פני המערב. פי' על גגות התאים כי המסיבה לא היה אלא מצד צפון״ (באורי הגר״א, מידות ד, ה)";
      const CGRA2 = "״פי' בהכלונסאות היו עולין לעלייה דרך פתח של עליה. ומן העלייה היו עולין לגגה של עליה״ (באורי הגר״א, מידות ד, ה)";
      const CSPI = "״פי' מסיבה בנין כמין עמוד חלול עשוי כמו מעלות סביב והעולה בו עולה דרך היקף״ (כסף משנה, בית הבחירה ד, יב)";
      const CY1 = "״כמין מדרגה היחה עולה ממזרח למערב לאורך התאים״ (רבי יהוסף, במלאכת שלמה, מידות ד, ה)";
      const CY2 = "״עשה בראשה מדרגה אחרת שהיא הולכת מצפון לדרום ואותה המדרגה לא היתה אלא שלש אמות כרוחב המסבה״ (שם)";
      const CY3 = "״ואח\"כ בראש אותה המדרגה עשה מדרגה אחרת ממערב למזרח״ (שם)";
      const MC = {
        ramp: [[0, C0], [2.5, C1], [6.5, CRAMP], [11.6, C2], [17.6, C3], [21.5, CBRIDGE]],
        spiral: (tS) => [[0, C0], [1.0, CSPI], [tS + 0.5, C1], [11.6, C2], [17.6, C3]],
        yehosef: (t1) => [[0, C0], [2.5, C1], [6.5, CY1], [11.6, C2], [13.2, CY2], [21.0, CY3], [t1 + 1.5, C3]],
        stairs: [[0, C0], [2.5, C1], [11.6, C2], [17.6, C3]],
        gra: (tC) => [[0, C0], [2.5, C1], [11.6, C2], [13.6, CGRA1], [17.6, C3], [tC - 0.5, CGRA2]],
        rambam: [[0, C0], [2.5, C1], [9.6, "איך עלו מן המסבה לגגות — לא פירש"], [12.4, C2], [17.6, C3]]
      };
      let mOn = false;
      const glowF = () => (ctx2.shared.features || {}).mesibahGlow;
      // DOOR_OUT_470: at the walk's own end (`done` - its last key reached) the floating colour, the way and the doorway, stays the 15
      // seconds a place gives it (the ui's timer: "↺ החזר הכל" and the presentation end it at once); stopped before its end - off at once
      const stopM = (fromWalk, done) => {
        if (!mOn) return;
        mOn = false;
        { const GM = ctx2.shared.__mesGlowM; if (GM) { GM.bodyM.visible = GM.edgeM.visible = true; GM.chevM.depthTest = false; GM.chevM.needsUpdate = true; } }   // CHEV_FLOOR_503
        if (ctx2.shared.demoWalker) ctx2.shared.demoWalker.set(false);   // WALKER_KOHEN_501
        const F2 = glowF(), AO = ctx2.ui && ctx2.ui.autoOff;
        if (F2 && done && AO && typeof AO.arm === "function") AO.arm(F2.key, () => F2.off(), null);
        else if (F2) F2.off();
        if (!fromWalk) DW.stop();
      };
      ctx2.shared.mesibahDemo = () => {
        const R = ctx2.shared.cellsReading, rb = !R || R.mode === "rambam";
        const F2 = glowF(), AO = ctx2.ui && ctx2.ui.autoOff;
        if (F2 && AO && typeof AO.cancel === "function") AO.cancel(F2.key);   // DOOR_OUT_470: a timer from before - not in the middle of this walk
        if (F2) F2.on();
        mOn = true;
        // CHEV_FLOOR_503 (הערות יוני 12.2026, ב2 34: ״הכהן יוצג תמיד, ויוצג נורמלי״): בזמן ההליכה הגוף הצף בצבע הענבר אינו מוצג (הכהן הלך בתוכו,
        // צבוע), והחצים שעל הרצפה נסתרים מאחורי הכהן (עד כאן צוירו מעל גופו)
        { const GM = ctx2.shared.__mesGlowM; if (GM) { GM.bodyM.visible = GM.edgeM.visible = false; GM.chevM.depthTest = true; GM.chevM.needsUpdate = true; } }
        const MW = MWof(ADS[ADK.mode]), MM = (ctx2.shared.__MES || {}).mode || "ramp";   // ALIYAH_DOOR_501; MESIBAH_READ_502
        const DOOR_OUT = !rb && MM === "yehosef" ? MW.yehosef.out : !rb && MM === "gra" ? MW.gra.out : MW.out;
        const keys = rb ? MW.rambam : MM === "spiral" ? MW.spiral : MM === "yehosef" ? MW.yehosef.keys : MM === "gra" ? MW.gra.keys : MW.stairs;
        const caps = rb ? MC.rambam : MM === "spiral" ? MC.spiral(Math.round((curRoof() - 22) * 2) * 0.25) : MM === "yehosef" ? MC.yehosef(MW.yehosef.t1) : MM === "gra" ? MC.gra(MW.gra.tC) : MC.ramp;
        let done = false;
        // WALKER_KOHEN_501 (יוני: ״הליכה במסיבה תעשה כמו מצב הליכה (כהן)״): a priest walks before the eye, as in the walk mode; at the
        // door (the walk's last key) he goes in - not shown - and the eye goes out to the door's view
        // WALKER_ALWAYS_503 (הערות יוני 12.2026, ב2 34: ״הכהן יוצג תמיד, ויוצג נורמלי! לא מרחף״): גם בשיטת המסבה הלולית - הכהן הולך על
        // המעלות שסביב העמוד, שתי מעלות וחצי לפני העין (עד כאן לא הוצג שם כלל), ומראש הלולים - כבכל ההליכות. ובשיטת הרמב״ם, בעלייה מן
        // התא אל הגגות, שהרמב״ם לא פירש איך היתה - אינו מוצג (עד כאן ״עלה פתאום למעלה״), והכיתוב אומר שלא פירש
        const W5 = ctx2.shared.demoWalker, tSp = Math.round((curRoof() - 22) * 2) * 0.25;
        if (W5 && !rb && MM === "spiral") W5.set(true, { kind: "kohen", at: () => {
          const t = DW.now(); if (!(t >= 0) || t > tSp) return null;
          const sN = Math.min(Math.round((curRoof() - 22) * 2), t / 0.25 + 2.5), th = sN * Math.PI / 6;
          return [-6 + Math.cos(th), 22 + sN * 0.5, -28.5 + Math.sin(th), Math.atan2(-Math.sin(th), Math.cos(th))];
        } });
        else if (W5) W5.set(true, { ahead: 3.4, kind: "kohen", path: true });
        // (the spiral: its three amot are closed all round - the mesibah's outer wall is opened while the eye goes round, so one sees out)
        if (!rb && MM === "spiral" && ctx2.shared.openFor) ctx2.shared.openFor("hei-mesibah", Math.round((curRoof() - 22) * 2) * 250 + 2500);
        const evX = [];   // WALKER_ALWAYS_503
        if (!rb && MM === "spiral") evX.push([tSp + 0.2, () => { if (mOn && W5) W5.set(true, { ahead: 3.4, kind: "kohen", path: true }); }]);
        if (!rb && MM === "gra") evX.push([MW.gra.tE - 1.5, () => { if (mOn && W5) W5.set(false); }]);   // GRA_MESIBAH_603: בטיפוס בכלונסות - העין לבדה (ההולך לא יטפס לפניה)
        if (rb) evX.push([9.2, () => { if (mOn && W5) W5.set(false); }], [12.6, () => { if (mOn && W5) W5.set(true, { ahead: 3.4, kind: "kohen", path: true }); }]);
        DW.run(keys.concat(DOOR_OUT), caps, () => stopM(true, done), [...evX, [keys[keys.length - 1][0], () => { if (ctx2.shared.demoWalker) ctx2.shared.demoWalker.set(false); }], [DOOR_OUT[DOOR_OUT.length - 1][0], () => { done = true; }]],
          { soft: true, count: keys.length,
            // MES_ORBIT_603: בשיטת המסבה הלולית - העין מחוץ למסבה (כותלה החיצון פתוח בזמן הזה), תשע אמות ממזרח לעמוד, ומעט מעל הכהן:
            // כל הלול נראה, הכהן סובב בתוכו, והמבט אינו מסתובב ואינו קופץ. אחר כך - שוב העין שבהליכה
            camFn: !rb && MM === "spiral" ? () => {
              const t = DW.now(); if (!(t >= 0) || t > tSp) return null;
              const sN = Math.min(Math.round((curRoof() - 22) * 2), t / 0.25 + 2.5), th = sN * Math.PI / 6, y = 22 + sN * 0.5;
              return [[3, y + 3.2, -28.5], [-6, y + 0.4, -28.5]];   // (מסביב, ברדיוס - העין נכנסה לתאים שליד המסבה; עכשיו ממזרח, מן האולם, אל הפתח שנפתח, ועולה עם הכהן)
            } : null });   // WALK_SOFT_204: the walk's own legs; DOOR_OUT_470: the way out after them, the look on the doorway
      };
      ctx2.shared.mesibahStop = () => stopM(false);
      DEMO_STOPS.push(Object.assign({ id: "hei-mesibah-demo", running: () => mOn, stop: () => stopM(false) }, barOf(() => { stopM(false); ctx2.shared.mesibahDemo(); })));   // BAR_RESTART_702
      const MBm = Array.isArray(ctx2.shared.modelButtons) ? ctx2.shared.modelButtons : (ctx2.shared.modelButtons = []);
      MBm.push({
        id: "hei-mesibah-demo", label: "הדגמה: הליכה במסבה", labelOn: "עצור את ההדגמה", maxDist: 150,   // 1.9.2: from the north of the house only, seen
        title: "הליכה בגובה העיניים בדרך שבמשנה (מידות ד, ה): במסבה למערב, על גגות התאים לדרום ולמזרח, עד פתח העלייה — בשיטה שנבחרה בתפריט, תחת ״שיטות ומחלוקות״.",
        anchor: () => {
          const p = ctx2.camera && ctx2.camera.position;
          return p && p.z < -36 && p.x > -150 && p.x < 70 ? [-8, 38, -37] : null;
        },
        get: () => mOn,
        set: (v) => { if (v) ctx2.shared.mesibahDemo(); else stopM(false); }
      });
    }
    // 1.9.2 (the user: "תעשה חור - אגב קבוע בקיר לכניסה"): THE DOOR OF THE NORTH-EAST CELL TO THE HEICHAL - "ובקרן מזרחית צפונית היו חמשה
    // פתחים, אחד לתא מן הימין, ואחד לתא שעל גביו, ואחד למסבה, ואחד לפשפש, ואחד להיכל" (Middot 4:3, book 89 line 30) - the Sages' way:
    // "נטל את המפתח ופתח את הפשפש, ונכנס להתא, ומהתא להיכל" (4:2). A real opening, 2.6 wide and 6 high, through the house's north wall 2 amot
    // from its front (x -7.8..-5.2), in every reading of the cells: a clipping box (six planes, clipIntersection) on the materials of the
    // pieces that cross it; while the live section is on, its plane takes the box's place. It is open in the Sages' way (the default) -
    // R. Yehuda's way has the passage in the front wall instead (pishTunnel). Its size and place - model choices.
    const NEDOOR = (() => {
      const B = { x0: -7.8, x1: -5.2, y0: F + 0.08, y1: F + 6, z0: -16.7, z1: -9.3 };
      const planes = [new Plane(new Vector3(-1, 0, 0), B.x0), new Plane(new Vector3(1, 0, 0), -B.x1), new Plane(new Vector3(0, -1, 0), B.y0),
        new Plane(new Vector3(0, 1, 0), -B.y1), new Plane(new Vector3(0, 0, -1), B.z0), new Plane(new Vector3(0, 0, 1), -B.z1)];
      const box = new Box3(new Vector3(B.x0, B.y0, B.z0), new Vector3(B.x1, B.y1, B.z1));
      let meshes = null, on = true, built = false;
      // CELLS_SPLIT_502 (212): as high as the storey of the floor F allows (its ceiling's beams a quarter over it) - of the north reading's
      // heights, or of the Rambam's strip in the house's wall
      const fit = () => {
        const CRk = ctx2.shared.cellsReading, S = CRk && CRk.mode === "rambam" ? HT_RM[rmKey()].h : HT_ST[htKey()];
        let top = F + 6;
        for (let k = 0; k < 3; k++) { const y0 = k === 0 ? S[0] : S[k] - 1, y1 = k < 2 ? S[k + 1] - 1 : S[3] - 1; if (y0 <= F + 0.01 && y1 >= F + 3.5) top = Math.min(F + 6, y1 - 0.25); }
        B.y1 = top; planes[3].constant = -(top - 0.012); box.max.y = top;   // LINTEL_CLEAN_702 (סריקת ההדגמות, M-066): גבול החיתוך היה בדיוק על תחתית המשקוף, וחצי מנקודותיו נעלמו - רצועה מקווקוות לבנה מעל הכהן
      };
      const find = () => {
        meshes = [];
        const bb = new Box3();
        g.updateMatrixWorld(true);
        g.traverse((o) => {
          if (!o.isMesh || !o.material || o.isSprite) return;
          try {
            if (o.isInstancedMesh) { o.computeBoundingBox(); bb.copy(o.boundingBox).applyMatrix4(o.matrixWorld); }
            else { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); bb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); }
            if (bb.intersectsBox(box)) meshes.push(o);
          } catch (_) {}
        });
      };
      ctx2.animated.push(() => {
        if (!built) return;
        const S = ctx2.shared.section;
        if (S && S.on) return;
        if (!meshes) find();
        for (const o of meshes) for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
          if (!m || m.isShaderMaterial || m.isSpriteMaterial) continue;
          if (on) { if (m.clippingPlanes !== planes) { m.clippingPlanes = planes; m.clipIntersection = true; m.needsUpdate = true; } }
          else if (m.clippingPlanes === planes) { m.clippingPlanes = null; m.clipIntersection = false; m.needsUpdate = true; }
        }
        if (on && ctx2.renderer && !ctx2.renderer.localClippingEnabled) ctx2.renderer.localClippingEnabled = true;
      });
      return { set(v) { on = !!v; }, ready() { built = true; meshes = null; fit(); }, get on() { return on; }, get top() { return B.y1; } };
    })();
    // 1.9.3 (the user, of the kuntres, point 11: "שניהם כברירת מחדל"): THE LUL BEHIND THE KAPORET - Zevachim 55b "לול קטן היה אחורי בית
    // הכפורת, גבוה שמונה אמות; כדי להכשיר את העזרה לאכילת קדשי קדשים, ולשחיטת קדשים קלים" (130, line 1924); Rashi (2191, line 2702):
    // "כמין חלון פתוח מן התא שאחורי בית הכפרת לאויר העזרה"; the Rosh on Tamid 27a (2224, line 48): "לשכה אחת היתה במערב, והיה לול קטן
    // בכותל מערבי פתוח מן קדש הקדשים לאותה לשכה, והלשכה היתה פתוחה לעזרה כנגד הלול". Both by default: ONE box cut through the house's
    // western wall and the cell's outer wall - x -82.7..-65.3, two amot wide on the axis (a model choice), eight high, its sill one amah
    // above the Holy of Holies' floor at its west end (F + 4, the slope). NEDOOR's way, but on a CLONE of each mesh's material (a
    // material has one set of planes; the clone keeps the door's and the lul's apart, and follows a swap of the mesh's material).
    await tm_yield();   // LOAD_SLICE_R10
    const LULHOLE = (() => {
      // CELLS_SPLIT_502 (יוני, 213: ״יש מקור לגובה? אם לא תתאים״; 217: ״תגדיל ל־4״): four wide - the Tiferet Yisrael (Middot 4, Yachin 28,
      // 819:534): ״[ומסתמא היה רחבו ד' אמות כדי שיהא עליו שם פתח]״; no door (there: ״נ" דמדלא היה לו דלת״); its sill on the Holy of Holies'
      // floor at its west end (no source - a model choice), its head eight over it (״גבוה שמונה אמות״), or the cells' roof if lower
      const B = { x0: -82.7, x1: -64.75, y0: F, y1: F + 8, z0: -2, z1: 2 };   // LUL_INNER_603: עד פני הכותל שבתוך קודש הקודשים (‎-64.88, נמדד; ‎-65.3 עד עכשיו - והפנים הפנימיים נשארו שלמים: מבפנים נראה קיר, וההולך לא יצא)
      const planes = [new Plane(new Vector3(-1, 0, 0), B.x0), new Plane(new Vector3(1, 0, 0), -B.x1), new Plane(new Vector3(0, -1, 0), B.y0),
        new Plane(new Vector3(0, 1, 0), -B.y1), new Plane(new Vector3(0, 0, -1), B.z0), new Plane(new Vector3(0, 0, 1), -B.z1)];
      const planesD = planes.slice(); planesD[2] = new Plane(new Vector3(0, -1, 0), B.y0);   // LUL_SEAM_702: הלוחות הכהים של הפתחים שברצפת התאים נחתכים מעט נמוך יותר (עד כאן נראה סביבם ברצפה קו שחור דק ומקוטע)
      const box = new Box3(new Vector3(B.x0, B.y0, B.z0), new Vector3(B.x1, B.y1, B.z1));
      const clones = new Map();
      let meshes = null, built = false;
      // LUL_KIND_701 (יוני, 24.12.2026 07:42: ״א ותוסיף גם מתג עם חלון קטן רשי ותוס׳״; ועל הגודל, 07:46: ״ב״): שתי צורות ללול. "door" (ברירת המחדל) - פתח
      // גבוה שמונה, כגרסה שלפנינו וכתפארת ישראל. "window" - חלון קטן: רש״י (״כמין חלון״), ותוספות כהבנת הרש״ש, שמוחק ״גבוה שמונה אמות״. החלון אמה על אמה, וספו
      // שלוש אמות מעל רצפת קודש הקדשים (אין לזה מקור - הכרעת יוני). בחלון אין מעלות מן העזרה, ואין בו מעבר. ctx2.shared.lulKind = { mode, set(m) }
      const WIN = 1, WIN_UP = 3;
      let kind = "door", hidPl = [];
      const doorP = [], winP = [], wSides = [], wSills = [], wHeads = [], midP = [], outP = { flat: [], slope: [] };   // midP - כשבגובה החלון עומדת המחיצה שבין שני התאים העליונים
      // the openings' reveals (the walls are hollow boxes): thin plates just outside the box, in the two walls' thickness
      const sides = [], sills = [], heads = [];
      // LUL_SEAM_702: פני הלוחות שתי אלפיות אמה בתוך החיתוך (עד כאן מאית מחוץ לו - ובסדק הזה נראה קו שחור מקוטע לאורך המזוזות), והקטע הפנימי נגמר בפני הזהב ולא לפניהם
      for (const [xc, len] of [[-68.5, 6], [-80, 5], [-65.19, 0.624]]) {   // LUL_INNER_603: ועוד קטע - חיפוי הכותל שבתוך קודש הקודשים
        for (const m of [H2.box(g, len, 8.04, 0.04, M2.marble, xc, B.y0 - 0.02, -2.018), H2.box(g, len, 8.04, 0.04, M2.marble, xc, B.y0 - 0.02, 2.018)]) { m.userData.noHole = true; sides.push(m); }
        const sl = H2.box(g, len, 0.04, 4.1, M2.marble, xc, B.y0 - 0.05, 0), hd = H2.box(g, len, 0.04, 4.1, M2.marble, xc, B.y1 + 0.01, 0);
        sl.userData.noHole = hd.userData.noHole = true; sills.push(sl); heads.push(hd);
      }
      doorP.push(...sides, ...sills, ...heads);
      for (const m of doorP) m.userData.noSlope = true;   // LUL_SLOPE_701: לוחות הלול מקבלים את גובהם מן הלול עצמו (fit), ולא מן הקבוצה שעולה עם הרצפה - עד עכשיו הסף הפנימי עלה פעמיים, ועמד באמצע הפתח
      for (const [xc, len] of [[-68.5, 6], [-80, 5], [-65.19, 0.624], [-74.5, 6]]) {   // (האחרון - המחיצה)
        const q = [H2.box(g, len, WIN + 0.04, 0.04, M2.marble, xc, F, -WIN / 2 - 0.018), H2.box(g, len, WIN + 0.04, 0.04, M2.marble, xc, F, WIN / 2 + 0.018),
          H2.box(g, len, 0.04, WIN + 0.1, M2.marble, xc, F, 0), H2.box(g, len, 0.04, WIN + 0.1, M2.marble, xc, F, 0)];
        for (const m of q) { m.userData.noHole = m.userData.noSlope = true; m.visible = false; }
        wSides.push(q[0], q[1]); wSills.push(q[2]); wHeads.push(q[3]); (xc === -74.5 ? midP : winP).push(...q);
      }
      // LUL_SHIFT_701 (הסריקה האחרונה, 24.12.2026): בשיטת רבי יצחק ב״ר מרדכי הקומה העליונה של התאים בולטת אמה מערבה, וראשי הקורות שתחתיה - שתי אמות. החיתוך נעצר
      // לפניהן, והלול נראה מבחוץ סתום בחציו העליון. עכשיו הוא נמשך עד סופן, ולוחות גם בעובי הזה
      const shP = [];   // [לוח, סוג]: hs - צדי הקורות, ws - צדי הכותל, wh - ראש הפתח, n* - סביב החלון
      for (const [kd, w, d, x, z] of [["hs", 2, 0.04, -83.5, -2.018], ["hs", 2, 0.04, -83.5, 2.018], ["ws", 1, 0.04, -83, -2.018], ["ws", 1, 0.04, -83, 2.018], ["wh", 1, 4.1, -83, 0],
        ["ns", 1, 0.04, -83, -WIN / 2 - 0.018], ["ns", 1, 0.04, -83, WIN / 2 + 0.018], ["nl", 1, WIN + 0.1, -83, 0], ["nh", 1, WIN + 0.1, -83, 0]]) {
        const m = H2.box(g, w, kd === "wh" || kd === "nl" || kd === "nh" ? 0.04 : 1, d, M2.marble, x, F, z); m.userData.noHole = m.userData.noSlope = true; m.visible = false; shP.push([m, kd]);
      }
      // LUL_RAIL_603 (יוני, 16.12.2026: ״הוסף מעקה״): מעקה לגרם - עמודים כל כשתי אמות ומאחז משופע, גובה אמה ושליש (כמעקות שאר המעלות); sides - צדי הגרם שבהם המעקה
      const railFlight = (gS, o, sides, mat) => {
        const tread = o.tread || 0.75, n = o.steps, rise = o.totalRise / n, L = n * tread, HH = 1.35, hAt = (x) => Math.min(n, Math.floor(x / tread) + 1) * rise;
        for (const zs of sides) {
          const zz = zs * (o.width / 2 - 0.12), np = Math.max(2, Math.round(L / 2) + 1);
          for (let i = 0; i < np; i++) { const x = 0.12 + (L - 0.24) * i / (np - 1), b = hAt(x), p = new Mesh(new BoxGeometry(0.1, HH, 0.1), mat); p.position.set(x, b + HH / 2, zz); p.userData.walkBarrier = true; gS.add(p); }
          const x0 = 0.12, x1 = L - 0.12, y0 = hAt(x0) + HH, y1 = hAt(x1) + HH, r = new Mesh(new BoxGeometry(Math.hypot(x1 - x0, y1 - y0), 0.11, 0.13), mat); r.userData.walkBarrier = true;   // RAIL_BAR_702 (יוני, 29.12.2026, 07:16): המאחז והעמודים הם גדר ולא מדרך: עד כאן טיפס ההולך על המאחז, וירד ממנו אל מחוץ למעלות
          r.position.set((x0 + x1) / 2, (y0 + y1) / 2, zz); r.rotation.z = Math.atan2(y1 - y0, x1 - x0); gS.add(r);
        }
        return gS;
      };
      // LUL_STEPS_603 (יוני, 16.12.2026, ״א״ - על השאלה איך ההולך נכנס בלול מן העזרה; הרא״ש בתמיד כז.: ״והלשכה היתה פתוחה לעזרה כנגד הלול״):
      // רצפת העזרה מאחורי הבית בגובה 16 (נמדד), והפתח שמול הלול בגובה רצפת קודש הקודשים - שתים עשרה מעלות של חצי אמה, רוחבן ארבע (כרוחב
      // הלול), מן העזרה עד הפתח, באמצע הצד המערבי. המעלות, מספרן ורוחבן - בחירת מודל. בתוך הלול ההולך עובר: מצב ההליכה אינו פוגש את מה
      // שהלול חותך (raycast-bounds.js, LUL_WALK_603)
      { const top = F + houseRise(-65.4), rise = top - 16, n = Math.max(1, Math.round(rise / 0.5));
        const so = { width: 4, totalRise: rise, steps: n, dir: "E", x: B.x0 - n * 0.5, y: 16, z: 0, tread: 0.5 };
        const fl = railFlight(H2.stairs(g, so), so, [-1, 1], M2.bronze); fl.userData.warpAt = [B.x0, 0];   // (המעלות זזות עם ראשן, כמו מעלות השערים; ומעקה משני צדיהן)
        fl.traverse((m) => { if (m.isMesh) m.userData.noHole = true; });   // (המעקה שבראש המעלות - אינו נחתך עם הלול)
        outP.flat.push(fl); outP.lane = { x0: so.x, x1: B.x0, hw: so.width / 2 };
        ctx2.shared.lulStairs = outP.lane;   // LUL_STAIRS_701: מקום הגרם (במספרי הבית; מוצג מוזז עם ראשו) - להולכים שעוברים מאחורי הבית (55-tamid.js)
        // מפתן מראש המעלות אל תוך הלול - שלא יישאר רווח בין המעלה העליונה ללוח שבעובי הכותל (נמדד: שלוש עשיריות אמה, וההולך נפל בו)
        const th = H2.box(g, 0.8, 0.06, 4, M2.marble, B.x0 + 0.1, top - 0.05, 0); th.userData.noHole = true; th.userData.warpAt = [B.x0, 0]; outP.flat.push(th); }
      // LUL_SLOPE_701: כשהרצפה משופעת (רש״י) סף הלול גבוה ארבע אמות יותר, והמעלות נשארו עד עכשיו בגובהן הקודם - ארבע אמות מתחת לפתח. בשיפוע - כבבית ראשון: משטח
      // לפני הפתח, ועשרים מעלות של חצי אמה לאורך הכותל, מצפון אליו (בחירת מודל)
      { const top = F + HOUSE_SLOPE.rise, x = B.x0 - 1.5, n = Math.max(1, Math.round((top - 16) / 0.5)), z0 = -2.1 - n * 0.5;
        const so = { width: 3, totalRise: top - 16, steps: n, dir: "S", x, y: 16, z: z0, tread: 0.5 }, fl = railFlight(H2.stairs(g, so), so, [1], M2.bronze);
        const ld = H2.box(g, 3, top - 16, 4.2, M2.stoneSmooth, x, 16, 0), th = H2.box(g, 0.8, 0.06, 4, M2.marble, B.x0 + 0.1, top - 0.05, 0);
        const rl = [[0.1, 4.2, B.x0 - 2.94, 0], [3, 0.1, x, 2.05]].map(([w, d, rx, rz]) => H2.box(g, w, 1.35, d, M2.bronze, rx, top, rz));   // מעקה המשטח, במערב ובדרום
        for (const o of rl) o.userData.walkBarrier = true;   // RAIL_BAR_702
        for (const o of [fl, ld, th, ...rl]) { o.userData.warpAt = [B.x0, 0]; o.userData.noHole = true; o.visible = false; outP.slope.push(o); }
        fl.traverse((m) => { if (m.isMesh) m.userData.noHole = true; });
        // (LUL_SHIFT_701: כשהקומה העליונה בולטת - המעלות שתי אמות מערבה, והמשטח ארוך יותר, כדי שהעולה לא ייתקע בקורות)
        const xr = rl[0].position.x;
        outP.far = (on) => { const e = on ? 2 : 0; fl.position.x = x - e; ld.position.x = x - e / 2; ld.scale.x = (3 + e) / 3; rl[0].position.x = xr - e; rl[1].position.x = x - e / 2; rl[1].scale.x = (3 + e) / 3; };
        // ובתוך התא (רצפתו 22) - משטח אבן ברוחב הלול ובגובה ספו, מכותל התא עד כותל הבית; בלעדיו ההולך נופל שם אל רצפת התא
        { const br = H2.box(g, 6.2, top - F - 0.02, 4, M2.stoneSmooth, -74.5, F, 0); br.userData.noHole = true; br.visible = false; outP.slope.push(br); }
        outP.laneS = { x0: B.x0 - 3, x1: B.x0, hw: -z0 }; }
      const lulL = { text: "לול קטן אחורי בית הכפורת — גבוה שמונה אמות (זבחים נה:)", x: -84.6, y: F + 9.6, z: 0, size: 1.2, layer: "lulDoor" };
      const lulW = { text: "לול קטן אחורי בית הכפורת — חלון קטן (רש״י, זבחים נה:)", x: -84.6, y: F + 5.6, z: 0, size: 1.2, layer: "lulWindow" };
      ctx2.labels.push(lulL, lulW);
      // (תווית לכל צורה. לא בין השכבות הנמנות, כדי שמצגת שמחזירה שכבות לא תיגע בהן)
      for (const [k, m] of [["lulDoor", "door"], ["lulWindow", "window"]]) Object.defineProperty(ctx2.layers, k, { value: { get visible() { return kind === m; }, set visible(_) {} }, enumerable: false, configurable: true });
      // its height now: the sill on the Holy of Holies' floor at its west end (the floor's slope, houseRise), the head eight over it - under the roof
      const fit = () => {
        const CRk = ctx2.shared.cellsReading, roof = CRk && CRk.roof ? CRk.roof() : 34;
        const y0 = F + houseRise(-65.4), y1 = Math.min(y0 + 8, roof), win = kind === "window", w0 = y0 + WIN_UP, w1 = w0 + WIN, hz = win ? WIN / 2 : 2;
        // LUL_FLICKER_701 (דיווח, 22.12.2026: ״למה הריצפה מתחת הדמות מהבהבת?״): החיתוך התחיל בדיוק בגובה רצפת התא שהלול עובר בו (22),
        // והרצפה נחתכה ולא נחתכה לסירוגין בכל תנועה של המבט. עכשיו הוא מתחיל מעט מעליה (ומתחת ללוח הפתח שבה, 22.02, שהבהב כמותה), והסף שבעובי הכתלים מעט מעליו
        B.y0 = win ? w0 : y0; B.y1 = win ? w1 : y1; B.z0 = -hz; B.z1 = hz;
        planes[2].constant = win ? w0 : y0 + 0.0008; planesD[2].constant = win ? w0 : y0 - 0.05; planes[3].constant = -B.y1; planes[4].constant = planes[5].constant = -hz; box.min.y = B.y0; box.max.y = B.y1; box.min.z = -hz; box.max.z = hz;
        const h = y1 - y0 + 0.04;
        for (const m of sides) { m.scale.y = h / 8.04; m.position.y = y0 - 0.02 + h / 2; }
        for (const m of sills) m.position.y = y0 + 0.005;   // LUL_FLICKER_701: ראשו 0.025 מעל הרצפה
        for (const m of heads) m.position.y = y1 + 0.018;
        // LUL_KIND_701: לוחות החלון בגובהם, ומה מוצג בכל צורה
        for (const m of wSides) m.position.y = w0 - 0.02 + (WIN + 0.04) / 2;
        for (const m of wSills) m.position.y = w0 - 0.018;
        for (const m of wHeads) m.position.y = w1 + 0.018;
        const FL = CRk && CRk.mode === "rambam" ? HT_RM[rmKey()].o : ST_NOW(), slope = HOUSE_SLOPE.on;
        // LUL_SHIFT_701
        const sh = !!(CRk && CRk.mode === "rybm"), yH = FL[2] - 2, yW = FL[2] - 1;   // yH - ראשי הקורות (אמה), yW - מכאן ולמעלה הכותל הבולט
        B.x0 = sh ? -84.7 : -82.7; planes[0].constant = B.x0; box.min.x = B.x0; outP.far(sh);
        for (const [m, kd] of shP) {
          const wd = win && w0 >= yW - 0.01, [a, b] = kd === "hs" ? [Math.max(y0, yH), Math.min(y1, yW)] : kd === "ws" ? [Math.max(y0, yW), y1] : kd === "ns" ? [w0 - 0.02, w1 + 0.02] : [0, 0];
          m.visible = sh && (kd[0] === "n" ? wd : !win && (kd === "wh" ? y1 > yW + 0.05 : b > a + 0.05)); if (!m.visible) continue;
          if (kd === "wh") m.position.y = y1 + 0.03; else if (kd === "nl") m.position.y = w0 - 0.02; else if (kd === "nh") m.position.y = w1 + 0.02; else { m.scale.y = b - a; m.position.y = (a + b) / 2; }
        }
        for (const m of doorP) m.visible = !win;
        for (const m of winP) m.visible = win;
        for (const m of midP) m.visible = win && w0 > FL[2] - 0.01 && w1 < FL[3] - 0.6;
        for (const m of outP.flat) m.visible = !win && !slope;
        for (const m of outP.slope) m.visible = !win && slope;
        ctx2.shared.lulStairs = win ? null : slope ? (sh ? Object.assign({}, outP.laneS, { x0: outP.laneS.x0 - 2 }) : outP.laneS) : outP.lane;
        lulL.y = y1 + 1.6; lulW.y = w1 + 1.9;
        try { const lg = ctx2.scene.getObjectByName("labels"); for (const L of [lulL, lulW]) { const sp = lg && lg.children.find((q) => q.userData && q.userData.label === L); if (sp) sp.position.y = L.y; } } catch (_) {}
      };
      const find = () => {
        meshes = [];
        const bb = new Box3();
        for (const o of hidPl) o.visible = true;   // (הלוח שהוסתר בצורה הקודמת)
        hidPl = [];
        g.updateMatrixWorld(true);
        g.traverse((o) => {
          if (!o.isMesh || !o.material || o.isSprite || o.userData.noHole || Array.isArray(o.material)) return;
          try {
            if (o.isInstancedMesh) { o.computeBoundingBox(); bb.copy(o.boundingBox).applyMatrix4(o.matrixWorld); }
            else { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); bb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); }
            // LUL_FLICKER_701: לוח הפתח שברצפת התא (ראשו שתי מאיות אמה מעליה) בתוך הלול - לא מוצג, כי שוליו הדקים נראו כקו מהבהב
            if (bb.max.y > box.min.y + 0.01 && bb.max.y < box.min.y + 0.04 && bb.max.x - bb.min.x < 6 && bb.max.z - bb.min.z < 6 && !(o.userData && o.userData.noHole)) { if (kind === "door" && o.visible) { o.visible = false; hidPl.push(o); } return; }
            if (bb.intersectsBox(box)) meshes.push(o);
          } catch (_) {}
        });
      };
      ctx2.animated.push(() => {
        if (!built) return;
        const S = ctx2.shared.section;
        if (S && S.on) return;
        if (!meshes) find();
        for (const o of meshes) {
          const m = o.material;
          if (!m || m.isShaderMaterial || m.isSpriteMaterial || (m.userData && m.userData.__lul)) continue;
          let c = clones.get(m);
          if (!c) { c = m.clone(); c.clippingPlanes = m === dark ? planesD : planes; c.clipIntersection = true; c.userData = Object.assign({}, m.userData, { __lul: true }); clones.set(m, c); }
          o.material = c;
        }
        for (const [m0, c] of clones) { const pl = m0 === dark ? planesD : planes; if (c.clippingPlanes !== pl) { c.clippingPlanes = pl; c.clipIntersection = true; c.needsUpdate = true; } }   // after a section
        if (ctx2.renderer && !ctx2.renderer.localClippingEnabled) ctx2.renderer.localClippingEnabled = true;
      });
      ctx2.shared.lulKind = { get mode() { return kind; }, keys: ["door", "window"], set(m) {
        const k = m === "window" ? "window" : "door";
        if (k !== kind) { kind = k; if (built) { meshes = null; fit(); g.updateMatrixWorld(true); } try { ctx2.shared.solidsChanged(); } catch (_) {} if (ctx2.requestRender) ctx2.requestRender(); }
        return kind;
      }, get box() { return B; } };
      return { ready() { built = true; meshes = null; fit(); } };
    })();
    // THE FOUR DOORS OF THE GREAT GATE (Middot 4:1, book 89 line 28): "וארבע דלתות היו לו, שתים בפנים ושתים בחוץ... החיצונות נפתחות לתוך
    // הפתח לכסות עביו של כתל, והפנימיות נפתחות לתוך הבית לכסות אחר הדלתות... רבי יהודה אומר, בתוך הפתח היו עומדות, וכמין אצטרמיטה היו,
    // ונקפלות לאחוריהן, אלו שתי אמות ומחצה, ואלו שתי אמות ומחצה, חצי אמה מזוזה מכאן, וחצי אמה מזוזה מכאן". The Rambam rules as the Tanna
    // Kamma (Beit HaBechirah 4:7, book 337 line 68) - "tk", the default; R. Yehuda's - "yehuda" - after the Bartenura (643, 174: "כל דלת היה
    // חמש אמות מחבר משתי לוחות, כל לוח שתי אמות ומחצה... ולסוף חצי אמה של עבי הכתל היו קבועות") and the Rambam's commentary (573, 47).
    // Until 1.9.0 four gold leaves stood half open in the doorway, with no reading. tk: the outer pair hinged 1 amah in from the outer face
    // (x 0.5), opening 90 degrees into the doorway, 5 of the wall's 6 amot covered; the inner pair on the inner face (x -4.5), opening 180
    // degrees into the house, flat on its wall. yehuda: each door two boards of 2.5 on hinges, fixed half an amah into the wall (x 1.0 and
    // -4.0); the outer door opens inward and folds back on itself, the inner outward, each covering 2.5 amot of the thickness.
    // ctx2.shared.greatGate = { mode, set(m), pose(t) - 0 shut .. 1 open, demo(), stop() }; the default open.
    // THE DEMONSTRATION (the place "פתיחת השער הגדול — הדגמה" and the row): Tamid 3:7 "הגיע לשער הגדול, העביר את הנגר ואת הפותחות
    // ופתחו" (88, 19; the Bartenura there, 634, 112: "הפותחות. המנעולים והמסגרות"); the key of gold - the user's, after Rashi on I Kings
    // 7:50 "והפתות. מפתחות, שמעתי. שמפתחין בהם את המנעול" (3673, 468): the doors shut, the key enters the lock and turns, the bar is lifted
    // out of its brackets, and the doors open slowly - for the Tanna Kamma the inner pair first (the priest comes from the heichal, Middot
    // 4:2) and then the outer; for R. Yehuda, standing between the two gates, the outer first and then the inner ("ופתח את החיצונות מבפנים
    // ואת הפנימיות מבחוץ") - with the sound of a heavy door made in the plugin (WebAudio, no file): "מיריחו היו שומעין קול שער הגדול
    // שנפתח" (Tamid 3:8). The house is cut along its axis (the live section, z > 0.2) for the 17 s, so that the doors are seen from the side,
    // inside the wall. The leaves' thickness, the lock's and bar's place and form, the timing - model choices.
    {
      const GT = 0.26, GH = 19.8, gold = M2.gold;
      const gateG = new Group();
      gateG.name = "great-gate";
      gateG.userData.walkDoor = true;   // WALK_DOOR_480: the four doors, their pivots, the bar, its brackets and the key - no wall for the walker
      g.add(gateG);
      const tkG = new Group(), ryG = new Group();
      gateG.add(tkG, ryG);
      ryG.visible = false;
      // a hinge: a group at (x, F, z) for the side s (-1 north, +1 south); its leaf runs from the hinge toward the axis (local +z for the north,
      // -z for the south), off the pivot line by off along local x
      // 1.9.2: each leaf and board outlined in a dark line, so that gold reads against gold and a fold shows as two boards (model choice)
      const edgeMat = new LineBasicMaterial({ color: 0x3d2b0c, transparent: true, opacity: 0.8 });
      const leafBox = (parent, w, off, s) => {
        const b = H2.box(parent, GT, GH, w, gold, off, 0.1, -s * w / 2);
        b.userData.noPick = false;
        const ed = new LineSegments(new EdgesGeometry(b.geometry), edgeMat);
        ed.userData.noPick = true;
        b.add(ed);
        return b;
      };
      const hinge = (parent, x, z) => { const h = new Group(); h.position.set(x, F, z); parent.add(h); return h; };
      const pivots = (parent, x, z) => {
        H2.cyl(parent, 0.13, 0.13, 0.3, gold, x, F, z, 10);
        H2.cyl(parent, 0.13, 0.13, 0.3, gold, x, F + GH - 0.1, z, 10);
      };
      // the Tanna Kamma: [hinge, angle at open] for the outer and inner pairs
      const TK = { outer: [], inner: [] };
      let tkLockLeaf = null, ryLockLeaf = null;   // the leaves that carry the lock: the north inner (tk), the north outer's second board (yehuda)
      for (const s of [-1, 1]) {
        const ho = hinge(tkG, 0.5, s * 5); leafBox(ho, 5, 0.13, s); TK.outer.push([ho, s < 0 ? -Math.PI / 2 : Math.PI / 2]); pivots(tkG, 0.5, s * 5);
        const hi = hinge(tkG, -4.5, s * 5); const li = leafBox(hi, 5, 0.13, s); TK.inner.push([hi, s < 0 ? -Math.PI : Math.PI]); pivots(tkG, -4.5, s * 5);
        if (s < 0) tkLockLeaf = li;
      }
      // R. Yehuda: each door two boards; A on the jamb's hinge, B on A's free edge; [A, angleA, B, angleB, offB0, offB1, bLeaf]
      const RY = { outer: [], inner: [] };
      for (const [kind, x, offA, offB1] of [["outer", 1.0, 0.13, -0.37], ["inner", -4.0, -0.13, 0.37]]) {
        for (const s of [-1, 1]) {
          const a = hinge(ryG, x, s * 5);
          leafBox(a, 2.5, offA, s);
          const b = new Group();
          b.position.set(0, 0, -s * 2.5);
          a.add(b);
          const bLeaf = leafBox(b, 2.5, offA, s);
          // 1.9.2: the joint of the two boards - three gold knuckles on the fold line, so that the fold is seen as a hinge (model choice:
          // the Bartenura says "מחבר משתי לוחות", not how they were joined)
          for (const ky of [1.6, 9.9, 18.2]) H2.cyl(b, 0.12, 0.12, 0.8, gold, offA, ky, 0, 10);
          pivots(ryG, x, s * 5);
          const outer = kind === "outer";
          const angA = (outer ? s : -s) * Math.PI / 2;           // the outer door turns inward (west), the inner outward (east)
          RY[kind].push([a, angA, b, -2 * angA, offA, offB1, bLeaf]);   // the second board folds back on the first, on its doorway side
          if (outer && s < 0) ryLockLeaf = bLeaf;
        }
      }
      const ease = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : 0.5 - 0.5 * Math.cos(Math.PI * u));
      const poseTK = (ti, to) => {
        for (const [h, a] of TK.inner) h.rotation.y = a * ease(ti);
        for (const [h, a] of TK.outer) h.rotation.y = a * ease(to);
      };
      const poseRY = (ti, to) => {
        for (const [key, t] of [["outer", to], ["inner", ti]]) for (const [a, angA, b, angB, offB0, offB1, bLeaf] of RY[key]) {
          const e = ease(t);
          a.rotation.y = angA * e;
          b.rotation.y = angB * e;
          bLeaf.position.x = offB0 + (offB1 - offB0) * e;   // the second board slides to lie against the first as it folds
        }
      };
      // the bar (נגר) and its brackets, and the key of gold
      const cedarBar = new MeshStandardMaterial({ color: 0x8a5a2b, roughness: 0.8 });   // BAR_FLOOR_702: אינו נמוג עוד (עד כאן - שקוף)
      const bar = new Mesh(new BoxGeometry(0.4, 0.4, 9.8), cedarBar);   // BAR_FLOOR_702: ״בריח שמבריח מקצה הדלת לקצה הדלת״ (ברטנורא תמיד ג, ז); עד כאן 11.4, ויצא אל הכותל משני צדי הפתח
      bar.castShadow = true;
      bar.name = "great-gate-bar";
      gateG.add(bar);
      // BAR_FLOOR_702: הכנים של תנא קמא קבועים בשתי הכנפיים הפנימיות עצמן, ופונים עמן. עד כאן היו קבועים בכותל שבצדי הפתח - במקום שהכנפיים הפתוחות נשכבות עליו - ובלטו מתוך הדלתות
      const tkHooks = TK.inner.map(([h]) => { const q = new Group(); h.add(q); return q; });
      const brackets = { tk: { get visible() { return tkHooks[0].visible; }, set visible(v) { for (const q of tkHooks) q.visible = v; } }, yehuda: new Group() };
      const BAR_Y = 3.3;
      gateG.add(brackets.yehuda);
      for (const k of ["tk", "yehuda"]) brackets[k].visible = false;
      for (const s of [-1, 1]) {
        // KOHEN_ACTOR_211: the bar at a man's reach, BAR_Y over the floor (until 2.0.1 it lay 8.4 up - no man could lift it out)
        for (const w of [0.75, 3.4]) {   // on the inner leaf's house face, 4.25 and 1.6 from the doorway's middle (the leaf's own frame)
          H2.box(tkHooks[s < 0 ? 0 : 1], 0.5, 0.12, 0.5, gold, -0.25, BAR_Y - 0.2, -s * w);
          H2.box(tkHooks[s < 0 ? 0 : 1], 0.12, 0.26, 0.5, gold, -0.5, BAR_Y - 0.2, -s * w);   // (0.26; עד כאן 0.5, והנגר המורם עבר דרכו)
        }
        H2.box(brackets.yehuda, 0.6, 0.12, 0.25, gold, 0.75, F + BAR_Y - 0.2, s * 4.88);   // on the reveals, inside the doorway
      }
      const key = new Group();
      key.name = "great-gate-key";
      key.visible = false;
      key.scale.setScalar(2.2);   // larger than life, so that it is seen from the demonstration's camera (model choice)
      gateG.add(key);
      const keyMat = gold.clone();
      keyMat.transparent = true;
      { // the shaft along +x (into the lock), the bow at its back end, the bit at its tip
        const kk = 1.24 / 0.27; key.add(new Mesh(tm_keyG(0.27).scale(kk, kk, kk).rotateZ(Math.PI / 2).rotateX(Math.PI).translate(-0.34, 0, 0), keyMat));   // KEY_702
        for (const m of key.children) m.castShadow = true;
      }
      // 1.9.2 (the user: "לא מספיק ברור איך היתה נדחפת היד כדי לפתוח"): the priest's hand holds the key by its bow and pushes it into the
      // lock - a fist and a white linen sleeve along the shaft's line, back toward the eye (the walk's camera stands an arm's length behind
      // it), turning with the key; it fades out with it. In the key's own (x2.2) frame. The form - a model choice
      const armMats = [new MeshStandardMaterial({ color: 0xc99d7c, roughness: 0.75, transparent: true }), new MeshStandardMaterial({ color: 0xf1ede2, roughness: 0.92, transparent: true })];
      {
        // KEY_HAND_700 (יוני, 18.12.2026, ממצא 22 בסריקה: ״כן״ - מראה אמיתי): היד המשותפת (shared/frag/hand.js, tm_hand, תנוחת ״fist״) סגורה על
        // טבעת המפתח, במקום כדור ושני גלילים; אצבעותיה אל המפתח (+x), גב היד למעלה. ביחידות המפתח (פי 2.2): יחידת הערכה × 1.4 = אמה
        let fist, thumb;
        try {
          const hg = tm_hand({ sd: -1, pose: "fist" }).geo.clone(); hg.rotateZ(Math.PI / 2); hg.rotateX(Math.PI / 2); const k = 1.4 / 2.2; hg.scale(k, k, k);
          fist = new Mesh(hg, armMats[0]); fist.position.set(-0.5, 0, 0); key.add(fist);
          thumb = new Mesh(new BoxGeometry(0.001, 0.001, 0.001), armMats[0]); thumb.visible = false; key.add(thumb);
        } catch (_) {
          fist = new Mesh(new SphereGeometry(0.13, 14, 10), armMats[0]); fist.scale.set(1.15, 0.95, 1.05); fist.position.set(-0.36, -0.01, 0); key.add(fist);
          thumb = new Mesh(new CylinderGeometry(0.035, 0.04, 0.16, 8), armMats[0]); thumb.rotation.z = Math.PI / 2.6; thumb.position.set(-0.27, 0.09, 0.07); key.add(thumb);
        }
        const wrist = new Mesh(new CylinderGeometry(0.075, 0.085, 0.22, 12), armMats[0]); wrist.rotation.z = Math.PI / 2; wrist.position.set(-0.55, 0, 0); key.add(wrist);
        const sleeve = new Mesh(new CylinderGeometry(0.115, 0.14, 1.3, 14), armMats[1]); sleeve.rotation.z = Math.PI / 2; sleeve.position.set(-1.3, -0.02, 0); key.add(sleeve);
        for (const m of [fist, thumb, wrist, sleeve]) { m.castShadow = true; m.userData.noPick = true; }
      }
      // the lock's plate on its leaf (so it turns with it), 2.2 above the floor, 0.45 from the doors' meeting line, on the west face;
      // a leaf box is centred at (off, 10, +-w/2) of its hinge: tk's north inner leaf - (0.13, 10, 2.5); yehuda's north second board - (0.13, 10, 1.25)
      const plate = (leaf, dz) => { const m = new Mesh(new BoxGeometry(0.05, 1.5, 1.0), gold); m.position.set(-0.15, F + 2.2 - F - 10, dz); m.visible = false; leaf.add(m); return m; };
      const plates = { tk: plate(tkLockLeaf, 1.8), yehuda: plate(ryLockLeaf, 0.55) };
      // where the lock and the bar are, per reading: the key comes from the west (x0 -> x1) at the north leaf's free edge
      const LOCK = { tk: { x0: -8.6, x1: -6.5, y: F + 2.2, z: -0.7 }, yehuda: { x0: -2.6, x1: -0.98, y: F + 2.2, z: -0.7 } };   // the key 2.2 long: its tip at the plate
      const BAR = { tk: { x: -4.75, y: F + BAR_Y, z: 0 }, yehuda: { x: 0.75, y: F + BAR_Y, z: 0 } };
      const barHome = () => { const B = BAR[G.mode]; bar.position.set(B.x, B.y, B.z); bar.rotation.x = 0; };   // BAR_FLOOR_702: על כניו
      // the captions (layers greatGateCap0..3), over the doorway, in the north half (the section keeps it)
      const capG = [new Group(), new Group(), new Group(), new Group()];
      capG.forEach((c, i) => { c.visible = false; g.add(c); ctx2.layers["greatGateCap" + i] = c; });
      const modeG = { tk: new Group(), yehuda: new Group() };
      for (const k of ["tk", "yehuda"]) { modeG[k].visible = false; g.add(modeG[k]); ctx2.layers["greatGate_" + k] = modeG[k]; }
      const CAPS = {
        tk: ["״הגיע לשער הגדול, העביר את הנגר ואת הפותחות ופתחו״ (תמיד ג, ז)", "״והפנימיות נפתחות לתוך הבית לכסות אחר הדלתות״ (מידות ד, א)",
             "״החיצונות נפתחות לתוך הפתח לכסות עביו של כתל״ (מידות ד, א)", "״מיריחו היו שומעין קול שער הגדול שנפתח״ (תמיד ג, ח)"],
        yehuda: ["רבי יהודה: ״עד שנמצא עומד בין שני השערים, ופתח את החיצונות מבפנים״ (מידות ד, ב)", "״בתוך הפתח היו עומדות, וכמין אצטרמיטה היו, ונקפלות לאחוריהן״ (מידות ד, א)",
                 "״ואת הפנימיות מבחוץ״ — ״אלו שתי אמות ומחצה, ואלו שתי אמות ומחצה״ (מידות ד, א–ב)", "״מיריחו היו שומעין קול שער הגדול שנפתח״ (תמיד ג, ח)"]
      };
      for (const k of ["tk", "yehuda"]) CAPS[k].forEach((t, i) => ctx2.labels.push({ text: t, x: -3, y: F + 14.5, z: -2.5, size: 1.2, layers: ["greatGateCap" + i, "greatGate_" + k] }));   // in both cameras' frames
      ctx2.labels.push({ text: "השער הגדול — ארבע דלתות (מידות ד, א)", x: 3.4, y: F + 17.5, z: 0, size: 1.5 });
      // the demonstration's cameras (the house cut along its axis): tk - inside the heichal, from the south-west, at the inner doors' house
      // face, the key and the bar; yehuda - between the two gates, looking north into the doorway (model choices)
      const DEMO_CAM = { tk: { pos: [-16.5, F + 11, 14.5], target: [-2.5, F + 7.5, -2.5] }, yehuda: { pos: [-2, F + 15, 16.5], target: [-1.0, F + 7, -2.8] } };   // a little back: the whole height of the doors
      // 1.9.2 (the user: "לא רואים את ב' הדלתות... לא מספיק חיה"): the demonstration is walked (DW above), at a man's eye. The Tanna Kamma -
      // from inside the heichal (the priest comes from it, Middot 4:2): the key and the bar at the inner doors, a step back as they swing
      // into the house, into the doorway as the outer ones swing into it, a look north at the folded outer door and back west at the inner
      // ones lying on their wall. R. Yehuda - standing between the two gates: the key and the bar at the outer doors, they fold; a turn round
      // by the north to the inner doors, they fold; and in, into the heichal. Every key keeps the eye clear of the turning leaves.
      const YE = F + 3.2;
      // 1.9.2 (the user, of the walked demonstration: "רואים את שתי הדלתות אבל לא רואים את הקיפול עצמו"): from the doorway's middle
      // the hinges were 50 degrees aside, out of the frame, and the leaves 20 high fill any view inside the doorway - a fold is a figure in
      // the plan. So the key is seen from the side, the priest's hand pushing it into the lock; while a pair turns, the eye rises over the
      // doors' tops (inside the wall over the doorway - a solid box is not seen from inside it) and looks down at one door: R. Yehuda's - its
      // two boards fold into a V and lie on the reveal, the outer pair and then the inner; the Tanna Kamma's inner pair from over the
      // heichal's floor, the outer from over the doorway; then down to the eye again - R. Yehuda: a look at the north reveal, where the two
      // folded doors lie in the wall's thickness, 2.5 and 2.5 with half an amah of jamb at each end. The eye keeps clear of the turning leaves.
      const tCut = (t, a, b) => [[t - 0.1, a[0], a[1]], [t - 0.05, a[0], a[1]], [t, b[0], b[1]], [t + 0.05, b[0], b[1]]];   // GATE_TOP_702: חיתוך בין שני מבטים
      // GATE_PLAN_702 (יוני, 29.12.2026, 14:22, על המבט מלמעלה: ״בטוח שרואים מספיק? או שצריך ליצור מבט כמו בגרסה 7.0.1 ואחורה?״): מבט־על ישר, חתוך בגובה ראשי הדלתות: המשקוף, הקיר שמעל הפתח והתקרות
      // אינם מצוירים (המישור הקרוב של העדשה עומד שם), ורואים את עובי הכותל, את הכנפיים הנשכבות עליו ואת הכהן שביניהן. המזרח למעלה. עד כאן עמדה העין מתחת לתקרה, והקיר שמעל הפתח מילא שליש מן התמונה.
      // PLAN_H - גובה העין מעל הרצפה, PLAN_CUT - גובה החתך, PLAN_FOV - זווית העדשה; planG - פני החתך של הכתלים, מקווקווים. הגבהים והצבע - בחירת מודל
      const PLAN_H = 60, PLAN_CUT = 19.65, PLAN_FOV = 20.5, planV = (x, up) => [[x - 0.7, F + up + PLAN_H, 0], [x, F + up, 0]];
      const planG = new Group(); planG.name = "gatePlan"; planG.visible = false; planG.userData.noPick = true; g.add(planG);
      { const cv = document.createElement("canvas"); cv.width = cv.height = 64; const c = cv.getContext("2d"); c.fillStyle = "#e2d3b0"; c.fillRect(0, 0, 64, 64); c.strokeStyle = "#b59b68"; c.lineWidth = 2; for (const o of [-64, -32, 0, 32, 64]) { c.beginPath(); c.moveTo(o, 64); c.lineTo(o + 64, 0); c.stroke(); }
        const tx = new CanvasTexture(cv); tx.wrapS = tx.wrapT = RepeatWrapping; tx.colorSpace = SRGBColorSpace; tx.anisotropy = 4; const mt = new MeshBasicMaterial({ map: tx });
        for (const sd of [1, -1]) for (const [x0, x1, z0, z1] of [[-4.5, 1.5, 5, 17], [-17, -4.5, 9.4, 17]]) { const q = new PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2), u = q.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * (x1 - x0) / 1.4, u.getY(i) * (z1 - z0) / 1.4); const m = new Mesh(q, mt); m.position.set((x0 + x1) / 2, F + PLAN_CUT - 0.12, sd * (z0 + z1) / 2); m.userData.noPick = true; m.raycast = () => {}; planG.add(m); } }
      let planS = null;
      const planCut = () => { const cam = ctx2.camera; if (!cam || !cam.isPerspectiveCamera) return; const up = OTK.on ? 6 : 0, on = G.t0 >= 0 && DW.on && cam.position.y > F + up + PLAN_H - 3 && Math.abs(cam.position.z) < 2;
        if (on) { const nr = cam.position.y - F - up - PLAN_CUT; if (!planS) { planS = { near: cam.near, fov: cam.fov }; cam.fov = PLAN_FOV; cam.near = 0; cam.userData.planCut = true; planG.position.y = up; planG.visible = true; } if (Math.abs(cam.near - nr) > 0.005) { cam.near = nr; cam.updateProjectionMatrix(); } }   // (החתך עומד במקומו גם כשהעין זזה מעט)
        else if (planS) { cam.near = planS.near; cam.fov = planS.fov; planS = null; cam.updateProjectionMatrix(); cam.userData.planCut = false; planG.visible = false; } };
      const WALKK = {
        tk: [
          [0.0, [-15, YE, 1.0], [-4.5, F + 3.0, -0.3]],
          [1.2, [-8.2, YE - 0.2, 3.4], [-5.3, F + 2.2, -0.8]],     // KOHEN_ACTOR_211: the whole priest at the lock (until 2.0.1: a hand and a great key)
          [3.45, [-8.4, YE - 0.2, 3.4], [-5.3, F + 2.4, -0.8]],   // BAR_FLOOR_702 (עד כאן 3.8, ובשאר השיטות)
          // GATE_EYE_G12 (the user, 24.11.2026: "הכהן עדיין נעלם בשיטת חכמים"): from F + 27 the priest, a white figure on the white floor, was a speck - the eye
          // now stands lower and nearer (he is seen whole, at the doors, as they open round him)
          [4.8, [-13, F + 12, 8.5], [-6.2, F + 4.5, -1.2]],
          [8.4, [-13, F + 12, 8.0], [-6.0, F + 4.5, -1.2]],
          // GATE_LEAF_EYE_503 (הסריקה 12.2026, ב2 17: ״המצלמה בתוך כנף הדלת״ בשעת ״החיצונות נפתחות לתוך הפתח״): העין שהייתה בגובה עשר, בתוך מהלך הכנף
          // החיצונה הנפתחת אל הפתח, עומדת מעל ראשי הדלתות (עשרים) ומביטה למטה
          // GATE_OPEN_702 (סריקת ההדגמות, M-064): מן הגובה הזה הכהן נראה כנקודה, הכנף הנפתחת הסתירה אותו כולו, ואחריה מילאה דלת הזהב את התמונה. עכשיו העין בהיכל, מול
          // הפתח ומעט מעל ראשו: הוא מושך אליו את שתי הכנפיים, הן נפתחות אל שני צדי הפתח, וביניהן נראים העזרה, המזבח והשחר; וכך עד הסוף, כשנשמע ״קול שער הגדול שנפתח״
          // GATE_TOP_702 (יוני, 29.12.2026, 07:12: ״בזה (פתיחת השער) השארת את חלק הצפיה מלמעלה?״): המבט מעל ראשי הדלתות חזר - ״לא רואים את הקיפול עצמו״ (1.9.2). קודם מול הפתח, הכהן מושך את
          // הכנפיים; אחר כך מלמעלה, הכנפיים נשכבות על עובי הכותל; ובסוף שוב מול הפתח. הכנפיים החיצונות נחות לאט יותר (secondPair), וכל מה שאחריהן - שתי שניות אחר כך
          [9.4, [-12.2, F + 8.8, 3.2], [-1.3, F + 2.8, -0.7]],
          [10.7, [-12.0, F + 8.7, 3.0], [-1.3, F + 2.8, -0.7]],
          ...tCut(11.0, [[-12.0, F + 8.7, 3.0], [-1.3, F + 2.8, -0.7]], planV(-2.9, 0)), [11.4, ...planV(-2.9, 0)], [14.4, ...planV(-2.9, 0)],   // GATE_PLAN_702
          ...tCut(14.8, planV(-2.9, 0), [[-10.8, F + 6.6, 1.9], [-0.7, F + 4.1, 0.5]]),
          [16.1, [-10.8, F + 6.6, 1.9], [-0.7, F + 4.1, 0.5]],
          [19.6, [-10.2, F + 5.6, 1.4], [-0.4, F + 4.4, 0.8]]
        ],
        yehuda: [
          [0.0, [-3.4, YE, 1.0], [1.0, F + 3.0, -0.3]],
          [1.2, [-2.9, YE - 0.2, 3.1], [0.2, F + 2.2, -0.8]],      // KOHEN_ACTOR_211
          [3.45, [-3.0, YE - 0.2, 3.1], [0.1, F + 2.4, -0.8]],
          [4.8, [-3.0, F + 11, 4.0], [0.2, F + 2.6, -1.3]],     // GATE_EYE_G12: lower and nearer, the priest seen whole between the doors
          [5.4, [-3.0, F + 11, 4.0], [0.2, F + 2.6, -1.3]],   // BAR_FLOOR_702 (עד כאן 8.6): מכאן - הנגר, barEye
          [9.7, [4.4, F + 9.2, 2.0], [-3.2, F + 3.2, -0.6]],   // GATE_OPEN_702: מן האולם, דרך הדלתות החיצונות שכבר נפתחו: הפנימיות מתקפלות אליו לשניים, וההיכל נגלה ביניהן
          ...tCut(11.0, [[4.4, F + 9.0, 1.9], [-3.2, F + 3.2, -0.6]], planV(-1.9, 0)), [11.4, ...planV(-1.9, 0)], [14.4, ...planV(-1.9, 0)],   // GATE_PLAN_702
          ...tCut(14.9, planV(-1.9, 0), [[-1.5, YE + 0.6, 3.6], [-1.5, F + 4.0, -5.6]]),
          [16.8, [-1.5, YE + 0.6, 3.6], [-1.5, F + 4.0, -5.6]],
          [18.4, [-6.0, YE, 0.6], [-24, F + 4.5, 0]],
          [19.6, [-10.5, YE, 0], [-31, F + 4.5, 0]]
        ]
      };
      // OTEM_501: the walk's keys in R. Shemaya's reading (model choices): the doorway's keys six amot up, with the threshold; the Tanna
      // Kamma's priest opens the inner doors from the heichal standing on its steps (the eye over the steps beside him), and steps down
      // them as the doors come toward him; at the end the eye stays on the threshold looking in, and the priest goes down the steps ahead
      // of it and north, out of its frame (GEND: two seconds more)
      const WALKK_OT = {
        tk: [
          [0.0, [-15, F + 7.0, 1.0], [-4.8, F + 8.4, -0.3]],
          [1.2, [-8.2, F + 8.0, 3.4], [-5.3, F + 8.2, -0.8]],
          [3.45, [-8.4, F + 8.0, 3.4], [-5.3, F + 8.4, -0.8]],
          [4.8, [-13, F + 16, 8.5], [-6.2, F + 8.0, -1.2]],
          [8.4, [-13, F + 16, 8.0], [-6.0, F + 8.0, -1.2]],
          [9.4, [-12.2, F + 14.2, 3.2], [-1.3, F + 8.6, -0.7]],   // GATE_OPEN_702
          [10.7, [-12.0, F + 14.1, 3.0], [-1.3, F + 8.6, -0.7]],
          ...tCut(11.0, [[-12.0, F + 14.1, 3.0], [-1.3, F + 8.6, -0.7]], planV(-2.9, 6)), [11.4, ...planV(-2.9, 6)], [14.4, ...planV(-2.9, 6)],   // GATE_PLAN_702
          ...tCut(14.8, planV(-2.9, 6), [[-10.8, F + 12.2, 2.3], [-0.7, F + 9.7, 0.5]]),
          [16.1, [-10.8, F + 12.2, 2.3], [-0.7, F + 9.7, 0.5]],
          [21.6, [-10.2, F + 11.2, 2.0], [-0.4, F + 10.0, 0.8]]
        ],
        yehuda: [
          [0.0, [-3.4, F + 9.2, 1.0], [1.0, F + 9.0, -0.3]],
          [1.2, [-2.9, F + 9.0, 3.1], [0.2, F + 8.2, -0.8]],
          [3.45, [-3.0, F + 9.0, 3.1], [0.1, F + 8.4, -0.8]],
          [4.8, [-3.0, F + 17, 4.0], [0.2, F + 8.6, -1.3]],
          [5.4, [-3.0, F + 17, 4.0], [0.2, F + 8.6, -1.3]],
          [9.7, [4.4, F + 15.0, 2.0], [-3.2, F + 9.2, -0.6]],   // GATE_OPEN_702
          ...tCut(11.0, [[4.4, F + 14.8, 1.9], [-3.2, F + 9.2, -0.6]], planV(-1.9, 6)), [11.4, ...planV(-1.9, 6)], [14.4, ...planV(-1.9, 6)],   // GATE_PLAN_702
          ...tCut(14.9, planV(-1.9, 6), [[-1.5, F + 9.8, 3.6], [-1.5, F + 10.0, -5.6]]),
          [16.8, [-1.5, F + 9.8, 3.6], [-1.5, F + 10.0, -5.6]],
          [18.4, [-3.6, F + 9.2, 0.6], [-13, F + 5.0, 0]],
          [19.6, [-3.8, F + 9.2, 0.3], [-15, F + 4.5, 0]],
          [21.6, [-3.8, F + 9.2, 0.3], [-15, F + 4.5, 0]]
        ]
      };
      // BAR_FLOOR_702 (הכרעת יוני, 29.12.2026: ״ב״; סריקה, M-118): הנגר אינו נמוג בידי הכהן. הוא מרים אותו ממקומו, נסוג עמו, מניח אותו על הרצפה במקום שהכנפיים אינן מגיעות אליו, חוזר אל הדלתות - ורק
      // אז הן נפתחות. תנא קמא: הפנימיות פונות אל תוך הבית חמש אמות (עד x -9.5), והנגר מונח מאחוריהן (x -10.1); באוטם של רבנו שמעיה - על אחת המעלות, נמוך מן הכנפיים. רבי יהודה: בין שני השערים אין מקום
      // כזה לנגר שארכו כרחב הפתח (החיצונות מכסות את עביו של כתל עד אמצעו, והפנימיות - מאמצעו). לכן הוא מניח אותו תחילה לפני השער הפנימי, שהחיצונות אינן מגיעות אליו; ואחרי שנפתחו הוא מוציא אותו אל
      // האולם - מוטה, שבין הכנפיים המקופלות הפתח צר מארכו - מניח אותו שם, וחוזר אל הפנימיות. שעון הדלתות עומד בזמן הזה (BAR_HOLD: מתי, וכמה), וכל מה שנכתב לפיו נשאר כמו שהיה. gateE - מן השעון של
      // ההדגמה אל שעון הדלתות, gateT - בחזרה. המקומות, הדרך והזמנים - בחירת מודל
      const BAR_HOLD = { tk: [[4.0, 3.3]], yehuda: [[4.0, 2.1], [8.7, 3.0]] };
      const gateE = (e, k) => { for (const [at, d] of BAR_HOLD[k]) { if (e <= at) return e; if (e < at + d) return at; e -= d; } return e; };
      const gateT = (t, k) => t + BAR_HOLD[k].reduce((q, [at, d]) => q + (t > at + 1e-6 ? d : 0), 0);
      // העין בזמן הזה (בשעון ההדגמה): נסוגה לפני הכהן, ורואה אותו מניח את הנגר וחוזר; אצל רבי יהודה - מלמעלה, בין השערים, ואחריו אל האולם. yO - באוטם של רבנו שמעיה (על המפתן)
      const barEye = (k) => {
        const yO = OTK.on ? OT_H : 0;
        if (k === "tk") return OTK.on
          ? [[4.65, [-14.2, F + 10.6, 6.4], [-6.9, F + 6.8, -0.2]], [5.4, [-14.6, F + 9.6, 6.2], [-7.8, F + 4.6, -0.2]], [6.4, [-14.4, F + 9.8, 6.0], [-7.6, F + 4.6, -0.2]]]
          : [[4.65, [-13.9, F + 5.6, 5.4], [-7.8, F + 2.0, -0.3]], [5.4, [-14.7, F + 5.6, 4.9], [-9.9, F + 1.5, -0.3]], [6.4, [-14.7, F + 5.8, 4.8], [-9.6, F + 1.4, -0.3]]];
        return [[4.3, [-3.4, F + yO + 7.8, 4.1], [-1.0, F + yO + 1.9, -0.4]], [5.4, [-3.5, F + yO + 8.6, 4.2], [-1.7, F + yO + 1.0, -0.3]],
          [8.7, [-3.4, F + yO + 10, 4.2], [-2.2, F + yO + 1.2, -0.3]], [10.2, [-3.5, F + yO + 10.4, 4.0], [-1.8, F + yO + 2.0, -0.3]],
          [11.7, [-3.6, F + yO + 10, 3.6], [0.6, F + yO + 1.6, -0.3]], [12.8, [-3.6, F + yO + 9.6, 3.4], [0.8, F + yO + 1.2, -0.3]]];
      };
      const GEND = (k) => gateT(OTK.on ? 21.6 : 19.6, k);   // GATE_TOP_702 (עד כאן 19.6 ו־17.6); BAR_FLOOR_702: ועוד הזמן של הנגר
      const WALKC = {
        tk: [[0, "״הגיע לשער הגדול, העביר את הנגר ואת הפותחות ופתחו״ (תמיד ג, ז)"], [4.2, "״והפנימיות נפתחות לתוך הבית לכסות אחר הדלתות״ (מידות ד, א)"],
             [9.0, "״החיצונות נפתחות לתוך הפתח לכסות עביו של כתל״ (מידות ד, א)"], [15.2, "״מיריחו היו שומעין קול שער הגדול שנפתח״ (תמיד ג, ח)"]],
        yehuda: [[0, "רבי יהודה: ״עד שנמצא עומד בין שני השערים, ופתח את החיצונות מבפנים״ (מידות ד, ב)"], [4.2, "״בתוך הפתח היו עומדות, וכמין אצטרמיטה היו, ונקפלות לאחוריהן״ (מידות ד, א)"],
                 [9.0, "״ואת הפנימיות מבחוץ״ (מידות ד, ב)"], [15.0, "״אלו שתי אמות ומחצה, ואלו שתי אמות ומחצה, חצי אמה מזוזה מכאן, וחצי אמה מזוזה מכאן״ (מידות ד, א)"],
                 [17.4, "״מיריחו היו שומעין קול שער הגדול שנפתח״ (תמיד ג, ח)"]]
      };
      // the sound, made here (no file): a click of the lock, the bar's scrape, the groan of a heavy door on its pivots, its rumble and thud.
      // window.AudioContext - the bundle's own AudioContext is three.js's wrapper class
      const SFX = (() => {
        let ac = null;
        // SFX_QUIET_501 (the final scan's run: "AudioContext is closed" - a suspend or resume still pending when a stop closed the context
        // rejected its promise, which try/catch does not catch): their promises' failures are let be
        const quiet = (pr) => { if (pr && typeof pr.catch === "function") pr.catch(() => {}); return pr; };
        const A = () => {
          if (ctx2.shared.soundOff) return null;   // SOUND_211: the settings' row "קולות בהדגמות"
          if (!ac) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; try { ac = new C(); } catch (_) { return null; } }
          if (ac.state === "suspended") { try { quiet(ac.resume()); } catch (_) {} }
          return ac;
        };
        const noise = (a, sec) => { const b = a.createBuffer(1, Math.max(1, Math.floor(a.sampleRate * sec)), a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; };
        const env = (a, t, peak, att, dec) => { const g2 = a.createGain(); g2.gain.setValueAtTime(0.0001, t); g2.gain.exponentialRampToValueAtTime(peak, t + att); g2.gain.exponentialRampToValueAtTime(0.0001, t + att + dec); g2.connect(a.destination); return g2; };
        return {
          click(at) { const a = A(); if (!a) return; const t = a.currentTime + (at || 0);
            for (const [dt, f] of [[0, 3400], [0.08, 2300], [0.2, 1800]]) { const s2 = a.createBufferSource(); s2.buffer = noise(a, 0.06); const bp = a.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = f; bp.Q.value = 9; s2.connect(bp); bp.connect(env(a, t + dt, 0.7, 0.003, 0.05)); s2.start(t + dt); } },
          scrape(at, dur) { const a = A(); if (!a) return; const t = a.currentTime + (at || 0); const s2 = a.createBufferSource(); s2.buffer = noise(a, dur + 0.1);
            const bp = a.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 3; bp.frequency.setValueAtTime(350, t); bp.frequency.linearRampToValueAtTime(900, t + dur);
            const g2 = a.createGain(); g2.gain.setValueAtTime(0.0001, t); g2.gain.exponentialRampToValueAtTime(0.35, t + 0.08); g2.gain.setValueAtTime(0.35, t + dur - 0.15); g2.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            s2.connect(bp); bp.connect(g2); g2.connect(a.destination); s2.start(t); s2.stop(t + dur + 0.1); },
          door(at, dur) { const a = A(); if (!a) return; const t = a.currentTime + (at || 0);
            // the groan: a sawtooth that wanders, through a resonant band
            const o = a.createOscillator(); o.type = "sawtooth"; o.frequency.setValueAtTime(62, t); o.frequency.linearRampToValueAtTime(88, t + dur * 0.6); o.frequency.linearRampToValueAtTime(70, t + dur);
            const lfo = a.createOscillator(); lfo.frequency.value = 6.5; const lg = a.createGain(); lg.gain.value = 9; lfo.connect(lg); lg.connect(o.frequency);
            const bp = a.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 420; bp.Q.value = 5;
            const g2 = a.createGain(); g2.gain.setValueAtTime(0.0001, t); g2.gain.exponentialRampToValueAtTime(0.22, t + 0.4); g2.gain.setValueAtTime(0.22, t + dur - 0.5); g2.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            o.connect(bp); bp.connect(g2); g2.connect(a.destination); o.start(t); lfo.start(t); o.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
            // the rumble of the heavy leaves
            const s2 = a.createBufferSource(); s2.buffer = noise(a, dur + 0.1); const lp = a.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 140;
            const g3 = a.createGain(); g3.gain.setValueAtTime(0.0001, t); g3.gain.exponentialRampToValueAtTime(0.5, t + 0.5); g3.gain.setValueAtTime(0.5, t + dur - 0.4); g3.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            s2.connect(lp); lp.connect(g3); g3.connect(a.destination); s2.start(t); s2.stop(t + dur + 0.1);
            // the thud as it comes to rest
            const th = a.createOscillator(); th.type = "sine"; th.frequency.setValueAtTime(58, t + dur); th.frequency.exponentialRampToValueAtTime(32, t + dur + 0.35);
            th.connect(env(a, t + dur, 0.8, 0.01, 0.5)); th.start(t + dur); th.stop(t + dur + 0.6); },
          // BAR_FLOOR_702: עץ כבד המונח על שיש - נקישה עמומה
          knock(at) { const a = A(); if (!a) return; const t = a.currentTime + (at || 0);
            const o = a.createOscillator(); o.type = "sine"; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(62, t + 0.16); o.connect(env(a, t, 0.45, 0.006, 0.2)); o.start(t); o.stop(t + 0.3);
            const s2 = a.createBufferSource(); s2.buffer = noise(a, 0.12); const lp = a.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 700; s2.connect(lp); lp.connect(env(a, t, 0.3, 0.004, 0.08)); s2.start(t); },
          stop() { try { if (ac) quiet(ac.close()); } catch (_) {} ac = null; },
          suspend() { try { if (ac && ac.state === "running") quiet(ac.suspend()); } catch (_) {} },   // DEMO_PAUSE_207
          resume() { try { if (ac && ac.state === "suspended") quiet(ac.resume()); } catch (_) {} }
        };
      })();
      const G = ctx2.shared.greatGate = {
        mode: "tk", t0: -1, play: false,
        set(m) {
          this.mode = m === "yehuda" ? "yehuda" : "tk";
          tkG.visible = this.mode === "tk";
          bareBehind.visible = this.mode === "tk";   // BEHIND_DOORS_306
          ryG.visible = this.mode === "yehuda";
          if (this.t0 < 0) this.pose(1);
          return this.mode;
        },
        pose(t) { poseTK(t, t); poseRY(t, t); },   // both readings, so that a switch keeps the state
        prep(cut) {   // the demonstration's set: the reading's brackets and lock, the doors shut; `cut` (a still frame for the tour): the captions over the doorway and the house cut along its axis
          const k = this.mode;
          brackets.tk.visible = k === "tk"; brackets.yehuda.visible = k === "yehuda";
          plates.tk.visible = k === "tk"; plates.yehuda.visible = k === "yehuda";
          for (const kk of ["tk", "yehuda"]) modeG[kk].visible = !!cut && kk === k;
          this.pose(0);
          bar.visible = true;
          barHome();
          const S = ctx2.shared.section;
          if (cut && S && typeof S.set === "function" && !(S.on && S.axis === "z" && S.v === 0.2)) { S.set(true, "z", 0.2); if (ctx2.shared.sectionPaint) ctx2.shared.sectionPaint(); this.cut = true; }
          else if (!cut && S && S.on && typeof S.set === "function") { S.set(false); if (ctx2.shared.sectionPaint) ctx2.shared.sectionPaint(); }
        },
        walkKeys: (k) => { const q = k === "yehuda" ? "yehuda" : "tk"; return (OTK.on ? WALKK_OT : WALKK)[q].map(([t, a, b]) => [gateT(t, q), a, b]).concat(barEye(q)).sort((a, b) => a[0] - b[0]); },   // OTEM_501; BAR_FLOOR_702
        walkCaps: (k) => { const q = k === "yehuda" ? "yehuda" : "tk"; return WALKC[q].map(([t, x]) => [gateT(t, q), x]); },
        // 1.9.2 (the user: "ההדגמה מציגה בכל פעם רק את א' מן השיטות ורק במעבר למתג השיטה השניה מוצגת ההדגמה הרלוונטית לו (כמו בכסא
        // שלמה)"): the reading now chosen only; a chip of the row chooses and runs. `walk` false: the doors alone (the pishpesh's walk leads in)
        demo(m, walk) {
          if (this.t0 >= 0) SFX.stop();   // SCAN2_S4: a chip of "דלתות ההיכל" on the running demonstration's card runs it again from its start - the old run's sounds, timed ahead, do not play over the new
          if (m) this.set(m);
          this.prep(false);
          // 1.9.2 (the user: "רואים את שתי הדלתות אבל לא רואים את הקיפול עצמו"): the doors wait for the eye - the walk begins with a
          // lead-in flight (DW.LEAD) from wherever the camera was, so the demonstration's clock starts after it (until now the doors moved
          // 1.4 s before the eye came to them); `walk` false (the pishpesh's walk calls it at the right moment): at once
          const lead = walk !== false ? DW.LEAD * SLOW : 0;
          if (walk !== false) DW.run(this.walkKeys(this.mode), this.walkCaps(this.mode));   // OTEM_501: the keys of the reading of the threshold
          this.t0 = performance.now() + lead * 1000;
          this.play = true;
          // the sound, scheduled from the click (a user gesture): the key, the bar, then the two pairs
          SFX.click(lead + 2.35 * SLOW); SFX.scrape(lead + 3.45 * SLOW, 0.4 * SLOW);
          for (const T of barTrips(this.mode)) SFX.knock(lead + T.lay[1] * SLOW);   // BAR_FLOOR_702: הנגר על הרצפה
          // SOUNDS_300 (the user's item 12, 18.11.2026): the doors' sound is now the great gate's own of 90-entry.js ("bigGate"), sounded
          // on the demonstration's clock as each pair begins to open (the animation below) - before it SFX.door here, at 4.2 and 9.0
          this.sndE = null;
        },
        sfx: SFX,
        // 1.9.1 (the user: "אין הדגמה של שתי השיטות בפתיחת הדלת... הייתי מעדיף הדגמה של שתי הדלתות כשהם סגורות ונפתחות"): both readings, one
        // after the other - each from the four doors shut until they are open (the Tanna Kamma, then R. Yehuda), the camera at each one's
        // place; the reading that was chosen comes back at the end. The place, and the button on the model, run it; a chip runs its own reading
        demoBoth() { this.demo(null, true); },   // (1.9.1's name, kept for the places and the tour: the chosen reading now)
        at(e, m) { if (m) this.set(m); this.t0 = -1; this.play = false; this.prep(true); apply(e); },   // a still frame of the demonstration (checks, the tour)
        stop() {
          this.pausedAt = null;   // DEMO_PAUSE_207
          KOH.hide();             // KOHEN_ACTOR_211
          SFX.stop();   // SFX_STOP_205 (the user, 12.11.2026: "אחרי הדגמה של הפשפש שלא הסתיימה (עצרתי בכח) הקול של הדלתות נשאר אפי' אם אני במקום אחר"): the sounds are timed ahead when a demonstration starts - a stop silences those not yet heard too
          this.seq = null;
          this.t0 = -1; this.play = false;
          key.visible = false; bar.visible = false; barHome();   // BAR_FLOOR_702: ההדגמה נגמרה - הנגר חוזר למקומו (והשער עומד פתוח, בלעדיו)
          brackets.tk.visible = brackets.yehuda.visible = false;
          plates.tk.visible = plates.yehuda.visible = false;
          capG.forEach((c) => (c.visible = false));
          for (const kk of ["tk", "yehuda"]) modeG[kk].visible = false;
          this.pose(1);
          const S = ctx2.shared.section;
          if (this.cut && S && S.on && S.axis === "z" && S.v === 0.2) { S.set(false, "z", 0.2); if (ctx2.shared.sectionPaint) ctx2.shared.sectionPaint(); }
          this.cut = false;
        }
      };
      bar.visible = false;
      (ctx2.shared.soundStops || (ctx2.shared.soundStops = [])).push(() => SFX.stop());   // SOUND_211
      G.set("tk");
      DEMO_STOPS.push({ id: "hei-gate-demo", running: () => G.t0 >= 0, stop: () => { DW.stop(); G.stop(); },
        // DEMO_PAUSE_207: the clock stands; the doors' sound waits with it (its context suspended - the scheduled sounds keep their seconds)
        pause: () => { if (G.t0 >= 0 && G.pausedAt == null) { G.pausedAt = performance.now(); SFX.suspend(); } },
        resume: () => { if (G.pausedAt != null) { G.t0 += performance.now() - G.pausedAt; G.pausedAt = null; SFX.resume(); } },
        paused: () => G.pausedAt != null,
        restart: () => {   // BAR_RESTART_702. (בתוך הדגמת הפשפש פתיחת הדלתות היא רק חלק ממנה, ושתיהן רצות: ״מההתחלה״ - של הפשפש)
          const P = DEMO_STOPS.find((d) => d.id === "hei-pish-demo");
          if (P && P.running() && typeof P.restart === "function") return P.restart();
          DW.stop(); G.stop(); G.demo(null, true);
        } });
      // GATE_TOP_702: הזוג השני נפתח מ־9.0; כל זמן שהכהן מושך בו (עד 10.7) - כמו שהיה, ומכאן לאט יותר, עד 14.2 (עד כאן 13.0): את הכנף הנשכבת על הכותל רואים מלמעלה
      const secondPair = (e) => Math.min(1, Math.max(0, e < 10.7 ? (e - 9.0) / 4.0 : 0.425 + 0.575 * (e - 10.7) / 3.5));
      // BAR_FLOOR_702: דרכו של הנגר בידי הכהן, בשעון ההדגמה. from - מתי הוא הולך לפיה; come - בא אל הנגר המונח; s - ידיו אליו; up - הרמה; go - ההליכה עמו; lay - ההנחה; rise - הזדקפות; back - החזרה
      // אל הדלתות; x1 - היכן הנגר מונח; to - היכן הכהן עומד בסוף; h - הגובה שהוא נושא אותו בו; tilt - הטייתו בפתח שבין הכנפיים המקופלות (רחב הפתח שם תשע אמות, והנגר ארוך ממנו)
      const barTrips = (k) => (k === "tk"
        ? [{ from: 3.4, s: 3.2, up: [3.5, 3.8], go: [3.8, 5.4], lay: [4.95, 5.95], rise: 6.25, back: [6.2, 7.55], x1: OTK.on ? -8.25 : -10.1, to: -5.35, h: 2.0 }]
        : [{ from: 3.4, s: 3.2, up: [3.5, 3.8], go: [3.8, 4.65], lay: [4.35, 5.25], rise: 5.55, back: [5.5, 6.4], x1: -2.2, to: 0.2, h: 2.0 },
           { from: 7.45, come: [7.45, 8.5], s: 8.7, up: [9.15, 10.1], go: [10.35, 11.65], lay: [11.4, 12.35], rise: 12.65, back: [12.6, 14.1], x1: 1.7, to: -3.2, h: 2.75, tilt: 0.54 }]);
      const part = (e, q) => Math.min(1, Math.max(0, (e - q[0]) / (q[1] - q[0])));
      const evenly = (u, r) => (u < r ? u * u / (2 * r) : u > 1 - r ? 1 - r - (1 - u) * (1 - u) / (2 * r) : u - r / 2) / (1 - r);   // הליכה אחידה, שמתחילה ונגמרת ברכות
      const lvl = (x) => F + houseRise(x) + otemRise(x, 0);
      // פני הרצפה תחת רגליו; על מעלות האוטם - לפי קצה הרגל (dir 1 - פניו למזרח), והרגל עולה מעט לפני המעלה (עד כאן קפץ חצי אמה בכל מעלה)
      const stepY = (x, z, dir) => {
        if (!OTK.on || Math.abs(z) > 5) return F + houseRise(x);
        const q = x + (dir > 0 ? 0.28 : 0);
        if (q >= -4.5 || q < -11) return F + houseRise(x) + otemRise(q, z);
        const n = (q + 10.5) / 0.5, j = Math.floor(n + 1e-6), u = Math.max(0, (n - j - 0.6) / 0.4), L = (i) => Math.min(OT_H, (i + 1) * 0.5);
        return F + houseRise(x) + L(j) + (L(j + 1) - L(j)) * u * u * (3 - 2 * u);
      };
      // היכן הנגר ברגע e, והיכן הכהן הנושא אותו: x, y (בעולם), tilt; laid - מונח על הרצפה; w - ידיו עליו; gy - היכן הן אוחזות בו (מלמטה בנשיאה, מלמעלה בהנחה); lean - כיפוף; man - מקומו (null - לפי KT)
      const barAt = (e, k) => {
        const B = BAR[k], R = { x: B.x, y: B.y + (OTK.on ? OT_H : 0), tilt: 0, laid: false, man: null, w: 0, gy: 0, lean: 0 };
        for (const T of barTrips(k)) {
          if (e < Math.min(T.s, T.from)) break;
          const x0 = R.x, y0 = R.y, was = R.laid, g = evenly(part(e, T.go), 0.2), d0 = was ? 0.75 : 0.5, up = ease(part(e, T.up)), dn = ease(part(e, T.lay)), stand = T.x1 - 0.75;
          R.x = x0 + (T.x1 - x0) * g;
          R.man = null;
          if (e >= T.from && e < T.back[1]) {
            if (T.come && e < T.come[1]) R.man = { x: 0.2 + (x0 - d0 - 0.2) * evenly(part(e, T.come), 0.2), east: false };
            else if (e < T.back[0]) R.man = { x: R.x - d0 - (0.75 - d0) * g, east: true };
            else R.man = { x: stand + (T.to - stand) * evenly(part(e, T.back), 0.12), east: T.to > stand };
          }
          const my = stepY(R.man ? R.man.x : x0 - d0, 0, 1) + T.h, yE = lvl(T.x1) + 0.2;
          let y = y0 + ((was ? my : y0 + 0.3) - y0) * up;
          if (!was) y += (my - y) * ease(part(e, [T.go[0], T.go[0] + 0.55 * (T.go[1] - T.go[0])]));
          R.y = y + (yE - y) * dn;
          R.tilt = T.tilt ? Math.min(T.tilt * up * (1 - ease(part(e, [T.go[1] - 0.25, T.go[1] + 0.25]))), Math.asin(Math.min(1, Math.max(0, (R.y - lvl(R.x) - 0.2) / 4.9)))) : 0;
          R.laid = e >= T.lay[1] || (was && e < T.up[0]);
          R.w = Math.min(part(e, [T.s, T.s + 0.3]), 1 - part(e, [T.lay[1], T.lay[1] + 0.22]));
          R.gy = was ? 0.12 - 0.28 * up + 0.28 * dn : -0.16 + 0.28 * dn;
          R.lean = 0.3 * ease(part(e, was ? [T.s, T.s + 0.35] : [T.lay[0] - 0.2, T.lay[0]])) * (1 - ease(part(e, [T.lay[1], T.rise])));   // (אין כיפוף כל זמן שהנגר מעל כתפיו)
        }
        return R;
      };
      function apply(e) {
        const k = G.mode, E = gateE(e, k), L = LOCK[k];
        const clamp = (u) => Math.min(1, Math.max(0, u));
        // the key: in (1.5-2.3 s), turns (2.3-2.9), out and gone (2.9-3.6)
        const kohOn = !!KOH.dims();   // KOHEN_ACTOR_211: the whole priest does it - the great key and its hand are not drawn
        key.visible = !kohOn && e >= 1.2 && e < 3.6;
        const kin = ease(clamp((e - 1.5) / 0.8)), kout = ease(clamp((e - 2.95) / 0.6));
        key.position.set(L.x0 + (L.x1 - L.x0) * (kin - kout), L.y, L.z);
        key.rotation.x = (Math.PI / 2) * ease(clamp((e - 2.3) / 0.6));
        keyMat.opacity = 1 - kout;
        for (const am of armMats) am.opacity = 1 - kout;
        // the bar: in its brackets, lifted out, carried and laid on the floor (BAR_FLOOR_702: barAt; until now it was drawn back 0.6 amah and faded in his hands)
        const R = barAt(e, k);
        bar.visible = true;
        bar.position.set(R.x, R.y - (OTK.on ? OT_H : 0), 0);
        bar.rotation.x = R.tilt;
        // the doors, by their own clock (gateE): the first pair 4.2-8.7, the second 9.0-13.0 (tk: inner then outer; yehuda: outer then inner)
        const p1 = clamp((E - 4.2) / 4.5), p2 = secondPair(E);
        if (k === "tk") poseTK(p1, p2); else poseRY(p2, p1);
        const stage = E <= 4.0 ? 0 : E < 8.9 ? 1 : E < 15.2 ? 2 : 3;
        capG.forEach((c, i) => (c.visible = i === stage));
        if (kohOn) kohGate(e, E, k, R);
      }
      // KOHEN_ACTOR_211: THE PRIEST AT THE GREAT GATE (the demonstration's seconds). He stands at the lock, the key in his right hand: in,
      // turned, out; both hands lift the bar out of its brackets and he steps back with it; he takes the two leaves by their meeting edges
      // and draws them toward him, stepping back out of their way (the Tanna Kamma: the inner pair from inside the house, then through the
      // doorway to the outer pair; R. Yehuda, between the two gates: the outer pair, a turn, the inner pair); and he walks on into the
      // heichal. The leaves turn at their own pace - where he stands at each moment is clear of them. Model choices: all of it.
      const KT = {
        tk: [[0, -5.6, -1.05], [2.95, -5.6, -1.05], [3.4, -5.25, 0], [4.25, -5.35, 0], [4.8, -5.9, 0], [5.1, -6.6, 0], [5.25, -6.9, 0], [5.6, -7.4, 0],
             [6.6, -7.4, 0], [8.6, -0.55, 0], [9.0, -0.55, 0], [10.0, -1.5, 0], [10.3, -2.1, 0], [10.7, -2.6, 0], [15.0, -2.6, 0], [16.6, -5.7, -0.8], [18.2, -5.7, -5.0], [19.6, -5.4, -8.6]],
        yehuda: [[0, -0.1, -1.05], [2.95, -0.1, -1.05], [3.4, 0.25, 0], [4.3, 0.2, 0], [5.35, 0.2, 0], [9.0, -3.2, 0],
                 [9.9, -3.2, 0], [10.5, -2.6, 0], [15.0, -2.6, 0], [16.6, -5.7, -0.8], [18.2, -5.7, -5.0], [19.6, -5.4, -8.6]]
      };
      // KOH_EXIT_302 (the user, 18.11.2026: "בהדגמת הפשפש הכהן נעלם פתאום"; checked: in the regular engine too, at the end - until now he
      // walked on along the heichal's middle to x -17.5, in full sight of the demonstration's eye in the doorway, and was hidden at once
      // when it ended): from the doorway he goes in and turns north along the inside of the east wall, to its north-east corner (x -5.4,
      // z -8.6) - behind the doorway's north side for an eye in the gate or the ulam - before the end (17.6). His face follows his way
      // there (kohGate). His way - a model choice, as before.
      // OTEM_501: in R. Shemaya's reading - from the threshold down the heichal's steps, and north beside them (out of the eye's frame)
      const KT_OT = {};
      for (const k of ["tk", "yehuda"]) KT_OT[k] = KT[k].filter((q) => q[0] < 13.0)
        .concat([[15.0, -2.6, 0], [15.6, -4.2, -0.3], [19.2, -10.9, -0.8], [20.4, -11.6, -4.6], [21.6, -10.9, -8.6]]);
      // BAR_FLOOR_702: המסלולים כתובים בשעון הדלתות; מכאן - בשעון ההדגמה (ובזמן הנגר הוא הולך לפי barAt)
      for (const T of [KT, KT_OT]) for (const k of ["tk", "yehuda"]) T[k] = T[k].map(([t, x, z]) => [gateT(t, k), x, z]);
      const ktrk = (pts, t) => {
        if (t <= pts[0][0]) return [pts[0][1], pts[0][2]];
        for (let i = 0; i + 1 < pts.length; i++) if (t <= pts[i + 1][0]) { const u = (t - pts[i][0]) / Math.max(1e-6, pts[i + 1][0] - pts[i][0]); return [pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u, pts[i][2] + (pts[i + 1][2] - pts[i][2]) * u]; }
        const Lp = pts[pts.length - 1];
        return [Lp[1], Lp[2]];
      };
      const kvv = new Vector3();
      // the free edge of a leaf (the Tanna Kamma) or of a door's second board (R. Yehuda), at a hand's height, in the world; i: 0 north, 1 south
      const tipOf = (k, pair, i) => {
        const s = i ? 1 : -1;
        if (k === "tk") { const h = TK[pair][i][0]; h.updateWorldMatrix(true, false); return h.localToWorld(kvv.set(0.13, 2.3, -s * 4.85)).toArray(); }
        const R = RY[pair][i];
        R[2].updateWorldMatrix(true, false);
        return R[2].localToWorld(kvv.set(R[6].position.x, 2.3, -s * 2.4)).toArray();
      };
      function kohGate(e, E, k, R) {   // e - שעון ההדגמה, E - שעון הדלתות, R - הנגר (BAR_FLOOR_702)
        const clamp = (u) => Math.min(1, Math.max(0, u));
        const TR = (OTK.on ? KT_OT : KT)[k], Lk = LOCK[k], yk = k === "yehuda", p = R.man ? [R.man.x, 0] : ktrk(TR, e), east = Math.PI / 2, west = -Math.PI / 2;
        let yaw = R.man ? (R.man.east ? east : west) : yk ? (E < 8.2 ? east : west) : (E < 15.0 ? east : west);
        if (E > 15.0) {   // KOH_EXIT_302: on his way in, his face along it (as far as the track turns; at its end he keeps the last)
          const eM = Math.min(e, GEND(k) - 0.1), a2 = ktrk(TR, eM - 0.25), b2 = ktrk(TR, eM + 0.25);
          if (Math.hypot(b2[0] - a2[0], b2[1] - a2[1]) > 1e-3) yaw = Math.atan2(b2[0] - a2[0], b2[1] - a2[1]);
        }
        // OTEM_501: in R. Shemaya's reading he stands on the threshold or on its steps (otemRise); the lock and the bar rose with the doors
        // (their numbers - the doors' frame)
        const dY = OTK.on ? OT_H : 0;
        const o = { x: p[0], y: stepY(p[0], p[1], yaw === west || E > 15.0 ? -1 : 1), z: p[1], yaw, base: e < 3.0 ? "hold" : "rest", key: e < 1.0 ? true : null };
        // BAR_FLOOR_702: הנגר מונח בדרכו - הוא פוסע מעליו
        if (R.laid) { const w0 = p[0] > R.x ? 0.95 : 0.72, u = clamp((w0 - Math.abs(p[0] - R.x)) / (w0 - 0.42)), h = u * u * (3 - 2 * u); if (h > 0) { o.y += Math.max(0, R.y + 0.2 - o.y) * h; o.stride = 1 - 0.7 * h; } }
        // the key: toward the lock, in (1.5-2.3), turned (2.3-2.9), out - and put by in his girdle (BAR_FLOOR_702; until now it was gone from his hand)
        const px = (yk ? 0.955 : -4.545) - KOH.KEYL - 0.02, belt = [p[0] + 0.27, o.y + 1.45, p[1] + 0.13], mix = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
        if (e >= 1.0 && e < 3.5) {
          const kin = ease(clamp((e - 1.5) / 0.8)), kout = ease(clamp((e - 2.9) / 0.15)), put = ease(clamp((e - 2.98) / 0.22));
          o.armR = { p: mix([px - 0.3 * (1 - kin + kout), Lk.y + dY + 0.04 * (1 - kin), Lk.z], belt, put), w: clamp((e - 1.0) / 0.4) };
          if (e < 3.2) o.key = { dir: [1 - 0.9 * put, -put, 0], turn: (Math.PI / 2) * ease(clamp((e - 2.3) / 0.6)) };
        }
        // the bar: both hands on it from the brackets until it lies on the floor
        if (R.w > 0 || R.lean > 0) {
          const c = Math.cos(R.tilt), sn = Math.sin(R.tilt), at = (s2) => [R.x - 0.24, R.y + R.gy * c - s2 * sn, R.gy * sn + s2 * c], u = e < 3.5 ? ease(clamp((e - 3.2) / 0.3)) : 1;
          o.armR = { p: u < 1 ? mix(belt, at(0.42), u) : at(0.42), w: u < 1 ? 1 : R.w };
          o.armL = { p: at(-0.42), w: R.w };
          o.lean = R.lean;
        }
        // a pair of doors: his hands on the two meeting edges from t0 to t1 (the doors' clock)
        const pull = (pair, t0, t1) => {
          if (!(E > t0 - 0.25 && E < t1 + 0.3)) return;
          const w = Math.min(clamp((E - (t0 - 0.25)) / 0.25), 1 - clamp((E - t1) / 0.3)), n = tipOf(k, pair, 0), s2 = tipOf(k, pair, 1), fe = yaw === east;
          o.armL = { p: fe ? n : s2, w };
          o.armR = { p: fe ? s2 : n, w };
        };
        // OTEM_501: on the heichal's steps the inner doors' edges go out of his reach as he steps down from them - he lets them go sooner
        if (yk) { pull("outer", 4.3, 5.1); pull("inner", 9.0, 9.9); } else { pull("inner", 4.25, dY ? 4.55 : 5.2); pull("outer", 9.0, 10.25); }
        if (dY) for (const a of [o.armR, o.armL]) if (a && a.p) a.w *= clamp((4.4 - (a.p[1] - o.y)) / 0.3);   // (and nothing beyond his reach)
        KOH.pose(o);
      }
      ctx2.animated.push(() => {
        planCut();   // GATE_PLAN_702
        if (G.t0 < 0) return;
        if (G.pausedAt != null) return;   // DEMO_PAUSE_207
        const e = (performance.now() - G.t0) / 1000 / SLOW;
        apply(e);
        // SOUNDS_300 (the user's item 12, 18.11.2026): "מיריחו היו שומעין קול שער הגדול שנפתח" (Tamid 3:8) - the great gate's deep
        // sound ("bigGate") as each pair of doors begins to open (4.2 and 9.0: apply()), in its own demonstration and after the wicket's
        // walk alike; once a run - this clock stands while paused (above), so the resume brings none twice
        try {
          const e0 = G.sndE, SH = ctx2.shared, E = gateE(e, G.mode);   // BAR_FLOOR_702: שעון הדלתות
          G.sndE = E;
          if (e0 != null && E > e0 && E - e0 < 1 && typeof SH.sfx === "function") for (const s of [4.2, 9.0]) if (e0 < s && E >= s) SH.sfx("bigGate");
        } catch (_) {}
        const q = G.seq;
        if (e > GEND(G.mode)) { G.stop(); if (q && q.back) G.set(q.back); }   // OTEM_501: GEND
      });
      // GATE_DEMO_OFF_603 (יוני, 14.12.2026, על סריקת הקוד: ״ודאי!״): בלי כפתור ההדגמה על המודל. ההדגמה רצה רק מן השקף ״פתחו של היכל ודלתותיו״
      ctx2.shared.flyPoints = ctx2.shared.flyPoints || {};
      ctx2.shared.flyPoints.greatGate = { pos: [-21, F + 11, 6], target: [-2, F + 9, 0] };
    }
    // 1.9.1 (the user: "צור חור לפשפשים לשתי השיטות"): the front wall beside the great gate (|z| 10.2..27.3) is built six amot thick (the
    // house's wall, Middot 4:7 "כותל ההיכל שש") with its gold facing, and the two pishpeshin are real openings through it, 3 x 6 at z +-19
    // (size and place - model choices); until 1.9.0 the facing was a gold sheet with the wickets painted on it
    await tm_yield();   // LOAD_SLICE_R10
    for (const s2 of [-1, 1]) {
      const zc = s2 * 18.75, hole = [{ center: zc - s2 * 19, width: 3, height: 6 }];
      const body = H2.wall(g, { axis: "z", length: 17.1, height: 42, thickness: 5.95, mat: M2.marble, occlude: false, cx: -1.5, cz: zc, y: F, openings: hole });
      const face = H2.wall(g, { axis: "z", length: 17.1, height: 42, thickness: 0.15, mat: M2.gold, occlude: false, cx: 1.6, cz: zc, y: F, openings: hole });
      if (s2 > 0) cut.push(body, face);
      else ctx2.__pishBodyN = body;
      // (HEICHAL_STRIP_700: כותלי הפשפשים שבצדי השער נשארים - הצדדים סגורים)
    }
    // SECTION_E_700 (יוני, 18.12.2026: ״המבט של העליות הפתוחות שרואים בהם את התקרה והכיור וכו׳ צריך להיות כב1״; ״ביקשתי שב2 יהיה כמו ב1״):
    // THE SECTION FROM THE EAST, as the First Temple's "בית דילפא" (70-ui.js setSection, ctx.sectionCut): the house's east wall - the gate's
    // wall (its meshes: the groups' own visibility stays with the otem's reading), the walls beside it with the pishpeshin, the upper
    // ring's and the gold band's east pieces - go; the ceilings stay, cut at their east end, and the eye stands in the east. The ulam's
    // front and its ceiling go by their own buttons (the place's feature, 70-ui.slots.js)
    { const SEC = (ctx2.sectionCut = ctx2.sectionCut || []);
      for (const G of [gateWall, gateWallS]) G.traverse((o) => { if (o.isMesh) SEC.push(o); }); }
    // 1.9.1 (the user: "אתה לא יכול לעשות הדגמה לפשפשים שממש נכנסת לתוך עובי הכותל?"): R. Yehuda's way - "בתוך עביו של כתל היה מהלך, עד שנמצא
    // עומד בין שני השערים" (Middot 4:2) - drawn as a real passage in the wall's thickness: from the north pishpesh (z -20.5..-17.5) south
    // inside the wall, 2 wide and 6 high on the wall's middle line (x -2.5..-0.5), to the great gate's north reveal (z -5), between the
    // places of his two doors (x 1.0 and -4.0). While his way is shown, the north wall beside the gate and the gate's wall are swapped for
    // these pieces, the same walls with the passage in them. Its width, height and line - model choices
    {
      const tunG = new Group();
      tunG.visible = false;
      g.add(tunG);
      const MW = M2.marble, GD = M2.gold, X0 = -4.475, X1 = 1.475, TW0 = -2.5, TW1 = -0.5, TH = 6;   // PISH_TUNNEL_G12 (the user, 24.11.2026: R. Yehuda's priest "נתקע בקיר בסיבוב"): 2 wide, not 1.5 - his shoulders and the key in his hand touched the jambs as he turned into it
      const bx = (mat, x0, x1, y0, y1, z0, z1) => H2.box(tunG, x1 - x0, y1 - y0, z1 - z0, mat, (x0 + x1) / 2, y0, (z0 + z1) / 2);
      // the wall north of the gate (|z| 10.2..27.3, 42 high): solid north of the pishpesh, over it, and round the passage
      bx(MW, X0, X1, F, F + 42, -27.3, -20.5);
      bx(MW, X0, X1, F + TH, F + 42, -20.5, -17.5);
      bx(MW, X0, X1, F + TH, F + 42, -17.5, -10.2);
      bx(MW, TW1, X1, F, F + TH, -17.5, -10.2);
      bx(MW, X0, TW0, F, F + TH, -17.5, -10.2);
      // the gate's wall (|z| < 10, 85 high, its doorway 10 x 20): the north jamb round the passage, the lintel and the south jamb
      bx(GD, -4.5, 1.5, F + TH, F + 85, -10, -5);
      bx(GD, TW1, 1.5, F, F + TH, -10, -5);
      bx(GD, -4.5, TW0, F, F + TH, -10, -5);
      bx(GD, -4.5, 1.5, F + 20, F + 85, -5, 5);
      bx(GD, -4.5, 1.5, F, F + 85, 5, 10);
      tunG.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
      // OTEM_501 (יוני, 10.12.2026, of R. Yehuda's way in R. Shemaya's reading: "א" - the way rises): between the two gates stands the
      // threshold, six amot ("המפתן גבוה מהארץ שש אמה", R. Shemaya on Middot 4:6), so the way in the wall's thickness rises to it. Where
      // in the way its steps are is not written - drawn along all of it (model choice): twelve of half an amah, each an amah deep, from
      // z -17 to -5; its ceiling six amot over each step
      const tunGO = new Group();
      tunGO.visible = false;
      g.add(tunGO);
      {
        const bo = (mat, x0, x1, y0, y1, z0, z1) => H2.box(tunGO, x1 - x0, y1 - y0, z1 - z0, mat, (x0 + x1) / 2, y0, (z0 + z1) / 2);
        bo(MW, X0, X1, F, F + 42, -27.3, -20.5);
        bo(MW, X0, X1, F + TH, F + 42, -20.5, -17.5);
        bo(MW, TW1, X1, F, F + 42, -17.5, -10.2);
        bo(MW, X0, TW0, F, F + 42, -17.5, -10.2);
        bo(GD, TW1, 1.5, F, F + 85, -10, -5);
        bo(GD, -4.5, TW0, F, F + 85, -10, -5);
        bo(MW, TW0, TW1, F + TH, F + 42, -17.5, -17.0);   // over the landing at the turn
        for (let i = 0; i < 12; i++) {
          const z0 = -17 + i, z1 = z0 + 1, h = (i + 1) * 0.5;
          bo(MW, TW0, TW1, F, F + h, z0, z1);   // the step
          for (const [a, b, mat, top] of [[-17.5, -10.2, MW, 42], [-10, -5, GD, 85]]) {
            const za = Math.max(z0, a), zb = Math.min(z1, b);
            if (zb - za > 1e-3) bo(mat, TW0, TW1, F + h + TH, F + top, za, zb);   // the ceiling over it
          }
        }
        bo(GD, -4.5, 1.5, F + OT_H + 20, F + 85, -5, 5);   // the lintel over the raised doorway
        bo(GD, -4.5, 1.5, F, F + 85, 5, 10);
      }
      tunGO.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
      // the way's floor in R. Shemaya's reading (0 outside it): its steps, and the threshold beyond them
      ctx2.shared.__tunRise = (x, z) => (OTK.on && x > TW0 && x < TW1 && z >= -17 && z < -5 ? (Math.floor(z + 17) + 1) * 0.5 : 0);
      ctx2.shared.pishTunnel = (on) => {
        on = !!on;
        tunG.visible = on && !OTK.on;
        tunGO.visible = on && OTK.on;   // OTEM_501
        ctx2.shared.__pishTunnelOn = on;   // OTEM_501: the gate's wall of the reading chosen
        if (gateWall) gateWall.visible = !on && !OTK.on;
        if (gateWallS) gateWallS.visible = !on && OTK.on;
        if (ctx2.__pishBodyN) ctx2.__pishBodyN.visible = !on;
      };
    }
    H2.cyl(g, 0.15, 0.18, 22, M2.cedar, 2.3, F, -5.7, 10);
    H2.cyl(g, 0.15, 0.18, 22, M2.cedar, 2.3, F, 5.7, 10);
    const rod = new Mesh(new CylinderGeometry(0.1, 0.1, 12, 10), M2.gold);
    rod.rotation.x = Math.PI / 2;
    rod.position.set(2.3, 43.5, 0);
    rod.castShadow = true;
    g.add(rod);
    // 1.9.1 (the user: "גפן של זהב — מבט מרוחק יותר, שתיראה כולה"): a fuller vine - "וכל מי שהוא מתנדב עלה או גרגיר או אשכול, מביא
    // ותולה בה" (Middot 3:8): leaves along the rod and over the posts, and clusters of grapes hanging from it (their number - model choice)
    tm_goldVine(g, { x: 2.3, zp: 5.7, y0: F, yr: 43.5, mat: tm_vgold(M2.gold), clusters: Array.from({ length: 9 }, (_, c) => [-4.4 + c * 1.1, 42.6 - (c % 3) * 0.25, 0.92 + 0.12 * ((c * 5) % 3)]) });   // VINE_702: קנה, עלי גפן ואשכולות של ממש
    // 1.1.0: the two tables of the Ulam (Mishnah Shekalim 6:4; Rambam Beit HaBechirah 3:16; Menachot 99b): marble (the bread on its way in)
    // and gold (on its way out), inside the Ulam by the Heichal entrance. Size (2 x 1 amot like the shulchan) and sides (marble north, gold south): MODEL CHOICES.
    // 1.9.1 (the user: "שלחנות האולם תגדיל קצת ותן להם מבט יותר ברור"): 2.4 x 1.2, 1.6 high (model choice), with a rim; on the marble
    // table the twelve loaves in two rows of six, as they come in (the size of the loaves - model choice)
    // ULAM_NEAR_503 (הערות יוני 12.2026, ב2 27): קרובים יותר לפתח ההיכל (רוחבו עשר) - z ±6.9 במקום ±8 (בחירת מודל)
    for (const [zz, mat] of [[-6.9, M2.marble], [6.9, M2.gold]]) {
      // VESSEL_KIT_702: רגליים חרוטות, שפה מכוירת ומסגרת מעוגלת סביב הלוח; המידות - כמו שהיו
      const P7 = [tm_vkTop(2.4, 0.14, 1.2).translate(0, 1.6, 0), tm_vkBox(2.4, 1.2, 0.05, [[0.004, 0], [0, 0.02], [0, 0.095], [0.016, 0.12], [0.062, 0.12], [0.08, 0.1], [0.08, 0]], { k: 3 }).translate(0, 1.739, 0)];
      for (const dx of [-1, 1]) for (const dz of [-0.45, 0.45]) P7.push(tm_vkLeg(1.6, 0.115).translate(dx, 0, dz));
      const m7 = new Mesh(mergeGeometries(P7), mat); m7.name = "ulamTable"; m7.position.set(4, F, zz); m7.castShadow = m7.receiveShadow = true; g.add(m7);
    }
    {
      // BREAD_205 (the user: "הלחם בשולחנות האולם צריך להיות נאמן למקור"): the loaves of the table inside (45-vessels.js tableGeo.bread:
      // two stacks of six, each loaf with its walls folded up and its horns), without the posts and the tubes, which belong to the
      // golden table inside; their base on the marble board (its top at F + 1.74). As in the First House plugin since 1.3.3.
      // How they lay on the marble table is not written: a model choice (said in the card).
      const BK = ctx2.shared.breadKit;
      if (BK) { const br = instMesh(g, BK.geo, BK.mat, [new Matrix4().makeTranslation(4, F + 1.74 - BK.top, -6.9)], true); br.name = "ulam-table-bread"; if (BK.geoB && ctx2.shared.breadShape) ctx2.shared.breadShape.shaped(br, BK.geo, BK.geoB); }   // SHOWBREAD_SHAPE_211
    }
    ctx2.labels.push({ text: "שלחן השיש — לחם הפנים בכניסתו", x: 4, y: F + 4.8, z: -8, size: 1.2 }, { text: "שלחן הזהב — ביציאתו", x: 4, y: F + 4.8, z: 8, size: 1.2 });
    // 1.1.0: the two pishpeshin (wickets) of the great gate (Middot 4:2; Rambam 4:6), one north and one south of it, on the east face of the
    // Heichal in the zone of the cells (Middot 4:3: the north-east cell has a door "to the pishpesh"). Size 3 x 6 and distance from the gate: MODEL CHOICES.
    // 1.9.1: each opening has a stone frame on the face; the northern wicket's door stands open into the wall, the southern one is shut
    // ("ושל דרום לא נכנס בו אדם מעולם", Middot 4:2)
    for (const sz of [-1, 1]) {
      const zz = sz * 19;
      H2.box(g, 0.3, 0.4, 3.8, M2.stoneLight, 1.8, F + 6, zz);
      for (const e of [-1, 1]) H2.box(g, 0.3, 6, 0.4, M2.stoneLight, 1.8, F, zz + e * 1.7);
      if (sz > 0) H2.box(g, 0.2, 6, 3, M2.cedar, 1.3, F, zz);   // the southern - shut. PISH_WALK_603 (יוני, 16.12.2026: ״פשפשים גם לר״י וגם לחכמים״): ההולך אינו עובר בו - ״שבדרום, לא נכנס בו אדם מעולם״ (מידות ד, ב); עד עכשיו היה walkDoor
      else {
        const hinge = new Group();
        hinge.userData.walkDoor = true;   // WALK_DOOR_480 (the plates of the locks ride on it too)
        hinge.position.set(1.3, F, zz - 1.38);
        hinge.rotation.y = -Math.PI / 2;                                        // swung in, flat against the north reveal
        g.add(hinge);
        H2.box(hinge, 0.2, 6, 3, M2.cedar, 0, 0, 1.5);
        ctx2.__pishDoorN = hinge;   // 1.9.2: the walk opens it
      }
    }
    { const lb = new Group(); g.add(lb); ctx2.layers.pishLblDoor = lb; }   // 1.9.2: off in the Ra'avad's reading (pishLock below)
    ctx2.labels.push({ text: "פשפש צפוני", x: 3.4, y: F + 7.6, z: -19, size: 1.2, layers: ["pishLblDoor"] }, { text: "פשפש דרומי — סגור יהיה", x: 3.4, y: F + 7.6, z: 19, size: 1.2 });   // 1.9.2: 1.7 out of the face
    // 1.8.1 (the user: "תן את ב׳ השיטות לפשפש גם מבפנים"): THE TWO WAYS from the northern pishpesh to the great gate (Middot 4:2), drawn as
    // dashed paths that show through the walls (they render on top), so they read from outside and from inside alike, switched by
    // ctx2.shared.pishpeshWay (the opinions table; the place "פשפשי ההיכל" shows the chosen one for 15 s): "rabbanan" - "נטל את המפתח ופתח את
    // הפשפש, ונכנס להתא, ומהתא להיכל" and through the hall to the inner doors of the great gate, then out to the outer ones; "yehuda" -
    // "בתוך עביו של כתל היה מהלך, עד שנמצא עומד בין שני השערים, ופתח את החיצונות מבפנים ואת הפנימיות מבחוץ" - inside the six amot of the
    // front wall (x -4.5..1.5), from the pishpesh to the space between the two pairs of doors. The cell's door to the hall and the line inside
    // the wall - model choices.
    {
      const root = new Group(), tk = new Group(), ry = new Group();
      root.visible = false;
      ry.visible = false;
      g.add(root); root.add(tk); root.add(ry);
      ctx2.layers.pishWay = root; ctx2.layers.pishWayTK = tk; ctx2.layers.pishWayRY = ry;
      const Y = F + 0.35;
      const path = (grp, pts, color) => {
        const mat = new MeshBasicMaterial({ color, transparent: true, opacity: 0.95, depthTest: false });
        for (let i = 0; i + 1 < pts.length; i++) {
          const [x0, z0] = pts[i], [x1, z1] = pts[i + 1], L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.floor(L / 1.2));
          for (let k = 0; k < n; k++) {
            const t0 = k / n, t1 = (k + 0.6) / n;
            const ax = x0 + (x1 - x0) * t0, az = z0 + (z1 - z0) * t0, bx = x0 + (x1 - x0) * t1, bz = z0 + (z1 - z0) * t1;
            const d = new Mesh(new BoxGeometry(Math.hypot(bx - ax, bz - az), 0.14, 0.32), mat);
            d.position.set((ax + bx) / 2, Y, (az + bz) / 2);
            d.rotation.y = -Math.atan2(bz - az, bx - ax);
            d.renderOrder = 12; d.userData.noPick = true;
            grp.add(d);
          }
        }
        const [xe, ze] = pts[pts.length - 1], [xp, zp] = pts[pts.length - 2];
        const tip = new Mesh(new ConeGeometry(0.55, 1.3, 10), mat);
        tip.rotation.z = -Math.PI / 2;
        const holder = new Group(); holder.add(tip); holder.position.set(xe, Y, ze); holder.rotation.y = -Math.atan2(ze - zp, xe - xp);
        tip.renderOrder = 12; grp.add(holder);
      };
      path(tk, [[3, -19], [-6.5, -19], [-6.5, -12.5], [-6.5, -3], [-5.2, 0], [2.8, 0]], 0x2fd3ff);
      path(ry, [[3, -19], [-1.5, -19], [-1.5, -5.5], [-1.5, 0]], 0xff4fd8);
      ctx2.labels.push(
        { text: "דרך חכמים: מן הפשפש לתא, מן התא להיכל, ולשער הגדול", x: -8, y: F + 4.5, z: -9, size: 1.1, layers: ["pishWay", "pishWayTK"] },
        { text: "דרך רבי יהודה: בתוך עובי הכותל, עד בין שני השערים", x: -1.5, y: F + 4.5, z: -11, size: 1.1, layers: ["pishWay", "pishWayRY"] }
      );
      // 1.9.2 (the user: "תעשה חור - אגב קבוע בקיר לכניסה"): the way's openings stay - R. Yehuda's passage in the front wall (pishTunnel),
      // or the Sages' door from the north-east cell to the heichal (NEDOOR)
      ctx2.shared.pishpeshWay = { mode: "rabbanan", set(m) { this.mode = m === "yehuda" ? "yehuda" : "rabbanan"; tk.visible = this.mode === "rabbanan"; ry.visible = this.mode === "yehuda"; root.visible = true;
        if (ctx2.shared.pishTunnel) ctx2.shared.pishTunnel(this.mode === "yehuda"); NEDOOR.set(this.mode === "rabbanan"); } };
      // 1.9.1 (the user: "הדגמה של הכניסה אפשרית?"): THE ENTRY - a glowing marker (the priest with the key) walks the chosen way over 9 s,
      // drawn over the walls, with the Mishnah's words for each stage (layers pishDemo0..2); ctx2.shared.pishpeshDemo(mode)
      {
        const WAYS = {
          rabbanan: [[3, -19], [-6.5, -19], [-6.5, -12.5], [-6.5, -3], [-5.2, 0], [2.8, 0]],
          yehuda: [[3, -19], [-1.5, -19], [-1.5, -5.5], [-1.5, 0]]
        };
        const CAPS = {
          rabbanan: ["״נטל את המפתח ופתח את הפשפש״", "״ונכנס להתא, ומהתא להיכל״", "״הגיע לשער הגדול, העביר את הנגר ואת הפותחות ופתחו״ (תמיד ג, ז)"],
          yehuda: ["״נטל את המפתח ופתח את הפשפש״", "רבי יהודה: ״בתוך עביו של כתל היה מהלך״", "״עד שנמצא עומד בין שני השערים, ופתח את החיצונות מבפנים ואת הפנימיות מבחוץ״"]
        };
        const mk = new Group();
        mk.visible = false;
        g.add(mk);
        // 1.9.1 (the user: "בפשפשים תעשה צללית ולא מה שעשית"): a SILHOUETTE, as the king's in the First Temple plugin - one translucent
        // robed figure, no face and no features, about 3.9 amot tall; drawn over the walls (R. Yehuda's way runs inside the wall)
        const silMat = new MeshBasicMaterial({ color: 0x2a1f45, transparent: true, opacity: 0.6, depthWrite: false, depthTest: false });
        const part = (geo, x, y, z, rz) => { const m = new Mesh(geo, silMat); m.position.set(x, y, z); if (rz) m.rotation.z = rz; m.renderOrder = 13; mk.add(m); return m; };
        part(new CylinderGeometry(0.36, 0.72, 3.05, 20), 0, 1.525, 0);                    // the robe, to the feet
        const sh = part(new SphereGeometry(0.46, 14, 8), 0, 3.0, 0); sh.scale.set(1, 0.44, 0.66);   // the shoulders
        const hd = part(new SphereGeometry(0.3, 14, 10), 0, 3.5, 0); hd.scale.set(0.97, 1.2, 1);    // the head
        for (const e of [-1, 1]) part(new CylinderGeometry(0.11, 0.13, 1.6, 8), e * 0.52, 2.2, 0, e * 0.12);   // the arms
        const capG = [new Group(), new Group(), new Group()];
        capG.forEach((c, i) => { c.visible = false; g.add(c); ctx2.layers["pishDemo" + i] = c; });
        const capLbl = { rabbanan: [], yehuda: [] };
        for (const mode of ["rabbanan", "yehuda"]) CAPS[mode].forEach((t, i) => { const l = { text: t, x: -2, y: F + 9.5, z: -12, size: 1.3, layers: ["pishDemo" + i, mode === "rabbanan" ? "pishWayTK" : "pishWayRY"] }; ctx2.labels.push(l); capLbl[mode].push(l); });
        const D = { t0: -1, mode: "rabbanan", seq: null, cut: false };
        // 1.9.2 (the user: "ההדגמה ממש תכניס אותי לתוך הפשפש ולא מלמעלה"; "למה נעצרים — נכנסים ממש"): THE ENTRY, WALKED at a man's eye
        // (DW): from the ulam to the northern pishpesh, the key and the wicket swung in, through the wall - the Sages: into the cell, and by
        // its door into the heichal (Middot 4:3 "ואחד להיכל"), to the great gate from inside, where the four doors are opened as the Tanna
        // Kamma; R. Yehuda: in the wall's thickness to between the two gates, where the doors are opened as he says, and in, into the heichal.
        // The chosen way only (the row's chip chooses and runs). No section any more (1.9.1 cut the model from above); the figure is not drawn -
        // the eye is the priest's.
        // 1.9.2 (the user: "תעשה את ג' השיטות ברירת מחדל הרמבם"; "ר גרשום כנראה שהוא ביאור מלאכת שלמה"): THE TWO KEYS (Tamid 3:6: "ושני
        // מפתחות, אחד יורד לאמת השחי ואחד פותח כיון"; 3:7: "נטל את המפתח ופתח את הפשפש") - where the hand went in, three readings, the row
        // "המפתח שיורד לאמת השחי" (ctx2.shared.pishLock), each in its own words (checked in the library):
        //  "rambam" (the default) - the Commentary on the Mishnah, Tamid 3:6 (book 575): "שני מנעולים, אחד בתחתית הפתח, כדי שלא יהיה נוח
        //     לפתוח, עד שיושיט אדם ידו מן המקום שהוא עומד שם ומושך אמת זרועו עד סוף האציל... והאחד פותח אותו כנגד ידו והוא עומד, ואין צריך
        //     להרים ידיו למעלה ולא להושיטם למטה": two locks on the door's outer face - low (the arm straight down) and at the hand;
        //  "ms" - Melechet Shlomo on Tamid 3:6 (book 1202): "והפתח הפתוח לאולם היה אצל הפתח חור עקום בעובי הכותל, ומכניס ידו עם המפתח בחור
        //     עד בית השחי, ופותח את המנעול מבפנים"; and Rabbenu Gershom (Tamid 30b, book 2101): "אותו שבפנים היה צריך להושיט זרועו עד בית
        //     השחי": a crooked hole south of the opening, the lock on the door's inner face;
        //  "raavad" - his gloss on Beit HaBechira 4:11 (book 5252): "והיה פתח קטן כעין חלון שמכניס זרועו בה, והוא נקרא פשפש, ופותח פתח התא
        //     המזרחי שהיה המנעול מבפנים": a small window by the door, the arm through it to the lock inside.
        // The places and forms of the hole, the window and the locks, and the arm (the great gate's form) - model choices. In the walk the
        // arm does it before the door swings in; inside the wall the hole and the arm are drawn over the stone (an X-ray).
        const PL = (() => {
          const doorG = ctx2.__pishDoorN;
          const plate = new MeshStandardMaterial({ color: 0x9a7a2a, roughness: 0.45, metalness: 0.75 });
          const holeM = new MeshBasicMaterial({ color: 0x120c06, transparent: true, opacity: 0.92 });
          const xrayM = new MeshBasicMaterial({ color: 0x2a1a0a, transparent: true, opacity: 0.55, depthTest: false, depthWrite: false });
          const xrayE = new LineBasicMaterial({ color: 0xffb21a, transparent: true, opacity: 0.95, depthTest: false });
          const grp = { rambam: new Group(), ms: new Group(), raavad: new Group() };
          for (const k of Object.keys(grp)) { grp[k].visible = k === "rambam"; g.add(grp[k]); }
          const onDoor = { rambam: new Group(), inner: new Group() };   // the plates ride on the door's hinge group
          if (doorG) { doorG.add(onDoor.rambam); doorG.add(onDoor.inner); }
          onDoor.inner.visible = false;
          const plateAt = (parent, lx, ly, lz) => {
            const b = new Mesh(new BoxGeometry(0.05, 0.5, 0.38), plate); b.position.set(lx, ly, lz); b.castShadow = true; parent.add(b);
            const kh = new Mesh(new BoxGeometry(0.02, 0.16, 0.06), holeM); kh.position.set(lx + Math.sign(lx) * 0.03, ly, lz); parent.add(kh);
          };
          // the door (shut): its outer face at local x +0.1 (world 1.4), its free edge at local z 3 (world -17.38)
          // KOHEN_ACTOR_211: a whole priest opens them, with an arm of a man's length - so the locks, the hole and the window stand where
          // he reaches: the Rambam's two on the door's outer face (the low one an arm's length under his shoulder, "ומושך אמת זרועו");
          // the lock of the other two readings - a box on the door's inner face by its free edge, its keyhole in its south side: the
          // hand comes to it from the south, out of the hole (Melechet Shlomo: in from the face and then bent north, as an arm bends at
          // its elbow) or through the window (the Ra'avad: aslant). Until 2.0.1 the hole was three amot long, for a hand without a man.
          const LKY = F + 2.42;                         // the height of the priest's shoulder
          plateAt(onDoor.rambam, 0.12, 1.35, 2.3);      // "בתחתית הפתח": reached with the arm straight down, standing (F + 1.35)
          plateAt(onDoor.rambam, 0.12, 1.95, 2.3);      // "כנגד ידו": at his elbow's height as he stands - "ואין צריך להרים ידיו למעלה ולא להושיטם למטה" (until 2.0.1: 2.35)
          { const bx = new Mesh(new BoxGeometry(0.26, 0.5, 0.3), plate); bx.position.set(-0.23, 2.42, 2.63); bx.castShadow = true; onDoor.inner.add(bx);   // inside: Melechet Shlomo's and the Ra'avad's lock
            const kh = new Mesh(new BoxGeometry(0.06, 0.16, 0.02), holeM); kh.position.set(-0.23, 2.42, 2.79); onDoor.inner.add(kh); }
          // Melechet Shlomo: the hole's mouth on the face south of the opening, in at x 0.6 and turned north to behind the door's free edge
          const MS_PATH = [[1.69, LKY, -16.8], [1.07, LKY, -16.8], [1.07, LKY, -17.24]];   // its end: the hand, a key's length south of the keyhole
          const RV_PATH = [[1.69, LKY, -16.72], [1.07, LKY, -17.24]];
          const mouth = (parent, z, w, h) => { const m = new Mesh(new BoxGeometry(0.06, h, w), holeM); m.position.set(1.7, LKY, z); parent.add(m); };
          mouth(grp.ms, -16.8, 0.6, 0.6);
          { const fr = new Mesh(new BoxGeometry(0.12, 1.25, 1.25), M2.stoneLight); fr.position.set(1.66, LKY, -16.6); grp.raavad.add(fr);
            mouth(grp.raavad, -16.6, 0.95, 0.95); }   // the Ra'avad's window, a stone frame round it (it joins the door's own frame)
          // the X-ray of the hole / the window (shown during the walk's keys only)
          const xr = { ms: new Group(), raavad: new Group() };
          const tube = (parent, a2, b2, w) => {
            const A = new Vector3(...a2), B = new Vector3(...b2), L = A.distanceTo(B), geo = new BoxGeometry(L, w, w);
            const m = new Mesh(geo, xrayM); m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new Vector3(1, 0, 0), B.clone().sub(A).normalize());
            m.renderOrder = 18; parent.add(m);
            const e = new LineSegments(new EdgesGeometry(geo), xrayE); e.position.copy(m.position); e.quaternion.copy(m.quaternion); e.renderOrder = 19; parent.add(e);
          };
          for (let i = 0; i + 1 < MS_PATH.length; i++) tube(xr.ms, MS_PATH[i], MS_PATH[i + 1], 0.6);
          tube(xr.raavad, RV_PATH[0], RV_PATH[1], 0.8);
          for (const k of ["ms", "raavad"]) {   // KOHEN_ACTOR_211: the lock behind the door, seen through it with the hole
            const lg = new BoxGeometry(0.26, 0.5, 0.3), lm = new Mesh(lg, xrayM);
            lm.position.set(1.07, LKY, -17.75); lm.renderOrder = 18; xr[k].add(lm);
            const le = new LineSegments(new EdgesGeometry(lg), xrayE);
            le.position.copy(lm.position); le.renderOrder = 19; xr[k].add(le);
          }
          for (const k of ["ms", "raavad"]) { xr[k].visible = false; grp[k].add(xr[k]); }
          // the labels - 1.7 out of the wall's face (a sprite seen aslant does not sink into the stone), and hidden during the walk (its
          // captions say it; layer pishLockLbl)
          const lblG = new Group();
          g.add(lblG);
          ctx2.layers.pishLockLbl = lblG;
          ctx2.labels.push(
            { text: "שני מנעולים מבחוץ (הרמב״ם)", x: 3.4, y: F + 4.4, z: -17.0, size: 0.8, layers: ["pishLockRB", "pishLockLbl"] },
            { text: "חור עקום בעובי הכותל (מלאכת שלמה)", x: 3.4, y: F + 4.4, z: -15.9, size: 0.8, layers: ["pishLockMS", "pishLockLbl"] },
            { text: "הפשפש — ״פתח קטן כעין חלון״ (הראב״ד)", x: 3.4, y: F + 4.4, z: -15.7, size: 0.8, layers: ["pishLockRV", "pishLockLbl"] },
            { text: "פתח התא — ״שהיה המנעול מבפנים״", x: 3.4, y: F + 7.6, z: -19, size: 1.1, layers: ["pishLockRV"] }
          );
          ctx2.layers.pishLockRB = grp.rambam; ctx2.layers.pishLockMS = grp.ms; ctx2.layers.pishLockRV = grp.raavad;
          // the arm: a sleeve in up to three pieces (it follows the crooked hole), the fist, and the key out of the fist
          const skin = new MeshStandardMaterial({ color: 0xc99d7c, roughness: 0.75, transparent: true }), linen = new MeshStandardMaterial({ color: 0xf1ede2, roughness: 0.92, transparent: true });
          const keyM = new MeshStandardMaterial({ color: 0xd9b24a, roughness: 0.3, metalness: 0.9, transparent: true });
          const arm = new Group(); arm.visible = false; g.add(arm);
          const segs = [0, 1, 2].map(() => { const m = new Mesh(new CylinderGeometry(0.13, 0.15, 1, 12), linen); m.castShadow = true; arm.add(m); return m; });
          const fist = new Mesh(new SphereGeometry(0.16, 14, 10), skin); fist.scale.set(1.1, 0.95, 1.05); arm.add(fist);
          const key = new Group(); arm.add(key);
          { const kk = 0.8 / 0.27; key.add(new Mesh(tm_keyG(0.27).scale(kk, kk, kk).rotateZ(Math.PI / 2).rotateX(Math.PI).translate(-0.18, 0, 0), keyM)); }   // KEY_702
          const allM = [skin, linen, keyM];
          const UP = new Vector3(0, 1, 0), X1 = new Vector3(1, 0, 0), va = new Vector3(), vb = new Vector3();
          const setSeg = (m, a2, b2) => {
            va.set(...a2); vb.set(...b2);
            const L = va.distanceTo(vb);
            if (!(L > 0.02)) { m.visible = false; return; }
            m.visible = true;
            m.position.copy(va).add(vb).multiplyScalar(0.5);
            m.scale.set(1, L, 1);
            m.quaternion.setFromUnitVectors(UP, vb.clone().sub(va).normalize());
          };
          // place the arm along a path [P_out (behind the hand's start, outside), ..., P_last (the lock)]: the hand at distance s along it,
          // the sleeve the LA before it; dir - where the key points (into the lock)
          const LA = 2.4;
          const along = (path, d) => {   // a point at distance d along the path (before its start: back along its first leg)
            if (d <= 0) { const a2 = new Vector3(...path[0]), b2 = new Vector3(...path[1]), u = a2.clone().sub(b2).normalize(); return a2.addScaledVector(u, -d).toArray(); }
            let acc = 0;
            for (let i = 0; i + 1 < path.length; i++) {
              const a2 = new Vector3(...path[i]), b2 = new Vector3(...path[i + 1]), L = a2.distanceTo(b2);
              if (d <= acc + L) return a2.lerp(b2, (d - acc) / L).toArray();
              acc += L;
            }
            return path[path.length - 1];
          };
          const lenOf = (path) => { let L = 0; for (let i = 0; i + 1 < path.length; i++) L += new Vector3(...path[i]).distanceTo(new Vector3(...path[i + 1])); return L; };
          const placeArm = (path, s2, dir, turn, alpha, xray) => {
            arm.visible = alpha > 0.01;
            if (!arm.visible) return;
            for (const m of allM) { m.opacity = alpha; m.depthTest = !xray; }
            arm.renderOrder = xray ? 20 : 0;
            arm.traverse((o) => { o.renderOrder = xray ? 20 : 0; });
            // the joints along the path between s2 - LA and s2
            const pts = [along(path, s2 - LA)];
            let acc = 0;
            for (let i = 0; i + 1 < path.length; i++) {
              acc += new Vector3(...path[i]).distanceTo(new Vector3(...path[i + 1]));
              if (acc > s2 - LA && acc < s2) pts.push(path[i + 1]);
            }
            const hand = along(path, s2);
            pts.push(hand);
            segs.forEach((m, i) => (i + 1 < pts.length ? setSeg(m, pts[i], pts[i + 1]) : (m.visible = false)));
            fist.position.set(...hand);
            key.position.set(...hand);
            key.quaternion.setFromUnitVectors(X1, new Vector3(...dir).normalize());
            key.rotateX(turn);
          };
          // the Rambam's two reaches: from the shoulder (standing at the door) straight to the hand; the hand stops a key's length (0.62) east of
          // the plate's face (x 1.445), so that the key's tip is in the lock
          const RB_LOW = { sh: [2.3, F + 3.05, -17.83], h0: [2.65, F + 1.35, -17.83], h1: [2.07, F + 1.35, -17.83] };
          const RB_HAND = { sh: [2.95, F + 2.85, -17.83], h0: [2.65, F + 2.35, -17.83], h1: [2.07, F + 2.35, -17.83] };
          const placeDirect = (sh, hand, dir, turn, alpha) => {
            arm.visible = alpha > 0.01;
            if (!arm.visible) return;
            for (const m of allM) { m.opacity = alpha; m.depthTest = true; }
            arm.traverse((o) => { o.renderOrder = 0; });
            setSeg(segs[0], sh, hand);
            segs[1].visible = segs[2].visible = false;
            fist.position.set(...hand);
            key.position.set(...hand);
            key.quaternion.setFromUnitVectors(X1, new Vector3(...dir).normalize());
            key.rotateX(turn);
          };
          const E = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : 0.5 - 0.5 * Math.cos(Math.PI * u));
          const seg01 = (t, a2, b2) => Math.min(1, Math.max(0, (t - a2) / (b2 - a2)));
          const W = {
            mode: "rambam",
            set(m) {
              this.mode = m === "ms" || m === "raavad" ? m : "rambam";
              for (const k of Object.keys(grp)) grp[k].visible = k === this.mode;
              onDoor.rambam.visible = this.mode === "rambam";
              onDoor.inner.visible = this.mode !== "rambam";
              if (ctx2.layers.pishLblDoor) ctx2.layers.pishLblDoor.visible = this.mode !== "raavad";
              return this.mode;
            },
            // the keys' phase of the walk, t in demo seconds from its start; LT its length
            LT: 4.6,
            pose(t) {
              const m = this.mode;
              if (xr.ms) xr.ms.visible = m === "ms" && t > 0.8 && t < this.LT;
              if (xr.raavad) xr.raavad.visible = m === "raavad" && t > 0.8 && t < this.LT;
              arm.visible = false;   // KOHEN_ACTOR_211: the whole priest does it (koh, below) - until 2.0.1 a sleeve and a fist alone
            },
            // KOHEN_ACTOR_211: THE PRIEST AT THE WICKET'S LOCKS at the walk's second t (until LT) - where he stands and what his right arm
            // does, for KOH.pose. The Rambam: before the door, his right shoulder against the two locks - the arm straight down to the
            // low one, the key in and turned, then a half step back and the lock at his hand. Melechet Shlomo / the Ra'avad: his face to
            // the wall, his shoulder coming to the hole's (the window's) mouth as the arm goes in "עד בית השחי", the key to the keyhole
            // behind the door; the arm inside the stone is drawn over it
            koh(t) {
              const m = this.mode, P = KOH.dims(), SX = P ? P.sx : 0.35, W2 = -Math.PI / 2;
              if (m === "rambam") {
                const RBZ = -18.08, low = t < 2.9, t0 = low ? 1.0 : 2.9, yy = F + (low ? 1.35 : 1.95);
                const appear = seg01(t, t0, t0 + 0.35), goIn = E(seg01(t, t0 + 0.35, t0 + 0.95)), turn = E(seg01(t, t0 + 0.95, t0 + 1.4)) * Math.PI / 2, out = E(seg01(t, t0 + 1.4, t0 + 1.8)), f = goIn - out;
                const hx = 1.445 + KOH.KEYL + 0.02 + 0.28 * (1 - f);
                return { x: 2.05 + 0.4 * E(seg01(t, 2.7, 3.1)), y: F, z: RBZ + SX, yaw: W2, base: "hold", key: t < t0 || t > t0 + 1.9 ? true : { dir: [-1, 0, 0], turn: turn * (1 - out) },
                  armR: t >= t0 ? { p: [hx, yy + (low ? 0.06 : 0) * (1 - f), RBZ], w: Math.min(appear, 1 - seg01(t, t0 + 1.7, t0 + 1.9)) } : null };
              }
              const path = m === "ms" ? MS_PATH : RV_PATH, L = lenOf(path);
              const appear = seg01(t, 1.0, 1.35), goIn = E(seg01(t, 1.35, 2.75)), turn = E(seg01(t, 2.75, 3.25)) * Math.PI / 2, out = E(seg01(t, 3.25, 4.3)), p = goIn - out;
              const hand = along(path, Math.max(0.001, p * L)), kn = E(seg01(p, 0.5, 0.85));
              return { x: 1.94 + 0.7 * (1 - p), y: F, z: path[0][2] + SX, yaw: W2, base: "hold", xray: p > 0.04,
                key: t < 1.0 || t > 4.5 ? true : { dir: [-(1 - kn), 0, -kn], turn: turn * (1 - out) },
                armR: t >= 1.0 ? { p: hand, w: Math.min(appear, 1 - seg01(t, 4.3, 4.55)), pole: m === "ms" ? [1, -0.15, 0] : null } : null };
            },
            hide() { arm.visible = false; if (xr.ms) xr.ms.visible = false; if (xr.raavad) xr.raavad.visible = false; lblG.visible = true; },
            walking() { lblG.visible = false; }
          };
          return W;
        })();
        ctx2.shared.pishLock = PL;
        const YW = F + 3.2, LT = PL.LT, PW_END = 10.6 + LT - 0.8;   // the old walk, from its door-opening on, after the keys
        const shiftK = (keys, dt) => keys.map(([t, e2, l2]) => [t + dt, e2, l2]);
        // KOHEN_ACTOR_211: from the north-east - his right side, the arm and the locks (from the south his own body hid them)
        const LOCK_CAM = {
          rambam: [[5.0, YW - 0.2, -21.6], [1.7, F + 1.95, -18.0]],
          ms: [[4.5, F + 4.5, -20.8], [1.3, F + 2.3, -17.2]],   // a little above the eye: the hole's bend is seen from over it
          raavad: [[4.5, F + 4.3, -20.6], [1.3, F + 2.3, -17.1]]
        };
        const LOCK_CAP = {
          rambam: [[0.9, "הרמב״ם: ״אחד בתחתית הפתח... ומושך אמת זרועו עד סוף האציל״"], [2.9, "״והאחד פותח אותו כנגד ידו והוא עומד״"]],
          ms: [[0.9, "מלאכת שלמה: ״חור עקום בעובי הכותל, ומכניס ידו עם המפתח בחור עד בית השחי, ופותח את המנעול מבפנים״"]],
          raavad: [[0.9, "הראב״ד: ״פתח קטן כעין חלון שמכניס זרועו בה... ופותח פתח התא... שהיה המנעול מבפנים״"]]
        };
        const PWALK0 = {
          rabbanan: [
            [0.0, [10, YW, -15.5], [1.6, F + 3, -19]],
            [1.0, [6.8, YW, -18.6], [1.6, F + 2.8, -19]],
            [2.6, [6.8, YW, -18.6], [1.6, F + 2.8, -19]],
            [3.0, [3.0, YW, -19], [-3.5, F + 3, -19]],
            // PISH_EYE_G12 (the user, 24.11.2026: "הכהן עדיין נעלם בשיטת חכמים"): the eye stood in the hole of the front wall (3 wide, z -20.5..-17.5) and looked on
            // at the priest turning south in the cell (x -6.5) - the hole's south jamb stood between them, and for two seconds only a wall was seen.
            // PISH_CELL_702 (סריקה, D-012): העין עברה מעל ראשו, אמה וחצי ממנו, והמצנפת ושערו מילאו את פינת התמונה. עכשיו היא מלווה אותו בפשפש, ומשם - חיתוך אל תוך התא: מצדו המערבי רואים אותו נכנס,
            // פונה ויוצא בפתח שאל ההיכל, והיא הולכת אחריו
            [3.25, [1.9, YW, -19], [-4.2, F + 2.9, -18.9]], [3.3, [1.9, YW, -19], [-4.2, F + 2.9, -18.9]],
            [3.35, [-12.2, F + 3.7, -20.3], [-5.2, F + 2.2, -18.9]], [3.4, [-12.2, F + 3.7, -20.3], [-5.2, F + 2.2, -18.9]],
            [4.4, [-11.8, F + 3.7, -20.2], [-6.3, F + 2.2, -17.9]],
            [5.1, [-8.6, F + 3.6, -20.1], [-6.5, F + 2.6, -15.4]],
            [5.8, [-6.5, YW, -18.4], [-6.5, F + 3, -9]],        // (WALK_SOFT_204: the eye's line as it was - the door stands right by the wall he comes through; the turn itself is slow, by angle)
            [7.8, [-6.5, YW, -12.2], [-6.5, F + 3, -3]],
            [8.3, [-6.5, YW, -9.7], [-8.6, F + 3.2, -1.5]],     // WALK_SOFT_204: out of the door in its middle (the curve cut its jamb)
            [9.2, [-8.5, YW, -4.5], [-5.0, F + 3.0, -1.0]],     // KOHEN_ACTOR_211: the eye stays with the priest on his way to the gate (it looked into the house)
            [10.6, [-13, YW, 0.8], [-4.5, F + 3.0, -0.3]]     // WALK_END_211: 10.6 - with the shift below it IS PW_END (written PW_END it came 3.8 s late: the eye was still on its way while the key turned and the bar was lifted, and the gate's close keys were passed over)
          ],
          yehuda: [
            [0.0, [10, YW, -15.5], [1.6, F + 3, -19]],
            [1.0, [6.8, YW, -18.6], [1.6, F + 2.8, -19]],
            [2.6, [6.8, YW, -18.6], [1.6, F + 2.8, -19]],
            [3.8, [0.2, YW, -19], [-1.5, F + 3, -14]],
            [4.6, [-1.5, YW, -18.6], [-1.5, F + 3, -10]],
            [5.2, [-1.5, YW, -16.4], [-1.5, F + 3, -8]],        // WALK_SOFT_204: on the middle line of the way in the wall (the curve leaned to its side)
            [7.6, [-1.5, YW, -7.5], [-1.5, F + 3, 0]],
            [9.0, [-2.6, YW, -1.2], [0.6, F + 2.9, -0.5]],      // KOHEN_ACTOR_211: toward the priest at the outer doors
            [10.6, [-3.4, YW, 1.0], [1.0, F + 3.0, -0.3]]      // WALK_END_211
          ]
        };
        // OTEM_501: the Sages' way in R. Shemaya's reading - out of the cell's door he goes west to the foot of the heichal's steps and up
        // them to the inner doors' lock ("ומורדות בהיכל לירד בהן מהמפתן", R. Shemaya on Middot 4:6): PW_OD seconds more; the eye beside
        // him, then behind him as he goes up (model choices)
        const PW_OD = 3.8;
        const PWALK_OT = [
          [8.3, [-6.5, YW, -9.7], [-10, F + 3, -4]],
          [9.6, [-7.5, YW, -7.0], [-11, F + 3, -2]],
          [11.2, [-15, F + 5, 3.5], [-8.5, F + 4.5, -0.5]],
          [13.0, [-15, F + 6, 2.0], [-6.5, F + 7, -0.5]],
          [14.4, [-15, F + 7.0, 1.0], [-4.8, F + 8.4, -0.3]]
        ];
        // R. Yehuda's: the way in the wall rises (__tunRise) - his walk from the turn into it (LT + 2.7) to its end (LT + 6.8) PWY_OD
        // seconds longer, and the eye on the way's steps as he is (3.2 over them)
        const PWY_OD = 1.6, PWY_A = LT + 2.7, PWY_L = 4.1;
        const pwY = () => OTK.on && D.mode === "yehuda";
        const pwOt = () => OTK.on && D.mode !== "yehuda";
        const pwEnd = () => PW_END + (pwOt() ? PW_OD : pwY() ? PWY_OD : 0);
        const pwStretch = (t) => t + PWY_OD * Math.min(1, Math.max(0, (t - PWY_A) / PWY_L));   // (a time on the walk's absolute clock)
        const pwRise = (x, z) => { const tr = ctx2.shared.__tunRise; return Math.max(otemRise(x, z), tr ? tr(x, z) : 0); };
        // PISH_CELL_702: העין שבתוך התא - חצי אמה לפחות מתחת לתקרתו (בשיטת הגבהים הנמוכה התא של הפשפש נמוך ממנה)
        const underCeil = (K) => K.map((q) => { if (!(q[0] >= 3.35 && q[0] <= 5.1)) return q; const e = q[1], sh = ctx2.shared.sightHit, b = F + 1.6, h = typeof sh === "function" ? sh([e[0], b, e[2]], [e[0], b + 5, e[2]]) : null; return h == null ? q : [q[0], [e[0], Math.min(e[1], b + h - 0.5), e[2]], q[2]]; });
        const pwKeys = () => {
          if (pwOt()) return underCeil(PWALK0.rabbanan.filter((q) => q[0] <= 7.8)).concat(PWALK_OT);
          if (!pwY()) return D.mode === "yehuda" ? PWALK0.yehuda : underCeil(PWALK0.rabbanan);
          const sh = LT - 0.8;   // the keys' own seconds -> the walk's (shiftK below)
          return PWALK0.yehuda.map(([t, e2, l2]) => [pwStretch(t + sh) - sh, [e2[0], e2[1] + pwRise(e2[0], e2[2]), e2[2]], [l2[0], l2[1] + pwRise(l2[0], l2[2]), l2[2]]]);
        };
        const PCAP = {
          rabbanan: [[0, "״נטל את המפתח ופתח את הפשפש, ונכנס להתא, ומהתא להיכל״ (מידות ד, ב)"],
                     [4.4, "בקרן מזרחית צפונית: ״אחד לתא מן הימין, ואחד לתא שעל גביו, ואחד למסבה, ואחד לפשפש, ואחד להיכל״ (מידות ד, ג)"]],
          yehuda: [[0, "״נטל את המפתח ופתח את הפשפש״ (מידות ד, ב)"],
                   [3.8, "רבי יהודה: ״בתוך עביו של כתל היה מהלך, עד שנמצא עומד בין שני השערים״ (מידות ד, ב)"]]
        };
        const doorN = () => ctx2.__pishDoorN;
        // KOHEN_ACTOR_211: THE PRIEST'S OWN WAY after the locks (the walk's written seconds): to the door, a push as it swings in, and on
        // AHEAD OF THE EYE - the Sages: through the wall into the cell, by its door into the heichal, to the inner doors' lock; R. Yehuda:
        // in the wall's thickness, out into the doorway between the two gates, to the outer doors' lock. There the great gate's own
        // demonstration takes him over (kohGate). Until 2.0.1 no one was drawn: the eye was the priest's
        const KWAY = {
          rabbanan: [[LT + 1.5, 2.0, -19], [LT + 2.4, -2.0, -19], [LT + 3.0, -5.0, -19.1], [LT + 3.4, -6.5, -18.6], [LT + 4.0, -6.5, -16.0], [LT + 5.0, -6.5, -13.0], [LT + 7.0, -6.5, -7.5],
                     [LT + 7.5, -6.8, -5.6], [LT + 8.4, -6.6, -2.6], [LT + 9.2, -5.6, -1.05]],
          yehuda: [[LT + 1.5, 2.0, -19], [LT + 2.3, -1.0, -19], [LT + 2.7, -1.5, -18.2], [LT + 3.8, -1.5, -14.6], [LT + 4.4, -1.5, -12.6], [LT + 6.8, -1.5, -4.2], [LT + 7.6, -0.9, -2.0],
                   [LT + 8.2, -0.1, -1.05]]
        };
        const KWAY_OT = [[LT + 1.5, 2.0, -19], [LT + 2.4, -2.0, -19], [LT + 3.0, -5.0, -19.1], [LT + 3.4, -6.5, -18.6], [LT + 4.0, -6.5, -16.0], [LT + 5.0, -6.5, -13.0], [LT + 7.0, -6.5, -7.5],
                         [LT + 8.8, -11.0, -5.8], [LT + 10.4, -11.0, -1.05], [LT + 13.0, -5.6, -1.05]];   // OTEM_501
        const kE = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : 0.5 - 0.5 * Math.cos(Math.PI * u)), k01 = (t, a2, b2) => Math.min(1, Math.max(0, (t - a2) / (b2 - a2)));
        const kline = (pts, t) => {
          if (t <= pts[0][0]) return [pts[0][1], pts[0][2]];
          for (let i = 0; i + 1 < pts.length; i++) if (t <= pts[i + 1][0]) { const u = (t - pts[i][0]) / Math.max(1e-6, pts[i + 1][0] - pts[i][0]); return [pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u, pts[i][2] + (pts[i + 1][2] - pts[i][2]) * u]; }
          const Lp = pts[pts.length - 1];
          return [Lp[1], Lp[2]];
        };
        const kvw = new Vector3();
        const kohWicket = (t) => {
          if (t <= LT) { KOH.pose(PL.koh(t)); return; }
          const way = pwOt() ? KWAY_OT : pwY() ? KWAY.yehuda.map(([t, x, z]) => [pwStretch(t), x, z]) : KWAY[D.mode], end = way[way.length - 1], o = { y: F, base: "hold", key: true };
          if (t < LT + 1.5) {
            const s0 = PL.koh(LT), u = kE(k01(t, LT, LT + 0.55)), v = k01(t, LT + 0.55, LT + 1.5), d = doorN();
            o.x = s0.x + (2.45 - s0.x) * u - 0.45 * v;
            o.z = s0.z + (-19 - s0.z) * u;
            o.yaw = -Math.PI / 2;
            if (d) { d.updateWorldMatrix(true, false); o.armR = { p: d.localToWorld(kvw.set(0.14, 2.3, 2.2)).toArray(), w: Math.min(k01(t, LT + 0.45, LT + 0.75), 1 - k01(t, LT + 1.15, LT + 1.45)) }; }
          } else {
            const p = kline(way, t);
            o.x = p[0];
            o.z = p[1];
            if (OTK.on) o.y = F + pwRise(o.x, o.z);   // OTEM_501: up the heichal's steps (the Sages), up the way in the wall (R. Yehuda)
            if (t >= end[0] - 0.05) o.yaw = Math.PI / 2;   // at the lock: his face to the doors
          }
          KOH.pose(o);
        };
        ctx2.shared.pishpeshDemo = (mode) => {
          D.lastMode = mode;   // PISH_RESTART_503
          // SCAN2_S4 (the final scan, item 1: a chip of "המפתח שיורד לאמת השחי" / "הדרך מן הפשפש לשער הגדול" on the running demonstration's
          // card left the camera walking alone, without the priest, until the great gate): a run that goes on is stopped HERE, before the
          // new one is set - until now DW.run below stopped the old walk, and its end (pishpeshStop(true)) came after D.t0 of the new run
          // was set: D.t0 = -1 (the priest gone, the doors back open) while the new walk went on. Now the whole demonstration from its
          // start, the priest and the eye together (and the old run's sounds, timed ahead, silenced)
          if (D.t0 >= 0 || DW.on) ctx2.shared.pishpeshStop();
          const W = ctx2.shared.pishpeshWay;
          if (W) W.set(mode || W.mode);
          D.mode = W ? W.mode : "rabbanan";
          mk.visible = false;
          capG.forEach((c) => (c.visible = false));
          root.visible = false;
          const G = ctx2.shared.greatGate, gk = D.mode === "yehuda" ? "yehuda" : "tk";
          if (G) { G.stop(); G.set(gk); G.prep(false); D.gateShut = true; G.walkHold = true; }   // PISH_SHUT_501: walkHold (30-courts.js)   // the four doors shut before he comes (1.9.3: gateShut - put back if the walk is stopped before their turn)
          if (doorN()) doorN().rotation.y = 0;
          const PWE = pwEnd();   // OTEM_501
          const tail = G ? G.walkKeys(gk).slice(1).map(([t, e2, l2]) => [t + PWE, e2, l2]) : [];
          const tcap = G ? G.walkCaps(gk).map(([t, txt]) => [t + PWE, txt]) : [];
          // 1.9.2: first the keys, in the reading chosen in the row "המפתח שיורד לאמת השחי" (PL), then the old walk from the door on
          const lm = PL.mode, lc = LOCK_CAM[lm];
          PL.walking();
          const keys = [PWALK0[D.mode][0], [1.0, lc[0], lc[1]], [LT - 0.2, lc[0], lc[1]]].concat(shiftK(pwKeys().slice(1), LT - 0.8));
          const caps = [[0, "״ושני מפתחות, אחד יורד לאמת השחי ואחד פותח כיון״ (תמיד ג, ו)"]].concat(LOCK_CAP[lm], shiftK(PCAP[D.mode].map(([t, x]) => [t, x, null]), LT - 0.8).map(([t, x]) => [t, x]));
          D.t0 = performance.now() + DW.LEAD * SLOW * 1000;
          if (G && G.sfx) {
            const at = (t) => (DW.LEAD + t) * SLOW;
            if (lm === "rambam") { G.sfx.click(at(2.15)); G.sfx.click(at(4.05)); } else G.sfx.click(at(2.95));
          }
          D.sndT = null;   // SOUNDS_300 (item 10): the wicket's own sound, on the walk's clock (the animation below) - before it the gate's scrape, timed here at LT + 0.25
          DW.run(keys.concat(tail), caps.concat(tcap), () => ctx2.shared.pishpeshStop(true),
            [[PWE, () => { D.gateShut = false; if (G) { G.walkHold = false; D.gateRun = true; G.demo(gk, false); } }]], { soft: true, from: LT + 0.4, count: keys.length });   // WALK_SOFT_204: the walk's own legs; the gate's views after them as written
        };
        ctx2.shared.pishpeshDemoBoth = () => ctx2.shared.pishpeshDemo();   // (1.9.1's name: the chosen way now)
        DEMO_STOPS.push({ id: "hei-pish-demo", running: () => D.t0 >= 0, stop: () => ctx2.shared.pishpeshStop(),
          // DEMO_PAUSE_207: the keys' and the bar's sounds wait (the gate's audio context); its clock is the walk's (DW.now stands), or its own
          pause: () => { if (D.t0 < 0 || D.pausedAt != null) return; D.pausedAt = performance.now(); const G = ctx2.shared.greatGate; if (G && G.sfx && G.sfx.suspend) G.sfx.suspend(); },
          resume: () => { if (D.pausedAt == null) return; if (!DW.on) D.t0 += performance.now() - D.pausedAt; D.pausedAt = null; const G = ctx2.shared.greatGate; if (G && G.sfx && G.sfx.resume) G.sfx.resume(); },
          paused: () => D.pausedAt != null,
          // PISH_RESTART_503 (הסריקה 12.2026, ב2 53: ״׳מההתחלה׳ לא עובד בהכניסה בפשפש״): עד עכשיו רץ רק ״מההתחלה״ של ההליכה - המבט חזר
          // והכהן, הדלתות והכתוביות לא; עכשיו ההדגמה כולה, מתחילתה (pishpeshDemo עוצר את הריצה שנמשכת)
          restart: () => { ctx2.shared.pishpeshDemo(D.lastMode); } });
        ctx2.shared.pishpeshStop = (fromWalk) => {
          D.seq = null; D.t0 = -1; D.pausedAt = null; mk.visible = false; capG.forEach((c) => (c.visible = false));   // DEMO_PAUSE_207: D.pausedAt
          kohSteps(-1);   // SOUNDS_300 (item 10)
          PL.hide();
          if (doorN()) doorN().rotation.y = -Math.PI / 2;
          // 1.9.3 (the full scan: a demonstration stopped before the doors' turn left the great gate shut and barred - the walk shuts the
          // four doors at its start): the gate back as it stands, unless its own demonstration runs (it stops itself)
          // (D.gateShut: the walk shut the doors and their own turn has not begun - a stop of the walk itself comes here as its end,
          // fromWalk, so the flag and not fromWalk tells it from the walk's own end)
          const G = ctx2.shared.greatGate;
          // SFX_STOP_205 b (the user, 12.11.2026: "אחרי הדגמה של הפשפש שלא הסתיימה (עצרתי בכח) הקול של הדלתות נשאר"): the walk hands on to the
          // great gate's own demonstration (D.gateRun); the walk's pill stopped only the walk - the doors went on opening, with their
          // sounds, timed ahead. A stop of the walk now stops the doors it started, and every sound still to come
          if (!fromWalk) { if (D.gateRun && G && G.t0 >= 0) G.stop(); if (G && G.sfx) G.sfx.stop(); }
          D.gateRun = false;
          if (G) G.walkHold = false;   // PISH_SHUT_501
          if (D.gateShut) { D.gateShut = false; if (G && !(G.t0 >= 0)) G.stop(); }
          if (!(G && G.t0 >= 0)) KOH.hide();   // KOHEN_ACTOR_211
          if (!fromWalk) DW.stop();
        };
        {
          const MB = Array.isArray(ctx2.shared.modelButtons) ? ctx2.shared.modelButtons : (ctx2.shared.modelButtons = []);
          const anc = [2.8, F + 9.6, -19];
          MB.push({
            id: "hei-pish-demo", label: "הדגמה: הכניסה בפשפש", labelOn: "עצור את ההדגמה", maxDist: 80,   // 1.9.2: near it and seen only
            title: "הכהן נוטל את המפתח ופותח את הפשפש (מידות ד, ב) — בהליכה, בגובה העיניים, בדרך שנבחרה בתפריט, תחת ״שיטות ומחלוקות״: לחכמים — לתא, ומן התא להיכל; לרבי יהודה — בתוך עובי הכותל, עד בין שני השערים. בסוף נפתחות ארבע הדלתות של השער הגדול.",
            anchor: () => {
              const p = ctx2.camera && ctx2.camera.position;
              return p && p.x > -10 && p.x < 60 && Math.abs(p.z) < 52 && p.y < F + 60 ? anc : null;
            },
            get: () => D.t0 >= 0,
            set: (on) => { if (on) ctx2.shared.pishpeshDemo(); else ctx2.shared.pishpeshStop(); }
          });
        }
        const DUR = 9000;
        const placeAt = (u) => {
          const pts = WAYS[D.mode];
          const L = [];
          let tot = 0;
          for (let i = 0; i + 1 < pts.length; i++) { const d = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); L.push(d); tot += d; }
          let rem = Math.min(1, Math.max(0, u)) * tot, k = 0;
          while (k < L.length - 1 && rem > L[k]) { rem -= L[k]; k++; }
          const f = L[k] ? Math.min(1, rem / L[k]) : 1;
          mk.position.set(pts[k][0] + (pts[k + 1][0] - pts[k][0]) * f, F + 0.05, pts[k][1] + (pts[k + 1][1] - pts[k][1]) * f);
          mk.rotation.y = -Math.atan2(pts[k + 1][1] - pts[k][1], pts[k + 1][0] - pts[k][0]);
          const stage = u < 0.12 ? 0 : u < 0.7 ? 1 : 2;
          capG.forEach((c, i) => (c.visible = i === stage));
        };
        ctx2.shared.pishpeshPose = (mode, u) => { const W = ctx2.shared.pishpeshWay; if (W) W.set(mode); D.mode = W ? W.mode : "rabbanan"; D.t0 = -1; mk.visible = true; if (ctx2.shared.pishTunnel) ctx2.shared.pishTunnel(D.mode === "yehuda"); placeAt(u); };   // a still frame
        ctx2.animated.push(() => {
          if (D.t0 < 0) return;
          const t = DW.on ? DW.now() : ((D.pausedAt != null ? D.pausedAt : performance.now()) - D.t0) / 1000 / SLOW;   // DEMO_PAUSE_207
          void 0;   // from the walk's own start (after its lead-in), in demo seconds (WALK_SOFT_204: the walk's written second - a turn given more time holds this clock too)
          const d = doorN();
          if (d) { const u = Math.min(1, Math.max(0, (t - (LT + 0.2)) / 1.4)); d.rotation.y = -Math.PI / 2 * (0.5 - 0.5 * Math.cos(Math.PI * u)); }
          PL.pose(t);   // 1.9.2: the hand and the keys
          { const G0 = ctx2.shared.greatGate; if (!(G0 && G0.t0 >= 0)) kohWicket(t); }   // KOHEN_ACTOR_211 (from the great gate's own start: kohGate)
          // SOUNDS_300 (the user's item 10, 18.11.2026): the wicket on its pivot as it swings in (LT + 0.2, the door above), once a run on
          // the walk's clock (it stands while paused: the resume brings no second sound), and his soft barefoot steps while he walks - to
          // the great gate and on, as long as this demonstration runs (kohSteps)
          try {
            const t0 = D.sndT, SH = ctx2.shared;
            D.sndT = t;
            if (t0 != null && t > t0 && t - t0 < 1 && t0 < LT + 0.2 && t >= LT + 0.2 && typeof SH.sfx === "function") SH.sfx("wicket");
          } catch (_) {}
          kohSteps(D.pausedAt != null || walkPaused() ? 0 : 1);
        });
      }
      ctx2.shared.features = ctx2.shared.features || {};
      ctx2.shared.features.pishWay = { key: "pishWay", isOn: () => root.visible, on: () => { root.visible = true; }, off: () => { root.visible = false; } };
    }
    // ===== MESIBAH_303 (the user, 18.11.2026 - the plan he took): THE DEMONSTRATION "הכהן יורד לבית הטבילה" - Tamid 1:1 (book 88,
    // line 2), walked: the priest rises by his bed in Beit HaMoked, goes into the north-west chamber and down the winding stair round
    // its pillar (the Mefaresh, 2105, line 17: "עמוד של בנין שעולין ויורדין בו ע"י גלגול"), along the tunnel between the lamps, past the
    // toilet's open door ("פתוח, יודע שאין שם אדם") and the fire, into the bath: down the steps, immersed, up; dried with the towel,
    // warmed before the fire; and back up, to his brothers asleep in the hall. The eye at a man's height, in cuts (its own clock and
    // its own captions, as the walk's - DW - draws them; the time written in demo seconds, run at SLOW). He is in his own clothes:
    // "ובגדי קדש לא היו ישנים בהן... ומתכסין בכסות עצמן" (the same Mishnah) - the Levites' look of the morning's service (55-tamid.js:
    // a plain robe, a cap, no belt). The ways, the times and the figures' forms - model choices. The underground: 30-courts.js
    // MESIBAH_303 (ctx2.shared.tevilaWay).
    await tm_yield();   // LOAD_SLICE_R10
    {
      const MS = () => ctx2.shared.tevilaWay;
      const HP = Math.PI / 2;
      const RW = 1.05;                                   // the stair's walking line, from the pillar's axis
      const cl = (v, a, b) => Math.max(a, Math.min(b, v));
      const sm = (u) => { u = cl(u, 0, 1); return u * u * (3 - 2 * u); };
      const lerp3 = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
      // a broken line of [x, y, z], walked by its length in the plan
      const poly = (pts) => {
        const L = [0];
        for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2]));
        const seg = (s) => { s = cl(s, 0, L[L.length - 1]); let i = 0; while (i < L.length - 2 && s > L[i + 1]) i++; return [i, s]; };
        return { len: L[L.length - 1],
          at(s) { const [i, q] = seg(s); return lerp3(pts[i], pts[i + 1], (q - L[i]) / Math.max(1e-6, L[i + 1] - L[i])); },
          yaw(s) { const [i] = seg(s); return Math.atan2(pts[i + 1][0] - pts[i][0], pts[i + 1][2] - pts[i][2]); } };
      };
      // on the stair: theta in degrees (0 - south, 90 - east; going down it decreases), its height by the step under him
      const sp = (th) => { const M = MS(), r = th * Math.PI / 180; return [M.MX + RW * Math.sin(r), M.FL - M.RISE * (-th / 30) - 0.25, M.MZ + RW * Math.cos(r)]; };
      // in the pool: the five steps down westward and the floor (30-courts.js: POOL, RP)
      const spYaw = (th) => { const r = th * Math.PI / 180; return Math.atan2(-Math.cos(r), Math.sin(r)); };
      const poolY = (x) => { const M = MS(); return M.YF - M.RP * cl((M.POOL.x1 - x) / 0.5 + 0.5, 0, 6); };
      let built = null;
      const build = () => {
        if (built) return built;
        const M = MS();
        if (!M) return null;
        const F0 = M.FL;
        // the hall: his place and his brothers asleep (Tamid 1:1 "ומתכסין בכסות עצמן"; their garments folded under their heads)
        const sleepG = new Group();
        sleepG.name = "tevilaSleepers";
        sleepG.visible = false;
        g.add(sleepG);
        // SLEEPER_702: אנשים ישנים ממש, על צדם (shared/frag/sleeper-kit.js)
        const KKs = ctx2.shared.priestKit;
        [[-15.4, F0, -72.6, HP], [-20.6, F0, -61.3, -HP], [-12.4, F0, -67.5, Math.PI], [-31.6, F0 + 1, -67.5, 0], [-4.4, F0 + 1, -67.5, 0], [-28.6, F0, -65.9, HP]].forEach(([x, y, z, yaw], i) => {
          const s = tm_sleeper(KKs, { seed: i + 3, cover: i, old: i === 3 || i === 4, fold: i !== 3 && i !== 4 });
          if (i === 3 || i === 4) s.scale.setScalar(0.85);
          s.position.set(x, y, z);
          s.rotation.y = yaw;
          sleepG.add(s);
        });
        {   // his own place, empty: his cover thrown back, his garments folded at its head
          const s = new Group(), bed = new MeshStandardMaterial({ color: 0xc2b69c, map: tm_stripeTex(3), roughness: 0.97 }), cvM = new MeshStandardMaterial({ color: 0x7a6a52, map: tm_stripeTex(1), roughness: 0.96 });
          tm_put(s, tm_pillowG(1.12, 0.17, 3.1, 3), bed, 0, 0, 0.1); tm_put(s, tm_pillowG(0.86, 0.2, 0.52, 7), bed, 0, 0.13, 1.36);
          tm_put(s, tm_foldG(1.2, 0.26, 0.9, 3, 11), cvM, 0.06, 0.13, -0.95, 0.1);   // (הכסות מקופלת לאחור)
          const w8 = KKs.white || ((g) => g); tm_put(s, w8(tm_foldG(0.72, 0.2, 0.5, 4, 5)), KKs.mRobe, 0, 0, 2.06);
          s.position.set(-28.0, F0, -67.5);
          s.rotation.y = HP;
          sleepG.add(s);
        }
        // the caption, as the walk's (DW)
        const cap = document.createElement("div");
        cap.id = "tm-mes-cap";
        cap.setAttribute("dir", "rtl");
        Object.assign(cap.style, { position: "fixed", left: "50%", bottom: "64px", transform: "translateX(-50%)", maxWidth: "min(760px, 74vw)",
          background: "rgba(var(--tm-ui-rgb, 42,32,22), 0.8)", color: "#f4ead0", font: "17px/1.55 var(--font-main, inherit)", padding: "8px 18px",
          borderRadius: "10px", zIndex: "40", pointerEvents: "none", textAlign: "center", userSelect: "none", boxShadow: "0 2px 10px rgba(0,0,0,0.35)", display: "none" });
        document.body.appendChild(cap);
        // ---- his ways (the screen's seconds; a cut may jump him on - "a jump is no step", KOH)
        const A = poly([[-27.4, F0, -68.7], [-25.6, F0, -69.1], [-25.0, F0, -69.8], [-25.4, F0, -70.6], [-26.8, F0, -71.05], [-27.8, F0, -71.25], sp(-15)]);
        // TEVILA_SEEN_702 (M-023, הסריקה הכללית): מאז שחדרי העזרה מוצגים מוזזים (WARP_487) הכהן, שזז עם ״בית המוקד״ 2.5 צפונה, הלך תשע אמות בתוך
        // הסלע שמצפון למחילה (המחילה עצמה חוצה את גבול הבית ואינה זזה עמו) - ובתמונה כשש שניות של מחילה ריקה. הדרך כתובה עכשיו כך שהוא נראה
        // באמצע המחילה: ‎-55.5 כאן הוא ‎-58 בתמונה, עד קצה הבית (x ‎-34.5)
        const B = poly([sp(-1335), [-27.6, M.YF, -72.4], [M.MX, M.YF, -71.0], [M.MX, M.YF, -56.1], [M.MX - 0.6, M.YF, -55.5], [-34.5, M.YF, -55.5]]);
        const BV = B;   // the eye's way, ahead of him
        const T = { a0: 0.9, a1: 0.9 + A.len / 1.35, s1: 0, s2: 0 };
        T.s1 = T.a1;
        T.s2 = T.s1 + 3.6;
        const SPD = 1.3 * 180 / Math.PI / RW;   // degrees a second on the stair
        const t4 = T.s2 + 105 / SPD, tB = t4 + B.len / 1.35;
        const LEGS = [
          [0, T.a0, () => ({ p: A.at(0), yaw: 2.0 })],
          [T.a0, T.a1, (t) => ({ p: A.at((t - T.a0) * 1.35), yaw: A.yaw((t - T.a0) * 1.35) })],
          [T.s1, T.s2, (t) => ({ p: sp(-15 - (t - T.s1) * SPD), yaw: spYaw(-15 - (t - T.s1) * SPD) })],
          [T.s2, t4, (t) => ({ p: sp(-1230 - (t - T.s2) * SPD), yaw: spYaw(-1230 - (t - T.s2) * SPD) })],   // TEVILA_EYE_702 (C-041): מכאן הוא כבר גלוי מתחת לתקרת המחילה (עד כאן שנייה וחצי של תקרה ריקה)
          [t4, tB, (t) => ({ p: B.at((t - t4) * 1.35), yaw: B.yaw((t - t4) * 1.35) })]
        ];
        // the end of the tunnel, the toilet's door, the bath
        const E = poly([[-89.5, M.YF, -58.0], [-95.3, M.YF, -58.0]]), E2 = poly([[-95.3, M.YF, -58.0], [-100.2, M.YF, -58.0]]);
        const tE0 = tB, tE1 = tE0 + E.len / 1.35, tE2 = tE1 + 1.6, tE3 = tE2 + E2.len / 1.35;
        LEGS.push([tE0, tE1, (t) => ({ p: E.at((t - tE0) * 1.35), yaw: -HP })],
          [tE1, tE2, () => ({ p: E.at(E.len), yaw: -2.4 })],                    // his face to the toilet's open door
          [tE2, tE3, (t) => ({ p: E2.at((t - tE2) * 1.35), yaw: -HP })]);
        const xP = -103.7, tP0 = tE3, tP1 = tP0 + 3.9, tD0 = tP1 + 0.3, tD1 = tD0 + 1.4, tP2 = tD1 + 0.3, tP3 = tP2 + 3.9;
        LEGS.push([tP0, tP1, (t) => { const x = -100.2 + (xP + 100.2) * sm((t - tP0) / (tP1 - tP0)); return { p: [x, poolY(x), -58.0], yaw: -HP }; }],
          [tP1, tP2, (t) => { const u = cl((t - tD0) / (tD1 - tD0), 0, 1), d = Math.sin(Math.PI * u); return { p: [xP, M.PB - 0.68 * d * d, -58.0], yaw: -HP }; }],
          [tP2, tP3, (t) => { const x = xP + (-100.2 - xP) * sm((t - tP2) / (tP3 - tP2)); return { p: [x, poolY(x), -58.0], yaw: HP }; }]);
        // the towel: to the peg, taken, dried, hung back
        const tw = M.TOWEL, W1 = poly([[-100.2, M.YF, -58.0], [-100.9, M.YF, -60.35]]);
        const tT0 = tP3, tT1 = tT0 + W1.len / 1.2, tT2 = tT1 + 1.0, tT3 = tT2 + 3.0, tT4 = tT3 + 1.1;
        LEGS.push([tT0, tT1, (t) => ({ p: W1.at((t - tT0) * 1.2), yaw: W1.yaw((t - tT0) * 1.2) })],
          [tT1, tT2, (t) => ({ p: W1.at(W1.len), yaw: Math.PI, armR: { p: [tw[0] + 0.05, tw[1] + 0.3, tw[2] + 0.05], w: sm((t - tT1) / 0.5) * (1 - sm((t - tT1 - 0.6) / 0.4)) }, towel: t >= tT1 + 0.55 })],
          [tT2, tT3, (t) => ({ p: W1.at(W1.len), yaw: -0.5, towel: true, dry: (t - tT2) / (tT3 - tT2) })],
          [tT3, tT4, (t) => ({ p: W1.at(W1.len), yaw: Math.PI, armR: { p: [tw[0] + 0.05, tw[1] + 0.3, tw[2] + 0.05], w: sm((t - tT3) / 0.5) * (1 - sm((t - tT3 - 0.65) / 0.4)) }, towel: t < tT3 + 0.6 })]);   // TOWEL_BACK_702 (M-113): ידו מביאה אותה אל היתד (עד כאן דילגה לשם מידו)
        // to the fire, and warmed before it
        const Fw = poly([[-100.9, M.YF, -60.35], [-99.2, M.YF, -58.2], [-97.4, M.YF, -58.0], [M.FIRE.x, M.YF, -57.85]]);
        const tF0 = tT4, tF1 = tF0 + Fw.len / 1.3, tF2 = tF1 + 4.2;
        LEGS.push([tF0, tF1, (t) => ({ p: Fw.at((t - tF0) * 1.3), yaw: Fw.yaw((t - tF0) * 1.3) })],
          [tF1, tF2, (t) => { const w = 0.85 * sm((t - tF1) / 0.7) * (1 - sm((t - tF2 + 0.5) / 0.5)); return { p: Fw.at(Fw.len), yaw: 0, armR: { p: [M.FIRE.x - 0.16, M.YF + 1.75, M.FIRE.z - 0.55], w }, armL: { p: [M.FIRE.x + 0.16, M.YF + 1.75, M.FIRE.z - 0.55], w } }; }]);
        // and back: up the last half turn, out of the chamber, to his place by his brothers
        const tU0 = tF2, tU1 = tU0 + 0.3, A2 = poly([[-25.9, F0, -70.75], [-25.4, F0, -70.6], [-25.0, F0, -69.8], [-25.6, F0, -69.1], [-27.4, F0, -68.7]]);
        const tU2 = tU1 + A2.len / 1.35, tEnd = tU2 + 4.0;
        LEGS.push([tU0, tU1, () => ({ p: A2.at(0), yaw: 1.2 })],
          [tU1, tU2, (t) => ({ p: A2.at((t - tU1) * 1.35), yaw: A2.yaw((t - tU1) * 1.35) })],
          [tU2, tEnd, () => ({ p: A2.at(A2.len), yaw: -1.9 })]);
        // ---- the eye: shots [t0, t1, eye(t), look(t) | null - at him]; between them a cut
        const head = (o, up) => [o.p[0], o.p[1] + (up == null ? 2.6 : up), o.p[2]];
        // through the keys by time, smooth (the walk's centripetal Catmull-Rom, DW)
        const crc = (P0, P1, P2, P3, u) => {
          const d = (a, b) => Math.max(1e-4, Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])));
          const t1 = d(P0, P1), t2 = t1 + d(P1, P2), t3 = t2 + d(P2, P3), tt = t1 + u * (t2 - t1);
          const L = (a, b, ta, tb) => a.map((v, q) => ((tb - tt) * v + (tt - ta) * b[q]) / (tb - ta));
          const A1 = L(P0, P1, 0, t1), A2 = L(P1, P2, t1, t2), A3 = L(P2, P3, t2, t3);
          return L(L(A1, A2, 0, t2), L(A2, A3, t1, t3), t1, t2);
        };
        const keys = (K) => (t) => {
          let i = 0;
          while (i < K.length - 2 && t > K[i + 1][0]) i++;
          const u = cl((t - K[i][0]) / Math.max(1e-6, K[i + 1][0] - K[i][0]), 0, 1), P = (j) => K[Math.max(0, Math.min(K.length - 1, j))][1];
          return K.length < 3 ? lerp3(K[0][1], K[1][1], u) : crc(i ? P(i - 1) : lerp3(P(0), P(1), -0.3), P(i), P(i + 1), i + 2 < K.length ? P(i + 2) : lerp3(P(i), P(i + 1), 1.3), u);
        };
        const WEST = [-30.5, F0 + 5.2, -64.9];   // the hall's west end, over the bench: his place, his brothers, the chamber's door (EYE_ROVDIN_441, the scan of 4.5.0: the eye stood inside the stone rovdin along the west wall - 2 amot east, 0.2 lower; it was -32.5, F0 + 5.4)
        const sC = 18.47;                          // (on his way B: where he is round the corner, in the tunnel west)
        const tC = t4 + 15.8 / 1.35;               // the cut from the tunnel south to the tunnel west
        // TEVILA_SEEN_702 (M-023): משנכנס בפתח הלשכה הצפונית־מערבית הסתיר אותו כותלה כשתי שניות. עכשיו, כשהוא בפתח, העין כבר בתוך הלשכה, בצפונה: הוא
        // נכנס, בא אל פי המסיבה ויורד במעלה הראשונה, ומשם העין יורדת אחריו כמקודם (TEVILA_CAM_N8)
        const tI = T.a0 + 3.0 / 1.35, tJ = T.a1 + 0.25;
        const tG7 = tT4 + 2.0;   // TEVILA_EYE_702: אל המדורה - כשהוא כבר בפתח (עד כאן שתי שניות של פתח ריק)
        const SHOTS = [
          [0, tI, keys([[0, WEST], [tI, [-30.2, F0 + 5.1, -65.3]]]), null],
          [tI, tJ, keys([[tI, [-31.4, F0 + 4.7, -79.6]], [tJ, [-31.2, F0 + 4.5, -78.8]]]), (t, o) => head(o, 1.7)],
          // TEVILA_CAM_N8 (the user, 24.11.2026: "המצלמה לא עוקבת אחרי הכהן היורד לבית הטבילה, וחוזרת רק אחרי כמה שניות מבפנים"): until now the eye
          // stood over the mouth of the stair, outside the shaft, while he went down its first turn and a half out of sight, and only at the cut
          // (T.s2) came in at the bottom. Now it comes down the shaft WITH him: from the chamber's air east of the mouth, over its edge (the
          // shaft is open to the chamber, no wall between), and behind him on the stair - 55 degrees behind, 1.5 from the pillar's axis (the shaft's
          // half-breadth is 1.75, the steps and the pillar - 0.35 - are not in its way), 2.7 over his feet. The cut at T.s2 is his: he skips the
          // stair's middle turns there, and the eye with him.
          [tJ, T.s2, (t) => {
            const th = -15 - Math.max(0, t - T.s1) * SPD, ph = (th + 72) * Math.PI / 180;   // TEVILA_EYE_702 (C-041): מעט מאחוריו ומעליו - עד כאן גבו מילא את כל התמונה
            const st = [M.MX + 1.42 * Math.sin(ph), M.FL - M.RISE * (-th / 30) - 0.25 + 3.75, M.MZ + 1.42 * Math.cos(ph)];
            return lerp3([-25.3, F0 + 4.9, -71.0], st, sm((t - (T.a1 - 1.2)) / 1.5));
          }, null],
          [T.s2, t4 + 1.2, keys([[T.s2, [M.MX + 0.3, M.YF + 2.7, -69.9]], [t4, [M.MX + 0.15, M.YF + 2.8, -69.4]], [t4 + 1.2, [M.MX, M.YF + 3.0, -68.0]]]), null],
          // the tunnel south: the eye ahead of him, never past its end (the corner's wall would stand between them)
          [t4 + 1.2, tC, (t) => { const s = Math.min((t - t4) * 1.35 + 4.6, 17.5), p = BV.at(s); return [p[0], M.YF + 3.65, p[2]]; }, null],
          // the tunnel west: the eye ahead of him, waiting at first for him to come round the corner
          [tC, tB, (t) => { const s = (t - t4) * 1.35, x = s < sC ? -34.6 : Math.min(-34.6, -28.85 - (s - sC) - 5.75); return [x, M.YF + 3.6, -58.0]; },
            (t, o) => ((t - t4) * 1.35 < 17.4 ? [M.MX - 0.4, M.YF + 2.4, -55.8] : head(o, 2.45))],
          [tE0, tE2 + 1.0, keys([[tE0, [-98.6, M.YF + 3.55, -58.0]], [tE2, [-98.6, M.YF + 3.55, -58.0]], [tE2 + 1.0, [-99.2, M.YF + 3.8, -59.6]]]), null],
          [tE2 + 1.0, tG7, keys([[tE2 + 1.0, [-103.6, M.YF + 4.0, -55.4]], [tP1, [-103.4, M.YF + 3.7, -55.8]], [tP3, [-103.5, M.YF + 3.9, -55.5]], [tG7, [-103.3, M.YF + 4.0, -55.6]]]),
            (t, o) => (t >= tD0 - 0.4 && t <= tD1 + 0.6 ? [xP, M.WATER - 0.4, -58.0] : head(o, 2.2))],
          [tG7, tF2, keys([[tG7, [-94.4, M.YF + 3.4, -58.8]], [tF2, [-94.6, M.YF + 3.45, -58.85]]]), (t, o) => (t > tF1 - 0.5 ? [M.FIRE.x, M.YF + 1.2, M.FIRE.z] : head(o, 2.2))],
          [tF2, tEnd, keys([[tF2, WEST], [tEnd, [-30.3, F0 + 5.0, -65.3]]]), (t, o) => (t < tU1 + 0.3 ? [-25.0, F0 + 1.8, -69.8] : head(o, 2.3))]
        ];
        const CAPS = [[0, "״ארע קרי לאחד מהן, יוצא והולך לו במסבה ההולכת תחת הבירה״ (תמיד א, א)"],
          [T.a1 - 1.2, "״צפונית מערבית, בה יורדים לבית הטבילה״ (מידות א, ו)"],
          [T.s2, "המסבה: ״עמוד של בנין שעולין ויורדין בו ע״י גלגול״ (המפרש לתמיד)"],
          [t4 + 1.2, "״והנרות דולקין מכאן ומכאן, עד שהוא מגיע לבית הטבילה״ (תמיד א, א)"],
          [tE0, "״ומדורה היתה שם, ובית כסא של כבוד״"],
          [tE1 - 0.6, "״וזה היה כבודו, מצאו נעול, יודע שיש שם אדם. פתוח, יודע שאין שם אדם״"],
          [tP0, "״ירד וטבל״"],
          [tP2, "״עלה ונסתפג״"],
          [tF0 + 0.6, "״ונתחמם כנגד המדורה״"],
          [tF2, "״בא וישב לו אצל אחיו הכהנים עד שהשערים נפתחים, יוצא והולך לו״ (תמיד א, א)"]];
        built = { sleepG, cap, LEGS, SHOTS, CAPS, tEnd, tD0, tD1, wet: [tD0 + 0.25, tD0 + 2.0],
          marks: { a1: T.a1, s2: T.s2, t4, tB, tE1, tE2, tE3, tP1, tD0, tD1, tP3, tT1, tT2, tT3, tT4, tF1, tF2, tU1, tU2, tEnd } };
        return built;
      };
      // ---- his own clothes (the Levites' look of the morning's service) on the one priest who walks (KOH), and back
      const own = { saved: null, mat: null, cap: null };
      const ownOn = () => {
        const a = KOH.actor;
        if (!a || own.saved) return;
        const K = a.K, S = a.U || a.lean.children.find((o) => o.isGroup && o.children.some((m) => m.geometry === K.gRobeBody));
        if (!S) return;
        if (!own.mat) {
          own.mat = typeof K.mat === "function" ? K.mat(0xc4b79a, { vertexColors: true, roughness: 0.95 }) : new MeshStandardMaterial({ color: 0xc4b79a, roughness: 0.95, vertexColors: true });
          own.mat.emissive = new Color(0x2a1a0c);
          own.mat.emissiveIntensity = 0.55;
          own.cap = new Mesh(K.gCap, new MeshStandardMaterial({ color: 0x2a2520, roughness: 0.9 }));
          own.cap.position.y = K.HEAD_Y;
          own.cap.castShadow = true;
          own.cap.userData.noPick = true;
        }
        const bodyM = a.body || S.children.find((m) => m.geometry === K.gRobeBody), hat = S.children.find((m) => m.geometry === K.gHat);
        const arms = [a.L.meshes[0], a.L.meshes[1], a.R.meshes[0], a.R.meshes[1]];
        own.saved = { S, bodyM, hat, hatV: hat ? hat.visible : true, sashV: a.sash.visible, body: bodyM ? bodyM.material : null, arms: arms.concat(a.low || []).map((m) => [m, m.material]) };
        if (a.low) a.low.material = own.mat;
        if (bodyM) bodyM.material = own.mat;
        for (const m of arms) m.material = own.mat;
        if (hat) hat.visible = false;
        a.sash.visible = false;
        S.add(own.cap);
      };
      const ownOff = () => {
        const s = own.saved;
        if (!s) return;
        own.saved = null;
        if (s.bodyM) s.bodyM.material = s.body;
        for (const [m, mt] of s.arms) m.material = mt;
        if (s.hat) s.hat.visible = s.hatV;
        const a = KOH.actor;
        if (a) a.sash.visible = s.sashV;
        if (own.cap && own.cap.parent) own.cap.parent.remove(own.cap);
      };
      // ---- the run
      const D = { run: false, t0: 0, pausedAt: null, blend: null, look: null, shot: -1, saved: null };
      const tNow = () => ((D.pausedAt != null ? D.pausedAt : performance.now()) - D.t0) / 1000 / SLOW;
      const setFov = (v) => { const cam = ctx2.camera; if (cam && cam.isPerspectiveCamera && Math.abs(cam.fov - v) > 0.01) { cam.fov = v; cam.updateProjectionMatrix(); } };
      const stop = () => {
        if (!D.run) return;
        D.run = false;
        D.pausedAt = null;
        D.blend = null;
        const B = built, M = MS();
        if (B) { B.sleepG.visible = false; B.cap.style.display = "none"; }
        kohSteps(-1);
        KOH.pose({ x: 0, y: -400, z: 0, props: null });
        KOH.hide();
        ownOff();
        if (ctx2.shared.tefOff) ctx2.shared.tefOff.delete("tevila");   // TEF_S2
        if (M) { M.towel.visible = true; M.ripple.visible = false; }
        const s = D.saved;
        D.saved = null;
        if (s) {
          if (s.fov) setFov(s.fov);
          const lg = ctx2.scene && ctx2.scene.getObjectByName("labels");
          if (lg && s.labels != null) lg.visible = s.labels;
          if (M && s.see) M.see(true);
        }
      };
      const start = () => {
        stop();
        const M = MS(), B = build();
        if (!M || !B || !KOH.dims()) return;
        if (typeof ctx2.shared.stopDemos === "function") { try { ctx2.shared.stopDemos("mes-tevila-demo"); } catch (_) {} }
        const lg = ctx2.scene && ctx2.scene.getObjectByName("labels");
        D.saved = { fov: ctx2.camera && ctx2.camera.isPerspectiveCamera ? ctx2.camera.fov : 0, labels: lg ? lg.visible : null, see: M.seeOn };
        if (lg) lg.visible = false;   // (as the morning's service: the model's names aside while it runs)
        M.see(false);                 // the eye walks inside: no x-ray through the walls
        setFov(66);
        B.sleepG.visible = true;
        (ctx2.shared.tefOff || (ctx2.shared.tefOff = new Set())).add("tevila");   // TEF_S2 (the user: "כהן לא יורד לבית הטבילה עם תפילין"): by night, none
        D.shot = -1;
        D.look = null;
        D.t0 = performance.now();
        D.run = true;
      };
      DEMO_STOPS.push({ id: "mes-tevila-demo", running: () => D.run, stop,
        frac: () => (D.run && built && built.tEnd > 0 ? Math.max(0, Math.min(1, tNow() / built.tEnd)) : -1),   // DEMO_FRAC_503 (הסריקה, ב2 1: פס ההתקדמות לא זז)
        seek: (f) => ctx2.shared.tevilaDemo.seek(f * built.tEnd), marks: () => (D.run && built ? built.CAPS.filter((q) => q[1]).map(([t, x]) => [t / built.tEnd, x]) : []),   // DEMO_SCRUB_702
        pause: () => { if (D.run && D.pausedAt == null) D.pausedAt = performance.now(); },
        resume: () => {
          if (D.pausedAt == null) return;
          D.t0 += performance.now() - D.pausedAt;
          D.pausedAt = null;
          const cam = ctx2.camera, c = ctx2.controls;
          if (cam && c && c.target) D.blend = { pos: cam.position.toArray(), tg: c.target.toArray(), at: performance.now() };
        },
        paused: () => D.pausedAt != null,
        restart: () => start() });
      ctx2.shared.tevilaDemo = { start, stop, get on() { return D.run; },
        seek(t) { if (D.run) { D.t0 = (D.pausedAt != null ? D.pausedAt : performance.now()) - t * 1000 * SLOW; D.shot = -1; } },   // (the tests' way to a moment)
        get length() { const B = build(); return B ? B.tEnd : 0; }, get marks() { const B = build(); return B ? B.marks : null; } };
      const towelOn = { v: false };
      ctx2.animated.push(() => {
        if (!D.run) return;
        const B = built, M = MS();
        if (!B || !M) { stop(); return; }
        if (D.pausedAt != null) { kohSteps(0); D.lastMs = 0; return; }
        const t = tNow();
        if (t >= B.tEnd + 0.4) { stop(); return; }
        // the priest
        let leg = B.LEGS[B.LEGS.length - 1];
        for (const L of B.LEGS) if (t >= L[0] && t < L[1]) { leg = L; break; }
        const o = leg[2](t);
        const tw = !!o.towel;
        if (tw !== towelOn.v) { towelOn.v = tw; M.towel.visible = !tw; }
        const pose = { x: o.p[0], y: o.p[1], z: o.p[2], base: tw ? "hold" : "rest", props: tw ? { r: M.towelProp } : null };
        if (o.yaw != null) pose.yaw = o.yaw;
        if (tw) M.towelProp.userData.yaw = o.yaw || 0;   // TOWEL_DOWN_702
        if (o.armR) pose.armR = o.armR;
        if (o.armL) pose.armL = o.armL;
        if (o.dry != null) {   // the towel over his face and his breast: a round of the right hand, twice
          const a = (o.dry * 2) * Math.PI * 2, yw = o.yaw, c = Math.cos(yw), s = Math.sin(yw);
          const lx = -0.04 + 0.16 * Math.cos(a), ly = 2.45 + 0.32 * Math.sin(a), lz = 0.32;
          pose.armR = { p: [o.p[0] + lx * c + lz * s, o.p[1] + ly, o.p[2] - lx * s + lz * c], w: Math.min(1, o.dry * 6, (1 - o.dry) * 6) };
        }
        KOH.pose(pose);
        if (!own.saved) ownOn();
        kohSteps(1);
        // the water over him, and its ring
        { const u = (t - B.wet[0]) / (B.wet[1] - B.wet[0]), on = u >= 0 && u <= 1, R = M.ripple; R.visible = on; if (on) { R.scale.setScalar(1 + 3.2 * u); R.material.opacity = 0.75 * (1 - u); } }
        // the eye
        let si = B.SHOTS.length - 1;
        for (let i = 0; i < B.SHOTS.length; i++) if (t >= B.SHOTS[i][0] && t < B.SHOTS[i][1]) { si = i; break; }
        const S = B.SHOTS[si], cut = si !== D.shot;
        D.shot = si;
        const wq = typeof ctx2.shared.warpP === "function" ? ctx2.shared.warpP : (a) => a;   // WARP_FLOOR_487: the house's numbers - the eye where they are shown
        { const g7 = wq(o.p); ctx2.shared.glareAt = [g7[0], g7[1] + 2.1, g7[2], performance.now()]; }   // FIG_GLARE_702: הנרות אינם שורפים את פניו כשהוא עובר לידם
        const e = wq(S[2](t)), want = wq(S[3] ? S[3](t, o) : [o.p[0], o.p[1] + 2.45, o.p[2]]);
        const nowMs = performance.now(), dt = D.lastMs ? Math.min(0.25, (nowMs - D.lastMs) / 1000) : 0;
        D.lastMs = nowMs;
        if (cut || !D.look) D.look = want.slice();
        else { const k = 1 - Math.exp(-dt * 7); for (let q = 0; q < 3; q++) D.look[q] += (want[q] - D.look[q]) * k; }   // (by the clock: the same at any frame rate)
        let E2 = e, L2 = D.look;
        if (D.blend) {
          const w0 = Math.min(1, (performance.now() - D.blend.at) / 900), w = w0 * w0 * (3 - 2 * w0);
          E2 = lerp3(D.blend.pos, e, w);
          L2 = lerp3(D.blend.tg, D.look, w);
          if (w0 >= 1) D.blend = null;
        }
        const cam = ctx2.camera, c = ctx2.controls;
        if (cam) {
          cam.position.set(E2[0], E2[1], E2[2]);
          if (c && c.target) c.target.set(L2[0], L2[1], L2[2]);
          cam.lookAt(L2[0], L2[1], L2[2]);
        }
        let txt = "";
        for (const [ct, x] of B.CAPS) if (t >= ct) txt = x;
        txt = tm_en(txt); if (B.cap.textContent !== txt) B.cap.textContent = txt;
        B.cap.style.display = txt ? "block" : "none";
      });
      {
        const MB = Array.isArray(ctx2.shared.modelButtons) ? ctx2.shared.modelButtons : (ctx2.shared.modelButtons = []);
        MB.push({
          id: "mes-tevila-demo", label: "הדגמה: הכהן יורד לבית הטבילה", labelOn: "עצור את ההדגמה", maxDist: 150,
          title: "״ארע קרי לאחד מהן, יוצא והולך לו במסבה ההולכת תחת הבירה... ירד וטבל, עלה ונסתפג ונתחמם כנגד המדורה״ (תמיד א, א) — בהליכה, בגובה העיניים: מבית המוקד, במעלות שסביב העמוד, במחילה שבין הנרות, אל בית הטבילה, ובחזרה אל אחיו הכהנים.",
          anchor: () => {
            const p = ctx2.camera && ctx2.camera.position, M = MS();
            return p && M && p.z < -20 && p.x < 20 && p.x > -120 && p.y < 160 ? [M.MX, 40, M.MZ] : null;
          },
          get: () => D.run,
          set: (on) => { if (on) start(); else stop(); }
        });
      }
    }
    // 1.4.0: the cedar beams across the ulam, from the house's wall (x 1.5) to the ulam's front wall (x 12.5), near its ceiling (Middot 3:8)
    await tm_yield();   // LOAD_SLICE_R10
    const beamG = new CylinderGeometry(0.35, 0.35, 11, 24);   // SPIN_702 (היו עשר צלעות)
    beamG.rotateZ(Math.PI / 2);
    (ctx2.sectionCut = ctx2.sectionCut || []).push(instMesh(g, beamG, M2.cedar, [-30, -15, 0, 15, 30].map((z) => m4(7, 60.5, z))));   // SECTION_E_700: עם הכותל שהן קבועות בו
    ctx2.labels.push({ text: "כלונסות של ארז — שלא יבעט", x: 7, y: 61.8, z: -15, size: 1.1 });
    // ULAM_CHAINS_501 (מכתב שהעביר יוני, 9.12.2026: ״שרשרות משמע שהם היו כשלשלת... שיורדות עד לגובה אדם״): השרשרות - שלשלאות של
    // חוליות, מן התקרה (64) עד גובה אדם מעל רצפת האולם (25; הרצפה 22). יכין (מידות ג, ח, אות עד, 819:461): ״והשרשרות משולשלות מהתקרה
    // למטה לתוך האולם״; (אות עה, 819:463): ״מפסגין בהשרשרות הללו עד נגד העטרות״. עד 5.0.0: ארבעה מוטות ישרים, 40..64 - אי אפשר היה
    // לטפס בהם. מספרן, מקומן וגודל החוליות - בחירות מודל
    {
      const LINK = 0.36, TOP = 64, BOT = 25, n = Math.round((TOP - BOT) / LINK);
      const linkG = tm_linkG(0.14, LINK / 2 + 0.036, 0.036), chV = new Group(); g.add(chV);   // PROPS_702 (shared/frag/props-kit.js): חוליות מאורכות וחלקות, אחוזות זו בזו (עד כאן טבעות בנות ארבע־עשרה צלעות). שלשלת לעצמה - פירוטה לפי מרחקה שלה
      for (const z of [-25, -21, 21, 25]) { const mats = []; for (let k = 0; k < n; k++) mats.push(m4(7, TOP - (k + 0.5) * LINK, z, 0, k % 2 ? Math.PI / 2 : 0, 0)); instMesh(chV, linkG, M2.gold, mats, false); }
      // CHAINS_RID_502 (יוני, 10.12.2026 20:17, 319.3: ״א״): in the Tosafot RID's ulam (no ceiling - ulamCeiling "none") the chains hang from the
      // ceiling of the ulam's doorway - Tosafot RID, Yoma 52a: ״ומאי דתנן התם ושרשראות של זהב היו קבועות בתקרת האולם... נ״ל על תקרת הפתח של
      // אולם הוא אומר״: from the doorway's head (F + 40, Middot 3:7 ״גבהו ארבעים אמה״) in the front wall's thickness (x 12.5..17.5) down to a
      // man's height. Their number and places across the doorway - model choices
      const TOPR = F + 40, nR = Math.round((TOPR - BOT) / LINK), matsR = [];
      for (const z of [-8, -5, 5, 8]) for (let k = 0; k < nR; k++) matsR.push(m4(15, TOPR - (k + 0.5) * LINK, z, 0, k % 2 ? Math.PI / 2 : 0, 0));
      const chR = instMesh(g, linkG, M2.gold, matsR, false);
      const apply = () => { const rid = !!(ctx2.shared.ulamCeiling && ctx2.shared.ulamCeiling.mode === "none"); if (chV) chV.visible = !rid; if (chR) chR.visible = rid; };
      ctx2.shared.__chainsApply = apply;
      apply();
    }
    // 1.3.0: the menorah, the table and the golden altar are built by 45-vessels.js (the First Temple plugin's models, one of each)
    // 1.9.3: the parochot stand on the sloping floor (shorter by its rise there), and THE INNER PAROCHET'S HEAD IS BENT a little toward
    // the Holy of Holies (the user, of the kuntres, point 26: "עשה כך") - Sukkah 7b "ורבנן? ההוא דניכוף ביה פורתא, דמחזי כסכך" (108, line
    // 189); Rashi "ליכוף בה - למעלה פורתא כעין גג יעשה ממקצתה" (2163, line 263). The top two amot lean 60 degrees - a model choice.
    // PAROCHET_217 (2.0.8; the user, 17.11.2026: "היא מאויירת כאילו היא קצרה ומגיע עד לפני הכותל... ברש"י ביומא מבואר שהיא היתה על כל
    // האורך אלא שהיתה נכפלת במקום הפתח ומחובת בקרסים להשאירה פתוחה, ובתוס' רי"ד מבואר שהיא מגיעה לגמרי עד הכותל"): EACH PAROCHET
    // FROM WALL TO WALL - from the gold liner of the north wall to that of the south (their faces at z +-9.38: lineMat below; the house
    // is twenty, Middot 4:7); until 2.0.7 18.4 amot, its end an amah short of the wall at its opening. "החיצונה היתה פרופה מן הדרום,
    // והפנימית מן הצפון" (Mishnah Yoma 5:1; 55:38) in two readings (ctx2.shared.parochetFold; the row "פריפת הפרוכות"):
    // "rashi" (the default) - Rashi, Yoma 52b: "פרופה - ראשה כפולה לצד החוץ ונאחזת בקרס של זהב להיות פתוחה ועומדת" (2157:1973); 51b, of
    // R. Yose's one: "ואצל הכותל הצפוני היה ראשה כפול ופרופה בקרס זהב כלפי החוץ ובו נכנסין לפני ולפנים" (2157:1949); so the Bartenura
    // (582:196); the Meiri: "שהיה ראשה כפול על עצמה ונתונה בקרסי זהב על שאר היריעה כדי שלא תסגור כל הצד וישאר מקום כניסה" (2199:425);
    // the Tosafot Yom Tov: "שהפרוכת על פני כל הדביר מכותל הצפון עד כותל הדרום" (898:155). Drawn: the lower corner at the opening's wall
    // folded up toward the outside (east), flat on the parochet's own face, a gold hook at its point - the triangle it leaves is the way in.
    // "rid" - Tosafot Rid, Yoma 52b (2109:161): "ואינו נ"ל שאין זה דרך צניעות להיות הפתח פתוח"; "שהיו קרסיו תקועין בכותל ולולאות היו
    // בשפת הפרוכת... וכל הפרכת מלמעלה למטה היתה מחוברת יפה ומהודקה... אבל כשיעור כניסת הכהן היו מניחים שלא היו קושרים אותם בהידוק...
    // מסלק הלולאות מן הקרסים ופותח": closed; gold hooks in both walls and loops on its edges, the loops of the way in slack; in the High
    // Priest's walk (ykEntry) that corner opens as he comes - laid back the way he goes - and closes behind him (near). The corner's size
    // (5 amot each way), the hooks' spacing (2 amot), the side the corner opens to - model choices. TYT_218 (2.0.9; the user, 17.11.2026:
    // "תוסיף תוספות יום טוב"; of the two ways shown him, "דרך א"): "tyt" - the Tosafot Yom Tov, Yoma 5:1 (898:155): "ור"ל שהפרוכת על פני
    // כל הדביר מכותל הצפון עד כותל הדרום. ושם בכותל דרום נכפלה ר"ל היתה ארוכה ויצאת לחוץ לתוך ההיכל ונאחזת בכותל הדרום בקרס"; so the
    // Ikar TYT (1025:116). The Rashash (Yoma 52b, 2494:568) asks: "וא"י איך יפרנס לפי פירושו מש"כ רש"י להיות פתוחה ועומדת" - held to the
    // wall, the corner is shut. Drawn (Way A): the parochet longer than the house is wide; its lower corner by the wall of the opening
    // drawn out east and up, its tip on a gold hook in that wall (TYT_Y over the floor, TYT_OUT east of the cloth) - the way in is under
    // it, along the wall. The inner one's corner goes into the amah between the two (TYT_AMAH, as much as the amah allows); alone (R.
    // Yose's and R. Meir's one parochet) - into the heichal, as the outer one's. The height, the reach and the corner's form - model choices.
    const PAR_Y = FL + houseRise(-45), PAR_H = 39.9 - houseRise(-45), PAR_BEND = 2;
    const PAR_W = 18.78, PAR_T = 0.12, PAR_FOLD = 5, PAR_LIFT = 0.16;   // liner to liner (a hair into each); the cloth; the corner's legs; the fold off the face
    const TYT_OUT = 2, TYT_AMAH = 0.35, TYT_Y = 7;   // TYT_CORNER_603 (יוני: ״אני רוצה שאתה תזהה את התקלה... בשתי הקריאות האלו״ - בשיטת התוי״ט הפינה נראתה כרצועה דקה, בלי פתח): שתי אמות מזרחה והקרס בגובה שבע (1 ו־5.5 עד עכשיו), והפתח שתחתיה נראה   // TYT_218: the corner's reach east into the heichal, into the amah; the hook's height (HP_FOLD_N1: the reach was 3 - it filled the way along the wall, and the High Priest walked through it; now 1)
    const parFaces = [];   // [mesh, side]: the woven faces, dressed by the figures below; side +1 toward the heichal (east), -1 toward the devir
    const parRolls = [];   // the folds' round edges (Rashi), in the plain weave below
    const parShape = (pts) => { const s = new Shape(); pts.forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); return s; };
    // a piece of the cloth in the plane x = 0 of its parochet, pts [z, y]
    const parSlab = (pts) => {
      const geo = new ExtrudeGeometry(parShape(pts), { depth: PAR_T, bevelEnabled: false });
      geo.rotateY(-Math.PI / 2);   // (u, v, w) -> (x -w, y v, z u)
      geo.translate(PAR_T / 2, 0, 0);
      return geo;
    };
    // its face toward sd; the uv in amot (the figures' textures repeat by the amah)
    const parFace = (pts, sd) => {
      const geo = new ShapeGeometry(parShape(pts.map(([a, b]) => [sd > 0 ? -a : a, b])));
      geo.rotateY(sd > 0 ? Math.PI / 2 : -Math.PI / 2);
      geo.translate(sd * 0.065, 0, 0);
      return geo;
    };
    // the Rid's hooks: a gold peg out of the wall along the cloth's east face, its end turned up; a loop on the cloth's edge round it
    // RID_HOOKS_603 (יוני, 14.12.2026: ״אני רוצה שאתה תזהה את התקלה... בשתי הקריאות האלו״ - בשיטת הריד הווים כמעט לא נראו): הווים והלולאות
    // כפליים בעובי ובגודל (0.032 ו־0.1 עד עכשיו), כדי שייראו מן המבט; מידותיהם - בחירת מודל
    const RID_X = 0.15, RID_IN = 0.4;   // the pegs' line off the cloth's middle; their length out of the wall
    const pegG = new CylinderGeometry(0.065, 0.065, RID_IN, 10);
    pegG.rotateX(Math.PI / 2);
    const pegTipG = new CylinderGeometry(0.058, 0.058, 0.2, 10);
    const loopG = new TorusGeometry(0.17, 0.038, 8, 18);
    const looseG = new TorusGeometry(0.25, 0.038, 8, 20);   // the way in: "שלא היו קושרים אותם בהידוק" - a loop hanging slack on its peg
    // one parochet: x - its place; open - +1 its way in by the south wall, -1 by the north; hh - its height
    const mkPar = (x, open, hh, reaches) => {
      const G = new Group();
      G.position.set(x, PAR_Y, 0);
      g.add(G);
      G.userData.walkDoor = G.userData.walkKeep = true;   // DEVIR_WALK_603 (יוני, 15.12.2026, 36 א: ההולך נכנס לקודש הקודשים ככל מקום): הפרוכת אינה קיר להולך, כפרוכות הפתחים (WALK_DOOR_480)
      const zw = open * PAR_W / 2, zi = zw - open * PAR_FOLD;   // the wall's edge; the fold's foot
      const cloth = (parent, pts) => {
        const m = new Mesh(parSlab(pts), M2.parochet);
        m.castShadow = m.receiveShadow = true;
        parent.add(m);
        for (const sd of [1, -1]) {
          const f = new Mesh(parFace(pts, sd), M2.parochet);
          f.receiveShadow = true;
          parent.add(f);
          parFaces.push([f, sd]);
        }
      };
      cloth(G, [[-zw, 0], [zi, 0], [zw, PAR_FOLD], [zw, hh], [-zw, hh]]);
      // the corner turns on the fold's line, from (zi, 0) to (zw, PAR_FOLD): P's z axis lies along it and the corner on P's -y, so
      // P.rotation.z > 0 swings it east; Q takes back P's own turn - what is put in Q is set in G's measures
      const mz = (zi + zw) / 2, my = PAR_FOLD / 2, phi = open > 0 ? -Math.PI / 4 : Math.PI / 4;
      const P = new Group(), Q = new Group();
      P.position.set(0, my, mz);
      P.rotation.set(phi, 0, 0);
      Q.rotation.x = -phi;
      Q.position.set(0, -my, -mz).applyAxisAngle(new Vector3(1, 0, 0), -phi);
      P.add(Q);
      G.add(P);
      cloth(Q, [[zi, 0], [zw, 0], [zw, PAR_FOLD]]);
      // Rashi: the fold's round edge, and the gold hook ("קרס של זהב") that holds the corner's point on the cloth
      const rashi = new Group();
      const roll = new Mesh(new CylinderGeometry(0.095, 0.095, PAR_FOLD * Math.SQRT2, 10), M2.parochet);   // (its weave: parRolls, below)
      roll.geometry.rotateX(Math.PI / 2);
      roll.position.set(0.1, my, mz);
      parRolls.push(roll);
      roll.rotation.x = phi;
      roll.castShadow = true;
      rashi.add(roll);
      const hook = new Group();
      hook.position.set(PAR_LIFT + 0.11, PAR_FOLD - 0.42, zi + open * 0.42);
      const ring = new Mesh(new TorusGeometry(0.19, 0.045, 8, 20), M2.gold);
      ring.rotation.y = Math.PI / 2;
      hook.add(ring, new Mesh(new SphereGeometry(0.075, 10, 8), M2.gold));
      rashi.add(hook);
      G.add(rashi);
      // the Rid: pegs in both walls along the height and the loops on the edges; by the way in, up to the fold's top, the loops are on the
      // corner (they go with it) and slack
      const rid = new Group(), ridQ = new Group();
      const pegs = [], tips = [], loops = [], slack = [];
      for (const zs of [-1, 1]) for (let y = 1; y < hh - 0.3; y += 2) {
        const zc = zs * (PAR_W / 2 - RID_IN / 2);
        pegs.push(m4(RID_X, y, zc));
        tips.push(m4(RID_X, y + 0.1, zs * (PAR_W / 2 - RID_IN + 0.04)));
        if (zs === open && y < PAR_FOLD) slack.push(m4(RID_X, y - 0.12, zc)); else loops.push(m4(RID_X, y, zc));
      }
      instMesh(rid, pegG, M2.gold, pegs, false);
      instMesh(rid, pegTipG, M2.gold, tips, false);
      instMesh(rid, loopG, M2.gold, loops, false);
      instMesh(ridQ, looseG, M2.gold, slack, false);
      G.add(rid);
      Q.add(ridQ);
      // TYT_218: the Tosafot Yom Tov's corner - one flap for each reach (the inner parochet's two: in the amah, and alone in the heichal).
      // The flap is the triangle of the fold's line (A on the floor, C on the wall's edge) and the tip H on its hook; its woven faces carry
      // on the weave of the parochet - the tip laid back into the cloth's plane on the corner's side (h2), longer than the house is wide.
      const tytFlaps = [];
      for (const reach of reaches || [TYT_OUT]) {
        const T = new Group();
        T.visible = false;
        const zh = open * (PAR_W / 2 - 0.13);
        const A = new Vector3(0, 0, zi), C = new Vector3(0, PAR_FOLD, zw), H = new Vector3(reach, TYT_Y, zh);
        const n = C.clone().sub(A).cross(H.clone().sub(A)).normalize();
        const a2 = [A.z, A.y], c2 = [C.z, C.y], L2 = Math.hypot(c2[0] - a2[0], c2[1] - a2[1]);
        const e1 = [(c2[0] - a2[0]) / L2, (c2[1] - a2[1]) / L2];
        let e2 = [e1[1], -e1[0]];
        if ((zw - a2[0]) * e2[0] + (0 - a2[1]) * e2[1] < 0) e2 = [-e2[0], -e2[1]];
        const dAH = A.distanceTo(H), dCH = C.distanceTo(H), ua = (dAH * dAH - dCH * dCH + L2 * L2) / (2 * L2), ub = Math.sqrt(Math.max(0, dAH * dAH - ua * ua));
        const h2 = [a2[0] + ua * e1[0] + ub * e2[0], a2[1] + ua * e1[1] + ub * e2[1]];
        {
          const up = [A, C, H].map((q) => q.clone().addScaledVector(n, PAR_T / 2)), dn = [A, C, H].map((q) => q.clone().addScaledVector(n, -PAR_T / 2));
          const q3 = [];
          const f3 = (a, b, c) => q3.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
          f3(up[0], up[1], up[2]);
          f3(dn[0], dn[2], dn[1]);
          for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; f3(up[i], dn[i], dn[j]); f3(up[i], dn[j], up[j]); }
          const sg = new BufferGeometry();
          sg.setAttribute("position", new Float32BufferAttribute(q3, 3));
          sg.computeVertexNormals();
          const m = new Mesh(sg, M2.parochet);
          m.castShadow = m.receiveShadow = true;
          T.add(m);
        }
        // the two woven faces: the face that looked toward the heichal (sd +1) is turned up as the corner is drawn out east and up - the
        // side of n with y > 0 (o: +1 along n, -1 against it)
        const upN = n.y >= 0 ? 1 : -1;
        for (const sd of [1, -1]) {
          const o = upN * sd, pts = o > 0 ? [A, C, H] : [A, H, C], uv = o > 0 ? [a2, c2, h2] : [a2, h2, c2];
          const fg = new BufferGeometry();
          fg.setAttribute("position", new Float32BufferAttribute(pts.flatMap((q) => [q.x + n.x * o * 0.065, q.y + n.y * o * 0.065, q.z + n.z * o * 0.065]), 3));
          fg.setAttribute("uv", new Float32BufferAttribute(uv.flatMap((q) => [sd > 0 ? -q[0] : q[0], q[1]]), 2));
          fg.computeVertexNormals();
          const f = new Mesh(fg, M2.parochet);
          f.receiveShadow = true;
          T.add(f);
          parFaces.push([f, sd]);
        }
        // the bend on the fold's line; the hook - a gold peg out of the wall, and the ring of the tip on it
        const bend = new Mesh(new CylinderGeometry(0.08, 0.08, PAR_FOLD * Math.SQRT2, 10), M2.parochet);
        bend.geometry.rotateX(Math.PI / 2);
        bend.position.set(0, PAR_FOLD / 2, (zi + zw) / 2);
        bend.rotation.x = open > 0 ? -Math.PI / 4 : Math.PI / 4;
        T.add(bend);
        parRolls.push(bend);
        const pegT = new Mesh(new CylinderGeometry(0.05, 0.05, 0.3, 10), M2.gold);
        pegT.geometry.rotateX(Math.PI / 2);
        pegT.position.set(reach, TYT_Y + 0.05, open * (PAR_W / 2 - 0.15));
        const ringT = new Mesh(new TorusGeometry(0.16, 0.04, 8, 18), M2.gold);
        ringT.position.set(reach, TYT_Y - 0.06, zh);
        T.add(pegT, ringT);
        G.add(T);
        tytFlaps.push(T);
      }
      const p = { G, open, zo: open * (PAR_W / 2 - 0.4), k: 0, want: 0, tytI: 0 };   // zo: the way in, by the wall; tytI: which flap (TYT_218)
      // Rashi: folded over to the east for good. The Rid: closed; opened, the corner is laid back the way he goes in - to the west, flat
      // on the parochet's other face (the outer one's, in the amah between them; the inner one's, in the Holy of Holies)
      p.pose = (mode) => {
        const r = mode === "rid";
        if (r) { const s = p.k * p.k * (3 - 2 * p.k); P.rotation.z = -Math.PI * s; P.position.x = -PAR_LIFT * s; }
        else { P.rotation.z = Math.PI; P.position.x = PAR_LIFT; }
        const ty = mode === "tyt";   // TYT_218: the corner drawn out to its hook (tytFlaps) instead of the folded one
        P.visible = !ty;
        rashi.visible = !r && !ty;
        rid.visible = ridQ.visible = r;
        tytFlaps.forEach((T, i) => { T.visible = ty && i === Math.min(p.tytI, tytFlaps.length - 1); });
      };
      return p;
    };
    await tm_yield();   // LOAD_SLICE_R10
    // AMAH_GAP_700 (יוני, 20.12.2026 06:16, 22 ב: ״הרווח צריך להיות אמה!״ - ״ובינתיים אמה״): בין שתי הפרוכות אמה שלמה, מאריג לאריג. כל
    // אריג תלוי מחוץ לאמה הטרקסין, פניו על קו האמה (החיצונה - בהיכל, הפנימית - בקודש הקדשים). עד כאן אמצע כל אריג היה על הקו, והרווח
    // הפנוי ביניהם - 0.88 (אמה פחות עובי האריג)
    const PAR_XO = -44.5 + PAR_T / 2, PAR_XI = -45.5 - PAR_T / 2;
    ctx2.shared.parochetX = { out: PAR_XO, in: PAR_XI, t: PAR_T };
    const parOut = mkPar(PAR_XO, 1, PAR_H, [TYT_OUT]), parIn = mkPar(PAR_XI, -1, PAR_H - PAR_BEND, [TYT_AMAH, TYT_OUT]);
    const PARS = [parOut, parIn];
    // 1.9.3: the inner one's head, bent toward the Holy of Holies (with it when it moves: R. Yose's one parochet)
    const parHead = new Mesh(new BoxGeometry(PAR_T, 2.4, PAR_W).translate(0, 1.2, 0), M2.parochet);
    parHead.position.set(0, PAR_H - PAR_BEND, 0);
    parHead.rotation.z = Math.PI / 3;
    parHead.castShadow = parHead.receiveShadow = true;
    parIn.G.add(parHead);
    const parFold = ctx2.shared.parochetFold = {
      y0: PAR_Y, w: PAR_W,   // PAROCHET_VIEWS_G6: the cloth's foot and breadth, for the cards' eyes (70-ui.slots.js)
      mode: "rashi",
      t: 0,
      set(k) {
        this.mode = k === "rid" ? "rid" : k === "tyt" ? "tyt" : "rashi";
        for (const p of PARS) { p.k = p.want = 0; p.pose(this.mode); }
        return this.mode;
      },
      // the Rid: [x, z] of the High Priest and of the eye that follows him (null - no one): the corner by them opens - an amah and a half
      // from its way in fully, five amot off not at all - and closes again behind them
      near(pts) {
        for (const p of PARS) {
          let k = 0;
          if (pts && p.G.visible) for (const q of pts) if (q) k = Math.max(k, Math.min(1, Math.max(0, (5 - Math.hypot(q[0] - p.G.position.x, q[1] - p.zo)) / 3.5)));
          p.want = k;
        }
      }
    };
    parFold.set("rashi");
    // WALK_PAROCHET_800: ההולך עובר רק בין הפרוכות (shared/frag/walk-parochet.js). מקום הכניסה - סמוך לכותל, במקום שהפינה המקופלת גבוהה מראשו; ולתוספות רי״ד הפינה נפתחת לפניו.
    // אחרי הפרוכת: פנימה - מערבה, אל אמצע הבית; החוצה - בין הפרוכת למנורה, ואל אמצע ההיכל
    { const GH = PARS.map((p) => tm_ghostly(p.G)); (ctx2.shared.walkRail = ctx2.shared.walkRail || []).push(tm_walkParochet({ y: PAR_Y, hz: PAR_W / 2, list: () => PARS.map((p, i) => ({ p, i })).filter((q) => q.p.G.visible).map((q) => ({ x: q.p.G.position.x, z: q.p.open * (q.p.G.scale.z || 1) * 8.66, i: q.i })),   // (scale.z: לרשב״א שתיהן מהופכות)
     
      near: (q) => { if (parFold.mode === "rid" && !(ctx2.shared.demoStops || []).some((s) => { try { return s.running(); } catch (_) { return false; } })) parFold.near(q ? [q] : null); }, ghost: (i, k) => GH[i](k), cloud: (thin) => { ctx2.shared.kkCloudThin = thin; },
      // WALK_SAY_800: לשון המשנה (יומא ה, א; 55:38) - כשהפתחים כמנהג המשנה: החיצונה מן הדרום (z חיובי) והפנימית מן הצפון. ולרשב״א הם מהופכים - ושם בלי לשון המשנה
      say: (s) => { const W = ctx2.shared.walkSay; if (!W) return; if (!s) return W(null); const inn = s.dir < 0, mish = s.two && s.z > 0;
        W(s.st === "stop" ? "↑ להמשיך, ↓ לחזור"
          : s.st === "near" ? (inn ? (s.two ? "לקודש הקדשים עוברים בין שתי הפרוכות. להמשיך: ↑" : "לקודש הקדשים עוברים בקצה הפתוח של הפרוכת. להמשיך: ↑") : (s.two ? "אל ההיכל חוזרים בין שתי הפרוכות. להמשיך: ↑" : "אל ההיכל חוזרים בקצה הפתוח של הפרוכת. להמשיך: ↑"))
          : inn ? (s.st === "to" ? (mish ? "אל הפתח: ״החיצונה היתה פרופה מן הדרום״ (יומא ה, א)" : "אל הפתח שבקצה הפרוכת") : mish ? "״מהלך ביניהן, עד שמגיע לצפון״ (יומא ה, א)" : s.two ? "בין שתי הפרוכות" : null)
          : s.two ? "״יצא ובא לו בדרך בית כניסתו״ (יומא ה, א)" : "אל הפתח שבקצה הפרוכת"); },
      out: (dir, x, z) => (dir < 0 ? [[x - 1.6, z], [x - 5.4, z * 0.5]] : z > 0 ? [[x + 1.1, z - 0.3], [x + 1.9, 5], [x + 5.4, 2]] : [[x + 1.1, z + 0.3], [x + 1.9, -5], [x + 5.4, -2]]) })); }
    ctx2.animated.push((t) => {
      const dt = parFold.t ? Math.min(0.1, Math.max(0, (t - parFold.t) / 1000)) : 0;
      parFold.t = t;
      if (parFold.mode !== "rid") return;
      for (const p of PARS) {
        const d = p.want - p.k;
        if (Math.abs(d) < 1e-4) continue;
        p.k += Math.max(-1.2 * dt, Math.min(1.2 * dt, d));
        p.pose("rid");
      }
    });
    // 1.8.0 (the user: "תחפש אם היו איורים על הפרוכות"): THE FIGURES WOVEN IN THE PAROCHOT - a drawn reading (ctx2.shared.parochetArt). The
    // parochet is "מעשה חושב" (Exodus 26:31); Yoma 72b: "חושב — מעשה אורג, לפיכך שני פרצופות". Rashi there: "שתי צורות על שתי קירותיה אין
    // דומות זו לזו פעמים שמצד זה ארי ומצד זה נשר" - "rashi": eagles toward the heichal and lions toward the devir, as the user chose for the
    // First Temple's parochet (B1 K.4); the Rambam (Kelei HaMikdash 8:15, as the Mishneh LaMelech reads him; the Jerusalem Talmud, Shekalim 8:4,
    // one view): one figure seen from both sides - "rambam": lions, mirrored on the far face as a woven figure is; "keruvim": cherubim, as the
    // Torah's parochet "כרבים" (Exodus 26:31; II Chronicles 3:14) - the Mishneh LaMelech asks why the Rambam left them out; "plain": no figures
    // (the Ma'asei LaMelech, Kelei HaMikdash 8:15, quoting a book: in the Second Temple the doubt of the amah traksin made two parochot, "ולא הי׳
    // יכול לעשות כרובים שלא ידעו איזה הפרוכת העקרי"). The figures and the weave are the First Temple plugin's (int_parochetTex);
    // the cherubim drawn here (a standing figure with a child's face and raised wings) in the weave's purple; their size and spacing - model choices.
    {
      const S = 512, TILE = 4, A = S / TILE;
      const mk = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
      const bg = mk(S, S), b = bg.getContext("2d");
      b.fillStyle = "#d66a7c"; b.fillRect(0, 0, S, S);
      const tints = ["178,30,60", "243,166,178", "122,62,142", "62,80,162", "248,240,230"];
      for (let i = 0; i < 200; i++) {
        const x = hash(i * 1.37) * S, y = hash(i * 2.71) * S, rx = 11 + hash(i * 3.13) * 50, ry = 2.5 + hash(i * 4.91) * 7.5, rot = (hash(i * 5.33) - 0.5) * 0.7;
        b.fillStyle = "rgba(" + tints[i % 5] + "," + (0.1 + hash(i * 6.17) * 0.2).toFixed(3) + ")";
        for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
          const cx = x + ox, cy = y + oy;
          if (cx + rx < 0 || cx - rx > S || cy + rx < 0 || cy - rx > S) continue;
          b.beginPath(); b.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2); b.fill();
        }
      }

      // PAROCHET_WEAVE_603 (חלק ד, מראה מציאותי: ״אריגת הפרוכות״): על הרקע ועל הצורות - אריגה של ממש: חוטי שתי וערב באריג אלכסוני (שניים
      // מעל שניים), כל חוט כאמה חלקי שלושים ושתיים, החוטים העליונים בהירים והתחתונים כהים; ומפת בליטה מאותה אריגה, כך שהאור נתפס בחוטים.
      // הצבעים והצורות - כמות שהם (כספר שיוני הביא); צורת האריגה וגודל החוט - בחירת מודל
      const weaveOn = (x, n, P) => {
        const N = Math.round(n / P);
        for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
          const up = ((i + j) & 3) < 2;
          x.fillStyle = up ? "rgba(255,238,232,0.13)" : "rgba(36,6,22,0.14)";
          if (up) x.fillRect(i * P + 0.6, j * P, P - 1.2, P); else x.fillRect(i * P, j * P + 0.6, P, P - 1.2);
        }
        x.fillStyle = "rgba(30,4,18,0.10)";
        for (let k = 0; k < N; k++) { x.fillRect(k * P, 0, 0.6, n); x.fillRect(0, k * P, n, 0.6); }
      };
      const weaveBump = (n, P) => {
        const c = mk(n, n), x = c.getContext("2d"), N = Math.round(n / P);
        x.fillStyle = "#606060"; x.fillRect(0, 0, n, n);
        for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
          const up = ((i + j) & 3) < 2;
          const g = x.createLinearGradient(up ? i * P : 0, up ? 0 : j * P, up ? i * P + P : 0, up ? 0 : j * P + P);
          g.addColorStop(0, "#5a5a5a"); g.addColorStop(0.5, up ? "#e0e0e0" : "#b0b0b0"); g.addColorStop(1, "#5a5a5a");
          x.fillStyle = g;
          if (up) x.fillRect(i * P + 0.4, j * P, P - 0.8, P); else x.fillRect(i * P, j * P + 0.4, P, P - 0.8);
        }
        return c;
      };
      const FIG = "#5c2c80", FIG_D = "#3c1858", FIG_L = "#9a6cbc";
      const eagle = mk(320, 300), e = eagle.getContext("2d");
      e.lineJoin = "round"; e.lineCap = "round"; e.fillStyle = FIG; e.strokeStyle = FIG_D; e.lineWidth = 4;
      for (const sd of [-1, 1]) {
        const X = (x) => 160 + sd * (x - 160);
        e.beginPath();
        e.moveTo(X(146), 118);
        e.quadraticCurveTo(X(118), 52, X(64), 30);
        e.quadraticCurveTo(X(30), 18, X(8), 10);
        for (const [px, py] of [[22, 36], [6, 44], [30, 62], [12, 74], [40, 88], [24, 104], [56, 112], [44, 130], [76, 134], [70, 152], [104, 150], [104, 166], [142, 160]]) e.lineTo(X(px), py);
        e.closePath(); e.fill(); e.stroke();
        e.save(); e.strokeStyle = FIG_L; e.lineWidth = 2.2;
        e.beginPath(); e.moveTo(X(140), 112); e.quadraticCurveTo(X(110), 70, X(60), 46); e.stroke();
        for (const [x1, y1] of [[24, 40], [30, 66], [42, 92], [58, 116], [78, 138], [104, 154]]) { e.beginPath(); e.moveTo(X(118), 96 + (y1 - 40) * 0.35); e.lineTo(X(x1 + 8), y1 + 2); e.stroke(); }
        e.restore();
      }
      e.beginPath(); e.moveTo(142, 186); e.lineTo(178, 186);
      for (const [px, py] of [[204, 262], [188, 252], [176, 274], [166, 256], [160, 280], [154, 256], [144, 274], [132, 252], [116, 262]]) e.lineTo(px, py);
      e.closePath(); e.fill(); e.stroke();
      e.beginPath(); e.ellipse(160, 146, 26, 54, 0, 0, Math.PI * 2); e.fill(); e.stroke();
      for (const sd of [-1, 1]) {
        e.beginPath(); e.moveTo(160 + sd * 12, 190); e.lineTo(160 + sd * 22, 222); e.lineWidth = 8; e.strokeStyle = FIG; e.stroke();
        e.lineWidth = 3.5; e.strokeStyle = FIG_D;
        for (const d of [-9, 0, 9]) { e.beginPath(); e.moveTo(160 + sd * 22, 222); e.quadraticCurveTo(160 + sd * 22 + d, 228, 160 + sd * 22 + d * 1.2, 236); e.stroke(); }
      }
      e.lineWidth = 4;
      e.beginPath(); e.ellipse(162, 80, 20, 22, 0, 0, Math.PI * 2); e.fill(); e.stroke();
      e.beginPath(); e.moveTo(176, 70); e.quadraticCurveTo(206, 68, 204, 94); e.quadraticCurveTo(196, 84, 180, 90); e.closePath(); e.fill(); e.stroke();
      e.fillStyle = FIG_L; e.beginPath(); e.arc(170, 74, 3.8, 0, Math.PI * 2); e.fill();
      e.strokeStyle = FIG_L; e.lineWidth = 2; e.beginPath(); e.moveTo(146, 108); e.quadraticCurveTo(160, 118, 174, 108); e.stroke();
      const lion = mk(340, 240), l = lion.getContext("2d");
      l.lineJoin = "round"; l.lineCap = "round"; l.fillStyle = FIG; l.strokeStyle = FIG_D; l.lineWidth = 4;
      const leg = (x0, y0, x1, w0, w1) => {
        l.beginPath(); l.moveTo(x0 - w0 / 2, y0); l.lineTo(x0 + w0 / 2, y0); l.lineTo(x1 + w1 / 2, 204); l.lineTo(x1 - w1 / 2, 204); l.closePath(); l.fill(); l.stroke();
        l.beginPath(); l.ellipse(x1 + 6, 206, w1 * 0.85, 8, 0, 0, Math.PI * 2); l.fill(); l.stroke();
      };
      leg(92, 118, 72, 30, 18); leg(226, 118, 250, 28, 18);
      l.beginPath(); l.moveTo(66, 100); l.bezierCurveTo(30, 108, 34, 160, 14, 150); l.lineWidth = 9; l.strokeStyle = FIG; l.stroke();
      l.lineWidth = 4; l.strokeStyle = FIG_D;
      l.beginPath(); l.ellipse(14, 146, 11, 15, 0.3, 0, Math.PI * 2); l.fill(); l.stroke();
      l.beginPath();
      l.moveTo(64, 96); l.quadraticCurveTo(70, 72, 110, 76); l.quadraticCurveTo(160, 82, 206, 70); l.quadraticCurveTo(246, 74, 248, 120);
      l.quadraticCurveTo(240, 148, 206, 142); l.quadraticCurveTo(150, 136, 104, 144); l.quadraticCurveTo(62, 146, 64, 96); l.closePath(); l.fill(); l.stroke();
      leg(114, 126, 102, 32, 20); leg(210, 126, 222, 32, 20);
      l.beginPath();
      for (let k = 0; k <= 30; k++) {
        const a = k / 30 * Math.PI * 2, r = k % 2 ? 58 : 44, px = 250 + Math.cos(a) * r, py = 88 + Math.sin(a) * r * 0.92;
        if (k) l.lineTo(px, py); else l.moveTo(px, py);
      }
      l.closePath(); l.fill(); l.stroke();
      l.beginPath(); l.ellipse(276, 94, 30, 27, 0, 0, Math.PI * 2); l.fill(); l.stroke();
      l.beginPath(); l.ellipse(306, 106, 20, 15, 0.12, 0, Math.PI * 2); l.fill(); l.stroke();
      l.beginPath(); l.moveTo(258, 70); l.lineTo(264, 52); l.lineTo(274, 68); l.closePath(); l.fill(); l.stroke();
      l.fillStyle = FIG_L; l.beginPath(); l.ellipse(290, 86, 4.5, 3.5, 0, 0, Math.PI * 2); l.fill();
      l.strokeStyle = FIG_L; l.lineWidth = 2.2;
      l.beginPath(); l.moveTo(300, 118); l.quadraticCurveTo(310, 124, 322, 114); l.stroke();
      for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; l.beginPath(); l.moveTo(250 + Math.cos(a) * 34, 88 + Math.sin(a) * 32); l.lineTo(250 + Math.cos(a) * 52, 88 + Math.sin(a) * 48); l.stroke(); }
      l.beginPath(); l.moveTo(120, 100); l.quadraticCurveTo(150, 112, 196, 100); l.stroke();
      // the cherubim (model choice, as no source draws them): a standing figure with a child's face (Sukkah 5b "כרוב — כרביא"), its two wings
      // raised and spread up behind it, a long robe; drawn once on a 300 x 320 canvas, facing the viewer
      const cherub = mk(300, 320), q = cherub.getContext("2d");
      q.lineJoin = "round"; q.lineCap = "round"; q.fillStyle = FIG; q.strokeStyle = FIG_D; q.lineWidth = 4;
      for (const sd of [-1, 1]) {                                          // the wings: from the shoulders up and out, the feathers along the lower edge
        const X = (x) => 150 + sd * (x - 150);
        q.beginPath(); q.moveTo(X(160), 128);
        q.quadraticCurveTo(X(210), 40, X(290), 18);
        for (const [px, py] of [[276, 46], [292, 60], [268, 80], [282, 98], [252, 112], [262, 132], [228, 140], [232, 160], [198, 158]]) q.lineTo(X(px), py);
        q.closePath(); q.fill(); q.stroke();
        q.save(); q.strokeStyle = FIG_L; q.lineWidth = 2.2;
        for (const [x1, y1] of [[270, 40], [262, 70], [244, 100], [222, 126], [200, 146]]) { q.beginPath(); q.moveTo(X(178), 132); q.lineTo(X(x1), y1); q.stroke(); }
        q.restore();
      }
      q.beginPath();                                                       // the robe
      q.moveTo(130, 118); q.lineTo(170, 118); q.quadraticCurveTo(196, 200, 206, 300); q.lineTo(94, 300); q.quadraticCurveTo(104, 200, 130, 118);
      q.closePath(); q.fill(); q.stroke();
      q.save(); q.strokeStyle = FIG_L; q.lineWidth = 2.2;
      for (const dx of [-24, -8, 8, 24]) { q.beginPath(); q.moveTo(150 + dx * 0.4, 140); q.quadraticCurveTo(150 + dx, 220, 150 + dx * 1.6, 296); q.stroke(); }
      q.restore();
      q.beginPath(); q.ellipse(150, 92, 24, 27, 0, 0, Math.PI * 2); q.fill(); q.stroke();   // the head
      q.fillStyle = FIG_L;                                                 // the face: eyes, cheeks, mouth
      q.beginPath(); q.arc(141, 90, 3.6, 0, Math.PI * 2); q.arc(159, 90, 3.6, 0, Math.PI * 2); q.fill();
      q.strokeStyle = FIG_L; q.lineWidth = 2.2; q.beginPath(); q.moveTo(142, 104); q.quadraticCurveTo(150, 109, 158, 104); q.stroke();
      q.strokeStyle = FIG_D; q.lineWidth = 3; q.beginPath(); q.arc(150, 84, 26, Math.PI * 1.08, Math.PI * 1.92); q.stroke();   // the hair
      const face = (fig, fw) => {
        const c = mk(S, S), x = c.getContext("2d");
        x.drawImage(bg, 0, 0);
        if (fig) {
          const w = fw * A, h = w * fig.height / fig.width, step = S / 3;
          for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) x.drawImage(fig, (k + 0.5) * step - w / 2, (r + 0.5) * step - h / 2, w, h);
        }
        weaveOn(x, S, 4);   // PAROCHET_WEAVE_603: גם הצורות ארוגות
        return c;
      };
      const mirror = (cv) => { const m = mk(cv.width, cv.height), x = m.getContext("2d"); x.translate(cv.width, 0); x.scale(-1, 1); x.drawImage(cv, 0, 0); return m; };
      const tex = (cv) => {
        const t = new CanvasTexture(cv);
        t.wrapS = t.wrapT = RepeatWrapping;
        t.colorSpace = SRGBColorSpace;
        t.anisotropy = 8;
        t.repeat.set(1 / TILE, 1 / TILE);   // PAROCHET_217: the faces' uv is in amot (until 2.0.7 a plane's 0..1 over 18.4 by 39.9)
        t.offset.set(PAR_W / 2 / TILE, 0);
        return t;
      };
      const T = { eagle: tex(face(eagle, 1.15)), lionW: tex(face(mirror(lion), 1.2)), lionE: tex(face(lion, 1.2)), plain: tex(face(null)) };
      T.cherub = tex(face(cherub, 1.1));
      const BUMP = tex(weaveBump(S, 4)); BUMP.colorSpace = NoColorSpace;   // PAROCHET_WEAVE_603
      const mat = (t) => { const m = new MeshStandardMaterial({ map: t, bumpMap: BUMP, bumpScale: 0.6, roughness: 0.95, metalness: 0 }); return m; };
      const M = { eagle: mat(T.eagle), lionW: mat(T.lionW), lionE: mat(T.lionE), cherub: mat(T.cherub), plain: mat(T.plain) };
      { const tf = T.plain.clone(); tf.repeat.set(PAR_W / TILE, 2.4 / TILE); tf.offset.set(0, 0); tf.needsUpdate = true; parHead.material = mat(tf); }   // 1.9.3: the bent head, in the weave
      for (const r of parRolls) r.material = M.plain;   // PAROCHET_217: the fold's edge, in the weave's own colour (not the dark of the cloth's body)
      const faces = parFaces;   // PAROCHET_217: made with the parochot (mkPar) - of each one's two pieces, two faces each
      // PAROCHOT_ART_B2 (fix-b2, 22.11.2026 - the user's decisions 27 and 79): THE FIGURES ON ALL THIRTEEN PAROCHOT, each figure on its own
      // face (not as the booklet set them). The four of the devir and of the upper storey are the parochet's "מעשה חושב" (Exodus 26:31);
      // the nine of the openings - "מעשה רוקם", as the screen of the tent's opening (Exodus 26:36). Readings (set(k)):
      //  "rashi" (the default) - Rashi (Yoma 72b, 2157:2760): "חושב מעשה אורג - שיש לה ליריעה שתי קירות ושתי צורות על שתי קירותיה אין
      //   דומות זו לזו פעמים שמצד זה ארי ומצד זה נשר... אבל רוקם כצורתו מכאן כך צורתו מכאן": the four - eagles toward the heichal, lions
      //   toward the devir (as before); the nine - a lion on both faces;
      //  the Jerusalem Talmud (Shekalim 8:2, 154:257): "מעשה רוקם פרצוף אחד, מעשה חושב שני פרצופות. רבי יודה ורבי נחמיה. חד אמר מעשה רוקם
      //   ארי מיכן וארי מיכן, מעשה חושב ארי מיכן וחלק מיכן. וחורנה אמר מעשה רוקם ארי מיכן וחלק מיכן, מעשה חושב ארי מיכן ונשר מיכן":
      //  "yer1" - the first view: the four - a lion toward the heichal, plain toward the devir; the nine - lions on both faces;
      //  "yer2" - the second view: the four - eagles toward the heichal, lions toward the devir; the nine - a lion outside, plain inside;
      //  "rambam" - the Rambam (Kelei HaMikdash 8:15, 338:137): "מעשה רקם... הצורות... נראות מצד אחד בפני האריג. ומעשה חשב... נראית משני
      //   צדדין פנים ואחור": the four - one lion seen from both faces; the nine - a lion outside only;
      //  "keruvim" - cherubim on the four (as before), the nine plain; "plain" - no figures (the Ma'asei LaMelech).
      // Which face has the eagle, or the lion where the other is plain (outside; toward the heichal) - a model choice.
      const ART = {
        rashi: { four: (sd) => (sd > 0 ? M.eagle : M.lionW), out: () => M.lionE, inn: () => M.lionW },
        yer1: { four: (sd) => (sd > 0 ? M.lionE : M.plain), out: () => M.lionE, inn: () => M.lionW },
        yer2: { four: (sd) => (sd > 0 ? M.eagle : M.lionW), out: () => M.lionE, inn: () => M.plain },
        rambam: { four: (sd) => (sd > 0 ? M.lionE : M.lionW), out: () => M.lionE, inn: () => M.plain },
        keruvim: { four: () => M.cherub, out: () => M.plain, inn: () => M.plain },
        plain: { four: () => M.plain, out: () => M.plain, inn: () => M.plain }
      };
      const artFaces = [];   // [mesh, kind]: kind "out" / "inn" - the faces of the nine (GATE_PAROCHOT_218 below) and "four" with sd - the upper storey's
      ctx2.shared.parochetArt = {
        mode: "rashi",
        faces: artFaces,
        set(k) {
          this.mode = ART[k] ? k : "rashi";
          const A = ART[this.mode];
          for (const [m, sd] of faces) m.material = A.four(sd);
          for (const [m, kind, sd] of artFaces) m.material = kind === "four" ? A.four(sd) : kind === "out" ? A.out() : A.inn();
        }
      };
      ctx2.shared.parochetArt.set("rashi");
      // GATE_PAROCHOT_218 (the user, 17.11.2026: "בית שני היו י"ג פרוכות... וא"כ צריך להוסיף את הפרוכות שתלויות היו על חלל הפתחים";
      // of the ways shown him: "פרוסות עם מתג להגבהה / במקרה של הדגמה / מבט שנפתח ונחסם יוגבה אוטומטית", "מבחוץ, כמו בהיכל"): THE
      // PAROCHOT OF THE OPENINGS. "דאמר רבי זירא אמר רב: שלש עשרה פרכות היו במקדש שני, שבע כנגד שבעה שערים, אחת לפתחו של היכל, ואחת
      // לפתחו של אולם. שתים בדביר, שתים כנגדן בעליה" (Ketubot 106a; 116:3032; Yoma 54a, 107:1412); Rashi: "בדבבי - בפרכות שכנגד הפתחים
      // דלצניעותא עבידי" (2168:4902), "ז' שערים - לעזרה" (4903); the Rambam (Kelei HaMikdash 7:17; 338:118): "שבע על שבעה שערי העזרה
      // ואחת על פתח האולם ואחת על פתח ההיכל ושתים לדביר בינו ובין הקדש ושתים כנגדן בעליה". The heichal's: "ארכה עשרים אמה ורחבה עשר...
      // והיתה פרוסה על פתחו של היכל מבחוץ" (Tosefta Shekalim 3:11; 193:40); the ulam's - it had no doors (Middot 2:3, 89:14: "כל
      // הפתחים שהיו שם היו להן דלתות חוץ משל אולם"; the Bartenura, Tamid 7:1, 634:222: "אלא פרכת בלבד"). Each hangs OUTSIDE its opening
      // (the heichal's by the Tosefta, the others as it - the user), the size of the opening (the gates and the heichal 10 x 20 - Middot
      // 2:3, 4:1; the ulam 20 x 40 - 3:7); the court's gates are the seven of the Tanna of Middot 1:4 (the Tosafot, Ketubot 106a;
      // 1914:1407), Beit HaMoked's door to the court among them (its outside - the hall of Beit HaMoked). Spread (the default) or raised -
      // rolled up under the lintel and tied: "שהיה הפרכת כל היום מגבה ועומד על ידי קשרים ויתרות" (the Ikar TYT, Tamid 7:1; 1075:171),
      // "מגללין להם את הפרוכת" (Yoma 54a) - the row "פרוכות הפתחים" (ctx2.shared.gateParochot). Spread, a parochet is raised by itself
      // while a demonstration runs and while the eye looks through its opening (the line from the camera to its target crosses it), and
      // comes down after. The weave - the parochet's, without figures; the gold rod, the roll and the ties - model choices.
      {
        const weave = M.plain.clone();
        weave.side = DoubleSide;
        const GC = [];
        // axis "x": a wall along x, its outside toward out (z); axis "z": a wall along z, its outside toward out (x). c - the curtain's
        // plane (z, or x); m - the opening's middle along the wall; w, h - the width and the height; top - the lintel's underside
        const mkGC = (name, axis, c, m, w, h, top, out) => {
          const grp = new Group();
          grp.name = "parochet-" + name;
          grp.userData.walkDoor = true;   // WALK_DOOR_480: a doorway's parochet, spread or raised, is no wall for the walker
          if (axis === "x") grp.position.set(m, top, c);
          else { grp.position.set(c, top, m); grp.rotation.y = Math.PI / 2; }
          const pgeo = new PlaneGeometry(w, h);
          pgeo.translate(0, -h / 2, 0);
          const uva = pgeo.attributes.uv;
          for (let i = 0; i < uva.count; i++) uva.setXY(i, uva.getX(i) * w, uva.getY(i) * h);
          const panel = new Mesh(pgeo, weave);
          panel.castShadow = panel.receiveShadow = true;
          // PAROCHOT_ART_B2: the panel's two faces, each its own figure - the front (local +z) and a back copy turned about y; the front is
          // the outside when `out` > 0 (axis "x": +z; axis "z", turned: +x)
          const faceM = M.plain.clone(); faceM.side = FrontSide;
          panel.material = faceM;
          const back = new Mesh(pgeo.clone().rotateY(Math.PI), faceM);
          back.castShadow = false; back.receiveShadow = true;
          panel.add(back);
          artFaces.push([panel, out > 0 ? "out" : "inn"], [back, out > 0 ? "inn" : "out"]);
          const rod = new Mesh(new CylinderGeometry(0.07, 0.07, w + 0.5, 10), M2.gold);
          rod.rotation.z = Math.PI / 2;
          rod.position.y = -0.06;
          const rgeo = new CylinderGeometry(1, 1, w, 18);
          rgeo.rotateZ(Math.PI / 2);
          const roll = new Mesh(rgeo, weave);
          roll.castShadow = true;
          const ties = new Group();
          for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
            const tie = new Mesh(new BoxGeometry(0.14, 1, 0.03), M2.gold);
            tie.position.x = sx * w * 0.3;
            tie.userData.sz = sz;
            ties.add(tie);
          }
          grp.add(panel, rod, roll, ties);
          g.add(grp);
          const o = { name, axis, c, m, w, h, top, out, grp, u: 0, want: 0 };
          o.pose = () => {
            const e = o.u * o.u * (3 - 2 * o.u), left = h * (1 - 0.95 * e), r = 0.1 + 0.32 * e;
            panel.scale.y = Math.max(0.001, 1 - 0.95 * e);
            roll.scale.set(1, r, r);
            roll.position.set(0, -left - r * 0.6, 0);
            ties.visible = e > 0.25;
            for (const tie of ties.children) { const len = left + r * 1.7; tie.scale.y = len; tie.position.y = -len / 2; tie.position.z = tie.userData.sz * (r + 0.03); }
            // SHADOW_STILL_441 (issue #2, R4; measured: turning round the court, a parochet rolled up and down as the eye's line crossed its
            // opening, and the sun's shadow map - 1,300 draws - was drawn anew on almost every second frame): a parochet casts its shadow
            // only at rest, spread or raised; while it rolls it casts none, and the map is drawn twice, when it starts and when it stops
            const still = o.u < 1e-3 || o.u > 1 - 1e-3;
            if (panel.castShadow !== still) { panel.castShadow = still; roll.castShadow = still; }
          };
          o.pose();
          GC.push(o);
          return o;
        };
        for (const x of [-78, -48]) mkGC("north" + x, "x", -70.7, x, 10.6, 20, 33.5, -1);
        // GATE_CURTAINS_S_420 (found in the scan of 24.11.2026): the south gates stand where 30-courts.js puts them (ctx2.shared.southGates -
        // WATER_GATE_N4 moved the gate of the firstborn and the Water Gate to x 30 and 44); until now their curtains hung at the old -48 and
        // -18, on the bare wall, and the two gates had none
        { const SG = ctx2.shared.southGates || { dalk: -78, bech: 30, water: 44 };
          for (const x of [SG.dalk, SG.bech, SG.water]) mkGC("south" + x, "x", 70.7, x, 10.6, 20, 33.5, 1); }
        mkGC("moked", "x", -58.65, -18, 10.4, 20, 36, -1);
        mkGC("nikanor", "z", 98.0, 0, 11.2, 20.7, 34.2, 1);
        mkGC("heichal", "z", 1.65, 0, 10.6, 20, F + 20, 1);
        const ulamGC = mkGC("ulam", "z", 17.75, 0, 20.6, 40, F + 40, 1);
        if (Array.isArray(ctx2.shared.__ulamFrontCut)) ctx2.shared.__ulamFrontCut.push(ulamGC.grp);   // "פתח את האולם" takes it with the front
        ctx2.shared.parochetArt.set(ctx2.shared.parochetArt.mode);   // PAROCHOT_ART_B2: the nine's faces dressed
        // PAROCHOT_PIN_N18 (the user, 24.11.2026: the row's "פרוסות על הפתחים" did not lower the ulam's parochet - the row's own view looks at
        // the opening itself, and a parochet is rolled up while the eye looks through its opening, so it stayed rolled): choosing a reading
        // in the row `pin`s the parochot as chosen - the looking-through rule is suspended until the view has come to the row's target and
        // left it again (or 25 seconds pass); pin = [x, y, z], the row's target
        const GP = ctx2.shared.gateParochot = { mode: "down", list: GC, pin: null, arrived: false, pinT: 0, set(k, pin) { this.mode = k === "up" ? "up" : "down"; this.pin = Array.isArray(pin) ? pin.slice() : null; this.arrived = false; this.pinT = 0; return this.mode; } };
        const SEE = new Vector3();
        const sees = (o) => {
          const cam = ctx2.camera && ctx2.camera.position, tg = ctx2.controls && ctx2.controls.target;
          if (!cam) return false;
          const along = (v) => (o.axis === "x" ? v.x : v.z), across = (v) => (o.axis === "x" ? v.z : v.x);
          const inside = (al, y) => Math.abs(al - o.m) < o.w / 2 + 0.6 && y > o.top - o.h - 0.6 && y < o.top + 0.6;
          const da = across(cam) - o.c;
          if (Math.abs(da) < 1.6 && inside(along(cam), cam.y)) return true;   // the eye in the opening itself
          if (!tg) return false;
          const db = across(tg) - o.c;
          if (Math.abs(db) < 4 && inside(along(tg), tg.y)) return true;   // GATE_SHOWN_300: the view looks at the opening itself (a gate's place)
          if (da * db > 0 || da === db) return false;
          SEE.copy(tg).sub(cam).multiplyScalar(da / (da - db)).add(cam);
          return inside(along(SEE), SEE.y);
        };
        const demoOn = () => (ctx2.shared.demoStops || []).some((d) => { try { return !!(d && typeof d.running === "function" && d.running()); } catch (_) { return false; } });
        // WALK_DOORS_800: פרוכת של פתח עולה לפני ההולך, ויורדת אחרי שעבר, הוא והעין שמאחוריו. wk - [x, הרצפה, z]
        const walkNear = (o, wk) => { const al = o.axis === "x" ? wk[0] : wk[2], ac = (o.axis === "x" ? wk[2] : wk[0]) - o.c; return Math.abs(ac) < 7 && Math.abs(al - o.m) < o.w / 2 + 1.5 && wk[1] > o.top - o.h - 2.5 && wk[1] < o.top; };
        let gcT = 0;
        ctx2.animated.push((t) => {
          const dt = gcT ? Math.min(0.1, Math.max(0, (t - gcT) / 1000)) : 0;
          gcT = t;
          const up = GP.mode === "up", demo = !up && demoOn(), wk = !up && ctx2.shared.walkerAt ? ctx2.shared.walkerAt() : null;
          if (GP.pin) {
            const tg = ctx2.controls && ctx2.controls.target;
            if (!GP.pinT) GP.pinT = t;
            const d = tg ? Math.hypot(tg.x - GP.pin[0], tg.y - GP.pin[1], tg.z - GP.pin[2]) : 0;
            if (d < 1.5) GP.arrived = true;
            else if (GP.arrived || t - GP.pinT > 25000) GP.pin = null;
          }
          for (const o of GC) {
            o.want = up || demo || wk && walkNear(o, wk) || (!GP.pin && sees(o)) ? 1 : 0;
            const d = o.want - o.u;
            if (Math.abs(d) < 1e-4) continue;
            o.u = dt ? o.u + Math.max(-0.9 * dt, Math.min(0.9 * dt, d)) : o.want;
            o.pose();
          }
        });
      }
      // ALIYAH_PAR_218 (the user, 17.11.2026, of the two in the upper storey: "תביא את הלחם שמים והחולקים עליו", "תעשה מתג לשתי השיטות"):
      // "ושתים כנגדן בעליה" (Rav, Ketubot 106a); Rashi: "להבדיל בין עליית היכל לעליית קדשי הקדשים וגם הן במקום אמה טרקסין" (2168:4905);
      // with "וראשי פספסין מבדילים בעליה בין הקדש לבין קדש הקדשים" (Middot 4:5; 89:32). "wall" (the default) - the Tosafot Yom Tov (Middot
      // 4:5; 948:167: "דשתי פרוכות היו מבדילות בעלייה... וא"כ קשיא תרתי למה לי" - and the pispasin for the storey's greater holiness),
      // the Yachin (819:570), the Meleches Shlomo (1210:164: "כדי להפסיק בין שתי עליות"): two parochot an amah apart, from wall to wall,
      // from the storey's floor to its ceiling (67..107; Middot 4:6), over the two below, the row of the pispasin between them; shut. "ls"
      // - the Lechem Shamayim (Middot 4:5; 1145:96): "מ"מ לא היו רחבות כל כך ולא מגיעות בעליה עד הכותלים... שהפספסין יוצאין מן הכתלים
      // בצפון ובדרום ומגיעין עד הבדלת הפרוכת": the parochot in the middle (ten amot wide - a model choice), the pispasin from the walls to
      // them. The weave - as the openings' (without figures).
      {
        const weave = M.plain.clone();
        weave.side = DoubleSide;
        const mkA = (x, w) => {
          const pgeo = new PlaneGeometry(w, 40);
          const uva = pgeo.attributes.uv;
          for (let i = 0; i < uva.count; i++) uva.setXY(i, uva.getX(i) * w, uva.getY(i) * 40);
          const m = new Mesh(pgeo, weave);
          m.rotation.y = Math.PI / 2;
          m.position.set(x, 87, 0);
          m.castShadow = m.receiveShadow = true;
          g.add(m);
          // PAROCHOT_ART_B2: "מעשה חושב" as the devir's - the front (+x after the turn) toward the heichal, a back copy toward the devir
          const fm = M.plain.clone(); fm.side = FrontSide; m.material = fm;
          const back = new Mesh(pgeo.clone().rotateY(Math.PI), fm); back.receiveShadow = true; m.add(back);
          artFaces.push([m, "four", 1], [back, "four", -1]);
          if (ctx2.shared.parochetArt) ctx2.shared.parochetArt.set(ctx2.shared.parochetArt.mode);
          return m;
        };
        const AW = [mkA(PAR_XO, 19.94), mkA(PAR_XI, 19.94)], AL = [mkA(PAR_XO, 10), mkA(PAR_XI, 10)];   // AMAH_GAP_700: גם שתיים שבעלייה - אמה ביניהן
        for (const m of AL) m.visible = false;
        ctx2.shared.aliyahParochot = {
          mode: "wall",
          set(k) {
            this.mode = k === "ls" ? "ls" : "wall";
            const ls = this.mode === "ls";
            for (const m of AW) m.visible = !ls;
            for (const m of AL) m.visible = ls;
            if (ctx2.__pispMid) ctx2.__pispMid.visible = !ls;
            return this.mode;
          }
        };
      }
      // PAR_COUNT_211 (2.0.2; the user, of Yoma 5:1: "תוסיף את שיטת ר' יוסי"): R. YOSE'S SINGLE PAROCHET, a drawn option. "רבי יוסי אומר, לא
      // היתה שם אלא פרכת אחת בלבד" (Mishnah Yoma 5:1). Its place - the Yachin there: "ס"ל דעובי אותה אמה כלפנים"; the Lechem Shamayim (Middot
      // 4:5): "לא מפסקא פרוכת אלא בצד אחד (דהיינו כפי הנראה צד החיצון)" - so it hangs on the HEICHAL'S side of the amah. Its opening - Yoma 51b:
      // "אמר רב חסדא: רבי יוסי היא, דאמר: פיתחא בצפון קאי". In the model the inner parochet (already open at the north, its head bent) moves one
      // amah east and the outer one is put away; "two" brings both back.
      ctx2.shared.parochotCount = {
        mode: "two",
        set(k) {
          const one = k === "one" || k === "meir";   // MEIR_218: R. Meir's one parochet - as R. Yose's ("לעולם כרבי יוסי סבירא ליה")
          this.mode = k === "meir" ? "meir" : k === "rashba" ? "rashba" : one ? "one" : "two";
          parOut.G.visible = !one;
          parIn.G.position.x = one ? -44.5 : PAR_XI;   // AMAH_GAP_700   // PAROCHET_217: its faces, corner, hooks and head with it
          // RASHBA_304: the Rashba in the Rambam - "שהחיצונה פרופה מן הצפון ופנימית מן הדרום": both mirrored about the axis z = 0 (the
          // groups stand at z = 0); the way in by the wall (zo, for the Rid's corner) with them
          const mz = this.mode === "rashba" ? -1 : 1;
          for (const q of [parOut, parIn]) { if (q.zo0 == null) q.zo0 = q.zo; q.G.scale.z = mz; q.zo = mz * q.zo0; }
          parIn.tytI = one ? 1 : 0;   // TYT_218: alone, its corner goes into the heichal; of two, into the amah
          parIn.pose(parFold.mode);
          parFold.near(null);
        }
      };
    }
    // ===== YK_211 (2.0.2; round 211, Batch 1 of tools211/SOURCES_211.md - the Yom Kippur points 2-5) =====
    // What is seen only on Yom Kippur is OFF until its place or its opinions row is chosen (the user: "ברירת מחדל כבוי (נראלי ששיך רק
    // ביוהכ)"): the features rovad4 / kanim / machtot (not timed: they go back when another place is chosen), and the High Priest's walk
    // to between the parochot (ctx2.shared.ykEntry). Every source below was read in the library (book:line).
    await tm_yield();   // LOAD_SLICE_R10
    {
      ctx2.shared.features = ctx2.shared.features || {};
      // SCAN_501 (6): with z - over R. Shemaya's threshold's steps too (his way starts on them, x -7.5: otemRise, 0 in the other reading)
      const FY = (x, z) => F + houseRise(x) + (z == null ? 0 : otemRise(x, z));
      const lblY = (text, x, y, z, size, layers, rim) => ctx2.labels.push({ text, x, y, z, size, box: true, rim: rim || "#e2a400", onTop: true, far: 260, layers });
      const feat = (key, grp, also) => { ctx2.shared.features[key] = { key, timed: false, isOn: () => grp.visible, on: () => { grp.visible = true; if (also) also(true); }, off: () => { grp.visible = false; if (also) also(false); } }; };
      const noP = (m) => { m.userData.noPick = true; return m; };
      const goldRed = new MeshStandardMaterial({ color: 0xf0a060, roughness: 0.34, metalness: 0.5, envMapIntensity: 1.3, emissive: 0x6a2a0c, emissiveIntensity: 0.5 });      // "והיום אדום"
      const goldGreen = new MeshStandardMaterial({ color: 0xe6e07a, roughness: 0.34, metalness: 0.5, envMapIntensity: 1.3, emissive: 0x4a4a10, emissiveIntensity: 0.45 });    // "זהבה ירוק"
      const silverM = new MeshStandardMaterial({ color: 0xe6eaee, roughness: 0.32, metalness: 0.5, envMapIntensity: 1.3, emissive: 0x4a5058, emissiveIntensity: 0.45 });
      const coalV = tm_emberMat();   // EMBER_702: גחלים לוחשות
      const bloodM = new MeshPhysicalMaterial({ color: 0x740509, roughness: 0.28, metalness: 0, envMapIntensity: 0.2, specularIntensity: 0.15, emissive: 0x300205 });   // BLOOD_RED_702: אדום מכל צד
      const incM = tm_ketoretM();   // KETORET_702: אותה קטורת שבבזך של כל יום (עד כאן - צבע שמנת)
      // MIZRAK_A2 (the user: "הוא נראה כספל מאורך, רק מחודד בסופו"): the shared cone with its rod (shared/frag/mizrak.js), of gold, and
      // the blood in it; (x, y, z) - its point. Until now a broad bowl with a flat foot
      //@@include mizrak
      const mizrak = (parent, x, y, z, yaw = 0) => {
        const m = tm_mizrak(M2.gold, { r: 0.15, handleYaw: yaw, bloodMat: bloodM, seg: 28 });
        m.userData.blood.visible = true;
        m.traverse(noP);
        m.position.set(x, y, z);
        parent.add(m);
        return m;
      };
      const part = (grp, geo, mat, x, y, z) => { const m = noP(new Mesh(geo, mat)); m.position.set(x, y, z); m.castShadow = true; grp.add(m); return m; };

      // ---------- 1. THE FOURTH ROVAD (Mishnah Yoma 4:3, 55:33: "ונתנו למי שהוא ממרס בו על הרבד הרביעי שבהיכל... והניחה על הרבד הרביעי
      // שבעזרה"; Yoma 43b, 107:1100: "והכתיב וכל אדם לא יהיה באהל מועד? אמר רב יהודה: תני של היכל"). The user: "תסמן את שניהם" - the two
      // countings that the Tosafot Rid names (2109:135): "אי קדושת היכל ואולם חדא הוא מונה מפתח האולם ולחוץ ואי שתי קדושות הן מונה
      // מפתח ההיכל ולחוץ". (a) blue - from the heichal's doorway outward, in the ulam (the Yachin's words, 762:371: "על השורה הד' שבאבני
      // הרצפה מפתח ההיכל ולחוץ"); (b) orange - from the ulam's doorway outward (the Tosafot Yom Tov for the Bartenura, 898:130: "דאולם
      // והיכל חדא קדושה ואולם נמי אוהל מועד מיקרי"; the Meiri, 2199:386: "באותו תחום שבין האולם למזבח"). A row's breadth is not
      // stated: one amah (a model choice); rows 1-3 pale, the fourth strong; a priest with the bowl stands on each ("ושם עומד הממרס
      // בו", Bartenura 582:168).
      {
        const R4 = new Group();
        R4.name = "rovad4";
        R4.visible = false;
        g.add(R4);
        ctx2.layers.rovad4 = R4;
        const mk = (col, op) => new MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false });
        const A1 = mk(0x2f7fe0, 0.66), A0 = mk(0x2f7fe0, 0.17), B1 = mk(0xf08a1c, 0.7), B0 = mk(0xf08a1c, 0.18);
        const strip = (parent, mat, x0, x1, y, zw) => { const m = noP(new Mesh(new BoxGeometry(x1 - x0 - 0.05, 0.04, zw), mat)); m.position.set((x0 + x1) / 2, y + 0.03, 0); m.renderOrder = 6; parent.add(m); };
        const UF = F + 0.07;   // the ulam's paving lies 0.07 over the block
        for (let i = 0; i < 4; i++) strip(R4, i === 3 ? A1 : A0, 1.5 + i, 2.5 + i, UF + 0.005, 10);           // (a): the ulam's floor, x 1.5..12.5
        const bFlat = new Group(), bRam = new Group(), figA = new Group(), figB = new Group();
        R4.add(bFlat, bRam, figA, figB);
        for (let i = 0; i < 4; i++) strip(bFlat, i === 3 ? B1 : B0, 17.5 + i, 18.5 + i, F, 10);               // (b): the top landing (four amot in the Bartenura's and the Tiferet Yisrael's steps)
        for (let i = 0; i < 8; i++) strip(bRam, i >= 6 ? B1 : B0, 17.5 + i * 0.5, 18 + i * 0.5, F - i * 0.5, 10);   // the Rambam's steps: treads of half an amah, two to a row
        const PPL = typeof tm_people === "function" ? tm_people(ctx2) : null, WEST = -Math.PI / 2;
        if (PPL) {
          PPL.crowd(figA, [[5, 0, WEST]], { y: UF, s: 1.4, pose: "stand", kind: "kohen", robe: 0xf1ede2, tone: () => 1, name: "memares-a" });
          PPL.crowd(figB, [[21, 0, WEST]], { y: F, s: 1.4, pose: "stand", kind: "kohen", robe: 0xf1ede2, tone: () => 2, name: "memares-b" });
        }
        mizrak(figA, 5 - 0.62, UF + 1.75, 0, 0);   // held before him, its point down, the rod toward his hands (MIZRAK_A2: it cannot stand)
        mizrak(figB, 21 - 0.62, F + 1.75, 0, 0);
        const stepsNow = () => { const r = !!(ctx2.shared.ulamSteps && ctx2.shared.ulamSteps.mode === "rambam"); bRam.visible = r; bFlat.visible = !r; figB.position.set(r ? -0.25 : 0, r ? -3.0 : 0, 0); };
        stepsNow();
        if (ctx2.shared.ulamSteps) { const s0 = ctx2.shared.ulamSteps.set; ctx2.shared.ulamSteps.set = function (m) { s0.call(this, m); stepsNow(); }; }
        // (c) green - THE FIREPAN'S ROVAD, counted from his coming down the ramp (TYT_KEVESH; the user, 08:33: "למה לא?"): the Tosafot Yom
        // Tov (898:133): "לכאורה היינו דבין רישא לסיפא דברישא הוא מונה מהיכל ולחוץ והכא מונה מירידתו מן הכבש והוא פונה למול ההיכל" - he
        // comes down in the ramp's middle (Yoma 4:5, 55:35: "והיום כהן גדול עולה באמצע ויורד באמצע"), turns to face the heichal (west),
        // and the fourth row from there; the firepan of coals lies on it. Where the counting starts and the rows' length - model choices.
        {
          // In the model the ramp's foot reaches the building south of it (the south chambers): he steps off the ramp on its WEST side,
          // by its foot, his face to the heichal, and the rows are counted from the ramp's west edge (x 47.5) - model choices.
          const C1 = mk(0x2fa84f, 0.7), C0 = mk(0x2fa84f, 0.18), cG = new Group(), XF = 47.5 + 3, ZF = 42.6 - 3.1;
          R4.add(cG);
          for (let i = 0; i < 4; i++) { const m = noP(new Mesh(new BoxGeometry(0.95, 0.04, 4), i === 3 ? C1 : C0)); m.position.set(XF - 3.5 - i, AZ + 0.03, ZF); m.renderOrder = 6; cG.add(m); }
          const mq = new Group();
          mq.position.set(XF - 6.5, AZ + 0.05, ZF);
          mq.rotation.y = Math.PI / 2;
          cG.add(mq);
          part(mq, tm_vkPan(0.46, 0.18, 0, 0.11, -1.23, 0.024, { D: 0.56, T: 0.018, ring: true }), goldRed, 0, 0, 0);   // VESSEL_KIT_702
          part(mq, tm_vkCoals(0.39, 0.49, 0.11, 90, 13), coalV, 0, 0.026, 0);
          lblY("הרובד הרביעי של המחתה — ״מירידתו מן הכבש״ (תוספות יום טוב: ״לכאורה״)", XF - 6.5, AZ + 3.0, ZF, 1.0, ["rovad4"], "#2fa84f");
          // the ramp goes with the altar: its place in the court (ctx2.shared.altarPlace - the Tannaim's dispute; the ramp's numbers
          // above are in the altar's own frame, which the place moves by dz in z: 12.5 for the Mishnah, the default) and R. Yose's first
          // altar (ctx2.shared.altarMeasures: the ramp 2 east and 4 north) - the counting, its firepan and its label go with its foot
          const am = ctx2.shared.altarMeasures, ap = ctx2.shared.altarPlace, gLbl = ctx2.labels[ctx2.labels.length - 1];
          const gBase = [gLbl.x, gLbl.y, gLbl.z];
          const syncG = () => {
            const y = !!am && (am.mode === "yose" || am.current === "yose"), dz = (ap && ap.dz && ap.dz[ap.current]) || 0;
            const dx = y ? 2 : 0, z = dz + (y ? -4 : 0), ox = gLbl.x, oy = gLbl.y, oz = gLbl.z, fy = ctx2.shared.floorY;
            let yy = 0;   // the court's paving there is a little higher than AZ (16.3 by the ramp's foot): the rows lie on it
            if (typeof fy === "function") { const h = fy(XF - 5 + dx, AZ + 4, ZF + z); if (isFinite(h) && h >= AZ - 0.01 && h < AZ + 1.5) yy = h - AZ; }
            cG.position.set(dx, yy, z);
            gLbl.x = gBase[0] + dx; gLbl.y = gBase[1] + yy; gLbl.z = gBase[2] + z;
            let lg = null;
            try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
            if (lg) for (const spr of lg.children) {
              if ((spr.userData && spr.userData.label === gLbl) || (Math.abs(spr.position.x - ox) < 1e-3 && Math.abs(spr.position.y - oy) < 1e-3 && Math.abs(spr.position.z - oz) < 1e-3)) { spr.position.set(gLbl.x, gLbl.y, gLbl.z); break; }
            }
          };
          if (am && typeof am.set === "function") { const s0 = am.set; am.set = function (...q) { const r = s0.apply(this, q); syncG(); return r; }; }
          if (ap && typeof ap.set === "function") { const s1 = ap.set; ap.set = function (...q) { const r = s1.apply(this, q); syncG(); return r; }; }
          syncG();
        }
        lblY("הרובד הרביעי — ״מפתח ההיכל ולחוץ״", 5, F + 4.7, 0, 1.0, ["rovad4"], "#2f7fe0");
        lblY("הרובד הרביעי — ״מפתח האולם ולחוץ״", 21, F + 4.7, 0, 1.0, ["rovad4"], "#f08a1c");
        feat("rovad4", R4);
      }

      // ---------- 2. THE GOLDEN STANDS (Mishnah Yoma 5:3-4, 55:40-41: "יצא והניחו על כן הזהב שבהיכל... יצא והניחו על כן השני שהיה
      // בהיכל. רבי יהודה אומר, לא היה שם אלא כן אחד בלבד"; Yoma 55b, 107:1444). Where in the heichal, their form and height are not
      // stated in the Mishnah. KANIM_NORTH_D (fix-d, 22.11.2026 - the user's decision 138 א): IN THE NORTH of the heichal, before the
      // parochet - the Tosafot Yom Tov, Tzurat Beit HaMikdash HaSheni, siman 55 (book 6028 line 66): "שני כני זהב היו בהיכל שכ"ג היה מניח
      // עליהם ביה"כ דם הפר ודם השעיר בצאתו מבית קדש הקדשים (יומא פ"ה מ"ג ד). ומסתברא דבצפון היו (ע"ש מ"ה)". (Until now a little south of
      // the middle.) Their distance from the middle, form and height - model choices. ctx2.shared.kanim.set(1 | 2).
      {
        const KN = new Group(), second = new Group(), oneG = new Group();
        KN.name = "kanim";
        KN.visible = false;
        oneG.visible = false;
        g.add(KN);
        KN.add(second, oneG);
        ctx2.layers.kanim = KN;
        ctx2.layers.kanimTwo = second;
        ctx2.layers.kanimOne = oneG;
        const KX = -43.3, KZ = [-2.3, -3.9], KH = 1.5, ky = FY(KX);   // KAN_CLEAR_420 (the user 24.11.2026: "אם השלחנות בקריאת שמוע, הכן נכנס בתוכם"): x -43.3, in the 2.5 amot before the parochet - Solomon's west column of tables (north-south) stands at -42..-41 (-42 until now)   // KANIM_NORTH_D: z -2.3 / -3.9 (were +2.3 / +3.9)
        const stand = (parent, z) => {
          // MIZRAK_A2: its top a narrow ring with a hollow under it, the mizrak's point down in it, held by its sides at the ring ("שוליהן
          // חדין" - it cannot stand on a flat top), most of it seen above; until now a broad flat top and the bowl on it. The ring and the
          // hollow - model choices
          noP(H2.lathe(parent, [[0, 0], [0.34, 0], [0.36, 0.05], [0.2, 0.12], [0.09, 0.2], [0.07, KH * 0.5], [0.11, KH * 0.56], [0.07, KH * 0.62], [0.08, KH - 0.16], [0.105, KH - 0.05],
            [0.095, KH], [0.066, KH - 0.004], [0.03, KH - 0.12], [0, KH - 0.125]], M2.gold, KX, ky, z, 22));
          mizrak(parent, KX, ky + KH - 0.004 - 0.066 * 2.6, z, -Math.PI / 2);   // where its side meets the ring (radius 0.066; 2.6 - its height to its radius)
        };
        stand(KN, KZ[0]);
        stand(second, KZ[1]);
        lblY("כן הזהב — דם הפר", KX, ky + KH + 0.95, KZ[0] + 0.9, 0.8, ["kanim", "kanimTwo"]);   // NOTE 9 (U-57, 3): nearer the stands
        lblY("הכן השני — דם השעיר", KX, ky + KH + 0.6, KZ[1] - 1.0, 0.8, ["kanim", "kanimTwo"]);
        lblY("כן אחד בלבד — רבי יהודה", KX, ky + KH + 0.8, KZ[0], 0.8, ["kanim", "kanimOne"]);
        ctx2.shared.kanim = { count: 2, set(n) { this.count = n === 1 ? 1 : 2; second.visible = this.count === 2; oneG.visible = this.count === 1; } };
        feat("kanim", KN);
      }

      // ---------- 3. THE THREE FIREPANS (Mishnah Yoma 4:4, 55:34: "בכל יום היה חותה בשל כסף ומערה בתוך של זהב, והיום חותה בשל זהב
      // ובה היה מכניס. בכל יום חותה בשל ארבעת קבין ומערה בתוך של שלשת קבין... בכל יום היתה כבדה, והיום קלה. בכל יום היתה ידה קצרה,
      // והיום ארכה. בכל יום היה זהבה ירוק, והיום אדם"; Yoma 44b, 107:1129-1130: "גלדה עבה, והיום רך"; "והיום היה לה ניאשתיק" - Rashi
      // 2157:1718 "טבעת בראשה"). Side by side on the court's floor by the altar's south-west corner, only to be compared: their
      // measures in amot, the forms and the place - model choices.
      {
        const MG = new Group();
        MG.name = "machtot";
        MG.visible = false;
        g.add(MG);
        ctx2.layers.machtot = MG;
        const MX = 82.0, MY = AZ, MZ = [30.4, 32.0, 33.6];   // PANS_OPEN_603 (יוני, 14.12.2026): על רצפת העזרה הפתוחה, בין המזבח לכותל המזרחי (עד 6.0.2 ‏x 39 בפינת המזבח, והיד הארוכה נסתרה). המקום - בחירת מודל   // PANS_OFF_LID_503 (הערות יוני 12.2026, ב2 24: ״היום זה יושב על מכסה הכיור״ - מכסה הבור של המוכני, x 35.1..39.5, z 20.8..25.1): שלוש אמות צפונה ממנו
        // (the pans lie along x, their handles to the west)
        const one = (z, mat, w, d, h, th, handle, coals, ring) => {
          const q = new Group();
          q.position.set(MX, MY, z);
          q.rotation.y = Math.PI / 2;          // the pan's own z -> the world's x; its handle (toward -z) -> the west
          MG.add(q);
          // VESSEL_KIT_702: כלי שיש לו פינות, שפה ובית יד, וגחלים ממש; עובי הדופן, אורך היד והטבעת - לפי הסוגיה, כמו שהיו
          part(q, tm_vkPan(w, h, 0, h * 0.62, -d / 2 - handle, 0.024, { D: d, T: th, ring }), mat, 0, 0, 0);
          if (coals) part(q, tm_vkCoals(w - 2 * th - 0.03, d - 2 * th - 0.03, h * 0.62, 90, 5 + Math.round(z)), coalV, 0, 0.026, 0);
        };
        one(MZ[0], silverM, 0.5, 0.62, 0.2, 0.045, 0.34, false, false);      // every day: of silver, four kav
        one(MZ[1], goldGreen, 0.46, 0.56, 0.18, 0.045, 0.34, true, false);    // every day: of gold, three kav, thick, a short handle
        one(MZ[2], goldRed, 0.46, 0.56, 0.18, 0.018, 0.95, true, true);       // the day's: of red gold, three kav, thin, a long handle, the ring
        // PAN_NUMBERS_211 (the understandability review, U-46): from the place's eye each label, floating over its pan, stood beside the
        // NEXT pan (and the Yom Kippur one's beside the shitin's slab) - a pupil read all three wrongly. Each pan has a small number
        // plate right on it now, and each label opens with its pan's number.
        lblY("1 · בכל יום — של כסף, ארבעת קבין", MX + 0.3, MY + 0.95, MZ[0], 0.4, ["machtot"]);
        lblY("2 · בכל יום — של זהב, שלושת קבין", MX + 0.3, MY + 1.4, MZ[1], 0.4, ["machtot"]);
        lblY("3 · ביום הכיפורים — זהב אדום, ידה ארוכה", MX + 0.3, MY + 1.85, MZ[2], 0.4, ["machtot"]);
        ["1", "2", "3"].forEach((n, i) => lblY(n, MX, MY + 0.42, MZ[i], 0.3, ["machtot"]));
        // by the altar's west face wherever its place in the court is (ctx2.shared.altarPlace: drawn for the Mishnah's, dz 12.5)
        {
          const ap = ctx2.shared.altarPlace, L3 = ctx2.labels.slice(-3), B3 = L3.map((l) => l.z);
          const syncM = () => {
            const z = 0;   // PANS_OPEN_603: במקומן החדש אינן ליד המזבח, ואינן זזות עמו
            MG.position.z = z;
            let lg = null;
            try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
            L3.forEach((l, i) => {
              const oz = l.z;
              l.z = B3[i] + z;
              if (lg) for (const spr of lg.children) {
                if ((spr.userData && spr.userData.label === l) || (Math.abs(spr.position.x - l.x) < 1e-3 && Math.abs(spr.position.y - l.y) < 1e-3 && Math.abs(spr.position.z - oz) < 1e-3)) { spr.position.z = l.z; break; }
              }
            });
          };
          if (ap && typeof ap.set === "function") { const s1 = ap.set; ap.set = function (...q) { const r = s1.apply(this, q); syncM(); return r; }; }
          syncM();
        }
        feat("machtot", MG);
      }

      // ---------- 4. THE HIGH PRIEST'S WAY TO BETWEEN THE PAROCHOT, WALKED (Mishnah Yoma 5:1, 55:38; the user: "מצוין"). The priest of
      // the wicket's walk (KOH) in a white sash, the firepan in his right hand and the spoon in his left. Two parochot (the default):
      // "בין המזבח למנורה היה מהלך, דברי רבי יהודה" (Yoma 51b, 107:1318-1319: "פיתחא בדרום קאי"; so the Tosefta, Yoma 2:11) - to the
      // outer parochet's opening in the south, between the two northward, and in by the inner one's opening. One parochet (R. Yose,
      // the row "הפרוכות — שתיים או אחת"): "ויש אומרים: בין שלחן לכותל... רבי יוסי היא, דאמר: פיתחא בצפון קאי". THE EYE DOES NOT ENTER
      // the Holy of Holies and the cloud stays (the model's rule): he goes into it and is seen no more; "יצא ובא לו בדרך בית כניסתו" -
      // backward, his face to the Holy of Holies (the Meiri, 2199:419: "שהיה יוצא אחורנית ופניו כלפי קדש הקדשים") - "ומתפלל תפלה קצרה
      // בבית החיצון". His hands are empty then: the spoon and the pan stay inside until he comes for them (Yoma 7:4). The speed, the
      // eye's way, where he stands to pray - model choices.
      {
        const Y = { t0: -1, mode: "two" };
        let props = null;
        // PAN_REST_800 (דיווח שהעביר יוני, 29.12.2026: ״המחתה נראית כאילו נופלת מידו... צריך שיניח אותה בנחת על הארץ״): המחתה שבידו והמחתה שעל האבן - אותה בנייה, והציר (0) - על בית היד, במקום האחיזה.
        // בית היד עובר בתוך האגרוף (fists; עד כאן - עשירית אמה מתחתיו). PANZ - מן האחיזה אל אמצע המחתה
        const PANZ = 0.66, PAN_H = 0.09;
        const mkPan = () => { const r = new Group();   // VESSEL_KIT_702: ״והיום ארכה״, ״רך״, ״והיום היה לה ניאשתיק״
          part(r, tm_vkPan(0.4, 0.13, PANZ, PAN_H, PANZ - 1.165, 0.022, { D: 0.46, T: 0.018, ring: true }), goldRed, 0, -PAN_H, 0);
          part(r, tm_vkCoals(0.34, 0.4, 0.075, 84, 9), coalV, 0, 0.022 - PAN_H, PANZ); return r; };
        // KAF_GRIP_700 (יוני, 19.12.2026: ״כהן בקטורת״ - היד אוחזת את הכף בפינה, בקצה האצבעות): בית היד של הכף עובר באמצע היד הסגורה. המידות - בחירת מודל. KAF_STEPS_800: בית היד ארוך מעט יותר
        // מאחור - ראשו מגיע ״לבין אצילי ידיו״. KAFZ - מן האחיזה אל אמצע הקערה, KAF_END - אל ראש בית היד
        const KAFZ = 0.38, KAF_END = -0.18, KAF_R = 0.146;
        const mkKaf = () => { const l = new Group(), vg = tm_vgold(M2.gold);   // VESSEL_KIT_702: כף שיש לה בית יד עגול, ראש, וקערה עמוקה
          part(l, mergeGeometries([tm_vkTube([[0, 0, KAF_END + 0.012], [0, 0, 0.04], [0, 0, 0.2], [0, -0.004, 0.265]], (u) => 0.02 * (1 - 0.18 * u), { seg: 12, rad: 12 }), new SphereGeometry(0.027, 14, 10).translate(0, 0, KAF_END)]), vg, 0, 0, 0);
          part(l, tm_vkDish(KAF_R, 0.085, 0.085), vg, 0, -0.045, KAFZ);
          const heap = part(l, tm_moundG(0.11, 3, 34), incM, 0, 0.045, KAFZ);   // MOUND_702: ערמה של קטורת (עד כאן כדור חלק)
          heap.scale.set(1, 0.55, 1); l.userData.heap = heap; return l; };
        const mkProps = () => {
          const r = mkPan(), l = mkKaf();
          r.rotation.x = l.rotation.x = 1.55;   // (the forearm lies forward: the hand's frame back to his own)
          return { r, l, heap: l.userData.heap };
        };
        const E = (x, h) => F + houseRise(Math.min(-4.5, x)) + h;
        const NORTH = Math.PI, WESTY = -Math.PI / 2;
        // YK_PACE_501 (the open item of 4.8.7, 14 ב: "קו בין שני צעדים... בין הפרוכות"): at the turn into the amah between the parochot
        // he went 6.8 amot a second (12.43 -> 12.6); now 2.7 (-> 12.85), as the walk before and after it
        const PATH = {
          // GAP_ARM_700 (סריקת פייבל, 20.12.2026: ביציאה מקודש הקדשים, בפנייה אל בין הפרוכות, הזרוע נגעה בפרוכת החיצונה - עד 0.013, בשנייה
          // 56.7 של ההדגמה; ברשב״א, כתמונת ראי, 0.003): הפנייה מעט מערבה - x ־45.04 ו־־45.06 (היו ־45 ו־־45.02); שם הפרוכת הפנימית פתוחה
          two: [[0, -7.5, 1.2], [3, -17, 2.8], [7.5, -33.5, 3.3], [8.87, -37.17, 4.25], [9.34, -38.37, 4.79], [9.82, -39.34, 5.69], [10.65, -40.75, 7.52], [10.93, -41.3, 8.05], [11.2, -41.98, 8.38], [11.48, -42.73, 8.55], [11.75, -43.4, 8.5], [12.0, -43.85, 8.45], [12.3, -44.3, 8.4], [12.6, -44.7, 8.25], [12.9, -44.95, 7.8], [13.2, -45, 7.1], [17.0, -45, -6.3], [17.3, -45.04, -7.3], [17.6, -45.06, -8.1], [17.9, -45.3, -8.3], [18.2, -46.1, -8.3], [18.48, -46.6, -8.1], [18.62, -46.8, -7.6], [19.6, -46.8, -5.6]],   // PAN_CLEAR_700 (למטה): הפנייה אל בין הפרוכות ומהן - באלכסון
          one: [[0, -7.5, -1.2], [1.6, -11.5, -6.6], [2.05, -12.6, -7.5], [2.52, -14, -8.05], [3.09, -15.8, -8.35], [3.95, -18.5, -8.8], [4.89, -21.5, -9.2], [11.84, -43.6, -9.2], [12.2, -44.75, -9.2], [12.38, -45.05, -9.1], [12.57, -45.27, -8.8], [12.75, -45.35, -8.3], [15.8, -45.35, -0.5], [16.6, -46.95, 0]],
          // MEIR_218 (the user, 17.11.2026: "יש להוסיף גם את דעת ר' מאיר"; "רבי מאיר הוא עוד שיטה"): "רבי מאיר אומר: בין שלחן למזבח" (Yoma
          // 51b; 107:1318); "לעולם כרבי יוסי סבירא ליה" (1320) - the opening in the north, one parochet (the Meiri, 2199:464; the Tosafot Yom
          // Tov, 898:156: "אליבא דר"מ דס"ל כר' יוסי שלא היה אלא פרוכת אחת"). His way: west between the table and the altar, past the table
          // turned north, along the north wall to the opening (the Ritva, 1940:789: "שבא מדרום המזבח ונכנס בין השלחן שבצפון ולמזבח ויוצא
          // ונכנס בפתח שבצפון"); inside as R. Yose's
          // MEIR_TABLES_305: by Rashi (Yoma 51b) among Solomon's ten - "הלכך מפסקי שולחנות את הדרך ולא מתעייל ליה בין שולחן לכותל",
          // and "שאין המזבח מכוון כנגד השולחן אלא משוך קימעא כלפי חוץ": north of the altar (its west face x -32.75), between it and the
          // east row's southern head (its east face -34; ALTAR_EAST_305), west along the heads (z 0), between the west row (-42) and the
          // parochet north to the opening, and in as before (2.75 s later). The same way clears the tables east-west. Until 2.0.13 he
          // went west along z -3.4 and turned north past Moses' table (one table)
          // KANIM_CLEAR_503 (הסריקה 12.2026, ב2 51; הערות יוני, ב2 40: ״שהכהן לא נתקע בכן״): לרבי מאיר הוא הלך צפונה ב־x ־43.3 - דרך שני כני הזהב (x ־43.3, z ־2.3, ־3.9);
          // עכשיו ב־x ־44.4, בין הכנים לפרוכת
          meir: [[0, -7.5, -1.2], [2.6, -15.5, -1.3], [7.0, -29.5, -1.3], [8.0, -32.3, -1.35], [8.45, -33.2, -1.25], [8.85, -33.4, -0.6], [9.25, -33.4, 0.55], [9.7, -34.5, 0.7], [11.5, -40.0, 0.7], [12.4, -42.7, 0.65], [12.85, -42.45, -0.4], [13.9, -42.45, -4.6], [14.4, -43.35, -5.4], [14.9, -43.8, -6.6], [15.3, -43.9, -8.0]   /* AMAH_GAP_700 (פייבל: הגוף עבר בבסיסי כני הזהב; ובין הכנים לפרוכת יש רק 0.78 - צר מגופו): ממזרח לכנים (x ‏-42.45, בינם לבין השולחנות; עוד 0.15 מן הכן - המחתה עוברת ליד ראשו), ומצפון להם אל הפרוכת */, [15.55, -44.6, -8.6], [15.82, -44.75, -8.7], [16.04, -44.9, -8.6], [16.2, -45.2, -8.3], [16.35, -45.35, -7.57], [19.35, -45.35, -0.5], [20.15, -46.95, 0]]
        };
        const BACK = {
          two: [[26.0, -45.0, 3.0, NORTH], [28.0, -45.0, 8.5, NORTH], [28.8, -43.6, 8.5, WESTY], [30.0, -41.6, 7.0, WESTY]],
          one: [[20.0, -45.35, -5.0, 0], [21.2, -45.35, -8.9, 0], [22.0, -43.5, -9.2, WESTY], [23.2, -41.6, -8.4, WESTY]],
          meir: [[23.55, -45.35, -5.0, 0], [24.75, -45.35, -8.9, 0], [25.55, -43.5, -9.2, WESTY], [26.75, -41.0, -6.6, WESTY]]   // MEIR_TABLES_305: 2.75 later
        };
        const KEYS = {
          two: [
            [0, [-5.6, E(-5.6, 3.6), -1.6], [-12, E(-12, 2.4), 1.8]],
            [3.0, [-11.0, E(-11, 3.6), -0.6], [-19, E(-19, 2.3), 2.8]],
            [7.5, [-26.5, E(-26.5, 3.7), 0.2], [-35, E(-35, 2.3), 3.4]],
            [9.3, [-33.5, E(-33.5, 3.7), 1.4], [-41, E(-41, 2.3), 6.2]],
            [10.8, [-38.5, E(-38.5, 3.7), 4.2], [-44.6, E(-44.6, 2.3), 9.0]],
            [12.2, [-41.8, E(-41.8, 3.5), 7.6], [-45.0, E(-45, 2.3), 8.2]],
            [13.2, [-44.1, E(-44.1, 3.4), 8.95], [-45.0, E(-45, 2.3), 3.5]],
            [14.2, [-44.86, E(-45, 3.3), 8.9], [-45.0, E(-45, 2.3), -9]],
            [15.4, [-44.98, E(-45, 3.3), 8.4], [-45.0, E(-45, 2.3), -9]],     // (a key more: the curve swung west of the amah's middle, into the inner parochet)
            [19.0, [-44.98, E(-45, 3.3), 5.5], [-45.25, E(-45, 2.3), -9.3]],
            [21.4, [-44.98, E(-45, 3.3), 5.5], [-45.25, E(-45, 2.3), -9.3]],
            [22.8, [-44.9, E(-45, 3.3), 8.9], [-45.0, E(-45, 2.3), 2]],
            [24.2, [-43.4, E(-43.4, 3.4), 8.85], [-44.9, E(-45, 2.3), 8.6]],
            [25.6, [-39.5, E(-39.5, 3.6), 4.5], [-44.6, E(-44.6, 2.3), 9.0]],
            [29.5, [-37.8, E(-37.8, 3.6), 3.4], [-42.0, E(-42, 2.3), 7.0]],
            [31.5, [-37.8, E(-37.8, 3.6), 3.4], [-42.0, E(-42, 2.3), 7.0]]
          ],
          one: [
            [0, [-5.6, E(-5.6, 3.6), 2.2], [-11, E(-11, 2.4), -4.5]],
            [2.5, [-9.0, E(-9, 3.6), -3.0], [-17, E(-17, 2.3), -8.8]],
            [7.0, [-22.0, E(-22, 3.7), -5.2], [-31, E(-31, 2.3), -8.8]],
            [11.0, [-36.5, E(-36.5, 3.7), -3.6], [-44.3, E(-44.3, 2.3), -9.0]],
            [13.0, [-40.6, E(-40.6, 3.5), -7.4], [-45.2, E(-45, 2.3), -9.1]],
            [18.4, [-40.9, E(-40.9, 3.5), -7.2], [-45.2, E(-45, 2.3), -9.1]],
            [19.6, [-38.5, E(-38.5, 3.6), -4.0], [-44.4, E(-44.4, 2.3), -9.0]],
            [24.4, [-37.6, E(-37.6, 3.6), -3.2], [-42.0, E(-42, 2.3), -7.6]],
            [26.4, [-37.6, E(-37.6, 3.6), -3.2], [-42.0, E(-42, 2.3), -7.6]]
          ],
          meir: [   // MEIR_TABLES_305: the eye behind him and a little up - the altar and the rows' heads, the way between them, the corridor
            [0, [-5.6, E(-5.6, 3.6), 1.0], [-12, E(-12, 2.4), -1.6]],
            [2.8, [-10.0, E(-10, 3.6), 0.4], [-18, E(-18, 2.3), -1.6]],
            [6.8, [-21.5, E(-21.5, 4.4), 2.6], [-31.5, E(-31.5, 1.8), -1.6]],
            [8.8, [-27.0, E(-27, 4.8), 4.2], [-34.2, E(-34.2, 1.6), -0.8]],
            [10.6, [-30.5, E(-30.5, 4.6), 5.0], [-39.5, E(-39.5, 1.8), 0.2]],
            [12.6, [-36.5, E(-36.5, 4.4), 4.4], [-43.6, E(-43.6, 2.0), -1.0]],
            [14.6, [-39.8, E(-39.8, 3.8), -1.6], [-44.6, E(-44.6, 2.3), -8.0]],
            [16.15, [-40.6, E(-40.6, 3.5), -7.4], [-45.2, E(-45, 2.3), -9.1]],
            [21.65, [-40.9, E(-40.9, 3.5), -7.2], [-45.2, E(-45, 2.3), -9.1]],
            [22.85, [-38.5, E(-38.5, 3.6), -4.0], [-44.4, E(-44.4, 2.3), -9.0]],
            [27.65, [-37.6, E(-37.6, 3.6), -3.2], [-42.0, E(-42, 2.3), -7.6]],
            [29.65, [-37.6, E(-37.6, 3.6), -3.2], [-42.0, E(-42, 2.3), -7.6]]
          ]
        };
        const C0 = "״נטל את המחתה בימינו ואת הכף בשמאלו. היה מהלך בהיכל״ (יומא ה, א)";
        // YK_CAPS_211 (the understandability review, U-24; told to the user, 15.11.2026 18:36): (1) THIS IS THE SECOND TEMPLE - the Mishnah's
        // "עד שהוא מגיע לארון... בין שני הבדים" was shown as it stands, and a pupil learned that an ark stood there. The Mishnah's own
        // next words are shown now - "משנטל הארון, אבן היתה שם מימות נביאים ראשונים, ושתיה היתה נקראת, גבוהה מן הארץ שלש אצבעות, ועליה
        // היה נותן" (Yoma 5:2; 55:39) - and the Gemara's "מקום ארון" (Yoma 52b; 107:1349). (2) the captions were too short to read (22
        // words of Mishnah for under six seconds): the long one is two captions, the earlier ones start sooner, and the High Priest stays
        // inside longer (HOLD written seconds: the eye waits, and everything after it moves on by as much).
        const C_ARON = "״הגיע לצפון, הופך פניו לדרום, מהלך לשמאלו עם הפרכת עד שהוא מגיע לארון״ — ובבית שני: ״מקום ארון״ (יומא נב:)";
        const C_EVEN = "בתוך קודש הקדשים: ״משנטל הארון, אבן היתה שם מימות נביאים ראשונים, ושתיה היתה נקראת, גבוהה מן הארץ שלש אצבעות, ועליה היה נותן״ (יומא ה, ב)";
        const C_IN = "״צבר את הקטרת על גבי גחלים, ונתמלא כל הבית כלו עשן״";
        const C_OUT = "״יצא ובא לו בדרך בית כניסתו, ומתפלל תפלה קצרה בבית החיצון, ולא היה מאריך בתפלתו, שלא להבעית את ישראל״";
        const MEIR_EW_T = 12.6;   // MEIR_TABLES_305: the second answer's caption - the tables turn east-west
        const HOLD = { two: 4, one: 4.6, meir: 4.6 }, HOLD_FROM = { two: 21.4, one: 18.4, meir: 21.65 };   // (meir 18.9 until 2.0.13)
        for (const k of ["two", "one", "meir"]) {
          const h = HOLD[k], K = KEYS[k], i = K.findIndex((q) => q[0] === HOLD_FROM[k]);
          KEYS[k] = K.slice(0, i + 1).concat([[HOLD_FROM[k] + h, K[i][1], K[i][2]]], K.slice(i + 1).map((q) => [q[0] + h, q[1], q[2]]));
          BACK[k] = BACK[k].map((q) => [q[0] + h, q[1], q[2], q[3]]);
        }
        // RASHBA_304: the Tanna Kamma's walk (with its hold), mirrored north-south: z -> -z, a yaw a -> PI - a
        PATH.rashba = PATH.two.map((q) => [q[0], q[1], -q[2]]);
        BACK.rashba = BACK.two.map((q) => [q[0], q[1], -q[2], q[3] == null ? q[3] : Math.PI - q[3]]);
        KEYS.rashba = KEYS.two.map((q) => [q[0], [q[1][0], q[1][1], -q[1][2]], [q[2][0], q[2][1], -q[2][2]]]);
        HOLD.rashba = HOLD.two;
        const CAPS = {
          // RASHBA_304
          rashba: [[0, C0], [4.0, "הרשב״א בדעת הרמב״ם: ״וכי נפיק נפיק מן הצפון״ (בכסף משנה, עבודת יום הכפורים ד, ב) — ולכן הדרך בהיכל, בצד צפון"],
                [7.6, "״עד שמגיע לבין שתי הפרכות המבדילות בין הקדש ובין קדש הקדשים, וביניהן אמה״"],
                [10.6, "״אלא שהחיצונה פרופה מן הצפון ופנימית מן הדרום״ (הרשב״א)"],
                [13.2, "מהלך ביניהן, עד שמגיע לדרום"],
                [16.2, "הגיע לדרום, הופך פניו לצפון, ומהלך עם הפרכת עד מקום הארון — ובבית שני: ״מקום ארון״ (יומא נב:)"],
                [20.4, C_EVEN], [20.4 + 4.2, C_IN], [24.2 + HOLD.two, C_OUT]],
          two: [[0, C0], [4.0, "״בין המזבח למנורה היה מהלך, דברי רבי יהודה״ (יומא נא:)"],
                [7.6, "״עד שמגיע לבין שתי הפרכות המבדילות בין הקדש ובין קדש הקדשים, וביניהן אמה״"],
                [10.6, "״החיצונה היתה פרופה מן הדרום, והפנימית מן הצפון״"],
                [13.2, "״מהלך ביניהן, עד שמגיע לצפון״"],
                [16.2, C_ARON],
                [20.4, C_EVEN], [20.4 + 4.2, C_IN], [24.2 + HOLD.two, C_OUT]],
          one: [[0, C0], [3.2, "״ויש אומרים: בין שלחן לכותל... רבי יוסי היא, דאמר: פיתחא בצפון קאי״ (יומא נא:)"],
                [9.0, "״רבי יוסי אומר, לא היתה שם אלא פרכת אחת בלבד״ — ופתחה בצפון"],
                [12.4, C_ARON.replace("״הגיע לצפון, הופך", "״הופך")],
                [16.4, C_EVEN], [16.4 + 4.2, C_IN], [19.4 + HOLD.one, C_OUT]],
          meir: [[0, C0], [2.8, "״רבי מאיר אומר: בין שלחן למזבח״ — ״לעולם כרבי יוסי סבירא ליה״: הפתח בצפון (יומא נא:)"],
                [5.2, "״שולחנות צפון ודרום מונחין, ומפסקא ליה שלחן ולא מתעייל ליה״ — רש״י: ״עשר שולחנות עשה שלמה... חמש בשורה אחת... ועל כרחך צריך היה לסמוך ראש השולחן הצפוני לכותל... הלכך מפסקי שולחנות את הדרך״"],
                [8.3, "רש״י: ״ואם תאמר אף בין המזבח לשולחן אין דרך... שאין המזבח מכוון כנגד השולחן, אלא משוך קימעא כלפי חוץ״"],
                [MEIR_EW_T, "״ואיבעית אימא: לעולם מזרח ומערב מונחין, ומשום שכינה לאו אורח ארעא למיעל להדיא״ (יומא נא:–נב.) — השולחנות ממזרח למערב"],
                [15.95, C_ARON.replace("״הגיע לצפון, הופך", "״הופך")],
                [19.95, C_EVEN], [19.95 + 4.2, C_IN], [22.95 + HOLD.meir, C_OUT]]
        };
        const at = (pts, t) => {
          if (t <= pts[0][0]) return pts[0];
          for (let i = 0; i + 1 < pts.length; i++) if (t <= pts[i + 1][0]) { const a = pts[i], b = pts[i + 1], u = (t - a[0]) / Math.max(1e-6, b[0] - a[0]); return [t, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, b[3]]; }
          return pts[pts.length - 1];
        };
        // ===== YK_KK_488 (the user, 8.12.2026 17:50: "בהדגמת הכהן הגדול - אני רוצה שתוסיף גם את מה שהוא עשה בתוך קה"ק בדיוק!"; 18:01, his
        // answer: "הענן יורד מעצמו בהדגמה"): INSIDE THE HOLY OF HOLIES, in the Rambam's order (Avodat Yom HaKippurim 4:1; 342:32): "הגיע לארון
        // נותן המחתה בין שני הבדים ובבית שני שלא היה ארון היה מניחה על אבן השתיה. ואוחז שפת הכף בראשי אצבעותיו או בשניו. ומערה הקטרת בגודלו
        // לתוך חפניו עד שמחזירה למלא חפניו כשהיתה. וזו היא עבודה קשה שבמקדש. וצובר את הקטרת על גבי הגחלים בידו לפנים במחתה. כדי שתהיה הקטרת
        // קרובה לארון ורחוקה מפניו שלא יכוה. וממתין שם עד שיתמלא הבית עשן ויצא. והוא מהלך אחורנית מעט מעט פניו לקדש ואחוריו להיכל עד שיצא מן
        // הפרכת. ומתפלל שם בהיכל אחר שיצא תפלה קצרה"; the Mishnah (Yoma 5:1, 55:38): "הגיע לצפון, הופך פניו לדרום, מהלך לשמאלו עם הפרכת עד
        // שהוא מגיע לארון". The cloud goes as he comes in (and comes back at the end), the eye goes in after him, the smoke fills the room, and
        // he goes out backward the way he came in - until now he was hidden there. MODEL CHOICES: where he stands before the stone, where the
        // pan and the spoon lie on it, the smoke's look, the eye's places and the times.
        const KKX = { stone: -61.5, stand: -59.0, near: -59.9 }, KK_TOP = FY(KKX.stone) + 0.2;   // near - קרוב יותר אל האבן, משעה שהניח את המחתה: משם ידיו מגיעות אל הגחלים (KAF_STEPS_800)
        const KKG = new Group(); KKG.name = "ykInside"; KKG.visible = false; g.add(KKG);
        const panPut = mkPan(), spoonPut = mkKaf(); KKG.add(panPut, spoonPut);   // PAN_REST_800, KAF_STEPS_800: המחתה והכף עצמן, משעה שהוא עומד לפני האבן - הן זזות, והידיים אחריהן
        const heapOn = part(KKG, tm_moundG(0.11, 4, 34), incM, KKX.stone + 0.36, KK_TOP + 0.08, 0);   // "לפנים במחתה" - on its far side
        // POWDER_700 (דיווח משתמש באוצריא, 18.12.2026, שהעביר יוני: ״הנחת הקטורת נעשית בזריקה על הגחלים, צריך להדגים איך הוא מפזר את
        // הקטורת... בהדרגה על הגחלים מבחוץ פנימה״): יומא נב: (107:1350–1353): ״תני חדא: צוברה פנימה שהיא חוצה לו... ואמר אביי: מסתברא
        // כמאן דאמר פנימה שהיא חוצה לו — דתנן, מלמדין אותו: הזהר שלא תתחיל מפניך, שמא תכוה״; רש״י (2157:1987): ״מתחיל לצוברה בראש המחתה
        // של צד פנים שאותו ראש המחתה אינו לצד ידו והולך ומושך ידו אליו וצובר תמיד במשיכה עד ראש המחתה השני אשר אצל בית ידה״. לכן: הקטורת
        // יורדת מבין ידיו כאבקה, מן הקצה הרחוק של המחתה (המערבי) אליו, ונערמת על הגחלים בהדרגה. מספר הגרגרים ומהירותם - בחירת מודל
        heapOn.visible = false; heapOn.scale.set(0.001, 0.001, 0.001);
        const POW_FAR = KKX.stone + 0.5 - 0.2, POW_NEAR = KKX.stone + 0.5 + 0.17, POW = [], GRAINS = [];
        { let sd = 11; const rr = () => (sd = sd * 16807 % 2147483647) / 2147483647;
          for (let i = 0; i < 14; i++) { const m = part(KKG, tm_moundG(0.05, i + 2, 9), incM, POW_FAR + (POW_NEAR - POW_FAR) * i / 13, KK_TOP + 0.1, (rr() - 0.5) * 0.14); m.scale.set(1.35, 0.6, 1.35); m.visible = false; POW.push(m); }
          for (let i = 0; i < 110; i++) GRAINS.push({ ph: rr(), a: rr() * 6.283, r: Math.sqrt(rr()), z: 0.006 + 0.007 * rr() }); }
        const GRM = new InstancedMesh(tm_lumpG(1, 5), incM, GRAINS.length); GRM.frustumCulled = false; GRM.visible = false; GRM.userData.noPick = true; GRM.raycast = () => {}; KKG.add(GRM);   // KAF_STEPS_800: הגרגרים הנופלים - גוף אחד (עד כאן 26 גופים)
        const handful = part(KKG, tm_moundG(0.1, 8, 30), incM, 0, 0, 0); handful.scale.set(1, 0.6, 1);
        const smokeM = (() => {   // soft puffs (as the Holy of Holies' cloud, KK_CLOUD_488)
          const cv = document.createElement("canvas"); cv.width = cv.height = 128;
          const c = cv.getContext("2d");
          let sd = 9; const r2 = () => (sd = sd * 16807 % 2147483647) / 2147483647;
          for (let i = 0; i < 9; i++) { const x = 64 + (r2() - 0.5) * 44, y = 64 + (r2() - 0.5) * 34, R = 26 + r2() * 22, gr = c.createRadialGradient(x, y, 2, x, y, R);
            gr.addColorStop(0, "rgba(255,255,255,0.34)"); gr.addColorStop(0.55, "rgba(255,255,255,0.18)"); gr.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = gr; c.fillRect(0, 0, 128, 128); }
          const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace;
          return new SpriteMaterial({ map: t, color: 0xd6d1c8, transparent: true, opacity: 0, depthWrite: false });
        })();
        const SMK = [], LOWS = [];
        // SMOKE_STAFF_701 (דיווח, 21.12.2026: ״העשן מתפשט מיד בכל קוה״ק, ולא כך היה״; יוני, 22.12.2026: ״א״): יומא נג. (107:1363): ״היה מתמר ועולה
        // כמקל עד שמגיע לשמי קורה. כיון שהגיע לשמי קורה, ממשמש ויורד בכותלים עד שנתמלא הבית עשן״; רש״י (2157:2004): ״מתפשט למעלה תמיד עד
        // שמתמלא חלל הבית למעלה מכותל לכותל וכשאין לו עוד מקום ממשמש ויורד אצל הכתלים״. ארבעה מיני פתיתים: 0 - העמוד, עולה ישר ואינו פוסק;
        // 1 - מתפשט תחת התקרה מראש העמוד אל הכתלים; 2 - יורד אצל הכתלים; 3 - ממלא את הבית מן הכתלים פנימה. הזמנים, מספרם וגודלם - בחירת מודל
        const SMK_T = [0, 2.6, 5.0, 7.6], SMK_TOP = F + 38.4, smokeC = smokeM.clone();
        { let sd = 5; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
          const onWall = () => { const q = rnd() * 4, v = rnd(); return q < 1 ? [-63.8, -8.6 + v * 17.2] : q < 2 ? [-47, -8.6 + v * 17.2] : [-63.8 + v * 16.8, q < 3 ? -8.6 : 8.6]; };
          const put = (n, f) => { for (let i = 0; i < n; i++) { const o = f(i, n), m = new Sprite((o.k === 0 ? smokeC : smokeM).clone()); m.raycast = () => {}; m.userData.noPick = true; m.renderOrder = 8; m.visible = false; KKG.add(m); SMK.push(Object.assign({ m }, o)); } };
          for (let i = 0; i < 12; i++) { const m = new Sprite(smokeM.clone()); m.raycast = () => {}; m.userData.noPick = true; m.renderOrder = 8; m.visible = false; KKG.add(m); LOWS.push({ m, d: i / 12, a: rnd() * 6.28, x: rnd() * 0.24, z: (rnd() - 0.5) * 0.12 }); }   // KAF_STEPS_800
          put(56, (i, n) => ({ k: 0, d: i / n, r: 0.9 + rnd() * 0.5, a: rnd() * 6.28 }));
          put(36, () => ({ k: 1, d: rnd() * 0.9, r: 2.6 + rnd() * 1.8, to: [-64 + rnd() * 17.2, SMK_TOP - rnd() * 2.6, -8.8 + rnd() * 17.6] }));
          put(44, (i, n) => { const w = onWall(); return { k: 2, d: rnd() * 0.8, r: 2.4 + rnd() * 1.4, w, y: SMK_TOP - 1.5 - (SMK_TOP - F - 3) * Math.pow((i + rnd()) / n, 0.8) }; });
          put(66, () => { const w = onWall(); return { k: 3, d: rnd() * 1.6, r: 2.4 + rnd() * 3.0, w, to: [-64 + rnd() * 17.5, F + 1.2 + rnd() * 18, -8.6 + rnd() * 17.2] }; }); }
        const lin = (pts, v, t0) => { const o = [[t0, pts[0][0], pts[0][1]]]; for (let i = 1; i < pts.length; i++) o.push([o[i - 1][0] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) / v, pts[i][0], pts[i][1]]); return o; };
        const INS = {};
        // SCAN_702 (B-034): שתי הכתוביות על הצבירה (מן הצד הפנימי של המחתה אל עצמו) הוצגו שנייה וחצי כל אחת, והצבירה עצמה עברה בשנייה ושבע עשיריות. עכשיו הוא צובר לאט:
        // חמש שניות כתובות יותר (HEAP_ADD), ורק עשן דק עולה מן הגחלים; אחריה עולה עמוד העשן, וכל מה שאחריו זז עמו
        const HEAP_ADD = 5;
        // PAN_REST_800 (דיווח שהעביר יוני, 29.12.2026, 23:16: ״שבהדגמה הנחת המחתה על אבן השתיה נראה כאילו היא נופלת מידו צריך לסדר שהוא מניח אותה בנחת על הארץ״): הוא מתכופף, ידו על בית היד עד שהמחתה מונחת
        // על האבן, ורק אז היא נפתחת והוא מזדקף. KAF_STEPS_800 (דיווח שהעביר יוני, 29.12.2026, 23:08; 518 א): הכף, שלב אחר שלב כרש״י (יומא מט:; 2157:1875): ״אוחז את ראש הבזך בראשי אצבעותיו לאחר שהניח את
        // המחתה בארץ וידה של בזך כלפי בין זרועותיו ומעלה בשני גודליו ומושך את ידה בגודליו לצד גופו מעט מעט עד שמגיע ראש ידה לבין אצילי ידיו וראש הבזך מגיע לגובה פס ידו וחוזר ומחזירה דרך צדה לתוך חפניו וצוברה
        // על הגחלים״; המאירי (מז.; 2199:422): ״ומטה את הכף מצדה מעט עד שתתערה כולה לתוך חפניו״; הריטב״א (מט:; 1940:762): ראש הידית בין המרפקים - ״לעכבו ולתפשו בין שניהם״. והמתג ״בשיניו״ (יש אומרים, שם; הרמב״ם
        // ד, א; 342:32): שפת הכף בין שיניו, והוא מערה בגודליו לתוך חפניו. עד כאן המחתה נעלמה מידו והופיעה מעל האבן, הכף הופיעה על האבן מעצמה, והקטורת ריחפה לפני ידיו (הוא עמד רחוק מן האבן).
        // KK_PUT, KK_KAF - משכם בשניות. המרחקים, מספר המשיכות, מקום הכף בשעת הצבירה (בין אמות ידיו) והנחתה אחר כך על האבן - בחירת מודל
        const KK_PUT = 4.2, KK_KAF = 10.2;
        const C_PUT = "הרמב״ם: ״הגיע לארון נותן המחתה בין שני הבדים, ובבית שני שלא היה ארון היה מניחה על אבן השתיה״ (עבודת יום הכפורים ד, א)";
        const C_KAF1 = "רש״י: ״אוחז את ראש הבזך בראשי אצבעותיו... וידה של בזך כלפי בין זרועותיו... ומושך את ידה בגודליו לצד גופו מעט מעט, עד שמגיע ראש ידה לבין אצילי ידיו״ (יומא מט:)";
        const C_KAF2 = "רש״י: ״וחוזר ומחזירה דרך צדה לתוך חפניו״; ״וזו היא עבודה קשה שבמקדש״ (יומא מט:)";
        const C_TTH1 = "״אוחז את הבזך בראש אצבעותיו, ויש אומרים בשיניו״ (יומא מט:); הרמב״ם: ״ואוחז שפת הכף בראשי אצבעותיו או בשניו״";
        const C_TTH2 = "״ומערה הקטרת בגודלו לתוך חפניו, עד שמחזירה למלא חפניו כשהיתה. וזו היא עבודה קשה שבמקדש״ (רמב״ם שם)";
        const C_HEAP = "״וצובר את הקטרת על גבי הגחלים בידו לפנים במחתה, כדי שתהיה הקטרת קרובה לארון ורחוקה מפניו, שלא יכוה״ (שם)";
        const C_HEAP2 = "אביי: ״...מלמדין אותו: הזהר שלא תתחיל מפניך, שמא תכוה״ (יומא נב:–נג.); רש״י: ״מתחיל לצוברה בראש המחתה של צד פנים... והולך ומושך ידו אליו״";
        // SMOKE_STAFF_701: לשון הגמרא ורש״י בשעת העלייה, ההתפשטות והירידה
        const C_UP = "״היה מתמר ועולה כמקל עד שמגיע לשמי קורה״ (יומא נג.); רש״י: ״מתפשט למעלה תמיד עד שמתמלא חלל הבית למעלה מכותל לכותל״";
        const C_DOWN = "״כיון שהגיע לשמי קורה, ממשמש ויורד בכותלים עד שנתמלא הבית עשן, שנאמר: ״והבית ימלא עשן״״ (יומא נג.)";
        const C_WAIT = "״וממתין שם עד שיתמלא הבית עשן, ויצא. והוא מהלך אחורנית מעט מעט, פניו לקדש ואחוריו להיכל, עד שיצא מן הפרכת״ (שם)";
        const C_PRAY = "״וכך היה מתפלל: יהי רצון מלפניך ה׳ אלהינו, שאם תהיה שנה זו שחונה תהיה גשומה, ולא יסור שבט מבית יהודה, ולא יהיו עמך בית ישראל צריכין לפרנסה, ואל תכנס לפניך תפלת עוברי דרכים״ (שם)";
        for (const k of Object.keys(PATH)) {
          const P = PATH[k], s0 = P[P.length - 1][0], E0 = [P[P.length - 1][1], P[P.length - 1][2]], sg = Math.abs(E0[1]) < 1 ? 0 : Math.sign(E0[1]);
          const ST = [KKX.stand, 0], wayIn = sg ? [E0, [-47.2, sg * 0.8], ST] : [E0, ST];   // along the parochet, then to the stone
          const tin = lin(wayIn, 2.4, s0), tArr = tin[tin.length - 1][0];
          const b0 = [BACK[k][0][1], BACK[k][0][2]], wayOut = wayIn.slice().reverse();   // back to the parochet, and back along his way in to where he was seen again
          for (let i = P.length - 1; i > 0; i--) {
            const a = [P[i][1], P[i][2]], b = [P[i - 1][1], P[i - 1][2]], vx = b[0] - a[0], vz = b[1] - a[1], L2 = vx * vx + vz * vz;
            const u = L2 > 1e-9 ? ((b0[0] - a[0]) * vx + (b0[1] - a[1]) * vz) / L2 : -1;
            if (u >= 0 && u <= 1 && Math.hypot(a[0] + vx * u - b0[0], a[1] + vz * u - b0[1]) < 0.35) { wayOut.push(b0); break; }
            wayOut.push(b);
          }
          const pl1 = tArr + KK_PUT, hp0 = pl1 + KK_KAF, hp1 = hp0 + 3.5 + HEAP_ADD;   // PAN_REST_800, KAF_STEPS_800
          // sm0 - משעה שהוא מזדקף: עד אז רק עשן דק ונמוך, תחת פניו (״ורחוקה מפניו שלא יכוה״), ואז עולה העמוד
          const sm0 = hp1 + 2.5, I = { s0, sg, tin, tArr, rel: tArr + 2.25, pl1, hp0, pour: hp0 + 1.6, pd: 1.7 + HEAP_ADD, hp1, sm0, wt1: sm0 + 12.3 };   // SMOKE_STAFF_701: ממתין חמש שניות וחצי יותר - עד שהבית מתמלא, שלב אחר שלב
          I.out = lin(wayOut, 1.6, I.wt1); I.b0t = I.out[I.out.length - 1][0];
          I.tOpen = (I.out.find((q) => q[1] > -46.0) || I.out[I.out.length - 1])[0];
          INS[k] = I;
          // the times after it move on; the eye goes in after him and comes out as he reaches the parochet
          const shf = I.b0t - BACK[k][0][0];
          BACK[k] = BACK[k].map((q) => [q[0] + shf, q[1], q[2], q[3]]);
          const K = KEYS[k], hf = HOLD_FROM[k] != null ? HOLD_FROM[k] : HOLD_FROM.two, iH = K.findIndex((q) => q[0] === hf), HK = K[iH];
          const ez = sg > 0 ? -6.8 : 6.8, es = Math.sign(ez);
          const IA = [[-47.6, E(-47.6, 4.6), ez], [-55, E(-55, 1.6), -es]], IB = [[-55.6, E(-55.6, 3.9), es * 3.8], [-60.4, E(-60.4, 1.0), -es * 0.2]], IC = [[-47.6, E(-47.6, 5.6), ez], [-56, E(-56, 2.0), -es * 0.5]];
          const tc = Math.min(I.tOpen, I.b0t) - 0.3;
          // YK_EYE_702 (סריקת ההדגמות, C-047: ״בין שתי הפרוכות - תשע שניות של שני בדים מקרוב, והכהן הגדול אינו נראה״): בין הפרוכות העין הולכת אחריו, שלוש אמות מאחוריו ומעט מעליו; וברגע שהוא נכנס
          // לקודש הקדשים היא כבר שם - ממערב לו, מולו - ורואה אותו נכנס, מהלך עם הפרוכת ובא אל אבן השתייה (עד כאן - הפרוכות לבדן, או הפתח הריק, עד שלוש־עשרה שניות)
          const spot = (t) => { const Q = t <= s0 ? P : I.tin; if (t <= Q[0][0]) return [Q[0][1], Q[0][2]]; for (let i = 1; i < Q.length; i++) if (t <= Q[i][0]) { const u = (t - Q[i - 1][0]) / Math.max(1e-6, Q[i][0] - Q[i - 1][0]); return [Q[i - 1][1] + (Q[i][1] - Q[i - 1][1]) * u, Q[i - 1][2] + (Q[i][2] - Q[i - 1][2]) * u]; } const z = Q[Q.length - 1]; return [z[1], z[2]]; };
          I.tCloud = (P.find((q) => q[1] < -45.15) || P[P.length - 1])[0] - 2.4;
          const gap = k === "two" || k === "rashba", sN = k === "rashba" ? -1 : 1, tCut = (P.find((q) => q[1] < -45.15) || P[P.length - 1])[0] - 0.12, FK7 = [];
          if (gap) for (let t = 13.6; t < tCut - 0.02; t += 0.55) { const q = spot(t), b = Math.min(3, 1.9 + (t - 13.2) * 1.1); FK7.push([t, [-44.98, E(-45, 3.4), Math.max(-8.9, Math.min(8.9, q[1] + sN * b))], [-45.05, E(-45, 2.15), q[1] - sN * 0.8]]); }
          const sd = -(sg || 1), seeIn = (t) => { const q = spot(t), v = Math.min(1, Math.max(0, (t - tCut) / Math.max(0.1, I.tArr - tCut))), w = v * v * (3 - 2 * v), x = -52.3 - 5.4 * w; return [t, [x, E(x, 4.0 + 0.2 * w), sd * (-0.6 + 6.8 * w)], [q[0], E(q[0], 1.95), q[1]]]; };
          const lastK = FK7[FK7.length - 1] || K.filter((q) => q[0] < tCut - 0.1).pop(), inA = [[tCut - 0.05, lastK[1], lastK[2]]]; for (let t = tCut; t < I.tArr - 0.35; t += 0.6) inA.push(seeIn(t)); { const z = inA[inA.length - 1]; inA.push([I.tArr - 0.25, z[1], z[2]]); }
          // KAF_EYE_800: העין מצדו ומלפניו - רחוקה מעט כשהוא מניח את המחתה, קרובה אל כפות ידיו בשעת הכף, ונמוכה (מתחת לראשו הכפוף) כשהוא צובר
          const e8 = (x, h, z) => [x, E(x, h), z * sd], VP = [e8(-61.4, 2.5, 3.6), e8(-60.05, 0.82, 0)], VK = [e8(-61.45, 3.0, 1.15), e8(-60.55, 1.9, 0)], VH = [e8(-61.6, 1.9, 2.9), e8(-60.6, 0.95, 0)];
          const inK = [...inA, [I.tArr + 0.5, VP[0], VP[1]], [I.pl1 - 0.2, VP[0], VP[1]], [I.pl1 + 1.5, VK[0], VK[1]], [I.hp0 - 0.2, VK[0], VK[1]], [I.hp0 + 1.3, VH[0], VH[1]], [I.sm0 + 0.5, VH[0], VH[1]],
            // SMOKE_STAFF_701: העין עולה עם ראש העמוד אל התקרה, עומדת עד שהעשן מתפשט שם, ויורדת עמו לאורך הכתלים
            [I.sm0 + 3.9, IC[0], [-58.5, E(-58.5, 35), -es * 1.5]], [I.sm0 + 6.3, IC[0], [-59, E(-59, 34), -es * 2]], [I.sm0 + 9.3, IC[0], IC[1]]].concat(
            // EYE_FOLLOW_OUT_700 (הסריקה: 5.5 שניות בלי תנועה - הוא יוצא מן התמונה בדרכו אל הפרוכת, והמבט נשאר על האבן): משעה שהוא מגיע
            // אל הפרוכת העין פונה אחריו, אל המקום שבו הוא יוצא, עד שהיא יוצאת אחריו
            // KK_VEIL_702: העין הולכת אחריו משעה שהוא פונה לצאת
            (() => { const R = [[I.wt1 - 0.4, IC[0], [KKX.stand, E(KKX.stand, 1.9), 0]]]; for (let q = I.wt1; q < tc - 0.2; q += 0.45) { const z = at(I.out, q); R.push([q, IC[0], [z[1], E(z[1], 1.9), z[2]]]); } const z = at(I.out, tc); R.push([tc, IC[0], [z[1], E(z[1], 1.9), z[2]]]); return R; })(),
            [[tc + 0.05, HK[1], HK[2]]]);
          const after = K.slice(iH + 2).map((q) => [q[0] + shf, q[1], q[2]]);
          void IA; void IB; KEYS[k] = K.filter((q) => q[0] < (gap ? 13.4 : tCut - 0.1)).concat(FK7, inK, [[K[iH + 1][0] + shf, HK[1], HK[2]]], after);
          { const L = KEYS[k][KEYS[k].length - 1]; KEYS[k].push([L[0] + 6, L[1], L[2]]); }   // (his short prayer, with its caption)
          CAPS[k] = CAPS[k].filter((c) => c[1] !== C_IN && c[1] !== C_OUT).concat([[I.tArr + 0.2, C_PUT], [I.pl1 + 1.0, C_KAF1], [I.pl1 + 7.0, C_KAF2], [I.hp0 + 0.3, C_HEAP], [I.hp0 + 5.6, C_HEAP2], [I.sm0 + 0.6, C_UP], [I.sm0 + 5.9, C_DOWN], [I.sm0 + 9.9, C_WAIT], [I.b0t + 0.3, C_OUT], [I.b0t + 4.4, C_PRAY]]).sort((a, b) => a[0] - b[0]);
        }
        // AMAH_GAP_700 (יוני, 22 ב): בין שתי הפרוכות אמה שלמה, והוא הולך ביניהן ישר - גם בדרכו החוצה (בטיוטה, PAN_CLEAR_700 (ז), גופו הוסב לצד)
        const corr7 = (o) => o;
        const kkUI = () => ctx2.ui || null;
        const kkReset = () => {
          KKG.visible = false; panPut.visible = spoonPut.visible = heapOn.visible = handful.visible = false; for (const P of SMK.concat(LOWS)) { P.m.visible = false; P.m.material.opacity = 0; } for (const m of POW) m.visible = false; GRM.visible = false; handful.scale.set(1, 0.6, 1);
          if (props) { props.r.visible = true; props.l.visible = true; if (props.heap) props.heap.visible = true; }
          if (Y.cloudOff) { Y.cloudOff = false; const U = kkUI(); if (U && typeof U.setCloud === "function") U.setCloud(true); }
        };
        // ---------- PAN_REST_800, KAF_STEPS_800: מעשיו לפני האבן, מ־tArr ועד wt1. H(d, y, s) - נקודה לפי עמידתו: d לפניו (מערבה), y מעל הרצפה, s לשמאלו (דרומה)
        const smo = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * (3 - 2 * u); }, lp = (a, b, u) => a + (b - a) * u, KK_FIST = 0.7, KNOB = 0.027 - KAF_END;
        const lpV = (a, b, u) => a.clone().lerp(b, u), tQ7 = new Quaternion(), rollQ = (q, r) => q.multiply(tQ7.setFromAxisAngle(new Vector3(0, 0, 1), r));
        const axQ = (z, y) => { const Z = z.clone().normalize(), Yy = y.clone(); Yy.addScaledVector(Z, -Yy.dot(Z)).normalize(); return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(new Vector3().crossVectors(Yy, Z), Yy, Z)); };   // z - לאורך הכלי, y - פתחו
        const GM4 = new Matrix4(), kkActs = (t, I, still) => {
          const ST = KKX.stand, S2 = KKX.near, y0 = FY(ST), WEST = -Math.PI / 2, T = t - I.tArr, s = t - I.pl1, h = t - I.hp0, q = t - I.hp1, sd = -(I.sg || 1), teeth = Y.kaf === "teeth";
          const UP = new Vector3(0, 1, 0), FWD = new Vector3(-1, 0, 0), at0 = { x: ST, y: y0, z: 0, yaw: WEST };
          if (!I.c0) I.c0 = { pan: KOH.carry(-1, at0, KK_FIST), kaf: KOH.carry(1, at0, KK_FIST) };
          const c0 = I.c0, X = q > 3.0 ? lp(S2, ST, smo((q - 3.0) / 1.4)) : lp(ST, S2, smo(s / 1.35)), Hx = (x, d, y, z) => new Vector3(x - d, y0 + y, z), H = (d, y, z) => Hx(X, d, y, z), N = (d, y, z) => Hx(S2, d, y, z);
          const o = { x: X, y: y0, z: 0, yaw: WEST, white: true, snap: true, base: "rest", lean: 1, nod: 0 };
          const hand = (side, h9) => KOH.hand(side, h9), mix = KOH.mix, w1 = (h9, w, pole) => Object.assign({}, h9, { w, pole });
          // ---- המחתה: מן היד אל האבן; ידו מחליקה על בית היד אל קצהו, ונפתחת רק כשהמחתה מונחת
          const PH = 0.27, pAx = new Vector3(-Math.cos(PH), 0, Math.sin(PH)), pEnd = new Vector3(KKX.stone + 0.5 + PANZ * Math.cos(PH), KK_TOP + PAN_H, -PANZ * Math.sin(PH)), pQ1 = axQ(pAx, UP);
          const uv = smo((T - 0.35) / 1.9), uh = smo((T - 0.35) / 1.45), a0 = c0.pan;
          panPut.position.set(lp(a0.p.x, pEnd.x, uh), lp(a0.p.y, pEnd.y, uv), lp(a0.p.z, pEnd.z, uh)); panPut.quaternion.copy(a0.q).slerp(pQ1, uh);
          const palms = (d, y, w, sp, tl, sh) => (side) => hand(side, { P: H(d, y, side * w), F: [-1, 0.05, -side * sp], N: [0, 1, -side * tl], shape: sh });
          // ---- הכף
          const U5 = Math.min(5, Math.max(0, (s - 2.5) / 0.8)), k5 = Math.floor(U5), f5 = U5 - k5, pull = (k5 + (k5 < 5 ? smo(f5 / 0.6) : 0)) / 5, dB = 1.02 - 0.16 * pull;   // חמש משיכות קטנות, ״מעט מעט״
          const th = !teeth && s >= 2.1 && s < 6.9 ? "kaf" + (s < 2.5 || U5 >= 5 ? 0 : f5 < 0.6 ? Math.min(3, Math.floor(f5 / 0.15)) : Math.max(0, 3 - Math.floor((f5 - 0.6) / 0.1))) : "cup";
          const kp = new Vector3(), kq = new Quaternion(), hp = { "1": null, "-1": null }; let own = null, load = 1, hf = 0, gr = null;   // own - הכף הולכת אחרי הגוף (מחושבת אחרי pose)
          const holdN = palms(0.74, 1.93, 0.066, 0.1, 0.12, th), cupN = palms(0.8, 1.9, 0.062, 0.2, 0.35, "cup");
          // ידו השמאלית נושאת את הכף מאוזנת בצדו גם כשהוא כפוף
          const L1 = Hx(ST, 1.25, 1.25, 0.55), K0 = Hx(ST, 0.68, 1.97, 0.26);
          if (T < KK_PUT) {
            const u1 = smo(T / 2.0), u2 = smo((T - 2.5) / 1.7); kp.copy(lpV(lpV(c0.kaf.p, L1, u1), K0, u2)); kq.copy(c0.kaf.q).slerp(axQ(FWD, UP), smo(T / 0.8));
            const kx = new Vector3(0, 0, 1).applyQuaternion(kq), gL = hand(1, { C: kp, ax: kx, wd: [0.3, 1, 0] }), pL = [0.05, -1, -0.6]; hp[1] = w1(mix(c0.kaf.hand, gL, smo(T / 0.8)), 1, pL);
            const px = new Vector3(0, 0, 1).applyQuaternion(panPut.quaternion), C = panPut.position.clone().addScaledVector(px, -0.4 * uv), rl = smo((T - 2.35) / 0.5);
            const gR = hand(-1, { C: C.addScaledVector(UP, 0.13 * rl).add(new Vector3(0.05 * rl, 0, 0)), ax: px, wd: [0.35 * uv, 1, 0], shape: rl > 0.2 ? "rest" : "grip" });
            const nx = hand(-1, { P: Hx(ST, 0.64, 1.7, -0.4), F: [-1, -0.1, 0.1], N: [0, 0.9, 0.5], shape: "rest" });
            hp[-1] = w1(mix(mix(a0.hand, gR, smo(T / 0.7)), nx, smo((T - 2.75) / 1.45)), 1, [-0.05, -1, -0.6]);
            o.nod = 0.2 * smo(T / 1.0);
          } else if (h < 0) {
            o.lean = 0;
            const u0 = smo(s / 1.25), outL = smo((s - (teeth ? 1.7 : 1.3)) / 0.45), inL = smo((s - (teeth ? 2.0 : 1.6)) / 0.6), pl = (side) => [side * lp(0.05, -0.12, u0), -1, lp(-0.6, -0.1, u0)];
            const cp = palms(0.42, 2.42, 0.064, 0.15, 0.3, "cup"), under = teeth ? cp : holdN, w9 = smo((s - 6.9) / 0.7);
            if (teeth) {
              own = "teeth"; const g0 = lpV(H(0.68, 1.97, 0.26), H(0.664, 2.62, 0.293), smo((s - 0.1) / 1.3)); kp.copy(g0); kq.copy(axQ(FWD, UP)).slerp(axQ(new Vector3(0.82, 0.08, -0.57), UP), smo((s - 0.1) / 1.3)); o.nod = 0.32 * smo((s - 0.4) / 1.2);
              load = 1 - Math.min(1, Math.max(0, (s - 3.0) / 5.6)); hf = 1 - load;
            } else {
              const pt = 0.3 * w9 + 0.0, kn = N(0, 0, 0), z0 = Math.cos(pt), z1 = Math.sin(pt), roll = 2.0 * smo((s - 7.1) / 1.4);
              kn.copy(H(0.86 - KAFZ - KNOB, 2.0, 0)); const ax = new Vector3(-z0, z1, 0);
              if (s < 6.9) { kp.copy(lpV(H(0.68, 1.97, 0.26), H(dB - KAFZ, 2.0, 0), u0)); if (s > 1.25) kp.copy(H(dB - KAFZ, 2.0, 0)); kq.copy(axQ(FWD, UP)); }
              else { kp.copy(kn).addScaledVector(ax, KNOB); kp.z -= sd * 0.05 * smo((s - 7.1) / 0.6) * (1 - 0.6 * smo((s - 7.7) / 0.8)); rollQ(kq.copy(axQ(ax, UP)), -sd * roll); }
              load = 1 - Math.min(1, Math.max(0, (s - 7.4) / 1.5)); hf = Math.min(1, Math.max(0, (s - 7.5) / 1.5)); o.nod = 0.3 * smo((s - 0.4) / 1.0);
              if (s > 9.0) own = "arms";
            }
            const kx = new Vector3(0, 0, 1).applyQuaternion(kq), gL = hand(1, { C: kp, ax: kx, wd: [0.3, 1, 0] }), side7 = hand(1, { P: H(0.72, teeth ? 2.2 : 1.86, 0.34), F: [-1, 0, 0], N: [0, 1, -0.2], shape: "rest" });
            const hold = (side) => mix(under(side), cupN(side), teeth ? smo((s - 9.1) / 1.0) : w9);
            hp[1] = w1(mix(mix(gL, side7, outL), hold(1), inL), 1, pl(1)); if (outL > 0.12 && inL < 0.5) hp[1].shape = "rest";
            const side8 = hand(-1, { P: H(0.72, teeth ? 2.1 : 1.84, -0.3), F: [-1, 0, 0.05], N: [0, 1, 0.2], shape: "rest" }), nx = hand(-1, { P: H(0.64, 1.7, -0.4), F: [-1, -0.1, 0.1], N: [0, 0.9, 0.5], shape: "rest" });
            hp[-1] = w1(mix(mix(nx, side8, smo(s / 0.8)), hold(-1), smo((s - 0.7) / 0.9)), 1, pl(-1));
          } else if (q < 0) {   // הצבירה: ידיו מעל המחתה, מן הקצה הרחוק (המערבי) אליו (POWDER_700)
            const dn = smo(h / 1.5), sw = Math.min(1, Math.max(0, (t - I.pour) / I.pd)), op = smo((t - I.pour + 0.2) / 0.4); o.drop = 0.3 * dn;
            const hx = lp(X - 0.8, POW_FAR + 0.02 + (POW_NEAR - POW_FAR) * sw, dn), hy = lp(y0 + 1.9, KK_TOP + 0.62, dn), wd = lp(0.062, 0.074, op);
            for (const side of [1, -1]) hp[side] = w1(hand(side, { P: [hx, hy, side * wd], F: [-1, lp(0.05, -0.45, dn), -side * 0.2], N: [-0.25 * dn, lp(1, 0.6, op), -side * lp(0.35, 0.8, op)], shape: "cup" }), 1, [side * -0.12, -1, -0.1]);
            own = teeth ? "teeth" : "arms"; load = 0; hf = 1 - sw; o.nod = teeth ? lp(0.32, -0.95, dn) : 0.3;
            if (sw > 0 && sw < 1) gr = [new Vector3(hx, hy - 0.05, 0), new Vector3(hx, KK_TOP + 0.09, 0), 0.05];
            for (let i = 0; i < POW.length; i++) POW[i].visible = sw > 0 && i / (POW.length - 1) <= sw + 0.02;
          } else {   // בעודו כפוף: ידו השמאלית נוטלת את הכף הריקה ומניחה אותה על האבן, מצד המחתה; ואז הוא מזדקף, וחוזר למקום שבו עמד
            load = 0; for (const m of POW) m.visible = true;
            const kE = new Vector3(KKX.stone + 0.5 + KAFZ, KK_TOP + 0.045, 0.56), g1 = smo(q / 0.6), dn = smo((q - 0.5) / 0.95), up = smo((q - 1.7) / 1.1), rl = smo((q - 1.45) / 0.3), end = still || q > 2.9;
            own = q < 0.5 ? (teeth ? "teeth" : "arms") : null; o.nod = lp(teeth ? lp(-0.95, 0.1, g1) : 0.3, 0, up); o.drop = 0.3 * (1 - up);
            const k9 = I.k9 || (I.k9 = {}); if (own) k9.p = null; else if (!k9.p) { k9.p = (I.kp || N(1.1, 1.3, 0)).clone(); k9.q = (I.kq || axQ(FWD, UP)).clone(); }
            if (!own) { kp.copy(lpV(k9.p, kE, dn)); kq.copy(k9.q).slerp(axQ(FWD, UP), smo((q - 0.5) / 0.7)); }
            const src = own ? { p: I.kp || N(1.1, 1.3, 0), q: I.kq || axQ(FWD, UP) } : { p: kp, q: kq }, kx = new Vector3(0, 0, 1).applyQuaternion(src.q), C = src.p.clone().addScaledVector(UP, 0.13 * rl).add(new Vector3(0.05 * rl, 0, 0.04 * rl));
            const cup = (side) => hand(side, { P: [POW_NEAR + 0.02, KK_TOP + 0.62, side * 0.074], F: [-1, -0.45, -side * 0.2], N: [-0.25, 0.6, -side * 0.8], shape: "cup" });
            const gL = hand(1, { C, ax: kx, wd: [lp(0.8, 0.35, dn), lp(0.4, 1, dn), 0.3], shape: rl > 0.2 ? "rest" : "grip" });
            o.lean = 0.3 * (1 - up);
            hp[1] = w1(Object.assign({}, mix(cup(1), gL, g1), { shape: g1 < 0.93 ? "cup" : gL.shape }), 1 - up, [0.05, -1, lp(-0.1, -0.6, dn)]); hp[-1] = w1(cup(-1), 1 - smo((q - 0.2) / 0.9), [-0.05, -1, -0.3]);
            if (end) { kp.copy(kE); kq.copy(axQ(FWD, UP)); own = null; hp[1] = null; hp[-1] = null; o.lean = 0; }
          }
          if (hp[1] && hp[1].w > 0.001) o.hL = hp[1]; if (hp[-1] && hp[-1].w > 0.001) o.hR = hp[-1];
          if (!still) KOH.pose(o);
          // ---- הכף שהולכת אחרי גופו: בית ידה בין אמות ידיו, סמוך למרפקים (״לעכבו ולתפשו בין שניהם״); או שפתה בין שיניו
          if (own && !still) {
            const p7 = new Vector3(), q7 = new Quaternion(); let u7 = 1;
            if (own === "arms") {
              const A = KOH.arms(), Em = lpV(A.ER, A.EL, 0.5), f = lpV(A.WR, A.WL, 0.5).sub(Em).normalize(), n = A.up.clone().addScaledVector(f, -A.up.dot(f)).normalize(), al = 0.98, ax = f.clone().multiplyScalar(Math.cos(al)).addScaledVector(n, Math.sin(al)), yy = n.clone().multiplyScalar(Math.cos(al)).addScaledVector(f, -Math.sin(al));
              p7.copy(Em).addScaledVector(f, 0.14).addScaledVector(ax, 0.02); rollQ(q7.copy(axQ(ax, yy)), -sd * 1.1); u7 = h < 0 ? smo((s - 9.0) / 1.0) : 1;
            } else { const dr = new Vector3(-0.82, -0.08, 0.57).normalize(), nz = axQ(dr.clone().negate(), UP), yy = new Vector3(0, 1, 0).applyQuaternion(nz); p7.copy(KOH.mouth()).addScaledVector(dr, KAF_R + KAFZ - 0.012).addScaledVector(yy, -0.045); q7.copy(nz); u7 = h < 0 ? smo((s - 0.2) / 1.3) : 1;
              if (h < 0) rollQ(q7, sd * 0.5 * smo((s - 2.7) / 1.0) * (1 - smo((s - 8.7) / 0.8))); }
            if (u7 < 1) { p7.copy(lpV(kp, p7, u7)); q7.copy(kq.clone().slerp(q7, u7)); }
            kp.copy(p7); kq.copy(q7);
          }
          I.kp = (I.kp || new Vector3()).copy(kp); I.kq = (I.kq || new Quaternion()).copy(kq);
          spoonPut.position.copy(kp); spoonPut.quaternion.copy(kq);
          { const hh = spoonPut.userData.heap, k = Math.cbrt(Math.max(0, load)); hh.visible = load > 0.02; if (hh.visible) hh.scale.set(0.35 + 0.65 * k, 0.55 * Math.max(0.12, load), 0.35 + 0.65 * k); }
          // ---- הקטורת: מן הכף אל חפניו, ומחפניו אל הגחלים
          handful.visible = hf > 0.02 && !still;
          if (handful.visible && o.hR && o.hL) { const F8 = 0.062 * ctx2.shared.priestKit.FS, m8 = (H8, sg) => new Vector3(0, -1, 0).applyQuaternion(H8.q).multiplyScalar(F8 * sg).add(H8.W), c8 = lpV(m8(o.hR, 1.25), m8(o.hL, 1.25), 0.5), k = Math.cbrt(hf); handful.position.copy(c8).addScaledVector(UP, 0.02); handful.scale.set(0.95 * k, 0.62 * k, 0.8 * k); }
          if (h < 0 && load > 0 && load < 1 && handful.visible) { const rim = new Vector3(teeth ? sd * 0 : 0, 0.04, KAFZ).applyQuaternion(kq).add(kp), dw = new Vector3(0, -1, 0), ny = new Vector3(0, 1, 0).applyQuaternion(kq); dw.addScaledVector(ny, -dw.dot(ny)); if (dw.lengthSq() > 1e-4) dw.normalize(); rim.addScaledVector(dw, KAF_R * 0.96); gr = [rim, handful.position.clone(), 0.03]; }
          GRM.visible = !!gr && !still;
          if (GRM.visible) { GRAINS.forEach((G, i) => { const f = (t * 1.7 + G.ph) % 1, w = gr[2] * G.r * (0.35 + 0.65 * f); GM4.makeScale(G.z, G.z, G.z).setPosition(lp(gr[0].x, gr[1].x, f) + Math.cos(G.a) * w, gr[0].y + (gr[1].y - gr[0].y) * (0.35 * f + 0.65 * f * f), lp(gr[0].z, gr[1].z, f) + Math.sin(G.a) * w); GRM.setMatrixAt(i, GM4); }); GRM.instanceMatrix.needsUpdate = true; }
          return [X, 0];
        };
        const insidePose = (t) => {
          const I = INS[Y.mode] || INS.two, ST = KKX.stand, y0 = FY(ST), WEST = -Math.PI / 2;
          if (!Y.cloudOff) { const U = kkUI(); if (U && typeof U.setCloud === "function") { U.setCloud(false); Y.cloudOff = true; } }
          KKG.visible = true;
          const pr = props, bell = (u) => Math.sin(Math.PI * Math.min(1, Math.max(0, u)));
          // the things: the pan on the stone, the incense in the spoon / in his hands / on the coals, the spoon by the pan, the smoke
          panPut.visible = spoonPut.visible = t > I.tArr;   // PAN_REST_800, KAF_STEPS_800: מכאן הן עצמן, והידיים אחריהן (kkActs)
          heapOn.visible = false;   // POWDER_700: the heap is the row of powder (POW)
          if (t < I.pour) for (const m of POW) m.visible = false;
          const s = t - I.sm0, s0 = s, ho = [KKX.stone + 0.36, KK_TOP + 0.1, 0];
          // בשעת הצבירה: עשן דק ונמוך, תחת פניו
          { const on = t > I.pour + 0.5 && s < 1.2, k9 = Math.min(1, Math.max(0, (t - I.pour - 0.5) / 2)) * Math.min(1, Math.max(0, 1.2 - s)); for (const P of LOWS) { P.m.visible = on; if (!on) continue; const f = (t * 0.42 + P.d) % 1, z2 = 0.16 + 0.5 * f; P.m.position.set(POW_FAR + 0.02 + P.x + Math.sin(P.a + t) * 0.04 * f, KK_TOP + 0.1 + 0.95 * f, P.z + Math.cos(P.a + t * 0.8) * 0.04 * f); P.m.scale.set(z2, z2 * 1.4, 1); P.m.material.opacity = 0.5 * k9 * Math.min(1, f * 6) * (1 - f); } }
          const op0 = s0 > 0 ? 0.95 * Math.min(1, s0 / 0.6) : 0;
          // (כשהעין בתוך קודש הקדשים - בלי בדיקת עומק: הכתלים חתכו את הפתיתים שאצלם בקו ישר; מבחוץ - עם בדיקה, שלא ייראו דרך הפרוכת)
          const cam7 = ctx2.camera ? ctx2.camera.position : null, inn = !!cam7 && cam7.x < -46 && cam7.x > -65;
          // KK_VEIL_702 (סריקה, D-013): כשהבית מלא עשן נראו עשרים שניות של לובן בלבד - לא הכהן, לא המחתה ולא ההליכה לאחור. עכשיו העשן שבין העין לבינו דק, ומאחוריו הוא מלא כמו שהיה (לכל פתית
          // האטימות שלו), והעין הולכת אחריו עד הפרוכת. מידת הדקות - בחירת מודל
          const veil = inn ? Math.min(1, Math.max(0, (t - (I.sm0 + 7.9)) / 1.6)) : 0, vP = t >= I.wt1 ? at(I.out, t) : [0, ST, 0], vx = cam7 ? vP[1] - cam7.x : 0, vy = cam7 ? FY(vP[1], vP[2]) + 1.7 - cam7.y : 0, vz = cam7 ? vP[2] - cam7.z : 0, vL = Math.hypot(vx, vy, vz) || 1;
          const thin = (m, z2) => {
            let q = 1, back = false;
            if (veil > 0) {
              const dx = m.position.x - cam7.x, dy = m.position.y - cam7.y, dz = m.position.z - cam7.z, al = (dx * vx + dy * vy + dz * vz) / vL, la = Math.sqrt(Math.max(0, dx * dx + dy * dy + dz * dz - al * al));
              const nr = Math.min(1, Math.max(0, (vL + 0.9 - al) / 0.9)), sd = Math.min(1, Math.max(0, (0.4 * z2 + 1.1 - la) / 2.0));   // לפניו; ובקו שבינו לבין העין
              back = nr <= 0 && sd > 0; q = 1 - 0.84 * veil * nr * nr * (3 - 2 * nr) * sd * sd * (3 - 2 * sd);
            }
            m.material.opacity = op0 * q;
            const dt = !inn || back; if (m.material.depthTest !== dt) m.material.depthTest = dt;   // (מה שמאחוריו - אינו נצבע עליו)
          };
          // SMOKE_STAFF_701
          const RISE = 2.6, ez3 = (u) => u * u * (3 - 2 * u), cl1 = (u) => Math.min(1, Math.max(0, u));
          for (const P of SMK) {
            const s1 = s - SMK_T[P.k];
            if (P.k === 0) {   // העמוד: ראשו עולה עד התקרה, והפתיתים שבו עולים ואינם פוסקים
              const f = (((s / RISE + P.d) % 1) + 1) % 1, top = cl1(s0 / RISE);
              P.m.visible = s0 > 0 && f <= top;
              if (P.m.visible) { const w = 0.1 + 0.28 * f, z2 = 0.7 + P.r * 1.5 * f + 0.3; P.m.position.set(ho[0] + Math.sin(P.a + s * 1.3) * w, ho[1] + (SMK_TOP - ho[1]) * f, ho[2] + Math.cos(P.a + s * 1.1) * w); P.m.scale.set(z2, z2 * 1.5, 1); thin(P.m, z2); }
              continue;
            }
            const u = s1 > 0 ? cl1((s1 - P.d) / (P.k === 1 ? 2.2 : P.k === 2 ? 3.0 : 2.6)) : 0, e = ez3(u);
            P.m.visible = u > 0;
            if (!(u > 0)) continue;
            const z2 = P.r * 2.2 * (P.k === 1 ? 0.35 + 0.65 * e : cl1(u * 3) * (0.6 + 0.4 * e));
            if (P.k === 1) P.m.position.set(ho[0] + (P.to[0] - ho[0]) * e, SMK_TOP + (P.to[1] - SMK_TOP) * e, ho[2] + (P.to[2] - ho[2]) * e);
            else if (P.k === 2) P.m.position.set(P.w[0], SMK_TOP + (P.y - SMK_TOP) * e, P.w[1]);
            else P.m.position.set(P.w[0] + (P.to[0] - P.w[0]) * e, P.to[1], P.w[1] + (P.to[2] - P.w[1]) * e);
            P.m.scale.set(z2, z2 * 0.82, 1); thin(P.m, z2);
          }
          // he
          if (t <= I.tArr) { const p = at(I.tin, t), q = at(I.tin, t + 0.05); KOH.pose({ x: p[1], y: FY(p[1], p[2]), z: p[2], yaw: Math.hypot(q[1] - p[1], q[2] - p[2]) > 1e-4 ? Math.atan2(q[1] - p[1], q[2] - p[2]) : WEST, base: "carry", white: true, props: pr }); KOH.fists(pr, KK_FIST); handful.visible = false; return [p[1], p[2]]; }
          if (t >= I.wt1) {   // back, his face to the Holy of Holies
            handful.visible = false; GRM.visible = false; kkActs(I.wt1 - 0.01, I, true);
            const p = at(I.out, t), q = at(I.out, t + 0.05), mv = Math.hypot(q[1] - p[1], q[2] - p[2]) > 1e-4;
            KOH.pose(corr7({ x: p[1], y: FY(p[1], p[2]), z: p[2], yaw: mv ? Math.atan2(p[1] - q[1], p[2] - q[2]) : WEST, white: true }));
            return [p[1], p[2]];
          }
          return kkActs(t, I);
        };
        // YK_SOLOMON_215 (the user, 16.11.2026 21:43: "אפשרות ב"): Solomon's ten vessels (the row "שולחנות שלמה ומנורותיו") are hidden
        // while he walks - his way stays as it is - and back at the end (45-vessels.js, solomonVessels.hold)
        const solHold = (on) => { const S = ctx2.shared.solomonVessels; if (S && typeof S.hold === "function") { try { S.hold(on); } catch (_) {} } };
        // MEIR_TABLES_305 (the user, 22:21, 22:36): in R. Meir's reading the ten tables stand whatever the row "שולחנות שלמה ומנורותיו"
        // holds (the Tosafot Rid's one table is a reading against R. Meir), north-south with Moses' table until the second answer's
        // caption (MEIR_EW_T), then east-west; Solomon's menorahs are hidden while he walks; at the end both rows as they were
        // MENOROT_305 (the user, 19.11.2026 23:26: "כנים הכוונה לכן... יש לנו מתג על זה"): the golden stands (kanim; one or two by their
        // row) stand in the heichal while R. Meir's walk runs - put back off at its end, if they were off
        const kanimFor = (on) => {
          const FK = (ctx2.shared.features || {}).kanim;
          if (!FK) return;
          try { if (on) { Y.kanimWas = FK.isOn(); if (!Y.kanimWas) FK.on(); } else if (Y.kanimWas === false) { FK.off(); Y.kanimWas = null; } } catch (_) {}
        };
        const meirSol = (on) => {
          const S = ctx2.shared.solomonVessels, TD = ctx2.shared.tableDir;
          if (!S || !TD) return;
          try {
            if (on) { Y.solSaved = { sol: S.current, dir: TD.current }; S.hold(false); S.set("ten"); TD.set("ns"); kanimFor(true); }   // MENOROT_305: the menorahs stay
            else if (Y.solSaved) { const v = Y.solSaved; Y.solSaved = null; kanimFor(false); TD.set(v.dir); S.set(v.sol); }
          } catch (_) {}
        };
        Y.stop = (fromWalk) => {
          if (Y.t0 < 0) return;
          Y.t0 = -1;
          KOH.hide();
          kkReset();   // YK_KK_488
          kohSteps(-1);   // SOUNDS_300 (item 7)
          if (Y.solSaved) meirSol(false); else solHold(false);   // MEIR_TABLES_305
          { const PF = ctx2.shared.parochetFold; if (PF) PF.near(null); }   // PAROCHET_217
          if (!fromWalk) DW.stop();
        };
        Y.start = () => {
          Y.stop();
          { const pc = ctx2.shared.parochotCount; Y.mode = pc && (pc.mode === "one" || pc.mode === "meir" || pc.mode === "rashba") ? pc.mode : "two"; }   // MEIR_218, RASHBA_304
          if (Y.mode === "meir") meirSol(true); else solHold(true);   // MEIR_TABLES_305
          if (!props) props = mkProps();
          kkReset();   // YK_KK_488
          // SCAN_501 (6): in R. Shemaya's reading the first eyes stand over the threshold's steps (x -5.6..-11) - up with them
          const otK = (K2) => (OTK.on ? K2.map((q) => [q[0], [q[1][0], q[1][1] + otemRise(q[1][0], q[1][2]), q[1][2]], [q[2][0], q[2][1] + otemRise(q[2][0], q[2][2]), q[2][2]]].concat(q.slice(3))) : K2);
          DW.run(otK(KEYS[Y.mode]), CAPS[Y.mode].map((c) => (Y.kaf === "teeth" && (c[1] === C_KAF1 || c[1] === C_KAF2) ? [c[0], c[1] === C_KAF1 ? C_TTH1 : C_TTH2] : c)), () => Y.stop(true));
          for (const k in INS) { INS[k].c0 = null; INS[k].k9 = null; }   // KAF_STEPS_800
          Y.t0 = performance.now();
          Y.sndT = null;   // SOUNDS_300 (item 8): the hiss at C_IN's second of this reading, once a run (the animation below)
          Y.tIn = INS[Y.mode].pour + 0.1;   // KAF_STEPS_800: כשהקטורת נוגעת בגחלים
        };
        Object.defineProperty(Y, "on", { get: () => Y.t0 >= 0 });
        Y.setKaf = (k) => { Y.kaf = k === "teeth" ? "teeth" : null; Y.start(); const I = INS[Y.mode] || INS.two; try { DW.seek(I.pl1 - 0.2); } catch (_) {} };   // KAF_STEPS_800: המתג - מן הרגע שבו הוא נוטל את הכף
        ctx2.shared.ykEntry = Y;
        Y.dbg = () => ({ props, KOH, INS, KKG });   // (לבדיקות: הכלים שבידיו והדמות)
        ctx2.animated.push(() => {
          if (Y.t0 < 0) return;
          if (!DW.on) { Y.stop(true); return; }
          const t = DW.now(), P = PATH[Y.mode], B = BACK[Y.mode], tin = P[P.length - 1][0];
          if (Y.solSaved) { const TD = ctx2.shared.tableDir, want = t >= MEIR_EW_T ? "ew" : "ns"; if (TD && TD.current !== want) { try { TD.set(want); } catch (_) {} } }   // MEIR_TABLES_305
          let hp = null;
          if (t <= tin) {   // YK_KK_488 (+0.45 until now - he went on behind the parochet before he was hidden)
            const p = at(P, Math.max(0, t)), o = { x: p[1], y: FY(p[1], p[2]), z: p[2], base: "carry", white: true, props };
            if (t <= 0.05) o.yaw = Math.atan2(P[1][1] - P[0][1], P[1][2] - P[0][2]); else { const q = at(P, t + 0.05); if (Math.hypot(q[1] - p[1], q[2] - p[2]) > 1e-4) o.yaw = Math.atan2(q[1] - p[1], q[2] - p[2]); }
            // PAN_CLEAR_700 (יוני, 19.12.2026, תמונה: ״כהן בקטורת״ - המחתה נכנסת לתוך הפרוכת; ודיווח ממשתמש: ״המחתה נכנסת לתוך הפרוכת לפני
            // שהוא פונה בין שתי הפרוכות״): בין שתי הפרוכות אמה אחת, והמחתה יוצאת אמה ורבע לפני גופו. עד כאן הוא בא מערבה לאורך הכותל ופנה
            // צפונה בתוך האמה - והמחתה חצתה את הפרוכת הפנימית; ובהליכה ביניהן ידיו היו ברוחב כתפיו, והמחתה והכף נגעו בשתי הפרוכות. עכשיו:
            // (א) הוא נכנס ויוצא באלכסון, דרך הכנף הפרופה (בדרום - החיצונה, בצפון - הפנימית), ופונה צפונה כבר לפני שהוא בין השתיים;
            // (ב) בין הפרוכות ידיו קרובות זו לזו, לפניו: המחתה והכף בתוך האמה, ברווח מכל פרוכת. המסלול עצמו כלשון המשנה (יומא ה, א)
            // (ג) גופו מוסב מעט (כתפיו ברוחב האמה כמעט - 0.9), והמחתה והכף מכוונות לאורך האמה ומאוזנות, ולא בכיוון האמה של היד (שנוטה פנימה)
            // PAN_CLEAR_700 (ד) (נמדד 20.12.2026 אחרי (א)-(ג): בכניסה הוא עוד פנה מערבה כשהמחתה כבר הגיעה אל הפרוכת הפנימית, ובין הפרוכות
            // כתפיו - 0.9 ועוד הזרועות - רחבות מן הרווח שבין שני האריגים, 0.88): בכניסה הוא הולך מערבה דרך הכנף הפרופה כשפניו וכליו כבר
            // מוסבים צפונה, לפי מקומו (ככל שהוא עמוק יותר - יותר צפונה), כך שראש המחתה אינו מגיע אל הפנימית; ובין הפרוכות גופו מוסב
            // כאמה (57 מעלות) לצד מערב, המחתה לפניו והכף מעט מאחוריה, שתיהן לאורך האמה
            let ww7 = 0, yawT7 = o.yaw, wA7 = 0;
            // AMAH_GAP_700 (המדידה בכל השיטות, 20.12.2026: בדעת הרשב״א המחתה נכנסה בפרוכת הפנימית לאורך כל ההליכה ביניהן, עד חצי אמה; הקטע הזה
            // היה רק לשתי פרוכות כמשנה): גם בדעת הרשב״א - אותו קטע, בתמונת ראי (הדרך שם היא דרך המשנה בראי, z ל־z-); הידיים קרובות לאמצע
            const RB7 = Y.mode === "rashba", ME7 = Y.mode === "meir";   // (ME7 - רבי מאיר: פרוכת אחת; לאורכה, בצד ההיכל - הידיים קרובות והכלים לאורך הדרך)
            if ((Y.mode === "two" || RB7 || ME7) && o.yaw != null) {
              const cl = (v) => Math.max(0, Math.min(1, v)), sm7 = (v) => { v = cl(v); return v * v * (3 - 2 * v); };
              const oz7 = RB7 ? -o.z : o.z, oy7 = RB7 ? Math.PI - o.yaw : o.yaw;
              const ent = t < 15, w = Math.min(cl((-43.9 - o.x) / 0.6), cl((o.x + 45.95) / 0.6)); ww7 = sm7(w);
              wA7 = ME7 ? sm7((-43.0 - o.x) / 0.35) * (1 - sm7((t - 15.6) / 0.6)) :   /* (הידיים נסגרות כבר בפנייה אל הפרוכת - ב־14.5 הכף נגעה בה ב־0.022) */ ent ? sm7((-43.0 - o.x) / 0.5) : ww7;
              if (wA7 > 0.001) {
                let ya = o.yaw;
                // (ו) (נמדד: ביציאה ראש המצנפת עבר באריג הפנימי מעל הכנף הפרופה): גם ביציאה הכיוון לפי המקום - הוא ממשיך צפונה עד שהפתח גבוה מראשו,
                // ופניו וכליו מוסבים מערבה ככל שהוא מצפין (ראש המחתה אינו מגיע אל הכותל הצפוני), ואז יוצא מערבה
                if (!ME7) { const thP = Math.asin(ent ? cl((o.x + 45.0) / 1.6) : cl((-6.8 - oz7) / 1.2)), y0 = oy7 > 0 ? oy7 - 2 * Math.PI : oy7; ya = y0 + ((-Math.PI + thP) - y0) * wA7; }
                if (RB7) ya = Math.PI - ya;
                let thT = (ya + Math.PI) % (2 * Math.PI); if (thT < 0) thT += 2 * Math.PI; if (thT > Math.PI) thT -= 2 * Math.PI;
                const sn = Math.sin(ya), c = Math.cos(ya), fR = 0.5 + 0.3 * wA7, fL = 0.5 - 0.1 * wA7, lR = RB7 || ME7 ? 0.3 - 0.2 * wA7 : 0.3 - 0.1 * wA7, lL = RB7 || ME7 ? 0.3 - 0.2 * wA7 : 0.3 - 0.06 * wA7;
                // (ה) (נמדד: המרפקים פנו החוצה אל שני האריגים, ובפסיעה כף הרגל הגיעה אל האריג הפנימי): המרפקים למטה, והפסיעה קצרה
                o.armR = { p: [o.x + sn * fR - c * lR, o.y + 1.85, o.z + c * fR + sn * lR], w: wA7, pole: [0, -1, -0.25] };
                o.armL = { p: [o.x + sn * fL + c * lL, o.y + 1.92, o.z + c * fL - sn * lL], w: wA7, pole: [0, -1, -0.25] };
                o.stride = 1 - 0.7 * wA7;
                yawT7 = ya;
                // AMAH_GAP_700 (יוני, 22 ב): באמה שלמה הוא הולך ישר - פניו לכיוון הליכתו, ולא מוסב לצד (עד כאן כאמה, 57 מעלות)
                o.yaw = -Math.PI + thT;
              }
            }
            KOH.pose(o);
            if (props) for (const g of [props.r, props.l]) {   // PAN_CLEAR_700 (ג)
              g.rotation.set(1.55, 0, 0);
              if (wA7 > 0.001 && g.parent) { g.parent.updateWorldMatrix(true, false); const pq = g.parent.getWorldQuaternion(new Quaternion()), wq = pq.clone().multiply(g.quaternion);
                const ax = new Vector3(0, 0, 1).applyQuaternion(wq).normalize(), dq = new Quaternion().setFromUnitVectors(ax, new Vector3(Math.sin(yawT7), 0, Math.cos(yawT7)));
                const dk = new Quaternion().slerp(dq, wA7); g.quaternion.copy(pq.invert().multiply(dk.multiply(wq))); }
            }
            KOH.fists(props, KK_FIST * (1 - wA7));   // PAN_REST_800: בית היד בתוך האגרוף (בין הפרוכות - היד ישרה כמו שהייתה, והרווחים שנמדדו שם לא השתנו)
            hp = [p[1], p[2]];
            if (!Y.cloudOff && INS[Y.mode] && t > INS[Y.mode].tCloud) { const U = kkUI(); if (U && typeof U.setCloud === "function") { U.setCloud(false); Y.cloudOff = true; } }   // YK_EYE_702: הענן שבקודש הקדשים מתחיל להימוג עוד כשהעין בין הפרוכות
          } else if (t < B[0][0]) hp = insidePose(t);   // YK_KK_488 (until now: hidden)
          else { const p = at(B, t); KOH.pose(corr7({ x: p[1], y: FY(p[1], p[2]), z: p[2], yaw: p[3] == null ? B[0][3] : p[3], white: true })); hp = [p[1], p[2]]; }
          // PAROCHET_217: in the Rid's reading the corner by him opens to him - and to the eye that goes after him - and closes behind
          const PF = ctx2.shared.parochetFold, cp = ctx2.camera && ctx2.camera.position;
          if (PF) PF.near([hp, cp ? [cp.x, cp.z] : null]);
          // SOUNDS_300 (the user's items 7-8, 18.11.2026): his soft barefoot steps while he walks (kohSteps - none while he stands, while
          // he is in the Holy of Holies, or while the walk is paused), and the hiss of the incense as he heaps it on the coals - "צבר את
          // הקטרת על גבי גחלים, ונתמלא כל הבית כלו עשן" (Yoma 5:1) - at its caption's second (Y.tIn), once a run: on the walk's clock,
          // which stands while paused, so the resume brings no second hiss
          kohSteps(walkPaused() ? 0 : 1);
          try {
            const t0 = Y.sndT, SH = ctx2.shared;
            Y.sndT = t;
            if (t0 != null && t > t0 && t - t0 < 1 && t0 < Y.tIn && t >= Y.tIn && typeof SH.sfx === "function") SH.sfx("hiss", { dur: 3 });
          } catch (_) {}
        });
        DEMO_STOPS.push(Object.assign({ id: "hei-yk-entry", running: () => Y.t0 >= 0, stop: () => Y.stop() }, barOf(() => Y.start())));   // BAR_RESTART_702
        const MBy = Array.isArray(ctx2.shared.modelButtons) ? ctx2.shared.modelButtons : (ctx2.shared.modelButtons = []);
        const ANC = [-40.5, FY(-40.5) + 8.2, 0];
        MBy.push({
          id: "hei-yk-entry", label: "הדגמה: הכהן הגדול נכנס בקטורת", labelOn: "עצור את ההדגמה", maxDist: 60,
          title: "ביום הכיפורים: הכהן הגדול, המחתה בימינו והכף בשמאלו, מהלך בהיכל עד שמגיע לבין שתי הפרוכות (יומא ה, א) — בדרך שנבחרה במתג ״הפרוכות ודרך הכהן הגדול״; ובקודש הקדשים — המחתה על אבן השתייה, הקטורת בחפניו ועל הגחלים, והבית מתמלא עשן (רמב״ם עבודת יום הכפורים ד, א).",
          anchor: () => { const p = ctx2.camera && ctx2.camera.position; return p && p.x < -4.5 && p.x > -46 && Math.abs(p.z) < 10 && p.y > F && p.y < F + 46 ? ANC : null; },
          get: () => Y.t0 >= 0,
          set: (on) => { if (on) Y.start(); else Y.stop(); }
        });
      }
    }
    await tm_yield();   // LOAD_SLICE_R10
    // EVEN_PLAIN_700 (יוני, 18.12.2026, על צילום של אבן השתייה: ״אבן השתייה שיש בה צלב״): עד כאן האבן הייתה העתק של חומר אבני
    // הגזית (M2.stone), וקווי החיבור שבין הנדבכים חצו את הלוח כשתי וערב. האבן היא סלע טבעי ולא גזית (״אבן היתה שם״, יומא ה, ב) - ולכן
    // משטח משלה: כתמים רכים, גרגור דק ומעט גומות, בלי נדבכים ובלי חיבורים - כמו בבית ראשון (ROCK_PLAIN_501, src/55-interior.js).
    const rockMat = tm_rockMat(0xc8b795, { bumpScale: 2.2 });   // SHETIYA_702 (29.12.2026): סלע גיר טבעי מן הערכה (rock-kit), כבשאר הסלעים
    // EVEN_AS_RISHON_603 (יוני, 14.12.2026: ״אין כל מקור לצורה זו לאבן השתיה ולכאורה ציורה כבית ראשון״; 26: כמו בבית ראשון): לוח
    // שטוח כבבית ראשון (src/55-interior.js) - שתי אמות ממזרח למערב ושלוש מצפון לדרום, וקו המתאר שלו; גבוה שלוש אצבעות (״גבוהה מן
    // הארץ שלש אצבעות״, יומא ה, ב). עד 6.0.2 - גוף בעל שתים עשרה פאות, שטוח וגבשושי, בלי מקור. הגודל וקו המתאר - בחירת מודל, כשם
    const rockGeo = tm_shetiyaG([[-0.75, -1.5], [0.8, -1.5], [1, -1.2], [1, 1.3], [0.7, 1.5], [-0.8, 1.5], [-1, 1.1], [-1, -1.25]], 0.125);   // SHETIYA_702: סלע ששפתו שחוקה (rock-kit), כבבית ראשון
    const rock = new Mesh(rockGeo, rockMat);
    rock.position.set(-61.5, F + houseRise(-61.5), 0);   // 1.3.0: in the WEST of the room (Rambam 4:1 "במערבו"; the room x -65.5..-45.5); until 1.2.0 at its middle (-55.5)
    rock.castShadow = rock.receiveShadow = true;
    g.add(rock);
    const kodeshLight = new PointLight(16767392, 12, 50, 1.8);
    kodeshLight.position.set(-35, 42, 0);
    g.add(kodeshLight);
    ctx2.labels.push(
      { text: "ההיכל", x: -32.5, y: 124, z: 0, size: 8 },
      { text: "האולם", x: 7, y: 55, z: 0, size: 3.5 },
      { text: "הקודש", x: -25, y: 45, z: 0, size: 3 },
      { text: "קודש הקדשים", x: -55.5, y: 40, z: 0, size: 3 },
      { text: "הגפן של זהב", x: 2.5, y: 46.5, z: 0, size: 2.5 },
      { text: "אבן השתייה", x: -61.5, y: 24.5 + houseRise(-61.5), z: 0, size: 2.5 }
    );
    ctx2.shared.flyPoints = ctx2.shared.flyPoints || {};
    Object.assign(ctx2.shared.flyPoints, {
      heichalFront: { pos: [112, 118, 112], target: [-22, 52, 0] },   // 1.2.0: from the south-east above (the whole house, its south face free for the pill "פתח את ההיכל")
      heichalInside: { pos: [9, 32, 0], target: [-30, 30, 0] },       // 1.5.0 (the user: "ההיכל - למה מציג מבחוץ?"): from the ulam, through the great gate, into the Kodesh
      ulam: { pos: [9, 165, 28], target: [7, 30, 0], walk: [7, 0, -Math.PI / 2, 27] },   /* סריקה (E-007): ההליכה מכאן מתחילה באולם עצמו, ופניו אל פתח ההיכל (עד כאן - ליד הכותל הדרומי של העזרה) */                 // 1.9.2 (the user: "האולם שיהיה תצוגה מלמעלה"): over the ulam, the ceiling opened (the place); from
                                                                          // the east the front (to 115) hid the inside - here the eye looks down through the open roof
      kodesh: { pos: [-6, 38, 0], target: [-30, 27, 0] },
      kodeshHakodashim: { pos: [-47, 34, 6], target: [-61.5, 23.5, -1] }
    });
    for (const m of cut) ctx2.cutaway.push(m);
    ctx2.cutawayReady = true;   // 1.9.0: a reading of the cells built later puts its south part straight into ctx2.cutaway
    // 1.2.0: for the UI engine (the cloud over the Holy of Holies, the pill "פתח את ההיכל" on the south face)
    ctx2.shared.devirCenter = { x: -55.5, y: LV.HEI + 20, z: 0 };
    ctx2.shared.anchors = Object.assign(ctx2.shared.anchors || {}, { houseSouth: [-32, LV.HEI + 26, 35.5] });
    // 1.9.1 (the user: "הצגת שער העליון צריך לעשות מבט שיכלול את כל השערים"): the house stands 100 high in the middle of the court and
    // hides the gates behind it from every side - the house can turn to glass for a while (one pale transparent material over all of
    // its meshes; the old ones are kept and put back): ctx2.shared.houseGhost.set(on)
    {
      const ghostMat = new MeshStandardMaterial({ color: 0xf3ead6, transparent: true, opacity: 0.16, depthWrite: false, roughness: 1 });
      ctx2.shared.houseGhost = {
        on: false, saved: null,
        set(on) {
          on = !!on;
          if (on === this.on) return;
          this.on = on;
          if (on) {
            this.saved = [];
            g.traverse((o) => { if ((o.isMesh || o.isInstancedMesh) && o.material) { this.saved.push([o, o.material, o.castShadow]); o.material = ghostMat; o.castShadow = false; } });
          } else {
            for (const [o, m, cs] of this.saved || []) { o.material = m; o.castShadow = cs; }
            this.saved = null;
          }
        }
      };
    }
    // SLOPE2_D (fix-d, 22.11.2026 - the user's decision 145 א): THE FLOOR - LEVEL (the default here) OR SLOPING, the row "רצפת ההיכל —
    // משופעת או שטוחה" (ctx2.shared.floorSlope.set("rambam" | "rashi")). "rambam" - Beit HaBechirah 6:4 (book 337 line 97) "והאולם וההיכל
    // כלו בשוה"; the Kaftor vaFerach (7576 line 244) "והאולם וההיכל הכל שוה ובמישור"; the Torat HaOlah (3167 line 298) "עד שהגיעו לאולם
    // שהיה עם ההיכל בשוה במישור ההר". "rashi" - Menachot 99a (2186 line 4703) "דבית המקדש היה משופע ולצד מערב מגביה יותר" (4 amot on the 61,
    // a model choice, as until now). Everything was built level (10-core.js, HOUSE_SLOPE.on false); the sloping reading shears the
    // vessels' group (45-vessels.js: all of it stands in the heichal) and a group of what stands on the heichal's floor in this module
    // (found by its bounds: inside the house, its foot on the floor, no higher than 12 - the stone, the golden stands, the sotah's slab),
    // shows the floor's wedge, and lifts the names that stand low in the house; what walks asks houseRise (HOUSE_SLOPE.on) at its moment.
    // The parochot and what is fixed to the building stay - their feet are covered by the rising floor.
    {
      const HSx0 = HOUSE_SLOPE.x0, HSx1 = HOUSE_SLOPE.x1, k = HOUSE_SLOPE.rise / (HSx0 - HSx1);
      const SHM = new Matrix4().set(1, 0, 0, 0, -k, 1, 0, k * HSx0, 0, 0, 1, 0, 0, 0, 0, 1), IDM = new Matrix4();
      const rise = (x) => HOUSE_SLOPE.rise * Math.max(0, Math.min(1, (HSx0 - x) / (HSx0 - HSx1)));
      const sg = new Group();
      sg.name = "houseSlopeGroup";
      sg.matrixAutoUpdate = false;
      g.add(sg);
      g.updateMatrixWorld(true);
      const bb = new Box3(), HW2 = 10.6;
      for (const o of g.children.slice()) {
        if (o === sg || o.isLight || o.isSprite || o.name === "houseSlope" || (o.userData && o.userData.noSlope)) continue;
        try { bb.makeEmpty(); bb.setFromObject(o); } catch (_) { continue; }
        if (bb.isEmpty()) continue;
        const inside = bb.max.x <= HSx0 + 0.6 && bb.min.x >= HSx1 - 0.6 && bb.min.z >= -HW2 && bb.max.z <= HW2;
        const low = bb.min.y >= F - 0.3 && bb.min.y <= F + 1.3 && bb.max.y - bb.min.y <= 12;
        if (inside && low) sg.add(o);
      }
      const ves = ctx2.root.getObjectByName("vessels");
      if (ves) ves.matrixAutoUpdate = false;
      const wedgeM = g.getObjectByName("houseSlope");
      const lowL = ctx2.labels.filter((l) => l && typeof l.x === "number" && typeof l.y === "number" && l.x <= HSx0 && l.x >= HSx1 && Math.abs(l.z || 0) <= HW2 && l.y <= F + 13);
      const apply = (on) => {
        sg.matrix.copy(on ? SHM : IDM); sg.matrixWorldNeedsUpdate = true;
        if (ves) { ves.matrix.copy(on ? SHM : IDM); ves.matrixWorldNeedsUpdate = true; }
        if (wedgeM) wedgeM.visible = on;
      };
      ctx2.shared.floorSlope = {
        current: "rambam", keys: ["rambam", "rashi"],
        set(m) {
          const on = m === "rashi";
          this.current = on ? "rashi" : "rambam";
          if (on === HOUSE_SLOPE.on) return this.current;
          HOUSE_SLOPE.on = on;
          apply(on);
          // SLOPE_FLOOR_700: מטריצות העולם של מה שזז - מיד, ולא רק בציור הבא: מה שמודד את הרצפה בקרן לפני הציור (הכהנים של עבודת
          // הבוקר, ההולך) מצא עד עכשיו את הרצפה במקומה הקודם
          sg.updateMatrixWorld(true);
          if (ves) ves.updateMatrixWorld(true);
          if (wedgeM) wedgeM.updateMatrixWorld(true);
          try { LULHOLE.ready(); } catch (_) {}   // CELLS_SPLIT_502: the lul's sill on the floor
          try { ctx2.shared.solidsChanged(); } catch (_) {}   // LUL_SLOPE_701: מעלות הלול מתחלפות עם הרצפה
          const grp = ctx2.root.getObjectByName("labels");
          for (const l of lowL) {
            const dy = (on ? 1 : -1) * rise(l.x);
            if (!dy) continue;
            l.y += dy;
            const spr = grp ? grp.children.find((q) => q.userData && q.userData.label === l) : null;
            if (spr) spr.position.y += dy;
          }
          try { const S = ctx2.shared.solomonLayout; if (S && typeof S.refresh === "function") S.refresh(); } catch (_) {}
          if (ctx2.requestRender) ctx2.requestRender();
          return this.current;
        }
      };
      apply(false);
    }
    NEDOOR.ready();   // 1.9.2: the house is whole - the door of the north-east cell finds the pieces it cuts
    LULHOLE.ready();   // 1.9.3
    ctx2.shared.cellsReading.set("ri");   // CELLS_MERGE_502 (was "raavad");  1.9.3: the default reading whole - its cells stand where the common otem block gives way
  }

