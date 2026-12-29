  // HOUSES: sheni
  // ===== PROP_702 (מעבר על כל האלמנטים, 29.12.2026): חפצים קטנים של ההדגמות שעוד היו קופסה, כדור או חרוט: גזרי העצים, האבן שהשומר יושב עליה, הבגד שנפל, המקל, הרצועות וקורט המלח.
  // המקום והמידה - כמו שהיו; הצורה והגוון - בחירת מודל
  const tm_PK = {};
  // ״גזיר״: לוח אמה על אמה (זבחים סב:), מבוקע: סיבים לאורכו, קליפה בשני צדיו, ושני קצותיו חתוכים. w (x) - לאורך הסיבים
  function tm_gezirG(w, h, d) {
    const NX = 14, NZ = 12, P = [], C = [], U = [], I = []; const wob = (x, z, s) => 0.011 * Math.sin(z * 17 + s) + 0.006 * Math.sin(z * 41 + x * 2.1 + s * 2) + 0.007 * Math.sin(x * 5 + s * 3);
    const zS = (x, q) => q * (d / 2 - 0.02 - 0.022 * (0.5 + 0.5 * Math.sin(x * 6.3 + q)) - 0.01 * Math.sin(x * 15 + q * 2)); const add = (x, y, z, c, u, v) => { P.push(x, y, z); C.push(...c); U.push(u, v); return P.length / 3 - 1; };
    for (const q of [1, -1]) { const b = P.length / 3; for (let i = 0; i <= NX; i++) for (let j = 0; j <= NZ; j++) { const x = (i / NX - 0.5) * w, z = (zS(x, 1) - zS(x, -1)) * (j / NZ) + zS(x, -1), k = 0.93 + 0.07 * Math.sin(z * 33 + 1.7 * Math.sin(x * 4)); add(x, q * h / 2 + wob(x, z, q), z, [k, k, k], x * 0.55, z * 0.9 + (q > 0 ? 0 : 0.37)); }
      for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { const a = b + i * (NZ + 1) + j, c = a + NZ + 1; if (q > 0) I.push(a, a + 1, c, c, a + 1, c + 1); else I.push(a, c, a + 1, a + 1, c, c + 1); } }
    for (const q of [1, -1]) { const b = P.length / 3; for (let i = 0; i <= NX; i++) for (let j = 0; j <= 4; j++) { const x = (i / NX - 0.5) * w, t = j / 4, z = zS(x, q), y = (0.5 - t) * h + (j === 0 ? wob(x, z, 1) : j === 4 ? wob(x, z, -1) : 0), k = 0.34 + 0.1 * Math.sin(x * 23 + j * 1.9); add(x, y, z + q * 0.02 * Math.sin(Math.PI * t), [k * 1.05, k * 0.92, k * 0.8], x * 0.8, t * 0.2); }
      for (let i = 0; i < NX; i++) for (let j = 0; j < 4; j++) { const a = b + i * 5 + j, c = a + 5; if (q > 0) I.push(a, a + 1, c, c, a + 1, c + 1); else I.push(a, c, a + 1, a + 1, c, c + 1); } }
    for (const q of [1, -1]) { const b = P.length / 3; for (let j = 0; j <= NZ; j++) for (let k = 0; k < 2; k++) { const x = q * w / 2, z = (zS(x, 1) - zS(x, -1)) * (j / NZ) + zS(x, -1), s = 1.12 + 0.08 * Math.sin(z * 60); add(x + q * 0.006 * Math.sin(z * 40), (k ? -1 : 1) * h / 2 + wob(x, z, k ? -1 : 1), z, [s, s * 0.95, s * 0.86], z * 0.9, k * 0.09); }
      for (let j = 0; j < NZ; j++) { const a = b + j * 2; if (q > 0) I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); else I.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("color", new Float32BufferAttribute(C, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  function tm_gezirM() {
    if (tm_PK.gz) return tm_PK.gz; const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"); let q = 4711; const r = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
    x.fillStyle = "#c79c66"; x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 210; i++) { const y = r() * 256, a = 2 + 5 * r(), f = r() * 6.28; x.strokeStyle = r() < 0.62 ? "#8d6236" : "#e4c290"; x.globalAlpha = 0.16 + 0.3 * r(); x.lineWidth = 0.6 + 1.8 * r(); x.beginPath(); for (let u = 0; u <= 256; u += 16) { const v = y + a * Math.sin(u * Math.PI / 128 + f); if (u) x.lineTo(u, v); else x.moveTo(u, v); } x.stroke(); }
    for (let i = 0; i < 3; i++) { const X = 30 + r() * 190, Y = 30 + r() * 190; for (let k = 5; k > 0; k--) { x.globalAlpha = 0.4; x.strokeStyle = "#6e4722"; x.lineWidth = 1.2; x.beginPath(); x.ellipse(X, Y, 3.4 * k, 1.7 * k, 0, 0, 6.2832); x.stroke(); } }
    x.globalAlpha = 1; const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; t.anisotropy = 4;
    return (tm_PK.gz = new MeshStandardMaterial({ map: t, bumpMap: t, bumpScale: 1.1, roughness: 0.88, vertexColors: true }));
  }
  // אבן מסותתת גס: שפות שבורות ופנים לא ישרות. y 0 - תחתיתה
  function tm_hewnG(w, h, d, seed) {
    const g = new BoxGeometry(w, h, d, 7, 6, 6), P = g.attributes.position, U = g.attributes.uv, s = (seed || 1) * 5.13, R = Math.min(w, h, d) * 0.15, H = [w / 2, h / 2, d / 2], v = new Vector3(), c = new Vector3();
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i); c.set(Math.max(-H[0] + R, Math.min(H[0] - R, v.x)), Math.max(-H[1] + R, Math.min(H[1] - R, v.y)), Math.max(-H[2] + R, Math.min(H[2] - R, v.z)));
      const o = v.clone().sub(c), L = o.length(); if (L > 1e-5) v.copy(c).addScaledVector(o, R / L * (0.82 + 0.18 * Math.min(1, L / R)));
      const n = tm_rockN(v.x * 5 + s, v.y * 5, v.z * 5 - s) * 0.02 + tm_rockN(v.x * 12, v.y * 12 + s, v.z * 12) * 0.008, l = v.length() || 1; v.multiplyScalar(1 + n / l * 1.4); if (v.y < -H[1] + 0.02) v.y = -H[1];
      P.setXYZ(i, v.x, v.y + h / 2, v.z);
    }
    for (let i = 0; i < U.count; i++) U.setXY(i, U.getX(i) * Math.max(w, d) * 0.7, U.getY(i) * Math.max(h, d) * 0.7); g.computeVertexNormals(); return g;
  }
  // CURB_702 (29.12.2026): חוליה של מדורה או של בור - אבנים מסותתות זו ליד זו במעגל, כל אחת מעט אחרת (עד כאן טבעת עגולה וחלקה, כאבוב). R - רדיוס האמצע, h - גובה, d - עובי, n - מספר האבנים; תחתיתה ב־y 0
  function tm_curbG(R, h, d, n, seed) {
    const L = [], f = (k) => { const q = Math.sin(k * 127.1 + (seed || 1) * 311.7) * 43758.5453; return q - Math.floor(q); };
    for (let i = 0; i < n; i++) { const a = (i + 0.12 * (f(i) - 0.5)) / n * Math.PI * 2; L.push(tm_hewnG(Math.PI * 2 * R / n * 1.0, h * (0.92 + 0.16 * f(i + 40)), d * (0.94 + 0.12 * f(i + 80)), (seed || 1) + i).rotateY(-(a + Math.PI / 2) + 0.05 * (f(i + 9) - 0.5)).translate(Math.cos(a) * R, 0, Math.sin(a) * R)); }
    return mergeGeometries(L);
  }
  // בגד שנפל בערמה: קפלים גבוהים ונמוכים סביב מרכז, ושוליים שנגררים על הרצפה. r - רדיוס, h - גובה
  function tm_heapClothG(r, h, seed) {
    const NR = 22, NA = 72, P = [], U = [], I = [], s = (seed || 1) * 2.37;
    for (let i = 0; i <= NR; i++) for (let j = 0; j <= NA; j++) {
      const u = i / NR, a = j / NA * Math.PI * 2, e = 1 + 0.2 * Math.sin(2 * a + s) + 0.11 * Math.sin(3 * a - s * 2) + 0.05 * Math.sin(7 * a + s) * u, x = Math.cos(a) * r * u * e, z = Math.sin(a) * r * 0.78 * u * e;
      const rg = Math.abs(Math.sin(2.5 * a + 5.2 * u + s + 1.1 * Math.sin(a * 2 + s))), rg2 = Math.abs(Math.sin(4.2 * a - 8.5 * u + 2 * s)), body = Math.pow(Math.max(0, 1 - u * u), 0.6);
      const y = h * body * (0.34 + 0.46 * Math.pow(1 - rg, 1.5) + 0.28 * Math.pow(1 - rg2, 1.7)) + (u < 1 ? 0.012 + 0.03 * (1 - u) + 0.035 * Math.pow(1 - rg, 2) * Math.min(1, (1 - u) * 7) : 0.004);
      P.push(x, y, z); U.push(x * 1.1, z * 1.1);
    }
    for (let i = 0; i < NR; i++) for (let j = 0; j < NA; j++) { const a = i * (NA + 1) + j, b = a + NA + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  // מקל: ענף מקולף, מעט עקום, ובו בליטות של ענפים שנחתכו; ציר y, מרכזו ב־0
  function tm_staffG(L, r, seed) {
    const g = new CylinderGeometry(r * 0.86, r, L, 11, 26), P = g.attributes.position, s = (seed || 1) * 1.9, K = [[-0.31, 0.7], [-0.06, 3.9], [0.21, 5.4], [0.38, 2.2]];
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), u = y / L, a = Math.atan2(z, x); let k = 1 + 0.05 * Math.sin(a * 3 + u * 9 + s); for (const [q, b] of K) k += 0.42 * Math.exp(-Math.pow((u - q) * L / (r * 1.5), 2)) * Math.pow(Math.max(0, Math.cos(a - b - s)), 3);
      P.setXYZ(i, x * k + 0.02 * Math.sin(u * 5.1 + s) * L * 0.35, y, z * k + 0.016 * Math.sin(u * 7.3 + 2 * s) * L * 0.35); }
    g.computeVertexNormals(); return g;
  }
  // רצועת עור רכה: מן הראש (0) ולמעלה L, ונוטה ונשמטת. w - רוחב, bend - כמה היא נופלת הצדה
  function tm_strapG(L, w, t, bend, seed) {
    const N = 16, P = [], I = [], s = (seed || 1) * 2.1; for (let i = 0; i <= N; i++) { const u = i / N, y = L * (u - 0.32 * bend * u * u), x = bend * L * 0.75 * u * u + 0.012 * Math.sin(u * 7 + s), z = 0.03 * Math.sin(u * 5 + s) * u, k = w * (1 - 0.35 * u * u) / 2; for (const [a, b] of [[-k, t / 2], [k, t / 2], [k, -t / 2], [-k, -t / 2]]) P.push(x + b, y, z + a); }
    for (let i = 0; i < N; i++) for (let j = 0; j < 4; j++) { const a = i * 4 + j, b = i * 4 + (j + 1) % 4; I.push(a, b, a + 4, b, b + 4, a + 4); } const e = N * 4; I.push(e, e + 1, e + 2, e, e + 2, e + 3);
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("uv", new Float32BufferAttribute(new Array(P.length / 3 * 2).fill(0.5), 2)); g.setIndex(I); const q = g.toNonIndexed(); q.computeVertexNormals(); return q;
  }
  // קורט מלח: גרגרים זה על זה, n גרגרים ברדיוס r
  function tm_pinchG(r, n, seed) { const G = []; let q = (seed || 1) * 7919 + 3; const rn = () => (q = (q * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) { const a = rn() * 6.2832, d = r * Math.sqrt(rn()), k = r * (0.13 + 0.14 * rn()); G.push(new BoxGeometry(k, k * 0.9, k * 1.1).rotateX(rn() * 3).rotateY(rn() * 3).translate(Math.cos(a) * d, k * 0.4 + r * 0.75 * (1 - d / r) * rn(), Math.sin(a) * d)); } return tm_mgI(G); }
  // עשן קצר (קטורת או לבונה שניתנה על האש): כמה תפיחות רכות שעולות, מתרחבות ונמוגות. set(u, x, y, z, H) - u מ־0 עד 1; H - כמה אמות הוא עולה. הצורה - בחירת מודל
  const tm_puffTex = () => {
    if (tm_puffTex.t) return tm_puffTex.t;
    const n = 128, c = document.createElement("canvas"); c.width = c.height = n; const x = c.getContext("2d"), I = x.createImageData(n, n);
    const h = (a, b) => { const q = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return q - Math.floor(q); }, vn = (a, b) => { const i = Math.floor(a), j = Math.floor(b), f = a - i, g = b - j, s = (q) => q * q * (3 - 2 * q), m = (p, q, r) => p + (q - p) * r; return m(m(h(i, j), h(i + 1, j), s(f)), m(h(i, j + 1), h(i + 1, j + 1), s(f)), s(g)); };
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const u = (i + 0.5) / n * 2 - 1, v = (j + 0.5) / n * 2 - 1, r = Math.hypot(u, v), k = 0.55 * vn(i / 17, j / 17) + 0.3 * vn(i / 8 + 9, j / 8) + 0.15 * vn(i / 4, j / 4 + 5), e = Math.max(0, 1 - r / (0.62 + 0.36 * k)), q = (j * n + i) * 4, g = 200 + 45 * k; I.data[q] = I.data[q + 1] = I.data[q + 2] = g; I.data[q + 3] = 255 * Math.min(1, e * 1.7) * (0.45 + 0.55 * k); }
    x.putImageData(I, 0, 0); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return (tm_puffTex.t = t);
  };
  const tm_puffs = (par, N) => {
    const L = []; for (let i = 0; i < (N || 7); i++) { const s = new Sprite(new SpriteMaterial({ map: tm_puffTex(), color: 0xb4aea3, transparent: true, opacity: 0, depthWrite: false, rotation: i * 1.9 })); s.userData.noPick = true; s.visible = false; par.add(s); L.push(s); }
    return { L, set: (u, x, y, z, H) => { const n = L.length; L.forEach((s, i) => { const b = i / n * 0.45, k = (u - b) / (1 - b); s.visible = k > 0 && k < 1; if (!s.visible) return; const a = Math.sin(Math.PI * Math.min(1, k * 1.15)), w = 0.5 + 2.6 * k; s.position.set(x + Math.sin(i * 2.4) * 0.22 * (0.4 + k), y + 0.2 + k * (H || 6), z + Math.cos(i * 2.4) * 0.22 * (0.4 + k)); s.scale.set(w, w, 1); s.material.opacity = 0.6 * Math.max(0, a); s.material.rotation = i * 1.9 + k * 0.5; }); } };
  };
