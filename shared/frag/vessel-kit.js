  // ===== VESSEL_KIT_702 (shared/frag/vessel-kit.js) - ערכת הכלים, לשני הבתים. יוני, 27.12.2026, 23:45: ״אני רוצה שיכלול תיקון ושיפוור אלמנטים!״
  // עד כאן שולחן היה לוח וארבע קורות, ננס - גליל וקורה, אונקלי - שני מוטות ישרים, וכלי - גליל בעל שנים־עשר צדדים. כאן הצורות עצמן: שפה מעוגלת ומכוירת,
  // רגל חרוטה, וו של ברזל שנכפף וקצהו חד, כלי שיש לו דופן, שפה ופנים. המידות, המקומות ונקודות האחיזה נשארו כמו שהיו - הצורה בלבד, והיא בחירת מודל.
  //   tm_silver(o)                          הכסף: כמתכון של המזרק שאישר (MIZRAK_SILVER_A2) - לא מראה שחורה. עד כאן כלי הכסף והשולחן של כסף נראו שחורים
  //   tm_vgold(src)                         זהב של כלי: זהב הבית (M.gold), בלי מרקם הלוחות
  //   tm_vkLathe(prof, seg, o)              גוף סיבוב: prof - [רדיוס, גובה], למעלה מבחוץ ולמטה מבפנים. זוויות חדות נשארות חדות
  //   tm_vkBox(w, d, r, prof, o)            גוף מלבני בעל פינות מעוגלות: prof - [כמה פנימה, גובה]. o.grain - הסיבים (או הגידים) לאורך הגובה; o.top, o.bot - מכסה
  //   tm_vkTube(pts, R, o)                  מוט כפוף בעובי משתנה: R - מספר, או R(u)
  //   tm_vkTop / tm_vkLeg / tm_vkPost / tm_vkStone / tm_vkHook   לוח של שולחן, רגל, קורת ארז, עמוד ננס, אונקלי
  //   tm_vkPan(...) / tm_vkCoals(...)       מחתה וגחלים.  tm_vkBlade(...) - להב של סכין.  tm_vkBasket(prof, o) / tm_wickerMat(c) - סל קלוע
  function tm_silver(o) {
    o = o || {};
    const m = new MeshStandardMaterial({ color: 0xe6eaef, metalness: 0.55, roughness: o.rough == null ? 0.25 : o.rough, envMapIntensity: 1.3, emissive: 0x59606a, emissiveIntensity: o.glow == null ? 0.38 : o.glow, side: o.side || 0 });
    m.userData.silver = true; m.userData.tmNat = [0, 0, 0.018, 0]; return m;
  }
  function tm_vgold(src, o) {
    const m = new MeshStandardMaterial({ color: 0xf0c04e, metalness: 0.62, roughness: 0.27, envMapIntensity: 1.35, emissive: 0x5a400f, emissiveIntensity: 0.5 });
    if (src && src.envMap) m.envMap = src.envMap;
    if (o && o.side) m.side = o.side; m.userData.tmNat = [0, 0, 0.02, 0]; return m;   // METAL_WAVE_702
  }
  // הבסיס: טבעות של נקודות [x, z, nx, nz] לאורך חתך; ring(h) - הטבעת במידה h, out(h) - כמה היא יוצאת החוצה
  function tm_vkLoft(ring, out, prof, o) {
    o = o || {};
    const n = prof.length, seg = [], cr = Math.cos((o.crease == null ? 38 : o.crease) * Math.PI / 180), pos = [], nor = [], uv = [], idx = [];
    for (let i = 0; i < n - 1; i++) { const dx = out(prof[i + 1][0]) - out(prof[i][0]), dy = prof[i + 1][1] - prof[i][1], l = Math.hypot(dx, dy) || 1e-9; seg.push([dy / l, -dx / l, l]); }
    const R = prof.map((p) => ring(p[0])), N = R[0].length, per = [0]; let best = 0;
    for (let j = 1; j < R.length; j++) if (out(prof[j][0]) > out(prof[best][0])) best = j;
    for (let k = 1; k <= N; k++) { const a = R[best][k - 1], b = R[best][k % N]; per.push(per[k - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
    const put = (j, nn, v) => { const s = pos.length / 3; for (let k = 0; k <= N; k++) { const p = R[j][k % N]; pos.push(p[0], prof[j][1], p[1]); nor.push(p[2] * nn[0], nn[1], p[3] * nn[0]); if (o.grain) uv.push(v, per[k]); else uv.push(per[k], v); } return s; };
    const at = (i, j) => {   // הנורמל של קטע i בקצהו j: ממוצע עם השכן, אם הזווית ביניהם קטנה
      const a = seg[i], b = seg[j === i ? i - 1 : i + 1]; if (!b || a[0] * b[0] + a[1] * b[1] < cr) return a;
      const x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y) || 1; return [x / l, y / l];
    };
    let v = 0;
    for (let i = 0; i < n - 1; i++) {
      const s0 = put(i, at(i, i), v), s1 = put(i + 1, at(i, i + 1), v + seg[i][2]); v += seg[i][2];
      for (let k = 0; k < N; k++) idx.push(s0 + k, s1 + k, s0 + k + 1, s0 + k + 1, s1 + k, s1 + k + 1);
    }
    const cap = (j, up) => { const s = pos.length / 3; let cx = 0, cz = 0; for (const p of R[j]) { cx += p[0] / N; cz += p[1] / N; }
      const add = (x, z) => { pos.push(x, prof[j][1], z); nor.push(0, up, 0); if (o.capTurn) uv.push(z, x); else uv.push(x, z); };
      add(cx, cz); for (let k = 0; k <= N; k++) add(R[j][k % N][0], R[j][k % N][1]);
      for (let k = 0; k < N; k++) if (up > 0) idx.push(s, s + k + 2, s + k + 1); else idx.push(s, s + k + 1, s + k + 2); };
    if (o.top) cap(n - 1, 1); if (o.bot) cap(0, -1);
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
  }
  function tm_vkLathe(prof, seg, o) {
    const N = seg || 36, U = []; for (let k = 0; k < N; k++) { const a = k / N * Math.PI * 2; U.push([Math.cos(a), Math.sin(a)]); }
    return tm_vkLoft((r) => U.map((c) => [c[0] * r, c[1] * r, c[0], c[1]]), (r) => r, prof, o);
  }
  // SPIN_702: כלי עגול שקו הכרס, הצוואר והשפה שלו מעוגל ברצף (עד כאן - שמונה או תשע שבירות, ועשרים צלעות סביב שנראו מקרוב)
  // tm_vkCurve - אותו קו מעוגל, כרשימת [רדיוס, גובה] (לכלי שנבנה ב־lathe של המודל)
  function tm_vkCurve(prof, n) { return new CatmullRomCurve3(prof.map((p) => new Vector3(p[0], p[1], 0)), false, "centripetal").getPoints((n || 4) * (prof.length - 1)).map((v) => [Math.max(0, v.x), v.y]); }
  function tm_vkSpin(prof, seg, n) { return new LatheGeometry(tm_vkCurve(prof, n).map((q) => new Vector2(q[0], q[1])), seg || 40); }
  // אחרי עיוות של גוף עגול: נורמלים מחושבים מחדש, בלי קו במקום שבו הגוף נסגר על עצמו
  function tm_spinNormals(g) {
    g.computeVertexNormals(); const S = g.parameters && g.parameters.segments, n = g.parameters && g.parameters.points.length, N = g.attributes.normal; if (!S) return g;
    for (let j = 0; j < n; j++) { const a = j, b = S * n + j, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); } return g;
  }
  // שופר של תרומה (שקלים ו, ה: ״תבות צרות מלמעלה ורחבות מלמטה עקמות כעין שופר״ - הברטנורא): הצדודית והמידות כמו שהיו, מעוגלת, עם שפת בסיס, חגורה בכתף וטבעת בראש
  function tm_shofarBodyG() {
    const b = tm_vkSpin([[0.001, 0], [0.5, 0], [0.545, 0.015], [0.56, 0.06], [0.545, 0.1], [0.53, 0.14], [0.52, 0.45], [0.44, 0.85], [0.33, 1.15], [0.24, 1.32], [0.2, 1.4], [0.001, 1.4]], 44, 3), ring = (r, y, t) => new TorusGeometry(r, t, 8, 44).rotateX(Math.PI / 2).translate(0, y, 0);
    return tm_mgI([b, ring(0.521, 0.42, 0.012), ring(0.521, 0.47, 0.012), ring(0.336, 1.14, 0.013), ring(0.19, 1.4, 0.02)]);
  }
  // FLASK_702: ״צלוחית של זהב״ של ניסוך המים (סוכה ד, ט) - הצורה כמו בחלמיש (כד זהב, ידית ופה), והמידות כמו שהיו: רגל, כרס עם חגורה, צוואר עם טבעת, שפה משוכה לפה, וידית שיוצאת מן השפה ויורדת אל הכרס
  function tm_goldFlaskG() {
    const b = tm_vkSpin([[0.001, 0.0], [0.05, 0.0], [0.066, 0.006], [0.062, 0.018], [0.048, 0.027], [0.062, 0.042], [0.098, 0.075], [0.118, 0.12], [0.108, 0.165], [0.078, 0.205], [0.05, 0.232], [0.043, 0.25], [0.044, 0.268], [0.054, 0.286], [0.064, 0.3], [0.058, 0.301], [0.047, 0.288], [0.037, 0.262], [0.03, 0.23], [0.001, 0.22]], 44, 3);
    const P = b.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i), k = Math.max(0, Math.min(1, (y - 0.255) / 0.045)); if (k <= 0) continue; const x = P.getX(i), z = P.getZ(i), r = Math.hypot(x, z), u = Math.max(0, x / (r || 1)), q = Math.pow(u, 7) * k * k; P.setXYZ(i, x + q * 0.052, y + q * 0.012, z * (1 - 0.35 * q)); }
    tm_spinNormals(b);
    const ring = (r, y, t) => new TorusGeometry(r, t, 8, 44).rotateX(Math.PI / 2).translate(0, y, 0), h = tm_vkTube([[-0.05, 0.288, 0], [-0.085, 0.302, 0], [-0.135, 0.268, 0], [-0.152, 0.21, 0], [-0.142, 0.155, 0], [-0.112, 0.118, 0]], (s) => 0.0115 - 0.003 * Math.sin(Math.PI * (s || 0)), { rad: 9, seg: 26 });
    return tm_mgI([b, ring(0.1185, 0.12, 0.0035), ring(0.1165, 0.133, 0.0022), ring(0.1165, 0.107, 0.0022), ring(0.0455, 0.243, 0.0045), h, new SphereGeometry(0.0155, 12, 9).scale(0.75, 1.15, 1).translate(-0.112, 0.116, 0), new SphereGeometry(0.011, 10, 8).translate(-0.088, 0.306, 0)]);
  }
  function tm_vkBox(w, d, r, prof, o) {
    const K = (o && o.k) || 3;
    return tm_vkLoft((h) => {
      const hw = Math.max(1e-3, w / 2 - h), hd = Math.max(1e-3, d / 2 - h), q = Math.min(Math.max(r - Math.max(0, h), 0.25 * r), hw, hd), P = [];
      for (const [cx, cz, a0] of [[hw - q, hd - q, 0], [-(hw - q), hd - q, 90], [-(hw - q), -(hd - q), 180], [hw - q, -(hd - q), 270]]) for (let i = 0; i <= K; i++) { const a = (a0 + i / K * 90) * Math.PI / 180; P.push([cx + Math.cos(a) * q, cz + Math.sin(a) * q, Math.cos(a), Math.sin(a)]); }
      return P;
    }, (h) => -h, prof, Object.assign({ capTurn: !!(o && o.grain) && d > w }, o));
  }
  function tm_vkTube(pts, R, o) {
    o = o || {};
    const C = new CatmullRomCurve3(pts.map((p) => new Vector3(p[0], p[1], p[2])), false, "centripetal"), S = o.seg || 18, M = o.rad || 8, pos = [], nor = [], uv = [], idx = [];
    const t0 = new Vector3(), t1 = new Vector3(), nn = new Vector3(), bb = new Vector3(), p = new Vector3(), ax = new Vector3(), q = new Quaternion(), len = C.getLength(), f = typeof R === "function" ? R : () => R;
    C.getTangentAt(0, t0); nn.set(Math.abs(t0.y) > 0.9 ? 1 : 0, Math.abs(t0.y) > 0.9 ? 0 : 1, 0); nn.addScaledVector(t0, -nn.dot(t0)).normalize();
    for (let i = 0; i <= S; i++) {
      const u = i / S; C.getPointAt(u, p); C.getTangentAt(u, t1); ax.crossVectors(t0, t1); const l = ax.length(); if (l > 1e-6) { q.setFromAxisAngle(ax.divideScalar(l), Math.asin(Math.min(1, l))); nn.applyQuaternion(q); } nn.addScaledVector(t1, -nn.dot(t1)).normalize(); bb.crossVectors(t1, nn); t0.copy(t1);
      const r = f(u); for (let k = 0; k <= M; k++) { const a = k / M * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), x = nn.x * c + bb.x * s, y = nn.y * c + bb.y * s, z = nn.z * c + bb.z * s; pos.push(p.x + x * r, p.y + y * r, p.z + z * r); nor.push(x, y, z); uv.push(u * len, k / M * 0.3); }
    }
    for (let i = 0; i < S; i++) for (let k = 0; k < M; k++) { const a = i * (M + 1) + k, b = a + M + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    for (const [i, sg] of [[0, -1], [S, 1]]) { const s = pos.length / 3; C.getPointAt(i / S, p); C.getTangentAt(i / S, t1); t1.multiplyScalar(sg); pos.push(p.x, p.y, p.z); nor.push(t1.x, t1.y, t1.z); uv.push(0, 0);   // הקצוות סגורים
      for (let k = 0; k <= M; k++) { const j = (i * (M + 1) + k) * 3; pos.push(pos[j], pos[j + 1], pos[j + 2]); nor.push(t1.x, t1.y, t1.z); uv.push(0, 0); }
      for (let k = 0; k < M; k++) if (sg > 0) idx.push(s, s + k + 1, s + k + 2); else idx.push(s, s + k + 2, s + k + 1); }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
  }
  // לוח של שולחן, t עוביו: שפה מעוגלת, ותחתיה כיור צר. תחתיתו ב־0
  function tm_vkTop(w, t, d, o) { const c = Math.min(0.09, w * 0.07, d * 0.07); return tm_vkBox(w, d, 0.05, [[c, 0], [c * 0.62, t * 0.2], [c * 0.62, t * 0.3], [c * 0.15, t * 0.44], [0, t * 0.5], [0, t * 0.84], [c * 0.14, t * 0.95], [c * 0.42, t]], Object.assign({ top: true, bot: true, k: 3 }, o)); }
  // רגל חרוטה, מתחתית 0 עד h; r - חצי עובייה הגדול
  function tm_vkLeg(h, r, seg) { return tm_vkLathe([[0.86, 0], [1, 0.02], [1, 0.07], [0.78, 0.1], [0.62, 0.15], [0.6, 0.2], [0.82, 0.38], [0.88, 0.5], [0.8, 0.66], [0.6, 0.8], [0.62, 0.84], [0.86, 0.87], [1, 0.91], [1, 1]].map((p) => [p[0] * r, p[1] * h]), seg || 14, { bot: true }); }
  // קורה מרובעת של ארז: פינותיה קטומות, וסיביה לאורכה
  function tm_vkPost(w, h, c) { c = c || 0.045; return tm_vkBox(w, w, c, [[c * 0.7, 0], [0, c * 0.7], [0, h - c * 1.4], [c * 0.35, h - c * 0.45], [c * 1.5, h]], { grain: true, top: true, bot: true, k: 2 }); }
  // עמוד ננס של אבן: בסיס, גוף שמתמעט מעט, וטבעת בראשו. r0 - למטה, r1 - למעלה
  function tm_vkStone(r0, r1, h, seg) {
    const b = r0 * 1.06, y = (q) => q * h; return tm_vkLathe([[b, 0], [b, y(0.09)], [b * 0.97, y(0.105)], [b * 0.985, y(0.13)], [b * 0.97, y(0.155)], [r0 * 0.95, y(0.18)], [r0 * 0.93, y(0.22)], [r1 * 0.95, y(0.84)], [r1 * 0.97, y(0.87)], [r1 * 1.04, y(0.89)], [r1 * 1.05, y(0.93)], [r1 * 1.0, y(0.95)], [r1 * 1.03, y(0.97)], [r1 * 1.03, h]], seg || 28, { top: true });
  }
  // אונקלי של ברזל: לוחית מסומרת אל העץ, והוו יוצא ממנה, יורד מעט, ועולה אל קצה חד. יוצא אל +x; הבשר נתלה בתחתית הקשת, ב־x 0.32
  function tm_vkHook(out, tip, r) {
    const a = out, P = [], pl = tm_vkBox(0.24, 0.12, 0.03, [[0, 0], [0, 0.012], [0.008, 0.02]], { top: true, k: 3 }); pl.rotateZ(-Math.PI / 2); P.push(pl);
    for (const y of [-0.085, 0.085]) { const n = tm_vkLathe([[0.021, 0], [0.018, 0.011], [0.009, 0.018], [0.0005, 0.02]], 10); n.rotateZ(-Math.PI / 2); n.translate(0.018, y, 0); P.push(n); }
    P.push(tm_vkTube([[0.004, 0.01, 0], [a * 0.35, 0.008, 0], [a * 0.68, -0.035, 0], [a * 0.93, -0.03, 0], [a * 1.06, 0.03, 0], [a * 1.07, tip * 0.6, 0], [a * 1.0, tip, 0]], (u) => (u < 0.7 ? r * (1 - 0.12 * u) : r * 0.916 * (1 - Math.pow((u - 0.7) / 0.3, 1.6) * 0.9)), { seg: 20, rad: 8 }));
    return mergeGeometries(P);
  }
  // מחתה: תיבה פתוחה בעלת פינות מעוגלות ושפה, ובית יד שיוצא ממנה. o.D - עומקה (בלעדיו כרוחבה), o.T - עובי דופנה, o.ring - טבעת בראשה: ״בכל יום לא היה לה ניאשתיק, והיום
  // היה לה ניאשתיק״ (יומא מד:, 107:1130), ״טבעת בראשה שמקשקש ומשמיע קול״ (רש״י, 2157:1718) - רק ליום הכיפורים; בלעדיה - ראש עגול. W - רוחבה, H - גובהה, Z0 - מרכזה; בית היד לאורך z בגובה y, מן zA (הקצה) עד התיבה
  function tm_vkPan(W, H, Z0, y, zA, r, o) {
    o = o || {}; const D = o.D || W, T = o.T || 0.022, tray = tm_vkBox(W + 0.02, D + 0.02, 0.07, [[0.05, 0], [0.018, 0.008], [0.01, 0.03], [0.004, H - 0.022], [-0.012, H - 0.014], [-0.014, H - 0.004], [0.004, H + 0.004], [T + 0.008, H - 0.006], [T + 0.014, 0.04], [T + 0.03, 0.024]], { bot: true, top: true, k: 5 }); tray.translate(0, 0, Z0);
    const z1 = Z0 - D / 2, L = z1 - zA, bar = tm_vkTube([[0, y, zA + 0.02], [0, y, zA + L * 0.45], [0, y, z1 - Math.min(0.08, L * 0.2)], [0, y, z1 + 0.006]], (u) => (u > 0.86 ? r * (1 + (u - 0.86) * 5) : r), { seg: 14, rad: 12 });
    const ring = tm_vkLathe([[0.0005, -1.25], [0.62, -1.08], [1.08, -0.62], [1.25, 0], [1.08, 0.62], [0.96, 0.9], [1.12, 1.02], [1.12, 1.3], [0.9, 1.42]].map((p) => [p[0] * r, p[1] * r]), 20); ring.rotateX(Math.PI / 2); ring.translate(0, y, zA + 0.012);   // הראש העגול
    if (o.ring) { const nq = new TorusGeometry(0.058, 0.011, 10, 28); nq.rotateY(Math.PI / 2); nq.translate(0, y - 0.05, zA - r * 1.25); const eye = new TorusGeometry(0.02, 0.008, 8, 14); eye.translate(0, y - 0.004, zA - r * 1.25); return mergeGeometries([tray, bar, ring, plateOf(), nq, eye]); }
    function plateOf() { const q = tm_vkBox(0.13, H * 0.72, 0.03, [[0, 0], [0, 0.008], [0.01, 0.016]], { top: true, k: 3 }); q.rotateX(-Math.PI / 2); q.translate(0, y - 0.01, z1 - 0.004); return q; }
    return mergeGeometries([tray, bar, ring, plateOf()]);
  }
  // בזך: קערה רחבה ונמוכה. R - חצי רוחב השפה, r - של התחתית, h - גובהה
  function tm_vkDish(R, r, h) { return tm_vkLathe([[r * 0.8, 0], [r * 0.97, 0.002], [r, h * 0.08], [r * 1.0 + (R - r) * 0.3, h * 0.4], [r + (R - r) * 0.72, h * 0.75], [R * 0.988, h * 0.96], [R * 1.012, h], [R * 1.012, h * 1.07], [R * 0.985, h * 1.08], [R * 0.955, h * 0.98], [r + (R - r) * 0.55, h * 0.66], [r * 0.98, h * 0.28], [r * 0.88, h * 0.2]], 48, { bot: true, top: true }); }
  // גלגל שיניים (בלי השיניים), צירו לאורך y: טבור, sp חישורים שמתמעטים, וחישוק. R - עד שורש השיניים, t - עוביו
  function tm_vkGear(R, t, sp) {
    const h = t / 2, P = [tm_vkLathe([[R * 0.72, -h * 0.86], [R * 0.74, -h], [R * 0.985, -h], [R, -h * 0.88], [R, h * 0.88], [R * 0.985, h], [R * 0.74, h], [R * 0.72, h * 0.86], [R * 0.72, -h * 0.86]], 48),
      tm_vkLathe([[0.07, -h * 1.5], [R * 0.2, -h * 1.5], [R * 0.23, -h * 1.3], [R * 0.25, -h * 0.9], [R * 0.25, h * 0.9], [R * 0.23, h * 1.3], [R * 0.2, h * 1.5], [0.07, h * 1.5]], 28, { top: true, bot: true })];
    for (let k = 0; k < sp; k++) P.push(tm_vkBox(R * 0.17, t * 0.62, 0.025, [[0, R * 0.2], [R * 0.022, R * 0.42], [R * 0.018, R * 0.6], [-R * 0.012, R * 0.74]], { k: 3 }).rotateX(Math.PI / 2).rotateY(k / sp * Math.PI * 2));
    return mergeGeometries(P);
  }
  // חבל שזור: פסים אלכסוניים של גידים. u - סביב החבל, v - לאורכו; חוזר כל יחידה
  function tm_vkRopeTex() {
    const cv = document.createElement("canvas"); cv.width = cv.height = 64; const c = cv.getContext("2d"); let q = 17; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647;
    c.fillStyle = "#6d5230"; c.fillRect(0, 0, 64, 64);
    for (let k = -3; k < 6; k++) for (let j = 0; j < 14; j++) { const f = j / 13, e = Math.sin(Math.PI * f); c.strokeStyle = "rgb(" + Math.round(92 + 84 * e) + "," + Math.round(68 + 66 * e) + "," + Math.round(38 + 42 * e) + ")"; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-4, (k + f) * 21.333 + 64 / 3 - 4); c.lineTo(68, (k + f) * 21.333 - 64 / 3 * 0 - 64 / 3 * 2 + 4); c.stroke(); }
    for (let k = 0; k < 260; k++) { c.globalAlpha = 0.18 + 0.2 * rn(); c.fillStyle = rn() < 0.5 ? "#4a3519" : "#d2b27e"; c.fillRect(rn() * 64, rn() * 64, 1, 1 + rn() * 3); }
    c.globalAlpha = 1; const t = new CanvasTexture(cv); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t;
  }
  // להב: גב עבה וחוד דק לאורך; L - אורכו כלפי מטה מן 0, w - רוחבו (z), t - עובי הגב. בלי חוד בקצהו, ופינתו מעוגלת (KNIFE_A2)
  function tm_vkBlade(L, w, t) {
    const S = [[0, 1], [0.86, 1], [0.95, 0.9], [0.99, 0.68], [1, 0.5]], pos = [], idx = [], X = [[-0.5, 0], [0.5, 0], [0.42, 0.62], [0, 1], [-0.42, 0.62]];
    for (const [u, k] of S) for (const p of X) pos.push(p[0] * t, -u * L, (p[1] * k - 0.5) * w);
    for (let i = 0; i < S.length - 1; i++) for (let k = 0; k < 5; k++) { const a = i * 5 + k, b = i * 5 + (k + 1) % 5; idx.push(a, a + 5, b, b, a + 5, b + 5); }
    const e = (S.length - 1) * 5; idx.push(e, e + 2, e + 1, e, e + 3, e + 2, e, e + 4, e + 3); idx.push(0, 1, 2, 0, 2, 3, 0, 3, 4);
    const g0 = new BufferGeometry(); g0.setAttribute("position", new Float32BufferAttribute(pos, 3)); g0.setIndex(idx); const g = g0.toNonIndexed(); g.computeVertexNormals(); g.setAttribute("uv", new Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return g;
  }
  // WICKER_702: סל קלוע ממש - נצרים עומדים, וזרדים שעוברים לפניהם ומאחוריהם חליפות (״סלי נצרים של ערבה קלופה״, ביכורים ג, ח; עד כאן קערה חלקה). הצבע שבקודקודים - צל שבין הזרדים וגוון של
  // כל זרד, על צבע החומר (ערבה, כסף או זהב; vertexColors). prof - [רדיוס, גובה] של הדופן; o.n - מספר הנצרים (זוגי), o.rows - שורות, o.k - דגימות לנצר, o.amp - עומק הקליעה,
  // o.rim - { R, y, r } שפה שזורה, o.bot - תחתית. בלי מרקם ובלי uv
  function tm_vkBasket(prof, o) {
    o = o || {};
    const n = o.n || 26, rows = o.rows || 11, K = o.k || 3, A = o.amp || 0.011, y0 = prof[0][1], y1 = prof[prof.length - 1][1], H = (y1 - y0) / rows, N = n * K, V = K > 2 ? [-1, -0.62, 0, 0.62, 1] : [-1, 0, 1], pos = [], col = [], idx = [];
    const R = (y) => { for (let i = 1; i < prof.length; i++) if (y <= prof[i][1]) { const a = prof[i - 1], b = prof[i]; return a[0] + (b[0] - a[0]) * Math.max(0, (y - a[1]) / (b[1] - a[1])); } return prof[prof.length - 1][0]; };
    const hs = (a, b) => { const s = Math.sin(a * 12.9 + b * 78.2) * 43758.5; return s - Math.floor(s); }, put = (x, y, z, c, w) => { pos.push(x, y, z); col.push(c, c * (0.985 + 0.02 * w), c * (0.93 + 0.08 * w)); };
    const grid = (s, a, b, wrap) => { for (let i = 0; i < a - 1; i++) for (let j = 0; j < (wrap ? b : b - 1); j++) { const p = s + i * b + j, q = s + i * b + (j + 1) % b; idx.push(p, p + b, q, q, p + b, q + b); } };
    for (let k = 0; k < rows; k++) {   // הזרדים
      const s = pos.length / 3, yc = y0 + (k + 0.5) * H, hh = H * 0.57, tn = 0.86 + 0.14 * hs(k, 3);
      for (const v of V) for (let c = 0; c < N; c++) {
        const th = c / N * Math.PI * 2, w = Math.cos(c / K * Math.PI + k * Math.PI), e = Math.sqrt(1 - v * v), y = yc + v * hh + 0.0012 * Math.sin(th * 3 + k), r = R(y) + A * w + hh * 0.55 * e;
        put(Math.cos(th) * r, y, Math.sin(th) * r, tn * (0.42 + 0.58 * e) * (0.8 + 0.1 * (w + 1)) * (0.95 + 0.1 * hs(k, Math.floor(c / K / 3))), hs(k, 9));
      }
      grid(s, V.length, N, true);
    }
    for (let j = 0; j < n; j++) {   // הנצרים העומדים
      const th = j / n * Math.PI * 2, rs = A * 0.78, s = pos.length / 3, S = [[-1, 0], [-0.6, 0.8], [0.6, 0.8], [1, 0], [0.6, -0.8], [-0.6, -0.8]], m = K > 2 ? 5 : 3, tn = 0.8 + 0.16 * hs(j, 5);
      for (let i = 0; i < m; i++) { const y = y0 + (y1 - y0) * i / (m - 1), r = R(y); for (const q of S) { const x = r + q[1] * rs, z = q[0] * rs; put(Math.cos(th) * x - Math.sin(th) * z, y, Math.sin(th) * x + Math.cos(th) * z, tn, hs(j, 2)); } }
      grid(s, m, 6, true);
    }
    if (o.bot !== false) {   // התחתית: טבעות של זרדים
      const m = K > 2 ? 9 : 4, s = pos.length / 3, M = Math.max(16, Math.round(n * 0.9)), r0 = R(y0);
      for (let i = 0; i <= m * 2; i++) for (let c = 0; c < M; c++) { const r = Math.max(0.001, r0 * 1.02 * i / (m * 2)), th = c / M * Math.PI * 2, up = i % 2; put(Math.cos(th) * r, y0 + 0.006 + 0.007 * up, Math.sin(th) * r, (up ? 0.86 : 0.45) * (0.94 + 0.1 * hs(i, 7)), 0.5); }
      grid(s, m * 2 + 1, M, true);
    }
    if (o.rim) {   // השפה: שני זרדים שזורים. עוביה אינו עובר את r
      const s = pos.length / 3, M = K > 2 ? 10 : 6, T = Math.round(n * (K > 2 ? 4 : 2)), tw = Math.round(n * 0.7);
      for (let i = 0; i <= T; i++) for (let c = 0; c < M; c++) { const th = i / T * Math.PI * 2, a = c / M * Math.PI * 2, g = Math.abs(Math.cos(a + th * tw / 2)), r = o.rim.r * (0.8 + 0.2 * g), x = o.rim.R + Math.cos(a) * r; put(Math.cos(th) * x, o.rim.y + Math.sin(a) * r, Math.sin(th) * x, 0.5 + 0.46 * g, 0.4); }
      grid(s, T + 1, M, true);
    }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setAttribute("color", new Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  function tm_wickerMat(c) { return new MeshStandardMaterial({ color: c == null ? 0xe4d3a8 : c, roughness: 0.82, vertexColors: true, side: 2 }); }
  // SHIR_702: הכינור והנבל - כלים שנבנו: תיבת קול מעוגלת, זרועות מתעקלות, קורה בעלת ראשים ועליה כריכות המיתרים, גשר, ושבעה מיתרים (ערכין יג:: ״כנור של מקדש של שבעת נימין היה״); הנבל -
  // תיבה, עמוד, צוואר מתעקל ובו יתדות, ועשרה מיתרים (״נבל עשור״). עד כאן תיבות ומוטות ישרים. הצורה - בחירת מודל; הגובה והרוחב - כמו שהיו. מחזירות { wood, str } - שני גופים
  function tm_kinor() {
    if (tm_kinor.G) return tm_kinor.G;
    const W = [], S = [], box = tm_vkBox(0.47, 0.105, 0.05, [[0.055, 0], [0.018, 0.008], [0.004, 0.028], [0, 0.06], [0.006, 0.1], [0.02, 0.13], [0.05, 0.148]], { top: true, bot: true, k: 5, grain: true });
    { const P = box.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), u = x / 0.235; P.setXYZ(i, x * (1 - 0.1 * (1 - y / 0.148)), y - 0.018 * u * u + 0.018, z * (1 + 0.32 * (1 - u * u))); } box.computeVertexNormals(); }   // תיבה שכרסה תפוחה מעט
    W.push(box);
    for (const sd of [-1, 1]) W.push(tm_vkTube([[sd * 0.19, 0.1, 0], [sd * 0.225, 0.19, 0], [sd * 0.268, 0.32, 0.004], [sd * 0.262, 0.46, 0], [sd * 0.272, 0.57, -0.006], [sd * 0.3, 0.672, -0.02]], (u) => 0.029 - 0.013 * u + 0.006 * Math.pow(Math.max(0, (u - 0.86) / 0.14), 2), { seg: 22, rad: 10 }));
    W.push(tm_vkTube([[-0.35, 0.628, 0], [-0.17, 0.634, 0], [0.17, 0.634, 0], [0.35, 0.628, 0]], (u) => 0.02 + 0.009 * Math.exp(-Math.pow((u - 0.018) / 0.022, 2)) + 0.009 * Math.exp(-Math.pow((u - 0.982) / 0.022, 2)), { seg: 34, rad: 10 }));
    W.push(new BoxGeometry(0.3, 0.012, 0.018).translate(0, 0.112, 0.071), new BoxGeometry(0.33, 0.02, 0.014).translate(0, 0.045, 0.068));   // הגשר, ומקום קשירת המיתרים
    { const r = new TorusGeometry(0.026, 0.005, 8, 24); r.translate(0, 0.08, 0.0685); W.push(r); }
    for (let s = -3; s <= 3; s++) {
      const x0 = s * 0.043, x1 = s * 0.055; S.push(tm_vkTube([[x0 * 0.9, 0.045, 0.076], [x0, 0.118, 0.082], [x1, 0.36, 0.054], [x1, 0.625, 0.023]], 0.0026, { seg: 6, rad: 5 }));
      const k = new TorusGeometry(0.0225, 0.0045, 6, 14); k.rotateY(Math.PI / 2); k.translate(x1, 0.634, 0); S.push(k);
    }
    const fx = (L) => { for (const g of L) if (!g.attributes.uv) g.setAttribute("uv", new Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return mergeGeometries(L); };
    return (tm_kinor.G = { wood: fx(W), str: fx(S) });
  }
  // CLAY_LAMP_702: נר של חרס כבימי הבית השני - גוף עגול ונמוך, פתח מילוי בראשו, חוטם מתרחב לפתילה, וידית קטנה מאחור. החוטם אל ‎+z. col - גוון החרס; הצל אפוי בקודקודים
  // (לחומר שאינו מואר). ← גאומטריה; הפתילה ב־[0, 0.062, 0.128]
// WELD_702 (29.12.2026): נורמלים חלקים לגוף שקודקודיו כפולים (עשרימון) - נתחי בשר ומאכל נראים עגלגלים, ולא אבנים מסותתות
const tm_weldN = (g) => {
  g.computeVertexNormals(); const P = g.attributes.position, N = g.attributes.normal, M = new Map(), key = (i) => Math.round(P.getX(i) * 5e3) + "," + Math.round(P.getY(i) * 5e3) + "," + Math.round(P.getZ(i) * 5e3);
  for (let i = 0; i < P.count; i++) { const k = key(i), v = M.get(k) || [0, 0, 0]; v[0] += N.getX(i); v[1] += N.getY(i); v[2] += N.getZ(i); M.set(k, v); }
  for (let i = 0; i < P.count; i++) { const v = M.get(key(i)), L = Math.hypot(v[0], v[1], v[2]) || 1; N.setXYZ(i, v[0] / L, v[1] / L, v[2] / L); }
  N.needsUpdate = true; return g;
};
  function tm_clayLampG(col) {
    const L = [tm_vkLathe([[0.002, 0], [0.05, 0], [0.054, 0.006], [0.08, 0.022], [0.093, 0.04], [0.09, 0.055], [0.072, 0.066], [0.05, 0.071], [0.044, 0.076], [0.034, 0.076], [0.03, 0.07], [0.027, 0.045], [0.002, 0.044]], 26),
      tm_vkTube([[0, 0.036, 0.062], [0, 0.04, 0.095], [0, 0.047, 0.125], [0, 0.053, 0.146]], (u) => 0.03 + 0.008 * u * u, { seg: 10, rad: 14 }), new TorusGeometry(0.022, 0.0075, 7, 16, Math.PI * 1.25).rotateZ(-0.35).rotateY(Math.PI / 2).translate(0, 0.045, -0.092),
      new CircleGeometry(0.017, 14).rotateX(-Math.PI / 2 + 0.2).translate(0, 0.0835, 0.128)], c0 = new Color(col), M = [];
    L.forEach((g0, k) => { const g = g0.index ? g0.toNonIndexed() : g0, P = g.attributes.position, N = g.attributes.normal, C = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), r = Math.hypot(x, z), lit = 0.5 + 0.34 * N.getY(i) + 0.26 * Math.max(0, N.getZ(i)) + 0.12 * Math.sin(x * 90 + z * 70), soot = k === 3 ? 0.06 : 1 - 0.75 * Math.max(0, Math.min(1, (z - 0.1) / 0.04)), hole = k === 0 && r < 0.031 ? 0.18 : 1, f = Math.max(0.12, lit) * soot * hole; C[i * 3] = c0.r * f; C[i * 3 + 1] = c0.g * f; C[i * 3 + 2] = c0.b * f; }
      const q = new BufferGeometry(); q.setAttribute("position", P); q.setAttribute("normal", N); q.setAttribute("color", new BufferAttribute(C, 3)); M.push(q); });
    return mergeGeometries(M);
  }
  // להבה של נר, בצורת טיפה: כתומה וכהה ליד הפתילה, צהובה ובהירה באמצע; בסיסה ב־0, גובהה 0.13
  function tm_lampFlameG() {
    const g = new LatheGeometry([[0.0005, 0], [0.01, 0.006], [0.0165, 0.022], [0.0175, 0.036], [0.0135, 0.062], [0.0075, 0.092], [0.0025, 0.118], [0.0004, 0.13]].map((p) => new Vector2(p[0], p[1])), 12), P = g.attributes.position, C = [], K = [[0, 0.95, 0.32, 0.06], [0.012, 1, 0.55, 0.12], [0.035, 1, 0.86, 0.45], [0.07, 1, 0.78, 0.3], [0.13, 1, 0.5, 0.1]];
    for (let i = 0; i < P.count; i++) { const y = P.getY(i); let k = 0; while (k < K.length - 2 && y > K[k + 1][0]) k++; const u = Math.max(0, Math.min(1, (y - K[k][0]) / (K[k + 1][0] - K[k][0]))); C.push(K[k][1] + (K[k + 1][1] - K[k][1]) * u, K[k][2] + (K[k + 1][2] - K[k][2]) * u, K[k][3] + (K[k + 1][3] - K[k][3]) * u); }
    g.setAttribute("color", new Float32BufferAttribute(C, 3)); return g;
  }
  // SCROLL_702: ספר נגלל, שוכב לאורך y סביב 0: רדיוס R, אורך L. בראשיו נראות כריכות הקלף, כל אחת מעט בולטת או שקועה; ולאורכו שפת היריעה. צבע בקודקודים (קלף, וצל בין הכריכות)
  function tm_scrollRollG(R, L, seed) {
    let q9 = (seed || 5) * 7919; const rn = () => (q9 = (q9 * 16807) % 2147483647) / 2147483647, N = 44, K = 15, P = [], C = [], I = [], A = [1, 1, 1], B = [0.5, 0.4, 0.26], ring = (rf, y, k) => { const b = P.length / 3; for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2, r = rf(a); P.push(Math.cos(a) * r, y, Math.sin(a) * r); for (let c = 0; c < 3; c++) C.push(A[c] + (B[c] - A[c]) * k); } return b; }, link = (a, b) => { for (let i = 0; i < N; i++) I.push(a + i, b + i, a + i + 1, a + i + 1, b + i, b + i + 1); };
    const out = (a) => R * (1 - 0.035 * (a / (Math.PI * 2)));   // סליל: השפה החיצונה בולטת בעובי היריעה
    const cap = (s) => { let last = null; const y0 = s * L / 2; for (let k = 0; k <= K; k++) { const u = 0.13 + 0.87 * k / K, u2 = Math.min(1, u + 0.87 / K * 0.62), d = k === K ? 0 : (rn() - 0.62) * R * 0.11, f = (q) => (a) => out(a) * q; if (k === 0) last = ring(f(u), y0 - s * R * 0.5, 1); const e = ring(f(u), y0 + s * d, 0.12), g = ring(f(k === K ? 1 : u2), y0 + s * d, 0), h = k === K ? null : ring(f(u2), y0 - s * R * 0.09, 0.95); for (const [p, q] of h == null ? [[last, e]] : [[last, e], [e, g], [g, h]]) s > 0 ? link(q, p) : link(p, q); last = h == null ? e : h; } return last; };
    const top = cap(1), bot = cap(-1); link(bot, top);   // (הדופן - פניה החוצה; עד 29.12.2026 פנו פנימה)
    
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("color", new Float32BufferAttribute(C, 3)); g.setIndex(I); const q = g.toNonIndexed(); q.computeVertexNormals();
    const M = q.attributes.normal, S = q.attributes.position; for (let i = 0; i < S.count; i++) { const x = S.getX(i), z = S.getZ(i), r = Math.hypot(x, z); if (Math.abs(M.getY(i)) < 0.3 && r > R * 0.9) M.setXYZ(i, x / r, 0, z / r); } return q;   // (הצד - חלק)
  }
  // H - גובה, L - אורך התיבה (לאורך x; העמוד ב־x 0), dn - בכמה יורד הצוואר בקצהו (0 - מסגרת שלמה, ועמוד דק בצד השני)
  function tm_nevel(H, L, dn, n) {
    const W = [], S = [], bh = H * 0.13, bd = L * 0.24, yT = (x) => H * 0.97 - dn * Math.pow(x / L, 1.15) + H * 0.035 * Math.sin(Math.PI * 1.6 * x / L);
    W.push(tm_vkBox(L * 1.1, bd, bd * 0.42, [[bd * 0.3, 0], [bd * 0.06, bh * 0.1], [0, bh * 0.4], [0.004, bh * 0.75], [bd * 0.1, bh * 0.95], [bd * 0.24, bh]], { top: true, bot: true, k: 5, grain: true }).translate(L * 0.49, 0, 0));
    W.push(tm_vkLathe([[1.3, bh * 0.9], [1.3, bh * 1.05], [1.0, bh * 1.15], [0.95, H * 0.3], [0.86, H * 0.7], [0.84, H * 0.85], [1.12, H * 0.87], [1.12, H * 0.89], [0.85, H * 0.91], [0.8, H * 1.0]].map((p) => [p[0] * L * 0.055, p[1]]), 16));
    { const P = [[-L * 0.05, H * 1.03, 0], [0, H * 0.985, 0]]; for (let i = 1; i <= 6; i++) P.push([L * i / 6, yT(L * i / 6), 0]); P.push([L * 1.05, yT(L) + H * 0.02, 0]); W.push(tm_vkTube(P, (u) => L * (0.056 - 0.016 * u), { seg: 30, rad: 10 })); }
    if (dn < H * 0.3) W.push(tm_vkTube([[L * 0.985, bh * 0.9, 0], [L * 1.01, H * 0.45, 0], [L * 1.0, yT(L), 0]], L * 0.03, { seg: 14, rad: 8 }));
    for (let s = 0; s < n; s++) {
      const x = L * (0.12 + 0.8 * s / (n - 1)), y = yT(x); S.push(new CylinderGeometry(L * 0.005, L * 0.005, y - bh, 5).translate(x, (y + bh) / 2, bd * 0.02));
      const k = new CylinderGeometry(L * 0.012, L * 0.009, L * 0.16, 6); k.rotateX(Math.PI / 2); k.translate(x, y, 0); W.push(k);
    }
    W.push(new BoxGeometry(L * 0.86, bh * 0.1, bd * 0.12).translate(L * 0.52, bh * 1.02, 0));
    const fx = (Q) => { for (const g of Q) if (!g.attributes.uv) g.setAttribute("uv", new Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return mergeGeometries(Q); };
    return { wood: fx(W), str: fx(S) };
  }
  // WOOD_GRAIN_702: מרקם הארז, מקרוב: פסי גוון, סיבים דקים, נקבוביות ומעט עיניים (עד כאן 46 קווים על שמונה אמות). הגוון הכללי - כמו שהיה
  function tm_cedarDraw(c, s) {
    let q = 90210; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647, W = Math.PI * 2 / s;
    c.fillStyle = "#7a5230"; c.fillRect(0, 0, s, s);
    const line = (y, w, col, al, a1, k1, f1, x0, x1) => { c.strokeStyle = col; c.globalAlpha = al; c.lineWidth = w; for (const oy of y < 40 ? [0, s] : y > s - 40 ? [0, -s] : [0]) { c.beginPath(); for (let x = x0; x <= x1; x += 16) { const yy = y + oy + a1 * Math.sin(x * W * k1 + f1) + a1 * 0.4 * Math.sin(x * W * (k1 * 3) + f1 * 2.3); if (x === x0) c.moveTo(x, yy); else c.lineTo(x, yy); } c.stroke(); } };
    for (let i = 0; i < 44; i++) line(rn() * s, s * (0.008 + 0.034 * rn()), rn() < 0.5 ? "#936842" : "#5d3b20", 0.1 + 0.14 * rn(), 3 + 5 * rn(), 1 + Math.floor(rn() * 2), rn() * 6.28, -16, s + 16);
    for (let i = 0; i < 560; i++) line(rn() * s, 0.6 + 1.5 * rn(), rn() < 0.68 ? "#3b2312" : "#ab7f50", 0.08 + 0.2 * rn(), 2 + 5 * rn(), 1 + Math.floor(rn() * 3), rn() * 6.28, -16, s + 16);
    c.lineCap = "round"; for (let i = 0; i < 1500; i++) { const x = rn() * s, y = rn() * s, l = 3 + 9 * rn(); c.globalAlpha = 0.1 + 0.18 * rn(); c.strokeStyle = "#2c180b"; c.lineWidth = 0.7 + 0.7 * rn(); c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y + (rn() - 0.5)); c.stroke(); }
    for (let i = 0; i < 6; i++) { const x = s * (0.08 + 0.84 * rn()), y = s * (0.08 + 0.84 * rn()), a = s * (0.009 + 0.008 * rn()), b = a * (0.42 + 0.2 * rn()); for (let k = 5; k >= 0; k--) { c.globalAlpha = k ? 0.26 : 0.75; c.strokeStyle = k % 2 ? "#3a2110" : "#8d6038"; c.fillStyle = "#3d2412"; c.lineWidth = 1.4; c.beginPath(); c.ellipse(x, y, a * (1 + k * 0.55), b * (1 + k * 0.42), 0, 0, 6.2832); if (k) c.stroke(); else c.fill(); } }
    c.globalAlpha = 1;
  }
  // סיבי העץ - לאורך הקורש: בלוח או בעמוד שעומד, הסיבים עומדים (עד כאן רצו לרוחבו, כטבעות). הגאומטריה - אחרי uvWorldBox / uvWorld; w, h, d - מידותיה
  function tm_woodUV(geo, w, h, d) {
    const uv = geo.attributes.uv, nr = geo.attributes.normal, up = h > 1.1 * Math.max(w, d), dz = !up && d > 1.1 * Math.max(w, h); if (!up && !dz) return geo;
    for (let i = 0; i < uv.count; i++) { const y = Math.abs(nr.getY(i)) > 0.5; if (up ? !y : y) uv.setXY(i, uv.getY(i), uv.getX(i)); }
    uv.needsUpdate = true; return geo;
  }
  // ===== VESSEL_KIT_702 END
