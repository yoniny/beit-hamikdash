  // HOUSES: sheni
  // ===== AMAH_OPEN_702 (shared/frag/amah-open.js) - פתיחת הנקב של אמת המים ברחיצת העזרה (57-pesach.js). יוני, 28.12.2026, 08:03: ״בקורבן פסח, כששוטפים את העזרה, אני ביקשתי
  // כמה פעמים שיראו שפותחים את אמת המים״; ולפני כן, 10.12.2026: ״צריך להוסיף איך היו רוחצים (פותחים את פקק אמת המים)״. המקור - רש״י, פסחים סד. (2162:3014): ״שאמת המים מהלכת
  // בעזרה וכשהן רוצין להדיח העזרה פוקקין את נקב יציאתה והמים פושטין והולכין על גדותיה ומדיחין את כל העזרה... ואחר כך פותחין הנקב והמים יוצאים״; ושם סה: (2162:3076): ״את נקב
  // חומת העזרה שהדמים המתערבין באמה יוצאים בו לחוץ, והיו פוקקין אותו בכל ערבי פסחים״ - לכן הנקב הוא בחומת העזרה, והוא כבר פקוק כשמתחילה הרחיצה, והדם עומד עד ארכובותיהם.
  // מה רואים: ברגלי הכותל הדרומי נקב עגול, ובו פקק של עץ כרוך במטלית; חבלו תלוי על וו שבכותל. כהן הולך אליו על איצטבא (״דמסגי אאיצטבי״, סה: - ובגדיו אינם נוגעים בדם),
  // נוטל את החבל ושולף את הפקק, והמים והדם יוצאים. בחירת מודל: מקום הנקב לאורך הכותל וגודלו, צורת הפקק, החבל והוו, האיצטבא שליד הכותל, וזמני כל שלב.
  //   tm_amahOpen(ctx2, G, { F, KK }) -> { X, ZW, T, at(w, level, on), hole }   w - שניות מתחילת הרחיצה; level - גובה המים מעל הרצפה; on - ההדגמה מוצגת
  function tm_amahOpen(ctx2, G, o) {
    const F = o.F, M2 = ctx2.M, H2 = ctx2.H, FK = tm_figKit(ctx2, o.KK, G), clamp = (v, a, b) => (v < a ? a : v > b ? b : v), lerp = (a, b, u) => a + (b - a) * u, sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, win = (w, a, b) => sm((w - a) / (b - a));
    const X = 45.2, ZW = 67.5, HR = 0.44, HY = F + 0.48, BX = 43.4, BT = F + 1, HK = new Vector3(44.05, F + 2.62, ZW - 0.1);   // הנקב; האיצטבא וגובהה; הוו
    // הזמנים: הפשיטה של המים; הכהן הולך על האיצטבא; נוטל את החבל, שולף; והיציאה
    const T = { sp0: 0.8, sp1: 6.2, walk0: 4.2, grip0: 7.7, grip1: 8.4, up1: 9.1, out0: 9.6, out1: 10.9, dr0: 9.95, dr1: 17.2, end: 17.6 };
    const A = new Group(); A.name = "amahOpen"; A.visible = false; G.add(A); if (!FK) return { X, ZW, T, at() {}, hole: [X, HY, ZW] };
    // ---- הנקב: פתח כהה, וסביבו טבעת של אבן מסותתת; והוו שבכותל
    { const dark = new MeshStandardMaterial({ color: 0x0a0807, roughness: 1 }), h = new Mesh(new CircleGeometry(HR + 0.01, 32), dark); h.rotation.y = Math.PI; h.position.set(X, HY, ZW - 0.012); A.add(h);
      const S = new Shape(); S.absarc(0, 0, HR + 0.24, 0, Math.PI * 2, false); const hp = new Path(); hp.absarc(0, 0, HR, 0, Math.PI * 2, true); S.holes.push(hp);
      const r = new Mesh(new ExtrudeGeometry(S, { depth: 0.09, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 30 }), M2.stoneLight || M2.stone); r.position.set(X, HY, ZW - 0.1); r.castShadow = true; A.add(r);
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
    // ---- הפקק: עץ, רחב מבחוץ וצר מבפנים, כרוך במטלית, ובו טבעת של ברזל
    const wood = M2.cedar || new MeshStandardMaterial({ color: 0x8a5a32, roughness: 0.8 }), plug = new Group(); A.add(plug); { const b = new Mesh(new CylinderGeometry(HR - 0.07, HR + 0.02, 0.42, 30).rotateX(Math.PI / 2), wood); b.castShadow = true; plug.add(b);
      const c = new Mesh(new CylinderGeometry(HR - 0.035, HR + 0.012, 0.2, 30, 1, true).rotateX(Math.PI / 2), new MeshStandardMaterial({ color: 0xcfc3a6, roughness: 1, side: DoubleSide })); c.position.z = 0.03; plug.add(c);
      const iron = new MeshStandardMaterial({ color: 0x4f545c, roughness: 0.45, metalness: 0.55 }), t = new Mesh(new TorusGeometry(0.1, 0.022, 7, 18), iron); t.rotation.y = Math.PI / 2; t.position.z = -0.3; plug.add(t); for (const s of [0, Math.PI / 2]) { const q = new Mesh(new BoxGeometry(0.62, 0.075, 0.03), iron); q.rotation.z = s; q.position.z = -0.222; plug.add(q); } }
    // ---- המערבולת והקצף לפני הנקב, והזרם הדק שלאורך הרצפה בסוף
    const foam = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 128; const c = cv.getContext("2d"); c.translate(64, 64); c.lineCap = "round"; for (let k = 0; k < 28; k++) { const r = 5 + k * 2.05, a = k * 2.4; c.strokeStyle = "rgba(255,255,255," + (0.8 * (1 - k / 30)).toFixed(2) + ")"; c.lineWidth = 1.2 + (k % 3) * 0.9; c.beginPath(); c.arc(0, 0, r, a, a + 1.0 + (k % 4) * 0.4); c.stroke(); }
      const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; const m = new Mesh(new PlaneGeometry(2, 2).rotateX(-Math.PI / 2), new MeshStandardMaterial({ color: 0xf0d8d2, map: t, transparent: true, opacity: 0, depthWrite: false, roughness: 0.4 })); m.renderOrder = 5; m.visible = false; A.add(m); return m; })();
    const rill = tm_waterRibbon([[X - 0.5, 57.5], [X + 0.12, 61], [X - 0.1, 64.4], [X, ZW - 0.06]], { width: (u) => 0.5 - 0.18 * u, ground: () => F, lift: 0.024, edge: 0.7, speed: 2.4, scale: 0.35, color: 0x7d6a70, emissive: 0x201414, glow: 0.2, alpha: (u) => Math.min(1, u * 4) }); rill.renderOrder = 4; rill.visible = false; A.add(rill);
    const DR = new InstancedMesh(new SphereGeometry(0.032, 6, 5), new MeshStandardMaterial({ color: 0x9a6a68, roughness: 0.15, transparent: true, opacity: 0.9 }), 30); DR.frustumCulled = false; DR.visible = false; A.add(DR); const m4 = new Matrix4();
    // ---- הכהן: יחף, בבגדי לבן, על האיצטבא
    const K = FK.kohen(53, "amahPriest", null, { waist: true }), RH = FK.RH, LH = FK.LH, v0 = new Vector3(), v1 = new Vector3(), v2 = new Vector3(), v3 = new Vector3(), a0 = new Vector3(), a1 = new Vector3(), c0 = new Vector3(), hR = new Vector3(), hL = new Vector3(), tR = new Vector3(), tL = new Vector3();
    // אחיזה בחבל: Cw - מקום היד בעולם; D - כיוון החבל בעולם, מן היד אל המשא
    const grip = (sd, Cw, D, out) => { FK.toL(K, Cw, v0); FK.toL(K, v3.copy(Cw).add(D), v1).sub(v0).normalize(); v2.set(sd * 0.25, 0.4, -0.88); FK.holdAt(K, sd, v0.clone(), v1.clone(), v2.clone(), "fist", out); };
    const Z1 = 65.35, WAY = [58.4, Z1], YAW1 = Math.atan2(X - BX, ZW - 0.4 - Z1), PL0 = new Vector3(X, HY, ZW - 0.16);
    const feet = (ph, a) => { for (const sd of [1, -1]) { const f = K.feet[sd], s = Math.sin(ph) * a; f.position.z = sd * s * 0.2; f.position.y = a > 0 ? Math.max(0, sd * Math.cos(ph)) * 0.06 * a : 0; } };
    const at = (w, level, on) => {
      A.visible = !!on; K.G.visible = !!on && w > T.walk0 - 0.5; if (!on) return; const L = F + (level || 0);
      const o1 = win(w, T.out0, T.out0 + 0.36), o2 = win(w, T.out0 + 0.3, T.out1), lay = win(w, 12.4, 13.6);   // הפקק: יוצא מן הנקב; עולה מן המים ונתלה בחבל; ומונח על האיצטבא
      plug.position.copy(PL0); plug.rotation.set(0, 0, 0);
      const wu = clamp((w - T.walk0) / 2.6, 0, 1), dn = win(w, T.grip0, T.grip1), up = win(w, T.grip1, T.up1), bk = win(w, T.out0 - 0.12, T.out0 + 0.75), hasRope = dn > 0.7 || w >= T.grip1;
      if (K.G.visible) {
        const z = lerp(WAY[0], WAY[1], wu) - 0.75 * bk, turn = win(w, T.walk0 + 2.3, T.walk0 + 2.9), yaw = YAW1 * turn; FK.stand(K, BX, BT, z, yaw, -0.09 * bk * (1 - lay)); FK.stroll(K, w * 6.4, wu > 0 && wu < 1 ? 1 : 0); if (!(wu > 0 && wu < 1)) feet(bk * Math.PI, bk > 0 && bk < 1 ? 1 : 0);
        const sy = Math.sin(yaw), cy = Math.cos(yaw), P = (f, h, a, out) => out.set(BX + sy * f + cy * a, BT + h, z + cy * f - sy * a);
        if (dn > 0) {   // היד הימנית אל הוו, נוטלת את החבל; ואז שתי הידיים לפניו; שליפה לאחור; ולבסוף הפקק מונח
          P(0.7, lerp(1.4, 1.25, bk), 0.06, v0); tL.copy(v0); P(lerp(0.52, 0.3, bk), lerp(1.55, 1.38, bk), -0.12, v0); tR.copy(HK).setY(HK.y - 0.12).setZ(HK.z - 0.12).lerp(v0, up);
          if (lay > 0) { tL.y = lerp(tL.y, BT + 0.95, lay); tR.y = lerp(tR.y, BT + 1.12, lay); }
          if (dn < 0.999) { P(0.2, 0.95, -0.34, v0); tR.lerp(v0, 1 - dn); }
          FK.stoopFor(K, [[RH, tR]].concat(up > 0.4 ? [[LH, tL]] : []), 1, { min: 0.06 + 0.22 * lay });
          a1.copy(o2 > 0.02 ? v1.set(tL.x + 0.2, BT - 0.2, tL.z + 0.45) : PL0); a0.copy(a1).sub(up > 0.5 ? tL : tR).normalize();
          if (hasRope) grip(RH, tR, up > 0.5 ? a1.copy(tL).sub(tR).normalize() : a0, hR); else FK.reach(K, RH, tR, "rest");
          if (up > 0.45) { a1.copy(o2 > 0.02 ? v1.set(tL.x + 0.2, BT - 0.2, tL.z + 0.45) : PL0); grip(LH, tL, a0.copy(a1).sub(tL).normalize(), hL); } else FK.rest(K, LH);
          if (o1 > 0) { v0.set(X - 0.12, Math.max(HY, L - 0.42), ZW - 1.0); plug.position.copy(PL0).lerp(v0, o1); if (o2 > 0) { v1.set(tL.x + 0.12, BT + 0.52, tL.z + 0.3); v0.set(BX + 0.02, BT + HR + 0.02, z + 0.95); plug.position.lerp(v1, o2).lerp(v0, lay); plug.rotation.set(1.1 * o2 * (1 - lay) + 0.18 * Math.sin(w * 6.5) * o2 * (1 - win(w, T.out1, 12.6)), 0.35 * o2, 0); } }
        }
      }
      // החבלים
      plug.updateMatrixWorld(true); a0.set(0, 0, -0.38); plug.localToWorld(a0);
      if (!hasRope) {   // תלוי על הוו, וקצהו משתלשל
        a1.copy(HK).setZ(HK.z - 0.06); c0.set((a0.x + a1.x) / 2, Math.min(a0.y, a1.y) + 0.35, a0.z - 0.12); rP.set(a0, c0, a1); rM.visible = false; a0.copy(a1); a1.set(HK.x - 0.12, F + 1.45, HK.z - 0.05); c0.set(HK.x - 0.1, HK.y + 0.05, HK.z - 0.08); rE.set(a0, c0, a1);
      } else {
        const two = up > 0.45, H1 = two ? hL : hR; const tight = Math.max(win(w, T.up1 - 0.25, T.out0), o2); a1.copy(H1); c0.copy(a0).add(a1).multiplyScalar(0.5); c0.y -= 0.42 * (1 - tight) + 0.3 * lay; rP.set(a0, c0, a1);
        rM.visible = two; if (two) { a0.copy(hL); a1.copy(hR); c0.copy(a0).add(a1).multiplyScalar(0.5); rM.set(a0, c0, a1); } a0.copy(hR); a1.set(hR.x - 0.16, hR.y - 0.85, hR.z - 0.16); c0.set(hR.x - 0.12, hR.y - 0.05, hR.z - 0.14); rE.set(a0, c0, a1);
      }
      // הקצף לפני הנקב; הזרם הדק; הטיפות
      const fo = win(w, T.out0 + 0.2, T.out0 + 0.7) * (1 - win(w, T.dr1 - 2.6, T.dr1 - 1.4)); foam.visible = fo > 0.01; if (foam.visible) { foam.material.opacity = 0.85 * fo; foam.position.set(X, L + 0.02, ZW - 0.95); foam.rotation.y = -w * 6.5; const s = 0.55 + 0.35 * fo; foam.scale.set(s, 1, s); }
      const ri = win(w, T.dr1 - 3.4, T.dr1 - 2.4) * (1 - win(w, T.end + 0.4, T.end + 1.6)); rill.visible = ri > 0.01; rill.material.opacity = 0.75 * ri;
      const dt = w - (T.out0 + 0.4); DR.visible = dt > 0 && dt < 1.6; if (DR.visible) { for (let i = 0; i < DR.count; i++) { const h1 = (i * 0.618) % 1, h2 = (i * 0.414) % 1, u = dt - h1 * 0.8, b = u > 0 && u < 0.6 ? 1 : 0; m4.makeScale(b, b * 1.5, b).setPosition(plug.position.x + (h2 - 0.5) * 0.6 + (h1 - 0.5) * u * 0.8, Math.max(L, plug.position.y - 0.3 - 4.2 * u * u), plug.position.z + (h1 - 0.5) * 0.5); DR.setMatrixAt(i, m4); } DR.instanceMatrix.needsUpdate = true; }
    };
    A.traverse((m) => { if (m.isMesh) { m.userData.noPick = true; if (m !== foam && m !== rill) m.receiveShadow = true; } });
    return { X, ZW, T, at, hole: [X, HY, ZW], K };
  }
  // ===== AMAH_OPEN_702 END
