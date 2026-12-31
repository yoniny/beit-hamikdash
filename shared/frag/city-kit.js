  // ===== CITY_KIT_702 (shared/frag/city-kit.js) - בתים של עיר, לשני הבתים. יוני, 28.12.2026, 08:13, על צילום בית האכסניה: ״לא יכול להיות שיש רק בית אחד... כל ירושלים, תעשה
  // שדרה... שיהיה רצף, מלא בתים. אגב, תעדכן בעיר דוד את הבתים ככה, שיראו ככה, ולא קופסאות שימורים״; ״לשני הבתים״; ועל המהירות: ״כולל מצב הליכה - תקין לגמרי״.
  // עד כאן בית בעיר דוד היה תיבה, לוח על ראשה, ותיבות קטנות לדלת ולחלון. עכשיו: כותל אבן ובו פתח שקוע במסגרת מסותתת, דלת של קרשים וקורות רוחב, חלונות עמוקים עם
  // סורג של עץ, מעקה סביב הגג ורצפת גג מאחוריו, ובחלק מן הבתים עלייה על הגג. בלי זיזין וגזוזטראות אל הרחוב ובלי אילנות (רמב״ם, בית הבחירה ז, יד); מעקה עשרה טפחים
  // (דברים כב, ח), ומזוזה בימין הנכנס, בטפח החיצון, בתחילת השליש העליון. המידות, הגבהים, הגוונים, החלונות והכלים - בחירת מודל.
  // הבתים חלולים (יוני, 28.12.2026, 08:26: ״אין אפשרות כניסה לבתים בעיר דוד ובכל המקומות״): רצפה, קירות מטויחים, תקרת קורות, מיטה, שולחן, כדים ונר; הדלת נפתחת פנימה כשההולך
  // מתקרב ונסגרת כשהתרחק (tm_cityDoors), והקירות שההולך פוגש (tm_citySolid) - תיבות דקות סביב החדר, עם פתח, ולא גוש אחד.
  // מהירות: כל הבתים של גוש (כ־60 אמה) הם ארבע רשתות בלבד - אבן, אבן מסותתת, עץ ושאר - ועוד אחת לכנפי הדלתות; ומרחוק צורה קלה (כ־50 משולשים לבית) בשתי רשתות.
  // המפורטת נבנית רק כשמתקרבים. קירות ההליכה אינם נשלחים לציור כלל.
  //   tm_city(parent, M, list, o) -> { group, chunks, tris }
  //   בית: { x, z, ry, w, d, y, base, h, seed } - x, z אמצע הבית; ry - סיבוב, והחזית אל +z שלו; w לאורך החזית, d לעומק; y - סף הפתח; base - תחתית היסוד; h - מן הסף עד הגג
  //        רשות: par (מעקה, 1.7), tone (0-5), door (false - בלי פתח, או { s, w, h }), step (כמה הסף גבוה מן הרחוב - ולפניו מעלות), ali (עלייה על הגג), plain (בלי חלונות), open (הדלת פתוחה תמיד)
  const tm_CITY = { K: 3.7, KT: 2.1, PAR: 1.7, T: 0.55, JW: 0.2, LT: 0.36, E0: 0.07, E1: 0.4, TONE: [[1.1, 1.08, 1.05], [1.0, 0.9, 0.74], [0.85, 0.86, 0.87], [1.02, 0.86, 0.76], [0.9, 0.82, 0.68], [1.13, 1.04, 0.9]], ROOF: [[0.27, 0.205, 0.125], [0.31, 0.25, 0.165], [0.235, 0.18, 0.11], [0.36, 0.3, 0.21]],
    WOOD: [[0.82, 0.74, 0.66], [0.66, 0.6, 0.55], [0.95, 0.84, 0.7], [0.62, 0.7, 0.72]] };
  function tm_cityMats(M) {
    const C = tm_CITY; if (C.mats && C.of === M) return C.mats;
    const up = (m) => { const q = m.clone(); q.vertexColors = true; q.needsUpdate = true; return q; };
    C.of = M; return (C.mats = { stone: up(M.stone), trim: up(M.stoneSmooth || M.stoneLight || M.stone), wood: up(M.cedar), plain: new MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.95 }) });
  }
  // הפתח והחדר של בית: { s0, s1 (הפתח בכותל), a, b (בין המזוזות), y0, y1 (המשקוף מלמטה), yC (תקרת החדר), T (עובי הכותל) }
  function tm_cityDoor(H) {
    if (H.door === false) return null; if (H.dr) return H.dr;
    const C = tm_CITY, D = H.door || {}, w = Math.min(D.w || 1.9, H.w - 1.35), h = D.h || 4.0, room = Math.max(0, H.w / 2 - w / 2 - 0.62), s = Math.max(-room, Math.min(room, D.s || 0)), yC = H.y + Math.max(h + 0.08, Math.min(4.6, H.h - 0.4));
    return (H.dr = { s, s0: s - w / 2, s1: s + w / 2, a: s - w / 2 + C.JW, b: s + w / 2 - C.JW, y0: H.y, y1: H.y + h - C.LT, yt: H.y + h, yC, T: H.T || C.T });
  }
  // המעלות שלפני הפתח, כשהסף גבוה מן הרחוב: [גובה הדריכה, v קרוב, v רחוק, תחתית]. מעלה - עד שליש אמה, ושלחה חצי אמה פחות מעט
  function tm_citySteps(H) { if (H.steps) return H.steps; const D = tm_cityDoor(H), st = H.step || 0, L = []; if (!D || st < 0.34) return L; const n = Math.max(1, Math.ceil(st / 0.34) - 1), h = st / (n + 1), hd = H.d / 2; for (let i = 0; i < n; i++) L.push([H.y - h * (i + 1), hd + 0.44 * i, hd + 0.44 * (i + 1), H.y - st - 0.6]); return L; }
  // מה עומד בחדר: [סוג, u, v, חצי רוחב, חצי עומק] במידות הבית. לאורך הכותל שמול הפתח, רחוק מדרכו של הנכנס ומן הדלת הנפתחת
  function tm_cityRoom(H) {
    const D = tm_cityDoor(H); if (!D || H.bare) return []; if (H.room) return H.room;
    const ru = H.w / 2 - D.T, rv = H.d / 2 - D.T, sg = D.s > 0 ? -1 : 1, L = [];
    if (ru > 1.62 && rv > 1.42) { L.push(["bed", sg * (ru - 1.42), -rv + 0.58, 1.38, 0.54]); if (ru > 2.2) L.push(ru > 2.5 || H.seed % 2 ? ["table", -sg * (ru - 0.6), -rv + 0.42, 0.5, 0.36] : ["jar", -sg * (ru - 0.36), -rv + 0.36, 0.3, 0.3]); }
    else { L.push(["chest", sg * (ru - 0.62), -rv + 0.3, 0.55, 0.26]); L.push(["jar", -sg * (ru - 0.34), -rv + 0.34, 0.3, 0.3]); }
    if (sg > 0 && ru - D.b > 0.85) L.push(["jarS", ru - 0.34, rv - 0.34, 0.22, 0.22]);
    return L;
  }
  // הקירות והרצפות שההולך פוגש: תיבות דקות סביב החדר, עם הפתח. שתי רשתות של עותקים - קירות (מחסום: לא עולים עליהם) ורצפות; אינן נשלחות לציור (השכבות שלהן עונות רק לקרניים)
  function tm_citySolid(parent, list, name, camera) {
    const W = [], F = [], PAR = tm_CITY.PAR;
    for (const H of list) {
      const c = Math.cos(H.ry), n = Math.sin(H.ry), hw = H.w / 2, hd = H.d / 2, D = tm_cityDoor(H), top = H.y + H.h + (H.par == null ? PAR : H.par), T = D ? D.T : 0;
      const at = (L, u, v, y0, su, sy, sv) => { if (su > 0.01 && sy > 0.01 && sv > 0.01) L.push([H.x + u * c + v * n, y0, H.z - u * n + v * c, su, sy, sv, H.ry, H]); };
      if (!D) { at(W, 0, 0, H.base, H.w, top - H.base, H.d); continue; }
      const hh = D.yC - H.base; for (const sd of [-1, 1]) at(W, sd * (hw - T / 2), 0, H.base, T, hh, H.d); at(W, 0, -hd + T / 2, H.base, H.w, hh, T);
      at(W, (D.a - hw) / 2, hd - T / 2, H.base, D.a + hw, hh, T); at(W, (D.b + hw) / 2, hd - T / 2, H.base, hw - D.b, hh, T); at(W, (D.a + D.b) / 2, hd - T / 2, D.y1, D.b - D.a, D.yC - D.y1, T); at(W, 0, 0, D.yC, H.w, top - D.yC, H.d);
      for (const [k, u, v, a, d] of tm_cityRoom(H)) if (k === "bed" || k === "table" || k === "chest" || k === "post") at(W, u, v, H.y, 2 * a, k === "table" ? 1.44 : k === "post" ? D.yC - H.y - 0.1 : 0.95, 2 * d);
      at(F, 0, 0, H.base, H.w - 0.02, H.y - H.base, H.d - 0.02); for (const [y, v0, v1, yg] of tm_citySteps(H)) at(F, D.s, (v0 + v1) / 2, yg, D.s1 - D.s0 + 0.6, y - yg, v1 - v0);
    }
    const mk = (L, nm, up) => {
      if (!L.length) return null; const im = new InstancedMesh(new BoxGeometry(1, 1, 1).translate(0, 0.5, 0), new MeshBasicMaterial({ colorWrite: false, depthWrite: false }), L.length), m = new Matrix4(), q = new Quaternion(), e = new Euler(), v = new Vector3(), z = new Vector3();
      L.forEach((b, i) => { q.setFromEuler(e.set(0, b[6], 0)); im.setMatrixAt(i, m.compose(v.set(b[0], b[1], b[2]), q, z.set(b[3], b[4], b[5]))); });
      im.name = nm; im.userData.houseOf = L.map((b) => b[7]); im.userData.noPick = true; im.userData.walkFloor = true; im.userData[up ? "walkTread" : "walkBarrier"] = true; im.castShadow = im.receiveShadow = false;
      const cl = camera && camera.layers; im.layers = new Layers(); im.layers.test = (l) => l !== cl;   // לא לציור: רק לקרניים
      parent.add(im); return im;
    };
    return { walls: mk(W, name + "Solid", false), floors: mk(F, name + "Floor", true), n: W.length + F.length };
  }
  // כנף הדלת: ארבעה קרשים, שלוש קורות רוחב וטבעת; הציר ב־x 0, הפנים החוצה (+z)
  function tm_cityLeaf() {
    const b = tm_cityBuf(), W = 1.5, HH = 3.64, IRON = [0.13, 0.12, 0.11], quad = (p, nr, uv, c) => { const i0 = b.pos.length / 3; for (let i = 0; i < 4; i++) { b.pos.push(...p[i]); b.nor.push(...nr); b.uv.push(...uv[i]); b.col.push(...c); } b.idx.push(i0, i0 + 1, i0 + 2, i0, i0 + 2, i0 + 3); };
    const box = (x0, x1, y0, y1, z0, z1, c, g) => {   // g - הסיבים לאורך הגובה
      const U = (x, y) => (g ? [y, x] : [x, y]); quad([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1], [U(x0, y0), U(x1, y0), U(x1, y1), U(x0, y1)], c); quad([[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], [0, 0, -1], [U(x1, y0), U(x0, y0), U(x0, y1), U(x1, y1)], c);
      quad([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], [1, 0, 0], [U(0, y0), U(0.07, y0), U(0.07, y1), U(0, y1)], c); quad([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [-1, 0, 0], [U(0.07, y0), U(0, y0), U(0, y1), U(0.07, y1)], c);
      quad([[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], [0, 1, 0], [[x0, 0], [x1, 0], [x1, 0.07], [x0, 0.07]], c); };
    const S = [0.92, 1.04, 0.86, 1]; for (let i = 0; i < 4; i++) box(i * W / 4 + 0.008, (i + 1) * W / 4 - 0.008, 0.015, HH - 0.01, -0.07, 0, [S[i], S[i], S[i]], true);
    { const DK = [0.12, 0.1, 0.09]; quad([[0, 0.01, -0.03], [W, 0.01, -0.03], [W, HH, -0.03], [0, HH, -0.03]], [0, 0, 1], [[0, 0], [0, 0], [0, 0], [0, 0]], DK); quad([[W, 0.01, -0.04], [0, 0.01, -0.04], [0, HH, -0.04], [W, HH, -0.04]], [0, 0, -1], [[0, 0], [0, 0], [0, 0], [0, 0]], DK); }   // החריצים שבין הקרשים - אטומים
    for (const u of [0.13, 0.5, 0.86]) for (const [z0, z1] of [[0, 0.055], [-0.115, -0.07]]) box(0.03, W - 0.03, HH * u - 0.1, HH * u + 0.1, z0, z1, [1.06, 1.06, 1.06]);
    const cx = W - 0.24, cy = HH * 0.4, R = 0.1, t = 0.02, k = 10; for (const sd of [1, -1]) { const z = sd > 0 ? 0.075 : -0.135; for (let i = 0; i < k; i++) { const a = i / k * 6.2832, c = (i + 1) / k * 6.2832, pt = (q, rr) => [cx + Math.sin(q) * rr, cy + Math.cos(q) * rr, z], Q = [pt(a, R - t), pt(c, R - t), pt(c, R + t), pt(a, R + t)]; quad(sd > 0 ? Q : Q.reverse(), [0, 0, sd], [[0, 0], [0, 0], [0, 0], [0, 0]], IRON); } box(cx - 0.035, cx + 0.035, cy + 0.07, cy + 0.15, sd > 0 ? 0 : -0.14, sd > 0 ? 0.08 : -0.07, IRON); }
    return tm_cityGeo(b);
  }
  function tm_cityBuf() { return { pos: [], nor: [], uv: [], col: [], idx: [] }; }
  function tm_cityGeo(b) {
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(b.pos, 3)); g.setAttribute("normal", new Float32BufferAttribute(b.nor, 3)); g.setAttribute("uv", new Float32BufferAttribute(b.uv, 2)); g.setAttribute("color", new Float32BufferAttribute(b.col, 3));
    g.setIndex(b.pos.length / 3 > 65535 ? new Uint32BufferAttribute(b.idx, 1) : new Uint16BufferAttribute(b.idx, 1)); g.computeBoundingSphere(); return g;
  }
  // בית אחד אל תוך ארבעת המאגרים B = { stone, trim, wood, plain }; near - מפורט, או הצורה הקלה
  function tm_cityHouse(B, H, near) {
    const C = tm_CITY; let q = (H.seed * 7919 + 17) >>> 0; const rr = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296; for (let i = 0; i < 3; i++) rr();
    const c = Math.cos(H.ry), n = Math.sin(H.ry), hw = H.w / 2, hd = H.d / 2, par = H.par == null ? C.PAR : H.par, yR = H.y + H.h, yT = yR + par;
    const tone = C.TONE[(H.tone == null ? Math.floor(rr() * C.TONE.length) : H.tone) % C.TONE.length], roof = C.ROOF[Math.floor(rr() * C.ROOF.length)], wd = C.WOOD[Math.floor(rr() * C.WOOD.length)], uo = Math.floor(rr() * 40);
    const DARK = [0.055, 0.045, 0.036], IRON = [0.2, 0.18, 0.165], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
    // נקודה על כותל f (0 חזית, 1 ימין החזית, 2 אחור, 3 שמאל): s - ימינה כשעומדים בחוץ, y - גובה, e - עומק פנימה. X - תיבה אחרת על אותם צירים (העלייה)
    const BX = { u: 0, v: 0, hw, hd };
    const P = (X, f, s, y, e) => { let u, v; if (f === 0) { u = s; v = X.hd - e; } else if (f === 1) { u = X.hw - e; v = -s; } else if (f === 2) { u = -s; v = -X.hd + e; } else { u = -X.hw + e; v = s; } u += X.u; v += X.v; return [H.x + u * c + v * n, y, H.z - u * n + v * c]; };
    const N = (f) => (f === 0 ? [n, 0, c] : f === 1 ? [c, 0, -n] : f === 2 ? [-n, 0, -c] : [-c, 0, n]);
    // מרובע: ארבע נקודות נגד כיוון השעון מבחוץ, נורמל, uv לכל נקודה, צבע, וכהות לכל נקודה
    const quad = (b, p, nr, uv, col, sh) => { const i0 = b.pos.length / 3; for (let i = 0; i < 4; i++) { b.pos.push(p[i][0], p[i][1], p[i][2]); b.nor.push(nr[0], nr[1], nr[2]); b.uv.push(uv ? uv[i][0] : 0, uv ? uv[i][1] : 0); const k = sh ? sh[i] : 1; b.col.push(col[0] * k, col[1] * k, col[2] * k); } b.idx.push(i0, i0 + 1, i0 + 2, i0, i0 + 2, i0 + 3); };
    const face = (b, X, f, s0, s1, y0, y1, e, col, k, sh, grain) => { const kk = k || 1, uv = grain ? [[y0, s0], [y0, s1], [y1, s1], [y1, s0]] : [[(s0 + uo + f * 7) * kk, y0 * kk], [(s1 + uo + f * 7) * kk, y0 * kk], [(s1 + uo + f * 7) * kk, y1 * kk], [(s0 + uo + f * 7) * kk, y1 * kk]]; quad(b, [P(X, f, s0, y0, e), P(X, f, s1, y0, e), P(X, f, s1, y1, e), P(X, f, s0, y1, e)], N(f), uv, col, sh); };
    const up = (b, X, s0, s1, v0, v1, y, col, k, sh) => { const kk = k || 1; quad(b, [P(X, 0, s0, y, X.hd - v1), P(X, 0, s1, y, X.hd - v1), P(X, 0, s1, y, X.hd - v0), P(X, 0, s0, y, X.hd - v0)], [0, 1, 0], [[s0 * kk, v1 * kk], [s1 * kk, v1 * kk], [s1 * kk, v0 * kk], [s0 * kk, v0 * kk]], col, sh); };   // (v1 - הצד הקרוב לחזית)
    // דופן הפתח: ארבע פאות פנימה, מעומק e0 עד e1. side -1: השמאלית (פונה ימינה), 1: הימנית, 0: המשקוף, 2: הסף
    const reveal = (b, X, f, h, e0, e1, side, col, k, d) => {
      const [s0, s1, y0, y1] = h, kk = k || 1, rt = N((f + 1) % 4), D = d || 0.78;
      if (side === -1) quad(b, [P(X, f, s0, y0, e0), P(X, f, s0, y0, e1), P(X, f, s0, y1, e1), P(X, f, s0, y1, e0)], rt, [[e0 * kk, y0 * kk], [e1 * kk, y0 * kk], [e1 * kk, y1 * kk], [e0 * kk, y1 * kk]], col, [D, D * 0.8, D * 0.8, D]);
      else if (side === 1) quad(b, [P(X, f, s1, y0, e1), P(X, f, s1, y0, e0), P(X, f, s1, y1, e0), P(X, f, s1, y1, e1)], [-rt[0], 0, -rt[2]], [[e1 * kk, y0 * kk], [e0 * kk, y0 * kk], [e0 * kk, y1 * kk], [e1 * kk, y1 * kk]], col, [D * 0.8, D, D, D * 0.8]);
      else if (side === 0) quad(b, [P(X, f, s0, y1, e0), P(X, f, s0, y1, e1), P(X, f, s1, y1, e1), P(X, f, s1, y1, e0)], [0, -1, 0], [[s0 * kk, e0 * kk], [s0 * kk, e1 * kk], [s1 * kk, e1 * kk], [s1 * kk, e0 * kk]], col, [D, D * 0.7, D * 0.7, D]);
      else quad(b, [P(X, f, s0, y0, e0), P(X, f, s1, y0, e0), P(X, f, s1, y0, e1), P(X, f, s0, y0, e1)], [0, 1, 0], [[s0 * kk, e0 * kk], [s1 * kk, e0 * kk], [s1 * kk, e1 * kk], [s0 * kk, e1 * kk]], col, [1, 1, 0.8, 0.8]);
    };
    // כותל עם חורים: רצועות לפי הגבהים, ובכל רצועה הקטעים שבין החורים; כהה מעט ליד הקרקע
    const wall = (X, f, L, y0, y1, holes, gy) => {
      const ys = [y0, y1]; if (gy != null) { if (gy > y0 + 0.05 && gy < y1) ys.push(gy); if (gy + 1.3 < y1) ys.push(gy + 1.3); } for (const h of holes) ys.push(h[2], h[3]);
      ys.sort((a, b) => a - b); const sh = (y) => (gy == null ? 1 : y <= gy + 0.01 ? 0.74 : y >= gy + 1.29 ? 1 : 0.74 + 0.26 * (y - gy) / 1.3);
      for (let i = 0; i < ys.length - 1; i++) { const a = ys[i], b = ys[i + 1]; if (b - a < 0.004) continue; const m = (a + b) / 2, cut = holes.filter((h) => h[2] < m && h[3] > m).sort((p, r) => p[0] - r[0]); let s = -L; for (const h of cut) { if (h[0] - s > 0.004) face(B.stone, X, f, s, h[0], a, b, 0, tone, C.K, [sh(a), sh(a), sh(b), sh(b)]); s = h[1]; } if (L - s > 0.004) face(B.stone, X, f, s, L, a, b, 0, tone, C.K, [sh(a), sh(a), sh(b), sh(b)]); }
    };
    // ---- מה יש בכל כותל (מן הזרע - ולכן אותו הדבר בשתי הדרגות)
    const two = H.h > 6.6, holes = [[], [], [], []], win = [], TR = mul(tone, 1.1);
    let door = null;
    const DR = tm_cityDoor(H); if (DR) { door = { s: DR.s, w: DR.s1 - DR.s0, h: DR.yt - H.y, y: H.y }; holes[0].push([DR.s0, DR.s1, H.y, DR.yt]); }
    const TW = H.T || C.T, yC = DR ? DR.yC : H.y;   // yC - תקרת החדר
    if (!H.plain) {
      const put = (f, s, y, w, h) => { const L = f % 2 ? hd : hw; if (Math.abs(s) + w / 2 > L - TW - 0.25 || y + h > yR - 0.25 || (y < yC + 0.3 && y + h > yC - 0.12)) return; const r = [s - w / 2, s + w / 2, y, y + h]; for (const o of holes[f]) if (r[0] < o[1] + 0.35 && r[1] > o[0] - 0.35 && r[2] < o[3] + 0.3 && r[3] > o[2] - 0.3) return; holes[f].push(r); win.push([f, r]); };
      if (H.win) { for (const q of H.win) put(q[0], q[1], H.y + q[2], q[3], q[4]); }   // חלונות קבועים (בית דוד): [כותל, מקום לאורכו, גובה מן הסף, רוחב, גובה]
      const n0 = H.win ? -1 : 1 + Math.floor(rr() * 2); for (let i = 0; i < 3 && !H.win; i++) { const s = (rr() * 2 - 1) * (hw - 0.8); if (i < n0 + 1) put(0, s, H.y + 2.25 + rr() * 0.35, 0.62 + rr() * 0.15, 0.78 + rr() * 0.2); }
      if (two && !H.win) { const k = hw > 2.6 ? 3 : 2; for (let i = 0; i < k; i++) { const s = ((i + 0.5) / k * 2 - 1) * (hw - 0.5) + (rr() - 0.5) * 0.4; if (rr() < 0.86) put(0, s, H.y + H.h - 2.15, 0.8, 1.05); } }
      if (H.h > 11 && !H.win) for (const s of [-0.5, 0.5]) { put(0, s * (hw - 0.4), H.y + 6.1, 0.76, 1.0); put(2, s * (hw - 0.4), H.y + 6.1, 0.62, 0.85); }   // הקומה האמצעית של בית בן שלוש קומות
      for (const f of H.win ? [] : [1, 3, 2]) { const L = f === 2 ? hw : hd; for (let i = 0; i < 2; i++) { const s = (rr() * 2 - 1) * (L - 0.8), a = rr(), b = rr(); if (a < 0.45) put(f, s, two && b < 0.6 ? H.y + H.h - 2.1 : H.y + 2.3, 0.62, 0.85); } }
    }
    // ---- הכתלים, עד ראש המעקה
    for (let f = 0; f < 4; f++) wall(BX, f, f % 2 ? hd : hw, H.base, yT, near ? holes[f] : [], H.y - (f === 0 ? (H.step || 0) : 0));
    // ---- ראש המעקה, פניו שבפנים, ורצפת הגג
    const g = 0.42, IN = { u: 0, v: 0, hw: hw - g, hd: hd - g };
    for (let f = 0; f < 4; f++) {
      const L = f % 2 ? hd : hw, Li = L - g, kk = C.KT;
      quad(near ? B.trim : B.stone, [P(BX, f, -L, yT, 0), P(BX, f, L, yT, 0), P(BX, f, Li, yT, g), P(BX, f, -Li, yT, g)], [0, 1, 0], [[-L * kk, 0], [L * kk, 0], [Li * kk, g * kk], [-Li * kk, g * kk]], TR);
      const fb = (f + 2) % 4, LL = fb % 2 ? IN.hd : IN.hw, nf = N(f);   // הפן שבפנים: פונה הפוך
      quad(B.stone, [P(IN, f, LL, yR, 0), P(IN, f, -LL, yR, 0), P(IN, f, -LL, yT, 0), P(IN, f, LL, yT, 0)], [-nf[0], 0, -nf[2]], [[0, yR * C.K], [2 * LL * C.K, yR * C.K], [2 * LL * C.K, yT * C.K], [0, yT * C.K]], tone, [0.7, 0.7, 0.95, 0.95]);
    }
    up(B.plain, IN, -IN.hw, IN.hw, -IN.hd, IN.hd, yR, roof, 1, [0.86, 0.98, 1.02, 0.92]);
    // ---- עלייה על הגג: חדר קטן, פתחו אל הגג; גגו נמוך ממעקה (אין בו תשמיש)
    let aliS = 0, aliD = 0;   // הצד שבו העלייה, ועומקה
    if (H.ali) {
      const w2 = Math.min(IN.hw * 2 - 1.2, 2.5 + rr() * 1.2), d2 = Math.min(IN.hd * 2 - 1.1, 2.4 + rr() * 0.6), sd = rr() < 0.5 ? -1 : 1;
      if (w2 > 1.7 && d2 > 1.7) {
        aliS = sd; aliD = d2;
        const A = { u: sd * (IN.hw - w2 / 2 - 0.02), v: -(IN.hd - d2 / 2 - 0.02), hw: w2 / 2, hd: d2 / 2 }, y2 = yR + 3.55, t2 = y2 + 0.4, ds = (rr() - 0.5) * (w2 - 1.6), hl = [ds - 0.55, ds + 0.55, yR, yR + 2.75];
        for (let f = 0; f < 4; f++) wall(A, f, f % 2 ? A.hd : A.hw, yR, t2, near && f === 0 ? [hl] : [], yR);
        const A2 = { u: A.u, v: A.v, hw: A.hw - 0.25, hd: A.hd - 0.25 };
        for (let f = 0; f < 4; f++) { const L = f % 2 ? A.hd : A.hw, Li = L - 0.25, LL = f % 2 ? A2.hd : A2.hw, nf = N(f); quad(B.stone, [P(A, f, -L, t2, 0), P(A, f, L, t2, 0), P(A, f, Li, t2, 0.25), P(A, f, -Li, t2, 0.25)], [0, 1, 0], [[-L, 0], [L, 0], [Li, 0.25], [-Li, 0.25]], TR); quad(B.stone, [P(A2, f, LL, y2, 0), P(A2, f, -LL, y2, 0), P(A2, f, -LL, t2, 0), P(A2, f, LL, t2, 0)], [-nf[0], 0, -nf[2]], null, tone, [0.75, 0.75, 0.95, 0.95]); }
        up(B.plain, A2, -A2.hw, A2.hw, -A2.hd, A2.hd, y2, roof, 1);
        if (near) { for (const s of [-1, 1, 0]) reveal(B.stone, A, 0, hl, 0, 0.3, s, tone, C.K); face(B.wood, A, 0, hl[0], hl[1], hl[2], hl[3], 0.3, wd, 1, null, true); } else face(B.plain, A, 0, hl[0], hl[1], hl[2], hl[3], -0.05, mul([0.2, 0.085, 0.036], wd[0]));
      }
    }
    // ---- חיי הגג (CITY_ROOF_702; יוני, 28.12.2026, 09:20, תמונה של העיר מלמעלה: הגגות הריקים נראו כקופסאות פתוחות): פתח ירידה עם מכסה, סככה, מחצלת, חבל כביסה, אלומות פשתן
    // (כרחב: ״ותטמנם בפשתי העץ הערכות לה על־הגג״, יהושע ב, ו), וכדים. מה יש על כל גג ומקומו - בחירת מודל. אותם דברים בשתי הדרגות; מרחוק - בצורה פשוטה
    {
      let q2 = (H.seed * 104729 + 71) >>> 0; const r2 = () => (q2 = (q2 * 1664525 + 1013904223) >>> 0) / 4294967296; for (let i = 0; i < 3; i++) r2();
      const box = (b, u, v, a, d, y0, y1, col, ang) => {   // תיבה על הגג: מרכז (u, v), חצאי מידות
        const ca = Math.cos(ang || 0), sa = Math.sin(ang || 0), W3 = (x, y, z) => { const uu = u + x * ca + z * sa, vv = v - x * sa + z * ca; return [H.x + uu * c + vv * n, y, H.z - uu * n + vv * c]; }, NN = (x, z) => { const uu = x * ca + z * sa, vv = -x * sa + z * ca; return [uu * c + vv * n, 0, -uu * n + vv * c]; };
        const F4 = [[-a, d, a, d, 0, 1], [a, d, a, -d, 1, 0], [a, -d, -a, -d, 0, -1], [-a, -d, -a, d, -1, 0]]; if (y1 - y0 > 0.03) for (const [x0, z0, x1, z1, nx, nz] of F4) { const l = Math.hypot(x1 - x0, z1 - z0); quad(b, [W3(x0, y0, z0), W3(x1, y0, z1), W3(x1, y1, z1), W3(x0, y1, z0)], NN(nx, nz), [[0, y0], [l, y0], [l, y1], [0, y1]], col, [0.72, 0.72, 0.95, 0.95]); }
        quad(b, [W3(-a, y1, d), W3(a, y1, d), W3(a, y1, -d), W3(-a, y1, -d)], [0, 1, 0], [[-a, d], [a, d], [a, -d], [-a, -d]], col);
      };
      const STRAW = [0.4, 0.29, 0.125], LIN2 = [[0.62, 0.56, 0.45], [0.1, 0.17, 0.3], [0.34, 0.07, 0.05], [0.5, 0.38, 0.18], [0.16, 0.22, 0.12]], RW = IN.hw, RD = IN.hd, al = !!H.ali, y = yR;
      // ROOF_HATCH_702 (29.12.2026): גם לגג שיש עליו עלייה עולים מן הבית - פתח ומכסה, לפני פתחה של העלייה, בצד הפנוי (עד כאן לא הייתה אליה שום דרך)
      if (al && aliS && 2 * RD - aliD > 1.55) { const u = -aliS * (RW - 0.95), v = RD - 0.85; if (near) { box(B.trim, u, v, 0.66, 0.66, y, y + 0.16, TR); box(B.wood, u, v, 0.56, 0.56, y + 0.16, y + 0.24, wd); } else box(B.plain, u, v, 0.62, 0.62, y, y + 0.2, mul([0.2, 0.09, 0.04], wd[0])); }
      if (!al) {   // פתח הירידה: מסגרת אבן ומכסה קרשים, בפינה שמאחור
        const sd = r2() < 0.5 ? -1 : 1, u = sd * (RW - 0.95), v = -(RD - 0.95); if (near) { box(B.trim, u, v, 0.66, 0.66, y, y + 0.16, TR); box(B.wood, u, v, 0.56, 0.56, y + 0.16, y + 0.24, wd); } else box(B.plain, u, v, 0.62, 0.62, y, y + 0.2, mul([0.2, 0.09, 0.04], wd[0]));
        const kind = r2(), a = Math.min(RW - 0.35, 1.75), d = Math.min(RD - 0.35, 1.35), su = -sd * Math.max(0, RW - a - 0.25), sv = Math.max(0, RD - d - 0.3) * (r2() < 0.6 ? 1 : 0.2);
        if (kind < 0.36 && a > 1 && d > 0.9) {   // סככה: ארבעה עמודים, קורות, ומחצלת של קנים שקועה מעט באמצעה
          const yt = y + 2.75 + r2() * 0.25; if (near) for (const i of [-1, 1]) { for (const k of [-1, 1]) box(B.wood, su + i * (a - 0.08), sv + k * (d - 0.08), 0.06, 0.06, y, yt, mul(wd, 0.9)); box(B.wood, su, sv + i * (d - 0.08), a, 0.05, yt - 0.02, yt + 0.08, mul(wd, 0.85)); }
          const m = near ? 5 : 1; for (let i = 0; i < m; i++) { const u0 = su - a - 0.1 + (2 * a + 0.2) * i / m, u1 = su - a - 0.1 + (2 * a + 0.2) * (i + 1) / m, dy = (t) => yt + 0.1 - (near ? 0.12 * Math.sin(Math.PI * t) : 0), ya = dy(i / m), yb = dy((i + 1) / m), T7 = (uu, vv, yy) => [H.x + uu * c + vv * n, yy, H.z - uu * n + vv * c], v0 = sv - d - 0.1, v1 = sv + d + 0.1, k = 0.85 + 0.3 * r2();
            quad(B.plain, [T7(u0, v1, ya), T7(u1, v1, yb), T7(u1, v0, yb), T7(u0, v0, ya)], [0, 1, 0], null, mul(STRAW, k)); if (near) quad(B.plain, [T7(u0, v0, ya - 0.03), T7(u1, v0, yb - 0.03), T7(u1, v1, yb - 0.03), T7(u0, v1, ya - 0.03)], [0, -1, 0], null, mul(STRAW, k * 0.45)); }
          box(B.plain, su, sv, Math.min(0.95, a - 0.2), Math.min(0.55, d - 0.2), y, y + 0.05, LIN2[1 + Math.floor(r2() * 4)]);
        } else if (kind < 0.58 && a > 1) {   // חבל כביסה: שני עמודים, חבל ובגדים
          const y2 = y + 2.35, cl = near ? 4 : 3; if (near) { for (const i of [-1, 1]) box(B.wood, su + i * a, sv, 0.05, 0.05, y, y2 + 0.12, mul(wd, 0.9)); box(B.plain, su, sv, a, 0.012, y2, y2 + 0.035, [0.3, 0.24, 0.15]); }
          for (let i = 0; i < cl; i++) { const w = 0.26 + r2() * 0.18, h = 0.9 + r2() * 0.65, uc = su - a + (i + 0.6) * 2 * a / (cl + 0.2), col = LIN2[Math.floor(r2() * 5)]; box(B.plain, uc, sv, w, 0.02, y2 - h, y2 + 0.02, col); }
        } else if (kind < 0.78) {   // אלומות פשתן, שטוחות לייבוש
          const m = near ? 5 : 1; for (let i = 0; i < m; i++) box(B.plain, su, sv + (m > 1 ? (i - 2) * 0.36 : 0), Math.min(0.85, a), m > 1 ? 0.15 : 0.9, y, y + 0.13 + r2() * 0.08, mul([0.36, 0.33, 0.14], 0.8 + r2() * 0.4), m > 1 ? (r2() - 0.5) * 0.25 : 0);
        } else { const w = Math.min(1.05, a), h = Math.min(0.62, d), col = LIN2[1 + Math.floor(r2() * 4)]; box(B.plain, su, sv, w, h, y, y + 0.03, STRAW); if (near) for (const k of [-0.55, 0, 0.55]) box(B.plain, su + k * w, sv, 0.07, h, y, y + 0.036, col); }   // מחצלת
      }
    }
    if (!near) {   // ---- מרחוק: הפתח והחלונות - כתמים על הכותל
      if (door) { const [s0, s1, y0, y1] = holes[0][0]; face(B.stone, BX, 0, s0 - 0.02, s1 + 0.02, y0, y1, -0.04, mul(TR, 1.05), C.KT); face(B.plain, BX, 0, s0 + 0.22, s1 - 0.22, y0, y1 - 0.34, -0.08, mul([0.2, 0.085, 0.036], wd[0])); }
      for (const [f, r] of win) face(B.plain, BX, f, r[0], r[1], r[2], r[3], -0.05, mul(DARK, 1.6));
      return;
    }
    // ---- הפתח: מסגרת, דלת, מזוזה ומעלה
    if (door) {
      const h = holes[0][0], [s0, s1, y0, y1] = h, jw = C.JW, lt = C.LT, e0 = C.E0, e1 = C.E1, si = [s0 + jw, s1 - jw, y0, y1 - lt], T2 = B.trim;
      for (const s of [-1, 1, 0]) reveal(B.stone, BX, 0, h, 0, e0, s, tone, C.K, 0.86);
      const yj = y0 + (y1 - lt - y0) / 3, yk = y0 + (y1 - lt - y0) * 2 / 3;   // אבני המזוזות: שלוש בכל צד
      for (const [a, b] of [[s0, s0 + jw], [s1 - jw, s1]]) [[y0, yj, 0.96], [yj, yk, 1.05], [yk, y1 - lt, 1]].forEach(([p, r, k]) => { face(T2, BX, 0, a, b, p + 0.012, r - 0.012, e0, mul(TR, k), C.KT); });
      for (const [a, b] of [[s0, s0 + jw], [s1 - jw, s1]]) face(B.plain, BX, 0, a, b, y0, y1 - lt + 0.012, e0 + 0.015, mul(DARK, 3)); face(T2, BX, 0, s0, s1, y1 - lt + 0.012, y1, e0, mul(TR, 1.04), C.KT);
      for (const s of [-1, 1, 0]) reveal(T2, BX, 0, si, e0, e1, s, TR, C.KT, 0.74);
      for (const s of [-1, 1, 0]) reveal(B.stone, BX, 0, si, e1, TW, s, tone, C.K, 0.66);   // (הכנף עצמה - tm_cityLeaf, רשת אחת לכל הגוש)
      reveal(T2, BX, 0, si, 0, TW + 0.02, 2, mul(TR, 0.95), C.KT);
      { const my = y0 + (y1 - lt - y0) * 2 / 3, mh = 0.34, m0 = e0 + 0.03, m1 = e0 + 0.12, sx = si[1] - 0.05, MZ = [0.15, 0.07, 0.032];   // המזוזה: בימין הנכנס
        quad(B.plain, [P(BX, 0, sx, my, m1), P(BX, 0, sx, my, m0), P(BX, 0, sx, my + mh, m0), P(BX, 0, sx, my + mh, m1)], [-N(1)[0], 0, -N(1)[2]], null, MZ); face(B.plain, BX, 0, sx, si[1], my, my + mh, m0, mul(MZ, 1.25)); }
      for (const [y, v0, v1, yg] of tm_citySteps(H)) {   // המעלות: כל אחת גוש אבן שלם, מן הקרקע
        const a = s0 - 0.3, b = s1 + 0.3, F = { u: 0, v: (v0 + v1) / 2, hw: 0, hd: (v1 - v0) / 2 }, dp = v1 - v0;
        quad(T2, [P(F, 0, a, yg, 0), P(F, 0, b, yg, 0), P(F, 0, b, y, 0), P(F, 0, a, y, 0)], N(0), [[a, yg], [b, yg], [b, y], [a, y]], TR, [0.66, 0.66, 0.96, 0.96]); quad(T2, [P(F, 0, a, y, 0), P(F, 0, b, y, 0), P(F, 0, b, y, dp), P(F, 0, a, y, dp)], [0, 1, 0], [[a, 0], [b, 0], [b, dp], [a, dp]], mul(TR, 1.05));
        quad(T2, [P(F, 0, b, yg, 0), P(F, 0, b, yg, dp), P(F, 0, b, y, dp), P(F, 0, b, y, 0)], N(1), [[0, yg], [dp, yg], [dp, y], [0, y]], TR, [0.66, 0.66, 0.96, 0.96]); quad(T2, [P(F, 0, a, yg, dp), P(F, 0, a, yg, 0), P(F, 0, a, y, 0), P(F, 0, a, y, dp)], N(3), [[0, yg], [dp, yg], [dp, y], [0, y]], TR, [0.66, 0.66, 0.96, 0.96]); }
    }
    // ---- החלונות: עומק, חושך, וסורג של עץ
    for (const [f, r] of win) {
      const inR = DR && r[3] < yC, ed = inR ? TW : 0.34;   // חלון של החדר פתוח אל תוכו; של הקומה העליונה - חשוך
      for (const s of [-1, 1, 0, 2]) reveal(B.stone, BX, f, r, 0, ed, s, tone, C.K);
      if (!inR) face(B.plain, BX, f, r[0], r[1], r[2], r[3], ed, DARK); const w = r[1] - r[0], h = r[3] - r[2], t = 0.03;
      // הסורג נראה גם מבפנים
      const back = (s0, s1, a, b, e, col) => { const nf = N(f); quad(B.wood, [P(BX, f, s1, a, e), P(BX, f, s0, a, e), P(BX, f, s0, b, e), P(BX, f, s1, b, e)], [-nf[0], 0, -nf[2]], [[a, s1], [a, s0], [b, s0], [b, s1]], col); };
      if (inR) { for (const u of [0.31, 0.69]) back(r[0] + w * u - t, r[0] + w * u + t, r[2], r[3], 0.17, mul(wd, 0.6)); for (const u of [0.33, 0.67]) back(r[0], r[1], r[2] + h * u - t, r[2] + h * u + t, 0.19, mul(wd, 0.55)); }
      for (const u of [0.31, 0.69]) face(B.wood, BX, f, r[0] + w * u - t, r[0] + w * u + t, r[2], r[3], 0.13, wd, 1, null, true);
      for (const u of [0.33, 0.67]) face(B.wood, BX, f, r[0], r[1], r[2] + h * u - t, r[2] + h * u + t, 0.11, mul(wd, 0.92), 1);
      face(B.trim, BX, f, r[0] - 0.16, r[1] + 0.16, r[3], r[3] + 0.24, -0.006, mul(TR, 1.03), C.KT);   // משקוף
    }
    const lathe = (X, s, e, y, k, col, prof) => { const m = 16, dn = N(0), rt = N(1), sl = prof.slice(1).map((q, i) => { const dy = q[1] - prof[i][1], dr = q[0] - prof[i][0], l = Math.hypot(dy, dr) || 1; return [dy / l, -dr / l]; }), nn = prof.map((_, i) => { const a = sl[Math.max(0, i - 1)], b = sl[Math.min(sl.length - 1, i)], x = a[0] + b[0], z = a[1] + b[1], l = Math.hypot(x, z) || 1; return [x / l, z / l]; });   // (חלק ועגול: נורמל לכל נקודה)
      for (let i = 0; i < prof.length - 1; i++) for (let j = 0; j < m; j++) { const a = j / m * Math.PI * 2, b = (j + 1) / m * Math.PI * 2, pt = (t, p) => P(X, 0, s + Math.sin(t) * p[0] * k, y + p[1] * k, e - Math.cos(t) * p[0] * k), i0 = B.plain.nor.length; quad(B.plain, [pt(a, prof[i]), pt(b, prof[i]), pt(b, prof[i + 1]), pt(a, prof[i + 1])], [0, 1, 0], null, col, [0.86, 0.86, 1, 1]); [[a, i], [b, i], [b, i + 1], [a, i + 1]].forEach(([t, q], w) => { const o = i0 + w * 3, r = nn[q][0]; B.plain.nor[o] = (dn[0] * Math.cos(t) + rt[0] * Math.sin(t)) * r; B.plain.nor[o + 1] = nn[q][1]; B.plain.nor[o + 2] = (dn[2] * Math.cos(t) + rt[2] * Math.sin(t)) * r; }); } };
    const JAR = [[0.12, 0], [0.2, 0.1], [0.3, 0.36], [0.31, 0.56], [0.24, 0.78], [0.11, 0.92], [0.13, 1.04], [0.09, 1.05]], CLAY = [0.39, 0.13, 0.055];
    // ---- פנים הבית: קירות מטויחים (הפוכים - פונים אל החדר), רצפה, תקרה וקורות; מיטה, שולחן, נר וכדים - ככל שהחדר מכיל (tm_cityRoom)
    if (DR) {
      const PL = mul([0.5, 0.41, 0.29], 0.78 + 0.3 * ((H.seed % 7) / 7)), RM = { u: 0, v: 0, hw: hw - TW, hd: hd - TW };
      for (let f = 0; f < 4; f++) {
        const L = f % 2 ? RM.hd : RM.hw, hl = holes[f].filter((q) => q[2] < yC - 0.05).map((q, i) => (f === 0 && i === 0 ? [DR.a, DR.b, DR.y0, DR.y1] : q)), ys = [H.y, H.y + 1.2, yC]; for (const q of hl) ys.push(q[2], Math.min(q[3], yC)); ys.sort((a, b) => a - b);
        const sh = (y) => (y <= H.y + 0.01 ? 0.5 : y >= yC - 0.01 ? 0.52 : 0.8), nf = N(f), put = (s0, s1, a, b) => { if (s1 - s0 > 0.004) quad(B.plain, [P(RM, f, s1, a, 0), P(RM, f, s0, a, 0), P(RM, f, s0, b, 0), P(RM, f, s1, b, 0)], [-nf[0], 0, -nf[2]], null, PL, [sh(a), sh(a), sh(b), sh(b)]); };
        for (let i = 0; i < ys.length - 1; i++) { const a = ys[i], b = ys[i + 1]; if (b - a < 0.004) continue; const m = (a + b) / 2, cut = hl.filter((q) => q[2] < m && q[3] > m).sort((p, q) => p[0] - q[0]); let s = -L; for (const q of cut) { put(s, q[0], a, b); s = q[1]; } put(s, L, a, b); }
      }
      up(B.trim, RM, -RM.hw, RM.hw, -RM.hd, RM.hd, H.y + 0.012, [0.52, 0.46, 0.36], C.KT * 0.8, [0.75, 1, 1, 0.75]);
      quad(B.plain, [P(RM, 0, -RM.hw, yC, 2 * RM.hd), P(RM, 0, RM.hw, yC, 2 * RM.hd), P(RM, 0, RM.hw, yC, 0), P(RM, 0, -RM.hw, yC, 0)], [0, -1, 0], null, [0.12, 0.085, 0.05]);
      const bm = Math.max(2, Math.round(RM.hw * 2 / 1.15)), BM = mul(wd, 0.5); for (let i = 0; i < bm; i++) { const s = -RM.hw + (i + 0.5) * 2 * RM.hw / bm, t = 0.1, y = yC - 0.22, D2 = 2 * RM.hd;
        quad(B.wood, [P(RM, 0, s - t, y, D2), P(RM, 0, s + t, y, D2), P(RM, 0, s + t, y, 0), P(RM, 0, s - t, y, 0)], [0, -1, 0], [[D2, 0], [D2, 0.2], [0, 0.2], [0, 0]], BM);
        quad(B.wood, [P(RM, 0, s - t, y, 0), P(RM, 0, s - t, y, D2), P(RM, 0, s - t, yC, D2), P(RM, 0, s - t, yC, 0)].reverse(), N(3), [[0, 0.2], [D2, 0.2], [D2, 0], [0, 0]], BM); quad(B.wood, [P(RM, 0, s + t, y, 0), P(RM, 0, s + t, y, D2), P(RM, 0, s + t, yC, D2), P(RM, 0, s + t, yC, 0)], N(1), [[0, 0], [D2, 0], [D2, 0.2], [0, 0.2]], BM); }
      // תיבה בחדר: מרכז (u, v), חצאי מידות, מן הגובה y0 עד y1
      const bx = (b, u, v, a, d, y0, y1, col, grain) => { const X = { u, v, hw: a, hd: d }; for (let f = 0; f < 4; f++) face(b, X, f, -(f % 2 ? d : a), f % 2 ? d : a, y0, y1, 0, col, 1, [0.72, 0.72, 0.95, 0.95], grain); up(b, X, -a, a, -d, d, y1, col, 1); };
      const WD = mul(wd, 0.62), LIN = [0.6, 0.52, 0.38], BLK = [[0.07, 0.1, 0.2], [0.26, 0.05, 0.03], [0.1, 0.13, 0.06], [0.3, 0.2, 0.08]][H.seed % 4];
      for (const q of tm_cityRoom(H)) {
        const [kind, u, v, a, d] = q;
        if (kind === "bed") { const al = a > d;   // המיטה: לוחות, מצע, שמיכה וכר
          bx(B.wood, u, v, a, d, H.y + 0.42, H.y + 0.62, WD); for (const i of [-1, 1]) for (const k of [-1, 1]) bx(B.wood, u + i * (a - 0.08), v + k * (d - 0.08), 0.08, 0.08, H.y, H.y + ((al ? i : k) < 0 ? 1.15 : 0.8), WD, true);
          bx(B.plain, u, v, a - 0.05, d - 0.05, H.y + 0.62, H.y + 0.8, LIN); if (al) { bx(B.plain, u + a * 0.18, v, a * 0.78, d - 0.01, H.y + 0.8, H.y + 0.88, BLK); bx(B.plain, u - a * 0.8, v, a * 0.15, d * 0.7, H.y + 0.8, H.y + 0.98, mul(LIN, 1.15)); } else { bx(B.plain, u, v + d * 0.18, a - 0.01, d * 0.78, H.y + 0.8, H.y + 0.88, BLK); bx(B.plain, u, v - d * 0.8, a * 0.7, d * 0.15, H.y + 0.8, H.y + 0.98, mul(LIN, 1.15)); } }
        else if (kind === "table") { bx(B.wood, u, v, a, d, H.y + 1.32, H.y + 1.44, mul(WD, 1.15)); for (const i of [-1, 1]) for (const k of [-1, 1]) bx(B.wood, u + i * (a - 0.09), v + k * (d - 0.09), 0.06, 0.06, H.y, H.y + 1.32, WD, true);
          bx(B.plain, u + a * 0.3, v, 0.13, 0.09, H.y + 1.44, H.y + 1.52, [0.3, 0.11, 0.05]); bx(B.plain, u + a * 0.3 + 0.12, v, 0.018, 0.018, H.y + 1.5, H.y + 1.6, [2.6, 1.5, 0.5]); bx(B.plain, u - a * 0.4, v, 0.16, 0.16, H.y + 1.44, H.y + 1.5, [0.34, 0.14, 0.07]); }
        else if (kind === "post") { bx(B.wood, u, v, a, d, H.y, yC - 0.2, WD, true); bx(B.wood, u, v, a + 0.12, d + 0.12, yC - 0.46, yC - 0.2, mul(WD, 1.1)); bx(B.trim, u, v, a + 0.12, d + 0.12, H.y, H.y + 0.22, mul(tone, 0.8)); }   // עמוד של ארז, אדן וכותרת
        else if (kind === "rug") { bx(B.plain, u, v, a, d, H.y + 0.013, H.y + 0.03, BLK); bx(B.plain, u, v, a - 0.22, d - 0.22, H.y + 0.03, H.y + 0.034, mul(BLK, 1.7)); }
        else if (kind === "chest") { bx(B.wood, u, v, a, d, H.y + 0.06, H.y + 0.85, WD); bx(B.wood, u, v, a + 0.04, d + 0.04, H.y + 0.85, H.y + 0.95, mul(WD, 1.2)); }
        else lathe({ u, v, hw: 0, hd: 0 }, 0, 0, H.y, kind === "jar" ? 0.95 : 0.66, mul(CLAY, 0.7), JAR);
      }
    }
    // ---- כלים: כד ליד הפתח, ומעגילה וכד על הגג
    if (door && rr() < 0.3 && !(H.step > 0.34)) { const s = door.s + (rr() < 0.5 ? -1 : 1) * (door.w / 2 + 0.5); const pj = P(BX, 0, s, 0, -0.42), gj = H.ground ? H.ground(pj[0], pj[2]) : H.y; if (Math.abs(s) < hw - 0.3 && Math.abs(gj - H.y) < 1.2) lathe(BX, s, -0.42, gj - 0.02, 0.72 + rr() * 0.3, mul(CLAY, 0.85 + rr() * 0.4), JAR); }
    if (rr() < 0.55) lathe(IN, (rr() < 0.5 ? -1 : 1) * (IN.hw - 0.42), 0.42, yR, 0.7, mul(CLAY, 0.8 + rr() * 0.4), JAR);
    if (rr() < 0.35 && IN.hd > 1.3) { const s = (rr() - 0.5) * IN.hw, e = 0.5, m = 8, R = 0.17, l = 0.6, y = yR + R; for (let j = 0; j < m; j++) { const a = j / m * Math.PI * 2, b = (j + 1) / m * Math.PI * 2, pt = (t, x) => P(IN, 0, s + x, y + Math.cos(t) * R, e - Math.sin(t) * R), t = (a + b) / 2, dn = N(0); quad(B.trim, [pt(b, -l), pt(b, l), pt(a, l), pt(a, -l)], [dn[0] * Math.sin(t), Math.cos(t), dn[2] * Math.sin(t)], [[0, b], [2 * l, b], [2 * l, a], [0, a]], mul(TR, 0.9)); } }   // המעגילה: גליל אבן שמחליקים בו את הטיט
  }
  // כל הבתים: גושים של size אמות, כל גוש - קרוב ורחוק (LOD). המפורט נבנה כשרואים אותו לראשונה
  function tm_city(parent, M, list, o) {
    o = o || {}; const size = o.size || 58, dist = o.dist || 88, MT = tm_cityMats(M), G = new Group(), cells = new Map(); G.name = o.name || "cityHouses"; let tris = 0;
    for (const h of list) { const k = Math.floor(h.x / size) + "," + Math.floor(h.z / size); (cells.get(k) || cells.set(k, []).get(k)).push(h); }
    if (o.ground) for (const h of list) h.ground = o.ground;
    const build = (hs, near, ox, oz) => { const B = { stone: tm_cityBuf(), trim: tm_cityBuf(), wood: tm_cityBuf(), plain: tm_cityBuf() }; for (const h of hs) { const r0 = near ? [B.stone, B.trim, B.wood, B.plain].map((b) => b.idx.length) : null; tm_cityHouse(B, h, near); if (near) h.rng = { stone: [r0[0], B.stone.idx.length], trim: [r0[1], B.trim.idx.length], wood: [r0[2], B.wood.idx.length], plain: [r0[3], B.plain.idx.length] }; } for (const k in B) { const p = B[k].pos; for (let i = 0; i < p.length; i += 3) { p[i] -= ox; p[i + 2] -= oz; } } return B; };
    const mesh = (k, b) => { const m = new Mesh(tm_cityGeo(b), MT[k]); m.castShadow = k === "stone" || k === "plain"; m.receiveShadow = true; m.userData.noPick = true; m.userData.walkNot = true; m.name = G.name + "-" + k; return m; };
    const chunks = [];
    for (const hs of cells.values()) {
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity; for (const h of hs) { x0 = Math.min(x0, h.x); x1 = Math.max(x1, h.x); z0 = Math.min(z0, h.z); z1 = Math.max(z1, h.z); }
      const ox = (x0 + x1) / 2, oz = (z0 + z1) / 2, oy = hs[0].y, lod = new LOD(), F = new Group(), N1 = new Group(), R = Math.hypot(x1 - x0, z1 - z0) / 2; lod.position.set(ox, 0, oz);
      const lift = (q) => { q.position.y = -oy; return q; }; lod.position.y = oy; const fb = build(hs, false, ox, oz); for (const k in fb) if (fb[k].idx.length) { tris += fb[k].idx.length / 3; F.add(lift(mesh(k, fb[k]))); }
      // עד שהמפורט בנוי - בדרגה הקרובה עומדת הצורה הקלה
      const st = { built: false, hs, G, mesh: {} }, stand = F.children.map((m) => { const q = new Mesh(m.geometry, m.material); q.castShadow = m.castShadow; q.receiveShadow = true; q.userData.noPick = q.userData.walkNot = true; q.name = m.name; q.position.y = -oy; N1.add(q); return q; });
      stand[0].onBeforeRender = () => { if (st.built || st.want) return; st.want = true; st.t = performance.now(); (tm_city.queue = tm_city.queue || []).push(st); };
      st.run = () => { if (st.built) return; st.built = true; const nb = build(hs, true, ox, oz); for (const q of stand) N1.remove(q); for (const k in nb) if (nb[k].idx.length) { st.tris = (st.tris || 0) + nb[k].idx.length / 3; N1.add((st.mesh[k] = lift(mesh(k, nb[k])))); }   // HOUSE_OPEN_800: mesh, rng - איפה כל בית בתוך הגוש
        const ds = hs.filter((h) => h.dr); if (ds.length) { const im = new InstancedMesh(tm_CITY.leaf || (tm_CITY.leaf = tm_cityLeaf()), MT.wood, ds.length), col = new Color(); im.name = G.name + "-leaves"; im.castShadow = false; im.receiveShadow = true; im.userData.noPick = im.userData.walkNot = true; im.frustumCulled = false; im.position.set(-ox, -oy, -oz);
          ds.forEach((h, i) => { h.leaf = { im, i, a: h.open ? 1 : 0 }; const w = tm_CITY.WOOD[(h.seed + 1) % tm_CITY.WOOD.length]; im.setColorAt(i, col.setRGB(w[0], w[1], w[2])); tm_cityLeafAt(h); }); N1.add(im); } };
      lod.addLevel(N1, 0); lod.addLevel(F, dist + R * 0.6, 0.06); G.add(lod); chunks.push(st); for (const h of hs) h.chunk = st;
    }
    parent.add(G); (tm_city.lists = tm_city.lists || []).push({ G, list });   // WALK_LEVEL_801: על איזה גג הוא עומד (90-entry.js)
    const doors = list.filter((h) => tm_cityDoor(h)); (tm_city.doors = tm_city.doors || []).push({ G, doors }); if (o.solid !== false) tm_citySolid(G, list, G.name, o.camera); return { group: G, chunks, tris, doors, all: () => { for (const s of chunks) s.run(); } };
  }
  // הולכים לאורך רחוב: דמויות שלמות (fig-kit), הלוך וחזור, כל אחת בצד שלה; מפנות מקום למי שהולך במצב הליכה. o: { kit, G, pts, y(x, z), n, lanes, robes, R, center }
  function tm_cityWalkers(ctx, o) {
    const FK = o.kit, P = o.pts, SL = [0]; if (!FK) return null; for (let i = 1; i < P.length; i++) SL.push(SL[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const LEN = SL[SL.length - 1], W = [];
    const on = (s) => { let i = 0; while (i < SL.length - 2 && s > SL[i + 1]) i++; const a = P[i], b = P[i + 1], u = (s - SL[i]) / (SL[i + 1] - SL[i] || 1); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]; };
    // (M-087: הכיוון - מאמה וחצי לפניו אל אמה וחצי אחריו, כדי שבפינת הרחוב הוא יפנה בהדרגה; עד כאן זז שם הצידה בבת אחת)
    const at = (s) => { const p = on(s), a = on(Math.max(0, s - 1.5)), b = on(Math.min(LEN, s + 1.5)); return [p[0], p[1], Math.atan2(b[0] - a[0], b[1] - a[1])]; };
    for (let i = 0; i < o.n; i++) { const K = FK.kohen(i + 3, (o.name || "cityWalker") + i, o.robes[i % o.robes.length]); K.G.traverse((m) => { m.userData.walkNot = true; }); W.push({ K, s: LEN * ((i * 0.37 + 0.05) % 1), dir: i % 2 ? 1 : -1, v: 2.4 + (i % 3) * 0.25, ph: i, o: o.lanes[i % o.lanes.length], lane: o.lanes[i % o.lanes.length], yaw: null }); }
    let last = null; const cw = new Vector3(), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), mx = Math.max(...o.lanes);
    ctx.animated.push((ms) => {
      const t = ms / 1000, dt = last == null ? 0 : Math.min(0.1, Math.max(0, t - last)); last = t; let vis = true; for (let q = o.G; q; q = q.parent) if (q.visible === false) { vis = false; break; } const cam = ctx.camera; if (!vis || !cam) return;
      cam.getWorldPosition(cw); const S = ctx.shared, near = Math.hypot(cw.x - o.center[0], cw.z - o.center[1]) < LEN / 2 + 260 && !(o.busy !== false && (S.demoStops || []).some((d) => { try { return !!(d && d.running && d.running()); } catch (_) { return false; } })), fl = S.isFlying && S.isFlying(), wm = S.walkMode && S.walkMode.on && S.walkMode.at ? S.walkMode.at() : null;
      for (const w of W) {
        const show = near && !(fl && !w.K.G.visible); w.K.G.visible = show; if (!show) continue;   // (לא מופיעים באמצע תעופה)
        w.s += w.dir * w.v * dt; if (w.s > LEN - 1) { w.s = LEN - 1; w.dir = -1; w.o = -w.o; } else if (w.s < 1) { w.s = 1; w.dir = 1; w.o = -w.o; }   // (M-087: בסוף הרחוב הוא פונה וחוצה אל הצד השני בהליכה; עד כאן קפץ לשם - שתיים עד ארבע אמות בבת אחת)
        const [x, z, yw] = at(w.s), sd = w.dir, cy = Math.cos(yw) * sd, sy = Math.sin(yw) * sd; let want = w.lane;
        if (wm) { const dx = wm[0] - x, dz = wm[2] - z, al = dx * sy + dz * cy, sde = dx * cy - dz * sy; if (al > -1.5 && al < 6 && Math.abs(sde - w.o) < 1.7) want = sde > mx * 0.5 ? Math.max(-mx, sde - 2.1) : Math.min(mx + 0.4, sde + 2.1); }
        const o0 = w.o; w.o += Math.max(-dt * 2.6, Math.min(dt * 2.6, want - w.o)); const X = x + cy * w.o, Z = z - sy * w.o, goal = (sd > 0 ? yw : yw + Math.PI) + Math.atan2(w.o - o0, Math.max(0.01, w.v * dt)) * (dt > 0 ? 0.7 : 0);
        w.yaw = w.yaw == null ? goal : w.yaw + wrap(goal - w.yaw) * Math.min(1, dt * 5); w.ph += dt * w.v * 2.15; FK.stand(w.K, X, o.y(X, Z) + Math.abs(Math.sin(w.ph)) * 0.03, Z, w.yaw, 0); w.K.G.visible = true; FK.stroll(w.K, w.ph, 1);
      }
    });
    return W;
  }
  const tm_cityM = { m: null };
  // CITY_SWITCH_702: העיר נדלקה סביב מי שהולך: אם הוא עומד עכשיו בתוך כותל של בית (או בתוך בית שאין לו פתח) - המקום הפנוי שלפני הפתח, [x, y, z]; אחרת null
  function tm_cityFree(list, x, z) {
    for (const H of list || []) {
      const c = Math.cos(H.ry), n = Math.sin(H.ry), dx = x - H.x, dz = z - H.z, u = dx * c - dz * n, v = dx * n + dz * c, hw = H.w / 2, hd = H.d / 2; if (Math.abs(u) > hw + 0.34 || Math.abs(v) > hd + 0.34) continue;
      const D = tm_cityDoor(H), t = D ? D.T + 0.34 : 0; if (D && Math.abs(u) < hw - t && Math.abs(v) < hd - t) continue;   // בתוך החדר
      const s = D ? D.s : 0, w = hd + 1.6; return [H.x + s * c + w * n, H.y, H.z - s * n + w * c];
    }
    return null;
  }
  function tm_cityLeafAt(h) {   // מקום הכנף לפי מידת הפתיחה (0 סגורה, 1 פתוחה)
    const L = h.leaf, D = h.dr, T = tm_cityM; if (!L || !D) return; if (!T.m) { T.m = new Matrix4(); T.q = new Quaternion(); T.e = new Euler(); T.p = new Vector3(); T.s = new Vector3(); }
    const c = Math.cos(h.ry), n = Math.sin(h.ry), v = h.d / 2 - tm_CITY.E1, k = L.a * L.a * (3 - 2 * L.a); T.q.setFromEuler(T.e.set(0, h.ry + 1.72 * k, 0));
    L.im.setMatrixAt(L.i, T.m.compose(T.p.set(h.x + D.a * c + v * n, h.y, h.z - D.a * n + v * c), T.q, T.s.set((D.b - D.a) / 1.5, (D.y1 - D.y0) / 3.64 * (L.cut || 1), 1))); L.im.instanceMatrix.needsUpdate = true;
  }
  // הדלתות: נפתחות לפני ההולך (at - מקומו, או null כשאין הליכה) ונסגרות אחריו. מחזיר אמת כשמשהו זז
  function tm_cityDoors(at, dt) {
    let moved = false; for (const S of tm_city.doors || []) { let vis = true; for (let q = S.G; q; q = q.parent) if (q.visible === false) { vis = false; break; } if (!vis) continue;
      for (const h of S.doors) { const L = h.leaf; if (!L) continue; let want = h.open ? 1 : 0; if (at && !want) { const dx = at[0] - h.x, dz = at[2] - h.z; if (dx * dx + dz * dz < 200 && Math.abs(at[1] - h.y) < 4) { const c = Math.cos(h.ry), n = Math.sin(h.ry), u = dx * c - dz * n - h.dr.s, v = dx * n + dz * c - h.d / 2; if (Math.hypot(u, v) < (L.a > 0 ? 5.4 : 4.4) || (Math.abs(dx * c - dz * n) < h.w / 2 && v < 0.2 && v > -h.d)) want = 1; } }
        if (L.a !== want) { L.a = want > L.a ? Math.min(want, L.a + dt * 1.9) : Math.max(want, L.a - dt * 1.3); tm_cityLeafAt(h); moved = true; } } }
    return moved;
  }
  // בכל תמונה: לכל היותר גוש אחד נבנה, ולא יותר מאחד לשמינית שנייה - שלא תהיה קפיצה כשמתקרבים
  function tm_cityFrame(ctx, ms) { const w = ctx.shared && ctx.shared.walkMode, t = ms / 1000, dt = Math.min(0.1, Math.max(0, t - (tm_city.t || t))); tm_city.t = t; const a = tm_cityTick(), b = tm_cityDoors(w && w.on && typeof w.at === "function" ? w.at() : null, dt), d = tm_houseFrame(ctx, w, dt); if ((a || b || d) && ctx.requestRender) ctx.requestRender(); }   // HOUSE_OPEN_800
  function tm_cityTick() { const Q = tm_city.queue; if (!Q || !Q.length) return false; const t = performance.now(); if (Math.abs(t - (tm_city.last || 0)) < 120) return false; const s = Q.shift(); s.run(); tm_city.last = performance.now(); return true; }
  // ===== CITY_KIT_702 END
