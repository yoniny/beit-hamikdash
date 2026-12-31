  // plugin/js/add208.js
  // ===== Beit Sheni 1.9.9 (ADD_208): THE ADDITIONS OF THE "ערכי המקדש" ROUND =====
  // The user, 12.11.2026, on the report on the plugin "ערכי המקדש" (21:14, 21:41): "1. שניהם כמתג" (the golden chandelier: Rashi's lamp and
  // the Rambam's "שמשית"), "2. שים אותה ליד הנברשת" (the golden tablet), "3. אפשרות א'" (the thirteen shofarot in the Azara, by the altar,
  // to the right of one who comes in), "4. לשכת הכלים אפשר בתאים סביב ההיכל", "5. ... מתג לרש"י ורמב"ם, זו שיטה אחת, ומתג לתוספות" (Beit
  // HaEven), "8" (the ulam's courses in the Rambam's reading of the steps), "ב' שתיהן" (a door to the lepers' chamber, in both readings).
  // Every quotation in the cards (tools/cards_208.py, tools/rows_208.py) read in his library. Sizes, materials and exact places that the
  // sources do not give - model choices, said so in the cards.
  //@@include shiloach
  //@@include pilgrims
  async function buildAdd208(ctx2) {
    const { H: H2, M: M2, LV } = ctx2;
    const SH = ctx2.shared;
    ctx2.layers = ctx2.layers || {};
    const grp = (name, visible) => { const g = new Group(); g.name = name; g.visible = visible !== false; ctx2.root.add(g); ctx2.layers[name] = g; return g; };
    const lbl = (text, x, y, z, size, layer) => ctx2.labels.push(Object.assign({ text, x, y, z, size: size || 1.2 }, layer ? { layer } : {}));
    const mesh = (g, geo, mat, x, y, z) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
    // TORCH_GLARE_702 (M-027, הסריקה הכללית: ״האבוקות מסנוורות - כתם לבן במקום האנשים והאש״): שתי סיבות. (א) מנוע אורות הלילה (90-entry.js, FIRES_486) ספר את האבוקות שבידי ההולכים
    // כמדורות: לכל ארבע אמות מהן זוהר של שש עשרה אמה, ושלושה אורות חזקים (עד 124) בתוך הקהל. עכשיו האבוקות שבידי אדם מסומנות noFire, ומאירות באורות של ההדגמה עצמה (התאורה הכללית, החזקה,
    // לא השתנתה). (ב) הלהבה החיה היא תוספת אור בלבד, ומול רצפה מוארת היא נעלמת, והאבוקה נראתה כבויה. torchBody - הלהבה צפופה וכתומה יותר, ומכסה את מה שמאחוריה, כאש של ממש
    //@@include torch-body
    const torchBody = tm_torchBody;
    // the first surface under (x, z) from above, or along a ray - the places of the new pieces follow what the other modules built
    const rc = new Raycaster(), V0 = new Vector3(), V1 = new Vector3();
    const solid = (o) => o.isMesh && o.visible !== false && !(o.material && o.material.transparent && o.material.opacity < 0.5);
    let mw = false, castIdx = null;
    const castFrom = (from, dir, fallback) => {
      if (!mw) { ctx2.root.updateMatrixWorld(true); mw = true; }   // built this frame: no matrices until updated
      rc.camera = ctx2.camera;   // the labels' sprites need it (TAMID_QA_207)
      rc.set(V0.set(from[0], from[1], from[2]), V1.set(dir[0], dir[1], dir[2]).normalize());
      // CAST_FAST_441 (the user 25.11.2026: "כל ה360 נתקע"; measured: the aqueducts' late build, 4 s after the house is shown, took 0.86 s
      // in one frame - every one of its ~200 rays went through every object of the model): the same answer - the nearest hit on a visible
      // solid mesh - from an index made once a frame: the visible solid meshes with their world boxes, in cells of 16 amot by their plan.
      // A ray straight down tests only the meshes whose plan holds its point (and the few that span the model); any other ray tests the
      // meshes whose box it crosses.
      if (!castIdx) {
        const all = [], cells = new Map(), big = [], C = 16;
        const walk = (o) => {
          if (o.visible === false) return;
          if (solid(o)) {
            let b = null;
            try {
              if (!o.isSkinnedMesh) {
                if (o.isInstancedMesh) { if (typeof o.computeBoundingBox === "function") { o.computeBoundingBox(); b = o.boundingBox ? o.boundingBox.clone().applyMatrix4(o.matrixWorld) : null; } }
                else if (o.geometry) { if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); b = o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld); }
              }
            } catch (_) { b = null; }
            if (b && !Number.isFinite(b.min.x + b.min.y + b.min.z + b.max.x + b.max.y + b.max.z)) b = null;
            const e = { o, b };
            all.push(e);
            if (!b) big.push(e);
            else {
              const x0 = Math.floor(b.min.x / C), x1 = Math.floor(b.max.x / C), z0 = Math.floor(b.min.z / C), z1 = Math.floor(b.max.z / C);
              if ((x1 - x0 + 1) * (z1 - z0 + 1) > 64) big.push(e);
              else for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) { const k = x + "," + z; let a = cells.get(k); if (!a) cells.set(k, a = []); a.push(e); }
            }
          }
          for (const k of o.children) walk(k);
        };
        for (const k of ctx2.root.children) walk(k);
        castIdx = { all, cells, big, C };
        const clear = () => { castIdx = null; };
        if (typeof requestAnimationFrame === "function") requestAnimationFrame(clear); else setTimeout(clear, 0);
      }
      {
        rc.near = 0; rc.far = Infinity;
        const I = castIdx, o0 = rc.ray.origin, d0 = rc.ray.direction, down = Math.abs(d0.x) < 1e-9 && Math.abs(d0.z) < 1e-9 && d0.y < 0;
        let list;
        if (down) {
          const a = I.cells.get(Math.floor(o0.x / I.C) + "," + Math.floor(o0.z / I.C)) || [];
          list = I.big.concat(a.filter((e) => e.b.min.x <= o0.x && e.b.max.x >= o0.x && e.b.min.z <= o0.z && e.b.max.z >= o0.z && e.b.min.y <= o0.y));
        } else list = I.all.filter((e) => !e.b || e.b.containsPoint(o0) || rc.ray.intersectsBox(e.b));
        let best = null;
        const hs = [];
        for (const e of list) {
          if (e.b && best && e.b.distanceToPoint(o0) > best.distance) continue;
          hs.length = 0;
          rc.intersectObject(e.o, false, hs);
          for (const h of hs) if (!best || h.distance < best.distance) best = h;
        }
        return best ? best.point.clone() : fallback;
      }
    };
    const groundAt = (x, z, from, fallback) => { const q = typeof WARP !== "undefined" && WARP.h ? WARP.h(x, z) : [x, z], p = castFrom([q[0], from, q[1]], [0, -1, 0], null); return p ? p.y : fallback; };   // WARP_FLOOR_487: where (x, z) is shown
    SH.__add208QA = { groundAt, castFrom };   // for the checks

    // ---------- 1+2. HELENE'S CHANDELIER AND TABLET (Yoma 3:10) ----------
    // "הילני אמו עשתה נברשת של זהב על פתחו של היכל. ואף היא עשתה טבלא של זהב שפרשת סוטה כתובה עליה". The chandelier "על פתחו של
    // היכל" - over the Heichal's door (its east face x 1.5, the door z -5..5, y 22..42), in the ulam, above the golden vine (y ~43).
    // Two forms (the opinions row "הנברשת של הילני — צורתה"): Rashi (Yoma 37a "נברשתא - מנורה") and the Bartenura ("נברשת. מנורה") -
    // a hanging lamp (the default); the Rambam (commentary, Yoma 3:10) "כמו שמשית שעושין על פתחי הבתים מזכוכית והיא עשתה אותה מזהב
    // טוב ממורט" - a gold fan over the doorway. The tablet: Tosefta Sotah 2:1 "טבלא של זהב היתה קבועה בכותלו של היכל והיא נראית
    // [מבאולם]" - on the Heichal's front, north of its door (the side, the size and the height - model choices); its letters engraved
    // ("ובחריתה היתה" - the Rambam's responsum 7:2), drawn as rows of marks (what was written on it is disputed - the card).
    const wallX = (castFrom([12, 30, -12.5], [-1, 0, 0], new Vector3(1.5, 30, -12.5))).x;   // the Heichal's front, seen from the ulam
    const lampG = grp("heleneLamp", true), shamG = grp("heleneShamshit", false), tabG = grp("heleneTablet", true);
    {
      const LX = 4.6, LY = 48.6;   // in the ulam, 3 amot before the wall, over the vine
      tm_nivreshet(lampG, LX, LY, 0, 10.5, tm_vgold(M2.gold));   // VINE_702: שרשרת, גוף חרוט, שמונה קנים ובזיכים (עד כאן מוט, קערה וגלילים ישרים)
      lbl("הנברשת של הילני — כרש״י וברטנורא: מנורה (יומא ג, י)", LX + 0.5, LY + 3.2, 0, 1.4, "heleneLamp");
    }
    {
      const SY = 46.6, R = 3.4, X = wallX + 0.3;   // the fan over the doorway, on the wall above the vine
      const polished = new MeshStandardMaterial({ color: 0xffe08a, metalness: 0.35, roughness: 0.22, emissive: 0x8a6418, emissiveIntensity: 0.6, side: DoubleSide });
      const fan = tm_fanG(R);   // VINE_702
      const f = mesh(shamG, fan, polished, X, SY, 0); f.rotation.y = Math.PI / 2;
      const rim = mesh(shamG, new TorusGeometry(R, 0.12, 6, 40, Math.PI), M2.bronze, X + 0.02, SY, 0); rim.rotation.y = Math.PI / 2;
      mesh(shamG, new BoxGeometry(0.14, 0.24, R * 2 + 0.3), M2.bronze, X, SY - 0.12, 0);   // its base line
      const ray = new CylinderGeometry(0.035, 0.085, R * 0.94, 7).scale(0.8, 1, 1);
      for (let i = 0; i <= 12; i++) {   // the rays of the fan (a model choice)
        const a = (i / 12) * Math.PI, r = mesh(shamG, ray, M2.bronze, X + 0.06, SY + Math.sin(a) * R * 0.5, -Math.cos(a) * R * 0.5);
        r.rotation.x = a - Math.PI / 2;
      }
      const hub = mesh(shamG, new CylinderGeometry(0.7, 0.7, 0.14, 24, 1, false, 0, Math.PI), M2.bronze, X + 0.1, SY, 0);
      hub.rotation.z = Math.PI / 2; hub.rotation.x = -Math.PI / 2;
      lbl("השמשית של הילני — כרמב״ם (פירוש המשנה, יומא ג, י)", X + 2, SY + R + 1.4, 0, 1.4, "heleneShamshit");
    }
    await tm_yield();   // LOAD_SLICE_R10
    {
      const TX = wallX + 0.09, TY = 25.4, TZ = -12.5, TW = 2.4, TH = 1.7;   // north of the door, at the height of a man's eye over the floor (y 22)
      const cv = document.createElement("canvas"); cv.width = 256; cv.height = 180;
      const c2 = cv.getContext("2d");
      c2.fillStyle = "#e7c35a"; c2.fillRect(0, 0, 256, 180);
      c2.strokeStyle = "#8a6414"; c2.lineWidth = 6; c2.strokeRect(5, 5, 246, 170);
      c2.fillStyle = "#6e4e0c";
      for (let row = 0; row < 7; row++) for (let k = 0; k < 11; k++) {   // engraved marks in rows, right to left - not letters (model choice)
        const w = 8 + ((row * 7 + k * 13) % 9), x = 236 - k * 20 - w, y = 22 + row * 21;
        if (x > 14) c2.fillRect(x, y, w, 7);
      }
      const tex = new CanvasTexture(cv);
      tex.colorSpace = SRGBColorSpace;
      const pm = new MeshStandardMaterial({ map: tex, metalness: 0.55, roughness: 0.35, emissive: 0x5a400f, emissiveIntensity: 0.35 });
      mesh(tabG, new BoxGeometry(0.12, TH + 0.36, TW + 0.36), M2.bronze, TX - 0.02, TY + TH / 2, TZ);   // a frame, that it be seen on the gilded wall
      mesh(tabG, new BoxGeometry(0.1, TH, TW), [pm, M2.gold, M2.gold, M2.gold, M2.gold, M2.gold], TX + 0.06, TY + TH / 2, TZ);   // the engraved face toward the ulam (+x)
      lbl("טבלא של זהב — פרשת סוטה (יומא ג, י; תוספתא סוטה ב, א)", TX + 2.2, TY + TH + 1.1, TZ, 1.2, "heleneTablet");
      // HELENE_211 (decision 3 of the user, 14.11.2026: "כדאי שיהיה מבט מכוון או סימון"): the tablet is small on the great gilded wall.
      // The card's own switch "מבט" has a view that stands before it (content.json), and an amber frame glows round it for 15 s -
      // the feature heleneTabletGlow (as the upper storey's doorway, aliyahDoor). A sign of the model.
      {
        const gl = grp("heleneTabletGlow", false);
        const fm = new MeshBasicMaterial({ color: 0xff9a00 });
        const W2 = TW + 1.1, H2f = TH + 1.1, cy = TY + TH / 2, t = 0.2;
        for (const [h, w, y, z] of [[t, W2 + t, cy + H2f / 2, TZ], [t, W2 + t, cy - H2f / 2, TZ], [H2f, t, cy, TZ - W2 / 2], [H2f, t, cy, TZ + W2 / 2]]) {
          const b = new Mesh(new BoxGeometry(0.1, h, w), fm);
          b.position.set(TX + 0.16, y, z);
          b.userData.noPick = true;
          gl.add(b);
        }
        SH.features = SH.features || {};
        SH.features.heleneTabletGlow = { key: "heleneTabletGlow", isOn: () => gl.visible, on: () => { gl.visible = true; }, off: () => { gl.visible = false; } };
      }
    }
    // NIVR_SPARKS_211 (stage ב, point 34; the user: V): Yoma 37b (107:893) "תנא: בשעה שהחמה זורחת ניצוצות יוצאין ממנה, והכל יודעין
    // שהגיע זמן קריאת שמע"; Rashi (2157:1409) "ניצוצות - זהרורית שהחמה זורחת מן המזרח ונטה על פתח ההיכל שהוא לצד מערבי". Twinkling
    // sparks round the chandelier (Rashi's lamp) or the fan (the Rambam's shamshit) - whichever the row shows - while the feature
    // heleneSparks is on (a place's 15 s). Their number, size and twinkle: model choices.
    {
      // SPARKS_800 (יוני, 30.12.2026, 17:07, על תמונת הנברשת: ״אפשר לדייק את הניצוצות?״): עד כאן - עשרים ושישה סימני ״ועוד״ עבים, שכולם מהבהבים יחד. עכשיו, כלשון רש״י ״זהרורית״: נצנוץ - נקודת אור קטנה על הזהב
      // עצמו, וממנה קרניים דקיקות, באורכים שונים ובזוויות שונות. כל נצנוץ נדלק מהר, דועך לאט, ונדלק שוב במקום אחר על הנברשת. וניצוצות זעירים יוצאים ממנה (״ניצוצות יוצאין ממנה״), רובם מזרחה, אל השמש. מספרם וגודלם - בחירת מודל
      const H8 = (n) => { const q = Math.sin(n * 127.1 + 311.7) * 43758.5453; return q - Math.floor(q); };
      const mkTx = (N, draw) => { const cv = document.createElement("canvas"); cv.width = cv.height = N; draw(cv.getContext("2d"), N); const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace; return tx; };
      const halo = (c, N, r, st) => { const g8 = c.createRadialGradient(N / 2, N / 2, 0, N / 2, N / 2, r); for (const [k, v] of st) g8.addColorStop(k, v); c.fillStyle = g8; c.fillRect(0, 0, N, N); };
      const glint = [1, 2, 3, 4].map((sd) => mkTx(160, (c, N) => {
        const C = N / 2; halo(c, N, 46, [[0, "rgba(255,252,240,1)"], [0.06, "rgba(255,243,204,0.95)"], [0.16, "rgba(255,214,126,0.36)"], [0.45, "rgba(255,186,84,0.08)"], [1, "rgba(255,170,60,0)"]]);
        const n = 13; for (let i = 0; i < n; i++) {
          const a8 = (i + 0.62 * (H8(sd * 31 + i) - 0.5) * 2) / n * Math.PI * 2 + sd * 0.7, big = i % 3 === 0, len = big ? 44 + 34 * H8(sd * 17 + i * 3) : 12 + 20 * H8(sd * 23 + i * 5), w = big ? 1.25 : 0.8, dx = Math.cos(a8), dy = Math.sin(a8);
          const g8 = c.createLinearGradient(C, C, C + dx * len, C + dy * len); g8.addColorStop(0, "rgba(255,248,222,0.95)"); g8.addColorStop(0.35, "rgba(255,226,156,0.5)"); g8.addColorStop(1, "rgba(255,200,110,0)");
          c.fillStyle = g8; c.beginPath(); c.moveTo(C - dy * w, C + dx * w); c.lineTo(C + dx * len, C + dy * len); c.lineTo(C + dy * w, C - dx * w); c.closePath(); c.fill();
        }
      }));
      const mote = mkTx(48, (c, N) => halo(c, N, N / 2, [[0, "rgba(255,252,236,1)"], [0.22, "rgba(255,226,150,0.85)"], [0.55, "rgba(255,176,76,0.22)"], [1, "rgba(255,150,50,0)"]]));
      const glow8 = mkTx(96, (c, N) => halo(c, N, N / 2, [[0, "rgba(255,226,160,0.55)"], [0.4, "rgba(255,206,120,0.2)"], [1, "rgba(255,190,90,0)"]]));
      const SP = [], AD = { transparent: true, depthWrite: false, blending: AdditiveBlending };
      // spot(q1, q2, q3): נקודה על פני הזהב, מן המרכז; out: הכיוון החוצה ממנה
      const sparks = (parent, cx, cy, cz, spot, nG, nM, glowS) => {
        const sg = new Group(); sg.visible = false; parent.add(sg); sg.position.set(cx, cy, cz);
        const add8 = (map, ud) => { const sp = new Sprite(new SpriteMaterial(Object.assign({ map, color: 0xffffff, opacity: 0 }, AD))); sp.userData = Object.assign({ noPick: true, c: -1 }, ud); sp.renderOrder = 9; sg.add(sp); return sp; };
        const g8 = add8(glow8, { kind: 2, s: glowS }); g8.scale.setScalar(glowS); g8.renderOrder = 8;
        for (let i = 0; i < nG; i++) add8(glint[i % 4], { kind: 0, i, P: 0.9 + 1.5 * H8(i * 3.3), o: 4 * H8(i * 7.9) });
        for (let i = 0; i < nM; i++) add8(mote, { kind: 1, i, P: 1.1 + 1.3 * H8(i * 5.1 + 2), o: 5 * H8(i * 9.7 + 1) });
        SP.push(sg); sg.userData.spot = spot; return sg;
      };
      const ring8 = (R8, y8, q) => { const a8 = (q - 0.5) * 3.7; return [Math.cos(a8) * (R8 + 0.05) + 0.12, y8, Math.sin(a8) * (R8 + 0.05)]; };   // (בצד המזרחי: שם פוגעת בה החמה הזורחת, ומשם רואים אותה)
      sparks(lampG, 4.6, 48.7, 0, (q1, q2, q3) => (q1 < 0.42 ? ring8(1.53, 0.26 + 0.05 * q3, q2) : q1 < 0.66 ? ring8(1.6, 0.5 + 0.14 * q3, (Math.round(q2 * 4) + 0.12) / 4.24) : q1 < 0.86 ? ring8(1.0, 0.33, q2) : ring8(0.55 + 0.42 * q3, -0.42 + 0.44 * q3, q2)), 26, 54, 6.5);
      sparks(shamG, wallX + 0.6, 46.6, 0, (q1, q2) => { const a8 = q2 * Math.PI, r8 = 3.6 * Math.sqrt(0.15 + 0.85 * q1); return [0.24, Math.sin(a8) * r8, Math.cos(a8) * r8]; }, 32, 54, 9);
      SH.features = SH.features || {};
      SH.features.heleneSparks = { key: "heleneSparks", isOn: () => SP[0].visible, on: () => { for (const g2 of SP) g2.visible = true; }, off: () => { for (const g2 of SP) g2.visible = false; } };
      if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => {
        if (!SP[0].visible) return;
        const t = performance.now() / 1000;
        for (const g2 of SP) { if (!g2.parent || !g2.parent.visible) continue; for (const sp of g2.children) {
          const u = sp.userData, m = sp.material; if (u.kind === 2) { m.opacity = 0.5 + 0.12 * Math.sin(t * 1.7) + 0.08 * Math.sin(t * 4.3); continue; }
          const q = (t + u.o) / u.P, c = Math.floor(q), w = q - c, k = u.i * 13.7 + c * 5.3 + u.kind * 101;
          if (u.c !== c) { u.c = c; u.p = g2.userData.spot(H8(k), H8(k + 1), H8(k + 2)); if (u.kind === 0) { u.s = 0.55 + 1.35 * Math.pow(H8(k + 3), 1.5); m.rotation = H8(k + 4) * 6.283; sp.position.set(u.p[0], u.p[1], u.p[2]); } else { const l = Math.hypot(u.p[0], u.p[2]) || 1, d = 0.5 + 1.3 * H8(k + 5); u.v = [u.p[0] / l * d * 0.8 + 0.75 * H8(k + 6), 0.75 * (H8(k + 7) - 0.35), u.p[2] / l * d * 0.8 + 0.5 * (H8(k + 8) - 0.5)]; u.s = 0.075 + 0.085 * H8(k + 9); } }
          if (u.kind === 0) { const e = w < 0.1 ? w / 0.1 : Math.exp(-(w - 0.1) * 5.2); m.opacity = Math.min(1, e * 1.15); sp.scale.setScalar(u.s * (0.55 + 0.6 * e)); m.rotation += 0.0016; }
          else { const f8 = 1 - (1 - w) * (1 - w); sp.position.set(u.p[0] + u.v[0] * f8, u.p[1] + u.v[1] * f8 - 0.3 * w * w, u.p[2] + u.v[2] * f8); m.opacity = Math.min(1, w * 12) * Math.pow(1 - w, 1.4) * (0.75 + 0.25 * Math.sin(t * 23 + u.i)); sp.scale.setScalar(u.s * (1.1 - 0.5 * w)); }
        } }
      });
      ctx2.layers = ctx2.layers || {};
      ctx2.layers.heleneSparks = SP[0];   // the label's layer: shown with the sparks (in either form)
      lbl("״בשעה שהחמה זורחת ניצוצות יוצאין ממנה״ (יומא לז:)", 4.6, 54.6, 0, 1.3, "heleneSparks");
    }
    SH.helene = {
      mode: "rashi",
      set(m) { this.mode = m === "rambam" ? "rambam" : "rashi"; lampG.visible = this.mode === "rashi"; shamG.visible = this.mode === "rambam"; return this.mode; }
    };

    // ---------- 3. THE THIRTEEN SHOFAROT (Shekalim 6:1, 6:5) ----------
    // "שלשה עשר שופרות... היו במקדש". The Bartenura (Shekalim 2:1): "והיו עומדים בעזרה", learned from Jehoiada's chest - "ויתן אתו אצל
    // המזבח מימין בבוא איש בית ה'" (II Kings 12:10; Metzudat David: "בימין הבא אל הבית"). Here: in the Israelites' court (x 82.5..93.5) -
    // the nearest to the altar where one who brings his money may stand - north of the axis, to the right of one who comes in by Nikanor's
    // gate (a model choice). The form: "תבות צרות מלמעלה ורחבות מלמטה עקמות כעין שופר" (the Bartenura 6:1), "עגולות עקומות" (the
    // Rambam's commentary 6:1); the size and the metal - model choices.
    const shG = grp("shofarot", true);
    {
      const prof = [[0, 0], [0.52, 0], [0.56, 0.08], [0.52, 0.45], [0.44, 0.85], [0.33, 1.15], [0.24, 1.32], [0.2, 1.4], [0, 1.4]].map(([r, y]) => new Vector2(r, y));
      const body = tm_shofarBodyG();   // SPIN_702 (הצדודית כמו prof, מעוגלת)
      const neckCurve = new CatmullRomCurve3([new Vector3(0, 1.36, 0), new Vector3(0, 1.62, 0), new Vector3(0.12, 1.86, 0), new Vector3(0.38, 1.98, 0)]);
      const neck = new TubeGeometry(neckCurve, 24, 0.15, 24, false);
      const lip = new TorusGeometry(0.15, 0.04, 10, 28);
      // CHAMBERS_EAST_N2 (fix-n2): the Pinchas chamber now stands in the court of Israel (z -28.5..-19.5), so the thirteen chests stand in two
      // columns (x 85.5 and 88), seven rows 1.5 apart, from z -9.5 to -18.5 (one column, z -9.5..-34.7, until now)
      const X0 = 86.5, Z0 = -9.5, DZ = -1.5;   // the court of Israel's floor, east of the duchan (fix-b2, 22.11.2026, at fix-a2's request: the duchan and its steps moved 3 amot west, to touch the priests' court, x 82.5..85 - 84.0 until now stood on them)
      // PERF_702: שלושה עשר עותקים של שני גופים (נחושת, ושפת הזהב), במקום שלושים ותשעה גופים
      const SB = new InstancedMesh(tm_mgS([body, neck]), M2.bronze, 13), SL = new InstancedMesh(lip.clone().rotateY(Math.PI / 2).translate(0.38, 1.98, 0), M2.gold, 13), sm4 = new Matrix4();
      for (let i = 0; i < 13; i++) {
        const xi = i % 2 ? 88 : 85.5, z = Z0 + Math.floor(i / 2) * DZ, y = groundAt(xi, z, 40, LV.AZ);
        sm4.makeRotationY(Math.PI).setPosition(xi, y, z);   // the curved mouths toward the court (west)
        SB.setMatrixAt(i, sm4); SL.setMatrixAt(i, sm4);
      }
      SB.__sg = tm_mgS([new LatheGeometry(prof, 12), new TubeGeometry(neckCurve, 8, 0.15, 8, false)]); SL.__sg = new TorusGeometry(0.15, 0.04, 5, 12).rotateY(Math.PI / 2).translate(0.38, 1.98, 0);   // (הצורה שמטילה את הצל)
      for (const q of [SB, SL]) { q.castShadow = q.receiveShadow = true; q.instanceMatrix.needsUpdate = true; q.computeBoundingSphere(); shG.add(q); }
      lbl("שלשה עשר שופרות (שקלים ו, א; ו, ה)", X0, LV.AZ + 4.2, Z0 + 3 * DZ, 1.6);
    }

    // ---------- 4. THE CHAMBER OF THE VESSELS (Tamid 3:4) ----------
    // "נכנסו ללשכת הכלים, והוציאו משם תשעים ושלשה כלי כסף וכלי זהב". Tiferet Yisrael (Yachin, Tamid 3:4): "לא ידעתי מקומה. ואפשר
    // שהיתה באותן ל"ח לשכות שהיו סביב לכותלי ההיכל" - a label on the cells, not on one of them.
    await tm_yield();   // LOAD_SLICE_R10
    lbl("לשכת הכלים — אפשר שבאחד מן התאים (תפארת ישראל, תמיד ג, ד)", -30, 50, -40.5, 1.6);

    // ---------- 5. BEIT HAEVEN - THE CHAMBER OF THE PRIEST WHO BURNS THE RED HEIFER (Parah 3:1; Yoma 2a) ----------
    // "ללשכה שעל פני הבירה, צפונה מזרחה, ובית אבן היתה נקראת". Two readings (the row "לשכת בית האבן — מקומה"): Rashi (Yoma 2a "במקצוע
    // מזרחית צפונית של עזרה היתה") with the Rambam (Parah Adumah 2:1 "ללשכה מוכנת בעזרה") - in the Azara's north-east corner (the
    // default); Tosafot (Yoma 2a, "ומאי שנא") "ללשכה שעל פני הבירה שחוץ לעזרה" - outside the Azara, to its north-east. Its size, its height,
    // its door and the place outside - model choices.
    const beIn = grp("beitEvenIn", true), beOut = grp("beitEvenOut", false);
    const chamber = (g, x0, x1, z0, z1, y, doorSide, name) => {
      const T = 1, HH = 9, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, lx = x1 - x0, lz = z1 - z0;
      // 2.0.8: occlude false - a small chamber is never ghosted (the view's rays ghosted its walls as if they hid the target)
      const op = (side) => (side === doorSide ? [{ center: 0, width: 3, height: 6 }] : []);
      H2.wall(g, { axis: "x", length: lx, height: HH, thickness: T, mat: M2.stoneLight, occlude: false, cx, cz: z0 + T / 2, y, openings: op("n") });
      H2.wall(g, { axis: "x", length: lx, height: HH, thickness: T, mat: M2.stoneLight, occlude: false, cx, cz: z1 - T / 2, y, openings: op("s") });
      H2.wall(g, { axis: "z", length: lz - 2 * T, height: HH, thickness: T, mat: M2.stoneLight, occlude: false, cx: x0 + T / 2, cz, y, openings: op("w") });
      H2.wall(g, { axis: "z", length: lz - 2 * T, height: HH, thickness: T, mat: M2.stoneLight, occlude: false, cx: x1 - T / 2, cz, y, openings: op("e") });
      const roof = H2.box(g, lx + 0.4, 0.6, lz + 0.4, M2.stoneSmooth, cx, y + HH, cz);   // the roof
      lbl(name, cx, y + HH + 2.4, cz, 1.4, g.name);
      return roof;
    };
    {
      // BEIT_EVEN_UPPER_208 (the user, 13.11.2026 00:57: "אפשרות ג לשכת בית האבן"): the court's north-east corner holds the building
      // of the three chambers (THREE_CHAMBERS_195, the Gazit by the Boaz), so for Rashi and the Rambam the chamber is an UPPER STOREY on
      // its level roof (30-courts.js: the slab x 66.2..91.8, y 29.5..30.4), in the corner itself: x 81..91 (to the court's east wall),
      // z -67.5..-57.5 (from the court's north line), its door west, to the roof. MODEL CHOICE: no source gives its storey, size,
      // door or the way up. With the chambers' roofs open (ctx2.lishkotCut) it goes with the roof.
      const yU = groundAt(86, -62.5, 60, 30.4);
      const n0 = beIn.children.length;
      chamber(beIn, 81, 91, -67.5, -57.5, yU, "w", "לשכת בית האבן — לרש״י ולרמב״ם: בקרן המזרחית־צפונית. במודל: עלייה על בניין שלוש הלשכות (בחירת מודל)");
      if (Array.isArray(ctx2.lishkotCut)) for (const m of beIn.children.slice(n0)) ctx2.lishkotCut.push(m);
      SH.beitEvenUpper = { y: yU, at: [86, yU, -62.5] };
      (SH.walkLevels = SH.walkLevels || []).push({ b: [66, 92, -68, -57], y: [16, yU], on: () => beIn.visible }, { b: [66, 92, -68, -57], t: "אתה על הגג", y0: yU - 1.2, y1: yU + 3 });   // WALK_LEVEL_801: שלוש הלשכות, ומעליהן בית האבן
      // BEIT_EVEN_OUT_700 (יוני, 17.12.2026: ״לשכת בית האבן לתוספות נמצאת על לשכת הגזית״): z -101..-91 היה בתוך לשכת הגזית
      // (CO.gazitN -113.6, מאז שהוארכה צפונה). עכשיו - מחוץ לסורג שסביב הלשכה (GZ_N, כ־10 אמות מצפון לה, 20-mount.js), על הר הבית
      // (״שעל פני הבירה... שחוץ לעזרה״), באותו קו מזרחי; הפתח לדרום. המרחק מן הסורג - בחירת מודל
      const BEZ = -135;   // the chamber's middle (z -140..-130)
      const yo = groundAt(86, BEZ, 60, LV.HAR);
      chamber(beOut, 81, 91, BEZ - 5, BEZ + 5, yo, "s", "לשכת בית האבן — לתוספות, חוץ לעזרה");
      // BEIT_EVEN_AT_702 (סריקת ההדגמות, M-074): ההזזה אל המידות המוצגות (58-warp.js) הזיזה את הלשכה כאילו היא סמוכה לכותל המזרח של העזרה, שתיים וחצי אמות מזרחה - ומי שבהדגמת הפרה, התווית והמבטים
      // נשארו במקומם: הילד הזה אל הכותל, ומאחוריו - בתוך האבן - הכהן, ולא נראה. היא עומדת לבדה בהר הבית, ולכן עוגנה הוא אמצעה
      beOut.userData.warpAt = [86, BEZ];
      SH.beitEvenOut = { y: yo, at: [86, yo, BEZ], z: BEZ };
      // BEIT_EVEN_KOHEN_503 (הערות יוני 12.2026, ב2 9: ״שים בה כהן, כמו בלשכת פרהדרין״): ״שבעת ימים קדם לשרפת הפרה מפרישין כהן השורף את
      // הפרה מביתו, ללשכה שעל פני הבירה, צפונה מזרחה, ובית אבן היתה נקראת״ (פרה ג, א) — הכהן יושב בלשכה, בשתי השיטות; מקומו ותנוחתו — בחירת מודל
      for (const [grp2, yy, zz] of [[beIn, yU, -62.5], [beOut, yo, BEZ]]) {   // BEIT_EVEN_KOHEN_OUT_700: הכהן והספסל של שיטת התוספות עברו עם הלשכה (BEZ) - עד כאן נשארו ב־z 96-, במקומה הישן, בתוך לשכת הגזית
        // KOHEN_HOLD_603: הדמות בתוך קבוצה משלה. ערכת הדמויות מדליקה ומכבה את קבוצות המרחק שלה בכל פריים, וכך ביטלה את ההסתרה של ״פתח את הלשכות״ - והכהן נשאר באוויר.
        const hold = new Group(); grp2.add(hold);
        // BEIT_EVEN_ONE_701 (הסריקה האחרונה, 24.12.2026): בתחילת הדגמת הפרה עמדו בלשכה שני כהנים - הכהן השורף של ההדגמה, והכהן הקבוע, שהוא אותו כהן עצמו.
        // בזמן ההדגמה הקבוע מוסתר (57-parah.js). בקבוצה פנימית משלו: החיצונית מוסתרת עם גגות הלשכות
        const solo = new Group(); hold.add(solo); (SH.beitEvenSolo || (SH.beitEvenSolo = [])).push(solo);
        try { tm_people(ctx2).crowd(solo, [[86.5, zz + 1.2, -Math.PI / 2]], { y: yy, s: 1.4, pose: "stand", kind: "kohen", robe: 0xf1ede2, tone: () => 1, exact: true, armsDown: true, name: "beitEvenKohen", feet: "bare" }); } catch (_) {}
        // BEIT_EVEN_KELIM_702 (29.12.2026): ״שכל מעשיה בכלי גללים, בכלי אבנים, ובכלי אדמה״ (יומא ב.); ״שכל כליה כלי אבנים שאין מקבלין טמאה״ (רמב״ם, פרה אדומה ב, א) - ספסל, שולחן וכלים של אבן,
        // וכד של אדמה (עד כאן עמד שם ספסל של עץ בלבד). הצורות והמקום - בחירת מודל
        { const chalk = M2.stoneSmooth.clone(); chalk.color = new Color(0xefe9db); const earth = new MeshStandardMaterial({ color: 0x9a7f60, roughness: 1 }), slabM = tm_rockMat(0xf3ead6, { bumpScale: 0.8 });   // (אבן אחת, בלי קווי בנייה)
          const put = (geo, m, x, y, z, ry) => { const o = new Mesh(geo, m); o.position.set(x, yy + y, zz + z); if (ry) o.rotation.y = ry; o.castShadow = o.receiveShadow = true; o.name = "beitEvenKeli"; grp2.add(o); return o; };
          put(tm_vkTop(1.0, 0.17, 2.4), slabM, 89.2, 0.63, 0); for (const q of [-0.8, 0.8]) put(tm_vkBox(0.74, 0.26, 0.04, [[0.03, 0], [0, 0.04], [0, 0.6], [0.02, 0.64]], { top: true }), slabM, 89.2, 0, q);   // הספסל
          put(tm_vkTop(1.05, 0.14, 1.9), slabM, 88.9, 1.4, -2.9); put(tm_vkStone(0.3, 0.22, 1.41), slabM, 88.9, 0, -2.9);   // שולחן על רגל אחת
          const mug = tm_mgI([tm_vkSpin([[0.002, 0], [0.12, 0], [0.128, 0.018], [0.138, 0.2], [0.14, 0.3], [0.128, 0.306], [0.116, 0.29], [0.11, 0.06], [0.002, 0.045]], 30, 3), new TorusGeometry(0.075, 0.021, 8, 18, Math.PI).rotateZ(-Math.PI / 2).translate(0.13, 0.155, 0)]);
          put(mug, chalk, 88.8, 1.54, -3.45, 0.7); put(mug, chalk, 89.05, 1.54, -3.15, 2.2);
          put(tm_vkSpin([[0.002, 0], [0.15, 0], [0.23, 0.045], [0.3, 0.13], [0.318, 0.205], [0.305, 0.215], [0.288, 0.2], [0.265, 0.13], [0.2, 0.065], [0.002, 0.05]], 40, 4), chalk, 88.85, 1.54, -2.45);
          put(tm_vkSpin([[0.002, 0], [0.3, 0], [0.325, 0.04], [0.25, 0.14], [0.31, 0.3], [0.44, 0.62], [0.475, 1.0], [0.455, 1.32], [0.495, 1.38], [0.5, 1.45], [0.47, 1.475], [0.415, 1.45], [0.4, 1.0], [0.3, 0.55], [0.002, 0.45]], 44, 4), chalk, 89.3, 0, 2.2);   // כד גדול של אבן
          put(tm_vkSpin([[0.002, 0], [0.2, 0.005], [0.31, 0.16], [0.36, 0.42], [0.32, 0.7], [0.2, 0.88], [0.15, 0.96], [0.165, 1.03], [0.19, 1.05], [0.165, 1.05], [0.125, 0.95], [0.002, 0.8]], 40, 4), earth, 89.45, 0, 3.4); }
      }
      // FLOAT_KOHEN_603 (יוני, 14.12.2026: ״הכהן באויר לשכת האבן״, ״נשאר כך גם במבט לשכת הגזית״): העלייה מוסתרת עם גגות הלשכות
      // (ctx2.lishkotCut), אבל הכהן והספסל נוספו אליה אחרי שהועברו חלקיה לרשימה - ולכן נשארו תלויים באוויר מעל הגג הפתוח. עכשיו גם הם
      if (Array.isArray(ctx2.lishkotCut)) for (const m of beIn.children.slice(n0)) if (!ctx2.lishkotCut.includes(m)) ctx2.lishkotCut.push(m);
    }
    SH.beitEven = {
      mode: "rashi",
      set(m) { this.mode = m === "tosafot" ? "tosafot" : "rashi"; beIn.visible = this.mode === "rashi"; beOut.visible = this.mode === "tosafot"; return this.mode; }
    };

    // ---------- 7b. לשכת חשאים (CHASHAIM_208; the user, 12.11.2026 22:56: "לשכת חשאים תעשה בעזרה") ----------
    // Shekalim 5:6 "שתי לשכות היו במקדש, אחת לשכת חשאים ואחת לשכת הכלים. לשכת חשאים, יראי חטא נותנים לתוכה בחשאי, ועניים בני טובים
    // מתפרנסים מתוכה בחשאי"; Tosefta Shekalim 2:16 "כשם שהיתה לשכת חשאין במקדש, כך היתה בכל עיר ועיר". No source gives its place - the
    // Raavad (Melechet Shlomo on Tamid 3:5): "ולא ידענא אי דוקא במקדש קאמר... או בעזרה... לפיכך צריכה עיון באיזה מקום היתה עומדת". The
    // user's word: in the court. MODEL CHOICE: a small chamber against the court's south wall, south of the house, between the third
    // southern gate (x -25..-11) and the ulam's corner, its door to the north; its size as the other small chambers here.
    {
      // GATES_APART_440: the Delek gate now stands at x 0 (opening -5..5) - the chamber (until now x -1..7, its wall found by a ray through
      // what is now the gate's mouth: it stood in the gate) goes west of it, x -16..-8, still between the southern gates and the house
      const chG = grp("chashaim", true), CX = -12;
      const yC = groundAt(CX, 63, 60, LV.KOH);
      const wallHit = castFrom([CX, yC + 2.5, 52], [0, 0, 1], null);
      const zW = wallHit && wallHit.z > 58 && wallHit.z < 72 ? wallHit.z - 0.02 : 66.8;
      const chRoof = chamber(chG, CX - 4, CX + 4, zW - 7.5, zW, yC, "n", "לשכת חשאים (שקלים ה, ו) — מקומה: בחירת מודל");
      if (chRoof && Array.isArray(ctx2.lishkotCut)) ctx2.lishkotCut.push(chRoof);   // CHASHAIM_COINS_603: הגג נפתח עם ״פתח את הלשכות״ - רואים את הסלסלאות
      SH.chashaim = { at: [CX, yC, zW - 3.75], group: chG, x0: CX - 4, x1: CX + 4, zN: zW - 7.5 };
      // CHASHAIM_COINS_603 (יוני, 15.12.2026: ״מה עם מילוי ללשכת חשאים״; בבדיקת 6.0.2: ״סלסלאות מטבעות״): ״יראי חטא נותנים לתוכה בחשאי,
      // ועניים בני טובים מתפרנסים מתוכה בחשאי״ (שקלים ה, ו) - מטבעות שהונחו בה. המשנה אינה אומרת במה הונחו: בחירת מודל - סלסלאות קלועות,
      // ובהן מטבעות כסף ונחושת עד למעלה, לאורך הכותל שמול הפתח, ומעט מטבעות שנפלו סביבן. גודל המטבע כסלע, כאצבעיים
      {
        // REAL_COINS_700 (יוני, 21.12.2026 00:45: ״מטבעות אמיתיות בקשה״; 00:51, ״10. V״ - הציורים שהוצעו): עד כאן דסקיות דקות וחלקות, גדולות
        // (קוטר 0.15), מוטלות בכל זווית - כקונפטי. עכשיו מטבע טבוע: שפה מוגבהת, שורת נקודות סביב, וציור בולט משני צדדיו (מפת נורמלים
        // מן הציור, והשקעים כהים יותר - שם מצטבר הכתם); שוליו מעט לא אחידים, כמטבע טבוע. שני סוגים: מטבע כסף - קוטר כאצבעיים (0.08), כוס
        // ומעבר השני ענף ובו שלושה רימונים, כבשקלים שבסוף ימי הבית השני; ופרוטת נחושת - כמחציתו (0.044), שתי קרני שפע ורימון ביניהן,
        // ומעבר השני כוכב, כבפרוטות החשמונאים. בלי אותיות. בסלסלה - ערימה: מילוי כהה, ועליו שתי שכבות מטבעות השוכבים על פני הערימה (נטייה
        // קטנה), כל אחד בגוון מעט אחר. על הדלפק - כמה מטבעות שטוחים, ושלושה טורים קטנים. הציורים, הגדלים ומספר המטבעות - בחירת מודל
        const COIN = (() => {
          const SZ = 256, hc = SZ / 2;
          const blurCv = (src, px) => { const o = document.createElement("canvas"); o.width = o.height = SZ; const c = o.getContext("2d"); c.filter = "blur(" + px + "px)"; c.drawImage(src, 0, 0); return o; };
          const heightOf = (draw) => {
            const cv = document.createElement("canvas"); cv.width = cv.height = SZ; const c = cv.getContext("2d");
            c.fillStyle = "rgb(84,84,84)"; c.fillRect(0, 0, SZ, SZ);
            c.fillStyle = "rgb(205,205,205)"; c.beginPath(); c.arc(hc, hc, hc - 1, 0, Math.PI * 2); c.arc(hc, hc, hc - 12, 0, Math.PI * 2, true); c.fill("evenodd");   // השפה
            c.fillStyle = "rgb(190,190,190)"; for (let k = 0; k < 44; k++) { const a = (k / 44) * Math.PI * 2; c.beginPath(); c.arc(hc + Math.cos(a) * (hc - 22), hc + Math.sin(a) * (hc - 22), 3.3, 0, Math.PI * 2); c.fill(); }   // שורת הנקודות
            c.fillStyle = c.strokeStyle = "rgb(228,228,228)"; c.lineCap = c.lineJoin = "round"; draw(c);
            return blurCv(cv, 1.3);
          };
          const D = {
            cup: (c) => {   // כוס: גביע, שפתו בנקודות, רגל ובה כפתור, ובסיס
              c.beginPath(); c.moveTo(86, 84); c.quadraticCurveTo(90, 136, 116, 144); c.lineTo(140, 144); c.quadraticCurveTo(166, 136, 170, 84); c.closePath(); c.fill();
              for (let k = 0; k < 7; k++) { c.beginPath(); c.arc(90 + k * 12.7, 78, 4.2, 0, Math.PI * 2); c.fill(); }
              c.fillRect(122, 142, 12, 30); c.beginPath(); c.arc(128, 156, 8.5, 0, Math.PI * 2); c.fill();
              c.beginPath(); c.moveTo(100, 186); c.quadraticCurveTo(128, 166, 156, 186); c.closePath(); c.fill(); },
            pom3: (c) => {   // ענף ובו שלושה רימונים
              c.lineWidth = 7; c.beginPath(); c.moveTo(128, 192); c.lineTo(128, 112); c.moveTo(128, 150); c.quadraticCurveTo(104, 140, 94, 116); c.moveTo(128, 150); c.quadraticCurveTo(152, 140, 162, 116); c.stroke();
              for (const [x, y] of [[128, 96], [92, 106], [164, 106]]) { c.beginPath(); c.arc(x, y, 15, 0, Math.PI * 2); c.fill(); c.beginPath(); c.moveTo(x - 7, y - 13); c.lineTo(x - 4, y - 24); c.lineTo(x, y - 15); c.lineTo(x + 4, y - 24); c.lineTo(x + 7, y - 13); c.closePath(); c.fill(); } },
            horns: (c) => {   // שתי קרני שפע, ורימון ביניהן
              for (const sg of [-1, 1]) { c.beginPath(); c.moveTo(128 + sg * 4, 190); c.quadraticCurveTo(128 + sg * 64, 158, 128 + sg * 50, 84); c.lineTo(128 + sg * 26, 80); c.quadraticCurveTo(128 + sg * 30, 140, 128 + sg * 2, 176); c.closePath(); c.fill();
                c.lineWidth = 3; for (let k = 1; k < 5; k++) { const t2 = k / 5, y = 186 - t2 * 100; c.beginPath(); c.moveTo(128 + sg * (6 + 50 * t2 * (1.2 - t2) + 8 * t2), y); c.lineTo(128 + sg * (30 + 34 * Math.sin(t2 * 2.6)), y - 8); c.stroke(); } }
              c.beginPath(); c.arc(128, 104, 13, 0, Math.PI * 2); c.fill(); c.lineWidth = 5; c.beginPath(); c.moveTo(128, 116); c.lineTo(128, 160); c.stroke();
              c.beginPath(); c.moveTo(121, 93); c.lineTo(124, 84); c.lineTo(128, 92); c.lineTo(132, 84); c.lineTo(135, 93); c.closePath(); c.fill(); },
            star: (c) => {   // כוכב של שמונה קרניים, וטבעת סביבו
              c.lineWidth = 9; for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; c.beginPath(); c.moveTo(hc + Math.cos(a) * 12, hc + Math.sin(a) * 12); c.lineTo(hc + Math.cos(a) * 66, hc + Math.sin(a) * 66); c.stroke(); }
              c.beginPath(); c.arc(hc, hc, 12, 0, Math.PI * 2); c.fill(); c.lineWidth = 5; c.beginPath(); c.arc(hc, hc, 80, 0, Math.PI * 2); c.stroke(); } };
          const texOf = (hcv, metal) => {
            const d = hcv.getContext("2d").getImageData(0, 0, SZ, SZ).data, H = new Float32Array(SZ * SZ); for (let i = 0; i < SZ * SZ; i++) H[i] = d[i * 4] / 255;
            const nC = document.createElement("canvas"), aC = document.createElement("canvas"); nC.width = nC.height = aC.width = aC.height = SZ;
            const nI = nC.getContext("2d").createImageData(SZ, SZ), aI = aC.getContext("2d").createImageData(SZ, SZ);
            let q = 11; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647;
            for (let y = 0; y < SZ; y++) for (let x = 0; x < SZ; x++) {
              const i = y * SZ + x, h = H[i], hx0 = H[y * SZ + Math.max(0, x - 1)], hx1 = H[y * SZ + Math.min(SZ - 1, x + 1)], hy0 = H[Math.max(0, y - 1) * SZ + x], hy1 = H[Math.min(SZ - 1, y + 1) * SZ + x];
              let nx = -(hx1 - hx0) * 3.2, ny = (hy1 - hy0) * 3.2, nz = 1; const L = Math.hypot(nx, ny, nz); nx /= L; ny /= L; nz /= L;
              nI.data[i * 4] = (nx * 0.5 + 0.5) * 255; nI.data[i * 4 + 1] = (ny * 0.5 + 0.5) * 255; nI.data[i * 4 + 2] = (nz * 0.5 + 0.5) * 255; nI.data[i * 4 + 3] = 255;
              const g = 0.94 + rn() * 0.12, k = (0.56 + 0.5 * h) * g;
              let r, gg, b;
              if (metal === "s") { r = 0.76 * k; gg = 0.77 * k; b = 0.8 * k; }
              else { const pt = Math.max(0, 0.55 - h) * 0.7; r = (0.66 * k) * (1 - pt) + 0.3 * pt; gg = (0.43 * k) * (1 - pt) + 0.4 * pt; b = (0.27 * k) * (1 - pt) + 0.31 * pt; }
              aI.data[i * 4] = Math.min(255, r * 255); aI.data[i * 4 + 1] = Math.min(255, gg * 255); aI.data[i * 4 + 2] = Math.min(255, b * 255); aI.data[i * 4 + 3] = 255;
            }
            nC.getContext("2d").putImageData(nI, 0, 0); aC.getContext("2d").putImageData(aI, 0, 0);
            const map = new CanvasTexture(aC); map.colorSpace = SRGBColorSpace; map.anisotropy = 4;
            const nm = new CanvasTexture(nC); nm.anisotropy = 4;
            return { map, nm };
          };
          const faceMat = (draw, metal) => { const t = texOf(heightOf(draw), metal);
            return new MeshStandardMaterial({ color: 0xffffff, map: t.map, normalMap: t.nm, normalScale: new Vector2(1.1, 1.1), metalness: metal === "s" ? 0.86 : 0.7, roughness: metal === "s" ? 0.32 : 0.5 }); };
          const mats = {
            s: [new MeshStandardMaterial({ color: 0xb4b6bc, metalness: 0.86, roughness: 0.4 }), faceMat(D.cup, "s"), faceMat(D.pom3, "s")],
            b: [new MeshStandardMaterial({ color: 0x8a5b3c, metalness: 0.7, roughness: 0.55 }), faceMat(D.horns, "b"), faceMat(D.star, "b")] };
          const geo = (R, T, sd) => { const g = new CylinderGeometry(R, R, T, 28, 1, false), pa = g.attributes.position;
            let q = sd; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647; const f1 = rn() * 6.3, f2 = rn() * 6.3, f3 = rn() * 6.3;
            for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), z = pa.getZ(i), r0 = Math.hypot(x, z); if (r0 < 1e-7) continue; const a = Math.atan2(z, x), f = 1 + 0.03 * Math.sin(3 * a + f1) + 0.018 * Math.sin(5 * a + f2) + 0.022 * Math.sin(2 * a + f3); pa.setX(i, x * f); pa.setZ(i, z * f); }
            g.computeVertexNormals(); return g; };
          return { mats, T: { s: 0.0075, b: 0.0055 }, geos: { s: [geo(0.04, 0.0075, 3), geo(0.04, 0.0075, 5), geo(0.04, 0.0075, 9)], b: [geo(0.022, 0.0055, 13), geo(0.022, 0.0055, 17), geo(0.022, 0.0055, 19)] } };
        })();
        const wicker = tm_wickerMat(0xcfa968);   // WICKER_702
        const mm = new Matrix4(), q = new Quaternion(), e = new Euler(), vp = new Vector3(), vs = new Vector3(1, 1, 1);
        let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
        // (יוני: ״הסלים נתקעו בקיר - תעשה אותם על דלפק כזה״): הכותל הדרומי - פנימו ב־zW-1; דלפק עץ לאורכו, רחוק ממנו מעט, והסלסלאות עליו
        const KZ = zW - 1.95, KH = 1.35, KL = 6.2, KD = 1.15, yK = yC + KH;
        H2.box(chG, KL, 0.14, KD, M2.cedar, CX, yK - 0.14, KZ);   // the counter's top
        for (const [ox, oz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) H2.box(chG, 0.16, KH - 0.14, 0.16, M2.cedar, CX + ox * (KL / 2 - 0.2), yC, KZ + oz * (KD / 2 - 0.15));
        for (const oz of [-1, 1]) H2.box(chG, KL - 0.4, 0.1, 0.08, M2.cedar, CX, yC + 0.35, KZ + oz * (KD / 2 - 0.15));   // (שלבים בין הרגליים)
        const BK = [[CX - 2.25, KZ, 0.45, 0.55], [CX - 0.8, KZ, 0.42, 0.5], [CX + 0.7, KZ, 0.45, 0.55], [CX + 2.15, KZ, 0.38, 0.45]];   // (x, z, רדיוס הפה, גובה)
        const LST = { s: [[], [], []], b: [[], [], []] }, Y = new Vector3(0, 1, 0), X1 = new Vector3(1, 0, 0), nV = new Vector3(), axV = new Vector3(), qA = new Quaternion(), qT = new Quaternion(), qS = new Quaternion(), qF = new Quaternion(), col = new Color();
        // a coin lying on a surface whose normal is n (its foot on the surface at (x, y, z)), tilted a little, turned, either face up
        const coin = (kind, x, y, z, n, tilt) => {
          nV.set(n[0], n[1], n[2]).normalize(); qA.setFromUnitVectors(Y, nV);
          const ta = rnd() * Math.PI * 2; axV.set(Math.cos(ta), 0, Math.sin(ta)); qT.setFromAxisAngle(axV, (rnd() - 0.5) * 2 * tilt);
          qS.setFromAxisAngle(Y, rnd() * Math.PI * 2); qF.setFromAxisAngle(X1, rnd() < 0.5 ? 0 : Math.PI);
          q.copy(qA).multiply(qT).multiply(qS).multiply(qF);
          const T = COIN.T[kind]; vp.set(x + nV.x * T / 2, y + nV.y * T / 2, z + nV.z * T / 2); mm.compose(vp, q, vs);
          const v = kind === "s" ? 0.84 + 0.2 * rnd() : 0.78 + 0.26 * rnd();
          if (kind === "s") col.setRGB(v, v * (0.985 + 0.03 * rnd()), v * (0.97 + 0.05 * rnd())); else col.setRGB(v, v * (0.9 + 0.1 * rnd()), v * (0.86 + 0.12 * rnd()));
          LST[kind][Math.floor(rnd() * 3)].push([mm.clone(), col.clone()]);
        };
        const fillT = (() => {   // המילוי שמתחת למטבעות: עיגולים קטנים בגווני כסף ונחושת על רקע כהה (נראה רק בין המטבעות)
          const cv = document.createElement("canvas"); cv.width = cv.height = 256; const c = cv.getContext("2d"); c.fillStyle = "#3a3530"; c.fillRect(0, 0, 256, 256);
          let q2 = 29; const rn = () => (q2 = (q2 * 16807) % 2147483647) / 2147483647;
          for (let k = 0; k < 420; k++) { const s2 = rn() < 0.45, rr = s2 ? 9 : 5; const g = 0.55 + rn() * 0.35; c.fillStyle = s2 ? "rgb(" + (150 * g) + "," + (152 * g) + "," + (158 * g) + ")" : "rgb(" + (150 * g) + "," + (98 * g) + "," + (62 * g) + ")"; c.beginPath(); c.arc(rn() * 256, rn() * 256, rr, 0, Math.PI * 2); c.fill(); }
          const t = new CanvasTexture(cv); t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(7, 1); return t; })();
        const fillM = new MeshStandardMaterial({ map: fillT, metalness: 0.6, roughness: 0.55, side: DoubleSide });
        for (const [bx, bz, r, h] of BK) {
          const body = new Mesh(tm_vkBasket([[r * 0.78, 0], [r, h]], { n: 24, rows: 12, k: 3, amp: 0.0125, rim: { R: r, y: h, r: 0.035 } }), wicker); body.position.set(bx, yK, bz); body.castShadow = body.receiveShadow = true; chG.add(body);   // WICKER_702
          // REAL_COINS_700: הערימה - פני הערימה בגובה top(ρ): מעט מתחת לשפת הסלסלה בשוליים, ומעט מעליה באמצע
          const top = (rho) => yK + h - 0.055 + 0.1 * (1 - (rho / r) * (rho / r)), rIn = r - 0.045;
          { const pts = []; for (let k = 0; k <= 8; k++) { const rho = (rIn * k) / 8; pts.push(new Vector2(rho, top(rho) - yK - 0.01)); } pts.push(new Vector2(r * 0.78 - 0.03, 0.04));   // BASKET_FILL_700: דופן המילוי יורדת עם דופן הסלסלה, שצרה כלפי מטה (עד כאן ירדה ישר, ויצאה ממנה למטה כפס כהה)
            const fm = new Mesh(new LatheGeometry(pts, 28), fillM); fm.position.set(bx, yK, bz); fm.receiveShadow = true; fm.userData.noPick = true; chG.add(fm); }
          for (let i = 0; i < 270; i++) {
            const kind = rnd() < 0.45 ? "s" : "b", Rk = kind === "s" ? 0.04 : 0.022, rho = (rIn - Rk) * Math.sqrt(rnd()), a = rnd() * Math.PI * 2, sl = 0.2 * rho / (r * r);
            const lay = i < 110 ? -0.007 : 0;   // (השכבה התחתונה קודם)
            coin(kind, bx + Math.cos(a) * rho, top(rho) + lay + rnd() * 0.003, bz + Math.sin(a) * rho, [sl * Math.cos(a), 1, sl * Math.sin(a)], rnd() < 0.12 ? 0.5 : 0.2);
          }
        }
        // (על הדלפק, לפני הסלסלאות: מטבעות בודדים, ושלושה טורים קטנים)
        for (let i = 0; i < 20; i++) { const b = BK[i % 4], kind = rnd() < 0.5 ? "s" : "b"; coin(kind, b[0] + (rnd() - 0.5) * 0.9, yK + 0.0005, b[1] - 0.42 - rnd() * 0.1, [0, 1, 0], 0.03); }
        for (const [sx, n2, kind] of [[CX - 1.55, 5, "s"], [CX + 1.4, 4, "b"], [CX + 0.05, 3, "s"]]) { const z0 = KZ - 0.44; for (let k = 0; k < n2; k++) coin(kind, sx + (rnd() - 0.5) * 0.008, yK + k * COIN.T[kind] + 0.0005, z0 + (rnd() - 0.5) * 0.008, [0, 1, 0], 0.02); }
        for (const kind of ["s", "b"]) LST[kind].forEach((L, v) => { if (!L.length) return;
          const I = new InstancedMesh(COIN.geos[kind][v], COIN.mats[kind], L.length);
          L.forEach(([m, c2], j) => { I.setMatrixAt(j, m); I.setColorAt(j, c2); }); I.instanceMatrix.needsUpdate = true; if (I.instanceColor) I.instanceColor.needsUpdate = true;
          I.castShadow = false; I.receiveShadow = true; I.userData.noPick = true; I.computeBoundingSphere(); I.__md = 42; chG.add(I); });   // PERF_702: __md - מטבע שקטן מנקודה (מעבר ל־42 אמה) אינו מצויר; המילוי שתחתיו נשאר
      }
    }

    // ---------- 8. THE ULAM'S COURSES IN THE RAMBAM'S READING (his commentary, Middot 3:6; Beit HaBechirah 4:9; the Meiri) ----------
    // "וכן סביב לכתלי האולם מלמטה עד למעלה כך היו אמה אחת חלק ורבד שלש אמות. ואמה חלק ורבד שלש אמות עד למעלה... ורבד העליון היה
    // רחבו ארבע אמות". On the ulam's front (x 17.5, z -50..50, y 22..110.5): from the top - a course of four, then an amah plain and a
    // course of three, down to the floor; round the doorway (z -10..10 below 62) and the beams and the gold band over it (z -15..15
    // below 76) the courses stop. How far a course stands out - half an amah, a model choice. Shown with the Rambam's steps only.
    const crs = grp("ulamCoursesRambam", false);
    {
      const X = 17.5, D = 0.5, YB = 22, YT = 110.5;
      const band = (y0, h) => {
        const cut = y0 < 62 ? 10 : y0 < 76 ? 15.5 : 0;
        const segs = cut ? [[-50, -cut], [cut, 50]] : [[-50, 50]];
        for (const [a, b] of segs) H2.box(crs, D, h, b - a, M2.stoneSmooth, X + D / 2, y0, (a + b) / 2);
      };
      let top = YT - 4;
      band(top, 4);
      while (top - 4 >= YB) { top -= 4; band(top, 3); }   // an amah plain, then a course of three
    }
    if (SH.ulamSteps && typeof SH.ulamSteps.set === "function") {
      const set0 = SH.ulamSteps.set.bind(SH.ulamSteps);
      SH.ulamSteps.set = (m) => { const r = set0(m); crs.visible = SH.ulamSteps.mode === "rambam"; return r; };
      crs.visible = SH.ulamSteps.mode === "rambam";
    }

    // ---------- ב. THE DOOR OF THE LEPERS' CHAMBER (both readings of the four chambers) ----------
    // No source mentions a door - a model choice (the user: "וללשכת המצורעים צריך להוסיף דלת", "ב' שתיהן"). Inside the corners (Tosafot Yom
    // Tov, the default): two cedar leaves in its doorway (30-courts.js: the partition at x 133.5, its doorway z -50.5..-44.5, 9 high over
    // the women's court's floor, y 6). The Rosh's (the chambers outside, open to the court): a wall like the partitions, 12 high, along
    // the court's line (z -67.5, x 93.5..131) with a doorway and its leaves - for this chamber only.
    const dIn = grp("lepersDoorIn", true), dOut = grp("lepersDoorRosh", false);
    {
      const Y = LV.EZN;
      // WALK_DOOR_480: the leaves (shut in the doorway) are no wall for the walker (90-entry.js ent_solids) - here and in the Rosh's walls below
      for (const s of [-1, 1]) tm_walkLeaf(tm_leafPlanks(H2.box(dIn, 0.3, 9, 2.95, M2.cedar, 133.5, Y, -45 + s * 1.5), -s), 0, s * 1.5, [0, s * 1.475]);   // LEPERS_DOOR_800: z -45, אמצע הפתח שבכותל (עד כאן -47.5: שתי הכנפיים עמדו שתי אמות וחצי צפונה מן הפתח, אחת מהן לפני הכותל). PLANK_DOOR_702
      H2.wall(dOut, { axis: "x", length: 37.5, height: 12, thickness: 2.5, mat: M2.stoneLight, cx: 112.25, cz: -67.5, y: Y, openings: [{ center: 0, width: 6, height: 9 }] });
      H2.box(dOut, 8.4, 0.9, 3.2, M2.stoneSmooth, 112.25, Y + 9, -67.5);   // the lintel
      for (const s of [-1, 1]) tm_walkLeaf(tm_leafPlanks(H2.box(dOut, 2.95, 9, 0.3, M2.cedar, 112.25 + s * 1.5, Y, -67.5), -s), 0, -s * 1.5, [s * 1.475, 0]);
      lbl("דלת לשכת המצורעים — בחירת מודל", 112.25, Y + 14, -67.5, 1.2, "lepersDoorRosh");
      // ROSH_DOORS_211 (stage ב, point 26; the user: V - "Enclose the four like the lepers'"): in the Rosh's reading the other three
      // chambers get the same wall, doorway and leaves on the court's line - the oils' (south-west, mirrored), the wood's (north-east)
      // and the Nazirites' (south-east): each wall from the outer side wall's middle to the inner side wall's face, as the lepers'. A
      // model choice, as that one (the cards say so).
      for (const [wx, wz] of [[112.25, 67.5], [209.75, -67.5], [209.75, 67.5]]) {
        H2.wall(dOut, { axis: "x", length: 37.5, height: 12, thickness: 2.5, mat: M2.stoneLight, cx: wx, cz: wz, y: Y, openings: [{ center: 0, width: 6, height: 9 }] });
        H2.box(dOut, 8.4, 0.9, 3.2, M2.stoneSmooth, wx, Y + 9, wz);
        for (const s of [-1, 1]) tm_walkLeaf(tm_leafPlanks(H2.box(dOut, 2.95, 9, 0.3, M2.cedar, wx + s * 1.5, Y, wz), -s), 0, (wz > 0 ? s : -s) * 1.5, [s * 1.475, 0]);
      }
    }
    if (SH.eznChambers && typeof SH.eznChambers.set === "function") {
      const set0 = SH.eznChambers.set.bind(SH.eznChambers);
      SH.eznChambers.set = (m) => { const r = set0(m); const out = SH.eznChambers.mode === "outside"; dIn.visible = !out; dOut.visible = out; return r; };
    }

    // ---------- NORTH_211 (stage ב, point 35; the user: V - "Toggle with the three, each in a colour"): THE NORTH FOR SLAUGHTERING THE MOST HOLY ----------
    // Yoma 36a (107:851): "איזהו צפון — מקיר של מזבח צפוני ועד כותל העזרה, וכנגד כל המזבח כולו צפון, דברי רבי יוסי ברבי יהודה. רבי
    // אלעזר ברבי שמעון מוסיף אף בין האולם ולמזבח. רבי מוסיף אף מקום דריסת רגלי הכהנים ואף מקום דריסת רגלי ישראל. אבל מן החליפות ולפנים
    // הכל מודים שפסול". Rashi (2157:1323-1326): "שלשים ושתים אמה שכנגד המזבח בצפון... אבל שלא כנגד המזבח לצד מערב ולצד מזרח... אינו צפון
    // לשחיטה"; R. Elazar - "כל חלק צפוני לצד מערב" (and 1322: "מחצי פתח ההיכל ולצפון בין האולם למזבח"); Rebbi - "אף כל צפון העזרה
    // שבאחת עשרה אמה של מקום דריסת רגלי הכהנים עד כותל מזרחי של עזרה". Patches on the floor, each opinion's addition in its own colour,
    // cumulative (Rashi 1330: "דרבי נמי אית ליה בין האולם ולמזבח צפון"): green - opposite the altar, from its north face to the wall;
    // blue - between the ulam and the altar, from the middle of the house's door northward; orange - east of the altar to the court's
    // east wall, the same; red - "מן החליפות ולפנים", north of the ulam's wings and the house. Fitted to the altar's place and measures
    // (ctx2.shared.altarPlace, altarMeasures) when shown. The southern line of the two additions - Rashi's (the middle of the court) or the
    // Rambam's square (BHB 5:15-16, to the altar's wall line): NORTH_LINE_211, a switch (setLine). The colours - model choices.
    await tm_yield();   // LOAD_SLICE_R10
    {
      const NG = grp("northZones", false);
      const Y = LV.KOH, ZN = -67.5;
      // the floor under the patches: the courts' slabs and the steps are long north-south boxes under 24.5 - their tops, by x (the highest
      // of a few samples along z), so that a patch lies on the priests' court (16), on the ulam's steps and on Israel's court (13.5) alike
      let cands = null;
      const collect = () => {
        cands = [];
        const bb = new Box3();
        ctx2.root.updateMatrixWorld();
        ctx2.root.traverse((o) => {
          if (!o.isMesh || o.isInstancedMesh || o.isSprite) return;
          for (let q = o; q; q = q.parent) if (q === NG) return;
          if (o.material && o.material.transparent && o.material.opacity < 0.6) return;
          try { bb.setFromObject(o); } catch (_) { return; }
          if (bb.max.y < 12 || bb.max.y > 24.5 || bb.max.z - bb.min.z < 10 || bb.max.x < 10 || bb.min.x > 96) return;
          cands.push({ o, x0: bb.min.x, x1: bb.max.x, z0: bb.min.z, z1: bb.max.z, top: bb.max.y });
        });
      };
      const floorAt = (x) => {
        if (!cands) collect();
        let best = -1;
        for (const c of cands) {
          if (x < c.x0 || x > c.x1) continue;
          let vis = true; for (let q = c.o; q; q = q.parent) if (q.visible === false) { vis = false; break; }
          if (!vis) continue;
          for (const zs of [-60, -40, -20, -6]) if (zs >= c.z0 && zs <= c.z1) { if (c.top > best) best = c.top; break; }
        }
        return best > 0 ? best : Y;
      };
      // NORTH_WORDS_800 (דיווח משתמש, 30.12.2026, 14:00: ״בהדגמה זה נראה שגם בצד ההיכל כשר לשחיטה״; הדין שכתב נכון, וכך המודל - אבל השטח האדום נראה לו כשטח כשר): הפסול - בפסים אדומים ולא
      // בצבע מלא, ועל כל שטח כתוב ״כשר״ או ״פסול״. ולרבי יוסי ברבי יהודה ולרבי אלעזר ברבי שמעון - גם מה שפסול לשיטתם בצדי המזבח מסומן (רש״י יומא לו., 2157:1323: ״אבל שלא כנגד המזבח
      // לצד מערב ולצד מזרח... אינו צפון לשחיטה״; 1324: ״אבל חלק צפוני שמן המזרח ולמזבח לא״)
      const mk = (color, op, striped) => {
        const g2 = new Group();
        const pm = new MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false }), fm = new MeshBasicMaterial({ color });
        if (striped) { pm.onBeforeCompile = (sh) => { sh.vertexShader = "varying vec2 vTmS;\n" + sh.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\n\tvTmS = ( modelMatrix * vec4( transformed, 1.0 ) ).xz;"); sh.fragmentShader = "varying vec2 vTmS;\n" + sh.fragmentShader.replace("#include <color_fragment>", "#include <color_fragment>\n\tdiffuseColor.a *= 0.3 + 2.6 * smoothstep( 0.0, 0.2, abs( mod( vTmS.x + vTmS.y, 5.0 ) - 2.5 ) - 1.4 );"); }; pm.customProgramCacheKey = () => "tmStripes"; }
        const unit = new BoxGeometry(1, 1, 1), pool = [];
        NG.add(g2);
        const piece = (i, mat) => { if (!pool[i]) { pool[i] = new Mesh(unit, mat); pool[i].userData.noPick = true; g2.add(pool[i]); } pool[i].visible = true; return pool[i]; };
        return { g: g2, fit(x0, x1, z0, z1, flat) {
          let n = 0;
          const d = z1 - z0, zc = (z0 + z1) / 2;
          const xs = [];
          for (let x = x0; x < x1 - 1e-6; x += 1) xs.push([x, Math.min(x + 1, x1)]);
          // BENCH_ZONES_487 (the bench check of 8.12.2026: the patches and their borders lay inside the court's benches, under their
          // tops): over the rows (SH.benches.rects) a patch lies on the rows' top - the strip is cut along z where the rows begin and end
          const RS = (SH.benches && typeof SH.benches.rects === "function" && SH.benches.on) ? SH.benches.rects() : [];
          const spans = (a, b, za, zb) => {   // [[z0, z1, lift] ...] along a strip x a..b
            let r0 = Infinity, r1 = -Infinity, top = 0;
            for (const r of RS) if (r[1] > a && r[0] < b && r[3] > za && r[2] < zb) { r0 = Math.min(r0, r[2]); r1 = Math.max(r1, r[3]); top = Math.max(top, r[4] - Y); }
            if (!(top > 0) || r1 <= r0) return [[za, zb, 0]];
            const out = [], c0 = Math.max(za, r0), c1 = Math.min(zb, r1);
            if (c0 > za + 1e-3) out.push([za, c0, 0]);
            out.push([c0, c1, top]);
            if (zb > c1 + 1e-3) out.push([c1, zb, 0]);
            return out;
          };
          const liftAt = (a, b, zz) => { for (const [s0, s1, t] of spans(a, b, z0, z1)) if (zz >= s0 - 1e-3 && zz <= s1 + 1e-3) return t; return 0; };
          xs.forEach(([a, b], i) => {
            const w = b - a, xc = (a + b) / 2, y = flat ? Y : floorAt(xc);
            for (const [s0, s1, t] of spans(a, b, z0, z1)) { const p0 = piece(n++, pm); p0.material = pm; p0.scale.set(w, 0.04, s1 - s0); p0.position.set(xc, y + t + 0.08, (s0 + s1) / 2); }
            for (const zz of [z0, z1]) { const b2 = piece(n++, fm); b2.material = fm; b2.scale.set(w, 0.22, 0.45); b2.position.set(xc, y + liftAt(a, b, zz) + 0.13, zz); }
            if (i === 0 || i === xs.length - 1) { const xe = i === 0 ? a : b; for (const [s0, s1, t] of spans(xe - 0.23, xe + 0.23, z0, z1)) { const b3 = piece(n++, fm); b3.material = fm; b3.scale.set(0.45, 0.22, s1 - s0); b3.position.set(xe, y + t + 0.13, (s0 + s1) / 2); } }
          });
          for (let i = n; i < pool.length; i++) pool[i].visible = false;
        } };
      };
      const P1 = mk(0x37b24d, 0.38), P2 = mk(0x3a7cff, 0.34), P3 = mk(0xff9124, 0.34), PX = mk(0xe03131, 0.22, true), P2x = mk(0xe03131, 0.22, true), P3x = mk(0xe03131, 0.22, true);
      // המלה ״כשר״ או ״פסול״ - לוח ירוק או אדום על כל שטח, ותחתיה, באותו לוח: של מי, או מדוע. נראה גם מעבר לקיר
      const word = (t, sub, css) => {
        const cv = document.createElement("canvas"), c = cv.getContext("2d"), F1 = '700 82px "Segoe UI", Arial', F2 = '600 42px "Segoe UI", Arial', a = tm_en(t), b = tm_en(sub);
        c.font = F1; let w = c.measureText(a).width; c.font = F2; w = Math.max(w, c.measureText(b).width); const W = Math.ceil(w + 76), H = 184; cv.width = W; cv.height = H;
        c.fillStyle = css; c.strokeStyle = "rgba(255,255,255,.92)"; c.lineWidth = 7; c.beginPath(); c.roundRect(5, 5, W - 10, H - 10, 34); c.fill(); c.stroke();
        c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = F1; c.fillText(a, W / 2, 66); c.font = F2; c.fillText(b, W / 2, 138);
        const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace; tx.anisotropy = 4;
        const s = new Sprite(new SpriteMaterial({ map: tx, transparent: true, depthWrite: false, depthTest: false })); s.scale.set(7.6 * W / H, 7.6, 1); s.renderOrder = 6; s.userData.noPick = true; NG.add(s); return s;
      };
      let WD = null;
      // NORTH_LINE_211 (the user, 15.11.2026 13:35: "גבול הצפון לשתי השיטות כמתג"): the southern line of the two additions - Rashi's, the
      // middle of the court ("מחצי פתח ההיכל ולצפון", 2157:1322), or the Rambam's, the line of the altar's north wall ("מכתל צפוני של
      // עזרה עד כתל המזבח... כל המרבע הזה הוא הנקרא צפון", BHB 5:15-16, 337:90-91); its label by the line, east of the altar
      const L4 = { text: "הגבול הדרומי לרש״י — אמצע העזרה (״מחצי פתח ההיכל ולצפון״)", x: 0, y: Y + 2.0, z: 0, size: 1.2, layer: "northZones" };
      const L5 = { text: "הגבול הדרומי לרמב״ם — קו כותל המזבח (בית הבחירה ה, טו–טז)", x: 0, y: Y + 2.0, z: 0, size: 1.2, layer: "northZonesOff" };
      ctx2.labels.push(L4, L5);
      const moveL = (l, x, z) => {
        const ox = l.x, oz = l.z; l.x = x; l.z = z;
        let lg = null; try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
        if (lg) { const spr = lg.children.find((q) => q.userData && q.userData.label === l) || lg.children.find((q) => !(q.userData && q.userData.label) && Math.abs(q.position.x - ox) < 1e-3 && Math.abs(q.position.z - oz) < 1e-3 && Math.abs(q.position.y - l.y) < 1e-3); if (spr) spr.position.set(l.x, l.y, l.z); }   // (קודם לפי התווית עצמה: כמה תוויות התחילו באותה נקודה)
      };
      const N = { mode: "rebbi", line: "rashi", on: false };
      const apply = () => {
        const AP = SH.altarPlace, dz = AP && AP.dz && typeof AP.dz[AP.current] === "number" ? AP.dz[AP.current] : 12.5;
        const yose = SH.altarMeasures && SH.altarMeasures.mode === "yose";
        const ax0 = yose ? 43.5 : 39.5, ax1 = 71.5, aN = -19.5 + dz;   // the base's west and east faces, its north face (the north-east corner fixed for R. Yose's 28)
        const mid = N.line === "rambam" ? aN : 0;   // NORTH_LINE_211
        P1.fit(ax0, ax1, ZN, aN);
        P2.fit(17.5, ax0, ZN, mid);
        P3.fit(ax1, 93.5, ZN, mid);
        P2x.fit(17.5, ax0, ZN, mid); P3x.fit(ax1, 93.5, ZN, mid);
        PX.fit(-93.5, 17.5, ZN, -50, true);
        const c1 = [(ax0 + ax1) / 2 - 1.5, (ZN + aN) / 2 - 2], c2 = [(17.5 + ax0) / 2 - 2, -39], c3 = [(ax1 + 93.5) / 2 - 2, -31], cx = [8.5, -58.8];
        moveL(L4, (ax1 + 93.5) / 2, 1.6);
        moveL(L5, (ax1 + 93.5) / 2, aN + 1.6);
        const k = N.mode === "yose" ? 1 : N.mode === "elazar" ? 2 : 3;
        P1.g.visible = true; P2.g.visible = k >= 2; P3.g.visible = k >= 3; PX.g.visible = true; P2x.g.visible = k < 2; P3x.g.visible = k < 3;
        if (N.on) { const G9 = "rgba(28,128,58,.94)", R9 = "rgba(196,34,34,.94)"; if (!WD) WD = [["כשר", "כנגד המזבח", G9], ["כשר", "תוספת רבי אלעזר ברבי שמעון", G9], ["כשר", "תוספת רבי", G9], ["פסול", "לצד מערב", R9], ["פסול", "לצד מזרח", R9], ["פסול", "״מן החליפות ולפנים״", R9]].map((q) => ({ s: word(...q) }));
          [c1, c2, c3, c2, c3, cx].forEach((c, i) => WD[i].s.position.set(c[0], Y + 6, c[1])); [true, k >= 2, k >= 3, k < 2, k < 3, true].forEach((v, i) => { WD[i].s.visible = v; }); }
        L4.layer = k >= 2 && N.line !== "rambam" ? "northZones" : "northZonesOff"; L5.layer = k >= 2 && N.line === "rambam" ? "northZones" : "northZonesOff";
        let lg = null; try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
        if (lg) for (const spr of lg.children) { const l = spr.userData && spr.userData.label; if (l === L4 || l === L5) spr.userData.layers = [l.layer]; }
        NG.visible = N.on;
      };
      ctx2.layers.northZonesOff = (() => { const g0 = new Group(); g0.visible = false; return g0; })();
      SH.northZones = { get mode() { return N.mode; }, get line() { return N.line; }, set(m) { N.mode = m === "yose" || m === "elazar" ? m : "rebbi"; apply(); return N.mode; },
        setLine(l) { N.line = l === "rambam" ? "rambam" : "rashi"; apply(); return N.line; } };
      SH.features = SH.features || {};
      SH.features.northZones = { key: "northZones", secs: 30, isOn: () => N.on, on: () => { N.on = true; apply(); }, off: () => { N.on = false; NG.visible = false; } };
      // ZONES_FOLLOW_211 (the function review, F1-09): the zones were laid out for the altar's place and measure of the moment they came on;
      // when a row moved the altar while they showed (the presentation's slides do so), they stayed behind. They follow now.
      { let k0 = ""; if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => { if (!N.on) { k0 = ""; return; } const AP = SH.altarPlace, AM = SH.altarMeasures; const k = (AP ? AP.current : "") + "|" + (AM ? AM.mode : ""); if (k0 && k !== k0) apply(); k0 = k; }); }
    }

    // ---------- TRIBES_211 (stage ב, point 20; the user: V "לסמן גם במודל", and 15.11.2026 17:10 - "יהודה ובנימין אפשרות ב"): THE PORTIONS
    // OF YEHUDAH AND BINYAMIN AND THE STRIP ----------
    // Yoma 12a: "מה היה בחלקו של יהודה — הר הבית, הלשכות והעזרות. ומה היה בחלקו של בנימין — אולם והיכל ובית קדשי הקדשים, ורצועה היתה
    // יוצאה מחלקו של יהודה ונכנסת לחלקו של בנימין, ובה היה מזבח בנוי". Rashi there (2157:332): "צד המזרחי רוחב הר הבית, עזרת נשים כולה,
    // ועזרת ישראל כולה, י״א אמה של מקום רגלי דריסת הכהנים... ושם המזבח מתחיל. משם ולמערב בחלקו של בנימין, אלא שבמקום מושב המזבח
    // יוצאה רצועה מחלקו של יהודה ונכנסה לקרן מזרחית דרומית". Rashi Zevachim 53b (2191:2590-2591): "אמה במזרחו אמה בדרומו... כשמגיע לקרן
    // מזרחית צפונית היתה כלה בסמוך לקרן אמה... כשמגעת לקרן דרומית מערבית כלה בסמוך לקרן אמה"; "והרצועה היתה יוצאה בדרום למזבח ונכנסת
    // בחלקו של בנימין... באה בתוך חלקו של בנימין בדרומו של מזבח, ומזבח אוכל בה אמה". So: the border runs north-south on the line of the
    // altar's east face; east of it, Yehudah's (gold) - the priests' eleven amot, the court of Israel and the women's court (the Temple
    // Mount's east side - a label); west of it, Binyamin's (blue); the strip - Yehudah's - south of the altar, from its south face's inner
    // amah (the SW amah out) to the court's south wall (the user's option ב; how far it reaches south - a model choice, no source says),
    // and the altar's two bands in Yehudah's portion as gold columns (the east amah without its north end's amah, the south amah without
    // its west end's amah). Floors as the north's patches (NORTH_211): the courts at their floors' heights, the rest level. A place's
    // feature (untimed), fitted to the altar's place and measures. The colours - model choices.
    await tm_yield();   // LOAD_SLICE_R10
    {
      const TG = grp("tribes", false);
      const KY = LV.KOH;
      let cands = null;
      const collect = () => {
        cands = [];
        const bb = new Box3();
        ctx2.root.updateMatrixWorld();
        ctx2.root.traverse((o) => {
          if (!o.isMesh || o.isInstancedMesh || o.isSprite) return;
          for (let q = o; q; q = q.parent) if (q === TG) return;
          if (o.material && o.material.transparent && o.material.opacity < 0.6) return;
          try { bb.setFromObject(o); } catch (_) { return; }
          if (bb.max.y < 12 || bb.max.y > 24.5 || bb.max.z - bb.min.z < 10 || bb.max.x < 60 || bb.min.x > 96) return;
          cands.push({ o, x0: bb.min.x, x1: bb.max.x, z0: bb.min.z, z1: bb.max.z, top: bb.max.y });
        });
      };
      const floorAt = (x) => {   // east of the altar: the priests' court (16), the duchan's steps, Israel's court (13.5)
        if (!cands) collect();
        let best = -1;
        for (const c of cands) {
          if (x < c.x0 || x > c.x1) continue;
          let vis = true; for (let q = c.o; q; q = q.parent) if (q.visible === false) { vis = false; break; }
          if (!vis) continue;
          for (const zs of [-60, -40, -20, -6]) if (zs >= c.z0 && zs <= c.z1) { if (c.top > best) best = c.top; break; }
        }
        return best > 0 ? best : KY;
      };
      const unit = new BoxGeometry(1, 1, 1);
      const mk = (color, op) => {
        const g2 = new Group();
        const pm = new MeshBasicMaterial({ color, transparent: true, opacity: op, depthWrite: false }), fm = new MeshBasicMaterial({ color });
        const pool = [];
        TG.add(g2);
        const piece = (i, mat) => { if (!pool[i]) { pool[i] = new Mesh(unit, mat); pool[i].userData.noPick = true; g2.add(pool[i]); } pool[i].visible = true; pool[i].material = mat; return pool[i]; };
        let n = 0;
        return { g: g2, begin() { n = 0; }, end() { for (let i = n; i < pool.length; i++) pool[i].visible = false; },
          // a patch x0..x1 by z0..z1: by its floor (y: a number - level; null - by floorAt, a strip an amah wide), its edges as borders
          fit(x0, x1, z0, z1, y, edges = [1, 1, 1, 1]) {
            const d = z1 - z0, zc = (z0 + z1) / 2, xs = [];
            if (y == null) { for (let x = x0; x < x1 - 1e-6; x += 1) xs.push([x, Math.min(x + 1, x1)]); } else xs.push([x0, x1]);
            xs.forEach(([a, b], i) => {
              const w = b - a, xc = (a + b) / 2, yy = y == null ? floorAt(xc) : y;
              const p0 = piece(n++, pm); p0.scale.set(w, 0.04, d); p0.position.set(xc, yy + 0.08, zc);
              if (edges[0]) { const b2 = piece(n++, fm); b2.scale.set(w, 0.22, 0.45); b2.position.set(xc, yy + 0.13, z0); }
              if (edges[1]) { const b2 = piece(n++, fm); b2.scale.set(w, 0.22, 0.45); b2.position.set(xc, yy + 0.13, z1); }
              if (edges[2] && i === 0) { const b3 = piece(n++, fm); b3.scale.set(0.45, 0.22, d); b3.position.set(a, yy + 0.13, zc); }
              if (edges[3] && i === xs.length - 1) { const b3 = piece(n++, fm); b3.scale.set(0.45, 0.22, d); b3.position.set(b, yy + 0.13, zc); }
            });
          },
          column(x0, x1, z0, z1, y0, y1) { const c = piece(n++, pm); c.scale.set(x1 - x0, y1 - y0, z1 - z0); c.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); } };
      };
      const YE = mk(0xe39b12, 0.52), YS = mk(0xd98a00, 0.6), BI = mk(0x3d7fd6, 0.42);   // (the courts' floors are bright - stronger than the north's patches)
      const TL1 = { text: "חלקו של יהודה — מקום דריסת רגלי הכהנים, עזרת ישראל ועזרת הנשים (רש״י יומא יב.)", x: 0, y: KY + 2.8, z: 0, size: 1.7, layer: "tribes" };
      const TL2 = { text: "חלקו של בנימין — המזבח, האולם, ההיכל ובית קדשי הקדשים", x: 0, y: KY + 2.8, z: 0, size: 1.7, layer: "tribes" };
      const TL3 = { text: "הרצועה — מחלקו של יהודה, בדרום המזבח ועד כותל העזרה (עד היכן — בחירת מודל)", x: 0, y: KY + 2.4, z: 0, size: 1.5, layer: "tribes" };
      const TL4 = { text: "״מזבח אוכל בחלקו של יהודה אמה״ — במזרח ובדרום; לכן אין יסוד בקרן דרומית מזרחית (זבחים נג:)", x: 0, y: KY + 11.5, z: 0, size: 1.3, layer: "tribes" };
      const TL5 = { text: "הר הבית — צדו המזרחי בחלקו של יהודה (רש״י יומא יב.)", x: 290, y: 2.6, z: -120, size: 3.2, layer: "tribes" };
      ctx2.labels.push(TL1, TL2, TL3, TL4, TL5);
      const moveL = (l, x, z) => {
        l.x = x; l.z = z;
        let lg = null; try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
        if (lg) for (const spr of lg.children) if (spr.userData && spr.userData.label === l) spr.position.set(x, spr.position.y, z);
      };
      let on = false;
      const apply = () => {
        const AP = SH.altarPlace, dz = AP && AP.dz && typeof AP.dz[AP.current] === "number" ? AP.dz[AP.current] : 12.5;
        const yose = SH.altarMeasures && SH.altarMeasures.mode === "yose";
        const ax0 = yose ? 43.5 : 39.5, ax1 = 71.5, aN = -19.5 + dz, aS = aN + (yose ? 28 : 32);   // the base's faces (the NE corner fixed for R. Yose's 28)
        const sx0 = ax0 + 1, sz0 = aS - 1, ZS = 67.5, ZN = -67.5;
        YE.begin(); YS.begin(); BI.begin();
        YE.fit(ax1, 93.5, ZN, ZS, null, [1, 1, 1, 0]);                    // Yehudah's: the priests' eleven amot and Israel's court
        YE.fit(96, 231, ZN, ZS, LV.EZN, [1, 1, 0, 1]);                     // and the whole women's court
        YS.fit(sx0, ax1, sz0, ZS, KY, [1, 1, 1, 0]);                       // the strip, from the altar's south inner amah to the wall
        YS.column(ax1 - 1, ax1, aN + 1, aS, KY, KY + 9.3);                 // the altar's east band (its north end's amah out)
        YS.column(sx0, ax1 - 1, aS - 1, aS, KY, KY + 9.3);                 // and its south band (its west end's amah out)
        BI.fit(-93.5, sx0, ZN, ZS, KY, [1, 1, 1, 1]);                      // Binyamin's: west of the strip's line, the whole breadth
        BI.fit(sx0, ax1, ZN, sz0, KY, [1, 1, 0, 1]);                       // and north of the strip, up to the border on the altar's east face
        YE.end(); YS.end(); BI.end();
        moveL(TL1, (ax1 + 93.5) / 2 + 1, -30);
        moveL(TL2, -10, -55);
        moveL(TL3, (sx0 + ax1) / 2, (aS + ZS) / 2 + 6);
        moveL(TL4, ax1 + 1, aS + 1);
        TG.visible = on;
      };
      SH.features = SH.features || {};
      SH.features.tribes = { key: "tribes", timed: false, isOn: () => on, on: () => { on = true; apply(); }, off: () => { on = false; TG.visible = false; } };
      { let k0 = ""; if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => { if (!on) { k0 = ""; return; } const AP = SH.altarPlace, AM = SH.altarMeasures; const k = (AP ? AP.current : "") + "|" + (AM ? AM.mode : ""); if (k0 && k !== k0) apply(); k0 = k; }); }   // ZONES_FOLLOW_211
    }

    // ---------- SIMCHA_MENOROT_211 (stage ב, points 10 / 37; the user: "מאושר" + a demonstration): THE GOLDEN LAMPS OF THE WATER-DRAWING ----------
    // Mishnah Sukkah 5:2-3 (56:52-53): "במוצאי יום טוב הראשון של חג, ירדו לעזרת נשים, ומתקנין שם תקון גדול. ומנורות של זהב היו שם,
    // וארבעה ספלים של זהב בראשיהן, וארבעה סלמות לכל אחד ואחד, וארבעה ילדים מפרחי כהנה ובידיהם כדים של שמן של מאה ועשרים לג, שהן מטילין
    // לכל ספל וספל. מבלאי מכנסי כהנים ומהמיניהן מהן היו מפקיעין, ובהן היו מדליקין, ולא היתה חצר בירושלים שאינה מאירה מאור בית השואבה".
    // Sukkah 52b (108:1355): "תנא: גובהה של מנורה חמשים אמה... ובידיהם כדי שמן של שלשים שלשים לוג, שהם כולם מאה ועשרים לוג"; and
    // (1357) "הכא סולמות, וזקיף טובא" - the ladders stood very upright. Yachin (772:520): "סולם לכל ספל". So here: FOUR lamps (their number
    // is not given - a model choice, the card says so), each a golden shaft fifty amot high with four golden cups at its head, a ladder
    // to each cup, and a young priest (white, the hat and the sash) at each ladder's foot with a jar of oil. The demonstration
    // (ctx2.shared.simchaDemo.start): the sixteen climb, pour, the wicks catch, they come down; the cups stay lit while the lamps are
    // shown. The lamps are not part of the building's everyday state: the feature simchaMenorot (a place's, untimed - they go when
    // another place is chosen), off by default. Their places in the court, the shaft's form, the cups' arms - model choices.
    await tm_yield();   // LOAD_SLICE_R10
    {
      // SIMCHA_LAMPS_B2 (fix-b2, 22.11.2026 - the user's decisions 39, 45 and 46): the lamps now have a PLACE and a FORM.
      // THE PLACE (SH.simchaLamps.at): "mid" - four in the court, as until now; "corner" - one in each of the four chambers in the corners,
      // which were not roofed ("וארבע לשכות היו בארבע מקצעותיה... ולא היו מקורות", Middot 2:5, 89:16) - set by the roofing row when its
      // reading "in the name of Rav Chaim Kanievsky" is chosen (20-mount.js, ctx2.shared.harRoof.set): "שטח עזרת הנשים היה מקרה, ולכן יש
      // לומר ששמו את המנורות בלשכות שבפנות עזרת נשים, שלא היה להן גג" (the booklet of Sukkot, its list of sources, B201). The spots in
      // the chambers are where a lamp, its four ladders and its young priests stand clear of what each chamber holds (measured on the
      // model; in the wood chamber the ladders go diagonally, between the piles) - model choices.
      // THE FORM (SH.simchaLamps.form; the row "מנורות שמחת בית השואבה — צורתן"): "rashi" (the default) - golden shafts fifty amot high,
      // "לפי שהמנורות גבוהין חמשים אמה... והמנורות עולין למעלה הימנה" (Rashi Sukkah 51a, 2163:2408; Sukkah 52b, 108:1355); "ty" - the
      // Tiferet Yisrael (Yachin Sukkah 5:2, 772:520): "ונ"ל דלא שהיו המנורות של זהב כל כך גבוהות ועבות... אלא שהיו המנורות עומדות על
      // בימות גבוהות כל כך, או סביב שפת הגזוזטרא"; and 5:3 (772:532) "שהמנורות עומדות על כן גבוה נ' אמה" - drawn: a lamp of a few amot
      // on a stand of stone fifty amot high (the stand's form and stone, the lamp's size - model choices; the card names the balcony too).
      // Each place-and-form is a set of its own, built when first shown (SET), and the demonstration below runs the set shown.
      const MG = grp("simchaMenorot", false);
      const Y0 = LV.EZN, RB = 5.6;
      // LESSER_BIG_503 (יוני, 13.12.2026, לשאלה על הסנהדרין שעל פתח העזרה: ״ב״): ״באמצע״ - אחת עשרה אמה פנימה, אל מרכז עזרת נשים (x 141 / 181 עד עכשיו), כדי שהלשכה
      // של הסנהדרין שעל פתח העזרה תגדל בין המעלות (חצי הדיסק התחתון - רדיוס 22) ובין המנורה (סולמותיה והכהנים - 6.5 סביבה). המקום - בחירת מודל (כמו קודם)
      // LESSER_FULL_603 (הכרעת יוני, 16.12.2026: ״מנורה מזרחה״): ״באמצע״ - שלוש אמות מזרחה (x 152 / 170 עד עכשיו), כי הלשכה שעל פתח העזרה גדלה
      // עד x 147.9 בשביל דמויות בגודל מלא. יותר מזה אי אפשר בלי לשנות את ההדגמה: המחוללים (מעגל ברדיוס 8.2 סביב x 161, ובקריאת הגבר
      // חמש אמות ושש עשיריות צפונה) היו נכנסים בסולם הדרומי של המנורה הצפונית־מערבית ובפרח הכהונה שלידו
      const SPOT = { mid: [[155, -20], [173, -20], [155, 20], [173, 20]], corner: [[106.5, -54.5], [205, -48], [124.5, 49.5], [201.5, 53.5]] };
      const SROT = { mid: [0, 0, 0, 0], corner: [0, Math.PI / 4, 0, 0] };
      const FORM = {
        rashi: { HH: 50, CUPR: 1.7, TOPY: Y0 + 50 - 1.0, cupS: 1 },
        ty: { HH: 50, CUPR: 1.25, TOPY: Y0 + 50 + 3.0, cupS: 0.62 }
      };
      const lampAu = tm_vgold(M2.gold);   // SIMCHA_GOLD_702: זהב חלק של כלים, בלי קווי הלוחות של הכתלים (GOLD_ONE_701)
      const shaftG = tm_lampShaftG(50);   // VINE_702: בסיס מדורג, עמוד מחורץ וכפתורים (עד כאן מוט חלק)
      // the Tiferet Yisrael's lamp: a golden lamp of three amot (its base, a shaft, a knop under the arms) - on the stand's top (y 0 here)
      const tyLampG = tm_vkSpin([[0.001, 0], [0.6, 0], [0.63, 0.04], [0.62, 0.14], [0.55, 0.19], [0.5, 0.26], [0.36, 0.34], [0.26, 0.56], [0.21, 0.9], [0.195, 1.15], [0.27, 1.22], [0.29, 1.3], [0.27, 1.38], [0.195, 1.46], [0.19, 2.2], [0.24, 2.36], [0.4, 2.52], [0.43, 2.64], [0.38, 2.76], [0.26, 2.86], [0.24, 3.0], [0.001, 3.0]], 44, 3);   // SPIN_702
      const cupG = tm_lampCupG();   // VINE_702
      const oilM = new MeshStandardMaterial({ color: 0xc9a227, roughness: 0.25, metalness: 0.1 });
      const wickM = new MeshStandardMaterial({ color: 0xf2ecdc, roughness: 0.9, emissive: 0x302b22 });
      // a flame: a soft sprite (additive), drawn once
      const fcv = document.createElement("canvas"); fcv.width = 64; fcv.height = 128;
      {
        const c2 = fcv.getContext("2d"), gr = c2.createRadialGradient(32, 84, 2, 32, 84, 44);
        gr.addColorStop(0, "rgba(255,250,215,1)"); gr.addColorStop(0.3, "rgba(255,196,80,0.95)"); gr.addColorStop(0.65, "rgba(255,120,30,0.45)"); gr.addColorStop(1, "rgba(255,90,10,0)");
        c2.fillStyle = gr; c2.beginPath(); c2.moveTo(32, 4); c2.quadraticCurveTo(60, 70, 52, 100); c2.quadraticCurveTo(32, 126, 12, 100); c2.quadraticCurveTo(4, 70, 32, 4); c2.fill();
      }
      const ftx = new CanvasTexture(fcv); ftx.colorSpace = SRGBColorSpace;
      const hcv = document.createElement("canvas"); hcv.width = hcv.height = 64;
      {
        const c2 = hcv.getContext("2d"), gr = c2.createRadialGradient(32, 32, 0, 32, 32, 32);
        gr.addColorStop(0, "rgba(255,214,120,0.55)"); gr.addColorStop(0.5, "rgba(255,170,60,0.18)"); gr.addColorStop(1, "rgba(255,150,40,0)");
        c2.fillStyle = gr; c2.fillRect(0, 0, 64, 64);
      }
      const htx = new CanvasTexture(hcv); htx.colorSpace = SRGBColorSpace;
      // SIMCHA_JAR_702 (יוני, 28.12.2026, 17:18: ״האם עברת על כלל האלמנטים (לדוג׳ המנורות של שמחת בית השואבה) לריאליזם?״): כד של חרס - כרס, צוואר, שפה מעובה וחלל, שתי ידיות וחריצי אובניים, ושמן בתוכו
      // (עד כאן - שמונה טבעות של צבע אחד). הגובה, רוחב הכרס והפה - כמו שהיו: הידיים אוחזות בהם (youthArms)
      const jarG = (() => { const b = tm_ringBody([[0.01, 0], [0.13, 0], [0.145, 0.014], [0.17, 0.05], [0.218, 0.12], [0.243, 0.2], [0.25, 0.28], [0.246, 0.35], [0.22, 0.43], [0.172, 0.5], [0.126, 0.55], [0.104, 0.59], [0.103, 0.618], [0.122, 0.64], [0.136, 0.652], [0.13, 0.662], [0.106, 0.655], [0.09, 0.625], [0.09, 0.59], [0.11, 0.555], [0.01, 0.553]], 30, (a, u, i) => 1 + (i > 2 && i < 10 ? 0.012 * Math.sin(i * 2.6 + 0.6 * Math.sin(a * 2)) : 0), null, [3, 3]), G = [b];
        for (const s of [-1, 1]) G.push(tm_vkTube([[s * 0.1, 0.6, 0], [s * 0.17, 0.622, 0], [s * 0.215, 0.575, 0], [s * 0.222, 0.5, 0], [s * 0.196, 0.445, 0]], (u) => 0.021 + 0.006 * Math.abs(u - 0.5), { rad: 8, seg: 14 })); return tm_mgI(G); })();
      const jarM = tm_rockMat(0xb8744a, { roughness: 0.78, bumpScale: 0.8 });
      const YS = 1.3;
      const LAMP = { at: "mid", form: "rashi" };
      const SET = {};
      const setKey = (at, form) => "simchaSet_" + at + "_" + form;
      // the sets' groups (empty until first shown) - each a layer of its own, so that its labels show with it
      for (const at of ["mid", "corner"]) for (const form of ["rashi", "ty"]) {
        const G = new Group(); G.name = setKey(at, form); G.visible = at === "mid" && form === "rashi"; MG.add(G);
        ctx2.layers[G.name] = G;
        SET[G.name] = { G, at, form, built: false, flames: [], oils: [], halos: [], youths: [] };
      }
      const buildSet = (S) => {
        if (S.built) return S;
        S.built = true;
        const F = FORM[S.form], CUPR = F.CUPR, RT = CUPR + 0.8, TOPY = F.TOPY, G = S.G;
        const armG = tm_vkTube([[0.12, -0.78, 0], [0.4, -0.86, 0], [0.72, -0.72, 0], [0.92, -0.42, 0], [1, 0, 0]].map(([x, y, z]) => [x * CUPR, y * F.cupS, z]), (u) => (0.16 - 0.05 * u) * F.cupS, { rad: 9, seg: 20 });   // VINE_702: זרוע כפופה (עד כאן קורה ישרה)
       
        const rails = [], rungs = [];
        const railLen = Math.hypot(RB - RT, TOPY - 0.6 - Y0);
        const tilt = Math.atan2(RB - RT, TOPY - 0.6 - Y0);
        SPOT[S.at].forEach(([mx, mz], si) => {
          if (S.form === "rashi") { const sh = new Mesh(shaftG, lampAu); sh.position.set(mx, Y0, mz); sh.castShadow = true; sh.receiveShadow = false; G.add(sh);   // (צל של החריצים על עצמם נראה כשורות של נקודות)
          }
          else {
            // the stand: a square pillar of stone, its foot and its top wider (model choices), and the golden lamp on it
            const st = H2.box(G, 2.4, F.HH - 1.4, 2.4, M2.stoneLight, mx, Y0 + 0.7, mz); st.castShadow = true;
            H2.box(G, 3.8, 0.7, 3.8, M2.stone, mx, Y0, mz);
            H2.box(G, 3.4, 0.7, 3.4, M2.stone, mx, Y0 + F.HH - 0.7, mz);
            const lp = new Mesh(tyLampG, lampAu); lp.position.set(mx, Y0 + F.HH, mz); lp.castShadow = true; G.add(lp);
          }
          const r0 = SROT[S.at][si], c0 = Math.cos(r0), s0 = Math.sin(r0);
          [[1, 0], [0, 1], [-1, 0], [0, -1]].map(([a, b]) => [a * c0 - b * s0, a * s0 + b * c0]).forEach(([dx, dz]) => {
            const yaw = Math.atan2(dx, dz);
            const arm = new Mesh(armG, lampAu); arm.position.set(mx, TOPY - 0.35 * F.cupS, mz); arm.rotation.y = yaw - Math.PI / 2; G.add(arm);
            const cx = mx + dx * CUPR, cz = mz + dz * CUPR;
            const cup = new Mesh(cupG, lampAu); cup.position.set(cx, TOPY - 0.3 * F.cupS, cz); cup.scale.setScalar(F.cupS); cup.castShadow = true; G.add(cup);
            const oil = new Mesh(new CylinderGeometry(0.6 * F.cupS, 0.6 * F.cupS, 0.03, 16), oilM); oil.position.set(cx, TOPY + 0.12 * F.cupS, cz); oil.visible = false; G.add(oil); S.oils.push(oil);
            const wick = new Mesh(new CylinderGeometry(0.09 * F.cupS, 0.11 * F.cupS, 0.5 * F.cupS, 8), wickM); wick.position.set(cx, TOPY + 0.2 * F.cupS, cz); G.add(wick);
            // LIVE_FIRE_304: the cup burns with the altar's live fire (40-altar.js, ctx2.shared.liveFlame) - "הפתילה העבה ביותר והבעירוה"
            // (the Tiferet Yisrael, 772:518); the soft sprite only where that fire is missing
            const live = typeof SH.liveFlame === "function" ? SH.liveFlame(G, cx, TOPY + 0.42 * F.cupS, cz, 0.36 * F.cupS, 1.3 * F.cupS, 1.0) : null;
            const fl = live || new Sprite(new SpriteMaterial({ map: ftx, transparent: true, depthWrite: false, blending: AdditiveBlending }));
            if (!live) { fl.position.set(cx, TOPY + 1.25 * F.cupS, cz); fl.scale.set(0.9 * F.cupS, 1.8 * F.cupS, 1); fl.renderOrder = 9; G.add(fl); }
            fl.visible = false; fl.userData.noPick = true; fl.userData.ph = S.flames.length * 1.3; fl.userData.k = F.cupS; S.flames.push(fl);
            // the ladder in the plane of the shaft and this cup, its foot RB from the shaft, its head just under the cup
            const ux = mx + dx * (RB + RT) / 2, uz = mz + dz * (RB + RT) / 2, uy = (Y0 + TOPY - 0.6) / 2;
            for (const sd of [-0.5, 0.5]) rails.push([ux + dz * sd, uy, uz - dx * sd, yaw, tilt]);
            for (let h = 0.9; h < TOPY - 0.6 - Y0; h += 0.9) {
              const k = h / (TOPY - 0.6 - Y0), r = RB + (RT - RB) * k;
              rungs.push([mx + dx * r, Y0 + h, mz + dz * r, yaw]);
            }
            S.youthSpots = S.youthSpots || [];
            S.youthSpots.push([mx, mz, dx, dz, si, cx, cz]);
          });
          const halo = new Sprite(new SpriteMaterial({ map: htx, transparent: true, depthWrite: false, blending: AdditiveBlending }));
          halo.position.set(mx, TOPY + 1, mz); halo.scale.set(16, 16, 1); halo.visible = false; halo.userData = { noPick: true }; G.add(halo); S.halos.push(halo);
        });
        {
          const mm = new Matrix4(), q = new Quaternion(), e = new Euler(), vp = new Vector3(), vs = new Vector3(1, 1, 1);
          // LADDER_702: עמודי הסולם - עץ מקורצף, סיביו לאורכו (בשישה עשר קטעים: משולש אחד של חמישים אמה צויר בחלקו גם לפני עמוד המנורה, כשורת נקודות); השלבים - מוטות עגולים שעוברים בעמודים (עד כאן - תיבות)
          const rI = new InstancedMesh(tm_vkBox(0.15, 0.13, 0.03, [[0.015, 0], [0, 0.02]].concat(Array.from({ length: 15 }, (_, i) => [0, railLen * (i + 1) / 16]), [[0, railLen - 0.02], [0.015, railLen]]), { top: true, bot: true, grain: true }).translate(0, -railLen / 2, 0), M2.cedar, rails.length);
          rails.forEach(([x, y, z, yaw, t], i) => { e.set(0, 0, 0); q.setFromEuler(e.set(-t, yaw, 0, "YXZ")); mm.compose(vp.set(x, y, z), q, vs); rI.setMatrixAt(i, mm); });
          const gI = new InstancedMesh(tm_woodUV(new CylinderGeometry(0.046, 0.046, 1.24, 9).rotateZ(Math.PI / 2), 1.24, 0.1, 0.1), M2.cedar, rungs.length);
          rungs.forEach(([x, y, z, yaw], i) => { q.setFromEuler(e.set(0, yaw, 0, "YXZ")); mm.compose(vp.set(x, y, z), q, vs); gI.setMatrixAt(i, mm); });
          for (const im of [rI, gI]) { im.instanceMatrix.needsUpdate = true; im.castShadow = false; im.receiveShadow = true; im.userData.noPick = true; G.add(im); }
        }
        // the sixteen young priests, each in a group of his own (it climbs); his face to the shaft, a jar in his hands
        try {
          const PPy = tm_people(ctx2);
          S.youthSpots.forEach(([mx, mz, dx, dz, si, cx, cz], k) => {
            const YG = new Group();
            // SIMCHA_POUR_214 (the user, 16.11.2026 17:23: "השפיכה מאבדת את הכן ושוכפת החוצה"): he climbs ON the ladder, 0.22 out from its
            // rungs all the way, and stops on its highest rung (TOPY - 1.3): the cup at his waist, the jar at his chest
            // LADDER_RUNG_700 (סריקת ההדגמה, 20.12.2026): ראש העלייה - על שלב של ממש. השלבים כל תשע עשיריות אמה מן הרצפה; בצורת רש״י
            // הגובה TOPY - 1.3 הוא בדיוק שלב, אבל בצורת תפארת ישראל (הכן הגבוה) הוא נפל בין שני שלבים - 0.4 מעל אחד ו־0.5 מתחת לבא
            // אחריו. עכשיו: השלב הראשון שאינו נמוך מן הגובה הזה (הכד נשאר מעל הספל), והמקום לרוחב - 0.22 מחוץ לשלב עצמו. nR - מספר השלבים שהוא עולה (pose: שלב שלב)
            const LH = TOPY - 0.6 - Y0, nR = Math.max(1, Math.min(Math.ceil((TOPY - 1.3 - Y0) / 0.9 - 1e-6), Math.ceil(LH / 0.9) - 1)), hT = nR * 0.9, rT = RB + (RT - RB) * (hT / LH) + 0.22;
            const foot = [mx + dx * (RB + 0.22), Y0, mz + dz * (RB + 0.22)], top = [mx + dx * rT, Y0 + hT, mz + dz * rT];
            YG.position.set(foot[0], foot[1], foot[2]);
            YG.rotation.y = Math.atan2(-dx, -dz);   // his face to the shaft
            G.add(YG);
            // YOUTH_HOLD_700 (סריקת פייבל 9; יוני, 20.12.2026: ״31. א״): תמיד בדמות המלאה (maxLv: 0) - עם ציור הפנים, גם כשהמבט מתרחק; ובלי
            // הזרועות של ההמון (arms: false): הזרועות נעות (S.rig למטה), והידיים אוחזות בצדי הכד, גם כשהוא מורם ונוטה לשפוך
            PPy.crowd(YG, [[0, 0, 0]], { y: 0, s: YS, pose: "stand", kind: "kohen", robe: 0xf1ede2, young: true, avnet: false, exact: true, maxLv: 0, arms: false, tone: () => k % 3, name: "pirchaKehunah" });   // YOUNG_300: "ארבעה ילדים מפרחי כהנה" - dark hair, a short beard (until 2.0.18 white and grey too); fix-b2 (the user's decision 68 (1)): priestly garments without the sash (avnet: false - the kit's, fix-a2)
            const jar = new Mesh(jarG, jarM); jar.position.set(0, 1.05 * YS, 0.36 * YS); jar.castShadow = true; YG.add(jar);
            // the oil's stream from the jar's mouth into the cup (SIMCHA_POUR_214): a thin rod, set every frame of the pouring
            const run = new Mesh(new CylinderGeometry(0.035, 0.05, 1, 8, 1, true).translate(0, -0.5, 0), oilM); run.visible = false; run.userData.noPick = true; run.userData.noWarp = true;   /* POUR_NOWARP_700 (יוני, 20.12.2026: ״השמן יוצא מחוץ לספלים של פרחי כהונה״): מקומו נקבע בכל פריים מפי הכד כפי שהוא מוצג (אחרי הזזת המידות) - ואז הוזז שוב כיחידה קטנה, אל מחוץ לספל */ G.add(run);
            S.youths.push({ G: YG, jar, foot, top, cup: k, run, cx, cz, nR, lean: (RB - RT) / LH, front: 0, hand: 1.98 }); jar.position.set(-0.62, 1.23, -0.04);   // YOUTH_CLIMB_702
          });
          // YOUTH_HOLD_700: זרועות אחת לכל פרחי הכהונה של המערכה (PP.rig, InstancedMesh אחד לכל חלק). ההזזה של המידות מזיזה את YG
          // כיחידה (58-warp U), ולכן הזרועות - שאינן בתוך YG - מחושבות מ־YG.matrix (המוזז) בכל פריים שהמערכה נראית (youthArms)
          try {
            S.rig = PPy.rig(G, S.youths.length, { robe: 0xf1ede2, skin: (i) => i % 3 });
            S.rig.g.userData.noWarp = true;
          } catch (_) { S.rig = null; }
          youthArms(S);
        } catch (_) {}
        S.TOPY = TOPY;
        return S;
      };
      // NOTE 4 (the understandability review, U-42): the labels twice their size; and the demonstration explains itself with captions in
      // the Mishnah's words (Sukkah 5:2-3, 56:52-53), each shown while its part runs. SIMCHA_LAMPS_B2: each set has its own (its layer)
      const CAPT = ["״וארבעה ילדים מפרחי כהנה, ובידיהם כדים של שמן של מאה ועשרים לג״ (סוכה ה, ב)", "״שהן מטילין לכל ספל וספל״ (סוכה ה, ב)", "״ולא היתה חצר בירושלים שאינה מאירה מאור בית השואבה״ (סוכה ה, ג)"];
      const CAPT_T = [[0, 8.5], [8.5, 15.8], [15.8, 23.5]];
      const capL = CAPT.map((c, i) => {
        const gr = new Group(); gr.visible = false; MG.add(gr);
        ctx2.layers["simchaCap" + i] = gr;
        return gr;
      });
      for (const k in SET) {
        const S = SET[k], F = FORM[S.form], TOPY = F.TOPY, [x0, z0] = SPOT[S.at][0];
        ctx2.labels.push({ text: "״ומנורות של זהב היו שם, וארבעה ספלים של זהב בראשיהן״ (סוכה ה, ב)", x: 161, y: TOPY + 6.5, z: 0, size: 3.2, layers: ["simchaMenorot", k] });
        ctx2.labels.push({ text: S.form === "rashi" ? "״גובהה של מנורה חמשים אמה״ (סוכה נב:)" : "״שהמנורות עומדות על כן גבוה נ׳ אמה״ (תפארת ישראל, סוכה ה, ג)", x: x0, y: TOPY + 3.2, z: z0, size: 2.2, layers: ["simchaMenorot", k] });
        if (S.at === "corner") ctx2.labels.push({ text: "המנורות בלשכות שבפינות — ״שלא היה להן גג״ (בשם הגר״ח קניבסקי)", x: 161, y: TOPY + 11, z: 0, size: 2.4, layers: ["simchaMenorot", k] });
        CAPT.forEach((c, i) => ctx2.labels.push(i === 1 ? { text: c, x: x0, y: TOPY + 6.2, z: z0, size: 1.2, layers: ["simchaMenorot", "simchaCap" + i, k] }
                                                      : { text: c, x: 161, y: TOPY - 6, z: 0, size: 3.0, layers: ["simchaMenorot", "simchaCap" + i, k] }));
      }
      const caps = (t) => CAPT_T.forEach((c, i) => { capL[i].visible = t >= c[0] && t < c[1]; });
      // the demonstration's clock (seconds from the start): 0-1.5 stand, 1.5-11.5 climb, 11.5-13.5 pour, 13.5-14.5 the wicks catch, 14.5-23 down
      const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
      const D = { t0: -1, lit: false, held: -1, fl: 0 };
      let S = null;   // the set shown
      const cur = () => {
        const k = setKey(LAMP.at, LAMP.form);
        if (!S || S.G.name !== k) {
          if (S) resetSet(S);
          S = buildSet(SET[k]);
          for (const kk in SET) SET[kk].G.visible = kk === k;
        }
        return S;
      };
      // SIMCHA_POUR_214: the jar is lifted to his chest before the pouring and tilted toward the cup: its mouth over the cup's middle;
      // the oil runs from the mouth down into the cup
      const _mo = new Vector3();
      // YOUTH_HOLD_700: הזרועות של פרחי הכהונה - כפות הידיים על שני צדי הכד (בשלוש עשיריות מגובהו, מחוץ לכרסו), לפי מקום הכד וסיבובו
      // עצמם (לא jar.matrix); שתי עצמות, 0.33 ו־0.30 ביחידות הדמות (הזרוע של הערכה, כמו אצל האוכלים), המרפק החוצה ולמטה
      const _yq = new Quaternion(), _ym = new Matrix4(), _yM = new Matrix4(), _ySc = new Matrix4().makeScale(YS, YS, YS), _y1 = new Vector3(1, 1, 1);
      const _yS = new Vector3(), _yP = new Vector3(), _yU = new Vector3(), _yE = new Vector3(), _yW = new Vector3(), _yN = new Vector3(), _yH = new Vector3();
      // YOUTH_CLIMB_702: מקום הכד - על המותן הימנית (f 0) או לפניו (f 1); lift - הרמתו אל הספל
      const jarAt = (Y, f, lift, pour) => { Y.front = f; Y.jar.rotation.x = 1.3 * pour; Y.jar.position.set(-0.62 * (1 - f), 1.23 + (1.05 * YS - 1.23) * f + 0.36 * lift * YS, -0.04 + (0.36 * YS + 0.04) * f); };
      const youthArms = (C) => {
        if (!C || !C.rig) return;
        const L1 = 0.33, L2 = 0.3;
        C.youths.forEach((Y, i) => {
          Y.G.updateMatrix();
          _yM.multiplyMatrices(Y.G.matrix, _ySc);
          _ym.compose(Y.jar.position, _yq.setFromEuler(Y.jar.rotation), _y1);
          // YOUTH_CLIMB_702 (יוני, 28.12.2026, 17:18 - מעבר על מנורות השמחה; הכלל: ״שכל יד תאחז בכלי, ושכלי שביד לא ייכנס לתוך קיר...״): בעלייה ובירידה הכד על מותנו הימנית, ויד ימין מקיפה אותו; ויד שמאל אוחזת
          // בעמוד הסולם, ועולה לפני הרגליים (עד כאן החזיק את הכד לפניו בשתי ידיו, והכד עבר בתוך שלבי הסולם). f - כמה הכד לפניו (0 - על המותן, 1 - לפניו, לשפיכה)
          const f = Y.front || 0;
          for (const sd of [1, -1]) {
            _yS.set(sd * 0.245, 1.708, 0);
            _yP.set(sd * 0.27, 0.3, 0.02); if (sd < 0) _yP.lerp(_yH.set(-0.09, 0.27, 0.262), 1 - f); _yP.applyMatrix4(_ym);
            if (sd > 0 && f < 1) { const hy = Y.hand == null ? 1.98 : Y.hand; _yP.lerp(_yH.set(0.5, Math.max(1.5, hy), 0.235 + Y.lean * Math.max(1.5, hy)), 1 - f); }
            _yP.multiplyScalar(1 / YS);   // כף היד, ביחידות הדמות
            _yU.subVectors(_yP, _yS).normalize();
            _yW.copy(_yP).addScaledVector(_yU, -0.07);   // פרק היד - מעט לפני כף היד (היד נמשכת לאורך האמה)
            _yU.subVectors(_yW, _yS);
            const D = Math.min(L1 + L2 - 1e-3, _yU.length());
            _yU.normalize();
            const a = (L1 * L1 - L2 * L2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
            _yN.set(sd, -0.6, -0.2); if (sd < 0) _yN.lerp(_yH.set(-0.4, -0.25, 0.85), 1 - f); _yN.addScaledVector(_yU, -_yN.dot(_yU)).normalize();
            _yE.copy(_yS).addScaledVector(_yU, a).addScaledVector(_yN, h);
            _yW.copy(_yS).addScaledVector(_yU, D);
            C.rig.arm(i, sd, _yM, _yS, _yE, _yW);
          }
        });
        C.rig.done();
      };
      const pose = (t) => {
        const C = cur(), F = FORM[C.form];
        const up = ss(1.5, 11.5, t) * (1 - ss(14.5, 23, t)), pour = Math.sin(Math.PI * Math.max(0, Math.min(1, (t - 11.5) / 2)));
        const lift = ss(11.15, 11.6, t) * (1 - ss(13.5, 14.1, t)), front = ss(11.05, 11.6, t) * (1 - ss(13.55, 14.35, t));
        for (const Y of C.youths) {
          // LADDER_RUNG_700: עולה ויורד שלב שלב - עומד על שלב, ועובר אל הבא (עד כאן החליק לאורך הסולם, ורגליו בין השלבים)
          const nq = up * (Y.nR || 1), nb = Math.floor(nq + 1e-6), ue = Math.min(1, (nb + ss(0.45, 1, nq - nb)) / (Y.nR || 1));
          Y.G.position.set(Y.foot[0] + (Y.top[0] - Y.foot[0]) * ue, Y.foot[1] + (Y.top[1] - Y.foot[1]) * ue, Y.foot[2] + (Y.top[2] - Y.foot[2]) * ue);
          jarAt(Y, front, lift, pour);
          { const LHr = F.TOPY - 0.6 - Y0, by = ue * Y.nR * 0.9; Y.hand = Math.min(1.98 + 0.9 * (nb + ss(0, 0.45, nq - nb)) - by, LHr - 0.06 - by); }   // היד על עמוד הסולם: עולה לפני הגוף, ונשארת במקומה כשהוא עולה
          const on = pour > 0.35;
          if (Y.run.visible !== on) Y.run.visible = on;
          if (on) {
            Y.G.updateMatrixWorld(true);
            Y.jar.localToWorld(_mo.set(0, 0.66, 0)); C.G.worldToLocal(_mo);
            const yb = F.TOPY + 0.12 * F.cupS;   // the oil's face in the cup
            Y.run.position.copy(_mo);
            Y.run.scale.y = Math.max(0.05, _mo.y - yb);
          }
        }
        C.oils.forEach((o) => { o.visible = t >= 12.3; });
        const lit = (i) => t >= 13.5 + (i % 4) * 0.25;
        C.flames.forEach((f, i) => { f.visible = lit(i); });
        const nk = SH.daytime && typeof SH.daytime.nightK === "function" ? SH.daytime.nightK() : 0; C.halos.forEach((h, i) => { h.visible = t >= 13.6 + i * 0.15; h.material.opacity = 0.1 + 0.9 * nk; h.scale.setScalar(7 + 9 * nk); });   // HALO_DAY_702: ההילה הגדולה - בלילה; ביום רק זוהר קטן סביב הלהבות (עד כאן - ארבעה עיגולים לבנים על השמים)
        youthArms(C);   // YOUTH_HOLD_700
        caps(t);
      };
      const resetSet = (C) => { for (const Y of C.youths) { Y.G.position.set(Y.foot[0], Y.foot[1], Y.foot[2]); jarAt(Y, 0, 0, 0); Y.hand = 1.98; Y.run.visible = false; } youthArms(C); C.oils.forEach((o) => { o.visible = false; }); C.flames.forEach((f) => { f.visible = false; }); C.halos.forEach((h) => { h.visible = false; }); };
      // Cleanup must not build an unseen set: leaving another place or changing a roof can stop these lamps before first use.
      const reset = () => { caps(-1); D.t0 = -1; if (S) resetSet(S); };
      // SIMCHA_STOP_211 (the function review, F1-06 / F1-07; U-50): stop / pause / resume / restart, an entry in demoStops, and the two
      // flights fired by the demonstration's own clock. SIMCHA_LAMPS_B2: the first flight goes to the first lamp of the set shown
      // LAMPS_START_702: ההדגמה פותחת את המבט שלה בעצמה (עד כאן - רק מן הכפתור שבתפריט; ומי שהפעיל אותה ממקום אחר ראה בשמונה השניות הראשונות את מה שהיה לפניו), והעין עולה עם פרחי הכהונה
      // לאורך הסולמות (עד כאן נראה הטיפוס רק מרחוק). במרכז העזרה - מצפון־מזרח למנורה: מדרום לה עומד בניין הסנהדרין שעל פתח העזרה
      const lampEye = (y, ty) => () => { const C = cur(), [x0, z0] = SPOT[C.at][0], T = FORM[C.form].TOPY, o = C.at === "mid" ? [15, -10] : [11, 13]; return [[x0 + o[0], y == null ? T + 3 : y, z0 + o[1]], [x0, ty == null ? T - 4 : ty, z0]]; };
      const FLY = [[0, () => [[218, 60, 80], [164, 30, 0]]], [1.9, lampEye(18, 16)], [5.2, lampEye(39, 36)], [8.2, lampEye()], [15.8, () => [[218, 60, 80], [164, 30, 0]]]];   // LESSER_FULL_603: ארבע המנורות - שלוש אמות מזרחה
      SH.simchaDemo = {
        start() { if (!MG.visible) MG.visible = true; cur(); reset(); D.held = -1; D.fl = 0; D.t0 = performance.now() / 1000; },
        running() { return D.t0 >= 0; },
        stop() { D.held = -1; D.fl = 0; reset(); },
        pause() { if (D.t0 >= 0 && D.held < 0) D.held = performance.now() / 1000; },
        resume() { if (D.t0 >= 0 && D.held >= 0) { D.t0 += performance.now() / 1000 - D.held; D.held = -1; } },
        paused() { return D.held >= 0; },
        // SIMCHA_304: the rejoicing's demonstration runs the lamps by its own clock (t < 0: before the climb) - no flights, no labels
        drive(t) { if (!MG.visible) MG.visible = true; D.t0 = -1; D.held = -1; pose(t); caps(-1); },
        clear() { D.held = -1; D.fl = 0; reset(); },
        tex: { flame: ftx, halo: htx }
      };
      // SIMCHA_LAMPS_B2: the place and the form. at(): "mid" | "corner"; spots(): the four lamps' [x, z]; topY(): the cups' height
      SH.simchaLamps = {
        get at() { return LAMP.at; }, get form() { return LAMP.form; },
        spots() { return SPOT[LAMP.at].map((p) => p.slice()); },
        topY() { return FORM[LAMP.form].TOPY; },
        set(o) {
          if (o && (o.at === "mid" || o.at === "corner")) LAMP.at = o.at;
          if (o && (o.form === "rashi" || o.form === "ty")) LAMP.form = o.form;
          const run = D.t0 >= 0;
          // A roof choice changes the lamps' configuration even when their layer is hidden. Build only when actually shown/running.
          if (MG.visible || run) cur();
          if (!run && S) resetSet(S);
          if (ctx2.requestRender) ctx2.requestRender();
          return { at: LAMP.at, form: LAMP.form };
        }
      };
      (SH.demoStops || (SH.demoStops = [])).push({ id: "simcha-lamps", running: () => SH.simchaDemo.running(), stop: () => SH.simchaDemo.stop(),
        pause: () => SH.simchaDemo.pause(), resume: () => SH.simchaDemo.resume(), paused: () => SH.simchaDemo.paused(), restart: () => SH.simchaDemo.start(),
        frac: () => (D.t0 < 0 ? -1 : Math.max(0, Math.min(1, ((D.held >= 0 ? D.held : performance.now() / 1000) - D.t0) / 23.5))), total: () => 23500 });   // DEMO_SCRUB_702
      SH.features = SH.features || {};
      // TEF_SIMCHA_482 (the user, 2.12.2026: "שמחת בית השואבה 1. הפרחי כהונה עם תפילין למרות שזה בלילה"): while the golden lamps are shown -
      // in the demonstration or by their own place (the young priests on the ladders, pouring the oil) - none wears tefillin: it is the
      // festival's middle days, and by night (the user's rule, 22.11.2026). Until now only the running demonstration hid them
      // (people-kit.js tefOK), so the lamps' own place, and the demonstration stopped with the lamps left, showed them
      if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => {
        // LAMPS_LEFT_701: המנורות נשארות מוצגות אחרי ההדגמה שלהן; וכשהתחילה אחריה הדגמה של יום חול (קרבן, עבודת הבוקר, ביכורים, מנחה) - הן נשארו, וכל הדמויות
        // היו בלי תפילין. עכשיו הן מוסתרות כשמתחילה אחת מן ההדגמות האלה
        if (MG.visible && D.t0 < 0 && (SH.demoStops || []).some((d) => { if (!/^(korban|tamid|menachot|bikkurim|pesach|chatat|olatOf|parah|metzora|lechem|crt-payis|payis|kiddush)/i.test(d.id || "")) return false; try { return !!d.running(); } catch (_) { return false; } })) SH.features.simchaMenorot.off();
        const TO = SH.tefOff || (SH.tefOff = new Set());
        if (MG.visible) TO.add("simchaLamps"); else TO.delete("simchaLamps");
      });
      SH.features.simchaMenorot = { key: "simchaMenorot", timed: false, isOn: () => MG.visible, on: () => { const was = MG.visible; MG.visible = true; cur(); if (!was && D.t0 < 0 && S) resetSet(S); }, off: () => { MG.visible = false; reset(); } };
      if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => {
        if (!MG.visible) return;
        const C = cur();
        const now = performance.now() / 1000;
        if (D.t0 >= 0 && D.held < 0) {
          const t = now - D.t0; pose(t);
          while (D.fl < FLY.length && t >= FLY[D.fl][0]) { const f = FLY[D.fl++][1](); try { if (typeof ctx2.flyTo === "function") ctx2.flyTo(f[0], f[1], 1600); } catch (_) {} }
          if (t > 23.5) { D.t0 = -1; caps(-1); }
        }
        youthArms(C);   // YOUTH_HOLD_700: גם כשהמנורות מוצגות בלי ההדגמה, ואחרי resetSet - והזרועות הולכות אחרי ההזזה של YG
        for (const f of C.flames) if (f.visible && f.isSprite) { const kk = f.userData.k || 1, k = 0.85 + 0.15 * Math.sin(now * 9 + f.userData.ph) + 0.06 * Math.sin(now * 23 + f.userData.ph * 2); f.scale.set(0.9 * k * kk, 1.8 * (0.9 + 0.2 * k) * kk, 1); }
      });
    }
    // ---------- SHILOACH_305 (the user, 20.11.2026 01:21: "אתה יכול להוסיף את מעיין השילוח [איך היו מגיעים לשם"; 01:25: "1. א 2. זו ----------
    // 3. כהן"): THE SHILOACH AND THE WATER'S LIBATION. "נסוך המים כיצד. צלוחית של זהב מחזקת שלשת לגים היה ממלא מן השלוח. הגיעו לשער
    // המים, תקעו והריעו ותקעו. עלה בכבש ופנה לשמאלו, שני ספלים של כסף היו שם" (Mishnah Sukkah 4:9, book 56, line 48); "ולמה נקרא שמו
    // שער המים. שבו מכניסין צלוחית של מים של נסוך בחג" (Middot 2:6); "שני שערי חלדה מן הדרום, משמשין כניסה ויציאה" (Middot 1:3); "שילוח
    // היה מוציא מים כאיסר" (the Yerushalmi, Sukkah 5:6). No source gives the way out of the mount or how far the spring was: the pool is
    // drawn at the bottom of the model's valley south of the mount (some 220 amot from its wall), the path to it from the western gate of
    // Chulda, its form and the pool's - model choices. Always: the pool, its stream and the path. In the demonstration: a priest with the
    // golden flask goes out by the Water Gate and the gate of Chulda, fills it at the Shiloach and comes back; two priests blow at the
    // Water Gate; he goes up the ramp, turns left and pours into the western bowl (40-altar.js: the bowls at x 43.05 / 43.95, z 9.4 of the
    // altar's frame - "מערבי של מים ומזרחי של יין"). Its walk is the walk engine's (ctx2.shared.walk); the walks are hurried.
    // SH.shiloach = { demo, stop, at(t), info, refs, POOL }.
    await tm_yield();   // LOAD_SLICE_R10
    {
      const SHL = { POOL: [-133, 535.1], PW: 15, PD: 8, D: null, run: false, SP: { x: -135, z: 537, zT: 536.52 } };   // SHILOACH_WEST_B2 (the user, 14:34-14:35, questions 117 and 160 a): south of the mount and below it, on its south-western side (until now at x 25.5, z 541.4 - due south)   // SPRING_CAVE_B2: the pool before the rock, beside the path (until 22.11.2026 at [32, 550], 26 x 12, behind the rock)
      const K = SH.priestKit;
      const fnc = (f) => typeof f === "function";
      const smooth = (u) => u * u * (3 - 2 * u), lerp = (a, b, u) => a + (b - a) * u;
      const altDz = () => { const AP = SH.altarPlace; return AP && AP.dz && typeof AP.dz[AP.current] === "number" ? AP.dz[AP.current] : 12.5; };
      const groundY = (x, z, from) => { const y = fnc(SH.floorYH) ? SH.floorYH(x, from == null ? 40 : from, z) : fnc(SH.floorY) ? SH.floorY(x, from == null ? 40 : from, z) : -Infinity; return isFinite(y) ? y : -28; };   // WARP_FLOOR_487: as shown
      // ---- always: the pool, its stream and the path (built when the terrain is there: on the first frame)
      const SG = new Group();
      SG.name = "shiloach";
      ctx2.root.add(SG);
      let built = false, Y0 = -55;
      const mPath = new MeshStandardMaterial({ color: 0xcbbd9a, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
      // CHULDA_RAMPS_B2 (decision 103): from the foot of the western gate of Chulda's ramp (20-mount.js, ctx2.shared.chuldaRamp)
      const RP = SH.chuldaRamp || { z0: 335, zf: 364.5, yf: -28, yAt: (z) => -28 * Math.min(1, Math.max(0, (z - 335) / 29.5)) };
      const PATH = [[0, RP.zf + 1], [-5, RP.zf + 5], [-18, RP.zf + 9]].concat([[-6, 440], [-26, 468], [-58, 492], [-92, 512], [-122, 526], [-138.5, 531.5]].filter((q) => q[1] > RP.zf + 12));   // CHULDA_LONG_420: the ramp (an amah in three) ends at z 498 now - a gentle turn at its foot (the curve swung 8 amot off the ramp's side, into the air)   // SHILOACH_WEST_B2: from the southern ramp's foot south and south-west, down the valley, to the spring
      const streamTo = (yb) => { const SP = SHL.SP; if (SHL.kit) { SHL.kit.setBottom(yb); return; } if (!SP.st) return; const h = Math.max(0.05, SP.y - yb); SP.st.position.set(SP.x, yb + h / 2, SP.zT); SP.st.scale.y = h; };   // SHILOACH_KIT_B2: the kit's fall
      // SLICED_800: נבנה במנות, בזמן פנוי אחרי הטעינה (frag/sliced.js), ואינו מוצג עד שהעין מתקרבת או שההדגמה מתחילה (SG.visible, seen) - בדיוק כמו קודם; גבול המצלמה יורד
      // אל העמק רק אז. בנייה בבת אחת, כשהעין התקרבה, הקפיאה את החלון עד ארבע שניות: כל נקודה של הסלע שואלת את גובה הקרקע (DOWN_GRID_800, raycast-bounds.js)
      let seen = false; const seePool = () => { if (seen) return; buildPool(); seen = true; SG.visible = true; if (!(typeof SH.camLow === "number" && SH.camLow <= Y0 - 3)) SH.camLow = Y0 - 3; };   // SHILOACH_WEST_B2: the eye (and the walk mode) may go down into the valley, to the spring
      SG.visible = false;
      const buildPool = tm_sliced("shiloach", /*@slices*/ function* () {
        built = true;
        try { const D0 = buildDemo(); SHL.offF = measure(D0, ARM.fill, FILL_LEAN, 0); SHL.offP = measure(D0, ARM.pour, POUR_LEAN, TILT); } catch (e) { console.warn("[shiloach]", e && e.message); }
        // the spring's mouth (the user, 01:56, over the picture of the pouring: "הוא לא מוזג לתוך הספל למה" - and a flask held over a pool
        // that it could not reach would be the same fault): its height over the mouth of the flask held out under it - measured on the
        // priest's own figure (SHL.offF)
        const SP = SHL.SP, gy = groundY(SP.x, SP.z - 0.9, 20), offF = SHL.offF || { y: 1.2 };
        SP.gy = gy;
        SP.y = gy + Math.max(1.15, offF.y + 0.6);   // the opening. STREAM_702: הפתח גבוה מפי הצלוחית בשש עשיריות אמה, והזרם עובר בדיוק בפיה (meetY)
        SP.base = gy + 0.36;
        // SHILOACH_KIT_B2 (fix-b2, 22.11.2026 - the coordinator: "להוציא את כל בניית המעין... לקטע משותף, shared/frag/shiloach.js"): the
        // cliff, the small opening, the fall, the basin, the great pool, the green, the lights and the roar - one build for both houses
        // (tm_shiloach). Until now here: the pool's walls and water, a block of stone with a spout, a stone basin and a thin stream, a
        // hillside of rough rocks with a cave of churning water over the opening (SPRING_CAVE_B2), boulders, ferns and the rill
        SHL.kit = yield* tm_shiloachG(ctx2, { x: SP.x, z: SP.z, mouthY: SP.y, yaw: 0, ground: (x, z) => groundY(x, z, 20), parent: SG, seed: 5507, name: "shiloachSpring",
          basinY: SP.base, meetY: gy + offF.y, basinDz: 0.55, fallZ: SP.z - SP.zT, pool: null, lake: { dx: SHL.POOL[0] - SP.x, dz: SHL.POOL[1] - SP.z, rx: 3.2, rz: 2.3 },   // NATURAL_POOL_B2 (decision 122 b): the fall drops into a natural pool; the walled pool of before - gone
          lights: { torch: 46, moon: 20 }, sfx: (n, op) => { if (typeof SH.sfx === "function") SH.sfx(n, op); }, roar: { name: "water", dur: 4.5, gain: 3.2 } });
        SHL.kit.batchPlants();
        // WALK_SPRING_483 (as the First Temple's, the slot buildUI of its 70-ui.slots.js): walk mode from the place "מעיין השילוח" (its
        // view: 70-ui.slots.js, tg [-131, -51.5, 540], cam [-150, -26, 500] - the two must stay as they are there) started under the point
        // the view looks at, inside the cliff; now that the cliff is a wall for the walker (shared/frag/shiloach.js WALK_CITY_483) he began
        // shut among its spires. The view says where its walk starts (90-entry.js WALK_VIEW_472): before the natural pool, facing the fall
        try { (SH.flyPoints = SH.flyPoints || {}).shiloachSpring = { pos: [-150, -26, 500], target: [-131, -51.5, 540], walk: [SP.x + 2, SP.z - 8, Math.atan2(-1.5, 8.3)] }; } catch (_) {}
        Y0 = SHL.kit.pool ? SHL.kit.pool.y0 : gy;
        SP.base = SHL.kit.basinY;
        SHL.springLight = SHL.kit.lights.torch;
        streamTo(SP.base);
        { const KT = SHL.kit, cam = ctx2.camera, V3 = new Vector3(SP.x, SP.y, SP.z);
          if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => { if (!SHL.run && !(cam && cam.position.distanceTo(V3) < 70)) return; KT.tick(performance.now() / 1000); }); }
        // the path: a strip on the ground from the stairs' foot to the steps (sampled every 2 amot, 3.2 wide)
        const pts = [], pos = [], idx = [];
        for (let i = 0; i < PATH.length - 1; i++) { const a = PATH[i], b = PATH[i + 1], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2); for (let k = 0; k < n; k++) pts.push([lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n)]); }
        pts.push(PATH[PATH.length - 1]);
        pts.forEach((p, i) => {
          const q = pts[Math.min(pts.length - 1, i + 1)], r0 = pts[Math.max(0, i - 1)], dx = q[0] - r0[0], dz = q[1] - r0[1], L = Math.hypot(dx, dz) || 1, nx = -dz / L * 1.6, nz = dx / L * 1.6;
          for (const s of [-1, 1]) { const x = p[0] + s * nx, z = p[1] + s * nz; pos.push(x, groundY(x, z, 20) + 0.06, z); }
          if (i > 0) { const k = 2 * i; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); }
        });
        const pg = new BufferGeometry();
        pg.setAttribute("position", new Float32BufferAttribute(pos, 3));
        pg.setIndex(idx);
        pg.computeVertexNormals();
        const pm = new Mesh(pg, mPath);
        pm.receiveShadow = true; SH.shiloachPath = pm;   // IR_SHENI_702: כשבתי ירושלים מוצגים - השדרה המרוצפת במקומו
        SG.add(pm);
        SG.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
      }, { ctx: ctx2, hold: true, need: (t) => /השילוח|שערי חולדה|ירושלים — הבתים/.test(t) });
      // LAZY_SPRING_B2 (release, 22.11.2026 - check.sh: the Second Temple's loading slower): the spring, its pool and path, and the demonstration's
      // figures (measured for the arm's reach; 104 in the procession now) are built when the eye comes within 300 amot of the spring, or when
      // the demonstration starts - not on the first frame
      const nearSpring = () => { const c = ctx2.camera; if (!c) return false; const dx = c.position.x - SHL.SP.x, dz = c.position.z - SHL.SP.z; return dx * dx + dz * dz < 300 * 300; };
      if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => { if (!seen && fnc(SH.floorY) && nearSpring()) { try { seePool(); } catch (e) { console.warn("[shiloach]", e && e.message); seen = built = true; } } });
      (ctx2.labels = ctx2.labels || []).push({ text: "מעיין השילוח", x: SHL.POOL[0], y: -45, z: SHL.POOL[1], size: 4 });
      // ---- the demonstration's people: the priest of the water and two with trumpets (the kit's priest; his arms and feet move)
      const FIG = (() => {
        if (!K) return null;
        const FS = K.FS, sc = (q, s) => q.scale(s, s, s), W1 = (q) => K.white(q);
        const P = { sx: K.SH_X * FS, sy: K.SH_Y * FS, up: K.UP * FS, fo: K.FORE * FS };
        const upP = sc(K.sleeveUp(P.up / FS).clone(), FS);
        const foP = sc(K.sleeveFo(P.fo / FS).clone(), FS);
        const hand = { 1: sc(K.at(K.handRaw(1), 0, -(P.fo / FS + 0.045), 0), FS), "-1": sc(K.at(K.handRaw(-1), 0, -(P.fo / FS + 0.045), 0), FS) };
        // HAND_SDF_MERGE_B2 (the merge of fix-a, A2's note in FIX-COORD): the kit's hands in the wrist's frame (K.handWr - "rest", and "grip"
        // for the hand that holds), on a wrist joint; the grip's place - the closed hand's ring (K.handAt(side, "grip")) and its way
        // ("gripAx", from the little finger to the first); the material K.mHand (the hand's own vertex colours - never merged with others)
        const HW = K.handWr && K.handAt ? { rest: { 1: K.handWr(1, "rest"), "-1": K.handWr(-1, "rest") }, grip: { 1: K.handWr(1, "grip"), "-1": K.handWr(-1, "grip") },
          at: { 1: K.handAt(1, "grip"), "-1": K.handAt(-1, "grip") }, ax: { 1: K.handAt(1, "gripAx"), "-1": K.handAt(-1, "gripAx") } } : null;
        const foot = { 1: sc(K.footGeo(1).translate(-0.1, 0, 0), FS), "-1": sc(K.footGeo(-1).translate(0.1, 0, 0), FS) };
        const neck = sc(K.at(new CylinderGeometry(0.066, 0.072, 0.09, 12), 0, 1.925, 0), 1);
        return { P, upP, foP, hand, HW, foot, neck };
      })();
      const mHandB2 = () => K.mHand || K.mSkin;
      const mkPriest = (n) => {
        const FS = K.FS, g = new Group(), lean = new Group(), S = new Group();
        g.add(lean);
        S.scale.setScalar(FS);
        lean.add(S);
        const add = (par, geo, mat) => { const m = new Mesh(geo, mat); m.castShadow = true; m.userData.noPick = true; par.add(m); return m; };
        add(S, K.gRobeBody, K.mRobe);
        add(S, FIG.neck, K.mSkin);
        const sash = add(S, K.gSash, (SH.tamid && SH.tamid.belt === "white") ? K.mSashWhite : K.mSashDyed);
        const hg = K.headOn(S, K.HEAD_Y, K.mBeards[n % K.mBeards.length], n);
        hg.traverse((m) => { if (m.isMesh) m.userData.noPick = true; });
        add(S, K.gHat, K.mHat).position.y = K.HAT_Y;
        const arm = (side) => {
          const sh = new Group();
          sh.position.set(side * FIG.P.sx, FIG.P.sy, 0);
          lean.add(sh);
          add(sh, FIG.upP, K.mRobe);
          const el = new Group();
          el.position.y = -FIG.P.up;
          sh.add(el);
          add(el, FIG.foP, K.mRobe);
          const grip = new Group();
          el.add(grip);
          if (FIG.HW) {   // HAND_SDF_MERGE_B2
            const wr = new Group();
            wr.position.y = -FIG.P.fo;
            el.add(wr);
            const hand = add(wr, FIG.HW.rest[side], mHandB2());
            const G = FIG.HW.at[side];
            grip.position.set(G.x, -FIG.P.fo + G.y, G.z);
            return { sh, el, grip, wr, hand, side };
          }
          add(el, FIG.hand[side], mHandB2());
          grip.position.set(0, -(FIG.P.fo + 0.08), 0.03);
          return { sh, el, grip, side };
        };
        const L = arm(1), R = arm(-1);
        const fl = add(g, FIG.foot[1], K.mSkin), fr = add(g, FIG.foot[-1], K.mSkin);
        fl.position.x = 0.1 * FS;
        fr.position.x = -0.1 * FS;
        g.visible = false;
        return { g, lean, L, R, fl, fr, sash };
      };
      const setArm = (A2, v, side) => { A2.sh.rotation.set(v[0], 0, side * v[1]); A2.el.rotation.set(v[2], 0, 0); };
      // HAND_SDF_MERGE_B2: the hand that holds - closed round it (the "grip" pose); gripAlign - the wrist turns so the ring's way is the held
      // thing's axis (its up, by the quaternion qt in the world), and the grip goes with the ring (the flask's neck in the closed hand)
      const holdB2 = (A2) => { if (A2.hand && FIG.HW) A2.hand.geometry = FIG.HW.grip[A2.side]; };
      const _gq = new Quaternion(), _gv = new Vector3();
      const gripAlign = (A2, qt) => {
        if (!A2.wr || !FIG.HW) return;
        A2.el.updateWorldMatrix(true, false);
        A2.el.getWorldQuaternion(_gq).invert();
        _gv.set(0, 1, 0).applyQuaternion(qt).applyQuaternion(_gq);
        A2.wr.quaternion.setFromUnitVectors(FIG.HW.ax[A2.side], _gv);
        A2.grip.position.copy(FIG.HW.at[A2.side]).applyQuaternion(A2.wr.quaternion);
        A2.grip.position.y -= FIG.P.fo;
        A2.grip.updateMatrixWorld(true);
      };
      const ARM = { rest: [0.05, 0.08, -0.15], carry: [-0.25, 0.1, -0.85], fill: [-1.05, 0.12, -0.35], pour: [-1.2, 0.1, -0.55], tR: [-1.42, 0.05, -0.2], tL: [-1.28, -0.06, -0.38] };
      // ---- TRUMPET_HANDS_N11 (the user: "בהדגמות כהנים עם חצוצרות - הכהנים לא אוחזים את החצוצרה בידיים"): the trumpet is in BOTH hands in
      // every frame - the right by the mouthpiece, the left along the tube - whether he blows (at the mouth), walks or stands (before the
      // chest, its bell up and forward). `up` 0..1 - from the carrying pose to the mouth. The trumpet is placed in the figure's lean frame
      // (f.tr), and each arm is solved to it (the shoulder's two turns and the elbow's, damped Gauss-Newton on the hand's ring); the
      // wrist then turns the ring to the tube's way (gripAlign) and the arm is solved again. The poses and the places on the tube - model choices
      const TRUH = (() => {
        const eul = new Euler(), qS = new Quaternion(), qE = new Quaternion(), vq = new Vector3(), vp = new Vector3(), vt = new Vector3(), qW = new Quaternion();
        const P0 = new Vector3(), P1 = new Vector3(), P2 = new Vector3(), P3 = new Vector3();
        // the hand ring's place in the lean frame, for the arm's angles a (shoulder x), b (its turn out), c (elbow x)
        const fk = (A2, a, b, c, out) => {
          eul.set(a, 0, A2.side * b, "XYZ"); qS.setFromEuler(eul);
          eul.set(c, 0, 0, "XYZ"); qE.setFromEuler(eul);
          out.copy(A2.grip.position).applyQuaternion(qE).add(vq.set(0, -FIG.P.up, 0)).applyQuaternion(qS).add(vp.set(A2.side * FIG.P.sx, FIG.P.sy, 0));
          return out;
        };
        const solve = (A2, T, iters) => {
          let [a, b, c] = A2.ik || [-1.2, 0.05, -0.8];
          for (let it = 0; it < iters; it++) {
            fk(A2, a, b, c, P0);
            const r0 = vt.copy(T).sub(P0);
            if (r0.lengthSq() < 1e-8) break;
            const e = 1e-3, J = [];
            fk(A2, a + e, b, c, P1); J.push(P1.clone().sub(P0).multiplyScalar(1 / e));
            fk(A2, a, b + e, c, P2); J.push(P2.clone().sub(P0).multiplyScalar(1 / e));
            fk(A2, a, b, c + e, P3); J.push(P3.clone().sub(P0).multiplyScalar(1 / e));
            // damped least squares: d = J^T (J J^T + l I)^-1 r
            const l = 0.02, M = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], rr = [r0.x, r0.y, r0.z], g = (v, i) => (i === 0 ? v.x : i === 1 ? v.y : v.z);
            for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { let q = i === j ? l : 0; for (let k = 0; k < 3; k++) q += g(J[k], i) * g(J[k], j); M[i][j] = q; }
            const det = M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
            if (Math.abs(det) < 1e-12) break;
            const inv = (i, j) => { const i1 = (i + 1) % 3, i2 = (i + 2) % 3, j1 = (j + 1) % 3, j2 = (j + 2) % 3; return (M[j1][i1] * M[j2][i2] - M[j1][i2] * M[j2][i1]) / det; };
            const y = [0, 1, 2].map((i) => inv(i, 0) * rr[0] + inv(i, 1) * rr[1] + inv(i, 2) * rr[2]);
            a += J[0].x * y[0] + J[0].y * y[1] + J[0].z * y[2];
            b += J[1].x * y[0] + J[1].y * y[1] + J[1].z * y[2];
            c += J[2].x * y[0] + J[2].y * y[1] + J[2].z * y[2];
            a = Math.max(-2.9, Math.min(1.0, a)); b = Math.max(-1.1, Math.min(1.2, b)); c = Math.max(-2.75, Math.min(0.05, c));
          }
          A2.ik = [a, b, c];
          setArm(A2, [a, b, c], A2.side);
          return fk(A2, a, b, c, P0).distanceTo(T);
        };
        const SR = 0.16, SL = 0.56;   // where on the tube (from the mouthpiece) the right and the left hand hold it
        // the whole hold; returns the larger miss of the two hands (in amot)
        const hold = (f, up) => {
          const tr = f.tr, k = Math.max(0, Math.min(1, up));
          const my = K.HEAD_Y * K.FS - 0.17;
          tr.position.set(0, FIG.P.sy - 0.5 + (my - (FIG.P.sy - 0.5)) * k, 0.3 + (0.14 - 0.3) * k);
          tr.rotation.set(0.85 + (1.25 - 0.85) * k, 0, 0);
          tr.visible = true;
          tr.updateMatrix();
          let miss = 0;
          for (const [A2, s] of [[f.R, SR], [f.L, SL]]) {
            P0.set(0, s, 0).applyMatrix4(tr.matrix);
            const T = P0.clone();
            holdB2(A2);
            miss = Math.max(miss, solve(A2, T, 6));
            // the wrist turns the ring along the tube, then the arm is solved again to the ring's new place
            f.g.updateWorldMatrix(true, false);
            f.lean.updateWorldMatrix(true, false);
            A2.sh.updateMatrixWorld(true);
            tr.updateWorldMatrix(true, false);
            tr.getWorldQuaternion(qW);
            gripAlign(A2, qW);
            miss = Math.max(miss, solve(A2, T, 4));
            A2.sh.updateMatrixWorld(true);
          }
          return miss;
        };
        return { hold };
      })();
      // ---- SHILOACH_CHALAMISH_B2: the rest of the people, as Chalamish draws them (pp. 10-14, 27-28) - no women (the user), boys among
      // the men; the stories (the Sadducees, the frogs) left out. Built once, with the demonstration
      const buildExtra = (D2, gold, jugGeo) => {
        const DG = D2.DG, PP = tm_people(ctx2);
        const ROBES = [0x6b5a3e, 0x4a4f5a, 0x5c4a3a, 0x3e4a5e, 0x7a6a50, 0x5a3e4a, 0x3e5a4a];
        // the priest of the wine: with the water's priest up the ramp, to the eastern bowl ("מערבי של מים ומזרחי של יין")
        const w = mkPriest(8); DG.add(w.g);
        const wjug = new Mesh(jugGeo(), gold); wjug.castShadow = true; wjug.userData.noPick = true; wjug.position.set(0, -0.2, 0.02); w.R.grip.add(wjug); holdB2(w.R);   // HAND_SDF_MERGE_B2
        const wwine = new Mesh(new CylinderGeometry(0.035, 0.05, 1, 8, 1, true), new MeshStandardMaterial({ color: 0x8a1626, transparent: true, opacity: 0.85, roughness: 0.15 }));
        wwine.visible = false; DG.add(wwine);
        // the deputy on the horn, the sudar in his hand (Tamid 7:3; "וסודרין - הם דגלים", the Rambam's commentary) - the flag of the morning's
        // service when that module gives it (SH.makeSudar, 55-tamid.js), else the same here
        const sg = mkPriest(10); DG.add(sg.g);
        const mkSud = () => {
          const g = new Group(), W0 = 0.62, L0 = 1.0, geo = new PlaneGeometry(W0, L0, 6, 10);
          geo.translate(-W0 / 2, -L0 / 2, 0);
          const pos = geo.attributes.position, base = Float32Array.from(pos.array);
          const m = new Mesh(geo, new MeshStandardMaterial({ color: 0x17171c, roughness: 0.9, side: DoubleSide })); m.castShadow = true; g.add(m);
          g.userData.tick = (t, k) => { for (let i = 0; i < pos.count; i++) { const x = base[i * 3], y = base[i * 3 + 1], d = Math.hypot(x, y) / L0; pos.array[i * 3 + 2] = (0.03 + 0.16 * k) * d * Math.sin(6.5 * d - (3 + 7 * k) * t) + 0.05 * k * d * d * Math.sin(2.1 * t); pos.array[i * 3] = x * (1 - 0.12 * k * d * (0.5 + 0.5 * Math.sin(4 * t + 3 * d))); } pos.needsUpdate = true; geo.computeVertexNormals(); };
          g.userData.tick(0, 0); return g;
        };
        const sud = fnc(SH.makeSudar) ? SH.makeSudar() : mkSud();
        sud.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
        sg.R.grip.add(sud);
        holdB2(sg.R);   // HAND_SDF_MERGE_B2: the sudar's corner in the closed hand
        // the streams down the bowls' holes to the shitin (Chalamish p. 27: "היין והמים זורמים... ויורדים דרך נקב אל השיתין"), seen through
        // the corner drawn as glass (sfalimSee) while they pour
        const shit = new Group(); DG.add(shit); shit.visible = false;
        for (const [bx, col] of [[43.05, 0x8fc3ec], [43.95, 0x8a1626]]) {
          const st = new Mesh(new CylinderGeometry(0.02, 0.026, LV.KOH + 9 - (LV.KOH - 6), 6, 1, true), new MeshStandardMaterial({ color: col, transparent: true, opacity: 0.9, roughness: 0.15, depthTest: false }));
          st.renderOrder = 6; st.userData.bx = bx; shit.add(st);
        }
        // the men and boys who watch in the women's court (p. 11), on both sides of the way
        const watch = new Group(); DG.add(watch); watch.visible = false;
        let q = 1122;
        const rr = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
        const men = [], boys = [];
        for (let x = 110; x < 206; x += 7 + rr() * 3) for (const sd of [-1, 1]) {
          const z = sd * (6.2 + rr() * 6), list = rr() < 0.3 ? boys : men, px = x + (rr() - 0.5) * 2;
          // LESSER_FULL_603: מי שמקומו בתוך לשכת הסנהדרין שעל פתח העזרה (x 119.2..147.9, z ‎-23.2..-3.85, ואמה סביבה) עומד מדרום, מאחורי
          // השורה הדרומית. גם לפני שהלשכה גדלה עמדו שם צופים בתוכה (מאז 5.0.3)
          if (px > 118.2 && px < 148.9 && z > -24.2 && z < -2.85) list.push([px, 6.5 - z, Math.PI]);
          else list.push([px, z, sd > 0 ? Math.PI : 0]);
        }
        const yEn = groundY(150, 8, 10);
        PP.crowd(watch, men, { y: isFinite(yEn) ? yEn : LV.EZN, s: 1.4, pose: "stand", kind: "worker", robe: ROBES[1], tone: (i) => i % 4, name: "shiloachWatcher" });
        PP.crowd(watch, boys, { y: isFinite(yEn) ? yEn : LV.EZN, s: 1.0, pose: "stand", kind: "worker", robe: ROBES[4], tone: (i) => (i + 1) % 4, name: "shiloachBoy" });
        // the procession with torches (pp. 12, 14): men and boys behind the priest, from the gate of Chulda to the spring and back
        const torchM = new MeshStandardMaterial({ color: 0x5b3a1e, roughness: 0.8 });
        const flameM = new MeshStandardMaterial({ color: 0xffb13a, emissive: 0xff7a10, emissiveIntensity: 2.2, transparent: true, opacity: 0.92 });
        const stickG = new CylinderGeometry(0.025, 0.035, 1.1, 6).translate(0, 0.55, 0), flameG = new ConeGeometry(0.11, 0.36, 8).translate(0, 0.18, 0);
        // (the coordinator, after the pictures: "תהלוכה גדולה וצפופה... בבגדים צבעוניים, הרבה לפידים דולקים, והכהן עם כד הזהב באמצע") -
        // 36: a third ahead of him and the rest after him, in four files beside him; boys and two small children; a torch for every one
        // but the children, a glow round each flame and a light in six of them (more lights would slow the drawing). Colours - model choices
        // ROUTE_CROWD_B2 (the coordinator, 22.11.2026: "תהלוכת השילוח — מאה איש לפחות, והמון לאורך הדרך"): 104 - thirty ahead of him, the rest
        // after him, denser; five small children; still six lights
        const COL = [0x55683f, 0x5f4a68, 0x48607f, 0xb0904a, 0x8e4a3c, 0x4a7570, 0xa06a40, 0x70703f, 0x7c4a5e, 0x46547c, 0x96583a, 0x52706a];   // DYES_702 (29.12.2026): אותם צבעים, בגוני צמר ופשתן צבועים (פואה, איסטיס, רכפה, קליפות אגוז) - עד כאן צבעים בוהקים
        const glowTex = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 64; const c2 = cv.getContext("2d"); const gr = c2.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, "rgba(255,190,90,0.85)"); gr.addColorStop(0.4, "rgba(255,140,40,0.35)"); gr.addColorStop(1, "rgba(255,120,20,0)"); c2.fillStyle = gr; c2.fillRect(0, 0, 64, 64); return new CanvasTexture(cv); })();
        const glowM = new SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: AdditiveBlending, opacity: 0.4 });   // TORCH_GLARE_702: מאה זהרים זה על זה היו לבן מלא
        const fol = [], LANES = [-2.0, -0.9, 0.9, 2.0];
        const KIDS = [17, 29, 53, 71, 88], LIT = [2, 20, 38, 56, 74, 92];
        for (let i = 0; i < 104; i++) {
          const G = new Group(); G.visible = false; DG.add(G);
          const kid = KIDS.includes(i), boy = !kid && i % 5 === 3;
          PP.crowd(G, [[0, 0, 0]], { y: 0, s: kid ? 0.8 : boy ? 1.05 : 1.4, pose: "stand", kind: kid || boy ? "student" : "worker", robe: COL[(i * 5) % COL.length], tone: () => i % 4, exact: true, armsDown: kid, name: "shiloachProcession" });
          let fl = null;
          if (!kid) {
            // TORCH_IN_HAND_603 (יוני, 15.12.2026: ״המלווים ההולכים עם הלפידים אינם מחזיקים אותם אלא הלפידים באוויר״): הלפיד בתוך כף היד הימנית
            // של הדמות (תנוחת "stand": כף ימין לפני החזה, ביחידות הדמות כ־[-0.085, 1.45, 0.33], כפול קנה הדמות). T0 הוא נקודת האחיזה:
            // המקל יורד ממנה 0.35 ועולה 0.75, נוטה מעט קדימה והחוצה לימין, כדי שהאש לא תהיה מול הפנים
            const sc = boy ? 1.05 : 1.4, T0 = new Group(); T0.position.set(-0.085 * sc, 1.45 * sc, 0.33 * sc); T0.rotation.set(0.15, 0, 0.28); G.add(T0);
            { const st = new Mesh(stickG, torchM); st.position.y = -0.35; T0.add(st); }
            // TORCHES_LIVE_N3 (the user: "כל הלפידים צריכים להיות באש חיה כמו במזבח"): the altar's live fire on the stick's head; the glow and the light stay on a marker at its foot
            fl = new Group(); fl.position.y = 1.1 - 0.35; T0.add(fl);   // TORCH_IN_HAND_603: ראש המקל
            if (typeof SH.liveFlame === "function") torchBody(SH.liveFlame(fl, 0, -0.05, 0, 0.17, 0.62, 0.95)); else fl.add(new Mesh(flameG, flameM));   // TORCH_GLARE_702
            const gl = new Sprite(glowM); gl.scale.set(1.45, 1.45, 1); gl.position.y = 0.2; gl.userData.noPick = true; fl.add(gl);
            if (LIT.includes(i)) { const lt = new PointLight(0xffa040, 5, 45, 0.7);   /* SHILOACH_ROUTE_G: brighter (the user: "יותר תאורה"); TORCH_GLARE_702: אותו אור על הדרך (ורחוק יותר), ובלי סינוור אמה מן האבוקה (עד כאן 42, 30, 1.5) */ lt.position.y = 0.25; fl.add(lt); }
          }
          const lead = i < 30, k = lead ? i : i - 30;
          // (dense: each keeps a distance in amot from him along the way - the walk is hurried, so a lag in seconds would spread them)
          fol.push({ G, fl, lag: i * 0.37, d: lead ? -(1.2 + k * 0.34) : 1.0 + k * 0.36, side: LANES[i % 4] + (((i * 7) % 5) - 2) * 0.08, rank: lead ? k * 0.34 : 0 });
        }
        // a Levite with a lyre at the spring (p. 12: "ושרים כהללים כל מעיני בך")
        const lev = new Group(); DG.add(lev); lev.visible = false;
        // LEVI_HANDS_702 (מעבר על כל ההדגמות, 29.12.2026): הכינור בידיו - השמאלית בזרוע הכינור, והימנית על המיתרים (עד כאן צף לפני החזה, והידיים בתנוחת עמידה). LEVI_LYRE_503 (יוני, 13.12.2026, על בית
        // ראשון: ״אין לו כינור וגם אינו נראה כלוי״): הכינור גדול מעט מן הרגיל, שייראה
        const musOf = (g, pts, y, kind, tone, name, k) => {
          const cr = PP.crowd(g, pts, { y, s: 1.4, pose: "stand", kind: "levi", robe: 0xe9e3d3, tone, exact: true, arms: false, name }), cw = cr && cr.userData ? cr.userData.crowd : null;
          musOf.kit = musOf.kit || tm_musicKit(ctx2, new MeshStandardMaterial({ color: 0x8a5a2b, roughness: 0.6 }), tm_silver());
          return musOf.kit.set(g, pts.map((p, i) => ({ x: p[0], y, z: p[1], yaw: p[2], kind, cw, ci: i, skin: tone(i), k })), 0xe9e3d3);
        };
        const levMus = musOf(lev, [[0, 0, 0]], 0, "lyre", () => 2, "shiloachLevite", 1.35);
        // the Levites on the duchan with the song of the day, flutes among them (Arachin 2:3, 84:9: "ובשנים עשר יום בשנה החליל מכה לפני המזבח... ובשמונת ימי
        // החג, ולא היה מכה באבוב של נחשת אלא באבוב של קנה"; Tamid 7:3 "ודברו הלוים בשיר"); their places as the morning's singers', south of the middle
        const duch = new Group(); DG.add(duch); duch.visible = false;
        const LZ = [3.6, 6.0, 8.4, 10.8, 13.2, 15.6, 18.0], flutes = [1, 3, 5];   // CHAMBERS_EAST_N2: z 20.4 (the eighth) stood where the chavitin makers' chamber is now (z 19.5..28.5)
        const yD = groundY(86.3, 6, 20);
        PP.crowd(duch, LZ.filter((_, i) => !flutes.includes(i)).map((z) => [86.3, z, -Math.PI / 2]), { y: isFinite(yD) ? yD : 15.5, s: 1.4, pose: "stand", kind: "levi", robe: 0xe9e3d3, tone: (i) => i % 4, name: "shiloachDuchan" });
        // LEVI_HANDS_702: החליל בידי המחללים, מפיהם (עד כאן בגובה המותניים, במידות הדמות הישנה, ואיש אינו נוגע בו)
        const flMus = musOf(duch, flutes.map((i) => [86.3, LZ[i], -Math.PI / 2]), isFinite(yD) ? yD : 15.5, "flute", (i) => 1 + i, "shiloachFlute");
        // LIB_TAGS_501 (המשתמש: "תוסיף מעליהם שלט... מנסך היין ומנסך המים"): שלט מעל כל אחד משני הכהנים, כשלטי הביכורים
        const libTag = (text) => {
          const cv = document.createElement("canvas"), c = cv.getContext("2d"), fs = 46, font = "600 " + fs + "px 'Segoe UI', Arial, sans-serif";
          c.font = font; const tw = Math.ceil(c.measureText(text).width) + 36; cv.width = tw; cv.height = fs + 26; c.font = font;
          const r = 14, h = cv.height;
          c.fillStyle = "rgba(42,32,22,0.84)";
          c.beginPath(); c.moveTo(r, 0); c.lineTo(tw - r, 0); c.quadraticCurveTo(tw, 0, tw, r); c.lineTo(tw, h - r); c.quadraticCurveTo(tw, h, tw - r, h); c.lineTo(r, h); c.quadraticCurveTo(0, h, 0, h - r); c.lineTo(0, r); c.quadraticCurveTo(0, 0, r, 0); c.fill();
          c.fillStyle = "#ffe7a8"; c.textAlign = "center"; c.textBaseline = "middle"; c.direction = "rtl"; c.fillText(text, tw / 2, h / 2 + 2);
          const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace;
          const sp = new Sprite(new SpriteMaterial({ map: tx, depthTest: false, transparent: true })); sp.renderOrder = 45; sp.center.set(0.5, 0); sp.scale.set(0.55 * tw / h, 0.55, 1); sp.visible = false; sp.userData.noPick = true;
          DG.add(sp);
          return sp;
        };
        const tagWater = libTag("מנסך המים"), tagWine = libTag("מנסך היין");
        Object.assign(D2, { w, wjug, wwine, sg, sud, shit, watch, fol, lev, duch, levMus, flMus, tagWater, tagWine });
      };
      const buildDemo = () => {
        if (SHL.D) return SHL.D;
        const DG = new Group();
        DG.name = "shiloachDemo";
        DG.userData.noFire = true;   // TORCH_GLARE_702
        DG.visible = false;
        ctx2.root.add(DG);
        const p = mkPriest(2), t1 = mkPriest(4), t2 = mkPriest(6);
        // SHILOACH_ROUTE_G: two more on the table of the fats (t3, t4) and two at the Water Gate (t5, t6) - each pair at its own place from the start
        const t3 = mkPriest(12), t4 = mkPriest(14), t5 = mkPriest(16), t6 = mkPriest(18);
        for (const f of [p, t1, t2, t3, t4, t5, t6]) DG.add(f.g);
        // the golden flask (its form - a model choice), in his right hand
        const gold = tm_vgold(ctx2.M && ctx2.M.gold);   // SILVER_SEEN_702: כלי של זהב, כזהב שבשאר ההדגמות
        const jugGeo = () => tm_goldFlaskG();   // SHILOACH_CHALAMISH_B2: a golden jug, with a handle and a lip, as Chalamish draws it (pp. 12-14); FLASK_702
        const flask = new Mesh(jugGeo(), gold);
        flask.castShadow = true;
        flask.userData.noPick = true;
        flask.position.set(0, -0.2, 0.02);
        p.R.grip.add(flask);
        holdB2(p.R);   // HAND_SDF_MERGE_B2
        const fwater = new Mesh(new CylinderGeometry(0.035, 0.05, 1, 8, 1, true), tm_water(new MeshStandardMaterial({ color: 0x7fc0f0, transparent: true, opacity: 0.8, roughness: 0.1 }), { mode: "fall", scale: 0.3 }));   // WATER_420
        fwater.visible = false;
        DG.add(fwater);
        // the silver trumpets (Numbers 10:2), one for each of the two, from his mouth forward and up
        const silver = tm_silver({ side: DoubleSide });   // SILVER_SEEN_702
        for (const f of [t1, t2, t3, t4, t5, t6]) {
          const tr = new Group();
          // TRUMPET_REAL_441 (the user 25.11.2026: "החצוצרות לא חצוצרות"): a trumpet as the silver trumpets were drawn (the Arch of Titus;
          // Numbers 10:2 "מקשה תעשה אותם"): a long straight thin tube, the mouthpiece's small cup at the lips, two knobs along it, and a bell
          // flaring out at its end - one hollow piece (a lathe). Until now a rod and a wide funnel (it read as a ladle or a mace). Its
          // proportions - model choices
          tr.add(new Mesh(tm_trumpetG(1.5), silver));
          tr.position.set(0, K.HEAD_Y * K.FS - 0.17, 0.14);
          tr.rotation.x = 1.25;
          tr.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.userData.noPick = true; } });
          f.lean.add(tr);
          f.tr = tr;   // TRUMPET_HANDS_N11
        }
        SHL.D = { DG, p, t1, t2, t3, t4, t5, t6, flask, fwater, gold, ys: new Map() };
        try { buildExtra(SHL.D, gold, jugGeo); } catch (e) { console.warn("[shiloach extra]", e && e.message); }
        return SHL.D;
      };
      // ---- the ways (each [x, z] in the world; the floor under them read once, from a height near it)
      const AW = (x, lz) => { const q = fnc(SH.yoseMap) ? SH.yoseMap(x, lz) : [x, lz]; return [q[0], q[1] + altDz()]; };   // in the altar's frame (the opinions table moves it)   // YOSE_ALTAR_701: ובמזבח הראשון של רבי יוסי - במקומו שם (עד כאן עלו שם לצד הכבש, ונפלו; והמים נשפכו ליד הספל)
      const yAt = (D2, x, z, near) => { const k = Math.round(x * 4) + "," + Math.round(z * 4) + "," + Math.round(near); let y = D2.ys.get(k); if (y === undefined) { y = groundY(x, z, near + 2.6); D2.ys.set(k, y); } return y; };
      const plen = (pts) => { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; };
      const along = (pts, u) => {   // the point at fraction u of the way, and the way's heading there
        const L = plen(pts) * clamp(u, 0, 1);
        let acc = 0;
        for (let i = 1; i < pts.length; i++) {
          const a = pts[i - 1], b = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
          if (acc + l >= L || i === pts.length - 1) { const f = l > 0 ? clamp((L - acc) / l, 0, 1) : 0; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), Math.atan2(b[0] - a[0], b[1] - a[1])]; }
          acc += l;
        }
        return [pts[0][0], pts[0][1], 0];
      };
      // the beats (demo seconds; the walk engine runs them at ctx2.shared.demoSlow)
      // SHILOACH_WAY_B2 (fix-b2, 22.11.2026 - the user's decision 53): out by the EAST - from the court through the Nikanor gate, down the
      // fifteen steps, across the women's court and out by its eastern gate - then (unseen) across the mount to the gate of Chulda and down
      // its stairs ("הכבש הדרומי של הר הבית"), as Chalamish draws it; back up the same stairs to the Water Gate. 5 seconds more (out1).
      // SHILOACH_CHALAMISH_B2 (the user, 22.11.2026: "את הדגמת השילוח תעשה בדיוק כמו בחלמיש", without its stories; Chalamish pp. 10-14,
      // 27-28): the opening - two priests blow at the Nikanor gate (walk0), go down and walk to the eastern gate blowing (out1), turn west
      // there (decl1) - Sukkah 5:4; then (unseen) to the gate of Chulda, torches, down the southern stairs.
      // SHILOACH_SHUSHAN_B2 (the user's decision 104, 22.11.2026 09:00: "הופכים פניהם בשער עזרת נשים, ויוצאים בשער שושן, כבחלמיש (עמ' 10)"):
      // from the turn at the women's court's gate (decl1) across the mount, out by the Shushan gate (shu1); then, unseen, to the southern
      // ramp, down it (gate1 - stairs1). Back up the same ramp (backR - back1) to the Water Gate.
      // SHILOACH_PARAH_B2 (the user's decision 109, 22.11.2026: "ג" - out by the Shushan gate, along the ramp of the Parah (20-mount.js),
      // and from its end south to the southern ramp - all of it seen): shu1 - the Shushan gate; par1 - the Parah ramp's end on the Mount of
      // Olives; stairs1 - the foot of the southern ramp (CHULDA_RAMPS_B2), whence the path to the Shiloach. The walk outside is hurried.
      // SHILOACH_CHULDA_B2 (the user's decision 180 a: "הדרך אל השילוח יוצאת בשערי חולדה שבדרום, ויורדת משם אל המעיין שבדרום־מערב — לא בשער שושן
      // ולא בכבש הפרה"): shu1 - now at the western gate of Chulda (from the turn at the women's court's gate, across the mount); par1 - half way
      // down its ramp; stairs1 - the ramp's foot, whence the path south and south-west to the spring. (Until then: the Shushan gate, the Parah ramp)
      let T = {};   // SHILOACH_ROUTE_G: the timeline's moments, made at the start (mkTimeline, below)
      const FILL_LEAN = 0.1, POUR_LEAN = 0.08, TILT = 1.62;
      const QG = new Quaternion(), QT = new Quaternion(), AX = new Vector3(), NECK = new Vector3(0, -0.26, 0), MOUTH = new Vector3(0, 0.3, 0), V1 = new Vector3();
      const setFlask = (D2, tilt, yaw) => {
        const f = D2.flask;
        D2.p.g.updateMatrixWorld(true);
        QT.setFromAxisAngle(AX.set(Math.cos(yaw), 0, -Math.sin(yaw)), tilt);
        gripAlign(D2.p.R, QT);   // HAND_SDF_MERGE_B2
        D2.p.R.grip.getWorldQuaternion(QG).invert();
        f.quaternion.copy(QG).multiply(QT);
        f.position.copy(NECK).applyQuaternion(QT).applyQuaternion(QG);
        f.updateMatrixWorld(true);
      };
      const mouthW = (D2, out) => D2.flask.localToWorld(out.copy(MOUTH));
      const measure = (D2, arm, lean, tilt) => {   // the flask's mouth from his feet, his face to +z
        const p = D2.p;
        p.g.position.set(0, 0, 0);
        p.g.rotation.y = 0;
        p.lean.position.set(0, 0, 0);
        p.lean.rotation.x = lean;
        setArm(p.R, arm, -1);
        setFlask(D2, tilt, 0);
        const m = mouthW(D2, new Vector3()), o = p.g.getWorldPosition(new Vector3());
        return { x: m.x - o.x, y: m.y - o.y, z: m.z - o.z };
      };
      // the ways (each [x, z] in the world; the floor under them read once, from a height near it). The Water Gate's landing (y 13.5,
      // x -24..-12) has its stair down to the east (to y 0 at x 2) and the soreg its opening before the gate (x -19..-17, z 80)
      const BOWL = () => AW(43.05, 9.4);   // the western bowl, of the water
      const bowlY = () => { const B = BOWL(), k = Math.round(B[1] * 10); if (SHL.byK !== k) { SHL.byK = k; SHL.by = groundY(B[0], B[1], 40); } return SHL.by; };
      const standF = () => { const SP = SHL.SP, o = SHL.offF || { x: 0, z: 0.9 }; if (SHL.kit && SHL.kit.standFor) { const q = SHL.kit.standFor(o); return [q.x, q.z]; } return [SP.x - o.x, SP.zT - o.z]; };   // NATURAL_POOL_B2: on the bank beside the fall   // the flask's mouth under the spout
      const standP = () => { const B = BOWL(), o = SHL.offP || { x: 0, z: 0.9 }; return [B[0] - o.x, B[1] - o.z]; };   // the flask's mouth over the bowl
      // ===== SHILOACH_ROUTE_G (fix-g, 23.11.2026 - the user, over the draft: "עד היציאה להר הבית יש קפיצות מוזרות ולא דרך רציפה"; "גם בדרך
      // הכל בקפיצות ולא בצעידה — צריך ליצור דרך אחת שלמה"; "יותר תאורה"; "המבט מן השער קרוב יותר"): ONE WHOLE WAY. Until now the walk was
      // pieces of broken lines, each in its own seconds (across the mount some 58 amot a second while the legs stepped as at a walk), two of
      // them unseen (the priest gone, the eye flying over the walls), the eye by keys of its own, and the procession only outside. Now three
      // legs, each one smooth curve (a centripetal Catmull-Rom through its points, sampled every quarter amah by its length):
      //   OUT  - from Israel's court by the Nikanor gate, down the fifteen steps, across the women's court and out by its eastern gate and its
      //          steps, through the soreg's opening, round its south-eastern corner, across the mount to the royal stoa's aisle between the
      //          columns, through the western gate of Chulda (its gold leaves open), down its ramp and along the path to the spring's bank;
      //   BACK - the same way back (its first part is the out way itself, reversed) up the ramp and in by the gate, then north across the
      //          mount to the soreg's opening before the Water Gate, along the chel and up the stair to the landing;
      //   IN   - through the Water Gate into the court, north of the chambers and the laver, up the ramp, to the left, to the western bowl.
      // The legs meet where he stands (the filling, the Water Gate); on a leg one pace by its length (WALK_V amot a demonstration second),
      // easing in and out at each stop (the trumpeters' turn, the filling, the Water Gate, the bowl) - PACE_G below. Everyone walks on these curves:
      // the two with trumpets ahead of him to the eastern gate; the procession (104) waits beyond the soreg in its order, takes him into its
      // middle and goes with him, stops before the spring and turns about where it stands, comes back with him and stops before the soreg; the
      // eye goes ahead of him on the same curve looking back at him, and comes to a still view at each station by a soft blend. The floor:
      // under him read along each leg once (on stairs the body goes up evenly and each foot stands on its own tread), outside - the mount's
      // floor (0), the ramp's slope, the valley's ground (the terrain's own triangles). The pace, the eye's distances - model choices.
      // PACE_G (the coordinator, after the draft: 13 amot a second is four times a man's walk - "בצעידה"): a man's pace (V_WALK - 3 amot a
      // second on the screen, at demoSlow) where it matters - the gates, the spring, the filling, the Water Gate, the court - and between them, on
      // the long stretches, a soft speeding-up (to V_FAST at most) while the eye rises for a view from the air, so that the speed reads as time
      // shortened and not as a run; then a soft slowing down. Acceleration A_MAX at most (no jump in speed); the step's cadence is a walk's
      // (the legs no faster than at V_CAD - from the air they are not seen)
      const V_WALK = 4.5, V_FAST = 27, A_MAX = 5, V_CAD = 6.5, STRIDE = 2.6, STEP = 0.25, SIM_DT = 1 / 120;
      const WALK_V = V_WALK;   // (the step's amplitude is measured against a walk)
      const crPt = (P0, P1, P2, P3, u) => {   // centripetal Catmull-Rom (alpha 0.5) between P1 and P2
        const d = (A, B) => Math.max(1e-4, Math.sqrt(Math.hypot(B[0] - A[0], B[1] - A[1])));
        const t1 = d(P0, P1), t2 = t1 + d(P1, P2), t3 = t2 + d(P2, P3), t = t1 + u * (t2 - t1);
        const L = (A, B, ta, tb) => [((tb - t) * A[0] + (t - ta) * B[0]) / (tb - ta), ((tb - t) * A[1] + (t - ta) * B[1]) / (tb - ta)];
        const A1 = L(P0, P1, 0, t1), A2 = L(P1, P2, t1, t2), A3 = L(P2, P3, t2, t3), B1 = L(A1, A2, 0, t2), B2 = L(A2, A3, t1, t3);
        return L(B1, B2, t1, t2);
      };
      const denseOf = (P) => {   // the curve through P, every ~1/20 amah (its ends reflected)
        const n = P.length, out = [P[0]];
        for (let i = 0; i < n - 1; i++) {
          const P0 = i ? P[i - 1] : [2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1]];
          const P3 = i + 2 < n ? P[i + 2] : [2 * P[n - 1][0] - P[n - 2][0], 2 * P[n - 1][1] - P[n - 2][1]];
          const K = Math.max(4, Math.ceil(Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]) / 0.05));
          for (let k = 1; k <= K; k++) out.push(k === K ? P[i + 1] : crPt(P0, P[i], P[i + 1], P3, k / K));
        }
        return out;
      };
      const angTo = (a, b, f) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a + d * f; };
      // ---- the floor: the terrain's own triangles (the ground mesh of 20-mount.js, read from its vertices), the ramp's slope, the mount's
      // floor, and rays on the solids near the courts and the gate of Chulda (read once a quarter amah along a leg, and under each foot)
      const TER = { p: null };
      const terrainY = (x, z) => {
        if (TER.p === null) {
          TER.p = false;
          ctx2.root.traverse((o) => { const q = o.isMesh && o.geometry && o.geometry.parameters; if (q && q.width === 5200 && q.widthSegments === 220 && !TER.p) { TER.p = o.geometry.attributes.position.array; TER.n = 220; } });
          if (TER.p) { const P = TER.p; TER.X0 = P[0]; TER.Z0 = P[2]; TER.cx = P[3] - P[0]; TER.cz = P[(TER.n + 1) * 3 + 2] - P[2]; }
        }
        if (!TER.p) return null;
        const u = (x - TER.X0) / TER.cx, v = (z - TER.Z0) / TER.cz, ix = Math.floor(u), iy = Math.floor(v), n = TER.n;
        if (ix < 0 || iy < 0 || ix >= n || iy >= n) return null;
        const fu = u - ix, fv = v - iy, W = n + 1, a = iy * W + ix, b = a + W, c2 = b + 1, d2 = a + 1, P = TER.p, Y = (k) => P[k * 3 + 1];
        return fu + fv <= 1 ? Y(a) + fu * (Y(d2) - Y(a)) + fv * (Y(b) - Y(a)) : Y(c2) + (1 - fu) * (Y(b) - Y(c2)) + (1 - fv) * (Y(d2) - Y(c2));
      };
      const inCourts = (x, z) => (x > -112 && x < 241.8 && z > -95 && z < 80.6) || (Math.abs(x) < 12 && z > 318 && z < 340);
      const RS = { list: null, rc: new Raycaster(), o: new Vector3(), d: new Vector3(0, -1, 0) };
      // FLOOR_GRID_R9 (issue #2 R9; the first start of this demonstration spent seconds in its floor's rays, each one against every solid
      // of the courts): the solids indexed once by their boxes on an 8-amot grid - a ray straight down meets only those whose box stands
      // over its point and within its 60 amot; the same hits, in the same order. A solid that moved since (a door, the laver, new instances)
      // or got another geometry is tested every time from then on, as before
      // LIB_STUTTER_501 (יוני: ״הדגמת הניסוך מגמגמת״; נמדד: כ־90% מן הזמן של הצעדים ליד שער חולדה - בקרניים אל עצמים משוכפלים שהקופסה
      // שלהם רחבה מ־400 אמות, ולכן נבדקו בכל קרן, כל העותקים שבהם): עצם משוכפל נרשם ברשת לפי הקופסה של כל עותק שלו; הקרן בודקת רק את
      // העותקים שעומדים מתחת לנקודה. עצם שזז או השתנה - נבדק מאז כולו, כמו קודם
      const rsBox = (o) => { const g = o.geometry; let b; if (o.isInstancedMesh) { o.computeBoundingBox(); b = o.boundingBox.clone(); } else { g.computeBoundingBox(); b = g.boundingBox.clone(); } return b.applyMatrix4(o.matrixWorld); };
      const rsKey = (o) => [o.geometry, o.isInstancedMesh ? o.instanceMatrix.version + ":" + o.count : 0];
      const RSM = { m: new Matrix4(), mesh: new Mesh(), hits: [] };
      // LIB_STUTTER_501: עצם גדול ממשולשים רבים (האכסדראות - אלפי משולשים בעצם אחד): משולשיו במקום שהם עומדים בו, ברשת של 4 אמות;
      // הקרן יורדת תמיד ישר למטה, ולכן נבדקים רק המשולשים שבמשבצת שלה - הפגיעה כשל three.js (גם הצד של החומר: קדמי, אחורי או שניהם)
      const rsTri = (o) => {
        const g = o.geometry, m = o.material, P = g.attributes && g.attributes.position;
        if (!P || Array.isArray(m) || !m || g.morphAttributes && g.morphAttributes.position) return null;
        const ix = g.index, n0 = Math.max(0, g.drawRange.start), n1 = Math.min(ix ? ix.count : P.count, g.drawRange.start + g.drawRange.count);
        const nt = Math.floor((n1 - n0) / 3);
        if (nt < 200) return null;
        const W = o.matrixWorld, flip = W.determinant() < 0, T = new Float32Array(nt * 9), V = new Vector3(), map = new Map();
        for (let t = 0; t < nt; t++) {
          let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
          for (let k = 0; k < 3; k++) {
            const vi = ix ? ix.getX(n0 + t * 3 + k) : n0 + t * 3 + k;
            V.fromBufferAttribute(P, vi).applyMatrix4(W);
            T[t * 9 + k * 3] = V.x; T[t * 9 + k * 3 + 1] = V.y; T[t * 9 + k * 3 + 2] = V.z;
            x0 = Math.min(x0, V.x); x1 = Math.max(x1, V.x); z0 = Math.min(z0, V.z); z1 = Math.max(z1, V.z);
          }
          for (let cx = Math.floor((x0 - 1e-3) / 4); cx <= Math.floor((x1 + 1e-3) / 4); cx++) for (let cz = Math.floor((z0 - 1e-3) / 4); cz <= Math.floor((z1 + 1e-3) / 4); cz++) { const kk = cx + "," + cz; let L = map.get(kk); if (!L) map.set(kk, L = []); L.push(t); }
        }
        return { T, map, flip, side: m.side === DoubleSide ? 2 : m.side === 1 ? 1 : 0 };   // (1 - BackSide)
      };
      // a ray straight down from (x, y0, z), at most `far` long: the hits on the triangles of one object (as Ray.intersectTriangle does it)
      const rsTriHits = (e, x, y0, z, far, out) => {
        const G = e.tg, L = G.map.get(Math.floor(x / 4) + "," + Math.floor(z / 4)); if (!L) return;
        const T = G.T;
        for (const t of L) {
          const j = t * 9, ax = T[j], ay = T[j + 1], az = T[j + 2], bx = T[j + 3] - ax, by = T[j + 4] - ay, bz = T[j + 5] - az, cx = T[j + 6] - ax, cy = T[j + 7] - ay, cz = T[j + 8] - az;
          let ny = bz * cx - bx * cz; if (G.flip) ny = -ny;   // the normal's height (in the object's own winding)
          if (ny === 0 || G.side === 0 && ny < 0 || G.side === 1 && ny > 0) continue;
          const px = x - ax, pz = z - az, den = bx * cz - bz * cx;   // the point on the triangle's ground plan: a + u b + v c
          if (den === 0) continue;
          const u = (px * cz - pz * cx) / den, v = (bx * pz - bz * px) / den;
          if (u < -1e-9 || v < -1e-9 || u + v > 1 + 1e-9) continue;
          const y = ay + u * by + v * cy, d = y0 - y;
          if (d < 0 || d > far) continue;
          out.push({ distance: d, point: new Vector3(x, y, z), object: e.o });
        }
      };
      const rsNear = (x, z, from) => {
        const IX = RS.ix || (RS.ix = (() => {
          const I = { map: new Map(), always: [], ents: [], frame: -1 };
          const put = (e, b) => { for (let cx = Math.floor(b.min.x / 8); cx <= Math.floor(b.max.x / 8); cx++) for (let cz = Math.floor(b.min.z / 8); cz <= Math.floor(b.max.z / 8); cz++) { const kk = cx + "," + cz; let L = I.map.get(kk); if (!L) I.map.set(kk, L = []); L.push(e); } };
          RS.list.forEach((o, i) => {
            let b = null; try { b = rsBox(o); } catch (_) { b = null; }
            const e = { o, i, b, m: o.matrixWorld.elements.slice(), k: rsKey(o), dyn: !b || b.isEmpty() };
            I.ents.push(e);
            if (e.dyn) { I.always.push(e); return; }
            if (o.isInstancedMesh && o.count > 1) {   // each copy by its own box
              const g = o.geometry; if (!g.boundingBox) g.computeBoundingBox();
              for (let j = 0; j < o.count; j++) {
                o.getMatrixAt(j, RSM.m); RSM.m.premultiply(o.matrixWorld);
                const bj = g.boundingBox.clone().applyMatrix4(RSM.m);
                const sub = { p: e, i, j, b: bj, w: RSM.m.clone() };
                if (bj.max.x - bj.min.x > 400 || bj.max.z - bj.min.z > 400) { e.dyn = true; I.always.push(e); return; }   // (a copy as wide as the mount: the whole as before)
                put(sub, bj);
              }
              return;
            }
            if (b.max.x - b.min.x > 400 || b.max.z - b.min.z > 400) { e.dyn = true; I.always.push(e); return; }
            e.tg = rsTri(o);
            put(e, b);
          });
          return I;
        })());
        const fr = ctx2.renderer && ctx2.renderer.info ? ctx2.renderer.info.render.frame : -2;
        if (fr !== IX.frame || fr === -2) {   // once a frame: what moved or changed since the index was made
          IX.frame = fr;
          for (const e of IX.ents) {
            if (e.dyn) continue;
            const a = e.o.matrixWorld.elements, k = rsKey(e.o); let same = k[0] === e.k[0] && k[1] === e.k[1];
            for (let j = 0; same && j < 16; j++) if (a[j] !== e.m[j]) same = false;
            if (!same) { e.dyn = true; IX.always.push(e); }
          }
        }
        const objs = [], subs = [], tris = [], E = 1e-3, L = IX.map.get(Math.floor(x / 8) + "," + Math.floor(z / 8)) || [];
        for (const e of L) {
          const pe = e.p || e; if (pe.dyn) continue;
          const b = e.b; if (x >= b.min.x - E && x <= b.max.x + E && z >= b.min.z - E && z <= b.max.z + E && b.max.y >= from - 60 - E && b.min.y <= from + E) (e.p ? subs : e.tg ? tris : objs).push(e);
        }
        for (const e of IX.always) objs.push(e);
        objs.sort((p, q) => p.i - q.i);
        return { objs: objs.map((e) => e.o), subs, tris };
      };
      // the hits of a ray: the whole objects (three.js), and the copies one by one (as InstancedMesh.raycast does for each of its copies)
      const rsHits = (rc, near) => {
        const H = rc.intersectObjects(near.objs, false);
        if (near.tris.length) { const o = rc.ray.origin; for (const e of near.tris) rsTriHits(e, o.x, o.y, o.z, rc.far, H); }
        if (!near.subs.length && !near.tris.length) return H;
        const T = RSM.mesh;
        for (const sb of near.subs) {
          const o = sb.p.o; T.geometry = o.geometry; T.material = o.material; T.matrixWorld.copy(sb.w);
          RSM.hits.length = 0; T.raycast(rc, RSM.hits);
          for (const h of RSM.hits) { h.object = o; h.instanceId = sb.j; H.push(h); }
        }
        H.sort((p, q) => p.distance - q.distance);
        return H;
      };
      const rayFloor = (x0, z0, from) => {   // the first solid under (x, from, z) near the courts (the solids' list built once)
        const q0 = typeof WARP !== "undefined" && WARP.h ? WARP.h(x0, z0) : [x0, z0], x = q0[0], z = q0[1];   // WARP_FLOOR_487: where the point is shown
        if (!RS.list) {
          RS.list = [];
          ctx2.root.updateMatrixWorld();
          const C = new Vector3();
          ctx2.root.traverse((o) => {
            if (!o.isMesh || o.userData.noPick || (SHL.D && o === SHL.D.DG)) return;
            for (let q = o; q; q = q.parent) if (q.name === "shiloachDemo" || q.name === "labels") return;
            const m = Array.isArray(o.material) ? o.material[0] : o.material;
            if (m && m.transparent && m.opacity < 0.5 && !o.userData.fadeWith && !o.userData.fade) return;   // (a wall that fades near the eye stays a floor)
            if (o.geometry && o.geometry.type === "BoxGeometry" && o.scale.x > 1000) return;
            if (o.isInstancedMesh) { RS.list.push(o); return; }
            const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere();
            const gp = g.parameters; if (gp && gp.width === 5200 && gp.widthSegments === 220) return;   // the terrain (terrainY reads it)
            const r = g.boundingSphere.radius * o.matrixWorld.getMaxScaleOnAxis(); if (r > 600) { RS.list.push(o); return; }
            C.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld);
            const inBox = (x0, x1, z0, z1) => C.x + r > x0 && C.x - r < x1 && C.z + r > z0 && C.z - r < z1;
            if (inBox(-118, 248, -100, 86) || inBox(-15, 15, 314, 346)) RS.list.push(o);
          });
        }
        RS.rc.set(RS.o.set(x, from, z), RS.d); RS.rc.far = 60;
        for (const h of rsHits(RS.rc, rsNear(x, z, from))) {
          let ok = true; for (let q = h.object; q; q = q.parent) if (q.visible === false) { ok = false; break; }
          if (ok) return h.point.y;
        }
        const g = groundY(x0, z0, from);
        return isFinite(g) ? g : 0;
      };
      // the spring's rocks and its pool's bank are a floor too (its builder marks them noPick; its plants and its water are not)
      const KIT = { list: null, rc: new Raycaster() };
      const kitY = (x, z) => {
        if (!SHL.kit) return -Infinity;
        if (!KIT.list) {
          KIT.list = [];
          SHL.kit.G.traverse((o) => { if (!o.isMesh) return; const m = Array.isArray(o.material) ? o.material[0] : o.material; if (!m || m.transparent || (o.geometry && o.geometry.type === "PlaneGeometry")) return;
            const cc = m.color; if (cc && cc.g > cc.r * 1.12 && cc.g > cc.b) return; KIT.list.push(o); });   // (green - the ferns and the bushes)
        }
        KIT.rc.set(RS.o.set(x, Y0 + 30, z), RS.d); KIT.rc.far = 60;
        const h = KIT.rc.intersectObjects(KIT.list, false)[0];
        return h ? h.point.y : -Infinity;
      };
      const FLOOR = (x, z, hint) => {
        if (inCourts(x, z)) {
          const g = rayFloor(x, z, (hint == null ? 14 : hint) + 4.5);   // (every gate on the way is 20 high; a seam that let one ray through to a lower box is mended at the next)
          // STEP_OVER_701: ברווח שבין ראש הכבש למזבח (בשיטות שבהן הוא חצי אמה, או אמה ורבע) הקרן הזאת ירדה אל הסובב, והכהנים שקעו שם כשתי אמות. SH.floorY יודע
          // את המשטח שההולך פוסע עליו
          if (hint != null && hint - g > 1.2 && x > 44 && x < 71.6) { const b = groundY(x, z, hint + 2.6); if (b > g) return b; }
          return g;
        }
        const ty = z >= 335.3 ? terrainY(x, z) : null;
        if (Math.abs(x) < 7.4 && z >= 335.3 && z <= RP.zf) return ty == null ? RP.yAt(z) : Math.max(RP.yAt(z), ty + 0.06);   // (at its foot the ground covers the ramp's end)
        if (z >= RP.zf - 0.01) {
          const g = ty == null ? groundY(x, z, 20) : ty + 0.06;   // (the path's strip lies 0.06 over the ground)
          return Math.hypot(x - SHL.SP.x, z - SHL.SP.z) < 24 ? Math.max(g, kitY(x, z)) : g;
        }
        if (z >= 335.3 && z <= RP.zf) { const g = ty == null ? groundY(x, z, 20) : ty + 0.06; if (isFinite(g)) return g; }   // CHULDA_LONG_420: beside the ramp - the ground, not the mount's floor (0) in the air
        return 0;   // the mount's floor
      };
      // ---- a leg: the curve resampled every STEP; at(s) -> [x, z, yaw]; its floor (per lateral offset, read when first asked); the body's
      // height - the floor averaged over three quarters of an amah each way (on stairs he goes up evenly; each foot on its tread - feet())
      const mkLeg = (name, dense, hint0) => {
        const xs = [dense[0][0]], zs = [dense[0][1]], ss = [0];
        let acc = 0, next = STEP;
        for (let j = 1; j < dense.length; j++) {
          const a = dense[j - 1], b = dense[j], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
          while (l > 0 && acc + l >= next - 1e-9) { const f = (next - acc) / l; xs.push(a[0] + (b[0] - a[0]) * f); zs.push(a[1] + (b[1] - a[1]) * f); ss.push(next); next += STEP; }
          acc += l;
        }
        if (acc - ss[ss.length - 1] > 1e-6) { const e = dense[dense.length - 1]; xs.push(e[0]); zs.push(e[1]); ss.push(acc); }
        const N = xs.length, yw = new Float32Array(N), tabs = new Map();
        for (let i = 0; i < N; i++) { const a = Math.max(0, i - 1), b = Math.min(N - 1, i + 1); yw[i] = Math.atan2(xs[b] - xs[a], zs[b] - zs[a]); }
        const idx = (s) => Math.max(0, Math.min(N - 2, Math.floor(s / STEP)));
        const frac = (s, i) => clamp((s - ss[i]) / Math.max(1e-6, ss[i + 1] - ss[i]), 0, 1);
        const tab = (off) => { let T2 = tabs.get(off); if (!T2) { T2 = { h: new Float32Array(N).fill(NaN), n: 0 }; tabs.set(off, T2); } return T2; };
        const L = { name, xs, zs, ss, N, len: acc, yw, tabs,
          at(s) { s = clamp(s, 0, acc); const i = idx(s), f = frac(s, i); return [lerp(xs[i], xs[i + 1], f), lerp(zs[i], zs[i + 1], f), angTo(yw[i], yw[i + 1], f)]; },
          off(q, side) { return [q[0] + Math.cos(q[2]) * side, q[1] - Math.sin(q[2]) * side]; },
          fill(off, upto) {   // the floor along the leg (at the lateral offset), in order (each from the last one's height)
            const T2 = tab(off); upto = Math.min(N - 1, upto);
            while (T2.n <= upto) { const i = T2.n, x = xs[i] + Math.cos(yw[i]) * off, z = zs[i] - Math.sin(yw[i]) * off; T2.h[i] = FLOOR(x, z, i ? T2.h[i - 1] : hint0); T2.n++; }
            return T2;
          },
          h(i, off) { i = Math.max(0, Math.min(N - 1, i)); const T2 = tab(off || 0); if (i >= T2.n) L.fill(off || 0, i + 12); return T2.h[i]; },
          // (each sample the highest of its neighbours first: a narrow slot - the hair's breadth between the ramp and the altar - is no dip)
          hb(i, off) { let a = 0; for (let k = -3; k <= 3; k++) a += Math.max(L.h(i + k - 1, off), L.h(i + k, off), L.h(i + k + 1, off)); return a / 7; },
          body(s, off) { s = clamp(s, 0, acc); const i = idx(s); return lerp(L.hb(i, off), L.hb(i + 1, off), frac(s, i)); },
          near(x, z) { let best = 1e18, bi = 0; for (let i = 0; i < N; i++) { const d = (xs[i] - x) ** 2 + (zs[i] - z) ** 2; if (d < best) { best = d; bi = i; } } return ss[bi]; }
        };
        return L;
      };
      // ---- the three legs (and the wine priest's own), the stations on them, the eye's distances along them
      const mkLegs = () => {
        const A2 = (x, lz) => AW(x, lz), sf = standF(), sp = standP();
        const OUTP = [[91, 0], [96, 0], [102, 0], [110, 0], [118, 0], [130, 0], [170, 0], [210, 0], [222, 0], [228, 0], [234, 0], [240, 0], [244.5, 0.3],
          [249, 2.5], [251.6, 7], [252.4, 14], [252.5, 40], [252.3, 70], [250.5, 86], [244, 98], [200, 128.8], [127, 180], [54, 231.2], [10, 262],
          [-2.5, 276], [-3.85, 286], [-3.85, 300], [-3.85, 314], [-3.0, 319], [-1.5, 323], [-1.05, 326], [-1.0, 329], [-1.0, 334], [-0.6, 337],
          [0, 341], [0, 380], [0, (380 + RP.zf) / 2], [0, RP.zf - 8], [0, RP.zf]].concat(PATH.slice(1), [sf]);   // CHULDA_LONG_420: straight down the whole ramp
        const OUT = mkLeg("out", denseOf(OUTP), 13.5);
        // BACK: the out way reversed (the same line, point for point) up to the stoa's aisle, then north to the soreg's opening before the Water
        // Gate (x -20.5..-16), along the chel (z 74..80) east to the stair's foot, and up it (z 70.1..73.8) to the landing before the gate
        const iDiv = Math.round(OUT.near(-3.85, 300) / STEP), rev = [];
        for (let i = OUT.N - 1; i >= iDiv; i--) rev.push([OUT.xs[i], OUT.zs[i]]);
        // MIDRASH_AROUND_420 (the user 24.11.2026: "חוזרים דרך ביהמ״ד (חותכים אותו ממש!)"): north past the west of the house of study on the
        // mount (x 30..50, z 105..119; the line went through it at (37, 115)) - by (24.5, 140), (25.5, 108), then east to the soreg's opening
        // SOUTH_SMALL_430: the Water Gate moved east (30-courts.js: CO.gS.water, 66; 44 until now) - the way from the soreg's opening before it
        // to its landing, and the way in, move with it (DWX); from the house of study's south-west corner east along the mount, south of it
        const DWX = ((SH.southGates && SH.southGates.water) || 44) - 44, WX = (x) => x + DWX;
        // (SHL_CORNER_487 - the demonstrations' check: the procession, two abreast, cut the mount's study hall's corner (x 29, z 105) between
        // [25.5, 108] and [31, 98.5], and its second file walked along the hall's west face; now a little further west, and past its north side first)
        const BP = [[OUT.xs[iDiv], OUT.zs[iDiv]], [-3.85, 290], [-4.6, 280], [-7, 268], [6, 230], [20, 180], [23.3, 140], [24.2, 108], [24.4, 101.5], [31, 98.5], [39, 94.5]].concat(DWX > 4 ? [[WX(43.8) - 10, 92]] : [], [[WX(43.8), 91], [WX(43.8), 84], [WX(43.8), 79],
          [WX(44.8), 77.4], [WX(48), 76.9], [WX(58), 76.9], [WX(64), 76.9], [WX(66.6), 76.0], [WX(67.6), 74.4], [WX(67.0), 72.8], [WX(65.4), 72.05], [WX(63.5), 72.0], [WX(56), 72.0], [WX(49.5), 72.0],
          [WX(46.5), 72.0], [WX(44), 72.0]]);   // WATER_GATE_N4: the Water Gate now stands at x 44, opposite the altar (30-courts.js; the way from the soreg's opening to the landing as before, 62 amot east)
        const BACK = mkLeg("back", rev.concat(denseOf(BP).slice(1)), FLOOR(sf[0], sf[1], 20));
        // IN: through the gate (its passage x -23..-13), then east between the ulam's steps (their south end at z 51.5) and the laver (its base from
        // z 53, its spouts to about 52.4 - moved north by fix-a: the old way went through it), north of the chambers along the south (from z 54.5),
        // round onto the ramp's foot (z 53.25) and up it
        // (SOUTH_SMALL_430: from the gate, now east of the ramp's foot, north and then west to it, south of its foot (55.1), and onto it)
        const IN = mkLeg("in", denseOf((DWX > 4 ? [[WX(44), 72.0], [WX(44), 70.5], [WX(44), 68.5], [WX(44), 66], [WX(44), 63], [WX(43.3), 58.4], [WX(40.5), 56.8], [WX(37.5), 56.2], [WX(35.8), 55.5], [57.4, 52], [57.4, 48]]
          : [[44, 72.0], [44, 70.5], [44, 68.5], [44, 66], [44, 63], [44, 58], [45.5, 54.6], [49, 53.2], [53, 52.4], [55.6, 51.6], [57.1, 50.3], [57.4, 48]]).concat([   // WATER_GATE_N4: straight in from the gate, north of the Madichin (z 55), onto the ramp's foot
          A2(57.4, 30), A2(57.4, 18.5), A2(57.0, 12.6), A2(50.8, 9.8), A2(46.6, 8.4), sp])), 13.5);
        const WINE = mkLeg("wine", denseOf([A2(58.8, 43.3), A2(58.8, 41.2), A2(58.8, 30), A2(58.8, 18.5), A2(58.4, 12.8), A2(52, 10.4), A2(47.9, 8.8),
          [sp[0] + 0.9, sp[1]]]), 16);
        const S_TG = OUT.near(224, 0), S_SOR = OUT.near(241, 0), S_T = OUT.len, U_SOR = BACK.near(WX(43.8), 84);
        const L = { OUT, BACK, IN, WINE, S_TG, S_D: S_TG - 4.2, S_J: S_SOR + 34.6, S_A: S_T - 26, U_R: 26, U_P: U_SOR - 30,
          S_FOOT: IN.near(...A2(57.4, 41.2)), S_CHULDA: OUT.near(-1.0, 334), S_RAMPF: OUT.near(0, RP.zf), U_CHULDA: BACK.near(-1.0, 334), U_SOR };
        // the eye's distance ahead of him on the leg and its height (by his place on it; smooth between the knots)
        const sO = (x, z) => OUT.near(x, z), sB = (x, z) => BACK.near(x, z);
        L.rig = new Map([
          [OUT, [[0, 12, 3.6], [S_TG - 12, 12, 5.0], [S_TG + 4, 12, 6.2], [S_SOR, 12, 5.6], [L.S_J - 26, 15, 6.5], [L.S_J + 6, 16, 8], [sO(244, 98) + 15, 20, 11], [sO(-2.5, 276) - 40, 20, 11],
            [sO(-2.5, 276) - 14, 15, 4.8], [L.S_CHULDA + 6, 15, 4.8], [sO(0, 376), 16, 6.5], [L.S_RAMPF + 8, 15, 6.5], [L.S_A - 20, 14, 5.5], [S_T, 10, 3.6]]],
          [BACK, [[0, 10, 3.6], [L.U_R + 4, 15, 6], [BACK.near(0, 376), 16, 6.5], [L.U_CHULDA - 6, 15, 4.8], [sB(-4.6, 280) + 6, 15, 4.8], [sB(20, 180), 20, 10],
            [L.U_P - 20, 18, 9], [L.U_P + 4, 14, 6], [U_SOR, 10, 4.6], [sB(WX(66.6), 76.0), 9, 4.6], [BACK.len, 9, 4.6]]],
          [IN, DWX > 4 ? [[0, 6, 4.4], [IN.near(WX(44), 63), 8, 5], [IN.near(WX(40.5), 56.8), 11, 8.5], [IN.near(57.4, 52), 12, 7], [IN.len, 10, 4.5]]
            : [[0, 6, 4.4], [IN.near(44, 63), 8, 5], [IN.near(49, 53.2), 11, 8.5], [IN.near(57.1, 50.3), 12, 7], [IN.len, 10, 4.5]]]]);   // WATER_GATE_N4: straight in from the gate to the ramp's foot
        // PACE_G: the speed along each leg (amot a demonstration second; V_WALK - a man's walk)
        const W = V_WALK, sStoa = sO(-2.5, 276), uStoaN = sB(-4.6, 280), uRampF = BACK.near(0, RP.zf);
        L.pace = new Map([
          [OUT, [[0, W], [30, W], [52, 9], [S_TG - 34, 9], [S_TG - 12, W], [L.S_J + 12, W], [L.S_J + 44, V_FAST], [sStoa - 60, V_FAST], [sStoa - 16, 6], [L.S_CHULDA - 10, W],
            [L.S_CHULDA + 6, W], [L.S_CHULDA + 22, 9], [L.S_RAMPF - 12, 9], [L.S_RAMPF + 16, 24], [L.S_A - 34, 24], [L.S_A - 6, W], [S_T, W]]],
          [BACK, [[0, W], [L.U_R + 4, W], [L.U_R + 30, 24], [uRampF - 26, 24], [uRampF + 2, 9], [L.U_CHULDA - 14, 9], [L.U_CHULDA - 4, W], [L.U_CHULDA + 8, W],
            [L.U_CHULDA + 24, 9], [uStoaN + 8, 9], [uStoaN + 40, V_FAST], [L.U_P - 44, V_FAST], [L.U_P - 6, W], [BACK.len, W]]],
          [IN, [[0, W], [16, W], [26, 6], [L.S_FOOT - 8, 6], [L.S_FOOT, W], [IN.len, W]]]]);
        return L;
      };
      const rigAt = (L, leg, s) => {   // [ahead, height]
        const K2 = L.rig.get(leg) || [[0, 12, 4.5]];
        if (s <= K2[0][0]) return [K2[0][1], K2[0][2]];
        for (let i = 1; i < K2.length; i++) if (s <= K2[i][0]) { const a = K2[i - 1], b = K2[i], u = smooth(clamp((s - a[0]) / Math.max(1e-3, b[0] - a[0]), 0, 1)); return [lerp(a[1], b[1], u), lerp(a[2], b[2], u)]; }
        const e = K2[K2.length - 1]; return [e[1], e[2]];
      };
      // ---- the timeline: holds and walks; a walk follows its leg's pace (PACE_G: knots [s, speed], smooth between them), its speed changing by
      // A_MAX at most and coming to rest at its end - simulated once into a table (every SIM_DT); stateAt(t) -> { leg, s, v, g, dist (for the step) }
      let TL = null;
      const paceAt = (K2, s) => {
        if (s <= K2[0][0]) return K2[0][1];
        for (let i = 1; i < K2.length; i++) if (s <= K2[i][0]) { const a = K2[i - 1], b = K2[i], u = smooth(clamp((s - a[0]) / Math.max(1e-3, b[0] - a[0]), 0, 1)); return lerp(a[1], b[1], u); }
        return K2[K2.length - 1][1];
      };
      const simWalk = (g, K2) => {   // the walk's table: s, v and the step's distance at each SIM_DT
        const S2 = [g.s0], Vv = [0], P2 = [0];
        let s0 = g.s0, v = 0, pd = 0, n = 0;
        while (s0 < g.s1 - 1e-4 && n < 400000) {
          const want = Math.min(paceAt(K2, s0), Math.sqrt(2 * A_MAX * Math.max(0, g.s1 - s0)) + 0.05);
          v = Math.max(0.05, v + clamp(want - v, -A_MAX * SIM_DT, A_MAX * SIM_DT));
          s0 = Math.min(g.s1, s0 + v * SIM_DT); pd += Math.min(v, V_CAD) * SIM_DT; n++;
          S2.push(s0); Vv.push(s0 >= g.s1 ? 0 : v); P2.push(pd);
        }
        g.tab = { s: Float64Array.from(S2), v: Float32Array.from(Vv), p: Float64Array.from(P2) };
        g.dur = (S2.length - 1) * SIM_DT; g.pd = pd;
      };
      const sOf = (g, t) => {   // [s, v, the step's distance in this walk]
        if (g.hold) return [g.s0, 0, 0];
        const T3 = g.tab, f = clamp((t - g.t0) / SIM_DT, 0, T3.s.length - 1), i = Math.min(T3.s.length - 2, Math.floor(f)), u = f - i;
        return [lerp(T3.s[i], T3.s[i + 1], u), lerp(T3.v[i], T3.v[i + 1], u), lerp(T3.p[i], T3.p[i + 1], u)];
      };
      const mkTimeline = (L) => {
        const segs = [];
        let dist = 0;
        const add = (o) => { o.t0 = segs.length ? segs[segs.length - 1].t1 : 0; o.t1 = o.t0 + o.dur; o.d0 = dist; dist += o.pd || 0; segs.push(o); return o; };
        const walk = (leg, s0, s1) => { const g = { leg, s0, s1 }; simWalk(g, L.pace.get(leg)); return add(g); };
        const hold = (leg, s, dur, tag) => add({ leg, s0: s, s1: s, dur, hold: true, tag });
        hold(L.OUT, 0, 3.6, "open"); walk(L.OUT, 0, L.S_D); hold(L.OUT, L.S_D, 3.2, "decl"); walk(L.OUT, L.S_D, L.OUT.len);
        hold(L.OUT, L.OUT.len, 6.6, "spring"); walk(L.BACK, 0, L.BACK.len); hold(L.BACK, L.BACK.len, 6.4, "wgate"); walk(L.IN, 0, L.IN.len);
        hold(L.IN, L.IN.len, 7.2, "pour");
        const tAt = (leg, s) => { for (const g of segs) if (!g.hold && g.leg === leg && s >= g.s0 - 1e-6 && s <= g.s1 + 1e-6) { const T3 = g.tab; let a = 0, b = T3.s.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (T3.s[m] < s) a = m; else b = m; } return g.t0 + b * SIM_DT; } return 0; };
        const tag = (k) => segs.find((g) => g.tag === k);
        const T2 = { walk0: tag("open").t1, decl0: tag("decl").t0, decl1: tag("decl").t1, rim1: tag("spring").t0, wg0: tag("wgate").t0, in0: tag("wgate").t1,
          top1: tag("pour").t0, end: tag("pour").t1,
          chulda: tAt(L.OUT, L.S_CHULDA), rampF: tAt(L.OUT, L.S_RAMPF), join: tAt(L.OUT, L.S_J), backChulda: tAt(L.BACK, L.U_CHULDA), sor: tAt(L.BACK, L.U_SOR),
          foot: tAt(L.IN, L.S_FOOT) };
        Object.assign(T2, { fill0: T2.rim1 + 1.0, fill1: T2.rim1 + 4.6, back0: tag("spring").t1, blow0: T2.wg0 + 0.3, blow1: T2.wg0 + 4.3, pour0: T2.top1 + 0.6, pour1: T2.top1 + 4.2 });
        // (kept for the captions and the sounds of before: the ramp's top as "ramp1", the court's part as "in1")
        T2.ramp1 = T2.top1 - 2.4; T2.in1 = T2.foot; T2.path1 = T2.rim1 - 1.2; T2.back1 = T2.backChulda;
        return { segs, T: T2 };
      };
      const stateAt = (t) => {
        const S = TL.segs; let g = S[0];
        for (const q of S) if (t >= q.t0) g = q;
        const [s, v, pd] = sOf(g, Math.min(t, g.t1));
        return { leg: g.leg, s, v, g, dist: g.d0 + pd };
      };
      // the floor under each foot: on stairs each on its own tread (the body between them)
      const footY1 = (x, z, by) => {
        if (!inCourts(x, z)) return FLOOR(x, z, by);
        const g = rayFloor(x, z, by + 1.2);
        if (by - g > 1.2 && x > 44 && x < 71.6) { const b = groundY(x, z, by + 1.2); if (b > g) return b; }   // STEP_OVER_701: גם כף הרגל - על המשטח שמעל הרווח
        return g;
      };
      const footY = (x, z, by, fx, fz) => Math.max(footY1(x, z, by), footY1(x + fx * 0.12, z + fz * 0.12, by), footY1(x - fx * 0.12, z - fz * 0.12, by));   // the sole's heel, middle and toe: it rests on the highest
      // a priest of the demonstration on a leg: his place, heading and height; the step by the way walked (STRIDE amot a pair of steps)
      const placeFig = (f, leg, s, yaw, v, dist, off, carry) => {
        const q = leg.at(s), [x, z] = off ? leg.off(q, off) : [q[0], q[1]], y = leg.body(s, off || 0);
        f.g.position.set(x, y, z);
        f.g.rotation.y = yaw;
        const k = clamp(v / WALK_V, 0, 1), ph = dist * 2 * Math.PI / STRIDE, sw = Math.sin(ph);   // (dist - the step's distance: at most V_CAD a second)
        const FS = K.FS, cy = Math.cos(yaw), sy = Math.sin(yaw);
        for (const [ft, sd, sg] of [[f.fl, 1, 1], [f.fr, -1, -1]]) {
          const fz = sg * 0.3 * k * sw, lx = sd * 0.1 * FS;
          ft.position.z = fz;
          ft.position.y = footY(x + cy * lx + sy * fz, z - sy * lx + cy * fz, y, sy, cy) - y;
        }
        f.lean.position.y = Math.abs(Math.cos(ph)) * 0.035 * k;
        setArm(f.L, k > 0.05 ? [0.3 * k * sw, 0.08, -0.25] : ARM.rest, 1);
        setArm(f.R, carry ? ARM.carry : k > 0.05 ? [-0.3 * k * sw, 0.08, -0.25] : ARM.rest, -1);
      };
      // the lanes narrow in the gate of Chulda (its gold leaves open into the mount, and a column of the stoa before it)
      const kLane = (x, z) => (Math.abs(x) > 12 ? 1 : 1 - 0.7 * smooth(clamp((z - 317) / 5, 0, 1)) * (1 - smooth(clamp((z - 334) / 5, 0, 1))));   // (the left leaf's edge at x -2.3, the column at 0.2)
      const gateY = new Map();
      const folY = (x, z) => {   // the procession's floor: outside the gate - its formula; in the gate (its sill) - a ray of its own, on the gate's solids
        if (Math.abs(x) < 12 && z > 318 && z < 340) {
          if (!gateY.list) { rayFloor(0, 330, 3); const C = new Vector3(); gateY.list = RS.list.filter((o) => { if (o.isInstancedMesh) return true; const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); C.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld); const r = g.boundingSphere.radius * o.matrixWorld.getMaxScaleOnAxis(); return C.x + r > -15 && C.x - r < 15 && C.z + r > 314 && C.z - r < 346; }); }
          RS.rc.set(RS.o.set(x, 3, z), RS.d); RS.rc.far = 60;
          for (const h of RS.rc.intersectObjects(gateY.list, false)) { let ok = true; for (let q = h.object; q; q = q.parent) if (q.visible === false) { ok = false; break; } if (ok) return h.point.y; }
        }
        return FLOOR(x, z, 0);
      };
      // ROUTE_CROWD_B2 (the coordinator, 22.11.2026: "והמון לאורך הדרך"): men and boys standing on both sides of the way outside the women's
      // court - from beyond the soreg across the mount and down the path to the spring (not in the stoa, the gate, on the ramp or where the
      // procession waits) - in small knots, their faces to the way; built when the demonstration starts, in pieces of about fifty amot (each its
      // own level of detail). Their number and places - model choices
      const ROUTE_COL = [0x55683f, 0x5f4a68, 0x48607f, 0xb0904a, 0x8e4a3c, 0x4a7570, 0xa06a40, 0x70703f, 0x7c4a5e, 0x46547c];   // DYES_702 (29.12.2026): אותם צבעים, בגוני צמר ופשתן צבועים (פואה, איסטיס, רכפה, קליפות אגוז) - עד כאן צבעים בוהקים
      const buildRoute = (D2, L) => {
        if (D2.route) return D2.route;
        const RG = new Group(); RG.name = "shiloachRoute"; RG.visible = false; D2.DG.add(RG); D2.route = RG;
        let q = 9133; const rr = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
        const PPr = tm_people(ctx2), OUT = L.OUT, chunks = []; let cur = [], acc = 0;
        for (let s = L.S_J + 16; s < OUT.len - 3; s += 5) {
          const qq = OUT.at(s), yaw = qq[2];
          if (qq[1] > 262 && qq[1] < RP.zf + 4) continue;   // the stoa, the gate, the ramp
          for (const sd of [-1, 1]) {
            if (rr() < 0.2) continue;
            const off = sd * (3.4 + rr() * 1.4), x0 = qq[0] + Math.cos(yaw) * off, z0 = qq[1] - Math.sin(yaw) * off;
            if (Math.hypot(x0 - SHL.SP.x, z0 - SHL.SP.z) < 30) continue;   // not at the spring (its pool, the view of the filling, the procession's halt)
            const n = 1 + (rr() < 0.55 ? 1 : 0) + (rr() < 0.25 ? 1 : 0);
            for (let k = 0; k < n; k++) { const a1 = (rr() - 0.5) * 1.8, b1 = sd * rr() * 0.9, x = x0 + Math.sin(yaw) * a1 + Math.cos(yaw) * b1, z = z0 + Math.cos(yaw) * a1 - Math.sin(yaw) * b1; cur.push([x, z, Math.atan2(qq[0] - x, qq[1] - z), FLOOR(x, z, 0), rr()]); }
          }
          acc += 5; if (acc >= 50) { chunks.push(cur); cur = []; acc = 0; }
        }
        if (cur.length) chunks.push(cur);
        let total = 0;
        chunks.forEach((C, ci) => {
          const men = C.filter((p2) => p2[4] >= 0.28), boys = C.filter((p2) => p2[4] < 0.28), avg = C.reduce((a2, p2) => a2 + p2[3], 0) / Math.max(1, C.length);
          if (men.length) PPr.crowd(RG, men.map((p2) => [p2[0], p2[1], p2[2], p2[3]]), { y: avg, s: 1.4, pose: "stand", kind: "worker", robe: ROUTE_COL[ci % ROUTE_COL.length], tone: (i) => (i + ci) % 4, name: "shiloachRoute" });
          if (boys.length) PPr.crowd(RG, boys.map((p2) => [p2[0], p2[1], p2[2], p2[3]]), { y: avg, s: 1.05, pose: "stand", kind: "student", robe: ROUTE_COL[(ci + 5) % ROUTE_COL.length], tone: (i) => (i + ci + 1) % 4, name: "shiloachRouteBoy" });
          total += C.length;
        });
        RG.userData.count = total;
        return RG;
      };
      // ---- the eye: ahead of him on his leg, looking back at him; still views at the stations, blended in and out
      const camAt = (t) => {
        const L = SHL.L, T2 = T, st = stateAt(t), q = st.leg.at(st.s), py = st.leg.body(st.s);
        // (while he stands at a leg's end, the eye's place is already the next leg's - the change is made under the still view, not seen)
        const rl = st.g.tag === "wgate" ? L.IN : st.g.tag === "spring" ? L.BACK : st.leg, rs = rl === st.leg ? st.s : 0;
        // PACE_G: the faster he goes, the higher and farther the eye (a view from the air); but under the royal stoa's roof and below the
        // courts' walls near them (smoothly)
        const [A0, H0] = rigAt(L, rl, rs), fast = Math.max(0, st.v - 6), A = A0 + 0.7 * fast;
        const sc = Math.min(rs + A, rl.len), qc = rl.at(sc);
        const wX = (x, a, b) => smooth(clamp((x - a) / 24, 0, 1)) * (1 - smooth(clamp((x - b) / 24, 0, 1)));   // 1 between a + 24 and b, 0 outside a..b + 24
        const capS = lerp(60, 5.2, smooth(clamp((qc[1] - 196) / 82, 0, 1)) * (1 - smooth(clamp((qc[1] - 338) / 10, 0, 1))));   // the royal stoa - all along the south (z 284..335)
        const capC = lerp(60, 6.5, wX(qc[0], -64, 30 + Math.max(0, ((SH.southGates && SH.southGates.water) || 44) - 44)) * smooth(clamp((192 - qc[1]) / 82, 0, 1)));   // the court's south wall (z 65-70) (SOUTH_SMALL_430: on to the Water Gate where it stands)
        const H = Math.min(H0 + 1.25 * fast, Math.max(H0, Math.min(capS, capC)));
        let eye = [qc[0], rl.body(sc) + H, qc[1]], look = [q[0], py + 1.9, q[1]];
        const SP = SHL.SP, sy = SP.gy != null ? SP.gy : Y0, B = BOWL();
        const pourV = (() => {
          const P1 = [[40, 31, B[1] + 11], [B[0] + 3, 25.5, B[1] - 1]], P2 = [[48.6, 29.4, B[1] + 8.6], [B[0] + 0.3, 26.2, B[1] - 0.4]], P3 = [[56, 31.5, B[1] + 13], [B[0] + 0.6, 26.2, B[1] - 0.6]];
          const mix = (P, Q, u) => [P[0].map((v, i) => lerp(v, Q[0][i], u)), P[1].map((v, i) => lerp(v, Q[1][i], u))];
          if (t < T2.pour0 + 0.8) return mix(P1, P2, smooth(clamp((t - T2.top1) / (T2.pour0 + 0.8 - T2.top1), 0, 1)));
          return mix(P2, P3, smooth(clamp((t - T2.pour0 - 0.8) / 2.0, 0, 1)));
        })();
        const shots = [
          [1 - smooth(clamp((t - T2.walk0 + 0.2) / 2.6, 0, 1)), [[108.5, 16.8, 3.2], [95.6, 15.2, 0]]],   // the opening: the two in the Nikanor gate, near
          // the eastern gate: from inside the women's court, beside them - they turn to the west, toward him and the house (the eye ahead of him
          // would stand in the gate's open leaves)
          [smooth(clamp((t - T2.decl0 + 2.4) / 2.4, 0, 1)) * (1 - smooth(clamp((t - T2.decl1) / 2.4, 0, 1))), [[213.5, 10.6, 0.8], [223.5, 8.0, 0]]],   // (in line with the gate: the blend out goes through its opening)
          [smooth(clamp((t - T2.rim1 + 2.6) / 2.6, 0, 1)) * (1 - smooth(clamp((t - T2.back0 - 0.2) / 2.8, 0, 1))), [[SP.x + 3.4, sy + 2.0, SP.z - 5.6], [SP.x - 0.4, SP.y - 0.3, SP.z - 0.4]]],
          [smooth(clamp((t - T2.wg0 + 3) / 3, 0, 1)) * (1 - smooth(clamp((t - T2.in0 + 2.0) / 2.4, 0, 1))), [[41 + (((SH.southGates && SH.southGates.water) || 44) - 44), 16.6, 83.2], [45.5 + (((SH.southGates && SH.southGates.water) || 44) - 44), 14.8, 72.4]]],   // SOUTH_SMALL_430: with the gate   // (into the court before he goes: the eye through the gate's opening)   // the Water Gate, near (in line with its opening: the blend into the court goes through it)
          [smooth(clamp((t - T2.top1 + 3.2) / 3.2, 0, 1)), pourV]
        ];
        for (const [w, [E, Lk]] of shots) if (w > 0) { eye = eye.map((v, i) => lerp(v, E[i], w)); look = look.map((v, i) => lerp(v, Lk[i], w)); }
        return [eye, look];
      };
      // ---- the night (brighter for this demonstration: the user, "יותר תאורה. עכשיו חשוך מדי, גם בלילה, עם הלפידים")
      const NIGHT_G = { shlN: { el: -16, az: 0.15, sunI: 0.9, sunC: 0xa8bce8, hemI: 2.4, hemC: 0x97a8dc, gndC: 0x5a6590, fog: 0x101830, exp: 1.3 },
        shlA: { el: -11, az: 0.15, sunI: 0.95, sunC: 0xa8bce8, hemI: 2.3, hemC: 0x97a8dc, gndC: 0x5d6690, fog: 0x18203a, exp: 1.25 },
        shlH: { el: -2, az: 0.15, sunI: 1.1, sunC: 0xffd9b0, hemI: 2.0, hemC: 0xa8aec8, gndC: 0x6a6a78, fog: 0x4a4a58, exp: 1.15 } };   // (the dawn no darker than the night before it)
      const LIB_TAG_H = 3.25;
      const apply = (t) => {
        const D2 = buildDemo(), L = SHL.L, p = D2.p;
        if (!L || !TL) return;
        // the floor tables, a little each frame (ahead of the walkers; what is asked before is read at once)
        { let budget = 48; for (const [leg, off, upto] of SHL.fillList) { const n0 = (leg.tabs.get(off) || { n: 0 }).n; if (n0 > upto) continue; const n1 = leg.fill(off, Math.min(upto, n0 + budget - 1)).n; budget -= n1 - n0; if (budget <= 0) break; } }
        eznLeaves(SHL.run ? smooth(clamp((t - T.walk0) / 4, 0, 1)) : 0);   // EZN_GATE_G
        const st = stateAt(t), q = st.leg.at(st.s);
        // the priest: on his leg; while he stands - the turns (to the fall and back, to the gate, to the bowls)
        let yaw = q[2];
        if (st.g.tag === "spring") {
          const face = SHL.kit && SHL.kit.lake ? Math.PI / 2 : 0, back = L.BACK.yw[0];
          yaw = t < T.fill1 ? angTo(q[2], face, smooth(clamp((t - T.rim1) / 0.9, 0, 1))) : angTo(face, back, smooth(clamp((t - T.fill1) / 1.6, 0, 1)));
        } else if (st.g.tag === "wgate") yaw = angTo(q[2], Math.PI, smooth(clamp((t - T.wg0) / 0.9, 0, 1)));
        else if (st.g.tag === "pour") yaw = angTo(q[2], 0, smooth(clamp((t - T.top1) / 0.8, 0, 1)));
        p.g.visible = t < T.end;
        placeFig(p, st.leg, st.s, yaw, st.v, st.dist, 0, true);
        p.lean.rotation.x = 0;
        // LIB_TAGS_501: the plates over the two priests (above the head, the figure's own height)
        if (D2.tagWater) { D2.tagWater.visible = p.g.visible; D2.tagWater.position.set(p.g.position.x, p.g.position.y + LIB_TAG_H, p.g.position.z); }
        // filling under the spring's stream (the flask upright, its mouth under the spout)
        let fillK = 0, pourK = 0;
        if (t >= T.fill0 && t < T.back0) {
          fillK = smooth(clamp((t - T.fill0) / 0.6, 0, 1)) * (1 - smooth(clamp((t - T.fill1 + 0.6) / 0.6, 0, 1)));
          setArm(p.R, ARM.carry.map((v, i) => lerp(v, ARM.fill[i], fillK)), -1);
          p.lean.rotation.x = FILL_LEAN * fillK;
        }
        // pouring into the western bowl, his hand raised ("ולמנסך אומרים לו, הגבה ידך")
        if (t >= T.pour0 && t < T.end) {
          pourK = smooth(clamp((t - T.pour0) / 0.6, 0, 1)) * (1 - smooth(clamp((t - T.pour1) / 0.6, 0, 1)));
          setArm(p.R, ARM.carry.map((v, i) => lerp(v, ARM.pour[i], pourK)), -1);
          p.lean.rotation.x = POUR_LEAN * pourK;
        }
        setFlask(D2, TILT * pourK, yaw);
        const m = mouthW(D2, V1);
        streamTo(fillK > 0.9 && p.g.visible ? m.y + 0.02 : (SHL.SP.base || 0));
        D2.fwater.visible = false;
        if (pourK > 0.92 && p.g.visible) { const by = bowlY(), h = Math.max(0.05, m.y - by); D2.fwater.visible = true; D2.fwater.position.set(m.x, by + h / 2, m.z); D2.fwater.scale.y = h; }
        // SHILOACH_CHALAMISH_B2 - THE OPENING (Sukkah 5:4): "ועמדו שני כהנים בשער העליון שיורד מעזרת ישראל לעזרת נשים, ושתי חצוצרות בידיהן...
        // היו תוקעין והולכין, עד שמגיעין לשער היוצא מזרח. הגיעו לשער היוצא ממזרח, הפכו פניהן למערב" - on his way, 4.2 amot ahead of him, three
        // amot to each side; they stop in the eastern gate and turn to the west (toward him and the house), and stay there
        {
          const sOut = st.leg === L.OUT ? st.s : L.OUT.len, sig = Math.min(sOut + 4.2, L.S_TG), walking = sig < L.S_TG - 1e-3 && st.leg === L.OUT;
          for (const [f, sd] of [[D2.t1, -3], [D2.t2, 3]]) {
            const qq = L.OUT.at(sig), turn = smooth(clamp((t - T.decl0) / 1.0, 0, 1));
            f.g.visible = true;
            placeFig(f, L.OUT, sig, qq[2] + Math.PI * turn, walking ? st.v : 0, st.dist, sd, false);
            const blowK = t < T.walk0 ? smooth(clamp((t - 0.6) / 0.5, 0, 1)) * (1 - smooth(clamp((t - 3.2) / 0.4, 0, 1)))
              : 1 - smooth(clamp((t - T.decl0) / 0.4, 0, 1));   // BLOW_TO_GATE_441: the trumpets up until they stand in the gate (they came down half a second before it)
            TRUH.hold(f, blowK);   // TRUMPET_HANDS_N11: both hands on the trumpet, walking too
          }
        }
        // the two at the Water Gate, on its landing either side of the way in - there from the start; they blow when he comes
        const WGX = (SH.southGates && SH.southGates.water) || 44;   // SOUTH_SMALL_430: the Water Gate where it stands
        for (const [f, x] of [[D2.t5, WGX - 3.4], [D2.t6, WGX + 3.6]]) {
          f.g.visible = true;
          if (SHL.wgY == null) SHL.wgY = rayFloor(WGX, 73.2, 16);
          f.g.position.set(x, SHL.wgY, 73.2);
          f.g.rotation.y = x < WGX ? 0.35 : -0.35;   // their faces out, to the chel, a little toward the way in
          const up = smooth(clamp((t - T.blow0 + 0.6) / 0.5, 0, 1)) * (1 - smooth(clamp((t - T.blow1) / 0.5, 0, 1)));
          TRUH.hold(f, up);   // TRUMPET_HANDS_N11
        }
        // TABLE_BLOW_B2 (the user's decision 102): two more ON THE TABLE OF THE FATS while he pours - Tamid 7:3 (88:40): "ושני כהנים עומדים על
        // שלחן החלבים ושתי חצוצרות של כסף בידם, תקעו והריעו ותקעו"; the marble table west of the ramp (40-altar.js, ctx2.shared.rampTables);
        // there from the start, their faces to the bowls
        {
          const blowA = smooth(clamp((t - T.pour0 + 0.4) / 0.5, 0, 1)) * (1 - smooth(clamp((t - T.pour1) / 0.5, 0, 1)));
          const RT = SH.rampTables, yo = SH.altarMeasures && SH.altarMeasures.mode === "yose", MBx = (RT ? RT.marble[0] : 40) + (yo ? 2 : 0), MBz = (RT ? RT.marble[1] : 16) + (yo ? -4 : 0);
          for (const [f, dz2] of [[D2.t3, -0.5], [D2.t4, 0.5]]) {   // TABLE_TWO_702 (סריקת הדמויות): אמה ביניהם (עד כאן 0.76, וכתפיהם נגעו זו בזו)
            const [x, z] = [MBx, MBz + dz2 + altDz()];
            f.g.visible = true;
            f.g.position.set(x, LV.KOH + (RT ? RT.top : 1.5) + 0.01, z);
            { const bw = AW(43.5, 9.4); f.g.rotation.y = Math.atan2(bw[0] - x, bw[1] - z); }
            TRUH.hold(f, blowA);   // TRUMPET_HANDS_N11
          }
        }
        try { extraApply(D2, L, st, t); } catch (e) { if (!SHL.warned) { SHL.warned = true; console.warn("[shiloach extra]", e && e.message); } }
      };
      const extraApply = (D2, L, st, t) => {
        if (!D2.fol) return;
        // the night, and the dawn as they come back ("בעוד השחר עומד לעלות, שבה התהלוכה ועולה בכבש הדרומי"); the libation in the morning,
        // "מיד בסיום הקטרת קרבן התמיד" (Chalamish p. 14)
        const NK = SH.nightKit;
        if (SHL.night && NK) {
          if (!NK.P.shlH) Object.assign(NK.P, NIGHT_G);
          if (t < T.back0) NK.set("shlN", "shlN", 0);
          else if (t < T.backChulda) NK.set("shlN", "shlA", smooth(clamp((t - T.back0) / (T.backChulda - T.back0), 0, 1)));
          else if (t < T.wg0) NK.set("shlA", "shlH", smooth(clamp((t - T.backChulda) / (T.wg0 - T.backChulda), 0, 1)));
          else NK.set("shlH", "morning", smooth(clamp((t - T.wg0) / (T.top1 - T.wg0), 0, 1)));
        }
        D2.watch.visible = true;
        if (D2.route) D2.route.visible = true;   // ROUTE_CROWD_B2
        // the procession (104): on the out leg it waits beyond the soreg in its order (each d_i behind him, on its lane), takes him into its
        // middle (he walks between the lanes) and goes with him from S_J; it stops at S_A, before the spring, and he goes on alone; it turns
        // about where it stands, and when he comes back to the same place (U_R on the way back - the same point) it goes with him again, the
        // order reversed; it stops at U_P, before the soreg's opening, and he goes on alone to the Water Gate
        const fl = 0.85 + 0.15 * Math.sin(t * 17);
        const onOut = st.leg === L.OUT, sB = st.leg === L.BACK ? st.s : st.leg === L.IN ? L.BACK.len : 0;
        const moving = st.v > 0.5 && (onOut ? st.s > L.S_J && st.s < L.S_A : st.leg === L.BACK && st.s > L.U_R && st.s < L.U_P);
        const turnK = onOut && t >= T.fill1 ? smooth(clamp((t - T.fill1) / 1.6, 0, 1)) : 0;
        for (const F of D2.fol) {
          const leg = onOut ? L.OUT : L.BACK;
          const sig = clamp(onOut ? clamp(st.s, L.S_J, L.S_A) - F.d : clamp(sB, L.U_R, L.U_P) + F.d, 0, leg.len);
          const qq = leg.at(sig), side = (onOut ? 1 : -1) * F.side * kLane(qq[0], qq[1]);
          const x = qq[0] + Math.cos(qq[2]) * side, z = qq[1] - Math.sin(qq[2]) * side;
          F.G.visible = true;
          F.G.position.set(x, folY(x, z) + (moving ? Math.abs(Math.sin(st.dist * 2.6 + F.lag)) * 0.04 : 0), z);
          F.G.rotation.y = qq[2] + Math.PI * turnK;
          if (F.fl) F.fl.scale.set(fl, 0.9 + 0.2 * Math.sin(t * 23 + F.lag * 3), fl);
        }
        // SHILOACH_KIT_B2: the torches and the moon at the spring - by his distance from it
        if (SHL.kit) { const pp = D2.p.g.position; SHL.kit.setLit(SHL.run ? clamp((90 - Math.hypot(pp.x - SHL.SP.x, pp.z - SHL.SP.z)) / 30, 0, 1) : 0); }
        // the Levite with the lyre, by the spring
        const SP = SHL.SP;
        D2.lev.visible = SP.gy != null;
        if (SP.gy != null) { const lx = SP.x - 2.6, lz = SP.zT - 3.6; if (SHL.levY == null) SHL.levY = FLOOR(lx, lz, SP.gy); D2.lev.position.set(lx, SHL.levY, lz); D2.lev.rotation.y = 0.9; D2.levMus.play(performance.now() / 260, 1); }   // LEVI_HANDS_702
        // the libation (Chalamish pp. 27-28): the priest of the wine waits at the ramp's foot and goes up with him, to the eastern bowl
        const w2 = D2.w;
        w2.g.visible = true;
        {
          const sw = st.leg === L.IN ? clamp((st.s - L.S_FOOT + 2.1) * L.WINE.len / Math.max(1, L.IN.len - L.S_FOOT + 2.1), 0, L.WINE.len) : 0,   // WINE_AT_BOWL_420: by the share of the way (his leg is longer than the rest of the water's - he stopped 1.5 amot short, east of his bowl, and the stream went across)
            mv = st.leg === L.IN && sw > 0 && sw < L.WINE.len - 1e-3;
          const qw = L.WINE.at(sw), yawW = sw >= L.WINE.len - 1e-3 ? angTo(qw[2], 0, smooth(clamp((t - T.top1) / 0.8, 0, 1))) : qw[2];
          placeFig(w2, L.WINE, sw, yawW, mv ? st.v : 0, st.dist + 0.7, 0, true);
          // (his plate from when the water's priest comes near the ramp's foot - before that he waits far off, and the plate showed through the walls)
          if (D2.tagWine) { D2.tagWine.visible = w2.g.visible && t < T.end && st.leg === L.IN && st.s > L.S_FOOT - 15; D2.tagWine.position.set(w2.g.position.x, w2.g.position.y + LIB_TAG_H, w2.g.position.z); }
          // side by side on the ramp and at the bowls the two plates fell one on the other: pushed apart across the eye, each to its own side
          const A1 = D2.tagWater, B1 = D2.tagWine, cam = ctx2.camera;
          if (A1 && B1 && A1.visible && B1.visible && cam) {
            const R = V1.setFromMatrixColumn(cam.matrixWorld, 0).normalize(), dA = A1.position.dot(R), dB = B1.position.dot(R);
            const need = (A1.scale.x + B1.scale.x) / 2 + 0.2, gap = Math.abs(dA - dB);
            if (gap < need) {
              const sg2 = dA - dB !== 0 ? Math.sign(dA - dB) : Math.sign(D2.p.g.position.dot(R) - w2.g.position.dot(R)) || 1, k = (need - gap) / 2;   // (the scan of 10.12.2026: D2.p, the water's priest - `p` was not defined here)
              A1.position.addScaledVector(R, sg2 * k); B1.position.addScaledVector(R, -sg2 * k);
            }
          }
          const pk = smooth(clamp((t - T.pour0) / 0.6, 0, 1)) * (1 - smooth(clamp((t - T.pour1) / 0.6, 0, 1)));
          if (pk > 0) { setArm(w2.R, ARM.carry.map((v, i) => lerp(v, ARM.pour[i], pk)), -1); w2.lean.rotation.x = POUR_LEAN * pk; } else w2.lean.rotation.x = 0;
          w2.g.updateMatrixWorld(true);
          QT.setFromAxisAngle(AX.set(Math.cos(w2.g.rotation.y), 0, -Math.sin(w2.g.rotation.y)), TILT * pk);
          gripAlign(w2.R, QT);   // HAND_SDF_MERGE_B2
          w2.R.grip.getWorldQuaternion(QG).invert();
          D2.wjug.quaternion.copy(QG).multiply(QT);
          D2.wjug.position.copy(NECK).applyQuaternion(QT).applyQuaternion(QG);
          D2.wjug.updateMatrixWorld(true);
          D2.wwine.visible = false;
          // WINE_INTO_BOWL_420 (the user 24.11.2026: "היין לא נשפך לספל"): the wine's stream from the jug's mouth INTO the eastern bowl (of the
          // wine, x 43.95 beside the water's 43.05) - until now straight down from the mouth, beside the bowl
          if (pk > 0.92) {
            const m = D2.wjug.localToWorld(V1.copy(MOUTH)), E = AW(43.95, 9.4), by = bowlY() + 0.12, dv = new Vector3(E[0] - m.x, by - m.y, E[1] - m.z), h = Math.max(0.05, dv.length());
            D2.wwine.visible = true; D2.wwine.position.set((m.x + E[0]) / 2, (m.y + by) / 2, (m.z + E[1]) / 2); D2.wwine.scale.set(1, h, 1);
            D2.wwine.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), dv.multiplyScalar(-1 / h));
          }
        }
        // the deputy on the horn with the sudar ("הסגן עומד על הקרן והסודרים בידו", Tamid 7:3) - there from the start; he waves while they pour
        {
          const [hx, hz] = AW(42.0, 10.0);
          if (SHL.hornK !== hz) { SHL.hornK = hz; let hy = -Infinity; for (const [dx, dz2] of [[0, 0], [0.25, 0.25], [-0.25, 0.25], [0.25, -0.25], [-0.25, -0.25]]) hy = Math.max(hy, groundY(hx + dx, hz + dz2, 40)); SHL.hornY = isFinite(hy) ? hy : LV.KOH + 10; }
          const S2 = D2.sg;
          S2.g.visible = true;
          S2.g.position.set(hx, SHL.hornY, hz); S2.g.rotation.y = Math.PI / 2 + 0.35;
          const wave = smooth(clamp((t - T.pour0 + 0.7) / 0.5, 0, 1)) * (1 - smooth(clamp((t - T.pour1 - 0.4) / 0.5, 0, 1)));
          setArm(S2.R, ARM.rest.map((v, i) => lerp(v, [-2.85, 0.18, -0.15][i], wave)), -1);
          setArm(S2.L, ARM.rest, 1);
          S2.fl.position.z = S2.fr.position.z = 0; S2.lean.position.y = 0; S2.lean.rotation.x = 0;
          if (D2.sud.userData.tick) D2.sud.userData.tick(t, wave);
        }
        // the Levites on the duchan; the streams to the shitin while they pour
        D2.duch.visible = true;
        D2.flMus.play(performance.now() / 200, smooth(clamp((t - T.top1) / 1.2, 0, 1)) * (1 - smooth(clamp((t - T.end + 1.2) / 1.2, 0, 1))));   // LEVI_HANDS_702: מנגנים בשעת הניסוך; לפני כן - החליל לפני החזה
        const pourOn = t >= T.pour0 + 0.3 && t < T.pour1 + 0.3;
        D2.shit.visible = pourOn;
        if (pourOn) for (const st2 of D2.shit.children) { const q = AW(st2.userData.bx, 9.4); st2.position.set(q[0], LV.KOH + 1.55, q[1]); }   // (YOSE_ALTAR_701: ובמזבח הראשון של רבי יוסי - מתחת לספלים שלו; עד כאן ירדו שם באוויר, ליד המזבח)
        // the corner as glass while the streams go down (the place "ספלי הניסוך" shows it so)
        const FS2 = SH.features && SH.features.sfalimSee, want = t >= T.top1 && t < T.end;
        if (FS2 && SHL.glass !== want) { if (want && !FS2.isOn()) { FS2.on(); SHL.glassOurs = true; } else if (!want && SHL.glassOurs) { FS2.off(); SHL.glassOurs = false; } SHL.glass = want; }
      };
      // ---- the eye's keys for the walk engine: the eye above, every tenth of a second (Catmull-Rom through them gives it back)
      const keys = () => { const out = []; for (let k = 0, n = Math.ceil(T.end / 0.05); k <= n; k++) { const t = Math.min(T.end, k * 0.05); const [e, l] = camAt(t); out.push([+t.toFixed(3), e, l]); } return out; };
      const capsOf = () => [
        [0, "״נסוך המים כיצד. צלוחית של זהב מחזקת שלשת לגים היה ממלא מן השלוח״ (סוכה ד, ט)"],
        [1.2, "״ועמדו שני כהנים בשער העליון שיורד מעזרת ישראל לעזרת נשים, ושתי חצוצרות בידיהן... תקעו והריעו ותקעו״ (סוכה ה, ד)"],
        [T.walk0 + 0.4, "״היו תוקעין והולכין, עד שמגיעין לשער היוצא מזרח״ (סוכה ה, ד)"],
        [T.decl0 - 0.2, "״הגיעו לשער היוצא ממזרח, הפכו פניהן למערב, ואמרו... ואנו ליה עינינו״ (סוכה ה, ד)"],
        [T.decl1 + 0.2, "ויוצאים מהר הבית בשערי חולדה שבדרום — ״שני שערי חלדה מן הדרום, משמשין כניסה ויציאה״ (מדות א, ג); ביציאה מחלקים לפידים — כפי שהובא בחלמיש"],
        [T.chulda - 0.6, "יורדים בכבש שלפני שער חולדה — ״ואלו שערי חולדה שבדרום הנם בגובה העיר היורד לשילוח״ (מעשי למלך, בשם מהרי״ט)"],
        [T.rampF, "ומרגלי הכבש דרומה ודרומה־מערבה אל השילוח — הדרך ומקום המעיין בחירת מודל"],
        [T.rim1 - 0.4, "המים נובעים בתוך הסלע בקול גדול, ויוצאים בפתח קטן — ״שילוח היה מוציא מים כאיסר״ (ירושלמי סוכה ה, ו); ״היה ממלא מן השלוח״ (סוכה ד, ט)"],
        [T.back0 + 0.6, "״בעוד השחר עומד לעלות, שבה התהלוכה ועולה בכבש הדרומי של הר הבית״ — כפי שהובא בחלמיש; ״שני שערי חלדה מן הדרום, משמשין כניסה ויציאה״ (מידות א, ג)"],
        [T.wg0 - 0.4, "״הגיעו לשער המים, תקעו והריעו ותקעו״ (סוכה ד, ט). ״ולמה נקרא שמו שער המים. שבו מכניסין צלוחית של מים של נסוך בחג״ (מידות ב, ו)"],
        [T.foot - 0.4, "״עלה בכבש ופנה לשמאלו, שני ספלים של כסף היו שם״ (סוכה ד, ט)"],
        [T.top1 - 0.6, "״הסגן עומד על הקרן והסודרים בידו״ (תמיד ז, ג); ״וסודרין — הם דגלים״ (פירוש המשניות לרמב״ם)"],
        [T.pour0 - 0.3, "״מערבי של מים, מזרחי של יין״; ״ולמנסך אומרים לו, הגבה ידך״ (סוכה ד, ט); ״ושני כהנים עומדים על שלחן החלבים ושתי חצוצרות של כסף בידם״ (תמיד ז, ג)"],
        [T.pour0 + 2.0, "״והניף הסגן בסודרין... ודברו הלוים בשיר״ (תמיד ז, ג); ״ובשנים עשר יום בשנה החליל מכה לפני המזבח... ובשמונת ימי החג״ (ערכין ב, ג); היין והמים יורדים בנקבים אל השיתין"]
      ];
      // the legs, the timeline and the floor tables (built once the spring is there; again if the altar's place moved)
      const prime = () => {
        seePool();
        const key = altDz() + "," + (SH.altarMeasures ? SH.altarMeasures.mode : "") + "," + (SHL.offP ? SHL.offP.x : 0);
        if (!SHL.L || SHL.Lkey !== key) {
          SHL.L = mkLegs(); SHL.Lkey = key;
          TL = mkTimeline(SHL.L); T = TL.T;
          const L = SHL.L;
          SHL.fillList = [[L.OUT, 0, L.OUT.N - 1], [L.OUT, -3, Math.round(L.S_TG / STEP) + 8], [L.OUT, 3, Math.round(L.S_TG / STEP) + 8], [L.BACK, 0, L.BACK.N - 1], [L.IN, 0, L.IN.N - 1], [L.WINE, 0, L.WINE.N - 1]];
          // the first part of the out way at once (he stands for the opening): the court, the steps and the women's court
          L.OUT.fill(0, Math.round(30 / STEP)); L.OUT.fill(-3, Math.round(30 / STEP)); L.OUT.fill(3, Math.round(30 / STEP));
        }
        const D2 = buildDemo();
        try { buildRoute(D2, SHL.L); } catch (e) { console.warn("[shiloach route]", e && e.message); }   // ROUTE_CROWD_B2
        return D2;
      };
      const finish = () => {
        SHL.run = false;
        if (SHL.D) SHL.D.DG.visible = false;
        if (SHL.night && SH.nightKit) { SH.nightKit.end(); SHL.night = false; }
        if (SHL.glassOurs) { const FS2 = SH.features && SH.features.sfalimSee; if (FS2) FS2.off(); SHL.glassOurs = false; SHL.glass = false; }
        streamTo(SHL.SP.base || 0);
        if (SHL.kit) SHL.kit.setLit(0);
        eznLeaves(0);   // EZN_GATE_G: the gate as it was
        const sv = SHL.saved;
        if (sv && sv.lg) sv.lg.visible = sv.labels;
        if (sv && sv.view && SH.viewLimits) SH.viewLimits.back(sv.view);   // the view's limits as they were
        if (seen) SH.camLow = Y0 - 3; else delete SH.camLow;   // SHILOACH_WEST_B2: the valley stays open to the eye once the spring is built
        SHL.saved = null;
      };
      // EZN_GATE_G: the women's court's eastern gate - "הגיעו לשער היוצא ממזרח" (Sukkah 5:4). If its two gold leaves stand less than 1.1 radian
      // open (in 30-courts.js they stood 0.3 ajar - almost shut), they open wide into the court while the procession comes, and at the end go
      // back to the very angle they had (read from the leaves at the start - so whatever angle that module gives them)
      const EZN = { m: null, base: null, k: 0 };
      const eznRead = () => {   // at each start: the leaves' places and their opening now
        if (EZN.m === null) {
          EZN.m = false;
          ctx2.root.traverse((o) => { if (EZN.m || !o.isInstancedMesh || o.count !== 2) return; const m = new Matrix4(), p = new Vector3(); o.getMatrixAt(0, m); p.setFromMatrixPosition(m); if (Math.abs(p.x - 228.5) < 0.01 && Math.abs(p.y - 6) < 0.01 && Math.abs(Math.abs(p.z) - 5) < 0.01) EZN.m = o; });
        }
        if (!EZN.m) return;
        EZN.base = [0, 1].map((i) => {
          const m = new Matrix4(); EZN.m.getMatrixAt(i, m);
          const p = new Vector3().setFromMatrixPosition(m), e = m.elements, a = Math.atan2(e[8], e[0]), sg = p.z < 0 ? -1 : 1;
          let open = sg < 0 ? -a : a - Math.PI; while (open > Math.PI) open -= 2 * Math.PI; while (open < -Math.PI) open += 2 * Math.PI;
          return { p, a, sg, open, to: open < 1.1 ? 1.4 : open };
        });
        EZN.k = 0;
      };
      const eznLeaves = (k) => {
        if (!EZN.m || !EZN.base || Math.abs(EZN.k - k) < 1e-4) return;
        EZN.k = k;
        const m = new Matrix4();
        EZN.base.forEach((b, i) => { m.makeRotationY(b.a + b.sg * (b.to - b.open) * k); m.setPosition(b.p); EZN.m.setMatrixAt(i, m); });
        EZN.m.instanceMatrix.needsUpdate = true;
        EZN.m.boundingSphere = null; EZN.m.boundingBox = null;   // (the rays and the culling take the open leaves)
      };
      const goldEnv = (D2) => {   // GOLD_FLASK_G ("צלוחית של זהב", Sukkah 4:9 - 56:48): at night the scene has no environment map (55-payis.js), and a
        // metal without one is drawn dark brown - the gold keeps the day's reflections as its own map, and a faint warm glow of its own
        const env = ctx2.scene && ctx2.scene.environment;
        if (env && D2.gold && D2.gold.envMap !== env) { D2.gold.envMap = env; D2.gold.envMapIntensity = 1.15; D2.gold.needsUpdate = true; }
        if (D2.gold && !D2.gold.userData.glowG) { D2.gold.emissive.setHex(0x3a2806); D2.gold.emissiveIntensity = 0.55; D2.gold.userData.glowG = true; }
      };
      const start = () => {
        const Wk = SH.walk;
        if (!Wk || !K || !FIG) return false;
        if (fnc(SH.stopDemos)) SH.stopDemos("shiloachDemo");
        const D2 = prime();
        goldEnv(D2);
        eznRead();   // EZN_GATE_G
        for (const f of [D2.p, D2.t1, D2.t2, D2.t3, D2.t4, D2.t5, D2.t6, D2.w, D2.sg].filter(Boolean)) f.sash.material = (SH.tamid && SH.tamid.belt === "white") ? K.mSashWhite : K.mSashDyed;
        let lg = null;
        try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
        SHL.saved = { lg, labels: lg ? lg.visible : true, view: SH.viewLimits ? SH.viewLimits.get() : null };
        if (lg) lg.visible = false;
        // the eye goes down to the Shiloach, far from the mount and under its ground: the view's limits are widened for the walk
        if (SH.viewLimits) SH.viewLimits.include([SHL.POOL[0], Y0 - 1, SHL.POOL[1] + 10]);
        SH.camLow = Y0 - 3;
        SHL.night = !!(SH.nightKit && SH.nightKit.begin());   // SHILOACH_CHALAMISH_B2: at night, by torches (pp. 11-14)
        SHL.glass = false; SHL.glassOurs = false;
        D2.ys.clear();   // YS_FRESH_701 (הסריקה הכללית, 23.12.2026): הגבהים שתחת הרגליים נמדדים מחדש בכל הפעלה. עד כאן נשמרו מן ההפעלה הקודמת, ומי שהחליף בינתיים את מקום המזבח או את מידתו ראה את הכהן עולה בכבש שבמקום הקודם, וצונח
        D2.DG.visible = true;
        SHL.run = true;
        apply(0);
        // LIB_STUTTER_501: החומרים של מה שיופיע בהמשך ההדגמה (הנרות, הכד, המים, הניסוך) מהודרים כבר עכשיו, ברקע ובמקביל - ולא ברגע
        // שהם מופיעים, שבו כל הידור עצר את התנועה
        try { const R = ctx2.renderer; if (R && typeof R.compileAsync === "function") R.compileAsync(D2.DG, ctx2.camera, ctx2.scene).catch(() => {}); } catch (_) {}   // (של ההדגמה בלבד, עם האורות של הסצנה)
        Wk.run(keys(), capsOf(), finish);
        return true;
      };
      const stop = () => { if (!SHL.run) return; const Wk = SH.walk; if (Wk && Wk.on) Wk.stop(); else finish(); };
      let sndT = -1;
      if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => {
        // FABLE_SCAN_500 F20 (הסריקה האחרונה, 9.12.2026): בלי תפילין בהדגמת ניסוך המים - חג הסוכות, והיציאה לשילוח בלילה (הכלל של
        // המשתמש: אין תפילין בשבת, ביום טוב, בחול המועד ובלילה). עד עכשיו הלוי שעל המעיין נראה בתפילין. כמו בבית ראשון
        // (59-parallels.js, "shiloach1"): הסיבה "shiloach" ב-SH.tefOff כל זמן שההדגמה רצה או מוצגת
        { const TO = SH.tefOff || (SH.tefOff = new Set()); if (SHL.run || (SHL.D && SHL.D.DG && SHL.D.DG.visible)) TO.add("shiloach"); else TO.delete("shiloach"); }
        if (!SHL.run) { sndT = -1; return; }
        const Wk = SH.walk, t = Wk && fnc(Wk.now) ? Math.max(0, Wk.now()) : 0;
        try { apply(t); } catch (e) { console.warn("[shiloach]", e && e.message); }
        // DEMO_HOUR_487 (376): they go out 04:45, the pouring 05:55 (with the limbs of the morning's Tamid) - model choices
        if (SH.demoHour && T && T.pour0 > 0) SH.demoHour.set(t <= T.pour0 ? 4.75 + (5 + 55 / 60 - 4.75) * t / T.pour0 : 5 + 55 / 60 + (t - T.pour0) / 240, t < T.pour0 - 1 ? "ניסוך המים — היציאה לשילוח" : "ניסוך המים", true);
        try {
          if (sndT >= 0 && t > sndT && fnc(SH.sfx)) {
            if (sndT < 0.8 && t >= 0.8) SH.sfx("trumpets");   // the opening, at the Nikanor gate
            // BLOW_WALK_420 (the user: "הכהנים לא תוקעים מהירידה במדרגות עד השער"; Sukkah 5:4 "היו תוקעין והולכין, עד שמגיעין לשער היוצא מזרח"):
            // one drawn blast from where they go down until the eastern gate (as the rejoicing's, TEKIA_LEGATO_G1)
            if (sndT < T.walk0 && t >= T.walk0) SH.sfx("trumpets", { pattern: "drawn", dur: Math.max(2, (T.decl0 + 0.3 - t) * ((SH && SH.demoSlow) || 1.5)) });   // BLOW_TO_GATE_441 (the user 25.11.2026: "תקיעה לא ממשיכה עד השער (ניסוך)"): until they reach the eastern gate (T.decl0) - it was T.out1, which the re-timing had dropped: NaN, and the sound's own default (20 s) ended the blast on the way
            for (const ts of [T.rim1 - 2.4, T.rim1 + 1.5, T.fill0 + 2.5]) if (sndT < ts && t >= ts) { if (SHL.kit) SHL.kit.roar(); }   // SHILOACH_KIT_B2: the kit's roar   // SPRING_ROAR_B2: "נובעים בקול גדול"
            if (sndT < T.fill0 + 0.4 && t >= T.fill0 + 0.4) SH.sfx("water", { dur: 2.2, gain: 0.7 });
            if (sndT < T.blow0 && t >= T.blow0) SH.sfx("trumpets");
            if (sndT < T.pour0 + 0.5 && t >= T.pour0 + 0.5) SH.sfx("water", { dur: 2.0, gain: 0.6 });
            if (sndT < T.pour0 && t >= T.pour0) SH.sfx("trumpets");   // ALTAR_BLOW_B2
          }
        } catch (_) {}
        sndT = t;
      });
      const walkEntry = () => (SH.demoStops || []).find((q) => q.id === "walk");
      (SH.demoStops || (SH.demoStops = [])).push({ id: "shiloachDemo", running: () => SHL.run, stop,
        pause: () => { const w = walkEntry(); if (w) w.pause(); }, resume: () => { const w = walkEntry(); if (w) w.resume(); },
        paused: () => { const w = walkEntry(); return !!(w && w.paused()); }, restart: () => { stop(); start(); } });
      const INFO = "**המשנה** (סוכה ד, ט): ״נסוך המים כיצד. צלוחית של זהב מחזקת שלשת לגים היה ממלא מן השלוח. הגיעו לשער המים, תקעו והריעו ותקעו. עלה בכבש ופנה לשמאלו, שני ספלים של כסף היו שם... מערבי של מים, מזרחי של יין... ולמנסך אומרים לו, הגבה ידך״; ובשבת (שם, י): ״היה ממלא מערב שבת חבית של זהב שאינה מקדשת, מן השלוח, ומניחה בלשכה״.\n" +
        "**שער המים** (מידות ב, ו): ״ולמה נקרא שמו שער המים. שבו מכניסין צלוחית של מים של נסוך בחג. רבי אליעזר בן יעקב אומר, ובו המים מפכים, ועתידין להיות יוצאין מתחת מפתן הבית״; וכן בתוספתא (סוכה ג, ג).\n" +
        "**שערי חולדה** (מידות א, ג): ״שני שערי חלדה מן הדרום, משמשין כניסה ויציאה״.\n" +
        "**השילוח** — תני, רבן שמעון בן גמליאל אומר: ״שילוח היה מוציא מים כאיסר. אמרו: נרחיבנו וירבו מימיו. הרחיבוהו ונתמעטו מימיו. חזרו וגדרוהו וחזר לכמות שהיה״ (ירושלמי סוכה ה, ו).\n" +
        "**מקום המעין**: מדרום להר הבית ולמטה ממנו, בצד הדרומי־מערבי. **מלבי״ם** (דברי הימים ב לג, יד): ״מערבה לגיחון. הוא בצד מערב ירושלים״; ושם (לב, ל): ״מערבה. כי ברכת השלח היה בצד מערב כמבואר בנחמיה ג׳״; ולפי ההקפה שלו בנחמיה ג — ברכת השלח בחלק הדרומי של הצד המערבי, קרוב לפינה הדרומית־מערבית. **מעשי למלך** (בית הבחירה ה, א), בשם מהרי״ט: ״ואלו שערי חולדה שבדרום הנם בגובה העיר היורד לשילוח, ומשם מכניסין צלוחית של מים בחג דרך שער המים״.\n**במודל:** אין מקור שמתאר את הדרך מהמקדש אל השילוח ואת מרחקו. המעין מצויר בתחתית העמק, כמאתיים אמה מדרום לחומה ומתחת לפינה הדרומית־מערבית של הר הבית, והשביל אליו יורד מרגלי הכבש שלפני שער חולדה המערבי דרומה ודרומה־מערבה — המקום המדויק והדרך הן בחירת מודל. הדרך בהדגמה — כפי שהיא מצוירת בחלמיש (״אלחנן וחיים שמחים בירושלים״, עמ׳ 10–14): בפתיחה שני כהנים תוקעים בשער ניקנור, יורדים במעלות ותוקעים בהליכה עד שער עזרת נשים, ושם הופכים פניהם למערב (סוכה ה, ד); משם עוברים את הר הבית ויוצאים בשער חולדה המערבי שבדרום (״שני שערי חלדה מן הדרום, משמשין כניסה ויציאה״ — מדות א, ג), ובלפידים יורדים בכבש שלפניו, ומרגליו דרומה ודרומה־מערבה אל מעין השילוח; ובחזרה, עם עלות השחר, ״עולה בכבש הדרומי של הר הבית״ ונכנסת בשער חולדה אל שער המים. במשנה נאמר רק ״הגיעו לשער המים״ — הדרך בחירת מודל; ההליכה מחוץ להר הבית מואצת. **הכבש הדרומי**: לפני שני שערי חולדה כבש משופע (במקום מדרגות) — כפי שהוא נקרא בחלמיש; שיפועו ורוחבו — בחירת מודל. **המעין**: המים נובעים בקול גדול ויוצאים בפתח קטן שבתחתית צוק — ״שילוח היה מוציא מים כאיסר״ (ירושלמי סוכה ה, ו) — ונופלים במפל לבן צר ישר אל בריכה טבעית שבין סלעים אפורים, ובה קצף ומערבולת; הכהן עומד על שפת הבריכה, לצד המפל, וממלא מתחת לזרם. כמו בחלמיש (עמ׳ 13): צוק כתום־חום, הרבה שרכים ושיחים, אור הלפידים ואור ירח כחלחל. צורת הצוק, רוחב המפל, הבריכה והצמחייה — בחירת מודל. **התוקעים בשעת הניסוך** — לשון המשנה (תמיד ז, ג): ״ושני כהנים עומדים על שלחן החלבים ושתי חצוצרות של כסף בידם, תקעו והריעו ותקעו״; **הרמב״ם** (כלי המקדש ז, ו): ״וכן תוקעין שלש למלוי המים שמנסכין בחג, ואין תוקעים למלוי המים בשבת. ותוקעין שלש על גבי המזבח בשעה שמנסכין המים״. במודל — על שלחן החלבים. **הסגן והסודר** — ״הסגן עומד על הקרן והסודרים בידו״, ״והניף הסגן בסודרין, והקיש בן ארזא בצלצל, ודברו הלוים בשיר״ (תמיד ז, ג); ״וסודרין — הם דגלים״ (פירוש המשניות לרמב״ם). בהדגמה כמאה איש הולכים בתהלוכה, והמון עומד משני צדי הדרך — בהר הבית ומחוצה לו. צורת הבריכה והסלע, הפתח, צורת הכד, מספר ההולכים והעומדים והלפידים, ומקומות התוקעים והסגן — בחירות מודל. בהדגמה הכהן ממלא את הכד מתחת לזרם, ומנסך ביד מורמת לתוך הספל המערבי, וכהן היין בספל המזרחי. בהדגמה דרך אחת רציפה: בשערים, במעיין ובעזרה — בקצב הליכה; בקטעים הארוכים ההליכה מואצת, והמבט עולה למעלה.";
      const REFS = [["סוכה ד, ט", { book: 56, index: 48 }], ["סוכה ד, י", { book: 56, index: 49 }], ["מדות ב, ו", "Mishnah_Middot.2.6"], ["מדות א, ג", "Mishnah_Middot.1.3"], ["רמב״ם כלי המקדש ז, ו", { book: 338, index: 107 }], ["תמיד ז, ג", { book: 88, index: 40 }], ["סוכה ה, ד", { book: 56, index: 54 }], ["מלבי״ם דברי הימים ב לג, יד — בצד מערב", { book: 3364, index: 971 }], ["מלבי״ם דברי הימים ב לב, ל — ברכת השלח", { book: 3364, index: 958 }], ["מלבי״ם נחמיה ג — צד המערב", { book: 3370, index: 81 }], ["מלבי״ם נחמיה ג — מי השלוח", { book: 3370, index: 85 }], ["מעשי למלך בית הבחירה ה, א — בשם מהרי״ט", { book: 4304, index: 349 }]];   // SHILOACH_WEST_B2
      SH.shiloach = { demo: start, stop, get T() { return T; }, info: INFO, refs: REFS, POOL: SHL.POOL, kit: () => SHL.kit,
        // (tests and pictures: the scene at second t, and the eye there)
        at: (t) => { const D2 = prime(); goldEnv(D2); D2.DG.visible = true; apply(t); return { Y0, cam: camAt(t) }; },
        cam: (t) => { prime(); return camAt(t); }, legs: () => { prime(); return SHL.L; }, D: () => SHL.D, terrainY, state: (t) => { prime(); const st = stateAt(t); return { leg: st.leg.name, s: st.s, v: st.v, tag: st.g.tag || null }; },
        leave: () => { if (SHL.D) SHL.D.DG.visible = false; }, dbg: () => ({ route: SHL.D && SHL.D.route ? SHL.D.route.userData.count : null, fol: SHL.D && SHL.D.fol ? SHL.D.fol.length : null, offF: SHL.offF, offP: SHL.offP, SP: { x: SHL.SP.x, y: SHL.SP.y, gy: SHL.SP.gy, zT: SHL.SP.zT }, standF: standF(), standP: standP(), bowl: BOWL(), bowlY: bowlY(), T, len: SHL.L ? { out: SHL.L.OUT.len, back: SHL.L.BACK.len, in: SHL.L.IN.len } : null }) };
      SH.modelButtons = SH.modelButtons || [];
      SH.modelButtons.push({
        id: "shiloachDemo", label: "הדגמה: ניסוך המים מן השילוח", labelOn: "עצור את ההדגמה", maxDist: 140,
        title: "״צלוחית של זהב מחזקת שלשת לגים היה ממלא מן השלוח. הגיעו לשער המים, תקעו והריעו ותקעו״ (סוכה ד, ט). ההדגמה: מעזרת ישראל דרך עזרת נשים, הר הבית ושער חולדה המערבי, ובכבש שלפניו אל השילוח; ממלא, חוזר באותה דרך אל שער המים, ומנסך בספל המערבי, ושני כהנים תוקעים על שלחן החלבים.",
        anchor: () => [SHL.POOL[0], Y0 + 9, SHL.POOL[1]],
        get: () => SHL.run,
        set: (on) => { if (on) start(); else stop(); }
      });
    }
    // ---------- SIMCHA_304 (the user, 19.11.2026 19:09: "תעשה הדגמה של שמחת בית השואבה / א: עם כל המרפסות של עזרת הנשים / ב: עם ----------
    // חסידים שהיו מרקדין, ושרים אשרי מי שלא חטא וכו' / ג: עם כל הנלוה"; 19:33: "1." - three balconies, north, south and east; "2. זיזים
    // קבועים תמיד הדגמה רק במתג"; "3. לפני העם - תוסיף מלא אנשים בגילאים שונים כולל ילדים במבנה הדמויות שעשית רק לא כהנים"; "4. ב" - the
    // trumpets and the Levites' instruments): THE REJOICING OF THE WATER-DRAWING. Every quotation read in the library (book:line):
    //  Mishnah Sukkah 5:1-4 (56:51-54); Middot 2:5 (89:16) "וחלקה היתה בראשונה, והקיפוה כצוצרה"; the Bavli, Sukkah 51b (108:1323) "מאי
    //  תיקון גדול? ... חלקה היתה בראשונה. והקיפוה גזוזטרא", 53a (1361: the three sayings; 1366: Rabban Shimon ben Gamliel), 53b (1376: "בעי
    //  רבי ירמיה: למעלה עשירית... תיקו"); the Tosefta, Sukkah 4:1 "עשו שלש גזוזטראות בעזרה כנגד שלש רוחות", 4:2-3, 4:5; the Rambam, Beit
    //  HaBechira 5:9 (337:84), Lulav 8:12-15; the Tiferet Yisrael, Sukkah 5 (772:516 "שהניחו קרשים עם מעקה סביב על הזיזין שיוצאין מהחומות
    //  סביב", 536 "לפני כל העם שעמדו סביב אצל החומות", 554 "לרצפת עזרת נשים") and Middot 2:5 (819:243 "תקרה בולטת מאמצע גובה כתליה");
    //  the Bartenura, Sukkah 5:4 "בארבע אבוקות או בשמונה, זורק זו ומקבל את זו".
    //  ALWAYS: the corbels (zizim) in the walls of the women's court - north, south and east (by its gate), between the chambers, at the
    //  middle of the walls' height. ONLY IN THE DEMONSTRATION (a switch, off by default: the place "שמחת בית השואבה — הדגמה" and the pill):
    //  the planks and the railing on them, the night, the golden lamps lit (SH.simchaDemo.drive), the people by the walls (men and boys of
    //  every age, in their own clothes - tm_people), the dancers with torches, Rabban Shimon ben Gamliel, the Levites on the fifteen steps
    //  with their instruments and the flute below them, the music (sfxLoop "simcha"), and at the cock's crow the two priests with the
    //  trumpets, from the upper gate to the gate that goes out to the east. MODEL CHOICES: the balconies' depth, the corbels' number and
    //  form, the number and places of the people, the dancers and the Levites, the music, the timing; the tenth step - see the card.
    await tm_yield();   // LOAD_SLICE_R10
    {
      const Y0 = LV.EZN, HB = 17, YB = Y0 + HB, DEP = 3.5, RAILH = 1.9, CXc = 161;
      const WN = -65, WS = 65, WE = 226;   // the walls' inner faces (30-courts.js: 5 thick, on z -+67.5 and x 228.5)
      const fnc = (f) => typeof f === "function";
      const SLOW = () => SH.demoSlow || 1.5;
      const noP = (o) => { o.userData.noPick = true; return o; };
      // ---- the corbels (always) and the planks with the railing (the demonstration) ----
      // a span: along x (the north and south walls) or z (the east wall); `w` the wall's face, `n` into the court; `part` - "j" only
      // when Josephus's gates of the north and the south stand (ctx2.shared.eznGates), "k" only when they do not, "e" the east's
      const SPANS = [
        { ax: "x", w: WN, n: 1, a: 133.5, b: 188.5, part: "k" }, { ax: "x", w: WN, n: 1, a: 133.5, b: 153, part: "j" }, { ax: "x", w: WN, n: 1, a: 169, b: 188.5, part: "j" },
        { ax: "x", w: WS, n: -1, a: 133.5, b: 188.5, part: "k" }, { ax: "x", w: WS, n: -1, a: 133.5, b: 153, part: "j" }, { ax: "x", w: WS, n: -1, a: 169, b: 188.5, part: "j" },
        { ax: "z", w: WE, n: -1, a: -27.5, b: -7.2, part: "e" }, { ax: "z", w: WE, n: -1, a: 7.2, b: 27.5, part: "e" }
      ];
      const zizG = grp("eznZizim", true), plankG = grp("eznGezuztra", false);
      (SH.walkLevels = SH.walkLevels || []).push({ b: [130, 227, -66, 66], t: "אתה על הגזוזטרא, מעל רצפת עזרת הנשים", y0: YB - 1, y1: YB + 2.5, on: () => plankG.visible });   // WALK_LEVEL_801
      const zizP = { k: new Group(), j: new Group(), e: new Group() }, plP = { k: new Group(), j: new Group(), e: new Group() };
      for (const k of ["k", "j", "e"]) { zizG.add(zizP[k]); plankG.add(plP[k]); }
      const zizGeo = (() => {   // the corbel's side: at the wall 1.5 high, out DEP - 0.2, its lower face rising to 0.45 under the top
        const sh = new Shape();
        sh.moveTo(0, 0); sh.lineTo(DEP - 0.2, 1.05); sh.lineTo(DEP - 0.2, 1.5); sh.lineTo(0, 1.5); sh.lineTo(0, 0);
        const g = new ExtrudeGeometry(sh, { depth: 0.6, bevelEnabled: false });
        g.translate(0, 0, -0.3);
        return g;
      })();
      // GALLERY_702: גזוזטרות של ממש - רצפת קרשים, עמודי מעקה מסותתים, מאחזים מעוגלי שפה וספסל על רגליים, בסיבי עץ (עד כאן תיבות בצבע אחד)
      const wood = (M2.cedar || new MeshStandardMaterial({ color: 0x8a6a46, roughness: 0.85 })).clone(); if (M2.cedar) wood.color.multiplyScalar(1.25);
      const m4z = new Matrix4(), qz = new Quaternion(), vz = new Vector3(), sz1 = new Vector3(1, 1, 1), upY = new Vector3(0, 1, 0);
      for (const S of SPANS) {
        const L = S.b - S.a, nC = Math.max(2, Math.round(L / 2.5)), sp = L / nC;
        const yaw = S.ax === "x" ? (S.n > 0 ? -Math.PI / 2 : Math.PI / 2) : Math.PI;   // the corbel's local +x into the court
        const at = (u, out) => (S.ax === "x" ? [u, S.w + S.n * out] : [S.w + S.n * out, u]);
        const zi = new InstancedMesh(zizGeo, M2.stoneLight, nC);
        qz.setFromAxisAngle(upY, yaw);
        for (let i = 0; i < nC; i++) { const [x, z] = at(S.a + (i + 0.5) * sp, 0); m4z.compose(vz.set(x, YB - 1.5, z), qz, sz1); zi.setMatrixAt(i, m4z); }
        zi.instanceMatrix.needsUpdate = true;
        zi.castShadow = true; zi.receiveShadow = true;
        zizP[S.part].add(noP(zi));
        // the planks on them, and the railing at their outer edge (posts over the corbels, two rails, the two ends closed to the wall)
        const mid = at((S.a + S.b) / 2, DEP / 2);
        const nB = Math.max(3, Math.round(L / 0.62)), bw = L / nB, pl = new InstancedMesh(S.ax === "x" ? tm_plank(bw - 0.025, 0.2, DEP) : tm_plank(DEP, 0.2, bw - 0.025), wood, nB);
        for (let i = 0; i < nB; i++) { const [x, z] = at(S.a + (i + 0.5) * bw, DEP / 2 + 0.025 * Math.sin(i * 2.7)); m4z.compose(vz.set(x, YB + 0.105 + 0.012 * Math.sin(i * 1.9), z), qz.identity(), sz1); pl.setMatrixAt(i, m4z); }
        pl.instanceMatrix.needsUpdate = true; pl.castShadow = pl.receiveShadow = true;
        plP[S.part].add(noP(pl));
        const posts = new InstancedMesh(tm_vkLathe([[0.002, 0], [0.1, 0], [0.1, 0.12], [0.078, 0.15], [0.062, 0.2], [0.072, 0.3], [0.085, RAILH * 0.42], [0.066, RAILH * 0.62], [0.056, RAILH * 0.82], [0.076, RAILH - 0.1], [0.09, RAILH - 0.06], [0.09, RAILH], [0.002, RAILH]], 10).translate(0, -RAILH / 2, 0), wood, nC + 1);
        for (let i = 0; i <= nC; i++) { const [x, z] = at(S.a + Math.min(L - 0.09, Math.max(0.09, i * sp)), DEP - 0.12); m4z.compose(vz.set(x, YB + 0.22 + RAILH / 2, z), qz.identity(), sz1); posts.setMatrixAt(i, m4z); }
        posts.instanceMatrix.needsUpdate = true;
        plP[S.part].add(noP(posts));
        for (const h of [RAILH * 0.5, RAILH]) {
          const r = at((S.a + S.b) / 2, DEP - 0.12);
          const rail = new Mesh(S.ax === "x" ? tm_plank(L, 0.14, h > RAILH * 0.7 ? 0.2 : 0.12) : tm_plank(h > RAILH * 0.7 ? 0.2 : 0.12, 0.14, L), wood);
          rail.position.set(r[0], YB + 0.22 + h, r[1]);
          plP[S.part].add(noP(rail));
          for (const u of [S.a + 0.07, S.b - 0.07]) {
            const e = at(u, (DEP - 0.12) / 2);
            const end = new Mesh(S.ax === "x" ? tm_plank(0.14, 0.14, DEP - 0.12) : tm_plank(DEP - 0.12, 0.14, 0.14), wood);
            end.position.set(e[0], YB + 0.22 + h, e[1]);
            plP[S.part].add(noP(end));
          }
        }
      }
      // HAKHEL_488 (the user, 8.12.2026 19:35: "תעמיד על הגזוזטראות - ואם כך תוסיף נשים גם בהדגמת שמחת בית השואבה"): THE WOMEN on the north
      // and the south balconies - "והתקינו שיהו נשים יושבות מלמעלה ואנשים מלמטה" (Sukkah 51b, 108:1323): a bench along the wall, a row sitting
      // on it and a row standing before them at the railing, girls among them; in the people kit's "woman" (her dress to the feet, long sleeves,
      // a kerchief over all her hair), as plain figures only (minLv 1), far from every eye of the demonstrations (the two priests' way and the
      // dancers keep to the court's middle). Built when the planks are first shown (this demonstration, and Hakhel - 57-hakhel.js).
      // MODEL CHOICES: their number, rows and colours. HAKHEL_EAST_488 (the user, 20:20, of Hakhel: "פה אין נשים"; 20:48: "תוסיף גם
      // בגזוזתרה המזרחית" - in the rejoicing too): on the east balcony too (eastW); in the rejoicing the eye that follows the two priests
      // to the east gate keeps 18 amot behind them there (OFF below), so that it stays 20 amot and more from them (the user's rule)
      let womenB = false;
      const eastW = new Group(); eastW.visible = false; plP.e.add(eastW);
      const women = () => {
        if (womenB) return;
        womenB = true;
        let PPw = null;
        try { PPw = tm_people(ctx2); } catch (_) { return; }
        const COLW = [0x2c3440, 0x3b2f2a, 0x2a2a2e, 0x34402f, 0x40342c, 0x463a4e, 0x30383a, 0x3e3a32];
        let ci = 0;
        for (const S of SPANS) {
          const X = S.ax === "x", L = S.b - S.a, yaw = X ? (S.n > 0 ? 0 : Math.PI) : (S.n > 0 ? Math.PI / 2 : -Math.PI / 2), y = YB + 0.22, par = X ? plP[S.part] : eastW;
          const P = (u, off) => (X ? [u, S.w + S.n * off] : [S.w + S.n * off, u]);   // (along the span, out from the wall)
          const bench = new Mesh(tm_benchG(L - 0.4, 0.5, 0.9), wood); if (X) bench.rotation.y = Math.PI / 2;
          { const q = P((S.a + S.b) / 2, 0.4); bench.position.set(q[0], y, q[1]); } bench.castShadow = true;
          par.add(noP(bench));
          const rows = [[], [], []], stand = [], girls = [];
          let i = 0;
          for (let u = S.a + 0.6; u < S.b - 0.5; u += 0.8, i++) {
            rows[i % 3].push([...P(u, 0.42), yaw]);
            if (i % 5 === 2) girls.push([...P(u + 0.4, 2.6), yaw]); else stand.push([...P(u + 0.4, 2.55), yaw]);
          }
          try {
            for (let k = 0; k < 3; k++) if (rows[k].length) PPw.crowd(par, rows[k], { y: y + 0.9, s: 1.35, pose: "bench", seat: 0.9, fwd: 0.22, kind: "woman", robe: COLW[ci++ % COLW.length], name: "eznWomen", minLv: 1 });
            const st = stand;
            for (let k = 0; k < 3; k++) { const part = st.filter((_, j) => j % 3 === k); if (part.length) PPw.crowd(par, part, { y, s: 1.35, pose: "stand", kind: "woman", robe: COLW[ci++ % COLW.length], name: "eznWomen", minLv: 1 }); }
            if (girls.length) PPw.crowd(par, girls, { y, s: 0.9, pose: "stand", kind: "woman", robe: COLW[ci++ % COLW.length], name: "eznWomen", minLv: 1 });
          } catch (e) { console.warn("[women]", e && e.message); }
        }
      };
      // which spans stand: Josephus's gates in the middle of the north and the south walls cut those balconies; Rabbenu Shemaya's low
      // east wall (20-mount.js / 30-courts.js, the layer ewShemayaEzn) has no corbels; the planks only while the demonstration runs
      let demoOn = false, syncK = "";
      const sync = () => {
        const j = !!(SH.eznGates && SH.eznGates.josephus), lowE = !!(ctx2.layers.ewShemayaEzn && ctx2.layers.ewShemayaEzn.visible);
        const k = (j ? "j" : "k") + (lowE ? "L" : "H") + (demoOn ? "1" : "0");
        if (k === syncK) return;
        syncK = k;
        zizP.k.visible = !j; zizP.j.visible = j; zizP.e.visible = !lowE;
        plP.k.visible = !j; plP.j.visible = j; plP.e.visible = !lowE;
        plankG.visible = demoOn;
        if (demoOn) women();
        eastW.visible = demoOn;
      };
      sync();
      // HAKHEL_488: the planks for another demonstration of the festival (57-hakhel.js - Hakhel is in the festival's first day of the
      // intermediate days, when the balconies stand: "שהנשים רואות מלמעלן")
      SH.eznGezuztra = { set(on) { demoOn = !!on; syncK = ""; sync(); }, get on() { return demoOn; }, SPANS, YB, DEP };
      lbl("הזיזים — לגזוזטרא של שמחת בית השואבה (תפארת ישראל, סוכה ה, ב)", 161, YB + 4.2, WN + 3, 1.3, "eznZizim");
      // ---- the demonstration's group (built at its first start) ----
      const DG = grp("simchaShoeva", false); DG.userData.noFire = true;   // TORCH_GLARE_702: האבוקות של הרוקדים אינן מדורות של הלילה (מנורות הזהב - כמו שהיו)
      const silver = tm_silver();   // SILVER_SEEN_702
      const pitch = new MeshStandardMaterial({ color: 0x2a1c12, roughness: 0.9, emissive: 0x3a1206, emissiveIntensity: 0.6 });
      const T0 = SH.simchaDemo && SH.simchaDemo.tex ? SH.simchaDemo.tex : null;
      const flameM = T0 ? new SpriteMaterial({ map: T0.flame, transparent: true, depthWrite: false, blending: AdditiveBlending }) : null;
      const haloM = T0 ? new SpriteMaterial({ map: T0.halo, transparent: true, depthWrite: false, blending: AdditiveBlending, opacity: 0.35 }) : null;   // TORCH_GLARE_702
      const FLS = [];   // every torch's flame (they flicker)
      // TORCH_702: מקל של ענף - לא ישר לגמרי, ובו שני מפרקים; ובראשו סמרטוטים כרוכים וטבולים, קשורים בחוט (עד כאן - גליל שש צלעות ועליו גליל). המידות - כמו שהיו
      const stickG = tm_woodUV(tm_ringBody([[0.01, 0], [0.05, 0.004], [0.058, 0.03], [0.056, 0.3], [0.064, 0.42], [0.055, 0.52], [0.052, 0.9], [0.06, 1.02], [0.05, 1.12], [0.046, 1.6], [0.01, 1.61]], 9, () => 1, (q, a, u) => { q[0] += 0.012 * Math.sin(u * 7); q[2] += 0.009 * Math.cos(u * 9); }, [1, 1]), 0.1, 1.6, 0.1);
      const headG = tm_mgI([tm_ringBody([[0.01, 1.545], [0.05, 1.55], [0.078, 1.59], [0.1, 1.65], [0.113, 1.72], [0.115, 1.78], [0.103, 1.84], [0.07, 1.885], [0.01, 1.9]], 20, (a, u, i) => 1 + 0.075 * Math.sin(3 * a + i * 2.4) + 0.04 * Math.sin(7 * a - i * 1.7), null, [2, 2]), ...[1.575, 1.66, 1.75].map((y, i) => new TorusGeometry([0.072, 0.112, 0.12][i], 0.011, 5, 18).rotateX(Math.PI / 2 + 0.16 * (i - 1)).translate(0, y, 0))]);
      // a torch: the stick, its pitch-head and the fire on it - LIVE_FIRE_304 (the user, 20:43: "האש בלפידים צריכה להיות ממש חיה. אש
      // אש אמיתית"): the altar's live fire (40-altar.js, ctx2.shared.liveFlame), and round it a warm glow; its foot at the group's origin
      const torch = (big, fy = 2.25) => {
        const g = new Group();
        g.add(noP(new Mesh(stickG, wood)));
        g.add(noP(new Mesh(headG, pitch)));
        const live = fnc(SH.liveFlame) ? SH.liveFlame(g, 0, 1.8, 0, big ? 0.2 : 0.17, big ? 0.95 : 0.8, 1.0) : null;
        if (live) noP(torchBody(live));   // TORCH_GLARE_702: האש נראית גם מול הרצפה המוארת
        else if (flameM) {   // (only where the live fire is missing: the soft sprite of before)
          const f = new Sprite(flameM); f.position.set(0, fy, 0); f.scale.set(0.55, 1.05, 1); f.renderOrder = 9; noP(f); g.add(f);
          f.userData.ph = FLS.length * 1.7; f.userData.k = 1; FLS.push(f);
        }
        if (haloM) { const h = new Sprite(haloM); h.position.set(0, 2.2, 0); h.scale.setScalar(big ? 2.9 : 1.95); h.renderOrder = 8; noP(h); g.add(h); }
        return g;
      };
      // the fifteen steps (30-courts.js): the Rambam's half discs (the default) - step k (1 the lowest) is the ring of radius 22 - k/2 ..
      // 22.5 - k/2 round (96, 0), its face at 6 + k/2; the Rid's straight steps - step k from x 96 + (15 - k)/2 to 96 + (16 - k)/2
      const ridSteps = () => !!(SH.steps15 && SH.steps15.mode === "rid");
      // the light (the user, 20:44: "התאורה, משהו חשוך, אמנם זה לילה, אבל עדיין צריך לראות מה קורה שם"): three phases of the night
      // kit (55-payis.js NIGHT) of its own - a clear night until the lamps are lit; then "ולא היתה חצר בירושלים שאינה מאירה מאור בית
      // השואבה" (Sukkah 5:3), warm and strong; at the cock's crow, the first grey of the dawn. Their values - model choices
      { const NK = SH.nightKit;
        if (NK && NK.P && !NK.P.simchaNight) Object.assign(NK.P, {
          simchaNight: { el: -16, az: 0.15, sunI: 0.75, sunC: 0xa3b5e2, hemI: 1.95, hemC: 0x96a6d6, gndC: 0x4d5578, fog: 0x0a0f1c, exp: 1.1 },
          simchaLit: { el: -16, az: 0.15, sunI: 1.35, sunC: 0xffc67c, hemI: 3.4, hemC: 0xffc88a, gndC: 0x8c6a3c, fog: 0x1c140a, exp: 1.32 },   // LIT_STRONG_482 (the user, 2.12.2026: "ירושלים מואר צריך להיות תאורה ממש חזקה בצבע של אור נרות (כמו היום רק חזק יותר)"): about twice the light, the same lamp-light colour (sunI 0.7, hemI 2.0, exp 1.08 until now)
          simchaDawn: { el: -5, az: 0.15, sunI: 0.95, sunC: 0xd9d6e8, hemI: 2.2, hemC: 0xc8c6d6, gndC: 0x5e5a60, fog: 0x2c3044, exp: 1.1 } }); }
      const stepY = (x, z, rid) => {
        const r = rid ? x - 96 : Math.hypot(x - 96, z);
        if (rid) { if (r <= 0.5) return 13.5; if (r >= 7.5) return Y0; return Y0 + 0.5 * (16 - Math.ceil(r / 0.5)); }
        if (r <= 15) return 13.5; if (r >= 22) return Y0; return Y0 + 0.5 * Math.min(15, Math.floor((22 - r) / 0.5) + 1);
      };
      // the golden lamps (above) - SIMCHA_LAMPS_B2: where they stand now (in the court, or in the corner chambers with the roofing "in the
      // name of Rav Chaim Kanievsky"); the crowd is laid out round them, and laid out again when they move (B.crowdKey)
      const lampSpots = () => (SH.simchaLamps && typeof SH.simchaLamps.spots === "function" ? SH.simchaLamps.spots() : [[155, -20], [173, -20], [155, 20], [173, 20]]);
      const lampKey = () => JSON.stringify(lampSpots()) + "|" + (SH.eznRoof && SH.eznRoof.on ? "r" : "");
      const DR = 8.2, NDANCE = 14;
      // ---- MUSICIANS_305 (the user, 21:08: "צריך גם לעשות את הלוויים מנגנים... אם הם מנגנים, לא יכולים לעמוד כמו פסלים"; 21:10:
      // "ידיים של הכוהנים תופסות את החצוצרה, אי אפשר בלי"): THE MUSICIANS' KIT. A musician is a figure of tm_people without its own
      // arms (crowd o.arms: false); every frame his arms (PP.rig) and his instrument are set: the instrument in his hands, the hands at
      // their work in time with the music, the body swaying a little with it. All in the figure's own units (its scale 1.4 - an amah
      // is 0.714; the face to +z, the left at +x). Until 2.0.13 the Levites and the flutes stood still, their instruments standing
      // before them, and the priests' trumpets moved before their mouths without hands. The instruments' forms and the motions -
      // model choices.
      const MUS = tm_musicKit(ctx2, wood, silver);   // MUSIC_KIT_702: shared/frag/music-kit.js
      let B = null;
      const build = () => {
        if (B) return B;
        const PP = tm_people(ctx2);
        B = { dancers: [], jug: [], lev: {}, koh: [], rsbg: null };
        // ---- the people: men and boys of every age, the whole court full ("לפני כל העם שעמדו סביב אצל החומות", the Tiferet Yisrael; the
        //      user, 20:44: "צריך להיות ממש צפוף בכל העזרה הזאת"), their faces to the middle, the children rather in front; free: the
        //      dancers' ring, the lamps and their ladders, the steps and the Levites, the two flutes, the priests' way to the east gate,
        //      the lesser Sanhedrin's chamber and the four chambers. In cells of 13 amot, three crowds each (men; youths; children),
        //      their plainer levels sooner than the kit's (lodK 2.2: PEOPLE_LOD_304)
        const crowdG = new Group(); crowdG.name = "simchaCrowd"; DG.add(crowdG);
        const fillCrowd = () => {   // SIMCHA_LAMPS_B2: the people's layout, again when the lamps have moved
        for (const child of crowdG.children.slice()) {
          const crowd = child.userData.crowd;
          if (crowd) crowd.dispose();
        }
        crowdG.clear();
        const SPOTS = lampSpots(), COLS = SH.eznRoof && SH.eznRoof.on && Array.isArray(SH.eznRoof.cols) ? SH.eznRoof.cols : [];
        B.crowdKey = lampKey();
        const free = (x, z) => {
          if (x < 97.5 || x > 224.6 || z < -63.6 || z > 63.6) return false;   // the walls
          if ((x < 134.8 || x > 187.2) && Math.abs(z) > 26.3) return false;   // the four chambers in the corners (the default)
          if (x > 115.8 && x < 151 && z > -28.6 && z < -2.85) return false;   // the lesser Sanhedrin "על פתח העזרה" (30-courts.js) - LESSER_FULL_603: הלשכה המוגדלת (עד x 137.6 ו־z ‎-13.2 עד עכשיו - מידתה הישנה)
          if (Math.hypot(x - 96, z) < 24.6) return false;                      // the steps and the Levites on them
          for (const [mx, mz] of SPOTS) if (Math.hypot(x - mx, z - mz) < 8.4) return false;   // the lamps, their ladders, the young priests
          for (const [cx, cz] of COLS) if (Math.hypot(x - cx, z - cz) < 1.9) return false;   // the roof's columns (the roofing "in the name of Rav Chaim Kanievsky")
          if (Math.hypot(x - CXc, z) < 14.6) return false;                     // the dancers
          if (Math.abs(z) < 3.4 && x > 112) return false;                      // the way of the two priests to the east gate
          for (const [fx, fz] of [[121.6, 5.2], [120.9, 9.6]]) if (Math.hypot(x - fx, z - fz) < 2.6) return false;   // the two flutes (MUSICIANS_305: 2.6, 1.6 until 2.0.13 - one stood before each)
          return true;
        };
        let q = 19112026;
        const rr = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
        const cells = new Map(), SP = 1.3, CELL = 13;
        for (let x = 97.9; x < 224.4; x += SP) for (let z = -63.2; z < 63.4; z += SP) {
          const px = x + (rr() - 0.5) * 0.55, pz = z + (rr() - 0.5) * 0.55;
          if (!free(px, pz)) continue;
          const rc = Math.hypot(px - CXc, pz);
          const front = (rc < 18.5) || (Math.abs(pz) < 5.6 && px > 112) || SPOTS.some(([mx, mz]) => Math.hypot(px - mx, pz - mz) < 11);
          const a = rr(), kind = front && a < 0.45 ? 2 : a < 0.14 ? 10 : a < 0.36 ? 11 : a < 0.62 ? 12 : a < 0.78 ? 1 : 2;
          const yaw = Math.atan2(CXc - px, -pz) + (rr() - 0.5) * 0.55;
          const key = Math.floor(px / CELL) + "," + Math.floor(pz / CELL);
          if (!cells.has(key)) cells.set(key, [[], [], []]);
          const c = cells.get(key);
          if (kind >= 10) c[0].push([px, pz, yaw, kind - 10]); else c[kind].push([px, pz, yaw]);
        }
        const ROB = [0x6b5a3e, 0x4a4f5a, 0x5c4a3a, 0x3e4a5e, 0x7a6a50, 0x55483c], ROBK = [0x5a6070, 0x6b5a3e, 0x7a6a50, 0x4a4f5a];
        let ci = 0, nPeople = 0;
        const LK = 2.6;   // and minLv 1: the people are plain figures from near too (the dancers, the Levites and the priests are full)
        for (const [, c] of cells) {
          const [men, youth, kids] = c;
          if (men.length) PP.crowd(crowdG, men.map((p) => [p[0], p[1], p[2]]), { y: Y0, s: 1.4, pose: "stand", kind: "worker", robe: ROB[ci % ROB.length], tone: (i) => men[i][3], name: "simchaPeople", lodK: LK, minLv: 1 });
          if (youth.length) PP.crowd(crowdG, youth, { y: Y0, s: 1.3, pose: "stand", kind: "student", robe: ROB[(ci + 3) % ROB.length], name: "simchaPeople", lodK: LK, minLv: 1 });
          if (kids.length) PP.crowd(crowdG, kids, { y: Y0, s: ci % 2 ? 1.0 : 0.88, pose: "stand", kind: "student", robe: ROBK[ci % ROBK.length], name: "simchaPeople", lodK: LK, minLv: 1 });
          nPeople += men.length + youth.length + kids.length;
          ci++;
        }
        B.nPeople = nPeople;
        };
        B.fillCrowd = fillCrowd;
        fillCrowd();
        // ---- the dancers: "חסידים ואנשי מעשה" - elders, grey and white; each a figure of his own, with a torch (two of them throw four)
        for (let i = 0; i < NDANCE; i++) {
          const G = new Group(); DG.add(G);
          // TORCH_HAND_503 (יוני, 13.12.2026: ״הלפידים בשמחת בית השואבה לא בידיהם אלא לידם״): ״באבוקות של אור שבידיהן״ (סוכה ה, ד). עד עכשיו
          // הלפיד עמד באוויר, חצי אמה מימין לרוקד. עכשיו - בידו הימנית, אחוז בתחתית מקלו, ונוטה מעט החוצה; ושני הזורקים - בלי זרועות ההמון,
          // וזרועות נעות (PP.rig) שידיהן הולכות עם הלפידים שהן זורקות ומקבלות
          const JUG = i === 3 || i === 10, RB = [0x2e3038, 0x3a3226, 0x2c3444][i % 3], TN = i % 3 === 0 ? 0 : 1;
          PP.crowd(G, [[0, 0, 0]], { y: 0, s: 1.4, pose: "stand", kind: "worker", robe: RB, tone: () => TN, exact: true, maxLv: 0, armsDown: false, name: "simchaDancer", arms: JUG ? false : undefined });   // SIMCHA_NEAR_700: תמיד בדמות המלאה (למטה, אצל שני הכהנים)
          const d = { G, ph: (i / NDANCE) * Math.PI * 2, hop: i * 0.37, tor: [] };
          if (JUG) {   // "בארבע אבוקות... זורק זו ומקבל את זו" (the Bartenura)
            for (let k = 0; k < 4; k++) { const t = torch(k === 0, 1.9); G.add(t); d.tor.push(t); }
            try { d.rig = PP.rig(G, 1, { robe: RB, skin: () => TN }); d.M = new Matrix4().makeScale(1.4, 1.4, 1.4); } catch (_) { d.rig = null; }
            B.jug.push(d);
          } else {
            // יד ימין של הדמות העומדת של ההמון (people-kit: W = (-0.1, 1.46, 0.27), כף ידה 0.1 לפניו) - ביחידות הקבוצה (x 1.4)
            const t = torch(true), tilt = 0.2, grip = 0.4; t.rotation.z = tilt;
            t.position.set(-0.112 + grip * Math.sin(tilt), 2.016 - grip * Math.cos(tilt), 0.518); G.add(t); d.tor.push(t);
          }
          B.dancers.push(d);
        }
        // ---- Rabban Shimon ben Gamliel: in the middle; eight torches; the kidah (a group that tilts about his feet)
        {
          // KIDAH_501 (יוני, 9.12.2026 - שאלה 9: ״בודאי״; 17:22: ״קידה היא הופכת את הגוף למעין U הפוכה״): הקידה כרש״י (סוכה נג.,
          // 2163:2537-2539): ״שני גודליו - של שתי ידיו ונשען עליהן עד ששוחה ונושק את הרצפה״; ״קידה על אפים אין לו להשתטח להגיע לארץ
          // גופו אלא פניו בלבד״; ״כשזוקף גופו מאליו ואינו נשען על ידיו בחזקה לדחוף גופו למעלה נמצא כל אונס זקיפתו על מתניו״. במודל:
          // רגליו במקומן ונוטות מעט קדימה, הוא שוחה במתניו עד שפניו נוגעות ברצפה, הגב למעלה - כ־U הפוכה; שתי ידיו קפוצות על הרצפה
          // תחת כתפיו, ונשען עליהן; וזוקף. לכן לדמות זרועות (shared/frag/arm-k.js, כמו ההולכים בערבה), וכיפוף במתניים (KD_BEND, להלן).
          // עד כאן הדמות כולה נטתה מן הרגליים כמקל, ובתחתית כמעט שכבה על הרצפה, בלי ידיים
          //@@include arm-k
          const G = new Group(), Tl = new Group(); DG.add(G); G.add(Tl);
          const AKr = tm_armK(SH.priestKit);
          PP.crowd(Tl, [[0, 0, 0]], { y: 0, s: AKr ? 1.4 : 1.45, pose: "stand", kind: "worker", robe: 0x24324e, tone: () => 1, exact: true, maxLv: 0, armsDown: false, name: "simchaRSBG", arms: AKr ? false : undefined });   // (1.4 - the arms' measure, as the walkers in the aravah)
          let arms = null;
          if (AKr) {
            const sm3 = new MeshStandardMaterial({ color: 0x24324e, vertexColors: true, roughness: 0.9 });
            arms = { 1: AKr.arm(Tl, 1, sm3), "-1": AKr.arm(Tl, -1, sm3) };
            for (const sd of [1, -1]) { const A = arms[sd]; A.S00 = A.S0.clone(); for (const o of [A.u, A.f, A.h]) o.userData.kdP = true; }   // (the arms: placed by setArm, not bent)
          }
          // KD_BEND: the bend, in the figure's own frame (its feet at 0, its face to +z, before the crowd's scale - KS): above the waist
          // (kdW) it bends forward by kdA, in a band of +-KBD - a round bend at the waist only (17:50: ״לא היה כיפוף כלל בגוף שלו... ממש
          // עיגול במתנים וכל הגוף משני הצדדים ישר״): the legs straight and plumb (kdB 0 - until 17:50 they leant forward half a radian, and
          // the bend was sharp, as a V), the body straight from the waist to the head. In the vertex shader of its own copies of the crowd's materials (each mesh's, the first time it is met - the near
          // faces of FACE_E are made later), the former shader-change of a material (face.js hair) kept. The bend's angles: at its bottom
          // the legs lean KB1 and the face (1.075 over the waist, 0.14 before the head's middle) touches the floor - KA1 solved for it
          const KS = AKr ? 1.4 : 1.45, KW = 1.0, KB1 = 0, KBD = 0.26, KU = { kdA: { value: 0 }, kdB: { value: 0 }, kdW: { value: KW } };
          let KA1 = 0;
          { let lo = Math.PI / 2, hi = Math.PI; const f = (ph) => Math.cos(KB1) * KW + 1.075 * Math.cos(ph) - 0.14 * Math.sin(ph);
            for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; } KA1 = (lo + hi) / 2 - KB1; }
          const kdGLSL = "uniform float kdA;\nuniform float kdB;\nuniform float kdW;\nmat3 kdRx(float a) { float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }\nfloat kdWt(float y) { return smoothstep(kdW - " + KBD + ", kdW + " + KBD + ", y); }\n";
          const kdPatch = (root) => root.traverse((o) => {
            if (!o.isMesh || o.userData.kdP) return;
            o.userData.kdP = true;
            const one = (m) => {
              const m2 = m.clone(), prev = m.onBeforeCompile, key = typeof m.customProgramCacheKey === "function" ? m.customProgramCacheKey() : "";
              m2.onBeforeCompile = (sh, rr) => {
                if (typeof prev === "function") prev.call(m2, sh, rr);
                Object.assign(sh.uniforms, KU);
                sh.vertexShader = kdGLSL + sh.vertexShader
                  .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\n\tobjectNormal = kdRx(kdB) * kdRx(kdA * kdWt(position.y)) * objectNormal;")
                  .replace("#include <begin_vertex>", "#include <begin_vertex>\n\t{ vec3 kdP = vec3(0.0, kdW, 0.0); transformed = kdRx(kdB) * (kdRx(kdA * kdWt(transformed.y)) * (transformed - kdP) + kdP); }");
              };
              m2.customProgramCacheKey = () => "kidah501|" + key;
              return m2;
            };
            o.material = Array.isArray(o.material) ? o.material.map(one) : one(o.material);
          });
          kdPatch(Tl);
          // a point of the figure's own frame bent as the shader bends it, in Tl's frame (the arms' shoulders)
          const kdAt = (v, out) => { out.set(v.x / KS, v.y / KS, v.z / KS); const w = ss(KW - KBD, KW + KBD, out.y), a = KU.kdA.value * w, b = KU.kdB.value;
            let y = out.y - KW, z = out.z, c = Math.cos(a), sn = Math.sin(a); [y, z] = [y * c - z * sn, y * sn + z * c]; y += KW;
            c = Math.cos(b); sn = Math.sin(b); [y, z] = [y * c - z * sn, y * sn + z * c]; return out.set(out.x * KS, y * KS, z * KS); };
          const tor = [];
          for (let k = 0; k < 8; k++) { const t = torch(k % 2 === 0, 1.9); G.add(t); tor.push(t); }
          // RSBG_BOWL_702: קערת נחושת נמוכה, ובה חול
          const bowl = new Group(); bowl.name = "simchaTorchBowl"; bowl.visible = false; bowl.position.set(CXc + 1.6, Y0, -3.5); DG.add(bowl);
          bowl.add(noP(new Mesh(new LatheGeometry([[0, 0], [0.42, 0], [0.46, 0.05], [0.62, 0.22], [0.76, 0.42], [0.82, 0.46], [0.8, 0.5], [0.72, 0.46], [0.6, 0.3], [0, 0.26]].map(([x, y]) => new Vector2(x, y)), 36), M2.bronze)));
          bowl.add(noP(new Mesh(new LatheGeometry([[0, 0.43], [0.3, 0.425], [0.55, 0.41], [0.72, 0.4]].map(([x, y]) => new Vector2(x, y)), 28), new MeshStandardMaterial({ color: 0xc2a878, roughness: 1, side: DoubleSide }))));
          B.rsbg = { G, Tl, tor, bowl, AK: AKr, arms, KU, KA1, KB1, KS, kdPatch, kdAt };
        }
        // ---- the two priests with the trumpets (white garments, the hat and the sash) - MUSICIANS_305: "ושתי חצוצרות בידיהן" (5:4):
        // the trumpet in both hands, to the mouth while they blow (MUS above; each priest a set of one, in his own group)
        for (const s of [-1, 1]) {
          const G = new Group(); G.visible = false; DG.add(G);
          const near = PP.crowd(G, [[0, 0, 0]], { y: 0, s: 1.4, pose: "stand", kind: "kohen", robe: 0xf1ede2, tone: () => (s < 0 ? 1 : 2), exact: true, arms: false, maxLv: 0, name: "simchaKohen" });   // SIMCHA_NEAR_700 (יוני, 20.12.2026 00:36, על שני הכהנים בשער המזרחי: ״הציור של הפרצוף שלהם נתקע״): מצלמת המעקב מתרחקת מהם בשער (21 אמות, ובדברי הסיום 29), וערכת הדמויות החליפה אותם לדמות הפשוטה - גוף חלק ופנים בלי ציור - בדיוק כשהם אומרים את דבריהם, כשזרועותיהם והחצוצרות נשארות מפורטות. הדמויות הראשיות של ההדגמה (שני הכהנים, המרקדים, רבן שמעון בן גמליאל) תמיד בדמות המלאה
          const cw = near && near.userData ? near.userData.crowd : null;
          const set = MUS.set(G, [{ x: 0, y: 0, z: 0, yaw: 0, kind: "koh", cw, ci: 0, skin: s < 0 ? 0 : 1 }], 0xf1ede2);
          B.koh.push({ G, s, set, up: 0 });
        }
        // ---- the musicians: the Levites on the steps, and the flute below them (MUSICIANS_305: each with his instrument in his hands)
        const levites = (rid) => {
          const g = new Group(); g.visible = false; DG.add(g);
          const pts = [];
          // on all fifteen: "עמדו שם בט״ו שורות על הט״ו מעלות, ובכל שורה שררו שיר המעלות אחר" (the Tiferet Yisrael, Middot 2:5,
          // 819:253) - a row on every step, its figures between those of the row below (a half step along it)
          if (!rid) {
            for (let k = 1; k <= 15; k++) {
              const r = 22 - (k - 1) * 0.5 - 0.25, y = Y0 + 0.5 * k, off = k % 2 ? 0 : 0.5;
              for (let i = 0; i < 6; i++) {
                const th = -1.02 + ((i + off) / 5.5) * 2.04, z = r * Math.sin(th);
                if (Math.abs(z) < 2.6 || (k <= 5 && Math.abs(z) > 19)) continue;
                pts.push([96 + r * Math.cos(th), y, z, Math.atan2(Math.cos(th), Math.sin(th))]);
              }
            }
          } else {
            const RRr = (19.5 * 19.5 + 7.5 * 7.5) / 15;
            for (let k = 1; k <= 15; k++) {
              const d = 0.5 * (15 - k), half = Math.sqrt(Math.max(0, RRr * RRr - (RRr - 7.5 + d) * (RRr - 7.5 + d))) - 1, x = 96 + 0.5 * (15.5 - k), y = Y0 + 0.5 * k, off = k % 2 ? 0 : 0.5;
              for (let i = 0; i < 6; i++) { const z = -half + ((i + off) / 5.5) * 2 * half; if (Math.abs(z) >= 2.6) pts.push([x, y, z, Math.PI / 2]); }
            }
          }
          // "בכנורות ובנבלים ובמצלתים ובחצוצרות" (5:4): lyres for most, harps, cymbals and trumpets (their numbers - model choices)
          const kinds = pts.map((p, i) => (i % 9 === 4 ? "cym" : i % 7 === 3 ? "tru" : i % 4 === 1 ? "harp" : "lyre"));
          // each row's figures stand on their own step: one crowd per height
          const byY = new Map();
          pts.forEach((p, i) => { if (!byY.has(p[1])) byY.set(p[1], []); byY.get(p[1]).push(i); });
          const figs = [];
          for (const [y, idx] of byY) {
            const near = PP.crowd(g, idx.map((i) => [pts[i][0], pts[i][2], pts[i][3]]), { y, s: 1.4, pose: "stand", kind: "levi", robe: 0x8f8468, tone: (j) => 1 + (j % 2), exact: true, arms: false, name: "simchaLevi" });
            const cw = near && near.userData ? near.userData.crowd : null;
            idx.forEach((i, j) => figs.push({ x: pts[i][0], y, z: pts[i][2], yaw: pts[i][3], kind: kinds[i], cw, ci: j, skin: j }));
          }
          return MUS.set(g, figs, 0x8f8468);
        };
        B.levFor = (rid) => B.lev[rid ? "rid" : "rambam"] || (B.lev[rid ? "rid" : "rambam"] = levites(rid));
        // the flute: two players at the steps' foot, on the court's floor ("החליל מכה", the Rambam, Lulav 8:13)
        {
          const g = new Group(); DG.add(g);
          // LESSER_FULL_603: שניהם מדרום לדרך שני הכהנים. הצפוני עמד ב־z ‎-6, בתוך כותל הפתח של לשכת הסנהדרין שעל פתח העזרה (z ‎-6.65..-5.65
          // מאז שגדלה ב־5.0.3), ועכשיו, כשהלשכה מגיעה עד z ‎-3.85, היה עומד בתוכה. המקום - בחירת מודל (כמו קודם)
          const pts = [[121.6, 5.2, Math.PI / 2 + 0.2], [120.9, 9.6, Math.PI / 2 + 0.4]];   // their faces to the court
          const near = PP.crowd(g, pts, { y: Y0, s: 1.4, pose: "stand", kind: "levi", robe: 0x8f8468, tone: (i) => 1 + i, exact: true, arms: false, name: "simchaFlute" });
          const cw = near && near.userData ? near.userData.crowd : null;
          B.flute = MUS.set(g, pts.map((p, j) => ({ x: p[0], y: Y0, z: p[1], yaw: p[2], kind: "flute", cw, ci: j, skin: j })), 0x8f8468);
        }
        return B;
      };
      // ---- the clock (the written seconds; the screen's are SH.demoSlow times longer) ----
      // CAPTIONS_305: the clock in phases - the lamps (L0), the dance (DZ), the Levites (LVS - not LV, the name of the levels in this function), Rabban Shimon (RS), the cock's crow (TD)
      const L0 = 13.7, DZ = L0 + 23.5, LVS = DZ + 41, RS = LVS + 8, TD = RS + 10;   // (until 2.0.13: 6, 29.5, 48, 56, 66)
      const CAPS = [[0, "״אמרו: כל מי שלא ראה שמחת בית השואבה, לא ראה שמחה מימיו״ (סוכה ה, א)"],
        [3, "״במוצאי יום טוב הראשון של חג, ירדו לעזרת נשים, ומתקנין שם תקון גדול״ (סוכה ה, ב)"],
        [5.8, "״מאי תיקון גדול?... חלקה היתה בראשונה, והקיפוה גזוזטרא, והתקינו שיהו נשים יושבות מלמעלה ואנשים מלמטה״ (סוכה נא:) — ״קרשים עם מעקה סביב על הזיזין שיוצאין מהחומות״ (תפארת ישראל)"],
        [9.2, "״תנו רבנן: בראשונה היו נשים מבפנים ואנשים מבחוץ, והיו באים לידי קלות ראש. התקינו שיהו נשים יושבות מבחוץ ואנשים מבפנים, ועדיין היו באין לידי קלות ראש. התקינו שיהו נשים יושבות מלמעלה ואנשים מלמטה״ (סוכה נא:)"],
        [L0, "״ומנורות של זהב היו שם, וארבעה ספלים של זהב בראשיהן, וארבעה סלמות לכל אחד ואחד, וארבעה ילדים מפרחי כהנה ובידיהם כדים של שמן״ (סוכה ה, ב)"],
        [L0 + 4.2, "״תנא: והן משובחין היו יותר מבנה של מרתא בת בייתוס״... ״מאי משובחים?... התם כבש, ומרובע, ולא זקיף. הכא סולמות, וזקיף טובא״ (סוכה נב:)"],
        [L0 + 8.5, "״מבלאי מכנסי כהנים ומהמיניהן מהן היו מפקיעין, ובהן היו מדליקין״ (סוכה ה, ג)"],
        [L0 + 15.8, "״ולא היתה חצר בירושלים שאינה מאירה מאור בית השואבה״ (סוכה ה, ג)"],
        [L0 + 19.6, "״אשה היתה בוררת חטים לאור של בית השואבה״ (סוכה נג.)"],
        [DZ, "״חסידים ואנשי מעשה היו מרקדים לפניהם באבוקות של אור שבידיהן, ואומרים לפניהן דברי שירות ותשבחות״ (סוכה ה, ד)"],
        [DZ + 4.5, "״יש מהן אומרים: אשרי ילדותנו שלא ביישה את זקנותנו — אלו חסידים ואנשי מעשה״ (סוכה נג.)"],
        [DZ + 9, "״ויש מהן אומרים: אשרי זקנותנו שכפרה את ילדותנו — אלו בעלי תשובה״ (סוכה נג.)"],
        [DZ + 13.5, "״אלו ואלו אומרים: אשרי מי שלא חטא, ומי שחטא — ישוב וימחול לו״ (סוכה נג.)"],
        [DZ + 18, "״אמרו עליו על הלל הזקן, כשהיה שמח בשמחת בית השואבה, אמר כן: אם אני כאן — הכל כאן, ואם איני כאן — מי כאן״ (סוכה נג.)"],
        [DZ + 22.5, "״הוא היה אומר כן: מקום שאני אוהב — שם רגלי מוליכות אותי. אם תבא אל ביתי — אני אבא אל ביתך, אם אתה לא תבא אל ביתי — אני לא אבא אל ביתך, שנאמר: ׳בכל המקום אשר אזכיר את שמי אבא אליך וברכתיך׳״ (סוכה נג.)"],
        [DZ + 27.5, "״אמר רבי יהושע בן חנניה: כשהיינו שמחים שמחת בית השואבה, לא ראינו שינה בעינינו״ (סוכה נג.)"],
        [DZ + 31.5, "״כיצד? שעה ראשונה תמיד של שחר, משם לתפלה, משם לקרבן מוסף, משם לתפלת המוספין, משם לבית המדרש, משם לאכילה ושתיה, משם לתפלת המנחה, משם לתמיד של בין הערבים, מכאן ואילך לשמחת בית השואבה״ (סוכה נג.)"],
        [DZ + 37, "״אלא הכי קאמר: לא טעמנו טעם שינה, דהוו מנמנמי אכתפא דהדדי״ (סוכה נג.)"],
        [LVS, "״והלוים בכנורות ובנבלים ובמצלתים ובחצוצרות ובכלי שיר בלא מספר, על חמש עשרה מעלות היורדות מעזרת ישראל לעזרת נשים״ (סוכה ה, ד)"],
        [LVS + 4, "״שיר המעלות, הנה ברכו את ה׳ כל עבדי ה׳, העומדים בבית ה׳ בלילות״ (תהלים קלד, א) — ״ולוים בכנורות ובנבלים וכל כלי שיר מהן אומרים שיר המעלות הנה ברכו״ (תוספתא סוכה ד, ה)"],
        [RS, "״אמרו עליו על רבן שמעון בן גמליאל, כשהיה שמח שמחת בית השואבה, היה נוטל שמנה אבוקות של אור, וזורק אחת ונוטל אחת ואין נוגעות זו בזו״ (סוכה נג.)"],
        [RS + 5.5, "״וכשהוא משתחוה, נועץ שני גודליו בארץ ושוחה ונושק את הרצפה וזוקף, ואין כל בריה יכולה לעשות כן, וזו היא קידה״ (סוכה נג.) — ופניו אל ההיכל"],
        [TD, "״ועמדו שני כהנים בשער העליון שיורד מעזרת ישראל לעזרת נשים, ושתי חצוצרות בידיהן. קרא הגבר — תקעו והריעו ותקעו״ (סוכה ה, ד)"],
        [TD + 8.6, "״הגיעו למעלה עשירית — תקעו והריעו ותקעו״ — בהדגמה: ירדו חמש, ועומדים על העשירית (״תיקו״, סוכה נג:)"],
        [TD + 14.9, "״הגיעו לעזרה — תקעו והריעו ותקעו״ — ״לרצפת עזרת נשים״ (תפארת ישראל)"],
        [TD + 20, () => "״היו תוקעין והולכין, עד שמגיעין לשער היוצא מזרח״ (סוכה ה, ד) — " + (SH.simchaWalk && SH.simchaWalk.mode === "tyt"
          ? "לתפארת ישראל: ״היינו רק תקיעה בלי תרועה״" : "לרש״י: ״באלו שלש אחרונות מאריכין עד שמגיעין לשער״ — התקיעה, התרועה והתקיעה נמשכות בהליכה")],
        [TD + 34.5, "״הגיעו לשער היוצא ממזרח, הפכו פניהן למערב, ואמרו: אבותינו שהיו במקום הזה אחוריהם אל היכל ה׳ ופניהם קדמה, והמה משתחוים קדמה לשמש — ואנו ליה עינינו״ (סוכה ה, ד)"],
        [TD + 42, "״רבי יהודה אומר: היו שונין ואומרין: אנו ליה, וליה עינינו״ (סוכה ה, ד)"],
        [TD + 46.5, "״אלא הכי אמרי: המה משתחוים קדמה, ואנו ליה — אנחנו מודים, ועינינו ליה מיחלות״ (סוכה נג:)"]];
      const TEND = TD + 51;
      // the eye: flights fired by the clock (the viewer may look round between them)
      const FLY = [[0, [252, 88, 96], [161, 14, 0]], [3.4, [164, 26, -27], [158, 22, -64]]   /* EYE_CLEAR_700: מצפון לשורת המנורות (העין ב־176, 24- עמדה בתוך סולמות המנורה שב־173, 20-) */, [L0 + 0.2, [190, 32, 40], [155, 30, -20]],   /* FABLE_SCAN_500 F9: z 44 -> 40, the eye over 20 amot from the women on the south balcony */
        [L0 + 8.5, [166, 58, -7], [155, 51, -20]], [L0 + 15.8, [218, 60, 80], [164, 30, 0]], [DZ, [178, 13.5, 11], [161, 8.5, 0]], [DZ + 8.5, [150.2, 12.5, -9], [161, 8.5, 0]],   /* LESSER_FULL_603: המנורות שלוש אמות מזרחה - המבטים שלידן זזו איתן; והעין שב־x 146 הייתה נכנסת בלשכת הסנהדרין המוגדלת (עד x 147.9) */
        [DZ + 27.5, [165.5, 17, -13], [161, 8, 0]]   /* EYE_CLEAR_700: בתוך הריבוע שבין ארבע המנורות, מצפון לרוקדים - הסולמות מאחורי העין (עד כאן 175, 20, 26-: בתוך סולמות המנורה) */, [LVS, [129, 16, 13], [104, 11, 0]], [RS, [177, 12, 12], [161, 9.4, 0]], [RS + 5.4, [165.2, 9.3, 5.4], [161.3, 6.9, 0]],   /* KIDAH_501: from the side, near - the bend seen (until now from 15 amot, behind the dancers) */
        [TD, [126, 19, 15], [97, 14, 0]], [TD + 19.5, [175, 17, 24], [128, 9, 0]],
        [TD + 27, [204, 16, 23], [182, 9, 0]], [TD + 33, [196, 12.5, 9], [223, 9.5, 0]], [TD + 42.5, [252, 70, 92], [161, 12, 0]]];
      // the two priests' way (the screen's x; their feet on the steps by stepY): the upper gate, the tenth step, the court, the east gate
      const kohWay = (rid) => {
        const x10 = rid ? 96 + 0.5 * (15.5 - 10) : 96 + (22 - 9 * 0.5 - 0.25), xF = rid ? 104.2 : 118.8, xTop = rid ? 95.6 : 110.7;
        return [[TD, 94.6], [TD + 6, 94.6], [TD + 7.4, xTop], [TD + 8.4, x10], [TD + 13.6, x10], [TD + 14.6, xF], [TD + 19.9, xF], [TD + 34, 222.2]];
      };
      const BLASTS = [TD + 1, TD + 8.7, TD + 15];   // tekia - terua - tekia, each ~4.8 s (SOUNDS_300 "trumpets")
      const LONGS = [TD + 20.2, TD + 24.8, TD + 29.4];   // "היו תוקעין והולכין" - long blasts as they go (the Tiferet Yisrael's)
      // TERUAH_305 (the user, 21:10: "ונראה לי יש תרועה שם גם, תבדוק"; 21:24: "2. ג" - a switch, ״שיטות ומחלוקות״ sh60): "היו תוקעין
      // והולכין" (5:4). Rashi (on the mishnah): "באלו שלש אחרונות מאריכין עד שמגיעין לשער היוצא מעזרת נשים להר הבית", and so the
      // Bartenura (5:5: "ומאריכין בהן עד שהגיעו לשער התחתון"), the Tosafot Yom Tov and the Pnei Moshe - the court's tekia, teruah and
      // tekia drawn out along the way, to the east gate (the default; their length - model choice); the Tiferet Yisrael (Yachin 5:5,
      // 772:581): "ואע״ג דגם לאחר מעלה עשירית קאמר תוקעין והולכין, היינו רק תקיעה בלי תרועה" - after the court's three, long blasts
      // without a teruah as they go (until 2.0.13 the only way)
      const WALK = SH.simchaWalk || (SH.simchaWalk = { mode: "rashi", set(m) { this.mode = m === "tyt" ? "tyt" : "rashi"; return this.mode; } });
      const DRAWN = [TD + 15, TD + 34];   // Rashi's: from the court's floor to the east gate
      // TRUMPET_SYNC_700 (יוני, 20.12.2026 00:36: ״כשמגיעים לשער המזרחי הם מפסיקים לתקוע... ועדיין יש קול של תקיעה״; 00:38: ״שיטת
      // התפארת ישראל, למרות שהם אוחזים בידיים ולא תוקעים, עדיין התקיעה נמשכת ברקע, זה קורה 3 פעמים״): עד כאן הקול והתנוחה נקבעו בשני
      // מקומות - התקיעה הארוכה נשמעה 4.3 שניות והחצוצרה הייתה בפה 3.2 בלבד (שלוש פעמים), ותקיעה־תרועה־תקיעה נמשכה בפה 5.3 שניות
      // של ההדגמה כשהקול (שאינו מואט עם ההדגמה) נגמר אחרי 3.4. עכשיו טבלה אחת: כל קטע תקיעה הוא רשימת צלילים בשעון ההדגמה
      // ([התחלה, משך, עוצמה, תדר]); החצוצרה בפה מרבע שנייה לפני הצליל הראשון של הקטע ועד סוף האחרון, והצלילים עצמם מושמעים מן הטבלה,
      // באורך שלהם על המסך (ההאטה והמהירות). אחרי השהיה, דילוג או שינוי מהירות - נשמע מה שנשאר מן הצליל שבאמצעו (resound)
      const seg3 = (s, len, drawn) => {   // תקיעה, תרועה, תקיעה: כקול הקבוע (5.15), או משוכות לאורך len (רש״י: ״מאריכין״)
        const n = [];
        const st = 0.2 / SLOW();   // (התרועה: פעימה כל חמישית שנייה על המסך, כמו עד כאן - לא מואטת עם ההדגמה)
        if (!drawn) { n.push([s, 1.4, 1]); for (let i = 0, m = Math.max(9, Math.floor(1.8 / st)); i < m; i++) n.push([s + 1.75 + i * (1.8 / m), 0.65 * st, 1.1]); n.push([s + 3.75, 1.4, 1]); }
        else { const d = len / 3; n.push([s, d - 0.25, 1]); for (let i = 0, m = Math.max(9, Math.round((d - 0.3) / st)); i < m; i++) n.push([s + d + i * ((d - 0.3) / m), st, 1.1]); n.push([s + 2 * d + 0.15, d - 0.15, 1]); }
        return { a: s, b: Math.max(...n.map((q) => q[0] + q[1])), n };
      };
      const segLong = (s, len) => ({ a: s, b: s + len, n: [[s, len, 1, 466], [s + 0.03, len - 0.03, 0.8, 470]] });   // תקיעה ארוכה אחת, שתי חצוצרות
      const SEG = {
        tyt: BLASTS.map((s) => seg3(s)).concat(LONGS.map((s, i) => segLong(s, (LONGS[i + 1] != null ? LONGS[i + 1] : DRAWN[1]) - s - 0.3))),
        rashi: BLASTS.slice(0, 2).map((s) => seg3(s)).concat([seg3(DRAWN[0], DRAWN[1] - DRAWN[0], true)])
      };
      const segsNow = () => SEG[WALK.mode === "tyt" ? "tyt" : "rashi"];
      const blowing = (t) => segsNow().some((g) => t >= g.a - 0.25 && t < g.b);
      SH.simchaTrumpetTable = () => ({ mode: WALK.mode, TD, segs: segsNow().map((g) => ({ mouth: [+(g.a - 0.25).toFixed(2), +g.b.toFixed(2)], sound: [+g.a.toFixed(2), +g.b.toFixed(2)], notes: g.n.length })) });   // (לבדיקות)
      // EYE_CLEAR_700 (יוני, 20.12.2026 00:36, על השלב ״אמר רבי יהושע בן חנניה״: ״מבט שיוצא מהמנורות, לא יודע מה קורה שם״): מבטי ההדגמה
      // קבועים, והמנורות זזות לפי השיטה (באמצע / בפינות; ב־LESSER_FULL_603 זזו שלוש אמות מזרחה) - העין של השלב הזה (175, 20, 26-)
      // עמדה בתוך סולמות המנורה הצפונית־מזרחית (173, 20-), וכך גם העין של שלב הגזוזטרא (176, 26, 24-). עכשיו כל מבט נבדק מול מקומות
      // המנורות של עכשיו: מנורה (עמוד, סולמות ופרחי כהונה - חרוט שרדיוסו 6.6 ברצפה ו־3.5 בראשה) שהעין בתוכה, או שקו המבט עובר בה
      // עד 12 אמות מן העין, מסובבת את העין סביב המטרה (באותו גובה ומרחק) עד שהקו פנוי, בתוך כתלי עזרת הנשים. מנורה שהיא עצמה
      // המטרה, ומנורה רחוקה במבט רחב - אינן חסימה
      const eyeClear = (e, tg) => {
        try {
          const sp = lampSpots(), rAt = (y) => (y > Y0 + 56 ? 0 : 5.6 - 3.1 * Math.max(0, Math.min(1, (y - Y0) / 48)) + 1.0);
          const hit = (q) => {
            const L = Math.hypot(q[0] - tg[0], q[1] - tg[1], q[2] - tg[2]), n = Math.max(1, Math.ceil(Math.min(L, 12) / 0.75));
            for (const [mx, mz] of sp) {
              if (Math.hypot(mx - tg[0], mz - tg[2]) < 3) continue;
              for (let i = 0; i <= n; i++) { const u = (i / n) * Math.min(1, 12 / L), y = q[1] + (tg[1] - q[1]) * u, r = rAt(y) + (i === 0 ? 1.5 : 0); if (r > 0 && Math.hypot(q[0] + (tg[0] - q[0]) * u - mx, q[2] + (tg[2] - q[2]) * u - mz) < r) return true; }
            }
            return false;
          };
          if (!hit(e)) return e;
          const dx = e[0] - tg[0], dz = e[2] - tg[2];
          for (const a of [15, -15, 30, -30, 45, -45, 60, -60, 75, -75, 90, -90, 120, -120, 150, -150, 180]) {
            const c = Math.cos(a * Math.PI / 180), sn = Math.sin(a * Math.PI / 180), q = [tg[0] + dx * c - dz * sn, e[1], tg[2] + dx * sn + dz * c];
            if (q[0] < 98 || q[0] > 226 || Math.abs(q[2]) > 64) continue;
            if (!hit(q)) return q;
          }
        } catch (_) {}
        return e;
      };
      SH.simchaEyeClear = eyeClear;   // (לבדיקות)
      // ---- the run ----
      const D = { run: false, t0: 0, pausedAt: null, fl: 0, saved: null, snd: -1, way: null, rid: false, music: null };
      const tNow = () => ((D.pausedAt != null ? D.pausedAt : performance.now()) - D.t0) / 1000 / SLOW();
      let cap = null;
      const capEl = () => {
        if (cap) return cap;
        cap = document.createElement("div");
        cap.id = "tm-simcha-cap";
        cap.setAttribute("dir", "rtl");
        Object.assign(cap.style, { position: "fixed", left: "50%", bottom: "64px", transform: "translateX(-50%)", maxWidth: "min(820px, 78vw)",
          background: "rgba(var(--tm-ui-rgb, 42,32,22), 0.84)", color: "#f4ead0", font: "17px/1.55 var(--font-main, inherit)", padding: "8px 18px",
          borderRadius: "10px", zIndex: "40", pointerEvents: "none", textAlign: "center", userSelect: "none", boxShadow: "0 2px 10px rgba(0,0,0,0.35)", display: "none" });
        document.body.appendChild(cap);
        return cap;
      };
      const ss = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
      const at1 = (pts, t) => {   // piecewise linear [[t, v] ...]
        if (t <= pts[0][0]) return pts[0][1];
        for (let i = 0; i + 1 < pts.length; i++) if (t <= pts[i + 1][0]) { const a = pts[i], b = pts[i + 1], u = (t - a[0]) / Math.max(1e-6, b[0] - a[0]); return a[1] + (b[1] - a[1]) * u; }
        return pts[pts.length - 1][1];
      };
      // JUGGLE_702 (מעבר על כל ההדגמות, 29.12.2026): (א) כל אבוקה מסתובבת סיבוב שלם אחד בין יד ליד, ונוחתת זקופה - עד כאן סיבוב וחצי: היא הגיעה ליד הפוכה, והתהפכה בתמונה אחת. (ב) ph - המופע המצטבר, ולא
      // הזמן כפול הקצב: כשהקצב השתנה (תחילת הריקוד, וקריאת הגבר) הסתחררו האבוקות שלושים סיבובים בשנייה. (ג) הזריקה מעט לפניו, שהאש לא תעבור מול פניו
      const juggleAt = (tg, k, n, ph, H, side0) => {
        const q = ph + k / n, u = q - Math.floor(q), s = ((Math.floor(q) + k) % 2 ? 1 : -1) * side0;
        tg.position.set(s * (0.42 - 0.84 * u), 2.0 + 4 * H * u * (1 - u), 0.42 + 2.8 * u * (1 - u));
        tg.rotation.set(Math.PI * 2 * u, 0, s * 0.3 * (1 - 2 * u));
      };
      const juggle = (tor, ph, H, side0) => tor.forEach((tg, k) => juggleAt(tg, k, tor.length, ph, H, side0));   // each torch up from its hand and down to the other, turning (a cascade)
      const iss = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return (b - a) * (u * u * u - u * u * u * u / 2) + Math.max(0, x - b); };   // האינטגרל של ss
      const apply = (t) => {
        const b = B;
        if (!b) return;
        sync();
        // the lamps: their own demonstration, by this clock, without its flights and labels
        const L = SH.simchaDemo;
        if (L && fnc(L.drive)) L.drive(t < L0 ? -1 : Math.min(23.4, t - L0));
        // the dancers: standing in their ring until DZ, then round it; wider round Rabban Shimon; at the cock's crow off the way
        const go = ss(DZ, DZ + 2, t) * (1 - ss(TD - 0.2, TD + 1.6, t)), R = DR + 2.6 * ss(RS - 1, RS + 1.5, t);
        const tt = Math.min(t, TD), ang = tt < DZ ? 0 : tt < DZ + 2 ? 0.3 * (tt - DZ) * (tt - DZ) / 4 : 0.3 * (tt - DZ - 1);   // the speed rises 0 .. 0.3 in two seconds
        const aside = ss(TD - 0.2, TD + 2.2, t), jPh = 0.95 * (0.35 * t + 0.65 * (iss(DZ, DZ + 2, t) - iss(TD - 0.2, TD + 1.6, t)));   // JUGGLE_702
        b.dancers.forEach((d, i) => {
          const a = d.ph + ang;
          let x = CXc + R * Math.cos(a), z = R * Math.sin(a);
          if (aside > 0) { const zz = Math.sign(z || 1) * Math.max(5.2, Math.abs(z)); z = z + (zz - z) * aside; }
          const hop = 0.22 * go * Math.abs(Math.sin(Math.PI * (2.1 * t + d.hop)));
          d.G.position.set(x, Y0 + hop, z);
          // the face: to the middle while they stand (-a - PI/2), along the ring as they go round (-a), a little inward, swaying
          d.G.rotation.y = -a - (Math.PI / 2) * (1 - go) - 0.35 * go + 0.45 * go * Math.sin(1.7 * t + d.hop);
          if (b.jug.includes(d)) {
            juggle(d.tor, jPh, 1.5, i % 2 ? 1 : -1);
            if (d.rig) {   // TORCH_HAND_503: הידיים בזריקה ובקבלה (הלהטוט: x +-0.42, y 2.0, z 0.42 ביחידות הקבוצה), כל אחת למעלה כשהיא זורקת
              for (const sd of [1, -1]) {
                const jp = Math.sin(2 * Math.PI * jPh + (sd > 0 ? 0 : Math.PI));
                const W = new Vector3(sd * 0.3, 1.43 + 0.06 * jp, 0.3), E = new Vector3(sd * 0.33, 1.2, 0.08), S = new Vector3(sd * 0.245, 1.718, 0);
                d.rig.arm(0, sd, d.M, S, E, W);
              }
              if (typeof d.rig.done === "function") d.rig.done();
            }
          }
        });
        // Rabban Shimon ben Gamliel: in the middle; his eight torches (56-61.5), then they are put down; the kidah (62-65.5)
        {
          const r = b.rsbg, jug = ss(RS - 0.4, RS + 0.4, t) * (1 - ss(RS + 5.0, RS + 5.6, t));
          r.G.position.set(CXc, Y0, -5.6 * ss(TD - 0.2, TD + 2.2, t));
          // KIDAH_WEST_305 (the user, 22:22: "בודאי כל ההשתחויות בבהמ"ק היו להיכל ולא חלילה ההיפך כמו שאמרו... אחוריהם אל ההיכל
          // ופניהם קדמה"): before the kidah he turns to the west, his face to the heichal, and after it back (until 2.0.13 - to the east)
          const wst = ss(RS + 5.4, RS + 6.2, t) * (1 - ss(RS + 9.9, RS + 10.6, t));
          const rsY = (x) => Math.PI / 2 + 0.9 * Math.sin(0.5 * x) * (0.25 + 0.75 * ss(RS - 0.6, RS + 0.4, x) * (1 - ss(RS + 4.4, RS + 5.6, x)));   // (עד כאן קפץ כיוון פניו חצי רדיאן בתחילת הלהטוט ובסופו)
          r.G.rotation.y = rsY(t) * (1 - wst) - (Math.PI / 2) * wst;
          // RSBG_BOWL_702 (מעבר על כל ההדגמות, 29.12.2026): לפני הקידה הוא זורק את שמונה האבוקות, זו אחר זו - כל אחת כשהיא מגיעה לידו - אל קערה של חול שלצדו, והן עומדות בה ודולקות (עד כאן התכווצו באוויר
          // ונעלמו). הקערה ומקומה - בחירת מודל: צפונית־מזרחית לו, מחוץ לדרך שני הכהנים
          const J0 = RS + 3.8, up = ss(RS - 0.4, RS + 0.4, t), c0 = Math.cos, s0 = Math.sin;
          r.bowl.visible = t >= RS - 2;
          r.tor.forEach((tg, k) => {
            const n = Math.ceil(0.9 * J0 + k / 8), tk = (n - k / 8) / 0.9, w = Math.max(0, Math.min(1, (t - tk) / 0.75)), on = t >= RS - 0.4;
            tg.visible = on;
            if (!on) return;
            const home = w > 0 ? r.bowl : r.G;
            if (tg.parent !== home) home.add(tg);
            tg.scale.setScalar(w > 0 ? 1 : up);
            if (w <= 0) { juggleAt(tg, k, 8, 0.9 * t, 2.4, 1); return; }
            const s = (n + k) % 2 ? 1 : -1, y = rsY(tk), ax = s * 0.42, az = 0.42, wx = CXc + ax * c0(y) + az * s0(y) - r.bowl.position.x, wz = -ax * s0(y) + az * c0(y) - r.bowl.position.z;   // היד, ביחס לקערה
            const a = k * Math.PI / 4 + 0.2, tx = 0.5 * s0(a), tz = 0.5 * c0(a), fx = tx - wx, fz = tz - wz, fl = Math.hypot(fx, fz) || 1;
            tg.position.set(wx + fx * w, 2.0 - 1.8 * w + 4 * 1.9 * w * (1 - w), wz + fz * w);
            tg.quaternion.setFromEuler(new Euler(0, y, s * 0.3, "YXZ")).slerp(new Quaternion().setFromEuler(new Euler(0.2 * c0(a), 0, -0.2 * s0(a))), w)
              .premultiply(new Quaternion().setFromAxisAngle(new Vector3(fz / fl, 0, -fx / fl), Math.PI * 2 * w));   // סיבוב שלם אחד בדרך, ונעיצה זקופה בחול
          });
          const kd = ss(RS + 6.3, RS + 7.6, t) * (1 - ss(RS + 8.5, RS + 9.8, t));   // KIDAH_501: the bend (KD_BEND), not the whole figure tilted
          r.KU.kdA.value = r.KA1 * kd; r.KU.kdB.value = r.KB1 * kd;
          if (kd > 0.001) r.kdPatch(r.Tl);   // (a near face made since)
          if (r.arms && r.AK) {
            // the arms: hanging (and while he juggles, before him); in the kidah the hands go down to the floor under his bent shoulders,
            // closed, the knuckles down, and he leans on them
            for (const sd of [1, -1]) {
              const A = r.arms[sd], a = r.AK, S0 = r.kdAt(A.S00, A.S0);
              A.u.position.copy(S0);
              // while he juggles: the hands before him, at the torches' throw (juggle: x +-0.42, y 2.0, z 0.42), each up as it throws
              const jp = Math.sin(2 * Math.PI * (2.4 * t * 0.5) + (sd > 0 ? 0 : Math.PI));
              const hang = new Vector3(S0.x + sd * 0.06, S0.y - 1.0, S0.z + 0.12).lerp(new Vector3(sd * 0.42, 1.82 + 0.08 * jp, 0.36), jug);
              const fl0 = new Vector3(sd * 0.42, 0.15, S0.z + 0.22);   // (0.15 over the floor: the wrist over the fist)
              const w = ss(0.2, 0.85, kd), W = hang.clone().lerp(fl0, w);
              const dn = new Vector3(0, -1, 0.15), back = new Vector3(-sd * 0.25, 0, -1);
              const F0 = new Vector3(0, -1, 0).lerp(new Vector3(0, 0.25, 1), jug), N0 = new Vector3(-sd, 0, 0.3).lerp(new Vector3(0, 1, 0), jug);
              const q = a.handQ(sd, F0.lerp(dn, w), N0.lerp(back, w));
              a.setArm(A, W, q, w > 0.5 ? "fist" : "rest", new Vector3(sd * 0.4, 0, -1).lerp(new Vector3(sd, 0.3, 0.1), w).normalize());   // (the elbows out to the sides on the floor)
            }
          }
        }
        // the Levites of the steps' reading; the two priests
        const rid = ridSteps();
        for (const [k, st] of Object.entries(b.lev)) st.g.visible = (k === "rid") === rid;
        if (!b.lev[rid ? "rid" : "rambam"]) b.levFor(rid).g.visible = true;
        // MUSICIANS_305: the music's eighth - the loop's own clock while it sounds (D.music.beat, 92-sounds), else the screen's -
        // and how much they play: from the dance to the cock's crow, as the music (below)
        const bt = D.music && fnc(D.music.beat) ? D.music.beat() : null, e8 = bt != null ? bt : performance.now() / 200;
        const vM = ss(DZ, DZ + 1.7, t) * (1 - ss(TD - 1.2, TD + 0.2, t));
        b.lev[rid ? "rid" : "rambam"].play(e8, vM);
        if (b.flute) b.flute.play(e8, vM);
        if (!D.way || D.rid !== rid) { D.way = kohWay(rid); D.rid = rid; }
        const on = t >= TD - 0.05;
        const blow = blowing(t);
        const dt = Math.max(0, Math.min(0.2, t - (D.lt == null ? t : D.lt)));
        D.lt = t;
        for (const k of b.koh) {
          k.G.visible = on;
          if (!on) continue;
          const x = at1(D.way, t), z = k.s * 1.25;
          const walking = D.way.some((p, i) => i + 1 < D.way.length && t > p[0] && t < D.way[i + 1][0] && D.way[i + 1][1] !== p[1]);
          // KOH_GAIT_700 (סריקת ההדגמה, 20.12.2026; יוני: ״שהכול ייראה אמיתי״): שני הכהנים עברו את דרכם כדמות עומדת שמחליקה, עם ניתור
          // קטן לפי השעון. עכשיו הפסיעה לפי הדרך שעברו (פסיעה לכל אמה וחצי, כמהירותם בפועל): הגוף עולה ויורד בכל פסיעה, ונוטה
          // מעט מצד לצד ומסתובב מעט עם כל שתי פסיעות (set.play - כתנועת הגוף של המנגנים), והזרועות נשארות על החצוצרה. לדמויות
          // הערכה אין רגליים נעות (הכתונת עד הרצפה) - כמו כל ההולכים שבמודל
          k.wv = (k.wv || 0) + ((walking ? 1 : 0) - (k.wv || 0)) * Math.min(1, dt * 6);
          const gph = x / 1.5 * Math.PI;
          k.G.position.set(x, stepY(x, z, rid) + k.wv * 0.05 * Math.abs(Math.sin(gph)), z);
          k.G.rotation.y = Math.PI / 2 + Math.PI * ss(TD + 34, TD + 35.2, t);   // east, then the face to the west
          k.up += ((blow ? 1 : 0) - k.up) * Math.min(1, dt * 7);   // MUSICIANS_305: to the mouth in about a third of a second
          k.set.figs[0].up = k.up;
          k.set.play(8 * x / 1.5 + (k.s > 0 ? 8 : 0), 0.8 * k.wv);   // KOH_GAIT_700: נטיית הגוף בהליכה (השני - בחצי מחזור אחריו)
        }
        // the night, and the first light from the cock's crow
        const NK = SH.nightKit;
        if (NK && D.saved && D.saved.night) {
          if (t < L0 + 13.3) NK.set("simchaNight", "simchaNight", 0);
          else if (t < TD + 8) NK.set("simchaNight", "simchaLit", ss(L0 + 13.3, L0 + 17, t));
          else NK.set("simchaLit", "simchaDawn", ss(TD + 8, TD + 42, t));
        }
        // the music: from the dance to the cock's crow
        if (D.music) D.music.set(D.pausedAt != null ? 0 : 0.9 * ss(DZ, DZ + 1.7, t) * (1 - ss(TD - 1.2, TD + 0.2, t)));
        // the caption
        let txt = "";
        for (const [ct, x] of CAPS) if (t >= ct) txt = typeof x === "function" ? x() : x;
        const c = capEl(); txt = tm_en(txt);   // ENGLISH_702
        if (c.textContent !== txt) c.textContent = txt;
        c.style.display = txt ? "block" : "none";
      };
      const stop = () => {
        if (!D.run) return;
        D.run = false;
        D.pausedAt = null;
        demoOn = false;
        DG.visible = false;
        sync();
        if (cap) cap.style.display = "none";
        if (D.music) { try { D.music.stop(); } catch (_) {} D.music = null; }
        if (fnc(SH.sfxCut)) { try { SH.sfxCut(); } catch (_) {} }
        const L = SH.simchaDemo;
        if (L && fnc(L.clear)) L.clear();
        const s = D.saved;
        D.saved = null;
        if (s) {
          if (!s.lamps && SH.features && SH.features.simchaMenorot) { try { SH.features.simchaMenorot.off(); } catch (_) {} }
          const lg = ctx2.scene && ctx2.scene.getObjectByName("labels");
          if (lg && s.labels != null) lg.visible = s.labels;
          if (s.night && SH.nightKit) SH.nightKit.end();
        }
      };
      const start = () => {
        stop();
        if (fnc(SH.stopDemos)) { try { SH.stopDemos("simcha-shoeva"); } catch (_) {} }
        build();
        if (B && B.crowdKey !== lampKey() && typeof B.fillCrowd === "function") B.fillCrowd();   // SIMCHA_LAMPS_B2
        const lg = ctx2.scene && ctx2.scene.getObjectByName("labels"), FM = SH.features && SH.features.simchaMenorot;
        D.saved = { labels: lg ? lg.visible : null, lamps: !!(FM && FM.isOn()), night: !!(SH.nightKit && SH.nightKit.begin()) };
        if (lg) lg.visible = false;
        if (D.saved.night) SH.nightKit.set("simchaNight", "simchaNight", 0);
        demoOn = true;
        DG.visible = true;
        sync();
        D.fl = 0;
        D.snd = -1;
        D.way = null;
        D.lt = null;
        D.music = fnc(SH.sfxLoop) ? SH.sfxLoop("simcha") : null;
        D.t0 = performance.now();
        D.run = true;
        apply(0);
      };
      (SH.demoStops || (SH.demoStops = [])).push({ id: "simcha-shoeva", running: () => D.run, stop,
        pause: () => { if (D.run && D.pausedAt == null) D.pausedAt = performance.now(); },
        resume: () => { if (D.pausedAt == null) return; D.t0 += performance.now() - D.pausedAt; D.pausedAt = null; D.resync = true; },
        resound: () => { D.resync = true; },   // TRUMPET_SYNC_700: אחרי השהיה, דילוג או שינוי מהירות (90-entry.js RESOUND_503) - מה שנשאר מן התקיעה שבאמצעה
        paused: () => D.pausedAt != null,
        restart: () => start(),
        frac: () => (D.run ? Math.max(0, Math.min(1, tNow() / TEND)) : -1), seek: (f) => SH.simchaShoeva.seek(f * TEND),   // DEMO_SCRUB_702
        marks: () => CAPS.map(([t, x]) => [t / TEND, typeof x === "function" ? x() : x]).filter((q) => q[1]) });
      SH.simchaShoeva = { start, stop, get on() { return D.run; },
        seek(t) { if (D.run) { D.t0 = (D.pausedAt != null ? D.pausedAt : performance.now()) - t * 1000 * SLOW(); D.fl = FLY.findIndex((f) => f[0] > t); if (D.fl < 0) D.fl = FLY.length; D.snd = t; D.resync = true; } },   // (the tests' way to a moment)
        info: () => ({ people: B ? B.nPeople : 0, dancers: B ? B.dancers.length : 0 }) };
      if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => {
        sync();
        if (!D.run) return;
        const now = performance.now() / 1000;
        for (const f of FLS) { const k = 0.85 + 0.15 * Math.sin(now * 9 + f.userData.ph) + 0.06 * Math.sin(now * 23 + f.userData.ph * 2); f.scale.set(0.55 * k, 1.05 * (0.9 + 0.2 * k), 1); }
        if (D.pausedAt != null) { if (D.music) D.music.set(0); return; }
        const t = tNow();
        if (t >= TEND) { stop(); return; }
        apply(t);
        // DEMO_HOUR_487 (the user, 8.12.2026 06:16: "376. מאושר"): the night's hours by its stages - model choices: "במוצאי יום טוב הראשון"
        // (5:2) 18:45; the lamps 19:00; the dances 20:00; the Levites 23:00; Rabban Shimon ben Gamliel 01:00; the cock's crow 04:30 - and on
        if (SH.demoHour) {
          const A = [[0, 18.75, "מוצאי יום טוב"], [L0, 19, "המנורות"], [DZ, 20, "הריקודים"], [LVS, 23, "הלויים על המעלות"], [RS, 25, "רבן שמעון בן גמליאל"], [TD, 28.5, "קריאת הגבר"], [TEND, 29.1, "קריאת הגבר"]];
          let i = 0; while (i < A.length - 2 && t >= A[i + 1][0]) i++;
          const a = A[i], b = A[i + 1], u = Math.max(0, Math.min(1, (t - a[0]) / Math.max(1e-3, b[0] - a[0])));
          SH.demoHour.set(a[1] + (b[1] - a[1]) * u, a[2], true);
        }
        while (D.fl < FLY.length && t >= FLY[D.fl][0]) { const f = FLY[D.fl++]; try { if (fnc(ctx2.flyTo)) ctx2.flyTo(eyeClear(f[1], f[2]), f[2], 1800); } catch (_) {} }   // EYE_CLEAR_700
        // the trumpets and the cymbals, each once a run (SOUNDS_300)
        if (fnc(SH.sfx)) {   // TRUMPET_SYNC_700: הצלילים מן הטבלה (TERUAH_305: שתי השיטות; המצלתיים - בלולאה, MUSICIANS_305)
          const from = D.snd, re = D.resync || t - from > 1.5 || t < from, rate = (typeof tm_clock !== "undefined" && tm_clock && +tm_clock.rate > 0) ? +tm_clock.rate : 1, k = SLOW() / rate;
          D.resync = false;
          for (const g of segsNow()) {
            if (g.a > t || g.b <= Math.min(from, t)) continue;
            for (const n of g.n) {
              if (!re && n[0] > from && n[0] <= t) SH.sfx("trumpets", { pattern: "note", dur: n[1] * k, gain: n[2], f: n[3] });
              else if (re && n[0] <= t && n[0] + n[1] - t > 0.15) SH.sfx("trumpets", { pattern: "note", dur: (n[0] + n[1] - t) * k, gain: n[2], f: n[3] });   // (באמצע צליל: מה שנשאר ממנו)
            }
          }
        }
        D.snd = t;
      });
      // ===== SIMCHA_FOLLOW_S2 (fix-s2, 23.11.2026 - the user's notes 8 and 8א: "לא רואים את התקיעות"; "חלק מהזמן המצלמה מאבדת את המעקב
      // איתם") - one block, the trumpets' part only. (1) THE EYE FOLLOWS THE TWO PRIESTS from the cock's crow until they have turned their
      // faces to the west and said their words, to the demonstration's end (until now four fixed flights - at the tenth step and on the floor they stood at the picture's edge or out of
      // it, and on the way east they walked past the eye): every frame the eye is set by their place - before them and a little to the
      // south while they stand at the upper gate, go down the steps and blow on the court's floor (their faces and the trumpets, the
      // steps and the gate behind them), round to their side as they walk east, and behind them for the last stretch to the gate (the
      // wall is there), and at the gate, as they turn and speak, a little back and up - eased, so that it never jumps; never under the steps' surface. While a flight runs (the start), or the
      // demonstration is paused (a press on the model), the eye is the viewer's. (2) SH.simchaShoeva.trumpets(): the demonstration from
      // just before the blowing on the women's court's floor to its end (the row "התקיעות בהליכה לשער המזרח", 70-ui.js) - a new run each
      // time (start() stops the one before). The eye's distances and the timing of its turns - model choices.
      {
        const FOL0 = TD - 0.05, FOL1 = TEND;   // to the end: the closing words are said by them at the gate (the wide closing view - from the wall's far side - hid them)
        for (let i = FLY.length - 1; i >= 0; i--) if (FLY[i][0] >= TD && FLY[i][0] < FOL1) FLY.splice(i, 1);   // the follow replaces them
        // [the clock, the eye's offset from the pair (x along the way east, up, z to the south)]
        const OFF = [[TD, [12, 8, 8]], [TD + 19.9, [12, 8, 8]], [TD + 25.5, [2, 8, 12]], [TD + 30.5, [-18, 8, 8]], [TD + 40, [-18, 8, 8]], [TD + 47, [-22, 13, 13]]];   // HAKHEL_EAST_488: at the gate 18 behind them (until now 10) - 20 amot and more from the women on the east balcony   // high enough to see them over the people
        const offAt = (t) => {
          if (t <= OFF[0][0]) return OFF[0][1];
          for (let i = 0; i + 1 < OFF.length; i++) if (t <= OFF[i + 1][0]) { const a = OFF[i], b = OFF[i + 1], u = ss(a[0], b[0], t); return a[1].map((v, q) => v + (b[1][q] - v) * u); }
          return OFF[OFF.length - 1][1];
        };
        const F = { e: null, l: null, lt: 0 };
        const pair = () => { const ks = B && B.koh; if (!ks || !ks.length) return null; let x = 0, y = 0; for (const k of ks) { x += k.G.position.x; y += k.G.position.y; } return [x / ks.length, y / ks.length, 0]; };
        const want = (t) => {
          const p = pair();
          if (!p) return null;
          const o = offAt(t), ex = p[0] + o[0], ez = p[2] + o[2];
          const ey = Math.max(p[1] + o[1], stepY(ex, ez, ridSteps()) + 2.2);
          const wq = fnc(SH.warpP) ? SH.warpP : (a) => a;   // WARP_FLOOR_487: the pair's numbers are the house's - the eye where they are shown
          return [wq([ex, ey, ez]), wq([p[0] + o[0] * 0.12, p[1] + 1.8, p[2]])];
        };
        if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => {
          const now = performance.now(), dt = Math.min(0.25, Math.max(0, (now - (F.lt || now)) / 1000));
          F.lt = now;
          if (!D.run || D.pausedAt != null) { F.e = null; return; }
          const t = tNow();
          if (t < FOL0 || t > FOL1) { F.e = null; return; }
          if (fnc(ctx2.camFlying) && ctx2.camFlying()) { F.e = null; return; }
          const w = want(t), cam = ctx2.camera, c = ctx2.controls;
          if (!w || !cam) return;
          if (!F.e) { F.e = cam.position.toArray(); F.l = c && c.target ? c.target.toArray() : w[1]; }
          const k = 1 - Math.exp(-dt * 3.2);
          for (let q = 0; q < 3; q++) { F.e[q] += (w[0][q] - F.e[q]) * k; F.l[q] += (w[1][q] - F.l[q]) * k; }
          cam.position.set(F.e[0], F.e[1], F.e[2]);
          if (c && c.target) c.target.set(F.l[0], F.l[1], F.l[2]);
          cam.lookAt(F.l[0], F.l[1], F.l[2]);
        });
        SH.simchaShoeva.trumpets = () => {
          start();
          SH.simchaShoeva.seek(TD + 13.6);
          apply(TD + 13.6);
          D.snd = TD + 13.6;   // TEKIA_ONCE_G1: the blasts before this point are not sounded again at the jump
          D.resync = false;   // (TRUMPET_SYNC_700: ואין צליל באמצעו ברגע הזה)
          const w = want(TD + 13.6);
          if (w && fnc(ctx2.flyTo)) { try { ctx2.flyTo(w[0], w[1], 1800); } catch (_) {} }
        };
        SH.simchaShoeva.TD = TD;   // (the tests: the cock's crow on the demonstration's clock)
      }
      // ===== end SIMCHA_FOLLOW_S2
      // the pill on the model, over the women's court
      const MB = Array.isArray(SH.modelButtons) ? SH.modelButtons : (SH.modelButtons = []);
      MB.push({
        id: "simcha-shoeva", label: "הדגמה: שמחת בית השואבה", labelOn: "עצור את ההדגמה", maxDist: 260,
        title: "״כל מי שלא ראה שמחת בית השואבה, לא ראה שמחה מימיו״ (סוכה ה, א) — הגזוזטראות על הזיזים, המנורות של זהב, החסידים ואנשי מעשה מרקדים באבוקות, הלוים על חמש עשרה המעלות, ובקריאת הגבר — שני הכהנים בחצוצרות.",
        anchor: () => { const p = ctx2.camera && ctx2.camera.position; return p && !D.run && p.x > 70 && p.x < 360 && Math.abs(p.z) < 190 && p.y < 280 ? [161, YB + 8, 0] : null; },
        get: () => D.run,
        set: (on) => { if (on) start(); else stop(); }
      });
    }
    // ---------- ARAVAH_B2 (fix-b2, 22.11.2026 - the user's decisions 56 and 80): THE WILLOW'S COMMANDMENT AND THE CIRCUIT OF THE ALTAR ----------
    // Mishnah Sukkah 4:5 (56:44): "מצות ערבה כיצד, מקום היה למטה מירושלים, ונקרא מוצא. יורדין לשם ומלקטין משם מרביות של ערבה, ובאין וזוקפין
    // אותן בצדי המזבח, וראשיהן כפופין על גבי המזבח. תקעו והריעו ותקעו. בכל יום מקיפין את המזבח פעם אחת, ואומרים, אנא ה' הושיעה נא, אנא ה'
    // הצליחה נא... ואותו היום מקיפין את המזבח שבע פעמים"; Sukkah 45a (108:1165-1166): eleven amot long, "כדי שיהו גוחות על גבי המזבח אמה".
    // From Rav Chaim Kanievsky, as brought in Chalamish ("אלחנן וחיים שמחים בירושלים", the list of sources, on pp. 25, 30): "יש ערבות רבות
    // שממלאות את צדי המזבח, ולא מעטות"; "הערבות צריכות להיות מנחות ישירות על היסוד ולא בתוך כלי, וכנראה היו לערבות גזעים עבים"; "הערבות מנחות
    // רק במקום שיש יסוד, וזה נקרא להקיף את המזבח" - and perhaps not in the east and the south. So: many willows, thick at the foot, standing
    // on the yesod - all along the north and the west - eleven amot high, their heads bent an amah over the altar's top. THE CIRCUIT
    // (SH.aravah.circuit, the row "הקפת המזבח"): "priests" (the default) - priests alone go round (Rashi, Sukkah 43b, 2163:2025: "אבל ישראל לא
    // היה נכנס בין האולם ולמזבח"; the Tosafot, the Ritva, the Meiri, the Ran, the Gra; Kelim 1:8-9); "all" - Israelites too (the Or Zarua,
    // part 2, 315 - 3930:3793 - in the name of the Yerushalmi). The figures go round the altar and its ramp, a branch in each hand, while the
    // demonstration is shown (a place's feature, untimed). No tefillin - Chol HaMoed (SH.tefOff). MODEL CHOICES: the willows' number and form,
    // the way round (outside the ramp too), the walkers' number and pace. FOUR_K: what they hold - the four species in netilah (below).
    await tm_yield();   // LOAD_SLICE_R10
    {
      const AG = grp("aravahDemo", false);
      AG.userData.noPickTree = true;   // NOPICK_TREE_470: the walkers are no floor (the floor under them is taken with them hidden too: mkPath)
      const altDz = () => { const AP = SH.altarPlace; return AP && AP.dz && typeof AP.dz[AP.current] === "number" ? AP.dz[AP.current] : 12.5; };
      const F = LV.KOH, YT = F + 1;   // the yesod's top
      const AR = { circuit: "priests", built: false, walkers: { priests: [], all: [] }, t0: 0, pausedAt: null };
      const AR_SP = 2.4;   // ROUND_HOLD_470: the walkers' pace on the way, amot a second (pose; roundLeft below)
      const trunkM = new MeshStandardMaterial({ color: 0x6d6a3e, roughness: 0.85 });
      const leafM = new MeshStandardMaterial({ color: 0x6f9a52, roughness: 0.8, side: DoubleSide });
      const leafIM = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, side: DoubleSide });
      const WG = {};   // the willows for each altar's measure (32, or R. Yose's 28), built when first shown
      const curW = () => (SH.altarMeasures && SH.altarMeasures.mode === "yose") ? 28 : 32;
      const willows = (W) => {
        if (WG[W]) return WG[W];
        const WGr = WG[W] = new Group(); WGr.name = "aravahWillows" + W; AG.add(WGr);
        const x0 = 71.5 - W, z1 = -19.5 + W;   // the altar's frame (40-altar.js): its north-east corner fixed at (71.5, -19.5)
        const trunks = [], leaves = [];
        let q = 22112026;
        const rr = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
        // a willow: [foot x, z], the inward direction [ix, iz]
        // a willow ("מרביות של ערבה" - long branches, the Bartenura's "נטיעות"): a thick foot on the yesod, a long stem bending at its head over
        // the altar's top (Sukkah 45a: "כדי שיהו גוחות על המזבח אמה"), a few side shoots, and narrow hanging leaves on the upper two thirds
        const tubeOf = (pts, r0, r1, segs) => {
          const curve = new CatmullRomCurve3(pts), tube = new TubeGeometry(curve, segs, 1, 6, false), pos = tube.attributes.position;
          for (let i = 0; i < pos.count; i++) {   // taper: each ring of the tube round its own centre
            const ring = Math.floor(i / 7), u = ring / segs, c = curve.getPointAt(u), r = r0 + (r1 - r0) * Math.pow(u, 0.6);
            pos.setXYZ(i, c.x + (pos.getX(i) - c.x) * r, c.y + (pos.getY(i) - c.y) * r, c.z + (pos.getZ(i) - c.z) * r);
          }
          trunks.push(tube);
          return curve;
        };
        const leafAlong = (curve, u0, n, spread) => {
          for (let k = 0; k < n; k++) {
            const u = u0 + (1 - u0) * Math.sqrt(rr()), p = curve.getPoint(Math.min(1, u)), a = rr() * Math.PI * 2, s = 0.04 + rr() * spread;
            leaves.push([p.x + Math.cos(a) * s, p.y + (rr() - 0.3) * 0.2, p.z + Math.sin(a) * s, rr() * Math.PI * 2, 0.25 + rr() * 0.75, rr()]);
          }
        };
        const willow = (fx, fz, ix, iz) => {
          const H = 10.6 + rr() * 0.8, reach = 2.5 + rr() * 0.6, px = -iz, pz = ix, sw = (rr() - 0.5) * 0.5, pts = [];
          for (let i = 0; i <= 10; i++) {
            const u = i / 10, y = YT + H * (u < 0.8 ? u : 0.8 + (u - 0.8) * 0.55);
            const bend = u < 0.72 ? 0.1 * u : 0.072 + Math.pow((u - 0.72) / 0.28, 1.5) * reach;   // the head bends over the altar
            pts.push(new Vector3(fx + ix * bend + px * sw * u, y, fz + iz * bend + pz * sw * u));
          }
          const ext = [H, sw], main = tubeOf(pts, 0.17 + rr() * 0.05, 0.035, 16);   // "וכנראה היו לערבות גזעים עבים"
          leafAlong(main, 0.38, 60, 0.3);
          const nb = 3 + Math.floor(rr() * 3);
          for (let b = 0; b < nb; b++) {
            const u0 = 0.3 + rr() * 0.4, p0 = main.getPoint(u0), side = (b % 2 ? 1 : -1) * (0.5 + rr() * 0.6), len = 1.8 + rr() * 1.8, inw = 0.3 + rr() * 0.6;
            const P = (t, up) => new Vector3(p0.x + px * side * t + ix * inw * t * t, p0.y + up, p0.z + pz * side * t + iz * inw * t * t);
            const bc = tubeOf([P(0, 0), P(0.45, len * 0.5), P(0.85, len * 0.85), P(1.2, len * 0.9 - 0.5)], 0.05, 0.015, 8);
            leafAlong(bc, 0.25, 32, 0.22);
          }
          return ext;
        };
        // ARAVA_SEE_702: חמש מן הערבות שבצפון - כל אחת לבדה, כדי שיזקפו אותן (tm_aravaRaise)
        const RX = [46.4, 50.6, 54.8, 59, 63.2], up1 = WGr.userData.raise = [];
        for (let x = x0 + 0.5, k = 0; x < 71.2; x += 0.95 + (rr() - 0.5) * 0.35, k++) {   // along the north, on the yesod
          const z = k % 2 ? -18.85 : -19.2, n0 = trunks.length, m0 = leaves.length, [H, sw] = willow(x, z, 0, 1);
          if (RX.length && x >= RX[0]) { RX.shift(); const g1 = new Group(); g1.position.set(x, YT, z); WGr.add(g1); tm_willowMesh(g1, trunks.splice(n0), leaves.splice(m0), trunkM, leafIM, [x, YT, z]); up1.push({ g: g1, H, sw }); }
        }
        for (let z = -18.2, k = 0; z < z1 - 0.5; z += 0.95 + (rr() - 0.5) * 0.35, k++) willow(k % 2 ? x0 + 0.65 : x0 + 0.3, z, 1, 0);   // along the west
        tm_willowMesh(WGr, trunks, leaves, trunkM, leafIM);
        WGr.userData.x0 = x0;
        return WGr;
      };
      const LB = [];   // the labels, in the altar's frame (z without the place's shift): moved with it
      const build = () => {
        if (AR.built) return;
        AR.built = true;
        // the walkers: priests in white; with the reading "all", Israelites in their own clothes too
        try {
          const PP = tm_people(ctx2), branchG = new CylinderGeometry(0.02, 0.03, 1.6, 5).translate(0, 0.8, 0);
          // the priests: a willow's branch in the right hand (Rashi, Sukkah 43b: "ביד נוטלין אותה ומנענעים ומקיפין בה הכהנים את המזבח");
          // the Israelites (the Or Zarua's Yerushalmi): "נוטלים את לולביהן בידיהן ימנית ואתרוגיהן בידיהן השמאלית"
          const lulavG = new CylinderGeometry(0.018, 0.026, 1.9, 5).translate(0, 0.95, 0), etrogG = new SphereGeometry(0.1, 10, 8).scale(1, 1.35, 1);
          const lulavM = new MeshStandardMaterial({ color: 0x5f7a3a, roughness: 0.8 }), etrogM = new MeshStandardMaterial({ color: 0xd9c23a, roughness: 0.6 });
          const twig = new BoxGeometry(0.04, 0.3, 0.006);
          // FOUR_K (fix-k, 23.11.2026 - the user via the coordinator: "הכהנים אמורים להקיף עם ארבעת המינים בנטילה, ולא סתם בסחיבה"): every
          // walker - the priests, and the Israelites in the reading "all" - holds the four species in netilah all the way round: the lulav with
          // its hadassim and aravot upright in his right hand, the etrog in his left, the two hands close before his chest (shared/frag/arm-k.js:
          // the kit's arms and hand.js's hands, closed round the binding and round the etrog). Until now the priests carried a willow's branch
          // aside in a hanging hand, and the Israelites' lulav and etrog stood by their sides, not in their hands
          //@@include arm-k
          // ARAVAH_209_K (the user's decision 209: "כהנים בערבה, ומתג ישראל — עם ד' מינים"): in the reading "priests" (o0) each priest holds a
          // willow's branch upright in his right hand, in netilah and shaken (Rashi in the card: "ביד נוטלין אותה ומנענעים ומקיפין בה"); in the
          // reading "all" (o1) every walker, priest and Israelite, the four species - the lulav in his right hand and the etrog in his left. Each
          // priest holds both, one shown at a time (pose, below)
          const AK = tm_armK(SH.priestKit), sleeveOf = {};
          const mk = (kind, robe, list, n, name, israel) => {
            for (let i = 0; i < n; i++) {
              const G = new Group(); G.visible = false; AG.add(G);
              const rc = Array.isArray(robe) ? robe[i % robe.length] : robe;
              PP.crowd(G, [[0, 0, 0]], { y: 0, s: 1.4, pose: "stand", kind, robe: rc, tone: () => i % 4, exact: true, avnet: kind === "kohen" ? undefined : false, armsDown: false, name, arms: AK ? false : undefined });
              if (AK) {
                const sm3 = sleeveOf[rc] || (sleeveOf[rc] = new MeshStandardMaterial({ color: rc, vertexColors: true, roughness: 0.9 }));
                if (israel) G.userData.hold = AK.four(G, sm3);
                else { const hs = G.userData.holds = { aravah: AK.branch(G, sm3), four: AK.four(G, sm3) }; for (const o of hs.four.parts) o.visible = false; G.userData.hold = hs.aravah; G.userData.holdK = "aravah"; }   // ARAVAH_209_K
                list.push(G); continue;
              }
              if (israel) {
                const l = new Mesh(lulavG, lulavM); l.position.set(-0.36, 1.15, 0.3); l.rotation.x = 0.12; G.add(l);
                const e = new Mesh(etrogG, etrogM); e.position.set(0.36, 1.3, 0.32); G.add(e);
              } else {
                const b = new Mesh(branchG, leafM); b.position.set(-0.36, 1.15, 0.3); b.rotation.z = 0.25; G.add(b);
                for (let j = 0; j < 7; j++) { const t = new Mesh(twig, leafM); t.position.set(-0.36 + 0.25 * (0.4 + j * 0.09) + (j % 2 ? 0.06 : -0.06), 1.15 + 1.6 * (0.4 + j * 0.09), 0.3); t.rotation.z = j % 2 ? -0.6 : 0.6; G.add(t); }
              }
              list.push(G);
            }
          };
          mk("kohen", 0xf1ede2, AR.walkers.priests, 24, "aravahPriest", false);   // ARAVA_SEE_702: טור של ממש (עד כאן ארבעה עשר, חמש עשרה אמה בין איש לאיש)
          mk("worker", [0x6b5a3e, 0x4a4f5a, 0x5c4a3a, 0x3e4a5e, 0x7a6a50], AR.walkers.all, 18, "aravahIsraelite", true);
          if (AK) AR.raiser = (WGr) => {   // ARAVA_SEE_702: הזוקפים, לערבות של המידה הנוכחית
            if (WGr.userData.raiser) return WGr.userData.raiser;
            const mat = sleeveOf[0xf1ede2] || (sleeveOf[0xf1ede2] = new MeshStandardMaterial({ color: 0xf1ede2, vertexColors: true, roughness: 0.9 }));
            const fig = (i) => { const G = new Group(); G.name = "aravahRaiser"; WGr.add(G); PP.crowd(G, [[0, 0, 0]], { y: 0, s: 1.4, pose: "stand", kind: "kohen", robe: 0xf1ede2, tone: () => (i + 1) % 4, exact: true, armsDown: false, arms: false, maxLv: 0, name: "aravahRaiser" }); return G; };
            return (WGr.userData.raiser = tm_aravaRaise(AK, fig, mat, WGr.userData.raise, F));
          };
        } catch (e) { console.warn("[aravah] walkers", e && e.message); }   // FOUR_K: said, not swallowed
        // ARAVAH_TRUMPETS_702 (מעבר על כל ההדגמות, 29.12.2026): הכתובית אומרת ״תקעו והריעו ותקעו״ (סוכה ד, ה), ואיש לא תקע. שני כהנים עומדים לצד המזבח במזרח, בינו לבין דרך המקיפים, ותוקעים
        // כשהכתובית עולה. מקומם לא נתפרש - בחירת מודל
        try { AR.tr = tm_trumpetPair(ctx2, AG, "aravahTrumpet"); AR.tr.up(0); } catch (e) { console.warn("[aravah] trumpets", e && e.message); }
      };
      // the labels are pushed at once (the labels' layer is drawn once, at the start), and follow the altar's place
      for (const [text, x, y, z, size] of [
        ["״ובאין וזוקפין אותן בצדי המזבח, וראשיהן כפופין על גבי המזבח״ (סוכה ד, ה)", 55.5, F + 15, -21.5, 1.6],
        ["הערבות על היסוד בלבד — מפי הגר״ח קניבסקי, כפי שהובא בחלמיש", 36.5, F + 13.2, -3.5, 1.2],
        ["״בכל יום מקיפין את המזבח פעם אחת, ואומרים, אנא ה׳ הושיעה נא״ (סוכה ד, ה)", 55.5, F + 17.2, 6, 1.5]]) {
        const l = { text, x, y, z: z + 12.5, size, layer: "aravahDemo" };
        ctx2.labels.push(l); LB.push([l, z]);
      }
      let lbDz = 12.5;
      const moveLabels = (dz) => {
        if (dz === lbDz) return;
        lbDz = dz;
        let lg = null; try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
        for (const [l, z] of LB) {
          const oz = l.z; l.z = z + dz;
          if (lg) for (const spr of lg.children) {
            if ((spr.userData && spr.userData.label === l) || (Math.abs(spr.position.x - l.x) < 1e-3 && Math.abs(spr.position.y - l.y) < 1e-3 && Math.abs(spr.position.z - oz) < 1e-3)) { spr.position.z = l.z; break; }
          }
        }
      };
      // the way round, in the altar's frame: a rounded rectangle round the altar and its ramp (x 36.5..74.5, z -22.5..45.5).
      // KIYOR_FIT_470 (the laver's new place - its base and its machine stood on this way, by the altar's south-west corner; the user: "לא
      // לשכוח לעדכן את כל ההדגמות!"): the way goes round them (55-tamid.js SH.kiyorAvoid, in the court's frame), and each walker stands on
      // the floor under him (round them the way climbs a step or two of the ulam's steps; until now every walker at the court's floor); made
      // again when the laver's layout or the altar's place changes
      let PATH = null, pathKey = "";
      const benchX = (x) => {   // ARAVAH_ROW_701 (להלן, mkPath): ראש שורת האיצטבא הקרובה
        try {
          const B = SH.benches, L = B && B.on && typeof B.rects === "function" ? B.rects() : [];
          let best = x, bd = 0.9;
          for (const r of L) { if (r[1] - r[0] > 1.2) continue; const c = (r[0] + r[1]) / 2, d = Math.abs(c - x); if (d < bd) { bd = d; best = c; } }
          return best;
        } catch (_) { return x; }
      };
      const mkPath = () => {
        // ARAVAH_FLOOR_603 (יוני, 16.12.2026: ״המסלול יהיה על רצפת העזרה בלבד״; המדידה של 16.12.2026): הצלע המערבית עוברת ברצועת הרצפה שבין רגל
        // מעלות האולם למזבח, לפי שיטת המעלות שנבחרה (רגל המעלות: ברטנורא 36.5, תפארת ישראל 38.5, הרמב״ם 23.5) - עד עכשיו עמדה תמיד ב־36.7, ובשיטת
        // תפארת ישראל כל הצלע עברה על שתי המעלות התחתונות
        const UFT = { bartenura: 36.5, tiferet: 38.5, rambam: 23.5 }, uft = SH.ulamSteps && UFT[SH.ulamSteps.mode] != null ? UFT[SH.ulamSteps.mode] : 36.5;
        const kTyt = !SH.kiyorPlace || SH.kiyorPlace.mode !== "ty";   // (כשהכיור עומד ברצועה הזאת עצמה - שיטת התוספות יום טוב - אין בה מעבר, והצלע נשארת במקומה)
        // ARAVAH_ROW_701 (הסריקה של 7.0.1, לפי ההוראה ״ששום דבר אינו מרחף״; נמדד 23.12.2026): בצלע המזרחית (x 74.5) ובעקיפה שבדרום־מזרח (x 68.8)
        // המקיפים הלכו לאורך הרווח שבין שתי שורות של האיצטבאות, בגובה ראשן - כאמה מעל רצפת הרווח, ושום שורה תחת כף הרגל (ההגבהה של
        // 58-warp.js נשארת גבוהה גם מעל רווח צר, כדי שמי שחוצה את השורות לא יקפץ). מעתה הצלעות שלאורך השורות עוברות על ראש השורה הקרובה
        const rowX = benchX;
        // AMAH_WALK_800 (יוני, 30.12.2026, 07:37: ״שאין הדגמות שנתקעות שם... אנשים שנופלים בתוך האמה?״; נמדד: הצלע הדרומית עברה שבע אמות לאורך התעלה הגלויה עצמה, שלוש שניות לכל איש): מדרום
        // לתעלה, אמה ושליש משפתה; ואת הזרוע שיורדת אל הנקב חוצים בפסיעה אחת
        let zA8 = 46.4; if (typeof SH.overAmah === "function" && SH.overAmah(42, zA8 + altDz(), 0.6)) zA8 += 1.5;
        const X0 = kTyt ? 36.7 : Math.max(36.7, Math.min(38.85, uft + 0.5)), X1 = rowX(74.5), Z0 = -22.5, Z1 = zA8, R = 3, P0 = [];   // KIYOR_FIT_470: 36.7 - off the edge of the steps' foot (36.5), where the floor under him flickered; 46.4 - past the benches' ends (45.5), the walkers sank into them
        const dz = altDz(), AV = typeof SH.kiyorAvoid === "function" ? SH.kiyorAvoid : null;
        const arc = (cx, cz, a0) => { for (let i = 0; i <= 6; i++) { const a = a0 + (Math.PI / 2) * i / 6; P0.push([cx + R * Math.cos(a), cz + R * Math.sin(a)]); } };
        arc(X1 - R, Z0 + R, -Math.PI / 2);
        // KIYOR_FIT_470 (found by the same checks): the south-east corner ran through the stair of the mesibah and the chambers of the south
        // (30-courts.js, x 72..91 from z 49.3 in the court's frame - SOUTH_SMALL_430) - where they reach the way, it turns in to x 68.8, east of
        // the ramp, between two rows of the benches, before them (in the altar's frame their edge is 49.3 - dz)
        const zS = 49.3 - dz - 1.2;
        if (zS < Z1) { const XS = rowX(68.8); P0.push([X1, Math.max(Z0 + R + 1, zS - 1.5)], [X1 - 1.2, Math.max(Z0 + R + 1, zS - 0.3)], [XS, Math.max(Z0 + R + 1, zS - 0.3)], [XS, Z1]); }
        else arc(X1 - R, Z1 - R, 0);
        arc(X0 + R, Z1 - R, Math.PI / 2); arc(X0 + R, Z0 + R, Math.PI);
        // ARAVAH_FLOOR_603: הדרך מחולקת לקטעים קצרים לפני העקיפה של הכיור, כדי שהעקיפה תהיה ליד הכיור בלבד. עד עכשיו כל הצלע המערבית הייתה קטע
        // אחד, והעקיפה הטתה את כולה באלכסון - המקיפים הלכו כעשרים אמה על המעלה התחתונה של האולם
        let P1 = P0;
        { const D = []; for (let i = 0; i < P0.length; i++) { const a = P0[i], b = P0[(i + 1) % P0.length], m = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.5)); for (let k = 0; k < m; k++) D.push([a[0] + (b[0] - a[0]) * k / m, a[1] + (b[1] - a[1]) * k / m]); } P1 = D; }
        if (AV) { const w = AV(P1.concat([P1[0]]).map((q) => [q[0], q[1] + dz])); P1 = w.slice(0, -1).map((q) => [q[0], q[1] - dz]); }
        // ARAVAH_FLOOR_603 (״מסביב ליסוד המזבח, ולא עליו״): כשהעקיפה של הכיור דוחפת את הדרך מזרחה, אל היסוד שבמערב המזבח (נמדד בשיטת תפארת
        // ישראל למעלות האולם, שם נשארת אמה אחת בין המעלות למזבח), הדרך עוקפת מן הצד השני, מעל המעלות
        { const XA = 71.5 - curW() - 0.65; P1 = P1.map((q) => (q[0] > XA && q[0] < XA + 4 && q[1] > -20.2 && q[1] < 21.2 ? [Math.max(X0 - 4, 2 * X0 - q[0]), q[1]] : q)); }
        // ARAVAH_FLOOR_603: גובה הדרך הוא רצפת העזרה, חוץ ממעלות האולם (במקום שהעקיפה של הכיור עולה עליהן). הוא אינו נלקח עוד מכל מה שנמצא
        // תחת הדרך: כל דמות שעומדת מעל שורת איצטבא כבר מורמת אל ראשה (58-warp.js, BENCH_FEET_487), וכשגם הדרך עצמה עלתה אל ראש השורה, המקיף
        // צויר אמה שלמה באוויר מעליה (נמדד: עד שתי אמות מעל הרצפה, בפינות ולאורך הצלע הצפונית). וכן אחרי החלפת מקום המזבח נמדדה בצלע הדרומית
        // עלייה של אמה וחצי עד שתיים ורבע אל גוף שכבר אינו שם
        const P = [];
        for (let i = 0; i < P1.length; i++) {
          const a = P1[i], b = P1[(i + 1) % P1.length], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.3));
          for (let k = 0; k < n; k++) {
            const x = a[0] + (b[0] - a[0]) * k / n, z = a[1] + (b[1] - a[1]) * k / n;
            let y = F; try { const f = typeof SH.floorYH === "function" ? SH.floorYH(x, F + 3.2, z + dz) : typeof SH.floorY === "function" ? SH.floorY(x, F + 3.2, z + dz) : NaN; if (isFinite(f) && f > F - 0.5 && f < F + 3 && (f <= F + 0.05 || x < uft + 0.02)) y = f; } catch (_) {}   // (on the steps; ARAVAH_FLOOR_603: בכל מקום אחר - גובה הרצפה, וההרמה הכללית מעלה אותו אל ראש האיצטבא - "דמסגי אאיצטבי")
            P.push([x, z, y]);
          }
        }
        const L = [0]; for (let i = 1; i <= P.length; i++) { const a = P[i - 1], b = P[i % P.length]; L.push(L[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
        return { P, L, len: L[P.length] };
      };
      const pathNow = () => {
        const k = ((SH.kiyorLayout && SH.kiyorLayout.key) || "") + "|" + altDz() + "|" + ((SH.ulamSteps && SH.ulamSteps.mode) || "") + "|" + ((SH.kiyorPlace && SH.kiyorPlace.mode) || "") + "|" + ((SH.benches && SH.benches.ver) || 0);   // ARAVAH_FLOOR_603: גם שיטת מעלות האולם והאיצטבאות כפי שהן מצוירות
        if (!PATH || k !== pathKey) { pathKey = k; const was = AG.visible; AG.visible = false; try { PATH = mkPath(); } finally { AG.visible = was; } }
        return PATH;
      };
      const at = (s) => {   // a point on the way at arc length s: [x, z, yaw, the floor]
        const { P, L, len } = pathNow(); s = ((s % len) + len) % len;
        let i = 1; while (i < L.length && L[i] < s) i++;
        const a = P[(i - 1) % P.length], b = P[i % P.length], u = (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]);
        return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(a[0] - b[0], a[1] - b[1]), u < 0.5 ? a[2] : b[2]];   // walking toward smaller s (the floor of the nearer sample: up a step at once, not halfway up its face)
      };
      // the way's direction: on the south side eastward, then north on the east side - the altar on the left, as one who turns to the
      // right from the ramp and goes round (a model choice: the Mishnah does not say). The walkers are in AG, which carries the place's shift
      const pose = () => {
        const t = ((AR.pausedAt != null ? AR.pausedAt : performance.now()) - AR.t0) / 1000, sp = AR_SP;   // ARAVAH_PAUSE_470: held while paused
        const list = AR.circuit === "all" ? AR.walkers.priests.concat(AR.walkers.all) : AR.walkers.priests;
        for (const G of AR.walkers.priests.concat(AR.walkers.all)) if (!list.includes(G)) G.visible = false;
        const gap = pathNow().len / list.length, per = pathNow().len / sp, tu = ((t % per) + per) % per, first = AR.story && tu < 0.335 * per;   // ARAVA_SEE_702: בזמן הזקיפה עוד אין מקיפים
        { const W1 = willows(curW()), rk = (first || W1.userData.raiser) && AR.raiser ? AR.raiser(W1) : null; if (rk) rk.set(AR.story && tu < TM_ARAVA_U[0] * per ? tu : null, TM_ARAVA_U[0] * per); }
        if (AR.tr) { const [u, n] = tm_aravahBlow(t, pathNow().len / sp); AR.tr.up(u); if (n >= 0 && n !== AR.blown && AR.pausedAt == null) { AR.blown = n; if (typeof SH.sfx === "function") { try { SH.sfx("trumpets"); } catch (_) {} } } }   // ARAVAH_TRUMPETS_702
        list.forEach((G, i) => {
          const [x, z, yaw, fy] = at(-t * sp + i * gap);
          // ARAVAH_SMOOTH_603 (בדיקת ההערות מול 6.0.2, ב 22: ״הולכים ולא קופצים״; נמדד 16.12.2026: מקיף עלה אמה שלמה בחמישים אלפיות שנייה, אל
          // משטח גבוה שבדרכו): הגובה עוקב אחרי הרצפה בהדרגה - קבוע זמן של רבע שנייה - ולא בבת אחת
          const ud = G.userData, nowS = t; let gy = fy;
          if (Number.isFinite(ud.arFy) && Number.isFinite(ud.arT) && nowS > ud.arT && nowS - ud.arT < 1) gy = ud.arFy + (fy - ud.arFy) * (1 - Math.exp(-(nowS - ud.arT) / 0.25));
          ud.arFy = gy; ud.arT = nowS;
          G.position.set(x, gy + Math.abs(Math.sin(t * 4.2 + i * 1.3)) * 0.05, z); G.rotation.y = yaw; G.visible = !first;   // KIYOR_FIT_470: on the floor under him
          { const hs = G.userData.holds, want = AR.circuit === "all" ? "four" : "aravah";   // ARAVAH_209_K: the priest's - by the reading
            if (hs && G.userData.holdK !== want) { for (const o of hs[G.userData.holdK].parts) o.visible = false; for (const o of hs[want].parts) o.visible = true; G.userData.hold = hs[want]; G.userData.holdK = want; } }
          if (G.userData.hold && G.userData.hold.tick) G.userData.hold.tick(t + i * 0.37);   // FOUR_K: the willow shaken
        });
      };
      const sync = () => {
        const dz = altDz(), W = curW();
        AG.position.z = dz; moveLabels(dz);
        if (AR.tr) { const x = benchX(72.3); AR.tr.at([[x, F, -7, 2.45], [x, F, -9.3, 2.45]]); }   // ARAVAH_TRUMPETS_702: פניהם לצפון־מזרח, אל המקיפים; על ראש שורת האיצטבא הקרובה, כמו המקיפים
        const WGr = willows(W);
        for (const k in WG) WG[k].visible = WG[k] === WGr;
      };
      // GIGIYOT_700 (יוני, 18.12.2026, סעיף 8 בדוח המעבר על המשניות: ״תכניס כמתג בהדגמה״): משנה סוכה ד, ו (56:45): ״כמעשהו בחל כך מעשהו
      // בשבת, אלא שהיו מלקטין אותן מערב שבת ומניחים אותן בגיגיות של זהב, כדי שלא יכמשו״; רש״י (סוכה מה., 2163:2085): ״גיגיות - קונ״ש של זהב
      // מלאות מים״; וכן הברטנורא (588:207): ״כלים של זהב מלאים מים״. בשבת (SH.aravah.setShabbat) - שלוש גיגיות של זהב מלאות מים, ובהן
      // ערבות, על רצפת העזרה בצפון המזבח. מספרן, צורתן, גודלן ומקומן - בחירות מודל (המקום לא נתפרש)
      const GG = new Group(); GG.name = "aravahGigiyot"; GG.visible = false; AG.add(GG);
      let ggBuilt = false;
      // GIG_LABEL_700 (19.12.2026): התווית של הגיגיות נרשמת כאן, בבניית הבית, עם שאר תוויות הערבה - עד כאן נרשמה רק כשהגיגיות נבנו
      // (אחרי שתמונות התוויות כבר נעשו), ולכן לא הוצגה כלל. היא נראית רק כשגם ההדגמה וגם הגיגיות מוצגות, וזזה עם המזבח כמו שאר התוויות (LB)
      { ctx2.layers = ctx2.layers || {}; ctx2.layers.aravahGigiyot = GG;
        const l = { text: "בשבת — ״מלקטין אותן מערב שבת ומניחים אותן בגיגיות של זהב, כדי שלא יכמשו״ (סוכה ד, ו)", x: 79.8, y: F + 9.5, z: -24.5 + 12.5, size: 1.2, layers: ["aravahDemo", "aravahGigiyot"] };
        ctx2.labels.push(l); LB.push([l, -24.5]); }
      const buildGig = () => {
        if (ggBuilt) return; ggBuilt = true;
        const tubG = new LatheGeometry([[0, 0], [0.9, 0], [1.05, 0.08], [1.2, 0.5], [1.32, 1.0], [1.4, 1.05], [1.3, 1.08], [1.18, 0.55], [1.02, 0.14], [0, 0.12]].map(([r, y]) => new Vector2(r, y)), 32);
        const waterM = new MeshStandardMaterial({ color: 0x6f8f96, roughness: 0.15, metalness: 0.1 });
        const waterG = new CylinderGeometry(1.2, 1.2, 0.02, 32);
        let q = 1812026; const rr = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
        for (const [x, z] of [[79.8, -28], [79.8, -24.5], [79.8, -21]]) {   // GIGIYOT_FLOOR_700 (יוני, 19.12.2026: ״לא יכול להיות בתוך האיצטבאות״): על רצפה פנויה בצפון־מזרח המזבח, בין סוף האיצטבאות (x 76) לבין המדרגה (x 83)
          const t = new Mesh(tubG, tm_vgold(M2.gold)); t.position.set(x, F, z); t.castShadow = true; GG.add(t);
          const w = new Mesh(waterG, waterM); w.position.set(x, F + 0.92, z); GG.add(w);
          for (let k = 0; k < 9; k++) {   // ערבות ארוכות, עומדות בגיגית ונוטות לצדדים
            const a = rr() * Math.PI * 2, r0 = rr() * 0.6, lean = 0.12 + rr() * 0.18, H = 5.5 + rr() * 2.5;
            const p0 = new Vector3(x + Math.cos(a) * r0, F + 0.3, z + Math.sin(a) * r0);
            const p1 = new Vector3(p0.x + Math.cos(a) * lean * H * 0.5, F + 0.3 + H * 0.55, p0.z + Math.sin(a) * lean * H * 0.5);
            const p2 = new Vector3(p0.x + Math.cos(a) * lean * H * 1.2, F + 0.3 + H, p0.z + Math.sin(a) * lean * H * 1.2);
            const c = new CatmullRomCurve3([p0, p1, p2]);
            const st = new Mesh(new TubeGeometry(c, 10, 0.05, 5, false), trunkM); st.castShadow = true; GG.add(st);
            const lv = [];
            for (let m = 0; m < 26; m++) { const u = 0.3 + 0.7 * rr(), pp = c.getPoint(u); const g = new PlaneGeometry(0.07, 0.55); g.rotateY(rr() * Math.PI); g.rotateZ((rr() - 0.5) * 0.6); g.translate(pp.x, pp.y - 0.2, pp.z); lv.push(g); }
            const lm = new Mesh(mergeGeometries(lv), leafM); GG.add(lm);
          }
        }
      };
      const tefOn = (on) => { const TO = SH.tefOff || (SH.tefOff = new Set()); if (on) TO.add("aravah"); else TO.delete("aravah"); };
      SH.aravah = {
        get shabbat() { return GG.visible; },
        setShabbat(on) { if (on) buildGig(); GG.visible = !!on; if (ctx2.requestRender) ctx2.requestRender(); return GG.visible; },
        get circuit() { return AR.circuit; },
        setCircuit(m) { AR.circuit = m === "all" ? "all" : "priests"; if (AG.visible) pose(); return AR.circuit; },
        show() { const F2 = SH.features && SH.features.aravah; if (F2 && !F2.isOn()) F2.on(); }
      };
      SH.features = SH.features || {};
      SH.features.aravah = { key: "aravah", timed: false, isOn: () => AG.visible,
        on: () => { build(); sync(); AR.t0 = performance.now(); AR.blown = -1; AR.pausedAt = null; AG.visible = true; tefOn(true); pose(); },
        off: () => { AG.visible = false; AR.pausedAt = null; AR.story = false; tefOn(false); } };
      // DEMO_STOP_G (the user, 23.11.2026 01:18: "הדגמת הערבה לא נעצרה, למרות שאני בכרכוב בכלל"): the circuit is a demonstration like the others -
      // any switch, place or view (90-entry.js: the click that calls stopDemos) ends it and takes its figures away; its own place and row turn
      // it on again after that click
      // ARAVAH_PAUSE_470 (the scan of 1.12.2026: the circuit had no bar of its own - the bar is built for a demonstration that can pause): as
      // the other demonstrations of this file (simcha-shoeva) - pause, resume, paused, restart; the circuit's clock held while it is paused
      // ROUND_HOLD_470 (the scan of 1.12.2026, V-B-25: a reading's slide that turned it on stood two minutes - the engine's cap - for an
      // endless circuit): continuous, as Beit Rishon's, with roundLeft() - the seconds left of the present circuit (the way's length at the
      // walkers' pace), so that a slide of the presentation shows one circuit
      // ARAVAH_CAP_503 (הסריקה 12.2026, ב2 32: ״מצלמה קבועה, בלי כתובית ובלי פס התקדמות״): פס ההתקדמות - חלק ההקפה שעבר (frac); כתובית בלשון
      // המשנה, לפי חלקי ההקפה; והמבט - כשההדגמה נפתחת מן התפריט או מן הכרטיס, המצלמה מקיפה את המזבח עם המקיפים (סיבוב אחד, לאט), ואז נשארת
      let acap = null;
      const acapEl = () => {
        if (acap) return acap;
        acap = document.createElement("div"); acap.id = "tm-aravah-cap"; acap.setAttribute("dir", "rtl");
        Object.assign(acap.style, { position: "fixed", left: "50%", bottom: "64px", transform: "translateX(-50%)", maxWidth: "min(820px, 78vw)",
          background: "rgba(var(--tm-ui-rgb, 42,32,22), 0.84)", color: "#f4ead0", font: "17px/1.55 var(--font-main, inherit)", padding: "8px 18px",
          borderRadius: "10px", zIndex: "40", pointerEvents: "none", textAlign: "center", userSelect: "none", boxShadow: "0 2px 10px rgba(0,0,0,0.35)", display: "none" });
        document.body.appendChild(acap); return acap;
      };
      const ACAPS = TM_ARAVA_CAPS;
      const aFrac = () => { const per = pathNow().len / AR_SP, t = ((AR.pausedAt != null ? AR.pausedAt : performance.now()) - AR.t0) / 1000; return per > 0 ? (((t % per) + per) % per) / per : 0; };
      let camT0 = -1, camLb = null;
      const lbBack = () => { if (camLb) { camLb[0].visible = camLb[1]; camLb = null; } };
      SH.aravah.tour = () => { camT0 = performance.now(); AR.story = true; if (!camLb) { let lg = null; try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {} if (lg) { camLb = [lg, lg.visible]; lg.visible = false; } } };   // בהתחלת המקום והכרטיס (70-ui.slots.js): סיבוב איטי אחד של המבט
      const camStep = () => {
        if (camT0 < 0) return;
        const C = ctx2.camera, CT = ctx2.controls;
        if (!C || !CT) return;
        if (typeof ctx2.camFlying === "function" && ctx2.camFlying()) { camT0 = performance.now(); return; }   // אחרי טיסת המקום
        const u = aFrac();   // ARAVAH_LOOP_702 (29.12.2026): המבט לפי שעון ההקפה, כמו הכתוביות - שלושה מבטים לשלוש כתוביות, וחוזר חלילה כל זמן שההדגמה פועלת (עד כאן נשאר המבט הרחב לבדו, והכתוביות חזרו מתחילתן)
        // ARAVA_SEE_702: ארבעה מבטים, אחד לכל כתובית (shared/frag/arava-kit.js); עד כאן שלושה, ובהם נראה כהן אחד בלבד
        const dz = altDz(), P0 = pathNow(), n = AR.circuit === "all" ? AR.walkers.priests.length + AR.walkers.all.length : AR.walkers.priests.length;
        const [P7, Q7] = tm_aravaEye(u, { F, cx: 55.5, cz: -3.5 + dz, dz, zN: -19.5, xs: [46.4, 63.2], tr: [benchX(72.3), -8.15], at, len: P0.len, n, sp: AR_SP, t: ((AR.pausedAt != null ? AR.pausedAt : performance.now()) - AR.t0) / 1000, pz: 0, R: [40, 62, 30], A: [-0.75, -1.15], st: camS });
        const p = SH.warpP ? SH.warpP(P7) : P7, q = SH.warpP ? SH.warpP(Q7) : Q7;
        C.position.set(p[0], p[1], p[2]); CT.target.set(q[0], q[1], q[2]);
      };
      const camS = { i: -1, u: 2, gap: 0 };
      const stopCam = () => { camT0 = -1; lbBack(); };
      for (const ev of ["pointerdown", "wheel", "touchstart", "keydown"]) window.addEventListener(ev, stopCam, true);   // המשתמש לוקח את המבט
      (SH.demoStops || (SH.demoStops = [])).push({ id: "aravahDemo", continuous: true, running: () => AG.visible, stop: () => { stopCam(); if (acap) acap.style.display = "none"; SH.features.aravah.off(); },
        frac: () => (AG.visible ? aFrac() : -1), total: () => pathNow().len / AR_SP * 1000,   // DEMO_SCRUB_702: הקפה אחת
        roundLeft: () => { const per = pathNow().len / AR_SP, t = ((AR.pausedAt != null ? AR.pausedAt : performance.now()) - AR.t0) / 1000; return per > 0 ? Math.max(0, per - (((t % per) + per) % per)) : 0; },
        pause: () => { if (AG.visible && AR.pausedAt == null) AR.pausedAt = performance.now(); },
        resume: () => { if (AR.pausedAt == null) return; AR.t0 += performance.now() - AR.pausedAt; AR.pausedAt = null; },
        paused: () => AR.pausedAt != null,
        restart: () => { const st = AR.story; SH.features.aravah.off(); SH.features.aravah.on(); AR.story = st; } });
      if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => {
        if (!AG.visible) { if (acap && acap.style.display !== "none") acap.style.display = "none"; camT0 = -1; lbBack(); return; }
        sync();
        pose();
        { const f = aFrac(); let txt = ""; for (const [t0, tx] of ACAPS) if (f >= t0) txt = tx; txt = tm_en(txt); const el = acapEl(); if (el.textContent !== txt) el.textContent = txt; if (el.style.display !== "block") el.style.display = "block"; }   // ARAVAH_CAP_503
        camStep();
      });
    }
    // ---------- EXEDRA_B2 (fix-b2, 22.11.2026 - the user's decisions 59 and 65): THE EXEDRAS ROUND THE COURT ----------
    // Tamid 1:3 (88:4): "ונחלקו לשתי כתות, אלו הולכים באכסדרא דרך המזרח, ואלו הולכים באכסדרא דרך המערב"; Tamid 28b (138:83-84): "ומי הוו
    // אכסדראות בעזרה?... אמר רב חסדא: באכסדראות של בנין". Two readings (the row "האכסדראות שבעזרה"): THE RAMBAM (the default; his commentary,
    // Tamid 1:3 - 575:8 - "אכסדרא הנזכרת כאן הוא גוף בולט מגוף כתלי העזרה שסביב על כולה, והוא שאמרו אכסדראות של בנין היו, ולא היה שם גג
    // של קורות כשאר הזיזים"; Beit HaBechirah 1:9 - 337:11 - "אלא של אבנים או לבנים"): a built stone body standing out of the court's walls,
    // all round, no beams and no columns - drawn as a stone overhang on corbels; THE BARTENURA (634:31): "עמודים יוצאים חוץ לכתלי העזרה,
    // ומן העמודים ועד כתלי העזרה היה סכך על גביהן... והמזבח היה שלא במקום הסכך" - columns, and a covering from them to the walls. The run
    // follows the faces the courts' module built (the court's walls and the fronts of the chambers in it - found by rays at load, the gates
    // left open). MODEL CHOICES: the depth (4 amot), the heights, the corbels' and the columns' spacing and form, the covering's material;
    // the Rambam's "body" as an overhang (rather than a raised walk on the floor) - a question for the user.
    await tm_yield();   // LOAD_SLICE_R10
    {
      const XR = grp("exedraRambam", true), XB = grp("exedraBartenura", false);
      const DEP = 4, YP = 19;
      const cands = [];
      {
        ctx2.root.updateMatrixWorld();
        const bb = new Box3();
        ctx2.root.traverse((o) => {
          if (!o.isMesh || o.isInstancedMesh) return;
          for (let q = o; q; q = q.parent) if (q.visible === false) return;
          if (o.material && o.material.transparent && o.material.opacity < 0.5) return;
          try { bb.setFromObject(o); } catch (_) { return; }
          if (bb.max.y - bb.min.y < 7 || bb.max.y < YP + 2 || bb.min.y > YP) return;
          const nearN = bb.max.z <= -47 && bb.min.z >= -80, nearS = bb.min.z >= 47 && bb.max.z <= 80;
          const nearW = bb.max.x <= -84 && bb.min.x >= -110, nearE = bb.min.x >= 86 && bb.max.x <= 110;
          if (nearN || nearS || nearW || nearE) cands.push(o);
        });
      }
      let chBox; const chB = () => { if (chBox !== undefined) return chBox; chBox = null; try { const G = SH.chashaim && SH.chashaim.group; if (G) { G.updateMatrixWorld(true); chBox = new Box3().setFromObject(G); if (chBox.isEmpty()) chBox = null; } } catch (_) { chBox = null; } return chBox; };   // EXEDRA_CHASHAIM_700
      const rcX = new Raycaster(), O = new Vector3(), D = new Vector3();
      const EXR = [];   // EXEDRA_ROOMS_441: the chambers' roofs (over the exedra's height; a door's leaf is not a roof)
      for (const m of (ctx2.lishkotCut || []).concat(SH.parvahRoof ? [SH.parvahRoof] : [])) { try { const b = new Box3().setFromObject(m); if (b.max.x - b.min.x > 3 && b.max.z - b.min.z > 3 && b.min.y > YP) EXR.push(b); } catch (_) {} }
      const hit = (o, d, max) => { rcX.set(O.set(o[0], o[1], o[2]), D.set(d[0], d[1], d[2])); rcX.far = max; const h = rcX.intersectObjects(cands, false); return h.length ? (h[0].object.material === M2.gateGold ? "gate" : h[0].point) : null; };   // DALK_TYT_440: a gate's open leaf (gold) - "gate": the gate with its leaves stays open (until now the overhang wrapped the leaves - short pieces over each)
      // the runs: along x (north and south) or z (west and east); `o` - the ray's start on the other axis, `d` - toward the wall
      const SIDES = [{ run: "x", a0: -90, a1: 90, o: -42, d: -1 }, { run: "x", a0: -90, a1: 90, o: 42, d: 1 },
        { run: "z", a0: -64, a1: 64, o: -85, d: -1 }, { run: "z", a0: -64, a1: 64, o: 87, d: 1 }];
      const P = (S, a, u) => S.run === "x" ? [a, S.f - S.d * u] : [S.f - S.d * u, a];   // a point `u` in from the face
      const geo = { rStone: [], rDark: [], bStone: [], cedar: [], col: [] };
      const box = (list, w, h, d, x, y, z) => list.push(new BoxGeometry(w, h, d).translate(x, y + h / 2, z));
      const floorAt = (x, z) => (x > 82.5 ? LV.AZ : LV.KOH);   // Israel's court east of 82.5, the priests' court (and round the house) at 16
      let nSeg = 0;
      for (const S of SIDES) {
        const F = [];
        for (let a = S.a0; a <= S.a1; a += 1) {
          const o = S.run === "x" ? [a, YP, S.o] : [S.o, YP, a], d = S.run === "x" ? [0, 0, S.d] : [S.d, 0, 0];
          const p0 = hit(o, d, 30), p = p0 === "gate" ? null : p0;
          if (p0 === "gate") { F.push(null); continue; }
          const MF = SH.mesibahFoot;   // SOUTH_SMALL_430: no overhang and no columns where the mesibah stands before the chambers' fronts - it rises through that height
          if (MF && S.run === "x" && S.d > 0 && a >= MF.x0 - 0.5 && a <= MF.x1 + 0.5 && p && p.z >= MF.z0) { F.push(null); continue; }
          if (p && (S.run === "x" ? Math.abs(p.z) > 65.2 : Math.abs(p.x) > 91.6)) { F.push(null); continue; }
          // EXEDRA_CHASHAIM_700 (יוני, 17.12.2026: ״יש אכסדרה מול לשכת חשאים״): הקרן פגעה בכותל הצפוני של הלשכה (שעומדת לפני כותל העזרה),
          // והאכסדרה נבנתה לפני פתחה ובתוך המבט שלה. אין אכסדרה לפני הלשכה - ולא לצדדיה, אמה מכל צד
          { const CB = chB(); if (CB && p && S.run === "x" && S.d > 0 && a >= CB.min.x - 1 && a <= CB.max.x + 1 && p.z <= CB.min.z + 1) { F.push(null); continue; } }   // (the chamber's box in the world - WARP moves it)   // SOUTH_SMALL_430: a ray that went out through an opening (a gate, its curtain at 70.7) - no face there, the gate stays open (it made a stub of the overhang inside the gate)
          // EXEDRA_ROOMS_441 (found 25.11.2026 looking into לשכת המלח from above: the overhang ran through the room): along the east wall the
          // rays begin at x 87 - inside the chambers there (the salt chamber, Pinchas', the chavitin makers', the Gazit), so they found the
          // chamber's own far wall and the exedra was built inside it. No exedra where its middle stands under a chamber's roof
          if (p && EXR.length) { const f = S.run === "x" ? p.z : p.x, mx = S.run === "x" ? a : f - S.d * DEP / 2, mz = S.run === "x" ? f - S.d * DEP / 2 : a;
            if (EXR.some((b) => mx > b.min.x && mx < b.max.x && mz > b.min.z && mz < b.max.z)) { F.push(null); continue; } }
          F.push(p ? (S.run === "x" ? p.z : p.x) : null);
        }
        // a door's narrow gap (the ray went into a chamber) takes the face on both its sides
        for (let i = 1; i < F.length - 1; i++) {
          if (F[i - 1] == null) continue;
          let j = i; while (j < F.length && j - i < 5 && (F[j] == null || Math.abs(F[j] - F[i - 1]) > 0.25)) j++;   // SOUTH_SMALL_430: up to four rays (a chamber's door, 2.4..3.6 wide) - a gate between its piers (5.2, five rays) stays open, as said above (until now it was bridged: the overhang crossed the gates' faces)
          if (j > i && j < F.length && j - i < 5 && F[j] != null && Math.abs(F[j] - F[i - 1]) <= 0.25) for (let k = i; k < j; k++) F[k] = F[i - 1];
        }
        let s0 = null;
        const flush = (i1) => {
          if (s0 == null) return;
          const i0 = s0; s0 = null;
          if (i1 - i0 < 4) return;   // too short (SOUTH_SMALL_430: 4 - a gate's pier, 2.6 wide, has no stub of its own)
          const f = F[i0], a0 = S.a0 + i0 - 0.5, a1 = S.a0 + i1 - 1 + 0.5, L = a1 - a0, am = (a0 + a1) / 2;
          const T = Object.assign({}, S, { f });
          const [cx, cz] = P(T, am, DEP / 2), Y = floorAt(cx, cz) + (S.run === "z" ? 0.015 : 0);   // CORNER_CUT_800: בפינות נפגשות שתי אכסדרות באותו גובה בדיוק, וראשיהן הבהבו
          const W = S.run === "x" ? [L, DEP] : [DEP, L];
          nSeg++;
          // the Rambam: a stone overhang 9 amot over the floor, a moulded edge, and corbels every 3 amot
          box(geo.rStone, W[0], 1.1, W[1], cx, Y + 9, cz);
          { const [ex, ez] = P(T, am, DEP - 0.2); box(geo.rStone, S.run === "x" ? L : 0.5, 0.45, S.run === "x" ? 0.5 : L, ex, Y + 8.75, ez); }
          for (let a = a0 + 1.2; a < a1 - 0.6; a += 3) {
            for (let k = 0; k < 3; k++) {   // a stepped corbel: three courses, each standing out further
              const dep = 0.9 + k * 1.0, [kx, kz] = P(T, a, dep / 2);
              box(geo.rDark, S.run === "x" ? 0.7 : dep, 0.62, S.run === "x" ? dep : 0.7, kx, Y + 7.1 + k * 0.62, kz);
            }
          }
          // the Bartenura: columns DEP in from the face, an architrave on them, and the covering from them to the wall
          const nC = Math.max(2, Math.round(L / 5) + 1);
          for (let i = 0; i < nC; i++) {
            const a = a0 + 0.6 + (L - 1.2) * i / (nC - 1), [qx, qz] = P(T, a, DEP - 0.5);
            geo.col.push(new CylinderGeometry(0.38, 0.44, 9.2, 20).translate(qx, Y + 0.5 + 4.6, qz));
            box(geo.bStone, 1.2, 0.5, 1.2, qx, Y, qz);
            box(geo.bStone, 1.1, 0.5, 1.1, qx, Y + 9.7, qz);
          }
          { const [bx, bz] = P(T, am, DEP - 0.5); box(geo.bStone, S.run === "x" ? L : 0.9, 0.8, S.run === "x" ? 0.9 : L, bx, Y + 10.2, bz); }
          { const [rx, rz] = P(T, am, (DEP + 0.1) / 2); box(geo.cedar, S.run === "x" ? L : DEP + 0.1, 0.45, S.run === "x" ? DEP + 0.1 : L, rx, Y + 11, rz); }
        };
        for (let i = 0; i <= F.length; i++) {
          const f = i < F.length ? F[i] : null;
          if (s0 != null && (f == null || Math.abs(f - F[s0]) > 0.25)) flush(i);
          if (f != null && s0 == null) s0 = i;
        }
      }
      const mergeTo = (list, mat, g) => { if (!list.length) return null; const m = new Mesh(tm_mgS(list), mat); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
      // EXEDRA_FADE_420 (the scan of 4.2.0: the views of Pinchas's chamber and of the Chavitin makers' chamber, from above with their roofs
      // opened, saw the Rambam's overhang over their fronts instead of the rooms): the overhang and its corbels - and the Bartenura's covering
      // - fade like the walls when they stand between the eye and what it looks at (the walls' fading, 70-ui.js)
      const occ = (m) => { if (m && typeof H2.occ === "function") H2.occ(m); };
      occ(mergeTo(geo.rStone, M2.stoneLight, XR));
      occ(mergeTo(geo.rDark, M2.stone, XR));
      mergeTo(geo.bStone, M2.stoneLight, XB);
      mergeTo(geo.col, M2.stoneLight, XB);
      occ(mergeTo(geo.cedar, M2.cedar, XB));
      SH.__exedraQA = { cands: cands.length, segments: nSeg };
      ctx2.labels.push(
        { text: "אכסדרה — כרמב״ם: גוף בולט בנוי מכתלי העזרה, בלי גג של קורות (פירוש המשניות, תמיד א, ג)", x: -40, y: LV.KOH + 13, z: -60, size: 1.5, layer: "exedraRambam" },
        { text: "אכסדרה — כברטנורא: עמודים, ומן העמודים ועד כתלי העזרה סכך (תמיד א, ג)", x: -40, y: LV.KOH + 13.5, z: -60, size: 1.5, layer: "exedraBartenura" });
      const XE = { mode: "rambam" };
      SH.exedra = { get mode() { return XE.mode; }, set(m) { XE.mode = m === "bartenura" ? "bartenura" : m === "none" ? "none" : "rambam"; XR.visible = XE.mode === "rambam"; XB.visible = XE.mode === "bartenura"; return XE.mode; } };
    }
    // ---------- BENCHES_B2 (fix-b2, 22.11.2026 - the user's decision 77): THE HIGH STONE BENCHES BETWEEN THE ALTAR, THE SLAUGHTER PLACE AND
    // THE RAMP ----------
    // Pesachim 65b (106:2002-2006): "שבח הוא לבני אהרן שילכו עד ארכובותיהם בדם... בהולכת אברים לכבש ובהולכת דם, מיהא היכי אזלי? דמסגי
    // אאיצטבי"; Zevachim 35a (130:1255) "ולעבודה היכי אזלי? אזלי אאיצטבי"; Rashi there (2191:1664): "איצטבאות גבוהין היו שם בנין אבנים ואינן
    // חוצצין דמן הרצפה הן". The form - Chalamish ("אלחנן וחיים עולים לירושלים", the list of sources, on p. 30): "רצפת עזרת הכהנים בנויה
    // שורות שורות, גבוהות ונמוכות, כדי שהכהנים יוכלו ללכת על השורות הגבוהות בלא שבגדיהם יתלכלכו בדם". Off by default (the row "האיצטבאות
    // הגבוהות שבעזרה"); shown: rows of stone, an amah wide and half an amah high, with low channels between them, north to south - from the
    // slaughter place to the ramp, round the altar and its ramp. In the altar's frame (they move with its place). MODEL CHOICES: the rows'
    // width, height, direction and the area they cover.
    await tm_yield();   // LOAD_SLICE_R10
    {
      const BG = grp("highBenches", true);   // BENCHES_ON (the user 24.11.2026: the "without" option cancelled - the benches always shown, as Chalamish describes)
      const F = LV.KOH, RW = 0.7, RH = 1.0, GAP = 0.75;   // BENCH_HIGH_488 (the user, 8.12.2026 18:01: "אצטבאות אמה, דם עד 0.9"): an amah high (half an amah until now) - over the blood of Pesach eve, which rose "עד ארכובותיהם" (57-pesach.js PESACH_BLOOD_488)
        // BENCH_THIN_420 (the user 24.11.2026: "תדקק קצת את האיצטבאות בעובי שלהן"): 0.7 (1 until now)
      // KIYOR_PLACE_470 (the user, 1.12.2026: "שים לב שהכיור לא נתקע באיצטבא - אם כן תסיר במיקום זה את האיצטבא"): the rows are cut
      // round the laver's well, its base and its machine wherever they stand (40-altar.js relayout -> SH.benchesCut, world rects; here in the altar's frame)
      // BENCH_CLEAR_487 (the check of 8.12.2026 - the user, 01:48: "תוודא ששום דבר לא נתקע באצטבאות, כולל המסיבה, כולל הכל"): besides
      // the cuts written below, a row stops wherever anything else of the house stands on the floor in its way - found by rays down
      // through the row (both faces), every quarter amah and at its two edges: the small ramps and the walk to the yesod (40-altar.js, by
      // their reading), the tables, the vessels, whatever a reading puts there. Found again every time the rows are built (the laver's
      // layout calls SH.benchesCut on every change of the readings that move things there). Not the figures (they stand ON the rows).
      const OBS = { rc: new Raycaster(), o: new Vector3(), d: new Vector3(0, -1, 0), bb: new Box3() };
      const obstacles = (dzW) => {
        const list = [];
        try {
          ctx2.root.updateMatrixWorld();
          ctx2.root.traverse((o) => {
            if (o === BG || (o.userData && o.userData.noPickTree)) return;   // the rows themselves; a demonstration's figures and props
            if (!o.isMesh || o.isSprite || !o.geometry || !o.geometry.attributes || !o.geometry.attributes.position) return;
            for (let q = o; q; q = q.parent) { if (q.visible === false || q === BG || q.name === "northZones" || q.name === "tm-measure") return; }   // (the zones' patches lie ON the rows - BENCH_ZONES_487)
            const g = o.geometry;
            if (!g.boundingBox) g.computeBoundingBox();
            const boxes = [];
            if (o.isInstancedMesh) {   // each copy (the rings of the slaughter place, by their reading)
              if (o.count > 600) return;
              const m4 = new Matrix4();
              for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m4); m4.premultiply(o.matrixWorld); boxes.push(g.boundingBox.clone().applyMatrix4(m4)); }
            } else boxes.push(OBS.bb.copy(g.boundingBox).applyMatrix4(o.matrixWorld).clone());
            for (const b of boxes) {
              if (b.max.x < 29.5 || b.min.x > 76.5 || b.max.z < (SH.altarPlace && SH.altarPlace.current === "north" ? -42.1 : -18) ||   /* BENCH_RINGS_603: מקום קבוע בעזרה */ b.min.z > 46 + dzW) continue;   // the rows' reach (Z0 .. Z1 below, in the altar's frame)
              if (b.max.y < F + 0.02 || b.min.y > F + RH + 0.05) continue;   // above the rows, or under the floor
              if (b.max.x - b.min.x > 40 && b.max.z - b.min.z > 40) continue;   // the floors and the courts' great merged walls
              list.push({ o, b });
            }
          });
        } catch (_) {}
        return list;
      };
      const blockedAt = (L, x, z) => {   // anything of L in the row's volume at (x, z): a ray down from over the row to the floor
        for (const q of L) {
          const b = q.b;
          if (x < b.min.x || x > b.max.x || z < b.min.z || z > b.max.z) continue;
          const ms = Array.isArray(q.o.material) ? q.o.material : [q.o.material], sides = ms.map((m) => m && m.side);
          ms.forEach((m) => { if (m) m.side = DoubleSide; });
          try {
            OBS.rc.set(OBS.o.set(x, F + RH + 0.04, z), OBS.d); OBS.rc.near = 0; OBS.rc.far = RH + 0.035;
            const hs = []; q.o.raycast(OBS.rc, hs);
            if (hs.length) return true;
            if (b.min.y < F + 0.02 && b.max.y > F + RH + 0.04) {   // a solid that rises through the row's top: is the point inside it? (an odd count of faces above)
              OBS.rc.set(OBS.o.set(x, F + RH + 0.04, z), OBS.d.set(0, 1, 0)); OBS.rc.far = b.max.y - F + 1;
              const up = []; q.o.raycast(OBS.rc, up); OBS.d.set(0, -1, 0);
              if (up.length % 2 === 1) return true;
            }
          } finally { ms.forEach((m, i) => { if (m) m.side = sides[i]; }); OBS.d.set(0, -1, 0); }
        }
        return false;
      };
      const rowsGeo = (extra) => {
      const parts = [];
      const APc = SH.altarPlace, dzW = APc && APc.dz && typeof APc.dz[APc.current] === "number" ? APc.dz[APc.current] : 12.5;   // BENCH_CLEAR_487
      const OB = obstacles(dzW), yoB = !!(SH.altarMeasures && SH.altarMeasures.mode === "yose");
      // BENCHES_TO_ALTAR_487 (the user, 7.12.2026 23:54: "איצטבאות אלו ע״כ התחילו בבית המטבחים והגיעו עד לקרנות המזבח לצורך ההזייה, וגם עד
      // לכבש לצורך העלאת אברים לכבש. אז צריך להאריך אותם בהתאם"; Pesachim 65b: "בהולכת אברים לכבש ובהולכת דם, מיהא היכי אזלי? דמסגי
      // אאיצטבי"): the rows begin at the slaughter place - half an amah before its rings (world z -17.9; the rings' ground stays smooth,
      // BENCH_RINGS_420) - and reach the altar's base all round, its corners too (until 4.8.6 they began at -14.4 here, world -1.9:
      // nothing between the rings and the altar's north face). The reading - the user's
      // BENCH_RINGS_603 (יוני, 14.12.2026: ״בשיטות מיקומי המזבח, הטבעות נכנסות לתוך הפספסים, נעלמות״): האיצטבאות נבנות במסגרת המזבח,
      // והטבעות אינן זזות עמו - בשיטות שהמזבח זז בהן צפונה (רבי יהודה, רבי יוסי) תחילתן נכנסה לתוך הטבעות. מעתה תחילתן במקום קבוע
      // בעזרה, שתי אמות פחות עשירית דרומית לשורת הטבעות הדרומית (כבשיטת המשנה עד כאן), ובשיטת רבי יוסי - לשורה האחת שלו (z -42)
      const Z0 = (APc && APc.current === "north" ? -33.5 : -16.1) - dzW, Z1 = 45.5;   // RINGS_FREE_503 (הערות יוני 12.2026, ב2 17: ״הטבעות נבלעים בתוך הפספסים״ - בבדיקה בעין שורת הטבעות הדרומית ישבה בשפת האיצטבאות): עוד 1.3 אמה ריקה לפני הטבעות   // BENCH_RINGS_420 (the user 24.11.2026, "3. ג"): they end before the rings (z -15 .. -39) - the rings' ground smooth (-32.5 until now, the front rings stood on the rows)   // in the altar's frame (world z - 12.5 at the Mishnah's place): from the rings' edge to past the ramp's foot
      // YOSE_24_603: לרבי יוסי (המזבח כולו בצפון) הטבעות הצפופות מתחילות שתי אמות וחצי מפני המזבח הצפוניים (40-altar.js) - והשורות
      // מתחילות גם כאן חצי אמה לפניהן (עולם ‎-33.5), ולא בתוך מקום הטבעות
      // BENCH_ULAM_487 (the check of 8.12.2026 - the user, 01:48: "תוודא ששום דבר לא נתקע באצטבאות... כולל הכל"): the rows west of the
      // ulam's lowest step stood inside the twelve steps (the steps solid to the floor - 40-altar.js PROF, 50-heichal.js): Bartenura's
      // steps end at 36.5, Tiferet Yisrael's at 38.5, the Rambam's at 23.5 (39.5 less the flat before them). The rows begin east of them,
      // by the reading chosen (built again with it: 40-altar.js's layout calls SH.benchesCut on every change of ulamSteps)
      const UF = { bartenura: 3, tiferet: 1, rambam: 16 }, um = SH.ulamSteps && UF[SH.ulamSteps.mode] != null ? SH.ulamSteps.mode : "bartenura", ULAM_FOOT = 39.5 - UF[um];
      for (let x = 30 + RW / 2; x <= 75.5; x += RW + GAP) {   // BENCH_DUCHAN_420 (the user 24.11.2026: "לא יתכן שבקריאת החזו״א יהיו אצטבאות על הדוכן"): to x 75.5 - the Chazon Ish's chamber of the duchan opens at 76.5 (80 until now)
        if (x - RW / 2 < ULAM_FOOT + 0.1) continue;   // BENCH_ULAM_487
        const cut = [];
        if (x > 38.6 && x < 72.4) cut.push([-20.4, 12.6]);   // the altar's base (and its yesod)
        if (yoB && x > 45.6 && x < 67.8) cut.push([8.4, Z1]);   // YOSE_ALTAR_701: במזבח הראשון של רבי יוסי הכבש, הכבשים הקטנים ומקום הדשן שתי אמות מזרחה וארבע צפונה (עד כאן ערמת הדשן נפלה שם על שורת איצטבאות)
        if (x > 45.6 && x < 65.4) cut.push([12.4, Z1]);     // the ramp and its little ramps - SOUTH_SMALL_430 (the user 25.11.2026: "אין מקום לרדת מהכבש"): and south of its foot nothing - the way down from it to the south wall is free (until now short rows, 43.6..45.5, stood a step from its foot)
        if (x > 38.5 && x < 45.6) cut.push([12.4, SH.ramps && SH.ramps.tosafot && !yoB ? 22.5 : 20.5]);    // the shitin's corner and the tables west of the ramp; PAN_TOS_701: בכבשים של התוספות עוד שתי אמות - הדרך אל המחתה וממנה, שבין השורה לדרך ליסוד, הייתה שם חצי אמה
        if (x > 33 && x < 38.6) cut.push([5.5, 21]);       // BENCH_CORNER_420 (the user 24.11.2026: "כהן באוויר - הנפה בשתי הקריאות" - the bikkurim's priest and bringer stood half on a row at the south-west corner): the corner's ground free, where the first fruits are waved and set down
        for (const q of extra || []) if (Math.abs(q.x - x) < q.w / 2 + RW / 2) cut.push([q.z - q.d / 2, q.z + q.d / 2]);
        {   // BENCH_CLEAR_487: what else stands in this row's way
          const zE = x > 71.6 ? 34.5 : Z1, done = cut.slice();
          let run = null;
          for (let zl = Z0; zl <= zE + 1e-6; zl += 0.25) {
            const hit = OB.length && !done.some((c) => zl > c[0] - 0.01 && zl < c[1] + 0.01) && (blockedAt(OB, x, zl + dzW) || blockedAt(OB, x - RW / 2 + 0.005, zl + dzW) || blockedAt(OB, x + RW / 2 - 0.005, zl + dzW));
            if (hit) { if (!run) run = [zl - 0.3, zl + 0.3]; else run[1] = zl + 0.3; }
            else if (run) { cut.push(run); run = null; }
          }
          if (run) cut.push(run);
          // a thin thing (a ring of the slaughter place, 0.2 thick) between two of the samples: at its own middle and its quarters
          for (const q of OB) {
            const b = q.b;
            if (b.max.x < x - RW / 2 || b.min.x > x + RW / 2 || b.max.z - b.min.z > 3) continue;
            const zl0 = b.min.z - dzW, zl1 = b.max.z - dzW;
            if (zl1 < Z0 || zl0 > zE) continue;
            let hit = false;
            for (const f of [0.5, 0.25, 0.75]) { const zz = b.min.z + (b.max.z - b.min.z) * f; for (const xx of [x, x - RW / 2 + 0.005, x + RW / 2 - 0.005, (Math.max(b.min.x, x - RW / 2) + Math.min(b.max.x, x + RW / 2)) / 2]) if (blockedAt([q], xx, zz)) { hit = true; break; } if (hit) break; }
            if (hit) cut.push([zl0 - 0.15, zl1 + 0.15]);
          }
        }
        cut.sort((a, b) => a[0] - b[0]);
        let z = Z0;
        // SOUTH_SMALL_430: east of the altar (x 72 on) the rows end before the mesibah's stair and the chambers of the south (now there, x 72..91,
        // z 49.3..65): at 34.5 in the altar's frame - 47 in the default reading, 49 in Rashi's (the farthest south)
        const zEnd = x > 71.6 ? 34.5 : Z1;
        for (const [c0, c1] of cut.concat([[zEnd, zEnd]])) {
          if (c0 - z > 1) parts.push(new BoxGeometry(RW, RH, c0 - z).translate(x, F + RH / 2, (z + c0) / 2));
          z = Math.max(z, c1);
        }
      }
      return mergeGeometries(parts);
      };
      const bm = new Mesh(rowsGeo([]), M2.stoneLight); bm.receiveShadow = bm.castShadow = true; BG.add(bm);
      // BENCH_CLEAR_487: the rows found again after a chip of "שיטות ומחלוקות" (a reading may set something in their way - the rings)
      let lastCut = [];
      document.addEventListener("click", (e) => { const t = e.target; if (t && t.closest && t.closest("#tm-ops .tm-op button")) setTimeout(() => { try { SH.benchesCut(lastCut); } catch (_) {} }, 200); }, true);
      SH.benchesCut = (rects) => {
        lastCut = rects || [];
        const AP = SH.altarPlace, dz = AP && AP.dz && typeof AP.dz[AP.current] === "number" ? AP.dz[AP.current] : 12.5;
        const old = bm.geometry; bm.geometry = rowsGeo((rects || []).map((q) => ({ x: q.x, z: q.z - dz, w: q.w + 0.3, d: q.d + 0.3 }))); if (old) old.dispose();
      };
      const lb = { text: "איצטבאות גבוהות — ״דמסגי אאיצטבי״ (פסחים סה:); צורתן כחלמיש: שורות גבוהות ונמוכות", x: 76, y: F + 4, z: -14 + 12.5, size: 1.4, layer: "highBenches" };
      ctx2.labels.push(lb);
      let bz = 12.5;
      const follow = () => {
        const AP = SH.altarPlace, dz = AP && AP.dz && typeof AP.dz[AP.current] === "number" ? AP.dz[AP.current] : 12.5;
        BG.position.z = dz;
        if (dz !== bz) {
          const oz = lb.z; lb.z = -14 + dz; bz = dz;
          let lg = null; try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
          if (lg) for (const spr of lg.children) if ((spr.userData && spr.userData.label === lb) || (Math.abs(spr.position.x - lb.x) < 1e-3 && Math.abs(spr.position.z - oz) < 1e-3)) { spr.position.z = lb.z; break; }
        }
      };
      // BENCH_FEET_487 (the user, 8.12.2026 01:52: "תעלה את רגלי הכהנים מעל האצטבא"; Pesachim 65b "דמסגי אאיצטבי" - they walk ON the
      // rows): the rows as the screen draws them (the altar's place, the laver's cuts, the courts' warp - from the mesh itself), and
      // liftAt(x, z): the rows' height where a foot (x - 0.2 .. x + 0.2) stands on one, else 0. 58-warp.js lifts by it every figure, and
      // whatever moves (the lamb, the limbs, the vessels in the hands), that stands over a row - in every demonstration and reading.
      const RV = { key: "", list: [], bb: null, ver: 0 };
      const rects = () => {
        const g = bm.geometry, pa = g && g.attributes && g.attributes.position;
        if (!pa || !BG.visible) return null;
        bm.updateWorldMatrix(true, false);
        const e = bm.matrixWorld.elements, key = g.uuid + ":" + pa.version + ":" + e[12].toFixed(3) + ":" + e[13].toFixed(3) + ":" + e[14].toFixed(3);
        if (key === RV.key) return RV;
        RV.key = key; RV.list = []; RV.ver++;
        const v = new Vector3(), bb = [Infinity, Infinity, -Infinity, -Infinity];
        for (let i = 0; i + 24 <= pa.count; i += 24) {   // a box of the merged rows: 24 points
          let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity, y1 = -Infinity;
          for (let j = i; j < i + 24; j++) {
            v.fromBufferAttribute(pa, j).applyMatrix4(bm.matrixWorld);
            if (v.x < x0) x0 = v.x; if (v.x > x1) x1 = v.x; if (v.z < z0) z0 = v.z; if (v.z > z1) z1 = v.z; if (v.y > y1) y1 = v.y;
          }
          RV.list.push([x0, x1, z0, z1, y1]);
          bb[0] = Math.min(bb[0], x0); bb[1] = Math.min(bb[1], z0); bb[2] = Math.max(bb[2], x1); bb[3] = Math.max(bb[3], z1);
        }
        RV.bb = bb;
        return RV;
      };
      const liftAt = (x, z, y) => {
        const R = rects();
        if (!R || !R.bb || x < R.bb[0] - 0.3 || x > R.bb[2] + 0.3 || z < R.bb[1] || z > R.bb[3]) return 0;
        if (y != null && (y < F - 0.5 || y > F + 6)) return 0;   // on the court's floor only (not a priest on the altar, the ramp, a roof)
        // STEP_SOFT_503 (הערות יוני 12.2026, ב2 22: ״בכרטיס הדמויות מקפצות על הפספסים במקום ללכת״): עד עכשיו הגובה קפץ כולו ברגע שהרגל עברה את
        // שפת השורה; עכשיו הוא עולה ויורד לאורך 0.9 אמה לפני השפה ואחריה - כמי שעולה במדרגה ויורד ממנה
        const RW = 0.9;
        let best = 0;
        for (const r of R.list) {
          if (z < r[2] - RW || z > r[3] + RW || x + 0.2 < r[0] - RW || x - 0.2 > r[1] + RW) continue;
          const dx = Math.max(0, r[0] - (x + 0.2), (x - 0.2) - r[1]), dzz = Math.max(0, r[2] - z, z - r[3]), d = Math.hypot(dx, dzz);
          const u = d <= 0 ? 1 : Math.max(0, 1 - d / RW), h = (r[4] - F) * u * u * (3 - 2 * u);
          if (h > best) best = h;
        }
        return best;
      };
      SH.benches = { get on() { return BG.visible; }, set(on) { BG.visible = !!on; follow(); return BG.visible; }, RH, liftAt, rects: () => (rects() || { list: [] }).list, get ver() { rects(); return RV.ver; } };
      if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => { if (BG.visible) follow(); });
    }
    // ---------- METZORA_DEMO_603 (יוני, 14.12.2026: ״המצורעים תוסיף מצורע מגולח. כל האלמנטים שקשורים״; ״32. ב״): THE LEPER'S PURIFICATION
    // IN THE TEMPLE, by Mishnah Negaim 14:8-10 (93:124-126, letter by letter) - he immerses in the lepers' chamber, stands in the Nikanor gate,
    // puts in his head, his hand and his foot (Rabbi Yehuda: the three at once - SH.metzoraMode), and the priest puts the blood on the lobe of
    // his ear, his thumb and his big toe; then the oil: poured from the log into his fellow's palm, sprinkled seven times toward the Holy of
    // Holies, put where the blood was, and the rest on the head. The places, the figures and their poses, the pace - model choices
    {
      //@@include fig-kit
      const MZ = { run: false, built: false, t0: 0 };
      SH.metzoraMode = "tk";
      // PSUKIM_700 (יוני, 19.12.2026: ״להדגמות הקרבנות תוסיף את הפסוקים מבלי להוסיף זמן (בכתובית מאוחדת) פס׳ לפני משנה״): הפסוק לפני
      // המשנה, באותה כתובית. כל שורה בטבלה - פסוק אחד, אות באות מן הספרייה; למחוק שורה - והכתובית חוזרת להיות בלי פסוק
      const PSUKIM_700 = {
        "mz-nik": ["והעמיד הכהן המטהר את האיש המטהר ואתם לפני ה׳ פתח אהל מועד", "ויקרא יד, יא"],   // שורה 44 בטבלה (טהרת המצורע)
        "mz-blood": ["ולקח הכהן מדם האשם ונתן הכהן על־תנוך אזן המטהר הימנית ועל־בהן ידו הימנית ועל־בהן רגלו הימנית", "ויקרא יד, יד"],   // שורה 45 בטבלה (טהרת המצורע)
        "mz-oil": ["ולקח הכהן מלג השמן ויצק על־כף הכהן השמאלית", "ויקרא יד, טו"],   // שורה 46 בטבלה (טהרת המצורע)
        "mz-seven": ["וטבל הכהן את־אצבעו הימנית מן־השמן אשר על־כפו השמאלית והזה מן־השמן באצבעו שבע פעמים לפני ה׳", "ויקרא יד, טז"],   // שורה 47 בטבלה (טהרת המצורע)
        "mz-place": ["ומיתר השמן אשר על־כפו יתן הכהן על־תנוך אזן המטהר הימנית ועל־בהן ידו הימנית ועל־בהן רגלו הימנית על דם האשם", "ויקרא יד, יז"],   // שורה 48 בטבלה (טהרת המצורע)
        // (כבוי: הכתובית הקיימת היא כמעט לשון הפסוק עצמו, והפסוק לפניה היה נראה כפול - להכרעת יוני)   // "mz-head": ["והנותר בשמן אשר על־כף הכהן יתן על־ראש המטהר", "ויקרא יד, יח"],   // שורה 49 בטבלה (טהרת המצורע)
      };
      const PV7 = (key, s) => { const v = PSUKIM_700[key]; return v && v[0] ? "״" + v[0] + "״ (" + v[1] + "). " + s : s; };
      // IDLE_CUT_700 (סריקת פייבל, ממצא 4: כחמש וחצי שניות בלי שום תנועה תחת כתובית הטבילה; יוני, 20.12.2026: ״32. א ולאחד כתוביות״): שלב
      // הטבילה קצר בשלוש שניות (MZ_CUT), וכתוביתו וכתובית שער ניקנור - כתובית אחת, שנקראת בזמן שהמבט עובר מלשכת המצורעים אל השער
      const CAPS = (yeh) => [
        [0, "״והמצרע טבל בלשכת המצרעים״ (נגעים יד, ח) — ״צפונית מערבית, היא היתה לשכת מצרעים״ (מידות ב, ה). " + PV7("mz-nik", "״בא ועמד בשער נקנור״ (נגעים יד, ח). הקו האדום שעל הרצפה — ממנו ולפנים העזרה")]].concat(yeh ? [
        [10, PV7("mz-blood", "״הכניס ראשו, ונתן על תנוך אזנו. ידו, ונתן על בהן ידו. רגלו, ונתן על בהן רגלו. רבי יהודה אומר, שלשתם היה מכניס כאחד״ (נגעים יד, ט)")]] : [
        [10, PV7("mz-blood", "״הכניס ראשו, ונתן על תנוך אזנו״ (נגעים יד, ט)")],
        [14, "״ידו, ונתן על בהן ידו״"],
        [18, "״רגלו, ונתן על בהן רגלו״"]]).concat([
        [22, PV7("mz-oil", "״נטל מלג השמן ויצק לתוך כפו של חברו״ (נגעים יד, י)")],
        [26, PV7("mz-seven", "״טבל והזה שבע פעמים כנגד בית קדש הקדשים, על כל הזיה טבילה״")],
        [31.5, PV7("mz-place", "״בא לו אצל המצרע, מקום שהוא נותן את הדם, שם הוא נותן את השמן״")],
        [36.5, PV7("mz-head", "״והנותר מן השמן אשר על כף הכהן יתן על ראש המטהר״")]]);
      const END = 40;
      // CLOSE_LOOK_603 (יוני, 15.12.2026: ״תוסיף מבט קרוב״): ברגע הנתינה על כל מקום - תנוך האוזן, בהן היד, בהן הרגל, והראש - העין מתקרבת
      // מימינו של המצורע, כאמה ממנו (פניו למערב, ימינו לצד z הקטן), ואחר כך חוזרת. נקודות המבט לפי המקומות שנמדדו על הדמות (SPOTS)
      // CLOSE_SPOTS_700: המבטים הקרובים נגזרים מן המקומות עצמם (אחרי תיקון הנטייה): מצפון ומעט ממזרח ומלמעלה - אצבע הכהן באה מן הצד
      // METZORA_IN_702 (שני דיווחים על 7.0.1, 26–27.12.2026: ״אינני רואה הבדל בין חכמים לר״י, כמו״כ המצורע עומד בשער ניקנור ואינו מכניס את ראשו ידו ורגלו
      // כלל לעזרה״): נמדד - המצורע עמד בתוך עובי השער (95.2), והעזרה מתחילה אחריו (91): נטה 0.46 אמה, ולא הגיע אליה. גופו היה עשוי יחידה אחת, ולכן גם
      // לחכמים וגם לרבי יהודה נראתה אותה נטייה. עכשיו: הוא עומד בסוף השער, רגליו מחוץ לקו העזרה; לחכמים - מכניס ראשו (כפוף במותניים, ידיו על ירכיו
      // מחוץ לקו) ומוציאו, מכניס ידו ומוציאה, מכניס רגלו ומוציאה; לרבי יהודה - שלושתם כאחד, ועומד כך עד סוף שלוש הנתינות. קו על הרצפה מראה היכן
      // מתחילה העזרה. הכהן וחברו עומדים בעזרה. המקומות, התנועות והקו - בחירת מודל
      const BX = 91, MZX = BX + 0.32;
      // כמה מראשו, מידו ומרגלו בפנים (0..1) בכל רגע
      const mzIn = (t, yeh) => { const g = (a, b, u) => sm7((t - a) / u) * (1 - sm7((t - b) / u));
        return yeh ? [Math.max(g(9.6, 14.2, 0.75), g(31.2, 38.7, 0.6)), Math.max(g(9.6, 14.2, 0.75), g(31.2, 36, 0.6)), Math.max(g(9.6, 14.2, 0.75), g(31.2, 36, 0.6))]
          : [Math.max(g(9.9, 12.5, 0.7), g(31.3, 32.75, 0.5), g(36.3, 38.7, 0.5)), Math.max(g(13.5, 16.5, 0.7), g(33, 34.35, 0.5)), Math.max(g(17.5, 20.7, 0.7), g(34.55, 36, 0.5))]; };
      const SPW = (k, t, yeh) => { poseMz(t, yeh); const v = spotAt(k); return [v.x, v.y, v.z]; };
      const K = (t, v) => [t, v[0], v[1]];
      const KEYS_FOR = (yeh) => {
        const tb = TB(yeh), CLK = (k, t, e) => { const q = SPW(k, t, yeh); return [[q[0] + e[0], q[1] + e[1], q[2] + e[2]], q]; };
        // KAF_IN_VIEW_700 (סריקת פייבל, 20.12.2026: בבהן היד ובבהן הרגל המבט הקרוב היה על הבהן בלבד, והכף שבשמאל הכהן - שבה האצבע טובלת לפני
        // כל נתינה - מחוץ לתמונה; יוני 07:12: ״רואים גם את 2 הפעולות מקרוב״): העין אל האמצע שבין הבהן לכף, ורחוקה יותר באותו כיוון
        const CLM = (k, t, e, d) => { const q = SPW(k, t, yeh), m = [q[0] + d[0], q[1] + d[1], q[2] + d[2]]; return [[m[0] + e[0], m[1] + e[1], m[2] + e[2]], m]; };
        const EAR = (t) => CLK(0, t, [0.75, 0.35, -1.7]), HAND = (t) => CLM(1, t, [0.7, 0.75, -1.75], [-0.3, 0.1, -0.2]), FOOT = (t) => CLM(2, t, [0.75, 1.15, -3.35], [-0.33, 0.85, -0.3]), HEAD = (t) => CLK(3, t, [0.8, 0.6, -1.6]);
        // SIDE - מצפון, לאורך הקו: רואים את כולו, ומה ממנו בפנים; MID - ממזרח, אל ההזאות; POUR - היציקה מן הלוג לכף חברו, מקרוב
        const SIDE = [[91.9, 17.0, -3.9], [90.45, 14.95, 2.2]], NEAR = [[91.6, 16.4, -2.5], [90.6, 15.0, 2.2]], MID = [[94.3, 16.6, 0.2], [89.9, 15.2, 1.9]], POUR = [[KX + 1.65, 16.3, -0.5], [KX, 15.6, 1.0]];
        // SCAN_702 (M-020): שני חיתוכים (CUT_SOFT_702, 50-heichal.js) - מן התגלחת אל הלשכה, ומן הלשכה אל השער ברגע שהם עומדים בו (6.2). עד כאן טסה העין שלוש שניות דרך הכתלים, ובתמונה
        // לא היה איש. ובלשכה - בית הטבילה והמצורע שלפניו, שניהם בתוך התמונה (עד כאן הוא עמד בשוליה)
        const BATH = [[121.1, 9.0, -41.3], [115.9, 7.4, -47.5]];   // METZORA_OUT_702: הוא יוצא מבית הטבילה
        return [K(0, BATH), K(3.05, BATH), K(6.1, BATH), K(6.15, BATH), K(6.2, SIDE), K(6.25, SIDE), K(8.5, SIDE), K(yeh ? 10.7 : 10.5, SIDE),
          ...(yeh ? [K(11.2, EAR(tb[0])), K(11.85, EAR(tb[0])), K(12.3, HAND(tb[1])), K(12.95, HAND(tb[1])), K(13.4, FOOT(tb[2])), K(14.05, FOOT(tb[2])), K(15, SIDE)]
            : [K(10.95, EAR(tb[0])), K(11.8, EAR(tb[0])), K(12.7, NEAR), K(14.1, NEAR), K(14.8, HAND(tb[1])), K(15.8, HAND(tb[1])), K(16.7, NEAR), K(18.1, NEAR), K(18.8, FOOT(tb[2])), K(19.9, FOOT(tb[2])), K(20.9, NEAR), K(21.2, NEAR)]),
          K(22.2, POUR), K(25.6, POUR), K(26.6, MID), K(30.7, MID), K(31.6, NEAR), K(31.9, EAR(TO[0])), K(32.75, EAR(TO[0])), K(33.4, HAND(TO[1])), K(34.4, HAND(TO[1])), K(35, FOOT(TO[2])), K(36.05, FOOT(TO[2])), K(36.9, HEAD(TO[3])), K(38.4, HEAD(TO[3])), K(END, SIDE)]; };
      // METZORA_SKIP_603 (יוני, 15.12.2026: ״תאחד את הכתובית ותקצר״): לרבי יהודה שלוש הנתינות נגמרות בשנייה 13.6, ועד היציקה (22) לא קרה דבר.
      // כתובית אחת למשנה כולה, ומן השנייה 15 ההדגמה מדלגת 6 שניות: מה שאחרי 15 בא 6 שניות קודם (המבטים, הכתוביות והסוף)
      const MZ_SKIP = 6, MZ_FROM = 15;
      const skipT = (list) => list.map((e) => e[0] > MZ_FROM ? [e[0] - MZ_SKIP].concat(e.slice(1)) : e);
      const MZ_CUT = 3, cutT = (list) => list.map((e) => (e[0] > 0 ? [Math.max(0, e[0] - MZ_CUT)].concat(e.slice(1)) : e));   // IDLE_CUT_700
      // METZORA_ARMS_700 (יוני, 19.12.2026: ״הכיפה לא מוצמדת, הכהן הנותן את השמן עמוד הפוך (גבו אל המצורע במקום פניו) לא רואים איך הכהן -
      // נותן את הדם והשמן ל3 המקומות הכלי בתוך ידי הכהן״): שני הכהנים - דמויות הערכה של ההדגמות (shared/frag/fig-kit.js), שזרועותיהן
      // נפתרות אל מקום היד. הכהן הנותן עומד כל העת מול המצורע; הדם בכף שמאלו (״קיבל כהן ביד״, כהכרעת יוני), ואצבע ימינו טובלת בכף ונוגעת
      // בתנוך האוזן, בבהן היד ובבהן הרגל - לדם, ואחר כך לשמן; לבהן הרגל הוא כורע. חברו עומד לשמאלו, פניו אל המצורע, לוג השמן בתוך ידו
      // (אחוז בצווארו), והוא מטה אותו ויוצק אל כף חברו. בהזאות הכהן פונה למערב, כנגד בית קודש הקדשים. המקומות והתנועות - בחירת מודל
      let G = null, mzA = null, mz = null, mzB = null, line = null, k1 = null, k2 = null, jug = null, stream = null, drops = [], FKm = null;
      const SPOTS = [   // on: על מה - body (הגוף העליון, ביחידות הדמות), hand (יד ימין, במסגרת שלה), foot (כף רגל ימין, במסגרת שלה)
        { on: "body", p: [-0.197, 2.886, -0.024], n: [-1, 0, 0], r: 0.016, drip: true },    // תנוך אוזן ימנית: הגדר שבאמצע האוזן, החלק הקשיח (הכרעת יוני, 15.12.2026)
        { on: "hand", p: [0.028, -0.15, 0.056], n: [0, 0, 1], r: 0.010, drip: false },  // בוהן יד ימנית: הפרק האחרון של האגודל, מבחוץ (היד מושטת, והאגודל למעלה)
        { on: "foot", p: [-0.009, 0.033, 0.231], n: [0, 1, 0], r: 0.011, drip: false },     // בוהן רגל ימנית: על האצבע הגדולה, מלמעלה
        { on: "body", p: [0.0, 3.083, 0.124], n: [0, 0.67, 0.74], r: 0.04, drip: false }        // הראש: השמן הנותר בכף, על ראש המיטהר
      ];
      const FY = 13.5, KX = 89.65, ZZ = 2.6, KZ = 1.6, K2X = 89.4, K2Z = 0.45, K2YAW = 0.74;
      const sm7 = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
      // ---- SHAVE_700 (יוני, 19.12.2026: ״תוסיף להדגמת המצורע את תגלחת השער... (מישהו אחר מגלח אותו...) שים לב שהשער נופל לרצפה״; והכרעתו
      // אחר כך: תמונה מקדימה, ״ביום השביעי״ - כהן מגלח בתער, בלי לקבוע מקום, לא בלשכת המצורעים): שבע שניות לפני ההדגמה. המצורע עומד,
      // שערו וזקנו עליו; הכהן לימינו, התער בידו, עובר על ראשו ועל זקנו מלמעלה למטה; השער נעלם במקום שהתער עבר (מישור חיתוך), וקווצות
      // נופלות אל הרצפה ונשארות עליה. המקום - שטח פתוח מחוץ להר הבית, והמבט קרוב ומלמעלה, כך שרואים רק את הקרקע. הכול בחירת מודל
      const PRE = 7, SHV = { x: 40, z: 392 };
      const SH7 = { fy: 0, hairy: null, kp: null, razor: null, tufts: [], plane: null, done: new Set(), ok: false };
      const buildShave = () => {
        if (!FKm) return;
        SH7.fy = FKm.fl(SHV.x, SHV.z, 60, 200);
        SH7.hairy = FKm.kohen(1, "mzHairy", 0xeeeae0, {});
        SH7.hairy.G.traverse((q) => { if (q.isMesh && q.material === FKm.KF.kipM) q.visible = false; });   // (בלי כיפה בשעת התגלחת)
        SH7.kp = FKm.kohen(4, "mzShaver");
        SH7.plane = new Plane(new Vector3(0, -1, 0), 1e4);
        const steel = new MeshStandardMaterial({ color: 0xc9ccd2, metalness: 0.9, roughness: 0.25 }), wood = new MeshStandardMaterial({ color: 0x5a3c22, roughness: 0.8 });
        const rz = new Group();   // התער: להב דק ורחב, וידית; הציר לאורך y (היד סוגרת על הידית)
        { const kn = tm_vkKnife(0.2, 0.052, 0.008, 0.2, 0.72); rz.add(new Mesh(kn.steel.rotateX(Math.PI).translate(0, 0.1, 0.012), steel), new Mesh(kn.wood.rotateX(Math.PI).translate(0, 0.1, 0), wood)); }   // KNIVES_702 (shared/frag/window-chest.js)
        rz.visible = false; G.add(rz); SH7.razor = rz;
        const tm = new MeshStandardMaterial({ color: 0x6f6a62, roughness: 1 });
        let q = 17; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647;
        for (let i = 0; i < 22; i++) {   // קווצות השער
          const g = new IcosahedronGeometry(1, 0), m = new Mesh(g, tm); m.scale.set(0.035 + rn() * 0.03, 0.012 + rn() * 0.01, 0.03 + rn() * 0.03);
          m.userData = { t0: 1.0 + i * 0.22, a: rn() * Math.PI * 2, r: 0.2 + rn() * 0.5, sp: rn() * 6, noPick: true }; m.visible = false; G.add(m); SH7.tufts.push(m);
        }
        SH7.tm = tm; SH7.ok = true;
      };
      const _sv = new Vector3(), _sv2 = new Vector3(), _sAx = new Vector3(), _sWd = new Vector3();
      const shave = (t) => {
        if (!SH7.ok) return;
        const fy = SH7.fy, H = SH7.hairy, P = SH7.kp, show = t < PRE;
        H.G.visible = P.G.visible = SH7.razor.visible = show;
        for (const m of SH7.tufts) m.visible = false;
        if (!show) return;
        if (ctx2.renderer && !ctx2.renderer.localClippingEnabled) { ctx2.renderer.localClippingEnabled = true; SH7.clipOn = true; }
        FKm.stand(H, SHV.x, fy, SHV.z, Math.PI / 2, 0); FKm.rest(H);
        // השער: החומר של השער של הדמות הזו בלבד, עם מישור החיתוך (הראש הקרוב נבנה מאוחר - נבדק בכל תמונה)
        const F = (() => { let f = null; H.G.traverse((o) => { if (!f && o.userData && o.userData.face) f = o.userData.face; }); return f; })();
        if (F) for (const k of ["lo", "hi"]) { const m = F.hair[k]; if (m && !SH7.done.has(m)) { SH7.done.add(m); m.material = m.material.clone(); m.material.clippingPlanes = [SH7.plane]; if (!SH7.tinted && m.material.color) { SH7.tinted = true; } } }
        // RAZOR_OUT_700 (יוני, 21.12.2026 00:48: ״למה הוא חותך לו את הגוף?״): התער הלך במעגל קבוע (0.2) סביב ציר הראש, וירד עד 2.28 מעל
        // הרגליים - כשתי עשיריות אמה מתחת לסוף הזקן, אל תוך החזה. עכשיו פני השער (הראש והזקן) נמדדים פעם אחת מקודקודי השער עצמו: לכל
        // גובה ולכל זווית סביב הציר - המרחק הגדול ביותר. התער הולך עליהם מבחוץ, והוא אינו יורד מתחת לסוף הזקן (המישור יורד מעט יותר,
        // שלא תישאר ציצת שער בקצה הזקן)
        if (F && F.hair.lo && !SH7.prof) {
          H.G.updateMatrixWorld(true);
          const gm = F.hair.lo.geometry, pa = gm.attributes.position, mw = F.hair.lo.matrixWorld, v = new Vector3(), AX = [SHV.x + 0.02, SHV.z], NB = 24, DY = 0.02;
          let y0 = 1e9, y1 = -1e9; const pts = [];
          for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i).applyMatrix4(mw); pts.push(v.x, v.y, v.z); if (v.y < y0) y0 = v.y; if (v.y > y1) y1 = v.y; }
          const NY = Math.max(2, Math.ceil((y1 - y0) / DY) + 1), R = new Float32Array(NY * NB);
          for (let i = 0; i < pts.length; i += 3) { const dx = pts[i] - AX[0], dz = pts[i + 2] - AX[1], r = Math.hypot(dx, dz), a2 = Math.atan2(dx, dz);
            const iy = Math.min(NY - 1, Math.max(0, Math.round((pts[i + 1] - y0) / DY))), ia = ((Math.round(a2 / (Math.PI * 2) * NB) % NB) + NB) % NB;
            if (r > R[iy * NB + ia]) R[iy * NB + ia] = r; }
          // RAZOR_THROAT_800 (דיווח על 7.0.1, 29.12.2026: ״המגלח מכניס את הסכין גם בגרונו״; נמדד: בשנייה האחרונה הלהב נכנס 0.35 אמה): בגובה סוף הזקן, בצדדים, אין שער - ושם נחשב המרחק
          // כאפס, והתער הלך אל תוך הצוואר. עכשיו נמדדים גם פני הגוף עצמו (העור והבגד), והתער מחוץ לשניהם
          const Bd = new Float32Array(NY * NB);
          H.G.traverse((o) => { if (!o.isMesh || !o.geometry || !o.geometry.attributes.position || F.hair.lo === o || F.hair.hi === o) return; for (let q = o; q && q !== H.G; q = q.parent) if (!q.visible) return; const p2 = o.geometry.attributes.position, m2 = o.matrixWorld;
            for (let i = 0; i < p2.count; i++) { v.fromBufferAttribute(p2, i).applyMatrix4(m2); const iy = Math.round((v.y - y0) / DY); if (iy < 0 || iy >= NY) continue; const dx = v.x - AX[0], dz = v.z - AX[1], r = Math.hypot(dx, dz), ia = ((Math.round(Math.atan2(dx, dz) / (Math.PI * 2) * NB) % NB) + NB) % NB; if (r < 0.75 && r > Bd[iy * NB + ia]) Bd[iy * NB + ia] = r; } });
          for (let i = 0; i < Bd.length; i++) if (Bd[i] > R[i]) R[i] = Bd[i];
          SH7.prof = { y0, y1, NY, NB, DY, R, AX,
            r(y, a2) { const iy = Math.round((y - y0) / DY), ia = Math.round(a2 / (Math.PI * 2) * NB); let m = 0.06;
              for (let dy = -2; dy <= 2; dy++) for (let da = -1; da <= 1; da++) { const jy = iy + dy; if (jy < 0 || jy >= NY) continue; m = Math.max(m, R[jy * NB + (((ia + da) % NB) + NB) % NB]); }
              return m; } };
        }
        const PF = SH7.prof, yTop = PF ? PF.y1 : fy + 3.22, yBot = PF ? PF.y0 - 0.03 : fy + 2.5, u = sm7((t - 1.0) / 5.0), c = yTop + (yBot - yTop) * u;
        SH7.plane.constant = t < 1.0 ? 1e4 : c + 0.02;
        // הכהן: לימין המצורע (המצורע פונה מזרחה; ימינו בדרום, z גדול), קרוב; התער על הראש, נע סביבו הלוך ושוב ויורד
        FKm.stand(P, SHV.x + 0.25, fy, SHV.z + 1.02, Math.PI + 0.25, 0.04);
        // RAZOR_OUT_700: הגובה - לא מתחת לסוף הזקן; המרחק מן הציר - פני השער שם, ועוד מעט (עובי הלהב)
        const yR = Math.max(PF ? PF.y0 + 0.02 : yBot, (t < 1 ? yTop : c) - 0.02);
        // RAZOR_THROAT_800: ככל שהוא יורד אל הזקן - מתרכז בפנים שלפניו, במקום שבו הזקן, ולא מאחורי הלסת
        const lowK = PF ? sm7((PF.y0 + 0.46 - yR) / 0.24) : 0, ph = Math.sin((t - 1.0) * 3.3), ang = 0.35 + 0.85 * lowK + (0.95 - 0.55 * lowK) * ph;   // סביב הראש, בצד הפונה אל הכהן
        const rr = PF ? PF.r(yR, ang) + 0.04 : 0.2;
        const hx = SHV.x + 0.02, hz = SHV.z, tgt = _sv.set(hx + Math.sin(ang) * rr, yR, hz + Math.cos(ang) * rr);
        // היד (טבעת האגרוף) מעט מחוץ לראש, והלהב פונה אליו: ציר התער מן היד אל הראש
        const out = _sv2.set(Math.sin(ang), 0.25, Math.cos(ang)).normalize();
        const ringW = tgt.clone().addScaledVector(out, 0.3);
        const Cl = FKm.toL(P, ringW), axW = out.clone().multiplyScalar(-1);
        // (ציר במסגרת הדמות: בלי המקום - רק הכיוון)
        const o0 = FKm.toL(P, new Vector3(P.st.x, P.st.y, P.st.z)), a1 = FKm.toL(P, new Vector3(P.st.x, P.st.y, P.st.z).add(axW)).sub(o0);
        _sAx.copy(a1).normalize(); _sWd.set(0, -0.3, -1);
        const rw = FKm.holdAt(P, FKm.RH, Cl, _sAx, _sWd, "fist", new Vector3());
        SH7.razor.position.copy(rw); SH7.razor.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), axW);
        FKm.reachL(P, FKm.LH, 0.2, 2.25, 0.55, "rest");   // שמאלו מושטת אל כתף המצורע
        // הקווצות: נופלות מן הראש אל הרצפה ונשארות
        for (const m of SH7.tufts) { const d = m.userData, v = t - d.t0; if (v < 0 || d.t0 > 6.0) continue; m.visible = true;
          const k = Math.min(1, v / 0.9), fall = k * k, x0 = hx + Math.sin(d.a) * 0.18, z0 = hz + Math.cos(d.a) * 0.18, x1 = hx + Math.sin(d.a) * d.r, z1 = hz + Math.cos(d.a) * d.r, y0 = c + 0.02 + (yTop - c) * 0, y1 = fy + 0.012;
          _sv.set(x0 + (x1 - x0) * k + Math.sin(v * 5 + d.sp) * 0.03 * (1 - k), y0 + (y1 - y0) * fall, z0 + (z1 - z0) * k); m.position.copy(_sv); m.rotation.set(k < 1 ? v * 3 + d.sp : 0, d.sp, 0); }
      };
      const build = () => {
        if (MZ.built) return; MZ.built = true;
        G = grp("metzoraDemo", false);
        const PP = tm_people(ctx2), fig = (o) => { const q = new Group(); try { PP.crowd(q, [[0, 0, 0]], Object.assign({ y: 0, s: 1.4, pose: "stand", exact: true, shadow: true, armsDown: false }, o)); } catch (_) {} G.add(q); return q; };
        mzA = fig({ kind: "worker", robe: 0xeeeae0, shaved: true, armsDown: true, name: "mzA" });
        FKm = typeof tm_figKit === "function" && SH.priestKit ? tm_figKit(ctx2, SH.priestKit, G) : null;
        if (!FKm) { console.warn("[metzora] no figures' kit"); return; }
        // METZORA_IN_702: המיטהר - דמות של הערכה, עם מותניים, ידיים ורגל שזזות; מגולח (השער, הזקן והגבות אינם מצוירים), והכיפה צמודה לקרקפת
        mz = FKm.kohen(1, "mzB", 0xeeeae0, { waist: true }); mzB = mz.G;
        { const F = mz.hg && mz.hg.userData.face; if (F) { F.noHair = true; if (F.hair.lo) F.hair.lo.visible = false; if (F.hair.hi) F.hair.hi.visible = false; } }
        mzB.traverse((q) => { if (q.isMesh && q.material === FKm.KF.kipM) { q.scale.setScalar(0.945); q.position.y = FKm.KK.HEAD_Y * 0.055; } });
        // הקו שבו מתחילה העזרה: פס דק על הרצפה, בסוף עובי השער (הכתובית אומרת מהו)
        line = new Group(); G.add(line);
        { const lm = new MeshStandardMaterial({ color: 0x7c1d14, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), ln = new Mesh(new BoxGeometry(0.05, 0.012, 9.6), lm); ln.position.set(BX, FY + 0.012, 0); line.add(ln); }
        k1 = FKm.kohen(3, "mzK1", undefined, { waist: true }); k2 = FKm.kohen(6, "mzK2");   // STAND_BENT_700: לכהן הנותן - מותניים (עומד וכפוף אל בוהן הרגל)
        {   // LOG_VESSEL_603 (יוני: ״והכלי שם עדין לא ברור״): לוג השמן - פך קטן של חרס: בסיס, כרס, כתף, צוואר צר ושפה, וידית; גובהו כשליש אמה
          const prof = [[0, 0], [0.055, 0], [0.075, 0.03], [0.095, 0.1], [0.09, 0.16], [0.06, 0.21], [0.033, 0.24], [0.03, 0.3], [0.045, 0.325], [0.04, 0.335]].map(([r, y]) => new Vector2(r, y));
          const clayL = new MeshStandardMaterial({ color: 0xb06a3c, roughness: 0.75 });
          jug = new Group(); const body = new Mesh(new LatheGeometry(prof, 20), clayL); body.position.y = -0.12; jug.add(body);
          const hd = new Mesh(new TorusGeometry(0.055, 0.013, 6, 12, Math.PI), clayL); hd.rotation.y = Math.PI / 2; hd.position.set(0, 0.07, -0.085); hd.rotation.z = -Math.PI / 2; jug.add(hd);
          G.add(jug);   // METZORA_ARMS_700: במסגרת ההדגמה - מקומו לפי היד שסגורה על צווארו (עד עכשיו ליד היד, באוויר)
        }
        stream = new Mesh(new CylinderGeometry(0.022, 0.016, 1, 8), new MeshStandardMaterial({ color: 0xe0bf4c, transparent: true, opacity: 0.9 })); G.add(stream);
        // REAL_BLOOD_OIL_603 (יוני: ״הדם והשמן אמיתיים?״): הדם - כהה ומבריק, וכתם שנשאר על תנוך האוזן, בהן היד ובהן הרגל;
        // השמן - זהוב ושקוף, עומד בכף הכהן, טיפות ההזאה, וכתם מבריק על מקום הדם ועל הראש
        const bloodM = new MeshStandardMaterial({ color: 0x5e0707, roughness: 0.18, metalness: 0.15, emissive: 0x1a0202 });
        const oilM = new MeshStandardMaterial({ color: 0xe9c95a, roughness: 0.03, metalness: 0.05, transparent: true, opacity: 0.24, depthWrite: false, emissive: 0x1a1604 });   // (שמן זית: שקוף, דק ומבריק - הדם נראה מתחתיו)
        // EXACT_SPOTS_603 (יוני, 15.12.2026: ״שיראה כמו שמן ממש ודם, טיפות, לא עבה כזה... בוהן יד, רגל, תנוך אוזן... מדויק״): המקומות נמדדו
        // על גוף הדמות עצמה (נקודות הרשת שלה, ביחידות הקבוצה mzB: הדמות בקנה 1.4, פניה ל־z+, ימינה ל־x-). לכל מקום: הנקודה, הכיוון החוצה
        // מן העור, וגודל הטיפה לפי גודל האבר. הכתם - טיפה דקה שוכבת על העור, וטיפה קטנה שנוזלת ממנה מטה (לא באגודל הרגל ובראש)
        const ZAX = new Vector3(0, 0, 1);
        const mark = (mat, sp, lift) => {
          const m = new Group(); m.visible = false;
          const film = new Mesh(new SphereGeometry(1, 14, 8), mat); film.scale.set(sp.r, sp.r * 1.25, sp.r * 0.13); m.add(film);   // (טיפה דקה, לא כדור)
          const nv = new Vector3(...sp.n).normalize(); m.quaternion.setFromUnitVectors(ZAX, nv);
          m.position.set(sp.p[0] + nv.x * lift, sp.p[1] + nv.y * lift, sp.p[2] + nv.z * lift);
          if (sp.drip) {   // the drop running down from it - in the group's frame "down" is the figure's -y turned in
            const dn = new Vector3(0, -1, 0).applyQuaternion(m.quaternion.clone().invert());
            const d = new Mesh(new SphereGeometry(1, 10, 7), mat); d.scale.set(sp.r * 0.38, sp.r * 0.38, sp.r * 0.2);
            d.position.copy(dn.multiplyScalar(sp.r * 1.7)); m.add(d);
            const tr = new Mesh(new SphereGeometry(1, 8, 6), mat); tr.scale.set(sp.r * 0.16, sp.r * 0.75, sp.r * 0.12);
            tr.position.copy(d.position).multiplyScalar(0.62); m.add(tr);
          }
          (sp.on === "hand" ? mz.arms[-1].hd : sp.on === "foot" ? mz.feet[-1] : mz.AR).add(m); return m;   // METZORA_IN_702: כל כתם על האבר עצמו, והולך עמו
        };
        MZ.bl = [0, 1, 2].map((i) => mark(bloodM, SPOTS[i], 0.002)); MZ.ol = [0, 1, 2, 3].map((i) => mark(oilM, Object.assign({}, SPOTS[i], { r: SPOTS[i].r * (i === 3 ? 1 : 1.15) }), 0.004));
        // METZORA_ARMS_700: הדם והשמן בכף שמאלו של הכהן - על היד עצמה (במסגרת של היד: אמצע הכף, ומעט מעליה לכיוון שהכף פונה אליו)
        { const KK = SH.priestKit, pa = KK.handAt ? KK.handAt(1, "rest") : new Vector3(0, -0.17, -0.02), pn = new Vector3(-Math.sin(0.95), 0, -Math.cos(0.95));
          MZ.pn = pn; MZ.pa = pa;
          const film = (mat) => { const m = new Mesh(new CylinderGeometry(0.05, 0.045, 0.008, 14), mat); m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), pn); m.position.copy(pa).addScaledVector(pn, 0.016); m.visible = false; k1.arms[1].hd.add(m); return m; };
          MZ.palm = film(oilM); MZ.bpalm = film(bloodM);
          // קצה האצבע המורה ביד ימין (תנוחת ״הצביעו״): הנקודה הנמוכה ביותר של היד במסגרת שלה (האצבעות יורדות ב־y-)
          const hg = KK.handWr(-1, "point"), Pp = hg.attributes.position; let bi = 0; for (let i = 1; i < Pp.count; i++) if (Pp.getY(i) < Pp.getY(bi)) bi = i;
          MZ.tip = new Vector3(Pp.getX(bi), Pp.getY(bi) + 0.01, Pp.getZ(bi));
          const f0 = new Vector3(0, -1, 0), F1 = new Vector3(0.25, 0, 0.97).normalize(), N1 = new Vector3(0, 1, 0);
          const m0 = new Matrix4().makeBasis(f0, pn, new Vector3().crossVectors(f0, pn)), m1 = new Matrix4().makeBasis(F1, N1, new Vector3().crossVectors(F1, N1));
          MZ.qUp = new Quaternion().setFromRotationMatrix(m1.multiply(m0.transpose()));   // כף שמאל פתוחה כלפי מעלה, האצבעות קדימה
        }
        for (let i = 0; i < 7; i++) { const d = new Mesh(new SphereGeometry(0.035, 8, 6), oilM); d.visible = false; G.add(d); drops.push(d); }
        stream.material = oilM;
        buildShave();
        for (const o of [G]) o.traverse((q) => { q.userData.noPick = true; });
      };
      const TB = (yeh) => (yeh ? [11.5, 12.6, 13.7] : [11.3, 15.2, 19.2]), TO = [32.2, 33.8, 35.4, 37.2], SPR = (i) => 26.3 + i * 0.7;
      const _p1 = new Vector3(), _p2 = new Vector3(), _p3 = new Vector3(), _p4 = new Vector3();
      // (הכול במסגרת של קבוצת ההדגמה G - היא עצמה מוזזת עם המקום המוצג, ולכן אין מערבבים כאן מקומות ״בעולם״)
      // נקודה של היד (במסגרת של היד) במספרי ההדגמה: דרך מקום היד וסיבובה במסגרת הדמות - בלי matrixWorld (המקום המוצג מוזז, 58-warp)
      const handPt = (K, sd, v) => { const hd = K.arms[sd].hd; return FKm.toW(K, v.applyQuaternion(hd.quaternion).add(hd.position)); };
      // METZORA_IN_702: תנוחת המיטהר ברגע t - כפוף במותניים לפי הראש, יד ימין מושטת לפי היד, ורגל ימין קדימה לפי הרגל
      const _z1 = new Vector3(), _z2 = new Vector3(), _zq = new Quaternion(), QIN = new Quaternion().setFromAxisAngle(new Vector3(1, 0, 0), -Math.PI / 2);   // (היד המושטת: האצבעות לפניו והאגודל למעלה)
      const poseMz = (t, yeh) => {
        const [h, a, f] = mzIn(t, yeh), KF = FKm.KF;
        FKm.stand(mz, MZX, FY, ZZ, -Math.PI / 2, 0); FKm.stoop(mz, 0.55 * h + 0.1 * a * (1 - h), 0); FKm.stepOut(mz, FKm.RH, 0.62 * f);
        for (const sd of [FKm.RH, FKm.LH]) {
          _z1.set(sd * (KF.sx + 0.07), KF.sy - (KF.up + KF.fo) * 0.985, 0.1).lerp(_z2.set(sd * 0.31, 1.36, 0.22), h);   // עומד: הידיים תלויות; כפוף: על ירכיו, מחוץ לקו
          const q = sd === FKm.RH ? a : 0; if (q > 0) _z1.lerp(_z2.set(-0.56, 2.0 - 0.1 * h, 0.74), q);
          FKm.armTo(mz.arms[sd], FKm.toArm(mz, _z1, _z2), null, "rest", q > 0.5 ? FKm.POLE_HOLD[sd] : FKm.POLE_HANG[sd]);
          if (q > 0) { const hd = mz.arms[sd].hd; hd.quaternion.slerp(FKm.qArm(mz, QIN, _zq), q); }
        }
      };
      // מקום אבר ברגע זה, במספרי ההדגמה (בלי המטריצה של הדמות: 58-warp מזיז את המטריצות של הדמויות המוצגות); o - כמה מחוץ לעור
      const spotAt = (k, o) => { const S = SPOTS[k], v = new Vector3(S.p[0] + S.n[0] * (o || 0), S.p[1] + S.n[1] * (o || 0), S.p[2] + S.n[2] * (o || 0));
        if (S.on === "hand") return handPt(mz, -1, v);
        if (S.on === "foot") { const ft = mz.feet[-1].position; v.add(ft); return new Vector3(MZX - v.z, FY + v.y, ZZ + v.x); }   // (פניו מערבה: z שלו - מערבה, x שלו - דרומה)
        return FKm.toW(mz, v, new Vector3()); };
      const spotW = (k, t, yeh) => { poseMz(t, yeh); return spotAt(k, 0.012); };
      // STAND_BENT_700 (יוני, 20.12.2026 06:14: ״צריך להיות בעמידה! אפשר כיפוף, אבל בעמידה״): הכהן הנותן עומד תמיד על שתי כפות רגליו. אל
      // תנוך האוזן, בוהן היד והראש הוא מתכופף מעט במותניים; אל בוהן הרגל - כפוף כאדם כפוף (במותניים עד 80 מעלות, והשאר מן הברכיים -
      // FKm.stoop), ועומד לשם כך מדרום־מערב לרגל, באלכסון: גופו הכפוף עובר לצד המצורע ולא לתוכו (בוהן הרגל רבע אמה לפני גוף המצורע;
      // כפוף מולו, ראשו היה נכנס בו). עד כאן כרע שם על ברכיו (ולפני כן הונמך אל תוך הרצפה). המקום, ההליכה אליו והכיפוף - בחירות מודל
      // REACH_SURE_700 (יוני, 20.12.2026: ״תבדוק שהכהן בטוח מגיע עד לתנוך, בהן - יד ורגל (!) בשתי הנתינות״): התנוחה נבחרת לפי המרחק
      // שנשאר בפועל בין קצה האצבע למקום (אחרי סבבי התיקון של היד) - הראשונה שבה האצבע מגיעה (עד 0.012 אמה), מן הזקופה אל הכפופה
      const PLC = [[KX, KZ, Math.PI / 2], [89.52, 2.75, Math.PI * 0.75]], SBP = [];
      for (let i = 0; i <= 12; i++) SBP.push([1.39 * i / 12, 0]);
      for (let d = 0.04; d <= 0.61; d += 0.04) SBP.push([1.39, d]);
      const poseFor = (P, pl) => { let best = SBP[SBP.length - 1], bE = 9; const Q = PLC[pl];
        search: for (const [th, d] of SBP) {
          FKm.stand(k1, Q[0], FY, Q[1], Q[2], 0); FKm.stoop(k1, th, d);
          if (FKm.toW(k1, k1.arms[-1].S0, _p1).distanceTo(P) > 1.3) continue;
          const Wt = P.clone(); let e = 9;
          for (let n = 0; n < 6; n++) { FKm.reach(k1, FKm.RH, Wt, "point"); const tipW = handPt(k1, -1, _p3.copy(MZ.tip)); e = Math.min(e, tipW.distanceTo(P)); Wt.add(P).sub(tipW); }
          if (e < bE) { bE = e; best = [th, d]; }
          if (e <= 0.012) break search;
        }
        return best; };
      // מתי הוא במקום של בוהן הרגל (0 - במקומו הרגיל, 1 - שם): הולך אליו לפני הנתינה, וחוזר אחריה
      const toeW = (t, yeh) => { let w = 0; for (const tT of [TB(yeh)[2], TO[2]]) w = Math.max(w, sm7((t - (tT - 0.88)) / 0.68) * (1 - sm7((t - (tT + 0.36)) / 0.7))); return w; };
      // מפתחות התנועה של הכהן הנותן: [t, "dip" | נקודה בעולם | { l: נקודה במסגרתו }, כיפוף המותניים, ירידת הירכיים]
      const keysK1 = (yeh) => { const K = [[0, "dip", 0, 0]];
        const ev = (tT, k, tN) => { const P = spotW(k, tT, yeh), [dr, ln] = poseFor(P, k === 2 ? 1 : 0); K.push([tT - 0.85, "dip", 0, 0], [tT - 0.55, "dip", 0, 0], [tT - 0.05, P, dr, ln], [tT + 0.32, P, dr, ln]);
          if (tN - 0.85 > tT + 1) K.push([tT + 0.95, "dip", 0, 0]); };   // METZORA_IN_702: מזדקף ומשיב את ידו מיד (עד כאן - לאט, עד הנתינה הבאה; ולרבי יהודה קפץ מכפוף לזקוף, במקום שבו ההדגמה מדלגת)
        TB(yeh).forEach((tT, i, L) => ev(tT, i, i < 2 ? L[i + 1] : 21.2));
        K.push([21.2, "dip", 0, 0]);
        for (let i = 0; i < 7; i++) { const t1 = SPR(i); K.push([t1 - 0.32, "dip", 0, 0], [t1 - 0.12, "dip", 0, 0], [t1 + 0.12, { l: [-0.3, 2.45, 1.0] }, 0, 0], [t1 + 0.3, { l: [-0.3, 2.3, 1.0] }, 0, 0]); }
        TO.forEach((tT, i, L) => ev(tT, i, i < 3 ? L[i + 1] : END));
        K.push([END + 1, "dip", 0, 0]);
        return K; };
      const yawK1 = (t) => Math.PI / 2 - Math.PI * (sm7((t - 25.7) / 0.6) - sm7((t - 31.4) / 0.6));   // מזרחה אל המצורע; בהזאות - מערבה, כנגד בית קודש הקדשים
      const place = (t) => {
        if (!FKm) return;
        const yeh = SH.metzoraMode === "yehuda";
        if (MZ.kYeh !== yeh || !MZ.keys) { MZ.keys = keysK1(yeh); MZ.kYeh = yeh; }
        mzA.visible = false;   // (הטבילה - בכתובית ובמבט על בית הטבילה, והמצורע המגולח שעומד שם; דמות שנייה בבור לא ישבה בו נכון)
        // METZORA_WAIT_702 (M-110, סריקת ההופעות, 29.12.2026): שני הכהנים עומדים בשער ניקנור ומחכים לו, ולא מופיעים כשהעין כבר שם; והמיטהר בא אל השער בהליכה
        const atGate = t >= 6.2, wait = t >= 2.6; mzB.visible = atGate; k1.G.visible = k2.G.visible = wait;
        poseMz(t, yeh); mzB.visible = atGate; line.visible = wait;   // METZORA_IN_702 (LEAN_IN_700 לפניו: נטייה של הגוף כולו)
        // METZORA_OUT_702 (הבדיקה של כל ההדגמות, 29.12.2026): בזמן שהכתובית אומרת ״והמצרע טבל בלשכת המצרעים״ נראתה דמות שעומדת ואינה זזה ליד בית הטבילה. עכשיו הוא יוצא ממנו, אחרי טבילתו,
        // לבוש (״וכבס את־בגדיו... ורחץ את־בשרו במים״, ויקרא יד, ט), והולך; והדמות העומדת מוסתרת כל זמן ההדגמה
        if (!MZ.st) MZ.st = ctx2.root.getObjectByName("metzoraShavedG") || null;
        if (MZ.st && MZ.st.visible) MZ.st.visible = false;
        if (!atGate) { const Pw = MZ.way || (MZ.way = FKm.way([[114.95, -46.88], [116.0, -47.1], [117.2, -47.12], [118.7, -46.55]])), sw = Pw.len * Math.max(0, Math.min(1, (t - 3.05) / 3.1)), q = FKm.along(Pw, sw), ph = sw * Math.PI / 0.9;
          FKm.stand(mz, q[0], 6 + Math.abs(Math.cos(ph)) * 0.02, q[1], FKm.yawAt(Pw, sw, 0.5), 0); FKm.stroll(mz, ph, 1); }
        else if (t < 7.8) { const v = Math.max(0, Math.min(1, (t - 6.2) / 1.5)), dx = 3.8 * (1 - v) * (1 - v * v * 0.5), a = Math.min(1, (1 - v) * 4), ph = dx * Math.PI / 0.9; FKm.stand(mz, MZX + dx, FY + Math.abs(Math.cos(ph)) * 0.02 * a, ZZ, -Math.PI / 2, 0); FKm.stroll(mz, ph, a); }
        else if (mz.strolled) { FKm.stroll(mz, 0, 0); poseMz(t, yeh); }
        const tb = TB(yeh);
        for (let i = 0; i < 3; i++) MZ.bl[i].visible = atGate && t >= tb[i];   // (מקומם קבוע - נקבע בבנייה)
        for (let i = 0; i < 4; i++) MZ.ol[i].visible = atGate && t >= TO[i];
        MZ.bpalm.visible = atGate && t < 21.4; MZ.palm.visible = atGate && t >= 23 && t < 37.6;
        jug.visible = wait; stream.visible = false;
        for (const d of drops) d.visible = false;
        if (!wait) return;
        // ---- הכהן הנותן: מקומו, כריעתו ונטייתו לפי המפתחות; שמאלו - הכף פתוחה לפניו; ימינו - האצבע אל הכף (טבילה) ואל המקום
        const K = MZ.keys; let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++;
        const A = K[i], B = K[i + 1], u = sm7((t - A[0]) / Math.max(0.01, B[0] - A[0]));
        const bth = A[2] + (B[2] - A[2]) * u, bd = A[3] + (B[3] - A[3]) * u, tw = toeW(t, yeh);
        FKm.stand(k1, PLC[0][0] + (PLC[1][0] - PLC[0][0]) * tw, FY, PLC[0][1] + (PLC[1][1] - PLC[0][1]) * tw, yawK1(t) + (PLC[1][2] - PLC[0][2]) * tw, 0);
        FKm.stoop(k1, bth, bd);   // STAND_BENT_700
        const pourU = sm7((t - 21.4) / 0.5) * (1 - sm7((t - 25.6) / 0.5));
        // (הכף הפתוחה, והדם או השמן שבה, נשארת ישרה גם כשהוא כפוף: מקומה וסיבובה ניתנים כאילו עמד זקוף - נמוכה יותר ולשמאלו ככל שהוא כפוף)
        const kb = Math.max(0, Math.min(1, (bth - 0.6) / 0.79)),   /* (רק בכיפוף העמוק - אל בוהן הרגל; בתנוך ובבוהן היד הכף במקומה, לפני היד הנותנת) */ up7 = bth > 0.6, PL = up7 ? FKm.toArm(k1, _p1.set(0.2 + 0.2 * pourU + 0.35 * kb, 1.98 - 0.83 * kb - bd, 0.5 + 0.25 * kb)) : _p1.set(0.2 + 0.2 * pourU, 1.98, 0.5), q = up7 ? FKm.qArm(k1, MZ.qUp, MZ.qB || (MZ.qB = new Quaternion())) : MZ.qUp,   /* (בכיפוף מועט הכף הולכת עם הגוף הנוטה, כמו עד כאן) */ wl = _p2.copy(MZ.pa).applyQuaternion(q);
        FKm.armTo(k1.arms[1], _p3.copy(PL).sub(wl), q, "rest", FKm.POLE_HOLD[1]);
        const palmW = handPt(k1, 1, _p4.copy(MZ.pa).addScaledVector(MZ.pn, 0.03)).clone();
        const res = (e) => (e === "dip" ? palmW : e.l ? FKm.toW(k1, new Vector3(e.l[0], e.l[1], e.l[2])) : e);
        const Pa = res(A[1]), Pb = res(B[1]), tgt = new Vector3().lerpVectors(Pa, Pb, u);
        tgt.y += Math.sin(u * Math.PI) * 0.08 * Math.min(1, Pa.distanceTo(Pb));   // (קשת קטנה בדרך)
        const Wt = tgt.clone(), hdR = k1.arms[-1].hd;
        // REACH_SURE_700: סבבי התיקון אינם מתכנסים תמיד (בקצה ההישג) - נשמר הסבב שבו קצה האצבע היה הקרוב ביותר אל המקום
        let bE7 = 9, bW7 = Wt.clone();
        for (let n = 0; n < 8; n++) { FKm.reach(k1, FKm.RH, Wt, "point"); const tipW = handPt(k1, -1, _p3.copy(MZ.tip)), e7 = tipW.distanceTo(tgt); if (e7 < bE7) { bE7 = e7; bW7.copy(Wt); } Wt.add(tgt).sub(tipW); }
        FKm.reach(k1, FKm.RH, bW7, "point"); MZ.err = bE7; MZ.sp = [0, 1, 2, 3].map((k) => spotAt(k));   // (לבדיקות)
        // ---- חברו: לשמאלו, פניו אל המצורע; הלוג בימינו, אחוז בצווארו; ביציקה - מוטה אל כף חברו
        FKm.stand(k2, K2X, FY, K2Z, K2YAW, 0); FKm.rest(k2, FKm.LH);
        const Pl = FKm.toL(k2, palmW), C0 = _p1.set(-0.24, 1.9, 0.5), hx2 = Pl.x - C0.x, hz2 = Pl.z - C0.z, hl = Math.hypot(hx2, hz2) || 1, dx = hx2 / hl, dz = hz2 / hl;
        const Ct = _p2.set(Pl.x - dx * 0.2, Pl.y + 0.27, Pl.z - dz * 0.2), C = new Vector3().lerpVectors(C0, Ct, pourU), an = pourU * 1.8;
        const ax = new Vector3(dx * Math.sin(an), Math.cos(an), dz * Math.sin(an)), wd = new Vector3(-dx * 0.4, -0.2, -1);
        const ringW = FKm.holdAt(k2, FKm.RH, C, ax, wd, "grip", new Vector3());
        const axW = ax.clone().applyAxisAngle(new Vector3(0, 1, 0), K2YAW);
        jug.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), axW);
        jug.position.copy(ringW).addScaledVector(axW, -0.15);
        jug.updateMatrix();
        const pour = t >= 22 && t < 25.5;
        stream.visible = pour;
        if (pour) {   // from the log's mouth to the palm, in the demonstration's own frame
          // POUR_WARP_700 (פייבל, 20.12.2026: הזרם יצא מן הכף הצדה, 2.4 אמות): הלוג והזרם הם ״יחידות״ של 58-warp, ו־updateMatrix שלהם מוסיף
          // את הזזת השיטה (כאן כ־2.6 אמות במזרח). פי הלוג נלקח לכן ממקומו וסיבובו שלפני ההזזה - והזרם מוזז אחר כך כמותו, בדיוק אל הפה
          const a0 = new Vector3(0, 0.21, 0).applyQuaternion(jug.quaternion).add(jug.position), a1 = palmW.clone();
          const dv = a1.clone().sub(a0), L = Math.max(0.02, dv.length());
          stream.position.copy(a0).addScaledVector(dv, 0.5); stream.scale.set(1, L, 1); stream.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), dv.normalize());
        }
        // seven sprinklings toward the Holy of Holies, each its own drop - מקצה האצבע, מערבה
        for (let n = 0; n < 7; n++) { const t1 = SPR(n) + 0.12, v = (t - t1) / 0.6, d = drops[n]; d.visible = v >= 0 && v <= 1; if (!d.visible) continue;
          const f0 = FKm.toW(k1, new Vector3(-0.3, 2.45, 1.05));
          d.position.set(f0.x - v * 1.6, f0.y + Math.sin(v * Math.PI) * 0.35 - v * 0.9, f0.z); }
      };
      const mzTime = (t) => { let tt = t - PRE; if (tt > 0) tt += MZ_CUT; return SH.metzoraMode === "yehuda" && tt > MZ_FROM ? tt + MZ_SKIP : tt; };   // IDLE_CUT_700
      ctx2.animated.push(() => { if (!MZ.run || !G) return; const W = SH.walk; const t = W && W.on ? W.now() : -1; if (t >= 0) { shave(t); place(Math.max(0, mzTime(t))); } });
      const back = () => { MZ.run = false; if (G) G.visible = false; if (MZ.st) MZ.st.visible = true; if (SH7.clipOn && ctx2.renderer) { ctx2.renderer.localClippingEnabled = false; SH7.clipOn = false; }
        const sv = MZ.saved; MZ.saved = null; if (sv) { if (sv.lg) sv.lg.visible = sv.labels; if (sv.view && SH.viewLimits) SH.viewLimits.back(sv.view); if (sv.camLow0 === undefined) delete SH.camLow; else SH.camLow = sv.camLow0; } };
      const stop = () => { if (!MZ.run) return; back(); const Wk = SH.walk; if (Wk && Wk.on) Wk.stop(); };
      // SHAVE_700: התמונה המקדימה - כתובית ומבט משלה, וכל השאר שבע שניות אחריה
      const SHAVE_CAP = "״והיה ביום השביעי יגלח את־כל־שערו את־ראשו ואת־זקנו ואת גבת עיניו ואת־כל־שערו יגלח״ (ויקרא יד, ט). ״בא לגלח את המצרע, העביר תער על כל בשרו״ (נגעים יד, ב). ״ביום השביעי מגלח תגלחת שניה כתגלחת הראשונה״ (נגעים יד, ג). ״ואינו מגלחו אלא כהן״ (רמב״ם, טומאת צרעת יא, ג)";
      const shiftT = (list) => list.map((e) => [e[0] + PRE].concat(e.slice(1)));
      const start = () => {
        const Wk = SH.walk; if (!Wk) return false;
        if (typeof SH.stopDemos === "function") SH.stopDemos("metzoraDemo");
        build(); if (!FKm) return false;
        // SHAVE_700: התמונה המקדימה למטה, מחוץ להר הבית - העין מותרת לרדת לשם (כמו בהליכת עולה הרגל), ובסוף חוזר הגבול. בלי זה העין נעצרה
        // בגובה ההר, והדמויות נראו מלמעלה כנקודות
        // METZORA_LBL_702 (סריקת ההדגמות, M-075): גגות הלשכות נפתחים כאן, ולכן עלו מעל הכתלים השלטים הממוספרים של לשכות בית המוקד, זה על זה, ושמות המקומות עברו על המצורע. בזמן ההדגמה הם
        // מוסתרים, כמו בהדגמות האחרות
        let lg = null; try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
        if (!MZ.saved) MZ.saved = { camLow0: SH.camLow, view: SH.viewLimits ? SH.viewLimits.get() : null, lg, labels: lg ? lg.visible : true };
        if (lg) lg.visible = false;
        { const lo = SH7.fy - 3; if (!(typeof SH.camLow === "number" && SH.camLow <= lo)) SH.camLow = lo; if (SH.viewLimits) SH.viewLimits.include([SHV.x, SH7.fy - 2, SHV.z]); }
        G.visible = true; MZ.run = true; MZ.keys = null; shave(0); place(0);

        if (SH.openFor) { try { SH.openFor("crt-lishkot-roofs", 9000 + PRE * 1000); } catch (_) {} }
        { const yeh = SH.metzoraMode === "yehuda", fy = SH7.fy, e0 = [SHV.x + 3.9, fy + 4.9, SHV.z - 2.3], e1 = [SHV.x + 2.6, fy + 4.0, SHV.z - 1.4], tg = [SHV.x + 0.05, fy + 2.55, SHV.z + 0.25];   // (מלפניו ומשמאלו: פניו, התער והכהן שמימינו)
          const keys = [[0, e0, tg], [2.5, e1, tg], [PRE - 0.1, e1, tg], [PRE - 0.05, e1, tg]].concat(shiftT(cutT(yeh ? skipT(KEYS_FOR(true)) : KEYS_FOR(false))));
          const caps = [[0, SHAVE_CAP]].concat(shiftT(cutT(yeh ? skipT(CAPS(true)) : CAPS(false))));
          Wk.run(keys, caps, back, [], { soft: true }); }
        return true;
      };
      // BAR_RESTART_702 (M-047): השהיה, המשך ו״מההתחלה״ בסרגל ההדגמה (ההליכה עצמה, "walk", אינה יודעת להתחיל מחדש, והכפתור לא הופיע)
      const mzWalk = () => (SH.demoStops || []).find((d) => d.id === "walk");
      (SH.demoStops || (SH.demoStops = [])).push({ id: "metzoraDemo", running: () => MZ.run, stop, pause: () => { const w = mzWalk(); if (w) w.pause(); }, resume: () => { const w = mzWalk(); if (w) w.resume(); },
        paused: () => { const w = mzWalk(); return !!(w && w.paused()); }, restart: () => { stop(); start(); } });
      SH.metzoraDemo = { start, stop, get on() { return MZ.run; }, dbg: () => ({ G, mzB, k1, k2, jug, MZ, SH7, FKm, SPOTS, PRE, KX, KZ, FY, spotW, poseFor }) };   // (dbg - לבדיקות: הדמויות והכלים של ההדגמה)
    }
    // ---------- PILGRIM_B2 (fix-b2, 22.11.2026 - the user's decisions 19 and 29: "מסלול עולה רגל בגובה העין — כברטנורא"): THE PILGRIM'S
    // WALK. Middot 2:2 (89:13): "כל הנכנסין להר הבית נכנסין דרך ימין ומקיפין ויוצאין דרך שמאל, חוץ ממי שאירעו דבר, שהוא מקיף לשמאל";
    // the Bartenura there (643:64): "כגון הנכנסים דרך שערי חלדה שהן מן הימין, מקיפין דרך שער הטדי". The walk engine's eye (3.2 over the
    // floor): up the stairs of the western gate of Chulda, in, to the right (east) along the south of the mount, north along its east (by the
    // women's court and the Shushan gate), west along its north, and out by the Tadi gate. The way between the courts and the walls, its
    // pace - model choices.
    {
      // PILGRIM_FIG_488 (the user, 8.12.2026 13:48: "תוסיף אדם שעולה לרגל (כרעיון של מצב הליכה)"): a pilgrim walks before the eye (90-entry.js
      // ctx.shared.demoWalker), and the eye goes over his head - 4.6 over the floor (3.2 until now), as walk mode's eye behind its walker
      const EY = 4.6, Y = LV.HAR + EY, RPw = SH.chuldaRamp || { zf: 364.5, yf: -28, yAt: (z) => -28 * Math.min(1, Math.max(0, (z - 335) / 29.5)) };
      // PILGRIM_RAMP_502 (יוני, 10.12.2026: ״עולה רגל... עדיין הוא נראה כקופץ ועדיין לא מוצג מהכבש אלא רק מהשער ממש״): the ramp is
      // 163 amot long since it slopes an amah in three (RAMP13_420) - the walk went up it in six seconds (25 amot a second: he seemed to
      // leap), and between its foot and its head the eye looked up at the gate, so the pilgrim (an amah and a half under the eye, ahead)
      // was under the picture's foot. Now four keys along the ramp, the eye 4.6 over it and its look along it (an amah in three), eleven
      // seconds; the rest five seconds later
      const RK = (z) => [[0, RPw.yAt(z) + EY, z], [0, RPw.yAt(z - 24) + EY, z - 24]];
      const KEYS = [   // (up the ramp before the gate - CHULDA_RAMPS_B2)
        [0, [0, RPw.yf + EY, RPw.zf + 8], [0, RPw.yAt(RPw.zf - 24) + EY, RPw.zf - 24]], [4, ...RK(RPw.zf - 52)], [8, ...RK(RPw.zf - 104)], [11, [0, RPw.yAt(352) + EY, 352], [0, EY, 330]], [14, [0, Y, 334], [0, Y, 300]],
        [17, [0, Y, 296], [0, Y, 272]], [20, [14, Y, 270], [80, Y, 270]], [27, [140, Y, 270], [220, Y, 262]],
        [33, [262, Y, 250], [298, Y, 196]], [39, [298, Y, 150], [298, Y, 60]], [45, [298, Y, 40], [290, Y, -10]],
        [51, [298, Y, -70], [292, Y, -120]], [57, [262, Y, -126], [180, Y, -126]], [64, [130, Y, -126], [60, Y, -132]],
        [69, [58, Y, -146], [55, Y + 2, -170]], [72, [55, Y, -158], [55, Y + 3, -180]],
        // PILGRIM_GATES_700: העין יוצאת אחריו בשער, אל ראש המדרגות שמחוץ לחומה (z 170- פני החומה החיצוניים), כמו בבית ראשון. עד עכשיו ההליכה
        // נגמרה שבע אמות לפני השער, מול כנפיו. נקודת המבט בתוך גבול המבט הרגיל (90-entry.slots.js: 290 מציר ההר, z 207.5-) - אחרי ההליכה
        // הגבול חוזר, ונקודה שמעבר לו משכה את העין לאחור שבע אמות וחצי, אל תוך השער
        [76, [55, Y + 1.2, -172], [55, Y - 9.5, -200]], [79, [55, Y + 1.2, -172], [55, Y - 11, -206]]   // PILGRIM_LOOK_702: בסוף העין נעצרת בראש הכבש, וההולכים יורדים לפניה ונראים (עד כאן ההולך יצא מתחתית התמונה, והכבש נשאר ריק)
      ];
      const CAPS = [
        [0, "״כל הנכנסין להר הבית נכנסין דרך ימין ומקיפין ויוצאין דרך שמאל״ (מידות ב, ב)"],
        [10, "״כגון הנכנסים דרך שערי חלדה שהן מן הימין, מקיפין דרך שער הטדי״ (ברטנורא שם)"],
        [18, "נכנסים בשער חולדה ופונים לימין — מזרחה"],
        [35, "צפונה, לאורך המזרח — מול עזרת נשים ושער שושן"],
        [49, "״חוץ ממי שארעו דבר, שהוא מקיף לשמאל. מה לך מקיף לשמאל — שאני אבל: השוכן בבית הזה ינחמך״ (מידות ב, ב)"],   // QUOTES_Q: מידות ב, ב (89:13): 'שארעו'
        [58, "מערבה, לאורך הצפון"],
        [66, "ויוצאים בשער הטדי — דרך שמאל; המסלול בין העזרות לחומות והקצב — בחירת מודל"]
      ];
      const PW = { run: false };
      // PILGRIM_LIFE_702 (סריקת ההדגמות, M-058): גם כאן ההולך היה לבדו בהר הבית הריק, וכשהכתובית דיברה על האבל המקיף לשמאל לא נראה איש. עולי הרגלים והאבל - shared/frag/pilgrims.js,
      // כמו בבית ראשון. PATH30_702: כשמוצגות שלושים הלשכות (המתג בהר הבית) הדרך עברה בתוך השורה הדרומית שלהן (z 263..273) - במצב הזה היא עוברת לפניהן, מצפונן
      const LIFE = tm_pilgrims(ctx2, {
        kit: (G) => (typeof tm_figKit === "function" && SH.priestKit ? tm_figKit(ctx2, SH.priestKit, G) : null),
        y: (x, z) => { const N = SH.mountRamps; return z > ctx2.CO.harS ? RPw.yAt(z) : N && z < N.N.z ? LV.HAR - Math.min(N.run, N.N.z - z) / 3 : LV.HAR; },
        gate: (x, z) => Math.min(Math.abs(z - ctx2.CO.harS), Math.abs(z - ctx2.CO.harN)), floor: LV.HAR, running: () => PW.run,
        wide: (x, z) => (z < ctx2.CO.harN + 8 ? 0.77 : z > ctx2.CO.harS - 8 ? 0.9 : 1.15 - (x > 285 ? 0.42 * Math.max(0, Math.min(1, 2 - Math.abs(z + 17) / 12)) : 0)),   // (לצד בית הדין שעל פתח הר הבית, x עד 293 - צרים יותר; ובכבש הצפוני, הצר, 0.77 - M-083: אחד מהם עבר דרך המעקה)
        groups: () => [[40, 238, 4], [90, 236, 3], [160, 234, 4], [220, 226, 3], [276, 186, 3], [276, 120, 4], [276, 60, 3], [280, -84, 3], [250, -104, 3], [200, -106, 4], [150, -106, 3], [100, -112, 4]], tail: [55, ctx2.CO.harN - 150], meet: (pts, S) => S[pts.findIndex((p) => p[1] < -100)] + 10
      });
      const KEYS30 = () => KEYS.map((k) => ({ 17: [17, [0, Y, 290], [0, Y, 262]], 20: [20, [14, Y, 252], [80, Y, 250]], 27: [27, [140, Y, 250], [220, Y, 248]], 33: [33, [262, Y, 240], [298, Y, 196]] }[k[0]] || k));
      // TADI_OPEN_700 (יוני, 20.12.2026: ״עולה רגל — ...הוא נתקע בדלת במקום שהיא תפתח״): ההליכה יוצאת בשער הטדי (כברטנורא, 643:64, הכרעות
      // 19 ו־29), אבל כנפיו עומדות כמעט סגורות (״טדי מן הצפון, לא היה משמש כלום״, מידות א, ג - פתוחות 0.3 בלבד), ואינן בשערים שהשעה פותחת
      // בזמן הדגמה (tmDoors). לכן ההולך נעצר לפניהן. עכשיו בזמן ההליכה הכנפיים פתוחות לרווחה פנימה, אל הר הבית, ובסוף חוזרות למקומן
      const tadiOpen = (on) => { const TL = ctx2.root.getObjectByName("tadiLeaves"); if (!TL) return;
        if (on) { if (!PW.tadi) PW.tadi = TL.children.map((l) => l.rotation.y); TL.children.forEach((l, i) => { const a = PW.tadi[i]; l.rotation.y = a + (a < 0 ? -1.17 : 1.17); }); }
        else if (PW.tadi) { TL.children.forEach((l, i) => { l.rotation.y = PW.tadi[i]; }); PW.tadi = null; } };
      // PILGRIM_GATES_700 (יוני, 20.12.2026 23:01: ״לא רק, גם בשער הכניסה״): גם כנפי הזהב של שער חולדה המערבי, שבו נכנסים, פתוחות בדגם
      // רק בחלקן (10-core.js doors, open 1.0), וההולך והעין עברו ביניהן בצמצום. בזמן ההליכה הן פתוחות לרווחה (1.45, כשער המערבי בהדגמת
      // השילוח של בית ראשון), ואחריה חוזרות כשהיו. קודם השעה אוספת את השערים ופותחת את כולם (nightGates.demoPose(1); כל הדגמה פותחת
      // אותם), כדי שהזווית הרחבה לא תיקלט אצלה כזווית הפתיחה הרגילה
      const chuldaWide = (on) => {
        if (on) {
          if (PW.chulda) return;
          try { const NGt = SH.nightGates; if (NGt && typeof NGt.demoPose === "function") NGt.demoPose(1); else if (NGt && typeof NGt.release === "function") NGt.release(); } catch (_) {}
          PW.chulda = [];
          const v = new Vector3();
          ctx2.root.traverse((o) => {
            if (!o.userData || !o.userData.tmDoors || o.children.length < 2) return;
            o.getWorldPosition(v);
            if (Math.abs(v.x) > 3 || Math.abs(v.z - ctx2.CO.harS) > 4) return;   // שער חולדה המערבי: x 0 (20-mount.js)
            const a0 = o.children[0].rotation.y, a1 = o.children[1].rotation.y;
            if (Math.abs(a0) < 0.05) return;
            const k = 1.45 / Math.abs(a0);
            PW.chulda.push([o, a0, a1]);
            o.children[0].rotation.y = a0 * k; o.children[1].rotation.y = Math.PI + (a1 - Math.PI) * k;
          });
        } else if (PW.chulda) { for (const [o, a0, a1] of PW.chulda) { o.children[0].rotation.y = a0; o.children[1].rotation.y = a1; } PW.chulda = null; }
      };
      const finish = () => { PW.run = false; LIFE.off(); tadiOpen(false); chuldaWide(false); if (SH.demoWalker) SH.demoWalker.set(false); const sv = PW.saved; if (sv && sv.lg) sv.lg.visible = sv.labels; if (sv && sv.fade != null && SH.fadeState) { SH.fadeState.on = sv.fade; if (SH.fadeState.repaint) SH.fadeState.repaint(); } if (sv && sv.view && SH.viewLimits) SH.viewLimits.back(sv.view); if (PW.camLow0 === undefined) delete SH.camLow; else SH.camLow = PW.camLow0; PW.saved = null; };
      const start = () => {
        const Wk = SH.walk;
        if (!Wk) return false;
        if (typeof SH.stopDemos === "function") SH.stopDemos("pilgrimWalk");
        let lg = null; try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
        PW.saved = { lg, labels: lg ? lg.visible : true, view: SH.viewLimits ? SH.viewLimits.get() : null, fade: SH.fadeState ? SH.fadeState.on : null };
        if (lg) lg.visible = false;
        // WALK_SOLID_482 (a report, 2.12.2026: "משום מה הוא עושה את הכל שקוף בתחילת העליה ועוד פעם שניה לפני שנכנסים"): at a man's eye
        // nothing is see-through - the wall and the gate he walks to stay whole (as the First Temple's walk, 59-parallels.js); given back at the end
        if (SH.fadeState) { SH.fadeState.on = false; if (SH.fadeState.repaint) SH.fadeState.repaint(); }
        if (SH.viewLimits) SH.viewLimits.include([0, RPw.yf - 2, RPw.zf + 12]);
        PW.camLow0 = SH.camLow; SH.camLow = RPw.yf - 3;
        PW.run = true;
        chuldaWide(true);   // PILGRIM_GATES_700
        tadiOpen(true);   // TADI_OPEN_700
        if (SH.viewLimits) SH.viewLimits.include([55, Y, -175]);   // PILGRIM_GATES_700: הנקודה שמחוץ לשער הטדי
        if (SH.demoWalker) SH.demoWalker.set(true, { ahead: 11 });   // PILGRIM_AHEAD_603 (יוני, 14.12.2026: ״הולך הרגל הישראל לא נמצא כלל״ - העין גבוהה כשש אמות מעל הכבש, ובשש אמות לפניה הוא היה מתחת לתמונה; עכשיו אחת עשרה). PILGRIM_FIG_488; WALKER_SEEN_502 (יוני, 10.12.2026, בית ראשון: ״שם לא מוצג הולך כלל״): 6 לפני העין (3.8 עד כאן) - בשדה הראייה (48 מעלות) ראשו היה בשולי התמונה התחתונים, ובבית ראשון מתחתם
        const K = LIFE.low(SH.harChambers && SH.harChambers.on ? KEYS30() : KEYS); LIFE.on(K);   // PATH30_702, PILGRIM_LIFE_702
        Wk.run(K, CAPS, finish);
        return true;
      };
      const stop = () => { if (!PW.run) return; const Wk = SH.walk; if (Wk && Wk.on) Wk.stop(); else finish(); };
      (SH.demoStops || (SH.demoStops = [])).push({ id: "pilgrimWalk", running: () => PW.run, stop,
        pause: () => { const w = (SH.demoStops || []).find((q) => q.id === "walk"); if (w) w.pause(); },
        resume: () => { const w = (SH.demoStops || []).find((q) => q.id === "walk"); if (w) w.resume(); },
        paused: () => { const w = (SH.demoStops || []).find((q) => q.id === "walk"); return !!(w && w.paused()); }, restart: () => { stop(); start(); } });
      SH.pilgrimWalk = { start, stop, get on() { return PW.run; } };
    }
    // ---------- AZARA_SEAT_B2 (fix-b2, 22.11.2026 - the user's decision 106: "תראה אותם יושבים ממש סביב שולחן. לא משנה המקום, רק שיהיה
    // בעזרת כהנים"): THE DISPLAY OF "ישיבה בעזרה". Yoma 25a (107:582): "אין ישיבה בעזרה אלא למלכי בית דוד בלבד"; the Tosafot there (1908:199),
    // the second answer, in the name of R. Yitzchak bar Avraham: "דאף על גב דאין ישיבה בעזרה אלא למלכי בית דוד, הנ"מ לדברים דלאו צורך
    // עבודה, אבל אכילה צורך עבודה היא" - so: eight priests sitting on benches round a table in the priests' court, east of the ramp (clear
    // of the ways), eating the most holy things - meat in dishes and matzot (the rest of the meal offerings, the shewbread). In their garments,
    // the kit's priests (tefillin by its rules: a weekday). The place, the table, the benches, the dishes - model choices. A hidden layer, the
    // place's feature (the place "ישיבה בעזרה").
    await tm_yield();   // LOAD_SLICE_R10
    {
      const SG2 = grp("azaraSeating", false);
      const CX = 77.2, CZ = 45, F = groundAt(CX, CZ, 30, LV.KOH);
      // (the user, after the picture: "השולחן לא בגובה הכהנים, הבשר צריך להיות בשר אמיתי!" - the table's top now over the knees of
      // the seated, under their elbows; pieces of cooked meat, irregular, some with a bone, in silver bowls; round thin matzot; the table
      // of veined marble)
      const marbleTex = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 256; const c2 = cv.getContext("2d");
        c2.fillStyle = "#e9e3d6"; c2.fillRect(0, 0, 256, 256);
        let q3 = 31; const r3 = () => (q3 = (q3 * 1664525 + 1013904223) >>> 0) / 4294967296;
        for (let k = 0; k < 14; k++) { c2.strokeStyle = "rgba(120,112,100," + (0.18 + r3() * 0.3) + ")"; c2.lineWidth = 0.6 + r3() * 1.8; c2.beginPath(); let x = r3() * 256, y = 0; c2.moveTo(x, y); while (y < 256) { x += (r3() - 0.5) * 22; y += 6 + r3() * 10; c2.lineTo(x, y); } c2.stroke(); }
        const t = new CanvasTexture(cv); t.wrapS = t.wrapT = RepeatWrapping; return t; })();
      const stoneT = new MeshStandardMaterial({ map: marbleTex, color: 0xf2ece0, roughness: 0.32, metalness: 0.02 }), benchM = M2.cedar || M2.stoneLight;
      const silverM = tm_silver({ side: DoubleSide });   // SILVER_SEEN_702
      const roastT = (base, crust, inner, seed) => { const cv = document.createElement("canvas"); cv.width = cv.height = 128; const c = cv.getContext("2d"); c.fillStyle = base; c.fillRect(0, 0, 128, 128); let q = seed; const rn = () => { q = (q * 1664525 + 1013904223) >>> 0; return q / 4294967296; };
        for (let k = 0; k < 70; k++) { c.strokeStyle = crust; c.globalAlpha = 0.3 + rn() * 0.4; c.lineWidth = 0.8 + rn() * 1.8; const y0 = rn() * 128; c.beginPath(); c.moveTo(-4, y0); for (let x = 0; x <= 132; x += 12) c.lineTo(x, y0 + (rn() - 0.5) * 6); c.stroke(); }
        for (let k = 0; k < 30; k++) { c.fillStyle = inner; c.globalAlpha = 0.3 + rn() * 0.4; c.beginPath(); c.ellipse(rn() * 128, rn() * 128, 1 + rn() * 5, 0.6 + rn() * 2, rn() * 3, 0, Math.PI * 2); c.fill(); }
        c.globalAlpha = 1; const t = new CanvasTexture(cv); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; return t; };
      // MEAT_ALL_503 (יוני: ״אולי טפל בכל הבשר שיש במודל?״): הבשר המבושל - קרום שחום, סיביו, והבשר הבהיר במקום החתך
      const rT1 = roastT("#7a3f22", "#4e2412", "#b0704a", 31), rT2 = roastT("#96562e", "#5e3018", "#c88a5c", 37);
      const meatM = new MeshStandardMaterial({ map: rT1, bumpMap: rT1, bumpScale: 0.7, roughness: 0.45 }), meatM2 = new MeshStandardMaterial({ map: rT2, bumpMap: rT2, bumpScale: 0.7, roughness: 0.5 });
      const boneM = new MeshStandardMaterial({ color: 0xeee6d2, roughness: 0.6 });
      const matzaTex = (() => { const cv = document.createElement("canvas"); cv.width = cv.height = 128; const c2 = cv.getContext("2d");
        c2.fillStyle = "#e6cf9a"; c2.fillRect(0, 0, 128, 128); let q4 = 7; const r4 = () => (q4 = (q4 * 1664525 + 1013904223) >>> 0) / 4294967296;
        for (let k = 0; k < 90; k++) { c2.fillStyle = "rgba(120,72,30," + (0.25 + r4() * 0.5) + ")"; c2.beginPath(); c2.arc(r4() * 128, r4() * 128, 0.8 + r4() * 2.4, 0, Math.PI * 2); c2.fill(); }
        for (let y = 10; y < 128; y += 12) { c2.strokeStyle = "rgba(150,100,50,0.35)"; c2.beginPath(); c2.moveTo(0, y); c2.lineTo(128, y); c2.stroke(); }
        return new CanvasTexture(cv); })();
      const matzaM = new MeshStandardMaterial({ map: matzaTex, roughness: 0.85 });
      const TL = 4.4, TW = 1.6, TH = 1.3;
      mesh(SG2, new BoxGeometry(TW, 0.12, TL), stoneT, CX, F + TH - 0.06, CZ);   // the table: its top over the knees of the seated (bench 0.9)
      for (const lx of [-1, 1]) for (const lz of [-1, 1]) mesh(SG2, new BoxGeometry(0.16, TH - 0.12, 0.16), stoneT, CX + lx * (TW / 2 - 0.15), F + (TH - 0.12) / 2, CZ + lz * (TL / 2 - 0.2));
      for (const sd of [-1, 1]) mesh(SG2, tm_benchG(TL, 0.6, 0.9), benchM, CX + sd * (TW / 2 + 0.75), F, CZ);   // the benches   // GOODS_702: ספסלים של קרשים ורגליים (עד כאן תיבות)
      for (const sz of [-1, 1]) mesh(SG2, tm_benchG(0.7, 0.6, 0.9).rotateY(Math.PI / 2), benchM, CX, F, CZ + sz * (TL / 2 + 0.75));   // a stool at each end
      const TY = F + TH;
      const seats = [];
      for (const sd of [-1, 1]) for (const k of [-1, 0, 1]) seats.push([CX + sd * (TW / 2 + 0.75), CZ + k * 1.35, sd < 0 ? Math.PI / 2 : -Math.PI / 2]);
      for (const sz of [-1, 1]) seats.push([CX, CZ + sz * (TL / 2 + 0.75), sz < 0 ? 0 : Math.PI]);
      let q5 = 106;
      const r5 = () => (q5 = (q5 * 1664525 + 1013904223) >>> 0) / 4294967296;
      const lump = (n) => { const g3 = new IcosahedronGeometry(1, 1), ps = g3.attributes.position; for (let k = 0; k < ps.count; k++) { const x = ps.getX(k), y = ps.getY(k), z = ps.getZ(k), f = 1 + 0.28 * Math.sin(x * 4.1 + n) * Math.cos(z * 3.3 + n * 2) + 0.15 * Math.sin(y * 6 + n); ps.setXYZ(k, x * f, y * f * 0.6, z * f); } return tm_weldN(g3); };   // WELD_702
      const bowlG = new LatheGeometry(tm_vkCurve([[0.001, 0], [0.18, 0], [0.26, 0.05], [0.31, 0.12], [0.3, 0.13], [0.24, 0.07], [0.001, 0.04]]).map(([r, y]) => new Vector2(r, y)), 26);
      seats.forEach(([sx, sz2], si) => {
        const dx = CX - sx, dz = CZ - sz2, L = Math.hypot(dx, dz) || 1, px = sx + dx / L * (Math.abs(dx) > 0.1 ? 1.12 : 1.02), pz = sz2 + dz / L * (Math.abs(dz) > 0.1 ? 1.12 : 1.02);
        mesh(SG2, bowlG, silverM, px, TY, pz);
        for (let k = 0; k < 3; k++) {   // pieces of meat in the bowl
          const m3 = mesh(SG2, lump(si * 3 + k), k % 2 ? meatM2 : meatM, px + (r5() - 0.5) * 0.22, TY + 0.1 + k * 0.03, pz + (r5() - 0.5) * 0.22);
          m3.scale.set(0.09 + r5() * 0.05, 0.07 + r5() * 0.03, 0.07 + r5() * 0.04); m3.rotation.y = r5() * 3;
        }
        if (si % 3 === 0) { const b = mesh(SG2, new CylinderGeometry(0.018, 0.018, 0.26, 6).rotateZ(Math.PI / 2), boneM, px, TY + 0.15, pz + 0.04); b.rotation.y = r5() * 3;
          for (const e of [-1, 1]) { const k2 = mesh(SG2, new SphereGeometry(0.035, 8, 6), boneM, 0, 0, 0); b.add(k2); k2.position.set(e * 0.13, 0, 0); } }
        const mz = mesh(SG2, new CylinderGeometry(0.2, 0.2, 0.012, 24), matzaM, px - dz / L * 0.45, TY + 0.008, pz + dx / L * 0.45);   // a matzah beside the bowl
        mz.rotation.y = r5() * 3;
      });
      for (const [mx, mz] of [[CX, CZ - 0.7], [CX, CZ + 0.7]]) for (let i = 0; i < 6; i++) { const m4 = mesh(SG2, new CylinderGeometry(0.27, 0.27, 0.014, 26), matzaM, mx + (r5() - 0.5) * 0.04, TY + 0.008 + i * 0.016, mz + (r5() - 0.5) * 0.04); m4.rotation.y = r5() * 3; }
      try {
        // EAT_B2 (the coordinator, 22.11.2026: "הכהנים אוכלים — יושבים באמת על הספסלים ואוכלים"): the crowd's seat is its own height over the
        // floor - y: the bench's top (until now y: the floor, and they sank into the benches to the waist); their arms are drawn here: the left
        // hand on the table, the right one goes from the bowl to the mouth with a piece of meat or of matzah, and back, each at his own time
        const SEAT = 0.9, SC = 1.4, FW = 0.3;
        tm_people(ctx2).crowd(SG2, seats, { y: F + SEAT, s: SC, pose: "bench", seat: SEAT, kind: "kohen", robe: 0xf1ede2, tone: (i) => i % 3, fwd: FW, shadow: true, arms: false, exact: true, name: "azaraSeated", maxLv: 0 });   // DRESS_501
        const sleeveM = new MeshStandardMaterial({ color: 0xf1ede2, roughness: 0.85 }), skinM = new MeshStandardMaterial({ color: 0xc99a74, roughness: 0.7 });
        const limbG = new CylinderGeometry(1, 0.85, 1, 8, 1).translate(0, 0.5, 0), handG = new SphereGeometry(1, 10, 8), UPV = new Vector3(0, 1, 0);
        const seg = (m, a, b2, r) => { const d = new Vector3().subVectors(b2, a), L2 = d.length(); m.position.copy(a); m.quaternion.setFromUnitVectors(UPV, d.normalize()); m.scale.set(r, L2, r); };
        const ik = (S, Wt, sd) => {   // two bones, 0.33 and 0.30 (the kit's seated arm): the elbow out to the side and down
          const L1 = 0.33, L2 = 0.3, d = new Vector3().subVectors(Wt, S), D = Math.min(L1 + L2 - 1e-3, d.length()), u = d.clone().normalize();
          const a = (L1 * L1 - L2 * L2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
          const pole = new Vector3(sd * 1, -0.6, -0.2), n = pole.sub(u.clone().multiplyScalar(pole.dot(u))).normalize();
          return { E: S.clone().add(u.clone().multiplyScalar(a)).add(n.multiplyScalar(h)), W: S.clone().add(u.multiplyScalar(D)) };
        };
        const foodG = [tm_weldN(new IcosahedronGeometry(0.045, 1)), new CylinderGeometry(0.06, 0.06, 0.008, 12)], foodM = [meatM, matzaM];
        const EATERS = seats.map(([sx, sz2, yaw], i) => {
          const G = new Group(); G.position.set(sx + Math.sin(yaw) * FW, F + SEAT, sz2 + Math.cos(yaw) * FW); G.rotation.y = yaw; G.scale.setScalar(SC); SG2.add(G);
          const mk = (geo, m) => { const o2 = new Mesh(geo, m); o2.castShadow = true; o2.userData.noPick = true; G.add(o2); return o2; };
          const arms = [-1, 1].map((sd) => ({ sd, S: new Vector3(sd * 0.245, 0.758, 0) }));   // EAT_HANDS_503: הזרועות - של הערכה (RIG למטה)
          const food = mk(foodG[i % 2], foodM[i % 2]);
          return { G, arms, food, ph: i * 0.61, i };
        });
        // EAT_HANDS_503 (יוני, 14.12.2026, על הגיליון: ״למה הידים נראות כך?״): עד עכשיו כל זרוע צוירה כאן - שני צינורות וכדור קטן
        // ליד. עכשיו הזרועות של הערכה (PP.rig): השרוולים, המפרקים ויד אמיתית, כמו לכל דמות במודל
        const RIG = tm_people(ctx2).rig(SG2, EATERS.length, { robe: 0xf1ede2, skin: (i) => i % 3 });
        const BOWL_L = new Vector3(-0.07, 0.36, 0.6), MOUTH_L = new Vector3(-0.03, 1.02, 0.17), REST_L = new Vector3(0.17, 0.33, 0.46);
        const pose2 = (tt) => {
          for (const e of EATERS) {
            const c = ((tt + e.ph * 4.6) % 4.6) / 4.6, k = c < 0.26 ? 0 : c < 0.43 ? (c - 0.26) / 0.17 : c < 0.6 ? 1 : c < 0.77 ? 1 - (c - 0.6) / 0.17 : 0, kk = k * k * (3 - 2 * k);
            for (const A of e.arms) {
              const Wt = A.sd > 0 ? REST_L : BOWL_L.clone().lerp(MOUTH_L, kk), q2 = ik(A.S, Wt, A.sd);
              e.G.updateMatrix(); RIG.arm(e.i, A.sd, e.G.matrix, A.S, q2.E, q2.W);
              if (A.sd < 0) { e.food.position.copy(q2.W).add(new Vector3(0, 0.0, 0.1)); e.food.visible = c > 0.2 && c < 0.7; }   // EAT_HANDS_503: באצבעות (היד לאורך האמה, 0.1 מעבר לפרק)
            }
          }
          RIG.done();
        };
        pose2(0);
        if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => { if (SG2.visible) pose2(performance.now() / 1000); });
      } catch (e) { console.warn("[azara seating]", e && e.message); }
      ctx2.labels.push({ text: "כהנים יושבים ואוכלים קדשים בעזרה — ״אכילה צורך עבודה היא״ (תוספות יומא כה.)", x: CX, y: F + 5.2, z: CZ, size: 1.3, layer: "azaraSeating" });
      SH.features = SH.features || {};
      SH.features.azaraSeating = { key: "azaraSeating", timed: false, isOn: () => SG2.visible, on: () => { SG2.visible = true; }, off: () => { SG2.visible = false; } };
    }
    // ---------- BIKKURIM_B2 (fix-b2, 22.11.2026 - the user's decision 70: "הבאת ביכורים — הדגמה מהר הבית עד הקרן הדרומית מערבית... דמויות
    // גברים בלבד"): THE BRINGING OF THE FIRST FRUITS. Mishnah Bikkurim 3:4 (50:29): "החליל מכה לפניהם עד שמגיעין להר הבית. הגיעו להר
    // הבית, אפילו אגריפס המלך נוטל הסל על כתפו ונכנס, עד שמגיע לעזרה. הגיע לעזרה ודברו הלוים בשיר, ארוממך ה' כי דליתני"; 3:5 (50:30)
    // "הגוזלות שעל גבי הסלים, היו עולות"; 3:6 (50:31) "עודהו הסל על כתפו, קורא מהגדתי היום... הגיע לארמי אובד אבי, מוריד הסל מעל כתפו
    // ואוחזו בשפתותיו, וכהן מניח ידו תחתיו ומניפו... ומניחו בצד המזבח, והשתחוה ויצא"; the Rambam, Bikkurim 3:12 (336:53): "יש לו רשות
    // לתתם לעבדו וקרובו בכל הדרך עד שמגיע להר הבית. הגיע להר הבית נוטל הסל על כתפו הוא בעצמו... ומניחו בצד המזבח בקרן דרומית מערבית
    // בדרומה של קרן וישתחוה ויצא". The demonstration (the walk engine; daytime): up the ramp before the western gate of Chulda, the flute
    // before them (it stops at the gate); his companion carries his basket up to the mount, and in the gate he takes it on his own shoulder;
    // (unseen) across the mount; through the women's court, up the fifteen steps, by the Nikanor gate into the court - the Levites on the
    // duchan sing; he reads, the basket on his shoulder; round the ramp's foot and up its west side (west of the two tables) to the altar's south-west corner; he lowers it and holds
    // it by its rims, the priest's hand under it, and they wave it; he sets it down south of the corner, bows and goes out. Men only. The
    // way, the pace, the basket and its fruits, the companions - model choices; OX_B2: the ox of 3:3 goes before them (decision 123), and
    // OX_IN_B2: into the court with them, to stand at the place of slaughter (decision 178).
    await tm_yield();   // LOAD_SLICE_R10
    {
      const BK = { run: false, built: false };
      const BG = grp("bikkurimDemo", false);
      BG.userData.noPickTree = true;   // NOPICK_TREE_470: his figures, the ox and the basket are no floor (hAt hides them too)
      const RPb = SH.chuldaRamp || { zf: 364.5, yf: -28, yAt: (z) => -28 * Math.min(1, Math.max(0, (z - 335) / 29.5)) };
      const altDzB = () => { const AP = SH.altarPlace; return AP && AP.dz && typeof AP.dz[AP.current] === "number" ? AP.dz[AP.current] : 12.5; };
      // READING_B2 (the user's decision 125 c: "מתג — תנא קמא (קורא כשהסל על כתפו, ואחר כך מניף) / רבי יהודה (מניף ב׳ארמי אובד אבי׳ וממשיך
      // לקרוא), לפי ביכורים ג, ו"): he reads at the corner; the Tanna Kamma - the whole passage with the basket on his shoulder, then the waving;
      // R. Yehuda - on his shoulder up to "ארמי אובד אבי", then the waving while he reads on to the end, and then he sets it down
      // BIK_CORNER_701 (הסריקה הכללית, 23.12.2026): המקומות אצל הקרן הדרומית־מערבית לפי המזבח והשולחנות שלפנינו - המביא (bx, bz), הנתיב שממערב לשולחנות (lane),
      // הכהן הממתין (px, pz), והסל המונח (kx, kz). במזבח הראשון של רבי יוסי הקרן ארבע אמות מזרחה וצפונה והשולחנות שתיים וארבע, ובכבשים של התוספות השולחנות
      // שתי אמות מערבה, והדרך ליסוד מגיעה אל הקרן ממש. עד כאן המקומות היו קבועים, והכהן והמביא עמדו שם על המוכני או על שולחן השיש
      // BIK_FLOOR_701 (נמצא בסריקה האחרונה, 24.12.2026): לתוספות יום טוב בור הכיור הוא אצל הקרן הזאת, ומכסהו מעץ. הכהן הממתין עמד על המכסה, וכשהמזבח בצפון (רבי יוסי)
      // עמד עליו גם המביא. עכשיו שניהם על אבני הרצפה (ראו BIRD_FLOOR_701 ב־57-chatat.js): הממתין (qx, qz) - בין המכסה למביא; ובמזבח שבצפון המביא מצפון למכסה
      const BKC = () => {
        const c = BKC0(), L = SH.kiyorLayout;
        if (!L || !L.P || !(L.wellR > 0)) return c;
        const X = L.P[0], Z = L.P[1] - altDzB(), R = L.wellR + 0.36, on = (x, z) => Math.hypot(x - X, z - Z) < R;
        if (on(c.bx, c.bz)) { c.bx = Math.min(c.bx, 37.95); c.bz = Math.min(c.bz, Z - Math.sqrt(Math.max(0, R * R - (c.bx - X) * (c.bx - X)))); c.wx = c.bx; c.wz = c.bz - 1.35; }
        if (on(c.px, c.pz)) { c.px = c.qx; c.pz = c.qz; c.wx = c.qx + (c.bx - c.qx) * 0.6; c.wz = c.qz + (c.bz - 1.05 - c.qz) * 0.6; }
        return c;
      };
      const BKC0 = () => { const yo = !!(SH.altarMeasures && SH.altarMeasures.mode === "yose"), tos = !!(SH.ramps && SH.ramps.tosafot);
        return yo ? (tos ? { bx: 40.3, bz: 10.2, lane: 38.6, zs: 16.6, zn: 10.9, px: 42.2, pz: 7.2, qx: 42.0, qz: 7.7, kx: 42.9, kz: 9.1, wx: 41.6, wz: 8.3 } : { bx: 40.3, bz: 11.55, lane: 40.3, zs: 16.6, px: 42.2, pz: 7.2, qx: 42.0, qz: 7.7, kx: 43.6, kz: 9.15, wx: 41.7, wz: 9.0 })
          : tos ? { bx: 37.9, bz: 14.3, lane: 36.95, zs: 20.6, zn: 14.9, px: 38.2, pz: 11.2, qx: 37.0, qz: 12.0, kx: 39.0, kz: 13.1, wx: 37.95, wz: 12.6 } : { bx: 38.3, bz: 15.0 + WZ, lane: 38.3, zs: 16.2, px: 38.2, pz: 11.2, qx: 37.9, qz: 13.0, kx: 40.0, kz: 13.15, wx: 38.0, wz: 14.4 }; };   // (wx, wz - הדרך של הכהן אל ההנפה, בין מקום ההמתנה למביא: בשיטות האחרות עברה דרך המביא עצמו, או על שולחן השיש)
      const WZ = 0.55;   // BIKKURIM_N1: the waving's place, in the altar's frame, moved 0.55 south - off the corner's cover slab (x 38.5-39.5, z 25.3-26.3 in the court's frame), where the priest stood
      // BIKKURIM_N9 (fix-n9, 24.11.2026 - the user's decision: "השור והמביא עולים יחד על הכבש - כבש הבהמות בשער הבכורות, דרום"; and: no climbing the altar's ramp):
      // the way in is by the south side - over the mount, through the soreg's opening opposite the Bechorot gate (x -48, 4 wide), up the animal ramp
      // (30-courts.js animalRamps: the lower run east, the round turn, the upper run west, onto the gate's landing at 13.5), through the gate and its steps into
      // the priests' court, east along the south lane to the altar's south-west corner (west of its ramp: not on it). The ox and the bringer go up the ramp
      // together - the ox on the outer side, a little before him. Until now: by the women's court and Nikanor's gate, and across the foot of the altar's ramp.
      // ezn0 - he appears before the soreg, ezn1 - on the landing, steps1 - in the gate, nik - in the court; from the corner on - the times as before, shifted
const T0 = { gate: 6.4, take: 7.6, ezn0: 9.6, ezn1: 20.6, steps1: 22.0, nik: 23.4, walk0: 24.2, corner: 33.5, read0: 33.7 };
      // BIKKURIM_WAY_420: in the Rambam's reading the way to the beasts' ramp is long (from the soreg's opening at the Delek gate east along the
      // chel to the ramp's foot, and up it, 54 amot): from the ramp on every time is 7 seconds later. (In Tiferet Yisrael's reading - steps
      // straight up to the gate - as it was)
      // MOUNT_SEEN_430 (the user 25.11.2026: "השור נעלם אחרי הכבש וחוזר פתאום"): the way across the mount is walked in sight - from the gate of
      // Chulda north through the royal stoa between its columns (the way of the Shiloach's procession), out onto the mount, and over it to the
      // soreg's opening (in the Rambam's reading at the Delek gate; in Tiferet Yisrael's - before the Bechorot gate, west of the house of
      // study); until now they were hidden at the gate and seen again at the soreg 1.8 seconds later. At 26 amot a second (the pace of their
      // going up the ramp): from the soreg on every time is later by the crossing less those 1.8 seconds. The way - a model choice
      const mountP = () => { const sg = SH.southGates, g = sg && typeof sg.bech === "number" ? sg.bech : -48, ex = sg && typeof sg.dalk === "number" ? sg.dalk : -78;
        const head = [[0, 333.5], [-1, 329], [-1.05, 326], [-1.5, 323], [-3, 319], [-3.85, 314], [-3.85, 300], [-3.85, 290]];
        return SH.chelSteps && SH.chelSteps.mode === "around" ? head.concat([[-4.6, 280], [-7, 268], [6, 230], [20, 180], [24.5, 140], [25.5, 108]].concat(g > 32 ? [[28.5, 101.6]] : [], [[g + 0.8, 101], [g + 0.8, 98]]))   /* SOUTH_SMALL_430: south of the house of study (x 30..50, z 105..119) to the gate east of it */
          : head.concat(ex > 32 ? [[-4.6, 280], [-7, 268], [6, 230], [20, 180], [24.5, 140], [25.5, 108], [28.5, 101.6], [ex - 0.8, 101], [ex - 0.8, 98]] : [[-5, 280], [ex - 0.8, 106], [ex - 0.8, 98]]); };   // DALK_TYT_440: the Delek east, opposite the altar - the TYT way's waypoints round the house of study
      const MOUNT_V = 26;
      const T0R = (() => { const o = Object.assign({}, T0), sh = SH.chelSteps && SH.chelSteps.mode === "around" ? 0 : 7, P = mountP(); let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
        const mt = Math.max(0, Math.round((L / MOUNT_V - (T0.ezn0 - T0.take - 0.2)) * 10) / 10);
        o.ezn0 += mt; for (const k of ["ezn1", "steps1", "nik", "walk0", "corner", "read0"]) o[k] += sh + mt; return o; });
      // BIK_PLUS_487 (the user, 8.12.2026 06:12: "378. להוסיף הכל" - the seven additions of 378): after the bow, the end of Bikkurim 3:8 - the
      // priest takes the poor man's basket with its fruits, or the rich man's fruits out of his kalat, and the kalat goes back to him (the
      // Bartenura: "סלי עניים נתנים לכהנים, וקלתות של עשירים מחזירים להן"); then he goes out (until now at once after the bow). T.dove - the
      // doves taken off his basket in the court (3:5)
      const mkT = (r) => { const T0 = T0R(), C = T0.corner, o = Object.assign({}, T0, r === "rj" ? { wave0: C + 2.4, wave1: C + 7.2, put: C + 9.2 } : { wave0: C + 4.0, wave1: C + 8.8, put: C + 10.0 });
        Object.assign(o, { bw0: o.put + 0.95, bow0: o.put + 2.6, bow1: o.put + 6.5 });   // BIK_BOW_702: אחרי שהניח הוא פוסע אל המקום הפנוי, משתחווה וקם (עד כאן - שנייה וארבע עשיריות של נטייה)
        const E = o.bow1 + 0.2; return Object.assign(o, { epi: E, lift0: E + 1.3, lift1: E + 2.1, ret0: E + 2.4, ret1: E + 3.2, exit0: E + 3.6, end: E + 6.8, dove: o.walk0 + 6.0 }); };
      BK.reading = "tk";
      let T = mkT(BK.reading);
      const lerp2 = (a, b, u) => a + (b - a) * u, clamp2 = (v, a, b) => Math.max(a, Math.min(b, v)), sm2 = (u) => u * u * (3 - 2 * u);
      const plen2 = (P) => { let L = 0; for (let i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return L; };
      const at2 = (P, u) => { const L = plen2(P) * clamp2(u, 0, 1); let acc = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (acc + l >= L || i === P.length - 1) { const f = l > 0 ? clamp2((L - acc) / l, 0, 1) : 0; return [lerp2(a[0], b[0], f), lerp2(a[1], b[1], f), Math.atan2(b[0] - a[0], b[1] - a[1])]; } acc += l; } return [P[0][0], P[0][1], 0]; };
      // the bringer's ways [pts, t0, t1, kind] (kind "ramp" - on the ramp's slope; else the floor, sampled before the walk with the figures hidden)
      // BIKKURIM_N9: the Bechorot gate's x - from 30-courts.js (ctx2.shared.southGates.bech, where the south gates were moved: WATER_GATE_N4), else -48 as it was - and
      // the animal ramp's far end (the turn): found by the deck's height at the lower run (z 78.6) - the ramp's run is 27 amot, or 25 (N4); all the way's points follow them
      const BKW = { gx: -48, xb: -20, found: false, geo() {
        if (this.found) return this;
        const sg = SH.southGates; this.gx = sg && typeof sg.bech === "number" ? sg.bech : -48;
        const Q = SH.__add208QA; let xb = null;
        if (Q) for (let x = this.gx + 33; x >= this.gx + 18; x -= 0.25) { const y = Q.groundAt(x, 78.6, 21, NaN); if (isFinite(y) && y > 4) { xb = x; break; } }
        this.xb = xb == null ? this.gx + 28 : Math.round((xb + 0.25) * 2) / 2 + 0.0;   // (the deck's last point, to a half amah)
        // BIKKURIM_WAY_420: the beasts' ramp as 30-courts.js builds it since RAMPS_N4 - straight, against the flight's outer side, its top at the
        // landing (xTop) and its foot 54 amot west (xFoot); the way in through the soreg's opening at the Delek gate (west of the foot)
        const RG = SH.beastRampGeo; this.rf = RG ? { xT: RG.xTop, xf: RG.xFoot, zi: RG.zIn } : { xT: this.gx - 6, xf: this.gx - 60, zi: 74 };
        this.ex = sg && typeof sg.dalk === "number" ? sg.dalk : -78;
        this.found = true; return this; } };
      // KIYOR_FIT_470 (the laver's new place, by the altar's south-west corner - the user: "לא לשכוח לעדכן את כל ההדגמות!"): his ways on the
      // court's floor go round the laver's base and its machine (55-tamid.js SH.kiyorAvoid - until now along x 38.3 straight through them)
      // BIK_BOW_702 (סריקת ההדגמות, M-057): ״ומניחו בצד המזבח... וישתחוה ויצא״ - ההשתחוויה היא פישוט ידים ורגלים, וצריך לה שלוש אמות ושלושה רבעים של רצפה פנויה לפניו (נמדד: עד קצות אצבעותיו 3.73, וידיו פשוטות 0.92 לכל צד). המקום - סמוך לקרן, ופניו
      // למערב, אל ההיכל; הראשון שפנוי מבין אלה (נמדדו בכל שיטות המזבח, הכבש, הכיור ומעלות האולם): בלי מעלות האולם, השולחנות, המכונה, הסל והכהן. אין מקום - הוא כורע במקומו, בלי
      // להשתטח. [ממזרח למקומו, מדרום לו, כיוון פניו במעלות]
      const BOWC = [[0, 0, -90], [1.05, -0.85, -90], [2, -1, -90], [2, -1.25, -90], [0, 2.2, -90], [0, -2, -90], [1, 2.2, -90], [2.6, 3.75, -45], [1.75, 5.5, -90], [2.2, 5.5, -90]];
      const bowSpot = () => {
        if (!KF || typeof SH.floorY !== "function" || !(SH.priestKit && SH.priestKit.bowDown)) return null;
        const cr = BKC(), dz = altDzB(), x0 = cr.bx, z0 = cr.bz + dz, FY = LV.KOH, memo = new Map();
        const y = (x, z) => { const k = Math.round(x * 8) + "," + Math.round(z * 8); if (memo.has(k)) return memo.get(k); const q = typeof WARP !== "undefined" && WARP.h ? WARP.h(x, z) : [x, z], v = SH.floorY(q[0], FY + 2.4, q[1]) - FY; memo.set(k, v); return v; };
        for (const [ox, oz, yd] of BOWC) {
          const a = yd * Math.PI / 180, fx = Math.sin(a), fz = Math.cos(a), x = x0 + ox, z = z0 + oz; let ok = true;
          for (const [px, pz, r] of [[cr.px, cr.pz + dz, 0.9], [cr.kx, cr.kz + dz, 0.8]]) { const uu = (px - x) * fx + (pz - z) * fz, u = Math.max(0, Math.min(3.75, uu)); if (Math.hypot(px - x - fx * u, pz - z - fz * u) < r + (uu > 2.4 ? 0.42 : 0)) ok = false; }
          for (let f = 0.1; ok && f <= 3.76; f += 0.33) for (const l of f < 2.5 ? [-0.48, 0, 0.48] : [-0.92, -0.45, 0, 0.45, 0.92]) if (!(Math.abs(y(x + fx * f + fz * l, z + fz * f - fx * l)) < 0.13)) { ok = false; break; }
          for (let q = 1; ok && q < 6; q++) { const wx = x0 + ox * q / 6, wz = z0 + oz * q / 6; if (!(Math.abs(y(wx, wz)) < 0.45) || Math.hypot(wx - cr.px, wz - cr.pz - dz) < 0.75 || Math.hypot(wx - cr.kx, wz - cr.kz - dz) < 0.75) ok = false; }   // (והדרך אליו)
          if (ok) return [x, z, a];
        }
        return null;
      };
      let bowOK = false;
      let swMemo = null, swT = null, swK = "";
      const SW = () => {
        const k = altDzB() + "|" + tyt() + "|" + ((SH.kiyorLayout && SH.kiyorLayout.key) || "") + "|" + BKW.geo().gx + "|" + BKC().bx + "," + BKC().bz + "|" + (SH.ulamSteps ? SH.ulamSteps.mode : "") + "|" + BK.wealth + "|" + ((SH.benches && SH.benches.ver) || 0);
        if (swMemo && swT === T && swK === k) return swMemo;
        const W0 = SW0(), AV = typeof SH.kiyorAvoid === "function" ? SH.kiyorAvoid : null;
        swMemo = AV ? W0.map((w) => (w[3] === "floor" && Array.isArray(w[0]) && w[0].length > 1 ? [AV(w[0])].concat(w.slice(1)) : w)) : W0; swT = T; swK = k;
        return swMemo;
      };
      const SW0 = () => { const dz = altDzB(), A = (x, z) => [x, z + dz], { gx: g, xb } = BKW.geo(), cr = BKC(), CN = (cr.zn ? [A(cr.lane, cr.zn)] : []), BW = bowSpot(), KT = [cr.kx - 0.55, cr.kz + dz + 1.05];
        bowOK = !!BW;
        // BIK_LANE_702 (M-055): ההקפה של הכיור (SH.kiyorAvoid) התחילה כבר בנקודה הקודמת, אחת עשרה אמות לפניו, והדרך חצתה באלכסון את שורת האיצטבאות. עכשיו הוא הולך ישר, במעבר שבין השורות, עד סמוך לכיור
        // BIK_GAP_702 (הבדיקה של ״הסל נכנס בגוף״, 29.12.2026): במעבר שבין שתי שורות האיצטבאות הוא ריחף אמה מעל הרצפה, ובכניסה אליו חצה את קצה השורה. נכנסים
        // ויוצאים מחוץ לקצות השורות (GS מדרום, GN מצפון), והולכים על רצפת העזרה (userData.noRow, ב־58-warp.js)
        const RB = SH.benches && SH.benches.on && typeof SH.benches.rects === "function" ? SH.benches.rects().filter((r) => r[1] > 37 && r[0] < 39.6 && r[3] > 45) : [];
        const GS = RB.length ? Math.max(...RB.map((r) => r[3])) + 0.6 : 58.4, GN = RB.length ? Math.min(...RB.map((r) => r[2])) - 0.6 : 1e3;
        const KLb = SH.kiyorLayout, LN = (() => { if (!KLb || !KLb.B || !(KLb.D > 0) || Math.abs(KLb.B[0] - 38.3) > KLb.D / 2 + 1.7) return []; const z = Math.min(KLb.B[1] + KLb.D / 2 + 3.3, GN); return z < 51 && z > cr.zs + dz + 1 ? [[38.3, z]] : []; })();
        return [
          [[[0, RPb.zf + 5], [0, 336]], 0.4, T.gate, "ramp"],
          [[[0, 336], [0, 333.5]], T.gate, T.take, "floor", 0],
          [mountP(), T.take + 0.2, T.ezn0, "mount", Math.PI],   // MOUNT_SEEN_430: across the mount, in sight (until now "hide")
          ...(tyt() ? [[[[g + 0.8, 98], [g + 0.8, 88], [g + 0.8, 83], [g + 1.5, 79.9]], T.ezn0, T.ezn0 + 1.5, "floor", 0]]
          : (() => { const ex = BKW.geo().ex; return [[[[ex - 0.8, 98], [ex - 0.8, 88], [ex - 0.8, 83], [ex - 0.3, 79.9]], T.ezn0, T.ezn0 + 1.5, "floor", 0]]; })()),
          // the ramp - his lane the inner one (z 77.9 on the lower run, 76.3 on the upper), the ox's the outer (79.0, 75.2): 1.1 apart; round the turn (centre xb, z 77.1) at radius 0.8
          tyt() ? [[[g + 1.5, 79.9], [g + 1.3, 77], [g + 1.3, 71.5]], T.ezn0 + 1.5, T.ezn1, "floor", Math.PI]   // STEPS_TYT_420: up the twelve steps
          : (() => { const { ex, rf } = BKW.geo(), { xT, xf, zi } = rf, zl = zi + 0.8;   // RAMP_RAIL_440: was zi + 1.2 - inward with the ox (its lane zi + 1.7)   // BIKKURIM_WAY_420: east along the chel (z 78.6) to the ramp's foot, round onto it, up it to the landing
              return [(ex > xf ? [[ex - 0.3, 79.9], [ex - 1.5, 78.6], [xf - 1.5, 78.6], [xf - 2.9, 78.2], [xf - 3.5, 77.0], [xf - 3.0, 75.8], [xf - 1.8, zl]]   // DALK_TYT_440: west, past the foot, round inside the ox's turn
                : [[ex - 0.3, 79.9], [ex + 1.5, 78.6], [xf - 2.5, 78.6], [xf - 1.2, 78.2], [xf - 0.8, 77.3], [xf - 0.4, zl + 0.6], [xf + 0.6, zl]]).concat([[xT, zl], [xT + 1.5, zi + 0.6], [g + 1.3, 72.6], [g + 1.3, 71.5]]), T.ezn0 + 1.5, T.ezn1, "floor", Math.PI]; })(),
          tyt() ? [[[g + 1.3, 71.5], [g + 1.3, 64], [g + 1.3, 59.2]], T.ezn1, T.nik, "floor", Math.PI]   // and the twenty inside the gate, to the court's floor (z 60)
          : [[[g + 1.3, 71.5], [g + 1.3, 69.5], [g + 1.3, 64]], T.ezn1, T.nik, "floor", Math.PI],
          // the south lane (z 61.5) between the priests' court's south wall and the ulam's south side (its end the Parvah, the washers and the salt - the
          // rooms of the east, z 55-65 from x 49.5), east to x 38, then north along x 38 - west of the ramp and of its two tables - to the corner
          // BACK_FORTH_430 (the user 25.11.2026: "המביא, בתחילת הגעתו לעזרה עושה הלוך וחזור כמה פעמים"): since the Bechorot gate moved east (x 30)
          // the lane's points (made for the gate at x -48: east 8 amot from the gate, then to x 30) took him east to 39.3, back west to 30 and
          // east again - now straight on from the gate toward the corner
          [(tyt() ? [[g + 1.3, 59.2]].concat(g > 40 ? [[39.4, GS + 0.2], [38.3, GS]] : [[38.3, GS]]) : g + 9.3 < 30 ? [[g + 1.3, 64], [g + 9.3, 61.5], [30, 61.5], [38.3, GS]] : g + 3.3 < 38 ? [[g + 1.3, 64], [g + 1.3, 60.6], [38.3, GS]]   /* DOOR_LEAF_441: straight on north past the open leaves (the east one's free edge at g+2.6, z 61), then to the corner - until now across the leaf */  : [[g + 1.3, 64], [g + 0.8, 60.6], [39.4, GS + 0.2], [38.3, GS]])   /* SOUTH_SMALL_430: the gate east of x 38 - straight west, south of the ramp's foot and of the benches' ends (z 58), then into the gap between two rows (x 37.95..38.7) */.concat([[38.3, 52], ...LN, A(cr.lane, cr.zs), ...CN, A(cr.bx, cr.bz)]), T.nik, T.corner,   /* SOUTH_SMALL_430: x 38.3 - the middle of the gap between the rows (37.95..38.7); at 38 his shoulder was in the row */ "floor", 2.62],
          BW ? [[A(cr.bx, cr.bz), [BW[0], BW[1]]], T.bw0, T.bow0 - 0.15, "floor", BW[2]] : [[A(cr.bx, cr.bz), A(cr.bx, cr.bz)], T.bw0, T.bw0 + 0.01, "floor", -Math.PI / 2],   // BIK_BOW_702 (אין מקום להשתטח - הוא פונה במקומו אל ההיכל, וכורע)
          ...(BK.wealth === "rich" ? [[[BW ? [BW[0], BW[1]] : A(cr.bx, cr.bz), KT], T.bow1, T.ret0 - 0.5, "floor", Math.atan2(cr.kx - KT[0], cr.kz + dz - KT[1])]] : []),   // KALAT_702: אל הקלת, לקחתה
          [[BK.wealth === "rich" ? KT : BW ? [BW[0], BW[1]] : A(cr.bx, cr.bz), ...CN, A(cr.lane, cr.zs + 0.8), ...(LN.length ? LN : [A(38.3, 39.5)])].concat(g > 40 ? [[38.3, GS], [40, GS + 0.3], [44, 59.6]] : [[38.3, GS], [34, 61.5]]), T.exit0, T.exit0 + 9, "floor"]   /* BIK_END_702: בהליכה, ולא בריצה (עד כאן - שלושים וחמש אמות בשלוש שניות) */   /* DALK_TYT_440: north of the ox's stand (38.5, 60.3) */   // SOUTH_SMALL_430: out of the rows, toward his gate (east of x 38)
        ]; };
      const hCache = new Map();
      // STEPS_TYT_420 (the user: "את הדגמת הביכורים בשיטת התפאי - שיעלו על המדרגות, מה הבעיה?"): in Tiferet Yisrael's reading of the chel's twelve
      // steps (20-mount.js chelSteps "around") there is no beasts' ramp: the bringer and the ox go straight up the steps round the courts and the
      // twenty inside the gate. The ways, the floor's heights and the ox's tables are made again when the reading changes
      const tyt = () => !!(SH.chelSteps && SH.chelSteps.mode === "around");
      let wayKey = null;
      const wayCheck = () => { const k = (tyt() ? "tyt" : "rambam") + "|" + ((SH.kiyorLayout && SH.kiyorLayout.key) || "") + "|" + ((SH.benches && SH.benches.ver) || 0);   /* BENCH_ONCE_603: והאיצטבאות כפי שהן מצוירות */ if (k !== wayKey) { wayKey = k; hCache.clear(); OXC._p = null; OXC.tab = null; } };   // KIYOR_FIT_470: and the laver's layout
      // OX_K: the ray from 21 amot at most (over every floor of the way: 16 in the priests' court), not from 30 - from 30 the walkers in the
      // Nikanor gate stood on the gate's roof (23.6)
      // BIKKURIM_N1: a flat slab lying on the floor (the cover at the altar's south-west corner: 8 cm, over a black frame of 3 cm) is not a floor to walk on - the
      // priest of the waving stood with his feet half on it and half off, and rose and sank as he crossed it; the walkers' floor is the first surface with more than 12 cm of air under it
      // BIKKURIM_FLOOR_430 (the user 25.11.2026: "שוב הכהן באוויר בהדגמת הביכורים"): the demonstration's own figures are not a floor - the ray is
      // cast with them hidden (the priest's way to the waving was not sampled before the run, and its ray met the bringer's head and the
      // basket: he stood on them, 3.3 and 2 amot up)
      const hAt = (x, z, near) => { const k = Math.round(x * 2) + "," + Math.round(z * 2); let y = hCache.get(k); if (y === undefined) { const was = BG.visible; BG.visible = false; y = groundAt(x, z, Math.min(near, 21), LV.KOH); for (let i = 0; i < 3 && isFinite(y); i++) { const y2 = groundAt(x, z, y - 0.01, NaN); if (isFinite(y2) && y - y2 < 0.12) y = y2; else break; } BG.visible = was;
        // BENCH_ONCE_603 (המדידה של 16.12.2026: המביא עמד שתי אמות מעל הרצפה ליד קצה שורות האיצטבאות, בשניות 85-87): כשהרצפה שנמצאה היא ראש
        // שורת איצטבא, הגובה הוא רצפת העזרה - כל דמות שמעל שורה כבר מורמת אל ראשה (58-warp.js, BENCH_FEET_487), ועם שניהם יצאה הרמה כפולה
        { const B = SH.benches; if (B && B.on && typeof B.rects === "function" && isFinite(y)) { const q = SH.warpP ? SH.warpP([x, y, z]) : [x, y, z]; for (const r of B.rects()) if (q[0] > r[0] - 0.06 && q[0] < r[1] + 0.06 && q[2] > r[2] - 0.06 && q[2] < r[3] + 0.06 && Math.abs(y - r[4]) < 0.08) { y = r[4] - (B.RH || 1); break; } } }
        // WELL_GAP_701 (הסריקה הכללית, 23.12.2026; נמדד: כהן הביכורים, בשובו אל מקומו, שקע לרגע 0.8 אמה): בין מכסה בור הכיור ובין פי הבור
        // יש רווח של שתי מאיות אמה. קרן שירדה בדיוק בו מצאה את פני המים שבבור (0.8 מתחת לרצפה), והמספר נשמר לכל המשבצת (חצי אמה על חצי
        // אמה). בתוך פי הבור, כשהמכסה סגור (ההולך שם הולך על המכסה), הרצפה היא גובה פי הבור
        { const L = SH.kiyorLayout; if (L && L.P && isFinite(y) && Number.isFinite(L.hP) && y < L.hP - 0.3 && y > L.hP - 1.2 && Math.hypot(x - L.P[0], z - L.P[1]) < (L.wellR || 2.2) + 0.1) y = L.hP; }
        hCache.set(k, y); } return y; };
      // OX_IN_B2 (the user's decision 178: "הוא חוזר להקרבה" - the ox goes in with them to the court, a peace offering, and stands at the
      // place of slaughter; the Rambam, Bikkurim 3:12: "וכשם שטעונין תנופה כך טעונין קרבן שלמים"): from the Nikanor gate north-west, north of
      // the altar, to beside the rings (40-altar.js: the label at x 52, z -27); peace offerings are slaughtered anywhere in the court - the spot
      // a model choice
      // SOUTH_SMALL_430: from the gate to where the ox stands - the gate is at x 54 now, east of the ramp's foot: straight on west, south of the
      // foot (55.1), to x 41 (until now from x 30 east along the lane, to x 46 - with the gate at 54 it went east and back); the place - a model choice
      const oxTail = (g, ty) => (g > 40 ? (ty ? [[g - 0.2, 70], [g, 62], [g - 3, 60.2], [g - 8, 60.3], [38.5, 60.3]] : [[g - 0.2, 70], [g, 66], [g - 1.5, 61.5], [g - 7, 60.3], [38.5, 60.3]])   /* DALK_TYT_440: its stand west of the Delek gate's mouth (its piers x 36.8..47.2 from z 61) - until now (41, 61), in it */
        : g > 24 ? (ty ? [[g - 0.2, 70], [g, 62], [g, 61], [g + 1.2, 60.2], [g + 4.5, 60.1], [g + 9, 60.1]] : [[g - 0.2, 70], [g, 66], [g, 61], [g + 1.2, 60.2], [g + 4.5, 60.1], [g + 9, 60.1]])   /* DOOR_LEAF_441: north between the leaves to z 61, then east */   /* GATES_APART_440: the gate at 33 - out of its mouth (its piers to x g+5.2 from z 61) east along z 60.1 to x g+9, between it and the Water Gate's mouth (from 60.8) */
        : (() => { const xe = Math.min(46, Math.max(24, g + 20)); return ty ? [[g - 0.2, 70], [g, 62], [g + 4, 58.5], [g + 14, 57], [(g + 14 + xe) / 2, 57], [xe, 55.5]] : [[g - 0.2, 70], [g, 66], [g + 4, 59.5], [g + 14, 57], [(g + 14 + xe) / 2, 57], [xe, 55.5]]; })());
      const OXW = () => { const g = BKW.geo().gx; return [oxTail(g, false).slice(1), T.nik - 0.6, T.nik + 3.8, "floor"]; };   // (SOUTH_SMALL_430: the floor under the ox's way in the court, sampled before the run)
      const prime = () => { wayCheck(); const was = BG.visible; BG.visible = false; for (const [P, , , kind] of SW().concat([OXW()])) if (kind === "floor") { const L = plen2(P); for (let d = 0; d <= L; d += 0.5) { const q = at2(P, d / Math.max(L, 1e-3)); hAt(q[0], q[1], 30); } } BG.visible = was; };
      // ===== OX_K (fix-k, 23.11.2026 - the user, via the coordinator: "שור עם ראש מורם" - "שילך עם ראש ישר או מעט מושפל"; "קפיצות של השור
      // בעזרה" - "הליכה רציפה במסלול חלק, בלי קפיצה בין פריים לפריים ובלי חדירה לקירות או לאנשים"): THE OX, BUILT AGAIN, AND ITS WAY.
      // Bikkurim 3:3 (50:28): "והשור הולך לפניהם, וקרניו מצופות זהב, ועטרת של זית בראשו". Its body one soft shape (the back's line and the
      // withers, the belly, the flanks), the neck forward and a little down (about ten degrees under the level), the face down toward the
      // muzzle (as an ox carries its head walking), ears, eyes, the dewlap, the tail; the legs of two bones and a hoof, each hoof set on the
      // floor under it (on the steps each on its own step), the body pitched with the steps (the head kept nearer the level); a walk of four
      // beats (hind, fore, hind, fore). ITS WAY: up the ramp before them and in through the gate (as until now); unseen across the mount; from
      // the gate of the women's court one smooth way (its corners rounded) up the twelve steps, across the court, up the fifteen steps,
      // through the Nikanor gate and on to its place by the rings, never stopping on the way - at a pace that never leaps (slower on the steps),
      // always before the people. Until now: balls for a body and a level head, sticks for legs and the hooves apart from them; its height the
      // floor's under its middle (it leapt up each step, and in the Nikanor gate onto the gate's roof), its turn snapping, a hop in each stride.
      // Its measures, form and pace - model choices.
      const spl1 = (tab, x) => {   // a smooth line through [x, y] (Catmull-Rom)
        let i = 0; while (i < tab.length - 2 && x > tab[i + 1][0]) i++;
        const p0 = tab[Math.max(0, i - 1)], p1 = tab[i], p2 = tab[i + 1], p3 = tab[Math.min(tab.length - 1, i + 2)];
        const dd = p2[0] - p1[0], u = clamp2((x - p1[0]) / dd, 0, 1), m1 = (p2[1] - p0[1]) / (p2[0] - p0[0]) * dd, m2 = (p3[1] - p1[1]) / (p3[0] - p1[0]) * dd, u2 = u * u, u3 = u2 * u;
        return (2 * u3 - 3 * u2 + 1) * p1[1] + (u3 - 2 * u2 + u) * m1 + (-2 * u3 + 3 * u2) * p2[1] + (u3 - u2) * m2;
      };
      const seamless = (g) => {   // one normal where the sphere's seam and poles put several vertices on one point
        const p = g.attributes.position, n = g.attributes.normal, m = new Map();
        for (let i = 0; i < p.count; i++) { const k = Math.round(p.getX(i) * 1e4) + "," + Math.round(p.getY(i) * 1e4) + "," + Math.round(p.getZ(i) * 1e4); if (!m.has(k)) m.set(k, []); m.get(k).push(i); }
        for (const L of m.values()) if (L.length > 1) { let x = 0, y = 0, z = 0; for (const i of L) { x += n.getX(i); y += n.getY(i); z += n.getZ(i); } const l = Math.hypot(x, y, z) || 1; for (const i of L) n.setXYZ(i, x / l, y / l, z / l); }
        return g;
      };
      // a soft body from A to B: across it rv (toward `up`) and rw (sideways), each from its A end to its B end; pw < 1 - fuller to its ends
      const blob = (A, B, rv0, rv1, rw0, rw1, up, pw, ws, hs, ease) => {   // (ease > 1: full for longer, narrowing late)
        const g = new SphereGeometry(1, ws || 22, hs || 14), p = g.attributes.position, ax = B.clone().sub(A), len = ax.length(); ax.multiplyScalar(1 / len);
        const w = new Vector3().crossVectors(up, ax).normalize(), v = new Vector3().crossVectors(ax, w).normalize(), P = new Vector3();
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.sqrt(Math.max(0, 1 - y * y)), f = r > 1e-6 ? Math.pow(r, pw) / r : 0, t = (1 - y) / 2;
          const te = ease ? Math.pow(t, ease) : t;
          P.copy(A).addScaledVector(ax, t * len).addScaledVector(w, x * f * (rw0 + (rw1 - rw0) * te)).addScaledVector(v, z * f * (rv0 + (rv1 - rv0) * te));
          p.setXYZ(i, P.x, P.y, P.z);
        }
        g.computeVertexNormals(); return seamless(g);
      };
      const taper = (pts, r0, r1, segs) => {   // a tube along pts narrowing from r0 to r1
        const curve = new CatmullRomCurve3(pts), tube = new TubeGeometry(curve, segs, 1, 8, false), pos = tube.attributes.position;
        for (let i = 0; i < pos.count; i++) { const u = Math.floor(i / 9) / segs, c = curve.getPointAt(Math.min(1, u)), r = r0 + (r1 - r0) * u; pos.setXYZ(i, c.x + (pos.getX(i) - c.x) * r, c.y + (pos.getY(i) - c.y) * r, c.z + (pos.getZ(i) - c.z) * r); }
        tube.computeVertexNormals(); return tube;
      };
      const V3k = (x, y, z) => new Vector3(x, y, z), UPk = V3k(0, 1, 0);
      // the legs: [x (+ his left), the hip's height, z, the upper bone, the lower (to the fetlock), the knee's way (+1 forward: the fore; -1 back:
      // the hind's hock), the step's phase, the upper's radii]
      const OXLEG = [[0.3, 1.74, 1.0, 0.9, 0.8, 1, 0.25, 0.3], [-0.3, 1.74, 1.0, 0.9, 0.8, 1, 0.75, 0.3], [0.3, 1.86, -1.15, 1.0, 0.83, -1, 0.0, 0.38], [-0.3, 1.86, -1.15, 1.0, 0.83, -1, 0.5, 0.38]];
      const OXG = { HOOF: 0.13, STR: 1.1, LIFT: 0.22, DUTY: 0.55, STRIDE: 1.6, FMAX: 2.0, NECK: V3k(0, 2.05, 1.2) };
      const oxBuild = (opt) => {   // PARAH_488: opt { parent, name, red, plain } - the red heifer (57-parah.js): a red hide, plain horns, no wreath
        opt = opt || {};
        const G = new Group(), P = new Group(), HG = new Group(); G.add(P); P.add(HG); (opt.parent || BG).add(G); G.visible = false; G.name = opt.name || "bikkurimOx";
        HG.position.copy(OXG.NECK);
        // OX_LOOK_488 (the user, 8.12.2026 13:46: "השור ממש לא אמיתי"; 14:11: "תתקן גם את מראה השור!"): a hide of short hair - a canvas
        // of fine strokes along the body, lighter and darker, as its map and its bump - in the brown of the land's oxen, the legs below the
        // knee and the muzzle darker; a rise at the withers and the hip bones' points; the nostrils. Until now one flat colour
        const hairTex = (base, dk, lt, seed, ang = 1.45) => {   // ang - כיוון השער
          const cv = document.createElement("canvas"); cv.width = cv.height = 256; const c = cv.getContext("2d");
          c.fillStyle = base; c.fillRect(0, 0, 256, 256); let q = seed; const rn = () => { q = (q * 1664525 + 1013904223) >>> 0; return q / 4294967296; };
          for (let k = 0; k < 5200; k++) {
            const x = rn() * 256, y = rn() * 256, l = 3 + rn() * 6, a = ang + (rn() - 0.5) * 0.5;
            c.strokeStyle = rn() < 0.55 ? dk : lt; c.globalAlpha = 0.18 + rn() * 0.3; c.lineWidth = 0.7 + rn() * 0.9;
            for (const [ox, oy] of [[0, 0], [256, 0], [-256, 0], [0, 256], [0, -256]]) { c.beginPath(); c.moveTo(x + ox, y + oy); c.lineTo(x + ox + Math.cos(a) * l, y + oy + Math.sin(a) * l); c.stroke(); }
          }
          c.globalAlpha = 1; const t = new CanvasTexture(cv); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; return t;
        };
        // BEAST_702 (סעיף 51; יוני, 27.12.2026: ״א״א למה לא?״): השור והפרה - עור אחד חלק ושלם, ובו שרירים, צוואר, פימה, מפרקים ופרסות סדוקות, שנע עם העצמות בהליכה (shared/frag/kine.js:
        // oxLiveGeo, oxRig). עד כאן גוף, צוואר, ארבע ירכיים, ברכיים ושוקיים - כל אחד גוש לעצמו, והתפרים ביניהם נראו. צורת הראש, העיניים, כרית החוטם והקרניים - כמו שהוכרע (COW_REAL_503): מצח רחב
        // ושטוח, לוע קהה ולח, קרני הפרה קצרות. הפרה - כולה אדומה, וגם רגליה (רמב״ם פרה אדומה א, ב)
        const hideT = opt.red ? hairTex("#8e3a1e", "#5e2210", "#b0522c", 7, 0.7) : hairTex("#7a4a2c", "#4e2c18", "#9a6440", 7, 0.7); hideT.repeat.set(3, 3);
        const hide = new MeshStandardMaterial({ color: 0xffffff, map: hideT, bumpMap: hideT, bumpScale: 0.6, roughness: 0.82, vertexColors: true }), dark = new MeshStandardMaterial({ color: opt.red ? 0x6e2814 : 0x2c1c12, roughness: 0.95 });
        const gold = opt.plain ? new MeshStandardMaterial({ color: 0xd8ccb2, roughness: 0.5, vertexColors: true }) : new MeshStandardMaterial({ color: 0xd8b04a, metalness: 0.9, roughness: 0.25 }), olive = new MeshStandardMaterial({ color: 0x5f7a3a, roughness: 0.7 });
        const add = (par, geo, m, at) => { const o = new Mesh(geo, m); if (at) o.position.copy(at); o.castShadow = true; o.userData.noPick = true; par.add(o); return o; };
        const H = (v) => v.clone().sub(OXG.NECK);   // a point of the head's group (its pivot the neck's root)
        const hax = V3k(0, 1.42, 2.42).sub(V3k(0, 2.12, 2.0)).normalize();   // ציר הפנים: 59 מעלות למטה, כמו שהיה
        { const HD = tm_beast.oxLiveHead(opt.red ? { k: 0.5, r: 0.85 } : 1, OXG.NECK), padM = new MeshStandardMaterial({ color: opt.red ? 0x5a2a20 : 0x3a2420, roughness: 0.32 }), holeM = new MeshStandardMaterial({ color: 0x120806, roughness: 0.6 }), eyeM = new MeshStandardMaterial({ color: 0x1a0e08, roughness: 0.14 });
          add(HG, HD.skin, hide); add(HG, HD.pad, padM); add(HG, HD.hole, holeM).castShadow = false; add(HG, HD.eye, eyeM).castShadow = false; add(HG, HD.horn, gold); }
        // the wreath of olive round the head at the horns' roots ("ועטרת של זית בראשו")
        if (!opt.plain) { const C = H(V3k(0, 2.19, 2.06)), q = new Quaternion().setFromUnitVectors(V3k(0, 0, 1), hax), w = V3k(1, 0, 0).applyQuaternion(q), v2 = V3k(0, 1, 0).applyQuaternion(q);
          const wr = add(HG, new TorusGeometry(0.29, 0.03, 8, 32), olive, C); wr.quaternion.copy(q);
          const lg = new SphereGeometry(1, 8, 5).scale(0.03, 0.06, 0.11);
          const lp = []; for (let k = 0; k < 30; k++) { const a = k / 30 * Math.PI * 2, r = 0.3 + 0.018 * (k % 3 - 1), o = new Object3D(); o.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.02 * (k % 2 ? 1 : -1)); o.rotation.set(0, 0, a); o.rotateX(k % 2 ? 0.7 : -0.6); o.rotateY(0.35); o.updateMatrix(); lp.push(lg.clone().applyMatrix4(o.matrix)); }   // BEAST_702: שלושים עלים, בשני טורים, על הראש ולא בתוכו
          const lv = add(HG, mergeGeometries(lp), olive, C); lv.quaternion.copy(q); }
        // the tail
        const TL = new Group(); TL.position.set(0, 2.32, -1.68); P.add(TL);
        { const t = tm_beast.oxTail(); add(TL, t.hide, hide); add(TL, t.tuft, dark); }
        // הרגליים: המפרקים בלבד (הירך, הברך והפרסה); העור שעליהם - חלק מן העור האחד, והוא נע עמם
        const legs = OXLEG.map(([x, hy, z, a, b]) => {
          const mk0 = () => { const o = new Group(); P.add(o); return o; }, L = { x, hy, z, a, b, up: mk0(), kn: mk0(), lo: mk0(), hf: mk0(), hip: V3k(x, hy, z), K: new Vector3(), F: new Vector3(), short: 0, gy: 0, lift: 0, foot: new Vector3() };
          L.up.position.set(x, hy, z); L.kn.position.set(x, hy - a, z); L.lo.position.copy(L.kn.position); L.hf.position.set(x, 0, z); return L;
        });
        { const skin = tm_beast.oxRig(tm_beast.oxLiveGeo(opt.red ? { hoof: [0.62, 0.9, 1.1] } : { leg: [0.52, 0.5, 0.52], hoof: [0.13, 0.17, 0.24] }), hide, { HG, NECK: OXG.NECK, HOOF: OXG.HOOF, legs }); skin.userData.noPick = true; skin.name = "oxSkin"; P.add(skin); }
        return { G, P, HG, TL, legs, visible: false };
      };
      SH.oxBuild = (opt) => oxBuild(Object.assign({ parent: ctx2.root }, opt || {}));   // PARAH_488: the heifer of 57-parah.js; SH.oxLegs (below) stands it
      // PARAH_488: its legs set by hand (oxPose is the bikkurim way's): each upper bone swung by sw[i] (radians, forward +), the lower after it;
      // the hooves where they come down
      // BEAST_702: הרגל האחורית עומדת כטבעה - הקרסול בולט לאחור (13 מעלות); ומוחזר גובה הפרסה הנמוכה, כדי שמי שמעמיד אותה ירים את הגוף עליה (עד כאן שקעו הפרסות תשע מאיות ברצפה)
      SH.oxLegs = (o, sw, bend) => { let low = 9; for (let i = 0; i < 4; i++) { const L = o.legs[i], hd = L.hy > 1.8, a = ((sw && sw[i]) || 0) - (hd ? 0.13 : 0), b2 = a + ((bend && bend[i]) || 0) * (hd ? 1 : -1) + (hd ? 0.25 : 0);
        // LEGS_501 (יוני, 9.12.2026: ״הרגליים של הפרה מנותקות מהפרה, זה קורה בכל ההליכה״): העצם נוטה אל הברך ואל הפרסה שחושבו -
        // סיבוב של a סביב x מטה את (0, -1, 0) אל (0, -cos a, -sin a), ולכן הסיבוב הוא -a. עד עכשיו העצמות נטו לצד אחד, והברכיים
        // והפרסות עמדו בצד השני
        L.up.position.copy(L.hip); L.up.rotation.set(-a, 0, 0); const K = L.hip.clone().add(new Vector3(0, -L.a * Math.cos(a), L.a * Math.sin(a)));
        L.kn.position.copy(K); L.lo.position.copy(K); L.lo.rotation.set(-b2, 0, 0); const F = K.clone().add(new Vector3(0, -L.b * Math.cos(b2), L.b * Math.sin(b2)));
        L.hf.position.set(F.x, F.y - OXG.HOOF, F.z); L.hf.rotation.set(0, 0, 0); low = Math.min(low, L.hf.position.y); } return low; };
      // ---- its way: A - up the ramp before them (straight, x -0.4; two and a half seconds before them), in through the gate, hidden at z 329;
      // C - from then, one smooth way from the women's court's gate to its place, through the middle of the duchan's opening (the Levites
      // stand at its two sides); its pace by the floor. The floor along each way: every amah, and where it changes every fifth of one; each
      // step's edge found to a hundredth (four halvings); between them a straight line (the ramp)
      // BIK_PLUS_487: from just before them at the ramp's foot (RPb.zf; until now from z 357.8 - the old ramp's foot, before the ramp was made
      // longer: far up it, out of sight as they set out), at their pace - at the gate of Chulda when they come to it (T.gate)
      const OXA = (() => { const zf = typeof RPb.zf === "number" ? RPb.zf : 364.5, z0 = zf - 2.5, zh = 329; return { x: -0.4, z0, v: (z0 - zh) / 6.2, zh, zs: zf + 3 }; })();   // OX_STAND_501: אמה אחת יותר במעלה הכבש (היה zf - 1.5) - בפתיחה רגליו האחוריות עמדו על שפת הכבש, ונפלו אל מחוץ לו
      // BIKKURIM_N9: the ox's way C - from the mount, through the soreg's opening (x -48), up the Bechorot gate's animal ramp (30-courts.js: its lower run z 78.6 from x -47 east to the turn
      // at x -20, the upper run z 75.6 back west, up to the landing at 13.5), over the landing and through the gate into the priests' court, east along the south
      // lane (z 57, the bringer's z 61.5) to where it stands - x 24, z 55.5 - south-west of the altar, between the gate and the ramp of the altar. Until now: from the women's court through Nikanor's gate
      // to the rings. t0: the second it appears at the ramp's foot - before the bringer comes to the flight's foot (T.ezn0) so that it is before them on the landing
      const OXC = { t0: 9.2, get pts() {
        if (this._p) return this._p;
        const { gx: g, xb } = BKW.geo(), xe = Math.min(46, Math.max(24, g + 20));   // OX_PLACE_420: x 46 at most - from x 49.5 the court's south-eastern chambers stand (the ox stood in the salt chamber since the gate moved to x 30)
        // MOUNT_SEEN_430: from the gate of Chulda (where way A ends) across the mount in sight, a little east of their way, before them
        const OM = [[OXA.x, OXA.zh], [-0.4, 326], [-0.9, 323], [-2.4, 319], [-3.25, 314], [-3.25, 300], [-3.25, 290]];
        if (tyt()) return (this._p = OM.concat([[-4.0, 280], [-6.4, 268], [6.6, 230], [20.6, 180], [25.1, 140], [26.1, 108]].concat(g > 32 ? [[29.2, 102]] : [], [[g - 0.6, 101]]), [[g - 0.6, 98], [g - 0.6, 88], [g - 0.5, 83], [g - 0.3, 78]], oxTail(g, true)));   // SOUTH_SMALL_430: round the house of study, and the new tail   // STEPS_TYT_420
        { const { ex, rf } = BKW.geo(), { xT, xf, zi } = rf, zo = zi + 1.4;   // OX_LANE_800 (סריקה, E-024): 1.7 עד כאן - גוף השור רחב עכשיו מעט יותר, וצלעו עברה את המעקה   // RAMP_RAIL_440: was zi + 2.3 - the ox's flank (its box from the lane -0.3 to +1.0) ran through the outer rail (z zi+2.88) on the whole ramp; now its box ends 0.16 short of it   // BIKKURIM_WAY_420: the outer lane, before him
          const W = ex > xf;   // DALK_TYT_440: the Delek east of the ramp's foot - west along the chel, past the foot, round and up
          const E = ex > 32;   // GATES_APART_440: the way over the mount by where the opening is (as the bringer's, mountP), the way in the chel by the ramp's foot (W)
          // OX_SOREG_501 (יוני, 9.12.2026: ״השור חותך את הסורג״, ״הוא עובר את הגדר״): בפתח הסורג השור הולך באמצע הפתח (היה 1.4 אמה ממערב
          // לאמצעו - צלעו בעמוד שבשפת הפתח), ופונה רק כשאחוריו בתוך החיל, ובחיל בנתיב z 78.65 (היה 79.3 - חצי אמה מן הסורג, ועמודיו בולטים ממנו 0.28)
          return (this._p = OM.concat(E ? [[-4.0, 280], [-6.4, 268], [6.6, 230], [20.6, 180], [25.1, 140], [26.1, 108], [29.2, 102], [ex - 0.2, 101]] : [[-4.4, 280], [ex - 0.2, 106]], [[ex - 0.2, 98], [ex - 0.2, 88], [ex - 0.2, 83], [ex - 0.3, 79.4]],
            W ? [[ex - 1.6, 78.7], [ex - 3.5, 78.65], [xf - 1.5, 78.65], [xf - 2.9, 78.4], [xf - 3.9, 77.6], [xf - 3.6, 76.7], [xf - 2, zo]] : [[ex + 1.6, 78.7], [ex + 3.5, 78.65], [xf - 3, 78.65], [xf - 1.6, 78.3], [xf - 0.9, 77.8], [xf - 0.2, zo + 0.3], [xf + 1.5, zo]],
            [[xT, zo], [xT + 2, zo - 0.7], [g - 1.5, 73.5]], oxTail(g, false))); }   // SOUTH_SMALL_430: the new tail
        return (this._p = [[g - 0.6, 98], [g - 0.6, 88], [g - 0.5, 83], [g + 0.2, 80.6], [g + 3, 79.1], [g + 8, 79], [xb - 10, 79], [xb - 3, 78.9], [xb, 79], [xb + 1.3, 78.4], [xb + 1.9, 77.1], [xb + 1.3, 75.8], [xb, 75.2], [xb - 10, 75.2], [g + 5, 75.2], [g + 1.4, 74.6], [g + 0.4, 73], [g - 0.2, 70], [g, 66], [g + 4, 59.5], [g + 14, 57], [(g + 14 + xe) / 2, 57], [xe, 55.5]]);
      } };
      // OX_WARP_488 (the user, 8.12.2026 13:40 - two pictures: "למה הוא קופץ מעל השער?"; 13:46: "הוא קופץ ומדלג על כל השערים"): the floor under
      // the ox where its point is SHOWN (58-warp.js floorYH), as the people's since WARP_FLOOR_487 - it was asked at the house's numbers, and
      // since the courts' walls moved out (WARP_487) it walked in the air beside the beasts' ramp (the floor there 10, the ramp's 4.25) and
      // leapt where its old floor met the shown one
      const oxGround = (x, z) => { const y = fnc2(SH.floorYH) ? SH.floorYH(x, 20.5, z) : fnc2(SH.floorY) ? SH.floorY(x, 20.5, z) : -Infinity; return isFinite(y) ? y : hAt(x, z, 21); };
      const oxProf = (Pf, L) => {
        const N = Math.ceil(L), H1 = [], K2 = [];
        for (let i = 0; i <= N; i++) { const [x, z] = Pf(Math.min(L, i)); H1.push(oxGround(x, z)); }
        for (let i = 0; i < N; i++) {
          const a = i, b2 = Math.min(L, i + 1);
          K2.push([a, H1[i]]);
          if (Math.abs(H1[i + 1] - H1[i]) < 0.03) continue;
          let sP = a, hP = H1[i];
          for (let j = 1; j <= 5; j++) {
            const s0 = Math.min(b2, a + j * 0.2), [x, z] = Pf(s0), h = j === 5 ? H1[i + 1] : oxGround(x, z);
            if (Math.abs(h - hP) > 0.3) { let lo = sP, hi = s0; for (let k = 0; k < 4; k++) { const m = (lo + hi) / 2, [mx, mz] = Pf(m), hm = oxGround(mx, mz); if (Math.abs(hm - hP) < Math.abs(hm - h)) lo = m; else hi = m; } const e = (lo + hi) / 2; K2.push([e - 1e-4, hP], [e + 1e-4, h]); }
            else if (j < 5) K2.push([s0, h]);
            sP = s0; hP = h;
          }
        }
        K2.push([L, H1[N]]);
        const hAtS = (s0) => { if (s0 <= K2[0][0]) return K2[0][1]; if (s0 >= K2[K2.length - 1][0]) return K2[K2.length - 1][1]; let a = 0, b2 = K2.length - 1; while (b2 - a > 1) { const m = (a + b2) >> 1; if (K2[m][0] <= s0) a = m; else b2 = m; } const [s1, h1] = K2[a], [s2, h2] = K2[b2]; return h1 + (h2 - h1) * (s0 - s1) / Math.max(1e-9, s2 - s1); };
        const ds = 0.05, n = Math.ceil(L / ds), cum = new Float64Array(n + 1);
        for (let i = 1; i <= n; i++) cum[i] = cum[i - 1] + hAtS((i - 0.5) * ds) * ds;
        const C = (s0) => { if (s0 <= 0) return hAtS(0) * s0; if (s0 >= n * ds) return cum[n] + hAtS(L) * (s0 - n * ds); const i = Math.floor(s0 / ds), f = s0 / ds - i; return cum[i] + (cum[i + 1] - cum[i]) * f; };
        const edges = []; for (let i = 1; i < K2.length; i++) if (K2[i][0] - K2[i - 1][0] < 3e-4 && Math.abs(K2[i][1] - K2[i - 1][1]) > 0.2) edges.push((K2[i][0] + K2[i - 1][0]) / 2);
        // a hoof is not set within 0.12 of a step's edge: the shift that keeps it off (to the side it is on)
        const off = (s0) => { for (const e of edges) { const d = s0 - e; if (Math.abs(d) < 0.12) return (d >= 0 ? 0.12 : -0.12) - d; } return 0; };
        return { hAtS, gS: (s0) => (C(s0 + 0.7) - C(s0 - 0.7)) / 1.4, knots: K2, edges, off };
      };
      const oxTables = () => {
        if (OXC.tab) return OXC.tab;
        const was = BG.visible; BG.visible = false;
        // A: s from z 366 along -z
        const LA = OXA.zs - OXA.zh + 3, PA = oxProf((s0) => [OXA.x, OXA.zs - s0], LA);
        // C: the smooth way
        const curve = new CatmullRomCurve3(OXC.pts.map(([x, z]) => new Vector3(x, 0, z)), false, "centripetal"), L = curve.getLength(), ds = 0.1, n = Math.ceil(L / ds);
        const X = new Float64Array(n + 1), Z = new Float64Array(n + 1);
        curve.getSpacedPoints(n).forEach((q, i) => { X[i] = q.x; Z[i] = q.z; });
        const PtC = (s0) => { const f = clamp2(s0 / ds, 0, n), i = Math.min(n - 1, Math.floor(f)), u = f - i; return [X[i] + (X[i + 1] - X[i]) * u, Z[i] + (Z[i + 1] - Z[i]) * u]; };
        const PC = oxProf(PtC, L);
        BG.visible = was;
        // OX_WITH_702 (שני דיווחים, 23.12 ו־27.12.2026: ״לאורך כל הדרך השור ׳בורח׳ למביאים את הביכורים... למשל בכניסה להר, שכולם מחכים והשור נכנס בריצה
        // להר הבית״): נמדד - השור הלך לפי לוח זמנים משלו, ומרחקו מן המביא השתנה מאמה וחצי עד 35 אמות; כשהמביא קיבל את הסל בשער, השור רץ 28 אמות
        // לתוך הר הבית. עכשיו הוא הולך עמו: בכל רגע מקומו נגזר ממקום המביא - כשש אמות לפניו לאורך הדרך (״והשור הולך לפניהם״, ביכורים ג, ג). המביא עומד -
        // והשור עומד; המביא ממהר - והוא ממהר עמו. רק בעזרה, אחרי השער, הוא ממשיך לבדו אל מקום עמידתו. המרחק - בחירת מודל
        // S - הדרך כולה באמות (הכבש, ואחריו הדרך החלקה) לכל רגע, בצעדים של שישים לשנייה
        const LA0 = OXA.z0 - OXA.zh, FPS = 60, nT = Math.ceil((T.nik + 30) * FPS), S = new Float64Array(nT + 1), LEAD = 6;
        {
          const W = SW(), man = (tm) => { let c = W[0]; for (const w of W) if (tm >= w[1] - 0.01) c = w; return at2(c[0], clamp2((Math.min(tm, c[2]) - c[1]) / Math.max(1e-3, c[2] - c[1]), 0, 1)); };
          let ip = 0, best = 0, tc = -1;
          for (let k = 0; k <= nT; k++) {
            const t = k / FPS, q = tc < 0 ? man(t) : null; let P2;
            if (tc >= 0) P2 = best + 6 / FPS;   // (בעזרה: לבדו, אל מקומו)
            else {
              if (q[1] > OXA.zh) P2 = OXA.z0 - q[1];
              else {   // המקום הקרוב ביותר אל המביא לאורך דרכו של השור, קדימה בלבד
                let b = 1e9, bi = ip; for (let i = ip; i <= Math.min(n, ip + Math.ceil(14 / ds)); i++) { const d = (X[i] - q[0]) * (X[i] - q[0]) + (Z[i] - q[1]) * (Z[i] - q[1]); if (d < b) { b = d; bi = i; } }
                ip = bi; P2 = LA0 + bi * ds;
              }
              P2 += 7.5 + (LEAD - 7.5) * sm2(clamp2((t - 0.4) / 3, 0, 1));
              if (t > T.ezn1 && q[1] < 65.5) tc = t;
            }
            best = Math.max(best, Math.min(P2, LA0 + L)); S[k] = best;
          }
          // מוחלק: פעמיים ממוצע של 0.28 שנייה לכל צד - בלי זינוק ובלי עצירה בבת אחת
          for (let p = 0; p < 2; p++) { const w = Math.round(0.28 * FPS), A = Float64Array.from(S); let sum = 0, c = 0; for (let j = 0; j <= Math.min(nT, w); j++) { sum += A[j]; c++; }
            for (let k = 0; k <= nT; k++) { S[k] = sum / c; if (k + w + 1 <= nT) { sum += A[k + w + 1]; c++; } if (k - w >= 0) { sum -= A[k - w]; c--; } } }
          const S0 = S[0]; for (let k = 0; k <= nT && k < 1.2 * FPS; k++) S[k] -= S0 * (1 - k / (1.2 * FPS));
          for (let k = 1; k <= nT; k++) if (S[k] < S[k - 1]) S[k] = S[k - 1];
        }
        const sAt = (t) => { const f = clamp2(t * FPS, 0, nT - 1e-6), k = Math.floor(f); return S[k] + (S[k + 1] - S[k]) * (f - k); };
        const vAt = (t) => (t <= 0 || t >= nT / FPS - 0.05 ? 0 : (sAt(t + 0.03) - sAt(t - 0.03)) / 0.06);
        // the step's phase through the whole demonstration (dφ/dt - the pace over the stride, at most FMAX) and its breadth (eased)
        const PH = [], AMP = [], STRd = [], dt = 1 / 120;
        let ph = 0, amp = 1;   // (it is walking already at the start)
        // (the step's breadth: so that a hoof on the floor stays where it came down - the pace times the time on the floor - at most 0.9 on
        // the flat and 0.6 on steps of 45 degrees; on a slope shorter and quicker steps - up to 4 a second on the steps)
        const slAt = (t) => { const q = sAt(t), P2 = q < LA0 ? PA : PC, s0 = q < LA0 ? OXA.zs - OXA.z0 + q : q - LA0; return Math.abs(Math.sin(Math.atan2(P2.gS(s0 + 1.0) - P2.gS(s0 - 1.15), 2.15))) / 0.7071; };
        for (let t = 0; t <= 80; t += dt) { const v = vAt(t), sl = Math.min(1, slAt(t)), f = Math.min(v / OXG.STRIDE, OXG.FMAX + 2 * sl); PH.push(ph); AMP.push(amp); STRd.push(amp * clamp2(f > 1e-3 ? v * OXG.DUTY / f : OXG.STR, 0, 0.9 - 0.3 * sl)); ph += f * dt; amp += clamp2(clamp2(v / 1.2, 0, 1) - amp, -dt / 0.6, dt / 0.6); }
        return (OXC.tab = { curve, L, n, ds, X, Z, LA0, sAt, PA, PC, PH, AMP, STRd, vAt });
      };
      const fnc2 = (f) => typeof f === "function";
      const _ox = { q: new Quaternion(), q2: new Quaternion(), v: new Vector3(), v2: new Vector3(), t3: new Vector3(), m: new Matrix4(), Y: new Vector3(0, 1, 0), D: new Vector3(0, -1, 0) };
      // the ox's state at t: its way (A, C or hidden), how far along it (s), how fast; each way's point and heading at s
      const oxWay = (tb, w) => w === "A" ? { P: tb.PA, pt: (s0) => [OXA.x, OXA.zs - s0], yaw: () => Math.PI }
        : { P: tb.PC, pt: (s0) => { const f = s0 / tb.ds, i = Math.max(0, Math.min(tb.n - 1, Math.floor(f))), u = f - i; return [tb.X[i] + (tb.X[i + 1] - tb.X[i]) * u, tb.Z[i] + (tb.Z[i + 1] - tb.Z[i]) * u]; },   // (beyond its ends - straight on)
          yaw: (s0) => { const a = Math.max(0, Math.min(tb.n - 8, Math.round(s0 / tb.ds) - 4)); return Math.atan2(tb.X[a + 8] - tb.X[a], tb.Z[a + 8] - tb.Z[a]); } };
      const oxS = (t) => {
        const tb = oxTables();
        const q = tb.sAt(Math.max(0, t)), v = tb.vAt(t);   // OX_WITH_702
        return q < tb.LA0 ? { w: "A", s: OXA.zs - OXA.z0 + q, v } : { w: "C", s: Math.min(tb.L, q - tb.LA0), v };
      };
      const phInv = (tb, val) => { const P = tb.PH; let a = 0, b2 = P.length - 1; if (val <= P[0]) return 0; if (val >= P[b2]) return b2 / 120; while (b2 - a > 1) { const m = (a + b2) >> 1; if (P[m] < val) a = m; else b2 = m; } return (a + clamp2((val - P[a]) / Math.max(1e-9, P[b2] - P[a]), 0, 1)) / 120; };
      const oxPose = (o, t) => {
        const tb = oxTables(), S2 = oxS(t);
        o.G.visible = !!S2.w && t < T.end + 5; o.visible = o.G.visible;
        if (!o.G.visible) return;
        // OX_WARP_488: drawn where its point is SHOWN (WARP.h) - the ox is not one of the warp's units (it stood at the house's numbers,
        // beside the moved ramp); its floor is the shown one too (oxGround)
        const W2 = oxWay(tb, S2.w), Pr = W2.P, ptS = (s0) => { const q = W2.pt(s0); return typeof WARP !== "undefined" && WARP.h ? WARP.h(q[0], q[1]) : q; }, [cx, cz] = ptS(S2.s), yaw = W2.yaw(S2.s);
        // OX_STAND_501 (יוני: ״בפתיחת הבאת הביכורים השור עומד על הכבש מקופל, ורגליו האחוריות באוויר״): בפתיחה (t < 0) השור עומד במקומו -
        // רגליו ישרות, כל פרסה תחת הירך שלה ועל הרצפה. עד עכשיו עמד כל הפתיחה קפוא באמצע צעד
        const stand = t < 0, ti = Math.min(tb.PH.length - 1, Math.max(0, Math.floor(t * 120))), ph = stand ? 0 : tb.PH[ti] || 0, k = stand ? 0 : tb.AMP[ti] || 0;
        // the body: on the floor averaged under its fore and hind hooves, pitched with it, and as much lower as the slope asks (its legs stay
        // upright: on a slope the hips stand higher over the floor by 1/cos - so the body comes down by that, and by half the step's rise and
        // a little for the steps' noses, so the hind hoof reaches back down the slope); each hoof's place under its hip
        const gF = Pr.gS(S2.s + 1.0), gH = Pr.gS(S2.s - 1.15), th = Math.atan2(gF - gH, 2.15), cT = Math.cos(th), sT = Math.sin(th), A0 = stand ? 0 : tb.STRd[Math.min(tb.STRd.length - 1, Math.max(0, Math.floor(t * 120)))] || 0;
        const sl3 = (d2) => Math.atan(Math.abs(Pr.gS(S2.s + d2 + 0.3) - Pr.gS(S2.s + d2 - 0.3)) / 0.6), thd = Math.max(Math.abs(th), Math.min(0.75, Math.max(sl3(-1.15), sl3(1.0))) * Math.min(1, Math.abs(th) / 0.35)), cD = Math.cos(thd), sD = Math.sin(thd);   // OX_LOOK_488: the hooves' own slope only as the body pitches - on the flat before a flight it crouched by an amah
        // SOUTH_SMALL_430: a step's face (the court gates' steps, an amah high) read as a slope of 59 degrees and sank the body by an amah and more - its rump
        // and its tail under the floor at the Bechorot gate's threshold; no more than a stair's 43 here
        let yC = (gF * 1.15 + gH * 1.0) / 2.15 - 1.8 * (1 / cD - 1) - 0.5 * A0 * sD / cD - 0.25 * sD / 0.7071;
        yC += (1 - k) * 0.075;   // (standing, its legs almost straight)
        // but never so low that its belly, chest or rump comes within a tenth of an amah of the floor under it (the steps' foot and top)
        for (const [by, bz] of [[1.25, -0.8], [1.2, 0], [1.18, 0.8], [1.3, 1.3], [1.95, -1.75], [1.6, -1.5], [1.2, -1.95], [0.95, -2.0]]) {   // SOUTH_SMALL_430: and the thighs' backs and the tail's end - pitched up a step (the gates' steps) they went under the floor
          const yy = yC + by * cT + bz * sT, aa = S2.s + bz * cT - by * sT; let fl2 = -1e9; for (let q = -0.2; q <= 0.2; q += 0.1) fl2 = Math.max(fl2, Pr.hAtS(aa + q));
          if (yy < fl2 + 0.1) yC += fl2 + 0.1 - yy;
        }
        o.G.position.set(cx, yC, cz); o.G.rotation.set(0, yaw, 0); o.P.rotation.x = -th; o.HG.rotation.x = th - Math.max(0.85 * th, 0.55 * Math.atan2(Pr.gS(S2.s + 3.0) - Pr.gS(S2.s + 0.5), 2.5), 0);   // (the head level on the flat; on a slope raised with the body, all but a little - the body comes down to the slope, and the muzzle must be clear of the steps before it; before a slope raised by half of it)
        o.TL.rotation.z = 0.12 * Math.sin(t * 2.3); o.TL.rotation.x = 0.1 * k;
        o.G.updateMatrixWorld(true);
        // and higher yet if its muzzle would come within a quarter amah of the floor before it (the steps' foot)
        for (let it = 0; it < 16; it++) {
          const mz = o.HG.localToWorld(_ox.v.set(0, 1.41 - 2.05 - 0.16, 2.45 - 1.2)), dz2 = (mz.x - cx) * Math.sin(yaw) + (mz.z - cz) * Math.cos(yaw);
          let fl2 = -1e9; for (let q = -0.3; q <= 0.45; q += 0.15) fl2 = Math.max(fl2, Pr.hAtS(S2.s + dz2 + q));
          if (mz.y >= fl2 + 0.22) break;
          o.HG.rotation.x -= 0.05; o.HG.updateMatrixWorld(true);
        }
        const qInv = _ox.q.copy(o.P.getWorldQuaternion(_ox.q2)).invert();
        // a hoof's place along the way at a time in its own step (the step's breadth there), kept off the steps' edges: on the floor where it
        // came down (its height the floor's there); in the air from where it rose to where it comes down, over the edge between them
        const At = (tt) => tb.STRd[Math.min(tb.STRd.length - 1, Math.max(0, Math.floor(tt * 120)))] || 0;
        const dlOf = (u0) => u0 < OXG.DUTY ? 0.5 - u0 / OXG.DUTY : -0.5 + sm2((u0 - OXG.DUTY) / (1 - OXG.DUTY));
        const at3 = (L, ph3, end) => { const tl = phInv(tb, ph3), S3 = oxS(tl); if (S3.w !== S2.w) return null; const th3 = Math.atan2(Pr.gS(S3.s + 1.0) - Pr.gS(S3.s - 1.15), 2.15), raw = S3.s + L.z * Math.cos(th3) - L.hy * Math.sin(th3) + (end ? -0.5 : 0.5) * At(tl); return { raw, at: raw + Pr.off(raw) }; };
        // LEGS_501: רגל עומדת שאינה מגיעה אל הרצפה (בראש מדרגות, כשהרצפה יורדת) - הגוף יורד כדי חסרונה, עד שליש אמה, והרגליים
        // מחושבות שוב; עד עכשיו הפרסה נשארה עד חצי אמה באוויר
        const legsPass = () => {
        OXLEG.forEach((LG, i) => {
            const L = o.legs[i], Ph = ph + LG[6], c = Math.floor(Ph), u0 = Ph - c, Lz = L.z * cT - L.hy * sT, raw = S2.s + Lz + dlOf(u0) * A0, own = { raw, at: raw + Pr.off(raw) };
            const l0 = at3(L, c - LG[6], false) || own;
            let sh, gy, lift = 0;
            if (stand || u0 < OXG.DUTY) { sh = raw + (l0.at - l0.raw); for (const e of Pr.edges) if (Math.abs(e - l0.at) < 2) { const sd = l0.at >= e ? 1 : -1; if (sd * (sh - e) < 0.12) sh = e + sd * 0.12; } gy = Pr.hAtS(sh); }   // (it does not slide over a step's edge)
            else {
              const u = (u0 - OXG.DUTY) / (1 - OXG.DUTY), e = sm2(u), k0 = at3(L, c + OXG.DUTY - LG[6], true) || own, l1 = at3(L, c + 1 - LG[6], false) || own;
              sh = raw + (l0.at - l0.raw) * (1 - e) + (l1.at - l1.raw) * e;
              const a0 = k0.raw + (l0.at - l0.raw), h0 = Pr.hAtS(a0), h1 = Pr.hAtS(l1.at), dh = h1 - h0, stp = Pr.edges.some((e) => (e - a0) * (e - l1.at) < 0);
              // over a step's edge: up early or down late, lifted the more; on the flat or a smooth slope: along it
              gy = stp ? h0 + dh * (dh > 0 ? sm2(Math.min(1, u * 1.7)) : sm2(Math.max(0, (u - 0.4) / 0.6))) : Pr.hAtS(sh);
              lift = (OXG.LIFT * Math.min(1, A0 / 0.8) + (stp ? 0.25 * Math.abs(dh) : 0)) * Math.sin(Math.PI * u) * (stp ? 1 : Math.min(1, A0 / 0.3));
            }
            let [px, pz] = ptS(sh), yw = W2.yaw(sh), wx = px + Math.cos(yw) * L.x, wz = pz - Math.sin(yw) * L.x;
            // where the leg cannot reach (the step's end on a change of slope), the hoof is drawn in toward under the hip along the floor
            const reach = (x, y, z) => o.P.worldToLocal(_ox.v.set(x, y + OXG.HOOF, z)).distanceTo(L.hip) <= L.a + L.b - 0.002;
            if (!reach(wx, gy + lift, wz)) {
              const s1 = S2.s + Lz; let lo = 0, hi = 1;
              for (let it = 0; it < 7; it++) { const m = (lo + hi) / 2, s3 = sh + (s1 - sh) * m, [qx, qz] = ptS(s3), y3 = Pr.hAtS(s3 + Pr.off(s3)); if (reach(qx + Math.cos(yw) * L.x, y3 + lift, qz - Math.sin(yw) * L.x)) hi = m; else lo = m; }
              sh = sh + (s1 - sh) * hi; sh += Pr.off(sh); [px, pz] = ptS(sh); wx = px + Math.cos(yw) * L.x; wz = pz - Math.sin(yw) * L.x; if (lift < 0.01 || !Pr.edges.length) gy = Pr.hAtS(sh);
            }
            L.gy = gy; L.lift = lift; L.foot.set(wx, gy + lift, wz); L.sh = sh;
            // two bones from the hip to the fetlock over the hoof, the knee forward (the fore) or back (the hind's hock)
            const T3 = _ox.t3.copy(o.P.worldToLocal(_ox.v.set(wx, gy + lift + OXG.HOOF, wz))), d3 = _ox.v2.subVectors(T3, L.hip), D0 = d3.length() || 1e-6;
            d3.multiplyScalar(1 / D0);
            const Dc = Math.min(D0, L.a + L.b - 1e-4), ca = clamp2((L.a * L.a + Dc * Dc - L.b * L.b) / (2 * L.a * Dc), -1, 1), pole = new Vector3(0, 0.5, LG[5]).addScaledVector(d3, -(0.5 * d3.y + LG[5] * d3.z)).normalize();   // (bent much, the knee comes up - not down onto the step)
            L.K.copy(L.hip).addScaledVector(d3, L.a * ca).addScaledVector(pole, L.a * Math.sqrt(Math.max(0, 1 - ca * ca)));
            L.F.copy(L.hip).addScaledVector(d3, Dc); L.short = D0 - Dc;
            L.up.position.copy(L.hip); L.up.quaternion.setFromUnitVectors(_ox.D, _ox.v.subVectors(L.K, L.hip).normalize());
            L.kn.position.copy(L.K);
            L.lo.position.copy(L.K); L.lo.quaternion.setFromUnitVectors(_ox.D, _ox.v.subVectors(L.F, L.K).normalize());
            L.hf.quaternion.copy(qInv).multiply(_ox.q2.setFromAxisAngle(_ox.Y, yw));
            // LEGS_501 (יוני: ״רגליים מנותקות זה גם בהדגמה של הביכורים״): פרסה שהרגל אינה מגיעה אליה - בקצה הרגל, ולא במקום שאליו כוונה.
            // עד עכשיו העצם נעצר באורכו, והפרסה צוירה במקומה שעל הרצפה - מנותקת מן הרגל
            L.hf.position.copy(o.P.worldToLocal(_ox.v.set(wx, gy + lift, wz))).sub(T3).add(L.F);
          });
          let ms = 0; for (const L of o.legs) if (L.lift < 0.01) ms = Math.max(ms, L.short || 0);
          return ms;
        };
        const msh = legsPass();
        if (msh > 0.03) { o.G.position.y -= Math.min(msh, 0.35); o.G.updateMatrixWorld(true); legsPass(); }
      };
      // OX_K end
      // ===== HANDS_K (fix-k, 23.11.2026 - the user via the coordinator: "ידי הכהן מתחת ידי הבעלים, ושניהם מתחת לסל"; Bikkurim 3:6, 50:31:
      // "מוריד הסל מעל כתפו ואוחזו בשפתותיו, וכהן מניח ידו תחתיו ומניפו"; Menachot 61b, 131:2146: "כהן מניח ידו תחת ידי בעלים ומניף"):
      // THE WAVING WITH REAL HANDS. The bringer and the priest are the kit's figures (SH.priestKit: the robe, the face, hand.js's hands),
      // their arms solved every frame (shoulder, elbow, wrist - two bones) to where the hands must be: the bringer's palms up under the
      // basket's rim on its two sides (the rim a rolled lip), the priest's palms up under the bringer's hands, touching them; the basket,
      // his hands and the priest's move together, as one. Found once (kHold), from the hands' own vertices: the basket's height on his palms
      // and the priest's hands' height under his - no gap and nothing in another. Until now the basket was moved before a figure whose hands
      // stood fixed before its chest, the priest a step away. How far apart they stand and the hands' slant - model choices.
      const KK = SH.priestKit;
      const KF = KK && KK.handWr ? (() => {
        const FS = KK.FS, sc = (q, s) => q.scale(s, s, s), W1 = (q) => KK.white(q);
        return { FS, up: KK.UP * FS, fo: KK.FORE * FS, sx: KK.SH_X * FS, sy: KK.SH_Y * FS,
          upG: sc(KK.sleeveUp(KK.UP).clone(), FS),
          foG: sc(KK.sleeveFo(KK.FORE).clone(), FS),
          footG: { 1: sc(KK.footGeo(1).translate(-0.1, 0, 0), FS), "-1": sc(KK.footGeo(-1).translate(0.1, 0, 0), FS) },
          neckG: KK.at(new CylinderGeometry(0.066, 0.072, 0.09, 12), 0, 1.925, 0),
          // the Israelite's kippah (as tm_people's, in more faces)
          kipG: W1(KK.at(KK.rot(KK.sph(KK.HR[0] * 1.09, KK.HR[1] * 1.09, KK.HR[2] * 1.09, 28, 7, 0, Math.PI * 2, 0, 0.99), -0.14), 0, KK.HEAD_Y + 0.002, -0.004)),
          kipB: W1(KK.at(KK.rot(KK.sph(KK.HR[0] * 1.09, KK.HR[1] * 1.09, KK.HR[2] * 1.09, 28, 7, 0, Math.PI * 2, 0, 0.9), -0.55), 0, KK.HEAD_Y + 0.002, -0.006)),   // TEF_YAD_701: כיפה מעט לאחור, שהתפילין של ראש ייראו לפניה
          kipM: new MeshStandardMaterial({ color: 0x1c1c22, roughness: 0.9 }) };
      })() : null;
      const DOWNk = new Vector3(0, -1, 0);
      // an arm of the kit (the sleeve to the elbow, the forearm, the hand at the wrist) in the figure's frame `lean`; armTo puts its wrist at
      // W with the hand turned by q (both in that frame; q null - the hand along the forearm, as it hangs), the elbow toward `pole`
      const kArm = (lean, sd, m) => {
        const up = new Mesh(KF.upG, m), fo = new Mesh(KF.foG, m), hd = new Mesh(KK.handWr(sd, "rest"), KK.mHand);
        for (const o of [up, fo, hd]) { o.castShadow = true; o.userData.noPick = true; lean.add(o); }
        const S0 = new Vector3(sd * KF.sx, KF.sy, 0); up.position.copy(S0);
        return { sd, S0, up, fo, hd, pose: "rest", E: new Vector3(), W: new Vector3(), short: 0 };
      };
      const _ka = new Vector3(), _kn = new Vector3(), _kw = new Vector3();
      const armTo = (A, W, q, pose, pole) => {
        if (pose && A.pose !== pose) { A.hd.geometry = KK.handWr(A.sd, pose); A.pose = pose; if (KK.tefHand) KK.tefHand(A.hd, pose); }   // TEF_YAD_701
        const a = KF.up, b = KF.fo;
        _ka.subVectors(W, A.S0); const D = _ka.length() || 1e-6; _ka.multiplyScalar(1 / D);
        const Dc = Math.min(D, a + b - 1e-4), ca = clamp2((a * a + Dc * Dc - b * b) / (2 * a * Dc), -1, 1);
        _kn.copy(pole).addScaledVector(_ka, -pole.dot(_ka)).normalize();
        A.E.copy(A.S0).addScaledVector(_ka, a * ca).addScaledVector(_kn, a * Math.sqrt(Math.max(0, 1 - ca * ca)));
        A.W.copy(A.S0).addScaledVector(_ka, Dc);
        A.short = D - Dc;   // (> 0: the wrist could not reach W)
        A.up.quaternion.setFromUnitVectors(DOWNk, _kw.subVectors(A.E, A.S0).normalize());
        A.fo.position.copy(A.E);
        A.fo.quaternion.setFromUnitVectors(DOWNk, _kw.subVectors(A.W, A.E).normalize());
        A.hd.position.copy(A.W);
        if (q) A.hd.quaternion.copy(q); else A.hd.quaternion.copy(A.fo.quaternion);
      };
      const POLE_HANG = { 1: new Vector3(0.25, 0, -1).normalize(), "-1": new Vector3(-0.25, 0, -1).normalize() };
      const POLE_HOLD = { 1: new Vector3(0.45, -1, -0.25).normalize(), "-1": new Vector3(-0.45, -1, -0.25).normalize() };
      const hangW = (A) => A.S0.clone().add(new Vector3(A.sd * 0.07, -(KF.up + KF.fo) * 0.985, 0.1));
      // the hand turned so that its fingers go along F and its palm looks toward N (handWr's frame: the fingers down, the palm toward
      // (-sd sin 0.95, 0, -cos 0.95) - priest-kit.js handRaw)
      const handQ = (sd, F, N) => {
        const Fh = new Vector3(0, -1, 0), Nh = new Vector3(-sd * Math.sin(0.95), 0, -Math.cos(0.95)), Bh = new Vector3().crossVectors(Fh, Nh);
        const Fn = F.clone().normalize(), Nt = N.clone().addScaledVector(Fn, -N.dot(Fn)).normalize(), Bt = new Vector3().crossVectors(Fn, Nt);
        return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(Fn, Nt, Bt).multiply(new Matrix4().makeBasis(Fh, Nh, Bh).transpose()));
      };
      // a figure of the kit: kind "kohen" (his four garments, the head's tefillin) or an Israelite in his robe's colour, with a kippah
      // BIK_BOW_702 (הסריקה הכללית, M-057): waist - דמות שהכתונת שלה בשני חלקים, וכל מה שמעל המותניים בקבוצה שמסתובבת שם (B): כדי שהמביא ישתחווה ממש (bowDown של הערכה)
      const kFig = (kind, robe, n, name, waist) => {
        const g = new Group(), lean = new Group(), S0 = new Group(); g.add(lean); S0.scale.setScalar(KF.FS); lean.add(S0); BG.add(g); g.visible = false; g.name = name || "";
        const ws = !!(waist && KK.gRobeLow && KK.gRobeUp && KK.WAIST && KK.bowDown && KK.bowSet), WY = ws ? KK.WAIST * KF.FS : 0; let S = S0, B = null, AR = lean, low = null;
        if (ws) { B = new Group(); B.position.y = WY; lean.add(B); S = new Group(); S.scale.setScalar(KF.FS); S.position.y = -WY; B.add(S); AR = new Group(); AR.position.y = -WY; B.add(AR); }
        const add = (par, geo, m) => { const o = new Mesh(geo, m); o.castShadow = true; o.userData.noPick = true; par.add(o); return o; };
        const priest = kind === "kohen", robeM = priest ? KK.mRobe : KK.clothMat(robe);
        if (ws) { low = add(S0, KK.gRobeLow, robeM); add(S, KK.gRobeUp, robeM); } else add(S, KK.gRobeBody, robeM);
        add(S, KF.neckG, KK.mSkin);
        const hg = KK.headOn(S, KK.HEAD_Y, KK.mBeards[n % KK.mBeards.length], n);
        hg.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
        let cap = null;
        if (priest) { add(S, KK.gSash, (SH.tamid && SH.tamid.belt === "white") ? KK.mSashWhite : KK.mSashDyed); cap = add(S, KK.gHat, KK.mHat); cap.position.y = KK.HAT_Y; if (KK.tefOn) KK.tefOn(hg); }
        else { cap = add(S, KF.kipB || KF.kipG, KF.kipM); if (KK.tefOn) KK.tefOn(hg); }   // TEF_YAD_701: מביא הביכורים - תפילין של ראש ושל יד
        // BASKET_BODY_702: הטיית הראש לצד (a > 0 - אל ימינו), סביב הצוואר: מי שסל על כתפו מטה את ראשו ממנו
        const tl = [hg, cap].map((o) => [o, o.position.clone(), o.quaternion.clone()]), tlP = new Vector3(0, 1.86, 0), tlQ = new Quaternion(), tlZ = new Vector3(0, 0, 1); let tlA = 0;
        const tilt = (a) => { if (Math.abs(a - tlA) < 1e-4) return; tlA = a; tlQ.setFromAxisAngle(tlZ, a); for (const [o, p0, q0] of tl) { o.position.copy(p0).sub(tlP).applyQuaternion(tlQ).add(tlP); o.quaternion.copy(tlQ).multiply(q0); } };
        const fl = add(g, KF.footG[1], KK.mSkin), fr = add(g, KF.footG[-1], KK.mSkin); fl.position.x = 0.1 * KF.FS; fr.position.x = -0.1 * KF.FS;
        const F = { G: g, L: lean, arms: { 1: kArm(AR, 1, robeM), "-1": kArm(AR, -1, robeM) }, B, WY, low, fl, fr, bowed: false, tilt };
        if (!priest && KK.tefArm) { const A = F.arms[1]; KK.tefArm(A.up, A.fo, KF.up, KF.fo, 0.07 * KF.FS, 0.056 * KF.FS, robeM, A.hd, 1); }   // TEF_YAD_701
        for (const sd of [1, -1]) armTo(F.arms[sd], hangW(F.arms[sd]), null, "rest", POLE_HANG[sd]);
        return F;
      };
      // BIK_BOW_702: ״וישתחוה״ - ״השתחואה - זו פישוט ידים ורגלים״ (מגילה כב:): הוא יורד על ברכיו, נותן את כפות ידיו על הרצפה, משתטח וקם. v: 0 עומד .. 1 שטוח. נקראת אחרי שהידיים הונחו (armTo)
      const _be = new Euler(), _bq = new Quaternion(), _bq2 = new Quaternion(), _bx = new Vector3(1, 0, 0), _by = new Vector3(0, 1, 0);
      const bowF = (F, v) => {
        if (!F.B) return;
        if (!(v > 2e-3)) {
          if (!F.bowed) return; F.bowed = false; F.B.position.set(0, F.WY, 0); F.B.rotation.set(0, 0, 0); if (F.low.userData.bowOrig) F.low.geometry = F.low.userData.bowOrig;
          for (const sd of [1, -1]) { const m = sd > 0 ? F.fl : F.fr; m.position.set(sd * 0.1 * KF.FS, 0, 0); m.rotation.set(0, 0, 0); }
          return;
        }
        const Q = KK.bowDown(v), w0 = sm2(clamp2(v / 0.12, 0, 1)); F.bowed = true;
        KK.bowSet({ bend: F.B, body: F.low, neck: null, fl: F.fl, fr: F.fr }, Q);
        for (const sd of [1, -1]) {   // (הזרועות של הערכה כאן הן שלושה גופים, ולא קבוצות: הכתף, המרפק ופרק היד מחושבים)
          const A = F.arms[sd], r = Q.arm(sd); _be.set(r[0], 0, sd * r[1]); _bq.setFromEuler(_be); A.up.quaternion.slerp(_bq, w0);
          A.E.set(0, -KF.up, 0).applyQuaternion(A.up.quaternion).add(A.S0); A.fo.position.copy(A.E);
          _bq2.copy(A.up.quaternion).multiply(_bq.setFromAxisAngle(_bx, r[2])); A.fo.quaternion.slerp(_bq2, w0);
          A.W.set(0, -KF.fo, 0).applyQuaternion(A.fo.quaternion).add(A.E); A.hd.position.copy(A.W);
          A.hd.quaternion.copy(A.fo.quaternion); if (Q.palm > 0) A.hd.quaternion.multiply(_bq.setFromAxisAngle(_bx, Q.wrist)).multiply(_bq2.setFromAxisAngle(_by, -sd * 0.95 * Q.palm));
          const ps = v > 0.3 ? "flat" : "rest"; if (A.pose !== ps) { A.hd.geometry = KK.handWr(sd, ps); A.pose = ps; if (KK.tefHand) KK.tefHand(A.hd, ps); }
        }
      };
      // the basket's rim: a rolled lip round its mouth (LIP: its circle's radius and height, the roll's radius - in the basket's frame; the
      // roll a little thinner than the closed hand's ring, hand.js "grip": 0.028 amah - the fingers on it, the palm's pads not in it)
      const LIP = { R: 0.385, y: 0.335, r: 0.026 };
      const WALLk = [[0.22, 0], [0.3, 0.12], [0.34, 0.3], [0.36, 0.34]];
      const wallR = (y) => { for (let i = 1; i < WALLk.length; i++) if (y <= WALLk[i][1]) { const [r0, y0] = WALLk[i - 1], [r1, y1] = WALLk[i]; return r0 + (r1 - r0) * (y - y0) / (y1 - y0); } return WALLk[WALLk.length - 1][0]; };
      // THE TWO WAYS OF THE WAVING (the user's decision 207: a switch, the default a): a - the Bartenura and R. Shimshon of Sens: the basket
      // lies on the priest's hands - his two palms up under its bottom - and the bringer holds it by its rim from above; b - the Gemara's plain
      // sense: the priest's hands under the bringer's, both at the rim - the bringer's palms up under the rim, the priest's palms up close
      // under his. Each found once (kHoldOf) in the bringer's frame (his feet at 0, his face to +z): B0 - the basket's foot; WO / qO / pO -
      // the bringer's wrists, hands' turns and poses; WP / qP - the priest's (his hand -sd under the bringer's sd in b). d - the priest's
      // distance before him; zb - the basket's middle before him. How far apart, how high, the hands' slant - model choices.
      const KW = { way: "a", t0: -1e9, from: "a" };
      const KHs = {};
      const vsK = (geo, q, W) => { const p = geo.attributes.position, nn = geo.attributes.normal, P = [], N = []; for (let i = 0; i < p.count; i++) { P.push(new Vector3(p.getX(i), p.getY(i), p.getZ(i)).applyQuaternion(q).add(W)); N.push(new Vector3(nn.getX(i), nn.getY(i), nn.getZ(i)).applyQuaternion(q)); } return { P, N }; };
      // the least signed distance of points A from the surface of points B (the nearest vertex's plane; B hashed in cells of 0.02)
      const sdistK = (A, B) => { const hs = new Map(), key = (x, y, z) => x + "," + y + "," + z;
        B.P.forEach((v, i) => { const k = key(Math.floor(v.x / 0.02), Math.floor(v.y / 0.02), Math.floor(v.z / 0.02)); if (!hs.has(k)) hs.set(k, []); hs.get(k).push(i); });
        let mn = 1e9; for (const p of A.P) { const cx = Math.floor(p.x / 0.02), cy = Math.floor(p.y / 0.02), cz = Math.floor(p.z / 0.02); let best = 1e9, bi = -1;
          for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) { const L2 = hs.get(key(cx + i, cy + j, cz + k)); if (L2) for (const q of L2) { const d2 = p.distanceToSquared(B.P[q]); if (d2 < best) { best = d2; bi = q; } } }
          if (bi >= 0) { const s0 = _kw.subVectors(p, B.P[bi]).dot(B.N[bi]); if (s0 < mn) mn = s0; } } return mn; };
      const kHoldOf = (way) => {
        if (KHs[way]) return KHs[way];
        // (the basket's middle 0.78 before him and the priest 1.56: as it is waved toward either of them - 0.12 - it comes no nearer than
        // three hundredths of an amah to his body)
        const H = { way, d: 1.56, zb: 0.78, WO: {}, qO: {}, pO: {}, WP: {}, qP: {}, pP: { 1: "flat", "-1": "flat" }, ok: true, chk: {} };
        if (way === "b") {
          // b: the bringer's palms up (a little toward the basket) under the rim on its two sides, the priest's under his, along them, his
          // fingers toward him; the basket as low as its lip may lie on the bringer's palms; the priest's hands as high as they may be
          const yw = 2.0, a = 0.06, b2 = 0.14;
          const Fo = (sd) => new Vector3(-sd * Math.sin(a), 0, Math.cos(a)), Nup = (sd) => new Vector3(-sd * Math.sin(b2), Math.cos(b2), 0);
          for (const sd of [1, -1]) { H.qO[sd] = handQ(sd, Fo(sd), Nup(sd)); H.qP[-sd] = handQ(-sd, Fo(sd).negate(), Nup(sd)); H.pO[sd] = "flat"; }
          const g = (sd) => KK.handWr(sd, "flat"), h0 = vsK(g(1), H.qO[1], new Vector3()), cO = h0.P.reduce((q, v) => q.add(v), new Vector3()).multiplyScalar(1 / h0.P.length);
          const Lh = Math.max(...h0.P.map((v) => v.dot(Fo(1))));
          const zw = H.zb - cO.z;
          let ok = false, yb = 0;
          for (let xw = 0.3; xw < 0.6 && !ok; xw += 0.002) {
            let ybx = -1e9, sup = 0; const HS = {};
            for (const sd of [1, -1]) { H.WO[sd] = new Vector3(sd * xw, yw, zw); HS[sd] = vsK(g(sd), H.qO[sd], H.WO[sd]); }
            for (const sd of [1, -1]) for (const v of HS[sd].P) { const rho = Math.hypot(v.x, v.z - H.zb), e = rho - LIP.R; if (Math.abs(e) < LIP.r) { ybx = Math.max(ybx, v.y - LIP.y + Math.sqrt(LIP.r * LIP.r - e * e)); sup++; } }
            if (!sup) continue;
            ybx -= 0.0008;
            let bad = 0;
            for (const sd of [1, -1]) for (const v of HS[sd].P) { const rho = Math.hypot(v.x, v.z - H.zb), y = v.y - ybx; if (y > -0.01 && y < LIP.y + 0.06 && rho < (y < 0 ? 0 : y > 0.34 ? 0.37 : wallR(y)) + 0.004) bad++; }
            if (!bad) { ok = true; yb = ybx; }
          }
          H.ok = ok; H.B0 = new Vector3(0, yb, H.zb);
          for (const sd of [1, -1]) {
            const F = Fo(sd), lat = new Vector3(F.z, 0, -F.x), HO = vsK(g(sd), H.qO[sd], H.WO[sd]);
            const W = H.WO[sd].clone().addScaledVector(F, Lh + 0.03); W.y = yw - 0.06;
            const hp0 = vsK(g(-sd), H.qP[-sd], new Vector3()), cP = hp0.P.reduce((q, v) => q.add(v), new Vector3()).multiplyScalar(1 / hp0.P.length);
            const cOw = H.WO[sd].clone().add(sd > 0 ? cO : new Vector3(-cO.x, cO.y, cO.z));
            W.addScaledVector(lat, cOw.clone().sub(W.clone().add(cP)).dot(lat));
            for (let it = 0; it < 40; it++) { const s0 = sdistK(vsK(g(-sd), H.qP[-sd], W), HO); if (s0 > 1e8) { W.y += 0.01; continue; } if (Math.abs(s0 + 0.0008) < 0.0003) break; W.y += s0 + 0.0008; }
            H.WP[-sd] = W;
          }
        } else {
          // a: the priest's two palms up side by side under the basket's bottom, his fingers toward the bringer (under the half of the bottom
          // nearer him - his arms reach so); the basket set down on them (the highest point of his palms under the bottom touches it); the
          // bringer's hands closed round the rim from above (hand.js "grip": the ring of the closed fingers round the rim's roll), each at 55
          // degrees from the side nearer him, his wrist over and out from the rim (65 degrees from the upright), the fingers without
          const ybT = 2.02, xP = 0.072, zP = H.zb + 0.11;
          // (the palms' slant along the hand chosen so that most of each palm lies against the flat bottom - not only the heel of the hand)
          let top = -1e9, bestN = -1;
          for (let al = -0.16; al <= 0.161; al += 0.02) {
            const qq = {}, WW = {}, HH = {}; let tp = -1e9;
            for (const sp of [1, -1]) {
              qq[sp] = handQ(sp, new Vector3(0, Math.sin(al), -Math.cos(al)), new Vector3(0, Math.cos(al), Math.sin(al)));
              // (the palm's middle - half way from the wrist to the middle finger's knuckle - at (-sp xP, zP): the palm under the flat bottom)
              const c0 = tm_hand({ sd: sp, pose: "flat" }).sk.fingers[1].j[0].clone().applyAxisAngle(new Vector3(0, 1, 0), sp * 0.95).multiplyScalar(KF.FS * 0.5).applyQuaternion(qq[sp]);
              WW[sp] = new Vector3(-sp * xP - c0.x, 0, zP - c0.z);
              HH[sp] = vsK(KK.handWr(sp, "flat"), qq[sp], WW[sp]);
              for (const v of HH[sp].P) { const rho = Math.hypot(v.x, v.z - H.zb); if (rho < 0.22) tp = Math.max(tp, v.y); else if (rho < 0.3) tp = Math.max(tp, v.y - (rho - 0.22) / 0.08 * 0.12); }   // (under the bottom, and under the wall where it widens)
            }
            let nC = 0; for (const sp of [1, -1]) for (const v of HH[sp].P) if (Math.hypot(v.x, v.z - H.zb) < 0.21 && v.y > tp - 0.004) nC++;
            if (nC > bestN) { bestN = nC; top = tp; for (const sp of [1, -1]) { H.qP[sp] = qq[sp]; H.WP[sp] = WW[sp]; } H.al = al; }
          }
          H.contactN = bestN;
          for (const sp of [1, -1]) H.WP[sp].y = ybT - top + 0.0008;   // (the palms' top a hair into the bottom: touching)
          H.B0 = new Vector3(0, ybT, H.zb);
          const th = 55 * Math.PI / 180, psi = 65 * Math.PI / 180;
          for (const sd of [1, -1]) {
            const C = new Vector3(sd * LIP.R * Math.sin(th), ybT + LIP.y, H.zb - LIP.R * Math.cos(th)), radial = new Vector3(sd * Math.sin(th), 0, -Math.cos(th));
            const wd = new Vector3(0, Math.cos(psi), 0).addScaledVector(radial, Math.sin(psi)).normalize();
            const G = KK.handAt(sd, "grip"), Axh = KK.handAt(sd, "gripAx").normalize(), Wh = G.clone().negate(); Wh.addScaledVector(Axh, -Wh.dot(Axh)).normalize();
            const best = [];
            for (const flip of [1, -1]) {   // the index finger forward along the rim, or back - the one whose fingers are outside the rim
              const ax = new Vector3(sd * Math.cos(th), 0, Math.sin(th)).multiplyScalar(flip);
              const q = new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(ax, wd, new Vector3().crossVectors(ax, wd)).multiply(new Matrix4().makeBasis(Axh, Wh, new Vector3().crossVectors(Axh, Wh)).transpose()));
              const W = C.clone().sub(G.clone().applyQuaternion(q));
              const tips = tm_hand({ sd, pose: "grip" }).sk.fingers.map((f) => f.j[3].clone().applyAxisAngle(new Vector3(0, 1, 0), sd * 0.95).multiplyScalar(KF.FS).applyQuaternion(q).add(W));
              const out = tips.reduce((a2, v) => a2 + (Math.hypot(v.x, v.z - H.zb) - LIP.R), 0) / tips.length;
              best.push([out, q, W]);
            }
            best.sort((u, v) => v[0] - u[0]);
            H.qO[sd] = best[0][1]; H.WO[sd] = best[0][2]; H.pO[sd] = "grip";
          }
        }
        return (KHs[way] = H);
      };
      const kHold = () => kHoldOf(KW.way);
      // HANDS_K end (helpers)
      let D = null, doveAt = null;   // doveAt: אמצע הגוזלות שמאחורי הסל (DOVES_702)
      const build = () => {
        if (D) return D;
        const PP = tm_people(ctx2);
        const fig = (kind, robe, s2, name, tone) => { const G = new Group(), L = new Group(); G.add(L); BG.add(G); PP.crowd(L, [[0, 0, 0]], { y: 0, s: s2 || 1.4, pose: "stand", kind, robe, tone: () => tone || 1, exact: true, avnet: kind === "kohen" ? undefined : false, armsDown: false, name }); G.visible = false; return { G, L }; };
        const weaveG = tm_vkBasket(WALLk, { n: 28, rows: 11, k: 4, amp: 0.0105, rim: LIP });   // WICKER_702: והשפה (LIP) שזורה, HANDS_K: the rolled rim ("ואוחזו בשפתותיו")
        // BIK_FRUIT_487 (the user, 8.12.2026 07:26: "את הפירות של הביכורים אני רוצה אמיתיים!"; 414 ב - the fruits only, no ears of grain):
        // the fruits in their own shapes and sizes (until now coloured balls) - clusters of grapes, figs, pomegranates with their crown,
        // olives, dates ("תאנה שבכרה, אשכול שבכר, רמון שבכר", Bikkurim 3:1; of the seven kinds, 1:3). Each one geometry, its parts coloured
        // by vertex (one material); the kinds, the counts and the places in the basket - model choices
        const FK = tm_fruits(), fruitMat = FK.mat;   // FRUIT_KIT_702: shared/frag/fruit-kit.js
        const fruitG = {
          pom: [FK.pom(0.085, 0xb3262c), FK.pom(0.078, 0xa21f2b), FK.pom(0.09, 0xc0392b)],
          fig: [FK.fig(1, 0x4a2147, 0x7c6a3e), FK.fig(1.1, 0x5a2a52, 0x8a7a44), FK.fig(0.95, 0x6c7a34, 0x9aa858)],
          grapes: [FK.grapes(0.019, 7, 0x3a1c48, 11), FK.grapes(0.018, 6, 0x4a2156, 23), FK.grapes(0.019, 7, 0x9fae4c, 37)],
          olive: [FK.olive(0x4f5a26), FK.olive(0x2e2633), FK.olive(0x6a6a2c)],
          date: [FK.date(0x8a4a1c), FK.date(0x7a3a16), FK.date(0x9c5a22)]
        };
        // their places on the heap (x, y, z in the basket; rx, rz - how it lies); a dark heap under them fills the basket below its rim
        const FRUIT_AT = [["pom", 0, -0.08, 0.37, -0.1, 0.2, 0.1], ["pom", 1, 0.13, 0.36, 0.05, -0.15, 0.3], ["pom", 2, -0.12, 0.355, 0.15, 0.1, -0.25],
          ["grapes", 0, 0.06, 0.39, -0.14, 1.45, 0.4], ["grapes", 1, -0.17, 0.37, -0.04, 1.5, -0.9], ["grapes", 2, 0.02, 0.385, 0.16, 1.4, 2.2],
          ["fig", 0, 0.16, 0.34, -0.12, 0.3, 0.2], ["fig", 1, -0.03, 0.385, 0.03, -0.2, 0.1], ["fig", 2, 0.2, 0.33, 0.12, 0.25, -0.4], ["fig", 0, -0.21, 0.33, 0.12, -0.3, 0.3], ["fig", 1, 0.08, 0.36, 0.22, 0.4, 0.2]];
        const SMALL_AT = [["olive", 0.1, 0.395, -0.02, 7], ["olive", -0.06, 0.39, -0.2, 6], ["date", -0.2, 0.355, -0.16, 6], ["date", 0.22, 0.34, -0.02, 5]];
        const heapG = tm_leafBedG(0.298), heapM = tm_leafBedM();   // BASKET_BED_702: shared/frag/vine-kit.js
        // DOVES_702: העוף תלוי ברגליו בחבל שיורד משפת הסל. DS - קנה המידה (כשל עופות הקרבן); DOVE_AT - אמצע שני העופות, מאחורי הסל
        const DS = 0.0125 * ((KF && KF.FS) || 1.4) * 0.92, DTILT = 0.2, DOVE_FT = [0, 0.235, -0.432]; let doveStill = null, dovesG = null;
        const DOVE_AT = [0, DOVE_FT[1] - DS * (2.4 * Math.sin(DTILT) + 4.9 * Math.cos(DTILT)), DOVE_FT[2] - DS * (2.4 * Math.cos(DTILT) - 4.9 * Math.sin(DTILT))];
        const dovesGeo = () => {
          if (dovesG) return dovesG;
          const b = tm_bird({ FS: 1 }), s7 = Math.sin(DTILT), c7 = Math.cos(DTILT), P = [];
          b.neck([[0, 0.12, 3.85, 1.7, 1.55], [0, 0.3, 4.8, 1.2, 1.2], [0, 0.62, 5.7, 0.96, 0.95], [0, 0.78, 6.6, 0.88, 0.86], [0, 0.6, 7.4, 0.9, 0.88]], 3, 0, 0.25);
          b.folded(); for (const sd of [1, -1]) { b.wing[sd].rotation.set(-0.02, sd * 0.16, sd * 0.1); b.legTo(sd, [sd * 0.85, -1.9, -2.3], [-sd * 0.26, -0.2, -1], [0, -1, 0.3]); }
          doveStill = tm_bird.still(b);
          for (const sx of [-0.115, 0.115]) P.push(doveStill.geo.clone().applyMatrix4(new Matrix4().makeBasis(new Vector3(-DS, 0, 0), new Vector3(0, -s7 * DS, -c7 * DS), new Vector3(0, -c7 * DS, s7 * DS)).setPosition(sx, 0, 0)));
          return (dovesG = mergeGeometries(P));
        };
        const cordsG = mergeGeometries([-0.115, 0.115].map((sx) => mergeGeometries([tm_vkTube([[sx * 0.7, 0.345, -0.412], [sx * 0.85, 0.3, -0.428], [sx, DOVE_FT[1], DOVE_FT[2]]], 0.0055, { seg: 6, rad: 6 }), tm_vkTube([[sx - 0.016, DOVE_FT[1] - 0.004, DOVE_FT[2]], [sx, DOVE_FT[1] - 0.006, DOVE_FT[2] - 0.016], [sx + 0.016, DOVE_FT[1] - 0.004, DOVE_FT[2]], [sx, DOVE_FT[1] - 0.002, DOVE_FT[2] + 0.016], [sx - 0.016, DOVE_FT[1] - 0.004, DOVE_FT[2]]], 0.005, { seg: 12, rad: 6 })])));
        let q = 3333; const rr = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
        // BIK_PLUS_487 (378 ג, ו; 398 "ברור שא׳"): the first fruits a group of their own (FR - the rich man's are taken out of his kalat); the
        // doves HUNG BEHIND the basket (DV - the Bartenura, Bikkurim 3:5: "שהיו תולים מאחורי הסלים של בכורים תורים ובני יונים, ולא על גבי
        // הסלים ממש, שלא יטנפום"; until now they sat on its top), each by a cord from the rim, at the basket's back (-z: away from his face);
        // the decoration round its outside (DC - 3:3 "ועטרו את בכוריהם", 3:9; under the rim, clear of the hands that hold it there); its
        // walls (silver, gold or peeled willow - 3:8)
        const decoG = [FK.grapes(0.014, 4, 0x4b2160, 51), FK.fig(0.8, 0x6f7f34, 0x93a052), FK.pom(0.05, 0xa3262f)];   // BIK_FRUIT_487: in their shapes too
        const decoM = [fruitMat, fruitMat, fruitMat];
        const cordM = new MeshStandardMaterial({ color: 0x8a7a5a, roughness: 0.9 });
        doveAt = DOVE_AT;
        const basket = (doves) => {
          const B = new Group(); const bm = new Mesh(weaveG, WMt.willow); bm.castShadow = true; B.add(bm);   // WICKER_702: קלוע ממש
          const FR = new Group(); FR.name = "bikFruits"; B.add(FR);
          { const hp = new Mesh(heapG, heapM); FR.add(hp);
            const ry = rr() * 6.28;   // (each basket its heap turned another way)
            for (const [k, v, x, y, z, rx, rz] of FRUIT_AT) { const f = new Mesh(fruitG[k][v], fruitMat); f.position.set(x, y, z); f.rotation.set(rx, rr() * 6.28, rz); f.castShadow = true; FR.add(f); }
            for (const [k, x, y, z, n] of SMALL_AT) for (let i = 0; i < n; i++) { const a = rr() * 6.28, d = rr() * 0.045, f = new Mesh(fruitG[k][i % 3], fruitMat); f.position.set(x + Math.cos(a) * d, y + rr() * 0.012, z + Math.sin(a) * d); f.rotation.set(1.3 + rr() * 0.5, rr() * 6.28, rr() * 0.6); FR.add(f); }
            FR.rotation.y = ry; }
          const DV = new Group(); DV.name = "bikDoves"; B.add(DV);
          // DOVES_702 (״תיקון ושיפוור אלמנטים״): עופות ממש (shared/frag/bird.js), תלויים ברגליהם - ראשם למטה, גבם החוצה וזנבם לצד החבל; עד כאן שני כדורים. שני העופות - גוף אחד
          if (doves) { const d = new Mesh(dovesGeo(), doveStill.mat); d.castShadow = true; d.position.set(...DOVE_AT); DV.add(d);
            const cd = new Mesh(cordsG, cordM); DV.add(cd); DV.userData.cord = cd; }
          const DC = new Group(); DC.name = "bikDeco"; DC.visible = false; B.add(DC);
          for (let i = 0; i < 15; i++) { const k = i % 3, a = (i + 0.5 * (k === 1)) / 15 * Math.PI * 2, y = 0.09 + 0.07 * ((i * 7) % 3) / 2, rr0 = wallR(y) + [0.035, 0.04, 0.05][k], f = new Mesh(decoG[k], decoM[k]); f.position.set(Math.cos(a) * rr0, y, Math.sin(a) * rr0); f.userData.y0 = y; DC.add(f); }
          B.userData.walls = [bm]; B.userData.fruits = FR; B.userData.doves = DV; B.userData.deco = DC;
          B.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
          return B;
        };
        const bringer = KF ? kFig("worker", 0x7a5a2e, 3, "bikkurimBringer", true) : fig("worker", 0x7a5a2e, 1.4, "bikkurimBringer", 1);   // HANDS_K: the kit's figure, his arms moving
        bringer.G.userData.noRow = true;   // BIK_GAP_702
        // BASKET_WARP_501 (יוני, 9.12.2026: ״מפה ועד הכניסה הסל לא נמצא בידים שלו - בורח״): מקום הסל נקבע מן המקום המוצג של הדמויות
        // (matrixWorld, שכבר מוזז ב־WARP), ועד עכשיו הוזז הסל שוב כיחידה של ההזזה - שתיים וחצי אמות דרומה, מן ההר ועד הכניסה לעזרה
        const myBasket = basket(true); myBasket.userData.noWarp = true; BG.add(myBasket);
        // BIK_KIT_488 (the user, 8.12.2026 13:40, a picture: "למה האנשים פה לא נכנסו לקוד הלבוש והמראה של כל המודל?"): the companions, the
        // piper, the officers and the craftsmen - the kit's figures too (the robe, the face, the hands, the kippah), as the bringer; until now
        // the crowd's plain figures. A companion's right hand up to the basket on his shoulder; the piper's two hands on the pipe
        const kPose = (F, sd, W, pose) => { if (F && F.arms && F.arms[sd]) armTo(F.arms[sd], W, null, pose || "grip", POLE_HOLD[sd]); };
        const kOr = (kind, robe, s2, name, tone) => { if (!KF) return fig(kind, robe, s2, name, tone); const F = kFig(kind, robe, 4 + (tone || 0) * 3 + name.length, name); if (s2 && s2 < 1.3) F.G.scale.setScalar(s2 / 1.4); return F; };
        const comps = [0x3e5a7a, 0x6a3e3e, 0x4a6a3e, 0x5a4a6a].map((c, i) => { const f = kOr("worker", c, i === 3 ? 1.05 : 1.4, "bikkurimCompanion", i % 3); const b2 = basket(true);   /* the user's decision 123: "הגוזלות שעל גבי הסלים" (ג, ה) on every basket */
          if (f.arms) {   // BASKET_BODY_702: כמו המביא, בצד ימין
            b2.position.set(-SHB[0], SHB[1], SHB[2]); const H = kHoldOf("a"), aS = -SHA; f.tilt(-SHT);
            armTo(f.arms[-1], b2.position.clone().add(H.WO[-1].clone().sub(H.B0).applyAxisAngle(kUp, aS)), new Quaternion().setFromAxisAngle(kUp, aS).multiply(H.qO[-1]), H.pO[-1], POLE_HOLD[-1]);
          } else { b2.position.set(-0.3, i === 3 ? 1.85 : 2.45, -0.05); b2.scale.setScalar(i === 3 ? 0.75 : 1); }
          f.L.add(b2); return f; });
        const flute = kOr("worker", 0x2e4a5a, 1.4, "bikkurimFlute", 2);
        { const pm = new Mesh(new CylinderGeometry(0.02, 0.028, 0.5, 8), new MeshStandardMaterial({ color: 0xc8b07a, roughness: 0.6 })); pm.rotation.x = 1.15; pm.position.set(0, flute.arms ? 2.62 : 2.05, flute.arms ? 0.3 : 0.32); flute.L.add(pm);
          if (flute.arms) { kPose(flute, 1, new Vector3(0.05, 2.48, 0.42), "grip"); kPose(flute, -1, new Vector3(-0.05, 2.36, 0.5), "grip"); } }
        const priest = KF ? kFig("kohen", 0, 1, "bikkurimPriest") : fig("kohen", 0xf1ede2, 1.4, "bikkurimPriest", 1);   // HANDS_K
        // OX_B2 (the user's decision 123 a; Bikkurim 3:3, 50:28: "והשור הולך לפניהם, וקרניו מצופות זהב, ועטרת של זית בראשו"): an ox before them,
        // its horns overlaid with gold and a wreath of olive on its head; it goes before them up the ramp, to the gate. Its form - a model choice.
        // OX_K: built again (oxBuild, above)
        const ox = oxBuild();
        // OX_NOWARP_501 (יוני: ״השור חותך את הסורג״, ״רגליים מנותקות זה גם בהדגמה של הביכורים״): השור מצויר במקום המוצג (OX_WARP_488 -
        // ptS), ולכן אינו יחידה של ההזזה. עד עכשיו ההזזה (58-warp.js) הוסיפה לגופו עוד שתיים וחצי אמות דרומה, מן ההר ועד הכניסה לעזרה:
        // הגוף בתוך הסורג, והפרסות - שמקומן נקבע בעולם - נשארו במקומן, רחוק מן הרגליים. מסומן לפני שההזזה ממיינת אותו (בפריים הבא)
        ox.G.traverse((q) => { q.userData.noWarp = true; });
        // the Levites on the duchan (Arachin 2:3 and the Mishnah's "ודברו הלוים בשיר"), their faces to the people (east)
        const lev = new Group(); BG.add(lev); lev.visible = false;
        { const yD = groundAt(86.3, 6, 20, 15.5), LZ = [-10.8, -8.4, -6, -3.6, 3.6, 6, 8.4, 10.8];
          PP.crowd(lev, LZ.map((z) => [86.3, z, Math.PI / 2]), { y: yD, s: 1.4, pose: "stand", kind: "levi", robe: 0xe9e3d3, tone: (i) => i % 4, name: "bikkurimLevites" }); }
        // BIK_PLUS_487 (378 ב, ד): the priest who takes the doves off the basket in the court (3:5); outside, at the ramp's foot, the officers who
        // go out to meet them and the craftsmen who stand before them and greet them (3:3) - their number, dress and places model choices
        const dovePr = KF ? kFig("kohen", 0, 2, "bikkurimDovePriest") : fig("kohen", 0xf1ede2, 1.4, "bikkurimDovePriest", 2);
        const offs = [0x2c3a5c, 0x4a2a32, 0x30383a].map((c, i) => kOr("worker", c, 1.4, "bikkurimOfficer", (i + 1) % 3));
        const crafts = [0x6a5a3e, 0x5a6a4a, 0x7a4e36, 0x54585e].map((c, i) => kOr("worker", c, 1.4, "bikkurimCraftsman", i % 3));
        // BIK_GREET_488 (the user, 8.12.2026 14:11: "אלו שמקבלים את פני המביאים צריך שיודגש שהם מקבלים פנים... אולי תעשה כתובית בדומה לזו
        // של אופה החביתין"): a plate over each group, as the Tamid's figures' (55-tamid.js tagMat) - who they are and what they do
        const greetTag = (text) => {
          const cv = document.createElement("canvas"), c = cv.getContext("2d"), fs = 46, font = "600 " + fs + "px 'Segoe UI', Arial, sans-serif";
          c.font = font; const w = Math.ceil(c.measureText(text).width) + 36; cv.width = w; cv.height = fs + 26; c.font = font;
          c.fillStyle = "rgba(42,32,22,0.84)"; const r = 14, h = cv.height;
          c.beginPath(); c.moveTo(r, 0); c.lineTo(w - r, 0); c.quadraticCurveTo(w, 0, w, r); c.lineTo(w, h - r); c.quadraticCurveTo(w, h, w - r, h); c.lineTo(r, h); c.quadraticCurveTo(0, h, 0, h - r); c.lineTo(0, r); c.quadraticCurveTo(0, 0, r, 0); c.fill();
          c.fillStyle = "#ffe7a8"; c.textAlign = "center"; c.textBaseline = "middle"; c.direction = "rtl"; c.fillText(text, w / 2, h / 2 + 2);
          const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace;
          const sp = new Sprite(new SpriteMaterial({ map: tx, depthTest: false, transparent: true })); sp.renderOrder = 45; sp.center.set(0.5, 0); sp.scale.set(0.62 * w / h, 0.62, 1); sp.visible = false; sp.userData.noPick = true; BG.add(sp);
          return sp;
        };
        const tagOffs = greetTag("הפחות, הסגנים והגזברים — יוצאים לקראתם"), tagCrafts = greetTag("בעלי האומניות — ״אחינו... באתם לשלום״");
        D = { bringer, myBasket, comps, flute, priest, lev, ox, dovePr, offs, crafts, tagOffs, tagCrafts };
        return D;
      };
      const wayNow = (t) => { const W = SW(); let cur = null; for (const w of W) if (t >= w[1] - 0.01) cur = w; return cur; };
      // BIK_SLOPE_701 (הסריקה של 7.0.1; נמדד 23.12.2026: הפחות והסגנים, שיורדים בכבש לקראת מביאי הביכורים, צוירו 0.4 עד אמה באוויר מעל
      // הכבש): ההחלקה של BIK_SMOOTH_603 נועדה למדרגה - שינוי גובה בבת אחת. במדרון הגובה עוקב אחרי הרצפה בדיוק: רק החלק של שינוי הגובה
      // שמעבר לשיפוע של 0.4 (הכבש: כשליש) מוחלק. עד עכשיו ההחלקה פיגרה גם אחרי המדרון - מי שירד בו במהירות צויר מעליו
      const bikEaseY = (ud, x, y, z, t) => {
        let off = 0;
        if (Number.isFinite(ud.pfF) && Number.isFinite(ud.pfT) && t >= ud.pfT && t - ud.pfT < 1 && Math.abs(y - ud.pfF) < 2.5 && Math.hypot(x - ud.pfX, z - ud.pfZ) < 1.5) {
          const dF = y - ud.pfF, lim = 0.4 * Math.hypot(x - ud.pfX, z - ud.pfZ), ex = dF - Math.max(-lim, Math.min(lim, dF));
          off = ((ud.pfO || 0) - ex) * Math.exp(-(t - ud.pfT) / 0.18);
          if (Math.abs(off) < 1e-4) off = 0;
        }
        ud.pfF = y; ud.pfO = off; ud.pfT = t; ud.pfX = x; ud.pfZ = z;
        return y + off;
      };
      // CHULDA_SILL_701: אבן הסף של השער (20-mount.js: רוחבה 11.8, עוביה 0.18, מפני הכבש 5.7 אמות פנימה)
      const sillY = (x, z) => { const z0 = Number.isFinite(RPb.z0) ? RPb.z0 : 335; return z < z0 && z > z0 - 5.7 && Math.abs(x) < 5.9 ? 0.18 : 0; };
      let bikNow = 0;
      const placeF = (F, P, t0, t1, kind, t, endYaw, dx, dzz) => {
        const u = clamp2((t - t0) / Math.max(1e-3, t1 - t0), 0, 1), q2 = at2(P, u);
        const yaw = u >= 1 && endYaw != null ? endYaw : q2[2], ox = Math.cos(yaw) * (dx || 0) + Math.sin(yaw) * (dzz || 0), oz = -Math.sin(yaw) * (dx || 0) + Math.cos(yaw) * (dzz || 0);
        const x = q2[0] + ox, z = q2[1] + oz, y = kind === "ramp" ? (z > RPb.zf ? hAt(x, z, RPb.yf + 4) : RPb.yAt(z) + sillY(x, z)) : kind === "mount" ? sillY(x, z) : z > 329 && z < RPb.zf ? RPb.yAt(z) + sillY(x, z) : hAt(x, z, 30);   // BIKKURIM_FLOOR_430: beyond the ramp's foot - the ground there (they stood a man's height in the air)
        // CHULDA_SILL_701 (הסריקה הכללית, 23.12.2026; השורה הקודמת): בסף שער חולדה, בין ראש הכבש לרצפת הר הבית, קרן הרצפה לא מצאה רצפה, וארבעת
        // המלווים שמאחורי מביא הביכורים נפלו שם, כל אחד לשנייה, עשרים ושמונה אמות (אל הקרקע שמתחת לכבש), וחזרו. עכשיו הגובה שם - של הכבש
        // ושל הר הבית, ועליהם אבן הסף (sillY)
        // BIK_SMOOTH_603 (בדיקת סעיף 51, 16.12.2026: מביא הביכורים עלה אמה שלמה בעשירית שנייה, פעמיים, בדרך אל העזרה, והסל שעל כתפו עמו):
        // הגובה עוקב אחרי הרצפה בהדרגה (קבוע זמן של 0.18 שנייה), כמו ב־ARAVAH_SMOOTH_603; בקפיצה בזמן (התחלה מחדש, דילוג) או במקום (יותר מאמה וחצי) - מיד
        const ys = bikEaseY(F.G.userData, x, y, z, t);   // BIK_SLOPE_701
        // BIK_TURN_702 (סריקת ההדגמות): בפינות הדרך הוא התהפך אל הכיוון החדש בפריים אחד; עכשיו הוא פונה בהדרגה (חצי סיבוב בכחצי שנייה)
        const ud = F.G.userData, tw = bikNow; let yw = yaw; if (Number.isFinite(ud.ywT) && tw >= ud.ywT && tw - ud.ywT < 0.5) { const d7 = Math.atan2(Math.sin(yaw - ud.yw7), Math.cos(yaw - ud.yw7)), m7 = 6.5 * (tw - ud.ywT); yw = ud.yw7 + Math.max(-m7, Math.min(m7, d7)); } ud.yw7 = yw; ud.ywT = tw;   // (bikNow - השעון עצמו: t נעצר בסוף הדרך)
        F.G.position.set(x, ys + (u > 0 && u < 1 ? Math.abs(Math.sin(t * 9)) * 0.035 : 0), z); F.G.rotation.y = yw; F.G.visible = kind !== "hide";
        return { x, y: ys, z, yaw: yw };
      };
      // HANDS_K: the basket from the gate to the corner and the four hands. In the bringer's frame (BL - the basket's foot): on his right
      // shoulder, his right hand under its rim (from when he takes it, T.take); "מוריד הסל מעל כתפו" - out and forward, then down before
      // him, his left hand joining it; "ואוחזו בשפתותיו" - his two palms up under its rim; "וכהן מניח ידו תחתיו" - the priest's palms up under
      // his; "ומניפו" - forward and back, up and down (the old measures), all of them together. The priest comes from where he waits to before
      // him, and back after it (until now he stood there at once). Each hand eased from where it was (0.4 - 0.6 s), never jumping
      const kQ = new Quaternion(), kQ2 = new Quaternion(), kV = new Vector3(), kV2 = new Vector3();
      const hangOf = (A) => { if (!A.hang) { armTo(A, hangW(A), null, "rest", POLE_HANG[A.sd]); A.hang = { W: A.W.clone(), q: A.hd.quaternion.clone() }; } return A.hang; };
      // the arm A toward the hold (W, q in its figure's frame) by s (0 - hanging, 1 - holding)
      const blendArm = (A, s, W, q, pole, pose) => {
        const h = hangOf(A);
        if (s <= 0) { armTo(A, h.W, null, "rest", POLE_HANG[A.sd]); return; }
        // FABLE_SCAN_500 F21 (הסריקה האחרונה, 9.12.2026): q יכול להיות null (היד המושטת של הפחות בפתיחה, BIK_GREET_488) - אז כף היד
        // לפי הזרוע, כמו ביד התלויה. עד עכשיו נזרקה כאן שגיאה, וכל שאר ההדגמה לא עודכן באותן שתי שניות וחצי
        kV2.copy(h.W).lerp(W, s); if (q) kQ2.copy(h.q).slerp(q, s);
        kV.copy(POLE_HANG[A.sd]).lerp(pole, s).normalize();
        armTo(A, kV2, q ? kQ2 : null, s > 0.5 ? pose || "flat" : "rest", kV);
      };
      // the hold now: the chosen way's, or - for half a second after the switch (sh96, from the card too, while it runs) - eased from the other
      const holdNow = () => {
        const to = kHoldOf(KW.way), w = sm2(clamp2((performance.now() - KW.t0) / 500, 0, 1));
        if (w >= 1 || KW.from === KW.way) return to;
        const fr = kHoldOf(KW.from), H = { d: to.d, B0: fr.B0.clone().lerp(to.B0, w), WO: {}, qO: {}, pO: {}, WP: {}, qP: {}, pP: to.pP };
        for (const sd of [1, -1]) { H.WO[sd] = fr.WO[sd].clone().lerp(to.WO[sd], w); H.qO[sd] = fr.qO[sd].clone().slerp(to.qO[sd], w); H.pO[sd] = w > 0.5 ? to.pO[sd] : fr.pO[sd]; H.WP[sd] = fr.WP[sd].clone().lerp(to.WP[sd], w); H.qP[sd] = fr.qP[sd].clone().slerp(to.qP[sd], w); }
        return H;
      };
      const setWave = (m) => { const w2 = m === "b" ? "b" : "a"; if (w2 !== KW.way) { KW.from = KW.way; KW.way = w2; KW.t0 = BK.run ? performance.now() : -1e9; } return KW.way; };
      // BIK_FACE_702 (הסריקה הכללית, M-054): הסל היה על כתפו הימנית, ומאז BIK_PLUS_487 העין עומדת מימינו (משמאלו - מכונת הכיור): כל זמן הקריאה (״עודהו הסל על כתפו, קורא״) הסתיר הסל את פניו. עכשיו הוא על
      // כתפו השמאלית - ״על כתפו״ סתם, והצד בחירת מודל - ופניו נראים; גם בדרך, שבה העין ממזרח לו. SHS: 1 - שמאל, -1 - ימין
      // BASKET_BODY_702 (יוני, 29.12.2026, 07:10, תמונה: ״נראלי שהסל נכנס בתוך הגוף״): נמדד - הסל, רחב שמונה עשיריות האמה, עמד 0.3 מאמצע הגוף, וחדר 0.25 אל הכתף ו־0.21 אל הראש. עכשיו הוא יושב על
      // שפת הכתף, מעט לאחור, מחוץ לראש; הראש מוטה מעט ממנו, והיד אוחזת בשפתו מלפנים ומבחוץ. SHB - מקום תחתית הסל, SHA - סיבוב מקום היד סביב הסל, SHT - הטיית הראש. בחירת מודל
      const SHS = 1, SHB = [0.56, 2.545, -0.17], SHA = -0.75, SHT = 0.14, kUp = new Vector3(0, 1, 0);
      const basketL = (t, H) => {   // the basket's foot in the bringer's frame, and the waving's offset (its envelope at the ends)
        const sm = (a, b2) => sm2(clamp2((t - a) / (b2 - a), 0, 1));
        const k = clamp2((t - T.wave0) / (T.wave1 - T.wave0), 0, 1), env = t < T.wave1 ? sm(T.wave0 + 0.7, T.wave0 + 1.2) * (1 - sm(T.wave1 - 0.5, T.wave1)) : 0;
        const u = clamp2((t - (T.wave0 - 0.4)) / 0.7, 0, 1), cu = (v) => sm2(clamp2(v, 0, 1));
        return new Vector3(SHS * lerp2(SHB[0], 0, cu((u - 0.42) / 0.58)) + SHS * 0.03 * Math.sin(Math.PI * Math.min(1, u / 0.8)),
          lerp2(SHB[1], H.B0.y, cu((u - 0.25) / 0.75)) + 0.12 * Math.sin(k * Math.PI * 4) * env,
          lerp2(SHB[2], H.B0.z, cu(u / 0.6)) + 0.12 * Math.sin(k * Math.PI * 8) * env);   // (forward and back 0.12 - it was 0.18: the basket then came into the men)
      };
      const kApply = (d, b, t) => {
        const H = holdNow(), BR = d.bringer, PR = d.priest, MB = d.myBasket, dz = altDzB();
        const sm = (a, b2) => sm2(clamp2((t - a) / (b2 - a), 0, 1));
        const BL = basketL(t, H), B0 = H.B0;
        MB.rotation.set(0, 0, 0);
        BR.G.updateMatrixWorld(true);
        // BASKET_FLOW_K (fix-k, 23.11.2026 - the coordinator: "הסל 'קופץ'... תעביר את הסל ברצף, בכחצי שנייה עד שנייה, והידיים מלוות אותו"):
        // the basket never changes hands in one frame - from his fellow's hands to his shoulder it goes in an arc over TKD seconds about
        // T.take, and from his hands down to its place beside the corner over PTD seconds from T.put, his hands with it as far as they
        // reach and then letting go. Until now it was in one place in one frame and in the other in the next
        const TKA = T.take - 0.6, TKB = T.take + 0.15, PTD = 0.9, uT = sm(TKA, TKB), uP = sm(T.put, T.put + PTD);
        const c0 = d.comps[0].G; c0.updateMatrixWorld(true);
        const pC = new Vector3(0.0, 1.55, 0.42).applyMatrix4(c0.matrixWorld), pB = BR.G.localToWorld((t < T.put ? BL : basketL(T.put - 0.001, H)).clone());
        const [px0, pz0] = [BKC().kx, BKC().kz + dz], pF = new Vector3(px0, hAt(px0, pz0, 30), pz0);
        // (at T.take he turns in one frame to his next way - the basket on his shoulder swings round with him in 0.18 s, not in that frame)
        if (t >= T.take && t < T.take + 0.2) { const dyw = Math.atan2(Math.sin(b.yaw - Math.PI), Math.cos(b.yaw - Math.PI)), yS = Math.PI + dyw * sm(T.take, T.take + 0.18) - b.yaw; pB.sub(BR.G.position).applyAxisAngle(new Vector3(0, 1, 0), yS).add(BR.G.position); }
        if (t < TKB) { MB.position.lerpVectors(pC, pB, uT); MB.position.y += 0.3 * Math.sin(Math.PI * uT); MB.rotation.y = c0.rotation.y + Math.atan2(Math.sin(b.yaw - c0.rotation.y), Math.cos(b.yaw - c0.rotation.y)) * uT; MB.visible = uT > 0 ? true : c0.visible; }
        else if (t < T.put) { MB.position.copy(pB); MB.rotation.y = b.yaw; MB.visible = BR.G.visible; }
        else { MB.position.lerpVectors(pB, pF, uP); MB.rotation.y = 2.62; MB.visible = true; }
        // the bringer's hands: the right to the rim as the basket comes (on the shoulder too), the left from the lowering; both go down
        // with it at T.put and let go as it passes out of their reach
        const rel = 1 - sm(T.put + 0.3, T.put + 0.75);
        const offP = t >= T.put ? BR.G.worldToLocal(MB.position.clone()).sub(basketL(T.put - 0.001, H)) : null;
        for (const sd of [1, -1]) {
          const s = (sd === SHS ? sm(TKA + 0.15, TKB) : sm(T.wave0 - 0.15, T.wave0 + 0.3)) * rel;   // (היד שבצד הסל - מן הנטילה; השנייה - מן ההורדה)
          const aS = sd === SHS ? SHS * SHA * (1 - sm2(clamp2((t - (T.wave0 - 0.4)) / 0.7, 0, 1))) : 0;   // BASKET_BODY_702: על הכתף - השפה שמלפנים ומבחוץ
          const W = (t < T.put ? BL : basketL(T.put - 0.001, H)).clone().add(kV.copy(H.WO[sd]).sub(B0).applyAxisAngle(kUp, aS));
          if (offP) W.add(offP);
          blendArm(BR.arms[sd], s, W, aS ? kQ.setFromAxisAngle(kUp, aS).multiply(H.qO[sd]).clone() : H.qO[sd], POLE_HOLD[sd], H.pO[sd]);
        }
        if (BR.tilt) BR.tilt(SHS * SHT * uT * (1 - sm(T.wave0 - 0.35, T.wave0 + 0.2)));   // BASKET_BODY_702
        // the priest: waiting at the corner; to before him for the waving (from 1.6 s before it); back after he sets it down
        const on = t >= T.nik - 1; PR.G.visible = on;   // BIK_END_702 (M-059): עד סוף ההדגמה (עד כאן הוא והסל נעלמו ב־T.end, והכתובית נמשכה עוד כשלוש שניות)
        if (!on) return;
        const b0 = t >= T.put ? { x: BKC().bx, z: BKC().bz + dz, yaw: 2.62 } : b;   // BIK_BOW_702
        const wait = [BKC().px, BKC().pz + dz, 0.35], fx = Math.sin(b0.yaw), fz = Math.cos(b0.yaw), there = [b0.x + fx * H.d, b0.z + fz * H.d, b0.yaw + Math.PI];
        const go = sm(T.wave0 - 1.6, T.wave0 - 0.4) * (1 - sm(T.put + 0.2, T.put + 1.4)), mv = go > 0 && go < 1;
        let dy = there[2] - wait[2]; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
        // BIKKURIM_N1: to the waving past the cover slab's west side (it lies at x 38.5-39.5, z 25.3-26.3 in the court's frame) - not across it
        const WM = [BKC().wx, BKC().wz + dz], g1 = clamp2(go / 0.6, 0, 1), g2 = clamp2((go - 0.6) / 0.4, 0, 1);
        const px = go < 0.6 ? lerp2(wait[0], WM[0], g1) : lerp2(WM[0], there[0], g2), pz = go < 0.6 ? lerp2(wait[1], WM[1], g1) : lerp2(WM[1], there[1], g2);
        PR.G.position.set(px, hAt(px, pz, 30) + (mv ? Math.abs(Math.sin(t * 9)) * 0.03 : 0), pz); PR.G.rotation.y = wait[2] + dy * go;
        PR.G.updateMatrixWorld(true);
        const qB = BR.G.getWorldQuaternion(kQ.clone()), qPinv = PR.L.getWorldQuaternion(new Quaternion()).invert();
        const sP = sm(T.wave0 + 0.1, T.wave0 + 0.7) * rel;
        for (const sd of [1, -1]) {
          const Wb = (t < T.put ? BL : basketL(T.put - 0.001, H)).clone().add(kV.copy(H.WP[sd]).sub(B0));
          const Wl = PR.L.worldToLocal(BR.G.localToWorld(Wb)), ql = qPinv.clone().multiply(qB.clone().multiply(H.qP[sd]));
          blendArm(PR.arms[sd], sP, Wl, ql, POLE_HOLD[sd], H.pP[sd]);
        }
      };
      // ===== BIK_PLUS_487: the additions' frame (after the old one has placed everything)
      BK.wealth = "poor";
      const WMt = { willow: tm_wickerMat(), gold: tm_vgold(ctx2.M && ctx2.M.gold, { side: DoubleSide }), silver: tm_silver({ side: DoubleSide }) };   // SILVER_SEEN_702; WICKER_702: וגם המצופות - קלועות
      WMt.gold.vertexColors = WMt.silver.vertexColors = true;
      let wealthPainted = null;
      const paintWealth = (d) => {
        if (wealthPainted === BK.wealth) return;
        wealthPainted = BK.wealth;
        const rich = BK.wealth === "rich", put = (B, m) => { for (const o of (B && B.userData.walls) || []) o.material = m; };
        put(d.myBasket, rich ? WMt.gold : WMt.willow);   // "קלתות של כסף ושל זהב" - the Bartenura: "קפות מצפות כסף וזהב"; "סלי נצרים של ערבה קלופה"
        d.comps.forEach((F, i) => { const B = F.L.children.find((o) => o.userData && o.userData.walls); put(B, rich ? (i % 2 ? WMt.silver : WMt.gold) : WMt.willow); });
      };
      const _pv = new Vector3(), _pq = new Quaternion(), PS2 = { dpAt: null };
      const yawTo = (F, x, z) => Math.atan2(x - F.G.position.x, z - F.G.position.z);
      const angLerp = (a, b2, u) => { const d2 = Math.atan2(Math.sin(b2 - a), Math.cos(b2 - a)); return a + d2 * u; };
      const standAt = (F, x, z, yaw, walking, t) => { let y = z > RPb.zf - 0.5 ? hAt(x, z, RPb.yf + 4) : z > 330 ? RPb.yAt(z) : hAt(x, z, 30);
        y = bikEaseY(F.G.userData, x, y, z, t);   // BIK_SMOOTH_603: כמו ב־placeF - הגובה בהדרגה, לא בבת אחת (אותם שדות, כי שתיהן מזיזות את אותה דמות); BIK_SLOPE_701
        F.G.position.set(x, y + (walking ? Math.abs(Math.sin(t * 9)) * 0.035 : 0), z); F.G.rotation.y = yaw; F.G.visible = true; };
      // the hands of a figure of the kit before its chest, palms up (as the waving's "b": the fingers forward)
      const palmsUp = (F, s, y, d0) => {
        if (!F.arms) return;
        for (const sd of [1, -1]) {
          const q2 = handQ(sd, new Vector3(-sd * Math.sin(0.06), 0, Math.cos(0.06)), new Vector3(-sd * Math.sin(0.14), Math.cos(0.14), 0));
          blendArm(F.arms[sd], s, new Vector3(sd * 0.16, y, d0), q2, POLE_HOLD[sd], "flat");
        }
      };
      const plus = (d, b, t) => {
        paintWealth(d);
        const MB = d.myBasket, BR = d.bringer, dz = altDzB(), sm = (a, b2) => sm2(clamp2((t - a) / (b2 - a), 0, 1));
        // ג: the decoration - "הגיעו קרוב לירושלים, שלחו לפניהם ועטרו את בכוריהם": round each basket, one fruit after another (the intro's
        // seconds -9 .. -6), and so to the end; a run from a later moment (a chip) - there already
        const baskets = [MB].concat(d.comps.map((F) => F.L.children.find((o) => o.userData && o.userData.deco)).filter(Boolean));
        for (const B of baskets) {
          const DC = B.userData.deco; if (!DC) continue;
          const u0 = BK.pre ? (t + BK.pre - 3.6) / 3.0 : 1;
          DC.visible = u0 > 0;
          DC.children.forEach((f, i) => { const u = clamp2(u0 * 1.4 - i / DC.children.length * 0.4, 0, 1); f.scale.setScalar(Math.max(0.001, sm2(u))); });
        }
        // ב: the officers come down the ramp to meet them and stand at its foot, west of the way up; the craftsmen stand east of it, toward them
        {
          const tt = BK.pre ? t + BK.pre : 99, show = BK.pre > 0 && t < 7.5;
          d.offs.forEach((F, i) => {
            if (!show) { F.G.visible = false; return; }
            const xs = -3.4 - i * 1.5, zE = RPb.zf + 1.0 + (i % 2) * 0.8, zS = RPb.zf - 26 - i * 1.6, u = sm2(clamp2((tt - 5.4 - i * 0.25) / 3.6, 0, 1)), z = lerp2(zS, zE, u);
            standAt(F, xs, z, 0, u > 0 && u < 1, t);
            // BIK_GREET_488: down the ramp toward them (their faces to them all the way), and at its foot turned to the bringer, a bow and
            // the right hand out to him
            F.G.rotation.y = u < 1 ? 0 : angLerp(0, yawTo(F, BR.G.position.x, BR.G.position.z), sm2(clamp2((tt - 9.0) / 0.5, 0, 1)));
            const gr = tt > 9.2 && tt < 12 ? Math.sin(Math.PI * clamp2((tt - 9.2) / 2.8, 0, 1)) : 0;
            if (F.L) F.L.rotation.x = 0.16 * gr;
            if (F.arms) blendArm(F.arms[-1], gr, new Vector3(-0.2, 1.95, 0.62), null, POLE_HOLD[-1], "rest");
          });
          {   // the plates: over the officers as they come down and stand; over the craftsmen as they greet
            const T1 = d.tagOffs, T2 = d.tagCrafts, o0 = d.offs[1] && d.offs[1].G, c0 = d.crafts[1] && d.crafts[1].G;
            T1.visible = show && tt > 5.6 && !!o0 && o0.visible; if (T1.visible) T1.position.set(o0.position.x, o0.position.y + 3.9, o0.position.z);
            T2.visible = show && tt > 8.6 && !!c0 && c0.visible; if (T2.visible) T2.position.set(c0.position.x + 0.8, c0.position.y + 3.9, c0.position.z + 0.75);
          }
          d.crafts.forEach((F, i) => {
            if (!show) { F.G.visible = false; return; }
            const x = 3.6 + (i % 2) * 1.6, z = RPb.zf + 2.6 + i * 1.5;
            standAt(F, x, z, -Math.PI / 2, false, t);
            F.G.rotation.y = yawTo(F, BR.G.position.x, BR.G.position.z);
            if (F.L) F.L.rotation.x = tt > 9.4 && tt < 11 ? 0.18 * Math.sin(Math.PI * clamp2((tt - 9.4) / 1.6, 0, 1)) : 0;   // a little bow as he greets them
          });
        }
        // ד: in the court the doves are taken off the back of his basket: a priest steps to his side (the basket's side) as he comes; they go
        // up into his hands, and he stands with them ("היו עולות")
        {
          const DP = d.dovePr, DV = MB.userData.doves, td = T.dove;
          const onP = t >= td - 2.2 && t < T.read0 + 0.4;
          if (DV) { DV.position.set(0, 0, 0); DV.rotation.set(0, 0, 0); DV.visible = true; if (DV.userData.cord) DV.userData.cord.visible = true; }
          if (!onP) { DP.G.visible = false; if (DV && t >= T.read0 + 0.4) DV.visible = false; }
          else {
            // BIK_PLUS_487: he comes up behind him (the doves hang at the basket's back) and walks after him a moment, takes them, and
            // stands with them as he goes on; till then he waited at the lane's side
            const fw = [Math.sin(b.yaw), Math.cos(b.yaw)], sd = [SHS * Math.cos(b.yaw), -SHS * Math.sin(b.yaw)];   // his forward and the basket's side (BIK_FACE_702)
            const W2 = wayNow(td - 1.6), q0 = W2 ? at2(W2[0], clamp2((td - 1.6 - W2[1]) / Math.max(1e-3, W2[2] - W2[1]), 0, 1)) : [b.x, b.z, b.yaw];
            const wait = [q0[0] + SHS * Math.cos(q0[2]) * 2.6, q0[1] - SHS * Math.sin(q0[2]) * 2.6];   // at the basket's side of the lane, where he will pass
            const behind = (bx, bz) => [bx - fw[0] * 1.05 + sd[0] * 0.3, bz - fw[1] * 1.05 + sd[1] * 0.3];
            let x, z, yw, walking;
            if (t < td - 1.6) { x = wait[0]; z = wait[1]; yw = Math.atan2(q0[0] - x, q0[1] - z); walking = false; }
            else if (t < td + 0.6) { const u = sm2(clamp2((t - (td - 1.6)) / 0.7, 0, 1)), bh = behind(b.x, b.z); x = lerp2(wait[0], bh[0], u); z = lerp2(wait[1], bh[1], u); yw = b.yaw; walking = true; }
            else { if (!PS2.dpAt || PS2.dpAt.td !== td) { const bh = behind(b.x, b.z); PS2.dpAt = { td, x: bh[0], z: bh[1], yaw: b.yaw }; } x = PS2.dpAt.x; z = PS2.dpAt.z; yw = PS2.dpAt.yaw; walking = false; }
            if (t < td + 0.6) PS2.dpAt = null;
            standAt(DP, x, z, yw, walking, t);
            DP.G.updateMatrixWorld(true);
            const hs = sm(td - 0.5, td), hy = lerp2(2.05, 1.62, sm(td + 0.8, td + 1.6));
            palmsUp(DP, hs, hy, 0.42);
            if (DV && t >= td) {   // the doves: from the basket's back into his hands (0.6 s, a little arc), and there - their middle on his palms
              const k = sm(td, td + 0.6);
              MB.updateMatrixWorld(true);
              // DOVES_702: ובידיו הם זקופים - הגב למעלה (סיבוב סביב אמצעם)
              const c = _pv.set(doveAt[0], doveAt[1], doveAt[2]), end = MB.worldToLocal(DP.L.localToWorld(new Vector3(0, hy + 0.075, 0.44))), a7 = k * (Math.PI / 2 - 0.1);
              DV.rotation.x = a7; DV.position.copy(c).lerp(end, k); DV.position.y += 0.25 * Math.sin(Math.PI * k);
              { const cy = Math.cos(a7), sy = Math.sin(a7); DV.position.x -= c.x; DV.position.y -= c.y * cy - c.z * sy; DV.position.z -= c.y * sy + c.z * cy; }
              if (DV.userData.cord) DV.userData.cord.visible = k < 0.02;
            }
          }
        }
        // ה: "התקינו שיהו מקרין": the priest at the corner faces him while he reads (he reads after him)
        if (d.priest.G.visible && t >= T.read0 - 0.3 && t < T.wave0 - 1.6) {
          const PR = d.priest, f0 = PR.G.rotation.y, f1 = yawTo(PR, BR.G.position.x, BR.G.position.z);
          PR.G.rotation.y = angLerp(f0, f1, sm(T.read0 - 0.3, T.read0 + 0.4) * (1 - sm(T.wave0 - 2.2, T.wave0 - 1.6)));
        }
        // ו: the end - the poor man's basket with its fruits to the priest; the rich man's fruits out of his kalat into the priest's hands, and
        // the kalat back to him; then he goes out (T.exit0) - with his kalat, or without his basket
        {
          const PR = d.priest, FR = MB.userData.fruits, rich = BK.wealth === "rich";
          if (FR) { FR.position.set(0, 0, 0); FR.visible = true; }
          if (t >= T.epi && PR.G.visible !== undefined) {
            const cr = BKC(), pF = new Vector3(cr.kx, hAt(cr.kx, cr.kz + dz, 30), cr.kz + dz);
            const w0 = [cr.px, cr.pz + dz], st = [pF.x - 0.95, pF.z - 0.55], go = sm(T.epi, T.lift0 - 0.2);
            const x = lerp2(w0[0], st[0], go), z = lerp2(w0[1], st[1], go);
            standAt(PR, x, z, go < 1 ? angLerp(0.35, Math.atan2(pF.x - x, pF.z - z), go) : Math.atan2(pF.x - x, pF.z - z), go > 0 && go < 1, t);
            PR.G.updateMatrixWorld(true);
            const up = sm(T.lift0, T.lift1), hold = PR.L.localToWorld(new Vector3(0, 1.53, 0.5));   // (the basket's foot on his palms)
            if (PR.arms) palmsUp(PR, sm(T.lift0 - 0.5, T.lift0), lerp2(0.75, 1.55, up), lerp2(0.62, 0.5, up));
            if (!rich) {   // the basket itself up into his hands
              MB.position.copy(pF).lerp(hold, up); MB.rotation.y = PR.G.rotation.y; MB.visible = true;
            } else {
              MB.position.copy(pF); MB.visible = true;
              if (FR) { MB.updateMatrixWorld(true); const w = MB.localToWorld(new Vector3(0, 0, 0)).lerp(hold.clone().sub(new Vector3(0, 0.3, 0)), up); FR.position.copy(MB.worldToLocal(w)); }
              // the kalat to him: up from the floor into his left hand at his side, and so out
              // KALAT_702 (סריקת ההדגמות, M-057): הוא חוזר אל הקלת, מתכופף אליה, אוחז בשפתה ומרים אותה (עד כאן היא עלתה מן הרצפה אל ידו מעצמה)
              const kk = sm(T.ret0, T.ret1), kd = sm(T.ret0 - 0.6, T.ret0);
              if (kd > 0) {
                const st7 = kd * (1 - sm(T.ret0 + 0.1, T.ret1)); if (BR.B) { BR.B.rotation.x = 1.12 * st7; BR.B.position.set(0, BR.WY - 0.12 * st7, -0.16 * st7); }
                BR.G.updateMatrixWorld(true);
                const sideW = BR.G.localToWorld(new Vector3(0.42, 1.05, 0.12)), to = new Vector3(BR.G.position.x - pF.x, 0, BR.G.position.z - pF.z).normalize().multiplyScalar(LIP.R);
                if (kk > 0) { MB.position.copy(pF).lerp(sideW, kk); MB.position.y += 0.2 * Math.sin(Math.PI * kk); MB.rotation.y = angLerp(2.62, BR.G.rotation.y, kk); }
                if (FR) { MB.updateMatrixWorld(true); FR.position.copy(MB.worldToLocal(hold.clone().sub(new Vector3(0, 0.3, 0)))); }
                if (BR.arms) { const A = BR.arms[1], h = BR.G.localToWorld(new Vector3(0.42, 1.05 + LIP.y, 0.12)); h.lerp(MB.position.clone().add(to).setY(MB.position.y + LIP.y), 1 - kk); blendArm(A, kd, A.up.parent.worldToLocal(h), hangOf(A).q, POLE_HANG[1], "grip"); }
              } else if (BR.B && !BR.bowed) { BR.B.rotation.x = 0; BR.B.position.set(0, BR.WY, 0); }
            }
          }
          // BIK_END_603 (סעיף 51): הסל של העני ניתן לכהן (ביכורים ג, ח) - הוא נשאר בידיו עד סוף ההדגמה (BIK_END_702), ולא נופל לרצפה

        }
      };
      // BIK_OX_701 (דיווח משתמש, 23.12.2026: ״בהדגמת הבאת ביכורים, בכניסה לעזרה המביא עובר דרך השור״; נמדד: ברחבה שלפני השער, ובשיטת תפארת ישראל בראש
      // המעלות שבתוך השער, מרחקו מגוף השור אפס): השור והמביא עולים בכבש שניהם, כל אחד בקצב שלו, והשור - שמאט בכבש ובשער ופונה שם - נפגש בו. עכשיו המביא
      // הולך אחריו (״והשור הולך לפניהם״, ביכורים ג, ג): כשהשור לפניו הוא ממתין לו, ואחר כך משלים את הדרך. הטבלה: לכל רגע - הרגע בדרכו שבו הוא נמצא
      let bkT = null, bkK = "", bkTT = null;
      const bringT = (t) => {
        const a0 = T.ezn0 + 1.4, a1 = T.corner; if (!(t > a0 && t < a1)) return t;
        const W = SW();
        if (bkTT !== T || bkK !== swK || !bkT) {
          bkTT = T; bkK = swK; bkT = null;
          try {
            const tb = oxTables(), dt = 1 / 30, n = Math.ceil((a1 - a0) / dt), R = new Float64Array(n + 1);
            const man = (tm) => { const c = wayNow(tm) || W[0]; return at2(c[0], clamp2((Math.min(tm, c[2]) - c[1]) / Math.max(1e-3, c[2] - c[1]), 0, 1)); };
            const oxAtT = (tm) => { const S2 = oxS(tm), O = oxWay(tb, S2.w); if (!O) return null; const p = O.pt(S2.s), q = O.pt(S2.s + 0.6), r = O.pt(S2.s - 0.6), l = Math.hypot(q[0] - r[0], q[1] - r[1]) || 1; return [p[0], p[1], (q[0] - r[0]) / l, (q[1] - r[1]) / l, S2.v || 0]; };
            const hit = (m, o) => { const dx = m[0] - o[0], dz = m[1] - o[1], al = dx * o[2] + dz * o[3], la = Math.abs(dx * o[3] - dz * o[2]); return la < (o[4] < 0.05 ? 1.05 : 1.5) && al > -3.4 && al < 3.1; };
            let tau = a0;
            for (let i = 0; i <= n; i++) {
              const tm = a0 + i * dt, o = oxAtT(tm);
              if (i) {
                const want = Math.min(tm, tau + dt * (tau < tm - 1e-3 ? 1.7 : 1));
                if (!o || tm - tau > 5) tau = want;   // (לא נתקע לעולם)
                else if (!hit(man(want), o)) tau = want;
                else if (hit(man(tau), o)) tau = Math.max(a0, tau - dt * 0.8);   // השור פונה אליו: הוא נסוג מעט
              }
              R[i] = tau;
            }
            const w = 6, Q = new Float64Array(n + 1);   // (מוחלק: חמישית שנייה לכל צד)
            for (let i = 0; i <= n; i++) { let q = 0, c = 0; for (let j = Math.max(0, i - w); j <= Math.min(n, i + w); j++) { q += R[j] - (a0 + j * dt); c++; } Q[i] = Math.min(a0 + i * dt, a0 + i * dt + q / c); }
            bkT = { a0, dt, n, Q };
          } catch (e) { bkT = { a0, dt: 1, n: 0, Q: null }; console.warn("[bikkurim]", e && e.message); }
        }
        if (!bkT.Q) return t;
        const f = clamp2((t - bkT.a0) / bkT.dt, 0, bkT.n), i = Math.min(bkT.n - 1, Math.floor(f)); return bkT.Q[i] + (bkT.Q[i + 1] - bkT.Q[i]) * (f - i);
      };
      const apply = (t) => {
        bikNow = t; const d = build(), W = SW(), tB = bringT(t), cur = wayNow(tB) || W[0];
        const b = placeF(d.bringer, cur[0], cur[1], cur[2], cur[3], Math.min(tB, cur[2]), cur[4], 0, 0);
        d.bringer.L.rotation.x = 0;
        // the companions: behind him on the ramp and through the women's court; in Israel's court they stand
        d.comps.forEach((F, i) => {
          // COMPS_START_701 (הסריקה הכללית, 23.12.2026): ברגע שהתהלוכה יצאה, כל שני מלווים החליפו צד וקפצו קדימה, ועמדו זה בתוך זה עד שהגיע תורם ללכת
          // (הצד של ההולך - הפוך מזה של העומד בפתיחה, וכולם התחילו מנקודה אחת). עכשיו כל אחד יוצא מן המקום שבו עמד, ונכנס לשורה בפסיעותיו הראשונות
          const cx0 = (i % 2 ? -1 : 1) * 1.1, cz0 = RPb.zf + 5 + 1.3 + Math.floor(i / 2) * 1.4;
          if (t < 0) { standAt(F, cx0, cz0, Math.PI, false, t); return; }   // BIK_PLUS_487: the intro - beside and behind him, not two in one place
          // BIKKURIM_N9: they follow him over the mount to the soreg's opening and wait there, in the chel's outer side, on the mount's level
          // ("יש לו רשות לתתם לעבדו וקרובו בכל הדרך עד שמגיע להר הבית")
          const lag = 0.7 + i * 0.55, tt = t - lag, w = wayNow(Math.min(tt, T.ezn0 - 0.02)) || W[0];
          if (tt >= T.ezn0) {   // over the mount they come to the chel's outer side, south of the soreg, and stand there facing north
            // (MOUNT_SEEN_430: from where the way over the mount left each of them - its end, his side of it)
            const u = sm2(clamp2((tt - T.ezn0) / 1.4, 0, 1)), sx = (tyt() ? BKW.geo().gx : BKW.geo().ex) - 4.6 - (i % 2) * 1.8, sz = 90 + Math.floor(i / 2) * 2.2, E = mountP()[mountP().length - 1], x0 = E[0] - (i % 2 ? 1 : -1) * 1.1;
            F.G.position.set(lerp2(x0, sx, u), 0, lerp2(E[1], sz, u)); F.G.rotation.y = Math.PI; F.G.visible = true; return;
          }
          if (w[3] === "hide") { F.G.visible = false; return; }
          const pw = placeF(F, w[0], w[1], w[2], w[3], Math.min(tt, w[2]), w === W[1] ? null : w[4], (i % 2 ? 1 : -1) * 1.1, 0);   // COMPS_START_701: בסף השער רק מביא הביכורים פונה לאחור לקבל את הסל (עד כאן גם המלווים הסתובבו שם לחמישית שנייה, והחליפו צד)
          if (w === W[0]) { const kj = sm2(clamp2((tt - w[1]) / 1.2, 0, 1)); if (kj < 1) standAt(F, lerp2(cx0, pw.x, kj), lerp2(cz0, pw.z, kj), Math.PI, tt > w[1], t); }   // COMPS_START_701
        });
        // OX_B2 / OX_IN_B2: the ox before them all - up the ramp, (unseen) across the mount, through the women's court and the steps, ahead of
        // them; from the Nikanor gate to its place by the rings, where it stands until the end. OX_K: one smooth way (oxPose, above)
        oxPose(d.ox, t);
        // the flute before them up to the mount ("עד שמגיעין להר הבית")
        // (MOUNT_SEEN_430: at the gate he steps aside, west of the way in, and stands there until they are in the stoa - until now he vanished
        // where he stood, before the eye)
        { const tt = t + 0.9, w = W[0];
          if (tt < w[2]) placeF(d.flute, w[0], w[1], w[2], "ramp", tt, Math.PI, 0.8, 0);
          else if (t < T.take + 3.2) { const u = sm2(clamp2((tt - w[2]) / 1.1, 0, 1)), x = lerp2(-0.8, -4.4, u), z = lerp2(336, 338.4, u); d.flute.G.position.set(x, RPb.yAt(z), z); d.flute.G.rotation.y = Math.PI; d.flute.G.visible = true; }
          else d.flute.G.visible = false; }
        // his basket: with the first companion up the ramp; on his own shoulder from the gate; lowered and waved; set down
        const MB = d.myBasket; MB.visible = !!d.bringer.G.visible || t >= T.put; MB.rotation.set(0, 0, 0);
        const c0 = d.comps[0].G;
        if (t < T.take) { c0.updateMatrixWorld(true); MB.position.set(0, 0, 0); MB.visible = c0.visible; const v = new Vector3(0.0, 1.55, 0.42).applyMatrix4(c0.matrixWorld); MB.position.copy(v); MB.rotation.y = c0.rotation.y; }
        else if (t < T.wave0) {
          // BASKET_503 (הסריקה 12.2026, ב2 27: הסל שעל הכתף חפף לראשו של המביא; הערות יוני, ב2 51: ״הסל והפירות כאילו קופצים לכיוון הדמויות״):
          // על כתפו השמאלית, מעל הכתף ומעט החוצה; ובשנייה הראשונה הוא עובר מידי חברו אל כתפו (לא בקפיצה)
          const sh = new Vector3(SHS * 0.5, 2.72, -0.08); d.bringer.G.updateMatrixWorld(true); const pS = sh.applyMatrix4(d.bringer.G.matrixWorld);
          const u = clamp2((t - T.take) / 1.0, 0, 1);
          if (u < 1) { c0.updateMatrixWorld(true); const pC = new Vector3(0.0, 1.55, 0.42).applyMatrix4(c0.matrixWorld), e = u * u * (3 - 2 * u); MB.position.copy(pC.lerp(pS, e)); MB.position.y += Math.sin(Math.PI * u) * 0.25; }
          else MB.position.copy(pS);
          MB.rotation.y = b.yaw; MB.visible = d.bringer.G.visible;
        }
        else if (t < T.put) {   // held by its rims before him, and waved - forward and back, up and down (the priest's hand under it)
          const k = clamp2((t - T.wave0) / (T.wave1 - T.wave0), 0, 1), w8 = t < T.wave1 ? Math.sin(k * Math.PI * 8) : 0, w4 = t < T.wave1 ? Math.sin(k * Math.PI * 4) : 0;
          const hv = new Vector3(0, 1.62 + 0.12 * w4, 0.55 + 0.18 * w8); d.bringer.G.updateMatrixWorld(true); MB.position.copy(hv.applyMatrix4(d.bringer.G.matrixWorld)); MB.rotation.y = b.yaw; MB.visible = true;
        } else { const [px, pz] = [BKC().kx, BKC().kz + altDzB()]; MB.position.set(px, hAt(px, pz, 30), pz); MB.visible = t < T.end + 5; }
        // he bows
        const bowV = t > T.bow0 && t < T.bow1 ? Math.min(clamp2((t - T.bow0) / 1.6, 0, 1), clamp2((T.bow1 - t) / 1.4, 0, 1)) * (bowOK ? 1 : 0.5) : 0;   // BIK_BOW_702
        if (d.bringer.arms && KF) { if (!d.bringer.B) d.bringer.L.rotation.x = 0.55 * bowV; kApply(d, b, t); d.lev.visible = t >= T.nik - 0.8 && t < T.corner + 1; plus(d, b, t); bowF(d.bringer, bowV); return; }   // HANDS_K: the basket, the hands, the priest
        // the priest: waiting at the corner, then before him for the waving
        { const dz = altDzB(), on = t >= T.nik - 1; d.priest.G.visible = on;
          if (on) { const wv = t >= T.wave0 - 0.4 && t < T.put, px = wv ? b.x + Math.sin(b.yaw) * 1.05 : BKC().px, pz = wv ? b.z + Math.cos(b.yaw) * 1.05 : BKC().pz + dz;
            d.priest.G.position.set(px, hAt(px, pz, 30), pz); d.priest.G.rotation.y = wv ? b.yaw + Math.PI : 0.35; } }
        d.lev.visible = t >= T.nik - 0.8 && t < T.corner + 1;
        plus(d, b, t);
      };
      const keys = () => { const dz = altDzB(), cr = BKC(), C = [cr.bx + 1.1, cr.bz - 1.75 + dz];
        // SCAN_702 (A-037): העין שמדרום לקרן עמדה בתוך הכיור עצמו, ושפת הנחושת שלו חצתה את התמונה כקו אדום. עכשיו, כשהכיור שם, היא
        // עומדת לפניו (מצפונו), מעט נמוך יותר, באותה זווית; ובדרך אליה היא עוברת ממזרח לו
        const KL = SH.kiyorLayout, kr = KL && KL.B && KL.D ? KL.D / 2 + 1.2 : 0, inK = kr > 0 && Math.hypot(C[0] - 0.4 - KL.B[0], C[1] + 8.7 - KL.B[1]) < kr;
        const soX = C[0] + (inK ? 0.3 : -0.4), soD = inK ? Math.max(5, KL.B[1] - kr - C[1]) : 8.7, SO = [[soX, 17.4 + 5.1 * soD / 8.7 + (inK ? 0.3 : 0), C[1] + soD], [C[0] - 0.4, 16.8, C[1] + 0.2]];   // (SO - the corner from the south)
        return [
          // SCAN_702 (M-056): המבט נמוך יותר - האנשים נראים מעל הכתובית
          [0, [22, RPb.yf + 5.6, RPb.zf + 18], [0, RPb.yf - 1.8, RPb.zf + 2]], [2.2, [20, RPb.yAt(RPb.zf - 12) + 5.6, RPb.zf - 4], [0, RPb.yAt(RPb.zf - 18) - 1.4, RPb.zf - 18]], [3.4, [20, RPb.yAt(RPb.zf - 28) + 5.6, RPb.zf - 22], [0, RPb.yAt(RPb.zf - 34) - 1.4, RPb.zf - 36]], [T.gate - 0.4, [12, 6.4, 352], [0, 0.2, 338]],
          [T.take + 0.2, [4, 5.4, 343], [0, 1.4, 333]],   // (MOUNT_SEEN_430: nearer the gate's middle - the eye goes in through the opening after them, not through the wall beside it)
          // BIKKURIM_N9: the soreg's opening and the ramp (from the south, at the mount's level), the climb, the landing, the gate; then over the south wall onto the lane
          // (every x from the gate's: BKW.gx)
          ...(() => { const { gx: g, xb } = BKW.geo(), x0 = g + 1.3, x1 = 38, bx = (f) => x0 + (x1 - x0) * f;
            // MOUNT_SEEN_430: in the stoa, between its columns, before them as they come in; above the stoa's north side as they come out of
            // it; then over the mount after them, from the south-east and above, to the soreg (until now: one leap from the gate to the soreg)
            const MP = mountP(), tm0 = T.take + 0.2, tm1 = T.ezn0, Pm = (t) => at2(MP, (t - tm0) / (tm1 - tm0));
            let Lm = 0, Lx = 0; for (let i = 1; i < MP.length; i++) { const l = Math.hypot(MP[i][0] - MP[i - 1][0], MP[i][1] - MP[i - 1][1]); if (MP[i - 1][1] > 290.5) Lx += l; Lm += l; }
            const tX = tm0 + (tm1 - tm0) * Lx / Lm, follow = (t, dx, dy, dz, lx, lz) => { const q = Pm(t); return [t, [q[0] + dx, dy, q[1] + dz], [q[0] + lx, 1.5, q[1] + lz]]; };
            // SCAN_702 (A-035): מן הסטיו והלאה העין לפניהם ולצדם, ממזרח ומקרוב, כל הדרך אל הסורג (עד כאן מגובה שלושים אמה ומרחוק: הם נראו כנקודות)
            return [[tm0 + 0.9, [-4, 8, 296], [-2.5, 0.8, 318]], [tX - 0.4, [-2.5, 8.5, 280], [-4, 1.2, 299]], [tX + 0.25, [7, 10, 265.5], [-4.2, 1.4, 282]], [tX + 0.9, [15, 11.5, 255.5], [-4.4, 1.5, 265]],
              follow(tm0 + (tm1 - tm0) * 0.5, 18, 12, 8, -3, -5), follow(tm1 - 1.5, 17, 13, 12, -3, -9),
              ...(tyt() ? [[T.ezn0, [g + 26, 14, 122], [g + 1, 3, 92]], [T.ezn0 + 1.5, [g + 20, 14, 100], [g + 1, 4, 78]], [T.ezn0 + 5, [g + 16, 20, 100], [g + 1, 6, 74]]]
                : (() => { const { ex, rf } = BKW.geo(), { xT, xf } = rf;   // BIKKURIM_WAY_420: the soreg's opening, along the chel, the ramp's foot, up the ramp
                  const d = ex > xf ? -1 : 1;   // DALK_TYT_440: ahead of him - west when the Delek is east of the foot
                  // BIK_CLIMB_702 (סריקת ההדגמות, M-056): בכל העלייה בכבש העין עמדה שלושים אמה מהם, והכתובית מדברת על הגוזלות שמאחורי הסל. עכשיו היא מלווה אותו מדרום ומעט מאחוריו
                  const by = (t, dx, dy, dz) => { const tb = bringT(t), W2 = wayNow(tb), q = W2 ? at2(W2[0], clamp2((tb - W2[1]) / Math.max(1e-3, W2[2] - W2[1]), 0, 1)) : [xf, 77, 0], y = hAt(q[0], q[1], 30); return [t, [q[0] + dx, y + dy, q[1] + dz], [q[0] + 0.8 * Math.sign(xT - xf), y + 0.4, q[1] - 0.2]]; }, sx = -3.6 * Math.sign(xT - xf), F9 = [];
                  for (let t = T.ezn0 + 4.6; t < T.ezn1 - 2.4; t += 2) F9.push(by(t, sx, 5, 9.4));
                  return [[T.ezn0, [ex + d * 12, 14, 112], [ex, 0.6, 88]], [T.ezn0 + 1.5, [ex + d * 14, 11, 100], [ex + d * 4, 0.4, 80]], ...F9]; })()),
              ...(tyt() ? [[T.ezn1 - 2, [g + 18, 26, 102], [g + 5, 12, 75]], [T.ezn1, [g + 14, 24, 96], [g + 2, 14, 72]]] : [[T.ezn1 - 0.6, [g - 1.5, 21.5, 85], [g + 1.6, 13.6, 73]]]),
              // BIK_IN_488 (the user, 8.12.2026 13:46, a recording: "צריך טיפול של המבט אחרי הכניסה לעזרה, המבט עצמו לא נכנס"): the eye goes in
              // after them - behind them at the gate's mouth, through the gate at a man's height, and into the court along the south lane,
              // a little above them (until now it stayed outside, high over the south wall, and the gate's building stood between)
              [T.steps1 - 0.6, [g + (tyt() ? 6 : 2), 21, 80], [g + 1.3, 16.2, 70]], [T.steps1 + 0.6, [g + 1.3, 18.9, 74.6], [g + 1.3, 17.2, 64]],
              [T.nik - 0.2, [g + 1.3, 19.4, 68.4], [g + 3.6, 17.2, 59.5]],
              // BIK_OX_EYE_702 (M-055): העין נכנסת אחריו ועומדת ברחבה שממערב, לפני כנף הדלת: השור העומד והמביא הפונה אל המעבר נראים שניהם (עד כאן הכנף הפתוחה עמדה בינה לבין השור)
              ...(g + 3.3 < 38 && g + 9.3 >= 30 ? [[T.nik + 1.0, [g + 1.1, 21.0, 63.2], [g + 4.2, 16.6, 57.5]], [T.nik + 2.2, [g - 0.4, 21.6, 58.0], [g + 5.4, 16.2, 58.2]],
                [T.nik + 3.8, [g - 1.6, 21.8, 54.4], [g + 5.3, 16.0, 57.0]], [T.nik + 4.9, [g - 0.4, 21.6, 53.0], [g + 5.6, 16.6, 51.0]]]
              : [[T.nik + 1.0, [x0 - 3.2, 21.2, 63.6], [x0 + 3.6, 17, 59]], [T.nik + 2.6, [bx(0.3) - 4.5, 21.4, 64], [bx(0.3) + 2.5, 17, 59.6]], [T.nik + 5.2, [bx(0.62) - 4.5, 21.6, 64], [bx(0.62) + 2.5, 17, 59]]])].concat((() => {   // BIK_PLUS_487: then to where the doves are taken (378 ד)
                const W2 = wayNow(T.dove), q = W2 ? at2(W2[0], clamp2((T.dove - W2[1]) / Math.max(1e-3, W2[2] - W2[1]), 0, 1)) : [38.3, 45, Math.PI], y = hAt(q[0], q[1], 30);
                const E = [q[0] + 4.2, y + 3.6, q[1] + 4.8], L = [q[0] + 0.2, y + 2.1, q[1] + 0.3];   // (nearer: the doves were too small to see)
                return [[T.dove - 0.5, E, L], [T.dove + 1.3, E, L]]; })()); })(),
          ...(inK ? [[T.corner - 0.7, [KL.B[0] + kr + 1.2, 21, KL.B[1] + 0.6], [C[0] + 0.4, 17.8, C[1] + 1.5]]] : []),
          [T.corner + 0.3, SO[0], SO[1]],   // BIK_PLUS_487: from the south, clear of the laver's machine (until now from the south-west, through it)
          // HANDS_K: the waving from his left side, at the hands' height - the four hands under the basket, the two men whole to the waist
          ...(KF ? (() => { const yE = 2.62, fx = Math.sin(yE), fz = Math.cos(yE), lx = Math.cos(yE), lz = -Math.sin(yE), bx = cr.bx + fx * 0.78, bz = cr.bz + dz + fz * 0.78, y0 = hAt(cr.bx, cr.bz + dz, 30);
            // BIK_PLUS_487: from his RIGHT side (the left one was in the laver's machine); the putting down and the bowing from the south
            const E = [bx - lx * 3.7, y0 + 2.4, bz - lz * 3.7], Lk = [bx, y0 + 2.05, bz];
            return [[T.wave0 - 0.2, E, Lk], [T.wave1 + 0.4, E, Lk], [T.put, SO[0], SO[1]]]; })()
            : [[T.wave0 + 0.6, SO[0], SO[1]], [T.put, SO[0], SO[1]]]),
          [T.bow1, SO[0], SO[1]], [T.exit0 - 0.2, SO[0], SO[1]], [T.end, [soX, SO[0][1] + 2, C[1] + soD - 0.3], [C[0] - 0.2, 17.2, C[1] + 0.5]]   /* (higher; the laver stands just south of SO) */
        ]; };
      const caps = () => [
        [0, "״והשור הולך לפניהם, וקרניו מצופות זהב, ועטרת של זית בראשו״ (ביכורים ג, ג); ״החליל מכה לפניהם עד שמגיעין להר הבית״ (ג, ד) — עולים בכבש שלפני שער חולדה"],
        [3.6, "״יש לו רשות לתנם לעבדו וקרובו בכל הדרך עד שמגיע להר הבית״ (רמב״ם ביכורים ג, יב)"],   // QUOTES_Q: רמב״ם ביכורים ג, יב (336:53): 'לתנם'
        [T.gate, "״הגיעו להר הבית, אפלו אגריפס המלך נוטל הסל על כתפו ונכנס, עד שמגיע לעזרה״ (ביכורים ג, ד)"],   // QUOTES_Q: ביכורים ג, ד (50:29): 'אפלו'
        [T.take + 2.6, "על פני הר הבית אל שער הבכורות שבדרום העזרה — הוא והשור עולים יחד בכבש לבהמות (כבש לבהמות — מפי הגר״ח קניבסקי, כפי שהובא בחלמיש); ״הגוזלות שעל גבי הסלים, היו עולות״ (ביכורים ג, ה)"],
        // SCAN_702 (B-034): לשון הברטנורא על הגוזלות עברה לכאן, אל הדרך הארוכה בהר הבית (במקומה היו ארבעים מילים בארבע שניות)
        [T.take + 14, "״הגוזלות שעל גבי הסלים״ — הברטנורא: ״שהיו תולים מאחורי הסלים... ולא על גבי הסלים ממש, שלא יטנפום. והן קרבין עולות״ (ביכורים ג, ה)"],
        [T.nik - 1.4, "״הגיע לעזרה ודברו הלוים בשיר, ארוממך ה׳ כי דליתני ולא שמחת איבי לי״ (ביכורים ג, ד)"],
        [T.dove - 0.6, "״הגוזלות שעל גבי הסלים, היו עולות. ומה שבידם, נותנים לכהנים״ (ביכורים ג, ה); ״ומה שבידם״ — לרמב״ם הגוזלות שבידם, ולברטנורא הבכורים שבידם. הכהן המקבל, ומקומו — בחירת מודל"],
        [T.nik + 1.4, "השור נכנס עמם לעזרה ועומד — ״וכשם שטעונין תנופה כך טעונין קרבן שלמים״ (רמב״ם ביכורים ג, יב); הדרך בעזרה, ומקום עמידתו — בחירת מודל"],
        [T.read0, BK.reading === "rj" ? "״עודהו הסל על כתפו, קורא מהגדתי היום לה׳ אלהיך... רבי יהודה אומר עד ארמי אבד אבי״ (ביכורים ג, ו) — לרבי יהודה; ״התקינו שיהו מקרין את מי שיודע ואת מי שאינו יודע״ (ג, ז) — הכהן מקרא לפניו, והוא חוזר אחריו (מי המקרא — בחירת מודל)" : "״עודהו הסל על כתפו, קורא מהגדתי היום לה׳ אלהיך, עד שגומר כל הפרשה״ (ביכורים ג, ו) — לתנא קמא; ״התקינו שיהו מקרין את מי שיודע ואת מי שאינו יודע״ (ג, ז) — הכהן מקרא לפניו, והוא חוזר אחריו (מי המקרא — בחירת מודל)"],
        [T.wave0 - 0.4, BK.reading === "rj" ? "״הגיע לארמי אבד אבי, מוריד הסל מעל כתפו ואוחזו בשפתותיו, וכהן מניח ידו תחתיו ומניפו, וקורא מארמי אבד אבי עד שהוא גומר כל הפרשה״ (ביכורים ג, ו)" : "״מוריד הסל מעל כתפו ואוחזו בשפתותיו, וכהן מניח ידו תחתיו ומניפו״ (ביכורים ג, ו) — לתנא קמא, אחרי שגמר את הפרשה"],
        [T.put - 0.2, "״ומניחו בצד המזבח בקרן דרומית מערבית בדרומה של קרן, וישתחוה ויצא״ (רמב״ם ביכורים ג, יב)"],
        [T.epi + 0.4, BK.wealth === "rich" ? "״העשירים מביאים בכוריהם בקלתות של כסף ושל זהב... והסלים והבכורים נתנין לכהנים״ (ביכורים ג, ח); הברטנורא: ״וקלתות של עשירים מחזירים להן״ — הפירות לכהן, והקלת חוזרת לבעליה (איך מוציאים את הפירות — בחירת מודל)" : "״והעניים מביאין אותם בסלי נצרים של ערבה קלופה, והסלים והבכורים נתנין לכהנים״ (ביכורים ג, ח); הברטנורא: ״סלי עניים נתנים לכהנים... מכאן אמרו בתר עניא אזלא עניותא״"],
        [T.exit0 + 0.2, "״וחכמים אומרים, נותנין אותם לאנשי משמר, והם מחלקין ביניהם, כקדשי המקדש״ (ביכורים ג, יב). הדרך, הקצב, השור, הסל ופירותיו, העיטור, המלווים, היוצאים לקראתם ומקומם — בחירת מודל"]
      ];
      // BIK_PLUS_487 (378 א, ב, ג): THE INTRO - BIK_PRE written seconds before the old start, at the ramp's foot: "ולמשכים היה הממונה אומר"
      // (3:2); the decoration of the baskets (3:3, 3:9); the officers come out to meet them and the craftsmen greet them (3:3). Its time is
      // the demonstration's negative seconds (apply(t < 0)); a run from a later moment (a chip, the reading's switch) has none (BK.pre 0)
      const BIK_PRE = 12.5;
      const introKeys = () => { const yf = RPb.yf, zf = RPb.zf;
        return [[0, [16, yf + 7, zf + 22], [0, yf - 1.6, zf + 4]], [3.2, [16, yf + 7, zf + 22], [0, yf - 1.6, zf + 4]],   // SCAN_702 (M-056): המבט נמוך יותר
          [6.4, [4.8, yf + 4.6, zf + 10.6], [0, yf + 0.7, zf + 5.2]], [8.4, [13, yf + 6.5, zf + 16], [-2.5, yf - 1.2, zf - 2]], [BIK_PRE - 0.3, [13, yf + 6.5, zf + 16], [-2, yf - 1.6, zf + 1]]]; };
      const introCaps = () => [
        [0, "״ולמשכים היה הממונה אומר, קומו ונעלה ציון אל בית ה׳ אלהינו״ (ביכורים ג, ב)"],
        [3.4, "״הגיעו קרוב לירושלים, שלחו לפניהם ועטרו את בכוריהם״ (ביכורים ג, ג). ״רבי שמעון בן ננס אומר, מעטרין את הבכורים חוץ משבעת המינים. רבי עקיבא אומר, אין מעטרין את הבכורים אלא משבעת המינים״ (ג, ט); הברטנורא: ״והלכה כרבי עקיבא״. צורת העיטור — בחירת מודל"],
        [7.6, "״הפחות, הסגנים והגזברים יוצאים לקראתם... וכל בעלי אמניות שבירושלים עומדים לפניהם ושואלין בשלומם, אחינו אנשי המקום פלוני, באתם לשלום״ (ביכורים ג, ג). המקום, מספרם ולבושם — בחירת מודל"]
      ];
      const finish = () => { BK.run = false; BK.pre = 0; BK.focus = null; BG.visible = false; const sv = BK.saved; if (sv && sv.lg) sv.lg.visible = sv.labels; if (sv && sv.view && SH.viewLimits) SH.viewLimits.back(sv.view); if (BK.camLow0 === undefined) delete SH.camLow; else SH.camLow = BK.camLow0; BK.saved = null; };
      // CHIP_KEEPS_DEMO_T (fix-t, 23.11.2026; the coordinator: "מותר להתחיל מחדש מהשלב הרלוונטי (הקריאה), לא מההתחלה"): the run may begin
      // at a second of its timeline (BK.off) - the walk's keys and captions from there, shifted to its start; setReading uses it below
      const startFrom = (off0, end0) => {
        const Wk = SH.walk; if (!Wk) return false;
        if (typeof SH.stopDemos === "function") SH.stopDemos("bikkurimDemo");
        build(); T = mkT(BK.reading); prime();
        let lg = null; try { lg = ctx2.root.getObjectByName("labels"); } catch (_) {}
        BK.saved = { lg, labels: lg ? lg.visible : true, view: SH.viewLimits ? SH.viewLimits.get() : null };
        if (lg) lg.visible = false;
        if (SH.viewLimits) SH.viewLimits.include([0, RPb.yf - 2, RPb.zf + 30]);
        BK.camLow0 = SH.camLow; SH.camLow = RPb.yf - 3;
        T = mkT(BK.reading);
        const off = off0 > 0 ? off0 : 0, endAt = end0 > 0 ? end0 : 1e9;   // BIK_FOCUS_G4: endAt - a short demonstration of one part only (SH.bikkurim.focus)
        BK.off = off;
        BK.pre = off ? 0 : BIK_PRE;   // BIK_PLUS_487: the intro only from the start
        BG.visible = true; BK.run = true; apply(off - BK.pre);
        const capsT = () => caps().slice().sort((a, b) => a[0] - b[0]);   // BIK_PLUS_487: in the order of their time
        if (!off) { const sh = (a) => a.map(([t2, ...r2]) => [t2 + BIK_PRE].concat(r2)); Wk.run(introKeys().concat(sh(keys().filter((k) => k[0] <= endAt))), introCaps().concat(sh(capsT().filter((c) => c[0] <= endAt))), finish); return true; }
        const K = keys(), C = capsT();
        let i0 = 0, c0 = 0;
        for (let i = 0; i < K.length; i++) if (K[i][0] <= off) i0 = i;
        for (let i = 0; i < C.length; i++) if (C[i][0] <= off) c0 = i;
        Wk.run(K.slice(i0).filter((k) => k[0] <= endAt).map(([t, e, l]) => [Math.max(0, t - off), e, l]), C.slice(c0).filter((c) => c[0] <= endAt).map(([t, x]) => [Math.max(0, t - off), x]), finish);
        return true;
      };
      const start = () => startFrom(0);
      // BIK_FOCUS_G4 (the user 24.11.2026: "לחיצה על המתג תפעיל את ההדגמה בחלק זה בלבד ותשתנה לפי השיטה"): a short demonstration of ONE part, in the
      // method chosen - "read": from just before the reading to the putting down (the Tanna Kamma reads all and then waves; R. Yehuda waves at "ארמי אבד אבי"
      // and goes on reading); "wave": the waving alone (the priest's hand under the basket, or under the owners' hands)
      const focus = (part) => {
        if (BK.run && BK.focus && BK.focus.part === part && performance.now() - BK.focus.t < 400) return true;   // the chip's own switch just started it
        if (BK.run) { const Wk0 = SH.walk; if (Wk0 && Wk0.on) Wk0.stop(); else finish(); }
        T = mkT(BK.reading);
        // BIK_PLUS_487: "end" - from the bow to his going out (the rich man's kalat, or the poor man's basket - sh104)
        const a = part === "wave" ? T.wave0 - 1.8 : part === "end" ? T.bow0 - 0.4 : T.read0 - 0.8, z = part === "wave" ? T.wave1 + 0.9 : part === "end" ? T.end : T.put + 0.6;
        const ok = startFrom(Math.max(0, a), z); if (ok) BK.focus = { part, t: performance.now() }; return ok;
      };
      const stop = () => { if (!BK.run) return; const Wk = SH.walk; if (Wk && Wk.on) Wk.stop(); else finish(); };
      let sndB = -1;
      if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => {
        if (!BK.run) { sndB = -1; return; }
        const Wk = SH.walk, t = (Wk && typeof Wk.now === "function" ? Math.max(0, Wk.now()) : 0) + (BK.off || 0) - (BK.pre || 0);   // CHIP_KEEPS_DEMO_T: + BK.off; BIK_PLUS_487: - the intro
        try { apply(t); } catch (e) { if (!BK.warned) { BK.warned = true; console.warn("[bikkurim]", e && e.message); } }
        sndB = t;
      });
      const wk = () => (SH.demoStops || []).find((q2) => q2.id === "walk");
      (SH.demoStops || (SH.demoStops = [])).push({ id: "bikkurimDemo", running: () => BK.run, stop, pause: () => { const w = wk(); if (w) w.pause(); }, resume: () => { const w = wk(); if (w) w.resume(); }, paused: () => { const w = wk(); return !!(w && w.paused()); }, restart: () => { stop(); start(); } });
      // CHIP_KEEPS_DEMO_T: setReading while it runs - on from the same second, at most from the reading (until now: from the start)
      SH.bikkurim = { start, stop, at: (t) => { build(); T = mkT(BK.reading); prime(); BK.pre = t < 0 ? BIK_PRE : 0; BG.visible = true; apply(t); }, get T() { return T; }, get D() { return D; }, from: (t) => startFrom(t),   // (D: הבדיקות - הדמויות, השור והסל)   // (from: the checks' way to run it from a moment)
        // BIK_PLUS_487 (378 ו): "העשירים מביאים בכוריהם בקלתות של כסף ושל זהב, והעניים... בסלי נצרים של ערבה קלופה" - the switch (sh104); while it runs, from the end's moment
        get wealth() { return BK.wealth; }, setWealth: (m) => { const w = m === "rich" ? "rich" : "poor"; if (w === BK.wealth) return w; BK.wealth = w; if (BK.run && BK.focus) { focus(BK.focus.part); } else if (BK.run) { const Wk = SH.walk, now = (Wk && typeof Wk.now === "function" ? Math.max(0, Wk.now()) : 0) + (BK.off || 0) - (BK.pre || 0); stop(); startFrom(Math.max(0, Math.min(now, T.epi - 1.5))); } return w; }, keys, get reading() { return BK.reading; }, get off() { return BK.run ? BK.off || 0 : 0; }, get _k() { return { D, T, OXW, SW, KH: KF ? kHold() : null, kHoldOf, LIP, wallR }; }, get wave() { return KW.way; }, setWave: (m) => { const was = KW.way, r = setWave(m); if (BK.run && BK.focus && was !== r) focus(BK.focus.part); return r; }, focus,   /* HANDS_K: for the checks */ setReading: (r) => { BK.reading = r === "rj" ? "rj" : "tk"; if (BK.run && BK.focus) { focus(BK.focus.part); } else if (BK.run) { const Wk = SH.walk, now = (Wk && typeof Wk.now === "function" ? Math.max(0, Wk.now()) : 0) + (BK.off || 0) - (BK.pre || 0); stop(); startFrom(Math.max(0, Math.min(now, T.read0))); } return BK.reading; }, get on() { return BK.run; } };
    }
    // ---------- AQUEDUCTS_B2 (fix-b2, 22.11.2026 - the user's decisions 170 and 171 a): THE TWO WATER CHANNELS ----------
    // (1) the channel under the court from the shitin to the Kidron - Middot 3:2 (89:20): "ובקרן מערבית דרומית היו שני נקבים, כמין שני
    // חטמין דקין, שהדמים הנתנין על יסוד מערבי ועל יסוד דרומי, יורדין בהן ומתערבין באמה, ויוצאין לנחל קדרון": a covered channel under
    // the court's floor from the shitin south to the court's wall, down through its foundation, under the mount south-east to its eastern
    // wall, and out of an opening in the wall's foot, the water running down the slope toward the Kidron. (2) the channel from Ein Eitam -
    // Rashi, Yoma 31a (2157:1138): "עין עיטם - ממנו באה אמת המים לבית טבילת שער המים שעל החומה ולפי ענין המקראות נראה לי שהוא מעיין מי
    // נפתוח"; Rashi, Yoma 19a (2157:606): "מעיין משוך שם באמה מעין עיטם"; Yoma 31a (107:740): "עין עיטם גבוה מקרקע עזרה עשרים ושלש
    // אמות": from the west, on a low embankment outside the mount, into its western wall, under its surface, and up inside the court's
    // wall to the bath on the Water Gate (30-courts.js: x 32, y 40.3, z 67.5 - 24 amot over the court's floor). At the drawn part's western
    // end (x -340) a sign with an arrow. The hidden parts are seen through the ground by the places' features (as the mesibah's way, 30-courts.js
    // MESIBAH_303: ghosts drawn where they are hidden). The ways, the forms, the exit and the sign - model choices. Built after the first
    // seconds, or when a place's feature turns on (rays to the ground).
    await tm_yield();   // LOAD_SLICE_R10
    {
      const AQ = grp("aqueducts", true), XRK = [], XRE = [];
      const stoneM = new MeshStandardMaterial({ color: 0x9a8c74, roughness: 0.95 }), capM = new MeshStandardMaterial({ color: 0x857862, roughness: 0.95 });
      const waterM = tm_water(new MeshStandardMaterial({ color: 0x3f78ab, roughness: 0.12, metalness: 0.05, emissive: 0x16324c, emissiveIntensity: 0.3 }), { scale: 0.4 });   // WATER_420 (a little deeper: the sky is drawn in it now)
      const darkM = new MeshStandardMaterial({ color: 0x140d08, roughness: 1 });
      const gm = new Map(), ghostM = (m) => { let g = gm.get(m); if (!g) { g = m.clone(); g.transparent = true; g.opacity = 0.62; g.depthWrite = false; g.depthTest = true; g.depthFunc = GreaterDepth; gm.set(m, g); } return g; };
      const ghost = (m, list) => { const t = new Mesh(m.geometry, ghostM(m.material)); t.visible = false; t.renderOrder = 30; t.userData.noPick = true; t.raycast = () => {}; m.add(t); list.push(t); };
      const V = (a) => new Vector3(a[0], a[1], a[2]);
      // a straight piece from a to b: a box w x h along it (its local z), optionally a strip of water on its top or inside, optionally hidden (its ghost)
      const piece = (a, b, w, h, m, list) => { const A = V(a), B = V(b), L = A.distanceTo(B); if (L < 1e-3) return null; const o = new Mesh(new BoxGeometry(w, h, L), m); o.position.copy(A).add(B).multiplyScalar(0.5); o.lookAt(B); o.castShadow = o.receiveShadow = true; o.userData.noPick = true; AQ.add(o); if (list) ghost(o, list); return o; };
      const line = (P, w, h, m, list) => { for (let i = 1; i < P.length; i++) piece(P[i - 1], P[i], w, h, m, list); };
      let built = false, t0 = -1, seeK = false, seeE = false, nK1 = 0;
      const SHI = [40, 24.55], F0 = LV.KOH;   // the shitin (40-altar.js SHITIN_LABEL: mv's frame 40, 12.05 + the altar's 12.5)
      const EXZ = 300, WALL_E = 356, WALL_W = -150, EZ = 67.5, BATH = [((SH.southGates && SH.southGates.water) || 44) + 4, 41.45, 67.5], RX = BATH[0] + 1.7;   // AVTINAS_WEST_440: the bath on the gate's eastern half (30-courts.js: WATER_X + 4); it rises at RX - in the wall past the gate's opening (its side at WATER_X + 5), into the bath's rim   // SOUTH_SMALL_430: by the Water Gate where it stands (30-courts.js: WATER_X - 12; 32 until now)
      const R = {};
      const build = () => {
        if (built) return; built = true;
        const dz = (() => { const AP = SH.altarPlace; return AP && AP.dz && typeof AP.dz[AP.current] === "number" ? AP.dz[AP.current] : 12.5; })();
        const sx = SHI[0], sz = SHI[1] - 12.5 + dz;
        // ---- (1) to the Kidron: the ground outside the eastern wall first (rays, before anything of ours is there)
        const gX = groundAt(WALL_E + 2.5, EXZ, 20, -14), yX = gX + 0.7;
        const SP = [];   // the stream down the slope
        for (let k = 0; k <= 14; k++) { const x = WALL_E + 0.6 + k * 5, z = EXZ + Math.sin(k * 0.7) * 1.6, y = k ? groundAt(x, z, yX + 6, yX - k) : yX - 0.35; SP.push([x, y + 0.07, z]); }
        // AMAH_COURT_800 (amah-court.js): מן השיתין - צינור תחת הרצפה, אל הנקב שבדופן התעלה הגלויה (״ומתערבין באמה״); ומן הנקב שבכותל הדרומי - בתוך עוביו אל תחת החיל. עד כאן כל הדרך שבעזרה הייתה תחת הרצפה
        const AP8 = tm_amahPlan, K1 = [[sx, F0 - 0.25, sz], [sx, F0 - 0.8, sz]], K0 = [[sx, F0 - 0.8, sz], [43.1, F0 - 0.95, AP8.Z - 0.6]];   // the shaft under the shitin
        const K2 = [[AP8.X, F0 - 0.9, 65.3], [AP8.X, F0 - 1.1, 67.2], [AP8.X, -2.6, 67.3], [sx + 6, -2.6, 76],   // AQ_BURIED_420 (the user: "זה לא מוסתר!"): down INSIDE the court (z 57..58.5), then out under the chel's floor - until now it went down slanting through the Water Gate's passage (z 66..76), seen where Tiferet Yisrael's reading opens it for the steps inside the gate
           [150, -3.4, 140], [300, -4.6, 262], [WALL_E - 11, Math.max(-6, yX - 1), EXZ], [WALL_E - 1.0, yX - 0.05, EXZ]];   // KIDRON_VIEW_H: ends inside the wall (it stood out of its face, over the opening - a "pipe" on the wall)
        line(K1, 0.5, 0.5, capM, XRK);
        { const ring = new Mesh(new TorusGeometry(0.42, 0.07, 6, 18), stoneM); ring.rotation.x = Math.PI / 2; ring.position.set(sx, F0 - 0.08, sz); ring.userData.noPick = true; AQ.add(ring); ghost(ring, XRK); }   // MOUTH_N12: the amah's mouth under the shitin, a ring seen through the floor
        line(K0, 0.5, 0.5, stoneM, XRK);
        nK1 = XRK.length;   // the first ghosts (the shaft and the ring) are the mouth's own; the rest of the way is the Kidron card's
        line(K2, 1.1, 0.9, stoneM, XRK);
        R.shitin = [sx, F0, sz]; R.dz0 = dz; R.wallIn = K2[1].slice();   // AZARA_AQ_H: for the place "אמת המים — בעזרה" (the shaft under the shitin, and where it goes down in the court wall's foundation)
        // AMAH_FLOW_420 (the user 25.11.2026 01:07: "בתיקון המים אתה צריך לקחת בחשבון את אמת המים בעזרה"): the water in it is ONE running
        // stream, from the shitin down through the court and under the mount to the Kidron, its ripples carried toward the Kidron - and so in
        // its ghost (the Kidron card's look through the ground); until now a still strip in seven straight pieces
        { const yOn = (x, z) => { let best = Infinity, y = K2[0][1]; for (let i = 1; i < K2.length; i++) { const a = K2[i - 1], b = K2[i], dx = b[0] - a[0], dz = b[2] - a[2], L2 = dx * dx + dz * dz || 1e-9, t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[2]) * dz) / L2)), d = Math.hypot(a[0] + dx * t - x, a[2] + dz * t - z); if (d < best) { best = d; y = a[1] + (b[1] - a[1]) * t; } } return y + 0.5; };
          const W = tm_waterRibbon(K2.map((q) => [q[0], q[2]]), { width: () => 0.26, ground: (x, z) => yOn(x, z), lift: 0, edge: 1, speed: 1.5, scale: 0.35 });
          AQ.add(W);
          const gm = tm_water(new MeshStandardMaterial({ color: 0x3f78ab, roughness: 0.1, emissive: 0x16324c, emissiveIntensity: 0.5, vertexColors: true, transparent: true, opacity: 0.7, depthWrite: false, depthTest: true, depthFunc: GreaterDepth }), { mode: "ribbon", flow: [1.5, 0], scale: 0.35 });
          const gw = new Mesh(W.geometry, gm); gw.visible = false; gw.renderOrder = 30; gw.userData.noPick = true; gw.raycast = () => {}; W.add(gw); XRK.push(gw); }   // (its ghost, as piece's)
        // the exit: an arched opening in the wall's foot, a sill, and the small stream down to the valley
        { const ex = WALL_E + 0.08; const hole = new Mesh(new CircleGeometry(1.05, 18, 0, Math.PI), darkM); hole.rotation.y = Math.PI / 2; hole.position.set(ex, yX - 0.05, EXZ); AQ.add(hole);
          const low = new Mesh(new PlaneGeometry(2.1, 0.45), darkM); low.rotation.y = Math.PI / 2; low.position.set(ex, yX - 0.27, EXZ); AQ.add(low);
          { const VS = []; for (let i = 0; i < 9; i++) { const a = (i + 0.5) / 9 * Math.PI, sh = new Shape(), r0 = 1.02, r1 = 1.44 + 0.05 * hash(i * 3.3), h = Math.PI / 18 - 0.012; sh.moveTo(r0 * Math.cos(a - h), r0 * Math.sin(a - h)); sh.lineTo(r1 * Math.cos(a - h), r1 * Math.sin(a - h)); sh.lineTo(r1 * Math.cos(a + h), r1 * Math.sin(a + h)); sh.lineTo(r0 * Math.cos(a + h), r0 * Math.sin(a + h)); sh.closePath(); VS.push(new ExtrudeGeometry(sh, { depth: 0.2 + 0.03 * hash(i * 7.7), bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.022, bevelSegments: 1, curveSegments: 1 })); }
            for (const q of [-1, 1]) VS.push(new ExtrudeGeometry((() => { const s = new Shape(); s.moveTo(q * 1.03, -0.5); s.lineTo(q * 1.47, -0.5); s.lineTo(q * 1.47, -0.02); s.lineTo(q * 1.03, -0.02); s.closePath(); return s; })(), { depth: 0.22, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.022, bevelSegments: 1 }));
            const arch = new Mesh(tm_mgI(VS.map((g) => (g.index ? g.toNonIndexed() : g))), stoneM); arch.rotation.y = Math.PI / 2; arch.position.set(ex - 0.06, yX - 0.05, EXZ); arch.castShadow = arch.receiveShadow = true; arch.name = "amahArch"; AQ.add(arch); }   // אבני קשת (עד כאן טבעת עגולה)
          piece([ex, yX - 0.5, EXZ], [ex + 1.8, yX - 0.62, EXZ], 2.1, 0.22, stoneM, null);   // the sill
          // KIDRON_RILL_420 (the user 24.11.2026 23:42: "קצת לא הגיוני שיש פס של מים, זה אמור להיות יותר קולח"): over the sill and down to
          // the valley as running water - one soft ribbon, winding with the ground, narrow at the opening and wider below, its edges in the
          // earth, its ripples running east (until now fourteen straight boxes of one colour, a strip)
          { const sillW = tm_waterRibbon([[ex - 0.1, EXZ], [ex + 1.85, EXZ]], { width: () => 0.3, ground: (x) => yX - 0.39 - (x - ex) / 1.8 * 0.12, lift: 0.02, edge: 0.9, speed: 1.9, scale: 0.3, color: 0x54747c, emissive: 0x13262b, glow: 0.3 });
            AQ.add(sillW);
            const RP = [];
            const wz = (u) => Math.sin(u * 5.3 + 0.4) * 1.6 + Math.sin(u * 14.1 + 1.3) * 0.5;
            for (let k = 0; k <= 40; k++) { const u = k / 40, x = ex + 1.85 + u * 70; RP.push([x, EXZ + wz(u) - wz(0) * (1 - Math.min(1, u * 8))]); }
            // KIDRON_REACH_503 (דיווח מאוצריא, 13.12.2026: ״למה אמת המים נעצרת באמצע ולא תגיע באמת לנחל קדרון? לפחות עד סוף הנראה בתוסף״;
            // יוני: ״תעשה״): המים ״יוצאין לנחל קדרון״ (מידות ג, ב) - עד עכשיו נעצרו על המדרון, 70 אמה מן הכותל. עכשיו הם יורדים עד קרקעית
            // הנחל שבמודל (x ~500, z 300) ומשם בתוך הנחל דרומה, עד המקום הנמוך שלו שבשטח המודל (z ~650), ושם הם נאספים. מהלך הנחל - בחירת מודל
            { const last = RP[RP.length - 1];
              for (let k = 1; k <= 12; k++) { const u = k / 12; RP.push([last[0] + (488 - last[0]) * u, last[1] + (EXZ + 4 - last[1]) * u + Math.sin(u * Math.PI) * 1.2]); }
              for (let k = 1; k <= 8; k++) { const a = -Math.PI / 2 + (k / 8) * (Math.PI / 2); RP.push([488 + 12 * Math.cos(a), EXZ + 16 + 12 * Math.sin(a)]); }   // העיקול אל הגיא (ממזרח לדרום)
              for (let k = 1; k <= 18; k++) { const u = k / 18; RP.push([500 + Math.sin(u * 7.3) * 3, EXZ + 16 + u * 334]); } }   // (from the sill's lip, in line with it - until now 0.5 aside and 0.2 under it: the water seemed to run away beside the sill)
            const rill = tm_waterRibbon(RP, { width: (u) => (0.3 + 0.5 * Math.min(1, u * 4)) * (1 + (0.22 * Math.sin(u * 37) + 0.12 * Math.sin(u * 83 + 2)) * Math.min(1, u * 10)), ground: (x, z, f) => { const gy = groundAt(x, z, yX + 6, f == null ? yX - 0.7 : f), k = (x - ex - 1.85) / 0.35; return k < 1 ? yX - 0.53 + (gy - yX + 0.53) * Math.max(0, k) : gy; }, lift: 0.04, speed: 1.6, scale: 0.4, color: 0x54747c, emissive: 0x13262b, glow: 0.3, alpha: (u) => Math.min(1, (1 - u) / 0.1) });   // STREAM_702: גוון מים צלולים על עפר (עד כאן כחול של צבע)
            tm_streamBanks(AQ, RP, { w: 0.62, len: 150, stones: 170, tufts: 110, seed: 5, ground: (x, z) => groundAt(x, z, yX + 6, yX - 0.7) });   // גדות: עפר רטוב, אבנים ועשב
              // (it sinks into the valley's ground at its end, not cut)
            AQ.add(rill);
            const fo = new Mesh(new CircleGeometry(0.42, 18).rotateX(-Math.PI / 2), new MeshStandardMaterial({ color: 0xeef6fb, roughness: 0.5, transparent: true, opacity: 0.55, depthWrite: false }));   // a little foam where it comes off the sill
            fo.position.set(ex + 2.3, groundAt(ex + 2.3, EXZ, yX + 6, yX - 0.7) + 0.06, EXZ); fo.scale.set(1, 1, 0.75); fo.userData.noPick = true; AQ.add(fo); }
          R.exit = [ex, yX, EXZ]; R.streamEnd = SP[SP.length - 1]; }
        // ---- (2) from Ein Eitam: outside the mount on a low embankment, from the drawn part's western end (x -340, within the eye's reach) to the wall
        const OUT = [];
        for (let x = WALL_W - 2; x >= -340; x -= 12) { const y = groundAt(x, EZ, 80, NaN); if (!isFinite(y)) break; OUT.push([x, y + 0.85, EZ]); }
        if (OUT.length < 2) OUT.push([WALL_W - 2, 0.85, EZ], [WALL_W - 60, 0.85, EZ]);
        OUT.reverse();   // west to east
        for (let i = 1; i < OUT.length; i++) { const a = OUT[i - 1], b = OUT[i];
          piece([a[0], a[1] - 0.9, a[2]], [b[0], b[1] - 0.9, b[2]], 2.0, 1.4, capM, null);            // the embankment
          piece([a[0], a[1] - 0.05, a[2]], [b[0], b[1] - 0.05, b[2]], 1.3, 0.5, stoneM, null);         // the channel's walls
        }
        // its water (KIDRON_RILL_420: running in the channel - one ribbon along it, its ripples carried east to the mount; until now a strip of boxes)
        { const yAt = (x) => { for (let i = 1; i < OUT.length; i++) { const a = OUT[i - 1], b = OUT[i]; if (x <= b[0] || i === OUT.length - 1) { const k = Math.max(0, Math.min(1, (x - a[0]) / ((b[0] - a[0]) || 1))); return a[1] + (b[1] - a[1]) * k; } } return OUT[0][1]; };
          AQ.add(tm_waterRibbon(OUT.map((q) => [q[0], q[2]]), { width: () => 0.3, ground: (x) => yAt(x) + 0.2, lift: 0.03, edge: 1, speed: 1.4, scale: 0.35, color: 0x54747c, emissive: 0x13262b, glow: 0.3 })); }
        const yW = OUT[OUT.length - 1][1];
        const E2 = [[WALL_W - 2, yW, EZ], [WALL_W + 7, Math.min(yW, -2.5), EZ], [RX - 3, -2.5, EZ], [RX, -2.5, EZ]];
        line(E2, 1.0, 0.8, stoneM, XRE);
        line([[-93.5, -2.5, EZ], [-93.5, -2.5, AP8.Z], [-93.5, F0 - 0.7, AP8.Z], [-91.3, F0 - 0.7, AP8.Z]], 0.8, 0.8, stoneM, XRE);   // AMAH_COURT_800: והסעיף שממנה אל העזרה, בעובי הכותל המערבי
        // up INSIDE the court's wall (30-courts.js: centred on z 67.5, 5 thick, from 13.5 to 40) to the bath on the Water Gate - Rashi, Yoma 19a:
        // "בעובי החומה מתוקן בית טבילת חול ומעיין משוך שם באמה מעין עיטם"; seen only through it, and with it a pale slice of the wall's thickness
        // round it, so that it reads as within the wall (the user's correction of the first picture: "נראית כמו עמוד דק שעומד לפני שער המים")
        piece([RX, -2.5, EZ], [RX, BATH[1] - 0.2, EZ], 1.0, 0.8, capM, XRE);
        piece([RX, -2.2, EZ], [RX, BATH[1] - 0.25, EZ], 0.34, 0.34, waterM, XRE);
        { const slM = new MeshBasicMaterial({ color: 0xa9cbe6, transparent: true, opacity: 0.3, depthWrite: false, depthTest: true, depthFunc: GreaterDepth });
          const slG = new BoxGeometry(2.0, 40 - 0.2, 4.4), sl = new Mesh(slG, slM); sl.position.set(RX, 20 - 0.1, EZ); sl.visible = false; sl.renderOrder = 29; sl.userData.noPick = true; sl.raycast = () => {}; AQ.add(sl); XRE.push(sl);
          const ed = new LineSegments(new EdgesGeometry(slG), new LineBasicMaterial({ color: 0x3a6f9a, transparent: true, opacity: 0.85, depthWrite: false, depthTest: true, depthFunc: GreaterDepth })); ed.position.copy(sl.position); ed.visible = false; ed.renderOrder = 31; ed.raycast = () => {}; AQ.add(ed); XRE.push(ed); }   // its edges: the wall's 5 amot of thickness
        // SIGN_GONE_603 (יוני, 14.12.2026: ״תוריד את השלט עם החץ, הוא מיותר כבר... יש כבר עין״): השלט ״לעין עיטם״ והחץ שעליו - הוסרו;
        // המעיין עצמו בראש האמה (למטה, EIN_EITAM_603)
        { const w0 = OUT[0];
          const yS = groundAt(w0[0] + 3, EZ + 3, 80, w0[1] - 0.85);
          R.sign = [w0[0] + 3, yS + 2.6, EZ + 3];
          // EIN_EITAM_603 (יוני, 14.12.2026: ״תוסיף עין עיטם ממש חפש מקורות״): המעיין בראש האמה - סלע, ומתוכו המים יוצאים לבריכה קטנה
          // ומשם אל האמה. מקומו האמיתי רחוק מן הקצה המצויר: הוא עומד כאן, בקצה, כסימן (בחירת מודל), וכך כתוב על הלוח. גובהו - אביי
          // ביומא לא. (107:740): ״שמע מיניה עין עיטם גבוה מקרקע עזרה עשרים ושלש אמות״; ומהו - רש״י שם (2157:1138): ״ולפי ענין
          // המקראות נראה לי שהוא מעיין מי נפתוח״. צורת הסלע והבריכה - בחירת מודל
          { const sx = w0[0] - 5, sg = groundAt(sx, EZ, 80, w0[1] - 0.85);
            R.spring = tm_springHead(AQ, { x: sx + 1.2, z: EZ, y: sg, to: [w0[0] + 0.1, w0[1] + 0.2, EZ], seed: 9, ground: (gx, gz) => groundAt(gx, gz, 80, sg) });   // ROCK_702: סלע מדורג, סדק, נפילת מים ובריכה טבעית (עד כאן כדורים של אבן וגליל כחול)
            piece([sx + 2.95, R.spring.water - 0.25, EZ], [w0[0], w0[1] - 0.05, EZ], 1.3, 0.5, stoneM, null);   // EITAM_JOIN_800: האמה מתחילה בשפת הבריכה (עד כאן כיסה העפר את שתי האמות הראשונות, והמים נראו מתחילים משום מקום)
            const cv2 = document.createElement("canvas"); cv2.width = 768; cv2.height = 288; const c3 = cv2.getContext("2d");
            c3.fillStyle = "#efe4c8"; c3.fillRect(0, 0, 768, 288); c3.strokeStyle = "#6b4a24"; c3.lineWidth = 8; c3.strokeRect(4, 4, 760, 280);
            c3.fillStyle = "#3a2a14"; c3.direction = "rtl"; c3.textAlign = "center";
            c3.font = "bold 60px Arial"; c3.fillText("עין עיטם", 384, 74);
            c3.font = "bold 30px Arial"; c3.fillText("״שמע מיניה עין עיטם גבוה מקרקע עזרה", 384, 130); c3.fillText("עשרים ושלש אמות״ (יומא לא.)", 384, 168);
            c3.font = "26px Arial"; c3.fillText("רש״י: ״נראה לי שהוא מעיין מי נפתוח״", 384, 214); c3.fillText("במודל: בקצה האמה המצוירת — מקומו רחוק יותר", 384, 254);
            const tx3 = new CanvasTexture(cv2); tx3.colorSpace = SRGBColorSpace;
            // SIGN_SIDES_702 (דיווח: ״השלט ׳עין עיטם׳ הפוך״ - מאחוריו נראו האותיות כבמראה): שני פנים, גב אל גב
            const sgS = groundAt(sx + 5.4, EZ - 5.6, 80, sg);   // SPRING_BANK_800: השלט עומד מעבר לאמה, ואינו מסתיר את המעיין
            const bM = new MeshStandardMaterial({ map: tx3, roughness: 0.8 }); for (const ry of [0, Math.PI]) { const bd = new Mesh(new PlaneGeometry(6.4, 2.4), bM); bd.position.set(sx + 5.4, sgS + 3.6, EZ - 5.6 + (ry ? -0.012 : 0.012)); bd.rotation.y = ry; AQ.add(bd); }
            for (const dx of [-2.8, 2.8]) mesh(AQ, new BoxGeometry(0.16, 3.6, 0.16), capM, sx + 5.4 + dx, sgS + 1.8, EZ - 5.65);
            R.eitam = [sx, sg, EZ];
            // FALL_800: הזרם נע רק כשהעין קרובה אליו; ושני כפתורי מבט בראש הכרטיס (יוני, 30.12.2026, 00:57: ״אולי לאחד, ושיהיה מבט גם למעיין בכרטיס בתוספת הסבר מהו היה״)
            ctx2.animated.push((t) => { const c = ctx2.camera && ctx2.camera.position; if (!R.spring || !c || !AQ.visible || Math.hypot(c.x - sx, c.z - EZ) > 90) return; R.spring.tick(t / 1000); if (ctx2.requestRender) ctx2.requestRender(); });
            if (SH.viewLimits && typeof SH.viewLimits.include === "function") SH.viewLimits.include([sx - 8, sg - 2, EZ + 16]); }
          if (SH.viewLimits && typeof SH.viewLimits.include === "function") SH.viewLimits.include([w0[0] - 6, yS - 2, EZ + 14]); }   // the eye may reach the sign
        R.wallW = [WALL_W - 2, yW, EZ];
        AQ.traverse((o) => { if (o.isMesh) o.userData.noPick = true; });
        // AMAH_ROUTE_800: כל הדרך בקו אחד - הסוללה שמבחוץ, תחת ההר, עוביו של הכותל המערבי, התעלה שבעזרה, הנקב, תחת ההר אל החומה המזרחית, והזרם שבמורד
        R.route = tm_amahRoute(ctx2, AQ, [...OUT.map((q) => [q[0], q[1], q[2]]), [WALL_W + 7, 0, EZ], [-93.5, F0, EZ], [-93.5, F0, AP8.Z], [AP8.X, F0, AP8.Z], [AP8.X, F0, 67.3], [sx + 6, 0, 76], [150, 0, 140], [300, 0, 262], [WALL_E - 11, 0, EXZ], ...SP.map((q) => [q[0], q[1], q[2]])],
          [["מעין עיטם", OUT[0][0] + 26, OUT[0][1] + 10, EZ], ["התעלה שבעזרה", -42, 6, 118], ["הנקב שבדרום", 34, 6, 132], ["אל נחל קדרון", SP[SP.length - 1][0] - 20, 6, EXZ + 34]]);
        syncR();
        { const lo = Math.min(yX, R.streamEnd[1], ...OUT.map((q) => q[1] - 0.85)) - 3; if (!(typeof SH.camLow === "number" && SH.camLow <= lo)) SH.camLow = lo; }   // the eye may go down to the exit, the stream and the sign
      };
      const syncR = () => { if (R.route) R.route.show(seeK && seeE); };   // AMAH_ROUTE_800: שני החלקים מוצגים - גם הפס שלאורך כל הדרך
      const setK = (v) => { if (v) build(); seeK = !!v; for (const t of XRK) t.visible = seeK; syncR(); };
      // SHITIN_OPEN_420 (the user: "הצורה המטופשת הזו מיותרת! תעשה שבכל לחיצה על מתג זה תפתח הטבלה ויראו מים!"): no ghost of the shaft and its ring -
      // the marble slab is lifted aside and the water is seen (40-altar.js ctx2.shared.shitinSlab)
      let seeM = false;
      const setM = (v) => { seeM = !!v; seeK = false; for (let i = 0; i < XRK.length; i++) XRK[i].visible = false; syncR(); if (SH.shitinSlab) SH.shitinSlab.set(seeM); };
      const setE = (v) => { if (v) build(); seeE = !!v; for (const t of XRE) t.visible = seeE; syncR(); };
      if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => { if (built || typeof SH.floorY !== "function") return; const now = performance.now(); if (t0 < 0) t0 = now; if (now - t0 > 4000) { try { build(); } catch (e) { console.warn("[aqueducts]", e && e.message); built = true; } } });
      SH.features = SH.features || {};
      SH.features.aqueductKidron = { key: "aqueductKidron", timed: false, isOn: () => seeK, on: () => setK(true), off: () => setK(false) };
      SH.features.aqueductMouth = { key: "aqueductMouth", timed: false, isOn: () => seeM, on: () => setM(true), off: () => setM(false) };
      SH.features.aqueductEitam = { key: "aqueductEitam", timed: false, isOn: () => seeE, on: () => setE(true), off: () => setE(false) };
      // AQ_ALL_603 (בדיקת ההערות מול 6.0.2, 65: ״מתג שמראה את כל מסלול אמת המים״): מתג אחד לכל הדרך - מעין עיטם, דרך העזרה והשיתין, עד הנחל
      SH.features.aqueductAll = { key: "aqueductAll", timed: false, isOn: () => seeK && seeE, on: () => { build(); setK(true); setE(true); }, off: () => { setK(false); setE(false); } };   // (״בעזרה״ - הפיר והטבעת - בתוך ״לנחל קדרון״)
      SH.aqueducts = { build, R, get built() { return built; } };
      const INFO_K = "לשון המשנה (מדות ג, ב): ״ובקרן מערבית דרומית היו שני נקבים, כמין שני חטמין דקין, שהדמים הנתנין על יסוד מערבי ועל יסוד דרומי, יורדין בהן ומתערבין באמה, ויוצאין לנחל קדרון״.\n**ומים מנין לעזרה** — מאמת המים שמעין עיטם (ראו ״עין עיטם ואמת המים״); ״אמר אביי: שמע מיניה עין עיטם גבוה מקרקע עזרה עשרים ושלש אמות״ (יומא לא.).\n**במודל:** מן הנקב שבכותל הדרומי של העזרה (ראו ״אמת המים — בעזרה, מן המערב אל הנקב שבדרום״) האמה יורדת בתוך עובי הכותל, ומשם בשיפוע מתחת להר הבית אל החומה המזרחית. בתחתית החומה פתח גלוי, שממנו המים יוצאים בזרם קטן במורד אל נחל קדרון. המסלול שמתחת להר, צורתה ומקום היציאה — בחירת מודל: המשנה אומרת רק ״ויוצאין לנחל קדרון״.\n**בבית ראשון לא צוירה** — רש״י (זבחים סא:): ״ובימי שלמה היה כמין בור כרוי אצל המזבח באותה זוית לירד הנסכים בתוכו״.";
      const REFS_K = [["מדות ג, ב", { book: 89, index: 20 }], ["יומא לא.", { book: 107, index: 740 }], ["רש״י זבחים סא: — בימי שלמה", { book: 2191, index: 2950 }]];
      const INFO_E = "**מה היה עין עיטם?** מעיין גבוה, מחוץ לירושלים, שממנו באה אמת המים אל המקדש. ״אמר אביי: שמע מיניה עין עיטם גבוה מקרקע עזרה עשרים ושלש אמות״ (יומא לא.); ולכן יכלו המים להגיע עד בית הטבילה שעל שער המים, ״שאי אפשר למים לעלות להר שהוא גבוה ממקום שנובעין שם״ (רש״י שם).\n**למה שימשו המים?** לטבילה הראשונה של הכהן הגדול ביום הכיפורים, ״על גבי שער המים״ (שם); ולמוכני של הכיור: ״אמר רבי יהושע בן לוי. אמת המים היתה מושכת לו מעיטם״ (ירושלמי יומא ג, ח), ופירש הפני משה: ״מושכת לו להמוכני ממעין עיטם״.\n**בתחילה חשבו לבנות שם את בית המקדש:** ״סבור למבנייה בעין עיטם – דמדלי; אמרי: ניתתי ביה קליל, כדכתיב ׳ובין כתפיו שכן׳״ (זבחים נד:); רש״י: ״נעשה אותו נמוך מעט ונבנהו בירושלים שהיא למטה״.\n**איפה הוא?** **רש״י** (יומא לא.): ״עין עיטם - ממנו באה אמת המים לבית טבילת שער המים שעל החומה ולפי ענין המקראות נראה לי שהוא מעיין מי נפתוח האמור בספר יהושע (טו) שמשם הגבול משפע ויורד למזרח ולמערב״.\n**רש״י** (יומא יט.): ״התם על גב שער המים שהיא על גבה בעובי החומה מתוקן בית טבילת חול ומעיין משוך שם באמה מעין עיטם״.\n**הגמרא** (יומא לא.): ״חוץ מראשונה שהיתה בחול על גבי שער המים, ובצד לשכתו היתה״.\n**רש״י** (זבחים נד:): ״נראה בעיני שהוא מעין מי נפתוח האמור שם אחר עליית ההר אשר על פני גיא בן הינום״.\n**במודל:** תעלה שמגיעה ממערב — מחוץ להר על גבי סוללה נמוכה — נכנסת בחומה המערבית של הר הבית, עוברת מתחת לפני השטח, ועולה בתוך כותל העזרה אל בית הטבילה שעל גבי שער המים (כעשרים וארבע אמות מעל רצפת העזרה; ״עין עיטם גבוה מקרקע עזרה עשרים ושלש אמות״). בתוך ההר התעלה נראית מבעד לקרקע (כשהמקום נבחר). מחוץ להר הבית הסוללה גלויה; מחומת הר הבית ופנימה היא אינה גלויה כלל: מתחת לרצפת ההר ובתוך עובי כותל העזרה, ורואים אותה רק בשקיפות כשבוחרים את המקום. בקצה המצויר, במערב — המעיין: סלע, המים יוצאים ממנו לבריכה ומשם לאמה, ולוח ובו לשון אביי ורש״י. מקומו האמיתי רחוק יותר; הוא עומד בקצה האמה המצוירת כסימן. **התוואי — בחירת מודל, ואין לו מקור**; המקורות הם על עצם האמה ועל גובה עין עיטם בלבד. צורת התעלה, הסלע והבריכה — בחירת מודל.";
      const REFS_E = [["רש״י יומא לא.", { book: 2157, index: 1138 }], ["רש״י יומא יט.", { book: 2157, index: 606 }], ["יומא לא.", { book: 107, index: 740 }], ["זבחים נד:", { book: 130, index: 1886 }], ["רש״י זבחים נד:", { book: 2191, index: 2627 }], ["רש״י יומא לא. — גובה המים", { book: 2157, index: 1139 }], ["ירושלמי יומא ג, ח", { book: 155, index: 159 }], ["פני משה שם", { book: 1809, index: 659 }]];
      (SH.cardViews = SH.cardViews || {})["עין עיטם ואמת המים"] = [
        ["המעיין", () => { build(); const e = R.eitam; if (e) ctx2.flyTo([e[0] + 11, e[1] + 5.2, e[2] + 9.4], [e[0] + 1.1, e[1] + 1.0, e[2] - 0.7], 1500); }, "עין עיטם מקרוב: המים יוצאים מן הסלע אל הבריכה, ומשם אל האמה."],
        ["אמת המים", () => { build(); const w = R.wallW; if (w) ctx2.flyTo([w[0] - 2, w[1] + 18, w[2] + 42], [w[0] - 20, w[1], w[2]], 1500); }, "האמה על גבי הסוללה, במקום שהיא נכנסת בחומה המערבית של הר הבית."]];
      // AMAH_COURT_800
      const mouthAt = () => { build(); const s0 = R.shitin, AP = SH.altarPlace, dzN = AP && AP.dz && typeof AP.dz[AP.current] === "number" ? AP.dz[AP.current] : 12.5, sh = s0 && typeof R.dz0 === "number" ? dzN - R.dz0 : 0; return s0 ? [s0[0], s0[1], s0[2] + sh] : [40, 14, 24.5]; };   // AQ_MOVE_503: אחר מקום המזבח
      SH.cardViews["אמת המים — בעזרה, מן המערב אל הנקב שבדרום"] = [
        ["התעלה", () => ctx2.flyTo([64, 31, 57], [24, 13, 58.5], 1500), "אמת המים שבעזרה: מן הכותל המערבי, לאורך הדרום, ועד הנקב שבכותל הדרומי."],
        ["הנקב שבדרום", () => { const q = [44.4, 17.2, 61.6]; if (SH.fadeHold) SH.fadeHold.set(q); ctx2.flyTo([40.2, 19.8, 55.6], q, 1500); }, "מקום יציאתה מן העזרה, ברגלי הכותל הדרומי. אותו פוקקים כשמדיחים את העזרה.", { text: "״וכשהן רוצין להדיח העזרה פוקקין את נקב יציאתה״ (רש״י פסחים סד.). ובערב פסח: ״את נקב חומת העזרה שהדמים המתערבין באמה יוצאים בו לחוץ, והיו פוקקין אותו בכל ערבי פסחים״ (רש״י פסחים סה:). מקום הנקב לאורך הכותל, גודלו וצורתו — בחירת מודל.", refs: [["רש״י פסחים סד.", { book: 2162, index: 3014 }], ["רש״י פסחים סה:", { book: 2162, index: 3076 }]] }],
        ["השיתין", () => { const m = mouthAt(); if (SH.features && SH.features.aqueductMouth) SH.features.aqueductMouth.on(); ctx2.flyTo([m[0] - 2.3, m[1] + 2.3, m[2] + 3.0], [m[0], m[1] - 0.9, m[2]], 1500); }, "הנקבים שבקרן המערבית־הדרומית של המזבח, והמים שתחתיהם. הטבלה מורמת."]];
      SH.aqueductInfo = { kidron: { info: INFO_K, refs: REFS_K }, eitam: { info: INFO_E, refs: REFS_E } };
      ctx2.labels.push({ text: "אמת המים — היציאה לנחל קדרון (מדות ג, ב)", x: WALL_E + 6, y: -19, z: EXZ, size: 2.2, info: INFO_K, refs: REFS_K },
        { text: "אמת המים מעין עיטם — אל בית הטבילה שעל שער המים", x: WALL_W - 14, y: -18, z: EZ, size: 2.2, info: INFO_E, refs: REFS_E });
    }
    // BEIT_HADESHEN_503 (דיווח מאוצריא, 13.12.2026: ״צריך להוסיף למראה באופן תמידי את מקום שריפת הקדשים מחוץ למחנה וכן מקום הוצאת התפוח״;
    // יוני: ״מיקום הדשן והשריפה - מתג״): בית הדשן שחוץ לעיר - שם שורפין פרים ושעירים הנשרפים (זבחים יב, ה; רמב״ם מעשה הקרבנות ז, ד), ולשם
    // מוציאין את הדשן (רמב״ם תמידין ב, יד: ״ומוציא חוץ לעיר לשפך הדשן״). מקומו - מתג: רבנן (יומא סח:) ״לצפונה של ירושלים״; רבי אליעזר (יומא
    // סח.) ״במזרחה של ירושלים״ - כפרה, על הר המשחה. בו ערמת דשן נשפכת ומקום השריפה (טבעת אבנים, עצים שרופים ואפר). המקום המדויק בכל רוח,
    // מרחקו מן העיר, צורתו וגודלו - בחירת מודל
    await tm_yield();
    {
      const DG = new Group(); DG.name = "beitHadeshen"; ctx2.root.add(DG);   // DESHEN_WALK_503: בלי noPickTree - כל חלק הוא רצפה להולך (walkFloor), ולא עובר דרכו
      const ashM = new MeshStandardMaterial({ color: 0xa9a49a, roughness: 1 }), ashD = new MeshStandardMaterial({ color: 0x77726a, roughness: 1 }), stoneM2 = new MeshStandardMaterial({ color: 0x8e8270, roughness: 0.95 }), charM = new MeshStandardMaterial({ color: 0x231a14, roughness: 0.9 });
      const mkD = (geo, m, x, y, z) => { const o = new Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; o.userData.noPick = true; o.userData.walkFloor = true; DG.add(o); return o; };
      // (במסגרת הקבוצה עצמה: הקרקע שתחתיה y 0 - הקבוצה מונחת על הקרקע במקום שהיא עומדת)
      // HEAP_REAL_701 (24.12.2026; הכלל ״הכול צריך להיראות חי ואמיתי״): שפך הדשן היה חצי כדור חלק, ומקום השריפה - טבעת של קוביות שוות. עכשיו תלי אפר בצורה טבעית, כמו בהדגמת
      // הוצאת הדשן (55-tamid.js ashMound): קו מתאר לא שווה, גבשושיות, וגוונים של אפר; שוליהם נמשכים בשיפוע אל מתחת לקרקע, ולכן אין רווח תחתיהם גם במדרון. ואבני מקום השריפה - אבנים גסות
      const rnd7 = (q) => () => (q = (q * 16807) % 2147483647) / 2147483647;
      const moundG = (R, H, NR, NA, seed) => {
        const rn = rnd7(seed), pos = [], col = [], idx = [], p1 = rn() * 6.28, p2 = rn() * 6.28, p3 = rn() * 6.28;
        const put = (x, y, z, k) => { const c = (0.88 + rn() * 0.2 - (rn() < 0.07 ? 0.28 : 0)) * k; pos.push(x, y, z); col.push(c, c, c * 0.985); };
        put(0, H, 0, 1);
        for (let r = 1; r <= NR + 2; r++) for (let k = 0; k < NA; k++) {
          const t = (k / NA) * Math.PI * 2, d = Math.min(1, r / NR), q = R * d * (1 + d * (0.1 * Math.sin(2 * t + p1) + 0.06 * Math.sin(3 * t + p2) + 0.035 * Math.sin(5 * t + p3))) * (r < NR ? 1 + (rn() - 0.5) * 0.05 : r === NR ? 1 : r === NR + 1 ? 1.11 : 1.17);
          put(Math.cos(t) * q, r > NR + 1 ? -1.7 : r > NR ? -0.42 : H * Math.pow(1 - d * d, 1.5) * (1 + 0.14 * d * Math.sin(2 * t + p3)) + (r < NR ? H * 0.07 * (rn() - 0.5) : 0), Math.sin(t) * q, r >= NR ? 0.88 : 1);
        }
        const V = (r, k) => 1 + (r - 1) * NA + (k % NA);
        for (let k = 0; k < NA; k++) { idx.push(0, V(1, k + 1), V(1, k)); for (let r = 1; r <= NR + 1; r++) idx.push(V(r, k), V(r + 1, k + 1), V(r + 1, k), V(r, k), V(r, k + 1), V(r + 1, k + 1)); }
        const gg = new BufferGeometry(); gg.setAttribute("position", new Float32BufferAttribute(pos, 3)); gg.setAttribute("color", new Float32BufferAttribute(col, 3)); gg.setIndex(idx); gg.computeVertexNormals(); return gg;
      };
      ashM.vertexColors = ashD.vertexColors = true; ashM.color.set(0x8d8880); ashD.color.set(0x5f5a54);
      mkD(moundG(7, 2.3, 13, 48, 31), ashM, -6, -0.05, 0);                       // ערמת הדשן שנשפך (״שפך הדשן״)
      for (const [x, z, r, h, sd] of [[-13.5, 4.8, 3.6, 0.95, 37], [-2.6, -7.4, 3.1, 0.8, 41], [-3.4, 6.9, 2.7, 0.6, 43]]) mkD(moundG(r, h, 8, 30, sd), ashM, x, -0.05, z);
      const rn7 = rnd7(61), rockG = tm_rockGeo(59, 1), rockM7 = tm_rockMat(0xada18a);   // ROCK_702 (עד כאן שנים־עשר־פאון)
      const rock = (x, z, a, b, c, y) => { const o = mkD(rockG, rockM7, x, y, z); o.scale.set(a, b, c); o.rotation.set((rn7() - 0.5) * 0.5, rn7() * 6.28, (rn7() - 0.5) * 0.5); return o; };
      for (let k = 0; k < 15; k++) { const a = ((k + (rn7() - 0.5) * 0.35) / 15) * Math.PI * 2, r = 3.25 + (rn7() - 0.5) * 0.35; rock(6 + Math.cos(a) * r, Math.sin(a) * r, 0.42 + rn7() * 0.2, 0.3 + rn7() * 0.16, 0.38 + rn7() * 0.18, 0.14); }   // טבעת מקום השריפה
      for (let k = 0; k < 9; k++) { const a = rn7() * Math.PI * 2, r = 13 + rn7() * 5; rock(-4 + Math.cos(a) * r, Math.sin(a) * r, 0.4 + rn7() * 0.7, 0.25 + rn7() * 0.35, 0.4 + rn7() * 0.6, 0.05); }
      mkD(moundG(2.9, 0.24, 6, 26, 53), ashD, 6, 0.02, 0);
      for (let k = 0; k < 7; k++) { const lg = mkD(new CylinderGeometry(0.13 + rn7() * 0.05, 0.17 + rn7() * 0.05, 2.0 + rn7() * 0.9, 8), charM, 6 + (k % 3 - 1) * 0.8, 0.34 + Math.floor(k / 3) * 0.28, (k % 2 ? 0.5 : -0.5)); lg.rotation.set(Math.PI / 2 + (rn7() - 0.5) * 0.3, (k * 0.9) % 3, 0); }
      const SPOTS = { north: [60, -820], east: [905, -110] };
      const DS = SH.deshenOut = { mode: "north", spot: () => SPOTS[DS.mode], set(m) { this.mode = m === "east" ? "east" : "north"; place(); return this.mode; } };
      const LBL = { text: "בית הדשן — שפך הדשן ומקום שריפת הנשרפים (חוץ לירושלים)", x: 0, y: 0, z: 0, size: 3.0, layer: "beitHadeshen" };
      ctx2.labels.push(LBL); ctx2.layers = ctx2.layers || {}; ctx2.layers.beitHadeshen = DG;
      let placedFor = null;
      const place = () => {
        const [x, z] = SPOTS[DS.mode]; const gy = groundAt(x, z, 200, NaN);
        if (!isFinite(gy)) { placedFor = null; return; }
        DG.position.set(x, gy, z);
        for (const o of DG.children) { if (o.userData.by === undefined) o.userData.by = o.position.y; const g2 = groundAt(x + o.position.x, z + o.position.z, gy + 60, gy); o.position.y = o.userData.by + (g2 - gy); }   // כל חתיכה על הקרקע שתחתיה (המזרח במדרון)
        DG.updateMatrixWorld(true); placedFor = DS.mode;
        LBL.x = x; LBL.y = gy + 7; LBL.z = z;
        try { const lg = ctx2.root.getObjectByName("labels"); if (lg) for (const sp of lg.children) if (sp.userData && sp.userData.label === LBL) sp.position.set(LBL.x, LBL.y, LBL.z); } catch (_) {}
        if (ctx2.requestRender) ctx2.requestRender();
      };
      let lastTry = 0;
      if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => { if (placedFor === DS.mode || typeof SH.floorY !== "function") return; const now = performance.now(); if (now - lastTry < 700) return; lastTry = now; place(); });
    }
    // SHUK_503 (יוני, 13.12.2026: ״מה עם שווקים וכד' שמוסיפים ענין לירושלים?״; ההכרעות: 38 א - בבית שני בלבד; 39 א - בכיוון המזרח, כנחמיה
    // ג, לב והמלבי״ם, ״לא חייב להיות צמוד לחומה המזרחית אלא זה הכיוון״; 40 - הכל; 41 א - שכבה במתג, כבויה; 42 - גברים בלבד): שווקי
    // ירושלים. המקורות (בספרייה): נחמיה ג, לב ״ובין עלית הפנה לשער הצאן החזיקו הצרפים והרכלים״; נחמיה ג, ח ״חנניה בן־הרקחים״; מלבי״ם
    // נחמיה ג, א ״שער הצאן היה באמצע מזרח״; עירובין קא. ״מעשה בשוק של פטמים שהיה בירושלים, ושהיו נועלין ומניחין את המפתח בחלון שעל
    // גבי הפתח. רבי יוסי אומר: שוק של צמרים הוה״ (רש״י: ״פטמין - קצבים״, ״נועלין - פתח חנותן ... והמנעול למעלה מעשרה״); שקלים ז, ב
    // ״מעות שנמצאו לפני סוחרי בהמה״ (ברטנורא: ״שלא בשוק הבהמות״, ״ששוקי ירושלים עשויים להתכבד בכל יום״); שקלים ח, א ״חוץ משל שוק
    // העליון״ (ברטנורא: ״לפי שכובסין נכרים היו מצויין שם״; ״ואית דאמרי, לפי ששוק העליון לא היתה דריסת הרגל מצויה שם״).
    // במזרח הר הבית יורדת הקרקע מיד אל נחל קדרון, ומחוץ לחומה המזרחית אין עיר; לכן השווקים מצפון לפינה המזרחית־צפונית של הר הבית,
    // בקרקע המישורית שם, ושוק הבהמות בקצה המזרחי - בחירת מודל. סדר השווקים, צורת החנויות, הסחורה, הדמויות ומספרן - בחירת מודל.
    // השכבה נבנית רק בפעם הראשונה שהיא מוצגת (אין לה מחיר בטעינה), והיא כבויה עד שבוחרים בה.
    {
      const tmSrgb = (t) => { t.colorSpace = SRGBColorSpace; return t; };   // (מרקמי בד הציור ב־sRGB, כמו של המודל עצמו: בלעדיו הצבעים דהויים)
      const SK = new Group(); SK.name = "shukYerushalayim"; SK.visible = false; SK.userData.noWarp = true; ctx2.root.add(SK);   // (מחוץ להר: ההזזה (WARP) של העזרות אינה שלהם - 58-warp.js)
      ctx2.layers = ctx2.layers || {}; ctx2.layers.shukYerushalayim = SK;
      const SKO = SH.shukOpt = { ptm: "butchers", elyon: "wash", get built() { return build.done; }, set(k, v) { this[k] = v; apply(); return v; }, spots: {} };
      const LBLS = [
        ["all", "שווקי ירושלים", 250, -232, 4.2, 12],
        ["rok", "הרקחים", 185, -244, 2.4, 9],
        ["tzor", "הצורפים", 227, -220, 2.4, 9],
        ["roch", "הרוכלים", 269, -244, 2.4, 9],
        ["ptm", "שוק של פטמים (קצבים) — לרבי יוסי: שוק של צמרים", 311, -220, 2.2, 9],
        ["bhm", "שוק הבהמות — סוחרי בהמה", 350, -255, 2.4, 8],
        ["elyon", "השוק העליון", 135, -234, 2.4, 11]
      ].map(([k, text, x, z, size, dy]) => { const L = { text, x, y: -27 + dy, z, size, layer: "shukYerushalayim", k, dy }; ctx2.labels.push(L); return L; });
      let parts = null;
      const apply = () => {
        if (!parts) return;
        parts.butch.visible = SKO.ptm !== "wool"; parts.wool.visible = SKO.ptm === "wool";
        parts.wash.visible = SKO.elyon !== "quiet";
        if (ctx2.requestRender) ctx2.requestRender();
      };
      // SLICED_800: נבנה במנות, בזמן פנוי אחרי הטעינה, או בלחיצה עם כתובית (frag/sliced.js) - בבת אחת הוא הקפיא את החלון עד שש שניות
      const build = tm_sliced("shuk", /*@slices*/ function* () {
        const std = (c, o) => new MeshStandardMaterial(Object.assign({ color: c, roughness: 0.9 }, o || {}));
        const mStone = (M2 && M2.stone) || std(0xc2b08e), mStoneD = (M2 && M2.stoneLight) || std(0xa8977a), mWood = (M2 && M2.cedar) || std(0x7a5a3a), mWoodD = std(0x4e3826), mRoof = (M2 && M2.cedar) || std(0x9c8a6c), mDark = std(0x231c17, { roughness: 1 });   // SHUK_REAL_503: אבן הגזית והארז של המודל עצמו (מרקמיהם לפי אמות העולם)
        const mClay = std(0x9b5a3a), mBronze = std(0x8c6a32, { metalness: 0.7, roughness: 0.4 }), mGold = (ctx2.M && ctx2.M.gold) || std(0xd2ab3e, { metalness: 0.85, roughness: 0.3 });
        const mMeat = std(0x8a2d25, { roughness: 0.7 }), mFat = std(0xd9c3a3), mWool = std(0xe9e3d2, { roughness: 1 }), mWoolG = std(0x9d968a, { roughness: 1 });
        const mWater = std(0x5f7f8a, { roughness: 0.2, metalness: 0.1 }), mCloth = [0x7a3b2e, 0x3f5a6e, 0x8a7a3e, 0x5c4a6a, 0xe0d6c0].map((c) => std(c, { side: DoubleSide }));
        const mAwn = mCloth.map((m, k) => { const c = m.clone(); c.map = tm_stripeTex(k); c.roughness = 1; if (k < 4) c.color.lerp(new Color(0xd8c6a0), 0.42); return c; });   // GOODS_702
        const mSpice = [0xb5462a, 0xd9a520, 0x6b4a2a, 0x5f7a3a].map((c) => std(c));
        const mGlow = new MeshStandardMaterial({ color: 0xff8a2a, emissive: 0xff6a10, emissiveIntensity: 1.2 });
        // כל גובה מן הקרקע המוצגת (רשת השטח עצמה), נקרא לפני שדבר מן השוק עומד
        const triG = tm_terrainTri(ctx2, 220), gAt = (x, z) => { const y = triG(x, z); return isFinite(y) ? y : -28; };   // SLICED_800: משולשי הרשת עצמם, בלי קרניים (נבדק: אותם גבהים)
        const solid = {}, goods = {};
        const addTo = (bag, m, q) => { (bag.get(m) || bag.set(m, []).get(m)).push(q); };
        const S = new Map(), Gd = new Map(), Bu = new Map(), Wo = new Map(), Wa = new Map();
        const box = (bag, m, x0, x1, y0, y1, z0, z1) => { const w = Math.abs(x1 - x0), h = Math.abs(y1 - y0), d = Math.abs(z1 - z0), q = new BoxGeometry(w, h, d); if (H2 && typeof H2.uvWorldBox === "function") H2.uvWorldBox(q, w, h, d); addTo(bag, m, q.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2)); };
        const cyl = (bag, m, r0, r1, h, x, y, z, seg, rx, rz) => { const q = new CylinderGeometry(r0, r1, h, seg || 12); if (rx) q.rotateX(rx); if (rz) q.rotateZ(rz); addTo(bag, m, q.translate(x, y, z)); };
        const sph = (bag, m, sx, sy, sz, x, y, z) => addTo(bag, m, new SphereGeometry(1, 12, 8).scale(sx, sy, sz).translate(x, y, z));
        // SHUK_REAL_503: כד ככד (מחרטה: רגל צרה, כרס מלאה, צוואר ושפה) וסל קלוע (מחרטה, דפנו
        // מפוספס במרקם קלוע); מידותיהם באמות
        const JAR = [[0, 0], [0.09, 0], [0.12, 0.05], [0.22, 0.22], [0.25, 0.36], [0.22, 0.5], [0.11, 0.62], [0.08, 0.7], [0.1, 0.74], [0.085, 0.76]].map(([r, y]) => new Vector2(r, y));
        const JARG = (() => { const h = tm_vkTube([[0.095, 0.69, 0], [0.19, 0.7, 0], [0.245, 0.58, 0], [0.225, 0.46, 0]], () => 0.018, { rad: 6, seg: 10 }), r = new TorusGeometry(0.088, 0.012, 6, 24).rotateX(Math.PI / 2).translate(0, 0.655, 0); return mergeGeometries([tm_vkSpin(JAR.map((v) => [Math.max(0.001, v.x), v.y]), 26, 3), h, h.clone().rotateY(Math.PI), r]); })();   // SPIN_702: כרס מעוגלת, טבעת בצוואר ושתי ידיות
        const jar = (bag, m, k, x, y, z) => addTo(bag, m, JARG.clone().rotateY(((x * 7.3 + z * 3.1) % 6.28)).scale(k, k, k).translate(x, y, z));
        const mBasket = tm_wickerMat(0xbb9258), weaveS = tm_vkBasket([[0.4, 0.02], [0.5, 0.3], [0.515, 0.34]], { n: 18, rows: 7, k: 2, amp: 0.016, rim: { R: 0.52, y: 0.345, r: 0.03 } });   // WICKER_702
        const basket = (bag, k, x, y, z) => addTo(bag, mBasket, weaveS.clone().scale(k, k, k).translate(x, y, z));
        const MEAT = [[0, 0], [0.07, -0.02], [0.1, -0.12], [0.2, -0.35], [0.27, -0.62], [0.25, -0.85], [0.15, -1.02], [0, -1.06]].map(([r, y]) => new Vector2(r, y));
        const mMeat2 = std(0x9b3a2c, { roughness: 0.6 });   // (מוחלף למטה בבשר בעל המרקם)
        const SACK = [[0, 0], [0.46, 0.02], [0.55, 0.3], [0.52, 0.9], [0.3, 1.2], [0.14, 1.32], [0.2, 1.42], [0.1, 1.48], [0, 1.48]].map(([r, y]) => new Vector2(r, y));
        // SPIN_702: שק - בד רפוי: קפלים אנכיים שמתכנסים אל הקשר, ובטן שנשענת על הרצפה (עד כאן גוף חלק של מחרטה)
        const SACKG = (() => { const g3 = tm_vkSpin(SACK.map((v) => [Math.max(0.001, v.x), v.y]), 40, 3), P3 = g3.attributes.position; for (let i = 0; i < P3.count; i++) { const x3 = P3.getX(i), y3 = P3.getY(i), z3 = P3.getZ(i), a3 = Math.atan2(z3, x3), w3 = Math.max(0, Math.min(1, (y3 - 0.55) / 0.6)), f3 = 1 + Math.sin(a3 * 9 + Math.sin(a3 * 2) * 1.4) * (0.012 + 0.075 * w3) + Math.sin(a3 * 3 + 1) * 0.035 * (1 - w3); P3.setXYZ(i, x3 * f3, y3 + Math.sin(a3 * 2 + 0.7) * 0.03 * w3, z3 * f3); } return tm_spinNormals(g3); })();
        const sk = document.createElement("canvas"); sk.width = sk.height = 64; { const g2 = sk.getContext("2d"); g2.fillStyle = "#b9a47c"; g2.fillRect(0, 0, 64, 64); g2.strokeStyle = "rgba(90,70,40,0.35)"; for (let k = 0; k < 64; k += 3) { g2.beginPath(); g2.moveTo(k, 0); g2.lineTo(k, 64); g2.stroke(); g2.beginPath(); g2.moveTo(0, k); g2.lineTo(64, k); g2.stroke(); } }
        const skT = tmSrgb(new CanvasTexture(sk)); skT.wrapS = skT.wrapT = 1000; skT.repeat.set(4, 3);
        const mSack = new MeshStandardMaterial({ map: skT, roughness: 1 });
        // SHUK_MORE_503 (יוני, 13.12.2026 23:10: ״הבשר לא מספיק אמתי, וגם האלמנטים מדי קצת בכל שוק״): a carcass as one is hung - by its two
        // רגליים אחוריות על שני ווים, הגוף למטה, צלעותיו וחלבו נראים (מרקם צלעות על הבשר, החלב בצדדים); מאזניים; עוד
        // מכל מין סחורה. צורותיהם ומספרם - בחירות מודל
        const rib = document.createElement("canvas"); rib.width = 64; rib.height = 128; { const g2 = rib.getContext("2d"); g2.fillStyle = "#6a1712"; g2.fillRect(0, 0, 64, 128); for (let k = 0; k < 90; k++) { g2.fillStyle = "rgba(" + (95 + (k % 5) * 14) + "," + (20 + (k % 3) * 8) + ",20,0.55)"; g2.fillRect((k * 29) % 64, (k * 41) % 128, 3 + (k % 4), 2 + (k % 3)); } for (let y = 62; y < 104; y += 7) { g2.fillStyle = "rgba(228,206,180,0.8)"; g2.beginPath(); g2.moveTo(10, y); g2.quadraticCurveTo(32, y - 4, 54, y); g2.lineTo(54, y + 1.6); g2.quadraticCurveTo(32, y - 2.4, 10, y + 1.6); g2.fill(); } g2.fillStyle = "#d8bea0"; g2.fillRect(0, 0, 64, 22); g2.fillRect(0, 114, 64, 14); for (let k = 0; k < 30; k++) { g2.fillStyle = "rgba(230,214,190,0.5)"; g2.fillRect((k * 13) % 64, 22 + (k * 17) % 40, 2, 1); } }
        const ribT = tmSrgb(new CanvasTexture(rib));
        const mCarc = new MeshStandardMaterial({ map: ribT, roughness: 0.55 }), mBone = std(0xeee3cc, { roughness: 0.5 }), mIron = std(0x6d6a66, { metalness: 0.8, roughness: 0.35 });
        // SHUK_MEAT2_503 (יוני: ״לא הצמר ולא הבשר נורמלים״; לפי תיאור חיתוך כבש: נתלה ברגליו האחוריות, הירכיים למעלה, אחריהן המותניים
        // והצלעות, הכתפיים, ורגלי הקדם והצוואר למטה): גוף פתוח בבטנו - מבחוץ שומן לבן־ורדרד, ומבפנים (דרך הבטן הפתוחה, אל הרחוב) הבשר
        // האדום והצלעות הלבנות; ירכיים אחוריות עבות עד הווים, רגלי קדם תלויות, צוואר קצר
        const CARC = [[0.02, 0.02], [0.2, -0.02], [0.3, -0.22], [0.31, -0.5], [0.28, -0.8], [0.27, -1.0], [0.22, -1.2], [0.13, -1.34], [0.06, -1.42], [0.02, -1.44]].map(([r, y]) => new Vector2(r, y));
        // SHUK_MEAT3_503 (יוני: ״הבשר עדיין נראה פלסטיק״): משטח אחיד וחלק נראה כפלסטיק - עכשיו מרקם: שומן לא אחיד עם כתמי בשר ורודים
        // וורידים דקים, בשר אדום כהה עם סיבים וכתמי שומן, חספוס (bump) מאותו ציור, ולחות (roughness נמוך יותר במקומות)
        const meatTex = (base, blot, vein, n, seed) => { const cv2 = document.createElement("canvas"); cv2.width = cv2.height = 256; const g2 = cv2.getContext("2d"); g2.fillStyle = base; g2.fillRect(0, 0, 256, 256); let q = seed; const r = () => { q = (q * 1664525 + 1013904223) >>> 0; return q / 4294967296; };
          for (let k = 0; k < n; k++) { const x = r() * 256, y = r() * 256, rr = 4 + r() * 22; const gg = g2.createRadialGradient(x, y, 0, x, y, rr); gg.addColorStop(0, blot); gg.addColorStop(1, "rgba(0,0,0,0)"); g2.fillStyle = gg; g2.beginPath(); g2.arc(x, y, rr, 0, Math.PI * 2); g2.fill(); }
          g2.strokeStyle = vein; g2.lineWidth = 1; for (let k = 0; k < 40; k++) { let x = r() * 256, y = r() * 256; g2.beginPath(); g2.moveTo(x, y); for (let j = 0; j < 6; j++) { x += (r() - 0.5) * 30; y += r() * 18; g2.lineTo(x, y); } g2.stroke(); }
          const t = tmSrgb(new CanvasTexture(cv2)); t.wrapS = t.wrapT = 1000; return t; };
        const fatT = meatTex("#e8ceb4", "rgba(196,120,100,0.55)", "rgba(170,80,70,0.35)", 160, 7101), redT = meatTex("#7a1f19", "rgba(150,50,40,0.6)", "rgba(235,215,190,0.45)", 140, 7202);
        const mFatOut = new MeshStandardMaterial({ map: fatT, bumpMap: fatT, bumpScale: 0.6, roughness: 0.45, side: DoubleSide }), mLeg = new MeshStandardMaterial({ map: fatT, bumpMap: fatT, bumpScale: 0.6, roughness: 0.45 });
        const mRibIn = new MeshStandardMaterial({ map: ribT, bumpMap: ribT, bumpScale: 0.8, roughness: 0.4, side: DoubleSide });
        const mRed = new MeshStandardMaterial({ map: redT, bumpMap: redT, bumpScale: 0.7, roughness: 0.38 });   // (שתי הקליפות דו־צדדיות: מן הבטן הפנימית קרובה לעין, ומן הגב - החיצונה)
        // CARCASS_SHUK_702: הגוף המופשט של הקרבנות (shared/frag/carcass.js) - בלי ראש, פתוח בבטנו, תלוי בשתי רגליו האחוריות על שני ווים של ברזל (עד כאן גלילים וחרוטים)
        let hung = null; const hungCarc = () => {
          if (hung) return hung;
          const b = tm_carcassBuild(ctx2.H.lambKit(), { parts: true }), W = new Group(), L = []; b.head.visible = false; if (b.P.belly) b.P.belly.visible = false;
          b.g.rotation.x = Math.PI / 2; b.legs[2].rotation.x = b.legs[3].rotation.x = Math.PI / 2; b.legs[2].rotation.z = 0.12; b.legs[3].rotation.z = -0.12; b.legs[0].rotation.x = b.legs[1].rotation.x = -Math.PI / 2 + 0.25;
          W.add(b.g); W.updateMatrixWorld(true); const hk = [2, 3].map((i) => b.legs[i].localToWorld(new Vector3(0, -0.37, -0.085))), m = hk[0].clone().add(hk[1]).multiplyScalar(0.5);
          b.g.traverse((o) => { if (!o.isMesh) return; for (let q = o; q && q !== W; q = q.parent) if (q.visible === false) return; const g = o.geometry.clone().applyMatrix4(o.matrixWorld); L.push(g.index ? g.toNonIndexed() : g); });
          const g = mergeGeometries(L).translate(-m.x, -m.y, -m.z); g.computeBoundingBox(); const S = 1.86 / Math.max(0.5, -g.boundingBox.min.y); g.scale(S, S, S);
          return (hung = { g, hx: Math.abs(hk[0].x - m.x) * S });
        };
        const carcass = (bag, x, yHook, z, k, face) => {   // פנים: הבטן הפתוחה אל +z (0) או אל -z (Math.PI)
          const C = hungCarc(), put = (m, q) => { q.scale(k, k, k); q.rotateY((face || 0) + Math.PI); addTo(bag, m, q.translate(x, yHook, z)); };
          put(tm_carcass().mat, C.g.clone());
          for (const sd of [-1, 1]) { put(mIron, new CylinderGeometry(0.011, 0.011, 0.26, 6).translate(sd * C.hx, 0.19, 0)); put(mIron, new TorusGeometry(0.045, 0.011, 6, 14, Math.PI * 1.35).rotateZ(Math.PI * 0.95).rotateY(Math.PI / 2).translate(sd * C.hx, 0.02, 0)); }
        };
        const balance = (bag, x, y, z) => {
          cyl(bag, mWoodD, 0.025, 0.04, 0.62, x, y + 0.31, z, 6); box(bag, mBronze, x - 0.34, x + 0.34, y + 0.6, y + 0.63, z - 0.015, z + 0.015);
          for (const sd of [-1, 1]) { cyl(bag, mIron, 0.004, 0.004, 0.36, x + sd * 0.32, y + 0.43, z, 3); cyl(bag, mBronze, 0.13, 0.11, 0.03, x + sd * 0.32, y + 0.25, z, 12); }
        };
        const FLASK = [[0, 0], [0.06, 0], [0.08, 0.05], [0.08, 0.14], [0.03, 0.2], [0.025, 0.28], [0.035, 0.3], [0, 0.3]].map(([r, y]) => new Vector2(r, y));
        const mGlassG = std(0x6f8f74, { roughness: 0.25, metalness: 0.1 }), mGlassB = std(0x5a6f99, { roughness: 0.25, metalness: 0.1 }), mSilver = tm_silver();
        const BOWL = [[0, 0], [0.14, 0], [0.24, 0.05], [0.3, 0.14], [0.28, 0.15], [0.2, 0.07], [0, 0.04]].map(([r, y]) => new Vector2(r, y));
        const spin = (P, n) => tm_vkSpin(P.map((v) => [Math.max(0.001, v.x), v.y]), n, 3), FLASKG = spin(FLASK, 20), BOWLG = spin(BOWL, 26);   // SPIN_702
        const rugC = (c1, c2, c3) => { const cv2 = document.createElement("canvas"); cv2.width = 64; cv2.height = 96; const g2 = cv2.getContext("2d"); g2.fillStyle = c1; g2.fillRect(0, 0, 64, 96); g2.fillStyle = c2; g2.fillRect(6, 6, 52, 84); g2.fillStyle = c1; g2.fillRect(12, 12, 40, 72); g2.fillStyle = c3; for (let y = 20; y < 80; y += 14) { g2.beginPath(); g2.moveTo(32, y); g2.lineTo(44, y + 7); g2.lineTo(32, y + 14); g2.lineTo(20, y + 7); g2.fill(); } for (let y = 0; y < 96; y += 4) { g2.fillStyle = "rgba(255,255,255,0.08)"; g2.fillRect(0, y, 64, 1); } return new MeshStandardMaterial({ map: tmSrgb(new CanvasTexture(cv2)), roughness: 1, side: DoubleSide }); };
        const mRugs = [rugC("#7a2a22", "#d1a85a", "#1f3a5a"), rugC("#26405e", "#c9b27a", "#8a2a22"), rugC("#5d4a2a", "#a8432e", "#e0d2b0")];
        const woolTex = (c1, c2) => { const cv2 = document.createElement("canvas"); cv2.width = 32; cv2.height = 128; const g2 = cv2.getContext("2d"); g2.fillStyle = c1; g2.fillRect(0, 0, 32, 128); for (let y = 0; y < 128; y += 3) { g2.fillStyle = c2; g2.fillRect(0, y, 32, 1); } return new MeshStandardMaterial({ map: tmSrgb(new CanvasTexture(cv2)), roughness: 1 }); };
        const mHank = [woolTex("#efe7d4", "#d6ccb4"), woolTex("#a49d92", "#8a8378"), woolTex("#7a5a40", "#5f4530"), woolTex("#e2d6bc", "#c4b799")];
        const hankG = (() => {   // שני חוטים שזורים זה סביב זה לאורך קו (הטבעת המקופלת והשזורה); הלולאה שבקצה
          const L = 0.62, out = [];
          for (const ph of [0, Math.PI]) { const pts = []; for (let t = 0; t <= 1.0001; t += 1 / 24) { const a = ph + t * Math.PI * 5; pts.push(new Vector3(Math.cos(a) * 0.045, -t * L, Math.sin(a) * 0.045)); } out.push(new TubeGeometry(new CatmullRomCurve3(pts), 40, 0.034, 6, false)); }
          out.push(new TorusGeometry(0.06, 0.03, 6, 12).translate(0, 0.04, 0));
          return mergeGeometries(out);
        })();
        const hank = (bag, x, y, z, k, hanging) => { const q = hankG.clone(); if (!hanging) q.rotateZ(Math.PI / 2).translate(0.31, 0.04, 0); q.rotateY((k % 3) * 0.2 - 0.2); addTo(bag, mHank[k % 4], q.translate(x, y, z)); };
        const flush = function* (bag, par, pick) { for (const [m, qs] of bag) { const o = new Mesh(tm_mgS(qs), m); o.castShadow = true; o.receiveShadow = true; if (!pick) o.userData.noPick = true; par.add(o); yield; } };
        // ---- הריצוף: רצפת אבן שהולכת אחרי הקרקע (כל קודקוד 0.2 מעליה), ושפתה אבן שפה נמוכה
        // (שני חלקים: הרחוב ושתי שורות החנויות שבו, ושוק הבהמות בקצהו המזרחי - שנוסף אחרון: הגבהים שלמטה
        // נקראים מן הקרקע, לא ממנו)
        {
          const cv = document.createElement("canvas"); cv.width = cv.height = 256; const c2 = cv.getContext("2d");
          c2.fillStyle = "#a89a7c"; c2.fillRect(0, 0, 256, 256);
          for (let r = 0; r < 8; r++) for (let k = 0; k < 7; k++) { const off = (r % 2) * 21; const v = 168 + ((r * 7 + k * 13) % 5) * 8; c2.fillStyle = `rgb(${v},${v - 12},${v - 38})`; c2.fillRect(k * 43 + off - 21 + 2, r * 32 + 2, 39, 28); }
          const tx = tmSrgb(new CanvasTexture(cv)); tx.wrapS = tx.wrapT = 1000;
          const pM = new MeshStandardMaterial({ map: tx, roughness: 0.95 });
          SKO.pave = [];
          const pave = (X0, X1, Z0, Z1) => {
            const NX = Math.ceil((X1 - X0) / 4), NZ = Math.ceil((Z1 - Z0) / 4);
            const pg = new PlaneGeometry(X1 - X0, Z1 - Z0, NX, NZ).rotateX(-Math.PI / 2), P = pg.attributes.position, uv = pg.attributes.uv;
            for (let i = 0; i < P.count; i++) { const x = P.getX(i) + (X0 + X1) / 2, z = P.getZ(i) + (Z0 + Z1) / 2; P.setXYZ(i, x, gAt(x, z) + 0.2, z); uv.setXY(i, x / 8, z / 8); }
            pg.computeVertexNormals();
            const o = new Mesh(pg, pM); o.name = "shukPaving"; o.receiveShadow = true; SKO.pave.push(o);
          };
          pave(112, 366, -253, -211); pave(330, 366, -296, -253);
        }
        // ---- החנויות: שתי שורות לאורך הרחוב (x 164..332, הרחוב z -239..-225), ארבעה שווקים, ארבע חנויות לכל צד
        const W = 10.5, D = 9, HT = 6, T = 0.5;
        const shop = (x0, zf, f, kind, i, j) => {   // f +1: השורה הצפונית (חזיתה ב־zf, החנות אל -z, פונה אל +z); -1: השורה הדרומית
          const x1 = x0 + W, zb = zf - f * D, zi = (a) => zf - f * a;   // zi(a): a אמות פנימה מן החזית
          const gy = Math.max(gAt(x0, zf), gAt(x1, zf), gAt(x0, zb), gAt(x1, zb)), fl = gy + 0.35, base = Math.min(gAt(x0, zf), gAt(x1, zf), gAt(x0, zb), gAt(x1, zb)) - 1.2;
          box(S, mStoneD, x0 + 0.1, x1 - 0.1, base, fl, Math.min(zf, zb), Math.max(zf, zb));                                  // the floor
          box(S, mStone, x0, x1, base, fl + HT, Math.min(zb, zb + f * T), Math.max(zb, zb + f * T));                             // הכותל האחורי
          for (const xs of [x0, x1 - T]) box(S, mStone, xs, xs + T, base, fl + HT, Math.min(zf, zb), Math.max(zf, zb));         // כותלי הצדדים
          const ov = kind === "ptm" ? 1.6 : 0.4, ry = ((i * 7 + j * 3) % 3) * 0.3;   // (גג כל חנות מעט גבוה או נמוך משל שכנתה)
          for (const xs of [x0, x1 - T]) box(S, mStone, xs, xs + T, fl + HT, fl + HT + ry, Math.min(zf, zb), Math.max(zf, zb));
          box(S, mStone, x0, x1, fl + HT, fl + HT + ry, Math.min(zb, zb + f * T), Math.max(zb, zb + f * T));
          { const za = Math.min(zb, zf + f * ov), zc = Math.max(zb, zf + f * ov), yb = fl + HT + ry, n = Math.round((W - 0.08) / 0.74), pw = (W - 0.08) / n; box(S, mRoof, x0 + 0.06, x1 - 0.06, yb, yb + 0.26, za + 0.04, zc - 0.04); for (let k = 0; k < n; k++) addTo(S, mRoof, tm_plank(pw - 0.03, 0.13, zc - za + 0.1 * hash(k * 3.7 + x0)).translate(x0 + 0.04 + (k + 0.5) * pw, yb + 0.325 + 0.018 * hash(k * 5.1 + x0), (za + zc) / 2)); for (const q of [0.14, 0.86]) addTo(S, mWoodD, tm_plank(W - 0.1, 0.07, 0.2).translate((x0 + x1) / 2, yb + 0.43, za + (zc - za) * q)); }   // GOODS_702: גג של קרשים (עד כאן לוח אחד)    // הגג (מעל דלת של חנות סגורה - סוכך)
          for (let k = 0; k < 5; k++) { const bx = x0 + 1 + k * (W - 2) / 4; box(S, mWoodD, bx - 0.14, bx + 0.14, fl + HT + ry - 0.32, fl + HT + ry, Math.min(zb, zf + f * 0.3), Math.max(zb, zf + f * 0.3)); }   // קצות הקורות שתחתיו
          const cx = (x0 + x1) / 2;
          if (kind === "ptm") {
            // חזית החנות: כותל ודלת; מעל הדלת חלון קטן, ״המפתח בחלון שעל גבי הפתח״ - כמה סגורות, והמפתח בו
            const dx0 = cx - 1.2, dx1 = cx + 1.2, DH = 4.4, wz0 = Math.min(zf, zf - f * T), wz1 = Math.max(zf, zf - f * T);
            box(S, mStone, x0 + T, dx0, base, fl + HT, wz0, wz1); box(S, mStone, dx1, x1 - T, base, fl + HT, wz0, wz1);
            box(S, mStone, dx0, dx1, fl + DH, fl + 4.9, wz0, wz1);                                       // the lintel
            box(S, mStone, dx0, cx - 0.45, fl + 4.9, fl + 5.6, wz0, wz1); box(S, mStone, cx + 0.45, dx1, fl + 4.9, fl + 5.6, wz0, wz1);   // סביב החלון
            box(S, mStone, dx0, dx1, fl + 5.6, fl + HT, wz0, wz1);
            box(S, mWoodD, cx - 0.45, cx + 0.45, fl + 4.9, fl + 5.6, Math.min(zf - f * 0.42, zf - f * 0.5), Math.max(zf - f * 0.42, zf - f * 0.5));   // אחורי החלון (גומחה בכותל)
            box(S, mStoneD, cx - 0.6, cx + 0.6, fl + 4.8, fl + 4.9, Math.min(zf - f * 0.42, zf + f * 0.22), Math.max(zf - f * 0.42, zf + f * 0.22));   // אדנו, מעט בולט מן הכותל
            box(S, mWoodD, dx0 - 0.08, dx1 + 0.08, fl + DH, fl + DH + 0.12, Math.min(zf, zf + f * 0.1), Math.max(zf, zf + f * 0.1));
            const shut = (i + j) % 3 === 1;
            const leaf = new Mesh(new BoxGeometry(2.4, DH - 0.05, 0.14).translate(1.2, (DH - 0.05) / 2, 0), mWood); leaf.castShadow = true;
            leaf.position.set(dx0, fl, zf - f * 0.3); leaf.rotation.y = shut ? 0 : f * 1.75; SKP.add(leaf);
            if (shut) {   // המפתח, מונח בחלון שמעל הדלת
              const kg = new Group(); kg.position.set(cx, fl + 4.9, zf - f * 0.12); kg.rotation.y = 0.25; SKP.add(kg);
              const mKey = std(0xb38b42, { metalness: 0.75, roughness: 0.35, emissive: 0x2a1a06 });
              { const kk = 0.86 / 0.27; kg.add(new Mesh(tm_keyG(0.27).scale(kk, kk, kk).rotateZ(Math.PI / 2).rotateX(Math.PI / 2).translate(-0.48, 0.045, 0), mKey)); }   // KEY_702
              for (const o of kg.children) { o.userData.noPick = true; o.castShadow = true; }
              SKO.spots.key = SKO.spots.key || [cx, fl + 4.95, zf - f * 0.2, f];
            }
            // הסחורה, בשני אופנים (המחלוקת): בשר הטבחים על ווים תחת קורה, והגרדום שלהם - או חבילות מוכרי הצמר
            box(Bu, mWoodD, x0 + 1, x1 - 1, fl + 4.0, fl + 4.25, zi(3.2), zi(3.5));
            // SHUK_REAL_503: רבע תלוי בשוקו - צר אצל הוו, מלא למטה, קצה עצם למעלה - לא כדור
            for (let k = 0; k < 4; k++) { const hx = x0 + 2.2 + k * 2.0; carcass(Bu, hx, fl + 3.82, zi(3.35), 0.95 + (k % 2) * 0.1, (f > 0 ? 0 : Math.PI) + (k % 2 ? 0.25 : -0.2)); }
            for (let k = 0; k < 3; k++) { const hx = x0 + 2.8 + k * 2.4; cyl(Bu, mIron, 0.012, 0.012, 0.3, hx, fl + 3.85, zi(4.6), 4); addTo(Bu, mLeg, new LatheGeometry(MEAT, 10).scale(0.55, 0.55, 0.42).translate(hx, fl + 3.7, zi(4.6))); }
            // שולחן הטבח: משטחו, רגליו, נתחי בשר עליו, שתי סכינים ומאזניים
            box(Bu, mWood, x0 + 4.2, x0 + 7.6, fl + 1.35, fl + 1.5, zi(7.4), zi(6.2)); for (const [a, b] of [[4.35, 7.25], [7.45, 7.25], [4.35, 6.35], [7.45, 6.35]]) box(Bu, mWoodD, x0 + a - 0.08, x0 + a + 0.08, fl, fl + 1.35, zi(b) - 0.08, zi(b) + 0.08);
            for (let k = 0; k < 5; k++) { const cxk = x0 + 4.5 + k * 0.6, czk = (zi(7.0) + zi(6.6)) / 2; addTo(Bu, mRed, tm_moundG(1, k + 3, 0).scale(0.22, 0.11, 0.16).rotateY(k * 0.7).translate(cxk, fl + 1.56, czk)); addTo(Bu, mLeg, new SphereGeometry(1, 8, 5).scale(0.17, 0.05, 0.035).translate(cxk, fl + 1.57, czk + 0.14)); }
            for (let k = 0; k < 2; k++) { box(Bu, mIron, x0 + 6.6 + k * 0.4, x0 + 6.62 + k * 0.4, fl + 1.5, fl + 1.52, zi(6.9), zi(6.5)); box(Bu, mWoodD, x0 + 6.58 + k * 0.4, x0 + 6.64 + k * 0.4, fl + 1.5, fl + 1.54, zi(6.5), zi(6.3)); }
            balance(Bu, x0 + 7.2, fl + 1.5, (zi(7.2) + zi(6.6)) / 2);
            cyl(Bu, mWood, 0.55, 0.6, 1.1, x0 + 2.2, fl + 0.55, zi(6.5), 14);
            // SHUK_REAL_503: הצמר בשקים של בד גס קשורים בפיהם, וגיזות צבורות עליהם
            // SHUK_WOOL2_503 (יוני: ״איך נראה צמר טווי״): הצמר הטווי בפקעות (hank) - חוט שנכרך בעיגול גדול ונשזר על עצמו כצמה - בגווני
            // הצמר הטבעיים (לבן, אפור, חום); תלויות על מוט, ערומות על מדפים ובסלים; ושקי צמר גולמי. הכול בחירת מודל
            box(Wo, mWoodD, x0 + 0.9, x1 - 0.9, fl + 3.9, fl + 3.98, zi(3.4), zi(3.3));
            for (let k = 0; k < 9; k++) hank(Wo, x0 + 1.3 + k * 0.9, fl + 3.85, zi(3.35), k, true);
            for (const sy of [1.4, 2.4]) { box(Wo, mWoodD, x0 + 0.8, x1 - 0.8, fl + sy, fl + sy + 0.08, zi(D - 1.2), zi(D - 0.5)); for (let k = 0; k < 12; k++) hank(Wo, x0 + 1.1 + k * 0.7, fl + sy + 0.13, zi(D - 0.85), k + 3, false); }
            for (let k = 0; k < 3; k++) { const bx = x0 + 2.2 + k * 2.4, bz = zi(6.0); basket(Wo, 1.1, bx, fl, bz); for (let h = 0; h < 4; h++) hank(Wo, bx - 0.2 + (h % 2) * 0.35, fl + 0.36 + Math.floor(h / 2) * 0.12, bz - 0.15 + (h % 2) * 0.1, h + k, false); }
            for (let k = 0; k < 2; k++) { const bx = x0 + 3.4 + k * 2.4, bz = zi(7.8); addTo(Wo, mSack, SACKG.clone().scale(0.9, 0.85, 0.9).translate(bx, fl, bz)); }
            // GOODS_OUT_603 (יוני, 14.12.2026, 22: ״כן״ - שהסחורה תיראה מן הרחוב): לפני כל חנות פתוחה, תחת שולי הגג - בשני האופנים:
            // קורה על שני עמודים, ועליה רבעי בשר תלויים, ושולחן קטן ובו נתחים; או מוט ועליו פקעות צמר, ושני שקים. בחנות הנעולה -
            // כלום (״נועלין פתח חנותן״). המקום והכמות - בחירת מודל
            if (!shut) {
              const zo = zf + f * 0.95, gL = gAt(x0 + 1.2, zo), gR = gAt(x1 - 1.2, zo), gM = Math.min(gL, gR);
              for (const [px, gg] of [[x0 + 1.2, gL], [x1 - 1.2, gR]]) { box(Bu, mWoodD, px - 0.1, px + 0.1, gg, gg + 3.9, zo - 0.1, zo + 0.1); box(Wo, mWoodD, px - 0.08, px + 0.08, gg, gg + 3.3, zo - 0.08, zo + 0.08); }
              box(Bu, mWoodD, x0 + 1.0, x1 - 1.0, gM + 3.9, gM + 4.1, zo - 0.11, zo + 0.11);
              for (let k = 0; k < 3; k++) carcass(Bu, x0 + 2.6 + k * 2.2, gM + 3.72, zo, 0.95, (f > 0 ? Math.PI : 0) + (k % 2 ? 0.3 : -0.25));
              { const tz = zf + f * 1.35, tg = gAt(cx + 2.6, tz); box(Bu, mWood, cx + 1.9, cx + 3.3, tg + 1.25, tg + 1.37, Math.min(tz - 0.45, tz + 0.45), Math.max(tz - 0.45, tz + 0.45));
                for (const [a, b2] of [[2.0, -0.35], [3.2, -0.35], [2.0, 0.35], [3.2, 0.35]]) box(Bu, mWoodD, cx + a - 0.05, cx + a + 0.05, tg, tg + 1.25, tz + b2 - 0.05, tz + b2 + 0.05);
                for (let k = 0; k < 3; k++) addTo(Bu, mRed, tm_moundG(1, k + 13, 0).scale(0.2, 0.1, 0.15).rotateY(k * 0.9).translate(cx + 2.2 + k * 0.42, tg + 1.43, tz)); }
              box(Wo, mWoodD, x0 + 1.0, x1 - 1.0, gM + 3.3, gM + 3.42, zo - 0.07, zo + 0.07);
              for (let k = 0; k < 7; k++) hank(Wo, x0 + 1.6 + k * 0.95, gM + 3.28, zo, k + 5, true);
              for (let k = 0; k < 2; k++) { const bx = cx + 1.9 + k * 1.3, bz = zf + f * 1.3; addTo(Wo, mSack, SACKG.clone().scale(0.75, 0.7, 0.75).translate(bx, gAt(bx, bz), bz)); }
            }
            return;
          }
          // חזית פתוחה: דלפק, ומעבר בצדו; מעליו סוכך בד, צבעו לפי החנות
          { const aw = tm_awningG(W - 0.8, 2.4, 0.32, i * 5 + j * 11 + f); for (const [q, m] of [[aw.cloth, mAwn[(i * 3 + j) % 5]], [aw.wood, mWoodD]]) { if (f < 0) q.rotateY(Math.PI); addTo(Gd, m, q.translate((x0 + x1) / 2, fl + HT - 0.45, zf + f * 0.3)); } }   // GOODS_702: בד ששוקע בין החבלים, פסים ושוליים (עד כאן לוח)
          const cz0 = Math.min(zf, zf - f * 1.0), cz1 = Math.max(zf, zf - f * 1.0);
          box(S, mStoneD, x0 + T, x1 - T - 2.6, base, fl + 1.6, cz0, cz1);   // (1.6: קרן הברך של ההולך פוגשת בו - הוא אינו נכנס לתוכו)
          const top = fl + 1.6, czm = zf - f * 0.5;
          if (kind === "rok") {
            for (let k = 0; k < 6; k++) addTo(Gd, k % 2 ? mGlassG : mGlassB, FLASKG.clone().translate(x0 + 2.75 + k * 0.28, top, czm + f * 0.25));
            balance(Gd, x0 + 5.6, top, czm);
            box(Gd, mWoodD, x0 + 0.8, x1 - 0.8, fl + 4.6, fl + 4.7, zi(D - 1.1), zi(D - 0.5)); for (let k = 0; k < 9; k++) jar(Gd, k % 2 ? mClay : mStoneD, 0.5, x0 + 1.2 + k * 0.95, fl + 4.7, zi(D - 0.8));
            for (let k = 0; k < 3; k++) { const sx = x0 + 1.4 + k * 1.3, sz = zi(5.6); addTo(Gd, mSack, SACKG.clone().scale(0.6, 0.55, 0.6).translate(sx, fl, sz)); addTo(Gd, mSpice[(k + 1) % 4], tm_moundG(1, k + 21, 26, true).scale(0.29, 0.2, 0.29).translate(sx, fl + 0.63, sz)); }
            for (let k = 0; k < 3; k++) jar(Gd, mClay, 0.85 + (k % 2) * 0.2, x0 + 1.4 + k * 0.9, top, czm);
            cyl(Gd, mStoneD, 0.32, 0.26, 0.3, x0 + 4.6, top + 0.15, czm, 14); cyl(Gd, mWoodD, 0.05, 0.06, 0.55, x0 + 4.65, top + 0.45, czm, 6, 0, 0.4);
            for (let k = 0; k < 4; k++) { const bx = x0 + 1.4 + k * 1.6, bz = zf + f * 1.0, by = gAt(bx, bz) + 0.2; basket(Gd, 1.0, bx, by, bz); addTo(Gd, mSpice[k], tm_moundG(1, k + 31, 40, true).scale(0.46, 0.3, 0.46).translate(bx, by + 0.36, bz)); }
            for (const sy of [2.2, 3.4]) { box(Gd, mWoodD, x0 + 0.8, x1 - 0.8, fl + sy, fl + sy + 0.1, zi(D - 1.1), zi(D - 0.5)); for (let k = 0; k < 9; k++) jar(Gd, k % 3 ? mClay : mStoneD, 0.5, x0 + 1.2 + k * 0.95, fl + sy + 0.1, zi(D - 0.8)); }
          } else if (kind === "tzor") {
            cyl(Gd, mClay, 0.6, 0.7, 1.2, x1 - 1.6, fl + 0.6, zi(D - 1.5), 14); cyl(Gd, mGlow, 0.5, 0.5, 0.06, x1 - 1.6, fl + 1.22, zi(D - 1.5), 14);
            cyl(Gd, mWoodD, 0.32, 0.36, 0.8, cx, fl + 0.4, zi(5), 12); box(Gd, mDark, cx - 0.35, cx + 0.35, fl + 0.8, fl + 1.1, zi(5.18), zi(4.82));
            for (let k = 0; k < 6; k++) { const q = new TorusGeometry(0.1, 0.03, 6, 14).rotateX(Math.PI / 2); addTo(Gd, mGold, q.translate(x0 + 1.2 + k * 0.85, top + 0.04, czm)); }
            for (let k = 0; k < 4; k++) cyl(Gd, mGold, 0.08, 0.1, 0.24, x0 + 1.5 + k * 1.4, top + 0.12, czm + f * 0.2, 10);
            box(Gd, mCloth[1], x0 + 0.9, x1 - 3.4, top, top + 0.015, czm - 0.42, czm + 0.42);   // בד כהה על הדלפק, והתכשיטים עליו
            for (let k = 0; k < 10; k++) { const q = new TorusGeometry(0.07 + (k % 3) * 0.03, 0.018, 6, 14).rotateX(Math.PI / 2); addTo(Gd, k % 3 ? mGold : mSilver, q.translate(x0 + 1.1 + k * 0.55, top + 0.03, czm - f * 0.25)); }
            for (let k = 0; k < 3; k++) addTo(Gd, mGold, FLASKG.clone().scale(1.2, 1.1, 1.2).translate(x0 + 4.0 + k * 0.5, top + 0.015, czm + f * 0.28));
            balance(Gd, x1 - 3.7, top, czm);
            // שולחן העבודה שמאחור: כליו, כור ההיתוך, והמפוח ליד הכבשן
            box(Gd, mWood, x0 + 0.8, x0 + 5.5, fl + 1.2, fl + 1.32, zi(D - 1.4), zi(D - 0.55)); box(Gd, mWoodD, x0 + 0.9, x0 + 1.05, fl, fl + 1.2, zi(D - 1.3), zi(D - 0.65)); box(Gd, mWoodD, x0 + 5.25, x0 + 5.4, fl, fl + 1.2, zi(D - 1.3), zi(D - 0.65));
            for (let k = 0; k < 6; k++) box(Gd, k % 2 ? mIron : mWoodD, x0 + 1.2 + k * 0.6, x0 + 1.5 + k * 0.6, fl + 1.32, fl + 1.38, zi(D - 1.1), zi(D - 0.9));
            cyl(Gd, mClay, 0.14, 0.1, 0.2, x1 - 1.6, fl + 1.32, zi(D - 1.5), 10);
            addTo(Gd, mSack, new BoxGeometry(0.7, 0.25, 0.45).translate(x1 - 2.75, fl + 0.6, zi(D - 1.5))); cyl(Gd, mWoodD, 0.04, 0.06, 0.5, x1 - 2.25, fl + 0.6, zi(D - 1.5), 6, 0, Math.PI / 2);
          } else {   // הרוכלים: סלים, גלילי בד, חבילות; שטיחים תלויים על הכתלים, קערות, חבל, ועוד סלים על הרצפה
            for (const [sx, k] of [[x0 + T + 0.02, 0], [x1 - T - 0.02, 1]]) addTo(Gd, mRugs[(k + i + j) % 3], new PlaneGeometry(2.6, 3.6).rotateY(Math.PI / 2).translate(sx + (k ? -0.01 : 0.01), fl + 2.6, zi(5.6)));
            for (let k = 0; k < 4; k++) for (let h = 0; h < 3 - (k % 2); h++) addTo(Gd, k % 2 ? mClay : mStoneD, BOWLG.clone().translate(x0 + 3.6 + k * 0.7, top + h * 0.06, czm));
            for (let k = 0; k < 3; k++) { basket(Gd, 0.9, x0 + 1.4 + k * 1.2, fl, zi(6.2)); basket(Gd, 0.75, x0 + 1.4 + k * 1.2, fl + 0.3, zi(6.2)); }
            addTo(Gd, mSack, new TorusGeometry(0.3, 0.09, 8, 18).rotateX(Math.PI / 2).translate(x1 - 1.5, fl + 0.09, zi(6.6))); addTo(Gd, mSack, new TorusGeometry(0.26, 0.08, 8, 18).rotateX(Math.PI / 2).translate(x1 - 1.5, fl + 0.25, zi(6.6)));
            for (let k = 0; k < 3; k++) basket(Gd, 0.7, x0 + 1.4 + k * 1.3, top, czm);
            for (let k = 0; k < 4; k++) addTo(Gd, mCloth[(k + i) % 5], new CylinderGeometry(0.22, 0.22, 1.6, 10).rotateZ(Math.PI / 2).translate(cx + 0.2, fl + 2.3 + k * 0.48, zi(D - 0.9)));
            box(Gd, mWoodD, x0 + 0.8, x1 - 0.8, fl + 2.0, fl + 2.06, zi(D - 1.2), zi(D - 0.5));
            for (let k = 0; k < 2; k++) { const bx = x1 - 1.6 - k * 1.2, bz = zf + f * 0.9; addTo(Gd, mAwn[(k + 2 + i) % 5], tm_bundleG(i * 7 + j * 3 + k, 0.46).rotateY(k * 1.3 + i).translate(bx, gAt(bx, bz) + 0.2, bz)); }   // GOODS_702: צרור של בד קשור (עד כאן כדור)
          }
          SKO.spots.merchants.push([cx - 1.2, zf - f * 2.0, f > 0 ? 0 : Math.PI, fl]);   // הסוחר, מאחורי הדלפק, פניו אל הרחוב
        };
        const SKP = new Group(); SKP.name = "shukShops"; SK.add(SKP);
        SKO.spots.merchants = [];
        const KINDS = ["rok", "tzor", "roch", "ptm"];
        for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const x0 = 164 + j * 42 + i * W; shop(x0, -239, 1, KINDS[j], i, j); shop(x0, -225, -1, KINDS[j], i + 1, j); }
        // ---- השוק העליון: מרפסת שלוש אמות מעל הרחוב, בקצהו המערבי, ומדרגות יורדות אליו
        const UX0 = 114, UX1 = 156, UZ0 = -262, UZ1 = -204;
        const ug = Math.max(gAt(UX0, UZ0), gAt(UX1, UZ0), gAt(UX0, UZ1), gAt(UX1, UZ1)), UY = ug + 3.2;
        box(S, mStoneD, UX0, UX1, ug - 1.5, UY, UZ0, UZ1);
        for (let k = 0; k < 6; k++) { const sx = UX1 + k * 1.0; box(S, mStoneD, sx, sx + 1.0, ug - 1.5, UY - (k + 1) * (UY - gAt(UX1 + 6, -232) - 0.2) / 6.5, -239, -225); }
        for (let i = 0; i < 3; i++) {   // שלוש חנויות לכל צד, חזיתותיהן אל אמצע המרפסת
          for (const [zf, f] of [[-249, 1], [-217, -1]]) {
            const x0 = UX0 + 1 + i * 13.2, x1 = x0 + 12.6, zb = zf - f * 12;
            box(S, mStone, x0, x1, UY, UY + 5.5, Math.min(zb, zb + f * T), Math.max(zb, zb + f * T));
            for (const xs of [x0, x1 - T]) box(S, mStone, xs, xs + T, UY, UY + 5.5, Math.min(zf, zb), Math.max(zf, zb));
            { const za = Math.min(zb, zf + f * 1.4), zc = Math.max(zb, zf + f * 1.4), yb = UY + 5.5, n = Math.round((x1 - x0 + 0.2) / 0.78), pw = (x1 - x0 + 0.2) / n; box(S, mRoof, x0 - 0.08, x1 + 0.08, yb, yb + 0.3, za + 0.04, zc - 0.04); for (let k = 0; k < n; k++) addTo(S, mRoof, tm_plank(pw - 0.03, 0.13, zc - za + 0.1 * hash(k * 2.9 + x0)).translate(x0 - 0.1 + (k + 0.5) * pw, yb + 0.37 + 0.018 * hash(k * 5.1 + x0), (za + zc) / 2)); for (const q of [0.14, 0.86]) addTo(S, mWoodD, tm_plank(x1 - x0 + 0.18, 0.07, 0.2).translate((x0 + x1) / 2, yb + 0.475, za + (zc - za) * q)); }   // GOODS_702
          }
        }
        // הכובסים (הפירוש הראשון של הברטנורא): שקתות אבן עם מים, ובגדים תלויים על חבלים לייבוש
        for (let k = 0; k < 3; k++) {   // (חלולה: רצפה, ארבעה צדדים, והמים בתוכה)
          // SHUK_WASH2_503 (יוני: ״הן סתם עומדות עם ידיים באויר״): שקתות נמוכות, והכובסים יושבים לצדן וידיהם במים
          const tx0 = UX0 + 6 + k * 12, z0 = -234.0, z1 = -231.6;
          box(Wa, mStone, tx0, tx0 + 4, UY, UY + 0.12, z0, z1);
          box(Wa, mStone, tx0, tx0 + 4, UY, UY + 0.5, z0, z0 + 0.1); box(Wa, mStone, tx0, tx0 + 4, UY, UY + 0.5, z1 - 0.1, z1);
          box(Wa, mStone, tx0, tx0 + 0.1, UY, UY + 0.5, z0, z1); box(Wa, mStone, tx0 + 3.9, tx0 + 4, UY, UY + 0.5, z0, z1);
          box(Wa, mWater, tx0 + 0.1, tx0 + 3.9, UY + 0.42, UY + 0.45, z0 + 0.1, z1 - 0.1);
          sph(Wa, mCloth[k % 5], 0.5, 0.06, 0.35, tx0 + 2, UY + 0.45, (z0 + z1) / 2);   // בגד במים
        }
        for (let k = 0; k < 4; k++) { const lx = UX0 + 4 + k * 10; for (const lz of [-241, -223]) cyl(Wa, mWoodD, 0.08, 0.1, 3.6, lx, UY + 1.8, lz, 6); }
        // סלי הכביסה - בגדים צבורים בהם - מקל חביטה ליד כל שוקת, וכדי מים (SHUK_WASH_503)
        for (let k = 0; k < 3; k++) {
          const bx = UX0 + 11 + k * 12, bz = -232.6; basket(Wa, 1.15, bx, UY, bz);
          for (let h = 0; h < 4; h++) sph(Wa, mCloth[(h + k) % 5], 0.22, 0.13, 0.18, bx - 0.15 + (h % 2) * 0.3, UY + 0.4 + Math.floor(h / 2) * 0.1, bz - 0.12 + (h % 2) * 0.22);
          cyl(Wa, mWoodD, 0.04, 0.06, 1.2, UX0 + 5.7 + k * 12, UY + 0.55, -234.35, 6, 0.35);   // SHUK_WASH3_503: מקל החביטה בקצה המערבי של השוקת, בצדה הרחוק (הוא עמד במקום שהסוחט יושב)
          jar(Wa, mClay, 1.2, UX0 + 5.3 + k * 12, UY, -230.2);
        }
        for (const bx of [UX0 + 11.6, UX0 + 35.6]) { basket(Wa, 1.0, bx, UY, -224.8); for (let h = 0; h < 3; h++) box(Wa, mCloth[(h + 2) % 5], bx - 0.3, bx + 0.3, UY + 0.33 + h * 0.05, UY + 0.37 + h * 0.05, -225.05, -224.55); }
        for (const lz of [-241, -223]) { cyl(Wa, mWoodD, 0.025, 0.025, 30, UX0 + 19, UY + 3.4, lz, 4, 0, Math.PI / 2); for (let k = 0; k < 6; k++) { const q = (k + (lz > -232 ? 2 : 0)) % 5, kd = (k * 2 + (lz > -232 ? 1 : 0)) % 3 === 1 ? 1 : 0; addTo(Wa, kd ? mAwn[q] : mCloth[q], tm_garmentG(kd, kd ? 2.0 : 2.3, kd ? 1.9 : 2.35, k * 3 + lz).translate(UX0 + 6.5 + k * 4.6, UY + 3.4, lz)); } }   // GOODS_702: כותנות ויריעות תלויות (עד כאן לוחות)
        // ---- שוק הבהמות, בקצה המזרחי: שלוש דירים של עמודים ומוטות (מעבר מן הרחוב), צאן ובקר
        const pen = (x0, x1, z0, z1, gapAt) => {
          const post = (x, z) => cyl(S, mWoodD, 0.12, 0.14, 1.9, x, gAt(x, z) + 0.75, z, 6);
          const rail = (xa, za, xb, zb2) => { for (const h of [0.6, 1.3]) { const len = Math.hypot(xb - xa, zb2 - za), mx = (xa + xb) / 2, mz = (za + zb2) / 2; addTo(S, mWood, new BoxGeometry(len, 0.12, 0.1).rotateY(-Math.atan2(zb2 - za, xb - xa)).translate(mx, gAt(mx, mz) + h, mz)); } };
          const side = (xa, za, xb, zb2, gap) => {
            const n = Math.max(1, Math.round(Math.hypot(xb - xa, zb2 - za) / 2.5));
            for (let k = 0; k <= n; k++) post(xa + (xb - xa) * k / n, za + (zb2 - za) * k / n);
            for (let k = 0; k < n; k++) { if (gap && k === Math.floor(n / 2)) continue; rail(xa + (xb - xa) * k / n, za + (zb2 - za) * k / n, xa + (xb - xa) * (k + 1) / n, za + (zb2 - za) * (k + 1) / n); }
          };
          side(x0, z0, x1, z0, gapAt === "n"); side(x1, z0, x1, z1, gapAt === "e"); side(x1, z1, x0, z1, gapAt === "s"); side(x0, z1, x0, z0, gapAt === "w");
        };
        pen(336, 362, -292, -266, "w"); pen(336, 348, -258, -244, "s"); pen(352, 362, -258, -244, "s");
        box(S, mStone, 340, 348, gAt(344, -283) - 0.6, gAt(344, -283) + 0.8, -284.5, -283);   // a trough
        { const mHay = std(0xc9a85a, { roughness: 1 }); SKO.hay = [[358.5, -288.5], [359.5, -269.5], [338.6, -255.8]]; for (const [hx, hz] of SKO.hay) addTo(Gd, tm_strawM(), tm_ringBody([[1.25, 0], [1.12, 0.1], [0.92, 0.28], [0.62, 0.42], [0.3, 0.5], [0.02, 0.52]], 26, (a, u) => 1 + 0.1 * Math.sin(3 * a + hx) + 0.06 * Math.sin(7 * a + hz + u * 5), (p) => { p[2] *= 0.8; }, [2.6, 1]).translate(hx, gAt(hx, hz) + 0.05, hz)); }   // GOODS_702
        box(S, mStone, 353, 361, gAt(357, -257) - 0.6, gAt(357, -257) + 0.8, -257.6, -256.6); box(S, mWater, 353.2, 360.8, gAt(357, -257) + 0.7, gAt(357, -257) + 0.74, -257.45, -256.75);
        box(S, mWater, 340.2, 347.8, gAt(344, -283) + 0.7, gAt(344, -283) + 0.74, -284.3, -283.2);
        yield* flush(S, SK, true); yield* flush(Gd, SK, false);
        const Bg = new Group(); Bg.name = "shukButchers"; SK.add(Bg); yield* flush(Bu, Bg, false);
        const Wg = new Group(); Wg.name = "shukWool"; SK.add(Wg); yield* flush(Wo, Wg, false);
        const Ag = new Group(); Ag.name = "shukLaunderers"; SK.add(Ag); yield* flush(Wa, Ag, false);
        // PERF_800 (יוני, 29.12.2026: ״במצב הליכה לא יכנס לתוך ברכות המים של הכובסים״): מעל כל שוקת גוף שאינו נראה, להליכה בלבד - מחסום (walkBarrier), כמו גדר: אין
        // מטפסים עליו ואין קופצים מעליו. הוא בקבוצת הכובסים, ולכן קיים רק כשהשקתות מוצגות
        { const cl = ctx2.camera && ctx2.camera.layers, bm = new MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: DoubleSide });
          for (let k = 0; k < 3; k++) { const tx0 = UX0 + 6 + k * 12, q = new Mesh(new BoxGeometry(4, 1.6, 2.4), bm); q.position.set(tx0 + 2, UY + 0.8, -232.8); q.name = "shukTroughSolid"; q.userData.noPick = q.userData.walkFloor = q.userData.walkBarrier = true; q.castShadow = q.receiveShadow = false; q.layers = new Layers(); q.layers.test = (l) => l !== cl; Ag.add(q); } }
        parts = { butch: Bg, wool: Wg, wash: Ag };
        // SHUK_SIGN_503 (יוני: ״תעשה שילוט בכניסה לכל רחוב ואולי גם באמצעו, כמו שילוט רחוב של היום, או כל רעיון אחר לשלט״): על עמוד
        // עץ בשולי הרחוב, לוח אבן ושם השוק חקוק בו משני צדיו, ניצב לרחוב, כשלט רחוב של היום - בכניסה לכל שוק ובאמצעו. שמות שבמקורות:
        // ״שוק של פטמים״ / ״שוק של צמרים״ (עירובין קא.), ״השוק העליון״ (שקלים ח, א), ״סוחרי בהמה״ (שקלים ז, ב); ״שוק הרקחים״,
        // ״שוק הצורפים״ ו״שוק הרוכלים״ - ניסוח המודל לפי נחמיה ג. צורת השלט והכתב - בחירת מודל
        const signMat = (text) => {
          const cv2 = document.createElement("canvas"); cv2.width = 512; cv2.height = 160; const g2 = cv2.getContext("2d");
          const gr = g2.createLinearGradient(0, 0, 0, 160); gr.addColorStop(0, "#d6c6a4"); gr.addColorStop(1, "#bfae8a"); g2.fillStyle = gr; g2.fillRect(0, 0, 512, 160);
          g2.strokeStyle = "#7d6a4c"; g2.lineWidth = 6; g2.strokeRect(10, 10, 492, 140); g2.lineWidth = 2; g2.strokeRect(20, 20, 472, 120);
          g2.direction = "rtl"; g2.textAlign = "center"; g2.textBaseline = "middle"; let fs = 76; g2.font = `bold ${fs}px "Frank Ruhl Libre", "David Libre", "Times New Roman", serif`;
          while (g2.measureText(text).width > 440 && fs > 30) { fs -= 4; g2.font = `bold ${fs}px "Frank Ruhl Libre", "David Libre", "Times New Roman", serif`; }
          g2.fillStyle = "rgba(255,248,230,0.55)"; g2.fillText(text, 257, 83); g2.fillStyle = "#3e3020"; g2.fillText(text, 256, 81);
          return new MeshStandardMaterial({ map: tmSrgb(new CanvasTexture(cv2)), roughness: 0.85 });
        };
        const mPlate = std(0xbfae8a, { roughness: 0.9 });
        const sign = (par, text, x, z, yaw, y) => {   // הלוח פונה אל +-x כש־yaw 0 (לרוחב הרחוב), ושני פניו - השם
          const g = new Group(); g.position.set(x, y != null ? y : gAt(x, z) + 0.2, z); g.rotation.y = yaw || 0; par.add(g);
          const post = new Mesh(new CylinderGeometry(0.09, 0.11, 3.12, 8).translate(0, 1.56, 0), mWoodD); post.castShadow = true; g.add(post);   // SIGN_POST_603 (יוני, 14.12.2026: ״העץ שמחזיק את העומד ממשיך גם למודעה״): העמוד נגמר בתחתית הלוח (עד 6.0.2 עלה דרכו, ועבה ממנו - והסתיר את הכתב)
          const m = signMat(text), pl = new Mesh(new BoxGeometry(0.14, 0.9, 2.9), [mPlate, mPlate, mPlate, mPlate, mPlate, mPlate]);
          pl.position.set(0, 3.55, 0); pl.castShadow = true; g.add(pl);
          for (const sd of [1, -1]) { const f2 = new Mesh(new PlaneGeometry(2.86, 0.88), m); f2.position.set(sd * 0.072, 3.55, 0); f2.rotation.y = sd * Math.PI / 2; g.add(f2); }
          g.traverse((o) => { o.userData.noPick = true; });
          return g;
        };
        const NAMES = ["שוק הרקחים", "שוק הצורפים", "שוק הרוכלים"];
        for (let j = 0; j < 3; j++) for (const dx of [1.2, 21]) sign(SK, NAMES[j], 164 + j * 42 + dx, -229.2, 0);
        for (const dx of [1.2, 21]) { sign(Bg, "שוק של פטמים", 290 + dx, -229.2, 0); sign(Wg, "שוק של צמרים", 290 + dx, -229.2, 0); }
        sign(SK, "סוחרי בהמה", 333.6, -232, 0);
        sign(SK, "השוק העליון", 154.2, -226.4, 0, UY);   // (על המרפסת, בראש המדרגות)
        // SHUK_OWNERS_503 (יוני: ״אם יש שמות של אנשים - תוסיף שילוט מעל כל חנות למי היתה שייכת״): השמות שבמקורות - נחמיה ג, ח: ״עזיאל
        // בן־חרהיה צורפים״ (רש״י: ״אותה משפחה היתה נקראת על שם אומנותם״), ״חנניה בן־הרקחים״; ג, לא: ״מלכיה בן־הצרפי״. שם הם בונים את החומה;
        // שהיו להם חנויות בשוק - בחירת מודל (וכך בכרטיס). לוח עץ תלוי מתחת לשולי הגג, לפני החנות, השם לרחוב. לשאר החנויות אין שמות במקורות
        const ownerSign = (text, i, j, north) => {
          const x0 = 164 + j * 42 + i * W, x1 = x0 + W, zf = north ? -239 : -225, f = north ? 1 : -1, zb = zf - f * D;
          const gy = Math.max(gAt(x0, zf), gAt(x1, zf), gAt(x0, zb), gAt(x1, zb)), fl = gy + 0.35, ry = ((i * 7 + j * 3) % 3) * 0.3, cx = (x0 + x1) / 2, zz = zf + f * 0.36;
          const g = new Group(); g.position.set(cx, fl + HT + ry + 0.4 + 0.62, zf + f * 0.25); g.rotation.y = north ? 0 : Math.PI; SK.add(g);   // על שפת הגג הקדמית, מעל הסוכך (תחתיו - הסוכך הסתיר אותו מן הרחוב)
          const bd = new Mesh(new BoxGeometry(3.6, 0.72, 0.1), mWoodD); g.add(bd);
          const fc = new Mesh(new PlaneGeometry(3.5, 0.66), signMat(text)); fc.position.z = 0.052; g.add(fc);
          for (const sx of [-1.4, 1.4]) { const ps = new Mesh(new BoxGeometry(0.12, 0.3, 0.12), mWoodD); ps.position.set(sx, -0.5, -0.06); g.add(ps); }   // שני עמודים קצרים על הגג
          g.traverse((o) => { o.userData.noPick = true; o.castShadow = true; });
        };
        ownerSign("עזיאל בן־חרהיה", 0, 1, true);
        ownerSign("מלכיה בן־הצרפי", 2, 1, false);
        ownerSign("חנניה בן־הרקחים", 1, 0, true);
        // הצאן (ערכת הטלאים, גדולים): עומדים, רועים ורובצים, בשני הדירים המערביים
        try {
          const LK = ctx2.H.lambKit(), rnd = (() => { let q = 5031213; return () => { q = (q * 1664525 + 1013904223) >>> 0; return q / 4294967296; }; })();
          const spots = [];
          const fill = (x0, x1, z0, z1, n) => { let tries = 0; while (n > 0 && tries++ < 400) { const x = x0 + 2.2 + rnd() * (x1 - x0 - 4.4), z = z0 + 2.2 + rnd() * (z1 - z0 - 4.4); if (spots.some((p) => Math.hypot(p[0] - x, p[1] - z) < 2.2) || (SKO.hay || []).some((h) => Math.hypot(h[0] - x, h[1] - z) < 2.4) || (x > 339 && x < 349 && z > -286.5 && z < -281)) continue; spots.push([x, z, rnd() * Math.PI * 2, ["stand", "graze", "lie"][Math.floor(rnd() * 3)]]); n--; } };
          fill(336, 362, -292, -266, 16); fill(336, 348, -258, -244, 6);
          const nS = spots.length; fill(336, 362, -292, -266, 8); fill(336, 348, -258, -244, 3);   // SHUK_MORE_503: גם עזים (אותו המבנה, כהות)
          const M4 = new Matrix4(), Q = new Quaternion(), V = new Vector3(), Sc = new Vector3(1.6, 1.6, 1.6), YA = new Vector3(0, 1, 0);
          const goatM = LK.mat.clone(); goatM.bumpScale = 0.7; const goatF = LK.mat.clone(); goatF.color = new Color(0x4a3a2e);   // BEAST_702: העזים - תיש של ממש (קרניים לאחור, זקן, שער קצר וזנב זקוף), ולא כבש צבוע חום
          for (const [ps, goat] of [["stand", 0], ["graze", 0], ["lie", 0], ["stand", 1], ["graze", 1], ["lie", 1]]) {
            const my = spots.filter((p, ii) => p[3] === ps && (ii >= nS) === !!goat); if (!my.length) continue;
            const HD = tm_beast.herd(my.map((p) => { Q.setFromAxisAngle(YA, p[2]); return M4.compose(V.set(p[0], gAt(p[0], p[1]) + 0.2, p[1]), Q, Sc).clone(); }), goat ? goatM : LK.mat, () => LK.pose(ps, !!goat, 1.7), () => LK.poseFar(ps), 34), tc = new Color();
            if (goat) HD.F.material = goatF;
            my.forEach((p, k) => { const v = goat ? 0.62 + 0.85 * Math.abs(Math.sin(p[0] * 7.1 + p[1] * 3.3)) : 0.58 + 0.26 * Math.abs(Math.sin(p[0] * 12.9 + p[1] * 78.2)); for (const im of [HD.N, HD.F]) im.setColorAt(k, goat ? tc.setRGB(v, v * 0.97, v * 0.93) : tc.setRGB(v, v * 0.955, v * 0.87)); });   // WOOL_TONE_702: צמר בגון שמנת (עד כאן לבן שרוף)
            for (const im of [HD.N, HD.F]) { im.userData.noPick = true; im.name = "shukSheep"; } SK.add(HD.lod);
          }
        } catch (e) { console.warn("[shuk] sheep", e && e.message); }
        // הבקר (מבנה שור הביכורים), שלושה בדיר המזרחי
        try {
          if (typeof SH.oxBuild === "function") [[357, -255.5, 0.1], [357.5, -250.5, Math.PI - 0.2], [356.5, -246.5, 0.25]].forEach(([x, z, yaw], k) => {
            const o = SH.oxBuild({ parent: SK, name: "shukOx" + k, plain: true });
            o.G.visible = true; o.G.position.set(x, gAt(x, z) + 0.2, z); o.G.rotation.y = yaw + Math.PI / 2;
            if (typeof SH.oxLegs === "function") o.P.position.y = -SH.oxLegs(o, [0, 0, 0, 0], [0, 0, 0, 0]);   // (הפרסות על הריצוף, לא בתוכו)
          });
        } catch (e) { console.warn("[shuk] cattle", e && e.message); }
        // ---- האנשים (גברים בלבד - כלל של יוני): סוחר בכל חנות פתוחה, וקונים ברחוב וליד הדירים
        try {
          // (כל צבע גלימה - המון בפני עצמו: הערכה נותנת להמון גלימה אחת; גובה כל דמות - משלה: המספר הרביעי)
          const PP = tm_people(ctx2), RB = [0x5a4a36, 0x3e4a58, 0x6a5038, 0x46503a, 0x5c4250, 0x7a6a50, 0x2f3a46, 0x6b3f2e];
          const mer = SKO.spots.merchants;
          const byC = new Map(); mer.forEach((m, i) => { const k = i % 5; (byC.get(k) || byC.set(k, []).get(k)).push([m[0], m[1], m[2], m[3]]); });
          let n = 0;
          for (const [k, pts] of byC) PP.crowd(SK, pts, { y: pts[0][3], s: 1.4, pose: "stand", kind: "worker", robe: RB[k], tone: (i) => (i + k) % 3, name: "shukMerchant", armsDown: true });
          n = 5;
          const buyers = [], at = (x, z, yaw) => buyers.push([x, z, yaw]);
          for (let j = 0; j < 3; j++) { const x = 170 + j * 42; at(x + 3, -236.4, Math.PI); at(x + 15, -236.6, Math.PI); at(x + 25, -227.8, 0); at(x + 34, -228.0, 0); at(x + 9, -232, Math.PI / 2); }
          at(302, -234.5, Math.PI); at(318, -229, 0.4);
          at(333, -262, Math.PI / 2); at(333.5, -268, Math.PI / 2); at(345, -241.5, Math.PI); at(350, -240.8, Math.PI); at(358, -241, Math.PI + 0.3);
          const gB = new Map(); buyers.forEach((b, i) => { const k = 3 + (i % 5); (gB.get(k) || gB.set(k, []).get(k)).push([b[0], b[1], b[2], gAt(b[0], b[1]) + 0.2]); });
          for (const [k, pts] of gB) PP.crowd(SK, pts, { y: pts[0][3], s: 1.4, pose: "stand", kind: "worker", robe: RB[k], tone: (i) => (i + k) % 3, name: "shukBuyer", armsDown: true });
          // SHUK_WASH2_503: הכובסים עובדים - שניים יושבים משני צדי כל שקת וידיהם במים; שניים יושבים ליד סלי הכביסה ובגד בידיהם; ואחד
          // עומד ליד החבל ואוחז בבגד התלוי. הזרועות - זרועות נעות של ערכת הדמויות (PP.rig), כל יד במקומה. תנוחותיהם - בחירת מודל
          const LRB = 0x8a8070, LRB2 = 0x6a6252, M4w = new Matrix4(), Qw = new Quaternion(), Vw = new Vector3(), SCw = new Vector3(1.4, 1.4, 1.4), YAw = new Vector3(0, 1, 0);
          const armed = (pts, pose, robe, tone, hands) => {   // המון בלי ידיים משלו, וידיים שמושמות במקומות כפות הידיים (ביחידות הדמות)
            PP.crowd(Ag, pts, { y: UY, s: 1.4, pose, kind: "gentile", robe, tone: () => 4, exact: true, arms: false, name: "shukLaunderer" });   // GENTILE_503: ״כובסין נכרים״ - בלי כיפה, והשער על הראש
            // חלוקיהם חגורים בחבל (דרך הפועל, הבגד מופשל; בחירת מודל) - חבל סביב המתניים, וקצהו תלוי
            const ropeM = std(0x7a6a4e, { roughness: 0.95 });
            for (const p0 of pts) { if (pose !== "stand") continue; const rg = new Mesh(new TorusGeometry(0.19 * 1.4, 0.024, 6, 18), ropeM); rg.rotation.x = Math.PI / 2; rg.position.set(p0[0], UY + 1.42, p0[1]); rg.userData.noPick = true; Ag.add(rg);
              const en = new Mesh(new CylinderGeometry(0.02, 0.02, 0.5, 5), ropeM); en.position.set(p0[0] + Math.sin(p0[2] + 0.6) * 0.3, UY + 1.18, p0[1] + Math.cos(p0[2] + 0.6) * 0.3); en.userData.noPick = true; Ag.add(en); }
            const R = PP.rig(Ag, pts.length, { robe, skin: () => tone });
            pts.forEach((p, i) => {
              Qw.setFromAxisAngle(YAw, p[2]); M4w.compose(Vw.set(p[0], UY, p[1]), Qw, SCw);
              for (const sd of [1, -1]) { const [S, W, E0] = hands(sd), E = E0 ? new Vector3(...E0) : new Vector3((S[0] + W[0]) / 2 + sd * 0.09, (S[1] + W[1]) / 2 - 0.06, (S[2] + W[2]) / 2 - 0.03); R.arm(i, sd, M4w, new Vector3(...S), E, new Vector3(...W)); }   // E0: המרפק, במקום שהקורא קובע
            });
            R.done();
          };
          const SHG = 0.72;   // גובה הכתפיים של הדמות היושבת (ביחידותיה)
          // SHUK_WASH3_503 (הבדיקה של 14.12: ידי היושבים היו על שפת השקת, לא במים): בכל שקת כובס עומד בתוך המים ודורך את הבגדים, ובידיו
          // שולי הבגד שבמים; ולידה כובס יושב סוחט בגד בשתי ידיו. (הכובסים דרכו את הבגדים במים - בחירת מודל)
          const treaders = [], wringers = []; for (let k = 0; k < 3; k++) { const cx2 = UX0 + 8 + k * 12; treaders.push([cx2 - 0.9, -232.8, k % 2 ? Math.PI : 0]); wringers.push([cx2 + 2.6, -230.6, Math.PI]); }
          const YT2 = UY + 0.12;   // רצפת השוקת - הדורכים עומדים עליה, והמים עד שוקיהם
          PP.crowd(Ag, treaders, { y: YT2, s: 1.4, pose: "stand", kind: "gentile", robe: LRB2, tone: () => 4, exact: true, arms: false, name: "shukLaunderer" });
          { const R2 = PP.rig(Ag, treaders.length, { robe: LRB2, skin: () => 2 });
            treaders.forEach((p, i) => { Qw.setFromAxisAngle(YAw, p[2]); M4w.compose(Vw.set(p[0], YT2, p[1]), Qw, SCw);
              for (const sd of [1, -1]) { const S = [sd * 0.245, 1.718, 0], W = [sd * 0.17, 1.0, 0.34], E = new Vector3((S[0] + W[0]) / 2 + sd * 0.09, (S[1] + W[1]) / 2 - 0.04, (S[2] + W[2]) / 2 - 0.05); R2.arm(i, sd, M4w, new Vector3(...S), E, new Vector3(...W)); }
              // הבגד משתי ידיו למטה, אל המים שלפניו
              const c = Math.cos(p[2]), n2 = Math.sin(p[2]), hy = YT2 + 1.0 * 1.4, wy = UY + 0.43, L2 = hy - wy;
              // סדין רך: מבין ידיו הוא נופל, נפוח קדימה, אל המים ושוכב עליהם לפניו (לא לוח)
              const sg = new PlaneGeometry(0.66, 1, 6, 12), SP = sg.attributes.position;
              for (let k = 0; k < SP.count; k++) { const u = SP.getY(k) + 0.5, x = SP.getX(k), down = Math.min(1, (1 - u) * 1.25), yy = hy - 0.02 - down * L2, zz = 0.5 + Math.sin(down * Math.PI) * 0.16 + Math.max(0, (1 - u) * 1.25 - 1) * 1.1 + 0.03 * Math.sin(x * 19 + u * 7); SP.setXYZ(k, x * (1 + 0.25 * down), Math.max(wy + 0.005, yy), zz); }
              sg.computeVertexNormals();
              const gm = new Mesh(sg, new MeshStandardMaterial({ color: mCloth[(i + 1) % 5].color, roughness: 0.95, side: DoubleSide })); gm.rotation.y = p[2]; gm.position.set(p[0], 0, p[1]); gm.userData.noPick = true; gm.castShadow = true; Ag.add(gm); });
            R2.done(); }
          armed(wringers, "ground", LRB, 1, (sd) => [[sd * 0.245, SHG, 0], [sd * 0.19, 0.52, 0.4], [sd * 0.21, 0.5, 0.19]]);   // כל יד בקצה אחד של הבגד (עד עכשיו שתיהן יחד באמצעו - הבגד עבר דרך פרקי הידיים)
          for (const [fx, fz, fy] of wringers) { const c = Math.cos(fy), n3 = Math.sin(fy); const twG = new CylinderGeometry(0.065, 0.065, 0.66, 8, 8), TP = twG.attributes.position; for (let k = 0; k < TP.count; k++) { const y = TP.getY(k), a = y * 9, x = TP.getX(k), z = TP.getZ(k); TP.setXYZ(k, x * Math.cos(a) - z * Math.sin(a) * 0.6, y, x * Math.sin(a) + z * Math.cos(a) * 0.6); } twG.computeVertexNormals();   // שזור כשהוא נסחט
            const tw = new Mesh(twG, mCloth[2]); tw.rotation.z = Math.PI / 2; tw.rotation.y = fy; tw.position.set(fx + n3 * (0.4 * 1.4 + 0.09), UY + 0.52 * 1.4 - 0.055, fz + c * (0.4 * 1.4 + 0.09)); tw.userData.noPick = true; Ag.add(tw);   // הבגד השזור בין ידיו: תחת כפות ידיו, וקצותיו בידיו (יוני: ״לא אמור להיות מעל הבגד?״)
            for (const dd of [-1, 1]) { const dr = new Mesh(new BoxGeometry(0.16, 0.34, 0.025), mCloth[2]); dr.rotation.y = fy; dr.position.set(fx + n3 * (0.4 * 1.4 + 0.09) + Math.cos(fy) * dd * 0.4, UY + 0.52 * 1.4 - 0.23, fz + c * (0.4 * 1.4 + 0.09) - Math.sin(fy) * dd * 0.4); dr.userData.noPick = true; Ag.add(dr); } }   // קצותיו תלויים
          const folders = [[UX0 + 12.95, -224.8, -Math.PI / 2], [UX0 + 36.95, -224.8, -Math.PI / 2]];
          armed(folders, "ground", LRB2, 2, (sd) => [[sd * 0.245, SHG, 0], [sd * 0.17, 0.36, 0.34]]);
          for (const [fx, fz, fy] of folders) { const c3 = Math.cos(fy), n3 = Math.sin(fy); const gm = new Mesh(new BoxGeometry(0.62, 0.05, 0.36).rotateY(fy).translate(fx + n3 * 0.34 * 1.4, UY + 0.34 * 1.4 - 0.05, fz + c3 * 0.34 * 1.4), mCloth[3]); gm.userData.noPick = true; gm.castShadow = true; Ag.add(gm); }   // הבגד שבידיו
          armed([[UX0 + 20.3, -240.55, Math.PI]], "stand", LRB, 1, (sd) => [[sd * 0.245, 1.718, 0], [sd * 0.3, 1.52, 0.33]]);   // SHUK_WASH3_503: הבגד שעל החבל - אמצעו ב־x UX0+20.3 (6.5 + 3 * 4.6), רוחבו 2.2, y UY+1.8..3.4, z -241: ידיו בשני צדיו
        } catch (e) { console.warn("[shuk] people", e && e.message); }
        // התוויות: על הקרקע של כל שוק
        for (const L of LBLS) { const gx = L.k === "elyon" ? UY : gAt(L.x, L.z); L.y = gx + L.dy; }
        try { const lg = ctx2.root.getObjectByName("labels"); if (lg) for (const sp of lg.children) { const L = sp.userData && sp.userData.label; if (L && LBLS.includes(L)) sp.position.set(L.x, L.y, L.z); } } catch (_) {}
        SKO.spots.upperY = UY; SKO.spots.groundY = gAt(250, -232);
        for (const o of SKO.pave) SK.add(o);
        apply();
      }, { ctx: ctx2, need: (t) => /^שווקי ירושלים/.test(t) });
      SKO.build = () => { build(); };
      if (Array.isArray(ctx2.animated)) ctx2.animated.push(() => { if (SK.visible && !SKO.built) SKO.build(); });
      // המתג (כפתור במודל) סמוך לפינה הצפונית־מזרחית של ההר
      SH.modelButtons = SH.modelButtons || [];
      SH.modelButtons.push({
        id: "shuk-yerushalayim", label: "הצג את שווקי ירושלים", labelOn: "הסתר את שווקי ירושלים", maxDist: 700,
        title: "שווקי ירושלים מצפון־מזרח להר הבית: הרקחים, הצורפים, הרוכלים, שוק של פטמים (או של צמרים), שוק הבהמות והשוק העליון. מקומם וצורתם — בחירת מודל.",
        anchor: () => [250, (SKO.spots.groundY || -27.8) + 14, -232],
        get: () => SK.visible,
        set: (on) => { if (ctx2.ui && typeof ctx2.ui.setLayer === "function") ctx2.ui.setLayer("shukYerushalayim", !!on); else SK.visible = !!on; if (on) SKO.build(); if (ctx2.requestRender) ctx2.requestRender(); }
      });
    }
    // IR_SHENI_702 (יוני, 28.12.2026: ״כל ירושלים, תעשה שדרה... שיהיה רצף, מלא בתים״): רחובות ובתים מדרום להר הבית (shared/frag/ir-sheni.js)
    try { tm_irSheni(ctx2, tm_terrainTri(ctx2, 220)); } catch (e) { console.warn("[ir]", e && e.message); }
    // ORDER_B2 (fix-b2, 22.11.2026 - the user's decisions 16 and 24: "בסדר היום" in the Second Temple's cards): a place -> the stage of the
    // morning service done in it (55-tamid.js, its stages' ids); the card's link starts the presentation "סדר עבודת הבוקר" at that stage
    // (70-ui.js renderLinks). The choice of the stage for each place - a model choice.
    await tm_yield();   // LOAD_SLICE_R10
    SH.placeOrder = {
      "הר הבית": "ihb", "בית המוקד": "moked", "לשכת הגזית — הסנהדרין": "lot2", "לשכת הטלאים — בבית המוקד": "lamb",
      "הכיור": "kiyor", "הדגמת המוכני — הכיור יורד לבור ועולה": "kiyor", "המזבח": "terumah", "בית המטבחים": "tobeit", "הטבעות": "akedah",
      "השער הגדול — ארבע הדלתות": "gate", "פתיחת השער הגדול — הדגמה": "gate", "הקודש": "inner", "המנורה": "lamps5", "מזבח הזהב": "ketoret",
      "הכבש הגדול": "evarim", "שלחן החלבים — שני השלחנות שבמערב הכבש": "evarim", "שלוש המחתות — בכל יום וביום הכיפורים": "machta",
      "האולם": "birkat", "לשכת עושי חביתין": "mincha", "ספלי הניסוך": "nesachim", "דוכן הלויים": "shir"
    };
  }
