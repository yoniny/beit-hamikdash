  // HOUSES: sheni
  // ===== FRUIT_KIT_702 (shared/frag/fruit-kit.js): פירות הביכורים, כל אחד גוף אחד וצבעו בקודקודיו. עד כאן היו בתוך הדגמת הביכורים (BIK_FRUIT_487), ובתצוגת הכלים - כדורים.
  // הצורות, המידות והגוונים - בחירת מודל. הראש (העוקץ) - אל +y; האשכול יורד אל -y
  //   tm_fruits() -> { mat, pom(r, צבע), fig(s, למטה, בצוואר), grapes(רדיוס הענב, שורות, צבע, זרע), olive(צבע), date(צבע) }
  function tm_fruits() {
    if (tm_fruits.K) return tm_fruits.K;
    const c0 = new Color(), hs = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5; return s - Math.floor(s); }, cl = (v) => Math.max(0, Math.min(1, v));
    const mix = (a, b, u) => new Color(a).lerp(new Color(b), cl(u)), ns = (x, y, z, f) => 0.5 + 0.5 * Math.sin(x * f + 1.3 * Math.sin(z * f * 0.8)) * Math.cos(y * f * 0.9 + Math.sin(x * f * 0.6));
    // צביעה: fn(x, y, z) -> Color; בלי uv
    const tint = (g, fn) => { const P = g.attributes.position, a = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) { const c = typeof fn === "function" ? fn(P.getX(i), P.getY(i), P.getZ(i)) : c0.set(fn); a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute("color", new Float32BufferAttribute(a, 3)); if (g.attributes.uv) g.deleteAttribute("uv"); return g; };
    const bend = (g, fn) => { const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const q = fn(P.getX(i), P.getY(i), P.getZ(i)); P.setXYZ(i, q[0], q[1], q[2]); } g.computeVertexNormals(); return g; };
    const lathe = (pr, seg) => new LatheGeometry(pr.map(([x, y]) => new Vector2(x, y)), seg);
    const K = {
      mat: new MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 0.42 }),
      // רימון: גוף עגול שיש בו מעט צלעות, קליפה אדומה ובה כתמים צהבהבים, ונזר בעל שישה עלים שנוטים החוצה
      pom: (r, c) => {
        const b = tint(bend(new SphereGeometry(r, 26, 18), (x, y, z) => { const a = Math.atan2(z, x), e = Math.sqrt(Math.max(0, 1 - (y / r) ** 2)), k = 1 + 0.035 * e * Math.cos(6 * a); return [x * k, y * 0.9 * (y > 0 ? 1 - 0.06 * (y / r) ** 6 : 1), z * k]; }), (x, y, z) => mix(mix(c, 0xd98a4a, 0.55 * cl(ns(x / r, y / r, z / r, 3.1) * 1.6 - 0.95)), 0x6e1218, 0.55 * cl(-y / r) + 0.18 * hs(Math.round(x * 900), Math.round(z * 900)) * 0.5));
        const P = [b, tint(lathe([[r * 0.34, r * 0.8], [r * 0.25, r * 0.93], [r * 0.21, r * 1.02], [r * 0.25, r * 1.1], [r * 0.2, r * 1.09], [r * 0.1, r * 0.98], [0.0005, r * 0.96]], 14), (x, y) => mix(0x8a2a22, 0xb0643a, (y / r - 0.8) * 2))];
        for (let k = 0; k < 6; k++) P.push(tint(new ConeGeometry(r * 0.115, r * 0.36, 6).scale(1, 1, 0.36).translate(0, r * 0.16, 0).rotateX(0.5).translate(0, r * 1.06, r * 0.2).rotateY(k / 6 * Math.PI * 2), (x, y) => mix(0x9a3a26, 0xc48a52, (y / r - 1.05) * 2.6)));
        return mergeGeometries(P); },
      // תאנה: רחבה למטה וצרה אל צווארה, פסים בהירים לאורכה, ועוקץ מעוקל
      fig: (s, a0, a1) => {
        const pr = [[0.0005, 0], [0.28, 0.005], [0.55, 0.035], [0.82, 0.13], [0.97, 0.26], [1, 0.38], [0.93, 0.52], [0.74, 0.67], [0.5, 0.8], [0.32, 0.9], [0.22, 0.97], [0.0005, 1]].map(([x, y]) => [x * 0.046 * s, y * 0.1 * s]);
        const g = bend(lathe(pr, 24), (x, y, z) => { const a = Math.atan2(z, x), e = Math.sin(Math.PI * cl(y / (0.1 * s))), k = 1 - 0.035 * e * Math.pow(Math.abs(Math.cos(a * 6)), 8); return [x * k, y, z * k]; });
        return mergeGeometries([tint(g, (x, y, z) => { const u = y / (0.1 * s), a = Math.atan2(z, x); return mix(mix(a0, a1, u * 1.25 - 0.3), a1, 0.4 * Math.pow(Math.abs(Math.cos(a * 6)), 10) * Math.sin(Math.PI * cl(u))); }),
          tint(new CylinderGeometry(0.0038 * s, 0.0062 * s, 0.026 * s, 7, 3).translate(0, 0.108 * s, 0), 0x7d6a38)]); },
      // אשכול: ענבים עגולים־מאורכים בטבעות שהולכות וצרות, עמומים מעט, והעוקץ למעלה
      grapes: (br, rows, c, seed) => {
        let q2 = seed; const r2 = () => (q2 = (q2 * 1664525 + 1013904223) >>> 0) / 4294967296, P = [];
        for (let j = 0; j < rows; j++) { const ring = Math.max(1, Math.round((rows - j) * 1.15)), R0 = br * 1.15 * (rows - j) / 2.2, y = -j * br * 1.55;
          for (let k = 0; k < ring; k++) { const a = k / ring * Math.PI * 2 + j * 0.7 + 0.2 * r2(), bl = r2(), s = br * (0.9 + r2() * 0.22); P.push(tint(new SphereGeometry(s, 10, 8).scale(1, 1.14, 1), (x, y9) => mix(mix(c, 0x120812, 0.35 * cl(-y9 / s)), 0xb7aec4, 0.1 + 0.16 * bl * cl(0.3 + y9 / s))).translate(Math.cos(a) * R0, y + (r2() - 0.5) * br * 0.3, Math.sin(a) * R0)); } }
        P.push(tint(new CylinderGeometry(br * 0.16, br * 0.24, br * 3.4, 6).translate(0, br * 2.1, 0), 0x6b5a32), tint(new CylinderGeometry(br * 0.13, br * 0.13, br * 1.7, 6).rotateZ(Math.PI / 2).translate(0, br * 3.6, 0), 0x6b5a32));
        return mergeGeometries(P); },
      // זית: ביצי, קצהו מחודד מעט, ועוקץ קטן
      olive: (c) => mergeGeometries([tint(bend(new SphereGeometry(0.019, 12, 10), (x, y, z) => { const k = 1 - 0.1 * cl(-y / 0.019); return [x * k, y * 1.4, z * k]; }), (x, y, z) => mix(c, 0xb9b46a, 0.3 * cl(ns(x * 60, y * 60, z * 60, 2.3) * 1.5 - 0.9))), tint(new CylinderGeometry(0.0016, 0.0022, 0.012, 5).translate(0, 0.031, 0), 0x6b5a32)]),
      // תמר: ארוך, חום־דבש, קליפתו מקומטת לאורכו, ועליו כיפת העוקץ
      date: (c) => mergeGeometries([tint(bend(new SphereGeometry(0.021, 16, 12), (x, y, z) => { const a = Math.atan2(z, x), k = 1 - 0.07 * Math.pow(Math.abs(Math.sin(a * 5 + y * 60)), 3); return [x * k, y * 2, z * k]; }), (x, y, z) => mix(c, 0x3f1c0a, 0.55 * Math.pow(Math.abs(Math.sin(Math.atan2(z, x) * 5 + y * 60)), 3))), tint(new CylinderGeometry(0.007, 0.0095, 0.006, 8).translate(0, 0.041, 0), 0xb08a4e)])
    };
    return (tm_fruits.K = K);
  }
  // ===== FRUIT_KIT_702 END
