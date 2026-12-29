  // ===== 61-hakhel.js: HAKHEL - THE KING'S READING, in the First House (HAKHEL_488) =====
  // The user, 8.12.2026 (the round of 5.0.0): Hakhel in both houses. The demonstration itself is shared/frag/hakhel.js (tm_hakhel - one
  // text for both houses; its sources and stages: sheni/src/57-hakhel.js); here, the First House's place. The bimah in the middle of the
  // outer court (20-mount.js WC: x 93.5..228.5, z +-67.5, its floor 3 above the Mount) - the court Rashi calls "עזרת נשים" (Rashi on
  // I Kings 6:36, 3673:307: "וקורא אותה פנימית, לפי שהיתה לפנים מעזרת נשים"), as the Rambam's "באמצע עזרת נשים" (Chagigah 3:4) in
  // the Second House; the Kuntres Zecher LaMikdash (7503:58): "למצות הקהל שהיתה לה עיקר בזמן הבית הראשון לכל הפחות".
  // MODEL CHOICES: the place; the women in the court's east part, far from the eye, a space between them and the men; the rest as there.
  //@@include fig-kit
  //@@include demo-seg
  //@@include hakhel
  //@@include walk-aside
  //@@include pilgrims
  async function buildHakhel(ctx) {
    if (typeof ark_kit !== "function") return;
    const LK = typeof MNT_LISHKA === "object" ? MNT_LISHKA : { L: 12, D: 10, X: [104.5, 221.5] }, AM = typeof MNT_AMUD === "object" ? MNT_AMUD : { x: 106, z: 8, r: 2 };
    const AR = typeof MNT_ARON === "object" ? MNT_ARON : { x: 224, z: 7 }, Y0 = (ctx.LV && ctx.LV.HAR || 0) + (typeof MNT_WC_Y === "number" ? MNT_WC_Y : 3);
    try { rishonWalkers(ctx); } catch (e) { console.warn("[walkers]", e && e.message); }   // WALKERS_R_700 (למטה)
    try { rishonMechonaMen(ctx); } catch (e) { console.warn("[mechona men]", e && e.message); }   // MECHONA_MEN_702 (למטה)
    return tm_hakhel(ctx, {
      house: "rishon", KK: ark_kit(), hpKit: ark_hpKit, CX: 163, CZ: 0, Y0, floorFrom: 20,
      // inside the low wall (2 thick) and east of the inner court's podium (x 98.5), without the chambers, the steps up to the inner court's
      // east gate (x 98.5..101.5, z +-6), the king's pillar, the chest and the gate's way
      area: [99.4, 226.6, -65.6, 65.6],
      free: (x, z) => {
        if (x < 99.2 || x > 226.8 || z < -65.8 || z > 65.8) return false;
        for (const cx of LK.X) if (Math.abs(x - cx) < LK.L / 2 + 0.8 && Math.abs(z) > 67.5 - 2 - LK.D - 0.8) return false;
        if (x < 103.5 && Math.abs(z) < 7.2) return false;
        // LESSER_FULL_603: ולא בתוך לשכת הסנהדרין הקטנה שעל פתח העזרה (30-courts.js) - עד עכשיו עמדו אנשים מן הקהל בתוכה
        { const LC = ctx.shared.lesserCourts, A = LC && LC.azarah; if (A && LC.hx && Math.abs(x - A[0]) < LC.hx + 0.8 && Math.abs(z - A[2]) < LC.hz + 0.8) return false; }
        if (Math.hypot(x - AM.x, z - AM.z) < (AM.r || 2) + 1.2) return false;
        if (Math.abs(x - AR.x) < 2.4 && Math.abs(z - AR.z) < 2.0) return false;
        if (x > 221 && Math.abs(z) < 7) return false;
        return true;
      },
      womenRect: [204, 226, -52, 52],
      open: [[152, Y0 + 30, -57], [146, Y0 + 23, -44]]   // HAKHEL_OPEN_702: מצפון־מזרח ללשכת הסנהדרין שעל פתח העזרה (x 104.5..133.2, z ‎-27.2..-7.9)
    });
  }

  // MECHONA_MEN_702 (29.12.2026, ההרצה של כל ההדגמות): שני כהנים מוליכים את המכונה בהדגמה שלה - ״למען יוכל להוליכם אל אשר יהיה הרוח והרצון להוליכם״ (רש״י מלכים א ז, לז).
  // עד כאן נסעה המכונה מעצמה. בדרך צפונה הם לפניה ומושכים אותה בקורת התחתית, בפינה הם עוברים אל צדה המערבי ודוחפים אותה אל השולחנות, בחזרה מושכים, ולבסוף דוחפים אותה מצפון אל
  // מקומה בשורה (שם אין רווח משני צדיה). בתחנות הם עומדים וידיהם לצדם. מספרם, מקומם ואחיזתם - בחירת מודל
  function rishonMechonaMen(ctx) {
    const M = ctx.shared.mechona; if (!M || !M.group || !M.group.parent || !M.demo || !M.poseAt || !M.timeline) return;
    const mv = M.timeline.filter((s) => s.type === "move"); if (mv.length !== 5) return;
    const G = new Group(); G.name = "mechonaMen"; G.userData.noPickTree = true; M.group.parent.add(G);
    let FK = null, men = null;
    const make = () => { if (!men) { FK = tm_figKit(ctx, ark_kit(), G); men = FK ? [0, 1].map((i) => FK.kohen(6 + i * 3, "mechonaMan" + (i + 1), null)) : []; } return men; };
    const cl = (v) => Math.max(0, Math.min(1, v)), sm = (k) => { k = cl(k); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k, turn = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
    const HF = 2.0, PL = 2.5, PS = 3.22, S1 = 1.0, end = (m) => m.t0 + m.dur;   // חצי רוחב המכונה; מקום המושך ומקום הדוחף ממרכזה; כל אחד לצדו (MECH_TAP_702: PL 2.5 - ב־2.66 חסרה לידו של המושך עשירית אמה עד הקורה)
    const C1 = [end(mv[1]) - 0.5, mv[2].t0 + 0.35], T3 = [mv[3].t0 - 1.1, mv[3].t0 - 0.2], C2 = [end(mv[3]) - 0.3, mv[4].t0 + 0.35];
    const HOLD = [[mv[0].t0 - 0.7, end(mv[0]) + 0.4], [mv[1].t0 - 0.6, C1[0] + 0.1], [C1[1] - 0.2, end(mv[2]) + 0.4], [mv[3].t0 - 0.25, C2[0] + 0.1], [C2[1] - 0.2, end(mv[4]) + 0.5]];
    const W1 = [[[-S1, -PL], [-2.95, -2.95], [-2.95, 0], [-PS, S1]], [[S1, -PL], [-1.6, -2.95], [-2.95, -2.6], [-PS, -S1]]], W2 = [[[-PL, S1], [-2.95, 0], [-2.8, -2.8], [-S1, -PS]], [[-PL, -S1], [-2.9, -2.9], [-0.6, -3.0], [S1, -PS]]];
    // MECH_TAP_702 (מעבר על כל ההדגמות, 29.12.2026): בתחנת הרחיצה הולך השני אל הברז שבמזרח המכונה, אוחז בצינור הנמוך מעל הפייה ופותח את המים; בסוף הרחיצה הוא סוגר אותם וחוזר אל מקומו (עד כאן נפתחו המים מעצמם)
    const ws = M.timeline.wash, WT = ws ? [ws[0] + 0.1, ws[0] + 1.05, ws[1] - 1.1, ws[1] - 0.1] : [1e9, 1e9, 1e9, 1e9], TG = [[S1, -PL], [2.0, -2.95], [2.85, -2.3], [2.62, -0.62]], TB = TG.slice().reverse();
    const tapWay = (tau) => {
      if (tau >= WT[1] && tau <= WT[2]) return [2.62, -0.62, 0, 3];
      const go = tau < WT[1], P = FK.way(go ? TG : TB), k = sm(go ? (tau - WT[0]) / (WT[1] - WT[0]) : (tau - WT[2]) / (WT[3] - WT[2])), q = FK.along(P, k * P.len), y0 = FK.yawAt(P, k * P.len, 1.1), y1 = Math.atan2(Math.sin(y0), Math.cos(y0)), y = go || y1 >= 0 ? y1 : y1 + 2 * Math.PI;   // בחזרה הוא סב כלפי חוץ, ולא אל המכונה
      return [q[0], q[1], go ? mix(mix(Math.PI, y, sm(k / 0.4)), 0, sm((k - 0.6) / 0.4)) : mix(mix(0, y, sm(k / 0.4)), Math.PI, sm((k - 0.6) / 0.4)), 0];
    };
    const at = (i, tau) => {   // מקומו ביחס למרכז המכונה, כיוונו, ומה הוא עושה: 1 מושך, 2 דוחף, 0 עובר, 3 ידו על הברז
      if (i === 1 && tau > WT[0] && tau < WT[3]) return tapWay(tau);
      if (tau < C1[0]) return [i ? S1 : -S1, -PL, Math.PI, 1];
      if (tau < C1[1]) { const P = FK.way(W1[i]), k = sm((tau - C1[0]) / (C1[1] - C1[0])), q = FK.along(P, k * P.len); return [q[0], q[1], turn(k < 0.5 ? turn(Math.PI, FK.yawAt(P, k * P.len, 0.9), cl(k * 5)) : FK.yawAt(P, k * P.len, 0.9), Math.PI / 2, sm((k - 0.72) / 0.28)), 0]; }
      if (tau < T3[1]) { const k = sm((tau - T3[0]) / (T3[1] - T3[0])); return [mix(-PS, -PL, k), i ? -S1 : S1, Math.PI / 2 + (i ? 1 : -1) * Math.PI * k, k > 0 ? 0 : 2]; }
      if (tau < C2[0]) return [-PL, i ? -S1 : S1, -Math.PI / 2, 1];
      if (tau < C2[1]) { const P = FK.way(W2[i]), k = sm((tau - C2[0]) / (C2[1] - C2[0])), q = FK.along(P, k * P.len); return [q[0], q[1], turn(turn(-Math.PI / 2, FK.yawAt(P, k * P.len, 0.9), cl(k * 5)), 0, sm((k - 0.72) / 0.28)), 0]; }
      return [i ? S1 : -S1, -PS, 0, 2];
    };
    const V = [new Vector3(), new Vector3(), new Vector3(), new Vector3()], AX = new Vector3(), WD = new Vector3();
    // הדוחף: כף פתוחה על דופן המכונה - האצבעות למעלה, והכף לפניו (בערכה: האצבעות ‎-y, והכף פונה אל הגוף, בזווית 0.95)
    const PQ = {}, pushQ = (sd) => {
      if (PQ[sd]) return PQ[sd]; const f0 = new Vector3(0, -1, 0), p0 = new Vector3(-Math.sin(sd * 0.95), 0, -Math.cos(0.95)), u = new Vector3(0, Math.cos(0.22), -Math.sin(0.22)), w = new Vector3(0, Math.sin(0.22), Math.cos(0.22));
      const A = new Matrix4().makeBasis(f0, p0, new Vector3().crossVectors(f0, p0)).transpose(), B = new Matrix4().makeBasis(u, w, new Vector3().crossVectors(u, w)); return (PQ[sd] = { u, w, q: new Quaternion().setFromRotationMatrix(B.multiply(A)) });
    };
    const push = (K, sd, C) => { const R = pushQ(sd), FS = FK.KF.FS; FK.armTo(K.arms[sd], V[3].copy(C).addScaledVector(R.u, -0.07 * FS).addScaledVector(R.w, -0.02 * FS), R.q, "flat", FK.POLE_HOLD[sd]); };
    let was = false, gone = [0, 0], lastT = -1, lp = [null, null];
    const step = () => {
      const on = !M.demo.home; if (!on) { if (was) { was = false; lastT = -1; for (const K of men || []) K.G.visible = false; } return; }
      if (!make().length) return; was = true;
      const tau = M.demo.tau, p = M.group.position, hold = HOLD.reduce((m, h) => Math.max(m, Math.min(cl((tau - h[0]) / 0.4), cl((h[1] - tau) / 0.35))), 0);
      for (let i = 0; i < 2; i++) {
        const K = men[i], q = at(i, tau), x = p.x + q[0], z = p.z + q[1], b0 = M.poseAt(Math.max(0, tau - 0.06)), b1 = M.poseAt(Math.min(end(mv[4]), tau + 0.06)), q0 = at(i, Math.max(0, tau - 0.06)), q1 = at(i, tau + 0.06);
        const v = Math.hypot(b1.x + q1[0] - b0.x - q0[0], b1.z + q1[1] - b0.z - q0[1]) / 0.12, a = cl(v / 1.4);
        if (!lp[i] || lastT < 0 || Math.abs(tau - lastT) > 0.5) { lp[i] = [x, z]; } gone[i] += Math.min(1.2, Math.hypot(x - lp[i][0], z - lp[i][1])); lp[i] = [x, z];
        const ph = Math.PI * gone[i] / 1.75, w = q[3] === 3 ? Math.min(cl((tau - WT[1]) / 0.15), cl((WT[2] - tau) / 0.12)) : q[3] ? hold * (i === 1 && tau >= WT[3] ? cl((tau - WT[3]) / 0.25) : 1) : 0;
        FK.stand(K, x, p.y + Math.abs(Math.sin(ph)) * 0.035 * a, z, q[2], w * (q[3] === 2 ? 0.15 : 0.11)); FK.stroll(K, ph, a);
        if (w > 0 && q[3] === 3) {   // MECH_TAP_702: ימינו על הצינור הנמוך (2.12 ממרכז המכונה, מעל הפייה); היד סובבת מעט בפתיחה ובסגירה
          const A = K.arms[-1], f0 = V[0].copy(A.W), tw = 0.35 - 0.7 * sm((tau - WT[1] - 0.05) / 0.35) + 0.7 * sm((tau - WT[2] + 0.4) / 0.35);
          FK.toL(K, V[1].set(p.x + 2.12, p.y + 1.78, p.z), V[2]);
          FK.holdAt(K, -1, V[2], AX.set(0, 1, 0), WD.set(-tw, 0.25, -0.9), "grip", V[3]);
          if (w < 0.999) { const u = sm(w); f0.lerp(A.W, u); FK.armTo(A, f0, null, u > 0.6 ? "grip" : "rest", u > 0.5 ? FK.POLE_HOLD[-1] : FK.POLE_HANG[-1]); }
        }
        if (w > 0 && q[3] !== 3) for (const sd of q[3] === 2 ? [1, -1] : [i ? 1 : -1]) {
          const A = K.arms[sd], f0 = V[0].copy(A.W), hw = q[3] === 2 ? FK.fwd(x, z, q[2], PS - HF, sd * 0.34) : FK.fwd(x, z, q[2], -(PL - HF - 0.05), sd * 0.24);
          FK.toL(K, V[1].set(hw[0], p.y + (q[3] === 2 ? 2.28 : 1.6), hw[1]), V[2]);
          if (q[3] === 2) push(K, sd, V[2]); else FK.holdAt(K, sd, V[2], AX.set(-sd, 0, 0), WD.set(0, 0.72, 0.7), "fist", V[3]);
          if (w < 0.999) { const u = sm(w); f0.lerp(A.W, u); FK.armTo(A, f0, null, q[3] === 1 && u > 0.6 ? "fist" : "rest", u > 0.5 ? FK.POLE_HOLD[sd] : FK.POLE_HANG[sd]); }
        }
      }
      lastT = tau;
    };
    (ctx.animated || (ctx.animated = [])).push(step);
    ctx.shared.mechonaMen = { get men() { return men; }, at: (i, t) => { make(); return at(i, t); }, hold: HOLD };   // לבדיקות
  }

  // WALKERS_R_700 (יוני, 17.12.2026: ״תוסיף אנשים הולכים בבית ראשון - לפי הכללים״; ״במבט קרוב, ישנם אנשים שהולכים כהנים בעזרה ורגילים
  // בכל מקום אחר, אבל הם לא נמצאים בבית ראשון״): כמו WALKERS_503 של בית שני (sheni/src/57-chatat.js) - אותם הכללים: כהנים בעזרה
  // הפנימית (חצר הכהנים), ובחצר החיצונה ובהר הבית ישראל בגלימה וכיפה (אנשים בלבד - כלל המודל); נראים כשהמבט קרוב (עד 260 אמות מן האזור),
  // ונעלמים בזמן הדגמה, שלא יעברו בתוך דמויותיה. הדרכים - רשת משבצות של 2.5 אמות: משבצת פנויה כשהרצפה שבה (ctx.shared.floorY) היא
  // רצפת האזור ואין עליה דבר. WALKERS_LAZY_700: הדמויות נבנות כשהרשת נגמרת (ולא בטעינה); הרשת וההופעה הראשונה - לא בזמן תעופה.
  // האזורים, מספרם, מהירותם ובגדיהם - בחירות מודל
  function rishonWalkers(ctx) {
    if (typeof ark_kit !== "function" || typeof tm_figKit !== "function" || !ctx.scene) return;
    const WGRP = new Group(); WGRP.name = "walkersAll"; WGRP.userData.noPickTree = true; ctx.scene.add(WGRP);
    const FKW = tm_figKit(ctx, ark_kit(), WGRP);
    if (!FKW) return;
    // GATEKEEPERS_REAL_700 (יוני, 18.12.2026, ממצא 8 בסריקה: ״כן״ - מראה אמיתי): עשרים וארבעה השוערים (30-courts.js, השכבה gatekeepers)
    // היו גליל ועליו כדור - עכשיו דמות של ממש מן הערכה, בבגד בהיר, במקום הגליל והכדור (העיגול והקרן שמעליו נשארים). השוער שמקומו לא
    // נתפרש (pale) - שקוף למחצה, כמו עד כאן.
    // GATEKEEPERS_FACE_700 (סריקת השינויים, ממצא 11: שוער שפניו אל הכותל; יוני, 19.12.2026 22:29: ״לא יצור תקלות חדשות? אם לא סובב״):
    // עד כאן פני כולם אל מרכז הבית, ושוערי העזרה, שעומדים מחוץ לכותלה, עמדו ופניהם אל הכותל. עכשיו פני השוער החוצה, אל הבא לשער:
    // מי שכותל סמוך מאחוריו (עד חמש אמות) - גבו אל הכותל; מי שעומד לפנים מן הכותל שהוא שומר (שוערי הר הבית, שבע אמות ממנו) - פניו
    // אליו ואל שערו; ואחרת - החוצה בציר הרחוק יותר מן המרכז. לעולם לא אל כותל שקרוב משתי אמות וחצי (קרן אל כותלי החצרות, ctx.H.OCC).
    // הכיוון - בחירת מודל
    try {
      const gk = ctx.layers && ctx.layers.gatekeepers;
      if (gk) {
        const FKG = tm_figKit(ctx, ark_kit(), gk);
        let n = 0;
        // GATEKEEPERS_FACE_700: המרחק אל כותל חצר בכיוון (dx, dz), בגובה החזה
        const OCCW = ctx.H && Array.isArray(ctx.H.OCC) ? ctx.H.OCC.filter((o) => o && o.isMesh) : [];
        const rcG = new Raycaster(), oG = new Vector3(), dG = new Vector3();
        try { ctx.root.updateMatrixWorld(true); } catch (_) {}
        const wallAt = (x, y, z, dx, dz, far) => {
          if (!OCCW.length) return Infinity;
          rcG.set(oG.set(x, y + 1.4, z), dG.set(dx, 0, dz)); rcG.near = 0; rcG.far = far;
          let h = []; try { h = rcG.intersectObjects(OCCW, false); } catch (_) {}
          return h.length ? h[0].distance : Infinity;
        };
        const gkYaw = (x, y, z) => {
          const sx = x >= 0 ? 1 : -1, sz = z >= 0 ? 1 : -1;
          let best = null;
          for (const [dx, dz, off] of [[sx, 0, Math.abs(x)], [0, sz, Math.abs(z)]]) {   // החוצה, בכל אחד משני הצירים
            const ahead = wallAt(x, y, z, dx, dz, 12);
            if (ahead < 2.5) continue;
            const behind = wallAt(x, y, z, -dx, -dz, 5);
            const sc = behind < 5 ? behind : ahead < 12 ? 100 + ahead : 1000 - off;
            if (!best || sc < best.sc) best = { sc, dx, dz };
          }
          if (!best) for (const [dx, dz] of [[-sx, 0], [0, -sz]]) { if (wallAt(x, y, z, dx, dz, 12) >= 2.5) { best = { dx, dz }; break; } }
          return best ? Math.atan2(best.dx, best.dz) : Math.atan2(-x, -z);
        };
        for (const f of gk.children.slice()) {
          if (!f.isGroup || !f.userData.far) continue;
          const parts = f.children.filter((c) => c.isMesh && !f.userData.far.includes(c));
          const pale = parts.some((c) => c.material && c.material.transparent);
          const K = FKG.kohen(40 + n++, "gatekeeper", 0xe8dfc8);
          const yaw = gkYaw(f.position.x, f.position.y, f.position.z);   // GATEKEEPERS_FACE_700
          FKG.stand(K, f.position.x, f.position.y, f.position.z, yaw, 0);
          if (pale) K.G.traverse((o) => { if (o.isMesh && o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.5; o.castShadow = false; } });
          for (const c of parts) c.visible = false;
        }
      }
    } catch (e) { console.warn("[gatekeepers]", e && e.message); }
    const AZY = (typeof LV === "object" && LV.AZ) || 6, WCY = ((typeof LV === "object" && LV.HAR) || 0) + (typeof MNT_WC_Y === "number" ? MNT_WC_Y : 3);
    const ZONES = [
      // חצר הכהנים (CO: x ±93.5, z ±67.5) - הבית, המזבח, הים, המכונות והלשכות אינם ברצפתה ויוצאים מן הרשת מעצמם
      // PEOPLE_700 (יוני, 18.12.2026 00:25: ״אני רוצה כמעט בכל מבט לראות אנשים!״; 00:32: ״רק לא במבט מקורב מדי - שלא יראה תקוע״;
      // 01:19, על כהנים בהיכל: ״א״ - מתהלכים כבעזרה): יותר הולכים בכל אזור, ואזורים חדשים - ההיכל (כהנים; לא בקודש הקדשים), הר הבית
      // מכל צדדיו, ועיר דוד כולה (על הקרקע, לא על הגגות). מספרם ומקומם - בחירת מודל
      { k: "azarah", x0: -92, x1: 92, z0: -66, z1: 66, y: AZY, n: 12, priest: true },
      // PAROCHET_CLEAR_701 (כבבית שני, 22.12.2026): לא קרוב מחמש אמות מפתח הדביר ומן הפרוכת (עד 7.0.0 - שתי אמות וחצי)
      { k: "heichal", x0: -38.5, x1: -5, z0: -9, z1: 9, ylo: (typeof LV === "object" && LV.AZ || 6) + 4, yhi: (typeof LV === "object" && LV.AZ || 6) + 11, top: (typeof LV === "object" && LV.AZ || 6) + 26, n: 3, priest: true, R: 90 },
      // החצר החיצונה (20-mount.js: x 93.5..228.5, z ±67.5, רצפתה 3 מעל ההר)
      { k: "outer", x0: 100, x1: 226, z0: -65, z1: 65, y: WCY, n: 11 },
      // הר הבית - בדרום, שבו ״רוב״ הריוח (מידות ב, א), כבבית שני
      { k: "mount", x0: 80, x1: 300, z0: 80, z1: 300, y: (typeof LV === "object" && LV.HAR) || 0, n: 7 },   // (הדרום בשני חלקים - כל רשת נמדדת לבדה, במקביל)
      { k: "mountSW", x0: -140, x1: 80, z0: 80, z1: 300, y: (typeof LV === "object" && LV.HAR) || 0, n: 6 },
      { k: "mountN", x0: -140, x1: 300, z0: -140, z1: -76, y: (typeof LV === "object" && LV.HAR) || 0, n: 8 },
      { k: "mountE", x0: 236, x1: 300, z0: -76, z1: 80, y: (typeof LV === "object" && LV.HAR) || 0, n: 4 },
      { k: "mountW", x0: -140, x1: -100, z0: -76, z1: 80, y: (typeof LV === "object" && LV.HAR) || 0, n: 3 },
      { k: "city", x0: 0, x1: 210, z0: 690, z1: 1010, y: null, top: 40, tol: 0.7, ground: (x, z) => (typeof ctx.shared.irGroundH === "function" ? ctx.shared.irGroundH(x, z) : null), layer: "irDavid", n: 16 }
    ];
    const ROBES = [0x3e4a5a, 0x5a4632, 0x2c2a28, 0x4f5a3a, 0x6a5a48, 0x30343c, 0x5a3c30, 0x464646];
    const CS = 2.5, demoOn = () => (ctx.shared.demoStops || []).some((d) => { try { return !!(d && typeof d.running === "function" && d.running()); } catch (_) { return false; } });
    const fy = (x, z, top) => { const f = ctx.shared.floorY; const v = f ? f(x, top, z) : null; return typeof v === "number" && isFinite(v) ? v : null; };
    const build = (Z) => { Z.nx = Math.max(1, Math.floor((Z.x1 - Z.x0) / CS)); Z.nz = Math.max(1, Math.floor((Z.z1 - Z.z0) / CS)); Z.ok = new Uint8Array(Z.nx * Z.nz); Z.h = new Float32Array(Z.nx * Z.nz); Z.free = []; Z.bi = 0; Z.ready = false; };
    // WALK_IDLE_700 (יוני, 18.12.2026, על בית שני: ״תנועה קופצנית״ - אותו מנגנון כאן): הרשת נמדדת מחוץ לפריים, בזמן הפנוי של הדפדפן
    // (requestIdleCallback; ובלעדיו setTimeout), במנות קטנות, ולא בשעת תעופה או הדגמה; רשת שנגמרה נשמרת במכשיר (localStorage), ובטעינה
    // הבאה נלקחת משם - אחרי בדיקה של עשר משבצות באקראי מול הרצפה של עכשיו (57-chatat.js בבית שני, כמוה)
    const zTop = (Z) => (Z.top != null ? Z.top : Z.y + 40);
    const cellMeasure = (Z, top, b) => {
      const i = Math.floor(b / Z.nz), j = b % Z.nz, x = Z.x0 + (i + 0.5) * CS, z = Z.z0 + (j + 0.5) * CS, y0 = fy(x, z, top), tol = Z.tol || 0.25;
      if (y0 == null || (Z.y != null && Math.abs(y0 - Z.y) > 0.2) || (Z.ylo != null && (y0 < Z.ylo || y0 > Z.yhi))) return null;
      if (Z.ground) { const gh = Z.ground(x, z); if (gh == null || Math.abs(y0 - gh) > 0.4) return null; }   // (בעיר: על הקרקע, לא על גג)
      for (const [dx, dz] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) { const y1 = fy(x + dx, z + dz, top); if (y1 == null || Math.abs(y1 - y0) > tol) return null; }
      return y0;
    };
    const cacheKey = (Z) => "tm1.walkgrid." + [Z.k, Z.x0, Z.x1, Z.z0, Z.z1, Z.y, Z.ylo, Z.yhi, Z.top, Z.tol, CS].join("_");
    const cacheLoad = (Z) => {
      try {
        const raw = localStorage.getItem(cacheKey(Z)); if (!raw) return false;
        const bin = atob(raw), N = Z.nx * Z.nz; if (bin.length !== N * 2) return false;
        const h = new Float32Array(N), ok = new Uint8Array(N);
        for (let c = 0; c < N; c++) { const v = (bin.charCodeAt(2 * c) << 8) | bin.charCodeAt(2 * c + 1); if (v !== 0xffff) { ok[c] = 1; h[c] = v / 100 - 50; } }
        const top = zTop(Z); let sd = 7 + N;
        for (let t = 0; t < 10; t++) { sd = (sd * 1664525 + 1013904223) >>> 0; const c = sd % N, y = cellMeasure(Z, top, c); if ((y == null) !== !ok[c] || (y != null && Math.abs(y - h[c]) > 0.05)) return false; }
        Z.ok = ok; Z.h = h; Z.free = []; for (let c = 0; c < N; c++) if (ok[c]) Z.free.push(c);
        Z.bi = N; return true;
      } catch (_) { return false; }
    };
    const cacheSave = (Z) => {
      try { const N = Z.nx * Z.nz; let s = ""; const ch = [];
        for (let c = 0; c < N; c++) { const v = Z.ok[c] ? Math.max(0, Math.min(65534, Math.round((Z.h[c] + 50) * 100))) : 0xffff; ch.push(String.fromCharCode(v >> 8, v & 255)); if (ch.length > 4096) { s += ch.join(""); ch.length = 0; } }
        s += ch.join(""); localStorage.setItem(cacheKey(Z), btoa(s));
      } catch (_) {}
    };
    const finish = (Z) => {
      Z.ready = true; Z.W = [];
      if (Z.free.length < 6) return;
      let sd = 700 + Z.k.length * 17; const rnd = () => (sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296;
      Z.rnd = rnd;
      for (let w = 0; w < Z.n; w++) {
        const K = Z.priest ? FKW.kohen(20 + w, "walker_" + Z.k) : FKW.kohen(20 + w, "walker_" + Z.k, ROBES[(w * 3 + Z.k.length) % ROBES.length]), c = Z.free[Math.floor(rnd() * Z.free.length)];
        const W = { K, c, x: Z.x0 + (Math.floor(c / Z.nz) + 0.5) * CS, z: Z.z0 + (c % Z.nz + 0.5) * CS, yaw: rnd() * 6.283, tx: null, tz: null, wait: rnd() * 4, ph: rnd() * 6 };
        W.y = Z.h[c]; FKW.stand(K, W.x, W.y, W.z, W.yaw, 0); K.G.visible = false; Z.W.push(W);   // (WALKERS_EAGER_700: נראה רק בלולאה, אחרי Z.shown)
      }
    };
    const stepBuild = (Z, maxCells) => {
      if (Z.bi === 0 && !Z.triedCache) { Z.triedCache = true; if (cacheLoad(Z)) { finish(Z); return true; } }
      const top = zTop(Z), N = Z.nx * Z.nz, end = Math.min(N, Z.bi + maxCells);
      for (; Z.bi < end; Z.bi++) { const y0 = cellMeasure(Z, top, Z.bi); if (y0 == null) continue; Z.ok[Z.bi] = 1; Z.h[Z.bi] = y0; Z.free.push(Z.bi); }
      if (Z.bi < N) return false;
      cacheSave(Z); finish(Z); return true;
    };
    let idleOn = false;
    const idleWork = (dl) => {
      idleOn = false;
      const fl = ctx.shared.isFlying, busyNow = (fl && fl()) || demoOn();
      let Zw = null, best = Infinity;
      for (const Z of ZONES) if (Z.want && !Z.ready) { const d = Math.hypot(_cp.x - (Z.x0 + Z.x1) / 2, _cp.z - (Z.z0 + Z.z1) / 2); if (d < best) { best = d; Zw = Z; } }
      if (!Zw) return;
      if (!busyNow) {
        const left = () => (dl && typeof dl.timeRemaining === "function" ? dl.timeRemaining() : 0);
        let n = 0;
        do { if (Zw.bi == null) build(Zw); if ((ctx.shared.rayHold || ((f) => f()))(() => stepBuild(Zw, 8))) {   // NEAR_LIST_800
          Zw.want = false; break; } n += 8; } while (left() > 3 && n < 400);
      }
      idleAsk();
    };
    const idleAsk = () => {
      if (idleOn) return; idleOn = true;
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(idleWork, { timeout: 500 }); else setTimeout(() => idleWork(null), 40);
    };
    const cellAt = (Z, x, z) => { const i = Math.floor((x - Z.x0) / CS), j = Math.floor((z - Z.z0) / CS); return i < 0 || j < 0 || i >= Z.nx || j >= Z.nz ? -1 : i * Z.nz + j; };
    const lineFree = (Z, x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(L / 0.8); for (let s = 0; s <= n; s++) { const c = cellAt(Z, x0 + (x1 - x0) * s / n, z0 + (z1 - z0) * s / n); if (c < 0 || !Z.ok[c]) return false; } return true; };
    const pick = (Z, W) => {
      for (let k = 0; k < 24; k++) {
        const c = Z.free[Math.floor(Z.rnd() * Z.free.length)], x = Z.x0 + (Math.floor(c / Z.nz) + 0.5) * CS, z = Z.z0 + (c % Z.nz + 0.5) * CS;
        if (Math.hypot(x - W.x, z - W.z) < 6 || Math.hypot(x - W.x, z - W.z) > 40) continue;
        if (lineFree(Z, W.x, W.z, x, z)) { W.tx = x; W.tz = z; W.pv = { i: 0, n: Math.max(1, Math.ceil(Math.hypot(x - W.x, z - W.z) / 2.5)), x0: W.x, z0: W.z }; return; }   // WALK_AHEAD_700: הדרך נבדקת לפני היציאה
      }
      W.wait = 2;
    };
    const _cp = new Vector3();
    // PEOPLE_700: ״רק לא במבט מקורב מדי - שלא יראה תקוע״ - במבט קרוב אל דבר (המצלמה עד 14 אמות מן המטרה, ולא במצב הליכה) אין הולך
    // בסביבת המטרה (עד 16 אמות ממנה), שלא יעמוד לפני מה שהמבט מראה; והולך רחוק מ־170 אמות אינו מצויר (קטן מכדי להיראות; כל הולך הוא כחמש עשרה צורות לציור), ורק לקרובים מ־60 יש צל
    let closeT = null;
    const walkerShown = (W) => {
      { const fl = ctx.shared.isFlying; if (fl && fl() && !W.K.G.visible) return false; }   // (יוני, 18.12.2026 06:37: ״את ההגדרה שהם לא נטענים עד לסיום התעופה, שכחת״ - הולך שלא נראה אינו מופיע באמצע תעופה, אלא כשהיא נגמרת)
        const d = Math.hypot(W.x - _cp.x, W.z - _cp.z) + Math.abs(W.y - _cp.y) * 0.5; if (d > 170) return false;   // (רחוק - קטן מכדי להיראות, ועולה בציור)
        { const sh = d < 60; if (W.sh !== sh) { W.sh = sh; W.K.G.traverse((o) => { if (o.isMesh) o.castShadow = sh; }); } }   // (צל - רק לקרובים)
      return !(closeT && Math.hypot(W.x - closeT.x, W.z - closeT.z) < 16 && Math.abs(W.y - closeT.y) < 12);
    };
    // WALK_AHEAD_700 (סריקת השינויים, 19.12.2026): הרשת נמדדת פעם אחת (ונשמרת במכשיר), אבל שיטה שנבחרת אחר כך מעמידה דברים בדרך -
    // לשכה, שולחנות, מזבח במקום אחר - וההולכים עברו בתוכם. עכשיו הולך שבחר דרך אינו יוצא אליה עד שנבדקה: הרצפה שלאורך הדרך, נקודה
    // בכל שתי אמות וחצי (משבצת), מול הגובה שנמדד ברשת - שתי קרניים בפריים לכל ההולכים יחד (בינתיים הוא עומד, לכל היותר שנייה וחומש). משבצת
    // שהשתנתה נסגרת והוא בוחר דרך אחרת; ומי שעומד בעצמו בתוך דבר שנוסף עובר למשבצת פנויה
    let ahBudget = 0, ahFly = false, wlOne = false;
    const pathCheck = (Z, W) => {   // true - הדרך נבדקה עד סופה
      const P = W.pv, top = zTop(Z), thr = 0.3 + 2.2 * (Z.tol || 0.25), f = P.n ? P.i / P.n : 0;
      const x = P.x0 + (W.tx - P.x0) * f, z = P.z0 + (W.tz - P.z0) * f, c = cellAt(Z, x, z), y = c < 0 ? null : fy(x, z, top);
      if (c >= 0 && y != null && Math.abs(y - Z.h[c]) <= thr) { if (++P.i > P.n) { W.pv = null; return true; } return false; }
      if (c >= 0) Z.ok[c] = 0;
      if (P.i === 0) {   // עומד בתוך דבר שנוסף - למשבצת פנויה אחרת
        for (let k = 0; k < 8; k++) { const c2 = Z.free[Math.floor(Z.rnd() * Z.free.length)]; if (!Z.ok[c2]) continue; const x2 = Z.x0 + (Math.floor(c2 / Z.nz) + 0.5) * CS, z2 = Z.z0 + (c2 % Z.nz + 0.5) * CS, y2 = fy(x2, z2, top); if (y2 == null || Math.abs(y2 - Z.h[c2]) > thr) { Z.ok[c2] = 0; continue; } W.x = x2; W.z = z2; W.y = Z.h[c2]; FKW.stand(W.K, W.x, W.y, W.z, W.yaw, 0); break; }
      }
      W.pv = null; W.tx = null; W.wait = 0.5;
      return false;
    };
    const aside = tm_walkAside(cellAt); let meAt = null;   // WALKERS_ASIDE_702 (shared/frag/walk-aside.js)
    let lastT = null;
    ctx.animated.push((tms) => {
      { const wm = ctx.shared.walkMode, tg = ctx.controls && ctx.controls.target, cm = ctx.camera; closeT = !(wm && wm.on) && tg && cm && cm.position.distanceTo(tg) < 14 ? tg : null; }
      const t = tms / 1000, dt = lastT == null ? 0 : Math.min(0.1, Math.max(0, t - lastT)); lastT = t;
      const cam = ctx.camera; if (!cam) return;
      cam.getWorldPosition(_cp);
      { const wm = ctx.shared.walkMode; meAt = wm && wm.on && typeof wm.at === "function" ? wm.at() : null; }   // WALKERS_ASIDE_702
      const busy = demoOn();
      wlOne = false; ahBudget = 0; ahFly = !!(ctx.shared.isFlying && ctx.shared.isFlying());   // WALK_AHEAD_700: הקרניים שנורו בפריים הזה; בזמן תעופה - בלי בדיקה
        for (const Z of ZONES) {
        const cx = (Z.x0 + Z.x1) / 2, cz = (Z.z0 + Z.z1) / 2, R = Math.hypot(Z.x1 - Z.x0, Z.z1 - Z.z0) / 2 + 260;
        const lay = Z.layer ? ctx.layers && ctx.layers[Z.layer] : null, zy = Z.y != null ? Z.y : Z.ylo != null ? Z.ylo : 0;
        const near = !busy && (!Z.layer || (lay && lay.visible && (!Z.ground || typeof ctx.shared.irGroundH === "function"))) && Math.hypot(_cp.x - cx, _cp.z - cz) < (Z.R ? Math.hypot(Z.x1 - Z.x0, Z.z1 - Z.z0) / 2 + Z.R : R) && _cp.y < zy + 300;
        if (!near) { if (Z.W) for (const W of Z.W) W.K.G.visible = false; continue; }
        if (Z.bi == null) build(Z);
        if (!Z.ready) { Z.want = true; idleAsk(); continue; }   // WALK_IDLE_700: נמדדת בזמן הפנוי (idleWork), לא בפריים
        // WALKERS_EAGER_700: הפעם הראשונה שהדמויות נראות (העלאת הצורות, והציור הראשון שלהן ושל צלן) - לא באמצע תעופה, אלא כשהיא נגמרת
        if (!Z.shown) { const fl = ctx.shared.isFlying; if (fl && fl()) continue; Z.shown = true; }
        for (const W of Z.W) {
          W.K.G.visible = walkerShown(W); if (W.sw > 0 && (W.wait > 0 || W.tx == null || W.pv)) { W.sw = Math.max(0, W.sw - dt * 3); W.ph += dt * 6.2 * W.sw; FKW.stroll(W.K, W.ph, W.sw); }
          if (meAt && W.K.G.visible && aside(meAt, Z, W, dt)) { W.ph += dt * 5; W.sw = Math.min(1, (W.sw || 0) + dt * 5); FKW.stroll(W.K, W.ph, W.sw); if (W.wait > 0 || W.tx == null || W.pv) { FKW.stand(W.K, W.x, W.y, W.z, W.yaw, 0); if (W.pv) { W.pv = null; W.tx = null; W.wait = 0.4; } } }   // WALKERS_ASIDE_702
          if (W.wait > 0) { W.wait -= dt; if (W.wait <= 0) pick(Z, W); continue; }
          if (W.tx == null) { pick(Z, W); continue; }
          if (W.pv) {   // WALK_AHEAD_700: עומד עד שדרכו נבדקה - שתי קרניים בפריים לכל ההולכים יחד (מספר קבוע, לא תקציב זמן: הלקח של WALKERS_LAZY_700); לא בזמן תעופה; ומי שלא נבדק בתוך שנייה וחומש יוצא לדרכו כמו עד כאן
              // WALKERS_WALL_701: לפני הכול - קיר בינו לבין יעדו (דרך אחת בפריים); אם יש, הוא בוחר יעד אחר
              if (!W.pv.wl) {
                if (wlOne) continue; wlOne = true; W.pv.wl = 1;
                const wb = ctx.shared.wallBetween, ct = cellAt(Z, W.tx, W.tz);
                if (typeof wb === "function" && wb(W.x, W.y, W.z, W.tx, ct >= 0 ? Z.h[ct] : W.y, W.tz, Z.tol ? 2.2 : 1.3)) { W.pv = null; W.tx = null; W.wait = 0.3; continue; }
              }
              if (ahFly || (W.pv.w = (W.pv.w || 0) + dt) > 1.2) W.pv = null;
              else { while (W.pv && ahBudget < 2) { ahBudget++; if (pathCheck(Z, W)) break; } if (W.pv || W.tx == null) continue; }
            }
          const dx = W.tx - W.x, dz = W.tz - W.z, d = Math.hypot(dx, dz), v = 2.8 * dt   /* (יוני, 06:37: ״ההולכים הולכים לאט״ - 2.8 אמות בשנייה, קצב הליכה של אדם; עד כאן 2.1) */;
          if (d < 0.2) { W.tx = null; W.wait = 1.5 + Z.rnd() * 5; FKW.stand(W.K, W.x, W.y, W.z, W.yaw, 0); continue; }
          const goal = Math.atan2(dx, dz); let dy = goal - W.yaw; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI;
          W.yaw += dy * Math.min(1, dt * 4);
          const s = Math.min(v, d); W.x += dx / d * s; W.z += dz / d * s;
          const c = cellAt(Z, W.x, W.z); if (c >= 0 && Z.ok[c]) W.y = Z.h[c];
          W.ph += dt * 6.2; W.sw = Math.min(1, (W.sw || 0) + dt * 3);   // STROLL_702: פסיעה של אמה וחצי (עד כאן רעד מהיר, וידיים שאינן זזות)
          FKW.stand(W.K, W.x, W.y + Math.abs(Math.sin(W.ph)) * 0.03, W.z, W.yaw, 0); if (W.sh !== false) FKW.stroll(W.K, W.ph, W.sw);
        }
      }
    });
    ctx.shared.walkers = { zones: ZONES, build };   // (לבדיקות)
  }

