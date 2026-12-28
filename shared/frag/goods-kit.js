  // HOUSES: sheni
  // ===== GOODS_702 (shared/frag/goods-kit.js) - שקים, צרורות, סוככים, בגדים תלויים, ספסלים, קש ועורות. יוני, 28.12.2026, 11:05: ״אני רוצה עוד!״ (אלמנטים שעוד אינם טבעיים).
  // עד כאן: קוביות, כדורים ולוחות חלקים. המקום, הגודל, הצבע והמספר - כמו שהיו; הצורה - בחירת מודל
  // גוף מטבעות: prof - [רדיוס, גובה] מלמטה למעלה; f(זווית, u, i) - כופל הרדיוס; shape(p) - עיוות אחרון. ← גאומטריה חלקה, בלי תפר
  function tm_ringBody(prof, n, f, shape, uvK) {
    const P = [], U = [], I = [], m = prof.length, K = uvK || [2, 2], S = [0]; for (let i = 1; i < m; i++) S.push(S[i - 1] + Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1])); const p = [0, 0, 0];
    for (let i = 0; i < m; i++) for (let j = 0; j <= n; j++) { const a = j / n * Math.PI * 2, r = prof[i][0] * f(a, i / (m - 1), i); p[0] = Math.cos(a) * r; p[1] = prof[i][1]; p[2] = Math.sin(a) * r; if (shape) shape(p, a, i / (m - 1)); P.push(p[0], p[1], p[2]); U.push(j / n * K[0], S[i] * K[1]); }
    for (let i = 0; i < m - 1; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
    const N = g.attributes.normal; for (let i = 0; i < m; i++) { const a = i * (n + 1), b = a + n, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); } return g;
  }
  const tm_sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  // שק קשור: כרס ששוקעת על הקרקע, קמטים אל הצוואר, חבל, ופה פרוע. r - רדיוס, h - גובה. ← { body, rope }
  function tm_sackG(seed, r, h, flat) {
    const s = seed * 2.37, k = [[0.02, 0.012], [0.62, 0], [0.9, 0.05], [1.02, 0.17], [1.06, 0.32], [1.03, 0.48], [0.94, 0.61], [0.76, 0.72], [0.47, 0.8], [0.26, 0.845], [0.21, 0.868], [0.24, 0.892], [0.35, 0.935], [0.46, 0.985], [0.42, 1], [0.2, 0.95], [0.02, 0.93]].map(([a, b]) => [a * r, b * h]), L = 0.1 * (hash(s) - 0.5), D = 0.08 * (hash(s + 3) - 0.5);
    const shape = (p) => { const t = p[1] / h; p[0] += L * h * t * t; p[2] = p[2] * (flat || 0.84) + D * h * t * t; if (p[1] < 0.02 * h) p[1] = 0.004; };
    const body = tm_ringBody(k, 30, (a, u, i) => 1 + (i < 8 ? 0.045 * Math.sin(2 * a + s) + 0.035 * Math.sin(3 * a + s * 1.7) + 0.022 * Math.sin(5 * a + s * 2.3 + i) : 0) + 0.13 * tm_sm(0.38, 0.6, u) * Math.cos(9 * a + 1.3 * Math.sin(2 * a + s)) * (i > 10 ? 1.3 : 1), shape, [r * 5, 3]);
    const rope = [0, 1].map((q) => new TorusGeometry(0.225 * r, 0.035 * r + 0.012, 6, 16).rotateX(Math.PI / 2 + 0.1 * (q - 0.5)).scale(1, 1, flat || 0.84).translate(L * h * 0.75, h * (0.86 + 0.018 * q), D * h * 0.75)); return { body, rope: tm_mgI(rope) };
  }
  // בד גס: שתי וערב
  function tm_burlap(o) {
    const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"); x.fillStyle = "#b99c6c"; x.fillRect(0, 0, 128, 128); let q = 5521; const r = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
    for (let i = 0; i < 128; i += 4) for (let j = 0; j < 128; j += 4) { const up = ((i + j) / 4) % 2, l = (up ? 24 : -22) + (r() - 0.5) * 34; x.fillStyle = "rgba(" + (l > 0 ? "255,240,205," : "60,40,16,") + (Math.abs(l) / 110).toFixed(3) + ")"; if (up) x.fillRect(i, j + 0.5, 4.4, 3); else x.fillRect(i + 0.5, j, 3, 4.4); }
    const mk = (srgb) => { const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; if (srgb) t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t; }; return new MeshStandardMaterial(Object.assign({ map: mk(true), bumpMap: mk(false), bumpScale: 1.4, roughness: 1, side: DoubleSide }, o || {}));
  }
  // צרור של בד: ארבע הכנפות נאספות לקשר בראשו
  function tm_bundleG(seed, r) {
    const s = seed * 3.1, k = [[0.02, 0.01], [0.66, 0], [0.93, 0.1], [1.03, 0.34], [0.95, 0.62], [0.68, 0.86], [0.32, 1.0], [0.17, 1.05], [0.15, 1.1], [0.24, 1.17], [0.36, 1.24], [0.3, 1.27], [0.03, 1.2]].map(([a, b]) => [a * r, b * r * 0.95]);
    const body = tm_ringBody(k, 40, (a, u, i) => 1 + 0.05 * Math.sin(2 * a + s) + 0.03 * Math.sin(3 * a + s * 1.9) + 0.16 * tm_sm(0.25, 0.6, u) * Math.cos(12 * a + Math.sin(3 * a + s)) + (i > 8 ? 0.75 * Math.cos(2 * a + s) : 0), (p, a, u) => { if (u > 0.72) p[1] += 0.1 * r * Math.cos(2 * a + s); }, [r * 4, 2.4]);
    return tm_mgI([body, new TorusGeometry(0.17 * r, 0.05 * r, 6, 14).rotateX(Math.PI / 2 + 0.15).translate(0, 1.02 * r, 0)]);
  }
  // סוכך של בד: תלוי מן הכותל (z 0) אל הרחוב (z L), שוקע בין החבלים, ובשפתו שוליים. ← { cloth, wood }: הבד; ומוטות התמיכה והקורה שבשפה
  function tm_awningG(W, L, a, seed) {
    const nx = 24, ny = 9, P = [], U = [], I = [], c = Math.cos(a), s = Math.sin(a), row = ny + 4;
    for (let i = 0; i <= nx; i++) { const u = i / nx, x = (u - 0.5) * W, bay = Math.pow(Math.abs(Math.sin(3 * Math.PI * u)), 0.8); for (let j = 0; j <= row - 1; j++) { const v = Math.min(1, j / ny), d = Math.max(0, j - ny) * 0.13, sag = 0.16 * bay * Math.sin(Math.PI * Math.min(1, v * 0.92 + 0.04)) + 0.012 * Math.sin(17 * u + 9 * v + seed); P.push(x + 0.02 * Math.sin(9 * v + u * 5), -s * L * v - sag - d, c * L * v + 0.035 * d / 0.39 * Math.sin(u * 34 + seed) + 0.02 * d); U.push(u * W / 1.6, (v * L + d) / 1.6); } }
    for (let i = 0; i < nx; i++) for (let j = 0; j < row - 1; j++) { const p = i * row + j, q = p + row; I.push(p, p + 1, q, q, p + 1, q + 1); }
    const cloth = new BufferGeometry(); cloth.setAttribute("position", new Float32BufferAttribute(P, 3)); cloth.setAttribute("uv", new Float32BufferAttribute(U, 2)); cloth.setIndex(I); cloth.computeVertexNormals();
    const rod = (x0, y0, z0, x1, y1, z1, r) => { const d = new Vector3(x1 - x0, y1 - y0, z1 - z0), l = d.length(); return new CylinderGeometry(r, r * 1.1, l, 8).applyQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize())).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); };
    const y1 = -s * L + 0.02, z1 = c * L, A = [rod(-W / 2 - 0.12, y1, z1, W / 2 + 0.12, y1, z1, 0.05)]; for (const x of [-W / 2 + 0.06, W / 2 - 0.06]) A.push(rod(x, y1 - 1.35, 0.02, x, y1, z1, 0.045), rod(x, 0.03, 0, x, y1 + 0.03, z1, 0.03)); return { cloth, wood: tm_mgI(A) };
  }
  // מרקם של בד ארוג ובו פסים, בגווני אפור (הצבע - של החומר)
  function tm_stripeTex(k) {
    const T = tm_stripeTex.T || (tm_stripeTex.T = {}); if (T[k]) return T[k]; const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d"); x.fillStyle = "#ffffff"; x.fillRect(0, 0, 256, 256); const S = [[[0, 40, 0.62], [128, 40, 0.62]], [[0, 18, 0.55], [30, 6, 0.55], [128, 18, 0.55], [158, 6, 0.55]], [[0, 96, 0.78], [104, 8, 0.5], [160, 8, 0.5]], [], [[20, 10, 0.6], [60, 10, 0.6], [148, 10, 0.6], [188, 10, 0.6]]][k % 5];
    for (const [p, w, v] of S) { x.fillStyle = "rgba(0,0,0," + (1 - v).toFixed(2) + ")"; x.fillRect(p, 0, w, 256); } let q = 911 + k; const r = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
    for (let i = 0; i < 256; i += 2) { x.fillStyle = "rgba(0,0,0," + (0.03 + 0.1 * r()).toFixed(3) + ")"; x.fillRect(i, 0, 1, 256); x.fillStyle = "rgba(0,0,0," + (0.02 + 0.08 * r()).toFixed(3) + ")"; x.fillRect(0, i, 256, 1); } for (let i = 0; i < 26; i++) { const g = x.createRadialGradient(0, 0, 0, 0, 0, 30 + 40 * r()); g.addColorStop(0, "rgba(40,30,10,0.09)"); g.addColorStop(1, "rgba(40,30,10,0)"); x.save(); x.translate(r() * 256, r() * 256); x.fillStyle = g; x.fillRect(-80, -80, 160, 160); x.restore(); }
    const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return (T[k] = t);
  }
  // בגד תלוי על חבל (y 0 - החבל): kind 0 - כותונת ושרווליה, 1 - יריעה מקופלת על החבל. w - רוחב, h - אורך
  function tm_garmentG(kind, w, h, seed) {
    const nx = 18, ny = 14, P = [], U = [], I = [], half = (v) => (kind ? 0.5 : v < 0.05 ? 0.5 : v < 0.3 ? 0.5 - 0.21 * tm_sm(0.22, 0.3, v) : 0.29 + 0.09 * (v - 0.3) / 0.7), fold = (u, v) => (0.02 + 0.055 * v) * Math.sin(u * 15 + seed) + 0.03 * v * Math.sin(u * 7 + seed * 2.1);
    for (const sd of [1, -1]) { const k0 = P.length / 3; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const v = j / ny, u = i / nx * 2 - 1, H = kind && sd < 0 ? h * 0.7 : h, sl = !kind ? 0.1 * h * Math.max(0, Math.abs(u) - 0.55) * (1 - v) : 0; P.push(u * half(v) * w, -v * H - sl - 0.012 * h * Math.sin(u * 3.1), sd * (0.028 + 0.05 * Math.sin(Math.PI * Math.min(1, v * 1.3)) * (1 - u * u * 0.6)) + fold(u, v)); U.push(u * half(v) * w / 1.6, v * h / 1.6); } for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = k0 + j * (nx + 1) + i, b = a + nx + 1; if (sd > 0) I.push(a, b, a + 1, a + 1, b, b + 1); else I.push(a, a + 1, b, a + 1, b + 1, b); } }
    const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  // ספסל של עץ: שני קרשי מושב, רגליים משולבות וקורה ביניהן. לאורך z; ראש המושב בגובה h
  function tm_benchG(len, d, h) {
    const G = [], n = Math.max(2, Math.round(len / 2.1)), m = d > 0.5 ? 2 : 1; for (let i = 0; i < m; i++) G.push(tm_plank(d / m - 0.018, 0.1, len).translate((i - (m - 1) / 2) * d / m, h - 0.05, 0));
    for (let i = 0; i < n; i++) { const z = (i / (n - 1) - 0.5) * (len - 0.62); for (const q of [-1, 1]) G.push(tm_plank(0.1, h - 0.06, 0.16).rotateZ(q * 0.11).translate(q * (d / 2 - 0.09 + 0.02), (h - 0.1) / 2, z)); G.push(tm_plank(d - 0.08, 0.1, 0.12).translate(0, h - 0.16, z), tm_plank(d - 0.14, 0.08, 0.07).translate(0, h * 0.32, z)); } G.push(tm_plank(0.07, 0.09, len - 0.55).translate(0, h * 0.32 + 0.02, 0)); return tm_mgI(G);
  }
  // מצע של קש: מרקם של גבעולים, ומעליו גבעולים פזורים
  function tm_strawM() {
    if (tm_strawM.M) return tm_strawM.M; const c = document.createElement("canvas"); c.width = c.height = 512; const x = c.getContext("2d"); x.fillStyle = "#a88844"; x.fillRect(0, 0, 512, 512); let q = 3131; const r = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296, col = ["#d9bd74", "#c7a657", "#e6cf8e", "#a98640", "#8f6f33", "#d0b064"];
    for (let i = 0; i < 5200; i++) { const X = r() * 512, Y = r() * 512, a = r() * 6.28, l = 12 + r() * 34, dx = Math.cos(a) * l, dy = Math.sin(a) * l; x.strokeStyle = col[(r() * 6) | 0]; x.globalAlpha = 0.5 + 0.5 * r(); x.lineWidth = 1 + r() * 1.5; for (const [ox, oy] of [[0, 0], [X + dx > 512 ? -512 : X + dx < 0 ? 512 : 0, Y + dy > 512 ? -512 : Y + dy < 0 ? 512 : 0]]) { x.beginPath(); x.moveTo(X + ox, Y + oy); x.quadraticCurveTo(X + ox + dx / 2 + (r() - 0.5) * 5, Y + oy + dy / 2 + (r() - 0.5) * 5, X + ox + dx, Y + oy + dy); x.stroke(); } }
    const mk = (srgb) => { const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; if (srgb) t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; }; return (tm_strawM.M = new MeshStandardMaterial({ map: mk(true), bumpMap: mk(false), bumpScale: 2.2, roughness: 1 }));
  }
  function tm_strawBed(x0, x1, z0, z1, y, seed) {
    const G = [], W = x1 - x0, Z = z1 - z0, nx = Math.max(4, Math.round(W * 2)), nz = Math.max(4, Math.round(Z * 2)), g = new PlaneGeometry(W, Z, nx, nz).rotateX(-Math.PI / 2), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), e = Math.min(W / 2 - Math.abs(x), Z / 2 - Math.abs(z)); p.setY(i, 0.012 + tm_sm(0, 0.5, e) * (0.04 + 0.035 * Math.sin(x * 2.3 + seed) * Math.sin(z * 1.9 + seed * 2) + 0.02 * Math.sin(x * 6 + z * 5))); uv.setXY(i, x / 2.6, z / 2.6); } g.computeVertexNormals(); G.push(g.translate((x0 + x1) / 2, y, (z0 + z1) / 2));
    const n = Math.min(420, Math.round(W * Z * 7)); for (let i = 0; i < n; i++) { const X = x0 + 0.12 + (W - 0.24) * hash(seed + i * 1.7), z = z0 + 0.12 + (Z - 0.24) * hash(seed + i * 2.9 + 5), l = 0.22 + 0.4 * hash(i * 3.3 + seed); G.push(new CylinderGeometry(0.008, 0.011, l, 3, 1, true).rotateZ(Math.PI / 2 - 0.22 * hash(i * 4.1)).rotateY(6.28 * hash(i * 5.3 + seed)).translate(X, y + 0.075 + 0.03 * hash(i * 6.1), z)); } return tm_mgI(G);
  }
  // עור של בהמה: מתאר חלק (צוואר, רגליים, מתניים וזנב), קמטים רכים ושוליים שמתכרבלים. במישור XY, הצוואר למעלה; W, L; hang - תלוי (הגלים גדולים). ← [פנים, אחור]
  function tm_hideG(W, L, seed, hang) {
    const K = [[0, 0.1], [0.04, 0.13], [0.1, 0.17], [0.155, 0.4], [0.2, 0.5], [0.245, 0.4], [0.3, 0.31], [0.5, 0.285], [0.68, 0.31], [0.76, 0.38], [0.82, 0.5], [0.865, 0.42], [0.91, 0.2], [0.94, 0.07], [0.985, 0.04], [1, 0.022]], half = (v) => { let i = 0; while (i < K.length - 2 && v > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], t = Math.max(0, Math.min(1, (v - a[0]) / (b[0] - a[0]))), q = t * t * (3 - 2 * t); return a[1] + (b[1] - a[1]) * q; };
    const nx = 18, ny = 46, mk = (sd) => { const P = [], U = [], I = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const v = j / ny, u = i / nx * 2 - 1, h = half(v) * (1 + 0.05 * Math.sin(v * 31 + seed + (u > 0 ? 2 : 0))), e = Math.pow(Math.abs(u), 5), x = u * h * W, y = (0.5 - v) * L - 0.05 * L * e * (v > 0.12 && v < 0.24 ? 1 : v > 0.78 && v < 0.88 ? 1.2 : 0), z = (hang ? 0.09 * Math.sin(u * h * 16 + seed) * (0.35 + v) + 0.05 * Math.sin(v * 9 + seed) : 0.016 * Math.sin(u * h * 9 + v * 13 + seed)) + (hang ? 0.09 : 0.03) * e + sd * 0.012 * (1 - e); P.push(x, y, z); U.push(x / 1.2, y / 1.2); } for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; if (sd > 0) I.push(a, b, a + 1, a + 1, b, b + 1); else I.push(a, a + 1, b, a + 1, b + 1, b); } const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("uv", new Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
    return [mk(1), mk(-1)];
  }
  // ===== GOODS_702 END
