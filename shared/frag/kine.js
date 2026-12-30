  // ===== BEAST_702 (shared/frag/kine.js): בעלי חיים - גוף אחד חלק ושלם, ולא כדורים וגלילים מודבקים. סעיף 51 (יוני, 27.12.2026: ״א״א למה לא?״), ו״תיקון ושיפוור אלמנטים!״
  // השיטה: הגוף נבנה מצורות (קליפה לאורך השדרה, שרירים, עצמות) שמתמזגות זו בזו ברכות (שדה מרחק), ומן השדה נמתח משטח; הנורמלים - מן השדה עצמו. נבנה פעם אחת לכל צורה, כשצריך אותה.
  // המסגרת: +z לפנים, +y למעלה, x לצד. הצורות, המידות והעמידה - בחירת מודל, לפי מבנה הגוף של בקר, אריה ושאר הבהמות
  //   tm_beast.mesh(f, lo, hi, h, col) -> גאומטריה;  .ox(o), .lion(o), .lying(kind), .fowl(kind) -> { geo };  .oxLiveGeo / .oxRig / .oxLiveHead / .oxTail - השור החי, שנע עם העצמות
  const tm_beast = (() => {
    const cl = (v, a, b) => (v < a ? a : v > b ? b : v), ss = (a, b, v) => { const u = cl((v - a) / (b - a), 0, 1); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
    const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
    // טבלה [t, ערך] - מעבר חלק (קטמול־רום מונוטוני בקירוב)
    const tab = (T, t) => { const n = T.length; if (t <= T[0][0]) return T[0][1]; if (t >= T[n - 1][0]) return T[n - 1][1]; let i = 1; while (T[i][0] < t) i++; const a = T[i - 1], b = T[i], w = b[0] - a[0], u = (t - a[0]) / w, m0 = i > 1 ? (b[1] - T[i - 2][1]) / (b[0] - T[i - 2][0]) : (b[1] - a[1]) / w, m1 = i < n - 1 ? (T[i + 1][1] - a[1]) / (T[i + 1][0] - a[0]) : (b[1] - a[1]) / w, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * a[1] + (u3 - 2 * u2 + u) * w * m0 + (3 * u2 - 2 * u3) * b[1] + (u3 - u2) * w * m1; };
    // ---------- הצורות: כל אחת פונקציה (x, y, z) -> מרחק
    const cone = (a, b, r1, r2) => {   // עצם או שריר: שני כדורים והחרוט שביניהם
      const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], l2 = bx * bx + by * by + bz * bz, rr = r1 - r2, a2 = l2 - rr * rr, il2 = 1 / l2, sg = Math.sign(rr) * rr * rr;
      return (x, y, z) => { const px = x - a[0], py = y - a[1], pz = z - a[2], yy = px * bx + py * by + pz * bz, zz = yy - l2, vx = px * l2 - bx * yy, vy = py * l2 - by * yy, vz = pz * l2 - bz * yy, x2 = vx * vx + vy * vy + vz * vz, y2 = yy * yy * l2, z2 = zz * zz * l2, k = sg * x2;
        if (Math.sign(zz) * a2 * z2 > k) return Math.sqrt(x2 + z2) * il2 - r2; if (Math.sign(yy) * a2 * y2 < k) return Math.sqrt(x2 + y2) * il2 - r1; return (Math.sqrt(x2 * a2 * il2) + yy * rr) * il2 - r1; };
    };
    const ell = (c, r, rx, ry, rz) => {   // אליפסואיד מסובב (rx - סביב ציר הצד, ry - סביב האנך, rz - סביב הציר הקדמי)
      const q = new Quaternion().setFromEuler(new Euler(rx || 0, ry || 0, rz || 0, "YXZ")).invert(), m = new Matrix4().makeRotationFromQuaternion(q).elements;
      return (x, y, z) => { const X = x - c[0], Y = y - c[1], Z = z - c[2], u = (m[0] * X + m[4] * Y + m[8] * Z) / r[0], v = (m[1] * X + m[5] * Y + m[9] * Z) / r[1], w = (m[2] * X + m[6] * Y + m[10] * Z) / r[2], k0 = Math.sqrt(u * u + v * v + w * w), k1 = Math.sqrt(u * u / (r[0] * r[0]) + v * v / (r[1] * r[1]) + w * w / (r[2] * r[2])); return k1 > 1e-9 ? k0 * (k0 - 1) / k1 : -Math.min(r[0], r[1], r[2]); };
    };
    // קליפה לאורך קו ישר מ־A ל־B: W(t), D(t) - חצי הרוחב וחצי העומק, O(t) - כמה אמצע החתך סוטה לצד ״למעלה״; e - מעריך (2 - אליפסה, יותר - מרובע)
    const loft = (A, B, W, D, O, e) => {
      const dx = B[0] - A[0], dy = B[1] - A[1], dz = B[2] - A[2], L = Math.hypot(dx, dy, dz), ay = dy / L, az = dz / L;   // הציר במישור הסימטריה (dx = 0)
      return (x, y, z) => { const py = y - A[1], pz = z - A[2], s = py * ay + pz * az, t = cl(s / L, 0, 1), v = py * az - pz * ay, w = tab(W, t), d = tab(D, t), o = O ? tab(O, t) : 0, qx = Math.abs(x - A[0]) / w, qy = Math.abs(v - o) / d, r = Math.pow(Math.pow(qx, e) + Math.pow(qy, e), 1 / e), d2 = (r - 1) * Math.min(w, d) * (r > 1 ? 1 : 1), ov = s < 0 ? -s : s > L ? s - L : 0; return ov > 0 ? Math.hypot(Math.max(d2, 0), ov) : d2; };
    };
    const mir = (f) => (x, y, z) => f(Math.abs(x), y, z);
    // הרכבה: [[f, k], ...] - כל צורה מתמזגת עם מה שלפניה ברכות k
    const blend = (L) => (x, y, z) => { let d = L[0][0](x, y, z); for (let i = 1; i < L.length; i++) { const q = L[i], v = q[0](x, y, z); d = q[1] > 0 ? smin(d, v, q[1]) : Math.min(d, v); } return d; };
    // ---------- מתיחת המשטח (surface nets), והצמדה לשדה
    const mesh = (f, lo, hi, h, col, o) => {
      o = o || {}; const nx = Math.ceil((hi[0] - lo[0]) / h) + 2, ny = Math.ceil((hi[1] - lo[1]) / h) + 2, nz = Math.ceil((hi[2] - lo[2]) / h) + 2, V = new Float32Array(nx * ny * nz).fill(NaN), S = 4, at = (i, j, k) => i + nx * (j + ny * k), lim = S * h * 0.5 * 1.7321 * 1.35;
      for (let k = 0; k < nz; k += S) for (let j = 0; j < ny; j += S) for (let i = 0; i < nx; i += S) {   // גושים שרחוקים מן המשטח - דגימה אחת
        const c = f(lo[0] + (i + S / 2) * h, lo[1] + (j + S / 2) * h, lo[2] + (k + S / 2) * h), far = Math.abs(c) > lim;
        for (let c1 = k; c1 <= Math.min(nz - 1, k + S); c1++) for (let b = j; b <= Math.min(ny - 1, j + S); b++) for (let a = i; a <= Math.min(nx - 1, i + S); a++) { const q = at(a, b, c1); if (far) { if (V[q] !== V[q]) V[q] = c; } else if (V[q] !== V[q] || Math.abs(V[q]) > lim * 0.999) V[q] = f(lo[0] + a * h, lo[1] + b * h, lo[2] + c1 * h); }
      }
      const id = new Int32Array(nx * ny * nz).fill(-1), P = [], E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]], v = new Float32Array(8);
      for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
        let m = 0; for (let c = 0; c < 8; c++) { v[c] = V[at(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))]; if (v[c] < 0) m |= 1 << c; }
        if (m === 0 || m === 255) continue; let x = 0, y = 0, z = 0, n = 0;
        for (const [a, b] of E) if ((v[a] < 0) !== (v[b] < 0)) { const t = v[a] / (v[a] - v[b]); x += (a & 1) + t * ((b & 1) - (a & 1)); y += ((a >> 1) & 1) + t * (((b >> 1) & 1) - ((a >> 1) & 1)); z += (a >> 2) + t * ((b >> 2) - (a >> 2)); n++; }
        id[at(i, j, k)] = P.length / 3; P.push(lo[0] + (i + x / n) * h, lo[1] + (j + y / n) * h, lo[2] + (k + z / n) * h);
      }
      const I = [], quad = (a, b, c, d, fl) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (fl) I.push(a, b, c, a, c, d); else I.push(a, c, b, a, d, c); };
      for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
        const s = V[at(i, j, k)] < 0;
        if (s !== V[at(i + 1, j, k)] < 0) quad(id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)], s);
        if (s !== V[at(i, j + 1, k)] < 0) quad(id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)], s);
        if (s !== V[at(i, j, k + 1)] < 0) quad(id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)], s);
      }
      const n = P.length / 3, N = new Float32Array(P.length), C = new Float32Array(P.length), e = h * 0.12;
      for (let i = 0; i < n; i++) {
        let x = P[i * 3], y = P[i * 3 + 1], z = P[i * 3 + 2], gx = 0, gy = 0, gz = 1;
        for (let it = 0; it < 3; it++) { gx = f(x + e, y, z) - f(x - e, y, z); gy = f(x, y + e, z) - f(x, y - e, z); gz = f(x, y, z + e) - f(x, y, z - e); const l = Math.hypot(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l; if (it < 2) { const d = cl(f(x, y, z) / Math.max(0.35, l / (2 * e)), -h * 0.6, h * 0.6); x -= gx * d; y -= gy * d; z -= gz * d; } }
        P[i * 3] = x; P[i * 3 + 1] = y; P[i * 3 + 2] = z; N[i * 3] = gx; N[i * 3 + 1] = gy; N[i * 3 + 2] = gz;
        const c = col ? col(x, y, z, gx, gy, gz) : 1; if (typeof c === "number") C[i * 3] = C[i * 3 + 1] = C[i * 3 + 2] = c; else { C[i * 3] = c[0]; C[i * 3 + 1] = c[1]; C[i * 3 + 2] = c[2]; }
      }
      const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(P, 3)); g.setAttribute("normal", new Float32BufferAttribute(N, 3)); g.setAttribute("color", new Float32BufferAttribute(C, 3)); g.setIndex(I);
      if (o.uv !== false) { const U = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const t = (o.uvf || ((x, y, z) => [z * 0.5, (y + Math.abs(x)) * 0.5]))(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); U[i * 2] = t[0]; U[i * 2 + 1] = t[1]; } g.setAttribute("uv", new Float32BufferAttribute(U, 2)); }
      return g;
    };
    // חלק קטן שאינו מן השדה (עין, קרן, אוזן): צבע אחד, ובאותן התכונות
    const one = (g, c) => { const n = g.attributes.position.count; g.setAttribute("color", new Float32BufferAttribute(new Float32Array(n * 3).fill(c == null ? 1 : c), 3)); if (!g.attributes.uv) g.setAttribute("uv", new Float32BufferAttribute(new Float32Array(n * 2), 2)); return g; };
    // קרן או זנב: צינור מתעקל, מתמעט
    const tube = (pts, r, seg, rad) => tm_vkTube(pts, r, { seg: seg || 14, rad: rad || 9 });
    // אוזן: עלה עבה מעט, קעור. מן השורש p לכיוון d, אורכה l ורוחבה w; n - פניה
    const ear = (p, d, n, l, w, c) => {
      const D = new Vector3(...d).normalize(), Nn = new Vector3(...n); Nn.addScaledVector(D, -Nn.dot(D)).normalize(); const S = new Vector3().crossVectors(Nn, D), pos = [], idx = [], nu = 8, nv = 7;
      for (const sd of [1, -1]) for (let i = 0; i <= nv; i++) for (let j = 0; j <= nu; j++) { const t = i / nv, u = (j / nu) * 2 - 1, hw = w * Math.pow(Math.sin(Math.PI * Math.min(1, 0.16 + 0.84 * t)), 0.8) * (1 - 0.15 * t), cup = 0.55 * hw * (u * u) - 0.12 * w * Math.sin(Math.PI * t) + (sd < 0 ? -1 : 1) * w * 0.09 * (1 - u * u) * (1 - t); pos.push(p[0] + D.x * t * l + S.x * u * hw + Nn.x * cup, p[1] + D.y * t * l + S.y * u * hw + Nn.y * cup, p[2] + D.z * t * l + S.z * u * hw + Nn.z * cup); }
      const q = (nu + 1) * (nv + 1); for (let s = 0; s < 2; s++) for (let i = 0; i < nv; i++) for (let j = 0; j < nu; j++) { const a = s * q + i * (nu + 1) + j, b = a + nu + 1; if (s === 0) idx.push(a, a + 1, b, a + 1, b + 1, b); else idx.push(a, b, a + 1, a + 1, b, b + 1); }
      const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return one(g, c);
    };
    const ball = (c, r, k, q) => { const g = new SphereGeometry(1, 12, 9).scale(r[0], r[1], r[2]); if (q) g.applyQuaternion(q); g.translate(c[0], c[1], c[2]); return one(g, k); };
    // ==================== הבקר ====================
    // o: back - גובה הגב, rump, chest - קצות הגוף לאורך z, hw - חצי רוחבו, belly - גובה הבטן, fz, hz, lx - מקום הרגליים, poll [y, z], pitch - נטיית הראש, hs - גודל הראש, h - צפיפות,
    //    head / legs / tail: false - בלעדיהם; pose "stand". מחזיר { geo, f, at } - at: נקודות שימושיות (קרניים, עיניים, חוטם)
    const oxDef = { back: 2.45, rump: -1.75, chest: 1.62, hw: 0.62, belly: 1.2, fz: 1.0, hz: -1.12, lx: 0.3, poll: [2.3, 2.02], pitch: 1.03, hs: 1, h: 0.062, horn: 1, dark: 0.3, neck: 1, hump: 1, ls: 1 };   // hump - גבנון השכמות (0 - גב ישר), ls - עובי הרגליים
    const oxField = (o) => {
      const L = o.chest - o.rump, zt = (u) => o.rump + L * u, bk = o.back, bl = o.belly, H = bk - bl, hw = o.hw, w0 = hw / 0.62;
      const TOP = [[0, -0.36], [0.05, -0.13], [0.11, -0.02], [0.17, 0.0], [0.26, -0.035], [0.5, -0.05], [0.68, 0.02], [0.78, 0.13], [0.86, 0.15], [0.93, 0.02], [1, -0.32]], BOT = [[0, 0.62], [0.08, 0.36], [0.2, 0.16], [0.38, 0.03], [0.55, -0.03], [0.74, -0.06], [0.87, 0.02], [1, 0.36]], WID = [[0, 0.42], [0.08, 0.74], [0.16, 0.86], [0.27, 0.86], [0.42, 0.98], [0.55, 1.0], [0.7, 0.92], [0.84, 0.76], [1, 0.45]];
      const trunk = (x, y, z) => {
        const u = cl((z - o.rump) / L, 0, 1), tp = bk + tab(TOP, u) * lerp(1, o.hump, ss(0.07, 0.15, u) * ss(0.98, 0.9, u)) * H * 0.8, bt = bl + tab(BOT, u) * H, cy = lerp(bt, tp, 0.54), up = y > cy, hy = up ? tp - cy : cy - bt, hx = hw * tab(WID, u) * (up ? 1 - 0.16 * Math.pow(cl((y - cy) / hy, 0, 1), 1.5) : 1), e = 2.25;
        const qx = Math.abs(x) / hx, qy = Math.abs(y - cy) / hy, r = Math.pow(Math.pow(qx, e) + Math.pow(qy, e), 1 / e); let d = (r - 1) * Math.min(hx, hy) * 0.92;
        d += 0.05 * w0 * Math.exp(-Math.pow((u - 0.275) / 0.055, 2) - Math.pow((y - bk + 0.42) / 0.22, 2)) * ss(0.08 * w0, 0.34 * w0, Math.abs(x));   // שקע הכסל, לפני עצם הירך
        d += 0.0065 * w0 * Math.sin(u * 62) * Math.exp(-Math.pow((u - 0.52) / 0.12, 2) - Math.pow((y - cy - 0.02) / 0.42, 2));   // הצלעות, בקושי
        const ov = z < o.rump ? o.rump - z : z > o.chest ? z - o.chest : 0; return ov > 0 ? Math.hypot(Math.max(d, 0), ov) : d;
      };
      const lx = o.lx, fz = o.fz, hz = o.hz, kF = bl * 0.71, kH = bl * 0.76, s = w0, LF = [[trunk, 0]];
      LF.push([mir(ell([lx + 0.07 * s, lerp(bl, bk, lerp(0.43, 0.52, o.hump)), fz + 0.04], [0.19 * s, H * lerp(0.42, 0.5, o.hump), 0.36 * s], -0.22, 0, -0.06)), 0.16 * s]);   // השכמה והכתף
      LF.push([mir(ell([lx + 0.04 * s, lerp(bl, bk, 0.55), hz + 0.04], [0.235 * s, H * 0.47, 0.44 * s], 0.18, 0, -0.05)), 0.16 * s]);   // הירך
      LF.push([mir(ell([lx * 0.95, bk - 0.12 * H, hz + 0.42 * s], [0.1 * s, 0.08 * H, 0.12 * s], 0, 0, 0)), 0.14 * s]);   // עצם האגן
      if (o.legs !== false) {
        const s = w0 * o.ls, cF = 0.17 * bl, xF = lx * 1.02;
        LF.push([mir(cone([lx + 0.05 * s, bl * 1.24, fz + 0.12 * s], [lx + 0.01, bl * 0.98, fz - 0.03 * s], 0.2 * s, 0.155 * s)), 0.14 * s]);   // הזרוע
        LF.push([mir(cone([lx + 0.01, bl * 0.98, fz - 0.03 * s], [xF, kF, fz + 0.02], 0.15 * s, 0.092 * s)), 0.08 * s]);   // האמה
        LF.push([mir(ell([xF, kF, fz + 0.03], [0.094 * s, 0.1 * s, 0.102 * s])), 0.04 * s]);   // הברך
        LF.push([mir(cone([xF, kF, fz + 0.01], [xF, cF, fz], 0.076 * s, 0.068 * s)), 0.05 * s]);
        LF.push([mir(ell([xF, cF - 0.005, fz - 0.012], [0.09 * s, 0.075 * s, 0.094 * s])), 0.04 * s]);   // הפרק
        LF.push([mir(cone([xF, cF, fz], [xF, 0.115 * bl, fz + 0.055 * s], 0.074 * s, 0.084 * s)), 0.03 * s]);
        // הירך האחורית: מן הברך העליונה (לפנים) אל קרסול בולט לאחור, ומשם הצינור מעט לפנים
        const bk2 = o.hock == null ? 0.2 : o.hock;
        LF.push([mir(cone([lx + 0.05 * s, bl * 1.36, hz + 0.1 * s], [lx + 0.02, bl * 1.05, hz + 0.16 * s], 0.27 * s, 0.2 * s)), 0.14 * s]);
        LF.push([mir(cone([lx + 0.02, bl * 1.05, hz + 0.1 * s], [xF, kH + 0.02, hz - bk2 * 0.75 * s], 0.19 * s, 0.098 * s)), 0.1 * s]);
        LF.push([mir(ell([xF, kH + 0.045, hz - (bk2 * 0.75 + 0.055) * s], [0.07 * s, 0.115 * s, 0.09 * s], -0.3, 0, 0)), 0.05 * s]);   // העקב
        LF.push([mir(cone([xF, kH, hz - bk2 * 0.72 * s], [xF, cF, hz - bk2 * 0.3 * s], 0.084 * s, 0.071 * s)), 0.05 * s]);
        LF.push([mir(ell([xF, cF - 0.005, hz - bk2 * 0.3 * s - 0.012], [0.092 * s, 0.077 * s, 0.096 * s])), 0.04 * s]);
        LF.push([mir(cone([xF, cF, hz - bk2 * 0.3 * s], [xF, 0.115 * bl, hz - bk2 * 0.3 * s + 0.05 * s], 0.076 * s, 0.086 * s)), 0.03 * s]);
      }
      const py = o.poll[0], pz = o.poll[1], hs = o.hs, nA = [0, lerp(bl, bk, 0.6), o.chest - 0.5 * s], nB = [0, py - 0.17 * hs, pz + 0.02], q = o.neck;
      if (o.neckOn !== false) {
        LF.push([loft(nA, nB, [[0, 0.36 * s * q], [0.45, 0.27 * s * q], [1, 0.2 * hs]], [[0, H * 0.46 * q], [0.45, H * 0.34 * q], [1, 0.24 * hs]], [[0, 0], [0.5, 0.05], [1, 0]], 2.1), 0.2 * s]);   // הצוואר
        LF.push([ell([0, lerp(bl, bk, 0.1), o.chest - 0.28 * s], [0.25 * s, 0.26 * H, 0.32 * s]), 0.18 * s]);   // החזה
        { const a = [0, nA[1] - H * 0.44, nA[2] + 0.42 * s], b = [0, nB[1] - 0.2 * hs, nB[2] - 0.05]; LF.push([ell([0, (a[1] + b[1]) / 2 - 0.02, (a[2] + b[2]) / 2], [Math.max(0.085 * s, 1.5 * o.h), 0.2 * H, Math.hypot(b[1] - a[1], b[2] - a[2]) * 0.62], -Math.atan2(b[1] - a[1], b[2] - a[2]), 0, 0), 0.15 * s]); }   // הפימה שתחת הצוואר
      }
      return { L: LF, f: blend(LF) };
    };
    // הראש, במסגרת שלו: 0 - הקודקוד, u - לאורך הפנים אל החוטם (z), v - אל המצח (y)
    const oxHeadParts = (hs, horn, h, dk) => {   // לפי החומר: skin, pad (כרית החוטם), hole (נחיריים ופה), eye, horn
      const Q = { skin: [], pad: [], hole: [], eye: [], horn: [] }, F = blend([[loft([0, 0.0, -0.05], [0, -0.03, 1.0], [[0, 0.18], [0.1, 0.262], [0.26, 0.278], [0.42, 0.226], [0.6, 0.172], [0.78, 0.155], [0.92, 0.165], [1, 0.13]], [[0, 0.17], [0.1, 0.225], [0.26, 0.25], [0.42, 0.236], [0.6, 0.198], [0.78, 0.172], [0.92, 0.158], [1, 0.12]], [[0, 0.0], [0.3, 0.0], [0.6, -0.02], [1, -0.03]], 2.7), 0],
        [mir(ell([0.195, 0.085, 0.27], [0.085, 0.075, 0.115], 0, 0, 0)), 0.07],   // קשת העין
        [ell([0, 0.16, 0.02], [0.17, 0.075, 0.1]), 0.09], [mir(cone([0.12, 0.15, 0.02], [0.225, 0.165, 0.0], 0.075, 0.062)), 0.06],   // גבשושית הקודקוד, ושורשי הקרניים
        [mir(ell([0.135, -0.16, 0.36], [0.075, 0.1, 0.17], 0.12, 0, 0)), 0.08],   // הלסת
        [ell([0, -0.02, 0.9], [0.19, 0.135, 0.12]), 0.07], [ell([0, -0.155, 0.84], [0.115, 0.045, 0.12]), 0.05],   // החוטם והשפה התחתונה
        [mir(ell([0.085, 0.045, 0.965], [0.05, 0.045, 0.045])), 0.04]]);
      Q.skin.push(mesh(F, [-0.36, -0.36, -0.28], [0.36, 0.34, 1.12], h / hs, (x, y, z) => lerp(1, 0.74, ss(0.9, 0.96, z) * ss(-0.13, -0.08, y)))); Q.pad.push(ball([0, 0.004, 0.93], [0.15, 0.088, 0.103], 1));   // כרית החוטם כהה מעט
      // קו הפה: על פני השדה, מצד לצד סביב החוטם
      { const M = []; for (let i = 0; i <= 16; i++) { const a = (i / 16 - 0.5) * 2.3, dx = Math.sin(a), dz = Math.cos(a); let r = 0.05; for (let q = 0; q < 34; q++) { const d = F(dx * r * 0.95, -0.108, 0.84 + dz * r); r += cl(-d * 0.5, -0.02, 0.02); } M.push([dx * r * 0.95, -0.108 - 0.012 * Math.cos(a * 1.3), 0.84 + dz * r]); } Q.hole.push(one(tm_vkTube(M, 0.0075, { seg: 30, rad: 6 }), dk * 0.7)); }
      for (const sd of [1, -1]) {
        Q.hole.push(ball([sd * 0.092, 0.05, 1.012], [0.034, 0.024, 0.016], dk * 0.5, new Quaternion().setFromEuler(new Euler(-0.25, sd * 0.35, sd * 0.5))));   // הנחיר
        Q.eye.push(ball([sd * 0.252, 0.088, 0.29], [0.038, 0.042, 0.047], dk * 0.45));   // העין
        Q.skin.push(one(tube([[sd * 0.236, 0.128, 0.235], [sd * 0.272, 0.132, 0.29], [sd * 0.238, 0.118, 0.345]], 0.017, 8, 7), 1));   // העפעף
        Q.skin.push(ear([sd * 0.23, 0.05, 0.06], [sd * 1, -0.16, -0.06], [0, 0.35, 1], 0.34, 0.105, 0.94));
        if (horn) { const k = horn.k || horn, hr = horn.r || 0.75 + 0.25 * k; { const g = one(tube([[sd * 0.17, 0.155, 0.01], [sd * (0.17 + 0.16 * k), 0.175, 0.01], [sd * (0.17 + 0.29 * k), 0.26 + 0.06 * k, 0.05], [sd * (0.17 + 0.32 * k), 0.3 + 0.24 * k, 0.1], [sd * (0.17 + 0.26 * k), 0.34 + 0.38 * k, 0.14]], (u) => (0.066 * (1 - u) + 0.012) * hr * (1 + (u < 0.45 ? 0.035 * Math.sin(u * 90) : 0)), 26, 10), 0.92), c = g.attributes.color; if (dk === 1) for (let i = 0; i < c.count; i++) { const v = lerp(1, 0.3, ss(0.62, 1, Math.floor(i / 11) / 26)); c.setXYZ(i, v, v, v); } Q.horn.push(g); } }
      }
      return Q;
    };
    const oxHead = (hs, horn, h, dk) => { const Q = oxHeadParts(hs, horn, h, dk); return mergeGeometries([].concat(Q.skin, Q.hole, Q.eye, Q.horn)); };
    const hoofs = (o) => {   // הפרסות: סדוקות - שני חצאים, ורווח ביניהם
      const P = [], s = o.hw / 0.62 * o.ls, bl = o.belly, y1 = 0.135 * bl, bk2 = o.hock == null ? 0.2 : o.hock;
      for (const sd of [1, -1]) for (const [z0, k] of [[o.fz + 0.06 * s, 1], [o.hz - bk2 * 0.3 * s + 0.055 * s, 0.96]]) for (const q of [1, -1]) {
        const g = new SphereGeometry(1, 12, 10), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), Y = cl(y * 1.5, -1, 1) * 0.5 + 0.5, w = 1 - 0.24 * Y; p.setXYZ(i, Math.max(-0.045 * s, x * 0.056 * s * w) + q * 0.05 * s * k + sd * o.lx * 1.02, Y * y1, z * 0.112 * s * w * k + (1 - Y) * 0.035 * s + z0); }
        g.computeVertexNormals(); P.push(one(g, o.dark));
      }
      return mergeGeometries(P);
    };
    const OXC = {};
    const ox = (o0) => {
      const o = Object.assign({}, oxDef, o0 || {}), key = JSON.stringify(o); if (OXC[key]) return OXC[key];
      const F = oxField(o), P = [], z1 = o.poll[1] + 0.35, body = mesh(F.f, [-o.hw * 1.35 - 0.1, 0.1 * o.belly, o.rump - 0.35], [o.hw * 1.35 + 0.1, Math.max(o.back + 0.35, o.poll[0] + 0.25), z1], o.h, (x, y, z, nx, ny) => 1 - 0.1 * ss(0.2, -0.9, ny));
      P.push(body); if (o.legs !== false) P.push(hoofs(o));
      if (o.head !== false) { const hd = oxHead(o.hs, o.horn, o.h * 0.72, o.dark).clone(); hd.scale(o.hs, o.hs, o.hs); hd.rotateX(o.pitch); hd.translate(0, o.poll[0], o.poll[1]); P.push(hd); }
      if (o.tail !== false) { const y = o.back - 0.16, z = o.rump + 0.02, e = o.belly * 0.62; P.push(one(tube([[0, y, z + 0.1], [0, y - 0.02, z - 0.06], [0, y - 0.3, z - 0.14], [0.02, lerp(y, e, 0.6), z - 0.13], [0.01, e, z - 0.1]], (u) => 0.055 - 0.028 * u, 18, 9), 1)); { const g = new SphereGeometry(1, 12, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), yy = p.getY(i), z7 = p.getZ(i), a = Math.atan2(z7, x), k = 1 + 0.12 * Math.sin(a * 5 + yy * 4); p.setXYZ(i, x * 0.075 * k * (1 - 0.35 * yy), yy * 0.21, z7 * 0.075 * k * (1 - 0.35 * yy)); } g.computeVertexNormals(); g.translate(0.01, e - 0.15, z - 0.095); P.push(one(g, 0.62)); } }
      return (OXC[key] = { geo: mergeGeometries(P), f: F.f, o });
    };
    // ==================== השור החי ====================
    // עור אחד - גוף, צוואר ורגליים - שנע עם העצמות (SkinnedMesh; הקמרון נעשה בכרטיס המסך). R: { HG, NECK, HOOF, legs: [{ up, kn, hf }] } - המפרקים שהקוד של ההדגמה מזיז, כולם במסגרת של הגוף (P).
    // העצמות: 0 הגוף, 1 הצוואר והראש, ולכל רגל שלוש: הירך (מן הכתף עד הברך), השוק (עד הפרסה) והפרסה. pal: { leg, hoof } - הגוון ביחס לעור
    const OXL = {}, oxLiveDef = { head: false, tail: false, hz: -1.15, poll: [2.14, 2.0], neck: 1.04, hump: 0.28 };
    const oxLiveGeo = (pal, o0) => {
      const o = Object.assign({}, oxDef, oxLiveDef, o0 || {}), key = JSON.stringify(o); let B = OXL[key];
      const J = [1, -1].map((sd) => { const x = sd * o.lx * 1.02, kF = o.belly * 0.71, kH = o.belly * 0.76, bk2 = 0.2; return [{ H: [x, 1.74, o.fz], K: [x, kF, o.fz + 0.015], F: [x, 0.13, o.fz + 0.03], z: o.fz, el: 1.24 }, { H: [x, 1.86, o.hz], K: [x, kH, o.hz - bk2 * 0.74], F: [x, 0.13, o.hz - bk2 * 0.3 + 0.03], z: o.hz, el: 1.3 }]; });
      const LG = [J[0][0], J[1][0], J[0][1], J[1][1]];   // הסדר של OXLEG: ימין־שמאל קדמיות, ואחוריות
      if (!B) {
        const F = oxField(o), body = mesh(F.f, [-o.hw * 1.35 - 0.1, 0.1 * o.belly, o.rump - 0.35], [o.hw * 1.35 + 0.1, o.back + 0.35, o.poll[1] + 0.35], o.h, null, { uvf: (x, y, z) => [z * 0.5, (y + Math.abs(x)) * 0.5] }), hf = hoofs(o), nb = body.attributes.position.count, g = mergeGeometries([body, hf]), P = g.attributes.position, n = P.count, SI = new Uint16Array(n * 4), SW = new Float32Array(n * 4);
        for (let i = 0; i < n; i++) {
          const x = P.getX(i), y = P.getY(i), z = P.getZ(i), l = (z < -0.1 ? 2 : 0) + (x > 0 ? 0 : 1), q = LG[l], b = 2 + l * 3, W = [];
          if (i >= nb) W.push([b + 2, 1]);
          else if (z > 1.08 && y > 1.2 && z - 1.2 + (y - 2.05) * 0.3 > 0) { const w = ss(0.02, 0.62, (z - 1.2) * 0.95 + (y - 2.05) * 0.3) * ss(1.25, 1.62, y + 0.5 * (z - 1.5)); W.push([1, w], [0, 1 - w]); }
          else {
            const d = Math.hypot(x - q.H[0], z - lerp(q.z, q.K[2], ss(q.el, q.K[1], y))), near = y < 1.0 ? 1 : 1 - ss(0.17, 0.4, d), wL = ss(1.72, 1.12, y) * near, wK = ss(q.K[1] + 0.13, q.K[1] - 0.11, y), wF = ss(0.23, 0.12, y);
            W.push([0, 1 - wL], [b, wL * (1 - wK)], [b + 1, wL * wK * (1 - wF)], [b + 2, wL * wK * wF]);
          }
          let t = 0; for (const w of W) t += w[1]; for (let k = 0; k < 4; k++) { SI[i * 4 + k] = W[k] ? W[k][0] : 0; SW[i * 4 + k] = W[k] ? W[k][1] / t : 0; }
        }
        g.setAttribute("skinIndex", new BufferAttribute(SI, 4)); g.setAttribute("skinWeight", new BufferAttribute(SW, 4)); B = OXL[key] = { g, nb, f: F.f };
      }
      const g = new BufferGeometry(), n = B.g.attributes.position.count, P = B.g.attributes.position, N = B.g.attributes.normal, C = new Float32Array(n * 3), leg = pal.leg || [1, 1, 1], hf = pal.hoof || [0.3, 0.3, 0.3];
      for (const k of ["position", "normal", "uv", "skinIndex", "skinWeight"]) g.setAttribute(k, B.g.attributes[k]); g.setIndex(B.g.index);
      for (let i = 0; i < n; i++) { const y = P.getY(i), z = P.getZ(i), u = ss(1.06, 0.62, y), sh = 1 - 0.16 * ss(0.1, -0.9, N.getY(i)); for (let c = 0; c < 3; c++) C[i * 3 + c] = i >= B.nb ? hf[c] : lerp(1, leg[c], u) * sh * (1 - 0.1 * ss(1.2, 1.5, z) * ss(1.9, 1.4, y)); }
      g.setAttribute("color", new Float32BufferAttribute(C, 3)); return { geo: g, LG, f: B.f };
    };
    const oxRig = (L, mat, R) => {
      const M = Array.from({ length: 14 }, () => ({ matrixWorld: new Matrix4() })), sk = new Skeleton(M, M.map(() => new Matrix4())), m = new SkinnedMesh(L.geo, mat), T = new Matrix4().makeTranslation(-R.NECK.x, -R.NECK.y, -R.NECK.z);
      m.bindMode = "detached"; m.bind(sk, new Matrix4()); m.boundingSphere = new Sphere(new Vector3(0, 1.5, 0.2), 2.9); m.castShadow = m.receiveShadow = true;
      const seg = (O, A0, B0, A, B, one1) => {   // הקטע A0-B0 אל הקטע A-B: סיבוב סביב ציר הצד, ומתיחה לאורכו (one1 - בלי מתיחה)
        const a0 = B0[1] - A0[1], c0 = B0[2] - A0[2], l0 = Math.hypot(a0, c0) || 1, a = B[1] - A[1], c = B[2] - A[2], l = Math.hypot(a, c) || 1, k = one1 ? 1 : l / l0, uy0 = a0 / l0, uz0 = c0 / l0, uy = a / l, uz = c / l;
        const yy = uy * k * uy0 + uz * uz0, yz = uy * k * uz0 - uz * uy0, zy = uz * k * uy0 - uy * uz0, zz = uz * k * uz0 + uy * uy0;
        O.set(1, 0, 0, A[0] - A0[0], 0, yy, yz, A[1] - (yy * A0[1] + yz * A0[2]), 0, zy, zz, A[2] - (zy * A0[1] + zz * A0[2]), 0, 0, 0, 1);
      };
      const _a = [0, 0, 0], _k = [0, 0, 0], _f = [0, 0, 0], _t = [0, 0, 0], _t0 = [0, 0, 0], base = sk.update;
      sk.update = function () {
        R.HG.updateMatrix(); M[1].matrixWorld.multiplyMatrices(R.HG.matrix, T);
        for (let i = 0; i < 4; i++) {
          const q = L.LG[i], r = R.legs[i], up = r.up.position, kn = r.kn.position, h = r.hf.position; _a[0] = up.x; _a[1] = up.y; _a[2] = up.z; _k[0] = kn.x; _k[1] = kn.y; _k[2] = kn.z; _f[0] = h.x; _f[1] = h.y + R.HOOF; _f[2] = h.z;
          seg(M[2 + i * 3].matrixWorld, q.H, q.K, _a, _k); seg(M[3 + i * 3].matrixWorld, q.K, q.F, _k, _f);
          const c = Math.cos(r.hf.rotation.x), sn = Math.sin(r.hf.rotation.x); _t0[0] = q.F[0]; _t0[1] = q.F[1] - 1; _t0[2] = q.F[2]; _t[0] = _f[0]; _t[1] = _f[1] - c; _t[2] = _f[2] - sn; seg(M[4 + i * 3].matrixWorld, q.F, _t0, _f, _t, true);
        }
        base.call(sk);
      };
      return m;
    };
    // הזנב, מן השורש שלו (0): צינור מתמעט, וציצה בקצהו. head - ראש חי, לפי החומרים, במסגרת של R.NECK
    const oxTail = () => { const a = one(tube([[0, 0.02, 0.1], [0, 0, -0.04], [0, -0.26, -0.14], [0.015, -0.8, -0.15], [0.01, -1.3, -0.12]], (u) => 0.052 - 0.028 * u, 20, 9), 1), g = new SphereGeometry(1, 14, 14), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = Math.atan2(z, x), k = 1 + 0.16 * Math.sin(t * 6 + y * 5); p.setXYZ(i, x * 0.07 * k * (1 - 0.35 * y), y * 0.21, z * 0.07 * k * (1 - 0.35 * y)); } g.computeVertexNormals(); g.translate(0.01, -1.42, -0.115); return { hide: a, tuft: one(g, 1) }; };
    const OXH = {}; const oxLiveHead = (horn, NECK) => { const key = JSON.stringify(horn); if (OXH[key]) return OXH[key]; const Q = oxHeadParts(1, horn, 0.034, 1), R = {}; for (const k in Q) if (Q[k].length) { const g = mergeGeometries(Q[k]); g.rotateX(oxDef.pitch); g.translate(0, oxLiveDef.poll[0] - NECK.y, oxLiveDef.poll[1] - NECK.z); R[k] = g; } return (OXH[key] = R); };
    // ==================== האריה ====================
    // עומד: אורכו 1.6 וגובהו 1.15 (כמידות שהיו בכיסא). omit: 1 / -1 - בלי הרגל הקדמית השמאלית / הימנית (חלק נע מספק אותה); paw - רגל קדמית מושטת לצד; lo - צפיפות
    const mane = (cy, cz, k) => (x, y, z, d) => {   // קווצות הרעמה: זורמות מן הפנים החוצה ולמטה
      const a = Math.atan2(x, y - cy), r = Math.hypot(x, y - cy), w = 0.5 + 0.5 * Math.cos(a * 11 + 2.4 * Math.sin(z * 17 + 1.3) + 1.6 * Math.sin(r * 21)), w2 = 0.5 + 0.5 * Math.cos(a * 19 - 3 * Math.sin(z * 13 + r * 15)); return d - k * (0.62 * w * w + 0.38 * w2 - 0.35); };
    const lionHead = (y, z, tilt, k) => {   // ראש האריה, הקודקוד ב־(y, z); נבנה באמות של הכיסא
      const c = Math.cos(tilt), s = Math.sin(tilt), T = (p) => [p[0] * k, y + (p[1] * c - p[2] * s) * k, z + (p[1] * s + p[2] * c) * k], r3 = (r) => r.map((v) => v * k), E = (p, r, rx) => ell(T(p), r3(r), (rx || 0) + tilt, 0, 0), L = [];
      L.push([E([0, 0, 0.02], [0.128, 0.122, 0.14]), 0.05 * k], [loft(T([0, 0.0, 0.05]), T([0, -0.05, 0.235]), [[0, 0.105 * k], [0.5, 0.082 * k], [1, 0.066 * k]], [[0, 0.1 * k], [0.5, 0.08 * k], [1, 0.058 * k]], null, 2.4), 0.04 * k],
        [mir(E([0.036, -0.062, 0.215], [0.048, 0.044, 0.055])), 0.02 * k], [E([0, -0.108, 0.185], [0.05, 0.034, 0.062]), 0.03 * k], [mir(E([0.058, 0.05, 0.115], [0.036, 0.022, 0.04])), 0.03 * k], [E([0, 0.0, 0.17], [0.034, 0.05, 0.09]), 0.04 * k], [mir(E([0.09, -0.035, 0.07], [0.05, 0.06, 0.07])), 0.05 * k]);
      const X = [];
      for (const sd of [1, -1]) { X.push(ball(T([sd * 0.06, 0.022, 0.152]), [0.017 * k, 0.016 * k, 0.015 * k], 0.35)); X.push(one(tm_vkTube([T([sd * 0.036, 0.024, 0.166]), T([sd * 0.06, 0.044, 0.165]), T([sd * 0.084, 0.026, 0.142])], 0.0075 * k, { seg: 8, rad: 6 }), 1)); }
      X.push(ball(T([0, -0.026, 0.262]), [0.034 * k, 0.021 * k, 0.02 * k], 0.55));
      { const M = []; for (let i = 0; i <= 10; i++) { const u = i / 5 - 1; M.push(T([u * 0.066, -0.092 + 0.02 * (1 - Math.abs(u)) - 0.012 * u * u, 0.262 - 0.06 * u * u])); } X.push(one(tm_vkTube(M, 0.0055 * k, { seg: 20, rad: 5 }), 0.4)); }
      return { L, X };
    };
    const LNC = {};
    const lion = (o) => {
      o = Object.assign({ omit: 0, paw: 0, h: 0.036 }, o || {}); const key = o.omit + "|" + o.paw + "|" + o.h; if (LNC[key]) return LNC[key];
      const L = [[loft([0, 0.63, -0.47], [0, 0.665, 0.42], [[0, 0.085], [0.12, 0.128], [0.35, 0.112], [0.6, 0.138], [0.85, 0.148], [1, 0.11]], [[0, 0.1], [0.12, 0.158], [0.35, 0.13], [0.6, 0.165], [0.85, 0.2], [1, 0.15]], [[0, 0.01], [0.3, 0.025], [0.7, -0.01], [1, 0]], 2.1), 0]], P = [];
      L.push([mir(ell([0.105, 0.64, 0.27], [0.07, 0.2, 0.125], -0.2)), 0.08], [mir(ell([0.092, 0.61, -0.35], [0.078, 0.185, 0.155], 0.2)), 0.08]);
      for (const sd of [1, -1]) {
        if (sd !== o.omit) {
          if (o.paw === sd) L.push([cone([sd * 0.12, 0.62, 0.32], [sd * 0.24, 0.6, 0.42], 0.085, 0.06), 0.07], [cone([sd * 0.24, 0.6, 0.42], [sd * 0.38, 0.73, 0.5], 0.056, 0.05), 0.04], [ell([sd * 0.42, 0.75, 0.53], [0.075, 0.05, 0.062], 0, 0, 0.4), 0.03]);
          else L.push([cone([sd * 0.118, 0.56, 0.3], [sd * 0.12, 0.31, 0.295], 0.082, 0.056), 0.07], [cone([sd * 0.12, 0.31, 0.295], [sd * 0.12, 0.08, 0.32], 0.054, 0.046), 0.03], [ell([sd * 0.12, 0.05, 0.36], [0.062, 0.05, 0.085]), 0.035]);
        }
        L.push([cone([sd * 0.11, 0.54, -0.33], [sd * 0.12, 0.35, -0.25], 0.12, 0.075), 0.08], [cone([sd * 0.12, 0.35, -0.26], [sd * 0.12, 0.2, -0.41], 0.068, 0.043), 0.05], [cone([sd * 0.12, 0.2, -0.41], [sd * 0.12, 0.07, -0.37], 0.043, 0.043), 0.025], [ell([sd * 0.12, 0.045, -0.325], [0.058, 0.045, 0.082]), 0.035]);
      }
      const toes = (x, y, z) => { for (let i = -1.5; i <= 1.5; i++) P.push(ball([x + i * 0.028, y, z - 0.012 * Math.abs(i)], [0.0165, 0.026, 0.03], 1)); };
      for (const sd of [1, -1]) { if (sd !== o.omit && o.paw !== sd) toes(sd * 0.12, 0.028, 0.425); toes(sd * 0.12, 0.026, -0.262); }
      const hd = lionHead(0.945, 0.545, 0.1, 1), M0 = blend([[ell([0, 0.875, 0.45], [0.215, 0.262, 0.145], -0.25), 0], [cone([0, 0.76, 0.32], [0, 0.88, 0.44], 0.19, 0.2), 0.08], [ell([0, 0.62, 0.44], [0.125, 0.17, 0.09], 0.15), 0.1]]), lk = mane(0.9, 0.45, 0.034);
      const B = blend(L), H = blend(hd.L), f = (x, y, z) => { const m = M0(x, y, z); let d = B(x, y, z); if (m < 0.2) d = smin(d, lk(x, y, z, m), 0.035); return smin(d, H(x, y, z), 0.022); };
      P.push(mesh(f, [-0.56, 0, -0.56], [0.56, 1.25, 0.9], o.h, (x, y, z) => { const m = M0(x, y, z), h9 = H(x, y, z); return m < 0.05 && h9 > 0.012 ? 0.72 + 0.28 * ss(-0.02, 0.028, 0.034 + lk(x, y, z, 0) * -1) : 1; }));
      for (const x of hd.X) P.push(x);
      for (const sd of [1, -1]) P.push(ball([sd * 0.108, 1.068, 0.5], [0.044, 0.05, 0.024], 1), ball([sd * 0.106, 1.064, 0.518], [0.028, 0.034, 0.014], 0.6));
      P.push(one(tm_vkTube([[0, 0.7, -0.45], [0, 0.66, -0.55], [0.01, 0.46, -0.63], [0.02, 0.34, -0.72], [0.03, 0.4, -0.83], [0.03, 0.5, -0.86]], (u) => 0.03 - 0.013 * u, { seg: 26, rad: 9 }), 1));
      { const g = new SphereGeometry(1, 12, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), y = p.getY(i), k = 1 + 0.14 * Math.sin(a * 5 + y * 5); p.setXYZ(i, p.getX(i) * 0.05 * k * (1 - 0.3 * y), y * 0.095, p.getZ(i) * 0.05 * k * (1 - 0.3 * y)); } g.computeVertexNormals(); g.rotateX(-0.25); g.translate(0.03, 0.565, -0.875); P.push(one(g, 0.8)); }
      return (LNC[key] = { geo: mergeGeometries(P) });
    };
    // הרגל הקדמית של האריה כחלק לעצמה: הכתף ב־0; at - הקרסול וכף הרגל (וקטור), כשהיא במנוחה - אל הקרקע
    const lionLeg = (to, h) => { const T = to || [0, -0.51, 0.04], m = [T[0] * 0.5, T[1] * 0.5 - 0.02, T[2] * 0.5], f = blend([[cone([0, 0, 0], m, 0.085, 0.056), 0], [cone(m, T, 0.054, 0.047), 0.03], [ell([T[0], T[1] - 0.01, T[2] + 0.045], [0.062, 0.05, 0.085]), 0.035]]), P = [mesh(f, [Math.min(0, T[0]) - 0.13, T[1] - 0.1, Math.min(0, T[2]) - 0.13], [Math.max(0, T[0]) + 0.13, Math.max(0, T[1]) + 0.13, Math.max(0, T[2]) + 0.2], h || 0.034)]; for (let i = -1.5; i <= 1.5; i++) P.push(ball([T[0] + i * 0.028, T[1] - 0.03, T[2] + 0.11 - 0.012 * Math.abs(i)], [0.0165, 0.026, 0.03], 1)); return mergeGeometries(P); };
    // ==================== הרובצים ====================
    // L, H, W - אורך, גובה ורוחב (כמידות שהיו); poll - הקודקוד [y, z]; tilt - נטיית הראש; hd - סוג הראש; nk - עובי הצוואר. omit: 1 / -1 - בלי הרגל הקדמית השמאלית / הימנית
    const LYING = {
      ox: { L: 1.0, H: 0.5, W: 0.46, poll: [0.66, 0.55], tilt: 0.78, nk: [0.15, 0.1], hd: "ox", hoof: 1, tail: [0.02, 0.03] }, lion: { L: 0.95, H: 0.42, W: 0.38, poll: [0.6, 0.47], tilt: 0.12, nk: [0.13, 0.12], hd: "lion", k: 0.92, mane: 1, tail: [0.022, 0.05] },
      wolf: { L: 0.95, H: 0.34, W: 0.3, poll: [0.47, 0.5], tilt: 0.2, nk: [0.1, 0.085], hd: "long", W0: [[0, 0.075], [0.28, 0.088], [0.5, 0.055], [0.75, 0.042], [1, 0.03]], D0: [[0, 0.07], [0.28, 0.082], [0.5, 0.058], [0.75, 0.044], [1, 0.03]], hl: 0.32, ears: "up", tail: [0.06, 0.02], bushy: 1 },
      lamb: { L: 0.72, H: 0.42, W: 0.42, poll: [0.5, 0.36], tilt: 0.5, nk: [0.12, 0.085], hd: "long", W0: [[0, 0.07], [0.3, 0.076], [0.6, 0.054], [1, 0.036]], D0: [[0, 0.07], [0.3, 0.078], [0.6, 0.058], [1, 0.036]], hl: 0.25, ears: "down", wool: 1, hoof: 1, tail: [0.045, 0.03] },
      leopard: { L: 1.05, H: 0.3, W: 0.28, poll: [0.42, 0.55], tilt: 0.12, nk: [0.09, 0.08], hd: "lion", k: 0.72, ears: "round", spots: 1, tail: [0.026, 0.018], tl: 1.25 },
      kid: { L: 0.66, H: 0.34, W: 0.3, poll: [0.52, 0.34], tilt: 0.6, nk: [0.085, 0.06], hd: "long", W0: [[0, 0.058], [0.3, 0.066], [0.6, 0.046], [1, 0.03]], D0: [[0, 0.06], [0.3, 0.07], [0.6, 0.05], [1, 0.032]], hl: 0.23, ears: "side", horns: 1, beard: 1, hoof: 1, tail: [0.018, 0.012], tl: 0.3 },
      cat: { L: 0.6, H: 0.28, W: 0.24, poll: [0.4, 0.34], tilt: 0.08, nk: [0.07, 0.06], hd: "lion", k: 0.58, ears: "up", tail: [0.022, 0.016], tl: 1 },
      bear: { L: 0.95, H: 0.5, W: 0.5, poll: [0.52, 0.47], tilt: 0.25, nk: [0.17, 0.14], hd: "long", W0: [[0, 0.13], [0.35, 0.15], [0.6, 0.085], [0.85, 0.066], [1, 0.05]], D0: [[0, 0.12], [0.35, 0.14], [0.6, 0.085], [0.85, 0.064], [1, 0.045]], hl: 0.34, ears: "round", fur: 1, tail: null },
      deer: { L: 0.8, H: 0.34, W: 0.26, poll: [0.76, 0.46], tilt: 0.45, nk: [0.08, 0.052], hd: "long", W0: [[0, 0.05], [0.3, 0.06], [0.6, 0.04], [1, 0.026]], D0: [[0, 0.052], [0.3, 0.062], [0.6, 0.044], [1, 0.028]], hl: 0.25, ears: "side", antlers: 1, hoof: 1, tail: [0.024, 0.01], tl: 0.22 }
    };
    const LYC = {};
    const lying = (kind, omit, h) => {
      omit = omit || 0; h = h || 0.03; const key = kind + omit + "|" + h; if (LYC[key]) return LYC[key]; const q = LYING[kind]; if (!q) return null;
      const L = q.L, H = q.H, W = q.W, P = [], py = q.poll[0], pz = q.poll[1], r7 = H * 0.13, B = [];
      B.push([loft([0, H * 0.5, -L * 0.45], [0, H * 0.54, L * 0.36], [[0, W * 0.2], [0.14, W * 0.42], [0.4, W * 0.46], [0.7, W * 0.44], [1, W * 0.3]], [[0, H * 0.22], [0.14, H * 0.43], [0.4, H * 0.45], [0.7, H * 0.47], [1, H * 0.34]], null, 2.2), 0]);
      B.push([mir(ell([W * 0.36, H * 0.42, -L * 0.26], [W * 0.2, H * 0.38, L * 0.17], 0.25)), 0.2 * H], [mir(ell([W * 0.3, H * 0.5, L * 0.25], [W * 0.17, H * 0.4, L * 0.12], -0.2)), 0.2 * H]);
      for (const sd of [1, -1]) {
        B.push([cone([sd * W * 0.44, H * 0.16, -L * 0.24], [sd * W * 0.5, H * 0.1, -L * 0.02], r7 * 1.1, r7 * 0.75), 0.1 * H], [ell([sd * W * 0.5, H * 0.09, L * 0.02], [r7 * 1.0, r7 * 0.72, r7 * 1.5]), 0.05 * H]);
        if (sd !== omit) B.push([cone([sd * W * 0.32, H * 0.3, L * 0.27], [sd * W * 0.32, r7 * 0.95, L * 0.42], r7 * 1.4, r7 * 0.95), 0.12 * H], [cone([sd * W * 0.32, r7 * 0.95, L * 0.42], [sd * W * 0.31, r7 * 0.85, L * 0.5 + 0.1], r7 * 0.92, r7 * 0.78), 0.05 * H], [ell([sd * W * 0.31, r7 * 0.8, L * 0.5 + 0.13], [r7 * 1.05, r7 * 0.78, r7 * 1.45]), 0.04 * H]);
      }
      B.push([cone([0, H * 0.62, L * 0.26], [0, lerp(H * 0.62, py, 0.55), lerp(L * 0.26, pz, 0.6)], q.nk[0] * 1.1, q.nk[0] * 0.9), 0.2 * H], [cone([0, lerp(H * 0.62, py, 0.55), lerp(L * 0.26, pz, 0.6)], [0, py - 0.02, pz], q.nk[0] * 0.92, q.nk[1]), 0.1 * H]);
      let hx = [], HD = [], c = Math.cos(q.tilt), sn = Math.sin(q.tilt), T = (p) => [p[0], py + p[1] * c - p[2] * sn, pz + p[1] * sn + p[2] * c];
      if (q.hd === "lion") { const g = lionHead(py, pz, q.tilt, q.k || 1); HD = g.L; hx = g.X; }
      else if (q.hd === "long") {
        const l = q.hl, wi = (t) => tab(q.W0, t), de = (t) => tab(q.D0, t);
        HD = [[loft(T([0, 0, -0.03]), T([0, -0.03, l]), q.W0, q.D0, null, 2.3), 0], [mir(ell(T([wi(0.3) * 0.62, de(0.3) * 0.45, l * 0.36]), [wi(0.3) * 0.4, de(0.3) * 0.3, l * 0.12], q.tilt)), 0.02], [ell(T([0, -de(0.8) * 0.62, l * 0.78]), [wi(0.8) * 0.72, de(0.8) * 0.5, l * 0.2], q.tilt), 0.02], [ell(T([0, -0.03, l * 0.95]), [wi(1) * 1.15, de(1) * 1.05, 0.035], q.tilt), 0.02]];
        for (const sd of [1, -1]) { hx.push(ball(T([sd * wi(0.36) * 0.92, de(0.36) * 0.35, l * 0.42]), [0.013, 0.015, 0.017].map((v) => v * (0.7 + wi(0.3) * 4)), 0.3)); hx.push(ball(T([sd * wi(1) * 0.5, -0.02, l + 0.022]), [0.009, 0.007, 0.008], 0.35)); }
        { const M = []; for (let i = 0; i <= 10; i++) { const u = i / 5 - 1, a = u * 1.25; M.push(T([Math.sin(a) * (wi(0.92) * 1.06), -0.03 - de(0.9) * 0.42, l * 0.9 + Math.cos(a) * 0.05])); } hx.push(one(tm_vkTube(M, 0.0045, { seg: 18, rad: 5 }), 0.4)); }
      }
      const nz = (x, y, z) => { const a = Math.sin(x * 47 + 2.1 * Math.sin(z * 23)) * Math.sin(y * 43 + 1.7 * Math.sin(x * 29)) * Math.sin(z * 45 + 1.9 * Math.sin(y * 31)); return a; };
      const b0 = blend(B), h0 = HD.length ? blend([[HD[0][0], 0]].concat(HD.slice(1))) : null, M0 = q.mane ? blend([[ell([0, py - 0.07, pz - 0.09], [0.205, 0.245, 0.14], -0.25), 0], [cone([0, H * 0.75, L * 0.24], [0, py - 0.06, pz - 0.1], 0.17, 0.19), 0.08]]) : null, lk = mane(py - 0.05, pz - 0.08, 0.03);
      const f = (x, y, z) => { let d = b0(x, y, z); if (q.wool) d -= 0.017 * nz(x, y, z) + 0.012; if (q.fur) d -= 0.007 * nz(x * 1.3, y * 0.5, z * 1.2); if (M0) { const m = M0(x, y, z); if (m < 0.2) d = smin(d, lk(x, y, z, m), 0.035); } if (h0) d = smin(d, h0(x, y, z), 0.025); return Math.max(d, 0.004 - y); };
      const spot = (x, y, z) => { let m = 9; for (let i = 0; i < 46; i++) { const a = i * 2.4, zz = -L * 0.44 + L * 0.8 * ((i * 0.618) % 1), px = Math.sin(a) * W * 0.5, pyy = H * 0.5 + Math.cos(a) * H * 0.5; m = Math.min(m, Math.hypot(x - px, y - pyy, z - zz)); } return m; };
      P.push(mesh(f, [-W * 0.75 - 0.05, -0.02, -L * 0.62], [W * 0.75 + 0.05, py + 0.32, Math.max(L * 0.5 + 0.26, pz + 0.42)], h, (x, y, z) => { const m = M0 ? M0(x, y, z) : 9; if (q.spots && y > H * 0.25) { const s7 = spot(x, y, z); return s7 < 0.03 && s7 > 0.012 ? 0.55 : 1; } if (q.wool) return 0.86 + 0.14 * ss(-0.4, 0.5, nz(x, y, z)) + (h0(x, y, z) < 0.02 ? 0.05 : 0); return m < 0.05 && h0(x, y, z) > 0.012 ? 0.72 + 0.28 * ss(-0.02, 0.026, 0.03 - lk(x, y, z, 0)) : 1; }));
      for (const g of hx) P.push(g);
      if (q.hd === "ox") { const g = oxHead(0.46, 0.85, 0.032, 0.35).clone(); g.scale(0.46, 0.46, 0.46); g.rotateX(q.tilt); g.translate(0, py, pz); P.push(g); }
      const eD = q.hd === "lion" ? (q.k || 1) : 1;
      for (const sd of [1, -1]) {
        if (q.ears === "up") P.push(ear(T([sd * 0.062 * eD, 0.075 * eD, 0.02]), [sd * 0.22, c, sn], [sd * 0.35, 0, 1], q.hd === "lion" ? 0.075 : 0.12, q.hd === "lion" ? 0.034 : 0.042, 0.95));
        else if (q.ears === "round") P.push(ball(T([sd * (q.hd === "lion" ? 0.088 * eD : 0.115), q.hd === "lion" ? 0.105 * eD : 0.12, 0.02]), [0.04, 0.045, 0.02], 1), ball(T([sd * (q.hd === "lion" ? 0.087 * eD : 0.114), q.hd === "lion" ? 0.103 * eD : 0.118, 0.035]), [0.026, 0.03, 0.012], 0.62));
        else if (q.ears === "down") P.push(ear(T([sd * 0.066, 0.035, 0.02]), [sd * 0.75, -0.75, 0.1], [sd * 0.3, 0.3, 1], 0.13, 0.036, 0.95));
        else if (q.ears === "side") P.push(ear(T([sd * 0.05, 0.035, 0.01]), [sd * 1, 0.2, -0.15], [0, 0.4, 1], 0.12, 0.034, 0.95));
        else if (q.mane) P.push(ball(T([sd * 0.1, 0.118, 0.0]), [0.04, 0.046, 0.022], 1), ball(T([sd * 0.099, 0.114, 0.017]), [0.026, 0.031, 0.013], 0.6));
        if (q.horns) P.push(one(tm_vkTube([T([sd * 0.028, 0.055, 0.03]), T([sd * 0.034, 0.09, 0.015]), T([sd * 0.042, 0.12, -0.012]), T([sd * 0.05, 0.133, -0.045])], (u) => 0.016 * (1 - u) + 0.004 + (u < 0.7 ? 0.0012 * Math.sin(u * 60) : 0), { seg: 20, rad: 8 }), 0.9));
        if (q.antlers) { P.push(one(tm_vkTube([T([sd * 0.026, 0.05, 0.02]), T([sd * 0.05, 0.14, -0.02]), T([sd * 0.12, 0.24, -0.05]), T([sd * 0.14, 0.34, 0.0])], (u) => 0.014 - 0.009 * u, { seg: 18, rad: 7 }), 0.92)); for (const [a, b] of [[[0.036, 0.09, 0.0], [0.05, 0.13, 0.1]], [[0.085, 0.19, -0.04], [0.06, 0.28, 0.04]], [[0.12, 0.25, -0.045], [0.2, 0.31, -0.03]]]) P.push(one(tm_vkTube([T([sd * a[0], a[1], a[2]]), T([sd * (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.01, (a[2] + b[2]) / 2]), T([sd * b[0], b[1], b[2]])], (u) => 0.01 - 0.007 * u, { seg: 8, rad: 6 }), 0.92)); }
        if (sd !== omit) { if (q.hoof) for (const e of [1, -1]) P.push(ball([sd * W * 0.31 + e * r7 * 0.42, r7 * 0.72, L * 0.5 + 0.15 + r7 * 0.8], [r7 * 0.42, r7 * 0.66, r7 * 0.75], 0.5)); else for (let i = -1.5; i <= 1.5; i++) P.push(ball([sd * W * 0.31 + i * r7 * 0.46, r7 * 0.55, L * 0.5 + 0.13 + r7 * 1.25 - Math.abs(i) * r7 * 0.18], [r7 * 0.27, r7 * 0.42, r7 * 0.45], 1)); }
      }
      if (q.beard) P.push(one(tm_vkTube([T([0, -0.055, 0.15]), T([0, -0.11, 0.155]), T([0, -0.17, 0.14])], (u) => 0.018 * (1 - u) + 0.002, { seg: 8, rad: 7 }), 0.85));
      if (q.tail) { const k = q.tl || 1, a = L * 0.46, w = q.bushy ? (u) => 0.022 + 0.045 * Math.sin(Math.PI * Math.min(1, u * 0.95 + 0.05)) : (u) => lerp(q.tail[0], q.tail[1], u) * (q.mane && u > 0.86 ? 2.1 : kind === "ox" && u > 0.84 ? 1.9 : 1); P.push(one(tm_vkTube(k < 0.5 ? [[0, H * 0.66, -a + 0.02], [0, H * 0.72, -a - 0.05 * k * 4], [0, H * 0.62, -a - 0.09 * k * 4]] : [[0, H * 0.52, -a + 0.03], [0.02, H * 0.3, -a - 0.09], [0.07, 0.045, -a - 0.12], [W * 0.42, 0.04, -a - 0.03], [W * 0.62, 0.04, -a + 0.2 * k], [W * 0.6, 0.045, -a + 0.34 * k]], w, { seg: 30, rad: 9 }), 1)); }
      return (LYC[key] = { geo: mergeGeometries(P) });
    };
    // ==================== הצאן ====================
    // הכבש והתיש במידות של lambKit (sheni/src/10-core.js): הגב 1.1, הגוף 1.1 לאורך, הראש 0.43; אותם מפרקים (הראש, ארבע הרגליים) ואותו ראש צוואר, כדי שכל ההדגמות יחזיקו בו כמו שהחזיקו.
    // הצמר - רעש חלק שדוחף את פני השדה החוצה, והשקעים כהים מעט; על פניו תלתלים קטנים (bump), ולכן לכל משולש UV לפי הצד שאליו הוא פונה (boxUV), בלי תפר ובלי מריחה
    const h3 = (x, y, z) => { const q = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return q - Math.floor(q); }, vn = (x, y, z) => { const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), f = (t) => t * t * (3 - 2 * t), xf = f(x - xi), yf = f(y - yi), zf = f(z - zi); return lerp(lerp(lerp(h3(xi, yi, zi), h3(xi + 1, yi, zi), xf), lerp(h3(xi, yi + 1, zi), h3(xi + 1, yi + 1, zi), xf), yf), lerp(lerp(h3(xi, yi, zi + 1), h3(xi + 1, yi, zi + 1), xf), lerp(h3(xi, yi + 1, zi + 1), h3(xi + 1, yi + 1, zi + 1), xf), yf), zf); };
    const curl = (x, y, z) => 0.6 * vn(x * 8 + 3.1, y * 8 + 7.7, z * 8 + 1.3) + 0.4 * vn(x * 19 + 9.2, y * 19 + 4.4, z * 19 + 6.6);
    const boxUV = (g, k, on) => {   // on(i) - הקודקוד בצמר; משולש שאינו בצמר - UV קבוע (בלי תלתלים)
      const P = g.attributes.position, N = g.attributes.normal, C = g.attributes.color, I = g.index.array, M = new Map(), pos = [], nor = [], col = [], uv = [], idx = [];
      for (let t = 0; t < I.length; t += 3) {
        const v = [I[t], I[t + 1], I[t + 2]]; let ax = 3; if (!on || on(v[0]) + on(v[1]) + on(v[2]) >= 2) { const a = Math.abs(N.getX(v[0]) + N.getX(v[1]) + N.getX(v[2])), b = Math.abs(N.getY(v[0]) + N.getY(v[1]) + N.getY(v[2])), c = Math.abs(N.getZ(v[0]) + N.getZ(v[1]) + N.getZ(v[2])); ax = a >= b && a >= c ? 0 : b >= c ? 1 : 2; }
        for (const i of v) { const key = i * 4 + ax; let q = M.get(key); if (q === undefined) { q = pos.length / 3; M.set(key, q); const x = P.getX(i), y = P.getY(i), z = P.getZ(i); pos.push(x, y, z); nor.push(N.getX(i), N.getY(i), N.getZ(i)); col.push(C.getX(i), C.getY(i), C.getZ(i)); if (ax === 3) uv.push(0.5, 0.5); else if (ax === 0) uv.push(z * k, y * k); else if (ax === 1) uv.push(z * k + 0.37, x * k); else uv.push(x * k, y * k + 0.61); } idx.push(q); }
      }
      const o = new BufferGeometry(); o.setAttribute("position", new Float32BufferAttribute(pos, 3)); o.setAttribute("normal", new Float32BufferAttribute(nor, 3)); o.setAttribute("color", new Float32BufferAttribute(col, 3)); o.setAttribute("uv", new Float32BufferAttribute(uv, 2)); o.setIndex(idx); return o;
    };
    const rgb = (h) => { const c = new Color(h); return [c.r, c.g, c.b]; }, dye = (g, h) => { const c = Array.isArray(h) ? h : rgb(h), A = g.attributes.color; for (let i = 0; i < A.count; i++) A.setXYZ(i, c[0], c[1], c[2]); return g; };
    const SH_T = [[-0.64, -0.1], [-0.6, 0.08], [-0.55, 0.17], [-0.47, 0.235], [-0.36, 0.268], [-0.2, 0.272], [-0.02, 0.272], [0.16, 0.282], [0.3, 0.29], [0.42, 0.275], [0.52, 0.24], [0.6, 0.12]], SH_B = [[-0.64, -0.12], [-0.6, -0.2], [-0.55, -0.24], [-0.47, -0.262], [-0.36, -0.258], [-0.2, -0.25], [-0.02, -0.282], [0.16, -0.31], [0.3, -0.325], [0.42, -0.3], [0.52, -0.225], [0.6, -0.04]], SH_W = [[-0.64, 0.07], [-0.6, 0.15], [-0.55, 0.2], [-0.47, 0.24], [-0.36, 0.256], [-0.2, 0.266], [-0.02, 0.272], [0.16, 0.262], [0.3, 0.236], [0.42, 0.2], [0.52, 0.15], [0.6, 0.07]];
    const SHEEP = { WOOL: 0xf0e9da, FACE: 0xebe1d3, MUZ: 0xe6d3c6, NOSE: 0xc79d94, EARC: 0xe6d2c5, LEG: 0xe8decd, HOOF: 0x3b322c, EYE: 0x16110d, HORN: 0xc9b99c, amp: 0.034, fringe: 1 }, GOAT = { goat: 1, WOOL: 0x5a4231, FACE: 0x4c382b, MUZ: 0x3a2b22, NOSE: 0x2a201b, EARC: 0x6a4e3c, LEG: 0x3e2e24, HOOF: 0x2a231f, EYE: 0x2a1c0c, HORN: 0x6e6252, amp: 0.008, fringe: 0 };
    const SHC = {}, memo = (k, f) => SHC[k] || (SHC[k] = f());
    // הגוף. o: cy - גובה מרכזו, flat - כמה הוא שקוע (רובץ), k - גובה השרירים, neck: [[y, z], [y, z]] - מן הכתפיים אל הראש (יחסית ל־cy), nw - עוביו, tail: "down" / "lie" / "hung" / "up" / 0, haunch, legs - שורשי הרגליים (לתנוחה קבועה), h
    const sheepBody = (o, T) => {
      T = T || SHEEP; const cy = o.cy, fl = o.flat || 1, kq = o.k || 1, nk = o.neck || [[-0.04, 0.3], [0.36, 0.68]], nw = o.nw || 1, amp = T.amp, gt = T.goat ? 0.88 : 1;
      const trunk = (x, y, z) => { const Z = cl(z, -0.64, 0.6), t = tab(SH_T, Z) * fl, b = tab(SH_B, Z) * fl * (T.goat ? 0.9 : 1), hw = tab(SH_W, Z) * gt, m = cy + (t + b) / 2, hy = (t - b) / 2, r = Math.pow(Math.pow(Math.abs(x) / hw, 2.3) + Math.pow(Math.abs(y - m) / hy, 2.3), 1 / 2.3), d = (r - 1) * Math.min(hw, hy) * 0.9, ov = Math.abs(z - Z); return ov > 0 ? Math.hypot(Math.max(0, d), ov) : d; };
      const L = [[trunk, 0], [mir(ell([0.14 * gt, cy - 0.12 * kq, 0.3], [0.105, 0.215 * kq, 0.15], 0.12, 0, 0)), 0.1]];
      if (o.haunch !== false) L.push([mir(ell([0.13 * gt, cy - 0.13 * kq, -0.4], [0.128, 0.235 * kq, 0.19], -0.15, 0, 0)), 0.1]);
      L.push([loft([0, cy + nk[0][0], nk[0][1]], [0, cy + nk[1][0], nk[1][1]], [[0, 0.19 * nw * gt], [0.4, 0.155 * nw * gt], [0.68, 0.13 * nw * gt], [0.9, 0.11 * gt], [1, 0.1 * gt]], [[0, 0.25 * nw], [0.4, 0.19 * nw], [0.68, 0.155 * nw], [0.9, 0.125], [1, 0.115]], null, 2.1), 0.13], [ell([0, cy - 0.13 * fl, 0.46], [0.13 * gt, 0.17 * fl, 0.13]), 0.1]);
      if (o.legs) for (const q of o.legs) L.push([mir(cone(q[0], q[1], q[2], q[3])), q[4]]);
      const f0 = blend(L); let tl = null;
      const T3 = (c, r, rx) => { const e = ell(c, r, rx || 0, 0, 0), e2 = mir(ell([0.062, c[1] - r[1] * 0.42 * Math.cos(rx || 0), c[2] - r[1] * 0.42 * Math.sin(rx || 0)], [r[0] * 0.56, r[1] * 0.5, r[2] * 1.12], rx || 0, 0, 0)); return (x, y, z) => smin(e(x, y, z), e2(x, y, z), 0.03); };   // האליה: רחבה, ושתי אונות בתחתיתה
      if (o.tail === "down") tl = T3([0, cy - 0.15, -0.632], [0.15, 0.25, 0.06], 0.13); else if (o.tail === "lie") tl = T3([0, cy - 0.12, -0.72], [0.145, 0.2, 0.06], 0.75); else if (o.tail === "hung") tl = T3([0, cy + 0.27, -0.42], [0.145, 0.21, 0.05], -1.52); else if (o.tail === "up") tl = cone([0, cy + 0.16, -0.6], [0, cy + 0.28, -0.7], 0.045, 0.026);
      const wl = (x, y, z) => { const a = amp * (tl && tl(x, y, z) < 0.02 ? 0.55 : 1); return a * (curl(x, y, z) - 0.38); }, f1 = tl ? (x, y, z) => smin(f0(x, y, z), tl(x, y, z), o.tail === "hung" ? 0.02 : 0.03 + 0.09 * ss(cy - 0.12, cy + 0.08, y)) : f0, f = (x, y, z) => { const d = f1(x, y, z); return d < 0.12 && d > -0.12 ? d - wl(x, y, z) : d; };
      const W = rgb(T.WOOL), W2 = T.goat ? rgb(0x3a2a1f) : null, lo = [-0.36, Math.max(-0.02, Math.min(cy - 0.52 * kq, o.lowest == null ? 9 : o.lowest)), -0.84], hi = [0.36, cy + Math.max(0.42, nk[1][0] + 0.2), Math.max(0.72, nk[1][1] + 0.18)], ylo = Math.min(lo[1], cy + nk[1][0] - 0.2);
      const g = mesh(f, [lo[0], ylo, lo[2]], hi, o.h || 0.03, (x, y, z, nx, ny) => { const q = curl(x, y, z), sh = (T.goat ? 0.9 : 0.78) + (T.goat ? 0.2 : 0.3) * q, u = 1 - 0.1 * ss(0.1, -0.9, ny), b = W2 ? ss(0.05, 0.16, y - cy - 0.12 * fl) * ss(0.12, 0.03, Math.abs(x)) : 0; return [0, 1, 2].map((c) => (W2 ? lerp(W[c], W2[c], b) : W[c]) * sh * u * (c === 2 ? 0.985 : 1)); }, { uv: false });
      return boxUV(g, 4.6);
    };
    // הרגל, מן המפרק שלה (0) למטה: צמר עד מעל הברך, ומשם שער קצר; הברך, הקנה, הפרק והפרסה הסדוקה. big - ירך של כבש תלוי (עד הגוף)
    const sheepLeg = (hind, T, big, q9) => {
      T = T || SHEEP; const L = [], a = T.amp * 0.55, wy = T.goat ? -0.14 : hind ? -0.27 : -0.25, X = [];
      if (hind) {
        if (big) L.push([cone([0, 0.14, -0.07], [0, -0.06, -0.056], 0.135, 0.142), 0], [cone([0, -0.06, -0.056], [0, -0.24, -0.046], 0.14, 0.074), 0.07]); else L.push([cone([0, 0.03, 0.0], [0, -0.1, 0.004], 0.108, 0.102), 0], [cone([0, -0.1, 0.012], [0, -0.23, -0.03], 0.104, 0.068), 0.05], [ell([0, -0.02, -0.02], [0.1, 0.13, 0.13]), 0.06]);
        L.push([cone([0, -0.23, -0.032], [0, -0.355, -0.08], 0.06, 0.041), 0.05], [ell([0, -0.37, -0.088], [0.038, 0.04, 0.043]), 0.03], [ell([0, -0.352, -0.112], [0.02, 0.034, 0.02]), 0.03], [cone([0, -0.38, -0.082], [0, -0.55, -0.045], 0.0345, 0.0295), 0.025], [ell([0, -0.588, -0.04], [0.037, 0.03, 0.04]), 0.02], [cone([0, -0.592, -0.036], [0, -0.63, -0.018], 0.031, 0.036), 0.02]);
        X.push([-0.66, -0.012]);
      } else {
        L.push([cone([0, 0.03, 0], [0, -0.13, 0.006], 0.098, 0.082), 0], [cone([0, -0.13, 0.006], [0, -0.25, 0.01], 0.08, 0.05), 0.05], [cone([0, -0.25, 0.01], [0, -0.33, 0.014], 0.044, 0.039), 0.04], [ell([0, -0.338, 0.018], [0.041, 0.043, 0.045]), 0.025], [cone([0, -0.35, 0.012], [0, -0.51, 0.004], 0.0345, 0.029), 0.025], [ell([0, -0.547, 0.0], [0.037, 0.03, 0.04]), 0.02], [cone([0, -0.55, 0.004], [0, -0.59, 0.022], 0.031, 0.036), 0.02]);
        X.push([-0.62, 0.028]);
      }
      const f0 = blend(L), isW = (x, y, z) => y > wy + 0.03 * (vn(x * 30 + 4, 2, z * 30 + 8) - 0.5), f = (x, y, z) => { const d = f0(x, y, z); return d < 0.08 && d > -0.08 ? d - ss(wy - 0.008, wy + 0.012, y) * (a * (curl(x, y, z) - 0.3) + (T.goat ? 0 : 0.006)) : d; };
      const W = rgb(T.WOOL), S = rgb(T.LEG), y0 = X[0][0], g = mesh(f, [-0.2, y0 + 0.012, -0.26], [0.2, big ? 0.32 : 0.18, 0.2], (big ? 0.021 : 0.0185) * (q9 || 1), (x, y, z) => { if (!isW(x, y, z)) { const k = T.goat ? 1 : 1 - 0.12 * ss(-0.45, -0.6, y); return S.map((v) => v * k); } const sh = 0.78 + 0.3 * curl(x, y, z); return W.map((v) => v * sh); }, { uv: false });
      const P = g.attributes.position, w = new Uint8Array(P.count); for (let i = 0; i < P.count; i++) w[i] = isW(P.getX(i), P.getY(i), P.getZ(i)) ? 1 : 0; const R = [boxUV(g, 4.6, (i) => w[i])];
      for (const [y, z] of X) for (const q of [1, -1]) { const b = new SphereGeometry(1, 10, 8), p = b.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), yy = cl(p.getY(i) * 1.5, -1, 1) * 0.5 + 0.5, zz = p.getZ(i), n = 1 - 0.22 * yy; p.setXYZ(i, Math.max(-0.017, x * 0.022 * n) + q * 0.0185, y + yy * 0.05, z + zz * 0.047 * n + (1 - yy) * 0.012); } b.computeVertexNormals(); R.push(dye(one(b, 1), T.HOOF)); }
      return mergeGeometries(R);
    };
    // הראש: אף רומאי, גבות, לחיים, שפתיים, נחיריים ועיניים בצדדים; אוזניים שמוטות, וקרניים (תמיד ד, ג: ״וקרניו בין אצבעותיו״). המסגרת: העורף ב־0, החוטם אל +z
    const sheepHead = (T, q9) => {
      T = T || SHEEP; const R = [], gt = T.goat, L = [[loft([0, 0.006, -0.055], [0, -0.036, 0.352], [[0, 0.06], [0.12, 0.088], [0.3, 0.093], [0.48, 0.074], [0.68, 0.056], [0.88, 0.046], [1, 0.032]], [[0, 0.07], [0.15, 0.098], [0.33, 0.1], [0.52, 0.084], [0.72, 0.065], [0.9, 0.055], [1, 0.042]], [[0, 0], [0.35, 0.006], [0.6, gt ? 0.0 : 0.012], [0.85, 0.002], [1, -0.004]], 2.35), 0],
        [mir(ell([0.066, 0.043, 0.095], [0.026, 0.02, 0.036])), 0.03], [mir(ell([0.05, -0.046, 0.095], [0.036, 0.046, 0.066])), 0.035], [ell([0, -0.028, 0.333], [0.042, 0.034, 0.036]), 0.02], [ell([0, -0.068, 0.318], [0.034, 0.017, 0.042]), 0.016]];
      const cap = ell([0, 0.07, -0.004], [0.088, 0.052, 0.092]), f0 = blend(L), f = (x, y, z) => { let d = f0(x, y, z); if (T.fringe) d = smin(d, cap(x, y, z) - 0.03 * (curl(x * 1.6, y * 1.6, z * 1.6) - 0.35), 0.012); return d; };
      const isW = (x, y, z) => T.fringe && cap(x, y, z) < 0.014, F = rgb(T.FACE), MZ = rgb(T.MUZ), NS = rgb(T.NOSE), W = rgb(T.WOOL);
      const g = mesh(f, [-0.14, -0.13, -0.13], [0.14, 0.16, 0.4], 0.0128 * (q9 || 1), (x, y, z) => { if (isW(x, y, z)) { const s = 0.78 + 0.3 * curl(x * 1.6, y * 1.6, z * 1.6); return W.map((v) => v * s); } const m = ss(0.2, 0.33, z), n = ss(0.35, 0.364, z) * ss(-0.052, -0.034, y) * ss(0.034, 0.02, Math.abs(x)), k = 1 - 0.13 * ss(0.03, 0.0, Math.hypot(Math.abs(x) - 0.086, y - 0.024, (z - 0.1) * 0.8)); return [0, 1, 2].map((c) => lerp(lerp(F[c], MZ[c], m), NS[c], n) * k); }, { uv: false });
      const P = g.attributes.position, w = new Uint8Array(P.count); for (let i = 0; i < P.count; i++) w[i] = isW(P.getX(i), P.getY(i), P.getZ(i)) ? 1 : 0; R.push(boxUV(g, 6, (i) => w[i]));
      const FX = (x, y, z, q) => { let k = 1; for (let i = 0; i < 20; i++) { const d = f0(x * k, y, z * (q ? k : 1)); if (Math.abs(d) < 3e-4) break; k += cl(-d * 4, -0.05, 0.05); } return x * k; };
      for (const sd of [1, -1]) {
        R.push(dye(ear([sd * 0.07, 0.05, -0.012], gt ? [sd * 1, -0.18, 0.1] : [sd * 1, -0.62, 0.02], [0, 0.25, 1], gt ? 0.17 : 0.155, 0.04, 1), T.EARC));
        const ex = FX(sd * 0.09, 0.024, 0.1); R.push(dye(ball([ex - sd * 0.0035, 0.024, 0.1], [0.0105, 0.0155, 0.0185], 1), T.EYE));
        R.push(dye(one(tube([[ex - sd * 0.006, 0.03, 0.078], [ex + sd * 0.0045, 0.041, 0.1], [ex - sd * 0.006, 0.031, 0.123]], 0.0058, 8, 6), 1), F.map((v) => v * 0.8)), dye(one(tube([[ex - sd * 0.006, 0.016, 0.08], [ex + sd * 0.003, 0.0085, 0.1], [ex - sd * 0.006, 0.016, 0.121]], 0.0042, 8, 6), 1), F.map((v) => v * 0.8)));   // העפעפיים
        { const nx = sd * 0.0165, ny = -0.021; let z = 0.33; for (let i = 0; i < 24; i++) z += cl(-f0(nx, ny, z) * 0.7, -0.01, 0.01); R.push(dye(ball([nx, ny, z - 0.001], [0.0088, 0.0038, 0.004], 1, new Quaternion().setFromEuler(new Euler(0, sd * 0.55, sd * 0.75))), 0x3a201c)); }   // הנחיר: סדק אלכסוני, על פני החוטם
        if (gt) R.push(dye(one(tube([[sd * 0.034, 0.09, 0.03], [sd * 0.046, 0.16, 0.01], [sd * 0.064, 0.22, -0.05], [sd * 0.086, 0.25, -0.13]], (u) => 0.024 * (1 - u) + 0.005, 18, 9), 1), T.HORN));
        else R.push(dye(one(tube([[sd * 0.042, 0.084, 0.022], [sd * 0.074, 0.11, -0.004], [sd * 0.107, 0.107, -0.038], [sd * 0.13, 0.08, -0.062], [sd * 0.139, 0.046, -0.066], [sd * 0.134, 0.018, -0.052], [sd * 0.124, 0.002, -0.034]], (u) => (0.022 * (1 - u) + 0.004) * (1 + 0.05 * Math.sin(u * 70)), 26, 9), 1), T.HORN));
      }
      { const M = []; for (let i = 0; i <= 14; i++) { const a = (i / 14 - 0.5) * 2.5, dx = Math.sin(a), dz = Math.cos(a); let r = 0.02; for (let q = 0; q < 30; q++) r += cl(-f0(dx * r, -0.0535, 0.318 + dz * r) * 0.6, -0.008, 0.008); M.push([dx * r, -0.0535 - 0.004 * Math.cos(a * 1.3), 0.318 + dz * r]); } R.push(dye(one(tm_vkTube(M, 0.0024, { seg: 26, rad: 5 }), 1), 0x6e4a42)); const F2 = []; for (const y of [-0.024, -0.034, -0.044, -0.0535]) { let z = 0.33; for (let i = 0; i < 24; i++) z += cl(-f0(0, y, z) * 0.7, -0.01, 0.01); F2.push([0, y, z]); } R.push(dye(one(tm_vkTube(F2, 0.0015, { seg: 8, rad: 5 }), 1), 0x7a524a)); }   // קו הפה, והחריץ שממנו אל האף
      if (gt) R.push(dye(one(tube([[0, -0.085, 0.3], [0, -0.13, 0.305], [0, -0.17, 0.296]], (u) => 0.02 * (1 - u) + 0.004, 8, 7), 1), T.LEG));   // הזקן
      return mergeGeometries(R);
    };
    // כבש שלם בתנוחה קבועה: stand, look, graze, lie. J - המפרקים: FX, FY, FZ, HX, HY, HZ, CY, HEAD
    const sheepPose = (name, J, T, q9) => memo("pose" + name + (T && T.goat ? "g" : "") + (q9 || 1), () => {   // q9 - כמה הרשת דלילה (1 - מקרוב)
      T = T || SHEEP; q9 = q9 || 1; const R = [], gk = (T.goat ? "g" : "") + q9, xf = (g, p, rx, ry) => { const q = g.clone(); q.applyMatrix4(new Matrix4().compose(new Vector3(...p), new Quaternion().setFromEuler(new Euler(rx || 0, ry || 0, 0, "YXZ")), new Vector3(1, 1, 1))); return q; }, head = memo("head" + gk, () => sheepHead(T, q9)), tail = T.goat ? "up" : "down";
      if (name === "lie") {
        const cy = 0.34; R.push(sheepBody({ cy, flat: 0.93, k: 0.6, neck: [[0.02, 0.31], [0.42, 0.65]], h: 0.03 * q9, tail: T.goat ? "up" : "lie", lowest: 0.0, legs: [[[0.17, 0.2, 0.26], [0.18, 0.1, 0.4], 0.085, 0.055, 0.06], [[0.2, 0.2, -0.36], [0.235, 0.11, -0.2], 0.12, 0.06, 0.07]] }, T), xf(head, [0, cy + 0.41, 0.655], 0.42, 0.25));
        const S = rgb(T.LEG), g = mesh(mir(blend([[cone([0.18, 0.09, 0.38], [0.178, 0.058, 0.57], 0.046, 0.041), 0], [ell([0.176, 0.055, 0.585], [0.042, 0.042, 0.045]), 0.02], [cone([0.2, 0.045, 0.57], [0.225, 0.042, 0.34], 0.033, 0.031), 0.012], [ell([0.225, 0.043, 0.33], [0.035, 0.035, 0.038]), 0.015], [cone([0.235, 0.1, -0.22], [0.25, 0.055, -0.1], 0.055, 0.037), 0.0], [ell([0.25, 0.052, -0.26], [0.03, 0.03, 0.045]), 0.05], [cone([0.25, 0.05, -0.24], [0.252, 0.044, 0.02], 0.036, 0.031), 0.03], [ell([0.252, 0.044, 0.03], [0.036, 0.036, 0.04]), 0.015]])), [-0.33, 0, -0.36], [0.33, 0.2, 0.68], 0.019 * Math.min(q9, 1.6), () => S, { uv: false });
        R.push(boxUV(g, 1, () => 0)); for (const sd of [1, -1]) for (const [z, dz, x] of [[0.288, -1, 0.226], [0.075, 1, 0.254]]) for (const q of [1, -1]) R.push(dye(ball([sd * x + q * 0.017, 0.03, z], [0.019, 0.028, 0.036], 1), T.HOOF));
      } else {
        const c = J.CY, lg = [[[J.FX, J.FY + 0.02, J.FZ], [J.FX, J.FY - 0.13, J.FZ + 0.006], 0.1, 0.086, 0.09], [[J.HX, J.HY + 0.02, J.HZ - 0.02], [J.HX, J.HY - 0.12, J.HZ + 0.006], 0.12, 0.1, 0.1]], w = name === "graze" ? 0.06 : 0;
        R.push(sheepBody({ cy: c, neck: name === "graze" ? [[0.04, 0.34], [-0.42, 0.775]] : null, nw: name === "graze" ? 0.95 : 1, tail, legs: lg, lowest: 0.4, h: 0.03 * q9 }, T));
        R.push(name === "graze" ? xf(head, [0, c - 0.43, 0.775], 1.22, 0) : xf(head, J.HEAD, name === "look" ? 0.3 : 0.5, name === "look" ? 0.75 : 0));
        for (const sd of [1, -1]) R.push(xf(memo("legF" + gk, () => sheepLeg(false, T, false, q9)), [sd * J.FX, J.FY, J.FZ], -w * sd, 0), xf(memo("legH" + gk, () => sheepLeg(true, T, false, q9)), [sd * J.HX, J.HY, J.HZ], 0, 0));
      }
      const g = mergeGeometries(R); g.computeBoundingSphere(); return g;
    });
    // החלקים לכבש שיש לו מפרקים: הגוף (עם הצוואר), הראש והרגליים; hung - תלוי: הירכיים חלק מן הרגליים, והאליה נופלת לאורך הגב
    const sheepParts = (J, T) => memo("parts" + (T && T.goat ? "g" : ""), () => ({ body: sheepBody({ cy: J.CY, tail: T && T.goat ? "up" : "down" }, T), head: memo("head" + (T && T.goat ? "g" : "") + 1, () => sheepHead(T)), legF: memo("legF" + (T && T.goat ? "g" : "") + 1, () => sheepLeg(false, T)), legH: memo("legH" + (T && T.goat ? "g" : "") + 1, () => sheepLeg(true, T)) }));
    const sheepHung = (J) => memo("hung", () => ({ body: sheepBody({ cy: J.CY, tail: "hung", haunch: false }), legH: sheepLeg(true, null, true) }));
    // ==================== העופות ====================
    // נוצה של מתכת: עלה עבה מעט, מן השורש p לכיוון d, אורכה l ורוחבה w; n - פניה. קנה דק לאורכה
    const plume = (p, d, n, l, w, th, c) => {
      const D = new Vector3(...d).normalize(), Nn = new Vector3(...n); Nn.addScaledVector(D, -Nn.dot(D)).normalize(); const S = new Vector3().crossVectors(Nn, D), pos = [], idx = [], nu = 6, nv = 8;
      for (const sd of [1, -1]) for (let i = 0; i <= nv; i++) for (let j = 0; j <= nu; j++) { const t = i / nv, u = (j / nu) * 2 - 1, hw = w * (t < 0.62 ? lerp(0.45, 1, ss(0, 0.5, t)) : Math.sqrt(Math.max(0.0009, 1 - Math.pow((t - 0.62) / 0.38, 2.2)))), z = sd * th * (1 - u * u) * (1 - 0.6 * t) + (sd > 0 ? th * 0.7 * Math.exp(-u * u * 30) * (1 - t) : 0) - th * 1.6 * t * t; pos.push(p[0] + D.x * t * l + S.x * u * hw + Nn.x * z, p[1] + D.y * t * l + S.y * u * hw + Nn.y * z, p[2] + D.z * t * l + S.z * u * hw + Nn.z * z); }
      const q = (nu + 1) * (nv + 1); for (let s = 0; s < 2; s++) for (let i = 0; i < nv; i++) for (let j = 0; j < nu; j++) { const a = s * q + i * (nu + 1) + j, b = a + nu + 1; if (s === 0) idx.push(a, a + 1, b, a + 1, b + 1, b); else idx.push(a, b, a + 1, a + 1, b, b + 1); }
      const g = new BufferGeometry(); g.setAttribute("position", new Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return one(g, c);
    };
    // קשקשי נוצות על גוף: שורות שחופפות זו על זו. s - לאורך (אל הזנב), t - לרוחב
    const scales = (s, t, rl, w) => { const q = 6.2832 * (s / rl + 0.24 * Math.cos(6.2832 * t / w)); return 0.5 - 0.5 * Math.cos(q + 0.55 * Math.sin(q)); };
    // עוף עומד או רובץ. bl, bh, bw - חצאי האורך, הגובה והרוחב; by - גובה אמצעו; tilt - זקיפותו; head [y, z], hr - גודל הראש; beak: hook / short; stand - גובה הרגליים
    const BIRD = {
      eagle: { bl: 0.24, bh: 0.155, bw: 0.145, by: 0.5, tilt: 1.05, head: [0.83, 0.075], hr: 0.078, beak: "hook", stand: 0.28, tail: [0.3, 9, 0.05, 0.9], brow: 1 },
      eagleSit: { bl: 0.22, bh: 0.15, bw: 0.14, by: 0.19, tilt: 0.5, head: [0.41, 0.19], hr: 0.075, beak: "hook", stand: 0.03, tail: [0.24, 9, 0.042, 0.35], wings: 1, brow: 1 }, hawk: { bl: 0.165, bh: 0.112, bw: 0.105, by: 0.145, tilt: 0.55, head: [0.31, 0.14], hr: 0.056, beak: "hook", stand: 0.025, tail: [0.2, 7, 0.032, 0.35], wings: 1, brow: 1 },
      dove: { bl: 0.15, bh: 0.1, bw: 0.095, by: 0.115, tilt: 0.3, head: [0.25, 0.13], hr: 0.05, beak: "short", stand: 0.02, tail: [0.17, 8, 0.03, 0.15], wings: 1 }, bird: { bl: 0.115, bh: 0.078, bw: 0.074, by: 0.092, tilt: 0.35, head: [0.19, 0.1], hr: 0.042, beak: "short", stand: 0.02, tail: [0.12, 7, 0.02, 0.2], wings: 1 },
      rooster: { bl: 0.165, bh: 0.125, bw: 0.105, by: 0.185, tilt: 0.45, head: [0.42, 0.14], hr: 0.05, beak: "short", stand: 0.05, tail: null, wings: 1, comb: 1 }, peacock: { bl: 0.17, bh: 0.115, bw: 0.105, by: 0.165, tilt: 0.45, head: [0.62, 0.2], hr: 0.042, beak: "short", stand: 0.04, tail: null, wings: 1, crest: 1, thin: 1 }
    };
    const BRC = {};
    const fowl = (kind, omit, h) => {   // omit: 1 / -1 - בלי כנף שמאל / ימין; 2 - בלי שתיהן
      omit = omit || 0; h = h || 0.017; const key = kind + omit + "|" + h; if (BRC[key]) return BRC[key]; const q = BIRD[kind]; if (!q) return null;
      const P = [], ct = Math.cos(q.tilt), st = Math.sin(q.tilt), T = (p) => [p[0], q.by + p[1] * ct + p[2] * st, -p[1] * st * 1 + p[2] * ct], hy = q.head[0], hz = q.head[1], r = q.hr, nr = q.thin ? r * 0.72 : r * 0.95;   // הגוף: +z שלו - אל החזה, מורם בזווית tilt
      const nk = T([0, q.bh * 0.35, q.bl * 0.62]), bodyF = ell([0, q.by, 0], [q.bw, q.bh, q.bl], -q.tilt), back = ell(T([0, q.bh * 0.12, -q.bl * 0.55]), [q.bw * 0.72, q.bh * 0.66, q.bl * 0.62], -q.tilt);
      const L = [[bodyF, 0], [back, 0.06], [cone(T([0, q.bh * 0.1, q.bl * 0.4]), [0, lerp(nk[1], hy, 0.5), lerp(nk[2], hz, 0.35)], q.bh * 0.78, nr * 1.15), 0.05], [cone([0, lerp(nk[1], hy, 0.5), lerp(nk[2], hz, 0.35)], [0, hy - r * 0.2, hz - r * 0.1], nr * 1.12, nr), 0.03], [ell([0, hy, hz], [r * 0.9, r * 0.95, r * 1.15]), 0.02]];
      if (q.stand > 0.1) for (const sd of [1, -1]) L.push([cone(T([sd * q.bw * 0.5, -q.bh * 0.55, -q.bl * 0.1]), [sd * q.bw * 0.52, q.stand * 0.75, 0.0], q.bw * 0.46, q.bw * 0.24), 0.05]);   // הירך המנוצה
      if (q.wings) for (const sd of [1, -1]) if (omit !== 2 && sd !== omit) L.push([ell(T([sd * q.bw * 0.86, q.bh * 0.12, -q.bl * 0.18]), [q.bw * 0.2, q.bh * 0.62, q.bl * 0.92], -q.tilt, 0, sd * 0.12), 0.012]);
      const base = blend(L), f = (x, y, z) => { let d = base(x, y, z); const Y = y - q.by, s = -(Y * st + z * ct), t = Y * ct - z * st, hd = Math.hypot(x, y - hy, z - hz); if (hd > r * 1.05) d -= (0.0022 + q.bl * 0.012) * (1 - scales(s + q.bl * 2, Math.atan2(x, t + q.bh * 0.3) * q.bw * 1.1, q.bl * 0.3, q.bw * 0.5)) * ss(r * 1.05, r * 1.5, hd); return d; };
      const mx = Math.max(q.bw * 1.3, 0.1);
      P.push(mesh(f, [-mx, 0, -q.bl * 1.6], [mx, hy + r * 1.6, Math.max(q.bl * 1.1, hz + r * 1.8)], h, (x, y, z) => { const Y = y - q.by, s = -(Y * st + z * ct), t = Y * ct - z * st, hd = Math.hypot(x, y - hy, z - hz); return hd < r * 1.2 ? 1 : 0.84 + 0.16 * (1 - scales(s + q.bl * 2, Math.atan2(x, t + q.bh * 0.3) * q.bw * 1.1, q.bl * 0.3, q.bw * 0.5)); }));
      // המקור, העיניים והגבות
      if (q.beak === "hook") P.push(one(tm_vkTube([[0, hy - r * 0.02, hz + r * 0.85], [0, hy + r * 0.02, hz + r * 1.35], [0, hy - r * 0.18, hz + r * 1.75], [0, hy - r * 0.62, hz + r * 1.82]], (u) => r * (0.36 * (1 - u) + 0.03), { seg: 14, rad: 9 }), 0.85)); else P.push(one(tm_vkTube([[0, hy - r * 0.05, hz + r * 0.85], [0, hy - r * 0.1, hz + r * 1.4], [0, hy - r * 0.22, hz + r * 1.85]], (u) => r * (0.26 * (1 - u) + 0.03), { seg: 10, rad: 8 }), 0.85));
      for (const sd of [1, -1]) { P.push(ball([sd * r * 0.72, hy + r * 0.2, hz + r * 0.5], [r * 0.17, r * 0.18, r * 0.18], 0.35)); if (q.brow) P.push(one(tm_vkTube([[sd * r * 0.55, hy + r * 0.36, hz + r * 0.86], [sd * r * 0.8, hy + r * 0.46, hz + r * 0.5], [sd * r * 0.88, hy + r * 0.38, hz + r * 0.1]], r * 0.1, { seg: 8, rad: 6 }), 1)); }
      // קצות האברות של הכנף המקופלת, והזנב
      if (q.wings) for (const sd of [1, -1]) if (omit !== 2 && sd !== omit) for (let i = 0; i < 5; i++) { const o = T([sd * (q.bw * 0.95 - i * 0.004), q.bh * (0.32 - 0.17 * i), -q.bl * (0.42 + 0.03 * i)]), e = T([sd * q.bw * 0.62, q.bh * (0.26 - 0.1 * i), -q.bl * (1.35 - 0.05 * i)]); P.push(plume(o, [e[0] - o[0], e[1] - o[1], e[2] - o[2]], [sd, 0.25, 0], Math.hypot(e[0] - o[0], e[1] - o[1], e[2] - o[2]) * 1.05, q.bl * 0.085, 0.006, 0.92)); }
      if (q.tail) { const [l, n, w, dn] = q.tail, o = T([0, 0, -q.bl * 0.95]); for (let i = 0; i < n; i++) { const u = (i / (n - 1)) * 2 - 1; P.push(plume([o[0] + u * 0.012, o[1] - 0.004 * Math.abs(i - (n - 1) / 2), o[2]], [u * 0.42, -Math.sin(dn), -Math.cos(dn)], [0, Math.cos(dn), -Math.sin(dn)], l * (1 - 0.1 * u * u), w, 0.007, 0.92)); } }
      // הרגליים: אצבעות וטפרים
      for (const sd of [1, -1]) { const x = sd * q.bw * 0.52, z = q.stand > 0.1 ? 0.0 : q.bl * 0.15; if (q.stand > 0.02) P.push(one(tm_vkTube([[x, Math.max(0.03, q.stand * 0.85), z], [x, q.stand * 0.4 + 0.012, z - 0.006], [x, 0.022, z + 0.004]], q.bw * 0.13, { seg: 8, rad: 7 }), 0.85));
        for (const a of [-0.5, 0, 0.5, Math.PI]) { const l = q.bl * (a > 3 ? 0.24 : 0.36), dx = Math.sin(a), dz = Math.cos(a); P.push(one(tm_vkTube([[x, 0.02, z], [x + dx * l * 0.5, 0.026, z + dz * l * 0.5], [x + dx * l * 0.9, 0.014, z + dz * l * 0.9], [x + dx * l * 1.12, 0.002, z + dz * l * 1.12]], (u) => q.bw * (0.085 * (1 - u * u) + 0.012), { seg: 9, rad: 6 }), 0.85)); } }
      if (q.comb) { for (let i = 0; i < 5; i++) { const a = -0.55 + i * 0.4; P.push(ball([0, hy + r * (0.95 + 0.42 * Math.cos(a - 0.2)), hz + r * (0.25 - 0.95 * Math.sin(a))], [r * 0.12, r * 0.4, r * 0.24], 0.8, new Quaternion().setFromEuler(new Euler(-a, 0, 0)))); } for (const sd of [1, -1]) P.push(ball([sd * r * 0.2, hy - r * 0.95, hz + r * 0.78], [r * 0.13, r * 0.42, r * 0.24], 0.8));   // הכרבולת
        for (const [x, k, l] of [[0, 1, 0.36], [0.02, 0.9, 0.34], [-0.02, 0.9, 0.34], [0.035, 0.74, 0.3], [-0.035, 0.74, 0.3], [0.015, 0.6, 0.26], [-0.015, 0.6, 0.26]]) { const o = T([x, q.bh * 0.3, -q.bl * 0.9]); P.push(one(tm_vkTube([o, [x * 1.3, o[1] + 0.17 * k, o[2] - 0.05], [x * 1.8, o[1] + 0.2 * k, o[2] - 0.16 * k], [x * 2.2, o[1] + 0.02, o[2] - 0.26 * k], [x * 2.4, o[1] - 0.12 * k, o[2] - 0.25 * k]], (u) => 0.017 * Math.sin(Math.PI * Math.min(1, 0.2 + u * 0.8)) + 0.002, { seg: 20, rad: 7 }), 0.92)); void l; } }
      if (q.crest) for (let i = -2; i <= 2; i++) { const a = i * 0.2; P.push(one(tm_vkTube([[0, hy + r * 0.8, hz], [Math.sin(a) * r * 1.2, hy + r * 1.7, hz - r * 0.2], [Math.sin(a) * r * 2.2, hy + r * 2.8, hz - r * 0.3]], r * 0.07, { seg: 6, rad: 5 }), 0.9), ball([Math.sin(a) * r * 2.25, hy + r * 2.9, hz - r * 0.31], [r * 0.24, r * 0.24, r * 0.16], 1)); }
      return (BRC[key] = { geo: mergeGeometries(P) });
    };
    // כנף פרושה של נשר, כחלק נע: הכתף ב־0; הכנף במישור של out ושל ״לאחור״ (-z). d - הכיוון שאליו היא פרושה
    const eagleWing = (d, l, b) => {   // b - הכיוון שאליו האברות יורדות מן הזרוע (בלעדיו: לאחור)
      const D = new Vector3(...d).normalize(), Bk = b ? new Vector3(...b).normalize() : new Vector3(0, 0, -1), N = new Vector3().crossVectors(D, Bk).normalize(), P = [], n = [N.x, N.y, N.z], mk = (s, b) => [D.x * s * l + Bk.x * b, D.y * s * l + Bk.y * b, D.z * s * l + Bk.z * b];
      P.push(one(tm_vkTube([[0, 0, 0], mk(0.28, -0.045), mk(0.55, -0.03), mk(0.74, 0.0)], (u) => 0.045 - 0.028 * u, { seg: 16, rad: 9 }), 1));
      for (let i = 0; i < 9; i++) { const u = i / 8, a = lerp(1.35, 0.12, u), o = mk(lerp(0.12, 0.72, u), 0.0), v = [D.x * Math.cos(a) + Bk.x * Math.sin(a), D.y * Math.cos(a) + Bk.y * Math.sin(a), D.z * Math.cos(a) + Bk.z * Math.sin(a)]; P.push(plume([o[0] - n[0] * 0.004 * i, o[1] - n[1] * 0.004 * i, o[2] - n[2] * 0.004 * i], v, n, l * lerp(0.42, 0.62, ss(0, 0.8, u)), 0.042, 0.007, 0.9)); }   // האברות
      for (let i = 0; i < 8; i++) { const u = i / 7, a = lerp(1.45, 0.55, u), o = mk(lerp(0.06, 0.62, u), -0.018), v = [D.x * Math.cos(a) + Bk.x * Math.sin(a), D.y * Math.cos(a) + Bk.y * Math.sin(a), D.z * Math.cos(a) + Bk.z * Math.sin(a)]; for (const sg of [1, -1]) P.push(plume([o[0] + sg * n[0] * 0.014, o[1] + sg * n[1] * 0.014, o[2] + sg * n[2] * 0.014], v, [n[0] * sg, n[1] * sg, n[2] * sg], l * 0.24, 0.036, 0.008, 1)); }   // הכיסוי, משני צדדיה
      return mergeGeometries(P);
    };
    // הרגל הקדמית של רובץ, כחלק נע: הכתף ב־0, לאורך +z
    const foreleg = (kind) => { const q = LYING[kind], r = q.H * 0.13, n = q.L * 0.22 + 0.1, f = blend([[cone([0, 0.05, -0.02], [0, 0.0, n * 0.3], r * 1.35, r * 0.95), 0], [cone([0, 0.0, n * 0.3], [0, -0.004, n], r * 0.92, r * 0.78), 0.03], [ell([0, -0.006, n + 0.03], [r * 1.05, r * 0.78, r * 1.45]), 0.03]]), P = [mesh(f, [-r * 2, -r * 2, -r * 2.2], [r * 2, 0.05 + r * 2, n + 0.05 + r * 2], 0.024)]; if (q.hoof) for (const e of [1, -1]) P.push(ball([e * r * 0.42, -0.012, n + 0.05 + r * 0.8], [r * 0.42, r * 0.66, r * 0.75], 0.5)); else for (let i = -1.5; i <= 1.5; i++) P.push(ball([i * r * 0.46, -0.02, n + 0.03 + r * 1.25 - Math.abs(i) * r * 0.18], [r * 0.27, r * 0.42, r * 0.45], 1)); return mergeGeometries(P); };
    // כנף מקופלת של עוף, כחלק נע: הכתף ב־0, לאורך +z; שורות נוצות משני צדדיה
    const wingFold = (l, w) => { const P = []; for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) for (const sg of [1, -1]) { const u = (i / 4) * 2 - 1; P.push(plume([sg * (0.012 - 0.002 * r), u * w * 0.62 * (1 - 0.12 * r), l * (r * 0.2 - 0.04)], [0, u * 0.12 - 0.06, 1], [sg, 0, 0], l * (0.42 + 0.05 * r), w * 0.24, 0.006, 0.9 + 0.1 * (r & 1))); } return mergeGeometries(P); };
    // זנב הטווס: מניפה של נוצות ארוכות, ובקצה כל אחת עין
    const fan = (y, z, l, n) => { const P = []; for (const [k, m, o] of [[1, n, 0], [0.72, n - 1, 0.5]]) for (let i = 0; i < m; i++) { const a = Math.PI * (i + 0.5 + o) / n, dx = Math.cos(a), dy = Math.sin(a), q = l * k; P.push(plume([dx * 0.03, y + dy * 0.02, z + (k < 1 ? 0.012 : 0)], [dx, dy, -0.12], [0, 0, 1], q, 0.052 * k + 0.008, 0.008, 0.88)); P.push(ball([dx * q * 0.86, y + dy * q * 0.86, z - 0.1 * q + (k < 1 ? 0.022 : 0.012)], [0.03 * k, 0.03 * k, 0.012], 1), ball([dx * q * 0.86, y + dy * q * 0.86, z - 0.1 * q + (k < 1 ? 0.032 : 0.022)], [0.014 * k, 0.014 * k, 0.008], 0.5)); } return mergeGeometries(P); };
    // ==================== מהירות ====================
    // lazy: הגאומטריה המפורטת נבנית רק כשהעצם נראה בפעם הראשונה (ולא יותר מאחת בכל עשירית שנייה); עד אז - הקלה.  herd: עדר בתנוחה אחת - InstancedMesh, מקרוב מפורט ומרחוק קל
    let lzT = -1e9; const lazy = (m, fn) => { m.onBeforeRender = () => { const t = performance.now(); if (Math.abs(t - lzT) < 90) return; delete m.onBeforeRender; /* SCAN_702 (B-044): פונקציה ריקה שנשארה על הגוף הוציאה אותו ממנגנון ההסתרה (engine.js) */ m.geometry = fn(); lzT = performance.now(); }; return m; };
    const herd = (mats, mat, near, far, dist) => {
      const n = mats.length, c = new Vector3(), v = new Vector3(), lod = new LOD(); for (const m of mats) c.add(v.setFromMatrixPosition(m)); c.divideScalar(n || 1);
      const mk = (g) => { const im = new InstancedMesh(g, mat, n); im.position.copy(c).negate(); mats.forEach((m, i) => im.setMatrixAt(i, m)); im.instanceMatrix.needsUpdate = true; im.castShadow = true; im.computeBoundingSphere(); return im; };
      const F = mk(far()), N = lazy(mk(F.geometry), near); lod.position.copy(c); lod.addLevel(N, 0); lod.addLevel(F, dist, 0.05); return { lod, N, F };
    };
    return { herd, lazy, foreleg, wingFold, fan, fowl, eagleWing, plume, lying, LYING, lion, lionLeg, lionHead, mane, cl, ss, lerp, smin, tab, cone, ell, loft, mir, blend, mesh, one, tube, ear, ball, sheepParts, sheepHung, sheepPose, GOAT, SHEEP, boxUV, ox, oxHead, oxHeadParts, oxLiveGeo, oxRig, oxTail, oxLiveHead, oxField, oxDef, hoofs };
  })();
  // ===== BEAST_702 END
