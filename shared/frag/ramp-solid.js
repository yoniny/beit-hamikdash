  // ===== RAMP_ONE_701 (יוני, 23.12.2026, על גיליון 411: ״הכבש לא נראה אחיד״): כבש אחד, בלי תפר לאורכו. בשני הבתים =====
  // הכבש נבנה משני חצאים מחוברים (החצי המערבי חלק, ובמזרחי שלושת חריצי הרובדין). בקו שבאמצע נפגשו שתי דפנות פנימיות, והקודקודים שלאורכו לא היו אותם
  // קודקודים בשני הצדדים - ונראה שם קו דק לכל אורך הכבש. עכשיו זהו גוף אחד סגור: אין בו דפנות פנימיות, וכל קודקוד שעל קו האמצע משותף לשני הצדדים. הצורה, המידות,
  // החריצים והמרקם - כמו שהיו.
  //   o: { xa, xm, xb - הקצה המערבי, האמצע והקצה המזרחי; y, z - ההזזה; plain - החתך של הצד החלק: [[z, גובה], ...] נגד כיוון השעון; cut - החתך שיש בו חריצים;
  //   notches - החריצים, מן הרגל אל הראש: [[השפה התחתונה, תחתית, תחתית, השפה העליונה], ...]; foot, head - שני קצות המשטח העליון (נקודות מתוך plain) }
  function tm_rampSolid(o) {
    const P = [], U = [], { xa, xm, xb } = o, Y = o.y || 0, Z = o.z || 0, same = (p, q) => Math.abs(p[0] - q[0]) < 1e-9 && Math.abs(p[1] - q[1]) < 1e-9;
    const tri = (A, B, C, n) => {   // A, B, C - [x, y, z, u, v]; n - לאיזה צד הפאה פונה
      const ax = B[0] - A[0], ay = B[1] - A[1], az = B[2] - A[2], bx = C[0] - A[0], by = C[1] - A[1], bz = C[2] - A[2];
      const d = (ay * bz - az * by) * n[0] + (az * bx - ax * bz) * n[1] + (ax * by - ay * bx) * n[2], T = d < 0 ? [A, C, B] : [A, B, C];
      for (const q of T) { P.push(q[0], q[1], q[2]); U.push(q[3], q[4]); }
    };
    const at = (x, q, u) => [x, q[1] + Y, q[0] + Z, u, 1 - (xb - x)];   // פאות האורך: המרקם רץ ברצף על כל הרוחב
    const strip = (x0, x1, p, q) => {   // הפאה שמעל צלע אחת של החתך (p אל q), מ־x0 עד x1
      const k = Math.abs(q[1] - p[1]) < Math.abs(q[0] - p[0]) ? 0 : 1, n = [0, -(q[0] - p[0]), q[1] - p[1]];
      const A = at(x0, p, p[k]), B = at(x1, p, p[k]), C = at(x1, q, q[k]), D = at(x0, q, q[k]);
      tri(A, B, C, n); tri(A, C, D, n);
    };
    const cap = (x, poly, s) => {   // דופן: החתך עצמו, פונה אל s (1- מערבה, 1 מזרחה)
      for (const f of ShapeUtils.triangulateShape(poly.map((q) => new Vector2(q[0], q[1])), [])) tri(...f.map((i) => [x, poly[i][1] + Y, poly[i][0] + Z, poly[i][0], poly[i][1]]), [s, 0, 0]);
    };
    const edges = (poly) => poly.map((p, i) => [p, poly[(i + 1) % poly.length]]), isTop = ([p, q]) => same(p, o.foot) && same(q, o.head);
    const common = edges(o.plain).filter((e) => !isTop(e));
    for (const [p, q] of common) { strip(xa, xm, p, q); strip(xm, xb, p, q); }
    for (const [p, q] of edges(o.cut)) if (!common.some((e) => same(e[0], p) && same(e[1], q))) strip(xm, xb, p, q);
    // המשטח העליון של הצד החלק: מניפה מן הקצה המערבי אל כל הקודקודים שעל קו האמצע - אותם קודקודים שבצד החריצים
    const seam = [o.foot]; for (const N of o.notches) seam.push(N[0], N[3]); seam.push(o.head);
    const nT = [0, o.foot[0] - o.head[0], o.head[1] - o.foot[1]], A = at(xa, o.foot, o.foot[0]);
    for (let i = 1; i < seam.length; i++) tri(A, at(xm, seam[i - 1], seam[i - 1][0]), at(xm, seam[i], seam[i][0]), nT);
    tri(A, at(xm, o.head, o.head[0]), at(xa, o.head, o.head[0]), nT);
    for (const N of o.notches) { const V = N.map((q) => [xm, q[1] + Y, q[0] + Z, q[0], q[1]]); tri(V[0], V[1], V[2], [1, 0, 0]); tri(V[0], V[2], V[3], [1, 0, 0]); }   // סוף כל חריץ, במערבו
    cap(xa, o.plain, -1); cap(xb, o.cut, 1);
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.computeVertexNormals();
    return g;
  }
  // ARK_ONE_701 (יוני, 23.12.2026: ״אותו דבר בארון״): גוף אחד מפאות, בלי תפרים. כל פאה: [A, B, C, D, n] - ארבע פינות לפי הסדר, והכיוון שאליו היא פונה.
  // המרקם נמדד באמות, לפי שני הצירים שהפאה פרושה עליהם
  function tm_facesGeo(faces) {
    const P = [], N = [], U = [];
    for (const [A, B, C, D, n] of faces) {
      const a = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], b = [C[0] - A[0], C[1] - A[1], C[2] - A[2]];
      const d = (a[1] * b[2] - a[2] * b[1]) * n[0] + (a[2] * b[0] - a[0] * b[2]) * n[1] + (a[0] * b[1] - a[1] * b[0]) * n[2];
      const k = Math.abs(n[0]) > 0.5 ? [2, 1] : Math.abs(n[1]) > 0.5 ? [0, 2] : [0, 1];
      for (const q of d < 0 ? [A, C, B, A, D, C] : [A, B, C, A, C, D]) { P.push(q[0], q[1], q[2]); N.push(n[0], n[1], n[2]); U.push(q[k[0]], q[k[1]]); }
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("normal", new Float32BufferAttribute(N, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2));
    return g;
  }
  // תיבה פתוחה מלמעלה: w על l, גובה h, ועובי הדפנות והרצפה t. מרכזה בראשית הצירים, ותחתיתה בגובה 0
  function tm_openBoxGeo(w, h, l, t) {
    const X = w / 2, Z = l / 2, x = X - t, z = Z - t, F = [], c = (a, b, y) => [[-a, y, -b], [a, y, -b], [a, y, b], [-a, y, b]];
    const O0 = c(X, Z, 0), O1 = c(X, Z, h), I0 = c(x, z, t), I1 = c(x, z, h), n = [[0, 0, -1], [1, 0, 0], [0, 0, 1], [-1, 0, 0]];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, m = n[i].map((v) => -v); F.push([O0[i], O0[j], O1[j], O1[i], n[i]], [I0[i], I0[j], I1[j], I1[i], m], [O1[i], O1[j], I1[j], I1[i], [0, 1, 0]]); }
    F.push([...O0, [0, -1, 0]], [...I0, [0, 1, 0]]);
    return tm_facesGeo(F);
  }
  // פס סביב תיבה של w על l: בולט e החוצה, גובהו h, ותחתיתו בגובה 0 (הצד שצמוד לתיבה אינו נבנה)
  function tm_bandGeo(w, h, l, e) {
    const c = (a, b, y) => [[-a, y, -b], [a, y, -b], [a, y, b], [-a, y, b]], n = [[0, 0, -1], [1, 0, 0], [0, 0, 1], [-1, 0, 0]], F = [];
    const X = w / 2, Z = l / 2, O0 = c(X + e, Z + e, 0), O1 = c(X + e, Z + e, h), I0 = c(X, Z, 0), I1 = c(X, Z, h);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; F.push([O0[i], O0[j], O1[j], O1[i], n[i]], [O1[i], O1[j], I1[j], I1[i], [0, 1, 0]], [O0[i], O0[j], I0[j], I0[i], [0, -1, 0]]); }
    return tm_facesGeo(F);
  }
