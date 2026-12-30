  // ===== FIG_KIT_488: THE FIGURES' KIT of the demonstrations - one text for both houses (the Second House's 57-parah.js and 57-hakhel.js,
  // the First House's 61-hakhel.js; until 4.8.8 57-pesach.js's own copy). tm_figKit(ctx2, KK, G): KK - the priest kit (shared/frag/
  // priest-kit.js: the Second House's SH.priestKit, the First House's ark_kit()); G - the demonstration's group (its floor's rays pass by it).
  // The floor under a point (fl), the kit's figures (kohen: a priest in his four, or an Israelite in his robe's colour with a kippah; o.sc a
  // child's size, o.beard), their arms solved to the hands' places (reach, reachL), their places (stand, toW, toL), and ways (way, along, walkK)
  function tm_figKit(ctx2, KK, G) {
    const clamp = (v, a, b) => (v < a ? a : v > b ? b : v), lerp = (a, b, u) => a + (b - a) * u;
    // ---- the floor under a point of the house's numbers, as shown (as 57-pesach.js), from a given height
    const ray = new Raycaster(), RDN = new Vector3(0, -1, 0), FLC = new Map();
    { const c0 = FLC.clear.bind(FLC); FLC.clear = () => { c0(); FLC.gen = (FLC.gen || 0) + 1; }; }   // (FLOOR_EVEN_702: גם הנקודות המדויקות נמדדות מחדש)
    const floorAt = (x, z, from, far) => {
      const k = Math.round(x * 2) + "," + Math.round(z * 2) + "," + Math.round(from);
      if (FLC.has(k)) return FLC.get(k);
      const y = floorRay(x, z, from, far); FLC.set(k, y); return y;
    };
    // FLOOR_FAST_702 (נמדד 28.12.2026): קרן אחת אל הרצפה עברה על כל המודל - שנים עשר אלף גופים, ובהם עשרות אלפי משולשים של תמורות השערים - ונמשכה עד 20 אלפיות השנייה, וההולך נעצר לרגע.
    // עכשיו נרשם פעם אחת היכן עומד כל גוף, והקרן נבדקת רק מול הגופים שליד הנקודה. הרישום מתחדש בכל שמונה שניות, ובכל שינוי של שיטה
    const NEAR = new Map(), HITS = [], _nc = new Vector3(); let SPH = null, sphGen = -1, sphT = 0;
    const nearBy = (X, Z) => {
      const now = performance.now();
      if (!SPH || sphGen !== FLC.gen || Math.abs(now - sphT) > 8000) {
        sphGen = FLC.gen; sphT = now; NEAR.clear(); SPH = []; ctx2.root.updateMatrixWorld();
        ctx2.root.traverse((o) => {
          if (!o.isMesh || o.isSprite || !o.geometry || !o.geometry.attributes.position || (o.userData && o.userData.noFloor)) return;
          let s = null; try { if (o.isInstancedMesh) { if (!o.boundingSphere) o.computeBoundingSphere(); s = o.boundingSphere; } else { if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); s = o.geometry.boundingSphere; } } catch (_) {}
          if (!s || !(s.radius >= 0)) return;
          _nc.copy(s.center).applyMatrix4(o.matrixWorld); SPH.push([o, _nc.x, _nc.z, s.radius * o.matrixWorld.getMaxScaleOnAxis()]);
        });
      }
      const i = Math.floor(X / 6), j = Math.floor(Z / 6), k = i + "," + j; let L = NEAR.get(k);
      if (!L) { L = []; const cx = i * 6 + 3, cz = j * 6 + 3; for (const q of SPH) { const dx = q[1] - cx, dz = q[2] - cz, r = q[3] + 4.5; if (dx * dx + dz * dz <= r * r) L.push(q[0]); } NEAR.set(k, L); }
      return L;
    };
    const floorRay = (x, z, from, far) => {
      const q0 = typeof WARP !== "undefined" && WARP.h ? WARP.h(x, z) : [x, z];
      ray.set(new Vector3(q0[0], from, q0[1]), RDN); ray.near = 0; ray.far = far || 80; ray.camera = ctx2.camera;
      let y = null; HITS.length = 0;
      for (const o of nearBy(q0[0], q0[1])) {
        if (!o.layers.test(ray.layers)) continue;
        let ok = true;
        for (let q = o; q; q = q.parent) { if (q.visible === false || q === G || (q.userData && q.userData.noPickTree)) { ok = false; break; } }
        if (!ok) continue;
        const m = Array.isArray(o.material) ? o.material[0] : o.material;
        if (!m || m.visible === false || (m.transparent && m.opacity < 0.5 && !(o.userData && (o.userData.fade || o.userData.walkFloor)))) continue;   // STEP_OVER_701: walkFloor - המשטח השקוף שמעל הרווח שבין הכבש למזבח; הכהן פוסע עליו (עד כאן כהן המנחה נפל שם לרגע אל הסובב, בשיטות הרווח הרחב)
        if (o.userData && (o.userData.walkDoor || o.userData.label || o.userData.plant)) continue;   // PLANT_FLOOR_701: עלים אינם רצפה
        o.raycast(ray, HITS);
      }
      let dm = Infinity; for (const h of HITS) if (h.distance < dm) { dm = h.distance; y = h.point.y; }
      return y;
    };
    // FLOOR_EVEN_702 (דיווח, 27.12.2026: ״בהליכתו על הכבש הקטן במערב הוא ׳קופץ׳״): הגובה נשמר במשבצות של חצי אמה, לפי הנקודה שנמדדה ראשונה בכל משבצת - ולכן בשיפוע הכהן עלה וירד עד רבע אמה
    // ממשבצת למשבצת. עכשיו נמדדות פינות המשבצת עצמן, והגובה שביניהן מחושב לפי המקום המדויק; וליד שפה או מדרגה (הפרש של יותר משליש אמה בין הפינות) - נמדדת הנקודה עצמה, בחמישית אמה
    const FLX = new Map();
    const fl = (x, z, from, far) => {
      const f0 = from == null ? 30 : from, i = Math.floor(x * 2), j = Math.floor(z * 2), u = x * 2 - i, v = z * 2 - j;
      const a = floorAt(i / 2, j / 2, f0, far), b = floorAt((i + 1) / 2, j / 2, f0, far), c = floorAt(i / 2, (j + 1) / 2, f0, far), d = floorAt((i + 1) / 2, (j + 1) / 2, f0, far);
      if (a != null && b != null && c != null && d != null && Math.max(a, b, c, d) - Math.min(a, b, c, d) <= 0.34) return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
      if (FLX.gen !== FLC.gen) { FLX.clear(); FLX.gen = FLC.gen; }
      const k = Math.round(x * 5) + "," + Math.round(z * 5) + "," + Math.round(f0); if (FLX.has(k)) return FLX.get(k);
      const y = floorRay(Math.round(x * 5) / 5, Math.round(z * 5) / 5, f0, far), r = y == null ? 0 : y; FLX.set(k, r); return r;
    };
    // ---- the kit's figures (as 57-pesach.js): the robe, the face, the hands, the arms solved to the hands' places; o.sc - a child's size
    if (!KK || !KK.handWr) { console.warn("[parah] no priest kit"); return null; }
    const KF = (() => {
      const FS = KK.FS, sc = (q, s) => q.scale(s, s, s), W1 = (q) => KK.white(q);
      return { FS, up: KK.UP * FS, fo: KK.FORE * FS, sx: KK.SH_X * FS, sy: KK.SH_Y * FS,
        upG: sc(KK.sleeveUp(KK.UP).clone(), FS),
        foG: sc(KK.sleeveFo(KK.FORE).clone(), FS),
        footG: { 1: sc(KK.footGeo(1).translate(-0.1, 0, 0), FS), "-1": sc(KK.footGeo(-1).translate(0.1, 0, 0), FS) },
        neckG: KK.at(new CylinderGeometry(0.066, 0.072, 0.09, 12), 0, 1.925, 0),
        kipG: (() => { try { return W1(KK.at(KK.rot(KK.sph(KK.HR[0] * 1.09, KK.HR[1] * 1.09, KK.HR[2] * 1.09, 28, 7, 0, Math.PI * 2, 0, 0.99), -0.14), 0, KK.HEAD_Y + 0.002, -0.004)); } catch (_) { return null; } })(),
        kipB: (() => { try { return W1(KK.at(KK.rot(KK.sph(KK.HR[0] * 1.09, KK.HR[1] * 1.09, KK.HR[2] * 1.09, 28, 7, 0, Math.PI * 2, 0, 0.9), -0.55), 0, KK.HEAD_Y + 0.002, -0.006)); } catch (_) { return null; } })(),   // TEF_YAD_701: כיפה מעט לאחור, שהתפילין של ראש ייראו לפניה (כמו הלויים)
        kipM: new MeshStandardMaterial({ color: 0x1c1c22, roughness: 0.9 }) };
    })();
    const DOWN = new Vector3(0, -1, 0), _a = new Vector3(), _n = new Vector3(), _w = new Vector3();
    const arm = (lean, sd, m) => {
      const up = new Mesh(KF.upG, m), fo = new Mesh(KF.foG, m), hd = new Mesh(KK.handWr(sd, "rest"), KK.mHand);
      for (const o of [up, fo, hd]) { o.castShadow = true; o.userData.noPick = true; lean.add(o); }
      const S0 = new Vector3(sd * KF.sx, KF.sy, 0); up.position.copy(S0);
      return { sd, S0, up, fo, hd, pose: "rest", E: new Vector3(), W: new Vector3() };
    };
    const armTo = (A, W, q, pose, pole) => {
      if (pose && A.pose !== pose) { A.hd.geometry = KK.handWr(A.sd, pose); A.pose = pose; if (KK.tefHand) KK.tefHand(A.hd, pose); }   // TEF_YAD_701: והרצועה שעל היד עמה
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
    const RH = -1, LH = 1;   // his right hand (to -x of his own frame, his face to +z) and his left
    const kohen = (n, name, robe, o) => {
      o = o || {};
      const g = new Group(), lean = new Group(), S = new Group(); g.add(lean); S.scale.setScalar(KF.FS); lean.add(S); G.add(g); g.name = name || ""; g.visible = false;
      const add = (par, geo, m) => { const q = new Mesh(geo, m); q.castShadow = true; q.userData.noPick = true; par.add(q); return q; };
      const priest = robe == null, robeM = priest ? KK.mRobe : KK.clothMat(robe);
      // STAND_BENT_700 (יוני, 20.12.2026: ״צריך להיות בעמידה! אפשר כיפוף, אבל בעמידה״): o.waist - דמות עם מותניים, שיכולה לעמוד כפופה
      // (stoop): הכתונת בשני חלקים במותניים (כמו הדמויות של 55-tamid.js), וכל מה שמעליהם - הגוף העליון, הראש, האבנט והזרועות - בקבוצה
      // B שמסתובבת שם. בלי o.waist - הדמות כמו שהייתה, גוף אחד
      const waist = !!(o.waist && KK.gRobeLow && KK.gRobeUp && KK.WAIST && KK.kidBody), WY = waist ? KK.WAIST * KF.FS : 0;
      let B = null, U = S, AR = lean, low = null;
      if (waist) {
        B = new Group(); B.position.y = WY; lean.add(B);
        U = new Group(); U.scale.setScalar(KF.FS); U.position.y = -WY; B.add(U);
        AR = new Group(); AR.position.y = -WY; B.add(AR);
        low = add(S, KK.gRobeLow, robeM); add(U, KK.gRobeUp, robeM);
      } else add(S, KK.gRobeBody, robeM);
      add(U, KF.neckG, KK.mSkin);
      const hg = KK.headOn(U, KK.HEAD_Y, KK.mBeards[n % KK.mBeards.length], n, o.beard ? { beard: o.beard } : undefined);
      hg.traverse((q) => { if (q.isMesh) q.userData.noPick = true; });
      // TEF_YAD_701 (דיווח משתמש, 23.12.2026: ״הישראלים יכולים להניח גם תפילין של יד [רק לכהנים לא משום חציצה]... לכאורה יש את זה הרבה״): הכהנים -
      // תפילין של ראש, כמו בכל ההדגמות (בערכה הזאת עמדו בלעדיהן); ישראל שמביא קרבן (o.tef) - של ראש ושל יד. בשבת, במועד ובלילה - בלי
      // (SH.tefOff). o.tef === false - כהן בלי תפילין (שומר הלילה)
      const tef = priest ? o.tef !== false : o.tef === true;
      if (priest) { add(U, KK.gSash, (ctx2.shared.tamid && ctx2.shared.tamid.belt === "white") ? KK.mSashWhite : KK.mSashDyed); add(U, KK.gHat, KK.mHat).position.y = KK.HAT_Y; }
      else if (KF.kipG) add(U, tef && KF.kipB ? KF.kipB : KF.kipG, KF.kipM);
      if (tef && KK.tefOn) KK.tefOn(hg);
      const fl2 = add(g, KF.footG[1], KK.mSkin), fr = add(g, KF.footG[-1], KK.mSkin); fl2.position.x = 0.1 * KF.FS; fr.position.x = -0.1 * KF.FS;
      const sc = o.sc || 1; g.scale.setScalar(sc);
      const K = { G: g, L: lean, sc, arms: { 1: arm(AR, 1, robeM), "-1": arm(AR, -1, robeM) }, st: { x: 0, y: 0, z: 0, yaw: 0, lean: 0 }, B, low, WY, bw: null, U, AR, hg, feet: { 1: fl2, "-1": fr } };
      if (tef && !priest && KK.tefArm) { const A = K.arms[1]; KK.tefArm(A.up, A.fo, KF.up, KF.fo, 0.07 * KF.FS, 0.056 * KF.FS, robeM, A.hd, 1); }   // TEF_YAD_701
      rest(K);
      return K;
    };
    const rest = (K, sd) => { for (const s of sd ? [sd] : [1, -1]) armTo(K.arms[s], hangW(K.arms[s]), null, "rest", POLE_HANG[s]); };
    // STROLL_702: הליכה של ממש - כל זרוע מתנדנדת לצד הגוף כנגד הרגל שמנגד, והרגליים פוסעות. ph - שלב הצעד (פסיעה בכל חצי מחזור); a - 0 עומד, 1 הולך. השיעור - בחירת מודל
    const _sw = new Vector3();
    const stroll = (K, ph, a) => {
      if (!(a > 0) && !K.strolled) return; K.strolled = a > 0; const s = Math.sin(ph) * a;
      for (const sd of [1, -1]) { const A = K.arms[sd]; armTo(A, hangW(A).add(_sw.set(0, 0.05 * Math.abs(s), sd * s * 0.36)), null, "rest", POLE_HANG[sd]); const F = K.feet[sd]; F.position.z = -sd * s * 0.3; F.position.y = a > 0 ? Math.max(0, -sd * Math.cos(ph)) * 0.09 * a : 0; }
    };
    // where he stands: his feet (x, y, z), his face (yaw: 0 to +z, PI/2 to +x) and his lean forward; a point of the house in his frame and back
    // K.ease (לא חובה; 57-parah.js PARAH_WALKS_701): מי שמקומו מתחלף מרגע לרגע פוסע אל המקום החדש, ואינו קופץ אליו
    const stand = (K, x, y, z, yaw, lean) => { if (K.ease) [x, y, z, yaw] = K.ease(x, y, z, yaw); K.st = { x, y, z, yaw, lean: lean || 0 }; K.G.position.set(x, y, z); K.G.rotation.y = yaw; K.L.rotation.x = lean || 0; K.G.visible = true; if (K.bw) stoop(K, 0, 0); };   // (STAND_BENT_700: כל העמדה מתחילה זקופה; מי שכפוף - stoop אחריה)
    // STAND_BENT_700: עומד וכפוף - במותניים th (עד כ־80 מעלות), והירכיים יורדות d ונסוגות 0.55 ממנו (הברכיים כפופות תחת הכתונת -
    // kidBody של הערכה, כמו בקידוש ידיים ורגליים). ״המסגרת שלו״ (toL, toW, reachL, holdAt) היא אז של הגוף העליון הכפוף, שבו הזרועות
    const stoop = (K, th, d) => {
      if (!K.B) return;
      th = th || 0; d = d || 0;
      const on = th > 1e-4 || d > 1e-4;
      K.bw = on ? { th, d, c: Math.cos(th), s: Math.sin(th) } : null;
      K.B.rotation.x = th;
      KK.kidBody({ bend: K.B, body: K.low, neck: null }, on ? { drop: d, back: 0.55 * d, th, lift: 0 } : null, on ? 1 : 0);
    };
    // STEP_OUT_702 (״הכניס... רגלו״, נגעים יד, ט): רגל אחת (sd) מושטת קדימה f אמות והשנייה במקומה; הכתונת שמעליה נמשכת עמה - בשוליה הרבה, ובמותניים כלום.
    // רק לדמות עם מותניים. נקראת אחרי stand ו־stoop. שיעור המשיכה - בחירת מודל
    const stepOut = (K, sd, f) => {
      f = f > 1e-3 ? f : 0;
      K.feet[sd].position.z = f; K.feet[-sd].position.z = 0;
      const m = K.low; if (!m) return;
      if (!f) { if (m.userData.st0 && m.geometry === m.userData.st1) m.geometry = m.userData.st0; m.userData.stK = null; return; }
      if (!m.userData.st1) { m.userData.st0 = m.geometry; m.userData.st1 = m.geometry.clone(); m.userData.stB = Float32Array.from(m.geometry.attributes.position.array); }
      const g = m.userData.st1, k = sd + ":" + f.toFixed(3); m.geometry = g;
      if (m.userData.stK === k) return;
      m.userData.stK = k;
      const B = m.userData.stB, P = g.attributes.position, s = 0.72 * f / KF.FS;
      for (let i = 0; i < P.count; i++) {
        const x = B[i * 3], y = B[i * 3 + 1], z = B[i * 3 + 2], w = clamp((0.92 - y) / 0.8, 0, 1), a = clamp((x * sd + 0.06) / 0.2, 0, 1), b = clamp((z + 0.12) / 0.24, 0, 1);
        const q = w * (0.12 + 0.88 * a * a * (3 - 2 * a)) * (0.3 + 0.7 * b * b * (3 - 2 * b));
        P.setXYZ(i, x, y + 0.05 * f * q, z + s * q);
      }
      P.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
    };
    // הכיפוף הקטן ביותר שבו כל יד מגיעה אל מקומה: hands - [[יד (RH / LH), נקודה בעולם], ...]; u - כמה מן הכיפוף עכשיו (0..1, לכניסה
    // וליציאה הדרגתית). קודם במותניים (עד 80 מעלות), ורק אז מן הברכיים. מחזירה { th, d } המלאים. הזרוע עד 0.97 מאורכה
    const stoopFor = (K, hands, u, o) => {
      if (!K.B) return null;
      const bw0 = K.bw; K.bw = null;
      const pts = hands.map(([sd, P]) => { const l = toL(K, P); return [l.x - sd * KF.sx, l.y, l.z]; });
      K.bw = bw0;
      const RR = (o && o.R) || (KF.up + KF.fo) * 0.97, WY = K.WY, SY = KF.sy, DMAX = (o && o.dmax) || 0.7; let TOP = (o && o.top) || 1.22;   // KNEES_702: הגב עד שבעים מעלות, והשאר מן הברכיים
      const far = (th, d) => { const c = Math.cos(th), sn = Math.sin(th); let m = 0; for (const [x, y, z] of pts) { const yy = y - (WY - d), zz = z + 0.55 * d; m = Math.max(m, Math.hypot(x, yy * c + zz * sn - (SY - WY), -yy * sn + zz * c)); } return m; };
      const least = (fn, lo, hi, st) => { if (fn(lo)) return lo; let x = lo; while (x < hi && !fn(Math.min(hi, x + st))) x += st; if (x >= hi) return hi; let v = Math.min(hi, x + st); for (let i = 0; i < 10; i++) { const m = (x + v) / 2; if (fn(m)) v = m; else x = m; } return v; };
      const sol = () => { const th = least((t) => far(t, 0) <= RR, (o && o.min) || 0, TOP, 0.05), d = far(th, 0) <= RR ? 0 : least((q) => far(TOP, q) <= RR, 0, DMAX, 0.03); return [th, d]; };
      let [th, d] = sol(); if (d > 0 && TOP < 1.39 && far(TOP, d) > RR + 1e-3) { TOP = 1.39; [th, d] = sol(); }
      const k = u == null ? 1 : u;
      stoop(K, th * k, d * k);
      return { th, d };
    };
    // נקודה וסיבוב של ״המסגרת הזקופה״ שלו (כאילו לא התכופף) במסגרת של הגוף העליון הכפוף - למה שצריך להישאר ישר בעולם (כף פתוחה ובה שמן)
    const _sq = new Quaternion(), _sx = new Vector3(1, 0, 0);
    const toArm = (K, v, out) => { out = (out || new Vector3()).copy(v); if (K.bw) { const b = K.bw, y = v.y - (K.WY - b.d), z = v.z + 0.55 * b.d; out.y = y * b.c + z * b.s + K.WY; out.z = -y * b.s + z * b.c; } return out; };
    const qArm = (K, q, out) => { out = (out || new Quaternion()).copy(q); if (K.bw) out.premultiply(_sq.setFromAxisAngle(_sx, -K.bw.th)); return out; };
    const toL = (K, P, out) => {
      const s = K.st, c = Math.cos(s.yaw), sn = Math.sin(s.yaw), dx = P.x - s.x, dy = P.y - s.y, dz = P.z - s.z;
      const x1 = c * dx - sn * dz, z1 = sn * dx + c * dz, cl = Math.cos(s.lean), sl = Math.sin(s.lean), k = 1 / K.sc;
      let Y = (dy * cl + z1 * sl) * k, Z = (-dy * sl + z1 * cl) * k;
      if (K.bw) { const b = K.bw, y = Y - (K.WY - b.d), z = Z + 0.55 * b.d; Y = y * b.c + z * b.s + K.WY; Z = -y * b.s + z * b.c; }
      return (out || new Vector3()).set(x1 * k, Y, Z);
    };
    const toW = (K, p, out) => {
      let qy = p.y, qz = p.z;
      if (K.bw) { const b = K.bw, y = qy - K.WY; qy = y * b.c - qz * b.s + (K.WY - b.d); qz = y * b.s + qz * b.c - 0.55 * b.d; }
      const s = K.st, k = K.sc, px = p.x * k, py = qy * k, pz = qz * k, cl = Math.cos(s.lean), sl = Math.sin(s.lean), y1 = py * cl - pz * sl, z1 = py * sl + pz * cl, c = Math.cos(s.yaw), sn = Math.sin(s.yaw);
      return (out || new Vector3()).set(s.x + px * c + z1 * sn, s.y + y1, s.z - px * sn + z1 * c);
    };
    const reach = (K, sd, Pw, pose, q) => armTo(K.arms[sd], toL(K, Pw), q || null, pose || "rest", POLE_HOLD[sd]);
    const reachL = (K, sd, x, y, z, pose) => armTo(K.arms[sd], new Vector3(x, y, z), null, pose || "rest", POLE_HOLD[sd]);   // in his own frame
    const handW = (K, sd, out) => toW(K, K.arms[sd].W, out);
    // a point of the house in a yaw's frame: (right/left a, up y, forward f) from (x, z)
    const fwd = (x, z, yaw, f, a) => [x + Math.sin(yaw) * f + Math.cos(yaw) * (a || 0), z + Math.cos(yaw) * f - Math.sin(yaw) * (a || 0)];
    // ---- a way (points [x, z]) and a place along it
    const way = (pts) => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, L, len: L[L.length - 1] }; };
    const along = (P, s) => {
      s = clamp(s, 0, P.len); let i = 0; while (i < P.L.length - 2 && s > P.L[i + 1]) i++;
      const a = P.pts[i], b = P.pts[i + 1], u = (s - P.L[i]) / Math.max(1e-6, P.L[i + 1] - P.L[i]);
      return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[0] - a[0], b[1] - a[1])];
    };
    // WALK_TURN_702 (יוני, 27.12.2026: ״שהכול יהיה טבעי ואמיתי יותר״): הכיוון בנקודה s של הדרך, כשהוא פונה בהדרגה בפינות - ממוצע הכיוונים בקטע שסביבו (soft לכל צד),
    // בזווית רציפה: גם פנייה לאחור נעשית סיבוב, ולא התהפכות
    const yawAt = (P, s, soft) => {
      if (!P.A) { P.A = []; for (let i = 0; i < P.pts.length - 1; i++) { const dx = P.pts[i + 1][0] - P.pts[i][0], dz = P.pts[i + 1][1] - P.pts[i][1]; let a = Math.hypot(dx, dz) < 1e-6 && i ? P.A[i - 1] : Math.atan2(dx, dz); if (i) { const d = a - P.A[i - 1]; a = P.A[i - 1] + Math.atan2(Math.sin(d), Math.cos(d)); } P.A.push(a); } }
      s = clamp(s, 0, P.len);
      const a = Math.max(0, s - soft), b = Math.min(P.len, s + soft); if (b - a < 1e-5) return along(P, s)[2];
      let q = 0; for (let i = 0; i < P.A.length; i++) { const u = Math.min(b, P.L[i + 1]) - Math.max(a, P.L[i]); if (u > 0) q += u * P.A[i]; }
      return q / (b - a);
    };
    // כיוון שתלוי בזמן (f) - מרוכך בזמן: ממוצע בחלון של w שניות לכל צד, בזווית רציפה (מי שמגיע ופונה אל עבודתו - פונה, ולא מתהפך ברגע אחד)
    const softYaw = (f, t, w) => {
      const N = 28; let q = 0, last = 0, sum = 0;
      for (let i = 0; i <= N; i++) { const a = f(t - w + 2 * w * i / N), d = i ? a - last : 0; last = i ? last + Math.atan2(Math.sin(d), Math.cos(d)) : a; const k = Math.sin(Math.PI * (i + 0.5) / (N + 1)); q += last * k; sum += k; }
      return q / sum;
    };
    // walking along a way from t0 at v amot a second (from: the floor's ray height); he stands at its end
    const walkK = (K, P, t, t0, v, from, yaw1) => {
      // FABLE_SCAN_500 F22 (הסריקה האחרונה, 9.12.2026): הקרן אל הרצפה יוצאת מגובה from. בהר המשחה (from 160) היא הגיעה רק עד גובה 40,
      // והקרקע שם נמוכה מזה - לא נמצאה רצפה, והכהן השורף הועמד בגובה 0, מתחת לאדמה (כשהקיף את המערכה להצית אותה, וכשעמד ושמר).
      // מגובה כזה הקרן ארוכה יותר (260, כמו בהעמדת הזקנים שם)
      const s = (t - t0) * v, q = along(P, s), mv = s > 0 && s < P.len, y = fl(q[0], q[1], from, from > 100 ? 260 : 120);
      stand(K, q[0], y + (mv ? Math.abs(Math.sin(t * 7.5)) * 0.04 : 0), q[1], !mv && yaw1 != null ? yaw1 : q[2], 0);
      return mv;
    };
    // MIZRAK_ROD_501 (יוני, 9.12.2026: ״המזרק יוצא מהידים... למה הוא לא מחזיק את המזרק בידית? בשביל מה היא נועדה? תקן בכל ההדגמות״):
    // יד סגורה סביב ידית דקה. C - מרכז הטבעת של היד הסגורה, ax - כיוון הידית דרך הטבעת (מן הזרת אל האצבע), wd - הכיוון מן הטבעת
    // אל פרק היד; הכול במסגרת של הדמות. מחזירה את מרכז הטבעת בעולם, כפי שהזרוע הגיעה אליו
    const _hq = new Quaternion(), _hm = new Matrix4(), _hm2 = new Matrix4(), _ha = new Vector3(), _hw = new Vector3(), _hx = new Vector3(), _hg = new Vector3(), _hc = new Vector3();
    const RING = {};
    const ringOf = (sd, pose) => { const k = sd + pose; if (!RING[k]) { const G = KK.handAt(sd, pose), A = KK.handAt(sd, pose + "Ax").normalize(), W = G.clone().negate(); W.addScaledVector(A, -W.dot(A)).normalize(); RING[k] = { G, A, W, M: new Matrix4().makeBasis(A, W, new Vector3().crossVectors(A, W)).transpose() }; } return RING[k]; };
    const holdAt = (K, sd, C, ax, wd, pose, out) => {
      pose = pose || "fist";
      if (!KK.handAt) { reachL(K, sd, C.x, C.y, C.z, pose); return handW(K, sd, out); }
      const R = ringOf(sd, pose);
      _ha.copy(ax).normalize(); _hw.copy(wd).addScaledVector(_ha, -wd.dot(_ha));
      if (_hw.lengthSq() < 1e-6) _hw.set(0, 1, 0).addScaledVector(_ha, -_ha.y);
      _hw.normalize();
      _hm.makeBasis(_ha, _hw, _hx.crossVectors(_ha, _hw)).multiply(_hm2.copy(R.M));
      _hq.setFromRotationMatrix(_hm);
      _hg.copy(R.G).applyQuaternion(_hq);
      armTo(K.arms[sd], _hc.copy(C).sub(_hg), _hq, pose, POLE_HOLD[sd]);
      return toW(K, _hc.copy(K.arms[sd].W).add(_hg), out || new Vector3());
    };
    // מזרק (shared/frag/mizrak.js, at: "rod") ביד אחת, בידית. C - מקום היד במסגרת הדמות; psi - כיוון הידית מן היד אל הכלי, סביב
    // הציר האנכי (0 - לפניו, חיובי - לשמאלו); gam - הטיית הפה קדימה, סביב ציר הרוחב (0 - זקוף); s - מקום האחיזה לאורך הידית (1 - בקצה,
    // 0 - בשפה); wd - הכיוון מן היד אל פרק היד (ברירת מחדל: למעלה). המזרק נשאר במקום שבו היד הגיעה. מחזירה את מרכז הפה בעולם
    const _me = new Euler(), _mq = new Quaternion(), _mq2 = new Quaternion(), _mAx = new Vector3(), _mWd = new Vector3(), _mP = new Vector3(), _mL0 = new Vector3(), _mL1 = new Vector3();
    const holdMz = (K, sd, mz, C, psi, gam, s, wd, out) => {
      const U = mz.userData, a = U.rodA != null ? U.rodA : Math.atan2(0.42, 1), L = U.rodL || 2 * (U.R || 0.15), sh = 1 - (s == null ? 1 : s);
      _me.set(0, Math.PI / 2 + (psi || 0), gam || 0, "YXZ"); _mq.setFromEuler(_me);
      _mAx.set(-Math.cos(a), -Math.sin(a), 0).applyQuaternion(_mq);   // הידית מן הקצה אל השפה, במסגרת של הדמות
      holdAt(K, sd, C, _mAx, wd || _mWd.set(0, 1, 0), "fist", _mP);
      _me.set((K.st.lean || 0) + (K.bw ? K.bw.th : 0), K.st.yaw, 0, "YXZ"); _mq2.setFromEuler(_me);
      mz.quaternion.copy(_mq2).multiply(_mq);
      _mAx.applyQuaternion(_mq2);
      mz.position.copy(_mP).addScaledVector(_mAx, -sh * L);   // (מקום הקצה: אחורה לאורך הידית ממקום היד)
      mz.updateMatrixWorld(true);
      if (!U.lip) return out ? out.copy(mz.position) : null;
      _mL0.copy(U.lip(0)).add(_mL1.copy(U.lip(Math.PI))).multiplyScalar(0.5);
      return mz.localToWorld(out ? out.copy(_mL0) : _mL0.clone());
    };
    // מקום על שפת המזרק בעולם (a - סביב הציר, מ־+z; -PI/2 - השפה הקדמית, אל הכלי מן היד)
    const mzLip = (mz, a, out) => { mz.updateMatrixWorld(true); return mz.localToWorld((out || new Vector3()).copy(mz.userData.lip(a))); };
    return { floorAt, fl, FLC, KF, KK, kohen, rest, stand, stoop, stepOut, stoopFor, toArm, qArm, toL, toW, reach, reachL, handW, fwd, way, along, yawAt, softYaw, walkK, stroll, armTo, RH, LH, POLE_HOLD, POLE_HANG, hangW, holdAt, holdMz, mzLip };
  }
