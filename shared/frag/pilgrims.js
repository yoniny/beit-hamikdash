  // קטע משותף לשני הבתים: עולי הרגלים שבהר הבית בזמן ״הליכת עולה רגל״ (src/59-parallels.js, sheni/src/57-add208.js).
  // PILGRIM_LIFE_702 (סריקת ההדגמות, M-035 בבית ראשון ו־M-058 בבית שני: ההולך היה לבדו בהר הבית הריק כל ההדגמה; ״הכול צריך להיראות חי ואמיתי״): עולי רגלים הולכים לפניו
  // באותה דרך, איש ובניו, ואחרים עומדים בחצר ומדברים; וכשהכתובית מביאה את ״חוץ ממי שארעו דבר, שהוא מקיף לשמאל״ - בא אחד ממול, כנגד ההולכים, ועובר על פניהם. הם הולכים לפי מקום
  // העין: כשההדגמה מושהית הם עומדים. דמויות ההולכים - של ערכת ההדגמות (fig-kit), ידיהן לצדי הגוף ומתנדנדות עם הצעד. מספרם, בגדיהם ומקומם - בחירת מודל
  // tm_pilgrims(ctx, o): o.kit(G) - ערכת הדמויות על הקבוצה; o.y(x, z) - הקרקע; o.gate(x, z) - המרחק מן השער הקרוב; o.wide(x, z) - עד כמה הם מתפזרים לרוחב הדרך (0.9 בכבש,
  // 1.15 בחצר); o.floor - גובה החצר; o.groups() - [[x, z, כמה]..], העומדים; o.running() - ההדגמה רצה; o.tail - סוף הדרך, מעבר למקום שבו העין נעצרת; o.meet(pts, S) - היכן האבל פוגש אותם.
  // מוחזר { on(מפתחות המצלמה), off(), low(מפתחות) }
  function tm_pilgrims(ctx, o) {
    const LIFE = { G: null, W: [], M: null, P: null };
    const lifeBuild = () => {
      if (LIFE.G) return;
      const G = LIFE.G = new Group(); G.name = "pilgrimsOnMount"; G.userData.noPickTree = true; G.visible = false; ctx.root.add(G);
      const FK = o.kit(G);
      const RB = [0x5a4a36, 0x3e4a58, 0x7a6a50, 0x46503a, 0x6a5038, 0x384a66, 0x6e4436, 0x8a7a5c];
      // [כמה אמות לפני העין, כמה לימין הדרך, גודל (פחות מאחת - ילד)]
      if (FK) [[16, 4.6, 1], [17.2, 5.9, 0.74], [25, -3.3, 1], [26.4, -4.7, 0.8], [35, 3.3, 1], [36.2, 4.8, 1], [46, -4.3, 1], [47.2, -2.9, 0.78], [48.1, -5.5, 0.68], [60, 2.6, 1], [61.3, 4.1, 1], [74, -2.3, 1], [75.8, -3.9, 1], [77, 3.1, 1], [93, 1.9, 1], [95, -2.1, 1], [97, 4, 0.8]]
        .forEach(([d, sd, sc], i) => { const K = FK.kohen(i + 2, "pilgrimOnMount" + i, RB[(i * 3) % RB.length], { sc }); K.G.traverse((m) => { m.userData.walkNot = true; }); LIFE.W.push({ K, d, sd, ph: i * 1.3 }); });
      if (FK) { const K = FK.kohen(5, "pilgrimMourner", 0x3a3632); K.G.traverse((m) => { m.userData.walkNot = true; }); LIFE.M = { K, ph: 0 };
        // תגית מעל ראשו, כמו התגיות של הדגמת הקהל: מרחוק אי אפשר להכיר מיהו
        const cv = document.createElement("canvas"), c = cv.getContext("2d"), tx = "אבל — מקיף לשמאל", font = "600 46px 'Segoe UI', Arial, sans-serif"; c.font = font; const w = Math.ceil(c.measureText(tx).width) + 36, h = 72;
        cv.width = w; cv.height = h; c.font = font; c.fillStyle = "rgba(42,32,22,0.84)"; c.beginPath(); if (c.roundRect) c.roundRect(0, 0, w, h, 14); else c.rect(0, 0, w, h); c.fill();
        c.fillStyle = "#ffe7a8"; c.textAlign = "center"; c.textBaseline = "middle"; c.direction = "rtl"; c.fillText(tx, w / 2, h / 2 + 2);
        const ct = new CanvasTexture(cv); ct.colorSpace = SRGBColorSpace; const sp = new Sprite(new SpriteMaterial({ map: ct, depthTest: false, transparent: true })); sp.center.set(0.5, 0); sp.renderOrder = 45; sp.userData.noPick = true; sp.visible = false; G.add(sp); LIFE.M.tag = sp; LIFE.M.asp = w / h; }
      LIFE.FK = FK;
      try {   // העומדים בחצר, חבורות חבורות, פניהם זה אל זה
        const PP = tm_people(ctx), sets = RB.slice(0, 5).map(() => []);
        o.groups().forEach(([x, z, n], k) => {
          for (let i = 0; i < n; i++) { const a = k * 1.1 + i * 6.283 / n, r = 1.25 + 0.2 * ((i + k) % 2); sets[(k + i * 2) % sets.length].push([x + Math.cos(a) * r, z + Math.sin(a) * r, Math.atan2(-Math.cos(a), -Math.sin(a))]); }
        });
        sets.forEach((L, i) => { if (L.length) PP.crowd(G, L, { y: o.floor, s: 1.4, pose: "stand", kind: "worker", robe: RB[(i * 2 + 1) % RB.length], tone: (j) => (i + j) % 4, name: "pilgrimsStanding" }); });
      } catch (e) { console.warn("[pilgrims] standing", e && e.message); }
    };
    const lifeAt = () => {
      const P = LIFE.P, FK = LIFE.FK; if (!P || !FK) return;
      const c = ctx.camera.position;
      let best = 0, bd = Infinity;   // מקום העין לאורך הדרך
      for (let i = 1; i < P.pts.length; i++) { const a = P.pts[i - 1], b = P.pts[i], dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz || 1, u = Math.max(0, Math.min(1, ((c.x - a[0]) * dx + (c.z - a[1]) * dz) / L2)), d = Math.hypot(c.x - a[0] - dx * u, c.z - a[1] - dz * u); if (d < bd - 1e-6) { bd = d; best = P.S[i - 1] + Math.sqrt(L2) * u; } }
      const at = (q) => { let i = 1; while (i < P.S.length - 1 && q > P.S[i]) i++; const a = P.pts[i - 1], b = P.pts[i], L = P.S[i] - P.S[i - 1] || 1, u = (q - P.S[i - 1]) / L; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; };
      const moved = LIFE.s == null ? 0 : best - LIFE.s; LIFE.s = best;
      const put = (w, q, sd, back) => {
        const m = 5, p0 = at(q - m), p1 = at(q + m), pc = at(q), p = [(p0[0] + p1[0] + 2 * pc[0]) / 4, (p0[1] + p1[1] + 2 * pc[1]) / 4], y0 = Math.atan2(p1[0] - p0[0], p1[1] - p0[1]);   // (הפינות מעוגלות)
        const g = Math.max(0, Math.min(1, (o.gate(p[0], p[1]) - 7) / 8)), k = 0.42 + (o.wide(p[0], p[1]) - 0.42) * g * g * (3 - 2 * g);   // בשער - סמוך לאמצע, בין הדלתות הפתוחות (הסריקה: שלושה חלפו דרך קצה הדלת); בכבש - בתוך המעקה
        const X = p[0] - Math.cos(y0) * sd * k, Z = p[1] + Math.sin(y0) * sd * k;
        w.ph += Math.min(0.5, Math.abs(moved) * 1.15); FK.stand(w.K, X, o.y(X, Z), Z, back ? y0 + Math.PI : y0, 0); FK.stroll(w.K, w.ph, Math.abs(moved) > 1e-3 ? 1 : 0);
      };
      for (const w of LIFE.W) put(w, best + w.d + 2.2 * Math.sin((best + w.d * 9) / 37), w.sd, false);
      const M = LIFE.M, q = P.meet + (P.meet - best) * 0.55;   // ״מקיף לשמאל״: ממול, משמאל להולכים
      if (M) {
        const on = q > best - 14 && q < best + 150 && q < P.S[P.S.length - 1] - 60; if (on) put(M, q, -3.4, true); else M.K.G.visible = false;
        M.tag.visible = on && q > best + 5; if (M.tag.visible) { const p = M.K.G.position, k = Math.max(0.6, Math.hypot(p.x - c.x, p.z - c.z) * 0.025); M.tag.position.set(p.x, p.y + 3.35, p.z); M.tag.scale.set(k * M.asp, k, 1); }
      }
    };
    ctx.animated.push(() => {   // (בזמן שהעין עוד טסה אל תחילת ההליכה הם אינם מוצגים, כמו ההולך עצמו)
      if (!LIFE.G || !LIFE.P || !o.running()) return;
      const Wk = ctx.shared.walk; LIFE.G.visible = !!(Wk && Wk.on && typeof Wk.now === "function" && Wk.now() > -0.3); if (LIFE.G.visible) lifeAt();
    });
    return {
      on: (K) => {
        try {
          lifeBuild(); const pts = K.map((k) => [k[1][0], k[1][2]]); pts.push(o.tail);
          const S = [0]; for (let i = 1; i < pts.length; i++) S.push(S[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
          LIFE.P = { pts, S, meet: o.meet(pts, S) }; LIFE.s = null;
        } catch (e) { console.warn("[pilgrims]", e && e.message); }
      },
      off: () => { if (LIFE.G) LIFE.G.visible = false; },
      // PILGRIM_LOOK_702: המבט נמוך מעט מקו האופק (כחמש מעלות): ההולך ורגליו נראים מעל הכתובית, והשמים אינם חצי התמונה
      low: (K) => K.map(([t, e, l]) => [t, e, [l[0], l[1] - 0.09 * Math.hypot(l[0] - e[0], l[2] - e[2]), l[2]]]),
      dbg: () => ({ LIFE, lifeAt })
    };
  }
