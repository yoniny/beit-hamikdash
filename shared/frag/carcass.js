// HOUSES: sheni
  // ===== CARCASS_702 (shared/frag/carcass.js) - הטלה המופשט, התלוי באונקלי. יוני, 27.12.2026: ״אני רוצה שיכלול תיקון ושיפוור אלמנטים!״, ״שהכול יהיה טבעי ואמיתי יותר״
  // עד כאן הבשר שמתחת לצמר היה אותו טלה עצמו (10-core.js lambKit) צבוע אדום: גליל ושני כדורים. עכשיו גוף של ממש, באותה מסגרת (y - גב, z - אל הראש; השמאל של
  // הבהמה - x+), וקטן מן הטלה שבצמרו, כדי שיהיה כולו בתוך העור: מותניים, צלעות, כתפיים, חזה, צוואר, ירכיים ושוקיים - בשר, שומן, קרום ועצם, כל אחד בגוונו.
  // הגוף עשוי חלקים, כסדר הניתוח בתמיד ד, ב–ג: rump (העוקץ), spine (השדרה), flR / flL (הדפנות), breast (החזה), belly (דופן הבטן - נקרעת), neck (הגרה), ובנפרד
  // הראש, הידיים, הרגליים, והכרעיים (shF, shH). צורתם, מידתם וגווניהם - בחירת מודל
  //   tm_carcass() -> { mat, parts: { שם: גאומטריה }, whole, head, legF, legH, shF, shH, limb: { האברים כפי שהם ביד } }   (הגאומטריות משותפות לכל המשתמשים)
  let tm_carcass0 = null;
  function tm_carcass() {
    if (tm_carcass0) return tm_carcass0;
    const cl = (v, a, b) => (v < a ? a : v > b ? b : v), ss = (a, b, v) => { v = cl((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, lp = (a, b, u) => a + (b - a) * u;
    const h3 = (x, y, z) => { const q = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return q - Math.floor(q); };
    const vn = (x, y, z) => { const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), s = (t) => t * t * (3 - 2 * t), u = s(x - i), v = s(y - j), w = s(z - k);
      return lp(lp(lp(h3(i, j, k), h3(i + 1, j, k), u), lp(h3(i, j + 1, k), h3(i + 1, j + 1, k), u), v), lp(lp(h3(i, j, k + 1), h3(i + 1, j, k + 1), u), lp(h3(i, j + 1, k + 1), h3(i + 1, j + 1, k + 1), u), v), w); };
    const C3 = (h) => { const c = new Color(h); return [c.r, c.g, c.b]; }, MEAT = C3(0xa63a31), DEEP = C3(0x7a211e), FAT = C3(0xefe2cb), MEMB = C3(0xd9a394), BONE = C3(0xeee4d0), HOOF = C3(0x2f2721), HORN = C3(0xbca77f), EYE = C3(0x1c1412), LUNG = C3(0xc27a6e);
    const mix = (a, b, u) => [lp(a[0], b[0], u), lp(a[1], b[1], u), lp(a[2], b[2], u)];
    // ---- הגוף: [z, גב, בטן, חצי רוחב], ביחס לאמצע הגובה CY
    const CY = 0.83, TR = [[-0.585, 0.075, -0.02, 0.035], [-0.55, 0.13, -0.09, 0.09], [-0.49, 0.172, -0.13, 0.135], [-0.4, 0.193, -0.135, 0.15], [-0.3, 0.198, -0.115, 0.142], [-0.19, 0.198, -0.115, 0.146], [-0.07, 0.202, -0.15, 0.168],
      [0.06, 0.206, -0.2, 0.186], [0.18, 0.21, -0.232, 0.184], [0.29, 0.214, -0.238, 0.164], [0.38, 0.214, -0.205, 0.136], [0.45, 0.205, -0.14, 0.112], [0.5, 0.19, -0.075, 0.095]];
    const at = (z) => { let i = 0; while (i < TR.length - 2 && z > TR[i + 1][0]) i++; const a = TR[Math.max(0, i - 1)], b = TR[i], c = TR[i + 1], d = TR[Math.min(TR.length - 1, i + 2)], u = cl((z - b[0]) / (c[0] - b[0]), 0, 1), o = [];
      for (let k = 1; k < 4; k++) { const m0 = (c[k] - a[k]) / (c[0] - a[0]) * (c[0] - b[0]), m1 = (d[k] - b[k]) / (d[0] - b[0]) * (c[0] - b[0]), u2 = u * u, u3 = u2 * u; o.push((2 * u3 - 3 * u2 + 1) * b[k] + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * c[k] + (u3 - u2) * m1); } return o; };
    const g2 = (v, m, s) => Math.exp(-((v - m) / s) * ((v - m) / s));
    const ribM = (z, q) => ss(-0.13, -0.08, z) * (1 - ss(0.3, 0.38, z)) * ss(0.5, 0.75, q) * (1 - ss(2.35, 2.7, q));   // היכן הצלעות
    const ribP = (z, q) => Math.cos(Math.PI * 2 * (z + 0.055 * (q - 0.6)) / 0.047);
    // נקודה על הגוף: a - סביבו (0 גב, + אל שמאל הבהמה, ±PI - אמצע הבטן); t - כמה פנימה
    const P = (z, a, t) => {
      const [tp, bt, hw] = at(z), q = Math.abs(a), sn = Math.sin(a), cs = Math.cos(a), hy = (tp - bt) / 2, pw = 0.86;
      let r = 1; r += 0.05 * g2(q, 0.5, 0.22) * ss(-0.5, -0.3, z) * (1 - ss(0.2, 0.4, z)) - 0.05 * g2(q, 0.12, 0.1) * (1 - ss(0.4, 0.5, z));   // שרירי הגב, ובאמצעם חריץ השדרה
      r += 0.17 * g2(z, 0.29, 0.1) * g2(q, 1.05, 0.5);   // שכמות
      r += 0.022 * ribP(z, q) * ribM(z, q) - 0.05 * g2(q, Math.PI, 0.16) * ss(-0.1, 0.05, z);   // צלעות, וחריץ עצם החזה
      const x = hw * Math.sign(sn) * Math.pow(Math.abs(sn), pw) * r, y = CY + (tp + bt) / 2 + hy * Math.sign(cs) * Math.pow(Math.abs(cs), pw) * r, k = 1 - t / Math.max(0.05, Math.min(hw, hy));
      return [x * k, CY + (tp + bt) / 2 + (y - CY - (tp + bt) / 2) * k, z];
    };
    const colO = (z, a) => {
      const q = Math.abs(a), n = vn(z * 9 + 3, a * 2.6 + 5, 1.7), n2 = vn(z * 26 + 1, a * 7 + 2, 4.1);
      let c = mix(MEAT, DEEP, 0.55 * n2);
      const back = (1 - ss(0.75, 1.35, q + 0.45 * (n - 0.5))) * ss(-0.56, -0.44, z) * (1 - ss(0.28, 0.42, z + 0.1 * (n - 0.5)));   // כיסוי שומן על הגב
      c = mix(c, FAT, 0.74 * back * (0.62 + 0.5 * n2));
      const rb = ribM(z, q); c = mix(c, mix(FAT, MEMB, 0.35), rb * (0.18 + 0.5 * ss(-0.1, 0.9, ribP(z, q))));
      c = mix(c, MEMB, 0.82 * ss(1.35, 1.9, q) * (1 - ss(-0.1, 0.02, z)) * ss(-0.46, -0.3, z));   // דופן הבטן - קרום
      c = mix(c, FAT, 0.8 * ss(2.55, 2.95, q) * ss(0.0, 0.1, z) * (0.6 + 0.5 * n));   // שומן החזה
      c = mix(c, FAT, 0.4 * ss(0.62, 0.74, n));
      return c;
    };
    const colI = (z, a) => { const q = Math.abs(a); let c = mix(MEMB, DEEP, 0.42 + 0.3 * vn(z * 14, a * 4, 2)); c = mix(c, BONE, 0.62 * ribM(z, q) * ss(0.2, 0.95, ribP(z, q))); return mix(c, BONE, 0.7 * g2(q, 0, 0.16)); };
    const mk = () => ({ p: [], c: [], u: [], i: [] });
    const vtx = (B, p, c, u, v) => { B.p.push(p[0], p[1], p[2]); B.c.push(c[0], c[1], c[2]); B.u.push(u, v); return B.p.length / 3 - 1; };
    const done = (B) => { const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(B.p, 3)); g.setAttribute("color", new Float32BufferAttribute(B.c, 3)); g.setAttribute("uv", new Float32BufferAttribute(B.u, 2)); g.setIndex(B.i); g.computeVertexNormals(); return g; };
    // לוח מן הגוף: z מ־z0 עד z1, הזווית מ־a0 עד a1; בעל עובי th (פנים, חוץ ושוליים חתוכים)
    const patch = (z0, z1, a0, a1, th, o) => {
      const nz = Math.max(2, Math.round((z1 - z0) / 0.0118)), na = Math.max(3, Math.round((a1 - a0) / 0.13)), O = mk(), I = mk(), E = mk(), full = a1 - a0 > 6.2;
      for (let i = 0; i <= nz; i++) for (let j = 0; j <= na; j++) { const z = lp(z0, z1, i / nz), a = lp(a0, a1, j / na); vtx(O, P(z, a, 0), colO(z, a), a * 0.55, z * 3.2); vtx(I, P(z, a, th + 0.088 * g2(a, 0, 0.21) * ss(-0.34, -0.2, z) * (0.86 + 0.14 * Math.cos(z * 134))), colI(z, a), a * 0.55, z * 3.2); }   // (מבפנים: חוליות השדרה בולטות)
      const S = na + 1; for (let i = 0; i < nz; i++) for (let j = 0; j < na; j++) { const A = i * S + j; O.i.push(A, A + S, A + 1, A + 1, A + S, A + S + 1); I.i.push(A, A + 1, A + S, A + 1, A + S + 1, A + S); }
      const edge = (L, sg) => { const b = E.p.length / 3; for (const [z, a] of L) { vtx(E, P(z, a, 0), mix(FAT, MEAT, 0.35), a * 2, z * 3); vtx(E, P(z, a, th), DEEP, a * 2 + 0.1, z * 3); } for (let k = 0; k < L.length - 1; k++) { const A = b + k * 2; if (sg > 0) E.i.push(A, A + 1, A + 2, A + 2, A + 1, A + 3); else E.i.push(A, A + 2, A + 1, A + 2, A + 3, A + 1); } };
      const zs = [], as = []; for (let i = 0; i <= nz; i++) zs.push(lp(z0, z1, i / nz)); for (let j = 0; j <= na; j++) as.push(lp(a0, a1, j / na));
      edge(as.map((a) => [z0, a]), -1); edge(as.map((a) => [z1, a]), 1); if (!full) { edge(zs.map((z) => [z, a0]), 1); edge(zs.map((z) => [z, a1]), -1); }
      return mergeGeometries([done(O), ...(o && o.solid ? [] : [done(I)]), done(E)]);
    };
    // צינור לאורך טבעות [x, y, z, rx, ry]; col(k, a) - צבעו; ux - כיוון rx. cap - פני החתך בשני הקצוות
    const sweep = (R, col, o) => {
      o = o || {}; const seg = o.seg || 16, B = mk(), T = new Vector3(), U = new Vector3(...(o.ux || [1, 0, 0])), V = new Vector3(), n = R.length; let L = 0;
      for (let i = 0; i < n; i++) { const a = R[Math.max(0, i - 1)], b = R[Math.min(n - 1, i + 1)], r = R[i]; T.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); V.crossVectors(T, U).normalize(); if (i) L += Math.hypot(r[0] - R[i - 1][0], r[1] - R[i - 1][1], r[2] - R[i - 1][2]);
        for (let j = 0; j <= seg; j++) { const an = j / seg * Math.PI * 2, c = Math.cos(an), s = Math.sin(an), f = o.bump ? 1 + o.bump(i / (n - 1), an) : 1; vtx(B, [r[0] + (U.x * r[3] * c + V.x * r[4] * s) * f, r[1] + (U.y * r[3] * c + V.y * r[4] * s) * f, r[2] + (U.z * r[3] * c + V.z * r[4] * s) * f], col(i / (n - 1), an, i), j / seg * 1.4, L * 3.2); } }
      const S = seg + 1; for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) { const A = i * S + j; B.i.push(A, A + 1, A + S, A + 1, A + S + 1, A + S); }
      const g = done(B), N = g.attributes.normal; for (let i = 0; i < n; i++) { const a = i * S, b = a + seg, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); }
      const G = [g];   // פני החתך: עצם באמצע, בשר סביבה, ושפה של שומן
      for (const [i, fl] of [[0, 1], [n - 1, 0]]) { if (o.open && o.open[i ? 1 : 0]) continue; const D = mk(), r = R[i], cc = [[0, BONE], [0.2, BONE], [0.27, DEEP], [0.85, MEAT], [1, FAT]];
        for (const [k, c] of cc) for (let j = 0; j <= seg; j++) { const A = (i * S + j) * 3; vtx(D, [lp(r[0], B.p[A], k), lp(r[1], B.p[A + 1], k), lp(r[2], B.p[A + 2], k)], o.plain ? col(i / (n - 1), 0, i) : c, j / seg, k); }
        for (let q = 0; q < cc.length - 1; q++) for (let j = 0; j < seg; j++) { const A = q * S + j; if (fl) D.i.push(A, A + S + 1, A + S, A, A + 1, A + S + 1); else D.i.push(A, A + S, A + S + 1, A, A + S + 1, A + 1); } G.push(done(D)); }
      return mergeGeometries(G);
    };
    const ball = (x, y, z, rx, ry, rz, c, seg) => { const g = new SphereGeometry(1, seg || 16, Math.round((seg || 16) * 0.7)).scale(rx, ry, rz).translate(x, y, z), n = g.attributes.position.count, C = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const q = typeof c === "function" ? c(g.attributes.position.getX(i), g.attributes.position.getY(i), g.attributes.position.getZ(i)) : c; C[i * 3] = q[0]; C[i * 3 + 1] = q[1]; C[i * 3 + 2] = q[2]; } g.setAttribute("color", new BufferAttribute(C, 3)); return g; };
    const mus = (k1, k2, fat) => (t, a) => { const n = vn(t * 7 + k1, Math.cos(a) * 2 + 4, Math.sin(a) * 2 + k2), n2 = vn(t * 22 + k1, a * 3, 7); return mix(mix(MEAT, DEEP, 0.5 * n2), FAT, fat(t, a) * (0.5 + 0.7 * n)); };
    // ---- חלקי הגוף
    const PI = Math.PI, W1 = 0.42, W2 = 2.28, ZR = -0.3, ZB = -0.06, ZN = 0.36, th = 0.03;
    const tail = sweep([[0, CY + 0.12, -0.585, 0.045, 0.03], [0, CY + 0.17, -0.565, 0.09, 0.032], [0, CY + 0.213, -0.5, 0.125, 0.034], [0, CY + 0.226, -0.42, 0.135, 0.036], [0, CY + 0.226, -0.34, 0.12, 0.034], [0, CY + 0.22, -0.28, 0.075, 0.026], [0, CY + 0.214, -0.25, 0.02, 0.01]], (t, a) => mix(FAT, MEMB, 0.3 * vn(t * 6, a * 2, 3)), { plain: true, seg: 20 });   // האליה, נופלת לאורך הגב
    const parts = {
      rump: mergeGeometries([patch(-0.585, ZR, -PI, PI, th), tail]),
      spine: patch(ZR, ZN, -W1, W1, th * 1.3),
      flL: patch(ZR, ZN, W1, W2, th * 0.8), flR: patch(ZR, ZN, -W2, -W1, th * 0.8),
      breast: mergeGeometries([patch(ZB, ZN, W2, PI * 2 - W2, th * 1.2)]),
      belly: patch(ZR, ZB, W2, PI * 2 - W2, th * 0.5),
      neck: mergeGeometries([patch(ZN, 0.49, -PI, PI, th), sweep([[0, CY + 0.04, 0.46, 0.102, 0.13], [0, CY + 0.105, 0.52, 0.09, 0.11], [0, CY + 0.18, 0.565, 0.08, 0.094], [0, CY + 0.26, 0.61, 0.074, 0.084], [0, CY + 0.31, 0.635, 0.072, 0.08]],
        mus(2, 5, (t, a) => 0.35 * g2(Math.abs(Math.atan2(Math.sin(a), Math.cos(a))), 1.57, 0.5)), { seg: 22, open: [1, 0], bump: (t, a) => 0.05 * Math.cos(a * 4) * (1 - t) })])
    };
    // ---- הידיים והרגליים (במסגרת המפרק של הטלה: יורדות ב־y). ובמקום שמהם נחתכו - ראש העצם ובשר (מתחת לאבר, ונראה כשהוא ניטל)
    const legH = sweep([[0, 0.13, -0.075, 0.035, 0.05], [0, 0.1, -0.075, 0.085, 0.1], [0, 0.04, -0.07, 0.112, 0.135], [0, -0.04, -0.06, 0.118, 0.145], [0, -0.12, -0.05, 0.108, 0.13], [0, -0.19, -0.048, 0.086, 0.102], [0, -0.25, -0.055, 0.063, 0.074], [0, -0.3, -0.066, 0.046, 0.052], [0, -0.335, -0.077, 0.035, 0.041], [0, -0.365, -0.085, 0.034, 0.042], [0, -0.385, -0.082, 0.03, 0.036]],
      mus(1, 3, (t, a) => 0.62 * g2(Math.sin(a), 1, 0.5) * (1 - ss(0.55, 0.75, t)) + 0.5 * ss(0.72, 0.95, t)), { seg: 20, bump: (t, a) => 0.045 * Math.cos(a * 3 + 0.7) * Math.sin(PI * cl(t * 1.3, 0, 1)) });
    const shH = mergeGeometries([sweep([[0, -0.375, -0.083, 0.029, 0.035], [0, -0.41, -0.072, 0.024, 0.029], [0, -0.48, -0.057, 0.021, 0.025], [0, -0.545, -0.046, 0.023, 0.027], [0, -0.585, -0.04, 0.029, 0.034], [0, -0.608, -0.03, 0.026, 0.032]], (t, a) => mix(MEMB, BONE, 0.45 + 0.4 * Math.abs(Math.cos(a))), { seg: 12 }),
      ...[-1, 1].map((s) => sweep([[s * 0.013, -0.605, -0.026, 0.013, 0.028], [s * 0.017, -0.63, -0.015, 0.018, 0.038], [s * 0.017, -0.66, -0.004, 0.02, 0.046]], () => HOOF, { seg: 10, plain: true }))]);
    const legF = sweep([[0, 0.1, -0.02, 0.025, 0.05], [0, 0.07, -0.015, 0.05, 0.085], [0, 0.0, 0, 0.066, 0.098], [0, -0.08, 0.004, 0.064, 0.088], [0, -0.16, 0.008, 0.052, 0.068], [0, -0.225, 0.01, 0.04, 0.05], [0, -0.28, 0.012, 0.031, 0.037], [0, -0.32, 0.016, 0.031, 0.037], [0, -0.345, 0.016, 0.029, 0.035]],
      mus(6, 2, (t, a) => 0.4 * g2(Math.cos(a), 0.9, 0.5) + 0.55 * ss(0.72, 0.95, t)), { seg: 18, bump: (t, a) => 0.05 * Math.cos(a * 3) * Math.sin(PI * cl(t * 1.3, 0, 1)) });
    const shF = mergeGeometries([sweep([[0, -0.335, 0.016, 0.028, 0.034], [0, -0.37, 0.011, 0.024, 0.029], [0, -0.44, 0.007, 0.02, 0.024], [0, -0.51, 0.004, 0.021, 0.026], [0, -0.545, 0.0, 0.028, 0.033], [0, -0.57, 0.01, 0.025, 0.031]], (t, a) => mix(MEMB, BONE, 0.45 + 0.4 * Math.abs(Math.cos(a))), { seg: 12 }),
      ...[-1, 1].map((s) => sweep([[s * 0.013, -0.566, 0.013, 0.013, 0.028], [s * 0.017, -0.59, 0.022, 0.018, 0.038], [s * 0.017, -0.62, 0.031, 0.02, 0.046]], () => HOOF, { seg: 10, plain: true }))]);
    // ---- הראש המופשט: עצם המצח והאף בהירה, שרירי הלחיים אדומים; עיניים, נחיריים וקרניים קטנות
    const head = (() => {
      const G = [], up = (a) => Math.max(0, Math.sin(a));   // (T אל z, U אל x - ולכן V למעלה)
      G.push(sweep([[0, -0.004, -0.085, 0.045, 0.05], [0, 0.0, -0.05, 0.07, 0.078], [0, 0.006, 0.0, 0.083, 0.09], [0, 0.006, 0.06, 0.083, 0.089], [0, -0.004, 0.125, 0.07, 0.078], [0, -0.016, 0.19, 0.055, 0.064], [0, -0.025, 0.25, 0.046, 0.054], [0, -0.03, 0.3, 0.041, 0.047], [0, -0.034, 0.335, 0.033, 0.038], [0, -0.035, 0.35, 0.016, 0.019], [0, -0.035, 0.354, 0.001, 0.001]],
        (t, a) => { const n = vn(t * 9, a * 2, 8); return mix(mix(MEAT, DEEP, 0.4 * n), BONE, cl(1.15 * ss(0.55, 0.95, up(a)) + 0.5 * ss(0.62, 0.9, t), 0, 0.92)); }, { seg: 20, open: [0, 1], bump: (t, a) => 0.06 * g2(t, 0.42, 0.16) * g2(Math.abs(Math.cos(a)), 0.9, 0.3) }));
      for (const s of [-1, 1]) {
        G.push(ball(s * 0.071, 0.024, 0.088, 0.022, 0.022, 0.022, (x, y, z) => (Math.hypot(y - 0.024, z - 0.094) < 0.0125 ? EYE : BONE), 14));
        G.push(ball(s * 0.052, -0.03, 0.05, 0.036, 0.05, 0.06, mix(MEAT, DEEP, 0.35), 14));   // שריר הלסת
        G.push(ball(s * 0.014, -0.02, 0.341, 0.007, 0.0055, 0.008, EYE, 8));
        G.push(ball(s * 0.074, 0.036, -0.018, 0.016, 0.022, 0.012, FAT, 10));   // שורש האוזן
        G.push(sweep([[s * 0.042, 0.068, 0.02, 0.021, 0.019], [s * 0.07, 0.092, 0.0, 0.019, 0.017], [s * 0.1, 0.09, -0.028, 0.016, 0.015], [s * 0.122, 0.068, -0.038, 0.013, 0.012], [s * 0.13, 0.042, -0.026, 0.01, 0.009], [s * 0.126, 0.026, -0.004, 0.006, 0.006], [s * 0.118, 0.024, 0.012, 0.002, 0.002]], (t) => mix(HORN, C3(0x6d5a3c), 0.35 + 0.35 * Math.sin(t * 60)), { seg: 10, ux: [0, 1, 0], plain: true }));
      }
      return mergeGeometries(G).rotateX(0.5);
    })();
    // פני החתך שבגוף, במקום הידיים והרגליים
    const stub = (x, y, z, r, sd) => { const g = ball(0, 0, 0, r * 0.32, r, r, (X, Y, Z) => (Math.hypot(Y, Z) < r * 0.3 ? BONE : mix(MEAT, DEEP, 0.3)), 16); return g.translate(x * sd, y, z); };
    parts.rump = mergeGeometries([parts.rump, stub(0.085, 0.75, -0.4, 0.075, 1), stub(0.085, 0.75, -0.4, 0.075, -1)]);
    parts.flL = mergeGeometries([parts.flL, stub(0.142, 0.7, 0.29, 0.05, 1)]); parts.flR = mergeGeometries([parts.flR, stub(0.142, 0.7, 0.29, 0.05, -1)]);
    // ---- האברים כפי שהם נישאים ביד (תמיד ד, ג; 88:25), כל אחד במסגרת שלו, מאותן גאומטריות עצמן: מה שהיה על הגוף - הוא שביד
    //   head  החוטם אל z+; ״ובית שחיטתו מלמעלן, והפדר נתון עליה״.  legH, legF  לאורך x: הירך ב־0, השוק בקצה (הכרעיים - בנפרד).  tail  העוקץ: ״והאליה ואצבע הכבד ושתי כליות עמו״
    //   breast  פניו החיצוניים ל־y+.  neck  הגרה: ״שתי צלעות מכאן ושתי צלעות מכאן... והקנה והלב והראה תלוים בה״; קצה הצלעות ב־x שלילי.  flR  ״והכבד תלויה בה״.  flL  ״והשדרה עמה, והטחול תלוי בה״
    const map = (g, f) => { const m = new Matrix4(), e = f; m.set(e[0], e[1], e[2], e[3], e[4], e[5], e[6], e[7], e[8], e[9], e[10], e[11], 0, 0, 0, 1); return g.clone().applyMatrix4(m); };
    const LIV = C3(0x5b1d1b), KID = C3(0x6d2724), SPL = C3(0x54202b), organ = (x, y, z, rx, ry, rz, c7, k) => ball(x, y, z, rx, ry, rz, (X, Y, Z) => mix(c7, FAT, 0.16 * vn(X * 30 + k, Y * 30, Z * 30)), 18);
    function gutG(f, r) { const N = 200, g = new TubeGeometry(new CatmullRomCurve3(Array.from({ length: 110 }, (_, i) => new Vector3(...f(i / 109)))), N, r, 8, false), A = g.attributes.position, C = new Float32Array(A.count * 3), c0 = C3(0xd6a092), c1 = C3(0xb9685e);
      for (let i = 0; i <= N; i++) { const k = 1 + 0.12 * Math.sin(i * 1.9), cx = [0, 0, 0]; for (let j = 0; j < 8; j++) { cx[0] += A.getX(i * 9 + j) / 8; cx[1] += A.getY(i * 9 + j) / 8; cx[2] += A.getZ(i * 9 + j) / 8; } const c7 = mix(c0, c1, 0.5 + 0.5 * Math.sin(i * 0.55)); for (let j = 0; j <= 8; j++) { const q = i * 9 + j; A.setXYZ(q, cx[0] + (A.getX(q) - cx[0]) * k, cx[1] + (A.getY(q) - cx[1]) * k, cx[2] + (A.getZ(q) - cx[2]) * k); C[q * 3] = c7[0]; C[q * 3 + 1] = c7[1]; C[q * 3 + 2] = c7[2]; } }
      g.setAttribute("color", new BufferAttribute(C, 3)); return g; }
    const limb = {
      head: mergeGeometries([head.clone().rotateX(-0.5), (() => { const g = new SphereGeometry(1, 26, 14).scale(0.085, 0.092, 0.017), A = g.attributes.position, C = new Float32Array(A.count * 3); for (let i = 0; i < A.count; i++) { const x = A.getX(i), y = A.getY(i); A.setXYZ(i, x * (1 + 0.12 * Math.sin(y * 60)), y + 0.012, A.getZ(i) - 0.097 + 0.008 * Math.sin(x * 70 + 1) * Math.cos(y * 55)); const c7 = mix(FAT, MEMB, 0.35 * vn(x * 24, y * 24, 5)); C[i * 3] = c7[0]; C[i * 3 + 1] = c7[1]; C[i * 3 + 2] = c7[2]; } g.computeVertexNormals(); g.setAttribute("color", new BufferAttribute(C, 3)); return g; })()]),
      legH: map(legH, [0, -1, 0, 0.13, 1, 0, 0, 0, 0, 0, 1, 0.06]), legF: map(legF, [0, -1, 0, 0.1, 1, 0, 0, 0, 0, 0, 1, 0]),
      tail: mergeGeometries([sweep([[0, 0.0, -0.06, 0.034, 0.034], [0, 0.0, -0.03, 0.05, 0.045], [0, 0.0, 0.02, 0.09, 0.056], [0, 0.002, 0.09, 0.145, 0.062], [0, 0.0, 0.18, 0.175, 0.062], [0, -0.004, 0.27, 0.165, 0.055], [0, -0.006, 0.34, 0.12, 0.044], [0, -0.004, 0.39, 0.06, 0.028], [0, 0, 0.42, 0.014, 0.01]],
        (t, a) => mix(mix(FAT, MEMB, 0.4 * vn(t * 9, Math.cos(a) * 3, Math.sin(a) * 3)), MEAT, 0.85 * (1 - ss(0.1, 0.24, t))), { seg: 24, open: [0, 1] }), organ(-0.055, -0.06, 0.05, 0.034, 0.026, 0.046, KID, 1), organ(0.05, -0.062, 0.075, 0.033, 0.026, 0.045, KID, 2), organ(0.0, -0.055, 0.135, 0.028, 0.016, 0.055, LIV, 3)]),
      shH: map(shH, [0, -1, 0, -0.52, 1, 0, 0, 0, 0, 0, 1, 0.05]), shF: map(shF, [0, -1, 0, -0.48, 1, 0, 0, 0, 0, 0, 1, -0.008]),   // כרע, לאורך x
      // בני המעיים: צינור אחד ארוך ומפותל. gut - בתוך הבזך (שוכב, רדיוס 0.2); gutH - תלוי מן היד
      gut: mergeGeometries([gutG((u) => { const a = u * 44, r = 0.045 + 0.12 * (0.5 + 0.5 * Math.sin(u * 23)); return [Math.cos(a) * r, 0.035 + 0.055 * u + 0.022 * Math.sin(u * 61), Math.sin(a) * r]; }, 0.026), organ(-0.05, 0.1, 0.03, 0.09, 0.034, 0.066, LIV, 11), organ(0.08, 0.085, -0.05, 0.075, 0.05, 0.06, mix(MEMB, BONE, 0.4), 12)]),
      gutH: gutG((u) => { const a = u * 34, r = 0.03 + 0.055 * Math.sin(Math.PI * Math.min(1, u * 1.25)); return [Math.cos(a) * r, -0.01 - 0.34 * u + 0.02 * Math.sin(u * 70), Math.sin(a) * r]; }, 0.024),
      breast: map(patch(ZB, ZN, W2, PI * 2 - W2, th * 1.2), [0, 0, 1, -0.15, 0, -1, 0, CY - 0.2, 1, 0, 0, 0]),
      flR: mergeGeometries([map(patch(ZR, ZN, -W2, -W1, th * 0.8), [0, 0, -1, 0.03, -1, 0, 0, -0.15, 0, 1, 0, -CY]), organ(-0.02, -0.075, -0.02, 0.13, 0.026, 0.1, LIV, 4), organ(0.07, -0.07, 0.05, 0.09, 0.024, 0.075, LIV, 5)]),
      flL: mergeGeometries([map(mergeGeometries([patch(ZR, ZN, W1, W2, th * 0.8), patch(ZR, ZN, -W1, W1, th * 1.3)]), [0, 0, 1, -0.03, 1, 0, 0, -0.15, 0, 1, 0, -CY]), organ(-0.06, -0.07, 0.0, 0.105, 0.014, 0.042, SPL, 6)]),
      neck: (() => {
        const G = [parts.neck.clone()]; for (const sd of [-1, 1]) for (const z of [0.3, 0.345]) { const R7 = []; for (let k = 0; k <= 9; k++) { const p = P(z - 0.012 * k, sd * lp(0.42, 1.75, k / 9), 0.014); R7.push([p[0], p[1], p[2], 0.012 * (1 - 0.25 * k / 9), 0.017 * (1 - 0.25 * k / 9)]); } G.push(sweep(R7, (t, a) => mix(BONE, MEAT, 0.3 + 0.35 * Math.cos(a)), { seg: 8, ux: [0, 0, 1], plain: true })); }
        const Lk = Math.hypot(0.31, 0.275), c7 = 0.275 / Lk, s7 = 0.31 / Lk;   // ציר הצוואר - אל x
        const g = map(mergeGeometries(G), [0, s7, c7, -(s7 * (CY + 0.12) + c7 * 0.5), 0, c7, -s7, -(c7 * (CY + 0.12) - s7 * 0.5), -1, 0, 0, 0]);
        const pipe = []; for (let k = 0; k <= 34; k++) { const u = k / 34; pipe.push([0.21 - 0.46 * u, -0.085 - 0.03 * Math.sin(u * 3.1) - 0.02 * u, 0.012 * Math.sin(u * 5), 0.0165 + 0.003 * (k % 2), 0.0165 + 0.003 * (k % 2)]); }
        return mergeGeometries([g, sweep(pipe, () => mix(BONE, MEMB, 0.45), { seg: 10, ux: [0, 0, 1], plain: true }), organ(-0.16, -0.15, 0.06, 0.1, 0.045, 0.05, LUNG, 7), organ(-0.15, -0.15, -0.06, 0.105, 0.045, 0.05, LUNG, 8), organ(-0.1, -0.185, 0.0, 0.05, 0.036, 0.034, mix(MEAT, DEEP, 0.4), 9)]);
      })()
    };
    // ---- החומר: סיבי השריר (לאורך), ברק של לחות
    const cv = document.createElement("canvas"); cv.width = cv.height = 256; const c = cv.getContext("2d"); c.fillStyle = "#f4efe9"; c.fillRect(0, 0, 256, 256); let q = 4177; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647;
    for (let k = 0; k < 520; k++) { c.strokeStyle = rn() < 0.6 ? "#b98c84" : "#ffffff"; c.globalAlpha = 0.1 + 0.22 * rn(); c.lineWidth = 0.5 + 1.3 * rn(); const x = rn() * 256, y = rn() * 256, l = 20 + 70 * rn(), b = (rn() - 0.5) * 10; for (const [ox, oy] of [[0, 0], [256, 0], [-256, 0], [0, 256], [0, -256]]) { c.beginPath(); c.moveTo(x + ox, y + oy); c.quadraticCurveTo(x + ox + b, y + oy + l / 2, x + ox, y + oy + l); c.stroke(); } }
    for (let k = 0; k < 60; k++) { c.fillStyle = "#fffaf0"; c.globalAlpha = 0.25 + 0.3 * rn(); c.beginPath(); c.ellipse(rn() * 256, rn() * 256, 0.8 + 2 * rn(), 2 + 7 * rn(), 0, 0, 6.283); c.fill(); }
    c.globalAlpha = 1; const tx = new CanvasTexture(cv); tx.wrapS = tx.wrapT = RepeatWrapping; tx.colorSpace = SRGBColorSpace; tx.anisotropy = 4;
    const mat = new MeshStandardMaterial({ vertexColors: true, map: tx, bumpMap: tx, bumpScale: 0.7, roughness: 0.4, metalness: 0, side: DoubleSide });
    return tm_carcass0 = { mat, parts, whole: mergeGeometries(Object.values(parts)), head, legF, legH, shF, shH, limb };
  }
  // הטלה המופשט, במבנה של lambKit.build(): { g, body, head, legs[4] } - באותם מפרקים. parts - שהגוף יהיה חלקים־חלקים (b.P[שם]); sh - הכרעיים (ארבעה)
  function tm_carcassBuild(LK, o) {
    const K = tm_carcass(), b0 = LK.build(), g = new Group(), body = new Group(), m = (o && o.mat) || K.mat, mesh = (q) => { const x = new Mesh(q, m); x.castShadow = x.receiveShadow = true; x.userData.noPick = true; return x; }, out = { g, body, head: new Group(), legs: [], P: {}, sh: [] };
    g.add(body); out.head.position.copy(b0.head.position); out.head.add(mesh(K.head)); body.add(out.head);
    if (o && o.parts) for (const k in K.parts) body.add(out.P[k] = mesh(K.parts[k])); else body.add(out.P.whole = mesh(K.whole));
    b0.legs.forEach((l, i) => { const L = new Group(); L.position.copy(l.position); L.add(mesh(i < 2 ? K.legF : K.legH)); const s = mesh(i < 2 ? K.shF : K.shH); L.add(s); out.sh.push(s); body.add(L); out.legs.push(L); });
    return out;
  }
  // העור הנמשך מטה: בקו החיתוך הוא נהפך ותלוי סביב הגוף, צדו הפנימי לחוץ. S.at(cut) - לפי מישור החיתוך של הצמר (גובה בעולם); body - הגוף שבצמרו
  function tm_hideSkirt(body) {
    const N = 44, M = 9, pos = new Float32Array((N + 1) * (M + 1) * 3), col = new Float32Array(pos.length), uv = new Float32Array((N + 1) * (M + 1) * 2), idx = [], cA = new Color(0xe3bdae), cB = new Color(0xc98f80), cW = new Color(0xeee5d4), c = new Color();
    const R = [0.8, 0.93, 1.05, 1.1, 1.12, 1.125, 1.13, 1.13, 1.12, 1.09], Z = [0.0, -0.022, -0.012, 0.015, 0.05, 0.085, 0.12, 0.15, 0.172, 0.18];
    for (let i = 0; i <= M; i++) for (let j = 0; j <= N; j++) { const q = i * (N + 1) + j, a = j / N * Math.PI * 2, w = i / M, hem = Math.sin(a * 5 + 0.6) * 0.5 + Math.sin(a * 11 + 2) * 0.3, r = R[i] * (1 + 0.035 * w * hem); pos[q * 3] = Math.cos(a) * r; pos[q * 3 + 1] = Math.sin(a) * r; pos[q * 3 + 2] = Z[i] * (1 + 0.16 * w * hem); c.copy(cA).lerp(cB, 0.35 + 0.35 * Math.sin(a * 7 + i * 1.3)); if (i > 7) c.lerp(cW, (i - 7) / 2); col[q * 3] = c.r; col[q * 3 + 1] = c.g; col[q * 3 + 2] = c.b; uv[q * 2] = j / N * 3; uv[q * 2 + 1] = w; }
    for (let i = 0; i < M; i++) for (let j = 0; j < N; j++) { const A = i * (N + 1) + j, B = A + N + 1; idx.push(A, B, A + 1, A + 1, B, B + 1); }
    const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(pos, 3)); g.setAttribute("color", new BufferAttribute(col, 3)); g.setAttribute("uv", new BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = new Mesh(g, new MeshStandardMaterial({ vertexColors: true, roughness: 0.62, side: DoubleSide })); m.castShadow = true; m.visible = false; m.userData.noPick = true; body.add(m);
    // [z, אמצע הגובה, חצי רוחב, חצי עומק] של הטלה בצמרו: מן הירכיים אל הצוואר
    const T = [[-0.6, 0.71, 0.2, 0.17], [-0.5, 0.76, 0.225, 0.2], [-0.4, 0.82, 0.25, 0.25], [-0.2, 0.845, 0.262, 0.262], [0.0, 0.83, 0.268, 0.277], [0.16, 0.82, 0.262, 0.295], [0.3, 0.815, 0.25, 0.3], [0.42, 0.825, 0.215, 0.28], [0.5, 0.9, 0.175, 0.225]];
    return { m, at(y) {
      const e = body.matrixWorld.elements, z = Math.abs(e[9]) > 1e-5 ? (y - e[13] - e[5] * 0.83) / e[9] : 9; m.visible = z > -0.58 && z < 0.46; if (!m.visible) return;
      let i = 0; while (i < T.length - 2 && z > T[i + 1][0]) i++; const a = T[i], b = T[i + 1], u = Math.max(0, Math.min(1, (z - a[0]) / (b[0] - a[0]))), L = (k) => a[k] + (b[k] - a[k]) * u, k7 = Math.min(1, (z + 0.58) / 0.1, (0.46 - z) / 0.08);
      m.position.set(0, L(1), z); m.scale.set(L(2) * 0.985, L(3) * 0.985, Math.max(0.05, k7));
    } };
  }
  // ===== CARCASS_702 END
