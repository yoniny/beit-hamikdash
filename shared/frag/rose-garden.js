  // ROSES_B2 (fix-b2, 22.11.2026 - the user's decisions 76 and 77: "גנת הוורדים — שכבה כבויה", in both houses): THE ROSE GARDEN. Bava Kamma
  // 82b (122:3124): "ואין עושין בה גנות ופרדסות - חוץ מגנות וורדין שהיו מימות נביאים הראשונים"; the Rambam, Beit HaBechirah 7:14 (337:124)
  // "חוץ מגינת ורדים שהיתה שם מימות נביאים הראשונים". Its place is not given: the Tosafot Yom Tov (Middot 1:3, 948:30) in the name of the
  // Shiltei HaGiborim reads the name Kiponos as "עבודת הגן, שאפשר שהיה שם גן של ורדים מחוץ להר הבית", and the Tiferet Yisrael (Yachin,
  // Middot 1, 25 - 819:52) "שהיה שם אחורי ק"ק גנת וורדין" - so: outside the west gate, a hidden layer. Its size, beds, fence and roses - model
  // choices. tm_roseGarden(ctx, { x0, x1, z0, z1, ground(x, z), open: "e" | "w" | "n" | "s", wall: (the side against a wall), name }) -> its group (hidden).
  function tm_roseGarden(ctx, o) {
    const G = new Group(); G.name = o.name || "roseGarden"; G.visible = o.on !== false; ctx.root.add(G);   // ROSES_ON_603 (יוני, 14.12.2026: ״תעביר את גינת הוורדים לדלוק ברירת מחדל״): דלוקה מראש, ומתג ״גנת הוורדים״ בתצוגה מכבה אותה
    ctx.layers = ctx.layers || {}; ctx.layers[G.name] = G;
    const gy = o.ground, x0 = o.x0, x1 = o.x1, z0 = o.z0, z1 = o.z1;
    let q = 7714;
    const rr = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
    const stone = new MeshStandardMaterial({ color: 0xb3a07c, roughness: 0.9 });
    const soilM = new MeshStandardMaterial({ color: 0x6b5236, roughness: 1 });
    const pathM = new MeshStandardMaterial({ color: 0xa89a7c, roughness: 0.95 });
    // the ground: soil beds along x, a path between each two and round the edge, following the ground
    const W = x1 - x0, D = z1 - z0;
    const soil = new PlaneGeometry(W, D, Math.ceil(W / 2), Math.ceil(D / 2)).rotateX(-Math.PI / 2);
    { const p = soil.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + (x0 + x1) / 2, z = p.getZ(i) + (z0 + z1) / 2; p.setXYZ(i, x, gy(x, z) + 0.04, z); } soil.computeVertexNormals(); }
    const sm = new Mesh(soil, pathM); sm.receiveShadow = true; sm.userData.noPick = true; G.add(sm);
    const beds = [], BW = 2.4, PW = 1.2;
    for (let z = z0 + PW; z + BW <= z1 - PW + 1e-6; z += BW + PW) beds.push([z, z + BW]);
    const bedG = [];
    for (const [a, b] of beds) {
      const g = new PlaneGeometry(W - 2 * PW, b - a, Math.ceil((W - 2 * PW) / 2), 2).rotateX(-Math.PI / 2), p = g.attributes.position;
      for (let i = 0; i < p.count; i++) { const x = p.getX(i) + (x0 + x1) / 2, z = p.getZ(i) + (a + b) / 2; p.setXYZ(i, x, gy(x, z) + 0.09, z); }
      g.computeVertexNormals(); bedG.push(g);
    }
    if (bedG.length) { const bm = new Mesh(mergeGeometries(bedG), soilM); bm.receiveShadow = true; bm.userData.noPick = true; G.add(bm); }
    // REAL_ROSES_603 (יוני, 14.12.2026: ״לא אמיתי״, ״תעבור ריאלזם על הכל בשתי הבתים״): עד 6.0.2 כל שיח היה כדור ירוק, ועליו
    // עשרות כדורים ורודים בקוטר חצי אמה. עכשיו כל שיח בנוי כמו שיח ורדים: גבעולים עולים מן הקרקע ונוטים החוצה, עלים מורכבים
    // (חמישה עלעלים על כל עלה) לאורך הגבעולים, ופרחים בראשיהם. כל פרח הוא כוס של שלוש שורות עלי כותרת סביב לב סגור, ולצדם
    // ניצנים. הצבע ורוד, כמו שהיה (יוני: ״ורדים אמורים להיות ורודים!״). מספר השיחים, גודלם וצורתם — בחירות מודל.
    const leafM = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.75, side: DoubleSide });
    const stemM = new MeshStandardMaterial({ color: 0x4d5f2c, roughness: 0.9 });
    const roseM = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.5, side: DoubleSide, vertexColors: true, emissive: 0x3a0f1e });   // (מעט אור עצמי: עלי כותרת עבים מעבירים אור, ובלעדיו הם נראו סגולים ואפורים)
    // עלה כותרת: משטח קטן שמתעקל על גליל סביב ציר הפרח, ונפתח החוצה כלפי מעלה
    const petal = (R, w, h, open, ang, shade) => {
      const g = new PlaneGeometry(w, h, 2, 2), p = g.attributes.position, col = [];
      for (let i = 0; i < p.count; i++) {
        const u = p.getX(i), v = p.getY(i) + h / 2, t = v / h, a = u / R;
        const rad = R + open * t * t * h + 0.08 * Math.abs(u) / w;
        p.setXYZ(i, rad * Math.sin(a), v * 0.92, rad * Math.cos(a));
        const c = shade * (0.88 + 0.12 * t); col.push(c, c, c);
      }
      g.setAttribute("color", new Float32BufferAttribute(col, 3));
      g.rotateY(ang); g.computeVertexNormals(); return g;
    };
    const parts = [];
    { const bud = new SphereGeometry(0.3, 7, 5).scale(1, 1.15, 1).translate(0, 0.3, 0), col = [];
      for (let i = 0; i < bud.attributes.position.count; i++) col.push(0.82, 0.82, 0.82);
      bud.setAttribute("color", new Float32BufferAttribute(col, 3)); parts.push(bud.toNonIndexed()); }
    for (const [n, R, h, op, sh] of [[5, 0.34, 0.72, 0.12, 0.9], [6, 0.56, 0.7, 0.32, 0.96], [7, 0.8, 0.6, 0.62, 1]]) {
      for (let k = 0; k < n; k++) parts.push(petal(R, (2 * Math.PI * R / n) * 1.4, h, op, (k + (n % 2 ? 0.5 : 0)) * 2 * Math.PI / n, sh).toNonIndexed());
    }
    const bloomG = mergeGeometries(parts);
    const budG = (() => { const g = new SphereGeometry(0.5, 6, 5).scale(0.8, 1.35, 0.8).translate(0, 0.55, 0), col = [];
      for (let i = 0; i < g.attributes.position.count; i++) col.push(0.8, 0.8, 0.8);
      g.setAttribute("color", new Float32BufferAttribute(col, 3)); return g; })();
    // עלה מורכב: ציר, ועליו חמישה עלעלים — זוג, זוג ואחד בקצה; כל עלעל מקופל מעט לאורכו
    const leafG = (() => {
      const pos = [], L = 1;
      const leaflet = (cx, cy, dir, len, wid) => {
        const ca = Math.cos(dir), sa = Math.sin(dir), P = (u, v, fold) => [cx + ca * u - sa * v, cy + sa * u + ca * v, fold];
        const A = P(0, 0, 0), B = P(len * 0.45, wid / 2, 0.06 * len), C = P(len, 0, 0), D = P(len * 0.45, -wid / 2, 0.06 * len), M = P(len * 0.45, 0, -0.04 * len);
        pos.push(...A, ...B, ...M, ...M, ...B, ...C, ...A, ...M, ...D, ...M, ...C, ...D);
      };
      leaflet(0.42, 0, 0.9, 0.32, 0.17); leaflet(0.42, 0, -0.9, 0.32, 0.17);
      leaflet(0.7, 0, 0.75, 0.34, 0.18); leaflet(0.7, 0, -0.75, 0.34, 0.18);
      leaflet(0.9, 0, 0, 0.4, 0.21);
      pos.push(0, 0.01, 0, L, 0.01, 0, L, -0.01, 0);   // הציר
      const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3));
      g.rotateX(-Math.PI / 2); g.rotateY(-Math.PI / 2); g.computeVertexNormals(); return g;   // הציר לאורך z החיובי, העלה שוכב
    })();
    const stemG = new CylinderGeometry(0.5, 0.7, 1, 5, 1, true).translate(0, 0.5, 0);
    const stems = [], leaves = [], blooms = [], buds = [];
    const UP = new Vector3(0, 1, 0), d = new Vector3(), tip = new Vector3(), q2 = new Quaternion();
    for (const [a, b] of beds) for (let x = x0 + PW + 0.8; x < x1 - PW - 0.5; x += 1.5 + rr() * 0.3) for (const z of [a + 0.65, b - 0.65]) {
      const bx = x + (rr() - 0.5) * 0.25, bz = z + (rr() - 0.5) * 0.25, by = gy(bx, bz) + 0.09, s = 0.8 + rr() * 0.45;
      const nc = 9 + Math.floor(rr() * 4);
      for (let c = 0; c < nc; c++) {
        const th = rr() * Math.PI * 2, tilt = 0.15 + rr() * 0.55, len = s * (0.7 + rr() * 0.45);
        d.set(Math.cos(th) * Math.sin(tilt), Math.cos(tilt), Math.sin(th) * Math.sin(tilt));
        stems.push([bx, by, bz, d.x, d.y, d.z, len]);
        tip.set(bx + d.x * len, by + d.y * len, bz + d.z * len);
        // עלים לאורך הגבעול, פונים החוצה ומעט למעלה
        const nl = 8 + Math.floor(rr() * 4);
        for (let l = 0; l < nl; l++) {
          const t = 0.22 + 0.74 * (l + rr() * 0.6) / nl, ph = th + (rr() - 0.5) * 3.2;
          leaves.push([bx + d.x * len * t, by + d.y * len * t, bz + d.z * len * t, ph, 0.25 + rr() * 0.5, (0.42 + rr() * 0.16) * s, rr()]);
        }
        // פרח בראש הגבעול, ולפעמים עוד פרח או ניצן על ענף צדדי
        blooms.push([tip.x, tip.y + 0.02, tip.z, d.x * 0.6, 1, d.z * 0.6, 0.17 + rr() * 0.07, rr()]);
        if (rr() < 0.95) { const t = 0.7 + rr() * 0.2, sx = Math.cos(th + 1.3) * 0.18 * s, sz = Math.sin(th + 1.3) * 0.18 * s;
          blooms.push([bx + d.x * len * t + sx, by + d.y * len * t + 0.08, bz + d.z * len * t + sz, sx * 3, 1, sz * 3, 0.14 + rr() * 0.06, rr()]); }
        if (rr() < 0.55) { const t = 0.5 + rr() * 0.2, sx = Math.cos(th + 2.6) * 0.2 * s, sz = Math.sin(th + 2.6) * 0.2 * s;
          blooms.push([bx + d.x * len * t + sx, by + d.y * len * t + 0.06, bz + d.z * len * t + sz, sx * 3, 1, sz * 3, 0.13 + rr() * 0.05, rr()]); }
        if (rr() < 0.6) { const t = 0.55 + rr() * 0.25, sx = Math.cos(th - 1.4) * 0.16 * s, sz = Math.sin(th - 1.4) * 0.16 * s;
          buds.push([bx + d.x * len * t + sx, by + d.y * len * t + 0.06, bz + d.z * len * t + sz, sx * 2, 1, sz * 2, 0.07 + rr() * 0.03, rr()]); }
      }
    }
    const M4 = new Matrix4(), Q = new Quaternion(), V = new Vector3(), S = new Vector3(), C = new Color();
    const im = (geo, mat, n) => { const m = new InstancedMesh(geo, mat, n); m.userData.noPick = true; G.add(m); return m; };
    const si = im(stemG, stemM, stems.length);
    stems.forEach(([x, y, z, dx, dy, dz, len], i) => { Q.setFromUnitVectors(UP, d.set(dx, dy, dz)); M4.compose(V.set(x, y, z), Q, S.set(0.035, len, 0.035)); si.setMatrixAt(i, M4); });
    const li = im(leafG, leafM, leaves.length); li.castShadow = true;
    leaves.forEach(([x, y, z, ph, up, sc, k], i) => {
      Q.setFromEuler(new Euler(-up, Math.PI / 2 - ph, (k - 0.5) * 0.8, "YXZ")); M4.compose(V.set(x, y, z), Q, S.set(sc, sc, sc)); li.setMatrixAt(i, M4);
      li.setColorAt(i, C.setRGB(0.16 + k * 0.1, 0.38 + k * 0.14, 0.12 + k * 0.05));
    });
    const pink = (k) => (k < 0.55 ? C.setRGB(1, 0.46, 0.66) : k < 0.85 ? C.setRGB(1, 0.66, 0.8) : C.setRGB(0.95, 0.27, 0.52));   // ורוד, ורוד בהיר, ורוד עמוק
    const ri = im(bloomG, roseM, blooms.length); ri.castShadow = true;
    blooms.forEach(([x, y, z, dx, dy, dz, sc, k], i) => { Q.setFromUnitVectors(UP, d.set(dx, dy, dz).normalize()); q2.setFromAxisAngle(UP, k * 6.28); Q.multiply(q2);
      M4.compose(V.set(x, y, z), Q, S.set(sc, sc, sc)); ri.setMatrixAt(i, M4); ri.setColorAt(i, pink(k)); });
    const bi = im(budG, roseM, buds.length);
    buds.forEach(([x, y, z, dx, dy, dz, sc, k], i) => { Q.setFromUnitVectors(UP, d.set(dx, dy, dz).normalize()); M4.compose(V.set(x, y, z), Q, S.set(sc, sc, sc)); bi.setMatrixAt(i, M4); bi.setColorAt(i, C.setRGB(0.9, 0.3, 0.5)); });
    for (const m of [si, li, ri, bi]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
    // ROSES_ON_603 (השיחה השנייה, 14.12.2026; יוני: ״תעביר את גינת הוורדים לדלוק ברירת מחדל״): הגן דלוק מראש, ולכן רמה רחוקה זולה -
    // מרחוק (שבעים אמה ויותר ממרכז הגן) הפרחים והניצנים מתומנים, העלים משולש אחד, והגבעולים נסתרים; מקרוב - השיחים המלאים
    const far = new Group(); far.visible = false; G.add(far);
    const cp = (src, geo) => { const m = new InstancedMesh(geo, src.material, src.count); m.instanceMatrix.copy(src.instanceMatrix); if (src.instanceColor) { m.setColorAt(0, C.setRGB(1, 1, 1)); m.instanceColor.copy(src.instanceColor); m.instanceColor.needsUpdate = true; } m.instanceMatrix.needsUpdate = true; m.userData.noPick = true; far.add(m); return m; };
    // ROSES_FAR_COLOR_603: החומר של הפרחים צבוע לפי צבע הקודקודים. למתומן אין צבע כזה, ובלעדיו הפרחים הרחוקים יוצאים שחורים. לכן - לבן לכל קודקוד.
    const white = (g) => { const col = new Float32Array(g.attributes.position.count * 3).fill(1); g.setAttribute("color", new Float32BufferAttribute(col, 3)); return g; };
    cp(ri, white(new OctahedronGeometry(0.75, 0).translate(0, 0.35, 0))); cp(bi, white(new OctahedronGeometry(0.45, 0).translate(0, 0.5, 0)));
    { const t = new BufferGeometry(); t.setAttribute("position", new Float32BufferAttribute([-0.25, 0, 0.1, 0.25, 0, 0.1, 0, 0, 1], 3)); t.computeVertexNormals(); cp(li, t); }
    const near = [si, li, ri, bi];
    { const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, wp = new Vector3();
      const lod = () => { const cam = ctx.camera; if (!cam || !G.visible) return; G.getWorldPosition(wp); const n = Math.hypot(cam.position.x - cx - wp.x, cam.position.z - cz - wp.z) < 70; for (const q of near) q.visible = n; far.visible = !n; };
      if (Array.isArray(ctx.animated)) ctx.animated.push(lod); }
    // a low stone fence, open (4 amot) on the side toward the gate
    const fence = [], FH = 0.9, FT = 0.4, OW = 4;
    const seg = (ax, az, bx, bz) => {
      const L = Math.hypot(bx - ax, bz - az); if (L < 0.3) return;
      const n = Math.max(1, Math.ceil(L / 3));
      for (let i = 0; i < n; i++) {
        const u0 = i / n, u1 = (i + 1) / n, cx = ax + (bx - ax) * (u0 + u1) / 2, cz = az + (bz - az) * (u0 + u1) / 2, l = L / n;
        const y = Math.min(gy(ax + (bx - ax) * u0, az + (bz - az) * u0), gy(ax + (bx - ax) * u1, az + (bz - az) * u1)) - 0.3;
        const gb = new BoxGeometry(bx !== ax ? l + FT : FT, FH + 0.3, bz !== az ? l + FT : FT).translate(cx, y + (FH + 0.3) / 2, cz);
        fence.push(gb);
      }
    };
    const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    const side = (s, a, b, c) => { if (o.open === s) { const m = (a + b) / 2; c(a, m - OW / 2); c(m + OW / 2, b); } else c(a, b); };
    // o.wall - the side against the mount's wall: no fence there
    if (o.wall !== "n") side("n", x0, x1, (a, b) => seg(a, z0, b, z0));
    if (o.wall !== "s") side("s", x0, x1, (a, b) => seg(a, z1, b, z1));
    if (o.wall !== "w") side("w", z0, z1, (a, b) => seg(x0, a, x0, b));
    if (o.wall !== "e") side("e", z0, z1, (a, b) => seg(x1, a, x1, b));
    if (fence.length) { const fm = new Mesh(mergeGeometries(fence), stone); fm.castShadow = fm.receiveShadow = true; G.add(fm); }
    ctx.labels.push({ text: "גנת הוורדים — ״חוץ מגנות וורדין שהיו מימות נביאים הראשונים״ (בבא קמא פב:); מקומה — בחירת מודל", x: mx, y: gy(mx, mz) + 5, z: mz, size: 1.6, layer: G.name,
      info: o.info || "", refs: o.refs || [] });
    return G;
  }
