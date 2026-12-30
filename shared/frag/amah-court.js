  // HOUSES: sheni
  // ===== AMAH_COURT_800 (shared/frag/amah-court.js) - אמת המים בתוך העזרה: תעלה גלויה ברצפה, מן הכותל המערבי ועד הנקב שבכותל הדרומי. דיווח שהעביר יוני, 29.12.2026, 22:56 (״אמת המים נכנסת
  // מהמערב ויוצאת במזרח, צריכה לעבור בעזרה מצפון לדרום״); 511 א, תשובתו: ״2״ - תעלה ברצפה, מן המערב, עד הנקב שבדרום.
  // המקורות: רש״י פסחים סד. (2162:3014): ״שאמת המים מהלכת בעזרה וכשהן רוצין להדיח העזרה פוקקין את נקב יציאתה והמים פושטין והולכין על גדותיה״; הרא״ש, מידות ג, ב (6035:40): ״ודרך הנקבים יורדים על
  // הרצפה והולכין לאמת המים העוברת בעזרה ויוצאין לנחל קדרון״; רש״י זבחים לד: (2191:1632): ״לאמה שבעזרה המוציאה דמים לנחל קדרון״; ורש״י פסחים לד: (2162:1458): ״והשיקם באמת המים שבעזרה״ - ולכן היא
  // גלויה. היציאה בדרום: רבנו שמעיה, מידות ג, א (645:91): ״ויוצאין הדמים עם המים לנחל קדרון דרך הדרום״. ״מצפון לדרום״ - לא נמצא.
  // בחירת מודל: הכניסה מן המערב, הדרך (בין האולם והאיצטבאות ובין הלשכות שבדרום), הרוחב והעומק, אבני השפה, הכיסויים שלפני השערים ולפני פתח לשכת חשאים, ומקום הנקב שבכותל (כבהדגמת קרבן פסח).
  // כל המספרים כאן - כפי שהדברים מוצגים (noWarp); חורי הרצפה (tm_amahCuts) - במספרי הבית (58-warp.js), והם אותו דבר בין x ‎-88 ל־88 ומצפון ל־z 62
  const tm_amahPlan = { Z: 58.9, X: 45.2, W: 0.9, XW: -93.5, ZS: 67.5, deep: 0.95, water: 0.4, open: [[-93.5, -13.8], [-10.2, -5.6], [5.6, 27.4], [38.6, 45.65]] };
  function tm_amahCuts() {
    const P = tm_amahPlan, w = P.W; return P.open.map(([a, b], k) => [k ? a : a + 2.5 - 0.6, b]).map(([a, b]) => ({ x: (a + b) / 2, z: P.Z, w: b - a, d: w })).concat([{ x: P.X, z: (P.Z - w / 2 + 67.48) / 2, w, d: 67.48 - P.Z + w / 2 }]);
  }
  function tm_amahCourt(ctx2, G, F) {
    const P = tm_amahPlan, M2 = ctx2.M, A = new Group(); A.name = "amahCourt"; A.userData.noWarp = true; G.add(A);
    const zA = P.Z - P.W / 2, zB = P.Z + P.W / 2, xA = P.X - P.W / 2, xB = P.X + P.W / 2, yB = F - P.deep, yW = F - P.water, R = 0.36, IN = 0.02;
    let sd = 41; const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const mesh = (g, m, hang) => { const o = new Mesh(g, m); o.userData.noPick = true; o.receiveShadow = true; A.add(o); if (hang) { o.userData.hang = hang; (ctx2.shared.wallHang || (ctx2.shared.wallHang = [])).push(o); } return o; };
    // ---- אבני השפה: שורה מכל צד, ופניהן הפנימיים הם דופן התעלה; ראשן מורם מעט מן הרצפה. המרקם - לפי אמות
    const box = (x0, x1, y0, y1, z0, z1) => { const w = x1 - x0, h = y1 - y0, d = z1 - z0, g = new BoxGeometry(w, h, d), uv = g.attributes.uv, S = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]], ox = rn() * 9, oy = rn() * 9; for (let i = 0; i < uv.count; i++) { const s = S[Math.floor(i / 4)]; uv.setXY(i, uv.getX(i) * s[0] + ox, uv.getY(i) * s[1] + oy); } return g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
    const RIM = [], BED = [], row = (a, b, put) => { const n = Math.max(1, Math.round((b - a) / 1.9)), C = [a]; for (let i = 1; i < n; i++) C.push(a + (b - a) * (i + (rn() - 0.5) * 0.3) / n); C.push(b); for (let i = 0; i < n; i++) put(C[i] + (i ? 0.012 : 0), C[i + 1] - (i < n - 1 ? 0.012 : 0), F + 0.03 + (rn() - 0.5) * 0.012); };
    P.open.forEach(([a, b], k) => {
      const last = k === P.open.length - 1; row(a, last ? xB + R : b, (u, v, t) => RIM.push(box(u, v, yB, t, zA - R, zA + IN))); row(a, last ? xA + IN : b, (u, v, t) => RIM.push(box(u, v, yB, t, zB - IN, zB + R)));
      BED.push(box(k ? a : a - 0.6, b, yB - 0.1, yB, zA, zB));
    });
    row(zB + R, P.ZS, (u, v, t) => RIM.push(box(xA - R, xA + IN, yB, t, u, v))); row(zA + IN, P.ZS, (u, v, t) => RIM.push(box(xB - IN, xB + R, yB, t, u, v))); BED.push(box(xA, xB, yB - 0.1, yB, zB, P.ZS + 0.6));
    const rimM = M2.stoneLight || M2.stone; mesh(mergeGeometries(RIM), rimM).castShadow = true;
    mesh(mergeGeometries(BED), new MeshStandardMaterial({ color: 0x5d584c, roughness: 0.75, map: rimM.map || null }));
    // ---- הפתחים: קצה הכיסויים (כהה, וראש הלוח מעליו), הנקב שמן המזבח, והקשתות שבשני הכתלים
    const dark = new MeshStandardMaterial({ color: 0x080605, roughness: 1 }), D = [], q4 = (a, b, c, d) => { const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute([...a, ...b, ...c, ...d], 3)); g.setAttribute("uv", new Float32BufferAttribute(new Float32Array(8), 2)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); return g; };
    const yT = F - 0.27;
    P.open.forEach(([a, b], k) => { if (k) D.push(q4([a + 0.012, yB, zB], [a + 0.012, yB, zA], [a + 0.012, yT, zA], [a + 0.012, yT, zB])); if (k < P.open.length - 1) D.push(q4([b - 0.012, yB, zA], [b - 0.012, yB, zB], [b - 0.012, yT, zB], [b - 0.012, yT, zA])); });
    mesh(mergeGeometries(D), dark);
    { const X = 43.1, y = F - 0.24, h = mesh(new CircleGeometry(0.15, 20), dark); h.position.set(X, y, zA + IN + 0.012); const r = mesh(new TorusGeometry(0.17, 0.035, 8, 22), rimM); r.position.set(X, y, zA + IN + 0.01); }   // הנקב שמן השיתין: ״ומתערבין באמה״
    const HR = 0.46, HH = 0.86, arch = (a, lo, S) => { S.moveTo(-a, lo); S.lineTo(a, lo); S.lineTo(a, HH); S.absarc(0, HH, a, 0, Math.PI, false); S.lineTo(-a, lo); return S; };
    for (const [x, z, ry, dir] of [[P.X, P.ZS, Math.PI, [0, 0, 1]], [P.XW, P.Z, Math.PI / 2, [-1, 0, 0]]]) {
      const nx = -dir[0], nz = -dir[2], h = mesh(new ShapeGeometry(arch(HR, yB - F, new Shape()), 18), dark, dir); h.rotation.y = ry; h.position.set(x + nx * 0.012, F, z + nz * 0.012);
      const S = arch(HR + 0.2, 0.0, new Shape()), hp = new Path(); hp.moveTo(-HR, 0); hp.lineTo(-HR, HH); hp.absarc(0, HH, HR, Math.PI, 0, true); hp.lineTo(HR, 0); hp.lineTo(-HR, 0); S.holes.push(hp);
      const f = mesh(new ExtrudeGeometry(S, { depth: 0.1, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.018, bevelSegments: 2, curveSegments: 22 }), rimM, dir); f.rotation.y = ry; f.position.set(x + nx * 0.01, F + 0.02, z + nz * 0.01); f.castShadow = true;
    }
    // ---- המים: סרט אחד, מן המערב אל הדרום, נמוך מן השפה
    const Wt = tm_waterRibbon([[P.XW - 0.4, P.Z], [-80, P.Z], [-40, P.Z], [0, P.Z], [30, P.Z], [42.6, P.Z], [44.3, P.Z], [P.X - 0.2, P.Z + 0.06], [P.X - 0.02, P.Z + 0.3], [P.X, P.Z + 1.2], [P.X, 63], [P.X, P.ZS + 1]], { width: () => 0.5, ground: () => yW, lift: 0, edge: 1, speed: 1.3, scale: 0.35, color: 0x48676f, emissive: 0x0f2328, glow: 0.24 });
    Wt.name = "amahCourtWater"; Wt.userData.noPick = true; A.add(Wt);
    // ---- מי שחוצה אותה פוסע מעליה: משטח שאינו נראה, להולך במצב הליכה ולדמויות (כמו זה שבין הכבש למזבח)
    for (const [x0, x1, z0, z1] of P.open.map(([a, b]) => [a, b, zA - 0.06, zB + 0.06]).concat([[xA - 0.06, xB + 0.06, zB, P.ZS]])) {
      const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array([x0, F + 0.004, z0, x1, F + 0.004, z0, x1, F + 0.004, z1, x0, F + 0.004, z1]), 3)); g.setIndex([0, 2, 1, 0, 3, 2]); g.computeVertexNormals();
      const b = new Mesh(g, new MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false, side: DoubleSide })); b.name = "rampWalkBridge"; b.userData.noPick = b.userData.walkFloor = true; b.castShadow = b.receiveShadow = false; A.add(b);
    }
    // האם מי שעומד כאן עומד על התעלה הגלויה (ההולכים שבעזרה - 57-chatat.js - אינם עוצרים עליה)
    ctx2.shared.overAmah = (x, z, r) => { const m = r == null ? 0.5 : r; return (z > zA - m && z < zB + m && P.open.some(([a, b]) => x > a - m && x < b + m)) || (x > xA - m && x < xB + m && z > zA - m && z < P.ZS); };
    return A;
  }
  // AMAH_ROUTE_800: ״כל המסלול״ - פס תכלת עם חצים לאורך כל דרכה, מעין עיטם ועד נחל קדרון, הנראה גם דרך הקרקע והכתלים. עד כאן הראה המתג את הצינורות עצמם, ומלמעלה, מגובה שש מאות אמה, כמעט לא נראה דבר
  // רוחבו לפי מרחק העין (כמעט קבוע על המסך), וחציו מראים את כיוון המים; כשמתקרבים הוא נמוג, ונשארים התעלה עצמה והצינורות. P - נקודות [x, y, z] כפי שהן מוצגות; LB - תוויות [לשון, x, y, z]
  function tm_amahRoute(ctx2, G, P, LB) {
    const N = P.length, S = [0], RG = new Group(); RG.name = "amahRoute"; RG.visible = false; G.add(RG); for (let i = 1; i < N; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][2] - P[i - 1][2]));
    const cv = document.createElement("canvas"); cv.width = 128; cv.height = 64; const c = cv.getContext("2d"); c.fillStyle = "rgba(9,44,74,0.92)"; c.fillRect(0, 3, 128, 58); c.fillStyle = "#2f93da"; c.fillRect(0, 10, 128, 44);
    c.strokeStyle = "#f3fbff"; c.lineWidth = 9; c.lineCap = "round"; c.lineJoin = "round"; for (const x of [24, 88]) { c.beginPath(); c.moveTo(x, 19); c.lineTo(x + 15, 32); c.lineTo(x, 45); c.stroke(); }
    const tx = new CanvasTexture(cv); tx.colorSpace = SRGBColorSpace; tx.wrapS = RepeatWrapping; tx.anisotropy = 8;
    const g = new BufferGeometry(), A = new Float32Array(N * 6), U = new Float32Array(N * 4), idx = []; for (let i = 0; i < N - 1; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    g.setAttribute("position", new BufferAttribute(A, 3)); g.setAttribute("uv", new BufferAttribute(U, 2)); g.setIndex(idx);
    const m = new Mesh(g, new MeshBasicMaterial({ map: tx, transparent: true, opacity: 0.95, depthTest: false, depthWrite: false, side: DoubleSide, fog: false, toneMapped: false })); m.renderOrder = 60; m.frustumCulled = false; m.castShadow = m.receiveShadow = false; m.userData.noPick = true; m.raycast = () => {}; RG.add(m);
    const nrm = (a, b) => { const x = P[b][0] - P[a][0], z = P[b][2] - P[a][2], l = Math.hypot(x, z) || 1; return [-z / l, x / l]; }; let w0 = 0;
    const lay = (w) => { for (let i = 0; i < N; i++) { const a = nrm(Math.max(0, i - 1), Math.max(1, i)), b = nrm(Math.min(N - 2, i), Math.min(N - 1, i + 1)); let x = a[0] + b[0], z = a[1] + b[1]; const l = Math.hypot(x, z) || 1; x /= l; z /= l; const k = Math.min(1.5, 1 / Math.max(0.5, x * a[0] + z * a[1])) * w / 2;
        for (const s of [0, 1]) { const q = i * 2 + s, e = s ? 1 : -1; A[q * 3] = P[i][0] + x * k * e; A[q * 3 + 1] = P[i][1]; A[q * 3 + 2] = P[i][2] + z * k * e; U[q * 2] = S[i] / (2 * w); U[q * 2 + 1] = s; } } g.attributes.position.needsUpdate = g.attributes.uv.needsUpdate = true; w0 = w; };
    const SP = (LB || []).map(([t, x, y, z]) => { const s = ui_makeLabelSprite(t, 1); s.position.set(x, y, z); s.material.depthTest = false; s.renderOrder = 61; s.userData.noPick = true; s.raycast = () => {}; s.userData.sc = s.scale.clone(); RG.add(s); return s; });
    const tick = (t) => { if (!RG.visible) return; const q = ctx2.camera.position, d = Math.max(40, q.distanceTo(ctx2.controls.target)), w = Math.max(0.8, Math.min(9, d * 0.0125)); if (Math.abs(w / (w0 || 1e-9) - 1) > 0.05) { lay(w); for (const s of SP) s.scale.copy(s.userData.sc).multiplyScalar(w * 1.8); } const k = Math.max(0, Math.min(1, (d - 90) / 80)); m.visible = k > 0.02; m.material.opacity = 0.95 * k; for (const s of SP) { s.visible = k > 0.02; s.material.opacity = k; } tx.offset.x = -((t / 1000 * 0.5) % 1); if (ctx2.requestRender) ctx2.requestRender(); };
    if (Array.isArray(ctx2.animated)) ctx2.animated.push(tick);
    return { G: RG, show(v) { RG.visible = !!v; if (v) tick(performance.now()); } };
  }
  // ===== AMAH_COURT_800 END
