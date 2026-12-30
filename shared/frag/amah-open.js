  // HOUSES: sheni
  // ===== AMAH_OPEN_702 (shared/frag/amah-open.js) - פתיחת הנקב של אמת המים ברחיצת העזרה (57-pesach.js). יוני, 28.12.2026, 08:03: ״בקורבן פסח, כששוטפים את העזרה, אני ביקשתי
  // כמה פעמים שיראו שפותחים את אמת המים״; ולפני כן, 10.12.2026: ״צריך להוסיף איך היו רוחצים (פותחים את פקק אמת המים)״. המקור - רש״י, פסחים סד. (2162:3014): ״שאמת המים מהלכת
  // בעזרה וכשהן רוצין להדיח העזרה פוקקין את נקב יציאתה והמים פושטין והולכין על גדותיה ומדיחין את כל העזרה... ואחר כך פותחין הנקב והמים יוצאים״; ושם סה: (2162:3076): ״את נקב
  // חומת העזרה שהדמים המתערבין באמה יוצאים בו לחוץ, והיו פוקקין אותו בכל ערבי פסחים״ - לכן הנקב הוא בחומת העזרה, והוא כבר פקוק כשמתחילה הרחיצה, והדם עומד עד ארכובותיהם.
  // מה רואים: ברגלי הכותל הדרומי נקב, רחב כמעט אמה, מן הרצפה ומעלה, ובו פקק של עץ כרוך במטלית; חבלו תלוי על וו שבכותל. כהן הולך אליו על איצטבא (״דמסגי אאיצטבי״, סה: - ובגדיו אינם נוגעים בדם),
  // נוטל את החבל ושולף את הפקק, והמים והדם יוצאים. בחירת מודל: מקום הנקב לאורך הכותל וגודלו, צורת הפקק, החבל והוו, האיצטבא שליד הכותל, וזמני כל שלב.
  // כל המספרים כאן - כפי שהדברים מוצגים (noWarp: הכותל הדרומי ב־67.5), ולא במספרי הבית (58-warp.js); view(p) - נקודה כזאת, במספרי הבית, בשביל המצלמה.
  //   tm_amahOpen(ctx2, G, { F, KK }) -> { X, ZW, T, at(w, level, on), hole }   w - שניות מתחילת הרחיצה; level - גובה המים מעל הרצפה; on - ההדגמה מוצגת
  function tm_amahOpen(ctx2, G, o) {
    const F = o.F, M2 = ctx2.M, H2 = ctx2.H, FK = tm_figKit(ctx2, o.KK, G), clamp = (v, a, b) => (v < a ? a : v > b ? b : v), lerp = (a, b, u) => a + (b - a) * u, sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, win = (w, a, b) => sm((w - a) / (b - a));
    const X = 45.2, ZW = 67.5, HR = 0.46, HH = 0.86, HY = F + 0.66, BX = 43.4, BT = F + 1, HK = new Vector3(43.3, F + 2.98, ZW - 0.1);   // הנקב; האיצטבא וגובהה; הוו
    // הזמנים: הפשיטה של המים; הכהן הולך על האיצטבא; נוטל את החבל, שולף; והיציאה
    const T = { sp0: 0.8, sp1: 6.2, walk0: 4.2, grip0: 7.7, grip1: 8.4, up1: 9.1, out0: 9.6, out1: 10.9, dr0: 9.95, dr1: 17.2, end: 17.6 };
    const A = new Group(); A.name = "amahOpen"; A.visible = false; A.userData.noWarp = true; G.add(A); if (!FK) return { X, ZW, T, at() {}, view: (p) => p, hole: [X, HY, ZW] };
    // ---- הנקב: פתח כהה, ראשו קשת, וסביבו מסגרת של אבן מסותתת; והוו שבכותל
    const arch = (a, h, S, lo) => { S.moveTo(-a, lo || 0); S.lineTo(a, lo || 0); S.lineTo(a, h); S.absarc(0, h, a, 0, Math.PI, false); S.lineTo(-a, lo || 0); return S; };   // (lo - עד תחתית התעלה)
    {   // AMAH_COURT_800: הנקב עצמו ומסגרתו עומדים תמיד, בסוף אמת המים שבעזרה (amah-court.js); כאן - הוו בלבד
      const iron = new MeshStandardMaterial({ color: 0x4a4e55, roughness: 0.5, metalness: 0.5 }), k = new Mesh(new TorusGeometry(0.085, 0.02, 7, 16, Math.PI * 1.35), iron); k.rotation.set(0, Math.PI / 2, 0.55); k.position.set(HK.x, HK.y - 0.03, HK.z - 0.02); k.castShadow = true; A.add(k); }
    // ---- האיצטבא שליד הכותל: המשך של שורת האיצטבאות האחרונה, עד הכותל
    { const hb = ctx2.root.getObjectByName("highBenches"), bm = (hb && (hb.material || (hb.children[0] && hb.children[0].material))) || M2.stoneLight || M2.stone; for (const [y, h, w] of [[F, 0.88, 0.8], [F + 0.88, 0.12, 0.92]]) { const b = H2.box(A, w, h, 8.7, Array.isArray(bm) ? bm[0] : bm, BX, y, 62.0); b.castShadow = true; } }
    // ---- חבל: צינור דק לאורך קשת, שנקודותיו מתעדכנות. set(A, C, B) - קצה, נקודת הבטן, קצה
    const ropeM = new MeshStandardMaterial({ color: 0xb79a68, roughness: 0.95 });
    const mkRope = (r) => {
      const N = 18, R = 6, idx = []; for (let i = 0; i < N; i++) for (let j = 0; j < R; j++) { const a = i * R + j, b = i * R + (j + 1) % R, c = a + R, d = b + R; idx.push(a, b, c, b, d, c); }
      const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(new Float32Array((N + 1) * R * 3), 3)); g.setAttribute("normal", new Float32BufferAttribute(new Float32Array((N + 1) * R * 3), 3)); g.setIndex(idx); const m = new Mesh(g, ropeM); m.castShadow = true; m.frustumCulled = false; A.add(m);
      const p = new Vector3(), q = new Vector3(), t = new Vector3(), u = new Vector3(), v = new Vector3(), up = new Vector3(0, 1, 0), at = (a, c, b, s, out) => { const k = 1 - s; return out.set(k * k * a.x + 2 * s * k * c.x + s * s * b.x, k * k * a.y + 2 * s * k * c.y + s * s * b.y, k * k * a.z + 2 * s * k * c.z + s * s * b.z); };
      m.set = (a, c, b) => { const PA = g.attributes.position, NA = g.attributes.normal; for (let i = 0; i <= N; i++) { const s = i / N; at(a, c, b, s, p); at(a, c, b, Math.min(1, s + 0.02), q); at(a, c, b, Math.max(0, s - 0.02), t); q.sub(t).normalize(); u.crossVectors(q, Math.abs(q.y) > 0.97 ? t.set(1, 0, 0) : up).normalize(); v.crossVectors(u, q);
        for (let j = 0; j < R; j++) { const w = j / R * Math.PI * 2, x = Math.cos(w), y = Math.sin(w), k = i * R + j; NA.setXYZ(k, u.x * x + v.x * y, u.y * x + v.y * y, u.z * x + v.z * y); PA.setXYZ(k, p.x + NA.getX(k) * r, p.y + NA.getY(k) * r, p.z + NA.getZ(k) * r); } } PA.needsUpdate = NA.needsUpdate = true; };
      return m;
    };
    const rP = mkRope(0.032), rM = mkRope(0.032), rE = mkRope(0.032);   // מן הפקק אל היד (או הוו); בין שתי הידיים; והקצה התלוי
    // ---- הפקק: לוחות עץ בצורת הנקב, עבים, כרוכים במטלית בשוליהם, ושני בריחים של ברזל וטבעת לחבל. ראשית הצירים - אמצעו; פניו אל הצפון (‎-z)
    const wood = M2.cedar || new MeshStandardMaterial({ color: 0x8a5a32, roughness: 0.8 }), plug = new Group(), PH = 0.65, PLOW = tm_amahPlan.deep - 0.03; A.add(plug); { const ex = (a, h, d, m, z) => { const q = new Mesh(new ExtrudeGeometry(arch(a, h, new Shape(), -PLOW), { depth: d, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 1, curveSegments: 20 }), m); q.position.set(0, -PH, z); q.castShadow = true; plug.add(q); return q; };
      ex(HR - 0.05, HH - 0.02, 0.34, wood, -0.14); ex(HR - 0.012, HH, 0.16, new MeshStandardMaterial({ color: 0xc9bd9e, roughness: 1 }), 0.0);
      const iron = new MeshStandardMaterial({ color: 0x4f545c, roughness: 0.45, metalness: 0.55 }); for (const y of [-0.5, 0.34, 0.92]) { const q = new Mesh(new BoxGeometry(2 * HR - 0.16, 0.085, 0.03), iron); q.position.set(0, y - PH, -0.168); q.castShadow = true; plug.add(q); for (const x of [-0.3, 0.3]) { const n = new Mesh(new SphereGeometry(0.024, 8, 6), iron); n.position.set(x, y - PH, -0.186); plug.add(n); } }
      for (const x of [-0.15, 0.15]) { const q = new Mesh(new BoxGeometry(0.012, 1.1 + PLOW, 0.006), new MeshStandardMaterial({ color: 0x3a2616, roughness: 1 })); q.position.set(x, 0.58 - PH - PLOW / 2, -0.153); plug.add(q); }
      const t = new Mesh(new TorusGeometry(0.1, 0.022, 7, 18), iron); t.rotation.y = Math.PI / 2; t.position.set(0, 1.12 - PH, -0.24); plug.add(t); }
    // ---- המערבולת והקצף לפני הנקב, והזרם הדק שלאורך הרצפה בסוף
    const foam = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 128; const c = cv.getContext("2d"); c.translate(64, 64); c.lineCap = "round"; for (let k = 0; k < 28; k++) { const r = 5 + k * 2.05, a = k * 2.4; c.strokeStyle = "rgba(255,255,255," + (0.8 * (1 - k / 30)).toFixed(2) + ")"; c.lineWidth = 1.2 + (k % 3) * 0.9; c.beginPath(); c.arc(0, 0, r, a, a + 1.0 + (k % 4) * 0.4); c.stroke(); }
      const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; const m = new Mesh(new PlaneGeometry(2, 2).rotateX(-Math.PI / 2), new MeshStandardMaterial({ color: 0xf0d8d2, map: t, transparent: true, opacity: 0, depthWrite: false, roughness: 0.4 })); m.renderOrder = 5; m.visible = false; A.add(m); return m; })();
    // הזרם העכור שבתעלה, אחרי שהרצפה התרוקנה (AMAH_COURT_800; עד כאן - פס על הרצפה)
    const rill = tm_waterRibbon([[30, tm_amahPlan.Z], [42.6, tm_amahPlan.Z], [44.3, tm_amahPlan.Z], [X - 0.2, tm_amahPlan.Z + 0.06], [X - 0.02, tm_amahPlan.Z + 0.3], [X, 60.4], [X, 63], [X, ZW - 0.02]], { width: () => 0.5, ground: () => F - tm_amahPlan.water, lift: 0.018, edge: 1, speed: 2.4, scale: 0.35, color: 0x7d6a70, emissive: 0x201414, glow: 0.2, alpha: (u) => Math.min(1, u * 4) }); rill.renderOrder = 4; rill.visible = false; A.add(rill);
    const DR = new InstancedMesh(new SphereGeometry(0.032, 6, 5), new MeshStandardMaterial({ color: 0x9a6a68, roughness: 0.15, transparent: true, opacity: 0.9 }), 30); DR.frustumCulled = false; DR.visible = false; A.add(DR); const m4 = new Matrix4();
    // ---- הכהן: יחף, בבגדי לבן, על האיצטבא
    const K = FK.kohen(53, "amahPriest", null, { waist: true }); K.G.userData.noWarp = true;
    const RH = FK.RH, LH = FK.LH, v0 = new Vector3(), v1 = new Vector3(), v2 = new Vector3(), v3 = new Vector3(), a0 = new Vector3(), a1 = new Vector3(), c0 = new Vector3(), hR = new Vector3(), hL = new Vector3(), tR = new Vector3(), tL = new Vector3(), ringAt = new Vector3(X, F + 1.13, ZW - 0.45);
    // אחיזה בחבל: Cw - מקום היד בעולם; D - כיוון החבל בעולם, מן היד אל המשא
    const grip = (sd, Cw, D, out) => { FK.toL(K, Cw, v0); FK.toL(K, v3.copy(Cw).add(D), v1).sub(v0).normalize(); v2.set(sd * 0.25, 0.4, -0.88); FK.holdAt(K, sd, v0.clone(), v1.clone(), v2.clone(), "fist", out); };
    const Z1 = 66.0, WAY = [58.4, Z1], YAW1 = Math.atan2(X - BX, ZW - 0.4 - Z1), PL0 = new Vector3(X, F + 0.012 + PH, ZW - 0.12);
    const feet = (ph, a) => { for (const sd of [1, -1]) { const f = K.feet[sd], s = Math.sin(ph) * a; f.position.z = sd * s * 0.2; f.position.y = a > 0 ? Math.max(0, sd * Math.cos(ph)) * 0.06 * a : 0; } };
    let held = false;
    const at = (w, level, on) => {
      // הנקב הוא בכותל (AMAH_COURT_800), ולכן בזמן שמביטים בו מקרוב הכותל הדרומי עומד אטום: הנעיצה מתחילה כשהמבט מגיע אליו, ומסתיימת כשהוא מתרחק
      { const fh = ctx2.shared.fadeHold, want = !!on && w > 5.2 && w < T.end + 0.1 && ctx2.camera.position.z < 66; if (fh && want !== held) { held = want; if (want) fh.set(view([X - 0.6, F + 1.8, ZW - 0.7])); else fh.on = false; } }
      A.visible = !!on; K.G.visible = !!on && w > T.walk0 - 0.5; if (!on) return; const L = F + (level || 0), wLvl = clamp((level || 0) / 0.3, 0, 1);
      const o1 = win(w, T.out0, T.out0 + 0.4), o2 = win(w, T.out0 + 0.25, T.out1), lay = win(w, 12.6, 13.8);   // הפקק: יוצא מן הנקב; נופל על פניו וצף על המים, וכשהם יורדים - מונח על הרצפה; והכהן מניח את ידיו
      plug.position.copy(PL0); plug.rotation.set(0, 0, 0);
      const wu = clamp((w - T.walk0) / 2.6, 0, 1), dn = win(w, T.grip0, T.grip1), up = win(w, T.grip1, T.up1), bk = win(w, T.out0 - 0.12, T.out0 + 0.75), hasRope = dn > 0.7 || w >= T.grip1;
      if (K.G.visible) {
        const z = lerp(WAY[0], WAY[1], wu) - 0.75 * bk, turn = win(w, T.walk0 + 2.3, T.walk0 + 2.9), yaw = YAW1 * turn; FK.stand(K, BX, BT, z, yaw, -0.09 * bk * (1 - lay)); FK.stroll(K, w * 6.4, wu > 0 && wu < 1 ? 1 : 0); if (!(wu > 0 && wu < 1)) feet(bk * Math.PI, bk > 0 && bk < 1 ? 1 : 0);
        const sy = Math.sin(yaw), cy = Math.cos(yaw), P = (f, h, a, out) => out.set(BX + sy * f + cy * a, BT + h, z + cy * f - sy * a);
        if (dn > 0) {   // היד הימנית אל הוו, נוטלת את החבל; ואז שתי הידיים לפניו; שליפה לאחור; ולבסוף הפקק מונח
          P(0.7, lerp(1.4, 1.25, bk), 0.06, v0); tL.copy(v0); P(lerp(0.52, 0.3, bk), lerp(1.55, 1.38, bk), -0.12, v0); tR.copy(HK).setY(HK.y - 0.12).setZ(HK.z - 0.12).lerp(v0, up);
          if (lay > 0) { tL.y = lerp(tL.y, BT + 0.95, lay); tR.y = lerp(tR.y, BT + 1.12, lay); }
          if (dn < 0.999) { P(0.2, 0.95, -0.34, v0); tR.lerp(v0, 1 - dn); }
          FK.stoopFor(K, [[RH, tR]].concat(up > 0.4 ? [[LH, tL]] : []), 1, { min: 0.03 + 0.2 * lay });
          a0.copy(ringAt).sub(up > 0.5 ? tL : tR).normalize();
          if (hasRope) grip(RH, tR, up > 0.5 ? a1.copy(tL).sub(tR).normalize() : a0, hR); else FK.reach(K, RH, tR, "rest");
          if (up > 0.45) grip(LH, tL, a0.copy(ringAt).sub(tL).normalize(), hL); else FK.rest(K, LH);
          if (o1 > 0) { v0.set(X - 0.04, PL0.y + 0.04, ZW - 0.95); plug.position.copy(PL0).lerp(v0, o1); v1.set(X + 1.35, Math.max(F + 0.17, L + 0.02 + 0.03 * Math.sin(w * 3.1) * wLvl), ZW - 1.9);   /* AMAH_COURT_800: לצד התעלה, על הרצפה */  plug.position.lerp(v1, o2); plug.rotation.set(1.5 * o2 + 0.05 * Math.sin(w * 2.7) * o2 * wLvl, 0.28 * o2, 0.05 * Math.sin(w * 2.2) * o2 * wLvl); }
        }
      }
      // החבלים
      plug.updateMatrixWorld(true); ringAt.set(0, 1.12 - PH, -0.33); plug.localToWorld(ringAt); a0.copy(ringAt);
      if (!hasRope) {   // תלוי על הוו, וקצהו משתלשל
        a1.copy(HK).setZ(HK.z - 0.06); c0.set((a0.x + a1.x) / 2, Math.min(a0.y, a1.y) + 0.35, a0.z - 0.12); rP.set(a0, c0, a1); rM.visible = false; a0.copy(a1); a1.set(HK.x - 0.12, F + 1.85, HK.z - 0.05); c0.set(HK.x - 0.1, HK.y + 0.05, HK.z - 0.08); rE.set(a0, c0, a1);
      } else {
        const two = up > 0.45, H1 = two ? hL : hR; const tight = Math.max(win(w, T.up1 - 0.25, T.out0), o2); a1.copy(H1); c0.copy(a0).add(a1).multiplyScalar(0.5); c0.y -= 0.42 * (1 - tight) + 0.3 * lay; rP.set(a0, c0, a1);
        rM.visible = two; if (two) { a0.copy(hL); a1.copy(hR); c0.copy(a0).add(a1).multiplyScalar(0.5); rM.set(a0, c0, a1); } a0.copy(hR); a1.set(hR.x - 0.16, hR.y - 0.85, hR.z - 0.16); c0.set(hR.x - 0.12, hR.y - 0.05, hR.z - 0.14); rE.set(a0, c0, a1);
      }
      // הקצף לפני הנקב; הזרם הדק; הטיפות
      const fo = win(w, T.out0 + 0.2, T.out0 + 0.7) * (1 - win(w, T.dr1 - 2.6, T.dr1 - 1.4)); foam.visible = fo > 0.01; if (foam.visible) { foam.material.opacity = 0.85 * fo; foam.position.set(X, lerp(F - tm_amahPlan.water + 0.03, L + 0.02, clamp((level || 0) / 0.06, 0, 1)), ZW - 0.95); foam.rotation.y = -w * 6.5; const s = (0.55 + 0.35 * fo) * lerp(0.62, 1, clamp((level || 0) / 0.06, 0, 1)); foam.scale.set(s, 1, s); }
      const ri = win(w, T.dr1 - 3.4, T.dr1 - 2.4) * (1 - win(w, T.end + 0.4, T.end + 1.6)); rill.visible = ri > 0.01; rill.material.opacity = 0.75 * ri;
      const dt = w - (T.out0 + 0.4); DR.visible = dt > 0 && dt < 1.6; if (DR.visible) { for (let i = 0; i < DR.count; i++) { const h1 = (i * 0.618) % 1, h2 = (i * 0.414) % 1, u = dt - h1 * 0.8, b = u > 0 && u < 0.6 ? 1 : 0; m4.makeScale(b, b * 1.5, b).setPosition(plug.position.x + (h2 - 0.5) * 0.6 + (h1 - 0.5) * u * 0.8, Math.max(L, plug.position.y - 0.3 - 4.2 * u * u), plug.position.z + (h1 - 0.5) * 0.5); DR.setMatrixAt(i, m4); } DR.instanceMatrix.needsUpdate = true; }
    };
    A.traverse((m) => { if (m.isMesh) { m.userData.noPick = true; if (m !== foam && m !== rill) m.receiveShadow = true; } });
    // נקודה מוצגת - במספרי הבית (המצלמה של ההדגמה מזיזה את נקודותיה בעצמה)
    const view = (p) => { const W = ctx2.shared.warpP; if (typeof W !== "function") return p; const h = p.slice(); for (let i = 0; i < 24; i++) { const q = W(h); h[0] += (p[0] - q[0]) * 0.7; h[2] += (p[2] - q[2]) * 0.7; } return h; };
    return { X, ZW, T, at, view, hole: view([X, HY, ZW]), K };
  }
  // ===== AMAH_OPEN_702 END
